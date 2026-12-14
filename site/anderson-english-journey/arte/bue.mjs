import { rng, f, suave, onda, faixa, reflexos, pessoa, veleiro, svg } from './base.mjs';
import { copa } from './boston.mjs';
// Buenos Aires numa tarde de céu celeste: o Obelisco na Plaza de la República com a Avenida 9 de Julio e os
// jacarandás em flor, o Puente de la Mujer em Puerto Madero à esquerda e as casas de chapa colorida do Caminito à direita.
const lilas = [['#6B4FA3', '#8B6CC4', '#B79BE0'], ['#7A5BB5', '#9D80D2', '#C9B2EC'], ['#5E4496', '#8163BD', '#A98BDA']];
function jacaranda(r, x, y, alt, R, tronco, k = 0) {
  let s = `<path d="M${x} ${y}q${-R * .1} ${-alt * .5} ${R * .06} ${-alt}" stroke="${tronco}" stroke-width="${f(R * .15)}" stroke-linecap="round" fill="none"/>`;
  s += `<path d="M${x} ${y - alt * .6}q${-R * .35} ${-R * .2} ${-R * .6} ${-R * .62}M${x} ${y - alt * .5}q${R * .4} ${-R * .3} ${R * .66} ${-R * .6}" stroke="${tronco}" stroke-width="${f(R * .075)}" fill="none" stroke-linecap="round"/>`;
  return s + copa(r, x - R * .42, y - alt - R * .05, R * .62, lilas[k % 3], 12) + copa(r, x + R * .46, y - alt - R * .12, R * .66, lilas[(k + 1) % 3], 12) + copa(r, x, y - alt - R * .5, R * .7, lilas[(k + 2) % 3], 14);
}
// casa de chapa do Caminito: dois andares em cores diferentes, ondulado, janelas com postigos e sacada
function casaBoca(r, x, base, w, h, cores, C, o = {}) {
  const h1 = h * .5, y1 = base - h1, y0 = base - h; let s = '';
  s += `<rect x="${x}" y="${f(y0)}" width="${w}" height="${f(h - h1)}" fill="${cores[0]}"/><rect x="${x}" y="${f(y1)}" width="${w}" height="${f(h1)}" fill="${cores[1]}"/>`;
  if (cores[4]) s += `<rect x="${f(x + w * .52)}" y="${f(y0)}" width="${f(w * .48)}" height="${f(h - h1)}" fill="${cores[4]}"/>`;
  let ond = ''; for (let xx = x + 5; xx < x + w; xx += 6) ond += `M${f(xx)} ${f(y0)}V${base}`; s += `<path d="${ond}" stroke="#000" stroke-width="1.4" opacity=".1"/>`;
  // telhado de chapa
  s += `<path d="M${x - 6} ${f(y0)}L${x + w + 6} ${f(y0 - (o.caida || 0))}v-9L${x - 6} ${f(y0 - 9)}z" fill="${C.chapa}"/><path d="M${x - 6} ${f(y0)}L${x + w + 6} ${f(y0 - (o.caida || 0))}" stroke="${C.breu}" stroke-width="2.4"/>`;
  const jan = (jx, jy, jw, jh, cm, cp) => `<rect x="${f(jx - 3)}" y="${f(jy - 3)}" width="${f(jw + 6)}" height="${f(jh + 6)}" fill="${cm}"/><rect x="${f(jx)}" y="${f(jy)}" width="${f(jw)}" height="${f(jh)}" fill="${C.vidro}"/><path d="M${f(jx + jw / 2)} ${f(jy)}v${f(jh)}M${f(jx)} ${f(jy + jh * .45)}h${f(jw)}" stroke="${cm}" stroke-width="2"/><rect x="${f(jx - 3 - jw * .42)}" y="${f(jy - 3)}" width="${f(jw * .42)}" height="${f(jh + 6)}" fill="${cp}"/><rect x="${f(jx + jw + 3)}" y="${f(jy - 3)}" width="${f(jw * .42)}" height="${f(jh + 6)}" fill="${cp}"/>`;
  const n = w > 130 ? 3 : 2, jw = 20, jh = 34;
  for (let i = 0; i < n; i++) { const jx = x + w * (i + .5) / n - jw / 2; s += jan(jx, y0 + (h - h1) * .3, jw, jh, cores[2], cores[3]); }
  // sacada
  if (o.sacada !== false) { const by = y1 + 2; s += `<rect x="${x - 4}" y="${f(by - 4)}" width="${w + 8}" height="6" fill="${C.breu}"/>`; let g = ''; for (let xx = x; xx <= x + w; xx += 7) g += `M${f(xx)} ${f(by - 4)}v-22`; s += `<path d="${g}" stroke="${C.breu}" stroke-width="1.8"/><path d="M${x - 4} ${f(by - 27)}h${w + 8}" stroke="${C.breu}" stroke-width="3.4"/>`; for (let xx = x + 12; xx < x + w - 8; xx += 30 + r() * 20) s += `<path d="M${f(xx)} ${f(by - 27)}h14l-2 9h-10z" fill="${C.tij}"/><circle cx="${f(xx + 4)}" cy="${f(by - 31)}" r="4.5" fill="${C.folha}"/><circle cx="${f(xx + 10)}" cy="${f(by - 33)}" r="4" fill="${r() < .5 ? '#E9408A' : '#F7C331'}"/>`; }
  // térreo: porta e janela
  const px = x + w * (o.porta || .28); s += `<rect x="${f(px - 15)}" y="${f(base - 62)}" width="30" height="62" fill="${cores[2]}"/><rect x="${f(px - 11)}" y="${f(base - 58)}" width="22" height="58" fill="${cores[3]}"/><path d="M${f(px)} ${f(base - 58)}v58" stroke="${cores[2]}" stroke-width="2"/><circle cx="${f(px + 4)}" cy="${f(base - 28)}" r="1.8" fill="${C.breu}"/>`;
  s += jan(x + w * (o.porta > .5 ? .22 : .68) - 11, y1 + h1 * .34, 22, 34, cores[2], cores[3]);
  return s;
}
const carro = (x, y, e, cima, baixo, C, dir = 1) => `<g transform="translate(${x} ${y}) scale(${e * dir} ${e})"><ellipse cx="0" cy="1" rx="38" ry="4" fill="#000" opacity=".25"/><path d="M-36-6v-9q0-4 5-5l9-2 8-11q2-2 6-2h16q4 0 6 2l9 11 8 2q5 1 5 5v9z" fill="${baixo}"/><path d="M-22-22l8-11q2-2 6-2h16q4 0 6 2l9 11z" fill="${cima}"/><path d="M-15-23l5-8h8v8zM3-23v-8h7l6 8z" fill="${C.vidro}"/><circle cx="-21" cy="-5" r="7" fill="${C.breu}"/><circle cx="21" cy="-5" r="7" fill="${C.breu}"/><circle cx="-21" cy="-5" r="2.6" fill="#C9CED6"/><circle cx="21" cy="-5" r="2.6" fill="#C9CED6"/><rect x="-5" y="-40" width="10" height="5" rx="1" fill="${C.luz}"/><rect x="33" y="-16" width="4" height="4" fill="${C.luz}"/></g>`;
export function bue() {
  const r = rng(58); const W = 1600, H = 640, B = 452, R = 530;
  const C = { c1: '#58A6DA', c2: '#77B9E3', c3: '#99CCE8', c4: '#BFDFEB', c5: '#DEECE2', c6: '#F5EDCF', sol: '#FFF4CC', longe: '#A9C4DA', longe2: '#8FB0CC', pedra: '#EFE3CB', pedra2: '#D8C8A8', pedra3: '#C2AE8A', ardosia: '#55657F', cobre: '#6FA39A', obel: '#FDF9EE', obel2: '#DAD2C0', agua: '#3F8FB0', agua2: '#2F7696', agua3: '#69AFC8', tij: '#B5553B', tij2: '#8E3E2B', vidro: '#2E4763', vidroT: '#7FB3CF', asfalto: '#48506A', asfalto2: '#3A4159', calcada: '#E6DCC6', calcada2: '#CDBF9F', breu: '#1F2440', tronco: '#3B2A3A', folha: '#4F9150', folha2: '#3C7645', luz: '#FFD36A', chapa: '#6B7285', branco: '#FFFFFF' };
  let s = `<rect width="${W}" height="${H}" fill="${C.c1}"/>`;
  s += faixa(92, 8, 600, 40, B, C.c2) + faixa(172, 8, 520, 260, B, C.c3) + faixa(248, 7, 660, 100, B, C.c4) + faixa(322, 6, 560, 320, B, C.c5) + faixa(386, 5, 700, 0, B, C.c6);
  // Sol de Maio
  const sx = 1218, sy = 132; let raios = '';
  for (let i = 0; i < 16; i++) { const a = i * 22.5; raios += i % 2 ? `<path transform="rotate(${a})" d="M-7-62c11-13-7-25 1-39 3-6 5-11 6-17 2 8 8 13 4 23-5 13 6 20 3 33z"/>` : `<path transform="rotate(${a})" d="M-7-62L0-124 7-62z"/>`; }
  s += `<g transform="translate(${sx} ${sy})"><circle r="128" fill="${C.sol}" opacity=".14"/><g fill="${C.sol}" opacity=".5">${raios}</g><circle r="56" fill="${C.sol}"/></g>`;
  const tira = (x, y, w, h, cor, op) => `<path d="M${x} ${y}q${w * .2} ${-h} ${w * .45} ${-h * .3}q${w * .2} ${-h * .9} ${w * .55} ${h * .3}q${-w * .3} ${h * .6} ${-w} 0z" fill="${cor}" opacity="${op}"/>`;
  s += tira(360, 118, 380, 22, '#fff', .8) + tira(880, 214, 280, 15, '#fff', .65) + tira(1340, 250, 300, 16, '#fff', .6) + tira(520, 268, 240, 13, '#fff', .55) + tira(60, 296, 220, 12, '#fff', .5);
  // skyline ao longe
  let sk = ''; for (let x = 150; x < 1480;) { const w = 24 + r() * 36, h = 40 + r() * 110; sk += `<rect x="${f(x)}" y="${f(B - h)}" width="${f(w)}" height="${f(h + 30)}"/>`; if (r() < .3) sk += `<rect x="${f(x + w * .25)}" y="${f(B - h - 12)}" width="${f(w * .5)}" height="12"/>`; x += w + r() * 8; }
  // Edifício Kavanagh (escalonado) e torre do Palacio Barolo
  sk += `<path d="M1010 ${B}V300h14v-36h14v-34h12v-30h20v30h12v34h14v36h14v${B - 300}z"/>`;
  sk += `<path d="M566 ${B}V262h10v-30q0-22 16-34 16 12 16 34v30h10v${B - 262}z"/><rect x="590" y="176" width="4" height="24"/><circle cx="592" cy="174" r="5"/>`;
  s += `<g fill="${C.longe}">${sk}</g>`;
  let jl = ''; for (let i = 0; i < 260; i++) { const x = 160 + r() * 1300, y = 300 + r() * 140; jl += `<rect x="${f(x)}" y="${f(y)}" width="2.4" height="4.5"/>`; } s += `<g fill="${C.branco}" opacity=".32">${jl}</g>`;
  s += faixa(416, 4, 520, 150, B + 10, C.c6, 'opacity=".45"');
  // ---------- Puerto Madero (esquerda): torres de vidro, docas de tijolo, guindaste e a ponte ----------
  for (const [x, w, h, c] of [[26, 54, 250, '#7FA9C9'], [92, 44, 196, '#93B9D4'], [330, 50, 222, '#86AFCD'], [392, 40, 170, '#9CC0D8']]) { s += `<rect x="${x}" y="${B - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w * .56}" y="${B - h}" width="${w * .44}" height="${h}" fill="#000" opacity=".1"/><path d="M${x + 8} ${B - h}v-12h${w - 16}v12" fill="${c}"/>`; for (let y = B - h + 10; y < B - 6; y += 11) s += `<path d="M${x + 4} ${y}h${w - 8}" stroke="#fff" stroke-width="1.3" opacity=".42"/>`; }
  // docas de tijolo
  s += `<rect x="-10" y="${B - 74}" width="446" height="76" fill="${C.tij}"/><path d="M-10 ${B - 74}h446v-8h-446z" fill="${C.tij2}"/><path d="M-10 ${B - 38}h446" stroke="${C.tij2}" stroke-width="3"/>`;
  for (let x = 8; x < 424; x += 26) { s += `<path d="M${x} ${B - 46}v-12a7 7 0 0 1 14 0v12z" fill="${C.vidro}"/><path d="M${x} ${B - 8}v-16a7 7 0 0 1 14 0v16z" fill="${C.vidro}"/>`; if (x % 4 === 0) s += `<path d="M${x + 1} ${B - 47}v-11a6 6 0 0 1 12 0v11z" fill="${C.luz}" opacity=".85"/>`; }
  for (let x = 100; x < 440; x += 112) s += `<path d="M${x} ${B - 82}v-12h18v12z" fill="${C.tij2}"/>`;
  // guindaste antigo do porto
  s += `<g stroke="${C.breu}" fill="none" stroke-linecap="round"><path d="M452 ${B + 4}l10-74 10 74M455 ${B - 22}h14M457 ${B - 46}h10" stroke-width="3"/><path d="M462 ${B - 74}L408 ${B - 148}M462 ${B - 74}l22 12M408 ${B - 148}L462 ${B - 96}M408 ${B - 148}v44" stroke-width="2.6"/><path d="M462 ${B - 96}v22" stroke-width="5"/></g><rect x="452" y="${B - 98}" width="22" height="22" fill="#E3A92F" stroke="${C.breu}" stroke-width="2"/><path d="M404 ${B - 104}h8v7h-8z" fill="${C.breu}"/>`;
  // água do dique
  s += `<rect x="-10" y="${B}" width="500" height="${R - B + 4}" fill="${C.agua}"/>` + `<path d="${suave(onda(B + 34, 3, 260, 40, -20, 500))}L500 ${R + 4}L-20 ${R + 4}Z" fill="${C.agua2}" opacity=".5"/>`;
  s += reflexos(r, 26, 0, 440, B + 3, B + 34, C.tij, .55, 16, 60, 2.2) + reflexos(r, 34, 0, 480, B + 8, R - 8, C.agua3, .9, 14, 60, 2) + reflexos(r, 14, 150, 340, B + 10, R - 10, '#fff', .75, 10, 44, 2.2);
  // Puente de la Mujer
  const mb = [168, B + 14], mt = [352, 232]; let cabos = '';
  for (let i = 0; i < 17; i++) { const t = .2 + i * .048; cabos += `M${f(mb[0] + (mt[0] - mb[0]) * t)} ${f(mb[1] + (mt[1] - mb[1]) * t)}L${f(214 + i * 13.2)} ${B + 13}`; }
  s += `<path d="${cabos}" stroke="#fff" stroke-width="1.5" opacity=".95"/>`;
  s += `<path d="M-10 ${B + 12}H448l14 4v8H-10z" fill="${C.branco}"/><path d="M-10 ${B + 20}H462v6H-10z" fill="#C9D6E2"/>`;
  for (let x = 6; x < 450; x += 12) s += `<path d="M${x} ${B + 12}v-9" stroke="#fff" stroke-width="1.5"/>`; s += `<path d="M-10 ${B + 3}H450" stroke="#fff" stroke-width="2"/>`;
  s += `<path d="M${mb[0] - 13} ${mb[1] + 2}L${mt[0]} ${mt[1]}L${mb[0] + 17} ${mb[1] + 2}z" fill="${C.branco}"/><path d="M${mb[0] + 3} ${mb[1] + 2}L${mt[0]} ${mt[1]}L${mb[0] + 17} ${mb[1] + 2}z" fill="#C9D6E2"/>`;
  s += `<path d="M${mb[0] - 22} ${R}l10-${R - B - 22}h36l10 ${R - B - 22}z" fill="#DCE5EC"/><path d="M60 ${R}v-${R - B - 24}h18v${R - B - 24}zM380 ${R}v-${R - B - 24}h18v${R - B - 24}z" fill="#C9D6E2"/>`;
  s += pessoa(96, B + 12, 18, C.breu) + pessoa(280, B + 12, 18, C.tij2, 1) + pessoa(292, B + 12, 17, C.breu);
  s += veleiro(118, B + 56, .8, '#FBF3DF', '#fff') + veleiro(432, B + 50, .62, C.breu, '#fff');
  // ---------- Avenida 9 de Julio: prédios dos dois lados do Obelisco ----------
  const predio = (x, w, h, cor, o = {}) => { let p = `<rect x="${x}" y="${B + 6 - h}" width="${w}" height="${h + 20}" fill="${cor}"/><rect x="${x + w * .62}" y="${B + 6 - h}" width="${w * .38}" height="${h + 20}" fill="#000" opacity=".07"/>`;
    const top = B + 6 - h;
    if (o.mansarda) p += `<path d="M${x - 3} ${top}l8-30h${w - 10}l8 30z" fill="${C.ardosia}"/>` + Array.from({ length: Math.floor(w / 26) }, (_, i) => `<rect x="${f(x + 10 + i * 26)}" y="${top - 22}" width="10" height="14" fill="${C.pedra}"/><rect x="${f(x + 12 + i * 26)}" y="${top - 20}" width="6" height="10" fill="${C.vidro}"/>`).join('');
    if (o.cupula) p += `<path d="M${x + w / 2 - 24} ${top}v-10h48v10zM${x + w / 2 - 20} ${top - 10}q0-34 20-44 20 10 20 44z" fill="${o.cupula}"/><path d="M${x + w / 2} ${top - 54}v-18" stroke="${o.cupula}" stroke-width="3.4"/><circle cx="${x + w / 2}" cy="${top - 74}" r="3.4" fill="${C.luz}"/><path d="M${x + w / 2} ${top - 52}q-8 14-8 42M${x + w / 2} ${top - 52}q8 14 8 42" stroke="#fff" stroke-width="1.2" fill="none" opacity=".5"/>`;
    if (o.cornija) p += `<rect x="${x - 4}" y="${top - 5}" width="${w + 8}" height="7" fill="${C.pedra3}"/>`;
    for (let y = top + 16; y < B - 22; y += 24) { for (let xx = x + 10; xx < x + w - 12; xx += 19) p += `<rect x="${f(xx)}" y="${y}" width="8" height="14" fill="${r() < .14 ? C.luz : C.vidro}" opacity=".88"/>`; p += `<path d="M${x + 4} ${y + 18}h${w - 8}" stroke="${C.pedra3}" stroke-width="1.6" opacity=".8"/>`; }
    // térreo com toldos
    for (let xx = x + 6, k = 0; xx < x + w - 20; xx += 34, k++) p += `<rect x="${f(xx)}" y="${B - 14}" width="26" height="22" fill="${C.vidro}"/><path d="M${f(xx - 2)} ${B - 16}h30l3 8h-36z" fill="${['#D7263D', '#1F7FC2', '#E3A92F', '#2FA36B'][(k + (x | 0)) % 4]}"/>`;
    return p; };
  s += predio(486, 74, 164, C.pedra2, { cornija: 1 }) + predio(556, 96, 214, C.pedra, { cupula: C.cobre, cornija: 1 }) + predio(648, 84, 142, '#E3CFAF', { mansarda: 1 });
  s += predio(876, 78, 150, C.pedra, { mansarda: 1 }) + predio(950, 100, 226, '#EBD9BC', { cornija: 1 }) + predio(1046, 96, 178, C.pedra2, { cupula: C.ardosia, cornija: 1 });
  // letreiros no alto, como na 9 de Julio
  s += `<g><path d="M962 ${B - 220}v-12M1036 ${B - 220}v-12" stroke="${C.breu}" stroke-width="2.4"/><rect x="954" y="${B - 262}" width="92" height="32" fill="#D7263D"/><path d="M962 ${B - 246}q14-12 28 0t28 0 20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
  s += `<g><path d="M498 ${B - 158}v-10M548 ${B - 158}v-10" stroke="${C.breu}" stroke-width="2.4"/><rect x="492" y="${B - 192}" width="62" height="26" fill="#1F7FC2"/><circle cx="508" cy="${B - 179}" r="7" fill="${C.luz}"/><path d="M522 ${B - 184}h24M522 ${B - 175}h16" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></g>`;
  // praça e canteiros
  s += `<rect x="478" y="${B + 4}" width="${W}" height="${R - B}" fill="${C.calcada}"/><path d="M478 ${B + 4}H${W}" stroke="${C.calcada2}" stroke-width="3"/>`;
  s += `<path d="M640 ${R - 8}q160-52 320 0z" fill="${C.folha}"/><path d="M668 ${R - 8}q132-34 264 0z" fill="#63A85C"/>`;
  // Obelisco
  const ox = 800, ob = R - 46, oy = 96;
  s += `<circle cx="${ox}" cy="${oy + 110}" r="150" fill="#fff" opacity=".1"/>`;
  s += `<path d="M${ox - 27} ${ob}L${ox - 17} ${oy}L${ox} ${oy - 34}L${ox + 17} ${oy}L${ox + 27} ${ob}z" fill="${C.obel}"/><path d="M${ox} ${ob}V${oy - 34}L${ox + 17} ${oy}L${ox + 27} ${ob}z" fill="${C.obel2}"/><path d="M${ox - 17} ${oy}h34" stroke="${C.pedra3}" stroke-width="1.6"/>`;
  s += `<rect x="${ox - 11}" y="${oy + 12}" width="5" height="9" fill="${C.vidro}"/><rect x="${ox + 6}" y="${oy + 12}" width="5" height="9" fill="${C.vidro}"/><rect x="${ox - 9}" y="${ob - 22}" width="9" height="22" fill="${C.vidro}"/>`;
  s += `<path d="M${ox - 44} ${ob + 8}h88l-6-10h-76z" fill="${C.pedra2}"/><path d="M${ox - 60} ${ob + 16}h120l-8-8h-104z" fill="${C.pedra3}"/>`;
  // letras BA de arbusto
  s += `<text x="${ox}" y="${R - 2}" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="48" letter-spacing="6" fill="${C.folha2}" stroke="#2C5E38" stroke-width="2.4" paint-order="stroke">BA</text>`;
  for (let i = 0; i < 26; i++) s += `<circle cx="${f(ox - 34 + r() * 68)}" cy="${f(R - 36 + r() * 32)}" r="1.6" fill="#8CC97A" opacity=".8"/>`;
  // bandeiras
  const bandeira = (x, y) => `<path d="M${x} ${R}V${y}" stroke="${C.breu}" stroke-width="2.6"/><circle cx="${x}" cy="${y - 2}" r="3" fill="${C.luz}"/><path d="M${x + 1} ${y + 3}q14-6 26 0t24 0v30q-12 6-24 0t-26 0z" fill="#74ACDF"/><path d="M${x + 1} ${y + 13}q14-6 26 0t24 0v10q-12 6-24 0t-26 0z" fill="#fff"/><circle cx="${x + 26}" cy="${y + 18}" r="3.2" fill="#F6B40E"/>`;
  s += bandeira(688, 372) + bandeira(912, 372);
  // postes clássicos
  const farol = (x, y, h) => `<path d="M${x} ${y}v${-h}" stroke="${C.breu}" stroke-width="3.2"/><path d="M${x - 5} ${y}h10l-2-9h-6z" fill="${C.breu}"/><path d="M${x - 16} ${y - h + 6}q16-16 32 0" fill="none" stroke="${C.breu}" stroke-width="2.4"/><circle cx="${x - 16}" cy="${y - h + 10}" r="5.5" fill="${C.sol}" stroke="${C.breu}" stroke-width="1.6"/><circle cx="${x + 16}" cy="${y - h + 10}" r="5.5" fill="${C.sol}" stroke="${C.breu}" stroke-width="1.6"/><circle cx="${x}" cy="${y - h - 4}" r="6" fill="${C.sol}" stroke="${C.breu}" stroke-width="1.6"/>`;
  s += farol(596, R, 84) + farol(1004, R, 84);
  s += pessoa(724, R, 30, C.breu) + pessoa(740, R, 27, C.tij2) + pessoa(872, R, 29, C.ardosia, 1) + pessoa(1086, R, 30, C.breu, 1) + pessoa(540, R, 28, C.breu);
  // jacarandás do canteiro
  s += jacaranda(r, 524, R, 78, 62, C.tronco, 0) + jacaranda(r, 1072, R, 86, 66, C.tronco, 1) + jacaranda(r, 652, R, 50, 38, C.tronco, 2) + jacaranda(r, 950, R, 52, 40, C.tronco, 0);
  // ---------- Caminito (direita) ----------
  s += `<rect x="1150" y="${R - 6}" width="470" height="12" fill="#B9A58C"/>`;
  const cb = R + 2;
  s += casaBoca(r, 1166, cb, 124, 214, ['#F2C12E', '#1F7FC2', '#E0452F', '#FBF3DF', '#2FA36B'], C, { caida: 8 });
  s += casaBoca(r, 1290, cb, 110, 246, ['#E0452F', '#F2C12E', '#1B5E8C', '#FBF3DF'], C, { caida: -6, porta: .7 });
  s += casaBoca(r, 1400, cb, 134, 200, ['#2FA36B', '#F08A24', '#FBF3DF', '#7A3FA0', '#1F7FC2'], C, { caida: 10 });
  s += casaBoca(r, 1534, cb, 90, 232, ['#E97FA6', '#35B6B4', '#F2C12E', '#1B5E8C'], C, { caida: -4, porta: .5 });
  // casal de tango
  s += `<g transform="translate(1238 ${R + 3})"><path d="M-12 0l4-34 6 0 2 34" stroke="${C.breu}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-9-34l-2-28q7-5 14 0l1 28z" fill="${C.breu}"/><circle cx="-4" cy="-70" r="6.5" fill="${C.breu}"/><path d="M-13-76h18l-2-5h-14z" fill="${C.breu}"/><path d="M4-58l22-8" stroke="${C.breu}" stroke-width="4" stroke-linecap="round"/>
    <path d="M14-34q-10 16-4 34M20-34q10 14 22 26" stroke="#3A1420" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M10-60q8-4 14 0l8 26q-14 10-26 2z" fill="#D7263D"/><path d="M6-32q12 14 30-4l8 12q-22 14-40 2z" fill="#D7263D"/><circle cx="18" cy="-68" r="6" fill="#3A1420"/><circle cx="23" cy="-72" r="3.4" fill="#3A1420"/><path d="M22-58l6-8" stroke="#3A1420" stroke-width="3.6" stroke-linecap="round"/></g>`;
  s += farol(1160, R, 74);
  // ---------- avenida ----------
  s += `<rect y="${R}" width="${W}" height="${H - R}" fill="${C.asfalto}"/><rect y="${R}" width="${W}" height="5" fill="${C.calcada2}"/><rect y="${R + 76}" width="${W}" height="6" fill="${C.asfalto2}" opacity=".0"/>`;
  s += `<path d="M0 ${R + 30}H${W}" stroke="#fff" stroke-width="2.6" stroke-dasharray="34 30" opacity=".85"/><path d="M0 ${R + 58}H${W}" stroke="#F2C12E" stroke-width="2.6" opacity=".9"/>`;
  // faixa de pedestres
  for (let i = 0; i < 9; i++) s += `<path d="M${760 + i * 11} ${R + 8}l-6 44h7l6-44z" fill="#fff" opacity=".85"/>`;
  // colectivo e táxis
  s += `<g transform="translate(410 ${R + 52})"><ellipse cx="0" cy="2" rx="86" ry="5" fill="#000" opacity=".25"/><rect x="-82" y="-56" width="164" height="50" rx="7" fill="#F2F2EC"/><path d="M-82-30h164v18q0 6-7 6h-150q-7 0-7-6z" fill="#D7263D"/><path d="M-82-33h164" stroke="#1B5E8C" stroke-width="5"/><path d="M-82-12h164" stroke="#F2C12E" stroke-width="2.4"/>${[-74, -50, -26, -2, 22, 46].map(x => `<rect x="${x}" y="-51" width="20" height="15" rx="2" fill="${C.vidro}"/>`).join('')}<rect x="70" y="-51" width="12" height="20" rx="2" fill="${C.vidroT}"/><rect x="-30" y="-64" width="60" height="9" rx="2" fill="${C.breu}"/><rect x="-24" y="-62" width="48" height="5" fill="${C.luz}"/><circle cx="-50" cy="-4" r="9" fill="${C.breu}"/><circle cx="50" cy="-4" r="9" fill="${C.breu}"/><circle cx="-50" cy="-4" r="3.4" fill="#C9CED6"/><circle cx="50" cy="-4" r="3.4" fill="#C9CED6"/></g>`;
  s += carro(1010, R + 24, .92, '#F5C518', '#1B1B22', C, -1) + carro(180, R + 26, .9, '#F5C518', '#1B1B22', C, 1);
  // calçada da frente com baldosas
  s += `<rect y="${R + 76}" width="${W}" height="${H - R - 76}" fill="${C.calcada}"/><rect y="${R + 74}" width="${W}" height="5" fill="${C.calcada2}"/>`;
  let bal = ''; for (let x = -6; x < W; x += 26) bal += `M${x} ${R + 80}V${H}`; s += `<path d="${bal}M0 ${R + 98}H${W}" stroke="${C.calcada2}" stroke-width="1.6" opacity=".8"/>`;
  // placa de rua
  s += `<path d="M640 ${H}V${R + 66}" stroke="${C.breu}" stroke-width="4"/><rect x="574" y="${R + 40}" width="132" height="28" rx="3" fill="#1B3F7A" stroke="#fff" stroke-width="2"/><text x="640" y="${R + 60}" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="17" letter-spacing="1" fill="#fff">AV. 9 DE JULIO</text>`;
  // galho de jacarandá emoldurando o canto e pétalas
  s += `<path d="M-10 84q90-10 170 30t150 16" fill="none" stroke="${C.tronco}" stroke-width="9" stroke-linecap="round"/><path d="M120 100q40-40 96-44M40 82q30 30 20 70" fill="none" stroke="${C.tronco}" stroke-width="5" stroke-linecap="round"/>`;
  s += copa(r, 40, 40, 78, lilas[0], 18) + copa(r, 170, 70, 70, lilas[1], 16) + copa(r, 290, 118, 54, lilas[2], 14) + copa(r, 70, 150, 44, lilas[1], 10) + copa(r, 220, 20, 56, lilas[2], 12);
  for (let i = 0; i < 34; i++) { const x = r() * W, y = R + 4 + r() * (H - R - 8); s += `<path d="M${f(x)} ${f(y)}l4-2 3 3-4 2z" fill="${['#8B6CC4', '#B79BE0', '#9D80D2'][i % 3]}" opacity=".9"/>`; }
  for (const [x, y, e] of [[640, 92, 1], [682, 112, .8], [1420, 150, .9], [1462, 128, .7], [980, 80, .7]]) s += `<path d="M${x - 15 * e} ${y}q${8 * e} ${-9 * e} ${15 * e} 0q${7 * e} ${-9 * e} ${15 * e} 0" fill="none" stroke="#fff" stroke-width="${2.8 * e}" stroke-linecap="round"/>`;
  return { nome: 'bue', w: W, h: H, esc: 1.25, svg: svg(W, H, s) };
}
