// Tur D: Burak — Gramer 9-13 ve 8 iş sahnesi
const fs=require('fs'),vm=require('vm');
const [src,out]=process.argv.slice(2);
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(src,'utf8'),ctx);
const C=JSON.parse(JSON.stringify(ctx.window.C));
const W=(e,w,tr,ex,exTr,note,oku,lvl)=>({e,w,tr,ex,exTr,note:note||"",oku:oku||"",lvl});
const T=(npc,npcTr,best,tr,why,wrong,extra)=>({npc,npcTr,who:"b",opts:[{t:best,ok:true,tr,why},...(extra||[]),...wrong.map(x=>({t:x[0],fb:x[1],fix:x[2],tag:x[3]}))],alt:[]});
const Q=(s,best,why,wrong,extra)=>({s,opts:[{t:best,ok:true,why},...(extra||[]),...wrong.map(x=>({t:x[0],fb:x[1],tag:x[2]}))]});
const G=(t,sub,e,rules,trap,q)=>({t,sub,e,rules,trap,q});
const B=(t,en,e,npc,words,scene,duo,intro)=>({t,en,e,who:"Burak",npc,...(intro?{intro}:{}),words,scene,duo});

C.GR.g9=G("Gramer 9","Dolaylı anlatım: he said that …","🗨️",[
["say / tell","He said (that) … · He told me (that) …","She said she was tired. · He told me he was busy.","tell'den sonra kişi gelir (told me); say'den sonra gelmez"],
["Zaman bir adım geri","is → was · will → would · can → could · has done → had done","'I'm busy.' → He said he was busy.","Söylenen şey hâlâ doğruysa değiştirmeyebilirsin"],
["Soruları aktarmak","asked if … / asked + soru kelimesi; düz cümle sırası","'Are you ready?' → She asked if I was ready. · He asked where the server was.","Aktarılan soruda soru sırası kullanılmaz"]],
"<b>Türk tuzağı:</b> <b>He said me</b> demek. say'den sonra kişi gelmez: <b>He said</b> ya da <b>He told me</b>. Bir de aktarılan soruda sırayı ters çevirmek: <b>She asked where was the server</b> yanlış, <b>She asked where the server was</b> doğru.",[
Q("The customer ___ me the system was slow.","told","tell + kişi: told me.",[["said","say'den sonra kişi gelmez: said that …","kelime-secimi"],["talked","talk aktarım için kullanılmaz.","kelime-secimi"]]),
Q("Anna said she ___ busy.","was","Aktarımda zaman bir adım geri: is → was.",[["is","'I'm busy' → said she was busy.","zaman"],["be","Fiil çekimlenmeli: was.","fiil-kalibi"]]),
Q("My manager said he ___ call me later.","would","will → would.",[["will","Aktarımda will → would.","zaman"],["wants","Anlam değişir; doğrusu would call.","kelime-secimi"]]),
Q("She asked me ___ I could join the call.","if","Evet/hayır sorusunu aktarmak: asked if.",[["that","Soru aktarımında if ya da whether.","soru-yapisi"],["do","Aktarılan soruda do gelmez.","soru-yapisi"]]),
Q("He asked where the backup ___.","was","Aktarılan soruda düz sıra ve bir adım geri: was.",[["is","Zaman bir adım geri: was.","zaman"],["did","Gereksiz yardımcı fiil.","soru-yapisi"]]),
Q("Burak ___ that the patch had been applied.","said","say + that: said that …",[["told","told'dan sonra kişi gerekir: told us that …","kelime-secimi"],["said us","say'den sonra kişi gelmez.","kelime-secimi"]]),
Q("She told me she ___ the report the day before.","had sent","Geçmiş → bir adım daha geri: had sent.",[["has sent","Aktarımda has sent → had sent.","zaman"],["sends","Zaman uyumu yok.","zaman"]],[{t:"sent",ok:"kabul",fb:"Konuşmada sık duyulur ve anlaşılır; resmî aktarımda had sent daha doğru."}])]);

C.GR.g10=G("Gramer 10","Geçmiş için if: If I had known …","⏪",[
["If + had + 3. hâl, would have + 3. hâl","Geçmişte olmamış bir şeyi hayal etmek ya da pişmanlık.","If we had tested it, we would have found the bug.","'…seydik, …dık' (ama olmadı)"],
["Olumsuz","If we hadn't …, we wouldn't have …","If I hadn't missed the train, I wouldn't have been late.",""],
["could / might have","Kesin değilse could have ya da might have.","If you had called me, I could have helped.",""]],
"<b>Türk tuzağı:</b> if'li kısma would koymak. <b>If I would have known</b> yanlış, <b>If I had known</b> doğru. would have sadece sonuç kısmına gelir.",[
Q("If we ___ the patch on QA first, we would have found the problem.","had tested","if'li kısım: had + 3. hâl.",[["would have tested","if'li kısma would gelmez.","zaman"],["tested","Geçmişe dair hayal: had tested.","zaman"]]),
Q("If I had known about the meeting, I ___.","would have come","Sonuç: would have + 3. hâl.",[["would come","Geçmişe dair hayal: would have come.","zaman"],["will have come","will değil would.","zaman"]]),
Q("If she ___ the alarm, she would have reacted faster.","had seen","had + 3. hâl.",[["saw","Bu yapıda had seen.","zaman"],["had saw","see'nin 3. hâli seen.","fiil-kalibi"]]),
Q("We wouldn't have missed the flight if we ___ earlier.","had left","if'li kısım sonda da olabilir: had left.",[["would leave","if'li kısma would gelmez.","zaman"],["left","Bu yapıda had left.","zaman"]]),
Q("If you had called me, I ___ helped you.","could have","could have + 3. hâl.",[["could","could have helped olmalı.","zaman"],["can have","Geçmişe dair: could have.","zaman"]]),
Q("If I ___ so tired, I would have gone to the party.","hadn't been","Olumsuz: hadn't been.",[["wasn't","Bu yapıda hadn't been.","zaman"],["haven't been","had olmalı.","zaman"]]),
Q("What would you have done if the backup ___?","had failed","had + 3. hâl.",[["would fail","if'li kısma would gelmez.","zaman"],["has failed","has değil had.","zaman"]])]);

C.GR.g11=G("Gramer 11","Tahmin: must, might, can't","🕵️",[
["must","Neredeyse eminim: …malı, …olmalı.","The server must be down. Nobody can connect.","Kanıt güçlüyse"],
["might / may / could","Belki, olabilir.","It might be a network issue.","Emin değilsen"],
["can't","Mümkün değil, olamaz.","It can't be the database. We just restarted it.","'Olamaz' için mustn't değil can't"]],
"<b>Türk tuzağı:</b> 'olamaz' için <b>mustn't</b> demek. mustn't 'yasak' demektir. Çıkarımda <b>can't</b>: <b>It can't be true.</b>",[
Q("Nobody can log in. The system ___ be down.","must","Güçlü kanıt: must.",[["can","can çıkarım için kullanılmaz.","kelime-secimi"],["mustn't","mustn't yasak demek.","kelime-secimi"]]),
Q("I'm not sure. It ___ be a network problem.","might","Belki: might.",[["must","Emin değilken might.","kelime-secimi"],["can't","can't 'olamaz' demek.","kelime-secimi"]]),
Q("It ___ be the disk. We replaced it yesterday.","can't","Olamaz: can't.",[["mustn't","mustn't yasak demek; çıkarımda can't.","kelime-secimi"],["might not","Kesin çıkarım var: can't.","kelime-secimi"]]),
Q("Merve isn't answering. She ___ be in a meeting.","might","Belki: might.",[["must to","must'tan sonra to gelmez.","fiil-kalibi"],["is","Tahmin bildirmiyor; might be.","kelime-secimi"]]),
Q("You've worked all night. You ___ be exhausted!","must","Neredeyse eminim: must.",[["can","can çıkarım için kullanılmaz.","kelime-secimi"],["should","should tavsiye bildirir.","kelime-secimi"]]),
Q("The job ___ have failed. The log shows no errors.","can't","Geçmişe dair 'olamaz': can't have + 3. hâl.",[["mustn't","Çıkarımda can't.","kelime-secimi"],["couldn't to","to gelmez.","fiil-kalibi"]]),
Q("The email hasn't arrived. It ___ have gone to spam.","might","Geçmişe dair belki: might have + 3. hâl.",[["must to","must'tan sonra to gelmez.","fiil-kalibi"],["can","Geçmişe dair belki: might have.","kelime-secimi"]])]);

C.GR.g12=G("Gramer 12","who, which, where, whose","🔗",[
["who / that (insanlar)","Kişiyi tanımlamak için.","The colleague who helped me is from Ankara.","who yerine that de olur"],
["which / that (şeyler)","Bir şeyi tanımlamak için.","The server which crashed is back online.",""],
["where / whose","Yer için where, sahiplik için whose.","This is the office where I work. · The customer whose system failed called me.",""]],
"<b>Türk tuzağı:</b> Türkçede '-en, -an' sıfat gibi öne gelir (yardım eden arkadaş). İngilizcede tanımlayan kısım arkaya gelir: <b>the colleague who helped me</b>. Bir de fazladan zamir eklemek: <b>the server which it crashed</b> yanlış.",[
Q("The engineer ___ fixed the issue is on my team.","who","Kişi: who.",[["which","which şeyler için.","kelime-secimi"],["where","where yerler için.","kelime-secimi"]]),
Q("The report ___ you sent was very clear.","that","Şey: that ya da which.",[["who","who kişiler için.","kelime-secimi"],["what","Bu yapıda what kullanılmaz.","kelime-secimi"]],[{t:"which",ok:true,why:"which de doğru."}]),
Q("This is the data centre ___ our servers are.","where","Yer: where.",[["which","Yer için where (ya da in which).","kelime-secimi"],["that","Yer bildiren bu yapıda where.","kelime-secimi"]]),
Q("The customer ___ system went down called at 3 a.m.","whose","Sahiplik: whose.",[["who","Sahiplik için whose.","kelime-secimi"],["who's","who's = who is; sahiplik için whose.","kelime-secimi"]]),
Q("The server which ___ yesterday is working now.","crashed","which zaten özne; fazladan zamir yok.",[["it crashed","which zaten özne; it eklenmez.","ceviri"],["was crash","Geçmiş: crashed.","fiil-kalibi"]]),
Q("Merve is the person ___ I trust the most.","who","Kişi: who.",[["which","Kişi için who.","kelime-secimi"],["whose","whose sahiplik için.","kelime-secimi"]],[{t:"that",ok:true,why:"that de doğru."}]),
Q("Do you remember the café ___ we met?","where","Yer: where.",[["which","Yer için where.","kelime-secimi"],["when","when zaman için.","kelime-secimi"]])]);

C.GR.g13=G("Gramer 13","İş hayatının phrasal verb'leri","🧰",[
["set up · roll out","set up: kurmak · roll out: devreye almak, yaygınlaştırmak","We set up a new system. · We'll roll it out next month.",""],
["follow up · look into","follow up: takip etmek · look into: incelemek","I'll look into the issue and follow up tomorrow.",""],
["carry out · come up with · run out of","carry out: yürütmek · come up with: (fikir) bulmak · run out of: tükenmek","We carried out the upgrade. · She came up with a great idea. · We ran out of disk space.",""]],
"<b>Türk tuzağı:</b> Phrasal verb'lerde edatı atlamak ya da değiştirmek. <b>look the issue</b> değil <b>look into the issue</b>; <b>run out disk space</b> değil <b>run out of disk space</b>.",[
Q("I'll ___ the issue and get back to you.","look into","look into = incelemek.",[["look","look tek başına 'bakmak'; incelemek için look into.","edat"],["look at to","Kalıp: look into.","edat"]]),
Q("We need to ___ a test environment.","set up","set up = kurmak.",[["set","set tek başına başka anlam taşır; kurmak: set up.","edat"],["build on","Kalıp: set up.","kelime-secimi"]]),
Q("The server ___ disk space last night.","ran out of","run out of = tükenmek.",[["ran out","of eksik.","edat"],["finished","Disk alanı için ran out of.","kelime-secimi"]]),
Q("We'll ___ the new version to all customers next month.","roll out","roll out = devreye almak.",[["roll","roll tek başına 'yuvarlamak'.","edat"],["give out","give out 'dağıtmak'; yazılım için roll out.","kelime-secimi"]]),
Q("Can you ___ with the customer tomorrow?","follow up","follow up with = takip etmek.",[["follow","follow tek başına 'izlemek'.","edat"],["follow on","Kalıp: follow up.","edat"]]),
Q("She ___ a great idea to save time.","came up with","come up with = (fikir) bulmak.",[["came with","up eksik.","edat"],["found out","found out 'öğrenmek' demek.","kelime-secimi"]]),
Q("We ___ the upgrade over the weekend.","carried out","carry out = yürütmek, yapmak.",[["carried","carried tek başına 'taşıdık'.","edat"],["did out","Kalıp: carried out.","kelime-secimi"]])]);

C.LV.job8=B("İş görüşmesi 5","Behavioural questions (STAR)","⭐",["Mülakatçı","👩‍💼"],[
W("⭐","STAR method","STAR yöntemi","Use the STAR method to answer.","Cevaplamak için STAR yöntemini kullan.","Situation, Task, Action, Result","star methıd","B2"),
W("⚔️","conflict","anlaşmazlık","Tell me about a conflict at work.","İşteki bir anlaşmazlıktan bahset.","","konflikt","B1"),
W("🧭","take the lead","liderliği üstlenmek","I took the lead during the incident.","Olay sırasında liderliği üstlendim.","","teyk dı liid","B2"),
W("❌","make a mistake","hata yapmak","I made a mistake, and I learned from it.","Bir hata yaptım ve ondan ders aldım.","do a mistake denmez","meyk ı misteyk","A2"),
W("🧯","under pressure","baskı altında","I work well under pressure.","Baskı altında iyi çalışırım.","","andır preşır","B1"),
W("⚖️","compromise","orta yol","We found a compromise.","Orta yolu bulduk.","","komprımayz","B2"),
W("📚","learn from","…den ders çıkarmak","What did you learn from it?","Bundan ne öğrendin?","","lörn from","A2"),
W("🎯","priority","öncelik","My first priority was the customer.","İlk önceliğim müşteriydi.","","prayoriti","B1")],[
T("Tell me about a time you made a mistake at work.","İşte hata yaptığın bir zamanı anlat.","A few years ago, I made a mistake during a kernel update, and one system was down for an hour.","Birkaç yıl önce bir kernel güncellemesinde hata yaptım ve bir sistem bir saat kapalı kaldı.","make a mistake. Geçmiş: made, was.",
 [["A few years ago, I did a mistake during a kernel update.","Hata yapmak: make a mistake.","I made a mistake during a kernel update.","kelime-secimi"],["Before some years, I have made a mistake.","'Birkaç yıl önce': a few years ago + Past Simple.","A few years ago, I made a mistake.","zaman"]]),
T("What did you do?","Ne yaptın?","I told my manager immediately, fixed the problem and wrote a short report.","Hemen yöneticime söyledim, sorunu düzelttim ve kısa bir rapor yazdım.","tell + kişi: told my manager.",
 [["I said my manager immediately.","say'den sonra kişi gelmez: told my manager.","I told my manager immediately.","kelime-secimi"],["I was telling to my manager and fixing.","Basit geçmiş: told, fixed; tell'den sonra to gelmez.","I told my manager and fixed the problem.","fiil-kalibi"]]),
T("What did you learn from it?","Bundan ne öğrendin?","I learned to always test on a QA system first and to use a checklist.","Her zaman önce test sisteminde denemeyi ve bir kontrol listesi kullanmayı öğrendim.","learn to + fiil.",
 [["I learned always testing on QA.","learn to + fiil.","I learned to always test on QA first.","fiil-kalibi"],["I learned from it that always test.","Kopuk.","I learned to always test on QA first.","ozne-eksik"]]),
T("Tell me about a conflict with a colleague.","Bir iş arkadaşınla yaşadığın bir anlaşmazlığı anlat.","A colleague and I disagreed about a maintenance window, so we discussed it and found a compromise.","Bir iş arkadaşımla bakım penceresi konusunda anlaşamadık; konuştuk ve orta yolu bulduk.","disagree fiildir. discuss + nesne (about yok).",
 [["A colleague and I were disagree about a maintenance window.","disagree fiildir: we disagreed.","A colleague and I disagreed about a maintenance window.","ceviri"],["We discussed about it and found a compromise.","discuss'tan sonra about gelmez.","We discussed it and found a compromise.","edat"]]),
T("How do you work under pressure?","Baskı altında nasıl çalışırsın?","I stay calm, set priorities and keep everyone informed.","Sakin kalırım, öncelikleri belirlerim ve herkesi bilgilendiririm.","Kalıplar: set priorities, keep everyone informed.",
 [["I stay calm, I put priorities and inform everyone.","Kalıp: set priorities; keep everyone informed.","I stay calm, set priorities and keep everyone informed.","kelime-secimi"],["I am staying calm under pressures.","Genel durum: geniş zaman; pressure sayılamaz.","I stay calm under pressure.","sayilamaz"]]),
T("Give me an example of when you took the lead.","Liderliği üstlendiğin bir örnek ver.","During a major outage last year, I took the lead and coordinated three teams.","Geçen yıl büyük bir kesinti sırasında liderliği üstlendim ve üç ekibi koordine ettim.","last year: Past Simple. take the lead.",
 [["During a big outage last year, I have taken the lead.","last year ile Past Simple.","Last year, I took the lead.","zaman"],["I took the leader and coordinated teams.","Kalıp: take the lead.","I took the lead and coordinated three teams.","kelime-secimi"]]),
T("What was the result?","Sonuç ne oldu?","We restored the service in two hours, and the customer thanked us.","Hizmeti iki saatte geri getirdik ve müşteri bize teşekkür etti.","thank + kişi (to yok).",
 [["We restored the service in two hours and customer thanked to us.","thank'ten sonra to gelmez; the customer.","The customer thanked us.","edat"],["Service was restore in two hours.","Edilgen: was restored.","The service was restored in two hours.","fiil-kalibi"]]),
T("Great answers. Is there anything you'd like to ask?","Harika cevaplar. Sormak istediğin bir şey var mı?","Yes. How would you describe the team culture here?","Evet. Buradaki ekip kültürünü nasıl tarif edersiniz?","How would you describe …? = … nasıl tarif edersiniz?",
 [["Yes. How is the team culture here like?","Kalıp: What is … like? ya da How would you describe …?","How would you describe the team culture?","soru-yapisi"],["Yes. Team culture how is?","Türkçe sıra.","What is the team culture like?","kelime-sirasi"]])],
"Merve mülakatçı olsun ve sorsun: Tell me about a time you … Burak her cevabı 4 adımda versin: Situation, Task, Action, Result.",
"Hikâyeler örnek; STAR kalıbını öğrendikten sonra kendi gerçek deneyimlerinle değiştir.");

C.LV.perf=B("Performans görüşmesi","Performance review","📈",["Yöneticin","👩‍💼"],[
W("📋","performance review","performans değerlendirmesi","My performance review is next week.","Performans değerlendirmem haftaya.","","pırformıns riviu","B1"),
W("🏁","goal","hedef","I achieved most of my goals.","Hedeflerimin çoğuna ulaştım.","","goul","A2"),
W("🎓","training","eğitim","I'd like more training on BTP.","BTP konusunda daha fazla eğitim istiyorum.","Sayılamaz: trainings denmez","treyning","B1"),
W("💬","feedback","geri bildirim","Thanks for the feedback.","Geri bildirim için teşekkürler.","Sayılamaz: a feedback değil, some feedback","fiidbek","B1"),
W("🪜","promotion","terfi","I'd like to discuss a promotion.","Terfiyi konuşmak istiyorum.","","prımouşın","B1"),
W("🧱","contribution","katkı","My main contribution was automation.","Ana katkım otomasyondu.","","kontribyuuşın","B2"),
W("🔭","in the long term","uzun vadede","In the long term, I want to lead projects.","Uzun vadede projeleri yönetmek istiyorum.","","in dı long törm","B1"),
W("💹","raise","maaş artışı","I'd like to talk about a raise.","Maaş artışını konuşmak istiyorum.","İngiltere'de pay rise da denir","reyz","B1")],[
T("So, how do you think this year went?","Peki, sence bu yıl nasıl geçti?","Overall, I think it went well. I achieved most of my goals.","Genel olarak iyi geçtiğini düşünüyorum. Hedeflerimin çoğuna ulaştım.","go well = iyi geçmek. Geçmiş: went.",
 [["Generally, I think it was went well.","was ile went birlikte olmaz: it went well.","I think it went well.","fiil-kalibi"],["I think it passed good.","Türkçedeki 'geçti' çevirisi; doğrusu it went well.","I think it went well.","ceviri"]]),
T("What are you most proud of?","En çok neyle gurur duyuyorsun?","I'm most proud of automating our security note reports. It saves the team hours every month.","En çok güvenlik notu raporlarımızı otomatikleştirmekle gurur duyuyorum. Ekibe her ay saatler kazandırıyor.","proud of + -ing.",
 [["I'm most proud with automating our reports.","proud of.","I'm most proud of automating our reports.","edat"],["I'm proud most for automation of reports.","Kalıp: most proud of + -ing.","I'm most proud of automating our reports.","kelime-sirasi"]]),
T("What could you improve?","Neyi geliştirebilirsin?","I'd like to improve my English, especially in meetings.","İngilizcemi geliştirmek istiyorum, özellikle toplantılarda.","Zarf: especially.",
 [["I'd like to improve my English, special in meetings.","Zarf: especially.","…especially in meetings.","kelime-secimi"],["I want improving my English.","want to + fiil.","I'd like to improve my English.","fiil-kalibi"]]),
T("Do you have any feedback for me?","Bana bir geri bildirimin var mı?","Yes. It would help me if we had more regular one-to-ones.","Evet. Daha düzenli birebir görüşmelerimiz olsa bana yardımcı olurdu.","It would help if + Past: kibar öneri.",
 [["Yes. It will help if we would have more one-to-ones.","if'li kısımda would olmaz: It would help if we had …","It would help if we had more one-to-ones.","zaman"],["Yes. You must make more meetings with me.","Yöneticiye emir gibi duyulur.","It would help if we had more regular one-to-ones.","kibarlik"]]),
T("What are your goals for next year?","Gelecek yıl için hedeflerin neler?","I'd like to get certified in SAP BTP and take on more responsibility.","SAP BTP sertifikası almak ve daha fazla sorumluluk üstlenmek istiyorum.","get certified = sertifika almak. responsibility burada sayılamaz.",
 [["I'd like to take more responsibilities.","Bu anlamda sayılamaz: take on more responsibility.","…take on more responsibility.","sayilamaz"],["My goals is getting certificate.","goals çoğul: are; get certified.","My goals are to get certified in SAP BTP.","tekil-cogul"]]),
T("That sounds good. Where do you see yourself in the long term?","Kulağa iyi geliyor. Uzun vadede kendini nerede görüyorsun?","In the long term, I'd like to lead AI-related projects in our team.","Uzun vadede ekibimizde yapay zekâ ile ilgili projeleri yönetmek istiyorum.","would like to + fiil.",
 [["In the long term, I would like leading AI projects.","would like to + fiil.","I'd like to lead AI projects.","fiil-kalibi"],["In long term, I want lead AI projects.","the eksik; want to.","In the long term, I'd like to lead AI projects.","article"]]),
T("Is there anything else you'd like to discuss?","Konuşmak istediğin başka bir şey var mı?","Yes. Given my results this year, I'd like to talk about a raise.","Evet. Bu yılki sonuçlarımı göz önüne alarak maaş artışını konuşmak istiyorum.","Given … = … göz önüne alındığında. Kibar ama net.",
 [["Yes. I want more money because I worked a lot.","Çok doğrudan; isteğini sonuçlara dayandır.","Given my results, I'd like to talk about a raise.","kibarlik"],["Yes. According to my results, I'd like to talk about raise.","a raise; according to burada doğal değil (Given).","Given my results, I'd like to talk about a raise.","article"]]),
T("Fair enough. Let me check the budget and get back to you.","Makul. Bütçeye bakıp sana döneyim.","Thank you. I appreciate you taking the time.","Teşekkürler. Zaman ayırdığınız için minnettarım.","appreciate + nesne (for yok).",
 [["Thank you. I appreciate for your time.","appreciate'ten sonra for gelmez.","I appreciate your time.","edat"],["Thanks. I'm appreciating.","Durum fiili: I appreciate it.","Thank you. I appreciate it.","durum-fiili"]])],
"Merve yönetici olsun. Burak bu yılki en büyük başarısını, geliştirmek istediği bir şeyi ve gelecek yıl hedefini İngilizce anlatsın.",
"Örnek cevaplar; kendi gerçek hedef ve sonuçlarınla değiştir.");

C.LV.oncall=B("Nöbette acil çağrı","An urgent on-call incident","🚨",["Müşterinin BT yöneticisi","😟"],[
W("🚨","outage","kesinti, çökme","We have an outage in production.","Canlıda bir kesinti var.","","autic","B2"),
W("📟","on call","nöbetçi","I'm on call this week.","Bu hafta nöbetçiyim.","","on kol","B1"),
W("🔬","investigate","araştırmak","We're investigating the issue.","Sorunu araştırıyoruz.","","investigeyt","B1"),
W("⏳","ETA","tahmini süre","What's the ETA for a fix?","Çözüm için tahmini süre ne?","estimated time of arrival","i ti ey","B2"),
W("🩹","workaround","geçici çözüm","We found a workaround.","Geçici bir çözüm bulduk.","","wörkıraund","B2"),
W("💥","impact","etki","What's the impact on users?","Kullanıcılara etkisi ne?","","impekt","B1"),
W("📣","escalate","üst seviyeye taşımak","I'll escalate it to SAP.","Bunu SAP'ye taşıyacağım.","","eskıleyt","B2"),
W("✅","resolved","çözüldü","The issue is resolved.","Sorun çözüldü.","","rizolvd","B1")],[
T("Hi, our users can't log in to SAP. It's urgent!","Merhaba, kullanıcılarımız SAP'ye giriş yapamıyor. Acil!","I understand. I'm on call, and I'm looking into it right now.","Anlıyorum. Nöbetçiyim ve şu anda inceliyorum.","Şu an: I'm looking into it.",
 [["I understand. I'm on call and I look into it now.","Şu an olan: I'm looking into it.","I'm looking into it right now.","zaman"],["I understood. I am in call.","Nöbetçi: on call; şu an: I understand.","I understand. I'm on call.","edat"]]),
T("How long will it take?","Ne kadar sürer?","I can't give you an exact ETA yet, but I'll update you every thirty minutes.","Henüz kesin bir süre veremem ama her otuz dakikada bir bilgi vereceğim.","Söz: I'll update you.",
 [["I can't give you exact ETA, but I update you every thirty minutes.","an exact ETA; söz: I'll update.","I'll update you every thirty minutes.","article"],["I don't know. Wait please.","Müşteriye fazla kısa ve sert.","I'll update you every thirty minutes.","kibarlik"]]),
T("What's the impact?","Etkisi ne?","At the moment, all users in production are affected, but the other systems are working.","Şu an canlıdaki bütün kullanıcılar etkileniyor ama diğer sistemler çalışıyor.","be affected = etkilenmek (affect fiil, effect isim).",
 [["At the moment, all users are effected.","Etkilenmek: affected.","All users are affected.","kelime-secimi"],["Now all users affect.","Edilgen: are affected.","All users are affected.","fiil-kalibi"]]),
T("📍 Twenty minutes later: Any news?","📍 Yirmi dakika sonra: Haber var mı?","Yes. The message server has stopped. We're restarting it now.","Evet. Mesaj sunucusu durmuş. Şimdi yeniden başlatıyoruz.","Şimdiye etkisi olan: has stopped. Şu an: we're restarting.",
 [["Yes. The message server stopped since ten minutes.","since ile geçmiş zaman olmaz; has stopped.","The message server has stopped.","zaman"],["Yes. Message server is stop. We restart now.","has stopped; şu an: we're restarting.","The message server has stopped. We're restarting it now.","fiil-kalibi"]]),
T("Do you know why it happened?","Neden olduğunu biliyor musunuz?","Not yet. It might be related to last night's change, but we need to check the logs.","Henüz değil. Dün geceki değişiklikle ilgili olabilir ama logları kontrol etmemiz lazım.","might be = olabilir. not yet = henüz değil.",
 [["Not yet. It must related to last night's change.","must / might + be: might be related.","It might be related to last night's change.","fiil-kalibi"],["Not still. Maybe is related.","Henüz değil: not yet; It might be related.","Not yet. It might be related.","kelime-secimi"]]),
T("OK. Should we inform SAP?","Tamam. SAP'yi bilgilendirelim mi?","If it happens again, I'll escalate it to SAP support.","Tekrar olursa SAP desteğine taşıyacağım.","if'li kısımda geniş zaman, sonuçta will.",
 [["If it will happen again, I'll escalate it.","if'li kısımda will olmaz.","If it happens again, I'll escalate it.","zaman"],["If it happens again, I escalate it to SAP.","Gelecek için I'll escalate.","I'll escalate it to SAP support.","zaman"]]),
T("📍 Later: Users can log in again!","📍 Sonra: Kullanıcılar tekrar giriş yapabiliyor!","Great news. The issue is resolved, and everything has been working normally for ten minutes.","Harika haber. Sorun çözüldü; her şey on dakikadır normal çalışıyor.","has been working for …: süren durum.",
 [["Great news. The issue resolved and everything works since ten minutes.","is resolved (edilgen); has been working for ten minutes.","The issue is resolved, and everything has been working normally for ten minutes.","zaman"],["Great. Issue is solve.","Edilgen: is resolved.","The issue is resolved.","fiil-kalibi"]]),
T("Thank you so much. Can you send us a summary?","Çok teşekkürler. Bize bir özet gönderebilir misiniz?","Of course. I'll send you a short incident report by tomorrow morning.","Tabii. Yarın sabaha kadar kısa bir olay raporu göndereceğim.","by = en geç.",
 [["Of course. I'll send you short incident report until tomorrow morning.","a short report; 'en geç' için by.","I'll send you a short incident report by tomorrow morning.","edat"],["Of course. I will sending a report tomorrow.","will + yalın hâl.","I'll send a report tomorrow.","fiil-kalibi"]])],
"Merve paniklemiş müşteri olsun ve sorsun: What happened? When will it be fixed? Burak sakin ve net cevaplasın: I'm looking into it, I'll update you …");

C.LV.explain=B("Yöneticiye sade anlatmak","Explaining tech to a non-technical manager","🗣️",["Genel müdür","👔"],[
W("💬","in simple terms","basitçe","In simple terms, the system was overloaded.","Basitçe söylemek gerekirse, sistem aşırı yüklendi.","","in simpıl törmz","B1"),
W("🏋️","overloaded","aşırı yüklenmiş","The server was overloaded.","Sunucu aşırı yüklenmişti.","","ouvırloudıd","B2"),
W("🚗","like a traffic jam","trafik sıkışıklığı gibi","It's like a traffic jam.","Trafik sıkışıklığı gibi.","Benzetme yapmak anlatmayı kolaylaştırır","layk ı trefik cem","B1"),
W("💰","cost-effective","maliyet açısından verimli","This is the most cost-effective option.","Bu, maliyet açısından en verimli seçenek.","","kost ifektiv","B2"),
W("🛑","prevent","önlemek","This will prevent future problems.","Bu, gelecekteki sorunları önleyecek.","prevent from denmez (prevent something)","privent","B1"),
W("🔁","in other words","başka bir deyişle","In other words, we need more memory.","Başka bir deyişle, daha fazla belleğe ihtiyacımız var.","","in adhır wördz","B1"),
W("📌","the bottom line","işin özü","The bottom line is we need to upgrade.","İşin özü, yükseltme yapmamız gerekiyor.","","dı batım layn","B2"),
W("🤔","Does that make sense?","Anlaşılır oldu mu?","Does that make sense?","Anlaşılır oldu mu?","Anlattıktan sonra kontrol etmek için","daz dhet meyk sens","B1")],[
T("I heard the system was very slow yesterday. What happened, in simple terms?","Dün sistemin çok yavaş olduğunu duydum. Basitçe ne oldu?","In simple terms, too many users were working at the same time, and the system was overloaded.","Basitçe söylemek gerekirse, aynı anda çok fazla kullanıcı çalışıyordu ve sistem aşırı yüklendi.","users çoğul: were.",
 [["Simply, too many users was working at the same time.","users çoğul: were.","Too many users were working at the same time.","tekil-cogul"],["In simple terms, the system was overload.","Sıfat: overloaded.","The system was overloaded.","fiil-kalibi"]]),
T("I don't understand the technical part.","Teknik kısmı anlamıyorum.","It's like a traffic jam: too many cars on one small road.","Trafik sıkışıklığı gibi: küçük bir yolda çok fazla araba.","Benzetme: It's like …",
 [["It's like traffic jam: too much cars on a small road.","a traffic jam; cars sayılabilir: too many.","It's like a traffic jam: too many cars on one small road.","sayilamaz"],["It looks a traffic jam.","Benzetme: It's like … ya da It looks like …","It's like a traffic jam.","edat"]]),
T("I see. So what do we need to do?","Anlıyorum. Peki ne yapmamız gerekiyor?","In other words, we need more memory and a better schedule for the heavy jobs.","Başka bir deyişle, daha fazla belleğe ve ağır işler için daha iyi bir zamanlamaya ihtiyacımız var.","memory (bellek) sayılamaz.",
 [["In other words, we need more memories.","Bilgisayar belleği sayılamaz: more memory.","We need more memory.","sayilamaz"],["By other words, we need more memory.","Kalıp: in other words.","In other words, we need more memory.","edat"]]),
T("How much will it cost?","Ne kadara mal olur?","The cheapest option is to reschedule the jobs, which costs nothing.","En ucuz seçenek işlerin saatini değiştirmek; bunun maliyeti yok.","cheap → the cheapest. is to + fiil.",
 [["The most cheap option is to reschedule the jobs.","cheap → the cheapest.","The cheapest option is to reschedule the jobs.","kelime-secimi"],["The cheapest option is reschedule the jobs.","is to + fiil.","The cheapest option is to reschedule the jobs.","fiil-kalibi"]]),
T("And the memory?","Ya bellek?","That would cost more, but it would prevent the problem in the future.","O daha pahalı olur ama gelecekte sorunu önler.","Varsayımsal anlatım: would.",
 [["That would cost more, but it will prevent the problem.","Varsayımsal anlatımda would ile devam et.","…but it would prevent the problem in the future.","zaman"],["That costs more but prevents from the problem.","prevent'ten sonra from gelmez.","It would prevent the problem.","edat"]]),
T("So what's your recommendation?","Peki önerin ne?","The bottom line is: let's reschedule the jobs now and add memory next quarter.","İşin özü: işlerin saatini şimdi değiştirelim, belleği gelecek çeyrekte ekleyelim.","let's + yalın fiil.",
 [["The bottom line is: let's to reschedule the jobs now.","let's'ten sonra to gelmez.","Let's reschedule the jobs now.","fiil-kalibi"],["The bottom line is, we reschedule now and memory next quarter add.","Sıra Türkçe.","Let's reschedule the jobs now and add memory next quarter.","kelime-sirasi"]]),
T("📍 You finish explaining.","📍 Anlatmayı bitirdin.","Does that make sense?","Anlaşılır oldu mu?","make'li soruda does.",
 [["Is that make sense?","make'li soruda does: Does that make sense?","Does that make sense?","soru-yapisi"],["Did you understand me?","Sert duyulabilir; Does that make sense? daha nazik.","Does that make sense?","kibarlik"]]),
T("Yes, perfectly. Thank you for explaining it so clearly.","Evet, çok net. Bu kadar açık anlattığın için teşekkürler.","You're welcome. I'll send you a one-page summary.","Rica ederim. Size bir sayfalık bir özet göndereceğim.","a one-page summary: article + tireli sıfat.",
 [["You're welcome. I'll send you one page summary.","a one-page summary.","I'll send you a one-page summary.","article"],["Not at all. I send a summary.","Söz: I'll send.","I'll send you a summary.","zaman"]])],
"Burak, işinden teknik bir konuyu Merve'ye 3 cümleyle ve bir benzetmeyle anlatsın (It's like …). Merve anlamadığı yeri sorsun; sonunda Burak Does that make sense? desin.");

C.LV.small=B("İş yerinde sohbet","Small talk at work","☕",["İş arkadaşı James","🧑‍💻"],[
W("☕","coffee break","kahve molası","Let's have a coffee break.","Kahve molası verelim.","","kofi breyk","A2"),
W("🌴","day off","izin günü","I'm taking a day off on Friday.","Cuma izin alıyorum.","","dey of","A2"),
W("🏝️","annual leave","yıllık izin","How much annual leave do you have?","Ne kadar yıllık iznin var?","Amerika'da: vacation days","enyuıl liiv","B1"),
W("🎮","hobby","hobi","What are your hobbies?","Hobilerin neler?","","hobi","A1"),
W("🏃","training for","…için antrenman yapmak","I'm training for a HYROX race.","Bir HYROX yarışı için antrenman yapıyorum.","","treyning for","B1"),
W("📺","binge-watch","art arda izlemek","We binge-watched a series all weekend.","Bütün hafta sonu bir diziyi art arda izledik.","","binc woç","B2"),
W("👋","How's it going?","Nasıl gidiyor?","Hey, how's it going?","Selam, nasıl gidiyor?","","hauz it gouing","A2"),
W("🥪","grab lunch","bir şeyler yemek (öğlen)","Do you want to grab lunch?","Öğlen bir şeyler yiyelim mi?","Gündelik dil","greb lanç","B1")],[
T("Hey Burak, how's it going?","Selam Burak, nasıl gidiyor?","Not bad, thanks! A bit busy, but good. How about you?","Fena değil, teşekkürler! Biraz yoğun ama iyi. Sende?","a bit busy = biraz yoğun.",
 [["Not bad, thanks! Little busy, but good.","a bit busy ya da a little busy.","A bit busy, but good.","article"],["It is going. And you how?","Kalıp: Not bad, thanks. How about you?","Not bad, thanks! How about you?","ceviri"]]),
T("Pretty good. Did you do anything nice at the weekend?","Gayet iyi. Hafta sonu güzel bir şey yaptın mı?","Yes, my wife and I went cycling by the sea. It was lovely.","Evet, eşimle deniz kenarında bisiklete bindik. Çok güzeldi.","Özne: my wife and I. go cycling (to yok).",
 [["Yes, me and my wife went to cycling by the sea.","Özne olarak my wife and I; go cycling (to yok).","My wife and I went cycling by the sea.","edat"],["Yes, we did bicycle by the sea.","Kalıp: go cycling ya da go for a bike ride.","We went cycling by the sea.","ceviri"]]),
T("Nice! Do you do any other sports?","Güzel! Başka spor yapıyor musun?","Yes, I'm training for a HYROX race at the moment.","Evet, şu ara bir HYROX yarışı için antrenman yapıyorum.","at the moment ile -ing.",
 [["Yes, I train for a HYROX race at the moment.","at the moment ile -ing.","I'm training for a HYROX race.","zaman"],["Yes, I'm making training for HYROX.","Kalıp: I'm training for …","I'm training for a HYROX race.","ceviri"]]),
T("Wow, impressive! Are you taking any time off soon?","Vay, etkileyici! Yakında izin alıyor musun?","I'm taking a day off on Friday. We're going to visit my wife's family.","Cuma izin alıyorum. Eşimin ailesini ziyaret edeceğiz.","Plan: I'm taking. Günlerle on.",
 [["I'm taking a day off at Friday.","Günlerle on.","I'm taking a day off on Friday.","edat"],["I take a day off in Friday.","Plan için I'm taking; on Friday.","I'm taking a day off on Friday.","zaman"]]),
T("Lovely. Have you watched anything good lately?","Güzel. Son zamanlarda iyi bir şey izledin mi?","Yes, we've just finished a great crime series. We binge-watched it in a week.","Evet, harika bir polisiye diziyi yeni bitirdik. Bir haftada art arda izledik.","just finished: az önce. in a week = bir hafta içinde.",
 [["Yes, we just finished a great series since a week.","since gereksiz; in a week.","We binge-watched it in a week.","edat"],["Yes, we have watched a series last week.","last week ile Past Simple.","We watched a great series last week.","zaman"]]),
T("I need a new one! What's it called?","Yeni bir diziye ihtiyacım var! Adı ne?","I can't remember the name. I'll send it to you later.","Adını hatırlayamıyorum. Sonra sana gönderirim.","Zamirle: send it to you.",
 [["I can't remember the name. I'll send you it later.","Zamirle: send it to you.","I'll send it to you later.","kelime-sirasi"],["I don't remember name. I send it later.","the name; söz: I'll send.","I'll send it to you later.","article"]]),
T("Thanks! Do you want to grab lunch?","Teşekkürler! Öğlen bir şeyler yiyelim mi?","Sure, I'd love to. Just give me five minutes.","Tabii, çok isterim. Bana beş dakika ver.","I'd love to = çok isterim.",
 [["Sure, I'd love. Give me five minute.","I'd love to; five minutes.","Sure, I'd love to. Just give me five minutes.","fiil-kalibi"],["Sure, I'm loving to.","Kalıp: I'd love to.","I'd love to.","durum-fiili"]]),
T("Great, see you downstairs.","Harika, aşağıda görüşürüz.","Perfect, see you in a bit!","Harika, birazdan görüşürüz!","see you in a bit = birazdan görüşürüz.",
 [["Perfect, see you after a little.","Kalıp: see you in a bit.","See you in a bit!","ceviri"],["Perfect, I see you down.","Kalıp: see you downstairs.","See you downstairs!","kelime-secimi"]])],
"Merve iş arkadaşı olsun ve pazartesi sabahı sohbeti başlatsın: How was your weekend? Burak 3 soruya doğal cevap versin ve bir soru da kendisi sorsun.");

C.LV.vendor=B("Tedarikçiyle pazarlık","Negotiating with a vendor","🤝",["Satış temsilcisi","🧑‍💼"],[
W("📄","contract","sözleşme","The contract ends in March.","Sözleşme martta bitiyor.","","kontrekt","B1"),
W("💲","discount","indirim","Can you offer a discount?","İndirim yapabilir misiniz?","","diskaunt","A2"),
W("🔄","renewal","yenileme","The renewal price is too high.","Yenileme fiyatı çok yüksek.","","rinyuuıl","B2"),
W("🧮","budget constraints","bütçe kısıtları","We have some budget constraints.","Bazı bütçe kısıtlarımız var.","","bacit kınstreynts","B2"),
W("↔️","meet halfway","ortada buluşmak","Could we meet halfway?","Ortada buluşabilir miyiz?","","miit hafwey","B2"),
W("📦","package","paket","What's included in the package?","Pakete neler dahil?","","pekıc","A2"),
W("✍️","sign","imzalamak","We're ready to sign.","İmzalamaya hazırız.","g okunmaz: 'sayn'","sayn","A2"),
W("🖊️","in writing","yazılı olarak","Could you confirm that in writing?","Bunu yazılı olarak teyit edebilir misiniz?","","in rayting","B1")],[
T("Thanks for meeting us. So, the renewal price for next year is 20 percent higher.","Görüştüğünüz için teşekkürler. Gelecek yılın yenileme fiyatı yüzde 20 daha yüksek.","Thank you. Honestly, that's more than we expected.","Teşekkürler. Açıkçası beklediğimizden fazla.","more than we expected = beklediğimizden fazla.",
 [["Thank you. Honestly, that's more than we were expecting it.","Fazladan it; more than we expected.","That's more than we expected.","kelime-secimi"],["Thanks. Honestly, it is more from we expected.","Karşılaştırmada than.","That's more than we expected.","edat"]]),
T("Prices have gone up everywhere, I'm afraid.","Maalesef fiyatlar her yerde arttı.","I understand, but we have some budget constraints this year.","Anlıyorum ama bu yıl bazı bütçe kısıtlarımız var.","Çoğul: constraints.",
 [["I understand, but we have some budget constraint this year.","Çoğul: constraints.","We have some budget constraints this year.","tekil-cogul"],["I am understanding, but our budget is limit.","understand -ing almaz; limited.","I understand, but our budget is limited.","durum-fiili"]]),
T("What did you have in mind?","Aklınızda ne vardı?","Could you offer a discount if we sign a three-year contract?","Üç yıllık sözleşme imzalarsak indirim yapabilir misiniz?","if'li kısımda geniş zaman. a three-year contract (year tekil).",
 [["Could you offer a discount if we will sign a three-year contract?","if'li kısımda will olmaz.","…if we sign a three-year contract?","zaman"],["Could you make discount for three years contract?","a discount; a three-year contract.","Could you offer a discount for a three-year contract?","article"]]),
T("We could do 5 percent.","Yüzde 5 yapabiliriz.","That's a start. Could we meet halfway, at 10 percent?","Bu bir başlangıç. Yüzde 10'da, ortada buluşabilir miyiz?","meet halfway = ortada buluşmak.",
 [["That's a start. Could we meet in the half way?","Kalıp: meet halfway.","Could we meet halfway?","ceviri"],["That's a start. We can meet half, 10 percent?","Kalıp: meet halfway; soru yapısı.","Could we meet halfway, at 10 percent?","soru-yapisi"]]),
T("Hmm. If you add the support package, I can offer 10 percent.","Hmm. Destek paketini eklerseniz yüzde 10 verebilirim.","What exactly is included in the support package?","Destek paketine tam olarak neler dahil?","Edilgen: is included.",
 [["What exactly is include in the support package?","Edilgen: is included.","What exactly is included in the support package?","fiil-kalibi"],["What exactly the support package includes?","Soru yapısı: What does … include?","What does the support package include?","soru-yapisi"]]),
T("Twenty-four-seven support and two training days.","7/24 destek ve iki günlük eğitim.","That sounds reasonable. We'd need it in writing before we sign.","Makul görünüyor. İmzalamadan önce yazılı olarak isteriz.","sound + sıfat. in writing = yazılı olarak.",
 [["That sounds reasonable. We need it in written.","Kalıp: in writing.","We'd need it in writing.","edat"],["That sounds reasonably.","sound + sıfat: reasonable.","That sounds reasonable.","kelime-secimi"]]),
T("Of course. I'll send the updated offer today.","Tabii. Güncel teklifi bugün göndereceğim.","Great. Once we've reviewed it, we'll get back to you by Friday.","Harika. İnceledikten sonra en geç cuma size döneriz.","once / when'li kısımda will olmaz.",
 [["Great. When we will review it, we'll get back to you.","When'li kısımda will olmaz; once we've reviewed.","Once we've reviewed it, we'll get back to you.","zaman"],["Great. After review, we return you Friday.","Kalıp: get back to you by Friday.","We'll get back to you by Friday.","ceviri"]]),
T("Sounds good. It's a pleasure working with you.","Güzel. Sizinle çalışmak bir zevk.","Likewise. Thank you for being flexible.","Aynı şekilde. Esnek davrandığınız için teşekkürler.","Thank you for + -ing.",
 [["Likewise. Thank you for be flexible.","for'dan sonra -ing: being.","Thank you for being flexible.","fiil-kalibi"],["Me too. Thanks for your flexible.","Kalıp: Likewise; flexible sıfat: for being flexible.","Likewise. Thank you for being flexible.","kelime-secimi"]])],
"Merve satıcı olsun ve evdeki bir eşyayı Burak'a pahalıya satmaya çalışsın. Burak kibarca pazarlık etsin: Could we meet halfway?",
"Rakamlar örnek.");

C.LV.onboard=B("Yeni iş arkadaşını karşılamak","Welcoming a new colleague","👋",["Yeni çalışan Elif","👩‍💻"],[
W("🚢","welcome aboard","aramıza hoş geldin","Welcome aboard!","Aramıza hoş geldin!","","welkım ıbord","B1"),
W("🗺️","show around","gezdirmek, tanıtmak","Let me show you around.","Sana etrafı göstereyim.","","şou ıraund","B1"),
W("🔐","access","erişim","Do you have access to the systems?","Sistemlere erişimin var mı?","get access to","ekses","B1"),
W("🚀","get started","başlamak","Let's get started with the basics.","Temel konularla başlayalım.","","get startıd","A2"),
W("🙋","feel free to","çekinmeden …","Feel free to ask anything.","İstediğini sormaktan çekinme.","feel free to + yalın fiil","fiil frii tu","A2"),
W("🧑‍🏫","mentor","mentor, rehber","I'll be your mentor for the first month.","İlk ay mentorun ben olacağım.","","mentor","B1"),
W("📚","documentation","dokümantasyon","All the documentation is on the wiki.","Bütün dokümantasyon wiki'de.","Sayılamaz","dokyumınteyşın","B1"),
W("🧩","get the hang of","alışmak, kavramak","You'll get the hang of it quickly.","Çabuk alışırsın.","Gündelik kalıp","get dı heng ov","B2")],[
T("Hi, I'm Elif. It's my first day.","Merhaba, ben Elif. Bugün ilk günüm.","Hi, Elif! Welcome aboard. I'm Burak, and I'll be your mentor this month.","Merhaba Elif! Aramıza hoş geldin. Ben Burak, bu ay mentorun olacağım.","will be your mentor.",
 [["Hi, Elif! Welcome. I'm Burak, I will your mentor.","will be your mentor.","I'll be your mentor this month.","fiil-kalibi"],["Hi Elif! Welcome to aboard.","Kalıp: Welcome aboard!","Welcome aboard!","edat"]]),
T("Thank you! I'm a bit nervous.","Teşekkürler! Biraz gerginim.","Don't worry, everyone was nervous on their first day.","Endişelenme, herkes ilk gününde gergindi.","everyone tekil fiil alır: was.",
 [["Don't worry, everyone were nervous.","everyone tekil fiil alır: was.","Everyone was nervous on their first day.","tekil-cogul"],["Don't be worry, everybody is nervous first day.","Don't worry; on their first day.","Don't worry, everyone was nervous on their first day.","kelime-secimi"]]),
T("What should I do first?","İlk ne yapmalıyım?","First, let me show you around. Then we'll check your system access.","Önce sana etrafı göstereyim. Sonra sistem erişimlerine bakarız.","Kalıp: show someone around.",
 [["First, let me show you the around.","Kalıp: show you around.","Let me show you around.","article"],["First, I show you around. Then check access.","let me show; we'll check.","First, let me show you around. Then we'll check your access.","fiil-kalibi"]]),
T("📍 After the tour: I don't have access to the production system yet.","📍 Turdan sonra: Canlı sisteme henüz erişimim yok.","That's normal. I've already asked the security team, so you should get it by tomorrow.","Normal. Güvenlik ekibine zaten sordum; yarına kadar alırsın herhalde.","should = muhtemelen (beklenti).",
 [["That's normal. I already asked the security team yesterday, so you get it tomorrow.","Beklenti için should get it.","You should get it by tomorrow.","kelime-secimi"],["That's normal. I have asked security team yesterday.","yesterday ile Past Simple; the security team.","I asked the security team yesterday.","zaman"]]),
T("Where can I find the procedures?","Prosedürleri nerede bulabilirim?","All the documentation is on our wiki. I'll send you the link.","Bütün dokümantasyon wiki'mizde. Sana linki gönderirim.","documentation sayılamaz: is.",
 [["All the documentations are on our wiki.","documentation sayılamaz.","All the documentation is on our wiki.","sayilamaz"],["All documents in wiki. I send link you.","Fiil ve sıra eksik.","All the documentation is on our wiki. I'll send you the link.","ozne-eksik"]]),
T("Is it OK if I ask a lot of questions?","Çok soru sorsam sorun olur mu?","Of course! Feel free to ask anything. There are no stupid questions.","Tabii ki! İstediğini sor. Aptalca soru yoktur.","feel free to + yalın fiil.",
 [["Of course! Feel free to asking anything.","feel free to + yalın: ask.","Feel free to ask anything.","fiil-kalibi"],["Sure! Don't hesitate asking.","Kalıp: Don't hesitate to ask ya da Feel free to ask.","Feel free to ask anything.","fiil-kalibi"]]),
T("Thanks. It feels like a lot of information.","Teşekkürler. Çok fazla bilgi gibi geliyor.","It is, but you'll get the hang of it quickly.","Öyle, ama çabuk alışırsın.","get the hang of it = alışmak, kavramak.",
 [["It is, but you'll get used it quickly.","get used to it.","You'll get used to it quickly.","edat"],["Yes, but you will be habit quickly.","Kalıp: you'll get the hang of it.","You'll get the hang of it quickly.","ceviri"]]),
T("Thank you, Burak. You've been very helpful.","Teşekkürler Burak. Çok yardımcı oldun.","My pleasure. Let's grab a coffee and get started.","Ne demek. Bir kahve alıp başlayalım.","My pleasure = ne demek, memnuniyetle.",
 [["My pleasure. Let's grab a coffee and start to work it.","Kalıp: get started.","Let's get started.","kelime-secimi"],["Not important. Let's coffee.","Kalıp: My pleasure; grab a coffee.","My pleasure. Let's grab a coffee.","ceviri"]])],
"Merve yeni çalışan olsun. Burak evi bir ofis gibi gezdirsin: This is the kitchen, the documentation is here … Merve 3 soru sorsun.");

C.LV.slack=B("Slack ve Teams mesajları","Writing chat messages at work","💬",["Ekip kanalı","💬"],[
W("👀","FYI","bilgin olsun","FYI, the server will restart at 10.","Bilgin olsun, sunucu saat 10'da yeniden başlayacak.","for your information","ef way ay","B1"),
W("⏱️","ASAP","en kısa sürede","Please check this ASAP.","Lütfen buna en kısa sürede bak.","Müşteriye yazarken açık yaz: as soon as possible","ey es ey pi","B1"),
W("🔍","take a look","bakmak","Could you take a look at this ticket?","Bu kayda bakabilir misin?","","teyk ı luk","A2"),
W("📢","heads-up","önceden haber","Just a heads-up: I'm off tomorrow.","Haberin olsun: yarın izinliyim.","","hedz ap","B2"),
W("📝","noted","anlaşıldı, not aldım","Noted, thanks!","Anlaşıldı, teşekkürler!","","noutıd","B1"),
W("🏃","on it","ilgileniyorum","I'm on it.","İlgileniyorum.","Kısa ve çok kullanılır","on it","B1"),
W("🎫","ticket","kayıt, talep","I've created a ticket for this.","Bunun için bir kayıt açtım.","","tikit","A2"),
W("✔️","done","tamam, bitti","Done! The user is unlocked.","Tamam! Kullanıcının kilidi açıldı.","","dan","A1")],[
T("Anna: Can someone check why the batch job failed? 🙏","Anna: Biri toplu işin neden başarısız olduğuna bakabilir mi? 🙏","I'm on it. I'll update you in 15 minutes.","İlgileniyorum. 15 dakika içinde bilgi veririm.","I'm on it = ilgileniyorum.",
 [["I'm in it. I'll update you in 15 minutes.","Kalıp: I'm on it.","I'm on it.","edat"],["I will on it.","Kalıp: I'm on it.","I'm on it.","fiil-kalibi"]]),
T("Anna: Thanks! Any idea what happened?","Anna: Teşekkürler! Ne olduğuna dair bir fikrin var mı?","Looks like the job ran out of memory. I'm restarting it now.","Görünüşe göre işin belleği tükenmiş. Şimdi yeniden başlatıyorum.","run out of → ran out of. Looks like = görünüşe göre.",
 [["Looks like the job run out of memory.","Geçmiş: ran out of.","Looks like the job ran out of memory.","zaman"],["It looks the job ran out memory.","Looks like; run out of.","Looks like the job ran out of memory.","edat"]]),
T("Mehmet: Quick question: can you unlock user TEST01 in PRD?","Mehmet: Hızlı bir soru: PRD'de TEST01 kullanıcısının kilidini açabilir misin?","Done! Could you ask them to try again?","Tamam! Tekrar denemelerini söyleyebilir misin?","ask someone to + fiil.",
 [["Done! Can you say them to try again?","say'den sonra kişi gelmez: ask ya da tell them.","Could you ask them to try again?","kelime-secimi"],["Finished! Try again tell them.","Kısa ve sıra karışık.","Done! Could you ask them to try again?","kelime-sirasi"]]),
T("📍 You need to tell the team you'll be off tomorrow.","📍 Ekibe yarın izinli olacağını söylemen gerekiyor.","Just a heads-up: I'm off tomorrow. Onur is covering for me.","Haberiniz olsun: yarın izinliyim. Yerime Onur bakıyor.","I'm off = izinliyim. cover for = birinin yerine bakmak.",
 [["Just a heads-up: I'm off tomorrow. Onur is covering me.","Birinin yerine bakmak: cover for.","Onur is covering for me.","edat"],["Information: tomorrow I am in leave.","Kalıp: I'm off tomorrow ya da I'm on leave tomorrow.","Just a heads-up: I'm off tomorrow.","ceviri"]]),
T("Manager: Noted. Can you hand over the open tickets?","Yönetici: Not aldım. Açık kayıtları devredebilir misin?","Sure. I'll send Onur a list of open tickets before I log off.","Tabii. Çıkmadan önce Onur'a açık kayıtların listesini gönderirim.","before'lu kısımda will olmaz. send someone something.",
 [["Sure. I'll send to Onur a list before I will log off.","send someone something (to yok); before'lu kısımda will olmaz.","I'll send Onur a list before I log off.","zaman"],["Sure. I give Onur list of tickets.","Söz: I'll send; a list.","I'll send Onur a list of open tickets.","article"]]),
T("📍 A customer writes: The system is very slow!!!","📍 Bir müşteri yazıyor: Sistem çok yavaş!!!","Hi, thanks for letting us know. We're looking into it and will update you shortly.","Merhaba, haber verdiğiniz için teşekkürler. İnceliyoruz ve kısa süre içinde bilgi vereceğiz.","Thanks for + -ing.",
 [["Hi, thanks for let us know.","for'dan sonra -ing: letting.","Thanks for letting us know.","fiil-kalibi"],["Hi, we know. Wait.","Müşteriye fazla sert.","Thanks for letting us know. We're looking into it.","kibarlik"]]),
T("Anna: The batch job is OK now. Thank you!","Anna: Toplu iş artık düzgün. Teşekkürler!","No problem! I've added more memory, so it shouldn't happen again.","Rica ederim! Daha fazla bellek ekledim, tekrar olmaması lazım.","shouldn't = olmaması beklenir. memory sayılamaz.",
 [["No problem! I added more memory, so it mustn't happen again.","Beklenti için shouldn't; mustn't yasak demek.","…so it shouldn't happen again.","kelime-secimi"],["No problem! I've added more memories.","memory (bellek) sayılamaz.","I've added more memory.","sayilamaz"]]),
T("Manager: Great work today, everyone 👏","Yönetici: Bugün harika iş çıkardınız herkes 👏","Thanks! Have a good evening, everyone.","Teşekkürler! Herkese iyi akşamlar.","Have a good evening = iyi akşamlar.",
 [["Thanks! Good evenings everyone.","Kalıp: Have a good evening.","Have a good evening, everyone.","tekil-cogul"],["Thanks! See you tomorrow, everyone!","Az önce yarın izinli olduğunu yazdın 🙂","Have a good evening, everyone.","icerik"]])],
"Gün içinde birbirinize 5 kısa İngilizce mesaj atın (gerçekten WhatsApp'tan!): I'm on it, Done!, Just a heads-up, Noted, Thanks for letting me know.");

C.CAREER.push('g9','job8','perf','g10','oncall','explain','g11','small','vendor','g12','onboard','slack','g13');
C.SOONJ=[["🌍","Uluslararası toplantı","Running a meeting in English"],["🧑‍⚖️","Zor müşteri","Handling a difficult customer"],["🔁","Gramer 14","used to / be used to / get used to"]];
require('./writer.js')(C,out);
