// Gran Dooces × Churrasco Grego do Thiago · Festival de Fatias (feed 1080×1350 e stories 1080×1920).
// Fotos, logo do parceiro e QR ficam em fotos-natal/ (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node festival-fatias.mjs → saida/festival-fatias/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'festival-fatias'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#D6B26B', cr: '#FBF1F1', tx: '#2A1216', amb: '#F2AC3E' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const EV = { dia: 'Quinta-feira', hora: 'a partir das 14h', local: 'Churrasco Grego do Thiago', end: 'Av. da Integração, 1 · Vila Eduardo · Petrolina' };
const SAB = [['Chocolate Nobre'], ['Ninho'], ['Kinder'], ['Ninho com Nutella'], ['Pistache'], ['Dubai'], ['Kinder Bueno', 1], ['Ninho com Morango', 1]];

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden}
.caps{text-transform:uppercase;letter-spacing:.16em;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.9;letter-spacing:-.02em}
.tit i{font-style:italic;font-weight:800;color:${C.ou}}
.novo{display:inline-block;background:${C.ou};color:${C.vi3};font:800 17px/1 'DM Sans';letter-spacing:.12em;text-transform:uppercase;padding:8px 12px 7px;border-radius:999px;vertical-align:middle;margin-left:14px}
</style>`;

const pin = (cor, px = 26) => `<svg viewBox="0 0 24 24" style="width:${px}px;height:${px}px;flex:none" fill="none" stroke="${cor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`;

// Assinatura da parceria: marca Gran Dooces × logo do Churrasco Grego.
const collab = (cor = C.cr, s = 1) => `<div style="display:flex;align-items:center;gap:${22 * s}px;color:${cor}">
  <div style="text-align:center;line-height:1"><div class="f" style="font-weight:800;font-size:${40 * s}px;letter-spacing:-.01em">Gran Dooces</div><div class="caps" style="font-size:${12 * s}px;letter-spacing:.42em;margin-top:${6 * s}px;margin-right:-.42em">Confeitaria</div></div>
  <div style="font-size:${30 * s}px;font-weight:400;opacity:.7">×</div>
  <div style="display:flex;align-items:center;gap:${12 * s}px"><img src="${U('festival/churrasco-logo.png')}" style="width:${62 * s}px;height:${62 * s}px;border-radius:50%;box-shadow:0 0 0 ${2 * s}px rgba(255,255,255,.18)">
  <div class="caps" style="font-size:${15 * s}px;letter-spacing:.1em;line-height:1.2">Churrasco Grego<br>do Thiago</div></div></div>`;

// Bloco de data e hora em duas colunas.
const quando = (s = 1, fundo = 'rgba(0,0,0,.28)', borda = C.ou) => `<div style="display:inline-grid;grid-template-columns:auto auto;border:${2 * s}px solid ${borda};border-radius:${22 * s}px;background:${fundo};overflow:hidden">
  <div style="padding:${18 * s}px ${30 * s}px;border-right:${2 * s}px solid ${borda}"><div class="caps" style="font-size:${15 * s}px;color:${C.ou};letter-spacing:.2em">Dia</div><div class="f" style="font-weight:800;font-size:${44 * s}px;line-height:1.05;margin-top:${4 * s}px">${EV.dia}</div></div>
  <div style="padding:${18 * s}px ${30 * s}px"><div class="caps" style="font-size:${15 * s}px;color:${C.ou};letter-spacing:.2em">A partir das</div><div class="f" style="font-weight:800;font-size:${44 * s}px;line-height:1.05;margin-top:${4 * s}px">14h</div></div></div>`;

const onde = (cor = C.cr, s = 1) => `<div style="display:flex;gap:${12 * s}px;align-items:flex-start;color:${cor}">${pin(C.ou, 28 * s)}<div><div style="font-weight:700;font-size:${26 * s}px">No ${EV.local}</div><div style="font-size:${22 * s}px;opacity:.82;margin-top:${4 * s}px">${EV.end}</div></div></div>`;

// 1 · Cartaz: foto da fatia puxando o recheio, título grande, quando e onde.
const cartaz = (w, h) => {
  const st = h > 1500, base = st ? 250 : 70;
  return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi3}">
  <img src="${U(st ? 'cardapio/recheio-close.jpg' : 'festival/choc-33.jpg')}" style="position:absolute;left:0;top:0;width:100%;height:${st ? 1240 : 860}px;object-fit:cover;object-position:50% ${st ? 30 : 47}%">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.82) 0%,rgba(25,4,8,0) ${st ? 20 : 18}%,rgba(63,6,16,0) ${st ? 44 : 36}%,${C.vi3} ${st ? 66 : 63}%)"></div>
  <div style="position:absolute;top:${st ? 150 : 56}px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div style="position:absolute;left:72px;right:72px;bottom:${base}px">
    <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.28em">Fatias de panetone recheado</div>
    <div class="tit" style="font-size:${st ? 176 : 158}px;margin-top:18px">Festival<br><i>de Fatias</i></div>
    <div style="font-size:28px;line-height:1.4;margin-top:24px;color:#F3DADD;max-width:880px">Oito sabores da Gran Dooces, em fatia, com duas novidades: <b style="color:#fff">Kinder Bueno</b> e <b style="color:#fff">Ninho com Morango</b>.</div>
    <div style="margin-top:34px">${quando()}</div>
    <div style="margin-top:28px">${onde()}</div>
  </div></div>`;
};

// 2 · Sabores: lista com as duas novidades marcadas e a foto do pistache.
const sabores = (w, h) => {
  const st = h > 1500;
  const lista = SAB.map(([n, novo], i) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:${st ? 20 : 19}px 0;border-bottom:1.5px solid rgba(232,207,149,.28)${i === 0 ? `;border-top:1.5px solid rgba(232,207,149,.28)` : ''}">
    <div class="f" style="font-weight:600;font-size:${st ? 46 : 40}px;line-height:1.1">${n}</div>${novo ? '<span class="novo" style="margin:0">Novo</span>' : ''}</div>`).join('');
  if (!st) return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi}">
    <div style="position:absolute;right:0;top:0;bottom:0;width:400px;background:url(${U('festival/pist-30.jpg')}) 52% 58%/cover"></div>
    <div style="position:absolute;right:0;top:0;bottom:0;width:400px;background:linear-gradient(90deg,${C.vi} 0%,rgba(109,15,30,0) 22%)"></div>
    <div style="position:absolute;left:72px;top:64px;width:560px">
      <div class="caps" style="font-size:18px;color:${C.ou};letter-spacing:.28em">Festival de Fatias · Cardápio</div>
      <div class="tit" style="font-size:96px;margin-top:20px">Escolha<br><i>sua fatia</i></div>
      <div style="margin-top:38px">${lista}</div>
      <div style="font-size:22px;color:#EBCDD1;margin-top:22px;line-height:1.4">Recheio generoso do miolo até a borda.</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:0;background:${C.vi3};padding:26px 72px;display:flex;justify-content:space-between;align-items:center;gap:20px">
      <div class="f" style="font-weight:800;font-size:32px">${EV.dia} · 14h</div><div class="caps" style="font-size:16px;color:${C.ou};letter-spacing:.14em;text-align:right">No ${EV.local}</div></div></div>`;
  return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi}">
    <img src="${U('festival/pist-30.jpg')}" style="position:absolute;left:0;top:0;width:100%;height:760px;object-fit:cover;object-position:50% 56%">
    <div style="position:absolute;left:0;right:0;top:0;height:760px;background:linear-gradient(180deg,rgba(25,4,8,.9) 0%,rgba(25,4,8,.55) 20%,rgba(25,4,8,0) 38%,rgba(109,15,30,0) 70%,${C.vi} 100%)"></div>
    <div style="position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
    <div style="position:absolute;left:80px;right:80px;top:640px">
      <div class="tit" style="font-size:118px">Escolha<br><i>sua fatia</i></div>
      <div style="margin-top:40px">${lista}</div>
      <div class="f" style="font-weight:800;font-size:38px;margin-top:40px">${EV.dia} · a partir das 14h</div>
      <div class="caps" style="font-size:18px;color:${C.ou};letter-spacing:.14em;margin-top:10px">No ${EV.local}</div>
    </div></div>`;
};

// 3 · Cupom: QR para o grupo do WhatsApp.
const cupom = (w, h) => {
  const st = h > 1500, q = st ? 520 : 400;
  return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.cr};color:${C.tx}">
  <div style="position:absolute;top:${st ? 150 : 60}px;left:0;right:0;display:flex;justify-content:center">${collab(C.vi, .9)}</div>
  <div style="position:absolute;left:72px;right:72px;top:${st ? 330 : 180}px;text-align:center">
    <div class="caps" style="font-size:19px;color:${C.vi};letter-spacing:.28em">Festival de Fatias</div>
    <div class="tit" style="font-size:${st ? 120 : 98}px;color:${C.vi};margin-top:18px">Ganhe um<br><i style="color:${C.ou2}">cupom de desconto</i></div>
    <div style="font-size:${st ? 32 : 28}px;line-height:1.4;margin-top:24px;color:#6B5458">Entre no grupo da Gran Dooces no WhatsApp<br>e receba o seu cupom.</div>
    <div style="display:inline-block;margin-top:${st ? 54 : 36}px;background:#fff;padding:${st ? 34 : 28}px;border-radius:32px;border:3px solid ${C.vi};box-shadow:0 30px 60px -36px rgba(86,10,23,.55)">
      <img src="${U('festival/qr.png')}" style="display:block;width:${q}px;height:${q}px;image-rendering:pixelated">
      <div class="caps" style="font-size:${st ? 19 : 17}px;color:${C.vi};letter-spacing:.16em;margin-top:${st ? 22 : 18}px">Aponte a câmera do celular</div></div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:${st ? 0 : 0}px;background:${C.vi};color:${C.cr};padding:${st ? '40px 80px 250px' : '26px 72px'};display:flex;justify-content:space-between;align-items:center;gap:20px;${st ? 'flex-direction:column;text-align:center' : ''}">
    <div class="f" style="font-weight:800;font-size:${st ? 40 : 32}px">${EV.dia} · a partir das 14h</div><div class="caps" style="font-size:${st ? 18 : 16}px;color:${C.ou};letter-spacing:.14em;${st ? '' : 'text-align:right'}">No ${EV.local}</div></div></div>`;
};

// 4 · Story do dia: É hoje.
const hoje = (w, h) => `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi3}">
  <img src="${U('festival/choc-33.jpg')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 46%">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.85) 0%,rgba(25,4,8,0) 22%,rgba(63,6,16,0) 48%,${C.vi3} 74%)"></div>
  <div style="position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div style="position:absolute;left:80px;right:80px;bottom:260px;text-align:center">
    <div class="tit" style="font-size:230px">É <i>hoje</i></div>
    <div class="f" style="font-weight:700;font-size:62px;margin-top:20px">Festival de Fatias</div>
    <div style="font-size:30px;color:#F3DADD;margin-top:16px">Oito sabores de panetone recheado, em fatia.</div>
    <div style="margin-top:36px">${quando()}</div>
    <div style="margin-top:30px;display:flex;justify-content:center;text-align:left">${onde()}</div>
  </div></div>`;

const P = [
  ['feed', '1-cartaz', 1080, 1350, cartaz], ['feed', '2-sabores', 1080, 1350, sabores], ['feed', '3-cupom', 1080, 1350, cupom],
  ['stories', '1-cartaz', 1080, 1920, cartaz], ['stories', '2-sabores', 1080, 1920, sabores], ['stories', '3-cupom', 1080, 1920, cupom], ['stories', '4-e-hoje', 1080, 1920, hoje],
];

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
const arq = path.join(root, 'build', 'festival-fatias.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
let erro = 0;
for (const [pasta, nome, w, h, fn] of P) {
  fs.mkdirSync(path.join(OUT, pasta), { recursive: true });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn(w, h)}</body></html>`);
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  const fora = await page.evaluate(([W, H]) => [...document.querySelectorAll('.pg *')].filter(e => { const r = e.getBoundingClientRect(); return e.children.length === 0 && e.textContent.trim() && (r.right > W - 40 || r.left < 40 || r.bottom > H - 20); }).map(e => e.textContent.trim().slice(0, 30)), [w, h]);
  if (fora.length) { erro++; console.log('⚠', pasta, nome, 'encosta na borda:', fora); }
  await page.screenshot({ path: path.join(OUT, pasta, nome + '.png') });
  console.log('✓', pasta, nome);
}
await browser.close();
if (erro) process.exitCode = 1;
