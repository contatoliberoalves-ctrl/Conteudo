import { rng, f, crista, poli, suave, onda, faixa, pessoa, svg } from './base.mjs';
// Peru numa manhã clara dos Andes: Machu Picchu com os andenes e as casas de pedra no selado, o pico Huayna Picchu
// atrás, nevados ao longe, névoa subindo do vale do Urubamba, uma lhama de manta colorida e um muro inca na frente.
export function lhama(x, y, e, C, dir = 1) {
  const perna = (px, alt = 74) => `<path d="M${px - 6} ${-alt}h13l-2 ${alt - 6}h-9z" fill="${C.la2}"/><path d="M${px - 4.500}-6h10l1 6h-12z" fill="${C.casco}"/>`;
  const pernaF = (px, alt = 76) => `<path d="M${px - 6.500} ${-alt}h14l-2 ${alt - 6}h-10z" fill="${C.la}"/><path d="M${px - 5}-6h11l1 6h-13z" fill="${C.casco}"/>`;
  let s = `<g transform="translate(${x} ${y}) scale(${e * dir} ${e})">`;
  s += `<ellipse cx="-4" cy="2" rx="70" ry="7" fill="#000" opacity=".16"/>`;
  s += perna(-38) + perna(30);
  // rabo, corpo e pescoço
  s += `<path d="M-70-126q-16 2-14 20 10 6 18-6z" fill="${C.la2}"/>`;
  s += `<path d="M-68-88q-10-44 16-58 44-14 86-4 24 8 24 34 0 28-12 40-52 18-104 6-10-6-10-18z" fill="${C.la}"/>`;
  s += `<path d="M22-118q8-58 22-108l28 2q-8 56 2 96-24 26-52 10z" fill="${C.la}"/>`;
  s += `<path d="M-66-80q50 16 104 2 10-10 12-30-30 24-116 14z" fill="${C.la2}"/><path d="M52-218q-6 46 2 84l14 6q-10-40-2-88z" fill="${C.la2}" opacity=".7"/>`;
  // lã em tufos
  for (const [cx, cy, rr] of [[-58, -134, 10], [-40, -144, 10], [34, -150, 9], [26, -128, 9], [30, -104, 9], [40, -180, 8], [36, -160, 8], [44, -204, 7]]) s += `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${C.la}"/>`;
  for (const [cx, cy] of [[-50, -100], [-20, -92], [12, -96], [-36, -70], [0, -66], [36, -84], [50, -150], [56, -188]]) s += `<path d="M${cx - 6} ${cy}q6 6 12 0" fill="none" stroke="${C.la3}" stroke-width="2" stroke-linecap="round"/>`;
  s += pernaF(-52) + pernaF(44);
  // manta tecida
  s += `<path d="M-44-148q36-10 70 0l4 52q-38 10-78 0z" fill="#C8243C"/>`;
  [['#F7C331', -138, 5], ['#E9408A', -129, 6], ['#1E8A8A', -119, 5], ['#FBF4E4', -112, 2.400], ['#F08A24', -105, 5]].forEach(([c, yy, w]) => { s += `<path d="M-45 ${yy}q37-10 72 0" fill="none" stroke="${c}" stroke-width="${w}"/>`; });
  s += `<path d="M-48-98q40 10 78 0" fill="none" stroke="#1E8A8A" stroke-width="3"/>`;
  for (let i = 0; i < 10; i++) s += `<path d="M${-46 + i * 8.200} ${-95 + Math.sin(i / 9 * Math.PI) * 2.500}v8" stroke="${i % 2 ? '#F7C331' : '#E9408A'}" stroke-width="2.600" stroke-linecap="round"/>`;
  // cabeça
  s += `<path d="M50-256l-5-30 14 22zM64-258l3-31 11 26z" fill="${C.la2}"/><path d="M52-262l-2-16 7 12zM67-264l2-17 5 14z" fill="#E8A0A8"/>`;
  s += `<path d="M40-226q-4-26 16-32l22-2q20 6 30 16 8 10 0 20-12 8-34 6l-18 6q-12-2-16-14z" fill="${C.la}"/><path d="M84-246q14 4 22 14 4 8-2 14-10 4-22 0z" fill="${C.la2}"/>`;
  s += `<circle cx="70" cy="-246" r="3.600" fill="${C.breu}"/><circle cx="71" cy="-247" r="1" fill="#fff"/><path d="M100-234l5 2M92-222q8 2 14-2" fill="none" stroke="${C.breu}" stroke-width="2" stroke-linecap="round"/>`;
  s += `<circle cx="46" cy="-262" r="5" fill="#E9408A"/><circle cx="43" cy="-254" r="4" fill="#F7C331"/><circle cx="76" cy="-266" r="4.500" fill="#1E8A8A"/><path d="M44-226q14 6 34-4" fill="none" stroke="#C8243C" stroke-width="3.400"/>`;
  return s + `</g>`;
}
export function condor(x, y, e, cor) { return `<g transform="translate(${x} ${y}) scale(${e})"><path d="M0 0q-18-10-40-8l-22-8 4 6-10-2 6 6-8 0 12 8q30 0 46 6l12 4 12-4q16-6 46-6l12-8-8 0 6-6-10 2 4-6-22 8q-22-2-40 8z" fill="${cor}"/><circle cx="0" cy="1" r="3" fill="#fff"/></g>`; }
export function cusco() {
  const r = rng(33); const W = 1600, H = 640;
  const C = { c1: '#4A93C8', c2: '#69ABD6', c3: '#8DC2DF', c4: '#B4D8E3', c5: '#D8E9DC', c6: '#F2EDCC', sol: '#FFF6D2', l1: '#AAC2DA', l2: '#83A6C2', l3: '#5F9098', l4: '#467E78', hp: '#3F7C58', hp2: '#2F644A', hp3: '#5FA068', rocha: '#93A08F', grama: '#86BA58', grama2: '#63A04A', grama3: '#468240', grama4: '#356B3A', pedra: '#DDD1B6', pedra2: '#BCAE8E', pedra3: '#8E826A', junta: '#5A5242', breu: '#243038', la: '#FBF4E4', la2: '#E9DCC2', la3: '#CDBB99', casco: '#4A4038' };
  let s = `<rect width="${W}" height="${H}" fill="${C.c1}"/>`;
  s += faixa(84, 8, 620, 0, 460, C.c2) + faixa(160, 8, 540, 220, 460, C.c3) + faixa(232, 7, 640, 80, 460, C.c4) + faixa(298, 6, 580, 300, 460, C.c5) + faixa(352, 5, 700, 40, 460, C.c6);
  s += `<circle cx="270" cy="118" r="104" fill="${C.sol}" opacity=".22"/><circle cx="270" cy="118" r="80" fill="${C.sol}" opacity=".3"/><circle cx="270" cy="118" r="56" fill="${C.sol}"/>`;
  const tira = (x, y, w, h, cor, op) => `<path d="M${x} ${y}q${w * .2} ${-h} ${w * .45} ${-h * .3}q${w * .2} ${-h * .9} ${w * .55} ${h * .3}q${-w * .3} ${h * .6} ${-w} 0z" fill="${cor}" opacity="${op}"/>`;
  s += tira(520, 96, 340, 22, '#fff', .85) + tira(1100, 150, 380, 22, '#fff', .8) + tira(1250, 64, 240, 14, '#fff', .6) + tira(40, 232, 220, 13, '#fff', .55);
  // nevados ao longe
  const neve = (pts, k = 34) => { let d = ''; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i]; if (y < pts[i - 1][1] && y < pts[i + 1][1] && y < 262) { const a = pts[i - 1], b = pts[i + 1]; const ta = Math.min(1, k / (a[1] - y)), tb = Math.min(1, k / (b[1] - y)); const xa = x + (a[0] - x) * ta, ya = y + (a[1] - y) * ta, xb = x + (b[0] - x) * tb, yb = y + (b[1] - y) * tb; d += `M${f(xa)} ${f(ya)}L${f(x)} ${f(y)}L${f(xb)} ${f(yb)}l${f((xa - xb) * .22)} ${f(-7)}l${f((xa - xb) * .2)} ${f(9)}l${f((xa - xb) * .22)} ${f(-8)}l${f((xa - xb) * .18)} ${f(8)}z`; } } return d; };
  const far = [[-20, 300], [70, 250], [130, 214], [190, 262], [270, 236], [350, 196], [420, 250], [520, 280], [640, 246], [720, 270], [1010, 270], [1090, 232], [1160, 176], [1230, 226], [1310, 196], [1390, 150], [1470, 214], [1540, 190], [1620, 240]];
  s += `<path d="${poli(far, 470)}" fill="${C.l1}"/><path d="${neve(far, 40)}" fill="#fff"/>`;
  // sombras nas encostas dos nevados
  for (const [x, y] of [[130, 214], [350, 196], [1160, 176], [1390, 150], [640, 246], [1540, 190]]) s += `<path d="M${x} ${y}l22 60 -8 40 30 60h-60z" fill="${C.l2}" opacity=".35"/>`;
  s += faixa(318, 6, 460, 60, 470, '#fff', 'opacity=".4"');
  const meio = crista([[-20, 356], [90, 316], [200, 338], [330, 300], [440, 330], [560, 352], [700, 340], [1020, 346], [1140, 310], [1260, 290], [1370, 318], [1480, 286], [1620, 306]], r, 8);
  s += `<path d="${poli(meio, 480)}" fill="${C.l2}"/>`;
  const meio2 = crista([[-20, 400], [120, 372], [260, 392], [420, 366], [560, 396], [1080, 400], [1220, 360], [1360, 384], [1500, 350], [1620, 372]], r, 7);
  s += `<path d="${poli(meio2, 500)}" fill="${C.l3}"/>` + faixa(398, 7, 520, 200, 500, '#fff', 'opacity=".5"');
  // Huayna Picchu (com o Huchuy Picchu ao lado)
  const hp = [[610, 470], [650, 396], [690, 330], [722, 296], [744, 290], [770, 312], [792, 318], [818, 268], [846, 196], [872, 132], [892, 104], [912, 96], [934, 108], [956, 150], [984, 216], [1016, 286], [1060, 350], [1120, 410], [1190, 470]];
  s += `<path d="${suave(hp)}Z" fill="${C.hp}"/>`;
  s += `<path d="M912 96q14 10 22 12l22 42 28 66 32 70 44 64 60 60 70 60H960q-30-80-20-180t-28-194z" fill="${C.hp2}"/>`;
  s += `<path d="${suave(hp.slice(7, 12))}" fill="none" stroke="${C.hp3}" stroke-width="4" stroke-linecap="round"/><path d="${suave(hp.slice(1, 5))}" fill="none" stroke="${C.hp3}" stroke-width="3.500" stroke-linecap="round"/>`;
  // faces de rocha e vegetação
  for (const [x, y, l] of [[858, 190, 80], [880, 150, 130], [904, 130, 150], [836, 250, 70], [700, 320, 50], [730, 310, 60], [812, 310, 60]]) s += `<path d="M${x} ${y}q-9 ${l * .5} 3 ${l}" fill="none" stroke="${C.hp3}" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;
  for (const [x, y, l] of [[940, 150, 110], [966, 210, 100], [1000, 280, 80], [1040, 340, 60]]) s += `<path d="M${x} ${y}q10 ${l * .5} -2 ${l}" fill="none" stroke="#28583F" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;
  s += `<path d="M868 168l14-20 8 22-6 28zM924 132l10 16-4 26-10-18z" fill="${C.rocha}" opacity=".75"/>`;
  // terracinhas no alto do pico
  s += `<path d="M892 112h34M888 120h44M886 128h36" stroke="${C.pedra}" stroke-width="2.200" stroke-linecap="round"/>`;
  // encostas próximas (paredes do cânion)
  const esq = crista([[-20, 232], [50, 244], [120, 300], [200, 372], [280, 440], [350, 500], [420, 560]], r, 8, 12), dir = crista([[1180, 560], [1250, 470], [1330, 392], [1410, 318], [1480, 262], [1550, 222], [1620, 210]], r, 8, 12);
  s += `<path d="${poli(esq, 600)}" fill="#2D6850"/><path d="${poli(dir, 600)}" fill="#337257"/>`;
  for (let i = 0; i < 16; i++) { const x = r() * 250, y = 300 + x * .7 + r() * 120; s += `<path d="M${f(x)} ${f(y)}q8-9 18 0" fill="none" stroke="#3F8262" stroke-width="3" stroke-linecap="round"/>`; }
  for (let i = 0; i < 18; i++) { const x = 1330 + r() * 270, y = 300 + (1600 - x) * .55 + r() * 130; s += `<path d="M${f(x)} ${f(y)}q8-9 18 0" fill="none" stroke="#448A68" stroke-width="3" stroke-linecap="round"/>`; }
  // névoa do vale
  const nev = (x, y, w, h, op) => `<path d="M${x} ${y}q${w * .1}${-h * .9} ${w * .24}${-h * .5}q${w * .1}${-h * .8} ${w * .28}${-h * .2}q${w * .14}${-h * .6} ${w * .3} ${h * .1}q${w * .12} ${h * .1} ${w * .18} ${h * .6}z" fill="#fff" opacity="${op}"/>`;
  s += nev(-40, 500, 520, 70, .8) + nev(60, 520, 420, 50, .9) + nev(1160, 510, 520, 80, .8) + nev(1240, 530, 420, 56, .9) + nev(520, 480, 300, 40, .5);
  // ---------- o selado com a cidade ----------
  const selado = [[300, 640], [380, 520], [470, 452], [560, 420], [680, 404], [800, 400], [930, 396], [1050, 374], [1150, 372], [1230, 410], [1300, 480], [1380, 640]];
  s += `<path d="${suave(selado)}Z" fill="${C.grama}"/>`;
  // andenes (terraços de cultivo) descendo a encosta
  for (let k = 0; k < 9; k++) { const y = 446 + k * 19, x0 = 470 - k * 20, x1 = 664 - k * 3;
    s += `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y - 16} ${x1} ${y - 12}v12Q${(x0 + x1) / 2} ${y - 4} ${x0} ${y + 12}z" fill="${C.pedra}"/><path d="M${x0} ${y + 12}Q${(x0 + x1) / 2} ${y - 4} ${x1} ${y}" fill="none" stroke="${C.pedra3}" stroke-width="1.600"/><path d="M${x0 - 16} ${y + 31}L${x0} ${y + 12}Q${(x0 + x1) / 2} ${y - 4} ${x1} ${y}v7Q${(x0 + x1) / 2} ${y + 4} ${x0 - 10} ${y + 31}z" fill="${k % 2 ? C.grama2 : '#74AE52'}"/>`;
    for (let xx = x0 + 14; xx < x1; xx += 22) { const t = (xx - x0) / (x1 - x0); const yy = y + 12 * (1 - t) * (1 - t) + 2 * (1 - t) * t * -4 + t * t * 0; s += `<path d="M${f(xx)} ${f(yy - 10)}v8" stroke="${C.pedra2}" stroke-width="1.300"/>`; } }
  // escadaria ao lado dos andenes
  s += `<path d="M668 436L650 620" stroke="${C.pedra}" stroke-width="9"/>` + Array.from({ length: 22 }, (_, i) => `<path d="M${f(663.500 - i * .82)} ${f(440 + i * 8.200)}h9" stroke="${C.pedra3}" stroke-width="1.400"/>`).join('');
  // plataformas de pedra e praça central
  const plat = (x, y, w, h) => `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${C.pedra}"/><path d="M${x} ${y + h}h${w}" stroke="${C.pedra3}" stroke-width="1.600"/><path d="M${x} ${y}h${w}" stroke="#F3EAD4" stroke-width="1.600"/>`;
  s += `<path d="M806 414h124l16 56H786z" fill="#9CCB62"/><path d="M786 470h160" stroke="${C.grama2}" stroke-width="3"/>`;
  s += plat(676, 430, 120, 10) + plat(684, 452, 106, 10) + plat(692, 474, 96, 10) + plat(940, 418, 250, 10) + plat(950, 442, 260, 10) + plat(958, 466, 268, 10) + plat(1000, 392, 170, 9);
  // casas de pedra sem telhado (empenas em ponta) e muros
  const casa = (x, y, w, h) => `<path d="M${x} ${y}v${-h}l${w / 2} ${-w * .5}l${w / 2} ${w * .5}v${h}z" fill="${C.pedra}"/><path d="M${x + w} ${y}v${-h}l${w * .7} ${-w * .16}v${h}z" fill="${C.pedra2}"/><path d="M${x + w / 2} ${y - h - w * .5}l${w * .7} ${-w * .16}l${w / 2} ${w * .5}l${-w * .7} ${w * .16}z" fill="${C.pedra3}" opacity=".0"/><path d="M${x + w * .36} ${y}l${w * .05} ${-h * .62}h${w * .18}l${w * .05} ${h * .62}z" fill="${C.junta}"/><path d="M${x + w * .44} ${y - h - w * .12}h${w * .12}v${w * .14}h${-w * .12}z" fill="${C.junta}"/><path d="M${x + w * 1.250} ${y - h * .6}h${w * .14}v${h * .3}h${-w * .14}z" fill="${C.junta}" opacity=".7"/>`;
  s += casa(684, 430, 24, 16) + casa(726, 430, 26, 18) + casa(762, 430, 20, 14) + casa(694, 452, 26, 16) + casa(740, 452, 24, 15) + casa(702, 474, 28, 17) + casa(746, 474, 24, 14);
  s += casa(1010, 392, 26, 18) + casa(1056, 392, 30, 22) + casa(1110, 392, 26, 18) + casa(950, 418, 26, 17) + casa(996, 418, 24, 15) + casa(1082, 418, 28, 18) + casa(1132, 418, 26, 16) + casa(962, 442, 28, 18) + casa(1012, 442, 24, 15) + casa(1060, 442, 28, 17) + casa(1120, 442, 26, 16) + casa(1166, 442, 22, 14) + casa(972, 466, 28, 17) + casa(1030, 466, 26, 16) + casa(1100, 466, 30, 18) + casa(1160, 466, 26, 15);
  // Intihuatana (colina com a pedra do sol) e torreão redondo
  s += `<path d="M836 414q26-34 60 0z" fill="${C.grama2}"/><path d="M852 398h28v-6h-28zM858 392h16v-6h-16z" fill="${C.pedra}"/><path d="M864 386h5v-9h-5z" fill="${C.pedra2}"/>`;
  s += `<path d="M1036 418v-18a13 13 0 0 1 26 0v18z" fill="${C.pedra}"/><path d="M1049 418v-31a13 13 0 0 1 13 13v18z" fill="${C.pedra2}"/><rect x="1045" y="398" width="6" height="8" fill="${C.junta}"/>`;
  // andenes do lado direito
  for (let k = 0; k < 6; k++) { const y = 488 + k * 18, x0 = 968 + k * 10, x1 = 1246 + k * 12; s += `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y - 8} ${x1} ${y + 4}v11Q${(x0 + x1) / 2} ${y + 3} ${x0} ${y + 11}z" fill="${C.pedra}"/><path d="M${x0} ${y + 11}Q${(x0 + x1) / 2} ${y + 3} ${x1} ${y + 15}v8Q${(x0 + x1) / 2} ${y + 11} ${x0} ${y + 19}z" fill="${k % 2 ? '#74AE52' : C.grama2}"/>`; }
  s += pessoa(820, 468, 15, C.breu) + pessoa(832, 468, 14, '#C8243C') + pessoa(904, 456, 14, C.breu, 1) + pessoa(1216, 440, 14, '#1E8A8A') + pessoa(596, 452, 14, '#C8243C', 1);
  s += lhama(880, 462, .13, C, -1) + lhama(726, 566, .2, C, 1);
  // ---------- primeiro plano ----------
  s += `<path d="${suave(onda(556, 10, 760, 120))}L1620 640L-20 640Z" fill="${C.grama2}"/><path d="${suave(onda(592, 8, 620, 380))}L1620 640L-20 640Z" fill="${C.grama3}"/>`;
  // tufos de ichu e flores de cantuta
  for (let i = 0; i < 70; i++) { const x = r() * W, y = 574 + r() * 60, e = .7 + r() * .7; s += `<path d="M${f(x)} ${f(y)}l${f(-5 * e)} ${f(-13 * e)}M${f(x)} ${f(y)}l${f(1 * e)} ${f(-16 * e)}M${f(x)} ${f(y)}l${f(6 * e)} ${f(-12 * e)}" stroke="${r() < .5 ? '#8CC460' : '#2F6B37'}" stroke-width="2" stroke-linecap="round"/>`; }
  for (let i = 0; i < 22; i++) { const x = r() * 1100, y = 590 + r() * 44; s += `<circle cx="${f(x)}" cy="${f(y)}" r="3" fill="${['#E9408A', '#F7C331', '#fff', '#C8243C'][i % 4]}"/>`; }
  // muro inca de encaixe perfeito, com nicho trapezoidal
  const mx0 = 1130; s += `<path d="M${mx0} 640V560h60v-44h90v-40h340v164z" fill="${C.junta}"/>`;
  const tons = [C.pedra, '#D2C5A8', '#E4D9BF', '#C8BA9B'];
  for (let y = 478, fi = 0; y < 640; fi++) { const hh = 34 + r() * 14; const xi = y < 514 ? mx0 + 150 : y < 558 ? mx0 + 60 : mx0;
    for (let x = xi + (fi % 2 ? -18 : 0); x < W + 10;) { const w = 46 + r() * 62; const dy = (r() - .5) * 6; const x0 = Math.max(x, xi) + 1.500, x1 = x + w - 1.500; if (x1 - x0 > 12) { s += `<rect x="${f(x0)}" y="${f(y + 1.500 + dy * .3)}" width="${f(x1 - x0)}" height="${f(hh - 3)}" rx="7" fill="${tons[r() * 4 | 0]}"/><path d="M${f(x0 + 6)} ${f(y + 5 + dy * .3)}h${f(x1 - x0 - 14)}" stroke="#F4ECD8" stroke-width="2.400" stroke-linecap="round" opacity=".8"/><path d="M${f(x0 + 7)} ${f(y + hh - 4.500)}h${f(x1 - x0 - 14)}" stroke="${C.pedra3}" stroke-width="2" stroke-linecap="round" opacity=".45"/>`; } x += w; }
    y += hh; }
  s += `<path d="M1388 640l14-112h74l14 112z" fill="${C.junta}"/><path d="M1396 640l12-104h62l12 104z" fill="#2E2A24"/><path d="M1378 530h114l-4-22h-106z" fill="${C.pedra}"/><path d="M1384 513h100" stroke="#F4ECD8" stroke-width="2.400" stroke-linecap="round" opacity=".8"/>`;
  // musgo e capim sobre o muro
  for (const [x, y] of [[1196, 516], [1250, 516], [1300, 476], [1392, 476], [1520, 476], [1570, 476], [1150, 560]]) s += `<path d="M${x} ${y}l-5-12M${x} ${y}l1-15M${x} ${y}l6-11" stroke="${C.grama3}" stroke-width="2.200" stroke-linecap="round"/>`;
  // lhama
  s += lhama(250, 622, .98, C, 1);
  // condor e aves
  s += condor(1180, 228, .62, C.breu) + condor(560, 160, .34, '#3A4A5A');
  return { nome: 'cusco', w: W, h: H, esc: 1.25, svg: svg(W, H, s) };
}
