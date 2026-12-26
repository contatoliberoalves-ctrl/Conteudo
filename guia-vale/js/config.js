// Ajustes do guia. O que estiver null simplesmente não aparece na tela.
export const NOME = 'Atravessa';

// WhatsApp do próprio guia (só dígitos, com 55), usado em "Corrigir informação",
// "Falta um lugar" e "Anuncie". Enquanto for null, esses botões ficam escondidos.
export const CONTATO_ZAP = null;

// Quando os dados foram levantados (aparece em cada ficha).
export const LEVANTAMENTO = 'dezembro de 2026';

export const CATEGORIAS = [
  { id: 'comer-beber', nome: 'Comer e beber', curto: 'Comer' },
  { id: 'compras', nome: 'Compras', curto: 'Compras' },
  { id: 'imoveis', nome: 'Imóveis', curto: 'Imóveis' },
  { id: 'saude', nome: 'Saúde', curto: 'Saúde' },
  { id: 'beleza-bem-estar', nome: 'Beleza e bem-estar', curto: 'Beleza' },
  { id: 'servicos', nome: 'Serviços', curto: 'Serviços' },
  { id: 'profissionais', nome: 'Profissionais', curto: 'Profissionais' },
  { id: 'educacao', nome: 'Educação', curto: 'Educação' },
  { id: 'turismo-hospedagem', nome: 'Passeios e hospedagem', curto: 'Passeios' },
];

// Coleções: busca por situação. Cada uma é uma regra sobre os dados; só aparece
// quando tem pelo menos 3 lugares. `termos` casa com nome, tipo, etiquetas e descrição
// (sem acento); `cats` limita às categorias.
export const COLECOES = [
  { id: 'beira-rio', titulo: 'Beira de rio no fim da tarde', texto: 'Mesa com vista para o Velho Chico, dos dois lados.', cats: ['comer-beber', 'turismo-hospedagem'], termos: ['orla', 'beira-rio', 'beira rio', 'beira do rio', 'ilha', 'vista para o rio', 'rio sao francisco', 'margem do rio'] },
  { id: 'bode-e-regional', titulo: 'Bode, peixe e comida da terra', texto: 'O que levar visita para provar.', cats: ['comer-beber'], termos: ['bode', 'regional', 'sertanej', 'nordestin', 'peixe', 'surubim', 'carne de sol', 'tilapia'] },
  { id: 'rota-do-vinho', titulo: 'Rota do vinho', texto: 'Vinícolas e passeios do único vinho tropical do país.', cats: ['turismo-hospedagem', 'comer-beber', 'compras'], termos: ['vinicola', 'vinho', 'enoturismo', 'espumante', 'vapor do vinho'] },
  { id: 'cheguei-a-trabalho', titulo: 'Cheguei a trabalho', texto: 'Onde dormir, alugar carro e resolver o básico.', cats: ['turismo-hospedagem', 'servicos'], termos: ['hotel', 'locadora', 'aluguel de carro', 'coworking', 'lavanderia', 'executivo'] },
  { id: 'cafe-e-doce', titulo: 'Café, doce e conversa', texto: 'Para a tarde render sem pressa.', cats: ['comer-beber'], termos: ['cafe', 'cafeteria', 'doceria', 'confeitaria', 'sorvete', 'padaria', 'bolo', 'brunch'] },
  { id: 'casa-propria', titulo: 'Comprar, alugar ou construir', texto: 'Imobiliárias e construtoras que atuam na região.', cats: ['imoveis'], termos: ['imobiliaria', 'construtora', 'aluguel', 'lancamento', 'loteamento', 'incorporadora', 'corretor'] },
  { id: 'exame-e-consulta', titulo: 'Exame e consulta', texto: 'Hospitais, clínicas e laboratórios.', cats: ['saude'], termos: ['hospital', 'laboratorio', 'clinica', 'exame', 'pronto', 'diagnostico'] },
  { id: 'noite', titulo: 'Para depois das dez', texto: 'Bar, petisco e música ao vivo.', cats: ['comer-beber'], termos: ['bar', 'musica ao vivo', 'petisco', 'chopp', 'boteco', 'pub', 'cerveja', 'drinks'] },
];
