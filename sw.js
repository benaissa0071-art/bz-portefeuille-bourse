// BZ Portefeuille Bourse — fonctionnement hors connexion (version 2026-12-27T20:49:09.999Z)
const CACHE = 'bzpb-2026-12-27T20:49:09.999Z';
const FILES = ["./","./assets/exceljs.min--Bd2utGK.js","./assets/index-Cy6AzTWt.css","./assets/index-DBbv0xkW.js","./assets/xlsx-DHMaaivB.js","./apple-touch-icon.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./manifest.webmanifest"];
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
  // Catalogues des places (international) : mis en cache à la première consultation (consultables hors connexion)
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok && /\/catalog\//.test(r.url)) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); } return res; })));
});
