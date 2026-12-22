// Gran Dooces · cardápio só de panetones e torta (PNG para WhatsApp), nas versões 1, 3 e 5 do cardapios-pdf.mjs.
// Destaques pedidos pelo cliente (22/12): foto do chocolate aberto, as embalagens e o brinde Mini Jesus (panetone de 650 g).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node cardapio-panetones.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const bg = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;
const C = { vi: '#6D0F1E', vi3: '#3F0610', ou: '#E8CF95', ou2: '#C9A050', cr: '#FAF3EA', rose: '#FBF1F1', choc: '#2B1610', tx: '#2A1216', ve: '#0E3B27', vm: '#B3141E' };
const WHATS = '(87) 99975-0430', INSTA = '@grandooces';
// node cardapio-panetones.mjs stories → versão 1080×1920 (margens livres no topo e embaixo para a interface do Insta).
const ST = process.argv[2] === 'stories';
const W = 794, H = ST ? 1411 : 1240, SB = ST ? 110 : 0;

const PAN = [
  { n: 'Chocotone Recheado', peso: '650 g', f: 'ensaio/033.jpg', g: 1, precos: [['Chocolate Nobre', '119,99'], ['Ninho, Kinder ou Ninho c/ Nutella', '129,99']] },
  { n: 'Panetone Dubai', peso: '650 g', d: 'Chocolate, grãos e recheio de pistache', f: 'ensaio/026.jpg', g: 1, precos: [['', '129,99']] },
  { n: 'Panetone de Pistache', peso: '650 g', d: 'Cobertura, recheio e grãos de pistache', f: 'ensaio/001.jpg', g: 1, precos: [['', '139,99']] },
  { n: 'Mini Panetone', peso: '150 g', f: 'ensaio/039.jpg', precos: [['Chocolate', '29,99'], ['Pistache', '39,99']] },
  { n: 'Torta Marlene', peso: '2 kg', d: 'Torta gelada de chocolate', f: 'torta/torta-lado.jpg', precos: [['', '209,00']] },
];
const HERO = 'ensaio/108.jpg', CAIXA = 'ensaio/092.jpg', CAIXA2 = 'ensaio/044.jpg', JESUS = 'novas/jesus-recorte.jpg';

const rs = (v, s = .5) => `<span style="white-space:nowrap"><small style="font-size:${s}em;margin-right:.1em">R$</small>${v}</span>`;
const zap = (cor, s = 18) => `<svg viewBox="0 0 24 24" style="width:${s}px;height:${s}px;flex:none;vertical-align:-.18em" fill="${cor}"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>`;
const marca = (cor, s = 30, al = 'center') => `<div style="text-align:${al};line-height:1;color:${cor}"><div class="f" style="font-weight:800;font-size:${s}px">Gran Dooces</div><div class="caps" style="font-size:${s * .3}px;letter-spacing:.42em;margin-top:4px">Confeitaria</div></div>`;

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..900,100;1,9..144,300..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,500;1,700&family=Archivo+Black&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}
.pg{position:relative;width:${W}px;height:${H}px;overflow:hidden}.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}
.caps{text-transform:uppercase;letter-spacing:.18em;font-weight:700}.pf{font-family:'Playfair Display',serif}</style>`;

// Tema: cores e fontes de cada versão.
const TEMAS = {
  'v1-classico-vinho': { fundo: `radial-gradient(circle at 50% 40%,${C.vi},${C.vi3} 80%)`, tx: C.cr, ac: C.ou, sub: 'rgba(250,243,234,.75)', linha: 'rgba(232,207,149,.3)', tit: `font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:800`, nome: `font-family:Fraunces,serif;font-weight:700`, preco: `font-family:Fraunces,serif;font-weight:800`, card: 'rgba(0,0,0,.22)', cardBorda: `1px solid ${C.ou2}`, selo: [C.ou, C.vi3], thumb: '50%', marca: C.ou, heroCor: '63,6,16', moldura: true },
  'v3-moderno-blocos': { fundo: '#fff', tx: C.tx, ac: C.vi, sub: 'rgba(42,18,22,.65)', linha: '#F1E6E2', tit: `font-family:'Archivo Black';text-transform:uppercase;letter-spacing:-.01em`, nome: `font-weight:800`, preco: `font-family:'Archivo Black'`, card: C.rose, cardBorda: 'none', selo: [C.vm, '#fff'], thumb: '14px', marca: C.cr, heroCor: '63,6,16' },
  'v5-premium-chocolate': { fundo: C.choc, tx: C.cr, ac: C.ou, sub: 'rgba(250,243,234,.7)', linha: 'rgba(232,207,149,.18)', tit: `font-family:'Playfair Display',serif;font-weight:500`, nome: `font-family:'Playfair Display',serif;font-weight:500`, preco: `font-family:'Playfair Display',serif`, card: 'rgba(255,255,255,.04)', cardBorda: `1px solid rgba(232,207,149,.45)`, selo: [C.ou, C.choc], thumb: '40px 40px 0 0', marca: C.ou, heroCor: '43,22,16' },
};

function pagina(t, id) {
  const heroH = ST ? 490 : 420;
  const titulo = id.startsWith('v3') ? 'Panetones<br>recheados' : id.startsWith('v5') ? 'Panetones <i style="color:' + C.ou + '">recheados</i>' : 'Panetones <i style="font-weight:400;color:' + C.ou + '">recheados</i>';
  const seloJesus = `<span class="caps" style="font-size:8.5px;letter-spacing:.12em;background:${t.selo[0]};color:${t.selo[1]};padding:3px 8px;border-radius:99px;margin-left:8px;vertical-align:.3em;white-space:nowrap">🎁 + Mini Jesus</span>`;
  const linhas = PAN.map(p => `<div style="display:flex;gap:16px;align-items:center;padding:10px 0;border-bottom:1px solid ${t.linha}">
      <div style="width:66px;height:66px;flex:none;border-radius:${t.thumb};${bg(p.f, '50% 55%')};${t.cardBorda !== 'none' ? 'border:' + t.cardBorda : ''}"></div>
      <div style="flex:1;min-width:0"><div style="${t.nome};font-size:21px;line-height:1.1">${p.n} <span style="font-family:'DM Sans';font-size:12px;font-weight:700;color:${t.ac}">${p.peso}</span>${p.g ? seloJesus : ''}</div>
        ${p.precos.length > 1 ? p.precos.map(([l, v]) => `<div style="display:flex;gap:6px;font-size:12.5px;color:${t.sub};margin-top:3px"><span>${l}</span><span style="flex:1;border-bottom:1px dotted ${t.linha};margin-bottom:4px"></span><b style="${t.preco};font-size:17px;color:${t.ac}">${rs(v, .6)}</b></div>`).join('') : `<div style="font-size:12.5px;color:${t.sub};margin-top:3px">${p.d}</div>`}</div>
      ${p.precos.length === 1 ? `<div style="${t.preco};font-size:27px;color:${t.ac}">${rs(p.precos[0][1], .45)}</div>` : ''}</div>`).join('');
  const card = (foto, pos, kicker, txt) => `<div style="flex:1;display:flex;border-radius:${id.startsWith('v1') ? 0 : 18}px;overflow:hidden;background:${t.card};border:${t.cardBorda}">
      <div style="width:170px;flex:none;${bg(foto, pos)}"></div>
      <div style="padding:18px 18px;display:flex;flex-direction:column;justify-content:center"><div class="caps" style="font-size:10px;color:${t.ac};letter-spacing:.2em">${kicker}</div><div style="${t.nome};font-size:21px;line-height:1.15;margin-top:8px">${txt}</div></div></div>`;
  return `<div class="pg" style="background:${t.fundo};color:${t.tx}">
    ${t.moldura ? `<div style="position:absolute;inset:18px;border:1.5px solid ${C.ou2};z-index:3;pointer-events:none"></div>` : ''}
    <div style="position:absolute;top:0;left:0;right:0;height:${heroH}px;${bg(HERO, '50% 45%')}">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(${t.heroCor},.7) 0%,rgba(${t.heroCor},0) 30%,rgba(${t.heroCor},0) 50%,rgba(${t.heroCor},.95) 100%)"></div>
      <div style="position:absolute;top:${ST ? 130 : 40}px;left:0;right:0">${marca(t.marca, 30)}</div>
      <div style="position:absolute;left:48px;right:48px;bottom:26px;color:${C.cr};display:flex;align-items:flex-end;justify-content:space-between;gap:20px">
        <div><div class="caps" style="font-size:11px;color:${C.ou};letter-spacing:.35em">Natal 2026 · sob encomenda</div><div style="${t.tit};font-size:${id.startsWith('v3') ? 50 : 62}px;line-height:.95;margin-top:8px">${titulo}</div></div>
        <div style="text-align:right;font-size:13px;line-height:1.35;max-width:210px;opacity:.95">Recheio cremoso<br>do primeiro ao<br>último pedaço 🍫</div></div></div>
    <div style="position:absolute;top:${heroH + 14}px;left:48px;right:48px">${linhas}</div>
    <div style="position:absolute;top:${heroH + 14 + 5 * 89 + 22}px;left:48px;right:48px;display:flex;gap:14px;height:${ST ? 215 : 205}px">
      ${card(CAIXA, '62% 50%', 'Embalagem inclusa', 'Caixa de presente de alto padrão')}
      ${card(JESUS, '50% 50%', 'Brinde', 'Mini Jesus na compra de um panetone de 650&nbsp;g')}</div>
    <div style="position:absolute;bottom:${(id.startsWith('v1') ? 92 : 84) + SB}px;left:0;right:0;text-align:center;font-size:14px"><b style="color:${t.ac}">10% de desconto</b> a partir de 10 unidades</div>
    <div style="position:absolute;bottom:${(id.startsWith('v1') ? 42 : 30) + SB}px;left:48px;right:48px;display:flex;align-items:center;justify-content:center;gap:12px;${id.startsWith('v3') ? `background:${C.vi};color:#fff;border-radius:14px;padding:10px` : `border-top:1px solid ${t.linha};padding-top:12px`}">
      ${zap(id.startsWith('v3') ? '#fff' : t.ac, 20)}<span style="font-size:13px">Peça pelo WhatsApp</span><b style="font-size:20px">${WHATS}</b><span style="opacity:.5">•</span><span class="caps" style="font-size:10px">${INSTA}</span></div></div>`;
}

const OUT = path.join(root, 'saida', 'cardapios-png'), BUILD = path.join(root, 'build', 'cardapios-png');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(BUILD, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
for (const [id, t] of Object.entries(TEMAS)) {
  const arq = path.join(BUILD, id + (ST ? '-stories' : '') + '.html');
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${pagina(t, id)}</body></html>`);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: ST ? 1080 / W : 2 });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.pg').screenshot({ path: path.join(OUT, `panetones-${id}${ST ? '-stories' : ''}.png`) });
  await page.close(); console.log('✓', id);
}
await browser.close();
