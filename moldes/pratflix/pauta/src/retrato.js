// Pauta · Coleção Retrato: 16 identidades centradas na foto e 16 composições de capa (foto de fundo, ao lado do texto ou separada).
// Slides 540×675 (feed) e 540×960 (stories), exportados em 2×. Margem lateral mínima de 34 px (68 px no 1080); stories com
// zonas livres de 118 px no topo e 196 px na base. *palavra* = destaque; _trecho_ = negrito. Classes sempre com o prefixo .rt
// Sem foto enviada, entram placeholders desenhados (nunca fotos pessoais no repositório).
window.RETRATO = (() => {
const SER = "Georgia, 'Times New Roman', serif", SAN = 'Arial, Helvetica, sans-serif', MON = "'Courier New', monospace";
const f_ = n => `'${n}', `;
const FAM = {
  'Bodoni Moda':'Bodoni+Moda:ital,wght@0,400;0,600;1,400;1,600', 'Jost':'Jost:wght@400;500;600', 'DM Mono':'DM+Mono:wght@400;500',
  'Italiana':'Italiana', 'Manrope':'Manrope:wght@400;600;800', 'Archivo':'Archivo:wght@400;600;800', 'IBM Plex Mono':'IBM+Plex+Mono:wght@400;500',
  'DM Serif Display':'DM+Serif+Display:ital@0;1', 'Source Serif 4':'Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400',
  'Bebas Neue':'Bebas+Neue', 'Inter':'Inter:wght@400;500;600;700', 'Inter Tight':'Inter+Tight:wght@500;700;800',
  'Cormorant Garamond':'Cormorant+Garamond:ital,wght@0,500;0,600;1,500', 'Montserrat':'Montserrat:wght@400;500;600',
  'Archivo Black':'Archivo+Black', 'Space Grotesk':'Space+Grotesk:wght@400;500;700', 'Space Mono':'Space+Mono:wght@400;700',
  'Oswald':'Oswald:wght@500;600;700', 'IBM Plex Serif':'IBM+Plex+Serif:ital,wght@0,400;1,400', 'Syne':'Syne:wght@700;800', 'DM Sans':'DM+Sans:wght@400;500;700',
  'Gloock':'Gloock', 'Hanken Grotesk':'Hanken+Grotesk:wght@400;500;700', 'Young Serif':'Young+Serif', 'Outfit':'Outfit:wght@400;500;700',
  'Instrument Serif':'Instrument+Serif:ital@0;1', 'Instrument Sans':'Instrument+Sans:wght@400;500;600', 'Marcellus':'Marcellus', 'Karla':'Karla:wght@400;500;700',
  'JetBrains Mono':'JetBrains+Mono:wght@400;500', 'Spectral':'Spectral:ital,wght@0,400;0,600;1,400', 'Public Sans':'Public+Sans:wght@400;600'
};
// c: bg (miolo), sf (cartões), ink, mu, ac (destaque), ac2, on (texto sobre o destaque), cbg (fundo da capa), cink (texto da capa)
// f: t títulos, b texto, s segunda voz (itálico), n rótulos mono; tw/tt/tl/lh/k/it; fam = famílias a carregar
// trat = tratamento da foto; orn = enfeite da identidade; capa = composição preferida
const F = (t, b, o = {}) => ({ t, b, s:o.s || t, n:o.n || MON, tw:o.tw ?? 700, tt:o.tt || 'none', tl:o.tl || '-.02em', lh:o.lh ?? 1, k:o.k ?? 1, it:!!o.it, fam:o.fam || [] });
const V = (id, nome, desc, ideal, c, f, hl, trat, orn, capa, ex) => ({ id, nome, desc, ideal, c, f, hl, trat, orn, capa, ex });
const IDT = [
  V('capa-revista', 'Capa de Revista', 'Bodoni de revista de moda, papel creme e vermelho de capa; a foto é a estrela.', ['familia', 'sucessoes', 'carreira', 'civel'],
    { bg:'#F4EFE7', sf:'#FFFFFF', ink:'#151311', mu:'#6A625A', ac:'#B3342B', ac2:'#D9CBB8', on:'#FFFFFF', cbg:'#F4EFE7', cink:'#151311' },
    F(f_('Bodoni Moda') + SER, f_('Jost') + SAN, { n:f_('DM Mono') + MON, tw:400, tl:'-.025em', lh:.98, k:1.06, fam:['Bodoni Moda', 'Jost', 'DM Mono'] }), 'italico', 'nat', 'fio', 'fundo',
    { tag:'Família', titulo:'O acordo que *protege* os filhos', sub:'Guarda, convivência e pensão decididas antes da briga.' }),
  V('atelier-moda', 'Atelier', 'Moda minimalista: Italiana fina, rosa-pó e preto; muito respiro em volta da foto.', ['familia', 'consumidor', 'digital', 'carreira'],
    { bg:'#F3E7E2', sf:'#FFFFFF', ink:'#141414', mu:'#6E5E59', ac:'#141414', ac2:'#D8B9AE', on:'#F3E7E2', cbg:'#F3E7E2', cink:'#141414' },
    F(f_('Italiana') + SER, f_('Manrope') + SAN, { n:f_('DM Mono') + MON, tw:400, tt:'uppercase', tl:'.02em', lh:1.02, k:1.02, fam:['Italiana', 'Manrope', 'DM Mono'] }), 'sublinhado', 'suave', 'marcas', 'arco',
    { tag:'Direito Digital', titulo:'Sua imagem *tem dono*', sub:'Usaram sua foto sem pedir? Isso tem nome e tem remédio.' }),
  V('concreto', 'Concreto', 'Arquitetura: cinza de concreto, grotesca pesada, rótulos técnicos e laranja de obra.', ['imobiliario', 'empresarial', 'extrajudicial', 'publico'],
    { bg:'#DAD8D3', sf:'#ECEBE7', ink:'#1A1A1A', mu:'#5C5A55', ac:'#E4572E', ac2:'#9C9890', on:'#FFFFFF', cbg:'#DAD8D3', cink:'#1A1A1A' },
    F(f_('Archivo') + SAN, f_('Archivo') + SAN, { n:f_('IBM Plex Mono') + MON, tw:800, tl:'-.045em', lh:.94, fam:['Archivo', 'IBM Plex Mono'] }), 'cor', 'pb', 'grade', 'split',
    { tag:'Imobiliário', titulo:'Planta aprovada *não é* obra regular', sub:'O que conferir antes de assinar a compra na planta.' }),
  V('primeira-pagina', 'Primeira Página', 'Jornal de domingo: serifa de manchete, papel-jornal, fio duplo e legenda de foto.', ['publico', 'criminal', 'trabalho', 'tributario'],
    { bg:'#EEEBE3', sf:'#F8F6F0', ink:'#111111', mu:'#58554E', ac:'#B01E2D', ac2:'#C9C3B6', on:'#FFFFFF', cbg:'#EEEBE3', cink:'#111111' },
    F(f_('DM Serif Display') + SER, f_('Source Serif 4') + SER, { n:f_('IBM Plex Mono') + MON, tw:400, tl:'-.015em', lh:1, k:1.02, fam:['DM Serif Display', 'Source Serif 4', 'IBM Plex Mono'] }), 'caixa', 'pb', 'fio', 'revista',
    { tag:'Trabalhista', titulo:'Hora extra *sem registro* também se prova', sub:'Mensagens, testemunhas e o ponto do colega contam.' }),
  V('sessao-cinema', 'Sessão de Cinema', 'Cartaz de filme: preto, âmbar e tipo condensado, com faixas de cinema na foto.', ['criminal', 'digital', 'carreira', 'consumidor'],
    { bg:'#0D0D0E', sf:'#1A1A1C', ink:'#EDE6D6', mu:'#A79F90', ac:'#E8B04B', ac2:'#4A4640', on:'#0D0D0E', cbg:'#0D0D0E', cink:'#EDE6D6' },
    F(f_('Bebas Neue') + 'Impact, sans-serif', f_('Inter') + SAN, { n:f_('Space Mono') + MON, tw:400, tt:'uppercase', tl:'.01em', lh:.92, k:1.18, fam:['Bebas Neue', 'Inter', 'Space Mono'] }), 'cor', 'frio', 'barra', 'fundo',
    { tag:'Criminal', titulo:'Prisão em flagrante: *as primeiras 24 horas*', sub:'O que a família pode e deve fazer enquanto espera.' }),
  V('grade-suica', 'Grade Suíça', 'Minimal suíço: branco, preto, um quadrado vermelho e tudo alinhado numa grade.', ['empresarial', 'tributario', 'digital', 'bancario'],
    { bg:'#FFFFFF', sf:'#F2F2F2', ink:'#0F0F0F', mu:'#5E5E5E', ac:'#E30613', ac2:'#D9D9D9', on:'#FFFFFF', cbg:'#FFFFFF', cink:'#0F0F0F' },
    F(f_('Inter Tight') + SAN, f_('Inter') + SAN, { n:f_('IBM Plex Mono') + MON, tw:700, tl:'-.045em', lh:.96, fam:['Inter Tight', 'Inter', 'IBM Plex Mono'] }), 'cor', 'pb', 'ponto', 'lado',
    { tag:'Tributário', titulo:'Três sinais de que *você paga imposto demais*', sub:'Rever o regime pode valer mais que qualquer desconto.' }),
  V('bordo', 'Bordô', 'Luxo discreto: bordô profundo, osso e Cormorant; moldura fina e foto quente.', ['sucessoes', 'empresarial', 'familia', 'imobiliario'],
    { bg:'#F2EBE1', sf:'#FBF7F1', ink:'#2A1416', mu:'#735E58', ac:'#7A1F2B', ac2:'#D9B88F', on:'#F2EBE1', cbg:'#3A0F14', cink:'#EFE4D3' },
    F(f_('Cormorant Garamond') + SER, f_('Montserrat') + SAN, { n:f_('DM Mono') + MON, tw:600, tl:'-.01em', lh:1, k:1.14, fam:['Cormorant Garamond', 'Montserrat', 'DM Mono'] }), 'italico', 'quente', 'quadro', 'janela',
    { tag:'Sucessões', titulo:'Herança sem inventário *demorado*', sub:'Planejar hoje é poupar a família de anos de espera.' }),
  V('pop-cor', 'Pop', 'Pop gráfico: amarelo-limão, rosa e preto, sombra chapada atrás da foto.', ['consumidor', 'carreira', 'digital', 'trabalho'],
    { bg:'#FFE24A', sf:'#FFFFFF', ink:'#121212', mu:'#4A4320', ac:'#FF4F8B', ac2:'#121212', on:'#121212', cbg:'#FFE24A', cink:'#121212' },
    F(f_('Archivo Black') + 'Impact, sans-serif', f_('Space Grotesk') + SAN, { n:f_('Space Mono') + MON, tw:400, tt:'uppercase', tl:'-.02em', lh:.92, fam:['Archivo Black', 'Space Grotesk', 'Space Mono'] }), 'caixa', 'nat', 'sombra', 'recorte',
    { tag:'Consumidor', titulo:'Cobrança indevida? *Devolve em dobro*', sub:'O que diz o Código e como pedir sem entrar na justiça.' }),
  V('documental', 'Documental', 'Fotojornalismo em preto e branco: foto dura, legenda técnica e um vermelho de marcação.', ['criminal', 'trabalho', 'publico', 'previdenciario'],
    { bg:'#EDEDEB', sf:'#FFFFFF', ink:'#121212', mu:'#5A5A58', ac:'#D7263D', ac2:'#8E8E8A', on:'#FFFFFF', cbg:'#161616', cink:'#F1F1EF' },
    F(f_('Oswald') + 'Impact, sans-serif', f_('IBM Plex Serif') + SER, { s:f_('IBM Plex Serif') + SER, n:f_('IBM Plex Mono') + MON, tw:600, tt:'uppercase', tl:'0', lh:1, k:1.04, fam:['Oswald', 'IBM Plex Serif', 'IBM Plex Mono'] }), 'cor', 'pb', 'coord', 'filme',
    { tag:'Previdenciário', titulo:'Trabalhou na roça? *Isso conta* para aposentar', sub:'Como provar os anos de trabalho rural no INSS.' }),
  V('duotom-coral', 'Duotom Coral', 'Foto em duas cores, coral e índigo-noite, com grotesca larga.', ['carreira', 'familia', 'digital', 'trabalho'],
    { bg:'#F6EDE6', sf:'#FFFFFF', ink:'#1A1446', mu:'#5E5874', ac:'#FF6B4A', ac2:'#F3B9A6', on:'#1A1446', cbg:'#1A1446', cink:'#F6EDE6' },
    F(f_('Syne') + SAN, f_('DM Sans') + SAN, { n:f_('DM Mono') + MON, tw:800, tl:'-.035em', lh:.96, fam:['Syne', 'DM Sans', 'DM Mono'] }), 'cor', 'duo', 'ponto', 'pb',
    { tag:'Carreira', titulo:'Passou na OAB? *O primeiro ano* começa assim', sub:'Cinco decisões que pesam mais que o primeiro cliente.' }),
  V('galeria', 'Galeria', 'Parede de museu: branco quente, azul Klein e a etiqueta de obra ao lado da foto.', ['civel', 'sucessoes', 'empresarial', 'digital'],
    { bg:'#F7F6F2', sf:'#FFFFFF', ink:'#202020', mu:'#67655F', ac:'#2340D8', ac2:'#DCDAD3', on:'#FFFFFF', cbg:'#F7F6F2', cink:'#202020' },
    F(f_('Gloock') + SER, f_('Hanken Grotesk') + SAN, { n:f_('DM Mono') + MON, tw:400, tl:'-.02em', lh:1.02, k:1.04, fam:['Gloock', 'Hanken Grotesk', 'DM Mono'] }), 'cor', 'nat', 'etiqueta', 'selo',
    { tag:'Direito Autoral', titulo:'Obra encomendada: *de quem é* o direito?', sub:'Contrato mal escrito deixa o autor sem nada.' }),
  V('terracota', 'Terracota', 'Mediterrâneo: barro, areia e serifa robusta; luz quente de fim de tarde.', ['imobiliario', 'familia', 'previdenciario', 'saude'],
    { bg:'#EFE3D3', sf:'#F8F0E6', ink:'#2A1D16', mu:'#6E5A4C', ac:'#B5522F', ac2:'#D9B99A', on:'#FFF6EC', cbg:'#EFE3D3', cink:'#2A1D16' },
    F(f_('Young Serif') + SER, f_('Outfit') + SAN, { n:f_('DM Mono') + MON, tw:400, tl:'-.02em', lh:1.02, k:1.02, fam:['Young Serif', 'Outfit', 'DM Mono'] }), 'cor', 'quente', 'marcas', 'circulo',
    { tag:'Imobiliário', titulo:'Usucapião: *a casa* pode ser sua', sub:'Tempo de posse, boa-fé e os documentos que provam.' }),
  V('noturno', 'Noturno', 'Clube de jazz: azul-noite, creme e laranja de luminária; serifa fina em itálico.', ['criminal', 'familia', 'carreira', 'sucessoes'],
    { bg:'#0F1B2D', sf:'#17263C', ink:'#F0E9DD', mu:'#A9B0BC', ac:'#F2A65A', ac2:'#3A4D68', on:'#0F1B2D', cbg:'#0F1B2D', cink:'#F0E9DD' },
    F(f_('Instrument Serif') + SER, f_('Instrument Sans') + SAN, { n:f_('JetBrains Mono') + MON, tw:400, tl:'-.02em', lh:.98, k:1.12, fam:['Instrument Serif', 'Instrument Sans', 'JetBrains Mono'] }), 'italico', 'frio', 'quadro', 'caixa',
    { tag:'Família', titulo:'Divórcio pode ser *feito em cartório*', sub:'Sem filhos menores e em acordo, sai em poucos dias.' }),
  V('botanico', 'Botânico', 'Herbário: verde-sálvia, serifa clássica e um ramo desenhado à margem.', ['saude', 'previdenciario', 'familia', 'sucessoes'],
    { bg:'#DFE5D7', sf:'#F2F5EE', ink:'#1F2A1E', mu:'#56634F', ac:'#4C6B3C', ac2:'#B9C7A8', on:'#F2F5EE', cbg:'#DFE5D7', cink:'#1F2A1E' },
    F(f_('Marcellus') + SER, f_('Karla') + SAN, { n:f_('DM Mono') + MON, tw:400, tl:'0', lh:1.04, k:1.02, fam:['Marcellus', 'Karla', 'DM Mono'] }), 'sublinhado', 'suave', 'folha', 'polaroide',
    { tag:'Direito à Saúde', titulo:'O plano negou? *Remédio* tem prazo', sub:'Urgência não espera: veja o que pedir e a quem.' }),
  V('laboratorio', 'Laboratório', 'Startup jurídica: off-white, azul elétrico, grotesca técnica e coordenadas em mono.', ['digital', 'empresarial', 'bancario', 'tributario'],
    { bg:'#F2F2EE', sf:'#FFFFFF', ink:'#0D0D0D', mu:'#5B5B57', ac:'#1E5EFF', ac2:'#C6F432', on:'#FFFFFF', cbg:'#F2F2EE', cink:'#0D0D0D' },
    F(f_('Space Grotesk') + SAN, f_('Space Grotesk') + SAN, { n:f_('JetBrains Mono') + MON, tw:700, tl:'-.04em', lh:.98, fam:['Space Grotesk', 'JetBrains Mono'] }), 'marcatexto', 'frio', 'coord', 'mosaico',
    { tag:'LGPD', titulo:'Sua startup precisa de *um encarregado*?', sub:'Quem é o DPO, quando é obrigatório e quanto custa errar.' }),
  V('tribuna', 'Tribuna', 'Jurídico contemporâneo: marfim, tinta azul-noite e vinho; serifa de livro e muito ar.', ['civel', 'publico', 'bancario', 'extrajudicial'],
    { bg:'#F5F1EA', sf:'#FFFFFF', ink:'#1C2230', mu:'#5E6170', ac:'#7A2E2E', ac2:'#CFC6B8', on:'#FFFFFF', cbg:'#1C2230', cink:'#F5F1EA' },
    F(f_('Spectral') + SER, f_('Public Sans') + SAN, { n:f_('IBM Plex Mono') + MON, tw:400, tl:'-.02em', lh:1.02, k:1.06, fam:['Spectral', 'Public Sans', 'IBM Plex Mono'] }), 'italico', 'nat', 'fio', 'faixa',
    { tag:'Bancário', titulo:'Juros abusivos: *quando* dá para revisar', sub:'A taxa média do Banco Central é o ponto de partida.' })
];

// Composições da capa: [chave, nome, grupo] (grupo: fundo = foto atrás do texto, lado = foto ao lado, separado = foto num bloco próprio).
// A ordem intercala os grupos, para que capas vizinhas no automático não se pareçam.
const CAPAS = [
  ['fundo', 'Foto de fundo', 'fundo'], ['lado', 'Foto à esquerda', 'lado'], ['revista', 'Página de revista', 'separado'], ['caixa', 'Fundo com caixa', 'fundo'],
  ['split', 'Foto à direita 40/60', 'lado'], ['faixa', 'Faixa em cima', 'separado'], ['pb', 'Duotom de fundo', 'fundo'], ['arco', 'Arco', 'lado'],
  ['circulo', 'Círculo', 'separado'], ['janela', 'Moldura', 'fundo'], ['selo', 'Foto selo', 'lado'], ['polaroide', 'Polaroide', 'separado'],
  ['recorte', 'Recorte com contorno', 'lado'], ['filme', 'Tira de filme', 'separado'], ['mosaico', 'Mosaico', 'separado'], ['rodape', 'Faixa embaixo', 'separado']
];
const CAPA_ID = CAPAS.map(x => x[0]);

const PACKS = {
  r1:{ area:'', tag:'', titulo:'', sub:'', legenda:'', itens:[{ t:'O que diz a lei', d:'A regra geral, em linguagem simples, com o artigo que a sustenta.' }, { t:'Na prática', d:'Um exemplo fictício de como isso aparece no dia a dia.' }, { t:'O erro mais comum', d:'Deixar para depois. Prazo e prova se perdem em silêncio.' }, { t:'O que fazer agora', d:'Guarde documentos, peça tudo por escrito e anote as datas.' }], fim:{ titulo:'Salve para consultar quando precisar.', sub:'E mande para quem precisa saber disso hoje.' } },
  r2:{ area:'', tag:'', titulo:'', sub:'', legenda:'', frase:'O que não está escrito vira a sua palavra contra a do outro.', autor:'Regra de ouro dos contratos', lt:'Separe antes de tudo', lista:['Documento com foto e CPF', 'Comprovante de residência', 'Contratos e recibos', 'Prints e mensagens', 'Protocolos de atendimento'], num:'5', un:'anos', dado:'é o prazo para pedir reparação por defeito de produto ou serviço.', fonte:'CDC, art. 27', fim:{ titulo:'Qual item você não tinha?', sub:'Conte aqui nos comentários.' } },
  r3:{ area:'', tag:'', titulo:'', sub:'', legenda:'', passos:[{ t:'Reúna os documentos', d:'RG, CPF, comprovantes e tudo o que prova o que você alega.' }, { t:'Registre o pedido', d:'Por escrito, com protocolo. Pedido verbal não conta prazo.' }, { t:'Acompanhe o prazo', d:'Anote a data. Sem resposta, há caminho administrativo e judicial.' }], fim:{ titulo:'Salve o passo a passo.', sub:'Na hora de usar, ele vai estar aqui.' } },
  r4:{ area:'', tag:'', titulo:'', sub:'', legenda:'' },
  r5:{ area:'', tag:'', titulo:'', sub:'', frase:'Prazo perdido não se recupera. Direito sem prova não se sustenta.', autor:'Anote e guarde' },
  r6:{ area:'', tag:'', titulo:'', sub:'', legenda:'' },
  r7:{ area:'', tag:'', titulo:'', sub:'', legenda:'', itens:[{ t:'O que diz a lei', d:'A regra geral, em linguagem simples, com o artigo que a sustenta.' }], lt:'Tenha em mãos', lista:['Documento com foto', 'Comprovantes', 'Prints das conversas', 'Protocolos'], fim:{ titulo:'Ficou com dúvida?', sub:'Responda a caixinha que eu explico.' } }
};
const TPL = [
  { id:'r1', grupo:'carrossel', tipo:'carrossel', nome:'Carrossel Retrato', desc:'Capa com foto, 4 tópicos com a foto em lugares diferentes e fechamento com retrato.' },
  { id:'r2', grupo:'carrossel', tipo:'carrossel', nome:'Perfil, lista e dado', desc:'Capa, frase com retrato, lista para salvar, número em destaque e fechamento.' },
  { id:'r3', grupo:'carrossel', tipo:'carrossel', nome:'Passo a passo com foto', desc:'Capa, 3 etapas alternando foto e texto e fechamento.' },
  { id:'r4', grupo:'unica', tipo:'unica', nome:'Tela única com foto', desc:'A capa escolhida como post único.' },
  { id:'r5', grupo:'unica', tipo:'unica', nome:'Citação com retrato', desc:'Uma frase curta ao lado de um retrato grande.' },
  { id:'r6', grupo:'stories', tipo:'stories', nome:'Capa de stories', desc:'A composição em 9:16, com as zonas livres do Instagram.' },
  { id:'r7', grupo:'stories', tipo:'stories', nome:'Sequência de stories', desc:'Capa, tópico com foto, lista e fechamento em 9:16.' }
];

/* ---------- utilidades ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const limpa = s => String(s ?? '').replace(/\*(.+?)\*/g, '$1').replace(/_(.+?)_/g, '$1');
const marca = s => esc(s).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>').replace(/_(.+?)_/g, '<b>$1</b>').replace(/\n/g, '<br>');
const pad = n => String(n).padStart(2, '0');
const rgb = c => { let h = String(c || '#808080').replace('#', ''); if (h.length === 3) h = [...h].map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) || 0) };
const lum = c => { const [r, g, b] = rgb(c).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * r + .7152 * g + .0722 * b };
const ctr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) };
const melhor = (fundo, ops, min) => ops.find(o => o && ctr(o, fundo) >= min) || ops.filter(Boolean).reduce((m, o) => ctr(o, fundo) > ctr(m, fundo) ? o : m, '#FFFFFF');
const P_ = (d, w = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const IC = { seta:P_('M4 12h16 M14 6l6 6-6 6', 2), salva:P_('M6 3h12v18l-6-4-6 4z'), envia:P_('M22 2L11 13 M22 2l-7 20-4-9-9-4z'), fala:P_('M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'), ok:P_('M5 12l4 4L19 6', 2.4) };

function vars(idt) {
  const c = idt.c, f = idt.f, tons = [c.ink, c.cbg, c.bg, c.cink].filter(Boolean);
  const dk = tons.reduce((m, x) => lum(x) < lum(m) ? x : m), lt = [c.bg, c.cink, c.sf, c.cbg, '#F7F4EE'].reduce((m, x) => lum(x) > lum(m) ? x : m);
  const vt = lum(lt) > .6 ? lt : '#F7F4EE', dkv = lum(dk) < .06 ? dk : '#121212';
  const hc = melhor(c.cbg, [c.ac, c.ac2, c.cink], 3), hm = melhor(c.bg, [c.ac, c.ac2, c.ink], 3), hf = melhor(dkv, [c.ac, c.ac2, vt], 3.2);
  const duo = lum(c.ac) > .12 ? c.ac : c.ac2;
  return `--bg:${c.bg};--sf:${c.sf};--ink:${c.ink};--mu:${c.mu};--ac:${c.ac};--ac2:${c.ac2};--on:${c.on};--cbg:${c.cbg};--cink:${c.cink};--dk:${dkv};--vt:${vt};--hc:${hc};--hm:${hm};--hf:${hf};--duo:${duo};--ft:${f.t};--fb:${f.b};--fs:${f.s || f.t};--fn:${f.n || MON};--tw:${f.tw};--tt:${f.tt};--tl:${f.tl};--lh:${f.lh};--k:${f.k};--fi:${f.it ? 'italic' : 'normal'}`;
}
// Fator de tamanho inicial pelo comprimento do título (o ajuste fino é do ajusta()).
const fator = s => { const n = limpa(s).length; return n <= 12 ? 1.9 : n <= 18 ? 1.65 : n <= 26 ? 1.42 : n <= 36 ? 1.2 : n <= 52 ? 1.02 : n <= 72 ? .88 : .76 };

// Placeholders desenhados: retrato (f1), estante (f2) e janela com luz (f3). Cores vêm da identidade.
const PH = {
  f1:`<svg class="rt-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="rtg-f1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--p1)"/><stop offset="1" stop-color="var(--p2)"/></linearGradient><radialGradient id="rtr-f1" cx=".28" cy=".22" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="rtc-f1" x1="0" x2="1"><stop offset="0" stop-color="var(--p3)"/><stop offset=".55" stop-color="var(--p3)" stop-opacity=".82"/><stop offset="1" stop-color="var(--p3)"/></linearGradient></defs><rect width="100" height="125" fill="url(#rtg-f1)"/><rect width="100" height="125" fill="url(#rtr-f1)"/><path d="M8 125c0-10 3-19 9-24 7-5 17-8 24-10l9 15 9-15c7 2 17 5 24 10 6 5 9 14 9 24z" fill="url(#rtc-f1)"/><path d="M44.5 76h11l.8 8.5c-2 2.4-4 3.5-6.3 3.5s-4.3-1.1-6.3-3.5z" fill="var(--p3)" opacity=".88"/><ellipse cx="50" cy="61" rx="11.5" ry="14.2" fill="var(--p3)" opacity=".9"/><path d="M41 91l9 15 9-15-3.6-1.6L50 98l-5.4-8.6z" fill="var(--p1)"/><path d="M48.4 99.5l1.6 25.5 1.6-25.5-1.6 1.6z" fill="var(--p2)"/><path d="M38.6 60c.6-9 5.4-14 11.4-14s10.8 5 11.4 14c-3.4-4.6-7-6.2-11.4-6.2s-8 1.6-11.4 6.2z" fill="var(--p3)"/></svg>`,
  f2:`<svg class="rt-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="var(--p2)"/><rect width="100" height="125" fill="var(--p3)" opacity=".28"/>${[18, 58, 98].map(y => `<rect x="0" y="${y + 20}" width="100" height="3" fill="var(--p3)"/>`).join('')}${[0, 1, 2].map(r => Array.from({ length:9 }, (_, j) => { const w = [7, 9, 6, 10, 8, 6, 11, 7, 9][(j + r * 3) % 9], h = [16, 19, 14, 18, 17, 13, 19, 15, 18][(j * 2 + r) % 9], x = 4 + [0, 7, 16, 22, 32, 40, 46, 57, 64][j] + (r * 3) % 7; return x + w < 98 ? `<rect x="${x}" y="${r * 40 + 38 - h}" width="${w}" height="${h}" fill="${['var(--p1)', 'var(--p3)', 'var(--p4)'][(j + r) % 3]}" opacity="${.78 + ((j + r) % 3) * .08}"/>` : '' }).join('')).join('')}<rect x="0" y="0" width="100" height="125" fill="url(#rtl-f2)"/><defs><linearGradient id="rtl-f2" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs></svg>`,
  f3:`<svg class="rt-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="var(--p2)"/><rect x="0" y="92" width="100" height="33" fill="var(--p3)" opacity=".55"/><rect x="26" y="14" width="48" height="66" fill="var(--p1)"/><path d="M50 14v66 M26 47h48" stroke="var(--p2)" stroke-width="2.4"/><path d="M26 80 L74 80 L96 125 L8 125z" fill="var(--p1)" opacity=".38"/><path d="M34 80 L50 80 L62 125 L30 125z" fill="#fff" opacity=".12"/><rect x="24" y="12" width="52" height="70" fill="none" stroke="var(--p3)" stroke-width="2"/></svg>`
};

/* ---------- roteiro ---------- */
function roteiro(tid, d) {
  const fim = { k:'fim' };
  if (tid === 'r1') return [{ k:'capa' }, ...(d.itens || []).map((x, j) => ({ k:'topico', n:j + 1, tot:d.itens.length, t:x.t, d:x.d, p:`itens.${j}` })), fim];
  if (tid === 'r2') return [{ k:'capa' }, { k:'frase' }, { k:'lista' }, { k:'dado' }, fim];
  if (tid === 'r3') return [{ k:'capa' }, ...(d.passos || []).map((x, j) => ({ k:'passo', n:j + 1, tot:d.passos.length, t:x.t, d:x.d, p:`passos.${j}` })), fim];
  if (tid === 'r5') return [{ k:'frase', so:true }];
  if (tid === 'r7') return [{ k:'capa' }, ...(d.itens || []).slice(0, 1).map((x, j) => ({ k:'topico', n:j + 1, tot:1, t:x.t, d:x.d, p:`itens.${j}` })), { k:'lista' }, fim];
  return [{ k:'capa' }];
}
// Posição da foto nos miolos: gira a partir da capa, para o carrossel não repetir a mesma composição.
const MIOLO = ['fotoE', 'txt', 'faixa', 'circ', 'fundo', 'fotoD'];

function slides(tid, ctx) {
  const { idt, edit, handle = '@seuperfil', nome = '', fotos = {} } = ctx, ex = idt.ex || {}, d = { ...(ctx.d || {}) }, proprio = !!ctx.d?.titulo;
  ['tag', 'titulo', 'sub'].forEach(k => { if (!d[k]) d[k] = ex[k] }); if (!d.area) d.area = ex.tag;
  if (!proprio) Object.keys(ex).forEach(k => { if (d[k] == null) d[k] = ex[k] });
  const v0 = ctx.v || d.capa || idt.capa, v = CAPA_ID.includes(v0) ? v0 : CAPA_ID[0], vi = CAPA_ID.indexOf(v);
  const story = tid === 'r6' || tid === 'r7', fmt = story ? 'story' : 'feed', R = roteiro(tid, d), n = R.length;
  const E = (k, val, cls = '', tag = 'div') => `<${tag} class="${cls}"${edit ? ` contenteditable="true" spellcheck="false" data-k="${k}"` : ''}>${marca(val)}</${tag}>`;
  const T = (k, val, cls = '') => `<div class="mx-t rt-t rt-fit ${cls}" style="--tf:${fator(val)}"${edit ? ` contenteditable="true" spellcheck="false" data-k="${k}"` : ''}>${marca(val)}</div>`;
  const B = (k, val, cls = '', tag) => E(k, val, 'rt-b ' + cls, tag);
  const foto = (slot = 'f1', cls = '') => `<div class="rt-foto rt-tr-${idt.trat} ${cls}" data-foto="${slot}">${fotos[slot] ? `<img src="${fotos[slot]}" alt="">` : `${PH[slot] || PH.f1}${edit ? '<i class="rt-phi">Toque para pôr a sua foto</i>' : ''}`}</div>`;
  const H = esc(handle), N = esc(nome || handle), area = esc(limpa(d.area));
  const c = { d, idt, edit, H, N, area, n, story, E, T, B, foto, v, vi };
  const base = (k, corpo, extra = '') => `<div class="mx rt rt-i-${idt.id} rt-hl-${idt.hl} rt-orn-${idt.orn} ${fmt} rt-k-${k} ${extra}" style="${vars(idt)}"><div class="rt-pl">${corpo}</div></div>`;
  return R.map((s, j) => {
    const i = j + 1; Object.assign(c, { i, s });
    if (s.k === 'capa') return base('capa', (CAPA[v] || CAPA.fundo)(c), `rt-capa rt-v-${v}`);
    const mv = s.k === 'topico' || s.k === 'passo' ? MIOLO[(vi + s.n) % MIOLO.length] : '';
    return base(s.k, (K[s.k])(s, c, mv), `rt-meio ${mv ? 'rt-m-' + mv : ''} ${s.so ? 'rt-so' : ''}`);
  });
}

/* ---------- peças comuns ---------- */
const ornato = c => `<div class="rt-deco rt-orn" aria-hidden="true">${c.idt.orn === 'folha' ? '<svg viewBox="0 0 60 140" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M30 138C30 96 28 52 34 4"/><path d="M30 112c-10-4-17-12-18-22 10 2 17 10 18 22z M31 86c10-4 17-12 18-22-10 2-17 10-18 22z M30 62c-9-4-15-11-16-20 9 2 15 9 16 20z M32 40c8-4 13-10 14-18-8 2-13 8-14 18z"/></svg>' : ''}</div>`;
const cab = (c, cls = '') => `<header class="rt-cab ${cls}"><span class="rt-marca">${c.N}</span><span class="rt-deco rt-ed">${c.area}</span></header>`;
const rod = (c, cls = '') => `<footer class="rt-rod ${cls}"><span class="rt-marca">${c.H}</span><span class="rt-pag">${c.n > 1 ? `${pad(c.i)} / ${pad(c.n)}` : ''}${c.n > 1 && c.i < c.n ? `<i>${IC.seta}</i>` : ''}</span></footer>`;
const selo = (c, txt) => `<div class="rt-selo" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="rts-${c.idt.id}-${c.v}" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><circle cx="60" cy="60" r="58" fill="var(--ac)"/><text><textPath href="#rts-${c.idt.id}-${c.v}">${esc(txt)}</textPath></text></svg><b>${esc(limpa(c.d.tag || '').slice(0, 1).toUpperCase() || 'A')}</b></div>`;
const txt = (c, cls = '', o = {}) => `<div class="rt-box rt-tx ${cls}">${o.semTag ? '' : c.E('tag', c.d.tag, 'rt-tag', 'span')}${c.T('titulo', c.d.titulo, 'rt-ct')}${o.semSub ? '' : c.B('sub', c.d.sub, 'rt-cs')}</div>`;
const legenda = c => c.E('legenda', c.d.legenda || `Na foto, ${limpa(c.N)}`, 'rt-leg', 'span');
const seloTxt = c => `${limpa(c.d.tag || c.area).toUpperCase()} · ${limpa(c.H).toUpperCase()} · `;

/* ---------- 16 composições de capa ---------- */
const CAPA = {
  fundo:c => `${c.foto('f1', 'rt-f-cheia')}<div class="rt-veu rt-veu-b"></div>${ornato(c)}${cab(c, 'rt-sobre')}${txt(c, 'rt-sobre rt-fundo-tx')}${rod(c, 'rt-sobre')}`,
  lado:c => `${c.foto('f1', 'rt-f-lado')}<div class="rt-col">${cab(c)}${txt(c, 'rt-lado-tx')}${rod(c)}</div>${ornato(c)}`,
  revista:c => `<header class="rt-mast"><span class="rt-marca">${c.N}</span><span class="rt-deco">Nº ${pad(c.n)} · ${c.area}</span></header><figure class="rt-fig">${c.foto('f1', 'rt-f-rev')}<figcaption>${legenda(c)}</figcaption></figure>${txt(c, 'rt-rev-tx')}${rod(c)}${ornato(c)}`,
  caixa:c => `${c.foto('f1', 'rt-f-cheia')}<div class="rt-veu rt-veu-t"></div>${cab(c, 'rt-sobre')}${txt(c, 'rt-cx-tx')}${rod(c, 'rt-sobre')}${ornato(c)}`,
  split:c => `${c.foto('f1', 'rt-f-split')}<div class="rt-col rt-col-e">${cab(c)}${txt(c, 'rt-split-tx')}${rod(c)}</div>${ornato(c)}`,
  faixa:c => `${c.foto('f1', 'rt-f-faixa')}<div class="rt-veu rt-veu-t rt-veu-faixa"></div>${cab(c, 'rt-sobre')}${txt(c, 'rt-faixa-tx')}${rod(c)}${ornato(c)}`,
  pb:c => `${c.foto('f1', 'rt-f-cheia rt-duo-forca')}<div class="rt-veu rt-veu-pb"></div>${cab(c, 'rt-sobre')}${txt(c, 'rt-sobre rt-pb-tx')}${rod(c, 'rt-sobre')}${ornato(c)}`,
  arco:c => `${c.foto('f1', 'rt-f-arco')}<div class="rt-arco-l rt-deco"></div><div class="rt-col rt-col-arco">${cab(c)}${txt(c, 'rt-arco-tx')}${rod(c)}</div>${ornato(c)}`,
  circulo:c => `${cab(c)}<div class="rt-circ-w">${c.foto('f1', 'rt-f-circ')}<div class="rt-anel rt-deco"></div>${selo(c, seloTxt(c))}</div>${txt(c, 'rt-circ-tx')}${rod(c)}${ornato(c)}`,
  janela:c => `<div class="rt-jan">${c.foto('f1', 'rt-f-jan')}</div>${cab(c)}${txt(c, 'rt-jan-tx')}${rod(c)}${ornato(c)}`,
  selo:c => `${cab(c)}${txt(c, 'rt-selo-tx', { semSub:true, semTag:true })}<div class="rt-box rt-selo-sub">${c.E('tag', c.d.tag, 'rt-tag', 'span')}${c.B('sub', c.d.sub, 'rt-cs')}</div>${c.foto('f1', 'rt-f-selo')}${rod(c)}${ornato(c)}`,
  polaroide:c => `${cab(c)}<div class="rt-pola">${c.foto('f1', 'rt-f-pola')}${c.E('legenda', c.d.legenda || limpa(c.N), 'rt-pola-leg', 'span')}</div><div class="rt-box rt-pola-lado">${c.E('tag', c.d.tag, 'rt-tag', 'span')}${c.B('sub', c.d.sub, 'rt-cs')}</div>${txt(c, 'rt-pola-tx', { semSub:true, semTag:true })}${rod(c)}${ornato(c)}`,
  recorte:c => `${cab(c)}<div class="rt-rec-w"><div class="rt-rec-sombra rt-deco"></div>${c.foto('f1', 'rt-f-rec')}</div><div class="rt-box rt-rec-lado">${c.E('tag', c.d.tag, 'rt-tag', 'span')}${c.B('sub', c.d.sub, 'rt-cs')}</div>${txt(c, 'rt-rec-tx', { semSub:true, semTag:true })}${rod(c)}${ornato(c)}`,
  filme:c => `${cab(c)}<div class="rt-filme"><i class="rt-furos"></i>${['f1', 'f2', 'f3'].map((k, j) => `<div class="rt-quadro">${c.foto(k, 'rt-f-filme')}<small>${pad(j + 1)}A</small></div>`).join('')}<i class="rt-furos rt-furos-b"></i></div>${txt(c, 'rt-filme-tx')}${rod(c)}${ornato(c)}`,
  mosaico:c => `<div class="rt-mos">${c.foto('f1', 'rt-m1')}${c.foto('f2', 'rt-m2')}${c.foto('f3', 'rt-m3')}</div>${cab(c)}${txt(c, 'rt-mos-tx')}${rod(c)}${ornato(c)}`,
  rodape:c => `${cab(c)}${txt(c, 'rt-rod-tx')}${c.foto('f1', 'rt-f-rodape')}<div class="rt-veu rt-veu-b rt-veu-rod"></div>${rod(c, 'rt-sobre')}${ornato(c)}`
};

/* ---------- miolos ---------- */
const mioloCab = c => `<header class="rt-cab"><span class="rt-deco rt-ed">${c.area}</span><span class="rt-marca">${c.H}</span></header>`;
const mioloRod = c => `<footer class="rt-rod"><span class="rt-pag">${pad(c.i)} / ${pad(c.n)}</span><span class="rt-pag">${c.i < c.n ? `continua <i>${IC.seta}</i>` : c.N}</span></footer>`;
const slot = n => ['f1', 'f2', 'f3'][(n + 2) % 3];
function bloco(s, c, rot) { return `<div class="rt-box rt-mtx"><div class="rt-num">${rot}</div>${c.T(s.p + '.t', s.t, 'rt-mt')}${c.B(s.p + '.d', s.d, 'rt-md')}</div>` }
function mioloFoto(s, c, mv, rot) {
  const sobre = mv === 'fundo';
  const f = mv === 'txt' ? '' : c.foto(slot(s.n), 'rt-mf rt-mf-' + mv) + (sobre ? '<div class="rt-veu rt-veu-b"></div>' : '');
  return `${f}<div class="rt-mcorpo ${sobre ? 'rt-sobre' : ''}">${mioloCab(c)}${bloco(s, c, rot)}${mioloRod(c)}</div>`;
}
const K = {
  topico:(s, c, mv) => mioloFoto(s, c, mv, pad(s.n)),
  passo:(s, c, mv) => mioloFoto(s, c, mv, `<span>${pad(s.n)}</span><small>etapa ${s.n} de ${s.tot}</small>`),
  frase:(s, c) => `${c.foto('f1', 'rt-fr-foto')}<div class="rt-mcorpo">${s.so ? cab(c) : mioloCab(c)}<div class="rt-box rt-frtx"><div class="rt-aspas rt-deco">“</div>${c.T('frase', c.d.frase, 'rt-fr')}${c.E('autor', c.d.autor, 'rt-autor')}</div>${s.so ? rod(c) : mioloRod(c)}</div>`,
  lista:(s, c) => `<div class="rt-mcorpo">${mioloCab(c)}<div class="rt-box rt-ltx">${c.T('lt', c.d.lt || 'Separe', 'rt-mt')}<ol class="rt-lista">${(c.d.lista || []).map((x, j) => `<li><i>${pad(j + 1)}</i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol></div>${mioloRod(c)}</div>`,
  dado:(s, c) => `${c.foto('f2', 'rt-dado-foto')}<div class="rt-mcorpo">${mioloCab(c)}<div class="rt-box rt-dtx"><div class="rt-dado">${c.E('num', c.d.num, 'rt-dn', 'b')}${c.E('un', c.d.un, 'rt-du', 'span')}</div>${c.B('dado', c.d.dado, 'rt-md')}${c.E('fonte', c.d.fonte, 'rt-fonte')}</div>${mioloRod(c)}</div>`,
  fim:(s, c) => { const f = c.d.fim || {}; return `<div class="rt-mcorpo">${mioloCab(c)}<div class="rt-box rt-fimtx"><div class="rt-fim-id">${c.foto('f1', 'rt-fim-foto')}<div><b class="rt-marca">${c.N}</b><small class="rt-marca">${c.H}</small></div></div>${c.T('fim.titulo', f.titulo, 'rt-mt rt-ft')}${c.B('fim.sub', f.sub, 'rt-md')}<div class="rt-acoes"><span>${IC.salva}Salve</span><span>${IC.envia}Envie</span><span>${IC.fala}Comente</span></div></div>${mioloRod(c)}</div>` }
};

// Ajuste automático: aplica --tk e reduz títulos (e, no limite, o texto) até nenhuma caixa estourar.
// Se mesmo no mínimo algo estourar, marca o slide com data-longo para o editor avisar.
function ajusta(raiz) {
  const sls = raiz.classList?.contains('rt') ? [raiz] : [...raiz.querySelectorAll('.mx.rt')];
  sls.forEach(sl => {
    const tk = parseFloat(sl.style.getPropertyValue('--tk')) || 1;
    const fits = [...sl.querySelectorAll('.rt-fit')], bs = [...sl.querySelectorAll('.rt-b, .rt-tag, .rt-autor')], caixas = [...sl.querySelectorAll('.rt-box')];
    fits.forEach(t => { t.style.fontSize = ''; if (!t.dataset.fs) t.dataset.fs = parseFloat(getComputedStyle(t).fontSize); t.style.fontSize = t.dataset.fs * tk + 'px' });
    bs.forEach(t => { t.style.fontSize = ''; if (!t.dataset.fs) t.dataset.fs = parseFloat(getComputedStyle(t).fontSize); t.style.fontSize = t.dataset.fs + 'px' });
    const larga = el => el.scrollWidth > el.clientWidth + 1;
    // Caixa cheia: algum filho passa da borda (pela caixa de layout, não pela tinta dos glifos, que varia de fonte para fonte).
    const cheia = b => { const r = b.getBoundingClientRect(), k = r.width / (b.offsetWidth || 1) || 1, pb = parseFloat(getComputedStyle(b).paddingBottom) || 0;
      return [...b.children].some(f => { if (getComputedStyle(f).display === 'none') return false; const q = f.getBoundingClientRect(); return q.height && (q.bottom > r.bottom - pb * k + 2 * k || q.right > r.right + 2 * k || q.top < r.top - 2 * k) }) };
    const ruim = () => { const r = new Set(fits.filter(larga)); caixas.filter(cheia).forEach(b => b.querySelectorAll('.rt-fit').forEach(t => r.add(t))); return [...r] };
    for (let n = 0, r; n < 48 && (r = ruim()).length; n++) {
      let mexeu = false;
      r.forEach(t => { const fs = parseFloat(t.style.fontSize), min = t.dataset.fs * .4; if (fs * .94 >= min) { t.style.fontSize = fs * .94 + 'px'; mexeu = true } });
      if (!mexeu) { const b = bs.filter(t => t.closest('.rt-box') && cheia(t.closest('.rt-box')) && parseFloat(t.style.fontSize) * .95 >= Math.max(11, t.dataset.fs * .78)); if (!b.length) break; b.forEach(t => t.style.fontSize = parseFloat(t.style.fontSize) * .95 + 'px') }
    }
    if (fits.some(larga) || caixas.some(cheia)) sl.dataset.longo = '1'; else delete sl.dataset.longo;
  });
}

const FAMILIAS = [...new Set(IDT.flatMap(i => i.f.fam))];
const urlDe = fams => 'https://fonts.googleapis.com/css2?' + fams.map(f => 'family=' + FAM[f]).join('&') + '&display=swap';
const FONTES_URL = urlDe(FAMILIAS);
const fontesDe = idt => urlDe(idt.f.fam);
const HL = ['cor', 'italico', 'sublinhado', 'marcatexto', 'caixa', 'faixa'];
const CAMPOS_COR = [['bg', 'Fundo'], ['cbg', 'Fundo da capa'], ['ac', 'Destaque'], ['ac2', 'Destaque 2']];
const EL = ['tag', 'sub', 'marca', 'pag', 'deco', 'selo'];
return { nome:'Retrato', cls:'rt', IDT, PACKS, TPL, slides, ajusta, FONTES_URL, FAMILIAS, FAM, fontesDe, HL, temFoto:true, CAMPOS_COR, CAPAS, EL, FONTES_ALT:['elegante', 'editorial', 'grotesca', 'condensada', 'serifa', 'geometrica'] };
})();
