// Gran Dooces · Natal: posts, carrossel, story e catálogo com as fotos reais dos produtos (fotos-natal/, fora do git).
// Linha de alto padrão: a foto é o centro; texto curto em Fraunces, versaletes espaçados em DM Sans, creme e bordô.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-insta.mjs → saida/natal-insta/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'natal-insta'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

const C = { creme: '#F7EFE4', papel: '#FBF7F1', bordo: '#5A1022', bordoEsc: '#2E0810', ouro: '#C9A35B', tinta: '#2A1A14', cinza: '#7A6A60' };
const F = n => 'file://' + path.join(root, 'fotos-natal', n + '.jpg');
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..900,0;1,9..144,300..700,0&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}
.f{font-family:Fraunces,serif}.caps{text-transform:uppercase;letter-spacing:.34em;font-weight:500}
.pg{position:relative;overflow:hidden}</style>`;
const marca = (cor, px = 22) => `<div class="caps" style="font-size:${px}px;color:${cor};letter-spacing:.5em;margin-right:-.5em">Gran Dooces</div>`;
const fio = cor => `<div style="width:56px;height:1px;background:${cor};margin:26px auto"></div>`;

// A · foto inteira, véu escuro só embaixo, marca discreta no alto.
const fotoCheia = (w, h, foto, pos, titulo, linha, { kicker } = {}) => `<div class="pg" style="width:${w}px;height:${h}px;background:#111 url(${F(foto)}) ${pos}/cover">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,6,8,.45) 0%,rgba(20,6,8,0) 18%,rgba(20,6,8,0) 55%,rgba(20,6,8,.78) 100%)"></div>
  <div style="position:absolute;top:64px;left:0;right:0;text-align:center">${marca(C.creme)}</div>
  <div style="position:absolute;left:0;right:0;bottom:${h > 1400 ? 220 : 96}px;text-align:center;color:${C.creme}">
    ${kicker ? `<div class="caps" style="font-size:20px;color:${C.ouro};margin-bottom:18px">${kicker}</div>` : ''}
    <div class="f" style="font-style:italic;font-weight:400;font-size:${titulo.length > 22 ? 70 : 86}px;line-height:1.05;letter-spacing:-.01em">${titulo}</div>
    ${linha ? `${fio('rgba(247,239,228,.6)')}<div class="caps" style="font-size:19px;opacity:.9">${linha}</div>` : ''}</div></div>`;

// B · moldura de papel: a foto como uma peça de galeria, texto pequeno embaixo.
const moldura = (w, h, foto, pos, titulo, linha) => `<div class="pg" style="width:${w}px;height:${h}px;background:${C.papel}">
  <div style="position:absolute;left:70px;right:70px;top:70px;bottom:250px;background:url(${F(foto)}) ${pos}/cover"></div>
  <div style="position:absolute;left:0;right:0;bottom:70px;text-align:center;color:${C.tinta}">
    <div class="f" style="font-style:italic;font-weight:400;font-size:54px;line-height:1.1">${titulo}</div>
    <div class="caps" style="font-size:17px;color:${C.cinza};margin-top:18px">${linha}</div></div></div>`;

// C · página de texto (fechamento do carrossel), bordô liso.
const texto = (w, h, titulo, linhas, rodape) => `<div class="pg" style="width:${w}px;height:${h}px;background:${C.bordo};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${C.creme}">
  <div style="position:absolute;top:64px;left:0;right:0">${marca(C.ouro)}</div>
  <div class="f" style="font-style:italic;font-weight:400;font-size:84px;line-height:1.08">${titulo}</div>
  ${fio(C.ouro)}${linhas.map(l => `<div style="font-size:30px;line-height:1.6;opacity:.92">${l}</div>`).join('')}
  ${rodape ? `<div class="caps" style="position:absolute;bottom:70px;left:0;right:0;font-size:18px;color:${C.ouro}">${rodape}</div>` : ''}</div>`;

// Catálogo: produto (foto em cima, ficha embaixo) e capa.
const ficha = (foto, pos, nome, desc, preco, n) => `<div class="pg" style="width:1080px;height:1350px;background:${C.papel}">
  <div style="position:absolute;left:0;right:0;top:0;height:930px;background:url(${F(foto)}) ${pos}/cover"></div>
  <div style="position:absolute;left:90px;right:90px;top:1000px;color:${C.tinta}">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="caps" style="font-size:17px;color:${C.ouro}">Natal · ${String(n).padStart(2, '0')}</div>${marca(C.cinza, 15)}</div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:30px;margin-top:22px">
      <div><div class="f" style="font-weight:400;font-size:62px;line-height:1.05">${nome}</div>
        <div style="font-size:24px;line-height:1.5;color:${C.cinza};margin-top:14px;max-width:560px">${desc}</div></div>
      <div class="f" style="font-weight:400;font-size:46px;white-space:nowrap;color:${C.bordo}">${preco}</div></div></div></div>`;

const P = [];
const add = (pasta, nome, w, h, html) => P.push({ pasta, nome, w, h, html });
// Posts de feed (4:5)
add('posts', '01-panetone-pistache', 1080, 1350, fotoCheia(1080, 1350, 'pan-pistache', 'center 60%', 'Panetone artesanal', 'Encomendas de Natal', { kicker: 'Natal 2026' }));
add('posts', '02-recheio', 1080, 1350, moldura(1080, 1350, 'recheio', 'center', 'Recheado até o fim.', 'Gran Dooces · Natal 2026'));
add('posts', '03-pronto-para-presentear', 1080, 1350, moldura(1080, 1350, 'mini-caixa', 'center 55%', 'Pronto para presentear.', 'Encomendas abertas'));
add('posts', '04-chocolate', 1080, 1350, moldura(1080, 1350, 'pan-chocolate-caixa', 'center 62%', 'Chocolate, do topo ao miolo.', 'Gran Dooces · Natal 2026'));
// Carrossel "Encomendas de Natal"
add('carrossel', '1', 1080, 1350, fotoCheia(1080, 1350, 'pan-chocolate-urso', 'center 55%', 'Natal Gran Dooces', 'Arraste', { kicker: 'Encomendas abertas' }));
add('carrossel', '2', 1080, 1350, moldura(1080, 1350, 'pan-pistache', 'center 62%', 'Pistache', 'Cobertura cremosa e pistache picado'));
add('carrossel', '3', 1080, 1350, moldura(1080, 1350, 'recheio', 'center', 'Chocolate', 'Recheio generoso, cobertura com granulado'));
add('carrossel', '4', 1080, 1350, moldura(1080, 1350, 'gotas-corte', 'center 55%', 'Gotas de chocolate', 'Massa macia, gotas em cada fatia'));
add('carrossel', '5', 1080, 1350, moldura(1080, 1350, 'mini-caixa', 'center 55%', 'Mini panetone', 'Na caixa, pronto para presentear'));
add('carrossel', '6', 1080, 1350, texto(1080, 1350, 'Faça a sua<br>encomenda', ['Quantidades limitadas para o Natal.', 'Chame no direct.'], 'Gran Dooces · Confeitaria'));
// Story
add('stories', 'encomendas-abertas', 1080, 1920, fotoCheia(1080, 1920, 'pan-chocolate-urso', 'center 50%', 'Encomendas abertas', 'Panetones artesanais · Natal 2026'));
add('stories', 'recheio', 1080, 1920, fotoCheia(1080, 1920, 'recheio', 'center', 'Recheado até o fim', 'Chame no direct'));
// Catálogo (PDF)
const CAT = [
  fotoCheia(1080, 1350, 'pan-chocolate-urso', 'center 55%', 'Catálogo de Natal', 'Panetones artesanais', { kicker: 'Natal 2026' }),
  ficha('pan-pistache', 'center 60%', 'Panetone de pistache', 'Cobertura cremosa de pistache com pistache picado.', 'R$ 00,00', 1),
  ficha('pan-chocolate-caixa', 'center 62%', 'Panetone de chocolate', 'Cobertura de chocolate com granulado.', 'R$ 00,00', 2),
  ficha('gotas-corte', 'center 55%', 'Panetone gotas', 'Massa macia com gotas de chocolate.', 'R$ 00,00', 3),
  ficha('mini-caixa', 'center 55%', 'Mini panetone', 'Individual, na caixa de presente.', 'R$ 00,00', 4),
  texto(1080, 1350, 'Como<br>encomendar', ['Escolha os sabores e as quantidades.', 'Chame no direct para combinar', 'a data de retirada ou entrega.'], 'Gran Dooces · Confeitaria'),
];

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
for (const p of P) {
  fs.mkdirSync(path.join(OUT, p.pasta), { recursive: true });
  const arq = path.join(root, 'build', 'natal-insta.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${p.html}</body></html>`);
  await page.setViewportSize({ width: p.w, height: p.h });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, p.pasta, p.nome + '.png') });
  console.log('✓', p.pasta, p.nome);
}
const arq = path.join(root, 'build', 'natal-catalogo-fotos.html');
fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}<style>@page{size:1080px 1350px;margin:0}.pg{page-break-after:always}</style></head><body>${CAT.join('')}</body></html>`);
await page.setViewportSize({ width: 1080, height: 1350 });
await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: path.join(OUT, 'Gran-Dooces-Catalogo-Natal-Panetones.pdf'), width: '1080px', height: '1350px', printBackground: true });
console.log('✓ catálogo');
await browser.close();
