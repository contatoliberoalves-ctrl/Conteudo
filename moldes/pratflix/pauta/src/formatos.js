// Pauta · Coleção Formatos: tipos de post com estrutura própria (fio, conversa, manchete, checklist, mito x verdade,
// antes e depois, linha do tempo, glossário, caixinha, polaroides, citação, dado, tabela, FAQ, documento anotado,
// fluxograma, depoimento, live, calendário, quiz…), em 12 identidades e 15 composições de capa com foto.
// Slides 540×675 (feed) e 540×960 (stories), exportados em 2×. Margem lateral mínima de 32 px (64 px no 1080).
// *palavra* = destaque (estilo da identidade); _trecho_ = negrito. Classes sempre com o prefixo .fm
window.FORMATOS = (() => {
const SER = "Georgia, 'Times New Roman', serif", SAN = 'Arial, Helvetica, sans-serif';
const f_ = n => `'${n}', `;
const FAM = {
  'Cormorant Garamond':'Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600', 'Manrope':'Manrope:wght@400;500;600;700;800',
  'Playfair Display':'Playfair+Display:ital,wght@0,600;0,700;0,800;1,600', 'Source Sans 3':'Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400',
  'Archivo':'Archivo:wdth,wght@62..125,400;62..125,500;62..125,600;62..125,800;62..125,900',
  'Fraunces':'Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400', 'DM Sans':'DM+Sans:ital,wght@0,400;0,500;0,700;1,400',
  'Space Grotesk':'Space+Grotesk:wght@400;500;600;700', 'Inter':'Inter:wght@400;500;600;700',
  'DM Serif Display':'DM+Serif+Display:ital@0;1', 'Work Sans':'Work+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400',
  'Bricolage Grotesque':'Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800', 'Inter Tight':'Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400',
  'Instrument Serif':'Instrument+Serif:ital@0;1', 'Geist':'Geist:wght@400;500;600;700',
  'Gloock':'Gloock', 'Karla':'Karla:ital,wght@0,400;0,500;0,700;1,400',
  'Big Shoulders Display':'Big+Shoulders+Display:wght@700;800;900', 'Public Sans':'Public+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400',
  'Plus Jakarta Sans':'Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400',
  'Zilla Slab':'Zilla+Slab:ital,wght@0,500;0,600;0,700;1,500', 'Rubik':'Rubik:ital,wght@0,400;0,500;0,600;0,700;1,400'
};
// f: t (títulos), b (texto), s (segunda voz), tw/tt/tl/lh/k (peso, caixa, espaçamento, entrelinha, escala), st (largura da fonte), fam
const F = (t, b, o = {}) => ({ t:f_(t) + (o.tser ? SER : SAN), b:f_(b) + (o.bser ? SER : SAN), s:o.s ? f_(o.s) + SER : f_(t) + (o.tser ? SER : SAN), tw:o.tw ?? 700, tt:o.tt || 'none', tl:o.tl || '-.02em', lh:o.lh ?? 1, k:o.k ?? 1, st:o.st || '100%', fam:[...new Set([t, b, ...(o.s ? [o.s] : [])])] });
// c: bg (fundo do miolo), sf (cartões), ink, mu, ac (destaque), ac2, on (texto sobre o destaque), cbg (fundo da capa e do fim), cink
// r: raio (cartões e fotos), flt: tratamento das fotos
const V = (id, nome, desc, ideal, c, f, hl, o = {}) => ({ id, nome, desc, ideal, c, f, hl, r:o.r ?? 0, flt:o.flt || 'none', lw:o.lw || 1 });
const IDT = [
  V('tabeliao', 'Tabelião', 'Papel creme, serifa clássica e vinho: sóbrio como uma escritura.', ['sucessoes', 'extrajudicial', 'imobiliario', 'civel'],
    { bg:'#F3EEE4', sf:'#FBF8F2', ink:'#1E1A16', mu:'#6B6257', ac:'#7A2233', ac2:'#C8B48E', on:'#FBF8F2', cbg:'#EAE1D0', cink:'#1E1A16' },
    F('Cormorant Garamond', 'Manrope', { tser:true, tw:600, tl:'-.01em', lh:1, k:1.14 }), 'italico', { flt:'sepia(.12) saturate(.9)' }),
  V('redacao', 'Redação', 'Jornal de domingo: serifa alta de manchete, fio fino e o vermelho da edição.', ['publico', 'criminal', 'consumidor', 'trabalho'],
    { bg:'#F6F4EF', sf:'#FFFFFF', ink:'#141414', mu:'#5C5A55', ac:'#C8102E', ac2:'#E3DDD0', on:'#FFFFFF', cbg:'#F6F4EF', cink:'#141414' },
    F('Playfair Display', 'Source Sans 3', { tser:true, tw:700, tl:'-.01em', lh:1.02 }), 'sublinhado', { flt:'grayscale(1) contrast(1.08)' }),
  V('concreto', 'Concreto', 'Suíço e direto: grotesca condensada pesada, cinza concreto e laranja de sinalização.', ['empresarial', 'tributario', 'trabalho', 'digital'],
    { bg:'#E8E7E3', sf:'#F6F5F2', ink:'#0D0D0D', mu:'#55534F', ac:'#FF4D00', ac2:'#0D0D0D', on:'#0D0D0D', cbg:'#0D0D0D', cink:'#E8E7E3' },
    F('Archivo', 'Archivo', { tw:800, tt:'uppercase', tl:'-.005em', lh:.92, st:'75%', k:1.06 }), 'caixa', { lw:2, flt:'grayscale(.35) contrast(1.05)' }),
  V('botanico', 'Botânico', 'Verde-musgo profundo, latão e serifa suave: a calma de um escritório com plantas.', ['familia', 'saude', 'previdenciario', 'sucessoes'],
    { bg:'#EEF0E8', sf:'#F8F9F4', ink:'#18261E', mu:'#58655C', ac:'#1F3B2D', ac2:'#C2A45E', on:'#F8F9F4', cbg:'#1F3B2D', cink:'#EEF0E8' },
    F('Fraunces', 'DM Sans', { tser:true, tw:400, tl:'-.02em', lh:1.02 }), 'italico', { r:14, flt:'saturate(.88)' }),
  V('noturno', 'Noturno', 'Azul-noite, água-marinha e grotesca técnica: o tom de quem trabalha com tecnologia.', ['digital', 'empresarial', 'bancario', 'carreira'],
    { bg:'#0E1524', sf:'#17213A', ink:'#E9EEF7', mu:'#9AA6BD', ac:'#6FD6C4', ac2:'#2B3A5C', on:'#0E1524', cbg:'#0A101C', cink:'#E9EEF7' },
    F('Space Grotesk', 'Inter', { tw:600, tl:'-.03em', lh:1 }), 'cor', { r:8, flt:'saturate(.85) contrast(1.05)' }),
  V('terracota', 'Terracota', 'Barro, areia e serifa de revista: acolhedor sem ser informal.', ['familia', 'imobiliario', 'consumidor', 'saude'],
    { bg:'#F2E8DD', sf:'#FBF6F0', ink:'#2B1B14', mu:'#73594B', ac:'#B0502A', ac2:'#E8BFA3', on:'#FBF6F0', cbg:'#B0502A', cink:'#FBF6F0' },
    F('DM Serif Display', 'Work Sans', { tser:true, tw:400, tl:'-.01em', lh:1.02 }), 'marcatexto', { r:4, flt:'saturate(.9) sepia(.08)' }),
  V('grafite', 'Grafite', 'Preto grafite, branco gelo e verde-limão: contemporâneo e confiante.', ['carreira', 'digital', 'criminal', 'empresarial'],
    { bg:'#F1F1EE', sf:'#FFFFFF', ink:'#151515', mu:'#5F5F5A', ac:'#151515', ac2:'#D4F24A', on:'#F1F1EE', cbg:'#151515', cink:'#F1F1EE' },
    F('Bricolage Grotesque', 'Inter Tight', { tw:800, tl:'-.035em', lh:.95 }), 'caixa', { r:6 }),
  V('cobalto', 'Cobalto', 'Serifa fina de revista e azul cobalto sobre branco frio.', ['tributario', 'publico', 'civel', 'bancario'],
    { bg:'#F4F5F7', sf:'#FFFFFF', ink:'#0B1B3F', mu:'#56617A', ac:'#2340D8', ac2:'#DCE2F5', on:'#FFFFFF', cbg:'#2340D8', cink:'#FFFFFF' },
    F('Instrument Serif', 'Geist', { tser:true, tw:400, tl:'-.01em', lh:.98, k:1.16 }), 'italico', { r:2 }),
  V('rose', 'Rosé', 'Rosa antigo, vinho e serifa de alto contraste: elegante e próximo.', ['familia', 'saude', 'consumidor', 'sucessoes'],
    { bg:'#F6ECE9', sf:'#FFF9F7', ink:'#3A1620', mu:'#7D5560', ac:'#9E2B47', ac2:'#EBC6C8', on:'#FFF9F7', cbg:'#EBC6C8', cink:'#3A1620' },
    F('Gloock', 'Karla', { tser:true, tw:400, tl:'-.01em', lh:1.04 }), 'sublinhado', { r:10 }),
  V('areia', 'Areia', 'Areia, carvão e grotesca alta condensada: cartaz sóbrio de museu.', ['criminal', 'publico', 'trabalho', 'previdenciario'],
    { bg:'#E9E3D7', sf:'#F5F1EA', ink:'#211F1B', mu:'#6A6357', ac:'#8A6A3A', ac2:'#C9B48C', on:'#F5F1EA', cbg:'#211F1B', cink:'#E9E3D7' },
    F('Big Shoulders Display', 'Public Sans', { tw:800, tt:'uppercase', tl:'.005em', lh:.92, k:1.16 }), 'cor', { flt:'grayscale(1) contrast(1.06)' }),
  V('clinica', 'Menta', 'Menta, verde-petróleo e sem-serifa geométrica: limpo como consultório.', ['saude', 'previdenciario', 'consumidor', 'bancario'],
    { bg:'#EAF3EF', sf:'#FFFFFF', ink:'#0E2A24', mu:'#4E6A63', ac:'#0F7F64', ac2:'#BFE3D5', on:'#FFFFFF', cbg:'#0F6B55', cink:'#FFFFFF' },
    F('Plus Jakarta Sans', 'Plus Jakarta Sans', { tw:800, tl:'-.035em', lh:1 }), 'marcatexto', { r:12 }),
  V('mostarda', 'Mostarda', 'Mostarda, azul-marinho e serifa egípcia: retrô de cartório antigo.', ['extrajudicial', 'trabalho', 'previdenciario', 'civel'],
    { bg:'#F3EAD3', sf:'#FBF6E9', ink:'#1C2838', mu:'#5B6270', ac:'#D49A17', ac2:'#1C2838', on:'#1C2838', cbg:'#1C2838', cink:'#F3EAD3' },
    F('Zilla Slab', 'Rubik', { tser:true, tw:700, tl:'-.01em', lh:1 }), 'caixa', { flt:'sepia(.15) saturate(.9)' })
];

const CAPAS = [['nativa', 'Do formato', 'nativa'], ['fundo', 'Foto de fundo com véu', 'fundo'], ['caixa', 'Foto de fundo com caixa', 'fundo'], ['esquerda', 'Foto à esquerda', 'lado'], ['direita', 'Foto à direita', 'lado'],
  ['topo', 'Faixa de foto em cima', 'lado'], ['base', 'Faixa de foto embaixo', 'lado'], ['circulo', 'Foto em círculo', 'separada'], ['polaroide', 'Polaroide', 'separada'], ['janela', 'Janela em arco', 'separada'],
  ['tira', 'Tira de 3 fotos', 'separada'], ['mosaico', 'Mosaico', 'separada'], ['selo', 'Foto pequena no canto', 'separada'], ['separada', 'Foto separada com legenda', 'separada'], ['tipografica', 'Só tipografia', 'tipo']];
const CAPA_IDS = CAPAS.map(x => x[0]);

// Formatos: selo (nome curto que aparece na capa), capa padrão ('nativa' = composição própria do formato)
const FMT = {
  livre:{ selo:'', capa:'fundo' }, fio:{ selo:'Fio', capa:'nativa', nat:true }, conversa:{ selo:'Caso fictício', capa:'nativa', nat:true },
  manchete:{ selo:'Notícia explicada', capa:'nativa', nat:true }, checklist:{ selo:'Checklist', capa:'esquerda' }, mito:{ selo:'Mito ou verdade', capa:'circulo' },
  antesdepois:{ selo:'Antes e depois', capa:'nativa', nat:true }, isso:{ selo:'Isso ou aquilo', capa:'nativa', nat:true }, prazos:{ selo:'Linha do tempo', capa:'direita' },
  passos:{ selo:'Passo a passo', capa:'topo' }, verbete:{ selo:'Glossário', capa:'nativa', nat:true }, caixinha:{ selo:'Caixinha', capa:'fundo' },
  bastidor:{ selo:'Bastidores', capa:'nativa', nat:true }, citacao:{ selo:'Citação', capa:'nativa', nat:true }, dado:{ selo:'Em números', capa:'nativa', nat:true },
  tabela:{ selo:'Comparativo', capa:'base' }, sabia:{ selo:'Você sabia?', capa:'tira' }, faq:{ selo:'Perguntas frequentes', capa:'janela' },
  documento:{ selo:'Leia antes de assinar', capa:'nativa', nat:true }, fluxo:{ selo:'Fluxograma', capa:'selo' }, depoimento:{ selo:'Sobre o atendimento', capa:'separada' },
  live:{ selo:'Ao vivo', capa:'nativa', nat:true }, calendario:{ selo:'Agenda', capa:'nativa', nat:true }, quiz:{ selo:'Certo ou errado', capa:'nativa', nat:true }
};

const t_ = (id, f, tipo, nome, desc, o = {}) => ({ id, f, tipo, grupo:tipo, nome, desc, capa:o.capa || FMT[f].capa, capas:o.capas ?? true });
const TPL = [
  t_('fm-car', 'livre', 'carrossel', 'Carrossel livre', 'Capa com foto à sua escolha, um tópico por tela e fechamento. Serve para qualquer peça.'),
  t_('fm-uni', 'livre', 'unica', 'Tela única livre', 'A capa como post único, em qualquer uma das composições com foto.', { capa:'caixa' }),
  t_('fm-sto', 'livre', 'stories', 'Stories livre', 'Capa, um tópico por tela e fechamento em 9:16.'),
  t_('fm-fio', 'fio', 'carrossel', 'Fio de posts', 'Cada tela é um post de texto com avatar, como um fio. Um deles leva foto.'),
  t_('fm-fio-u', 'fio', 'unica', 'Print de post', 'Um post de texto em destaque, com a sua foto no avatar.', { capas:false }),
  t_('fm-fio-s', 'fio', 'stories', 'Fio nos stories', 'O fio de posts em 9:16.'),
  t_('fm-conversa', 'conversa', 'carrossel', 'Conversa de mensagens', 'Um caso fictício contado como conversa, com a explicação no fim.'),
  t_('fm-conversa-s', 'conversa', 'stories', 'Conversa nos stories', 'A conversa em telas 9:16.'),
  t_('fm-manchete', 'manchete', 'carrossel', 'Notícia explicada', 'Primeira página de jornal com foto e legenda; o miolo explica em colunas.'),
  t_('fm-manchete-u', 'manchete', 'unica', 'Manchete em tela única', 'A primeira página como post único.', { capas:false }),
  t_('fm-check', 'checklist', 'carrossel', 'Checklist', 'Lista com caixinhas para salvar, dividida em telas.'),
  t_('fm-check-u', 'checklist', 'unica', 'Checklist em tela única', 'Título e lista com caixinhas numa tela só.', { capas:false }),
  t_('fm-check-s', 'checklist', 'stories', 'Checklist nos stories', 'A lista em 9:16.', { capa:'mosaico' }),
  t_('fm-mito', 'mito', 'carrossel', 'Mito x verdade', 'Um mito riscado e a verdade embaixo, um por tela.'),
  t_('fm-mito-u', 'mito', 'unica', 'Mito x verdade em tela única', 'Um mito e a verdade numa tela.', { capas:false }),
  t_('fm-ad', 'antesdepois', 'carrossel', 'Antes e depois', 'Duas fotos lado a lado na capa; o miolo compara cada ponto.'),
  t_('fm-ad-u', 'antesdepois', 'unica', 'Antes e depois em tela única', 'Duas fotos lado a lado com o título.', { capas:false }),
  t_('fm-isso', 'isso', 'carrossel', 'Isso ou aquilo', 'Duas opções frente a frente, com quando escolher cada uma.'),
  t_('fm-isso-s', 'isso', 'stories', 'Isso ou aquilo nos stories', 'As opções em 9:16.'),
  t_('fm-prazos', 'prazos', 'carrossel', 'Linha do tempo e prazos', 'Marcos numa linha contínua que atravessa as telas.'),
  t_('fm-prazos-s', 'prazos', 'stories', 'Prazos nos stories', 'A linha do tempo em 9:16.'),
  t_('fm-passos', 'passos', 'carrossel', 'Passo a passo com foto', 'Cada etapa com uma foto, número e explicação.'),
  t_('fm-passos-s', 'passos', 'stories', 'Passo a passo nos stories', 'As etapas com foto em 9:16.', { capa:'polaroide' }),
  t_('fm-verbete', 'verbete', 'carrossel', 'Glossário', 'Um termo por tela, como verbete de dicionário.'),
  t_('fm-verbete-u', 'verbete', 'unica', 'Verbete em tela única', 'Um termo explicado como página de dicionário.', { capas:false }),
  t_('fm-caixa', 'caixinha', 'carrossel', 'Perguntas da caixinha', 'A pergunta no cartão da caixinha e a resposta embaixo.'),
  t_('fm-caixa-s', 'caixinha', 'stories', 'Caixinha nos stories', 'Respostas da caixinha sobre a sua foto, em 9:16.'),
  t_('fm-bastidor', 'bastidor', 'carrossel', 'Bastidores', 'Polaroides com legenda na capa e uma foto por tela.'),
  t_('fm-bastidor-u', 'bastidor', 'unica', 'Bastidor em tela única', 'Três polaroides com legendas e o título.', { capas:false }),
  t_('fm-cit-u', 'citacao', 'unica', 'Citação com retrato', 'Frase grande com o seu retrato e assinatura.', { capas:false }),
  t_('fm-cit-s', 'citacao', 'stories', 'Citação nos stories', 'A frase com retrato em 9:16.', { capas:false }),
  t_('fm-dado', 'dado', 'carrossel', 'Números da lei', 'Prazos e números da lei em destaque sobre foto, com a fonte.'),
  t_('fm-dado-u', 'dado', 'unica', 'Número em tela única', 'Um número grande sobre a foto de fundo, com a fonte.', { capas:false }),
  t_('fm-dado-s', 'dado', 'stories', 'Números nos stories', 'Os números sobre foto em 9:16.'),
  t_('fm-tab', 'tabela', 'carrossel', 'Comparativo em tabela', 'Tabela com duas ou três colunas, dividida em telas.'),
  t_('fm-tab-u', 'tabela', 'unica', 'Tabela em tela única', 'Título e tabela comparativa numa tela.', { capas:false }),
  t_('fm-sabia', 'sabia', 'carrossel', 'Você sabia?', 'Uma curiosidade por tela, com a explicação.'),
  t_('fm-faq', 'faq', 'carrossel', 'Perguntas frequentes', 'Pergunta e resposta, duas por tela.'),
  t_('fm-faq-s', 'faq', 'stories', 'Perguntas frequentes nos stories', 'Pergunta e resposta em 9:16.'),
  t_('fm-doc', 'documento', 'carrossel', 'Documento anotado', 'Cláusulas de um contrato com marcações e notas à margem.'),
  t_('fm-fluxo', 'fluxo', 'carrossel', 'Fluxograma', 'Uma pergunta por tela, com os caminhos do sim e do não.'),
  t_('fm-fluxo-u', 'fluxo', 'unica', 'Fluxograma em tela única', 'Uma decisão com os dois caminhos.', { capas:false }),
  t_('fm-dep', 'depoimento', 'carrossel', 'Depoimentos sobre o atendimento', 'Relatos sobre o atendimento, com aviso de que não há promessa de resultado.'),
  t_('fm-dep-u', 'depoimento', 'unica', 'Depoimento em tela única', 'Um relato sobre o atendimento, com o aviso ético.', { capas:false }),
  t_('fm-live-u', 'live', 'unica', 'Convite para live', 'Data, hora, tema e a sua foto, como cartaz.', { capas:false }),
  t_('fm-live-s', 'live', 'stories', 'Convite para live nos stories', 'O cartaz da live em 9:16.', { capas:false }),
  t_('fm-cal-u', 'calendario', 'unica', 'Calendário do mês', 'O mês com os dias marcados e a legenda.', { capas:false }),
  t_('fm-cal-s', 'calendario', 'stories', 'Calendário nos stories', 'A agenda do mês em 9:16.', { capas:false }),
  t_('fm-quiz', 'quiz', 'carrossel', 'Certo ou errado', 'Uma afirmação por tela e a resposta na seguinte.'),
  t_('fm-quiz-s', 'quiz', 'stories', 'Certo ou errado nos stories', 'O quiz em 9:16.')
];
const tplDe = id => TPL.find(t => t.id === id) || TPL[0];

// ---------- textos de exemplo ----------
const FIM = (titulo, sub) => ({ titulo, sub });
const P_FIO = [{ t:'Na guarda compartilhada, pai e mãe decidem juntos sobre a vida do filho: escola, saúde, viagens.' }, { t:'Isso não quer dizer que a criança more metade do tempo em cada casa. Ela pode ter uma residência principal.', foto:true }, { t:'O tempo de convívio deve ser dividido de forma equilibrada, sempre pensando no interesse da criança (Código Civil, art. 1.583).' }, { t:'E a pensão? Guarda compartilhada não acaba com ela. Quem tem mais condições pode continuar pagando.' }];
const CHAT = [[{ de:'c', t:'Dra., fui demitida e descobri que estou grávida de 6 semanas.' }, { de:'c', t:'A empresa não sabia. Ainda tenho algum direito?' }, { de:'a', t:'Tem, sim. A estabilidade vale desde a confirmação da gravidez, mesmo que a empresa não soubesse.' }],
  [{ de:'c', t:'E até quando vai essa estabilidade?' }, { de:'a', t:'Até 5 meses depois do parto.' }, { de:'a', t:'O caminho pode ser voltar ao emprego ou receber uma indenização pelo período.' }, { de:'c', t:'Vou separar meus documentos hoje mesmo.' }]];
const LISTA = ['Matrícula atualizada do imóvel', 'Certidão de ônus reais', 'Certidões negativas do vendedor', 'Comprovante de IPTU quitado', 'Declaração de quitação do condomínio', 'Habite-se, se o imóvel for novo'];
const MITOS = [{ mito:'Herança não paga imposto.', verdade:'Paga, sim: é o ITCMD, um imposto estadual. A alíquota muda de um estado para outro.' }, { mito:'Os filhos pagam as dívidas do falecido com o próprio dinheiro.', verdade:'As dívidas são pagas com os bens da herança, até o limite do que foi deixado (Código Civil, art. 1.792).' }, { mito:'Inventário sempre leva anos na Justiça.', verdade:'Com herdeiros de acordo e assistidos por advogado, muitas vezes dá para fazer em cartório.' }];
const PARES_AD = [{ t:'Reajuste', antes:'“Reajuste conforme o mercado.”', depois:'Reajuste anual, com índice e data definidos.' }, { t:'Multa de saída', antes:'Três aluguéis em qualquer saída antecipada.', depois:'Multa proporcional ao tempo que falta para o fim do contrato.' }, { t:'Vistoria', antes:'Nenhum laudo na entrada.', depois:'Laudo com fotos, assinado pelas duas partes.' }];
const DUELOS = [{ t:'Onde fazer o inventário?', a:'Cartório', da:'Herdeiros de acordo e com advogado. Costuma ser mais rápido.', b:'Justiça', db:'Quando há briga entre herdeiros ou outra situação que exija o juiz.' }, { t:'Como dividir os bens?', a:'Partilha amigável', da:'Os próprios herdeiros combinam quem fica com o quê.', b:'Partilha judicial', db:'O juiz decide quando não há acordo.' }];
const MARCOS = [{ q:'Dia 0', t:'Carta de indeferimento', d:'Confira no Meu INSS o motivo da negativa.' }, { q:'Até 30 dias', t:'Recurso administrativo', d:'É o prazo para recorrer à Junta de Recursos.' }, { q:'Depois', t:'Julgamento do recurso', d:'Acompanhe pelo Meu INSS e responda às exigências.' }, { q:'Se negar de novo', t:'Caminho judicial', d:'É possível pedir o benefício na Justiça, com orientação.' }];
const PASSOS = [{ t:'Confira os requisitos', d:'Casal de acordo e sem filhos menores ou incapazes, ou com essas questões já resolvidas.' }, { t:'Escolha um advogado', d:'A presença de advogado é obrigatória. Pode ser um só para os dois.' }, { t:'Reúna os documentos', d:'Certidão de casamento, documentos pessoais e dos bens que serão divididos.' }, { t:'Assine a escritura', d:'O tabelião faz a escritura, que depois é averbada no registro civil (CPC, art. 733).' }];
const TERMOS = [{ p:'Usucapião', sil:'u·su·ca·pi·ão', cl:'substantivo', def:'Forma de se tornar dono de um bem pela posse longa, contínua e sem oposição, pelo prazo que a lei exige.', ex:'Morava no terreno havia 15 anos e pediu o usucapião.' }, { p:'Trânsito em julgado', sil:'trân·si·to em jul·ga·do', cl:'locução', def:'O momento em que não cabe mais recurso contra uma decisão.', ex:'Com o trânsito em julgado, a sentença ficou definitiva.' }, { p:'Liminar', sil:'li·mi·nar', cl:'substantivo', def:'Decisão rápida, dada no começo do processo, para evitar um prejuízo urgente.', ex:'O juiz deu a liminar para o plano cobrir a cirurgia.' }];
const PERGS = [{ q:'Quem pede demissão tem direito ao FGTS?', r:'Não pode sacar nem recebe a multa de 40%. Mas o saldo continua seu e pode ser sacado em outras situações da lei.' }, { q:'A empresa pode descontar o uniforme do salário?', r:'Em regra, não. O salário só pode ter os descontos previstos em lei, em acordo coletivo ou adiantamentos (CLT, art. 462).' }];
const DADOS = [{ num:'7', un:'dias', t:'para desistir de uma compra feita fora da loja física.', fonte:'CDC, art. 49' }, { num:'30', un:'dias', t:'é o prazo do fornecedor para consertar o produto com defeito.', fonte:'CDC, art. 18, § 1º' }, { num:'90', un:'dias', t:'para reclamar de defeito aparente em produto durável.', fonte:'CDC, art. 26, II' }];
const TAB2 = { cols:['Comunhão parcial', 'Separação total'], linhas:[{ r:'Bens de antes do casamento', v:['De cada um', 'De cada um'] }, { r:'Bens comprados depois', v:['Dos dois', 'De quem comprou'] }, { r:'Precisa de pacto em cartório?', v:['Não', 'Sim'] }, { r:'Herança recebida', v:['De quem herdou', 'De quem herdou'] }] };
const TAB3 = { cols:['Parcial', 'Universal', 'Separação'], linhas:[{ r:'Bens de antes', v:['De cada um', 'Dos dois', 'De cada um'] }, { r:'Bens de depois', v:['Dos dois', 'Dos dois', 'De quem comprou'] }, { r:'Pacto em cartório', v:['Não precisa', 'Precisa', 'Precisa'] }, { r:'É o regime padrão', v:['Sim', 'Não', 'Não'] }, { r:'Pode mudar depois?', v:['Sim, na Justiça', 'Sim, na Justiça', 'Sim, na Justiça'] }] };
const FATOS = [{ t:'Com 1 hora de atraso, a companhia já deve oferecer meios de comunicação.', d:'Internet, ligações ou outro meio (Resolução ANAC 400, art. 27).' }, { t:'Com 2 horas, vem a alimentação.', d:'Refeição ou voucher, de acordo com o horário.' }, { t:'Com 4 horas, você pode escolher.', d:'Reacomodação, reembolso ou outro transporte, e hospedagem se houver pernoite.' }];
const FAQ = [{ q:'A pensão acaba aos 18 anos?', r:'Não automaticamente. O fim depende de decisão judicial e pode continuar se o filho estuda.' }, { q:'Desempregado precisa pagar?', r:'Sim. A obrigação continua; o valor pode ser revisto na Justiça.' }, { q:'Quem atrasa perde o direito de visitar?', r:'Não. Convivência e pensão são assuntos separados.' }, { q:'Quando pode haver prisão?', r:'Pelo atraso das três últimas parcelas e das que vencerem no processo (CPC, art. 528, § 7º).' }];
const CLAUS = [{ n:'Cláusula 5ª', t:'Em caso de devolução antecipada do imóvel, o locatário pagará multa de *três aluguéis*, qualquer que seja o tempo restante.', nota:'A multa deve ser proporcional ao tempo que falta (Lei 8.245, art. 4º).' }, { n:'Cláusula 9ª', t:'O locatário renuncia à indenização por *todas as benfeitorias* que fizer no imóvel.', nota:'Pode valer (Súmula 335 do STJ). Leia antes de reformar.' }, { n:'Cláusula 12ª', t:'O aluguel será reajustado *conforme o mercado*, a critério do locador.', nota:'Reajuste sem índice nem data pode ser questionado. Peça por escrito.' }];
const NOS = [{ q:'O outro genitor ajuda nas despesas?', sim:'Se a ajuda é regular e suficiente, vale formalizar um acordo.', nao:'Cabe ação de alimentos, mesmo sem saber a renda exata dele.' }, { q:'Já existe uma pensão definida?', sim:'Se o valor ficou baixo ou alto demais, é possível pedir revisão.', nao:'O acordo pode ser levado à Justiça para ganhar força de decisão.' }];
const DEPS = [{ frase:'Saí da primeira conversa entendendo cada etapa do inventário. Tudo foi explicado sem juridiquês.', quem:'M. A., cliente de inventário' }, { frase:'Recebia notícias do processo sem precisar perguntar. Isso me deu tranquilidade.', quem:'R. S., cliente trabalhista' }];
const NOTA_DEP = 'Relato sobre o atendimento, publicado com autorização. Cada caso é analisado individualmente; não há promessa de resultado.';
const QUIZ = [{ af:'Quem mora junto há menos de 5 anos não tem união estável.', ok:false, r:'Não existe prazo mínimo. A lei pede convivência pública, contínua e duradoura, com objetivo de formar família (Código Civil, art. 1.723).' }, { af:'O divórcio pode ser feito em cartório quando o casal está de acordo e não tem filhos menores.', ok:true, r:'Com advogado, por escritura pública (CPC, art. 733).' }];
const EVENTOS = [{ dia:4, t:'Live de perguntas e respostas' }, { dia:11, t:'Série sobre direitos do consumidor' }, { dia:15, t:'Dia Mundial do Consumidor' }, { dia:25, t:'Aula aberta sobre contratos' }];

const PACKS = {
  'fm-car':{ area:'Consumidor', tag:'Consumidor', titulo:'Comprou pela internet e *se arrependeu?*', sub:'Você tem 7 dias para desistir, sem precisar explicar o motivo.', itens:[{ t:'Onde vale', d:'Em compras feitas fora da loja física: site, aplicativo, telefone, catálogo ou venda em domicílio.' }, { t:'O prazo', d:'O consumidor pode desistir do contrato no prazo de 7 dias, a contar da assinatura ou do recebimento do produto (CDC, art. 49).' }, { t:'O dinheiro volta', d:'A devolução é integral. O valor vem corrigido. O frete também entra na conta.' }], fim:FIM('Salve para quando precisar.', 'E mande para quem vive comprando on-line.') },
  'fm-uni':{ area:'Família', tag:'Família', titulo:'Pensão alimentícia *não acaba* sozinha aos 18 anos', sub:'O fim depende de decisão judicial. Se o filho estuda, ela pode continuar.' },
  'fm-sto':{ area:'Trabalhista', tag:'Trabalhista', titulo:'Foi demitido? *Confira* estes 3 pontos', sub:'Sem justa causa, o acerto tem prazo e regras.', itens:[{ t:'Documentos', d:'Guarde o termo de rescisão, os holerites e o extrato do FGTS. Eles provam o que foi pago.' }, { t:'Prazo do acerto', d:'As verbas rescisórias devem ser pagas em até 10 dias contados do término do contrato (CLT, art. 477, § 6º).' }, { t:'Multa do FGTS', d:'Na dispensa sem justa causa, a empresa deposita 40% sobre o saldo do FGTS do contrato.' }], fim:FIM('Salve e mande para quem precisa.', 'Dúvidas? Responda a caixinha.') },
  'fm-fio':{ area:'Família', tag:'Família', titulo:'Guarda compartilhada *não é* dividir a criança ao meio. Um fio:', posts:P_FIO, fim:FIM('Gostou do fio?', 'Salve e compartilhe com quem está passando por isso.') },
  'fm-fio-u':{ area:'Imobiliário', tag:'Imobiliário', titulo:'', posts:[{ t:'Contrato de aluguel não acaba sozinho no fim do prazo. Se o inquilino continua no imóvel e ninguém se opõe, ele passa a valer por *tempo indeterminado*.' }] },
  'fm-fio-s':{ area:'Família', tag:'Família', titulo:'Guarda compartilhada *não é* dividir a criança ao meio', posts:P_FIO.slice(0, 3), fim:FIM('Salve o fio.', 'E mande para quem precisa ler.') },
  'fm-conversa':{ area:'Trabalhista', tag:'Trabalhista', titulo:'Fui demitida grávida. *E agora?*', contato:'Cliente', telas:CHAT, explica:{ titulo:'O que a lei diz', texto:'A gestante não pode ser dispensada sem justa causa desde a confirmação da gravidez até cinco meses após o parto. O desconhecimento da empresa não afasta esse direito (Súmula 244 do TST).' }, fim:FIM('Conhece alguém nessa situação?', 'Mande este post para ela.') },
  'fm-conversa-s':{ area:'Trabalhista', tag:'Trabalhista', titulo:'Fui demitida grávida. *E agora?*', contato:'Cliente', telas:CHAT, explica:{ titulo:'O que a lei diz', texto:'A estabilidade vai da confirmação da gravidez até cinco meses após o parto, mesmo que a empresa não soubesse (Súmula 244 do TST).' }, fim:FIM('Salve e compartilhe.', 'Dúvidas? Mande na caixinha.') },
  'fm-manchete':{ area:'Consumidor', tag:'Consumidor', jornal:'O Informativo', titulo:'Nome negativado por dívida que não é sua *pode gerar indenização*', sub:'A Justiça entende que, nesses casos, o dano moral dispensa prova do prejuízo.', legenda:'Consulta a cadastro de inadimplentes. Foto ilustrativa.', secoes:[{ t:'O que acontece', d:'Cobranças de contratos que a pessoa nunca fez ainda levam muitos nomes aos cadastros de inadimplentes.' }, { t:'O que diz a Justiça', d:'O STJ entende que a inscrição indevida gera dano moral presumido: não é preciso provar o constrangimento.' }, { t:'O que fazer', d:'Tire o extrato do cadastro, guarde os protocolos de contato com a empresa e procure orientação.' }], fim:FIM('Salve para consultar depois.', 'E mande para quem já passou por isso.') },
  'fm-manchete-u':{ area:'Consumidor', tag:'Consumidor', jornal:'O Informativo', titulo:'Voo atrasado: *seus direitos* começam na primeira hora', sub:'Comunicação, alimentação e, com 4 horas, reacomodação ou reembolso.', legenda:'Saguão de aeroporto. Foto ilustrativa.' },
  'fm-check':{ area:'Imobiliário', tag:'Imobiliário', titulo:'Vai comprar imóvel? *Peça* estes documentos', sub:'Antes de assinar qualquer coisa, confira a lista.', lt:'Antes de assinar', lista:LISTA, fim:FIM('Qual item você não conhecia?', 'Conte nos comentários e salve a lista.') },
  'fm-check-u':{ area:'Imobiliário', tag:'Imobiliário', titulo:'Vai comprar imóvel? *Peça* estes documentos', lista:LISTA.slice(0, 5) },
  'fm-check-s':{ area:'Imobiliário', tag:'Imobiliário', titulo:'Vai comprar imóvel? *Peça* estes documentos', sub:'Tire print e leve na visita.', lt:'Antes de assinar', lista:LISTA, fim:FIM('Salve esta lista.', 'Dúvidas? Responda a caixinha.') },
  'fm-mito':{ area:'Sucessões', tag:'Sucessões', titulo:'Mitos sobre *herança* que atrapalham a família', sub:'Três frases que você já ouviu e não são bem assim.', pares:MITOS, fim:FIM('Qual desses você acreditava?', 'Conte nos comentários.') },
  'fm-mito-u':{ area:'Sucessões', tag:'Sucessões', titulo:'Mito ou verdade?', pares:MITOS.slice(1, 2) },
  'fm-ad':{ area:'Imobiliário', tag:'Imobiliário', titulo:'Contrato de aluguel: *antes e depois* de uma boa revisão', sub:'Três cláusulas que mudam tudo.', rotA:'Antes', rotB:'Depois', pares:PARES_AD, fim:FIM('Vai alugar?', 'Salve e leia o contrato com calma antes de assinar.') },
  'fm-ad-u':{ area:'Imobiliário', tag:'Imobiliário', titulo:'O mesmo contrato, *antes e depois* da revisão', sub:'Cláusulas claras evitam briga no fim do aluguel.', rotA:'Antes', rotB:'Depois' },
  'fm-isso':{ area:'Sucessões', tag:'Sucessões', titulo:'Inventário: *cartório ou Justiça?*', sub:'Depende de uma coisa: acordo.', duelos:DUELOS, fim:FIM('Ficou alguma dúvida?', 'Pergunte nos comentários.') },
  'fm-isso-s':{ area:'Sucessões', tag:'Sucessões', titulo:'Inventário: *cartório ou Justiça?*', sub:'Depende de uma coisa: acordo.', duelos:DUELOS, fim:FIM('Salve para lembrar.', 'Mande para a família.') },
  'fm-prazos':{ area:'Previdenciário', tag:'Previdenciário', titulo:'Benefício negado pelo INSS: *a linha do tempo*', sub:'Do indeferimento ao recurso, cada etapa tem prazo.', marcos:MARCOS, fim:FIM('Salve a linha do tempo.', 'O prazo começa a contar na ciência da decisão.') },
  'fm-prazos-s':{ area:'Previdenciário', tag:'Previdenciário', titulo:'Benefício negado: *a linha do tempo*', sub:'Cada etapa tem prazo.', marcos:MARCOS, fim:FIM('Tire print.', 'E guarde a carta do INSS.') },
  'fm-passos':{ area:'Família', tag:'Família', titulo:'Divórcio em cartório *em 4 passos*', sub:'Quando o casal está de acordo, o caminho é mais curto.', passos:PASSOS, fim:FIM('Salve o passo a passo.', 'Na hora de usar, ele vai estar aqui.') },
  'fm-passos-s':{ area:'Família', tag:'Família', titulo:'Divórcio em cartório *em 4 passos*', sub:'Quando há acordo, o caminho é mais curto.', legenda:'Cartório de notas', passos:PASSOS, fim:FIM('Salve o passo a passo.', 'Dúvidas? Mande na caixinha.') },
  'fm-verbete':{ area:'Juridiquês', tag:'Juridiquês', titulo:'Juridiquês *traduzido*', sub:'Três palavras que aparecem no seu processo.', termos:TERMOS, fim:FIM('Qual palavra você quer que eu traduza?', 'Deixe nos comentários.') },
  'fm-verbete-u':{ area:'Juridiquês', tag:'Juridiquês', titulo:'Juridiquês traduzido', termos:TERMOS.slice(1, 2) },
  'fm-caixa':{ area:'Trabalhista', tag:'Trabalhista', titulo:'Respondendo *a caixinha*', sub:'As dúvidas que mais chegaram nesta semana.', rot:'Pergunta da caixinha', perguntas:PERGS, fim:FIM('Mande a sua pergunta.', 'A caixinha abre toda semana nos stories.') },
  'fm-caixa-s':{ area:'Trabalhista', tag:'Trabalhista', titulo:'Respondendo *a caixinha*', sub:'As dúvidas da semana.', rot:'Pergunta da caixinha', perguntas:PERGS, fim:FIM('Mande a sua pergunta.', 'Toda semana tem caixinha.') },
  'fm-bastidor':{ area:'Bastidores', tag:'Bastidores', titulo:'Um dia de *audiência*', sub:'O que ninguém vê antes de ela começar.', legendas:['8h, revisão do caso', 'O fórum antes de abrir', 'Café e pauta do dia'], itens:[{ t:'A preparação', d:'Releitura do processo, das provas e das perguntas para as testemunhas.' }, { t:'No fórum', d:'Chegar cedo, conferir a pauta e conversar com o cliente antes de entrar.' }, { t:'Depois', d:'Anotar tudo e explicar ao cliente, sem juridiquês, os próximos passos.' }], fim:FIM('Quer ver mais bastidores?', 'Conte nos comentários.') },
  'fm-bastidor-u':{ area:'Bastidores', tag:'Bastidores', titulo:'Por trás de *cada prazo*', sub:'Agenda, café e muita leitura.', legendas:['Segunda, 8h', 'Pauta da semana', 'Leitura do processo'] },
  'fm-cit-u':{ area:'Reflexão', tag:'Reflexão', frase:'Prazo perdido não se recupera. *Direito sem prova* não se sustenta.', autor:'', papel:'Advocacia e orientação jurídica' },
  'fm-cit-s':{ area:'Reflexão', tag:'Reflexão', frase:'O contrato que você não leu *é o que mais vai te cobrar*.', autor:'', papel:'Advocacia e orientação jurídica' },
  'fm-dado':{ area:'Consumidor', tag:'Consumidor', titulo:'Os *prazos* do consumidor', sub:'Três números que valem a pena decorar.', dados:DADOS, fim:FIM('Salve estes números.', 'Eles valem para quase toda compra.') },
  'fm-dado-u':{ area:'Consumidor', tag:'Consumidor', dados:[{ num:'5', un:'anos', t:'é o prazo para pedir indenização por danos causados por defeito de produto ou serviço.', fonte:'CDC, art. 27' }] },
  'fm-dado-s':{ area:'Consumidor', tag:'Consumidor', titulo:'Os *prazos* do consumidor', sub:'Três números para decorar.', dados:DADOS, fim:FIM('Tire print.', 'E mande para quem compra muito on-line.') },
  'fm-tab':{ area:'Família', tag:'Família', titulo:'Regimes de bens *lado a lado*', sub:'O que é de quem em cada um.', tab:TAB3, fim:FIM('Qual é o seu regime?', 'Conte nos comentários e salve a tabela.') },
  'fm-tab-u':{ area:'Família', tag:'Família', titulo:'Regimes de bens *lado a lado*', tab:TAB2 },
  'fm-sabia':{ area:'Consumidor', tag:'Consumidor', titulo:'*Você sabia?* Direitos do passageiro no atraso', sub:'Cada hora de espera muda o que a companhia deve oferecer.', fatos:FATOS, fim:FIM('Vai viajar?', 'Salve antes de ir para o aeroporto.') },
  'fm-faq':{ area:'Família', tag:'Família', titulo:'Pensão alimentícia: *4 dúvidas* frequentes', sub:'Respostas curtas para as perguntas que mais chegam.', faq:FAQ, fim:FIM('Ficou alguma dúvida?', 'Pergunte nos comentários.') },
  'fm-faq-s':{ area:'Família', tag:'Família', titulo:'Pensão: *4 dúvidas* frequentes', sub:'Respostas curtas.', faq:FAQ, fim:FIM('Salve as respostas.', 'Mande a sua dúvida na caixinha.') },
  'fm-doc':{ area:'Imobiliário', tag:'Imobiliário', titulo:'Três cláusulas do aluguel *para ler duas vezes*', sub:'Elas aparecem em muitos contratos prontos.', doc:'Contrato de locação residencial', clausulas:CLAUS, fim:FIM('Vai assinar um contrato?', 'Salve este post e leia com calma.') },
  'fm-fluxo':{ area:'Família', tag:'Família', titulo:'Posso pedir *pensão* para o meu filho?', sub:'Siga as perguntas.', nos:NOS, fim:FIM('Cada família é um caso.', 'Salve e busque orientação para o seu.') },
  'fm-fluxo-u':{ area:'Família', tag:'Família', titulo:'Posso pedir *pensão*?', nos:NOS.slice(0, 1) },
  'fm-dep':{ area:'Depoimentos', tag:'Depoimentos', titulo:'O que dizem sobre o *atendimento*', sub:'Relatos publicados com autorização.', deps:DEPS, nota:NOTA_DEP, fim:FIM('Obrigada pela confiança.', 'Cada relato é sobre o atendimento, não sobre resultado.') },
  'fm-dep-u':{ area:'Depoimentos', tag:'Depoimentos', deps:DEPS.slice(0, 1), nota:NOTA_DEP },
  'fm-live-u':{ area:'Previdenciário', tag:'Previdenciário', titulo:'Aposentadoria da pessoa com deficiência: *tire suas dúvidas*', dia:'18', mes:'março', sem:'quinta-feira', hora:'19h', onde:'Ao vivo no Instagram', cta:'Ative o lembrete' },
  'fm-live-s':{ area:'Previdenciário', tag:'Previdenciário', titulo:'Aposentadoria da pessoa com deficiência: *tire suas dúvidas*', dia:'18', mes:'março', sem:'quinta-feira', hora:'19h', onde:'Ao vivo no Instagram', cta:'Ative o lembrete' },
  'fm-cal-u':{ area:'Agenda', tag:'Agenda', titulo:'Agenda de *março*', ano:2027, mes:3, eventos:EVENTOS },
  'fm-cal-s':{ area:'Agenda', tag:'Agenda', titulo:'Agenda de *março*', ano:2027, mes:3, eventos:EVENTOS },
  'fm-quiz':{ area:'Família', tag:'Família', titulo:'Certo *ou errado?*', sub:'Responda antes de arrastar.', qs:QUIZ, fim:FIM('Quantas você acertou?', 'Conte nos comentários.') },
  'fm-quiz-s':{ area:'Família', tag:'Família', titulo:'Certo *ou errado?*', sub:'Responda antes de tocar.', qs:QUIZ, fim:FIM('Quantas você acertou?', 'Responda a caixinha.') }
};

// ---------- utilidades ----------
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const limpa = s => String(s ?? '').replace(/\*(.+?)\*/g, '$1').replace(/_(.+?)_/g, '$1');
const marca = s => esc(s).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>').replace(/_(.+?)_/g, '<b>$1</b>').replace(/\n/g, '<br>');
// Texto do tópico: separa a referência legal entre parênteses no fim, acha um número com unidade e quebra em frases curtas
const fonteDe = t => { const m = String(t || '').match(/^(.*?)\s*\(([^()]*(?:art\.|Lei|Súmula|CDC|CLT|CPC|Código|Resolução|ADCT)[^()]*)\)\s*\.?\s*$/); return m ? [m[1].replace(/[,;:]$/, '') + '.', m[2]] : [t, ''] };
const dadoDe = t => { const m = limpa(t).match(/(\d+(?:[.,]\d+)?)\s*(%|dias?|anos?|meses|horas?|parcelas)/i); return m ? [m[1] + (m[2] === '%' ? '%' : ''), m[2] === '%' ? '' : m[2]] : null };
const frases = t => limpa(t).split(/(?<=[.;])\s+(?=[A-ZÁÉÍÓÚ])/).map(x => x.trim()).filter(Boolean);
const pad = n => String(n).padStart(2, '0');
const iniciais = s => (limpa(s).replace(/,.*/, '').match(/[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/g) || ['A']).slice(0, 2).join('');
const hex = h => { h = String(h || '#888').replace('#', ''); if (h.length === 3) h = [...h].map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255) };
const lum = h => { const [r, g, b] = hex(h).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) };
const sobre = x => lum(x) > .42 ? '#141414' : '#FFFFFF';
const melhor = (fundo, cands, min = 3) => cands.find(x => x && cr(x, fundo) >= min) || sobre(fundo);
const P_ = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const IC = {
  seta:P_('M4 12h16 M14 6l6 6-6 6'), check:P_('M5 12.5l4.2 4.2L19 7', 2.6), x:P_('M6 6l12 12 M18 6L6 18', 2.6),
  resp:P_('M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z', 1.7), rep:P_('M4 9V7a2 2 0 0 1 2-2h12l-3-3 M20 15v2a2 2 0 0 1-2 2H6l3 3', 1.7),
  cor:P_('M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z', 1.7), salva:P_('M6 3h12v18l-6-4-6 4z', 1.7),
  envia:P_('M21 3L10 14 M21 3l-7 18-4-7-7-4z', 1.7), lido:P_('M2 13l4 4L14 8 M10 15l2 2 8-9', 1.8), voltar:P_('M15 5l-7 7 7 7', 2),
  rel:P_('M12 7v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', 1.8), pino:P_('M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 1.8),
  sino:P_('M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z M10 20.5a2 2 0 0 0 4 0', 1.8)
};
// Placeholders desenhados (nunca fotos pessoais): retrato com luz de janela, mesa de trabalho e fachada com colunas.
const PH = {
  f1:() => `<svg class="fm-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="var(--p1)"/><path d="M6 0h30v125H6z" fill="#fff" opacity=".13"/><path d="M8 6h26v54H8z M21 6v54 M8 33h26" stroke="var(--p2)" stroke-width=".7" fill="none" opacity=".5"/><ellipse cx="60" cy="49" rx="12.5" ry="15" fill="var(--p3)"/><path d="M54 60c0 8-1 13-4 16 3 3 7 4 10 4s7-1 10-4c-3-3-4-8-4-16z" fill="var(--p3)"/><path d="M24 125c1-24 12-40 26-45 3 2 6 3 10 3s7-1 10-3c14 5 25 21 26 45z" fill="var(--p3)"/><path d="M50 80c3 2 6 3 10 3s7-1 10-3l-10 20z" fill="var(--p2)" opacity=".55"/></svg>`,
  f2:() => `<svg class="fm-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="var(--p1)"/><path d="M60 0h40v125H30z" fill="#fff" opacity=".12"/><rect y="84" width="100" height="41" fill="var(--p2)"/><rect x="20" y="70" width="40" height="7" fill="var(--p3)"/><rect x="24" y="63" width="34" height="7" fill="var(--p3)" opacity=".7"/><rect x="18" y="77" width="44" height="7" fill="var(--p3)" opacity=".85"/><path d="M72 84V46 M72 46l-9 6 M60 54h14l-4-10h-6z" stroke="var(--p3)" stroke-width="1.6" fill="none"/><path d="M61 55h12l-3-9h-6z" fill="var(--p3)"/><rect x="66" y="82" width="12" height="2.5" fill="var(--p3)"/></svg>`,
  f3:() => `<svg class="fm-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="var(--p1)"/><circle cx="78" cy="20" r="11" fill="#fff" opacity=".2"/><path d="M10 40L50 22l40 18z" fill="var(--p3)"/><rect x="10" y="40" width="80" height="4" fill="var(--p3)"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${15 + i * 15.5}" y="46" width="8" height="48" fill="var(--p3)" opacity=".82"/><rect x="${15 + i * 15.5}" y="46" width="2.4" height="48" fill="#fff" opacity=".18"/>`).join('')}<rect x="6" y="94" width="88" height="5" fill="var(--p2)"/><rect x="2" y="99" width="96" height="5" fill="var(--p2)" opacity=".8"/><rect y="104" width="100" height="21" fill="var(--p2)" opacity=".6"/></svg>`
};

function vars(idt) {
  const c = idt.c, f = idt.f, veu = lum(c.cbg) < lum(c.ink) ? c.cbg : c.ink, veuF = lum(veu) < .08 ? veu : '#121212';
  const mb = idt.hl === 'marcatexto' && lum(c.ink) < .5, mc = idt.hl === 'marcatexto' && lum(c.cink) < .5;
  const hb = melhor(c.bg, mb ? [c.ac2, c.ac] : [c.ac, c.ac2, c.ink], mb ? 1.05 : 3);
  const hc = melhor(c.cbg, mc ? [c.ac2, c.ac, c.ink] : [c.ac, c.ac2, c.cink], mc ? 1.05 : 3);
  const hf = melhor(veuF, [c.ac2, c.ac, '#FFFFFF'], 3.2);
  return `--bg:${c.bg};--sf:${c.sf};--ink:${c.ink};--mu:${c.mu};--ac:${c.ac};--ac2:${c.ac2};--on:${c.on};--cbg:${c.cbg};--cink:${c.cink};--veu:${veuF};` +
    `--a-bg:${melhor(c.bg, [c.ac, c.ink], 2.6)};--acc:${melhor(c.cbg, [c.ac, c.ac2, c.cink], 2.6)};--hb:${hb};--hbo:${sobre(hb)};--hc:${hc};--hco:${sobre(hc)};--hf:${hf};--hfo:${sobre(hf)};` +
    `--ft:${f.t};--fb:${f.b};--fs:${f.s};--tw:${f.tw};--tt:${f.tt};--tl:${f.tl};--lh:${f.lh};--k:${f.k};--fst:${f.st};--r:${idt.r}px;--flt:${idt.flt};--lw:${idt.lw}px`;
}
function comCores(idt, ov) {
  if (!ov || !Object.keys(ov).length) return idt; const c = { ...idt.c, ...ov };
  if (ov.bg) { const cl = lum(c.bg) > .4; c.ink = cl ? (lum(idt.c.ink) < .2 ? idt.c.ink : '#141414') : '#F3F3F0'; c.mu = cl ? '#5A5A56' : '#B5B5B0'; c.sf = cl ? '#FFFFFF' : '#1D1D1D' }
  if (ov.cbg) c.cink = lum(c.cbg) > .42 ? '#141414' : '#F5F5F2';
  if (ov.ac) c.on = sobre(c.ac);
  return { ...idt, c };
}

// ---------- roteiro: lista de telas de cada modelo ----------
const parte = (arr, n) => { const o = []; for (let i = 0; i < (arr || []).length; i += n) o.push(i); return o.length ? o : [0] };
function roteiro(T, d, story, nat) {
  const C = { k:'capa' }, FM = { k:'fim' }, so = T.tipo === 'unica', car = (m) => [C, ...m, FM];
  switch (T.f) {
    case 'livre': return so ? [C] : car((d.itens || []).map((x, j) => ({ k:'topico', j })));
    case 'fio': return so ? [{ k:'tweet', j:0, so:true }] : car((d.posts || []).map((x, j) => ({ k:'tweet', j })));
    case 'conversa': return car([...(d.telas || []).map((x, j) => ({ k:'chat', j })).slice(nat ? 1 : 0), { k:'explica' }]);
    case 'manchete': return so ? [C] : car((d.secoes || []).map((x, j) => ({ k:'coluna', j })));
    case 'checklist': return so ? [{ k:'check', j:0, n:99, so:true }] : car(parte(d.lista, story ? 8 : 6).map(j => ({ k:'check', j, n:story ? 8 : 6 })));
    case 'mito': return so ? [{ k:'mito', j:0, so:true }] : car((d.pares || []).map((x, j) => ({ k:'mito', j })));
    case 'antesdepois': return so ? [C] : car((d.pares || []).map((x, j) => ({ k:'ad', j })));
    case 'isso': return car((d.duelos || []).map((x, j) => ({ k:'ou', j })));
    case 'prazos': return car(parte(d.marcos, story ? 4 : 3).map(j => ({ k:'linha', j, n:story ? 4 : 3 })));
    case 'passos': return car((d.passos || []).map((x, j) => ({ k:'passo', j })));
    case 'verbete': return so ? [{ k:'termo', j:0, so:true }] : car((d.termos || []).map((x, j) => ({ k:'termo', j })));
    case 'caixinha': return car((d.perguntas || []).map((x, j) => ({ k:'cx', j })));
    case 'bastidor': return so ? [C] : car((d.itens || []).map((x, j) => ({ k:'foto', j })));
    case 'citacao': return [{ k:'cit', so:true }];
    case 'dado': return so ? [{ k:'dado', j:0, so:true }] : car((d.dados || []).map((x, j) => ({ k:'dado', j })).slice(nat ? 1 : 0));
    case 'tabela': return so ? [{ k:'tab', j:0, n:99, so:true }] : car(parte(d.tab?.linhas, story ? 6 : 3).map(j => ({ k:'tab', j, n:story ? 6 : 3 })));
    case 'sabia': return car((d.fatos || []).map((x, j) => ({ k:'curio', j })));
    case 'faq': return car(parte(d.faq, story ? 3 : 2).map(j => ({ k:'faq', j, n:story ? 3 : 2 })));
    case 'documento': return car((d.clausulas || []).map((x, j) => ({ k:'clausula', j })));
    case 'fluxo': return so ? [{ k:'no', j:0, so:true }] : car((d.nos || []).map((x, j) => ({ k:'no', j })));
    case 'depoimento': return so ? [{ k:'dep', j:0, so:true }] : car((d.deps || []).map((x, j) => ({ k:'dep', j })));
    case 'live': return [{ k:'live', so:true }];
    case 'calendario': return [{ k:'cal', so:true }];
    case 'quiz': return car((d.qs || []).flatMap((x, j) => [{ k:'qz', j }, { k:'qr', j }]));
  }
  return [C];
}

function slides(tid, ctx) {
  const T = tplDe(tid), idt = ctx.idt || IDT[0], edit = !!ctx.edit, fotos = ctx.fotos || {};
  const d = { ...(PACKS[T.id] || {}), ...(ctx.d || {}) };
  const story = T.tipo === 'stories', fmt = story ? 'story' : 'feed', FM = FMT[T.f];
  let v = T.capas ? (ctx.v || d.capa || T.capa) : T.capa; if (!CAPA_IDS.includes(v)) v = T.capa;
  if (v === 'nativa' && !FM.nat) v = T.capa === 'nativa' ? 'fundo' : T.capa;
  const nat = v === 'nativa', R = roteiro(T, d, story, nat), n = R.length;
  const H = esc(ctx.handle || '@seuperfil'), N = esc(ctx.nome || ctx.handle || '@seuperfil');
  const E = (k, val, cls = '', tag = 'div') => (val == null || val === '') && !edit ? '' : `<${tag} class="${cls}"${edit && k ? ` contenteditable="true" spellcheck="false" data-k="${k}"` : ''}>${marca(val)}</${tag}>`;
  const Tt = (k, val, cls = '') => E(k, val, 'fm-t fm-fit ' + cls);
  const B = (k, val, cls = '', tag) => E(k, val, 'fm-b ' + cls, tag);
  const foto = (slot = 'f1', cls = '') => `<div class="fm-foto ${cls}" data-foto="${slot}">${fotos[slot] ? `<img src="${fotos[slot]}" alt="">` : `${PH[slot] ? PH[slot]() : PH.f1()}${edit ? '<i class="fm-phi">Toque para pôr a sua foto</i>' : ''}`}</div>`;
  const area = esc(limpa(d.area || d.tag || ''));
  const c = { tpl:T, d, idt, edit, fotos, story, fmt, n, H, N, E, T:Tt, B, foto, area, selo:FM.selo, v, nat };
  const cl = lum(idt.c.cink) > .5 ? 'fm-cc' : '', bl = lum(idt.c.ink) > .5 ? 'fm-bc' : '';
  const base = (k, inner, extra = '') => `<div class="mx fm fm-${idt.id} fm-hl-${idt.hl} ${cl} ${bl} ${fmt} fm-f-${T.f} fm-k-${k} ${extra}" style="${vars(idt)}"><div class="fm-pl">${inner}</div></div>`;
  return R.map((s, j) => {
    c.i = j + 1; c.s = s;
    if (s.k === 'capa') return nat ? base('capa', NAT[T.f](c), `fm-capa fm-c-nat fm-n-${T.f}`) : base('capa', capa(c, v), `fm-capa fm-c-${v}`);
    const r = K[s.k](s, c), cls = typeof r === 'object' ? r.cls || '' : '', html = typeof r === 'object' ? r.h : r;
    const cromo = typeof r === 'object' && r.semCromo ? '' : (s.so ? cromoSo(c) : cromo_(c));
    return base(s.k, html + cromo, `fm-meio ${s.so ? 'fm-so' : ''} ${cls}`);
  });
}

// ---------- moldura ----------
const SETA = c => c.story ? '' : `<span class="fm-seg">Arraste ${IC.seta}</span>`;
const cromo_ = c => `<header class="fm-cab"><span class="fm-atag">${c.area}</span><span class="fm-h">${c.H}</span></header><footer class="fm-rod"><span class="fm-pg">${c.i}/${c.n}</span>${c.i < c.n ? SETA(c) : `<span class="fm-nome">${c.N}</span>`}</footer>`;
const cromoSo = c => `<header class="fm-cab"><span class="fm-atag">${c.area}</span><span class="fm-h">${c.H}</span></header>`;
const cabCapa = c => `<header class="fm-cab"><span class="fm-selo">${esc(c.selo || c.area)}</span><span class="fm-h">${c.H}</span></header>`;
const rodCapa = c => `<footer class="fm-rod"><span class="fm-nome">${c.N}</span>${c.n > 1 ? SETA(c) : ''}</footer>`;
const cv = (c, cls = '') => `<div class="fm-box fm-cv ${cls}">${c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span')}${c.T('titulo', c.d.titulo, 'fm-ct')}${c.B('sub', c.d.sub, 'fm-cs')}</div>`;
const area = (html, cls = '') => `<div class="fm-box fm-area ${cls}">${html}</div>`;

// ---------- 14 composições de capa ----------
function capa(c, v) {
  const f = c.foto, cab = cabCapa(c), rod = rodCapa(c);
  const M = {
    fundo:() => `${f('f1', 'fm-bg')}<div class="fm-veu"></div><div class="fm-sobre">${cab}${cv(c)}${rod}</div>`,
    caixa:() => `${f('f1', 'fm-bg')}<div class="fm-veu fm-veu-t"></div><div class="fm-sobre">${cab}</div><div class="fm-cx">${cv(c)}${rod}</div>`,
    esquerda:() => `${f('f1', 'fm-lado')}${cab}${cv(c)}${rod}`,
    direita:() => `${f('f1', 'fm-lado')}${cab}${cv(c)}${rod}`,
    topo:() => `${f('f1', 'fm-faixa')}<div class="fm-veu fm-veu-t"></div><div class="fm-sobre">${cab}</div>${cv(c)}${rod}`,
    base:() => `${f('f1', 'fm-faixa')}<div class="fm-veu fm-veu-b"></div>${cab}${cv(c)}<div class="fm-sobre">${rod}</div>`,
    circulo:() => `<div class="fm-anel fm-deco"></div>${f('f1', 'fm-circ')}${cab}${cv(c)}${rod}`,
    polaroide:() => `<figure class="fm-pol">${f('f1')}${c.E('legenda', c.d.legenda || c.area, 'fm-leg', 'figcaption')}</figure>${cab}${cv(c)}${rod}`,
    janela:() => `${f('f1', 'fm-arco')}<div class="fm-arco-l fm-deco"></div>${cab}${cv(c)}${rod}`,
    tira:() => `<div class="fm-tira">${f('f1')}${f('f2')}${f('f3')}</div><div class="fm-veu fm-veu-t"></div><div class="fm-sobre">${cab}</div>${cv(c)}${rod}`,
    mosaico:() => `<div class="fm-mos">${f('f1', 'fm-m1')}${f('f2', 'fm-m2')}${f('f3', 'fm-m3')}<div class="fm-m4"><span class="fm-selo">${esc(c.selo || c.area)}</span><span class="fm-h">${c.H}</span></div><div class="fm-mtx">${cv(c)}${rod}</div></div>`,
    selo:() => `<div class="fm-sfoto">${f('f1')}</div><div class="fm-grande fm-deco">${esc(limpa(c.d.titulo).trim().charAt(0))}</div>${cab}${cv(c)}${rod}`,
    separada:() => `${cab}<div class="fm-col">${cv(c)}<figure class="fm-fig">${f('f1')}${c.E('legenda', c.d.legenda || `Foto: ${c.H}`, 'fm-leg', 'figcaption')}</figure></div>${rod}`,
    tipografica:() => `<div class="fm-regua fm-deco"></div>${cab}${cv(c)}<div class="fm-num-g fm-deco">§</div>${rod}`
  };
  return (M[v] || M.fundo)();
}

// ---------- capas próprias de cada formato ----------
const tw = (c, txt, k, o = {}) => `<article class="fm-tw ${o.cls || ''}"><header class="fm-tw-h">${c.foto('f1', 'fm-av')}<div class="fm-tw-id"><b class="fm-nome">${c.N}</b><span class="fm-h">${c.H}</span></div>${o.cont ? `<span class="fm-tw-n">${o.cont}</span>` : ''}</header>${c.E(k, txt, 'fm-tw-t fm-fit' + (o.grande ? ' fm-tw-g' : ''))}${o.foto ? c.foto('f2', 'fm-tw-f') : ''}<footer class="fm-tw-a">${IC.resp}${IC.rep}${IC.cor}${IC.salva}</footer></article>`;
const bolhas = (c, tela, j) => (tela || []).map((m, q) => `<div class="fm-bol fm-bol-${m.de === 'a' ? 'a' : 'c'}">${c.B(`telas.${j}.${q}.t`, m.t, '', 'span')}<small>${pad(9 + Math.floor((j * 4 + q) / 3))}:${pad((j * 17 + q * 6 + 12) % 60)}${m.de === 'a' ? IC.lido : ''}</small></div>`).join('');
const chatCab = c => `<header class="fm-chat-h">${IC.voltar}${c.foto('f1', 'fm-av')}<div><b>${esc(c.d.contato || 'Cliente')}</b><small>online</small></div></header>`;
const NAT = {
  fio:c => `${cabCapa(c)}<div class="fm-box fm-area fm-tw-area">${c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span')}${tw(c, c.d.titulo, 'titulo', { grande:true, cont:`1/${c.n - 1}` })}</div>${rodCapa(c)}`,
  conversa:c => `${cabCapa(c)}<div class="fm-box fm-cv fm-cv-chat">${c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span')}${c.T('titulo', c.d.titulo, 'fm-ct')}</div><div class="fm-chat fm-chat-capa">${chatCab(c)}<div class="fm-chat-b fm-rola">${bolhas(c, (c.d.telas || [])[0], 0)}</div></div>${rodCapa(c)}`,
  manchete:c => { const dt = new Date(), ms = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    return `<div class="fm-jornal"><header class="fm-mast">${c.E('jornal', c.d.jornal || 'O Informativo', 'fm-mast-n')}<div class="fm-mast-l"><span>${dt.getDate() === 1 ? '1º' : dt.getDate()} de ${ms[dt.getMonth()]} de ${dt.getFullYear()}</span><span class="fm-atag">${c.area}</span><span class="fm-h">${c.H}</span></div></header>
      <div class="fm-box fm-cv fm-cv-j">${c.T('titulo', c.d.titulo, 'fm-ct')}${c.B('sub', c.d.sub, 'fm-cs')}</div><figure class="fm-fig fm-fig-j">${c.foto('f1')}${c.E('legenda', c.d.legenda, 'fm-leg', 'figcaption')}</figure></div>${c.n > 1 ? `<footer class="fm-rod"><span class="fm-pg">Página 1</span>${SETA(c)}</footer>` : ''}` },
  antesdepois:c => `<div class="fm-ad2"><div>${c.foto('f1')}${c.E('rotA', c.d.rotA || 'Antes', 'fm-rot', 'span')}</div><div>${c.foto('f2')}${c.E('rotB', c.d.rotB || 'Depois', 'fm-rot fm-rot-b', 'span')}</div></div><div class="fm-veu fm-veu-t"></div><div class="fm-sobre">${cabCapa(c)}</div>${cv(c)}${rodCapa(c)}`,
  isso:c => { const d0 = (c.d.duelos || [])[0] || {}; return `${cabCapa(c)}${cv(c)}<div class="fm-split"><div>${c.E('duelos.0.a', d0.a, 'fm-split-n fm-fit')}</div><div>${c.E('duelos.0.b', d0.b, 'fm-split-n fm-fit')}</div><i class="fm-ou">ou</i></div>${rodCapa(c)}` },
  verbete:c => { const ls = new Set((c.d.termos || []).map(t => limpa(t.p).normalize('NFD').charAt(0).toUpperCase())); return `${cabCapa(c)}<div class="fm-abc fm-deco">${[...'ABCDEFGHIJLMNOPQRSTUV'].map(l => `<i class="${ls.has(l) ? 'on' : ''}">${l}</i>`).join('')}</div>${cv(c, 'fm-cv-v')}<div class="fm-vprev">${(c.d.termos || []).slice(0, 3).map(t => `<span>${esc(limpa(t.p))}</span>`).join('')}</div>${rodCapa(c)}` },
  bastidor:c => { const lg = c.d.legendas || []; return `<div class="fm-pols">${['f1', 'f2', 'f3'].map((s, q) => `<figure class="fm-pol fm-pol-${q + 1}">${c.foto(s)}${c.E('legendas.' + q, lg[q] || '', 'fm-leg', 'figcaption')}</figure>`).join('')}</div>${cabCapa(c)}${cv(c)}${rodCapa(c)}` },
  documento:c => `${cabCapa(c)}${cv(c, 'fm-cv-doc')}<div class="fm-folha fm-folha-capa"><b class="fm-doc-n">${esc(limpa(c.d.doc || 'Contrato'))}</b><i class="fm-lin"></i><i class="fm-lin"></i><i class="fm-lin c"></i><i class="fm-lin"></i><i class="fm-lin c"></i><span class="fm-carimbo fm-selo">Leia antes de assinar</span></div>${rodCapa(c)}`,
  quiz:c => `${cabCapa(c)}${cv(c, 'fm-cv-q')}<div class="fm-qbts fm-deco"><span>${IC.check} Certo</span><span>${IC.x} Errado</span></div>${rodCapa(c)}`,
  dado:c => { const x = (c.d.dados || [])[0] || {}; return `${c.foto('f1', 'fm-bg')}<div class="fm-veu fm-veu-forte"></div><div class="fm-sobre">${cabCapa(c)}<div class="fm-box fm-area fm-dado-a">${c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span')}${c.T('titulo', c.d.titulo, 'fm-dt')}<div class="fm-dnum"><b class="fm-fit fm-dn">${esc(x.num)}</b><span>${esc(x.un)}</span></div>${c.B('dados.0.t', x.t, 'fm-dtx')}${c.E('dados.0.fonte', x.fonte, 'fm-fonte')}</div>${rodCapa(c)}</div>` }
};

// ---------- telas do miolo ----------
const acoes = `<ul class="fm-acoes"><li>${IC.salva}<span>Salve para consultar depois</span></li><li>${IC.envia}<span>Mande para quem precisa</span></li><li>${IC.resp}<span>Comente a sua dúvida</span></li></ul>`;
const K = {
  topico:(s, c) => { const x = c.d.itens[s.j], p = `itens.${s.j}`, tot = c.d.itens.length, m = s.j % 3, [txt, fonte] = fonteDe(x.d), dd = dadoDe(x.d);
    const marc = `<span class="fm-marc">${s.j + 1} de ${tot}</span>`, fon = fonte ? `<span class="fm-tfonte">${esc(fonte)}</span>` : '';
    if (m === 0) return { h:`${c.foto(['f2', 'f3', 'f1'][Math.floor(s.j / 3) % 3], 'fm-tfoto')}${area(`<div class="fm-tcab">${marc}${c.T(p + '.t', x.t, 'fm-tt')}</div><div class="fm-tcorpo">${c.B(p + '.d', x.d, 'fm-md fm-tmd')}</div>`, 'fm-a-t fm-a-tf')}`, cls:'fm-kt-foto' };
    if (m === 1) return { h:area(`<div class="fm-tcab">${marc}${c.T(p + '.t', x.t, 'fm-tt fm-tt-g')}</div><div class="fm-tbloco">${c.B(p + '.d', fonte ? txt : x.d, 'fm-tbx')}${fon}</div>`, 'fm-a-t fm-a-tb'), cls:'fm-kt-bloco' };
    if (dd) return { h:area(`<div class="fm-tcab">${marc}${c.T(p + '.t', x.t, 'fm-tt')}</div><div class="fm-tdado"><b class="fm-tdn fm-fit">${esc(dd[0])}</b><span>${esc(dd[1])}</span></div><div class="fm-tcorpo">${c.B(p + '.d', x.d, 'fm-md fm-tmd')}</div>`, 'fm-a-t fm-a-td'), cls:'fm-kt-dado' };
    const fr = frases(fonte ? txt : x.d);
    return { h:area(`<div class="fm-tcab">${marc}${c.T(p + '.t', x.t, 'fm-tt fm-tt-g')}</div>${fr.length > 1 && !c.edit ? `<ul class="fm-tlista">${fr.map(f => `<li>${IC.check}<span class="fm-b">${marca(f)}</span></li>`).join('')}</ul>` : `<div class="fm-tfrase">${c.B(p + '.d', fonte ? txt : x.d, 'fm-tfx')}</div>`}${fon}`, 'fm-a-t fm-a-tl'), cls:'fm-kt-lista' } },
  fim:(s, c) => ({ h:area(`${c.T('fim.titulo', c.d.fim?.titulo || 'Salve este post.', 'fm-mt fm-ft')}${c.B('fim.sub', c.d.fim?.sub, 'fm-md')}${acoes}<div class="fm-assin"><b class="fm-nome">${c.N}</b><span class="fm-h">${c.H}</span></div>`, 'fm-a-fim'), cls:'fm-inv' }),
  tweet:(s, c) => { const x = (c.d.posts || [])[s.j] || {}; const tot = (c.d.posts || []).length + (s.so ? 0 : 1);
    return { h:area(`${s.so ? c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span') : ''}${tw(c, x.t, `posts.${s.j}.t`, { foto:!!x.foto, grande:s.so, cont:s.so ? '' : `${s.j + 2}/${tot}` })}`, 'fm-tw-area') } },
  chat:(s, c) => ({ h:`<div class="fm-chat">${chatCab(c)}<div class="fm-box fm-chat-b">${bolhas(c, c.d.telas[s.j], s.j)}</div></div>` }),
  explica:(s, c) => { const x = c.d.explica || {}; return { h:area(`<span class="fm-rotulo">${IC.check}Explicando</span>${c.T('explica.titulo', x.titulo, 'fm-mt')}${c.B('explica.texto', x.texto, 'fm-md')}`, 'fm-a-exp'), cls:'fm-alt' } },
  coluna:(s, c) => { const x = c.d.secoes[s.j]; return { h:area(`<div class="fm-fio-j"></div>${c.T(`secoes.${s.j}.t`, x.t, 'fm-mt')}${c.B(`secoes.${s.j}.d`, x.d, 'fm-md fm-capitular')}`, 'fm-a-col') } },
  check:(s, c) => { const L = (c.d.lista || []).slice(s.j, s.j + s.n);
    return { h:area(`${s.so ? `${c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span')}${c.T('titulo', c.d.titulo, 'fm-mt fm-so-t')}` : c.T('lt', c.d.lt || 'Confira', 'fm-mt')}<ul class="fm-lista">${L.map((x, q) => `<li><i class="fm-cxb"></i>${c.B(`lista.${s.j + q}`, x, '', 'span')}</li>`).join('')}</ul>`, 'fm-a-check') } },
  mito:(s, c) => { const x = c.d.pares[s.j];
    return { h:`<div class="fm-mito-a fm-box">${s.so ? c.T('titulo', c.d.titulo, 'fm-so-t') : ''}<span class="fm-rotulo fm-rx">${IC.x}Mito</span>${c.E(`pares.${s.j}.mito`, x.mito, 'fm-t fm-fit fm-riscado')}</div><div class="fm-mito-b fm-box"><span class="fm-rotulo fm-rv">${IC.check}Verdade</span>${c.B(`pares.${s.j}.verdade`, x.verdade, 'fm-md')}</div>` } },
  ad:(s, c) => { const x = c.d.pares[s.j];
    return { h:area(`${c.T(`pares.${s.j}.t`, x.t, 'fm-mt')}<div class="fm-adc fm-adc-a"><span class="fm-rotulo">${esc(limpa(c.d.rotA || 'Antes'))}</span>${c.B(`pares.${s.j}.antes`, x.antes, 'fm-md')}</div><div class="fm-adseta">${IC.seta}</div><div class="fm-adc fm-adc-b"><span class="fm-rotulo">${esc(limpa(c.d.rotB || 'Depois'))}</span>${c.B(`pares.${s.j}.depois`, x.depois, 'fm-md')}</div>`, 'fm-a-ad') } },
  ou:(s, c) => { const x = c.d.duelos[s.j];
    return { h:area(`${c.T(`duelos.${s.j}.t`, x.t, 'fm-mt')}<div class="fm-ou2"><div>${c.E(`duelos.${s.j}.a`, x.a, 'fm-t fm-fit fm-oun')}${c.B(`duelos.${s.j}.da`, x.da, 'fm-oud')}</div><i class="fm-ou">ou</i><div>${c.E(`duelos.${s.j}.b`, x.b, 'fm-t fm-fit fm-oun')}${c.B(`duelos.${s.j}.db`, x.db, 'fm-oud')}</div></div>`, 'fm-a-ou') } },
  linha:(s, c) => { const L = (c.d.marcos || []).slice(s.j, s.j + s.n);
    return { h:`<div class="fm-trilho fm-deco"></div>${area(`<ol class="fm-marcos">${L.map((x, q) => { const p = `marcos.${s.j + q}`; return `<li><i class="fm-pto"></i>${c.E(p + '.q', x.q, 'fm-mq')}${c.T(p + '.t', x.t, 'fm-mqt')}${c.B(p + '.d', x.d, 'fm-mqd')}</li>` }).join('')}</ol>`, 'fm-a-linha')}` } },
  passo:(s, c) => { const x = c.d.passos[s.j], tot = c.d.passos.length;
    return { h:`${c.foto(['f1', 'f2', 'f3'][s.j % 3], 'fm-pfoto')}<div class="fm-veu fm-veu-t"></div><b class="fm-pnum">${s.j + 1}</b>${area(`<span class="fm-rotulo">Etapa ${s.j + 1} de ${tot}</span>${c.T(`passos.${s.j}.t`, x.t, 'fm-mt')}${c.B(`passos.${s.j}.d`, x.d, 'fm-md')}<div class="fm-prog fm-deco">${Array.from({ length:tot }, (_, q) => `<i class="${q <= s.j ? 'on' : ''}"></i>`).join('')}</div>`, 'fm-a-passo')}`, cls:'fm-sobre-cab' } },
  termo:(s, c) => { const x = c.d.termos[s.j], p = `termos.${s.j}`;
    return { h:area(`${s.so ? c.E('titulo', c.d.titulo, 'fm-rotulo') : ''}${c.E(p + '.p', x.p, 'fm-t fm-fit fm-pal')}<div class="fm-sil">${c.E(p + '.sil', x.sil, '', 'span')}<em>${c.E(p + '.cl', x.cl, '', 'span')}</em></div><div class="fm-def"><b>1</b>${c.B(p + '.def', x.def, 'fm-md')}</div><div class="fm-ex"><span class="fm-rotulo">Na frase</span>${c.B(p + '.ex', x.ex ? `“${x.ex}”` : '', 'fm-exq')}</div>`, 'fm-a-termo') } },
  cx:(s, c) => { const x = c.d.perguntas[s.j], p = `perguntas.${s.j}`;
    return { h:`${c.story ? `${c.foto('f1', 'fm-bg fm-desf')}<div class="fm-veu fm-veu-forte"></div>` : ''}${area(`<div class="fm-stk">${c.foto('f1', 'fm-av fm-stk-av')}<div class="fm-stk-t">${esc(limpa(c.d.rot || 'Pergunta da caixinha'))}</div>${c.E(p + '.q', x.q, 'fm-stk-q fm-fit')}</div><div class="fm-resp"><span class="fm-rotulo">Resposta</span>${c.E(p + '.r', x.r, 'fm-t fm-fit fm-rtx')}</div>`, 'fm-a-cx')}`, cls:c.story ? 'fm-sobre-all' : 'fm-alt' } },
  foto:(s, c) => { const x = c.d.itens[s.j];
    return { h:`<figure class="fm-pol fm-pol-g">${c.foto(['f2', 'f3', 'f1'][s.j % 3])}${c.E(`legendas.${(s.j + 1) % 3}`, (c.d.legendas || [])[(s.j + 1) % 3] || '', 'fm-leg', 'figcaption')}</figure>${area(`${c.T(`itens.${s.j}.t`, x.t, 'fm-mt')}${c.B(`itens.${s.j}.d`, x.d, 'fm-md')}`, 'fm-a-foto')}` } },
  cit:(s, c) => `${c.story ? `<div class="fm-cfoto">${c.foto('f1')}</div>` : ''}<div class="fm-aspas fm-deco">“</div>${area(`${c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span')}${c.E('frase', c.d.frase, 'fm-t fm-fit fm-frase')}`, 'fm-a-cit')}<div class="fm-autor">${c.foto('f1', 'fm-av fm-av-g')}<div>${c.E('autor', c.d.autor || c.N, 'fm-nome')}${c.E('papel', c.d.papel, 'fm-papel')}</div></div>`,
  dado:(s, c) => { const x = c.d.dados[s.j], p = `dados.${s.j}`, comF = s.so || s.j % 2 === 0;
    return { h:`${comF ? `${c.foto(['f1', 'f2', 'f3'][s.j % 3], 'fm-bg')}<div class="fm-veu fm-veu-forte"></div>` : ''}${area(`${s.so ? c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span') : ''}<div class="fm-dnum">${c.E(p + '.num', x.num, 'fm-fit fm-dn', 'b')}${c.E(p + '.un', x.un, '', 'span')}</div>${c.B(p + '.t', x.t, 'fm-dtx')}${c.E(p + '.fonte', x.fonte, 'fm-fonte')}`, 'fm-dado-a')}`, cls:comF ? 'fm-sobre-all' : 'fm-inv' } },
  tab:(s, c) => { const tb = c.d.tab || { cols:[], linhas:[] }, L = tb.linhas.slice(s.j, s.j + s.n), nc = tb.cols.length;
    return { h:area(`${s.so ? `${c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span')}${c.T('titulo', c.d.titulo, 'fm-mt fm-so-t')}` : c.T('titulo', c.d.titulo, 'fm-mt fm-tab-t')}<div class="fm-tabw"><div class="fm-tab" style="grid-template-columns:minmax(0, 1.1fr) repeat(${nc}, minmax(0, 1fr))"><span class="fm-th0"></span>${tb.cols.map((x, q) => c.E(`tab.cols.${q}`, x, 'fm-th fm-b', 'span')).join('')}${L.map((l, q) => { const p = `tab.linhas.${s.j + q}`; return `${c.E(p + '.r', l.r, 'fm-tr fm-b', 'span')}${l.v.map((x, w) => c.E(`${p}.v.${w}`, x, 'fm-td fm-b', 'span')).join('')}` }).join('')}</div></div>`, 'fm-a-tab' + (nc > 2 ? ' fm-tab3' : '')) } },
  curio:(s, c) => { const x = c.d.fatos[s.j];
    return { h:area(`<div class="fm-sab"><span class="fm-sab-r">Você sabia?</span></div>${c.T(`fatos.${s.j}.t`, x.t, 'fm-mt')}${c.B(`fatos.${s.j}.d`, x.d, 'fm-md')}`, 'fm-a-sab'), cls:s.j % 2 ? 'fm-alt' : '' } },
  faq:(s, c) => { const L = (c.d.faq || []).slice(s.j, s.j + s.n);
    return { h:area(L.map((x, q) => { const p = `faq.${s.j + q}`; return `<div class="fm-qa"><div class="fm-qq"><b>P.</b>${c.E(p + '.q', x.q, 'fm-t fm-fit')}</div><div class="fm-qr"><b>R.</b>${c.B(p + '.r', x.r, '')}</div></div>` }).join(''), 'fm-a-faq') } },
  clausula:(s, c) => { const x = c.d.clausulas[s.j], p = `clausulas.${s.j}`;
    return { h:area(`<div class="fm-folha"><header><span>${esc(limpa(c.d.doc || 'Contrato'))}</span><span>fl. ${s.j + 2}</span></header>${c.E(p + '.n', x.n, 'fm-cl-n')}${c.B(p + '.t', x.t, 'fm-cl-t')}<div class="fm-nota-m"><svg class="fm-seta-m" viewBox="0 0 60 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M50 36C44 18 30 8 10 6"/><path d="M18 1L9 6l7 8"/></svg>${c.E(p + '.nota', x.nota, 'fm-manu fm-b')}</div></div>`, 'fm-a-doc') } },
  no:(s, c) => { const x = c.d.nos[s.j], p = `nos.${s.j}`;
    return { h:area(`${s.so ? `${c.E('tag', c.d.tag || c.d.area, 'fm-tag', 'span')}${c.T('titulo', c.d.titulo, 'fm-mt fm-so-t')}` : `<span class="fm-rotulo">Pergunta ${s.j + 1}</span>`}<div class="fm-nq">${c.E(p + '.q', x.q, 'fm-t fm-fit')}</div><svg class="fm-nlig" viewBox="0 0 400 46" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M200 0V16 M100 46V16H300V46"/></svg><div class="fm-nr"><div><span class="fm-nrot">Sim</span>${c.B(p + '.sim', x.sim, '')}</div><div><span class="fm-nrot">Não</span>${c.B(p + '.nao', x.nao, '')}</div></div>`, 'fm-a-no') } },
  dep:(s, c) => { const x = c.d.deps[s.j], p = `deps.${s.j}`;
    return { h:area(`${s.so ? `<span class="fm-rotulo">${esc(FMT.depoimento.selo)}</span>` : ''}<div class="fm-aspas2">“</div>${c.E(p + '.frase', x.frase, 'fm-t fm-fit fm-dfr')}<div class="fm-quem"><i class="fm-mono">${esc(iniciais(x.quem))}</i>${c.E(p + '.quem', x.quem, '', 'span')}</div>${c.E('nota', c.d.nota || NOTA_DEP, 'fm-nota')}`, 'fm-a-dep'), cls:s.j % 2 ? 'fm-alt' : '' } },
  live:(s, c) => `<div class="fm-lfoto">${c.foto('f1')}</div><div class="fm-lbox"><span class="fm-aovivo"><i></i>${esc(FMT.live.selo)}</span><div class="fm-ldata">${c.E('dia', c.d.dia, 'fm-ldia', 'b')}<div>${c.E('mes', c.d.mes, 'fm-lmes', 'span')}${c.E('sem', c.d.sem, '', 'span')}</div></div><div class="fm-lhora">${IC.rel}${c.E('hora', c.d.hora, '', 'span')}</div></div>${area(`${c.T('titulo', c.d.titulo, 'fm-mt fm-lt')}<div class="fm-lcom">com <b class="fm-nome">${c.N}</b></div>${c.E('onde', c.d.onde, 'fm-lon')}<div class="fm-lcta">${IC.sino}${c.E('cta', c.d.cta || 'Ative o lembrete', '', 'span')}</div>`, 'fm-a-live')}`,
  cal:(s, c) => { const a = +c.d.ano || new Date().getFullYear(), m = Math.min(12, Math.max(1, +c.d.mes || 1)), ini = new Date(a, m - 1, 1).getDay(), dias = new Date(a, m, 0).getDate();
    const ev = c.d.eventos || [], marc = new Set(ev.map(e => +e.dia)), MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'][m - 1];
    const cel = [...Array(ini).fill('<i></i>'), ...Array.from({ length:dias }, (_, q) => `<i class="${marc.has(q + 1) ? 'on' : ''}">${q + 1}</i>`)];
    return `${area(`<div class="fm-calh">${c.T('titulo', c.d.titulo || `Agenda de ${MES}`, 'fm-mt')}<span>${MES} ${a}</span></div><div class="fm-cal"><b>D</b><b>S</b><b>T</b><b>Q</b><b>Q</b><b>S</b><b>S</b>${cel.join('')}</div><ul class="fm-ev">${ev.map((e, q) => `<li><b>${pad(e.dia)}</b>${c.B(`eventos.${q}.t`, e.t, '', 'span')}</li>`).join('')}</ul>`, 'fm-a-cal')}` },
  qz:(s, c) => { const x = c.d.qs[s.j]; return { h:area(`<span class="fm-rotulo">Afirmação ${s.j + 1} de ${c.d.qs.length}</span>${c.E(`qs.${s.j}.af`, `“${x.af}”`, 'fm-t fm-fit fm-qaf')}<div class="fm-qbts"><span>${IC.check} Certo</span><span>${IC.x} Errado</span></div><p class="fm-qdica fm-b">Pense e arraste para ver a resposta.</p>`, 'fm-a-qz') } },
  qr:(s, c) => { const x = c.d.qs[s.j]; return { h:area(`<span class="fm-carimbo fm-selo ${x.ok ? 'ok' : 'no'}">${x.ok ? IC.check + 'Certo' : IC.x + 'Errado'}</span>${c.E(`qs.${s.j}.af`, x.af, 'fm-qaf2')}${c.B(`qs.${s.j}.r`, x.r, 'fm-md')}`, 'fm-a-qr'), cls:'fm-inv' } }
};

// ---------- ajuste automático ----------
// Aplica --tk uma vez e reduz títulos (e, no limite, o texto) até nada estourar a caixa. Se não couber, marca data-estouro="1".
function ajusta(raiz) {
  const sls = raiz.classList?.contains('fm') ? [raiz] : [...raiz.querySelectorAll('.mx.fm')];
  sls.forEach(sl => {
    // conversa na capa: como na tela do celular, as mensagens mais antigas saem por cima quando não cabem
    sl.querySelectorAll('.fm-rola').forEach(r => { [...r.children].forEach(b => b.style.display = ''); const bs = [...r.children]; for (let q = 0; q < bs.length - 1 && r.scrollHeight > r.clientHeight + 1; q++) bs[q].style.display = 'none' });
    const tk = parseFloat(sl.style.getPropertyValue('--tk')) || 1;
    const fits = [...sl.querySelectorAll('.fm-fit')], bs = [...sl.querySelectorAll('.fm-b')];
    [...fits, ...bs].forEach(t => { if (!t.dataset.fs) t.dataset.fs = parseFloat(getComputedStyle(t).fontSize); t.style.fontSize = t.dataset.fs * (t.classList.contains('fm-fit') ? tk : 1) + 'px' });
    const caixas = [...sl.querySelectorAll('.fm-box')];
    const estoura = b => { const r = b.getBoundingClientRect(), k = r.width / (b.offsetWidth || 1) || 1;
      if (b.scrollHeight > b.clientHeight + 2 && getComputedStyle(b).overflowY !== 'visible') return true;
      return [...b.querySelectorAll(':scope > *, .fm-fit')].some(f => { const q = f.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 2 * k || q.top < r.top - 2 * k || q.right > r.right + 3 * k || q.left < r.left - 3 * k) }) };
    const largo = t => t.scrollWidth > t.clientWidth + 2;
    const ruim = () => { const s = new Set(fits.filter(largo)); caixas.filter(estoura).forEach(b => b.querySelectorAll('.fm-fit').forEach(t => s.add(t))); return s };
    for (let n = 0, r; n < 48 && (r = ruim()).size; n++) {
      let mexeu = false;
      r.forEach(t => { const fs = parseFloat(t.style.fontSize), min = t.dataset.fs * .4; if (fs * .94 >= min) { t.style.fontSize = fs * .94 + 'px'; mexeu = true } });
      if (!mexeu) { const b = bs.filter(t => parseFloat(t.style.fontSize) * .95 >= Math.max(11.5, t.dataset.fs * .72)); if (!b.length) break; b.forEach(t => t.style.fontSize = parseFloat(t.style.fontSize) * .95 + 'px') }
    }
    if (fits.some(largo) || caixas.some(estoura)) sl.dataset.estouro = '1'; else delete sl.dataset.estouro;
  });
}

// ---------- peça do cronograma → dados do modelo ----------
function dePeca(tid, p) {
  const T = tplDe(tid), d = JSON.parse(JSON.stringify(PACKS[T.id] || {})), [a, b] = p.partes || [p.titulo, ''];
  const titulo = b ? `${a} *${b}*` : (p.titulo || '');
  Object.assign(d, { area:p.area || d.area, tag:p.area || d.tag, titulo, sub:p.pilar || '' });
  const tl = (p.telas || []).slice(1), meio = tl.length > 1 ? tl.slice(0, -1) : [], ult = tl.length > 1 ? tl[tl.length - 1] : null;
  const it = meio.map(t => ({ t:t.titulo || t.rot || '', d:t.texto || '' })).filter(x => x.t || x.d);
  if (it.length) {
    const M = { livre:() => d.itens = it, checklist:() => d.lista = it.map(x => x.t), faq:() => d.faq = it.map(x => ({ q:x.t, r:x.d })), passos:() => d.passos = it,
      sabia:() => d.fatos = it, prazos:() => d.marcos = it.map((x, i) => ({ q:`Etapa ${i + 1}`, t:x.t, d:x.d })), fio:() => d.posts = it.map(x => ({ t:x.d ? `${x.t} ${x.d}` : x.t })),
      manchete:() => d.secoes = it, bastidor:() => d.itens = it, verbete:() => d.termos = it.map(x => ({ p:x.t, sil:'', cl:'', def:x.d, ex:'' })),
      caixinha:() => d.perguntas = it.map(x => ({ q:x.t, r:x.d })), mito:() => d.pares = it.map(x => ({ mito:x.t, verdade:x.d })) };
    (M[T.f] || (() => {}))();
  }
  if (ult) d.fim = { titulo:ult.titulo || d.fim?.titulo, sub:ult.texto || '' };
  if (T.f === 'fio' && T.tipo === 'unica') d.posts = [{ t:titulo }];
  return d;
}

const FAMILIAS = [...new Set(IDT.flatMap(i => i.f.fam))];
const urlDe = fams => 'https://fonts.googleapis.com/css2?' + fams.map(f => 'family=' + FAM[f]).join('&') + '&display=swap';
const FONTES_URL = urlDe(FAMILIAS);
const fontesDe = idt => urlDe(idt.f.fam);
const HL = ['italico', 'sublinhado', 'caixa', 'marcatexto', 'cor'];
const CAMPOS_COR = [['bg', 'Fundo'], ['cbg', 'Fundo da capa'], ['ac', 'Destaque'], ['ac2', 'Destaque 2']];
return { nome:'Formatos', IDT, PACKS, TPL, CAPAS, FMT, slides, ajusta, dePeca, comCores, FONTES_URL, FAMILIAS, FAM, fontesDe, HL, temFoto:true, CAMPOS_COR };
})();
