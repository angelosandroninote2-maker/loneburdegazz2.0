/* Service worker: tiene una copia del sito per aprirlo anche con rete lenta. Le pagine si prendono prima dalla rete, così gli aggiornamenti arrivano subito. */
var NAME = 'lbg-v10';
var SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-48.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NAME).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== NAME; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;          /* Firebase e Google restano fuori dalla copia */
  var nav = r.mode === 'navigate';
  /* pagina e file del sito: chiede sempre al server se sono cambiati (GitHub Pages li fa tenere in cache fino a 10 minuti) */
  e.respondWith(fetch(nav ? new Request(r.url, { cache: 'no-cache', credentials: r.credentials, redirect: 'manual' }) : r, nav ? undefined : { cache: 'no-cache' }).then(function (res) {
    if (res && res.ok) {                                  /* niente copie di errori 404/500 */
      var copy = res.clone();
      caches.open(NAME).then(function (c) { c.put(r, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(r).then(function (m) { return m || (nav ? caches.match('./') : undefined) || Response.error(); });
  }));
});
