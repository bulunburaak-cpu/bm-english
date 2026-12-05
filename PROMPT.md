# Claude Code için prompt'lar

## 1. Başlangıç prompt'u (ilk mesaj olarak yapıştır)

```
Merhaba! Bu klasördeki oyun, eşim Merve ile birlikte oynadığımız bir İngilizce öğrenme oyunu.
Önce CLAUDE.md, sonra docs/YOL_HARITASI.md, docs/ICERIK_GUNLUGU.md, index.html ve content.js
dosyalarını oku ve node tools/check-content.js komutunu çalıştır. Bana oyunu ve planı
5 cümleyle özetle.

Sonra aşağıdaki aşamaları sırayla uygula. Her aşamadan sonra DUR: ne değiştiğini sade
Türkçeyle anlat, telefonda neyi denememi gerektiğini söyle ve "devam" dememi bekle.
content.js, docs/ ve assets/karakterler/ içeriğine dokunma; içerikle ilgili bir ihtiyacın
olursa docs/ICERIK_GUNLUGU.md'deki "Motordan istekler" bölümüne yaz.

AŞAMA 1: Temel ve yayın
- Motoru düzenli dosyalara ayır (js/, css/), ama kütüphane ve build adımı kullanma.
- Oyunu PWA yap: manifest, pembe kalp temalı ikon (assets/karakterler/ikon.png varsa onu
  kullan, yoksa geçici bir ikon üret), internetsiz açılma için service worker.
- Ücretsiz GitHub Pages'te yayınlamam için beni adım adım yönlendir. Kod bilmiyorum;
  her tıklamayı tek tek yaz.
- Sonunda iPhone'da "Ana Ekrana Ekle" ile uygulama gibi açılmalı.

AŞAMA 2: Karakterler ve animasyon
- CLAUDE.md'deki "Karakter görselleri" bölümüne göre animasyon sistemini kur.
- Görseller henüz yoksa sistemi harfli avatarlarla çalışır hâlde kur; görseller
  assets/karakterler/ klasörüne gelince kendiliğinden kullanılsın.
- Ana sayfada cift_londra.png varsa onu kullan.
- Ses efektleri: doğru cevapta yumuşak bir zil, yanlışta hafif bir "tık". Web Audio
  API ile kodla üret. Sesi kapatma düğmesi olsun.
- prefers-reduced-motion açıksa animasyonlar kapansın.

AŞAMA 3: Hata düzeltme sistemi (en önemlisi)
- Temel v2 desteği, yanlış seçenek açıklamaları ve basit bir hata defteri zaten var
  (docs/ICERIK_GUNLUGU.md'deki son kayda bak). Bunları koruyarak geliştir.
- "kabul" seçeneklerinde yarım kalp ver.
- Oyunun başında "Kim oynuyor?" seçimi (Burak / Merve / İkimiz). Hataları kişiye göre kaydet.
- Hata defteri ekranı: kişi bazında en sık hata etiketleri, yanlış yapılan cümleler ve
  doğruları. Etiket adları docs/HATA_KATALOGU.md'deki Türkçe karşılıklarıyla görünsün.
- Yanlış yapılan sahne cümleleri de aralıklı tekrara girsin.
- Aynı etiketten 3 hata olunca ilgili gramer dersini öner.
- "Hata raporunu kopyala" düğmesi: son hataları düz metin olarak panoya kopyalasın.
- Mevcut localStorage verisini koruyarak yeni şemaya taşı.

AŞAMA 4: Konuşma
- Kartlarda ve sahnelerde "Söyle 🎤" düğmesi: tarayıcının ücretsiz konuşma tanıması
  (Web Speech API) söyleneni hedef cümleyle ve alt seçenekleriyle karşılaştırsın
  (büyük/küçük harf ve noktalama önemsiz, küçük farklara tolerans olsun). Doğru kelimeler
  yeşil, eksik ya da yanlışlar pembe görünsün.
- "Kendini dinle": MediaRecorder ile sesini kaydet, sonra doğru telaffuz ve kendi sesin
  art arda çalınsın.
- Destek yoksa ya da mikrofon izni verilmezse "Sesli söyledik" düğmesiyle devam etsin;
  oyun asla takılmasın.

AŞAMA 5: Cümle kurma ve rol kartı
- Sahneden sonra "Cümleyi kur" adımı: doğru cümleler karışık kelime kartlarına bölünsün,
  dokunarak sıraya konsun. Merve için kısa, Burak için uzun ve tuzaklı cümleler.
- "Rol kartı" modu: telefon el değiştirirken sadece sırası gelenin ipucu görünsün.

AŞAMA 6: İlerleme ve yedek
- "İlerlememiz" ekranı: öğrenilen kelime sayısı, gün serisi, bölüm yıldızları, kişi bazında
  doğru/yanlış sayıları.
- Yedek kodu: ilerlemeyi metin koduna çevir, başka cihazda yapıştırıp geri yükle.
```

## 2. Her yeni oturumun başında

```
CLAUDE.md'yi ve docs/ICERIK_GUNLUGU.md'yi oku. Son oturumdan beri içerikte değişen bir şey
var mı, motor hepsini destekliyor mu kontrol et. node tools/check-content.js çalıştır.
Sonra kaldığımız aşamadan devam et.
```

## 3. Bir şey bozulursa

```
Oyunda şu sorun var: <ne olduğunu yaz, mümkünse ekran görüntüsü ekle>.
Önce sebebini bul ve bana sade Türkçeyle anlat, sonra düzelt.
İlerleme verisini (localStorage) silme.
```
