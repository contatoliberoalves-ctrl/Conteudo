// Carrosséis em quadrinho do @liberofilho nos estilos das referências do autor:
//   minimalista: fundo branco sem quadro, traço tremido, letra de mão e um risco ligando a fala a quem fala;
//   tirinha: quadros finos lado a lado, bonecos de corpo inteiro no chão verde, assinatura na vertical;
//   colorido: webcomic com cenário (céu de fim de tarde, prédios, gramado), balões grandes e boneco sombreado.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node tirinhas.mjs [id] [estilo]
// Saída: saida/<id>/<estilo>/01.png… (1080×1350). Diálogos em dialogos.mjs.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { T, COR, boneco, efeitos } from './boneco.mjs';
import { CARROSSEIS } from './dialogos.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AQUI = path.dirname(fileURLToPath(import.meta.url));

// Boneco posicionado; com esp, x é a borda direita e ele olha para a esquerda.
const pessoa = (expr, x, y, s, esp = false, o = {}) =>
  `<g transform="translate(${x} ${y}) scale(${esp ? -s : s} ${s})">${boneco(expr, COR, o)}<g transform="translate(50 -100)">${efeitos(expr, COR, esp)}</g></g>`;
const marcar = s => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const caixa = (t, cls) => `<div class="txt ${cls}" style="left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.h}px;justify-content:${t.fim ? 'flex-end' : 'center'}"><span>${marcar(t.texto)}</span></div>`;

// Balão: elipse (ou grito com pontas) com cauda curva até `ponta`.
function balao(cx, cy, rx, ry, ponta, grito = false) {
  const [px, py] = ponta, b1 = [cx + (px - cx) * 0.45 - 55, cy + ry * 0.8], b2 = [cx + (px - cx) * 0.45 + 55, cy + ry * 0.8];
  const cauda = `M${b1} Q${(b1[0] + px) / 2 - 20},${(b1[1] + py) / 2} ${px},${py} Q${(b2[0] + px) / 2 + 10},${(b2[1] + py) / 2} ${b2} Z`;
  let forma;
  if (grito) {
    let d = ''; const n = 30;
    for (let k = 0; k < n * 2; k++) {
      const a = (k / (n * 2)) * Math.PI * 2, f = k % 2 ? 1.08 : 0.94;
      d += `${k ? 'L' : 'M'}${(cx + Math.cos(a) * rx * f).toFixed(1)},${(cy + Math.sin(a) * ry * f).toFixed(1)} `;
    }
    forma = `<path d="${d}Z" fill="#fff" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>`;
  } else forma = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${T}" stroke-width="6"/>`;
  return `<path d="${cauda}" fill="#fff" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>${forma}<path d="${cauda}" fill="#fff" transform="translate(0 -14)"/>`;
}

function cenario() {
  const predios = [[90, 120, 260], [230, 150, 380], [410, 110, 300], [540, 170, 470], [740, 140, 330], [900, 130, 250]];
  const base = 960;
  const janelas = (x, w, h) => { let d = ''; for (let i = x + 18; i < x + w - 8; i += 24) d += `M${i},${base - h + 16} L${i},${base} `; for (let j = base - h + 30; j < base; j += 28) d += `M${x + 8},${j} L${x + w - 8},${j} `; return d; };
  const arbustos = []; for (let x = -30; x < 1120; x += 70) arbustos.push([x, base - 6 + ((x * 7) % 18), 46 + ((x * 13) % 22)]);
  return `<defs>
      <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#77CFE4"/><stop offset=".38" stop-color="#C9EEDB"/><stop offset=".56" stop-color="#FBE6A0"/><stop offset=".7" stop-color="#F8C68C"/></linearGradient>
      <filter id="borra"><feGaussianBlur stdDeviation="20"/></filter></defs>
    <rect width="1080" height="1350" fill="url(#ceu)"/>
    <g filter="url(#borra)">
      <ellipse cx="40" cy="640" rx="170" ry="280" fill="#F09A9A" opacity=".85"/><ellipse cx="150" cy="520" rx="120" ry="140" fill="#F7B6A6" opacity=".8"/>
      <ellipse cx="760" cy="170" rx="330" ry="34" fill="#fff" opacity=".8" transform="rotate(-12 760 170)"/>
      <ellipse cx="880" cy="420" rx="280" ry="30" fill="#FFE07A" opacity=".9" transform="rotate(-22 880 420)"/>
      <ellipse cx="330" cy="300" rx="260" ry="24" fill="#FFE9A8" opacity=".8" transform="rotate(-8 330 300)"/></g>
    ${predios.map(([x, w, h]) => `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="#D5EEE6" stroke="#2B2B2B" stroke-width="3"/><path d="${janelas(x, w, h)}" stroke="#A7D2C6" stroke-width="2"/>`).join('')}
    ${arbustos.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#86AE5A" stroke="#2B2B2B" stroke-width="6"/>`).join('')}
    ${arbustos.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 3}" fill="#86AE5A"/>`).join('')}
    <rect y="${base}" width="1080" height="${1350 - base}" fill="#A3BF61"/><path d="M0,${base} L1080,${base}" stroke="#2B2B2B" stroke-width="4"/>
    <path d="M120,1040 q8,-14 16,0 q8,-14 16,0 M820,1010 q8,-14 16,0 q8,-14 16,0 M520,1100 q8,-14 16,0 q8,-14 16,0" fill="none" stroke="#5E7F35" stroke-width="4"/>`;
}

const ESTILOS = {
  minimalista: {
    fontes: 'Gochi+Hand',
    css: `.txt{font-family:'Gochi Hand';font-size:64px;line-height:1.14;text-transform:uppercase;color:#1A1A1A}.txt b{color:#D7263D;font-weight:400}
      .assina{position:absolute;left:0;right:0;bottom:62px;text-align:center;font-family:'Gochi Hand';font-size:36px;color:#666}`,
    slide(s) {
      const tremido = `<filter id="tremido"><feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>`;
      if (s.conclusao) return {
        svg: `<defs>${tremido}</defs><g filter="url(#tremido)">${pessoa('confiante', 340, 640, 1)}</g>`,
        html: caixa({ x: 90, y: 110, w: 900, h: 440, texto: s.conclusao }, 'conc') + '<div class="assina">@liberofilho</div>',
      };
      const [a, b] = s.quadros;
      return {
        svg: `<defs>${tremido}</defs><g filter="url(#tremido)">${pessoa(a.expr, 40, 640, 1)}${pessoa(b.expr, 1040, 640, 1, true)}</g>
          <g fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"><path d="M384,480 Q352,530 372,584"/><path d="M766,566 Q796,610 780,644"/></g>`,
        html: caixa({ x: 50, y: 120, w: 480, h: 345, texto: a.fala, fim: true }, '') + caixa({ x: 560, y: 250, w: 480, h: 300, texto: b.fala, fim: true }, '')
          + '<div class="assina">@liberofilho</div>',
      };
    },
  },
  tirinha: {
    fontes: 'Patrick+Hand',
    css: `.txt{font-family:'Patrick Hand';font-size:52px;line-height:1.08;text-transform:uppercase;color:#111;letter-spacing:.01em}.txt b{color:#C62828;font-weight:400}`,
    slide(s) {
      const o = { inteiro: true, k: 0.62 };
      const quadroF = (x, w) => `<rect x="${x}" y="135" width="${w}" height="1080" fill="#fff" stroke="#111" stroke-width="5"/>`;
      const chao = cx => `<ellipse cx="${cx}" cy="1158" rx="150" ry="22" fill="#7DBF5A"/>`;
      const assina = x => `<text x="${x}" y="1196" transform="rotate(-90 ${x} 1196)" font-family="Patrick Hand" font-size="30" fill="#333">@liberofilho</text>`;
      if (s.conclusao) return {
        svg: quadroF(40, 1000) + chao(540) + pessoa('confiante', 360, 444, 0.9, false, o) + assina(1020),
        html: caixa({ x: 90, y: 170, w: 900, h: 225, texto: s.conclusao }, 'conc'),
      };
      const [a, b] = s.quadros;
      return {
        svg: quadroF(40, 490) + quadroF(550, 490) + chao(285) + chao(795)
          + pessoa(a.expr, 125, 523, 0.8, false, o) + pessoa(b.expr, 955, 523, 0.8, true, o)
          + `<g stroke="#111" stroke-width="4" stroke-linecap="round"><path d="M405,428 L382,480"/><path d="M795,428 L792,478"/></g>` + assina(1020),
        html: caixa({ x: 70, y: 165, w: 430, h: 255, texto: a.fala, fim: true }, '') + caixa({ x: 580, y: 165, w: 430, h: 255, texto: b.fala, fim: true }, ''),
      };
    },
  },
  colorido: {
    fontes: 'Comic+Neue:wght@700',
    css: `.txt{font-family:'Comic Neue';font-weight:700;font-size:54px;line-height:1.1;text-transform:uppercase;color:#151515}.txt b{color:#D7263D}
      .assina{position:absolute;left:50%;top:16px;transform:translateX(-50%);font-family:'Comic Neue';font-weight:700;font-size:26px;color:#fff;background:rgba(20,20,20,.38);padding:4px 18px;border-radius:30px}`,
    slide(s) {
      const o = { sombra: true };
      if (s.conclusao) return {
        svg: cenario() + pessoa('confiante', 270, 600, 1.35, false, o) + balao(540, 285, 470, 210, [560, 610]),
        html: caixa({ x: 140, y: 125, w: 800, h: 320, texto: s.conclusao }, 'conc') + '<div class="assina">@liberofilho</div>',
      };
      const [a, b] = s.quadros;
      return {
        svg: cenario() + pessoa(a.expr, -10, 650, 1.25, false, o) + pessoa(b.expr, 1090, 650, 1.25, true, o)
          + balao(730, 470, 300, 105, [800, 650]) + balao(470, 200, 400, 130, [390, 520], a.expr === 'raiva'),
        html: caixa({ x: 130, y: 95, w: 680, h: 210, texto: a.fala }, '') + caixa({ x: 485, y: 395, w: 490, h: 150, texto: b.fala }, '')
          + '<div class="assina">@liberofilho</div>',
      };
    },
  },
};

const pagina = (E, s) => {
  const { svg, html } = E.slide(s);
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bangers&family=${E.fontes}&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1350px;background:#fff;position:relative;overflow:hidden}
svg{position:absolute;inset:0}.txt>span{display:block;width:100%}.txt{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden}
.conc{font-size:84px}${E.css}</style></head><body>
<svg viewBox="0 0 1080 1350" width="1080" height="1350">${svg}</svg>${html}</body></html>`;
};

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
      await page.setContent(pagina(ESTILOS[est], s), { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const el of document.querySelectorAll('.txt')) {
          const sp = el.firstElementChild; let f = parseFloat(getComputedStyle(el).fontSize);
          while ((sp.offsetHeight > el.clientHeight + 1 || sp.scrollWidth > sp.clientWidth + 1) && f > 20) el.style.fontSize = (f -= 2) + 'px';
        }
      });
      await page.screenshot({ path: path.join(dir, String(k + 1).padStart(2, '0') + '.png') });
      await page.close();
    }
    console.log('✓', c.id, est);
  }
}
await browser.close();
