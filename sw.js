const SHARE_CACHE = 'fx-cal-share-v1';

self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method === 'POST' && url.pathname.endsWith('index.html')) {
    event.respondWith((async () => {
      const formData = await event.request.formData();
      const imageFile = formData.get('shared_image');
      if (imageFile) {
        const cache = await caches.open(SHARE_CACHE);
        await cache.put('/shared-trade-img', new Response(imageFile));
      }
      return Response.redirect('./index.html?shared=1', 303);
    })());
  }
});
