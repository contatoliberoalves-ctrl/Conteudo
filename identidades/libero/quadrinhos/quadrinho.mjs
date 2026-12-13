// Quadrinho do @liberofilho: o boneco do Líbero redesenhado em traço de HQ (SVG, contorno preto grosso),
// fundo branco, dois quadros com balão de fala. Uso:
// CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node quadrinho.mjs [id]
// Saída: saida/<id>.png (1080×1350). Os diálogos ficam em QUADRINHOS, abaixo.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AQUI = path.dirname(fileURLToPath(import.meta.url));

const QUADRINHOS = [
  {
    id: 'oab-faculdade',
    quadros: [
      { expr: 'triste', fala: 'Eu ainda não passei na OAB…', lado: 'esquerda' },
      { expr: 'curioso', fala: 'E você conseguiu concluir a faculdade de Direito?', lado: 'direita' },
    ],
  },
];

const T = '#141414', PELE = '#C68A60', PELE2 = '#A86F48', CABELO = '#211C19', BLAZER = '#8D9097', BLAZER2 = '#6E7178', CAMISA = '#1D1D22';
const tr = `stroke="${T}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;

// Boneco da cintura para cima, viewBox 0 0 400 560. expr: 'triste' | 'curioso'.
function boneco(expr) {
  const triste = expr === 'triste';
  const inclina = triste ? 'rotate(6 200 330)' : 'rotate(-7 200 330)';
  const sobrancelhas = triste
    ? `<path d="M108,170 Q135,150 172,166" fill="none" ${tr} stroke-width="13"/><path d="M228,166 Q265,150 292,170" fill="none" ${tr} stroke-width="13"/>`
    : `<path d="M106,162 Q138,140 174,158" fill="none" ${tr} stroke-width="13"/><path d="M226,150 Q262,124 296,146" fill="none" ${tr} stroke-width="13"/>`;
  const olho = (cx) => triste
    ? `<ellipse cx="${cx}" cy="216" rx="21" ry="15" fill="#fff" stroke="${T}" stroke-width="4"/>
       <circle cx="${cx - 2}" cy="223" r="9" fill="#5A3A22"/><circle cx="${cx - 2}" cy="224" r="4.5" fill="${T}"/>
       <path d="M${cx - 24},212 Q${cx},200 ${cx + 24},208 L${cx + 24},203 L${cx - 24},203 Z" fill="${PELE}" stroke="none"/>
       <path d="M${cx - 23},210 Q${cx},201 ${cx + 23},207" fill="none" ${tr} stroke-width="5"/>`
    : `<ellipse cx="${cx}" cy="212" rx="21" ry="19" fill="#fff" stroke="${T}" stroke-width="4"/>
       <circle cx="${cx + 4}" cy="209" r="11" fill="#5A3A22"/><circle cx="${cx + 4}" cy="209" r="5.5" fill="${T}"/><circle cx="${cx + 8}" cy="204" r="3.5" fill="#fff"/>`;
  const boca = triste
    ? `<path d="M168,306 Q200,286 232,306" fill="none" ${tr} stroke-width="8"/>`
    : `<path d="M150,282 Q200,350 254,280 Q200,298 150,282 Z" fill="#fff" ${tr} stroke-width="6"/>
       <path d="M160,290 Q200,302 244,289" fill="none" stroke="${T}" stroke-width="3"/>
       <ellipse cx="118" cy="272" rx="18" ry="10" fill="#E2735E" opacity=".45"/><ellipse cx="284" cy="272" rx="18" ry="10" fill="#E2735E" opacity=".45"/>`;
  const extra = triste
    ? `<path d="M318,150 Q328,170 318,182 Q306,170 318,150 Z" fill="#8FC7F0" ${tr} stroke-width="4"/>`
    : '';
  // Braço: no curioso, mão erguida com o indicador apontando para cima ao lado do rosto.
  const braco = triste
    ? `<path d="M74,430 Q62,500 70,560" fill="none" ${tr} stroke-width="6"/><path d="M326,430 Q338,500 330,560" fill="none" ${tr} stroke-width="6"/>`
    : `<path d="M318,400 Q372,380 372,300 L336,296 Q338,350 300,372 Z" fill="${BLAZER}" ${tr}/>
       <g transform="translate(330 205)">
         <rect x="10" y="-60" width="22" height="80" rx="11" fill="${PELE}" ${tr} stroke-width="6"/>
         <path d="M-6,20 Q-10,70 18,92 Q52,96 60,62 Q64,30 46,16 L28,14 Z" fill="${PELE}" ${tr} stroke-width="6"/>
         <path d="M30,40 Q44,40 50,30" fill="none" stroke="${T}" stroke-width="4"/>
       </g>`;
  return `<g transform="${inclina}">
    <path d="M60,560 L62,430 Q70,368 140,352 L260,352 Q330,368 338,430 L340,560 Z" fill="${BLAZER}" ${tr}/>
    <path d="M168,350 L232,350 L218,560 L182,560 Z" fill="${CAMISA}" ${tr}/>
    <path d="M160,350 L200,480 L176,486 L130,372 Z" fill="${BLAZER2}" ${tr} stroke-width="6"/>
    <path d="M240,350 L200,480 L224,486 L270,372 Z" fill="${BLAZER2}" ${tr} stroke-width="6"/>
    ${braco}
    <rect x="174" y="300" width="52" height="64" fill="${PELE2}" ${tr} stroke-width="6"/>
    <ellipse cx="76" cy="222" rx="20" ry="30" fill="${PELE}" ${tr}/><ellipse cx="324" cy="222" rx="20" ry="30" fill="${PELE}" ${tr}/>
    <ellipse cx="200" cy="205" rx="124" ry="136" fill="${PELE}" ${tr}/>
    <path d="M78,178 Q76,70 200,62 Q324,70 322,178 Q306,118 200,112 Q94,118 78,178 Z" fill="${CABELO}" ${tr}/>
    <path d="M120,96 l6,-8 M150,84 l5,-9 M182,78 l3,-9 M214,78 l2,-9 M246,82 l-2,-9 M278,92 l-4,-8" stroke="#3A332E" stroke-width="4"/>
    ${sobrancelhas}
    ${olho(145)}${olho(255)}
    <rect x="102" y="180" width="86" height="66" rx="18" fill="none" ${tr} stroke-width="9"/>
    <rect x="212" y="180" width="86" height="66" rx="18" fill="none" ${tr} stroke-width="9"/>
    <path d="M188,206 Q200,198 212,206" fill="none" ${tr} stroke-width="8"/>
    <path d="M102,200 L82,196 M298,200 L318,196" ${tr} stroke-width="8"/>
    <path d="M196,236 Q188,262 200,268 Q212,268 214,260" fill="none" ${tr} stroke-width="5"/>
    ${boca}${extra}
  </g>`;
}

// Nuvem de chuva (triste) e pontos de exclamação/brilho (curioso), por cima do boneco.
const efeitos = {
  triste: `<g transform="translate(70 -20)">
      <path d="M40,90 Q20,90 22,70 Q24,48 50,52 Q58,24 92,30 Q118,14 140,40 Q172,38 172,66 Q176,92 148,92 Z" fill="#B9C2CF" ${tr} stroke-width="6"/>
      <path d="M60,108 l-8,22 M98,110 l-8,22 M136,108 l-8,22" stroke="#5F9BD6" stroke-width="7" stroke-linecap="round"/></g>`,
  curioso: `<g stroke="${T}" stroke-width="7" stroke-linecap="round">
      <path d="M60,150 l-30,-16 M80,110 l-22,-30 M120,88 l-6,-34"/></g>
      <text x="300" y="120" font-family="Bangers" font-size="110" fill="#FFD23F" stroke="${T}" stroke-width="5" paint-order="stroke">?</text>`,
};

function quadro(q, i) {
  const esq = q.lado === 'esquerda';
  const bw = esq ? 540 : 500, bh = q.fala.length > 30 ? 300 : 250;
  const bx = esq ? 420 : 40;         // balão
  const pessoa = esq ? 30 : 560;     // boneco
  const fs = q.fala.length > 30 ? 46 : 54;
  const cauda = esq ? `M${bx + 40},${60 + bh - 40} L${bx - 60},${60 + bh + 60} L${bx + 110},${60 + bh - 10} Z` : `M${bx + bw - 40},${60 + bh - 40} L${bx + bw + 70},${60 + bh + 60} L${bx + bw - 110},${60 + bh - 10} Z`;
  return `<div class="quadro">
    <svg viewBox="0 0 1000 575" width="1000" height="575">
      <defs><pattern id="ret${i}" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.1" fill="#E7E9EE"/></pattern></defs>
      <rect x="0" y="0" width="1000" height="575" fill="#fff"/>
      <rect x="${esq ? 0 : 500}" y="0" width="500" height="575" fill="url(#ret${i})"/>
      <g transform="translate(${pessoa} 95) scale(.86)"><g transform="translate(0 0)">${boneco(q.expr)}</g><g transform="translate(${esq ? 50 : 20} -100)">${efeitos[q.expr]}</g></g>
      <path d="${cauda}" fill="#fff" stroke="${T}" stroke-width="7" stroke-linejoin="round"/>
      <rect x="${bx}" y="60" width="${bw}" height="${bh}" rx="${bh / 2}" fill="#fff" stroke="${T}" stroke-width="7"/>
      <path d="${cauda}" fill="#fff" stroke="none" transform="translate(0 -10)"/>
      <foreignObject x="${bx + 55}" y="70" width="${bw - 110}" height="${bh - 20}"><div class="fala" style="height:${bh - 20}px;font-size:${fs}px">${q.fala}</div></foreignObject>
    </svg></div>`;
}

const pagina = c => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bangers&family=Comic+Neue:wght@700&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1350px;background:#fff}
body{display:flex;flex-direction:column;align-items:center;padding-top:60px;gap:34px;font-family:'Comic Neue',sans-serif}
.quadro{width:1000px;height:575px;border:9px solid ${T};box-shadow:12px 12px 0 ${T};overflow:hidden;background:#fff}
.quadro svg{display:block;margin:-9px}
.fala{height:230px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:52px;line-height:1.08;text-transform:uppercase;color:${T};letter-spacing:.01em}
.perfil{margin-top:4px;font-family:'Bangers';font-size:46px;letter-spacing:.06em;color:${T}}
.perfil span{background:#FFD23F;border:5px solid ${T};padding:2px 18px 0;box-shadow:6px 6px 0 ${T}}
</style></head><body>${c.quadros.map(quadro).join('')}<div class="perfil"><span>@liberofilho</span></div></body></html>`;

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(AQUI, 'saida'), { recursive: true });
for (const c of QUADRINHOS.filter(x => !process.argv[2] || x.id === process.argv[2])) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  await page.setContent(pagina(c), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(AQUI, 'saida', `${c.id}.png`) });
  await page.close();
  console.log('✓', c.id);
}
await browser.close();
