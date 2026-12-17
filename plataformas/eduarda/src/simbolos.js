// 7 variações do símbolo da Eduarda Caraciolo (monograma EC). Cada uma recebe (cor, acento) e devolve um <svg> 64×64.
// Usa as fontes da página: Inter Tight (Estrela e Moderno); Cormorant Garamond e Gilda Display ficam só para os símbolos antigos.
const CORM = "Cormorant Garamond, Georgia, serif", GILDA = "Gilda Display, Georgia, serif", SORA = "Inter Tight, sans-serif", TIGHT = "Inter Tight, sans-serif";
const SIMBOLOS = [
  { nome: 'Estrela', desc: 'Selo-estrela rosa da identidade nova, com ec em Inter Tight', svg: (c, a) => `
    <path d="M32.00 1.00L36.97 6.99L43.86 3.36L46.17 10.80L53.92 10.08L53.20 17.83L60.64 20.14L57.01 27.03L63.00 32.00L57.01 36.97L60.64 43.86L53.20 46.17L53.92 53.92L46.17 53.20L43.86 60.64L36.97 57.01L32.00 63.00L27.03 57.01L20.14 60.64L17.83 53.20L10.08 53.92L10.80 46.17L3.36 43.86L6.99 36.97L1.00 32.00L6.99 27.03L3.36 20.14L10.80 17.83L10.08 10.08L17.83 10.80L20.14 3.36L27.03 6.99Z" fill="${a}"/>
    <text x="32" y="39.5" text-anchor="middle" font-family="${TIGHT}" font-weight="800" font-size="22" letter-spacing="-1.6" fill="${c === '#fff' ? 'var(--wine)' : c}">ec</text>` },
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
