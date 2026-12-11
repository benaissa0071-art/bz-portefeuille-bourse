// BZ Portefeuille Bourse — fonctionnement hors connexion (version 2026-12-11T21:18:35.438Z)
const CACHE = 'bzpb-2026-12-11T21:18:35.438Z';
const FILES = ["./","./assets/exceljs.min-B9ZbWM5j.js","./assets/index-DvoYrYXI.css","./assets/index-VRScmGkf.js","./assets/xlsx-DC-I0EGu.js","./apple-touch-icon.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./manifest.webmanifest"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bzpb-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;   // Firebase, cours : jamais en cache
  if (r.mode === 'navigate') {
    // Page : réseau d'abord (nouvelle version), sinon copie hors connexion
    // (no-cache : toujours vérifier auprès du serveur, pour recevoir une nouvelle version sans délai)
    e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put('./', c)); return res; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
