// Ajustes do guia. O que estiver null simplesmente não aparece na tela.
export const NOME = 'PetroJua';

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
  { id: 'beira-rio', foto: 'orla-juazeiro', titulo: 'Beira de rio no fim da tarde', texto: 'Mesa perto do Velho Chico, dos dois lados.', cats: ['comer-beber'], termos: ['orla', 'beira-rio', 'beira rio', 'beira do rio', 'ilha$', 'vista para o rio', 'margem do rio', 'rio sao francisco'] },
  { id: 'bode-e-regional', foto: 'por-do-sol', titulo: 'Bode, peixe e comida da terra', texto: 'O que levar visita para provar.', cats: ['comer-beber'], termos: ['bode', 'regional', 'sertanej', 'nordestin', 'peixe', 'surubim', 'carne de sol', 'tilapia'] },
  { id: 'rota-do-vinho', foto: 'vale', titulo: 'Rota do vinho', texto: 'Vinícolas e passeios do vinho feito no sertão.', cats: ['turismo-hospedagem', 'compras'], termos: ['vinicola', 'vinho', 'enoturismo', 'espumante'], sem: ['hotel', 'suite', 'pousada', 'chale'] },
  { id: 'cheguei-a-trabalho', foto: 'ponte-orla', titulo: 'Cheguei a trabalho', texto: 'Onde dormir, alugar carro e resolver o básico.', cats: ['turismo-hospedagem', 'servicos'], termos: ['hotel', 'locadora', 'aluguel de carro', 'coworking', 'lavanderia', 'executivo'] },
  { id: 'cafe-e-doce', titulo: 'Café, doce e conversa', texto: 'Para a tarde render sem pressa.', cats: ['comer-beber'], termos: ['cafe$', 'cafes$', 'cafeteria', 'doceria', 'doces$', 'confeitaria', 'sorvete', 'padaria', 'bolo', 'brunch'] },
  { id: 'casa-propria', titulo: 'Comprar, alugar ou construir', texto: 'Imobiliárias e construtoras que atuam na região.', cats: ['imoveis'], termos: ['imobiliaria', 'construtora', 'aluguel', 'lancamento', 'loteamento', 'incorporadora', 'corretor'] },
  { id: 'exame-e-consulta', titulo: 'Exame e consulta', texto: 'Hospitais, clínicas e laboratórios.', cats: ['saude'], termos: ['hospital', 'laboratorio', 'clinica', 'exame', 'diagnostico'], sem: ['veterin', 'pet$', 'estetica'] },
  { id: 'noite', foto: 'ponte-noite', titulo: 'Para depois das dez', texto: 'Bar, petisco e música ao vivo.', cats: ['comer-beber'], termos: ['bar$', 'bares$', 'musica ao vivo', 'petisco', 'chopp', 'chope', 'boteco', 'pub$', 'cervejaria', 'drinks'] },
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

// Como a aba do catálogo se chama em cada categoria, e o que o botão do pedido diz.
export const CATALOGO_ROTULOS = {
  'comer-beber': { aba: 'Cardápio', enviar: 'Enviar pedido', oi: 'pedido' },
  compras: { aba: 'Produtos', enviar: 'Enviar pedido', oi: 'pedido' },
  imoveis: { aba: 'Imóveis', enviar: 'Pedir informações', oi: 'interesse' },
  saude: { aba: 'Serviços e preços', enviar: 'Pedir agendamento', oi: 'interesse' },
  'beleza-bem-estar': { aba: 'Serviços e preços', enviar: 'Pedir agendamento', oi: 'interesse' },
  servicos: { aba: 'Serviços e preços', enviar: 'Pedir orçamento', oi: 'orçamento' },
  profissionais: { aba: 'Serviços e preços', enviar: 'Pedir orçamento', oi: 'orçamento' },
  educacao: { aba: 'Cursos e valores', enviar: 'Pedir informações', oi: 'interesse' },
  'turismo-hospedagem': { aba: 'Diárias e passeios', enviar: 'Pedir reserva', oi: 'interesse' },
};

// Fotos da região (Wikimedia Commons). O crédito aparece em Sobre; a lista completa está em fotos/CREDITOS.md.
export const FOTOS = [
  { arq: 'ponte-dia', oque: 'Ponte Presidente Dutra', autor: 'Tiago Carvalho', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ponte_Presidente_Dutra_Juzeiro-Petrolina.jpg' },
  { arq: 'ponte-noite', oque: 'Ponte e barcos à noite, em Juazeiro', autor: 'Otávio Nogueira', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Juazeiro_da_Bahia.jpg' },
  { arq: 'vapor', oque: 'Vapor no rio, em Juazeiro', autor: 'Otávio Nogueira', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Juazeiro_da_Bahia_(5837524128).jpg' },
  { arq: 'petrolina', oque: 'Petrolina vista do rio', autor: 'A. Júnior', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Catedral_e_Torre_da_Embratel_-_Petrolina,_Pernambuco.jpg' },
  { arq: 'ponte-orla', oque: 'Ponte e orla de Petrolina', autor: 'A. Júnior', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Ponte_Presidente_Dutra_e_Orla_I_-_Petrolina,_Pernambuco.jpg' },
  { arq: 'orla-juazeiro', oque: 'Orla de Juazeiro', autor: 'Abdias Jr', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Orla_I_-_Juazeiro,_Bahia_(7805292580).jpg' },
  { arq: 'por-do-sol', oque: 'Pôr do sol em Petrolina', autor: 'Glauco Umbelino', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Por_do_sol_em_Petrolina-PE_(1375922397).jpg' },
  { arq: 'vale', oque: 'Vale irrigado depois de Sobradinho', autor: 'Glauco Umbelino', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Vale_do_rio_S%C3%A3o_Francisco_ap%C3%B3s_Sobradinho_(1375931325).jpg' },
];

// Contas (usuário e comerciante). A chave é a pública do Supabase: quem protege os dados são as regras do banco (RLS).
// As tabelas do PetroJua são as `petrojua_*`. Para trocar de projeto, mude só estas duas linhas.
export const SUPABASE_URL = 'https://loqepvclohxogkvvnggs.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_3sOdvpo5HsZzQWEj92fPtQ_jSvjZatz';

// Quem desenvolve a plataforma (aparece no rodapé e na página para negócios).
export const AGENCIA = 'Agência Indubio Pro Marketing';

// Serviços para o comerciante. O primeiro é o que todo negócio ganha sem pagar; os outros são opcionais
// e não têm preço na tela: a pessoa pede e a agência responde com a proposta.
export const SERVICOS = [
  { id: 'gratis', picto: 'certo', titulo: 'Cadastro e divulgação', preco: 'Grátis', texto: 'Sua ficha com contato, horário, endereço e catálogo. Aparece na busca, nas categorias e nas listas, e você atualiza quando quiser.' },
  { id: 'destaque', picto: 'sol', titulo: 'Aparecer mais', texto: 'Seu negócio entre os primeiros da categoria e em destaque na página inicial.' },
  { id: 'anuncio', picto: 'compartilhar', titulo: 'Anúncio no PetroJua', texto: 'Espaço de anúncio dentro da plataforma, para promoção, inauguração ou data especial.' },
  { id: 'landing', picto: 'site', titulo: 'Landing page moderna', texto: 'Uma página própria do seu negócio, rápida e bonita no celular, pronta para receber clientes de anúncio e do Instagram.' },
  { id: 'cardapio', picto: 'catalogo', titulo: 'Cardápio digital', texto: 'Cardápio ou catálogo com fotos e preços, QR code para a mesa ou o balcão e pedido que chega no seu WhatsApp.' },
  { id: 'marketing', picto: 'instagram', titulo: 'Marketing e conteúdo', texto: 'Gravação, edição de vídeo, posts e cuidado com as redes sociais do seu negócio.' },
];
