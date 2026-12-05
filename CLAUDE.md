# Burak & Merve English: proje talimatları

Bu dosya Claude Code'un bu projede her zaman uyacağı kuralları anlatır. Her oturumun başında oku.

## Proje nedir?

Burak ile eşi Merve'nin birlikte oynadığı, telefonda çalışan, ücretsiz bir İngilizce öğrenme oyunu. Hikâye: ikisi birlikte Londra'ya gidiyor. Her durak (kafe, mağaza, otel…) bir bölüm. Ayrıca Burak için iş görüşmesi ve gramer bölümlerinden oluşan bir "kariyer yolu" var.

Ton sıcak ve romantik olmalı. Oyunu bir çift birlikte, çoğu zaman aynı telefonda yan yana oynuyor.

## Oyuncular

- **Merve:** A2 seviyesinde (A1'e yakın). Gramerde fena değil ama konuşmakta zorlanıyor ve kelime bilgisi az. Ona kısa, hayatta hemen işe yarayan kalıplar lazım (Can I have …?, Where is …?).
- **Burak:** B1 seviyesinden B2'ye geçiyor. En büyük eksiği gramer: zamanlar (özellikle Past Simple / Present Perfect), in/on/at, article'lar. İş görüşmesi İngilizcesine ihtiyacı var. SAP Basis danışmanı, 6 yılı aşkın deneyimi var, SAP HANA ağırlıklı çalışıyor. Kod bilmiyor: ona teknik açıklamaları sade Türkçeyle yap.
- Arayüz dili **Türkçe**, öğretilen dil **İngilizce (İngiliz kullanımı)**. Amerikan karşılığı farklıysa kelime notunda belirt.

## Değişmez kurallar

1. **Tamamen ücretsiz.** Ücretli API, abonelik, reklam yok; oyunculardan hesap açmasını isteyen bir servis yok. Yapay zekâ API'si çağırma. Sunucu yok: sadece statik dosyalar (HTML, JS, CSS, resimler). Ücretsiz barındırma: GitHub Pages.
2. **Önce telefon.** Ana hedef iPhone Safari, 360–430 px genişlik. Dokunma alanları en az 44 px. Yatay kaydırma olmamalı.
3. **Pembe tema.** Yumuşak pembe tonlar, sıcak bir his. Renkler `index.html` içindeki `:root` değişkenlerinde. Açık ve koyu tema ikisi de düzgün görünmeli. Fontlar: Fredoka (başlık) + Nunito (metin).
4. **Kütüphane yok, build adımı yok.** Düz HTML + CSS + JavaScript. Dosyayı tarayıcıda açınca çalışmalı.
5. **İlerleme verisini bozma.** localStorage anahtarları: `bm-eng-v1` (kalpler, bitirilen bölümler, kelime tekrar kutuları), `bm-eng-photos` (avatar fotoğrafları). Şemayı değiştirmen gerekirse eski veriyi yeni şemaya taşıyan kod yaz, asla sıfırlama.
6. **Büyük değişiklikten önce sor.** Tasarımı baştan değiştirmek, bölüm silmek ya da oyun akışını değiştirmek için önce Burak'a sade Türkçeyle ne yapacağını anlat ve onay al.

## İçerik kuralları (en önemli kısım)

Tüm öğretim içeriği `content.js` dosyasında ve tek tek kontrol edildi. İçeriği sohbet tarafındaki Claude yazar. Bu kurallar onun içindir; sen motoru bu kurallara uygun tasarla. Burak açıkça isterse içerik ekleyebilirsin; o zaman bu kurallara harfiyen uy ve `docs/ICERIK_GUNLUGU.md`'ye yaz.

- **Mevcut içeriğin anlamını değiştirme.** Yazım hatası ya da gerçek bir dil hatası görürsen düzeltme, Burak'a söyle ve günlükteki "Motordan istekler" bölümüne yaz.
- **Yeni içerik eklerken:**
  - Her bölümde 8 kelime ve 6–7 sahne turu olsun.
  - Sahne turunda doğru cevap **her zaman ilk sırada** olur (oyun seçenekleri karıştırır).
  - Yanlış seçenekler Türklerin gerçekten yaptığı hatalar olsun (I have 30 years, I'm liking, How much it is?, I work here since six years). Saçma ya da çok kolay yanlışlar yazma.
  - Merve'nin turları ("m") kısa ve basit: A1–A2. Burak'ın turları ("b") bir gramer tuzağı içersin: B1–B2.
  - Açıklama Türkçe, kısa (bir iki cümle) ve kuralı söylesin.
- **Kelime anlamları:**
  - Türkçe karşılık, kelimenin o bağlamdaki anlamını versin (örnek: "handle" burada "bir işi halletmek").
  - Kelimenin yaygın kalıbını öğret (make a reservation, pay by card, look forward to + -ing).
  - Yanlış arkadaşları notta belirt (on sale ↔ for sale, actually ≠ aktüel, sympathetic ≠ sempatik).
  - Emin olmadığın bir anlam ya da kullanım varsa ekleme, Burak'a sor.
- **Görseller:** Emoji kelimenin anlamını doğrudan göstermeli. Süs olsun diye görsel koyma, anlamı göstermeyen görsel öğrenmeye yardım etmez.
- **Kişisel bilgi uydurma.** Burak ve Merve hakkında sadece bilinenleri kullan: Burak bir SAP Basis danışmanı, 6 yılı aşkın deneyimi var, SAP HANA ile çalışıyor. Merve iç mimar. Bilinmeyen bir şey gerekiyorsa (tarih, şirket adı, proje) örnek olduğunu yaz ya da Burak'a sor.
- Her içerik değişikliğinden sonra `node tools/check-content.js` çalıştır, hata kalmasın.

## Neden böyle tasarlandı? (öğrenme bilimi)

Yeni özellik eklerken bu ilkelere uy:

- **Görsel + kelime (dual coding):** Her kelime, anlamını gösteren bir görselle birlikte öğretilir.
- **Hatırlamaya zorlamak (retrieval practice):** Önce cevabı göstermek yerine sor. "Hatırla" adımı bu yüzden görselle başlar.
- **Aralıklı tekrar (spaced repetition):** Kelime bilinince 1, 2, 4, 7, 14, 30 gün sonra tekrar gelir; bilinmezse hemen geri döner (`INT` dizisi).
- **Sesli söylemek (production effect):** Sesli söylenen kelime daha iyi akılda kalır. Her kartta dinleme ve söyleme var.
- **Kendinle ilişkilendirmek:** Örnek cümlelerde Burak ve Merve geçer, hikâye onların yolculuğu.
- **Duygu ve hikâye:** Sıcak, romantik sahneler ve "Birlikte görevi" öğrenileni gerçek hayata taşır.

## Kim neyi değiştirir? (çok önemli)

Bu projede içerik üzerinde sohbet tarafındaki Claude da arka planda çalışıyor. Çakışma olmasın diye:

- **Sen (Claude Code) motora dokunursun:** `index.html` ve motor için açacağın yeni dosyalar (`js/`, `css/`, `sw.js`, `manifest.json`, ikonlar).
- **`content.js`, `docs/` ve `assets/karakterler/` içeriğine dokunma.** Bunları sohbet tarafındaki Claude yönetir. Motor için içerikte değişiklik gerekiyorsa (yeni alan, yeni biçim) `docs/ICERIK_GUNLUGU.md` dosyasındaki "Motordan istekler" bölümüne yaz ve Burak'a söyle.
- Her oturumun başında `docs/ICERIK_GUNLUGU.md` ve `docs/YOL_HARITASI.md` dosyalarını oku. İçerikte yeni bir şey varsa motorun onu desteklediğinden emin ol.
- Motor, içeriğin hem eski (v1, diziler) hem yeni (v2, nesneler) biçimini okuyabilmeli. İçerik parça parça v2'ye geçecek.

## İçerik şeması v2 (motorun desteklemesi gereken)

Sahne turu (nesne):
```js
{npc:"Hi! What can I get for you?", npcTr:"Merhaba! Size ne verebilirim?", who:"m",
 opts:[
  {t:"Can I have a latte, please?", ok:true, tr:"Bir latte alabilir miyim, lütfen?", why:"Kibar istek kalıbı: Can I have …, please?"},
  {t:"I'd like a latte.", ok:"kabul", fb:"Doğru, ama Can I have … daha samimi ve yaygın."},
  {t:"I want latte give.", fb:"Türkçe sırayla kurulmuş, article da eksik.", fix:"I want a latte, please.", tag:"ceviri"}],
 alt:["Could I have a latte, please?"]}
```
- `ok:true`: en iyi cevap. `ok:"kabul"`: doğru ama en doğal değil (yarım puan, açıklama gösterilir). `ok` yoksa yanlış.
- Yanlış seçenekte `fb` (neden yanlış), `fix` (düzeltilmiş hâli) ve `tag` (hata etiketi, `docs/HATA_KATALOGU.md`) bulunur. Yanlış seçilince bunlar gösterilmeli ve hata defterine yazılmalı.
- `alt`: mikrofon ve cümle kurma kontrolünde doğru kabul edilecek başka söyleyişler.

Ortak sahnelere özel iki alan (sadece `who:"ikiniz"` bölümlerde):
- **Tur alanı `by: "m" | "b"`:** Bu turda cümleyi NPC değil eşin söyler; cevabı diğer kişi verir (`who` her zaman `by`'ın tersidir). Balon, NPC balonu yerine söyleyen eşin balonu olarak, onun avatarıyla gösterilmeli.
- **Bölüm alanı `script: [{who, en, tr}, …]`:** "Birlikte" adımındaki 6 satırlık rol kartlı mini senaryo. Önce bu oynanır, sonra `duo` metnindeki serbest görev yapılır.

Kelime (nesne): `{e, w, tr, ex, exTr, note, oku, lvl}`. Burada `oku` okunuş ipucudur (ör. "risiit"), `lvl` de seviyedir ("A1"–"B2").

Gramer sorusu (nesne): `{s, opts:[{t, ok:true, why}, {t, fb, tag}, …]}`

## Karakter görselleri

`assets/karakterler/` altında, Claude'un temizleyip hizaladığı şeffaf arka planlı PNG'ler bulunur. Hepsi aynı boyutta ve aynı hizada, böylece kareler arasında geçiş yapınca karakter kaymaz:

- `burak_{neutral,blink,talk,happy,think,oops,wave}.png`
- `merve_{neutral,blink,talk,happy,think,oops,wave}.png`
- `cift_londra.png` (ana sayfa), `ikon.png` (uygulama ikonu)

Animasyon kuralları:
- **Bekleme:** neutral + hafif nefes (scale 1 → 1.015, 3 sn).
- **Göz kırpma:** 3–6 saniyede bir, 120 ms blink karesi.
- **Konuşma:** ses çalarken talk ve neutral 140 ms arayla değişir (speechSynthesis olaylarıyla senkron).
- **Sıra sendeyken:** think.
- **Doğru cevap:** happy + küçük zıplama + uçan kalpler.
- **Yanlış cevap:** oops + çok hafif sallanma (cezalandırıcı değil, sevimli).
- **Selamlaşma ve bölüm başı:** wave.

Görsel yoksa harfli yuvarlak avatarla devam et, oyun asla görsel yüzünden bozulmasın.

## Dosya yapısı

- `index.html`: oyun motoru (arayüz, akış, kayıt). İçerik barındırmaz.
- `content.js`: tüm öğretim içeriği (`window.C`). Biçim, dosyanın başındaki yorumda.
- `tools/check-content.js`: içerik doğrulama.
- `PROMPT.md`: Burak'ın başlangıç prompt'u ve geliştirme planı.
- `README.md`: Burak için kullanım notları.
- `docs/YOL_HARITASI.md`: aşamalar ve iş bölümü.
- `docs/ICERIK_GUNLUGU.md`: içerik değişiklikleri ve motordan istekler (her oturumda oku).
- `docs/HATA_KATALOGU.md`: hata etiketleri.
- `docs/GEMINI_PROMPT.md`: karakter görsellerinin nasıl üretildiği.
- `assets/karakterler/`: hazır karakter görselleri. `assets/karakterler/ham/` Gemini'den gelen ham dosyalardır, motorda kullanma.

### content.js biçimi

- Kelime: `[görsel, kelime, Türkçe, örnek cümle, not]`
- Sahne turu: `[karşı tarafın cümlesi, Türkçesi, sıra kimde ("m" ya da "b"), [doğru, yanlış, yanlış], doğru cevabın Türkçesi, açıklama]`
- Bölüm: `{t, en, e, who, npc:[isim, emoji], intro?, words, scene, duo}`
- Gramer dersi: `{t, sub, e, tl?, rules:[[başlık, açıklama, örnek, ipucu]], trap, q:[[cümle, [doğru, yanlış, yanlış], açıklama]]}`
- Rotalar: `TRIP` (seyahat sırası), `CAREER` (kariyer sırası). Sıradaki bölüm, bir önceki bitince açılır.

## Çalışma şekli

- İşi küçük adımlara böl. Her adımdan sonra ne değiştiğini Burak'a 2–3 cümleyle, sade Türkçeyle anlat ve telefonda neyi denemesi gerektiğini söyle.
- Teknik terim kullanman gerekirse ne demek olduğunu bir cümleyle açıkla.
- Git kullanıyorsan her adımı ayrı commit'le, böylece geri alınabilir.
