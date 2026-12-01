// Gran Dooces · 5 identidades visuais de catálogo de Natal (PDF 1080×1350, para WhatsApp/Instagram),
// todas com as fotos reais (fotos-natal/, fora do git) e os mesmos produtos. Preços: sugestão, troque em PRODUTOS.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-catalogos5.mjs → saida/catalogos5/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'catalogos5'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const F = n => 'file://' + path.join(root, 'fotos-natal', n + '.jpg');
const W = 1080, H = 1350;

const PRODUTOS = [
  { nome: 'Chocotone recheado', peso: '700 g', desc: 'Cobertura de chocolate.', foto: 'pan-chocolate-caixa', pos: 'center 62%', foto2: 'recheio',
    opcoes: [['Chocolate Nobre', 'R$ 119'], ['Brigadeiro de Ninho', 'R$ 119'], ['Nutella', 'R$ 139']] },
  { nome: 'Panetone Dubai', peso: '700 g', desc: 'Cobertura de chocolate com grãos.', foto: 'pan-chocolate-urso', pos: 'center 55%', preco: 'R$ 169' },
];

const FONTES = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Jost:wght@400;500&family=DM+Sans:wght@400;500&display=swap';
// Cada identidade: cores, fontes e o jeito de mostrar a foto.
const ID = {
  '1-atelie': { nome: 'Ateliê', bg: '#FAF7F2', bg2: '#FAF7F2', tx: '#2B2420', sub: '#8A7E73', ac: '#9C7A4A', serif: "'Cormorant Garamond'", sans: "'Jost'", tit: 400, foto: 'cheia-alto', capa: 'claro' },
  '2-noite-bordo': { nome: 'Noite bordô', bg: '#2A0A11', bg2: '#3A0E18', tx: '#F4E9DC', sub: '#C9B49A', ac: '#C9A35B', serif: "'Playfair Display'", sans: "'Jost'", tit: 400, foto: 'moldura-ouro', capa: 'escuro' },
  '3-verde-ingles': { nome: 'Verde inglês', bg: '#F3EEE4', bg2: '#173B2F', tx: '#173B2F', sub: '#6E7A70', ac: '#B08A45', serif: "'Playfair Display'", sans: "'DM Sans'", tit: 400, foto: 'metade', capa: 'verde' },
  '4-menu-degustacao': { nome: 'Menu degustação', bg: '#FFFFFF', bg2: '#111111', tx: '#111111', sub: '#777777', ac: '#111111', serif: "'Bodoni Moda'", sans: "'Jost'", tit: 400, foto: 'arco', capa: 'pb' },
  '5-caixa-presente': { nome: 'Caixa de presente', bg: '#F6EFE6', bg2: '#8E1B2C', tx: '#3A1A1A', sub: '#8C6F64', ac: '#8E1B2C', serif: "'Bodoni Moda'", sans: "'DM Sans'", tit: 400, foto: 'fita', capa: 'fita' },
};

function paginas(t) {
  const S = `font-family:${t.serif},serif`, A = `font-family:${t.sans},sans-serif`;
  const caps = (px, cor = t.sub, esp = .38) => `${A};font-size:${px}px;letter-spacing:${esp}em;text-transform:uppercase;font-weight:500;color:${cor}`;
  const marca = (cor, px = 20) => `<div style="${caps(px, cor, .5)}">Gran Dooces</div>`;
  const fio = (cor, w = 60) => `<div style="width:${w}px;height:1px;background:${cor};margin:28px auto"></div>`;
  const pg = (bg, inner) => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${bg};page-break-after:always">${inner}</section>`;

  // --- Capa ---
  const p0 = PRODUTOS[1];
  const capas = {
    claro: pg(t.bg, `<div style="position:absolute;left:110px;right:110px;top:110px;height:800px;background:url(${F(p0.foto)}) ${p0.pos}/cover"></div>
      <div style="position:absolute;left:0;right:0;top:970px;text-align:center">${marca(t.sub)}
        <div style="${S};font-style:italic;font-size:96px;line-height:1;color:${t.tx};margin-top:26px">Coleção de Natal</div>
        <div style="${caps(18)};margin-top:30px">Natal 2026 · Panetones artesanais</div></div>`),
    escuro: pg(t.bg, `<div style="position:absolute;inset:0;background:url(${F(p0.foto)}) ${p0.pos}/cover;opacity:.55"></div>
      <div style="position:absolute;inset:0;background:radial-gradient(70% 60% at 50% 50%,rgba(42,10,17,.2),${t.bg} 100%)"></div>
      <div style="position:absolute;inset:60px;border:1px solid ${t.ac}"></div><div style="position:absolute;inset:72px;border:1px solid ${t.ac};opacity:.5"></div>
      <div style="position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">${marca(t.ac, 22)}${fio(t.ac)}
        <div style="${S};font-style:italic;font-size:110px;line-height:1.02;color:${t.tx}">Natal<br>2026</div>${fio(t.ac)}<div style="${caps(18, t.sub)}">Catálogo de panetones</div></div>`),
    verde: pg(t.bg2, `<div style="position:absolute;left:0;right:0;top:0;height:760px;background:url(${F(p0.foto)}) ${p0.pos}/cover"></div>
      <div style="position:absolute;left:0;right:0;top:760px;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">${marca(t.ac)}
        <div style="${S};font-size:100px;line-height:1;color:#F3EEE4;margin-top:24px">The Christmas<br><i>Collection</i></div>
        <div style="${caps(17, '#C9D3CC')};margin-top:28px">Coleção de Natal 2026</div></div>`),
    pb: pg(t.bg, `<div style="position:absolute;left:0;right:0;top:120px;text-align:center">${marca(t.tx)}</div>
      <div style="position:absolute;left:290px;width:500px;top:240px;height:640px;border-radius:250px 250px 0 0;background:url(${F(p0.foto)}) ${p0.pos}/cover"></div>
      <div style="position:absolute;left:0;right:0;top:950px;text-align:center"><div style="${S};font-size:88px;line-height:1;color:${t.tx}">Menu de Natal</div>
        <div style="${S};font-style:italic;font-size:34px;color:${t.sub};margin-top:20px">panetones artesanais · 2026</div></div>`),
    fita: pg(t.bg, `<div style="position:absolute;left:470px;width:140px;top:0;bottom:0;background:${t.bg2}"></div><div style="position:absolute;top:560px;left:0;right:0;height:140px;background:${t.bg2}"></div>
      <div style="position:absolute;left:390px;top:480px;width:300px;height:300px;border-radius:50%;background:${t.bg};border:2px solid ${t.bg2};display:flex;flex-direction:column;align-items:center;justify-content:center">
        <div style="${S};font-style:italic;font-size:44px;color:${t.bg2};line-height:1">Gran</div><div style="${S};font-size:52px;color:${t.bg2};line-height:1;letter-spacing:.04em">DOOCES</div></div>
      <div style="position:absolute;left:0;right:0;bottom:90px;display:flex;justify-content:center"><div style="background:${t.bg};padding:30px 60px;text-align:center;border:1px solid ${t.bg2}"><div style="${S};font-style:italic;font-size:60px;color:${t.tx}">Um presente de Natal</div>
        <div style="${caps(17)};margin-top:16px">Abra para ver a coleção 2026</div></div></div>`),
  };

  // --- Página de produto ---
  const lista = (p, k = 1) => p.opcoes ? p.opcoes.map(([n, v]) => `<div style="display:flex;align-items:baseline;gap:16px;padding:14px 0;border-bottom:1px solid ${t.sub}33">
      <span style="${S};font-size:${36 * k}px;color:${t.tx};white-space:nowrap">${n}</span><span style="flex:1;border-bottom:1px dotted ${t.sub}88;transform:translateY(-8px)"></span><span style="${A};font-size:${28 * k}px;color:${t.ac};font-weight:500;white-space:nowrap">${v}</span></div>`).join('')
    : `<div style="display:flex;align-items:baseline;gap:16px;padding:14px 0;border-bottom:1px solid ${t.sub}33"><span style="${S};font-size:36px;color:${t.tx}">Unidade</span><span style="flex:1;border-bottom:1px dotted ${t.sub}88;transform:translateY(-8px)"></span><span style="${A};font-size:28px;color:${t.ac};font-weight:500">${p.preco}</span></div>`;
  const cab = (p, i, cor = t.tx, sub = t.sub, k = 1) => `<div style="${caps(16, sub)}">${String(i + 1).padStart(2, '0')} · ${p.peso}</div>
    <div style="${S};font-weight:${t.tit};font-size:${76 * k}px;line-height:1.02;color:${cor};margin-top:16px">${p.nome}</div>
    <div style="${S};font-style:italic;font-size:32px;color:${sub};margin-top:10px">${p.desc}</div>`;
  const prod = (p, i) => {
    const escuroTx = t.foto === 'moldura-ouro';
    if (t.foto === 'cheia-alto') return pg(t.bg, `<div style="position:absolute;left:0;right:0;top:0;height:780px;background:url(${F(p.foto)}) ${p.pos}/cover"></div>
      <div style="position:absolute;left:110px;right:110px;top:850px">${cab(p, i)}<div style="margin-top:28px">${lista(p)}</div></div>`);
    if (t.foto === 'moldura-ouro') return pg(t.bg, `<div style="position:absolute;left:110px;right:110px;top:110px;height:640px;background:url(${F(p.foto)}) ${p.pos}/cover;outline:1px solid ${t.ac};outline-offset:12px"></div>
      <div style="position:absolute;left:110px;right:110px;top:830px;text-align:left">${cab(p, i, t.tx, t.sub)}<div style="margin-top:26px">${lista(p)}</div></div>`);
    if (t.foto === 'metade') return pg(t.bg, `<div style="position:absolute;left:0;top:0;bottom:0;width:500px;background:url(${F(p.foto)}) ${p.pos}/cover"></div>
      <div style="position:absolute;left:560px;right:70px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">${cab(p, i, t.tx, t.sub, .8)}<div style="margin-top:34px">${lista(p, .78)}</div>
      <div style="${caps(14, t.ac)};margin-top:40px">Gran Dooces · Natal 2026</div></div>`);
    if (t.foto === 'arco') return pg(t.bg, `<div style="position:absolute;left:340px;width:400px;top:110px;height:520px;border-radius:200px 200px 0 0;background:url(${F(p.foto)}) ${p.pos}/cover"></div>
      <div style="position:absolute;left:150px;right:150px;top:690px;text-align:center"><div style="${caps(15)}">${String(i + 1).padStart(2, '0')} · ${p.peso}</div>
        <div style="${S};font-size:72px;color:${t.tx};margin-top:14px">${p.nome}</div><div style="${S};font-style:italic;font-size:30px;color:${t.sub};margin-top:8px">${p.desc}</div>
        ${fio(t.tx, 40)}${p.opcoes ? p.opcoes.map(([n, v]) => `<div style="${S};font-size:34px;color:${t.tx};line-height:1.7">${n} <span style="${A};font-size:24px;color:${t.sub};margin-left:12px">${v}</span></div>`).join('') : `<div style="${S};font-size:34px;color:${t.tx}">${p.preco}</div>`}</div>`);
    // fita
    return pg(t.bg, `<div style="position:absolute;left:90px;right:90px;top:90px;height:700px;background:url(${F(p.foto)}) ${p.pos}/cover"></div>
      <div style="position:absolute;left:90px;right:90px;top:745px;height:90px;background:${t.bg2};display:flex;align-items:center;justify-content:space-between;padding:0 40px">
        <span style="${S};font-style:italic;font-size:40px;color:${t.bg}">${p.nome}</span><span style="${caps(16, t.bg)}">${p.peso}</span></div>
      <div style="position:absolute;left:130px;right:130px;top:880px"><div style="${S};font-style:italic;font-size:32px;color:${t.sub}">${p.desc}</div><div style="margin-top:20px">${lista(p)}</div></div>`);
  };

  // --- Como encomendar ---
  const escuro = ['escuro', 'verde', 'pb', 'fita'].includes(t.capa);
  const fbg = t.capa === 'claro' ? t.bg : t.bg2, ftx = t.capa === 'claro' ? t.tx : (t.capa === 'pb' ? '#FFFFFF' : '#F4E9DC');
  const fim = pg(fbg, `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 140px">${marca(t.capa === 'pb' ? '#999' : t.ac)}
    <div style="${S};font-style:italic;font-size:88px;line-height:1.05;color:${ftx};margin-top:30px">Como encomendar</div>${fio(t.capa === 'pb' ? '#999' : t.ac)}
    ${['Escolha o produto e o recheio.', 'Chame no direct ou no WhatsApp.', 'Combinamos a data de retirada ou entrega.'].map(l => `<div style="${A};font-size:30px;line-height:1.9;color:${ftx};opacity:.9">${l}</div>`).join('')}
    <div style="${caps(16, t.capa === 'pb' ? '#999' : t.ac)};margin-top:60px">Quantidades limitadas · Natal 2026</div></div>`);
  return capas[t.capa] + PRODUTOS.map(prod).join('') + fim;
}

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: W, height: H } });
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
for (const [id, t] of Object.entries(ID)) {
  const arq = path.join(root, 'build', `cat-${id}.html`);
  fs.writeFileSync(arq, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}@page{size:${W}px ${H}px;margin:0}body{-webkit-font-smoothing:antialiased}</style></head><body>${paginas(t)}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(OUT, `Gran-Dooces-Catalogo-Natal-${id}.pdf`), width: W + 'px', height: H + 'px', printBackground: true });
  console.log('✓', id, t.nome);
}
await browser.close();
