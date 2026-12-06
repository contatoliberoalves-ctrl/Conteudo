// Identidade "Estuda Ceci": tons de rosa (framboesa, rosa-chiclete, blush), ameixa para o texto e um dourado só
// nas moedas de XP. Fredoka (títulos, arredondada, cara de jogo) + Nunito (texto).
export const COR = {
  azul: '#E2407F', azulFundo: '#B0185A', navy: '#4A1236', navyFundo: '#2C0A20',
  azulClaro: '#FFB8D4', vermelho: '#C2185B', off: '#FFE4EF', papel: '#FFF5F9',
  ouro: '#FFC23D', lilas: '#B565D9', menta: '#3BBF9A',
};
export const FONTES = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;600;700;800;900&display=swap';
export const TITULO = "font-family:'Fredoka',sans-serif;font-weight:700";
export const TEXTO = "font-family:'Nunito',sans-serif";
export const PERFIL = 'Plataforma Estuda Ceci';
export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
// Bolinhas (polka dots) suaves no lugar do granulado.
export const textura = escuro => `<div style="position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(${escuro ? 'rgba(255,255,255,.07)' : 'rgba(226,64,127,.06)'} 2px,transparent 2.5px);background-size:22px 22px;z-index:0"></div>`;
// Coração/anel decorativo: anel rosa-claro.
export const anel = (x, y, d, borda = 64) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${d}px;height:${d}px;border:${borda}px solid ${COR.azulClaro};border-radius:50%;box-sizing:border-box;z-index:1;opacity:.55"></div>`;
