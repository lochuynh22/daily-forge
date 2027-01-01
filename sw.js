import { publicFiles } from './public-files.js';

const scope = self.registration.scope;
const cacheName = 'daily-forge-offline:' + scope;
const allowed = new Set(publicFiles.map(file => new URL(file, scope).href));
const home = new URL('index.html', scope).href;

async function cacheLessons() {
  const cache = await caches.open(cacheName);
  // addAll writes its batch only after every response is available.
  await cache.addAll([...allowed].map(url => new Request(url, {cache:'reload'})));
}

self.addEventListener('install', event => {
  event.waitUntil(cacheLessons().then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('message', event => {
  if (event.data !== 'refresh-offline' || !event.ports[0]) return;
  event.waitUntil(cacheLessons().then(
    () => event.ports[0].postMessage(true),
    () => event.ports[0].postMessage(false)
  ));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  const key = url.href === scope ? home : url.href;
  if (!allowed.has(key)) return;
  event.respondWith((async () => {
    try {
      // Online visits always get the deployed version. Unknown files and other sites pass through.
      const response = await fetch(event.request);
      if (response.ok) {
        const cache = await caches.open(cacheName);
        try { await cache.put(key, response.clone()); } catch { /* Serve the online response when storage is full. */ }
      }
      return response;
    } catch {
      const cached = await (await caches.open(cacheName)).match(key);
      return cached || Response.error();
    }
  })());
});
