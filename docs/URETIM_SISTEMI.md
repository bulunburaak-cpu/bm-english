# İçerik üretim sistemi

Sohbet tarafındaki Claude yeni içeriği bu kurallarla, `URETIM_KUYRUGU.md` sırasıyla üretir. Her turun sonunda kontrol, test ve günlük adımları zorunludur.

## Üç mod ve seviyeleri

| Mod | `who` | Kimin sırası | Seviye | Cümle boyu | Odak |
|---|---|---|---|---|---|
| **Merve** | `"Merve"` | hep `"m"` | A1–A2 | 3–9 kelime | Konuşabilmek: kısa, hemen kullanılır kalıplar; günlük hayat ve iç mimarlık |
| **Burak** | `"Burak"` | hep `"b"` | B1–B2 | 8–20 kelime | Gramer (zamanlar, edatlar, article, soru yapısı) ve iş İngilizcesi |
| **İkimiz** | `"ikiniz"` | m ve b sırayla | Merve turları A1–A2, Burak turları B1–B2 | kişiye göre | Aynı sahnede iki seviye; romantik, sıcak gezi hikâyesi |

**Seviye kuralları:**
- Kelime kartındaki `lvl` alanı gerçek seviyeyi yazar (A1, A2, B1, B2). Merve bölümlerinde B1'i geçen kelime en fazla 1 tane olur ve notta açıklanır.
- Merve'nin turlarında: geniş zaman, am/is/are, can/could, I'd like, was/were/-ed. Present Perfect, edilgen ve if cümleleri yok.
- Burak'ın turlarında her turda bir gramer tuzağı olur. Tuzak türleri `HATA_KATALOGU.md`'den seçilir ve bölüm boyunca çeşitlendirilir.
- Kelimeler, oyuncunun hayatında gerçekten kullanacağı sıklıkta seçilir. Nadir ya da süs kelime seçilmez.

## Bir bölümün yapısı (hedef: "detaylı" sürüm)

- **8 kelime:** görsel, kelime, Türkçe, örnek, örneğin Türkçesi, not (yanlış arkadaş, İngiliz/Amerikan farkı, kalıp), okunuş, seviye
- **8–10 sahne turu.** En az 1 tur bir aksilik ya da sürpriz olmalı (bir şey bitmiş, yanlış anlaşılma, gecikme). En az 1 tur "anlamadım, tekrar eder misiniz" becerisi çalıştırmalı.
- **Her turda 3–4 seçenek:**
  - En iyi cevap: `ok:true`, `tr`, `why`
  - Bazı turlarda ikinci bir doğru ya da `ok:"kabul"`
  - Gerçek Türk hatası olan 2 yanlış: her biri `fb` (neden yanlış), `fix` (doğrusu) ve `tag` alanlarıyla
- **`alt`:** konuşma kontrolünde kabul edilecek söyleyişler. Merve turlarında en az 1 tane.
- **`duo`:** evde birlikte yapılacak, ekrana bakmadan konuşma görevi
- Kısa bir `intro` (gerekirse). Kişisel bilgi uydurma; Burak'ın işle ilgili cümleleri "örnek" diye işaretlenir.

## Gramer dersi yapısı

- 3 kural kartı: başlık, açıklama, örnek, ipucu
- 1 Türk tuzağı
- 7–8 soru; her yanlış seçenekte `fb` ve `tag`
- Merve dersleri `who:"m"` ve `C.MGR` içinde; Burak dersleri `C.CAREER` içinde.
- Yeni bir ders eklenince ilgili hata türleri `C.TAGS` (Burak) ya da `C.TAGSM` (Merve) içinde o derse bağlanır.

## Kişiselleştirme

- `veri/hata-raporu*.txt` dosyaları (oyundaki "Hata raporunu kopyala" çıktısı) okunur.
- En sık 3 hata türü için o kişiye özel bir "Sizin tuzaklarınız" bölümü yazılır. Bölümde bu raporlardaki gerçek yanlış cümleler kullanılır.

## Çalışma adımları (her tur)

1. `URETIM_KUYRUGU.md`'den sıradaki 4–6 bölümü al.
2. `tools/icerik/sablon.js`'i kopyalayıp `tools/icerik/turN.js` olarak doldur. Sadece ekleme yap; mevcut `npc` ve `s` cümlelerini değiştirme.
3. Çalıştır: `node tools/icerik/turN.js content-v2.js content-v2.js`
4. Kontrol: `node tools/check-content.js` → 0 hata.
5. Test: referans motorda (`docs/referans-motor-v2.html`) telefon boyutunda uçtan uca oynat (Claude'un bulut test scripti).
6. `ICERIK_GUNLUGU.md`'ye yaz, kuyrukta durumu ✅ yap, Claude'daki oyun linkini güncelle.

Yeni bir rota (ör. `C.LIFE`, `C.WORK`) açılırsa `tools/icerik/writer.js`'e eklenir, `check-content.js` güncellenir ve motor için günlükteki "Claude Code için bekleyen iş" bölümüne not düşülür.
