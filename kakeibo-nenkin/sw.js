// わが家の家計簿 手入力版（年金見通しつき） Service Worker
// キャッシュ名はアプリ固有の接頭辞にし、同じ github.io の他アプリのキャッシュには触らない。
// 親のつくる手帖ポータルのワーカーも、この接頭辞 "tt-sub:" のキャッシュには手を出さない。
const PREFIX = 'tt-sub:kakeibo-nenkin:';
const CACHE = PREFIX + 'v1';
const FILES = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});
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
