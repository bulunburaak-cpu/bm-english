// Yeni içerik turu şablonu: node tools/icerik/turX.js content-v2.js content-v2.js
// Sadece EKLEME yap: mevcut turların npc ve gramer sorularının s cümlelerini değiştirme (tekrar geçmişi sıfırlanır).
const fs=require('fs'),vm=require('vm');
const [src,out]=process.argv.slice(2);
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(src,'utf8'),ctx);
const C=JSON.parse(JSON.stringify(ctx.window.C));
// Kelime: W(görsel, kelime, Türkçe, örnek, örneğin Türkçesi, not, okunuş, seviye)
const W=(e,w,tr,ex,exTr,note,oku,lvl)=>({e,w,tr,ex,exTr,note:note||"",oku:oku||"",lvl});
// Tur: T(npc, npcTr, who "m"|"b", en iyi cevap, Türkçesi, neden, [[yanlış, neden yanlış, doğrusu, etiket], ...], ekSeçenekler, alt)
const T=(npc,npcTr,who,best,tr,why,wrong,extra,alt)=>({npc,npcTr,who,opts:[{t:best,ok:true,tr,why},...(extra||[]),...wrong.map(x=>({t:x[0],fb:x[1],fix:x[2],tag:x[3]}))],alt:alt||[]});
// Gramer sorusu: Q(cümle ___ ile, doğru, neden, [[yanlış, neden, etiket], ...])
const Q=(s,best,why,wrong)=>({s,opts:[{t:best,ok:true,why},...wrong.map(x=>({t:x[0],fb:x[1],tag:x[2]}))]});

// C.LV.yeniId={t,en,e,who:"ikiniz"|"Merve"|"Burak",npc:[isim,emoji],intro?,words:[W(...)x8],scene:[T(...)x8-10],duo};
// Rotaya ekle: C.TRIP / C.CAREER / C.MGR / C.LIFE (Merve'nin günlük hayatı) / C.WORK (Burak'ın iş hayatı) ...

require('./writer.js')(C,out);
