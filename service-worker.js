const CACHE_VERSION = 'maestros-secret-shell-v35';
const CORE_ASSETS = [
  './', './index.html', './maestros-secret.html', './manifest.webmanifest',
  './js/game-core.js?rev=v25', './js/expedition-core.js?rev=v25', './js/era-content.js?rev=v25', './js/guidance-client.js?rev=v32', './js/browser-storage.js?rev=v14', './js/runtime-config.js?rev=v14',
  './js/save-recovery.js?rev=v25', './js/pwa-lifecycle.js?rev=v35', './js/era-packs.js?rev=v25',
  './js/codex-history.js?rev=v28', './js/codex-audio.js?rev=v31',
  './assets/audio/maestro.mp3?rev=v31',
  './assets/audio/codex/act-one.mp3?rev=v30', './assets/audio/codex/act-two.mp3?rev=v30', './assets/audio/codex/babylon.mp3?rev=v30',
  './assets/audio/codex/egypt.mp3?rev=v30', './assets/audio/codex/athens.mp3?rev=v30', './assets/audio/codex/rome.mp3?rev=v30',
  './assets/fonts/fonts.css', './assets/fonts/cinzel-500.ttf', './assets/fonts/cinzel-600.ttf',
  './assets/fonts/cinzel-700.ttf', './assets/fonts/eb-garamond-400.ttf', './assets/fonts/eb-garamond-500.ttf',
  './assets/fonts/eb-garamond-italic-400.ttf', './assets/icons/app-192.png', './assets/icons/app-512.png',
  './assets/landing/florence-workshop.webp',
  './assets/dialogue/baker-piazza.webp', './assets/dialogue/baker-piazza-compact.webp',
  './assets/dialogue/brother-matteo-scriptorium.webp', './assets/dialogue/brother-matteo-scriptorium-compact.webp',
  './assets/dialogue/maestro-secret-study.webp', './assets/dialogue/maestro-secret-study-compact.webp'
];

const cacheName = () => CACHE_VERSION;
const offlineGame = () => new URL('./maestros-secret.html', self.registration.scope).toString();
const babylonArtPath = () => new URL('./assets/eras/babylon/', self.registration.scope).pathname;
let restartClientId = null;

self.addEventListener('install', event => {
  const requests = CORE_ASSETS.map(asset => asset === './' || asset.endsWith('.html')
    ? new Request(new URL(asset, self.registration.scope), { cache: 'reload' })
    : asset);
  event.waitUntil(caches.open(cacheName()).then(cache => cache.addAll(requests)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    if (!restartClientId) return;
    const client = await self.clients.get(restartClientId);
    client?.postMessage({ type: 'UPDATE_READY' });
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type !== 'SKIP_WAITING') return;
  restartClientId = event.source?.id ?? null;
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.includes('/workers/') || /(?:model|ai)(?:[/-]|$)/i.test(url.pathname)) return;
  if (url.pathname.startsWith(new URL('./assets/cinematics/', self.registration.scope).pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.open(cacheName())
      .then(cache => cache.match(request,{ignoreSearch:true}).then(cached => cached || cache.match(offlineGame())))));
    return;
  }
  if (url.pathname.startsWith(babylonArtPath())) {
    event.respondWith(caches.open(cacheName()).then(async cache => {
      const cached = await cache.match(request) || await caches.match(request, { cacheName: 'maestros-secret-era-act-one' });
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request,response.clone());
      return response;
    }));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
