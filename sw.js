// נפתחת מיד מהטלפון, וגרסה חדשה נשמרת ברקע לפתיחה הבאה. הקריאות לשרת לא עוברות כאן. הלינק האישי לא נשלח עם בקשת הרענון
const C = 'nakmuay-v1', ASSETS = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nakmuay-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET' || u.searchParams.has('pull')) return;
  const key = e.request.mode === 'navigate' ? './' : u.pathname;
  e.respondWith(caches.open(C).then(c => c.match(key).then(hit => {
    const net = fetch(key, { cache: 'no-cache' }).then(r => { if (r.ok) return c.put(key, r.clone()).then(() => r); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })));
});
