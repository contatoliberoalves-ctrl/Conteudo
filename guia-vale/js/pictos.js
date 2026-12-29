// Pictogramas próprios do guia. Grade de 24, traço de 2, terminais redondos.
const P = {
  // navegação e interface
  conta: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7"/>',
  loja: '<path d="M4 9.5 5.5 4h13L20 9.5"/><path d="M5 12v8h14v-8"/><path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M10 20v-4.5h4V20"/>',
  inicio: '<path d="M3 11 12 4l9 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-6h4v6"/>',
  buscar: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5"/>',
  colecoes: '<path d="M4 5h16v5H4z"/><path d="M4 14h7v5H4z"/><path d="M15 14h5v5h-5z"/>',
  salvo: '<path d="M6 3h12v18l-6-5-6 5z"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  lua: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  fechar: '<path d="M5 5l14 14M19 5 5 19"/>',
  voltar: '<path d="M20 12H5"/><path d="m11 5-7 7 7 7"/>',
  seta: '<path d="M4 12h15"/><path d="m13 5 7 7-7 7"/>',
  instalar: '<path d="M12 3v12"/><path d="m6 10 6 6 6-6"/><path d="M4 21h16"/>',
  compartilhar: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 12v9h14v-9"/>',
  copiar: '<path d="M8 8h12v13H8z"/><path d="M16 8V3H4v13h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7v1"/>',
  filtro: '<path d="M3 6h18"/><path d="M6 12h12"/><path d="M10 18h4"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  menos: '<path d="M5 12h14"/>',
  catalogo: '<path d="M4 4h8l8 8-8 8-8-8z"/><path d="M8.5 8.5h.01"/>',
  'seta-esq': '<path d="M20 12H5"/><path d="m11 5-7 7 7 7"/>',
  certo: '<path d="m5 12.500 4.500 4.500L19 7"/>',
  // contato
  whatsapp: '<path d="M4 20l1.4-4.2A8 8 0 1 1 8.4 19z"/><path d="M9 9.2c0 3 2.8 5.8 5.8 5.8l1.2-1.6-2-1.2-.9.9c-.9-.4-1.8-1.3-2.2-2.2l.9-.9-1.2-2z"/>',
  ligar: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  instagram: '<path d="M4 4h16v16H4z"/><circle cx="12" cy="12" r="3.6"/><path d="M16.8 7.2h.01"/>',
  site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  rota: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  // categorias
  'comer-beber': '<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3"/><path d="M7 11v10"/><path d="M17 21V3c-2.2 1.2-3.2 4-3.2 7.200H17"/>',
  'turismo-hospedagem': '<path d="M8 3h8v6a4 4 0 0 1-8 0z"/><path d="M12 13v7"/><path d="M8 21h8"/><path d="M8 7h8"/>',
  compras: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  'beleza-bem-estar': '<circle cx="6.500" cy="17.500" r="2.5"/><circle cx="17.500" cy="17.500" r="2.5"/><path d="M8 15.5 18 3M16 15.5 6 3"/>',
  imoveis: '<path d="M4 21V9l8-6 8 6v12z"/><path d="M10 21v-7h4v7"/>',
  saude: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  educacao: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V17c3.500 2.500 8.500 2.500 12 0v-5.500"/><path d="M22 9v6"/>',
  servicos: '<path d="M14 4a5 5 0 0 0-4.6 6.800L3 17.200 6.800 21l6.400-6.400A5 5 0 0 0 20 10l-3.200 3.200-2.800-.4-.4-2.800L16.800 6.800A5 5 0 0 0 14 4z"/>',
  profissionais: '<path d="M3 8h18v12H3z"/><path d="M9 8V4h6v4"/><path d="M3 13h18"/>',
};

// Pictogramas preenchidos (o marcador salvo).
const CHEIOS = new Set(['salvo-cheio']);
P['salvo-cheio'] = '<path d="M6 3h12v18l-6-5-6 5z" fill="currentColor"/>';

export function picto(nome, tam = 24) {
  const d = P[nome] || P.info;
  return `<svg class="picto" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
}

export const temPicto = (nome) => nome in P && !CHEIOS.has(nome);
