const CACHE_NAME = "medo-shell-v1";
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll([
        "/",
        "/index.html",
        "/manifest.json",
        "/offline.html"
      ]);
    })
  );
  self.skipWaiting();
});
self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request)
      .catch(() => caches.match("/offline.html"))
  );
});
