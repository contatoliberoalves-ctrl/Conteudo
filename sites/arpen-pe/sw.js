/* Serviço do aplicativo (gerado por montar.py; edite src/sw.js): guarda o portal para abrir rápido e sem internet.
   A versão muda a cada montagem, e o navegador troca a cópia guardada quando o usuário aceita atualizar. */
const VERSAO = '3c1a1369b8';
const CACHE = 'arpen-pe-' + VERSAO, FONTES = 'arpen-pe-fontes';
const BASE = ["./", "index.html", "manifest.webmanifest", "icones/icone-192.png", "icones/icone-32.png", "icones/icone-512.png", "icones/icone-apple-180.png", "icones/icone-mascara-512.png", "img/casamento.webp", "img/certidao.webp", "img/generica.svg", "img/nascimento.webp", "img/recife-900.webp", "img/recife.webp", "img/varanda-900.webp", "img/varanda.webp"];

self.addEventListener('install', ev => ev.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE))));
self.addEventListener('activate', ev => ev.waitUntil((async () => {
  for (const nome of await caches.keys()) if (nome.startsWith('arpen-pe-') && nome !== CACHE && nome !== FONTES) await caches.delete(nome);
  await self.clients.claim();
})()));
self.addEventListener('message', ev => {
  if (ev.data !== 'atualizar') return;
  ev.source?.postMessage('trocando');
  self.skipWaiting();
});

self.addEventListener('fetch', ev => {
  const req = ev.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  // Vídeo e qualquer pedido em pedaços (Range) vão direto à rede: não cabem no cache e precisam de avanço.
  if (req.headers.has('range') || req.destination === 'video' || /\.(mp4|webm|m4v|mov)$/i.test(url.pathname)) return;
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return ev.respondWith(velhoEnquantoBusca(req, FONTES));
  if (url.origin !== location.origin) return;
  // A página: tenta a rede (para pegar publicação nova) e cai na cópia guardada se estiver sem internet ou lenta.
  if (req.mode === 'navigate') return ev.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const resp = await comPrazo(fetch(req), 4000);
      if (resp.ok) cache.put('./', resp.clone());
      return resp;
    } catch { return (await cache.match('./')) || (await cache.match('index.html')) || Response.error(); }
  })());
  ev.respondWith((async () => {
    const cache = await caches.open(CACHE), guardado = await cache.match(req, { ignoreSearch: true });
    if (guardado) return guardado;
    const resp = await fetch(req);
    if (resp.ok && resp.status === 200) cache.put(req, resp.clone());
    return resp;
  })());
});
function comPrazo(promessa, ms) { return Promise.race([promessa, new Promise((_, falha) => setTimeout(() => falha(new Error('prazo')), ms))]); }
async function velhoEnquantoBusca(req, nome) {
  const cache = await caches.open(nome), guardado = await cache.match(req);
  const busca = fetch(req).then(resp => { if (resp.ok || resp.type === 'opaque') cache.put(req, resp.clone()); return resp; }).catch(() => guardado);
  return guardado || busca;
}
