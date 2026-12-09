// Service Worker Stale-While-Revalidate untuk PESONA TV WebAPK
// Mempercepat pembukaan aplikasi secara instan sambil memperbarui shell di latar belakang
var SHELL_CACHE = 'pesona-tv-shell-v2';
var PRECACHE_URLS = [
  '/',
  '/manifest.json',
  '/favicon.png?v=2',
  '/icon-192.png?v=2',
  '/icon-512.png?v=2'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      return cache.addAll(PRECACHE_URLS).catch(function () { });
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          if (k !== SHELL_CACHE) {
            return caches.delete(k);
          }
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return;

  event.respondWith(
    caches.open(SHELL_CACHE).then(function (cache) {
      return cache.match(req).then(function (cachedResp) {
        var networkFetch = fetch(req).then(function (netResp) {
          if (netResp && netResp.status === 200 && netResp.type === 'basic') {
            cache.put(req, netResp.clone());
          }
          return netResp;
        });

        if (cachedResp) {
          event.waitUntil(networkFetch.catch(function () { }));
          return cachedResp;
        }
        return networkFetch;
      });
    })
  );
});
