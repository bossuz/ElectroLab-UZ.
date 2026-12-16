// Oflayn ishlash: ilova fayllari keshda, Kahoot (Supabase) so'rovlari keshlanmaydi.
const CACHE_NAME = 'electrolab-uz-v2';
const ASSETS = ['./', './index.html', './manifest.json', './config.js', './tailwind.css', './icon.svg',
  './vendor/fa/css/all.min.css', './vendor/fa/webfonts/fa-solid-900.woff2', './vendor/fa/webfonts/fa-regular-400.woff2',
  './vendor/fa/webfonts/fa-brands-400.woff2', './vendor/fonts.css'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => Promise.allSettled(ASSETS.map(a => c.add(a)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // tarmoq (Kahoot) — to'g'ridan-to'g'ri
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
