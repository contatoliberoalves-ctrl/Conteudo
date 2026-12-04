// Gran Dooces · carrossel do Instagram dos panetones de Natal (4:5, 1080×1350), na linguagem do cardápio A e dos stories
// (estilo MA Doces: foto em tela cheia, ✦ dourado, caixa alta fina em Jost, papel creme no fecho).
// Sem preços (vão no cardápio).
// Fotos: fotos-natal/cardapio/*.jpg (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-carrossel2.mjs → saida/carrossel-natal-v2/
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'carrossel-natal-v2'); fs.mkdirSync(OUT, { recursive: true });
const F = n => `url(file://${path.join(root, 'fotos-natal', 'cardapio', n + '.jpg')})`;

const WHATS = '(87) 99975-0430', INSTA = '@grandooces';
const URL_WA = 'https://wa.me/5587999750430?text=Ol%C3%A1!%20Quero%20encomendar%20panetones%20de%20Natal';
const W = 1080, H = 1350, OU = '#E2C88C', CR = '#F4EBDD', TX = '#3A2E26', OU2 = '#B89660';
const URL_CARDAPIO = 'https://drive.google.com/file/d/14d3md7SS20t7nPc2lyfijY8dmBTWrV6j/view'; // cardápio A no Drive (precisa estar aberto para "qualquer pessoa com o link")
const matriz = url => JSON.parse(execFileSync('python3', ['-c', `import qrcode,json
q=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,border=0);q.add_data(${JSON.stringify(url)});q.make(fit=True)
print(json.dumps([[1 if c else 0 for c in r] for r in q.get_matrix()]))`]).toString());
const qr = (url, px, cor) => { const M = matriz(url), n = M.length; let d = ''; M.forEach((r, y) => r.forEach((c, x) => { if (c) d += `M${x} ${y}h1v1h-1z`; })); return `<svg viewBox="0 0 ${n} ${n}" width="${px}" height="${px}" shape-rendering="crispEdges" style="display:block"><path d="${d}" fill="${cor}"/></svg>`; };
const PAPEL = `url(data:image/svg+xml;base64,${Buffer.from(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .42 0 0 0 0 .34 0 0 0 0 .24 0 0 0 .16 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`).toString('base64')})`;
const brilho = (px, cor) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" style="display:block"><path d="M12 0C12.6 8 16 11.4 24 12C16 12.6 12.6 16 12 24C11.4 16 8 12.6 0 12C8 11.4 11.4 8 12 0Z" fill="${cor}"/></svg>`;

const cartao = (url, rotulo, linha) => `<div style="text-align:center"><a href="${url}" style="display:block;padding:16px;border:1px solid ${OU2};background:#F8F2E8">${qr(url, 270, TX)}</a>
  <div style="font-weight:400;font-size:20px;letter-spacing:.32em;margin-right:-.32em;color:${OU2};margin-top:20px">${rotulo}</div>
  <div style="font-weight:400;font-size:27px;margin-top:6px">${linha}</div></div>`;
const TOTAL = 8;
const num = (i, cor = CR) => i ? `<div style="position:absolute;right:44px;top:50px;font-family:Jost;font-weight:300;font-size:19px;letter-spacing:.2em;color:${cor};opacity:.7">${String(i).padStart(2, '0')}/${String(TOTAL).padStart(2, '0')}</div>` : '';
const sec = (h, i) => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#2A0B10">${h}${num(i)}</section>`;
// foto na largura toda, encostada embaixo (dy desce mais), com o topo escuro para o texto
const foto = (n, dy = 0) => `<div style="position:absolute;left:0;right:0;top:${dy}px;bottom:${-dy}px;background:#1E0609 ${F(n)} center bottom/100% auto no-repeat"></div>`;
const veu = (ate = 40) => `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1E0609 0%,#1E0609 8%,rgba(30,6,9,.88) 20%,rgba(30,6,9,.5) ${ate - 6}%,rgba(30,6,9,0) ${ate + 4}%,rgba(30,6,9,0) 100%)"></div>`;
const marca = (cor = CR) => `<div style="position:absolute;left:0;right:0;top:52px;text-align:center;font-family:Jost;font-weight:400;font-size:19px;letter-spacing:.55em;margin-right:-.55em;color:${cor}">GRAN DOOCES</div>`;
const filete = (w = 300, cor = OU) => `<div style="position:relative;width:${w}px;height:1px;margin:24px auto 0;background:${cor}"><div style="position:absolute;left:50%;top:-10px;transform:translateX(-50%)">${brilho(20, cor)}</div></div>`;
const bloco = (chamada, titulo, texto, top = 116) => `<div style="position:absolute;left:70px;right:70px;top:${top}px;text-align:center">
  <div style="font-family:Jost;font-weight:400;font-size:21px;letter-spacing:.42em;margin-right:-.42em;color:${OU}">${chamada}</div>
  <div style="font-family:Jost;font-weight:200;font-size:76px;line-height:1.02;letter-spacing:.01em;color:${CR};margin-top:18px">${titulo}</div>
  ${filete()}
  <div style="font-family:Jost;font-style:italic;font-weight:300;font-size:28px;line-height:1.42;color:${CR};margin-top:22px">${texto}</div></div>`;
const prod = (i, n, dy, ...b) => sec(`${foto(n, dy)}${veu()}${marca()}${bloco(...b)}`, i);

const SLIDES = [
  ['01-capa', sec(`${foto('chocotone-caixa2', 60)}${veu(44)}${marca()}
    <div style="position:absolute;left:0;right:0;top:120px;text-align:center">
      <div style="font-family:Jost;font-weight:100;font-size:148px;line-height:1;color:${OU}">NATAL 2026</div>
      ${filete(560)}
      <div style="font-family:Jost;font-weight:400;font-size:26px;letter-spacing:.42em;margin-right:-.42em;color:${CR};margin-top:28px">OS PANETONES CHEGARAM</div>
      <div style="font-family:Jost;font-style:italic;font-weight:300;font-size:29px;color:${CR};margin-top:14px">Arrasta para ver todos os sabores →</div></div>`)],
  ['02-chocotone', prod(2, 'recheio-close', 210, 'CHOCOTONE RECHEADO · 650 G', 'RECHEIO ATÉ<br>A ÚLTIMA FATIA', 'Cobertura de chocolate e recheio de Chocolate Nobre,<br>Ninho, Kinder ou Ninho com Nutella.')],
  ['03-dubai', prod(3, 'dubai', 120, 'PANETONE DUBAI · 650 G', 'CHOCOLATE<br>E PISTACHE', 'Cobertura de chocolate com grãos de pistache<br>e recheio de pistache.')],
  ['04-pistache', prod(4, 'pistache', 120, 'PANETONE DE PISTACHE · 650 G', 'PARA QUEM<br>AMA PISTACHE', 'Cobertura de pistache com grãos de pistache<br>e recheio de pistache.')],
  ['05-mini', prod(5, 'recheio-mini', 120, 'MINI PANETONE · 200 G', 'UM PRESENTE PARA<br>CADA PESSOA', 'Os mesmos recheios do Chocotone, e também de pistache,<br>em tamanho individual.')],
  ['06-presente', prod(6, 'mini-caixa', 360, 'EMBALAGEM INCLUSA', 'PRONTO PARA<br>PRESENTEAR', 'Embalagem de alto padrão em todos<br>e 10% off a partir de 10 unidades.')],
  ['07-brinde', prod(7, 'brinde', 0, 'BRINDE DE NATAL', 'GANHE UM<br>MINI JESUS', 'Na compra de um panetone de 650 g.')],
  ['08-encomende', sec(`<div style="position:absolute;inset:0;background:#EEE5D6"></div><div style="position:absolute;inset:0;background:${PAPEL}"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 45%,rgba(255,250,240,.55),rgba(120,95,60,.14))"></div>${marca(TX)}${num(8, TX)}
    <div style="position:absolute;left:70px;right:70px;top:250px;text-align:center;font-family:Jost;color:${TX}">
      <div style="display:flex;justify-content:center">${brilho(30, OU2)}</div>
      <div style="font-weight:200;font-size:82px;line-height:1.02;margin-top:22px">FAÇA A SUA<br>ENCOMENDA</div>
      <div style="font-style:italic;font-weight:300;font-size:30px;margin-top:22px">Aponte a câmera e veja o cardápio completo.</div>
      <div style="display:flex;gap:70px;justify-content:center;margin-top:46px">
        ${cartao(URL_CARDAPIO, 'CARDÁPIO', 'Sabores e preços')}
        ${cartao(URL_WA, 'WHATSAPP', WHATS)}</div>
      ${filete(300, OU2)}
      <div style="font-weight:300;font-size:25px;margin-top:26px;line-height:1.6">Instagram ${INSTA} · Em breve: tortas e outras delícias de Natal.</div></div>`)],
];

const FONTES = 'https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100;0,200;0,300;0,400;0,500;1,300&display=swap';
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const arq = path.join(root, 'build', 'carrossel-natal-v2.html');
fs.writeFileSync(arq, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}body{-webkit-font-smoothing:antialiased}</style></head><body>${SLIDES.map(s => s[1]).join('')}</body></html>`);
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
for (const [i, el] of (await page.$$('section')).entries()) await el.screenshot({ path: path.join(OUT, SLIDES[i][0] + '.jpg'), type: 'jpeg', quality: 92 });
await browser.close();
console.log('✓', SLIDES.length, 'slides');
