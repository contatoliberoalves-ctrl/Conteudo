// Gran Dooces · Natal 2026: carrosséis e posts inspirados em referências de confeitaria enviadas em 15/12/2026.
// Cada conjunto copia a MECÂNICA da referência (não o conteúdo dela), com as fotos do ensaio da Gran Dooces:
//   A  grade-9      9 posts que formam uma frase na grade do perfil (foto + granulado de filme, uma frase por post)
//   B  corda        carrossel contínuo: a corda laça os panetones de slide em slide ("Se você bobear...")
//   C  desembacar   carrossel do vidro embaçado que vai sendo limpo até mostrar o chocotone
//   D  desculpas    carrossel "Pedimos desculpas" com letras em adesivo creme sobre fotos de corte
//   E  nao-passa    meme "come fruta que passa!" em post (4:5) e story (9:16)
// Fotos: fotos-natal/ensaio/NNN.jpg e fotos-natal/recortes/NNN.png (recortes com rembg), fora do git.
// Uso: PW=$(npm root -g)/playwright CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-refs.mjs [filtro]
//      → saida/natal-refs/<conjunto>/NN.png
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright');
const OUT = path.join(root, 'saida', 'natal-refs'), BUILD = path.join(root, 'build', 'natal-refs');
const filtro = process.argv[2] || '';
fs.mkdirSync(BUILD, { recursive: true });

const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ve: '#B5172E', ou: '#E8CF95', ou2: '#C9A35B', cr: '#FBF1F1', pa: '#F7EFE6', rs: '#F3DCDD', tx: '#2A1216', ad: '#FFF6DA' };
const F = n => 'file://' + path.join(root, 'fotos-natal', 'ensaio', String(n).padStart(3, '0') + '.jpg');
const R = n => 'file://' + path.join(root, 'fotos-natal', 'recortes', n + '.png');
const PRAZO = '20/12', WHATS = '(87) 99975-0430';

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..900,100;1,9..144,300..900,100&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,700;9..40,800&family=Figtree:wght@700;800;900&family=Archivo:ital,wdth,wght@1,62..125,400..700&family=Imbue:opsz,wght@10..100,400..700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;background:#000}
.pg{position:relative;overflow:hidden}.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}
.ab{position:absolute}</style>`;
const GRAO = (op = .3, freq = .8) => `<div class="ab" style="inset:0;opacity:${op};mix-blend-mode:overlay;background:url(&quot;data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='360' height='360'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>&quot;)"></div>`;
const marca = (cor, s = 1) => `<div style="text-align:center;line-height:1;color:${cor}"><div class="f" style="font-weight:800;font-size:${40 * s}px;letter-spacing:-.01em">Gran Dooces</div><div style="font-weight:700;text-transform:uppercase;font-size:${11 * s}px;letter-spacing:.44em;margin:${7 * s}px -.44em 0 0">Confeitaria</div></div>`;
const brilho = (x, y, s, cor = C.ou2) => `<svg class="ab" viewBox="0 0 40 40" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px"><path d="M20 0C21 13 27 19 40 20C27 21 21 27 20 40C19 27 13 21 0 20C13 19 19 13 20 0Z" fill="${cor}"/></svg>`;
let rnd = 1; const r = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280;

const PECAS = []; // [conjunto, nome, html, w, h, clips?]
const add = (g, nome, html, w = 1080, h = 1350, clips) => PECAS.push({ g, nome, html, w, h, clips });

// ================= A · grade de 9 posts =================
const GRADE = [
  ['NESTE NATAL', 20, '50% 55%'], ['A CEIA FICA', 8, '50% 50%'], ['MAIS DOCE', 113, '50% 45%'],
  ['COM PANETONE', 26, '50% 55%'], ['FEITO À MÃO', 116, '50% 50%'], ['COM RECHEIO', 124, '50% 55%'],
  ['E DIVIDIDO', 109, '50% 45%'], ['COM QUEM', 95, '50% 55%'], ['A GENTE AMA', 83, '50% 55%'],
];
const tile = ([t, n, pos], i, s = 1) => `<div class="pg" style="width:${1080 * s}px;height:${1350 * s}px">
  <div class="ab" style="inset:0;background:url(${F(n)}) ${pos}/cover;filter:contrast(1.1) saturate(.86) sepia(.14) brightness(.96)"></div>
  <div class="ab" style="inset:0;background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 40%,rgba(30,6,8,.45) 100%)"></div>
  ${GRAO(.42, .95)}
  <div class="ab" style="left:0;right:0;top:${45 * s * 13.5}px;transform:translateY(-50%);text-align:center;font-family:Archivo;font-style:italic;font-stretch:84%;font-weight:500;font-size:${104 * s}px;letter-spacing:-.045em;color:#fff;text-shadow:0 ${3 * s}px ${18 * s}px rgba(0,0,0,.45)">${t}</div>
  ${i === 8 ? `<div class="ab" style="left:0;right:0;bottom:${70 * s}px;opacity:.9">${marca('#fff', .8 * s)}</div>` : ''}</div>`;
GRADE.forEach((g, i) => add('A-grade-9', `post-${9 - i}-de-9_grade-${String(i + 1).padStart(2, '0')}`, tile(g, i)));
// prévia de como fica no perfil (grade 3:4 corta as laterais do 4:5)
add('A-grade-9', '00-previa-do-perfil', `<div style="width:1080px;height:1440px;display:grid;grid-template-columns:repeat(3,1fr);gap:3px;background:#fff">${GRADE.map((g, i) => `<div style="overflow:hidden;width:358px;height:478px;position:relative"><div style="position:absolute;left:-12px;top:-9px;transform:scale(.3315);transform-origin:0 0">${tile(g, i)}</div></div>`).join('')}</div>`, 1080, 1440);

// ================= B · corda (carrossel contínuo de 5 slides) =================
{
  const W = 1080, N = 5, Y = 820;
  const prods = [ // recorte, largura em px, nome, linha 2
    { k: 1, img: '020', w: 470, ar: 1075 / 915, t1: 'Vai ficar sem seu', t2: 'chocotone' },
    { k: 2, img: '008', w: 470, ar: 1124 / 976, t1: 'Sem seu panetone', t2: 'de pistache' },
    { k: 3, img: '026', w: 560, ar: 1025 / 1063, t1: 'Sem o Dubai', t2: 'da ceia' },
  ].map(p => { const h = p.w * p.ar, cx = p.k * W + W / 2, bot = 1070; return { ...p, h, cx, top: bot - h, bot, rx: p.w / 2 - 6, y: Math.min(Y, bot - h * .38) }; });
  const fundo = k => [C.pa, C.rs, C.pa, C.rs, C.pa][k];
  const corda = (d, extra = '') => `<path d="${d}" stroke="${C.vi3}" stroke-width="25" fill="none" stroke-linecap="round" ${extra}/><path d="${d}" stroke="url(#tw)" stroke-width="20" fill="none" stroke-linecap="round" ${extra}/><path d="${d}" stroke="rgba(255,255,255,.22)" stroke-width="4" fill="none" stroke-linecap="round" transform="translate(0,-5)" ${extra}/>`;
  const defs = `<defs><pattern id="tw" patternUnits="userSpaceOnUse" width="20" height="20" patternTransform="rotate(38)"><rect width="20" height="20" fill="${C.ve}"/><rect width="8" height="20" fill="#FFF7F2"/></pattern>
    <filter id="bl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="12"/></filter><filter id="sh" x="-5%" y="-20%" width="110%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="7" flood-color="#3F0610" flood-opacity=".28"/></filter></defs>`;
  const arco = (p, dy, frente) => { const y = p.y + dy; return frente ? `M${p.cx + p.rx},${y} A${p.rx},40 0 0 1 ${p.cx - p.rx},${y}` : `M${p.cx - p.rx},${y} A${p.rx},40 0 0 1 ${p.cx + p.rx},${y}`; };
  // laço no chão do slide 1 e trechos entre os produtos
  const L = { cx: 420, cy: 1075, rx: 230, ry: 54 };
  const trechos = [];
  trechos.push(`M${L.cx + L.rx},${L.cy} C${L.cx + 420},${L.cy - 10} ${prods[0].cx - 520},${prods[0].y + 60} ${prods[0].cx - prods[0].rx},${prods[0].y + 26}`);
  for (let i = 0; i < 2; i++) { const a = prods[i], b = prods[i + 1]; trechos.push(`M${a.cx + a.rx},${a.y} C${a.cx + 420},${a.y + 120} ${b.cx - 420},${b.y + 140} ${b.cx - b.rx},${b.y + 26}`); }
  const bx = 4 * W + 540, by = 1000, z = prods[2];
  trechos.push(`M${z.cx + z.rx},${z.y} C${z.cx + 440},${z.y + 110} ${bx - 300},${by + 40} ${bx},${by}`);
  const laco = `M${bx},${by} C${bx - 150},${by - 150} ${bx - 230},${by + 40} ${bx},${by} M${bx},${by} C${bx + 150},${by - 150} ${bx + 230},${by + 40} ${bx},${by} M${bx},${by} C${bx - 30},${by + 60} ${bx - 60},${by + 110} ${bx - 110},${by + 170} M${bx},${by} C${bx + 40},${by + 70} ${bx + 70},${by + 120} ${bx + 120},${by + 160}`;
  const tit = (k, a, b, cor = C.vi) => `<div class="ab f" style="left:${k * W + 60}px;width:${W - 120}px;top:150px;text-align:center;color:${cor};font-weight:800;font-size:92px;line-height:1;letter-spacing:-.025em">${a}<br><i style="font-weight:700;color:${C.ve}">${b}</i></div>`;
  let html = `<div class="pg" style="width:${W * N}px;height:1350px">
    ${[0, 1, 2, 3, 4].map(k => `<div class="ab" style="left:${k * W}px;top:0;width:${W}px;height:1350px;background:${fundo(k)}"></div>`).join('')}
    ${GRAO(.18, .7)}
    <svg class="ab" style="left:0;top:0" width="${W * N}" height="1350">${defs}
      <ellipse cx="${L.cx}" cy="${L.cy + 24}" rx="${L.rx + 10}" ry="${L.ry}" fill="rgba(63,6,16,.16)" filter="url(#bl)"/>
      <g filter="url(#sh)">${corda(`M${L.cx + L.rx},${L.cy} A${L.rx},${L.ry} 0 1 1 ${L.cx - L.rx},${L.cy} A${L.rx},${L.ry} 0 0 1 ${L.cx + L.rx - 6},${L.cy + 10}`)}</g>
      ${prods.map(p => `<ellipse cx="${p.cx}" cy="${p.bot + 4}" rx="${p.w * .5}" ry="26" fill="rgba(63,6,16,.3)" filter="url(#bl)"/>${corda(arco(p, 0, 0), 'opacity=".9"')}${corda(arco(p, 26, 0), 'opacity=".9"')}`).join('')}
    </svg>
    ${prods.map(p => `<img class="ab" src="${R(p.img)}" style="left:${p.cx - p.w / 2}px;top:${p.top}px;width:${p.w}px;height:${p.h}px">`).join('')}
    <svg class="ab" style="left:0;top:0" width="${W * N}" height="1350">${defs}<g filter="url(#sh)">
      ${prods.map(p => corda(arco(p, 0, 1)) + corda(arco(p, 26, 1))).join('')}
      ${trechos.map(t => corda(t)).join('')}${corda(laco)}<circle cx="${bx}" cy="${by}" r="17" fill="${C.ve}" stroke="${C.vi3}" stroke-width="3"/></g></svg>
    <div class="ab f" style="left:60px;width:${W - 120}px;top:330px;text-align:center;color:${C.vi};font-weight:800;font-size:150px;line-height:1;letter-spacing:-.03em">Se você<br><i style="font-weight:700;color:${C.ve}">bobear...</i></div>
    ${prods.map(p => tit(p.k, p.t1, p.t2)).join('')}
    <div class="ab f" style="left:${4 * W + 60}px;width:${W - 120}px;top:150px;text-align:center;color:${C.vi};font-weight:800;font-size:92px;line-height:1;letter-spacing:-.025em">Garanta o seu<br><i style="font-weight:700;color:${C.ve}">antes que acabe</i></div>
    <div class="ab" style="left:${4 * W + 100}px;width:${W - 200}px;top:420px;text-align:center;color:${C.tx};font-size:40px;line-height:1.4">Encomendas até <b style="color:${C.vi}">${PRAZO}</b><br>pelo link da bio ou no WhatsApp<br><b style="color:${C.vi}">${WHATS}</b></div>
    ${brilho(830, 170, 90)}${brilho(780, 300, 44)}${brilho(905, 330, 52)}${brilho(130, 640, 46)}
    ${prods.map(p => brilho(p.cx + 330, 560, 54) + brilho(p.cx - 400, 960, 40)).join('')}${brilho(4 * W + 860, 760, 60)}${brilho(4 * W + 170, 880, 44)}
    ${[0, 1, 2, 3, 4].map(k => `<div class="ab" style="left:${k * W}px;width:${W}px;bottom:60px">${marca(C.vi, .82)}</div>`).join('')}
  </div>`;
  add('B-corda', 'slides', html, W * N, 1350, [0, 1, 2, 3, 4].map(k => ({ x: k * W, y: 0, width: W, height: 1350 })));
}

// ================= C · vidro embaçado =================
{
  const foto = 20, iw = 1080, ih = 2000 * 1080 / 1336, iy = -(ih - 1350) * .62;
  const gotas = (n, seed) => { rnd = seed; let o = ''; for (let i = 0; i < n; i++) { const x = r() * 1080, y = r() * 1350, s = 1 + Math.pow(r(), 3) * 7; o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.toFixed(1)}" fill="url(#gt)"/>`; } return o; };
  const escorridos = seed => { rnd = seed; let o = ''; for (let i = 0; i < 11; i++) { const x = 30 + r() * 1020, y0 = 100 + r() * 700, len = 120 + r() * 380; let d = `M${x.toFixed(0)},${y0.toFixed(0)}`; for (let y = y0; y < y0 + len; y += 60) d += ` L${(x + (r() - .5) * 8).toFixed(0)},${(y + 60).toFixed(0)}`; o += `<path d="${d}" stroke="black" stroke-width="${(3 + r() * 4).toFixed(1)}" opacity=".55" fill="none" stroke-linecap="round"/>`; } return o; };
  const vidro = (limpo, seed) => `<svg class="ab" style="inset:0" width="1080" height="1350"><defs>
      <filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="mole"><feGaussianBlur stdDeviation="1.6"/></filter><filter id="borda" filterUnits="userSpaceOnUse" x="-300" y="-300" width="1680" height="1950"><feTurbulence baseFrequency=".04" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="40"/><feGaussianBlur stdDeviation="8"/></filter>
      <radialGradient id="gt" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#2a1210" stop-opacity=".28"/></radialGradient>
      <mask id="m"><rect width="1080" height="1350" fill="white"/><g filter="url(#borda)" stroke="black" fill="black" stroke-linecap="round">${limpo}</g><g filter="url(#mole)">${escorridos(seed)}</g></mask></defs>
    <image href="${F(foto)}" x="0" y="${iy}" width="${iw}" height="${ih}"/>
    <g mask="url(#m)"><image href="${F(foto)}" x="-40" y="${iy - 40}" width="${iw + 80}" height="${ih + 80}" filter="url(#b)"/>
      <rect width="1080" height="1350" fill="#E9DED8" opacity=".42"/><g>${gotas(2200, seed + 3)}</g></g></svg>`;
  const S = [
    ['', `<div class="ab" style="left:0;right:0;top:560px;text-align:center;color:#FFF7EE;text-shadow:0 2px 20px rgba(60,20,10,.35)">
       <div style="font-weight:800;font-size:92px;letter-spacing:.01em;line-height:1">ARRASTE PARA</div>
       <div style="font-weight:300;font-size:72px;letter-spacing:.3em;margin:14px -.3em 0 0">DESEMBAÇAR</div>
       <svg width="480" height="60" viewBox="0 0 480 60" style="margin-top:26px"><path d="M10 40 C120 28 190 24 232 30 C246 32 252 14 240 12 C228 10 226 34 246 36 C300 40 380 34 470 26" stroke="${C.ou2}" stroke-width="4" fill="none" stroke-linecap="round"/></svg></div>`],
    [`<path d="M120,700 C330,560 640,470 1000,420" stroke-width="250" fill="none"/>`, ''],
    [`<path d="M90,760 C330,560 640,470 1010,420" stroke-width="290" fill="none"/><path d="M60,1010 C380,900 700,860 1040,840" stroke-width="300" fill="none"/><path d="M140,1230 C420,1160 700,1150 980,1180" stroke-width="260" fill="none"/>`, ''],
    [`<rect x="70" y="80" width="940" height="1190" rx="380" ry="380"/>`, `<div class="ab" style="left:0;right:0;top:56px">${marca('#FFF7EE', .8)}</div>
       <div class="ab f" style="left:40px;right:40px;bottom:130px;text-align:center;color:#fff;font-weight:900;font-size:70px;line-height:1.08;letter-spacing:-.01em;text-shadow:0 0 3px #2a0a0a,0 0 3px #2a0a0a,0 4px 16px rgba(0,0,0,.7)">Toque no link da bio e<br>garanta seu chocotone</div>`],
  ];
  S.forEach(([limpo, txt], i) => add('C-desembacar', String(i + 1).padStart(2, '0'), `<div class="pg" style="width:1080px;height:1350px">${vidro(limpo, 11 + i)}${GRAO(.12)}${txt}</div>`));
}

// ================= D · pedimos desculpas =================
{
  const adesivo = (linhas, { tam = 210, top = 90, rabo = false, sub } = {}) => {
    const camada = fundo => linhas.map(l => `<div style="display:inline-block;${fundo ? `background:${C.ad};padding:0 .1em;-webkit-text-stroke:${tam * .17}px ${C.ad};color:${C.ad}` : `padding:0 .1em;color:${C.vi3}`}">${l}</div>`).join('<br>');
    const box = `font-family:Imbue;font-variation-settings:'opsz' 100;font-weight:500;font-size:${tam}px;line-height:.84;text-align:center;text-transform:uppercase;letter-spacing:-.005em`;
    return `<div class="ab" style="left:0;right:0;top:${top}px;display:flex;justify-content:center"><div style="position:relative">
      <div style="${box};filter:drop-shadow(0 6px 14px rgba(40,8,12,.25))">${camada(1)}${sub ? `<br><div style="display:inline-block;background:${C.ad};font-size:.42em;padding:.12em .2em;margin-top:.15em;-webkit-text-stroke:${tam * .08}px ${C.ad};color:${C.ad}">${sub}</div>` : ''}</div>
      ${rabo ? `<div class="ab" style="left:50%;bottom:-${tam * .26}px;width:${tam * .3}px;height:${tam * .3}px;background:${C.ad};transform:translateX(-50%) rotate(45deg)"></div>` : ''}
      <div class="ab" style="inset:0;${box}">${camada(0)}${sub ? `<br><div style="display:inline-block;font-size:.42em;padding:.12em .2em;margin-top:.15em;color:${C.vi3}">${sub}</div>` : ''}</div></div></div>`;
  };
  const S = [
    [124, '50% 70%', ['Pedimos', 'desculpas'], { top: 120 }],
    [113, '50% 60%', ['Por ser...'], { top: 150, rabo: true }],
    [117, '50% 70%', ['O doce que', 'acaba antes', 'da ceia...'], { top: 80, tam: 170, rabo: true }],
    [95, '50% 75%', ['Mas não se', 'preocupe...'], { top: 110, rabo: true }],
    [83, '50% 75%', ['A gente', 'resolve isso!'], { top: 80, tam: 190, sub: `Encomende até ${PRAZO} · link na bio` }],
  ];
  S.forEach(([n, pos, l, o], i) => add('D-desculpas', String(i + 1).padStart(2, '0'), `<div class="pg" style="width:1080px;height:1350px">
    <div class="ab" style="inset:0;background:url(${F(n)}) ${pos}/cover;filter:saturate(1.05) brightness(1.02)"></div>${GRAO(.1)}${adesivo(l, o)}</div>`));
}

// ================= E · não passa =================
{
  const sh = 'text-shadow:0 2px 4px rgba(0,0,0,.45),0 6px 26px rgba(0,0,0,.55)';
  const peca = (w, h, topo, base, tam) => `<div class="pg" style="width:${w}px;height:${h}px">
    <div class="ab" style="inset:0;background:url(${F(125)}) 50% 62%/cover;filter:saturate(1.05)"></div>
    <div class="ab" style="inset:0;background:linear-gradient(180deg,rgba(25,6,6,.55) 0%,rgba(25,6,6,0) 30%,rgba(25,6,6,0) 66%,rgba(25,6,6,.5) 100%)"></div>
    <div class="ab" style="left:30px;right:30px;top:${topo}px;text-align:center;font-family:Figtree;font-weight:800;color:#FFF3D6;font-size:${tam}px;line-height:1.12;${sh}">“Tô com vontade de doce.”<br>“– come fruta que passa!”</div>
    <div class="ab" style="left:0;right:0;bottom:${base}px;text-align:center;font-family:Figtree;font-weight:900;color:#FFF3D6;font-size:${tam * 1.9}px;letter-spacing:-.01em;${sh}">NÃO PASSAAA!!</div>
    <div class="ab" style="left:0;right:0;bottom:${base - 70}px;text-align:center;opacity:.9">${marca('#FFF3D6', .7)}</div></div>`;
  add('E-nao-passa', 'post-4x5', peca(1080, 1350, 70, 150, 58));
  add('E-nao-passa', 'story-9x16', peca(1080, 1920, 260, 360, 70), 1080, 1920);
}

// ================= render =================
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
for (const p of PECAS) {
  if (filtro && !(p.g + '/' + p.nome).includes(filtro)) continue;
  const dir = path.join(OUT, p.g); fs.mkdirSync(dir, { recursive: true });
  const arq = path.join(BUILD, p.g + '-' + p.nome + '.html');
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${p.html}</body></html>`);
  await page.setViewportSize({ width: p.w, height: p.h });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
  if (p.clips) for (let i = 0; i < p.clips.length; i++) await page.screenshot({ path: path.join(dir, String(i + 1).padStart(2, '0') + '.png'), clip: p.clips[i] });
  else await page.screenshot({ path: path.join(dir, p.nome + '.png') });
  console.log('✓', p.g, p.nome);
}
await browser.close();
