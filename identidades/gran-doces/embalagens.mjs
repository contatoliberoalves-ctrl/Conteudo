// Gran Dooces · PDF rápido das embalagens de Natal (A5, 4 páginas, + 1 se houver fotos só das embalagens).
// Fotos em fotos-natal/ (fora do git). Fotos só das caixas: coloque em fotos-natal/embalagens/*.jpg.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node embalagens.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'embalagens'); fs.mkdirSync(OUT, { recursive: true });

const W = 1240, H = 1759, M = 90;
const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#C9A050', cr: '#FBF1F1', pa: '#FBF4EC', tx: '#2A1216' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const DIR_SO = path.join(root, 'fotos-natal', 'embalagens');
const SO = fs.existsSync(DIR_SO) ? fs.readdirSync(DIR_SO).filter(f => /\.(jpe?g|png)$/i.test(f)).sort().map(f => 'embalagens/' + f) : [];

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.tx}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden;width:${W}px;height:${H}px}
.caps{text-transform:uppercase;letter-spacing:.2em;font-weight:700}
.ft{display:block;object-fit:cover;border-radius:28px}
@page{size:148mm 210mm;margin:0}</style>`;
const img = (f, w, h, pos = 'center') => `<img class="ft" src="${U(f)}" style="width:${w}px;height:${h}px;object-position:${pos}">`;
const rod = (n, cor) => `<div style="position:absolute;left:${M}px;right:${M}px;bottom:56px;display:flex;justify-content:space-between;align-items:center;font-size:20px;color:${cor}">
  <span class="caps" style="letter-spacing:.3em">Gran Dooces · Natal</span><span class="f" style="font-style:italic;font-size:26px">${n}</span></div>`;

const capa = () => `<div class="pg" style="background:${C.vi3};color:${C.cr}">
  <img src="${U('cardapio/embalagem.jpg')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(63,6,16,0) 35%,rgba(63,6,16,.85) 62%,${C.vi3} 80%)"></div>
  <div style="position:absolute;left:${M}px;right:${M}px;bottom:120px">
    <div class="caps" style="font-size:24px;color:${C.ou};letter-spacing:.34em">Gran Dooces · Natal</div>
    <div class="f" style="font-weight:900;font-size:150px;line-height:.9;margin-top:24px">Nossas<br><i style="font-weight:600;color:${C.ou}">embalagens</i></div>
    <div style="font-size:32px;line-height:1.4;color:#F3DADD;margin-top:32px;max-width:900px">Cada panetone sai pronto para presentear. Conheça as caixas deste Natal.</div>
    <div style="display:flex;gap:14px;margin-top:40px;flex-wrap:wrap">${['Caixa Sino', 'Caixa Carrossel', 'Caixa Mini'].map(t => `<span style="font-size:24px;font-weight:700;padding:14px 24px;border-radius:999px;border:2px solid rgba(232,207,149,.6)">${t}</span>`).join('')}</div>
  </div></div>`;

const produto = ({ n, etq, nome, sub, txt, fotos, fundo = C.pa, escuro = false }) => {
  const cor = escuro ? C.cr : C.tx, dest = escuro ? C.ou : C.vi;
  return `<div class="pg" style="background:${fundo};color:${cor}">
  <div style="position:absolute;left:${M}px;right:${M}px;top:${M}px">
    <div class="caps" style="font-size:22px;color:${C.ou2};letter-spacing:.32em">${etq}</div>
    <div class="f" style="font-weight:900;font-size:110px;line-height:.95;color:${dest};margin-top:16px">${nome}</div>
    <div class="f" style="font-style:italic;font-size:38px;margin-top:14px;opacity:.85">${sub}</div>
  </div>
  <div style="position:absolute;left:${M}px;right:${M}px;top:400px">${fotos}</div>
  <div style="position:absolute;left:${M}px;right:${M}px;bottom:130px;font-size:30px;line-height:1.45;${escuro ? 'color:#F3DADD' : 'color:#5A4448'}">${txt}</div>
  ${rod(n, escuro ? C.ou : C.vi)}</div>`;
};
const L = W - 2 * M; // 1060
const dupla = (a, b, h = 1060, pa = 'center', pb = 'center') => `<div style="display:flex;gap:24px">${img(a, (L - 24) * .58, h, pa)}${img(b, (L - 24) * .42, h, pb)}</div>`;

const PG = [
  ['1-capa', capa],
  ['2-caixa-sino', () => produto({ n: '02', etq: 'Embalagem 01', nome: 'Caixa Sino', sub: 'cinza perolado com sino dourado',
    fotos: dupla('pan-chocolate-caixa.jpg', 'cardapio/chocotone-caixa.jpg', 1060, '50% 50%', '25% 50%'),
    txt: 'Caixa com alça, estampa clássica e o sino de Natal no centro. Elegante e discreta, boa para presentes de empresa.' })],
  ['3-caixa-carrossel', () => produto({ n: '03', etq: 'Embalagem 02', nome: 'Caixa Carrossel', sub: '“Boas Festas”, vermelho e creme', fundo: C.vi3, escuro: true,
    fotos: `${img('cardapio/pistache-largo.jpg', L, 640, '50% 55%')}<div style="display:flex;gap:24px;margin-top:24px">${img('cardapio/dubai.jpg', (L - 24) / 2, 400, '50% 30%')}${img('cardapio/embalagem.jpg', (L - 24) / 2, 400, '40% 35%')}</div>`,
    txt: 'Ilustração de carrossel com cortinas e cavalinhos, cheia de detalhe. A caixa mais festiva da linha.' })],
  ['4-caixa-mini', () => produto({ n: '04', etq: 'Embalagem 03', nome: 'Caixa Mini', sub: 'listrada com visor “Feliz Natal”',
    fotos: img('mini-caixa.jpg', L, 1060, '50% 60%'),
    txt: 'Listras vermelhas e brancas, alça e janela para o panetone aparecer. Ideal para lembrancinhas e kits.' })],
];
if (SO.length) {
  const n = SO.length, cols = n <= 2 ? n : 2, rows = Math.ceil(n / cols), g = 24;
  const w = (L - g * (cols - 1)) / cols, h = Math.min(560, (1100 - g * (rows - 1)) / rows);
  PG.push(['5-so-embalagens', () => produto({ n: '05', etq: 'Só as caixas', nome: 'As embalagens', sub: 'vistas de perto',
    fotos: `<div style="display:flex;flex-wrap:wrap;gap:${g}px">${SO.map(f => img(f, w, h)).join('')}</div>`,
    txt: 'Encomende pelo WhatsApp da Gran Dooces.' })]);
}

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
const arq = path.join(root, 'build', 'embalagens.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
const abrir = async html => { fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${html}</body></html>`); await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); };
await page.setViewportSize({ width: W, height: H });
for (const [nome, fn] of PG) { await abrir(fn()); await page.screenshot({ path: path.join(OUT, nome + '.png') }); console.log('✓', nome); }
const Z = (148 * 96 / 25.4) / W;
await abrir(PG.map(([, fn]) => `<div style="zoom:${Z};break-after:page">${fn()}</div>`).join(''));
await page.pdf({ path: path.join(OUT, 'Gran-Dooces-Embalagens-de-Natal.pdf'), width: '148mm', height: '210mm', printBackground: true });
console.log('✓ PDF', PG.length, 'páginas');
await browser.close();
