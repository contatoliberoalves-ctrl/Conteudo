// Família "autoral" dos criativos dos Mapas do Edital PC PE (Agente e Escrivão): peças que não estão nos 30 modelos,
// pensadas para o público policial e para Pernambuco (boletim, quadro de investigação, cordel, agente × escrivão…).
// Textos em kits/criativos/mapas-pc-pe-autoral.json; aqui só o desenho. Cores de fatos.cores, como nas outras famílias.
// Os ajudantes (recorte do mapa, pé, texto) são exportados e reaproveitados pelos autorais de pp-pe e unificado-ma.
import { REG } from './nativo.mjs';
import * as TEX from '../kits/tema.mjs';
const { xilo } = TEX;
// textura do tema: fatos.cores.textura (nome exportado em kits/tema.mjs); sem ela, xilogravura
export const padraoDe = c => (c.textura && typeof TEX[c.textura] === 'function' ? TEX[c.textura] : xilo);

const BW = 1400, BH = 990;
export const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);

// fontes: T título, X texto, M rótulo, D datilografia, H mão, S slab
export const F = c => ({
  T: `font-family:${c.fTitulo};font-weight:900`,
  X: `font-family:${c.fTexto}`,
  M: `font-family:${c.fRotulo};font-weight:700;letter-spacing:.08em;text-transform:uppercase`,
  D: `font-family:'Special Elite','Courier New',monospace`,
  H: `font-family:'Caveat',cursive;font-weight:700`,
  S: `font-family:'Alfa Slab One',serif`,
});

// recorte do mapa: caixa [x, y, w, h] na prévia 1400×990 (ou regiao de REG), largura em px
export function corte(ctx, mapa, caixa, largura, { filtro = '', raio = 0, sombra = true, borda = '' } = {}) {
  const [x, y, w, h] = Array.isArray(caixa) ? caixa : REG[caixa || 'inteiro'];
  const s = largura / w, alt = Math.round(h * s);
  return `<div style="position:relative;width:${largura}px;height:${alt}px;overflow:hidden;background:#fff;border-radius:${raio}px;${sombra ? 'box-shadow:0 18px 44px rgba(0,0,0,.30);' : ''}${borda}">
    <img src="${ctx.mapa(mapa)}" style="position:absolute;width:${BW * s}px;height:${BH * s}px;left:${-x * s}px;top:${-y * s}px;max-width:none;${filtro ? `filter:${filtro};` : ''}"></div>`;
}
export const altCorte = (caixa, largura) => { const [, , w, h] = Array.isArray(caixa) ? caixa : REG[caixa || 'inteiro']; return Math.round(h * largura / w); };

// texto com marcações (\n, **negrito**, [[destaque]])
export const tx = (ctx, s, hl, b = 'inherit') => ctx.r(s, hl, b);

// área útil (stories: 250 px no topo e 330 no pé ficam livres)
export const area = ctx => ctx.st ? { top: 270, bot: 350 } : { top: 60, bot: 60 };

// pé padrão: botão + @ do perfil
export function pe(d, ctx, { cor = '#fff', mute = 'rgba(255,255,255,.6)', fundoBtn, txtBtn } = {}) {
  const c = ctx.cores, { T, M } = F(c), a = area(ctx);
  const cta = ctx.sub(d.cta ?? ctx.fatos.cta);
  return `<div style="position:absolute;left:64px;right:64px;bottom:${a.bot}px;display:flex;justify-content:space-between;align-items:center;z-index:40">
    <div style="${T};font-size:38px;letter-spacing:.02em;color:${txtBtn || c.btnTexto};background:${fundoBtn || `linear-gradient(100deg,${c.acentoClaro},${c.acentoTexto})`};padding:22px 38px;border-radius:12px;box-shadow:0 14px 36px rgba(0,0,0,.30);white-space:nowrap">${ctx.esc(cta)} →</div>
    <div style="${M};font-size:24px;color:${mute};white-space:nowrap">${ctx.esc(ctx.fatos.perfil)}</div></div>`;
}

// fundo escuro com textura do tema (padrao: função de kits/tema.mjs)
export const fundoEscuro = (c, padrao = padraoDe(c), extra = '') => `<div style="position:absolute;inset:0;background:radial-gradient(900px 700px at 100% 0%,${c.acento}44,transparent 62%),radial-gradient(800px 700px at 0% 100%,${c.lilas}40,transparent 60%),${c.fundo}"></div>
  <div style="position:absolute;inset:0;background-image:${padrao('#ffffff', .07, 110)};"></div>${extra}`;

const carimbo = (txt, cor, { px = 54, giro = -12 } = {}) => `<div style="display:inline-block;border:7px solid ${cor};color:${cor};border-radius:10px;padding:10px 26px;transform:rotate(${giro}deg);font-family:'Big Shoulders Display',sans-serif;font-weight:900;font-size:${px}px;letter-spacing:.06em;text-transform:uppercase;opacity:.88;mix-blend-mode:multiply">${txt}</div>`;
export { carimbo };

export const layouts = {
  // 1) Boletim de revisão: formulário em papel (datilografado), o mapa preso como anexo e carimbo.
  // d: numero, titulo, campos [{rot, t}], historico, anexo {mapa, caixa}, carimbo
  boletim: (d, ctx) => {
    const c = ctx.cores, { T, X, M, D } = F(c);
    const campos = lista(d.campos).map(f => `<div style="border:2px solid #2b2b2b;margin:-1px 0 0 -1px;padding:10px 16px;${f.largo ? 'grid-column:1 / -1;' : ''}">
      <div style="${M};font-size:16px;color:#6b6660;letter-spacing:.12em">${ctx.esc(f.rot)}</div>
      <div style="${D};font-size:30px;line-height:1.25;color:#1a1a1a;margin-top:4px">${tx(ctx, f.t, c.acentoTexto, '#000')}</div></div>`).join('');
    return `${fundoEscuro(c)}
    <div style="position:absolute;left:64px;right:64px;top:56px;z-index:30;display:flex;justify-content:space-between;align-items:center">${ctx.marca(30, '#fff', c.acentoClaro)}
      <div style="${M};font-size:22px;color:${c.acentoClaro};border:2px solid ${c.acentoClaro}88;padding:10px 16px;border-radius:8px">${ctx.esc(ctx.pack.padrao.concurso)}</div></div>
    <div style="position:absolute;left:54px;top:150px;width:972px;background:${c.papel};border-radius:6px;transform:rotate(-1.2deg);box-shadow:0 30px 60px rgba(0,0,0,.5);padding:34px 40px 40px;z-index:10">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:4px solid #1a1a1a;padding-bottom:14px">
        <div style="${T};font-size:76px;line-height:.9;color:#1a1a1a;text-transform:uppercase">${ctx.esc(ctx.sub(d.titulo))}</div>
        <div style="${D};font-size:28px;color:${c.acentoTexto}">Nº ${ctx.esc(ctx.sub(d.numero))}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;margin-top:18px">${campos}</div>
      <div style="margin-top:18px">
        <div style="${M};font-size:16px;color:#6b6660;letter-spacing:.12em">Histórico</div>
        <div style="${D};font-size:30px;line-height:1.4;color:#1a1a1a;margin-top:6px">${tx(ctx, d.historico, c.acentoTexto, '#000')}</div></div>
    </div>
    <div style="position:absolute;left:400px;top:${d.anexoY ?? 830}px;transform:rotate(4deg);z-index:20">
      <div style="position:absolute;left:220px;top:-26px;width:120px;height:44px;background:rgba(255,255,255,.55);transform:rotate(-4deg);z-index:2;box-shadow:0 2px 6px rgba(0,0,0,.15)"></div>
      ${corte(ctx, d.anexo.mapa, d.anexo.caixa || 'inteiro', 620, { raio: 4 })}
      <div style="${M};font-size:16px;color:#fff;margin-top:10px;letter-spacing:.12em">${ctx.esc(ctx.sub(d.anexo.rot || 'Anexo'))}</div></div>
    <div style="position:absolute;left:90px;top:${(d.anexoY ?? 830) + 120}px;z-index:25">${carimbo(ctx.esc(ctx.sub(d.carimbo)), c.acento, { px: 58, giro: -10 })}</div>
    ${pe(d, ctx)}`;
  },

  // 2) Quadro de investigação: cortiça, recortes do mapa presos com tachinha, fio vermelho e anotações à mão.
  // d: titulo, pinos [{mapa, caixa, x, y, w, giro, nota}], centro {t}, rodape
  quadro: (d, ctx) => {
    const c = ctx.cores, { T, X, H } = F(c), a = area(ctx);
    const cx = 540, cy = d.centroY ?? 1110;
    const pinos = lista(d.pinos);
    const fios = pinos.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.x + p.w / 2}" y2="${p.y + 8}" stroke="#C8102E" stroke-width="5" stroke-linecap="round"/>`).join('');
    const tacha = (x, y) => `<div style="position:absolute;left:${x - 16}px;top:${y - 16}px;width:32px;height:32px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8a8a,#C8102E 60%,#7a0010);box-shadow:0 4px 8px rgba(0,0,0,.45);z-index:20"></div>`;
    const cards = pinos.map(p => `<div style="position:absolute;left:${p.x}px;top:${p.y}px;width:${p.w}px;transform:rotate(${p.giro || 0}deg);z-index:10">
        <div style="background:#fff;padding:10px;box-shadow:0 12px 26px rgba(0,0,0,.4)">${corte(ctx, p.mapa, p.caixa || 'titulo', p.w - 20, { sombra: false })}</div>
        <div style="${H};font-size:${p.px || 40}px;line-height:1.05;color:#fff;margin-top:8px;text-shadow:0 2px 6px rgba(0,0,0,.6)">${ctx.esc(ctx.sub(p.nota))}</div></div>${tacha(p.x + p.w / 2, p.y + 8)}`).join('');
    return `<div style="position:absolute;inset:0;background:radial-gradient(circle at 30% 20%,#b98a5a,#8a5f37 70%),#8a5f37"></div>
      <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(0,0,0,.18) 1.5px,transparent 1.6px),radial-gradient(rgba(255,255,255,.12) 1px,transparent 1.2px);background-size:14px 14px,22px 22px;background-position:0 0,7px 9px"></div>
      <div style="position:absolute;inset:0;box-shadow:inset 0 0 160px rgba(0,0,0,.55)"></div>
      <div style="position:absolute;left:64px;right:64px;top:${a.top}px;z-index:30;background:${c.fundo};padding:26px 32px;transform:rotate(-1deg);box-shadow:0 14px 30px rgba(0,0,0,.4)">
        <div style="${T};font-size:76px;line-height:.95;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <svg style="position:absolute;inset:0;z-index:8" width="1080" height="${ctx.H}">${fios}</svg>
      ${cards}
      <div style="position:absolute;left:${cx - 190}px;top:${cy - 90}px;width:380px;background:#FFF27A;padding:26px 24px;transform:rotate(2deg);box-shadow:0 14px 28px rgba(0,0,0,.4);z-index:15;text-align:center">
        <div style="${H};font-size:52px;line-height:1;color:#1a1a1a">${tx(ctx, d.centro, '#C8102E', '#000')}</div></div>
      ${tacha(cx, cy - 84)}
      ${d.rodape ? `<div style="position:absolute;left:64px;right:64px;bottom:${a.bot + 120}px;z-index:30;text-align:center">
        <span style="${X};font-weight:700;font-size:38px;line-height:1.4;background:#fff;color:#111;padding:6px 16px;box-decoration-break:clone;-webkit-box-decoration-break:clone">${tx(ctx, d.rodape, c.acentoTexto, '#000')}</span></div>` : ''}
      ${pe(d, ctx)}`;
  },

  // 3) Plano de semanas: tabela das semanas até a prova, uma matéria por semana, com o número de mapas.
  // d: kicker, titulo, semanas [{s, datas, t, n, p1}], nota
  semanas: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const sem = lista(d.semanas), max = Math.max(...sem.map(s => +s.n));
    const linhas = sem.map((s, i) => `<div style="display:grid;grid-template-columns:90px 190px 1fr 230px;align-items:center;gap:16px;height:66px;border-bottom:2px solid ${c.borda}">
      <div style="${T};font-size:44px;color:${s.p1 ? c.acentoTexto : c.cinza}">S${i + 1}</div>
      <div style="${M};font-size:18px;color:${c.cinza};letter-spacing:.04em">${ctx.esc(s.datas)}</div>
      <div style="${X};font-weight:700;font-size:28px;color:${c.tinta};white-space:nowrap">${ctx.esc(s.t)}</div>
      <div style="display:flex;align-items:center;gap:12px"><div style="height:26px;width:${(s.n / max) * 160}px;border-radius:5px;background:${s.p1 ? c.acento : c.lilas}"></div><span style="${T};font-size:34px;color:${c.tinta}">${ctx.esc(s.n)}</span></div></div>`).join('');
    return `<div style="position:absolute;inset:0;background:${c.papel}"></div>
      <div style="position:absolute;inset:0;background-image:${padraoDe(c)(c.tinta, .05, 110)}"></div>
      <div style="position:absolute;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center">${ctx.marca(30, c.tinta, c.acentoTexto)}<div style="${M};font-size:22px;color:${c.acentoTexto}">${ctx.esc(ctx.sub(d.kicker))}</div></div>
      <div style="position:absolute;left:64px;right:64px;top:150px">
        <div style="${T};font-size:86px;line-height:.95;color:${c.tinta};text-transform:uppercase">${tx(ctx, d.titulo, c.acentoTexto, c.tinta)}</div>
        <div style="${X};font-weight:500;font-size:30px;line-height:1.3;color:${c.corpo};margin-top:18px">${tx(ctx, d.sub, c.acentoTexto, c.tinta)}</div></div>
      <div style="position:absolute;left:64px;right:64px;top:${d.tabelaY ?? 470}px;border-top:4px solid ${c.tinta}">${linhas}
        <div style="display:flex;gap:28px;margin-top:16px;${M};font-size:18px;color:${c.cinza}">
          <span style="display:flex;gap:10px;align-items:center"><i style="width:20px;height:20px;border-radius:4px;background:${c.acento}"></i>${ctx.esc(d.legenda?.p1 ?? 'P1 · Noções de Direito')}</span>
          <span style="display:flex;gap:10px;align-items:center"><i style="width:20px;height:20px;border-radius:4px;background:${c.lilas}"></i>${ctx.esc(d.legenda?.p2 ?? 'P2 · Específicos')}</span></div></div>
      ${pe(d, ctx, { cor: c.tinta, mute: c.cinza })}`;
  },

  // 4) Desafio: 3 afirmações no estilo da banca, gabarito de cabeça para baixo no pé.
  // d: titulo, itens [{materia, t}], gabarito (texto), print {mapa, caixa}
  desafio: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const itens = lista(d.itens).map((it, i) => `<div style="display:flex;gap:22px;align-items:flex-start;background:#fff;border-radius:22px;padding:22px 26px;box-shadow:0 14px 34px rgba(0,0,0,.28);transform:rotate(${[-1, 1, -0.6][i % 3]}deg)">
      <div style="flex:none;width:64px;height:64px;border-radius:50%;background:${c.acento};color:#fff;display:flex;align-items:center;justify-content:center;${T};font-size:42px">${i + 1}</div>
      <div><div style="${M};font-size:18px;color:${c.acentoTexto}">${ctx.esc(it.materia)}</div>
      <div style="${X};font-weight:600;font-size:31px;line-height:1.26;color:#151515;margin-top:4px">${tx(ctx, it.t, c.acentoTexto, '#000')}</div>
      <div style="display:flex;gap:12px;margin-top:12px">${['Certo', 'Errado'].map(o => `<span style="${X};font-weight:800;font-size:23px;border:3px solid #ddd;border-radius:12px;padding:5px 18px;color:#555">${o}</span>`).join('')}</div></div></div>`).join('');
    return `${fundoEscuro(c)}
      <div style="position:absolute;left:64px;right:64px;top:${a.top}px;z-index:10">
        <div style="${M};font-size:24px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker))}</div>
        <div style="${T};font-size:96px;line-height:.92;color:#fff;text-transform:uppercase;margin-top:14px">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;left:56px;right:56px;top:${a.top + 250}px;display:flex;flex-direction:column;gap:22px;z-index:10">${itens}</div>
      <div style="position:absolute;left:64px;right:64px;bottom:${a.bot + 130}px;z-index:10;text-align:center">
        <div style="${M};font-size:20px;color:rgba(255,255,255,.55);margin-bottom:12px">Gabarito (vire o celular)</div>
        <div style="display:inline-block;transform:rotate(180deg);${X};font-weight:700;font-size:27px;line-height:1.32;color:#fff;background:rgba(255,255,255,.10);border:2px dashed rgba(255,255,255,.35);border-radius:16px;padding:14px 22px;text-align:left">${tx(ctx, d.gabarito, c.acentoClaro, '#fff')}</div></div>
      ${pe(d, ctx)}`;
  },

  // 5) Edital × mapa: o item do edital (lista datilografada) e a página do mapa que cobre esse item.
  // d: kicker, titulo, edital {rot, itens}, mapa, legenda
  editalMapa: (d, ctx) => {
    const c = ctx.cores, { T, X, M, D } = F(c);
    const itens = lista(d.edital.itens).map((s, i) => `<div style="display:flex;gap:14px;${D};font-size:26px;line-height:1.3;color:${i === (d.edital.marca ?? 0) ? '#111' : '#555'}">
      <span style="flex:none">${i + 1}.</span><span style="${i === (d.edital.marca ?? 0) ? `background:linear-gradient(transparent 55%,#FFE14D 55%)` : ''}">${ctx.esc(ctx.sub(s))}</span></div>`).join('');
    return `${fundoEscuro(c)}
      <div style="position:absolute;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center;z-index:30">${ctx.marca(30, '#fff', c.acentoClaro)}<div style="${M};font-size:22px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker))}</div></div>
      <div style="position:absolute;left:64px;right:64px;top:150px;z-index:10">
        <div style="${T};font-size:84px;line-height:.94;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;left:64px;top:370px;width:560px;background:${c.papel};padding:26px 30px 30px;transform:rotate(-2deg);box-shadow:0 20px 40px rgba(0,0,0,.45);z-index:12">
        <div style="${M};font-size:18px;color:${c.acentoTexto};border-bottom:2px solid ${c.borda};padding-bottom:10px;margin-bottom:14px">${ctx.esc(ctx.sub(d.edital.rot))}</div>
        <div style="display:flex;flex-direction:column;gap:10px">${itens}</div></div>
      <svg style="position:absolute;left:${d.setaX ?? 620}px;top:${d.setaY ?? 500}px;z-index:13" width="200" height="200" viewBox="0 0 200 200"><path d="M20 30 C 110 20, 160 70, 150 150" fill="none" stroke="${c.acentoClaro}" stroke-width="10" stroke-linecap="round"/><path d="M118 128 L 150 160 L 176 120" fill="none" stroke="${c.acentoClaro}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div style="position:absolute;left:330px;top:${d.mapaY ?? 690}px;transform:rotate(2.5deg);z-index:14">${corte(ctx, d.mapa, 'inteiro', 660, { raio: 8 })}</div>
      <div style="position:absolute;left:64px;top:${(d.mapaY ?? 690) + (d.legendaDy ?? 330)}px;width:240px;z-index:15;${X};font-weight:700;font-size:28px;line-height:1.25;color:#fff">${tx(ctx, d.legenda, c.acentoClaro, '#fff')}</div>
      ${pe(d, ctx)}`;
  },

  // 6) Dois cargos lado a lado (ex.: Agente × Escrivão), com o recorte do mapa da matéria exclusiva de cada um.
  // d: titulo, lados [{nome, linhas [..], mapa, rot}], faixa, sub
  doisLados: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const lados = lista(d.lados).map((l, i) => `<div style="background:${i ? c.fundo2 : 'rgba(255,255,255,.05)'};border:2px solid ${i ? c.acento + '88' : 'rgba(255,255,255,.14)'};border-radius:20px;padding:30px 26px;display:flex;flex-direction:column;gap:14px">
      <div style="${T};font-size:70px;line-height:.9;color:${i ? c.acentoClaro : '#fff'};text-transform:uppercase">${ctx.esc(l.nome)}</div>
      ${lista(l.linhas).map(s => `<div style="${X};font-weight:500;font-size:28px;line-height:1.28;color:rgba(255,255,255,.88)">${tx(ctx, s, c.acentoClaro, '#fff')}</div>`).join('')}
      <div style="margin-top:8px">${corte(ctx, l.mapa, l.caixa || 'inteiro', 410, { raio: 8 })}</div>
      <div style="${M};font-size:17px;color:rgba(255,255,255,.6)">${ctx.esc(ctx.sub(l.rot))}</div></div>`).join('');
    return `${fundoEscuro(c)}
      <div style="position:absolute;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center;z-index:30">${ctx.marca(30, '#fff', c.acentoClaro)}<div style="${M};font-size:22px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker))}</div></div>
      <div style="position:absolute;left:64px;right:64px;top:150px;z-index:10">
        <div style="${T};font-size:82px;line-height:.94;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;left:56px;right:56px;top:${d.ladosY ?? 360}px;display:grid;grid-template-columns:1fr 1fr;gap:24px;z-index:10">${lados}</div>
      <div style="position:absolute;left:56px;right:56px;top:${d.faixaY ?? 1060}px;z-index:12;background:${c.papel};border-radius:14px;padding:20px 26px;text-align:center;${X};font-weight:800;font-size:31px;line-height:1.25;color:${c.tinta}">${tx(ctx, d.faixa, c.acentoTexto, c.tinta)}</div>
      ${pe(d, ctx)}`;
  },

  // 7) Capa de cordel: folheto em papel com borda, título em letra de tipo de madeira, xilogravura (o mapa em alto contraste) e sextilha.
  // d: titulo, autor, mapa, caixa, versos [..], selo
  cordel: (d, ctx) => {
    const c = ctx.cores, { T, X, M, S } = F(c);
    const versos = lista(d.versos).map(v => `<div>${ctx.esc(v)}</div>`).join('');
    return `${fundoEscuro(c)}
      <div style="position:absolute;left:100px;top:70px;width:880px;height:1090px;background:#EFE2C6;transform:rotate(-1.5deg);box-shadow:0 30px 60px rgba(0,0,0,.55);padding:30px;z-index:10">
        <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(90,60,20,.10) 1px,transparent 1.4px);background-size:9px 9px"></div>
        <div style="position:relative;height:100%;border:6px solid #1a1410;outline:2px solid #1a1410;outline-offset:-16px;padding:36px 40px;display:flex;flex-direction:column;align-items:center;text-align:center">
          <div style="${S};font-size:${d.ts || 64}px;line-height:1.02;color:#1a1410;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoTexto, '#1a1410')}</div>
          ${d.boneco ? `<div style="margin:22px 0 18px;width:560px;height:${d.figH ?? 380}px;border:5px solid #1a1410;background:#EFE2C6;display:flex;align-items:flex-end;justify-content:center;gap:10px;overflow:hidden;position:relative">
            <div style="position:absolute;inset:0;background-image:repeating-linear-gradient(-28deg,transparent 0 13px,rgba(26,20,16,.16) 13px 15px)"></div>
            ${lista(d.boneco).map(n => `<img src="${ctx.boneco(n)}" style="position:relative;height:${(d.figH ?? 380) - 20}px;filter:grayscale(1) contrast(4) brightness(1.15);mix-blend-mode:multiply">`).join('')}</div>`
            : `<div style="margin:26px 0 22px;border:5px solid #1a1410;line-height:0">${corte(ctx, d.mapa, d.caixa || 'cima', 640, { filtro: 'grayscale(1) contrast(2.4) brightness(1.08)', sombra: false })}</div>`}
          <div style="${X};font-weight:600;font-style:italic;font-size:32px;line-height:1.36;color:#1a1410">${versos}</div>
          <div style="margin-top:auto;${M};font-size:18px;color:#1a1410;letter-spacing:.2em">${ctx.esc(ctx.sub(d.autor))}</div></div></div>
      <div style="position:absolute;right:70px;top:${d.seloY ?? 1010}px;z-index:20;transform:rotate(8deg);background:${c.acento};color:#fff;border-radius:50%;width:230px;height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 16px 34px rgba(0,0,0,.45);text-align:center">
        <div style="${T};font-size:30px;line-height:1">${ctx.esc(ctx.sub(d.selo.a))}</div><div style="${T};font-size:70px;line-height:.95">${ctx.esc(ctx.sub(d.selo.b))}</div><div style="${M};font-size:16px;margin-top:4px">${ctx.esc(ctx.sub(d.selo.c))}</div></div>
      ${pe(d, ctx)}`;
  },

  // 8) Checklist "Para fixar": itens tirados dos quadros Para fixar dos mapas, alguns marcados, e o recorte de um quadro real.
  // d: titulo, itens [{materia, t, ok}], print {mapa, caixa}, texto
  checklist: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const caixa = ok => `<span style="flex:none;width:46px;height:46px;border-radius:10px;border:4px solid ${ok ? c.acento : '#bbb'};background:${ok ? c.acento : '#fff'};display:flex;align-items:center;justify-content:center;color:#fff;font-size:32px;font-weight:900">${ok ? '✓' : ''}</span>`;
    const itens = lista(d.itens).map(it => `<div style="display:flex;gap:20px;align-items:center;padding:14px 0;border-bottom:2px solid #eee">
      ${caixa(it.ok)}<div><div style="${X};font-weight:700;font-size:32px;line-height:1.2;color:#151515;${it.ok ? 'text-decoration:line-through;text-decoration-color:#999;color:#777' : ''}">${ctx.esc(it.t)}</div>
      <div style="${M};font-size:16px;color:${c.acentoTexto};margin-top:4px">${ctx.esc(it.materia)}</div></div></div>`).join('');
    return `${fundoEscuro(c)}
      <div style="position:absolute;left:64px;right:64px;top:${a.top}px;z-index:10">
        <div style="${T};font-size:100px;line-height:.92;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;left:56px;right:56px;top:${a.top + 230}px;background:#fff;border-radius:26px;padding:16px 34px 22px;box-shadow:0 20px 44px rgba(0,0,0,.4);z-index:10">${itens}</div>
      <div style="position:absolute;left:0;right:0;top:${d.printY ?? 1180}px;display:flex;flex-direction:column;align-items:center;gap:18px;z-index:12">
        <div style="${X};font-weight:700;font-size:34px;color:#fff;text-align:center;line-height:1.3">${tx(ctx, d.texto, c.acentoClaro, '#fff')}</div>
        <div style="transform:rotate(-1.5deg)">${corte(ctx, d.print.mapa, d.print.caixa || 'fixar', 960, { raio: 10 })}</div></div>
      ${pe(d, ctx)}`;
  },

  // 9) Interrogatório: sala escura com luz de cima e o Passo mental do mapa (as perguntas que resolvem a questão).
  // d: kicker, titulo, mapa, caixa, legenda
  interrogatorio: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    return `<div style="position:absolute;inset:0;background:#0b0b0d"></div>
      <div style="position:absolute;left:50%;top:${a.top - 60}px;width:1500px;height:1500px;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(255,236,190,.30),rgba(255,236,190,.08) 55%,transparent 75%)" data-livre></div>
      <div style="position:absolute;left:50%;top:${a.top - 40}px;transform:translateX(-50%);width:180px;height:60px;border-radius:0 0 90px 90px;background:#2a2a2e;box-shadow:0 30px 80px rgba(255,236,190,.5)"></div>
      <div style="position:absolute;left:64px;right:64px;top:${a.top + 60}px;text-align:center;z-index:10">
        <div style="${M};font-size:24px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker))}</div>
        <div style="${T};font-size:104px;line-height:.92;color:#fff;text-transform:uppercase;margin-top:16px">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;left:0;right:0;top:${d.printY ?? 760}px;display:flex;justify-content:center;z-index:10"><div style="transform:rotate(-1deg)">${corte(ctx, d.mapa, d.caixa || 'passo', 940, { raio: 16 })}</div></div>
      <div style="position:absolute;left:80px;right:80px;top:${(d.printY ?? 760) + altCorte(d.caixa || 'passo', 940) + 50}px;text-align:center;${X};font-weight:600;font-size:36px;line-height:1.35;color:rgba(255,255,255,.88);z-index:10">${tx(ctx, d.legenda, c.acentoClaro, '#fff')}</div>
      ${pe(d, ctx)}`;
  },

  // 10) Números do concurso: blocos de número grande + rótulo, sobre a textura do tema.
  // d: titulo, numeros [{n, t, destaque}], mapa
  numeros: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const nums = lista(d.numeros).map(n => `<div style="display:flex;align-items:center;gap:26px;padding:16px 0;border-bottom:2px solid rgba(255,255,255,.12)">
      <div style="${T};font-size:${n.px || 120}px;line-height:.9;color:${n.destaque ? c.acentoClaro : '#fff'};flex:none;min-width:${d.colN ?? 330}px">${ctx.esc(ctx.sub(n.n))}</div>
      <div style="${X};font-weight:600;font-size:32px;line-height:1.25;color:rgba(255,255,255,.85)">${tx(ctx, n.t, c.acentoClaro, '#fff')}</div></div>`).join('');
    return `${fundoEscuro(c)}
      <div style="position:absolute;left:64px;right:64px;top:${a.top}px;display:flex;justify-content:space-between;align-items:center;z-index:30">${ctx.marca(30, '#fff', c.acentoClaro)}<div style="${M};font-size:22px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker))}</div></div>
      <div style="position:absolute;left:64px;right:64px;top:${a.top + 110}px;z-index:10">
        <div style="${T};font-size:100px;line-height:.92;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div>
        <div style="margin-top:30px;border-top:4px solid ${c.acento}">${nums}</div></div>
      ${d.mapa ? `<div style="position:absolute;right:-40px;top:${d.mapaY ?? 1160}px;transform:rotate(-7deg);z-index:5" data-livre>${corte(ctx, d.mapa, 'inteiro', d.mapaW ?? 440, { raio: 8 })}</div>` : ''}
      ${pe(d, ctx)}`;
  },

  // 11) Casos em lugares: recortes do "Exemplo do Líbero" de vários mapas, com etiqueta da cidade.
  // d: kicker, titulo, casos [{mapa, cidade, caixa}], sub
  casos: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const casos = lista(d.casos).map((k, i) => `<div style="position:absolute;left:${i % 2 ? 1080 - 64 - (d.largura ?? 560) : 64}px;top:${(d.casosY ?? 420) + i * (d.passo ?? 260)}px;transform:rotate(${[-2, 1.5, -1][i % 3]}deg);z-index:${10 + i}">
      ${corte(ctx, k.mapa, k.caixa || 'exemplo', d.largura ?? 690, { raio: 14 })}
      <div style="position:absolute;right:-12px;top:-26px;background:${c.acento};color:#fff;${M};font-size:24px;padding:10px 18px;border-radius:8px;box-shadow:0 8px 18px rgba(0,0,0,.35);display:flex;align-items:center;gap:10px"><svg width="22" height="28" viewBox="0 0 22 28"><path d="M11 27C11 27 2 16 2 10a9 9 0 0 1 18 0c0 6-9 17-9 17z" fill="#fff"/><circle cx="11" cy="10" r="3.6" fill="${c.acento}"/></svg>${ctx.esc(k.cidade)}</div></div>`).join('');
    return `${fundoEscuro(c)}
      <div style="position:absolute;left:64px;right:64px;top:${ctx.st ? area(ctx).top : 56}px;display:flex;justify-content:space-between;align-items:center;z-index:30">${ctx.marca(30, '#fff', c.acentoClaro)}<div style="${M};font-size:22px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker))}</div></div>
      <div style="position:absolute;left:64px;right:64px;top:${ctx.st ? area(ctx).top + 90 : 150}px;z-index:10">
        <div style="${T};font-size:88px;line-height:.94;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div>
        <div style="${X};font-weight:500;font-size:30px;line-height:1.3;color:rgba(255,255,255,.82);margin-top:16px;max-width:900px">${tx(ctx, d.sub, c.acentoClaro, '#fff')}</div></div>
      ${casos}
      ${pe(d, ctx)}`;
  },
};
