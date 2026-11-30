// Modelo visual do "Carrossel Explicativo": capa com foto (layouts A, C, T e G, campo "capa"), 4 ou 5 slides de
// conteúdo (3 estilos, campo "estilo") e CTA.
// Gera um painel com todos os slides lado a lado (N × 1080 por 1350). Regras em README.md.
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);

import { CG, DEGRADE, FONTES_CG, TIT_CG } from '../cg-comum/identidade.mjs';
// Identidade única do @constitucionalgabaritado (cg-comum/identidade.mjs).
const COR = {
  verde: CG.verde, cartao: CG.escuro2, base: CG.escuro, gelo: CG.branco,
  texto: CG.tinta, claro: CG.claro, medio: CG.verde,
};
const bebas = TIT_CG;
const HANDLE = '@CONSTITUCIONALGABARITADO';
// Ritmo de fundos dos slides de conteúdo: 2 claros, 2 verdes, 1 claro.
const RITMO = ['claro', 'claro', 'verde', 'verde', 'claro'];

// **negrito** → <b>, depois de escapar o texto.
const rico = (s, corNegrito) => esc(s).replace(/\*\*(.+?)\*\*/g, `<b style="font-weight:700;color:${corNegrito}">$1</b>`);

// Tamanho de fonte Bebas para caber na largura útil (888px), dentro de [min, max].
const caber = (linhas, max, min, largura = 888) => {
  const n = Math.max(...linhas.map(l => l.length), 1);
  return Math.max(min, Math.min(max, Math.floor(largura / (n * 0.46))));
};

function handle(cor, posicao) {
  return `<div style="position:absolute;left:0;right:0;${posicao};text-align:center;font-size:24px;font-weight:500;letter-spacing:1px;color:${cor}">${HANDLE}</div>`;
}

// Posição da foto da capa. O recorte (1080×1350, rosto a 24% da altura) cobre a caixa da foto; "foco"
// (0–1) põe a linha do rosto nessa altura da caixa (sem foco: recorte alinhado em cima). Com `fotoAjuste`
// {dx, dy, z}: usa a foto com margem (fotos/fontes/), na mesma escala, movida dx/dy px e ampliada z vezes
// a partir do centro da caixa — a mesma conta do editor de capa da galeria (galeria/modelo.html), que
// recebe a geometria pronta em saida/<id>/capa.json.
const ROSTO = 0.24;
function recorteNaCaixa(W, H, foco) {
  const k = Math.max(W / 1080, H / 1350), w = 1080 * k, h = 1350 * k;
  const top = foco == null ? 0 : Math.min(0, Math.max(H - h, foco * H - ROSTO * h));
  return { k, w, h, left: (W - w) / 2, top };
}
// Foto com margem (fotos/fontes.json: w, h e a posição ox/oy do recorte dentro dela) na escala da caixa.
export function geometriaFonte(f, W, H, foco) {
  const r = recorteNaCaixa(W, H, foco);
  return { fw: f.w * r.k, fh: f.h * r.k, ox: f.ox * r.k - r.left, oy: f.oy * r.k - r.top };
}
// Caixa da foto: o render lê data-caixa/data-foco para o editor; tudo o que não é data-foto vira a "camada".
function caixaFoto(c, x0, y0, W, H, foco = null) {
  const f = c._fonte, a = c.fotoAjuste;
  let img;
  if (f && a) {
    const g = geometriaFonte(f, W, H, foco), z = a.z || 1, cx = x0 + W / 2, cy = y0 + H / 2;
    const left = cx + (x0 - g.ox - cx) * z + (a.dx || 0), top = cy + (y0 - g.oy - cy) * z + (a.dy || 0);
    img = `<img src="${f.src}" style="position:absolute;left:${left - x0}px;top:${top - y0}px;width:${g.fw * z}px;height:${g.fh * z}px;max-width:none">`;
  } else {
    const r = recorteNaCaixa(W, H, foco);
    img = `<img src="${c.foto}" style="position:absolute;left:${r.left}px;top:${r.top}px;width:${r.w}px;height:${r.h}px;max-width:none">`;
  }
  return `<div data-foto data-caixa="${x0},${y0},${W},${H}"${foco == null ? '' : ` data-foco="${foco}"`} style="position:absolute;left:${x0}px;top:${y0}px;width:${W}px;height:${H}px;overflow:hidden">${img}</div>`;
}
const linhasDe = c => lista(c.destaque).map(l => l.toUpperCase());
// Tamanho do destaque limitado pela largura e pela altura disponível.
const tamanho = (linhas, max, min, largura, altura) => Math.max(min, Math.min(caber(linhas, max, min, largura), Math.floor(altura / (linhas.length * 0.9))));

// ——— Capas ——— (campo "capa": A, C, T ou G; todas usam os mesmos campos: etiqueta, apoio, destaque, subtitulo)

// Capas novas (sem marca-texto, sem fita, sem página de jornal; fotos sem filtro colorido).
const kick = (t, cor) => t ? `<div style="font-size:24px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${cor}">${esc(t)}</div>` : '';

// A · Editorial: foto em tela cheia, escurecimento neutro embaixo e o título grande solto, sem caixas.
function capaA(c) {
  const d = linhasDe(c), apoio = lista(c.apoio).join(' ');
  const tam = tamanho(d, 220, 110, 888, 420);
  return `
  ${caixaFoto(c, 0, 0, 1080, 1350)}
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,12,10,0) 40%,rgba(8,12,10,.78) 64%,rgba(8,12,10,.94) 100%)"></div>
  <div data-bloco data-rosto style="position:absolute;left:96px;right:96px;bottom:140px;display:flex;flex-direction:column;gap:18px">
    ${kick(c.etiqueta, COR.claro)}
    ${apoio ? `<div style="font-size:42px;font-weight:600;color:#fff;margin-top:8px">${esc(apoio)}</div>` : ''}
    <div data-destaque style="${bebas};font-size:${tam}px;line-height:1.06;color:#fff">${d.map((l, i) => i === d.length - 1 ? `<span style="color:${COR.claro}">${esc(l)}</span>` : esc(l)).join('<br>')}</div>
    ${c.subtitulo ? `<div style="font-size:32px;font-weight:500;color:${CG.nevoa}">${esc(c.subtitulo)}</div>` : ''}
  </div>
  ${handle('rgba(255,255,255,.8)', 'bottom:60px')}`;
}

// C · Quadro: a foto inteira dentro de um passe-partout branco e o título num bloco escuro reto que avança sobre a borda.
function capaC(c) {
  const d = linhasDe(c), apoio = lista(c.apoio).join(' ');
  const tam = tamanho(d, 150, 80, 800, 300);
  return `
  ${caixaFoto(c, 54, 54, 972, 1000)}
  <div data-bloco style="position:absolute;left:54px;right:150px;bottom:110px;background:${COR.base};padding:40px 48px 44px;display:flex;flex-direction:column;gap:14px;box-shadow:0 30px 60px rgba(0,0,0,.25)">
    ${kick(c.etiqueta, COR.claro)}
    ${apoio ? `<div style="font-size:36px;font-weight:600;color:#fff">${esc(apoio)}</div>` : ''}
    <div data-destaque style="${bebas};font-size:${tam}px;line-height:1.08;color:#fff">${d.map((l, i) => i === d.length - 1 ? `<span style="color:${COR.claro}">${esc(l)}</span>` : esc(l)).join('<br>')}</div>
  </div>
  <div style="position:absolute;right:54px;bottom:44px;font-size:22px;font-weight:600;letter-spacing:1px;color:${COR.base}">${HANDLE}</div>`;
}

// T · Tema: foto do assunto (STF, Congresso, urna…, em ../cg-comum/temas/, campo "fundo") em tela cheia, sem véu
// colorido, e o título no alto, sobre um escurecimento neutro só atrás do texto. "fundoPos" ajusta o enquadramento.
function capaT(c) {
  const d = linhasDe(c), apoio = lista(c.apoio).join(' ');
  const tam = tamanho(d, 210, 100, 888, 400);
  // Título e subtítulo centralizados. "tituloPos": "baixo" leva o bloco para o pé (fotos de pessoas, com o rosto no alto).
  const baixo = c.tituloPos === 'baixo';
  const veu = baixo
    ? 'linear-gradient(180deg,rgba(8,14,10,.35) 0%,rgba(8,14,10,0) 22%,rgba(8,14,10,0) 42%,rgba(8,14,10,.75) 62%,rgba(8,14,10,.92) 100%)'
    : 'linear-gradient(180deg,rgba(8,14,10,.88) 0%,rgba(8,14,10,.7) 30%,rgba(8,14,10,.15) 55%,rgba(8,14,10,0) 72%,rgba(8,14,10,.55) 100%)';
  return `
  <img src="../../cg-comum/${esc(c.fundo || '')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(c.fundoPos || 'center')}">
  <div style="position:absolute;inset:0;background:${veu}"></div>
  <div data-bloco style="position:absolute;left:80px;right:80px;${baixo ? 'bottom:130px' : 'top:110px'};display:flex;flex-direction:column;align-items:center;text-align:center;gap:16px">
    ${c.noticia ? `<div style="background:#fff;color:${COR.base};font-size:22px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:10px 18px;margin-bottom:8px">Notícia · ${esc(c.noticia.data || '')}${c.noticia.veiculo ? ` · ${esc(c.noticia.veiculo)}` : ''}</div>` : ''}
    ${kick(c.etiqueta, COR.claro)}
    ${apoio ? `<div style="font-size:42px;font-weight:600;color:#fff;margin-top:6px">${esc(apoio)}</div>` : ''}
    <div data-destaque style="${bebas};font-size:${tam}px;line-height:1.02;color:#fff">${d.map((l, i) => i === d.length - 1 ? `<span style="color:${COR.claro}">${esc(l)}</span>` : esc(l)).join('<br>')}</div>
    ${c.subtitulo ? `<div style="font-size:32px;font-weight:500;color:#fff;max-width:800px">${esc(c.subtitulo)}</div>` : ''}
  </div>
  ${handle('rgba(255,255,255,.9)', 'bottom:56px')}`;
}

// G · Documento: fundo escuro com grade, título no alto, uma folha (ex.: padrão de resposta) inclinada com
// trechos riscados (~~x~~) e corrigidos à mão ({{x}}), carimbo e o autor recortado (PNG sem fundo) à direita.
// Campos extras: doc {rotulo, linhas[]}, carimbo, recorte (PNG em fotos/), recorteH.
function capaG(c) {
  const d = linhasDe(c), apoio = lista(c.apoio).join(' '), doc = c.doc || {};
  const tam = caber(d, 170, 90, 940);
  const linha = t => esc(t).replace(/~~(.+?)~~/g, `<s style="color:#d64545;text-decoration-thickness:5px">$1</s>`)
    .replace(/\{\{(.+?)\}\}/g, `<span style="font-family:Caveat,cursive;font-weight:700;font-size:1.7em;line-height:.6;color:${COR.medio};margin:0 4px">$1</span>`)
    .replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:700">$1</b>');
  return `
  <div style="position:absolute;inset:0;background:linear-gradient(rgba(221,235,168,.06) 2px,transparent 2px) 0 0/54px 54px,linear-gradient(90deg,rgba(221,235,168,.06) 2px,transparent 2px) 0 0/54px 54px,${DEGRADE}"></div>
  ${c.recorte ? `<img src="../fotos/${esc(c.recorte)}" style="position:absolute;right:-70px;bottom:0;height:${c.recorteH || 800}px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.45));z-index:2">` : ''}
  <div style="position:absolute;left:70px;top:80px;z-index:4">${c.etiqueta ? `<span style="background:${COR.claro};color:${COR.base};font-size:24px;font-weight:700;letter-spacing:3px;text-transform:uppercase;padding:10px 22px">${esc(c.etiqueta)}</span>` : ''}</div>
  <div data-bloco style="position:absolute;left:70px;right:70px;top:150px;z-index:4">
    ${apoio ? `<div style="font-size:38px;font-weight:600;color:${COR.claro}">${esc(apoio)}</div>` : ''}
    <div data-destaque style="${bebas};font-size:${tam}px;line-height:.9;color:#fff">${d.map((l, i) => i === d.length - 1 ? `<span style="color:${COR.claro}">${esc(l)}</span>` : esc(l)).join('<br>')}</div>
  </div>
  <div style="position:absolute;left:60px;top:${c.docY || 600}px;width:${c.docW || 620}px;transform:rotate(-4deg);background:#fbfaf6;border-radius:10px;padding:34px 38px 40px;box-shadow:0 30px 60px rgba(0,0,0,.45);z-index:3">
    <div style="font-size:19px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${COR.medio};border-bottom:2px solid #e2e6e3;padding-bottom:12px;margin-bottom:16px">${esc(doc.rotulo || 'Padrão de resposta')}</div>
    ${lista(doc.linhas).map(t => `<div style="font-size:${doc.tl || 29}px;line-height:1.5;color:${COR.texto};font-weight:500">${linha(t)}</div>`).join('')}
    ${[86, 70, 92].map(w => `<div style="height:12px;border-radius:6px;background:#e6e9e7;width:${w}%;margin-top:18px"></div>`).join('')}
  </div>
  ${c.carimbo ? `<div style="position:absolute;left:${c.carimboX ?? 420}px;top:${c.carimboY ?? 980}px;transform:rotate(-12deg);border:8px solid #d64545;color:#d64545;${bebas};font-size:${c.carimboT || 86}px;line-height:1;padding:12px 26px 4px;border-radius:12px;background:rgba(251,250,246,.9);z-index:5">${esc(c.carimbo)}</div>` : ''}
  <div style="position:absolute;left:70px;bottom:44px;font-size:24px;font-weight:500;letter-spacing:1px;color:rgba(221,235,168,.9);z-index:6">${HANDLE}</div>`;
}

const CAPAS = { G: [capaG, COR.base], A: [capaA, COR.base], C: [capaC, '#FFFFFF'], T: [capaT, COR.base] };

// ——— Miolo "Moderno" (nov/2026) ——— títulos em Inter Tight pesada com a última palavra no verde (ou limonada no
// escuro), texto em Inter, tudo alinhado à esquerda, listas em blocos retos, alternativas com a letra numa caixa
// limonada e a "Dica de ouro" num bloco limonada. Sem tracinhos, sem texto gigante translúcido ao fundo.
const TIT = "font-family:'Inter Tight',sans-serif;font-weight:800;letter-spacing:-.035em";
const TXT = "font-family:Inter,sans-serif";
const FONTES_MIOLO = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@700;800&display=swap';
// Fundos do miolo: claro (branco ou papel) e escuro (mata). O "estilo" muda só a ordem e o tom do claro.
const CLARO = { bg: CG.branco, bloco: CG.papel, tit: CG.escuro, txt: CG.escuro, mut: CG.cinza, ac: CG.verde, escuro: false };
const PAPEL = { ...CLARO, bg: CG.papel, bloco: CG.branco };
const MATA = { bg: CG.escuro, bloco: 'rgba(255,255,255,.07)', tit: '#fff', txt: 'rgba(255,255,255,.92)', mut: 'rgba(255,255,255,.7)', ac: CG.claro, escuro: true };
const TEMA = {
  classico: { claro: CLARO, verde: MATA },
  caderno: { claro: PAPEL, verde: MATA },
  noturno: { claro: MATA, verde: CLARO },
};
// Título: a última palavra na cor de destaque.
const tituloMod = (linhas, T) => {
  const t = linhas.join(' ').trim(), i = t.lastIndexOf(' ');
  return i < 0 ? `<span style="color:${T.ac}">${esc(t)}</span>` : `${esc(t.slice(0, i))} <span style="color:${T.ac}">${esc(t.slice(i + 1))}</span>`;
};
// **negrito**: no claro, marca-texto limonada; no escuro, limonada.
const ricoMod = (s, T) => esc(s).replace(/\*\*(.+?)\*\*/g, T.escuro
  ? `<b style="font-weight:600;color:${CG.claro}">$1</b>`
  : `<b style="font-weight:600;background:${CG.claro};padding:0 4px;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</b>`);
// Item "**Rótulo:** texto" vira rótulo pequeno em caixa alta + texto.
const separa = t => { const m = String(t).match(/^\*\*(.+?):?\*\*:?\s*(.*)$/s); return m && m[2].trim() ? [m[1].replace(/:$/, ''), m[2]] : [null, t]; };

function conteudo(s, k, estilo) {
  const fundo = s.fundo || RITMO[k % RITMO.length];
  const T = TEMA[estilo][fundo];
  const cp = !!s.compacto;
  const dica = s._tipo === 'dica';
  const titulo = lista(s.titulo);
  const tamTit = Math.max(64, Math.min(cp ? 88 : 104, Math.floor(1700 / Math.max(titulo.join(' ').length, 8))));
  const fs = cp ? 32 : 38;
  const par = arr => arr.map(p => `<p style="margin:0;${TXT};font-size:${cp ? 36 : 42}px;line-height:1.45;color:${T.txt};text-wrap:pretty">${ricoMod(p, T)}</p>`).join('');
  const bloco = (conteudo, extra = '') => `<div style="background:${T.bloco};padding:${cp ? '16px 24px' : '26px 30px'};${extra}">${conteudo}</div>`;
  const rot = r => `<div style="${TXT};font-size:${cp ? 19 : 21}px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${T.ac};margin-bottom:8px">${esc(r)}</div>`;
  const itensLista = arr => `<div style="display:flex;flex-direction:column;gap:${cp || arr.length > 6 ? 10 : 16}px">${arr.map(t => {
    const [r, x] = separa(t);
    return bloco(`${r ? rot(r) : ''}<div style="${TXT};font-size:${fs}px;line-height:1.4;color:${T.txt}">${ricoMod(x, T)}</div>`);
  }).join('')}</div>`;
  const caixaLetra = l => `<span style="flex:none;min-width:${cp ? 54 : 62}px;height:${cp ? 54 : 62}px;padding:0 8px;background:${CG.claro};color:${CG.escuro};${TIT};font-size:${cp ? 32 : 38}px;display:flex;align-items:center;justify-content:center">${l}</span>`;
  const itensMarcados = (arr, marca) => { const m = arr.length > 6; return `<div style="display:flex;flex-direction:column;gap:${cp || m ? 10 : 16}px">${arr.map((t, i) =>
    `<div style="display:flex;gap:24px;align-items:${m ? 'center' : 'flex-start'};background:${T.bloco};padding:${m ? '10px 20px' : cp ? '14px 22px' : '22px 26px'}">${caixaLetra(marca(i))}<span style="${TXT};font-size:${fs}px;line-height:1.4;color:${T.txt};padding-top:${m ? 0 : cp ? 6 : 8}px">${ricoMod(t, T)}</span></div>`).join('')}</div>`; };
  const numero = i => String(i + 1);
  const letra = i => 'ABCDEFGH'[i + (s.inicio || 0)];
  const romano = i => ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][i + (s.inicio || 0)];
  const corpoDica = dica ? `<div style="background:${CG.claro};padding:${cp ? '36px 40px' : '44px 48px'}">${lista(s.texto).map(p => `<p style="margin:0;${TXT};font-size:${cp ? 36 : 40}px;line-height:1.45;font-weight:500;color:${CG.escuro}">${esc(p).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:700">$1</b>')}</p>`).join('')}</div>` : '';
  return {
    bg: T.bg,
    html: `
  ${s.figura ? `<img src="${esc(s.figura)}" style="position:absolute;right:-60px;bottom:80px;height:560px;object-fit:contain">` : ''}
  <div style="position:absolute;left:90px;top:70px;${TXT};font-size:22px;font-weight:600;color:${T.mut}">@constitucionalgabaritado</div>
  <div data-bloco style="position:absolute;left:90px;right:90px;top:${cp ? 140 : 160}px;bottom:${cp ? 100 : 130}px;display:flex;flex-direction:column;justify-content:center;gap:${cp ? 28 : 38}px">
    ${titulo.length ? `<div style="${TIT};font-size:${tamTit}px;line-height:1;color:${T.tit};text-wrap:balance">${tituloMod(titulo, T)}</div>` : ''}
    ${dica ? corpoDica : par(lista(s.texto))}
    ${s.lista ? itensLista(s.lista) : ''}
    ${s.numerada ? itensMarcados(s.numerada, numero) : ''}
    ${s.afirmativas ? itensMarcados(s.afirmativas, romano) : ''}
    ${par(lista(s.textoMeio))}
    ${s.alternativas ? itensMarcados(s.alternativas, letra) : ''}
    ${par(lista(s.textoFinal))}
  </div>`,
  };
}

// CTA: mata, título grande, chamada e as três ações do Instagram em blocos retos.
function cta(c) {
  const acoes = [c.acao1 || 'Comente', 'Salve', 'Envie pra alguém'];
  return `
  <div style="position:absolute;left:90px;top:70px;${TXT};font-size:22px;font-weight:600;color:rgba(255,255,255,.7)">@constitucionalgabaritado</div>
  <div data-bloco style="position:absolute;left:90px;right:90px;top:160px;bottom:130px;display:flex;flex-direction:column;justify-content:center;gap:40px">
    ${c.rotulo ? `<div style="${TXT};font-size:22px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${CG.claro}">${esc(c.rotulo)}</div>` : ''}
    <div style="${TIT};font-size:${Math.max(80, Math.min(130, Math.floor(2200 / Math.max((c.pergunta || '').length, 10))))}px;line-height:.98;color:#fff;text-wrap:balance">${tituloMod([c.pergunta || 'Gostou da explicação?'], { ac: CG.claro })}</div>
    <div style="${TXT};font-size:40px;line-height:1.35;color:rgba(255,255,255,.85);max-width:820px">${esc(c.chamada || 'Salva pra revisar depois')}</div>
    <div style="display:flex;gap:14px;flex-wrap:wrap">${acoes.map((a, i) => `<span style="${TXT};font-size:30px;font-weight:600;padding:16px 26px;${i ? 'border:2px solid rgba(255,255,255,.35);color:#fff' : `background:${CG.claro};color:${CG.escuro}`}">${esc(a)}</span>`).join('')}</div>
  </div>`;
}

export function renderCarrossel(c) {
  const [fazCapa, fundoCapa] = CAPAS[c.capa] || CAPAS.A;
  const estilo = TEMA[c.estilo] ? c.estilo : 'classico';
  const slides = [
    { bg: fundoCapa, html: fazCapa(c) },
    ...lista(c.slides).map((s, k) => conteudo(s, k, estilo)),
    { bg: CG.escuro, html: cta({ ...(c.cta || {}) }) },
  ];
  const total = slides.length;
  const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="${FONTES_CG}" rel="stylesheet"><link href="${FONTES_MIOLO}" rel="stylesheet"><link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;font-family:Poppins,sans-serif}</style></head><body>
<div id="painel" style="position:relative;width:${total * 1080}px;height:1350px;overflow:hidden">
${slides.map((s, i) => `<div id="slide-${i + 1}" style="position:absolute;left:${i * 1080}px;top:0;width:1080px;height:1350px;overflow:hidden;background:${s.bg}">${s.html}</div>`).join('\n')}
</div></body></html>`;
  return { html, total };
}
