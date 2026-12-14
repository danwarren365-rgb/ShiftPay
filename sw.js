
const LEGACY_SCOPE = self.registration.scope.endsWith('/ShiftPay/') || /^https?:\/\/[^/]+\/$/.test(self.registration.scope);
const CACHE_PREFIX = LEGACY_SCOPE ? 'shiftpay-' : 'shiftclear-scope:' + self.registration.scope + ':';
const CACHE_NAME = CACHE_PREFIX + 'v5.6-preview.29';

const APP_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key =>
            key.startsWith(CACHE_PREFIX) &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (
    request.method !== 'GET' ||
    !request.url.startsWith(self.registration.scope)
  ) return;

  event.respondWith(
    fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(
          caches.open(CACHE_NAME)
            .then(cache => cache.put(request, copy))
        );
      }
      return response;
    }).catch(async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);

      if (cached) return cached;

      if (request.mode === 'navigate') {
        const page = await cache.match('./index.html');
        if (page) return page;
      }

      return new Response('Offline', { status: 503 });
    })
  );
});
