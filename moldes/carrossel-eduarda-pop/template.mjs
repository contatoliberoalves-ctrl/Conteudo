// Carrossel Eduarda Pop: estilos de carrossel "de Instagram de agora" para a Eduarda Caraciolo
// (Advogada · Direito Civil e ECA), a partir das referências que ela separou.
// Regra da marca (vale para todos os estilos e para o Post Eduarda): só as 5 cores da paleta + branco como
// contracor, e 3 fontes: Inter Tight (títulos e texto), Gloock (serifa) e Yellowtail (cursiva do *destaque*).
// Em comum: @ em pílula no rodapé (sem cabeçalho), palavra em cursiva, brilho ✦ e formas em pílula.
//   "trend"  (moderno)      capa blush quadriculada e páginas brancas, títulos pesados em caixa-alta, caixas tracejadas, disco de vinil (era)
//   "studio" (moderno)      fundo branco (ou rosa-escuro), títulos em serifa, etiquetas em pílula, enfeite de morcegos opcional
//   "scrap"  (descontraído) papel branco, grotesca pesada minúscula, balões de fala, estrelas, papel rasgado, legenda sobre foto
//   "blocos" (descontraído) fundo de uma cor da paleta por slide, título em faixas, pílulas brancas, foto embaixo
//   "chique"  (profissional) editorial em rosa vivo, tom "framboesa" ou "fucsia": muito branco, serifa, fios finos, comparativo
// Tipo "capaFoto" (em qualquer estilo): foto dela sem filtro e o título por cima em faixas brancas.
// Marcação no texto: **negrito**, *palavra em cursiva*, ==caixa de destaque==, {cor}, \n quebra a linha.

const ARROBA = '@eduardacaraciolo';
const FONTES = 'https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400&family=Gloock&family=Yellowtail&family=Noto+Color+Emoji&display=swap';
const W = 1080, H = 1350;
// Paleta: os rosas do Carrossel Eduarda Diva (fúcsia #EE2A8A como principal e orquídea #F29AD8) com tons claros derivados, + branco.
// Fundo branco = o papel do Carrossel Eduarda Diva (off-white quente), para os moldes da Eduarda ornarem no feed.
const PAPEL = '#F6F2EE';
// Fundo branco de todas as páginas: o papel quadriculado do Carrossel Diva (a pedido).
const QUAD = `background-color:${PAPEL};background-image:linear-gradient(rgba(0,0,0,.06) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(0,0,0,.06) 1.5px,transparent 1.5px);background-size:40px 40px`;
const fundo = bg => (bg === PAPEL || bg === '#fff' ? QUAD : `background:${bg}`);
const C = { blush: '#FDEAF4', claro: '#F29AD8', escuro: '#EE2A8A', pink: '#EE2A8A', pessego: '#F7B9E0', branco: PAPEL };
const CLONE = 'box-decoration-break:clone;-webkit-box-decoration-break:clone';
const TIGHT = "font-family:'Inter Tight','Noto Color Emoji',sans-serif";
const SERIF = "font-family:'Gloock',serif;font-weight:400";
const CURSIVA = "font-family:'Yellowtail',cursive;font-weight:400;letter-spacing:0;text-transform:none";

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const dois = n => String(n).padStart(2, '0');
// m = { b: estilo do **negrito**, i: cor da *cursiva*, hl: estilo da ==caixa==, acc: do {cor}, cursiva: tamanho relativo }
function fmt(t, m = {}) {
  return esc(t)
    .replace(/\*\*(.+?)\*\*/g, `<b style="${m.b || 'font-weight:700'}">$1</b>`)
    .replace(/==(.+?)==/g, `<span style="${m.hl || ''};${CLONE}">$1</span>`)
    .replace(/\{(.+?)\}/g, `<span style="${m.acc || ''}">$1</span>`)
    .replace(/\*(.+?)\*/g, `<span style="${CURSIVA};font-size:${m.cursiva || 1.12}em;line-height:0;${m.i ? 'color:' + m.i : ''}">$1</span>`)
    .replace(/\n/g, '<br>');
}

// ---------- imagens ----------
function img(ctx, nome, { pos = 'center', estilo = '' } = {}) {
  const src = nome && ctx.imgs[nome], sl = ctx.slide || {};
  // fotoCrua: foto como veio (fotos dela nas capas com foto e fotos de artistas). Sem isso, véu rosa para ornar com a paleta.
  if (src && (sl.fotoCrua || sl.tipo === 'capaFoto')) return `<div data-foto style="position:relative;width:100%;height:100%;${estilo}"><img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:${esc(pos)};display:block"></div>`;
  if (src) return `<div data-foto style="position:relative;width:100%;height:100%;${estilo}"><img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:${esc(pos)};display:block;filter:saturate(.85)"><div style="position:absolute;inset:0;background:${C.pink};mix-blend-mode:color;opacity:.16"></div><div style="position:absolute;inset:0;background:${C.claro};mix-blend-mode:soft-light;opacity:.6"></div></div>`;
  if (nome) ctx.faltando.add(nome);
  // Sem arquivo: espaço marcado para a foto, com a sugestão (fotoSugestao) de qual imagem colocar.
  if (sl.fotoSugestao) return `<div data-foto style="width:100%;height:100%;background:linear-gradient(160deg,${C.blush},${C.claro});display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:230px;gap:18px;${estilo}"><svg width="110" height="90" viewBox="0 0 110 90" fill="none" stroke="${C.escuro}" stroke-width="4"><rect x="4" y="18" width="102" height="68" rx="14"/><circle cx="55" cy="52" r="20"/><path d="M36 18 L44 5 H66 L74 18"/></svg><div style="${TIGHT};font-weight:800;font-size:26px;letter-spacing:.14em;color:${C.escuro}">FOTO AQUI</div><div style="${TIGHT};font-weight:500;font-size:28px;color:${C.escuro};max-width:760px;text-align:center;line-height:1.25">${esc(sl.fotoSugestao)}</div><div style="${TIGHT};font-size:22px;color:${C.escuro};opacity:.8">arquivo: fotos/${esc(nome)}</div></div>`;
  return `<div data-foto style="width:100%;height:100%;background:linear-gradient(160deg,${C.claro},${C.pessego});display:flex;align-items:center;justify-content:center;${estilo}"><span style="${SERIF};font-size:150px;color:#fff">EC</span></div>`;
}

// ---------- elementos da marca ----------
const brilho = (x, y, px, cor, rot = 0) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${px}px;height:${px}px;transform:rotate(${rot}deg);z-index:4" viewBox="0 0 100 100"><path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z" fill="${cor}"/></svg>`;
const estrela = (x, y, px, cor, rot = 0) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${px}px;height:${px}px;transform:rotate(${rot}deg);z-index:4" viewBox="0 0 100 100"><path d="M50 4 L62 36 L96 38 L69 59 L79 94 L50 73 L21 94 L31 59 L4 38 L38 36Z" fill="${cor}" stroke-linejoin="round"/></svg>`;
const cantos = cor => `
  <svg style="position:absolute;left:44px;top:44px;width:60px;height:60px" viewBox="0 0 60 60"><path d="M8 56 V8 H56" fill="none" stroke="${cor}" stroke-width="2"/><rect x="3" y="3" width="10" height="10" fill="#fff" stroke="${cor}" stroke-width="2"/></svg>
  <svg style="position:absolute;right:44px;bottom:44px;width:60px;height:60px" viewBox="0 0 60 60"><path d="M52 4 V52 H4" fill="none" stroke="${cor}" stroke-width="2"/><rect x="47" y="47" width="10" height="10" fill="#fff" stroke="${cor}" stroke-width="2"/></svg>`;
// Cabeçalho comum a todos os estilos.
// Cabeçalho removido a pedido (o @ no rodapé já identifica); a função fica para não mexer nos layouts.
const topo = () => '';
const arroba = (cor, y = H - 80) => `<div style="position:absolute;left:0;right:0;top:${y}px;display:flex;justify-content:center;z-index:6"><div style="${TIGHT};font-weight:600;font-size:22px;letter-spacing:.02em;color:${cor};border:1.5px solid ${cor};border-radius:999px;padding:6px 22px">${ARROBA}</div></div>`;
const pilula = (html, bg, cor, extra = '') => `<div style="background:${bg};color:${cor};border-radius:999px;padding:16px 44px;${TIGHT};font-weight:800;font-size:34px;letter-spacing:-.01em;${extra}">${html}</div>`;
// Barra de abas do perfil do Instagram (grade, reels, repost, marcados).
const abas = (y, cor) => {
  const ic = [
    `<rect x="4" y="4" width="7" height="7"/><rect x="14.5" y="4" width="7" height="7"/><rect x="25" y="4" width="7" height="7"/><rect x="4" y="14.5" width="7" height="7"/><rect x="14.5" y="14.5" width="7" height="7"/><rect x="25" y="14.5" width="7" height="7"/><rect x="4" y="25" width="7" height="7"/><rect x="14.5" y="25" width="7" height="7"/><rect x="25" y="25" width="7" height="7"/>`,
    `<rect x="4" y="4" width="28" height="28" rx="7" fill="none" stroke="${cor}" stroke-width="2.4"/><path d="M15 12 L24 18 L15 24Z"/>`,
    `<path d="M9 14 H26 L22 10 M27 22 H10 L14 26" fill="none" stroke="${cor}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    `<rect x="4" y="4" width="28" height="28" rx="6" fill="none" stroke="${cor}" stroke-width="2.4"/><circle cx="18" cy="15" r="4.5" fill="none" stroke="${cor}" stroke-width="2.4"/><path d="M9 29 C11 22 25 22 27 29" fill="none" stroke="${cor}" stroke-width="2.4"/>`,
  ];
  return `<div style="position:absolute;left:110px;right:110px;top:${y}px;display:flex;justify-content:space-between;align-items:center;border-top:1.5px solid ${cor}66;padding-top:28px">
    ${ic.map((p, i) => `<div style="width:120px;display:flex;flex-direction:column;align-items:center;gap:10px"><svg width="40" height="40" viewBox="0 0 36 36" fill="${cor}">${p}</svg><div style="width:70px;height:3px;background:${i ? 'transparent' : cor}"></div></div>`).join('')}</div>`;
};
// Papel rasgado: borda de cima irregular (sempre igual para a mesma "semente").
function rasgo(topo, cor, semente = 7) {
  let s = semente;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280), pts = [];
  for (let x = 0; x <= 100; x += 2.5) pts.push(`${x}% ${Math.round(r() * 38)}px`);
  return `<div style="position:absolute;left:-10px;right:-10px;top:${topo}px;bottom:0;background:${cor};clip-path:polygon(${pts.join(',')},100% 100%,0 100%);z-index:1"></div>`;
}
// Balão de fala com rabinho.
const balao = (html, { bg, cor = '#fff', rot = 0, rabo = 'baixo-esq', tam = 34, extra = '' } = {}) => {
  const [v, h] = rabo.split('-');
  const pos = `${h === 'esq' ? 'left:64px' : 'right:64px'};${v === 'baixo' ? 'bottom:-38px' : 'top:-38px'}`;
  const tri = `${v === 'baixo' ? 'border-top' : 'border-bottom'}:44px solid ${bg};${h === 'esq' ? 'border-right' : 'border-left'}:40px solid transparent`;
  return `<div style="position:relative;background:${bg};color:${cor};border-radius:38px;padding:30px 42px;${TIGHT};font-weight:500;font-size:${tam}px;line-height:1.16;letter-spacing:-.02em;text-align:center;transform:rotate(${rot}deg);${extra}"><div data-corpo>${html}</div><div style="position:absolute;${pos};width:0;height:0;${tri}"></div></div>`;
};
const grade = (bg, linha, px) => `background-color:${bg};background-image:linear-gradient(${linha} 1.5px,transparent 1.5px),linear-gradient(90deg,${linha} 1.5px,transparent 1.5px);background-size:${px}px ${px}px`;

// ================= TREND =================
// Blush quadriculado, títulos pesados em rosa-escuro, caixa de destaque pink com texto branco.
const tM = { acc: `color:${C.pink}`, i: C.pink, hl: `background:${C.pink};color:#fff;padding:0 .12em;border-radius:.12em`, b: 'font-weight:800' };
const tTit = (t, px, m = tM, cor = C.escuro) => `<div data-titulo style="${TIGHT};font-weight:900;font-size:${px}px;line-height:1;text-transform:uppercase;letter-spacing:-.045em;color:${cor}">${fmt(t, m)}</div>`;
const tCorpo = (t, px = 32, cor = C.escuro, al = 'center', m = tM) => `<div data-corpo style="${TIGHT};font-weight:500;font-size:${px}px;line-height:1.36;letter-spacing:-.015em;color:${cor};text-align:${al}">${fmt(t, m)}</div>`;
// Capa em blush quadriculado; as páginas seguintes em branco quadriculado (mais leve no feed).
const tFundoCapa = grade(C.blush, `${C.claro}88`, 36);
const tFundo = QUAD;

const TREND = {
  capa(s, ctx) {
    const f = s.foto ? `<div style="position:absolute;right:0;top:130px;bottom:130px;width:440px;border-radius:220px 0 0 220px;overflow:hidden">${img(ctx, s.foto, { pos: s.fotoPos || 'center' })}</div>` : '';
    const al = s.foto ? 'left' : 'center';
    return `<div style="position:absolute;inset:0;${tFundoCapa}">${topo(C.escuro)}${f}
      <div data-area style="position:absolute;left:${s.foto ? 70 : 90}px;${s.foto ? 'width:540px' : 'right:90px'};top:170px;bottom:170px;display:flex;flex-direction:column;justify-content:center;align-items:${s.foto ? 'flex-start' : 'center'};text-align:${al};gap:40px;z-index:3">
        ${s.kicker ? pilula(fmt(s.kicker, tM), '#fff', C.escuro, 'font-size:28px;padding:10px 32px;text-transform:uppercase;letter-spacing:.08em;border:2px dashed ' + C.escuro) : ''}
        ${tTit(s.titulo, s.ts || (s.foto ? 90 : 124)).replace('color:', `text-align:${al};color:`)}
        ${s.texto ? `<div style="max-width:${s.foto ? 520 : 800}px">${tCorpo(s.texto, 33, C.escuro, al)}</div>` : ''}
      </div>${s.foto ? brilho(560, 1050, 90, C.pink, 8) : brilho(120, 190, 80, C.pink, -8) + brilho(870, 1020, 100, C.pink, 8) + brilho(820, 1110, 44, C.pessego, 0)}${arroba(C.escuro)}</div>`;
  },
  texto(s) {
    const caixa = !s.caixa ? '' : s.destaque
      ? `<div style="background:${C.pink};border-radius:40px;outline:2.5px dashed #fff;outline-offset:-14px;padding:46px 56px;margin-top:40px">${tCorpo(s.caixa, s.tc || 33, '#fff', 'center', { ...tM, b: 'font-weight:800' })}</div>`
      : `<div style="border:2.5px dashed ${C.escuro};border-radius:40px;background:#fff;padding:40px 52px;margin-top:40px">${tCorpo(s.caixa, s.tc || 31)}</div>`;
    return `<div style="position:absolute;inset:0;${tFundo}">${cantos(C.escuro)}
      <div data-area style="position:absolute;left:100px;right:100px;top:150px;bottom:150px;display:flex;flex-direction:column;justify-content:center;text-align:center;gap:34px">
        ${s.kicker ? tCorpo(s.kicker, 34) : ''}
        ${tTit(s.titulo, s.ts || 92)}
        ${caixa}
      </div>${s.caixa ? brilho(850, 1030, 110, C.pink, 0) + brilho(800, 1120, 50, C.pessego, 0) : ''}</div>`;
  },
  lista(s) {
    const m = { ...tM, hl: `background:#fff;color:${C.pink};padding:0 .12em;border-radius:.12em`, acc: `color:${C.blush}`, i: C.blush };
    return `<div style="position:absolute;inset:0;background:${C.pink}">${topo('#fff')}
      <div data-area style="position:absolute;left:100px;right:100px;top:140px;bottom:130px;display:flex;flex-direction:column;justify-content:center;gap:26px">
        ${s.kicker ? tCorpo(s.kicker, 33, '#fff', 'left', m) : ''}
        ${tTit(s.titulo, s.ts || 88, m, '#fff')}
        ${s.subtitulo ? `<div style="margin-top:22px">${tCorpo(s.subtitulo, 31, '#fff', 'left', m)}</div>` : ''}
        <div style="border-top:1.5px solid rgba(255,255,255,.6)">
          ${lista(s.itens).map(t => `<div style="display:flex;align-items:center;gap:30px;padding:24px 4px;border-bottom:1.5px solid rgba(255,255,255,.6)"><svg width="44" height="44" viewBox="0 0 100 100" style="flex:none"><path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z" fill="${C.blush}"/></svg>${tCorpo(t, 31, '#fff', 'left', m)}</div>`).join('')}
        </div>
      </div></div>`;
  },
  item(s) {
    return `<div style="position:absolute;inset:0;${tFundo}">${cantos(C.escuro)}
      <div data-area style="position:absolute;left:100px;right:100px;top:140px;bottom:140px;display:flex;flex-direction:column;justify-content:center;gap:32px">
        <div style="${TIGHT};font-weight:900;font-size:160px;line-height:.85;letter-spacing:-.06em;color:${C.pink}">${dois(s.numero)}</div>
        ${tTit(s.titulo, s.ts || 88)}
        ${s.fala ? `<div style="background:${C.pink};border-radius:40px;outline:2.5px dashed #fff;outline-offset:-14px;padding:38px 50px;align-self:flex-start;max-width:860px">${tCorpo(s.fala, 32, '#fff', 'left')}</div>` : ''}
        ${s.texto ? tCorpo(s.texto, 32, C.escuro, 'left') : ''}
        ${lista(s.tags).length ? `<div style="display:flex;flex-wrap:wrap;gap:12px">${lista(s.tags).map(t => `<span style="border:2.5px solid ${C.pink};color:${C.pink};border-radius:999px;padding:9px 22px;${TIGHT};font-weight:700;font-size:26px;letter-spacing:-.01em;white-space:nowrap">${esc(t)}</span>`).join('')}</div>` : ''}
      </div>
      ${s.icone ? `<div style="position:absolute;right:96px;top:150px;width:200px;height:200px;border-radius:50%;background:${C.pink};outline:3px dashed #fff;outline-offset:-14px;display:flex;align-items:center;justify-content:center;font-size:104px;line-height:1;font-family:'Noto Color Emoji',sans-serif;transform:rotate(8deg);box-shadow:0 14px 30px rgba(238,42,138,.3);z-index:4">${esc(s.icone)}</div>
        <svg style="position:absolute;right:300px;top:170px;width:54px;height:54px;z-index:4" viewBox="0 0 100 100"><path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z" fill="${C.pink}"/></svg>
        <svg style="position:absolute;right:88px;top:370px;width:34px;height:34px;z-index:4" viewBox="0 0 100 100"><path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z" fill="${C.claro}"/></svg>` : ''}
    </div>`;
  },
  // Caso autoral (um por página): número grande, "caso 01 de 15", enunciado curto e a pergunta no fim.
  caso(s, ctx, c) {
    const tot = (c.slides || []).filter(x => x.tipo === 'caso').length;
    return `<div style="position:absolute;inset:0;${tFundo}">${iNome('#777')}
      <div data-area style="position:absolute;left:100px;right:100px;top:150px;bottom:170px;display:flex;flex-direction:column;justify-content:center;gap:40px">
        <div style="display:flex;align-items:flex-end;gap:24px">
          <div style="${TIGHT};font-weight:900;font-size:180px;line-height:.8;letter-spacing:-.06em;color:${C.pink}">${dois(s.numero)}</div>
          <div style="padding-bottom:6px;${TIGHT};font-weight:800;font-size:24px;letter-spacing:.2em;text-transform:uppercase;line-height:1.5;color:${TINTA}">caso autoral<br><span style="color:${C.pink}">${s.numero} de ${tot} · ${esc(s.area || 'Direito Civil')}</span></div>
        </div>
        <div style="border-top:2.5px dashed ${TINTA};border-bottom:2.5px dashed ${TINTA};padding:40px 0">
          <div data-corpo style="${TIGHT};font-weight:500;font-size:${s.tc || 38}px;line-height:1.34;letter-spacing:-.02em;color:${TINTA}">${fmt(s.texto, { b: 'font-weight:800', i: C.pink })}</div></div>
        <div style="align-self:flex-start;background:${C.pink};color:#fff;border-radius:999px;outline:2.5px dashed #fff;outline-offset:-9px;padding:18px 40px;${TIGHT};font-weight:900;font-size:32px;letter-spacing:.02em;text-transform:uppercase">${fmt(s.pergunta || 'Qual a medida judicial cabível?')}</div>
      </div>${brilho(900, 160, 56, C.pink, 8)}${iRodape(s.numero < tot ? 'ARRASTA →' : '')}</div>`;
  },
  // Gabarito em lista tracejada: itens "Caso → peça · fundamento".
  gabarito(s) {
    return `<div style="position:absolute;inset:0;${tFundo}">${iNome('#777')}
      <div data-area style="position:absolute;left:100px;right:100px;top:160px;bottom:160px;display:flex;flex-direction:column;justify-content:center;gap:34px">
        ${s.kicker ? `<div style="${TIGHT};font-weight:800;font-size:24px;letter-spacing:.2em;text-transform:uppercase;color:${C.pink}">${esc(s.kicker)}</div>` : ''}
        ${iTit(s.titulo, s.ts || 92)}
        ${iLinhas(s.itens, s.contagem, s.tl || 29)}
      </div>${iRodape(s.ultima ? '' : 'ARRASTA →')}</div>`;
  },
  // Disco de vinil com o rótulo da "era" (posts de cultura pop, ex.: fases como álbuns).
  // Capa de álbum da "era" (posts de cultura pop: fases como álbuns).
  era(s) {
    const cor = s.cor === 'pessego' ? C.pessego : s.cor === 'escuro' ? C.escuro : C.pink;
    return `<div style="position:absolute;inset:0;${tFundo}">${topo(C.escuro)}
      <div style="position:absolute;left:50%;top:150px;width:540px;height:540px;margin-left:-270px;transform:rotate(-3deg);background:linear-gradient(145deg,${cor},${C.claro});box-shadow:0 24px 50px rgba(238,42,138,.3);overflow:hidden">
        <div style="position:absolute;inset:22px;border:2px solid rgba(255,255,255,.8)"></div>
        <div style="position:absolute;left:52px;top:50px;${TIGHT};font-weight:800;font-size:24px;letter-spacing:.3em;color:#fff">ERA</div>
        
        <div style="position:absolute;left:40px;bottom:-40px;${SERIF};font-size:380px;line-height:1;color:#fff;letter-spacing:-.04em">${dois(s.numero ?? 1)}</div>
        ${s.selo ? `<div style="position:absolute;right:48px;bottom:56px;background:#fff;color:${C.escuro};${TIGHT};font-weight:800;font-size:18px;letter-spacing:.12em;padding:8px 14px;text-transform:uppercase">${esc(s.selo)}</div>` : ''}
      </div>
      ${brilho(150, 200, 70, C.pink, -8)}${brilho(860, 600, 56, C.pessego, 10)}
      <div data-area style="position:absolute;left:100px;right:100px;top:770px;bottom:150px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:26px">
        ${s.kicker ? pilula(fmt(s.kicker, tM), cor, '#fff', 'font-size:26px;padding:8px 28px;text-transform:uppercase;letter-spacing:.1em') : ''}
        ${tTit(s.titulo, s.ts || 80).replace('color:', 'text-align:center;color:')}
        ${s.texto ? tCorpo(s.texto, 31) : ''}
      </div>${arroba(C.escuro)}</div>`;
  },
  cta(s) {
    return `<div style="position:absolute;inset:0;${tFundo}">${topo(C.escuro)}
      <div data-area style="position:absolute;left:100px;right:100px;top:170px;bottom:180px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:40px">
        ${s.kicker ? tCorpo(s.kicker, 34) : ''}
        ${tTit(s.titulo, s.ts || 116)}
        ${s.texto ? `<div style="max-width:780px">${tCorpo(s.texto, 33)}</div>` : ''}
        ${s.botao ? pilula(fmt(s.botao), C.escuro, '#fff', 'text-transform:uppercase;letter-spacing:.04em') : ''}
      </div>${brilho(130, 1010, 100, C.pink, 0)}${brilho(215, 1100, 46, C.pessego, 0)}${brilho(860, 210, 80, C.pink, 0)}${arroba(C.escuro)}</div>`;
  },
};

// ================= STUDIO =================
// Fundo branco (ou rosa-escuro com fundo: "rosa"), serifa rosa-escuro, cursiva pink, etiquetas blush.
// enfeite: "morcegos" espalha morcegos e lua (posts de cultura pop, ex.: vampiros).
const sM = (cur = C.pink) => ({ i: cur, cursiva: 1.25, acc: `color:${C.pink}`, b: `font-weight:800`, hl: `background:${C.blush};padding:0 .14em` });
const sPal = s => (s.fundo === 'rosa'
  ? { bg: C.escuro, tit: '#fff', txt: '#fff', cur: C.blush, linha: C.claro, chip: '#fff', chipTxt: C.escuro, ruido: true }
  : { bg: PAPEL, tit: C.escuro, txt: C.escuro, cur: C.pink, linha: C.claro, chip: C.blush, chipTxt: C.escuro, ruido: false });
const sTit = (t, px, p, al = 'center') => `<div data-titulo style="${SERIF};font-size:${px}px;line-height:1;letter-spacing:-.02em;color:${p.tit};text-align:${al}">${fmt(t, sM(p.cur))}</div>`;
const sCorpo = (t, px, p, al = 'center', cor = p.txt) => `<div data-corpo style="${TIGHT};font-weight:500;font-size:${px}px;line-height:1.3;letter-spacing:-.015em;color:${cor};text-align:${al}">${fmt(t, { ...sM(p.cur), b: `font-weight:800;color:${cor}` })}</div>`;
const morcego = (x, y, px, cor, rot = 0) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${px}px;height:${Math.round(px * .5)}px;transform:rotate(${rot}deg);z-index:1" viewBox="0 0 100 50"><path d="M50 14 C47 8 44 7 42 10 C38 4 30 0 18 2 C24 8 24 14 20 18 C14 14 6 15 0 20 C12 22 18 30 20 40 C26 34 34 34 40 38 C42 30 46 26 50 26 C54 26 58 30 60 38 C66 34 74 34 80 40 C82 30 88 22 100 20 C94 15 86 14 80 18 C76 14 76 8 82 2 C70 0 62 4 58 10 C56 7 53 8 50 14Z" fill="${cor}"/></svg>`;
const sEnfeite = (s, p) => s.enfeite !== 'morcegos' ? '' : `
  <div style="position:absolute;right:90px;top:120px;width:170px;height:170px;border-radius:50%;background:${p.bg === '#fff' ? C.blush : 'rgba(255,255,255,.18)'};z-index:1"></div>
  ${morcego(760, 250, 120, p.linha, -12)}${morcego(880, 330, 80, p.linha, 10)}${morcego(90, 1080, 100, p.linha, 8)}${morcego(200, 1150, 64, p.linha, -14)}`;
const sCaixa = (s, p, ruido = p.ruido) => `class="${ruido ? 'ruido' : ''}" style="position:absolute;inset:0;${fundo(p.bg)}"`;

const STUDIO = {
  capa(s, ctx) {
    const p = sPal(s);
    return `<div ${sCaixa(s, p)}>
      <div style="position:absolute;left:0;right:0;top:0;height:${s.fotoAltura || 900}px">${img(ctx, s.foto, { pos: s.fotoPos || 'center 30%' })}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,0) 50%,${p.bg} 97%)"></div></div>
      ${topo('#fff')}
      <div data-area style="position:absolute;left:80px;right:80px;top:600px;bottom:140px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:24px;z-index:3">
        ${s.kicker ? pilula(fmt(s.kicker), C.escuro, '#fff', 'font-size:26px;padding:8px 30px;text-transform:uppercase;letter-spacing:.1em') : ''}
        ${sTit(s.titulo, s.ts || 118, p)}
        ${s.texto ? `<div style="max-width:720px">${sCorpo(s.texto, 29, p)}</div>` : ''}
      </div>${arroba(p.tit)}</div>`;
  },
  texto(s) {
    const p = sPal(s), dias = ['SEG', 'TER', 'QUA', 'QUI', 'SEX'], pontos = [[0, 1], [1, 0], [2, 1], [3, 0], [4, 2], [1, 2], [3, 2]];
    const g = !s.grade ? '' : `<div style="position:absolute;left:10px;right:-120px;top:${H - 410}px;height:560px;transform:rotate(-8deg);display:grid;grid-template-columns:repeat(5,1fr);border-top:1.5px solid ${p.linha}">
      ${dias.map((d, i) => `<div style="position:relative;border-left:1.5px solid ${p.linha};${TIGHT};font-weight:600;font-size:26px;letter-spacing:.1em;color:${p.cur};padding:18px 26px">${d}${pontos.filter(q => q[0] === i).map(q => `<div style="position:absolute;left:50%;top:${110 + q[1] * 110}px;width:30px;height:30px;border-radius:50%;background:${p.cur}"></div>`).join('')}</div>`).join('')}
      <div style="position:absolute;left:0;right:0;top:82px;border-top:1.5px solid ${p.linha}"></div></div>`;
    return `<div ${sCaixa(s, p)}>${topo(p.tit)}${sEnfeite(s, p)}
      <div data-area style="position:absolute;left:110px;right:110px;top:180px;bottom:${s.grade ? 470 : 170}px;display:flex;flex-direction:column;justify-content:center;gap:40px;z-index:3">
        ${s.kicker ? sCorpo(s.kicker, 31, p) : ''}
        ${sTit(s.titulo, s.ts || 106, p)}
        ${s.texto ? sCorpo(s.texto, 31, p) : ''}
      </div>${g}${arroba(p.tit)}</div>`;
  },
  lista(s) {
    const p = sPal(s);
    return `<div ${sCaixa(s, p)}>${topo(p.tit)}${sEnfeite(s, p)}
      <div data-area style="position:absolute;left:100px;right:100px;top:150px;bottom:150px;display:flex;flex-direction:column;justify-content:center;gap:44px;z-index:3">
        ${sTit(s.titulo, s.ts || 92, p, 'left')}
        <div style="display:flex;flex-direction:column;gap:18px">
          ${lista(s.itens).map((t, i) => `<div style="display:flex;align-items:center;gap:24px;background:${p.chip};border-radius:999px;padding:18px 34px"><span style="${SERIF};font-size:40px;color:${C.pink};flex:none">${i + 1}</span>${sCorpo(t, 29, p, 'left', p.chipTxt)}</div>`).join('')}
        </div>
        ${s.texto ? sCorpo(s.texto, 30, p, 'right') : ''}
      </div>${arroba(p.tit)}</div>`;
  },
  item(s) {
    const p = sPal(s);
    return `<div ${sCaixa(s, p)}>${topo(p.tit)}${sEnfeite(s, p)}
      <div data-area style="position:absolute;left:110px;right:110px;top:150px;bottom:150px;display:flex;flex-direction:column;justify-content:center;gap:34px;z-index:3">
        <div style="${CURSIVA};font-size:180px;line-height:.8;color:${p.cur}">${s.numero}</div>
        ${sTit(s.titulo, s.ts || 96, p, 'left')}
        ${s.texto ? sCorpo(s.texto, 31, p, 'left') : ''}
      </div>${arroba(p.tit)}</div>`;
  },
  faixa(s, ctx) {
    const p = sPal({});
    return `<div style="position:absolute;inset:0;${QUAD}">
      <div style="position:absolute;left:0;right:0;top:0;height:330px">${img(ctx, s.foto, { pos: s.fotoPos || 'center 20%' })}</div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:300px">${img(ctx, s.foto2 || s.foto, { pos: s.foto2Pos || 'center 85%' })}</div>
      <div data-area style="position:absolute;left:110px;right:110px;top:380px;bottom:350px;display:flex;flex-direction:column;justify-content:center;gap:36px">
        ${sTit(s.titulo, s.ts || 92, p, 'left')}
        ${s.texto ? `<div style="display:flex;gap:26px;align-items:stretch;padding-left:10px"><div style="width:26px;flex:none;border:2px solid ${C.escuro};border-right:none;border-radius:40px 0 0 40px"></div>${sCorpo(s.texto, 30, p, 'left')}</div>` : ''}
      </div></div>`;
  },
  cta(s) {
    const p = sPal(s);
    return `<div ${sCaixa(s, p)}>${topo(p.tit)}${sEnfeite(s, p)}
      <div data-area style="position:absolute;left:110px;right:110px;top:150px;bottom:180px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:3">
        ${s.kicker ? sCorpo(s.kicker, 30, p) : ''}
        ${sTit(s.titulo, s.ts || 108, p)}
        ${s.texto ? `<div style="position:relative;border:2px solid ${p.tit};border-radius:40px;padding:34px 44px 64px;margin:20px 30px 0">${sCorpo(s.texto, 31, p)}
          ${s.botao ? `<div style="position:absolute;left:50%;bottom:-32px;transform:translateX(-50%);white-space:nowrap">${pilula(fmt(s.botao), p.tit, p.bg, 'font-size:30px;padding:12px 36px')}</div>` : ''}</div>` : ''}
      </div>${arroba(p.tit)}</div>`;
  },
};

// ================= SCRAP =================
// Papel branco, grotesca pesada minúscula em rosa-escuro, balões pink, estrelas pêssego, papel rasgado rosa-escuro.
const pM = { i: C.pink, cursiva: 1.18, hl: `background:linear-gradient(transparent 14%,${C.claro} 14%,${C.claro} 92%,transparent 92%);padding:0 .12em`, acc: `text-decoration:underline;text-decoration-color:${C.pink};text-decoration-thickness:.07em;text-underline-offset:.08em`, b: 'font-weight:800' };
const pBal = { ...pM, b: `font-weight:800;color:${C.blush}`, i: C.blush };
const pTit = (t, px, cor = C.escuro, al = 'left') => `<div data-titulo style="${TIGHT};font-weight:800;font-size:${px}px;line-height:.95;letter-spacing:-.05em;word-spacing:.06em;color:${cor};text-align:${al}">${fmt(t, pM)}</div>`;
const pCorpo = (t, px = 34, cor = C.escuro, al = 'left', m = pM) => `<div data-corpo style="${TIGHT};font-weight:500;font-size:${px}px;line-height:1.22;letter-spacing:-.03em;color:${cor};text-align:${al}">${fmt(t, m)}</div>`;
const pFundo = (bg = PAPEL) => (bg === PAPEL ? QUAD : grade(bg, C.blush, 54));

const SCRAP = {
  capa(s, ctx) {
    const dias = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], hoje = s.dia ?? 7, nums = [6, 7, 8, 9, 10, 11, 12].map(n => n + (hoje - 7));
    const horas = ['13:00', '14:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
    if (!s.agenda) return `<div class="ruido" style="position:absolute;inset:0;${pFundo(C.blush)}">${topo(C.escuro)}
      ${estrela(120, 250, 70, C.pink, -12)}${estrela(880, 1000, 60, C.pessego, 10)}${brilho(860, 220, 60, C.pink, 0)}
      <div data-area style="position:absolute;left:90px;right:90px;top:200px;bottom:220px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:40px;z-index:3">
        ${pTit(s.titulo, s.ts || 112, C.escuro, 'center')}
        ${s.texto ? `<div style="max-width:780px">${pCorpo(s.texto, 34, C.escuro, 'center')}</div>` : ''}
        <svg width="70" height="70" viewBox="0 0 64 64" fill="none" stroke="${C.escuro}" stroke-width="2.5"><circle cx="32" cy="32" r="29"/><path d="M18 32 H45 M36 23 L45 32 L36 41" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>${arroba(C.escuro, H - 100)}</div>`;
    return `<div class="ruido" style="position:absolute;inset:0;${pFundo()}">
      <div style="position:absolute;left:60px;right:60px;top:40px;display:grid;grid-template-columns:repeat(7,1fr);text-align:center;${TIGHT};font-weight:500;color:${C.escuro};font-size:26px;gap:4px">
        ${dias.map(d => `<div>${d}</div>`).join('')}${nums.map((n, i) => `<div style="margin-top:14px;font-size:36px"><span style="display:inline-block;width:70px;height:70px;line-height:70px;border-radius:50%;${i === 1 ? `background:${C.pink};color:#fff` : ''}">${n}</span></div>`).join('')}
      </div>
      ${horas.map((h, i) => `<div style="position:absolute;left:30px;right:0;top:${330 + i * 132}px;display:flex;align-items:center;gap:24px;${TIGHT};font-size:24px;color:${C.pessego}"><span style="width:80px">${h}</span><div style="flex:1;height:1.5px;background:${C.blush}"></div></div>`).join('')}
      ${s.foto ? `<div style="position:absolute;right:70px;top:190px;width:330px;height:330px;border-radius:50%;overflow:hidden;border:10px solid #fff;box-shadow:0 14px 30px rgba(238,42,138,.35);transform:rotate(6deg);z-index:3">${img(ctx, s.foto, { pos: s.fotoPos || 'center 30%' })}</div>` : ''}
      ${estrela(s.foto ? 140 : 820, 470, 70, C.pessego, -12)}${estrela(930, 1000, 54, C.pink, 10)}
      <div data-area style="position:absolute;left:80px;right:80px;top:${s.foto ? 540 : 360}px;bottom:300px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:30px;z-index:3">
        ${pTit(s.titulo, s.ts || 104, C.escuro, 'center')}
        ${s.texto ? `<div style="max-width:800px">${pCorpo(s.texto, 34, C.escuro, 'center')}</div>` : ''}
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="${C.escuro}" stroke-width="2.5"><circle cx="32" cy="32" r="29"/><path d="M18 32 H45 M36 23 L45 32 L36 41" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      ${abas(H - 250, C.escuro)}${arroba(C.escuro, H - 100)}</div>`;
  },
  item(s) {
    return `<div class="ruido" style="position:absolute;inset:0;${pFundo()}">${topo(C.escuro)}
      <div data-area style="position:absolute;left:80px;right:80px;top:130px;bottom:560px;display:flex;flex-direction:column;justify-content:center;gap:56px;z-index:3">
        ${pTit(`${dois(s.numero)}. ${s.titulo}`, s.ts || 108)}
        ${s.fala ? balao(fmt(s.fala, pBal), { bg: C.pink, rot: -1.2, tam: 34, extra: 'margin-right:30px' }) : ''}
      </div>
      ${estrela(930, 170, 60, C.pessego, 12)}${estrela(70, 770, 50, C.claro, -8)}${brilho(900, 700, 70, C.pink, 0)}
      ${rasgo(H - 520, C.blush, s.numero * 13 + 5)}
      <div data-area style="position:absolute;left:110px;right:110px;top:${H - 450}px;bottom:130px;display:flex;flex-direction:column;justify-content:center;z-index:3">
        ${pCorpo(s.texto || '', 38, C.escuro, 'center', { ...pM, b: 'font-weight:800' })}
      </div>
      ${arroba(C.escuro, H - 90)}</div>`;
  },
  // Print de depoimento (direct, WhatsApp): cartões brancos com fita, levemente tortos, em papel quadriculado.
  // Campos: prints (1 a 3 arquivos em fotos/, já recortados sem nome nem foto), kicker (etiqueta pink), titulo, ts,
  // largura (px do cartão, padrão 860), selo (balão pink no pé, opcional).
  print(s, ctx) {
    const ps = lista(s.prints), larg = s.largura || 860;
    const cartoes = ps.map((n, i) => {
      const src = ctx.imgs[n]; if (!src) ctx.faltando.add(n);
      const rot = [-2.2, 1.8, -1.2][i % 3];
      return `<div style="position:relative;width:${larg}px;max-width:100%;background:#fff;border-radius:26px;padding:26px;box-shadow:0 18px 40px rgba(238,42,138,.22);transform:rotate(${rot}deg);${i ? 'margin-top:26px;' : ''}${i % 2 ? 'align-self:flex-end' : 'align-self:flex-start'}">
        <div style="position:absolute;left:50%;top:-26px;width:170px;height:52px;margin-left:-85px;background:${C.claro}cc;transform:rotate(${-rot * 1.5}deg)"></div>
        ${src ? `<img src="${src}" style="display:block;width:100%;height:auto;border-radius:12px">` : `<div style="height:200px;background:${C.blush}"></div>`}</div>`;
    }).join('');
    return `<div class="ruido" style="position:absolute;inset:0;${pFundo()}">
      ${estrela(900, 80, 60, C.pink, 10)}${estrela(70, 1150, 54, C.pessego, -10)}${brilho(930, 1110, 60, C.pink, 0)}
      <div data-area style="position:absolute;left:90px;right:90px;top:110px;bottom:150px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:3">
        ${s.kicker ? `<div style="align-self:flex-start">${pilula(fmt(s.kicker, pBal), C.pink, '#fff', 'font-size:28px;padding:12px 32px')}</div>` : ''}
        ${s.titulo ? pTit(s.titulo, s.ts || 84) : ''}
        <div style="display:flex;flex-direction:column">${cartoes}</div>
        ${s.selo ? `<div style="align-self:flex-end">${balao(fmt(s.selo, pBal), { bg: C.pink, rot: -2, tam: 32, rabo: 'cima-dir' })}</div>` : ''}
      </div>${arroba(C.escuro, H - 84)}</div>`;
  },
  // Capa mural: prints de depoimento espalhados atrás e o título num cartão branco no meio, com estrelas.
  // Campos: prints (até 5), titulo, ts, texto, kicker.
  mural(s, ctx) {
    const pos = [[-60, 90, -8, 520], [560, 60, 7, 520], [-40, 880, 6, 540], [560, 900, -6, 520], [300, 1080, 3, 480]];
    const ps = lista(s.prints).slice(0, 5).map((n, i) => {
      const src = ctx.imgs[n]; if (!src) ctx.faltando.add(n);
      const [x, y, r, w] = pos[i];
      return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;background:#fff;border-radius:22px;padding:18px;box-shadow:0 14px 30px rgba(238,42,138,.25);transform:rotate(${r}deg);z-index:1">${src ? `<img src="${src}" style="display:block;width:100%;border-radius:10px">` : ''}</div>`;
    }).join('');
    return `<div class="ruido" style="position:absolute;inset:0;${pFundo(C.blush)}">${ps}
      <div style="position:absolute;inset:0;background:radial-gradient(60% 40% at 50% 50%,${C.blush}f2 40%,${C.blush}00 100%);z-index:2"></div>
      <div data-area style="position:absolute;left:110px;right:110px;top:360px;bottom:360px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:26px;z-index:3">
        ${s.kicker ? pilula(fmt(s.kicker, pBal), C.pink, '#fff', 'font-size:28px;padding:12px 32px;transform:rotate(-3deg)') : ''}
        <div style="background:#fff;border-radius:40px;padding:44px 50px;box-shadow:0 24px 50px rgba(238,42,138,.3);transform:rotate(-1.5deg)">${pTit(s.titulo, s.ts || 112, C.escuro, 'center')}</div>
        ${s.texto ? `<div style="max-width:760px">${pCorpo(s.texto, 34, C.escuro, 'center', { ...pM, b: 'font-weight:800' })}</div>` : ''}
      </div>
      ${estrela(130, 330, 70, C.pink, -12)}${brilho(860, 330, 64, C.pink, 0)}${estrela(860, 960, 60, C.pessego, 10)}${arroba(C.escuro, H - 84)}</div>`;
  },
  janela(s) {
    return `<div class="ruido" style="position:absolute;inset:0;${pFundo(C.blush)}">
      <div style="position:absolute;left:70px;right:90px;top:140px;bottom:130px;background:#fff;border-radius:28px;transform:rotate(-2deg);border:2px solid ${C.claro};box-shadow:0 20px 50px rgba(238,42,138,.25);z-index:2">
        <div style="position:absolute;left:50%;top:-34px;width:190px;height:62px;margin-left:-95px;background:${C.claro}cc;transform:rotate(3deg)"></div>
        <div style="position:absolute;right:40px;top:34px;display:flex;gap:14px">${[C.claro, C.pessego, C.escuro].map(c => `<div style="width:26px;height:26px;border-radius:50%;background:${c}"></div>`).join('')}</div>
        
        <div data-area style="position:absolute;left:60px;right:60px;top:130px;bottom:60px;display:flex;flex-direction:column;justify-content:center;gap:56px">
          ${pTit(s.titulo, s.ts || 96)}
          ${s.fala ? balao(fmt(s.fala, pBal), { bg: C.pink, rot: -3, tam: 32 }) : ''}
          ${s.texto ? pCorpo(s.texto, 33, C.escuro, 'center') : ''}
        </div>
      </div>
      ${estrela(900, 90, 64, C.pink, 10)}${estrela(60, 1170, 56, C.pessego, -10)}${arroba(C.escuro, H - 84)}</div>`;
  },
  lista(s) {
    return `<div style="position:absolute;inset:0;${QUAD}">
      <div class="ruido" style="position:absolute;left:66px;right:66px;top:48px;bottom:0;background:${C.blush};border-radius:40px 40px 0 0"></div>
      ${estrela(22, 330, 60, C.pink, 0)}
      <div data-area style="position:absolute;left:130px;right:130px;top:130px;bottom:300px;display:flex;flex-direction:column;justify-content:center;gap:40px;z-index:3">
        ${pTit(s.titulo, s.ts || 100)}
        ${s.kicker ? pCorpo(s.kicker, 34) : ''}
        <div style="display:flex;flex-direction:column;gap:24px">
          ${lista(s.itens).map(t => `<div style="display:flex;gap:22px;align-items:flex-start"><svg width="34" height="34" viewBox="0 0 100 100" style="flex:none;margin-top:6px"><path d="M50 4 L62 36 L96 38 L69 59 L79 94 L50 73 L21 94 L31 59 L4 38 L38 36Z" fill="${C.pink}"/></svg>${pCorpo(t, 36)}</div>`).join('')}
        </div>
      </div>
      <div style="position:absolute;inset:0;z-index:2">${abas(H - 260, C.escuro)}</div>${arroba(C.escuro, H - 100)}</div>`;
  },
  legenda(s, ctx) {
    const y = typeof s.y === 'number' ? s.y : { topo: 200, meio: 620, base: 860 }[s.y || 'base'];
    const [e1, e2] = s.emojis || ['🥴', '😵'];
    const linhas = String(s.texto || '').split('\n');
    return `<div style="position:absolute;inset:0;background:${C.escuro}">${img(ctx, s.foto, { pos: s.fotoPos || 'center' })}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25) 0%,rgba(0,0,0,0) 16%)"></div>
      ${topo('#fff', 52)}
      <div data-area style="position:absolute;left:70px;right:70px;top:${y}px;display:flex;justify-content:center">
        <div style="position:relative;text-align:center">
          <div data-corpo style="${TIGHT};font-weight:400;font-size:${s.tam || 46}px;line-height:1.2;letter-spacing:-.04em;color:#fff">${linhas.map(l => `<span style="background:${C.escuro};padding:.02em .3em;border-radius:.2em;${CLONE}">${fmt(l, { b: 'font-weight:800', i: C.blush })}</span>`).join('<br>')}</div>
          <div data-livre style="position:absolute;right:-50px;top:-40px;font-family:'Noto Color Emoji';font-size:58px">${e1}</div>
          <div data-livre style="position:absolute;left:-66px;bottom:-44px;font-family:'Noto Color Emoji';font-size:58px">${e2}</div>
        </div>
      </div></div>`;
  },
  pergunta(s) {
    return `<div class="ruido" style="position:absolute;inset:0;${pFundo()}">${topo(C.escuro)}
      ${estrela(880, 200, 60, C.pink, 10)}${estrela(840, 690, 52, C.pessego, -6)}${brilho(120, 1000, 70, C.pink, 0)}
      <div data-area style="position:absolute;left:110px;right:110px;top:180px;bottom:260px;display:flex;flex-direction:column;justify-content:center;gap:70px">
        ${pTit(s.titulo, s.ts || 118)}
        ${s.texto ? balao(fmt(s.texto, { ...pM, b: 'font-weight:800', i: C.blush }), { bg: C.pink, tam: 36, extra: 'margin-right:60px' }) : ''}
      </div>
      ${arroba(C.escuro, H - 110)}</div>`;
  },
};
SCRAP.texto = SCRAP.janela;
SCRAP.cta = SCRAP.pergunta;

// ================= BLOCOS =================
// Cada slide com uma cor da paleta. Nos fundos fortes, texto branco em faixas translúcidas;
// nos claros, faixas brancas com texto rosa-escuro.
const B = { branco: [PAPEL, false], escuro: [C.escuro, true], pink: [C.pink, true], pessego: [C.pessego, false], claro: [C.claro, false], blush: [C.blush, false] };
const BLOCOS = {};
BLOCOS.capa = BLOCOS.dica = BLOCOS.lista = BLOCOS.cta = BLOCOS.texto = function (s, ctx, c) {
  const [bg, forte] = B[s.cor || c.cor] || B.escuro;
  const tinta = forte ? '#fff' : C.escuro, barra = forte ? 'rgba(255,255,255,.2)' : bg === '#fff' ? C.blush : '#fff';
  const m = { i: forte ? C.blush : C.pink, acc: `color:${forte ? C.blush : C.pink}`, b: 'font-weight:800' };
  const tit = s.titulo ? `<div data-titulo style="${TIGHT};font-weight:700;font-size:${s.ts || (s.tipo === 'capa' ? 98 : 84)}px;line-height:1.14;letter-spacing:-.05em;color:${tinta};text-align:center">${String(s.titulo).split('\n').map(l => `<span style="background:${barra};padding:0 .16em;border-radius:.14em;${CLONE}">${fmt(l, m)}</span>`).join('<br>')}</div>` : '';
  const sub = s.sub ? `<div style="display:flex;justify-content:center"><div data-corpo style="${TIGHT};font-weight:800;font-size:26px;letter-spacing:.12em;text-transform:uppercase;text-align:center;${forte ? 'color:#fff' : `color:#fff;background:${C.escuro};border-radius:999px;padding:8px 26px`}">${fmt(s.sub, m)}</div></div>` : '';
  const caixas = lista(s.caixas).length ? `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px">${lista(s.caixas).map(t => `<div style="background:${bg === '#fff' ? C.blush : '#fff'};color:${C.escuro};border-radius:999px;padding:10px 26px"><div data-corpo style="${TIGHT};font-weight:600;font-size:28px;line-height:1.1;letter-spacing:-.02em;text-align:center">${fmt(t, m)}</div></div>`).join('')}</div>` : '';
  const txt = s.texto ? `<div data-corpo style="${TIGHT};font-weight:500;font-size:30px;line-height:1.24;letter-spacing:-.03em;color:${tinta};text-align:center">${String(s.texto).split('\n').map(l => `<span style="background:${forte ? 'rgba(255,255,255,.14)' : bg === '#fff' ? C.blush : '#fff'};padding:.03em .3em;${CLONE}">${fmt(l, m)}</span>`).join('<br>')}</div>` : '';
  const cols = lista(s.colunas).length ? `<div style="display:flex;justify-content:center;gap:40px">${lista(s.colunas).map(k => `<div style="text-align:center;color:${tinta};background:${barra};border-radius:30px;padding:22px 36px;min-width:300px"><div style="font-family:'Noto Color Emoji';font-size:44px">${k.sim === false ? '❌' : '✅'}</div><div style="${TIGHT};font-weight:800;font-size:30px;letter-spacing:-.02em;margin-top:8px">${esc(k.titulo)}</div><div data-corpo style="${TIGHT};font-weight:500;font-size:24px;margin-top:6px">${esc(k.texto || '')}</div></div>`).join('')}</div>` : '';
  const alt = s.foto ? s.fotoAltura || 420 : 0;
  return `<div style="position:absolute;inset:0;${fundo(bg)}">${topo(tinta)}
    <div data-area style="position:absolute;left:70px;right:70px;top:120px;bottom:${s.foto ? alt + 130 : 140}px;display:flex;flex-direction:column;justify-content:center;gap:26px">
      ${tit}${sub}${caixas}${txt}${cols}
    </div>
    ${s.foto ? `<div style="position:absolute;left:80px;right:80px;bottom:100px;height:${alt}px;border-radius:${Math.round(alt / 2)}px;overflow:hidden;border:8px solid #fff">${img(ctx, s.foto, { pos: s.fotoPos || 'center' })}</div>` : ''}
    ${brilho(940, 150, 56, forte ? '#fff' : C.pink, 0)}${arroba(tinta, H - 76)}
  </div>`;
};

// ================= CAPA COM FOTO (todos os estilos) =================
// Foto dela inteira, sem véu nem filtro, e o texto por cima em blocos brancos (legível sem escurecer a foto).
// Campos: foto, fotoPos, kicker, titulo (\n = nova faixa), texto, y ("base" padrão, "topo", "meio" ou px).
function capaFoto(s, ctx, c) {
  const t = TONS[c.tom] || { bg: C.escuro, dark: C.escuro, light: C.blush, cur: C.pink };
  const y = typeof s.y === 'number' ? s.y : null;
  const lugar = y != null ? `top:${y}px` : s.y === 'topo' ? 'top:170px' : s.y === 'meio' ? 'top:520px' : 'bottom:150px';
  const faixa = l => `<span style="background:#fff;color:${t.dark};padding:.02em .26em .06em;border-radius:.16em;${CLONE}">${fmt(l, { i: t.cur, cursiva: 1.1, b: 'font-weight:900' })}</span>`;
  const al = s.alinhar === 'esquerda' ? 'left' : 'center';
  // fonte "serif": título em serifa dentro de um cartão branco (mais chique).
  if (s.fonte === 'serif') return `<div style="position:absolute;inset:0;background:${t.bg}">${img(ctx, s.foto, { pos: s.fotoPos || 'center' })}
    ${topo('#fff', 52).replace('z-index:6', 'z-index:6;text-shadow:0 1px 8px rgba(0,0,0,.35)')}
    <div data-area style="position:absolute;left:90px;right:90px;${lugar};display:flex;justify-content:center;z-index:3">
      <div style="background:rgba(255,255,255,.96);border-radius:6px;padding:42px 54px 46px;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:${al};box-shadow:0 18px 40px rgba(0,0,0,.18)">
        ${s.kicker ? `<div style="${TIGHT};font-weight:700;font-size:22px;letter-spacing:.24em;text-transform:uppercase;color:${t.bg}">${esc(s.kicker)}</div><div style="width:70px;height:2px;background:${t.bg}"></div>` : ''}
        <div data-titulo style="${SERIF};font-size:${s.ts || 92}px;line-height:1.02;letter-spacing:-.02em;color:${t.dark}">${fmt(s.titulo || '', { i: t.bg, cursiva: 1.15 })}</div>
        ${s.texto ? `<div data-corpo style="${TIGHT};font-weight:500;font-size:28px;line-height:1.3;color:${t.dark}">${fmt(s.texto, { i: t.bg })}</div>` : ''}
      </div></div></div>`;
  return `<div style="position:absolute;inset:0;background:${t.bg}">${img(ctx, s.foto, { pos: s.fotoPos || 'center' })}
    ${topo('#fff', 52).replace('z-index:6', 'z-index:6;text-shadow:0 1px 8px rgba(0,0,0,.35)')}
    <div data-area style="position:absolute;left:70px;right:70px;${lugar};display:flex;flex-direction:column;align-items:${s.alinhar === 'esquerda' ? 'flex-start' : 'center'};gap:22px;z-index:3">
      ${s.kicker ? pilula(fmt(s.kicker), t.bg, '#fff', 'font-size:26px;padding:10px 30px;text-transform:uppercase;letter-spacing:.1em') : ''}
      <div data-titulo style="${TIGHT};font-weight:800;font-size:${s.ts || 84}px;line-height:1.16;letter-spacing:-.045em;text-align:${s.alinhar === 'esquerda' ? 'left' : 'center'}">${String(s.titulo || '').split('\n').map(faixa).join('<br>')}</div>
      ${s.texto ? `<div data-corpo style="${TIGHT};font-weight:600;font-size:30px;line-height:1.2;letter-spacing:-.02em;color:#fff;background:${t.bg};border-radius:999px;padding:12px 30px;text-align:center">${fmt(s.texto, { i: '#fff' })}</div>` : ''}
    </div></div>`;
}


// ================= JÁ CAIU NA OAB (todos os estilos) =================
// Liga o tema do post à 2ª fase de Civil: exames em que o assunto caiu (fonte: padrões FGV, exames 2 a 46).
// Campos: titulo, itens: [{exame: "9º", texto: "peça: ação de alimentos gravídicos"}], texto (dica final).
function oab(s, ctx, c) {
  const t = TONS[c.tom] || { bg: C.escuro, dark: C.escuro, light: C.blush, cur: C.pink };
  return `<div style="position:absolute;inset:0;${QUAD}">${topo(t.dark)}
    <div data-area style="position:absolute;left:90px;right:90px;top:150px;bottom:170px;display:flex;flex-direction:column;justify-content:center;gap:34px">
      <div style="align-self:flex-start">${pilula('Já caiu na OAB · 2ª fase de Civil', t.bg, '#fff', 'font-size:24px;padding:10px 28px;text-transform:uppercase;letter-spacing:.1em')}</div>
      <div data-titulo style="${SERIF};font-size:${s.ts || 76}px;line-height:1.04;letter-spacing:-.02em;color:${t.dark}">${fmt(s.titulo || '', { i: t.bg, cursiva: 1.15 })}</div>
      <div style="display:flex;flex-direction:column;gap:16px">
        ${lista(s.itens).map(k => `<div style="display:flex;align-items:center;gap:26px;background:#fff;border:2px solid ${t.light};border-radius:24px;padding:18px 26px"><div style="flex:none;min-width:120px;text-align:center;background:${t.bg};color:#fff;border-radius:16px;padding:10px 12px;${TIGHT};font-weight:900;font-size:34px;letter-spacing:-.03em">${esc(k.exame)}<div style="font-size:15px;font-weight:700;letter-spacing:.14em">EXAME</div></div><div data-corpo style="${TIGHT};font-weight:500;font-size:29px;line-height:1.25;letter-spacing:-.02em;color:${t.dark}">${fmt(k.texto, { b: 'font-weight:800' })}</div></div>`).join('')}
      </div>
      ${s.texto ? `<div data-corpo style="${TIGHT};font-weight:600;font-size:28px;line-height:1.3;color:${t.dark}">${fmt(s.texto, { b: 'font-weight:800', i: t.bg })}</div>` : ''}
    </div>
    <div style="position:absolute;left:90px;right:90px;bottom:70px;${TIGHT};font-size:18px;letter-spacing:.04em;color:${t.dark};opacity:.75">Fonte: padrões de resposta da FGV, exames 2 a 46.</div></div>`;
}

// ================= CHIQUE =================
// Editorial em rosa vivo (sem cor apagada): tom "framboesa" ou "fucsia" (campo "tom" do post).
// Muito branco, serifa grande, fios finos, uma página cheia de cor na capa e no fim.
const TONS = {
  framboesa: { bg: '#C8175D', dark: '#7A0E38', light: '#FDE6EF', cur: '#F7A8C6' },
  fucsia: { bg: '#EE2A8A', dark: '#850F4C', light: '#FFEAF4', cur: '#FFC0DD' },
};
const qM = t => ({ i: t.bg, cursiva: 1.18, acc: `color:${t.bg}`, b: `font-weight:800;color:${t.dark}`, hl: `background:${t.light};padding:0 .12em` });
const qTit = (x, px, cor, m, al = 'left') => `<div data-titulo style="${SERIF};font-size:${px}px;line-height:1.02;letter-spacing:-.025em;color:${cor};text-align:${al}">${fmt(x, m)}</div>`;
const qCorpo = (x, px, cor, m, al = 'left') => `<div data-corpo style="${TIGHT};font-weight:400;font-size:${px}px;line-height:1.38;letter-spacing:-.01em;color:${cor};text-align:${al}">${fmt(x, m)}</div>`;
const qKicker = (x, cor) => `<div style="${TIGHT};font-weight:700;font-size:22px;letter-spacing:.22em;text-transform:uppercase;color:${cor}">${esc(x)}</div>`;
const qMoldura = cor => `<div style="position:absolute;inset:36px;border:1.5px solid ${cor};pointer-events:none"></div>`;
const qRodape = (cor, n) => `<div style="position:absolute;left:80px;right:80px;bottom:62px;display:flex;justify-content:space-between;align-items:center;${TIGHT};font-size:20px;letter-spacing:.14em;color:${cor};z-index:6"><span style="font-weight:600">${ARROBA.toUpperCase()}</span><span style="flex:1;height:1px;background:${cor};margin:0 24px;opacity:.5"></span><span style="font-weight:800">${n}</span></div>`;
const tom = c => TONS[c.tom] || TONS.framboesa;

const CHIQUE = {
  capa(s, ctx, c) {
    const t = tom(c), m = { ...qM(t), i: t.cur, b: 'font-weight:800;color:#fff' };
    return `<div style="position:absolute;inset:0;background:${t.bg}">${qMoldura('rgba(255,255,255,.55)')}${topo('#fff', 70)}
      <div data-area style="position:absolute;left:100px;right:100px;top:190px;bottom:170px;display:flex;flex-direction:column;justify-content:center;gap:40px">
        ${s.kicker ? qKicker(s.kicker, '#fff') : ''}
        <div style="width:120px;height:3px;background:#fff"></div>
        ${qTit(s.titulo, s.ts || 132, '#fff', m)}
        ${s.texto ? `<div style="max-width:720px">${qCorpo(s.texto, 34, '#fff', m)}</div>` : ''}
      </div>${qRodape('#fff', 'ARRASTA →')}</div>`;
  },
  texto(s, ctx, c) {
    const t = tom(c), m = qM(t);
    return `<div style="position:absolute;inset:0;${QUAD}">${qMoldura(t.bg)}${topo(t.dark, 70)}
      <div data-area style="position:absolute;left:110px;right:110px;top:190px;bottom:170px;display:flex;flex-direction:column;justify-content:center;gap:40px">
        ${s.kicker ? qKicker(s.kicker, t.bg) : ''}
        ${qTit(s.titulo, s.ts || 96, t.dark, m)}
        <div style="width:90px;height:3px;background:${t.bg}"></div>
        ${s.texto ? qCorpo(s.texto, 34, t.dark, m) : ''}
      </div>${qRodape(t.dark, s.pagina || '')}</div>`;
  },
  lista(s, ctx, c) {
    const t = tom(c), m = qM(t);
    return `<div style="position:absolute;inset:0;${QUAD}">${qMoldura(t.bg)}${topo(t.dark, 70)}
      <div data-area style="position:absolute;left:110px;right:110px;top:180px;bottom:170px;display:flex;flex-direction:column;justify-content:center;gap:36px">
        ${s.kicker ? qKicker(s.kicker, t.bg) : ''}
        ${qTit(s.titulo, s.ts || 84, t.dark, m)}
        <div style="border-top:1.5px solid ${t.bg}">
          ${lista(s.itens).map((x, i) => `<div style="display:flex;gap:30px;align-items:baseline;padding:22px 0;border-bottom:1.5px solid ${t.light}"><span style="${SERIF};font-size:44px;color:${t.bg};width:50px;flex:none">${i + 1}</span>${qCorpo(x, 31, t.dark, m)}</div>`).join('')}
        </div>
      </div>${qRodape(t.dark, s.pagina || '')}</div>`;
  },
  // Comparativo em 2 colunas: esquerda (fundo claro) x direita (fundo de cor).
  compara(s, ctx, c) {
    const t = tom(c), m = qM(t), [a, b] = lista(s.colunas);
    const col = (k, forte) => `<div style="flex:1;background:${forte ? t.bg : t.light};padding:40px 36px;display:flex;flex-direction:column;gap:22px">
      <div style="${SERIF};font-size:52px;line-height:1;color:${forte ? '#fff' : t.dark}">${esc(k?.titulo || '')}</div>
      ${lista(k?.itens).map(x => `<div style="border-top:1px solid ${forte ? 'rgba(255,255,255,.5)' : t.bg + '55'};padding-top:16px">${qCorpo(x, 27, forte ? '#fff' : t.dark, forte ? { ...m, b: 'font-weight:800;color:#fff' } : m)}</div>`).join('')}</div>`;
    return `<div style="position:absolute;inset:0;${QUAD}">${topo(t.dark, 70)}
      <div data-area style="position:absolute;left:80px;right:80px;top:150px;bottom:150px;display:flex;flex-direction:column;justify-content:center;gap:40px">
        ${s.kicker ? qKicker(s.kicker, t.bg) : ''}
        ${qTit(s.titulo, s.ts || 80, t.dark, m)}
        <div style="display:flex;gap:18px">${col(a, false)}${col(b, true)}</div>
      </div>${qRodape(t.dark, s.pagina || '')}</div>`;
  },
  destaque(s, ctx, c) {
    const t = tom(c), m = qM(t);
    return `<div style="position:absolute;inset:0;background:${t.light}">${qMoldura(t.bg)}${topo(t.dark, 70)}
      <div data-area style="position:absolute;left:120px;right:120px;top:200px;bottom:190px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:30px">
        <div style="${SERIF};font-size:200px;line-height:.6;color:${t.bg}">“</div>
        ${qTit(s.titulo, s.ts || 88, t.dark, m, 'center')}
        ${s.texto ? qCorpo(s.texto, 30, t.dark, m, 'center') : ''}
      </div>${qRodape(t.dark, s.pagina || '')}</div>`;
  },
  cta(s, ctx, c) {
    const t = tom(c), m = { ...qM(t), i: t.cur, b: 'font-weight:800;color:#fff' };
    return `<div style="position:absolute;inset:0;background:${t.bg}">${qMoldura('rgba(255,255,255,.55)')}${topo('#fff', 70)}
      <div data-area style="position:absolute;left:110px;right:110px;top:200px;bottom:190px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:40px">
        ${s.kicker ? qKicker(s.kicker, '#fff') : ''}
        ${qTit(s.titulo, s.ts || 112, '#fff', m, 'center')}
        ${s.texto ? qCorpo(s.texto, 33, '#fff', m, 'center') : ''}
        ${s.botao ? pilula(fmt(s.botao), '#fff', t.bg, 'font-size:30px;padding:16px 46px;letter-spacing:.06em;text-transform:uppercase') : ''}
      </div>${qRodape('#fff', '')}</div>`;
  },
};


// ================= CAPA DESIGN (família única para todos os estilos) =================
// Mesma grade em todas: moldura fina, etiqueta no alto, título em Gloock com a palavra-chave em cursiva,
// @ e "arrasta" embaixo. Muda só o fundo (fucsia, branco, blush) e o motivo central:
//   "vs" (duas palavras com o selo "ou"), "numero" (número vazado gigante), "disco" (vinil), "selo" (pílula da lei).
const FUNDOS_D = {
  fucsia: { bg: C.escuro, tinta: '#fff', acc: '#FFD3EA', linha: 'rgba(255,255,255,.6)', pil: '#fff', pilT: C.escuro },
  branco: { bg: PAPEL, tinta: C.escuro, acc: C.claro, linha: C.claro, pil: C.escuro, pilT: '#fff' },
  blush: { bg: C.blush, tinta: C.escuro, acc: C.claro, linha: C.claro, pil: C.escuro, pilT: '#fff' },
};
function capaD(s) {
  const f = FUNDOS_D[s.fundo] || FUNDOS_D.fucsia, m = { i: f.acc, cursiva: 1.15, b: 'font-weight:800', hl: `background:${f.pil};color:${f.pilT};padding:0 .14em;border-radius:.12em` };
  const tit = (x, px, al = 'center') => `<div data-titulo style="${SERIF};font-size:${px}px;line-height:1.02;letter-spacing:-.025em;color:${f.tinta};text-align:${al}">${fmt(x, m)}</div>`;
  const sub = s.texto ? `<div style="${TIGHT};font-weight:500;font-size:32px;line-height:1.35;color:${f.tinta};opacity:.92;text-align:center;max-width:760px">${fmt(s.texto, m)}</div>` : '';
  let motivo = '';
  if (s.variante === 'vs') motivo = `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">
      ${tit(s.a, s.ta || 150)}
      <div style="display:flex;align-items:center;gap:26px;width:100%;justify-content:center"><span style="flex:1;max-width:260px;height:1.5px;background:${f.linha}"></span>
        <span style="width:118px;height:118px;border-radius:50%;background:${f.pil};color:${f.pilT};display:flex;align-items:center;justify-content:center;${CURSIVA};font-size:74px;line-height:1;padding-bottom:6px">ou</span>
        <span style="flex:1;max-width:260px;height:1.5px;background:${f.linha}"></span></div>
      ${tit(s.b, s.tb || 150)}</div>`;
  else if (s.variante === 'numero') motivo = `<div style="display:flex;align-items:center;gap:36px">
      <div style="${SERIF};font-size:${s.tn || 460}px;line-height:.78;color:${f.pil};flex:none">${esc(s.numero)}</div>
      <div style="width:2px;align-self:stretch;background:${f.linha}"></div>
      ${tit(s.titulo, s.ts || 96, 'left')}</div>`;
  else if (s.variante === 'disco') motivo = `<div style="display:flex;flex-direction:column;align-items:center;gap:40px">
      <div style="position:relative;width:420px;height:420px;border-radius:50%;background:repeating-radial-gradient(circle,${f.tinta} 0 2px,${f.bg === '#fff' ? C.escuro : '#2a0a1c'} 2px 9px);box-shadow:0 30px 60px rgba(238,42,138,.35)">
        <div style="position:absolute;inset:130px;border-radius:50%;background:${f.bg === C.escuro ? '#fff' : C.escuro};display:flex;align-items:center;justify-content:center;${CURSIVA};font-size:48px;color:${f.bg === C.escuro ? C.escuro : '#fff'}">eras</div>
        <div style="position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;background:${f.bg}"></div></div>
      ${tit(s.titulo, s.ts || 104)}</div>`;
  else motivo = `<div style="display:flex;flex-direction:column;align-items:center;gap:34px">${tit(s.titulo, s.ts || 118)}
      ${s.selo ? `<div style="border:2px solid ${f.tinta};color:${f.tinta};border-radius:999px;padding:12px 34px;${TIGHT};font-weight:700;font-size:26px;letter-spacing:.16em;text-transform:uppercase">${esc(s.selo)}</div>` : ''}</div>`;
  return `<div style="position:absolute;inset:0;${fundo(f.bg)}">
    <div style="position:absolute;inset:40px;border:1.5px solid ${f.linha};border-radius:28px;pointer-events:none"></div>
    ${brilho(92, 92, 46, f.tinta)}${brilho(H > 0 ? 930 : 0, 1150, 34, f.acc, 12)}
    <div style="position:absolute;left:0;right:0;top:96px;display:flex;justify-content:center">${s.kicker ? `<div style="background:${f.pil};color:${f.pilT};border-radius:999px;padding:10px 28px;${TIGHT};font-weight:700;font-size:22px;letter-spacing:.2em;text-transform:uppercase">${esc(s.kicker)}</div>` : ''}</div>
    <div data-area style="position:absolute;left:110px;right:110px;top:190px;bottom:230px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:44px">${motivo}${sub}</div>
    <div style="position:absolute;left:96px;right:96px;bottom:88px;display:flex;justify-content:space-between;align-items:center;${TIGHT};font-size:22px;color:${f.tinta}">
      <span style="font-weight:600;border:1.5px solid ${f.tinta};border-radius:999px;padding:6px 22px">${ARROBA}</span><span style="font-weight:700;letter-spacing:.18em">ARRASTA →</span></div></div>`;
}


// ================= CAPA RETRATO (foto de estúdio inteira) =================
// A foto entra inteira, na proporção original (sem corte nem esticar), num quadro com sombra de cor,
// e o título em Gloock embaixo. Mesma moldura, @ e "arrasta" da capa design. Campos: foto, fundo
// (fucsia, branco, blush), kicker, titulo, texto, ts, fotoLargura (px, padrão 520).
function capaRetrato(s, ctx) {
  const f = FUNDOS_D[s.fundo] || FUNDOS_D.branco, m = { i: f.bg === C.escuro ? '#FFD3EA' : C.pink, cursiva: 1.15, b: 'font-weight:800' };
  const src = s.foto && ctx.imgs[s.foto];
  if (s.foto && !src) ctx.faltando.add(s.foto);
  const L = s.fotoLargura || 520, A = Math.round(L * (s.proporcao || 1.5));
  const sombra = f.bg === C.escuro ? '#FFD3EA' : C.claro;
  return `<div style="position:absolute;inset:0;${fundo(f.bg)}">
    <div style="position:absolute;inset:40px;border:1.5px solid ${f.linha};border-radius:28px;pointer-events:none"></div>
    ${brilho(150, 170, 54, f.bg === C.escuro ? '#fff' : C.pink)}${brilho(880, 560, 38, sombra, 12)}${brilho(905, 640, 22, f.bg === C.escuro ? '#fff' : C.pink)}
    <div style="position:absolute;left:${(W - L) / 2}px;top:${s.fotoY || 92}px;width:${L}px;height:${A}px">
      <div style="position:absolute;inset:0;transform:translate(18px,18px);background:${sombra};border-radius:22px"></div>
      <div style="position:absolute;inset:0;border-radius:22px;overflow:hidden;border:6px solid #fff;background:#fff">${src ? `<img data-foto src="${src}" style="width:100%;height:100%;object-fit:contain;display:block">` : ''}</div>
      ${s.kicker ? `<div style="position:absolute;left:50%;bottom:-24px;transform:translateX(-50%);white-space:nowrap;background:${f.pil};color:${f.pilT};border-radius:999px;padding:10px 28px;${TIGHT};font-weight:700;font-size:22px;letter-spacing:.2em;text-transform:uppercase">${esc(s.kicker)}</div>` : ''}
    </div>
    <div data-area style="position:absolute;left:100px;right:100px;top:${(s.fotoY || 92) + A + 46}px;bottom:150px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;text-align:center">
      <div data-titulo style="${SERIF};font-size:${s.ts || 88}px;line-height:1.02;letter-spacing:-.025em;color:${f.tinta}">${fmt(s.titulo || '', m)}</div>
      ${s.texto ? `<div style="${TIGHT};font-weight:500;font-size:28px;line-height:1.3;color:${f.tinta};opacity:.9">${fmt(s.texto, m)}</div>` : ''}
    </div>
    <div style="position:absolute;left:96px;right:96px;bottom:88px;display:flex;justify-content:space-between;align-items:center;${TIGHT};font-size:22px;color:${f.tinta}">
      <span style="font-weight:600;border:1.5px solid ${f.tinta};border-radius:999px;padding:6px 22px">${ARROBA}</span><span style="font-weight:700;letter-spacing:.18em">ARRASTA →</span></div></div>`;
}

// ================= NOTA (páginas suaves, irmãs da capa design) =================
// Papel e blush alternados, moldura arredondada, número grande em Gloock, a dúvida num cartão branco
// e a dica com o rótulo "como achar". Tipos: item (titulo, fala, texto, rotulo) e pergunta (titulo, texto, botao).
const VINHO = '#850F4C';
const nM = { i: C.pink, cursiva: 1.15, acc: `color:${C.pink}`, b: `font-weight:800;color:${C.pink}` };
const nRodape = (cor, dir) => `<div style="position:absolute;left:96px;right:96px;bottom:88px;display:flex;justify-content:space-between;align-items:center;${TIGHT};font-size:22px;color:${cor}">
  <span style="font-weight:600;border:1.5px solid ${cor};border-radius:999px;padding:6px 22px">${ARROBA}</span><span style="font-weight:700;letter-spacing:.18em">${dir}</span></div>`;
const NOTA = {
  item(s, ctx, c) {
    const tot = (c.slides || []).filter(x => x.tipo === 'item').length;
    const par = s.numero % 2 === 0, bg = par ? C.blush : PAPEL;
    return `<div style="position:absolute;inset:0;${fundo(bg)}">
      <div style="position:absolute;inset:40px;border:1.5px solid ${C.claro};border-radius:28px;pointer-events:none"></div>
      ${brilho(905, 120, 44, C.pink, 8)}
      <div style="position:absolute;left:110px;top:118px;display:flex;align-items:flex-end;gap:26px">
        <div style="${SERIF};font-size:210px;line-height:.78;color:${C.pink}">${dois(s.numero)}</div>
        <div style="padding-bottom:8px;${TIGHT};font-weight:700;font-size:22px;letter-spacing:.22em;text-transform:uppercase;color:${VINHO};line-height:1.6">${esc(s.rotulo || 'pra achar no Código')}<br><span style="color:${C.pink}">${s.numero} de ${tot}</span></div>
      </div>
      <div data-area style="position:absolute;left:110px;right:110px;top:330px;bottom:180px;display:flex;flex-direction:column;justify-content:center;gap:70px">
        <div data-titulo style="${SERIF};font-size:${s.ts || 136}px;line-height:1;letter-spacing:-.025em;color:${VINHO}">${fmt(s.titulo, nM)}</div>
        ${s.fala ? `<div style="position:relative;margin-top:14px;background:#fff;border-radius:28px;padding:52px 48px 44px;box-shadow:0 14px 34px rgba(238,42,138,.10)">
          <div style="position:absolute;left:36px;top:-30px;background:${C.pink};color:#fff;border-radius:999px;padding:4px 26px 10px;${CURSIVA};font-size:44px;line-height:1">a dúvida</div>
          <div data-corpo style="${TIGHT};font-weight:500;font-style:italic;font-size:40px;line-height:1.3;letter-spacing:-.015em;color:${VINHO}">${fmt(s.fala, nM)}</div></div>` : ''}
        ${s.texto ? `<div style="display:flex;gap:28px;align-items:stretch">
          <div style="flex:none;width:4px;border-radius:4px;background:${C.pink}"></div>
          <div style="display:flex;flex-direction:column;gap:12px">
            <div style="${TIGHT};font-weight:800;font-size:24px;letter-spacing:.22em;text-transform:uppercase;color:${C.pink}">${esc(s.dica || 'como achar')}</div>
            <div data-corpo style="${TIGHT};font-weight:500;font-size:40px;line-height:1.3;letter-spacing:-.015em;color:${VINHO}">${fmt(s.texto, nM)}</div></div></div>` : ''}
      </div>${nRodape(VINHO, s.numero < tot ? 'ARRASTA →' : '')}</div>`;
  },
  pergunta(s) {
    const m = { i: '#FFD3EA', cursiva: 1.15, acc: 'color:#FFD3EA', b: 'font-weight:800;color:#fff' };
    return `<div style="position:absolute;inset:0;background:${C.escuro}">
      <div style="position:absolute;inset:40px;border:1.5px solid rgba(255,255,255,.6);border-radius:28px;pointer-events:none"></div>
      ${brilho(150, 170, 54, '#fff')}${brilho(860, 1010, 40, '#FFD3EA', 12)}
      <div data-area style="position:absolute;left:120px;right:120px;top:200px;bottom:200px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:44px">
        <div data-titulo style="${SERIF};font-size:${s.ts || 104}px;line-height:1.02;letter-spacing:-.025em;color:#fff">${fmt(s.titulo, m)}</div>
        <div style="width:120px;height:2px;background:rgba(255,255,255,.7)"></div>
        ${s.texto ? `<div data-corpo style="${TIGHT};font-weight:500;font-size:34px;line-height:1.36;color:#fff;max-width:780px">${fmt(s.texto, m)}</div>` : ''}
        ${pilula(fmt(s.botao || 'comenta aqui ↓'), '#fff', C.escuro, 'font-size:28px;padding:14px 40px;letter-spacing:.06em;text-transform:uppercase')}
      </div>${nRodape('#fff', '')}</div>`;
  },
};


// ================= CAPA ÍNDICE (estilo da página de lista do Carrossel Diva) =================
// Papel quadriculado, nome no alto, título pesado em tinta escura com {rosa} e ==caixa roxa tracejada==,
// lista numerada com fios tracejados (prévia do carrossel), linha fina e @ / ARRASTA. Campos: kicker,
// titulo, ts, itens ("a → b" põe o b em roxo), contagem (números no lugar de 1, 2, 3), texto.
const TINTA = '#1B1B1B', ROXO = '#7A2CC7';
const iM = { acc: `color:${C.pink}`, i: C.pink, cursiva: 1.1, b: 'font-weight:800', hl: `background:${ROXO};color:#fff;padding:0 .1em;outline:3px dashed rgba(0,0,0,.55);outline-offset:-2px` };
const iTit = (t, px, cor = TINTA, al = 'left') => `<div data-titulo style="${TIGHT};font-weight:900;font-size:${px}px;line-height:1.02;text-transform:uppercase;letter-spacing:-.045em;color:${cor};text-align:${al}">${fmt(t, iM)}</div>`;
const iNome = (cor = '#555') => `<div style="position:absolute;left:0;right:0;top:72px;text-align:center;${TIGHT};font-weight:800;font-size:24px;letter-spacing:.24em;color:${cor};z-index:6">EDUARDA CARACIOLO</div>`;
const iLinhas = (itens, contagem, px = 32) => `<div style="border-top:2.5px dashed ${TINTA}">${lista(itens).map((x, i) => {
  const [a, b] = String(x).split('→').map(y => y.trim());
  return `<div style="display:flex;align-items:center;gap:30px;padding:20px 0;border-bottom:2.5px dashed ${TINTA}"><span style="${TIGHT};font-weight:900;font-size:58px;line-height:1;letter-spacing:-.04em;color:${C.pink};width:76px;flex:none">${contagem ? esc(contagem[i] ?? '') : dois(i + 1)}</span><div data-corpo style="${TIGHT};font-weight:500;font-size:${px}px;line-height:1.22;letter-spacing:-.02em;color:${TINTA}">${fmt(a, { b: 'font-weight:800' })}${b ? ` <span style="color:${C.pink}">→</span> <b style="font-weight:800;color:${ROXO}">${fmt(b, { b: 'font-weight:900' })}</b>` : ''}</div></div>`;
}).join('')}</div>`;
const iRodape = (dir = 'ARRASTA →') => `<div style="position:absolute;left:96px;right:96px;bottom:80px;display:flex;justify-content:space-between;align-items:center;${TIGHT};font-size:22px;color:${TINTA};z-index:6">
  <span style="font-weight:700">${ARROBA}</span><span style="font-weight:800;letter-spacing:.18em;color:${C.pink}">${dir}</span></div>`;
function capaIndice(s) {
  return `<div style="position:absolute;inset:0;${QUAD}">${iNome()}
    <div data-area style="position:absolute;left:100px;right:100px;top:170px;bottom:170px;display:flex;flex-direction:column;justify-content:center;gap:40px">
      ${s.kicker ? `<div style="align-self:flex-start;border:2.5px dashed ${C.pink};color:${C.pink};border-radius:999px;padding:8px 26px;${TIGHT};font-weight:800;font-size:24px;letter-spacing:.14em;text-transform:uppercase">${esc(s.kicker)}</div>` : ''}
      ${iTit(s.titulo, s.ts || 120)}
      ${lista(s.itens).length ? iLinhas(s.itens, s.contagem, s.tl || 32) : ''}
      ${s.texto ? `<div data-corpo style="${TIGHT};font-weight:500;font-size:32px;line-height:1.3;letter-spacing:-.02em;color:${TINTA}">${fmt(s.texto, { b: `font-weight:800;color:${C.pink}` })}</div>` : ''}
    </div>${brilho(900, 150, 60, C.pink, 8)}${iRodape()}</div>`;
}

// ================= CAPA NOVA (3 layouts) =================
// layout "destaque": fúcsia, título enorme em caixa-alta com a 2ª linha em cursiva, recorte dela à direita e número vazado.
// layout "clean": papel liso, tipografia grande em Gloock com a palavra de contraste em contorno, selos desenhados (sem emoji).
// layout "calendario": degradê orquídea → blush, folha de calendário grande inclinada, recorte dela e título à esquerda.
// Campos: layout, kicker, linha1, linha2 (cursiva), texto, foto (recorte PNG), numero, a, b, mes, dia, nota.
function capaNova(s, ctx) {
  const src = s.foto && ctx.imgs[s.foto];
  if (s.foto && !src) ctx.faltando.add(s.foto);
  const pe = (cor, borda) => `<div style="position:absolute;left:84px;right:84px;bottom:70px;display:flex;justify-content:space-between;align-items:center;${TIGHT};font-size:22px;color:${cor};z-index:6">
      <span style="font-weight:600;border:1.5px solid ${borda || cor};border-radius:999px;padding:6px 22px">${ARROBA}</span><span style="font-weight:700;letter-spacing:.18em">ARRASTA →</span></div>`;
  const pilula = (t, bg, cor) => t ? `<div style="display:inline-block;background:${bg};color:${cor};border-radius:999px;padding:10px 26px;${TIGHT};font-weight:800;font-size:22px;letter-spacing:.2em;text-transform:uppercase">${esc(t)}</div>` : '';
  const grao = `<div style="position:absolute;inset:0;opacity:.22;mix-blend-mode:overlay;background-image:url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E&quot;)"></div>`;
  if (s.layout === 'destaque') {
    return `<div style="position:absolute;inset:0;background:radial-gradient(120% 90% at 85% 100%,#F29AD8 0%,#EE2A8A 55%,#D81B78 100%)">${grao}
      ${s.numero ? `<div style="position:absolute;right:-30px;top:120px;${TIGHT};font-weight:900;font-size:760px;line-height:.8;letter-spacing:-.06em;color:transparent;-webkit-text-stroke:3px rgba(255,255,255,.45)">${esc(s.numero)}</div>` : ''}
      ${src ? `<img data-foto src="${src}" style="position:absolute;right:${s.fotoX ?? -170}px;bottom:0;height:${s.fotoH || 900}px;filter:drop-shadow(0 30px 50px rgba(120,0,60,.35));z-index:2">` : ''}
      <div style="position:absolute;left:84px;top:96px;right:84px;z-index:3">${pilula(s.kicker, '#fff', C.pink)}
        <div data-titulo style="${TIGHT};font-weight:900;font-size:${s.ts || 150}px;line-height:.86;letter-spacing:-.05em;text-transform:uppercase;color:#fff;margin-top:34px;max-width:${s.largura || 640}px">${fmt(s.linha1 || '', { b: 'font-weight:900;color:#FDEAF4' })}</div>
        <div style="${CURSIVA};font-size:${s.tc || 168}px;line-height:.9;color:#FDEAF4;margin-top:6px;transform:rotate(-4deg);transform-origin:left;text-shadow:0 8px 24px rgba(120,0,60,.35)">${esc(s.linha2 || '')}</div>
        ${s.texto ? `<div style="${TIGHT};font-weight:600;font-size:32px;line-height:1.3;color:#fff;max-width:${s.textoLargura || 380}px;margin-top:40px">${fmt(s.texto, { b: 'font-weight:800' })}</div>` : ''}</div>
      ${pe('#fff')}</div>`;
  }
  if (s.layout === 'clean') {
    const selo = (ok) => `<span style="display:inline-flex;width:92px;height:92px;border-radius:50%;background:${ok ? C.pink : '#fff'};border:4px solid ${C.pink};align-items:center;justify-content:center;flex:none"><svg viewBox="0 0 24 24" width="44">${ok ? `<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="${C.pink}" stroke-width="3.4" stroke-linecap="round"/>`}</svg></span>`;
    return `<div style="position:absolute;inset:0;background:${PAPEL}">
      <div style="position:absolute;left:0;right:0;bottom:0;height:430px;background:#FDEAF4"></div>
      <div style="position:absolute;left:84px;top:96px;right:84px;display:flex;justify-content:space-between;align-items:center">${pilula(s.kicker, C.pink, '#fff')}<span style="${CURSIVA};font-size:56px;color:${C.pink}">${esc(s.nota || '')}</span></div>
      <div data-area style="position:absolute;left:84px;right:84px;top:250px;display:flex;flex-direction:column;gap:6px">
        <div style="display:flex;align-items:center;gap:34px">${selo(false)}<div data-titulo style="${SERIF};font-size:${s.ts || 230}px;line-height:.95;letter-spacing:-.03em;color:${C.pink}">${esc(s.a)}</div></div>
        <div style="${CURSIVA};font-size:110px;line-height:1;color:#1E1A1C;margin:4px 0 4px 130px">ou</div>
        <div style="display:flex;align-items:center;gap:34px">${selo(true)}<div style="${SERIF};font-size:${s.ts || 230}px;line-height:.95;letter-spacing:-.03em;color:transparent;-webkit-text-stroke:3px ${C.pink}">${esc(s.b)}</div></div></div>
      <div style="position:absolute;left:84px;right:84px;bottom:190px;${TIGHT};font-weight:600;font-size:40px;line-height:1.25;color:#1E1A1C;letter-spacing:-.02em">${fmt(s.texto || '', { b: `font-weight:800;color:${C.pink}` })}</div>
      ${pe('#1E1A1C', 'rgba(30,26,28,.4)')}</div>`;
  }
  // calendario
  return `<div style="position:absolute;inset:0;background:linear-gradient(165deg,#F29AD8 0%,#F7B9E0 45%,#FDEAF4 100%)">${grao}
    <div style="position:absolute;right:70px;top:${s.calY || 470}px;width:400px;transform:rotate(7deg);background:#fff;border-radius:40px;overflow:hidden;box-shadow:0 40px 70px rgba(200,20,110,.3);text-align:center;z-index:1">
      <div style="background:${C.pink};color:#fff;${TIGHT};font-weight:800;font-size:46px;letter-spacing:.3em;padding:26px 0 22px">${esc(s.mes || '')}</div>
      <div style="${SERIF};font-size:260px;line-height:1.05;color:#1E1A1C;padding:10px 0 0">${esc(s.dia || '')}</div>
      <div style="${CURSIVA};font-size:64px;color:${C.pink};padding:0 0 34px">${esc(s.nota || '')}</div></div>
    ${src ? `<img data-foto src="${src}" style="position:absolute;left:-140px;bottom:0;height:${s.fotoH || 820}px;filter:drop-shadow(0 30px 40px rgba(160,0,80,.25));z-index:2">` : ''}
    <div style="position:absolute;left:84px;top:96px;right:84px;z-index:3">${pilula(s.kicker, '#1E1A1C', '#fff')}
      <div data-titulo style="${TIGHT};font-weight:900;font-size:${s.ts || 120}px;line-height:.88;letter-spacing:-.05em;text-transform:uppercase;color:#1E1A1C;margin-top:30px;max-width:${s.largura || 900}px">${fmt(s.linha1 || '', { b: `font-weight:900;color:${C.pink}` })}</div>
      <div style="${CURSIVA};font-size:${s.tc || 120}px;line-height:.9;color:${C.pink};margin-top:8px;transform:rotate(-4deg);transform-origin:left">${esc(s.linha2 || '')}</div></div>
    ${s.texto ? `<div style="position:absolute;right:84px;bottom:170px;width:420px;background:#fff;border-radius:26px;padding:24px 28px;${TIGHT};font-weight:600;font-size:28px;line-height:1.3;color:#1E1A1C;box-shadow:0 20px 40px rgba(200,20,110,.18);z-index:3">${fmt(s.texto, { b: `font-weight:800;color:${C.pink}` })}</div>` : ''}
    ${pe('#1E1A1C', 'rgba(30,26,28,.4)')}</div>`;
}

// ================= CAPA DIÁRIO (a fórmula das capas que funcionam no Diário Constitucional, nas cores da Eduarda) =================
// Foto no alto sem nada sobre o rosto; embaixo, bloco de texto com hierarquia: linha de etiqueta ("— KICKER"),
// pré-título curto e título grande em 2–3 linhas, a última em destaque. layout: "recorte" (recorte PNG sobre fúcsia,
// número vazado atrás), "quadro" (foto num quadro com borda deslocada, número/símbolo vazado ao fundo) ou "bloco"
// (foto inteira e bloco sólido no canto de baixo). Campos: kicker, pre, titulo (linhas; a última sai em destaque),
// foto, fotoPos, fantasma, ts, fundo ("blush"|"papel"), extra (pílula pequena no bloco).
function capaDiario(s, ctx) {
  const src = s.foto && ctx.imgs[s.foto];
  if (s.foto && !src) ctx.faltando.add(s.foto);
  const linhas = lista(s.titulo);
  const tit = (cor, dest) => `<div data-titulo style="${TIGHT};font-weight:900;font-size:${s.ts || 118}px;line-height:.9;letter-spacing:-.045em;text-transform:uppercase;color:${cor}">${linhas.map((l, i) => i === linhas.length - 1 ? `<span style="color:${dest}">${fmt(l)}</span>` : fmt(l)).join('<br>')}</div>`;
  const kick = cor => `<div style="display:flex;align-items:center;gap:16px;${TIGHT};font-weight:800;font-size:22px;letter-spacing:.22em;text-transform:uppercase;color:${cor}"><span style="width:44px;height:3px;background:${cor}"></span>${esc(s.kicker || '')}</div>`;
  const pre = cor => s.pre ? `<div style="${SERIF};font-size:44px;line-height:1.1;color:${cor};margin:14px 0 10px">${fmt(s.pre)}</div>` : '';
  const arroba = cor => `<div style="position:absolute;right:84px;bottom:56px;${TIGHT};font-weight:600;font-size:22px;letter-spacing:.06em;color:${cor};z-index:6">${ARROBA}</div>`;
  if (s.layout === 'recorte') {
    return `<div style="position:absolute;inset:0;background:radial-gradient(90% 70% at 50% 25%,#F29AD8 0%,#EE2A8A 60%,#C8176E 100%)">
      ${s.fantasma ? `<div style="position:absolute;left:0;right:0;top:20px;text-align:center;${TIGHT};font-weight:900;font-size:900px;line-height:.85;color:transparent;-webkit-text-stroke:3px rgba(255,255,255,.4)">${esc(s.fantasma)}</div>` : ''}
      ${src ? `<img data-foto src="${src}" style="position:absolute;left:50%;top:${s.fotoY ?? 30}px;height:${s.fotoH || 1010}px;transform:translateX(-50%);filter:drop-shadow(0 26px 40px rgba(120,0,60,.35))">` : ''}
      <div style="position:absolute;left:0;right:0;bottom:0;height:640px;background:linear-gradient(180deg,rgba(150,10,80,0) 0%,rgba(150,10,80,.82) 45%,#8E0C4E 100%)"></div>
      <div data-area style="position:absolute;left:84px;right:84px;bottom:${s.base || 120}px;z-index:4">${kick('#FDEAF4')}${pre('#fff')}${tit('#fff', '#F7B9E0')}</div>
      ${arroba('rgba(255,255,255,.85)')}</div>`;
  }
  if (s.layout === 'quadro') {
    const bg = s.fundo === 'papel' ? PAPEL : '#FDEAF4';
    return `<div style="position:absolute;inset:0;background:${bg}">
      ${s.fantasma ? `<div style="position:absolute;left:30px;top:-40px;${SERIF};font-size:760px;line-height:1;color:transparent;-webkit-text-stroke:2.5px rgba(238,42,138,.28)">${esc(s.fantasma)}</div>` : ''}
      <div style="position:absolute;right:110px;top:${s.fotoY ?? 100}px;width:${s.fotoW || 560}px;height:${s.fotoH2 || 640}px">
        <div style="position:absolute;inset:0;transform:translate(26px,26px);border:3px solid ${C.pink}"></div>
        <div style="position:absolute;inset:0;overflow:hidden;background:#222">${src ? `<img data-foto src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:${esc(s.fotoPos || 'center 30%')};transform:scale(${s.zoom || 1});transform-origin:${esc(s.zoomOrigem || s.fotoPos || 'center')}">` : ''}</div></div>
      <div data-area style="position:absolute;left:84px;right:84px;bottom:${s.base || 120}px">${kick(C.pink)}${pre('#1E1A1C')}${tit('#1E1A1C', C.pink)}</div>
      ${arroba('#1E1A1C')}</div>`;
  }
  // bloco
  return `<div style="position:absolute;inset:0;background:#1E1A1C">
    ${src ? `<img data-foto src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.fotoPos || 'center')};transform:${s.espelhar ? 'scaleX(-1) ' : ''}scale(${s.zoom || 1});transform-origin:${esc(s.zoomOrigem || 'center')}">` : ''}
    <div style="position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(180deg,rgba(30,26,28,0),rgba(30,26,28,.55))"></div>
    <div data-area style="position:absolute;left:44px;bottom:${s.base || 110}px;width:${s.blocoW || 700}px;background:${C.pink};padding:40px 44px 46px;box-shadow:0 30px 60px rgba(60,0,30,.35)">
      ${kick('#FDEAF4')}${pre('#fff')}${tit('#fff', '#FDEAF4')}
      ${s.extra ? `<div style="display:inline-block;margin-top:22px;background:#fff;color:${C.pink};border-radius:999px;padding:10px 24px;${TIGHT};font-weight:800;font-size:24px;letter-spacing:.06em">${esc(s.extra)}</div>` : ''}</div>
    ${arroba('#fff')}</div>`;
}

const ESTILOS = { trend: TREND, studio: STUDIO, scrap: SCRAP, blocos: BLOCOS, chique: CHIQUE, nota: NOTA };

export function renderCarrossel(c) {
  const estilo = ESTILOS[c.estilo] || TREND;
  const ctx = { imgs: c._imgs || {}, faltando: new Set() };
  const avisos = [];
  if (!ESTILOS[c.estilo]) avisos.push(`estilo "${c.estilo}" não existe (${Object.keys(ESTILOS).join(', ')}); usei trend`);
  let n = 0;
  const slides = (c.slides || []).map((s, i) => {
    const f = s.tipo === 'capaNova' ? capaNova : s.tipo === 'capaDiario' ? capaDiario : s.tipo === 'capaIndice' ? capaIndice : s.tipo === 'capaD' ? capaD : s.tipo === 'capaRetrato' ? capaRetrato : s.tipo === 'capaFoto' ? capaFoto : s.tipo === 'oab' ? oab : estilo[s.tipo];
    ctx.slide = s;
    if (!f) { avisos.push(`slide ${i + 1}: tipo "${s.tipo}" não existe no estilo ${c.estilo} (${Object.keys(estilo).join(', ')})`); return ''; }
    if (s.tipo === 'item' && s.numero == null) s = { ...s, numero: ++n };
    return `<div id="slide-${i + 1}" style="position:absolute;left:${i * W}px;top:0;width:${W}px;height:${H}px;overflow:hidden">${f(s, ctx, c)}</div>`;
  });
  ctx.faltando.forEach(nome => avisos.push(`foto não encontrada: ${nome} (coloque em fotos/ ou imagens/)`));
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="${FONTES}" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;-webkit-font-smoothing:antialiased}
.ruido::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:5;opacity:.45;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .25 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}</style>
</head><body><div id="painel" style="position:relative;width:${slides.length * W}px;height:${H}px">${slides.join('\n')}</div></body></html>`;
  return { html, total: slides.length, avisos };
}
