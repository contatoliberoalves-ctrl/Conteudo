// 7 variações do símbolo da Eduarda Caraciolo (monograma EC). Cada uma recebe (cor, acento) e devolve um <svg> 64×64.
// Usa as fontes da página: Inter Tight (Estrela e Moderno); Cormorant Garamond e Gilda Display ficam só para os símbolos antigos.
const CORM = "Cormorant Garamond, Georgia, serif", GILDA = "Gilda Display, Georgia, serif", SORA = "Inter Tight, sans-serif", TIGHT = "Inter Tight, sans-serif";
// asterisco gordo (4 barras arredondadas) e cor de contraste para texto sobre a cor principal
const AST = (cx, cy, r, w, f) => [0, 45, 90, 135].map(g => `<rect x="${cx - w / 2}" y="${cy - r}" width="${w}" height="${2 * r}" rx="${w / 2}" fill="${f}" transform="rotate(${g} ${cx} ${cy})"/>`).join('');
const ESCURO = c => (c === '#fff' || c === '#FFFFFF' || c === 'white') ? 'var(--wine, #6B1236)' : c;
const CONTRA = c => (c === '#fff' || c === '#FFFFFF' || c === 'white') ? 'var(--wine, #6B1236)' : '#fff';
const SIMBOLOS = [
  // ---- identidade v8 (rosa chiclete e vinho-amora): 10 variações ----
  { nome: 'ec + asterisco', desc: 'ec minúsculo bem pesado, com o asterisco rosa no lugar do ponto', svg: (c, a) => `
    <text x="28" y="47" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="34" letter-spacing="-2.6" fill="${c}">ec</text>${AST(51, 20, 9, 3.6, a)}` },
  { nome: 'Seleção', desc: 'EC dentro da moldura de seleção com alças nos cantos', svg: (c, a) => `
    <rect x="7" y="7" width="50" height="50" fill="none" stroke="${c}" stroke-width="1.6"/>
    ${[[4, 4], [54, 4], [4, 54], [54, 54]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="6" fill="${c}"/>`).join('')}
    <text x="32" y="40.5" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="22" letter-spacing="-1.4" fill="${c}">E<tspan fill="${a}">C</tspan></text>` },
  { nome: 'Estrela vazada', desc: 'Contorno do selo-estrela, ec dentro com o c rosa', svg: (c, a) => `
    <path d="M32.00 1.00L36.97 6.99L43.86 3.36L46.17 10.80L53.92 10.08L53.20 17.83L60.64 20.14L57.01 27.03L63.00 32.00L57.01 36.97L60.64 43.86L53.20 46.17L53.92 53.92L46.17 53.20L43.86 60.64L36.97 57.01L32.00 63.00L27.03 57.01L20.14 60.64L17.83 53.20L10.08 53.92L10.80 46.17L3.36 43.86L6.99 36.97L1.00 32.00L6.99 27.03L3.36 20.14L10.80 17.83L10.08 10.08L17.83 10.80L20.14 3.36L27.03 6.99Z" fill="none" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>
    <text x="32" y="39.5" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="21" letter-spacing="-1.5" fill="${c}">e<tspan fill="${a}">c</tspan></text>` },
  { nome: 'Asterisco', desc: 'O asterisco gordo inteiro, com EC num círculo no miolo', svg: (c, a) => `
    ${AST(32, 32, 30, 13, a)}<circle cx="32" cy="32" r="14.5" fill="${c}"/>
    <text x="32" y="37" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="13.5" letter-spacing="-.9" fill="${CONTRA(c)}">EC</text>` },
  { nome: 'Bloco', desc: 'Quadrado vinho com sombra sólida rosa, como os cards dos posts', svg: (c, a) => `
    <rect x="11" y="11" width="49" height="49" rx="11" fill="${a}"/><rect x="4" y="4" width="49" height="49" rx="11" fill="${c}"/>
    <text x="28.5" y="38" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="23" letter-spacing="-1.8" fill="${CONTRA(c)}">ec</text>` },
  { nome: 'Nuvem', desc: 'A nuvem rosa das artes, com ec por cima', svg: (c, a) => `
    ${[0, 45, 90, 135, 180, 225, 270, 315].map(g => { const r = g * Math.PI / 180; return `<circle cx="${(32 + 17 * Math.cos(r)).toFixed(2)}" cy="${(32 + 17 * Math.sin(r)).toFixed(2)}" r="12.5" fill="${a}"/>`; }).join('')}<circle cx="32" cy="32" r="19" fill="${a}"/>
    <text x="32" y="40" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="23" letter-spacing="-1.8" fill="${ESCURO(c)}">ec</text>` },
  { nome: 'Balão', desc: 'Balão de mensagem vinho, com os três pontinhos rosa', svg: (c, a) => `
    <path d="M14 6h36a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H26l-12 9v-9h0a10 10 0 0 1-10-10V16A10 10 0 0 1 14 6Z" fill="${c}"/>
    <text x="32" y="35" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="21" letter-spacing="-1.6" fill="${CONTRA(c)}">ec</text>
    ${[25, 32, 39].map(x => `<circle cx="${x}" cy="43" r="1.9" fill="${a}"/>`).join('')}` },
  { nome: 'Pasta', desc: 'Pasta vinho com uma folha rosa saindo, como nas artes', svg: (c, a) => `
    <rect x="13" y="7" width="38" height="30" rx="3" fill="${a}" transform="rotate(-6 32 22)"/>
    <path d="M4 20a5 5 0 0 1 5-5h14l5 5h27a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" fill="${c}"/>
    <text x="32" y="47" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="20" letter-spacing="-1.4" fill="${CONTRA(c)}">EC</text>` },
  { nome: 'Carimbo', desc: 'Nome e Direito Civil na volta, asterisco rosa no centro', svg: (c, a, id = 'k' + Math.random().toString(36).slice(2, 7)) => `
    <defs><path id="${id}" d="M32 32m-24 0a24 24 0 1 1 48 0a24 24 0 1 1-48 0"/></defs>
    <circle cx="32" cy="32" r="31" fill="none" stroke="${c}" stroke-width="1.4"/>
    <text font-family="${TIGHT}" font-weight="800" font-size="6.6" fill="${c}"><textPath href="#${id}" textLength="148" lengthAdjust="spacing">EDUARDA CARACIOLO • DIREITO CIVIL • </textPath></text>
    ${AST(32, 32, 12, 5, a)}` },
  { nome: 'Duda', desc: 'prof. Duda, como as alunas chamam, em pílula rosa', svg: (c, a) => `
    <rect x="2" y="19" width="60" height="27" rx="13.5" fill="${a}"/>
    <text x="32" y="16" text-anchor="middle" font-family="${TIGHT}" font-weight="700" font-size="8" letter-spacing=".4" fill="${c}">PROF.</text>
    <text x="32" y="39.5" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="20" letter-spacing="-1.4" fill="${ESCURO(c)}">duda</text>${AST(55, 13, 5, 2.2, c)}` },
  { nome: 'Selo duplo', desc: 'E reto e C itálico entrelaçados, dois aros finos', svg: (c, a) => `
    <circle cx="32" cy="32" r="30.6" fill="none" stroke="${c}" stroke-width="1.1"/>
    <circle cx="32" cy="32" r="27.4" fill="none" stroke="${a}" stroke-width=".6"/>
    <text x="31.5" y="43.5" text-anchor="end" font-family="${CORM}" font-weight="500" font-size="33" fill="${c}">E</text>
    <text x="27.5" y="43.5" font-family="${CORM}" font-style="italic" font-weight="400" font-size="33" fill="${a}">C</text>` },
  { nome: 'C que abraça', desc: 'C itálico grande envolvendo um E pequeno', svg: (c, a) => `
    <text x="33" y="52" text-anchor="middle" font-family="${CORM}" font-style="italic" font-weight="400" font-size="62" fill="${a}">C</text>
    <text x="35.5" y="40.5" text-anchor="middle" font-family="${GILDA}" font-size="21" fill="${c}">E</text>
    <circle cx="47.5" cy="45.5" r="1.6" fill="${c}"/>` },
  { nome: 'Arco', desc: 'O arco das capas dela, com EC dentro', svg: (c, a) => `
    <path d="M12 60V28a20 20 0 0 1 40 0v32" fill="none" stroke="${c}" stroke-width="1.3"/>
    <path d="M16 60V28.6a16 16 0 0 1 32 0V60" fill="none" stroke="${a}" stroke-width=".6"/>
    <line x1="8" y1="60.4" x2="56" y2="60.4" stroke="${c}" stroke-width="1.3"/>
    <text x="32" y="45" text-anchor="middle" font-family="${GILDA}" font-size="19" letter-spacing="-.5" fill="${c}">E<tspan font-family="${CORM}" font-style="italic" font-size="21" fill="${a}">C</tspan></text>` },
  { nome: 'Selo com nome', desc: 'Nome e área escritos na volta', svg: (c, a, id = 'r' + Math.random().toString(36).slice(2, 7)) => `
    <defs><path id="${id}" d="M32 9.5a22.5 22.5 0 1 1 0 45a22.5 22.5 0 1 1 0 -45"/></defs>
    <circle cx="32" cy="32" r="31" fill="none" stroke="${c}" stroke-width=".9"/>
    <circle cx="32" cy="32" r="17" fill="none" stroke="${a}" stroke-width=".6"/>
    <text font-family="${SORA}" font-weight="600" font-size="5" fill="${c}"><textPath href="#${id}" startOffset="0" textLength="136" lengthAdjust="spacing">EDUARDA CARACIOLO · DIREITO CIVIL · </textPath></text>
    <text x="32" y="38.4" text-anchor="middle" font-family="${CORM}" font-weight="500" font-size="18" fill="${c}">E<tspan font-style="italic" fill="${a}">C</tspan></text>` },
  { nome: 'Moderno', desc: 'ec minúsculo em Sora, unido, com ponto rosé', svg: (c, a) => `
    <rect x="2" y="2" width="60" height="60" rx="18" fill="none" stroke="${c}" stroke-width="1.1"/>
    <text x="30" y="42" text-anchor="middle" font-family="${SORA}" font-weight="700" font-size="29" letter-spacing="-2.4" fill="${c}">ec</text>
    <circle cx="48.5" cy="40.4" r="3" fill="${a}"/>` },
  { nome: 'Louros', desc: 'EC clássico entre dois ramos finos', svg: (c, a) => {
    const ramo = lado => { const R = 24, cx = 32, cy = 31, rad = g => g * Math.PI / 180;
      const P = g => { const f = lado > 0 ? g : 180 - g; return [cx + R * Math.cos(rad(f)), cy + R * Math.sin(rad(f)), f]; };
      let o = ''; for (let k = 0; k < 6; k++) { const [x, y, f] = P(118 + k * 18); const rot = f + (lado > 0 ? -28 : 28);
        o += `<ellipse cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" rx="1.3" ry="3.2" transform="rotate(${rot.toFixed(1)} ${x.toFixed(2)} ${y.toFixed(2)})" fill="${a}"/>`; }
      const [x1, y1] = P(108), [x2, y2] = P(214);
      return `<path d="M${x1.toFixed(2)} ${y1.toFixed(2)}A${R} ${R} 0 0 ${lado > 0 ? 1 : 0} ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="${a}" stroke-width=".8"/>` + o; };
    return `${ramo(1)}${ramo(-1)}
    <text x="32" y="38.5" text-anchor="middle" font-family="${GILDA}" font-size="20" letter-spacing="-.6" fill="${c}">EC</text>
    <line x1="25" y1="44" x2="39" y2="44" stroke="${c}" stroke-width=".7"/><circle cx="32" cy="50.5" r="1.3" fill="${a}"/>`; } },
  { nome: 'Vinheta', desc: 'Losango fino com E reto e C itálico', svg: (c, a) => `
    <path d="M32 2L62 32L32 62L2 32Z" fill="none" stroke="${c}" stroke-width="1"/>
    <path d="M32 7.5L56.5 32L32 56.5L7.5 32Z" fill="none" stroke="${a}" stroke-width=".55"/>
    <text x="33" y="39.5" text-anchor="end" font-family="${CORM}" font-weight="600" font-size="22" fill="${c}">E</text>
    <text x="30" y="39.5" font-family="${CORM}" font-style="italic" font-weight="400" font-size="22" fill="${a}">C</text>` },
];
const simbolo = (cor = 'var(--wine)', acento = 'var(--rosa)', n = (typeof SIMB_ATUAL !== 'undefined' ? SIMB_ATUAL : 0)) =>
  `<svg viewBox="0 0 64 64" aria-hidden="true" class="simb">${SIMBOLOS[n] ? SIMBOLOS[n].svg(cor, acento) : SIMBOLOS[0].svg(cor, acento)}</svg>`;
if (typeof module !== 'undefined') module.exports = { SIMBOLOS, simbolo };
