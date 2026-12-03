'use strict';
const CACHE = 'rudy-v2'; // v2: zveřejněná verze má jeden zhuštěný skript (tools/build-web.js)
const TIMEOUT = 4000;
const FILES = [
  './',
  'style.css',
  'icon.png',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'js/rudy.min.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('rudy-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  const net = fetch(req).then((res) => {
    if (res.ok && res.type === 'basic') {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    }
    return res;
  });
  e.waitUntil(net.catch(() => {})); // uložení do mezipaměti doběhne i po vypršení limitu

  e.respondWith(
    withTimeout(net, TIMEOUT).catch(() =>
      fromCache(req).then((cached) => cached || net) // nic uloženého -> počkat na síť
    )
  );
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then((v) => { clearTimeout(t); resolve(v); }, (err) => { clearTimeout(t); reject(err); });
  });
}

function fromCache(req) {
  return caches.match(req, { ignoreSearch: true }).then((r) => {
    if (r || req.mode !== 'navigate') return r;
    return caches.match('./'); // otevření stránky offline -> úvodní stránka hry
  });
}
