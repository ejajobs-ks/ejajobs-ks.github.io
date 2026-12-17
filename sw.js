/* Eja Jobs: hap faqen me shpejt dhe trego nje faqe kur s'ka internet.
   Faqja merret gjithmone e re nga interneti; kopja ruhet vetem per raste pa internet. */
var V = "eja-v1";
var CORE = ["/", "/manifest.json", "/icon-192.png", "/icon-512.png", "/favicon.svg"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(CORE); }).catch(function () {}));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
var OFF = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Eja Jobs</title>' +
  '<body style="margin:0;font-family:system-ui,sans-serif;background:#F6F3EA;color:#0E4A37;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px">' +
  '<div><div style="font:800 34px system-ui">eja</div><h1 style="font-size:20px">Nuk ka internet</h1><p style="color:#4A5F56">Kontrollo lidhjen dhe provo përsëri.</p>' +
  '<button onclick="location.reload()" style="background:#0E4A37;color:#F6F3EA;border:0;border-radius:12px;padding:12px 22px;font-size:16px">Provo përsëri</button></div></body>';
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET") return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return; /* Supabase, fonte etj. shkojne direkt */
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then(function (res) {
      if (res.ok) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); } return res;
    }).catch(function () {
      return caches.match(r).then(function (m) { return m || caches.match("/"); }).then(function (m) { return m || new Response(OFF, { headers: { "Content-Type": "text/html; charset=utf-8" } }); });
    }));
    return;
  }
  if (/\.(png|svg|jpg|webp|ico|json)$/.test(u.pathname)) {
    e.respondWith(caches.match(r).then(function (m) {
      var net = fetch(r).then(function (res) { if (res.ok) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); } return res; });
      return m || net;
    }));
  }
});
