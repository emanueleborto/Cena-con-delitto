/* Uso senza connessione: prima si prova la rete, così il sito resta sempre aggiornato; se manca o è lenta si usa l'ultima copia salvata. */
const CACHE = "cena-notturno-v10";
const FILES = ["libro/geometrie.js","libro/regia.js","libro/luce.js","libro/libro.js","libro/libro.css","libro/partitura.js","libro/sigillo.svg","libro/sigillo.webp","libro/edizioni.webp","libro/ritratti.webp", "./", "storie.js", "qr.js", "manifest.webmanifest", "icona.png", "icona-512.png"];
const FONTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("cena-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

async function fromNet(req, key) {
  const r = await fetch(req);
  if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
  return r;
}
self.addEventListener("fetch", e => {
  const req = e.request, u = new URL(req.url), own = u.origin === location.origin;
  if (req.method !== "GET" || (!own && !FONTS.includes(u.hostname))) return;
  const preview = new URL("anteprima/", self.registration.scope);
  const key = req.mode === "navigate" ? (u.pathname.startsWith(preview.pathname) ? preview.href : "./") : req;
  e.respondWith((async () => {
    const saved = await caches.match(key, { ignoreSearch: own });
    if (!saved) return fromNet(req, key);
    if (!own) return saved;
    const net = fromNet(req, key); net.catch(() => {});
    return Promise.race([net, new Promise((_, no) => setTimeout(no, 4000))]).catch(() => saved);
  })());
});
