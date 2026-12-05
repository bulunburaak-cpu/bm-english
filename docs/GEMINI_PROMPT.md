# Gemini ile karakter üretme

Amaç: Oyunda ikinizin yüzünü taşıyan, aynı tarzda çizilmiş karakterler. Animasyon için her karakterin **aynı poz ve aynı çerçevede** farklı yüz ifadeleri lazım. Kareler arasında sadece yüz değişirse oyun onları art arda göstererek göz kırpma, konuşma ve sevinme hareketi yapabilir.

## Nasıl ilerleyeceksin?

1. Gemini'de **her kişi için ayrı bir sohbet** aç: biri Burak, biri Merve. Aynı sohbette kalmak, karakterin tutarlı kalmasını sağlar.
2. O kişinin yüzünün net göründüğü 1–3 fotoğrafı yükle ve **1. Adım** prompt'unu yapıştır.
3. Beğendiğin bir sonuç gelene kadar yeniden üret. Beğenince **2. Adım** prompt'larını sırayla aynı sohbette gönder.
4. **3. Adım** (ikiniz birlikte) için yeni bir sohbet aç, iki karakterin beğendiğin "neutral" görsellerini yükle.
5. Her görseli aşağıdaki isimle kaydet ve `assets/karakterler/ham/` klasörüne koy. Arka plan temizliğini ve hizalamayı Claude yapacak.

## 1. Adım: Karakterin ana görseli

Burak için `[NAME]` yerine **Burak**, `[OUTFIT]` yerine **a soft lilac knit sweater over a white t-shirt** yaz.
Merve için `[NAME]` yerine **Merve**, `[OUTFIT]` yerine **a soft rose-pink cardigan over a cream top** yaz.

```
Turn the person in the attached photo(s) into a 2D illustrated character for a cozy, romantic mobile language-learning game. The character's name is [NAME].

Likeness: keep the person clearly recognizable. Preserve face shape, hairstyle and hair colour, eyebrows, eye shape, nose, skin tone, and any glasses, beard or distinctive features exactly as in the photo.

Style: soft hand-drawn storybook illustration, clean confident outlines, gentle cel shading, warm and friendly, slightly cute proportions (head a little larger than realistic), but still adult and natural. Soft pastel colours with a pink-lavender mood.

Outfit: [OUTFIT].

Framing: square 1:1 image, waist-up portrait, body turned slightly (three-quarter view) but eyes looking at the viewer, centered, the character fills about 85% of the image height, top of the hair close to the top edge.

Expression: calm, friendly closed-mouth smile, eyes open.

Background: completely plain pure white (#FFFFFF). No shadow on the background, no floor, no frame, no text, no watermark, no other objects.
```

Kaydet: `burak_neutral.png` / `merve_neutral.png`

## 2. Adım: İfade seti

Her prompt'u aynı sohbette, ayrı ayrı gönder. Her birinin başında aynı tutarlılık cümlesi var; silme.

**Göz kırpma** → `..._blink.png`
```
Keep the exact same character, outfit, pose, framing, size, lighting and plain white background as the previous image. Change ONLY the face: both eyes gently closed (a natural blink), same soft smile.
```

**Konuşma** → `..._talk.png`
```
Keep the exact same character, outfit, pose, framing, size, lighting and plain white background as the previous image. Change ONLY the mouth: open in the middle of speaking a word, relaxed and natural, eyes open and friendly.
```

**Mutlu, sevinç** → `..._happy.png`
```
Keep the exact same character, outfit, framing, size, lighting and plain white background. Big joyful open smile, eyes happily squinting, cheeks slightly blushed. The body can lift slightly with excitement but must stay in the same position and size.
```

**Düşünüyor** → `..._think.png`
```
Keep the exact same character, outfit, framing, size, lighting and plain white background. Thinking expression: eyes looking up and to the side, one finger resting on the chin, lips slightly pursed in thought.
```

**Oops (yanlış cevap)** → `..._oops.png`
```
Keep the exact same character, outfit, framing, size, lighting and plain white background. A sweet, slightly embarrassed "oops" expression: eyebrows raised, small awkward smile, one hand lightly touching the back of the head. Not sad, still cute and positive.
```

**El sallama** → `..._wave.png`
```
Keep the exact same character, outfit, framing, size, lighting and plain white background. Friendly greeting: open smile, one hand raised and waving next to the face.
```

Toplam her kişi için 7 görsel: `neutral, blink, talk, happy, think, oops, wave`.

## 3. Adım: İkiniz birlikte (ana sayfa görseli)

Yeni sohbette iki karakterin `neutral` görsellerini yükle:

```
Using the two attached characters exactly as they are drawn (same faces, same outfits, same illustration style), create one wide illustration of them together as a couple on a trip to London. They stand side by side, holding hands, smiling warmly at each other. Soft pink and lavender dusk sky, gentle silhouettes of a London skyline with a clock tower and a big observation wheel in the background, a few tiny floating hearts. Cozy, romantic, storybook mood. Wide 16:9 image. No text, no watermark.
```

Kaydet: `cift_londra.png`

## 4. Adım: Uygulama ikonu

Aynı sohbette:

```
Create a square app icon using the same two characters: only their heads and shoulders, cheek to cheek, smiling, inside a soft pink rounded square background with a small white heart. Simple and readable at small sizes, no text.
```

Kaydet: `ikon.png`

## Kontrol listesi

- [ ] Her ifadede yüz, saç ve kıyafet aynı. Değişmişse o ifadeyi yeniden üret.
- [ ] Karakter her görselde aynı boyutta ve aynı yerde. Çok kaymışsa yeniden üret (küçük kaymaları Claude düzeltir).
- [ ] Arka plan düz beyaz, gölge yok.
- [ ] Dosya isimleri: `burak_neutral.png … burak_wave.png`, `merve_neutral.png … merve_wave.png`, `cift_londra.png`, `ikon.png`
- [ ] Hepsi `assets/karakterler/ham/` klasöründe.
