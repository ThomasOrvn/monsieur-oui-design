/* Monsieur Oui · service worker hors ligne (prototype, données fictives) */
const VERSION = 'mo-3d6679f3f3';
const ASSETS = [
  "./.nojekyll",
  "./README.md",
  "./fonts/dm-sans.woff2",
  "./fonts/newsreader.woff2",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./logo/icone-ivoire.svg",
  "./logo/icone-marine.svg",
  "./logo/mot-marine.svg",
  "./manifest.webmanifest",
  "./site.css",
  "./site.js",
  "./splash/splash-1125x2436.png",
  "./splash/splash-1170x2532.png",
  "./splash/splash-1179x2556.png",
  "./splash/splash-1206x2622.png",
  "./splash/splash-1242x2208.png",
  "./splash/splash-1242x2688.png",
  "./splash/splash-1284x2778.png",
  "./splash/splash-1290x2796.png",
  "./splash/splash-1320x2868.png",
  "./splash/splash-750x1334.png",
  "./splash/splash-828x1792.png",
  "./v0/ecrans/01-bienvenue.png",
  "./v0/ecrans/02-connecter-un-canal.png",
  "./v0/ecrans/03-votre-maison.png",
  "./v0/ecrans/04-pret-niveau-0.png",
  "./v0/ecrans/05-boite-unifiee.png",
  "./v0/ecrans/06-conversation-validation.png",
  "./v0/ecrans/07-pouce-bas-correction.png",
  "./v0/ecrans/08-envoye-regle-retenue.png",
  "./v0/ecrans/09-activite-echelle.png",
  "./v0/ecrans/10-reglages.png",
  "./v0/ecrans/11-regles-apprises.png",
  "./v0/ecrans/12-alerte-recap-whatsapp.png",
  "./v0/index.html",
  "./v0/planche-v0-vers-v1.png",
  "./v1/anim/bonjour-v8.svg",
  "./v1/anim/idle-v8.svg",
  "./v1/anim/reflechit-v6.svg",
  "./v1/anim/salto-v5.svg",
  "./v1/app.js",
  "./v1/index.html",
  "./versions.json"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // pages : réseau d'abord, cache en secours (hors ligne)
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (url.pathname.endsWith('/') ? caches.match(new URL('index.html', url).href) : null)).then((r) => r || caches.match('./index.html'))));
    return;
  }
  // ressources : cache d'abord, puis réseau
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
    return res;
  })));
});
