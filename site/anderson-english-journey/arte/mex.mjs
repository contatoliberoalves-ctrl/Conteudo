import { rng, f, crista, poli, suave, onda, faixa, pessoa, svg } from './base.mjs';
import { copa } from './boston.mjs';
// Ciudad de México no entardecer rosa: papel picado no alto, a Pirâmide do Sol de Teotihuacán com balões,
// o Ángel de la Independencia, o Palacio de Bellas Artes de cúpula dourada, os vulcões Iztaccíhuatl e Popocatépetl,
// nopal, agave e cempasúchil na frente.
const PICADO = ['#E9408A', '#F7C331', '#35B6B4', '#F26B38', '#8A4FBF', '#7CC043', '#E63946', '#2F8FD0'];
const FUROS = [
  'M0 9l9 11-9 11-9-11zM-16 7h6v6h-6zM10 7h6v6h-6zM-16 27h6v6h-6zM10 27h6v6h-6z',
  'M-5 20a5 5 0 1 0 10 0a5 5 0 1 0-10 0zM-3 9a3 4 0 1 0 6 0a3 4 0 1 0-6 0zM-3 31a3 4 0 1 0 6 0a3 4 0 1 0-6 0zM-15 20a4 3 0 1 0 8 0a4 3 0 1 0-8 0zM7 20a4 3 0 1 0 8 0a4 3 0 1 0-8 0z',
  'M0 32l-10-11q-4-8 4-9 5 0 6 5 1-5 6-5 8 1 4 9zM-16 7h32v3h-32z',
  'M-15 8h30v3.500h-30zM-15 15h12v12h-12zM3 15h12v12h-12zM-15 31h30v3.500h-30z',
  'M0 8l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1zM-17 30h8v4h-8zM9 30h8v4h-8z',
];
export function picado(i, x, y, g, e = 1) { return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${e})"><path fill-rule="evenodd" fill="${PICADO[i % PICADO.length]}" d="M-22 0h44v40q-5.500 10-11 0-5.500 10-11 0-5.500 10-11 0-5.500 10-11 0z${FUROS[i % FUROS.length]}"/><rect x="-22" width="44" height="4.500" fill="#000" opacity=".14"/></g>`; }
function cordao(x0, y0, x1, y1, sag, i0, passo = 52) {
  const n = Math.round((x1 - x0) / passo); let s = '', d = '';
  const pt = t => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)];
  for (let k = 0; k <= 40; k++) { const [x, y] = pt(k / 40); d += `${k ? 'L' : 'M'}${f(x)} ${f(y)}`; }
  for (let k = 0; k < n; k++) { const t = (k + .5) / n, [x, y] = pt(t), [xa, ya] = pt(t - .01), [xb, yb] = pt(t + .01); s += picado(i0 + k, x, y, Math.atan2(yb - ya, xb - xa) * 180 / Math.PI); }
  return `<path d="${d}" fill="none" stroke="#3A1F45" stroke-width="1.800"/>` + s;
}
export const balao = (x, y, e, c1, c2, cesto = '#5A3A2A') => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M0-46c26 0 40 18 40 38 0 20-18 36-28 50h-24c-10-14-28-30-28-50 0-20 14-38 40-38z" fill="${c1}"/><path d="M0-46c9 0 16 18 16 38 0 20-7 36-10 50h-12c-3-14-10-30-10-50 0-20 7-38 16-38z" fill="${c2}"/><path d="M-28 6c8 14 14 24 16 36M28 6c-8 14-14 24-16 36" stroke="${c2}" stroke-width="5" fill="none"/><path d="M-10 42l2 14M10 42l-2 14" stroke="${cesto}" stroke-width="1.600"/><rect x="-9" y="55" width="18" height="12" rx="2" fill="${cesto}"/></g>`;
function palma(x, y, alt, e, cor) { let s = `<path d="M${x} ${y}q${4 * e} ${-alt * .5} ${-2 * e} ${-alt}" fill="none" stroke="${cor}" stroke-width="${f(6 * e)}" stroke-linecap="round"/>`; const tx = x - 2 * e, ty = y - alt; for (const [dx, dy, c] of [[-40, -6, -24], [-34, 16, -10], [-18, -30, -26], [18, -30, -26], [40, -6, -24], [34, 16, -10], [0, -40, -20]]) s += `<path d="M${f(tx)} ${f(ty)}Q${f(tx + dx * e * .5)} ${f(ty + c * e)} ${f(tx + dx * e)} ${f(ty + dy * e)}" fill="none" stroke="${cor}" stroke-width="${f(5 * e)}" stroke-linecap="round"/>`; return s; }
function nopal(r, x, y, e, C) {
  const pa = (cx, cy, rx, ry, g, cor) => `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${g})"><ellipse rx="${rx}" ry="${ry}" fill="${cor}"/><path d="M${-rx * .5} ${-ry * .6}q${rx * .2} ${ry * .6} 0 ${ry * 1.200}" fill="none" stroke="#3FA08A" stroke-width="3" stroke-linecap="round" opacity=".7"/>${Array.from({ length: 7 }, () => { const a = r() * 6.280, d = Math.sqrt(r()) * .75; return `<circle cx="${f(Math.cos(a) * rx * d)}" cy="${f(Math.sin(a) * ry * d)}" r="1.500" fill="#BFE3C6"/>`; }).join('')}</g>`;
  const tuna = (cx, cy, g, cor) => `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${g})"><ellipse rx="8" ry="11" cy="-9" fill="${cor}"/><path d="M-4-19l-2-5M0-20v-6M4-19l2-5" stroke="#F7C331" stroke-width="2" stroke-linecap="round"/></g>`;
  let s = `<g transform="translate(${x} ${y}) scale(${e})">`;
  s += pa(0, -52, 34, 54, 4, C.cac2) + pa(-52, -118, 28, 44, -32, C.cac) + pa(42, -128, 30, 46, 24, C.cac) + pa(-86, -186, 22, 34, -18, C.cac2) + pa(-30, -196, 21, 32, 12, C.cac3) + pa(72, -204, 23, 36, 34, C.cac2) + pa(22, -210, 19, 30, -8, C.cac3) + pa(80, -66, 22, 34, 62, C.cac3);
  s += tuna(-100, -214, -24, '#E9408A') + tuna(-78, -220, -4, '#D7263D') + tuna(-34, -228, 10, '#E9408A') + tuna(88, -236, 38, '#D7263D') + tuna(66, -240, 20, '#E9408A') + tuna(24, -240, -8, '#F26B38') + tuna(108, -78, 70, '#E9408A') + tuna(-70, -154, -50, '#D7263D');
  return s + `</g>`;
}
function agave(x, y, e, C) {
  let s = `<g transform="translate(${x} ${y}) scale(${e})">`;
  const folha = (g, l, w, cor) => `<g transform="rotate(${g})"><path d="M${-w} 0Q${-w * 1.200} ${-l * .55} 0 ${-l}Q${w * 1.200} ${-l * .55} ${w} 0z" fill="${cor}"/><path d="M0-6V${-l + 14}" stroke="#8FD0BC" stroke-width="2.400" stroke-linecap="round" opacity=".55"/><path d="M0 ${-l}v-9" stroke="#3A1F45" stroke-width="2.400" stroke-linecap="round"/></g>`;
  for (const [g, l, w, c] of [[-78, 150, 17, C.cac2], [78, 150, 17, C.cac2], [-58, 170, 18, C.cac], [58, 172, 18, C.cac], [-38, 186, 19, C.cac3], [38, 188, 19, C.cac3], [-18, 200, 19, C.cac], [18, 200, 19, C.cac2], [0, 206, 20, C.cac3]]) s += folha(g, l, w, c);
  return s + `</g>`;
}
export function vocho(x, y, e, cima, baixo, C, dir = 1) { return `<g transform="translate(${x} ${y}) scale(${e * dir} ${e})"><ellipse cx="0" cy="1" rx="42" ry="4" fill="#000" opacity=".3"/><path d="M-40-8q-2-12 8-16 6-22 30-24 24 0 34 22 10 4 9 18z" fill="${baixo}"/><path d="M-30-26q6-20 28-22 22 0 32 20z" fill="${cima}"/><path d="M-20-27q5-13 16-15v15zM1-42q14 1 21 15H1z" fill="${C.vidro}"/><path d="M-40-10q8-12 20-2M20-12q12-10 22 4" fill="none" stroke="${cima}" stroke-width="4"/><circle cx="-24" cy="-6" r="8" fill="#20142B"/><circle cx="26" cy="-6" r="8" fill="#20142B"/><circle cx="-24" cy="-6" r="3" fill="#D9CED6"/><circle cx="26" cy="-6" r="3" fill="#D9CED6"/><circle cx="39" cy="-18" r="3" fill="${C.luz}"/><rect x="-6" y="-53" width="12" height="5" rx="1.500" fill="${C.luz}"/></g>`; }
export function mex() {
  const r = rng(72); const W = 1600, H = 640, B = 472;
  const C = { c1: '#5B2A70', c2: '#8A327C', c3: '#BC4381', c4: '#E4627C', c5: '#F58E6C', c6: '#FBBE7A', c7: '#FDE0A2', sol: '#FFF3CC', vul: '#7E4384', vul2: '#653574', neve: '#FCE6DA', longe: '#B0568C', longe2: '#93467F', cid: '#7C3A76', marm: '#FDF2DF', marm2: '#EAD4B6', marm3: '#C9A98A', ouro: '#F6C23A', ouro2: '#C98A1E', pir: '#E9A161', pir2: '#B96A47', pir3: '#F8CE92', pir4: '#8E4A3C', chao: '#F2C48E', chao2: '#DDA775', asf: '#4A2B52', breu: '#2A1837', cac: '#2A7C6C', cac2: '#1F6659', cac3: '#35907A', verde: ['#2A6B50', '#37825C', '#4C9A62'], luz: '#FFD36A', vidro: '#3A2450' };
  let s = `<rect width="${W}" height="${H}" fill="${C.c1}"/>`;
  s += faixa(88, 8, 600, 0, B, C.c2) + faixa(166, 8, 540, 240, B, C.c3) + faixa(240, 7, 640, 90, B, C.c4) + faixa(308, 6, 560, 300, B, C.c5) + faixa(366, 5, 700, 40, B, C.c6) + faixa(416, 4, 600, 200, B, C.c7);
  for (let i = 0; i < 36; i++) { const y = r() * 120; s += `<circle cx="${f(r() * W)}" cy="${f(y)}" r="${f(.7 + r() * 1.100)}" fill="#fff" opacity="${f((.8 - y / 170) * (.4 + r() * .6))}"/>`; }
  s += `<circle cx="566" cy="352" r="150" fill="${C.sol}" opacity=".14"/><circle cx="566" cy="352" r="112" fill="${C.sol}" opacity=".2"/><circle cx="566" cy="352" r="78" fill="${C.sol}"/>`;
  const tira = (x, y, w, h, cor, op) => `<path d="M${x} ${y}q${w * .2} ${-h} ${w * .45} ${-h * .3}q${w * .2} ${-h * .9} ${w * .55} ${h * .3}q${-w * .3} ${h * .6} ${-w} 0z" fill="${cor}" opacity="${op}"/>`;
  s += tira(860, 196, 330, 18, C.c5, .75) + tira(300, 262, 300, 15, C.c6, .7) + tira(1200, 300, 320, 16, C.c6, .55) + tira(60, 190, 240, 13, C.c4, .7) + tira(960, 330, 260, 12, C.c7, .6);
  // vulcões: Iztaccíhuatl (a mulher adormecida) e Popocatépetl fumegando
  const izta = [[760, 440], [850, 384], [900, 330], [936, 300], [960, 310], [990, 278], [1022, 262], [1056, 276], [1084, 258], [1110, 272], [1150, 318], [1210, 380], [1290, 440]];
  const popo = [[1250, 446], [1330, 360], [1400, 262], [1440, 206], [1462, 184], [1492, 180], [1514, 198], [1560, 262], [1620, 330]];
  s += `<path d="${poli(izta, B)}" fill="${C.vul}"/><path d="M936 300l24 10 30-32 32-16 34 14 28-18 26 14 26 30-30-8-22 18-24-16-26 22-30-18-30 26-20-12-34 20z" fill="${C.neve}"/>`;
  s += `<path d="${poli(popo, B)}" fill="${C.vul}"/><path d="M1492 180l22 18 46 64 60 68v${B - 330}h-120q-30-140-8-270z" fill="${C.vul2}"/><path d="M1440 206l22-22 30-4 22 18 30 42-22-10-16 22-22-22-20 26-18-22-26 22z" fill="${C.neve}"/>`;
  s += `<path d="M1466 180q-8-26 16-38-8-30 26-40-4-30 34-34 30-8 44 18 34-2 34 30 20 16-2 34-26 14-46-2-22 18-46 4-20 14-34 4-6 18-26 24z" fill="${C.neve}" opacity=".85"/><path d="M1496 142q16-20 44-14 8-22 34-18" fill="none" stroke="${C.c5}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
  // serra e cidade ao longe
  s += `<path d="${poli(crista([[-20, 430], [120, 400], [260, 420], [420, 404], [560, 426], [720, 410], [900, 428], [1100, 418], [1300, 430], [1460, 414], [1620, 426]], r, 7), B)}" fill="${C.longe}"/>`;
  let cid = '', jan = ''; for (let x = 540; x < 1560;) { const w = 18 + r() * 30, h = 26 + r() * 70; cid += `<rect x="${f(x)}" y="${f(B - h)}" width="${f(w)}" height="${f(h)}"/>`; x += w + r() * 6; }
  cid += `<path d="M604 ${B}V250l26-16v${B - 234}zM640 ${B}V282h30v${B - 282}zM846 ${B}V228q14-18 28 0v${B - 228}zM890 ${B}V276h26v${B - 276}z"/>`;
  // Torre Latinoamericana
  cid += `<path d="M1362 ${B}V300h44v${B - 300}zM1368 300v-38h32v38zM1376 262v-28h16v28z"/><rect x="1382.500" y="186" width="3" height="50"/>`;
  s += `<g fill="${C.longe2}">${cid}</g>`;
  for (let i = 0; i < 240; i++) { const x = 540 + r() * 1020, y = 250 + r() * 210; const ok = (x > 606 && x < 628 && y > 256) || (x > 642 && x < 668 && y > 288) || (x > 848 && x < 872 && y > 236) || (x > 892 && x < 914 && y > 282) || (x > 1364 && x < 1404 && y > 266) || y > 430; if (ok) jan += `<rect x="${f(x)}" y="${f(y)}" width="2.400" height="4" fill="${C.luz}" opacity="${f(.5 + r() * .5)}"/>`; }
  s += jan + `<circle cx="1384" cy="184" r="3" fill="#FF6B6B"/>` + faixa(440, 4, 520, 120, B + 6, C.c7, 'opacity=".4"');
  // ---------- Pirâmide do Sol ----------
  const px = 290; s += `<rect x="-10" y="${B - 6}" width="640" height="14" fill="${C.chao2}"/>`;
  s += `<path d="M10 ${B}l10-22h70l10 22zM22 ${B - 22}l6-14h50l6 14z" fill="${C.pir2}"/><path d="M10 ${B}l10-22h34v22zM22 ${B - 22}l6-14h26v14z" fill="${C.pir}"/>`;
  s += `<path d="M532 ${B}l8-20h64l8 20zM542 ${B - 20}l5-12h46l5 12z" fill="${C.pir2}"/><path d="M532 ${B}l8-20h30v20zM542 ${B - 20}l5-12h23v12z" fill="${C.pir}"/>`;
  { const hs = [56, 50, 44, 38, 30]; let y = B, w = 232; const q = .44;
    for (let i = 0; i < 5; i++) { const h = hs[i], wt = w - h * .78, yt = y - h; const e0 = px - w, e1 = px - wt, d0 = px + w, d1 = px + wt, m0 = px + w * q, m1 = px + wt * q;
      s += `<path d="M${e0} ${y}L${e1} ${yt}H${d1}L${d0} ${y}z" fill="${C.pir}"/><path d="M${f(m0)} ${y}L${f(m1)} ${yt}H${d1}L${d0} ${y}z" fill="${C.pir2}"/>`;
      s += `<path d="M${e1 - 4} ${yt}H${f(m1)}" stroke="${C.pir3}" stroke-width="4"/><path d="M${f(m1)} ${yt}H${d1 + 4}" stroke="#D08458" stroke-width="4"/>`;
      // escadaria
      const c0 = px - w * .29, c1 = px - wt * .29, l0 = 21 - i * 3, l1 = l0 - 1.500; s += `<path d="M${f(c0 - l0)} ${y}L${f(c1 - l1)} ${yt}h${l1 * 2}L${f(c0 + l0)} ${y}z" fill="${C.pir3}"/>`;
      for (let k = 1; k < h / 5; k++) { const t = k * 5 / h; s += `<path d="M${f(c0 - l0 + (c1 - l1 - c0 + l0) * t)} ${f(y - k * 5)}h${f((l0 + (l1 - l0) * t) * 2)}" stroke="#D08A54" stroke-width="1.300"/>`; }
      for (let k = 0; k < 9 - i; k++) { const xx = e0 + 30 + r() * (w * 1.300), yy = yt + 10 + r() * (h - 18); if (Math.abs(xx - (c0 + c1) / 2) > 34) s += `<path d="M${f(xx)} ${f(yy)}h${f(8 + r() * 12)}" stroke="${xx > m0 ? C.pir4 : '#CF8850'}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`; }
      y = yt; w = wt - 11; }
    s += `<rect x="${px - 14}" y="${y - 6}" width="34" height="6" fill="${C.pir2}"/>`; }
  s += pessoa(214, B - 56, 10, C.breu) + pessoa(232, B - 106, 9, C.breu) + pessoa(80, B + 2, 16, C.breu) + pessoa(92, B + 2, 14, '#E9408A') + pessoa(470, B + 2, 15, C.breu, 1);
  s += balao(96, 262, .82, '#E63946', '#F7C331') + balao(478, 248, .6, '#35B6B4', '#FDE0A2') + balao(404, 318, .4, '#8A4FBF', '#F7C331');
  // magueys pequenos na planície
  for (const [x, e] of [[150, .2], [420, .18], [508, .16], [36, .17]]) s += agave(x, B + 6, e, C);
  // ---------- chão ----------
  s += `<rect y="${B}" width="${W}" height="60" fill="${C.chao}"/><rect x="620" y="${B - 4}" width="1000" height="6" fill="${C.chao2}"/>`;
  let pav = ''; for (let x = 0; x < W; x += 44) pav += `M${x} ${B + 6}l-14 50`; s += `<path d="${pav}M0 ${B + 24}H${W}" stroke="${C.chao2}" stroke-width="1.500" opacity=".7"/>`;
  // ---------- Ángel de la Independencia ----------
  const ax = 760;
  s += `<circle cx="${ax}" cy="160" r="92" fill="${C.sol}" opacity=".16"/>`;
  s += palma(ax - 150, B + 4, 96, .8, C.cac2) + palma(ax + 150, B + 4, 100, .8, C.cac2) + palma(ax - 98, B + 4, 70, .62, C.cac) + palma(ax + 100, B + 4, 74, .62, C.cac);
  s += `<path d="M${ax - 92} ${B + 10}h184l-12-16h-160z" fill="${C.marm3}"/><path d="M${ax - 76} ${B - 6}h152l-10-14h-132z" fill="${C.marm2}"/><path d="M${ax - 62} ${B - 20}h124l-8-12h-108z" fill="${C.marm}"/>`;
  s += `<path d="M${ax - 40} ${B - 32}h80v-58h-80z" fill="${C.marm}"/><path d="M${ax} ${B - 32}h40v-58h-40z" fill="${C.marm2}"/><path d="M${ax - 46} ${B - 90}h92v-9h-92z" fill="${C.marm2}"/><path d="M${ax - 20} ${B - 44}v-30h16v30z" fill="${C.marm3}"/><path d="M${ax - 14} ${B - 99}l14-12 14 12z" fill="${C.marm}"/>`;
  // estátuas de bronze nos cantos e o leão
  for (const d of [-1, 1]) s += `<path d="M${ax + d * 52} ${B - 32}q${d * 2}-16 ${d * 8}-22l${d * 4}-10q${d * 6} 6 ${d * 4} 14l${d * 6} 18z" fill="#6A4A3A"/><circle cx="${ax + d * 64}" cy="${B - 67}" r="4" fill="#6A4A3A"/>`;
  s += `<path d="M${ax - 16} ${B - 32}q-2-12 8-14l14 0q8 2 8 14z" fill="#6A4A3A"/><circle cx="${ax + 12}" cy="${B - 46}" r="6" fill="#6A4A3A"/>`;
  // coluna
  s += `<path d="M${ax - 13} ${B - 111}L${ax - 10} 240h20L${ax + 13} ${B - 111}z" fill="${C.marm}"/><path d="M${ax + 2} ${B - 111}V240h8L${ax + 13} ${B - 111}z" fill="${C.marm2}"/>`;
  for (const y of [B - 150, B - 196]) s += `<path d="M${ax - 13} ${y}h26" stroke="${C.marm3}" stroke-width="2.400"/>`;
  s += `<path d="M${ax - 16} ${B - 111}h32v-7h-32z" fill="${C.marm2}"/><path d="M${ax - 20} 240h40l-4-10h-32zM${ax - 16} 230h32v-8h-32z" fill="${C.marm}"/><path d="M${ax - 10} 222h20l-3-10h-14z" fill="${C.ouro2}"/>`;
  // a Vitória alada
  s += `<g transform="translate(${ax} 212) scale(1.250)"><path d="M-3-34C-20-38-32-56-32-82c8 16 16 22 22 24-4-8-4-16-2-22 6 16 12 26 12 36z" fill="${C.ouro}"/><path d="M3-34C18-40 28-58 26-84c-6 16-12 22-18 24 2-8 2-16 0-22-6 16-10 26-10 36z" fill="${C.ouro2}"/><path d="M-7 0q-4-20 1-38h11q7 18 5 38z" fill="${C.ouro}"/><path d="M0 0q1-20-1-38h6q7 18 5 38z" fill="${C.ouro2}"/><path d="M6-26q16 8 14 26l-9-8z" fill="${C.ouro}"/><circle cy="-44" r="5.400" fill="${C.ouro}"/><path d="M4-36L17-58" stroke="${C.ouro}" stroke-width="4" stroke-linecap="round"/><circle cx="19" cy="-65" r="6.500" fill="none" stroke="${C.ouro}" stroke-width="3"/><path d="M-4-35l-9 14" stroke="${C.ouro2}" stroke-width="3.600" stroke-linecap="round"/></g>`;
  // canteiro de flores da glorieta
  for (let i = 0; i < 60; i++) { const a = r() * Math.PI, d = Math.sqrt(r()); s += `<circle cx="${f(ax + Math.cos(a) * 118 * d)}" cy="${f(B + 16 - Math.sin(a) * 9 * d)}" r="${f(2 + r() * 1.600)}" fill="${['#F26B38', '#F7C331', '#E9408A', '#F7C331'][i % 4]}"/>`; }
  // ---------- Palacio de Bellas Artes ----------
  { const cx = 1160, y = B; const cup = (id, x0, yb, rx, ry) => `<clipPath id="${id}"><path d="M${x0 - rx} ${yb}C${x0 - rx} ${yb - ry * .78} ${x0 - rx * .5} ${yb - ry} ${x0} ${yb - ry}C${x0 + rx * .5} ${yb - ry} ${x0 + rx} ${yb - ry * .78} ${x0 + rx} ${yb}z"/></clipPath><g clip-path="url(#${id})"><rect x="${x0 - rx}" y="${yb - ry}" width="${rx * 2}" height="${ry}" fill="#F0822A"/><rect x="${x0 - rx}" y="${yb - ry}" width="${rx * 2}" height="${ry * .7}" fill="#F7A531"/><rect x="${x0 - rx}" y="${yb - ry}" width="${rx * 2}" height="${ry * .42}" fill="#F9C846"/><rect x="${x0 - rx}" y="${yb - ry}" width="${rx * 2}" height="${ry * .18}" fill="#FDE8A8"/><rect x="${x0 + rx * .3}" y="${yb - ry}" width="${rx}" height="${ry}" fill="#B8451F" opacity=".22"/>${[-.66, -.33, 0, .33, .66].map(k => `<path d="M${x0} ${yb - ry}Q${x0 + rx * k * 1.250} ${yb - ry * .5} ${x0 + rx * k} ${yb}" fill="none" stroke="#fff" stroke-width="1.600" opacity=".55"/>`).join('')}</g>`;
    s += `<g>` + copa(r, cx - 226, y - 28, 34, C.verde, 12) + copa(r, cx + 226, y - 30, 36, C.verde, 12) + copa(r, cx - 262, y - 14, 24, C.verde, 9) + copa(r, cx + 264, y - 14, 24, C.verde, 9) + `</g>`;
    // alas
    s += `<rect x="${cx - 190}" y="${y - 118}" width="380" height="118" fill="${C.marm}"/><rect x="${cx + 74}" y="${y - 118}" width="116" height="118" fill="${C.marm2}" opacity=".55"/><rect x="${cx - 196}" y="${y - 124}" width="392" height="8" fill="${C.marm2}"/><rect x="${cx - 190}" y="${y - 12}" width="380" height="12" fill="${C.marm2}"/>`;
    let bal = ''; for (let x = cx - 188; x < cx + 190; x += 8) bal += `M${x} ${y - 124}v-9`; s += `<path d="${bal}" stroke="${C.marm}" stroke-width="3"/><path d="M${cx - 192} ${y - 134}h384" stroke="${C.marm}" stroke-width="3"/>`;
    for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { const x = cx + d * (94 + i * 26); s += `<path d="M${x - 7} ${y - 18}v-40a7 7 0 0 1 14 0v40z" fill="${C.luz}"/><path d="M${x - 7} ${y - 38}h14M${x} ${y - 64}v46" stroke="${C.marm3}" stroke-width="1.400"/><rect x="${x - 6}" y="${y - 104}" width="12" height="16" fill="${C.vidro}" opacity=".8"/><path d="M${x + 13} ${y - 110}v96" stroke="${C.marm2}" stroke-width="4"/><path d="M${x - 13} ${y - 110}v96" stroke="${C.marm2}" stroke-width="4"/>`; }
    // cúpulas laterais e tambor
    s += `<rect x="${cx - 128}" y="${y - 146}" width="64" height="14" fill="${C.marm}"/><rect x="${cx + 64}" y="${y - 146}" width="64" height="14" fill="${C.marm}"/>` + cup('cba1', cx - 96, y - 146, 28, 34) + cup('cba2', cx + 96, y - 146, 28, 34);
    s += `<path d="M${cx - 96} ${y - 180}v-9M${cx + 96} ${y - 180}v-9" stroke="${C.ouro2}" stroke-width="3"/>`;
    s += `<rect x="${cx - 68}" y="${y - 190}" width="136" height="42" fill="${C.marm}"/><rect x="${cx + 20}" y="${y - 190}" width="48" height="42" fill="${C.marm2}" opacity=".55"/><rect x="${cx - 72}" y="${y - 194}" width="144" height="7" fill="${C.marm2}"/>`;
    for (let i = 0; i < 7; i++) s += `<path d="M${cx - 57 + i * 19 - 5} ${y - 154}v-18a5 5 0 0 1 10 0v18z" fill="${C.vidro}" opacity=".75"/>`;
    s += cup('cba0', cx, y - 194, 62, 84);
    s += `<path d="M${cx - 8} ${y - 276}h16v-12h-16z" fill="${C.marm}"/><path d="M${cx - 10} ${y - 288}a10 9 0 0 1 20 0z" fill="#F7A531"/><path d="M${cx} ${y - 296}q-16-12-24-6 10 2 14 10h20q4-8 14-10-8-6-24 6z" fill="${C.ouro2}"/><circle cx="${cx}" cy="${y - 300}" r="3.400" fill="${C.ouro2}"/>`;
    // pavilhão central com o grande arco
    s += `<path d="M${cx - 76} ${y}v-150q76-36 152 0v150z" fill="${C.marm}"/><path d="M${cx - 76} ${y - 150}q76-36 152 0" fill="none" stroke="${C.marm2}" stroke-width="6"/><path d="M${cx - 34} ${y - 8}v-70a34 34 0 0 1 68 0v70z" fill="${C.vidro}"/><path d="M${cx - 27} ${y - 8}v-68a27 27 0 0 1 54 0v68z" fill="${C.luz}"/><path d="M${cx - 27} ${y - 76}h54M${cx - 9} ${y - 102}v94M${cx + 9} ${y - 102}v94M${cx - 27} ${y - 44}h54" stroke="${C.marm3}" stroke-width="1.600"/>`;
    for (const d of [-1, 1]) s += `<rect x="${cx + d * 51 - 5}" y="${y - 112}" width="10" height="104" fill="${C.marm}"/><rect x="${cx + d * 51 - 7}" y="${y - 118}" width="14" height="7" fill="${C.marm2}"/><rect x="${cx + d * 67 - 4}" y="${y - 112}" width="8" height="104" fill="${C.marm2}"/><rect x="${cx + d * 51}" y="${y - 112}" width="5" height="104" fill="${C.marm2}"/>`;
    s += `<path d="M${cx - 22} ${y - 132}q8-18 22-18t22 18q-22 8-44 0z" fill="${C.marm2}"/><circle cx="${cx}" cy="${y - 146}" r="6" fill="${C.marm3}"/>`;
    // pégasos nas laterais
    for (const d of [-1, 1]) s += `<g transform="translate(${cx + d * 150} ${y - 8}) scale(${d} 1)"><rect x="-14" y="-4" width="28" height="12" fill="${C.marm3}"/><path d="M-10-4q-2-12 6-14l10 0q2-10 10-12l-2 8q2 8-4 10l2 8z" fill="#5E4A4A"/><path d="M-2-18q-10-14-18-12 6 4 8 14z" fill="#5E4A4A"/></g>`;
    s += `<path d="M${cx - 96} ${y}h192l8 8h-208z" fill="${C.marm2}"/><path d="M${cx - 110} ${y + 8}h220l8 8h-236z" fill="${C.marm3}"/>`;
    s += pessoa(cx - 132, y + 14, 22, C.breu) + pessoa(cx - 118, y + 14, 20, '#8A327C') + pessoa(cx + 128, y + 16, 22, C.breu, 1) + pessoa(cx + 236, y + 12, 22, C.breu) + pessoa(cx - 250, y + 12, 21, C.breu, 1); }
  // postes de luz
  for (const x of [560, 962, 1372]) s += `<circle cx="${x}" cy="${B - 62}" r="26" fill="${C.luz}" opacity=".18"/><path d="M${x} ${B + 16}v-74" stroke="${C.breu}" stroke-width="3.400"/><path d="M${x - 6} ${B + 16}h12l-2-8h-8z" fill="${C.breu}"/><circle cx="${x}" cy="${B - 62}" r="7" fill="${C.sol}" stroke="${C.breu}" stroke-width="1.800"/>`;
  // ---------- avenida ----------
  s += `<rect y="${B + 52}" width="${W}" height="70" fill="${C.asf}"/><rect y="${B + 50}" width="${W}" height="5" fill="${C.chao2}"/><path d="M0 ${B + 88}H${W}" stroke="${C.c7}" stroke-width="2.600" stroke-dasharray="34 30" opacity=".8"/>`;
  s += vocho(1010, B + 82, 1, '#F7F2EC', '#E9408A', C, 1) + vocho(432, B + 112, 1.060, '#F7F2EC', '#3DA35D', C, -1);
  // ---------- primeiro plano: terra, cempasúchil, nopal e agave ----------
  s += `<path d="${suave(onda(B + 122, 5, 520, 80))}L1620 640L-20 640Z" fill="${C.breu}"/>`;
  s += nopal(r, 118, 654, .92, C) + agave(1440, 652, 1.020, C) + agave(1262, 650, .42, C) + agave(330, 648, .36, C);
  // cacto-órgão e biznaga
  s += `<g fill="${C.cac2}"><path d="M1560 644V470a13 13 0 0 1 26 0v174zM1592 644V512a11 11 0 0 1 22 0v132z"/></g><path d="M1569 478v160M1577 478v160M1600 520v120" stroke="#3FA08A" stroke-width="2" opacity=".7"/>`;
  for (let i = 0; i < 120; i++) { const x = 330 + r() * 900, y = 610 + r() * 26; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(3.400 + r() * 2.600)}" fill="${['#F28C28', '#F7A531', '#F9C846', '#E96F1E'][i % 4]}"/>`; if (i % 3 === 0) s += `<path d="M${f(x)} ${f(y + 4)}v9" stroke="#3F8A4A" stroke-width="2"/>`; }
  for (let i = 0; i < 26; i++) { const x = 340 + r() * 880, y = 612 + r() * 22; s += `<circle cx="${f(x)}" cy="${f(y)}" r="1.600" fill="#FFF3CC"/>`; }
  // ---------- papel picado ----------
  s += cordao(-40, 14, 716, -12, 70, 0) + cordao(690, -16, 1640, 20, 92, 3);
  return { nome: 'mex', w: W, h: H, esc: 1.25, svg: svg(W, H, s) };
}
