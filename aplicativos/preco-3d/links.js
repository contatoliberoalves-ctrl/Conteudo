/* Reconhece o link do modelo. Usado pela página, pelo conector (funcao.ts) e pelo link.mjs.
   Script clássico: window.Leitor3D / globalThis.Leitor3D; leitor.js acrescenta a leitura de arquivos. */
(function (g) {
  "use strict";

  const SITES = [
    { id: "makerworld", nome: "MakerWorld", host: /(^|\.)makerworld\.com$/, modelo: /\/models\/(\d+)/, perfil: /profileId-(\d+)/, le: true },
    { id: "printables", nome: "Printables", host: /(^|\.)printables\.com$/, modelo: /\/model\/(\d+)/, le: true },
    { id: "makeronline", nome: "MakerOnline", host: /(^|\.)makeronline\.com$/, modelo: /\/model\/(?:[^?#]*\/)?(\d+)(?:\.html)?(?:[?#]|$)/, le: true },
    { id: "thingiverse", nome: "Thingiverse", host: /(^|\.)thingiverse\.com$/ },
    { id: "cults", nome: "Cults3D", host: /(^|\.)cults3d\.com$/ },
    { id: "creality", nome: "Creality Cloud", host: /(^|\.)crealitycloud\.com$/ },
    { id: "thangs", nome: "Thangs", host: /(^|\.)thangs\.com$/ },
    { id: "shopee", nome: "Shopee", host: /(^|\.)(shopee\.com\.br|shp\.ee)$/, loja: true },
    { id: "mercadolivre", nome: "Mercado Livre", host: /(^|\.)(mercadolivre\.com\.br|mercadolivre\.com|mercadolibre\.com)$/, loja: true },
    { id: "aliexpress", nome: "AliExpress", host: /(^|\.)aliexpress\.com$/, loja: true },
    { id: "amazon", nome: "Amazon", host: /(^|\.)amazon\.com(\.br)?$/, loja: true },
    { id: "elo7", nome: "Elo7", host: /(^|\.)elo7\.com\.br$/, loja: true },
  ];

  // devolve { site, nome, id, perfil, url, le, semModelo, loja } ou null se não houver link no texto
  function reconhecer(texto) {
    const s = String(texto || "").trim(), m = s.match(/https?:\/\/[^\s<>"']+/i) || s.match(/^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+\/\S+$/i);
    if (!m) return null;
    let u;
    try { u = new URL(/^https?:/i.test(m[0]) ? m[0] : "https://" + m[0]); } catch { return null; }
    const host = u.hostname.toLowerCase(), x = SITES.find(k => k.host.test(host));
    if (!x) return { site: "outro", nome: host.replace(/^www\./, ""), id: null, perfil: null, url: u.href, le: false, loja: false };
    const alvo = u.pathname + u.search + u.hash, id = x.modelo ? (alvo.match(x.modelo) || [])[1] || null : null;
    return { site: x.id, nome: x.nome, id, perfil: x.perfil ? (alvo.match(x.perfil) || [])[1] || null : null, url: u.href, le: !!(x.le && id), semModelo: !!x.le && !id, loja: !!x.loja };
  }

  // "1d 2h 3m 4s" → segundos
  const duracao = s => [...String(s).matchAll(/([\d.]+)\s*([dhms])/g)].reduce((t, [, n, u]) => t + n * { d: 86400, h: 3600, m: 60, s: 1 }[u], 0);

  g.Leitor3D = { SITES, reconhecer, duracao };
})(globalThis);
