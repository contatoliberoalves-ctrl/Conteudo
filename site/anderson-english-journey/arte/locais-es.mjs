import { rng, f, suave, svg } from './base.mjs';
import { C, W, tx, fundo, contorno, arvores, barco, aviao, rosinha, grade, taxi } from './locais.mjs';
import { lhama, condor } from './cusco.mjs';
// Mapas dos destinos do curso de espanhol (860 px de largura, mesmas alturas de mapa-nyc, mapa-sf e mapa-boston,
// para as paradas usarem as mesmas posições). A faixa central fica livre para a página desenhar as paradas.
const LILAS = ['#8B6CC4', '#B79BE0', '#7A5BB5'];
const avenida = (d, e = 5, pont = true) => `<path d="${d}" fill="none" stroke="${C.rua}" stroke-width="${e}" stroke-linecap="round"/>` + (pont ? `<path d="${d}" fill="none" stroke="${C.ouro}" stroke-width="1.600" stroke-dasharray="1 7" stroke-linecap="round"/>` : '');
const rioD = (pts, e = 7.500) => `<path d="${suave(pts)}" fill="none" stroke="${C.tinta}" stroke-width="${e + 3}" stroke-linecap="round"/><path d="${suave(pts)}" fill="none" stroke="${C.mar}" stroke-width="${e}" stroke-linecap="round"/>`;
const pico = (x, y, e = 1, neve = false) => `<path d="M${f(x - 10 * e)} ${f(y)}l${f(10 * e)} ${f(-15 * e)} ${f(10 * e)} ${f(15 * e)}" fill="${C.terra}" stroke="#8A6E4B" stroke-width="1.700" stroke-linejoin="round"/>` + (neve ? `<path d="M${f(x - 4.600 * e)} ${f(y - 8 * e)}L${f(x)} ${f(y - 15 * e)}l${f(4.600 * e)} ${f(7 * e)}l${f(-2.400 * e)} ${f(-1.800 * e)}l${f(-2.200 * e)} ${f(2.600 * e)}l${f(-2.200 * e)} ${f(-2.600 * e)}z" fill="#fff" stroke="#8A6E4B" stroke-width="1.100" stroke-linejoin="round"/>` : `<path d="M${f(x)} ${f(y - 15 * e)}l${f(3 * e)} ${f(9 * e)} ${f(-2 * e)} ${f(5 * e)}" fill="none" stroke="#8A6E4B" stroke-width="1.100"/>`);
function serra(r, pts, passo, e) { let s = ''; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / passo)); for (let k = 0; k < n; k++) { const t = k / n; s += pico(x0 + (x1 - x0) * t + (r() - .5) * 8, y0 + (y1 - y0) * t + (r() - .5) * 8, e * (.8 + r() * .45)); } } return s; }

export function mapaBue(glifos) {
  const r = rng(31), H = 820;
  const cid = suave([[-30, -30], [540, -30], [566, 40], [606, 104], [646, 166], [668, 226], [672, 280], [704, 318], [742, 372], [758, 440], [750, 520], [728, 590], [704, 650], [698, 700], [640, 738], [560, 754], [480, 744], [400, 762], [310, 756], [230, 790], [160, 850], [-30, 850]], true);
  const ave = suave([[890, 754], [760, 742], [690, 758], [640, 776], [560, 792], [480, 782], [400, 800], [320, 794], [258, 824], [210, 870], [890, 870]], true);
  let s = fundo(r, H, [cid, ave]);
  s += `<g clip-path="url(#t)">` + grade(-20, 780, -20, 840, 22, 22) + grade(180, 900, 740, 880, 28, 28, -8, 560, 800);
  // Bosques de Palermo, com lago e roseiral
  s += `<path d="${suave([[112, 34], [196, 14], [300, 22], [352, 58], [334, 110], [252, 130], [160, 120], [106, 82]], true)}" fill="${C.parque}" stroke="${C.parque2}" stroke-width="1.400"/>` + arvores(r, 60, 122, 26, 214, 92) + `<path d="${suave([[190, 62], [228, 50], [270, 60], [262, 80], [222, 86], [194, 78]], true)}" fill="${C.mar}" stroke="${C.mar3}" stroke-width="1.200"/>` + arvores(r, 14, 286, 84, 34, 22, ['#E97FA6', '#F3ABA2', '#D7263D']);
  // Recoleta: cemitério e Floralis Genérica
  s += `<rect x="204" y="186" width="46" height="34" fill="${C.terra2}" stroke="${C.tinta}" stroke-width="1.200"/>` + Array.from({ length: 12 }, (_, i) => { const x = 212 + (i % 4) * 10, y = 196 + Math.floor(i / 4) * 9; return `<path d="M${x} ${y - 3}v6M${x - 2} ${y - 1}h4" stroke="${C.tinta2}" stroke-width="1"/>`; }).join('');
  s += `<circle cx="310" cy="166" r="15" fill="${C.parque}" stroke="${C.parque2}" stroke-width="1.200"/>`;
  // avenidas: 9 de Julio (larga, com canteiro de jacarandás), Corrientes, de Mayo, Diagonal Norte
  s += avenida('M96 372H640') + avenida('M124 442H556', 5, false) + avenida('M300 372L558 438', 4, false) + avenida('M-20 466H124', 4, false) + avenida('M250 130Q330 210 600 250', 4, false);
  s += `<path d="M300 236V668" stroke="${C.rua}" stroke-width="14"/><path d="M300 236V668" stroke="${C.parque}" stroke-width="4"/>`;
  for (let y = 246; y < 664; y += 13) if (Math.abs(y - 372) > 16 && Math.abs(y - 442) > 10) s += `<circle cx="300" cy="${y}" r="3.200" fill="${LILAS[(y / 13 | 0) % 3]}"/>`;
  // praças
  s += `<rect x="558" y="428" width="30" height="26" fill="${C.parque}" stroke="${C.parque2}" stroke-width="1.200"/><rect x="518" y="598" width="24" height="20" fill="${C.parque}"/>` + arvores(r, 5, 520, 600, 20, 16, LILAS) + `<rect x="556" y="626" width="34" height="24" fill="${C.parque}"/>` + arvores(r, 9, 558, 628, 30, 20) + `<rect x="140" y="330" width="26" height="22" fill="${C.parque}"/>` + arvores(r, 6, 142, 332, 22, 18, LILAS) + `<rect x="92" y="596" width="40" height="30" fill="${C.parque}"/>` + arvores(r, 10, 94, 598, 36, 26);
  // Reserva Ecológica
  s += `<path d="${suave([[688, 346], [730, 366], [750, 440], [742, 520], [718, 588], [688, 604]])}Z" fill="${C.parque}" stroke="${C.parque2}" stroke-width="1.400"/>` + arvores(r, 44, 692, 372, 44, 210) + `<ellipse cx="722" cy="470" rx="13" ry="22" fill="${C.mar}" stroke="${C.mar3}" stroke-width="1.200"/>`;
  s += `</g>`;
  // diques de Puerto Madero
  for (let i = 0; i < 4; i++) s += `<rect x="646" y="${328 + i * 70}" width="22" height="58" fill="${C.mar}" stroke="${C.tinta}" stroke-width="1.400"/>`;
  s += `<path d="M657 386v12M657 456v12M657 526v12" stroke="${C.mar}" stroke-width="7"/>`;
  s += contorno([cid, ave]);
  // Puente de la Mujer e Puente Transbordador
  s += `<path d="M638 497h38" stroke="${C.tinta}" stroke-width="6.500" stroke-linecap="round"/><path d="M638 497h38" stroke="#fff" stroke-width="3.600" stroke-linecap="round"/><path d="M650 497l20-20" stroke="${C.tinta}" stroke-width="4.600" stroke-linecap="round"/><path d="M650 497l20-20" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>`;
  s += `<path d="M676 718l12 42" stroke="${C.rua}" stroke-width="7"/><path d="M676 718l12 42" stroke="${C.tinta}" stroke-width="3"/><rect x="673" y="713" width="7" height="9" fill="${C.tinta}"/><rect x="684" y="755" width="7" height="9" fill="${C.tinta}"/>`;
  // miniaturas
  s += `<circle cx="300" cy="372" r="14" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.300"/><g transform="translate(300 380)"><path d="M-4.500 0-2.600-42 0-50 2.600-42 4.500 0z" fill="#fff" stroke="${C.tinta}" stroke-width="1.400" stroke-linejoin="round"/><path d="M0-50V0h4.500L2.600-42z" fill="${C.terra2}"/></g>`;
  s += `<g transform="translate(262 322)"><rect x="-15" y="-12" width="30" height="14" fill="${C.terra2}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-17-12h34l-17-10z" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.200"/>${[-9, -3, 3, 9].map(k => `<path d="M${k}-10v10" stroke="${C.tinta}" stroke-width="1"/>`).join('')}</g>`;
  s += `<g transform="translate(108 444)"><rect x="-18" y="-10" width="36" height="12" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-7-10a7 10 0 0 1 14 0z" fill="#6FA39A" stroke="${C.tinta}" stroke-width="1.200"/><path d="M0-20v-8" stroke="${C.tinta}" stroke-width="1.400"/>${[-13, -9, 9, 13].map(k => `<path d="M${k}-8v9" stroke="${C.tinta}" stroke-width="1"/>`).join('')}</g>`;
  s += `<g transform="translate(611 441)"><rect x="-16" y="-15" width="32" height="30" fill="#E99AA8" stroke="${C.tinta}" stroke-width="1.300"/>${[-9, 0, 9].map(k => `<path d="M${k - 3} 9v-9a3 3 0 0 1 6 0v9z" fill="${C.rua}"/>`).join('')}<path d="M-16-6h32" stroke="${C.tinta}" stroke-width="1"/></g>`;
  s += `<g transform="translate(604 286)"><path d="M-5 0v-30h10v30z" fill="${C.tij}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-6-30h12l-6-10z" fill="#6FA39A" stroke="${C.tinta}" stroke-width="1.200"/><circle cy="-22" r="3" fill="${C.rua}" stroke="${C.tinta}" stroke-width=".900"/></g>`;
  s += `<g transform="translate(310 166)">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cy="-7" rx="3.600" ry="7" transform="rotate(${a})" fill="#D5DDE8" stroke="${C.tinta}" stroke-width="1"/>`).join('')}<circle r="2.600" fill="${C.ouro}"/></g>`;
  s += `<g transform="translate(306 92)"><circle r="9" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.300"/><ellipse rx="13" ry="3.400" fill="none" stroke="${C.tinta}" stroke-width="1.200"/></g>`;
  // La Bombonera e Caminito
  s += `<g transform="translate(628 668)"><rect x="-22" y="-16" width="44" height="32" rx="7" fill="#1B4F9C" stroke="${C.tinta}" stroke-width="1.400"/><rect x="-22" y="-4" width="44" height="8" fill="#F5C518"/><rect x="-12" y="-9" width="24" height="18" fill="${C.parque}" stroke="${C.rua}" stroke-width="1.200"/><rect x="-22" y="-16" width="44" height="32" rx="7" fill="none" stroke="${C.tinta}" stroke-width="1.400"/></g>`;
  ['#F2C12E', '#E0452F', '#1F7FC2', '#2FA36B', '#F08A24'].forEach((c, i) => { const x = 522 + i * 14, y = 726 - (i % 2) * 3; s += `<rect x="${x}" y="${y - 19}" width="13" height="19" fill="${c}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M${x - 1} ${y - 19}h15" stroke="${C.tinta}" stroke-width="2.200"/><rect x="${x + 4}" y="${y - 14}" width="5" height="5" fill="${C.rua}"/><rect x="${x + 4}" y="${y - 7}" width="5" height="7" fill="${C.tinta}" opacity=".7"/>`; });
  // balsa para o Uruguai, barcos
  s += `<path d="M676 296Q760 268 880 238" fill="none" stroke="${C.tinta}" stroke-width="1.500" stroke-dasharray="5 6"/><g transform="translate(772 266) rotate(-14)"><path d="M-22 0h44l-6 8h-32z" fill="${C.tinta}"/><rect x="-15" y="-9" width="30" height="9" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1"/><rect x="-8" y="-15" width="14" height="6" fill="#74ACDF" stroke="${C.tinta}" stroke-width="1"/></g>`;
  s += barco(786, 410, 1.100) + barco(800, 650, 1.100, C.ouro) + barco(716, 150, .900) + barco(806, 130, 1) + barco(770, 560, .900) + barco(820, 330, .850);
  for (const [x, y, g] of [[322, 300, 90], [388, 372, 0], [200, 442, 0], [322, 640, 90], [480, 520, 0], [150, 290, 90], [420, 220, 0], [560, 372, 0], [200, 680, 0], [90, 240, 90]]) s += taxi(x, y, g);
  s += `<g transform="translate(128 372)"><rect x="-10" y="-4.500" width="20" height="9" rx="2" fill="${C.verm}" stroke="${C.tinta}" stroke-width="1"/><rect x="-7" y="-4.500" width="14" height="3.500" fill="${C.rua}"/></g>`;
  // rótulos
  s += tx(812, 500, 'Río de la Plata', { g: 90, t: 18, c: '#4F8794', halo: C.mar }) + tx(366, 784, 'Riachuelo', { t: 13, c: '#4F8794', halo: C.mar, g: 5 }) + tx(792, 232, 'a Colonia · Uruguay', { t: 12, halo: C.mar, g: -14 });
  s += tx(78, 156, 'PALERMO', { caixa: 1, t: 17, op: .5 }) + tx(140, 250, 'RECOLETA', { caixa: 1, t: 16, op: .5 }) + tx(566, 584, 'SAN TELMO', { caixa: 1, t: 14, op: .5 }) + tx(600, 742, 'LA BOCA', { caixa: 1, t: 14, op: .5 }).replace('x="600"', 'x="612"') + tx(560, 814, 'AVELLANEDA', { caixa: 1, t: 15, op: .45 }) + tx(120, 540, 'ALMAGRO', { caixa: 1, t: 15, op: .45 });
  s += tx(228, 128, 'Bosques de Palermo', { t: 12.500, c: '#3F6B2E', halo: C.parque }) + tx(310, 196, 'Floralis Genérica', { t: 11.500 }) + tx(226, 234, 'Cementerio', { t: 11 }) + tx(244, 340, 'Teatro Colón', { t: 12, a: 'end' }).replace('x="244"', 'x="242"') + tx(282, 388, 'Obelisco', { t: 13, a: 'end', p: 700 }) + tx(170, 366, 'Av. Corrientes', { t: 11.500, c: C.tinta2 }).replace('x="170"', 'x="200"');
  s += tx(108, 462, 'Congreso', { t: 12 }) + tx(210, 436, 'Av. de Mayo', { t: 11, c: C.tinta2 }) + tx(286, 560, 'Av. 9 de Julio', { t: 11.500, g: -90, c: C.tinta2 }) + tx(611, 420, 'Casa Rosada', { t: 12 }) + tx(573, 468, 'Plaza de Mayo', { t: 11, c: '#3F6B2E' }) + tx(604, 302, 'Retiro', { t: 12 });
  s += tx(636, 354, 'Puerto Madero', { t: 12.500, a: 'end' }) + tx(632, 514, 'Puente de la Mujer', { t: 11.500, a: 'end' }) + tx(722, 420, 'Reserva Ecológica', { t: 11.500, g: 90, c: '#3F6B2E', halo: C.parque }).replace(/x="722" y="420"/, 'x="736" y="470"').replace('rotate(90 722 420)', 'rotate(90 736 470)') + tx(628, 702, 'La Bombonera', { t: 12 }) + tx(514, 722, 'Caminito', { t: 13, a: 'end', p: 700 });
  s += aviao(520, 40, 40, 'AEP') + rosinha(74, 736);
  return { nome: 'mapa-bue', w: W, h: H, esc: 2, q: 82, svg: svg(W, H, s, glifos) };
}

export function mapaCusco(glifos) {
  const r = rng(32), H = 700;
  const selva = '#C9DBA0', URU = [[890, 452], [790, 440], [700, 404], [610, 388], [540, 362], [470, 352], [400, 346], [330, 330], [272, 300], [232, 250], [206, 196], [198, 150], [186, 108], [158, 72], [118, 60], [84, 82], [70, 124], [58, 172], [24, 212], [-30, 232]];
  const APU = [[-30, 548], [60, 580], [150, 628], [250, 668], [330, 730]];
  let s = `<rect width="${W}" height="${H}" fill="${C.terra}"/><clipPath id="t"><rect width="${W}" height="${H}"/></clipPath>`;
  // relevo em manchas e a ceja de selva em volta de Machu Picchu
  for (const [x, y, w, h] of [[430, 90, 330, 150], [690, 190, 300, 120], [150, 430, 320, 150], [520, 560, 200, 110], [60, 660, 260, 90], [820, 640, 160, 120], [330, 200, 150, 80]]) s += `<path d="${suave([[x - w / 2, y], [x - w * .3, y - h * .42], [x + w * .1, y - h / 2], [x + w * .45, y - h * .2], [x + w / 2, y + h * .2], [x + w * .2, y + h / 2], [x - w * .25, y + h * .4]], true)}" fill="${C.terra2}" opacity=".5"/>`;
  s += `<path d="${suave([[-30, -30], [270, -30], [262, 60], [240, 150], [170, 214], [60, 244], [-30, 262]])}Z" fill="${selva}"/>` + arvores(r, 120, -6, -6, 250, 220, [C.parque2, '#6E9450', '#5C8744']);
  // vales verdes e rios
  s += `<path d="${suave(URU)}" fill="none" stroke="${C.parque}" stroke-width="36" stroke-linecap="round"/><path d="${suave(APU)}" fill="none" stroke="${C.parque}" stroke-width="22" stroke-linecap="round"/>`;
  for (let i = 0; i < 46; i++) { const k = 1 + (r() * 11 | 0), u = r(); const x = URU[k][0] + (URU[k + 1][0] - URU[k][0]) * u, y = URU[k][1] + (URU[k + 1][1] - URU[k][1]) * u + (r() < .5 ? -1 : 1) * (9 + r() * 6); s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2.600 + r() * 2)}" fill="${r() < .5 ? C.parque2 : '#6E9450'}"/>`; }
  s += rioD(URU) + rioD(APU, 5.500);
  // serras e nevados
  s += serra(r, [[270, 50], [336, 86]], 26, 1) + serra(r, [[600, 232], [690, 268], [800, 300]], 30, 1.050) + serra(r, [[548, 56], [650, 92], [742, 64]], 32, 1.100) + serra(r, [[34, 356], [110, 388], [200, 404]], 30, 1.050) + serra(r, [[84, 476], [180, 506], [270, 560]], 34, 1) + serra(r, [[36, 656], [130, 688]], 32, 1) + serra(r, [[800, 372], [850, 392]], 30, .9) + serra(r, [[430, 630], [520, 664]], 34, .95) + serra(r, [[600, 150], [700, 170], [800, 190]], 36, .9);
  s += pico(296, 152, 1.700, true) + pico(120, 412, 2, true) + pico(556, 252, 1.600, true) + pico(830, 250, 1.500, true);
  s += `<ellipse cx="184" cy="446" rx="13" ry="7" fill="#62C4C0" stroke="${C.tinta}" stroke-width="1.200"/>`;
  // trem para Aguas Calientes e o Caminho Inca
  const trilho = suave([[652, 552], [612, 516], [590, 470], [560, 428], [512, 396], [450, 372], [396, 362], [336, 348], [282, 318], [244, 268], [218, 208], [206, 160]]);
  s += `<path d="${trilho}" fill="none" stroke="${C.terra}" stroke-width="6"/><path d="${trilho}" fill="none" stroke="${C.tinta}" stroke-width="1.800"/><path d="${trilho}" fill="none" stroke="${C.tinta}" stroke-width="6.500" stroke-dasharray="1.600 6.400"/>`;
  s += `<g transform="translate(309 334) rotate(29)"><rect x="-22" y="-5" width="20" height="10" rx="2" fill="#1E4E8C" stroke="${C.tinta}" stroke-width="1"/><rect x="1" y="-5" width="20" height="10" rx="2" fill="#1E4E8C" stroke="${C.tinta}" stroke-width="1"/><path d="M-20-1.500h16M3-1.500h16" stroke="${C.ouro}" stroke-width="2"/></g>`;
  s += `<path d="${suave([[236, 258], [204, 292], [152, 296], [110, 262], [98, 214], [108, 170], [122, 142]])}" fill="none" stroke="${C.verm}" stroke-width="2.400" stroke-dasharray="2 6" stroke-linecap="round"/>`;
  // Cusco: malha da cidade, Plaza de Armas, catedral, Qorikancha, Sacsayhuamán
  const cz = suave([[600, 540], [650, 520], [720, 524], [770, 556], [776, 610], [730, 648], [660, 650], [606, 620], [590, 580]], true);
  s += `<path d="${cz}" fill="${C.terra2}"/><clipPath id="cz"><path d="${cz}"/></clipPath><g clip-path="url(#cz)">${grade(540, 840, 470, 700, 15, 15, 18, 684, 586)}</g><path d="${cz}" fill="none" stroke="${C.tinta}" stroke-width="1.500"/>`;
  s += `<rect x="662" y="568" width="24" height="20" fill="${C.parque}" stroke="${C.parque2}" stroke-width="1.200" transform="rotate(18 674 578)"/><circle cx="674" cy="578" r="2.600" fill="${C.mar}" stroke="${C.tinta}" stroke-width=".800"/>`;
  s += `<g transform="translate(706 566)"><rect x="-14" y="-10" width="28" height="12" fill="${C.tij}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-14-10v-9h7v9zM7-10v-9h7v9z" fill="${C.tij}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-4-10a4 5 0 0 1 8 0z" fill="${C.terra2}" stroke="${C.tinta}" stroke-width="1"/><path d="M-10.500-19v-5M10.500-19v-5" stroke="${C.tinta}" stroke-width="1.200"/></g>`;
  s += `<g transform="translate(730 626)"><path d="M-14 2q2-12 16-12h12v12z" fill="#6B6250" stroke="${C.tinta}" stroke-width="1.200"/><rect x="0" y="-20" width="14" height="12" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M0-20l7-7 7 7z" fill="${C.tij}" stroke="${C.tinta}" stroke-width="1.200"/></g>`;
  for (let k = 0; k < 3; k++) s += `<path d="M${610 + k * 4} ${498 + k * 8}${Array.from({ length: 7 }, (_, i) => `l8 ${i % 2 ? 5 : -5}`).join('')}" fill="none" stroke="#7C725F" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/>`;
  // Machu Picchu em medalhão
  s += `<circle cx="130" cy="113" r="30" fill="${C.tinta}" opacity=".16"/><circle cx="128" cy="110" r="30" fill="${C.rua}" stroke="${C.verm}" stroke-width="3"/><g transform="translate(128 124)"><path d="M-23 0q7-5 10-13 3-6 7-3 3 2 5-1 3-21 10-24 6 3 9 24 3 9 5 17z" fill="#4F7D3C" stroke="${C.tinta}" stroke-width="1.200" stroke-linejoin="round"/><path d="M-21 3h26M-17 8h28M-12 13h28" stroke="#B9AB8C" stroke-width="3.400"/><path d="M-21 5h26M-17 10h28M-12 15h28" stroke="${C.tinta}" stroke-width=".800"/><path d="M7-2h5v-4l2.500-3 2.500 3v4" fill="${C.terra2}" stroke="${C.tinta}" stroke-width=".900"/></g>`;
  // sítios do Vale Sagrado
  s += `<circle cx="206" cy="158" r="4.500" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.600"/><circle cx="262" cy="296" r="4.500" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.600"/><circle cx="470" cy="352" r="4" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.600"/><circle cx="612" cy="516" r="3.600" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.400"/>`;
  const andenes = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})" fill="#D9CDB2" stroke="${C.tinta}" stroke-width="1.100" stroke-linejoin="round"><path d="M-17 0h34l-4-6h-26zM-12-6h24l-3-6h-18zM-7-12h14l-2.500-6h-9z"/></g>`;
  s += andenes(244, 330) + andenes(744, 386, .95) + andenes(70, 524, .9);
  s += `<g transform="translate(716 462)">${[[22, '#D9CDB2'], [16, C.parque], [10, '#D9CDB2'], [4.500, C.parque2]].map(([a, c]) => `<ellipse rx="${a}" ry="${f(a * .62)}" fill="${c}" stroke="#8A6E4B" stroke-width="1.200"/>`).join('')}</g>`;
  // Vinicunca, a montanha de sete cores
  s += `<g transform="translate(812 652)">${['#C8553D', '#E3A92F', '#6FA39A', '#EBCFA5', '#B4533A'].map((c, i) => `<path d="M${-28 + i * 5.500} 0L0 ${-32 + i * 6.400}L${28 - i * 5.500} 0z" fill="${c}"/>`).join('')}<path d="M-28 0L0-32 28 0z" fill="none" stroke="${C.tinta}" stroke-width="1.300" stroke-linejoin="round"/></g>`;
  // lhamas e condor
  const LC = { la: '#FBF4E4', la2: '#E9DCC2', la3: '#CDBB99', casco: '#4A4038', breu: C.tinta };
  s += lhama(330, 616, .12, LC, 1) + lhama(776, 340, .11, LC, -1) + lhama(48, 322, .1, LC, 1) + lhama(470, 250, .1, LC, -1) + condor(720, 140, .42, C.tinta);
  // rótulos
  s += tx(168, 106, 'Machu Picchu', { t: 16, a: 'start', p: 700, c: C.verm, halo: selva }) + tx(168, 122, '2 430 m', { t: 11, a: 'start', c: C.tinta2, halo: selva }) + tx(218, 166, 'Aguas Calientes', { t: 11.500, a: 'start' }) + tx(150, 320, 'Camino Inca', { t: 12.500, c: C.verm }) + tx(244, 350, 'Ollantaytambo', { t: 12.500 }) + tx(482, 340, 'Urubamba', { t: 12, a: 'start' });
  s += tx(120, 432, 'Salkantay · 6 271 m', { t: 11.500 }) + tx(556, 272, 'Nev. Chicón', { t: 11.500 }) + tx(204, 466, 'Laguna Humantay', { t: 11, a: 'start' }).replace('x="204"', 'x="200"') + tx(70, 544, 'Choquequirao', { t: 11.500 }) + tx(744, 366, 'Pisac', { t: 12.500 }) + tx(716, 492, 'Moray', { t: 12 }) + tx(640, 490, 'Sacsayhuamán', { t: 12 });
  s += tx(656, 604, 'Plaza de Armas', { t: 11, halo: C.terra2 }) + tx(736, 568, 'Catedral', { t: 10.500, a: 'start', halo: C.terra2 }).replace('x="736"', 'x="724"') + tx(722, 642, 'Qorikancha', { t: 10.500, halo: C.terra2 }) + tx(812, 670, 'Vinicunca', { t: 12 }) + tx(600, 530, 'Poroy', { t: 10.500, a: 'end' });
  s += tx(690, 682, 'CUSCO · 3 399 m', { caixa: 1, t: 17 }) + tx(604, 344, 'VALLE SAGRADO', { caixa: 1, t: 15, op: .5, g: 13 }) + tx(92, 30, 'SELVA', { caixa: 1, t: 14, op: .5, halo: selva }) + tx(660, 124, 'CORDILLERA URUBAMBA', { caixa: 1, t: 13, op: .45 });
  s += tx(796, 470, 'Río Urubamba', { t: 13, c: '#4F8794', g: 6 }) + tx(182, 660, 'Río Apurímac', { t: 12.500, c: '#4F8794', g: 24 });
  s += aviao(808, 566, 60, 'CUZ') + rosinha(790, 70);
  return { nome: 'mapa-cusco', w: W, h: H, esc: 2, q: 82, svg: svg(W, H, s, glifos) };
}

export function mapaMex(glifos) {
  const r = rng(34), H = 550;
  const REF = 'M40 172Q150 180 250 224Q330 220 420 186T590 140T790 108L890 100', INS = 'M374-20Q372 200 358 400T344 570';
  let s = `<rect width="${W}" height="${H}" fill="${C.terra}"/><clipPath id="t"><rect width="${W}" height="${H}"/></clipPath>`;
  s += `<g clip-path="url(#t)">` + grade(-200, 1060, -260, 800, 24, 24, 8, 430, 275);
  // Bosque de Chapultepec com os lagos
  s += `<path d="${suave([[26, 204], [100, 184], [196, 196], [250, 232], [246, 292], [188, 330], [96, 338], [30, 302]], true)}" fill="${C.parque}" stroke="${C.parque2}" stroke-width="1.400"/>` + arvores(r, 80, 34, 196, 206, 132) + `<ellipse cx="98" cy="248" rx="24" ry="12" fill="${C.mar}" stroke="${C.mar3}" stroke-width="1.200"/><ellipse cx="140" cy="290" rx="16" ry="9" fill="${C.mar}" stroke="${C.mar3}" stroke-width="1.200"/>`;
  // Alameda, Parque México, chinampas de Xochimilco
  s += `<rect x="606" y="152" width="58" height="30" fill="${C.parque}" stroke="${C.parque2}" stroke-width="1.300"/><path d="M606 152l58 30M606 182l58-30" stroke="${C.rua}" stroke-width="1.600"/>` + arvores(r, 16, 610, 155, 50, 24);
  s += `<ellipse cx="292" cy="404" rx="20" ry="13" fill="${C.parque}" stroke="${C.parque2}" stroke-width="1.300"/>` + arvores(r, 9, 278, 396, 28, 16) + `<rect x="246" y="424" width="22" height="16" fill="${C.parque}"/>`;
  s += `<path d="${suave([[548, 448], [620, 424], [700, 440], [776, 430], [800, 500], [760, 548], [640, 546], [566, 520]], true)}" fill="${C.parque}" opacity=".85"/>` + arvores(r, 40, 560, 436, 220, 100);
  s += avenida(REF, 7) + avenida(INS, 5, false) + avenida('M-20 380Q200 360 358 400T880 420', 4, false) + avenida('M664 167H760', 4, false);
  s += `</g>`;
  // canais de Xochimilco e trajineras
  for (const c of [[[556, 474], [620, 454], [690, 472], [766, 452]], [[588, 532], [640, 498], [690, 472]], [[690, 472], [722, 518], [784, 536]], [[620, 454], [632, 426]]]) s += `<path d="${suave(c)}" fill="none" stroke="${C.tinta}" stroke-width="9.500" stroke-linecap="round"/>`;
  for (const c of [[[556, 474], [620, 454], [690, 472], [766, 452]], [[588, 532], [640, 498], [690, 472]], [[690, 472], [722, 518], [784, 536]], [[620, 454], [632, 426]]]) s += `<path d="${suave(c)}" fill="none" stroke="${C.mar}" stroke-width="7" stroke-linecap="round"/>`;
  const traj = (x, y, g, c) => `<g transform="translate(${x} ${y}) rotate(${g})"><rect x="-9" y="-2.500" width="18" height="5" rx="1.500" fill="${c}" stroke="${C.tinta}" stroke-width=".900"/><path d="M-6-2.500a6 5 0 0 1 12 0" fill="#F7C331" stroke="${C.tinta}" stroke-width=".900"/></g>`;
  s += traj(640, 460, 14, '#E9408A') + traj(712, 466, -12, '#35B6B4') + traj(660, 486, -34, '#E63946') + traj(742, 524, 20, '#7CC043');
  // glorietas da Reforma e o Ángel
  s += `<circle cx="420" cy="186" r="6" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.200"/><circle cx="252" cy="224" r="6" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.200"/>`;
  s += `<circle cx="330" cy="212" r="11" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.300"/><g transform="translate(330 216)"><path d="M-2 0v-30h4v30zM-5 0h10v-3h-10z" fill="#fff" stroke="${C.tinta}" stroke-width="1.100" stroke-linejoin="round"/><path d="M0-32q-9-1-11-11 5 4 9 4 0-3 2-4 2 1 2 4 4 0 9-4-2 10-11 11z" fill="${C.ouro}" stroke="${C.tinta}" stroke-width="1"/><circle cy="-41" r="2.400" fill="${C.ouro}" stroke="${C.tinta}" stroke-width=".900"/></g>`;
  // miniaturas
  s += `<g transform="translate(196 252)"><ellipse cy="4" rx="26" ry="11" fill="${C.terra2}" stroke="#B89B6A" stroke-width="1.300"/><rect x="-13" y="-9" width="26" height="11" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.200"/><rect x="-3.500" y="-19" width="7" height="10" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M0-19v-8h7l-2 2.500 2 2.500h-7" fill="${C.verm}" stroke="${C.tinta}" stroke-width=".800"/></g>`;
  s += `<g transform="translate(140 166)"><rect x="-16" y="-8" width="32" height="16" fill="${C.rua}" stroke="${C.tinta}" stroke-width="1.200"/><circle r="5" fill="${C.ouro}" stroke="${C.tinta}" stroke-width="1"/></g>`;
  s += `<g transform="translate(548 112)"><path d="M-12 0v-17h24v17h-6v-9a6 6 0 0 0-12 0v9z" fill="${C.terra2}" stroke="${C.tinta}" stroke-width="1.200" stroke-linejoin="round"/><path d="M-9-17a9 9 0 0 1 18 0z" fill="${C.tij}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M0-26v-5" stroke="${C.tinta}" stroke-width="1.300"/></g>`;
  s += `<g transform="translate(686 170)"><rect x="-17" y="-8" width="34" height="13" fill="#fff" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-8-8a8 11 0 0 1 16 0z" fill="#F08A24" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-15-8a3.500 4.500 0 0 1 7 0zM8-8a3.500 4.500 0 0 1 7 0z" fill="#F7C331" stroke="${C.tinta}" stroke-width="1"/><path d="M-3 5v-6a3 3 0 0 1 6 0v6z" fill="${C.tinta}"/></g>`;
  s += `<g transform="translate(726 218)"><path d="M-4.500 0v-28h9v28zM-3-28v-8h6v8z" fill="${C.tinta}"/><path d="M0-36v-9" stroke="${C.tinta}" stroke-width="1.500"/><path d="M-1.500-4v-22M1.500-4v-22" stroke="${C.mar2}" stroke-width="1"/></g>`;
  s += `<rect x="760" y="182" width="34" height="34" fill="${C.terra2}" stroke="${C.tinta}" stroke-width="1.200"/><path d="M777 204v-14" stroke="${C.tinta}" stroke-width="1.300"/><path d="M777 190h9v6h-9z" fill="#2E8B57"/><path d="M780 190h3v6h-3z" fill="#fff"/><path d="M783 190h3v6h-3z" fill="${C.verm}"/>`;
  s += `<g transform="translate(777 176)"><rect x="-15" y="-9" width="30" height="11" fill="#C9B091" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-15-9v-9h6v9zM9-9v-9h6v9z" fill="#C9B091" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-4-9a4 5 0 0 1 8 0z" fill="${C.tij}" stroke="${C.tinta}" stroke-width="1"/></g><rect x="800" y="182" width="12" height="34" fill="${C.tij}" stroke="${C.tinta}" stroke-width="1.200"/>`;
  s += `<g transform="translate(650 36)"><path d="M-16 2q2-15 16-22 14 7 16 22z" fill="#5FA8A0" stroke="${C.tinta}" stroke-width="1.200" stroke-linejoin="round"/><path d="M0-20v-9M-3-26h6" stroke="${C.tinta}" stroke-width="1.400"/><path d="M-7 2q1-9 7-14 6 5 7 14" fill="none" stroke="${C.rua}" stroke-width="1.200"/></g>`;
  s += `<g transform="translate(790 46)" fill="#E9A45F" stroke="${C.tinta}" stroke-width="1.100" stroke-linejoin="round"><path d="M-22 0h44l-5-6h-34zM-17-6h34l-5-6h-24zM-12-12h24l-4-6h-16zM-8-18h16l-3-5h-10z"/><path d="M-2.500 0l1.500-23h2l1.500 23z" fill="${C.rua}"/></g><path d="M826 34l16-14M842 20l-8 1M842 20l-1 8" fill="none" stroke="${C.tinta}" stroke-width="1.600" stroke-linecap="round"/>`;
  s += `<g transform="translate(286 484)"><rect x="-14" y="-13" width="28" height="14" fill="#2F6DB5" stroke="${C.tinta}" stroke-width="1.200"/><path d="M-14-13h28" stroke="${C.verm}" stroke-width="2.600"/><rect x="-2.500" y="-8" width="5" height="9" fill="#2E8B57"/><rect x="-10" y="-8" width="4" height="5" fill="${C.rua}"/><rect x="6" y="-8" width="4" height="5" fill="${C.rua}"/></g>`;
  s += `<g transform="translate(176 496)"><rect x="-9" y="-24" width="18" height="24" fill="#C9B091" stroke="${C.tinta}" stroke-width="1.200"/>${Array.from({ length: 15 }, (_, i) => `<rect x="${-7.500 + (i % 3) * 5}" y="${-22.500 + Math.floor(i / 3) * 4.400}" width="4" height="3.400" fill="${['#B4533A', '#2F6DB5', '#E3A92F', '#2E8B57', '#7A3FA0'][(i * 7) % 5]}"/>`).join('')}</g>`;
  s += `<g transform="translate(470 508)"><ellipse rx="21" ry="15" fill="#8C8F98" stroke="${C.tinta}" stroke-width="1.300"/><ellipse rx="12" ry="8" fill="${C.parque}" stroke="${C.rua}" stroke-width="1.200"/></g>`;
  s += `<g transform="translate(814 408)"><path d="M-28 0L-5-30h10L28 0z" fill="#A08060" stroke="${C.tinta}" stroke-width="1.200" stroke-linejoin="round"/><path d="M-11-22l6-8h10l6 8-5-2-3 4-4-4-4 4z" fill="#fff" stroke="${C.tinta}" stroke-width=".900" stroke-linejoin="round"/><path d="M0-32q-6-8 2-12 0-8 10-8 8 2 6 10 6 4-2 8-8 2-10-2z" fill="#fff" stroke="${C.tinta2}" stroke-width="1"/></g>`;
  // táxis rosa e metrobús
  const rosa = (x, y, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g})"><rect x="-7" y="-3.500" width="14" height="7" rx="2" fill="#E9408A" stroke="${C.tinta}" stroke-width="1"/><rect x="-2.500" y="-3.500" width="5" height="7" fill="#fff"/></g>`;
  for (const [x, y, g] of [[300, 216, -8], [470, 172, -16], [590, 300, 8], [120, 420, 8], [640, 330, 8], [220, 100, -82], [500, 60, 8], [420, 330, 8], [760, 300, -82]]) s += rosa(x, y, g);
  s += `<g transform="translate(364 300) rotate(-86)"><rect x="-12" y="-4.500" width="24" height="9" rx="2" fill="${C.verm}" stroke="${C.tinta}" stroke-width="1"/><rect x="-9" y="-4.500" width="18" height="3.500" fill="${C.rua}"/></g>`;
  // rótulos
  s += tx(120, 324, 'Bosque de Chapultepec', { t: 12.500, c: '#3F6B2E', halo: C.parque }) + tx(196, 280, 'Castillo', { t: 11.500, halo: C.parque }) + tx(140, 150, 'Museo de Antropología', { t: 11.500 }) + tx(330, 242, 'El Ángel', { t: 13, p: 700 }) + tx(468, 200, 'Paseo de la Reforma', { t: 11.500, c: C.tinta2, g: -15 }) + tx(352, 100, 'Av. Insurgentes', { t: 11.500, c: C.tinta2, g: -89 });
  s += tx(560, 86, 'Mon. a la Revolución', { t: 11.500 }) + tx(635, 171, 'Alameda', { t: 10.500, c: '#3F6B2E', halo: C.parque }) + tx(676, 192, 'Bellas Artes', { t: 12 }) + tx(777, 234, 'Zócalo', { t: 12.500, p: 700 }) + tx(650, 58, 'Basílica de Guadalupe', { t: 11.500 }) + tx(790, 66, 'Teotihuacán · 50 km', { t: 11.500 });
  s += tx(286, 504, 'Casa Azul · Coyoacán', { t: 11.500 }) + tx(176, 512, 'UNAM', { caixa: 1, t: 12 }) + tx(470, 540, 'Estadio Azteca', { t: 11.500 }) + tx(672, 542, 'Xochimilco', { t: 13, c: '#3F6B2E', halo: C.parque }) + tx(808, 426, 'Popocatépetl', { t: 11.500 }) + tx(292, 432, 'Parque México', { t: 10.500, c: '#3F6B2E' });
  s += tx(96, 116, 'POLANCO', { caixa: 1, t: 16, op: .5 }) + tx(224, 370, 'ROMA · CONDESA', { caixa: 1, t: 14, op: .5 }) + tx(716, 268, 'CENTRO HISTÓRICO', { caixa: 1, t: 15, op: .5 }) + tx(620, 400, 'IZTAPALAPA', { caixa: 1, t: 14, op: .4 });
  s += aviao(800, 322, 90, 'MEX') + rosinha(70, 462);
  return { nome: 'mapa-mex', w: W, h: H, esc: 2, q: 82, svg: svg(W, H, s, glifos) };
}
