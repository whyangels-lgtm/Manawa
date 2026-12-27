const CACHE_NAME = "manawa-png-only-v1";
const CORE = ["./", "./index.html", "./styles.css", "./app.js", "./manifest.json", "./data/poses.js", "./data/sequences.js", "./data/yoga-sequences.js", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE))); self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", event => { const req=event.request; if(req.method!=="GET") return; event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if(res.ok && new URL(req.url).origin===location.origin) { const copy=res.clone(); caches.open(CACHE_NAME).then(c=>c.put(req,copy)); } return res; }).catch(()=>caches.match("./index.html")))); });
