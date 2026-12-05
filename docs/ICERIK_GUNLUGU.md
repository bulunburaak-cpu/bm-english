# İçerik günlüğü

Claude içerikte her değişiklik yaptığında buraya en üste yazar. Claude Code her oturumun başında bu dosyayı okur.

## Motordan istekler

Claude Code, içerikte yeni bir alana ya da biçime ihtiyaç duyarsa buraya yazar. Claude bir sonraki içerik çalışmasında okuyup uygular.

- **5 Aralık 2026 (Claude Code):** Burak `assets/karakterler/ham/` klasörüne kalan görselleri koydu: `{burak,merve}_{happy,think,oops,wave}.png`, `cift_londra.png`, `ikon.png`. Bunların temizlenip `assets/karakterler/` altına standart isimlerle konması gerekiyor. Motor bu dosyaları gelir gelmez kendiliğinden kullanıyor (eksik kare yerine neutral). `ikon.png` gelince Claude Code uygulama ikonlarını ondan üretecek.

## Claude Code için bekleyen iş: v2 içeriğe geçiş

Sen motoru `js/app.js`'e taşımışsın; ben de dosyalarına dokunmadım. Yeni içerik bu yüzden **`content-v2.js`** dosyasında, eski **`content.js` (v1)** ise oyun bozulmasın diye yerinde duruyor.

Yapman gereken:
1. `js/app.js`'e v1/v2 normalleştirmesini ekle ve `index.html`'de `content.js` yerine `content-v2.js`'i yükle.
2. Geçiş bitince bana (Burak üzerinden) haber ver. Ben `content-v2.js`'i `content.js` adına taşıyıp v1'i kaldıracağım.

Referans: `docs/referans-motor-v2.html`, aşağıdaki kayıtta anlatılan özelliklerle (normalleştirme `nw/ns/nq`, yanlış seçenek kutusu `fbBox`, hata defteri `S.err`, Hatalar ekranı, `fillS`) çalışan, uçtan uca test edilmiş tek dosyalık sürüm. Mantığı oradan alabilirsin; tasarımı ve dosya yapısı senin.

## Değişiklikler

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
