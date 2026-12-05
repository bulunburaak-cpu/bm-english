// Tur B: ikiniz için 8 yeni sahne
const fs=require('fs'),vm=require('vm');
const [src,out]=process.argv.slice(2);
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(src,'utf8'),ctx);
const C=JSON.parse(JSON.stringify(ctx.window.C));
const W=(e,w,tr,ex,exTr,note,oku,lvl)=>({e,w,tr,ex,exTr,note:note||"",oku:oku||"",lvl});
const T=(npc,npcTr,who,best,tr,why,wrong,extra,alt)=>({npc,npcTr,who,opts:[{t:best,ok:true,tr,why},...(extra||[]),...wrong.map(x=>({t:x[0],fb:x[1],fix:x[2],tag:x[3]}))],alt:alt||[]});
const L=(t,en,e,npc,words,scene,duo)=>({t,en,e,who:"ikiniz",npc,words,scene,duo});

C.LV.doctor=L("Doktorda","At the doctor's","🩺",["Doktor","👩‍⚕️"],[
W("🩺","GP","aile hekimi (İngiltere)","We need to see a GP.","Bir aile hekimine görünmemiz lazım.","General Practitioner; Amerika'da: family doctor","ci pi","B1"),
W("📋","symptoms","belirtiler","What are your symptoms?","Belirtileriniz neler?","","simptımz","B1"),
W("🌡️","temperature","ateş; sıcaklık","I think she has a temperature.","Sanırım ateşi var.","have a temperature = ateşi olmak","tempriçır","A2"),
W("😵‍💫","dizzy","başı dönen","I feel dizzy.","Başım dönüyor.","","dizi","B1"),
W("🔴","rash","kızarıklık, döküntü","She has a rash on her arm.","Kolunda kızarıklık var.","","reş","B1"),
W("🤧","sneeze","hapşırmak","I can't stop sneezing.","Hapşırmayı durduramıyorum.","","sniiz","A2"),
W("💧","drink plenty of water","bol su içmek","Drink plenty of water and rest.","Bol su için ve dinlenin.","","drink plenti ov wotır","A2"),
W("💐","Get well soon!","Geçmiş olsun!","Get well soon, Merve!","Geçmiş olsun Merve!","Biri hastayken söylenir","get wel suun","A2")],[
T("Hello, how can I help you today?","Merhaba, bugün size nasıl yardımcı olabilirim?","m","I don't feel well. I feel dizzy and tired.","Kendimi iyi hissetmiyorum. Başım dönüyor ve yorgunum.","I don't feel well = kendimi iyi hissetmiyorum. I feel + sıfat.",
 [["I am not feel good.","am ile feel birlikte olmaz: I don't feel well.","I don't feel well.","fiil-kalibi"],["I feel myself bad.","Türkçedeki 'kendimi' çevirisi; İngilizcede I feel bad ya da I don't feel well.","I don't feel well.","ceviri"]],null,["I don't feel well.","I feel dizzy and tired."]),
T("How long has she felt like this?","Ne zamandır böyle hissediyor?","b","She's felt like this since Tuesday.","Salıdan beri böyle hissediyor.","since + başlangıç noktası: Present Perfect (has felt).",
 [["She feels like this since Tuesday.","since ile geniş zaman olmaz: She's felt ya da She's been feeling.","She's felt like this since Tuesday.","zaman"],["She felt like this from Tuesday.","'…den beri' için since + Present Perfect.","She's felt like this since Tuesday.","edat"]],
 [{t:"She's been feeling like this since Tuesday.",ok:true,why:"Bu da doğru: süren durumu vurgular."}]),
T("Do you have a temperature?","Ateşiniz var mı?","m","Yes, a little. It was 38 this morning.","Evet, biraz. Bu sabah 38'di.","a little = biraz. Sabah geçti: was.",
 [["Yes, little. It is 38 this morning.","a little (a ile); sabah geçti: was.","Yes, a little. It was 38 this morning.","zaman"],["Yes, I have fever 38.","a fever ya da a temperature; sayıyı ayrı söyle.","Yes, it was 38 this morning.","article"]],null,["Yes, a little."]),
T("Any other symptoms?","Başka belirti var mı?","b","She's been sneezing a lot, and she has a rash on her arm.","Çok hapşırıyor ve kolunda kızarıklık var.","has been sneezing: süren durum. Kolda: on her arm.",
 [["She is sneezing very much and has rash in her arm.","a rash; kolda: on her arm. a lot daha doğal.","She's been sneezing a lot, and she has a rash on her arm.","edat"],["She sneezed many and rash on arm.","Fiil eksik; many yerine a lot.","She's been sneezing a lot.","ozne-eksik"]]),
T("It looks like an allergy. Are you allergic to anything?","Alerji gibi görünüyor. Bir şeye alerjiniz var mı?","m","I'm not sure. Maybe pollen?","Emin değilim. Belki polen?","I'm not sure = emin değilim.",
 [["I am not sure from it.","Kısa cevap yeter: I'm not sure.","I'm not sure.","edat"],["Not sure I am.","Türkçe sıra.","I'm not sure.","kelime-sirasi"]],null,["I'm not sure.","Maybe pollen."]),
T("Take one of these tablets a day and drink plenty of water.","Günde bu tabletlerden bir tane alın ve bol su için.","b","Sorry, should she take it before or after food?","Pardon, yemekten önce mi sonra mı almalı?","Should she …? = …malı mı? Seçenek sorusu: before or after.",
 [["Sorry, she should take before food or after?","Soruda should başa gelir; it eksik.","Should she take it before or after food?","soru-yapisi"],["Sorry, must she to take before eating?","must / should'dan sonra to gelmez.","Should she take it before food?","fiil-kalibi"]]),
T("After food is best. Come back if you don't feel better in a week.","Yemekten sonra en iyisi. Bir haftada iyileşmezseniz tekrar gelin.","m","OK, thank you very much, doctor.","Tamam, çok teşekkürler doktor.","Kibar kapanış.",
 [["OK, thank you very much, teacher.","Doktora doctor denir.","Thank you, doctor.","kelime-secimi"],["OK, thanks doctor very much.","very much sonda gelir: Thank you very much.","Thank you very much, doctor.","kelime-sirasi"]],null,["Thank you, doctor."]),
T("📍 Outside, Merve smiles: I feel a bit better already.","📍 Dışarıda Merve gülümsüyor: Şimdiden biraz daha iyiyim.","b","I'm glad to hear that. Let's get you some soup.","Buna sevindim. Sana biraz çorba alalım.","I'm glad to hear that = buna sevindim. get you something = sana bir şey almak.",
 [["I'm glad for hear that.","glad to + fiil: glad to hear.","I'm glad to hear that.","fiil-kalibi"],["I am happy of this. Let's take soup you.","Kalıplar: I'm glad to hear that; get you some soup.","I'm glad to hear that. Let's get you some soup.","ceviri"]])],
"Biri doktor olsun. Diğeri belirtilerini anlatsın: I feel …, I have …, since … Sonunda Get well soon! deyin.");

C.LV.anniv=L("Yıl dönümü yemeği","Our anniversary dinner","💍",["Garson","🤵‍♂️"],[
W("💍","anniversary","yıl dönümü","Today is our wedding anniversary.","Bugün evlilik yıl dönümümüz.","","enivörsıri","B1"),
W("🕯️","candlelit dinner","mum ışığında akşam yemeği","Let's have a candlelit dinner.","Mum ışığında bir akşam yemeği yiyelim.","","kendılit dinır","B1"),
W("🎁","surprise","sürpriz","I have a surprise for you.","Sana bir sürprizim var.","","sırprayz","A2"),
W("🥂","Cheers!","Şerefe!","Cheers! To us!","Şerefe! Bize!","","çiırz","A1"),
W("🗣️","make a toast","kadeh kaldırmak","I'd like to make a toast.","Kadeh kaldırmak istiyorum.","","meyk ı toust","B1"),
W("🍀","lucky","şanslı","I'm so lucky to have you.","Sana sahip olduğum için çok şanslıyım.","","laki","A2"),
W("💞","romantic","romantik","This place is so romantic.","Burası çok romantik.","","roumentik","A2"),
W("📸","memory","anı","This is my favourite memory.","Bu benim en sevdiğim anım.","Hafıza anlamı da var","memıri","A2")],[
T("Good evening. Are you celebrating something special tonight?","İyi akşamlar. Bu akşam özel bir şey mi kutluyorsunuz?","b","Yes, it's our wedding anniversary today.","Evet, bugün evlilik yıl dönümümüz.","wedding anniversary = evlilik yıl dönümü.",
 [["Yes, today is our marriage birthday.","Türkçe çeviri gibi; doğrusu wedding anniversary.","It's our wedding anniversary.","ceviri"],["Yes, we are celebrating our anniversary since today.","since gereksiz; kısa: It's our anniversary today.","Yes, it's our wedding anniversary today.","edat"]]),
T("Congratulations! Here's a table by the window.","Tebrikler! Pencere kenarında bir masa.","m","Oh, it's so romantic! Thank you.","Ah, çok romantik! Teşekkürler.","so romantic = çok romantik.",
 [["Oh, is very romantic!","Özne eksik: It's.","Oh, it's so romantic!","ozne-eksik"],["Oh, romantic too much!","too much olumsuz anlam taşır; so romantic.","It's so romantic!","kelime-secimi"]],null,["It's so romantic!"]),
T("Would you like to see the drinks menu?","İçecek menüsünü görmek ister misiniz?","b","Yes, please. What would you recommend?","Evet, lütfen. Ne önerirsiniz?","What would you recommend? = ne önerirsiniz? Kibar ve çok kullanışlı.",
 [["Yes. What do you advise us?","Doğal kalıp: What would you recommend?","What would you recommend?","kelime-secimi"],["Yes. Which you recommend?","Soruda would gerekir.","What would you recommend?","soru-yapisi"]]),
T("📍 The drinks arrive. Enjoy!","📍 İçecekler geldi. Afiyet olsun!","b","Merve, I'd like to make a toast. To us, and to many more years together!","Merve, kadeh kaldırmak istiyorum. Bize ve birlikte daha nice yıllara!","Kadeh kaldırırken To … = …e!",
 [["Merve, for us and for many years more together!","Kadeh kaldırırken To us! denir; many more years.","To us, and to many more years together!","edat"],["Merve, to us, and to much more years!","years sayılabilir: many more years.","To many more years together!","sayilamaz"]]),
T("Would you like me to take a photo of you two?","İkinizin fotoğrafını çekmemi ister misiniz?","m","Yes, please! That's very kind of you.","Evet, lütfen! Çok naziksiniz.","That's very kind of you = çok naziksiniz.",
 [["Yes, please! You are very kind of you.","Kalıp: That's very kind of you.","That's very kind of you.","kelime-secimi"],["Yes! Take us photo please.","Kalıp: take a photo of us.","Could you take a photo of us?","ceviri"]],null,["Yes, please!"]),
T("📍 Burak gives Merve a small box.","📍 Burak, Merve'ye küçük bir kutu uzatıyor.","b","I have a little surprise for you. I hope you like it.","Sana küçük bir sürprizim var. Umarım beğenirsin.","I hope you like it: hope'tan sonra geniş zaman.",
 [["I have a little surprise to you. I hope you will liking it.","surprise for you; hope you like it.","I have a little surprise for you. I hope you like it.","edat"],["There is a small surprise you have.","Anlam karışık.","I have a little surprise for you.","kelime-sirasi"]]),
T("📍 Merve opens the box.","📍 Merve kutuyu açıyor.","m","It's beautiful! I'm so lucky to have you.","Çok güzel! Sana sahip olduğum için çok şanslıyım.","lucky to have you = sana sahip olduğum için şanslıyım.",
 [["It's beautiful! I'm so lucky for having you.","Kalıp: lucky to have you.","I'm so lucky to have you.","fiil-kalibi"],["Beautiful is! I am very luck.","Türkçe sıra; sıfat: lucky.","It's beautiful! I'm so lucky.","kelime-sirasi"]],null,["It's beautiful!","I'm so lucky to have you."]),
T("Can I get you anything else? Maybe dessert for the happy couple?","Başka bir şey getirebilir miyim? Mutlu çifte belki tatlı?","b","Yes, we'll share the chocolate cake, please. And could we have the bill afterwards?","Evet, çikolatalı keki paylaşacağız. Sonra da hesabı alabilir miyiz?","afterwards = sonra. Karar o anda: we'll share.",
 [["Yes, we share chocolate cake. And bill after.","Karar için we'll; the eksik.","We'll share the chocolate cake. Could we have the bill afterwards?","zaman"],["Yes, one chocolate cake for sharing us.","Doğal kalıp: We'll share the chocolate cake.","We'll share the chocolate cake, please.","ceviri"]])],
"Birbirinize İngilizce kadeh kaldırın (su da olur!): To us! Sonra bu yılın en sevdiğiniz anısını anlatın: My favourite memory is …");

C.LV.returns=L("İade ve şikâyet","Returns and complaints","↩️",["Müşteri hizmetleri","🧑‍💼"],[
W("↩️","return","iade etmek","I'd like to return this jacket.","Bu ceketi iade etmek istiyorum.","","ritörn","A2"),
W("💸","refund","para iadesi","Can I get a refund?","Paramı geri alabilir miyim?","","riifand","B1"),
W("🔧","faulty","bozuk, kusurlu (ürün)","This kettle is faulty.","Bu su ısıtıcısı bozuk.","","folti","B1"),
W("🧾","proof of purchase","satın alma belgesi","Do you have proof of purchase?","Satın alma belgeniz var mı?","Genelde fiş","pruuf ov pörçıs","B1"),
W("😤","complaint","şikâyet","I'd like to make a complaint.","Şikâyette bulunmak istiyorum.","make a complaint","kımpleynt","B1"),
W("👔","manager","müdür","Could I speak to the manager?","Müdürle görüşebilir miyim?","","menıcır","A2"),
W("🏷️","store credit","mağaza kredisi (para yerine)","We can offer you store credit.","Size mağaza kredisi verebiliriz.","","stor kredit","B2"),
W("🤝","sort it out","halletmek, çözmek","Don't worry, we'll sort it out.","Merak etmeyin, halledeceğiz.","İngilizlerin çok sevdiği kalıp","sort it aut","B1")],[
T("Hi, how can I help?","Merhaba, nasıl yardımcı olabilirim?","m","Hi! I'd like to return this jacket.","Merhaba! Bu ceketi iade etmek istiyorum.","I'd like to + fiil.",
 [["Hi! I want give back this jacket.","want to; doğru fiil: return.","I'd like to return this jacket.","fiil-kalibi"],["Hi! This jacket return.","Türkçe sıra, fiil eksik.","I'd like to return this jacket.","kelime-sirasi"]],null,["I'd like to return this jacket."]),
T("Sure. What's wrong with it?","Tabii. Nesi var?","m","It's too big, and the zip is broken.","Çok büyük ve fermuarı bozuk.","too big = fazla büyük. is broken = bozuk.",
 [["It's very big and zip broken.","Sorun için too; is eksik.","It's too big, and the zip is broken.","kelime-secimi"],["Is too big, the zip is break.","Özne eksik; bozuk: broken.","It's too big, and the zip is broken.","ozne-eksik"]],null,["It's too big.","The zip is broken."]),
T("Do you have the receipt?","Fişiniz var mı?","m","Yes, here it is.","Evet, işte.","Kalıp: Here it is.",
 [["Yes, here is it.","Sıra: here it is.","Yes, here it is.","kelime-sirasi"],["Yes, I have it receipt.","Gereksiz it; kısa cevap yeter.","Yes, here it is.","kelime-secimi"]],null,["Here it is.","Yes, here you are."]),
T("We can offer you store credit or an exchange.","Size mağaza kredisi ya da değişim önerebiliriz.","b","Actually, we'd prefer a refund, if that's possible.","Aslında mümkünse paramızı geri almayı tercih ederiz.","would prefer + isim = … tercih ederiz. if that's possible = mümkünse.",
 [["Actually, we prefer to refund.","refund burada isim: a refund; kibar istek için we'd prefer.","We'd prefer a refund, if that's possible.","kelime-secimi"],["Actually, we want money back now.","Sert duyulur.","We'd prefer a refund, if that's possible.","kibarlik"]]),
T("I'm afraid refunds are only possible within 14 days.","Maalesef para iadesi sadece 14 gün içinde mümkün.","b","I see, but the zip was already broken when we bought it.","Anlıyorum ama fermuar aldığımızda zaten bozuktu.","I see = anlıyorum. Geçmiş: was broken, bought.",
 [["I see, but the zip is already broken when we buy it.","Satın alma geçmişte: was broken, bought.","The zip was already broken when we bought it.","zaman"],["I understand but zip was broke already when buying.","broken (3. hâl); when we bought it.","The zip was already broken when we bought it.","fiil-kalibi"]]),
T("Oh, in that case it's faulty. Let me ask the manager.","Ah, o zaman ürün kusurlu. Müdüre sorayım.","m","Thank you. We'll wait here.","Teşekkürler. Burada bekleriz.","O anki söz: we'll wait.",
 [["Thank you. We wait here.","O anki söz için we'll wait.","We'll wait here.","zaman"],["Thanks. Here we wait.","Türkçe sıra.","We'll wait here.","kelime-sirasi"]],null,["Thank you."]),
T("Good news: we can give you a full refund.","İyi haber: paranızın tamamını iade edebiliriz.","b","That's great. Thank you for sorting it out.","Harika. Hallettiğiniz için teşekkürler.","Thank you for + -ing. sort it out = halletmek.",
 [["That's great. Thank you for sort it out.","for'dan sonra -ing: sorting.","Thank you for sorting it out.","fiil-kalibi"],["Great. Thanks you for solving.","Thanks you denmez: Thank you ya da Thanks.","Thank you for sorting it out.","kelime-secimi"]]),
T("Is there anything else I can help with?","Yardımcı olabileceğim başka bir şey var mı?","m","No, that's all. Have a nice day!","Hayır, bu kadar. İyi günler!","That's all = bu kadar.",
 [["No, it is all.","Kalıp: That's all.","No, that's all.","ceviri"],["No, finish. Good day!","Kaba ve kopuk.","No, that's all. Have a nice day!","kibarlik"]],null,["No, that's all, thank you."])],
"Evde bir eşya seçin. Biri mağaza çalışanı, diğeri müşteri olsun; iade isteyin ve kibarca ısrar edin: I see, but …");

C.LV.cinema=L("Sinemada","At the cinema","🎬",["Gişe görevlisi","🎟️"],[
W("🎬","film","film (İngiltere)","Which film do you want to see?","Hangi filmi görmek istiyorsun?","Amerika'da: movie","film","A1"),
W("🕖","showing","seans","What time is the next showing?","Bir sonraki seans saat kaçta?","","şouing","B1"),
W("💺","row","(koltuk) sırası","Can we sit in the middle row?","Ortadaki sırada oturabilir miyiz?","'rou' diye okunur","rou","A2"),
W("🍿","popcorn","patlamış mısır","Sweet or salted popcorn?","Tatlı mı tuzlu mu mısır?","","popkorn","A1"),
W("🔤","subtitles","altyazı","Is it in English with subtitles?","İngilizce altyazılı mı?","","sabtaytılz","B1"),
W("😂","funny","komik","The film was really funny.","Film gerçekten komikti.","","fani","A1"),
W("😱","scary","korkutucu","I don't like scary films.","Korku filmlerini sevmem.","","skeri","A2"),
W("⭐","recommend","tavsiye etmek","I'd recommend this film.","Bu filmi tavsiye ederim.","","rekımend","B1")],[
T("Hi! Which film would you like to see?","Merhaba! Hangi filmi izlemek istersiniz?","m","Two tickets for the comedy, please.","Komedi filmine iki bilet, lütfen.","Two tickets: çoğul. for the comedy.",
 [["Two ticket for comedy, please.","Çoğul: tickets; the comedy.","Two tickets for the comedy, please.","tekil-cogul"],["Comedy two tickets.","Türkçe sıra.","Two tickets for the comedy, please.","kelime-sirasi"]],null,["Two tickets, please.","Two tickets for the comedy."]),
T("The next showing is at 7:40. Is that OK?","Bir sonraki seans 19.40'ta. Uygun mu?","b","That's perfect. Is it in English, or is it dubbed?","Harika. İngilizce mi, yoksa dublajlı mı?","dubbed = dublajlı. Seçenek sorusu: … or …?",
 [["That's perfect. It is English or dubbing?","Soruda is başa; dublajlı: dubbed.","Is it in English, or is it dubbed?","soru-yapisi"],["Perfect. In English it is?","Türkçe sıra.","Is it in English?","kelime-sirasi"]]),
T("It's in English. Where would you like to sit?","İngilizce. Nerede oturmak istersiniz?","m","In the middle, please. Not too close to the screen.","Ortada, lütfen. Perdeye çok yakın olmasın.","the middle. Sorun için too close.",
 [["In middle please, not very near the screen.","the middle; sorun için too close.","In the middle, please. Not too close to the screen.","article"],["Middle please, no close.","Kopuk; too close to the screen.","Not too close to the screen.","kelime-secimi"]],null,["In the middle, please."]),
T("Row F, seats 8 and 9. Would you like any snacks?","F sırası, 8 ve 9 numaralı koltuklar. Atıştırmalık ister misiniz?","b","Yes, a large popcorn to share and two waters, please.","Evet, paylaşmak için büyük bir mısır ve iki su, lütfen.","to share = paylaşmak için. Şişe suda konuşmada two waters denir.",
 [["Yes, a big popcorns for sharing and two water.","popcorn burada tekil; iki şişe: two waters.","A large popcorn to share and two waters, please.","tekil-cogul"],["Yes, I want popcorn big.","Sıfat isimden önce: a large popcorn.","A large popcorn, please.","kelime-sirasi"]]),
T("Sweet or salted?","Tatlı mı, tuzlu mu?","m","Half and half, if possible!","Mümkünse yarı yarıya!","half and half = yarı yarıya.",
 [["Half half, if it is possibly.","Kalıp: half and half, if possible.","Half and half, if possible!","kelime-secimi"],["Both of them mixing.","Doğal kalıp: half and half.","Half and half, please.","ceviri"]],null,["Sweet, please.","Salted, please."]),
T("📍 After the film, the man next to you asks: Did you like it?","📍 Filmden sonra yanınızdaki adam soruyor: Beğendiniz mi?","b","Yes, it was hilarious! I'd definitely recommend it.","Evet, çok komikti! Kesinlikle tavsiye ederim.","hilarious = çok komik. I'd recommend it.",
 [["Yes, it was very hilarious!","hilarious zaten 'çok komik'; very eklenmez.","It was hilarious!","kelime-secimi"],["Yes, I recommend you this film.","recommend you this film denmez: I'd recommend it.","I'd definitely recommend it.","kelime-sirasi"]]),
T("What about you? Did you understand everything?","Ya siz? Her şeyi anladınız mı?","m","Not everything, but the subtitles helped a lot.","Her şeyi değil, ama altyazılar çok yardımcı oldu.","not everything = her şeyi değil. Geçmiş: helped.",
 [["Not all things, but subtitles was helping much.","Kalıp: not everything; the subtitles helped a lot.","Not everything, but the subtitles helped a lot.","kelime-secimi"],["No everything, subtitles help.","not everything; geçmiş: helped.","Not everything, but the subtitles helped.","zaman"]],null,["Not everything.","The subtitles helped."]),
T("Enjoy the rest of your evening!","Akşamınızın geri kalanı güzel geçsin!","b","Thanks, you too! Merve, shall we get some dinner?","Teşekkürler, size de! Merve, yemeğe gidelim mi?","Shall we …? = …elim mi? (öneri)",
 [["Thanks, you too! Merve, we go dinner?","Öneri için Shall we …?","Shall we get some dinner?","soru-yapisi"],["Thanks, also you! Merve, let's to eat.","You too; let's'ten sonra to gelmez.","Shall we get some dinner?","fiil-kalibi"]])],
"Son izlediğiniz filmi İngilizce anlatın: It was funny / scary / boring. I'd recommend it because …");

C.LV.lost=L("Kayıp eşya","Lost property","🔎",["Kayıp eşya görevlisi","🧳"],[
W("🔎","lost property","kayıp eşya (bürosu)","Where is the lost property office?","Kayıp eşya bürosu nerede?","Amerika'da: lost and found","lost propırti","B1"),
W("👜","handbag","el çantası","I left my handbag on the bus.","Çantamı otobüste unuttum.","","hendbeg","A2"),
W("😟","lose","kaybetmek","I've lost my phone.","Telefonumu kaybettim.","Geçmiş: lost","luuz","A2"),
W("🧥","leave behind","unutmak, geride bırakmak","I think I left it behind on the train.","Sanırım trende unuttum.","Bir yerde unutmak: leave (forget değil)","liiv bihaynd","B1"),
W("🗨️","describe","tarif etmek","Can you describe it?","Tarif edebilir misiniz?","","diskrayb","A2"),
W("🧶","made of","…den yapılmış","It's made of leather.","Deriden yapılmış.","made of + malzeme","meyd ov","B1"),
W("📞","contact number","iletişim numarası","Can I have a contact number?","Bir iletişim numarası alabilir miyim?","","kontekt nambır","A2"),
W("😮‍💨","What a relief!","Oh, çok şükür!","You found it? What a relief!","Buldunuz mu? Oh, çok şükür!","","wat ı riliif","B1")],[
T("Hello, lost property. How can I help?","Merhaba, kayıp eşya. Nasıl yardımcı olabilirim?","m","Hello. I think I left my handbag on the bus.","Merhaba. Sanırım çantamı otobüste unuttum.","Bir yerde unutmak: leave (left).",
 [["Hello. I forgot my handbag on the bus.","Bir yerde unutmak için leave kullanılır: I left my handbag on the bus.","I left my handbag on the bus.","kelime-secimi"],["Hello. My handbag bus in stayed.","Türkçe çeviri.","I left my handbag on the bus.","ceviri"]],null,["I left my handbag on the bus."]),
T("Which bus was it, and when?","Hangi otobüstü ve ne zaman?","b","It was the number 73, at about three o'clock this afternoon.","73 numaraydı, bugün öğleden sonra saat üç civarı.","about = yaklaşık. Saatlerde at.",
 [["It was 73 number, about at three o'clock.","the number 73; at about three.","It was the number 73, at about three o'clock.","kelime-sirasi"],["It is number 73, in three o'clock.","Geçmiş: was; saatlerde at.","It was the number 73, at about three.","edat"]]),
T("Can you describe the bag?","Çantayı tarif edebilir misiniz?","m","It's small and black. It's made of leather.","Küçük ve siyah. Deriden yapılmış.","Malzeme: made of leather.",
 [["It is small black, from leather.","Malzeme: made of leather.","It's small and black. It's made of leather.","edat"],["Small and black is.","Türkçe sıra.","It's small and black.","kelime-sirasi"]],null,["It's small and black."]),
T("What was inside?","İçinde ne vardı?","m","My wallet, my keys and a red scarf.","Cüzdanım, anahtarlarım ve kırmızı bir şal.","Sıfat isimden önce: a red scarf.",
 [["My wallet, my keys and red a scarf.","Sıfat sırası: a red scarf.","My wallet, my keys and a red scarf.","kelime-sirasi"],["Wallet, keys, scarf red.","İyelik ve sıra eksik.","My wallet, my keys and a red scarf.","kelime-sirasi"]],null,["My wallet and my keys."]),
T("Let me check… Is this it?","Bir bakayım… Bu mu?","m","Yes, that's it! What a relief!","Evet, o! Oh, çok şükür!","That's it! = işte o!",
 [["Yes, this is it is!","Kalıp: That's it!","Yes, that's it!","kelime-secimi"],["Yes, it! Very relief!","Kalıp: What a relief!","What a relief!","ceviri"]],null,["Yes, that's it!"]),
T("Could you check that everything's still inside?","Her şeyin hâlâ içinde olduğunu kontrol eder misiniz?","b","Everything's here. Nothing's missing.","Her şey burada. Eksik bir şey yok.","Nothing's missing = eksik bir şey yok (tek olumsuz yeter).",
 [["Everything is here. Anything is not missing.","İngilizcede Nothing ile kurulur: Nothing's missing.","Nothing's missing.","kelime-secimi"],["All is here, nothing isn't missing.","Çift olumsuz olmaz.","Everything's here. Nothing's missing.","kelime-secimi"]]),
T("Great. Could you sign here, please?","Harika. Burayı imzalar mısınız?","b","Of course. Thank you so much. You've made our day!","Tabii. Çok teşekkürler. Günümüzü kurtardınız!","You've made our day = günümüzü güzelleştirdiniz.",
 [["Of course. You did our day!","Kalıp: You've made our day.","You've made our day!","kelime-secimi"],["Of course. You saved our day very much.","Doğal kalıp: You've made our day.","You've made our day!","ceviri"]]),
T("No problem. Take care of it!","Rica ederim. Ona iyi bakın!","m","We will! Bye!","Bakarız! Hoşça kalın!","We will = (öyle) yaparız.",
 [["We are will! Bye!","are gereksiz: We will!","We will! Bye!","fiil-kalibi"],["Yes we take! Bye!","Söz: We will!","We will!","zaman"]],null,["We will, thank you!"])],
"Biri kayıp eşya görevlisi olsun. Diğeri evdeki bir eşyayı kaybetmiş gibi tarif etsin: It's … It's made of … Inside, there's …");

C.LV.car=L("Araba kiralama","Hiring a car in Scotland","🚗",["Kiralama görevlisi","🧑‍🔧"],[
W("🚗","hire a car","araba kiralamak","We'd like to hire a car for three days.","Üç günlüğüne araba kiralamak istiyoruz.","Amerika'da: rent a car","hayır ı kar","B1"),
W("🪪","driving licence","ehliyet","Can I see your driving licence?","Ehliyetinizi görebilir miyim?","Amerika'da: driver's license","drayving laysıns","A2"),
W("⚙️","automatic","otomatik vites","Do you have an automatic?","Otomatik vitesli araç var mı?","Düz vites: manual","otımetik","B1"),
W("⛽","full tank","dolu depo","Please return it with a full tank.","Lütfen dolu depoyla teslim edin.","Benzin istasyonu: petrol station","ful tenk","B1"),
W("🛡️","insurance","sigorta","Is insurance included?","Sigorta dahil mi?","","inşurıns","B1"),
W("⬅️","drive on the left","soldan gitmek","In the UK, you drive on the left.","Birleşik Krallık'ta soldan gidilir.","","drayv on dı left","A2"),
W("🔄","roundabout","göbekli kavşak","Be careful at roundabouts.","Göbekli kavşaklarda dikkatli ol.","","raundıbaut","B1"),
W("🧳","boot","bagaj (araba)","Put the bags in the boot.","Çantaları bagaja koy.","Amerika'da: trunk","buut","B1")],[
T("Hi there! Do you have a booking?","Merhaba! Rezervasyonunuz var mı?","b","Yes, we booked a car online for three days, under Burak.","Evet, Burak adına internetten üç günlüğüne araba ayırttık.","Geçmiş: booked. under + isim = … adına.",
 [["Yes, we have booked a car online yesterday.","yesterday ile Present Perfect olmaz.","We booked a car online yesterday.","zaman"],["Yes, a car is booking for us three days.","Edilgen ve sıra karışık.","We booked a car for three days.","fiil-kalibi"]]),
T("Great. Can I see your driving licence and a credit card?","Harika. Ehliyetinizi ve bir kredi kartı görebilir miyim?","b","Sure, here you are. Do I need an international licence?","Tabii, buyurun. Uluslararası ehliyet gerekiyor mu?","Do I need …? = … gerekiyor mu?",
 [["Sure. Is necessary international licence?","Soru yapısı: Do I need an international licence?","Do I need an international licence?","soru-yapisi"],["Sure. International licence must?","Soru yapısı yok.","Do I need an international licence?","soru-yapisi"]]),
T("Would you like a manual or an automatic?","Düz vites mi, otomatik mi istersiniz?","b","An automatic, please. I'm not used to driving on the left.","Otomatik, lütfen. Soldan sürmeye alışkın değilim.","be used to + -ing = …-maya alışkın olmak.",
 [["An automatic, please. I'm not used to drive on the left.","be used to'dan sonra -ing: driving.","I'm not used to driving on the left.","fiil-kalibi"],["Automatic. I didn't use to drive left.","used to (eskiden) başka anlam; alışkın olmak: be used to + -ing.","I'm not used to driving on the left.","kelime-secimi"]]),
T("Insurance is included. Please return it with a full tank.","Sigorta dahil. Lütfen dolu depoyla teslim edin.","m","OK. Where is the nearest petrol station?","Tamam. En yakın benzin istasyonu nerede?","the nearest = en yakın (the şart).",
 [["OK. Where is nearest petrol station?","the nearest: the şart.","Where is the nearest petrol station?","article"],["OK. Petrol station nearest where?","Türkçe sıra.","Where is the nearest petrol station?","kelime-sirasi"]],null,["Where is the petrol station?"]),
T("Just round the corner. Any questions about the car?","Hemen köşede. Arabayla ilgili sorunuz var mı?","m","Yes. How do I open the boot?","Evet. Bagajı nasıl açıyorum?","boot = bagaj (İngiltere). Soruda do gerekir.",
 [["Yes. How I open the boot?","Soruda do gerekir.","How do I open the boot?","soru-yapisi"],["Yes. The boot how open?","Türkçe sıra.","How do I open the boot?","kelime-sirasi"]],null,["How do I open the boot?"]),
T("📍 Sat-nav: At the roundabout, take the second exit.","📍 Navigasyon: Kavşakta ikinci çıkıştan çıkın.","b","Merve, can you check the map? I think we missed the exit.","Merve, haritaya bakabilir misin? Sanırım çıkışı kaçırdık.","Kaçırmak: miss. Az önce oldu: missed.",
 [["Merve, can you check the map? I think we lost the exit.","Çıkışı kaçırmak: miss (lose değil).","I think we missed the exit.","kelime-secimi"],["Merve, check map! We are missing exit.","Az önce oldu: we missed; the eksik.","I think we missed the exit.","zaman"]]),
T("📍 At the hotel: Is there anything I can help you with?","📍 Otelde: Yardımcı olabileceğim bir şey var mı?","m","Yes, is there free parking here?","Evet, burada ücretsiz otopark var mı?","Is there …? = … var mı?",
 [["Yes, is free parking here?","there eksik: Is there …?","Is there free parking here?","soru-yapisi"],["Yes, parking free have?","Türkçe sıra.","Is there free parking here?","kelime-sirasi"]],null,["Is there free parking?"]),
T("Yes, right behind the building. How was the drive?","Evet, binanın hemen arkasında. Yolculuk nasıldı?","b","Beautiful, but a bit stressful at first. We got used to it, though.","Çok güzeldi ama başta biraz stresliydi. Yine de alıştık.","get used to = alışmak. though = yine de (cümle sonunda).",
 [["Beautiful, but stressful at first. We used to it.","Alışmak: got used to it.","We got used to it.","fiil-kalibi"],["Beautiful but little stress first. We are used it.","a bit stressful; used to it.","It was a bit stressful at first, but we got used to it.","kelime-secimi"]])],
"Evde iki sandalyeyi araba yapın! Biri şoför, diğeri yol tarifi versin: take the second exit, turn left, go straight on.");

C.LV.weekend=L("Hafta sonu planı","Weekend plans","📅",["Londra'dan Emma","📱"],[
W("🗓️","plans","planlar","Do you have any plans for the weekend?","Hafta sonu için planınız var mı?","","plenz","A2"),
W("🛌","have a lie-in","geç saate kadar uyumak","On Saturday, we're going to have a lie-in.","Cumartesi geç saate kadar uyuyacağız.","İngiliz kalıbı","hev ı lay in","B2"),
W("🧺","picnic","piknik","Let's have a picnic by the sea.","Deniz kenarında piknik yapalım.","","piknik","A2"),
W("🚴","go for a bike ride","bisiklete binmeye gitmek","We often go for a bike ride on Sundays.","Pazarları sık sık bisiklete binmeye gideriz.","","gou for ı bayk rayd","A2"),
W("👨‍👩‍👧","visit family","aileyi ziyaret etmek","We're visiting my family on Sunday.","Pazar günü ailemi ziyaret ediyoruz.","","vizit femili","A2"),
W("🤷","It depends","duruma göre değişir","It depends on the weather.","Havaya bağlı.","depends on","it dipendz","A2"),
W("🛋️","relaxing","dinlendirici","It was a relaxing weekend.","Dinlendirici bir hafta sonuydu.","","rileksing","A2"),
W("📲","video call","görüntülü arama","Let's have a video call on Sunday.","Pazar günü görüntülü konuşalım.","","vidiyo kol","A2")],[
T("Hi, you two! How are things back in Istanbul?","Selam ikiniz! İstanbul'da işler nasıl?","m","Hi, Emma! Everything's great, thanks. We miss London!","Selam Emma! Her şey harika, teşekkürler. Londra'yı özlüyoruz!","Everything's great = her şey harika. miss genelde geniş zamanla.",
 [["Hi, Emma! All things are good. We are missing London!","Kalıp: Everything's great; We miss London.","Everything's great. We miss London!","kelime-secimi"],["Hi Emma! Very good everything!","Türkçe sıra.","Everything's great!","kelime-sirasi"]],null,["Hi, Emma! Everything's great."]),
T("Aw! So, any plans for the weekend?","Ay! Eee, hafta sonu için planınız var mı?","b","On Saturday we're going to have a lie-in, and then we might go for a bike ride.","Cumartesi geç saate kadar uyuyacağız, sonra belki bisiklete bineriz.","going to: plan. might = belki.",
 [["On Saturday we will sleep late and then maybe we go bike.","Plan için going to; 'belki' için might.","We're going to have a lie-in, and then we might go for a bike ride.","zaman"],["Saturday we are sleeping until late, maybe bike riding.","Dağınık; kalıplar: have a lie-in, go for a bike ride.","We're going to have a lie-in.","ceviri"]]),
T("Sounds lovely! And Sunday?","Harika! Ya pazar?","m","We're visiting Burak's family.","Burak'ın ailesini ziyaret ediyoruz.","Ayarlanmış plan: we're visiting. İyelik: Burak's family.",
 [["We visit the family of Burak.","Plan için we're visiting; iyelik: Burak's family.","We're visiting Burak's family.","zaman"],["We're visiting Burak family.","İyelik: Burak's.","We're visiting Burak's family.","kelime-secimi"]],null,["We're visiting Burak's family."]),
T("What about a picnic? Is it warm there now?","Piknik? Orada hava şimdi sıcak mı?","m","It depends on the weather. It's a bit cold now.","Havaya bağlı. Şu an biraz soğuk.","depend on = …e bağlı.",
 [["It depends from the weather.","depend on.","It depends on the weather.","edat"],["Depends weather. Is a bit cold.","Özne eksik: It depends …, It's a bit cold.","It depends on the weather. It's a bit cold.","ozne-eksik"]],null,["It depends on the weather."]),
T("How's your English going?","İngilizceniz nasıl gidiyor?","b","Really well! We've been practising every evening with our game.","Çok iyi! Her akşam oyunumuzla pratik yapıyoruz.","have been practising: geçmişten şimdiye süren alışkanlık.",
 [["Really good! We practise since two weeks.","since/for ile Present Perfect Continuous; 'nasıl gidiyor' sorusuna well.","We've been practising every evening.","zaman"],["Very well! We are practising every evening since.","Kalıp: We've been practising.","We've been practising every evening.","zaman"]]),
T("That's amazing! Merve, your English sounds much better.","Harika! Merve, İngilizcen çok daha iyi duyuluyor.","m","Thank you! I'm not as nervous as before.","Teşekkürler! Eskisi kadar gergin değilim.","not as … as before = eskisi kadar … değil.",
 [["Thank you! I am not nervous like before.","Kalıp: not as nervous as before.","I'm not as nervous as before.","kelime-secimi"],["Thanks! I'm less nervous than past.","before kullan: than before.","I'm less nervous than before.","kelime-secimi"]],null,["Thank you!"]),
T("When are you coming back to visit?","Ne zaman tekrar ziyarete geleceksiniz?","b","Hopefully next summer. We're saving up for it.","Umarım gelecek yaz. Bunun için para biriktiriyoruz.","Hopefully = umarım. save up for = … için para biriktirmek.",
 [["Hopefully next summer. We are saving money for it since now.","since gereksiz; save up for it.","We're saving up for it.","edat"],["I hope next summer we come.","Kalıp: Hopefully next summer.","Hopefully next summer.","ceviri"]]),
T("Brilliant! Let's have a video call on Sunday.","Harika! Pazar günü görüntülü konuşalım.","m","Great idea! Speak to you soon!","Harika fikir! Görüşmek üzere!","Speak to you soon = görüşmek üzere.",
 [["Great idea! We speak soon you!","Kalıp: Speak to you soon!","Speak to you soon!","kelime-sirasi"],["Good idea! See you on video!","Doğal kapanış: Speak to you soon!","Speak to you soon!","ceviri"]],null,["Speak to you soon!"])],
"Bu hafta sonu için gerçek planınızı İngilizce yapın: On Saturday we're going to … On Sunday we might …");

C.LV.paris=L("Paris'te İngilizce","A new trip: Paris","🗼",["Otel resepsiyonu","🛎️"],[
W("🗺️","sightseeing tour","şehir turu","Let's book a sightseeing tour.","Bir şehir turu ayırtalım.","","saytsiing tuır","A2"),
W("🥐","bakery","fırın, pastane","There's a lovely bakery on the corner.","Köşede çok tatlı bir pastane var.","","beykıri","A2"),
W("🗣️","Do you speak English?","İngilizce konuşuyor musunuz?","Excuse me, do you speak English?","Afedersiniz, İngilizce konuşuyor musunuz?","Yurt dışında en çok işe yarayan soru","du yu spiik inglış","A1"),
W("🚇","metro","metro","Let's take the metro.","Metroya binelim.","Londra'da the Tube, New York'ta subway","metrou","A2"),
W("🖼️","art gallery","sanat galerisi","We spent the morning in an art gallery.","Sabahı bir sanat galerisinde geçirdik.","","art geleri","A2"),
W("🌉","view","manzara","What a beautiful view!","Ne güzel bir manzara!","","vyuu","A2"),
W("📷","take a photo of","fotoğrafını çekmek","Could you take a photo of us?","Fotoğrafımızı çeker misiniz?","of us = bizim","teyk ı foutou ov","A2"),
W("✨","unforgettable","unutulmaz","It was an unforgettable trip.","Unutulmaz bir geziydi.","","anfırgetıbıl","B1")],[
T("Bonjour! Welcome to Paris. Do you speak French?","Bonjour! Paris'e hoş geldiniz. Fransızca konuşuyor musunuz?","m","Sorry, not really. Do you speak English?","Kusura bakmayın, pek değil. İngilizce konuşuyor musunuz?","Do you speak …? = … konuşuyor musunuz?",
 [["Sorry, no. You speak English?","Soruda Do başa gelir.","Do you speak English?","soru-yapisi"],["Sorry, I'm not speaking French.","Genel beceri için geniş zaman: I don't speak French.","Sorry, I don't speak French.","zaman"]],null,["Do you speak English?"]),
T("Of course! Here's your key. Is this your first time in Paris?","Tabii! Anahtarınız. Paris'e ilk gelişiniz mi?","b","Yes, it is. We've always wanted to come here.","Evet. Buraya hep gelmek istemiştik.","Hayat boyu süren istek: We've always wanted.",
 [["Yes, it is. We always wanted to come here since years.","since years denmez; We've always wanted.","We've always wanted to come here.","zaman"],["Yes. We want come here always.","to eksik ve zaman yanlış.","We've always wanted to come here.","fiil-kalibi"]]),
T("Wonderful! Can I recommend a bakery for breakfast?","Harika! Kahvaltı için bir pastane önerebilir miyim?","m","Yes, please! We love croissants.","Evet, lütfen! Kruvasana bayılırız.","Genel olarak sevmek: love + çoğul (article yok).",
 [["Yes, please! We are loving croissants.","love -ing almaz.","We love croissants.","durum-fiili"],["Yes! Croissant we love.","Türkçe sıra; çoğul: croissants.","We love croissants.","kelime-sirasi"]],null,["Yes, please!"]),
T("Try the one on the corner. And how will you get around?","Köşedekini deneyin. Peki şehirde nasıl dolaşacaksınız?","b","We'll probably take the metro. Is it easy to use?","Muhtemelen metroya bineriz. Kullanması kolay mı?","probably will'den sonra gelir. Is it easy to …? = …mak kolay mı?",
 [["We probably will take metro. Is easy to use?","probably will'den sonra; özne: Is it easy …?","We'll probably take the metro. Is it easy to use?","kelime-sirasi"],["We take metro maybe. It easy?","Kopuk.","We'll probably take the metro.","zaman"]]),
T("📍 By the river, a tourist asks: Could you take a photo of us?","📍 Nehir kenarında bir turist soruyor: Fotoğrafımızı çeker misiniz?","m","Of course! Say cheese!","Tabii! Gülümseyin!","Say cheese! = fotoğrafta 'gülümse'.",
 [["Of course! Tell cheese!","Kalıp: Say cheese!","Say cheese!","kelime-secimi"],["Sure! Smile you!","Kalıp: Say cheese! ya da Smile!","Say cheese!","ceviri"]],null,["Of course!"]),
T("Thank you! Would you like me to take one of you two?","Teşekkürler! İkinizin bir fotoğrafını çekmemi ister misiniz?","b","That would be lovely, thanks. Could you get the tower in the background?","Çok iyi olur, teşekkürler. Kuleyi de arka plana alabilir misiniz?","That would be lovely = çok iyi olur. in the background = arka planda.",
 [["That will be lovely. Can you take the tower behind?","Teklife cevap: That would be lovely. Arka plan: in the background.","Could you get the tower in the background?","kelime-secimi"],["Yes, it's lovely. Tower too in photo.","Kopuk.","Could you get the tower in the background?","ozne-eksik"]]),
T("📍 Back at the hotel: How was your first day?","📍 Otelde: İlk gününüz nasıldı?","m","It was wonderful! The view from the bridge was amazing.","Harikaydı! Köprüden manzara inanılmazdı.","Geçmiş: was.",
 [["It was wonderful! The view from bridge is amazing.","the bridge; geçmiş: was.","The view from the bridge was amazing.","zaman"],["Wonderful was! View amazing.","Türkçe sıra.","It was wonderful!","kelime-sirasi"]],null,["It was wonderful!"]),
T("I'm so happy to hear that. Do you have plans for tomorrow?","Buna çok sevindim. Yarın için planınız var mı?","b","We're going to visit an art gallery, and in the evening we're having dinner by the river.","Bir sanat galerisini gezeceğiz, akşam da nehir kenarında yemek yiyoruz.","going to: plan. we're having dinner: ayarlanmış (rezervasyonlu).",
 [["We will visit art gallery and evening we have dinner.","Plan için going to / -ing; an art gallery.","We're going to visit an art gallery.","zaman"],["Tomorrow gallery art, evening dinner river.","Kopuk.","We're going to visit an art gallery.","kelime-sirasi"]])],
"Gitmek istediğiniz bir sonraki şehri seçin ve ilk günün planını İngilizce yapın: In the morning we're going to … In the evening …");

const ins=(after,...ids)=>C.TRIP.splice(C.TRIP.indexOf(after)+1,0,...ids);
ins('neighbour','doctor','cinema','returns','lost','anniv');
ins('edin','car');
C.TRIP.push('weekend','paris');
C.SOON=[["🏖️","Plajda","At the beach"],["🏋️","Spor salonunda","At the gym"],["🍝","Birlikte yemek yapmak","Cooking together"]];
require('./writer.js')(C,out);
