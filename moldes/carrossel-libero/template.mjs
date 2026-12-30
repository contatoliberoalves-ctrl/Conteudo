// Molde "Carrossel Libero" (@liberofilho): slides 1080×1350 com três fundos (blue, light, dark),
// textura granulada, Big Shoulders Display nos títulos e Schibsted Grotesk no texto.
// renderCarrossel(c) devolve { html, total }; o render.mjs fotografa cada slide.

const COR = {
  azul: '#0B4FD8', azulFundo: '#0839A8', off: '#EFF0F2', navy: '#14213A', navyFundo: '#121A27',
  azulClaro: '#8FB0FF', vermelho: '#FF2D55',
};
const TEMAS = {
  blue: { bg: `linear-gradient(170deg,${COR.azul} 0%,${COR.azulFundo} 100%)`, tit: '#fff', txt: '#fff', acento: '#fff', kicker: COR.off, caixa: COR.navyFundo, linha: 'rgba(255,255,255,.28)', num: '#fff', fundoTexto: '#0A46C2', escuro: true },
  light: { bg: COR.off, tit: COR.azul, txt: COR.navy, acento: COR.azul, kicker: COR.azul, caixa: COR.azul, linha: '#C9CFDB', num: COR.azul, fundoTexto: '#E4E6EA', escuro: false },
  dark: { bg: `radial-gradient(120% 90% at 100% 0%,#1d3566 0%,${COR.navyFundo} 60%)`, tit: '#fff', txt: '#E4E8F0', acento: COR.azul, kicker: COR.azulClaro, caixa: COR.azul, linha: 'rgba(255,255,255,.28)', num: COR.azulClaro, fundoTexto: '#1B2638', escuro: true },
};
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
  const cor = t.escuro ? 'rgba(255,255,255,.14)' : 'rgba(11,79,216,.12)';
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
  // Meme: fundo escuro, a legenda em texto corrido em cima e a foto inteira logo abaixo (bloco centralizado).
  // Campos: foto, titulo (legenda; linhas ou texto), ts (px da legenda, padrão 56).
  meme(s, t, c) {
    return `<div style="position:absolute;inset:0;background:#0E1420;z-index:0"></div>
      <div data-area style="position:absolute;left:70px;right:70px;top:110px;bottom:130px;display:flex;flex-direction:column;justify-content:center;gap:44px;z-index:3">
        <h1 data-titulo style="margin:0;font-size:${s.ts || 56}px;font-weight:700;line-height:1.22;color:#fff">${lista(s.titulo).map(l => esc(l)).join(' ')}</h1>
        <img data-foto src="${foto(c, s.foto)}" style="display:block;width:100%;border-radius:6px">
      </div>
      <div style="position:absolute;left:70px;bottom:60px;font-size:28px;font-weight:700;color:rgba(255,255,255,.75);z-index:3">${PERFIL}</div>`;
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
      ${s.semArraste ? '' : `<div style="position:absolute;right:70px;bottom:18px;font-size:24px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:4">Arraste →</div>`}`;
  },
  // Vai e vem: foto do tema em tela cheia, carimbos alternados (ex.: DIPLOMADO / SUSPENSO) presos por
  // setas de ida e volta no alto, à esquerda (longe do rosto), e o título embaixo.
  vaivem(s, t, c) {
    const src = s.foto ? foto(c, s.foto) : `../imagens/${esc(s.imagem)}`;
    const cor = k => ({ azul: COR.azul, vermelho: COR.vermelho, navy: COR.navy }[k] || COR.vermelho);
    const carimbos = lista(s.carimbos).map((k, i) => `<div style="align-self:flex-start;transform:rotate(${i % 2 ? 4 : -6}deg);margin-left:${i % 2 ? 60 : 0}px;border:7px solid ${cor(k.cor)};color:${cor(k.cor)};background:rgba(255,255,255,.93);${TITULO};font-size:${s.tc || 64}px;line-height:1;padding:12px 22px 6px;box-shadow:0 18px 40px rgba(8,16,40,.35)">${esc(k.texto)}</div>`);
    const seta = `<svg width="150" height="64" viewBox="0 0 150 64" style="margin-left:40px"><path d="M8 18h120m-22-14 22 14-22 14" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M142 46H22m22-14-22 14 22 14" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    // "fotoH": a foto ocupa só o alto (px) e se funde no fundo escuro; sem ele, tela cheia.
    const H = s.fotoH || 1350;
    return `<img data-foto src="${src}" style="position:absolute;left:0;top:0;width:100%;height:${H}px;object-fit:cover;object-position:${esc(s.imagemPos || 'center top')};z-index:1">
      <div style="position:absolute;left:0;right:0;top:0;height:${H + 2}px;background:linear-gradient(180deg,rgba(18,26,39,.35) 0%,rgba(18,26,39,0) 25%,rgba(18,26,39,0) ${s.fotoH ? 60 : 42}%,rgba(18,26,39,.8) ${s.fotoH ? 85 : 62}%,#121A27 ${s.fotoH ? 100 : 88}%);z-index:1"></div>
      <div style="position:absolute;left:60px;top:${s.carimboY || 90}px;display:flex;flex-direction:column;gap:14px;z-index:4">${carimbos[0] || ''}${carimbos.length > 1 ? seta : ''}${carimbos.slice(1).join('')}</div>
      <div data-area style="position:absolute;left:80px;right:80px;bottom:170px;padding-bottom:10px;display:flex;flex-direction:column;gap:22px;z-index:4">
        ${s.pre ? `<div style="align-self:flex-start;background:${COR.vermelho};color:#fff;font-size:30px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:10px 22px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 120}px;line-height:1.04;color:#fff">${lista(s.titulo).map(l => rico(l, { ...TEMAS.dark, caixa: COR.vermelho })).join('<br>')}</h1>
      </div>${pe(TEMAS.dark, true)}`;
  },
  // Investigação: quadro de pistas. Sigla gigante no meio, 4 bilhetes presos com alfinete nos cantos e
  // ligados ao centro por linhas vermelhas, e uma lupa 3D (assets/) sobre a sigla.
  investigacao(s, t) {
    const notas = lista(s.notas).slice(0, 4);
    const pos = [[50, 120, -6], [690, 140, 5], [60, 1010, 4], [700, 990, -5]];
    const cx = 540, cy = s.centroY || 560;
    const fim = [[250, cy - 170], [830, cy - 170], [200, cy + 330], [880, cy + 330]];
    const fios = notas.map((_, i) => { const [x, y] = pos[i]; return `<line x1="${x + 165}" y1="${y + 18}" x2="${fim[i][0]}" y2="${fim[i][1]}" stroke="${COR.vermelho}" stroke-width="5" stroke-linecap="round" opacity=".9"/>`; }).join('');
    const bil = notas.map((n, i) => { const [x, y, r] = pos[i]; return `<div style="position:absolute;left:${x}px;top:${y}px;width:330px;transform:rotate(${r}deg);background:#fff;padding:30px 24px 22px;box-shadow:0 22px 44px rgba(8,16,40,.4);z-index:3">
        <span style="position:absolute;left:150px;top:-14px;width:30px;height:30px;border-radius:50%;background:${COR.vermelho};box-shadow:0 4px 8px rgba(0,0,0,.35),inset -4px -4px 0 rgba(0,0,0,.18)"></span>
        <div style="${TITULO};font-size:44px;line-height:.95;color:${COR.azul}">${esc(n.t)}</div>
        <div style="font-size:24px;font-weight:600;line-height:1.25;color:${COR.navy};margin-top:8px">${esc(n.d)}</div></div>`; }).join('');
    const lupa = s.lupa ? `<img src="../assets/${esc(s.lupa)}" style="position:absolute;left:${s.lupaX ?? 600}px;top:${s.lupaY ?? 300}px;width:${s.lupaTam || 330}px;transform:rotate(-12deg);filter:drop-shadow(0 30px 40px rgba(8,16,40,.45));z-index:5">` : '';
    return `<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.14) 2px,transparent 2.5px);background-size:44px 44px;z-index:1"></div>
      <svg width="1080" height="1350" style="position:absolute;inset:0;z-index:2">${fios}${fim.slice(0, notas.length).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${COR.vermelho}"/>`).join('')}</svg>${bil}
      <div data-area style="position:absolute;left:80px;right:80px;top:${s.tituloY || 400}px;padding-bottom:16px;display:flex;flex-direction:column;align-items:center;text-align:center;z-index:4">
        ${s.pre ? `<div style="background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 22px">${esc(s.pre)}</div>` : ''}
        <div data-titulo style="${TITULO};font-size:${s.ts || 330}px;line-height:.86;color:#fff;text-shadow:0 18px 40px rgba(8,16,40,.35);margin-top:10px">${esc(s.sigla)}</div>
        <div style="${TITULO};font-size:${s.tt || 64}px;line-height:1.06;color:#fff;margin-top:14px">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.vermelho })).join('<br>')}</div>
      </div>${lupa}${pe(TEMAS.blue)}`;
  },
  // Jogo: mapa de fases de videogame. Título no alto e, embaixo, uma trilha pontilhada em S passando por
  // 6 fases numeradas (ilhas), com objetos 3D (assets/), o "jogador" na fase 1 e o troféu na última.
  jogo(s, t) {
    const fases = lista(s.fases).slice(0, 6);
    const P = s.pontos || [[180, 640], [540, 690], [890, 630], [880, 960], [530, 1010], [190, 960]];
    let d = `M ${P[0][0]} ${P[0][1]}`;
    for (let i = 1; i < fases.length; i++) {
      const [x0, y0] = P[i - 1], [x1, y1] = P[i];
      d += i === 3 ? ` C ${x0 + 190} ${y0 + 40}, ${x1 + 190} ${y1 - 40}, ${x1} ${y1}` : ` C ${(x0 + x1) / 2} ${y0 + (i % 2 ? 90 : -90)}, ${(x0 + x1) / 2} ${y1 + (i % 2 ? 90 : -90)}, ${x1} ${y1}`;
    }
    const ilhas = `<div style="position:absolute;left:40px;right:40px;top:${P[0][1] - 130}px;height:250px;border-radius:125px;background:rgba(255,255,255,.08);border:3px dashed rgba(255,255,255,.18)"></div>
      <div style="position:absolute;left:40px;right:40px;top:${P[3][1] - 120}px;height:250px;border-radius:125px;background:rgba(255,255,255,.08);border:3px dashed rgba(255,255,255,.18)"></div>`;
    const nos = fases.map((f, i) => { const [x, y] = P[i], fim = i === fases.length - 1, ini = i === 0;
      const cor = fim ? '#FFD23F' : COR.vermelho;
      return `<div style="position:absolute;left:${x - 62}px;top:${y - 62}px;width:124px;height:124px;border-radius:50%;background:#fff;border:10px solid ${cor};box-shadow:0 14px 0 ${fim ? '#C9A21F' : '#B81E3F'},0 26px 40px rgba(8,16,40,.45);display:flex;align-items:center;justify-content:center;${TITULO};font-size:66px;color:${COR.navy};z-index:3">${fim ? '★' : i + 1}</div>
        <div style="position:absolute;left:${x - 120}px;top:${y + 78}px;width:240px;text-align:center;z-index:4"><span style="display:inline-block;background:${COR.navyFundo};color:#fff;font-size:25px;font-weight:800;padding:6px 14px;border-radius:8px;white-space:nowrap">${esc(f.t)}</span></div>
        ${f.icone ? `<img src="../assets/${esc(f.icone)}" style="position:absolute;left:${x + 26}px;top:${y - 120}px;width:${f.tam || 110}px;transform:rotate(${i % 2 ? 10 : -10}deg);filter:drop-shadow(0 14px 18px rgba(8,16,40,.4));z-index:5">` : ''}
        ${ini ? `<div style="position:absolute;left:${x - 150}px;top:${y - 150}px;background:#FFD23F;color:${COR.navy};font-size:22px;font-weight:900;letter-spacing:.12em;padding:6px 12px;border-radius:8px;transform:rotate(-8deg);z-index:6">${esc(s.inicio || 'START')}</div>` : ''}`; }).join('');
    return `<div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.06) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.06) 2px,transparent 2px);background-size:60px 60px;z-index:1"></div>
      <div style="position:absolute;inset:0;z-index:2">${ilhas}
        <svg width="1080" height="1350" style="position:absolute;inset:0"><path d="${d}" fill="none" stroke="rgba(8,16,40,.35)" stroke-width="26" stroke-linecap="round" transform="translate(0,10)"/><path d="${d}" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 30"/></svg>
        ${nos}</div>
      <div data-area style="position:absolute;left:70px;right:70px;top:${s.tituloY || 80}px;padding-bottom:12px;display:flex;flex-direction:column;align-items:flex-start;gap:16px;z-index:6">
        <div style="display:flex;gap:12px;align-items:center">${s.pre ? `<span style="background:${COR.navyFundo};color:#fff;font-size:26px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 18px;border-radius:8px">${esc(s.pre)}</span>` : ''}${s.xp ? `<span style="background:#FFD23F;color:${COR.navy};font-size:26px;font-weight:900;padding:9px 16px;border-radius:8px">${esc(s.xp)}</span>` : ''}</div>
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 120}px;line-height:1.02;color:#fff;text-shadow:0 8px 0 rgba(8,16,40,.25)">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.vermelho })).join('<br>')}</h1>
      </div>
      ${s.botao ? `<div style="position:absolute;right:70px;bottom:62px;background:#FFD23F;color:${COR.navy};${TITULO};font-size:44px;padding:14px 30px 8px;border-radius:14px;box-shadow:0 8px 0 #C9A21F;z-index:6">${esc(s.botao)}</div>` : ''}${s.botao ? pe(TEMAS.blue).split('\n')[0] : pe(TEMAS.blue)}`;
  },
  // Esquema: mapa mental de estudo no papel quadriculado. Nó central (sigla) com galhos traçados à mão
  // (SVG com leve tremor) até 6 nós coloridos; cada nó tem itens em etiquetas e notas manuscritas (Caveat).
  esquema(s, t) {
    const R = lista(s.ramos).slice(0, 6), [cx, cy] = s.centro || [540, 790];
    const cores = { azul: [COR.azul, '#fff'], vermelho: [COR.vermelho, '#fff'], navy: [COR.navy, '#fff'], amarelo: ['#FFD23F', COR.navy] };
    const MAO = "font-family:'Caveat',cursive;font-weight:700";
    const esc_ = ['lousa', 'azul'].includes(s.fundo);
    const galho = r => { const [x, y] = r.pos, mx = (cx + x) / 2 + (r.curva || 0), my = (cy + y) / 2 - (r.curva || 0) * .4;
      return `<path d="M ${cx} ${cy} Q ${mx} ${my} ${x} ${y}" fill="none" stroke="${esc_ && (r.cor === 'navy' || r.cor === 'azul') ? (r.cor === 'navy' ? '#fff' : COR.azulClaro) : (cores[r.cor] || cores.azul)[0]}" stroke-width="9" stroke-linecap="round" filter="url(#tremor)"/>`; };
    const no = r => { const [x, y] = r.pos, w = r.w || 300; let [bg, fg] = cores[r.cor] || cores.azul; if (esc_ && r.cor === 'navy') [bg, fg] = ['#fff', COR.navy]; if (s.fundo === 'azul' && r.cor === 'azul') [bg, fg] = [COR.navyFundo, '#fff'];
      const esq = r.alinhar === 'dir' ? x - w + 40 : r.alinhar === 'esq' ? x - 40 : x - w / 2;
      return `<div style="position:absolute;left:${esq}px;top:${y - 34}px;width:${w}px;z-index:4;display:flex;flex-direction:column;align-items:${r.alinhar === 'dir' ? 'flex-end' : r.alinhar === 'esq' ? 'flex-start' : 'center'};gap:8px">
        <div style="background:${bg};color:${fg};${TITULO};font-size:40px;line-height:1;padding:12px 18px 8px;border-radius:12px;transform:rotate(${r.rot || 0}deg);box-shadow:0 6px 0 rgba(20,33,58,.22)">${esc(r.t)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:${r.alinhar === 'dir' ? 'flex-end' : r.alinhar === 'esq' ? 'flex-start' : 'center'}">${lista(r.itens).map(i => `<span style="background:#fff;border:2.5px solid ${bg === '#FFD23F' || bg === '#fff' ? COR.navy : bg};color:${COR.navy};font-size:23px;font-weight:700;line-height:1.1;padding:5px 10px;border-radius:8px">${rico(i, t)}</span>`).join('')}</div>
        ${r.nota ? `<div style="${MAO};font-size:34px;line-height:1;color:${nota};transform:rotate(-3deg)">${esc(r.nota)}</div>` : ''}</div>`; };
    const F = { papel: [COR.off, 'linear-gradient(rgba(11,79,216,.09) 2px,transparent 2px),linear-gradient(90deg,rgba(11,79,216,.09) 2px,transparent 2px)', '54px 54px', false],
      pontos: ['#fff', 'radial-gradient(rgba(20,33,58,.18) 2.5px,transparent 3px)', '40px 40px', false],
      lousa: [`radial-gradient(120% 90% at 50% 40%,#22324F 0%,${COR.navyFundo} 70%)`, 'linear-gradient(rgba(255,255,255,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.05) 2px,transparent 2px)', '54px 54px', true],
      azul: [`linear-gradient(170deg,${COR.azul},${COR.azulFundo})`, 'linear-gradient(rgba(255,255,255,.08) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.08) 2px,transparent 2px)', '54px 54px', true] }[s.fundo || 'papel'];
    const tinta = esc_ ? '#fff' : COR.navy, nota = esc_ ? '#FFD23F' : COR.vermelho;
    return `<div style="position:absolute;inset:0;background:${F[0]};z-index:0"></div><div style="position:absolute;inset:0;background-image:${F[1]};background-size:${F[2]};z-index:0"></div>
      ${s.fundo && s.fundo !== 'papel' ? '' : `<div style="position:absolute;left:96px;top:0;bottom:0;width:3px;background:rgba(255,45,85,.35);z-index:0"></div>`}
      <svg width="1080" height="1350" style="position:absolute;inset:0;z-index:2"><defs><filter id="tremor"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></defs>${R.map(galho).join('')}</svg>
      ${s.centroEstilo === 'postit' ? `<div style="position:absolute;left:${cx - 160}px;top:${cy - 150}px;width:320px;height:300px;background:#FFD23F;transform:rotate(-4deg);box-shadow:0 24px 40px rgba(8,16,40,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:5"><span style="position:absolute;top:-22px;left:105px;width:110px;height:40px;background:rgba(255,255,255,.55);transform:rotate(3deg)"></span>
        <div style="${TITULO};font-size:${s.tc || 150}px;line-height:.85;color:${COR.navy}">${esc(s.sigla)}</div>${s.sub ? `<div style="${MAO};font-size:36px;color:${COR.vermelho};margin-top:6px">${esc(s.sub)}</div>` : ''}</div>` : `
      <div style="position:absolute;left:${cx - 150}px;top:${cy - 150}px;width:300px;height:300px;border-radius:50%;background:${esc_ ? '#fff' : COR.navy};box-shadow:0 0 0 14px ${esc_ ? 'transparent' : COR.off},0 0 0 24px ${COR.vermelho},0 24px 50px rgba(8,16,40,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:5">
        <div style="${TITULO};font-size:${s.tc || 150}px;line-height:.85;color:${esc_ ? COR.navy : '#fff'}">${esc(s.sigla)}</div>
        ${s.sub ? `<div style="${MAO};font-size:36px;color:${esc_ ? COR.vermelho : '#FFD23F'};margin-top:6px">${esc(s.sub)}</div>` : ''}</div>`}
      ${R.map(no).join('')}
      <div data-area style="position:absolute;left:${s.fundo && s.fundo !== 'papel' ? 80 : 130}px;right:70px;${s.tituloBaixo ? `bottom:${s.tituloBaixo}px` : `top:${s.tituloY || 70}px`};text-align:${s.tituloAlinhar || 'left'};padding-bottom:10px;z-index:6">
        ${s.pre ? `<div style="${MAO};font-size:44px;line-height:1;color:${nota};transform:rotate(-2deg);margin-bottom:6px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 112}px;line-height:.98;color:${tinta}">${lista(s.titulo).map(l => esc(l).replace(/\[\[(.+?)\]\]/g, (esc_ ? `<span style="color:${COR.navy};background:#FFD23F;padding:0 12px;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>` : `<span style="color:${COR.azul};background:linear-gradient(transparent 58%,#FFD23F 58%,#FFD23F 90%,transparent 90%)">$1</span>`))).join('<br>')}</h1>
      </div>
      ${s.rodapeNota ? `<div style="position:absolute;right:70px;bottom:66px;${MAO};font-size:40px;color:${tinta};z-index:6">${esc(s.rodapeNota)}</div>` : ''}
      <div style="position:absolute;left:110px;bottom:72px;background:${COR.azul};color:#fff;font-size:30px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>`;
  },
  // Bingo: cartela 5×5 (B I N G O) com 24 situações e o centro livre. Variantes: "cartela" (azul, cartela
  // branca e carimbos vermelhos), "lousa" (navy, traço de giz e X amarelo), "papel" (caderno, círculos de caneta)
  // e "globo" (bolinhas sorteadas no alto). "marcados" = índices (0–24) já marcados como exemplo.
  bingo(s, t) {
    const v = s.variante || 'cartela', itens = lista(s.itens).slice(0, 24), cols = itens.length <= 12 ? 3 : 5, cel = cols === 5 ? [...itens.slice(0, 12), null, ...itens.slice(12)] : itens;
    const marc = new Set(lista(s.marcados)), MAO = "font-family:'Caveat',cursive;font-weight:700";
    const escuro = v === 'lousa' || v === 'globo';
    const W = 940, gap = cols === 5 ? 8 : 14, cw = (W - (cols - 1) * gap) / cols, cwL = (W - 4 * 8) / 5, top = s.cartelaY || 330;
    const letras = ['B', 'I', 'N', 'G', 'O'], corL = [COR.azul, COR.vermelho, '#FFD23F', COR.navy, '#1FA463'];
    const fundo = { cartela: `linear-gradient(170deg,${COR.azul},${COR.azulFundo})`, lousa: `radial-gradient(120% 90% at 50% 30%,#22324F,${COR.navyFundo} 70%)`, papel: COR.off, globo: `radial-gradient(110% 80% at 50% 0%,#1d3566,${COR.navyFundo} 65%)` }[v];
    const grade = v === 'papel' ? `<div style="position:absolute;inset:0;background-image:linear-gradient(rgba(11,79,216,.09) 2px,transparent 2px),linear-gradient(90deg,rgba(11,79,216,.09) 2px,transparent 2px);background-size:54px 54px"></div>` : v === 'cartela' ? `<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 2px,transparent 2.5px);background-size:40px 40px"></div>` : '';
    const cab = letras.map((l, i) => v === 'papel' ? `<div style="width:${cwL}px;text-align:center;${TITULO};font-size:84px;line-height:1;color:${corL[i] === '#FFD23F' ? '#E0A800' : corL[i]}">${l}</div>`
      : `<div style="width:${cwL}px;display:flex;justify-content:center"><span style="width:96px;height:96px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 22%,${corL[i]} 23%);box-shadow:inset -8px -10px 0 rgba(0,0,0,.18),0 10px 20px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;${TITULO};font-size:58px;color:${corL[i] === '#FFD23F' ? COR.navy : '#fff'};text-shadow:none"><span style="background:#fff;color:${COR.navy};width:62px;height:62px;border-radius:50%;display:flex;align-items:center;justify-content:center">${l}</span></span></div>`).join('');
    const celula = (it, i) => {
      const livre = it === null, m = marc.has(i), txt = it && typeof it === 'object' ? it.texto : it, pts = it && typeof it === 'object' ? it.pontos : null;
      const base = { cartela: `background:#fff;color:${COR.navy};border-radius:12px`, lousa: `background:rgba(255,255,255,.04);color:#F2F4F8;border:3px solid rgba(255,255,255,.55);border-radius:10px`, papel: `background:#fff;color:${COR.navy};border:3px solid ${COR.navy};border-radius:6px`, globo: `background:#fff;color:${COR.navy};border-radius:14px;box-shadow:0 6px 0 rgba(0,0,0,.25)` }[v];
      const marca = !m ? '' : v === 'lousa' ? `<svg viewBox="0 0 100 100" style="position:absolute;inset:8px;width:calc(100% - 16px);height:calc(100% - 16px)"><path d="M12 14 L88 86 M88 14 L12 86" stroke="#FFD23F" stroke-width="6" stroke-linecap="round" opacity=".8"/></svg>`
        : v === 'papel' ? `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px)"><ellipse cx="50" cy="50" rx="46" ry="42" fill="none" stroke="${COR.vermelho}" stroke-width="4" transform="rotate(-6 50 50)"/></svg>`
        : `<span style="position:absolute;left:50%;top:50%;width:${Math.min(cw, s.ch || 150) * .82}px;height:${Math.min(cw, s.ch || 150) * .82}px;transform:translate(-50%,-50%) rotate(${(i * 37) % 30 - 15}deg);border-radius:50%;background:radial-gradient(circle,rgba(255,45,85,.55) 0 58%,rgba(255,45,85,.38) 60%,rgba(255,45,85,0) 72%)"></span>`;
      const centro = v === 'papel' ? `<div style="${MAO};font-size:44px;line-height:.95;color:${COR.vermelho}">${esc(s.livre || 'LIVRE')}</div>` : `<div style="${TITULO};font-size:40px;line-height:1;color:${v === 'lousa' ? COR.navy : '#fff'}">${esc(s.livre || 'LIVRE')}</div>${s.livreSub ? `<div style="font-size:17px;font-weight:700;margin-top:4px;color:${v === 'lousa' ? COR.navy : '#fff'}">${esc(s.livreSub)}</div>` : ''}`;
      const bgLivre = { cartela: COR.vermelho, lousa: '#FFD23F', papel: '#FFF3B0', globo: COR.vermelho }[v];
      return `<div style="position:relative;width:${cw}px;height:${s.ch || 150}px;${base};${livre ? `background:${bgLivre};border-color:transparent;` : ''}display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:8px 10px;overflow:hidden">
        ${livre ? centro : `<span style="position:relative;z-index:2;font-size:${s.tc || 20}px;font-weight:700;line-height:1.16${pts != null ? ';margin-top:22px' : ''}">${esc(txt)}</span>`}${pts != null ? `<span style="position:absolute;top:10px;right:10px;z-index:3;background:${pts >= 30 ? COR.vermelho : pts >= 20 ? COR.azul : '#FFD23F'};color:${pts >= 20 ? '#fff' : COR.navy};${TITULO};font-size:30px;line-height:1;padding:6px 10px 3px;border-radius:8px;transform:rotate(4deg)">+${pts}</span>` : ''}${marca}</div>`; };
    const cartelaBg = { cartela: `background:#F4F6FB;border-radius:26px;padding:22px 20px 20px;box-shadow:0 30px 60px rgba(8,16,40,.45)`, lousa: 'padding:0', papel: `background:#fff;padding:20px;transform:rotate(-1.2deg);box-shadow:0 22px 40px rgba(20,33,58,.18)`, globo: `background:${COR.azul};border-radius:28px;padding:22px 20px 20px;box-shadow:0 0 0 8px rgba(255,255,255,.1),0 30px 60px rgba(0,0,0,.5)` }[v];
    const bolas = v === 'globo' ? `<div style="position:absolute;right:60px;top:${s.bolasY || 70}px;display:flex;gap:12px;z-index:4">${lista(s.sorteadas).map((b, i) => `<span style="width:92px;height:92px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 18%,${corL[i % 5]} 19%);box-shadow:inset -8px -10px 0 rgba(0,0,0,.2),0 10px 18px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center"><span style="background:#fff;border-radius:50%;width:60px;height:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;${TITULO};color:${COR.navy};font-size:24px;line-height:.9">${esc(b)}</span></span>`).join('')}</div>` : '';
    const tinta = escuro || v === 'cartela' ? '#fff' : COR.navy;
    const hl = l => esc(l).replace(/\[\[(.+?)\]\]/g, v === 'papel' ? `<span style="color:${COR.azul};background:linear-gradient(transparent 58%,#FFD23F 58%,#FFD23F 90%,transparent 90%)">$1</span>` : `<span style="background:${v === 'cartela' ? COR.vermelho : '#FFD23F'};color:${v === 'cartela' ? '#fff' : COR.navy};padding:0 12px">$1</span>`);
    return `<div style="position:absolute;inset:0;background:${fundo}"></div>${grade}${bolas}
      <div data-area style="position:absolute;left:70px;right:${v === 'globo' ? 380 : 70}px;top:${s.tituloY || 64}px;padding-bottom:10px;z-index:5">
        ${s.pre ? (v === 'papel' ? `<div style="${MAO};font-size:46px;line-height:1;color:${COR.vermelho};transform:rotate(-2deg)">${esc(s.pre)}</div>` : `<span style="display:inline-block;background:${v === 'cartela' ? COR.navyFundo : COR.vermelho};color:#fff;font-size:24px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:8px 16px;border-radius:6px;margin-bottom:10px">${esc(s.pre)}</span>`) : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 120}px;line-height:1;color:${tinta}">${lista(s.titulo).map(hl).join('<br>')}</h1></div>
      <div style="position:absolute;left:${(1080 - W) / 2 - (v === 'lousa' ? 0 : 20)}px;top:${top}px;z-index:4;${cartelaBg}">
        <div style="display:flex;gap:8px;margin-bottom:10px">${cab}</div>
        <div style="display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:${gap}px">${cel.map(celula).join('')}</div></div>
      ${s.texto ? `<div style="position:absolute;left:70px;right:70px;bottom:${s.textoBase || 128}px;text-align:center;z-index:5;${v === 'papel' ? `${MAO};font-size:42px` : 'font-size:30px;font-weight:700'};color:${tinta}">${rico(s.texto, t)}</div>` : ''}
      <div style="position:absolute;left:70px;bottom:56px;background:${v === 'cartela' ? COR.navyFundo : COR.azul};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>`;
  },
  // Estatuto: página impressa de uma lei (cabeçalho da norma, artigos) inclinada sobre o fundo azul, com
  // trechos novos no marca-texto, trechos antigos riscados de vermelho, etiquetas "Incluído pela Lei…" e
  // abas de post-it "NOVO" saindo da borda. Título embaixo. Para atualizações legislativas.
  estatuto(s, t) {
    const L = lista(s.linhas).slice(0, 6), top = s.folhaY || 70, MAO = "font-family:'Caveat',cursive;font-weight:700";
    const abas = L.map((l, i) => l.marca === 'novo' ? i : -1).filter(i => i >= 0);
    const linha = (l, i) => {
      const txt = l.marca === 'novo' ? `<span style="background:linear-gradient(transparent 12%,#FFE45C 12%,#FFE45C 92%,transparent 92%);box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:0 4px">${esc(l.texto)}</span>`
        : l.marca === 'riscado' ? `<span style="text-decoration:line-through;text-decoration-color:${COR.vermelho};text-decoration-thickness:4px;color:#7A8296">${esc(l.texto)}</span>` : esc(l.texto);
      return `<div data-l="${i}" style="font-family:Georgia,'Times New Roman',serif;font-size:${s.tl || 27}px;line-height:1.36;color:#1F2433;margin-top:${i ? 18 : 0}px">
        ${l.art ? `<b style="color:${COR.navy}">${esc(l.art)}</b> ` : ''}${txt}
        ${l.tag ? `<span style="display:inline-block;margin-left:6px;font-family:'Schibsted Grotesk',sans-serif;font-size:19px;font-weight:800;color:#fff;background:${l.marca === 'riscado' ? '#7A8296' : COR.vermelho};padding:3px 10px;border-radius:5px;vertical-align:2px;white-space:nowrap">${esc(l.tag)}</span>` : ''}</div>`; };
    const posts = abas.slice(0, 3).map((i, k) => `<div style="position:absolute;right:-74px;top:${(s.abasY || [210, 420, 610])[k]}px;width:120px;height:62px;background:${['#FFD23F', '#FF8FA8', '#9FE3B4'][k]};transform:rotate(${[4, -3, 5][k]}deg);box-shadow:0 8px 14px rgba(8,16,40,.25);display:flex;align-items:center;justify-content:flex-end;padding-right:16px;${MAO};font-size:34px;color:${COR.navy}">novo</div>`).join('');
    return `<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 2px,transparent 2.5px);background-size:40px 40px;z-index:1"></div>
      <div style="position:absolute;left:96px;top:${top}px;width:830px;transform:rotate(${s.rot ?? -3}deg);z-index:3">
        ${posts}
        <div style="position:relative;background:#FBFAF6;padding:44px 50px 46px;box-shadow:0 30px 60px rgba(8,16,40,.45)">
          <div style="text-align:center;font-family:Georgia,serif;color:${COR.navy}">
            <div style="font-size:21px;letter-spacing:.2em;font-weight:700;color:#7A8296">${esc(s.orgao || 'PRESIDÊNCIA DA REPÚBLICA')}</div>
            <div style="font-size:30px;font-weight:700;margin-top:10px;letter-spacing:.02em">${esc(s.norma || 'LEI Nº 8.906, DE 4 DE JULHO DE 1994')}</div>
            <div style="font-size:21px;font-style:italic;color:#5A6275;margin-top:6px">${esc(s.ementa || 'Dispõe sobre o Estatuto da Advocacia e a Ordem dos Advogados do Brasil (OAB).')}</div>
          </div>
          <div style="height:2px;background:#D8DCE6;margin:24px 0 26px"></div>
          ${L.map(linha).join('')}
        </div>
        ${s.nota ? `<div style="position:absolute;left:30px;bottom:-62px;${MAO};font-size:46px;color:#FFD23F;transform:rotate(2deg)">${esc(s.nota)}</div>` : ''}
      </div>
      <div data-area style="position:absolute;left:80px;right:80px;bottom:${s.tituloBaixo || 150}px;padding-bottom:10px;z-index:5">
        ${s.pre ? `<span style="display:inline-block;background:${COR.vermelho};color:#fff;font-size:26px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:8px 18px;margin-bottom:14px">${esc(s.pre)}</span>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 112}px;line-height:1;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.navyFundo })).join('<br>')}</h1>
        ${s.texto ? `<div style="font-size:32px;font-weight:600;line-height:1.3;color:#fff;margin-top:16px">${rico(s.texto, t)}</div>` : ''}
      </div>${pe(TEMAS.blue)}`;
  },
  // Contagem: folha de apuração presa com fita sobre o azul, uma linha por tema com risquinhos de contagem
  // à mão (grupos de 5) e a nota "n/total" circulada. Título embaixo. Para "o que mais cai", recorrência.
  contagem(s, t) {
    const L = lista(s.linhas).slice(0, 6), top = s.folhaY || 86, MAO = "font-family:'Caveat',cursive;font-weight:700";
    const tot = s.total || 10, R = COR.vermelho;
    const rnd = k => (Math.sin(k * 12.9898) * 43758.5453) % 1;
    const risco = (n, k0) => {
      const g = [];
      for (let i = 0; i < n; i += 5) {
        const m = Math.min(5, n - i), w = 76, h = 64; let p = '';
        for (let j = 0; j < Math.min(m, 4); j++) { const x = 8 + j * 17, d = rnd(k0 + i + j) * 4; p += `<path d="M${x + d} ${6 + d} L${x - d + 2} ${h - 4}"/>`; }
        if (m === 5) p += `<path d="M0 ${h - 14} L${w - 2} 10"/>`;
        g.push(`<svg width="${w}" height="${h}" viewBox="-2 0 ${w + 2} ${h}" style="overflow:visible"><g fill="none" stroke="${R}" stroke-width="6.5" stroke-linecap="round">${p}</g></svg>`);
      }
      return g.join('');
    };
    const linha = (l, i) => `<div style="display:flex;align-items:center;gap:18px;padding:${s.lp || 15}px 0;border-bottom:2px dashed #D2D7E2">
        <div style="flex:0 0 ${s.colTema || 330}px;font-size:${s.tl || 29}px;font-weight:800;line-height:1.08;color:${COR.navy}">${s.oculto ? `<span style="display:inline-block;width:${[290, 230, 270, 200, 250, 220][i]}px;height:34px;background:#16181D;transform:rotate(${[-1, 1, -.5, .8, -1.2, .6][i]}deg)"></span>` : esc(l.tema)}</div>
        <div style="flex:1;display:flex;gap:10px;align-items:center">${risco(l.n, i * 7)}</div>
        <div style="flex:0 0 auto;${MAO};font-size:44px;color:${l.n >= tot || (s.oculto && !i) ? R : COR.navy};border:4px solid ${l.n >= tot || (s.oculto && !i) ? R : COR.navy};border-radius:50%;padding:0 14px;line-height:1.15;transform:rotate(${[-4, 3, -2, 5, -3, 2][i]}deg)">${s.oculto ? '?' : l.n}/${tot}</div></div>`;
    return `<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 2px,transparent 2.5px);background-size:40px 40px;z-index:1"></div>
      <div style="position:absolute;left:70px;top:${top}px;width:940px;transform:rotate(${s.rot ?? -2}deg);z-index:3">
        <div style="position:absolute;left:50%;top:-26px;width:220px;height:52px;margin-left:-110px;background:rgba(255,228,92,.85);transform:rotate(-3deg);z-index:2"></div>
        <div style="position:relative;background:#FBFAF6;padding:40px 44px 34px;box-shadow:0 30px 60px rgba(8,16,40,.45);background-image:linear-gradient(#FBFAF6 0 0)">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:4px solid ${COR.navy};padding-bottom:12px">
            <div><div style="font-size:19px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#7A8296">${esc(s.rotulo || 'Folha de apuração')}</div>
            <div style="${TITULO};font-size:46px;line-height:1;color:${COR.navy};margin-top:6px">${esc(s.cabecalho || 'Constitucional · 1ª fase')}</div></div>
            <div style="${MAO};font-size:36px;color:${COR.azul}">${esc(s.periodo || '')}</div>
          </div>
          ${L.map(linha).join('')}
        </div>
        ${s.nota ? `<div style="position:absolute;right:20px;bottom:-62px;${MAO};font-size:46px;color:#FFD23F;transform:rotate(-2deg)">${esc(s.nota)}</div>` : ''}
      </div>
      <div data-area style="position:absolute;left:80px;right:80px;bottom:${s.tituloBaixo || 150}px;padding-bottom:10px;z-index:5">
        ${s.pre ? `<span style="display:inline-block;background:${R};color:#fff;font-size:26px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:8px 18px;margin-bottom:14px">${esc(s.pre)}</span>` : ''}
        <h1 data-titulo style="${TITULO};margin:0;font-size:${s.ts || 112}px;line-height:1;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.navyFundo })).join('<br>')}</h1>
        ${s.texto ? `<div style="font-size:32px;font-weight:600;line-height:1.3;color:#fff;margin-top:16px">${rico(s.texto, t)}</div>` : ''}
      </div>${pe(TEMAS.blue)}`;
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
  // Mira: alvo vermelho no centro com a palavra-chave gigante na cruz e as opções em etiquetas em volta.
  // Pouco texto: "pre" (linha de cima), "titulo" (a palavra no centro), "opcoes" (até 4, nos cantos da mira).
  mira(s, t) {
    const R = COR.vermelho, cx = 540, cy = s.miraY || 640;
    const anel = (d, w, op = 1) => `<div style="position:absolute;left:${cx - d / 2}px;top:${cy - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;border:${w}px solid ${R};opacity:${op};box-sizing:border-box"></div>`;
    const pos = [[150, cy - 330, -6], [700, cy - 300, 5], [170, cy + 250, 4], [690, cy + 270, -5]];
    const palavra = lista(s.titulo).join(' ');
    const px = s.ts || Math.min(300, Math.floor(980 / (palavra.length * 0.46)));
    return `<div style="position:absolute;left:0;right:0;top:${cy}px;height:4px;background:${R};opacity:.55;z-index:1"></div>
      <div style="position:absolute;top:0;bottom:0;left:${cx - 2}px;width:4px;background:${R};opacity:.55;z-index:1"></div>
      ${anel(820, 6, .35)}${anel(600, 10, .6)}${anel(380, 14)}
      <div style="position:absolute;left:${cx - 18}px;top:${cy - 18}px;width:36px;height:36px;border-radius:50%;background:${R};z-index:2"></div>
      <div data-area style="position:absolute;left:40px;right:40px;top:140px;bottom:180px;z-index:4">
      ${s.pre ? `<div style="position:absolute;left:0;right:0;top:0;display:flex;justify-content:center"><div style="background:#fff;color:${COR.navy};${TITULO};font-size:${s.tp || 92}px;line-height:1;padding:8px 26px 0">${rico(s.pre, t)}</div></div>` : ''}
      <h1 data-titulo style="position:absolute;left:0;right:0;top:${cy - 140 - px * .46}px;margin:0;text-align:center;${TITULO};font-size:${px}px;line-height:.92;color:#fff;text-shadow:0 10px 40px rgba(8,16,40,.6)">${esc(palavra)}</h1></div>
      ${lista(s.opcoes).map((o, i) => `<div style="position:absolute;left:${pos[i][0]}px;top:${pos[i][1]}px;transform:rotate(${pos[i][2]}deg);background:${COR.navyFundo};color:#fff;border:3px solid ${R};font-size:40px;font-weight:800;padding:12px 30px;z-index:5">${esc(o)}</div>`).join('')}
      ${s.texto ? `<div style="position:absolute;left:110px;right:110px;bottom:180px;text-align:center;font-size:44px;font-weight:800;color:#fff;z-index:5">${rico(s.texto, t)}</div>` : ''}${pe(t, true)}`;
  },
  // Alerta: aviso oficial no fundo navy, com fitas de atenção (listras vermelhas) cruzando o alto e o pé,
  // triângulo de alerta gigante e etiqueta. Campos: pre (etiqueta), titulo, texto, fita (texto da fita), ts.
  alerta(s, t) {
    const R = COR.vermelho;
    const fita = (y, rot) => `<div style="position:absolute;left:-120px;right:-120px;top:${y}px;height:84px;transform:rotate(${rot}deg);background:repeating-linear-gradient(-45deg,${R} 0 34px,#fff 34px 68px);box-shadow:0 14px 30px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;z-index:2">
        <span style="background:${COR.navyFundo};color:#fff;${TITULO};font-size:52px;line-height:1;padding:8px 26px 2px;letter-spacing:.06em">${esc(s.fita || 'Atenção · Aviso oficial')}</span></div>`;
    return `<div style="position:absolute;inset:0;background:radial-gradient(70% 50% at 50% 42%,#1d2c4f 0%,${COR.navyFundo} 70%);z-index:0"></div>
      ${fita(70, -4)}${fita(1170, 3)}
      <svg viewBox="0 0 200 180" style="position:absolute;left:50%;top:230px;width:300px;transform:translateX(-50%);z-index:3;filter:drop-shadow(0 18px 40px rgba(255,45,85,.35))">
        <path d="M100 10 L190 170 L10 170 Z" fill="${R}" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
        <rect x="91" y="62" width="18" height="62" rx="9" fill="#fff"/><circle cx="100" cy="146" r="11" fill="#fff"/></svg>
      <div data-area style="position:absolute;left:80px;right:80px;top:530px;bottom:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;text-align:center;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.navyFundo};font-size:30px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 26px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 150}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.04 : .92};color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1>
        ${s.texto ? `<p data-corpo style="margin:0;font-size:40px;font-weight:600;line-height:1.3;color:#C9D4EA;max-width:860px">${rico(s.texto, TEMAS.dark)}</p>` : ''}
      </div>`;
  },
  // Queda: dado que despencou. Número gigante (ex.: reprovação), título e um gráfico de colunas no pé com a
  // última coluna em vermelho. Campos: pre (pílula), titulo ([[caixa]] vermelha), ts, numero, tn, rotulo,
  // barras ([{rotulo, valor, destaque}], valor em %), graficoY, graficoH.
  queda(s, t) {
    const R = COR.vermelho, bs = lista(s.barras), max = Math.max(...bs.map(b => b.valor), 1);
    const gy = s.graficoY || 900, gh = s.graficoH || 250;
    const cols = bs.map(b => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;height:100%">
        <span style="font-size:${b.destaque ? 34 : 24}px;font-weight:800;color:${b.destaque ? '#fff' : 'rgba(255,255,255,.75)'}">${esc(b.texto ?? b.valor)}</span>
        <div style="width:100%;height:${Math.round(b.valor / max * (gh - 70))}px;background:${b.destaque ? R : 'rgba(255,255,255,.28)'};${b.destaque ? 'box-shadow:0 0 0 4px #fff' : ''}"></div>
        <span style="font-size:22px;font-weight:800;letter-spacing:.06em;color:${b.destaque ? '#fff' : 'rgba(255,255,255,.7)'}">${esc(b.rotulo)}</span></div>`).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(100% 70% at 85% 0%,#2B6BF0 0%,${COR.azul} 42%,${COR.azulFundo} 100%);z-index:0"></div>
      <div style="position:absolute;left:90px;right:90px;top:92px;display:flex;flex-direction:column;align-items:flex-start;gap:18px;z-index:4">
        ${s.pre || s.selo ? `<div style="display:flex;align-items:stretch;box-shadow:0 12px 30px rgba(8,16,40,.35);transform:rotate(-2deg);transform-origin:left center">
          ${s.selo ? `<span style="background:${R};color:#fff;${TITULO};font-size:46px;line-height:1;padding:12px 20px 6px">${esc(s.selo)}</span>` : ''}
          ${s.pre ? `<span style="background:${COR.navyFundo};color:#fff;font-size:24px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;padding:0 22px;display:flex;align-items:center;border-top:4px dashed rgba(255,255,255,.35);border-bottom:4px dashed rgba(255,255,255,.35)">${esc(s.pre)}</span>` : ''}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 140}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1>
        ${s.numero ? `<div style="display:flex;align-items:flex-end;gap:24px;margin-top:6px"><span style="${TITULO};font-size:${s.tn || 250}px;line-height:.8;color:#fff">${esc(s.numero)}</span>
          ${s.rotulo ? `<span style="font-size:34px;font-weight:700;line-height:1.15;color:#fff;max-width:330px;padding-bottom:10px">${rico(s.rotulo, t)}</span>` : ''}</div>` : ''}</div>
      ${s.horizontal ? `<div style="position:absolute;left:90px;right:90px;top:${gy}px;display:flex;flex-direction:column;gap:${s.gapBarras ?? 14}px;z-index:3">${bs.map(b2 => `<div style="display:grid;grid-template-columns:${s.colRotulo || 270}px 1fr;align-items:center;gap:18px">
          <span style="font-size:${b2.destaque ? 34 : 30}px;font-weight:800;color:${b2.destaque ? '#fff' : 'rgba(255,255,255,.8)'};text-align:right">${esc(b2.rotulo)}</span>
          <div style="display:flex;align-items:center;gap:14px"><div style="height:${s.alturaBarra || 44}px;width:${Math.round(b2.valor / max * 80)}%;background:${b2.destaque ? R : 'rgba(255,255,255,.3)'};${b2.destaque ? 'box-shadow:0 0 0 4px #fff' : ''}"></div><span style="font-size:${b2.destaque ? 38 : 30}px;font-weight:800;color:#fff">${esc(b2.texto ?? b2.valor)}</span></div></div>`).join('')}</div>` : `<div style="position:absolute;left:90px;right:90px;top:${gy}px;height:${gh}px;display:flex;gap:16px;align-items:stretch;border-bottom:4px solid rgba(255,255,255,.6);z-index:3">${cols}</div>`}
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>
      <div style="position:absolute;right:90px;bottom:68px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:6">Arraste →</div>`;
  },
  // Meme preso: um post de meme do Insta (cabeçalho, imagem com legenda em Impact, curtidas) atrás das grades
  // de uma cela, com carimbo vermelho da pena. Para projetos de lei e polêmicas sobre internet, humor, redes.
  // Campos: pre (pílula), titulo ([[caixa]] vermelha), ts, post {usuario, img (em assets/), cima, baixo,
  // fundo, curtidas, legenda}, carimbo (linhas), cartaoY, objeto (canto).
  memepreso(s, t) {
    const R = COR.vermelho, p = s.post || {}, y = s.cartaoY || 530;
    const impact = (txt, pos) => txt ? `<div style="position:absolute;left:170px;right:170px;${pos}:16px;text-align:center;font-family:Anton,Impact,sans-serif;font-size:${p.tm || 46}px;line-height:1.02;color:#fff;text-transform:uppercase;-webkit-text-stroke:3px #000;paint-order:stroke fill;text-shadow:0 3px 0 #000">${esc(txt)}</div>` : '';
    const grades = lista(s.grades || [70, 300, 756, 986]).map(x => `<div style="position:absolute;top:-40px;bottom:-40px;left:${x}px;width:24px;background:linear-gradient(90deg,#2a2f38,#9aa3b5 45%,#3a404b);box-shadow:6px 0 14px rgba(0,0,0,.45)"></div>`).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(100% 70% at 85% 0%,#2B6BF0 0%,${COR.azul} 42%,${COR.azulFundo} 100%);z-index:0"></div>
      <div style="position:absolute;left:90px;right:90px;top:92px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;z-index:6">
        ${s.pre ? `<div style="background:#fff;color:${COR.azul};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 140}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      <div data-objeto style="position:absolute;left:150px;width:780px;top:${y}px;transform:rotate(-3deg);background:#fff;box-shadow:0 40px 80px rgba(8,16,40,.5);z-index:3">
        <div style="display:flex;align-items:center;gap:16px;padding:18px 22px">
          <span style="width:56px;height:56px;border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75);padding:4px;box-sizing:border-box"><span style="display:block;width:100%;height:100%;border-radius:50%;background:#fff;border:3px solid #fff;box-sizing:border-box;background:${COR.navy}"></span></span>
          <b style="font-size:28px;color:#111">${esc(p.usuario || 'memes.do.plenario')}</b><span style="margin-left:auto;font-size:34px;color:#111;letter-spacing:2px">···</span></div>
        <div style="position:relative;height:${p.h || 460}px;background:${p.fundo || '#FFD43B'};overflow:hidden">
          ${p.img ? `<img src="../assets/${esc(p.img)}" style="position:absolute;left:50%;top:50%;width:${p.tamImg || 280}px;transform:translate(-50%,-50%)">` : ''}
          ${impact(p.cima, 'top')}${impact(p.baixo, 'bottom')}</div>
        <div style="display:flex;gap:26px;padding:16px 22px 6px;font-size:40px;line-height:1">
          <svg width="42" height="42" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.1C1.1 8.6 3.2 5 6.6 5c2 0 3.4 1.1 4.4 2.5C12 6.1 13.4 5 15.4 5c3.4 0 5.5 3.6 4.1 6.9C19.5 16.4 12 21 12 21z" fill="${R}"/></svg>
          <svg width="42" height="42" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-3.1-6.3L21 4l-1 4.4A8 8 0 0 1 20 12z" fill="none" stroke="#111" stroke-width="2"/></svg>
          <svg width="42" height="42" viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8z" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg></div>
        <div style="padding:4px 22px 20px;font-size:24px;color:#111"><b>${esc(p.curtidas || '48.213 curtidas')}</b>${p.legenda ? `<div style="margin-top:4px;color:#333">${esc(p.legenda)}</div>` : ''}</div></div>
      <div style="position:absolute;left:0;right:0;top:${y - 70}px;height:${(p.h || 460) + 320}px;z-index:4;pointer-events:none">
        <div style="position:absolute;left:-20px;right:-20px;top:0;height:30px;background:linear-gradient(180deg,#9aa3b5,#3a404b);box-shadow:0 8px 16px rgba(0,0,0,.4)"></div>
        ${grades}
        <div style="position:absolute;left:-20px;right:-20px;bottom:0;height:30px;background:linear-gradient(180deg,#9aa3b5,#3a404b);box-shadow:0 -8px 16px rgba(0,0,0,.4)"></div></div>
      ${s.carimbo ? `<div data-objeto style="position:absolute;right:${s.carimboX ?? 60}px;top:${y + (s.carimboY || 520)}px;transform:rotate(-10deg);border:9px solid ${R};outline:4px solid ${R};outline-offset:7px;border-radius:14px;padding:10px 26px 2px;${TITULO};font-size:${s.tc || 88}px;line-height:.95;color:${R};background:rgba(255,255,255,.92);box-shadow:0 20px 40px rgba(8,16,40,.35);text-align:center;z-index:5">${lista(s.carimbo).map(esc).join('<br>')}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>`;
  },
  // Urna: urna eletrônica desenhada, com o aviso na tela verde (~~riscado~~ e [[destaque]]) e um pino de
  // mapa saindo do canto. Para avisos de eleição. Campos: pre, titulo, ts, tela ([linhas]; a 1ª é o
  // cabeçalho), texto (frase abaixo da urna).
  urna(s, t) {
    const R = COR.vermelho, L = lista(s.tela);
    const tela = l => esc(l).replace(/~~(.+?)~~/g, `<s style="text-decoration-thickness:5px;text-decoration-color:${R};opacity:.6">$1</s>`)
      .replace(/\[\[(.+?)\]\]/g, `<span style="background:${R};color:#fff;padding:0 10px">$1</span>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const tecla = (n, bg = '#20242C', cor = '#fff', w = 64) => `<div style="width:${w}px;height:52px;border-radius:9px;background:${bg};color:${cor};display:flex;align-items:center;justify-content:center;font-size:${w > 64 ? 14 : 28}px;font-weight:800;box-shadow:inset 0 -5px 0 rgba(0,0,0,.28)">${n}</div>`;
    return `<div style="position:absolute;left:90px;right:90px;top:96px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.azul};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 124}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.04 : .92};color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      <div data-objeto style="position:absolute;left:70px;top:${s.urnaY || 600}px;width:940px;height:470px;transform:rotate(-3deg);border-radius:34px;background:linear-gradient(160deg,#F3F4F6 0%,#C9CDD4 100%);box-shadow:0 40px 70px rgba(8,16,40,.5),inset 0 -14px 0 rgba(0,0,0,.08);z-index:3">
        <div style="position:absolute;left:34px;top:34px;width:560px;height:402px;border-radius:16px;background:#1A1E25;padding:18px">
          <div style="width:100%;height:100%;border-radius:8px;background:linear-gradient(180deg,#E8F3DF 0%,#D2E6C4 100%);padding:26px 30px;box-sizing:border-box;display:flex;flex-direction:column;gap:20px;color:#15211A;font-family:'Schibsted Grotesk',sans-serif">
            ${L.map((l, i) => i ? `<div style="font-size:${i === L.length - 1 ? 50 : 36}px;font-weight:${i === L.length - 1 ? 800 : 600};line-height:1.15">${tela(l)}</div>` : `<div style="font-size:22px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;border-bottom:3px solid #15211A;padding-bottom:10px">${tela(l)}</div>`).join('')}
          </div></div>
        <div style="position:absolute;left:624px;top:34px;width:282px;height:402px;border-radius:16px;background:#2B3038;padding:22px 20px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;align-items:center">
          <div style="font-size:15px;font-weight:800;letter-spacing:.2em;color:#9AA3B2">JUSTIÇA ELEITORAL</div>
          <div style="display:grid;grid-template-columns:repeat(3,64px);gap:10px">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => tecla(n)).join('')}<div></div>${tecla(0)}<div></div></div>
          <div style="display:flex;gap:6px;margin-top:4px">${tecla('BRANCO', '#fff', '#20242C', 72)}${tecla('CORRIGE', '#F28C28', '#20242C', 72)}${tecla('CONFIRMA', '#2E9E44', '#fff', 86)}</div>
        </div>
        <svg viewBox="0 0 100 130" style="position:absolute;right:-30px;top:-120px;width:150px;transform:rotate(12deg);filter:drop-shadow(0 16px 26px rgba(0,0,0,.4))"><path d="M50 4C25 4 6 23 6 47c0 32 44 77 44 77s44-45 44-77C94 23 75 4 50 4z" fill="${R}" stroke="#fff" stroke-width="6"/><circle cx="50" cy="46" r="16" fill="#fff"/></svg>
      </div>
      ${s.texto ? `<div style="position:absolute;left:90px;right:90px;top:${(s.urnaY || 600) + 540}px;font-size:38px;font-weight:600;line-height:1.3;color:#fff;z-index:4">${rico(s.texto, t)}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>
      ${s.semArraste ? '' : `<div style="position:absolute;right:90px;bottom:68px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:4">Arraste →</div>`}`;
  },
  // Encerrada: fundo navy com a urna desligada ("FIM" na tela), fita vermelha de lacre e cadeado, e etiquetas de
  // estados embaixo. Para avisos de urna fechada, votação encerrada. Campos: pre, titulo, ts, tela (texto da tela,
  // padrão "FIM"), lacre (texto da fita), estadosRotulo, estados (siglas), texto, urnaY.
  encerrada(s, t) {
    const R = COR.vermelho, y = s.urnaY || 500;
    const tecla = (n, bg = '#20242C', cor = '#fff', w = 58) => `<div style="width:${w}px;height:46px;border-radius:8px;background:${bg};color:${cor};display:flex;align-items:center;justify-content:center;font-size:${w > 58 ? 13 : 25}px;font-weight:800;box-shadow:inset 0 -5px 0 rgba(0,0,0,.28)">${n}</div>`;
    return `<div style="position:absolute;inset:0;background:radial-gradient(80% 55% at 50% 45%,#1d2c4f 0%,${COR.navyFundo} 70%);z-index:0"></div>
      <div style="position:absolute;left:90px;right:90px;top:90px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.navyFundo};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 124}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.04 : .92};color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      <div data-objeto style="position:absolute;left:110px;top:${y}px;width:860px;height:420px;transform:rotate(-2deg);border-radius:30px;background:linear-gradient(160deg,#E9EBEF 0%,#B9BEC7 100%);box-shadow:0 40px 70px rgba(0,0,0,.55),inset 0 -12px 0 rgba(0,0,0,.08);z-index:3">
        <div style="position:absolute;left:30px;top:30px;width:510px;height:360px;border-radius:14px;background:#14171C;padding:16px">
          <div style="width:100%;height:100%;border-radius:8px;background:radial-gradient(90% 90% at 30% 20%,#2A2F38 0%,#0B0D10 80%);display:flex;align-items:center;justify-content:center">
            <span style="${TITULO};font-size:150px;color:#6B7584;letter-spacing:.06em;margin-top:-90px">${esc(s.tela || 'FIM')}</span></div></div>
        <div style="position:absolute;left:566px;top:30px;width:264px;height:360px;border-radius:14px;background:#2B3038;padding:20px 18px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;align-items:center;filter:saturate(.35) brightness(.85)">
          <div style="font-size:13px;font-weight:800;letter-spacing:.2em;color:#9AA3B2">JUSTIÇA ELEITORAL</div>
          <div style="display:grid;grid-template-columns:repeat(3,58px);gap:9px">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => tecla(n)).join('')}<div></div>${tecla(0)}<div></div></div>
          <div style="display:flex;gap:5px">${tecla('BRANCO', '#fff', '#20242C', 66)}${tecla('CORRIGE', '#F28C28', '#20242C', 66)}${tecla('CONFIRMA', '#2E9E44', '#fff', 80)}</div></div>
        <div style="position:absolute;left:-90px;right:-90px;top:250px;height:84px;transform:rotate(-7deg);background:repeating-linear-gradient(-45deg,${R} 0 34px,#C8102E 34px 68px);box-shadow:0 14px 30px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center">
          <span style="background:#fff;color:${R};${TITULO};font-size:50px;line-height:1;padding:8px 24px 2px;letter-spacing:.06em">${esc(s.lacre || 'Encerrada')}</span></div>
        <svg viewBox="0 0 64 80" style="position:absolute;right:-24px;top:-70px;width:120px;transform:rotate(10deg);filter:drop-shadow(0 14px 22px rgba(0,0,0,.45))"><path d="M16 36V24a16 16 0 0 1 32 0v12" fill="none" stroke="#D9DEE6" stroke-width="8"/><rect x="6" y="34" width="52" height="42" rx="8" fill="${R}" stroke="#fff" stroke-width="4"/><circle cx="32" cy="52" r="6" fill="#fff"/><rect x="29" y="54" width="6" height="12" rx="3" fill="#fff"/></svg></div>
      ${lista(s.estados).length ? `<div style="position:absolute;left:90px;right:90px;top:${y + 480}px;display:flex;align-items:center;flex-wrap:wrap;gap:14px;z-index:4">
        <span style="font-size:30px;font-weight:700;color:#C9D4EA;width:100%">${esc(s.estadosRotulo || 'Também disseram o mesmo:')}</span>
        ${lista(s.estados).map(e => `<span style="${TITULO};font-size:44px;line-height:1;color:#fff;border:3px solid ${R};padding:8px 16px 2px;border-radius:10px">${esc(e)}</span>`).join('')}</div>` : ''}
      ${s.texto ? `<div data-corpo style="position:absolute;left:90px;right:90px;top:${y + 640}px;font-size:34px;font-weight:600;line-height:1.3;color:#fff;z-index:4">${rico(s.texto, TEMAS.dark)}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:56px;background:${COR.azul};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>`;
  },
  // Situações: "como fica" em dois (ou três) cartões grandes, cada um com um ícone (cadeado, relógio, check, x),
  // um rótulo, o título do caso e a consequência. Tela única de regra/decisão. Campos: pre, titulo, ts,
  // itens [{icone, rotulo, titulo, texto, cor: 'vermelho' | 'verde' | 'azul'}], texto (nota no pé), cardsY.
  situacoes(s, t) {
    const R = COR.vermelho, cores = { vermelho: R, verde: '#1FA45A', azul: COR.azul };
    const ic = {
      cadeado: c => `<svg viewBox="0 0 64 80" width="96"><path d="M16 36V24a16 16 0 0 1 32 0v12" fill="none" stroke="${c}" stroke-width="8"/><rect x="6" y="34" width="52" height="42" rx="8" fill="${c}"/><circle cx="32" cy="52" r="6" fill="#fff"/><rect x="29" y="54" width="6" height="12" rx="3" fill="#fff"/></svg>`,
      relogio: c => `<svg viewBox="0 0 80 80" width="104"><circle cx="40" cy="40" r="34" fill="none" stroke="${c}" stroke-width="8"/><path d="M40 20v20l14 10" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/></svg>`,
      check: c => `<svg viewBox="0 0 80 80" width="100"><circle cx="40" cy="40" r="36" fill="${c}"/><path d="M23 41l11 11 23-25" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      x: c => `<svg viewBox="0 0 80 80" width="100"><circle cx="40" cy="40" r="36" fill="${c}"/><path d="M27 27l26 26M53 27L27 53" stroke="#fff" stroke-width="9" stroke-linecap="round"/></svg>`,
    };
    const y = s.cardsY || 520;
    return `<div style="position:absolute;left:90px;right:90px;top:96px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.azul};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 124}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.04 : .92};color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      <div data-objeto style="position:absolute;left:90px;right:90px;top:${y}px;display:flex;flex-direction:column;gap:30px;z-index:4">
        ${lista(s.itens).map((it, i) => { const c = cores[it.cor] || R; return `<div style="display:flex;align-items:center;gap:34px;background:#fff;border-radius:30px;padding:34px 40px;border-left:18px solid ${c};box-shadow:0 26px 50px rgba(8,16,40,.35);transform:rotate(${i % 2 ? 1 : -1}deg)">
          <div style="flex:none;width:110px;display:flex;justify-content:center">${(ic[it.icone] || ic.check)(c)}</div>
          <div><div style="font-size:26px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${c}">${esc(it.rotulo)}</div>
            <div style="${TITULO};font-size:${s.tc || 76}px;line-height:.95;color:${COR.navy};margin-top:6px">${rico(it.titulo, { ...t, caixa: c })}</div>
            ${it.texto ? `<div style="font-size:34px;font-weight:600;line-height:1.25;color:${COR.navy};margin-top:10px">${rico(it.texto, TEMAS.light)}</div>` : ''}</div></div>`; }).join('')}</div>
      ${s.texto ? `<div data-corpo style="position:absolute;left:90px;right:90px;bottom:130px;font-size:32px;font-weight:600;line-height:1.3;color:#E4E8F0;z-index:4">${rico(s.texto, TEMAS.dark)}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:56px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>`;
  },
  // Eleito: fundo branco, recorte da pessoa à direita sobre um círculo azul com anel vermelho, e à esquerda o
  // cargo e o nome em blocos. Tela única de resultado. Campos: pre, rotulo (ex.: "Presidente eleito"), nome
  // (linhas), ts, foto (recorte PNG em fotos/), fotoH (altura), fotoProp (largura/altura do recorte), fotoCx (centro),
  // discoY (altura do centro do círculo na foto, 0–1), texto (linha no pé), credito (crédito da foto).
  eleito(s, t, c) {
    const R = COR.vermelho, A = COR.azul;
    // Círculo do tamanho da foto: os cortes laterais da foto ficam fora dele e só a cabeça "sai" por cima.
    const h = s.fotoH || 1000, w = h * (s.fotoProp || .763), cx = s.fotoCx || 850, l = cx - w / 2, top = 1350 - h;
    const r = w / 2 - 8, cy = top + h * (s.discoY || .62);
    const img = clip => `<img src="${foto(c, s.foto)}" style="position:absolute;left:${l}px;top:${top}px;height:${h}px;z-index:2;clip-path:${clip}">`;
    return `<div style="position:absolute;inset:0;background:#fff;z-index:0"></div>
      <div style="position:absolute;left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:linear-gradient(160deg,${A} 0%,${COR.azulFundo} 100%);z-index:1"></div>
      <div data-anel style="position:absolute;left:${cx - r - 46}px;top:${cy - r - 46}px;width:${2 * r + 92}px;height:${2 * r + 92}px;border:14px solid ${R};border-radius:50%;box-sizing:border-box;z-index:1"></div>
      ${s.foto ? img(`circle(${r}px at ${cx - l}px ${cy - top}px)`) + img(`inset(0 0 ${h - (cy - top)}px 0)`) : ''}
      <div style="position:absolute;left:90px;top:100px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;z-index:4">
        ${s.pre ? `<div style="background:${A};color:#fff;font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <div style="${TITULO};font-size:${s.tr || 96}px;line-height:.9;color:${COR.navy}">${esc(s.rotulo || 'Presidente eleito')}</div>
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 150}px;line-height:1.02">${lista(s.nome).map(l => `<span style="background:${A};color:#fff;padding:0 18px;box-decoration-break:clone;-webkit-box-decoration-break:clone">${esc(l)}</span>`).join('<br>')}</h1></div>
      ${s.texto ? `<div style="position:absolute;left:90px;bottom:150px;max-width:${s.textoW || 360}px;font-size:34px;font-weight:600;line-height:1.3;color:${COR.navy};z-index:4">${rico(s.texto, TEMAS.light)}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>
      ${s.credito ? `<div style="position:absolute;left:90px;bottom:24px;font-size:18px;font-weight:600;color:#8A93A6;z-index:4">${esc(s.credito)}</div>` : ''}`;
  },
  // Gabarito: folha do padrão de resposta corrigida à caneta (trechos ~~riscados~~ e {{novos}} em vermelho), carimbo
  // "Preliminar" riscado e o carimbo "Definitivo" por cima. Para mudanças de gabarito, retificação, errata. Campos: pre,
  // titulo ([[caixa]] vermelha), ts, texto (linha abaixo do título), folha {titulo, exame, materia}, linhas ([{rotulo, texto,
  // ok}]: rótulo na ficha à esquerda; ok = visto vermelho), carimbo (padrão "Definitivo"), folhaY.
  gabarito(s, t) {
    const R = COR.vermelho, y = s.folhaY || 590, f = s.folha || {};
    const caneta = v => rico(v, TEMAS.light).replace(/~~(.+?)~~/g, `<s style="text-decoration-color:${R};text-decoration-thickness:6px;color:#9AA3B5">$1</s>`)
      .replace(/\{\{(.+?)\}\}/g, `<b style="font-weight:800;color:${R};background:linear-gradient(transparent 62%,rgba(255,45,85,.16) 62%)">$1</b>`);
    const visto = `<svg viewBox="0 0 40 40" width="42" style="flex:none;margin-left:auto"><path d="M7 21l9 9L34 9" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const linhas = lista(s.linhas).map(l => `<div style="display:flex;align-items:center;gap:22px;padding:17px 0;border-bottom:2px dashed #CDD3DF">
        <span style="flex:none;width:118px;text-align:center;background:${COR.navy};color:#fff;font-size:22px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:7px 0">${esc(l.rotulo)}</span>
        <span data-corpo style="font-size:${s.tl || 31}px;font-weight:600;line-height:1.2;color:${COR.navy}">${caneta(l.texto)}</span>${l.ok ? visto : ''}</div>`).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(100% 70% at 85% 0%,#2B6BF0 0%,${COR.azul} 42%,${COR.azulFundo} 100%);z-index:0"></div>
      <div style="position:absolute;left:90px;right:90px;top:92px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.azul};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 150}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1>
        ${s.texto ? `<div data-corpo style="font-size:34px;font-weight:600;line-height:1.25;color:#fff;max-width:860px">${rico(s.texto, t)}</div>` : ''}</div>
      <div data-objeto style="position:absolute;left:80px;width:920px;top:${y}px;transform:rotate(-2.5deg);background:#fff;padding:34px 44px 26px;box-shadow:0 40px 80px rgba(8,16,40,.5);z-index:3">
        <div style="position:absolute;left:0;top:0;bottom:0;width:14px;background:${COR.azul}"></div>
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:20px;padding-bottom:16px;border-bottom:5px solid ${COR.navy}">
          <div><div style="${TITULO};font-size:58px;line-height:.9;color:${COR.navy}">${esc(f.titulo || 'Padrão de resposta')}</div>
          ${f.materia ? `<div style="font-size:22px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6B7590;margin-top:8px">${esc(f.materia)}</div>` : ''}</div>
          <div style="position:relative;transform:rotate(4deg);border:5px solid #9AA3B5;border-radius:10px;padding:6px 16px 2px;${TITULO};font-size:44px;line-height:1;color:#9AA3B5">${esc(f.antes || 'Preliminar')}
            <span style="position:absolute;left:-12px;right:-12px;top:46%;height:7px;background:${R};transform:rotate(-8deg)"></span></div></div>
        ${linhas}</div>
      <div data-objeto style="position:absolute;right:${s.carimboX ?? 34}px;top:${y + (s.carimboY || 470)}px;transform:rotate(-11deg);border:9px solid ${R};outline:4px solid ${R};outline-offset:7px;border-radius:14px;padding:8px 26px 0;${TITULO};font-size:${s.tc || 104}px;line-height:1;color:${R};background:rgba(255,255,255,.88);box-shadow:0 20px 40px rgba(8,16,40,.35);z-index:5">${esc(s.carimbo || 'Definitivo')}</div>
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>
      <div style="position:absolute;right:90px;bottom:68px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:6">Arraste →</div>`;
  },
  // Distintivo: segurança pública, polícia, crime organizado. Fundo navy com o clarão vermelho e azul do giroflex, o
  // distintivo (escudo) no centro com a lei/número, a sirene em 3D em cima e a fita de isolamento atravessando o pé.
  // Campos: pre (pílula), titulo ([[caixa]] vermelha), ts, escudo (linhas dentro do escudo, ex.: ["EC", "142"]),
  // escudoSub (linha pequena, ex.: "2026"), fita (texto repetido na fita), chips (até 4 etiquetas), escudoY.
  distintivo(s, t) {
    const R = COR.vermelho, y = s.escudoY ?? 560;
    const fita = (s.fita || 'Segurança pública').toUpperCase();
    const chips = lista(s.chips).map(c => `<span style="background:#fff;color:${COR.navy};font-size:26px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:9px 18px;border-radius:999px;box-shadow:0 8px 20px rgba(0,0,0,.35)">${esc(c)}</span>`).join('');
    const esc2 = lista(s.escudo || ['EC', '142']);
    return `<div style="position:absolute;inset:0;background:${COR.navyFundo};z-index:0"></div>
      <div style="position:absolute;left:-260px;top:-260px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(255,45,85,.55) 0%,rgba(255,45,85,0) 65%);z-index:0"></div>
      <div style="position:absolute;right:-260px;top:-200px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(43,107,240,.75) 0%,rgba(43,107,240,0) 65%);z-index:0"></div>
      <div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.025) 0 2px,transparent 2px 60px);z-index:0"></div>
      <div style="position:absolute;left:90px;right:90px;top:84px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px;z-index:4">
        ${s.pre ? `<div style="background:${R};color:#fff;font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 118}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      <div data-objeto style="position:absolute;left:50%;top:${y}px;width:400px;margin-left:-200px;z-index:3;filter:drop-shadow(0 30px 50px rgba(0,0,0,.55))">
        <img src="../assets/police_car_light.png" style="position:absolute;left:50%;top:-118px;width:150px;margin-left:-75px;z-index:2">
        <svg viewBox="0 0 400 460" width="400" height="460" style="display:block">
          <path d="M200 12 C260 46 330 58 384 54 C392 210 352 360 200 448 C48 360 8 210 16 54 C70 58 140 46 200 12Z" fill="${COR.azul}" stroke="#fff" stroke-width="14"/>
          <path d="M200 44 C252 72 310 84 356 82 C360 214 326 336 200 414 C74 336 40 214 44 82 C90 84 148 72 200 44Z" fill="none" stroke="${COR.azulClaro}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
          ${[[120, 120], [200, 96], [280, 120]].map(([x, yy]) => `<path transform="translate(${x} ${yy}) scale(.9)" d="M0 -14 L4 -4 L14 -4 L6 2 L9 12 L0 6 L-9 12 L-6 2 L-14 -4 L-4 -4Z" fill="#fff"/>`).join('')}
        </svg>
        <div style="position:absolute;left:0;right:0;top:150px;text-align:center;${TITULO};color:#fff;line-height:.88">${esc2.map((l, i) => `<div style="font-size:${i ? 150 : 64}px">${esc(l)}</div>`).join('')}
          ${s.escudoSub ? `<div style="font-family:inherit;font-size:34px;letter-spacing:.2em;color:${COR.azulClaro};margin-top:8px">${esc(s.escudoSub)}</div>` : ''}</div></div>
      <div style="position:absolute;left:-80px;right:-80px;top:${y + 420}px;height:74px;transform:rotate(-6deg);background:repeating-linear-gradient(-45deg,${R} 0 34px,#fff 34px 68px);box-shadow:0 14px 30px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:4">
        <span style="background:${COR.navyFundo};color:#fff;${TITULO};font-size:40px;letter-spacing:.06em;padding:4px 26px 0;white-space:nowrap">${esc(fita)}</span></div>
      ${chips ? `<div style="position:absolute;left:70px;right:70px;top:${y + 560}px;display:flex;flex-wrap:wrap;justify-content:center;gap:14px;z-index:5">${chips}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:60px;background:#fff;color:${COR.navy};font-size:28px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>
      <div style="position:absolute;right:90px;bottom:68px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:6">Arraste →</div>`;
  },
  // Formulário: janela de navegador com um formulário (Ouvidoria, protocolo, inscrição), campos preenchidos, botão
  // "Enviar" com o cursor e carimbo vermelho de prazo. Para pedidos, reclamações, requerimentos online. Campos: pre,
  // titulo ([[caixa]] vermelha), ts, url, janela (título do formulário), campos ([{rotulo, valor}]), botao, carimbo
  // (linhas), carimboY, formY.
  formulario(s, t) {
    const R = COR.vermelho, y = s.formY || 560;
    const campos = lista(s.campos).map(c => `<div style="display:flex;flex-direction:column;gap:6px">
        <span style="font-size:20px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#6B7590">${esc(c.rotulo)}</span>
        <span style="border:3px solid #CDD3DF;border-radius:10px;padding:10px 18px;font-size:30px;font-weight:700;color:${COR.navy};display:flex;justify-content:space-between;align-items:center">${rico(c.valor, TEMAS.light)}<span style="color:#9AA3B5;font-size:22px">▾</span></span></div>`).join('');
    const cursor = `<svg viewBox="0 0 24 24" width="70" style="position:absolute;right:-30px;bottom:-44px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))"><path d="M4 2l15 11-7 1 4 8-3 1-4-8-5 5z" fill="#fff" stroke="${COR.navy}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
    return `<div style="position:absolute;inset:0;background:radial-gradient(100% 70% at 85% 0%,#2B6BF0 0%,${COR.azul} 42%,${COR.azulFundo} 100%);z-index:0"></div>
      <div data-anel style="position:absolute;right:-250px;top:${y - 120}px;width:500px;height:500px;border:78px solid ${R};border-radius:50%;box-sizing:border-box;z-index:1"></div>
      <div style="position:absolute;left:90px;right:90px;top:92px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.azul};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 150}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      <div data-objeto style="position:absolute;left:80px;width:880px;top:${y}px;transform:rotate(-2deg);background:#fff;border-radius:18px;box-shadow:0 40px 80px rgba(8,16,40,.5);z-index:3">
        <div style="display:flex;align-items:center;gap:12px;padding:16px 22px;background:#EEF1F6;border-radius:18px 18px 0 0;border-bottom:2px solid #DDE2EA">
          <span style="width:16px;height:16px;border-radius:50%;background:${R}"></span><span style="width:16px;height:16px;border-radius:50%;background:#FFD52E"></span><span style="width:16px;height:16px;border-radius:50%;background:#2BC56B"></span>
          <span style="flex:1;margin-left:14px;background:#fff;border-radius:999px;padding:6px 20px;font-size:21px;font-weight:600;color:#6B7590">🔒 ${esc(s.url || '')}</span></div>
        <div style="padding:26px 40px 34px;display:flex;flex-direction:column;gap:16px">
          <div style="${TITULO};font-size:52px;line-height:.95;color:${COR.navy};border-bottom:5px solid ${COR.navy};padding-bottom:12px">${esc(s.janela || 'Formulário')}</div>
          ${campos}
          <div style="align-self:flex-end;position:relative;margin-top:6px;background:${COR.azul};color:#fff;${TITULO};font-size:40px;line-height:1;padding:14px 44px 10px;border-radius:10px">${esc(s.botao || 'Enviar')}${cursor}</div></div></div>
      ${s.carimbo ? `<div data-objeto style="position:absolute;left:${s.carimboX ?? 600}px;top:${y + (s.carimboY ?? -70)}px;transform:rotate(9deg);border:9px solid ${R};outline:4px solid ${R};outline-offset:7px;border-radius:14px;padding:8px 24px 0;${TITULO};font-size:${s.tc || 70}px;line-height:1;text-align:center;color:${R};background:rgba(255,255,255,.92);box-shadow:0 20px 40px rgba(8,16,40,.35);z-index:5">${lista(s.carimbo).map(esc).join('<br>')}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>
      <div style="position:absolute;right:90px;bottom:68px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:6">Arraste →</div>`;
  },
  // Material: as páginas do PDF em leque (a capa na frente), selo vermelho "Grátis" e a caixa de comentário do
  // Insta com a hashtag para receber. Para divulgar material gratuito/PDF. Campos: pre (pílula), titulo
  // ([[caixa]] vermelha), ts, paginas (imagens em imagens/, a 1ª é a capa da frente), selo (linhas), comentario
  // {texto, tag}, leqY.
  material(s, t) {
    const R = COR.vermelho, y = s.leqY || 520, pg = lista(s.paginas);
    const folha = (img, x, rot, z, w) => `<img data-objeto src="../imagens/${esc(img)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;transform:rotate(${rot}deg);transform-origin:50% 100%;border-radius:6px;border:7px solid #fff;box-shadow:0 30px 60px rgba(8,16,40,.5);z-index:${z}">`;
    const c = s.comentario || {};
    return `<div style="position:absolute;inset:0;background:radial-gradient(90% 70% at 80% 10%,#2B6BF0 0%,${COR.azul} 40%,${COR.azulFundo} 100%);z-index:0"></div>
      <div data-anel style="position:absolute;left:-260px;top:${y + 260}px;width:520px;height:520px;border:80px solid ${R};border-radius:50%;box-sizing:border-box;z-index:1"></div>
      <div style="position:absolute;left:90px;right:90px;top:84px;display:flex;flex-direction:column;align-items:flex-start;gap:18px;z-index:4">
        ${s.pre ? `<div style="background:${R};color:#fff;font-size:30px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 26px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 112}px;line-height:1.04;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      ${pg[2] ? folha(pg[2], 600, 14, 2, 330) : ''}${pg[1] ? folha(pg[1], 470, 6, 2, 340) : ''}${pg[0] ? folha(pg[0], 250, -5, 3, 400) : ''}
      ${s.selo ? `<div data-objeto style="position:absolute;left:${s.seloX ?? 140}px;top:${y - 40}px;width:200px;height:200px;border-radius:50%;background:#FFD52E;color:${COR.navy};display:flex;flex-direction:column;align-items:center;justify-content:center;${TITULO};font-size:58px;line-height:.9;text-align:center;transform:rotate(-12deg);box-shadow:0 20px 40px rgba(8,16,40,.45);z-index:5">${lista(s.selo).map(esc).join('<br>')}</div>` : ''}
      <div style="position:absolute;left:70px;right:70px;bottom:${s.comY ?? 150}px;background:#fff;border-radius:30px;padding:24px 30px;display:flex;align-items:center;gap:22px;box-shadow:0 30px 60px rgba(8,16,40,.5);z-index:6">
        <span style="flex:none;width:84px;height:84px;border-radius:50%;background:linear-gradient(135deg,#FEDA75,#FA7E1E 30%,#D62976 60%,#962FBF 80%,#4F5BD5);padding:5px"><span style="display:flex;width:100%;height:100%;border-radius:50%;border:4px solid #fff;background:${COR.azul};align-items:center;justify-content:center;${TITULO};font-size:34px;color:#fff">L</span></span>
        <div style="flex:1"><div style="font-size:26px;font-weight:700;color:#8A93A6">${esc(c.texto || 'Comente pra receber')}</div>
        <div style="${TITULO};font-size:${s.tt || 76}px;line-height:1;color:${COR.azul}">${esc(c.tag || '')}</div></div>
        <span style="flex:none;background:${COR.azul};color:#fff;font-size:28px;font-weight:800;padding:14px 26px;border-radius:999px">Publicar</span></div>
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:6">${PERFIL}</div>`;
  },
  // Posse: duas folhinhas de calendário (a data antiga riscada em vermelho e a nova) sobre a faixa
  // presidencial verde e amarela, com o medalhão no meio. Para mudanças de data de posse, mandato, eleição. Campos: pre, titulo, ts,
  // antes {dia, mes, ano}, depois {dia, mes, ano}, texto (frase no pé), calY.
  posse(s, t) {
    const R = COR.vermelho, y = s.calY || 640, a = s.antes || {}, d = s.depois || {};
    const folha = (f, w, h, n) => `<div style="position:relative;width:${w}px;height:${h}px;border-radius:30px;background:#fff;box-shadow:0 34px 60px rgba(8,16,40,.5);overflow:hidden">
        <div style="height:${h * .2}px;background:${R};display:flex;align-items:center;justify-content:center;padding-top:10px;font-size:${n * .16}px;font-weight:800;letter-spacing:.18em;padding-left:.18em;color:#fff;text-transform:uppercase">${esc(f.mes)}</div>
        <div style="${TITULO};font-size:${n}px;line-height:1;text-align:center;color:${COR.navy};margin-top:${h * .06}px">${esc(f.dia)}</div>
        <div style="position:absolute;left:0;right:0;bottom:${h * .07}px;text-align:center;font-size:${n * .16}px;font-weight:700;letter-spacing:.2em;color:#8A93A6">${esc(f.ano)}</div>
        ${[.28, .72].map(x => `<span style="position:absolute;left:${x * 100}%;top:10px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:${COR.navyFundo};opacity:.45"></span>`).join('')}</div>`;
    return `<div style="position:absolute;left:90px;right:90px;top:96px;display:flex;flex-direction:column;align-items:flex-start;gap:20px;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.azul};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 116}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.04 : .92};color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      <div data-objeto style="position:absolute;left:90px;top:${y + 60}px;transform:rotate(-7deg);z-index:3">${folha(a, 330, 400, 190)}
        <svg viewBox="0 0 100 100" style="position:absolute;left:55px;top:120px;width:220px;height:200px" fill="none" stroke="${R}" stroke-width="9" stroke-linecap="round"><path d="M12 14L88 90M88 12L14 88"/></svg></div>
      <div style="position:absolute;left:-310px;top:${y + 170}px;width:1700px;height:170px;transform:rotate(-16deg);background:linear-gradient(180deg,#1E8E4E 0 33%,#FFD52E 33% 67%,#1E8E4E 67% 100%);box-shadow:0 18px 30px rgba(0,0,0,.35),inset 0 6px 10px rgba(255,255,255,.3),inset 0 -8px 12px rgba(0,0,0,.25);z-index:2"></div>
      <div style="position:absolute;left:470px;top:${y + 190}px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFF3B8,#E8B92C 55%,#A97C12);box-shadow:0 10px 20px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;z-index:4">
        <svg viewBox="0 0 24 24" width="78"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="#1E8E4E"/></svg></div>
      <div data-objeto style="position:absolute;right:90px;top:${y}px;transform:rotate(5deg);z-index:3">${folha(d, 400, 490, 290)}</div>
      ${s.texto ? `<div style="position:absolute;left:90px;right:90px;top:${y + 540}px;font-size:38px;font-weight:600;line-height:1.3;color:#fff;z-index:4">${rico(s.texto, t)}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>
      <div style="position:absolute;right:90px;bottom:68px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:4">Arraste →</div>`;
  },
  // Distrital: o mapa do estado em colmeia de distritos (um deles em vermelho, com o pino "seu distrito") e dois
  // cartões de voto numerados por cima. Para reforma eleitoral, voto distrital, sistema de votação. Com "foto"
  // (recorte PNG), a pessoa entra à direita e os cartões empilham à esquerda. Campos: pre, titulo, ts, votos
  // ([{rotulo, texto}], 2), mapaY, cartoesY, distrito ([linha, coluna] do hexágono vermelho), texto (nota no pé), foto, fotoH, fotoX; com circulo (diâmetro em px), a foto inteira entra num círculo com moldura branca e anel vermelho (fotoX, fotoY, fotoPos).
  distrital(s, t, c) {
    const R = COR.vermelho, F = !!s.foto, y0 = s.mapaY || 600, votos = lista(s.votos);
    // Colmeia de hexágonos (ponta para cima) cobrindo do mapaY ao pé; um deles é o "seu distrito".
    const r = 74, w = Math.sqrt(3) * r, hexs = [];
    const alvo = s.distrito || (F ? [4, 1] : [4, 3]);
    for (let lin = 0; lin * r * 1.5 < 1350 - y0 + r; lin++)
      for (let col = -1; col * w < 1080 + w; col++) {
        const cx = col * w + (lin % 2 ? w / 2 : 0), cy = y0 + lin * r * 1.5;
        const pts = [...Array(6)].map((_, k) => { const a = Math.PI / 180 * (60 * k - 90); return `${(cx + (r - 5) * Math.cos(a)).toFixed(1)},${(cy + (r - 5) * Math.sin(a)).toFixed(1)}`; }).join(' ');
        const eh = lin === alvo[0] && col === alvo[1];
        hexs.push(`<polygon points="${pts}" fill="${eh ? R : `rgba(255,255,255,${[.05, .09, .14][(lin * 3 + col * 5) % 3]})`}" stroke="${eh ? '#fff' : 'rgba(255,255,255,.38)'}" stroke-width="${eh ? 6 : 3}"/>`);
        if (eh) hexs.push(`<g transform="translate(${cx - 34} ${cy - 62})"><path d="M34 0C15 0 0 15 0 34c0 25 34 58 34 58s34-33 34-58C68 15 53 0 34 0z" fill="#fff"/><circle cx="34" cy="33" r="13" fill="${R}"/></g>
          <rect x="${cx - 104}" y="${cy + r + 2}" width="208" height="40" rx="20" fill="#fff"/><text x="${cx}" y="${cy + r + 29}" text-anchor="middle" font-family="Schibsted Grotesk" font-weight="800" font-size="20" letter-spacing="2" fill="${R}">SEU DISTRITO</text>`);
      }
    const cartao = (v, i, rot) => `<div style="position:relative;width:${F ? 470 : 420}px;background:#fff;border-radius:26px;padding:${F ? '26px 30px 26px 30px' : '30px 32px'};box-shadow:0 30px 60px rgba(8,16,40,.45);transform:rotate(${rot}deg);display:flex;${F ? 'align-items:center;gap:22px' : 'flex-direction:column;gap:14px'}">
        <span style="flex:none;width:${F ? 96 : 104}px;height:${F ? 96 : 104}px;border-radius:50%;background:${i ? COR.navyFundo : R};color:#fff;${TITULO};font-size:${F ? 70 : 76}px;line-height:1;display:flex;align-items:center;justify-content:center;padding-top:6px">${i + 1}</span>
        <div><div style="${TITULO};font-size:${F ? 54 : 58}px;line-height:.95;color:${COR.navy}">${rico(v.rotulo, TEMAS.light)}</div>
        <div style="font-size:${F ? 27 : 29}px;font-weight:600;line-height:1.25;color:#45506A;margin-top:8px">${rico(v.texto, TEMAS.light)}</div></div></div>`;
    return `<div style="position:absolute;inset:0;background:radial-gradient(90% 70% at 85% 10%,#2B6BF0 0%,${COR.azul} 40%,${COR.azulFundo} 100%);z-index:0"></div>
      <svg width="1080" height="1350" style="position:absolute;inset:0;z-index:1;-webkit-mask-image:linear-gradient(180deg,transparent ${y0 - 120}px,#000 ${y0 + 160}px)">${hexs.join('')}</svg>
      ${F && s.circulo ? `<div data-foto style="position:absolute;right:${s.fotoX ?? 50}px;top:${s.fotoY ?? 700}px;width:${s.circulo}px;height:${s.circulo}px;border-radius:50%;padding:12px;background:#fff;box-shadow:0 0 0 12px ${R},0 30px 60px rgba(8,16,40,.5);z-index:2"><img src="${foto(c, s.foto)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:${s.fotoPos || 'center 20%'}"></div>`
        : F ? `<img data-foto src="${foto(c, s.foto)}" style="position:absolute;right:${s.fotoX ?? -60}px;bottom:0;height:${s.fotoH || 780}px;z-index:2;filter:drop-shadow(0 30px 40px rgba(8,16,40,.5))">` : ''}
      <div style="position:absolute;left:90px;right:90px;top:96px;display:flex;flex-direction:column;align-items:flex-start;gap:22px;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.azul};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 128}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.04 : .92};color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: R })).join('<br>')}</h1></div>
      ${F ? `<div data-objeto style="position:absolute;left:70px;top:${s.cartoesY || y0 + 20}px;display:flex;flex-direction:column;gap:30px;z-index:3">${votos.map((v, i) => cartao(v, i, i ? 2 : -3)).join('')}</div>`
        : `<div data-objeto style="position:absolute;left:70px;top:${s.cartoesY || y0 - 10}px;z-index:3">${votos[0] ? cartao(votos[0], 0, -5) : ''}</div>
      <div data-objeto style="position:absolute;right:70px;top:${(s.cartoesY || y0 - 10) + 70}px;z-index:3">${votos[1] ? cartao(votos[1], 1, 4) : ''}</div>`}
      ${s.texto ? `<div style="position:absolute;left:90px;right:${F ? 520 : 90}px;bottom:140px;font-size:34px;font-weight:700;line-height:1.3;color:#fff;text-shadow:0 2px 12px rgba(8,16,40,.6);z-index:4">${rico(s.texto, t)}</div>` : ''}
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.navyFundo};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>
      ${F ? '' : `<div style="position:absolute;right:90px;bottom:68px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:4">Arraste →</div>`}`;
  },
  // Mesa: o plenário em semicírculo (81 cadeiras, como o Senado; `cadeiras` muda), a foto num círculo com anel
  // vermelho no lugar da presidência e, no pé, a linha do tempo dos mandatos (`linha`: [{periodo, nome, marca:
  // "ok" | "x" | "?"}]). Para eleição da Mesa, presidência de Casa, reeleição. Campos: pre, titulo, ts, foto,
  // fotoPos, cadeiras, texto.
  mesa(s, t, c) {
    const R = COR.vermelho, cx = 540, cy = 1060, n = s.cadeiras || 81, filas = [17, 19, 22, 23];
    const tot = filas.reduce((a, b) => a + b, 0), esc0 = n / tot;
    let dots = '', k = 0;
    filas.forEach((q0, f) => { const q = Math.round(q0 * esc0), r = 330 + f * 52;
      for (let i = 0; i < q; i++) { const a = Math.PI * (1 - i / (q - 1)); const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
        dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="${(k++ * 7) % 5 ? 'rgba(143,176,255,.55)' : 'rgba(255,255,255,.85)'}"/>`; } });
    const marca = m => m === 'ok' ? `<svg viewBox="0 0 24 24" width="30"><circle cx="12" cy="12" r="12" fill="#2BB673"/><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      : m === 'x' ? `<svg viewBox="0 0 24 24" width="30"><circle cx="12" cy="12" r="12" fill="${R}"/><path d="M7.5 7.5l9 9M16.5 7.5l-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`
      : `<span style="display:inline-flex;width:30px;height:30px;border-radius:50%;background:#FFD52E;color:${COR.navyFundo};align-items:center;justify-content:center;${TITULO};font-size:24px">?</span>`;
    const linha = lista(s.linha);
    return `<div style="position:absolute;inset:0;background:radial-gradient(90% 70% at 50% 75%,#1d3566 0%,${COR.navyFundo} 70%);z-index:0"></div>
      <svg width="1080" height="1350" style="position:absolute;inset:0;z-index:1">${dots}</svg>
      <div style="position:absolute;left:90px;right:90px;top:90px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px;z-index:4">
        ${s.pre ? `<div style="background:${R};color:#fff;font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 112}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.04 : .92};color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.azul })).join('<br>')}</h1></div>
      <div data-foto style="position:absolute;left:${cx - 175}px;top:${cy - 330}px;width:350px;height:350px;border-radius:50%;padding:10px;background:#fff;box-shadow:0 0 0 12px ${R},0 30px 60px rgba(0,0,0,.5);z-index:3"><img src="${foto(c, s.foto)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:${esc(s.fotoPos || 'center 20%')}"></div>
      <div style="position:absolute;left:70px;right:70px;top:${cy + 50}px;display:grid;grid-template-columns:repeat(${linha.length || 1},1fr);gap:14px;z-index:4">
        ${linha.map(l => `<div style="background:${l.marca === '?' ? '#fff' : 'rgba(255,255,255,.1)'};border:2px solid ${l.marca === '?' ? '#FFD52E' : 'rgba(255,255,255,.25)'};border-radius:18px;padding:14px 16px;display:flex;align-items:center;gap:12px">
          ${marca(l.marca)}<div><div style="${TITULO};font-size:38px;line-height:1;color:${l.marca === '?' ? COR.navyFundo : '#fff'}">${esc(l.periodo)}</div><div style="font-size:21px;font-weight:700;color:${l.marca === '?' ? COR.azul : '#C9D4EA'}">${esc(l.nome)}</div></div></div>`).join('')}</div>
      <div style="position:absolute;left:90px;bottom:60px;background:${COR.azul};color:#fff;font-size:28px;font-weight:700;padding:8px 18px;z-index:4">${PERFIL}</div>
      <div style="position:absolute;right:90px;bottom:68px;font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;z-index:4">Arraste →</div>`;
  },
  // Convite: aviso "Atenção!" em selo vermelho, título com o público, um ingresso branco (canhoto "Grátis",
  // picote e furos laterais) com o recado e o logo do parceiro, e um comentário do Insta com a palavra-chave.
  // Com "foto" (recorte PNG sem fundo), a pessoa entra à direita e o ingresso fica mais estreito.
  // Campos: alerta, titulo, ts, cartao {titulo, texto}, selo (canhoto), logo (arquivo em fotos/), parceria
  // (texto antes do logo), cta {texto, tag}, foto.
  convite(s, t, c) {
    const R = COR.vermelho, F = !!s.foto, cart = s.cartao || {}, cta = s.cta || {};
    const larg = F ? 640 : 900, tw = F ? 560 : 860;
    const furo = (lado, y) => `<span style="position:absolute;${lado}:-26px;top:${y};width:52px;height:52px;border-radius:50%;background:${COR.azulFundo}"></span>`;
    return `<div style="position:absolute;inset:0;background:radial-gradient(90% 70% at 85% 10%,#2B6BF0 0%,${COR.azul} 40%,${COR.azulFundo} 100%);z-index:0"></div>
      <div style="position:absolute;right:-240px;top:-240px;width:620px;height:620px;border-radius:50%;border:2px dashed rgba(255,255,255,.22);z-index:1"></div>
      ${F ? `<img data-foto src="${foto(c, s.foto)}" style="position:absolute;right:${s.fotoX ?? -150}px;bottom:0;height:${s.fotoH || 1000}px;z-index:2;filter:drop-shadow(0 30px 40px rgba(8,16,40,.45))">` : ''}
      <div style="position:absolute;left:90px;top:90px;width:${tw}px;display:flex;flex-direction:column;align-items:flex-start;gap:26px;z-index:4">
        <div style="display:flex;align-items:center;gap:14px;background:${R};color:#fff;padding:12px 28px 8px;transform:rotate(-3deg);box-shadow:0 14px 26px rgba(8,16,40,.35)"><svg viewBox="0 0 200 180" width="48"><path d="M100 14 L188 168 L12 168 Z" fill="#fff"/><rect x="91" y="62" width="18" height="60" rx="9" fill="${R}"/><circle cx="100" cy="144" r="11" fill="${R}"/></svg><span style="${TITULO};font-size:60px;line-height:1">${esc(s.alerta || 'Atenção!')}</span></div>
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 128}px;line-height:1.02;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.navyFundo })).join('<br>')}</h1></div>
      <div data-area style="position:absolute;left:70px;top:${s.cartaoY || 560}px;width:${larg}px;display:flex;background:#fff;border-radius:26px;box-shadow:0 34px 60px rgba(8,16,40,.45);transform:rotate(-1.5deg);z-index:3">
        <div style="position:relative;flex:none;width:${F ? 96 : 120}px;border-right:5px dashed #C9CFDB;display:flex;align-items:center;justify-content:center">
          <div style="writing-mode:vertical-rl;transform:rotate(180deg);${TITULO};font-size:${F ? 62 : 76}px;line-height:1;color:${R};letter-spacing:.04em">${esc(s.selo || 'Grátis')}</div>
          ${furo('left', '18%')}</div>
        <div style="position:relative;flex:1;padding:${F ? '30px 32px 26px' : '34px 44px 30px'};display:flex;flex-direction:column;gap:${F ? 16 : 20}px">
          <div style="${TITULO};font-size:${F ? 66 : 84}px;line-height:.95;color:${COR.azul}">${lista(cart.titulo).map(l => rico(l, TEMAS.light)).join('<br>')}</div>
          <p data-corpo style="margin:0;font-size:${F ? 30 : 36}px;font-weight:500;line-height:1.3;color:${COR.navy}">${rico(cart.texto, TEMAS.light)}</p>
          ${s.logo ? `<div style="display:flex;align-items:center;gap:18px;border-top:3px solid #E4E6EA;padding-top:${F ? 16 : 20}px;margin-top:4px"><span style="font-size:${F ? 22 : 26}px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6B7590">${esc(s.parceria || 'Em parceria com')}</span><img src="${foto(c, s.logo)}" style="height:${F ? 62 : 76}px"></div>` : ''}
          ${furo('right', '18%')}</div></div>
      <div style="position:absolute;left:70px;${F ? 'width:720px' : 'right:70px'};bottom:118px;display:flex;align-items:center;gap:22px;background:#fff;border-radius:999px;padding:16px 34px 16px 16px;box-shadow:0 20px 40px rgba(8,16,40,.4);z-index:4">
        <span style="flex:none;width:76px;height:76px;border-radius:50%;background:${COR.navyFundo};display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="40" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z"/></svg></span>
        <span style="flex:1;font-size:${F ? 28 : 32}px;font-weight:600;line-height:1.2;color:${COR.navy}">${rico(cta.texto || 'Comente', TEMAS.light)}</span>
        <span style="flex:none;background:${R};color:#fff;${TITULO};font-size:${F ? 60 : 70}px;line-height:1;padding:12px 26px 6px;border-radius:16px;transform:rotate(-3deg)">${esc(cta.tag || '#AULA')}</span></div>
      <div style="position:absolute;left:90px;bottom:44px;font-size:28px;font-weight:700;color:#fff;z-index:4">${PERFIL}</div>`;
  },
  // Cartaz (tema dark): "@liberofilho × logo do parceiro" no alto, palavra vazada gigante ao fundo, título em
  // caixa alta, faixa azul com o assunto, recado e CTA com a hashtag num bloco vermelho inclinado. Com "foto"
  // (recorte PNG), a pessoa entra à direita. Campos: pre (pílula vermelha), titulo, ts, faixa, texto, vazado,
  // logo (versão branca), cta {texto, tag}, foto, fotoX, fotoH.
  cartaz(s, t, c) {
    const R = COR.vermelho, F = !!s.foto, cta = s.cta || {}, w = F ? 560 : 900;
    return `<div style="position:absolute;right:-60px;top:0;bottom:0;display:flex;align-items:center;writing-mode:vertical-rl;${TITULO};font-size:420px;line-height:.8;color:transparent;-webkit-text-stroke:4px rgba(143,176,255,.22);z-index:1">${esc(s.vazado || 'Grátis')}</div>
      ${F ? `<img data-foto src="${foto(c, s.foto)}" style="position:absolute;right:${s.fotoX ?? -110}px;bottom:0;height:${s.fotoH || 940}px;z-index:2;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 22%);filter:drop-shadow(0 30px 50px rgba(0,0,0,.55))">` : ''}
      <div style="position:absolute;left:90px;top:80px;display:flex;align-items:center;gap:22px;z-index:4"><span style="font-size:30px;font-weight:800;color:#fff">${PERFIL}</span><span style="font-size:40px;font-weight:300;color:${COR.azulClaro}">×</span>${s.logo ? `<img src="${foto(c, s.logo)}" style="height:64px">` : ''}</div>
      <div data-area style="position:absolute;left:90px;top:210px;width:${w}px;display:flex;flex-direction:column;align-items:flex-start;gap:26px;z-index:4">
        ${s.pre ? `<div style="background:${R};color:#fff;font-size:30px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:10px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 150}px;line-height:.9;color:#fff">${lista(s.titulo).map(l => rico(l, t).replace(/<span style="background:[^;]+;color:#fff;padding:0 14px;[^"]*">(.+?)<\/span>/g, `<span style="color:${COR.azulClaro}">$1</span>`)).join('<br>')}</h1>
        ${s.faixa ? `<div style="background:${COR.azul};color:#fff;${TITULO};font-size:${F ? 64 : 78}px;line-height:1;padding:14px 26px 8px;box-shadow:12px 12px 0 ${R}">${esc(s.faixa)}</div>` : ''}
        ${s.texto ? `<p data-corpo style="margin:12px 0 0;font-size:${F ? 32 : 38}px;font-weight:500;line-height:1.35;color:#C9D4EA">${rico(s.texto, t)}</p>` : ''}
      </div>
      <div style="position:absolute;left:90px;bottom:${s.ctaY || 90}px;display:flex;flex-direction:column;align-items:flex-start;gap:10px;z-index:4">
        <span style="font-size:${F ? 30 : 34}px;font-weight:600;color:#fff;max-width:${F ? 520 : 800}px;line-height:1.25">${rico(cta.texto || 'Comente', t)}</span>
        <span style="background:${R};color:#fff;${TITULO};font-size:${F ? 120 : 140}px;line-height:1;padding:14px 36px 4px;transform:rotate(-4deg);transform-origin:left;box-shadow:0 20px 40px rgba(0,0,0,.4)">${esc(cta.tag || '#AULA')}</span></div>`;
  },
  // Bilhete (tema light): papel quadriculado, um bilhete branco preso com fitas, carimbo redondo, logo do
  // parceiro e, embaixo, um comentário do Insta com a hashtag e a seta "comenta assim".
  // Campos: alerta, titulo, ts, texto, carimbo ([2 linhas]), logo, parceria, cta {texto, tag, usuario}.
  bilhete(s, t, c) {
    const R = COR.vermelho, cta = s.cta || {};
    const fita = (x, rot) => `<span style="position:absolute;top:-28px;${x};width:170px;height:56px;background:rgba(143,176,255,.55);transform:rotate(${rot}deg);box-shadow:0 2px 6px rgba(0,0,0,.08)"></span>`;
    const c1 = lista(s.carimbo || ['Aulas', 'Grátis']);
    return `<div style="position:absolute;inset:0;background-image:linear-gradient(rgba(11,79,216,.08) 2px,transparent 2px),linear-gradient(90deg,rgba(11,79,216,.08) 2px,transparent 2px);background-size:54px 54px;z-index:0"></div>
      <div data-area style="position:absolute;left:80px;right:80px;top:110px;background:#fff;padding:60px 56px 44px;transform:rotate(-1.5deg);box-shadow:0 30px 60px rgba(20,33,58,.18);display:flex;flex-direction:column;gap:26px;z-index:3">
        ${fita('left:60px', -6)}${fita('right:60px', 5)}
        <div style="${TITULO};font-size:56px;line-height:1;color:${R}">${esc(s.alerta || 'Atenção!')}</div>
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 120}px;line-height:1.02;color:${COR.azul}">${lista(s.titulo).map(l => rico(l, t)).join('<br>')}</h1>
        <span style="display:block;width:120px;height:10px;background:${R}"></span>
        <p data-corpo style="margin:0;font-size:38px;font-weight:500;line-height:1.35;color:${COR.navy}">${rico(s.texto, TEMAS.light)}</p>
        ${s.logo ? `<div style="display:flex;align-items:center;gap:20px;margin-top:6px"><span style="font-size:24px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#6B7590">${esc(s.parceria || 'Em parceria com')}</span><img src="${foto(c, s.logo)}" style="height:80px"></div>` : ''}
      </div>
      <div style="position:absolute;right:70px;top:${s.carimboY || 150}px;width:250px;height:250px;border-radius:50%;border:8px solid ${R};outline:3px solid ${R};outline-offset:-22px;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(14deg);color:${R};${TITULO};font-size:64px;line-height:.9;text-align:center;background:rgba(255,255,255,.6);z-index:4">${c1.map(esc).join('<br>')}</div>
      <div style="position:absolute;left:80px;right:80px;bottom:${s.ctaY || 110}px;display:flex;align-items:center;gap:22px;background:#fff;border-radius:24px;padding:22px 30px;box-shadow:0 18px 40px rgba(20,33,58,.16);z-index:4">
        <span style="flex:none;width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,${COR.azul},${R})"></span>
        <div style="flex:1;display:flex;flex-direction:column;gap:2px"><span style="font-size:24px;font-weight:700;color:#6B7590">${esc(cta.usuario || 'você')}</span><span style="${TITULO};font-size:76px;line-height:1;color:${COR.navy}">${esc(cta.tag || '#AULA')}</span></div>
        <svg viewBox="0 0 24 24" width="44" fill="none" stroke="${R}" stroke-width="2"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8 3.4 4.5 7 4.5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.6 0 6 3.5 4.5 7.3C19.5 16.4 12 21 12 21z" fill="${R}"/></svg></div>
      <div style="position:absolute;left:110px;bottom:${(s.ctaY || 110) + 150}px;display:flex;align-items:flex-end;gap:12px;z-index:4"><span style="font-size:32px;font-weight:700;color:${COR.navy}">${rico(cta.texto || 'Comenta assim', TEMAS.light)}</span><svg viewBox="0 0 60 60" width="56" fill="none" stroke="${R}" stroke-width="5" stroke-linecap="round"><path d="M10 8c22 4 30 18 26 40"/><path d="M26 40l10 10 10-12"/></svg></div>
      <div style="position:absolute;left:80px;bottom:44px;font-size:28px;font-weight:700;color:${COR.navy};z-index:4">${PERFIL}</div>`;
  },
  // Frase (motivacional, tela única): fundo de amanhecer (navy no alto, azul embaixo, com um sol de anéis
  // nascendo no pé), aspas vazadas, kicker e a frase. Uma palavra entre {{chaves}} sai "se preenchendo"
  // (contorno à esquerda, cheia à direita) e [[caixa]] sai em vermelho. Campos: kicker, titulo, ts, assinatura.
  frase(s, t) {
    const R = COR.vermelho;
    const linha = l => rico(l, { ...t, caixa: R }).replace(/\{\{(.+?)\}\}/g, `<span style="background:linear-gradient(90deg,transparent 0%,transparent 18%,#fff 82%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:3px #fff">$1</span>`);
    const anel = (d, w, op) => `<div style="position:absolute;left:${540 - d / 2}px;top:${1350 - d * .32}px;width:${d}px;height:${d}px;border-radius:50%;border:${w}px solid rgba(255,255,255,${op});box-sizing:border-box"></div>`;
    return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${COR.navyFundo} 0%,#14306f 38%,${COR.azul} 78%,#2F6BFF 100%);z-index:0"></div>
      <div style="position:absolute;left:140px;right:140px;top:1050px;height:800px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,170,150,.55),rgba(255,45,85,.25) 55%,transparent);z-index:1"></div>
      <div style="position:absolute;inset:0;overflow:hidden;z-index:1">${anel(1500, 2, .12)}${anel(1180, 2, .18)}${anel(860, 3, .26)}
        <div style="position:absolute;left:340px;top:1180px;width:400px;height:400px;border-radius:50%;background:${R};box-shadow:0 0 120px 30px rgba(255,45,85,.45)"></div></div>
      <div style="position:absolute;left:80px;top:40px;${TITULO};font-size:420px;line-height:1;color:transparent;-webkit-text-stroke:5px rgba(143,176,255,.35);z-index:2">“</div>
      <div data-area style="position:absolute;left:100px;right:80px;top:${s.tituloY || 230}px;bottom:360px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:4">
        ${s.kicker ? `<div style="display:flex;align-items:center;gap:18px"><span style="width:60px;height:6px;background:${R}"></span><span style="font-size:30px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${COR.azulClaro}">${esc(s.kicker)}</span></div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 190}px;line-height:${lista(s.titulo).some(l => l.includes('[[')) ? 1.02 : .9};color:#fff">${lista(s.titulo).map(linha).join('<br>')}</h1>
      </div>
      <div style="position:absolute;left:0;right:0;bottom:70px;text-align:center;font-size:30px;font-weight:700;letter-spacing:.06em;color:#fff;z-index:4">${esc(s.assinatura || '— ' + PERFIL)}</div>`;
  },
  // Suave (frase emocional, tela única): a identidade do insta pessoal em versão mais leve, com Big Shoulders,
  // granulado, off-white, azuis claros e navy, e o vermelho só num detalhe. Variantes: off (off-white,
  // anel vermelho fino no canto), claro (azul bem claro com a última palavra vazada gigante ao fundo),
  // paisagem (foto de viagem em duotone azul, frase pequena no alto), azul (degradê azul do perfil → azul
  // claro, frase branca centralizada) e vertical (off-white com a palavra vertical clarinha na borda, a frase à direita e o anel vermelho no pé).
  // Campos: titulo (linhas; [[palavra]] = destaque da variante), kicker, ts, foto, fotoPos, vazado.
  // Teclas (tela única): frase dividida em 9 teclas de teclado mecânico, numa grade 3×3 sobre papel granulado
  // (referência enviada pelo autor). Cores das teclas: azul, off, navy, vidro (transparente) e vermelho.
  // Campos: fundo (off | navy | azul), teclas (9 × {t, cor}), tt (px máximo da palavra).
  teclas(s, t, c) {
    const F = { off: { bg: '#E9EAEE', grao: .55, pe: COR.navy }, navy: { bg: `radial-gradient(90% 70% at 50% 40%,#1d2c4f 0%,${COR.navyFundo} 75%)`, grao: .35, pe: '#fff' }, azul: { bg: `linear-gradient(170deg,${COR.azul} 0%,${COR.azulFundo} 100%)`, grao: .35, pe: '#fff' } }[s.fundo || 'off'];
    const K = {
      azul: { base: `linear-gradient(180deg,#0A45BE 0%,#06338C 100%)`, topo: `linear-gradient(160deg,#2B6BEB 0%,${COR.azul} 60%,#0A44BC 100%)`, txt: '#fff' },
      off: { base: `linear-gradient(180deg,#DADDE3 0%,#BFC4CE 100%)`, topo: `linear-gradient(160deg,#FFFFFF 0%,#F2F3F6 55%,#E3E6EC 100%)`, txt: COR.navy },
      navy: { base: `linear-gradient(180deg,#141E30 0%,#0B111C 100%)`, topo: `linear-gradient(160deg,#2A3A5C 0%,${COR.navy} 60%,#101A2C 100%)`, txt: '#fff' },
      vermelho: { base: `linear-gradient(180deg,#D81E43 0%,#A8102E 100%)`, topo: `linear-gradient(160deg,#FF5577 0%,${COR.vermelho} 60%,#E01F45 100%)`, txt: '#fff' },
      vidro: { base: 'linear-gradient(180deg,rgba(255,255,255,.38) 0%,rgba(220,228,245,.22) 100%)', topo: 'linear-gradient(160deg,rgba(255,255,255,.55) 0%,rgba(255,255,255,.12) 60%,rgba(255,255,255,.28) 100%)', txt: COR.azul, vidro: true },
    };
    const L = 272, G = 14;
    const tecla = (k) => {
      const c2 = K[k.cor] || K.off, w = String(k.t || ''), maior = Math.max(...w.split(' ').map(x => x.length), 1);
      const fs = Math.min(s.tt || 86, Math.floor(206 / (maior * .42)));
      const txt = c2.vidro && s.fundo !== 'off' ? '#fff' : c2.txt;
      return `<div style="position:relative;width:${L}px;height:${L}px;border-radius:38px;background:${c2.base};box-shadow:${c2.vidro ? 'inset 0 0 0 3px rgba(255,255,255,.75),inset 0 -10px 18px rgba(255,255,255,.35),0 18px 26px rgba(10,20,40,.22)' : 'inset 0 -6px 0 rgba(0,0,0,.18),0 22px 30px rgba(10,20,40,.28),0 4px 6px rgba(10,20,40,.18)'};${c2.vidro ? 'backdrop-filter:blur(2px);' : ''}">
        <div style="position:absolute;left:30px;right:30px;top:20px;bottom:40px;border-radius:30px;background:${c2.topo};box-shadow:${c2.vidro ? 'inset 0 0 0 2px rgba(255,255,255,.8)' : 'inset 0 2px 0 rgba(255,255,255,.35),0 4px 8px rgba(0,0,0,.12)'};display:flex;align-items:center;justify-content:center;text-align:center">
          <span style="position:relative;${TITULO};font-size:${fs}px;line-height:.92;color:${txt};padding:0 6px">${esc(w).replace(' ', '<br>')}</span></div></div>`;
    };
    const lado = 3 * L + 2 * G;
    return `<div style="position:absolute;inset:0;background:${F.bg};z-index:0"></div>
      <div style="position:absolute;inset:0;background-image:url(../assets/grao.png);background-size:400px;opacity:${F.grao};mix-blend-mode:overlay;z-index:1"></div>
      <div style="position:absolute;left:${(1080 - lado) / 2}px;top:${(1350 - lado) / 2 - 30}px;display:grid;grid-template-columns:repeat(3,${L}px);gap:${G}px;z-index:3">${lista(s.teclas).map(tecla).join('')}</div>
      <div style="position:absolute;left:0;right:0;bottom:118px;text-align:center;font-size:26px;font-weight:700;letter-spacing:.06em;color:${F.pe};opacity:.8;z-index:4">${PERFIL}</div>`;
  },
  // Ruído (tela única): frases negativas repetidas ao fundo, apagadas, e no meio uma frase de esperança
  // destacada noutra cor. Campos: ruido (lista de frases que se repetem), titulo (linhas da frase do meio),
  // ref (referência, ex.: "Jesus · Marcos 5:36"), ts, tr (px das frases do fundo).
  ruido(s, t, c) {
    const R = lista(s.ruido), tr = s.tr || 74, linhas = Math.ceil(1350 / (tr * 1.04)) + 1;
    const fundo = Array.from({ length: linhas }, (_, i) => {
      const txt = Array.from({ length: 4 }, (_, k) => esc(R[(i + k) % R.length])).join(' · ');
      return `<div style="white-space:nowrap;margin-left:${-(i * 137) % 400}px">${txt} · ${txt}</div>`;
    }).join('');
    const L = lista(s.titulo);
    return `<div style="position:absolute;inset:0;background:radial-gradient(90% 70% at 50% 50%,#1d2c4f 0%,${COR.navyFundo} 75%);z-index:0"></div>
      <div style="position:absolute;inset:-20px;${TITULO};font-size:${tr}px;line-height:1.04;color:rgba(228,232,240,.13);overflow:hidden;z-index:1">${fundo}</div>
      <div style="position:absolute;inset:0;background:radial-gradient(48% 30% at 50% 50%,rgba(18,26,39,.92) 0%,rgba(18,26,39,.6) 60%,rgba(18,26,39,0) 100%);z-index:2"></div>
      <div data-area style="position:absolute;left:110px;right:110px;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;text-align:center;z-index:3">
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 120}px;line-height:1;color:#fff">${L.map(l => esc(l).replace(/\[\[(.+?)\]\]/g, `<span style="color:${COR.azulClaro}">$1</span>`)).join('<br>')}</h1>
        ${s.ref ? `<div style="background:${COR.azul};color:#fff;font-size:32px;font-weight:800;letter-spacing:.08em;padding:14px 28px;border-radius:6px">${esc(s.ref)}</div>` : ''}
      </div>
      <div style="position:absolute;left:0;right:0;bottom:64px;text-align:center;font-size:26px;font-weight:700;letter-spacing:.06em;color:#fff;opacity:.85;z-index:4">${PERFIL}</div>
      <div style="position:absolute;inset:0;background-image:url(../assets/grao.png);background-size:400px;opacity:.3;mix-blend-mode:overlay;z-index:5;pointer-events:none"></div>`;
  },
  // Carimbo: uma lei no Diário Oficial, inclinada, com o carimbo vermelho (ex.: "Inconstitucional") e o título no alto.
  // Campos: pre, titulo ([[caixa]] azul), ts, lei, carimbo, chips (etiquetas no pé da folha), texto.
  carimbo(s, t) {
    const linha = w => `<div style="height:14px;width:${w}%;background:#DCE1EA;border-radius:7px;margin:16px 0"></div>`;
    return `<div style="position:absolute;inset:0;background:${COR.off};z-index:0"></div>
      <div style="position:absolute;right:-190px;top:-190px;width:460px;height:460px;border-radius:50%;border:40px solid ${COR.vermelho};z-index:1"></div>
      <div style="position:absolute;left:90px;right:90px;top:100px;z-index:3">
        ${s.pre ? `<div style="${TITULO};font-size:62px;line-height:1;color:${COR.azul}">${rico(s.pre, t)}</div>` : ''}
        <h1 data-titulo style="${TITULO};margin:10px 0 0;font-size:${s.ts || 118}px;line-height:.92;color:${COR.navy}">${lista(s.titulo).map(l => esc(l).replace(/\[\[(.+?)\]\]/g, `<span style="background:${COR.azul};color:#fff;padding:0 .1em">$1</span>`)).join('<br>')}</h1></div>
      <div style="position:absolute;left:170px;top:${s.folhaY || 560}px;width:740px;height:620px;background:#fff;border-radius:14px;box-shadow:0 40px 80px rgba(10,30,80,.22);transform:rotate(-4deg);padding:50px 60px;z-index:2">
        <div style="font-size:22px;font-weight:800;letter-spacing:.2em;color:#8A93A6">DIÁRIO OFICIAL</div>
        <div style="${TITULO};font-size:58px;color:${COR.navy};margin:12px 0 10px">${esc(s.lei || 'Lei nº 0.000')}</div>
        ${[96, 88, 92, 70, 94, 84, 90, 62].map(linha).join('')}
        <div style="position:absolute;left:60px;right:60px;bottom:44px;display:flex;gap:14px">${lista(s.chips).map(x => `<span style="${TITULO};font-size:36px;color:${COR.azul};border:4px solid ${COR.azul};border-radius:10px;padding:4px 16px">${esc(x)}</span>`).join('')}</div></div>
      <div style="position:absolute;left:220px;top:${(s.folhaY || 560) + 210}px;transform:rotate(-14deg);border:12px solid ${COR.vermelho};border-radius:18px;padding:12px 30px;${TITULO};font-size:96px;line-height:1;color:${COR.vermelho};background:rgba(255,255,255,.5);z-index:4">${esc(s.carimbo || 'Inconstitucional')}</div>
      ${pe(TEMAS.light)}
      <div style="position:absolute;inset:0;background-image:url(../assets/grao.png);background-size:400px;opacity:.25;mix-blend-mode:overlay;z-index:5;pointer-events:none"></div>`;
  },
  suave(s, t, c) {
    const v = s.variante || 'off', L = lista(s.titulo), R = COR.vermelho;
    const tit = (cor, dest, px, extra = '') => `<h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || px}px;line-height:.98;color:${cor};${extra}">${L.map(l => esc(l).replace(/\[\[(.+?)\]\]/g, dest)).join('<br>')}</h1>`;
    const kick = (cor) => s.kicker ? `<div style="display:flex;align-items:center;gap:16px;font-size:26px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${cor}"><span style="width:48px;height:5px;background:${R}"></span>${esc(s.kicker)}</div>` : '';
    const pe = (cor) => `<div style="position:absolute;left:0;right:0;bottom:64px;text-align:center;font-size:26px;font-weight:700;letter-spacing:.06em;color:${cor};z-index:4">${PERFIL}</div>`;
    if (v === 'off') return `<div style="position:absolute;inset:0;background:${COR.off};z-index:0"></div>
      <div style="position:absolute;right:-170px;top:-170px;width:420px;height:420px;border-radius:50%;border:26px solid ${R};opacity:.85;z-index:1"></div>
      <div data-area style="position:absolute;left:110px;right:110px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:34px;z-index:3">
        ${kick(COR.azul)}${tit(COR.navy, `<span style="color:${COR.azul}">$1</span>`, 150)}</div>${pe(COR.navy)}`;
    if (v === 'claro') return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#E9EFFC 0%,#D3E0FA 100%);z-index:0"></div>
      <div style="position:absolute;left:-30px;right:-30px;bottom:-60px;text-align:center;${TITULO};font-size:${s.tv || 560}px;line-height:.8;color:transparent;-webkit-text-stroke:4px rgba(11,79,216,.18);z-index:1">${esc(s.vazado || 'MUDA')}</div>
      <div data-area style="position:absolute;left:110px;right:110px;top:180px;bottom:520px;display:flex;flex-direction:column;justify-content:flex-start;gap:30px;z-index:3">
        ${kick(COR.azul)}${tit(COR.navy, `<span style="color:${COR.azul}">$1</span>`, 140)}</div>
      <div style="position:absolute;left:110px;top:110px;font-size:26px;font-weight:700;letter-spacing:.06em;color:${COR.navy};z-index:4">${PERFIL}</div>`;
    if (v === 'paisagem') return `<img data-foto src="${foto(c, s.foto)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.fotoPos || 'center')};filter:grayscale(1) contrast(.9) brightness(1.08);z-index:0">
      <div style="position:absolute;inset:0;background:${COR.azul};mix-blend-mode:screen;opacity:.55;z-index:1"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,26,39,.45) 0%,rgba(18,26,39,0) 40%,rgba(18,26,39,0) 70%,rgba(18,26,39,.4) 100%);z-index:1"></div>
      <div data-area style="position:absolute;left:110px;right:110px;top:150px;display:flex;flex-direction:column;align-items:center;gap:26px;text-align:center;z-index:3">
        ${tit('#fff', `<span style="color:${COR.off};border-bottom:8px solid ${R}">$1</span>`, 110)}</div>${pe('#fff')}`;
    if (v === 'azul') return `<div style="position:absolute;inset:0;background:linear-gradient(170deg,${COR.azul} 0%,#4F7FE8 55%,${COR.azulClaro} 100%);z-index:0"></div>
      <div style="position:absolute;inset:0;background-image:url(../assets/grao.png);background-size:400px;opacity:${s.grao ?? .5};mix-blend-mode:overlay;z-index:1"></div>
      <div style="position:absolute;left:-200px;top:-260px;width:900px;height:900px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.22),transparent);z-index:1"></div>
      <div data-area style="position:absolute;left:110px;right:110px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:30px;text-align:center;z-index:3">
        ${s.kicker ? `<div style="font-size:26px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#DCE6FF">${esc(s.kicker)}</div>` : ''}
        ${tit('#fff', `<span style="color:${COR.navy}">$1</span>`, 150)}
        <span style="width:70px;height:6px;background:${R}"></span></div>${pe('#fff')}`;
    // vertical: palavra vertical clarinha colada na borda esquerda (como nos slides de texto do perfil),
    // frase à direita e o anel vermelho saindo pelo pé.
    const pv = esc((s.vertical || 'REALIDADE').toUpperCase());
    return `<div style="position:absolute;inset:0;background:${COR.off};z-index:0"></div>
      <div style="position:absolute;left:-18px;top:0;bottom:0;display:flex;justify-content:center;${TITULO};font-size:${s.tv || 300}px;line-height:.86;color:rgba(11,79,216,.12);writing-mode:vertical-rl;transform:rotate(180deg);text-align:center;z-index:1">${pv}</div>
      <div style="position:absolute;right:-150px;bottom:-200px;width:440px;height:440px;border-radius:50%;border:64px solid ${R};box-sizing:border-box;z-index:1"></div>
      <div data-area style="position:absolute;left:330px;right:90px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:3">
        ${kick(COR.azul)}${tit(COR.navy, `<span style="background:${COR.azul};color:#fff;padding:0 14px">$1</span>`, 140)}</div>
      <div style="position:absolute;left:330px;bottom:64px;font-size:26px;font-weight:700;letter-spacing:.06em;color:${COR.navy};z-index:4">${PERFIL}</div>`;
  },
  // Bolão: cartela 3×3 de coisas que o aluno fez, cada quadrado com a pontuação num selo, e a pergunta final.
  // Campos: pre (etiqueta), titulo, itens ([{texto, pontos}], 9), texto (pergunta do pé), ts.
  bolao(s, t) {
    const R = COR.vermelho, it = lista(s.itens);
    const cel = (o, i) => `<div style="position:relative;background:${i % 2 ? '#fff' : COR.off};border-radius:22px;padding:24px 20px 20px;display:flex;align-items:center;justify-content:center;text-align:center;box-shadow:0 12px 26px rgba(8,16,40,.28)">
        <span style="position:absolute;top:-16px;right:-10px;background:${R};color:#fff;${TITULO};font-size:34px;line-height:1;padding:8px 14px 4px;border-radius:12px;transform:rotate(6deg);box-shadow:0 6px 14px rgba(0,0,0,.25)">+${esc(o.pontos)}</span>
        <span style="font-size:${s.tc || 29}px;font-weight:700;line-height:1.2;color:${COR.navy}">${rico(o.texto, TEMAS.light)}</span></div>`;
    return `<div style="position:absolute;left:70px;right:70px;top:80px;display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;z-index:4">
        ${s.pre ? `<div style="background:#fff;color:${COR.azul};font-size:26px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(s.pre)}</div>` : ''}
        <h1 data-titulo style="margin:0;${TITULO};font-size:${s.ts || 130}px;line-height:.98;color:#fff">${lista(s.titulo).map(l => rico(l, { ...t, caixa: COR.navyFundo })).join('<br>')}</h1></div>
      <div data-area style="position:absolute;left:60px;right:60px;top:${s.gradeY || 370}px;height:${s.gradeH || 760}px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:26px 22px;z-index:4">${it.map(cel).join('')}</div>
      ${s.texto ? `<div style="position:absolute;left:60px;right:60px;bottom:70px;display:flex;justify-content:center;z-index:5"><div style="background:${COR.navyFundo};color:#fff;${TITULO};font-size:64px;line-height:1;padding:18px 36px 10px;border-radius:18px;transform:rotate(-1.5deg)">${rico(s.texto, { ...t, caixa: R })}</div></div>` : ''}`;
  },
  // Semana: dois calendários de 7 dias (antes x agora) com os dias de trabalho e as folgas, e um carimbo.
  // Campos: kicker, titulo, linhas ([{rotulo, folgas: [índices 0–6], riscar}]), carimbo (texto do carimbo vermelho), texto.
  semana(s, t) {
    const D = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], R = COR.vermelho;
    const linha = (l, k) => `<div style="position:relative;display:flex;align-items:center;gap:18px">
        <div style="width:140px;flex:none;${TITULO};font-size:52px;line-height:1;color:#fff;${l.riscar ? 'opacity:.5' : ''}">${esc(l.rotulo)}</div>
        <div style="display:flex;gap:10px;${l.riscar ? 'opacity:.5' : ''}">${D.map((d, i) => { const f = lista(l.folgas).includes(i);
          return `<div style="width:88px;height:116px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;${f ? `background:#fff;color:${COR.azul}` : `background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.35);color:#fff`}"><span style="${TITULO};font-size:52px;line-height:1">${d}</span><span style="font-size:15px;font-weight:800;letter-spacing:.05em">${f ? 'FOLGA' : 'TRAB.'}</span></div>`; }).join('')}</div>
        ${l.riscar ? `<div style="position:absolute;left:-20px;right:-20px;top:50%;height:12px;margin-top:-6px;background:${R};transform:rotate(-4deg);border-radius:6px"></div>` : ''}
      </div>`;
    return `<div data-area style="position:absolute;left:90px;right:90px;top:140px;bottom:190px;display:flex;flex-direction:column;justify-content:center;gap:40px;z-index:3">
        ${kicker(s.kicker, t)}${titulo(s, t, 190, 900)}
        <div style="display:flex;flex-direction:column;gap:26px;margin-top:10px">${lista(s.linhas).map(linha).join('')}</div>
        ${s.texto ? corpo(s, t, 40) : ''}
      </div>
      ${s.carimbo ? `<div data-objeto style="position:absolute;right:80px;top:150px;transform:rotate(10deg);border:9px solid ${R};outline:3px solid ${R};outline-offset:7px;padding:8px 22px 2px;color:${R};background:rgba(255,255,255,.04);text-align:center;z-index:4"><div style="${TITULO};font-size:84px;line-height:.9">${lista(s.carimbo).map(esc).join('<br>')}</div></div>` : ''}${pe(t, true)}`;
  },
  // Agenda do dia: "HOJE" gigante e uma linha por aula, com o horário num bloco e a etiqueta (onde/para quem).
  agenda(s, t) {
    const R = COR.vermelho;
    const item = a => `<div style="display:flex;align-items:stretch;gap:0;background:rgba(255,255,255,.07);border:3px solid rgba(255,255,255,.28)">
        <div style="flex:none;width:250px;background:#fff;color:${COR.azul};display:flex;align-items:center;justify-content:center;${TITULO};font-size:96px;line-height:1">${esc(a.hora)}</div>
        <div style="flex:1;padding:22px 28px;display:flex;flex-direction:column;gap:10px;justify-content:center">
          <div data-corpo style="${TITULO};font-size:${s.ti || 58}px;line-height:.98;color:#fff;text-transform:uppercase">${rico(a.titulo, t)}</div>
          ${a.etiqueta ? `<span style="align-self:flex-start;background:${a.cor === 'navy' ? COR.navyFundo : R};color:#fff;font-size:24px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;padding:6px 14px">${esc(a.etiqueta)}</span>` : ''}
        </div></div>`;
    return `<div data-area style="position:absolute;left:90px;right:90px;top:120px;bottom:190px;display:flex;flex-direction:column;justify-content:center;gap:34px;z-index:3">
        ${kicker(s.kicker, t)}${titulo(s, t, s.ts || 300, 900)}
        <div style="display:flex;flex-direction:column;gap:26px">${lista(s.aulas).map(item).join('')}</div>
        ${s.texto ? corpo(s, t, 38) : ''}
      </div>${pe(t, true)}`;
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

const TIPOS = {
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
  // Mapa: linha do tempo em forma de linha de metrô que atravessa 2 slides seguidos (parte 1 e 2).
  // As estações vêm de c.mapa.etapas ([{data, quem, texto, lado: "pro"|"contra"|"neutro"}]); cada parte
  // mostra metade, com o cartão alternando acima e abaixo da linha. A última ganha o pino "Você está aqui".
  mapa(s, t, c) {
    const m = c.mapa || {}, et = lista(m.etapas), metade = Math.ceil(et.length / 2);
    const parte = s.parte === 2 ? 2 : 1, off = (parte - 1) * 1080, Y = s.linhaY || 790;
    const porSlide = [et.slice(0, metade), et.slice(metade)];
    const corLado = l => (l === 'contra' ? COR.vermelho : l === 'neutro' ? '#8A94A8' : COR.azul);
    const W = s.cw || 300, xs = k => Array.from({ length: k }, (_, i) => 150 + (k > 1 ? i * (780 / (k - 1)) : 0));
    let est = '', num = 0;
    porSlide.forEach((grupo, g) => xs(grupo.length).forEach((x0, i) => {
      const e = grupo[i], x = g * 1080 + x0, cima = (num % 2) === 0, cor = corLado(e.lado), n = ++num;
      const left = Math.min(Math.max(x - W / 2, g * 1080 + 50), g * 1080 + 1080 - 50 - W);
      const ultimo = n === et.length && m.aqui !== false;
      est += `<div style="position:absolute;left:${x - 3}px;top:${cima ? Y - 92 : Y}px;width:6px;height:92px;background:${cor}"></div>
        <div style="position:absolute;left:${x - 42}px;top:${Y - 42}px;width:84px;height:84px;border-radius:50%;background:${cor};border:8px solid ${ultimo ? '#FFD23F' : '#fff'};display:flex;align-items:center;justify-content:center;${TITULO};font-size:46px;line-height:1;color:#fff;z-index:3;box-shadow:0 10px 26px rgba(0,0,0,.35)">${n}</div>
        <div data-card style="position:absolute;left:${left}px;${cima ? `bottom:${1350 - (Y - 92)}px` : `top:${Y + 92}px`};width:${W}px;background:#fff;border-top:12px solid ${cor};padding:18px 20px 20px;box-shadow:0 18px 40px rgba(0,0,0,.35);z-index:2">
          ${ultimo ? `<div style="position:absolute;right:-14px;top:-34px;background:#FFD23F;color:${COR.navy};font-size:22px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:6px 14px;transform:rotate(3deg);box-shadow:0 8px 18px rgba(0,0,0,.3)">Você está aqui</div>` : ''}
          <div style="font-size:22px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${cor}">${esc(e.data)}</div>
          <div style="${TITULO};font-size:40px;line-height:1;color:${COR.navy};margin:8px 0 8px">${esc(e.quem)}</div>
          <div data-corpo style="font-size:${s.corpo || 27}px;font-weight:600;line-height:1.25;color:${COR.navy}">${rico(e.texto, TEMAS.light)}</div></div>`;
    }));
    const grade = `<div style="position:absolute;inset:0;background-image:linear-gradient(rgba(143,176,255,.08) 2px,transparent 2px),linear-gradient(90deg,rgba(143,176,255,.08) 2px,transparent 2px);background-size:90px 90px"></div>`;
    const x1 = 150, x2 = 1080 + 930;
    const lin = `<div style="position:absolute;left:${x1}px;width:${x2 - x1}px;top:${Y - 11}px;height:22px;border-radius:11px;background:#fff;opacity:.9"></div>
      <div style="position:absolute;left:${x2}px;right:0;top:${Y - 5}px;height:10px;background:repeating-linear-gradient(90deg,#fff 0 22px,transparent 22px 40px);opacity:.6"></div>`;
    const legenda = parte === 1 && m.legenda !== false ? `<div style="display:flex;gap:34px;font-size:26px;font-weight:700;color:#fff">${[['pro', m.pro || 'A favor'], ['contra', m.contra || 'Contra']].map(([l, r]) => `<span style="display:flex;align-items:center;gap:12px"><span style="width:28px;height:28px;border-radius:50%;background:${corLado(l)};border:4px solid #fff"></span>${esc(r)}</span>`).join('')}</div>` : '';
    return `${grade}<div style="position:absolute;left:${-off}px;top:0;width:2160px;height:1350px">${lin}${est}</div>
      <div data-area style="position:absolute;left:90px;right:90px;top:${s.topo || 100}px;padding-bottom:10px;display:flex;flex-direction:column;gap:20px;z-index:4">${kicker(s.kicker, t)}${titulo(s, t, 110, 900)}${legenda}</div>`;
  },
  // Comparar: duas colunas (lados [{nome, sub}]) e linhas [{rotulo, a, b}], com "VS" no meio.
  comparar(s, t) {
    const [A, B] = lista(s.lados), cB = t.escuro ? COR.azulClaro : COR.navy;
    const cab = (x, bg, fg) => `<div style="background:${bg};color:${fg};padding:20px 18px;text-align:center"><div style="${TITULO};font-size:66px;line-height:.95">${esc(x.nome)}</div><div style="font-size:24px;font-weight:700;margin-top:4px;opacity:.85">${esc(x.sub || '')}</div></div>`;
    const cel = (v, k) => `<div data-corpo style="background:${t.escuro ? 'rgba(255,255,255,.06)' : '#fff'};padding:16px 18px;font-size:${s.corpo || 33}px;font-weight:500;line-height:1.25;color:${t.txt}">${rico(v, t)}</div>`;
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 110, 860)}
      <div style="display:grid;grid-template-columns:1fr 120px 1fr;gap:6px 0;align-items:stretch">
        ${cab(A, COR.azul, '#fff')}<div style="display:flex;align-items:center;justify-content:center"><span style="width:84px;height:84px;border-radius:50%;background:${COR.vermelho};color:#fff;${TITULO};font-size:40px;display:flex;align-items:center;justify-content:center">VS</span></div>${cab(B, t.escuro ? '#fff' : COR.navy, t.escuro ? COR.navy : '#fff')}
        ${lista(s.linhas).map(l => `${cel(l.a)}<div style="display:flex;align-items:center;justify-content:center;text-align:center;font-size:17px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:${t.kicker};padding:0 6px">${esc(l.rotulo)}</div>${cel(l.b)}`).join('')}
      </div>`, 90, 90);
  },
  // Ações: 2×2 blocos com a sigla gigante ({sigla, quando, ref, cor: azul|navy|vermelho}).
  acoes(s, t) {
    const cor = c => ({ vermelho: COR.vermelho, navy: COR.navy }[c] || COR.azul);
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 110, 860)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">${lista(s.itens).map(a => `<div style="background:${t.escuro ? 'rgba(255,255,255,.06)' : '#fff'};border-top:12px solid ${cor(a.cor)};padding:20px 24px 22px;box-shadow:0 16px 30px rgba(10,30,80,.12);display:flex;flex-direction:column;gap:10px">
        <span style="${TITULO};font-size:120px;line-height:.85;color:${cor(a.cor)}">${esc(a.sigla)}</span>
        <span data-corpo style="font-size:${s.corpo || 33}px;font-weight:600;line-height:1.28;color:${t.txt}">${rico(a.quando, t)}</span>
        <span style="font-size:21px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:${t.escuro ? '#9FB0D0' : '#8A93A6'}">${esc(a.ref)}</span></div>`).join('')}</div>`, 90, 90);
  },
  // Grupos com número gigante e ícone ({numero, rotulo, icone: pessoa|mesa|entidade, itens, especial[]}).
  grupos(s, t) {
    const ic = {
      pessoa: `<svg viewBox="0 0 40 40" width="70" height="70"><circle cx="20" cy="13" r="7" fill="#fff"/><path d="M6 36c1-9 7-13 14-13s13 4 14 13z" fill="#fff"/></svg>`,
      mesa: `<svg viewBox="0 0 40 40" width="70" height="70"><rect x="4" y="12" width="32" height="6" rx="2" fill="#fff"/><rect x="8" y="18" width="4" height="16" fill="#fff"/><rect x="28" y="18" width="4" height="16" fill="#fff"/><rect x="15" y="5" width="10" height="5" rx="1" fill="#fff"/></svg>`,
      entidade: `<svg viewBox="0 0 40 40" width="70" height="70"><path d="M20 4l16 8H4z" fill="#fff"/><rect x="7" y="14" width="4" height="16" fill="#fff"/><rect x="15" y="14" width="4" height="16" fill="#fff"/><rect x="23" y="14" width="4" height="16" fill="#fff"/><rect x="31" y="14" width="4" height="16" fill="#fff"/><rect x="4" y="31" width="32" height="5" fill="#fff"/></svg>`,
    };
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 110, 860)}
      <div style="display:flex;flex-direction:column;gap:16px">${lista(s.itens).map(g => `<div style="display:grid;grid-template-columns:260px 1fr;background:${t.escuro ? 'rgba(255,255,255,.06)' : '#fff'};box-shadow:0 12px 26px rgba(10,30,80,.10)">
        <div style="background:${COR.navy};display:flex;align-items:center;gap:12px;padding:16px 18px">${ic[g.icone] || ''}<div><div style="${TITULO};font-size:80px;line-height:.8;color:${COR.vermelho}">${esc(g.numero)}</div><div style="${TITULO};font-size:34px;line-height:1;color:#fff">${esc(g.rotulo)}</div></div></div>
        <div style="padding:14px 22px;display:flex;flex-direction:column;justify-content:center;gap:6px">${lista(g.itens).map(x => `<div data-corpo style="display:flex;gap:12px;align-items:baseline;font-size:${s.corpo || 32}px;font-weight:600;line-height:1.22;color:${t.txt}"><span style="flex:none;width:16px;height:16px;border-radius:50%;background:${lista(g.especial).includes(x) ? COR.vermelho : COR.azul}"></span>${rico(x, t)}</div>`).join('')}</div></div>`).join('')}</div>
      ${s.legenda ? `<div style="display:flex;flex-wrap:wrap;gap:10px 30px;font-size:26px;font-weight:700;color:${t.txt}"><span><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${COR.azul};margin-right:8px"></span>${esc(s.legenda[0])}</span><span><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${COR.vermelho};margin-right:8px"></span>${esc(s.legenda[1])}</span></div>` : ''}`, 90, 90);
  },
  // Fluxo: perguntas em sequência; SIM → resposta à direita, NÃO desce ({pergunta, resposta, cor}).
  fluxo(s, t) {
    const its = lista(s.itens), borda = t.escuro ? '#fff' : COR.navy;
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 105, 860)}
      <div style="display:flex;flex-direction:column">${its.map((f, i) => `<div style="display:grid;grid-template-columns:1fr 90px 250px;align-items:center">
        <div data-corpo style="border:4px solid ${borda};border-radius:18px;padding:16px 20px;font-size:${s.corpo || 32}px;font-weight:600;line-height:1.25;color:${t.txt};background:${t.escuro ? 'rgba(255,255,255,.05)' : '#fff'}">${rico(f.pergunta, t)}</div>
        <div style="text-align:center;font-size:18px;font-weight:800;letter-spacing:.08em;color:${t.kicker}">SIM<div style="${TITULO};font-size:40px;line-height:.7;color:${COR.vermelho}">→</div></div>
        <div style="background:${f.cor === 'vermelho' ? COR.vermelho : COR.azul};border-radius:18px;padding:14px 16px;text-align:center;${TITULO};font-size:${f.resposta.length > 12 ? 34 : 50}px;line-height:1;color:#fff">${esc(f.resposta)}</div></div>
        ${i < its.length - 1 ? `<div style="padding:4px 0 4px 34px;display:flex;align-items:center;gap:12px;font-size:16px;font-weight:800;letter-spacing:.08em;color:${t.escuro ? '#9FB0D0' : '#8A93A6'}"><span style="width:5px;height:24px;background:${t.escuro ? '#9FB0D0' : '#AEB7C8'}"></span>NÃO</div>` : ''}`).join('')}</div>`, 80, 80);
  },
  // Erro x acerto: pares [{errado, certo}] com ✕ vermelho e ✓ azul.
  acerto(s, t) {
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 110, 860)}
      <div style="display:flex;flex-direction:column;gap:18px">${lista(s.itens).map(p => `<div style="display:flex;flex-direction:column;gap:6px">
        <div data-corpo style="display:flex;gap:16px;align-items:baseline;font-size:${s.corpo || 32}px;font-weight:500;line-height:1.25;color:${t.txt};opacity:.75"><span style="flex:none;color:${COR.vermelho};font-weight:900">✕</span><span style="text-decoration:line-through;text-decoration-color:${COR.vermelho};text-decoration-thickness:3px">${rico(p.errado, t)}</span></div>
        <div data-corpo style="display:flex;gap:16px;align-items:baseline;font-size:${s.corpo || 32}px;font-weight:700;line-height:1.25;color:${t.txt}"><span style="flex:none;color:${t.escuro ? COR.azulClaro : COR.azul};font-weight:900">✓</span><span>${rico(p.certo, t)}</span></div></div>`).join(`<div style="height:2px;background:${t.linha}"></div>`)}</div>`, 100, 100);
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
  // Gráfico de colunas: itens [{rotulo, valor, texto, destaque}] (valor em %; destaque em vermelho), titulo,
  // kicker, texto (abaixo do gráfico), gh (altura do gráfico).
  grafico(s, t) {
    const R = COR.vermelho, its = lista(s.itens), max = Math.max(...its.map(i => i.valor), 1), gh = s.gh || 520;
    const base = t.escuro ? 'rgba(255,255,255,.3)' : COR.azul;
    const cols = its.map(i => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;height:100%">
        <span style="font-size:${i.destaque ? 40 : 30}px;font-weight:800;color:${i.destaque ? R : t.txt}">${esc(i.texto ?? i.valor + '%')}</span>
        <div style="width:100%;height:${Math.round(i.valor / max * (gh - 110))}px;background:${i.destaque ? R : base}"></div>
        <span style="font-size:24px;font-weight:800;letter-spacing:.04em;color:${i.destaque ? R : t.txt}">${esc(i.rotulo)}</span></div>`).join('');
    return area(`${kicker(s.kicker, t)}${titulo(s, t, 110, 860)}
      ${s.horizontal ? `<div style="display:flex;flex-direction:column;gap:16px;flex:none">${its.map(i => `<div style="display:grid;grid-template-columns:${s.colRotulo || 250}px 1fr;align-items:center;gap:18px">
          <span style="font-size:${i.destaque ? 32 : 28}px;font-weight:800;color:${i.destaque ? R : t.txt};text-align:right">${esc(i.rotulo)}</span>
          <div style="display:flex;align-items:center;gap:14px"><div style="height:42px;width:${Math.round(i.valor / max * 78)}%;background:${i.destaque ? R : base}"></div><span style="font-size:${i.destaque ? 36 : 28}px;font-weight:800;color:${i.destaque ? R : t.txt}">${esc(i.texto ?? i.valor + '%')}</span></div></div>`).join('')}</div>` : `<div style="height:${gh}px;display:flex;gap:18px;align-items:stretch;border-bottom:4px solid ${t.linha};flex:none">${cols}</div>`}
      ${s.texto ? corpo(s, t, s.corpo || 36) : ''}`);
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
      <div style="display:flex;flex-direction:column;gap:18px">${ops}</div>`, 90, 90)
      // carimbo: texto (linhas) de um carimbo vermelho girado no canto de baixo (ex.: "Gabarito em recurso").
      + (s.carimbo ? `<div style="position:absolute;right:70px;bottom:${s.carimboY || 70}px;transform:rotate(-10deg);border:7px solid ${COR.vermelho};border-radius:14px;padding:10px 22px 4px;${TITULO};font-size:${s.tcarimbo || 52}px;line-height:1;color:${COR.vermelho};text-align:center;background:rgba(255,255,255,.75);z-index:6">${lista(s.carimbo).map(esc).join('<br>')}</div>` : '');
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
  // Mudança de gabarito: ficha do item (ex.: "Peça", "Questão 1-B"), título, o cartão "preliminar → definitivo"
  // (de: texto riscado, ou só os trechos entre ~~ ~~; sem "de", só o definitivo) e a explicação. Campos: chip, kicker,
  // titulo, de, para, rotulos ([antes, depois]), texto, corpo.
  mudanca(s, t) {
    const R = COR.vermelho, [ra, rd] = s.rotulos || ['Preliminar', 'Definitivo'];
    const [bgC, fgC] = t === TEMAS.light ? [COR.navy, '#fff'] : ['#fff', COR.navy];
    const de = s.de == null ? '' : (s.de.includes('~~') ? rico(s.de, TEMAS.light).replace(/~~(.+?)~~/g, `<s style="text-decoration-color:${R};text-decoration-thickness:5px">$1</s>`)
      : `<s style="text-decoration-color:${R};text-decoration-thickness:5px">${rico(s.de, TEMAS.light)}</s>`);
    const rot = (txt, cor) => `<span style="flex:none;width:200px;font-size:22px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${cor};padding-top:6px">${esc(txt)}</span>`;
    const cartao = `<div style="background:#fff;border-left:14px solid ${R};box-shadow:0 24px 50px rgba(8,16,40,.28);padding:30px 38px;display:flex;flex-direction:column;gap:18px">
        ${de ? `<div style="display:flex;gap:18px;align-items:flex-start">${rot(ra, '#8A93A6')}<span data-corpo style="font-size:${s.tc || 34}px;font-weight:600;line-height:1.25;color:#8A93A6">${de}</span></div>
        <div style="height:2px;background:#E1E5EE"></div>` : ''}
        <div style="display:flex;gap:18px;align-items:flex-start">${rot(rd, R)}<span data-corpo style="font-size:${s.tc || 34}px;font-weight:800;line-height:1.25;color:${COR.navy}">${rico(s.para, TEMAS.light)}</span></div></div>`;
    return area(`<div style="display:flex;align-items:center;gap:22px;flex-wrap:wrap">
        ${s.chip ? `<span style="background:${bgC};color:${fgC};font-size:30px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:10px 20px">${esc(s.chip)}</span>` : ''}${kicker(s.kicker, t)}</div>
      ${titulo(s, t, 116, 860)}${cartao}${corpo(s, t, s.corpo || 38)}`, 100, 100);
  },
  // "print" (ex.: print do perfil com o botão Assinar) numa moldura; "destaque" = [x, y, largura, altura] em %
  // da imagem para o anel vermelho que aponta o botão.
  cta(s, t, c) {
    const [bg, fg] = t === TEMAS.blue ? [COR.off, COR.azul] : [COR.azul, '#fff'];
    // "qr": QR code (arquivo em assets/) numa polaroide, com o endereço ("link") escrito embaixo.
    if (s.qr) s = { ...s, foto: s.foto || '_qr' };
    const polaroid = s.qr ? `<div data-foto style="position:absolute;right:70px;top:${s.qrY || 400}px;background:#fff;padding:28px 28px 22px;transform:rotate(-3deg);box-shadow:0 30px 60px rgba(10,20,40,.35);z-index:2;display:flex;flex-direction:column;align-items:center;gap:14px"><img src="../assets/${esc(s.qr)}" style="display:block;width:320px;height:320px">${s.link ? `<span style="font-size:22px;font-weight:800;color:${COR.navy};letter-spacing:.01em">${esc(s.link)}</span>` : ''}<span style="font-size:20px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${COR.vermelho}">Aponte a câmera</span></div>` : s.foto ? `<div data-foto style="position:absolute;right:70px;top:380px;background:#fff;padding:28px 28px 70px;transform:rotate(-3deg);box-shadow:0 30px 60px rgba(10,20,40,.35);z-index:2"><img src="${foto(c, s.foto)}" style="display:block;width:300px;height:375px;object-fit:${s.fotoFit || 'cover'};object-position:center ${s.fotoFit === 'contain' ? 'center' : 'top'}${s.fotoFit === 'contain' ? `;background:linear-gradient(170deg,${COR.azul},${COR.azulFundo})` : ''}"></div>` : '';
    // "centro": true centraliza título, texto e botão (CTA sem foto).
    const meio = s.centro && !s.foto;
    return `${polaroid}${area(`${kicker(s.kicker, t)}${titulo(s, t, s.foto ? 96 : 130, s.foto ? 480 : 860)}${barra(t)}${corpo(s, t, s.corpo || 40)}
      ${s.botao ? `<span style="align-self:${meio ? 'center' : 'flex-start'};background:${bg};color:${fg};border-radius:40px 40px 40px 0;padding:22px 40px;font-size:36px;font-weight:800;white-space:nowrap">${esc(s.botao)}</span>` : ''}
      ${s.print ? printCta(foto(c, s.print), s.destaque) : ''}`, 110, s.foto ? 490 : 110, meio ? ';align-items:center;text-align:center' : '')}`;
  },
};

export function renderCarrossel(c) {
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
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Schibsted+Grotesk:wght@500;600;700;800&family=Anton&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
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
