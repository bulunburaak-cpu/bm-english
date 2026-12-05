const fs=require('fs');
module.exports=function(C,out){
// Yazıcı (build.js ile aynı biçim)
const J=x=>JSON.stringify(x);
let o=`/* Burak & Merve English: içerik dosyası (şema v2).
   Bu dosyayı sohbet tarafındaki Claude yönetir. Değişiklikler docs/ICERIK_GUNLUGU.md'de.
   Kelime: {e görsel, w kelime, tr Türkçe, ex örnek, exTr örneğin Türkçesi, note not, oku okunuş ipucu, lvl seviye}
   Sahne turu: {npc, npcTr, who "m"|"b", opts:[...], alt:[konuşmada da kabul edilen söyleyişler]}
     seçenek: {t, ok:true, tr, why}  en iyi cevap (birden fazla olabilir)
              {t, ok:"kabul", fb}    doğru ama en doğal değil
              {t, fb, fix, tag}      yanlış: neden yanlış, doğrusu, hata etiketi (docs/HATA_KATALOGU.md)
   Gramer sorusu: {s cümle, opts:[{t, ok:true, why}, {t, fb, tag}, ...]} */
window.C={
SCHEMA:2,
TRIP:${J(C.TRIP)},
CAREER:${J(C.CAREER)},
${C.MGR?`MGR:${J(C.MGR)},`:''}
SOON:${J(C.SOON)},
SOONJ:${J(C.SOONJ)},
${C.TAGS?`TAGS:${J(C.TAGS)},`:''}
${C.TAGSM?`TAGSM:${J(C.TAGSM)},`:''}
DATES:[\n${C.DATES.map(J).join(',\n')}],
LV:{\n`;
o+=Object.keys(C.LV).map(id=>{const l=C.LV[id];
  return `${id}:{t:${J(l.t)},en:${J(l.en)},e:${J(l.e)},who:${J(l.who)},npc:${J(l.npc)},${l.intro?`intro:${J(l.intro)},`:''}\nwords:[\n${l.words.map(J).join(',\n')}],\nscene:[\n${l.scene.map(J).join(',\n')}],\nduo:${J(l.duo)}${l.script?`,\nscript:[\n${l.script.map(J).join(',\n')}]`:''}}`}).join(',\n\n');
o+=`\n},\nGR:{\n`;
o+=Object.keys(C.GR).map(id=>{const g=C.GR[id];
  return `${id}:{t:${J(g.t)},sub:${J(g.sub)},e:${J(g.e)},${g.who?`who:${J(g.who)},`:''}${g.tl?'tl:true,':''}\nrules:${J(g.rules)},\ntrap:${J(g.trap)},\nq:[\n${g.q.map(J).join(',\n')}]}`}).join(',\n\n');
o+=`\n}\n};\n`;
fs.writeFileSync(out,o);console.log('yazıldı',(o.length/1024).toFixed(0)+' KB');}
