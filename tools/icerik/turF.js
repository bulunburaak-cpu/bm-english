// Tur F: ortak sahnelerde akış düzeltmeleri (mevcut npc cümleleri değişmez)
const fs=require('fs'),vm=require('vm');
const [src,out]=process.argv.slice(2);
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(src,'utf8'),ctx);
const C=JSON.parse(JSON.stringify(ctx.window.C));
const P=(by,npc,npcTr,best,tr,why,wrong,alt)=>({npc,npcTr,by,who:by==='m'?'b':'m',opts:[{t:best,ok:true,tr,why},...wrong.map(x=>({t:x[0],fb:x[1],fix:x[2],tag:x[3]}))],alt:alt||[]});
const setPair=(id,turn)=>{const s=C.LV[id].scene;const i=s.findIndex(t=>t.by);if(i<0)throw Error('by yok '+id);s[i]=turn};

setPair('rest',P('m',"That was a lovely dinner. Thank you for bringing me here.","Çok güzel bir akşam yemeğiydi. Beni buraya getirdiğin için teşekkürler.","You're welcome. You deserve it.","Rica ederim. Bunu hak ediyorsun.","deserve + nesne: You deserve it.",
 [["You're welcome. You deserve.","deserve'ten sonra nesne gerekir: You deserve it.","You deserve it.","fiil-kalibi"],["Not at all. You are deserving it.","deserve -ing almaz.","You're welcome. You deserve it.","durum-fiili"]]));
setPair('phone',P('m',"Is the taxi coming?","Taksi geliyor mu?","Yes, it'll be here in about ten minutes.","Evet, yaklaşık on dakika içinde burada olur.","it'll = it will. 'İçinde' için in ten minutes.",
 [["Yes, it comes after ten minutes.","Gelecek için it'll; 'içinde' için in.","It'll be here in about ten minutes.","edat"],["Yes, it will be here ten minutes later.","'On dakika içinde' için in ten minutes.","It'll be here in about ten minutes.","edat"]]));
setPair('car',P('b',"Was I a good driver today?","Bugün iyi bir şoför müydüm?","Yes, you were great! But be careful at roundabouts.","Evet, harikaydın! Ama göbekli kavşaklarda dikkatli ol.","Geçmiş: you were. Uyarı: be careful.",
 [["Yes, you are great! But careful at roundabouts.","Geçmiş: were; uyarı için be careful.","Yes, you were great! But be careful at roundabouts.","zaman"],["Yes, very good driver you were!","Türkçe sıra.","Yes, you were a very good driver!","kelime-sirasi"]],["Yes, you were great!"]));
setPair('weekend',P('b',"Emma is lovely. Should we send her a postcard?","Emma çok tatlı. Ona bir kartpostal gönderelim mi?","Yes! Let's send her one from Paris.","Evet! Paris'ten bir tane gönderelim.","send someone something: to gerekmez.",
 [["Yes! Let's send to her one from Paris.","send someone something (to yok).","Let's send her one from Paris.","edat"],["Yes! We send her from Paris.","Öneri için let's.","Let's send her one from Paris.","kelime-secimi"]],["Yes! Let's send her one."]));

// Otel: "Of course. Enjoy your stay!" bavul sorusunun hemen arkasına gelsin, uyandırma servisi ondan sonra
{const s=C.LV.hotel.scene;const k=s.findIndex(t=>t.npc.startsWith('Would you like a wake-up'));const [t]=s.splice(k,1);s.splice(s.findIndex(t=>t.npc.startsWith('Of course. Enjoy'))+1,0,t)}
// Doktor: "Merve gülümsüyor" cümlesini Merve söylüyor
{const t=C.LV.doctor.scene.find(t=>t.npc.startsWith('📍 Outside, Merve smiles'));t.by='m'}
require('./writer.js')(C,out);
