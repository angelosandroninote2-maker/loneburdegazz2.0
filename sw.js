/* Service worker: tiene una copia del sito per aprirlo anche con rete lenta. Le pagine si prendono prima dalla rete, così gli aggiornamenti arrivano subito. */
var NAME = 'lbg-v34';
var SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-48.png', 'natale.js', 'logo_natale.webp', 'icona_natale.png', 'fazioni.js', 'sfondo_fazioni.webp',
  /* caratteri: subito quelli per le scritte in italiano; gli alfabeti rari si salvano quando servono */
  'font/barlow-500i-latin.woff2', 'font/barlow-600i-latin.woff2', 'font/barlow-400-latin.woff2', 'font/barlow-500-latin.woff2', 'font/barlow-600-latin.woff2', 'font/barlow-700-latin.woff2', 'font/barlow-condensed-500-latin.woff2', 'font/barlow-condensed-600-latin.woff2', 'font/barlow-condensed-700-latin.woff2', 'font/barlow-condensed-800-latin.woff2', 'font/barlow-condensed-900-latin.woff2', 'font/jetbrains-mono-latin.woff2'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NAME).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); })); /* dal server, non dalla copia del browser */ }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('lbg-') === 0 && k !== NAME; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;          /* Firebase e Google restano fuori dalla copia */
  /* emoji animate e caratteri: non cambiano, quindi si salvano alla prima richiesta e poi si usa la copia */
  if (/\/(emo\/[^\/]+\.webp|font\/[^\/]+\.woff2)$/.test(u.pathname)) {
    e.respondWith(caches.match(r).then(function (m) {
      return m || fetch(r).then(function (res) { if (res && res.ok) { var c2 = res.clone(); caches.open(NAME).then(function (c) { c.put(r, c2); }); } return res; });
    }));
    return;
  }
  var nav = r.mode === 'navigate';
  /* pagina e file del sito: chiede sempre al server se sono cambiati (GitHub Pages li fa tenere in cache fino a 10 minuti) */
  var fromCache = function () { return caches.match(r).then(function (m) { return m || (nav ? caches.match('./') : undefined); }); };
  var net = fetch(nav ? new Request(r.url, { cache: 'no-cache', credentials: r.credentials, redirect: 'manual' }) : r, nav ? undefined : { cache: 'no-cache' }).then(function (res) {
    if (res && res.ok) {                                  /* niente copie di errori 404/500 */
      var copy = res.clone();
      caches.open(NAME).then(function (c) { c.put(r, copy); });
    }
    return res;
  });
  if (!nav) { e.respondWith(net.catch(function () { return fromCache().then(function (m) { return m || Response.error(); }); })); return; }
  /* pagina: con rete lenta, dopo 4 secondi apre la copia salvata (se c'è) invece di restare bianca; la copia nuova arriva lo stesso */
  e.respondWith(new Promise(function (ok) {
    var done = false, fin = function (x) { if (!done && x) { done = true; ok(x); } };
    var t = setTimeout(function () { fromCache().then(fin); }, 4000);
    net.then(function (res) { clearTimeout(t); fin(res); }, function () {
      clearTimeout(t); fromCache().then(function (m) { fin(m || Response.error()); });
    });
  }));
  e.waitUntil(net.catch(function () {}));
});
