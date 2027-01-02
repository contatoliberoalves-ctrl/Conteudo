/* Autorais · linha "Materiais e feito à mão": cinco identidades, cada uma com o próprio desenho de capas, miolos e fechamento.
   timbrado (papelaria de cartório) · recorte (colagem) · caderno (caderno de estudos) · riso (impressão risográfica em 2 cores) · prelo (tipografia de chumbo).
   Texturas só em CSS/SVG (autorais-papel.css). Posições verticais usam --T/--B (0 no feed; 120/200 nos stories). */
(() => {
const R = window.AUTORAIS_REG = window.AUTORAIS_REG || [];
// Utilidades de dados (não de layout)
const temNum = s => /\d/.test(String(s || ''));
const valor = (it, x) => it.dado || x.num(it.t) || x.num(it.d) || '';
const frases = s => String(s || '').split(/(?<=[.;!?])\s+/).filter(Boolean);
const estrela = (n, r1, r2, c = 50) => Array.from({ length:n * 2 }, (_, i) => { const a = Math.PI * i / n - Math.PI / 2, r = i % 2 ? r2 : r1; return `${(c + r * Math.cos(a)).toFixed(2)},${(c + r * Math.sin(a)).toFixed(2)}` }).join(' ');

/* ============================================================ 1. TIMBRADO: papelaria de cartório ============================================================ */
{
  const SERR = estrela(36, 49, 45.5);
  const selo = (x, txt, cls = '') => `<div class="tb-selo au-selo au-deco ${cls}"><svg viewBox="0 0 100 100"><polygon points="${SERR}"/><circle cx="50" cy="50" r="40" class="c1"/><circle cx="50" cy="50" r="27" class="c2"/><path id="tbp" d="M50 50 m-33 0 a33 33 0 1 1 66 0 a33 33 0 1 1 -66 0" fill="none"/><text><textPath href="#tbp" startOffset="0">${x.esc(txt)} · ${x.esc(txt)} ·</textPath></text><g transform="translate(38 38) scale(1)" class="ic">${x.IC.balanca.replace(/<\/?svg[^>]*>/g, '')}</g></svg></div>`;
  const carimbo = (txt, cls = '', sub = '') => `<div class="tb-carimbo au-selo ${cls}"><b>${txt}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const grampo = (cls = '') => `<i class="tb-grampo au-deco ${cls}"></i>`;
  const clipe = (cls = '') => `<svg class="tb-clipe au-deco ${cls}" viewBox="0 0 24 60" fill="none" stroke-linecap="round"><path d="M7 14v34a6 6 0 0 0 12 0V9a4.5 4.5 0 0 0-9 0v37a2.2 2.2 0 0 0 4.4 0V16"/></svg>`;
  const guil = `<i class="tb-guil au-deco"></i>`;
  const cab = x => `<div class="tb-cab"><div class="tb-emb au-deco">${x.IC.balanca}</div><div class="tb-cabt">${x.nomeP('tb-nome')}<span class="tb-hand">${x.marcaP()}</span></div></div>`;
  const ass = (x, cls = '') => `<div class="tb-ass ${cls}">${x.nomeP('tb-assn')}<i></i><span>${x.marcaP()}</span></div>`;
  const prot = (x, n) => `<span class="tb-prot au-deco">Prot. nº ${String(1000 + (x.esc(x.d.titulo || '').length * 37) % 8999)}/${n}</span>`;
  const rodStory = x => x.story ? `<div class="tb-rod au-deco"><i></i><span>Documento de orientação · não substitui consulta</span></div>` : '';

  const CAPA = {
    // Ofício em papel timbrado: cabeçalho, título, assinatura e carimbo
    oficio:x => `${guil}${cab(x)}<div class="tb-box au-box"><div class="tb-ref">Ref.: ${x.tag()}</div>${x.titulo('tb-tit')}${x.sub('tb-sub')}</div>${ass(x)}${carimbo('Orientação', 'tb-c1', 'jurídica')}${rodStory(x)}`,
    // Capa de autos sobre a foto: ficha presa por grampo
    autos:x => `${x.foto('f1', 'tb-fbg', 'mesa')}<i class="tb-esc au-deco"></i><div class="tb-ficha"><div class="tb-fcab"><span>Autos nº ${x.esc(String(2027))}.${(x.esc(x.d.titulo || '').length * 13) % 900 + 100}</span>${x.tag()}</div>${grampo('tb-g1')}<div class="tb-box au-box">${x.titulo('tb-tit')}${x.sub('tb-sub')}</div><div class="tb-fpe">${x.marcaP()}<span>fl. 01</span></div></div>`,
    // Certidão: foto de fundo, moldura de segurança e selo em relevo
    certidao:x => `${x.foto('f1', 'tb-fbg')}<i class="tb-veu au-deco"></i>${guil}<div class="tb-box au-box"><div class="tb-ref tb-claro">${x.tag()}</div>${x.titulo('tb-tit')}${x.sub('tb-sub')}<div class="tb-rod2">${x.nomeP()}<span>${x.marcaP()}</span></div></div>${selo(x, 'Autenticado', 'tb-s1')}`,
    // Procuração: foto em coluna inteira à direita, folha com campos à esquerda
    procuracao:x => `${x.foto('f1', 'tb-fcol')}<i class="tb-dobra au-deco"></i><div class="tb-pap"><div class="tb-cmp"><small>Outorgante</small>${x.nomeP()}</div><div class="tb-box au-box"><div class="tb-ref">${x.tag()}</div>${x.titulo('tb-tit')}${x.sub('tb-sub')}</div><div class="tb-cmp tb-cmpb"><small>Poderes</small><span>orientar, esclarecer e proteger</span></div></div>${carimbo('Confere', 'tb-c2')}`,
    // Registro: foto em janela alta com legenda, texto à esquerda
    registro:x => `${guil}<div class="tb-jan">${x.foto('f1', 'tb-fj')}<span class="tb-leg">Fig. 1 · ${x.nomeP()}</span></div><div class="tb-lin au-deco"></div><div class="tb-box au-box">${x.tag('tb-ref')}${x.titulo('tb-tit')}${x.sub('tb-sub')}</div>${prot(x, 2027)}`,
    // Fichário: foto 3x4 presa com clipe numa ficha, carimbo com a área
    fichario:x => `<div class="tb-box au-box">${x.titulo('tb-tit')}${x.sub('tb-sub')}</div><div class="tb-fic"><div class="tb-3x4">${x.foto('f1', 'tb-f34')}</div>${clipe('tb-cl1')}<div class="tb-dados"><small>Nome</small>${x.nomeP()}<small>Perfil</small>${x.marcaP()}<small>Assunto</small><span>${x.area}</span></div></div>${x.tag('tb-carimbo tb-c3')}`,
    // Dossiê: pasta com aba e três fotos 3x4 grampeadas
    dossie:x => `<div class="tb-pasta"><span class="tb-aba">${x.tag()}</span><div class="tb-fts">${['f1', 'f2', 'f3'].map((f, i) => `<div class="tb-ft tb-ft${i}">${x.foto(f, 'tb-f34', ['retrato', 'mesa', 'livros'][i])}${grampo()}</div>`).join('')}</div><div class="tb-box au-box">${x.titulo('tb-tit')}${x.sub('tb-sub')}</div><div class="tb-fpe">${x.marcaP()}<span>Dossiê</span></div></div>`
  };

  const MIOLO = {
    clausula:(it, x) => `${guil}<div class="tb-box au-box"><div class="tb-ref">Cláusula ${it.n}ª</div>${x.T(it.p + '.t', it.t, 'tb-mt')}<div class="tb-txt">${x.B(it.p + '.d', it.d, 'tb-mb')}</div></div><div class="tb-nums au-deco">${Array.from({ length:12 }, (_, i) => `<span>${(i + 1) * 5}</span>`).join('')}</div>${x.pag('tb-pag')}`,
    lei:(it, x) => `<div class="tb-box au-box"><div class="tb-ref">Fundamento</div><div class="tb-art">${x.E(it.p + '.lei', it.lei || x.area, 'tb-lei au-fit')}</div>${x.T(it.p + '.t', it.t, 'tb-mt')}${x.B(it.p + '.d', it.d, 'tb-mb')}</div>${carimbo('Confere com o original', 'tb-c4')}${x.pag('tb-pag')}`,
    dado:(it, x) => `${guil}<div class="tb-box au-box"><div class="tb-relevo"><svg viewBox="0 0 100 100" class="au-deco"><polygon points="${SERR}"/><circle cx="50" cy="50" r="41"/></svg>${x.E(it.p + '.dado', valor(it, x) || it.n + 'º', 'tb-num au-fit')}</div>${x.T(it.p + '.t', it.t, 'tb-mt')}${x.B(it.p + '.d', it.d, 'tb-mb')}</div>${x.pag('tb-pag')}`,
    requerimento:(it, x) => `<div class="tb-form au-box"><div class="tb-fl"><small>Requerente</small><span>quem está lendo</span></div><div class="tb-fl tb-fl2"><small>Assunto</small>${x.T(it.p + '.t', it.t, 'tb-mt')}</div><div class="tb-fl tb-fl3"><small>Resposta</small>${x.B(it.p + '.d', it.d, 'tb-mb')}</div></div><div class="tb-chk au-deco"><span>☐ Indeferido</span><span class="on">☒ Deferido</span></div>${x.pag('tb-pag')}`,
    recibo:(it, x) => `<div class="tb-canh"><small>Protocolo</small><b>${it.n}</b><small>de ${it.tot}</small><span>${x.marcaP()}</span></div><div class="tb-box au-box"><div class="tb-ref">Recebemos a seguinte informação</div>${x.T(it.p + '.t', it.t, 'tb-mt')}${x.B(it.p + '.d', it.d, 'tb-mb')}</div>${carimbo('Recebido', 'tb-c5', x.esc(x.area))}`,
    despacho:(it, x) => `${guil}<div class="tb-box au-box"><div class="tb-ref">Despacho</div>${x.T(it.p + '.t', it.t, 'tb-mt')}${x.B(it.p + '.d', it.d, 'tb-mb')}</div>${ass(x, 'tb-ass2')}<div class="tb-data au-deco"><small>Protocolado em</small><b>${['02', '09', '16', '23'][it.n % 4]} · jan · 2027</b></div>${x.pag('tb-pag')}`
  };

  R.push({ id:'timbrado', nome:'Cartório Timbrado', desc:'Papelaria de cartório: papel timbrado, carimbos, selo em relevo, grampo, ficha 3x4 e assinatura. Sóbrio e confiável.',
    ideal:['Família', 'Sucessões', 'Imobiliário', 'Notarial', 'Cível'],
    c:{ bg:'#F2ECDF', sf:'#E6DCC6', ink:'#1E2433', mu:'#5E6270', ac:'#A3302A', ac2:'#2A4675', on:'#F7F2E7' },
    f:{ t:"'Cormorant Garamond', serif", b:"'Courier Prime', monospace", s:"'Cormorant Garamond', serif", tw:700, lh:.98, tl:'-0.005em',
      fam:['Cormorant Garamond:ital,wght@0,500;0,600;0,700;1,600', 'Courier Prime:wght@400;700', 'Mrs Saint Delafield'] },
    hl:'sublinhado', p:{ p1:'#D9CFBA', p2:'#5B5F6B', p3:'#EFE6D2' },
    capas:[['oficio', 'Ofício timbrado', 'tipo'], ['autos', 'Capa de autos', 'fundo'], ['certidao', 'Certidão', 'fundo'], ['procuracao', 'Procuração', 'lado'], ['registro', 'Registro com figura', 'lado'], ['fichario', 'Ficha com 3x4', 'separada'], ['dossie', 'Dossiê', 'separada']],
    miolos:['clausula', 'requerimento', 'despacho', 'recibo', 'lei', 'dado'],
    escolhe:it => it.lei ? 'lei' : it.dado ? 'dado' : null,
    render:{
      capa:(v, x) => (CAPA[v] || CAPA.oficio)(x),
      miolo:(t, it, x) => { if (t === 'lei' && !it.lei) t = it.n % 2 ? 'despacho' : 'clausula'; if (t === 'dado' && !valor(it, x)) t = it.n % 2 ? 'recibo' : 'requerimento'; return `<div class="tbm tbm-${t}">${MIOLO[t](it, x)}</div>` },
      fim:x => `${guil}${cab(x)}<div class="tb-box au-box"><div class="tb-ref">Termo de encerramento</div>${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para quando precisar', 'tb-tit')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'tb-sub') : ''}<div class="tb-acoes"><span>☒ Salvar este documento</span><span>☒ Encaminhar a quem precisa</span><span>☐ Comentar a sua dúvida</span></div></div>${ass(x, 'tb-ass3')}${selo(x, 'Orientação jurídica', 'tb-s2')}${rodStory(x)}`
    } });
}

/* ============================================================ 2. RECORTE: colagem ============================================================ */
{
  // borda rasgada (clip-path) determinística
  const rnd = s => () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const rasgo = (lado, amp = 10, n = 26, seed = 3) => { const r = rnd(seed), pts = [];
    for (let i = 0; i <= n; i++) { const q = i / n * 100, d = (r() * amp).toFixed(1) + 'px';
      pts.push(lado === 'top' ? `${q.toFixed(2)}% ${d}` : lado === 'bottom' ? `${(100 - q).toFixed(2)}% calc(100% - ${d})` : lado === 'left' ? `${d} ${(100 - q).toFixed(2)}%` : `calc(100% - ${d}) ${q.toFixed(2)}%`) }
    return lado === 'top' ? `polygon(${pts},100% 100%,0 100%)` : lado === 'bottom' ? `polygon(0 0,100% 0,${pts})` : lado === 'left' ? `polygon(100% 0,100% 100%,${pts})` : `polygon(0 0,${pts},0 100%)` };
  const cp = (l, a, n, s) => `clip-path:${rasgo(l, a, n, s)}`;
  const fcp = (h, c) => h.replace('class="au-foto', `style="${c}" class="au-foto`);
  const fita = (cls = '') => `<i class="rc-fita au-deco ${cls}"></i>`;
  const seta = (cls = '') => `<svg class="rc-seta au-deco ${cls}" viewBox="0 0 140 80" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 66C30 20 78 8 124 26"/><path d="M106 12l19 14-21 9"/></svg>`;
  const circ = (cls = '') => `<svg class="rc-circ au-deco ${cls}" viewBox="0 0 200 80" preserveAspectRatio="none" fill="none" stroke-linecap="round"><path d="M40 10C120 -2 196 12 194 40S110 80 50 74 2 50 14 28 88 6 150 14"/></svg>`;
  const jornal = `<i class="rc-news au-deco"></i>`;

  const CAPA = {
    cartaz:x => `${x.foto('f1', 'rc-pb rc-fbg')}<div class="rc-papel" style="${cp('top', 16, 30, 5)}"></div>${fita('rc-f1')}${fita('rc-f2')}<div class="rc-box au-box"><span class="rc-mk">${x.tag()}</span>${x.titulo('rc-tit')}${x.sub('rc-sub')}<div class="rc-pe">${x.marcaP()}</div></div>`,
    rasgo:x => `${x.foto('f1', 'rc-fbg')}<i class="rc-lars au-deco" style="${cp('top', 14, 20, 8)}"></i><div class="rc-preto" style="${cp('top', 18, 22, 9)}"></div>${fita('rc-f3')}<div class="rc-box au-box">${x.tag('rc-etq')}${x.titulo('rc-tit')}${x.sub('rc-sub')}<div class="rc-pe2">${x.marcaP()}</div></div>`,
    meio:x => `<i class="rc-kraft au-deco" style="${cp('left', 14, 30, 2)}"></i>${fcp(x.foto('f1', 'rc-fmeio'), cp('left', 14, 30, 2))}<div class="rc-box au-box"><span class="rc-mk">${x.tag()}</span>${x.titulo('rc-tit')}${x.sub('rc-sub')}</div>${seta('rc-s1')}<div class="rc-pe">${x.marcaP()}</div>`,
    janela:x => `<div class="rc-box au-box">${x.tag('rc-etq')}${x.titulo('rc-tit')}</div><div class="rc-print rc-pjan">${x.foto('f1', 'rc-pbfo')}</div>${fita('rc-f4')}<i class="rc-dots au-deco"></i><div class="rc-box2 au-box">${x.sub('rc-sub')}${x.marcaP('rc-mk2')}</div>`,
    polaroide:x => `<i class="rc-dots rc-d2 au-deco"></i><div class="rc-pola">${x.foto('f1', 'rc-polf')}<span>${x.nomeP()}</span></div>${fita('rc-f5')}<span class="rc-mk rc-mkp">${x.tag()}</span>${seta('rc-s2')}<div class="rc-box au-box">${x.titulo('rc-tit')}${x.sub('rc-sub')}</div>`,
    mural:x => `<div class="rc-m1">${x.foto('f1', 'rc-pbfo')}</div><div class="rc-m2" style="${cp('bottom', 10, 18, 7)}">${x.foto('f2', 'rc-pbfo', 'mesa')}</div><div class="rc-print rc-m3">${x.foto('f3', 'rc-pbfo', 'livros')}</div>${fita('rc-f6')}${fita('rc-f7')}<div class="rc-box au-box">${x.tag('rc-etq')}${x.titulo('rc-tit')}${x.sub('rc-sub')}</div><div class="rc-pe">${x.marcaP()}</div>`,
    manchete:x => `<i class="rc-azul au-deco" style="${cp('left', 18, 24, 4)}"></i><div class="rc-clip" style="${cp('bottom', 8, 30, 11)}"><div class="rc-cab"><span class="rc-cw"><span class="rc-mk rc-mkc">${x.tag()}</span>${circ('rc-c1')}</span><small>Recorte de hoje</small></div><div class="rc-box au-box">${x.titulo('rc-tit')}${x.sub('rc-sub')}</div>${jornal}</div>${fita('rc-f8')}<div class="rc-pe">${x.marcaP()}</div>`
  };

  const MIOLO = {
    tira:(it, x) => `<div class="rc-preto2" style="${cp('right', 12, 14, it.n)}"><div class="au-box rc-b1">${x.T(it.p + '.t', it.t, 'rc-mt')}</div></div>${fita('rc-f9')}<div class="rc-nota" style="${cp('bottom', 10, 24, it.n + 3)}"><div class="au-box rc-b2">${x.B(it.p + '.d', it.d, 'rc-mb')}</div></div>${x.pag('rc-pag')}`,
    jornal:(it, x) => `<div class="rc-clip rc-clipm" style="${cp('bottom', 8, 30, it.n + 1)}"><div class="au-box rc-b3">${x.E(it.p + '.lei', it.lei || x.area, 'rc-lei au-fit')}${x.T(it.p + '.t', it.t, 'rc-mt')}<div class="rc-cols">${x.B(it.p + '.d', it.d, 'rc-mb')}</div></div>${jornal}</div>${fita('rc-f10')}${fita('rc-f11')}${x.pag('rc-pag')}`,
    dado:(it, x) => `<i class="rc-lar au-deco"></i><div class="rc-bloco" style="${cp('top', 8, 14, it.n)}"><div class="au-box rc-b4">${x.E(it.p + '.dado', valor(it, x), 'rc-num au-fit')}</div></div><div class="au-box rc-b5">${x.T(it.p + '.t', it.t, 'rc-mt')}${x.B(it.p + '.d', it.d, 'rc-mb')}</div>${x.pag('rc-pag')}`,
    balao:(it, x) => `<div class="rc-balao"><div class="au-box rc-b6">${x.T(it.p + '.t', it.t, 'rc-mt')}</div></div><div class="rc-kr" style="${cp('top', 9, 20, it.n + 2)}"><div class="au-box rc-b7"><span class="rc-mk rc-mkr">Resposta</span>${x.B(it.p + '.d', it.d, 'rc-mb')}</div></div>${x.pag('rc-pag')}`,
    foto:(it, x) => `<div class="rc-print rc-pm">${x.foto(x.tem('f2') ? 'f2' : 'f1', 'rc-pbfo', 'mesa')}</div>${fita('rc-f12')}<span class="rc-mk rc-mkf">${x.area}</span><div class="au-box rc-b8">${x.T(it.p + '.t', it.t, 'rc-mt')}${x.B(it.p + '.d', it.d, 'rc-mb')}</div>${x.pag('rc-pag')}`,
    marcador:(it, x) => `<div class="au-box rc-b9"><div class="rc-circw">${x.T(it.p + '.t', it.t, 'rc-mt')}${circ('rc-c2')}</div></div>${seta('rc-s3')}<div class="rc-nota rc-nota2" style="${cp('top', 8, 24, it.n + 5)}"><div class="au-box rc-b10">${x.B(it.p + '.d', it.d, 'rc-mb')}</div></div>${x.pag('rc-pag')}`
  };

  R.push({ id:'recorte', nome:'Colagem de Recortes', desc:'Colagem de papelaria: fotos recortadas, fita adesiva, papel rasgado, recorte de jornal e anotações de pincel. Direto e cheio de energia.',
    ideal:['Consumidor', 'Trabalhista', 'Digital', 'Previdenciário'],
    c:{ bg:'#E9E4DA', sf:'#C9A877', ink:'#151515', mu:'#58534B', ac:'#E4411B', ac2:'#1F3FBF', on:'#FFFFFF' },
    f:{ t:"'Archivo Black', sans-serif", b:"'Archivo', sans-serif", s:"'Permanent Marker', cursive", tw:400, lh:1.0, tl:'-0.02em', fam:['Archivo Black', 'Archivo:wght@400;500;700', 'Permanent Marker'] },
    hl:'caixa', p:{ p1:'#CFC8BC', p2:'#3B3A38', p3:'#EDE8DE' },
    capas:[['cartaz', 'Cartaz rasgado', 'fundo'], ['rasgo', 'Papel preto sobre a foto', 'fundo'], ['meio', 'Foto rasgada ao meio', 'lado'], ['janela', 'Foto impressa ao lado', 'lado'], ['polaroide', 'Polaroide com fita', 'separada'], ['mural', 'Mural de três fotos', 'separada'], ['manchete', 'Recorte de jornal', 'tipo']],
    miolos:['tira', 'balao', 'marcador', 'foto', 'jornal', 'dado'],
    escolhe:it => it.lei ? 'jornal' : it.dado ? 'dado' : null,
    render:{
      capa:(v, x) => (CAPA[v] || CAPA.cartaz)(x),
      miolo:(t, it, x) => { if (t === 'jornal' && !it.lei) t = it.n % 2 ? 'marcador' : 'tira'; if (t === 'dado' && !valor(it, x)) t = it.n % 2 ? 'balao' : 'foto'; return `<div class="rcm rcm-${t}">${MIOLO[t](it, x)}</div>` },
      fim:x => `<div class="au-box rc-bf">${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para quando precisar', 'rc-tit')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'rc-sub') : ''}</div><div class="rc-acoes"><span class="rc-a1">Salva</span><span class="rc-a2">Manda pra alguém</span><span class="rc-a3">Comenta</span></div>${fita('rc-f13')}<div class="rc-etiq" style="${cp('right', 8, 10, 2)}">${x.nomeP()}<b>${x.marcaP()}</b></div>`
    } });
}


/* ============================================================ 3. CADERNO: caderno de estudos ============================================================ */
{
  const washi = (cls = '') => `<i class="cd-washi au-deco ${cls}"></i>`;
  const setaM = (cls = '') => `<svg class="cd-seta au-deco ${cls}" viewBox="0 0 120 70" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10c10 34 44 52 100 48"/><path d="M92 46l15 12-17 8"/></svg>`;
  const circulo = (cls = '') => `<svg class="cd-circ au-deco ${cls}" viewBox="0 0 200 120" preserveAspectRatio="none" fill="none" stroke-linecap="round"><path d="M112 8C54 2 6 26 8 62s56 54 110 50 80-26 76-56S120 2 70 14"/></svg>`;
  const estrela = (cls = '') => `<svg class="cd-estr au-deco ${cls}" viewBox="0 0 40 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4l4 11 12 1-9 8 3 12-10-7-10 7 3-12-9-8 12-1z"/></svg>`;
  const rabisco = (cls = '') => `<svg class="cd-rab au-deco ${cls}" viewBox="0 0 200 16" preserveAspectRatio="none" fill="none" stroke-linecap="round"><path d="M3 10c20-8 30 6 50-2s30 6 50-1 30 6 50-1 30 5 44-1"/></svg>`;
  const ok = `<svg viewBox="0 0 30 30" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16l7 8L27 4"/></svg>`;
  const clipe = (cls = '') => `<svg class="cd-clipe au-deco ${cls}" viewBox="0 0 24 60" fill="none" stroke-linecap="round"><path d="M7 14v34a6 6 0 0 0 12 0V9a4.5 4.5 0 0 0-9 0v37a2.2 2.2 0 0 0 4.4 0V16"/></svg>`;
  const cores = ['cd-am', 'cd-rs', 'cd-vd'];

  const CAPA = {
    espiral:x => `<i class="cd-espiral au-deco"></i><div class="cd-cab"><span>Matéria: ${x.tag()}</span><span>Data: ___/___</span></div>${estrela('cd-e1')}<div class="cd-box au-box">${x.titulo('cd-tit')}${x.sub('cd-sub')}</div>${setaM('cd-s1')}<div class="cd-dono">caderno de ${x.nomeP()} <b>${x.marcaP()}</b></div>`,
    postit:x => `${x.foto('f1', 'cd-fbg')}<div class="cd-post cd-am cd-pg">${washi('cd-w1')}<div class="cd-box au-box">${x.tag('cd-tg')}${x.titulo('cd-tit')}<span class="cd-mk">${x.marcaP()}</span></div></div>${x.d.sub ? `<div class="cd-post cd-rs cd-pp"><div class="cd-box au-box">${x.sub('cd-sub')}</div></div>` : ''}`,
    folha:x => `${x.foto('f1', 'cd-fbg')}<div class="cd-folha"><i class="cd-furos au-deco"></i><div class="cd-box au-box">${x.tag('cd-tg')}${x.titulo('cd-tit')}${x.sub('cd-sub')}</div><span class="cd-mk">${x.marcaP()}</span></div>`,
    margem:x => `<div class="cd-box au-box">${x.tag('cd-tg')}${x.titulo('cd-tit')}${x.sub('cd-sub')}<span class="cd-mk">${x.marcaP()}</span></div><div class="cd-foto-m">${x.foto('f1', 'cd-fi')}</div>${washi('cd-w2')}${estrela('cd-e2')}`,
    album:x => `${x.foto('f1', 'cd-fcol')}${washi('cd-w3')}<div class="cd-box au-box">${x.tag('cd-tg')}${x.titulo('cd-tit')}${x.sub('cd-sub')}</div>${setaM('cd-s2')}<span class="cd-mk cd-mka">${x.marcaP()}</span>`,
    polaroide:x => `<div class="cd-pola">${x.foto('f1', 'cd-fi')}<span>${x.nomeP()}</span></div>${washi('cd-w4')}<div class="cd-tgc">${x.tag('cd-tg')}${circulo('cd-c1')}</div>${setaM('cd-s3')}<div class="cd-box au-box">${x.titulo('cd-tit')}${x.sub('cd-sub')}</div>`,
    fichas:x => `<div class="cd-ficha cd-fc1">${x.foto('f1', 'cd-fi')}</div>${clipe('cd-cl1')}<div class="cd-ficha cd-fc2">${x.foto(x.tem('f2') ? 'f2' : 'f1', 'cd-fi', 'mesa')}</div>${clipe('cd-cl2')}<div class="cd-box au-box">${x.tag('cd-tg')}${x.titulo('cd-tit')}${x.sub('cd-sub')}</div><span class="cd-mk cd-mkf">${x.marcaP()}</span>`
  };

  const MIOLO = {
    postit:(it, x) => `<div class="cd-post ${cores[it.n % 3]} cd-pm cd-r${it.n % 2}">${washi('cd-w5')}<div class="cd-box au-box">${x.T(it.p + '.t', it.t, 'cd-mt')}${x.B(it.p + '.d', it.d, 'cd-mb')}</div></div>${x.pag('cd-pag')}`,
    grifado:(it, x) => `<span class="cd-marg au-deco">${x.area}</span><div class="cd-box au-box"><div class="cd-grifa">${x.T(it.p + '.t', it.t, 'cd-mt')}</div>${rabisco('cd-r1')}${x.B(it.p + '.d', it.d, 'cd-mb cd-pauta')}</div>${estrela('cd-e3')}${x.pag('cd-pag')}`,
    lei:(it, x) => `<div class="cd-box au-box"><div class="cd-quad"><small>copiar igualzinho</small>${x.E(it.p + '.lei', it.lei || x.area, 'cd-lei au-fit')}</div>${x.T(it.p + '.t', it.t, 'cd-mt')}${x.B(it.p + '.d', it.d, 'cd-mb cd-pauta')}</div>${setaM('cd-s4')}${x.pag('cd-pag')}`,
    dado:(it, x) => `<div class="cd-box au-box"><div class="cd-numw">${x.E(it.p + '.dado', valor(it, x), 'cd-num au-fit')}${circulo('cd-c2')}</div><span class="cd-anota">guarda esse número!</span>${x.T(it.p + '.t', it.t, 'cd-mt')}${x.B(it.p + '.d', it.d, 'cd-mb cd-pauta')}</div>${x.pag('cd-pag')}`,
    checklist:(it, x) => `<div class="cd-box au-box"><div class="cd-prog au-deco">${Array.from({ length:it.tot }, (_, i) => `<i class="${i < it.n ? 'on' : ''}">${i < it.n ? ok : ''}</i>`).join('')}<span>${it.n} de ${it.tot}</span></div><div class="cd-item"><i class="cd-ck">${ok}</i>${x.T(it.p + '.t', it.t, 'cd-mt')}</div>${x.B(it.p + '.d', it.d, 'cd-mb cd-pauta')}</div>${x.pag('cd-pag')}`,
    pergunta:(it, x) => `<div class="cd-card"><div class="au-box cd-cbx"><b class="cd-p">P.</b>${x.T(it.p + '.t', it.t + (/[?]$/.test(it.t) ? '' : ''), 'cd-mt')}<i class="cd-div"></i><b class="cd-r">R.</b>${x.B(it.p + '.d', it.d, 'cd-mb')}</div></div>${x.pag('cd-pag')}`
  };

  R.push({ id:'caderno', nome:'Caderno de Estudos', desc:'Caderno pautado com marca-texto, post-its, fichas, setas e anotações à mão. Próximo e didático, como quem explica na mesa.',
    ideal:['Concursos', 'Previdenciário', 'Família', 'Consumidor', 'Educação jurídica'],
    c:{ bg:'#FBFAF3', sf:'#FFE57A', ink:'#1F2A44', mu:'#6B7391', ac:'#F4D73A', ac2:'#2E5BD0', on:'#1F2A44', x3:'#F7C3D0', x4:'#C3E5C6' },
    f:{ t:"'Caveat', cursive", b:"'Kalam', cursive", s:"'Caveat', cursive", tw:700, lh:.92, tl:'0', fam:['Caveat:wght@500;700', 'Kalam:wght@300;400;700'] },
    hl:'marcatexto', p:{ p1:'#D8DFEC', p2:'#47526E', p3:'#EEF2F8' },
    capas:[['espiral', 'Capa de caderno', 'tipo'], ['postit', 'Post-it na foto', 'fundo'], ['folha', 'Folha arrancada', 'fundo'], ['margem', 'Foto na margem', 'lado'], ['album', 'Foto colada com fita', 'lado'], ['polaroide', 'Polaroide e seta', 'separada'], ['fichas', 'Fichas com clipe', 'separada']],
    miolos:['postit', 'grifado', 'checklist', 'pergunta', 'lei', 'dado'],
    escolhe:it => it.lei ? 'lei' : it.dado ? 'dado' : /\?\s*$/.test(it.t || '') ? 'pergunta' : null,
    render:{
      capa:(v, x) => (CAPA[v] || CAPA.espiral)(x),
      miolo:(t, it, x) => { if (t === 'lei' && !it.lei) t = it.n % 2 ? 'grifado' : 'postit'; if (t === 'dado' && !valor(it, x)) t = it.n % 2 ? 'checklist' : 'pergunta'; return `<div class="cdm cdm-${t}">${MIOLO[t](it, x)}</div>` },
      fim:x => `<div class="cd-box au-box cd-bf">${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para quando precisar', 'cd-tit')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'cd-sub') : ''}</div><div class="cd-lista"><b>para não esquecer:</b><span><i>${ok}</i>salvar para consultar depois</span><span><i>${ok}</i>mandar para quem precisa</span><span><i></i>comentar a sua dúvida</span></div><div class="cd-post cd-am cd-pf">${washi('cd-w6')}${x.nomeP('cd-pn')}<b>${x.marcaP()}</b></div>${estrela('cd-e4')}`
    } });
}


/* ============================================================ 4. RISO: impressão risográfica em duas cores ============================================================ */
{
  const duo = (x, slot, cor, cls, ph) => x.foto(slot, `rz-duo rz-${cor} ${cls}`, ph);
  const pontos = (cls = '') => `<i class="rz-ht au-deco ${cls}"></i>`;

  const CAPA = {
    duotone:x => `${duo(x, 'f1', 'lj', 'rz-fbg')}<i class="rz-blk au-deco"></i>${x.tag('rz-etq')}<div class="rz-box au-box">${x.titulo('rz-tit rz-claro')}${x.sub('rz-sub rz-subc')}<div class="rz-pe rz-pec">${x.marcaP()}</div></div>`,
    reticula:x => `${duo(x, 'f1', 'az', 'rz-fbg')}${pontos('rz-hfade')}<i class="rz-bola au-deco"></i><div class="rz-box au-box">${x.tag('rz-etq')}${x.titulo('rz-tit rz-claro')}${x.sub('rz-sub rz-subc')}</div><div class="rz-pe rz-pec rz-pe1">${x.marcaP()}</div>`,
    faixa:x => `<i class="rz-lbl au-deco"></i>${duo(x, 'f1', 'az', 'rz-fmeio rz-mult')}<div class="rz-box au-box">${x.tag('rz-etq2')}<div class="rz-fill"></div>${x.titulo('rz-tit')}${x.sub('rz-sub')}</div><div class="rz-pe rz-pe2">${x.marcaP()}</div>`,
    coluna:x => `<i class="rz-moldura au-deco"></i>${duo(x, 'f1', 'lj', 'rz-fcol')}<div class="rz-box au-box">${x.tag('rz-etq2')}${x.titulo('rz-tit')}${x.sub('rz-sub')}<div class="rz-pe">${x.marcaP()}</div></div>${pontos('rz-hcol')}`,
    selos:x => `<div class="rz-circ rz-c1">${duo(x, 'f1', 'lj', 'rz-fi')}</div><div class="rz-circ rz-c2">${duo(x, 'f2', 'az', 'rz-fi', 'mesa')}</div><div class="rz-circ rz-c3">${duo(x, 'f3', 'lj', 'rz-fi', 'livros')}</div><i class="rz-anel au-deco"></i><div class="rz-box au-box">${x.tag('rz-etq2')}${x.titulo('rz-tit')}${x.sub('rz-sub')}</div><div class="rz-pe rz-pe3">${x.marcaP()}</div>`,
    arco:x => `<i class="rz-arco-s au-deco"></i>${duo(x, 'f1', 'az', 'rz-arco rz-mult')}${pontos('rz-harco')}<span class="rz-vert">${x.marcaP()}</span><div class="rz-box au-box">${x.tag('rz-etq2')}${x.titulo('rz-tit')}${x.sub('rz-sub')}</div>`,
    grade:x => `${pontos('rz-hgrande')}<i class="rz-faixa au-deco"></i><span class="rz-vert rz-vtag">${x.area}</span><div class="rz-box au-box">${x.titulo('rz-tit')}${x.sub('rz-sub')}</div><div class="rz-pe rz-pe4">${x.nomeP()} · ${x.marcaP()}</div>`
  };

  const MIOLO = {
    bloco:(it, x) => `<div class="au-box rz-b">${x.tag('rz-etq2')}<div class="rz-over">${x.T(it.p + '.t', it.t, 'rz-mt')}</div>${x.B(it.p + '.d', it.d, 'rz-mb')}</div>${pontos('rz-hb')}${x.pag('rz-pag')}`,
    dado:(it, x) => `${pontos('rz-hd')}<div class="au-box rz-b rz-bd">${x.E(it.p + '.dado', valor(it, x), 'rz-num au-fit')}${x.T(it.p + '.t', it.t, 'rz-mt')}${x.B(it.p + '.d', it.d, 'rz-mb')}</div>${x.pag('rz-pag')}`,
    lei:(it, x) => `<div class="rz-ticket"><div class="au-box rz-bt"><small>está na lei</small>${x.E(it.p + '.lei', it.lei || x.area, 'rz-lei au-fit')}<i class="rz-perf"></i>${x.T(it.p + '.t', it.t, 'rz-mt')}${x.B(it.p + '.d', it.d, 'rz-mb')}</div></div>${x.pag('rz-pag')}`,
    grade:(it, x) => `<i class="rz-painel au-deco"></i>${pontos('rz-hp')}<div class="au-box rz-bg1">${x.T(it.p + '.t', it.t, 'rz-mt rz-claro')}</div><div class="au-box rz-bg2"><span class="rz-cont">${it.n} de ${it.tot}</span>${x.B(it.p + '.d', it.d, 'rz-mb')}</div>${x.pag('rz-pag rz-pagp')}`,
    pergunta:(it, x) => `<span class="rz-q au-deco">?</span><div class="au-box rz-bq">${x.T(it.p + '.t', it.t, 'rz-mt')}</div><div class="rz-resp"><div class="au-box rz-br">${x.B(it.p + '.d', it.d, 'rz-mb')}</div></div>${x.pag('rz-pag')}`,
    foto:(it, x) => `${duo(x, x.tem('f2') ? 'f2' : 'f1', it.n % 2 ? 'az' : 'lj', 'rz-ftop', 'mesa')}${pontos('rz-hft')}<div class="au-box rz-bf">${x.T(it.p + '.t', it.t, 'rz-mt')}${x.B(it.p + '.d', it.d, 'rz-mb')}</div>${x.pag('rz-pag')}`
  };

  R.push({ id:'riso', nome:'Zine Risográfica', desc:'Impressão risográfica em duas tintas (azul e laranja): retícula, sobreposição, foto em duotom e registro levemente fora. Jovem, gráfico e autoral.',
    ideal:['Digital', 'Consumidor', 'Trabalhista', 'Startups', 'Propriedade intelectual'],
    c:{ bg:'#F3EEE3', sf:'#E9E1CF', ink:'#1F3EA8', mu:'#52609A', ac:'#FF5A36', ac2:'#1F3EA8', on:'#F3EEE3' },
    f:{ t:"'Dela Gothic One', sans-serif", b:"'Work Sans', sans-serif", s:"'Work Sans', sans-serif", tw:400, lh:1.06, tl:'-0.01em', fam:['Dela Gothic One', 'Work Sans:wght@400;500;700'] },
    hl:'cor', p:{ p1:'#C9CFE6', p2:'#3A4F9C', p3:'#FFC3B2' },
    capas:[['duotone', 'Duotom laranja', 'fundo'], ['reticula', 'Retícula azul', 'fundo'], ['faixa', 'Foto sobreposta ao lado', 'lado'], ['coluna', 'Coluna com moldura', 'lado'], ['selos', 'Três selos redondos', 'separada'], ['arco', 'Foto em arco', 'separada'], ['grade', 'Cartaz tipográfico', 'tipo']],
    miolos:['bloco', 'grade', 'pergunta', 'foto', 'lei', 'dado'],
    escolhe:it => it.lei ? 'lei' : it.dado ? 'dado' : /\?\s*$/.test(it.t || '') ? 'pergunta' : null,
    render:{
      capa:(v, x) => (CAPA[v] || CAPA.duotone)(x),
      miolo:(t, it, x) => { if (t === 'lei' && !it.lei) t = it.n % 2 ? 'bloco' : 'grade'; if (t === 'dado' && !valor(it, x)) t = it.n % 2 ? 'foto' : 'pergunta'; return `<div class="rzm rzm-${t}">${MIOLO[t](it, x)}</div>` },
      fim:x => `${pontos('rz-hfim')}<div class="au-box rz-bfim">${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para quando precisar', 'rz-mt')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'rz-mb') : ''}</div><div class="rz-pal"><span>Salva</span><span>Manda</span><span>Comenta</span></div><div class="rz-pe rz-pe5">${x.nomeP()}<b>${x.marcaP()}</b></div>`
    } });
}

/* ============================================================ 5. PRELO: tipografia de chumbo / letterpress ============================================================ */
{
  const flor = (cls = '') => `<svg class="pl-flor au-deco ${cls}" viewBox="0 0 40 40"><g fill="currentColor"><circle cx="20" cy="10" r="6"/><circle cx="20" cy="30" r="6"/><circle cx="10" cy="20" r="6"/><circle cx="30" cy="20" r="6"/></g><circle cx="20" cy="20" r="4" fill="var(--bg)"/></svg>`;
  const est = (cls = '') => `<svg class="pl-est au-deco ${cls}" viewBox="0 0 100 100"><polygon points="${estrela(5, 48, 20)}" fill="currentColor"/></svg>`;
  const mao = (cls = '') => `<svg class="pl-mao au-deco ${cls}" viewBox="0 0 66 32"><path d="M1 7h11v18H1z" fill="currentColor"/><path d="M12 8h7c4-3 9-4 13-2h27a3.2 3.2 0 0 1 0 6.4H37v1.8h6a3 3 0 0 1 0 6h-6v1h4.5a3 3 0 0 1 0 6H23c-6 0-11-3-11-6.6z" fill="currentColor"/></svg>`;
  const regua = (cls = '') => `<i class="pl-regua au-deco ${cls}"></i>`;
  const orla = `<i class="pl-orla au-deco"></i>`;
  const ano = 'MMXXVII';

  const CAPA = {
    cartaz:x => `${orla}<div class="pl-topo">${regua()}<span class="pl-lab">${x.tag()}</span>${regua()}</div><div class="pl-box au-box">${x.titulo('pl-tit')}${x.sub('pl-sub')}<div class="pl-por"><i>explicado por</i> ${x.nomeP('pl-nome')}</div></div><div class="pl-rodape">${est('pl-e1')}<span>${x.marcaP()}</span><span>Anno ${ano}</span>${est('pl-e1')}</div>`,
    gravura:x => `${x.foto('f1', 'pl-grav pl-fbg')}<div class="pl-rot"><i class="pl-cant pl-k1"></i><i class="pl-cant pl-k2"></i><div class="pl-box au-box"><span class="pl-lab">${x.tag()}</span>${x.titulo('pl-tit')}${x.sub('pl-sub')}</div><div class="pl-rl">${flor()}<span>${x.marcaP()}</span>${flor()}</div></div>`,
    lambe:x => `${x.foto('f1', 'pl-pb pl-fbg')}<div class="pl-faixa"><div class="pl-box au-box"><span class="pl-lab">${x.tag()}</span>${x.titulo('pl-tit')}</div></div>${x.d.sub ? `<div class="pl-tira">${x.sub('pl-sub')}</div>` : ''}<div class="pl-selo2">${x.marcaP()}</div>`,
    coluna:x => `<div class="pl-quadro">${x.foto('f1', 'pl-grav pl-fi')}</div><div class="pl-box au-box"><span class="pl-lab">${x.tag()}</span>${regua()}${x.titulo('pl-tit')}${x.sub('pl-sub')}<div class="pl-orn">${flor()}${flor()}${flor()}</div><span class="pl-hand">${x.marcaP()}</span></div>`,
    medalhao:x => `<div class="pl-oval">${x.foto('f1', 'pl-grav pl-fi')}</div><i class="pl-anel au-deco"></i><div class="pl-box au-box"><span class="pl-lab">${x.tag()}</span>${x.titulo('pl-tit')}${x.sub('pl-sub')}</div><div class="pl-rodape pl-r2">${regua()}<span>${x.nomeP()}</span><span>${x.marcaP()}</span></div>`,
    classificados:x => `<div class="pl-cab">${regua()}<b>Folha de Avisos</b><span><i>${x.area}</i><i>Anno ${ano}</i></span>${regua()}</div><div class="pl-cl pl-cl1"><div class="pl-box au-box">${x.titulo('pl-tit')}${x.sub('pl-sub')}</div></div><div class="pl-cl pl-cl2">${x.foto('f1', 'pl-grav pl-fa')}<b>Consulta</b><span>${x.nomeP()}</span></div><div class="pl-cl pl-cl3">${x.foto(x.tem('f2') ? 'f2' : 'f1', 'pl-grav pl-fa', 'livros')}<b>Siga</b><span>${x.marcaP()}</span></div>`,
    retratos:x => `${regua('pl-rt1')}<div class="pl-tres">${['f1', 'f2', 'f3'].map((f, i) => `<figure>${x.foto(f, 'pl-grav pl-fo', ['retrato', 'mesa', 'fachada'][i])}<figcaption>${['I', 'II', 'III'][i]}</figcaption></figure>`).join('')}</div>${regua('pl-rt2')}<div class="pl-box au-box"><span class="pl-lab">${x.tag()}</span>${x.titulo('pl-tit')}${x.sub('pl-sub')}</div><div class="pl-rodape pl-r3">${est('pl-e1')}<span>${x.marcaP()}</span>${est('pl-e1')}</div>`
  };

  const MIOLO = {
    verbete:(it, x) => `<div class="au-box pl-b">${x.T(it.p + '.t', it.t, 'pl-mt')}<span class="pl-gram"><i>loc.</i> ${x.area}</span>${regua()}${x.B(it.p + '.d', it.d, 'pl-mb pl-cap')}</div>${x.pag('pl-pag')}`,
    lei:(it, x) => `<div class="pl-tab">${['a', 'b', 'c', 'd'].map(k => flor('pl-c' + k)).join('')}<div class="au-box pl-bt">${x.E(it.p + '.lei', it.lei || x.area, 'pl-lei au-fit')}${regua()}${x.T(it.p + '.t', it.t, 'pl-mt pl-it')}${x.B(it.p + '.d', it.d, 'pl-mb')}</div></div>${x.pag('pl-pag')}`,
    dado:(it, x) => `<div class="au-box pl-b pl-bd"><span class="pl-lab">Registre-se</span>${x.E(it.p + '.dado', valor(it, x), 'pl-num au-fit')}${regua()}${x.T(it.p + '.t', it.t, 'pl-mt')}${x.B(it.p + '.d', it.d, 'pl-mb')}</div>${est('pl-e2')}${x.pag('pl-pag')}`,
    manchete:(it, x) => `<div class="pl-cab pl-cabm">${regua()}<span><i>${x.area}</i><i>${it.n} de ${it.tot}</i></span>${regua()}</div><div class="au-box pl-b pl-bm">${x.T(it.p + '.t', it.t, 'pl-mt')}<i class="pl-fio"></i>${x.B(it.p + '.d', it.d, 'pl-mb pl-just')}</div>${x.pag('pl-pag')}`,
    aviso:(it, x) => `<div class="pl-fita"><div class="au-box pl-bfi">${x.T(it.p + '.t', it.t, 'pl-mt')}</div></div><div class="pl-caixa"><div class="au-box pl-bc">${x.B(it.p + '.d', it.d, 'pl-mb')}</div></div>${x.pag('pl-pag')}`,
    ponteiro:(it, x) => `<div class="au-box pl-b pl-bp">${mao('pl-m1')}${x.T(it.p + '.t', it.t, 'pl-mt')}${x.B(it.p + '.d', it.d, 'pl-mb')}</div>${est('pl-e3')}${x.pag('pl-pag')}`
  };

  R.push({ id:'prelo', nome:'Prelo de Chumbo', desc:'Cartaz de gráfica antiga: tipos de madeira, fios duplos, orlas e ornamentos, gravura e vermelhão. Tradicional sem ser antiquado.',
    ideal:['Cível', 'Penal', 'Tributário', 'Constitucional', 'Advocacia tradicional'],
    c:{ bg:'#EEE5D0', sf:'#E2D4B5', ink:'#1D1A16', mu:'#6A6051', ac:'#B5321D', ac2:'#1D1A16', on:'#F3EBD8' },
    f:{ t:"'Alfa Slab One', serif", b:"'Old Standard TT', serif", s:"'Old Standard TT', serif", n:"'Oswald', sans-serif", tw:400, lh:1.02, tl:'0', fam:['Alfa Slab One', 'Old Standard TT:ital,wght@0,400;0,700;1,400', 'Oswald:wght@500;600'] },
    hl:'cor', p:{ p1:'#D6C9AC', p2:'#3B352C', p3:'#EFE6D2' },
    capas:[['cartaz', 'Cartaz de tipos', 'tipo'], ['gravura', 'Gravura com rótulo', 'fundo'], ['lambe', 'Lambe-lambe', 'fundo'], ['coluna', 'Coluna de jornal', 'lado'], ['medalhao', 'Medalhão oval', 'lado'], ['classificados', 'Classificados', 'separada'], ['retratos', 'Três retratos', 'separada']],
    miolos:['verbete', 'aviso', 'manchete', 'ponteiro', 'lei', 'dado'],
    escolhe:it => it.lei ? 'lei' : it.dado ? 'dado' : null,
    render:{
      capa:(v, x) => (CAPA[v] || CAPA.cartaz)(x),
      miolo:(t, it, x) => { if (t === 'lei' && !it.lei) t = it.n % 2 ? 'verbete' : 'ponteiro'; if (t === 'dado' && !valor(it, x)) t = it.n % 2 ? 'manchete' : 'aviso'; return `<div class="plm plm-${t}">${MIOLO[t](it, x)}</div>` },
      fim:x => `${orla}<div class="au-box pl-b pl-bfim"><span class="pl-lab">Colofão</span>${x.T('fim.titulo', x.d.fim?.titulo || 'Salve para quando precisar', 'pl-tit')}${x.d.fim?.sub ? x.B('fim.sub', x.d.fim.sub, 'pl-sub') : ''}<div class="pl-ord"><span>${est()}Guarde este impresso</span><span>${est()}Passe adiante</span><span>${est()}Escreva a sua dúvida</span></div></div><div class="pl-colo"><i>Composto e impresso por</i> ${x.nomeP('pl-nome')}<span>${x.marcaP()}</span></div>`
    } });
}

})();
