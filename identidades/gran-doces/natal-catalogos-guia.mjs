// Gran Dooces · catálogos de Natal nas 3 direções do "Guia Natal" (pesquisa de 41 perfis no Instagram):
// A Ateliê Bordô (Di Erica), B Editorial Verde e Ouro (MA Doces), C Pâtisserie Ilustrada (Âme + Vera Mendes).
// PDF vertical 2:3 (1080×1620), 1 produto por página, preço redondo e discreto, peso em tudo, máx. 2 famílias de fonte.
// Fotos: fotos-natal/*-close.jpg (fora do git). Preços: sugestão pela faixa do guia (troque em PROD).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-catalogos-guia.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'catalogos-guia'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const F = n => `url(file://${path.join(root, 'fotos-natal', n + '.jpg')})`;
const W = 1080, H = 1620;
const FONTES = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Montserrat:wght@200;300;400;500&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=swap';

const PROD = {
  choco: { nome: 'Chocotone Recheado', peso: '700 g', desc: 'Cobertura de chocolate', foto: 'pan-chocolate-caixa-close', op: [['Chocolate Nobre', 'R$ 180'], ['Brigadeiro de Ninho', 'R$ 180'], ['Nutella', 'R$ 195']] },
  dubai: { nome: 'Panetone Dubai', peso: '700 g', desc: 'Cobertura de chocolate com grãos', foto: 'pan-chocolate-urso-close', op: [['', 'R$ 230']] },
};
const CARTA = ['Escolhemos poucos sabores e cuidamos de cada detalhe, da massa à caixa.', 'Este é o nosso Natal: para dividir à mesa ou para presentear quem você ama.'];
const PEDIDO = [['Encomendas', 'até 20 de dezembro'], ['Como pedir', 'pelo WhatsApp ou direct'], ['Pagamento', 'combinado no pedido'], ['Retirada', 'ou entrega em Petrolina']];
const sec = (bg, html) => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${bg};page-break-after:always">${html}</section>`;
const foto = (n, css) => `<div style="position:absolute;${css};background:${F(n)} center/cover"></div>`;
const caps = (fam, px, cor, esp = .32, peso = 400) => `font-family:${fam};font-size:${px}px;letter-spacing:${esp}em;text-transform:uppercase;font-weight:${peso};color:${cor}`;

// A · ATELIÊ BORDÔ — monocromia bordô (como o veludo da Di Erica), Playfair + Montserrat Light, foto em arco.
function atelie() {
  const T = { bg: 'radial-gradient(90% 70% at 50% 40%,#7A1E2C 0%,#5A1420 55%,#3E0C15 100%)', cr: '#F3E6D3', ou: '#C9A27A' };
  const arco = (n, l, t, w, h) => `<div style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${h}px;border-radius:${w / 2}px ${w / 2}px 0 0;background:${F(n)} center/cover;box-shadow:0 30px 60px rgba(0,0,0,.35)"></div>`;
  const rod = n => `<div style="position:absolute;left:90px;right:90px;bottom:70px;display:flex;justify-content:space-between;${caps('Montserrat', 13, T.ou, .4)}"><span>Gran Dooces · Natal 2026</span><span>${n}</span></div>`;
  const prod = (p, n) => sec(T.bg, `<div style="position:absolute;left:90px;top:110px">
      <div style="font-family:'Playfair Display';font-size:64px;color:${T.cr};line-height:1">${p.nome}</div>
      <div style="${caps('Montserrat', 15, T.ou, .4)};margin-top:18px">${p.desc} · ${p.peso}</div></div>
    ${arco(p.foto, 250, 400, 580, 760)}
    <div style="position:absolute;left:90px;right:90px;top:1230px;display:flex;justify-content:center;gap:70px;text-align:center">
      ${p.op.map(([s, v]) => `<div>${s ? `<div style="font-family:'Playfair Display';font-style:italic;font-size:30px;color:${T.cr}">${s}</div>` : ''}<div style="font-family:Montserrat;font-weight:300;font-size:26px;letter-spacing:.12em;color:${T.ou};margin-top:8px">${v}</div></div>`).join('')}</div>${rod(n)}`);
  return [
    sec(T.bg, `${arco('pan-pistache-close', 270, 170, 540, 720)}<div style="position:absolute;left:90px;bottom:150px">
      <div style="${caps('Montserrat', 16, T.ou, .5)}">Seleção de panetones</div>
      <div style="font-family:'Playfair Display';font-size:190px;line-height:.9;color:${T.cr};margin-top:18px">NATAL</div>
      <div style="${caps('Montserrat', 16, T.cr, .5, 300)};margin-top:22px">Gran Dooces · 2026</div></div>`),
    sec(T.bg, `<div style="position:absolute;left:140px;right:140px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
      <div style="${caps('Montserrat', 15, T.ou, .5)}">Carta</div><div style="width:50px;height:1px;background:${T.ou};margin:34px 0"></div>
      ${CARTA.map(l => `<p style="font-family:'Playfair Display';font-style:italic;font-size:44px;line-height:1.45;color:${T.cr};margin:0 0 30px">${l}</p>`).join('')}
      <div style="${caps('Montserrat', 15, T.ou, .5)};margin-top:30px">Gran Dooces</div></div>${rod('01')}`),
    prod(PROD.choco, '02'),
    sec(T.bg, `${foto('recheio-close', 'left:0;right:0;top:0;height:1100px')}<div style="position:absolute;left:0;right:0;top:820px;height:280px;background:linear-gradient(180deg,rgba(62,12,21,0),#4A0F1A)"></div>
      <div style="position:absolute;left:90px;right:90px;top:1170px"><div style="font-family:'Playfair Display';font-style:italic;font-size:58px;color:${T.cr}">Recheio até o fim.</div>
      <div style="${caps('Montserrat', 15, T.ou, .4)};margin-top:18px">Chocolate Nobre · Brigadeiro de Ninho · Nutella</div></div>${rod('03')}`),
    prod(PROD.dubai, '04'),
    sec(T.bg, `<div style="position:absolute;left:90px;top:110px;font-family:'Playfair Display';font-size:72px;color:${T.cr}">Como encomendar</div>
      <div style="position:absolute;left:90px;right:90px;top:280px">${PEDIDO.map(([a, b]) => `<div style="display:flex;justify-content:space-between;align-items:baseline;padding:28px 0;border-bottom:1px solid rgba(201,162,122,.35)"><span style="${caps('Montserrat', 16, T.ou, .4)}">${a}</span><span style="font-family:'Playfair Display';font-style:italic;font-size:36px;color:${T.cr}">${b}</span></div>`).join('')}</div>
      ${arco('mini-caixa-close', 330, 880, 420, 520)}${rod('05')}`),
  ];
}

// B · EDITORIAL VERDE E OURO — fundos sólidos verde-garrafa e cereja (como a MA Doces), Montserrat fina gigante + Cormorant itálico,
// títulos de seção vazados na vertical, preço no canto com ✦ e filete dourado.
function editorial() {
  const T = { verde: '#1F3326', musgo: '#3F5A35', cereja: '#8E0E1C', ou: '#E9DDB0', pap: '#EEE5D3' };
  const vert = (t, cor) => `<div style="position:absolute;right:60px;top:80px;writing-mode:vertical-rl;font-family:Montserrat;font-weight:200;font-size:150px;letter-spacing:.06em;line-height:1;color:transparent;-webkit-text-stroke:1.5px ${cor}">${t}</div>`;
  const preco = (p, cor) => `<div style="position:absolute;left:90px;bottom:100px;display:flex;gap:26px;align-items:stretch">
      <div style="width:1px;background:${T.ou}"></div><div>
      <div style="${caps('Montserrat', 15, T.ou, .4, 500)}">✦ ${p.nome}</div>
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:30px;color:${cor};margin-top:10px">${p.desc.toLowerCase()} · ${p.peso}</div>
      ${p.op.map(([s, v]) => `<div style="font-family:Montserrat;font-weight:300;font-size:22px;letter-spacing:.1em;color:${T.ou};margin-top:12px">${s ? s + ' &nbsp;·&nbsp; ' : ''}${v}</div>`).join('')}</div></div>`;
  return [
    sec(T.verde, `<div style="position:absolute;left:0;right:0;top:170px;text-align:center">
      <div style="${caps('Montserrat', 15, T.ou, .6)}">Gran Dooces</div>
      <div style="font-family:Montserrat;font-weight:200;font-size:126px;letter-spacing:.06em;color:${T.ou};margin-top:40px">NATAL 2026</div>
      <div style="${caps('Montserrat', 15, T.ou, .6)};margin-top:20px">Catálogo de panetones</div></div>
      <div style="position:absolute;left:170px;right:170px;top:640px;height:820px;border:1px solid ${T.ou};padding:22px">${foto('pan-chocolate-urso-close', 'inset:22px')}</div>`),
    sec(T.pap, `${foto('gotas-corte-close', 'left:0;top:0;width:540px;bottom:0')}<div style="position:absolute;left:620px;right:90px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
      <div style="${caps('Montserrat', 14, T.musgo, .5, 500)}">Carta</div>
      ${CARTA.map(l => `<p style="font-family:'Cormorant Garamond';font-style:italic;font-size:40px;line-height:1.4;color:${T.verde};margin:30px 0 0">${l}</p>`).join('')}
      <div style="${caps('Montserrat', 14, T.musgo, .5, 500)};margin-top:50px">— Gran Dooces</div></div>`),
    sec(T.cereja, `${vert('PANETONES', T.ou)}${foto(PROD.choco.foto, 'left:90px;top:120px;width:700px;height:960px')}${preco(PROD.choco, T.pap)}`),
    sec(T.verde, `${vert('RECHEIO', T.ou)}${foto('recheio-close', 'left:90px;top:120px;width:700px;height:960px')}
      <div style="position:absolute;left:90px;bottom:100px;display:flex;gap:26px"><div style="width:1px;background:${T.ou}"></div><div>
      <div style="${caps('Montserrat', 15, T.ou, .4, 500)}">✦ Três recheios</div>
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:30px;color:${T.pap};margin-top:10px">Chocolate Nobre, Brigadeiro de Ninho e Nutella.</div></div></div>`),
    sec(T.cereja, `${vert('DUBAI', T.ou)}${foto(PROD.dubai.foto, 'left:90px;top:120px;width:700px;height:960px')}${preco(PROD.dubai, T.pap)}`),
    sec(T.verde, `<div style="position:absolute;left:90px;top:120px;font-family:Montserrat;font-weight:200;font-size:96px;line-height:1.05;color:${T.ou}">COMO<br>ENCOMENDAR</div>
      <div style="position:absolute;left:90px;right:90px;top:420px">${PEDIDO.map(([a, b]) => `<div style="padding:26px 0;border-top:1px solid rgba(233,221,176,.35)"><div style="${caps('Montserrat', 14, T.ou, .45, 500)}">✦ ${a}</div><div style="font-family:'Cormorant Garamond';font-style:italic;font-size:40px;color:${T.pap};margin-top:6px">${b}</div></div>`).join('')}</div>
      <div style="position:absolute;left:90px;right:90px;bottom:90px;border-top:1px solid ${T.ou};padding-top:24px;text-align:center;${caps('Montserrat', 15, T.ou, .5)}">Gran Dooces · encomende pelo WhatsApp</div>`),
  ];
}

// C · PÂTISSERIE — listras azul-pó e creme-manteiga (Âme), foto na metade de cima e painel creme com borda curva (Vera Mendes).
// Cormorant Garamond nos nomes + Montserrat caixa alta espaçada nas especificações.
function patisserie() {
  const T = { manteiga: '#F7E8C4', azul: '#BFD3E6', verm: '#9E1B22', cr: '#EFE6D6', verde: '#2F3B2A' };
  const listras = `repeating-linear-gradient(90deg,${T.azul} 0 46px,${T.manteiga} 46px 92px)`;
  const painel = (inner, top = 980) => `<div style="position:absolute;left:0;right:0;top:${top}px;bottom:0;background:${T.cr};border-radius:50% 50% 0 0 / 90px 90px 0 0">${inner}</div>`;
  const prod = p => sec(T.cr, `${foto(p.foto, 'left:0;right:0;top:0;height:1080px')}${painel(`<div style="text-align:center;padding-top:110px">
      <div style="font-family:'Cormorant Garamond';font-size:70px;color:${T.verde}">${p.nome}</div>
      <div style="${caps('Montserrat', 15, T.verde, .4)};margin-top:14px">${p.desc} · ${p.peso}</div>
      <div style="display:flex;justify-content:center;gap:56px;margin-top:40px">${p.op.map(([s, v]) => `<div>${s ? `<div style="font-family:'Cormorant Garamond';font-style:italic;font-size:30px;color:${T.verde}">${s}</div>` : ''}<div style="${caps('Montserrat', 17, T.verm, .3, 500)};margin-top:6px">${v}</div></div>`).join('')}</div></div>`)}`);
  return [
    sec(listras, `<div style="position:absolute;left:190px;top:260px;width:700px;height:1000px;border-radius:50%;background:${T.manteiga};box-shadow:0 0 0 3px ${T.verm},0 0 0 14px ${T.manteiga},0 0 0 15px ${T.verm}"></div>
      <div style="position:absolute;left:290px;top:360px;width:500px;height:500px;border-radius:50%;background:${F('pan-pistache-close')} center/cover"></div>
      <div style="position:absolute;left:0;right:0;top:920px;text-align:center"><div style="font-family:'Cormorant Garamond';font-style:italic;font-size:42px;color:${T.verm}">Gran Dooces</div>
      <div style="font-family:'Cormorant Garamond';font-size:120px;line-height:1;color:${T.verde}">Natal</div><div style="${caps('Montserrat', 15, T.verm, .5, 500)};margin-top:18px">Menu de panetones · 2026</div></div>`),
    sec(T.cr, `<div style="position:absolute;left:0;right:0;top:0;height:120px;background:${listras}"></div>
      <div style="position:absolute;left:150px;right:150px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;text-align:center">
      <div style="${caps('Montserrat', 15, T.verm, .5, 500)}">Uma carta</div>
      ${CARTA.map(l => `<p style="font-family:'Cormorant Garamond';font-size:46px;line-height:1.4;color:${T.verde};margin:36px 0 0">${l}</p>`).join('')}
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:44px;color:${T.verm};margin-top:50px">Gran Dooces</div></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:${listras}"></div>`),
    prod(PROD.choco),
    sec(T.cr, `${foto('recheio-close', 'left:0;right:0;top:0;height:1080px')}${painel(`<div style="text-align:center;padding-top:120px">
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:70px;color:${T.verde}">Recheio até o fim</div>
      <div style="${caps('Montserrat', 15, T.verm, .4, 500)};margin-top:20px">Chocolate Nobre · Brigadeiro de Ninho · Nutella</div></div>`)}`),
    prod(PROD.dubai),
    sec(listras, `<div style="position:absolute;left:110px;right:110px;top:150px;bottom:150px;background:${T.cr};border-radius:40px;box-shadow:0 0 0 3px ${T.verm} inset">
      <div style="text-align:center;padding-top:110px"><div style="font-family:'Cormorant Garamond';font-size:84px;color:${T.verde}">Como encomendar</div></div>
      <div style="padding:50px 100px 0">${PEDIDO.map(([a, b]) => `<div style="text-align:center;padding:26px 0;border-top:1px solid rgba(158,27,34,.25)"><div style="${caps('Montserrat', 14, T.verm, .45, 500)}">${a}</div><div style="font-family:'Cormorant Garamond';font-style:italic;font-size:42px;color:${T.verde};margin-top:6px">${b}</div></div>`).join('')}</div>
      <div style="position:absolute;left:0;right:0;bottom:70px;text-align:center;font-family:'Cormorant Garamond';font-style:italic;font-size:40px;color:${T.verm}">Gran Dooces</div></div>`),
  ];
}

const DIR = { 'A-atelie-bordo': atelie, 'B-editorial-verde-ouro': editorial, 'C-patisserie': patisserie };
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: W, height: H } });
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
for (const [id, fn] of Object.entries(DIR)) {
  const arq = path.join(root, 'build', `guia-${id}.html`);
  fs.writeFileSync(arq, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}@page{size:${W}px ${H}px;margin:0}body{-webkit-font-smoothing:antialiased}</style></head><body>${fn().join('')}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(OUT, `Gran-Dooces-Natal-${id}.pdf`), width: W + 'px', height: H + 'px', printBackground: true });
  console.log('✓', id);
}
await browser.close();
