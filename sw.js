/* ============================================================================
   ALFAMTS - SERVICE WORKER 100% OFFLINE (sw.js — alfamts-offline-v19)
   Network-Only para Supabase/Google OAuth • Cache-First para .ogg/.webp
   ============================================================================ */
const CACHE_NAME = 'alfamts-offline-v19';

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
    return /\.(ogg|webp|png|jpg|jpeg|ttf|woff2)(\?.*)?$/i.test(urlStr);
}

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then(async (cache) => {
            for (const assetUrl of CORE_ASSETS) {
                try {
                    await cache.add(assetUrl);
                } catch (e) {}
            }
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    const reqUrl = event.request.url;

    // 1. Network-Only estrito para autenticação e APIs de nuvem (Supabase / Google OAuth / Sheets)
    if (isNetworkOnlyEndpoint(reqUrl)) {
        event.respondWith(fetch(event.request));
        return;
    }

    // 2. Cache-First estrito para áudios .ogg, imagens .webp e fontes
    if (isMediaAsset(reqUrl)) {
        event.respondWith(
            caches.match(event.request, { ignoreSearch: true }).then((cached) => {
                if (cached) return cached;
                return fetch(event.request).then((netRes) => {
                    if (netRes && netRes.status === 200) {
                        const clone = netRes.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                    }
                    return netRes;
                }).catch(() => new Response('', { status: 404, statusText: 'Offline Media' }));
            })
        );
        return;
    }

    // 3. Cache-First + Stale-While-Revalidate para App Shell e demais assets
    event.respondWith(
        caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
            if (cachedResponse) {
                fetch(event.request).then((networkResponse) => {
                    if (networkResponse && networkResponse.status === 200) {
                        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse.clone()));
                    }
                }).catch(() => {});
                return cachedResponse;
            }

            return fetch(event.request).then((networkResponse) => {
                if (!networkResponse || networkResponse.status !== 200) return networkResponse;
                const responseClone = networkResponse.clone();
                caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
                return networkResponse;
            }).catch(() => {
                if (event.request.mode === 'navigate') {
                    return caches.match('./index.html');
                }
                return new Response('', { status: 404, statusText: 'Offline' });
            });
        })
    );
});
