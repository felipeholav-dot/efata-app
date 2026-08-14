// Service worker mínimo — habilita instalação como PWA.
// Cache mais robusto (offline-first) pode ser adicionado depois.
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // passthrough — sem cache agressivo no MVP
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
