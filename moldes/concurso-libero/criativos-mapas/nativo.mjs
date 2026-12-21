// Família "nativo" dos criativos dos Mapas do Edital: peças com cara de post de gente (story com texto e
// figurinhas do Instagram, Notas do iPhone, post do X, conversa de WhatsApp, PDF aberto no celular ou no tablet,
// foto de mesa com o mapa impresso, "trash" em Arial com círculo e seta, meme de comparação, pasta de arquivos).
// O protagonista é sempre o print real do mapa (PNG 3508×2480), recortado por região para ser lido no celular.
// Nenhum texto do concurso fica aqui: tudo vem do JSON (com {{fatos}}) e do pack.json.
//
// Recorte de mapa: { mapa, regiao } ou { mapa, caixa: [x, y, w, h] }. Coordenadas em px da prévia de 1400×990
// (o mapa inteiro), iguais para todos os mapas porque o molde é fixo. Regiões prontas em REG abaixo.
// Marcações sobre o recorte, nas mesmas coordenadas: marcas: [{ tipo: 'circulo'|'marca'|'seta'|'risco'|'caixa', x, y, w, h, de }]

const IG = "font-family:-apple-system,'SF Pro Display','Roboto','Inter',sans-serif";
const AR = "font-family:Arial,'Liberation Sans','Helvetica Neue',Helvetica,sans-serif";
const MONO = "font-family:'Courier New','Liberation Mono',monospace";
const MAO = "font-family:'Caveat',cursive";
const BW = 1400, BH = 990; // base das coordenadas (prévia do mapa)

// Regiões do molde dos mapas (px na prévia 1400×990)
export const REG = {
  inteiro: [0, 0, 1400, 990],
  titulo: [300, 78, 960, 150],
  topo: [20, 10, 1370, 225],
  frase: [30, 232, 370, 212],
  fluxo: [398, 222, 600, 222],
  banca: [998, 238, 382, 214],
  card1: [30, 450, 335, 268],
  card2: [365, 450, 335, 268],
  card3: [700, 450, 335, 268],
  card4: [1035, 450, 335, 268],
  tabela: [1035, 450, 335, 268],
  faixa: [380, 716, 640, 50],
  comoCai: [30, 766, 335, 166],
  exemplo: [365, 766, 335, 166],
  pegadinha: [700, 766, 335, 166],
  passo: [1035, 766, 335, 166],
  fixar: [30, 932, 1345, 50],
  cima: [0, 0, 1400, 450],
  meio: [20, 445, 1360, 330],
  baixo: [20, 760, 1360, 230],
};

const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const pad = n => String(n).padStart(2, '0');

// ---------- recorte do mapa (o print)
function caixaDe(o) {
  if (Array.isArray(o.caixa)) return o.caixa;
  const r = REG[o.regiao || 'inteiro'];
  if (!r) throw new Error('região desconhecida: ' + o.regiao);
  return r;
}
// devolve { html, w, h } com o recorte em largura `largura`
function recorte(o, ctx, largura) {
  const [x, y, w, h] = caixaDe(o), s = largura / w;
  const alt = Math.round(h * s);
  const src = o.capa ? ctx.capa() : ctx.mapa(o.mapa);
  const marcas = lista(o.marcas).map(m => marca(m, x, y, s)).join('');
  const html = `<div style="position:relative;width:${largura}px;height:${alt}px;overflow:hidden;background:#fff">
    <img src="${src}" style="position:absolute;width:${BW * s}px;height:${BH * s}px;left:${-x * s}px;top:${-y * s}px;max-width:none">
    ${marcas}</div>`;
  return { html, w: largura, h: alt };
}
function marca(m, x0, y0, s) {
  const l = (m.x - x0) * s, t = (m.y - y0) * s, w = (m.w || 0) * s, h = (m.h || 0) * s;
  const cor = m.cor || '#E3171B';
  if (m.tipo === 'marca') return `<div style="position:absolute;left:${l - 6}px;top:${t}px;width:${w + 12}px;height:${h}px;background:${m.cor || '#FFE600'};opacity:.55;mix-blend-mode:multiply;border-radius:6px 14px 8px 12px;transform:rotate(-.6deg)"></div>`;
  if (m.tipo === 'risco') return `<div style="position:absolute;left:${l}px;top:${t + h - 7}px;width:${w}px;height:9px;background:${cor};border-radius:6px;transform:rotate(-1deg)"></div>`;
  if (m.tipo === 'caixa') return `<div style="position:absolute;left:${l - 8}px;top:${t - 8}px;width:${w + 16}px;height:${h + 16}px;border:7px solid ${cor};border-radius:8px"></div>`;
  if (m.tipo === 'circulo') return `<svg style="position:absolute;left:${l - 34 - w * .06}px;top:${t - 26}px;overflow:visible" width="${w * 1.12 + 68}" height="${h + 52}" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M8 52 C 6 18, 60 4, 88 22 C 104 36, 98 78, 62 92 C 30 100, 2 82, 6 54 C 8 40, 24 26, 40 20" fill="none" stroke="${cor}" stroke-width="3.2" vector-effect="non-scaling-stroke" style="stroke-width:9px" stroke-linecap="round"/></svg>`;
  if (m.tipo === 'seta') {
    // seta desenhada chegando no ponto (x, y) vinda de `de` (e, d, c, b)
    const L = 190, d = m.de || 'e';
    const rot = { e: 0, d: 180, c: 90, b: -90 }[d] ?? 0;
    return `<svg style="position:absolute;left:${l - L}px;top:${t - L / 2}px;overflow:visible;transform-origin:${L}px ${L / 2}px;transform:rotate(${rot}deg)" width="${L}" height="${L}" viewBox="0 0 190 190"><path d="M6 40 C 60 50, 120 70, 178 95" fill="none" stroke="${cor}" stroke-width="15" stroke-linecap="round"/><path d="M130 66 L 180 96 L 128 124" fill="none" stroke="${cor}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  return '';
}
// recorte "colado" (como foto colada num story ou anexo), com moldura opcional
function print(o, ctx, largura) {
  const rc = recorte(o, ctx, largura - 2 * (o.moldura ?? 0));
  const m = o.moldura ?? 0;
  return `<div style="display:inline-block;background:#fff;padding:${m}px;border-radius:${o.raio ?? 22}px;overflow:hidden;box-shadow:${o.sombra === false ? 'none' : '0 18px 50px rgba(0,0,0,.28)'};transform:rotate(${o.giro || 0}deg);${o.borda ? `border:${o.borda};` : ''}line-height:0"><div style="border-radius:${Math.max(0, (o.raio ?? 22) - m)}px;overflow:hidden">${rc.html}</div></div>`;
}

// ---------- texto nativo do Instagram
const ESTILO = {
  classico: `${IG};font-weight:700;letter-spacing:-.01em`,
  forte: `font-family:'Inter',sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-.03em;font-style:italic`,
  maquina: `${MONO};font-weight:700`,
  moderno: `font-family:'Sora',sans-serif;font-weight:800;letter-spacing:-.02em`,
  mao: `${MAO};font-weight:700`,
  arial: `${AR};font-weight:700`,
};
function texto(b, ctx) {
  const px = b.px || 56, est = ESTILO[b.estilo || 'classico'];
  const al = b.alinha || 'center';
  const hl = b.hl || '#FFE14D';
  const conteudo = ctx.r(b.texto, hl, b.negrito || 'inherit');
  const corpo = b.fundo
    ? `<span style="background:${b.fundo};color:${b.cor || '#000'};padding:${px * .1}px ${px * .32}px;border-radius:${px * .26}px;box-decoration-break:clone;-webkit-box-decoration-break:clone">${conteudo}</span>`
    : `<span style="color:${b.cor || '#fff'};${b.sombra === false ? '' : 'text-shadow:0 2px 14px rgba(0,0,0,.25)'}">${conteudo}</span>`;
  return `<div style="${est};font-size:${px}px;line-height:${b.lh || (b.fundo ? 1.36 : 1.2)};text-align:${al};transform:rotate(${b.giro || 0}deg);${b.largura ? `max-width:${b.largura}px;` : ''}${al === 'center' ? 'margin-left:auto;margin-right:auto;' : al === 'right' ? 'margin-left:auto;' : ''}">${corpo}</div>`;
}

// ---------- figurinhas dos stories
const GRAD_IG = 'linear-gradient(90deg,#833AB4,#E1306C 55%,#F77737)';
const iconeLink = c => `<svg width="44" height="44" viewBox="0 0 24 24" style="flex:none"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
function diasAte(iso, hoje) {
  const alvo = new Date(iso + 'T08:00:00-03:00'), agora = hoje ? new Date(hoje + 'T12:00:00-03:00') : new Date();
  let ms = Math.max(0, alvo - agora);
  const d = Math.floor(ms / 864e5); ms -= d * 864e5;
  const h = Math.floor(ms / 36e5); ms -= h * 36e5;
  return [d, h, Math.floor(ms / 6e4)];
}
function figurinha(f, ctx) {
  const r = s => ctx.r(s, f.hl || '#E1306C', 'inherit');
  const larg = f.largura || 780;
  const caixa = (inner, extra = '') => `<div style="width:${larg}px;margin:0 auto;transform:rotate(${f.giro || 0}deg);${extra}">${inner}</div>`;
  if (f.tipo === 'enquete') return caixa(`<div style="background:#fff;border-radius:36px;box-shadow:0 14px 44px rgba(0,0,0,.25);padding:44px 40px 40px">
      <div style="${IG};font-weight:800;font-size:${f.px || 46}px;line-height:1.2;color:#111;text-align:center">${r(f.pergunta)}</div>
      <div style="display:flex;flex-direction:column;gap:18px;margin-top:32px">${lista(f.opcoes).map(o => `<div style="background:#EFEFEF;border-radius:20px;padding:24px 28px;text-align:center;${IG};font-weight:700;font-size:${f.po || 40}px;background-clip:padding-box"><span style="background:${GRAD_IG};-webkit-background-clip:text;color:transparent">${ctx.esc(ctx.sub(o))}</span></div>`).join('')}</div></div>`);
  if (f.tipo === 'quiz') return caixa(`<div style="background:#fff;border-radius:36px;box-shadow:0 14px 44px rgba(0,0,0,.25);overflow:hidden">
      <div style="background:${GRAD_IG};padding:38px 40px;${IG};font-weight:800;font-size:${f.px || 42}px;line-height:1.24;color:#fff;text-align:center">${ctx.r(f.pergunta, '#FFE14D', '#fff')}</div>
      <div style="padding:30px 30px 34px;display:flex;flex-direction:column;gap:16px">${lista(f.opcoes).map((o, i) => {
        const ok = f.revela && i === f.certa;
        return `<div style="border:3px solid ${ok ? '#26C165' : '#DBDBDB'};background:${ok ? '#26C165' : '#fff'};border-radius:22px;padding:20px 24px;${IG};font-weight:700;font-size:${f.po || 40}px;color:${ok ? '#fff' : '#262626'};display:flex;gap:20px;align-items:center">
          <span style="flex:none;width:54px;height:54px;border-radius:50%;border:3px solid ${ok ? '#fff' : '#DBDBDB'};display:flex;align-items:center;justify-content:center;font-size:30px;color:${ok ? '#26C165' : '#8E8E8E'};background:${ok ? '#fff' : 'transparent'}">${ok ? '✓' : 'ABCD'[i]}</span>${ctx.esc(ctx.sub(o))}</div>`;
      }).join('')}</div></div>`);
  if (f.tipo === 'caixinha') return caixa(`<div style="border-radius:34px;overflow:hidden;box-shadow:0 14px 44px rgba(0,0,0,.28)">
      <div style="background:linear-gradient(135deg,#F58529,#DD2A7B 55%,#8134AF);padding:42px 40px 38px;text-align:center;${IG};font-weight:800;font-size:${f.px || 44}px;line-height:1.22;color:#fff">${ctx.r(f.pergunta, '#FFE14D', '#fff')}</div>
      <div style="background:#fff;padding:32px 40px;text-align:center;${IG};font-weight:${f.resposta ? 700 : 400};font-size:${f.po || 38}px;line-height:1.3;color:${f.resposta ? '#111' : '#8E8E8E'}">${f.resposta ? r(f.resposta) : 'Escreva algo…'}</div></div>`);
  if (f.tipo === 'contagem') {
    const [d, h, m] = diasAte(f.data, f.hoje);
    const dig = (n, rot) => `<div style="text-align:center"><div style="display:flex;gap:8px">${String(n).padStart(2, '0').split('').map(c => `<span style="width:${n > 99 ? 70 : 86}px;height:118px;border-radius:16px;background:${GRAD_IG};display:flex;align-items:center;justify-content:center;${IG};font-weight:800;font-size:76px;color:#fff">${c}</span>`).join('')}</div><div style="${IG};font-weight:600;font-size:28px;color:#8E8E8E;margin-top:12px">${rot}</div></div>`;
    return caixa(`<div style="background:#fff;border-radius:36px;box-shadow:0 14px 44px rgba(0,0,0,.25);padding:40px 38px 36px">
      <div style="${IG};font-weight:800;font-size:${f.px || 46}px;color:#111;text-align:center;line-height:1.2">${r(f.titulo)}</div>
      <div style="display:flex;justify-content:center;align-items:flex-start;gap:20px;margin-top:30px">${dig(d, 'dias')}<span style="${IG};font-size:70px;font-weight:800;color:#C7C7CC;line-height:110px">:</span>${dig(h, 'horas')}<span style="${IG};font-size:70px;font-weight:800;color:#C7C7CC;line-height:110px">:</span>${dig(m, 'min')}</div>
      ${f.rodape ? `<div style="${IG};font-weight:600;font-size:30px;color:#8E8E8E;text-align:center;margin-top:20px">${r(f.rodape)}</div>` : ''}</div>`, '');
  }
  if (f.tipo === 'link') return `<div style="display:flex;justify-content:center;transform:rotate(${f.giro || 0}deg)"><div style="display:inline-flex;align-items:center;gap:14px;background:#fff;border-radius:22px;padding:22px 34px;box-shadow:0 10px 30px rgba(0,0,0,.22)">${iconeLink('#0095F6')}<span style="${IG};font-weight:800;font-size:${f.px || 42}px;color:#0095F6;text-transform:uppercase;letter-spacing:.01em">${ctx.esc(ctx.sub(f.texto))}</span></div></div>`;
  if (f.tipo === 'mencao') return `<div style="display:flex;justify-content:center;transform:rotate(${f.giro || -3}deg)"><div style="display:inline-block;background:#fff;border-radius:18px;padding:16px 30px;box-shadow:0 10px 30px rgba(0,0,0,.2);${IG};font-weight:800;font-size:${f.px || 44}px;text-transform:uppercase"><span style="background:${GRAD_IG};-webkit-background-clip:text;color:transparent">${ctx.esc(ctx.sub(f.texto))}</span></div></div>`;
  if (f.tipo === 'selo') return `<div style="display:flex;justify-content:${f.alinha || 'center'};transform:rotate(${f.giro || -4}deg)"><div style="display:inline-block;background:${f.fundo || '#FFE14D'};color:${f.cor || '#111'};border-radius:16px;padding:14px 28px;${IG};font-weight:800;font-size:${f.px || 40}px;box-shadow:0 8px 24px rgba(0,0,0,.18)">${ctx.r(f.texto, f.hl || '#E1306C', 'inherit')}</div></div>`;
  return '';
}

// ---------- itens do story (fluxo vertical)
function item(b, ctx, larg) {
  const mt = b.mt != null ? `margin-top:${b.mt}px;` : '';
  if (b.t === 'texto') return `<div style="${mt}">${texto(b, ctx)}</div>`;
  if (b.t === 'figurinha') return `<div style="${mt}">${figurinha(b, ctx)}</div>`;
  if (b.t === 'print') return `<div style="${mt}display:flex;justify-content:${b.alinha || 'center'};${b.sangra ? `margin-left:${-(b.sangra)}px;margin-right:${-(b.sangra)}px;` : ''}" ${b.sangra ? 'data-livre' : ''}>${print(b, ctx, b.largura || larg)}</div>`;
  if (b.t === 'linha') return `<div style="${mt}display:flex;gap:${b.gap || 24}px;justify-content:center;align-items:flex-start">${lista(b.itens).map(x => item(x, ctx, x.largura || 400)).join('')}</div>`;
  if (b.t === 'boneco') return `<div style="${mt}display:flex;justify-content:${b.alinha || 'center'}"><img src="${ctx.boneco(b.nome)}" style="height:${b.altura || 300}px;transform:rotate(${b.giro || 0}deg)"></div>`;
  return '';
}
function fundo(f, ctx) {
  if (!f) return `<div style="position:absolute;inset:0;background:#111"></div>`;
  if (typeof f === 'string') return `<div style="position:absolute;inset:0;background:${f}"></div>`;
  // foto do mapa por trás (borrada e escurecida), como quando se compartilha uma imagem no story
  const src = f.capa ? ctx.capa() : ctx.mapa(f.mapa);
  return `<div data-livre style="position:absolute;inset:-60px;background:url('${src}') center/cover;filter:blur(${f.blur ?? 26}px) saturate(1.2)"></div><div style="position:absolute;inset:0;background:${f.veu || 'rgba(10,12,20,.55)'}"></div>`;
}
// área útil: nos stories, 250 px no topo e 330 no pé ficam livres (interface do Instagram); ajuste com areaTopo/areaPe/margem
const areaStory = (ctx, d) => ctx.st ? { t: d.areaTopo ?? 270, b: d.areaPe ?? 350, l: d.margem ?? 64 } : { t: d.areaTopo ?? 64, b: d.areaPe ?? 64, l: d.margem ?? 64 };

// ---------- moldura de celular / tablet
const statusBar = (cor = '#000', px = 30) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:0 46px;height:${px * 2.2}px;${IG};font-weight:700;font-size:${px}px;color:${cor}"><span>9:41</span><span style="display:flex;gap:12px;align-items:center"><svg width="${px * 1.2}" height="${px * .8}" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="${cor}"/><rect x="5" y="5" width="3" height="7" rx="1" fill="${cor}"/><rect x="10" y="2" width="3" height="10" rx="1" fill="${cor}"/><rect x="15" y="0" width="3" height="12" rx="1" fill="${cor}"/></svg><svg width="${px * 1.7}" height="${px * .85}" viewBox="0 0 26 13"><rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="${cor}" opacity=".5"/><rect x="2.5" y="2.5" width="16" height="8" rx="2" fill="${cor}"/><rect x="23.5" y="4.5" width="2" height="4" rx="1" fill="${cor}" opacity=".5"/></svg></span></div>`;

export const layouts = {
  // Story (ou feed) com texto nativo, figurinhas e prints colados.
  // d: fundo (cor | gradiente | {mapa, blur, veu}), itens: [{t:'texto'|'figurinha'|'print'|'linha'|'boneco', ...}],
  //    distribui ('center'|'space-between'|'flex-start'), gap
  story: (d, ctx) => {
    const a = areaStory(ctx, d), larg = ctx.W - 2 * a.l;
    return `${fundo(d.fundo, ctx)}
    <div style="position:absolute;left:${a.l}px;right:${a.l}px;top:${a.t}px;bottom:${a.b}px;display:flex;flex-direction:column;justify-content:${d.distribui || 'center'};gap:${d.gap ?? 34}px">
      ${lista(d.itens).map(b => item(b, ctx, larg)).join('')}</div>`;
  },

  // App Notas do iPhone. d: titulo, data, texto, itens [{t, feito}], print (recorte colado na nota), depois, acima (texto nativo por cima, só story)
  notas: (d, ctx) => {
    const st = ctx.st, y0 = st ? 250 : 0, amarelo = '#E2A800';
    const check = f => `<span style="flex:none;width:46px;height:46px;border-radius:50%;border:3px solid ${f ? amarelo : '#C7C7CC'};background:${f ? amarelo : '#fff'};display:flex;align-items:center;justify-content:center;margin-top:${(d.px || 40) * .12}px">${f ? '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</span>`;
    return `<div style="position:absolute;inset:0;background:${st ? (d.fundoStory || '#1C1C1E') : '#fff'}"></div>
    <div style="position:absolute;left:0;right:0;top:${y0}px;bottom:${st ? 330 : 0}px;background:#fff;${st ? 'border-radius:44px 44px 0 0;' : ''}overflow:hidden">
      ${st ? '' : statusBar('#000', 30)}
      <div style="display:flex;justify-content:space-between;align-items:center;padding:${st ? 36 : 8}px 48px 0;${IG};font-size:40px;color:${amarelo}"><span style="display:flex;align-items:center;gap:6px"><svg width="30" height="44" viewBox="0 0 12 20"><path d="M10 2L2 10l8 8" fill="none" stroke="${amarelo}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${ctx.esc(d.pasta || 'Notas')}</span><span style="display:flex;gap:40px;align-items:center"><svg width="40" height="44" viewBox="0 0 24 26"><path d="M12 2v15M6 8l6-6 6 6M4 13v10h16V13" fill="none" stroke="${amarelo}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span style="font-weight:600">OK</span></span></div>
      <div style="padding:22px 56px 0">
        <div style="${IG};font-size:26px;color:#8E8E93;text-align:center">${ctx.esc(ctx.sub(d.data || ''))}</div>
        <div style="${IG};font-weight:800;font-size:${d.ts || 62}px;line-height:1.14;color:#1C1C1E;margin-top:20px">${ctx.r(d.titulo, '#1C1C1E', '#1C1C1E')}</div>
        ${d.texto ? `<div style="${IG};font-size:${d.px || 40}px;line-height:1.38;color:#1C1C1E;margin-top:16px">${ctx.r(d.texto, amarelo, '#1C1C1E')}</div>` : ''}
        <div style="margin-top:14px">${lista(d.itens).map(it => `<div style="display:flex;gap:22px;padding:9px 0;${IG};font-size:${d.px || 40}px;line-height:1.3;color:${it.feito && d.riscar ? '#8E8E93' : '#1C1C1E'}">${check(it.feito)}<span style="${it.feito && d.riscar ? 'text-decoration:line-through;text-decoration-color:#8E8E93' : ''}">${ctx.r(it.t, amarelo, it.feito && d.riscar ? '#8E8E93' : '#1C1C1E')}</span></div>`).join('')}</div>
        ${d.print ? `<div style="margin-top:26px">${print({ raio: 18, sombra: false, borda: '1.5px solid #E5E5EA', ...d.print }, ctx, d.print.largura || 968)}</div>` : ''}
        ${d.depois ? `<div style="${IG};font-size:${d.px || 40}px;line-height:1.38;color:#1C1C1E;margin-top:22px">${ctx.r(d.depois, amarelo, '#1C1C1E')}</div>` : ''}
      </div></div>
    ${st && d.acima ? `<div style="position:absolute;left:64px;right:64px;top:${d.acimaY || 150}px">${texto({ estilo: 'classico', px: 44, ...d.acima }, ctx)}</div>` : ''}`;
  },

  // Post do X (antigo Twitter). d: autor, arroba, texto, print, hora, escuro, px
  tweet: (d, ctx) => {
    const st = ctx.st, esc_ = d.escuro, c = esc_ ? '#E7E9EA' : '#0F1419', mud = '#71767B', lin = esc_ ? '#2F3336' : '#EFF3F4';
    const ic = p => `<svg width="40" height="40" viewBox="0 0 24 24"><path d="${p}" fill="none" stroke="${mud}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    return `<div style="position:absolute;inset:0;background:${esc_ ? '#000' : '#fff'}"></div>
    <div style="position:absolute;left:56px;right:56px;top:${st ? 300 : 0}px;bottom:${st ? 350 : 0}px;display:flex;flex-direction:column;justify-content:center;color:${c}">
      <div style="display:flex;gap:22px;align-items:center">${ctx.simbolo(100)}<div style="${IG};line-height:1.2"><div style="font-weight:800;font-size:38px">${ctx.esc(ctx.sub(d.autor || 'Concurso com Líbero'))}</div><div style="font-size:32px;color:${mud}">${ctx.esc(ctx.sub(d.arroba || '{{perfil}}'))}</div></div><svg style="margin-left:auto" width="44" height="44" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.8" fill="${mud}"/><circle cx="12" cy="12" r="1.8" fill="${mud}"/><circle cx="19" cy="12" r="1.8" fill="${mud}"/></svg></div>
      <div style="${IG};font-size:${d.px || 46}px;line-height:1.34;margin-top:30px">${ctx.r(d.texto, '#1D9BF0', c)}</div>
      ${d.print ? `<div style="margin-top:30px;border:1.5px solid ${lin};border-radius:28px;overflow:hidden;line-height:0">${recorte(d.print, ctx, 965).html}</div>` : ''}
      <div style="${IG};font-size:30px;color:${mud};margin-top:28px">${ctx.esc(ctx.sub(d.hora || ''))}</div>
      <div style="display:flex;justify-content:space-between;padding:22px 10px 0;margin-top:22px;border-top:1.5px solid ${lin}">${ic('M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z')}${ic('M4 9l3-3 3 3M7 6v9a3 3 0 0 0 3 3h5M20 15l-3 3-3-3M17 18V9a3 3 0 0 0-3-3H9')}${ic('M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z')}${ic('M6 4h12v17l-6-4-6 4z')}${ic('M12 3v12M7 8l5-5 5 5M5 15v5h14v-5')}</div>
    </div>`;
  },

  // Conversa de grupo no WhatsApp (modo escuro). d: grupo, sub, data, msgs: [{de:'eu'|'outro', nome, cor, texto, print, hora}]
  zap: (d, ctx) => {
    const st = ctx.st, top = st ? 220 : 0, base = st ? 300 : 0;
    const bolha = m => {
      const eu = m.de === 'eu', bg = eu ? '#005C4B' : '#1F2C34';
      return `<div style="display:flex;justify-content:${eu ? 'flex-end' : 'flex-start'};margin-top:${m.mt ?? 16}px">
        <div style="max-width:${m.print ? 760 : 820}px;background:${bg};border-radius:${eu ? '22px 6px 22px 22px' : '6px 22px 22px 22px'};padding:${m.print ? '10px 10px 14px' : '16px 26px 14px'};box-shadow:0 1px 1px rgba(0,0,0,.3)">
          ${!eu && m.nome ? `<div style="${IG};font-weight:700;font-size:30px;color:${m.cor || '#53BDEB'};margin-bottom:6px;${m.print ? 'padding:4px 14px 0' : ''}">${ctx.esc(m.nome)}</div>` : ''}
          ${m.print ? `<div style="border-radius:16px;overflow:hidden;line-height:0">${recorte(m.print, ctx, 740).html}</div>` : ''}
          ${m.texto ? `<div style="${IG};font-size:${m.px || d.px || 38}px;line-height:1.34;color:#E9EDEF;${m.print ? 'padding:12px 14px 0' : ''}">${ctx.r(m.texto, '#53BDEB', '#fff')}</div>` : ''}
          <div style="${IG};font-size:24px;color:rgba(233,237,239,.6);text-align:right;margin-top:4px;${m.print ? 'padding-right:12px' : ''}">${ctx.esc(m.hora || '')}${eu ? ' <span style="color:#53BDEB">✓✓</span>' : ''}</div>
        </div></div>`;
    };
    const doodle = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='.035' stroke-width='3'%3E%3Ccircle cx='30' cy='30' r='14'/%3E%3Cpath d='M90 20l20 20M110 20l-20 20'/%3E%3Crect x='20' y='95' width='34' height='26' rx='6'/%3E%3Cpath d='M100 110q15-25 30 0'/%3E%3C/g%3E%3C/svg%3E")`;
    return `<div style="position:absolute;inset:0;background:#0B141A;background-image:${doodle}"></div>
    <div style="position:absolute;left:0;right:0;top:${top}px;background:#1F2C34">${st ? '' : statusBar('#E9EDEF', 28)}
      <div style="display:flex;align-items:center;gap:20px;padding:${st ? 26 : 4}px 34px 24px">
        <svg width="30" height="44" viewBox="0 0 12 20"><path d="M10 2L2 10l8 8" fill="none" stroke="#E9EDEF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <div style="width:84px;height:84px;border-radius:50%;background:#6B7C85;display:flex;align-items:center;justify-content:center"><svg width="52" height="52" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.4" fill="#CFD8DC"/><circle cx="16.5" cy="9" r="2.8" fill="#CFD8DC"/><path d="M2.5 19c.6-3.6 3.3-5.6 6.5-5.6s5.9 2 6.5 5.6zM15 13.6c2.9-.3 5.7 1.3 6.4 5.4h-4.6" fill="#CFD8DC"/></svg></div>
        <div style="${IG};line-height:1.25"><div style="font-weight:600;font-size:38px;color:#E9EDEF">${ctx.esc(ctx.sub(d.grupo))}</div><div style="font-size:27px;color:#8696A0">${ctx.esc(ctx.sub(d.sub || 'toque para dados do grupo'))}</div></div>
      </div></div>
    <div style="position:absolute;left:30px;right:30px;top:${top + (st ? 140 : 190)}px;bottom:${base + 120}px;display:flex;flex-direction:column;justify-content:${d.distribui || 'center'}">
      ${d.data ? `<div style="align-self:center;background:#182229;border-radius:14px;padding:10px 24px;${IG};font-size:26px;color:#8696A0;margin-bottom:12px">${ctx.esc(d.data)}</div>` : ''}
      ${lista(d.msgs).map(bolha).join('')}</div>
    <div style="position:absolute;left:20px;right:20px;bottom:${base + 22}px;display:flex;gap:16px;align-items:center">
      <div style="flex:1;height:92px;border-radius:46px;background:#1F2C34;display:flex;align-items:center;padding:0 34px;${IG};font-size:34px;color:#8696A0">Mensagem</div>
      <div style="width:92px;height:92px;border-radius:50%;background:#00A884;display:flex;align-items:center;justify-content:center"><svg width="40" height="40" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="#0B141A"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="#0B141A" stroke-width="2.2" stroke-linecap="round"/></svg></div></div>`;
  },

  // PDF aberto num aparelho. d: aparelho 'celular' (recorte com zoom) | 'tablet' (página inteira), mapa, regiao/caixa,
  //   arquivo, pagina, total (calculados pela pasta do mapa se faltarem), fundo, antes/depois (blocos de texto nativo), pinca (gesto de zoom)
  leitor: (d, ctx) => {
    const st = ctx.st, a = areaStory(ctx, d);
    const pasta = d.mapa.split('__')[0], todos = ctx.listaMapas(pasta + '__');
    const idx = todos.findIndex(n => n.startsWith(d.mapa));
    const pagina = d.pagina ?? idx + 2, total = d.total ?? todos.length + 1; // página 1 é a capa da disciplina
    const nomeMat = ctx.pack.materias?.[pasta]?.nome || '';
    const arquivo = ctx.sub(d.arquivo || `${pasta.slice(0, 2)} - ${nomeMat}.pdf`);
    const blocos = v => lista(v).map(b => item({ t: 'texto', ...b }, ctx, ctx.W - 2 * a.l)).join('');
    const pill = `<div style="position:absolute;left:28px;bottom:28px;background:rgba(60,60,67,.78);border-radius:20px;padding:10px 22px;${IG};font-weight:600;font-size:28px;color:#fff">${pagina} de ${total}</div>`;
    const barra = (px, pad) => `<div style="display:flex;align-items:center;justify-content:space-between;padding:${pad};${IG};font-size:${px}px;color:#0A84FF;background:#F7F7F8;border-bottom:1px solid #DADADF"><span style="font-weight:600">OK</span><span style="font-weight:700;color:#111;font-size:${px * .9}px;max-width:70%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ctx.esc(arquivo)}</span><svg width="${px * 1.1}" height="${px * 1.1}" viewBox="0 0 24 24"><path d="M12 2v14M6 8l6-6 6 6M4 13v9h16v-9" fill="none" stroke="#0A84FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
    let aparelho;
    if (d.aparelho === 'tablet') {
      const larg = d.largura || (st ? 1000 : 1000), tela = larg - 44;
      const rc = recorte({ mapa: d.mapa, regiao: d.regiao || 'inteiro', caixa: d.caixa, marcas: d.marcas }, ctx, tela);
      aparelho = `<div style="width:${larg}px;margin:0 auto;background:#1B1B1D;border-radius:46px;padding:22px;box-shadow:0 30px 70px rgba(0,0,0,.35);transform:rotate(${d.giro || 0}deg)"><div style="border-radius:26px;overflow:hidden;background:#fff;position:relative">${barra(30, '14px 28px')}<div style="position:relative;line-height:0">${rc.html}${pill.replace('left:28px;bottom:28px', 'right:18px;top:18px').replace('font-size:28px', 'font-size:24px')}</div></div></div>`;
    } else {
      const larg = d.largura || 760, tela = larg - 36, altTela = d.altura || (st ? 1180 : 940);
      const rc = recorte({ mapa: d.mapa, regiao: d.regiao, caixa: d.caixa, marcas: d.marcas }, ctx, tela);
      const pinca = d.pinca ? `<div style="position:absolute;left:50%;top:55%;width:0;height:0"><span style="position:absolute;left:-150px;top:30px;width:96px;height:96px;border-radius:50%;background:rgba(255,255,255,.55);border:4px solid rgba(0,0,0,.25)"></span><span style="position:absolute;left:70px;top:-140px;width:96px;height:96px;border-radius:50%;background:rgba(255,255,255,.55);border:4px solid rgba(0,0,0,.25)"></span></div>` : '';
      aparelho = `<div style="width:${larg}px;margin:0 auto;background:#111;border-radius:96px;padding:18px;box-shadow:0 30px 70px rgba(0,0,0,.4);transform:rotate(${d.giro || 0}deg)">
        <div style="position:relative;height:${altTela}px;border-radius:80px;overflow:hidden;background:#E9E9EC">
          <div style="background:#F7F7F8">${statusBar('#000', 26)}</div>${barra(30, '6px 34px 16px')}
          <div style="position:relative;line-height:0;margin-top:${d.desloca || 0}px;box-shadow:0 2px 14px rgba(0,0,0,.18)">${rc.html}</div>${pinca}${pill.replace('bottom:28px', 'bottom:40px').replace('left:28px', 'left:40px')}
          <div style="position:absolute;left:50%;top:14px;transform:translateX(-50%);width:200px;height:56px;border-radius:30px;background:#000"></div></div></div>`;
    }
    return `${fundo(d.fundo || '#F1EEE6', ctx)}
    <div style="position:absolute;left:${a.l}px;right:${a.l}px;top:${a.t}px;bottom:${a.b}px;display:flex;flex-direction:column;justify-content:${d.distribui || 'space-between'};gap:${d.gap ?? 30}px">
      <div style="display:flex;flex-direction:column;gap:18px">${blocos(d.antes)}</div>${aparelho}<div style="display:flex;flex-direction:column;gap:18px">${blocos(d.depois)}${lista(d.figurinhas).map(f => figurinha(f, ctx)).join('')}</div></div>`;
  },

  // Foto de mesa feita em CSS: o mapa impresso grande (sangrando), marca-texto, café e post-it.
  // d: mapa, foco [x, y] (ponto da prévia 1400×990 que fica no centro da folha visível), escala (largura da folha em px),
  //   giro, marcas (marca-texto sobre o mapa), postit {texto}, legenda (texto nativo no topo), pe (texto nativo no pé)
  mesa: (d, ctx) => {
    const { W, H, st } = ctx, a = areaStory(ctx, d);
    const larg = d.escala || 2300, s = larg / BW, alt = BH * s;
    const [fx, fy] = d.foco || [700, 500];
    const cx = W * (d.cx ?? .5), cy = H * (d.cy ?? .55);
    const marcas = lista(d.marcas).map(m => marca(m, 0, 0, s)).join('');
    const madeira = `repeating-linear-gradient(92deg,rgba(80,45,20,.10) 0 3px,transparent 3px 22px),repeating-linear-gradient(88deg,rgba(255,220,180,.07) 0 2px,transparent 2px 37px),linear-gradient(170deg,#B07A4C,#8E5B34 45%,#7A4B2A)`;
    const pi = d.postit;
    return `<div style="position:absolute;inset:0;background:${madeira}"></div>
    <div data-livre style="position:absolute;left:${cx - fx * s}px;top:${cy - fy * s}px;width:${larg}px;height:${alt}px;transform-origin:${fx * s}px ${fy * s}px;transform:rotate(${d.giro ?? -4}deg);box-shadow:0 30px 60px rgba(40,20,5,.45),0 4px 10px rgba(40,20,5,.3);background:#fff">
      <img src="${ctx.mapa(d.mapa)}" style="position:absolute;inset:0;width:100%;height:100%">${marcas}
      <div style="position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.0) 30%,rgba(255,250,235,.16) 55%,rgba(0,0,0,.06))"></div></div>
    ${d.caneta !== false ? `<div data-livre style="position:absolute;left:${d.canetaX ?? (W - 330)}px;top:${d.canetaY ?? (H * (st ? .7 : .74))}px;width:470px;height:62px;transform:rotate(${d.canetaGiro ?? -32}deg);filter:drop-shadow(0 14px 12px rgba(40,20,5,.45))"><div style="position:absolute;left:0;top:0;width:300px;height:62px;border-radius:14px 8px 8px 14px;background:linear-gradient(180deg,#FFF35C,#F2D600 55%,#D9BE00)"></div><div style="position:absolute;left:292px;top:-2px;width:178px;height:66px;border-radius:8px 30px 30px 8px;background:linear-gradient(180deg,#3B3B3B,#151515)"></div><div style="position:absolute;left:-26px;top:14px;width:32px;height:34px;background:#FFE600;clip-path:polygon(0 30%,100% 0,100% 100%,0 70%)"></div><div style="position:absolute;left:40px;top:18px;${AR};font-weight:700;font-size:22px;color:rgba(0,0,0,.45);letter-spacing:.2em">HIGHLIGHT</div></div>` : ''}
    ${d.cafe ? `<div data-livre style="position:absolute;left:${d.cafeX ?? -90}px;top:${d.cafeY ?? (st ? H * .66 : H * .7)}px;width:330px;height:330px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#3A2214 0 44%,#5A3720 47%,#F4F1EA 49% 62%,#E3DED4 66%,#F4F1EA 70%);box-shadow:0 26px 40px rgba(40,20,5,.45)"></div>` : ''}
    ${pi ? `<div data-livre style="position:absolute;left:${pi.x ?? 640}px;top:${pi.y ?? (st ? 1180 : 860)}px;width:${pi.w || 360}px;min-height:${pi.w || 360}px;padding:34px 30px;background:linear-gradient(180deg,#FFF27A,#FFE94A);transform:rotate(${pi.giro ?? 5}deg);box-shadow:0 18px 30px rgba(40,20,5,.35);${MAO};font-weight:700;font-size:${pi.px || 58}px;line-height:1.05;color:#1E2A55">${ctx.r(pi.texto, '#D62F2F', '#1E2A55')}</div>` : ''}
    ${d.legenda ? `<div style="position:absolute;left:${a.l}px;right:${a.l}px;top:${a.t}px">${lista(d.legenda).map(b => texto({ estilo: 'classico', px: 54, ...b }, ctx)).join('<div style="height:14px"></div>')}</div>` : ''}
    ${d.pe ? `<div style="position:absolute;left:${a.l}px;right:${a.l}px;bottom:${a.b}px">${lista(d.pe).map(b => b.tipo ? figurinha(b, ctx) : texto({ estilo: 'classico', px: 46, ...b }, ctx)).join('<div style="height:14px"></div>')}</div>` : ''}`;
  },

  // "Trash": cor chapada, Arial, print com círculo/seta/marca-texto. d: fundo, linhas [{t, px, cor, sub}], print, legenda, alinha
  trash: (d, ctx) => {
    const a = areaStory(ctx, d), larg = ctx.W - 2 * a.l;
    const linha = l => `<div style="${AR};font-weight:${l.leve ? 400 : 700};font-size:${l.px || 72}px;line-height:1.08;color:${l.cor || '#000'};text-align:${d.alinha || 'left'};${l.fundo ? '' : ''}">${l.fundo ? `<span style="background:${l.fundo};padding:2px 12px;box-decoration-break:clone;-webkit-box-decoration-break:clone">${ctx.r(l.t, l.hl || '#E3171B', l.b || '#E3171B')}</span>` : l.sub ? `<span style="text-decoration:underline;text-decoration-color:#E3171B;text-decoration-thickness:9px;text-underline-offset:12px">${ctx.r(l.t, l.hl || '#E3171B', '#E3171B')}</span>` : ctx.r(l.t, l.hl || '#E3171B', l.b || '#E3171B')}</div>`;
    return `<div style="position:absolute;inset:0;background:${d.fundo || '#FFE600'}"></div>
    <div style="position:absolute;left:${a.l}px;right:${a.l}px;top:${a.t}px;bottom:${a.b}px;display:flex;flex-direction:column;justify-content:${d.distribui || 'space-between'};gap:${d.gap ?? 26}px">
      <div style="display:flex;flex-direction:column;gap:${d.gapLinhas ?? 14}px">${lista(d.linhas).map(linha).join('')}</div>
      ${d.print ? `<div style="display:flex;justify-content:center">${print({ raio: 0, sombra: false, borda: '4px solid #000', ...d.print }, ctx, d.print.largura || larg)}</div>` : ''}
      ${d.legenda ? `<div style="display:flex;flex-direction:column;gap:12px">${lista(d.legenda).map(linha).join('')}</div>` : ''}</div>`;
  },

  // Meme de comparação (eu antes x eu depois). d: titulo (texto do meme), paineis: [{rotulo, print | pilha {paginas, texto} | boneco}], lado (true = lado a lado), legenda
  meme: (d, ctx) => {
    const a = areaStory(ctx, d), larg = ctx.W - 2 * a.l, lado = d.lado;
    const pilha = (p, pw) => `<div style="position:relative;width:${pw}px;height:${p.altura || 420}px;background:${p.fundo || '#EDEBE6'};overflow:hidden">
      ${Array.from({ length: 7 }, (_, i) => `<div style="position:absolute;left:${pw * .18 + i * 6}px;top:${40 + i * 14}px;width:${pw * .58}px;height:${(p.altura || 420) * .78}px;background:#fff;border:1.5px solid #CFCBC2;transform:rotate(${(i % 3 - 1) * 2.4}deg);box-shadow:0 2px 4px rgba(0,0,0,.08)">${i === 6 ? `<div style="padding:22px 20px;${AR};font-size:16px;line-height:1.5;color:#999">${'████ ██████ ███ ████████ ██ █████ ███████ ███ ██████ ████ ███████ ██ ████ ██████ ███ █████ ████████ ███ ██ ██████ ████ ███████ ██████ ██ ████ ███ █████████ ████ ███ ███████ ██████ ████ ███ █████ ██ ████████'}</div>` : ''}</div>`).join('')}
      ${p.paginas ? `<div style="position:absolute;right:18px;bottom:16px;background:#3C3C43;color:#fff;border-radius:14px;padding:8px 18px;${IG};font-weight:600;font-size:28px">${ctx.esc(ctx.sub(p.paginas))}</div>` : ''}</div>`;
    const painel = (p, _, __, pw = p.largura || (lado ? (larg - 24) / 2 : larg)) => `<div style="width:${pw}px">
      <div style="${AR};font-weight:700;font-size:${p.px || 38}px;line-height:1.15;color:#000;margin-bottom:14px">${ctx.r(p.rotulo, '#E3171B', '#000')}</div>
      <div style="border:3px solid #000;line-height:0">${p.pilha ? pilha(p.pilha, pw - 6) : p.boneco ? `<div style="background:${p.fundo || '#F2F2F2'};height:${p.altura || 420}px;display:flex;align-items:flex-end;justify-content:center"><img src="${ctx.boneco(p.boneco)}" style="height:${(p.altura || 420) - 20}px"></div>` : recorte(p.print, ctx, pw - 6).html}</div></div>`;
    return `<div style="position:absolute;inset:0;background:${d.fundo || '#fff'}"></div>
    <div style="position:absolute;left:${a.l}px;right:${a.l}px;top:${a.t}px;bottom:${a.b}px;display:flex;flex-direction:column;justify-content:${d.distribui || 'center'};gap:${d.gap ?? 34}px">
      <div style="${AR};font-size:${d.ts || 56}px;line-height:1.18;color:#000">${ctx.r(d.titulo, '#E3171B', '#000')}</div>
      <div style="display:flex;flex-direction:${lado ? 'row' : 'column'};gap:${lado ? 24 : 30}px;align-items:flex-start">${lista(d.paineis).map(painel).join('')}</div>
      ${d.legenda ? `<div style="${AR};font-weight:700;font-size:${d.pl || 44}px;line-height:1.2;color:#000">${ctx.r(d.legenda, '#E3171B', '#E3171B')}</div>` : ''}</div>`;
  },

  // App Arquivos (iOS) com a pasta do pack: uma miniatura por disciplina (primeiro mapa), nome e nº de páginas.
  // d: pasta (título), prefixos (lista de pastas a mostrar; padrão: todas do pack), colunas, acima/abaixo (texto nativo)
  arquivos: (d, ctx) => {
    const st = ctx.st, a = areaStory(ctx, d);
    const pastas = d.prefixos || Object.keys(ctx.pack.materias || {});
    const cols = d.colunas || 3, larg = ctx.W - 2 * 40, cw = (larg - (cols - 1) * 26) / cols;
    const cel = p => {
      const ms = ctx.listaMapas(p + '__'), nome = ctx.pack.materias[p]?.nome || p;
      const rc = recorte({ mapa: ms[d.miniatura?.[p] ?? 0] || ms[0], regiao: 'inteiro' }, ctx, cw - 20);
      return `<div style="width:${cw}px;text-align:center">
        <div style="display:inline-block;padding:0;border:1.5px solid #D1D1D6;border-radius:10px;overflow:hidden;line-height:0;box-shadow:0 4px 10px rgba(0,0,0,.08)">${rc.html}</div>
        <div style="${IG};font-weight:600;font-size:${d.pn || 27}px;line-height:1.2;color:#1C1C1E;margin-top:12px">${ctx.esc(nome)}</div>
        <div style="${IG};font-size:${d.pp || 24}px;color:#8E8E93;margin-top:4px">${ms.length} mapas · PDF</div></div>`;
    };
    return `<div style="position:absolute;inset:0;background:#fff"></div>
    <div style="position:absolute;left:0;right:0;top:${st ? 240 : 0}px">${st ? '' : statusBar('#000', 28)}
      <div style="display:flex;justify-content:space-between;align-items:center;padding:${st ? 16 : 4}px 40px 0;${IG};font-size:36px;color:#0A84FF"><span style="display:flex;align-items:center;gap:8px"><svg width="26" height="40" viewBox="0 0 12 20"><path d="M10 2L2 10l8 8" fill="none" stroke="#0A84FF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${ctx.esc(d.voltar || 'Downloads')}</span><span style="display:flex;gap:30px"><svg width="44" height="44" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="#0A84FF" stroke-width="1.8"/><circle cx="7.5" cy="12" r="1.4" fill="#0A84FF"/><circle cx="12" cy="12" r="1.4" fill="#0A84FF"/><circle cx="16.5" cy="12" r="1.4" fill="#0A84FF"/></svg></span></div>
      <div style="padding:14px 40px 0;${IG};font-weight:800;font-size:${d.ts || 64}px;line-height:1.1;color:#000">${ctx.r(d.pasta, '#0A84FF', '#000')}</div>
      <div style="padding:6px 40px 0;${IG};font-size:28px;color:#8E8E93">${ctx.esc(ctx.sub(d.info || ''))}</div>
      <div style="display:flex;flex-wrap:wrap;gap:30px 26px;padding:30px 40px 0">${pastas.map(cel).join('')}</div></div>
    ${d.abaixo ? `<div style="position:absolute;left:${a.l}px;right:${a.l}px;bottom:${a.b}px;display:flex;flex-direction:column;gap:16px">${lista(d.abaixo).map(b => b.tipo ? figurinha(b, ctx) : texto({ estilo: 'classico', px: 48, ...b }, ctx)).join('')}</div>` : ''}`;
  },
};
