/* KoreaPal v8.3.1 — service worker (network-first, offline fallback) · 5 languages */
const CACHE = 'koreapal-v8.3.1';
const ASSETS = [
  './', './index.html', './styles.css?v=8.3.1', './app.js?v=8.3.1',
  './data/i18n.js', './data/cards.js', './data/cards.json', './data/qa-seed.js', './data/genui.js', './data/v7.js',
  './manifest.webmanifest',
  './fonts/inter-500.woff', './fonts/inter-600.woff', './fonts/inter-700.woff',
  './fonts/inter-tight-600.woff', './fonts/inter-tight-700.woff', './fonts/inter-tight-800.woff',
  './fonts/noto-sans-thai.woff2',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // FX API etc. -> network only
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
