// Identidade "It's Up to You · Anderson Menezes": tinta (índigo quase preto), índigo, coral, sol (só XP e
// marca-texto), menta e papel. Outfit (títulos) + DM Sans (texto) + Caveat (anotações à mão).
export const COR = {
  tinta: '#17133A', indigo: '#4F3FF0', indigoEsc: '#3626C9', lilas: '#EEEBFF', lavanda: '#D5CFFF',
  coral: '#FF5C4D', sol: '#FFC531', menta: '#12B48B', mentaClara: '#DDF7EF', coralClaro: '#FFE6E2', solClaro: '#FFF3CF',
  papel: '#FBF9F4', branco: '#FFFFFF', cinza: '#6F6C8F', linha: '#E3E0F3',
};
export const FONTES = 'https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800;900&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=Caveat:wght@600;700&display=swap';
export const T = "font-family:'Outfit',sans-serif";
export const X = "font-family:'DM Sans',sans-serif";
export const MAO = "font-family:'Caveat',cursive";
export const ESCOLA = "It's Up to You";
export const AUTOR = 'Anderson Menezes';
export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
export const cor = (n, padrao = COR.indigo) => COR[n] || n || padrao;
// Tom claro que acompanha cada cor de seção.
export const claro = c => ({ [COR.indigo]: COR.lilas, [COR.coral]: COR.coralClaro, [COR.menta]: COR.mentaClara, [COR.sol]: COR.solClaro, [COR.tinta]: COR.lilas }[c] || COR.lilas);

// Símbolo: balão de fala com "up" e a seta subindo (conversa + progresso).
export const simbolo = (h = 44, fundo = COR.indigo, letra = '#fff', seta = COR.sol) => `<svg viewBox="0 0 120 110" height="${h}" style="display:block;flex:none">
  <path d="M24 0h72a24 24 0 0 1 24 24v40a24 24 0 0 1-24 24H54L26 110V88h-2A24 24 0 0 1 0 64V24A24 24 0 0 1 24 0z" fill="${fundo}"/>
  <text x="13" y="63" font-family="Outfit" font-weight="900" font-size="56" letter-spacing="-2" fill="${letra}">up</text>
  <path d="M86 42 104 24M91 24h13v13" fill="none" stroke="${seta}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// Logo horizontal: símbolo + "to you" + assinatura. escuro = sobre fundo escuro.
export const logo = (h = 44, { escuro = false, sub = true, fundo, letra, seta } = {}) => {
  const c = escuro ? '#fff' : COR.tinta, f = `${T};font-weight:800;font-size:${h * .62}px;letter-spacing:-.02em;color:${c};white-space:nowrap`;
  return `<div style="display:inline-block;line-height:1"><div style="display:flex;align-items:center;gap:${h * .16}px"><span style="${f}">it's</span>${simbolo(h, fundo || (escuro ? COR.coral : COR.indigo), letra || '#fff', seta || (escuro ? '#fff' : COR.sol))}<span style="${f}">to you</span></div>
    ${sub ? `<div style="${X};font-weight:700;font-size:${Math.max(6.5, h * .17)}px;letter-spacing:.2em;text-transform:uppercase;color:${escuro ? 'rgba(255,255,255,.75)' : COR.cinza};margin-top:${h * .12}px;white-space:nowrap;text-align:center">English · ${AUTOR}</div>` : ''}</div>`;
};
// Malha de pontos para fundos.
export const pontos = (c = 'rgba(79,63,240,.10)', passo = 22) => `<div style="position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(${c} 1.6px,transparent 2px);background-size:${passo}px ${passo}px"></div>`;
