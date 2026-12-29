// Service worker do PetroJua. Troque VERSAO a cada publicação para renovar o cache.
const VERSAO = 'pj-5';
const CASCA = [
  './', 'index.html', 'css/app.css', 'js/app.js', 'js/config.js', 'js/pictos.js',
  'js/conta.js',
  'fontes/archivo.woff2', 'manifest.webmanifest',
  'marca/favicon.svg', 'marca/icone-192.png', 'marca/icone-512.png', 'dados/lugares.json', 'dados/catalogos.json',
  'fotos/ponte-dia.webp', 'fotos/ponte-noite.webp', 'fotos/petrolina.webp', 'fotos/vapor.webp',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(CASCA)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Sempre responde do cache quando há, e renova por trás (o guia abre na hora e sem sinal).
  e.respondWith(
    caches.open(VERSAO).then(async (cache) => {
      const guardado = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
      const rede = fetch(req).then(async (res) => {
        if (res && res.ok && res.type === 'basic') {
          // Dados novos chegaram por trás de uma cópia guardada: avisa as abas abertas.
          if (guardado && url.pathname.endsWith('dados/lugares.json')) {
            const [antes, agora] = await Promise.all([guardado.clone().text(), res.clone().text()]);
            if (antes !== agora) (await self.clients.matchAll()).forEach((c) => c.postMessage({ tipo: 'guia-novo' }));
          }
          await cache.put(req, res.clone());
        }
        return res;
      }).catch(() => null);
      if (guardado) { e.waitUntil(rede); return guardado.clone(); }
      const res = await rede;
      if (res) return res;
      if (req.mode === 'navigate') return (await cache.match('index.html')) || Response.error();
      return Response.error();
    }),
  );
});
