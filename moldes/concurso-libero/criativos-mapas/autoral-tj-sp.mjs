// Criativos autorais dos Mapas do Edital TJSP Escrevente (Vunesp): peças que não existem nos 30 modelos,
// pensadas para quem vai trabalhar num cartório judicial: capa de autos, certidão, despacho, pauta de audiências,
// índice remissivo (do artigo ao mapa), régua da nota, plano de semanas, pódio, desafio C/E, edital × mapa e carimbo.
// Textos no JSON (kits/criativos/mapas-tj-sp-autoral.json); cores e fontes de fatos.cores.
// Os auxiliares (exportados em `aux`) servem também aos autorais de outros concursos.
import fs from 'node:fs';

const PROP = 2480 / 3508, BW = 1400, BH = 990;
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);

// ---------- auxiliares
const F = c => ({
  T: `font-family:${c.fTitulo};font-weight:800;letter-spacing:-.03em`,
  X: `font-family:${c.fTexto}`,
  M: `font-family:${c.fRotulo};font-weight:700;letter-spacing:.08em;text-transform:uppercase`,
  MAO: "font-family:'Caveat',cursive;font-weight:700",
  MAQ: "font-family:'Courier Prime','Courier New',monospace",
});
const sombra = 'box-shadow:0 2px 0 rgba(0,0,0,.04),0 30px 60px -12px rgba(10,6,4,.55),0 12px 24px -8px rgba(10,6,4,.35)';
// página inteira do mapa
const folha = (src, w, estilo = '') => `<div style="width:${w}px;height:${Math.round(w * PROP)}px;border-radius:${Math.max(6, Math.round(w / 90))}px;overflow:hidden;background:#fff;${sombra};${estilo}"><img src="${src}" style="width:100%;height:100%;display:block"></div>`;
// miniatura (JPG da pasta mini quando existe)
const mini = (ctx, nome) => { const f = ctx.mapa(nome), j = f.replace('/png/', '/mini/').replace(/\.png$/, '.jpg'); return fs.existsSync(j.replace('file://', '')) ? j : f; };
// recorte em px da prévia 1400×990: caixa [x, y, w, h], largura final w
const corte = (src, caixa, w, estilo = '') => {
  const [x, y, cw, ch] = caixa, s = w / cw, h = Math.round(ch * s);
  return `<div style="width:${w}px;height:${h}px;overflow:hidden;position:relative;background:#fff;${estilo}"><img src="${src}" style="position:absolute;width:${BW * s}px;height:${BH * s}px;left:${-x * s}px;top:${-y * s}px;max-width:none"></div>`;
};
const REG = { titulo: [300, 78, 960, 150], frase: [30, 232, 370, 212], fluxo: [398, 222, 600, 222], banca: [998, 238, 382, 214], card1: [30, 450, 335, 268], card2: [365, 450, 335, 268], card3: [700, 450, 335, 268], card4: [1035, 450, 335, 268], comoCai: [30, 766, 335, 166], exemplo: [365, 766, 335, 166], pegadinha: [700, 766, 335, 166], passo: [1035, 766, 335, 166], cima: [0, 0, 1400, 450], meio: [20, 445, 1360, 330] };
const caixaDe = o => Array.isArray(o.caixa) ? o.caixa : REG[o.regiao || 'banca'];
const diasAte = iso => Math.max(0, Math.ceil((new Date(iso + 'T13:00:00-03:00') - new Date()) / 864e5));

// área útil: stories têm 250 px livres no topo e 330 no pé
const area = ctx => ctx.st ? { t: 270, b: 350 } : { t: 56, b: 56 };
const topo = (ctx, cor, hl, tag) => {
  const { M } = F(ctx.cores), y = ctx.st ? 262 : 56;
  return `<div style="position:absolute;left:64px;right:64px;top:${y}px;display:flex;justify-content:space-between;align-items:center;z-index:40">
    ${ctx.marca(30, cor, hl)}
    ${tag ? `<div style="${M};font-size:22px;color:${hl};border:2px solid ${hl};opacity:.95;padding:10px 16px;border-radius:8px">${ctx.esc(ctx.sub(tag))}</div>` : ''}</div>`;
};
const botao = (ctx, d, { claro = false, centro = false } = {}) => {
  const c = ctx.cores, { T, M } = F(c), y = ctx.st ? 356 : 56;
  const cta = ctx.sub(d.cta ?? ctx.fatos.cta), nota = ctx.sub(d.ctaNota ?? ctx.fatos.perfil);
  return `<div style="position:absolute;left:64px;right:64px;bottom:${y}px;display:flex;align-items:center;justify-content:${centro ? 'center' : 'space-between'};gap:28px;z-index:40">
    <div style="${T};font-weight:700;letter-spacing:-.02em;font-size:36px;color:${c.btnTexto};background:${c.acentoClaro};padding:24px 38px;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.28);white-space:nowrap">${ctx.esc(cta)} <span style="margin-left:6px">→</span></div>
    ${nota && !centro ? `<div style="${M};font-size:24px;color:${claro ? c.cinza : 'rgba(255,255,255,.6)'};white-space:nowrap">${ctx.esc(nota)}</div>` : ''}</div>`;
};
// fundo escuro do tema com grade leve; ou papel
const fundoEscuro = c => `<div style="position:absolute;inset:0;background:radial-gradient(900px 700px at 100% 0%,${c.acento}40,transparent 62%),radial-gradient(800px 700px at 0% 100%,${c.acentoClaro}22,transparent 60%),${c.fundo}"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:54px 54px"></div>`;
const fundoPapel = c => `<div style="position:absolute;inset:0;background:radial-gradient(900px 600px at 100% 0%,${c.realce},transparent 60%),${c.papel}"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(0,0,0,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.04) 1px,transparent 1px);background-size:54px 54px"></div>`;
const titulo = (ctx, s, px, cor, hl, extra = '') => s ? `<div style="${F(ctx.cores).T};font-size:${px}px;line-height:1.02;color:${cor};${extra}">${ctx.r(s, hl, cor)}</div>` : '';
const texto = (ctx, s, px, cor, hl, extra = '') => s ? `<div style="${F(ctx.cores).X};font-weight:500;font-size:${px}px;line-height:1.34;color:${cor};${extra}">${ctx.r(s, hl, cor)}</div>` : '';
const kicker = (ctx, s, cor, extra = '') => s ? `<div style="${F(ctx.cores).M};font-size:24px;color:${cor};${extra}">${ctx.esc(ctx.sub(s))}</div>` : '';
const clipe = (cor = '#9AA3AD') => `<svg width="70" height="150" viewBox="0 0 70 150" style="display:block"><path d="M22 140 V30 a13 13 0 0 1 26 0 V118 a8 8 0 0 1 -16 0 V42" fill="none" stroke="${cor}" stroke-width="7" stroke-linecap="round"/></svg>`;
const carimbo = (ctx, { topo: t1, centro, base, sub }, px, cor, giro = -10) => {
  const { T, M } = F(ctx.cores);
  return `<div style="width:${px}px;height:${px}px;border-radius:50%;border:${px * .035}px solid ${cor};color:${cor};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(${giro}deg);position:relative;background:${ctx.cores.fundo}F2;box-shadow:0 0 0 ${px * .03}px ${ctx.cores.fundo}F2">
    <div style="position:absolute;inset:${px * .05}px;border-radius:50%;border:${px * .012}px solid ${cor}"></div>
    <div style="${M};font-size:${px * .065}px;letter-spacing:.14em">${ctx.esc(ctx.sub(t1 || ''))}</div>
    <div style="${T};font-size:${px * .3}px;line-height:.95;margin:${px * .02}px 0">${ctx.esc(ctx.sub(centro || ''))}</div>
    <div style="${M};font-size:${px * .06}px;letter-spacing:.12em">${ctx.esc(ctx.sub(sub || ''))}</div>
    <div style="${M};font-size:${px * .05}px;letter-spacing:.12em;margin-top:${px * .03}px;opacity:.85">${ctx.esc(ctx.sub(base || ''))}</div></div>`;
};
export const aux = { PROP, F, folha, mini, corte, REG, caixaDe, diasAte, area, topo, botao, fundoEscuro, fundoPapel, titulo, texto, kicker, clipe, carimbo, lista };

// ---------- layouts
export const layouts = {
  // Capa de autos (pasta de processo) com o mapa preso por clipe. d: kicker, titulo, campos [{rot, val}], carimbo, mapa
  autos: (d, ctx) => {
    const c = ctx.cores, { T, M, X, MAQ } = F(c), st = ctx.st;
    const campos = lista(d.campos).map(f => `<div style="display:grid;grid-template-columns:230px 1fr;gap:18px;padding:14px 0;border-bottom:2px dashed rgba(60,40,20,.28)">
      <div style="${M};font-size:20px;color:#7A5A36;padding-top:6px">${ctx.esc(ctx.sub(f.rot))}</div>
      <div style="${MAQ};font-weight:700;font-size:34px;line-height:1.25;color:#2A1B15">${ctx.r(f.val, c.acento, '#2A1B15')}</div></div>`).join('');
    const pastaTop = st ? 720 : 470;
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 156}px;z-index:10">${kicker(ctx, d.kicker, c.acentoClaro, 'margin-bottom:18px')}${titulo(ctx, d.titulo, d.ts ?? (st ? 96 : 80), '#fff', c.acentoClaro)}</div>
    <div data-livre style="position:absolute;left:${st ? 380 : 470}px;top:${pastaTop - 60}px;transform:rotate(7deg);z-index:4">${folha(ctx.mapa(d.mapa), st ? 640 : 600)}</div>
    <div style="position:absolute;left:52px;top:${pastaTop}px;width:${st ? 900 : 860}px;transform:rotate(-2.5deg);z-index:6">
      <div style="position:absolute;left:0;top:-38px;width:300px;height:60px;border-radius:14px 14px 0 0;background:#D9BE8E"></div>
      <div style="position:relative;background:linear-gradient(170deg,#EAD3A6,#DDBF8A);border-radius:0 18px 18px 18px;padding:40px 44px ${d.carimbo ? 110 : 40}px;box-shadow:0 40px 80px rgba(0,0,0,.5)">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:4px solid #2A1B15;padding-bottom:14px">
          <div style="${T};font-size:${st ? 54 : 50}px;color:#2A1B15;letter-spacing:-.01em">${ctx.esc(ctx.sub(d.capa || 'AUTOS'))}</div>
          <div style="${M};font-size:20px;color:#7A5A36">${ctx.esc(ctx.sub(d.numero || ''))}</div></div>
        ${campos}
        ${d.carimbo ? `<div style="position:absolute;right:30px;bottom:${st ? 40 : 26}px;transform:rotate(-12deg);${M};font-size:30px;color:${c.acento};border:5px solid ${c.acento};border-radius:10px;padding:10px 18px;opacity:.88;background:rgba(255,255,255,.12)">${ctx.esc(ctx.sub(d.carimbo))}</div>` : ''}
      </div></div>
    <div data-livre style="position:absolute;left:${st ? 400 : 470}px;top:${pastaTop - 110}px;z-index:7;transform:rotate(8deg)">${clipe()}</div>
    ${botao(ctx, d)}`;
  },

  // Certidão em papel com borda guilhochê, texto em máquina e assinatura à mão; recorte do mapa grampeado.
  // d: titulo (acima), cabecalho, texto, fecho, assinatura, local, print {mapa, regiao|caixa}
  certidao: (d, ctx) => {
    const c = ctx.cores, { T, M, X, MAQ, MAO } = F(c), st = ctx.st;
    const w = 880, topF = st ? 560 : 300;
    const borda = `repeating-linear-gradient(45deg,${c.acento}33 0 6px,transparent 6px 12px),repeating-linear-gradient(-45deg,${c.acentoTexto}22 0 6px,transparent 6px 12px)`;
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${d.titulo ? `<div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:10;text-align:center">${titulo(ctx, d.titulo, d.ts ?? (st ? 84 : 64), '#fff', c.acentoClaro)}</div>` : ''}
    <div style="position:absolute;left:${(1080 - w) / 2}px;top:${topF}px;width:${w}px;transform:rotate(-1.5deg);z-index:6;background:${borda};padding:16px;${sombra}">
      <div style="background:#FBF8F1;padding:${st ? '54px 60px 50px' : '40px 52px 36px'};border:2px solid ${c.acentoTexto}55">
        <div style="${M};font-size:20px;color:${c.acentoTexto};text-align:center">${ctx.esc(ctx.sub(d.cabecalho || ''))}</div>
        <div style="${T};font-size:${st ? 76 : 64}px;color:${c.tinta};text-align:center;letter-spacing:.06em;margin-top:10px">${ctx.esc(ctx.sub(d.doc || 'CERTIDÃO'))}</div>
        <div style="${MAQ};font-size:${st ? 32 : 29}px;line-height:1.5;color:#2B2622;margin-top:${st ? 30 : 20}px;text-align:justify">${ctx.r(d.texto, c.acentoTexto, '#111')}</div>
        ${d.fecho ? `<div style="${MAQ};font-size:${st ? 30 : 27}px;color:#2B2622;margin-top:18px">${ctx.r(d.fecho, c.acentoTexto, '#111')}</div>` : ''}
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:${st ? 40 : 20}px">
          <div style="${X};font-size:22px;color:${c.cinza}">${ctx.esc(ctx.sub(d.local || ''))}</div>
          <div style="text-align:center"><div style="${MAO};font-size:${st ? 64 : 56}px;color:#1E3C8C;line-height:1;transform:rotate(-4deg)">${ctx.esc(ctx.sub(d.assinatura || ''))}</div>
          <div style="border-top:2px solid #2B2622;${X};font-size:20px;color:${c.cinza};padding-top:6px;margin-top:4px;min-width:280px">${ctx.esc(ctx.sub(d.cargo || ''))}</div></div></div>
      </div></div>
    ${d.print ? `<div data-livre style="position:absolute;right:${st ? 40 : 34}px;top:${d.printY ?? (st ? 1160 : 960)}px;transform:rotate(5deg);z-index:9;border:8px solid #fff;${sombra}">${corte(ctx.mapa(d.print.mapa), caixaDe(d.print), d.print.largura || 420)}</div>
      <div data-livre style="position:absolute;right:${st ? 340 : 330}px;top:${(d.printY ?? (st ? 1160 : 960)) - 24}px;z-index:10;width:70px;height:16px;background:#B8BEC6;border-radius:3px;transform:rotate(5deg);box-shadow:0 2px 3px rgba(0,0,0,.3)"></div>` : ''}
    ${d.boneco ? `<img data-livre src="${ctx.boneco(d.boneco)}" style="position:absolute;left:${st ? 20 : 10}px;bottom:${st ? 420 : 120}px;height:${st ? 420 : 330}px;z-index:12;filter:drop-shadow(0 20px 30px rgba(0,0,0,.4))">` : ''}
    ${botao(ctx, d)}`;
  },

  // Despacho datilografado (story): "Vistos." + ordem + contagem de dias calculada no render + página do mapa.
  // d: cabecalho, linhas [..] (aceita {{dias}}), assinatura, data (ISO da prova), mapa
  despacho: (d, ctx) => {
    const c = ctx.cores, { T, M, X, MAQ, MAO } = F(c), st = ctx.st, a = area(ctx);
    const dias = diasAte(d.data);
    const L = s => ctx.r(String(s).replace(/\{\{dias\}\}/g, dias), c.acento, '#111');
    return `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
    <div data-livre style="position:absolute;left:120px;top:${st ? 1080 : 820}px;transform:rotate(-8deg);z-index:3">${folha(ctx.mapa(d.mapa), st ? 900 : 760)}</div>
    <div style="position:absolute;left:56px;right:56px;top:${a.t + 20}px;z-index:6;background:#FBF8F1;padding:${st ? '60px 64px' : '44px 52px'};transform:rotate(1deg);box-shadow:0 40px 90px rgba(0,0,0,.55);background-image:linear-gradient(rgba(0,0,0,.05) 1px,transparent 1px);background-size:100% 54px">
      <div style="display:flex;justify-content:space-between;align-items:center">${ctx.marca(26, '#2A1B15', c.acentoTexto)}<div style="${M};font-size:20px;color:${c.acentoTexto}">${ctx.esc(ctx.sub(d.cabecalho || ''))}</div></div>
      <div style="${T};font-size:${st ? 72 : 60}px;color:${c.tinta};margin-top:${st ? 40 : 26}px">${ctx.esc(ctx.sub(d.doc || 'DESPACHO'))}</div>
      <div style="${MAQ};font-size:${st ? 37 : 32}px;line-height:1.46;color:#1F1A16;margin-top:${st ? 26 : 16}px">${lista(d.linhas).map(s => `<p style="margin:0 0 ${st ? 22 : 14}px">${L(ctx.sub(s))}</p>`).join('')}</div>
      <div style="text-align:right;margin-top:${st ? 20 : 10}px"><span style="${MAO};font-size:${st ? 64 : 54}px;color:#1E3C8C;display:inline-block;transform:rotate(-4deg)">${ctx.esc(ctx.sub(d.assinatura || ''))}</span></div>
    </div>
    ${botao(ctx, d, { centro: true })}`;
  },

  // Pauta de audiências: tabela com horário, mapa (miniatura) e matéria. d: kicker, titulo, data, linhas [{hora, mapa, tema, materia}], nota
  pauta: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const lin = lista(d.linhas).map((l, i) => `<div style="display:grid;grid-template-columns:118px 170px 1fr;gap:22px;align-items:center;padding:16px 22px;background:${i % 2 ? '#fff' : c.realce}">
      <div style="${T};font-size:40px;color:${c.acentoTexto}">${ctx.esc(l.hora)}</div>
      <div style="border:2px solid ${c.borda};border-radius:6px;overflow:hidden;line-height:0;box-shadow:0 4px 10px rgba(0,0,0,.12)"><img src="${mini(ctx, l.mapa)}" style="width:166px;height:${Math.round(166 * PROP)}px;display:block"></div>
      <div><div style="${X};font-weight:800;font-size:31px;line-height:1.15;color:${c.tinta}">${ctx.r(l.tema, c.acento, c.tinta)}</div><div style="${M};font-size:19px;color:${c.cinza};margin-top:6px">${ctx.esc(ctx.sub(l.materia))}</div></div></div>`).join('');
    return `${fundoPapel(c)}${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:10">${kicker(ctx, d.kicker, c.acentoTexto, 'margin-bottom:16px')}${titulo(ctx, d.titulo, d.ts ?? (st ? 88 : 70), c.tinta, c.acento)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.tabelaY ?? (st ? 690 : 400)}px;z-index:10;background:#fff;border:3px solid ${c.tinta};border-radius:14px;overflow:hidden;box-shadow:0 24px 50px rgba(40,25,15,.18)">
      <div style="display:flex;justify-content:space-between;align-items:center;background:${c.tinta};padding:18px 24px;${M};font-size:22px;color:#fff"><span>${ctx.esc(ctx.sub(d.cabecalho || 'Pauta de hoje'))}</span><span style="color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.data || ''))}</span></div>
      ${lin}</div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;bottom:${st ? 470 : 160}px;z-index:10">${texto(ctx, d.nota, st ? 34 : 29, c.corpo, c.acentoTexto)}</div>` : ''}
    ${botao(ctx, d, { claro: true })}`;
  },

  // Índice remissivo: da norma do edital ao mapa. d: kicker, titulo, itens [{norma, mapa, tema, materia}], sub
  indice: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const it = lista(d.itens).map(i => `<div style="display:grid;grid-template-columns:1fr 56px 1fr;align-items:center;gap:10px;padding:${st ? 22 : 13}px 0;border-bottom:2px solid rgba(255,255,255,.1)">
      <div style="${X};font-weight:600;font-size:${st ? 31 : 26}px;line-height:1.22;color:rgba(255,255,255,.82)">${ctx.r(i.norma, c.acentoClaro, '#fff')}</div>
      <div style="text-align:center;${T};font-size:34px;color:${c.acentoClaro}">→</div>
      <div><div style="${X};font-weight:800;font-size:${st ? 32 : 27}px;line-height:1.16;color:#fff">${ctx.r(i.tema, c.acentoClaro, '#fff')}</div><div style="${M};font-size:18px;color:${c.acentoClaro};margin-top:5px">${ctx.esc(ctx.sub(i.materia))}</div></div></div>`).join('');
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:10">${kicker(ctx, d.kicker, c.acentoClaro, 'margin-bottom:16px')}${titulo(ctx, d.titulo, d.ts ?? (st ? 86 : 68), '#fff', c.acentoClaro)}
      <div style="display:grid;grid-template-columns:1fr 56px 1fr;gap:10px;margin-top:${st ? 40 : 26}px;padding-bottom:10px;border-bottom:3px solid ${c.acentoClaro};${M};font-size:19px;color:rgba(255,255,255,.6)"><span>${ctx.esc(ctx.sub(d.colA || 'No edital'))}</span><span></span><span>${ctx.esc(ctx.sub(d.colB || 'No mapa'))}</span></div>
      ${it}
      ${texto(ctx, d.sub, st ? 32 : 27, 'rgba(255,255,255,.8)', c.acentoClaro, 'margin-top:22px')}</div>
    ${botao(ctx, d)}`;
  },

  // Régua da nota: 0 a N acertos com o mínimo marcado e os mínimos por bloco. d: kicker, titulo, total, minimo, notaMin,
  // blocos [{rot, q, min}], valor (texto do acerto), mapas [2] (prints nos cartões), nota
  regua: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const tot = Number(d.total), min = Number(d.minimo), W0 = 952;
    const ticks = Array.from({ length: tot / 5 + 1 }, (_, i) => i * 5).map(v => `<div style="position:absolute;left:${v / tot * W0}px;top:0;width:3px;height:${v % 10 ? 22 : 36}px;background:${c.tinta}"></div>${v % 10 ? '' : `<div style="position:absolute;left:${v / tot * W0 - 30}px;top:42px;width:60px;text-align:center;${M};font-size:20px;color:${c.cinza}">${v}</div>`}`).join('');
    const ry = st ? 840 : 590;
    const bl = lista(d.blocos).map((b, i) => `<div style="flex:1;background:#fff;border:3px solid ${c.tinta};border-radius:14px;padding:22px 24px;box-shadow:0 14px 30px rgba(40,25,15,.14)">
      <div style="${M};font-size:20px;color:${c.cinza}">${ctx.esc(ctx.sub(b.rot))}</div>
      <div style="display:flex;align-items:baseline;gap:10px;margin-top:8px"><span style="${T};font-size:76px;color:${c.acento};line-height:1">${ctx.esc(b.min)}</span><span style="${X};font-weight:700;font-size:30px;color:${c.tinta}">de ${ctx.esc(b.q)}</span></div>
      <div style="${X};font-size:24px;color:${c.corpo};margin-top:4px">${ctx.r(b.t || 'acertos, no mínimo', c.acentoTexto, c.tinta)}</div>
      ${d.mapas?.[i] ? `<div style="margin-top:14px;border-radius:6px;overflow:hidden;border:2px solid ${c.borda};line-height:0">${corte(ctx.mapa(d.mapas[i]), REG.titulo, 410)}</div>` : ''}</div>`).join('');
    return `${fundoPapel(c)}${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:10">${kicker(ctx, d.kicker, c.acentoTexto, 'margin-bottom:16px')}${titulo(ctx, d.titulo, d.ts ?? (st ? 96 : 80), c.tinta, c.acento)}
      ${texto(ctx, d.sub, st ? 34 : 30, c.corpo, c.acentoTexto, 'margin-top:18px')}</div>
    <div style="position:absolute;left:64px;width:${W0}px;top:${ry}px;z-index:10">
      <div style="position:relative;height:64px;border-radius:12px;background:#E6DED2;overflow:hidden">
        <div style="position:absolute;left:0;top:0;bottom:0;width:${min / tot * 100}%;background:repeating-linear-gradient(-45deg,#E3171B22 0 12px,transparent 12px 24px)"></div>
        <div style="position:absolute;left:${min / tot * 100}%;top:0;bottom:0;right:0;background:linear-gradient(90deg,${c.acento},${c.acentoClaro})"></div>
        <div style="position:absolute;left:22px;top:0;bottom:0;display:flex;align-items:center;${M};font-size:20px;color:#B3261E">${ctx.esc(ctx.sub(d.foraTxt || 'fora'))}</div>
        <div style="position:absolute;right:22px;top:0;bottom:0;display:flex;align-items:center;${M};font-size:20px;color:${c.btnTexto}">${ctx.esc(ctx.sub(d.dentroTxt || 'habilitado'))}</div></div>
      <div style="position:relative;height:80px;margin-top:10px">${ticks}</div>
      <div style="position:absolute;left:${min / tot * W0 - 2}px;top:-58px;width:4px;height:140px;background:${c.tinta}"></div>
      <div style="position:absolute;left:${min / tot * W0 - 110}px;top:-112px;width:220px;text-align:center;${X};font-weight:800;font-size:28px;color:${c.tinta};background:${c.acentoClaro};border-radius:10px;padding:8px 0">${ctx.esc(ctx.sub(d.minTxt || ''))}</div>
    </div>
    <div style="position:absolute;left:64px;right:64px;top:${ry + 170}px;display:flex;gap:24px;z-index:10">${bl}</div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;bottom:${st ? 470 : 160}px;z-index:10">${texto(ctx, d.nota, st ? 32 : 28, c.corpo, c.acentoTexto)}</div>` : ''}
    ${botao(ctx, d, { claro: true })}`;
  },

  // Plano de semanas: grade de cartões "Semana N" com a matéria e o nº de mapas. d: kicker, titulo, semanas [{s, t, n, livre}], sub, nota
  semanas: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const cols = d.colunas || 2;
    const cel = lista(d.semanas).map(s => `<div style="border-radius:14px;padding:${st ? '13px 18px' : '12px 16px'};background:${s.livre ? 'transparent' : c.fundo2};border:2px ${s.livre ? 'dashed' : 'solid'} ${s.livre ? c.acentoClaro : 'rgba(255,255,255,.12)'};display:flex;justify-content:space-between;align-items:center;gap:12px">
      <div><div style="${M};font-size:18px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(s.s))}</div><div style="${X};font-weight:700;font-size:${st ? 27 : 24}px;line-height:1.16;color:#fff;margin-top:2px">${ctx.r(s.t, c.acentoClaro, '#fff')}</div></div>
      ${s.n ? `<div style="${T};font-size:${st ? 50 : 42}px;color:${c.acentoClaro};flex:none">${ctx.esc(s.n)}</div>` : ''}</div>`).join('');
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:10">${kicker(ctx, d.kicker, c.acentoClaro, 'margin-bottom:16px')}${titulo(ctx, d.titulo, d.ts ?? (st ? 92 : 72), '#fff', c.acentoClaro)}
      ${texto(ctx, d.sub, st ? 32 : 28, 'rgba(255,255,255,.8)', c.acentoClaro, 'margin-top:16px')}
      <div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:${st ? 12 : 10}px;margin-top:${st ? 26 : 20}px">${cel}</div>
      ${texto(ctx, d.nota, st ? 28 : 24, 'rgba(255,255,255,.62)', c.acentoClaro, 'margin-top:18px')}</div>
    ${botao(ctx, d)}`;
  },

  // Pódio das matérias por nº de mapas, com a página de cada uma sobre o degrau. d: kicker, titulo, podio [{pos, t, n, mapa}] (ordem: 2º, 1º, 3º), sub
  podio: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const alt = { 1: st ? 460 : 400, 2: st ? 360 : 310, 3: st ? 300 : 250 };
    const base = st ? 1570 : 1180, w = 300;
    const deg = lista(d.podio).map((p, i) => `<div style="position:absolute;left:${64 + i * (w + 26)}px;bottom:${ctx.H - base}px;width:${w}px;z-index:8">
      <div style="display:flex;justify-content:center;margin-bottom:18px;transform:rotate(${[-6, 0, 6][i]}deg)">${folha(ctx.mapa(p.mapa), w - 20)}</div>
      <div style="height:${alt[p.pos]}px;border-radius:14px 14px 0 0;background:${p.pos === 1 ? `linear-gradient(180deg,${c.acentoClaro},${c.acentoTexto})` : c.fundo2};border:2px solid ${p.pos === 1 ? c.acentoClaro : 'rgba(255,255,255,.14)'};display:flex;flex-direction:column;align-items:center;padding-top:22px;text-align:center">
        <div style="${T};font-size:${p.pos === 1 ? 96 : 76}px;line-height:.9;color:${p.pos === 1 ? c.btnTexto : c.acentoClaro}">${ctx.esc(p.n)}</div>
        <div style="${M};font-size:18px;color:${p.pos === 1 ? c.btnTexto : 'rgba(255,255,255,.6)'};margin-top:6px">mapas</div>
        <div style="${X};font-weight:800;font-size:27px;line-height:1.15;color:${p.pos === 1 ? c.btnTexto : '#fff'};margin-top:12px;padding:0 14px">${ctx.esc(ctx.sub(p.t))}</div></div></div>`).join('');
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:10">${kicker(ctx, d.kicker, c.acentoClaro, 'margin-bottom:16px')}${titulo(ctx, d.titulo, d.ts ?? (st ? 96 : 78), '#fff', c.acentoClaro)}
      ${texto(ctx, d.sub, st ? 32 : 28, 'rgba(255,255,255,.8)', c.acentoClaro, 'margin-top:16px;max-width:900px')}</div>
    ${deg}
    <div style="position:absolute;left:40px;right:40px;top:${base}px;height:6px;background:rgba(255,255,255,.2);z-index:9"></div>
    ${botao(ctx, d)}`;
  },

  // Desafio: 3 afirmativas (dos "Como cai") com quadradinhos C/E e o gabarito de cabeça para baixo.
  // d: kicker, titulo, itens [{t, materia, g}], gabarito (texto), mapa (fundo)
  desafio: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const box = l => `<span style="width:52px;height:52px;border:3px solid ${c.tinta};border-radius:8px;display:inline-flex;align-items:center;justify-content:center;${T};font-size:28px;color:${c.tinta}">${l}</span>`;
    const it = lista(d.itens).map((i, k) => `<div style="background:#fff;border-radius:18px;padding:${st ? '20px 26px' : '18px 24px'};box-shadow:0 18px 40px rgba(0,0,0,.3);display:grid;grid-template-columns:64px 1fr;gap:18px;align-items:start;transform:rotate(${[-1, .8, -.6][k % 3]}deg)">
      <div style="${T};font-size:56px;line-height:1;color:${c.acento}">${k + 1}</div>
      <div><div style="${M};font-size:18px;color:${c.cinza}">${ctx.esc(ctx.sub(i.materia))}</div>
        <div style="${X};font-weight:600;font-size:${st ? 30 : 27}px;line-height:1.28;color:${c.tinta};margin-top:4px">${ctx.r(i.t, c.acento, c.tinta)}</div>
        <div style="display:flex;gap:16px;margin-top:14px;align-items:center">${box('C')}${box('E')}</div></div></div>`).join('');
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:10">${kicker(ctx, d.kicker, c.acentoClaro, 'margin-bottom:14px')}${titulo(ctx, d.titulo, d.ts ?? (st ? 88 : 66), '#fff', c.acentoClaro)}
      <div style="display:flex;flex-direction:column;gap:${st ? 22 : 16}px;margin-top:${st ? 30 : 22}px">${it}</div>
      ${d.sub ? `<div style="margin-top:${st ? 26 : 18}px;${X};font-weight:600;font-size:${st ? 28 : 24}px;color:rgba(255,255,255,.75)">${ctx.r(d.sub, c.acentoClaro, '#fff')}</div>` : ''}</div>
    <div style="position:absolute;right:64px;bottom:${st ? 470 : 160}px;z-index:20;transform:rotate(180deg);${M};font-size:22px;color:${c.btnTexto};background:${c.acentoClaro};padding:10px 16px;border-radius:8px;white-space:nowrap">${ctx.esc(ctx.sub(d.gabarito || ''))}</div>
    ${botao(ctx, d)}`;
  },

  // Edital × mapa: à esquerda o trecho do edital (texto), à direita o recorte do mapa que o explica.
  // d: kicker, titulo, editalRot, edital (texto), mapaRot, print {mapa, regiao|caixa}, mapa (página inteira, opcional), nota
  editalMapa: (d, ctx) => {
    const c = ctx.cores, { T, M, X, MAQ } = F(c), st = ctx.st;
    const y0 = st ? 720 : 430, wE = 430, wM = 470;
    return `${fundoPapel(c)}${topo(ctx, c.tinta, c.acentoTexto, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:10">${kicker(ctx, d.kicker, c.acentoTexto, 'margin-bottom:16px')}${titulo(ctx, d.titulo, d.ts ?? (st ? 90 : 72), c.tinta, c.acento)}</div>
    <div style="position:absolute;left:64px;top:${y0}px;width:${wE}px;z-index:8">
      <div style="${M};font-size:20px;color:${c.cinza};margin-bottom:12px">${ctx.esc(ctx.sub(d.editalRot || 'O edital diz'))}</div>
      <div style="background:#fff;border:2px solid ${c.borda};border-left:8px solid ${c.cinza};padding:26px 26px;${MAQ};font-size:${st ? 28 : 25}px;line-height:1.45;color:#2B2622;box-shadow:0 14px 30px rgba(40,25,15,.12)">${ctx.r(d.edital, c.acentoTexto, '#111')}</div></div>
    <div style="position:absolute;left:${64 + wE + 24}px;top:${y0 + 90}px;width:50px;text-align:center;${T};font-size:56px;color:${c.acento};z-index:9">→</div>
    <div style="position:absolute;right:64px;top:${y0}px;width:${wM}px;z-index:8">
      <div style="${M};font-size:20px;color:${c.acentoTexto};margin-bottom:12px">${ctx.esc(ctx.sub(d.mapaRot || 'O mapa mostra'))}</div>
      <div style="border-radius:12px;overflow:hidden;border:3px solid ${c.acento};line-height:0;box-shadow:0 20px 40px rgba(40,25,15,.2)">${corte(ctx.mapa(d.print.mapa), caixaDe(d.print), wM - 6)}</div>
      ${d.mapa ? `<div style="margin-top:20px;transform:rotate(-3deg)">${folha(ctx.mapa(d.mapa), wM - 20)}</div>` : ''}</div>
    ${d.nota ? `<div style="position:absolute;left:64px;width:${wE}px;top:${d.notaY ?? (st ? 1180 : 860)}px;z-index:10">${texto(ctx, d.nota, st ? 32 : 28, c.corpo, c.acentoTexto)}</div>` : ''}
    ${botao(ctx, d, { claro: true })}`;
  },

  // Carimbo da data da prova sobre o leque de páginas (story). d: kicker, titulo, carimbo {topo, centro, sub, base}, mapas [..], sub, data (ISO para contar os dias)
  carimboProva: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const ms = lista(d.mapas), N = ms.length, base = st ? 760 : 560, w = st ? 600 : 520;
    const leque = ms.map((m, i) => { const k = i - (N - 1) / 2; return `<div data-livre style="position:absolute;left:${540 - w / 2 + k * 130}px;top:${base + Math.abs(k) * 30}px;transform:rotate(${k * 8}deg);transform-origin:50% 120%;z-index:${10 - Math.abs(Math.round(k * 2))}">${folha(ctx.mapa(m), w)}</div>`; }).join('');
    const dias = d.data ? diasAte(d.data) : '';
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 150}px;z-index:20;text-align:center">${kicker(ctx, d.kicker, c.acentoClaro, 'margin-bottom:16px')}${titulo(ctx, String(d.titulo || '').replace(/\{\{dias\}\}/g, dias), d.ts ?? (st ? 96 : 76), '#fff', c.acentoClaro)}</div>
    ${leque}
    <div data-livre style="position:absolute;left:${540 - (st ? 250 : 210)}px;top:${base - (st ? 40 : 30)}px;z-index:30;filter:drop-shadow(0 10px 20px rgba(0,0,0,.35))">${carimbo(ctx, d.carimbo || {}, st ? 500 : 420, c.acentoClaro, -12)}</div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:${st ? 760 : 420}px;background:linear-gradient(transparent,${c.fundo} ${st ? 45 : 55}%);z-index:25"></div>
    ${d.sub ? `<div style="position:absolute;left:80px;right:80px;bottom:${st ? 480 : 170}px;z-index:31;text-align:center">${texto(ctx, String(d.sub).replace(/\{\{dias\}\}/g, dias), st ? 38 : 32, '#fff', c.acentoClaro, 'font-weight:700')}</div>` : ''}
    ${botao(ctx, d, { centro: true })}`;
  },
};
