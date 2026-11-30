// Permite instalar o painel como aplicativo e abrir a tela mesmo sem internet.
// Arquivos do próprio site e o cliente do Supabase: busca na rede e guarda cópia; sem rede, usa a cópia.
// Dados (Supabase), anexos e fontes nunca passam pelo cache daqui.
const CACHE = 'casa-cartorios-v1';
const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin && !r.url.startsWith(CDN)) return;
  e.respondWith((async () => {
    try {
      const resp = await fetch(r);
      if (resp.ok) { const c = await caches.open(CACHE); c.put(r, resp.clone()); }
      return resp;
    } catch (err) {
      const hit = await caches.match(r, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
