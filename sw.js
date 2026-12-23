// Először a hálózatról tölt (így a frissítés megérkezik), net nélkül a mentett változatból.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(r => {
        if (r.ok) {
          const copy = r.clone();
          caches.open("mogyi").then(c => c.put(e.request, copy));
        }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
