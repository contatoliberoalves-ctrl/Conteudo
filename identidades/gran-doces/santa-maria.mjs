// Gran Dooces · "Atenção, Santa Maria": encomendas de panetones e fatias pra amanhã.
// 5 variações, cada uma em feed (1080×1350) e stories (1080×1920). Fotos reais em fotos-natal/ (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node santa-maria.mjs → saida/santa-maria/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'santa-maria'); fs.mkdirSync(OUT, { recursive: true });
const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', cr: '#FBF1F1', creme: '#FAF3EA', tx: '#2A1216' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const bg = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden}
.caps{text-transform:uppercase;letter-spacing:.2em;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.92;letter-spacing:-.02em}.tit i{font-style:italic;font-weight:700;color:${C.ou}}</style>`;
const marca = (cor = C.cr, s = 40) => `<div style="text-align:center;line-height:1;color:${cor}"><div class="f" style="font-weight:800;font-size:${s}px">Gran Dooces</div><div class="caps" style="font-size:${s * .3}px;letter-spacing:.42em;margin-top:6px;margin-right:-.42em">Confeitaria</div></div>`;
const zap = (cor) => `<svg viewBox="0 0 24 24" style="width:34px;height:34px;flex:none" fill="${cor}"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>`;
// Pílula de pedido: WhatsApp + @.
const pedido = (fundo = C.ou, cor = C.vi3) => `<div style="display:inline-flex;align-items:center;gap:16px;background:${fundo};color:${cor};border-radius:99px;padding:16px 34px 16px 24px">${zap(cor)}<div style="line-height:1.1"><div class="caps" style="font-size:14px">Peça pelo WhatsApp</div><div class="f" style="font-weight:800;font-size:34px">(87) 99975-0430</div></div></div>`;
const alerta = (fundo = C.ou, cor = C.vi3, s = 24) => `<div class="caps" style="display:inline-flex;align-items:center;gap:12px;background:${fundo};color:${cor};border-radius:99px;padding:12px 26px;font-size:${s}px;letter-spacing:.16em"><span style="font-size:${s * 1.1}px">⚠</span>Atenção, Santa Maria</div>`;

// Margens seguras: no stories, a faixa de cima (~230 px) e a de baixo (~300 px) ficam livres de texto.
const V = {
  // 1 · Alerta: foto do recheio escorrendo em tela cheia, título grande embaixo.
  alerta: (w, h) => { const st = h > 1400, top = st ? 240 : 60, bot = st ? 300 : 70;
    return `<div class="pg" style="width:${w}px;height:${h}px;${bg('ensaio/113.jpg', '50% 45%')}">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(63,6,16,.7) 0%,rgba(63,6,16,0) 28%,rgba(63,6,16,0) 40%,rgba(63,6,16,.92) 68%,${C.vi3} 100%)"></div>
    <div style="position:absolute;top:${top}px;left:0;right:0;text-align:center">${marca()}</div>
    <div style="position:absolute;left:70px;right:70px;bottom:${bot}px">
      ${alerta(C.ou, C.vi3, 30)}
      <div class="tit" style="font-size:${st ? 124 : 112}px;margin-top:26px">Encomendas de panetones e <i>fatias</i></div>
      <div class="f" style="font-weight:700;font-size:${st ? 60 : 54}px;margin-top:18px;color:${C.ou}">pra amanhã!</div>
      <div style="margin-top:34px">${pedido()}</div></div></div>`; },

  // 2 · Bilhete: cartão creme com "Atenção, Santa Maria" carimbado e foto do panetone dentro.
  bilhete: (w, h) => { const st = h > 1400, foto = st ? 760 : 560;
    return `<div class="pg" style="width:${w}px;height:${h}px;background:radial-gradient(120% 70% at 50% 0%,${C.vi} 0%,${C.vi3} 80%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${st ? 40 : 30}px">
    ${marca(C.ou, 36)}
    <div style="width:${w - 140}px;background:${C.creme};color:${C.vi};border-radius:34px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.4)">
      <div style="height:${foto}px;${bg('cardapio-insta/chocotone.webp', '50% 60%')};position:relative">
        <div class="caps" style="position:absolute;left:30px;top:30px;transform:rotate(-6deg);border:4px solid ${C.cr};color:${C.cr};background:rgba(109,15,30,.85);padding:12px 22px;font-size:26px;letter-spacing:.14em">Atenção, Santa Maria!</div></div>
      <div style="padding:36px 44px 40px;text-align:center">
        <div class="tit" style="font-size:${st ? 84 : 74}px;color:${C.vi}">Panetones e fatias<br><span style="font-style:italic;font-weight:700;color:#A0525C">pra amanhã</span></div>
        <div style="font-size:26px;margin-top:16px;color:#6B4A50">Faça já a sua encomenda.</div></div></div>
    ${pedido()}</div>`; },

  // 3 · Vitrine: os três panetones recortados em fileira, fundo escuro.
  vitrine: (w, h) => { const st = h > 1400, top = st ? 250 : 70;
    const pan = (f, x, s, z) => `<img src="${U('recortes/' + f)}" style="position:absolute;left:${x}px;bottom:0;height:${s}px;z-index:${z};filter:drop-shadow(0 20px 30px rgba(0,0,0,.6))">`;
    return `<div class="pg" style="width:${w}px;height:${h}px;background:radial-gradient(80% 50% at 50% 62%,#5a0c18 0%,#1d0307 75%)">
    <div style="position:absolute;top:${top}px;left:0;right:0;text-align:center">${alerta(C.vi, C.ou, 28)}
      <div class="tit" style="font-size:${st ? 120 : 104}px;margin-top:28px">Amanhã tem<br><i>Gran Dooces</i></div>
      <div style="font-size:30px;margin-top:20px;opacity:.9">Encomendas de panetones e fatias</div></div>
    <div style="position:absolute;left:0;right:0;bottom:${st ? 520 : 300}px;height:420px">
      ${st ? pan('008.png', -10, 430, 1) + pan('020.png', 300, 520, 3) + pan('026.png', 660, 430, 2) : pan('008.png', 20, 360, 1) + pan('020.png', 330, 420, 3) + pan('026.png', 690, 360, 2)}</div>
    <div style="position:absolute;left:0;right:0;bottom:${st ? 330 : 90}px;text-align:center">${pedido()}</div>
    <div style="position:absolute;left:0;right:0;bottom:${st ? 250 : 40}px;text-align:center;font-size:20px;opacity:.7">@grandooces</div></div>`; },

  // 4 · Dupla: metade panetone, metade fatia, faixa vinho no meio.
  dupla: (w, h) => { const st = h > 1400, meio = st ? 620 : 470, fa = (h - meio) / 2;
    return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi3}">
    <div style="position:absolute;left:0;right:0;top:0;height:${fa}px;${bg('cardapio-insta/pistache-close.webp', '50% 40%')}"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:${fa}px;${bg('ensaio/117.jpg', '50% 62%')}"></div>
    <div class="caps" style="position:absolute;left:40px;top:${st ? 250 : 36}px;background:${C.creme};color:${C.vi};border-radius:99px;padding:10px 22px;font-size:20px">Panetones</div>
    <div class="caps" style="position:absolute;right:40px;bottom:${st ? 310 : 36}px;background:${C.creme};color:${C.vi};border-radius:99px;padding:10px 22px;font-size:20px">Fatias</div>
    <div style="position:absolute;left:0;right:0;top:${fa}px;height:${meio}px;background:${C.vi};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 0 50px rgba(0,0,0,.5)">
      ${alerta()}
      <div class="tit" style="font-size:${st ? 96 : 84}px;margin-top:22px">Encomendas<br><i>pra amanhã</i></div>
      <div style="margin-top:26px;display:flex;align-items:center;gap:24px">${pedido(C.cr, C.vi)}</div></div></div>`; },

  // 5 · Tipográfico: "AMANHÃ" gigante sobre vinho, foto redonda da fatia de pistache.
  amanha: (w, h) => { const st = h > 1400, top = st ? 250 : 70, d = st ? 560 : 470;
    return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.creme};color:${C.vi}">
    <div style="position:absolute;left:0;right:0;top:0;height:${st ? 1000 : 720}px;background:${C.vi};border-radius:0 0 50% 50% / 0 0 120px 120px"></div>
    <div style="position:absolute;top:${top}px;left:0;right:0;text-align:center;color:${C.cr}">
      ${alerta()}
      <div class="tit" style="font-size:${st ? 210 : 190}px;margin-top:24px;color:${C.ou};letter-spacing:-.04em">Amanhã</div>
      <div style="font-size:32px;margin-top:6px">tem encomenda de <b>panetones e fatias</b></div></div>
    <div style="position:absolute;left:50%;top:${st ? 760 : 520}px;transform:translateX(-50%);width:${d}px;height:${d}px;border-radius:50%;border:12px solid ${C.ou};${bg('ensaio/113.jpg', '50% 45%')};box-shadow:0 30px 60px rgba(63,6,16,.35)"></div>
    <div style="position:absolute;left:0;right:0;bottom:${st ? 310 : 64}px;display:flex;flex-direction:column;align-items:center;gap:${st ? 30 : 18}px">
      ${marca(C.vi, 34)}${pedido(C.vi, C.cr)}</div></div>`; },
};

const only = process.argv[2];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
let i = 0;
for (const [nome, fn] of Object.entries(V)) {
  i++;
  if (only && only !== nome) continue;
  for (const [fmt, w, h] of [['feed', 1080, 1350], ['stories', 1080, 1920]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const arq = path.join(root, 'build', `santa-maria-${nome}-${fmt}.html`); fs.mkdirSync(path.dirname(arq), { recursive: true });
    fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn(w, h)}</body></html>`);
    await page.goto('file://' + arq, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const fora = await page.evaluate(([W, H]) => [...document.querySelectorAll('.pg *')].filter(e => { const r = e.getBoundingClientRect(); return !e.children.length && e.textContent.trim() && (r.right > W - 24 || r.left < 24 || r.bottom > H - 20); }).map(e => e.textContent.trim().slice(0, 30)), [w, h]);
    if (fora.length) console.log('⚠ borda:', nome, fmt, fora);
    await page.locator('.pg').screenshot({ path: path.join(OUT, `${i}-${nome}-${fmt}.png`) });
    await page.close();
  }
  console.log('✓', nome);
}
await browser.close();
