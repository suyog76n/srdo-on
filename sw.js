const CACHE = "srdo-v6";
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./","./index.html","./style.css","./script.js","./firewall.js","./media.js","./auth.js","./space.js","./telemetry.js","./cansat-3d.html","./cansat-viewer.js"]))));
self.addEventListener("fetch", (e) => e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))));