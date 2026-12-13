// Boneco do Líbero em traço de HQ (SVG) e efeitos por expressão. Usado por quadrinho.mjs e tirinhas.mjs.
export const T = '#141414';
export const COR = { PELE: '#C68A60', PELE2: '#A86F48', CABELO: '#211C19', FIO: '#3A332E', BLAZER: '#8D9097', BLAZER2: '#6E7178', CAMISA: '#1D1D22',
  IRIS: '#5A3A22', BOCHECHA: '#E2735E', RAIVA: '#E2463A', VEIA: '#D7263D', GOTA: '#8FC7F0', NUVEM: '#B9C2CF', CHUVA: '#5F9BD6',
  VAPOR: '#F1F1F1', AMARELO: '#FFD23F' };
export const PB = { PELE: '#FFFFFF', PELE2: '#E4E4E4', CABELO: '#111111', FIO: '#555555', BLAZER: '#BDBDBD', BLAZER2: '#8C8C8C', CAMISA: '#151515',
  IRIS: '#151515', BOCHECHA: '#9A9A9A', RAIVA: '#555555', VEIA: '#151515', GOTA: '#FFFFFF', NUVEM: '#9C9C9C', CHUVA: '#151515',
  VAPOR: '#FFFFFF', AMARELO: '#FFFFFF' };

export const tr = `stroke="${T}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
export const L = (d, w = 13) => `<path d="${d}" fill="none" ${tr} stroke-width="${w}"/>`;

// Boneco da cintura para cima, viewBox 0 0 400 560.
let _id = 0;
// o: { inteiro (corpo inteiro, com pernas), sombra (sombreado de webcomic), k (multiplica a grossura do traço) }
export function boneco(expr, P, o = {}) {
  const id = 'b' + (++_id);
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
  const pernas = o.inteiro ? `<path d="M112,540 L192,540 L188,762 L120,762 Z" fill="#2A2B31" ${tr}/><path d="M208,540 L288,540 L280,762 L212,762 Z" fill="#2A2B31" ${tr}/>
    <path d="M96,786 Q96,756 150,756 Q196,756 196,786 Z" fill="#111" ${tr} stroke-width="6"/><path d="M204,786 Q204,756 250,756 Q304,756 304,786 Z" fill="#111" ${tr} stroke-width="6"/>` : '';
  const maos = o.inteiro ? `<circle cx="74" cy="574" r="24" fill="${P.PELE}" ${tr} stroke-width="6"/>${expr === 'triste' ? `<circle cx="326" cy="574" r="24" fill="${P.PELE}" ${tr} stroke-width="6"/>` : ''}` : '';
  const S = o.sombra;
  const somRosto = S ? `<clipPath id="${id}r"><ellipse cx="200" cy="205" rx="124" ry="136"/></clipPath>
    <ellipse cx="184" cy="196" rx="122" ry="136" fill="${P.PELE}" clip-path="url(#${id}r)"/>` : '';
  const somCorpo = S ? `<clipPath id="${id}c"><path d="M60,560 L62,430 Q70,368 140,352 L260,352 Q330,368 338,430 L340,560 Z"/></clipPath>
    <path d="M262,352 Q330,368 338,430 L340,560 L272,560 Q290,450 262,352 Z" fill="#000" opacity=".16" clip-path="url(#${id}c)"/>` : '';
  const brilhoCabelo = S ? `<path d="M118,104 Q170,78 232,82" fill="none" stroke="#5A4E46" stroke-width="7" stroke-linecap="round"/>` : '';
  let svg = `<g transform="rotate(${inclina} 200 330)">${pernas}
    <path d="M60,560 L62,430 Q70,368 140,352 L260,352 Q330,368 338,430 L340,560 Z" fill="${P.BLAZER}" ${tr}/>
    <path d="M168,350 L232,350 L218,560 L182,560 Z" fill="${P.CAMISA}" ${tr}/>
    <path d="M160,350 L200,480 L176,486 L130,372 Z" fill="${P.BLAZER2}" ${tr} stroke-width="6"/>
    <path d="M240,350 L200,480 L224,486 L270,372 Z" fill="${P.BLAZER2}" ${tr} stroke-width="6"/>
    ${braco}
    ${somCorpo}${maos}
    <rect x="174" y="300" width="52" height="64" fill="${P.PELE2}" ${tr} stroke-width="6"/>
    <ellipse cx="76" cy="222" rx="20" ry="30" fill="${P.PELE}" ${tr}/><ellipse cx="324" cy="222" rx="20" ry="30" fill="${P.PELE}" ${tr}/>
    <ellipse cx="200" cy="205" rx="124" ry="136" fill="${S ? P.PELE2 : P.PELE}" ${tr}/>${somRosto}${S ? `<ellipse cx="200" cy="205" rx="124" ry="136" fill="none" ${tr}/>` : ''}
    <path d="M78,178 Q76,70 200,62 Q324,70 322,178 Q306,118 200,112 Q94,118 78,178 Z" fill="${P.CABELO}" ${tr}/>${brilhoCabelo}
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
  if (o.k) svg = svg.replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${(w * o.k).toFixed(1)}"`);
  return svg;
}

// Efeitos por cima do boneco (coordenadas do boneco deslocadas em +50, -100).
export function efeitos(expr, P, esp = false) {
  const interrog = (x, y, s, r = 0) => `<g transform="translate(${x + s * 0.2} ${y}) rotate(${r})${esp ? ' scale(-1 1)' : ''}"><text x="0" y="0" text-anchor="middle" font-family="Bangers" font-size="${s}" fill="${P.AMARELO}" stroke="${T}" stroke-width="5" paint-order="stroke">?</text></g>`;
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

