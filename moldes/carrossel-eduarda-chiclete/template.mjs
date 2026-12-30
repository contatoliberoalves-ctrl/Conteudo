// Carrossel Eduarda Chiclete: identidade nova da Eduarda Caraciolo (rosa chiclete, vinho-amora e creme),
// a mesma do site. Papel quadriculado, títulos Inter Tight 800 bem apertados, asterisco gordo, selo-estrela,
// molduras de seleção com alças, cards com sombra sólida e microtexto em Space Mono.
// Cada slide: 1080×1350. Cabeçalho (nome · selo-estrela · Direito Civil) e rodapé (@ · página) em todos.

const FONTES = 'https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,500&family=Space+Mono:wght@400;700&family=Caveat:wght@700&family=Noto+Color+Emoji&display=swap';
export const COR = { rosa: '#FF8AC6', rosa2: '#E9529A', vinho: '#6B1236', amora: '#8E1F4E', creme: '#F8EDE6', blush: '#FFD3E7', tinta: '#2B0D1A', branco: '#FFF7F2' };
const ARROBA = '@eduardacaraciolo';

// fundos: base do título, do texto, do destaque {x} e do quadriculado
const FUNDOS = {
  creme: { bg: COR.creme, tit: COR.vinho, txt: COR.tinta, hl: COR.rosa, el: COR.rosa, card: COR.vinho, grade: 'rgba(107,18,54,.07)', cab: COR.tinta },
  blush: { bg: COR.blush, tit: COR.vinho, txt: COR.tinta, hl: COR.rosa2, el: COR.rosa2, card: COR.vinho, grade: 'rgba(107,18,54,.08)', cab: COR.tinta },
  rosa: { bg: COR.rosa, tit: COR.branco, txt: COR.tinta, hl: COR.vinho, el: COR.vinho, card: COR.vinho, grade: 'rgba(255,255,255,.22)', cab: COR.tinta },
  vinho: { bg: COR.vinho, tit: COR.branco, txt: COR.branco, hl: COR.rosa, el: COR.rosa, card: COR.rosa, grade: 'rgba(255,255,255,.07)', cab: COR.branco },
};
const ESTRELA = 'polygon(50% 0%,58% 9.8%,69.1% 3.8%,72.8% 15.9%,85.4% 14.6%,84.1% 27.2%,96.2% 30.9%,90.2% 42%,100% 50%,90.2% 58%,96.2% 69.1%,84.1% 72.8%,85.4% 85.4%,72.8% 84.1%,69.1% 96.2%,58% 90.2%,50% 100%,42% 90.2%,30.9% 96.2%,27.2% 84.1%,14.6% 85.4%,15.9% 72.8%,3.8% 69.1%,9.8% 58%,0% 50%,9.8% 42%,3.8% 30.9%,15.9% 27.2%,14.6% 14.6%,27.2% 15.9%,30.9% 3.8%,42% 9.8%)';
const NUVEM = (() => { const p = []; for (let i = 0; i < 360; i += 4) { const r = i * Math.PI / 180, R = 47 + 3.2 * Math.abs(Math.sin(r * 5)); p.push(`${(50 + R * Math.cos(r)).toFixed(1)}% ${(50 + R * Math.sin(r)).toFixed(1)}%`); } return `polygon(${p.join(',')})`; })();

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const ast = (cor = 'currentColor', cls = '') => `<svg class="ast ${cls}" viewBox="0 0 100 100" aria-hidden="true">${[0, 45, 90, 135].map(r => `<rect x="40" y="3" width="20" height="94" rx="10" fill="${cor}" transform="rotate(${r} 50 50)"/>`).join('')}</svg>`;
// marcação: **negrito**, {destaque na cor do fundo}, *cursiva*, __sublinhado__, (*) asterisco, \n quebra
export const fmt = s => esc(String(s ?? '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/ +$/gm, ''))
  .replace(/\(\*\)/g, '<i class="astx">' + ast() + '</i>')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\{(.+?)\}/g, '<span class="hl">$1</span>')
  .replace(/__(.+?)__/g, '<u>$1</u>')
  .replace(/\*(.+?)\*/g, '<em class="cur">$1</em>')
  .replace(/\n/g, '<br>');
const plano = s => String(s ?? '').replace(/\(\*\)|\*\*|[{}*_]|\n/g, ' ').replace(/\s+/g, ' ').trim();
const ic = {
  casa: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', lupa: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  mais: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>', cor: '<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  com: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>', env: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>', salvar: '<path d="M6 3h12v18l-6-5-6 5z"/>',
};
const svg = (k, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic[k]}</svg>`;
const barraIG = () => `<div class="barra-ig">${['casa', 'lupa', 'mais', 'cor', 'user'].map(k => svg(k)).join('')}</div>`;

// área com ajuste automático: título (data-titulo) e corpo (data-corpo)
let TS_FIXO = false, ALT = 1350;
const semEmoji = s => String(s ?? '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/ +\n/g, '\n').trim();
const tit = (t, px, cls = '') => t ? `<h1 class="tit ${cls}" data-titulo ${TS_FIXO ? 'data-fixo' : ''} style="font-size:${px}px">${fmt(semEmoji(t))}</h1>` : '';
const par = (t, cls = 'txt') => t ? `<p class="${cls}" data-corpo>${fmt(t)}</p>` : '';
const sel = (t, cls = '') => t ? `<div class="sel ${cls}"><i></i><i></i><i></i><i></i><p data-corpo>${fmt(t)}</p></div>` : '';
const sob = t => t ? `<p class="sob">${ast()}${esc(t)}</p>` : '';
const micro = (t, cls) => { const s = plano(t); return s ? `<div class="micro ${cls}" data-livre aria-hidden="true">${Array(14).fill(esc(s)).join(' ')}</div>` : ''; };
const foto = (src, cls = '', s = {}) => src
  ? `<div class="foto ${cls} ${s.duotom ? 'duo' : ''} ${s.contain ? 'contem' : ''}"><img src="${src}" style="object-position:${s.fotoPos || '50% 25%'}"></div>`
  : `<div class="foto ${cls} vazia"><span>foto</span></div>`;

// Foto da Eduarda com recorte (fotos/recorte-*.png): ela recortada no canto, sobre um selo-estrela, com o título
// em cima e o texto numa moldura de seleção ao lado (referências 3, 8, 15). Sem recorte (cena de filme, lugar):
// janela de programa com barra de título, a foto inteira com borda e o texto dentro (referência 16).
// Nunca há texto em cima de rosto: título e texto ficam em áreas separadas da foto.
// Foto da Eduarda (só as aprovadas em retratos.py): retrato 4:5 enquadrado pelo rosto, reto, numa moldura branca
// com sombra sólida e alças de seleção (referência 3). Título em cima, texto numa moldura ao lado. Nada de recorte,
// nada torto, nada de selo atrás. Fotos de estúdio vêm em duotom vinho → rosa. Cenas de filme e lugares sem ela
// entram na janela de programa (referência 16).
function fotoLayout(s, f, imgs, ehCapa) {
  const lado = s.fotoLado === 'esq' ? 'esq' : 'dir', caixa = s.texto || s.kicker;
  const est = s.estiloFoto, P = imgs['#p:' + s.foto], O = imgs['#o:' + s.foto], info = imgs['#info:' + s.foto];
  // ela recortada ao lado do título, como em "Seja bem-vinda!" (referência 21)
  // ela recortada ao lado do título, como em "Seja bem-vinda!" (referência 21). Kicker, título e caixa tracejada
  // ficam juntos, num bloco só, do lado oposto ao dela (nada de texto solto no topo e título lá embaixo).
  if (est === 'pessoa' && P) return `<div class="ps-blocos"><i></i><i></i></div>${ast(COR.rosa, 'ps-ast')}
    <img class="ps-img ${s.fotoLado === 'esq' ? 'esq' : ''}" src="${P}" style="${s.alturaPessoa ? `height:${s.alturaPessoa}px;bottom:${s.baixoPessoa ?? -40}px` : ''}">
    <div class="area ps-tit ${s.fotoLado === 'esq' ? 'esq' : ''}" data-area>${sel(s.kicker, 'k')}${tit(s.titulo, s.ts || 136)}${par(s.sub, 'txt ps-sub')}
      ${s.texto ? `<div class="tracejado ps-box">${ast(COR.vinho, 'tr-ast')}<p data-corpo>${fmt(s.texto)}</p></div>` : ''}</div>`;
  // ela grande no centro, título branco em cima do corpo, nunca do rosto (referência 22, "Eu sou a Dani")
  if (est === 'apresenta' && P) return `${ast(COR.rosa, 'ap-ast')}<div class="ap-cores"><i></i><i></i><i></i></div>${micro(s.titulo, 'ap-micro')}
    <img class="ap-img" src="${P}">
    <div class="area ap-tit" data-area>${tit(s.titulo, s.ts || 130)}${s.selo2 ? `<span class="ap-selo">${fmt(s.selo2)}</span>` : ''}</div>
    ${s.texto ? `<div class="tracejado ap-box">${ast(COR.vinho, 'tr-ast')}<p data-corpo>${fmt(s.texto)}</p>${svg('seta', 'ap-seta')}</div>` : ''}`;
  // a foto inteira de fundo, sem filtro, com degradê vinho embaixo e o texto em cima do degradê
  if (est === 'fundo' && s.fotoCena && imgs['#c:' + s.foto]) return `<div class="fd-foto"><img src="${imgs['#c:' + s.foto]}" style="object-position:50% 50%"></div><div class="fd-veu"></div>
      <div class="area fd" data-area>${sel(s.kicker, 'k')}${tit(s.titulo, s.ts || 130)}${par(s.texto, 'txt grande')}</div>`;
  if (est === 'fundo' && O) {
    let pos = '50% 30%';
    if (info?.rosto && info?.dim) { const [W, H] = info.dim, h = 1080 * H / W, alvo = (s.rostoAlto ?? 0.26) * ALT;
      const top = Math.min(0, Math.max(ALT - h, alvo - info.rosto[1] * h)); pos = `${(info.rosto[0] * 100).toFixed(0)}% ${h > ALT ? (-top / (h - ALT) * 100).toFixed(0) : 50}%`; }
    return `<div class="fd-foto"><img src="${O}" style="object-position:${s.fotoPos || pos}"></div><div class="fd-veu"></div>
      <div class="area fd" data-area>${sel(s.kicker, 'k')}${tit(s.titulo, s.ts || 130)}${par(s.texto, 'txt grande')}</div>`;
  }
  if (imgs['#ed:' + s.foto]) return `<div class="area rt-tit" data-area>${s.texto && s.kicker ? sel(s.kicker, 'k') : ''}${tit(s.titulo, s.ts || (ehCapa ? 140 : 116))}</div>
    <div class="rt-foto ${lado}"><img src="${f}"><i></i><i></i><i></i><i></i></div>
    ${caixa ? `<div class="area rt-txt ${lado}" data-area>${sel(caixa, 'cheio')}</div>` : ''}`;
  const nome = (s.janela || (s.foto || 'foto').replace(/\.\w+$/, '').replace(/^(eduarda|filme)-/, '')) + '.png';
  return `<div class="janela"><div class="jt"><span>${esc(nome)}</span><i></i><i></i><i></i></div>
    <div class="area jn" data-area>${sel(s.kicker, 'k centro')}${tit(s.titulo, s.ts || (ehCapa ? 124 : 104), 'centro')}
      <div class="jf">${foto(f, 'moldura', s)}${s.legendaFoto ? `<span class="etq-filme">${fmt(s.legendaFoto)}</span>` : ''}</div>
      ${par(s.texto, 'txt centro')}</div></div>`;
}

function corpo(s, c, imgs, n, total, avisos) {
  TS_FIXO = !!s.ts;
  const t = s.tipo || 'texto';
  const F = k => s[k] ? (imgs[s[k]] || (avisos.push(`slide ${n}: falta a foto ${s[k]}`), '')) : null;
  switch (t) {
    case 'capa': {
      const f = F('foto');
      if (f !== null) return fotoLayout(s, f, imgs, true);
      // manchete (referências 2, 6, 9, 11): título gigante centralizado em duas cores, moldura de seleção em cima, objeto embaixo
      const obj = s.a && s.b ? `<div class="duo-cards capa-cards">${[s.a, s.b].map((x, k) => `<div class="card c${k}"><span class="pts">•••</span><p data-corpo><span>${fmt(x)}</span></p>${barraIG()}</div>`).join('')}</div>` : '';
      return `<div class="area capa manchete ${obj ? 'com-obj' : ''}" data-area>${sel(s.kicker, 'k centro')}${tit(s.titulo, s.ts || 150, 'centro')}${s.itens ? `<ul class="itens">${s.itens.map(i => `<li>${ast()}<p data-corpo>${fmt(i)}</p></li>`).join('')}</ul>` : ''}${par(s.texto, 'txt grande centro')}${s.botao ? sel(s.botao, 'cheio centro') : ''}${obj}</div>
        ${micro(s.titulo, 'm1')}${micro(s.titulo, 'm2')}`;
    }
    case 'texto':
      return `<div class="area texto ${s.centro ? 'centro' : ''}" data-area>${sel(s.kicker, 'k' + (s.centro ? ' centro' : ''))}${tit(s.titulo, s.ts || 108)}${(s.paragrafos || [s.texto]).filter(Boolean).map(p => par(p)).join('')}${sel(s.nota, s.notaCheia ? 'cheio' : '')}</div>`;
    case 'lista':
      return `<div class="area lista ${(s.itens || []).length >= 4 && (s.itens || []).every(i => i.length < 28) ? 'duas' : ''}" data-area>${sel(s.kicker, 'k')}${tit(s.titulo, s.ts || 104)}${par(s.texto)}
        <ul class="itens">${(s.itens || []).map(i => `<li>${ast()}<p data-corpo>${fmt(i)}</p></li>`).join('')}</ul>${sel(s.nota, 'cheio')}</div>`;
    case 'cards':
      return `<div class="area cards" data-area>${sob(s.kicker)}${tit(s.titulo, s.ts || 104)}
        <div class="duo-cards">${[s.a, s.b].map((x, k) => `<div class="card c${k}"><span class="pts">•••</span><p data-corpo><span>${fmt(x)}</span></p>${barraIG()}</div>`).join('')}</div>${par(s.texto)}</div>`;
    case 'passos': {
      const it = s.itens || [];
      return `<div class="area passos" data-area>${sob(s.kicker)}${tit(s.titulo, s.ts || 110)}${par(s.texto, 'txt centro')}
        <div class="zig n${it.length}">${it.map((x, k) => `<div class="pz ${k % 2 ? 'b' : 'a'}"><span class="num">${k + 1}</span><b data-corpo>${fmt(x)}</b></div>`).join('')}
        <svg class="linha" viewBox="0 0 ${(it.length - 1) * 100 || 1} 100" preserveAspectRatio="none"><polyline points="${it.map((_, k) => `${k * 100},${k % 2 ? 100 : 0}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke"/></svg></div>
        ${sel(s.nota, 'cheio')}</div>`;
    }
    case 'item':
      return `<div class="area item" data-area><div class="item-top"><span class="est est-num"><span>${esc(s.numero ?? n - 1)}</span></span>${sob(s.kicker)}</div>
        ${tit(s.titulo, s.ts || 150, 'centro')}${s.fala ? `<div class="bal" data-corpo>${svg('user', 'ico-b')}${fmt(s.fala)}</div>` : ''}${s.texto ? sel(s.texto, 'centro' + (n % 2 ? ' cheio' : '')) : ''}${s.tags ? `<div class="tags">${s.tags.map(x => `<span>${fmt(x)}</span>`).join('')}</div>` : ''}
        ${s.dica ? `<div class="dica"><span class="rot">${ast()}${esc(s.rotulo || 'dica')}</span><p data-corpo>${fmt(s.dica)}</p></div>` : ''}</div>`;
    case 'caso':
      return `<div class="area caso" data-area><div class="item-top"><span class="est est-num"><span>${esc(s.numero ?? n - 1)}</span></span><p class="sob">${ast()}caso ${esc(s.numero ?? '')}${s.area ? ` · ${esc(s.area)}` : ''}</p></div>
        <div class="folha"><p class="txt" data-corpo style="font-size:${s.tc || 52}px">${fmt(s.texto)}</p></div>
        <div class="barra-perg">${ast()}<b data-corpo>${fmt(s.pergunta || 'Qual a medida judicial cabível?')}</b></div></div>`;
    case 'gabarito':
      return `<div class="area gabarito" data-area>${sel(s.kicker || 'Gabarito', 'k')}${tit(s.titulo, s.ts || 104)}
        <ol class="gab">${(s.itens || []).map((x, k) => `<li><span class="n">${String(k + 1 + (s.inicio || 0)).padStart(2, '0')}</span><p data-corpo>${fmt(x)}</p></li>`).join('')}</ol>${par(s.texto)}</div>`;
    case 'pergunta':
      return `<div class="area pergunta" data-area>${sob(s.kicker)}${tit(s.titulo, s.ts || 96)}
        <div class="chat"><div class="msg dela"><span class="quem">${esc(s.quem || 'aluna')}</span><p data-corpo>${fmt(s.fala)}</p></div>
        ${s.resposta ? `<div class="msg minha"><span class="quem">Eduarda</span><p data-corpo>${fmt(s.resposta)}</p></div>` : ''}${s.nota ? `<div class="nota-dm"><s>${esc(s.nota[0])}</s>${ast()}<b>${esc(s.nota[1])}</b></div>` : ''}</div>${par(s.texto)}</div>`;
    case 'dado':
      return `<div class="area dado" data-area>${sob(s.kicker)}<div class="numero" data-titulo style="font-size:${s.tn || 250}px">${fmt(s.numero)}</div>${tit(s.titulo, s.ts || 64)}${par(s.texto)}${s.fonte ? `<p class="fonte">${fmt(s.fonte)}</p>` : ''}</div>`;
    case 'foto': {
      const f = F('foto');
      return `<div class="area foto-s" data-area>${tit(s.titulo, s.ts || 72)}<div class="foto-g">${foto(f, 'moldura grande' + (s.fotoLargo ? ' largo' : ''), s)}</div>${sel(s.legenda, 'cheio leg')}</div>`;
    }
    case 'fotoCheia':
      return fotoLayout(s, F('foto'), imgs, false);
    case 'filme': {
      // cena de filme (ou foto) num quadro inclinado com fita e etiqueta; texto ao lado ou embaixo
      const f = F('foto');
      return `<div class="area filme ${s.lado ? 'lado' : ''}" data-area>${sob(s.kicker)}${tit(s.titulo, s.ts || 92)}
        <div class="quadro-filme"><div class="fita"></div>${foto(f, '', s)}${s.legendaFoto ? `<span class="etq-filme">${fmt(s.legendaFoto)}</span>` : ''}</div>${par(s.texto)}${sel(s.nota, 'cheio')}</div>`;
    }
    case 'tira': {
      // tira de cabine de fotos (2 ou 3 fotos com etiqueta) à direita; título e texto à esquerda, numa nuvem opcional
      const fs = (s.fotos || []).map((x, k) => ({ src: imgs[x.foto] || (avisos.push(`slide ${n}: falta a foto ${x.foto}`), ''), x, k }));
      return `${s.nuvem !== false ? '<div class="nuvem"></div>' : ''}<div class="area tira-txt" data-area>${sob(s.kicker)}${tit(s.titulo, s.ts || 96)}${par(s.texto)}</div>
        <div class="tira"><div class="tira-in">${fs.map(({ src, x }) => `<div class="tq">${foto(src, '', x)}${x.rotulo ? `<span class="etq-tira">${fmt(x.rotulo)}</span>` : ''}<span class="cor">${ast()}</span></div>`).join('')}</div></div>`;
    }
    case 'trio': {
      // três fotos lado a lado com as alças de seleção entre elas; título em cima e texto embaixo
      const fs = (s.fotos || []).slice(0, 3).map(x => ({ src: imgs[x.foto] || (avisos.push(`slide ${n}: falta a foto ${x.foto}`), ''), x }));
      return `<div class="area trio-cima" data-area>${sob(s.kicker)}${tit(s.titulo, s.ts || 104)}</div>
        <div class="trio">${fs.map(({ src, x }) => `<div class="tr">${foto(src, s.duotom ? 'duo' : '', { ...x, duotom: s.duotom })}${x.rotulo ? `<span class="etq-trio">${fmt(x.rotulo)}</span>` : ''}</div>`).join('')}<i></i><i></i><i></i><i></i></div>
        <div class="area trio-baixo" data-area>${par(s.texto, 'txt centro')}</div>`;
    }
    case 'pasta':
      // pasta de arquivo vinho com clipe (referências 15 e 19): título dentro e itens com asterisco
      return `<div class="pasta-obj"><div class="aba"></div><div class="clipe"></div></div><div class="area pasta" data-area>${sel(s.kicker, 'k')}${tit(s.titulo, s.ts || 120)}${par(s.texto)}
        ${s.itens ? `<ul class="itens">${s.itens.map(i => `<li>${ast()}<p data-corpo>${fmt(i)}</p></li>`).join('')}</ul>` : ''}${sel(s.nota, 'cheio')}</div>`;
    case 'celular':
      // título enorme à esquerda e celular rosa inclinado com a frase dentro (referência 7)
      return `<div class="area cel-tit" data-area>${sel(s.kicker, 'k')}${tit(s.titulo, s.ts || 140)}${par(s.texto)}</div>
        <div class="celular"><div class="cel-tela"><div class="cel-av">${[0, 1, 2, 3].map(() => '<i></i>').join('')}</div><div class="area cel-in" data-area><p class="cel-frase" data-corpo${s.tf ? ` style="font-size:${s.tf}px"` : ''}>${fmt(s.frase)}</p></div>
        <div class="cel-ic">${['cor', 'com', 'env'].map(k => svg(k)).join('')}<span></span>${svg('salvar')}</div></div></div>`;
    case 'ficha': {
      // crachá/ficha presa por clipe, com foto 3×4 e campos preenchidos (referência 12)
      const f = F('foto');
      return `<div class="area fi-tit" data-area>${tit(s.titulo, s.ts || 120, 'centro')}</div>
        <div class="ficha"><span class="fi-clipe"></span><span class="fi-barra"></span>
          <div class="fi-foto">${f ? `<img src="${f}">` : ''}</div>
          <div class="fi-campos">${(s.campos || []).map(([k, v]) => `<p><small>${esc(k)}:</small> ${k.toLowerCase().startsWith('assin') ? `<em class="fi-ass">${esc(v)}</em>` : `<b>${fmt(v)}</b>`}</p>`).join('')}</div></div>
        <div class="area fi-txt" data-area>${par(s.texto, 'txt grande centro')}</div>`;
    }
    case 'nativo': {
      // foto dela ocupando a tela, sem filtro, com texto no estilo nativo do Instagram (faixas brancas arredondadas)
      const O = imgs['#o:' + s.foto], info = imgs['#info:' + s.foto];
      if (!O) { avisos.push(`slide ${n}: foto não aprovada ou ausente (${s.foto})`); return ''; }
      let pos = '50% 30%';
      if (info?.rosto && info?.dim) { const [W, H] = info.dim, h = 1080 * H / W, alvo = (s.rostoAlto ?? 0.24) * ALT;
        const top = Math.min(0, Math.max(ALT - h, alvo - info.rosto[1] * h)); pos = `${(info.rosto[0] * 100).toFixed(0)}% ${h > ALT ? (-top / (h - ALT) * 100).toFixed(0) : 50}%`; }
      const lado = s.alinhar || 'centro';
      return `<div class="fd-foto"><img src="${O}" style="object-position:${s.fotoPos || pos}"></div><div class="nt-veu"></div>
        <div class="area nt ${lado}" data-area>${s.titulo ? `<p class="nt-t" data-corpo><span>${fmt(semEmoji(s.titulo))}</span></p>` : ''}${(s.linhas || []).map(l => `<p class="nt-l" data-corpo><span>${fmt(l)}</span></p>`).join('')}</div>`;
    }
    case 'story': {
      // story 1080×1920: área segura entre 300 e 1560 px; "espaco" deixa um vão livre para a figurinha do Instagram
      const O = s.foto ? imgs['#o:' + s.foto] : null, info = s.foto ? imgs['#info:' + s.foto] : null;
      let fundo = '';
      if (O) { let pos = '50% 30%'; if (info?.rosto && info?.dim) { const [W, H] = info.dim, h = 1080 * H / W, alvo = (s.rostoAlto ?? 0.25) * ALT;
        const top = Math.min(0, Math.max(ALT - h, alvo - info.rosto[1] * h)); pos = `${(info.rosto[0] * 100).toFixed(0)}% ${h > ALT ? (-top / (h - ALT) * 100).toFixed(0) : 50}%`; }
        fundo = `<div class="fd-foto"><img src="${O}" style="object-position:${pos}"></div><div class="st-veu"></div>`; }
      return `${fundo}<div class="area st ${O ? 'com-foto' : ''} ${s.alto ? 'alto' : ''}" data-area>${sel(s.kicker, 'k centro')}${tit(s.titulo, s.ts || 130, 'centro')}${par(s.texto, 'txt grande centro')}
        ${s.itens ? `<div class="st-itens">${s.itens.map(i => `<p data-corpo>${fmt(i)}</p>`).join('')}</div>` : ''}${s.espaco ? `<div class="st-vao" style="height:${s.espaco}px"></div>` : ''}${s.nota ? sel(s.nota, 'cheio centro') : ''}</div>
        <p class="st-arroba">@eduardacaraciolo</p>`;
    }
    case 'mapa': {
      // mapa mental: nó central (asterisco) e 4 a 6 ramos ligados por linhas; cada ramo é um card com título e 1 a 3 linhas
      const R = (s.ramos || []).slice(0, 6), W = 912, H = s.alturaMapa || 800, seis = R.length > 4;
      const cw = seis ? 330 : 360, fr = seis ? [0.13, 0.5, 0.87] : [0.2, 0.8];
      const pos = R.map((_, k) => ({ x: k % 2 ? W - cw : 0, y: H * fr[Math.floor(k / 2)] }));
      if (R.length === 5) pos[4] = { x: (W - cw) / 2, y: H * 0.87 };
      const cx = W / 2, cy = R.length === 5 ? H * 0.4 : H / 2;
      const linhas = pos.map(p => `<path d="M${cx} ${cy} C ${cx} ${p.y}, ${cx} ${p.y}, ${p.x < cx ? p.x + cw - 10 : p.x + 10} ${p.y}"/>`).join('');
      return `<div class="area mapa-cima" data-area>${sel(s.kicker, 'k')}${tit(s.titulo, s.ts || 96)}</div>
        <div class="mapa" style="height:${H}px"><svg class="mp-lin" viewBox="0 0 ${W} ${H}">${linhas}</svg>
          ${R.map((r, k) => `<div class="mp-card c${k % 3} ${k % 2 ? 'dir' : 'esq'}" style="left:${pos[k].x}px;top:${pos[k].y}px;width:${cw}px"><h4>${fmt(r.titulo)}</h4>${(r.itens || []).map(i => `<p>${fmt(i)}</p>`).join('')}</div>`).join('')}
          <div class="mp-centro" style="left:${cx}px;top:${cy}px">${ast(COR.rosa, 'mp-ast')}<span>${fmt(s.centro)}</span></div></div>`;
    }
    case 'compara':
      return `<div class="area compara" data-area>${sob(s.kicker)}${tit(s.titulo, s.ts || 100)}
        <div class="cols">${[s.a, s.b].map((x, k) => `<div class="col c${k}"><h3>${fmt(x?.titulo)}</h3><ul>${(x?.itens || []).map(i => `<li data-corpo>${fmt(i)}</li>`).join('')}</ul></div>`).join('<span class="est est-vs"><span>vs</span></span>')}</div>${par(s.texto)}</div>`;
    case 'destaque':
      return `<div class="area destaque" data-area>${ast(FUNDOS[s.fundo || 'vinho'].el, 'ast-gde')}${tit(s.titulo, s.ts || 96)}${par(s.texto, 'txt grande')}</div>`;
    case 'cta': {
      const f = F('foto');
      return `<div class="area cta ${f !== null ? 'com-f' : ''}" data-area>${sel(s.kicker, 'k')}${tit(s.titulo, s.ts || 124)}${par(s.texto, 'txt grande')}${sel(s.botao || 'Salva e manda pra amiga que vai fazer a OAB!', 'cheio botao')}
        <div class="acoes-ig">${['cor', 'com', 'env'].map(k => svg(k)).join('')}<span></span>${svg('salvar')}</div></div>
        ${f !== null ? `<div class="rt-foto cta-rt"><img src="${f}"><i></i><i></i><i></i><i></i></div>` : ''}`;
    }
    default:
      avisos.push(`slide ${n}: tipo "${t}" não existe`);
      return '';
  }
}

export function renderCarrossel(c) {
  ALT = c.formato === 'story' ? 1920 : 1350;
  const imgs = c._imgs || {}, avisos = [];
  const total = c.slides.length;
  const slides = c.slides.map((s, i) => {
    const n = i + 1, fundo = s.fundo || (s.tipo === 'capa' ? 'rosa' : s.tipo === 'cta' ? 'vinho' : 'creme');
    if (!FUNDOS[fundo]) avisos.push(`slide ${n}: fundo "${fundo}" não existe (creme, blush, rosa, vinho)`);
    const f = FUNDOS[fundo] || FUNDOS.creme;
    const estilo = `--bg:${f.bg};--tit:${f.tit};--txt:${f.txt};--hl:${f.hl};--el:${f.el};--card:${f.card};--grade:${f.grade};--cab:${f.cab}`;
    const temR = ['pessoa', 'apresenta', 'fundo'].includes(s.estiloFoto) && s.foto && imgs['#p:' + s.foto] !== undefined;
    return `<section id="slide-${n}" class="slide f-${fundo} t-${s.tipo || 'texto'} ${temR ? 'tem-r' : ''} ${s.estiloFoto ? 'ef-' + s.estiloFoto : ''}" style="left:${i * 1080}px;${estilo}">
      <header class="cab"><p>Eduarda Caraciolo${c.semCargo ? '' : '<b>Advogada · Civil e ECA</b>'}</p><span class="est est-cab"><span>${esc(s.selo || c.selo || 'OAB')}</span></span>${c.semArea ? '<p class="dir"></p>' : '<p class="dir">Direito Civil<b>para a OAB</b></p>'}</header>
      ${corpo(s, c, imgs, n, total, avisos)}
      <footer class="rod"><b>${ARROBA}</b><span>${n < total ? `arrasta ${svg('seta', 'ico-s')}` : (c.semSalva ? '' : 'salva este post')}</span></footer>
    </section>`;
  }).join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>${CSS}</style></head>
<body class="${c.formato === 'story' ? 'story' : ''}" style="width:${total * 1080}px">${slides}</body></html>`;
  return { html, total, avisos, altura: ALT };
}

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
body{height:1350px;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;-webkit-font-smoothing:antialiased}
.slide{position:absolute;top:0;width:1080px;height:1350px;overflow:hidden;color:var(--txt);
  background:linear-gradient(var(--grade) 1.5px,transparent 1.5px) 0 0/54px 54px,linear-gradient(90deg,var(--grade) 1.5px,transparent 1.5px) 0 0/54px 54px,var(--bg)}
.slide::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.22;mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .4 0 0 0 0 .1 0 0 0 0 .2 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.ast{width:1em;height:1em;display:inline-block;flex:none}
.astx{display:inline-block;width:.62em;height:.62em;vertical-align:.04em;margin:0 .04em;color:var(--el)}.astx .ast{width:100%;height:100%}
.f-rosa .astx{color:var(--hl)}
b{font-weight:800}.hl{color:var(--hl)}u{text-decoration-thickness:3px;text-underline-offset:6px}
.cur{font:700 1.15em/0.8 Caveat,cursive;color:var(--hl);letter-spacing:0}
/* cabeçalho e rodapé */
.cab{position:absolute;left:64px;right:64px;top:46px;display:flex;justify-content:space-between;align-items:center;color:var(--cab);font-size:19px;line-height:1.05;z-index:3}
.cab p{width:300px}.cab p b{display:block;font-weight:700}.cab .dir{text-align:right}
.est{display:grid;place-items:center;clip-path:${ESTRELA};text-align:center;font-weight:800;letter-spacing:-.03em;line-height:1}
.est-cab{width:78px;height:78px;background:var(--el);color:var(--bg);font-size:17px}
.f-rosa .est-cab{background:var(--hl);color:${COR.rosa}}
.rod{position:absolute;left:64px;right:64px;bottom:44px;display:flex;align-items:center;gap:18px;color:var(--cab);font-size:19px;z-index:3}
.rod b{font-weight:800}.rod span{margin-left:auto;display:flex;align-items:center;gap:8px;font:700 15px 'Space Mono',monospace;letter-spacing:.08em;text-transform:uppercase}
.rod em{font:700 15px 'Space Mono',monospace;font-style:normal;opacity:.7}.ico-s{width:20px;height:20px}
/* área de conteúdo */
.area{position:absolute;left:84px;right:84px;top:170px;bottom:120px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:2}
.tit{color:var(--tit);font-weight:800;letter-spacing:-.042em;word-spacing:.04em;line-height:.92;text-wrap:balance}
.tit.centro{text-align:center}
.tit b{font-weight:900}
.txt{font-size:39px;line-height:1.25;letter-spacing:-.015em;color:var(--txt)}
.txt.grande{font-size:43px}.txt.centro{text-align:center}
.sob{display:flex;align-items:center;gap:12px;font:700 27px 'Space Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--tit)}
.sob .ast{width:24px;height:24px;color:var(--el)}.f-rosa .sob .ast{color:var(--hl)}
/* moldura de seleção */
.sel{position:relative;align-self:flex-start;border:2.5px solid var(--sc,${COR.vinho});background:var(--sf,#fff);padding:20px 30px;color:${COR.tinta};max-width:100%}
.sel>i{position:absolute;width:16px;height:16px;background:var(--sc,${COR.vinho})}
.sel>i:nth-child(1){left:-9px;top:-9px}.sel>i:nth-child(2){right:-9px;top:-9px}.sel>i:nth-child(3){left:-9px;bottom:-9px}.sel>i:nth-child(4){right:-9px;bottom:-9px}
.sel p{font-size:37px;line-height:1.22;letter-spacing:-.02em}
.sel.k p{font-size:34px}
.sel.cheio{--sf:${COR.vinho};--sc:${COR.vinho};color:${COR.branco};transform:rotate(-1.2deg)}
.sel.cheio .hl,.sel.cheio .astx{color:${COR.rosa}}
.f-vinho .sel.cheio{--sf:${COR.rosa};--sc:${COR.rosa};color:${COR.tinta}}.f-vinho .sel.cheio .hl,.f-vinho .sel.cheio .astx{color:${COR.vinho}}
.f-vinho .sel:not(.cheio){--sc:${COR.rosa};--sf:transparent;color:${COR.branco}}
.f-rosa .sel:not(.cheio){--sf:${COR.branco}}
/* microtexto e decoração */
.micro{position:absolute;width:250px;font:400 15px/1.25 'Space Mono',monospace;letter-spacing:.05em;color:var(--tit);opacity:.22;overflow:hidden;height:330px;z-index:1}
.micro.m1{right:-40px;top:610px}.micro.m2{left:-70px;bottom:150px}
.deco{position:absolute;z-index:1}
.deco.d1{width:170px;height:170px;left:520px;bottom:150px;transform:rotate(12deg)}
.deco.d2{width:150px;height:150px;right:70px;bottom:130px;transform:rotate(14deg)}
.deco.d4{width:190px;height:190px;right:-40px;bottom:-30px;transform:rotate(-10deg);opacity:.95}
.deco.d3{width:130px;height:130px;left:430px;bottom:120px;transform:rotate(-8deg)}
/* fotos */
.foto{overflow:hidden;background:${COR.blush};position:relative}
.foto img{width:100%;height:100%;object-fit:cover;display:block}
.foto.duo img{filter:grayscale(1) contrast(1.08) brightness(1.06)}
.foto.duo::after{content:"";position:absolute;inset:0;background:${COR.rosa};mix-blend-mode:multiply;opacity:.6}
.foto.vazia{display:grid;place-items:center;font:700 22px 'Space Mono',monospace;color:${COR.vinho};opacity:.5}
.moldura{border:6px solid ${COR.branco};box-shadow:14px 14px 0 var(--card)}
/* capa */
.capa{justify-content:center}
.capa .tit{text-wrap:balance}
.capa-f{top:180px;bottom:auto;height:560px;justify-content:flex-start}
.capa-foto{position:absolute;right:64px;bottom:120px;width:470px;height:560px;z-index:2}
.capa-foto .foto{width:100%;height:100%}
.t-capa .capa-f .txt{max-width:430px}
.capa-f:has(.txt){height:auto;bottom:120px}
.capa-f .txt{margin-top:auto;max-width:440px}
.est-foto{position:absolute;left:-60px;top:-50px;width:130px;height:130px;background:${COR.vinho};color:${COR.branco};font-size:24px;padding:20px}
.f-vinho .est-foto{background:${COR.rosa};color:${COR.vinho}}
/* texto e lista */
.texto{gap:34px}
.itens{list-style:none;display:grid;gap:28px}
.itens li{display:flex;gap:20px;align-items:flex-start}
.itens li>.ast{width:42px;height:42px;margin-top:3px;color:var(--el)}
.f-rosa .itens li>.ast{color:var(--hl)}
.itens p{font-size:42px;line-height:1.24;letter-spacing:-.015em}
/* cards duplos */
.duo-cards{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:10px}
.card{border-radius:30px;padding:30px 30px 26px;display:flex;flex-direction:column;gap:16px;min-height:480px}
.card.c0{background:${COR.rosa};color:${COR.tinta};transform:rotate(-3deg)}
.card.c1{background:${COR.vinho};color:${COR.branco};transform:rotate(3deg)}
.f-rosa .card.c0{background:${COR.branco}}.f-vinho .card.c1{background:${COR.branco};color:${COR.tinta}}
.card.c1 .hl{color:${COR.rosa}}.card.c0 .hl{color:${COR.vinho}}.f-vinho .card.c1 .hl{color:${COR.rosa2}}
.card .pts{font-size:40px;line-height:.4;text-align:center;letter-spacing:4px;font-weight:900}
.card p{font-size:44px;line-height:1.04;letter-spacing:-.045em;text-align:center;flex:1;display:flex;align-items:center;justify-content:center}
.barra-ig{display:flex;justify-content:space-around;opacity:.9}.barra-ig .ico{width:34px;height:34px}
/* passos em zigue-zague */
.zig{position:relative;height:330px;margin:10px 0;color:var(--el)}
.f-rosa .zig{color:${COR.branco}}
.zig .linha{position:absolute;left:110px;top:46px;height:150px;width:calc(100% - 220px);z-index:0}
.pz{position:absolute;display:flex;flex-direction:column;align-items:center;gap:12px;width:220px;margin-left:-110px;z-index:1}
.pz.a{top:0}.pz.b{top:150px}
.num{width:92px;height:92px;border-radius:50%;background:${COR.branco};color:${COR.vinho};border:4px solid currentColor;display:grid;place-items:center;font:800 50px 'Inter Tight';letter-spacing:-.04em}
.f-rosa .num{border-color:${COR.branco}}
.pz b{font-size:40px;letter-spacing:-.04em;color:var(--txt);text-align:center;line-height:1.02}
${[2, 3, 4, 5].map(k => Array.from({ length: k }, (_, j) => `.zig.n${k} .pz:nth-child(${j + 1}){left:calc(110px + (100% - 220px) * ${j}/${k - 1})}`).join('')).join('')}
/* item, caso */
.item-top{display:flex;align-items:center;gap:22px}
.est-num{width:140px;height:140px;background:var(--el);color:var(--bg);font-size:54px;flex:none}
.f-rosa .est-num{background:var(--hl);color:${COR.rosa}}
.bal{position:relative;align-self:flex-start;background:#fff;color:${COR.tinta};border-radius:30px 30px 30px 6px;padding:26px 32px 26px 88px;font-size:38px;line-height:1.22;box-shadow:8px 8px 0 var(--card);max-width:92%}
.ico-b{position:absolute;left:28px;top:28px;width:42px;height:42px;color:${COR.rosa2}}
.dica{background:var(--card);color:${COR.branco};border-radius:26px;padding:26px 30px;transform:rotate(-1deg)}
.f-vinho .dica{color:${COR.tinta}}
.dica .rot{display:flex;align-items:center;gap:10px;font:700 18px 'Space Mono',monospace;letter-spacing:.12em;text-transform:uppercase;margin-bottom:10px}
.dica .rot .ast{width:22px;height:22px;color:${COR.rosa}}.f-vinho .dica .rot .ast{color:${COR.vinho}}
.dica p{font-size:37px;line-height:1.24}.dica .hl{color:${COR.rosa}}.f-vinho .dica .hl{color:${COR.vinho}}
.folha{background:#fff;border:2.5px solid ${COR.vinho};border-radius:24px;padding:34px 38px;box-shadow:12px 12px 0 var(--card);color:${COR.tinta}}
.folha .txt{color:${COR.tinta};text-align:justify;hyphens:auto}
.barra-perg{display:flex;align-items:center;gap:16px;background:${COR.vinho};color:${COR.branco};padding:22px 28px;transform:rotate(-1deg);align-self:flex-start}
.f-vinho .barra-perg{background:${COR.rosa};color:${COR.tinta}}
.barra-perg .ast{width:32px;height:32px;color:${COR.rosa}}.f-vinho .barra-perg .ast{color:${COR.vinho}}
.barra-perg b{font-size:38px;letter-spacing:-.03em}
/* gabarito */
.gab{list-style:none;display:grid;gap:0}
.gab li{display:flex;gap:24px;align-items:center;padding:22px 0;border-bottom:2.5px dashed var(--tit)}
.gab li:last-child{border-bottom:0}
.gab .n{flex:none;font:700 28px 'Space Mono',monospace;background:var(--el);color:var(--bg);padding:6px 12px}
.f-rosa .gab .n{background:${COR.vinho};color:${COR.branco}}
.gab p{font-size:38px;line-height:1.2;letter-spacing:-.02em}
/* chat */
.chat{display:grid;gap:26px}
.msg{max-width:88%;padding:28px 34px 30px;border-radius:32px;font-size:39px;line-height:1.22;letter-spacing:-.02em;position:relative}
.msg .quem{display:block;font:700 16px 'Space Mono',monospace;letter-spacing:.12em;text-transform:uppercase;opacity:.75;margin-bottom:8px}
.msg.dela{background:#fff;color:${COR.tinta};border-radius:32px 32px 32px 8px;box-shadow:8px 8px 0 var(--card)}
.msg.minha{justify-self:end;background:${COR.vinho};color:${COR.branco};border-radius:32px 32px 8px 32px;box-shadow:8px 8px 0 ${COR.rosa}}
.f-vinho .msg.minha{background:${COR.rosa};color:${COR.tinta};box-shadow:8px 8px 0 ${COR.branco}}
.msg.minha .hl{color:${COR.rosa}}.f-vinho .msg.minha .hl{color:${COR.vinho}}
/* etiquetas e nota do chat */
.tags{display:flex;flex-wrap:wrap;gap:12px}.tags span{font:700 20px 'Space Mono',monospace;letter-spacing:.04em;text-transform:uppercase;border:2.5px solid var(--tit);color:var(--tit);padding:8px 16px;border-radius:999px}
.nota-dm{display:flex;align-items:center;gap:22px;justify-self:end;font:900 76px 'Inter Tight';letter-spacing:-.05em;color:var(--tit)}.nota-dm s{opacity:.45;text-decoration-thickness:6px}.nota-dm b{color:var(--hl)}.nota-dm .ast{width:46px;height:46px;color:var(--el)}
/* dado */
.dado{gap:20px}
.numero{font-weight:900;letter-spacing:-.07em;line-height:.85;color:var(--hl)}
.fonte{font:400 18px 'Space Mono',monospace;opacity:.75}
/* foto inteira */
.foto-s{justify-content:flex-start;gap:34px}
.foto-g{flex:1;min-height:0;display:flex;justify-content:center}
.foto.grande{height:100%;aspect-ratio:4/5;max-width:100%}
.sel.leg{align-self:center;text-align:center}

/* fotoCheia */
.fc-foto{position:absolute;left:0;right:0;top:150px;z-index:1;overflow:hidden;border-block:8px solid var(--el)}
.fc-foto.baixo{top:auto;bottom:100px}
.fc-foto .foto{width:100%;height:100%}
.area.fc{justify-content:flex-start;gap:22px}
.est-fc{position:absolute;right:60px;bottom:-10px;width:150px;height:150px;background:var(--el);color:var(--bg);font-size:28px;z-index:3;padding:18px}
.f-rosa .est-fc{background:var(--hl);color:#FF8AC6}
.etq-foto{position:absolute;left:64px;bottom:34px;background:#fff;color:#2B0D1A;font:700 22px 'Space Mono',monospace;letter-spacing:.06em;text-transform:uppercase;padding:10px 18px;border:2.5px solid #6B1236;box-shadow:6px 6px 0 #6B1236}
.fc-foto.baixo .etq-foto{bottom:auto;top:34px}
/* filme */
.filme{justify-content:flex-start;gap:26px}
.quadro-filme{position:relative;align-self:center;background:#fff;padding:22px 22px 70px;transform:none;box-shadow:14px 14px 0 var(--card);width:820px;max-width:100%}
.quadro-filme .foto{width:100%;height:520px}
.quadro-filme .fita{position:absolute;left:50%;top:-24px;width:200px;height:48px;margin-left:-100px;background:rgba(255,138,198,.75);transform:rotate(3deg);z-index:2}
.etq-filme{position:absolute;left:24px;bottom:16px;font:700 1.15em/1 Caveat,cursive;font-size:44px;color:#6B1236}
.filme.lado{flex-direction:column}
/* tira de fotos */
.nuvem{position:absolute;left:-80px;top:210px;width:820px;height:900px;background:var(--el);opacity:.9;z-index:1;clip-path:${NUVEM}}
.f-rosa .nuvem{background:#fff;opacity:.5}
.area.tira-txt{right:470px;top:250px;bottom:200px;justify-content:center}
.tira{position:absolute;right:70px;top:170px;width:370px;height:1050px;z-index:2}
.tira-in{background:#FFF7F2;padding:20px 20px 60px;display:grid;gap:18px;height:100%;box-shadow:12px 12px 0 var(--card)}
.tq{position:relative;overflow:hidden}.tq .foto{width:100%;height:100%}
.etq-tira{position:absolute;left:14px;top:14px;background:#fff;color:#6B1236;font:800 22px 'Inter Tight';letter-spacing:-.02em;padding:6px 12px;border:2.5px solid #6B1236}
.tq .cor{position:absolute;right:12px;bottom:10px;width:40px;height:40px;color:#FF8AC6}.tq .cor .ast{width:100%;height:100%}
.f-creme.t-tira .tira-txt .hl,.f-creme.t-tira .tira-txt .cur,.f-blush.t-tira .tira-txt .hl,.f-blush.t-tira .tira-txt .cur,.f-vinho.t-tira .tira-txt .hl,.f-vinho.t-tira .tira-txt .cur{color:#fff}
.f-vinho.t-tira .tira-txt .tit{color:#6B1236}
/* trio */
.area.trio-cima{top:170px;bottom:auto;height:330px;justify-content:flex-end}
.trio{position:absolute;left:0;right:0;top:530px;height:470px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;z-index:2;border-block:3px solid #fff}
.tr{position:relative;overflow:hidden}.tr .foto{width:100%;height:100%}
.trio>i{position:absolute;width:16px;height:16px;background:#fff;border:2px solid #6B1236;z-index:3}
.trio>i:nth-of-type(1){left:calc(33.33% - 11px);top:-9px}.trio>i:nth-of-type(2){left:calc(33.33% - 11px);bottom:-9px}
.trio>i:nth-of-type(3){left:calc(66.66% - 3px);top:-9px}.trio>i:nth-of-type(4){left:calc(66.66% - 3px);bottom:-9px}
.etq-trio{position:absolute;left:14px;bottom:14px;background:#fff;color:#6B1236;font:700 18px 'Space Mono',monospace;text-transform:uppercase;padding:6px 10px}
.area.trio-baixo{top:1020px;bottom:110px;justify-content:center}
/* compara */
.cols{display:grid;grid-template-columns:1fr auto 1fr;gap:18px;align-items:center}
.col{border-radius:28px;padding:30px;min-height:470px}
.col.c0{background:#fff;color:${COR.tinta};border:2.5px solid ${COR.vinho};box-shadow:10px 10px 0 ${COR.vinho}}
.col.c1{background:${COR.vinho};color:${COR.branco};box-shadow:10px 10px 0 ${COR.rosa}}
.col h3{font-size:42px;letter-spacing:-.05em;margin-bottom:18px;line-height:1}
.col ul{list-style:none;display:grid;gap:14px}.col li{font-size:33px;line-height:1.2;padding-left:26px;position:relative}
.col li::before{content:"";position:absolute;left:0;top:.42em;width:12px;height:12px;background:${COR.rosa};clip-path:${ESTRELA}}
.est-vs{width:96px;height:96px;background:${COR.rosa};color:${COR.vinho};font-size:34px}
/* destaque */
.destaque{align-items:stretch}.destaque>.tit,.destaque>.txt{width:100%}.destaque .ast-gde{width:130px;height:130px;flex:none;color:var(--el)}.f-rosa .destaque .ast-gde{color:var(--hl)}
/* cta */
.cta .botao{margin-top:6px}
.acoes-ig{display:flex;gap:26px;align-items:center;color:var(--tit);margin-top:10px}.acoes-ig .ico{width:50px;height:50px}.acoes-ig span{flex:1}
.cta.com-f{right:520px}
.cta-foto{position:absolute;right:64px;top:250px;width:400px;height:620px;z-index:2}.cta-foto .foto{width:100%;height:100%}
.cta-foto .moldura{box-shadow:14px 14px 0 ${COR.rosa}}

/* ===== v2: fiel às referências ===== */
.sel.centro{align-self:center;text-align:center}
.manchete{align-items:stretch;gap:38px}
.manchete .itens{align-self:center}
.deco.d-capa{width:150px;height:150px;left:465px;bottom:118px;transform:rotate(12deg)}
.manchete.com-obj{justify-content:flex-start;padding-top:30px}
.capa-cards{width:900px;align-self:center;margin-top:20px}.capa-cards .card{min-height:430px}
/* pessoa recortada */
.rc-pessoa{position:absolute;bottom:0;width:640px;height:800px;z-index:2;display:flex;align-items:flex-end;justify-content:flex-end}
.rc-pessoa.dir{right:10px}.rc-pessoa.esq{left:10px;justify-content:flex-start}
.rc-pessoa img{max-width:100%;max-height:100%;object-fit:contain;object-position:bottom;filter:drop-shadow(14px 0 0 rgba(43,13,26,.18))}
.rc-estrela{position:absolute;bottom:140px;width:620px;height:620px;background:var(--el);clip-path:${ESTRELA};z-index:1;display:grid;place-items:start end}
.rc-estrela.dir{right:-60px}.rc-estrela.esq{left:-60px}
.f-rosa .rc-estrela{background:${COR.vinho}}.f-vinho .rc-estrela{background:${COR.rosa}}
.rc-estrela span{display:none}
.area.rc-tit{top:180px;bottom:auto;height:390px;justify-content:flex-start;gap:24px}
.area.rc-txt{top:auto;bottom:150px;width:470px;height:420px;justify-content:flex-end;z-index:3}
.area.rc-txt.dir{left:70px;right:auto}.area.rc-txt.esq{right:70px;left:auto}
.rc-txt .sel{transform:rotate(-1.5deg)}.rc-txt .sel p{font-size:40px}
.tem-r .rod span,.tem-r .rod em{background:var(--bg);padding:6px 10px;position:relative;z-index:4}
.cta-e{right:-80px;bottom:120px;width:560px;height:560px}
.cta-p{right:0;width:520px;height:760px}
.cta.com-f{right:470px}
/* janela de programa */
.janela{position:absolute;left:70px;right:70px;top:160px;bottom:130px;border:4px solid ${COR.vinho};background:${COR.creme};box-shadow:16px 16px 0 var(--card);z-index:2;
  background-image:linear-gradient(rgba(107,18,54,.08) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(107,18,54,.08) 1.5px,transparent 1.5px);background-size:40px 40px}
.f-vinho .janela{box-shadow:16px 16px 0 ${COR.rosa}}
.jt{height:64px;background:${COR.vinho};display:flex;align-items:center;gap:12px;padding:0 18px 0 26px;color:${COR.branco};font:700 26px 'Inter Tight';letter-spacing:-.01em}
.jt span{flex:1}.jt i{width:34px;height:34px;border-radius:7px;background:${COR.rosa}}.jt i:last-child{background:${COR.rosa2}}
.area.jn{left:40px;right:40px;top:90px;bottom:36px;gap:24px;justify-content:space-evenly;--tit:${COR.vinho};--hl:${COR.rosa2};--txt:${COR.tinta};color:${COR.tinta}}
.jn .jf{position:relative;align-self:center;flex:0 1 auto;min-height:0;display:flex}
.jn .jf .foto{width:760px;height:420px;transform:rotate(-1.5deg)}
.jn .etq-filme{position:absolute;right:-10px;bottom:-26px;background:#fff;padding:4px 16px;border:2.5px solid ${COR.vinho};transform:rotate(3deg);font-size:40px;bottom:-22px;left:auto}
.jn .est-foto{left:-40px;top:-40px}
.micro.jm{right:-60px;top:900px;opacity:.15}
.f-creme .jn,.f-blush .jn{}

.t-item .area.item{align-items:center;text-align:center}
.t-item .item-top{flex-direction:column;gap:14px}
.t-item .tags{justify-content:center}
.t-item .sel{max-width:860px}
.txt{font-size:43px}
.tags span{font-size:24px;padding:10px 20px}

.jn .sel:not(.cheio){--sf:#fff;--sc:#6B1236;color:#2B0D1A}

/* ===== v3: correções da revisão ===== */
.area.rc-tit{height:540px}
.rc-pessoa{width:700px;height:860px;bottom:-30px}
.rc-pessoa img{filter:none}
.rc-estrela{width:640px;height:640px;bottom:190px}
.area.rc-txt{width:500px}
.sel p{text-wrap:balance}
.tem-r .rod span,.tem-r .rod em{background:transparent}
.tem-r.ef-pessoa .rod span,.tem-r.ef-apresenta .rod span{display:none}
.texto.centro{align-items:center;text-align:center}
.lista.duas .itens{grid-template-columns:1fr 1fr;column-gap:40px}
.lista .sel.k,.texto .sel.k{margin-bottom:4px}
/* caso */
.area.caso{justify-content:flex-start;padding-top:30px}
.caso .est-num{width:190px;height:190px;font-size:80px}
.caso .sob{font:800 104px 'Inter Tight';letter-spacing:-.045em;text-transform:none;color:var(--tit)}
.caso .sob .ast{width:60px;height:60px}
.folha .txt{text-align:left;hyphens:manual}
.barra-perg b{font-size:46px}
.slide:nth-child(even) .folha{transform:rotate(-1.2deg)}
/* cards */
.card p b{display:block;font-size:1.9em;letter-spacing:-.06em;line-height:.9;margin-bottom:8px}
.card p{font-size:52px}
.card{min-height:420px}
/* trio com margem e moldura */
.trio{left:84px;right:84px;gap:16px;border:0}
.tr{border:6px solid #fff;box-shadow:10px 10px 0 var(--card)}
.trio>i{display:none}
.quadro-filme .foto{height:600px}
/* pasta */
.pasta-obj{position:absolute;left:70px;right:70px;top:230px;bottom:130px;background:${COR.vinho};border-radius:0 28px 28px 28px;z-index:1;box-shadow:16px 16px 0 var(--card)}
.f-vinho .pasta-obj{background:${COR.rosa}}
.pasta-obj .aba{position:absolute;left:0;top:-62px;width:360px;height:64px;background:inherit;border-radius:24px 24px 0 0}
.pasta-obj .clipe{position:absolute;right:120px;top:-70px;width:46px;height:150px;border:8px solid #d9c9cf;border-radius:30px;border-bottom-color:transparent}
.area.pasta{left:130px;right:130px;top:290px;bottom:190px;--tit:${COR.branco};--txt:${COR.branco};--hl:${COR.rosa};--el:${COR.rosa};color:${COR.branco}}
.f-vinho .area.pasta{--tit:${COR.vinho};--txt:${COR.tinta};--hl:${COR.branco};--el:${COR.vinho};color:${COR.tinta}}
.area.pasta .itens li>.ast{color:var(--el)}
/* celular */
.area.cel-tit{right:500px;justify-content:center}
.celular{position:absolute;right:60px;top:250px;width:440px;height:880px;border-radius:64px;background:${COR.rosa};padding:22px;transform:rotate(6deg);z-index:2;box-shadow:16px 16px 0 var(--card)}
.f-rosa .celular{background:${COR.vinho}}
.cel-tela{position:relative;height:100%;border-radius:46px;background:${COR.creme};overflow:hidden;display:flex;flex-direction:column;padding:34px 30px}
.cel-av{display:flex;gap:16px}.cel-av i{width:60px;height:60px;border-radius:50%;background:#e6cdd6}
.area.cel-in{position:static;flex:1;inset:auto;padding:20px 0}
.cel-frase{font:800 64px/1 'Inter Tight';letter-spacing:-.045em;color:${COR.vinho}}
.cel-frase .hl{color:${COR.rosa2}}
.cel-ic{display:flex;gap:16px;color:${COR.vinho}}.cel-ic .ico{width:36px;height:36px}.cel-ic span{flex:1}

.area.rc-tit{height:420px;z-index:3}
.rc-pessoa{height:740px;bottom:-30px}
.rc-estrela{width:600px;height:600px;bottom:160px}
.area.pasta .sel:not(.cheio){--sf:#fff;--sc:#6B1236;color:#2B0D1A}
.area.cel-tit{right:480px}
.tem-r .rod{z-index:4}

.celular{width:400px;right:50px}
.cel-frase{font-size:84px}
.area.cel-tit{right:500px}

.area.caso{justify-content:center;padding-top:0;gap:40px}
.folha{padding:44px 46px}
.barra-perg b{font-size:50px}

/* ===== v4: retrato da Eduarda ===== */
.area.rt-tit{top:175px;bottom:auto;height:420px;justify-content:flex-start;gap:22px}
.rt-foto{position:absolute;top:625px;width:496px;height:620px;border:10px solid #fff;box-shadow:16px 16px 0 var(--card);z-index:2;background:#fff}
.f-vinho .rt-foto{box-shadow:16px 16px 0 ${COR.rosa}}
.rt-foto.dir{right:84px}.rt-foto.esq{left:84px}
.rt-foto img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}
.rt-foto>i{position:absolute;width:20px;height:20px;background:#fff;border:3px solid ${COR.vinho};z-index:3}
.rt-foto>i:nth-of-type(1){left:-16px;top:-16px}.rt-foto>i:nth-of-type(2){right:-16px;top:-16px}.rt-foto>i:nth-of-type(3){left:-16px;bottom:-16px}.rt-foto>i:nth-of-type(4){right:-16px;bottom:-16px}
.area.rt-txt{top:640px;bottom:150px;width:390px;justify-content:center;z-index:3}
.area.rt-txt.dir{left:84px;right:auto}.area.rt-txt.esq{right:84px;left:auto}
.rt-txt .sel{transform:none}.rt-txt .sel p{font-size:40px}
.cta-rt{top:250px;right:84px;width:400px;height:500px}
.cta.com-f{right:540px}

/* ===== v5: Eduarda inteira na tela ===== */
.tracejado{position:absolute;z-index:3;background:${COR.creme};border:3px dashed ${COR.vinho};padding:26px 32px;color:${COR.tinta}}
.tracejado p{font-size:40px;line-height:1.18;letter-spacing:-.025em}.tracejado b{font-weight:800}
.tracejado .tr-ast{position:absolute;left:-26px;top:-26px;width:52px;height:52px}
/* pessoa */
.ps-img{position:absolute;right:-40px;bottom:-50px;height:1000px;max-width:760px;object-fit:contain;object-position:bottom right;z-index:2}
.ps-img.esq{right:auto;left:-40px;object-position:bottom left}
.ps-blocos i{position:absolute;right:0;width:120px;background:${COR.rosa};z-index:1}
.ps-blocos i:nth-child(1){top:230px;height:170px}.ps-blocos i:nth-child(2){top:400px;height:150px;background:${COR.blush}}
.ps-ast{position:absolute;left:230px;bottom:-160px;width:460px;height:460px;z-index:1;transform:rotate(18deg)}
.ps-box{left:84px;top:180px;width:600px}
.area.ps-tit{top:520px;bottom:170px;right:420px;z-index:3;justify-content:center}
.area.ps-tit.esq{left:420px;right:84px}
.ps-tit .tit{letter-spacing:-.05em;line-height:.88}
.ps-sub{font-size:38px}
/* apresenta */
.ap-img{position:absolute;left:50%;transform:translateX(-46%);bottom:-60px;height:1100px;max-width:1000px;object-fit:contain;object-position:bottom;z-index:2}
.ap-ast{position:absolute;right:30px;top:270px;width:520px;height:520px;z-index:1;transform:rotate(12deg)}
.ap-cores{position:absolute;left:84px;top:400px;display:flex;z-index:1}.ap-cores i{width:84px;height:84px;background:${COR.rosa}}.ap-cores i:nth-child(2){background:${COR.blush}}.ap-cores i:nth-child(3){background:${COR.branco}}
.micro.ap-micro{left:84px;top:520px;width:200px;height:300px;opacity:.35}
.area.ap-tit{top:auto;bottom:150px;height:520px;right:420px;justify-content:flex-end;z-index:3}
.ap-tit .tit{color:#fff;text-transform:uppercase;font-weight:900;letter-spacing:-.04em;line-height:.86;text-shadow:0 6px 24px rgba(43,13,26,.35)}
.ap-tit .tit .hl{color:${COR.rosa}}
.ap-selo{align-self:flex-start;margin-top:-10px;background:${COR.rosa};color:${COR.vinho};font:900 44px 'Inter Tight';letter-spacing:-.03em;padding:4px 16px;border:3px solid ${COR.vinho};transform:rotate(-4deg)}
.ap-box{right:60px;bottom:200px;width:430px}.ap-box p{font-size:36px}
.ap-seta{position:absolute;right:-20px;bottom:-40px;width:60px;height:60px;color:${COR.vinho};transform:rotate(-35deg)}
/* foto de fundo */
.fd-foto{position:absolute;inset:0;z-index:0}.fd-foto img{width:100%;height:100%;object-fit:cover;display:block}
.fd-veu{position:absolute;inset:0;z-index:1;background:linear-gradient(to top,rgba(43,13,26,.95) 0,rgba(43,13,26,.82) 30%,rgba(43,13,26,.25) 58%,rgba(43,13,26,0) 70%),linear-gradient(to bottom,rgba(43,13,26,.55) 0,rgba(43,13,26,0) 14%)}
.area.fd{top:auto;bottom:140px;height:520px;justify-content:flex-end;z-index:2;--tit:#fff;--txt:#fff;--hl:${COR.rosa}}
.fd .sel:not(.cheio){--sf:${COR.rosa};--sc:${COR.rosa};color:${COR.tinta}}
.slide.tem-r.t-fotoCheia .cab,.slide.tem-r .rod{z-index:5}

.ps-img{height:auto;width:auto;max-height:960px;max-width:660px;right:-30px;bottom:-40px}
.ps-img.esq{left:-30px}
.area.ps-tit{right:600px;top:470px}
.area.ps-tit.esq{left:600px;right:84px}
.ps-ast{width:360px;height:360px;left:auto;right:430px;bottom:-140px}
.ap-img{height:auto;width:auto;max-height:1100px;max-width:900px}

.ps-img{width:700px;height:940px;max-width:none;max-height:none;object-fit:contain;object-position:bottom right}
.ps-img.esq{object-position:bottom left}
.ap-img{width:880px;height:1080px;max-width:none;max-height:none;object-fit:contain;object-position:bottom center}
.area.ap-tit{height:400px}

.area.ps-tit.esq{left:560px}
.f-rosa .ap-tit .tit{color:#6B1236;text-shadow:none}.f-rosa .ap-tit .tit .hl{color:#fff}
.f-rosa .ap-ast{opacity:1;filter:brightness(1.12)}

.area.ap-tit{right:500px}

/* ficha (referência 12) */
.area.fi-tit{top:165px;bottom:auto;height:330px;justify-content:center}
.ficha{position:absolute;left:90px;right:90px;top:540px;height:520px;background:${COR.creme};border-radius:34px;box-shadow:18px 18px 0 ${COR.rosa};z-index:2;display:flex;gap:40px;padding:46px 46px 40px;transform:rotate(-1.5deg);color:${COR.tinta}}
.fi-clipe{position:absolute;left:46px;top:-60px;width:56px;height:150px;border:9px solid ${COR.rosa};border-radius:30px;border-bottom-color:transparent;z-index:3}
.fi-barra{position:absolute;right:46px;top:40px;width:230px;height:56px;background:repeating-linear-gradient(90deg,${COR.tinta} 0 3px,transparent 3px 6px,${COR.tinta} 6px 7px,transparent 7px 11px)}
.fi-foto{flex:none;width:320px;height:420px;border-radius:22px;overflow:hidden;background:#fff;border:6px solid #fff;box-shadow:0 0 0 2px rgba(107,18,54,.15)}
.fi-foto img{width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}
.fi-campos{flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:22px;padding-top:70px}
.fi-campos p{border-bottom:2.5px solid rgba(107,18,54,.35);padding-bottom:8px;font-size:27px;line-height:1.15}
.fi-campos small{font:700 20px 'Space Mono',monospace;letter-spacing:.05em;text-transform:uppercase;color:${COR.vinho}}
.fi-campos b{font-weight:700}
.fi-ass{font:700 58px/0.8 Caveat,cursive;color:${COR.vinho}}
.area.fi-txt{top:1100px;bottom:110px;justify-content:center}

/* nativo */
.nt-veu{position:absolute;inset:0;z-index:1;background:linear-gradient(to top,rgba(43,13,26,.55) 0,rgba(43,13,26,0) 45%),linear-gradient(to bottom,rgba(43,13,26,.45) 0,rgba(43,13,26,0) 15%)}
.slide.t-nativo .cab,.slide.t-nativo .rod{color:#fff}
.area.nt{top:auto;bottom:140px;height:560px;justify-content:flex-end;gap:14px;z-index:2}
.area.nt.centro{align-items:center;text-align:center}.area.nt.esq{align-items:flex-start}
.nt p span{background:#fff;color:${COR.tinta};padding:6px 20px;border-radius:14px;box-decoration-break:clone;-webkit-box-decoration-break:clone;line-height:1.55}
.nt-t{font-size:62px;font-weight:800;letter-spacing:-.03em;max-width:900px}
.nt-t span{background:${COR.rosa}!important;color:${COR.vinho}!important}
.nt-l{font-size:40px;font-weight:600;letter-spacing:-.015em;max-width:900px}
.nt-l b{font-weight:800;color:${COR.vinho}}
.foto.contem{background:#fff}.foto.contem img{object-fit:contain;padding:30px}

.cel-frase{font-size:62px;line-height:1.02}
.area.ps-tit{right:520px}

/* stories 1080×1920 */
body.story,.story .slide{height:1920px}
.story .cab,.story .rod{display:none}
.area.st{top:300px;bottom:360px;left:90px;right:90px;align-items:center;justify-content:center;gap:34px}
.area.st.alto{justify-content:flex-start}
.st .tit{text-align:center}
.st-itens{width:100%;display:grid;gap:18px}
.st-itens p{background:#fff;color:${COR.tinta};border:3px solid ${COR.vinho};border-radius:22px;padding:22px 28px;font-size:36px;line-height:1.22;box-shadow:8px 8px 0 var(--card)}
.f-vinho .st-itens p{border-color:${COR.rosa};box-shadow:8px 8px 0 ${COR.rosa}}
.st-vao{width:100%}
.st-arroba{position:absolute;left:0;right:0;bottom:250px;text-align:center;font:700 26px 'Space Mono',monospace;letter-spacing:.06em;color:var(--tit);opacity:.8;z-index:3}
.st-veu{position:absolute;inset:0;z-index:1;background:linear-gradient(to top,rgba(43,13,26,.92) 0,rgba(43,13,26,.6) 40%,rgba(43,13,26,0) 62%)}
.area.st.com-foto{justify-content:flex-end;--tit:#fff;--txt:#fff;--hl:${COR.rosa}}
.st.com-foto .sel:not(.cheio){--sf:${COR.rosa};--sc:${COR.rosa};color:${COR.tinta}}
.story .t-story .st-arroba{color:var(--tit)}

.area.st.com-foto{top:900px}

/* pessoa: bloco único (kicker, título e caixa juntos) */
.area.ps-tit{top:190px;bottom:150px;justify-content:center;gap:26px}
.ps-tit .tracejado{position:relative;left:auto;top:auto;width:auto;align-self:flex-start;margin-top:8px;max-width:100%}
.ps-tit .tracejado p{font-size:36px}
.ps-tit .sel.k{margin-bottom:-4px}
/* mapa mental */
.area.mapa-cima{top:165px;bottom:auto;height:250px;justify-content:center;gap:18px}
.mapa{position:absolute;left:84px;right:84px;top:440px;z-index:2}
.mp-lin{position:absolute;inset:0;width:100%;height:100%}
.mp-lin path{fill:none;stroke:var(--tit);stroke-width:5;stroke-linecap:round}
.mp-card{position:absolute;transform:translateY(-50%) rotate(var(--r,0deg));background:#fff;border:3px solid ${COR.vinho};border-radius:22px;box-shadow:10px 10px 0 var(--card);padding:22px 24px;display:flex;flex-direction:column;gap:8px;color:${COR.tinta}}
.mp-card h4{align-self:flex-start;font-size:30px;font-weight:800;letter-spacing:-.03em;line-height:1;background:${COR.rosa};color:${COR.vinho};padding:7px 14px;border-radius:12px;margin-bottom:4px}
.mp-card.c1 h4{background:${COR.vinho};color:#fff}.mp-card.c2 h4{background:${COR.blush};color:${COR.vinho}}
.mp-card p{font-size:26px;line-height:1.18;letter-spacing:-.015em}.mp-card p b{font-weight:800;color:${COR.vinho}}
.f-vinho .mp-card{box-shadow:10px 10px 0 ${COR.rosa}}
.mp-card.c1{--r:1.2deg}.mp-card.c2{--r:-1deg}.mp-card.c0{--r:-.6deg}
.mp-centro{position:absolute;transform:translate(-50%,-50%);width:270px;height:270px;display:grid;place-items:center;z-index:3}
.mp-centro .mp-ast{position:absolute;inset:0;width:100%;height:100%}
.mp-centro span{position:relative;font-size:34px;font-weight:900;letter-spacing:-.04em;line-height:.95;color:${COR.vinho};text-align:center;max-width:170px}
.f-rosa .mp-centro .mp-ast rect{fill:${COR.vinho}}.f-rosa .mp-centro span{color:#fff}

.t-item .area.item>.tit{margin-bottom:22px}

.foto-s .foto-g:has(.largo){flex:none;align-items:center}.foto-s .foto-g .moldura.largo{width:100%;height:auto;aspect-ratio:900/670}.foto-s .foto-g .largo img{padding:14px}
.foto-s:has(.largo){justify-content:center}
`;
