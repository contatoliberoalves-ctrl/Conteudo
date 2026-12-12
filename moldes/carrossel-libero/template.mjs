// Molde "Carrossel Libero" (@liberofilho): slides 1080×1350 com três fundos (blue, light, dark),
// textura granulada, Big Shoulders Display nos títulos e Schibsted Grotesk no texto.
// renderCarrossel(c) devolve { html, total }; o render.mjs fotografa cada slide.

const COR_PADRAO = {
  azul: '#0B4FD8', azulFundo: '#0839A8', off: '#EFF0F2', navy: '#14213A', navyFundo: '#121A27',
  azulClaro: '#8FB0FF', vermelho: '#FF2D55',
  // tons derivados (fundo do tema escuro e texto repetido ao fundo)
  brilhoDark: '#1d3566', fundoBlue: '#0A46C2', fundoDark: '#1B2638', fundoLight: '#E4E6EA', linhaLight: '#C9CFDB',
};
const COR = { ...COR_PADRAO };
const montarTemas = () => ({
  blue: { bg: `linear-gradient(170deg,${COR.azul} 0%,${COR.azulFundo} 100%)`, tit: '#fff', txt: '#fff', acento: '#fff', kicker: COR.off, caixa: COR.navyFundo, linha: 'rgba(255,255,255,.28)', num: '#fff', fundoTexto: COR.fundoBlue, escuro: true },
  light: { bg: COR.off, tit: COR.azul, txt: COR.navy, acento: COR.azul, kicker: COR.azul, caixa: COR.azul, linha: COR.linhaLight, num: COR.azul, fundoTexto: COR.fundoLight, escuro: false },
  dark: { bg: `radial-gradient(120% 90% at 100% 0%,${COR.brilhoDark} 0%,${COR.navyFundo} 60%)`, tit: '#fff', txt: '#E4E8F0', acento: COR.azul, kicker: COR.azulClaro, caixa: COR.azul, linha: 'rgba(255,255,255,.28)', num: COR.azulClaro, fundoTexto: COR.fundoDark, escuro: true },
});
const TEMAS = montarTemas();
// "paleta" no post troca as cores do molde só naquele carrossel (mesmas chaves de COR_PADRAO).
function aplicarPaleta(p) {
  Object.keys(COR).forEach(k => delete COR[k]);
  Object.assign(COR, COR_PADRAO, p || {});
  Object.assign(TEMAS, montarTemas());
}
const PERFIL = '@liberofilho';
const TITULO = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase";
const RUIDO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
// **negrito** (800) e [[caixa]] (palavra com fundo sólido, só nos títulos).
const rico = (s, t) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:800">$1</b>')
  .replace(/\[\[(.+?)\]\]/g, `<span style="background:${t.caixa};color:#fff;padding:0 14px;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`);
const pad2 = n => String(n).padStart(2, '0');

// Tamanho do título: a maior palavra precisa caber na largura (Big Shoulders 900 ≈ 0,44 em por letra;
// o render ainda reduz se passar).
function tamanho(linhas, base, largura) {
  const maior = Math.max(...lista(linhas).join(' ').replace(/\[\[|\]\]|\*\*/g, '').split(/\s+/).map(p => p.length), 1);
  return Math.min(base, Math.floor(largura / (maior * 0.44)));
}
const titulo = (s, t, base, largura, extra = '') => lista(s.titulo).length
  ? `<h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || tamanho(s.titulo, base, largura)}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.1 : .88};color:${t.tit}${extra}">${lista(s.titulo).map(l => rico(l, t)).join('<br>')}</h1>` : '';
const kicker = (txt, t) => txt ? `<div style="font-size:28px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:${t.kicker}">${esc(txt)}</div>` : '';
const barra = t => `<span style="display:block;width:96px;height:12px;background:${t.acento};flex:none"></span>`;
const corpo = (s, t, px = 42) => lista(s.texto).map(p => `<p data-corpo style="margin:0;font-size:${px}px;font-weight:500;line-height:1.3;color:${t.txt};text-wrap:pretty">${rico(p, t)}</p>`).join('');

function textura(t) {
  return `<div style="position:absolute;inset:0;pointer-events:none;background-image:${RUIDO};opacity:${t.escuro ? .55 : .5};mix-blend-mode:${t.escuro ? 'overlay' : 'multiply'};z-index:5"></div>`;
}
// Rodapé só com o perfil: o autor pediu para tirar o contador de páginas ("03 / 09").
function rodape(t) {
  const st = `position:absolute;bottom:72px;font-size:26px;font-weight:600;letter-spacing:.08em;color:${t.txt};z-index:4`;
  return `<div style="${st};left:110px">${PERFIL}</div>`;
}
function fundoTexto(s, t) {
  if (!s.fundoTexto) return '';
  const linha = `${esc(s.fundoTexto)} `.repeat(8);
  return `<div style="position:absolute;inset:-200px;transform:rotate(-12deg) scale(1.4);display:flex;flex-direction:column;justify-content:center;${TITULO};font-size:150px;line-height:.95;color:${t.fundoTexto};white-space:nowrap;overflow:hidden">${Array.from({ length: 14 }, () => `<div>${linha}</div>`).join('')}</div>`;
}
// Anéis vermelhos vazados, cortados nos cantos (superior direito e lateral esquerda).
function aneis(s) {
  if (!s.aneis) return '';
  return `<div data-anel style="position:absolute;right:-220px;top:-220px;width:440px;height:440px;border:72px solid ${COR.vermelho};border-radius:50%;box-sizing:border-box"></div>
  <div data-anel style="position:absolute;left:-340px;top:${s.aneis === 'baixo' ? 880 : 520}px;width:420px;height:420px;border:64px solid ${COR.vermelho};border-radius:50%;box-sizing:border-box"></div>`;
}
// Palavra-chave vertical colada numa borda. Devolve [html, largura ocupada].
function palavraVertical(s, t) {
  if (!s.palavra) return ['', 0];
  const palavras = lista(s.palavra).map(p => p.toUpperCase());
  const maior = Math.max(...palavras.map(p => p.length));
  const px = Math.min(300, Math.floor(1300 / (maior * 0.5)));
  const lado = s.palavraLado === 'direita' ? 'right' : 'left';
  const cor = t.escuro ? 'rgba(255,255,255,.14)' : `${COR.azul}1F`;
  return [`<div data-palavra style="position:absolute;${lado}:-18px;top:0;bottom:0;display:flex;flex-direction:row;justify-content:center;${TITULO};font-size:${px}px;line-height:.86;color:${cor}">${palavras.map(p => `<div style="writing-mode:vertical-rl;transform:rotate(180deg);text-align:center">${esc(p)}</div>`).join('')}</div>`, Math.round(px * 0.88 * palavras.length) + 40, lado];
}
// Foto: arquivo resolvido pelo render (c._fotos[nome] = caminho).
const foto = (c, nome) => (c._fotos || {})[nome] || nome;

// Objetos 3D (assets/, PNG sem fundo): "objeto" dentro de um slide e "pontes" atravessando a divisa
// entre dois slides. A área de texto do slide encolhe sozinha para não encostar neles (RESERVA).
let RESERVA = { esq: 0, dir: 0, topo: 150, base: 190 };
function reservar(obstaculos) {
  const r = { esq: 0, dir: 0, topo: 150, base: 190 };
  for (const o of obstaculos) {
    // Caixa do objeto girado (rot em graus) + 40px de folga.
    const g = Math.abs(o.rot || 0) * Math.PI / 180, e = (o.w * (Math.abs(Math.cos(g)) + Math.abs(Math.sin(g))) - o.w) / 2;
    const [x1, y1, x2, y2] = [o.x - e - 40, o.y - e - 40, o.x + o.w + e + 40, o.y + o.h + e + 40];
    const a = { l: Math.max(110, r.esq), t: r.topo, r: 1080 - Math.max(110, r.dir), b: 1350 - r.base };
    if (x2 <= a.l || x1 >= a.r || y2 <= a.t || y1 >= a.b) continue;
    // Escolhe o corte que deixa a maior área: pela direita, esquerda, cima ou baixo.
    const op = [
      ['dir', 1080 - x1, (x1 - a.l) * (a.b - a.t)], ['esq', x2, (a.r - x2) * (a.b - a.t)],
      ['topo', y2, (a.r - a.l) * (a.b - y2)], ['base', 1350 - y1, (a.r - a.l) * (y1 - a.t)],
    ].sort((m, n) => n[2] - m[2])[0];
    r[op[0]] = Math.max(r[op[0]], op[1]);
  }
  return r;
}
const objetoHtml = (o, x, y) => `<div data-objeto style="position:absolute;left:${x}px;top:${y}px;width:${o.tam || 400}px;height:${o.tam || 400}px;transform:rotate(${o.rot || 0}deg);z-index:4;pointer-events:none"><img src="../assets/${esc(o.img)}" style="width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 30px 40px rgba(8,16,40,.35))"></div>`;
// Posição do "objeto" de um slide: canto (sai pelo canto superior), lado (meio da borda) ou x/y livres.
function posObjeto(o) {
  const w = o.tam || 400;
  if (o.x != null) return [o.x, o.y ?? 400];
  const dir = o.lado !== 'esquerda';
  if (o.onde === 'lado') return [dir ? 1080 - w + 90 : -90, o.y ?? 470];
  if (o.onde === 'baixo') return [dir ? 1080 - w + 60 : -60, 1350 - w + 40];
  return [dir ? 1080 - w + 70 : -70, -50];
}

const area = (html, esq = 110, dir = 110, extra = '') => `<div data-area style="position:absolute;left:${Math.max(esq, RESERVA.esq)}px;right:${Math.max(dir, RESERVA.dir)}px;top:${RESERVA.topo}px;bottom:${RESERVA.base}px;display:flex;flex-direction:column;justify-content:center;gap:32px;z-index:3${extra}">${html}</div>`;

// Selo do perfil e "Arraste →" no pé das capas.
const pe = (t, claro) => `<div style="position:absolute;left:110px;bottom:72px;background:${t === TEMAS.blue ? COR.navyFundo : COR.azul};color:#fff;font-size:30px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>
  <div style="position:absolute;right:110px;bottom:80px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${claro ? '#fff' : t.txt};z-index:6">Arraste →</div>`;
const ttl = (linhas, t, px, extra = '') => `<h1 data-titulo style="${TITULO};margin:0;font-size:${px}px;line-height:.88;color:${t.tit}${extra}">${lista(linhas).map(l => rico(l, t)).join('<br>')}</h1>`;

// Capas alternativas ("estilo" no slide de capa), para cada tipo de post ter cara própria.
const CAPAS = {
  // Nativo: foto do autor em tela cheia + frases no estilo do texto nativo do Instagram (como o molde
  // Carrossel Nativo), em 1080×1350. blocos: [{ texto ("\n" quebra), cor, y (px), tam, largura }];
  // escurecer (0–1) vela a foto; fotoPos enquadra.
  nativo(s, t, c) {
    const CN = { preto: ['#000', '#fff'], branco: ['#fff', '#000'], azul: [COR.azul, '#fff'], vermelho: ['#E5322D', '#fff'], noite: ['#151B1B', '#49E3E1'] };
    const blocos = lista(s.blocos).map(b => {
      const [bg, fg] = CN[b.cor] || CN.preto;
      const linhas = esc(b.texto).replace(/\*\*(.+?)\*\*/g, '$1').split('\n');
      return `<div data-bloco style="position:absolute;left:0;right:0;top:${b.y ?? 600}px;display:flex;justify-content:center;z-index:3">
        <div style="max-width:${b.largura || 1000}px;text-align:center;font-family:'Figtree',sans-serif;font-weight:800;font-size:${b.tam || 80}px;line-height:1.32;letter-spacing:-.005em">
        ${linhas.map(l => `<span style="background:${bg};color:${fg};padding:.16em .48em .2em;border-radius:.34em;box-decoration-break:clone;-webkit-box-decoration-break:clone">${l}</span>`).join('<br>')}</div></div>`;
    }).join('');
    return `<img data-foto src="${foto(c, s.foto)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.fotoPos || 'center')}">
      ${s.escurecer ? `<div style="position:absolute;inset:0;background:rgba(0,0,0,${s.escurecer})"></div>` : ''}${blocos}`;
  },
  // Votação ("qual é a melhor?"): pre, titulo e as opções em miniatura ("capas": imagens em fotos/), numeradas.
  votacao(s, t, c) {
    const cs = lista(s.capas), cols = s.colunas || Math.ceil(cs.length / 2), gap = 26, larg = s.largura || 960;
    const w = Math.floor((larg - gap * (cols - 1)) / cols);
    return `<div data-area style="position:absolute;left:110px;right:110px;top:120px;height:${s.alturaTitulo || 440}px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:24px;z-index:3">
        ${s.pre ? `<span style="background:${COR.navyFundo};color:#fff;font-size:30px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 18px">${esc(s.pre)}</span>` : ''}
        ${ttl(s.titulo, t, s.ts || 120, ';line-height:1.02')}</div>
      <div style="position:absolute;left:${(1080 - larg) / 2}px;width:${larg}px;bottom:${s.base || 190}px;display:flex;flex-wrap:wrap;justify-content:center;gap:${gap + 14}px ${gap}px;z-index:3">
        ${cs.map((n, i) => `<div style="position:relative;width:${w}px"><img data-foto src="${foto(c, n)}" style="display:block;width:100%;aspect-ratio:17/24;object-fit:cover;box-shadow:0 14px 28px rgba(8,16,40,.35)">
          <span style="position:absolute;left:-14px;top:-14px;width:54px;height:54px;border-radius:50%;background:${COR.vermelho};color:#fff;display:flex;align-items:center;justify-content:center;${TITULO};font-size:34px;line-height:1">${i + 1}</span></div>`).join('')}</div>
      ${pe(t)}`;
  },
  // Raio-X da prova: título no alto e grade "tema × exame" (células com quantas questões caíram),
  // com o total por linha e um selo vermelho. Campos: pre, titulo, texto, colunas (["OAB 43"…]),
  // linhas ([{tema, v: [1, 0, 2…]}]), selo (linhas do selo), ts.
  raiox(s, t) {
    const cols = lista(s.colunas), ls = lista(s.linhas);
    const max = Math.max(1, ...ls.flatMap(l => l.v));
    const celula = n => n
      ? `<div style="height:64px;display:flex;align-items:center;justify-content:center;background:${n >= max ? COR.vermelho : COR.azul};opacity:${n >= max ? 1 : .55 + .45 * n / max};${TITULO};font-size:44px;color:#fff">${n}</div>`
      : `<div style="height:64px;border:3px dashed rgba(255,255,255,.22);box-sizing:border-box"></div>`;
    const grade = `<div style="display:grid;grid-template-columns:330px repeat(${cols.length},1fr) 78px;gap:10px;align-items:center">
        <div></div>${cols.map(c => `<div style="text-align:center;font-size:24px;font-weight:800;letter-spacing:.08em;color:${COR.azulClaro}">${esc(c)}</div>`).join('')}<div style="text-align:center;font-size:22px;font-weight:800;letter-spacing:.08em;color:${COR.azulClaro}">TOTAL</div>
        ${ls.map(l => `<div style="font-size:31px;font-weight:700;line-height:1.05;color:#fff">${esc(l.tema)}</div>${l.v.map(celula).join('')}<div style="text-align:center;${TITULO};font-size:54px;color:#fff">${l.v.reduce((a, b) => a + b, 0)}</div>`).join('')}
      </div>`;
    return `<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(143,176,255,.06) 0 2px,transparent 2px 54px),repeating-linear-gradient(90deg,rgba(143,176,255,.06) 0 2px,transparent 2px 54px)"></div>
      <div style="position:absolute;left:0;right:0;top:0;height:14px;background:${COR.vermelho}"></div>
      <div data-area style="position:absolute;left:90px;right:90px;top:110px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;z-index:3">
        ${s.pre ? `<span style="display:flex;align-items:center;gap:14px;background:#fff;color:${COR.navy};font-size:30px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 20px"><i style="width:18px;height:18px;border-radius:50%;background:${COR.vermelho}"></i>${esc(s.pre)}</span>` : ''}
        ${ttl(s.titulo, TEMAS.dark, s.ts || 150, ';line-height:.9')}
        ${s.texto ? `<div data-corpo style="font-size:40px;font-weight:600;line-height:1.2;color:#E4E8F0">${rico(lista(s.texto)[0], TEMAS.dark)}</div>` : ''}
      </div>
      ${s.selo ? `<div data-objeto style="position:absolute;right:60px;top:${s.seloY || 300}px;width:180px;height:180px;border-radius:50%;background:${COR.vermelho};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(10deg);box-shadow:0 20px 50px rgba(0,0,0,.45);z-index:4;text-align:center">${lista(s.selo).map((l, i) => `<div style="${i === 0 ? `${TITULO};font-size:84px;line-height:.85` : 'font-size:21px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;line-height:1.15'}">${esc(l)}</div>`).join('')}</div>` : ''}
      <div style="position:absolute;left:90px;right:90px;bottom:${s.base || 170}px;padding:30px 30px 26px;background:rgba(10,18,32,.72);border:2px solid rgba(143,176,255,.25);z-index:3">${grade}</div>
      ${pe(t, true)}`;
  },
  // "Teses que caíram na <peça>": sigla gigante, nome por extenso, fichas dos exames e carimbo JÁ CAIU.
  teses(s, t) {
    const exames = lista(s.exames);
    // Título pela linha mais longa (a sigla fica enorme; nomes por extenso encolhem).
    const maior = Math.max(...lista(s.titulo).map(l => l.replace(/\[\[|\]\]|\*\*/g, '').length), 1);
    const px = s.ts || Math.min(330, Math.floor(860 / (maior * 0.46)));
    const linhasFichas = Math.ceil(exames.length / 5);
    return `<div style="position:absolute;left:0;right:0;top:0;height:14px;background:${COR.azul}"></div>
      <div style="position:absolute;left:110px;top:150px;background:${COR.navy};color:#fff;font-size:34px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:14px 24px;z-index:3">${esc(s.rotulo || 'Teses que caíram na')}</div>
      <div data-objeto style="position:absolute;right:100px;top:290px;transform:rotate(8deg);border:10px solid ${COR.vermelho};outline:4px solid ${COR.vermelho};outline-offset:8px;padding:10px 26px 4px;text-align:center;color:${COR.vermelho};z-index:4">
        <div style="${TITULO};font-size:96px;line-height:.9">Já caiu</div>
        ${exames.length ? `<div style="font-size:28px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;padding-bottom:10px">${exames.length === 1 ? '1 vez' : exames.length + ' vezes'}</div>` : ''}
      </div>
      <div data-area style="position:absolute;left:110px;right:110px;top:530px;bottom:${230 + linhasFichas * 64}px;display:flex;flex-direction:column;justify-content:center;gap:26px;z-index:3">
        ${ttl(s.titulo, t, px, `;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.05 : .88}`)}
        ${s.nome ? `<div data-corpo style="font-size:44px;font-weight:700;line-height:1.15;color:${COR.navy}">${rico(s.nome, t)}</div>` : ''}
      </div>
      <div style="position:absolute;left:110px;right:110px;bottom:190px;display:flex;flex-wrap:wrap;gap:14px;z-index:3">
        ${exames.map(e => `<span style="border:4px solid ${COR.navy};background:#fff;color:${COR.navy};font-size:32px;font-weight:800;letter-spacing:.04em;padding:8px 16px">${esc(e)}</span>`).join('')}
      </div>${pe(t)}`;
  },
  // Foto em tela cheia (montagem) com o título dividido nos cantos livres: "cima" no alto à esquerda (com "pre" numa etiqueta logo abaixo), selo
  // vermelho no meio e "baixo" embaixo à esquerda (para comparações sobre uma foto: "Voto nulo x voto em branco").
  cantos(s, t, c) {
    const src = s.foto ? foto(c, s.foto) : `../imagens/${esc(s.imagem)}`;
    const linhas = (v, px, cor) => lista(v).map(l => `<div style="${TITULO};font-size:${px}px;line-height:.86;color:${cor}">${rico(l, TEMAS.dark)}</div>`).join('');
    return `<img data-foto src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.imagemPos || 'center top')}">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,26,39,.35) 0%,rgba(18,26,39,0) 30%,rgba(18,26,39,0) 62%,rgba(18,26,39,.85) 88%)"></div>
      <div style="position:absolute;left:${s.margem || 70}px;top:${s.topo || 70}px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;z-index:3"><div>${linhas(s.cima, s.tc || 190, '#fff')}</div>
        ${s.pre ? `<div style="background:#fff;color:${COR.navy};font-size:34px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;padding:10px 20px;transform:rotate(-2deg)">${rico(s.pre, TEMAS.light)}</div>` : ''}</div>
      ${s.selo ? `<div style="position:absolute;left:${(s.seloPos || [190, 520])[0]}px;top:${(s.seloPos || [190, 520])[1]}px;width:170px;height:170px;border-radius:50%;background:${COR.vermelho};display:flex;align-items:center;justify-content:center;${TITULO};font-size:110px;color:#fff;transform:rotate(-8deg);box-shadow:0 20px 50px rgba(8,16,40,.45);z-index:4">${esc(s.selo)}</div>` : ''}
      <div style="position:absolute;left:${s.margem || 70}px;bottom:${s.base || 150}px;display:flex;flex-direction:column;align-items:flex-start;gap:16px;z-index:3">
        <div>${linhas(s.baixo, s.tb || 170, '#fff')}</div></div>
      <div style="position:absolute;left:${s.margem || 70}px;bottom:62px;background:${COR.azul};color:#fff;font-size:30px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>
      <div style="position:absolute;right:80px;bottom:70px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:4">Arraste →</div>`;
  },
  // Ringue: dois recortes (PNG sem fundo) frente a frente sobre fundo dividido azul x navy, um terceiro
  // personagem num círculo no meio com carimbo vermelho e o título curto no alto.
  // Campos: pre (etiqueta), titulo, esquerda/direita/centro ({img, h, x, y}), carimbo.
  ringue(s, t, c) {
    const rec = (r, lado) => r ? `<img data-foto src="${foto(c, r.img)}" style="position:absolute;${lado}:${r.x ?? -20}px;bottom:${r.y ?? 0}px;height:${r.h || 900}px;z-index:2;filter:drop-shadow(0 20px 40px rgba(8,16,40,.45))">` : '';
    const ce = s.centro;
    return `<div style="position:absolute;inset:0;background:${COR.azul}"></div>
      <div style="position:absolute;inset:0;background:${COR.navyFundo};clip-path:polygon(58% 0,100% 0,100% 100%,42% 100%)"></div>
      ${rec(s.esquerda, 'left')}${rec(s.direita, 'right')}
      ${ce ? `<div style="position:absolute;left:${(ce.x ?? 540) - (ce.tam || 260) / 2}px;top:${ce.y ?? 470}px;width:${ce.tam || 260}px;height:${ce.tam || 260}px;border-radius:50%;overflow:hidden;border:10px solid #fff;background:#fff;box-shadow:0 20px 50px rgba(8,16,40,.5);z-index:4"><img src="${foto(c, ce.img)}" style="width:100%;height:100%;object-fit:cover;object-position:center top;filter:grayscale(1)"></div>
        ${s.carimbo ? `<div style="position:absolute;left:${ce.x ?? 540}px;top:${(ce.y ?? 470) + (ce.tam || 260) - 40}px;transform:translateX(-50%) rotate(-8deg);border:7px solid ${COR.vermelho};background:rgba(255,255,255,.92);color:${COR.vermelho};${TITULO};font-size:54px;line-height:1;padding:8px 18px 4px;white-space:nowrap;z-index:5">${esc(s.carimbo)}</div>` : ''}` : ''}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,26,39,0) 80%,rgba(18,26,39,.85) 100%);z-index:3"></div>
      <div style="position:absolute;left:0;right:0;top:${s.topo || 80}px;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center;z-index:5">
        ${s.pre ? `<div style="background:#fff;color:${COR.navy};font-size:36px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:10px 22px;transform:rotate(-2deg)">${rico(s.pre, TEMAS.light)}</div>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 150}px;line-height:.9;color:#fff;text-shadow:0 8px 30px rgba(8,16,40,.45)">${lista(s.titulo).map(l => rico(l, TEMAS.dark)).join('<br>')}</h1>
      </div>
      <div style="position:absolute;left:70px;bottom:62px;background:${COR.azul};color:#fff;font-size:30px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>
      <div style="position:absolute;right:80px;bottom:70px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:6">Arraste →</div>`;
  },
  // Apuração: placar de eleição de TV. Cada candidato numa linha (foto redonda, nome, % e barra até a linha
  // da "meta", ex.: 50%); "anulado" deixa a linha em PB, riscada e com carimbo.
  // Campos: pre, titulo, meta, candidatos [{foto, nome, partido, pct, anulado, carimbo}].
  apuracao(s, t, c) {
    const meta = s.meta ?? 50, max = s.max ?? 60;
    const x = p => `${(p / max) * 100}%`;
    const linhas = lista(s.candidatos).map((k, i) => {
      const cor = k.anulado ? 'rgba(255,255,255,.35)' : i === 0 ? COR.azulClaro : '#fff';
      return `<div style="position:relative;display:flex;align-items:center;gap:30px;opacity:${k.anulado ? .9 : 1}">
        <div style="flex:none;width:${k.anulado ? 130 : 170}px;height:${k.anulado ? 130 : 170}px;border-radius:50%;overflow:hidden;border:6px solid ${k.anulado ? 'rgba(255,255,255,.4)' : i === 0 ? COR.azulClaro : '#fff'};margin-left:${k.anulado ? 20 : 0}px"><img src="${foto(c, k.foto)}" style="width:100%;height:100%;object-fit:cover;${k.anulado ? 'filter:grayscale(1) brightness(.8)' : ''}"></div>
        <div style="flex:1;display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:baseline">
            <span style="font-size:${k.anulado ? 32 : 38}px;font-weight:800;letter-spacing:.02em;text-transform:uppercase;color:${k.anulado ? 'rgba(255,255,255,.6)' : '#fff'}">${esc(k.nome)}${k.partido ? ` <span style="font-weight:500;opacity:.7">${esc(k.partido)}</span>` : ''}</span>
            <span style="${TITULO};font-size:${k.anulado ? 64 : 92}px;line-height:.9;color:${cor};${k.anulado ? 'text-decoration:line-through;text-decoration-thickness:6px;text-decoration-color:' + COR.vermelho : ''}">${esc(String(k.pct).replace('.', ','))}%</span>
          </div>
          <div style="position:relative;height:${k.anulado ? 16 : 26}px;background:rgba(255,255,255,.12)"><div style="position:absolute;left:0;top:0;bottom:0;width:${x(k.pct)};background:${cor}"></div>
            <div style="position:absolute;left:${x(meta)};top:-10px;bottom:-10px;border-left:5px solid ${COR.vermelho}"></div>
            ${i === 0 ? `<div style="position:absolute;left:${x(meta)};top:calc(100% + 14px);transform:translateX(-50%);font-size:24px;font-weight:800;letter-spacing:.06em;color:${COR.vermelho};white-space:nowrap">${esc(s.metaTexto || meta + '%')}</div>` : ''}</div>
        </div>
        ${k.carimbo ? `<div style="position:absolute;left:${k.carimboX ?? 430}px;top:-4px;transform:rotate(-6deg);border:5px solid ${COR.vermelho};color:${COR.vermelho};background:rgba(18,26,39,.85);${TITULO};font-size:40px;line-height:1;padding:5px 12px 1px;z-index:3">${esc(k.carimbo)}</div>` : ''}
      </div>`;
    }).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 0%,${COR.azulFundo} 0%,${COR.navyFundo} 62%)"></div>
      <div style="position:absolute;left:90px;right:90px;top:${s.topo || 90}px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;z-index:3">
        ${s.pre ? `<div style="display:flex;align-items:center;gap:14px;font-size:30px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fff"><span style="width:20px;height:20px;border-radius:50%;background:${COR.vermelho};box-shadow:0 0 0 8px rgba(255,45,85,.25)"></span>${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 170}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.08 : .88};color:#fff">${lista(s.titulo).map(l => rico(l, { ...TEMAS.dark, caixa: COR.azul })).join('<br>')}</h1>
      </div>
      <div style="position:absolute;left:90px;right:90px;top:${s.placarY || 640}px;bottom:190px;z-index:3">
        
        <div style="position:relative;display:flex;flex-direction:column;gap:50px">${linhas}</div>
      </div>
      <div style="position:absolute;left:90px;bottom:72px;background:${COR.azul};color:#fff;font-size:30px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>
      <div style="position:absolute;right:90px;bottom:80px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:4">Arraste →</div>`;
  },
  // Treino de peças: título no alto e uma folha de peça inclinada com as etapas para marcar, o carimbo do
  // caso e um lápis. Campos: kicker, titulo, etapas (itens da folha), caso (carimbo), texto (linha de baixo).
  treino(s, t) {
    const etapas = lista(s.etapas).map(e => `<div style="display:flex;align-items:center;gap:22px;padding:16px 0;border-bottom:2px dashed #C9CFDB">
        <span style="flex:none;width:46px;height:46px;border:5px solid ${COR.azul};border-radius:8px"></span>
        <span style="${TITULO};font-size:52px;line-height:1;color:${COR.navy}">${esc(e)}</span>
        <span style="flex:1;height:3px;background:#E1E5EC;margin-left:6px"></span></div>`).join('');
    return `<div style="position:absolute;inset:0;background:${t.bg}"></div>
      <div style="position:absolute;left:100px;right:100px;top:90px;display:flex;flex-direction:column;gap:18px;z-index:3">
        ${kicker(s.kicker, t)}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 150}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.navyFundo })).join('<br>')}</h1>
      </div>
      <div style="position:absolute;left:150px;width:760px;top:${s.folhaY || 600}px;height:${s.folhaH || 540}px;background:#fff;transform:rotate(-4deg);transform-origin:top left;box-shadow:0 40px 80px rgba(8,16,40,.45);padding:46px 60px;z-index:2">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:24px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${COR.azul};padding-bottom:14px;border-bottom:4px solid ${COR.azul}"><span>${esc(s.folha || 'Estrutura da peça')}</span><span style="color:#9AA3B5">${esc(s.folhaDir || '')}</span></div>
        ${etapas}
      </div>
      ${s.caso ? `<div style="position:absolute;right:90px;top:${(s.folhaY || 600) - 70}px;transform:rotate(10deg);border:8px solid ${COR.vermelho};outline:3px solid ${COR.vermelho};outline-offset:6px;color:${COR.vermelho};background:rgba(255,255,255,.92);padding:8px 26px 2px;text-align:center;z-index:4"><div style="font-size:22px;font-weight:800;letter-spacing:.2em">CASO</div><div style="${TITULO};font-size:110px;line-height:.9">${esc(s.caso)}</div></div>` : ''}
      <img src="../assets/pencil.png" style="position:absolute;right:40px;bottom:150px;width:260px;transform:rotate(-30deg);z-index:4;filter:drop-shadow(0 24px 30px rgba(8,16,40,.4))">
      ${pe(t, true)}`;
  },
  // Trunfo: cartas de super-herói (jogo de cartas) com os atributos do cargo. 1 carta no centro ou 2
  // inclinadas lado a lado. Campos: pre, titulo, ts, cartas [{nome, foto, numero, fotoPos}] (sem foto =
  // silhueta com "?"), atributos [[rotulo, valor]] (valor 0 sai em vermelho), cartaRotulo, cartasY.
  trunfo(s, t, c) {
    const cartas = lista(s.cartas), duas = cartas.length > 1;
    const w = duas ? 400 : 520, hFoto = duas ? (lista(s.atributos).length > 3 ? 250 : 310) : 380;
    const attrs = lista(s.atributos).map(([r, v]) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:${duas ? 7 : 11}px 0;border-bottom:2px solid #E1E5EC">
        <span style="font-size:${duas ? 23 : 27}px;font-weight:700;color:${COR.navy}">${esc(r)}</span>
        <span style="${TITULO};font-size:${duas ? 40 : 48}px;line-height:1;color:${+v === 0 ? COR.vermelho : COR.azul}">${esc(v)}</span></div>`).join('');
    const silhueta = `<svg viewBox="0 0 200 160" style="position:absolute;inset:0;width:100%;height:100%" preserveAspectRatio="xMidYMax meet"><circle cx="100" cy="62" r="36" fill="#2A3A5C"/><path d="M30 160c4-40 34-58 70-58s66 18 70 58z" fill="#2A3A5C"/></svg>
      <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;${TITULO};font-size:${duas ? 170 : 220}px;color:${COR.vermelho};text-shadow:0 8px 0 ${COR.navyFundo}">?</div>`;
    const carta = (k, i) => {
      const rot = duas ? (i ? 5 : -5) : -3;
      const x = duas ? (i ? 590 : 90) : (1080 - w) / 2;
      return `<div style="position:absolute;left:${x}px;top:${s.cartasY || (duas ? 620 : 520)}px;width:${w}px;background:#fff;border-radius:26px;padding:16px;transform:rotate(${rot}deg);box-shadow:0 34px 70px rgba(8,16,40,.5);z-index:${3 + i}">
        <div style="border:5px solid ${COR.navyFundo};border-radius:16px;overflow:hidden">
          <div style="display:flex;justify-content:space-between;align-items:center;background:${COR.navyFundo};color:#fff;padding:10px 16px">
            <span style="font-size:22px;font-weight:800;letter-spacing:.16em">${esc(s.cartaRotulo || 'PRESIDENTE')}</span>
            <span style="background:${COR.vermelho};${TITULO};font-size:30px;line-height:1;padding:4px 10px 0;border-radius:6px">${esc(k.numero || (i ? 'B1' : 'A1'))}</span></div>
          <div style="position:relative;height:${hFoto}px;background:radial-gradient(circle at 50% 30%,#3D6FE0 0%,${COR.azulFundo} 70%);overflow:hidden">
            ${k.foto ? `<img src="${foto(c, k.foto)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(k.fotoPos || 'center top')}">` : silhueta}
            <div style="position:absolute;left:0;right:0;bottom:0;background:linear-gradient(0deg,rgba(18,26,39,.9),rgba(18,26,39,0));padding:40px 16px 10px;${TITULO};font-size:${duas ? 50 : 60}px;line-height:.9;color:#fff">${esc(k.nome)}</div></div>
          <div style="padding:6px 16px 10px">${attrs}</div>
        </div></div>`;
    };
    return `<div style="position:absolute;right:-230px;top:-230px;width:520px;height:520px;border:80px solid ${COR.vermelho};border-radius:50%;z-index:1"></div>
      <div style="position:absolute;left:-260px;bottom:-200px;width:520px;height:520px;border:70px solid rgba(255,255,255,.12);border-radius:50%;z-index:1"></div>
      <div style="position:absolute;left:100px;right:100px;top:${s.topo || 90}px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;z-index:3">
        ${s.pre ? `<span style="background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 18px">${esc(s.pre)}</span>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 118}px;line-height:1.04;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.navyFundo })).join('<br>')}</h1>
        ${s.texto ? `<p style="margin:6px 0 0;font-size:40px;font-weight:600;line-height:1.25;color:#E6ECFA">${rico(s.texto, t)}</p>` : ''}
      </div>
      ${cartas.map(carta).join('')}
      ${s.selo ? `<div style="position:absolute;left:50%;top:${(s.cartasY || 560) + 300}px;transform:translateX(-50%) rotate(-8deg);width:150px;height:150px;border-radius:50%;background:${COR.vermelho};display:flex;align-items:center;justify-content:center;${TITULO};font-size:70px;color:#fff;box-shadow:0 18px 40px rgba(8,16,40,.45);z-index:8">${esc(s.selo)}</div>` : ''}
      ${pe(t, true)}`;
  },
  // Plenário: título no alto e as fotos dos membros de um tribunal num arco (como as cadeiras do plenário),
  // com o anel na cor do grupo de origem e a legenda embaixo. Campos: pre, titulo, ts, numero (no meio do
  // arco), numeroTexto, assentos [{foto, grupo}], grupos {nome: cor} (cores: vermelho, branco, claro, navy).
  plenario(s, t, c) {
    const cores = { vermelho: COR.vermelho, branco: '#fff', claro: COR.azulClaro, navy: COR.navyFundo };
    const grupos = s.grupos || {};
    const corDe = g => cores[grupos[g]] || '#fff';
    const as = lista(s.assentos), n = as.length, R = s.raio || 370, cx = 540, cy = s.arcoY || 990, d = s.diam || 200;
    const assentos = as.map((a, i) => {
      const ang = Math.PI - (n > 1 ? i / (n - 1) : .5) * Math.PI, x = cx + R * Math.cos(ang), y = cy - R * Math.sin(ang);
      return `<div data-foto style="position:absolute;left:${Math.round(x - d / 2)}px;top:${Math.round(y - d / 2)}px;width:${d}px;height:${d}px;border-radius:50%;border:9px solid ${corDe(a.grupo)};overflow:hidden;background:${COR.navyFundo};box-shadow:0 20px 40px rgba(8,16,40,.45);z-index:3">
        <img src="${foto(c, a.foto)}" style="width:100%;height:100%;object-fit:cover;transform:scale(1.08);object-position:${esc(a.fotoPos || 'center 30%')}"></div>`;
    }).join('');
    const legenda = Object.keys(grupos).map(g => `<span style="display:flex;align-items:center;gap:12px;font-size:28px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#fff"><span style="width:26px;height:26px;border-radius:50%;border:7px solid ${corDe(g)}"></span>${esc(g)}</span>`).join('');
    return `<div style="position:absolute;right:-230px;top:-230px;width:520px;height:520px;border:80px solid ${COR.vermelho};border-radius:50%;z-index:1"></div>
      <div style="position:absolute;left:${cx - R - 40}px;top:${cy - R - 40}px;width:${2 * R + 80}px;height:${2 * R + 80}px;border-radius:50%;border:3px dashed rgba(255,255,255,.25);z-index:1"></div>
      <div style="position:absolute;left:100px;right:100px;top:${s.topo || 90}px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;z-index:3">
        ${s.pre ? `<span style="background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 18px">${esc(s.pre)}</span>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 150}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.navyFundo })).join('<br>')}</h1>
      </div>
      ${assentos}
      <div style="position:absolute;left:${cx - 210}px;width:420px;top:${cy - R + 140}px;display:flex;flex-direction:column;align-items:center;text-align:center;z-index:3">
        ${s.numero ? `<div style="${TITULO};font-size:${s.tn || 250}px;line-height:.8;color:transparent;-webkit-text-stroke:6px #fff">${esc(s.numero)}</div>` : ''}
        ${s.numeroTexto ? `<div style="margin-top:10px;font-size:32px;font-weight:700;line-height:1.2;color:#fff">${rico(s.numeroTexto, t)}</div>` : ''}
      </div>
      <div style="position:absolute;left:0;right:0;top:${cy + d / 2 + 34}px;display:flex;justify-content:center;gap:36px;z-index:3">${legenda}</div>
      ${pe(t, true)}`;
  },
  // Produto (livro, apostila): a foto do produto (PNG sem fundo em fotos/) grande e inclinada à direita,
  // com o título à esquerda. Campos: pre, titulo, ts, texto, produto {img, h, x, y, rot}, selo (bola vermelha,
  // ex.: "11ª edição"), hashtag (balão no pé: "Comente #X").
  produto(s, t, c) {
    const p = s.produto || {};
    return `<div style="position:absolute;right:-230px;top:-230px;width:520px;height:520px;border:80px solid ${COR.vermelho};border-radius:50%;z-index:1"></div>
      <div style="position:absolute;left:-200px;bottom:-260px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.18),rgba(255,255,255,0) 70%);z-index:1"></div>
      <img data-foto src="${foto(c, p.img)}" style="position:absolute;left:${p.x ?? 470}px;top:${p.y ?? 500}px;height:${p.h || 720}px;transform:rotate(${p.rot ?? 6}deg);filter:drop-shadow(0 40px 60px rgba(8,16,40,.55));z-index:3">
      <div data-area style="position:absolute;left:100px;width:${s.largura || 520}px;top:${s.topo || 110}px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;z-index:4">
        ${s.pre ? `<span style="background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 18px">${esc(s.pre)}</span>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 130}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.navyFundo })).join('<br>')}</h1>
        ${s.texto ? `<p style="margin:4px 0 0;font-size:36px;font-weight:600;line-height:1.25;color:#E6ECFA">${rico(s.texto, t)}</p>` : ''}
      </div>
      ${s.selo ? `<div style="position:absolute;left:${s.seloX ?? 380}px;top:${s.seloY ?? 820}px;transform:rotate(-10deg);width:190px;height:190px;border-radius:50%;background:${COR.vermelho};display:flex;align-items:center;justify-content:center;text-align:center;${TITULO};font-size:50px;line-height:.95;color:#fff;box-shadow:0 18px 40px rgba(8,16,40,.45);z-index:6">${lista(s.selo).map(esc).join('<br>')}</div>` : ''}
      ${s.hashtag ? `<div style="position:absolute;left:100px;bottom:170px;background:#fff;color:${COR.azul};border-radius:40px 40px 40px 0;padding:22px 36px;font-size:40px;font-weight:800;box-shadow:0 20px 40px rgba(8,16,40,.35);z-index:6">Comente ${esc(s.hashtag)}</div>` : ''}
      ${s.semArraste ? pe(t, true).replace(/<div[^>]*>Arraste →<\/div>/, '') : pe(t, true)}`;
  },
  // Caso autoral: personagem/famoso recortado (PNG sem fundo) na frente do título gigante (o título fica
  // atrás da cabeça, efeito de revista), luz suave atrás da pessoa, etiqueta "Qual é a peça?" e o nome do
  // personagem numa ficha. Tema blue (azul) ou dark (escuro). Campos: kicker, titulo, ts, tituloY, recorte
  // {img, h, x}, nome (ex.: "Rony Weasley"), nomeRotulo (padrão "Personagem do caso"), selo (ex.: "Caso 08").
  autoral(s, t, c) {
    const r = s.recorte || {}, h = r.h || 900, escuro = s.tema === 'dark';
    const fundo = escuro ? COR.navyFundo : COR.azulFundo;
    const luz = escuro ? 'rgba(11,79,216,.55)' : 'rgba(143,176,255,.55)';
    const ty = s.tituloY || 250;
    return `<div style="position:absolute;inset:0;background:repeating-linear-gradient(-55deg,rgba(255,255,255,${escuro ? .035 : .05}) 0 2px,transparent 2px 46px);z-index:1"></div>
      <div style="position:absolute;left:50%;top:${1350 - h - 40}px;transform:translateX(-50%);width:1100px;height:1100px;background:radial-gradient(circle,${luz} 0%,rgba(0,0,0,0) 62%);z-index:1"></div>
      <div style="position:absolute;left:0;right:0;top:${ty}px;text-align:center;z-index:2">
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || tamanho(s.titulo, 330, 1000)}px;line-height:.82;color:${escuro ? '#fff' : '#fff'};letter-spacing:.01em;text-shadow:0 14px 40px rgba(8,16,40,.35)">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.vermelho })).join('<br>')}</h1>
      </div>
      ${s.kicker ? `<div style="position:absolute;left:0;right:0;top:${ty - 78}px;display:flex;align-items:center;justify-content:center;gap:26px;font-size:40px;font-weight:800;font-style:italic;letter-spacing:.22em;text-transform:uppercase;color:#fff;white-space:nowrap;z-index:3"><span style="width:110px;height:3px;background:${COR.azulClaro}"></span>${esc(s.kicker)}<span style="width:110px;height:3px;background:${COR.azulClaro}"></span></div>` : ''}
      ${r.img ? `<img data-foto src="${foto(c, r.img)}" style="position:absolute;left:${r.x != null ? r.x + 'px' : '50%'};bottom:0;height:${h}px;${r.x != null ? '' : 'transform:translateX(-50%);'}filter:drop-shadow(0 24px 50px rgba(8,16,40,.5));z-index:4">` : ''}
      <div style="position:absolute;left:0;right:0;bottom:0;height:330px;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,${fundo} 88%);z-index:5"></div>
      ${s.nome ? `<div style="position:absolute;left:80px;bottom:150px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;z-index:6">
        <span style="font-size:24px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.azulClaro}">${esc(s.nomeRotulo || 'Personagem do caso')}</span>
        <span style="${TITULO};font-size:72px;line-height:.9;color:#fff">${esc(s.nome)}</span></div>` : ''}
      ${s.selo ? `<div style="position:absolute;right:80px;bottom:172px;transform:rotate(-6deg);background:${COR.vermelho};color:#fff;${TITULO};font-size:54px;line-height:1;padding:12px 22px 6px;box-shadow:0 14px 30px rgba(8,16,40,.35);z-index:6">${esc(s.selo)}</div>` : ''}
      <div style="position:absolute;left:80px;top:60px;display:flex;align-items:center;gap:18px;z-index:6"><span style="font-size:30px;font-weight:800;color:#fff">${PERFIL}</span><span style="display:flex;gap:7px">${'<span style="width:9px;height:9px;border-radius:50%;background:#fff"></span>'.repeat(3)}</span></div>
      <div style="position:absolute;right:80px;top:76px;width:420px;height:3px;background:rgba(255,255,255,.8);z-index:6"></div>
      ${s.rodape ? `<div style="position:absolute;left:80px;right:80px;bottom:70px;font-size:24px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fff;z-index:6">${esc(s.rodape)}</div>` : ''}`;
  },
  // Notícia: foto no alto (até a metade), etiqueta inclinada ("Notícia urgente") na emenda e a manchete
  // embaixo, no navy. Campos: foto, fotoPos, fotoH (px, padrão 760), etiqueta, titulo (use [[caixa]]), ts,
  // texto (linha fina opcional), fonte (crédito no pé).
  noticia(s, t, c) {
    const fh = s.fotoH || 760;
    return `<img data-foto src="${foto(c, s.foto)}" style="position:absolute;left:0;top:0;width:1080px;height:${fh}px;object-fit:cover;object-position:${esc(s.fotoPos || 'center top')};z-index:1">
      <div style="position:absolute;left:0;right:0;top:${fh}px;bottom:0;background:linear-gradient(180deg,${COR.azulFundo} 0%,${COR.navyFundo} 100%);z-index:1"></div>
      <div style="position:absolute;left:0;right:0;top:${fh}px;height:10px;background:#fff;z-index:2"></div>
      <div style="position:absolute;left:60px;top:${fh - 92}px;transform:skewX(-10deg);background:${COR.azul};border:5px solid #fff;box-shadow:0 18px 30px rgba(8,16,40,.35);padding:14px 44px 10px;z-index:4"><div style="transform:skewX(10deg);${TITULO};font-size:76px;line-height:1;color:#fff">${esc(s.etiqueta || 'Notícia urgente')}</div></div>
      <div data-area style="position:absolute;left:90px;right:90px;top:${fh + 80}px;bottom:150px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:20px;text-align:center;z-index:3">
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 92}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.08 : .95};color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.vermelho })).join('<br>')}</h1>
        ${s.texto ? `<p data-corpo style="margin:0;font-size:34px;font-weight:500;line-height:1.3;color:#C9D4EA">${rico(s.texto, TEMAS.dark)}</p>` : ''}
      </div>
      <div style="position:absolute;left:90px;right:90px;bottom:62px;display:flex;align-items:center;gap:24px;z-index:3"><span style="font-size:30px;font-weight:700;color:#fff">${PERFIL}</span><span style="flex:1;height:3px;background:rgba(255,255,255,.7)"></span>${s.fonte ? `<span style="font-size:22px;font-weight:600;color:#C9D4EA">${esc(s.fonte)}</span>` : ''}</div>`;
  },
  // Urgente (plantão de TV): foto em tela cheia, selo "Urgente" com bolinha vermelha no alto e tarja de
  // manchete embaixo (faixa azul com o rótulo + caixa branca com a manchete) e letreiro vermelho no pé.
  // Campos: foto, fotoPos, selo (padrão "Urgente"), rotulo (padrão "Plantão Constitucional"), titulo, ts,
  // letreiro (texto do pé), hora.
  urgente(s, t, c) {
    return `<img data-foto src="${foto(c, s.foto)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.fotoPos || 'center top')};z-index:1">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,26,39,.55) 0%,rgba(18,26,39,0) 22%,rgba(18,26,39,0) 45%,rgba(18,26,39,.85) 72%,#121A27 100%);z-index:1"></div>
      <div style="position:absolute;left:70px;top:70px;display:flex;align-items:center;gap:16px;background:${COR.vermelho};color:#fff;padding:12px 26px 8px;z-index:4"><span style="width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 0 0 7px rgba(255,255,255,.35)"></span><span style="${TITULO};font-size:58px;line-height:1">${esc(s.selo || 'Urgente')}</span></div>
      ${s.hora ? `<div style="position:absolute;right:70px;top:78px;background:rgba(18,26,39,.75);color:#fff;font-size:34px;font-weight:800;letter-spacing:.06em;padding:10px 20px;z-index:4">${esc(s.hora)}</div>` : ''}
      <div data-area style="position:absolute;left:60px;right:60px;bottom:170px;display:flex;flex-direction:column;z-index:4">
        <div style="align-self:flex-start;background:${COR.azul};color:#fff;font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:12px 24px">${esc(s.rotulo || 'Plantão Constitucional')}</div>
        <div style="background:#fff;padding:26px 30px 20px;border-left:16px solid ${COR.vermelho};box-shadow:0 24px 50px rgba(8,16,40,.45)"><h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 86}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.08 : .95};color:${COR.navy}">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.azul })).join('<br>')}</h1></div>
      </div>
      <div style="position:absolute;left:0;right:0;bottom:70px;height:70px;background:${COR.vermelho};display:flex;align-items:center;overflow:hidden;z-index:4">
        <span style="flex:none;height:100%;display:flex;align-items:center;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:800;padding:0 26px">${PERFIL}</span>
        <span style="white-space:nowrap;font-size:30px;font-weight:700;color:#fff;padding-left:26px">${esc(s.letreiro || '')}</span></div>
      <div style="position:absolute;right:70px;bottom:18px;font-size:24px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:4">Arraste →</div>`;
  },
  // Número gigante vazado (listas: "5 erros…", "3 dicas…").
  numero(s, t) {
    return `<div style="position:absolute;left:70px;top:40px;${TITULO};font-size:${s.tn || 760}px;line-height:.8;color:transparent;-webkit-text-stroke:8px ${t.escuro ? 'rgba(255,255,255,.55)' : COR.azul};z-index:2">${esc(s.numero)}</div>
      <div data-area style="position:absolute;left:110px;right:110px;top:760px;bottom:190px;display:flex;flex-direction:column;justify-content:flex-end;gap:24px;z-index:3">
        ${kicker(s.kicker, t)}${titulo(s, t, 150, 860)}${s.texto ? corpo(s, t, 40) : ''}
      </div>${pe(t)}`;
  },
  // Comparação: dois blocos na diagonal e o selo VS no meio.
  versus(s, t) {
    const [a, b] = lista(s.lados);
    const px = w => Math.min(s.ts || 260, Math.floor(820 / (Math.max(...String(w).split(/\s+/).map(p => p.length), 1) * 0.44)));
    return `<div style="position:absolute;inset:0;background:${COR.navyFundo};clip-path:polygon(0 58%,100% 42%,100% 100%,0 100%);z-index:1"></div>
      <div style="position:absolute;left:110px;right:110px;top:150px;display:flex;flex-direction:column;gap:18px;z-index:3">
        ${kicker(s.kicker, t)}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${px(a)}px;line-height:${String(a).includes('[[') ? 1.08 : .88};color:#fff">${rico(a, t)}</h1>
      </div>
      <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-8deg);width:230px;height:230px;border-radius:50%;background:${COR.vermelho};display:flex;align-items:center;justify-content:center;${TITULO};font-size:120px;color:#fff;box-shadow:0 20px 50px rgba(8,16,40,.45);z-index:4">VS</div>
      <div data-area style="position:absolute;left:110px;right:110px;top:800px;bottom:190px;display:flex;flex-direction:column;align-items:flex-end;justify-content:flex-start;gap:18px;text-align:right;z-index:3">
        <h1 style="${TITULO};margin:0;font-size:${px(b)}px;line-height:.88;color:${COR.azulClaro}">${rico(b, t)}</h1>
        ${s.texto ? corpo(s, { ...t, txt: '#E4E8F0' }, 38) : ''}
      </div>${pe(TEMAS.dark, true)}`;
  },
  // Pergunta: interrogação gigante saindo pela direita e, se houver, as opções de resposta.
  pergunta(s, t) {
    return `<div style="position:absolute;right:-120px;top:60px;${TITULO};font-size:1250px;line-height:.8;color:${t.escuro ? 'rgba(255,255,255,.1)' : 'rgba(11,79,216,.1)'};z-index:1">?</div>
      <div data-area style="position:absolute;left:110px;right:200px;top:150px;bottom:190px;display:flex;flex-direction:column;justify-content:center;gap:34px;z-index:3">
        ${kicker(s.kicker, t)}${titulo(s, t, 150, 770)}${s.texto ? corpo(s, t, 40) : ''}
        ${lista(s.opcoes).length ? `<div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:10px">${lista(s.opcoes).map((o, i) => `<span style="border-radius:40px 40px 40px 0;padding:22px 48px;font-size:46px;font-weight:800;${i ? `border:4px solid ${t.acento};color:${t.tit}` : `background:${t.caixa};color:#fff`}">${esc(o)}</span>`).join('')}</div>` : ''}
      </div>${pe(t)}`;
  },
  // Manchete de jornal: cabeçalho "O Libero", fios duplos, manchete e linha fina.
  manchete(s, t) {
    const fio = `<div style="height:10px;border-top:3px solid ${COR.navy};border-bottom:3px solid ${COR.navy}"></div>`;
    return `<div style="position:absolute;left:90px;right:90px;top:110px;display:flex;flex-direction:column;gap:14px;z-index:3">
        <div style="display:flex;justify-content:space-between;font-size:24px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${COR.navy}"><span>${esc(s.edicao || 'Edição extra')}</span><span>${esc(s.secao || 'Constitucional')}</span></div>
        ${fio}
        <div style="${TITULO};text-align:center;font-size:150px;line-height:.9;color:${COR.navy}">O Libero</div>
        ${fio}
      </div>
      <div data-area style="position:absolute;left:90px;right:90px;top:470px;bottom:190px;display:flex;flex-direction:column;justify-content:flex-start;gap:30px;z-index:3">
        ${kicker(s.kicker, t)}${titulo(s, t, 150, 900)}
        ${s.texto ? `<div style="border-top:3px solid ${COR.navy};padding-top:24px">${corpo(s, t, 40)}</div>` : ''}
      </div>${pe(t)}`;
  },
};

// Print de tela no CTA (ex.: botão "Assinar" do perfil), com anel vermelho opcional em volta de um ponto.
const printCta = (src, d) => `<div data-print style="position:relative;align-self:stretch;margin-top:10px;border-radius:26px;overflow:visible;box-shadow:0 26px 50px rgba(10,20,40,.35)">
  <img src="${src}" style="display:block;width:100%;border-radius:26px">
  ${d ? `<div style="position:absolute;left:${d[0]}%;top:${d[1]}%;width:${d[2]}%;height:${d[3]}%;border:8px solid ${COR.vermelho};border-radius:999px;transform:scale(1.18)"></div>` : ''}</div>`;


// Gráficos (tipo "grafico", campo "modo"): barras, colunas, faixas (intervalos num eixo), placar
// (votação empilhada) e rosca (percentual). Campos comuns: kicker, titulo, texto (abaixo), fonte (pé).
function grafico(s, t) {
  const cheio = t === TEMAS.light ? COR.azul : t === TEMAS.blue ? '#fff' : COR.azulClaro;
  const vazio = t.escuro ? 'rgba(255,255,255,.16)' : COR.linhaLight;
  const forte = COR.vermelho;
  const cor = it => it.destaque ? forte : it.apagado ? vazio : cheio;
  const num = (v, px, c = t.tit) => `<span style="${TITULO};font-size:${px}px;line-height:.9;color:${c}">${rico(String(v), t)}</span>`;
  const rot = (v, px = 30, extra = '') => `<span data-corpo style="font-size:${px}px;font-weight:700;line-height:1.2;color:${t.txt}${extra}">${rico(String(v), t)}</span>`;
  const itens = lista(s.itens);
  let g = '';
  if (s.modo === 'barras') {
    const max = s.max || Math.max(...itens.map(i => +i.valor), 1);
    g = `<div style="display:flex;flex-direction:column;gap:30px">${itens.map(i => `<div style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px">${rot(i.rotulo, 32)}${num(i.texto ?? i.valor, 72, i.destaque ? forte : t.tit)}</div>
      <div style="height:46px;background:${vazio};position:relative"><div style="position:absolute;left:0;top:0;bottom:0;width:${(+i.valor / max) * 100}%;background:${cor(i)}"></div></div>
      ${i.nota ? rot(i.nota, 26, ';font-weight:500;opacity:.8') : ''}</div>`).join('')}</div>`;
  } else if (s.modo === 'colunas') {
    const max = s.max || Math.max(...itens.map(i => +i.valor), 1), h = s.altura || 460;
    g = `<div style="display:flex;align-items:flex-end;justify-content:center;gap:${s.gap || 90}px;height:${h + 150}px;border-bottom:4px solid ${t.txt}">${itens.map(i => `<div style="display:flex;flex-direction:column;align-items:center;gap:16px;width:${s.largCol || 230}px">
      ${num(i.texto ?? i.valor, 110, i.destaque ? forte : t.tit)}
      <div style="width:100%;height:${Math.round((+i.valor / max) * h)}px;background:${cor(i)}"></div></div>`).join('')}</div>
      <div style="display:flex;justify-content:center;gap:${s.gap || 90}px;margin-top:-14px">${itens.map(i => `<div style="width:${s.largCol || 230}px;text-align:center">${rot(i.rotulo, 30)}</div>`).join('')}</div>`;
  } else if (s.modo === 'faixas') {
    const [a, b] = s.eixo || [0, 100], pos = v => ((v - a) / (b - a)) * 100;
    const marcas = lista(s.marcas || [a, b]);
    g = `<div style="display:flex;flex-direction:column;gap:22px;padding:0 36px">${itens.map(i => `<div style="display:flex;flex-direction:column;gap:14px">
      <div style="padding:0 0">${rot(i.rotulo, 32)}</div>
      <div style="position:relative;height:104px">
        <div style="position:absolute;left:0;right:0;top:64px;height:4px;background:${vazio}"></div>
        <div style="position:absolute;left:${pos(i.de)}%;width:${pos(i.ate) - pos(i.de)}%;top:44px;height:44px;background:${cor(i)}"></div>
        <div style="position:absolute;left:${pos(i.de)}%;top:-10px;transform:translateX(-50%)">${num(i.textoDe ?? i.de, 50, i.destaque ? forte : t.tit)}</div>
        <div style="position:absolute;left:${pos(i.ate)}%;top:-10px;transform:translateX(-50%)">${num(i.textoAte ?? i.ate, 50, i.destaque ? forte : t.tit)}</div>
      </div></div>`).join('')}
      <div style="position:relative;height:40px;border-top:3px solid ${t.txt}">${marcas.map(m => `<div style="position:absolute;left:${pos(m)}%;top:-14px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px"><span style="width:3px;height:22px;background:${t.txt}"></span>${rot(m, 24, ';font-weight:600')}</div>`).join('')}</div>
      ${s.unidade ? rot(s.unidade, 26, ';font-weight:500;opacity:.8;text-align:right') : ''}</div>`;
  } else if (s.modo === 'placar') {
    g = `<div style="display:flex;flex-direction:column;gap:48px">${itens.map(i => {
      const tot = (+i.sim) + (+i.nao) + (+(i.abst || 0));
      return `<div style="display:flex;flex-direction:column;gap:14px">${rot(i.rotulo, 32)}
        <div style="display:flex;height:70px">
          <div style="width:${i.sim / tot * 100}%;background:${cheio};display:flex;align-items:center;padding-left:20px">${num(i.sim, 56, t === TEMAS.light ? '#fff' : t === TEMAS.blue ? COR.azul : COR.navyFundo)}</div>
          <div style="width:${i.nao / tot * 100}%;background:${forte};display:flex;align-items:center;justify-content:flex-end;padding-right:20px">${num(i.nao, 56, '#fff')}</div>
          ${i.abst ? `<div style="width:${i.abst / tot * 100}%;background:${vazio}"></div>` : ''}</div>
        <div style="display:flex;justify-content:space-between">${rot('Sim', 26, ';font-weight:600')}${rot(i.abst ? `Não · ${i.abst} abstenções` : 'Não', 26, ';font-weight:600')}</div></div>`;
    }).join('')}</div>`;
  } else if (s.modo === 'rosca') {
    const v = +s.valor, d = s.diametro || 440;
    g = `<div style="display:flex;align-items:center;gap:56px">
      <div style="flex:none;width:${d}px;height:${d}px;border-radius:50%;background:conic-gradient(${forte} 0 ${v}%, ${vazio} ${v}% 100%);display:flex;align-items:center;justify-content:center">
        <div style="width:${d * .62}px;height:${d * .62}px;border-radius:50%;background:${t.escuro ? COR.navyFundo : COR.off};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">${num(s.centro ?? `${v}%`, d * .24)}${s.centroSub ? rot(s.centroSub, 24, ';font-weight:600;text-align:center') : ''}</div></div>
      <div style="display:flex;flex-direction:column;gap:26px">${itens.map(i => `<div style="display:flex;flex-direction:column;gap:4px">${num(i.valor, 70, i.destaque ? forte : t.tit)}${rot(i.rotulo, 28, ';font-weight:500')}</div>`).join('')}</div></div>`;
  }
  return area(`${kicker(s.kicker, t)}${titulo(s, t, 110, 860)}${g}${s.texto ? corpo(s, t, s.corpo || 32) : ''}${s.fonte ? `<div style="font-size:22px;font-weight:500;color:${t.txt};opacity:.7">Fonte: ${esc(s.fonte)}</div>` : ''}`);
}

const TIPOS = {
  grafico,
  // Uma opção da votação: a imagem grande ("img", em fotos/) com o número numa bola vermelha.
  opcao(s, t, c) {
    const h = s.h || 900, w = Math.round(h * (s.proporcao || 17 / 24));
    return `<div style="position:absolute;left:${(1080 - w) / 2}px;top:${s.topo || 170}px;width:${w}px;height:${h}px;z-index:3">
        <img data-foto src="${foto(c, s.img)}" style="display:block;width:100%;height:100%;object-fit:cover;box-shadow:0 30px 60px rgba(8,16,40,.4)">
        <span style="position:absolute;left:-60px;top:-50px;width:150px;height:150px;border-radius:50%;background:${COR.vermelho};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;${TITULO};line-height:.9;box-shadow:0 16px 30px rgba(8,16,40,.35);transform:rotate(-8deg)"><span style="font-size:26px;letter-spacing:.08em">${esc(s.rotulo || 'Opção')}</span><span style="font-size:80px">${esc(s.numero)}</span></span></div>`;
  },
  capa(s, t, c) {
    if (s.estilo && CAPAS[s.estilo]) return CAPAS[s.estilo](s, t, c);
    const tag = `<div style="position:absolute;left:110px;bottom:72px;background:${t === TEMAS.blue ? COR.navyFundo : COR.azul};color:#fff;font-size:30px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>
      ${s.semArraste ? '' : `<div style="position:absolute;right:110px;bottom:80px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${s.foto ? '#fff' : t.txt};z-index:4">Arraste →</div>`}`;
    // Fundo em tela cheia: foto do autor ("foto") ou foto de banco ("imagem", salvo imagemModo "cartao").
    // A foto de banco ganha um véu azul da paleta para "ornar" com o perfil.
    const telaCheia = s.foto ? foto(c, s.foto) : s.imagem && s.imagemModo !== 'cartao' ? `../imagens/${esc(s.imagem)}` : null;
    if (telaCheia) {
      return `<img data-foto src="${telaCheia}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.imagemPos || 'center top')}">
        ${s.foto ? '' : `<div style="position:absolute;inset:0;background:${COR.azul};opacity:.22;mix-blend-mode:multiply"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,57,168,.45) 0%,rgba(18,26,39,0) 28%)"></div>`}
        <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,26,39,0) 30%,rgba(18,26,39,.82) 62%,#121A27 92%)"></div>
        <div data-area data-rosto style="position:absolute;left:110px;right:110px;bottom:190px;display:flex;flex-direction:column;gap:22px;z-index:3">
          ${kicker(s.kicker, TEMAS.dark)}
          ${s.pre ? `<div style="font-size:52px;font-weight:600;line-height:1.1;color:#fff">${rico(s.pre, TEMAS.dark)}</div>` : ''}
          ${titulo(s, { ...TEMAS.dark, caixa: COR.azul }, 180, 860)}
          ${s.texto ? corpo(s, TEMAS.dark, 40) : ''}
        </div>${tag}`;
    }
    // Capa com "imagem" (foto de banco de imagens, em imagens/): cartão com moldura branca no alto e o
    // título embaixo. Fotos de até ~1024px não aguentam a tela cheia, mas ficam nítidas no cartão.
    let cartao = '';
    if (s.imagem && s.imagemModo === 'cartao') {
      cartao = `<div data-foto style="position:absolute;left:150px;top:110px;width:780px;height:560px;background:#fff;padding:18px;transform:rotate(-2deg);box-shadow:0 30px 60px rgba(8,16,40,.35);z-index:2"><img src="../imagens/${esc(s.imagem)}" style="display:block;width:100%;height:100%;object-fit:cover;object-position:${esc(s.imagemPos || 'center')}"></div>`;
      RESERVA = { ...RESERVA, topo: Math.max(RESERVA.topo, 730) };
    }
    return `${cartao}${area(`${kicker(s.kicker, t)}
      ${s.pre ? `<div style="font-size:56px;font-weight:600;line-height:1.1;color:${t.txt}">${rico(s.pre, t)}</div>` : ''}
      ${titulo(s, t, 190, 860)}
      ${s.texto ? corpo(s, t, 40) : ''}`, 110, 110, `;align-items:center;text-align:center${s.imagem ? ';gap:16px' : ''}`)}${tag}`;
  },
  texto(s, t) {
    const [pv, larg, lado] = palavraVertical(s, t);
    const margem = s.palavra ? 110 : 180;
    const esq = lado === 'left' ? Math.max(larg, 110) : margem, dir = lado === 'right' ? Math.max(larg, 110) : margem;
    return `${pv}${area(`${kicker(s.kicker, t)}${titulo(s, t, 125, 1080 - esq - dir)}${barra(t)}${corpo(s, t, s.corpo || 42)}`, esq, dir)}`;
  },
  impacto(s, t) {
    const bloco = t === TEMAS.blue ? COR.navyFundo : COR.azul;
    const linhas = lista(s.titulo);
    return area(`${kicker(s.kicker, t)}
      <div style="align-self:flex-start;background:${bloco};padding:26px 34px 18px"><h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || tamanho(linhas, 165, 780)}px;line-height:.86;color:#fff">${linhas.map(l => rico(l, t)).join('<br>')}</h1></div>
      ${s.sub ? `<div style="${TITULO};font-size:60px;line-height:.95;color:${t.tit}">${rico(s.sub, t)}</div>` : ''}`);
  },
  lei(s, t) {
    const cor = t === TEMAS.blue ? '#fff' : COR.azul;
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 120, 860)}
      <div style="border-left:8px solid ${cor};padding-left:32px"><p data-corpo style="margin:0;font-size:${s.corpo || 36}px;font-weight:700;line-height:1.3;color:${t.txt}">${rico(s.citacao, t)}</p></div>
      ${lista(s.traducao).map(p => `<p data-corpo style="margin:0;font-size:40px;font-weight:500;line-height:1.3;color:${t.txt}">${rico(p, t)}</p>`).join('')}`);
  },
  lista(s, t) {
    const romano = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    const itens = lista(s.itens).map((it, i) => `<div style="display:flex;gap:28px;align-items:baseline;padding:0 0 22px;border-bottom:2px solid ${t.linha}">
        <span style="flex:none;min-width:48px;font-size:28px;font-weight:800;color:${t.num}">${(k => s.marcador === 'romano' ? romano[k] : s.marcador === 'letra' ? 'abcdefghij'[k] + ')' : pad2(k + 1))(i + (s.inicio || 0))}</span>
        <span data-corpo style="font-size:${s.corpo || 40}px;font-weight:500;line-height:1.3;color:${t.txt}${s.riscado ? `;text-decoration:line-through;text-decoration-color:${COR.vermelho};text-decoration-thickness:5px;opacity:.75` : ''}">${rico(it, t)}</span></div>`).join('');
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 120, 860)}<div style="display:flex;flex-direction:column;gap:22px">${itens}</div>`);
  },
  // Teses cobradas num exame: ficha do exame, o caso em uma frase e as teses com o dispositivo.
  teses(s, t) {
    const [bg, fg] = t === TEMAS.light ? [COR.navy, '#fff'] : [COR.off, COR.navy];
    const itens = lista(s.itens).map(it => {
      const [tese, art] = typeof it === 'string' ? [it, ''] : [it.tese, it.artigo];
      return `<div style="display:flex;gap:24px;align-items:flex-start">
        <span style="flex:none;width:34px;height:34px;margin-top:8px;background:${t.acento};${t === TEMAS.light ? '' : `box-shadow:inset 0 0 0 4px ${t.acento}`}"></span>
        <div style="display:flex;flex-direction:column;gap:4px"><span data-corpo style="font-size:${s.corpo || 40}px;font-weight:700;line-height:1.2;color:${t.txt}">${rico(tese, t)}</span>
        ${art ? `<span data-corpo style="font-size:${Math.round((s.corpo || 40) * .78)}px;font-weight:600;letter-spacing:.02em;color:${t.kicker}">${rico(art, t)}</span>` : ''}</div></div>`;
    }).join('');
    return area(`<div style="display:flex;align-items:center;gap:22px;flex-wrap:wrap">
        ${s.exame ? `<span style="background:${bg};color:${fg};font-size:34px;font-weight:800;letter-spacing:.06em;padding:10px 20px">${esc(s.exame)}</span>` : ''}${kicker(s.kicker, t)}</div>
      ${titulo(s, t, 110, 860)}
      ${s.caso ? `<p data-corpo style="margin:0;font-size:${s.corpoCaso || 36}px;font-weight:500;line-height:1.3;color:${t.txt};opacity:.9">${rico(s.caso, t)}</p>` : ''}
      <div style="display:flex;flex-direction:column;gap:26px;border-top:3px solid ${t.linha};padding-top:30px">${itens}</div>`);
  },
  // Treino de peças: o enunciado numa folha (borda azul), com o rótulo do caso e o convite a responder.
  enunciado(s, t) {
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 110, 860)}
      <div style="background:#fff;border-left:14px solid ${COR.azul};padding:44px 48px;box-shadow:0 24px 50px rgba(8,16,40,.28);display:flex;flex-direction:column;gap:18px">
        ${lista(s.texto).map(p => `<p data-corpo style="margin:0;font-size:${s.corpo || 32}px;font-weight:500;line-height:1.38;color:${COR.navy};text-wrap:pretty">${rico(p, TEMAS.light)}</p>`).join('')}
      </div>
      ${s.rodape ? `<div style="font-size:30px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:${t.tit}">${rico(s.rodape, t)}</div>` : ''}`, 90, 90);
  },
  // Retratos: fotos redondas de pessoas (2 a 4) com nome e nota, entre o título e o texto. Campos: titulo,
  // pessoas [{foto, nome, nota, fotoPos}], texto, corpo, fonte (linha pequena no pé, ex.: crédito da composição).
  retratos(s, t, c) {
    const ps = lista(s.pessoas), d = s.diam || (ps.length > 3 ? 190 : ps.length > 2 ? 230 : 260);
    const anel = t === TEMAS.light ? COR.azul : t === TEMAS.blue ? '#fff' : COR.vermelho;
    const fotos = ps.map(p => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center">
        <div data-retrato style="width:${d}px;height:${d}px;border-radius:50%;border:9px solid ${anel};overflow:hidden;box-shadow:0 22px 44px rgba(8,16,40,.35)"><img src="${foto(c, p.foto)}" style="width:100%;height:100%;object-fit:cover;transform:scale(1.08);object-position:${esc(p.fotoPos || 'center 30%')}"></div>
        <div style="${TITULO};font-size:44px;line-height:.95;color:${t.tit}">${esc(p.nome)}</div>
        ${p.nota ? `<div style="font-size:22px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${t.kicker}">${esc(p.nota)}</div>` : ''}</div>`).join('');
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 120, 860)}
      <div style="display:flex;justify-content:center;gap:24px;margin:10px 0">${fotos}</div>
      ${barra(t)}${corpo(s, t, s.corpo || 38)}
      ${s.fonte ? `<div style="font-size:20px;font-weight:600;color:${t.txt};opacity:.6">${esc(s.fonte)}</div>` : ''}`, 90, 90);
  },
  // Pergunta de múltipla escolha: tema no título, a pergunta e as alternativas A–D (o gabarito fica no slide "gabarito").
  questao(s, t) {
    const [bgL, fgL] = t.escuro ? ['#fff', COR.azul] : [COR.azul, '#fff'];
    const ops = lista(s.opcoes).map((o, i) => `<div style="display:flex;align-items:center;gap:26px;padding:22px 28px;border:3px solid ${t.escuro ? 'rgba(255,255,255,.35)' : '#C9CFDB'};background:${t.escuro ? 'rgba(255,255,255,.06)' : '#fff'};border-radius:22px">
        <span style="flex:none;width:64px;height:64px;border-radius:50%;background:${bgL};color:${fgL};display:flex;align-items:center;justify-content:center;${TITULO};font-size:42px">${'ABCDE'[i]}</span>
        <span data-corpo style="font-size:${s.corpo || 34}px;font-weight:600;line-height:1.25;color:${t.txt}">${rico(o, t)}</span></div>`).join('');
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 120, 860)}${s.pergunta ? `<p data-corpo style="margin:0;font-size:${s.corpoPergunta || 40}px;font-weight:700;line-height:1.25;color:${t.tit}">${rico(s.pergunta, t)}</p>` : ''}
      <div style="display:flex;flex-direction:column;gap:18px">${ops}</div>`, 90, 90);
  },
  // Gabarito do treino: uma linha por pergunta, com a letra certa, o porquê e o artigo.
  gabarito(s, t) {
    const linhas = lista(s.itens).map(it => `<div style="display:flex;gap:26px;align-items:flex-start;padding-bottom:20px;border-bottom:2px solid ${t.linha}">
        <span style="flex:none;width:72px;height:72px;border-radius:50%;background:${t.escuro ? '#fff' : COR.azul};color:${t.escuro ? COR.azul : '#fff'};display:flex;align-items:center;justify-content:center;${TITULO};font-size:46px">${esc(it.letra)}</span>
        <div style="display:flex;flex-direction:column;gap:6px"><span style="font-size:24px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${t.kicker}">${esc(it.tema)}</span>
          <span data-corpo style="font-size:${s.corpo || 30}px;font-weight:500;line-height:1.28;color:${t.txt}">${rico(it.texto, t)}${it.artigo ? ` <b style="font-weight:800;white-space:nowrap">(${esc(it.artigo)})</b>` : ''}</span></div></div>`).join('');
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 120, 860)}<div style="display:flex;flex-direction:column;gap:20px">${linhas}</div>`, 90, 90);
  },
  frases(s, t) {
    const [bg, fg] = t === TEMAS.light ? [COR.azul, '#fff'] : [COR.off, COR.azul];
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 120, 860)}
      <div style="display:flex;flex-direction:column;align-items:flex-start;gap:18px">${lista(s.frases).map(f => `<span data-corpo style="background:${bg};color:${fg};font-size:44px;font-weight:600;line-height:1.2;padding:18px 26px">“${rico(f, t)}”</span>`).join('')}</div>`);
  },
  balao(s, t) {
    const bg = t === TEMAS.blue ? COR.navyFundo : COR.azul;
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 120, 860)}
      <div style="position:relative;background:${bg};border-radius:56px 56px 56px 0;padding:72px 64px 64px">
        <div style="position:absolute;top:30px;right:44px;display:flex;gap:12px">${'<span style="width:22px;height:22px;border-radius:50%;background:#fff"></span>'.repeat(3)}</div>
        ${lista(s.texto).map(p => `<p data-corpo style="margin:0;font-size:${s.corpo || 46}px;font-weight:500;line-height:1.3;color:#fff">${rico(p, t)}</p>`).join('')}
      </div>`, 150, 150);
  },
  // "print" (ex.: print do perfil com o botão Assinar) numa moldura; "destaque" = [x, y, largura, altura] em %
  // da imagem para o anel vermelho que aponta o botão.
  cta(s, t, c) {
    const [bg, fg] = t === TEMAS.blue ? [COR.off, COR.azul] : [COR.azul, '#fff'];
    const polaroid = s.foto ? `<div data-foto style="position:absolute;right:70px;top:380px;background:#fff;padding:28px 28px 70px;transform:rotate(-3deg);box-shadow:0 30px 60px rgba(10,20,40,.35);z-index:2"><img src="${foto(c, s.foto)}" style="display:block;width:300px;height:375px;object-fit:${s.fotoFit || 'cover'};object-position:center ${s.fotoFit === 'contain' ? 'center' : 'top'}${s.fotoFit === 'contain' ? `;background:linear-gradient(170deg,${COR.azul},${COR.azulFundo})` : ''}"></div>` : '';
    // "centro": true centraliza título, texto e botão (CTA sem foto).
    const meio = s.centro && !s.foto;
    return `${polaroid}${area(`${kicker(s.kicker, t)}${titulo(s, t, s.foto ? 96 : 130, s.foto ? 480 : 860)}${barra(t)}${corpo(s, t, s.corpo || 40)}
      ${s.botao ? `<span style="align-self:${meio ? 'center' : 'flex-start'};background:${bg};color:${fg};border-radius:40px 40px 40px 0;padding:22px 40px;font-size:36px;font-weight:800;white-space:nowrap">${esc(s.botao)}</span>` : ''}
      ${s.print ? printCta(foto(c, s.print), s.destaque) : ''}`, 110, s.foto ? 490 : 110, meio ? ';align-items:center;text-align:center' : '')}`;
  },
};

export function renderCarrossel(c) {
  aplicarPaleta(c.paleta);
  const slides = lista(c.slides);
  const n = slides.length;
  const avisos = [];
  const pontes = lista(c.pontes);
  pontes.forEach(p => { if (!(p.entre >= 1 && p.entre < n)) avisos.push(`ponte "${p.img}": "entre" deve ser de 1 a ${n - 1}`); });
  slides.forEach((s, i) => {
    if (i >= 2 && s.tema === slides[i - 1].tema && s.tema === slides[i - 2].tema) avisos.push(`slides ${i - 1} a ${i + 1}: três fundos "${s.tema}" seguidos`);
    if (!TEMAS[s.tema]) avisos.push(`slide ${i + 1}: tema "${s.tema}" não existe (use blue, light ou dark)`);
  });
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Schibsted+Grotesk:wght@500;600;700;800&family=Figtree:wght@800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;font-family:'Schibsted Grotesk',sans-serif;-webkit-font-smoothing:antialiased}</style></head><body>
<div id="painel" style="position:relative;width:${n * 1080}px;height:1350px">
${slides.map((s, i) => {
    const telaCheia = (s.tipo === 'capa' && (s.foto || (s.imagem && s.imagemModo !== 'cartao'))) || s.fundoImagem;
    const t = TEMAS[telaCheia ? 'dark' : s.tema] || TEMAS.blue;
    // "fundoImagem" (slides internos): imagem em tela cheia atrás do texto, com véu azul e escurecida.
    const fundoImg = s.fundoImagem && s.tipo !== 'capa' ? `<img src="../imagens/${esc(s.fundoImagem)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.imagemPos || 'center')}"><div style="position:absolute;inset:0;background:${COR.azul};opacity:.25;mix-blend-mode:multiply"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,26,39,.55) 0%,rgba(18,26,39,.72) 55%,rgba(18,26,39,.9) 100%)"></div>` : '';
    const tipo = TIPOS[s.tipo] || TIPOS.texto;
    // Obstáculos deste slide: o próprio objeto e a metade das pontes que cai nele.
    const obst = [];
    let obj = '';
    if (s.objeto) { const [x, y] = posObjeto(s.objeto), w = s.objeto.tam || 400; obst.push({ x, y, w, h: w, rot: s.objeto.rot }); obj = objetoHtml(s.objeto, x, y); }
    for (const p of pontes) {
      const w = p.tam || 360, y = p.y ?? 470;
      if (p.entre === i + 1) obst.push({ x: 1080 - w / 2, y, w, h: w, rot: p.rot });
      if (p.entre === i) obst.push({ x: -w / 2, y, w, h: w, rot: p.rot });
    }
    RESERVA = reservar(obst);
    const html = tipo(s, t, c);
    RESERVA = { esq: 0, dir: 0, topo: 150, base: 190 };
    return `<div id="slide-${i + 1}" style="position:absolute;left:${i * 1080}px;top:0;width:1080px;height:1350px;overflow:hidden;background:${t.bg}">
  ${fundoImg}${fundoTexto(s, t)}${aneis(s)}${html}${obj}${s.tipo === 'capa' ? '' : rodape(t)}${textura(t)}</div>`;
  }).join('\n')}
${pontes.map(p => { const w = p.tam || 360; return objetoHtml({ ...p, tam: w }, p.entre * 1080 - w / 2, p.y ?? 470); }).join('')}
</div></body></html>`;
  return { html, total: n, avisos };
}

// Peças do visual reaproveitadas pelo molde de tela única (post-libero).
export { COR, TEMAS, TITULO, PERFIL, esc, rico, lista, textura };
