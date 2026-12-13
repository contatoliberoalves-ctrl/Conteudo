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

// expr: triste | raiva | confuso | curioso | confiante. lado: onde fica o boneco.
const CARROSSEIS = [
  {
    id: 'o-que-voce-ja-venceu',
    slides: [
      { quadros: [
        { expr: 'triste', fala: 'Eu ainda não passei na OAB…', lado: 'esquerda' },
        { expr: 'curioso', fala: 'E você conseguiu concluir a faculdade de Direito?', lado: 'direita' } ] },
      { quadros: [
        { expr: 'raiva', fala: 'Que raiva. Estou na repescagem!', lado: 'esquerda' },
        { expr: 'curioso', fala: 'E você passou na 1ª fase?', lado: 'direita' } ] },
      { quadros: [
        { expr: 'confuso', fala: 'Eu não sei qual material comprar pra estudar?', lado: 'esquerda' },
        { expr: 'curioso', fala: 'E você hoje pode escolher?', lado: 'direita' } ] },
      { conclusao: 'Não deixe que o que te falta te impeça de ver **o quanto você já venceu!**' },
    ],
  },
];

const T = '#141414';
const COR = { PELE: '#C68A60', PELE2: '#A86F48', CABELO: '#211C19', FIO: '#3A332E', BLAZER: '#8D9097', BLAZER2: '#6E7178', CAMISA: '#1D1D22',
  IRIS: '#5A3A22', BOCHECHA: '#E2735E', RAIVA: '#E2463A', VEIA: '#D7263D', GOTA: '#8FC7F0', NUVEM: '#B9C2CF', CHUVA: '#5F9BD6',
  VAPOR: '#F1F1F1', AMARELO: '#FFD23F' };
const PB = { PELE: '#FFFFFF', PELE2: '#E4E4E4', CABELO: '#111111', FIO: '#555555', BLAZER: '#BDBDBD', BLAZER2: '#8C8C8C', CAMISA: '#151515',
  IRIS: '#151515', BOCHECHA: '#9A9A9A', RAIVA: '#555555', VEIA: '#151515', GOTA: '#FFFFFF', NUVEM: '#9C9C9C', CHUVA: '#151515',
  VAPOR: '#FFFFFF', AMARELO: '#FFFFFF' };

const ESTILOS = {
  classico: { P: COR, fundo: () => '#fff', ret: { cor: '#E7E9EE', passo: 14, r: 2.1, metade: true }, fonte: "'Comic Neue'", peso: 700,
    selo: '#FFD23F', legenda: '#FFD23F', destaque: '#D7263D', linhas: false },
  pop: { P: COR, fundo: e => ({ triste: '#8EC3F5', raiva: '#FF6B5B', confuso: '#C9A6FF', curioso: '#FFD23F', confiante: '#4FD1C5' }[e]),
    ret: { cor: 'rgba(20,20,20,.16)', passo: 20, r: 4.2, metade: false }, fonte: "'Bangers'", peso: 400,
    selo: '#FF4F9A', legenda: '#fff', destaque: '#E8202E', linhas: false },
  nanquim: { P: PB, fundo: () => '#fff', ret: { cor: '#D2D2D2', passo: 9, r: 1.8, metade: true }, fonte: "'Comic Neue'", peso: 700,
    selo: '#fff', legenda: '#fff', destaque: T, linhas: true },
};

const tr = `stroke="${T}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
const L = (d, w = 13) => `<path d="${d}" fill="none" ${tr} stroke-width="${w}"/>`;

// Boneco da cintura para cima, viewBox 0 0 400 560.
function boneco(expr, P) {
  const inclina = { triste: 6, curioso: -7, raiva: 0, confuso: 5, confiante: -4 }[expr];
  const sobr = {
    triste: L('M108,170 Q135,150 172,166') + L('M228,166 Q265,150 292,170'),
    curioso: L('M106,162 Q138,140 174,158') + L('M226,150 Q262,124 296,146'),
    confiante: L('M106,160 Q138,142 174,156') + L('M226,156 Q262,142 294,160'),
    raiva: L('M106,156 L174,184', 16) + L('M226,184 L294,156', 16),
    confuso: L('M106,156 Q138,132 174,150') + L('M228,180 L294,170'),
  }[expr];
  const olho = cx => ({
    triste: `<ellipse cx="${cx}" cy="216" rx="21" ry="15" fill="#fff" stroke="${T}" stroke-width="4"/>
       <circle cx="${cx - 2}" cy="223" r="9" fill="${P.IRIS}"/><circle cx="${cx - 2}" cy="224" r="4.5" fill="${T}"/>
       <path d="M${cx - 24},212 Q${cx},200 ${cx + 24},208 L${cx + 24},203 L${cx - 24},203 Z" fill="${P.PELE}"/>
       <path d="M${cx - 23},210 Q${cx},201 ${cx + 23},207" fill="none" ${tr} stroke-width="5"/>`,
    curioso: `<ellipse cx="${cx}" cy="212" rx="21" ry="19" fill="#fff" stroke="${T}" stroke-width="4"/>
       <circle cx="${cx + 4}" cy="209" r="11" fill="${P.IRIS}"/><circle cx="${cx + 4}" cy="209" r="5.5" fill="${T}"/><circle cx="${cx + 8}" cy="204" r="3.5" fill="#fff"/>`,
    raiva: `<ellipse cx="${cx}" cy="218" rx="20" ry="12" fill="#fff" stroke="${T}" stroke-width="4"/>
       <circle cx="${cx}" cy="219" r="7" fill="${T}"/>`,
    confuso: `<ellipse cx="${cx}" cy="212" rx="20" ry="18" fill="#fff" stroke="${T}" stroke-width="4"/>
       <circle cx="${cx - 5}" cy="204" r="9" fill="${P.IRIS}"/><circle cx="${cx - 5}" cy="204" r="4.5" fill="${T}"/>`,
    confiante: L(`M${cx - 20},222 Q${cx},198 ${cx + 20},222`, 8),
  }[expr]);
  const bochechas = `<ellipse cx="118" cy="272" rx="18" ry="10" fill="${P.BOCHECHA}" opacity=".45"/><ellipse cx="284" cy="272" rx="18" ry="10" fill="${P.BOCHECHA}" opacity=".45"/>`;
  const boca = {
    triste: L('M168,306 Q200,286 232,306', 8),
    curioso: `<path d="M150,282 Q200,350 254,280 Q200,298 150,282 Z" fill="#fff" ${tr} stroke-width="6"/>
       <path d="M160,290 Q200,302 244,289" fill="none" stroke="${T}" stroke-width="3"/>${bochechas}`,
    confiante: L('M150,280 Q200,334 250,280', 8) + L('M146,274 l-8,8 M254,274 l8,8', 6) + bochechas,
    raiva: `<rect x="156" y="280" width="90" height="36" rx="10" fill="#fff" ${tr} stroke-width="6"/>
       <path d="M156,298 L246,298 M178,280 L178,316 M201,280 L201,316 M224,280 L224,316" stroke="${T}" stroke-width="3.5"/>`,
    confuso: L('M158,298 q12,-12 22,0 t22,0 t22,0 t22,0', 7),
  }[expr];
  const extra = {
    triste: `<path d="M318,150 Q328,170 318,182 Q306,170 318,150 Z" fill="${P.GOTA}" ${tr} stroke-width="4"/>`,
    raiva: `<ellipse cx="200" cy="150" rx="104" ry="44" fill="${P.RAIVA}" opacity=".22"/>
       <path d="M150,118 L150,140 M168,112 L168,140 M186,110 L186,140 M214,110 L214,140 M232,112 L232,140 M250,118 L250,140" stroke="${T}" stroke-width="4" opacity="${P === PB ? '.5' : '0'}"/>
       <g transform="translate(286 96) rotate(10)" stroke="${P.VEIA}" stroke-width="9" stroke-linecap="round" fill="none">
         <path d="M-26,-8 Q-8,-8 -8,-26"/><path d="M8,-26 Q8,-8 26,-8"/><path d="M26,8 Q8,8 8,26"/><path d="M-8,26 Q-8,8 -26,8"/></g>`,
    confuso: `<path d="M84,150 Q92,166 84,176 Q74,166 84,150 Z" fill="${P.GOTA}" ${tr} stroke-width="4"/>
       <g transform="translate(322 132) rotate(-62)">
         <path d="M-10,-18 Q-4,-40 18,-36 L60,-30 Q74,-24 66,-12 L22,-6 Q46,2 40,16 Q30,30 6,24 Q-20,14 -10,-18 Z" fill="${P.PELE}" ${tr} stroke-width="6"/>
         <path d="M20,-20 L52,-18 M18,-8 L44,-6" stroke="${T}" stroke-width="4" stroke-linecap="round"/></g>`,
  }[expr] || '';
  const mangaDir = `<path d="M318,400 Q372,380 372,300 L336,296 Q338,350 300,372 Z" fill="${P.BLAZER}" ${tr}/>`;
  const dedo = `<g transform="translate(330 205)">
         <rect x="10" y="-60" width="22" height="80" rx="11" fill="${P.PELE}" ${tr} stroke-width="6"/>
         <path d="M-6,20 Q-10,70 18,92 Q52,96 60,62 Q64,30 46,16 L28,14 Z" fill="${P.PELE}" ${tr} stroke-width="6"/>
         <path d="M30,40 Q44,40 50,30" fill="none" stroke="${T}" stroke-width="4"/></g>`;
  const bracoEsq = `<path d="M74,430 Q62,500 70,560" fill="none" ${tr} stroke-width="6"/>`;
  const bracoDir = `<path d="M326,430 Q338,500 330,560" fill="none" ${tr} stroke-width="6"/>`;
  const braco = {
    triste: bracoEsq + bracoDir,
    curioso: mangaDir + dedo,
    confiante: mangaDir + `<g transform="translate(328 214)">
         <path d="M-6,30 Q-10,84 22,96 Q58,96 62,62 Q64,30 44,22 Z" fill="${P.PELE}" ${tr} stroke-width="6"/>
         <rect x="0" y="-36" width="26" height="70" rx="13" fill="${P.PELE}" ${tr} stroke-width="6" transform="rotate(-12 13 0)"/>
         <path d="M10,50 Q34,54 56,48 M8,70 Q34,74 56,68" fill="none" stroke="${T}" stroke-width="4"/></g>`,
    raiva: `<path d="M318,420 Q372,410 380,330 L342,322 Q340,372 300,384 Z" fill="${P.BLAZER}" ${tr}/>
       <g transform="translate(332 252)"><path d="M-8,10 Q-12,-24 22,-30 Q60,-30 62,4 Q64,40 30,46 Q-4,46 -8,10 Z" fill="${P.PELE}" ${tr} stroke-width="6"/>
         <path d="M4,-8 Q24,-2 50,-10 M2,12 Q26,18 52,10 M4,30 Q26,34 48,28" fill="none" stroke="${T}" stroke-width="4"/></g>`,
    confuso: `<path d="M318,400 Q392,350 372,190 L334,196 Q346,320 300,372 Z" fill="${P.BLAZER}" ${tr}/>` + bracoEsq,
  }[expr];
  return `<g transform="rotate(${inclina} 200 330)">
    <path d="M60,560 L62,430 Q70,368 140,352 L260,352 Q330,368 338,430 L340,560 Z" fill="${P.BLAZER}" ${tr}/>
    <path d="M168,350 L232,350 L218,560 L182,560 Z" fill="${P.CAMISA}" ${tr}/>
    <path d="M160,350 L200,480 L176,486 L130,372 Z" fill="${P.BLAZER2}" ${tr} stroke-width="6"/>
    <path d="M240,350 L200,480 L224,486 L270,372 Z" fill="${P.BLAZER2}" ${tr} stroke-width="6"/>
    ${braco}
    <rect x="174" y="300" width="52" height="64" fill="${P.PELE2}" ${tr} stroke-width="6"/>
    <ellipse cx="76" cy="222" rx="20" ry="30" fill="${P.PELE}" ${tr}/><ellipse cx="324" cy="222" rx="20" ry="30" fill="${P.PELE}" ${tr}/>
    <ellipse cx="200" cy="205" rx="124" ry="136" fill="${P.PELE}" ${tr}/>
    <path d="M78,178 Q76,70 200,62 Q324,70 322,178 Q306,118 200,112 Q94,118 78,178 Z" fill="${P.CABELO}" ${tr}/>
    <path d="M120,96 l6,-8 M150,84 l5,-9 M182,78 l3,-9 M214,78 l2,-9 M246,82 l-2,-9 M278,92 l-4,-8" stroke="${P.FIO}" stroke-width="4"/>
    ${sobr}
    ${olho(145)}${olho(255)}
    <rect x="102" y="180" width="86" height="66" rx="18" fill="none" ${tr} stroke-width="9"/>
    <rect x="212" y="180" width="86" height="66" rx="18" fill="none" ${tr} stroke-width="9"/>
    <path d="M188,206 Q200,198 212,206" fill="none" ${tr} stroke-width="8"/>
    <path d="M102,200 L82,196 M298,200 L318,196" ${tr} stroke-width="8"/>
    <path d="M196,236 Q188,262 200,268 Q212,268 214,260" fill="none" ${tr} stroke-width="5"/>
    ${boca}${extra}
  </g>`;
}

// Efeitos por cima do boneco (coordenadas do boneco deslocadas em +50, -100).
function efeitos(expr, P) {
  const interrog = (x, y, s, r = 0) => `<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" font-family="Bangers" font-size="${s}" fill="${P.AMARELO}" stroke="${T}" stroke-width="5" paint-order="stroke">?</text>`;
  const vapor = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M10,40 Q-8,40 -4,22 Q0,6 18,10 Q24,-6 44,0 Q62,-4 64,16 Q80,22 70,38 Q62,48 46,44 Q34,56 20,48 Z" fill="${P.VAPOR}" ${tr} stroke-width="6"/></g>`;
  const brilho = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0,-30 Q4,-4 30,0 Q4,4 0,30 Q-4,4 -30,0 Q-4,-4 0,-30 Z" fill="${P.AMARELO}" ${tr} stroke-width="5"/>`;
  return {
    triste: `<g transform="translate(70 -20)">
      <path d="M40,90 Q20,90 22,70 Q24,48 50,52 Q58,24 92,30 Q118,14 140,40 Q172,38 172,66 Q176,92 148,92 Z" fill="${P.NUVEM}" ${tr} stroke-width="6"/>
      <path d="M60,108 l-8,22 M98,110 l-8,22 M136,108 l-8,22" stroke="${P.CHUVA}" stroke-width="7" stroke-linecap="round"/></g>`,
    curioso: `<g stroke="${T}" stroke-width="7" stroke-linecap="round"><path d="M60,150 l-30,-16 M80,110 l-22,-30 M120,88 l-6,-34"/></g>${interrog(300, 120, 110)}`,
    raiva: vapor(-60, 150, 1.1) + vapor(300, 120, 1.2) + vapor(-30, 80, .7),
    confuso: interrog(-30, 150, 80, -18) + interrog(310, 60, 70, 14) + interrog(60, 50, 54, -6),
    confiante: brilho(-10, 140, 1) + brilho(330, 110, 1.3) + brilho(40, 50, .7) + brilho(360, 260, .6),
  }[expr];
}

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
