/* Autorais · linha "Editorial e impresso": cinco identidades, cada uma com o próprio sistema de capas, miolos e fechamento.
   gazeta (jornal diário), veredito (revista de comportamento), bolso (coleção de livros de bolso),
   anuario (ensaio acadêmico / anuário) e zine (jornal de bairro impresso em 2 cores).
   CSS em autorais-editorial.css, sempre com o prefixo .au-<id>. Contrato em autorais.js. */
(() => {
const REG = window.AUTORAIS_REG || (window.AUTORAIS_REG = []);
const ROMANO = n => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][n] || String(n);

/* ============================================================ GAZETA · jornal diário ============================================================ */
{
const mast = (x, cls = '') => `<div class="gz-mast ${cls}"><div class="gz-mn">Gazeta Jurídica</div><div class="gz-ml"><span>Edição de hoje</span>${x.tag('gz-mt')}${x.marcaP('gz-mm')}</div></div>`;
const pe = x => `<div class="gz-pe"><span>${x.nome}</span>${x.pag('gz-pg')}</div>`;
const rh = x => `<div class="gz-rh"><span class="gz-rh-n">Gazeta Jurídica</span><span>${x.AREA}</span>${x.pag('gz-pg')}</div>`;
const capa = (v, x) => {
  if (v === 'foto') return `${x.foto('f1', 'gz-bleed')}<div class="gz-veu-t au-deco"></div><div class="gz-veu-b"></div>${mast(x, 'gz-mast-w')}
    <div class="au-box gz-f-box"><span class="gz-kick-r">${x.area}</span>${x.titulo('gz-f-tit')}${x.sub('gz-f-sub')}</div>`;
  if (v === 'coluna') return `${mast(x)}<div class="gz-c-fig">${x.foto('f1', 'gz-c-foto')}<div class="gz-leg">${x.nome}, na redação. <i>Foto: arquivo</i></div></div>
    <div class="au-box gz-c-box"><span class="gz-kick">Reportagem</span>${x.titulo('gz-c-tit')}<div class="gz-fio au-deco"></div>${x.sub('gz-c-sub')}<div class="gz-cont">Leia mais nas próximas páginas ›</div></div>${pe(x)}`;
  if (v === 'extra') return `${x.foto('f1', 'gz-bleed')}<div class="gz-veu-e"></div><div class="gz-x-selo au-selo"><b>Extra</b><span>Edição especial</span></div>${x.marcaP('gz-x-m')}
    <div class="au-box gz-x-box"><div class="gz-x-papel">${x.tag('gz-x-tag')}${x.titulo('gz-x-tit')}</div>${x.sub('gz-x-sub')}</div>`;
  if (v === 'entrevista') return `${x.foto('f1', 'gz-e-foto')}<div class="gz-e-mast"><span class="gz-mn">Gazeta Jurídica</span></div>
    <div class="au-box gz-e-box"><span class="gz-kick-r">Entrevista</span><div class="gz-aspas au-deco">“</div>${x.titulo('gz-e-tit')}<div class="gz-fio au-deco"></div>${x.sub('gz-e-sub')}<div class="gz-e-ass">${x.nomeP('gz-e-nome')}${x.tag('gz-e-tag')}</div></div>`;
  if (v === 'recorte') return `<div class="gz-mesa au-deco"></div><div class="gz-r-papel"><div class="gz-r-topo"><span>Gazeta Jurídica</span>${x.tag('gz-mt')}<span>pág. 7</span></div>
    <div class="au-box gz-r-box">${x.titulo('gz-r-tit')}<div class="gz-r-corpo">${x.foto('f1', 'gz-r-foto')}${x.sub('gz-r-sub')}</div></div></div><div class="gz-fita au-deco"></div>${x.marcaP('gz-r-m')}`;
  if (v === 'aviso') return `${mast(x)}<div class="gz-greek gz-greek-l au-deco">${'<i></i>'.repeat(14)}</div><div class="gz-greek gz-greek-r au-deco">${'<i></i>'.repeat(14)}</div>
    <div class="au-box gz-a-box"><span class="gz-a-cab">Aviso ao leitor</span>${x.titulo('gz-a-tit')}${x.sub('gz-a-sub')}<span class="gz-a-trat">Tratar com ${x.nome}</span></div>${pe(x)}`;
  // primeira página
  return `${mast(x)}<div class="au-box gz-p-box">${x.titulo('gz-p-tit')}</div><div class="gz-p-fig">${x.foto('f1', 'gz-p-foto')}<div class="gz-leg">Na foto, ${x.nome}. <i>Arquivo</i></div></div>
    <div class="au-box gz-p-lead">${x.sub('gz-lead')}<div class="gz-cont">Continua na página 2 ›</div></div>${pe(x)}`;
};
const miolo = (t, it, x) => {
  const num = it.dado || x.num(it.d), T = x.T(it.p + '.t', it.t), D = c => x.B(it.p + '.d', it.d, c);
  if (t === 'numeros' && !num) t = it.n % 2 ? 'noticia' : 'breves';
  if (t === 'oficial' && !it.lei) t = it.n % 2 ? 'cartas' : 'opiniao';
  if (t === 'numeros') return `${rh(x)}<div class="au-box gz-n-box"><span class="gz-kick-r gz-n-k">Em números</span>${x.E(it.p + '.dado', num, 'au-fit gz-num')}
    <div class="gz-n-lin"><div class="gz-n-t">${x.T(it.p + '.t', it.t, 'gz-n-tt')}</div>${D('gz-n-d')}</div></div><div class="gz-barras au-deco">${[38, 62, 45, 80, 100].map((h, j) => `<i style="height:${h}%"${j === 4 ? ' class="on"' : ''}></i>`).join('')}</div>`;
  if (t === 'cartas') return `${rh(x)}<div class="au-box gz-k-box"><div class="gz-k-cab">Cartas à redação</div><div class="gz-k-carta"><span class="gz-kick">Pergunta do leitor</span>${x.T(it.p + '.t', it.t, 'gz-k-t')}<span class="gz-k-ass">Enviada por um seguidor</span></div>
    <span class="gz-kick-r">A redação responde</span>${D('gz-k-d')}</div>`;
  if (t === 'oficial') return `<div class="gz-o-faixa"><span>Diário das Leis</span><span>Seção de consulta</span>${x.pag('gz-pg')}</div><div class="au-box gz-o-box"><span class="gz-kick">Ementa</span>${x.T(it.p + '.t', it.t, 'gz-o-t')}
    <div class="gz-o-lei">${x.E(it.p + '.lei', it.lei, 'au-fit gz-o-art')}<span class="gz-o-txt">Texto em vigor</span></div>${D('gz-o-d')}</div>`;
  if (t === 'opiniao') return `${rh(x)}<div class="gz-op-cab">${x.foto('f1', 'gz-op-foto')}<div><span class="gz-kick-r">Opinião</span><div class="gz-op-nome">${x.nome}</div></div></div>
    <div class="au-box gz-op-box"><div class="gz-aspas au-deco">“</div>${x.T(it.p + '.t', it.t, 'gz-op-t')}${D('gz-op-d')}</div>`;
  if (t === 'breves') return `${rh(x)}<div class="au-box gz-b-box"><span class="gz-kick-r">Breves</span>${x.T(it.p + '.t', it.t, 'gz-b-t')}${D('gz-b-d')}</div>
    <div class="gz-b-lado"><span class="gz-kick">Nesta edição</span><ol>${(x.d.itens || []).map((o, j) => `<li${j === it.n - 1 ? ' class="on"' : ''}><b>pág. ${j + 2}</b>${x.esc(x.limpa(o.t))}</li>`).join('')}</ol></div>`;
  // notícia
  return `${rh(x)}<div class="au-box gz-no-box"><span class="gz-kick">${x.area}</span>${x.T(it.p + '.t', it.t, 'gz-no-t')}<div class="gz-fio au-deco"></div>${D('gz-cols')}
    <div class="gz-no-fig">${x.foto(it.n % 2 ? 'f2' : 'f3', 'gz-no-foto', it.n % 2 ? 'livros' : 'fachada')}<div class="gz-leg">Imagem da reportagem. <i>Arquivo</i></div></div></div>`;
};
const fim = x => `${mast(x)}<div class="au-box gz-fi-box"><span class="gz-kick-r">Expediente</span>${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para consultar depois')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'gz-fi-sub') : ''}</div>
  <div class="gz-fi-cols"><div>${x.IC.salva}<b>Recorte e guarde</b><span>Salve este post</span></div><div>${x.IC.envia}<b>Passe adiante</b><span>Mande para quem precisa</span></div><div>${x.IC.fala}<b>Escreva à redação</b><span>Comente a sua dúvida</span></div></div>
  <div class="gz-fi-red"><span>Redação</span><b>${x.nome}</b>${x.marcaP('gz-fi-m')}</div>`;
REG.push({ id:'gazeta', nome:'Gazeta', desc:'Jornal diário impresso: cabeçalho em letra gótica, fios duplos, manchete em serifa, foto com legenda, colunas e cartas do leitor.',
  ideal:['Consumidor', 'Trabalhista', 'Previdenciário', 'Família'],
  c:{ bg:'#EEE9DF', sf:'#E1DACB', ink:'#171614', mu:'#5D5950', ac:'#B3241C', ac2:'#171614', on:'#FFFFFF' }, p:{ p1:'#CFC8B9', p2:'#4A4640', p3:'#E9E3D6' },
  f:{ t:"'Libre Caslon Text', Georgia, serif", b:"'Source Serif 4', Georgia, serif", s:"'Libre Caslon Text', Georgia, serif",
    fam:['Libre Caslon Text:ital,wght@0,400;0,700;1,400', 'Source Serif 4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400', 'UnifrakturMaguntia', 'Oswald:wght@500;600'], tw:700, lh:1.04, tl:'-0.012em' },
  hl:'italico', capa:'primeira',
  capas:[['primeira', 'Primeira página', 'separada'], ['foto', 'Foto de capa', 'fundo'], ['coluna', 'Foto na coluna', 'lado'], ['extra', 'Edição extra', 'fundo'], ['entrevista', 'Entrevista', 'lado'], ['recorte', 'Recorte de jornal', 'separada'], ['aviso', 'Aviso ao leitor', 'tipo']],
  miolos:['noticia', 'numeros', 'cartas', 'oficial', 'opiniao', 'breves'],
  escolhe:it => it.lei ? 'oficial' : it.dado ? 'numeros' : null,
  render:{ capa, miolo, fim } });
}

/* ============================================================ VEREDITO · revista de comportamento ============================================================ */
{
const logo = (cls = '') => `<div class="vd-logo ${cls}"><svg viewBox="0 0 476 84" preserveAspectRatio="none"><text x="238" y="77" text-anchor="middle">VEREDITO</text></svg></div>`;
const logoV = (cls = '') => `<div class="vd-logov ${cls}"><svg viewBox="0 0 84 476" preserveAspectRatio="none"><text transform="translate(77 238) rotate(-90)" text-anchor="middle">VEREDITO</text></svg></div>`;
const barras = cls => `<div class="vd-barras au-deco ${cls}">${'3121142113211231'.split('').map((w, j) => `<i style="width:${w}px;margin-right:${(j * 7) % 3 + 1}px"></i>`).join('')}</div>`;
const rh = x => `<div class="vd-rh"><span class="vd-rh-n">Veredito</span><span>${x.AREA}</span>${x.pag('vd-pg')}</div>`;
const capa = (v, x) => {
  if (v === 'split') return `${x.foto('f1', 'vd-s-foto')}<div class="vd-s-veu au-deco"></div>${logoV('vd-s-logo')}<div class="vd-s-painel"></div>
    <div class="au-box vd-s-box">${x.tag('vd-k')}${x.titulo('vd-s-tit')}<div class="vd-s-fio au-deco"></div>${x.sub('vd-s-sub')}${x.marcaP('vd-s-m')}</div>`;
  if (v === 'retrato') return `${logo('vd-logo-i')}<div class="vd-r-ed"><span>Edição de ${x.area}</span>${x.marcaP()}</div>${x.foto('f1', 'vd-r-foto')}
    <div class="au-box vd-r-box">${x.tag('vd-k')}${x.titulo('vd-r-tit')}${x.sub('vd-r-sub')}</div>`;
  if (v === 'contato') return `${logo('vd-logo-i vd-logo-p')}<div class="vd-c-film au-deco"></div><div class="vd-c-fr">${['f1', 'f2', 'f3'].map((f, j) => `<div class="vd-c-q">${x.foto(f, 'vd-c-foto', ['retrato', 'mesa', 'livros'][j])}<span>${12 + j}A</span></div>`).join('')}</div>
    <div class="au-box vd-c-box">${x.tag('vd-k')}${x.titulo('vd-c-tit')}${x.sub('vd-c-sub')}</div>${x.marcaP('vd-c-m')}`;
  if (v === 'duotone') return `${x.foto('f1', 'vd-bleed vd-duo-f')}<div class="vd-duo au-deco"></div><div class="vd-duo-v au-deco"></div>${logo('vd-logo-w')}
    <div class="au-box vd-d-box">${x.tag('vd-d-tag')}${x.titulo('vd-d-tit')}${x.sub('vd-d-sub')}</div>${x.marcaP('vd-d-m')}`;
  if (v === 'indice') return `${logo('vd-logo-i')}<div class="au-box vd-i-box">${x.titulo('vd-i-tit')}</div><div class="vd-i-pe">${x.tag('vd-i-tag')}${x.sub('vd-i-sub')}${x.marcaP('vd-i-m')}</div>`;
  if (v === 'faixa') return `${x.foto('f1', 'vd-f-foto')}<div class="vd-f-veu au-deco"></div>${logo('vd-logo-w vd-f-logo')}
    <div class="au-box vd-f-box">${x.tag('vd-k')}${x.titulo('vd-f-tit')}</div><div class="au-box vd-f-lado">${x.sub('vd-f-sub')}${x.marcaP('vd-f-m')}</div>`;
  // capa clássica com chamadas laterais
  return `${x.foto('f1', 'vd-bleed')}<div class="vd-veu-t au-deco"></div><div class="vd-veu-b au-deco"></div>${logo('vd-logo-w')}
    <div class="au-box vd-ch">${x.tag('vd-ch-k')}${x.sub('vd-ch-t')}<span class="vd-ch-k vd-ch-2">Nesta edição</span><span class="vd-ch-t2">Direitos explicados sem juridiquês</span></div>
    <div class="vd-cod">${barras('')}${x.marcaP('vd-cod-m')}</div><div class="au-box vd-m-box">${x.titulo('vd-m-tit')}</div>`;
};
const miolo = (t, it, x) => {
  const num = it.dado || x.num(it.d), D = c => x.B(it.p + '.d', it.d, c);
  if (t === 'dado' && !num) t = it.n % 2 ? 'materia' : 'citacao';
  if (t === 'lei' && !it.lei) t = it.n % 2 ? 'entrevista' : 'foto';
  if (t === 'entrevista') return `${rh(x)}<div class="au-box vd-e-box"><div class="vd-e-q"><span class="vd-e-l au-deco">P.</span>${x.T(it.p + '.t', it.t, 'vd-e-t')}</div>
    <div class="vd-e-r"><span class="vd-e-l au-deco">R.</span>${D('vd-e-d')}</div></div>`;
  if (t === 'dado') return `${rh(x)}<div class="vd-n-lab au-deco">em números</div><div class="au-box vd-n-box">${x.E(it.p + '.dado', num, 'au-fit vd-num')}<div class="vd-n-fio au-deco"></div>${x.T(it.p + '.t', it.t, 'vd-n-t')}${D('vd-n-d')}</div>`;
  if (t === 'lei') return `<div class="vd-escuro au-deco"></div>${rh(x)}<div class="au-box vd-l-box"><div class="vd-l-aspas au-deco">“</div>${x.E(it.p + '.lei', it.lei, 'au-fit vd-l-lei')}
    <div class="vd-l-pe">${x.T(it.p + '.t', it.t, 'vd-l-t')}${D('vd-l-d')}</div></div>`;
  if (t === 'foto') return `${x.foto(it.n % 2 ? 'f2' : 'f3', 'vd-fo-foto', it.n % 2 ? 'mesa' : 'retrato')}<span class="vd-fo-leg">Foto · ${x.nome}</span>${x.pag('vd-fo-pg')}
    <div class="au-box vd-fo-box">${x.T(it.p + '.t', it.t, 'vd-fo-t')}${D('vd-fo-d')}</div>`;
  if (t === 'citacao') return `${rh(x)}<div class="au-box vd-q-box">${x.T(it.p + '.t', it.t, 'vd-q-t')}<div class="vd-q-fio au-deco"></div>${D('vd-q-d')}<div class="vd-q-fio au-deco"></div><span class="vd-q-ass">${x.nome}</span></div>`;
  return `${rh(x)}<div class="au-box vd-ma-box"><span class="vd-k">${x.area}</span>${x.T(it.p + '.t', it.t, 'vd-ma-t')}${D('vd-ma-d')}<span class="vd-ma-c">continua ›</span></div>`;
};
const fim = x => `${logo('vd-logo-i')}<div class="au-box vd-fi-box"><span class="vd-k">Na próxima edição</span>${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para consultar depois', 'vd-fi-t')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'vd-fi-sub') : ''}</div>
  <div class="vd-cupom"><div>${x.IC.salva}<b>Salve</b><span>para reler quando precisar</span></div><div>${x.IC.envia}<b>Compartilhe</b><span>com quem vive isso</span></div><div>${x.IC.fala}<b>Comente</b><span>a sua pergunta</span></div></div>
  <div class="vd-fi-pe"><div><b>${x.nome}</b>${x.marcaP('vd-fi-m')}</div>${barras('vd-fi-cod')}</div>`;
REG.push({ id:'veredito', nome:'Veredito', desc:'Revista de comportamento: logotipo em Didot que ocupa a largura, chamadas laterais, fotos de editorial e entrevista em pergunta e resposta.',
  ideal:['Família', 'Sucessões', 'Consumidor', 'Digital'],
  c:{ bg:'#F4EFEA', sf:'#EADFD5', ink:'#141111', mu:'#6E645D', ac:'#D8432B', ac2:'#141111', on:'#FFFFFF' }, p:{ p1:'#E4D4C9', p2:'#2B2321', p3:'#F4E6DC' },
  f:{ t:"'Bodoni Moda', 'Didot', serif", b:"'Jost', 'Futura', sans-serif", s:"'Bodoni Moda', serif",
    fam:['Bodoni Moda:ital,opsz,wght@0,6..96,400;0,6..96,700;0,6..96,900;1,6..96,400;1,6..96,700', 'Jost:wght@400;500;600'], tw:400, lh:.98, tl:'-0.02em' },
  hl:'italico', capa:'capa',
  capas:[['capa', 'Capa com chamadas', 'fundo'], ['split', 'Foto e painel', 'lado'], ['retrato', 'Retrato em arco', 'separada'], ['contato', 'Folha de contato', 'separada'], ['duotone', 'Duotone', 'fundo'], ['faixa', 'Faixa de foto', 'lado'], ['indice', 'Só tipografia', 'tipo']],
  miolos:['materia', 'entrevista', 'dado', 'foto', 'lei', 'citacao'],
  escolhe:it => it.lei ? 'lei' : it.dado ? 'dado' : null,
  render:{ capa, miolo, fim } });
}

/* ============================================================ BOLSO · coleção de livros de bolso ============================================================ */
{
const emb = (cls = '') => `<div class="bo-emb au-deco ${cls}"><svg viewBox="0 0 60 60"><ellipse cx="30" cy="30" rx="26" ry="28" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="30" cy="30" rx="22" ry="24" fill="none" stroke="currentColor" stroke-width=".8"/><text x="30" y="38" text-anchor="middle">DB</text></svg></div>`;
const col = 'Coleção Direito de Bolso';
const vol = x => 'nº ' + (((x.d.titulo || '').length % 40) + 12);
const flor = `<svg class="bo-flor au-deco" viewBox="0 0 60 12"><path d="M2 6h20 M38 6h20 M30 1c-4 3-4 7 0 10c4-3 4-7 0-10z M24 6c2-2 4-2 6 0c2 2 4 2 6 0" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
const rh = x => `<div class="bo-rh"><span>${col}</span>${x.pag('bo-pg')}<span>${x.area}</span></div>`;
const capa = (v, x) => {
  if (v === 'janela') return `<div class="bo-moldura au-deco"></div><div class="bo-j-col">${col} · ${vol(x)}</div>${x.foto('f1', 'bo-j-foto')}
    <div class="au-box bo-j-box">${x.titulo('bo-j-tit')}${x.sub('bo-j-sub')}<span class="bo-autor">${x.nome}</span></div>`;
  if (v === 'cinta') return `${x.foto('f1', 'bo-bleed')}<div class="bo-c-veu au-deco"></div><div class="bo-c-col"><span>${col}</span><span>${vol(x)}</span></div>
    <div class="au-box bo-c-cinta">${x.tag('bo-c-tag')}${x.titulo('bo-c-tit')}${x.sub('bo-c-sub')}</div>${x.marcaP('bo-c-m')}`;
  if (v === 'lombada') return `<div class="bo-l-lomb"><span class="bo-l-col">${col}</span>${emb('bo-l-emb')}<span class="bo-l-vol">${vol(x)}</span></div>${x.foto('f1', 'bo-l-foto')}
    <div class="au-box bo-l-box">${x.tag('bo-k')}${x.titulo('bo-l-tit')}${x.sub('bo-l-sub')}<span class="bo-autor">${x.nome}</span></div>`;
  if (v === 'exlibris') return `<div class="bo-x-selo">${x.foto('f1', 'bo-x-foto')}<svg class="bo-x-arco au-deco" viewBox="0 0 240 240"><defs><path id="bo-arc" d="M120 120m-104 0a104 104 0 1 1 208 0a104 104 0 1 1 -208 0"/></defs><circle cx="120" cy="120" r="117" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="120" cy="120" r="92" fill="none" stroke="currentColor" stroke-width="1"/><text><textPath href="#bo-arc" startOffset="0">${('EX LIBRIS · ' + x.esc(x.limpa(x.nome)).toUpperCase() + ' · ' + x.AREA + ' · ').repeat(3)}</textPath></text></svg></div>
    <div class="au-box bo-x-box">${x.titulo('bo-x-tit')}${flor}${x.sub('bo-x-sub')}</div>${x.marcaP('bo-x-m')}`;
  if (v === 'espelho') return `<div class="bo-e-esq">${x.foto('f1', 'bo-e-foto')}</div><div class="bo-e-dir au-deco"></div><div class="bo-e-dobra au-deco"></div>
    <div class="au-box bo-e-box"><span class="bo-e-cap">Capítulo I</span>${x.titulo('bo-e-tit')}${flor}${x.sub('bo-e-sub')}</div><span class="bo-e-pg">1</span>${x.marcaP('bo-e-m')}`;
  if (v === 'sobrecapa') return `${x.foto('f1', 'bo-bleed')}<div class="bo-s-veu au-deco"></div><div class="au-box bo-s-box"><span class="bo-s-col">${col}</span>${flor}${x.titulo('bo-s-tit')}${x.sub('bo-s-sub')}</div><span class="bo-s-autor">${x.nome}</span>${emb('bo-s-emb')}`;
  // clássica em três faixas
  return `<div class="bo-t-top"><span>${col}</span>${emb('bo-t-emb')}<span>${vol(x)}</span></div>
    <div class="au-box bo-t-box">${x.titulo('bo-t-tit')}${flor}${x.sub('bo-t-sub')}<span class="bo-autor">${x.nome}</span></div><div class="bo-t-base">${x.tag('bo-t-tag')}${x.marcaP('bo-t-m')}</div>`;
};
const miolo = (t, it, x) => {
  const num = it.dado || x.num(it.d), D = c => x.B(it.p + '.d', it.d, c);
  if (t === 'figura' && !num) t = it.n % 2 ? 'capitulo' : 'verbete';
  if (t === 'epigrafe' && !it.lei) t = it.n % 2 ? 'marcador' : 'nota';
  if (t === 'nota') return `${rh(x)}<div class="au-box bo-no-box">${x.T(it.p + '.t', it.t, 'bo-no-t')}${D('bo-no-d')}</div>
    <div class="au-box bo-no-pe"><div class="bo-no-fio au-deco"></div>${x.E(it.p + '.nota', it.nota || 'Nota do autor: guarde este trecho, ele costuma fazer diferença na prática.', 'au-b bo-no-n')}</div>`;
  if (t === 'sumario') return `${rh(x)}<div class="au-box bo-su-box"><span class="bo-su-cab">Sumário</span><ol class="bo-su">${(x.d.itens || []).map((o, j) => `<li${j === it.n - 1 ? ' class="on"' : ''}><span>${ROMANO(j + 1)}.</span><b>${x.esc(x.limpa(o.t))}</b><i></i><em>${(j + 1) * 9 + 3}</em></li>`).join('')}</ol>
    <div class="bo-su-aqui">${x.T(it.p + '.t', it.t, 'bo-su-t')}${D('bo-su-d')}</div></div>`;
  if (t === 'epigrafe') return `${rh(x)}<div class="au-box bo-ep-box"><div class="bo-ep">${x.E(it.p + '.lei', it.lei, 'au-fit bo-ep-lei')}<span class="bo-ep-ass">do texto da lei</span></div>${flor}
    ${x.T(it.p + '.t', it.t, 'bo-ep-t')}${D('bo-ep-d')}</div>`;
  if (t === 'verbete') return `${rh(x)}<div class="au-box bo-ve-box"><span class="bo-k">Pequeno glossário</span>${x.T(it.p + '.t', it.t, 'bo-ve-t')}<span class="bo-ve-cl">expr. · ${x.area}</span><div class="bo-ve-fio au-deco"></div>
    <div class="bo-ve-def"><b>1.</b>${D('bo-ve-d')}</div>${(x.d.itens || [])[it.n] ? `<span class="bo-ve-ver">Ver também: <i>${x.esc(x.limpa(x.d.itens[it.n].t))}</i></span>` : ''}</div>`;
  if (t === 'figura') return `${rh(x)}<div class="au-box bo-fi-box"><div class="bo-fi-q">${x.E(it.p + '.dado', num, 'au-fit bo-fi-num')}<span class="bo-fi-leg">Quadro ${ROMANO(it.n)}</span></div>${x.T(it.p + '.t', it.t, 'bo-fi-t')}${D('bo-fi-d')}</div>`;
  if (t === 'marcador') return `${rh(x)}<div class="bo-fita au-deco"></div><div class="au-box bo-ma-box"><span class="bo-k">Trecho sublinhado</span>${x.T(it.p + '.t', it.t, 'bo-ma-t')}${D('bo-ma-d')}<span class="bo-ma-pg">pág. ${it.n * 9 + 3}</span></div>`;
  // capítulo
  return `${rh(x)}<div class="au-box bo-ca-box"><span class="bo-ca-n">Capítulo ${ROMANO(it.n)}</span>${flor}${x.T(it.p + '.t', it.t, 'bo-ca-t')}${D('bo-ca-d')}</div>`;
};
const fim = x => `<div class="bo-moldura au-deco"></div><div class="au-box bo-fm-box"><span class="bo-k">Colofão</span>${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para consultar depois', 'bo-fm-t')}${flor}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'bo-fm-sub') : ''}
  <ul class="bo-fm-ac"><li>${x.IC.salva}<span><b>Guarde na estante</b>salve este post</span></li><li>${x.IC.envia}<span><b>Empreste a um amigo</b>compartilhe</span></li><li>${x.IC.fala}<span><b>Escreva na margem</b>comente a sua dúvida</span></li></ul></div>
  <div class="bo-fm-pe">${emb('bo-fm-emb')}<span>Este volume foi composto em EB Garamond para ${x.nome}</span>${x.marcaP('bo-fm-m')}</div>`;
REG.push({ id:'bolso', nome:'Direito de Bolso', desc:'Coleção clássica de livros de bolso: capa de editora em faixas, janela oval, cinta, ex-libris, capítulos, sumário e notas de rodapé.',
  ideal:['Civil', 'Sucessões', 'Família', 'Constitucional'],
  c:{ bg:'#F0E7D5', sf:'#E4D6BC', ink:'#221D18', mu:'#6E6354', ac:'#8C2A2E', ac2:'#C58F2C', on:'#F6EFE0' }, p:{ p1:'#D8CAAF', p2:'#5B3B31', p3:'#EFE2C6' },
  f:{ t:"'EB Garamond', Garamond, serif", b:"'Karla', sans-serif", s:"'EB Garamond', serif",
    fam:['EB Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500', 'Karla:wght@400;500;700'], tw:500, lh:1.04, tl:'-0.01em' },
  hl:'italico', capa:'classica',
  capas:[['classica', 'Capa de editora', 'tipo'], ['janela', 'Janela oval', 'separada'], ['cinta', 'Cinta sobre a foto', 'fundo'], ['lombada', 'Lombada', 'lado'], ['exlibris', 'Ex-libris', 'separada'], ['espelho', 'Livro aberto', 'lado'], ['sobrecapa', 'Sobrecapa', 'fundo']],
  miolos:['capitulo', 'sumario', 'nota', 'verbete', 'figura', 'epigrafe', 'marcador'],
  escolhe:it => it.lei ? 'epigrafe' : it.dado ? 'figura' : null,
  render:{ capa, miolo, fim } });
}

/* ============================================================ ANUÁRIO · ensaio acadêmico ============================================================ */
{
const rh = (x, cls = '') => `<div class="an-rh ${cls}"><span class="an-rh-n">Anuário de Estudos Jurídicos</span><span>vol. IV · ${x.area}</span></div>`;
const cortes = `<i class="an-corte an-c1 au-deco"></i><i class="an-corte an-c2 au-deco"></i><i class="an-corte an-c3 au-deco"></i><i class="an-corte an-c4 au-deco"></i>`;
const folio = x => x.pag('an-folio');
const capa = (v, x) => {
  if (v === 'figura') return `${cortes}${rh(x)}<div class="au-box an-fg-box">${x.titulo('an-fg-tit')}</div><div class="an-fg-fig">${x.foto('f1', 'an-fg-foto')}<span class="an-leg"><b>Fig. 1.</b> ${x.nome}, autoria do estudo.</span></div>
    <div class="au-box an-fg-nota"><span class="an-lab">ver Fig. 1 →</span>${x.sub('an-nota')}</div>${x.marcaP('an-marca')}`;
  if (v === 'coluna') return `${x.foto('f1', 'an-co-foto')}<div class="an-co-leg">Fig. 1 · ${x.nome}</div>${rh(x, 'an-rh-co')}
    <div class="au-box an-co-box"><span class="an-lab">Artigo · ${x.area}</span>${x.titulo('an-co-tit')}<div class="an-fio au-deco"></div><span class="an-lab">Resumo</span>${x.sub('an-co-sub')}</div>${x.marcaP('an-marca an-marca-co')}`;
  if (v === 'pranchas') return `${cortes}${rh(x)}<div class="au-box an-pr-box">${x.tag('an-lab')}${x.titulo('an-pr-tit')}</div>
    <div class="an-pr-grade">${['f1', 'f2', 'f3'].map((f, j) => `<div class="an-pr-p an-pr-${j}">${x.foto(f, '', ['retrato', 'livros', 'fachada'][j])}<i>${'abc'[j]}</i></div>`).join('')}</div>
    <span class="an-leg an-pr-leg"><b>Prancha I.</b> Registros do estudo, por ${x.nome}.</span>${x.marcaP('an-marca')}`;
  if (v === 'etiqueta') return `${x.foto('f1', 'an-bleed')}<div class="an-et-veu au-deco"></div><div class="an-et-top"><span>Acervo</span>${x.marcaP()}</div>
    <div class="au-box an-et-box"><span class="an-et-cod">342.${(x.d.titulo || '').length % 90 + 10} · ${x.AREA}</span>${x.titulo('an-et-tit')}${x.sub('an-et-sub')}<span class="an-et-aut">${x.nome}</span></div>`;
  if (v === 'lupa') return `${cortes}${rh(x)}<div class="an-lu-aro au-deco"></div>${x.foto('f1', 'an-lu-foto')}<svg class="an-lu-linha au-deco" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M100 0 L0 100" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>
    <span class="an-lu-nota">Fig. 1, ampliada</span><div class="au-box an-lu-res"><span class="an-lab">Resumo</span>${x.sub('')}</div><div class="au-box an-lu-box">${x.tag('an-lab')}${x.titulo('an-lu-tit')}</div>${x.marcaP('an-marca')}`;
  if (v === 'velado') return `${x.foto('f1', 'an-bleed')}<div class="an-ve-veu au-deco"></div>${rh(x, 'an-rh-w')}<div class="an-ve-pap au-deco"></div>
    <div class="au-box an-ve-box"><span class="an-lab">Ensaio · ${x.area}</span>${x.titulo('an-ve-tit')}<div class="an-fio au-deco"></div>${x.sub('an-ve-sub')}<span class="an-ve-aut">${x.nome}<sup>*</sup></span></div>${x.marcaP('an-marca')}`;
  // folha de rosto (só tipografia)
  return `${cortes}${rh(x)}<div class="an-fo-mg"><span class="an-lab">Artigo</span><span class="an-fo-vol">IV</span></div>
    <div class="au-box an-fo-box">${x.titulo('an-fo-tit')}<span class="an-fo-aut">${x.nome}<sup>*</sup></span></div>
    <div class="au-box an-fo-res"><span class="an-lab an-fo-l">Resumo</span>${x.sub('an-fo-sub')}<div class="an-fo-kw"><span class="an-lab">Palavras-chave</span>${x.tag('an-fo-tag')}<span>; direito; prática.</span></div></div>
    <div class="an-fo-nota"><sup>*</sup> ${x.marcaP()}</div>`;
};
const miolo = (t, it, x) => {
  const num = it.dado || x.num(it.d), D = c => x.B(it.p + '.d', it.d, c), its = x.d.itens || [], prox = its[it.n];
  if (t === 'tabela' && !num) t = it.n % 2 ? 'secao' : 'hipotese';
  if (t === 'citacao' && !it.lei) t = it.n % 2 ? 'esquema' : 'tese';
  const base = `${cortes}${rh(x)}${folio(x)}`;
  if (t === 'citacao') return `${base}<div class="an-mg"><span class="an-lab">Fonte</span><span class="an-mg-t">texto legal</span></div><div class="au-box an-ci-box">${x.T(it.p + '.t', it.t, 'an-ci-t')}
    <blockquote class="an-ci-q">${D('an-ci-d')}</blockquote>${x.E(it.p + '.lei', it.lei, 'au-fit an-ci-lei')}</div>`;
  if (t === 'tabela') return `${base}<div class="au-box an-ta-box"><span class="an-lab">Tabela ${ROMANO(it.n)}</span><div class="an-ta"><div class="an-ta-h"><span>Indicador</span><span>Valor</span></div>
    <div class="an-ta-r">${x.T(it.p + '.t', it.t, 'an-ta-t')}${x.E(it.p + '.dado', num, 'au-fit an-ta-n')}</div><div class="an-ta-barra au-deco"><i></i></div></div><span class="an-lab">Leitura</span>${D('an-ta-d')}</div>`;
  if (t === 'hipotese') return `${base}<div class="au-box an-hi-box"><div class="an-hi"><span class="an-lab">Pergunta</span>${x.T(it.p + '.t', it.t, 'an-hi-t')}</div><svg class="an-hi-seta au-deco" viewBox="0 0 20 60"><path d="M10 0v56 M3 48l7 9 7-9" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
    <div class="an-hi an-hi-r"><span class="an-lab">Resposta</span>${D('an-hi-d')}</div></div>`;
  if (t === 'esquema') return `${base}<div class="au-box an-es-box"><span class="an-lab">Esquema ${ROMANO(it.n)}</span><div class="an-es-a">${x.area}</div><i class="an-es-s au-deco"></i>
    <div class="an-es-b">${x.T(it.p + '.t', it.t, 'an-es-t')}</div><i class="an-es-s au-deco"></i><div class="an-es-c">${D('an-es-d')}</div></div>`;
  if (t === 'cronologia') return `${base}<div class="au-box an-cr-box"><span class="an-lab">Percurso · etapa ${ROMANO(it.n)} de ${ROMANO(it.tot)}</span><ol class="an-cr">${its.map((o, j) => j === it.n - 1
      ? `<li class="on"><i></i><div>${x.T(it.p + '.t', it.t, 'an-cr-t')}${D('an-cr-d')}</div></li>` : `<li><i></i><span>${x.esc(x.limpa(o.t))}</span></li>`).join('')}</ol></div>`;
  if (t === 'tese') return `${base}<div class="an-mg"><span class="an-lab">Tese</span><span class="an-mg-n">${ROMANO(it.n)}</span></div><div class="au-box an-te-box">${x.T(it.p + '.t', it.t, 'an-te-t')}</div>
    <div class="au-box an-te-pe"><div class="an-te-fio au-deco"></div>${D('an-te-d')}</div>`;
  // seção
  return `${base}<div class="an-mg"><span class="an-mg-par">§ ${ROMANO(it.n)}</span>${prox ? `<span class="an-lab">ver também</span><span class="an-mg-t">${x.esc(x.limpa(prox.t))}, § ${ROMANO(it.n + 1)}</span>` : ''}</div>
    <div class="au-box an-se-box">${x.T(it.p + '.t', it.t, 'an-se-t')}${D('an-se-d')}</div>`;
};
const fim = x => `${cortes}${rh(x)}<div class="au-box an-fi-box"><span class="an-lab">Considerações finais</span>${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para consultar depois', 'an-fi-t')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'an-fi-sub') : ''}</div>
  <div class="an-fi-ref"><span class="an-lab">Como citar este post</span><p>${x.esc(x.limpa(x.nome)).toUpperCase()}. <i>${x.esc(x.limpa(x.d.titulo || ''))}</i>. Instagram, ${x.handle}.</p></div>
  <div class="an-fi-ac"><div>${x.IC.salva}<span><b>Salve</b> para citar depois</span></div><div>${x.IC.envia}<span><b>Compartilhe</b> com a turma</span></div><div>${x.IC.fala}<span><b>Comente</b> a sua dúvida</span></div></div>`;
REG.push({ id:'anuario', nome:'Anuário', desc:'Ensaio acadêmico e anuário: coluna de notas na margem, parágrafos em § romano, figuras com legenda, tabelas, citações em recuo e marcas de corte.',
  ideal:['Constitucional', 'Tributário', 'Empresarial', 'Administrativo'],
  c:{ bg:'#F6F5F0', sf:'#E8E8E0', ink:'#1B2230', mu:'#5F6675', ac:'#1E44B8', ac2:'#1B2230', on:'#FFFFFF' }, p:{ p1:'#D6D9E0', p2:'#3A4254', p3:'#EEF0F5' },
  f:{ t:"'Newsreader', Georgia, serif", b:"'IBM Plex Sans', sans-serif", s:"'Newsreader', Georgia, serif",
    fam:['Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500', 'IBM Plex Sans:wght@400;500;600', 'IBM Plex Mono:wght@400;500'], tw:500, lh:1.06, tl:'-0.012em' },
  hl:'sublinhado', capa:'folha',
  capas:[['folha', 'Folha de rosto', 'tipo'], ['figura', 'Figura com legenda', 'separada'], ['coluna', 'Foto na coluna', 'lado'], ['pranchas', 'Pranchas', 'separada'], ['etiqueta', 'Etiqueta de acervo', 'fundo'], ['lupa', 'Detalhe ampliado', 'separada'], ['velado', 'Resumo sobre a foto', 'fundo']],
  miolos:['secao', 'hipotese', 'cronologia', 'esquema', 'tese', 'tabela', 'citacao'],
  escolhe:it => it.lei ? 'citacao' : it.dado ? 'tabela' : null,
  render:{ capa, miolo, fim } });
}

/* ============================================================ ZINE · jornal de bairro em duas cores ============================================================ */
{
const fita = cls => `<i class="zn-fita au-deco ${cls}"></i>`;
const carimbo = (x, cls) => `<svg class="zn-carimbo au-selo ${cls}" viewBox="0 0 200 200"><defs><path id="zn-arc" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1 -156 0"/></defs><circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" stroke-width="2"/><text><textPath href="#zn-arc">${('LEIA · PASSE ADIANTE · DE GRAÇA · ').repeat(2)}</textPath></text><text class="zn-car-c" x="100" y="96" text-anchor="middle">${x.esc(x.AREA.split(' ').slice(-1)[0] || 'BAIRRO').slice(0, 11)}</text><text class="zn-car-c2" x="100" y="120" text-anchor="middle">nº ${((x.d.titulo || '').length % 60) + 7}</text></svg>`;
const seta = cls => `<svg class="zn-seta au-deco ${cls}" viewBox="0 0 120 80"><path d="M112 10 C 80 6, 40 20, 18 60 M10 44 L17 62 L36 56" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const rodape = x => `<div class="zn-pe"><span>Folha do Bairro</span>${x.marcaP('zn-pe-m')}${x.pag('zn-pg')}</div>`;
const capa = (v, x) => {
  if (v === 'recorte') return `<div class="zn-re-a">${x.foto('f1', 'zn-riso', 'retrato')}${fita('zn-fa')}</div><div class="zn-re-b">${x.foto('f2', 'zn-riso-o', 'fachada')}${fita('zn-fb')}</div><span class="zn-mk zn-re-mk">a gente explica ↓</span>
    <div class="au-box zn-re-box">${x.tag('zn-tag')}${x.titulo('zn-re-tit')}${x.sub('zn-re-sub')}</div>${rodape(x)}`;
  if (v === 'metade') return `${x.foto('f1', 'zn-riso-o zn-me-foto')}<div class="zn-me-pap au-deco"></div><span class="zn-mk zn-me-mk">olha isso</span>${seta('zn-me-seta')}
    <div class="au-box zn-me-box">${x.tag('zn-tag')}${x.titulo('zn-me-tit')}${x.sub('zn-me-sub')}</div>${x.marcaP('zn-me-m')}`;
  if (v === 'selo') return `<div class="zn-se-selo">${x.foto('f1', 'zn-riso zn-se-foto')}<span class="zn-se-v">R$ 0,00 · de graça</span></div>${carimbo(x, 'zn-se-car')}
    <div class="au-box zn-se-box">${x.tag('zn-tag')}${x.titulo('zn-se-tit')}${x.sub('zn-se-sub')}</div>${rodape(x)}`;
  if (v === 'carimbo') return `${carimbo(x, 'zn-ca-car')}${fita('zn-ca-fita')}<div class="zn-ca-nome">Folha do Bairro</div>
    <div class="au-box zn-ca-box">${x.tag('zn-tag')}${x.titulo('zn-ca-tit')}${x.sub('zn-ca-sub')}</div>${rodape(x)}`;
  if (v === 'cartaz') return `${x.foto('f1', 'zn-riso-o zn-bleed')}<div class="zn-ct-veu au-deco"></div><div class="zn-ct-top"><span>Folha do Bairro</span>${x.tag('zn-ct-tag')}</div>
    <div class="au-box zn-ct-box">${x.titulo('zn-ct-tit')}${x.sub('zn-ct-sub')}</div>${x.marcaP('zn-ct-m')}`;
  if (v === 'vizinho') return `${x.foto('f1', 'zn-riso zn-vz-foto')}<div class="au-box zn-vz-balao">${x.titulo('zn-vz-tit')}</div><i class="zn-vz-rabo au-deco"></i>
    <span class="zn-mk zn-vz-mk">pergunta da vizinha</span><div class="au-box zn-vz-box">${x.sub('zn-vz-sub')}${x.tag('zn-tag')}</div>${x.marcaP('zn-vz-m')}`;
  // lambe-lambe
  return `${x.foto('f1', 'zn-riso zn-bleed')}<div class="zn-la-top"><span>Folha do Bairro</span><span>${x.area}</span></div><div class="au-box zn-la-box">${x.titulo('zn-la-tit')}</div>
    <div class="zn-la-rasgo"><div class="au-box zn-la-pe">${x.sub('zn-la-sub')}${x.marcaP('zn-la-m')}</div></div>`;
};
const miolo = (t, it, x) => {
  const num = it.dado || x.num(it.d), D = c => x.B(it.p + '.d', it.d, c);
  if (t === 'dado' && !num) t = it.n % 2 ? 'bilhete' : 'balao';
  if (t === 'lei' && !it.lei) t = it.n % 2 ? 'quadrinho' : 'xerox';
  if (t === 'dado') return `<div class="au-box zn-da-box"><div class="zn-da-n">${x.E(it.p + '.dado', num, 'au-fit zn-num')}<svg class="zn-da-circ au-deco" viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M40 14 C 120 0, 196 18, 192 52 C 188 90, 60 98, 18 74 C -6 56, 20 20, 92 10" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg></div>
    ${x.T(it.p + '.t', it.t, 'zn-da-t')}${D('zn-da-d')}</div>${rodape(x)}`;
  if (t === 'lei') return `<span class="zn-mk zn-le-mk">tá na lei!</span><div class="zn-le-tira">${fita('zn-le-f1')}${fita('zn-le-f2')}<div class="au-box zn-le-in">${x.E(it.p + '.lei', it.lei, 'au-fit zn-le-lei')}</div></div>
    <div class="au-box zn-le-box">${x.T(it.p + '.t', it.t, 'zn-le-t')}${D('zn-le-d')}</div>${rodape(x)}`;
  if (t === 'balao') return `<div class="au-box zn-ba-q"><span class="zn-mk zn-ba-l">a dúvida</span>${x.T(it.p + '.t', it.t, 'zn-ba-t')}</div><i class="zn-ba-r1 au-deco"></i>
    <div class="au-box zn-ba-a"><span class="zn-mk zn-ba-l">a resposta</span>${D('zn-ba-d')}</div><i class="zn-ba-r2 au-deco"></i>${rodape(x)}`;
  if (t === 'quadrinho') return `<div class="zn-qu-p1">${x.foto(it.n % 2 ? 'f2' : 'f3', 'zn-riso-o zn-qu-foto', 'mesa')}</div><div class="au-box zn-qu-leg">${x.T(it.p + '.t', it.t, 'zn-qu-t')}</div>
    <div class="au-box zn-qu-p2"><span class="zn-qu-cap">enquanto isso, na prática…</span>${D('zn-qu-d')}</div>${rodape(x)}`;
  if (t === 'xerox') return `<div class="zn-xe-fig">${x.foto(it.n % 2 ? 'f3' : 'f2', 'zn-riso zn-xe-foto', 'livros')}</div>${seta('zn-xe-seta')}<span class="zn-mk zn-xe-mk">guarda isso</span>
    <div class="au-box zn-xe-box">${x.T(it.p + '.t', it.t, 'zn-xe-t')}${D('zn-xe-d')}</div>${rodape(x)}`;
  // bilhete
  return `<div class="zn-bi-pap">${fita('zn-bi-f')}<div class="au-box zn-bi-box">${x.T(it.p + '.t', it.t, 'zn-bi-t')}${D('zn-bi-d')}</div></div><span class="zn-mk zn-bi-mk">anota aí</span>${rodape(x)}`;
};
const fim = x => `<div class="zn-fi-cupom"><svg class="zn-tesoura au-deco" viewBox="0 0 24 24"><path d="M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M8.1 7.9L20 20 M8.1 16.1L20 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  <span class="zn-mk zn-fi-mk">recorta e cola na geladeira</span><div class="au-box zn-fi-box">${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para consultar depois', 'zn-fi-t')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'zn-fi-sub') : ''}</div>
  <ul class="zn-fi-ac"><li>${x.IC.salva}<b>salva</b><span>pra ler de novo</span></li><li>${x.IC.envia}<b>manda</b><span>pro vizinho</span></li><li>${x.IC.fala}<b>comenta</b><span>a sua dúvida</span></li></ul></div>
  <div class="zn-fi-pe"><span class="zn-fi-nome">${x.nome}</span>${x.marcaP('zn-fi-m')}</div>`;
REG.push({ id:'zine', nome:'Folha do Bairro', desc:'Fanzine e jornal de bairro impresso em duas cores (azul e laranja): fotos em risografia, fita crepe, recortes, carimbos, balões e letra de máquina de escrever.',
  ideal:['Consumidor', 'Trabalhista', 'Previdenciário', 'Imobiliário'],
  c:{ bg:'#F2EDE1', sf:'#E7E0CE', ink:'#1F3E8C', mu:'#4B5E94', ac:'#FF5B3A', ac2:'#1F3E8C', on:'#F2EDE1' }, p:{ p1:'#C9D1E5', p2:'#1F3E8C', p3:'#FFC6B6' },
  f:{ t:"'Archivo Black', 'Arial Black', sans-serif", b:"'Courier Prime', 'Courier New', monospace", s:"'Courier Prime', monospace",
    fam:['Archivo Black', 'Courier Prime:ital,wght@0,400;0,700;1,400', 'Permanent Marker'], tw:400, lh:.94, tl:'-0.01em', tt:'uppercase' },
  hl:'cor', capa:'lambe',
  capas:[['lambe', 'Lambe-lambe', 'fundo'], ['recorte', 'Recortes com fita', 'separada'], ['metade', 'Meia foto', 'lado'], ['selo', 'Selo e carimbo', 'separada'], ['cartaz', 'Cartaz laranja', 'fundo'], ['vizinho', 'Balão da vizinha', 'lado'], ['carimbo', 'Só carimbo e letra', 'tipo']],
  miolos:['bilhete', 'balao', 'dado', 'quadrinho', 'lei', 'xerox'],
  escolhe:it => it.lei ? 'lei' : it.dado ? 'dado' : null,
  render:{ capa, miolo, fim } });
}

})();
