// L'appli s'ouvre aussi sans réseau. Les fichiers de l'appli : réseau d'abord. Les outils externes : copie gardée.
const C = 'courses-2';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.json', 'icon.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const ici = u.origin === location.origin;
  const outil = u.host === 'cdn.jsdelivr.net' || u.href.startsWith('https://www.gstatic.com/firebasejs/') || u.host.startsWith('fonts.');
  if (!ici && !outil) return;
  const reseau = () => fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(ici ? reseau().catch(() => caches.match(e.request, { ignoreSearch: true })) : caches.match(e.request).then(r => r || reseau()));
});
