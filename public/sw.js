// Network first, so updates show up at once; the saved copy is used when offline.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open('srpski').then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(async () => {
        const hit = await caches.match(e.request);
        if (hit) return hit;
        // Offline on a page like /srpski/lesson/x: the app shell can render any route.
        if (e.request.mode === 'navigate') return caches.match('/srpski/');
        return Response.error();
      }),
  );
});
