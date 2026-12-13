// Quadrinhos do @liberofilho: o boneco do Líbero redesenhado em traço de HQ (SVG, contorno preto grosso),
// em carrossel 1080×1350: páginas com dois quadros (desabafo → pergunta) e uma página de conclusão.
// Três estilos: classico (fundo branco e retícula cinza), pop (pop-art colorido) e nanquim (preto e branco, mangá).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node quadrinho.mjs [id] [estilo]
// Saída: saida/<id>/<estilo>/01.png… Os textos ficam em CARROSSEIS, abaixo.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AQUI = path.dirname(fileURLToPath(import.meta.url));

import { CARROSSEIS } from './dialogos.mjs';
import { T, COR, PB, boneco, efeitos } from './boneco.mjs';

const ESTILOS = {
  classico: { P: COR, fundo: () => '#fff', ret: { cor: '#E7E9EE', passo: 14, r: 2.1, metade: true }, fonte: "'Comic Neue'", peso: 700,
    selo: '#FFD23F', legenda: '#FFD23F', destaque: '#D7263D', linhas: false },
  pop: { P: COR, fundo: e => ({ triste: '#8EC3F5', raiva: '#FF6B5B', confuso: '#C9A6FF', curioso: '#FFD23F', confiante: '#4FD1C5' }[e]),
    ret: { cor: 'rgba(20,20,20,.16)', passo: 20, r: 4.2, metade: false }, fonte: "'Bangers'", peso: 400,
    selo: '#FF4F9A', legenda: '#fff', destaque: '#E8202E', linhas: false },
  nanquim: { P: PB, fundo: () => '#fff', ret: { cor: '#D2D2D2', passo: 9, r: 1.8, metade: true }, fonte: "'Comic Neue'", peso: 700,
    selo: '#fff', legenda: '#fff', destaque: T, linhas: true },
};

// Linhas de fundo do estilo nanquim: chuva de traços (triste) ou explosão radial (demais).
function linhas(expr, cx, cy, w) {
  let s = '';
  if (expr === 'triste') {
    for (let x = 8; x < w; x += 22) s += `M${x},0 L${x},${150 + ((x * 37) % 120)} `;
    return `<path d="${s}" stroke="#151515" stroke-width="3" opacity=".75"/>`;
  }
  const n = 64;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (i % 3) * 0.02, r1 = 250 + (i * 53 % 90), r2 = 900;
    s += `M${(cx + Math.cos(a) * r1).toFixed(1)},${(cy + Math.sin(a) * r1).toFixed(1)} L${(cx + Math.cos(a) * r2).toFixed(1)},${(cy + Math.sin(a) * r2).toFixed(1)} `;
  }
  return `<path d="${s}" stroke="#151515" stroke-width="2.5" opacity=".6"/>`;
}

function fundoQuadro(E, expr, i, w, h, metade, cx, cy) {
  const r = E.ret;
  return `<defs><pattern id="ret${i}" width="${r.passo}" height="${r.passo}" patternUnits="userSpaceOnUse"><circle cx="${r.passo / 2}" cy="${r.passo / 2}" r="${r.r}" fill="${r.cor}"/></pattern></defs>
    <rect width="${w}" height="${h}" fill="${E.fundo(expr)}"/>
    <rect x="${metade ? metade[0] : 0}" width="${metade ? metade[1] : w}" height="${h}" fill="url(#ret${i})"/>
    ${E.linhas ? linhas(expr, cx, cy, w) : ''}`;
}

function balao(q, bx, by, bw, bh, esq) {
  const cauda = esq
    ? `M${bx + 40},${by + bh - 40} L${bx - 60},${by + bh + 60} L${bx + 110},${by + bh - 10} Z`
    : `M${bx + bw - 40},${by + bh - 40} L${bx + bw + 70},${by + bh + 60} L${bx + bw - 110},${by + bh - 10} Z`;
  let forma;
  if (q.expr === 'raiva') { // balão de grito, com pontas
    const cx = bx + bw / 2, cy = by + bh / 2, n = 26; let d = '';
    for (let k = 0; k < n * 2; k++) {
      const a = (k / (n * 2)) * Math.PI * 2, f = k % 2 ? 1 : 0.86;
      d += `${k ? 'L' : 'M'}${(cx + Math.cos(a) * (bw / 2 + 16) * f).toFixed(1)},${(cy + Math.sin(a) * (bh / 2 + 22) * f).toFixed(1)} `;
    }
    forma = `<path d="${d}Z" fill="#fff" stroke="${T}" stroke-width="7" stroke-linejoin="round"/>`;
  } else forma = `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${bh / 2}" fill="#fff" stroke="${T}" stroke-width="7"/>`;
  return `<path d="${cauda}" fill="#fff" stroke="${T}" stroke-width="7" stroke-linejoin="round"/>${forma}
    <path d="${cauda}" fill="#fff" transform="translate(0 -12)"/>
    <foreignObject x="${bx + 55}" y="${by + 14}" width="${bw - 110}" height="${bh - 28}"><div class="fala" style="height:${bh - 28}px"><span>${q.fala.replace('ª', '<span style="font-family:\'Comic Neue\';font-weight:700;text-transform:none">ª</span>')}</span></div></foreignObject>`;
}

function quadro(E, q, i) {
  const esq = q.lado === 'esquerda';
  const bw = esq ? (q.expr === 'raiva' ? 500 : 540) : 500, bh = 290, bx = esq ? 420 : 40, by = 62;
  const pessoa = esq ? 30 : 560;
  return `<div class="quadro"><svg viewBox="0 0 1000 575" width="1000" height="575">
      ${fundoQuadro(E, q.expr, i, 1000, 575, E.ret.metade ? [esq ? 0 : 500, 500] : null, pessoa + 172, 275)}
      <g transform="translate(${pessoa} 95) scale(.86)">${boneco(q.expr, E.P)}<g transform="translate(${esq ? 50 : 20} -100)">${efeitos(q.expr, E.P)}</g></g>
      ${balao(q, bx, by, bw, bh, esq)}
    </svg></div>`;
}

const marcar = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

function conclusao(E, texto) {
  const w = 1000, h = 1130;
  return `<div class="quadro" style="height:${h}px"><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
      ${fundoQuadro(E, 'confiante', 9, w, h, null, 500, 820)}
      <g transform="translate(250 470) scale(1.25)">${boneco('confiante', E.P)}<g transform="translate(20 -100)">${efeitos('confiante', E.P)}</g></g>
      <rect x="64" y="56" width="872" height="370" fill="${E.legenda}" stroke="${T}" stroke-width="8"/>
      <foreignObject x="104" y="76" width="792" height="330"><div class="legenda"><span>${marcar(texto)}</span></div></foreignObject>
    </svg></div>`;
}

const pagina = (E, s, ultimo) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@700&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1350px;background:#fff}
body{display:flex;flex-direction:column;align-items:center;padding-top:60px;gap:34px;font-family:'Comic Neue',sans-serif}
.quadro{width:1000px;height:575px;border:9px solid ${T};box-shadow:12px 12px 0 ${T};overflow:hidden;background:#fff;flex:none}
.quadro svg{display:block;margin:-9px}
.fala{display:flex;align-items:center;justify-content:center;text-align:center;font-family:${E.fonte};font-weight:${E.peso};font-size:58px;line-height:1.08;text-transform:uppercase;color:${T};letter-spacing:.02em;overflow:hidden}
.legenda{height:330px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:'Bangers';font-size:84px;line-height:1.04;letter-spacing:.03em;text-transform:uppercase;color:${T}}
.legenda b{font-weight:400;color:${E.destaque};${E.destaque === T ? 'background:#151515;color:#fff;padding:0 10px;box-decoration-break:clone;-webkit-box-decoration-break:clone' : ''}}
.rodape{width:1000px;display:flex;align-items:center;justify-content:${ultimo ? 'center' : 'space-between'};margin-top:4px;font-family:'Bangers';color:${T}}
.perfil{font-size:46px;letter-spacing:.06em;background:${E.selo};border:5px solid ${T};padding:2px 18px 0;box-shadow:6px 6px 0 ${T}}
.seta{font-size:40px;letter-spacing:.06em}
</style></head><body>
${s.conclusao ? conclusao(E, s.conclusao) : s.quadros.map((q, i) => quadro(E, q, i)).join('')}
<div class="rodape"><span class="perfil">@liberofilho</span>${ultimo ? '' : '<span class="seta">ARRASTA ➜</span>'}</div></body></html>`;

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const [fid, fest] = process.argv.slice(2);
for (const c of CARROSSEIS.filter(x => !fid || x.id === fid)) {
  for (const est of Object.keys(ESTILOS).filter(e => !fest || e === fest)) {
    const dir = path.join(AQUI, 'saida', c.id, est);
    fs.mkdirSync(dir, { recursive: true });
    for (const [k, s] of c.slides.entries()) {
      const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
      await page.setContent(pagina(ESTILOS[est], s, k === c.slides.length - 1), { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const el of document.querySelectorAll('.fala,.legenda')) {
          let f = parseFloat(getComputedStyle(el).fontSize);
          while ((el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) && f > 20) el.style.fontSize = (f -= 2) + 'px';
        }
      });
      await page.screenshot({ path: path.join(dir, String(k + 1).padStart(2, '0') + '.png') });
      await page.close();
    }
    console.log('✓', c.id, est);
  }
}
await browser.close();
