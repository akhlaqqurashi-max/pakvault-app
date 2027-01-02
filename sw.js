const PV_GH_CACHE = 'pakvault-app-v3';
self.addEventListener('install', (e) => {
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== PV_GH_CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('/wp-json/') || e.request.url.includes('rest_route=')) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
