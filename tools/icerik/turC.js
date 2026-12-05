// Tur C: Merve 6-10 ve Merve'nin 7 sahnesi, MGR'de ders-sahne sırası
const fs=require('fs'),vm=require('vm');
const [src,out]=process.argv.slice(2);
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(src,'utf8'),ctx);
const C=JSON.parse(JSON.stringify(ctx.window.C));
const W=(e,w,tr,ex,exTr,note,oku,lvl)=>({e,w,tr,ex,exTr,note:note||"",oku:oku||"",lvl});
const T=(npc,npcTr,best,tr,why,wrong,alt,extra)=>({npc,npcTr,who:"m",opts:[{t:best,ok:true,tr,why},...(extra||[]),...wrong.map(x=>({t:x[0],fb:x[1],fix:x[2],tag:x[3]}))],alt:alt||[]});
const Q=(s,best,why,wrong,extra)=>({s,opts:[{t:best,ok:true,why},...(extra||[]),...wrong.map(x=>({t:x[0],fb:x[1],tag:x[2]}))]});
const G=(t,sub,e,rules,trap,q)=>({t,sub,e,who:"m",rules,trap,q});
const M=(t,en,e,npc,words,scene,duo,intro)=>({t,en,e,who:"Merve",npc,...(intro?{intro}:{}),words,scene,duo});

C.GR.m6=G("Merve 6","Şu an olan: am / is / are + -ing","⏳",[
["am / is / are + -ing","Şu an olan şey.","I'm cooking. · Burak is working. · We're watching a film.","İpuçları: now, right now, at the moment"],
["Geniş zaman mı, -ing mi?","Her zaman ya da genelde olan → geniş zaman; şu an olan → -ing.","I usually drink tea, but today I'm drinking coffee.","usually, every day → geniş zaman"],
["Soru ve olumsuz","Soruda am / is / are başa geçer; olumsuzda not gelir.","Are you working? · I'm not sleeping.","Kısa cevap: Yes, I am. / No, I'm not."]],
"<b>Türk tuzağı:</b> Türkçedeki -yor yüzünden her şeyi -ing ile söylemek. 'Her gün çay içiyorum' alışkanlıktır: <b>I drink tea every day</b>. -ing sadece şu an olan için: <b>I'm drinking tea now</b>.",[
Q("Look! It ___.","is raining","Şu an oluyor: is raining.",[["rains","Şu an olan için -ing.","zaman"],["raining","is eksik.","ozne-eksik"]]),
Q("Burak can't talk now. He ___ a meeting.","is having","Şu an süren: is having.",[["has","Şu an olan için is having.","zaman"],["having","is eksik.","ozne-eksik"]]),
Q("I ___ tea every morning.","drink","Her sabah = alışkanlık: geniş zaman.",[["am drinking","Alışkanlık için geniş zaman.","zaman"],["drinking","Fiil eksik ve zaman yanlış.","zaman"]]),
Q("What ___ you doing?","are","you + are + -ing.",[["do","-ing'li soruda are kullanılır.","soru-yapisi"],["is","you ile are.","tekil-cogul"]]),
Q("We ___ a film right now.","are watching","right now: am / is / are + -ing.",[["watch","right now ile -ing.","zaman"],["are watch","are + -ing: watching.","fiil-kalibi"]]),
Q("She ___ working today. It's Sunday.","isn't","Olumsuz: isn't + -ing.",[["doesn't","-ing'li cümlede olumsuz isn't.","fiil-kalibi"],["not","is eksik.","ozne-eksik"]]),
Q("Are you cooking? Yes, I ___.","am","Kısa cevap: Yes, I am.",[["do","Are ile sorulana am ile cevap.","fiil-kalibi"],["cooking","Kısa cevap: Yes, I am.","kelime-secimi"]])]);

C.GR.m7=G("Merve 7","Karşılaştırma: bigger, more beautiful","⚖️",[
["Kısa sıfat + -er","Kısa sıfatlar -er alır.","This room is bigger than the kitchen.","than = -den (daha); big → bigger, nice → nicer"],
["Uzun sıfat: more","Uzun sıfatlardan önce more gelir.","This sofa is more comfortable.","more ve -er birlikte kullanılmaz"],
["Düzensizler ve 'en'","good → better → the best; bad → worse. En: the + -est / the most.","This is the best café in town.","the biggest, the most beautiful"]],
"<b>Türk tuzağı:</b> 'daha'yı her yere more diye koymak. <b>more big</b>, <b>more better</b> yanlış; <b>bigger</b>, <b>better</b> doğru. 'den' için from değil <b>than</b>.",[
Q("This flat is ___ than our old one.","bigger","Kısa sıfat: big → bigger (g çiftlenir).",[["more big","Kısa sıfatlarda more kullanılmaz.","kelime-secimi"],["biger","big → bigger: g çiftlenir.","kelime-secimi"]]),
Q("London is more expensive ___ Istanbul.","than","Karşılaştırmada 'den': than.",[["from","Karşılaştırmada than kullanılır.","edat"],["that","than ile that karıştırılmasın.","kelime-secimi"]]),
Q("This sofa is ___ than the old one.","more comfortable","Uzun sıfat: more + sıfat.",[["comfortabler","Uzun sıfat -er almaz.","kelime-secimi"],["more comfortabler","more ve -er birlikte olmaz.","kelime-secimi"]]),
Q("Your English is getting ___!","better","good → better.",[["more good","good düzensiz: better.","kelime-secimi"],["gooder","good düzensiz: better.","kelime-secimi"]]),
Q("This is ___ café in the city.","the best","En iyi: the best.",[["the better","'En' için the best.","kelime-secimi"],["best","the eksik.","article"]]),
Q("Today is ___ than yesterday.","colder","cold → colder.",[["more cold","Kısa sıfat: colder.","kelime-secimi"],["coldest","İki şeyi karşılaştırırken -er.","kelime-secimi"]]),
Q("Pink is ___ colour.","my favourite","favourite zaten 'en sevilen'; most eklenmez.",[["my most favourite","favourite'e most eklenmez.","kelime-secimi"],["the my favourite","the ile my birlikte olmaz.","article"]])]);

C.GR.m8=G("Merve 8","Planlar: going to","🗓️",[
["am / is / are going to + fiil","Önceden düşünülmüş plan.","We're going to visit my parents on Sunday.","going to'dan sonra fiil yalın"],
["Kanıta dayalı tahmin","Gözünün önünde bir işaret varsa.","Look at the sky! It's going to rain.",""],
["Soru ve olumsuz","Are you going to …? · I'm not going to …","Are you going to cook tonight?","Kısa cevap: Yes, I am."]],
"<b>Türk tuzağı:</b> going to'dan sonra to'yu unutmak ya da -ing eklemek. <b>I'm going cook</b> ve <b>I'm going to cooking</b> yanlış; <b>I'm going to cook</b> doğru.",[
Q("Tonight I'm going ___ pasta.","to cook","going to + fiilin yalın hâli.",[["cook","to eksik.","fiil-kalibi"],["to cooking","to'dan sonra yalın: cook.","fiil-kalibi"]]),
Q("We ___ going to paint the living room.","are","we + are going to.",[["is","we ile are.","tekil-cogul"],["do","going to'lu cümlede are kullanılır.","fiil-kalibi"]]),
Q("Look at those clouds! It ___ rain.","is going to","Kanıt var: going to.",[["is going","to eksik.","fiil-kalibi"],["going to","is eksik.","ozne-eksik"]]),
Q("___ you going to call your mum?","Are","Soruda are başa gelir.",[["Do","going to sorusunda are.","soru-yapisi"],["Is","you ile are.","tekil-cogul"]]),
Q("I'm ___ going to buy a new sofa. It's too expensive.","not","Olumsuz: I'm not going to.",[["don't","going to'lu olumsuzda not.","fiil-kalibi"],["no","Olumsuzda not.","kelime-secimi"]]),
Q("Next year, we're going to ___ Paris.","visit","going to + fiilin yalın hâli.",[["visiting","going to'dan sonra yalın hâl.","fiil-kalibi"],["visited","going to'dan sonra yalın hâl.","fiil-kalibi"]]),
Q("What are you going to ___ this weekend?","do","'Ne yapacaksın' sorusunda do.",[["doing","Yalın: do.","fiil-kalibi"],["make","'Ne yapacaksın' sorusunda do.","kelime-secimi"]])]);

C.GR.m9=G("Merve 9","Yer edatları: in, on, next to …","🛋️",[
["in · on · under","in: içinde · on: üstünde · under: altında","The keys are in the bag. · The cup is on the table. · The cat is under the bed.",""],
["next to · between · opposite","next to: yanında · between: arasında · opposite: karşısında","The lamp is next to the sofa. · The sofa is between the two chairs.",""],
["in front of · behind","in front of: önünde · behind: arkasında","The car is in front of the house.","in front of'ta of unutulmaz"]],
"<b>Türk tuzağı:</b> Türkçede yer bildiren ek sonda gelir (masanın üstünde). İngilizcede edat başta: <b>on the table</b>. Bir de <b>in front the house</b> değil, <b>in front of the house</b>.",[
Q("Your phone is ___ the table.","on","Üstünde: on.",[["in","in içinde demek.","edat"],["at","Üstünde için on.","edat"]]),
Q("The keys are ___ my bag.","in","İçinde: in.",[["on","on üstünde demek.","edat"],["at","İçinde için in.","edat"]]),
Q("The cat is sleeping ___ the bed.","under","Altında: under.",[["below of","Kalıp: under the bed.","edat"],["down","Altında için under.","edat"]]),
Q("The lamp is ___ the sofa.","next to","Yanında: next to.",[["near of","near of denmez; next to.","edat"],["beside of","beside'dan sonra of gelmez.","edat"]]),
Q("The table is ___ the two chairs.","between","İki şeyin arasında: between.",[["among","among ikiden fazlası için.","edat"],["middle","Arasında için between.","kelime-secimi"]]),
Q("There's a car ___ the house.","in front of","Önünde: in front of.",[["in front","of eksik.","edat"],["front of","in eksik.","edat"]]),
Q("The garden is ___ the house.","behind","Arkasında: behind.",[["back","Arkasında için behind.","edat"],["behind of","behind'dan sonra of gelmez.","edat"]])]);

C.GR.m10=G("Merve 10","Sahiplik: my, her, Burak's, mine","🔑",[
["my · your · his · her · our · their","İyelik sıfatları ismin önüne gelir.","my bag · her phone · our flat","his = onun (erkek), her = onun (kadın)"],
["'s ile sahiplik","Kişi adına 's eklenir.","Burak's laptop · Merve's design","İkisinin ortak: Burak and Merve's flat"],
["mine · yours · hers · ours","İsim olmadan 'benimki' demek.","This bag is mine. · Is this yours?","mine'dan sonra isim gelmez"]],
"<b>Türk tuzağı:</b> Türkçede 'o' hem erkek hem kadın için. İngilizcede <b>his</b> (erkek) ve <b>her</b> (kadın) ayrı: Merve için <b>her</b>, Burak için <b>his</b>.",[
Q("Merve loves ___ job.","her","Merve kadın: her.",[["his","his erkek için.","kelime-secimi"],["she","İyelik için her.","kelime-secimi"]]),
Q("Burak forgot ___ keys.","his","Burak erkek: his.",[["her","her kadın için.","kelime-secimi"],["he","İyelik için his.","kelime-secimi"]]),
Q("This is ___ laptop.","Burak's","Kişi adına 's.",[["Burak","'s eksik.","kelime-secimi"],["of Burak","Doğal kalıp: Burak's laptop.","ceviri"]]),
Q("Is this bag yours? Yes, it's ___.","mine","İsim olmadan: mine.",[["my","my'dan sonra isim gerekir: my bag ya da mine.","kelime-secimi"],["me","Sahiplik için mine.","kelime-secimi"]]),
Q("We love ___ new flat.","our","we → our.",[["us","İyelik için our.","kelime-secimi"],["ours","ours'tan sonra isim gelmez.","kelime-secimi"]]),
Q("___ name is Linda. She's our neighbour.","Her","Kadın: her.",[["His","Linda kadın: her.","kelime-secimi"],["She","İyelik için her.","kelime-secimi"]]),
Q("Are these ___ glasses?","your","Senin: your.",[["yours","yours'tan sonra isim gelmez.","kelime-secimi"],["you","İyelik için your.","kelime-secimi"]])]);

C.LV.bakery=M("Pastanede","At the bakery","🎂",["Pastane çalışanı","👨‍🍳"],[
W("🥐","croissant","kruvasan","Two croissants, please.","İki kruvasan, lütfen.","","kruvasan","A1"),
W("🎂","birthday cake","doğum günü pastası","I'd like to order a birthday cake.","Bir doğum günü pastası sipariş etmek istiyorum.","","börthdey keyk","A1"),
W("✍️","write on","üstüne yazmak","Can you write 'Happy Birthday' on it?","Üstüne 'Happy Birthday' yazabilir misiniz?","","rayt on","A2"),
W("🍓","strawberry","çilek","A strawberry cake, please.","Çilekli bir pasta, lütfen.","Çoğulu: strawberries","strobıri","A1"),
W("🍫","chocolate","çikolata","I love chocolate.","Çikolatayı çok severim.","'çoklıt' diye okunur","çoklıt","A1"),
W("🌾","gluten-free","glütensiz","Do you have anything gluten-free?","Glütensiz bir şeyiniz var mı?","","gluutın frii","A2"),
W("✅","ready","hazır","When will it be ready?","Ne zaman hazır olur?","","redi","A1"),
W("📦","collect","(gelip) teslim almak","I'll collect it on Saturday.","Cumartesi gelip alırım.","İngiltere'de çok kullanılır","kılekt","A2")],[
T("Good morning! What can I get you?","Günaydın! Size ne verebilirim?","Good morning! Two croissants, please.","Günaydın! İki kruvasan, lütfen.","İki tane: croissants.",
 [["Good morning! Two croissant, please.","İki tane: croissants.","Two croissants, please.","tekil-cogul"],["Good morning! Croissant two.","Türkçe sıra.","Two croissants, please.","kelime-sirasi"]],["Two croissants, please."]),
T("Anything else?","Başka bir şey?","Yes, I'd like to order a birthday cake for Saturday.","Evet, cumartesi için bir doğum günü pastası sipariş etmek istiyorum.","I'd like to + fiil: kibar istek.",
 [["Yes, I want order a birthday cake.","want to; kibar istek için I'd like to.","I'd like to order a birthday cake.","fiil-kalibi"],["Yes, birthday cake order.","Fiil ve özne eksik.","I'd like to order a birthday cake.","ozne-eksik"]],["I'd like to order a birthday cake."]),
T("Lovely! Chocolate or strawberry?","Ne güzel! Çikolatalı mı, çilekli mi?","Chocolate, please. It's my husband's favourite.","Çikolatalı, lütfen. Kocamın en sevdiği.","my husband's favourite: 's ile sahiplik.",
 [["Chocolate, please. It's my husband favourite.","İyelik: my husband's.","It's my husband's favourite.","kelime-secimi"],["Chocolate. Husband loves most.","Kopuk.","It's my husband's favourite.","ozne-eksik"]],["Chocolate, please."]),
T("How many people is it for?","Kaç kişilik?","For about ten people.","Yaklaşık on kişilik.","people zaten çoğul.",
 [["About ten person.","Çoğul: people.","For about ten people.","tekil-cogul"],["For ten peoples.","people zaten çoğul, -s almaz.","For about ten people.","tekil-cogul"]],["About ten people."]),
T("Would you like anything written on it?","Üstüne bir şey yazılmasını ister misiniz?","Yes, please. Could you write 'Happy Birthday, Burak'?","Evet, lütfen. 'Happy Birthday, Burak' yazabilir misiniz?","Rica: Could you …?",
 [["Yes. You can write 'Happy Birthday, Burak'?","Rica için Could you …? (soru yapısı).","Could you write 'Happy Birthday, Burak'?","soru-yapisi"],["Yes, write on it Happy Birthday.","Emir gibi ve sıra karışık.","Could you write 'Happy Birthday' on it?","kibarlik"]],["Happy Birthday, Burak, please."]),
T("Of course. Anything else I can help with?","Tabii. Yardımcı olabileceğim başka bir şey?","Yes, do you have anything gluten-free? My friend can't eat gluten.","Evet, glütensiz bir şeyiniz var mı? Arkadaşım glüten yiyemiyor.","Do you have anything …? = … bir şeyiniz var mı?",
 [["Yes, you have something gluten-free?","Soruda do gerekir; soruda any ile anything.","Do you have anything gluten-free?","soru-yapisi"],["Yes, is there gluten-free something?","Sıra: anything gluten-free.","Do you have anything gluten-free?","kelime-sirasi"]],["Do you have anything gluten-free?"]),
T("Yes, we have gluten-free brownies. When would you like to collect the cake?","Evet, glütensiz brownie'lerimiz var. Pastayı ne zaman almak istersiniz?","On Saturday morning, at about ten.","Cumartesi sabah, saat on civarı.","Günlerle on, saatlerle at.",
 [["In Saturday morning, about at ten.","Günlerle on; at about ten.","On Saturday morning, at about ten.","edat"],["Saturday morning ten.","Edatlar eksik.","On Saturday morning, at ten.","edat"]],["On Saturday morning."]),
T("Perfect. That's all booked.","Harika. Siparişiniz alındı.","Thank you so much! See you on Saturday.","Çok teşekkürler! Cumartesi görüşürüz.","Günlerle on: on Saturday.",
 [["Thank you so much! See you in Saturday.","Günlerle on.","See you on Saturday.","edat"],["Thanks! Saturday see you.","Türkçe sıra.","See you on Saturday.","kelime-sirasi"]],["See you on Saturday!"])],
"Merve, Burak için hayalî bir doğum günü pastası sipariş et: Which flavour? How many people? What should they write on it?");

C.LV.friend=M("Arkadaşla kahve","Coffee with a friend","☕",["Arkadaşı Sophie","👱‍♀️"],[
W("☕","catch up","hasret gidermek, sohbet etmek","Let's meet for coffee and catch up.","Kahve içip hasret giderelim.","","keç ap","B1"),
W("👋","How have you been?","Nasılsın, ne var ne yok?","Hi! How have you been?","Selam! Nasılsın, ne var ne yok?","Uzun zaman sonra görünce","hau hev yu biin","A2"),
W("🏃‍♀️","busy","yoğun, meşgul","I've been really busy at work.","İşte çok yoğundum.","'bizi' diye okunur","bizi","A1"),
W("🎉","news","haber","I have some good news!","İyi bir haberim var!","news sayılamaz: a news denmez","nyuuz","A2"),
W("🤩","excited","heyecanlı","I'm so excited about it!","Bunun için çok heyecanlıyım!","exciting (heyecan verici) ile karıştırma","iksaytıd","A2"),
W("💪","proud of","…den gurur duymak","I'm proud of you!","Seninle gurur duyuyorum!","","praud ov","A2"),
W("🔁","Let's meet again","Tekrar görüşelim","Let's meet again next week!","Haftaya tekrar görüşelim!","","lets miit ıgen","A1"),
W("🫶","miss","özlemek","I missed you!","Seni özledim!","","mis","A1")],[
T("Merve! How have you been?","Merve! Nasılsın, ne var ne yok?","Hi, Sophie! I'm good, thanks. And you?","Selam Sophie! İyiyim, teşekkürler. Sen?","Kısa ve doğal: I'm good, thanks. And you?",
 [["Hi, Sophie! I am well, and you how?","Türkçe sıra; doğrusu: And you?","I'm good, thanks. And you?","kelime-sirasi"],["Hi! Fine, you?","Çok kısa, kaba duyulabilir.","I'm good, thanks. And you?","kibarlik"]],["I'm good, thanks. And you?","I'm fine, thanks."]),
T("Not bad! Busy with work. I missed you!","Fena değil! İş yoğun. Seni özledim!","I missed you too! It's so nice to see you.","Ben de seni özledim! Seni görmek çok güzel.","Kalıp: I missed you too!",
 [["Me too missed you!","Kalıp: I missed you too!","I missed you too!","kelime-sirasi"],["I am missing you too!","Burada geçmiş: I missed you too.","I missed you too!","zaman"]],["I missed you too!"]),
T("So, what's new?","Eee, ne var ne yok?","I have some good news! I'm starting my own design brand.","İyi bir haberim var! Kendi tasarım markamı kuruyorum.","some good news (news sayılamaz). Yakın plan: I'm starting.",
 [["I have a good news!","news sayılamaz: some good news.","I have some good news!","sayilamaz"],["I have good news! I start my own brand design.","Yakın plan için I'm starting; sıra: design brand.","I'm starting my own design brand.","kelime-sirasi"]],["I have some good news!"]),
T("Wow! That's amazing! How do you feel?","Vay! Harika! Nasıl hissediyorsun?","I'm really excited, but a little nervous too.","Çok heyecanlıyım ama biraz da gerginim.","Hisseden kişi -ed: excited (exciting 'heyecan verici').",
 [["I'm really exciting, but a little nervous too.","Hisseden kişi -ed: excited.","I'm really excited.","kelime-secimi"],["I feel very excite and little nervous.","excited; a little.","I'm really excited, but a little nervous too.","kelime-secimi"]],["I'm really excited."]),
T("You'll be great. I'm so proud of you!","Harika olacaksın. Seninle gurur duyuyorum!","Thank you! That means a lot.","Teşekkürler! Bu benim için çok değerli.","That means a lot = bu benim için çok anlamlı.",
 [["Thank you! It is meaning a lot.","Kalıp: That means a lot.","That means a lot.","durum-fiili"],["Thanks! This is very mean.","mean sıfat olarak 'kaba' demek 🙂 Kalıp: That means a lot.","That means a lot.","kelime-secimi"]],["Thank you!"]),
T("And how's Burak?","Burak nasıl?","He's fine. He's very busy with work these days.","İyi. Bu aralar işte çok yoğun.","Burak erkek: he.",
 [["She's fine. She's busy with work.","Burak erkek: he.","He's fine.","kelime-secimi"],["He is fine. He very busy.","is eksik: He's very busy.","He's very busy with work.","ozne-eksik"]],["He's fine."]),
T("Let's meet again soon!","Yakında tekrar buluşalım!","Yes! What about next Friday?","Evet! Gelecek cuma nasıl?","What about …? = … nasıl? (öneri)",
 [["Yes! How about at next Friday?","next'ten önce edat gelmez.","What about next Friday?","edat"],["Yes! Next Friday is OK for you?","Soru yapısı: Is next Friday OK for you?","Is next Friday OK for you?","soru-yapisi"]],["What about next Friday?","How about next Friday?"]),
T("Perfect! It's a date.","Harika! Anlaştık.","Great! See you then. Take care!","Harika! O zaman görüşürüz. Kendine iyi bak!","See you then = o zaman görüşürüz.",
 [["Great! See you that time.","Kalıp: See you then.","See you then!","kelime-secimi"],["Great! Care take!","Kalıp: Take care!","Take care!","kelime-sirasi"]],["See you then!"])],
"Merve, yakın bir arkadaşınla İngilizce buluşuyormuş gibi yap; Burak arkadaş olsun. Ne var ne yok, iyi bir haber ve bir sonraki buluşma planı.");

C.LV.routine=M("Günlük rutinim","My daily routine","⏰",["Yeni iş arkadaşı Tom","🧑"],[
W("⏰","wake up","uyanmak","I usually wake up at seven.","Genelde yedide uyanırım.","Yataktan kalkmak: get up","weyk ap","A1"),
W("🚿","have a shower","duş almak","I have a shower in the morning.","Sabah duş alırım.","","hev ı şauır","A1"),
W("🚗","commute","işe gidip gelme (yol)","My commute is about thirty minutes.","İşe gidiş yolum yaklaşık otuz dakika.","","kımyuut","B1"),
W("🔂","usually","genelde","I usually have breakfast at home.","Genelde kahvaltıyı evde yaparım.","Sıklık zarfı fiilden önce gelir","yuujuıli","A1"),
W("🔀","sometimes","bazen","Sometimes I work from home.","Bazen evden çalışırım.","","samtaymz","A1"),
W("🍳","make breakfast","kahvaltı hazırlamak","Burak makes breakfast on Sundays.","Pazarları kahvaltıyı Burak hazırlar.","","meyk brekfıst","A1"),
W("😌","relax","dinlenmek","In the evening, I relax at home.","Akşam evde dinlenirim.","","rileks","A1"),
W("🌙","go to bed","yatmak","We go to bed at around eleven.","Saat on bir civarı yatarız.","","gou tu bed","A1")],[
T("So, Merve, what does a normal day look like for you?","Peki Merve, senin için normal bir gün nasıl geçiyor?","I usually wake up at seven and have a coffee.","Genelde yedide uyanır ve bir kahve içerim.","usually fiilden önce. Saatle at.",
 [["I wake up usually at seven.","Sıklık zarfı fiilden önce: I usually wake up.","I usually wake up at seven.","kelime-sirasi"],["Usually I am waking up at seven.","Alışkanlık için geniş zaman.","I usually wake up at seven.","zaman"]],["I usually wake up at seven."]),
T("Do you work from home?","Evden mi çalışıyorsun?","Sometimes. Usually I work in my studio.","Bazen. Genelde atölyemde çalışırım.","Alışkanlık: geniş zaman.",
 [["Sometimes. Usually I am working in my studio.","Alışkanlık için I work.","Usually I work in my studio.","zaman"],["Sometimes. Usually I work at my studio in.","Sıra: in my studio.","I work in my studio.","kelime-sirasi"]],["Sometimes."]),
T("How long is your commute?","İşe gidiş yolun ne kadar?","About thirty minutes by car.","Arabayla yaklaşık otuz dakika.","Araçla: by car.",
 [["About thirty minutes with car.","Araçla gitmek: by car.","About thirty minutes by car.","edat"],["Thirty minute about.","Çoğul ve sıra yanlış.","About thirty minutes.","tekil-cogul"]],["About thirty minutes."]),
T("What time do you finish work?","İşi saat kaçta bitiriyorsun?","I usually finish at six.","Genelde altıda bitiririm.","Saatlerle at.",
 [["I usually finish in six.","Saatlerle at.","I usually finish at six.","edat"],["I finish usually six.","Zarfın yeri yanlış ve at eksik.","I usually finish at six.","kelime-sirasi"]],["At six."]),
T("And what do you do in the evening?","Akşamları ne yaparsın?","We cook dinner together, and then we relax.","Birlikte akşam yemeği yaparız, sonra dinleniriz.","Her akşam olan: geniş zaman.",
 [["We are cooking dinner together every evening.","Her akşam = alışkanlık: We cook.","We cook dinner together.","zaman"],["We make cook dinner together.","make gereksiz: We cook dinner.","We cook dinner together.","kelime-secimi"]],["We cook dinner together."]),
T("Who cooks more, you or Burak?","Kim daha çok yemek yapar, sen mi Burak mı?","Burak cooks more. He's a better cook than me!","Burak daha çok yapar. Benden daha iyi aşçı!","Burak → cooks (-s). good → better.",
 [["Burak cook more. He's more good cook.","he / she ile -s: cooks; good → better.","Burak cooks more. He's a better cook.","tekil-cogul"],["Burak is cooking more. He is better cooker.","Aşçı: cook (cooker 'ocak' demek!).","He's a better cook than me!","kelime-secimi"]],["Burak cooks more."]),
T("What about weekends?","Hafta sonları?","On Saturdays, we sometimes go for a walk by the sea.","Cumartesileri bazen deniz kenarında yürüyüşe çıkarız.","Günlerle on. sometimes fiilden önce.",
 [["In Saturdays, we go sometimes for a walk.","Günlerle on; sometimes fiilden önce.","On Saturdays, we sometimes go for a walk.","edat"],["Saturdays we walk sea.","Edatlar ve article eksik.","We go for a walk by the sea.","edat"]],["We sometimes go for a walk."]),
T("Sounds lovely. What time do you go to bed?","Harika. Saat kaçta yatarsın?","At around eleven. I love my sleep!","On bir civarı. Uykuma düşkünüm!","at around eleven = saat on bir civarı.",
 [["Around at eleven. I love sleeping very!","at around eleven; very tek başına kullanılmaz.","At around eleven. I love my sleep!","kelime-sirasi"],["At eleven o'clock around.","Kalıp: at around eleven.","At around eleven.","kelime-sirasi"]],["At around eleven."])],
"Birbirinize gerçek günlük rutininizi anlatın; usually, sometimes ve never kelimelerini en az birer kez kullanın.");

C.LV.yoga=M("Yoga dersinde","At a yoga class","🧘",["Yoga hocası Maya","🧘‍♀️"],[
W("🟪","yoga mat","yoga matı","Don't forget your yoga mat.","Yoga matını unutma.","","youga met","A2"),
W("🌬️","breathe in","nefes almak","Breathe in slowly.","Yavaşça nefes al.","Nefes vermek: breathe out","briidh in","A2"),
W("🙆","stretch","esnemek, uzanmak","Stretch your arms up.","Kollarını yukarı uzat.","","streç","A2"),
W("🦵","knee","diz","My knee hurts a little.","Dizim biraz ağrıyor.","k okunmaz: 'nii'","nii","A1"),
W("🤸","balance","denge","This pose is good for balance.","Bu duruş denge için iyi.","","belıns","B1"),
W("🐢","slowly","yavaşça","Move slowly.","Yavaş hareket et.","","slouli","A1"),
W("🕊️","calm","sakin","I feel calm after yoga.","Yogadan sonra sakin hissediyorum.","l okunmaz: 'kaam'","kaam","A2"),
W("🆕","beginner","yeni başlayan","Is this class OK for beginners?","Bu ders yeni başlayanlar için uygun mu?","","biginır","A2")],[
T("Hi! Is this your first class?","Merhaba! İlk dersin mi?","Yes, it is. I'm a beginner.","Evet. Yeni başlıyorum.","Meslek ve durumlarda a: a beginner.",
 [["Yes, I'm beginner.","a eksik: a beginner.","I'm a beginner.","article"],["Yes, first time I.","Kopuk.","Yes, it is. I'm a beginner.","ozne-eksik"]],["Yes, I'm a beginner."]),
T("No problem. Do you have any injuries?","Sorun değil. Bir sakatlığın var mı?","My knee hurts a little sometimes.","Dizim bazen biraz ağrıyor.","sometimes ile geniş zaman. a little = biraz.",
 [["My knee is hurting me little sometimes.","sometimes ile geniş zaman; a little.","My knee hurts a little sometimes.","zaman"],["I have knee pain a little.","Doğal kalıp: My knee hurts a little.","My knee hurts a little.","kelime-sirasi"]],["My knee hurts a little."]),
T("OK, be careful in the next pose. Breathe in… and breathe out.","Tamam, sonraki duruşta dikkatli ol. Nefes al… ve ver.","Sorry, can you show me again, please?","Pardon, tekrar gösterebilir misin?","Soruda can başa gelir.",
 [["Sorry, you can show me again?","Soruda can başa gelir.","Can you show me again?","soru-yapisi"],["Sorry, again show me.","Kaba ve sıra karışık.","Can you show me again, please?","kibarlik"]],["Can you show me again?"]),
T("Of course. Like this. Are you OK?","Tabii. Böyle. İyi misin?","Yes, I'm fine. I'm stretching slowly.","Evet, iyiyim. Yavaşça esniyorum.","Şu an olan: I'm stretching.",
 [["Yes, I'm fine. I stretch slowly now.","now ile -ing: I'm stretching.","I'm stretching slowly.","zaman"],["Yes, I fine. I stretching slow.","am eksik; zarf: slowly.","I'm fine. I'm stretching slowly.","ozne-eksik"]],["Yes, I'm fine."]),
T("Great. Now, balance on one leg.","Harika. Şimdi tek ayak üstünde dengede dur.","Oh no, I'm falling!","Eyvah, düşüyorum!","Şu an oluyor: I'm falling.",
 [["Oh no, I fall!","Şu an oluyor: I'm falling.","I'm falling!","zaman"],["Oh no, I am fall!","am + -ing: falling.","I'm falling!","fiil-kalibi"]],["Oh no!"]),
T("Ha ha, it's OK! Everyone falls at first.","Ha ha, sorun değil! Herkes ilk başta düşer.","It's harder than it looks!","Göründüğünden daha zor!","harder than = -den daha zor.",
 [["It's more hard than it looks!","hard → harder.","It's harder than it looks!","kelime-secimi"],["It's harder from it looks!","Karşılaştırmada than.","It's harder than it looks!","edat"]],["It's harder than it looks!"]),
T("📍 After class: How do you feel?","📍 Dersten sonra: Nasıl hissediyorsun?","I feel really calm and relaxed.","Çok sakin ve rahat hissediyorum.","Hisseden kişi: relaxed (relaxing 'dinlendirici').",
 [["I feel really calm and relaxing.","Hisseden kişi -ed: relaxed.","I feel calm and relaxed.","kelime-secimi"],["I am feeling me calm.","feel'den sonra me gelmez.","I feel really calm.","ceviri"]],["I feel really calm."]),
T("See you next week?","Haftaya görüşür müyüz?","Yes, definitely! Thank you, Maya.","Evet, kesinlikle! Teşekkürler Maya.","definitely = kesinlikle.",
 [["Yes, sure! Thanks you, Maya.","Thanks you denmez: Thank you.","Thank you, Maya.","kelime-secimi"],["Yes, I come next week sure.","Söz için I'll come.","Yes, I'll come next week.","zaman"]],["Yes, definitely!"])],
"Burak yoga hocası olsun ve İngilizce komut versin: breathe in, stretch your arms, balance on one leg. Merve yapsın ve ne yaptığını söylesin: I'm stretching!");

C.LV.client2=M("Müşteriyle 2. görüşme","Choosing materials with a client","🪵",["Sarah","👩‍🦳"],[
W("🪵","wood","ahşap","I'd like a wooden table.","Ahşap bir masa istiyorum.","Sıfatı: wooden","wud","A2"),
W("🧵","fabric","kumaş","This fabric is very soft.","Bu kumaş çok yumuşak.","Dikkat: fabrika değil! Fabrika: factory","febrik","B1"),
W("🔥","warm colours","sıcak renkler","Warm colours make a room cosy.","Sıcak renkler odayı sıcak gösterir.","","worm kalırz","A2"),
W("💡","lighting","aydınlatma","Good lighting is very important.","İyi aydınlatma çok önemli.","","layting","B1"),
W("📐","plan","plan, çizim","Let me show you the plan.","Size planı göstereyim.","","plen","A1"),
W("🔢","option","seçenek","There are two options.","İki seçenek var.","","opşın","A2"),
W("👍","prefer","tercih etmek","I prefer the lighter one.","Daha açık olanı tercih ederim.","prefer A to B","prifır","A2"),
W("🙌","agree on","…de anlaşmak","Do we agree on the colours?","Renklerde anlaştık mı?","I am agree denmez","ıgrii on","A2")],[
T("Hi Merve! I'm so excited to see the ideas.","Merhaba Merve! Fikirleri görmek için çok heyecanlıyım.","Hi, Sarah! Let me show you the plan.","Merhaba Sarah! Size planı göstereyim.","Let me + fiilin yalın hâli.",
 [["Hi, Sarah! Let me to show you the plan.","Let me'den sonra to gelmez.","Let me show you the plan.","fiil-kalibi"],["Hi! I show you plan.","Kalıp: Let me show you the plan.","Let me show you the plan.","article"]],["Let me show you the plan."]),
T("Oh, it looks great! Is the sofa going to be here?","Ah, harika görünüyor! Kanepe burada mı olacak?","Yes, it's going to be next to the window.","Evet, pencerenin yanında olacak.","going to: plan. next to = yanında.",
 [["Yes, it's going to be near of the window.","near of denmez: next to.","It's going to be next to the window.","edat"],["Yes, it going to be next the window.","is ve to eksik.","It's going to be next to the window.","ozne-eksik"]],["Next to the window."]),
T("And which fabric do you suggest?","Hangi kumaşı önerirsin?","This one. It's softer and warmer than the grey one.","Bunu. Griden daha yumuşak ve daha sıcak.","softer, warmer + than.",
 [["This one. It's more soft and more warm.","Kısa sıfatlar: softer, warmer.","It's softer and warmer than the grey one.","kelime-secimi"],["This. It's softer from the grey.","than; the grey one.","It's softer than the grey one.","edat"]],["This one."]),
T("Hmm, I'm not sure about the colour.","Hmm, renkten emin değilim.","No problem. There are two options: beige or light green.","Sorun değil. İki seçenek var: bej ya da açık yeşil.","Çoğul: There are.",
 [["No problem. There is two options.","Çoğul için There are.","There are two options.","tekil-cogul"],["No problem. Two option there are.","Sıra ve çoğul yanlış.","There are two options.","kelime-sirasi"]],["There are two options."]),
T("I prefer the light green, I think.","Sanırım açık yeşili tercih ederim.","Great choice! It goes well with wood.","Harika seçim! Ahşapla çok iyi gider.","go well with = … ile iyi gitmek.",
 [["Great choice! It goes good with wood.","Kalıp: goes well with.","It goes well with wood.","kelime-secimi"],["Great choice! It's going with the wood well.","Genel doğru için geniş zaman: goes well with.","It goes well with wood.","zaman"]],["Great choice!"]),
T("What about the lighting?","Aydınlatma ne olacak?","I'm going to put two lamps behind the sofa.","Kanepenin arkasına iki lamba koyacağım.","Plan: going to. Arkasında: behind.",
 [["I'm going to put two lamp behind of the sofa.","two lamps; behind'dan sonra of gelmez.","I'm going to put two lamps behind the sofa.","edat"],["I going put lamps back the sofa.","am ve to eksik; arkasında: behind.","I'm going to put two lamps behind the sofa.","fiil-kalibi"]],["Two lamps behind the sofa."]),
T("Perfect. So, do we agree on everything?","Harika. Her şeyde anlaştık mı?","Yes, I think so! I'll send you the final plan tomorrow.","Evet, sanırım! Son planı yarın gönderirim.","I think so = sanırım öyle. Söz: I'll send.",
 [["Yes, I think! I send you the final plan tomorrow.","Kalıp: I think so; söz için I'll.","Yes, I think so! I'll send you the final plan.","kelime-secimi"],["Yes, we are agree!","agree fiildir: We agree.","Yes, we agree!","ceviri"]],["Yes, I think so!"]),
T("Thank you, Merve. You're very talented!","Teşekkürler Merve. Çok yeteneklisin!","Thank you so much! I really enjoy my job.","Çok teşekkürler! İşimi gerçekten seviyorum.","enjoy + isim (edat yok).",
 [["Thank you! I really enjoy from my job.","enjoy'dan sonra edat gelmez.","I really enjoy my job.","edat"],["Thanks! I'm enjoying very my job.","very'nin yeri yanlış; really.","I really enjoy my job.","kelime-sirasi"]],["Thank you so much!"])],
"Merve, evinizdeki bir odayı İngilizce anlat ve değiştirmek istediklerini söyle: I'm going to … It's going to be next to … Burak müşteri olsun.");

C.LV.clientcall=M("Telefonda müşteri","A call with a client","📱",["Müşteri Mr Clark","👨‍💼"],[
W("☎️","speaking","benim (telefonda)","Hello, Merve speaking.","Merhaba, Merve ben.","Telefonu açarken: Hello, … speaking.","spiiking","A2"),
W("🗓️","available","müsait","Are you available on Tuesday?","Salı müsait misiniz?","","ıveylıbıl","A2"),
W("🔄","reschedule","yeniden planlamak","Can we reschedule the meeting?","Toplantıyı başka bir zamana alabilir miyiz?","","riişedyuul","B1"),
W("🏗️","on site","yerinde (projenin olduğu yerde)","Let's meet on site.","Yerinde buluşalım.","","on sayt","B1"),
W("💷","quote","fiyat teklifi","I'll send you a quote.","Size bir fiyat teklifi göndereceğim.","","kwout","B1"),
W("✉️","email","e-posta atmak","Could you email me the details?","Detayları bana e-postayla gönderir misiniz?","Fiil olarak da kullanılır","iimeyl","A2"),
W("🕑","in the afternoon","öğleden sonra","I'm free in the afternoon.","Öğleden sonra boşum.","","in dhi aftırnuun","A1"),
W("👌","That works for me","Bana uyar","Wednesday at two? That works for me.","Çarşamba saat iki mi? Bana uyar.","","dhet wörks for mi","B1")],[
T("Hello, is that Merve?","Alo, Merve mi?","Yes, speaking. Who's calling, please?","Evet, benim. Kim arıyor acaba?","Telefonda: Yes, speaking. Who's calling?",
 [["Yes, I am Merve. Who are you?","Telefonda Yes, speaking denir; Who are you? kaba duyulur.","Yes, speaking. Who's calling, please?","kibarlik"],["Yes, Merve is me.","Kalıp: Yes, speaking.","Yes, speaking.","ceviri"]],["Yes, speaking."]),
T("Hi, it's David Clark. I'd like to talk about my kitchen.","Merhaba, ben David Clark. Mutfağım hakkında konuşmak istiyorum.","Hello, Mr Clark! Of course. How can I help?","Merhaba Bay Clark! Tabii. Nasıl yardımcı olabilirim?","Soyadıyla hitap: Mr Clark.",
 [["Hello, Mr David! Of course.","Mr'dan sonra soyadı gelir: Mr Clark.","Hello, Mr Clark!","kelime-secimi"],["Hello! Of course. What you want?","Kaba duyulur ve soru yapısı yanlış.","How can I help?","kibarlik"]],["How can I help?"]),
T("Can we meet next week to look at the kitchen?","Mutfağa bakmak için haftaya buluşabilir miyiz?","Sure. Are you available on Tuesday?","Tabii. Salı müsait misiniz?","Günlerle on.",
 [["Sure. Are you available in Tuesday?","Günlerle on.","Are you available on Tuesday?","edat"],["Sure. You are free Tuesday?","Soru yapısı: Are you free on Tuesday?","Are you free on Tuesday?","soru-yapisi"]],["Are you available on Tuesday?","Are you free on Tuesday?"]),
T("Tuesday is difficult. What about Wednesday afternoon?","Salı zor. Çarşamba öğleden sonra nasıl?","Wednesday at two? That works for me.","Çarşamba saat iki mi? Bana uyar.","That works for me = bana uyar.",
 [["Wednesday at two? It is working for me.","Kalıp: That works for me.","That works for me.","durum-fiili"],["Wednesday two o'clock good for me.","at ve fiil eksik.","Wednesday at two is good for me.","ozne-eksik"]],["That works for me."]),
T("Great. Should we meet at your studio?","Harika. Atölyende mi buluşalım?","Let's meet on site. I need to see the kitchen.","Yerinde buluşalım. Mutfağı görmem lazım.","need to + fiil.",
 [["Let's meet in site. I need see the kitchen.","on site; need to see.","Let's meet on site. I need to see the kitchen.","edat"],["We meet the kitchen. I must see.","Kopuk.","Let's meet at the kitchen.","kelime-sirasi"]],["Let's meet on site."]),
T("Good idea. Could you also send me a quote?","İyi fikir. Bana bir fiyat teklifi de gönderebilir misin?","Of course. I'll email you a quote after the meeting.","Tabii. Görüşmeden sonra size teklifi e-postayla gönderirim.","email you something: to gerekmez.",
 [["Of course. I'll email to you a quote.","email you a quote (to yok).","I'll email you a quote.","edat"],["Of course. I send a quote you.","Sıra ve zaman yanlış.","I'll send you a quote.","kelime-sirasi"]],["I'll email you a quote."]),
T("Sorry, the line is bad. What did you say?","Pardon, hat kötü. Ne dedin?","I said I'll send you a quote after the meeting.","Görüşmeden sonra teklif göndereceğimi söyledim.","say'in geçmişi said.",
 [["I said you I'll send a quote.","say you denmez: I said ya da I told you.","I said I'll send you a quote.","kelime-secimi"],["I telled I will send quote.","tell'in geçmişi told; burada said daha doğal.","I said I'll send you a quote.","fiil-kalibi"]],["I'll send you a quote."]),
T("Perfect. See you on Wednesday.","Harika. Çarşamba görüşürüz.","See you on Wednesday, Mr Clark. Have a nice day!","Çarşamba görüşürüz Bay Clark. İyi günler!","Günlerle on.",
 [["See you at Wednesday.","Günlerle on.","See you on Wednesday.","edat"],["Wednesday see you!","Türkçe sıra.","See you on Wednesday!","kelime-sirasi"]],["See you on Wednesday!"])],
"Telefonlarınızı (kapalıyken) kulağınıza götürün: Merve iç mimar, Burak müşteri olsun. Randevu ayarlayın ve teklif isteyin.");

C.LV.feelings=M("Duygularını anlatmak","Talking about feelings","💗",["Burak","💜"],[
W("😊","happy","mutlu","I'm so happy with you.","Seninle çok mutluyum.","","hepi","A1"),
W("😔","sad","üzgün","I feel a bit sad today.","Bugün biraz üzgünüm.","","sed","A1"),
W("😬","nervous","gergin","I'm nervous about my presentation.","Sunumum için gerginim.","","nörvıs","A2"),
W("🥱","tired","yorgun","I'm tired after work.","İşten sonra yorgunum.","tiring = yorucu","tayırd","A1"),
W("😍","in love","âşık","I'm still in love with you.","Sana hâlâ âşığım.","in love with","in lav","A2"),
W("🙏","grateful","minnettar","I'm grateful for you.","Senin için minnettarım.","","greytful","B1"),
W("🤗","hug","sarılma; sarılmak","I need a hug.","Bir sarılmaya ihtiyacım var.","","hag","A2"),
W("😟","worried","endişeli","Don't be worried. Everything will be fine.","Endişelenme. Her şey yoluna girecek.","worried about","worid","A2")],[
T("You look tired. Are you OK?","Yorgun görünüyorsun. İyi misin?","I'm OK, just a bit tired. It was a long day.","İyiyim, sadece biraz yorgunum. Uzun bir gündü.","Hisseden kişi: tired (tiring 'yorucu').",
 [["I'm OK, just a little tiring.","Hisseden kişi -ed: tired.","I'm just a bit tired.","kelime-secimi"],["I am OK, only tired little.","Kalıp: just a bit tired.","I'm OK, just a bit tired.","kelime-sirasi"]],["I'm OK, just a bit tired."]),
T("What happened?","Ne oldu?","A client wasn't happy with my design.","Bir müşteri tasarımımı beğenmedi.","Geçmiş: wasn't. happy with = …den memnun.",
 [["A client isn't happy from my design.","Geçmiş: wasn't; happy with.","A client wasn't happy with my design.","edat"],["Client not happy my design.","Fiil ve edat eksik.","A client wasn't happy with my design.","ozne-eksik"]],["A client wasn't happy."]),
T("I'm sorry. How do you feel now?","Üzüldüm. Şimdi nasıl hissediyorsun?","I feel a bit sad, and I'm worried about the project.","Biraz üzgünüm ve proje için endişeliyim.","feel + sıfat. worried about.",
 [["I feel a bit sad, and I'm worried from the project.","worried about.","I'm worried about the project.","edat"],["I am feeling sadly.","feel'den sonra sıfat: sad.","I feel a bit sad.","kelime-secimi"]],["I feel a bit sad."]),
T("Come here. Do you need a hug?","Gel buraya. Sarılmaya ihtiyacın var mı?","Yes, please. Thank you.","Evet, lütfen. Teşekkürler.","Kısa ve sıcak cevap.",
 [["Yes, I need hugging.","Kalıp: Yes, please ya da I need a hug.","Yes, please.","kelime-secimi"],["Yes, hug me need.","Türkçe sıra.","Yes, I need a hug.","kelime-sirasi"]],["Yes, please.","I need a hug."]),
T("You're a brilliant designer. Don't be worried.","Harika bir tasarımcısın. Endişelenme.","Thank you. I'm so grateful for you.","Teşekkürler. Senin için çok minnettarım.","grateful for you = senin için minnettarım.",
 [["Thank you. I'm so grateful to you for.","Kalıp: grateful for you.","I'm so grateful for you.","edat"],["Thank you. I'm thankful you.","for eksik.","I'm grateful for you.","edat"]],["Thank you."]),
T("What makes you happy?","Seni ne mutlu eder?","Cooking with you, walking by the sea, and our English game!","Seninle yemek yapmak, deniz kenarında yürümek ve İngilizce oyunumuz!","-ing ile fiil isim gibi kullanılır: cooking, walking.",
 [["Cook with you, walk by sea, and our game English!","İsim gibi: cooking, walking; by the sea; our English game.","Cooking with you and walking by the sea.","fiil-kalibi"],["To cooking with you and to walking.","Liste: cooking, walking.","Cooking with you and walking by the sea.","fiil-kalibi"]],["Cooking with you."]),
T("And how do you feel about us?","Peki bizim hakkımızda ne hissediyorsun?","I'm still in love with you, every day more.","Sana hâlâ âşığım, her gün daha çok.","in love with = …e âşık.",
 [["I'm still in love to you.","in love with.","I'm still in love with you.","edat"],["I'm loving you still.","Doğal kalıp: I'm still in love with you ya da I still love you.","I still love you.","durum-fiili"]],["I'm still in love with you.","I love you."]),
T("📍 Burak smiles: Me too. I love you.","📍 Burak gülümsüyor: Ben de. Seni seviyorum.","I love you too. Let's make some tea.","Ben de seni seviyorum. Hadi çay yapalım.","I love you too. Çay yapmak: make tea.",
 [["Me too love you.","Kalıp: I love you too.","I love you too.","kelime-sirasi"],["I love you also. Let's do tea.","Sonda too; çay yapmak: make tea.","I love you too. Let's make some tea.","kelime-secimi"]],["I love you too."])],
"Birbirinize bugün nasıl hissettiğinizi İngilizce söyleyin: I feel … because … Sonra birbirinize bir şey için teşekkür edin: I'm grateful for …");

C.MGR=['m1','m2','m3','bakery','m4','friend','m5','routine','m6','m7','yoga','m8','client2','clientcall','m9','feelings','m10'];
C.TAGSM=Object.assign(C.TAGSM||{},{zaman:"m6",edat:"m9"});
require('./writer.js')(C,out);
