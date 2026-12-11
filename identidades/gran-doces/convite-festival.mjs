// Gran Dooces × Churrasco Grego do Thiago · convite em PDF (A5, 2 páginas) para amigos e familiares.
// Página 1: capa convite. Página 2: cupom de 15% e detalhes do local (foto, endereço, QR para o Google Maps).
// A foto do local entra se existir fotos-natal/festival/local.jpg (fora do git); sem ela, vai o cartão do parceiro.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node convite-festival.mjs
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'convite-festival'); fs.mkdirSync(OUT, { recursive: true });

const W = 1240, H = 1759, M = 90; // A5 (148×210 mm)
const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#C9A050', cr: '#FBF1F1', pa: '#FBF4EC', tx: '#2A1216', amb: '#F2AC3E', pr: '#0E0B0A' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const EV = { data: '17 de dezembro', end: 'Av. da Integração, 1', bairro: 'Vila Eduardo · Petrolina (PE)' };
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Churrasco Grego do Thiago, Av. da Integração, 1, Vila Eduardo, Petrolina - PE');
const WAZE = 'https://waze.com/ul?navigate=yes&q=' + encodeURIComponent('Av. da Integração, 1, Vila Eduardo, Petrolina - PE');
const GRUPO = 'https://chat.whatsapp.com/K1C1LWXIkTL3kM7kHTBxHR';
const LOCAL = fs.existsSync(path.join(root, 'fotos-natal/festival/local.jpg'));
const SAB = ['Chocolate Nobre', 'Ninho', 'Kinder', 'Ninho com Nutella', 'Pistache', 'Dubai', 'Kinder Bueno', 'Ninho com Morango'];

const qr = (url, px, cor) => {
  const m = JSON.parse(execFileSync('python3', ['-c', `import qrcode,json
q=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,border=0);q.add_data(${JSON.stringify(url)});q.make(fit=True)
print(json.dumps([[1 if c else 0 for c in r] for r in q.get_matrix()]))`]).toString());
  let d = ''; m.forEach((r, y) => r.forEach((c, x) => { if (c) d += `M${x} ${y}h1v1h-1z`; }));
  return `<svg viewBox="0 0 ${m.length} ${m.length}" width="${px}" height="${px}" shape-rendering="crispEdges" style="display:block"><path d="${d}" fill="${cor}"/></svg>`;
};

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.tx}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden;width:${W}px;height:${H}px}
.caps{text-transform:uppercase;letter-spacing:.2em;font-weight:700}a{color:inherit;text-decoration:none}
@page{size:148mm 210mm;margin:0}</style>`;
const foto = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;
const fit = (txt, w, estilo) => `<div class="fit" data-w="${w}" style="white-space:nowrap;line-height:.88;${estilo}"><span style="display:inline-block">${txt}</span></div>`;
const faixa = (txt, cor, tam, estilo = '', linha = cor) => `<div style="display:flex;align-items:center;gap:26px"><div style="flex:1;height:3px;background:${linha}"></div><div style="font-size:${tam}px;color:${cor};line-height:1;white-space:nowrap;${estilo}">${txt}</div><div style="flex:1;height:3px;background:${linha}"></div></div>`;
const F = "font-family:Fraunces;font-variation-settings:'SOFT' 100;";
const logoT = s => `<img src="${U('festival/churrasco-logo.png')}" style="width:${s}px;height:${s}px;border-radius:50%;box-shadow:0 0 0 ${s / 26}px ${C.amb};flex:none">`;

// ---------- Página 1 · capa convite ----------
const capa = () => {
  const L = W - 2 * M - 280; // largura do título dentro do cartão
  return `<div class="pg" style="background:${C.vi}">
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 0%,${C.vi} 0%,${C.vi3} 100%)"></div>
  <div style="position:absolute;inset:${M - 40}px;border:2px solid rgba(232,207,149,.55);border-radius:34px"></div>
  <div style="position:absolute;left:${M}px;right:${M}px;top:${M}px;bottom:${M}px;background:${C.pa};border-radius:24px;overflow:hidden;box-shadow:0 30px 70px -20px rgba(0,0,0,.6)">
    <div style="position:absolute;left:60px;right:60px;top:56px;height:470px;border-radius:999px 999px 26px 26px;${foto('festival/choc-33.jpg', '50% 46%')};box-shadow:0 0 0 8px ${C.pa},0 0 0 10px ${C.ou2}"></div>
    <div style="position:absolute;left:0;right:0;top:496px;display:flex;justify-content:center"><div class="caps" style="background:${C.vi};color:${C.ou};font-size:22px;letter-spacing:.34em;padding:18px 40px 18px 46px;border-radius:999px;box-shadow:0 0 0 6px ${C.pa}">Você é nosso convidado</div></div>
    <div style="position:absolute;left:60px;right:60px;top:600px;text-align:center">
      ${faixa('Festival', C.ou2, 74, `${F}font-weight:700;font-style:italic`)}
      ${fit('Fatias de', L, `${F}font-weight:900;letter-spacing:-.02em;color:${C.vi};margin-top:16px`)}
      ${fit('Panetone', L, `${F}font-weight:800;font-style:italic;letter-spacing:-.02em;color:${C.ou2};margin-top:8px`)}
      <div style="margin-top:26px">${faixa('RECHEADOS', C.vi, 40, 'font-weight:800;letter-spacing:.34em;padding-left:.34em', C.ou2)}</div>
      <div class="f" style="font-size:34px;font-style:italic;color:#6B5458;margin-top:28px;line-height:1.25">Uma tarde de panetone recheado em fatia,<br>com quem a gente gosta.</div>
      <div style="display:flex;justify-content:center;margin-top:30px"><div style="display:grid;grid-template-columns:auto auto;border:2px solid ${C.vi};border-radius:26px;overflow:hidden;text-align:left;color:${C.vi}">
        <div style="padding:20px 38px;border-right:2px solid ${C.vi}"><div class="caps" style="font-size:18px;color:#9A7F84">Quinta-feira</div><div class="f" style="font-weight:800;font-size:56px;line-height:1.05;margin-top:4px">${EV.data}</div></div>
        <div style="padding:20px 38px"><div class="caps" style="font-size:18px;color:#9A7F84">A partir das</div><div class="f" style="font-weight:800;font-size:56px;line-height:1.05;margin-top:4px">14h</div></div></div></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:44px;display:flex;justify-content:center;align-items:center;gap:30px;color:${C.vi}">
      <div style="text-align:center;line-height:1"><div class="f" style="font-weight:800;font-size:50px">Gran Dooces</div><div class="caps" style="font-size:15px;letter-spacing:.42em;margin-top:8px;margin-right:-.42em">Confeitaria</div></div>
      <div style="font-size:40px;opacity:.6">×</div>
      <div style="display:flex;align-items:center;gap:16px">${logoT(88)}<div class="f" style="font-weight:800;font-size:34px;line-height:1.02;color:#1A1210">Churrasco Grego<br>do Thiago</div></div>
    </div>
  </div></div>`;
};

// ---------- Página 2 · cupom e local ----------
const pagina2 = () => {
  const cupom = `<div style="position:relative;background:${C.pa};border-radius:30px;display:grid;grid-template-columns:400px 1fr;overflow:hidden;box-shadow:0 30px 60px -24px rgba(0,0,0,.6)">
    <div style="background:${C.vi};color:${C.cr};padding:44px 20px;text-align:center;display:flex;flex-direction:column;justify-content:center;border-right:4px dashed ${C.pa}">
      <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">Cupom</div>
      <div class="f" style="font-weight:900;font-size:170px;line-height:.9;color:${C.ou};margin-top:10px">15<span style="font-size:96px">%</span></div>
      <div class="caps" style="font-size:24px;letter-spacing:.32em;margin-top:8px">de desconto</div></div>
    <div style="padding:44px 50px 44px 56px;color:${C.tx}">
      <div class="f" style="font-weight:800;font-size:54px;line-height:1.02;color:${C.vi}">Amigos<br><i style="color:${C.ou2}">&amp; Família</i></div>
      <div style="font-size:27px;line-height:1.4;margin-top:20px;color:#5A4448">Mostre este convite no balcão, no celular ou impresso, e ganhe 15% de desconto nas fatias.</div>
      <div style="display:inline-block;margin-top:22px;border:2px dashed ${C.vi};border-radius:14px;padding:10px 22px"><span class="caps" style="font-size:16px;color:#9A7F84">Código</span> <span class="f" style="font-weight:800;font-size:36px;color:${C.vi};letter-spacing:.06em;margin-left:8px">AMIGOS15</span></div>
      <div style="font-size:20px;color:#9A7F84;margin-top:16px">Válido no Festival · quinta, 17/12, a partir das 14h.</div></div>
    <div style="position:absolute;left:378px;top:-22px;width:44px;height:44px;border-radius:50%;background:${C.vi3}"></div>
    <div style="position:absolute;left:378px;bottom:-22px;width:44px;height:44px;border-radius:50%;background:${C.vi3}"></div></div>`;

  const imgLocal = LOCAL
    ? `<div style="height:640px;border-radius:26px;${foto('festival/local.jpg', '50% 42%')};box-shadow:0 24px 50px -24px rgba(0,0,0,.55)"></div>`
    : `<div style="height:640px;border-radius:26px;background:${C.pr};border:3px solid ${C.amb};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;color:#FFF6E8;text-align:center">
        ${logoT(170)}<div class="f" style="font-weight:800;font-size:44px;line-height:1.05">Churrasco Grego<br>do Thiago</div></div>`;
  const botao = (url, nome, cor, ico) => `<a href="${url}" style="display:flex;align-items:center;gap:18px;padding:20px 26px;border-radius:18px;background:${cor};color:#fff;margin-top:14px">
    ${ico}<div style="flex:1"><div class="caps" style="font-size:15px;opacity:.85;letter-spacing:.18em">Abrir no</div><div class="f" style="font-weight:800;font-size:36px;line-height:1.05">${nome}</div></div><div style="font-size:34px">→</div></a>`;
  const icoPin = `<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`;
  const icoCarro = `<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="19" r="1.6"/><circle cx="16.5" cy="19" r="1.6"/><path d="M5 11h14"/></svg>`;
  const detalhes = `<div style="display:grid;grid-template-columns:420px 1fr;gap:44px;margin-top:30px">
      ${imgLocal}
      <div>
        <div class="caps" style="font-size:16px;color:#9A7F84">Endereço</div>
        <div class="f" style="font-weight:800;font-size:46px;color:${C.vi};line-height:1.08;margin-top:6px">${EV.end}</div>
        <div style="font-size:28px;color:#5A4448;margin-top:6px">${EV.bairro}</div>
        <div style="display:flex;gap:36px;margin-top:26px;padding-top:22px;border-top:2px solid rgba(109,15,30,.15)">
          <div><div class="caps" style="font-size:16px;color:#9A7F84">Quando</div><div class="f" style="font-weight:800;font-size:34px;color:${C.vi};margin-top:4px">Quinta, 17/12</div></div>
          <div><div class="caps" style="font-size:16px;color:#9A7F84">Horário</div><div class="f" style="font-weight:800;font-size:34px;color:${C.vi};margin-top:4px">A partir das 14h</div></div></div>
        <div class="caps" style="font-size:16px;color:#9A7F84;margin-top:30px">Como chegar · toque para abrir</div>
        ${botao(MAPS, 'Google Maps', '#1A73E8', icoPin)}
        ${botao(WAZE, 'Waze', '#0B9ED9', icoCarro)}
      </div></div>
      <div style="font-size:24px;line-height:1.45;color:#5A4448;margin-top:30px"><b style="color:${C.vi}">8 sabores:</b> ${SAB.slice(0, 6).join(', ')} e as novidades <b style="color:${C.vi}">${SAB[6]}</b> e <b style="color:${C.vi}">${SAB[7]}</b>.</div>`;

  return `<div class="pg" style="background:${C.vi3};color:${C.cr}">
  <div style="position:absolute;left:${M}px;right:${M}px;top:${M - 10}px">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="caps" style="font-size:22px;color:${C.ou};letter-spacing:.3em">Seu presente</div><div class="f" style="font-style:italic;font-size:30px;color:#F3DADD">Festival · Fatias de Panetone Recheados</div></div>
    <div style="margin-top:26px">${cupom}</div>
  </div>
  <div style="position:absolute;left:0;right:0;top:640px;bottom:0;background:${C.pa};color:${C.tx}">
    <div style="position:absolute;left:${M}px;right:${M}px;top:56px">
      <div style="display:flex;justify-content:space-between;align-items:flex-end"><div><div class="caps" style="font-size:20px;color:${C.ou2};letter-spacing:.3em">O local</div>
        <div class="f" style="font-weight:900;font-size:66px;line-height:1;color:${C.vi};margin-top:10px">Na casa do parceiro</div></div></div>
      ${detalhes}
      <a href="${GRUPO}" style="display:flex;align-items:center;justify-content:space-between;gap:20px;margin-top:26px;padding:22px 30px;border-radius:20px;background:${C.vi};color:${C.cr}">
        <div style="font-size:25px;line-height:1.3">Entre no grupo da <b>Gran Dooces</b> no WhatsApp para novidades e sabores do dia.</div>
        <div class="caps" style="font-size:18px;color:${C.ou};white-space:nowrap">Toque aqui →</div></a>
    </div>
  </div></div>`;
};

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
const arq = path.join(root, 'build', 'convite-festival.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
const abrir = async html => { fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${html}</body></html>`); await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); };
const ajusta = () => page.evaluate(() => [...document.querySelectorAll('.fit')].map(d => { const sp = d.firstElementChild; d.style.fontSize = '100px'; const px = Math.floor(100 * +d.dataset.w / sp.getBoundingClientRect().width * 10) / 10; d.style.fontSize = px + 'px'; return px; }));
const aplica = t => page.evaluate(t => [...document.querySelectorAll('.fit')].forEach((d, i) => { d.style.fontSize = t[i] + 'px'; }), t);
await page.setViewportSize({ width: W, height: H });
const PG = [['1-capa', capa], ['2-cupom-e-local', pagina2]];
const FIT = [];
for (const [nome, fn] of PG) {
  await abrir(fn()); FIT.push(...await ajusta());
  await page.screenshot({ path: path.join(OUT, nome + '.png') });
  console.log('✓', nome);
}
const Z = (148 * 96 / 25.4) / W;
await abrir(PG.map(([, fn]) => `<div style="zoom:${Z};break-after:page">${fn()}</div>`).join(''));
await aplica(FIT);
await page.pdf({ path: path.join(OUT, 'Convite-Festival-Fatias-de-Panetone.pdf'), width: '148mm', height: '210mm', printBackground: true });
console.log('✓ PDF', LOCAL ? '(com a foto do local)' : '(sem foto do local: cartão do parceiro)');
await browser.close();
