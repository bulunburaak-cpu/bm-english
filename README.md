# Burak & Merve English

Birlikte Londra yolculuğu: Merve ile oynadığımız İngilizce oyunu.

## Klasörde neler var?

| Dosya / klasör | Ne işe yarar |
|---|---|
| `index.html` | Oyunun kendisi. Çift tıklayınca tarayıcıda açılır. |
| `content.js` | Tüm kelimeler, diyaloglar ve gramer soruları. İçeriği Claude (sohbet) yönetir. |
| `CLAUDE.md` | Claude Code'un bu projede uyacağı kurallar. Claude Code bunu kendisi okur. |
| `PROMPT.md` | Claude Code'a yapıştıracağın prompt'lar ve geliştirme aşamaları. |
| `docs/YOL_HARITASI.md` | Genel plan ve kimin ne yaptığı. |
| `docs/GEMINI_PROMPT.md` | Gemini'de karakterlerinizi üretmek için adım adım prompt'lar. |
| `docs/ICERIK_GUNLUGU.md` | İçerikte neyin değiştiğini Claude buraya yazar, Claude Code okur. |
| `docs/HATA_KATALOGU.md` | Hata türleri (zaman, article, edat…). |
| `assets/karakterler/ham/` | Gemini'den gelen görselleri buraya koy. |
| `assets/karakterler/` | Claude'un temizleyip hizaladığı, oyunun kullandığı görseller. |
| `tools/check-content.js` | İçerikte biçim hatası var mı diye kontrol eder. |

## Claude Code ile nasıl başlarım?

1. Terminali aç, bu klasöre geç ve Claude Code'u başlat:
   ```
   cd ~/Documents/Bebeğimle_İngilizce
   claude
   ```
2. `PROMPT.md` içindeki **1. Başlangıç prompt'u** kutusunu kopyalayıp yapıştır.
3. Claude Code her aşamadan sonra duracak; telefonda deneyip "devam" yaz.
4. Sonraki günlerde yeni oturum açınca **2. Her yeni oturumun başında** prompt'unu kullan.

## Önemli notlar

- **İlerleme cihaza bağlıdır.** Kalpler ve bitirilen bölümler, oyunu açtığın tarayıcıda saklanır. Claude'daki link ile GitHub Pages'teki sürüm ayrı yerler sayılır. 6. aşamadaki yedek kodu bu sorunu çözecek.
- **Mikrofon:** Claude'daki link mikrofonu kullanamaz; oyun kendi adresinde yayınlanınca 4. aşamadaki konuşma kontrolü çalışabilir.
- **Ücretsiz:** Oyun hiçbir ücretli servis kullanmaz. GitHub Pages ücretsizdir.

## Motor dosyaları (Aşama 1'den sonra)

| Dosya / klasör | Ne işe yarar |
|---|---|
| `css/style.css` | Oyunun görünümü (renkler, düzen). |
| `js/app.js` | Oyunun işleyişi (ekranlar, kalpler, tekrar). |
| `js/pwa.js`, `sw.js` | İnternetsiz açılma. |
| `manifest.json`, `icons/` | Ana ekrana eklenince uygulama gibi görünmesi. |
| `YAYIN.md` | GitHub Pages'te yayınlama rehberi, adım adım. |
| `.gitignore` | GitHub'a yüklenmeyecek kişisel dosyaların listesi. |
