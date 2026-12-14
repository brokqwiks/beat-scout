const cacheName='beat-scout-cbae6dffaa4c',files=["./","index.html","app.webmanifest","app.js","style.css","icon192.png","icon512.png","lat.woff2","cyr.woff2"];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(files))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("beat-scout-") && k !== cacheName)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (e) => {
  if (
    e.request.method !== "GET" ||
    !e.request.url.startsWith(self.registration.scope)
  )
    return;
  e.respondWith(
    caches
      .open(cacheName)
      .then(
        async (c) =>
          (await c.match(e.request, { ignoreSearch: true })) ||
          fetch(e.request),
      ),
  );
});
