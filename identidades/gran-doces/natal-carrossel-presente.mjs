// Gran Dooces · carrossel "para quem é o presente" (4:5, 1080×1350): foto em tela cheia, título em serifa clássica
// (Cormorant Garamond) com uma palavra em letra cursiva (Pinyon Script), sombra suave, sem molduras.
// As fotos escolhidas mostram as embalagens (caixa do sino, caixa listrada, caixa carrossel "Boas Festas").
// Fotos: fotos-natal/ (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-carrossel-presente.mjs → saida/carrossel-presente/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'carrossel-presente'); fs.mkdirSync(OUT, { recursive: true });
const F = n => `url(file://${path.join(root, 'fotos-natal', n + '.jpg')})`;
const W = 1080, H = 1350;

// t: título com *palavra* em cursiva; al: center | left | right; pos: posição da foto; z: zoom (%); topo: altura do texto
const slide = ({ foto, pos = 'center', z = 100, t, al = 'center', topo = 96, sub = '', escuro = .55 }) => {
  const html = t.replace(/_(.+?)_/g, '<em>$1</em>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\n/g, '<br>');
  const lado = al === 'center' ? 'left:60px;right:60px' : al === 'left' ? 'left:70px;right:260px' : 'left:260px;right:70px';
  return `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#3A0A0E">
    <div style="position:absolute;inset:0;background:${F(foto)} ${pos}/${z === 100 ? 'cover' : z + '% auto'} no-repeat"></div>
    <div style="position:absolute;inset:0;background:${topo > 600 ? `linear-gradient(0deg,rgba(40,6,9,${escuro}) 0%,rgba(40,6,9,${escuro * .5}) 30%,rgba(40,6,9,0) 48%)` : `linear-gradient(180deg,rgba(40,6,9,${escuro}) 0%,rgba(40,6,9,${escuro * .45}) 26%,rgba(40,6,9,0) 42%)`}"></div>
    <div class="t" style="position:absolute;${lado};top:${topo}px;text-align:${al}">${html}${sub ? `<div class="s">${sub}</div>` : ''}</div>
  </section>`;
};

const SLIDES = [
  ['01-capa', slide({ foto: 'cardapio/mini', pos: 'center 75%', t: 'Tem gente que merece\nmais que um *obrigado*\nneste Natal...', escuro: .6 })],
  ['02-mae', slide({ foto: 'cardapio/chocotone-caixa', pos: 'center 80%', t: 'Pra *mãe*, que faz\na ceia acontecer...', al: 'left' })],
  ['03-equipe', slide({ foto: 'mini-caixa', pos: 'center 100%', t: 'Pra *equipe* que segurou\no ano inteiro com você...', topo: 60 })],
  ['04-anfitriao', slide({ foto: 'cardapio/pistache-largo', pos: '38% center', t: 'Pra quem vai te receber\nna *ceia*...', al: 'right' })],
  ['05-madrinha', slide({ foto: 'pan-chocolate-urso', pos: 'center 70%', t: 'Pra *madrinha*, a avó,\na tia que mima todo mundo...', al: 'center' })],
  ['06-voce', slide({ foto: 'cardapio/recheio-close', pos: 'center 55%', t: 'E pra *você* também,\nque ninguém é de ferro.', al: 'left' })],
  ['07-embalagem', slide({ foto: 'cardapio/embalagem', pos: 'center 30%', t: 'Todos já vão na\n*embalagem* de presente.', sub: 'Inclusa no preço. É só entregar.', escuro: .8, topo: 930 })],
  ['08-cta', slide({ foto: 'pan-pistache', pos: 'center 70%', t: 'Comente _NATAL_\nque eu te mando\no cardápio no direct!', sub: '@grandooces', escuro: .65 })],
];

const FONTES = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Pinyon+Script&display=swap';
const CSS = `*{box-sizing:border-box;margin:0}body{-webkit-font-smoothing:antialiased}
.t{font-family:'Cormorant Garamond';font-weight:500;font-size:76px;line-height:1.08;color:#FFF8F0;letter-spacing:.005em;text-shadow:0 2px 18px rgba(30,4,6,.55),0 1px 3px rgba(30,4,6,.4)}
.t i{font-family:'Pinyon Script';font-style:normal;font-weight:400;font-size:1.22em;line-height:.8;letter-spacing:0;padding:0 .06em}
.t em{font-style:italic;font-weight:600;letter-spacing:.04em}
.t .s{font-size:34px;font-weight:600;letter-spacing:.08em;margin-top:22px;opacity:.95}`;
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const arq = path.join(root, 'build', 'carrossel-presente.html');
fs.writeFileSync(arq, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>${CSS}</style></head><body>${SLIDES.map(s => s[1]).join('')}</body></html>`);
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
for (const [i, el] of (await page.$$('section')).entries()) await el.screenshot({ path: path.join(OUT, SLIDES[i][0] + '.jpg'), type: 'jpeg', quality: 92 });
await browser.close();
console.log('✓', SLIDES.length, 'slides');
