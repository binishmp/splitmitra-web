/* SplitMitra web app service worker: keeps the app's files so it opens fast and offline (data comes from Firestore, which keeps its own copy).
   New build = new file names; the page is always asked from the network first so an update shows on the next open. */
const CACHE = 'sm-app-0.10.0-mx6i5zyd';
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(['/app', '/app/manifest.webmanifest', '/app/icon-192.png', '/app/icon-512.png', '/app/apple-touch-icon.png', '/app/favicon.svg'])).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sm-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !(u.pathname === '/app' || u.pathname.startsWith('/app/'))) return;
  if (r.mode === 'navigate') {   // the page: network first, the kept copy when offline
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(k => k.put('/app', c)); return res; }).catch(() => caches.match('/app')));
    return;
  }
  // files with a hash in the name never change: the kept copy first
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return res; })));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => { const w = list.find(c => c.url.includes('/app')); return w ? w.focus() : self.clients.openWindow('/app'); }));
});
