// Polaris Play offline support. Change VERSION whenever you add or update a game.
const VERSION = 'polaris-play-v11';
const FILES = ['./', './index.html', './privacy.html', './manifest.json',
  './games/soap-pop.html', './games/river-run.html', './games/lava-hop.html', './games/ladder-jump.html', './games/bug-bonk.html', './games/scooty-hop.html', './games/grandmas-kitchen.html', './games/box-bop.html', './games/snake-count.html', './games/clean-sweep.html', './games/light-it-up.html', './games/candy-lab.html', './games/piggy-bank.html', './games/toy-workshop.html',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('./index.html'))));
});
