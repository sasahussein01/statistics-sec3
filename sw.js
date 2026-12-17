const CACHE = 'ihsa3-v5';
const ASSETS = ['./', './index.html', './styles.css', './app.js', './figures.js', './manifest.webmanifest', './data/curriculum-1.json', './data/curriculum-2.json', './data/curriculum-3.json',
  './fonts/IBMPlexSansArabic-400-arabic.woff2', './fonts/IBMPlexSansArabic-400-latin.woff2',
  './fonts/IBMPlexSansArabic-500-arabic.woff2', './fonts/IBMPlexSansArabic-500-latin.woff2',
  './fonts/IBMPlexSansArabic-600-arabic.woff2', './fonts/IBMPlexSansArabic-600-latin.woff2',
  './fonts/IBMPlexSansArabic-700-arabic.woff2', './fonts/IBMPlexSansArabic-700-latin.woff2',
  './fonts/NotoKufiArabic-700-arabic.woff2', './fonts/NotoKufiArabic-700-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* شبكة أولًا: أحدث نسخة دايمًا لو النت شغال، والكاش للعمل بدون نت */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) caches.open(CACHE).then(c => c.put(e.request, res.clone()));
    return res;
  }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html'))));
});
