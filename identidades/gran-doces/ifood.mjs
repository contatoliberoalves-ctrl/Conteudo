// iFood da Gran Dooces: logo quadrado (PNG, legível em miniatura) e arte do Festival de Fatias (vinho, dourado suave e rosé).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node ifood.mjs → saida/ifood/{logo,arte}/
// A arte usa a foto real da fatia (saida/ifood/fotos/fatia-chocolate-nobre.jpg, gerada por ifood_fotos.py).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'ifood'), BUILD = path.join(root, 'build');
for (const d of ['logo', 'arte']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
fs.mkdirSync(BUILD, { recursive: true });
const C = { vinho: '#6D0F1E', vinho2: '#4E0914', ouro: '#E8CF95', rose: '#FBF1F1', creme: '#FAF3EA' };
const FOTO = n => 'file://' + path.join(OUT, 'fotos', n + '.jpg');
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,500..900,100&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}</style>`;

// Marca oficial: "Gran Dooces" em Fraunces 900 macia + "CONFEITARIA" espaçado (a mesma do site e do cardápio).
const marca = (s, cor, sub = 'CONFEITARIA', duas = false) => `<div style="display:inline-flex;flex-direction:column;align-items:center;color:${cor};line-height:1">
  <div class="f" style="font-weight:900;font-size:${s}px;letter-spacing:-.035em;line-height:.88;white-space:nowrap;text-align:center">${duas ? 'Gran<br>Dooces' : 'Gran Dooces'}</div>
  ${sub ? `<div style="font-weight:700;font-size:${s * (duas ? .2 : .17)}px;letter-spacing:.42em;margin:${s * .2}px -.42em 0 0">${sub}</div>` : ''}</div>`;
// Fio dourado em arco, só para dar acabamento; fica dentro do círculo que o app corta.
const logo = (fundo, cor, fio) => `<div class="pg" style="width:1080px;height:1080px;background:${fundo};display:flex;align-items:center;justify-content:center;position:relative">
  <div style="position:absolute;inset:150px;border-radius:50%;border:4px solid ${fio}"></div>
  ${marca(220, cor, 'CONFEITARIA', true)}</div>`;

const SABORES = [['Chocolate Nobre', 25], ['Ninho', 25], ['Kinder', 25], ['Ninho com Nutella', 25], ['Kinder Bueno', 25], ['Ninho com Morango', 25], ['Pistache', 29], ['Dubai', 29]];
const arte = (w, h) => {
  const alto = h > w, foto = alto ? 600 : 500;
  return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vinho};position:relative;overflow:hidden;color:${C.rose}">
  <div style="position:absolute;inset:0;background:radial-gradient(90% 60% at 80% 0%,rgba(232,207,149,.16),transparent 60%),radial-gradient(70% 50% at 0% 100%,rgba(0,0,0,.35),transparent 70%)"></div>
  <div style="position:absolute;right:${alto ? 50 : 50}px;top:${alto ? 330 : 70}px;width:${foto}px;height:${foto}px;border-radius:50%;overflow:hidden;border:8px solid ${C.ouro};box-shadow:0 30px 60px rgba(0,0,0,.35)"><img src="${FOTO('fatia-chocolate-nobre')}" style="width:100%;height:100%;object-fit:cover;object-position:40% 45%"></div>
  <div style="position:absolute;left:70px;top:${h > w ? 80 : 64}px">${marca(54, C.ouro)}</div>
  <div style="position:absolute;left:70px;top:${alto ? 170 : 200}px;width:${alto ? 900 : w - foto - 150}px">
    <div style="font-weight:700;font-size:24px;letter-spacing:.3em;color:${C.ouro}">FESTIVAL DE</div>
    <div class="f" style="font-weight:900;font-size:${alto ? 190 : 136}px;line-height:.86;letter-spacing:-.04em;color:${C.rose};margin-top:10px">Fatias</div>
    <div style="font-size:30px;line-height:1.3;margin-top:22px;color:${C.rose};opacity:.9;max-width:${alto ? 360 : 400}px">Fatias de panetone recheado, cortadas na hora.</div>
  </div>
  <div style="position:absolute;left:70px;right:70px;bottom:${h > w ? 150 : 120}px;display:grid;grid-template-columns:1fr 1fr;gap:0 40px">
    ${SABORES.map(([n, p]) => `<div style="display:flex;align-items:baseline;gap:10px;padding:12px 0;border-bottom:1.5px solid rgba(232,207,149,.28);font-size:30px">
      <span style="font-weight:500">${n}</span><span style="flex:1;border-bottom:2px dotted rgba(232,207,149,.35);transform:translateY(-6px)"></span><b class="f" style="font-weight:800;color:${C.ouro};font-size:32px">R$ ${p}</b></div>`).join('')}
  </div>
  <div style="position:absolute;left:70px;right:70px;bottom:${h > w ? 60 : 44}px;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:26px;letter-spacing:.06em">
    <span>Peça pelo <b style="color:${C.ouro}">iFood</b></span><span style="opacity:.85">Gran Dooces Confeitaria</span></div>
</div>`;
};

const PECAS = [
  ['logo/logo-gran-dooces-vinho', logo(C.vinho, C.ouro, 'rgba(232,207,149,.45)'), 1080, 1080],
  ['logo/logo-gran-dooces-rose', logo(C.rose, C.vinho, 'rgba(109,15,30,.35)'), 1080, 1080],
  ['arte/festival-fatias-feed', arte(1080, 1350), 1080, 1350],
  ['arte/festival-fatias-quadrado', arte(1080, 1080), 1080, 1080],
];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
const page = await browser.newPage();
for (const [nome, html, w, h] of PECAS) {
  await page.setViewportSize({ width: w, height: h });
  const arq = path.join(BUILD, 'ifood-' + path.basename(nome) + '.html');
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${html}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.locator('.pg').screenshot({ path: path.join(OUT, nome + '.png') });
  console.log('✓', nome);
}
await browser.close();
