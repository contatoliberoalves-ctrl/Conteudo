// Kit final de Natal da Gran Dooces (escolhido em 03/12/2026): só as peças aprovadas, em folhas A4 no tamanho real
// e um resumo em PDF para apresentar.
//   Selos vermelho e verde 7 × 7 cm (brownie e panetone) · Torta bordô 9 cm (GD, Gran Dooces e @) e sabor creme/bordô
//   Sacola horizontal 12 × 9 cm (creme e bordô) · Lacre bordô · Tag de cordão creme com letras bordô
//   Biscoitos de Brownie 10 × 7 cm (selo bordô)
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-kit-final.mjs
// Saída: saida/natal-kit-final/ (Kit-Final-Resumo.pdf, Kit-Final-Folhas-A4.pdf, Impressao-ADESIVO.pdf,
// Impressao-PAPEL-sem-adesivo-gramatura-maior.pdf (só a tag de cordão) e PNGs de cada folha).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { C, HEAD, gd, estrela, r, sabor, bordo, B, V, G, O, K } from './natal-pecas.mjs';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'natal-kit-final'), BUILD = path.join(root, 'build');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(BUILD, { recursive: true });

const BEGE = '#FBF3E6', ARROBA = '@grandooces';
const OUROG = 'linear-gradient(120deg,#a8813d 0%,#e9cf8e 35%,#fff0c8 48%,#c9a35b 62%,#9c7533 100%)';
const ouroTxt = `background:${OUROG};-webkit-background-clip:text;background-clip:text;color:transparent`;
const corte = 'box-shadow:0 0 0 .25mm #d9c9b0';
let n = 0;
const arcoTxt = (txt, cor, tam, raio, esp, baixo = false) => { const id = 'k' + (++n);
  const d = baixo ? `M${200 - raio},200 A${raio},${raio} 0 0,0 ${200 + raio},200` : `M${200 - raio},200 A${raio},${raio} 0 0,1 ${200 + raio},200`;
  return `<svg viewBox="0 0 400 400" style="position:absolute;inset:0;width:100%;height:100%"><defs><path id="${id}" d="${d}"/></defs>
    <text fill="${cor}" font-family="DM Sans" font-weight="700" font-size="${tam}" letter-spacing="${esp}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${txt}</textPath></text></svg>`; };

// ---------- Peças novas ----------
// Torta: o símbolo do adesivo bordô da torta, maior, só com GD, Gran Dooces e o @.
const torta = d => `<div style="width:${d}mm;height:${d}mm;border-radius:50%;background:radial-gradient(circle at 50% 35%,#6c1428 0%,${B.bordo} 55%,${B.bordoEsc} 100%);position:relative;flex:none">
  <div style="position:absolute;inset:${d * .035}mm;border-radius:50%;border:${d * .01}mm solid ${B.ouro}"></div>
  <div style="position:absolute;inset:${d * .2}mm;border-radius:50%;border:${d * .004}mm solid ${B.ouro};opacity:.6"></div>
  ${arcoTxt('GRAN DOOCES', B.ouro, 26, 146, 10)}${arcoTxt('@GRANDOOCES', B.ouro, 18, 167, 5, true)}
  <div style="position:absolute;left:${d * .06}mm;top:50%;transform:translateY(-50%)">${estrela(d * .035, B.ouro)}</div>
  <div style="position:absolute;right:${d * .06}mm;top:50%;transform:translateY(-50%)">${estrela(d * .035, B.ouro)}</div>
  <div style="position:absolute;inset:0;display:grid;place-items:center"><span class="f" style="font-weight:800;font-size:${d * .3}mm;line-height:1.2;letter-spacing:-.04em;color:${B.branco};padding:0 1mm">G<i style="display:inline-block;padding:0 .16em 0 .04em;margin:0 -.16em 0 -.04em;font-weight:600;${ouroTxt}">D</i></span></div></div>`;
// Sabor da torta: fundo bege, letras bordô, com espaço para o sabor e a data de validade (escritos à mão).
const saborBege = (w, h) => { const cor = B.bordo, rot = `font-weight:700;font-size:${h * .1}mm;letter-spacing:.2em;color:${cor};white-space:nowrap`;
  const linha = `flex:1;border-bottom:.3mm solid ${cor};opacity:.8`;
  return `<div style="width:${w}mm;height:${h}mm;border-radius:${h * .2}mm;background:${BEGE};display:flex;align-items:center;gap:${h * .16}mm;padding:0 ${h * .22}mm;flex:none;${corte}">
  ${gd(h * .4, cor, cor)}<div style="flex:1;display:flex;flex-direction:column;gap:${h * .1}mm">
    <div style="display:flex;align-items:flex-end;gap:1.2mm;height:${h * .3}mm"><span style="${rot}">SABOR</span><span style="${linha}"></span></div>
    <div style="display:flex;align-items:flex-end;gap:1.2mm;height:${h * .26}mm"><span style="${rot}">VALIDADE</span>
      ${[0, 1, 2].map(i => `${i ? `<span style="${rot};letter-spacing:0;opacity:.8">/</span>` : ''}<span style="${linha}"></span>`).join('')}</div>
    <div style="font-weight:700;font-size:${h * .085}mm;letter-spacing:.06em;color:${cor};opacity:.85">${ARROBA}</div></div></div>`; };
// Sacola horizontal (12 × 9): versão bege com letras bordô e versão bordô com dourado.
const sacola = (w, h, claro) => { const bg = claro ? BEGE : B.bordo, cor = claro ? B.bordo : B.branco, aro = claro ? B.bordo : B.ouro;
  const dourado = claro ? `color:${B.bordo}` : ouroTxt;
  return `<div style="width:${w}mm;height:${h}mm;border-radius:${h * .07}mm;background:${bg};position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;${claro ? corte : ''}">
    <div style="position:absolute;inset:${h * .06}mm;border-radius:${h * .045}mm;border:${h * .007}mm solid ${aro};opacity:.85"></div>
    <span class="f" style="font-weight:800;font-size:${h * .25}mm;line-height:1.15;letter-spacing:-.04em;color:${cor};padding:0 1mm">G<i style="display:inline-block;padding:0 .16em 0 .04em;margin:0 -.16em 0 -.04em;font-weight:600;${dourado}">D</i></span>
    <div class="f" style="font-weight:900;font-size:${h * .15}mm;letter-spacing:-.03em;color:${cor};line-height:1">Gran Dooces</div>
    <div class="s" style="font-size:${h * .17}mm;line-height:1.4;${dourado};padding:0 2mm;margin:.12em 0 .02em">Feliz Natal</div>
    <div style="font-weight:700;font-size:${h * .055}mm;letter-spacing:.12em;color:${cor};opacity:.9">${ARROBA}</div></div>`; };
// Tag de cordão: bege com letras bordô.
const tag = (w, h) => `<div style="width:${w}mm;height:${h}mm;border-radius:${w * .08}mm;background:${BEGE};position:relative;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${h * .02}mm;${corte}">
  <div style="position:absolute;top:${h * .05}mm;left:50%;transform:translateX(-50%);width:${w * .11}mm;height:${w * .11}mm;border-radius:50%;background:#fff;box-shadow:0 0 0 .3mm ${B.bordo}"></div>
  <div style="position:absolute;inset:${w * .06}mm;top:${h * .14}mm;border-radius:${w * .05}mm;border:${w * .007}mm solid ${B.bordo};opacity:.8"></div>
  <span class="f" style="font-weight:800;font-size:${w * .3}mm;line-height:1;letter-spacing:-.04em;color:${B.bordo};margin-top:${h * .08}mm">G<i style="display:inline-block;padding:0 .16em 0 .04em;margin:0 -.16em 0 -.04em;font-weight:600">D</i></span>
  <div class="s" style="font-size:${w * .19}mm;line-height:1.1;color:${B.bordo};white-space:nowrap">Feliz Natal</div>
  <div style="font-weight:700;font-size:${w * .065}mm;letter-spacing:.08em;color:${B.bordo};margin-top:${h * .03}mm">${ARROBA}</div></div>`;
// Biscoitos de Brownie: o selo do brownie em bordô, retangular na horizontal (10 × 7).
const biscoito = (w, h) => `<div style="width:${w}mm;height:${h}mm;border-radius:${h * .1}mm;background:${B.bordo};position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none">
  <div style="position:absolute;inset:${h * .045}mm;border-radius:${h * .075}mm;border:${h * .014}mm solid ${B.ouro}"></div>
  <div style="position:absolute;inset:${h * .13}mm;border-radius:${h * .05}mm;border:${h * .006}mm solid ${B.ouro};opacity:.75"></div>
  <div style="font-weight:700;font-size:${h * .065}mm;letter-spacing:.42em;margin-right:-.42em;color:${B.ouro}">GRAN DOOCES</div>
  <span class="f" style="font-weight:800;font-size:${h * .32}mm;line-height:1.1;letter-spacing:-.04em;color:${B.ouro};margin-top:${h * .02}mm;padding:0 1mm">G<i style="display:inline-block;padding:0 .16em 0 .04em;margin:0 -.16em 0 -.04em;font-weight:600;color:${B.branco}">D</i></span>
  <div class="f" style="font-style:italic;font-weight:500;font-size:${h * .12}mm;line-height:1;color:${B.branco}">Biscoitos de Brownie</div></div>`;

const P = {
  seloV: () => r.selo(70, V, O, K), seloG: () => r.selo(70, G, O, K), torta: () => torta(90), sabor: () => saborBege(70, 25),
  sacolaC: () => sacola(120, 90, true), sacolaB: () => sacola(120, 90, false), lacre: () => bordo.lacre(120, 25), tag: () => tag(55, 85), biscoito: () => biscoito(100, 70),
};
const rep = (k, f) => Array.from({ length: k }, f);

// ---------- Folhas A4 (margem 8 mm, 4 mm entre peças), em colunas ----------
const FOLHAS = [
  ['01-selo-vermelho-7cm', 'Selo vermelho 7 × 7 cm · brownie e panetone', [rep(3, P.seloV), rep(3, P.seloV)]],
  ['02-selo-verde-7cm', 'Selo verde 7 × 7 cm · brownie e panetone', [rep(3, P.seloG), rep(3, P.seloG)]],
  ['03-torta-10cm-e-sabor', 'Torta 9 cm (tampa da caixa de acrílico) e sabor 7 × 2,5 cm', [rep(2, P.torta), rep(9, P.sabor)]],
  ['04-sacola-bege-e-tags', 'Sacola bege 12 × 9 cm e tag de cordão 5,5 × 8,5 cm', [rep(3, P.sacolaC), rep(3, P.tag)]],
  ['05-sacola-bordo-e-tags', 'Sacola bordô 12 × 9 cm e tag de cordão 5,5 × 8,5 cm', [rep(3, P.sacolaB), rep(3, P.tag)]],
  ['06-lacre-bordo-e-tags', 'Lacre bordô 12 × 2,5 cm e tag de cordão 5,5 × 8,5 cm', [rep(9, P.lacre), rep(3, P.tag)]],
  ['07-biscoitos-de-brownie-10x7', 'Biscoitos de Brownie 10 × 7 cm e tag de cordão 5,5 × 8,5 cm', [rep(3, P.biscoito), rep(3, P.tag)]],
];
const folha = ([, titulo, cols]) => `<section style="width:210mm;height:297mm;position:relative;overflow:hidden;background:#fff;page-break-after:always">
  <div style="position:absolute;left:8mm;top:8mm;right:8mm;bottom:12mm;display:flex;gap:4mm;align-items:flex-start">
    ${cols.map(c => `<div style="display:flex;flex-direction:column;gap:4mm">${c.join('')}</div>`).join('')}</div>
  <div style="position:absolute;left:8mm;right:8mm;bottom:4mm;display:flex;justify-content:space-between;font-size:2.6mm;font-weight:700;color:#9a8a78"><span>Gran Dooces · Natal 2026 · ${titulo}</span><span>imprimir em 100% (tamanho real)</span></div></section>`;

// ---------- Resumo para apresentar ----------
const PAPEL = '#FBF5EC';
const item = (html, letra, nome, medida, z) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3mm">
  <div style="display:grid;place-items:center;zoom:${z}">${html}</div>
  <div style="text-align:center;line-height:1.35"><span style="font-weight:700;font-size:3.3mm;color:${B.bordo}">${letra} · </span><span style="font-weight:700;font-size:3.3mm;color:${C.cacau}">${nome}</span><br><span style="font-size:2.9mm;color:${C.cacau};opacity:.7">${medida}</span></div></div>`;
let pg = 1;
const pagina = (titulo, sub, desc, itens, cols = 2) => `<section style="width:210mm;height:297mm;position:relative;overflow:hidden;background:${PAPEL};page-break-after:always">
  <div style="position:absolute;left:18mm;right:18mm;top:16mm">
    <div style="display:flex;align-items:baseline;gap:4mm"><div class="f" style="font-weight:900;font-size:13mm;line-height:1;letter-spacing:-.03em;color:${B.bordo}">${titulo}</div>
      <div class="s" style="font-size:10mm;line-height:1;color:${C.verde}">${sub}</div></div>
    <div style="font-size:3.7mm;line-height:1.55;color:${C.cacau};margin-top:3mm;max-width:160mm">${desc}</div></div>
  <div style="position:absolute;left:18mm;right:18mm;top:58mm;bottom:22mm;display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:12mm 8mm;align-content:start">${itens.join('')}</div>
  <div style="position:absolute;left:18mm;right:18mm;bottom:10mm;display:flex;justify-content:space-between;font-size:2.8mm;font-weight:700;letter-spacing:.2em;color:${C.cacau};opacity:.7"><span>GRAN DOOCES · KIT DE NATAL 2026</span><span>@GRANDOOCES · ${String(pg++).padStart(2, '0')}</span></div></section>`;
const RESUMO = [
  pagina('Brownie', 'e panetone', 'Os dois selos da linha do brownie, agora em 7 × 7 cm. Servem para a embalagem do brownie e para a caixa do panetone. O Biscoitos de Brownie segue o mesmo selo, em bordô e retangular.', [
    item(P.seloV(), 'A', 'Selo vermelho', '7 × 7 cm · folha 01', .92), item(P.seloG(), 'B', 'Selo verde', '7 × 7 cm · folha 02', .92),
    `<div style="grid-column:1/-1">${item(P.biscoito(), 'C', 'Biscoitos de Brownie', '10 × 7 cm · folha 07', 1)}</div>`]),
  pagina('Torta', 'caixa de acrílico', 'O mesmo símbolo bordô da torta, em 9 cm (6 por folha A4), só com o GD, o nome Gran Dooces e o @. A etiqueta de sabor vai na lateral, em bege com letras bordô, para escrever à mão.', [
    `<div style="grid-column:1/-1">${item(P.torta(), 'A', 'Torta bordô', '9 cm · folha 03', 1)}</div>`,
    `<div style="grid-column:1/-1">${item(P.sabor(), 'B', 'Sabor bege', '7 × 2,5 cm · folha 03', 1.2)}</div>`]),
  pagina('Sacola', 'e acabamentos', 'Etiqueta da sacola na horizontal, em bege com letras bordô e em bordô com dourado. Para fechar a sacola ou a caixa, o lacre bordô; no cordão, a tag bege com letras bordô (fure com furador de 6 mm).', [
    item(P.sacolaC(), 'A', 'Sacola bege', '12 × 9 cm · folha 04', .62), item(P.sacolaB(), 'B', 'Sacola bordô', '12 × 9 cm · folha 05', .62),
    item(P.lacre(), 'C', 'Lacre bordô', '12 × 2,5 cm · folha 06', .62), item(P.tag(), 'D', 'Tag de cordão bege', '5,5 × 8,5 cm · folhas 04 a 07', .8)]),
];

// ---------- Impressão: 1 arte por folha A4, o máximo de cópias (peças giradas quando cabe mais) ----------
const GAP = 4, MW = 194, MH = 281; // área útil com margem de 8 mm
// grade simples (cols × rows) ou colmeia para círculos (linhas alternadas deslocadas)
const grade = (w, h, girar = false) => { const [W, H] = girar ? [h, w] : [w, h];
  const cols = Math.floor((MW + GAP) / (W + GAP)), rows = Math.floor((MH + GAP) / (H + GAP)), pos = [];
  const ox = (MW - (cols * W + (cols - 1) * GAP)) / 2, oy = (MH - (rows * H + (rows - 1) * GAP)) / 2;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) pos.push([ox + i * (W + GAP), oy + j * (H + GAP)]);
  return { W, H, pos }; };
const colmeia = d => { const p = d + GAP, dy = Math.sqrt(p * p - (p / 2) ** 2), cols = Math.floor((MW - p / 2 + GAP) / p), rows = Math.floor((MH - d) / dy) + 1, pos = [];
  const ox = (MW - (cols * p - GAP + p / 2)) / 2, oy = (MH - ((rows - 1) * dy + d)) / 2;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) pos.push([ox + i * p + (j % 2) * p / 2, oy + j * dy]);
  return { W: d, H: d, pos }; };
const IMPRESSAO = [
  ['01-selo-vermelho-7cm', 'Selo vermelho 7 × 7 cm', P.seloV, colmeia(70)],
  ['02-selo-verde-7cm', 'Selo verde 7 × 7 cm', P.seloG, colmeia(70)],
  ['03-torta-9cm', 'Torta bordô 9 cm', P.torta, grade(90, 90)],
  ['04-sabor-torta', 'Sabor e validade 7 × 2,5 cm', P.sabor, grade(70, 25)],
  ['05-sacola-bege', 'Sacola bege 12 × 9 cm', P.sacolaC, grade(120, 90, true), true],
  ['06-sacola-bordo', 'Sacola bordô 12 × 9 cm', P.sacolaB, grade(120, 90, true), true],
  ['07-lacre-bordo', 'Lacre bordô 12 × 2,5 cm', P.lacre, grade(120, 25, true), true],
  ['08-tag-cordao', 'Tag de cordão 5,5 × 8,5 cm', P.tag, grade(55, 85)],
  ['09-biscoitos-de-brownie', 'Biscoitos de Brownie 10 × 7 cm', P.biscoito, grade(100, 70, true), true],
];
// Peças giradas: o rotate() do CSS sai com defeito no PDF (cantos e faixas cortados), então a peça é renderizada sozinha
// em 600 dpi, girada como imagem e posta na folha já deitada.
const GIRADAS = {};
const folhaImp = ([id, titulo, f, { W, H, pos }, girar]) => `<section style="width:210mm;height:297mm;position:relative;overflow:hidden;background:#fff;page-break-after:always">
  ${pos.map(([x, y]) => `<div style="position:absolute;left:${8 + x}mm;top:${8 + y}mm;width:${W}mm;height:${H}mm">${girar
    ? `<img src="file://${GIRADAS[id]}" style="display:block;width:${W}mm;height:${H}mm">` : f()}</div>`).join('')}
  <div style="position:absolute;left:8mm;right:8mm;bottom:2.5mm;display:flex;justify-content:space-between;font-size:2.4mm;font-weight:700;color:#9a8a78"><span>Gran Dooces · Natal 2026 · ${titulo} · ${pos.length} por folha</span><span>imprimir em 100% (tamanho real)</span></div></section>`;

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
for (const [id, , f, { W, H }, girar] of IMPRESSAO) {
  if (!girar) continue;
  const pg = await browser.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 600 / 96 });
  await pg.setContent(`<!doctype html><html><head>${HEAD}</head><body style="background:transparent"><div id="p" style="display:inline-block;padding:1mm">${f()}</div></body></html>`);
  await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
  const tmp = path.join(BUILD, `girar-${id}.png`), out = path.join(BUILD, `girada-${id}.png`);
  await (await pg.$('#p > div')).screenshot({ path: tmp, omitBackground: true });
  execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).rotate(-90,expand=True).save(sys.argv[2])', tmp, out]);
  GIRADAS[id] = out; await pg.close();
}
// A tag de cordão vai em papel sem adesivo, de gramatura maior; todo o resto é adesivo.
const IMP_ADESIVO = IMPRESSAO.filter(x => x[0] !== '08-tag-cordao'), IMP_PAPEL = IMPRESSAO.filter(x => x[0] === '08-tag-cordao');
const LISTAS = { folhas: FOLHAS, adesivo: IMP_ADESIVO, papel: IMP_PAPEL };
for (const [nome, secs, png] of [['Kit-Final-Resumo', RESUMO, 'resumo'], ['Kit-Final-Folhas-A4', FOLHAS.map(folha), 'folhas'],
  ['Impressao-ADESIVO', IMP_ADESIVO.map(folhaImp), 'adesivo'], ['Impressao-PAPEL-sem-adesivo-gramatura-maior', IMP_PAPEL.map(folhaImp), 'papel']]) {
  const arq = path.join(BUILD, nome + '.html');
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}<style>section:last-child{page-break-after:auto}</style></head><body>${secs.join('')}</body></html>`);
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: png === 'resumo' ? 1.5 : 300 / 96 });
  await page.goto('file://' + arq); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(600);
  await page.pdf({ path: path.join(OUT, `Gran-Dooces-Natal-${nome}.pdf`), width: '210mm', height: '297mm', printBackground: true });
  const dir = path.join(OUT, png); fs.mkdirSync(dir, { recursive: true });
  const els = await page.$$('section');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(dir, LISTAS[png] ? LISTAS[png][i][0] + '.png' : String(i + 1).padStart(2, '0') + '.png') });
  // confere se alguma coluna passou da folha
  const fora = await page.evaluate(() => [...document.querySelectorAll('section')].map((s, i) => { const b = s.getBoundingClientRect(); return [...s.querySelectorAll('section>div>div')].some(c => c.getBoundingClientRect().bottom > b.bottom - 40 || c.getBoundingClientRect().right > b.right - 25) ? i + 1 : 0; }).filter(Boolean));
  if (fora.length) console.log('⚠ passou da margem:', nome, fora);
  await page.close();
  console.log('✓', nome, els.length, 'páginas');
}
await browser.close();
