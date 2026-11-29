// Identidade visual única do @constitucionalgabaritado. Todos os moldes do perfil (Carrossel Explicativo,
// Carrossel Infinito, Plantão, Macete, Treino de Peças, Estrutura de Peças, Quiz Stories, Criativos)
// usam estas cores e fontes. As capas podem ter layouts diferentes; a paleta e a tipografia são sempre estas.
//
// Paleta (nov/2026: verdes sóbrios + branco):
//   escuro   #15301F  verde-mata (fundos escuros, texto sobre claro)
//   escuro2  #1F4A2E  musgo (cartões sobre o escuro, fim do degradê)
//   verde    #2F7A45  verde médio da marca (destaques sobre claro, barras)
//   claro    #DDEBA8  limonada (destaques sobre fundo escuro, marca-texto sobre claro; nunca texto sobre branco)
//   branco   #FFFFFF  e o papel #F3F2EA (fundos claros)
//   degradê suave, do mata ao musgo (capas e slides de destaque)
// Fotos do autor nunca levam véu ou filtro verde: só escurecimento neutro onde há texto.
// Tipografia: Antonio (títulos, caixa alta, condensada) + Poppins (texto). Sem serifas arredondadas,
// sem títulos dentro de balões/pílulas arredondadas e sem tracinhos decorativos antes de títulos e rótulos.

export const CG = {
  escuro: '#15301F',
  escuro2: '#1F4A2E',     // cartões sobre o escuro
  verde: '#2F7A45',
  claro: '#DDEBA8',
  menta: '#EEF3D8',       // fundo de caixas sobre o branco
  branco: '#FFFFFF',
  papel: '#F3F2EA',
  tinta: '#15301F',       // texto sobre claro
  cinza: '#5A6B5F',       // texto secundário sobre claro
  nevoa: '#CBD5C4',       // texto secundário sobre escuro
  alerta: '#E2574C',      // só para pegadinha/erro
};
// Degradê suave: só uma variação leve do verde-escuro, sem chegar ao verde claro.
export const DEGRADE = `linear-gradient(160deg, #15301F 0%, #1A3D27 55%, #1F4A2E 100%)`;
export const DEGRADE_H = `linear-gradient(90deg, ${CG.escuro}, ${CG.verde})`;
export const FONTES_CG = 'https://fonts.googleapis.com/css2?family=Antonio:wght@500;600;700&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap';
export const TIT_CG = "font-family:'Antonio',sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.005em";
export const TXT_CG = "font-family:'Poppins',sans-serif";
// Assinatura usada em todos os posts.
export const ARROBA = '@CONSTITUCIONAL<b style="font-weight:800">GABARITADO</b>';
