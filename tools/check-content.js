// İçerik doğrulama (şema v2): node tools/check-content.js
// content.js'te her değişiklikten sonra çalıştır. Hata varsa çıkış kodu 1 olur.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { window: {} };
vm.createContext(ctx);
// Motor v2'ye geçene kadar yeni içerik content-v2.js'te durur; varsa o kontrol edilir
const file = fs.existsSync(path.join(root, 'content-v2.js')) ? 'content-v2.js' : 'content.js';
console.log('Kontrol edilen dosya: ' + file);
vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx);
const C = ctx.window.C;

// Geçerli hata etiketleri docs/HATA_KATALOGU.md tablosundan okunur
const TAGS = new Set();
try {
  const md = fs.readFileSync(path.join(root, 'docs', 'HATA_KATALOGU.md'), 'utf8');
  for (const m of md.matchAll(/^\| `([a-z-]+)` \|/gm)) TAGS.add(m[1]);
} catch (e) { /* katalog yoksa etiket kontrolü atlanır */ }

let errors = 0, warnings = 0;
const err = (m) => { console.log('HATA:  ' + m); errors++; };
const warn = (m) => { console.log('UYARI: ' + m); warnings++; };

if (!C) { err('window.C bulunamadı'); process.exit(1); }
if (C.SCHEMA !== 2) warn('SCHEMA: 2 bekleniyordu');
for (const key of ['TRIP', 'CAREER', 'SOON', 'SOONJ', 'DATES', 'LV', 'GR']) if (!C[key]) err(`${key} eksik`);

[...C.TRIP, ...C.CAREER].forEach((id) => { if (!C.LV[id] && !C.GR[id]) err(`Rotadaki "${id}" için içerik yok`); });
for (const id in C.LV) if (!C.TRIP.includes(id) && !C.CAREER.includes(id) && !(C.MGR || []).includes(id)) warn(`"${id}" hiçbir rotada değil`);
for (const id in C.GR) if (!C.CAREER.includes(id) && !(C.MGR || []).includes(id)) warn(`"${id}" hiçbir gramer rotasında değil`);
(C.MGR || []).forEach((id) => { if (C.LV[id]) { if (C.LV[id].who !== 'Merve') warn(`${id}: Merve'nin yolundaki bölümde who:"Merve" olmalı`); } else if (!C.GR[id]) err(`MGR'deki "${id}" için içerik yok`); else if (C.GR[id].who !== 'm') warn(`${id}: Merve'nin dersinde who:"m" olmalı`); });
for (const k in (C.TAGSM || {})) if (!C.GR[C.TAGSM[k]]) err(`TAGSM: "${k}" için "${C.TAGSM[k]}" dersi yok`);

const checkTag = (where, tag) => {
  if (!tag) err(`${where}: yanlış seçeneğin etiketi (tag) yok`);
  else if (TAGS.size && !TAGS.has(tag)) err(`${where}: "${tag}" etiketi HATA_KATALOGU.md'de yok`);
};

const checkOpts = (where, opts, needFix) => {
  if (!Array.isArray(opts) || opts.length < 3) { err(`${where}: en az 3 seçenek olmalı`); return; }
  const best = opts.filter((o) => o.ok === true);
  if (!best.length) err(`${where}: ok:true olan seçenek yok`);
  if (opts.filter((o) => !o.ok).length < 2) warn(`${where}: en az 2 yanlış seçenek önerilir`);
  if (new Set(opts.map((o) => o.t)).size !== opts.length) err(`${where}: aynı seçenek iki kez yazılmış`);
  opts.forEach((o, j) => {
    if (!o.t) err(`${where} seçenek ${j}: metin (t) boş`);
    if (o.ok === true && !o.why) err(`${where} seçenek ${j}: doğru cevabın açıklaması (why) yok`);
    if (o.ok === 'kabul' && !o.fb) err(`${where} seçenek ${j}: "kabul" seçeneğinin açıklaması (fb) yok`);
    if (!o.ok) {
      if (!o.fb) err(`${where} seçenek ${j}: yanlışın açıklaması (fb) yok`);
      if (needFix && !o.fix) err(`${where} seçenek ${j}: düzeltilmiş hâli (fix) yok`);
      checkTag(`${where} seçenek ${j}`, o.tag);
    }
  });
};

const seenWords = {};
let words = 0, turns = 0, gq = 0;

for (const id in C.LV) {
  const l = C.LV[id];
  for (const f of ['t', 'en', 'e', 'who', 'npc', 'words', 'scene', 'duo']) if (l[f] == null) err(`${id}: "${f}" alanı eksik`);
  if (l.words.length !== 8) warn(`${id}: ${l.words.length} kelime var (önerilen 8)`);
  l.words.forEach((w, i) => {
    for (const f of ['e', 'w', 'tr', 'ex']) if (!w[f]) err(`${id} kelime ${i}: "${f}" boş`);
    if (!w.exTr) warn(`${id} kelime ${i} (${w.w}): örnek cümlenin Türkçesi yok`);
    const k = (w.w || '').toLowerCase();
    if (seenWords[k]) warn(`"${w.w}" iki yerde var: ${seenWords[k]} ve ${id}`);
    seenWords[k] = id;
    words++;
  });
  if (l.script != null) {
    if (!Array.isArray(l.script) || l.script.length < 4) err(`${id}: script en az 4 satır olmalı`);
    else l.script.forEach((x, j) => {
      if (!['m', 'b'].includes(x.who) || !x.en || !x.tr) err(`${id} script ${j + 1}: {who, en, tr} eksik`);
      if (j > 0 && x.who === l.script[j - 1].who) warn(`${id} script ${j + 1}: aynı kişi art arda konuşuyor`);
    });
  }
  l.scene.forEach((s, i) => {
    const where = `${id} tur ${i + 1}`;
    if (!s.npc || !s.npcTr) err(`${where}: karşı tarafın cümlesi ya da Türkçesi yok`);
    if (!['m', 'b'].includes(s.who)) err(`${where}: who "m" ya da "b" olmalı`);
    if (l.who === 'Burak' && s.who !== 'b') err(`${where}: Burak'ın bölümünde sıra hep "b" olmalı`);
    if (s.by != null) {
      if (!['m', 'b'].includes(s.by)) err(`${where}: by "m" ya da "b" olmalı`);
      else if (s.by === s.who) err(`${where}: by ile who aynı kişi olamaz (kişi kendine soru sormaz)`);
      if (l.who !== 'ikiniz') warn(`${where}: by sadece ortak sahnelerde anlamlı`);
    }
    checkOpts(where, s.opts, true);
    const best = (s.opts || []).find((o) => o.ok === true);
    if (best && !best.tr) err(`${where}: doğru cevabın Türkçesi (tr) yok`);
    turns++;
  });
}

for (const id in C.GR) {
  const g = C.GR[id];
  for (const f of ['t', 'sub', 'e', 'rules', 'trap', 'q']) if (g[f] == null) err(`${id}: "${f}" alanı eksik`);
  g.rules.forEach((r, i) => { if (r.length !== 4) err(`${id} kural ${i}: 4 alan olmalı`); });
  g.q.forEach((q, i) => { if (!q.s || !q.s.includes('___')) err(`${id} soru ${i + 1}: cümlede ___ boşluğu yok`); checkOpts(`${id} soru ${i + 1}`, q.opts, false); gq++; });
}

console.log(`\nBölüm: ${Object.keys(C.LV).length} · Kelime: ${words} · Sahne turu: ${turns} · Gramer dersi: ${Object.keys(C.GR).length} · Gramer sorusu: ${gq}`);
console.log(`${errors} hata, ${warnings} uyarı`);
process.exit(errors ? 1 : 0);
