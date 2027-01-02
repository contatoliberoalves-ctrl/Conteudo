/* Autorais · linha "Premium e institucional": cinco identidades, cada uma com o próprio sistema de capas, miolos e fechamento.
   maison (boutique de luxo discreto) · planta (arquitetura minimal) · salao (galeria/museu) · abrigo (acolhedor, Família/ECA) · portico (clássico institucional moderno).
   CSS em autorais-premium.css, sempre com o prefixo .au-<id>. */
(window.AUTORAIS_REG = window.AUTORAIS_REG || []);

/* ───────────────────────── MAISON · boutique jurídica de luxo discreto ───────────────────────── */
window.AUTORAIS_REG.push((() => {
  const ini = x => { const p = x.limpa(x.nome).replace(/^(dra?|dr|adv)\.?\s+/i, '').split(/\s+/).filter(w => w.length > 2 || /^[A-Z]/.test(w));
    return ((p[0]?.[0] || 'M') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() };
  const mono = (x, cls = '') => `<div class="mz-mono au-deco ${cls}"><span>${ini(x)}</span></div>`;
  const topo = (x, cls = '') => `<div class="mz-topo ${cls}">${mono(x)}${x.marcaP('mz-m')}</div>`;
  const rod = (x, cls = '') => `<div class="mz-rod ${cls}">${x.nomeP('mz-m')}${x.pag('mz-pg')}</div>`;
  const num = (it, x) => it.dado || x.num(it.d);
  const capa = (v, x) => {
    const T = x.titulo('mz-t'), tag = x.tag('mz-tag'), sub = x.sub('mz-s');
    switch (v) {
      case 'passe': return `${topo(x)}<div class="mz-pp au-deco"></div>${x.foto('f1', 'mz-f')}
        <div class="au-box mz-bx">${tag}${T}${sub}</div>`;
      case 'diptico': return `<div class="mz-preto"></div>${x.foto('f1', 'mz-f')}${mono(x, 'mz-mn')}
        <div class="au-box mz-bx">${tag}<i class="mz-fio au-deco"></i>${T}${sub}</div>${x.marcaP('mz-m mz-ma')}`;
      case 'camafeu': return `<div class="mz-anel au-deco"></div>${x.foto('f1', 'mz-f')}<div class="mz-vert">${tag}</div>${x.marcaP('mz-m mz-ma')}
        <div class="au-box mz-bx">${T}${sub}</div>`;
      case 'convite': return `${x.foto('f1', 'mz-f')}<div class="mz-som"></div>${topo(x, 'mz-claro')}
        <div class="au-box mz-bx"><i class="mz-cant au-deco"></i>${tag}${T}${sub}</div>`;
      case 'triptico': return `${topo(x)}${['f1', 'f2', 'f3'].map((f, j) => x.foto(f, 'mz-f mz-f' + j)).join('')}<i class="mz-lin au-deco"></i>
        <div class="au-box mz-bx">${tag}${T}${sub}</div>`;
      case 'carta': return `<div class="mz-cab">${mono(x, 'mz-mg')}<div class="mz-cabt"><b>${x.nome}</b>${x.area ? `<span>${x.area}</span>` : ''}</div></div>
        <div class="au-box mz-bx">${T}${sub}</div><div class="mz-ass"><i class="au-deco"></i>${x.marcaP('mz-m')}</div>`;
      default: return `${x.foto('f1', 'mz-f')}<div class="mz-som"></div><div class="mz-moldura au-deco"></div>${topo(x, 'mz-claro')}
        <div class="au-box mz-bx">${tag}${T}<i class="mz-fio au-deco"></i>${sub}</div>`;
    }
  };
  const miolo = (t, it, x) => { if (t === 'cifra' && !num(it, x)) t = 'nota'; return `<div class="mz-w mz-w-${t}">${mi(t, it, x)}</div>` };
  const mi = (t, it, x) => {
    const T = cls => x.T(it.p + '.t', it.t, 'mz-mt ' + (cls || '')), D = cls => x.B(it.p + '.d', it.d, 'mz-md ' + (cls || ''));
    const rot = `<div class="mz-rot">Nota ${it.n} de ${it.tot}</div>`;
    switch (t) {
      case 'cifra': { const n = num(it, x);
        return `${topo(x, 'mz-claro')}<div class="au-box mz-bx"><div class="mz-cifra au-fit">${x.esc(n)}</div><i class="mz-fio au-deco"></i>${T()}${D()}</div>${rod(x, 'mz-claro')}` }
      case 'lei': return `${topo(x)}<div class="mz-doc au-deco"></div><div class="mz-par au-deco">§</div><div class="au-box mz-bx"><div class="mz-ref">${x.esc(it.lei || 'Fundamento')}</div>${T()}${D()}</div>${rod(x)}`;
      case 'retrato': return `${x.foto(it.n % 2 ? 'f2' : 'f1', 'mz-f')}<div class="au-box mz-bx">${rot}${T()}<i class="mz-fio au-deco"></i>${D()}</div>${rod(x)}`;
      case 'citacao': return `${topo(x)}<div class="mz-aspas au-deco">&ldquo;</div><div class="au-box mz-bx">${D()}<div class="mz-autor"><i class="au-deco"></i>${T()}</div></div>${rod(x)}`;
      case 'margem': return `${topo(x)}<div class="au-box mz-bx"><div class="mz-col">${rot}${T()}</div><div class="mz-corpo">${D()}</div></div>${rod(x)}`;
      default: return `${topo(x)}<div class="au-box mz-bx">${rot}${T()}<i class="mz-fio mz-lg au-deco"></i>${D()}</div>${rod(x)}`;
    }
  };
  const fim = x => `<div class="mz-moldura au-deco"></div>${mono(x, 'mz-mf')}
    <div class="au-box mz-bx">${x.T('fim.titulo', x.d.fim?.titulo || 'Guarde esta nota', 'mz-t')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'mz-s') : ''}
    <ul class="mz-acoes"><li>${x.IC.salva}<span>Salve para consultar</span></li><li>${x.IC.envia}<span>Envie a quem precisa</span></li><li>${x.IC.fala}<span>Deixe sua dúvida nos comentários</span></li></ul></div>
    <div class="mz-fimrod">${x.nomeP('mz-m mz-nm')}${x.marcaP('mz-m')}</div>`;
  return {
    id:'maison', nome:'Maison', desc:'Boutique jurídica de luxo discreto: marfim, preto e champanhe, serifa fina, monograma e muito respiro.',
    ideal:['Empresarial', 'Sucessões', 'Tributário', 'Contratos'],
    c:{ bg:'#F4EFE6', sf:'#EAE2D4', ink:'#151311', mu:'#6F675D', ac:'#9C7F52', ac2:'#121110', on:'#F4EFE6', x3:'#CDB58A' },
    f:{ t:"'Cormorant Garamond', serif", b:"'Jost', sans-serif", tw:500, tl:'-0.005em', lh:1.02, fam:['Cormorant Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500', 'Jost:wght@300;400;500'] },
    hl:'italico', ph:'retrato', p:{ p1:'#2B2723', p2:'#121110', p3:'#B59A6C' },
    capas:[['veu', 'Véu', 'fundo'], ['convite', 'Convite', 'fundo'], ['diptico', 'Díptico', 'lado'], ['camafeu', 'Camafeu', 'lado'], ['passe', 'Passe-partout', 'separada'], ['triptico', 'Tríptico', 'separada'], ['carta', 'Carta timbrada', 'tipo']],
    miolos:['nota', 'retrato', 'lei', 'cifra', 'citacao', 'margem'],
    escolhe:(it, i) => it.lei ? 'lei' : it.dado ? 'cifra' : null,
    render:{ capa, miolo, fim }
  };
})());

/* ───────────────────────── PLANTA · arquitetura minimal ───────────────────────── */
window.AUTORAIS_REG.push((() => {
  const cota = (txt, cls = '') => `<div class="pl-cota au-deco ${cls}"><span>${txt}</span></div>`;
  const grade = (cls = '') => `<div class="pl-grade au-deco ${cls}"></div>`;
  const carimbo = (x, cls = '') => `<div class="pl-car ${cls}"><div><small>Autoria</small>${x.nomeP('pl-m')}</div><div><small>Perfil</small>${x.marcaP('pl-m')}</div><div><small>Folha</small>${x.pag('pl-m')}</div></div>`;
  const rotulo = (txt, cls = '') => `<div class="pl-rot ${cls}"><i class="au-deco"></i>${txt}</div>`;
  const norte = (cls = '') => `<svg class="pl-norte au-deco ${cls}" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M20 5l6 20-6-4-6 4z" fill="currentColor"/><text x="20" y="38" font-size="7" text-anchor="middle" fill="currentColor" font-family="IBM Plex Mono">N</text></svg>`;
  const planta = story => { const H = story ? 960 : 675, y1 = story ? 250 : 170;
    return `<svg class="pl-svg au-deco" viewBox="0 0 540 ${H}" preserveAspectRatio="none"><g fill="none" stroke="currentColor">
      <rect x="22" y="22" width="496" height="${H - 44}" stroke-width="7"/>
      <path d="M22 ${y1}H250 M320 ${y1}H518" stroke-width="4"/><path d="M380 22V${y1}" stroke-width="4"/>
      <path d="M250 ${y1}a70 70 0 0 0 70 -70" stroke-width="1"/><path d="M250 ${y1}v-70" stroke-width="1"/>
      <rect x="406" y="48" width="86" height="${y1 - 74}" stroke-width="1"/><circle cx="449" cy="${(y1 + 22) / 2}" r="16" stroke-width="1"/></g>
      <text x="40" y="60" class="pl-svt">RECEPÇÃO</text><text x="396" y="${y1 - 12}" class="pl-svt">ARQUIVO</text></svg>` };
  const capa = (v, x) => {
    const T = x.titulo('pl-t'), tag = x.tag('pl-tag'), sub = x.sub('pl-s');
    switch (v) {
      case 'planos': return `${x.foto('f1', 'pl-f')}<div class="pl-faixa au-deco"></div>${rotulo('Prancha 01 · Capa', 'pl-r1')}
        <div class="pl-plano"></div><div class="au-box pl-bx">${tag}${T}${sub}</div>${x.marcaP('pl-m pl-ma')}`;
      case 'janela': return `${grade()}${x.foto('f1', 'pl-f')}<i class="pl-quina au-deco"></i>${cota('3,00', 'pl-ch')}${cota('3,00', 'pl-cv pl-v')}
        ${rotulo('Vista frontal', 'pl-r1')}<div class="au-box pl-bx">${tag}${T}${sub}</div>${x.marcaP('pl-m pl-ma')}`;
      case 'luz': return `${x.foto('f1', 'pl-f')}<div class="pl-sombra"></div><div class="pl-feixe au-deco"></div>
        <div class="au-box pl-bx">${tag}${T}${sub}</div>${norte('pl-n')}${x.marcaP('pl-m pl-ma')}`;
      case 'elevacao': return `<div class="pl-elev">${x.foto('f1', 'pl-f pl-e1')}${x.foto('f2', 'pl-f pl-e2')}${x.foto('f3', 'pl-f pl-e3')}</div>${cota('Elevação A', 'pl-ce')}
        <div class="au-box pl-bx">${tag}${T}${sub}</div>${x.marcaP('pl-m pl-ma')}`;
      case 'planta': return `${grade('pl-fraca')}${planta(x.story)}<div class="pl-ambiente au-deco"></div>
        <div class="au-box pl-bx">${tag}${T}${sub}</div>${x.marcaP('pl-m pl-ma')}${norte('pl-n')}`;
      case 'pilar': return `${x.foto('f1', 'pl-f')}<div class="pl-pil au-deco"></div>${cota('h = 6,75', 'pl-cp pl-v')}
        <div class="au-box pl-bx">${tag}${T}${sub}</div>${x.marcaP('pl-m pl-ma')}`;
      default: return `${x.foto('f1', 'pl-f')}<div class="pl-sombra"></div>${grade('pl-sobre')}${cota('5,40', 'pl-c0')}<div class="pl-vol"></div><i class="pl-lin au-deco"></i>
        <div class="au-box pl-bx">${tag}${T}${sub}</div>${x.marcaP('pl-m pl-ma')}`;
    }
  };
  const miolo = (t, it, x) => { if (t === 'cota' && !(it.dado || x.num(it.d))) t = 'ambiente'; return `<div class="pl-w pl-w-${t}">${mi(t, it, x)}</div>` };
  const mi = (t, it, x) => {
    const T = c => x.T(it.p + '.t', it.t, 'pl-mt ' + (c || '')), D = c => x.B(it.p + '.d', it.d, 'pl-md ' + (c || ''));
    const amb = `Ambiente ${x.pad(it.n)} de ${x.pad(it.tot)}`;
    switch (t) {
      case 'cota': { const n = it.dado || x.num(it.d);
        return `${grade()}${rotulo(amb, 'pl-r1')}<div class="au-box pl-bx"><div class="pl-num au-fit">${x.esc(n)}</div>${cota('medida', 'pl-cn')}${T()}${D()}</div>${carimbo(x)}` }
      case 'norma': return `${rotulo('Norma aplicável', 'pl-r1')}<div class="pl-placa"></div><div class="au-box pl-bx"><div class="pl-ref">${x.esc(it.lei || 'Fundamento legal')}</div>${T()}${D()}</div>${carimbo(x)}`;
      case 'corte': return `<div class="pl-cima"></div><div class="pl-secao au-deco"><b>A</b></div><i class="pl-lc au-deco"></i>
        <div class="au-box pl-bx1">${rotulo(amb)}${T()}</div><div class="au-box pl-bx2">${D()}</div>${carimbo(x)}`;
      case 'legenda': return `${grade()}${rotulo('Legenda', 'pl-r1')}<div class="au-box pl-bx"><div class="pl-leg"><span class="pl-sq"></span>${T()}</div><div class="pl-tab"><small>Nota</small>${D()}</div></div>${carimbo(x)}`;
      case 'vista': return `${x.foto(it.n % 2 ? 'f2' : 'f1', 'pl-f')}${cota('Vista ' + it.n, 'pl-cvs')}<div class="au-box pl-bx">${T()}${D()}</div>${carimbo(x)}`;
      default: return `${grade()}<div class="pl-sala au-deco"></div>${rotulo(amb, 'pl-r1')}<div class="au-box pl-bx">${T()}<i class="pl-traco au-deco"></i>${D()}</div>${carimbo(x)}`;
    }
  };
  const fim = x => `${grade('pl-esc')}${rotulo('Folha final', 'pl-r1')}<div class="au-box pl-bx">${x.T('fim.titulo', x.d.fim?.titulo || 'Guarde esta prancha', 'pl-t')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'pl-s') : ''}
    <div class="pl-ac"><div>${x.IC.salva}<span>Salvar</span></div><div>${x.IC.envia}<span>Enviar</span></div><div>${x.IC.fala}<span>Comentar</span></div></div></div>${carimbo(x, 'pl-carf')}`;
  return {
    id:'planta', nome:'Planta', desc:'Arquitetura minimal: planos de concreto, grafite e tijolo, linhas de planta baixa, cotas e luz.',
    ideal:['Imobiliário', 'Condomínio', 'Urbanístico', 'Empresarial'],
    c:{ bg:'#E3E0DA', sf:'#F6F5F2', ink:'#1D1D1B', mu:'#6A6964', ac:'#BF5B2A', ac2:'#2A2A28', on:'#F6F5F2', x3:'#A8A49C' },
    f:{ t:"'Archivo', sans-serif", b:"'Archivo', sans-serif", n:"'IBM Plex Mono', monospace", tw:700, tl:'-0.035em', lh:.98, fam:['Archivo:wght@400;500;700;800', 'IBM Plex Mono:wght@400;500'] },
    hl:'cor', ph:'fachada', p:{ p1:'#B7B3AB', p2:'#2A2A28', p3:'#EDEAE4' },
    capas:[['fachada', 'Fachada', 'fundo'], ['luz', 'Luz', 'fundo'], ['planos', 'Planos', 'lado'], ['pilar', 'Pilar', 'lado'], ['janela', 'Janela cotada', 'separada'], ['elevacao', 'Elevação', 'separada'], ['planta', 'Planta baixa', 'tipo']],
    miolos:['ambiente', 'vista', 'norma', 'cota', 'corte', 'legenda'],
    escolhe:it => it.lei ? 'norma' : it.dado ? 'cota' : null,
    render:{ capa, miolo, fim }
  };
})());

/* ───────────────────────── SALÃO · galeria / museu ───────────────────────── */
window.AUTORAIS_REG.push((() => {
  const quadro = (x, slot, cls) => `<div class="sl-q ${cls}">${x.foto(slot, 'sl-f')}</div>`;
  const ponto = (cls = '') => `<i class="sl-ponto au-selo ${cls}"></i>`;
  const etiqueta = (x, cls = '') => `<div class="sl-et ${cls}">${x.nomeP('sl-en')}<span class="sl-ea">${x.area || 'Advocacia'}</span>${x.marcaP('sl-em')}${ponto()}</div>`;
  const rod = (x, cls = '') => `<div class="sl-rod ${cls}">${x.marcaP('sl-m')}${x.pag('sl-m')}</div>`;
  const capa = (v, x) => {
    const T = x.titulo('sl-t'), tag = x.tag('sl-tag'), sub = x.sub('sl-s');
    switch (v) {
      case 'salao': return `<div class="sl-luz au-deco"></div>${quadro(x, 'f2', 'sl-q1')}${quadro(x, 'f1', 'sl-q2')}${quadro(x, 'f3', 'sl-q3')}<i class="sl-olho au-deco"></i>
        <div class="au-box sl-bx">${tag}${T}${sub}</div>${rod(x)}`;
      case 'catalogo': return `${x.foto('f1', 'sl-f sl-pag1')}<div class="sl-dobra au-deco"></div><div class="sl-cat">Catálogo · ${x.area || 'Advocacia'}</div>
        <div class="au-box sl-bx">${tag}${T}${sub}</div>${rod(x)}`;
      case 'projecao': return `${x.foto('f1', 'sl-f')}<div class="sl-vinheta"></div>${etiqueta(x, 'sl-et1')}
        <div class="au-box sl-bx">${tag}${T}${sub}</div>`;
      case 'banner': return `${x.foto('f1', 'sl-f')}<div class="sl-ban"><i class="sl-haste au-deco"></i></div>
        <div class="au-box sl-bx">${tag}${T}${sub}</div>${ponto('sl-pb')}${x.marcaP('sl-m sl-mb')}`;
      case 'cartaz': return `${ponto('sl-pg')}<div class="au-box sl-bx">${tag}${T}</div>
        <div class="sl-info"><div><small>Apresenta</small>${x.nomeP('sl-m')}</div><div><small>Tema</small><span class="sl-m">${x.area || 'Advocacia'}</span></div><div><small>Onde</small>${x.marcaP('sl-m')}</div></div>${sub ? `<div class="au-box sl-bs">${sub}</div>` : ''}`;
      case 'nicho': return `<div class="sl-luz au-deco"></div><div class="sl-nicho">${x.foto('f1', 'sl-f')}</div><div class="sl-ped au-deco"></div>
        <div class="au-box sl-bx">${tag}${T}${sub}</div>${etiqueta(x, 'sl-et2')}`;
      default: return `<div class="sl-luz au-deco"></div>${quadro(x, 'f1', 'sl-q0')}${etiqueta(x, 'sl-et0')}
        <div class="au-box sl-bx">${tag}${T}${sub}</div>${rod(x)}`;
    }
  };
  const miolo = (t, it, x) => { if (t === 'acervo' && !(it.dado || x.num(it.d))) t = 'etiqueta'; return `<div class="sl-w sl-w-${t}">${mi(t, it, x)}</div>` };
  const mi = (t, it, x) => {
    const T = c => x.T(it.p + '.t', it.t, 'sl-mt ' + (c || '')), D = c => x.B(it.p + '.d', it.d, 'sl-md ' + (c || ''));
    switch (t) {
      case 'acervo': { const n = it.dado || x.num(it.d);
        return `<div class="sl-luz au-deco"></div><div class="au-box sl-bx"><div class="sl-num au-fit">${x.esc(n)}</div><i class="sl-fio au-deco"></i>${T()}${D()}</div>${rod(x)}` }
      case 'vitrine': return `<div class="sl-vit au-deco"><i></i></div><div class="au-box sl-bx"><div class="sl-ref">${x.esc(it.lei || 'Fundamento')}</div>${D()}</div>
        <div class="au-box sl-bl">${T()}${ponto()}</div>${rod(x)}`;
      case 'detalhe': return `${x.foto(it.n % 2 ? 'f1' : 'f2', 'sl-f sl-lupa')}<div class="sl-anel au-deco"></div><i class="sl-guia au-deco"></i>
        <div class="au-box sl-bx"><div class="sl-kick">Detalhe</div>${T()}${D()}</div>${rod(x)}`;
      case 'audioguia': return `<div class="sl-faixa"><span class="sl-fx">${it.n}</span><span>Audioguia · faixa ${it.n} de ${it.tot}</span></div>
        <div class="au-box sl-bx"><div class="sl-kick">Pergunta</div>${T()}<i class="sl-fio au-deco"></i><div class="sl-kick">Resposta</div>${D()}</div>${rod(x)}`;
      case 'ficha': return `<div class="sl-kick sl-fk">Ficha de inventário</div><div class="au-box sl-bx"><div class="sl-lin"><small>Título</small>${T()}</div>
        <div class="sl-lin"><small>Descrição</small>${D()}</div><div class="sl-lin sl-lin3"><small>Registro</small><span>${x.pad(it.n)} / ${x.pad(it.tot)} · ${x.area || 'Acervo'}</span></div></div>${rod(x)}`;
      default: return `<div class="sl-luz au-deco"></div><div class="au-box sl-bx"><div class="sl-card">${T()}${D()}<div class="sl-cp"><span>${x.nome}</span>${ponto()}</div></div></div>${rod(x)}`;
    }
  };
  const fim = x => `<div class="sl-luz au-deco"></div><div class="sl-saida au-deco">Saída</div><div class="au-box sl-bx">${x.T('fim.titulo', x.d.fim?.titulo || 'Leve esta obra com você', 'sl-t')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'sl-s') : ''}
    <ol class="sl-livro"><li>${x.IC.salva}<span>Salve para rever</span></li><li>${x.IC.envia}<span>Mostre a alguém</span></li><li>${x.IC.fala}<span>Deixe seu registro nos comentários</span></li></ol></div>${etiqueta(x, 'sl-etf')}`;
  return {
    id:'salao', nome:'Salão', desc:'Galeria e museu: parede clara, obras emolduradas, etiqueta de obra, vitrine e o pontinho vermelho.',
    ideal:['Direitos autorais', 'Família', 'Cível', 'Consumidor'],
    c:{ bg:'#F2F1EC', sf:'#FFFFFF', ink:'#171717', mu:'#77756F', ac:'#B3311E', ac2:'#1A1A1A', on:'#FFFFFF', x3:'#D9D6CF' },
    f:{ t:"'Instrument Serif', serif", b:"'Work Sans', sans-serif", tw:400, tl:'-0.012em', lh:1, fam:['Instrument Serif:ital@0;1', 'Work Sans:wght@300;400;500;600'] },
    hl:'italico', ph:'retrato', p:{ p1:'#CFCAC0', p2:'#3B3834', p3:'#EEEBE4' },
    capas:[['obra', 'Obra na parede', 'separada'], ['salao', 'Salão', 'separada'], ['nicho', 'Nicho', 'separada'], ['catalogo', 'Catálogo', 'lado'], ['projecao', 'Projeção', 'fundo'], ['banner', 'Banner', 'fundo'], ['cartaz', 'Cartaz', 'tipo']],
    miolos:['etiqueta', 'detalhe', 'vitrine', 'acervo', 'audioguia', 'ficha'],
    escolhe:it => it.lei ? 'vitrine' : it.dado ? 'acervo' : null,
    render:{ capa, miolo, fim }
  };
})());

/* ───────────────────────── ABRIGO · acolhedor para Família e ECA ───────────────────────── */
window.AUTORAIS_REG.push((() => {
  const onda = (cls, d) => `<svg class="ab-onda ${cls}" viewBox="0 0 540 100" preserveAspectRatio="none"><path d="${d || 'M0 40C90 5 170 5 270 30S450 70 540 24V100H0z'}" fill="currentColor"/></svg>`;
  const rod = (x, cls = '') => `<div class="ab-rod ${cls}">${x.marcaP('ab-m')}${x.pag('ab-m')}</div>`;
  const capa = (v, x) => {
    const T = x.titulo('ab-t'), tag = x.tag('ab-tag'), sub = x.sub('ab-s');
    switch (v) {
      case 'seixo': return `<div class="ab-bolha ab-b1 au-deco"></div><div class="ab-bolha ab-b2 au-deco"></div>${x.foto('f1', 'ab-f')}
        <div class="au-box ab-bx">${tag}${T}${sub}</div>${x.marcaP('ab-m ab-ma')}`;
      case 'janela': return `<div class="ab-bolha ab-b1 au-deco"></div>${x.foto('f1', 'ab-f')}<div class="au-box ab-bx">${tag}${T}${sub}</div>${x.marcaP('ab-m ab-ma')}`;
      case 'colo': return `${x.foto('f1', 'ab-f')}<div class="ab-calor"></div><div class="au-box ab-bx">${tag}${T}${sub}</div>${x.marcaP('ab-m ab-ma')}`;
      case 'ciranda': return `<div class="ab-bolha ab-b1 au-deco"></div>${x.foto('f1', 'ab-f ab-c1')}${x.foto('f2', 'ab-f ab-c2')}${x.foto('f3', 'ab-f ab-c3')}
        <div class="au-box ab-bx">${tag}${T}${sub}</div>${x.marcaP('ab-m ab-ma')}`;
      case 'folha': return `${x.foto('f1', 'ab-f')}<svg class="ab-borda au-deco" viewBox="0 0 60 100" preserveAspectRatio="none"><path d="M0 0H30C50 18 8 34 30 52S52 84 26 100H0z" fill="currentColor"/></svg>
        <div class="au-box ab-bx">${tag}${T}${sub}</div>${x.marcaP('ab-m ab-ma')}`;
      case 'recado': return `<div class="ab-sol au-deco"></div><div class="ab-bolha ab-b2 au-deco"></div><div class="au-box ab-bx">${tag}${T}
        <svg class="ab-risco au-deco" viewBox="0 0 200 14" preserveAspectRatio="none"><path d="M2 9C40 3 80 3 120 7S180 11 198 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>${sub}</div>${x.marcaP('ab-m ab-ma')}`;
      default: return `${x.foto('f1', 'ab-f')}${onda('ab-o1')}<div class="au-box ab-bx">${tag}${T}${sub}</div>${x.marcaP('ab-m ab-ma')}`;
    }
  };
  const miolo = (t, it, x) => { if (t === 'marco' && !(it.dado || x.num(it.d))) t = 'lembrete'; return `<div class="ab-w ab-w-${t}">${mi(t, it, x)}</div>` };
  const mi = (t, it, x) => {
    const T = c => x.T(it.p + '.t', it.t, 'ab-mt ' + (c || '')), D = c => x.B(it.p + '.d', it.d, 'ab-md ' + (c || ''));
    switch (t) {
      case 'marco': { const n = it.dado || x.num(it.d);
        return `<div class="ab-bolha ab-b3 au-deco"></div><div class="au-box ab-bn"><div class="ab-num au-fit">${x.esc(n)}</div></div><div class="au-box ab-bx">${T()}${D()}</div>${rod(x)}` }
      case 'lei': return `<div class="au-box ab-bx ab-folha"><div class="ab-ref">${x.IC.doc}<span>${x.esc(it.lei || 'O que diz a lei')}</span></div>${T()}${D()}</div>${rod(x)}`;
      case 'conversa': return `<div class="au-box ab-bx"><div class="ab-balao"><small>Você pergunta</small>${T()}</div><div class="ab-resp"><small>A lei responde</small>${D()}</div></div>${rod(x)}`;
      case 'caminho': {
        return `<svg class="ab-trilha au-deco" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M8 92C30 90 18 60 46 58S84 44 70 24 86 8 94 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 5" vector-effect="non-scaling-stroke"/></svg>
        <div class="ab-passo">Passo ${it.n} de ${it.tot}</div><div class="ab-prog au-deco">${Array.from({ length:it.tot }, (_, j) => `<i class="${j < it.n ? 'on' : ''}"></i>`).join('')}</div><div class="au-box ab-bx">${T()}${D()}</div>${rod(x)}` }
      case 'retrato': return `<div class="ab-bolha ab-b1 au-deco"></div>${x.foto(it.n % 2 ? 'f2' : 'f1', 'ab-f')}<div class="au-box ab-bx">${T()}${D()}</div>${rod(x)}`;
      default: return `<div class="ab-bolha ab-b2 au-deco"></div><div class="au-box ab-bx"><div class="ab-nota"><div class="ab-ref ab-ref2">${x.IC.alerta}<span>Bom saber</span></div>${T()}${D()}</div></div>${rod(x)}`;
    }
  };
  const fim = x => `<div class="ab-sol au-deco"></div>${onda('ab-o2', 'M0 50C120 10 200 80 320 44S470 10 540 40V100H0z')}<div class="au-box ab-bx">${x.T('fim.titulo', x.d.fim?.titulo || 'Guarde para quando precisar', 'ab-t')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'ab-s') : ''}
    <div class="ab-ac"><div><i>${x.IC.salva}</i><span>Salve</span></div><div><i>${x.IC.envia}</i><span>Envie a quem ama</span></div><div><i>${x.IC.fala}</i><span>Pergunte aqui</span></div></div></div>
    <div class="ab-assina">${x.nomeP('ab-nm')}${x.marcaP('ab-m')}</div>`;
  return {
    id:'abrigo', nome:'Abrigo', desc:'Acolhedor para Família e ECA: creme, terracota suave e sálvia, formas orgânicas, humano sem ser infantil.',
    ideal:['Família', 'ECA', 'Sucessões', 'Previdenciário'],
    c:{ bg:'#FBF4EC', sf:'#F4E4D4', ink:'#3A2A22', mu:'#7B6559', ac:'#C46E49', ac2:'#93A98F', on:'#FFF9F3', x3:'#F2CDAE', x4:'#5C775A' },
    f:{ t:"'Fraunces', serif", b:"'Nunito Sans', sans-serif", tw:500, tl:'-0.02em', lh:1.04, fam:['Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600', 'Nunito Sans:wght@400;600;700'] },
    hl:'marcatexto', ph:'retrato', p:{ p1:'#F1D6BF', p2:'#8C5C45', p3:'#FBEADB' },
    capas:[['abraco', 'Abraço', 'fundo'], ['colo', 'Colo', 'fundo'], ['janela', 'Janela em arco', 'lado'], ['folha', 'Folha', 'lado'], ['seixo', 'Seixo', 'separada'], ['ciranda', 'Ciranda', 'separada'], ['recado', 'Recado', 'tipo']],
    miolos:['conversa', 'retrato', 'lei', 'caminho', 'marco', 'lembrete'],
    escolhe:it => it.lei ? 'lei' : it.dado ? 'marco' : null,
    render:{ capa, miolo, fim }
  };
})());

/* ───────────────────────── PÓRTICO · clássico institucional moderno ───────────────────────── */
window.AUTORAIS_REG.push((() => {
  const brasao = (cls = '') => `<svg class="po-bra au-deco ${cls}" viewBox="0 0 100 120"><path d="M50 3L94 14V58C94 88 74 108 50 117C26 108 6 88 6 58V14z" fill="none" stroke="currentColor" stroke-width="3"/>
    <path d="M50 11L86 20V58C86 83 70 99 50 107C30 99 14 83 14 58V20z" fill="none" stroke="currentColor" stroke-width="1"/>
    <path d="M24 46L50 30L76 46z" fill="currentColor"/><rect x="26" y="48" width="48" height="4" fill="currentColor"/>
    ${[31, 44, 57].map(a => `<rect x="${a}" y="55" width="8" height="28" fill="currentColor"/>`).join('')}<rect x="24" y="85" width="52" height="4" fill="currentColor"/><rect x="20" y="91" width="60" height="3" fill="currentColor"/>
    <path d="M50 19l2 4 4.5.6-3.3 3 .8 4.4-4-2.1-4 2.1.8-4.4-3.3-3 4.5-.6z" fill="currentColor"/></svg>`;
  const coluna = (cls = '') => `<svg class="po-col au-deco ${cls}" viewBox="0 0 40 300" preserveAspectRatio="none"><rect x="0" y="0" width="40" height="10" fill="currentColor"/><rect x="4" y="12" width="32" height="6" fill="currentColor"/>
    <rect x="6" y="20" width="28" height="262" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/>${[12, 17, 23, 28].map(a => `<path d="M${a} 24V278" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/>`).join('')}
    <rect x="3" y="284" width="34" height="6" fill="currentColor"/><rect x="0" y="292" width="40" height="8" fill="currentColor"/></svg>`;
  const frontao = (cls = '') => `<svg class="po-front au-deco ${cls}" viewBox="0 0 476 80" preserveAspectRatio="none"><path d="M0 70L238 4L476 70z" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M40 62L238 14L436 62z" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"/><rect x="0" y="72" width="476" height="8" fill="currentColor"/></svg>`;
  const faixa = (x, cls = '') => `<div class="po-faixa ${cls}">${x.nomeP('po-m')}${x.marcaP('po-m')}</div>`;
  const rod = (x, cls = '') => `<div class="po-rod ${cls}"><i class="au-deco"></i>${x.marcaP('po-m')}<span class="po-sep au-deco"></span>${x.pag('po-m')}</div>`;
  const capa = (v, x) => {
    const T = x.titulo('po-t'), tag = x.tag('po-tag'), sub = x.sub('po-s');
    switch (v) {
      case 'colunata': return `${x.foto('f1', 'po-f')}<div class="po-veu"></div><div class="po-canal au-deco"></div>${brasao('po-b1')}
        <div class="au-box po-bx">${tag}${T}${sub}</div>${faixa(x, 'po-fx1')}`;
      case 'brasao': return `<div class="po-dupla au-deco"></div>${brasao('po-b2')}<div class="au-box po-bx">${tag}${T}${sub}</div>${faixa(x, 'po-fx2')}`;
      case 'gabinete': return `<div class="po-azul"></div>${x.foto('f1', 'po-f')}<div class="po-filete au-deco"></div>${brasao('po-b1')}
        <div class="au-box po-bx">${tag}${T}${sub}</div>${x.marcaP('po-m po-ma')}`;
      case 'edital': return `${x.foto('f1', 'po-f')}<div class="po-doc"><div class="po-cab">${brasao('po-b3')}<span>${x.nome}</span><span>${x.area || 'Informativo'}</span></div></div>
        <div class="au-box po-bx">${tag}${T}${sub}</div>`;
      case 'medalhao': return `<svg class="po-lou au-deco" viewBox="0 0 200 200">${Array.from({ length:36 }, (_, j) => `<rect x="98.5" y="2" width="3" height="${j % 3 ? 7 : 12}" transform="rotate(${j * 10} 100 100)" fill="currentColor"/>`).join('')}<circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
        ${x.foto('f1', 'po-f')}<div class="po-lat"><small>Tema</small><span>${x.area || 'Direito'}</span><small>Por</small>${x.nomeP('po-nm')}</div>
        <div class="au-box po-bx">${tag}${T}${sub}</div>${x.marcaP('po-m po-ma')}`;
      case 'retratos': return `${['f1', 'f2', 'f3'].map((f, j) => x.foto(f, 'po-f po-r' + j)).join('')}${[0, 1, 2, 3].map(j => `<i class="po-pil po-p${j} au-deco"></i>`).join('')}<div class="po-arq au-deco"></div>
        <div class="au-box po-bx">${tag}${T}${sub}</div>${x.marcaP('po-m po-ma')}`;
      default: return `${frontao('po-fr')}${coluna('po-c1')}${coluna('po-c2')}${x.foto('f1', 'po-f')}<div class="po-base au-deco"></div>
        <div class="au-box po-bx">${tag}${T}${sub}</div>${x.marcaP('po-m po-ma')}`;
    }
  };
  const miolo = (t, it, x) => { if (t === 'indice' && !(it.dado || x.num(it.d))) t = 'parecer'; return `<div class="po-w po-w-${t}">${mi(t, it, x)}</div>` };
  const mi = (t, it, x) => {
    const T = c => x.T(it.p + '.t', it.t, 'po-mt ' + (c || '')), D = c => x.B(it.p + '.d', it.d, 'po-md ' + (c || ''));
    const cab = `<div class="po-cabm">${brasao('po-bm')}<span>${x.area || 'Informativo'}</span><span class="po-cn">${it.n} · ${it.tot}</span></div>`;
    switch (t) {
      case 'indice': { const n = it.dado || x.num(it.d);
        return `${cab}<div class="au-box po-bx"><div class="po-friso au-deco"></div><div class="po-num au-fit">${x.esc(n)}</div><div class="po-friso au-deco"></div>${T()}${D()}</div>${rod(x)}` }
      case 'artigo': return `${cab}<div class="au-box po-bx"><div class="po-ref">${x.esc(it.lei || 'Fundamento legal')}</div>${T()}<div class="po-art">${D()}</div></div>${rod(x)}`;
      case 'quesito': return `${cab}<div class="au-box po-bx"><small class="po-k">Pergunta</small>${T()}<div class="po-dupla2 au-deco"></div><small class="po-k">Resposta</small>${D()}</div>${rod(x)}`;
      case 'gabinete': return `${x.foto(it.n % 2 ? 'f2' : 'f1', 'po-f')}<div class="po-filete au-deco"></div>${cab}<div class="au-box po-bx">${T()}${D()}</div>${rod(x)}`;
      case 'ementa': return `${brasao('po-bw')}<div class="au-box po-bx"><small class="po-k">Em síntese</small>${D()}<div class="po-fonte">${T()}</div></div>${rod(x, 'po-claro')}`;
      default: return `${cab}<div class="au-box po-bx"><small class="po-k">Tema</small>${T()}<small class="po-k">Em resumo</small>${D()}</div>${coluna('po-cm')}${rod(x)}`;
    }
  };
  const fim = x => `${brasao('po-bf')}<div class="au-box po-bx">${x.T('fim.titulo', x.d.fim?.titulo || 'Guarde este informativo', 'po-t')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'po-s') : ''}
    <div class="po-ac"><div><i>${x.IC.salva}</i>Salvar para consulta</div><div><i>${x.IC.envia}</i>Compartilhar</div><div><i>${x.IC.fala}</i>Enviar sua dúvida</div></div></div>${faixa(x, 'po-fxf')}`;
  return {
    id:'portico', nome:'Pórtico', desc:'Clássico institucional moderno: azul profundo, pedra e bordô, colunas estilizadas e brasão geométrico próprio.',
    ideal:['Público', 'Administrativo', 'Constitucional', 'Tributário'],
    c:{ bg:'#F1EEE7', sf:'#E4DFD4', ink:'#13264A', mu:'#56627A', ac:'#8E2F2A', ac2:'#13264A', on:'#F5F2EC', x3:'#A9C0DC' },
    f:{ t:"'Bodoni Moda', serif", b:"'Source Sans 3', sans-serif", tw:600, tl:'-0.01em', lh:1.05, fam:['Bodoni Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..700', 'Source Sans 3:wght@400;600;700'] },
    hl:'sublinhado', ph:'fachada', p:{ p1:'#C8D2DF', p2:'#13264A', p3:'#F1EEE7' },
    capas:[['portico', 'Pórtico', 'separada'], ['medalhao', 'Medalhão', 'separada'], ['retratos', 'Galeria de retratos', 'separada'], ['colunata', 'Colunata', 'fundo'], ['edital', 'Edital', 'fundo'], ['gabinete', 'Gabinete', 'lado'], ['brasao', 'Brasão', 'tipo']],
    miolos:['parecer', 'gabinete', 'artigo', 'indice', 'quesito', 'ementa'],
    escolhe:it => it.lei ? 'artigo' : it.dado ? 'indice' : null,
    render:{ capa, miolo, fim }
  };
})());
