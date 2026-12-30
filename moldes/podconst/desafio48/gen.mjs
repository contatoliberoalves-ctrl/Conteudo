// Kit "Podconst · Desafio Reta Final OAB 48".
// Gera SVGs editáveis (texto vivo em Poppins, imagens embutidas) e PNGs a partir deles.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium node gen.mjs
// Precisa de marca/podconst-crop.png e fotos/dupla-web.png (fora do git).
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const C = { navy: '#101F43', azul: '#006CFF', branco: '#FFFFFF', verde: '#B5EFB3', navy2: '#16295A', cinza: '#E8ECF5' };
const OUT = 'saida';
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
const LOGO = b64('marca/podconst-crop.png'); // 1749×957
const DUPLA = b64('fotos/dupla-web.png');     // 1000×1359
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const F = `font-family="Poppins, sans-serif"`;

const svg = (w, h, body, defs = '') => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
  <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.azul}" stop-opacity=".55"/><stop offset="1" stop-color="${C.azul}" stop-opacity="0"/></radialGradient>
  <pattern id="grade" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#FFFFFF" stroke-opacity=".05" stroke-width="1.5"/></pattern>
  <pattern id="pontos" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="${C.azul}" fill-opacity=".14"/></pattern>
  ${defs}
</defs>
${body}
</svg>`;

const t = (x, y, txt, { s = 32, w = 600, c = C.branco, a = 'start', ls = 0, op = 1 } = {}) =>
  `<text x="${x}" y="${y}" ${F} font-size="${s}" font-weight="${w}" fill="${c}" text-anchor="${a}" letter-spacing="${ls}"${op < 1 ? ` opacity="${op}"` : ''}>${esc(txt)}</text>`;
const logo = (x, y, w) => `<image x="${x}" y="${y}" width="${w}" height="${(w * 957 / 1749).toFixed(1)}" href="${LOGO}"/>`;
const dupla = (x, y, h) => `<image x="${x}" y="${y}" width="${(h * 1000 / 1359).toFixed(1)}" height="${h}" href="${DUPLA}"/>`;

// Ícones (traço branco ou na cor pedida), desenhados num quadro 48×48.
const ICON = {
  questao: c => `<rect x="7" y="6" width="34" height="36" rx="6" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M15 18l4 4 7-8M15 32h18" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  quiz: c => `<circle cx="24" cy="24" r="17" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M18.5 19a5.5 5.5 0 1 1 7.5 5.1c-1.3.6-2 1.5-2 2.9v1.5" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><circle cx="24" cy="34.5" r="2.3" fill="${c}"/>`,
  pdf: c => `<path d="M12 5h17l9 9v29H12z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M29 5v9h9M18 25h13M18 32h13" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  dica: c => `<path d="M24 6a13 13 0 0 0-7.5 23.6c1.3 1 2 2.4 2 4V35h11v-1.4c0-1.6.7-3 2-4A13 13 0 0 0 24 6z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M19 41h10" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  resumo: c => `<path d="M27 4L11 27h12l-3 17 17-24H25z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`,
  mapa: c => `<circle cx="24" cy="24" r="6" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="9" cy="10" r="4" fill="${c}"/><circle cx="40" cy="11" r="4" fill="${c}"/><circle cx="9" cy="38" r="4" fill="${c}"/><circle cx="39" cy="38" r="4" fill="${c}"/><path d="M12 13l7 7M37 14l-8 6M12 35l7-7M36 35l-7-7" stroke="${c}" stroke-width="3"/>`,
  aula: c => `<rect x="4" y="9" width="40" height="27" rx="5" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M20 16v13l11-6.5z" fill="${c}"/><path d="M16 42h16" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  balao: c => `<path d="M8 8h32a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H22l-9 8v-8H8a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`,
  chama: c => `<path d="M24 4c2 8 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 5-12 1 4 3 6 5 6-1-6 0-12 2-18z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`,
  radar: c => `<circle cx="24" cy="24" r="19" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="24" cy="24" r="11" fill="none" stroke="${c}" stroke-width="3"/><path d="M24 24L37 11" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><circle cx="31" cy="30" r="3" fill="${c}"/><circle cx="24" cy="24" r="2.5" fill="${c}"/>`,
  bandeira: c => `<path d="M12 44V5" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><path d="M12 7h24l-5 8 5 8H12" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`,
  cadeado: c => `<rect x="10" y="21" width="28" height="22" rx="5" fill="${c}"/><path d="M16 21v-6a8 8 0 0 1 16 0v6" fill="none" stroke="${c}" stroke-width="4.5"/>`,
};
const icon = (nome, x, y, tam, c) => `<g transform="translate(${x} ${y}) scale(${tam / 48})">${ICON[nome](c)}</g>`;

// Trilha de progresso (checkpoints), o elemento de jogo que se repete no kit.
function trilha(x, y, w, n, feitos, { r = 9, cor = C.verde, vazio = 'rgba(255,255,255,.22)' } = {}) {
  const passo = w / (n - 1);
  let s = `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${vazio}" stroke-width="${r * .55}" stroke-linecap="round"/>`;
  s += `<line x1="${x}" y1="${y}" x2="${x + passo * (feitos - 1)}" y2="${y}" stroke="${cor}" stroke-width="${r * .55}" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) {
    const cx = x + passo * i, ok = i < feitos;
    s += `<circle cx="${cx}" cy="${y}" r="${i === n - 1 ? r * 1.5 : r}" fill="${ok ? cor : C.navy}" stroke="${ok ? cor : vazio}" stroke-width="3"/>`;
  }
  return s;
}

const chip = (x, y, nome, txt, { s = 26, h = 64, bg = 'rgba(255,255,255,.08)', bd = 'rgba(255,255,255,.18)', c = C.branco, ic = C.verde, wch } = {}) => {
  const w = wch || Math.round(txt.length * s * .6 + h + 34);
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}" stroke="${bd}" stroke-width="2"/>${icon(nome, x + h * .26, y + h * .2, h * .6, ic)}${t(x + h * .98, y + h * .5 + s * .36, txt, { s, w: 600, c })}</g>`;
};

// Seletor "14 ou 7 dias" (como escolha de modo de jogo).
function modos(x, y, esc = 1) {
  const W = 230 * esc, H = 118 * esc, g = 70 * esc;
  const caixa = (xx, n, sub, dest) => `<g><rect x="${xx}" y="${y}" width="${W}" height="${H}" rx="${22 * esc}" fill="${dest ? C.verde : C.azul}"/>${t(xx + W / 2, y + H * .6, n, { s: 64 * esc, w: 800, c: C.navy, a: 'middle' })}${t(xx + W / 2, y + H * .87, sub, { s: 19 * esc, w: 600, c: C.navy, a: 'middle', ls: 2 * esc, op: .8 })}</g>`;
  return caixa(x, '14', 'DIAS · COMPLETO', true) + t(x + W + g / 2, y + H * .6, 'ou', { s: 30 * esc, w: 600, c: C.branco, a: 'middle', op: .85 }) + caixa(x + W + g, '7', 'DIAS · TURBO', false);
}

const fundoNavy = (w, h) => `<rect width="${w}" height="${h}" fill="${C.navy}"/><rect width="${w}" height="${h}" fill="url(#grade)"/>`;
const destaques = [['questao', 'Questões comentadas'], ['quiz', 'Quizzes'], ['pdf', 'Materiais em PDF']];

// 1a. Banner 1600×600
function banner() {
  const W = 1600, H = 600;
  let b = fundoNavy(W, H);
  b += `<circle cx="1300" cy="330" r="430" fill="url(#glow)"/>`;
  b += `<circle cx="1300" cy="360" r="235" fill="${C.azul}"/><circle cx="1300" cy="360" r="275" fill="none" stroke="${C.verde}" stroke-width="3" stroke-dasharray="4 14" stroke-linecap="round"/>`;
  b += dupla(1060, 95, 505);
  b += `<rect x="1010" y="520" width="250" height="46" rx="23" fill="${C.branco}"/>${t(1135, 551, 'Natália Valença', { s: 21, w: 700, c: C.navy, a: 'middle' })}`;
  b += `<rect x="1300" y="520" width="230" height="46" rx="23" fill="${C.verde}"/>${t(1415, 551, 'Líbero Filho', { s: 21, w: 700, c: C.navy, a: 'middle' })}`;
  b += logo(70, 44, 150);
  b += `<rect x="248" y="62" width="250" height="44" rx="22" fill="none" stroke="${C.verde}" stroke-width="2.5"/>${t(373, 92, 'RETA FINAL · OAB 48', { s: 17, w: 700, c: C.verde, a: 'middle', ls: 2 })}`;
  b += t(70, 218, 'Desafio Reta Final', { s: 76, w: 800, ls: -1.5 });
  b += t(70, 300, 'OAB 48', { s: 76, w: 800, c: C.verde, ls: -1.5 });
  b += t(70, 352, 'Constitucional no centro da sua revisão', { s: 30, w: 500, op: .92 });
  b += modos(430, 228, .8);
  let x = 70;
  for (const [n, s] of destaques) { const w = Math.round(s.length * 22 * .6 + 54 + 30); b += chip(x, 408, n, s, { s: 22, h: 54, wch: w }); x += w + 14; }
  b += trilha(78, 530, 760, 14, 9, { r: 8 });
  b += t(860, 538, 'dia 9 de 14', { s: 20, w: 600, c: C.verde });
  return svg(W, H, b);
}

// 1b. Vertical 1080×1350
function vertical() {
  const W = 1080, H = 1350;
  let b = fundoNavy(W, H);
  b += `<circle cx="800" cy="1100" r="520" fill="url(#glow)"/>`;
  b += `<circle cx="800" cy="1160" r="290" fill="${C.azul}"/><circle cx="800" cy="1160" r="335" fill="none" stroke="${C.verde}" stroke-width="3" stroke-dasharray="4 16" stroke-linecap="round"/>`;
  b += logo(80, 70, 190);
  b += `<rect x="690" y="96" width="310" height="52" rx="26" fill="none" stroke="${C.verde}" stroke-width="2.5"/>${t(845, 131, 'RETA FINAL · OAB 48', { s: 21, w: 700, c: C.verde, a: 'middle', ls: 2 })}`;
  b += t(80, 330, 'Desafio', { s: 104, w: 800, ls: -2 });
  b += t(80, 440, 'Reta Final', { s: 104, w: 800, ls: -2 });
  b += t(80, 550, 'OAB 48', { s: 104, w: 800, c: C.verde, ls: -2 });
  b += t(80, 618, 'Constitucional no centro', { s: 38, w: 500, op: .92 });
  b += t(80, 668, 'da sua revisão', { s: 38, w: 500, op: .92 });
  b += dupla(590, 860, 490);
  b += t(80, 750, 'ESCOLHA SEU MODO', { s: 22, w: 700, c: C.verde, ls: 3 });
  b += modos(80, 774, 1);
  let y = 935;
  for (const [n, s] of destaques) { b += chip(80, y, n, s, { s: 27, h: 70, wch: 410 }); y += 86; }
  b += `<rect x="600" y="1262" width="200" height="44" rx="22" fill="${C.branco}"/>${t(700, 1292, 'Natália Valença', { s: 19, w: 700, c: C.navy, a: 'middle' })}`;
  b += `<rect x="815" y="1262" width="185" height="44" rx="22" fill="${C.verde}"/>${t(907, 1292, 'Líbero Filho', { s: 19, w: 700, c: C.navy, a: 'middle' })}`;
  b += trilha(86, 1284, 440, 7, 4, { r: 9 });
  return svg(W, H, b);
}

// 2. Capas 900×1200
const CAPAS = [
  ['dicas', 'dica', ['Dicas de', 'Constitucional'], 'Os pontos que mais caem, direto ao ponto'],
  ['resumo', 'resumo', ['Resumo de', 'reta final'], 'O essencial para revisar nos últimos dias'],
  ['mapas', 'mapa', ['Mapas', 'mentais'], 'Cada tema numa página para bater o olho'],
  ['questoes', 'questao', ['Questões', 'comentadas'], 'Treino no estilo da prova, com gabarito'],
  ['apoio', 'aula', ['Apoio', 'das aulas'], 'O material para acompanhar cada encontro'],
];
function capa(i) {
  const [, ic, tit, sub] = CAPAS[i], W = 900, H = 1200;
  const escuro = i % 2 === 0;
  const bg = escuro ? C.navy : C.branco, fg = escuro ? C.branco : C.navy, ac = escuro ? C.verde : C.azul;
  let b = `<rect width="${W}" height="${H}" fill="${bg}"/>` + (escuro ? `<rect width="${W}" height="${H}" fill="url(#grade)"/>` : `<rect width="${W}" height="${H}" fill="url(#pontos)"/>`);
  b += `<circle cx="660" cy="430" r="380" fill="url(#glow)"/>`;
  // emblema
  b += `<g transform="translate(450 420)"><circle r="210" fill="${C.azul}"/><circle r="250" fill="none" stroke="${ac === C.azul ? C.verde : C.verde}" stroke-width="4" stroke-dasharray="5 16" stroke-linecap="round"/><circle r="160" fill="${C.navy}" opacity=".22"/></g>`;
  b += icon(ic, 450 - 120, 420 - 120, 240, C.branco);
  b += `<g transform="translate(450 420)"><circle cx="150" cy="-150" r="52" fill="${C.verde}"/>${t(150, -134, String(i + 1).padStart(2, '0'), { s: 44, w: 800, c: C.navy, a: 'middle' })}</g>`;
  b += logo(60, 52, 140);
  b += t(840, 102, 'DESAFIO RETA FINAL · OAB 48', { s: 17, w: 700, c: fg, a: 'end', ls: 2, op: .75 });
  b += t(70, 790, `MÓDULO ${String(i + 1).padStart(2, '0')}`, { s: 24, w: 700, c: ac, ls: 4 });
  b += t(70, 880, tit[0], { s: 86, w: 800, c: fg, ls: -2 });
  b += t(70, 970, tit[1], { s: 86, w: 800, c: escuro ? C.verde : C.azul, ls: -2 });
  b += t(70, 1030, sub, { s: 28, w: 500, c: fg, op: .85 });
  b += trilha(76, 1118, 560, 5, i + 1, { r: 11, cor: escuro ? C.verde : C.azul, vazio: escuro ? 'rgba(255,255,255,.22)' : '#D5DCEB' });
  b += t(840, 1127, `fase ${i + 1} de 5`, { s: 24, w: 600, c: fg, a: 'end', op: .8 });
  return svg(W, H, b);
}

// 3. Insígnias 1024×1024 (fundo transparente)
const INSIG = [
  ['primeira-resposta', 'balao', 'Primeira resposta', '1'],
  ['pegou-o-ritmo', 'chama', 'Pegou o ritmo', ''],
  ['radar-constitucional', 'radar', 'Radar Constitucional', ''],
  ['missao-cumprida', 'bandeira', 'Missão cumprida', ''],
];
function hexPath(cx, cy, r) {
  const p = [];
  for (let k = 0; k < 6; k++) { const a = Math.PI / 180 * (60 * k - 90); p.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`); }
  return 'M' + p.join('L') + 'Z';
}
function insignia(i, modo) {
  const [, ic, nome, num] = INSIG[i];
  const bloq = modo === 'bloqueada', comTexto = modo !== 'sem-texto';
  const P = bloq ? { a: '#9AA3B5', b: '#5E6678', anel: '#C9CED8', fita: '#7A8296', fg: '#EEF0F4', ic: '#E3E6EC' }
    : { a: C.azul, b: C.navy, anel: C.verde, fita: C.navy, fg: C.branco, ic: C.branco };
  const defs = `<linearGradient id="g${i}${modo}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.a}"/><stop offset="1" stop-color="${P.b}"/></linearGradient>`;
  let b = `<g>`;
  b += `<path d="${hexPath(512, 470, 400)}" fill="${P.anel}"/>`;
  b += `<path d="${hexPath(512, 470, 360)}" fill="url(#g${i}${modo})"/>`;
  b += `<path d="${hexPath(512, 470, 300)}" fill="none" stroke="${P.anel}" stroke-opacity=".55" stroke-width="5" stroke-dasharray="6 18" stroke-linecap="round"/>`;
  // estrelas de nível
  for (let k = -1; k <= 1; k++) b += `<path d="M${512 + k * 70} ${170 + Math.abs(k) * 14}l11 23 25 3-18 17 5 25-23-12-23 12 5-25-18-17 25-3z" fill="${P.anel}" opacity="${bloq ? .7 : 1}"/>`;
  if (!bloq) {
    b += icon(ic, 512 - 150, 470 - 150, 300, P.ic);
    if (num) b += t(512, 470 + 6, num, { s: 120, w: 800, c: P.ic, a: 'middle' });
  }
  // fita
  if (bloq) b += `<g><circle cx="512" cy="470" r="150" fill="#3A4154" opacity=".9"/>${icon('cadeado', 512 - 90, 470 - 98, 180, '#EEF0F4')}</g>`;
  if (comTexto) {
    b += `<path d="M110 735h804l-46 68 46 68H110l46-68z" fill="${P.fita}" stroke="${P.anel}" stroke-width="8" stroke-linejoin="round"/>`;
    const s = nome.length > 16 ? 46 : 60;
    b += t(512, 803 + s * .36, nome.toUpperCase(), { s, w: 800, c: P.fg, a: 'middle', ls: 1 });
  }
  b += `</g>`;
  return svg(1024, 1024, b, defs);
}

// ---- gravação ----
const pecas = [['01-banner-1600x600', banner()], ['02-vertical-1080x1350', vertical()]];
CAPAS.forEach((c, i) => pecas.push([`capa-${String(i + 1).padStart(2, '0')}-${c[0]}`, capa(i)]));
INSIG.forEach((g, i) => ['colorida', 'bloqueada', 'sem-texto'].forEach(m => pecas.push([`insignia-${g[0]}-${m}`, insignia(i, m)])));

fs.mkdirSync(path.join(OUT, 'svg'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage();
const so = process.argv[2];
for (const [nome, s] of pecas) {
  if (so && !nome.includes(so)) continue;
  fs.writeFileSync(path.join(OUT, 'svg', nome + '.svg'), s);
  const m = s.match(/width="(\d+)" height="(\d+)"/);
  const w = +m[1], h = +m[2];
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<html><body style="margin:0;background:transparent">${s.replace(/^<\?xml[^>]*>/, '')}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, 'png', nome + '.png'), omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  console.log('✓', nome);
}
await browser.close();
