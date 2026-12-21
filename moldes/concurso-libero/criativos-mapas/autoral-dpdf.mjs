// Criativos autorais dos Mapas do Edital DPDF (Analista da Defensoria Pública do DF).
// Peças que só existem para este concurso: ficha de atendimento, senha de guichê, jornal, edital × mapa,
// tabela de questões × mapas, desafio de 3 afirmativas, cronograma até a prova, checklist "Para fixar",
// três passos, o que vem no pack e o número gigante do DF. Identidade da página de venda (tema libero-verde).
// Textos no JSON (kits/criativos/mapas-dpdf-autoral.json); recortes em px da prévia 1400×990 do mapa.
import fs from 'node:fs';
import path from 'node:path';
import { REG } from './nativo.mjs';

const BW = 1400, BH = 990, PROP = 2480 / 3508;
const SERIF = "font-family:'Source Serif 4',Georgia,serif";
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);

const F = c => ({
  T: `font-family:${c.fTitulo};font-weight:900;text-transform:uppercase;letter-spacing:0;line-height:.92`,
  X: `font-family:${c.fTexto}`,
  M: `font-family:${c.fRotulo};font-weight:700;letter-spacing:.08em;text-transform:uppercase`,
});
const caixa = o => Array.isArray(o.caixa) ? o.caixa : REG[o.regiao || 'inteiro'];
// recorte do mapa (ou da capa/divisória do pack) na largura w
const crop = (ctx, o, w, estilo = '') => {
  const [x, y, cw, ch] = caixa(o), s = w / cw, h = Math.round(ch * s);
  const src = o.capa ? ctx.capa() : o.pack ? 'file://' + path.join(path.dirname(ctx.capa().replace('file://', '')), o.pack) : ctx.mapa(o.mapa);
  return `<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#fff;${estilo}"><img src="${src}" style="position:absolute;width:${BW * s}px;height:${BH * s}px;left:${-x * s}px;top:${-y * s}px;max-width:none"></div>`;
};
const altCrop = (o, w) => Math.round(caixa(o)[3] * w / caixa(o)[2]);
const mini = (ctx, nome) => { const f = ctx.mapa(nome), j = f.replace('/png/', '/mini/').replace(/\.png$/, '.jpg'); return fs.existsSync(j.replace('file://', '')) ? j : f; };
const sombra = 'box-shadow:0 30px 60px -14px rgba(0,20,15,.55),0 10px 20px -8px rgba(0,20,15,.35)';

const fundoEscuro = c => `<div style="position:absolute;inset:0;background:radial-gradient(900px 700px at 100% 0%,rgba(61,220,132,.20),transparent 60%),radial-gradient(800px 700px at 0% 100%,rgba(18,184,134,.22),transparent 60%),${c.fundo}"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:54px 54px"></div>`;
const fundoPapel = c => `<div style="position:absolute;inset:0;background:radial-gradient(900px 600px at 100% 0%,${c.realce},transparent 60%),${c.papel}"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(4,49,44,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(4,49,44,.045) 1px,transparent 1px);background-size:54px 54px"></div>`;

const topo = (d, ctx, claro) => {
  const c = ctx.cores, { M } = F(c), y = ctx.st ? 262 : 56, cor = claro ? c.tinta : '#fff', hl = claro ? c.acentoTexto : c.acentoClaro;
  const tag = d.tag ?? ctx.pack?.padrao?.concurso ?? '';
  return `<div style="position:absolute;left:64px;right:64px;top:${y}px;display:flex;justify-content:space-between;align-items:center;z-index:30">
    ${ctx.marca(30, cor, hl)}${tag ? `<div style="${M};font-size:22px;color:${hl};border:2px solid ${hl};padding:10px 16px;border-radius:8px">${ctx.esc(ctx.sub(tag))}</div>` : ''}</div>`;
};
const pe = (d, ctx, claro, centro = false) => {
  const c = ctx.cores, { T, M } = F(c), y = ctx.st ? 356 : 56;
  return `<div style="position:absolute;left:64px;right:64px;bottom:${y}px;display:flex;align-items:center;justify-content:${centro ? 'center' : 'space-between'};gap:28px;z-index:30">
    <div style="${T};font-size:40px;color:${c.btnTexto};background:linear-gradient(100deg,${c.acentoClaro},${c.acento});padding:24px 40px 22px;border-radius:14px;box-shadow:0 14px 40px rgba(11,164,87,.35);white-space:nowrap">${ctx.esc(ctx.sub(d.cta ?? ctx.fatos.cta))} →</div>
    ${centro ? '' : `<div style="${M};font-size:24px;color:${claro ? c.cinza : 'rgba(255,255,255,.6)'};white-space:nowrap">${ctx.esc(ctx.sub(d.ctaNota ?? ctx.fatos.perfil))}</div>`}</div>`;
};
const tit = (ctx, s, px, cor, hl, extra = '') => s ? `<div style="${F(ctx.cores).T};font-size:${px}px;color:${cor};${extra}">${ctx.r(s, hl, cor)}</div>` : '';
const txt = (ctx, s, px, cor, hl, extra = '') => s ? `<div style="${F(ctx.cores).X};font-weight:500;font-size:${px}px;line-height:1.34;color:${cor};${extra}">${ctx.r(s, hl, cor)}</div>` : '';
const kick = (ctx, s, cor, extra = '') => s ? `<div style="${F(ctx.cores).M};font-size:24px;color:${cor};${extra}">${ctx.esc(ctx.sub(s))}</div>` : '';
const clipe = `<svg width="70" height="150" viewBox="0 0 70 150" style="position:absolute;left:60px;top:-60px;z-index:5"><path d="M20 120 V30 a15 15 0 0 1 30 0 V115 a24 24 0 0 1 -48 0 V45" fill="none" stroke="#9AA3A0" stroke-width="7" stroke-linecap="round"/></svg>`;
const gab = (g, px = 26) => `<span style="font-family:Inter,sans-serif;font-weight:800;font-size:${px}px;color:#fff;background:${g === 'C' ? '#0BA457' : '#E5484D'};border-radius:8px;padding:6px 14px;white-space:nowrap">${g === 'C' ? 'CERTO' : 'ERRADO'}</span>`;

export const layouts = {
  // 1) Ficha de atendimento: o candidato como "assistido", com carimbo e o mapa clipado.
  // d: titulo, numero, campos [{rot, val}], carimbo, print {mapa, regiao|caixa}
  ficha: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const campos = lista(d.campos).map(f => `<div style="padding:16px 0 14px;border-bottom:2px dotted #B9C9C3">
      <div style="${M};font-size:22px;color:${c.cinza}">${ctx.esc(ctx.sub(f.rot))}</div>
      <div style="${X};font-weight:700;font-size:${d.pc ?? 40}px;line-height:1.2;color:${c.tinta};margin-top:6px">${ctx.r(f.val, c.acentoTexto, c.tinta)}</div></div>`).join('');
    const pw = 520;
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:150px;z-index:10">${tit(ctx, d.titulo, 84, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;top:${d.cardY ?? 360}px;width:952px;background:#FBFAF6;border-radius:10px;padding:34px 44px 40px;transform:rotate(-1.2deg);${sombra};z-index:8">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid ${c.tinta};padding-bottom:16px">
        <div style="${T};font-size:56px;color:${c.tinta}">Ficha de atendimento</div>
        <div style="${M};font-size:22px;color:${c.acentoTexto}">Nº ${ctx.esc(ctx.sub(d.numero || '{{mapas}}'))}</div></div>
      <div style="width:${d.largCampos ?? 640}px">${campos}</div>
      <div style="position:absolute;right:${d.carimboR ?? 30}px;top:${d.carimboY ?? 330}px;transform:rotate(-14deg);border:8px solid ${c.acento};border-radius:14px;padding:14px 24px;${T};font-size:74px;color:${c.acento};opacity:.85;mix-blend-mode:multiply">${ctx.esc(ctx.sub(d.carimbo || 'Deferido'))}</div>
    </div>
    <div data-livre style="position:absolute;left:${d.printX ?? 500}px;top:${d.printY ?? 760}px;transform:rotate(4deg);z-index:12">
      <div style="position:relative;background:#fff;padding:10px;border-radius:6px;${sombra}">${clipe}${crop(ctx, d.print, pw)}</div></div>
    ${pe(d, ctx)}`;
  },

  // 2) Senha de guichê (papel térmico) + um mapa: story.
  // d: titulo, linhas [{rot, val}], senha, rodape, print
  senha: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), MO = "font-family:'JetBrains Mono',monospace";
    const zig = (top) => `<div style="position:absolute;left:0;right:0;${top ? 'top:-18px' : 'bottom:-18px'};height:20px;background:linear-gradient(${top ? '135deg' : '45deg'},transparent 33%,#FFFEF8 33% 66%,transparent 66%) 0 0/28px 20px,linear-gradient(${top ? '225deg' : '-45deg'},transparent 33%,#FFFEF8 33% 66%,transparent 66%) 0 0/28px 20px"></div>`;
    const lin = lista(d.linhas).map(l => `<div style="display:flex;justify-content:space-between;gap:20px;${MO};font-size:27px;line-height:1.5;color:#222"><span style="color:#777">${ctx.esc(ctx.sub(l.rot))}</span><span style="font-weight:700;text-align:right">${ctx.esc(ctx.sub(l.val))}</span></div>`).join('');
    const barras = Array.from({ length: 46 }, (_, i) => `<i style="display:inline-block;width:${[3, 6, 2, 4, 8, 3][i % 6]}px;height:70px;background:#222;margin-right:${[4, 3, 6, 2][i % 4]}px"></i>`).join('');
    return `${fundoEscuro(c)}
    <div style="position:absolute;left:64px;right:64px;top:270px;text-align:center;z-index:10">${tit(ctx, d.titulo, 92, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:170px;width:740px;top:${d.ticketY ?? 520}px;background:#FFFEF8;padding:44px 50px 40px;transform:rotate(-2deg);${sombra};z-index:8">
      ${zig(true)}${zig(false)}
      <div style="${MO};font-weight:700;font-size:26px;color:#222;text-align:center;letter-spacing:.12em">${ctx.esc(ctx.sub(d.cabecalho || 'ATENDIMENTO'))}</div>
      <div style="border-top:3px dashed #999;margin:20px 0 10px"></div>
      <div style="${MO};font-size:26px;color:#777;text-align:center">SENHA</div>
      <div style="${T};font-size:200px;color:${c.tinta};text-align:center;line-height:.95">${ctx.esc(ctx.sub(d.senha || '{{mapas}}'))}</div>
      <div style="border-top:3px dashed #999;margin:18px 0 16px"></div>${lin}
      <div style="text-align:center;margin-top:24px;white-space:nowrap;overflow:hidden">${barras}</div>
      ${d.rodape ? `<div style="${MO};font-size:22px;color:#555;text-align:center;margin-top:12px">${ctx.esc(ctx.sub(d.rodape))}</div>` : ''}
    </div>
    ${d.print ? `<div data-livre style="position:absolute;left:${d.printX ?? 470}px;top:${d.printY ?? 1250}px;transform:rotate(6deg);z-index:12;background:#fff;padding:8px;border-radius:8px;${sombra}">${crop(ctx, d.print, d.printW ?? 560)}</div>` : ''}
    ${pe(d, ctx)}`;
  },

  // 3) Primeira página de jornal (feed): manchete, linha fina, print com legenda e texto em duas colunas.
  // d: jornal, data, chapeu, manchete, fina, print, legenda, texto [paragrafos], anuncio
  jornal: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const pw = d.pw ?? 500;
    return `<div style="position:absolute;inset:0;background:#F1EEE4"></div>
    <div style="position:absolute;inset:0;background:radial-gradient(800px 600px at 30% 20%,rgba(255,255,255,.5),transparent 70%)"></div>
    <div style="position:absolute;left:56px;right:56px;top:44px">
      <div style="display:flex;justify-content:space-between;${M};font-size:18px;color:#444;border-bottom:2px solid #222;padding-bottom:10px"><span>${ctx.esc(ctx.sub(d.data))}</span><span>Edição de revisão</span></div>
      <div style="${SERIF};font-weight:900;font-size:86px;letter-spacing:-.02em;text-align:center;color:#141414;line-height:1.05;padding:8px 0 4px">${ctx.esc(ctx.sub(d.jornal))}</div>
      <div style="border-top:6px double #222;border-bottom:2px solid #222;height:8px"></div>
      <div style="${M};font-size:20px;color:${c.acentoTexto};margin-top:26px">${ctx.esc(ctx.sub(d.chapeu))}</div>
      <div style="${SERIF};font-weight:800;font-size:${d.mts ?? 78}px;line-height:1.04;letter-spacing:-.015em;color:#141414;margin-top:10px">${ctx.r(d.manchete, c.acentoTexto, '#141414')}</div>
      <div style="${SERIF};font-style:italic;font-size:${d.fts ?? 36}px;line-height:1.3;color:#333;margin-top:16px">${ctx.r(d.fina, c.acentoTexto, '#141414')}</div>
      <div style="display:grid;grid-template-columns:${pw}px 1fr;gap:34px;margin-top:28px;border-top:1.5px solid #888;padding-top:24px">
        <div><div style="border:1.5px solid #555;line-height:0">${crop(ctx, d.print, pw - 3)}</div>
          <div style="${X};font-size:22px;color:#555;margin-top:10px;line-height:1.35">${ctx.r(d.legenda, c.acentoTexto, '#222')}</div></div>
        <div style="${SERIF};font-size:${d.tts ?? 28}px;line-height:1.45;color:#222;text-align:justify;hyphens:auto" lang="pt-BR">${lista(d.texto).map((p, i) => `<p style="margin:0 0 14px">${i === 0 ? `<b style="font-size:58px;float:left;line-height:.8;margin:6px 8px 0 0">${ctx.esc(p[0])}</b>${ctx.r(p.slice(1), c.acentoTexto, '#141414')}` : ctx.r(p, c.acentoTexto, '#141414')}</p>`).join('')}</div>
      </div></div>
    <div style="position:absolute;left:56px;right:56px;bottom:50px;border:3px solid #141414;padding:18px 26px;display:flex;justify-content:space-between;align-items:center;background:#FFFDF6">
      <div style="${T};font-size:42px;color:#141414">${ctx.r(d.anuncio, c.acentoTexto, '#141414')}</div>
      <div style="${M};font-size:22px;color:#fff;background:#141414;padding:12px 18px">${ctx.esc(ctx.sub(d.cta ?? 'link na bio'))}</div></div>`;
  },

  // 4) Edital × mapa (story): o trecho do edital num recorte de papel e, embaixo, o mapa que responde.
  // d: titulo, rotEdital, edital (texto com [[grifos]]), fonte, rotMapa, mapa
  editalMapa: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const mw = d.mw ?? 760, mh = Math.round(mw * PROP);
    return `${fundoEscuro(c)}
    <div style="position:absolute;left:64px;right:64px;top:270px;z-index:10">${tit(ctx, d.titulo, 88, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.editalY ?? 500}px;z-index:8">
      <div style="${M};font-size:22px;color:${c.acentoClaro};margin-bottom:14px">${ctx.esc(ctx.sub(d.rotEdital || 'O que o edital pede'))}</div>
      <div style="background:#FFFDF6;padding:28px 34px;transform:rotate(-1deg);${sombra};clip-path:polygon(0 2%,6% 0,14% 2%,26% 0,40% 1.5%,55% 0,70% 2%,84% 0,100% 1.5%,99% 98%,88% 100%,72% 98%,58% 100%,40% 98%,24% 100%,8% 98%,0 100%)">
        <div style="${SERIF};font-size:30px;line-height:1.45;color:#222">${ctx.r(d.edital, '#111', '#111').replace(/<span style="color:#111">(.+?)<\/span>/g, '<span style="background:#C6F5D8;box-shadow:0 0 0 3px #C6F5D8">$1</span>')}</div>
        <div style="${M};font-size:17px;color:#777;margin-top:14px">${ctx.esc(ctx.sub(d.fonte || ''))}</div></div></div>
    <div style="position:absolute;left:${(1080 - mw) / 2}px;top:${d.mapaY ?? 1000}px;z-index:9">
      <div style="${M};font-size:22px;color:${c.acentoClaro};margin-bottom:14px">${ctx.esc(ctx.sub(d.rotMapa || 'O que o mapa entrega'))}</div>
      <div style="width:${mw}px;height:${mh}px;border-radius:10px;overflow:hidden;background:#fff;${sombra}"><img src="${ctx.mapa(d.mapa)}" style="width:100%;height:100%;display:block"></div></div>
    <div style="position:absolute;left:${1080 / 2 - 36}px;top:${(d.mapaY ?? 1000) - 74}px;width:72px;height:72px;border-radius:50%;background:${c.acentoClaro};color:${c.btnTexto};display:flex;align-items:center;justify-content:center;${T};font-size:44px;z-index:12">↓</div>
    ${pe(d, ctx)}`;
  },

  // 5) Tabela edital × mapas (story): questões e mapas por matéria.
  // d: kicker, titulo, cab [3], linhas [[materia, questoes, mapas]], total [..], nota
  tabela: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const ls = lista(d.linhas), max = Math.max(...ls.map(l => +l[2]));
    const row = (l, i) => `<div style="display:grid;grid-template-columns:1fr 150px 300px;align-items:center;height:${d.rowH ?? 70}px;padding:0 24px;background:${i % 2 ? 'transparent' : 'rgba(255,255,255,.05)'};border-radius:8px">
      <div style="${X};font-weight:700;font-size:31px;color:#fff">${ctx.esc(l[0])}</div>
      <div style="${T};font-size:44px;color:#fff;text-align:center">${ctx.esc(l[1])}</div>
      <div style="display:flex;align-items:center;gap:14px"><div style="height:26px;width:${(+l[2] / max) * 210}px;border-radius:5px;background:linear-gradient(90deg,${c.acento},${c.acentoClaro})"></div><span style="${T};font-size:44px;color:${c.acentoClaro}">${ctx.esc(l[2])}</span></div></div>`;
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:350px;z-index:10">${kick(ctx, d.kicker, c.acentoClaro, 'margin-bottom:18px')}${tit(ctx, d.titulo, 96, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:48px;right:48px;top:${d.tabY ?? 650}px;z-index:10">
      <div style="display:grid;grid-template-columns:1fr 150px 300px;padding:0 24px 12px;${M};font-size:21px;color:rgba(255,255,255,.6)">${lista(d.cab).map((h, i) => `<div style="text-align:${i === 1 ? 'center' : 'left'}">${ctx.esc(h)}</div>`).join('')}</div>
      ${ls.map(row).join('')}
      ${d.total ? `<div style="display:grid;grid-template-columns:1fr 150px 300px;align-items:center;height:80px;padding:0 24px;border-top:3px solid ${c.acentoClaro};margin-top:8px"><div style="${X};font-weight:800;font-size:32px;color:${c.acentoClaro}">${ctx.esc(d.total[0])}</div><div style="${T};font-size:50px;color:#fff;text-align:center">${ctx.esc(d.total[1])}</div><div style="${T};font-size:50px;color:${c.acentoClaro}">${ctx.esc(d.total[2])}</div></div>` : ''}
      ${txt(ctx, d.nota, 30, 'rgba(255,255,255,.82)', c.acentoClaro, 'margin-top:22px')}
    </div>
    ${pe(d, ctx)}`;
  },

  // 6) Desafio de 3 afirmativas (story), com o gabarito no pé, tirado dos "Como cai".
  // d: titulo, itens [{tema, t, g ('C'|'E'), por}]
  desafio: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const it = lista(d.itens).map((i, k) => `<div style="background:#fff;border-radius:18px;padding:26px 30px 26px 30px;display:grid;grid-template-columns:70px 1fr;gap:20px;${sombra}">
      <div style="${T};font-size:76px;color:${c.acento};line-height:.85">${k + 1}</div>
      <div><div style="${M};font-size:18px;color:${c.cinza}">${ctx.esc(i.tema)}</div>
      <div style="${X};font-weight:600;font-size:${d.px ?? 31}px;line-height:1.3;color:${c.tinta};margin-top:6px">${ctx.r(i.t, c.acentoTexto, c.tinta)}</div>
      <div style="display:flex;gap:14px;margin-top:14px"><span style="${X};font-weight:800;font-size:24px;border:3px solid #CBD5D1;color:#5F7772;border-radius:10px;padding:5px 18px">C</span><span style="${X};font-weight:800;font-size:24px;border:3px solid #CBD5D1;color:#5F7772;border-radius:10px;padding:5px 18px">E</span></div></div></div>`).join('');
    const gabs = lista(d.itens).map((i, k) => `<div style="display:flex;gap:14px;align-items:baseline"><span style="${T};font-size:34px;color:#fff">${k + 1}</span>${gab(i.g, 20)}<span style="${X};font-size:23px;line-height:1.3;color:rgba(255,255,255,.85)">${ctx.r(i.por, c.acentoClaro, '#fff')}</span></div>`).join('');
    return `${fundoEscuro(c)}
    <div style="position:absolute;left:64px;right:64px;top:265px;z-index:10">${kick(ctx, d.kicker, c.acentoClaro, 'margin-bottom:12px')}${tit(ctx, d.titulo, 84, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:52px;right:52px;top:${d.itensY ?? 470}px;display:grid;gap:22px;z-index:10">${it}</div>
    <div style="position:absolute;left:52px;right:52px;bottom:350px;z-index:10;border-top:2px dashed rgba(255,255,255,.35);padding-top:20px">
      <div style="${M};font-size:20px;color:${c.acentoClaro};margin-bottom:12px">${ctx.esc(ctx.sub(d.rotGab || 'Gabarito (tá nos mapas)'))}</div><div style="display:grid;gap:12px">${gabs}</div></div>`;
  },

  // 7) Cronograma até a prova (story): uma linha por semana, matérias e número de mapas.
  // d: kicker, titulo, semanas [{s, datas, t, n, destaque}], nota
  cronograma: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const ss = lista(d.semanas), max = Math.max(...ss.map(s => +s.n || 0));
    const lin = ss.map(s => `<div style="display:grid;grid-template-columns:150px 1fr 110px;gap:18px;align-items:center;height:${d.rowH ?? 86}px;border-bottom:1.5px solid rgba(255,255,255,.12)">
      <div><div style="${T};font-size:40px;color:${s.destaque ? c.acentoClaro : '#fff'}">${ctx.esc(s.s)}</div><div style="${M};font-size:17px;color:rgba(255,255,255,.55);margin-top:2px">${ctx.esc(s.datas)}</div></div>
      <div><div style="${X};font-weight:600;font-size:26px;line-height:1.22;color:#fff">${ctx.r(s.t, c.acentoClaro, '#fff')}</div>${s.n ? `<div style="height:8px;border-radius:4px;margin-top:8px;width:${(+s.n / max) * 100}%;background:linear-gradient(90deg,${c.acento},${c.acentoClaro})"></div>` : ''}</div>
      <div style="${T};font-size:46px;color:${c.acentoClaro};text-align:right">${ctx.esc(s.n ?? '')}</div></div>`).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:350px;z-index:10">${kick(ctx, d.kicker, c.acentoClaro, 'margin-bottom:14px')}${tit(ctx, d.titulo, 88, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.listaY ?? 600}px;z-index:10">
      <div style="display:grid;grid-template-columns:150px 1fr 110px;gap:18px;${M};font-size:18px;color:rgba(255,255,255,.5);padding-bottom:8px;border-bottom:2px solid ${c.acentoClaro}"><span>semana</span><span>matérias</span><span style="text-align:right">mapas</span></div>
      ${lin}${txt(ctx, d.nota, 26, 'rgba(255,255,255,.7)', c.acentoClaro, 'margin-top:18px')}</div>
    ${pe(d, ctx)}`;
  },

  // 8) Checklist "Para fixar" (story, papel): miniatura do mapa + os itens do rodapé "Para fixar" de cada um.
  // d: titulo, sub, mapas [{mapa, nome, itens [3]}]
  checklist: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const box = `<span style="flex:none;width:30px;height:30px;border:3px solid ${c.tinta};border-radius:6px;margin-top:3px"></span>`;
    const rows = lista(d.mapas).map(m => `<div style="display:grid;grid-template-columns:270px 1fr;gap:26px;align-items:center;background:#fff;border:2px solid ${c.borda};border-radius:16px;padding:18px 22px">
      <div style="width:270px;height:${Math.round(270 * PROP)}px;border-radius:6px;overflow:hidden;border:1.5px solid ${c.borda}"><img src="${mini(ctx, m.mapa)}" style="width:100%;height:100%;display:block"></div>
      <div><div style="${T};font-size:40px;color:${c.tinta}">${ctx.esc(m.nome)}</div>
        <div style="display:grid;gap:6px;margin-top:10px">${lista(m.itens).map(i => `<div style="display:flex;gap:14px;${X};font-weight:600;font-size:28px;line-height:1.25;color:${c.corpo}">${box}${ctx.esc(i)}</div>`).join('')}</div></div></div>`).join('');
    return `${fundoPapel(c)}${topo(d, ctx, true)}
    <div style="position:absolute;left:64px;right:64px;top:350px;z-index:10">${tit(ctx, d.titulo, 92, c.tinta, c.acentoTexto)}${txt(ctx, d.sub, 32, c.corpo, c.acentoTexto, 'margin-top:16px')}</div>
    <div style="position:absolute;left:48px;right:48px;top:${d.listaY ?? 640}px;display:grid;gap:16px;z-index:10">${rows}</div>
    ${pe(d, ctx, true)}`;
  },

  // 9) Três passos (story) com recorte do mapa no passo do meio.
  // d: titulo, passos [{t, p, print?, minis?}]
  passos: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const ps = lista(d.passos).map((p, i) => `<div style="display:grid;grid-template-columns:110px 1fr;gap:22px;position:relative">
      <div style="width:100px;height:100px;border-radius:50%;background:${i === 1 ? c.acentoClaro : 'transparent'};border:5px solid ${c.acentoClaro};display:flex;align-items:center;justify-content:center;${T};font-size:60px;color:${i === 1 ? c.btnTexto : c.acentoClaro}">${i + 1}</div>
      <div><div style="${T};font-size:54px;color:#fff">${ctx.r(p.t, c.acentoClaro, '#fff')}</div>
      <div style="${X};font-weight:500;font-size:29px;line-height:1.32;color:rgba(255,255,255,.82);margin-top:8px">${ctx.r(p.p, c.acentoClaro, '#fff')}</div>
      ${p.print ? `<div style="margin-top:18px;display:inline-block;border-radius:12px;overflow:hidden;border:5px solid ${c.acentoClaro};line-height:0">${crop(ctx, p.print, p.print.largura ?? 700)}</div>` : ''}
      ${p.minis ? `<div style="display:flex;gap:12px;margin-top:18px">${p.minis.map(n => `<div style="width:170px;height:${Math.round(170 * PROP)}px;border-radius:5px;overflow:hidden;box-shadow:0 8px 18px rgba(0,0,0,.4)"><img src="${mini(ctx, n)}" style="width:100%;height:100%"></div>`).join('')}</div>` : ''}
      </div></div>`).join(`<div style="width:5px;height:${d.gapLinha ?? 30}px;background:rgba(255,255,255,.2);margin-left:48px"></div>`);
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:350px;z-index:10">${tit(ctx, d.titulo, 92, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.passosY ?? 580}px;z-index:10">${ps}</div>
    ${pe(d, ctx)}`;
  },

  // 10) O que vem no pack (feed, papel): capa, divisória da matéria e página de mapa, numeradas.
  // d: titulo, itens [{img: 'capa'|'pack:arquivo.png'|mapa, t}], preco
  pack: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const src = s => s === 'capa' ? ctx.capa() : s.startsWith('pack:') ? 'file://' + path.join(path.dirname(ctx.capa().replace('file://', '')), s.slice(5)) : ctx.mapa(s);
    const pos = d.pos || [{ x: 64, y: 380, w: 600, r: -4 }, { x: 610, y: 360, w: 410, r: 5 }, { x: 570, y: 620, w: 450, r: -3 }];
    const cards = lista(d.itens).map((it, i) => { const p = pos[i]; return `<div data-livre style="position:absolute;left:${p.x}px;top:${p.y}px;transform:rotate(${p.r}deg);z-index:${5 + i}">
      <div style="width:${p.w}px;height:${Math.round(p.w * PROP)}px;border-radius:8px;overflow:hidden;background:#fff;${sombra}"><img src="${src(it.img)}" style="width:100%;height:100%;display:block"></div>
      <div style="position:absolute;left:-18px;top:-22px;width:64px;height:64px;border-radius:50%;background:${c.acento};color:#fff;display:flex;align-items:center;justify-content:center;${T};font-size:40px;border:4px solid #fff">${i + 1}</div></div>`; }).join('');
    const leg = lista(d.itens).map((it, i) => `<div style="display:flex;gap:12px;align-items:flex-start"><span style="${T};font-size:32px;color:${c.acentoTexto}">${i + 1}</span><span style="${X};font-weight:600;font-size:26px;line-height:1.25;color:${c.tinta}">${ctx.r(it.t, c.acentoTexto, c.tinta)}</span></div>`).join('');
    return `${fundoPapel(c)}${topo(d, ctx, true)}
    <div style="position:absolute;left:64px;right:64px;top:150px;z-index:10">${kick(ctx, d.kicker, c.acentoTexto, 'margin-bottom:16px')}${tit(ctx, d.titulo, 88, c.tinta, c.acentoTexto)}</div>
    ${cards}
    <div style="position:absolute;left:64px;right:64px;top:${d.legY ?? 990}px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:26px;z-index:10;border-top:3px solid ${c.tinta};padding-top:22px">${leg}</div>
    ${pe(d, ctx, true)}`;
  },

  // 11) Número gigante (feed): um dado do próprio mapa, com o recorte de onde ele saiu.
  // d: kicker, numero, unidade, titulo, sub, print
  numero: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const pw = d.printW ?? 952;
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:160px;z-index:10">
      ${kick(ctx, d.kicker, c.acentoClaro)}
      <div style="${T};font-size:${d.nts ?? 230}px;line-height:.86;margin-top:14px;background:linear-gradient(100deg,${c.acentoClaro},#A7F3D0);-webkit-background-clip:text;background-clip:text;color:transparent">${ctx.esc(ctx.sub(d.numero))}</div>
      <div style="${M};font-size:26px;color:#fff;margin-top:12px">${ctx.esc(ctx.sub(d.unidade))}</div>
      ${tit(ctx, d.titulo, 64, '#fff', c.acentoClaro, 'margin-top:34px')}
      ${txt(ctx, d.sub, 31, 'rgba(255,255,255,.82)', c.acentoClaro, 'margin-top:14px')}
    </div>
    <div data-livre style="position:absolute;left:${(1080 - pw) / 2}px;top:${d.printY ?? 820}px;transform:rotate(-2deg);z-index:9;border-radius:12px;overflow:hidden;border:6px solid #fff;${sombra}">${crop(ctx, d.print, pw - 12)}</div>
    ${pe(d, ctx)}`;
  },
};
