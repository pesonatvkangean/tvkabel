// Service Worker Network-First untuk PESONA TV WebAPK
// Memastikan aplikasi selalu mendapat update kode terbaru dari Vercel tanpa cache usang

self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  // Selalu utamakan jaringan agar tidak nyangkut di versi lama
  event.respondWith(fetch(event.request));
});
