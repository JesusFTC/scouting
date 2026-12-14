// Service worker: guarda la app para que abra sin internet en los eventos.
// Sube el número de versión cada vez que cambies archivos de la app.
const CACHE = 'scouting-v4';
const FILES = [
  './',
  'index.html',
  'config.js',
  'manifest.webmanifest',
  'favicon.png',
  'logo.png',
  'icon-maskable.png',
  'icon-192.png',
  'icon-512.png',
  'vendor/supabase.js',
  'vendor/xlsx.full.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Archivos de la app: primero la red (para tener la última versión), y si no hay internet, la copia guardada.
// Fuentes de Google: se guardan la primera vez. Supabase no pasa por aquí.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;

  e.respondWith(
    // no-cache: siempre pregunta al servidor si hay versión nueva (GitHub Pages guarda 10 min si no)
    fetch(sameOrigin ? new Request(req, { cache: 'no-cache' }) : req)
      .then(res => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
