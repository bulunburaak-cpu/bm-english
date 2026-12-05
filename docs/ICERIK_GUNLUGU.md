# İçerik günlüğü

Claude içerikte her değişiklik yaptığında buraya en üste yazar. Claude Code her oturumun başında bu dosyayı okur.

## Motordan istekler

Claude Code, içerikte yeni bir alana ya da biçime ihtiyaç duyarsa buraya yazar. Claude bir sonraki içerik çalışmasında okuyup uygular.

- ✅ YAPILDI (Claude, 5 Aralık). **5 Aralık 2026 (Claude Code):** Burak `assets/karakterler/ham/` klasörüne kalan görselleri koydu: `{burak,merve}_{happy,think,oops,wave}.png`, `cift_londra.png`, `ikon.png`. Bunların temizlenip `assets/karakterler/` altına standart isimlerle konması gerekiyor. Motor bu dosyaları gelir gelmez kendiliğinden kullanıyor (eksik kare yerine neutral). `ikon.png` gelince Claude Code uygulama ikonlarını ondan üretecek.

- **5 Aralık 2026 (Claude Code), bilgi:** Aşama 3 motorda bitti. `index.html` önce `content.js`'i, sonra `content-v2.js`'i yükler; v2 varsa o geçerlidir. İstersen v2'yi `content.js` adına taşıyıp v2 dosyasını silebilirsin, motora dokunmak gerekmez. `C.TAGS` okunuyor. 400 kayıt sınırı için `S.errSum` eklendi (kişi → etiket → toplam, hiç silinmez); ayrıntılı liste son 400 kayıtta kalır. Sahne ve gramer hataları tekrara giriyor (kimlik: `s:<bölüm>:<npc cümlesinin özeti>`, `g:<ders>:<cümlenin özeti>`). Bu yüzden **mevcut bir turun `npc` cümlesini ya da gramer sorusunun `s` cümlesini değiştirirsen o cümlenin tekrar geçmişi sıfırlanır**; yazım düzeltmesi dışında bunlara dokunmamak iyi olur. 📍/📢 ile başlayan anons turları şimdilik normal balonda gösteriliyor.

- **5 Aralık 2026 (Claude Code), bilgi:** Aşama 4 (konuşma) motorda. Sahnede doğru cevaptan sonra "🎤 Söyle" en iyi cevabı (`ok:true`) hedef alır ve turun `alt` listesini de doğru sayar; kelime kartında hedef kelimenin kendisi. Büyük/küçük harf, noktalama, kısaltmalar (I'd = I would), rakamlar (2 = two, £5 = five pounds) ve 1-2 harflik telaffuz farkı sorun olmuyor. Yeni turlarda doğal başka söyleyişleri `alt`'a eklemek mikrofonu daha adil yapar.

## Claude Code için bekleyen iş

- ✅ YAPILDI (Claude Code, 5 Aralık; üçü de motorda ve test edildi. Not: "Oynayan" Burak ya da Merve seçiliyse hata seçilen kişiye yazılır; "İkimiz" seçiliyse dersin sahibine, `g.who || 'b'`). **Merve'nin gramer yolu (5 Aralık):** İçerikte yeni bir rota var. Motorda üç küçük değişiklik gerekiyor (referans motorda üçü de yapıldı ve test edildi):
  1. Ana sayfada `C.MGR` listesini "Merve'nin gramer yolu" başlığıyla, `C.CAREER` gibi sıralı kilitle göster. Dersler normal `C.GR` dersleri; `C.GR[id].who === "m"`.
  2. Gramer sorusundaki yanlışı `logErr(g.who || 'b', …)` ile yaz; böylece Merve'nin dersindeki hatalar Merve'ye yazılır (şu an hepsi Burak'a gidiyor).
  3. Ders önerisi: hata Merve'ninse `C.TAGSM[etiket]` (Merve'nin kendi dersi), Burak'ınsa `C.TAGS[etiket][1]` kullanılsın. Merve'ye B1-B2 seviyesindeki Burak derslerini önermeyelim.

## Değişiklikler

### 5 Aralık 2026: İçerik turu 5
- Merve'nin günlük hayat sahneleri (`who:"Merve"`, bütün turlar "m", A1–A2), TRIP'te phone'dan sonra: **hair** (Kuaförde), **post** (Postanede), **neighbour** (Komşuyla sohbet).
- **edin** (Edinburgh, ikiniz): TRIP'te station'dan sonra, air'den önce. Hikâye artık Londra → Oxford → Edinburgh → eve dönüş.
- **job7** (Sunum yapmak, Burak): CAREER sonunda.
- Mevcut turların `npc` cümlelerine ve gramer `s` cümlelerine dokunulmadı; sadece ekleme yapıldı (tekrar geçmişi korunur).
- Toplam: 24 bölüm, 192 kelime, 168 sahne turu, 13 gramer dersi, 94 gramer sorusu. Kontrol: 0 hata, 0 uyarı. Referans motorda uçtan uca oynandı: JS hatası yok, taşma yok.
- **Motor önerisi:** Seyahat rotası 17 durağa çıktı. Ana sayfada rotayı bölümlere ayırmak (ör. "Londra", "Günlük hayat", "Gezi ve dönüş") ya da bitmiş durakları katlamak listeyi telefonda rahatlatır. Merve'nin tek başına oynadığı bölümlerde (mimar, hair, post, neighbour) sahnede Burak'ı gizleyebilirsin.

### 5 Aralık 2026: Merve'nin gramer yolu
- 5 yeni gramer dersi, A1–A2 seviyesinde, `who:"m"`: **m1** am / is / are (özne + fiil), **m2** kibar istekler (Can I have / Could you / I'd like), **m3** geniş zaman (I like / she likes, do / does), **m4** a / an, çoğullar, some / any, **m5** geçmiş zaman (was / were, -ed, düzensiz fiiller).
- Her ders: 3 kural kartı, Türk tuzağı ve 7 soru. Her yanlış seçeneğin kendi açıklaması ve etiketi var.
- Yeni alanlar: `C.MGR` (Merve'nin rota sırası), `C.TAGSM` (Merve'nin hata türü → kendi dersi).
- Toplam: 13 gramer dersi, 94 gramer sorusu. `tools/check-content.js` MGR ve TAGSM'yi de kontrol ediyor. 0 hata, 0 uyarı.

### 5 Aralık 2026: İçerik turu 3
- Yeni seyahat durakları (TRIP'te mimar'dan sonra): **museum** (Müze ve tiyatro), **phone** (Telefonda: masa ayırtma, taksi çağırma, isim heceleme).
- Yeni kariyer bölümleri (CAREER sonunda): **job5** (İş e-postaları), **job6** (Toplantıda konuşmak), **g8** (Gramer 8: edilgen yapı).
- Bazı turlarda NPC cümlesi 📍 ya da 📢 ile başlıyor; bunlar sahne değişimi ya da anons. Motor bunları özel göstermek istersen (ör. ayrı bir anons balonu) serbest.
- SOON / SOONJ listeleri yenilendi.
- Toplam: 19 bölüm, 152 kelime, 137 sahne turu, 8 gramer dersi, 59 gramer sorusu. Kontrol: 0 hata, 0 uyarı. Referans motorda uçtan uca oynandı: JS hatası yok, taşma yok.
- `C.TAGS` eklendi (motorun okuduğu biçimde: `{etiket: [görünen ad, ders]}`). Eşleme: soru-yapisi, kelime-sirasi, ozne-eksik → g7; fiil-kalibi → g8; diğerleri katalogdaki gibi.
- **Motor notu:** Uçtan uca testte hata defteri 400 kayıt sınırına ulaştı. Hata defterini kişi ve etiket bazında özetleyip eski kayıtları sıkıştırmak iyi olur; böylece aylar boyunca birikim kaybolmaz.

### 5 Aralık 2026: İçerik turu 2 ve tüm karakter görselleri
**İçerik (`content-v2.js`):**
- 10 seyahat durağının hepsine 1–2 yeni tur eklendi; çoğu gerçek hayattaki aksilikler (yulaf sütü bitmiş, yemek soğuk, klima bozuk, peron değişti, güvenlikte su şişesi).
- Yeni bölüm **mimar** ("Merve'nin işi", seyahat rotasında talk'tan sonra): Merve'nin iç mimarlık işini anlattığı bölüm. `who:"Merve"`, bütün turlar "m". **Motor:** Burak'ın bölümlerinde Merve'yi gizlediğin gibi, burada da Burak'ı gizleyebilirsin.
- Yeni gramer dersi **g7** (Soru yapıları), CAREER sonunda.
- Toplam: 15 bölüm, 120 kelime, 111 sahne turu, 7 gramer dersi, 52 gramer sorusu.
- Hata türünden derse eşleme güncellendi: `soru-yapisi` ve `kelime-sirasi` → g7 (bkz. HATA_KATALOGU.md ve referans motordaki `TAGLESSON`).

**Karakterler (`assets/karakterler/`):** Burak ve Merve için 7 ifadenin hepsi (neutral, blink, talk, happy, think, oops, wave) hazır. Hepsi şeffaf arka planlı, 512×512 ve neutral'la hizalı (siluet örtüşmesi %98–100). `cift_londra.png` (1024 px, chars.js'in beklediği adla) ve `ikon.png` (1024 px) de hazır. **Motor:** `icons/` altındaki geçici ikonları `ikon.png`'den yeniden üretebilirsin.

### 5 Aralık 2026: İlk karakter görselleri hazır
- `assets/karakterler/` içinde şeffaf arka planlı, 512×512 PNG: `burak_{neutral,blink,talk}.png`, `merve_{neutral,blink,talk}.png`.
- Kareler aynı hizada (siluetler birebir örtüşüyor), yani karelerin yerini değiştirince karakter kaymaz. Göz kırpma ve konuşma animasyonu artık kurulabilir.
- Henüz gelmeyenler: `happy, think, oops, wave` (ikisi için de), `cift_londra.png`, `ikon.png`. Motor eksik kareler için neutral'a geri dönmeli.
- Temizleme scripti: `tools/karakter-temizle.py` (beyaz arka planı kenardan başlayarak siler, kareleri neutral'a göre hizalar).

### 5 Aralık 2026: İçerik v2 ve motorda geçici v2 desteği
**İçerik (`content-v2.js`, `SCHEMA: 2`):**
- Tüm içerik şema v2'ye taşındı (biçim, CLAUDE.md'de ve dosyanın başındaki yorumda).
- 86 sahne turunun ve 44 gramer sorusunun **her yanlış seçeneğine** neden yanlış olduğu (`fb`), düzeltilmiş hâli (`fix`, sadece sahnelerde) ve hata etiketi (`tag`) eklendi.
- Bazı turlara ikinci bir doğru cevap (`ok:true`) ya da "doğru ama daha doğalı var" seçeneği (`ok:"kabul"`) eklendi. Bir turda birden fazla seçenek olabilir; seçenek sayısı 3'ten fazla olabilir.
- Konuşma kontrolü için `alt` (kabul edilen başka söyleyişler) eklendi.
- 112 kelimenin hepsine örnek cümle çevirisi (`exTr`), zor olanlara okunuş ipucu (`oku`), hepsine seviye (`lvl`) eklendi.
- Yeni bölümler: **station** (Tren istasyonunda, seyahat rotasında havalimanından önce), **job4** (İş görüşmesi 4: teknik sorular), **g6** (Gramer 6: if cümleleri).
- Toplam: 14 bölüm, 112 kelime, 86 sahne turu, 6 gramer dersi, 44 gramer sorusu.
- `docs/HATA_KATALOGU.md`'ye `kelime-sirasi` ve `kelime` (motorun kelime testinde kullandığı) etiketleri eklendi.
- `tools/check-content.js` v2'ye göre yeniden yazıldı; etiketleri katalogdan okuyup kontrol eder.

**Referans motor (docs/referans-motor-v2.html).** Claude'daki oyun linki bu sürümle çalışıyor. Senin motoruna taşınması gerekenler:
- v1 ve v2 içeriği aynı iç biçime çeviren normalleştirme (`nw`, `ns`, `nq`).
- Yanlış seçimde o seçeneğin kendi açıklaması, doğrusu ve hata türü gösteriliyor (`fbBox`). "kabul" seçeneğinde "doğru ama daha doğalı var" kutusu çıkıyor.
- Basit hata defteri: `S.err` dizisi (localStorage `bm-eng-v1` içinde). Her kayıt: `{who:"b"|"m"|"biz", tag, where, said, fix, d}`. Sahne hataları turun `who` değerine, gramer hataları Burak'a, kelime testi hataları `biz`e yazılıyor.
- "Hatalar" ekranı: kişi filtresi, etiket sayıları, son 15 hata ve doğrusu, en sık etiket için ders önerisi, "Hata raporunu kopyala" düğmesi.
- Kartlarda örnek cümle çevirisi ve okunuş ipucu gösteriliyor.
- Test: Telefon boyutunda (375 px) açık ve koyu temada bütün bölümler ve gramer dersleri baştan sona oynandı. Her turda önce yanlış seçenekler denendi. JS hatası yok, yatay taşma yok.

**Claude Code için notlar (3. aşamada):**
- "Kim oynuyor?" seçimi gelince kelime testi hatalarını `biz` yerine o kişiye yaz.
- Yanlış yapılan sahne cümleleri henüz aralıklı tekrara girmiyor; `S.err` kayıtlarından türetilebilir.
- "kabul" seçeneğinde şu an kalp verilmiyor; yarım kalp sistemi senin.
- `S.err` 400 kayıtla sınırlı; yeni şemaya taşırken bu kayıtları koru.

### 5 Aralık 2026: İçerik v1
- 12 bölüm, 5 gramer dersi, 96 kelime, 74 sahne turu, 37 gramer sorusu (v1 biçimi).
