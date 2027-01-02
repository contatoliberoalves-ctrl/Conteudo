/* Autorais · linha "Contemporâneo e digital": 5 identidades, cada uma com o próprio sistema de capas, miolos e fechamento.
   dgapp (Protocolo: interface de app) · dgsuico (Grade: suíço brutalista) · dgneon (Plantão: noturno com um brilho)
   dgdados (Jurimetria: infográfico) · dgmono (Autos: documento técnico em monoespaçada). CSS em autorais-digital.css. */
window.AUTORAIS_REG = window.AUTORAIS_REG || [];

/* ───────────── 1. PROTOCOLO · interface de app ───────────── */
(() => {
const Z = x => ({ H:x.story ? 960 : 675, T:x.story ? 120 : 0, B:x.story ? 200 : 0 });
const ic = { volta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  sino:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4"/></svg>',
  mais:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14 M5 12h14"/></svg>' };
const app = (x, cls = '') => `<span class="au-dgapp-ico ${cls}">${x.IC.balanca}</span>`;
const status = (x, cls = '') => x.story ? '' : `<div class="au-dgapp-status au-deco ${cls}"><b>9:41</b><span><i></i><i></i><i></i><i></i><em></em></span></div>`;
const sw = (on = true) => `<span class="au-dgapp-sw ${on ? 'on' : ''} au-deco"><i></i></span>`;
const teclado = () => `<div class="au-dgapp-tec au-deco">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((l, j) => `<div class="l${j}">${[...l].map(c => `<i>${c}</i>`).join('')}</div>`).join('')}<div class="l3"><i class="w">123</i><i class="e">espaço</i><i class="w ok">ir</i></div></div>`;
const num = (it, x) => it.dado || x.num(it.d);
const FS = ['f1', 'f2', 'f3'];
const ilu = (x, k, n) => `<div class="au-dgapp-ilu au-deco"><span class="g g1"></span><span class="g g2"></span><i>${x.IC[k]}</i><em>${n}</em></div>`;

const capas = {
  notif:x => { const z = Z(x); return `${x.foto('f1', 'au-dgapp-bg')}<div class="au-dgapp-veu au-deco"></div>${status(x, 'cl')}
    <div class="au-box au-dgapp-nbox" style="top:${z.T + (x.story ? 180 : 150)}px;bottom:${z.B + 28}px">
      <div class="au-dgapp-mini"><span class="au-dgapp-ico p">${ic.sino}</span>${x.tag()}<span class="h">agora</span></div>
      <div class="au-dgapp-card au-dgapp-ncard"><div class="au-dgapp-nhd">${app(x)}${x.nomeP()}<span class="h">agora</span></div>${x.titulo()}${x.sub()}</div>
    </div>` },
  tela:x => { const z = Z(x), H = z.H - z.T - z.B; return `<div class="au-dgapp-pontos au-deco"></div>
    <div class="au-dgapp-fone" style="top:${z.T + (x.story ? 40 : 56)}px;height:${H - (x.story ? 60 : 96)}px">${status(x)}<div class="tela">${x.foto('f1', 'au-dgapp-ff')}
      <div class="au-dgapp-fui"><b></b><i></i><i class="c"></i><span><em></em><em></em></span></div></div></div>
    <div class="au-box au-dgapp-tbox" style="top:${z.T + (x.story ? 40 : 56)}px;bottom:${z.B + (x.story ? 20 : 40)}px">
      <div class="au-dgapp-lab">${app(x, 's')}${x.tag()}</div>${x.titulo()}${x.sub()}<div class="au-dgapp-btn">Arraste ${x.IC.seta}</div></div>` },
  perfil:x => { const z = Z(x); return `<div class="au-dgapp-aro au-deco"></div><div class="au-dgapp-aro b au-deco"></div>
    <div class="au-box au-dgapp-pbox" style="top:${z.T + (x.story ? 40 : 36)}px;bottom:${z.B + (x.story ? 20 : 36)}px">
      <div class="au-dgapp-card au-dgapp-pcard">${x.foto('f2', 'au-dgapp-pcv', 'mesa')}
        <div class="au-dgapp-phd">${x.foto('f1', 'au-dgapp-av')}<div class="q"><div class="n">${x.nome}<span class="v">${x.IC.check}</span></div><div class="m">${x.handle} · ${x.area}</div></div></div>
        ${x.titulo()}${x.sub()}
        <div class="au-dgapp-pbt au-deco"><span class="a">Seguir</span><span>Mensagem</span><span class="q">${ic.mais}</span></div>
      </div></div>` },
  split:x => { const z = Z(x); return `${x.foto('f1', 'au-dgapp-sf')}${status(x, 'sp')}
    <div class="au-dgapp-spn"></div>
    <div class="au-box au-dgapp-sbox" style="top:${z.T + (x.story ? 30 : 64)}px;bottom:${z.B + (x.story ? 20 : 36)}px">
      <div class="au-dgapp-sh">${x.tag()}${sw(true)}</div>${x.titulo()}${x.sub()}
      <div class="au-dgapp-lin au-deco"><span>Notificar novidades</span>${sw(true)}</div><div class="au-dgapp-lin au-deco"><span>Salvar no perfil</span>${sw(false)}</div></div>` },
  busca:x => { const z = Z(x); return `<div class="au-dgapp-bbar" style="top:${z.T + (x.story ? 30 : 44)}px">${ic.lupa}${x.tag()}<i class="cur au-deco"></i></div>
    <div class="au-box au-dgapp-bbox" style="top:${z.T + (x.story ? 120 : 118)}px;bottom:${z.B + (x.story ? 290 : 228)}px">
      <div class="au-dgapp-res">Resultado principal</div>${x.titulo()}${x.sub()}</div>
    ${teclado().replace('au-dgapp-tec', `au-dgapp-tec" style="bottom:${z.B + (x.story ? 20 : 0)}px;${x.story ? 'border-radius:22px;left:20px;right:20px' : ''}`)}` },
  video:x => { const z = Z(x); return `${x.foto('f1', 'au-dgapp-bg')}<div class="au-dgapp-veu v au-deco"></div>
    <div class="au-dgapp-top" style="top:${z.T + 24}px">${app(x, 'w')}${x.nomeP()}<span class="vivo au-selo">Episódio</span></div>
    <div class="au-box au-dgapp-vbox" style="top:${z.T + (x.story ? 260 : 210)}px;bottom:${z.B + (x.story ? 88 : 86)}px">${x.tag()}${x.titulo()}${x.sub()}</div>
    <div class="au-dgapp-player au-deco" style="bottom:${z.B + (x.story ? 20 : 30)}px"><div class="tr"><i></i><b></b></div><div class="tc"><span>0:42</span><span class="pl"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg></span><span>3:10</span></div></div>` },
  album:x => { const z = Z(x); return `<div class="au-dgapp-ahd" style="top:${z.T + (x.story ? 24 : 34)}px"><span>${ic.volta}</span><b>Recentes</b><em>3 selecionadas</em></div>
    <div class="au-dgapp-grid" style="top:${z.T + (x.story ? 78 : 82)}px;height:${x.story ? 360 : 272}px">${FS.map((f, j) => `<div class="c c${j}">${x.foto(f, 'au-dgapp-gf', j === 1 ? 'mesa' : j === 2 ? 'livros' : 'retrato')}<i class="ok au-deco">${x.IC.check}</i></div>`).join('')}</div>
    <div class="au-box au-dgapp-abox" style="top:${z.T + (x.story ? 462 : 372)}px;bottom:${z.B + (x.story ? 20 : 34)}px">${x.tag()}${x.titulo()}${x.sub()}</div>` }
};

const mHead = (x, it, tit = x.AREA) => `<div class="au-dgapp-nav"><span class="b">${ic.volta}</span><b>${tit}</b>${x.pag()}</div>`;
const miolos = {
  card:(it, x, z) => `${mHead(x, it)}<div class="au-box au-dgapp-mbox" style="top:${z.T + 96}px;bottom:${z.B + 96}px">
      <div class="au-dgapp-card au-dgapp-mc">${ilu(x, ['balanca', 'relogio', 'alerta', 'pessoa'][it.n % 4], `${it.n}/${it.tot}`)}${x.T(it.p + '.t', it.t, 'au-dgapp-mt')}${x.B(it.p + '.d', it.d, 'au-dgapp-md')}</div></div>
    <div class="au-dgapp-dots au-deco" style="bottom:${z.B + 44}px">${Array.from({ length:it.tot }, (_, j) => `<i class="${j + 1 === it.n ? 'on' : ''}"></i>`).join('')}</div>`,
  dado:(it, x, z) => `${mHead(x, it, 'Painel')}<div class="au-box au-dgapp-mbox" style="top:${z.T + 96}px;bottom:${z.B + 40}px">
      <div class="au-dgapp-card au-dgapp-wid"><div class="k">${x.E(it.p + '.t', it.t, 'au-dgapp-wl')}<span class="up au-deco">${x.IC.seta}</span></div>
        ${x.E(it.p + '.dado', num(it, x), 'au-fit au-dgapp-big')}
        <svg class="au-dgapp-spark au-deco" viewBox="0 0 300 70" preserveAspectRatio="none"><path d="M0 60 L40 52 L80 56 L120 38 L160 42 L200 24 L240 28 L300 6" fill="none" stroke="var(--ac)" stroke-width="4" stroke-linejoin="round"/><path d="M0 60 L40 52 L80 56 L120 38 L160 42 L200 24 L240 28 L300 6 V70 H0z" fill="var(--ac)" opacity=".1"/></svg>
      </div><div class="au-dgapp-card au-dgapp-wd">${x.B(it.p + '.d', it.d)}</div></div>`,
  lei:(it, x, z) => `${mHead(x, it, 'Documentos')}<div class="au-box au-dgapp-mbox" style="top:${z.T + 96}px;bottom:${z.B + 40}px">
      <div class="au-dgapp-arq"><span class="au-dgapp-ico g">${x.IC.doc}</span><div>${x.E(it.p + '.lei', it.lei || x.area, 'au-dgapp-an')}<span>Texto da lei · verificado</span></div><i class="au-selo">${x.IC.check}</i></div>
      <div class="au-dgapp-card au-dgapp-mc">${ilu(x, 'balanca', 'Art.')}${x.T(it.p + '.t', it.t, 'au-dgapp-mt')}${x.B(it.p + '.d', it.d, 'au-dgapp-md')}</div></div>`,
  chat:(it, x, z) => `<div class="au-dgapp-chd" style="top:${z.T}px;height:${x.story ? 86 : 86}px">${x.foto(FS[(it.n) % 3], 'au-dgapp-cav')}<div><b>${x.nome}</b><span>online</span></div>${x.pag()}</div>
    <div class="au-box au-dgapp-cbox" style="top:${z.T + 110}px;bottom:${z.B + 92}px">
      <div class="au-dgapp-dia au-deco">Hoje, 9:41</div><div class="au-dgapp-bal eu">${x.T(it.p + '.t', it.t, 'au-dgapp-ct')}</div>
      <div class="au-dgapp-bal">${x.B(it.p + '.d', it.d)}<span class="h">agora ${x.IC.check}</span></div>
      <div class="au-dgapp-dig au-deco"><i></i><i></i><i></i></div></div>
    <div class="au-dgapp-inp au-deco" style="bottom:${z.B + 28}px"><span>Mensagem</span><i>${x.IC.envia}</i></div>`,
  toggle:(it, x, z) => `${mHead(x, it, 'Ajustes')}<div class="au-box au-dgapp-mbox" style="top:${z.T + 100}px;bottom:${z.B + 44}px">
      <div class="au-dgapp-grp">${x.AREA}</div>
      <div class="au-dgapp-card au-dgapp-tg"><div class="r">${x.T(it.p + '.t', it.t, 'au-dgapp-mt')}${sw(true)}</div>${x.B(it.p + '.d', it.d, 'au-dgapp-md')}</div>
      <div class="au-dgapp-card au-dgapp-tg2 au-deco"><span>Lembrar de novo em 7 dias</span>${sw(false)}</div></div>`,
  passo:(it, x, z) => `<div class="au-dgapp-seg au-deco" style="top:${z.T + 40}px">${Array.from({ length:it.tot }, (_, j) => `<i class="${j < it.n ? 'on' : ''}"></i>`).join('')}</div>
    <div class="au-dgapp-pn" style="top:${z.T + 64}px">Passo ${it.n} de ${it.tot}</div>
    <div class="au-box au-dgapp-pasb" style="top:${z.T + 110}px;bottom:${z.B + 120}px">${x.T(it.p + '.t', it.t, 'au-dgapp-pt')}${x.B(it.p + '.d', it.d, 'au-dgapp-pd')}</div>
    <div class="au-dgapp-cta au-deco" style="bottom:${z.B + 40}px">Continuar ${x.IC.seta}</div>`,
  foto:(it, x, z) => `<div class="au-dgapp-post" style="top:${z.T + 28}px;bottom:${z.B + 28}px">
      <div class="hd">${x.foto('f1', 'au-dgapp-pav')}<b>${x.nome}</b>${x.pag()}</div>
      ${x.foto(FS[it.n % 3], 'au-dgapp-pf', it.n % 2 ? 'mesa' : 'retrato')}
      <div class="au-box au-dgapp-pob">${x.T(it.p + '.t', it.t, 'au-dgapp-mt')}${x.B(it.p + '.d', it.d, 'au-dgapp-md')}</div></div>`
};

window.AUTORAIS_REG.push({
  id:'dgapp', nome:'Protocolo', desc:'O escritório como aplicativo: notificações, telas de celular, ajustes, chat e painel. Limpo, azul e branco.',
  ideal:['Consumidor', 'Digital', 'Trabalhista', 'Previdenciário'],
  c:{ bg:'#E8EBF0', sf:'#FFFFFF', ink:'#0D1524', mu:'#5B6577', ac:'#2456F5', ac2:'#0D1524', on:'#FFFFFF' },
  p:{ p1:'#C5CEDF', p2:'#56668A', p3:'#F3F5F9' },
  f:{ t:"'Manrope', sans-serif", b:"'Inter', sans-serif", fam:['Manrope:wght@500;700;800', 'Inter:wght@400;500;600;700'], tw:800, tl:'-0.035em', lh:1.04 },
  hl:'cor',
  capas:[['notif', 'Notificação', 'fundo'], ['video', 'Player', 'fundo'], ['tela', 'Celular', 'separada'], ['perfil', 'Perfil', 'separada'], ['album', 'Álbum', 'separada'], ['split', 'Ajustes', 'lado'], ['busca', 'Busca', 'tipo']],
  miolos:['card', 'chat', 'dado', 'passo', 'lei', 'toggle', 'foto'],
  escolhe:it => it.lei ? 'lei' : (it.dado || /\d/.test(it.d || '')) && /\d+\s?(%|dias?|anos?|meses|horas?)/i.test((it.dado || '') + ' ' + (it.d || '')) ? 'dado' : null,
  render:{
    capa:(v, x) => (capas[v] || capas.notif)(x),
    miolo:(t, it, x) => { const z = Z(x); let k = t;
      if (k === 'dado' && !num(it, x)) k = 'passo'; if (k === 'lei' && !it.lei) k = 'card';
      return `<div class="au-dgapp-m au-dgapp-m-${k}">${(miolos[k] || miolos.card)(it, x, z)}</div>` },
    fim:x => { const z = Z(x), f = x.d.fim || {}; return `<div class="au-dgapp-fbg au-deco"></div>
      ${x.story ? '' : `<div class="au-dgapp-fhd" style="top:48px">${app(x, 'w')}<b>${x.nome}</b></div>`}
      ${x.story ? `<div class="au-dgapp-fgr"><div class="au-dgapp-ftel">${x.foto('f1', 'au-dgapp-fgf')}<span class="au-selo">${x.IC.check}</span></div><div class="q"><b>${x.nome}</b>${x.marcaP()}<em>${x.area}</em></div></div>` : ''}
      <div class="au-dgapp-sheet" style="bottom:${z.B}px;${x.story ? 'border-radius:30px;left:16px;right:16px' : ''}">
        <i class="alca au-deco"></i>
        <div class="au-box au-dgapp-fbox" style="height:${x.story ? 200 : 170}px">${x.T('fim.titulo', f.titulo || 'Salve para quando precisar', 'au-dgapp-ft')}${f.sub ? x.B('fim.sub', f.sub, 'au-dgapp-fs') : ''}</div>
        <div class="au-dgapp-acts"><span><i>${x.IC.salva}</i>Salvar</span><span><i>${x.IC.envia}</i>Enviar</span><span><i>${x.IC.fala}</i>Comentar</span></div>
        <div class="au-dgapp-who">${x.foto('f1', 'au-dgapp-wav')}<div><b>${x.nome}</b>${x.marcaP()}</div><span class="seg">Seguir</span></div>
      </div>` }
  }
});
})();

/* ───────────── 2. GRADE · suíço brutalista ───────────── */
(() => {
const Z = x => ({ H:x.story ? 960 : 675, T:x.story ? 120 : 0, B:x.story ? 200 : 0 });
const C = n => 32 + n * (476 / 6);                          // borda esquerda da coluna n (0–6) numa grade de 6 colunas
const grade = (cls = '') => `<div class="au-dgsuico-grade au-deco ${cls}">${'<i></i>'.repeat(6)}</div>`;
const meta = (x, top, cls = '') => `<div class="au-dgsuico-meta ${cls}" style="top:${top}px"><span>${x.AREA}</span><span>${x.marcaP()}</span><span class="r">${x.pad(x.i)}/${x.pad(x.n)}</span></div>`;
const num = (it, x) => it.dado || x.num(it.d);
const FS = ['f1', 'f2', 'f3'];

const capas = {
  poster:x => { const z = Z(x); return `${grade()}${meta(x, z.T + 28)}
    <div class="au-dgsuico-qd au-deco" style="left:${C(5)}px;top:${z.T + (x.story ? 90 : 76)}px"></div>
    <div class="au-box au-dgsuico-pbx" style="top:${z.T + (x.story ? 200 : 150)}px;bottom:${z.B + (x.story ? 190 : 150)}px">${x.titulo()}</div>
    <div class="au-dgsuico-hr au-deco" style="bottom:${z.B + (x.story ? 166 : 128)}px"></div>
    <div class="au-box au-dgsuico-psb" style="left:${C(2)}px;bottom:${z.B + 44}px;height:${x.story ? 112 : 76}px">${x.tag()}${x.sub()}</div>` },
  negativo:x => { const z = Z(x); return `${x.foto('f1', 'au-dgsuico-bg')}<div class="au-dgsuico-veu au-deco"></div>${grade('cl')}${meta(x, z.T + 28, 'cl')}
    <div class="au-dgsuico-bar au-deco" style="top:${z.T + 64}px;left:${C(0)}px;width:${C(2) - C(0)}px"></div>
    <div class="au-box au-dgsuico-nbx" style="top:${z.T + (x.story ? 300 : 250)}px;bottom:${z.B + 40}px">${x.titulo()}${x.sub()}</div>` },
  bloco:x => { const z = Z(x); return `${x.foto('f1', 'au-dgsuico-bg')}${grade('cl')}
    <div class="au-dgsuico-blk" style="width:${C(5)}px;top:${z.T + (x.story ? 330 : 270)}px;bottom:${x.story ? z.B : 0}px">
      <div class="au-box au-dgsuico-bbx">${x.tag()}${x.titulo()}</div></div>
    <div class="au-dgsuico-vm" style="top:${z.T + 28}px">${x.marcaP()}</div>` },
  coluna:x => { const z = Z(x); return `${x.foto('f1', 'au-dgsuico-cf')}${grade()}${meta(x, z.T + 28, 'meio')}
    <div class="au-box au-dgsuico-cbx" style="right:${540 - C(4) + 18}px;top:${z.T + (x.story ? 110 : 90)}px;bottom:${z.B + 40}px">${x.titulo()}<div class="au-dgsuico-qd p au-deco"></div>${x.sub()}</div>` },
  faixa:x => { const z = Z(x), fy = x.story ? 500 : 372; return `${grade()}${meta(x, z.T + 28)}
    <div class="au-box au-dgsuico-fbx" style="top:${z.T + 66}px;bottom:${z.H - z.T - fy + 18}px">${x.titulo()}</div>
    ${x.foto('f1', 'au-dgsuico-ff').replace('class="au-foto', `style="top:${z.T + fy}px;height:${x.story ? 210 : 172}px" class="au-foto`)}
    <div class="au-dgsuico-qd au-deco" style="left:${C(5)}px;top:${z.T + fy - 40}px"></div>
    <div class="au-box au-dgsuico-fsb" style="left:${C(2)}px;top:${z.T + fy + (x.story ? 226 : 188)}px;bottom:${z.B + 30}px">${x.sub()}</div>
    <div class="au-dgsuico-ftg" style="top:${z.T + fy + (x.story ? 226 : 188)}px">${x.tag()}</div>` },
  tripla:x => { const z = Z(x), h = x.story ? 300 : 236; return `${grade()}${meta(x, z.T + 28)}
    <div class="au-dgsuico-tri" style="top:${z.T + 62}px;height:${h}px">${FS.map((f, j) => x.foto(f, 'au-dgsuico-tf t' + j, ['retrato', 'mesa', 'livros'][j])).join('')}</div>
    <div class="au-box au-dgsuico-tbx" style="top:${z.T + 62 + h + 22}px;bottom:${z.B + 36}px">${x.titulo()}${x.sub()}</div>` },
  quadro:x => { const z = Z(x), q = C(6) - C(3); return `${grade()}
    ${x.foto('f1', 'au-dgsuico-qf').replace('class="au-foto', `style="left:${C(3)}px;top:${z.T + 32}px;width:${q}px;height:${q + (x.story ? 80 : 0)}px" class="au-foto`)}
    <div class="au-dgsuico-qm" style="top:${z.T + 32}px;width:${C(3) - C(0) - 14}px;height:${q + (x.story ? 80 : 0)}px"><span class="au-dgsuico-qd s au-deco"></span><div>${x.tag()}<span class="l">${x.nome}</span>${x.marcaP()}</div></div>
    <div class="au-box au-dgsuico-qbx" style="top:${z.T + 32 + q + (x.story ? 80 : 0) + 24}px;bottom:${z.B + 36}px">${x.titulo()}${x.sub()}</div>` }
};

const miolos = {
  regra:(it, x, z) => `${grade()}${meta(x, z.T + 28)}
    <div class="au-box au-dgsuico-rbx" style="top:${z.T + 74}px;bottom:${z.B + (x.story ? 330 : 250)}px">${x.T(it.p + '.t', it.t, 'au-dgsuico-mt')}</div>
    <div class="au-dgsuico-hr au-deco" style="bottom:${z.B + (x.story ? 310 : 232)}px"></div>
    <div class="au-dgsuico-qd s au-deco" style="left:${C(0)}px;bottom:${z.B + (x.story ? 270 : 194)}px"></div>
    <div class="au-box au-dgsuico-rd" style="left:${C(2)}px;bottom:${z.B + 40}px;height:${x.story ? 250 : 176}px">${x.B(it.p + '.d', it.d, 'au-dgsuico-md')}</div>`,
  dado:(it, x, z) => `${grade('cl')}${meta(x, z.T + 28, 'cl')}
    <div class="au-box au-dgsuico-dbx" style="top:${z.T + 70}px;bottom:${z.B + (x.story ? 330 : 260)}px">${x.E(it.p + '.dado', num(it, x), 'au-fit au-dgsuico-big')}</div>
    <div class="au-box au-dgsuico-dtx" style="bottom:${z.B + 40}px;height:${x.story ? 270 : 204}px">${x.T(it.p + '.t', it.t, 'au-dgsuico-dt')}${x.B(it.p + '.d', it.d, 'au-dgsuico-md')}</div>`,
  lei:(it, x, z) => `${grade('cl')}${meta(x, z.T + 28, 'cl')}
    <div class="au-dgsuico-lv au-deco" style="top:${z.T + 74}px;bottom:${z.B + 40}px"></div>
    <div class="au-box au-dgsuico-lbx" style="top:${z.T + 74}px;bottom:${z.B + 40}px"><span class="k">Base legal</span>${x.E(it.p + '.lei', it.lei || x.area, 'au-fit au-dgsuico-lei')}
      <div class="sp"></div>${x.T(it.p + '.t', it.t, 'au-dgsuico-lt')}${x.B(it.p + '.d', it.d, 'au-dgsuico-md')}</div>`,
  tabela:(it, x, z) => `${grade()}${meta(x, z.T + 28)}
    <div class="au-dgsuico-th" style="top:${z.T + 74}px"><span>Ponto</span><span style="left:${C(2) - 32}px">O que diz a regra</span></div>
    <div class="au-box au-dgsuico-tab" style="top:${z.T + 110}px;bottom:${z.B + 96}px">
      <div class="c1">${x.T(it.p + '.t', it.t, 'au-dgsuico-tt')}</div><div class="c2" style="padding-left:${C(2) - C(0)}px">${x.B(it.p + '.d', it.d, 'au-dgsuico-md')}</div></div>
    <div class="au-dgsuico-tf2" style="bottom:${z.B + 40}px"><span>${x.AREA}</span><span>Item ${it.n} de ${it.tot}</span></div>`,
  foto:(it, x, z) => `${x.foto(FS[it.n % 3], 'au-dgsuico-mf', it.n % 2 ? 'mesa' : 'retrato').replace('class="au-foto', `style="top:0;height:${x.story ? 470 : 318}px" class="au-foto`)}${grade('meia')}
    <div class="au-dgsuico-qd au-deco" style="left:${C(0)}px;top:${x.story ? 470 - 14 : 318 - 14}px;height:14px"></div>
    <div class="au-box au-dgsuico-fbx2" style="top:${x.story ? 500 : 348}px;bottom:${z.B + 40}px">${x.T(it.p + '.t', it.t, 'au-dgsuico-ft')}${x.B(it.p + '.d', it.d, 'au-dgsuico-md')}</div>`,
  pergunta:(it, x, z) => { const m = x.story ? 470 : 330; return `<div class="au-dgsuico-ph" style="height:${m}px"></div>${grade('cl')}${meta(x, z.T + 28, 'cl')}
    <div class="au-box au-dgsuico-pq" style="top:${z.T + 70}px;height:${m - z.T - 100}px">${x.T(it.p + '.t', it.t, 'au-dgsuico-pt')}</div>
    <div class="au-box au-dgsuico-pa" style="left:${C(1)}px;top:${m + 30}px;bottom:${z.B + 40}px">${x.B(it.p + '.d', it.d, 'au-dgsuico-pd')}</div>` },
  indice:(it, x, z) => { const its = (x.d.itens || []).slice(0, 7); return `${grade()}${meta(x, z.T + 28)}
    <div class="au-box au-dgsuico-ix" style="top:${z.T + 74}px;bottom:${z.B + 40}px">
      ${its.map((o, j) => j + 1 === it.n ? `<div class="row on"><span class="k">${x.pad(j + 1)}</span><div class="q">${x.T(it.p + '.t', it.t, 'au-dgsuico-it')}${x.B(it.p + '.d', it.d, 'au-dgsuico-id')}</div></div>`
        : `<div class="row au-deco"><span class="k">${x.pad(j + 1)}</span><div class="q"><span class="o">${x.esc(x.limpa(o.t))}</span></div></div>`).join('')}</div>` }
};

window.AUTORAIS_REG.push({
  id:'dgsuico', nome:'Grade', desc:'Tipografia suíça sem enfeite: grade de seis colunas à mostra, preto, papel e um vermelho só. Fotos em preto e branco.',
  ideal:['Constitucional', 'Penal', 'Empresarial', 'Tributário'],
  c:{ bg:'#EFEDE8', sf:'#FFFFFF', ink:'#0B0B0B', mu:'#55534F', ac:'#E3311D', ac2:'#0B0B0B', on:'#FFFFFF' },
  p:{ p1:'#BDBAB3', p2:'#3A3936', p3:'#E6E3DD' },
  f:{ t:"'Archivo', sans-serif", b:"'Archivo Narrow', sans-serif", fam:['Archivo:wght@500;700;800;900', 'Archivo Narrow:wght@400;500;600;700'], tw:900, tl:'-0.045em', lh:.93 },
  hl:'cor',
  capas:[['poster', 'Cartaz', 'tipo'], ['negativo', 'Negativo', 'fundo'], ['bloco', 'Bloco vermelho', 'fundo'], ['coluna', 'Coluna', 'lado'], ['faixa', 'Faixa', 'separada'], ['tripla', 'Tríptico', 'separada'], ['quadro', 'Quadro', 'separada']],
  miolos:['regra', 'indice', 'dado', 'pergunta', 'lei', 'tabela', 'foto'],
  escolhe:it => it.lei ? 'lei' : /\d+\s?(%|dias?|anos?|meses|horas?)/i.test((it.dado || '') + ' ' + (it.d || '')) ? 'dado' : null,
  render:{
    capa:(v, x) => (capas[v] || capas.poster)(x),
    miolo:(t, it, x) => { const z = Z(x); let k = t;
      if (k === 'dado' && !num(it, x)) k = 'pergunta'; if (k === 'lei' && !it.lei) k = 'tabela';
      return `<div class="au-dgsuico-m au-dgsuico-m-${k}">${(miolos[k] || miolos.regra)(it, x, z)}</div>` },
    fim:x => { const z = Z(x), f = x.d.fim || {}, h = x.story ? 150 : 118; return `${grade()}${meta(x, z.T + 28)}
      <div class="au-box au-dgsuico-fim" style="top:${z.T + 74}px;bottom:${z.B + 44 + h + 26}px">${x.T('fim.titulo', f.titulo || 'Salve para quando precisar', 'au-dgsuico-fmt')}${f.sub ? x.B('fim.sub', f.sub, 'au-dgsuico-fms') : ''}</div>
      <div class="au-dgsuico-acs" style="bottom:${z.B + 44}px;height:${h}px"><span class="a">${x.IC.salva}<b>Salve.</b></span><span>${x.IC.envia}<b>Envie.</b></span><span>${x.IC.fala}<b>Comente.</b></span></div>` }
  }
});
})();

/* ───────────── 3. PLANTÃO · noturno com um brilho só ───────────── */
(() => {
const Z = x => ({ H:x.story ? 960 : 675, T:x.story ? 120 : 0, B:x.story ? 200 : 0 });
const num = (it, x) => it.dado || x.num(it.d);
const FS = ['f1', 'f2', 'f3'];
const hora = (x, k = 0) => `23:${String(41 + (x.i * 3 + k) % 18).padStart(2, '0')}`;
const topo = (x, top, cls = '') => `<div class="au-dgneon-topo ${cls}" style="top:${top}px"><i class="au-deco"></i><span>Plantão · ${hora(x)}</span>${x.marcaP()}</div>`;
const pct = t => { const m = String(t).match(/(\d+[.,]?\d*)\s?%/); return m ? Math.min(100, parseFloat(m[1].replace(',', '.'))) : 72 };

const capas = {
  retrato:x => { const z = Z(x); return `${x.foto('f1', 'au-dgneon-bg')}<div class="au-dgneon-veu au-deco"></div>${topo(x, z.T + 30)}
    <div class="au-dgneon-fio au-deco" style="top:${z.T + (x.story ? 330 : 270)}px;bottom:${z.B + 40}px"></div>
    <div class="au-box au-dgneon-rbx" style="top:${z.T + (x.story ? 330 : 270)}px;bottom:${z.B + 40}px">${x.tag()}${x.titulo()}${x.sub()}</div>` },
  horizonte:x => { const z = Z(x), hy = x.story ? 470 : 390; return `${x.foto('f1', 'au-dgneon-hf').replace('class="au-foto', `style="height:${hy}px" class="au-foto`)}<div class="au-dgneon-hveu au-deco" style="height:${hy}px"></div>
    ${topo(x, z.T + 30)}<div class="au-dgneon-hz au-deco" style="top:${hy - 1}px"></div>
    <div class="au-box au-dgneon-hbx" style="top:${hy + 22}px;bottom:${z.B + 38}px">${x.titulo()}${x.sub()}</div>` },
  janela:x => { const z = Z(x), h = x.story ? 340 : 280; return `${topo(x, z.T + 30)}
    <div class="au-dgneon-jan" style="top:${z.T + 70}px;height:${h}px">${x.foto('f1', 'au-dgneon-jf')}<span class="au-selo">${x.tag()}</span></div>
    <div class="au-box au-dgneon-jbx" style="top:${z.T + 70 + h + 26}px;bottom:${z.B + 36}px">${x.titulo()}${x.sub()}</div>` },
  orbita:x => { const z = Z(x), d = x.story ? 300 : 236; return `${topo(x, z.T + 30)}
    <div class="au-dgneon-orb" style="top:${z.T + (x.story ? 80 : 62)}px;width:${d}px;height:${d}px">${x.foto('f1', 'au-dgneon-of')}
      <svg class="au-dgneon-arc au-deco" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="var(--ac2)" stroke-width=".6"/><circle cx="50" cy="50" r="48" fill="none" stroke="var(--ac)" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="90 212" transform="rotate(-70 50 50)"/><circle cx="${50 + 48 * Math.cos(38 * Math.PI / 180)}" cy="${50 + 48 * Math.sin(38 * Math.PI / 180)}" r="2.2" fill="var(--ac)"/></svg></div>
    <div class="au-dgneon-otg" style="top:${z.T + (x.story ? 110 : 92)}px">${x.tag()}<span class="l">${x.nome}</span></div>
    <div class="au-box au-dgneon-obx" style="top:${z.T + (x.story ? 80 : 62) + d + 24}px;bottom:${z.B + 36}px">${x.titulo()}${x.sub()}</div>` },
  arco:x => { const z = Z(x); return `<div class="au-dgneon-arcf" style="top:${z.T + (x.story ? 40 : 36)}px;bottom:${z.B + (x.story ? 40 : 36)}px">${x.foto('f1', 'au-dgneon-af')}</div>
    <div class="au-dgneon-vt" style="top:${z.T + (x.story ? 40 : 36)}px"><i class="au-deco"></i>${hora(x)}</div>
    <div class="au-box au-dgneon-abx" style="top:${z.T + (x.story ? 110 : 90)}px;bottom:${z.B + (x.story ? 40 : 36)}px">${x.tag()}${x.titulo()}${x.sub()}${x.marcaP('au-dgneon-am')}</div>` },
  lado:x => { const z = Z(x); return `${x.foto('f1', 'au-dgneon-lf')}<div class="au-dgneon-lveu au-deco"></div>${topo(x, z.T + 30, 'dir')}
    <div class="au-box au-dgneon-lbx" style="top:${z.T + 80}px;bottom:${z.B + 40}px">${x.tag()}${x.titulo()}${x.sub()}${x.marcaP('au-dgneon-am')}</div>` },
  reflexo:x => { const z = Z(x); return `${x.foto('f1', 'au-dgneon-xf')}<div class="au-dgneon-xl au-deco"></div>
    <div class="au-dgneon-xh" style="top:${z.T + 34}px"><b>${hora(x)}</b><span>${x.AREA}</span></div>
    <div class="au-box au-dgneon-xbx" style="top:${z.T + (x.story ? 150 : 130)}px;bottom:${z.B + 40}px">${x.titulo()}${x.sub()}${x.marcaP('au-dgneon-am')}</div>` },
  letreiro:x => { const z = Z(x); return `<div class="au-dgneon-pts au-deco"></div><div class="au-dgneon-halo au-deco"></div>${topo(x, z.T + 30)}
    <div class="au-box au-dgneon-tbx" style="top:${z.T + 90}px;bottom:${z.B + (x.story ? 150 : 120)}px">${x.titulo()}</div>
    <div class="au-dgneon-tsb" style="bottom:${z.B + 40}px">${x.tag()}${x.sub()}</div>` }
};

const miolos = {
  nota:(it, x, z) => `${topo(x, z.T + 30)}<div class="au-box au-dgneon-nb" style="top:${z.T + 84}px;bottom:${z.B + 40}px">
      <div class="au-dgneon-card"><div class="nh au-deco"><span>Nota ${it.n}</span><span>${hora(x, 1)}</span></div>${x.T(it.p + '.t', it.t, 'au-dgneon-mt')}${x.B(it.p + '.d', it.d, 'au-dgneon-md')}<div class="ft au-deco"><span>${x.area}</span>${x.pag()}</div></div></div>`,
  medidor:(it, x, z) => { const v = num(it, x), p = pct(v), L = Math.PI * 80; return `${topo(x, z.T + 30)}
    <div class="au-dgneon-gg au-deco" style="top:${z.T + (x.story ? 110 : 76)}px"><svg viewBox="0 0 200 110"><path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="var(--ac2)" stroke-width="10" stroke-linecap="round"/><path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="var(--ac)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${L * p / 100} ${L}" class="g"/></svg></div>
    <div class="au-box au-dgneon-gv" style="top:${z.T + (x.story ? 222 : 168)}px;height:${x.story ? 104 : 100}px">${x.E(it.p + '.dado', v, 'au-fit au-dgneon-big')}</div>
    <div class="au-box au-dgneon-gt" style="top:${z.T + (x.story ? 380 : 304)}px;bottom:${z.B + 40}px">${x.T(it.p + '.t', it.t, 'au-dgneon-mt')}${x.B(it.p + '.d', it.d, 'au-dgneon-md')}</div>` },
  citacao:(it, x, z) => `${topo(x, z.T + 30)}<div class="au-dgneon-cb au-deco" style="top:${z.T + 90}px;bottom:${z.B + 40}px"></div>
    <div class="au-box au-dgneon-cx" style="top:${z.T + 90}px;bottom:${z.B + 40}px"><span class="aspa au-deco">“</span>${x.E(it.p + '.lei', it.lei || x.area, 'au-dgneon-lei')}
      ${x.T(it.p + '.t', it.t, 'au-dgneon-ct')}${x.B(it.p + '.d', it.d, 'au-dgneon-md')}</div>`,
  mensagem:(it, x, z) => `<div class="au-dgneon-mh" style="top:${z.T + 28}px">${x.foto('f1', 'au-dgneon-mav')}<div><b>${x.nome}</b><span>digitando…</span></div>${x.pag()}</div>
    <div class="au-box au-dgneon-mb" style="top:${z.T + 110}px;bottom:${z.B + 40}px"><span class="dia au-deco">Hoje · ${hora(x, 2)}</span>
      <div class="bal eu">${x.T(it.p + '.t', it.t, 'au-dgneon-bt')}<span class="h au-deco">${hora(x, 2)}</span></div>
      <div class="bal">${x.B(it.p + '.d', it.d, 'au-dgneon-bd')}<span class="h au-deco">${hora(x, 3)} ${x.IC.check}</span></div></div>`,
  linha:(it, x, z) => `${topo(x, z.T + 30)}<div class="au-dgneon-tl au-deco" style="top:${z.T + 90}px;bottom:${z.B + 40}px">${Array.from({ length:it.tot }, (_, j) => `<i class="${j + 1 < it.n ? 'ok' : j + 1 === it.n ? 'on' : ''}"></i>`).join('')}</div>
    <div class="au-box au-dgneon-tb" style="top:${z.T + 90}px;bottom:${z.B + 40}px"><span class="k">Etapa ${it.n} de ${it.tot}</span>${x.T(it.p + '.t', it.t, 'au-dgneon-mt')}${x.B(it.p + '.d', it.d, 'au-dgneon-md')}</div>`,
  foto:(it, x, z) => { const h = x.story ? 330 : 262; return `${topo(x, z.T + 30)}<div class="au-dgneon-pf" style="top:${z.T + 74}px;height:${h}px">${x.foto(FS[it.n % 3], 'au-dgneon-pff', it.n % 2 ? 'mesa' : 'retrato')}</div>
    <div class="au-box au-dgneon-pb" style="top:${z.T + 74 + h + 26}px;bottom:${z.B + 40}px">${x.T(it.p + '.t', it.t, 'au-dgneon-mt')}${x.B(it.p + '.d', it.d, 'au-dgneon-md')}</div>` },
  lista:(it, x, z) => { const its = (x.d.itens || []).slice(0, 6); return `${topo(x, z.T + 30)}<div class="au-box au-dgneon-lx" style="top:${z.T + 84}px;bottom:${z.B + 40}px">
      ${its.map((o, j) => j + 1 === it.n ? `<div class="r on"><i>${x.IC.check}</i><div>${x.T(it.p + '.t', it.t, 'au-dgneon-lt')}${x.B(it.p + '.d', it.d, 'au-dgneon-md')}</div></div>`
        : `<div class="r au-deco ${j + 1 < it.n ? 'ok' : ''}"><i>${j + 1 < it.n ? x.IC.check : ''}</i><span>${x.esc(x.limpa(o.t))}</span></div>`).join('')}</div>` }
};

window.AUTORAIS_REG.push({
  id:'dgneon', nome:'Plantão', desc:'Escritório depois das 23h: fundo azul-noite, um único brilho âmbar, fotos com luz baixa e horário do plantão.',
  ideal:['Penal', 'Família', 'Trabalhista', 'Direito Digital'],
  c:{ bg:'#0A0D13', sf:'#131925', ink:'#ECEFF4', mu:'#8E97AA', ac:'#FFB547', ac2:'#262E40', on:'#0A0D13' },
  p:{ p1:'#171D2B', p2:'#34405A', p3:'#4A3C25' },
  f:{ t:"'Sora', sans-serif", b:"'DM Sans', sans-serif", fam:['Sora:wght@300;400;600;700', 'DM Sans:wght@400;500;700'], tw:600, tl:'-0.035em', lh:1.06 },
  hl:'cor',
  capas:[['retrato', 'Retrato noturno', 'fundo'], ['horizonte', 'Horizonte', 'fundo'], ['janela', 'Janela', 'separada'], ['orbita', 'Órbita', 'separada'], ['arco', 'Arco', 'separada'], ['lado', 'Penumbra', 'lado'], ['reflexo', 'Reflexo', 'lado'], ['letreiro', 'Letreiro', 'tipo']],
  miolos:['nota', 'mensagem', 'medidor', 'linha', 'citacao', 'foto', 'lista'],
  escolhe:it => it.lei ? 'citacao' : /\d+\s?(%|dias?|anos?|meses|horas?)/i.test((it.dado || '') + ' ' + (it.d || '')) ? 'medidor' : null,
  render:{
    capa:(v, x) => (capas[v] || capas.retrato)(x),
    miolo:(t, it, x) => { const z = Z(x); let k = t;
      if (k === 'medidor' && !num(it, x)) k = 'linha'; if (k === 'citacao' && !it.lei) k = 'nota';
      return `<div class="au-dgneon-m au-dgneon-m-${k}">${(miolos[k] || miolos.nota)(it, x, z)}</div>` },
    fim:x => { const z = Z(x), f = x.d.fim || {}; return `<div class="au-dgneon-halo b au-deco"></div>${topo(x, z.T + 30)}
      <div class="au-box au-dgneon-fb" style="top:${z.T + 90}px;bottom:${z.B + (x.story ? 250 : 210)}px">${x.T('fim.titulo', f.titulo || 'Salve para quando precisar', 'au-dgneon-ft')}${f.sub ? x.B('fim.sub', f.sub, 'au-dgneon-fs') : ''}</div>
      <div class="au-dgneon-acs" style="bottom:${z.B + (x.story ? 120 : 104)}px"><span class="a"><i>${x.IC.salva}</i>Salvar</span><span><i>${x.IC.envia}</i>Enviar</span><span><i>${x.IC.fala}</i>Comentar</span></div>
      <div class="au-dgneon-ass" style="bottom:${z.B + 36}px">${x.foto('f1', 'au-dgneon-aav')}<div><b>${x.nome}</b>${x.marcaP()}</div></div>` }
  }
});
})();

/* ───────────── 4. JURIMETRIA · infográfico ───────────── */
(() => {
const Z = x => ({ H:x.story ? 960 : 675, T:x.story ? 120 : 0, B:x.story ? 200 : 0 });
const num = (it, x) => it.dado || x.num(it.d);
const pct = t => { const m = String(t).match(/(\d+[.,]?\d*)\s?%/); return m ? Math.min(100, parseFloat(m[1].replace(',', '.'))) : null };
const FS = ['f1', 'f2', 'f3'];
const CORES = ['var(--ac)', 'var(--ac2)', 'var(--x3)', 'var(--ink)', 'var(--mu)', 'var(--ac)', 'var(--ac2)'];
const cab = (x, top, cls = '') => `<div class="au-dgdados-cab ${cls}" style="top:${top}px"><span class="k">${x.AREA}</span><span>${x.marcaP()}</span><span class="r">Fig. ${x.i}</span></div>`;
const fonte = (x, bottom, txt, cls = '') => `<div class="au-dgdados-fonte ${cls}" style="bottom:${bottom}px"><span>${txt}</span>${x.pag()}</div>`;
const BAR = [.42, .58, .5, .74, .63, .88, .7];

const capas = {
  barras:x => { const z = Z(x), h = x.story ? 240 : 230; return `${cab(x, z.T + 30)}
    <div class="au-box au-dgdados-bbx" style="top:${z.T + 68}px;bottom:${z.B + h + 106}px">${x.tag()}${x.titulo()}</div>
    <div class="au-dgdados-graf au-deco" style="bottom:${z.B + 86}px;height:${h}px">${BAR.map((v, j) => `<i class="${j === 5 ? 'on' : ''}" style="height:${v * 100}%"></i>`).join('')}<em style="bottom:${BAR[5] * 100}%">${x.esc(x.limpa(x.d.tag || x.d.area || ''))}</em></div>
    <div class="au-box au-dgdados-sbx" style="bottom:${z.B + 28}px">${x.sub()}</div>` },
  colunas:x => { const z = Z(x), h = x.story ? 320 : 330, L = [[0, 86, .55], [96, 86, .78], [192, 92, 1], [294, 86, .7], [390, 86, .46]]; return `${cab(x, z.T + 30)}
    <div class="au-box au-dgdados-cbx" style="top:${z.T + 68}px;bottom:${z.B + h + 40}px">${x.tag()}${x.titulo()}</div>
    <div class="au-dgdados-cols" style="bottom:${z.B + 40}px;height:${h}px">${L.map(([l, w, v], j) => `<div class="c ${j === 2 ? 'on' : ''}" style="left:${l}px;width:${w}px;height:${v * 100}%">${x.foto('f1', 'au-dgdados-cf').replace('class="au-foto', `style="left:${-l}px;height:${h}px" class="au-foto`)}</div>`).join('')}</div>` },
  pizza:x => { const z = Z(x), d = x.story ? 290 : 230, segs = [[0, 118, 'ac'], [124, 222, 'ac2'], [228, 354, 'x3']];
    const arc = (a0, a1) => { const r = 46, p = a => [50 + r * Math.cos((a - 90) * Math.PI / 180), 50 + r * Math.sin((a - 90) * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}` };
    return `${cab(x, z.T + 30)}<div class="au-dgdados-pz" style="top:${z.T + 66}px;width:${d}px;height:${d}px">${x.foto('f1', 'au-dgdados-pzf')}
      <svg class="au-deco" viewBox="0 0 100 100">${segs.map(([a, b, c]) => `<path d="${arc(a, b)}" fill="none" stroke="var(--${c})" stroke-width="7"/>`).join('')}</svg></div>
    <div class="au-dgdados-pzl" style="top:${z.T + 80}px">${segs.map(([, , c], j) => `<span><i style="background:var(--${c})"></i>${['Lei', 'Prazo', 'Prova'][j]}</span>`).join('')}<b>${x.nome}</b></div>
    <div class="au-box au-dgdados-pbx" style="top:${z.T + 66 + d + 24}px;bottom:${z.B + 36}px">${x.tag()}${x.titulo()}${x.sub()}</div>` },
  painel:x => { const z = Z(x); return `${x.foto('f1', 'au-dgdados-lf')}
    <div class="au-dgdados-lc" style="top:${z.T + 30}px"><span class="k">Painel</span>${x.tag()}</div>
    <div class="au-box au-dgdados-lbx" style="top:${z.T + 84}px;bottom:${z.B + 160}px">${x.titulo()}</div>
    <div class="au-dgdados-hb au-deco" style="bottom:${z.B + 96}px">${[.9, .64, .4].map((v, j) => `<i style="width:${v * 100}%;background:${CORES[j]}"></i>`).join('')}</div>
    <div class="au-box au-dgdados-lsb" style="bottom:${z.B + 32}px;height:54px">${x.sub()}</div>` },
  pontos:x => { const z = Z(x); return `${x.foto('f1', 'au-dgdados-bg')}<div class="au-dgdados-ht au-deco"></div><div class="au-dgdados-veu au-deco"></div>${cab(x, z.T + 30, 'cl')}
    <div class="au-dgdados-pin au-deco" style="top:${z.T + (x.story ? 250 : 190)}px"><i></i><b></b><span>${x.esc(x.limpa(x.d.tag || x.d.area || ''))}</span></div>
    <div class="au-box au-dgdados-obx" style="top:${z.T + (x.story ? 330 : 270)}px;bottom:${z.B + 36}px">${x.titulo()}${x.sub()}</div>` },
  linha:x => { const z = Z(x), pts = [[0, 70], [16, 62], [30, 66], [46, 44], [60, 50], [76, 26], [100, 14]]; return `${x.foto('f1', 'au-dgdados-bg')}<div class="au-dgdados-veu l au-deco"></div>${cab(x, z.T + 30, 'cl')}
    <svg class="au-dgdados-ln au-deco" style="top:${z.T + (x.story ? 250 : 180)}px;height:${x.story ? 150 : 110}px" viewBox="0 0 100 80" preserveAspectRatio="none"><path d="M${pts.map(p => p.join(' ')).join(' L')}" fill="none" stroke="#fff" stroke-width="1.4" vector-effect="non-scaling-stroke" style="stroke-width:3px"/>${[20, 40, 60].map(y => `<path d="M0 ${y}H100" stroke="#ffffff40" stroke-dasharray="1 1.5" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
    <i class="au-dgdados-lp au-deco" style="top:${z.T + (x.story ? 250 : 180) + (x.story ? 150 : 110) * 14 / 80}px"></i>
    <div class="au-box au-dgdados-nbx" style="top:${z.T + (x.story ? 420 : 310)}px;bottom:${z.B + 36}px">${x.tag()}${x.titulo()}${x.sub()}</div>` },
  ficha:x => { const z = Z(x); return `${x.foto('f1', 'au-dgdados-ff')}
    <div class="au-dgdados-fch" style="top:${z.T + 34}px"><div><span>Área</span><b>${x.area}</b></div><div><span>Autoria</span><b>${x.nome}</b></div><div><span>Perfil</span>${x.marcaP()}</div></div>
    <div class="au-box au-dgdados-fbx" style="top:${z.T + (x.story ? 260 : 210)}px;bottom:${z.B + 36}px">${x.titulo()}${x.sub()}</div>` }
};

const miolos = {
  kpi:(it, x, z) => { const v = num(it, x), p = pct(v) ?? Math.round(it.n / it.tot * 100); return `${cab(x, z.T + 30)}
    <div class="au-box au-dgdados-kb" style="top:${z.T + 70}px;height:${x.story ? 200 : 170}px">${x.E(it.p + '.dado', v, 'au-fit au-dgdados-big')}</div>
    <div class="au-dgdados-kbar au-deco" style="top:${z.T + (x.story ? 290 : 256)}px"><i style="width:${p}%"></i><span style="left:${p}%"></span></div>
    <div class="au-dgdados-kax au-deco" style="top:${z.T + (x.story ? 312 : 278)}px"><span>0</span><span>50</span><span>100</span></div>
    <div class="au-box au-dgdados-kt" style="top:${z.T + (x.story ? 370 : 324)}px;bottom:${z.B + 64}px">${x.T(it.p + '.t', it.t, 'au-dgdados-mt')}${x.B(it.p + '.d', it.d, 'au-dgdados-md')}</div>
    ${fonte(x, z.B + 30, it.lei ? x.esc(it.lei) : 'Dado do ' + x.esc(x.limpa(x.d.area || 'tema')))}` },
  ranking:(it, x, z) => { const its = (x.d.itens || []).slice(0, 6), k = its.length; return `${cab(x, z.T + 30)}
    <div class="au-box au-dgdados-rk" style="top:${z.T + 70}px;bottom:${z.B + 64}px">
      ${its.map((o, j) => { const w = 100 - j * (52 / Math.max(1, k - 1)); return j + 1 === it.n ? `<div class="r on"><div class="b" style="width:${w}%"></div>${x.T(it.p + '.t', it.t, 'au-dgdados-rt')}${x.B(it.p + '.d', it.d, 'au-dgdados-md')}</div>`
        : `<div class="r au-deco"><div class="b" style="width:${w}%"></div><span>${x.esc(x.limpa(o.t))}</span></div>` }).join('')}</div>
    ${fonte(x, z.B + 30, 'Itens deste carrossel')}` },
  fonte:(it, x, z) => `${cab(x, z.T + 30)}<div class="au-box au-dgdados-ft" style="top:${z.T + 70}px;bottom:${z.B + 64}px">
      <div class="h"><span>Base legal</span>${x.E(it.p + '.lei', it.lei || x.area, 'au-dgdados-lei')}</div>
      <div class="c">${x.T(it.p + '.t', it.t, 'au-dgdados-mt')}${x.B(it.p + '.d', it.d, 'au-dgdados-md')}</div></div>${fonte(x, z.B + 30, 'Texto da lei em vigor')}`,
  eixo:(it, x, z) => `${cab(x, z.T + 30)}<div class="au-dgdados-ax au-deco" style="top:${z.T + (x.story ? 120 : 96)}px">${Array.from({ length:it.tot }, (_, j) => `<span class="${j + 1 === it.n ? 'on' : j + 1 < it.n ? 'ok' : ''}" style="left:${it.tot > 1 ? j / (it.tot - 1) * 100 : 50}%"><i></i><b>${j + 1}</b></span>`).join('')}</div>
    <div class="au-box au-dgdados-eb" style="top:${z.T + (x.story ? 220 : 180)}px;bottom:${z.B + 64}px"><span class="k">Etapa ${it.n} de ${it.tot}</span>${x.T(it.p + '.t', it.t, 'au-dgdados-mt')}${x.B(it.p + '.d', it.d, 'au-dgdados-md')}</div>
    ${fonte(x, z.B + 30, 'Ordem recomendada')}`,
  donut:(it, x, z) => { const d = x.story ? 250 : 200, C = 2 * Math.PI * 40; return `${cab(x, z.T + 30)}
    <div class="au-dgdados-dn au-deco" style="top:${z.T + 74}px;width:${d}px;height:${d}px"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#14202B14" stroke-width="14"/><circle cx="50" cy="50" r="40" fill="none" stroke="var(--ac2)" stroke-width="14" stroke-dasharray="${C * it.n / it.tot} ${C}" transform="rotate(-90 50 50)"/></svg><b>${it.n}<small>/${it.tot}</small></b></div>
    <div class="au-dgdados-dl au-deco" style="top:${z.T + 90}px;left:${32 + d + 24}px"><span><i></i>Este ponto</span><span><i class="o"></i>Outros ${it.tot - 1}</span></div>
    <div class="au-box au-dgdados-db" style="top:${z.T + 74 + d + 26}px;bottom:${z.B + 64}px">${x.T(it.p + '.t', it.t, 'au-dgdados-mt')}${x.B(it.p + '.d', it.d, 'au-dgdados-md')}</div>${fonte(x, z.B + 30, 'Parte ' + it.n + ' do tema')}` },
  foto:(it, x, z) => { const h = x.story ? 360 : 290; return `${cab(x, z.T + 30)}<div class="au-dgdados-mf" style="top:${z.T + 66}px;height:${h}px">${x.foto(FS[it.n % 3], 'au-dgdados-mff', it.n % 2 ? 'mesa' : 'retrato')}<span class="pin au-deco"><i></i></span></div>
    <div class="au-box au-dgdados-mb" style="top:${z.T + 66 + h + 22}px;bottom:${z.B + 64}px">${x.T(it.p + '.t', it.t, 'au-dgdados-mt')}${x.B(it.p + '.d', it.d, 'au-dgdados-md')}</div>${fonte(x, z.B + 30, 'Registro')}` }
};

window.AUTORAIS_REG.push({
  id:'dgdados', nome:'Jurimetria', desc:'O Direito em números: gráficos, barras, eixos e legendas como num relatório de dados. Papel claro, tomate, petróleo e mostarda.',
  ideal:['Previdenciário', 'Tributário', 'Trabalhista', 'Consumidor'],
  c:{ bg:'#F6F4EF', sf:'#FFFFFF', ink:'#14202B', mu:'#667080', ac:'#E4572E', ac2:'#1F7A8C', x3:'#F2B134', on:'#FFFFFF' },
  p:{ p1:'#DAD6CD', p2:'#6F7A85', p3:'#F1E1C4' },
  f:{ t:"'Barlow Condensed', sans-serif", b:"'Barlow', sans-serif", fam:['Barlow Condensed:wght@500;600;700;800', 'Barlow:wght@400;500;600;700'], tw:700, tl:'-0.01em', lh:.98 },
  hl:'cor',
  capas:[['barras', 'Gráfico de barras', 'tipo'], ['pontos', 'Retícula', 'fundo'], ['linha', 'Linha de tendência', 'fundo'], ['colunas', 'Colunas com foto', 'separada'], ['pizza', 'Rosca', 'separada'], ['painel', 'Painel', 'lado'], ['ficha', 'Ficha técnica', 'lado']],
  miolos:['kpi', 'ranking', 'eixo', 'fonte', 'donut', 'foto'],
  escolhe:it => it.lei ? 'fonte' : /\d+\s?(%|dias?|anos?|meses|horas?)/i.test((it.dado || '') + ' ' + (it.d || '')) ? 'kpi' : null,
  render:{
    capa:(v, x) => (capas[v] || capas.barras)(x),
    miolo:(t, it, x) => { const z = Z(x); let k = t;
      if (k === 'kpi' && !num(it, x)) k = 'donut'; if (k === 'fonte' && !it.lei) k = 'eixo';
      return `<div class="au-dgdados-m au-dgdados-m-${k}">${(miolos[k] || miolos.eixo)(it, x, z)}</div>` },
    fim:x => { const z = Z(x), f = x.d.fim || {}, its = (x.d.itens || []).slice(0, 6); return `${cab(x, z.T + 30)}
      <div class="au-dgdados-res au-deco" style="top:${z.T + 70}px"><span class="k">Resumo</span><div class="st">${its.map((o, j) => `<i style="background:${CORES[j]};flex:${6 - j}"></i>`).join('')}</div>
        <div class="lg">${its.map((o, j) => `<span><i style="background:${CORES[j]}"></i>${x.esc(x.limpa(o.t))}</span>`).join('')}</div></div>
      <div class="au-box au-dgdados-fb" style="top:${z.T + (x.story ? 330 : 270)}px;bottom:${z.B + 120}px">${x.T('fim.titulo', f.titulo || 'Salve para quando precisar', 'au-dgdados-fmt')}${f.sub ? x.B('fim.sub', f.sub, 'au-dgdados-fms') : ''}</div>
      <div class="au-dgdados-acs" style="bottom:${z.B + 36}px"><span class="a">${x.IC.salva}Salvar</span><span>${x.IC.envia}Enviar</span><span>${x.IC.fala}Comentar</span></div>` }
  }
});
})();

/* ───────────── 5. AUTOS · documento técnico em monoespaçada ───────────── */
(() => {
const Z = x => ({ H:x.story ? 960 : 675, T:x.story ? 120 : 0, B:x.story ? 200 : 0 });
const num = (it, x) => it.dado || x.num(it.d);
const pct = t => { const m = String(t).match(/(\d+[.,]?\d*)\s?%/); return m ? Math.min(100, parseFloat(m[1].replace(',', '.'))) : null };
const FS = ['f1', 'f2', 'f3'];
const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'tema';
const cab = (x, top, cls = '') => `<div class="au-dgmono-cab ${cls}" style="top:${top}px"><span>autos/${slug(x.d.area || x.d.tag)}</span><span class="r">${x.pad(x.i)}/${x.pad(x.n)}</span></div>`;
const pe = (x, bottom, cls = '') => `<div class="au-dgmono-pe ${cls}" style="bottom:${bottom}px">${x.marcaP()}<span>${x.nome}</span></div>`;
const mira = (cls = '') => `<div class="au-dgmono-mira au-deco ${cls}"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i></div>`;

const capas = {
  terminal:x => { const z = Z(x); return `${cab(x, z.T + 30)}<div class="au-dgmono-gut au-deco" style="top:${z.T + 76}px;bottom:${z.B + 80}px">${Array.from({ length:x.story ? 22 : 16 }, (_, j) => `<i>${x.pad(j + 1)}</i>`).join('')}</div>
    <div class="au-dgmono-cmd" style="top:${z.T + 76}px">$ consulta --tema "${x.esc(x.limpa(x.d.tag || x.d.area || ''))}"</div>
    <div class="au-box au-dgmono-tbx" style="top:${z.T + 118}px;bottom:${z.B + 80}px">${x.titulo()}<i class="cur au-deco"></i>${x.sub()}</div>${pe(x, z.B + 36)}` },
  ficha:x => { const z = Z(x); return `${cab(x, z.T + 30)}
    <div class="au-dgmono-fr" style="top:${z.T + 72}px;bottom:${z.B + 70}px">${x.foto('f1', 'au-dgmono-ff')}${mira()}</div>
    <div class="au-dgmono-leg" style="bottom:${z.B + 40}px">fig. 01 · ${x.nome}</div>
    <div class="au-box au-dgmono-fbx" style="top:${z.T + 72}px;bottom:${z.B + 40}px">${x.tag()}${x.titulo()}${x.sub()}</div>` },
  spec:x => { const z = Z(x); return `${x.foto('f1', 'au-dgmono-bg')}${mira('cl g')}
    <div class="au-box au-dgmono-sp" style="top:${z.T + (x.story ? 300 : 200)}px;bottom:${z.B + 24}px"><div class="card"><div class="h"><span>especificação</span><span>${x.AREA}</span></div>${x.titulo()}${x.sub()}</div></div>` },
  frame:x => { const z = Z(x), h = x.story ? 300 : 290; return `${cab(x, z.T + 30)}
    <div class="au-dgmono-dim h au-deco" style="top:${z.T + 74}px"><span>236</span></div>
    <div class="au-dgmono-fm" style="top:${z.T + 96}px;height:${h}px">${x.foto('f1', 'au-dgmono-fmf')}</div>
    <div class="au-dgmono-dim v au-deco" style="top:${z.T + 96}px;height:${h}px"><span>${Math.round(h)}</span></div>
    <div class="au-dgmono-fmn" style="top:${z.T + 96}px;height:${h}px">${x.tag()}<span>escala 1:1<br>cor · 4:5<br>${x.nome}</span></div>
    <div class="au-box au-dgmono-mbx" style="top:${z.T + 96 + h + 28}px;bottom:${z.B + 36}px">${x.titulo()}${x.sub()}</div>` },
  arquivo:x => { const z = Z(x), r = x.story ? 76 : 62; return `${cab(x, z.T + 30)}
    <div class="au-box au-dgmono-abx" style="top:${z.T + 70}px;bottom:${z.B + 36 + r * 3 + 60}px">${x.tag()}${x.titulo()}</div>
    <div class="au-dgmono-ls" style="bottom:${z.B + 36}px"><div class="hd"><span>nome</span><span>tipo</span></div>${FS.map((f, j) => `<div class="r" style="height:${r}px">${x.foto(f, 'au-dgmono-lf', ['retrato', 'mesa', 'livros'][j])}<span>${['retrato', 'escritorio', 'biblioteca'][j]}_0${j + 1}.jpg</span><em>${['imagem', 'imagem', 'imagem'][j]}</em></div>`).join('')}</div>` },
  overlay:x => { const z = Z(x); return `${x.foto('f1', 'au-dgmono-bg')}<div class="au-dgmono-veu au-deco"></div>
    <div class="au-dgmono-rg v au-deco"></div><div class="au-dgmono-rg hz au-deco"></div>${cab(x, z.T + 30, 'cl')}
    <div class="au-box au-dgmono-obx" style="top:${z.T + (x.story ? 330 : 260)}px;bottom:${z.B + 44}px">${x.tag()}${x.titulo()}${x.sub()}</div>` },
  duas:x => { const z = Z(x); return `<div class="au-dgmono-half">${x.foto('f1', 'au-dgmono-hf')}</div>${cab(x, z.T + 30, 'meia')}
    <div class="au-dgmono-sec" style="top:${z.T + 76}px">§ 1<br><span>${x.AREA}</span></div>
    <div class="au-box au-dgmono-dbx" style="top:${z.T + 150}px;bottom:${z.B + 80}px">${x.titulo()}${x.sub()}</div>${pe(x, z.B + 36, 'meia')}` }
};

const miolos = {
  secao:(it, x, z) => `${cab(x, z.T + 30)}<div class="au-dgmono-sn" style="top:${z.T + 76}px">§ ${it.n}.0</div>
    <div class="au-box au-dgmono-sb" style="top:${z.T + 112}px;bottom:${z.B + 80}px">${x.T(it.p + '.t', it.t, 'au-dgmono-mt')}<div class="rule au-deco"></div>${x.B(it.p + '.d', it.d, 'au-dgmono-md')}</div>${pe(x, z.B + 36)}`,
  log:(it, x, z) => `${cab(x, z.T + 30)}<div class="au-box au-dgmono-lg" style="top:${z.T + 76}px;bottom:${z.B + 40}px">
      <div class="l q"><span class="p au-deco">&gt;</span>${x.T(it.p + '.t', it.t, 'au-dgmono-lt')}</div>
      <div class="l a"><span class="p au-deco">&lt;</span>${x.B(it.p + '.d', it.d, 'au-dgmono-md')}</div>
      <div class="l c au-deco"><span class="p">&gt;</span><i class="cur"></i></div></div>`,
  metrica:(it, x, z) => { const v = num(it, x), p = pct(v) ?? Math.round(it.n / it.tot * 100), n = 32, k = Math.round(p / 100 * n); return `${cab(x, z.T + 30)}
    <div class="au-box au-dgmono-kb" style="top:${z.T + 76}px;height:${x.story ? 170 : 140}px">${x.E(it.p + '.dado', v, 'au-fit au-dgmono-big')}</div>
    <div class="au-dgmono-asc au-deco" style="top:${z.T + (x.story ? 266 : 234)}px">${Array.from({ length:n }, (_, j) => `<i class="${j < k ? 'on' : ''}"></i>`).join('')}<span>${p}%</span></div>
    <div class="au-box au-dgmono-kt" style="top:${z.T + (x.story ? 330 : 290)}px;bottom:${z.B + 80}px">${x.T(it.p + '.t', it.t, 'au-dgmono-mt')}${x.B(it.p + '.d', it.d, 'au-dgmono-md')}</div>${pe(x, z.B + 36)}` },
  codigo:(it, x, z) => `${cab(x, z.T + 30)}<div class="au-box au-dgmono-cd" style="top:${z.T + 76}px;bottom:${z.B + 80}px">
      <div class="ref">ref: ${x.E(it.p + '.lei', it.lei || x.area, 'au-dgmono-lei', 'span')}</div>
      <div class="blk">${mira('p')}${x.T(it.p + '.t', it.t, 'au-dgmono-mt')}${x.B(it.p + '.d', it.d, 'au-dgmono-md')}</div></div>${pe(x, z.B + 36)}`,
  ficha:(it, x, z) => `${cab(x, z.T + 30)}<div class="au-box au-dgmono-tb" style="top:${z.T + 76}px;bottom:${z.B + 80}px">
      <div class="r au-deco"><span class="k">item</span><span>${x.pad(it.n)} de ${x.pad(it.tot)}</span></div>
      <div class="r au-deco"><span class="k">área</span><span>${x.area}</span></div>
      <div class="r t"><span class="k">ponto</span>${x.T(it.p + '.t', it.t, 'au-dgmono-mt')}</div>
      <div class="r d"><span class="k">regra</span>${x.B(it.p + '.d', it.d, 'au-dgmono-md')}</div></div>${pe(x, z.B + 36)}`,
  passo:(it, x, z) => { const n = 24, k = Math.round(it.n / it.tot * n); return `${cab(x, z.T + 30)}
    <div class="au-dgmono-pg au-deco" style="top:${z.T + 76}px">[<span class="on">${'#'.repeat(k)}</span><span>${'-'.repeat(n - k)}</span>] ${it.n}/${it.tot}</div>
    <div class="au-box au-dgmono-pb" style="top:${z.T + 120}px;bottom:${z.B + 80}px"><span class="k">passo ${x.pad(it.n)}</span>${x.T(it.p + '.t', it.t, 'au-dgmono-pt')}${x.B(it.p + '.d', it.d, 'au-dgmono-md')}</div>${pe(x, z.B + 36)}` },
  foto:(it, x, z) => { const h = x.story ? 360 : 280; return `${cab(x, z.T + 30)}<div class="au-dgmono-mf" style="top:${z.T + 72}px;height:${h}px">${x.foto(FS[it.n % 3], 'au-dgmono-mff', it.n % 2 ? 'mesa' : 'retrato')}${mira()}</div>
    <div class="au-dgmono-leg l" style="top:${z.T + 72 + h + 10}px">fig. ${x.pad(it.n + 1)}</div>
    <div class="au-box au-dgmono-fb2" style="top:${z.T + 72 + h + 40}px;bottom:${z.B + 40}px">${x.T(it.p + '.t', it.t, 'au-dgmono-mt')}${x.B(it.p + '.d', it.d, 'au-dgmono-md')}</div>` }
};

window.AUTORAIS_REG.push({
  id:'dgmono', nome:'Autos', desc:'Documento técnico elegante: monoespaçada, linhas finas, marcas de corte, cotas e comandos. Papel branco e um verde-tinta.',
  ideal:['Digital', 'Empresarial', 'Contratos', 'Tributário'],
  c:{ bg:'#F7F7F4', sf:'#FFFFFF', ink:'#151515', mu:'#7B7B74', ac:'#0E7A5F', ac2:'#151515', on:'#FFFFFF' },
  p:{ p1:'#DCDCD5', p2:'#8B8B84', p3:'#EEEEE8' },
  f:{ t:"'IBM Plex Mono', monospace", b:"'IBM Plex Sans', sans-serif", fam:['IBM Plex Mono:wght@400;500;600', 'IBM Plex Sans:wght@400;500;600'], tw:500, tl:'-0.04em', lh:1.1 },
  hl:'sublinhado',
  capas:[['terminal', 'Terminal', 'tipo'], ['spec', 'Especificação', 'fundo'], ['overlay', 'Régua', 'fundo'], ['frame', 'Cota', 'separada'], ['arquivo', 'Arquivos', 'separada'], ['ficha', 'Figura', 'lado'], ['duas', 'Meia página', 'lado']],
  miolos:['secao', 'log', 'metrica', 'ficha', 'codigo', 'passo', 'foto'],
  escolhe:it => it.lei ? 'codigo' : /\d+\s?(%|dias?|anos?|meses|horas?)/i.test((it.dado || '') + ' ' + (it.d || '')) ? 'metrica' : null,
  render:{
    capa:(v, x) => (capas[v] || capas.terminal)(x),
    miolo:(t, it, x) => { const z = Z(x); let k = t;
      if (k === 'metrica' && !num(it, x)) k = 'passo'; if (k === 'codigo' && !it.lei) k = 'secao';
      return `<div class="au-dgmono-m au-dgmono-m-${k}">${(miolos[k] || miolos.secao)(it, x, z)}</div>` },
    fim:x => { const z = Z(x), f = x.d.fim || {}; return `${cab(x, z.T + 30)}
      <div class="au-box au-dgmono-fim" style="top:${z.T + 80}px;bottom:${z.B + (x.story ? 280 : 236)}px">${x.T('fim.titulo', f.titulo || 'Salve para quando precisar', 'au-dgmono-fmt')}${f.sub ? x.B('fim.sub', f.sub, 'au-dgmono-fms') : ''}</div>
      <div class="au-dgmono-keys" style="bottom:${z.B + (x.story ? 150 : 124)}px"><span><kbd>S</kbd>salvar</span><span><kbd>E</kbd>enviar</span><span><kbd>C</kbd>comentar</span></div>
      <div class="au-dgmono-ass" style="bottom:${z.B + 36}px"><span class="k">assinado por</span><b>${x.nome}</b>${x.marcaP()}</div>` }
  }
});
})();

/* Pré-carga das fontes da linha: um bloco invisível com cada família/peso faz o navegador baixar as fontes assim que a folha
   do Google entra, para que o ajuste (que mede o texto) rode já com a fonte certa. */
(() => {
  if (typeof document === 'undefined') return;
  const put = () => { if (document.getElementById('au-dg-pre')) return; const d = document.createElement('div'); d.id = 'au-dg-pre'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'position:absolute;left:-9999px;top:0;width:10px;overflow:hidden;visibility:hidden;pointer-events:none';
    d.innerHTML = window.AUTORAIS_REG.filter(r => /^dg/.test(r.id)).flatMap(r => r.f.fam).map(f => { const [fam, eixo] = f.split(':'), ws = (eixo || '').replace(/^.*@/, '').split(';').map(w => w.split(',').pop());
      return ws.map(w => `<span style="font-family:'${fam}';font-weight:${w || 400}">Aá0</span><span style="font-family:'${fam}';font-weight:${w || 400};font-style:italic">Aá0</span>`).join('') }).join('');
    document.body.append(d) };
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
})();
