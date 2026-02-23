const cacheName = 'opgaver-cache-v1';
const filesToCache = [
  'index.html',
  'categories.xml',
  'manifest.json',
  'sw.js',
  // evt. tilføj dine ikoner
];

self.addEventListener('install', evt => {
  evt.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(filesToCache))
  );
  self.skipWaiting();
});

self.addEventListener('fetch', evt => {
  evt.respondWith(
    caches.match(evt.request).then(response => response || fetch(evt.request))
  );
});