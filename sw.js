/* PokéSnap service worker (Fase 1), versión e18d70b310f9.
   - Caché con nombre por versión: al activarse borra las cachés
     de versiones anteriores y toma el control (skipWaiting +
     clients.claim), nadie se queda atascado en una versión vieja.
   - Navegación e index.html: red primero (la versión nueva se
     ve en cuanto GitHub Pages la sirve); sin red, caché.
   - chunk-000.txt y art/*.txt (URLs con ?v=versión): caché
     primero, se descargan una sola vez por versión.
   - Todo lo demás (online MQTT/ntfy, fuentes): sin tocar. */
var VERSION = "f267a688dddf";
var CACHE = "pokesnap-" + VERSION;
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) {
        return cache.addAll([
          "index.html?v=" + VERSION,
          "chunk-000.txt?v=" + VERSION
        ]);
      })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return name === CACHE ? null : caches.delete(name);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var path = url.pathname;
  var isArt = path.indexOf("/art/") >= 0 && path.slice(-4) === ".txt";
  var isChunk = /\/chunk-\d+\.txt$/.test(path);
  if (isArt || isChunk) {
    event.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (cache) {
              cache.put(req, copy);
            });
          }
          return res;
        });
      })
    );
    return;
  }
  if (req.mode === "navigate" || path.slice(-1) === "/" ||
      /\/index\.html$/.test(path)) {
    event.respondWith(
      /* no-cache: revalida contra la red; sin esto la caché HTTP
         (Pages sirve max-age=600) puede devolver el index viejo
         y la build nueva no se ve hasta que caduca. */
      fetch(new Request(req, { cache: "no-cache" })).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put("index.html?v=" + VERSION, copy);
          });
        }
        return res;
      }).catch(function () {
        return caches.match("index.html?v=" + VERSION);
      })
    );
  }
});
