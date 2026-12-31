// Guarda o que já foi aberto para ler sem internet (só na hospedagem própria).
const C = 'vereda-10';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'css/app.css', 'js/app.js']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return; const u = new URL(e.request.url); if (/supabase\.co$/.test(u.host)) return; // contas nunca ficam em cache
  const fixo = /\/(dados|fotos|vendor)\//.test(u.pathname) || /fonts\./.test(u.host);
  const rede = () => fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(fixo ? caches.match(e.request).then(r => r || rede()) : rede().catch(() => caches.match(e.request, { ignoreSearch: true })));
});
