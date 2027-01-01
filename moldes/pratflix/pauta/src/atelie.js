// Pauta · Coleção Ateliê: 25 identidades de estúdio (M01 Tarja … M25 Duotom, auditoria/referencias.md, seção 3).
// Cada identidade tem capa, miolo e fechamento próprios, paleta, par de fontes, tratamento de foto e destaque.
// Slides 540×675 (feed) e 540×960 (stories), exportados em 2×. Margem lateral mínima de 32 px (64 px no 1080).
// *palavra* = destaque (o estilo depende da identidade); _trecho_ = negrito. Classes sempre com o prefixo .at
window.ATELIE = (() => {
// c: bg (fundo do miolo), sf (cartões/folha), ink, mu, ac (destaque), ac2, on (texto sobre o destaque), cbg (fundo da capa), cink (texto da capa), x3/x4 (cores extras)
// f: t (títulos), b (texto), s (segunda voz: itálico, manuscrita), n (rótulos mono), tw/tt/tl/lh/k/it (peso, caixa, espaçamento, entrelinha, escala, itálico), fam (famílias a carregar)
const V = (id, nome, desc, ideal, lay, c, f, hl, trat, ex, o = {}) => ({ id, nome, desc, ideal, lay, mt:lay, c, f, hl, trat, foto:o.foto || 'f1', fotoTipo:o.fotoTipo || 'retrato', ph:o.ph || 'retrato', ex, ...o });
const F = (t, b, o = {}) => ({ t, b, s:o.s || '', n:o.n || '', tw:o.tw ?? 700, tt:o.tt || 'none', tl:o.tl || '-.02em', lh:o.lh ?? 1, k:o.k ?? 1, it:!!o.it, fam:o.fam || [] });
const SER = "Georgia, 'Times New Roman', serif", SAN = 'Arial, Helvetica, sans-serif', MON = "'Courier New', monospace";
const f_ = n => `'${n}', `;
const FAM = {
  'Newsreader':'Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,600;1,6..72,300;1,6..72,400',
  'Geist Mono':'Geist+Mono:wght@400;500', 'Castoro':'Castoro:ital@0;1', 'Host Grotesk':'Host+Grotesk:wght@400;500;600;800',
  'Schibsted Grotesk':'Schibsted+Grotesk:wght@400;500;700', 'Noto Serif Display':'Noto+Serif+Display:wdth,wght@62.5,300;62.5,500',
  'La Belle Aurore':'La+Belle+Aurore', 'Albert Sans':'Albert+Sans:wght@400;500;600', 'Radio Canada Big':'Radio+Canada+Big:wght@500;700',
  'IBM Plex Sans Condensed':'IBM+Plex+Sans+Condensed:wght@400;600;700', 'IBM Plex Mono':'IBM+Plex+Mono:wght@400;500',
  'Instrument Sans':'Instrument+Sans:wght@400;500;600;700', 'Fragment Mono':'Fragment+Mono', 'Anybody':'Anybody:wdth,wght@75,800;75,900',
  'Courier Prime':'Courier+Prime:wght@400;700', 'Alfa Slab One':'Alfa+Slab+One', 'Libre Franklin':'Libre+Franklin:wght@400;600;800',
  'Special Elite':'Special+Elite', 'League Gothic':'League+Gothic', 'Spline Sans Mono':'Spline+Sans+Mono:wght@400;500',
  'Onest':'Onest:wght@400;500;600;800', 'Mona Sans':'Mona+Sans:wght@500;800', 'Antonio':'Antonio:wght@700', 'Rethink Sans':'Rethink+Sans:wght@400;600',
  'Source Serif 4':'Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400', 'Archivo Narrow':'Archivo+Narrow:wght@500;700',
  'Libre Caslon Display':'Libre+Caslon+Display', 'Libre Caslon Text':'Libre+Caslon+Text:ital@1', 'Literata':'Literata:ital,wght@0,300;0,400;1,300;1,400', 'Geist':'Geist:wght@400;600;800',
  'Funnel Display':'Funnel+Display:wght@700', 'Playfair':'Playfair:ital,wght@0,300;0,700;1,300', 'DM Mono':'DM+Mono:wght@400',
  'Reenie Beanie':'Reenie+Beanie', 'EB Garamond':'EB+Garamond:ital,wght@0,400;0,700;1,400', 'Chivo Mono':'Chivo+Mono:wght@400',
  'Barlow Condensed':'Barlow+Condensed:wght@600;700', 'Barlow':'Barlow:wght@400;500', 'Epilogue':'Epilogue:wght@800'
};
const IDT = [
  V('tarja', 'Tarja', 'Documento com palavras cobertas por tarja; o miolo revela e o fim carimba.', ['trabalho', 'criminal', 'digital', 'consumidor'], 'tarja',
    { bg:'#F3F2EE', sf:'#FFFFFF', ink:'#121212', mu:'#6E6E6A', ac:'#C3261A', ac2:'#0A0A0A', on:'#FFFFFF', cbg:'#F3F2EE', cink:'#121212' },
    F(f_('Newsreader') + SER, f_('Newsreader') + SER, { n:f_('Geist Mono') + MON, tw:300, tl:'-.02em', lh:1.02, fam:['Newsreader', 'Geist Mono'] }), 'tarja', 'pb',
    { tag:'Trabalhista', titulo:'A demissão da gestante *não é* simplesmente inválida', sub:'O que a lei garante e o que muda se ela não sabia da gravidez.' }),
  V('natureza', 'Natureza-morta', 'Um objeto com luz de janela conta o tema; título pequeno e elegante.', ['saude', 'previdenciario', 'sucessoes', 'familia'], 'natureza',
    { bg:'#E7E5E0', sf:'#F7F6F3', ink:'#22231F', mu:'#5E5C55', ac:'#5F6B4F', ac2:'#A9A59B', on:'#FFFFFF', cbg:'#22231F', cink:'#F7F6F3' },
    F(f_('Castoro') + SER, f_('Host Grotesk') + SAN, { s:f_('Castoro') + SER, tw:400, tl:'-.01em', lh:1.05, fam:['Castoro', 'Host Grotesk'] }), 'italico', 'frio',
    { tag:'Previdenciário', titulo:'O prazo do INSS *também corre* contra você', sub:'Negado o benefício, são 30 dias para recorrer.' }, { fotoTipo:'objeto', ph:'ampulheta', foto:'f2' }),
  V('fio', 'Fio', 'Sequência de publicações de texto, como um fio, em fundo vinho-noite.', ['familia', 'sucessoes', 'carreira', 'consumidor'], 'fio',
    { bg:'#2B0F18', sf:'#FFFFFF', ink:'#0F1419', mu:'#5B6770', ac:'#B0314F', ac2:'#F4D9DF', on:'#FFFFFF', cbg:'#2B0F18', cink:'#F4D9DF' },
    F(f_('Newsreader') + SER, f_('Schibsted Grotesk') + SAN, { s:f_('Newsreader') + SER, tw:400, tl:'-.02em', lh:1, it:true, fam:['Newsreader', 'Schibsted Grotesk'] }), 'cor', 'pb',
    { tag:'Família', titulo:'Pensão não acaba *aos 18 anos*', sub:'Um fio sobre o que a lei diz de verdade.' }),
  V('coluna', 'Coluna Alta', 'Serifa condensada em caixa-alta ocupando o slide, com uma palavra manuscrita.', ['saude', 'empresarial', 'civel', 'familia'], 'coluna',
    { bg:'#ECEAE6', sf:'#FFFFFF', ink:'#1B1A18', mu:'#5F5A52', ac:'#8C6A43', ac2:'#D9B98C', on:'#FFFFFF', cbg:'#1B1A18', cink:'#ECEAE6' },
    F(f_('Noto Serif Display') + SER, f_('Albert Sans') + SAN, { s:f_('La Belle Aurore') + 'cursive', tw:300, tt:'uppercase', tl:'-.01em', lh:.9, k:1.15, fam:['Noto Serif Display', 'La Belle Aurore', 'Albert Sans'] }), 'manuscrita', 'pb',
    { tag:'Direito Médico', titulo:'O prontuário *protege* o médico', sub:'Anotar bem é a primeira defesa num processo.' }, { fotoTipo:'objeto', ph:'madeira', foto:'f2' }),
  V('metro', 'Linha de Metrô', 'Passo a passo e prazos como um mapa de metrô que corre pelos slides.', ['previdenciario', 'trabalho', 'extrajudicial', 'publico'], 'metro',
    { bg:'#FFFFFF', sf:'#F4F5F6', ink:'#15171A', mu:'#5F6670', ac:'#00965E', ac2:'#F2B705', on:'#FFFFFF', cbg:'#FFFFFF', cink:'#15171A', x3:'#D52B1E', x4:'#1F5FBF' },
    F(f_('Radio Canada Big') + SAN, f_('Radio Canada Big') + SAN, { n:f_('Geist Mono') + MON, tw:700, tl:'-.02em', lh:1, fam:['Radio Canada Big', 'Geist Mono'] }), 'cor', 'pb',
    { tag:'Aposentadoria', titulo:'Do pedido *ao benefício*: as estações do INSS', sub:'Cada parada tem um prazo. Salve o mapa.' }),
  V('bula', 'Bula', 'O tema explicado como bula de remédio: para que serve, quando não usar, efeitos.', ['saude', 'civel', 'consumidor', 'bancario'], 'bula',
    { bg:'#FFFFFF', sf:'#F6F7F8', ink:'#1A1A1A', mu:'#5E6166', ac:'#D3222A', ac2:'#1656A5', on:'#FFFFFF', cbg:'#FFFFFF', cink:'#1A1A1A' },
    F(f_('IBM Plex Sans Condensed') + SAN, f_('IBM Plex Sans Condensed') + SAN, { n:f_('IBM Plex Mono') + MON, tw:700, tl:'-.02em', lh:.98, fam:['IBM Plex Sans Condensed', 'IBM Plex Mono'] }), 'caixa', 'pb',
    { tag:'Contratos', titulo:'Contrato de *fidelidade*', sub:'Cada contrato contém: 1 objeto, 1 prazo, 1 multa.' }),
  V('manual', 'Manual de Montagem', 'O procedimento como manual de móvel: desenho de linha e passo numerado.', ['empresarial', 'extrajudicial', 'imobiliario'], 'manual',
    { bg:'#FFFFFF', sf:'#F2F2F2', ink:'#111111', mu:'#5C5C5C', ac:'#FFD100', ac2:'#111111', on:'#111111', cbg:'#FFFFFF', cink:'#111111' },
    F(f_('Instrument Sans') + SAN, f_('Instrument Sans') + SAN, { n:f_('Fragment Mono') + MON, tw:700, tl:'-.03em', lh:1, fam:['Instrument Sans', 'Fragment Mono'] }), 'marcatexto', 'pb',
    { tag:'Empresarial', titulo:'Como montar *uma holding* familiar', sub:'Peças, etapas e o que não pode faltar.' }),
  V('bloco', 'Bloco Amarelo', 'Tela em quadrantes, tipo gigante cortado e foto PB de gente em movimento.', ['empresarial', 'tributario', 'criminal'], 'bloco',
    { bg:'#FFFFFF', sf:'#EDEDED', ink:'#0D0D0D', mu:'#555555', ac:'#FFC800', ac2:'#0D0D0D', on:'#0D0D0D', cbg:'#FFC800', cink:'#0D0D0D' },
    F(f_('Host Grotesk') + SAN, f_('Host Grotesk') + SAN, { tw:800, tl:'-.05em', lh:.9, fam:['Host Grotesk'] }), 'caixa', 'pb',
    { tag:'Tributário', palavra:'Imposto', titulo:'Sua empresa paga *imposto demais?*', sub:'3 sinais de que vale revisar o regime.' }),
  V('acido', 'Ácido', 'Neo-brutal didático: cobalto e lima, print inclinado, fita e texto datilografado.', ['carreira', 'digital', 'consumidor'], 'acido',
    { bg:'#1F2FFF', sf:'#FFFFFF', ink:'#0A0A0A', mu:'#3A3A3A', ac:'#D6FF3D', ac2:'#0A0A0A', on:'#0A0A0A', cbg:'#1F2FFF', cink:'#D6FF3D' },
    F(f_('Anybody') + 'Impact, sans-serif', f_('Courier Prime') + MON, { tw:900, tt:'uppercase', tl:'-.02em', lh:.92, fam:['Anybody', 'Courier Prime'] }), 'caixa', 'meio',
    { tag:'OAB', titulo:'Reprovou na 2ª fase? *Recurso* tem prazo', sub:'O que dá para pedir e até quando.' }),
  V('recorte', 'Recorte Rasgado', 'Colagem editorial séria: papel rasgado, foto recortada e letras de recorte.', ['familia', 'consumidor', 'digital'], 'recorte',
    { bg:'#ECEDE8', sf:'#FFFFFF', ink:'#141414', mu:'#555750', ac:'#F29A8E', ac2:'#3F7D4E', on:'#141414', cbg:'#ECEDE8', cink:'#141414', x3:'#2C4D8F' },
    F(f_('Libre Franklin') + SAN, f_('Libre Franklin') + SAN, { s:f_('Special Elite') + MON, n:f_('Alfa Slab One') + SER, tw:800, tl:'-.03em', lh:.98, fam:['Libre Franklin', 'Special Elite', 'Alfa Slab One'] }), 'recorte', 'meio',
    { tag:'Consumidor', titulo:'Comprou *online* e se arrependeu?', sub:'Você tem 7 dias para desistir, sem dar motivo.' }),
  V('riso', 'Riso 3 Tintas', 'Pôster de risografia: três tintas sobrepostas e registro desalinhado.', ['carreira', 'previdenciario', 'publico'], 'riso',
    { bg:'#F2EEE3', sf:'#FFFFFF', ink:'#4C3E3A', mu:'#6E635B', ac:'#FF6F59', ac2:'#00838A', on:'#F2EEE3', cbg:'#F2EEE3', cink:'#FF6F59', x3:'#FFD23F' },
    F(f_('League Gothic') + 'Impact, sans-serif', f_('Spline Sans Mono') + MON, { tw:400, tt:'uppercase', tl:'0', lh:.88, k:1.2, fam:['League Gothic', 'Spline Sans Mono'] }), 'cor', 'meio',
    { tag:'Concursos', titulo:'Posse em concurso: *o prazo* que ninguém te conta', sub:'30 dias depois da nomeação. Perdeu, perdeu a vaga.' }),
  V('painel', 'Painel de Dados', 'O número é o herói: dado grande, frase com faixa e fonte sempre citada.', ['tributario', 'previdenciario', 'bancario', 'trabalho'], 'painel',
    { bg:'#EEF2F8', sf:'#FFFFFF', ink:'#0A1E46', mu:'#4F5D78', ac:'#1F4FE0', ac2:'#FFD84D', on:'#FFFFFF', cbg:'#0A1E46', cink:'#FFFFFF' },
    F(f_('Onest') + SAN, f_('Onest') + SAN, { n:f_('Geist Mono') + MON, tw:800, tl:'-.04em', lh:.95, fam:['Onest', 'Geist Mono'] }), 'faixa', 'pb',
    { tag:'Bancário', num:'8%', titulo:'É o teto de juros que *o seu consignado* pode ter?', sub:'Confira no contrato antes de renovar.', fonte:'Fonte: exemplo ilustrativo' }, { fotoTipo:'objeto', ph:'objeto', foto:'f2' }),
  V('metafora', 'Metáfora', 'Uma foto-conceito ocupa o slide; a palavra-chave entra em serifa itálica gigante.', ['empresarial', 'sucessoes', 'imobiliario', 'tributario'], 'metafora',
    { bg:'#F2F4F6', sf:'#FFFFFF', ink:'#0C1A2C', mu:'#52627A', ac:'#9CC9E0', ac2:'#8FA3B8', on:'#0C1A2C', cbg:'#0C1A2C', cink:'#FFFFFF' },
    F(f_('Mona Sans') + SAN, f_('Mona Sans') + SAN, { s:f_('Newsreader') + SER, tw:800, tl:'-.03em', lh:1, fam:['Mona Sans', 'Newsreader'] }), 'duasvozes', 'frio',
    { tag:'Sucessões', titulo:'Sua holding deve ser *uma ilha*', sub:'Patrimônio separado, protegido e fácil de passar adiante.' }, { fotoTipo:'objeto', ph:'ilha', foto:'f2' }),
  V('monocromo', 'Monocromo Objeto', 'Objeto do dia a dia pintado numa cor só, título condensado e anotação à mão.', ['empresarial', 'consumidor', 'digital'], 'monocromo',
    { bg:'#E8ECE9', sf:'#FFFFFF', ink:'#1C1F1E', mu:'#56605B', ac:'#1F4D3A', ac2:'#8FB09E', on:'#FFFFFF', cbg:'#E8ECE9', cink:'#1C1F1E' },
    F(f_('Antonio') + 'Impact, sans-serif', f_('Rethink Sans') + SAN, { tw:700, tt:'uppercase', tl:'-.01em', lh:.95, fam:['Antonio', 'Rethink Sans'] }), 'cor', 'mono',
    { tag:'Digital e LGPD', titulo:'Vazaram *seus dados*. E agora?', sub:'O que a empresa deve fazer e o que você pode pedir.' }, { fotoTipo:'objeto', ph:'cadeado', foto:'f2' }),
  V('oficial', 'Publicação Oficial', 'Cara de diário oficial: cabeçalho de edição, colunas, artigos e ementa.', ['publico', 'extrajudicial', 'tributario', 'trabalho'], 'oficial',
    { bg:'#FBFBF8', sf:'#FFFFFF', ink:'#1C1C1C', mu:'#5C5C5C', ac:'#0B6E4F', ac2:'#D9DED9', on:'#FFFFFF', cbg:'#FBFBF8', cink:'#1C1C1C' },
    F(f_('Source Serif 4') + SER, f_('Source Serif 4') + SER, { n:f_('Archivo Narrow') + SAN, tw:700, tl:'-.015em', lh:1.02, fam:['Source Serif 4', 'Archivo Narrow'] }), 'sublinhado', 'pb',
    { tag:'Servidor', titulo:'Nova regra para *licença-prêmio* do servidor', sub:'Dispõe sobre quem pode converter a licença em dinheiro e em que prazo.' }),
  V('pedra', 'Pedra & Couro', 'Sobriedade de materiais: pedra, couro e relevo seco, com serifa clássica.', ['sucessoes', 'empresarial', 'criminal', 'extrajudicial'], 'pedra',
    { bg:'#F4F2EE', sf:'#FFFFFF', ink:'#15120F', mu:'#665F54', ac:'#6F6350', ac2:'#D8D3C9', on:'#F4F2EE', cbg:'#15120F', cink:'#D8D3C9', x3:'#3B3228' },
    F(f_('Libre Caslon Display') + SER, f_('Instrument Sans') + SAN, { s:f_('Libre Caslon Text') + SER, tw:400, tl:'-.005em', lh:1.04, k:1.1, fam:['Libre Caslon Display', 'Libre Caslon Text', 'Instrument Sans'] }), 'italico', 'frio',
    { tag:'Planejamento sucessório', titulo:'O testamento que *a família agradece*', sub:'Escrito hoje, evita anos de disputa.' }, { fotoTipo:'objeto', ph:'pedra', foto:'f2' }),
  V('lavanda', 'Verde & Lavanda', 'Institucional calmo fora do marinho e dourado: verde-garrafa e lavanda.', ['empresarial', 'tributario', 'saude', 'sucessoes'], 'lavanda',
    { bg:'#EFF0EA', sf:'#FFFFFF', ink:'#1B1D1C', mu:'#545B57', ac:'#0E3B2E', ac2:'#B8B2E6', on:'#EFF0EA', cbg:'#B8B2E6', cink:'#0E3B2E', x3:'#2F6B55' },
    F(f_('Literata') + SER, f_('Geist') + SAN, { s:f_('Literata') + SER, tw:300, tl:'-.02em', lh:1.05, fam:['Literata', 'Geist'] }), 'italico', 'frio',
    { tag:'Societário', titulo:'O que *importa* no contrato social', sub:'Quatro cláusulas que evitam briga entre sócios.' }, { fotoTipo:'objeto', ph:'folha', foto:'f2' }),
  V('transicao', 'Transição', 'Barras verticais que se juntam slide a slide até formar um quadrado.', ['familia', 'sucessoes', 'previdenciario'], 'transicao',
    { bg:'#F3F4F1', sf:'#FFFFFF', ink:'#12372A', mu:'#55625C', ac:'#F26B3A', ac2:'#7CC4E8', on:'#FFFFFF', cbg:'#F3F4F1', cink:'#12372A', x3:'#5A2A5E', x4:'#12372A' },
    F(f_('Funnel Display') + SAN, f_('Albert Sans') + SAN, { tw:700, tl:'-.03em', lh:.98, fam:['Funnel Display', 'Albert Sans'] }), 'cor', 'pb',
    { tag:'Divórcio', titulo:'Divórcio *em etapas*: do acordo ao recomeço', sub:'O caminho fica mais curto quando vocês conversam antes.' }),
  V('corte', 'Corte Diagonal', 'Serifa com corte diagonal e linhas finas de fluxo sobre fotos PB.', ['empresarial', 'digital', 'tributario'], 'corte',
    { bg:'#F2F1EE', sf:'#FFFFFF', ink:'#0B0C10', mu:'#575A62', ac:'#1537D6', ac2:'#C7C9CE', on:'#FFFFFF', cbg:'#0B0C10', cink:'#F2F1EE' },
    F(f_('Playfair') + SER, f_('Geist Mono') + MON, { s:f_('Playfair') + SER, n:f_('Geist Mono') + MON, tw:700, tl:'-.03em', lh:.98, fam:['Playfair', 'Geist Mono'] }), 'corte', 'pb',
    { tag:'Empresarial', titulo:'Startup sem contrato de sócios *quebra* no 1º ano', sub:'Vesting, saída e decisão: o mínimo para começar.' }, { fotoTipo:'objeto', ph:'cidade', foto:'f2' }),
  V('ficha', 'Ficha', 'Formulário preenchido à mão: campos, caixinhas marcadas e carimbo.', ['previdenciario', 'imobiliario', 'familia', 'extrajudicial'], 'ficha',
    { bg:'#F7F7F4', sf:'#FFFFFF', ink:'#121417', mu:'#5D6470', ac:'#1C3FAA', ac2:'#C62D2D', on:'#FFFFFF', cbg:'#F7F7F4', cink:'#121417' },
    F(f_('Instrument Sans') + SAN, f_('Instrument Sans') + SAN, { s:f_('Reenie Beanie') + 'cursive', n:f_('DM Mono') + MON, tw:600, tl:'-.03em', lh:1, fam:['Instrument Sans', 'Reenie Beanie', 'DM Mono'] }), 'caneta', 'pb',
    { tag:'Aposentadoria', titulo:'Os documentos que *faltam* no seu pedido', sub:'Confira um por um antes de dar entrada.' }),
  V('conversa', 'Conversa', 'O caso contado como troca de mensagens entre cliente e advogado.', ['trabalho', 'consumidor', 'familia', 'digital'], 'conversa',
    { bg:'#E8EDF1', sf:'#FFFFFF', ink:'#111827', mu:'#5B6472', ac:'#2A9D8F', ac2:'#1D3557', on:'#F1F5F9', cbg:'#E8EDF1', cink:'#111827' },
    F(f_('Newsreader') + SER, f_('Onest') + SAN, { s:f_('Newsreader') + SER, tw:400, tl:'-.02em', lh:1, it:true, fam:['Newsreader', 'Onest'] }), 'cor', 'pb',
    { tag:'Caso fictício · Trabalhista', titulo:'Fui demitida grávida. *E agora?*', sub:'Calma. Você tem estabilidade desde a confirmação da gravidez.' }),
  V('verbete', 'Verbete', 'O juridiquês explicado como página de dicionário.', ['carreira', 'civel', 'publico', 'consumidor'], 'verbete',
    { bg:'#FFFFFF', sf:'#F5F5F2', ink:'#101010', mu:'#5E5E5E', ac:'#1F3A93', ac2:'#F5F5F2', on:'#FFFFFF', cbg:'#F5F5F2', cink:'#101010' },
    F(f_('EB Garamond') + SER, f_('EB Garamond') + SER, { n:f_('Chivo Mono') + MON, tw:700, tl:'-.01em', lh:1.02, k:1.08, fam:['EB Garamond', 'Chivo Mono'] }), 'italico', 'pb',
    { tag:'Juridiquês', titulo:'Jurisprudência', silabas:'ju·ris·pru·dên·ci·a', classe:'s.f.', sub:'O que os tribunais já decidiram, muitas vezes, sobre o mesmo assunto.' }),
  V('placa', 'Sinalização', 'Direitos e alertas como placas de orientação, com seta e faixa zebrada.', ['publico', 'consumidor', 'imobiliario'], 'placa',
    { bg:'#2E3134', sf:'#FFFFFF', ink:'#FFFFFF', mu:'#BAC0C6', ac:'#00704A', ac2:'#FFC20E', on:'#FFFFFF', cbg:'#2E3134', cink:'#FFFFFF', x3:'#0B4F9C' },
    F(f_('Barlow Condensed') + SAN, f_('Barlow') + SAN, { tw:700, tt:'uppercase', tl:'0', lh:.95, k:1.08, fam:['Barlow Condensed', 'Barlow'] }), 'caixa', 'pb',
    { tag:'Trânsito', titulo:'Multa injusta? *Recorra* por aqui', sub:'Três caminhos, um prazo: a data da notificação.' }),
  V('embarque', 'Cartão de Embarque', 'O post como cartão de embarque: de → para, portão, status e picote.', ['consumidor', 'carreira'], 'embarque',
    { bg:'#F5F7FA', sf:'#FFFFFF', ink:'#0E1B2C', mu:'#66748A', ac:'#FF5B35', ac2:'#0E1B2C', on:'#FFFFFF', cbg:'#0E1B2C', cink:'#F5F7FA' },
    F(f_('Geist') + SAN, f_('Geist') + SAN, { n:f_('Geist Mono') + MON, tw:800, tt:'uppercase', tl:'-.02em', lh:.95, fam:['Geist', 'Geist Mono'] }), 'cor', 'frio',
    { tag:'Consumidor', de:'VOO', para:'DIR', status:'Atrasado', titulo:'Voo atrasado: *seus direitos* por hora de espera', sub:'Da 1ª à 4ª hora, o que a companhia deve oferecer.' }),
  V('duotom', 'Duotom', 'Retratos e cenas em duas cores da identidade e grotesca larga e pesada.', ['criminal', 'familia', 'trabalho', 'carreira'], 'duotom',
    { bg:'#A9C1D9', sf:'#F6F6F4', ink:'#0F2742', mu:'#2F4866', ac:'#0F2742', ac2:'#A9C1D9', on:'#F6F6F4', cbg:'#0F2742', cink:'#A9C1D9' },
    F(f_('Epilogue') + SAN, f_('Newsreader') + SER, { s:f_('Newsreader') + SER, tw:800, tl:'-.04em', lh:.95, fam:['Epilogue', 'Newsreader'] }), 'italico', 'duo',
    { tag:'Criminal', titulo:'Fui intimado a depor. *Posso ficar calado?*', sub:'O direito ao silêncio vale desde a primeira pergunta.' })
];

const PACKS = {
  a1:{ area:'', tag:'', titulo:'', sub:'', itens:[{ t:'O que diz a lei', d:'A regra geral, em linguagem simples, com o artigo que a sustenta.' }, { t:'Na prática', d:'Um exemplo fictício de como isso aparece no dia a dia.' }, { t:'O que fazer agora', d:'Guarde provas, peça tudo por escrito e confira os prazos.' }], fim:{ titulo:'Salve para consultar quando precisar.', sub:'E mande para quem precisa saber disso hoje.' } },
  a2:{ area:'', tag:'', titulo:'', sub:'', lt:'Separe antes de tudo', lista:['Documento com foto e CPF', 'Comprovante de residência', 'Contratos e recibos', 'Prints e mensagens', 'Protocolos de atendimento'], num:'5', un:'anos', dado:'é o prazo para pedir reparação por defeito de produto ou serviço.', fonte:'CDC, art. 27', fim:{ titulo:'Qual item você não tinha?', sub:'Conte aqui nos comentários.' } },
  a3:{ area:'', tag:'', titulo:'', sub:'', passos:[{ t:'Reúna os documentos', d:'RG, CPF, comprovantes e tudo o que prova o que você alega.' }, { t:'Registre o pedido', d:'Por escrito, com protocolo. Pedido verbal não conta prazo.' }, { t:'Acompanhe o prazo', d:'Anote a data. Sem resposta, há caminho administrativo e judicial.' }], fim:{ titulo:'Salve o passo a passo.', sub:'Na hora de usar, ele vai estar aqui.' } },
  a4:{ area:'', tag:'', titulo:'', sub:'', comp:{ a:'Como costuma ser', b:'Como deveria ser', la:['Acordo de boca', 'Recibo sem data', 'Prazo “a combinar”'], lb:['Contrato assinado', 'Recibo datado e detalhado', 'Prazo com dia marcado'] }, frase:'O que não está escrito vira a sua palavra contra a do outro.', autor:'Regra de ouro dos contratos', fim:{ titulo:'Você já assinou algo sem ler?', sub:'Responda com sinceridade nos comentários.' } },
  a5:{ area:'', tag:'', titulo:'', sub:'' },
  a6:{ area:'', tag:'', titulo:'', sub:'', frase:'Prazo perdido não se recupera. Direito sem prova não se sustenta.', autor:'Anote e guarde' },
  a7:{ area:'', tag:'', titulo:'', sub:'' },
  a8:{ area:'', tag:'', titulo:'', sub:'', lt:'Tenha em mãos', lista:['Documento com foto', 'Comprovantes', 'Prints das conversas', 'Protocolos'], num:'30', un:'dias', dado:'é o prazo mais comum para recorrer de uma decisão administrativa.', fonte:'Lei 9.784/99, art. 59', fim:{ titulo:'Salve e mande para quem precisa.', sub:'Responda a caixinha com a sua dúvida.' } }
};
const TPL = [
  { id:'a1', grupo:'carrossel', nome:'Carrossel do Ateliê', desc:'Capa da identidade, 3 tópicos e fechamento próprio.' },
  { id:'a2', grupo:'carrossel', nome:'Lista e dado', desc:'Capa, lista para salvar, número em destaque com fonte e fechamento.' },
  { id:'a3', grupo:'carrossel', nome:'Passo a passo', desc:'Capa, 3 etapas numeradas e fechamento.' },
  { id:'a4', grupo:'carrossel', nome:'Comparativo e frase', desc:'Capa, um lado contra o outro, frase de efeito e pergunta final.' },
  { id:'a5', grupo:'unica', nome:'Tela única', desc:'A capa da identidade como post único.' },
  { id:'a6', grupo:'unica', nome:'Frase em tela única', desc:'Uma frase curta na composição da identidade.' },
  { id:'a7', grupo:'stories', nome:'Capa de stories', desc:'A composição da identidade em 9:16, com as zonas livres do Instagram.' },
  { id:'a8', grupo:'stories', nome:'Sequência de stories', desc:'Capa, lista, dado e fechamento em 9:16.' }
];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const limpa = s => String(s ?? '').replace(/\*(.+?)\*/g, '$1').replace(/_(.+?)_/g, '$1');
function marca(s, hl) {
  return esc(s).replace(/\*(.+?)\*/g, (_, w) => {
    if (hl === 'recorte') { let i = 0; return `<span class="hl">${w.split(' ').map(pal => `<span class="rw">${[...pal].map(ch => `<i class="r${(i++ * 7 + w.length) % 6}">${ch}</i>`).join('')}</span>`).join(' ')}</span>` }
    if (hl === 'corte') return `<span class="hl" data-t="${w}">${w}</span>`;
    return `<span class="hl">${w}</span>`;
  }).replace(/_(.+?)_/g, '<b>$1</b>').replace(/\n/g, '<br>');
}
const pad = n => String(n).padStart(2, '0');
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const iniciais = s => (String(s || '').trim().split(/\s+/).filter(w => w.length > 2 || /^[A-ZÁÉ]/.test(w)).map(w => w[0]).join('').slice(0, 2) || 'A').toUpperCase();
const sigla = s => (limpa(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z]/g, '').slice(0, 3) || 'DIR').toUpperCase();

// Ícones de traço único (nada de emoji)
const P_ = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const IC = {
  seta:P_('M4 12h16 M14 6l6 6-6 6'), setaB:P_('M12 4v16 M6 14l6 6 6-6'), setaE:P_('M20 12H4 M10 6l-6 6 6 6'), setaC:P_('M12 20V4 M6 10l6-6 6 6'),
  resp:P_('M9 14L4 9l5-5 M4 9h11a5 5 0 0 1 5 5v6', 1.8), salva:P_('M6 3h12v18l-6-4-6 4z', 1.8), alfinete:P_('M9 3h6 M10 3v6l-3 4h10l-3-4V3 M12 13v8', 1.8),
  check:P_('M5 12l4 4L19 6', 2.6), x:P_('M6 6l12 12 M18 6L6 18', 2.6), doc:P_('M6 2h8l5 5v15H6z M14 2v5h5 M9 13h7 M9 17h5', 1.8), clipe:P_('M8 12l6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l7-7', 1.8),
  pessoa:P_('M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0'), duas:P_('M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M2 20a6 6 0 0 1 12 0 M16 10a3 3 0 1 0 0-6 M22 20a6 6 0 0 0-6-6'),
  lupa:P_('M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M15.5 15.5L21 21'), aviao:P_('M2 13l20-8-6 16-4-7z M12 14l-3 3', 1.8), info:P_('M12 11v6 M12 7h.01 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'),
  lido:P_('M2 13l4 4L14 8 M10 15l2 2 8-9', 1.8), mic:P_('M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5 11a7 7 0 0 0 14 0 M12 18v3', 1.8)
};
const SETA_MAO = '<svg class="at-mao" viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 10c30 2 64 14 84 46"/><path d="M76 52l16 8 2-18"/></svg>';
const SUB_MAO = '<svg class="at-sub-mao" viewBox="0 0 300 14" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M2 9c40-6 90-5 140-3s110 2 156-4"/></svg>';
const CAIXA_MAO = (x) => `<svg class="at-cx" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6c10-1 20-1 30 0 1 9 1 19 0 28-10 1-20 1-30 0-1-9-1-19 0-28z"/>${x ? '<path d="M11 12l18 17 M29 11L12 29" stroke-width="4"/>' : ''}</svg>`;
const RASGO = (id, cor) => `<svg viewBox="0 0 600 120" preserveAspectRatio="none"><path fill="${cor}" d="M0 14 L22 6 L40 16 L61 4 L83 13 L104 3 L128 15 L150 5 L171 12 L196 2 L219 14 L240 6 L262 15 L286 4 L309 13 L330 5 L352 16 L377 6 L398 12 L420 3 L444 15 L466 6 L489 14 L511 4 L533 13 L556 5 L578 15 L600 6 L600 112 L579 118 L556 108 L534 117 L511 106 L489 116 L466 108 L444 118 L420 107 L398 116 L377 109 L352 118 L330 106 L309 115 L286 107 L262 117 L240 108 L219 116 L196 106 L171 115 L150 108 L128 117 L104 107 L83 116 L61 108 L40 117 L22 107 L0 115 Z"/></svg>`;

// Placeholders desenhados (nunca fotos pessoais): cada identidade tem um tipo coerente com a foto que ela pede.
const PH = {
  retrato:() => `<svg class="at-phs" viewBox="0 0 100 120" preserveAspectRatio="xMidYMax slice"><rect width="100" height="120" fill="var(--p1)"/><circle cx="50" cy="47" r="17" fill="var(--p2)"/><path d="M14 124c0-31 16-52 36-52s36 21 36 52z" fill="var(--p2)"/></svg>`,
  ampulheta:() => `<svg class="at-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="atg-am" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9d6cf"/><stop offset="1" stop-color="#8d897f"/></linearGradient><linearGradient id="atg-vd" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient></defs><rect width="100" height="125" fill="url(#atg-am)"/><path d="M-10 0 L40 0 L110 90 L110 125 L80 125z" fill="#fff" opacity=".16"/><path d="M0 88 H100 V125 H0z" fill="#6f6a60"/><ellipse cx="67" cy="89" rx="30" ry="3" fill="#2a2722" opacity=".35" transform="skewX(-30)"/><g transform="translate(64 50) scale(.78)"><rect x="-15" y="-30" width="30" height="4" fill="#3b342b"/><rect x="-15" y="25" width="30" height="4" fill="#3b342b"/><path d="M-11 -26 C-11 -8 -2 -4 -2 0 C-2 4 -11 8 -11 25 H11 C11 8 2 4 2 0 C2 -4 11 -8 11 -26z" fill="url(#atg-vd)" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/><path d="M-7 25 C-7 18 -2 14 0 12 C2 14 7 18 7 25z" fill="#c8b48e"/><path d="M-.4 0 V12" stroke="#c8b48e" stroke-width=".8"/><rect x="-14" y="-26" width="1.4" height="51" fill="#3b342b"/><rect x="12.6" y="-26" width="1.4" height="51" fill="#3b342b"/></g></svg>`,
  madeira:() => `<svg class="at-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><defs><filter id="atf-md" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .28" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .3  0 0 0 0 .28  0 0 0 -1.5 1.25"/></filter></defs><rect width="100" height="125" fill="#4a4744"/><rect width="100" height="125" filter="url(#atf-md)"/><rect width="100" height="125" fill="#000" opacity=".25"/></svg>`,
  ilha:() => `<svg class="at-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="atg-ce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8aa6"/><stop offset=".62" stop-color="#c9d6e0"/><stop offset=".62" stop-color="#2d4a63"/><stop offset="1" stop-color="#0c1a2c"/></linearGradient></defs><rect width="100" height="125" fill="url(#atg-ce)"/><path d="M0 77.6 H100" stroke="#e6eef4" stroke-width=".5" opacity=".7"/><path d="M58 78 C62 71 66 69 71 70 C75 66 80 67 84 71 C88 72 90 75 92 78z" fill="#142536"/><path d="M76 70 C76 63 77 60 79 57 M79 57 C75 56 72 58 71 60 M79 57 C82 55 86 56 88 58 M79 57 C78 54 75 52 73 52" stroke="#142536" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M8 88 h14 M30 95 h22 M64 92 h18 M12 104 h26 M60 110 h30" stroke="#8fa3b8" stroke-width=".5" opacity=".5"/></svg>`,
  pedra:() => `<svg class="at-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><defs><filter id="atf-pd" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .22  0 0 0 0 .19  0 0 0 0 .16  0 0 0 -2.2 1.5"/></filter><filter id="atf-vv" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency=".02 .05" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .85  0 0 0 0 .82  0 0 0 0 .76  0 0 0 -9 2.2"/></filter></defs><rect width="100" height="125" fill="#2a2520"/><rect width="100" height="125" filter="url(#atf-pd)"/><rect width="100" height="125" filter="url(#atf-vv)" opacity=".28"/></svg>`,
  cidade:() => `<svg class="at-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="#cfd0d2"/><path d="M0 125 V40 L30 30 V125z" fill="#3a3b3f"/><path d="M30 125 V18 L64 8 V125z" fill="#1d1e22"/><path d="M64 125 V34 L100 44 V125z" fill="#5a5c61"/>${Array.from({ length:9 }, (_, i) => `<path d="M34 ${26 + i * 11} L60 ${19 + i * 11}" stroke="#8e9096" stroke-width="1.2"/>`).join('')}${Array.from({ length:8 }, (_, i) => `<path d="M68 ${44 + i * 10} L96 ${52 + i * 10}" stroke="#2a2b30" stroke-width="1"/>`).join('')}<rect x="0" y="108" width="100" height="17" fill="#121316"/><ellipse cx="46" cy="112" rx="2.2" ry="6" fill="#000"/></svg>`,
  folha:() => `<svg class="at-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><rect width="100" height="125" fill="#cdd3cf"/><path d="M0 0 L60 0 L20 125 L0 125z" fill="#fff" opacity=".18"/><rect x="0" y="92" width="100" height="33" fill="#aeb6b1"/><path d="M40 92 h22 l-3 -26 h-16z" fill="#e7e9e4"/><path d="M51 66 C50 50 44 40 34 34 M51 66 C53 48 60 38 70 33 M51 66 C51 52 51 40 52 26" stroke="#2f6b55" stroke-width="1.4" fill="none"/><path d="M34 34 C28 36 26 42 30 46 C36 44 37 38 34 34z M70 33 C76 34 79 40 75 45 C69 43 67 38 70 33z M52 26 C48 20 50 14 54 12 C58 16 57 22 52 26z M44 44 C38 46 37 52 41 55 C46 52 47 47 44 44z M60 44 C66 45 68 51 64 54 C59 52 58 47 60 44z" fill="#2f6b55"/><ellipse cx="56" cy="93" rx="22" ry="2" fill="#000" opacity=".15"/></svg>`,
  objeto:() => `<svg class="at-phs" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="atg-ob" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#22345e"/><stop offset="1" stop-color="#050d20"/></radialGradient></defs><rect width="100" height="125" fill="url(#atg-ob)"/>${Array.from({ length:7 }, (_, i) => `<ellipse cx="50" cy="${86 - i * 5}" rx="20" ry="5" fill="${i % 2 ? '#b8a36a' : '#d9c68b'}" stroke="#5c4f2a" stroke-width=".5"/>`).join('')}<ellipse cx="50" cy="56" rx="20" ry="5" fill="#e8d9a4" stroke="#5c4f2a" stroke-width=".5"/><ellipse cx="50" cy="56" rx="12" ry="2.8" fill="none" stroke="#a48f55" stroke-width=".6"/><ellipse cx="50" cy="93" rx="30" ry="4" fill="#000" opacity=".5"/></svg>`,
  cadeado:(aberto) => `<svg class="at-phs at-obj" viewBox="0 0 100 120"><path d="${aberto ? 'M32 52 V36 a18 18 0 0 1 35 -6' : 'M32 52 V36 a18 18 0 0 1 36 0 V52'}" fill="none" stroke="var(--ac)" stroke-width="9" stroke-linecap="round"/><rect x="20" y="50" width="60" height="50" rx="6" fill="var(--ac)"/><rect x="20" y="50" width="60" height="9" fill="#fff" opacity=".12"/><rect x="20" y="92" width="60" height="8" fill="#000" opacity=".18"/><circle cx="50" cy="72" r="6" fill="var(--bg)" opacity=".85"/><rect x="47.5" y="74" width="5" height="12" rx="2" fill="var(--bg)" opacity=".85"/></svg>`
};
function vars(idt) { const c = idt.c, f = idt.f;
  return `--bg:${c.bg};--sf:${c.sf};--ink:${c.ink};--mu:${c.mu};--ac:${c.ac};--ac2:${c.ac2};--on:${c.on};--cbg:${c.cbg};--cink:${c.cink};--x3:${c.x3 || c.ac2};--x4:${c.x4 || c.ink};--ft:${f.t};--fb:${f.b};--fs:${f.s || f.t};--fn:${f.n || f.b};--tw:${f.tw};--tt:${f.tt};--tl:${f.tl};--lh:${f.lh};--k:${f.k};--fi:${f.it ? 'italic' : 'normal'}` }

// Roteiro de cada modelo: lista de slides { k:tipo, ... , caminhos dos campos editáveis }
function roteiro(tid, d) {
  const fim = { k:'fim', titulo:d.fim?.titulo, sub:d.fim?.sub };
  if (tid === 'a1') return [{ k:'capa' }, ...(d.itens || []).map((x, j) => ({ k:'topico', n:j + 1, tot:d.itens.length, t:x.t, d:x.d, p:`itens.${j}` })), fim];
  if (tid === 'a2') return [{ k:'capa' }, { k:'lista' }, { k:'dado' }, fim];
  if (tid === 'a3') return [{ k:'capa' }, ...(d.passos || []).map((x, j) => ({ k:'passo', n:j + 1, tot:d.passos.length, t:x.t, d:x.d, p:`passos.${j}` })), fim];
  if (tid === 'a4') return [{ k:'capa' }, { k:'comp' }, { k:'frase' }, fim];
  if (tid === 'a5' || tid === 'a7') return [{ k:'capa' }];
  if (tid === 'a6') return [{ k:'frase', so:true }];
  if (tid === 'a8') return [{ k:'capa' }, { k:'lista' }, { k:'dado' }, fim];
  return [{ k:'capa' }];
}

function slides(tid, ctx) {
  const { idt, edit, handle = '@seuperfil', nome = '', fotos = {} } = ctx, ex = idt.ex, d = { ...ctx.d }, proprio = !!ctx.d?.titulo;
  ['tag', 'titulo', 'sub'].forEach(k => { if (!d[k]) d[k] = ex[k] }); if (!d.area) d.area = ex.tag;
  if (!proprio) Object.keys(ex).forEach(k => { if (d[k] == null) d[k] = ex[k] });
  const story = tid === 'a7' || tid === 'a8', fmt = story ? 'story' : 'feed', R = roteiro(tid, d), n = R.length, hl = idt.hl, lay = idt.lay;
  const M = s => marca(s, hl);
  const E = (k, v, cls = '', tag = 'div') => `<${tag} class="${cls}"${edit ? ` contenteditable="true" spellcheck="false" data-k="${k}"` : ''}>${M(v)}</${tag}>`;
  const T = (k, v, cls = '') => E(k, v, 'mx-t at-t at-fit ' + cls);
  const B = (k, v, cls = '', tag) => E(k, v, 'at-b ' + cls, tag);
  const foto = (cls = '', ph = idt.ph, slot = idt.foto, arg) => `<div class="at-foto at-tr-${idt.trat} ${cls}" data-foto="${slot}">${fotos[slot] ? `<img src="${fotos[slot]}" alt="">` : `${(PH[ph] || PH.retrato)(arg)}${edit ? '<i class="at-phi">Toque para pôr a sua foto</i>' : ''}`}</div>`;
  const AREA = esc(limpa(d.area).toUpperCase()), area = esc(limpa(d.area)), H = esc(handle), N = esc(nome || handle);
  const c = { d, idt, edit, handle:H, nome:N, area, AREA, n, fmt, story, E, T, B, foto, M, fotos };
  const base = (k, i, corpo, extra = '') => `<div class="mx at at-${lay} at-hl-${hl} ${fmt} at-k-${k} ${extra}" style="${vars(idt)}"><div class="at-pl">${corpo}</div></div>`;
  const Lay = L[lay] || {};
  return R.map((s, j) => {
    const i = j + 1; Object.assign(c, { i, s });
    if (s.k === 'capa') return base('capa', i, (Lay.capa || L._capa)(c), 'at-capa');
    const r = (Lay[s.k] || K[s.k])(s, c), ch = (Lay.chrome || chrome)(c);
    return base(s.k, i, `${ch}${r}`, `at-meio ${i % 2 ? 'at-par' : ''} ${s.so ? 'at-so' : ''}`);
  });
}

// Moldura editorial padrão do miolo: cabeço, paginação e @ (cada identidade restiliza pelo CSS)
const chrome = c => `<header class="at-cab"><span>${c.area}</span><span>${c.handle}</span></header><footer class="at-rod"><span>${pad(c.i)} / ${pad(c.n)}</span><span>${c.i < c.n ? 'continua →' : c.nome}</span></footer>`;
const acoes = '<div class="at-acoes"><span>Salve</span><span>Compartilhe</span><span>Comente</span></div>';
const corpo = (cls, html) => `<div class="at-box at-corpo ${cls}">${html}</div>`;

// Tipos de slide padrão (restilizados por identidade)
const K = {
  topico:(s, c) => corpo('at-c-top', `<div class="at-n">${pad(s.n)}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
  passo:(s, c) => corpo('at-c-passo', `<div class="at-pn"><b>${pad(s.n)}</b><small>etapa ${s.n} de ${s.tot}</small></div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}<div class="at-prog">${Array.from({ length:s.tot }, (_, k) => `<i class="${k < s.n ? 'on' : ''}"></i>`).join('')}</div>`),
  lista:(s, c) => corpo('at-c-lista', `${c.T('lt', c.d.lt || 'Separe', 'at-mt at-lt')}<ol class="at-lista">${(c.d.lista || []).map((x, j) => `<li><i>${pad(j + 1)}</i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol>`),
  comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<div class="at-comp"><div class="at-ca"><h4>${c.E('comp.a', k.a, '', 'span')}</h4><ul>${(k.la || []).map((x, j) => `<li>${c.B('comp.la.' + j, x, '', 'span')}</li>`).join('')}</ul></div><div class="at-cb"><h4>${c.E('comp.b', k.b, '', 'span')}</h4><ul>${(k.lb || []).map((x, j) => `<li>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul></div></div>`) },
  frase:(s, c) => corpo('at-c-frase', `<div class="at-aspas">“</div>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
  dado:(s, c) => corpo('at-c-dado', `<div class="at-dado">${c.E('num', c.d.num, 'mx-t at-fit at-dn', 'b')}${c.E('un', c.d.un, 'at-du', 'span')}</div>${c.B('dado', c.d.dado, 'at-md')}${c.E('fonte', c.d.fonte, 'at-fonte')}`),
  fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}${acoes}`)
};

// ---------- 25 identidades ----------
const L = {
  _capa:c => `<div class="at-box at-cv">${c.E('tag', c.d.tag, 'at-tag', 'span')}${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div>`,

  // M01 Tarja
  tarja:{
    capa:c => `<header class="at-of"><span>DOC. 014/26 · ${c.AREA}</span><span>${c.handle}</span></header><div class="at-marg"><span>¶ 1</span><span>¶ 2</span></div><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div>${c.story ? `<div class="at-anexo"><small>ANEXO I</small>${c.foto('at-fan')}</div>` : ''}<footer class="at-of at-ofb"><span>arraste para ler sem tarja →</span><span>fl. 01</span></footer>`,
    chrome:c => `<header class="at-of"><span>DOC. 014/26 · ${c.AREA}</span><span>fl. ${pad(c.i)}</span></header><footer class="at-of at-ofb"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-parag"><i>§ ${s.n}</i><div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}<sup class="at-sup">${s.n}</sup></div></div><p class="at-nota"><sup>${s.n}</sup> Texto explicativo. Não substitui a leitura da lei nem a orientação de um advogado.</p>`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<div class="at-errata"><h5>ERRATA</h5>${(k.la || []).map((x, j) => `<div class="at-er"><small>ONDE SE LÊ</small>${c.B('comp.la.' + j, x, 'at-ler', 'span')}<small>LEIA-SE</small>${c.B('comp.lb.' + j, (k.lb || [])[j] || '', 'at-leia', 'span')}</div>`).join('')}</div>`) },
    frase:(s, c) => corpo('at-c-frase', `<small class="at-art">Art. 1º</small>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-assin"><div class="at-carimbo"><svg viewBox="0 0 200 200"><defs><path id="atp-lido" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0"/></defs><circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" stroke-width="2"/><text><textPath href="#atp-lido">LIDO E ENTENDIDO · LIDO E ENTENDIDO ·</textPath></text></svg><b>${pad(new Date().getDate())}.${pad(new Date().getMonth() + 1)}</b></div><span>${c.nome}</span><small>assinatura</small></div>`)
  },
  // M02 Natureza-morta
  natureza:{
    capa:c => `${c.foto('at-fcap')}<div class="at-veu"></div><div class="at-box at-cv">${c.E('tag', c.d.tag, 'at-over', 'span')}${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div><div class="at-marca">${c.nome}</div>`,
    chrome:c => `<footer class="at-rod"><span>${c.area}</span><span>${pad(c.i)} — ${pad(c.n)}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-n">${s.n}.</div><i class="at-filete"></i>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    passo:(s, c) => `${c.foto('at-fmeia')}` + corpo('at-c-passo at-baixo', `<div class="at-n">${s.n}.</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    fim:(s, c) => `${c.foto('at-fcap')}<div class="at-veu"></div>` + corpo('at-c-fim at-baixo', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}`)
  },
  // M03 Fio
  fio:{
    capa:c => `${c.foto('at-fret')}<div class="at-fio-lab">fio · 1/${c.n > 1 ? c.n : 6}</div><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div><div class="at-fio-h">${c.handle}</div>`,
    chrome:c => `<i class="at-linha"></i>${c.i < c.n ? '<div class="at-prox"></div>' : ''}<footer class="at-rod"><span>fio · ${c.i}/${c.n}</span></footer>`,
    post:(c, corpoHtml, o = {}) => `<article class="at-box at-post ${o.cls || ''}">${o.fix ? `<div class="at-fix">${IC.alfinete}publicação fixada</div>` : ''}<header>${c.foto('at-av', 'retrato', 'f1')}<div><b>${c.nome}</b><small>${c.handle} · há ${o.h || 2} h</small></div></header><div class="at-pc">${corpoHtml}</div><footer class="at-acts"><span>${IC.resp}responder</span><span>${IC.salva}salvar</span></footer></article>`,
    topico:(s, c) => L.fio.post(c, `${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`, { h:s.n + 1 }),
    passo:(s, c) => L.fio.post(c, `<small class="at-pfio">${s.n}/${s.tot}</small>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`, { h:s.n + 1 }),
    lista:(s, c) => L.fio.post(c, `${c.T('lt', c.d.lt, 'at-mt')}<ol class="at-lista">${(c.d.lista || []).map((x, j) => `<li><i>${j + 1}.</i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol>`),
    comp:(s, c) => { const k = c.d.comp || {}; return L.fio.post(c, `${c.E('comp.b', k.b, 'at-mt mx-t at-t at-fit')}<ul class="at-lista">${(k.lb || []).map((x, j) => `<li><i>✓</i>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul><blockquote class="at-cit"><b>${c.E('comp.a', k.a, '', 'span')}</b>${(k.la || []).map((x, j) => c.B('comp.la.' + j, x, '', 'span')).join(' · ')}</blockquote>`) },
    frase:(s, c) => L.fio.post(c, `${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    dado:(s, c) => L.fio.post(c, `<div class="at-dado">${c.E('num', c.d.num, 'mx-t at-fit at-dn', 'b')}${c.E('un', c.d.un, 'at-du', 'span')}</div>${c.B('dado', c.d.dado, 'at-md')}${c.E('fonte', c.d.fonte, 'at-fonte')}`),
    fim:(s, c) => L.fio.post(c, `${c.T('fim.titulo', s.titulo, 'at-mt')}${c.B('fim.sub', s.sub, 'at-md')}`, { fix:true, h:1 })
  },
  // M04 Coluna Alta
  coluna:{
    capa:c => `${c.foto('at-fcap')}<div class="at-veu"></div><header class="at-cab"><span>${c.area}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}</div><div class="at-cpe">${c.B('sub', c.d.sub, 'at-cs')}<span>→</span></div>`,
    chrome:c => `<header class="at-cab"><span>${c.area}</span><span>${ROM[c.i - 1] || c.i} / ${ROM[c.n - 1] || c.n}</span></header><footer class="at-rod"><span>${c.handle}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-rom">${ROM[s.n - 1]}</div>${c.T(s.p + '.t', s.t, 'at-mt')}<i class="at-filete"></i>${c.B(s.p + '.d', s.d, 'at-md at-2col')}`),
    passo:(s, c) => corpo('at-c-passo', `<div class="at-rom">${ROM[s.n - 1]}</div>${c.T(s.p + '.t', s.t, 'at-mt')}<i class="at-filete"></i>${c.B(s.p + '.d', s.d, 'at-md at-2col')}`),
    lista:(s, c) => corpo('at-c-lista', `${c.T('lt', c.d.lt, 'at-mt at-lt')}<ol class="at-lista">${(c.d.lista || []).map((x, j) => `<li><i>${ROM[j]}</i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol>`),
    frase:(s, c) => corpo('at-c-frase', `${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-assin">${c.nome}</div>`)
  },
  // M05 Linha de Metrô
  metro:{
    capa:c => `<div class="at-box at-cv">${c.E('tag', c.d.tag, 'at-lin', 'span')}${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div><div class="at-trilho"><i class="at-tr"></i><div class="at-term">${c.area}</div><span class="at-est e1"><b>E1</b></span><span class="at-est e2"><b>E2</b></span></div><footer class="at-rod"><span>${c.handle}</span><span>arraste → próxima estação</span></footer>`,
    chrome:c => `<header class="at-cab"><span class="at-lin">${c.area}</span><span>${pad(c.i)}/${pad(c.n)}</span></header><footer class="at-rod"><span>${c.handle}</span><span>${c.i < c.n ? 'próxima estação →' : 'fim da linha'}</span></footer>`,
    passo:(s, c) => `<div class="at-trilho"><i class="at-tr"></i><span class="at-est e1 on"><b>E${s.n}</b></span>${s.n < s.tot ? `<span class="at-est e2"><b>E${s.n + 1}</b></span>` : ''}</div>` + corpo('at-c-passo', `<small class="at-prz">estação ${s.n} de ${s.tot}</small>${c.T(s.p + '.t', s.t, 'at-mt')}`) + `<div class="at-box at-mbx">${c.B(s.p + '.d', s.d, 'at-md')}</div>`,
    topico:(s, c) => `<div class="at-trilho"><i class="at-tr"></i><span class="at-est e1 on"><b>E${s.n}</b></span></div>` + corpo('at-c-top', `<small class="at-prz">estação ${s.n}</small>${c.T(s.p + '.t', s.t, 'at-mt')}`) + `<div class="at-box at-mbx">${c.B(s.p + '.d', s.d, 'at-md')}</div>`,
    lista:(s, c) => corpo('at-c-lista', `${c.T('lt', c.d.lt, 'at-mt at-lt')}<ol class="at-lista at-vert">${(c.d.lista || []).map((x, j) => `<li><i><b>E${j + 1}</b></i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol>`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<div class="at-bald"><svg viewBox="0 0 476 120" preserveAspectRatio="none"><path d="M0 60 H150 C200 60 200 18 250 18 H476" stroke="var(--x3)" stroke-width="9" fill="none"/><path d="M150 60 C200 60 200 102 250 102 H476" stroke="var(--ac)" stroke-width="9" fill="none"/><circle cx="150" cy="60" r="10" fill="#fff" stroke="var(--ink)" stroke-width="5"/></svg><small>baldeação</small></div><div class="at-comp"><div class="at-ca"><h4><i></i>${c.E('comp.a', k.a, '', 'span')}</h4><ul>${(k.la || []).map((x, j) => `<li>${c.B('comp.la.' + j, x, '', 'span')}</li>`).join('')}</ul></div><div class="at-cb"><h4><i></i>${c.E('comp.b', k.b, '', 'span')}</h4><ul>${(k.lb || []).map((x, j) => `<li>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul></div></div>`) },
    frase:(s, c) => corpo('at-c-frase', `<div class="at-aviso"><svg viewBox="0 0 60 60"><path d="M30 4 L56 30 L30 56 L4 30z" fill="var(--ac2)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M30 18 V34 M30 41 V42" stroke="var(--ink)" stroke-width="4.5" stroke-linecap="round"/></svg><small>aviso aos passageiros</small></div>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    dado:(s, c) => `<div class="at-trilho"><i class="at-tr"></i><span class="at-est e1 on"><b>!</b></span></div>` + corpo('at-c-dado', `<div class="at-dado">${c.E('num', c.d.num, 'mx-t at-fit at-dn', 'b')}${c.E('un', c.d.un, 'at-du', 'span')}</div>`) + `<div class="at-box at-mbx">${c.B('dado', c.d.dado, 'at-md')}${c.E('fonte', c.d.fonte, 'at-fonte')}</div>`,
    fim:(s, c) => `<div class="at-trilho at-fimlinha"><i class="at-tr"></i><div class="at-term">fim</div></div>` + corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-leg"><span><i style="background:var(--ac)"></i>etapa</span><span><i style="background:var(--ac2)"></i>atenção</span><span><i style="background:var(--x3)"></i>recurso</span><span><i style="background:var(--x4)"></i>prazo</span></div>`)
  },
  // M06 Bula
  bula:{
    capa:c => `<div class="at-faixa-az"></div><header class="at-cab"><span>USO ADULTO · ${c.AREA}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}</div><div class="at-faixa-vm">LEIA ANTES DE ASSINAR</div>${c.B('sub', c.d.sub, 'at-compo')}<footer class="at-rod"><span>${c.nome}</span><span>bula · ${c.n > 1 ? c.n - 1 : 1} seções</span></footer>`,
    chrome:c => `<header class="at-cab"><span>BULA · ${c.AREA}</span><span>${pad(c.i)}/${pad(c.n)}</span></header><footer class="at-rod"><span>${c.handle}</span><span>${c.i < c.n ? 'continua na próxima página →' : ''}</span></footer>`,
    sec:['PARA QUE SERVE?', 'COMO USAR', 'O QUE FAZER SE…', 'EFEITOS COLATERAIS', 'QUANDO NÃO USAR?'],
    topico:(s, c) => corpo('at-c-top', `<h5 class="at-sec">${s.n}. ${L.bula.sec[(s.n - 1) % 5]}</h5>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    passo:(s, c) => corpo('at-c-passo', `<h5 class="at-sec">MODO DE USAR · ${s.n}/${s.tot}</h5>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    lista:(s, c) => corpo('at-c-lista', `<h5 class="at-sec">COMPOSIÇÃO</h5>${c.T('lt', c.d.lt, 'at-mt at-lt')}<table class="at-tab">${(c.d.lista || []).map((x, j) => `<tr><td>${c.B('lista.' + j, x, '', 'span')}</td><td>1 un.</td></tr>`).join('')}</table>`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<h5 class="at-sec">QUANDO USAR × QUANDO NÃO USAR</h5><div class="at-comp"><div class="at-ca"><h4>${c.E('comp.a', k.a, '', 'span')}</h4><ul>${(k.la || []).map((x, j) => `<li>${c.B('comp.la.' + j, x, '', 'span')}</li>`).join('')}</ul></div><div class="at-cb"><h4>${c.E('comp.b', k.b, '', 'span')}</h4><ul>${(k.lb || []).map((x, j) => `<li>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul></div></div>`) },
    frase:(s, c) => corpo('at-c-frase', `<div class="at-selo">ATENÇÃO</div>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    dado:(s, c) => corpo('at-c-dado', `<h5 class="at-sec">POSOLOGIA</h5><div class="at-dado">${c.E('num', c.d.num, 'mx-t at-fit at-dn', 'b')}${c.E('un', c.d.un, 'at-du', 'span')}</div>${c.B('dado', c.d.dado, 'at-md')}${c.E('fonte', c.d.fonte, 'at-fonte')}`),
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-faixa-fim">Em caso de dúvida, procure orientação jurídica.</div><small class="at-resp">responsável técnico: ${c.nome} · OAB/UF</small>`)
  },
  // M07 Manual de Montagem
  manual:{
    capa:c => `<header class="at-cab"><span>MANUAL · ${c.AREA}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div><svg class="at-iso" viewBox="0 0 220 190" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M110 12 L206 60 L110 108 L14 60z"/><path d="M14 60 V138 L110 186 V108"/><path d="M206 60 V138 L110 186"/><path d="M62 36 L158 84 V112" stroke-width="2"/><path d="M30 92 l60 30 M30 104 l44 22" stroke-width="2"/><text x="132" y="150" transform="skewY(-26.5) translate(0 64)" font-size="14" font-weight="700" fill="currentColor" stroke="none" font-family="var(--fn)" textLength="62" lengthAdjust="spacingAndGlyphs">KIT Nº 01</text></svg><div class="at-picto"><span>${IC.pessoa}</span><span>${IC.duas}</span><small>1 ou 2 pessoas</small></div><div class="at-amarela">${c.area}<span>arraste →</span></div>`,
    chrome:c => `<header class="at-cab"><span>${c.AREA}</span><span>pág. ${pad(c.i)}/${pad(c.n)}</span></header><footer class="at-rod"><span>${c.handle}</span></footer>`,
    passo:(s, c) => corpo('at-c-passo', `<div class="at-circ">${s.n}</div><div class="at-ilu">${L.manual.ilu(s.n)}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    topico:(s, c) => corpo('at-c-top', `<div class="at-circ">${s.n}</div><div class="at-ilu">${L.manual.ilu(s.n)}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    ilu:n => [
      `<svg viewBox="0 0 240 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M30 20h46l16 16v70H30z M76 20v16h16 M42 56h38 M42 70h30 M42 84h34"/><path d="M118 20h46l16 16v70h-62z M164 20v16h16 M130 56h38 M130 70h30"/><path d="M196 64h30 M216 54l10 10-10 10"/></svg>`,
      `<svg viewBox="0 0 240 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M40 24h100v76H40z M40 44h100 M56 62h52 M56 78h36"/><path d="M150 96 l44-44 14 14-44 44-18 4z M186 60l14 14"/></svg>`,
      `<svg viewBox="0 0 240 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><circle cx="86" cy="60" r="40"/><path d="M86 34v26l18 12"/><path d="M150 40h60 M150 60h44 M150 80h52"/><path d="M118 98c10 10 26 12 38 4" stroke-dasharray="2 7"/></svg>`
    ][(n - 1) % 3],
    lista:(s, c) => corpo('at-c-lista', `<h5 class="at-sec">PEÇAS NECESSÁRIAS</h5><ol class="at-pecas">${(c.d.lista || []).map((x, j) => `<li><span class="at-pc">${IC.doc}<b>${j % 3 ? '1×' : '2×'}</b></span>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol>`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<div class="at-comp"><div class="at-ca"><div class="at-q">${IC.x}</div><h4>${c.E('comp.a', k.a, '', 'span')}</h4><ul>${(k.la || []).map((x, j) => `<li>${c.B('comp.la.' + j, x, '', 'span')}</li>`).join('')}</ul></div><div class="at-cb"><div class="at-q">${IC.check}</div><h4>${c.E('comp.b', k.b, '', 'span')}</h4><ul>${(k.lb || []).map((x, j) => `<li>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul></div></div>`) },
    frase:(s, c) => corpo('at-c-frase', `<div class="at-lupa">${IC.lupa}<small>detalhe</small></div>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    fim:(s, c) => corpo('at-c-fim', `<svg class="at-pronto" viewBox="0 0 220 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M110 10 L200 50 L110 90 L20 50z"/><path d="M20 50 V70 L110 110 V90 M200 50 V70 L110 110"/><path d="M84 46 l18 12 34-24" stroke-width="5" stroke-linecap="round"/></svg><small class="at-ok">montado!</small>${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}`)
  },
  // M08 Bloco Amarelo
  bloco:{
    capa:c => `<div class="at-q1"><span class="at-gig">${esc(limpa(c.d.palavra || c.d.area).split(/\s+/)[0])}</span></div><div class="at-q2"><span class="at-mono">${iniciais(c.nome.replace('@', ''))}</span><small>${c.handle}</small></div><div class="at-q3">${c.foto('at-fcap', 'retrato')}<div class="at-veu"></div><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div></div>`,
    chrome:c => `<footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer>`,
    topico:(s, c) => `<div class="at-qa"><b>${s.n}</b></div>` + corpo('at-c-top', `${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    passo:(s, c) => `<div class="at-qa"><b>${s.n}</b><small>de ${s.tot}</small></div>` + corpo('at-c-passo', `${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    lista:(s, c) => `<div class="at-qf">${c.foto('', 'retrato')}</div><div class="at-box at-blt">${c.T('lt', c.d.lt, 'at-mt at-lt')}</div>` + corpo('at-c-lista', `<ol class="at-lista">${(c.d.lista || []).map((x, j) => `<li><i>${pad(j + 1)}</i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol>`),
    frase:(s, c) => corpo('at-c-frase', `${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    fim:(s, c) => `<div class="at-quads"><div><small>quem</small><b>${c.nome}</b></div><div><small>área</small><b>${c.area}</b></div><div><small>onde</small><b>${c.handle}</b></div><div class="at-qp">${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}</div></div>`
  },
  // M09 Ácido
  acido:{
    capa:c => `<header class="at-cab"><span>${c.AREA}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}</div><div class="at-print"><i class="at-fita"></i><header><b>Notificação</b><small>hoje, 09:12</small></header>${c.B('sub', c.d.sub, 'at-cs')}</div><div class="at-tira">arraste e anota →</div>`,
    chrome:c => `<header class="at-cab"><span>${c.AREA}</span><span>${pad(c.i)}/${pad(c.n)}</span></header><footer class="at-rod"><span>${c.handle}</span></footer>`,
    topico:(s, c) => `${c.foto('at-fundo', 'retrato')}` + corpo('at-c-top', `<div class="at-n">${pad(s.n)}</div>${c.T(s.p + '.t', s.t, 'at-mt')}<div class="at-tiracola"><i class="at-fita"></i>${c.B(s.p + '.d', s.d, 'at-md')}</div>`),
    lista:(s, c) => corpo('at-c-lista', `${c.T('lt', c.d.lt, 'at-mt at-lt')}<ol class="at-lista">${(c.d.lista || []).map((x, j) => `<li>${CAIXA_MAO(j < 2)}${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol>`),
    fim:(s, c) => corpo('at-c-fim', `<div class="at-anota">anota aí</div>${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-salvar">${SETA_MAO}<span>${IC.salva}</span></div><div class="at-arroba">${c.handle}</div>`)
  },
  // M10 Recorte Rasgado
  recorte:{
    capa:c => `<div class="at-recfoto">${c.foto('', 'retrato')}</div><div class="at-faixa-r">${RASGO('r1', '#FFFFFF')}<div class="at-box at-cv">${c.E('tag', c.d.tag, 'at-etq', 'span')}${c.T('titulo', c.d.titulo, 'at-ct')}</div></div><div class="at-nota-r">${c.B('sub', c.d.sub, 'at-cs')}</div><div class="at-grampo"></div><footer class="at-rod"><span>${c.handle}</span><span>arraste →</span></footer>`,
    chrome:c => `<footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<span class="at-etq">${pad(s.n)} · ${c.area}</span><div class="at-papel">${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}</div>`),
    passo:(s, c) => corpo('at-c-passo', `<span class="at-etq">passo ${s.n} de ${s.tot}</span><div class="at-papel">${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}</div>`),
    frase:(s, c) => corpo('at-c-frase', `<div class="at-jornal"><header>O DIÁRIO DO DIREITO · ${c.AREA}</header>${c.T('frase', c.d.frase, 'at-fr')}<div class="at-cols"><i></i><i></i><i></i></div></div><div class="at-anot">${c.E('autor', c.d.autor, '', 'span')} ↖</div>`),
    fim:(s, c) => corpo('at-c-fim', `<div class="at-bilhete">${RASGO('r2', '#FFFFFF')}<div>${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}</div></div><div class="at-carimbo-r">${c.handle}</div>`)
  },
  // M11 Riso 3 Tintas
  riso:{
    capa:c => `<div class="at-forma"></div><div class="at-forma2"></div><header class="at-cab"><span>${c.AREA}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div><dl class="at-fic"><div><dt>área</dt><dd>${c.area}</dd></div><div><dt>formato</dt><dd>${c.n > 1 ? c.n + ' págs.' : 'pôster'}</dd></div><div><dt>leitura</dt><dd>2 min</dd></div><div><dt>série</dt><dd>nº 07</dd></div></dl>`,
    chrome:c => `<header class="at-cab"><span>${c.AREA}</span><span>${pad(c.i)} / ${pad(c.n)}</span></header><footer class="at-rod"><span>${c.handle}</span><span>riso · 3 tintas</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-gn">${s.n}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    passo:(s, c) => corpo('at-c-passo', `<div class="at-gn">${s.n}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}<div class="at-prog">${Array.from({ length:s.tot }, (_, k) => `<i class="${k < s.n ? 'on' : ''}"></i>`).join('')}</div>`),
    frase:(s, c) => `<div class="at-meia"></div>` + K.frase(s, c),
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-ed">série nº 07 · impresso por ${c.handle}</div>`)
  },
  // M12 Painel de Dados
  painel:{
    capa:c => `${c.foto('at-fcap')}<header class="at-cab"><span>${c.AREA}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.d.num ? c.E('num', c.d.num, 'mx-t at-fit at-cn', 'b') : ''}${c.T('titulo', c.d.titulo, c.d.num ? 'at-ct' : 'at-ct at-ct-g')}${c.E('fonte', c.d.fonte || 'Fonte: ' + c.area, 'at-fonte')}</div>`,
    chrome:c => `<header class="at-cab"><span>${c.AREA}</span><span>${pad(c.i)}/${pad(c.n)}</span></header><footer class="at-rod"><span>${c.handle}</span><span>dados com fonte</span></footer>`,
    dado:(s, c) => corpo('at-c-dado', `<div class="at-dado">${c.E('num', c.d.num, 'mx-t at-fit at-dn', 'b')}${c.E('un', c.d.un, 'at-du', 'span')}</div><div class="at-barra"><i style="width:${Math.min(100, Math.max(12, parseFloat(String(c.d.num).replace(',', '.')) || 40))}%"></i></div>${c.B('dado', c.d.dado, 'at-md')}${c.E('fonte', c.d.fonte, 'at-fonte')}`),
    lista:(s, c) => corpo('at-c-lista', `${c.T('lt', c.d.lt, 'at-mt at-lt')}<table class="at-tab">${(c.d.lista || []).map((x, j) => `<tr class="${j === 1 ? 'at-dest' : ''}"><td>${pad(j + 1)}</td><td>${c.B('lista.' + j, x, '', 'span')}</td></tr>`).join('')}</table>`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<div class="at-comp"><div class="at-ca"><h4>antes · ${c.E('comp.a', k.a, '', 'span')}</h4><ul>${(k.la || []).map((x, j) => `<li>${c.B('comp.la.' + j, x, '', 'span')}</li>`).join('')}</ul></div><div class="at-cb"><h4>depois · ${c.E('comp.b', k.b, '', 'span')}</h4><ul>${(k.lb || []).map((x, j) => `<li>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul></div></div>`) },
    fim:(s, c) => corpo('at-c-fim', `<small class="at-ov">o que isso muda para você</small>${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-fonte">Dados: fontes oficiais citadas em cada página.</div>`)
  },
  // M13 Metáfora
  metafora:{
    capa:c => `${c.foto('at-fcap')}<div class="at-veu"></div><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div><div class="at-assin">${c.nome}</div>`,
    chrome:c => `<footer class="at-rod"><span>${c.nome}</span><span>${pad(c.i)} / ${pad(c.n)}</span></footer>`,
    topico:(s, c) => (s.n === 1 ? c.foto('at-fdet') : '') + corpo('at-c-top' + (s.n === 1 ? ' at-baixo' : ''), `<div class="at-n">${pad(s.n)}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    fim:(s, c) => `${c.foto('at-fcap at-outro')}<div class="at-veu"></div>` + corpo('at-c-fim at-baixo', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}`)
  },
  // M14 Monocromo Objeto
  monocromo:{
    capa:c => `<header class="at-cab"><span>${c.area}</span><span>01/${pad(c.n > 1 ? c.n : 6)} →</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}<div class="at-csw">${c.B('sub', c.d.sub, 'at-cs')}${SUB_MAO}</div></div>${c.foto('at-fobj', 'cadeado')}<div class="at-etq-m"><span>salve para depois</span></div>${SETA_MAO}`,
    chrome:c => `<header class="at-cab"><span>${c.area}</span><span>${pad(c.i)}/${pad(c.n)} ${c.i < c.n ? '→' : ''}</span></header><footer class="at-rod"><span>${c.handle}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-n">› ${pad(s.n)}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`) + (s.n === 2 ? c.foto('at-fobj at-pq', 'cadeado') : ''),
    frase:(s, c) => c.foto('at-fobj at-close', 'cadeado') + K.frase(s, c),
    fim:(s, c) => c.foto('at-fobj', 'cadeado', c.idt.foto, true) + corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-etq-m"><span>resolvido</span></div>`)
  },
  // M15 Publicação Oficial
  oficial:{
    capa:c => `<header class="at-ed2"><span>ANO XIII · Nº 214 · SEÇÃO 1</span><span>${c.AREA}</span></header><div class="at-titulo-of"><b>Diário do Direito</b><small>${c.handle}</small></div><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}</div><div class="at-ementa">${c.B('sub', c.d.sub, 'at-cs')}<div class="at-selo-of"><span>${iniciais(c.nome.replace('@', ''))}</span></div></div><i class="at-col1"></i><i class="at-col2"></i>`,
    chrome:c => `<header class="at-ed2"><span>DIÁRIO DO DIREITO · ${c.AREA}</span><span>pág. ${c.i}</span></header><footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<h5 class="at-art">Art. ${s.n}º</h5>${c.T(s.p + '.t', s.t, 'at-mt')}<div class="at-trad"><small>Em linguagem simples</small>${c.B(s.p + '.d', s.d, 'at-md')}</div>`),
    passo:(s, c) => corpo('at-c-passo', `<h5 class="at-art">§ ${s.n}º</h5>${c.T(s.p + '.t', s.t, 'at-mt')}<div class="at-trad"><small>Em linguagem simples</small>${c.B(s.p + '.d', s.d, 'at-md')}</div>`),
    lista:(s, c) => corpo('at-c-lista', `<h5 class="at-art">Quadro de documentos</h5>${c.T('lt', c.d.lt, 'at-mt at-lt')}<table class="at-tab">${(c.d.lista || []).map((x, j) => `<tr><td>${ROM[j]}</td><td>${c.B('lista.' + j, x, '', 'span')}</td></tr>`).join('')}</table>`),
    frase:(s, c) => corpo('at-c-frase', `<div class="at-extrato"><h5>EXTRATO</h5>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}</div>`),
    fim:(s, c) => corpo('at-c-fim', `<h5 class="at-art">Publique-se. Salve-se.</h5>${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-assin"><i></i><b>${c.nome}</b><small>Advocacia · OAB/UF</small></div>`)
  },
  // M16 Pedra & Couro
  pedra:{
    capa:c => `${c.foto('at-fcap')}<div class="at-veu"></div><div class="at-relevo">${iniciais(c.nome.replace('@', ''))}</div><div class="at-box at-cv">${c.E('tag', c.d.tag, 'at-over', 'span')}${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div>`,
    chrome:c => `<header class="at-cab"><span>${c.area}</span></header><footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)} · ${pad(c.n)}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-n">${ROM[s.n - 1]}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md at-capit')}`),
    frase:(s, c) => `<div class="at-bloco-b"></div>` + corpo('at-c-frase', `${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    fim:(s, c) => corpo('at-c-fim', `<div class="at-cartao"><div class="at-relevo">${iniciais(c.nome.replace('@', ''))}</div>${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<small>${c.nome} · ${c.area} · ${c.handle}</small></div>`)
  },
  // M17 Verde & Lavanda
  lavanda:{
    capa:c => `<div class="at-lav">${c.foto('at-fcap')}</div><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}</div><div class="at-box at-lsub">${c.B('sub', c.d.sub, 'at-cs')}</div><div class="at-pe-v"><span>${c.nome}</span><span>${c.area}</span></div>`,
    chrome:c => `<footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-n">${s.n}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    frase:(s, c) => corpo('at-c-frase', `${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    dado:(s, c) => `<div class="at-lav at-lav-m">${c.foto('at-fcap')}</div>` + K.dado(s, c),
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<b class="at-arroba">${c.handle}</b>`)
  },
  // M18 Transição
  transicao:{
    barras:(c, tot, k) => { const n = Math.max(1, 8 - Math.round(7 * (k - 1) / Math.max(1, tot - 1))), cor = ['var(--x4)', 'var(--ac2)', 'var(--x3)', 'var(--ac)'];
      return `<div class="at-barras ${n === 1 ? 'at-quadrado' : ''}">${Array.from({ length:n }, (_, j) => `<i style="background:${cor[j % 4]}"></i>`).join('')}</div>` },
    capa:c => `<header class="at-cab"><span>${c.area}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div>${L.transicao.barras(c, Math.max(c.n, 4), 1)}`,
    chrome:c => `<header class="at-cab"><span>${c.area}</span><span>${pad(c.i)}/${pad(c.n)}</span></header>${L.transicao.barras(c, c.n, c.i)}`,
    frase:(s, c) => corpo('at-c-frase at-cheio', `${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<small class="at-rec">recomeço</small>`)
  },
  // M19 Corte Diagonal
  corte:{
    fluxo:(cls = '') => `<svg class="at-fluxo ${cls}" viewBox="0 0 540 400" preserveAspectRatio="none">${Array.from({ length:12 }, (_, j) => `<path d="M-20 ${130 + j * 9} L${250 + j * 6} ${40 + j * 9} L560 ${40 + j * 9}" stroke="${j % 3 ? 'var(--ac2)' : 'var(--ac)'}" stroke-width="${j % 3 ? 1 : 1.6}" fill="none"/>`).join('')}</svg>`,
    capa:c => `${c.foto('at-fcap')}<div class="at-veu"></div>${L.corte.fluxo()}<header class="at-cab"><span>${c.AREA}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div>`,
    chrome:c => `<header class="at-cab"><span>${c.AREA}</span><span>${pad(c.i)}—${pad(c.n)}</span></header><footer class="at-rod"><span>${c.handle}</span></footer>`,
    dado:(s, c) => L.corte.fluxo('at-fl-dado') + K.dado(s, c),
    fim:(s, c) => `<svg class="at-fluxo at-conv" viewBox="0 0 540 675" preserveAspectRatio="none">${Array.from({ length:12 }, (_, j) => `<path d="M${-20 + j * 50} -10 L270 520" stroke="${j % 3 ? 'var(--ac2)' : 'var(--ac)'}" stroke-width="${j % 3 ? 1 : 1.6}" fill="none"/>`).join('')}</svg>` + corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-arroba">${c.handle}</div>`)
  },
  // M20 Ficha
  ficha:{
    capa:c => `<header class="at-cab"><span>FICHA DE CONFERÊNCIA · ${c.AREA}</span><span>Nº 0${(c.area.length * 37) % 900 + 100}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}<div class="at-campo"><small>NOME DO CASO</small><span class="at-mao-t">${esc(limpa(c.d.sub))}</span></div><div class="at-campo at-c2"><small>ÁREA</small><span class="at-mao-t">${c.area}</span><small>DATA</small><span class="at-mao-t">__/__/__</span></div></div><div class="at-carimbo-f">CONFIRA ANTES</div><footer class="at-rod"><span>${c.handle}</span><span>arraste para preencher →</span></footer>`,
    chrome:c => `<header class="at-cab"><span>FICHA · ${c.AREA}</span><span>folha ${c.i}/${c.n}</span></header><footer class="at-rod"><span>${c.handle}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-campo"><small>CAMPO ${pad(s.n)}</small>${c.T(s.p + '.t', s.t, 'at-mt')}</div><div class="at-campo"><small>RESPOSTA</small>${c.B(s.p + '.d', s.d, 'at-md at-mao-t')}</div>${s.n === 1 ? '<div class="at-corr">confira a data!</div>' : ''}`),
    passo:(s, c) => corpo('at-c-passo', `<div class="at-campo"><small>ETAPA ${s.n} DE ${s.tot}</small>${c.T(s.p + '.t', s.t, 'at-mt')}</div><div class="at-campo"><small>COMO FAZER</small>${c.B(s.p + '.d', s.d, 'at-md at-mao-t')}</div>`),
    lista:(s, c) => corpo('at-c-lista', `${c.T('lt', c.d.lt, 'at-mt at-lt')}<ol class="at-checks">${(c.d.lista || []).map((x, j) => `<li>${CAIXA_MAO(j % 3 !== 2)}${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol>`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<table class="at-tab"><tr><th>DOCUMENTO</th><th>${c.E('comp.a', k.a, '', 'span')}</th><th>${c.E('comp.b', k.b, '', 'span')}</th></tr>${(k.la || []).map((x, j) => `<tr><td>${j + 1}</td><td>${c.B('comp.la.' + j, x, '', 'span')}</td><td class="at-mao-t">${c.B('comp.lb.' + j, (k.lb || [])[j] || '', '', 'span')}</td></tr>`).join('')}</table>`) },
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-assin"><div><span class="at-mao-t">${c.nome}</span><small>ASSINATURA</small></div><div><span class="at-mao-t">${pad(new Date().getDate())}/${pad(new Date().getMonth() + 1)}</span><small>DATA</small></div></div><div class="at-carimbo-f at-rec">RECEBIDO</div>`)
  },
  // M21 Conversa
  conversa:{
    top:c => `<header class="at-conv">${c.foto('at-av', 'retrato', 'f1')}<div><b>${c.nome}</b><small>online</small></div></header>`,
    capa:c => `${L.conversa.top(c)}<div class="at-data">hoje</div><div class="at-box at-cv">${c.E('tag', c.d.tag, 'at-over', 'span')}<div class="at-bal at-cli at-gig">${c.T('titulo', c.d.titulo, 'at-ct')}<small>09:41</small></div><div class="at-bal at-adv">${c.B('sub', c.d.sub, 'at-cs')}<small>09:42 ${IC.lido}</small></div></div><footer class="at-rod"><span>isso é informação, não consulta</span><span>arraste →</span></footer>`,
    chrome:c => `${L.conversa.top(c)}<footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-bal at-cli">${c.T(s.p + '.t', s.t, 'at-mt')}<small>09:4${s.n + 2}</small></div><div class="at-bal at-adv">${c.B(s.p + '.d', s.d, 'at-md')}<small>09:4${s.n + 3} ${IC.lido}</small></div>`),
    passo:(s, c) => corpo('at-c-passo', `<div class="at-bal at-adv"><small class="at-pp">passo ${s.n}/${s.tot}</small>${c.T(s.p + '.t', s.t, 'at-mt')}</div><div class="at-bal at-adv">${c.B(s.p + '.d', s.d, 'at-md')}<small>10:0${s.n} ${IC.lido}</small></div>`),
    lista:(s, c) => corpo('at-c-lista', `<div class="at-bal at-cli">${c.T('lt', c.d.lt, 'at-mt')}<small>10:12</small></div><div class="at-bal at-adv"><ol class="at-lista">${(c.d.lista || []).map((x, j) => `<li><i>${j + 1}.</i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol><small>10:13 ${IC.lido}</small></div>`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<div class="at-bal at-cli"><b>${c.E('comp.a', k.a, '', 'span')}</b>: ${(k.la || []).map((x, j) => c.B('comp.la.' + j, x, '', 'span')).join(', ')}<small>10:20</small></div><div class="at-bal at-adv"><div class="at-anx">${IC.doc}<div><b>${c.E('comp.b', k.b, '', 'span')}.pdf</b><small>documento · 1 página</small></div></div><ul class="at-lista">${(k.lb || []).map((x, j) => `<li><i>✓</i>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul><small>10:21 ${IC.lido}</small></div>`) },
    frase:(s, c) => corpo('at-c-frase', `<div class="at-bal at-adv at-audio"><span class="at-play"></span><svg viewBox="0 0 200 30">${Array.from({ length:40 }, (_, j) => `<rect x="${j * 5}" y="${15 - (3 + (j * 7919 % 11))}" width="2.6" height="${2 * (3 + (j * 7919 % 11))}" rx="1.3" fill="currentColor"/>`).join('')}</svg><small>0:24</small></div><div class="at-bal at-adv"><small class="at-pp">transcrição</small>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}</div>`),
    dado:(s, c) => corpo('at-c-dado', `<div class="at-bal at-cli">E quanto tempo eu tenho?<small>10:30</small></div><div class="at-bal at-adv"><div class="at-dado">${c.E('num', c.d.num, 'mx-t at-fit at-dn', 'b')}${c.E('un', c.d.un, 'at-du', 'span')}</div>${c.B('dado', c.d.dado, 'at-md')}${c.E('fonte', c.d.fonte, 'at-fonte')}</div>`),
    fim:(s, c) => corpo('at-c-fim', `<div class="at-bal at-adv">${c.T('fim.titulo', s.titulo, 'at-mt')}${c.B('fim.sub', s.sub, 'at-md')}<small>10:45 ${IC.lido}</small></div><p class="at-aviso-c">Isso é informação, não consulta. Cada caso tem detalhes próprios.</p><div class="at-digitar"><span>Escreva sua dúvida nos comentários…</span><i>${IC.seta}</i></div>`)
  },
  // M22 Verbete
  verbete:{
    capa:c => `<header class="at-cab"><span>JURIDIQUÊS · ${esc(limpa(c.d.titulo).trim()[0] || 'J').toUpperCase()} · 117</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}<div class="at-sil">${c.d.silabas ? c.E('silabas', c.d.silabas, '', 'span') : esc(c.area)}</div><div class="at-cl">${c.E('classe', c.d.classe || 'loc.', '', 'i')} <span>${c.area}</span></div>${c.B('sub', c.d.sub, 'at-cs')}</div><footer class="at-rod"><span>${c.nome}</span><span>arraste para as acepções →</span></footer>`,
    chrome:c => `<header class="at-cab"><span>JURIDIQUÊS · ${esc(limpa(c.d.titulo).trim()[0] || 'J').toUpperCase()}</span><span>${116 + c.i}</span></header><footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-acep"><b>${s.n}.</b><div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}</div></div>`),
    passo:(s, c) => corpo('at-c-passo', `<div class="at-acep"><b>${s.n}.</b><div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}</div></div>`),
    lista:(s, c) => corpo('at-c-lista', `${c.T('lt', c.d.lt, 'at-mt at-lt')}<ol class="at-lista">${(c.d.lista || []).map((x, j) => `<li><i>${j + 1}.</i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol><p class="at-vt"><i>V. também:</i> prova, protocolo, prazo.</p>`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<h5 class="at-nc">não confundir com</h5><div class="at-comp"><div class="at-ca"><h4>${c.E('comp.a', k.a, '', 'span')}</h4><ul>${(k.la || []).map((x, j) => `<li>${c.B('comp.la.' + j, x, '', 'span')}</li>`).join('')}</ul></div><div class="at-cb"><h4>${c.E('comp.b', k.b, '', 'span')}</h4><ul>${(k.lb || []).map((x, j) => `<li>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul></div></div>`) },
    frase:(s, c) => corpo('at-c-frase', `<small class="at-ex">Ex.:</small>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-indice"><small>Já no dicionário</small><span>jurisprudência</span><span>usucapião</span><span>trânsito em julgado</span><span>liminar</span></div>`)
  },
  // M23 Sinalização
  placa:{
    capa:c => `<div class="at-box at-pcol"><div class="at-plq"><div class="at-pl-in"><div class="at-pl-top"><span>${IC.seta}</span><small>${c.AREA}</small></div>${c.T('titulo', c.d.titulo, 'at-ct')}</div></div><div class="at-apoio">${c.B('sub', c.d.sub, 'at-cs')}</div></div><footer class="at-rod"><span>${c.handle}</span><span>siga →</span></footer><div class="at-zebra"></div>`,
    chrome:c => `<footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer><div class="at-zebra"></div>`,
    topico:(s, c) => corpo('at-c-top', `<div class="at-plq at-pp"><div class="at-pl-in"><div class="at-pl-top"><span>${[IC.seta, IC.setaC, IC.setaE][(s.n - 1) % 3]}</span><small>${pad(s.n)}</small></div>${c.T(s.p + '.t', s.t, 'at-mt')}</div></div>${c.B(s.p + '.d', s.d, 'at-md')}`),
    passo:(s, c) => corpo('at-c-passo', `<div class="at-plq at-pp"><div class="at-pl-in"><div class="at-pl-top"><span>${IC.seta}</span><small>etapa ${s.n}/${s.tot}</small></div>${c.T(s.p + '.t', s.t, 'at-mt')}</div></div>${c.B(s.p + '.d', s.d, 'at-md')}`),
    lista:(s, c) => corpo('at-c-lista', `<div class="at-plq at-orient"><div class="at-pl-in">${c.T('lt', c.d.lt, 'at-mt at-lt')}<ol class="at-lista">${(c.d.lista || []).map((x, j) => `<li><i>${[IC.setaC, IC.seta, IC.setaE, IC.setaB][j % 4]}</i>${c.B('lista.' + j, x, '', 'span')}</li>`).join('')}</ol></div></div>`),
    frase:(s, c) => corpo('at-c-frase', `<div class="at-losango"><span>!</span></div>${c.T('frase', c.d.frase, 'at-fr')}${c.E('autor', c.d.autor, 'at-autor')}`),
    comp:(s, c) => { const k = c.d.comp || {}; return corpo('at-c-comp', `<div class="at-comp"><div class="at-ca"><h4>${IC.x}${c.E('comp.a', k.a, '', 'span')}</h4><ul>${(k.la || []).map((x, j) => `<li>${c.B('comp.la.' + j, x, '', 'span')}</li>`).join('')}</ul></div><div class="at-cb"><h4>${IC.check}${c.E('comp.b', k.b, '', 'span')}</h4><ul>${(k.lb || []).map((x, j) => `<li>${c.B('comp.lb.' + j, x, '', 'span')}</li>`).join('')}</ul></div></div>`) },
    fim:(s, c) => corpo('at-c-fim', `<div class="at-plq at-info"><div class="at-pl-in"><div class="at-pl-top"><span>${IC.info}</span><small>informação</small></div>${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}<b class="at-arroba">${c.handle}</b></div></div>${c.B('fim.sub', s.sub, 'at-md')}`)
  },
  // M24 Cartão de Embarque
  embarque:{
    cod:(c) => [esc(c.d.de || 'VOC'), esc(c.d.para || sigla(c.d.area))],
    barras:'<div class="at-bar">' + Array.from({ length:38 }, (_, j) => `<i style="width:${[1, 2, 3, 1, 2][j * 7 % 5]}px"></i>`).join('') + '</div>',
    capa:c => { const [a, b] = L.embarque.cod(c); return `<div class="at-cartao-e"><header><span>${IC.aviao}CARTÃO DE EMBARQUE</span><span>${c.handle}</span></header><div class="at-rota"><div><small>DE</small><b>${a}</b></div><i>${IC.aviao}</i><div><small>PARA</small><b>${b}</b></div></div><div class="at-status">${c.E('status', c.d.status || 'Atenção', '', 'span')}</div><div class="at-box at-cv">${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div><div class="at-picote"></div><div class="at-canhoto"><div><small>PASSAGEIRO</small><b>você</b></div><div><small>PORTÃO</small><b>${c.n > 1 ? pad(c.n) : '01'}</b></div>${L.embarque.barras}</div></div>` },
    chrome:c => `<header class="at-cab"><span>${c.AREA}</span><span>${pad(c.i)}/${pad(c.n)}</span></header><footer class="at-rod"><span>${c.handle}</span><span>guarde seu cartão</span></footer>`,
    campos:(c, n, t, d, rot) => `<div class="at-cartao-e at-miolo-e"><div class="at-campos"><div><small>${rot[0]}</small><b>${pad(n)}</b></div><div class="at-lg"><small>${rot[1]}</small>${t}</div></div><div class="at-picote"></div><div class="at-canhoto"><div class="at-lg"><small>${rot[2]}</small>${d}</div></div></div>`,
    topico:(s, c) => `<div class="at-box at-corpo at-c-top">${L.embarque.campos(c, s.n, c.T(s.p + '.t', s.t, 'at-mt'), c.B(s.p + '.d', s.d, 'at-md'), ['DIREITO', 'QUANDO', 'O QUE PEDIR'])}</div>`,
    passo:(s, c) => corpo('at-c-passo', `<div class="at-hora"><div><small>PREVISTO</small><b>${pad(6 + s.n * 2)}:00</b></div><i></i><div><small>REAL</small><b class="at-at">${pad(7 + s.n * 2)}:${s.n * 15 % 60 || '00'}</b></div></div><small class="at-pp">etapa ${s.n}/${s.tot}</small>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    fim:(s, c) => corpo('at-c-fim', `${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<div class="at-canhoto at-solto"><div><small>EMBARQUE</small><b>${c.handle}</b></div>${L.embarque.barras}</div>`)
  },
  // M25 Duotom
  duotom:{
    capa:c => `${c.foto('at-fcap')}<div class="at-veu"></div><header class="at-cab"><span>${c.area}</span><span>${c.handle}</span></header><div class="at-box at-cv">${c.E('tag', c.d.tag, 'at-over', 'span')}${c.T('titulo', c.d.titulo, 'at-ct')}${c.B('sub', c.d.sub, 'at-cs')}</div>`,
    chrome:c => `<footer class="at-rod"><span>${c.handle}</span><span>${pad(c.i)}/${pad(c.n)}</span></footer>`,
    topico:(s, c) => (s.n % 2 ? c.foto('at-fmeia') : '') + corpo('at-c-top' + (s.n % 2 ? ' at-baixo' : ''), `<div class="at-n">${pad(s.n)}</div>${c.T(s.p + '.t', s.t, 'at-mt')}${c.B(s.p + '.d', s.d, 'at-md')}`),
    lista:(s, c) => !c.edit && !['f1', 'f2', 'f3'].every(k => c.fotos[k]) ? K.lista(s, c) : corpo('at-c-lista', `${c.T('lt', c.d.lt, 'at-mt at-lt')}<div class="at-tira3">${(c.d.lista || []).slice(0, 3).map((x, j) => `<figure>${c.foto('', 'retrato', ['f1', 'f2', 'f3'][j])}<figcaption>${c.B('lista.' + j, x, '', 'span')}</figcaption></figure>`).join('')}</div>${(c.d.lista || []).length > 3 ? `<ol class="at-lista">${c.d.lista.slice(3).map((x, j) => `<li><i>${pad(j + 4)}</i>${c.B('lista.' + (j + 3), x, '', 'span')}</li>`).join('')}</ol>` : ''}`),
    fim:(s, c) => corpo('at-c-fim', `${c.foto('at-fret')}${c.T('fim.titulo', s.titulo, 'at-mt at-ft')}${c.B('fim.sub', s.sub, 'at-md')}<b class="at-arroba">${c.handle}</b>`)
  }
};

// Ajuste automático: aplica --tk uma vez e reduz títulos (e, no limite, o texto) até nada estourar a caixa.
// Se mesmo no mínimo algo estourar, marca o slide com data-estouro="1" para o editor avisar.
function ajusta(raiz) {
  const sls = raiz.classList?.contains('at') ? [raiz] : [...raiz.querySelectorAll('.mx.at')];
  sls.forEach(sl => {
    const tk = parseFloat(sl.style.getPropertyValue('--tk')) || 1;
    const fits = [...sl.querySelectorAll('.at-fit')], bs = [...sl.querySelectorAll('.at-b')];
    [...fits, ...bs].forEach(t => { if (!t.dataset.fs) t.dataset.fs = parseFloat(getComputedStyle(t).fontSize); t.style.fontSize = t.dataset.fs * (t.classList.contains('at-fit') ? tk : 1) + 'px' });
    const estoura = el => { const box = el.classList.contains('at-box'); if (!box && el.scrollWidth > el.clientWidth + 2) return true; if (el.classList.contains('at-dn')) return false;
      if (el.classList.contains('at-fit')) { const mh = parseFloat(getComputedStyle(el).maxHeight); return mh > 0 && el.clientHeight >= mh - 1 && el.scrollHeight > el.clientHeight + 2 }
      const r = el.getBoundingClientRect(), k = r.width / (el.offsetWidth || 1) || 1;
      return [...el.children].some(f => { const q = f.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + 2 * k || q.right > r.right + 3 * k || q.left < r.left - 3 * k || q.top < r.top - 2 * k) }) };
    const caixas = [...sl.querySelectorAll('.at-box')];
    const ruim = () => fits.filter(estoura).concat(caixas.filter(estoura).flatMap(b => [...b.querySelectorAll('.at-fit')]));
    for (let n = 0, r; n < 40 && (r = ruim()).length; n++) {
      let mexeu = false;
      new Set(r).forEach(t => { const fs = parseFloat(t.style.fontSize), min = t.dataset.fs * .42; if (fs * .94 >= min) { t.style.fontSize = fs * .94 + 'px'; mexeu = true } });
      if (!mexeu) { const b = bs.filter(t => parseFloat(t.style.fontSize) * .95 >= Math.max(13, t.dataset.fs * .8)); if (!b.length) break; b.forEach(t => t.style.fontSize = parseFloat(t.style.fontSize) * .95 + 'px') }
    }
    const final = fits.some(estoura) || caixas.some(estoura); if (final) sl.dataset.estouro = '1'; else delete sl.dataset.estouro;
  });
}

const FAMILIAS = [...new Set(IDT.flatMap(i => i.f.fam))];
const urlDe = fams => 'https://fonts.googleapis.com/css2?' + fams.map(f => 'family=' + FAM[f]).join('&') + '&display=swap';
const FONTES_URL = urlDe(FAMILIAS);
const fontesDe = idt => urlDe(idt.f.fam);
const HL = ['tarja', 'manuscrita', 'recorte', 'faixa', 'duasvozes', 'corte', 'caneta', 'cor', 'italico', 'caixa', 'sublinhado', 'marcatexto'];
return { nome:'Ateliê', IDT, PACKS, TPL, slides, ajusta, FONTES_URL, FAMILIAS, FAM, fontesDe, HL, temFoto:true };
})();
