// sw.js — аппыг интернэтгүй үед ажиллуулна
const CACHE = 'sanhuu-v5';
const FILES = ['./', './index.html', './manifest.json', './icon-v2-192.png', './icon-v2-512.png', './apple-touch-icon-v2.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Эхлээд интернэтээс авна, болохгүй бол хадгалсан хувилбарыг ашиглана
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
