/* Burak & Merve English: service worker (internetsiz açılma).
   Kendi dosyalarımız: önce internetten taze hâli denenir (içerik sık güncelleniyor),
   3 saniyede gelmezse ya da internet yoksa kayıtlı kopya kullanılır.
   Google yazı tipleri: bir kez inince kayıtlı kopyadan gelir.
   Yeni sürüm yayınlarken VERSION'ı artırmak yeterli. */
const VERSION = 'bm-eng-sw-10';
const SHELL = [
  './',
  'index.html',
  'content.js',
  'content-v2.js',
  'css/style.css',
  'js/chars.js',
  'js/sound.js',
  'js/speak.js',
  'js/app.js',
  'js/pwa.js',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  // Karakterler: henüz olmayanlar sessizce atlanır
  'assets/karakterler/burak_neutral.png',
  'assets/karakterler/burak_blink.png',
  'assets/karakterler/burak_talk.png',
  'assets/karakterler/burak_happy.png',
  'assets/karakterler/burak_think.png',
  'assets/karakterler/burak_oops.png',
  'assets/karakterler/burak_wave.png',
  'assets/karakterler/merve_neutral.png',
  'assets/karakterler/merve_blink.png',
  'assets/karakterler/merve_talk.png',
  'assets/karakterler/merve_happy.png',
  'assets/karakterler/merve_think.png',
  'assets/karakterler/merve_oops.png',
  'assets/karakterler/merve_wave.png',
  'assets/karakterler/cift_londra.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => Promise.all(SHELL.map(u => c.add(new Request(u, {cache: 'reload'})).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)); }

async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  // no-cache: tarayıcının 10 dakikalık kendi önbelleğini atla, sunucuya "değişti mi?" diye sor
  const net = fetch(req, {cache: 'no-cache'}).then(res => {
    if (res && res.ok) cache.put(req, res.clone());
    else if (res && res.status === 404) cache.delete(req, {ignoreSearch: true}); // silinen dosya kayıtta kalmasın
    return res;
  });
  try {
    return await Promise.race([net, timeout(3000)]);
  } catch (err) {
    const hit = await cache.match(req, {ignoreSearch: true}) ||
      (req.mode === 'navigate' ? await cache.match('index.html') : null);
    if (hit) return hit;
    return net; // kayıt yoksa ağı beklemeye devam et
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    e.respondWith(networkFirst(req));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(cacheFirst(req));
  }
});
