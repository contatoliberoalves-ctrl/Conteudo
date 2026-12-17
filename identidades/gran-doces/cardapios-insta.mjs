// Gran Dooces · cardápios para o feed do Instagram (1080×1350): panetones de Natal com preços e Festival de Fatias.
// Preços: panetones enviados em 02/12/2026 (natal-cardapio2.mjs); fatias do festival como na landing (R$ 25 e R$ 29).
// Fotos em fotos-natal/cardapio-insta/ e fotos-natal/festival/ (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node cardapios-insta.mjs → saida/cardapios-insta/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'cardapios-insta'); fs.mkdirSync(OUT, { recursive: true });
const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#C9A050', cr: '#FBF1F1', tx: '#2A1216' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const foto = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden;width:1080px;height:1350px}
.caps{text-transform:uppercase;letter-spacing:.2em;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.92;letter-spacing:-.02em}.tit i{font-style:italic;font-weight:700;color:${C.ou}}</style>`;
const marca = (cor = C.cr) => `<div style="text-align:center;line-height:1;color:${cor}"><div class="f" style="font-weight:800;font-size:40px">Gran Dooces</div><div class="caps" style="font-size:12px;letter-spacing:.42em;margin-top:6px;margin-right:-.42em">Confeitaria</div></div>`;
const whats = `<svg viewBox="0 0 24 24" style="width:30px;height:30px" fill="${C.ou}"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>`;

// ---------- 1) Panetones ----------
const PAN = [
  { nome: 'Chocotone Recheado', f: 'cardapio-insta/chocotone.webp', pos: '50% 62%', peso: '650 g', desc: 'Cobertura de chocolate', precos: [['Chocolate Nobre', '119,99'], ['Ninho, Kinder ou Ninho c/ Nutella', '129,99']] },
  { nome: 'Panetone Dubai', f: 'cardapio-insta/dubai.webp', pos: '50% 62%', peso: '650 g', desc: 'Chocolate, grãos e recheio de pistache', precos: [['', '129,99']] },
  { nome: 'Panetone de Pistache', f: 'cardapio-insta/pistache-close.webp', pos: '50% 40%', peso: '650 g', desc: 'Cobertura, grãos e recheio de pistache', precos: [['', '139,99']] },
];
const preco = (v, s = 1) => `<span class="f" style="font-weight:800;white-space:nowrap"><small style="font-size:${.55 * s}em;font-weight:700;margin-right:4px">R$</small>${v}</span>`;
const panetones = () => `<div class="pg" style="background:radial-gradient(120% 70% at 50% 0%,${C.vi} 0%,${C.vi3} 75%)">
  <div style="position:absolute;top:58px;left:0;right:0;display:flex;flex-direction:column;align-items:center">${marca()}
    <div class="caps" style="font-size:18px;color:${C.ou};margin-top:34px;letter-spacing:.34em">Natal 2026 · Encomendas</div>
    <h1 class="tit" style="font-size:96px;margin-top:12px;text-align:center">Cardápio de <i>panetones</i></h1></div>
  <div style="position:absolute;left:56px;right:56px;top:370px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px">
    ${PAN.map(p => `<div style="background:${C.cr};color:${C.tx};border-radius:26px;overflow:hidden;display:flex;flex-direction:column">
      <div style="height:330px;${foto(p.f, p.pos)}"></div>
      <div style="padding:20px 20px 22px;flex:1;display:flex;flex-direction:column">
        <div class="caps" style="font-size:13px;color:${C.ou2};letter-spacing:.2em">${p.peso}</div>
        <div class="f" style="font-weight:800;font-size:29px;line-height:1.02;color:${C.vi};margin-top:6px">${p.nome}</div>
        <div style="font-size:17px;line-height:1.3;color:#6B5256;margin-top:8px">${p.desc}</div>
        <div style="margin-top:auto;padding-top:14px;display:grid;gap:8px">${p.precos.map(([r, v]) => r
          ? `<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:8px;border-top:1.5px solid #EAD6D8;padding-top:8px"><span style="font-size:15px;line-height:1.2;font-weight:500">${r}</span><span style="font-size:28px;color:${C.vi}">${preco(v)}</span></div>`
          : `<div style="border-top:1.5px solid #EAD6D8;padding-top:8px;font-size:40px;color:${C.vi}">${preco(v)}</div>`).join('')}</div></div></div>`).join('')}</div>
  <div style="position:absolute;left:56px;right:56px;top:1012px;border:2px solid ${C.ou};border-radius:26px;padding:22px 30px;display:flex;align-items:center;gap:26px">
    <div style="flex:1"><div class="caps" style="font-size:13px;color:${C.ou};letter-spacing:.2em">150 g · Tamanho individual</div>
      <div class="f" style="font-weight:800;font-size:36px;margin-top:4px">Mini Panetone</div>
      <div style="font-size:17px;opacity:.8;margin-top:4px">Chocolate Nobre, Ninho, Kinder ou Ninho com Nutella</div></div>
    <div style="text-align:right;line-height:1.1"><div style="font-size:42px;color:${C.ou}">${preco('29,99')}</div><div style="font-size:17px;opacity:.85;margin-top:4px">de pistache ${preco('39,99', .9)}</div></div></div>
  <div style="position:absolute;left:56px;right:56px;bottom:52px;display:flex;justify-content:space-between;align-items:center;border-top:1.5px solid rgba(232,207,149,.35);padding-top:24px">
    <div style="display:flex;align-items:center;gap:12px">${whats}<div><div class="caps" style="font-size:13px;color:${C.ou}">Encomendas</div><div class="f" style="font-weight:800;font-size:30px">(87) 99975-0430</div></div></div>
    <div style="text-align:right"><div style="font-size:18px;opacity:.85">Embalagem de alto padrão inclusa</div><div class="caps" style="font-size:15px;color:${C.ou};margin-top:6px">@grandooces</div></div></div></div>`;

// ---------- 2) Festival de Fatias ----------
const SAB = [['Chocolate Nobre'], ['Ninho'], ['Kinder'], ['Ninho com Nutella'], ['Kinder Bueno', 'novo'], ['Ninho com Morango', 'novo'], ['Pistache', 29], ['Dubai', 29]];
const festival = () => `<div class="pg" style="background:${C.vi3}">
  <div style="position:absolute;left:0;right:0;top:0;height:640px;${foto('festival/ab-112.jpg', '50% 55%')}"></div>
  <div style="position:absolute;left:0;right:0;top:0;height:640px;background:linear-gradient(180deg,rgba(63,6,16,.55) 0%,rgba(63,6,16,0) 30%,rgba(63,6,16,0) 55%,${C.vi3} 100%)"></div>
  <div style="position:absolute;top:50px;left:0;right:0;display:flex;justify-content:center">${marca()}</div>
  <div style="position:absolute;left:64px;right:64px;top:470px;text-align:center">
    <div class="caps" style="font-size:19px;color:${C.ou};letter-spacing:.34em">Festival de Fatias · Cardápio</div>
    <h1 class="tit" style="font-size:108px;margin-top:12px">Fatias <i>recheadas</i></h1></div>
  <div style="position:absolute;left:64px;right:64px;top:720px;display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div style="background:${C.cr};color:${C.vi};border-radius:26px;padding:20px 28px;display:flex;align-items:center;gap:20px"><div style="font-size:84px;line-height:.9">${preco('25')}</div><div style="font-size:20px;line-height:1.25;color:${C.tx};font-weight:500">a fatia,<br><b>qualquer recheio</b></div></div>
    <div style="background:${C.ou};color:${C.vi3};border-radius:26px;padding:20px 28px;display:flex;align-items:center;gap:20px"><div style="font-size:84px;line-height:.9">${preco('29')}</div><div style="font-size:20px;line-height:1.25;font-weight:500">a fatia de<br><b>Pistache ou Dubai</b></div></div></div>
  <div style="position:absolute;left:64px;right:64px;top:900px">
    <div class="caps" style="font-size:16px;color:${C.ou};letter-spacing:.3em;text-align:center">Os 8 sabores</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:44px;margin-top:10px">${SAB.map(([n, x]) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1.5px solid rgba(232,207,149,.25)">
      <span class="f" style="font-weight:700;font-size:30px">${n}</span>${x === 'novo' ? `<span style="display:flex;align-items:center;gap:12px"><span class="caps" style="font-size:12px;background:${C.ou};color:${C.vi3};border-radius:99px;padding:6px 11px 5px">novo</span><span style="font-size:24px;opacity:.75">${preco('25')}</span></span>` : x ? `<span style="font-size:24px;color:${C.ou}">${preco(String(x))}</span>` : `<span style="font-size:24px;opacity:.75">${preco('25')}</span>`}</div>`).join('')}</div></div>
  <div style="position:absolute;left:64px;right:64px;bottom:44px;display:flex;justify-content:space-between;align-items:flex-end">
    <div><div class="caps" style="font-size:14px;color:${C.ou}">Quinta, 17 de dezembro · a partir das 14h</div><div class="f" style="font-weight:800;font-size:28px;margin-top:6px">no Churrasco Grego do Thiago</div><div style="font-size:16px;opacity:.75;margin-top:4px">Av. da Integração, 1 · Vila Eduardo · Petrolina</div></div>
    <div style="text-align:right;font-size:15px;opacity:.7;max-width:250px;line-height:1.3">Sabores sujeitos à disponibilidade no dia.<br><span class="caps" style="color:${C.ou};opacity:1;font-size:14px">@grandooces</span></div></div></div>`;

const P = [['cardapio-panetones', panetones], ['cardapio-festival', festival]];
const only = process.argv[2];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const [nome, fn] of P) {
  if (only && only !== nome) continue;
  const arq = path.join(root, 'build', nome + '.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn()}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const fora = await page.evaluate(() => [...document.querySelectorAll('.pg *')].filter(e => { const r = e.getBoundingClientRect(); return !e.children.length && e.textContent.trim() && (r.right > 1050 || r.left < 30 || r.bottom > 1330); }).map(e => e.textContent.trim().slice(0, 30)));
  if (fora.length) console.log('⚠ borda:', nome, fora);
  await page.locator('.pg').screenshot({ path: path.join(OUT, nome + '.png') });
  console.log('✓', nome);
}
await browser.close();
