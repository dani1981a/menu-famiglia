/* Service worker minimo: serve solo a rendere l'app installabile. Non salva nulla in cache,
   così gli aggiornamenti arrivano sempre subito. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* rete normale */ });
