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

// Listas por situação. Cada uma é uma regra sobre os dados e só aparece quando junta
// pelo menos 3 lugares. `termos` casa no começo de uma palavra do nome, tipo, etiquetas
// ou descrição (sem acento); com `$` no fim, casa só a palavra inteira ("bar$" não pega
// "barbearia"). `sem` exclui. `cats` limita às categorias.
export const COLECOES = [
  { id: 'beira-rio', titulo: 'Beira de rio no fim da tarde', texto: 'Mesa perto do Velho Chico, dos dois lados.', cats: ['comer-beber'], termos: ['orla', 'beira-rio', 'beira rio', 'beira do rio', 'ilha$', 'vista para o rio', 'margem do rio', 'rio sao francisco'] },
  { id: 'bode-e-regional', titulo: 'Bode, peixe e comida da terra', texto: 'O que levar visita para provar.', cats: ['comer-beber'], termos: ['bode', 'regional', 'sertanej', 'nordestin', 'peixe', 'surubim', 'carne de sol', 'tilapia'] },
  { id: 'rota-do-vinho', titulo: 'Rota do vinho', texto: 'Vinícolas e passeios do vinho feito no sertão.', cats: ['turismo-hospedagem', 'compras'], termos: ['vinicola', 'vinho', 'enoturismo', 'espumante'], sem: ['hotel', 'suite', 'pousada', 'chale'] },
  { id: 'cheguei-a-trabalho', titulo: 'Cheguei a trabalho', texto: 'Onde dormir, alugar carro e resolver o básico.', cats: ['turismo-hospedagem', 'servicos'], termos: ['hotel', 'locadora', 'aluguel de carro', 'coworking', 'lavanderia', 'executivo'] },
  { id: 'cafe-e-doce', titulo: 'Café, doce e conversa', texto: 'Para a tarde render sem pressa.', cats: ['comer-beber'], termos: ['cafe$', 'cafes$', 'cafeteria', 'doceria', 'doces$', 'confeitaria', 'sorvete', 'padaria', 'bolo', 'brunch'] },
  { id: 'casa-propria', titulo: 'Comprar, alugar ou construir', texto: 'Imobiliárias e construtoras que atuam na região.', cats: ['imoveis'], termos: ['imobiliaria', 'construtora', 'aluguel', 'lancamento', 'loteamento', 'incorporadora', 'corretor'] },
  { id: 'exame-e-consulta', titulo: 'Exame e consulta', texto: 'Hospitais, clínicas e laboratórios.', cats: ['saude'], termos: ['hospital', 'laboratorio', 'clinica', 'exame', 'diagnostico'], sem: ['veterin', 'pet$', 'estetica'] },
  { id: 'noite', titulo: 'Para depois das dez', texto: 'Bar, petisco e música ao vivo.', cats: ['comer-beber'], termos: ['bar$', 'bares$', 'musica ao vivo', 'petisco', 'chopp', 'chope', 'boteco', 'pub$', 'cervejaria', 'drinks'] },
];

// Jeitos diferentes de pedir a mesma coisa na busca (tudo sem acento).
export const SINONIMOS = {
  advogado: ['advoc', 'advogad'], advogada: ['advoc', 'advogad'], advocacia: ['advogad'],
  drogaria: ['farmacia'], farmacia: ['drogaria'], remedio: ['farmacia'],
  pizaria: ['pizzaria'], pizza: ['pizzaria'], sushi: ['japones'], japones: ['sushi'],
  lanche: ['hamburg', 'lanchonete'], hamburguer: ['hamburg', 'burger'], comida: ['restaurante'], almoco: ['restaurante', 'self'], jantar: ['restaurante'],
  cerveja: ['cervejaria', 'chope', 'chopp', 'boteco'], vinho: ['vinicola'],
  medico: ['clinica', 'hospital'], medica: ['clinica', 'hospital'], dentista: ['odonto'], odontologia: ['dentista'], exame: ['laboratorio', 'diagnost'],
  psicologo: ['psicolog'], psicologa: ['psicolog'], nutricionista: ['nutri'],
  bicho: ['veterin', 'pet'], cachorro: ['veterin', 'pet'], gato: ['veterin', 'pet'], oculos: ['otica'],
  mercado: ['supermercado', 'atacarejo'], supermercado: ['atacarejo', 'mercado'], roupa: ['moda'], presente: ['presentes', 'artesanato'],
  carro: ['veiculo', 'concessionaria', 'locadora', 'autopecas'], mecanico: ['oficina'], mecanica: ['oficina'],
  hotel: ['pousada'], pousada: ['hotel'],
  cabelo: ['salao', 'cabeleire'], cabeleireiro: ['salao'], cabeleireira: ['salao'], unha: ['manicure', 'esmalteria'], academia: ['fitness', 'pilates'],
  faculdade: ['universidade', 'universit'], escola: ['colegio'], colegio: ['escola'],
  casa: ['imobiliaria', 'imove'], apartamento: ['imobiliaria', 'construtora'], aluguel: ['locacao', 'alug'], imobiliaria: ['imove', 'corretor'],
  contador: ['contabil'], fotografo: ['fotograf'], fotografa: ['fotograf'], arquiteto: ['arquitet'], arquiteta: ['arquitet'],
};
