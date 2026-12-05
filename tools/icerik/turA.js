// Tur A: kelime seviyeleri, Merve turlarına alt, bölümleri en az 8 tura çıkar (sadece ekleme)
const fs=require('fs'),vm=require('vm');
const [src,out]=process.argv.slice(2);
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(src,'utf8'),ctx);
const C=JSON.parse(JSON.stringify(ctx.window.C));
const T=(npc,npcTr,who,best,tr,why,wrong,extra,alt)=>({npc,npcTr,who,opts:[{t:best,ok:true,tr,why},...(extra||[]),...wrong.map(x=>({t:x[0],fb:x[1],fix:x[2],tag:x[3]}))],alt:alt||[]});

// 1) Gerçekçi seviyeler (kelime → CEFR)
const LVL={"menu":"A1","order":"A1","a cup of …":"A1","ice":"A1","size":"A1","It suits you!":"B1","exchange":"B1","waiter":"A1","starter":"B1","delicious":"A1","tip":"B1",
"painkiller":"B1","fever":"B1","sore throat":"B1","prescription":"B1","Excuse me":"A1","turn left":"A1","turn right":"A1","next to":"A1",
"trolley":"B1","aisle":"B1","a bottle of …":"A1","a loaf of bread":"B1","bag":"A1","receipt":"B1","How much is …?":"A1",
"Nice to meet you":"A1","Where are you from?":"A1","What do you do?":"A1","weather":"A1","married":"A1","passport":"A1","hand luggage":"B1","delayed":"B1",
"weakness":"B2","handle":"B2","notice period":"B2","automate":"B2","issue":"B2","stakeholder":"B2","downtime":"B2","explain":"A2","market rate":"B2","benefits":"B2","negotiable":"B2",
"living room":"A1","colour palette":"B1","cosy":"B1","budget":"B1","sample":"B1","entrance fee":"B1","hold on":"B1","spell":"A1","fringe":"B1","shoulder-length":"B1","wash and blow-dry":"B1","weigh":"B1"};
for(const id in C.LV)C.LV[id].words.forEach(w=>{if(LVL[w.w])w.lvl=LVL[w.w]});

// 2) Merve turlarına konuşmada kabul edilecek söyleyişler (tur sırası = mevcut indeks)
const ALT={
cafe:{6:["Could we have some sugar?","Can we have some sugar, please?"],7:["Can I pay by card, please?","Can I pay with my card?"]},
shop:{1:["Where is the changing room?","Where's the changing room?"],2:["It's too small. Do you have a bigger one?"],5:["I'll take it.","Perfect, I'll take it, thanks."],6:["No, thank you. I have my own bag."]},
rest:{1:["Can I have the pasta?","The pasta, please."],2:["Just water, please.","Still water, please."],4:["It's delicious!","It's really delicious, thank you."],6:["Could we see the dessert menu, please?","Can we see the dessert menu?"]},
hotel:{2:["Is breakfast included?"],5:["No, thanks. We'll set an alarm."],6:["Thank you very much!","Thanks so much!"]},
pharm:{0:["I have a headache and a sore throat."],2:["No, I'm not allergic to anything.","No, I'm not."],3:["Do you have anything for a cough?"],6:["Thank you, that's very kind of you."]},
dir:{0:["Excuse me, where's the British Museum?","Where is the British Museum?"],1:["Could you show me on the map?"],5:["Thank you for your help!","Thanks so much for your help!"]},
market:{1:["Which aisle?","Sorry, which aisle is it?"],3:["Where can I find the eggs?"],5:["Can I have the receipt?","Can I have the receipt, please?"]},
talk:{0:["Yes, of course. Please sit down.","Of course, please sit down."],1:["Nice to meet you. I'm Merve, and this is Burak."],3:["I'm an interior architect.","I work as an interior architect."],5:["Just one week.","Just one week, but we love it here."],6:["Not yet. We're going tomorrow!"]},
air:{2:["Just one. And this is hand luggage."],5:["We'll miss London."],6:["Just a small bottle of water. I'll throw it away."]},
station:{7:["Is this the right train for Oxford?"]},
mimar:{0:["I design homes: living rooms, kitchens and bedrooms.","I mostly design homes."],1:["I like soft colours and natural materials."],2:["We can use light colours and mirrors."],3:["It depends on your budget."],4:["I'll send you some sketches next week."],5:["You too! Here's my card."]},
museum:{0:["How much is it?","Yes, please. How much is it?"],2:["Where is the cloakroom?"],4:["Are there any tickets for tomorrow?"]},
phone:{1:["At eight, if possible.","At eight o'clock, please."],2:["Sure.","No problem."],4:["Can you hear me now?"],6:["Could we get a taxi to the station?"]},
hair:{0:["No, I don't. Do you have time now?","No. Do you have time now?"],1:["Just a trim, please."],2:["Could you cut it a little shorter?"],3:["It's a bit too hot."],4:["I love it! Thank you."],5:["Keep the change."]},
post:{0:["I'd like to send this parcel to Istanbul."],1:["Some books and a scarf."],2:["How long does it take?"],3:["Standard, please."],4:["Could I borrow a pen?"],5:["Thank you, have a nice day."]},
neighbour:{0:["Yes, we're staying next door for a week."],1:["Very well, thank you."],2:["They're beautiful!"],3:["Could we borrow some salt?"],4:["How kind of you! Thank you so much."],5:["Thank you, we will!","See you later!"]},
edin:{1:["What should we see first?"],3:["I'll take my scarf."],4:["It was amazing!","We went sightseeing all day."],6:["We'd love to come back."]}
};
for(const id in ALT)for(const i in ALT[id]){const s=C.LV[id].scene[+i];if(s.who!=='m')throw Error('alt m değil '+id+i);s.alt=[...new Set([...(s.alt||[]),...ALT[id][i]])]}

// 3) Yeni turlar
const ADD=[
['pharm',4,T("Is she taking any other medicine at the moment?","Şu anda başka bir ilaç kullanıyor mu?","b","No, she isn't taking anything else.","Hayır, başka bir şey kullanmıyor.","Şu ara süren durum: isn't taking (Present Continuous).",
 [["No, she doesn't take nothing.","İngilizcede çift olumsuz olmaz: doesn't take anything.","She isn't taking anything else.","kelime-secimi"],["No, she is not take anything.","is ile fiil -ing alır: isn't taking.","She isn't taking anything else.","fiil-kalibi"]])],
['mimar',3,T("What about the sofa? It's very old.","Peki kanepe? Çok eski.","m","We can change the sofa and add some cushions.","Kanepeyi değiştirip birkaç yastık ekleyebiliriz.","We can … = …ebiliriz. some + çoğul: some cushions.",
 [["We can changing the sofa.","can'den sonra fiilin yalın hâli: change.","We can change the sofa.","fiil-kalibi"],["We can change sofa and add cushion.","the eksik; cushions çoğul.","We can change the sofa and add some cushions.","article"]],null,["We can change the sofa."])],
['mimar','sondan-once',T("How long will the project take?","Proje ne kadar sürer?","m","About six weeks, if everything goes well.","Her şey yolunda giderse yaklaşık altı hafta.","if everything goes well: if'li kısımda geniş zaman.",
 [["About six week, if everything will go well.","Sayıdan sonra çoğul (weeks); if'li kısımda will olmaz.","About six weeks, if everything goes well.","zaman"],["It takes six weeks maybe if good.","Dağınık; kalıp: if everything goes well.","About six weeks, if everything goes well.","ceviri"]],null,["About six weeks."])],
['museum','son',T("📍 In the gift shop: Can I help you?","📍 Hediyelik eşya dükkânında: Yardımcı olabilir miyim?","m","Yes, how much are these postcards?","Evet, bu kartpostallar ne kadar?","Çoğul için: How much are these …?",
 [["Yes, how much is these postcards?","postcards çoğul: are.","How much are these postcards?","tekil-cogul"],["Yes, these postcards how much?","Türkçe sıra.","How much are these postcards?","kelime-sirasi"]],null,["How much are these?"])],
['museum','son',T("📍 After the show: Did you enjoy the play?","📍 Gösteriden sonra: Oyunu beğendiniz mi?","b","Yes, we loved it! The actors were brilliant.","Evet, bayıldık! Oyuncular harikaydı.","Geçmiş: loved, were.",
 [["Yes, we were loving it!","love durum fiilidir; geçmişte loved.","Yes, we loved it!","durum-fiili"],["Yes, we love it! The actors are brilliant.","Gösteri bitti: loved, were.","Yes, we loved it! The actors were brilliant.","zaman"]])],
['hair',5,T("Would you like any products for your hair?","Saçınız için bir ürün ister misiniz?","m","No, thanks. Just the haircut today.","Hayır, teşekkürler. Bugün sadece kesim.","Kibarca reddetmek: No, thanks. Just … today.",
 [["No, I don't want products.","Doğru ama sert duyulur.","No, thanks. Just the haircut today.","kibarlik"],["No thanks, only cut.","Kalıp: the haircut; cut tek başına kopuk.","Just the haircut, thanks.","article"]],null,["No, thanks."])],
['hair','son',T("Would you like to book your next appointment?","Bir sonraki randevunuzu almak ister misiniz?","m","Not now, thanks. I'll call you.","Şimdi değil, teşekkürler. Ben sizi ararım.","Not now = şimdi değil. O anki söz: I'll call.",
 [["Not now. I call you.","O anki söz için I'll call.","I'll call you.","zaman"],["Now no, I will calling.","Sıra ve fiil hatalı.","Not now, thanks. I'll call you.","kelime-sirasi"]],null,["Not now, thank you."])],
['post',2,T("Is there anything fragile inside?","İçinde kırılacak bir şey var mı?","m","No, nothing fragile.","Hayır, kırılacak bir şey yok.","nothing = hiçbir şey; tek başına olumsuzdur.",
 [["No, nothing is not fragile.","İngilizcede çift olumsuz olmaz.","No, nothing fragile.","kelime-secimi"],["No, fragile no.","Türkçe sıra.","No, nothing fragile.","kelime-sirasi"]],null,["No, nothing."])],
['post','son',T("📍 A week later, on the phone: Hello, customer service.","📍 Bir hafta sonra, telefonda: Merhaba, müşteri hizmetleri.","m","Hi, my parcel is late. Here's the tracking number.","Merhaba, paketim gecikti. Takip numarası şu.","is late = gecikmiş (şu anki durum).",
 [["Hi, my parcel is not come.","is ile fiilin yalın hâli olmaz; basitçe: is late.","My parcel is late.","fiil-kalibi"],["Hi, parcel late, number here.","Çok kopuk; özne ve fiil gerekli.","My parcel is late. Here's the tracking number.","ozne-eksik"]],null,["My parcel is late."])],
['neighbour',2,T("Is this your first time in London?","Londra'ya ilk gelişiniz mi?","m","Yes, it is! It's a beautiful city.","Evet! Çok güzel bir şehir.","Kısa cevap: Yes, it is.",
 [["Yes, is first time.","Özne eksik; kısa cevap: Yes, it is.","Yes, it is!","ozne-eksik"],["Yes, it's my first times.","time burada tekil: first time.","Yes, it's my first time.","tekil-cogul"]],null,["Yes, it is!","Yes, it's my first time."])],
['neighbour','sondan-once',T("Do you have a dog? Mine is called Biscuit.","Köpeğiniz var mı? Benimkinin adı Biscuit.","m","No, we don't. But we love dogs!","Hayır, yok. Ama köpekleri çok severiz!","Kısa cevap: No, we don't. Genel olarak sevmek: dogs (the yok).",
 [["No, we haven't. But we love the dogs!","Do you have …? sorusuna No, we don't. Genelleme: dogs (the yok).","No, we don't. But we love dogs!","article"],["No. But we are loving dogs!","love -ing almaz.","But we love dogs!","durum-fiili"]],null,["No, we don't."])],
['edin',4,T("📍 At the castle: Would you like a guided tour?","📍 Kalede: Rehberli tur ister misiniz?","b","Yes, please. How long does the tour take?","Evet, lütfen. Tur ne kadar sürüyor?","How long does … take? = … ne kadar sürer?",
 [["Yes, please. How long takes the tour?","Soruda does gerekir.","How long does the tour take?","soru-yapisi"],["Yes, please. How much long is tour?","How long …? (much yok); the eksik.","How long is the tour?","ceviri"]])],
['job','sondan-once',T("Can you tell me about your current role?","Şu anki görevinizden bahseder misiniz?","b","Currently, I'm responsible for maintaining SAP systems for more than fifty customers.","Şu anda elliden fazla müşterinin SAP sistemlerinin bakımından sorumluyum.","Currently = şu anda. responsible for + -ing.",
 [["Currently, I am responsible to maintain SAP systems.","responsible for + -ing (to değil).","I'm responsible for maintaining SAP systems.","edat"],["Actually, I am responsible of SAP systems.","Actually 'aslında' demek, 'şu anda' değil: Currently. Ayrıca responsible for.","Currently, I'm responsible for SAP systems.","kelime-secimi"]])],
['job','sondan-once',T("Where do you see yourself in five years?","Beş yıl sonra kendinizi nerede görüyorsunuz?","b","I'd like to be leading projects that combine SAP and AI.","SAP ile yapay zekâyı birleştiren projeleri yönetiyor olmak isterim.","I'd like to be + -ing: gelecekteki hedef.",
 [["I want to be manager.","a eksik; daha somut ve kibar: I'd like to …","I'd like to be leading projects.","article"],["In five years I will be leader of projects SAP AI.","Türkçe sıra; projects that combine SAP and AI.","I'd like to be leading projects that combine SAP and AI.","kelime-sirasi"]])],
['job2','sondan-once',T("Did you face any problems during the project?","Proje sırasında sorunla karşılaştınız mı?","b","Yes, one of the servers failed during the upgrade, but we had a backup plan.","Evet, yükseltme sırasında sunuculardan biri çöktü ama bir yedek planımız vardı.","one of the + çoğul. Geçmiş: failed, had.",
 [["Yes, one of the server failed.","one of the + çoğul: servers.","One of the servers failed.","tekil-cogul"],["Yes, a server was failed.","fail burada edilgen olmaz: failed.","A server failed.","fiil-kalibi"]])],
['job2','sondan-once',T("How did you work with the other teams?","Diğer ekiplerle nasıl çalıştınız?","b","We had daily calls, and I kept everyone updated.","Her gün görüştük ve herkesi bilgilendirdim.","keep someone updated = birini bilgilendirmek. Geçmiş: had, kept.",
 [["We were making daily calls and I was keeping everyone update.","Basit geçmiş yeterli; keep someone updated.","We had daily calls, and I kept everyone updated.","zaman"],["Every day call, everyone updated.","Fiil ve özne eksik.","We had daily calls, and I kept everyone updated.","ozne-eksik"]])],
['job3','sondan-once',T("Do you have any other offers?","Başka teklifleriniz var mı?","b","I'm talking to a couple of other companies, but this role is my first choice.","Birkaç başka şirketle görüşüyorum ama ilk tercihim bu pozisyon.","Süren görüşmeler: I'm talking. a couple of = birkaç.",
 [["I am talk with other companies.","am ile -ing: I'm talking.","I'm talking to a couple of other companies.","fiil-kalibi"],["Yes, many companies want me.","Kibirli duyulur.","I'm talking to a couple of other companies, but this role is my first choice.","kibarlik"]])],
['job3','sondan-once',T("Is there anything else you'd like to know?","Öğrenmek istediğiniz başka bir şey var mı?","b","Yes. What would the first three months look like?","Evet. İlk üç ay nasıl geçer?","What would … look like? = … nasıl olur?",
 [["Yes. How will be the first three months?","Soruda be özneden sonra gelir: How will the first three months be?","What would the first three months look like?","soru-yapisi"],["Yes. First three months what I do?","Soru yapısı yok.","What would I do in the first three months?","soru-yapisi"]])],
['job4','sondan-once',T("What monitoring tools do you use?","Hangi izleme araçlarını kullanıyorsunuz?","b","We mainly use SAP Solution Manager and HANA cockpit, and we're testing LLM-based monitoring.","Ağırlıklı olarak SAP Solution Manager ve HANA cockpit kullanıyoruz; LLM tabanlı izlemeyi de deniyoruz.","Genel durum: geniş zaman (use). Şu ara süren: we're testing.",
 [["We are mainly using Solution Manager since years.","since başlangıç noktası ister; genel durum için geniş zaman.","We mainly use SAP Solution Manager.","zaman"],["Mainly Solution Manager we use.","Türkçe sıra.","We mainly use SAP Solution Manager.","kelime-sirasi"]])],
['job4','sondan-once',T("What would you do if the primary database went down at night?","Ana veritabanı gece çökse ne yapardınız?","b","I would trigger a takeover to the secondary system and then inform the customer.","İkincil sisteme devir (takeover) başlatır, sonra müşteriyi bilgilendirirdim.","if + Past (went) ile sonuç would.",
 [["I will trigger a takeover if it went down.","went (Past) ile would kullanılır.","I would trigger a takeover.","zaman"],["I would triggering a takeover.","would + fiilin yalın hâli.","I would trigger a takeover.","fiil-kalibi"]])],
['job5','sondan-once',T("The customer is asking for an update during the incident.","Müşteri olay sırasında bilgi istiyor.","b","Quick update: the issue has been identified, and we're working on a fix.","Kısa bilgi: sorun tespit edildi ve çözüm üzerinde çalışıyoruz.","has been identified: edilgen + Present Perfect. we're working: şu an süren.",
 [["Quick update: the issue identified and we work on fix.","Edilgende yardımcı fiil eksik; şu an süren iş için we're working.","The issue has been identified, and we're working on a fix.","fiil-kalibi"],["Update: problem is found, working.","Çok kopuk; özne ve fiil eksik.","The issue has been identified, and we're working on a fix.","ozne-eksik"]])],
['job5','sondan-once',T("A colleague helped you a lot this week.","Bir iş arkadaşın bu hafta sana çok yardım etti.","b","Thanks a lot for your help this week. I really appreciate it.","Bu hafta yardımın için çok teşekkürler. Gerçekten minnettarım.","I really appreciate it = gerçekten minnettarım.",
 [["Thanks for your helps this week.","help sayılamaz: your help.","Thanks for your help this week.","sayilamaz"],["I appreciate for your help.","appreciate'ten sonra for gelmez: I appreciate your help.","I really appreciate your help.","edat"]])],
['job6',3,T("Do we all agree on the new date?","Yeni tarihte hepimiz anlaştık mı?","b","I agree, as long as the customer confirms by Monday.","Müşteri en geç pazartesi onaylarsa katılıyorum.","as long as = …dığı sürece. Arkasından geniş zaman gelir.",
 [["I agree, as long as the customer will confirm.","as long as'tan sonra will olmaz.","I agree, as long as the customer confirms by Monday.","zaman"],["I am agree if customer confirm.","I agree (am yok); the customer confirms.","I agree, as long as the customer confirms.","ceviri"]])],
['job6','sondan-once',T("Sorry, Burak, you're on mute.","Pardon Burak, mikrofonun kapalı.","b","Sorry about that! Can you hear me now?","Kusura bakmayın! Şimdi duyabiliyor musunuz?","Can you hear me now? hear -ing ile pek kullanılmaz.",
 [["Sorry for that! Are you hearing me now?","hear: Can you hear me?","Can you hear me now?","durum-fiili"],["Sorry! Now you hear me?","Soru yapısı yok.","Can you hear me now?","soru-yapisi"]])],
['job7','sondan-once',T("Could you go back to the previous slide?","Bir önceki slayta dönebilir misiniz?","b","Sure. Here it is. As I mentioned, this is the old process.","Tabii. İşte. Bahsettiğim gibi, bu eski süreç.","As I mentioned = bahsettiğim gibi.",
 [["Sure. Like I mentioned before, this is old process.","the eksik; As I mentioned daha resmî.","As I mentioned, this is the old process.","article"],["Sure. As I said you, this is the old process.","say you denmez: As I said ya da As I told you.","As I mentioned, this is the old process.","kelime-secimi"]])],
['job7','sondan-once',T("How much did this cost?","Bunun maliyeti ne oldu?","b","Very little. We used tools we already had, so the main cost was our time.","Çok az. Zaten elimizde olan araçları kullandık; asıl maliyet zamanımızdı.","Geçmiş anlatımı: used, had, was.",
 [["Very little. We used tools which we already have.","Geçmişi anlatırken: already had.","We used tools we already had.","zaman"],["Very few. We used our tools.","Maliyet sayılamaz: very little.","Very little.","sayilamaz"]])]
];
for(const [id,at,turn] of ADD){const s=C.LV[id].scene;const i=at==='son'?s.length:at==='sondan-once'?s.length-1:at;s.splice(i,0,turn)}
require('./writer.js')(C,out);
