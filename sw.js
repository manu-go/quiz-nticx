// Guarda el quiz en el dispositivo para usarlo sin internet.
const CACHE = "quiz-nticx-v2";
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "icono-192.png", "icono-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ARCHIVOS.map(a => new Request(a, {cache: "reload"}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

// Responde con la copia guardada y, si hay internet, la actualiza para la próxima vez.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const guardado = await cache.match(e.request, {ignoreSearch: true});
    const red = fetch(e.request, {cache: "no-cache"}).then(r => {
      if (guardado && r.ok) cache.put(e.request, r.clone());
      return r;
    });
    if (guardado){ e.waitUntil(red.catch(() => {})); return guardado; }
    return red;
  }));
});
