self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' ||
      !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.status === 200) {
        const copy = res.clone();
        e.waitUntil(caches.open('atlas-v1').then(c => c.put(e.request, copy)));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});