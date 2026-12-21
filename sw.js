/* ============================================================================
   ALFAMTS - SERVICE WORKER 100% OFFLINE (sw.js — alfamts-offline-v22)
   Network-Only para Supabase/Google OAuth • Cache-First para .ogg/.webp/.mp3
   v4.4.0: BGs, nav-*.webp, atributos/ e espaco/ entram no pacote offline.
============================================================================ */
const CACHE_NAME = 'alfamts-offline-v22';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './animations.css',
  './database.js',
  './animations.js',
  './avatar/avatar-studio.css',
  './avatar/avatar-parts.js',
  './avatar/avatar-studio.js',
  './auth.js',
  './sync.js',
  './app.js',
  './manifest.json',
  './assets/fontes/MamaeQueNosFaz.ttf',
  './assets/manuais/index.json',
  './assets/img/palavras/catalog.json',
  './arcade/manifest.json',
  './arcade/baloes/index.html',
  './arcade/superchef/index.html',
  './arcade/superchef/style.css',
  './arcade/superchef/game.js',
  './arcade/cosmojump/index.html',
  './arcade/cosmojump/style.css',
  './arcade/cosmojump/game.js',
  './arcade/guardiao/index.html',
  './arcade/guardiao/style.css',
  './arcade/guardiao/game.js',
  './arcade/cidadepixel/index.html',
  './arcade/cidadepixel/style.css',
  './arcade/cidadepixel/city-items.js',
  './arcade/cidadepixel/game.js',
  './arcade/vanguarda-da-ponte/index.html',
  './arcade/vanguarda-da-ponte/style.css',
  './arcade/vanguarda-da-ponte/game.js',
  './arcade/engenhoca/index.html',
  './arcade/engenhoca/style.css',
  './arcade/engenhoca/libs/matter.min.js',
  './arcade/engenhoca/database.js',
  './arcade/engenhoca/game.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js'
];
function isNetworkOnlyEndpoint(urlStr) {
  return /supabase\.co|googleapis\.com|accounts\.google\.com|oauth2/i.test(urlStr);
}
function isMediaAsset(urlStr) {
  return /\.(ogg|webp|png|jpg|jpeg|ttf|woff2|mp3)(\?.*)?$/i.test(urlStr);
}
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)));
    })
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const urlStr = req.url;
  if (isNetworkOnlyEndpoint(urlStr)) {
    event.respondWith(fetch(req));
    return;
  }
  if (isMediaAsset(urlStr)) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(async (cached) => {
        if (cached) return cached;
        const res = await fetch(req);
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
    );
    return;
  }
  event.respondWith(
    fetch(req)
      .then(async (res) => {
        if (res && res.status === 200 && (req.mode === 'navigate' || /\.(html|css|js|json)(\?.*)?$/i.test(urlStr))) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const fallback = await caches.match('./index.html');
          if (fallback) return fallback;
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      })
  );
});
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'CACHE_URLS' && Array.isArray(data.urls)) {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        let done = 0;
        const total = data.urls.length;
        const report = async (phase) => {
          const clients = await self.clients.matchAll({ includeUncontrolled: true });
          clients.forEach((client) => client.postMessage({
            type: 'CACHE_PROGRESS',
            phase,
            done,
            total,
            cacheName: CACHE_NAME
          }));
        };
        await report('start');
        for (const url of data.urls) {
          try {
            const existing = await cache.match(url, { ignoreSearch: true });
            if (!existing) {
              const res = await fetch(url, { cache: 'reload' });
              if (res && (res.status === 200 || res.type === 'opaque')) await cache.put(url, res.clone());
            }
          } catch (e) {}
          done++;
          if (done % 5 === 0 || done === total) await report('progress');
        }
        await report('done');
      })()
    );
  }
});
