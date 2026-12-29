/* ==========================================================================
   [01] КОНФИГУРАЦИЯ SERVICE WORKER (ОФЛАЙН-КЭШ TIMEGRID)
   ========================================================================== */
const CACHE_NAME = 'timegrid-v2-cache-11';
const CORE_ASSETS = [
  './',
  './index.html',
  './main.css',
  './main.js',
  './manifest.json',
  './favicon.svg'
];

/* ==========================================================================
   [02] УСТАНОВКА И АКТИВАЦИЯ
   ========================================================================== */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

/* ==========================================================================
   [03] СТРАТЕГИЯ ЗАПРОСОВ (NETWORK FIRST ДЛЯ СВЕЖЕСТИ + КЭШ ДЛЯ ОФЛАЙНА)
   ========================================================================== */
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Не кэшируем запросы к облачному API синхронизации (GitHub Gist)
  if (event.request.url.includes('https://api.github.com')) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
