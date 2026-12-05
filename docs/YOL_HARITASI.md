# Yol haritası: Burak & Merve English

Son güncelleme: 5 Aralık 2026

## İş bölümü

Projede üç taraf var ve her biri kendi dosyalarına dokunur. Böylece birbirimizin işini bozmayız.

| Kim | Ne yapar | Hangi dosyalar |
|---|---|---|
| **Claude (sohbet + arka plan görevleri)** | Pedagoji ve içerik: kelimeler, diyaloglar, hata açıklamaları, gramer dersleri, kişisel alıştırmalar. Karakter görsellerini temizleyip hizalar. Oyunu telefon boyutunda oynayıp test eder, hata raporu yazar. | `content.js`, `docs/`, `assets/karakterler/`, `tools/check-content.js` |
| **Claude Code** | Oyun motoru: ekranlar, animasyonlar, mikrofon, kayıt, PWA, yayın. | `index.html` ve motorun yeni dosyaları (`js/`, `css/`, `sw.js`, `manifest.json`) |
| **Burak & Merve** | Oynar, hataları ve istekleri söyler, Gemini'de karakterleri üretir, hata raporunu paylaşır. | `assets/karakterler/ham/`, `veri/` |

**İletişim dosyası:** `docs/ICERIK_GUNLUGU.md`. Claude içerikte ne değiştirdiyse buraya yazar; Claude Code her oturumun başında bunu okur. Claude Code da motordan içeriğe bir ihtiyaç doğarsa (yeni bir alan, yeni bir biçim) aynı dosyanın "Motordan istekler" bölümüne yazar.

## Aşamalar

### Aşama 1: Temel ve yayın (Claude Code)
PWA, iPhone'da ana ekrana ekleme, internetsiz açılma, ücretsiz GitHub Pages yayını.

### Aşama 2: Karakterler ve animasyon (Burak + Claude + Claude Code)
1. Burak, `docs/GEMINI_PROMPT.md` ile Gemini'de ikinizin karakter setini üretir ve `assets/karakterler/ham/` klasörüne koyar.
2. Claude arka planı temizler, hepsini aynı boyut ve hizaya getirir, `assets/karakterler/` altına standart isimlerle koyar.
3. Claude Code animasyon sistemini kurar: göz kırpma, konuşurken ağız açılıp kapanması (ses çalarken), doğru cevapta sevinç zıplaması ve uçan kalpler, yanlışta "oops" yüzü, beklerken hafif nefes alma, selamlaşmada el sallama. Bunlar kare değiştirme ve CSS hareketiyle yapılır; 3D modelleme gerekmez.

### Aşama 3: Hata düzeltme sistemi (en önemli aşama)
- **İçerik (Claude):** Her yanlış seçeneğin kendi açıklaması olacak: "Bu neden yanlış, doğrusu ne?" Her hataya `docs/HATA_KATALOGU.md`'den bir etiket (zaman, article, edat…) verilecek. Bazı turlarda "doğru ama daha doğalı şu" seçenekleri olacak.
- **Motor (Claude Code):**
  - **Hata defteri:** Her yanlış seçim, kişi ve etiketiyle kaydedilir.
  - **"En sık hatan" kartı:** Burak ve Merve için ayrı.
  - **Akıllı tekrar:** Yanlış yapılan cümleler de (sadece kelimeler değil) aralıklı tekrara girer.
  - **Mini ders:** Aynı etiketten 3 hata yapılınca ilgili gramer dersi önerilir.
  - **Hata raporu:** Raporu kopyalayıp Claude'a verebilirsiniz.
- **Kişisel alıştırma döngüsü:** Hata raporunu `veri/hata-raporu.txt` dosyasına yapıştırırsınız ya da sohbette Claude'a verirsiniz. Claude o hatalara özel alıştırmalar yazar ve oyunda "Sizin tuzaklarınız" bölümü olarak çıkar.

### Aşama 4: Konuşma (Claude Code)
- Mikrofonla söyleneni kontrol etme. Doğru söylenen kelimeler yeşil, eksik ya da yanlış olanlar pembe.
- Kendi sesini kaydedip doğru telaffuzla art arda dinleme (gölge okuma).
- Türklerin zorlandığı seslere küçük telaffuz notları: th, w/v, okunmayan harfler. Bu notları Claude içeriğe ekler.

### Aşama 5: Cümle kurma ve rol kartı (Claude Code)
Karışık kelimelerden cümle kurma; telefon el değiştirirken sırası gelene ipucu gösteren rol kartı modu.

### Aşama 6: İlerleme ve yedek (Claude Code)
İlerleme ekranı, gün serisi, kişi bazında istatistikler, yedek kodu ile başka cihaza taşıma.

## İçerik planı (Claude, arka planda)

1. **İçerik şeması v2'ye geçiş:** Her yanlış seçeneğe açıklama, düzeltilmiş hâl ve hata etiketi eklenecek. Kelimelere okunuş ipucu ve seviye eklenecek.
2. **Mevcut 12 bölümü derinleştirme:** Turlar 6–7'den 8–10'a çıkacak, "doğru ama daha doğalı" nüansları eklenecek.
3. **Yeni duraklar:** tren istasyonu, müze ve tiyatro, telefonda konuşma, sonra yeni şehirler (hikâye devam eder).
4. **Kariyer yolu:** İş görüşmesi 4 (teknik sorular: HANA, sistem kopyalama, yükseltme, nöbet), iş e-postaları, toplantıda konuşma, Gramer 6 (if cümleleri), Gramer 7 (soru yapıları).
5. **Merve'ye özel konuşma paketleri:** Günlük hayattan kısa kalıplar, iç mimarlık sohbetleri (müşteriyle konuşma, malzeme ve renk anlatma).
6. **Her teslimde test:** İçerik doğrulama scripti + oyunun telefon boyutunda baştan sona oynanması + günlüğe not.
