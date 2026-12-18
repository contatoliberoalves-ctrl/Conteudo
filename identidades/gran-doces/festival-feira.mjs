// Gran Dooces · Festival de Fatias na Feira de Natal Feirarte (18, 19 e 20/12, 17h às 23h, Praça Maria Auxiliadora,
// fundo da Concha Acústica · Petrolina). Visual natalino (verde, vermelho e creme) para não confundir com o festival do
// Churrasco Grego do Thiago, que era vinho escuro. 5 variações em feed (1080×1350) e stories (1080×1920).
// Fotos em fotos-natal/feira/ (prints enviados pelo cliente) e fotos-natal/ensaio/ (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node festival-feira.mjs → saida/festival-feira/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'festival-feira'); fs.mkdirSync(OUT, { recursive: true });
const C = { ve: '#0E4A2F', ve2: '#08341F', vm: '#B3141E', vm2: '#8C0E16', cr: '#FBF4E8', ou: '#E8CF95', ou2: '#C9A050', vi: '#6D0F1E', tx: '#2A1216' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const bg = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden}
.caps{text-transform:uppercase;letter-spacing:.18em;font-weight:700}.mao{font-family:Caveat,cursive;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.9;letter-spacing:-.02em}.tit i{font-style:italic;font-weight:700}</style>`;
const marca = (cor, s = 34) => `<div style="text-align:center;line-height:1;color:${cor}"><div class="f" style="font-weight:800;font-size:${s}px">Gran Dooces</div><div class="caps" style="font-size:${s * .3}px;letter-spacing:.42em;margin-top:5px;margin-right:-.42em">Confeitaria</div></div>`;
// Varal de luzinhas: fio em curva com lâmpadas alternando vermelho, dourado e verde.
const luzes = (w, y = 0, cores = [C.vm, C.ou, '#3FA35B']) => {
  const n = 13, pts = [...Array(n)].map((_, i) => { const x = 20 + i * (w - 40) / (n - 1), t = (x / w) * 2 - 1; return [x, y + 40 + 46 * (1 - t * t) * (i % 2 ? 1 : .96)]; });
  const fio = `M0 ${y + 30} Q ${w / 2} ${y + 150} ${w} ${y + 30}`;
  return `<svg width="${w}" height="${y + 160}" style="position:absolute;left:0;top:0;z-index:2;overflow:visible"><path d="${fio}" stroke="#3a2a1a" stroke-width="3" fill="none" opacity=".7"/>
  ${pts.map(([x], i) => { const tt = (x / w) * 2 - 1, yy = y + 30 + 120 * (1 - tt * tt) / 2 * 1; const c = cores[i % cores.length];
    return `<g transform="translate(${x} ${yy})"><rect x="-6" y="-2" width="12" height="12" rx="2" fill="#4a3a2a"/><ellipse cx="0" cy="24" rx="12" ry="18" fill="${c}"/><ellipse cx="0" cy="24" rx="26" ry="30" fill="${c}" opacity=".18"/><ellipse cx="-4" cy="18" rx="3.5" ry="6" fill="#fff" opacity=".55"/></g>`; }).join('')}</svg>`;
};
const DIAS = [['Hoje', 'Sex', '18'], ['Amanhã', 'Sáb', '19'], ['Domingo', 'Dom', '20']];
const ONDE = 'Praça Maria Auxiliadora', ONDE2 = 'fundo da Concha Acústica · Petrolina';
const pin = cor => `<svg viewBox="0 0 24 24" width="40" height="40" style="flex:none"><path fill="${cor}" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>`;
const rodape = (cor, sub) => `<div style="display:flex;align-items:center;gap:14px;color:${cor}">${pin(cor)}<div style="line-height:1.15"><div class="f" style="font-weight:800;font-size:31px">${ONDE}</div><div style="font-size:21px;opacity:.85">${sub || ONDE2}</div></div></div>`;
const selo = (fundo, cor) => `<div class="caps" style="display:inline-block;background:${fundo};color:${cor};border-radius:99px;padding:11px 24px;font-size:20px">Feira de Natal Feirarte</div>`;

const V = {
  // 1 · Luzinhas: fundo creme, varal no topo, foto em arco, os 3 dias em fichas.
  luzes: (w, h) => { const st = h > 1400, top = st ? 220 : 120;
    return `<div class="pg" style="width:${w}px;height:${h}px;background:radial-gradient(90% 60% at 50% 40%,#fffaf1,${C.cr} 70%,#f1e4cc);color:${C.ve}">
    ${luzes(w, st ? 100 : -10)}
    <div style="position:absolute;left:0;right:0;top:${top}px;display:flex;flex-direction:column;align-items:center;text-align:center">
      ${selo(C.ve, C.cr)}
      <div class="tit" style="font-size:${st ? 124 : 108}px;color:${C.vm};margin-top:20px">Festival<br><i style="color:${C.ve}">de Fatias</i></div>
      <div style="width:${st ? 680 : 520}px;height:${st ? 740 : 470}px;margin-top:${st ? 40 : 28}px;border-radius:${st ? 320 : 260}px ${st ? 320 : 260}px 26px 26px;border:10px solid #fff;box-shadow:0 26px 50px rgba(14,74,47,.28);${bg('feira/pistache-print.jpg', '50% 45%')}"></div>
      <div style="display:flex;gap:16px;margin-top:${st ? 44 : 30}px">${DIAS.map(([a, d, n], i) => `<div style="background:${i ? '#fff' : C.vm};color:${i ? C.ve : '#fff'};border-radius:22px;padding:14px 26px;text-align:center;box-shadow:0 8px 18px rgba(0,0,0,.08)"><div class="caps" style="font-size:16px">${a}</div><div class="f" style="font-weight:900;font-size:44px;line-height:1">${n}/12</div></div>`).join('')}</div>
      <div class="f" style="font-weight:800;font-size:34px;margin-top:20px">das 17h às 23h</div></div>
    <div style="position:absolute;left:70px;right:70px;bottom:${st ? 300 : 52}px;display:flex;justify-content:space-between;align-items:flex-end">${rodape(C.ve)}${marca(C.vi, 30)}</div></div>`; },

  // 2 · Calendário: fundo verde, foto redonda, folhinhas de calendário para sexta, sábado e domingo.
  calendario: (w, h) => { const st = h > 1400, top = st ? 250 : 70, d = st ? 680 : 430, cw = st ? 230 : 190;
    return `<div class="pg" style="width:${w}px;height:${h}px;background:radial-gradient(80% 55% at 50% 30%,#155c3b,${C.ve2} 80%);color:${C.cr}">
    <div style="position:absolute;inset:0;background:radial-gradient(circle,rgba(232,207,149,.16) 1.5px,transparent 2px) 0 0/46px 46px"></div>
    <div style="position:absolute;left:0;right:0;top:${top}px;display:flex;flex-direction:column;align-items:center;text-align:center">
      ${marca(C.ou, 32)}<div class="caps" style="font-size:18px;color:${C.ou};letter-spacing:.3em;margin-top:14px;opacity:.85">na Feira de Natal Feirarte</div>
      <div style="width:${d}px;height:${d}px;border-radius:50%;margin-top:${st ? 40 : 26}px;border:12px solid ${C.ou};box-shadow:0 30px 60px rgba(0,0,0,.45);${bg('feira/drizzle-print.jpg', '50% 50%')}"></div>
      <div class="tit" style="font-size:${st ? 112 : 96}px;margin-top:${st ? 40 : 26}px">Festival <i style="color:${C.ou}">de Fatias</i></div>
      <div style="display:flex;gap:22px;margin-top:${st ? 44 : 30}px">${DIAS.map(([a, d2, n]) => `<div style="width:${cw}px;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 14px 26px rgba(0,0,0,.35);color:${C.tx}"><div class="caps" style="background:${C.vm};color:#fff;font-size:20px;padding:10px 0">${d2}</div><div class="f" style="font-weight:900;font-size:${st ? 96 : 76}px;line-height:1;padding:10px 0 2px;color:${C.ve}">${n}</div><div class="caps" style="font-size:15px;color:${C.vm};padding-bottom:12px">${a}</div></div>`).join('')}</div>
      <div class="f" style="font-weight:800;font-size:34px;margin-top:22px;color:${C.ou}">das 17h às 23h</div></div>
    <div style="position:absolute;left:0;right:0;bottom:${st ? 300 : 50}px;display:flex;justify-content:center">${rodape(C.cr)}</div></div>`; },

  // 3 · Pin no mapa: foto de pistache em tela cheia e o cartão "estamos aqui".
  pin: (w, h) => { const st = h > 1400, bot = st ? 300 : 60;
    return `<div class="pg" style="width:${w}px;height:${h}px;${bg('feira/pistache-print.jpg', '50% 40%')};color:${C.tx}">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,52,31,.9) 0%,rgba(8,52,31,.55) 22%,rgba(8,52,31,0) 38%,rgba(8,52,31,0) 48%,rgba(8,52,31,.85) 100%)"></div>
    <div style="position:absolute;left:0;right:0;top:${st ? 230 : 56}px;text-align:center;color:#fff">${selo(C.vm, '#fff')}
      <div class="tit" style="font-size:${st ? 110 : 96}px;margin-top:18px;text-shadow:0 6px 30px rgba(0,0,0,.4)">A fatia te espera<br><i style="color:${C.ou}">na feira</i></div></div>
    <div style="position:absolute;left:60px;right:60px;bottom:${bot}px;background:${C.cr};border-radius:30px;padding:34px 40px;box-shadow:0 30px 60px rgba(0,0,0,.45)">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div><div class="caps" style="font-size:18px;color:${C.vm}">Festival de Fatias · estamos aqui</div>
        <div style="margin-top:14px">${rodape(C.ve)}</div></div>${marca(C.vi, 28)}</div>
      <div style="height:2px;background:rgba(14,74,47,.15);margin:24px 0"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;color:${C.ve}">
        <div class="f" style="font-weight:900;font-size:40px">Sex 18 · Sáb 19 · Dom 20</div>
        <div class="caps" style="background:${C.ve};color:${C.cr};border-radius:99px;padding:12px 22px;font-size:19px">17h às 23h</div></div></div></div>`; },

  // 4 · Polaroides: fundo vermelho, três fotos presas no varal, uma por dia.
  polaroides: (w, h) => { const st = h > 1400, top = st ? 250 : 64, y0 = st ? 760 : 470;
    const pol = (f, pos, x, y, r, leg) => `<div style="position:absolute;left:${x}px;top:${y}px;width:330px;background:#fff;padding:16px 16px 0;transform:rotate(${r}deg);box-shadow:0 20px 40px rgba(0,0,0,.4)"><div style="height:330px;${bg(f, pos)}"></div><div class="mao" style="text-align:center;font-size:46px;color:${C.ve};padding:6px 0 8px">${leg}</div></div>`;
    return `<div class="pg" style="width:${w}px;height:${h}px;background:radial-gradient(90% 60% at 50% 35%,#c81d28,${C.vm2} 85%);color:#fff">
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.04) 0 14px,transparent 14px 28px)"></div>
    <div style="position:absolute;left:0;right:0;top:${top}px;text-align:center">${selo(C.ve, C.cr)}
      <div class="tit" style="font-size:${st ? 124 : 108}px;margin-top:18px">3 dias de<br><i style="color:${C.ou}">fatia recheada</i></div></div>
    <svg width="${w}" height="${h}" style="position:absolute;left:0;top:0"><path d="M-10 ${y0 - 20} Q ${w / 2} ${y0 + 60} ${w + 10} ${y0 - 20}" stroke="${C.ou}" stroke-width="3" fill="none"/></svg>
    ${pol('feira/pistache-print.jpg', '50% 40%', 30, y0, -7, 'sex 18')}${pol('feira/drizzle-print.jpg', '50% 50%', 375, y0 + 40, 3, 'sáb 19')}${pol('ensaio/117.jpg', '50% 60%', 715, y0 + 5, 8, 'dom 20')}
    <div style="position:absolute;left:0;right:0;bottom:${st ? 300 : 56}px;display:flex;flex-direction:column;align-items:center;gap:16px">
      <div class="f" style="font-weight:800;font-size:36px;color:${C.ou}">das 17h às 23h · Feira de Natal</div>${rodape('#fff')}</div>
    <div style="position:absolute;right:56px;top:${st ? 236 : 40}px">${st ? '' : marca(C.ou, 26)}</div>
    ${st ? `<div style="position:absolute;left:0;right:0;bottom:${h - 300 + 40}px"></div><div style="position:absolute;left:0;right:0;top:${y0 + 520}px;display:flex;justify-content:center">${marca(C.ou, 34)}</div>` : ''}</div>`; },

  // 5 · Presente: o panetone aberto embrulhado com fita dourada e etiqueta "hoje, amanhã e domingo".
  presente: (w, h) => { const st = h > 1400, top = st ? 250 : 70, fh = st ? 960 : 640, fy = st ? 560 : 400;
    return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.ve};color:${C.cr}">
    <div style="position:absolute;inset:0;background:radial-gradient(circle at 20% 30%,rgba(255,255,255,.06),transparent 40%),radial-gradient(circle,rgba(232,207,149,.12) 2px,transparent 2.5px) 0 0/60px 60px"></div>
    <div style="position:absolute;left:0;right:0;top:${top}px;text-align:center">
      <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">Hoje, amanhã e domingo</div>
      <div class="tit" style="font-size:${st ? 116 : 100}px;margin-top:18px">Festival <i style="color:${C.ou}">de Fatias</i></div>
      <div style="font-size:30px;margin-top:12px;opacity:.9">na Feira de Natal Feirarte</div></div>
    <div style="position:absolute;left:90px;right:90px;top:${fy}px;height:${fh}px;border-radius:24px;${bg('ensaio/113.jpg', '50% 45%')};box-shadow:0 30px 60px rgba(0,0,0,.45)">
      <div style="position:absolute;top:0;bottom:0;left:calc(50% - 22px);width:44px;background:linear-gradient(90deg,${C.ou2},${C.ou},${C.ou2});opacity:.95"></div>
      <div style="position:absolute;left:0;right:0;top:calc(30% - 22px);height:44px;background:linear-gradient(180deg,${C.ou2},${C.ou},${C.ou2});opacity:.95"></div>
      <div style="position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#f6e2b0,${C.ou2});box-shadow:0 8px 20px rgba(0,0,0,.35)"></div>
      <div style="position:absolute;right:-30px;bottom:60px;transform:rotate(-8deg);background:${C.cr};color:${C.vm};border-radius:16px 16px 16px 16px;padding:18px 28px;box-shadow:0 14px 30px rgba(0,0,0,.4);text-align:center">
        <div class="caps" style="font-size:16px;color:${C.ve}">18 · 19 · 20 de dezembro</div><div class="f" style="font-weight:900;font-size:44px;line-height:1.05">17h às 23h</div></div></div>
    <div style="position:absolute;left:70px;right:70px;bottom:${st ? 300 : 54}px;display:flex;justify-content:space-between;align-items:flex-end">${rodape(C.cr)}${marca(C.ou, 30)}</div></div>`; },
};

const only = process.argv[2];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
let i = 0;
for (const [nome, fn] of Object.entries(V)) {
  i++;
  if (only && only !== nome) continue;
  for (const [fmt, w, h] of [['feed', 1080, 1350], ['stories', 1080, 1920]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const arq = path.join(root, 'build', `feira-${nome}-${fmt}.html`); fs.mkdirSync(path.dirname(arq), { recursive: true });
    fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn(w, h)}</body></html>`);
    await page.goto('file://' + arq, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.pg').screenshot({ path: path.join(OUT, `${i}-${nome}-${fmt}.png`) });
    await page.close();
  }
  console.log('✓', nome);
}
await browser.close();
