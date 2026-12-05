# Oyunu internette yayınlama (ücretsiz, GitHub Pages)

Bu işi bir kez yaparsın. Sonraki güncellemeler tek tıklık (en alttaki "Güncelleme" bölümü).

**Bilmen gereken iki şey:**
- Ücretsiz GitHub Pages için depo (repository, yani projenin GitHub'daki klasörü) **herkese açık** olmalı. Oyun dosyaları ve `docs/` görünür olur. Kişisel fotoğrafların (`IMG_….jpg`, `assets/fotograflar/`), zip dosyası ve `veri/` klasörü **yüklenmez**; bunu `.gitignore` dosyası engelliyor.
- Oyuna eklediğiniz avatar fotoğrafları sadece telefonda saklanır, internete gitmez.

---

## 1. GitHub hesabı (yoksa)

1. Tarayıcıda **github.com** adresine git.
2. Sağ üstte **Sign up**'a tıkla, e-posta, şifre ve kullanıcı adı gir. Kullanıcı adı oyunun adresinde görünecek (ör. `burakb` → `burakb.github.io`).
3. E-postana gelen kodu girip hesabı onayla.

## 2. GitHub Desktop'ı kur

GitHub Desktop, dosyaları GitHub'a tıklayarak göndermeni sağlayan ücretsiz bir uygulama. Komut yazman gerekmez.

1. **desktop.github.com** adresine git, **Download for macOS**'a tıkla.
2. İnen dosyayı aç, çıkan **GitHub Desktop** uygulamasını **Uygulamalar** (Applications) klasörüne sürükle ve aç.
3. **Sign in to GitHub.com**'a tıkla. Tarayıcı açılır, **Authorize desktop**'a tıkla, sonra GitHub Desktop'a geri dön.
4. "Configure Git" ekranında adın yazılı olmalı. **E-posta** kısmında listeden `…@users.noreply.github.com` ile biten adresi seç (gerçek e-postan herkese açık görünmesin diye). **Finish**'e tıkla.

## 3. Proje klasörünü GitHub Desktop'a ekle

1. GitHub Desktop'ta üst menüden **File → Add Local Repository…** seç.
2. **Choose…**'a tıkla, **Belgeler (Documents) → Bebeğimle_İngilizce** klasörünü seç, **Add Repository**'ye tıkla.
3. Sol tarafta dosya listesi görünür. Sol altta **Summary** kutusuna `Aşama 1: PWA ve yayın` yaz.
4. Altındaki mavi **Commit to main** düğmesine tıkla. (Commit = o anki hâlin kaydedilmesi; istersen sonra geri dönebilirsin.)

## 4. GitHub'a gönder

1. Üstte **Publish repository** düğmesine tıkla.
2. **Name** kutusundaki adı sil, `bm-english` yaz.
3. **Keep this code private** kutusundaki işareti **kaldır** (ücretsiz yayın için gerekli).
4. **Publish Repository**'ye tıkla. Bir iki dakika sürebilir.

## 5. GitHub Pages'i aç

1. GitHub Desktop'ta üst menüden **Repository → View on GitHub** seç. Tarayıcıda projenin sayfası açılır.
2. Sayfanın üstündeki sekmelerden en sağdaki **⚙️ Settings**'e tıkla.
3. Sol menüde aşağı in, **Pages**'e tıkla.
4. **Source** altında **Deploy from a branch** seçili olsun.
5. **Branch** altında **None** yazan düğmeye tıkla, **main**'i seç. Yanındaki klasör **/ (root)** kalsın. **Save**'e tıkla.
6. 1–2 dakika bekle, sayfayı yenile. Üstte **"Your site is live at https://KULLANICI-ADIN.github.io/bm-english/"** yazısı çıkar. Bu, oyununun adresi.

## 6. iPhone'da ana ekrana ekle

1. iPhone'da **Safari**'yi aç (Chrome değil), oyunun adresini yaz: `https://KULLANICI-ADIN.github.io/bm-english/`
2. Oyun açılınca alttaki **Paylaş** düğmesine dokun (yukarı ok çıkan kare).
3. Listeyi aşağı kaydır, **Ana Ekrana Ekle**'ye dokun.
4. Ad olarak **B&M English** görünür. Sağ üstte **Ekle**'ye dokun.
5. Ana ekrandaki pembe kalpli ikona dokun. Oyun adres çubuğu olmadan, uygulama gibi açılır.
6. İnternet açıkken bir kez açman yeterli; sonra uçak modunda da açılır.

**Önemli:** iPhone, ana ekrandaki uygulamanın kalplerini ve ilerlemesini Safari'den ayrı saklar. Oyunu hep **ana ekrandaki ikondan** oynayın. Merve'nin telefonuna da aynı şekilde ekleyebilirsin; ilerleme her telefonda ayrıdır (6. aşamadaki yedek kodu bunu taşıyacak).

---

## Güncelleme (her aşamadan sonra)

1. GitHub Desktop'ı aç. Solda değişen dosyalar görünür.
2. **Summary** kutusuna kısa bir not yaz (ör. `Aşama 2`), **Commit to main**'e tıkla.
3. Üstteki **Push origin** düğmesine tıkla.
4. 1–2 dakika bekle. Telefonda oyunu kapat (uygulama değiştiriciden yukarı kaydır) ve yeniden aç. Yeni hâl gelmediyse bir kez daha kapatıp aç.
