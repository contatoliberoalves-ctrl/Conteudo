// Gran Dooces · stories de divulgação dos panetones de Natal (9:16, 1080×1920), na linguagem do cardápio A
// (estilo MA Doces: foto em tela cheia, ✦ dourado, caixa alta fina em Jost, papel creme no fecho).
// Sem preços (vão no cardápio). Texto só entre 250 e 1580 px, fora das áreas que o Instagram cobre.
// Fotos: fotos-natal/cardapio/*.jpg (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-stories2.mjs → saida/stories-natal-v2/
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'stories-natal-v2'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const F = n => `url(file://${path.join(root, 'fotos-natal', 'cardapio', n + '.jpg')})`;

const WHATS = '(87) 99975-0430', INSTA = '@grandooces';
const URL_WA = 'https://wa.me/5587999750430?text=Ol%C3%A1!%20Quero%20encomendar%20panetones%20de%20Natal';
const W = 1080, H = 1920, OU = '#E2C88C', CR = '#F4EBDD', TX = '#3A2E26', OU2 = '#B89660';
const MAT = JSON.parse(execFileSync('python3', ['-c', `import qrcode,json
q=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,border=0);q.add_data(${JSON.stringify(URL_WA)});q.make(fit=True)
print(json.dumps([[1 if c else 0 for c in r] for r in q.get_matrix()]))`]).toString());
const qr = (px, cor) => { const n = MAT.length; let d = ''; MAT.forEach((r, y) => r.forEach((c, x) => { if (c) d += `M${x} ${y}h1v1h-1z`; })); return `<svg viewBox="0 0 ${n} ${n}" width="${px}" height="${px}" shape-rendering="crispEdges" style="display:block"><path d="${d}" fill="${cor}"/></svg>`; };
const PAPEL = `url(data:image/svg+xml;base64,${Buffer.from(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .42 0 0 0 0 .34 0 0 0 0 .24 0 0 0 .16 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`).toString('base64')})`;
const brilho = (px, cor) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" style="display:block"><path d="M12 0C12.6 8 16 11.4 24 12C16 12.6 12.6 16 12 24C11.4 16 8 12.6 0 12C8 11.4 11.4 8 12 0Z" fill="${cor}"/></svg>`;

const sec = h => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#2A0B10">${h}</section>`;
const foto = (n, pos = 'center', dy = 0) => `<div style="position:absolute;left:0;right:0;top:${dy}px;bottom:${-dy}px;background:#1E0609 ${F(n)} ${pos.split(' ')[0]} bottom/100% auto no-repeat"></div>`;
// escurece o topo para o texto e um pouco o pé para o rodapé
const veu = (ate = 46, forca = .82) => `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1E0609 0%,#1E0609 17%,rgba(30,6,9,.9) 24%,rgba(30,6,9,.55) ${ate - 6}%,rgba(30,6,9,0) ${ate + 4}%,rgba(30,6,9,0) 100%)"></div>`;
const marca = `<div style="position:absolute;left:0;right:0;top:250px;text-align:center;font-family:Jost;font-weight:400;font-size:22px;letter-spacing:.55em;margin-right:-.55em;color:${CR}">GRAN DOOCES</div>`;
const pe = '';
const zap = `<div style="margin-top:26px;text-align:center;font-family:Jost;font-weight:300;font-size:26px;letter-spacing:.04em;color:${CR}">Encomendas pelo WhatsApp <b style="font-weight:500;color:${OU}">${WHATS}</b></div>`;
const filete = (w = 360) => `<div style="position:relative;width:${w}px;height:1px;margin:30px auto 0;background:${OU}"><div style="position:absolute;left:50%;top:-11px;transform:translateX(-50%)">${brilho(22, OU)}</div></div>`;
// bloco central: chamada pequena, título fino grande e uma linha em itálico
const bloco = (chamada, titulo, texto, top = 330) => `<div style="position:absolute;left:90px;right:90px;top:${top}px;text-align:center">
  <div style="font-family:Jost;font-weight:400;font-size:24px;letter-spacing:.42em;margin-right:-.42em;color:${OU}">${chamada}</div>
  <div style="font-family:Jost;font-weight:200;font-size:96px;line-height:1.02;letter-spacing:.01em;color:${CR};margin-top:26px">${titulo}</div>
  ${filete()}
  <div style="font-family:Jost;font-style:italic;font-weight:300;font-size:34px;line-height:1.42;color:${CR};margin-top:30px">${texto}</div>${zap}</div>`;

const STORIES = [
  ['01-encomendas-abertas', sec(`${foto('chocotone-caixa2', 'center 70%')}${veu(48, .86)}${marca}
    <div style="position:absolute;left:0;right:0;top:330px;text-align:center">
      <div style="font-family:Jost;font-weight:100;font-size:184px;line-height:1;color:${OU}">NATAL</div>
      <div style="font-family:Jost;font-weight:100;font-size:184px;line-height:1;color:${OU};margin-top:-6px">2026</div>
      ${filete(620)}
      <div style="font-family:Jost;font-weight:400;font-size:30px;letter-spacing:.42em;margin-right:-.42em;color:${CR};margin-top:32px">ENCOMENDAS ABERTAS</div>
      <div style="font-family:Jost;font-style:italic;font-weight:300;font-size:34px;color:${CR};margin-top:18px">Panetones de Natal, feitos com carinho.</div>${zap}</div>${pe}`)],
  ['02-chocotone', sec(`${foto('recheio-close', '40% center', 110)}${veu(44)}${marca}
    ${bloco('CHOCOTONE RECHEADO · 650 G', 'RECHEIO ATÉ<br>A ÚLTIMA FATIA', 'Chocolate Nobre, Ninho, Kinder<br>ou Ninho com Nutella.')}${pe}`)],
  ['03-pistache', sec(`${foto('pistache-close', '30% center')}${veu(44)}${marca}
    ${bloco('DUBAI E PISTACHE · 650 G', 'PARA QUEM<br>AMA PISTACHE', 'Recheio de pistache e cobertura<br>com grãos de pistache.')}${pe}`)],
  ['04-presente', sec(`${foto('mini-caixa', 'center 60%', 190)}${veu(42)}${marca}
    ${bloco('EMBALAGEM INCLUSA', 'PRONTO PARA<br>PRESENTEAR', 'Embalagem de alto padrão em todos<br>e 10% off a partir de 10 unidades.')}${pe}`)],
  ['05-brinde', sec(`${foto('brinde', 'center 60%')}${veu(44)}${marca}
    ${bloco('BRINDE DE NATAL', 'GANHE UM<br>MINI JESUS', 'Na compra de um panetone de 650 g.')}${pe}`)],
  ['06-encomende', sec(`<div style="position:absolute;inset:0;background:#EEE5D6"></div><div style="position:absolute;inset:0;background:${PAPEL}"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 45%,rgba(255,250,240,.55),rgba(120,95,60,.14))"></div>
    <div style="position:absolute;left:0;right:0;top:250px;text-align:center;font-family:Jost;font-weight:400;font-size:22px;letter-spacing:.55em;margin-right:-.55em;color:${TX}">GRAN DOOCES</div>
    <div style="position:absolute;left:90px;right:90px;top:340px;text-align:center;font-family:Jost;color:${TX}">
      <div style="display:flex;justify-content:center">${brilho(34, OU2)}</div>
      <div style="font-weight:200;font-size:96px;line-height:1.02;margin-top:26px">FAÇA A SUA<br>ENCOMENDA</div>
      <div style="font-style:italic;font-weight:300;font-size:34px;margin-top:26px">Peça o cardápio completo pelo WhatsApp.</div>
      <a href="${URL_WA}" style="display:inline-block;margin-top:56px;padding:22px;border:1px solid ${OU2};background:#F8F2E8">${qr(330, TX)}</a>
      <div style="font-weight:300;font-size:24px;letter-spacing:.06em;margin-top:18px;opacity:.75">Aponte a câmera para o código</div>
      <div style="font-weight:500;font-size:52px;margin-top:40px">${WHATS}</div>
      <div style="font-weight:300;font-size:30px;margin-top:10px">${INSTA}</div>
      <div style="font-weight:300;font-size:26px;margin-top:40px;opacity:.85">Em breve: tortas e outras delícias de Natal.</div></div>`)],
];

const FONTES = 'https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100;0,200;0,300;0,400;0,500;1,300&display=swap';
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const arq = path.join(root, 'build', 'stories-natal-v2.html');
fs.writeFileSync(arq, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}body{-webkit-font-smoothing:antialiased}</style></head><body>${STORIES.map(s => s[1]).join('')}</body></html>`);
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
for (const [i, el] of (await page.$$('section')).entries()) await el.screenshot({ path: path.join(OUT, STORIES[i][0] + '.png') });
await browser.close();
execFileSync('python3', ['-c', `import glob,os
from PIL import Image
for f in glob.glob(os.path.join(${JSON.stringify(OUT)},'*.png')): Image.open(f).convert('RGB').save(f[:-4]+'.jpg',quality=92)`]);
console.log('✓', STORIES.length, 'stories');
