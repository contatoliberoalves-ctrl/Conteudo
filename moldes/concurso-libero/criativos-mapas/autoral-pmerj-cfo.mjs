// Criativos autorais dos Mapas do Edital PMERJ (Oficial PM, CFO, Cesgranrio).
// Peças que só existem para este concurso, no tema farda-marinho da página de venda (marinho, papel e dourado):
// ordem de missão, cartão-resposta do corte, escala de revisão, a carreira descrita no edital, plantão da EC 142,
// conversa de rádio, quadro de investigação (Nova Brasília → ADPF 635), PM × Polícia Civil, fluxo "quem julga o PM",
// prova relâmpago e termo de cautela do material. Sem brasão, farda ou símbolo oficial.
// Textos no JSON (kits/criativos/mapas-pmerj-cfo-autoral.json); recortes em px da prévia 1400×990 do mapa.
import fs from 'node:fs';
import path from 'node:path';
import { REG } from './nativo.mjs';

const BW = 1400, BH = 990;
const SERIF = "font-family:'IBM Plex Serif',Georgia,serif";
const MONO = "font-family:'IBM Plex Mono',monospace";
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const rgb = h => { const x = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)).join(','); };

const F = c => ({
  T: `font-family:${c.fTitulo};font-weight:800;text-transform:uppercase;letter-spacing:.005em;line-height:.95`,
  X: `font-family:${c.fTexto}`,
  M: `font-family:${c.fRotulo};font-weight:600;letter-spacing:.08em;text-transform:uppercase`,
});
const caixa = o => Array.isArray(o.caixa) ? o.caixa : REG[o.regiao || 'inteiro'];
const crop = (ctx, o, w, estilo = '') => {
  const [x, y, cw, ch] = caixa(o), s = w / cw, h = Math.round(ch * s);
  const src = o.capa ? ctx.capa() : o.pack ? 'file://' + path.join(path.dirname(ctx.capa().replace('file://', '')), o.pack) : ctx.mapa(o.mapa);
  return `<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#fff;${estilo}"><img src="${src}" style="position:absolute;width:${BW * s}px;height:${BH * s}px;left:${-x * s}px;top:${-y * s}px;max-width:none"></div>`;
};
const capaImg = (ctx, w, estilo = '') => `<img src="${ctx.capa()}" style="width:${w}px;display:block;${estilo}">`;
const sombra = 'box-shadow:0 30px 60px -14px rgba(0,8,20,.6),0 10px 20px -8px rgba(0,8,20,.4)';

const fundoEscuro = c => `<div style="position:absolute;inset:0;background:radial-gradient(900px 700px at 100% 0%,rgba(${rgb(c.acento)},.18),transparent 60%),radial-gradient(800px 700px at 0% 100%,rgba(${rgb(c.lilas)},.18),transparent 60%),${c.fundo}"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:54px 54px"></div>`;
const fundoPapel = c => `<div style="position:absolute;inset:0;background:radial-gradient(900px 600px at 100% 0%,${c.realce},transparent 60%),${c.papel}"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(${rgb(c.tinta)},.04) 1px,transparent 1px),linear-gradient(90deg,rgba(${rgb(c.tinta)},.04) 1px,transparent 1px);background-size:54px 54px"></div>`;

const topo = (d, ctx, claro) => {
  const c = ctx.cores, { M } = F(c), y = ctx.st ? 262 : 56, cor = claro ? c.tinta : '#fff', hl = claro ? c.acentoTexto : c.acentoClaro;
  const tag = d.tag ?? ctx.pack?.padrao?.concurso ?? '';
  return `<div style="position:absolute;left:64px;right:64px;top:${y}px;display:flex;justify-content:space-between;align-items:center;z-index:30">
    ${ctx.marca(30, cor, hl)}${tag ? `<div style="${M};font-size:22px;color:${hl};border:2px solid ${hl};padding:10px 16px;border-radius:6px">${ctx.esc(ctx.sub(tag))}</div>` : ''}</div>`;
};
const pe = (d, ctx, claro, centro = false) => {
  const c = ctx.cores, { T, M } = F(c), y = ctx.st ? 356 : 56;
  return `<div style="position:absolute;left:64px;right:64px;bottom:${y}px;display:flex;align-items:center;justify-content:${centro ? 'center' : 'space-between'};gap:28px;z-index:30">
    <div style="${T};font-size:42px;color:${c.btnTexto};background:linear-gradient(100deg,${c.acentoClaro},${c.acento});padding:22px 40px 20px;border-radius:8px;box-shadow:0 14px 40px rgba(${rgb(c.acento)},.35);white-space:nowrap">${ctx.esc(ctx.sub(d.cta ?? ctx.fatos.cta))} →</div>
    ${centro ? '' : `<div style="${M};font-size:24px;color:${claro ? c.cinza : 'rgba(255,255,255,.6)'};white-space:nowrap">${ctx.esc(ctx.sub(d.ctaNota ?? ctx.fatos.perfil))}</div>`}</div>`;
};
const tit = (ctx, s, px, cor, hl, extra = '') => s ? `<div style="${F(ctx.cores).T};font-size:${px}px;color:${cor};${extra}">${ctx.r(s, hl, cor)}</div>` : '';
const txt = (ctx, s, px, cor, hl, extra = '') => s ? `<div style="${F(ctx.cores).X};font-weight:500;font-size:${px}px;line-height:1.34;color:${cor};${extra}">${ctx.r(s, hl, cor)}</div>` : '';
const kick = (ctx, s, cor, extra = '') => s ? `<div style="${F(ctx.cores).M};font-size:24px;color:${cor};${extra}">${ctx.esc(ctx.sub(s))}</div>` : '';
const carimbo = (ctx, s, cor, px = 64, extra = '') => `<div style="transform:rotate(-12deg);border:7px double ${cor};border-radius:8px;padding:10px 22px 6px;${F(ctx.cores).T};font-size:${px}px;color:${cor};opacity:.88;mix-blend-mode:multiply;white-space:nowrap;${extra}">${ctx.esc(ctx.sub(s))}</div>`;
const gab = (g, px = 26) => `<span style="font-family:'IBM Plex Sans',sans-serif;font-weight:700;font-size:${px}px;color:#fff;background:${g === 'C' ? '#1F8A4C' : '#C8373D'};border-radius:6px;padding:6px 14px;white-space:nowrap">${g === 'C' ? 'CERTO' : 'ERRADO'}</span>`;
const prendedor = `<div style="position:absolute;left:50%;top:-26px;width:150px;height:44px;margin-left:-75px;background:linear-gradient(#C9CED6,#8F96A3);border-radius:8px 8px 4px 4px;box-shadow:0 4px 8px rgba(0,0,0,.3);z-index:5"></div>`;

export const layouts = {
  // 1) Ordem de missão: documento em papel com campos, carimbo "Cumpra-se" e o mapa preso.
  // d: titulo, numero, campos [{rot,val}], carimbo, print, printX, printY, printW, cardY
  missao: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const campos = lista(d.campos).map(f => `<div style="display:grid;grid-template-columns:230px 1fr;gap:18px;padding:15px 0 13px;border-bottom:1.5px solid ${c.borda}">
      <div style="${M};font-size:21px;color:${c.cinza};padding-top:6px">${ctx.esc(ctx.sub(f.rot))}</div>
      <div style="${X};font-weight:600;font-size:${d.pc ?? 34}px;line-height:1.22;color:${c.tinta}">${ctx.r(f.val, c.acentoTexto, c.tinta)}</div></div>`).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:146px;z-index:10">${tit(ctx, d.titulo, 86, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;top:${d.cardY ?? 346}px;width:952px;background:${c.papel};border-radius:4px;padding:30px 44px 36px;transform:rotate(-1deg);${sombra};z-index:8">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:5px solid ${c.tinta};padding-bottom:14px">
        <div><div style="${M};font-size:19px;color:${c.acentoTexto}">Reservado · revisão do edital</div>
        <div style="${T};font-size:60px;color:${c.tinta};margin-top:6px">Ordem de missão</div></div>
        <div style="${MONO};font-weight:700;font-size:26px;color:${c.tinta}">Nº ${ctx.esc(ctx.sub(d.numero || '{{mapas}}'))}/2027</div></div>
      <div style="width:${d.largCampos ?? 880}px">${campos}</div>
      ${d.stampX == null ? `<div style="position:absolute;right:${d.carimboR ?? 40}px;top:${d.carimboY ?? 40}px">${carimbo(ctx, d.carimbo || 'Cumpra-se', c.acentoTexto, 60)}</div>` : ''}
    </div>
    ${d.stampX != null ? `<div style="position:absolute;left:${d.stampX}px;top:${d.stampY}px;z-index:13">${carimbo(ctx, d.carimbo || 'Cumpra-se', c.acentoClaro, 62, 'mix-blend-mode:normal;background:rgba(11,22,38,.4)')}</div>` : ''}
    ${d.print ? `<div data-livre style="position:absolute;left:${d.printX ?? 560}px;top:${d.printY ?? 900}px;transform:rotate(3deg);z-index:12;background:#fff;padding:8px;border-radius:4px;${sombra}">${crop(ctx, d.print, d.printW ?? 440)}</div>` : ''}
    ${pe(d, ctx)}`;
  },

  // 2) Cartão-resposta: uma linha de bolhas por matéria, com as que bastam para o corte preenchidas.
  // d: titulo, sub, linhas [{t, q, ok}], nota, rodape
  cartao: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const b = d.b ?? 30;
    const bolha = (on, n) => `<div style="width:${b}px;height:${b}px;border-radius:50%;border:2.5px solid ${on ? c.acentoTexto : '#AEB4BF'};background:${on ? c.acento : '#fff'};display:flex;align-items:center;justify-content:center;${MONO};font-weight:700;font-size:${Math.round(b * .4)}px;color:${on ? '#fff' : '#9AA1AD'}">${n}</div>`;
    const linhas = lista(d.linhas).map(l => `<div style="display:grid;grid-template-columns:230px 1fr 90px;align-items:center;gap:16px;padding:14px 0;border-bottom:1.5px dashed #C9CDD5">
      <div style="${X};font-weight:700;font-size:27px;line-height:1.15;color:${c.tinta}">${ctx.esc(ctx.sub(l.t))}</div>
      <div style="display:grid;grid-template-columns:repeat(15,${b}px);gap:5px">${Array.from({ length: l.q }, (_, i) => bolha(i < l.ok, i + 1)).join('')}</div>
      <div style="${T};font-size:44px;color:${c.acentoTexto};text-align:right">${l.ok}<span style="font-size:28px;color:${c.cinza}">/${l.q}</span></div></div>`).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:140px;z-index:10">${tit(ctx, d.titulo, 84, '#fff', c.acentoClaro)}${txt(ctx, d.sub, 30, 'rgba(255,255,255,.82)', c.acentoClaro, 'margin-top:14px')}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.cardY ?? 390}px;background:#FDFCF8;border-radius:6px;padding:22px 34px 20px;${sombra};z-index:8">
      <div style="display:flex;justify-content:space-between;${M};font-size:19px;color:${c.cinza};border-bottom:3px solid ${c.tinta};padding-bottom:10px"><span>Cartão-resposta · objetiva</span><span>${ctx.esc(ctx.sub(d.rodape || '80 questões'))}</span></div>
      ${linhas}
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:14px">
        <div style="${X};font-size:24px;color:${c.corpo};width:640px;line-height:1.3">${ctx.r(d.nota, c.acentoTexto, c.tinta)}</div>
        <div style="${T};font-size:64px;color:${c.tinta}">${ctx.esc(ctx.sub(d.total || '48'))}<span style="font-size:34px;color:${c.cinza}">/80</span></div></div>
    </div>
    ${pe(d, ctx)}`;
  },

  // 3) Escala de revisão (story): quadro de escala semanal até a prova.
  // d: titulo, sub, cab [3], linhas [[sem, materia, mapas]], fim, rowH, listaY
  escala: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), rh = d.rowH ?? 92;
    const cab = lista(d.cab || ['Semana', 'Matéria', 'Mapas']);
    const linhas = lista(d.linhas).map((l, i) => `<div style="display:grid;grid-template-columns:170px 1fr 150px;align-items:center;height:${rh}px;background:${i % 2 ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.085)'};border-bottom:1px solid rgba(255,255,255,.08)">
      <div style="${MONO};font-weight:700;font-size:28px;color:${c.acentoClaro};padding-left:26px">${ctx.esc(ctx.sub(l[0]))}</div>
      <div style="${X};font-weight:600;font-size:32px;color:#fff">${ctx.r(l[1], c.acentoClaro, '#fff')}</div>
      <div style="${T};font-size:46px;color:#fff;text-align:right;padding-right:26px">${ctx.esc(ctx.sub(l[2]))}</div></div>`).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:360px;z-index:10">${tit(ctx, d.titulo, 96, '#fff', c.acentoClaro)}${txt(ctx, d.sub, 32, 'rgba(255,255,255,.82)', c.acentoClaro, 'margin-top:16px')}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.listaY ?? 640}px;border:2px solid rgba(${rgb(c.acentoClaro)},.5);border-radius:8px;overflow:hidden;z-index:8">
      <div style="display:grid;grid-template-columns:170px 1fr 150px;background:${c.acento};${M};font-size:21px;color:${c.btnTexto};padding:16px 0">
        <div style="padding-left:26px">${ctx.esc(cab[0])}</div><div>${ctx.esc(cab[1])}</div><div style="text-align:right;padding-right:26px">${ctx.esc(cab[2])}</div></div>
      ${linhas}
      ${d.fim ? `<div style="display:flex;justify-content:space-between;align-items:center;padding:20px 26px;background:rgba(${rgb(c.acentoClaro)},.16)"><div style="${X};font-weight:700;font-size:30px;color:#fff">${ctx.r(d.fim, c.acentoClaro, '#fff')}</div><div style="${T};font-size:52px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.total || '{{mapas}}'))}</div></div>` : ''}
    </div>
    ${pe(d, ctx)}`;
  },

  // 4) Carreira (story): degraus do edital, do candidato ao 2º tenente, com a remuneração básica.
  // d: titulo, degraus [{posto, info, valor}] (de baixo para cima), nota, print
  carreira: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const ds = lista(d.degraus), n = ds.length, h = d.h ?? 150, base = d.baseY ?? 1450;
    const deg = ds.map((g, i) => {
      const left = 64 + i * (d.passo ?? 70), top = base - (i + 1) * (h + 18), w = 952 - i * (d.passo ?? 70), ult = i === n - 1;
      return `<div style="position:absolute;left:${left}px;top:${top}px;width:${w}px;height:${h}px;border-radius:6px;background:${ult ? `linear-gradient(100deg,${c.acentoClaro},${c.acento})` : 'rgba(255,255,255,.07)'};border:2px solid ${ult ? c.acentoClaro : 'rgba(255,255,255,.16)'};display:flex;align-items:center;justify-content:space-between;padding:0 30px;z-index:8">
        <div><div style="${M};font-size:19px;color:${ult ? c.btnTexto : c.acentoClaro}">${ctx.esc(ctx.sub(g.info))}</div>
        <div style="${T};font-size:52px;color:${ult ? c.btnTexto : '#fff'};margin-top:6px">${ctx.esc(ctx.sub(g.posto))}</div></div>
        ${g.valor ? `<div style="${T};font-size:46px;color:${ult ? c.btnTexto : c.acentoClaro};white-space:nowrap">${ctx.esc(ctx.sub(g.valor))}</div>` : ''}</div>`;
    }).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:360px;z-index:10">${tit(ctx, d.titulo, 96, '#fff', c.acentoClaro)}${txt(ctx, d.sub, 32, 'rgba(255,255,255,.82)', c.acentoClaro, 'margin-top:16px')}</div>
    ${deg}
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${base + 6}px;${X};font-size:24px;color:rgba(255,255,255,.62);z-index:10">${ctx.r(d.nota, c.acentoClaro, '#fff')}</div>` : ''}
    ${pe(d, ctx)}`;
  },

  // 5) Plantão (story): tela de TV com tarja de urgente, print do mapa no "telão" e letreiro.
  // d: tarja, manchete, sub, print, letreiro
  plantao: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const tw = 952;
    return `<div style="position:absolute;inset:0;background:radial-gradient(900px 800px at 50% 30%,#1E3352,${c.fundo} 70%)"></div>
    ${topo(d, ctx)}
    <div style="position:absolute;left:64px;top:370px;display:flex;align-items:center;gap:16px;z-index:10">
      <div style="${T};font-size:40px;color:#fff;background:#C8373D;padding:10px 22px 6px">${ctx.esc(ctx.sub(d.tarja || 'Plantão'))}</div>
      <div style="${M};font-size:22px;color:#fff;display:flex;align-items:center;gap:10px"><i style="width:16px;height:16px;border-radius:50%;background:#FF4D4F;display:inline-block"></i>ao vivo</div></div>
    <div style="position:absolute;left:64px;top:450px;width:${tw}px;background:#05090F;border-radius:14px;padding:16px;${sombra};z-index:8">
      <div style="border-radius:6px;overflow:hidden;line-height:0">${crop(ctx, d.print, tw - 32)}</div></div>
    <div style="position:absolute;left:64px;right:64px;top:${d.barraY ?? 1020}px;z-index:12">
      <div style="background:${c.papel};padding:20px 28px 18px;border-left:14px solid ${c.acento}">${tit(ctx, d.manchete, d.mts ?? 64, c.tinta, c.acentoTexto)}</div>
      ${d.sub ? `<div style="background:${c.fundo2};padding:16px 28px;${X};font-weight:500;font-size:30px;line-height:1.3;color:#fff">${ctx.r(d.sub, c.acentoClaro, '#fff')}</div>` : ''}
      <div style="background:${c.acento};padding:12px 0;overflow:hidden;white-space:nowrap;${M};font-size:22px;color:${c.btnTexto}">&nbsp;${lista(d.letreiro).map(s => ctx.esc(ctx.sub(s))).join(' &nbsp;•&nbsp; ')}</div>
    </div>
    ${pe(d, ctx)}`;
  },

  // 6) Rádio (story): transcrição de conversa no rádio, central × candidato.
  // d: titulo, canal, msgs [{de:'central'|'eu', t, hora}], print
  radio: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const msgs = lista(d.msgs).map(m => {
      const eu = m.de === 'eu';
      return `<div style="display:flex;justify-content:${eu ? 'flex-end' : 'flex-start'};margin-bottom:18px">
        <div style="max-width:780px;background:${eu ? c.acento : 'rgba(255,255,255,.08)'};border:2px solid ${eu ? c.acentoClaro : 'rgba(255,255,255,.18)'};border-radius:10px;padding:16px 22px">
          <div style="${M};font-size:18px;color:${eu ? c.btnTexto : c.acentoClaro};margin-bottom:6px">${eu ? 'Candidato · CFO' : 'Central'} · ${ctx.esc(m.hora || '')}</div>
          <div style="${MONO};font-weight:600;font-size:30px;line-height:1.32;color:${eu ? c.btnTexto : '#fff'}">${ctx.r(m.t, eu ? '#fff' : c.acentoClaro, eu ? c.btnTexto : '#fff')}</div></div></div>`;
    }).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:350px;z-index:10">${tit(ctx, d.titulo, 92, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.painelY ?? 560}px;background:#060B13;border:2px solid rgba(255,255,255,.12);border-radius:16px;padding:22px 26px 6px;z-index:8">
      <div style="display:flex;justify-content:space-between;align-items:center;${M};font-size:20px;color:rgba(255,255,255,.6);border-bottom:1px solid rgba(255,255,255,.12);padding-bottom:14px;margin-bottom:20px">
        <span>${ctx.esc(ctx.sub(d.canal || 'Canal 2 · revisão'))}</span>
        <span style="display:flex;gap:6px;align-items:flex-end">${[14, 22, 30, 38].map(h => `<i style="display:inline-block;width:8px;height:${h}px;background:${c.acentoClaro}"></i>`).join('')}</span></div>
      ${msgs}</div>
    ${d.print ? `<div data-livre style="position:absolute;left:${d.printX ?? 120}px;top:${d.printY ?? 1250}px;transform:rotate(-3deg);z-index:12;background:#fff;padding:8px;border-radius:6px;${sombra}">${crop(ctx, d.print, d.printW ?? 520)}</div>` : ''}
    ${pe(d, ctx)}`;
  },

  // 7) Quadro de investigação (feed): cortiça com fichas presas por alfinetes e fio vermelho.
  // d: titulo, fichas [{x,y,w,rot,data,t,print?}], fio [[i,j],...]
  quadro: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const fs_ = lista(d.fichas);
    const pino = (cx, cy) => ({ cx, cy });
    const pinos = fs_.map(f => pino(f.x + f.w / 2, f.y + 6));
    const fio = lista(d.fio).map(([a, b]) => `<line x1="${pinos[a].cx}" y1="${pinos[a].cy}" x2="${pinos[b].cx}" y2="${pinos[b].cy}" stroke="#C8373D" stroke-width="5" stroke-linecap="round"/>`).join('');
    const fichas = fs_.map(f => `<div style="position:absolute;left:${f.x}px;top:${f.y}px;width:${f.w}px;transform:rotate(${f.rot ?? 0}deg);background:${f.print ? '#fff' : '#FBF8EE'};padding:${f.print ? 10 : 22}px;box-shadow:0 14px 26px rgba(0,0,0,.35);z-index:6">
      ${f.data ? `<div style="${M};font-size:19px;color:${c.acentoTexto}">${ctx.esc(ctx.sub(f.data))}</div>` : ''}
      ${f.t ? `<div style="${X};font-weight:700;font-size:${f.px ?? 27}px;line-height:1.22;color:${c.tinta};margin-top:${f.data ? 6 : 0}px">${ctx.r(f.t, c.acentoTexto, c.tinta)}</div>` : ''}
      ${f.print ? `<div style="margin-top:${f.t || f.data ? 10 : 0}px">${crop(ctx, f.print, f.w - 20)}</div>` : ''}</div>`).join('');
    const pinosHtml = pinos.map(p => `<div style="position:absolute;left:${p.cx - 13}px;top:${p.cy - 13}px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FF8A8E,#B4232A);box-shadow:0 4px 6px rgba(0,0,0,.4);z-index:9"></div>`).join('');
    return `<div style="position:absolute;inset:0;background:#A9774A"></div>
    <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(60,30,10,.25) 1.4px,transparent 1.6px),radial-gradient(rgba(255,230,190,.18) 1.2px,transparent 1.4px);background-size:14px 14px,19px 19px;background-position:0 0,7px 9px"></div>
    <div style="position:absolute;inset:0;box-shadow:inset 0 0 0 22px #5A3B22,inset 0 0 60px 30px rgba(0,0,0,.35)"></div>
    <div style="position:absolute;left:56px;top:50px;right:56px;z-index:10;background:${c.fundo};padding:22px 30px 18px;transform:rotate(-1deg);box-shadow:0 14px 26px rgba(0,0,0,.35)">${tit(ctx, d.titulo, 70, '#fff', c.acentoClaro)}${kick(ctx, d.kicker, c.acentoClaro, 'margin-top:10px')}</div>
    <svg width="1080" height="1350" style="position:absolute;inset:0;z-index:8">${fio}</svg>
    ${fichas}${pinosHtml}
    <div style="position:absolute;left:56px;right:56px;bottom:52px;display:flex;align-items:center;justify-content:space-between;z-index:30">
      <div style="${T};font-size:40px;color:${c.btnTexto};background:linear-gradient(100deg,${c.acentoClaro},${c.acento});padding:20px 36px 18px;border-radius:6px;box-shadow:0 14px 30px rgba(0,0,0,.35);white-space:nowrap">${ctx.esc(ctx.sub(d.cta ?? ctx.fatos.cta))} →</div>
      <div style="${M};font-size:22px;color:#fff;background:rgba(0,0,0,.45);padding:10px 16px">${ctx.esc(ctx.sub(d.ctaNota ?? ctx.fatos.perfil))}</div></div>`;
  },

  // 8) Versus (feed): duas colunas, PM × Polícia Civil, com o print do mapa embaixo.
  // d: titulo, lados [a, b], linhas [{rot, a, b}], print, printW
  versus: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const [a, b] = lista(d.lados);
    const linhas = lista(d.linhas).map(l => `<div style="display:grid;grid-template-columns:1fr 1fr;border-top:1.5px solid rgba(255,255,255,.12)">
      <div style="padding:16px 26px 16px 0;border-right:1.5px solid rgba(255,255,255,.12)"><div style="${M};font-size:18px;color:rgba(255,255,255,.5)">${ctx.esc(ctx.sub(l.rot))}</div><div style="${X};font-weight:600;font-size:31px;line-height:1.22;color:#fff;margin-top:6px">${ctx.r(l.a, c.acentoClaro, '#fff')}</div></div>
      <div style="padding:16px 0 16px 26px"><div style="${M};font-size:18px;color:rgba(255,255,255,.5)">${ctx.esc(ctx.sub(l.rot))}</div><div style="${X};font-weight:600;font-size:31px;line-height:1.22;color:#fff;margin-top:6px">${ctx.r(l.b, c.suave, '#fff')}</div></div></div>`).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:146px;z-index:10">${tit(ctx, d.titulo, 80, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.tabY ?? 350}px;z-index:8">
      <div style="display:grid;grid-template-columns:1fr 1fr;align-items:end;margin-bottom:10px">
        <div style="${T};font-size:58px;color:${c.acentoClaro}">${ctx.esc(a)}</div>
        <div style="${T};font-size:58px;color:${c.suave};padding-left:26px;position:relative"><span style="position:absolute;left:-38px;bottom:4px;${T};font-size:34px;color:${c.fundo};background:#fff;border-radius:50%;width:66px;height:66px;display:flex;align-items:center;justify-content:center">×</span>${ctx.esc(b)}</div></div>
      ${linhas}</div>
    ${d.print ? `<div data-livre style="position:absolute;right:${d.printR ?? 64}px;top:${d.printY ?? 850}px;transform:rotate(${d.printRot ?? 2}deg);z-index:12;background:#fff;padding:8px;border-radius:6px;${sombra}">${crop(ctx, d.print, d.printW ?? 430)}</div>` : ''}
    ${d.nota ? `<div style="position:absolute;left:64px;width:${d.notaW ?? 460}px;top:${d.notaY ?? 900}px;z-index:10">${txt(ctx, d.nota, 30, 'rgba(255,255,255,.85)', c.acentoClaro)}</div>` : ''}
    ${pe(d, ctx)}`;
  },

  // 9) Fluxo (story): árvore de decisão "quem julga".
  // d: titulo, raiz, ramos [{se, folhas [{se, vai, ref}]}], extra {t, vai}
  fluxo: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const caixaF = (s, estilo) => `<div style="border-radius:8px;padding:16px 20px;${X};font-weight:700;font-size:28px;line-height:1.2;text-align:center;${estilo}">${ctx.r(s, c.acentoTexto, 'inherit')}</div>`;
    const seta = `<div style="width:4px;height:34px;background:${c.acentoClaro};margin:0 auto"></div>`;
    const ramos = lista(d.ramos).map(rm => `<div style="flex:1;display:flex;flex-direction:column;align-items:stretch">
      ${seta}<div style="${M};font-size:20px;color:${c.acentoClaro};text-align:center;margin-bottom:10px">${ctx.esc(ctx.sub(rm.se))}</div>
      <div style="display:flex;flex-direction:column;gap:16px">${lista(rm.folhas).map(f => `<div style="background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.14);border-radius:8px;padding:14px 16px">
        <div style="${X};font-size:24px;color:rgba(255,255,255,.75);text-align:center">${ctx.r(f.se, c.acentoClaro, '#fff')}</div>
        <div style="margin-top:10px">${caixaF(f.vai, `background:${c.papel};color:${c.tinta}`)}</div>
        ${f.ref ? `<div style="${MONO};font-size:18px;color:rgba(255,255,255,.55);text-align:center;margin-top:8px">${ctx.esc(ctx.sub(f.ref))}</div>` : ''}</div>`).join('')}</div></div>`).join('<div style="width:24px"></div>');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:350px;z-index:10">${tit(ctx, d.titulo, 92, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.fluxoY ?? 560}px;z-index:8">
      ${caixaF(d.raiz, `background:linear-gradient(100deg,${c.acentoClaro},${c.acento});color:${c.btnTexto};font-size:32px`)}
      <div style="display:flex;align-items:flex-start">${ramos}</div>
      ${d.extra ? `<div style="margin-top:26px;border:2px dashed ${c.acentoClaro};border-radius:8px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;gap:20px">
        <div style="${X};font-weight:500;font-size:27px;line-height:1.25;color:#fff">${ctx.r(d.extra.t, c.acentoClaro, '#fff')}</div>
        <div style="${X};font-weight:700;font-size:26px;color:${c.tinta};background:${c.papel};border-radius:6px;padding:12px 16px;white-space:nowrap">${ctx.r(d.extra.vai, c.acentoTexto, c.tinta)}</div></div>` : ''}
      ${d.fonte ? `<div style="${MONO};font-size:19px;color:rgba(255,255,255,.55);margin-top:16px">${ctx.esc(ctx.sub(d.fonte))}</div>` : ''}
    </div>
    ${pe(d, ctx)}`;
  },

  // 10) Prova relâmpago (story): 4 afirmativas em fichas numeradas, gabarito no rodapé.
  // d: titulo, sub, itens [{t, g, mapa}], gabY
  relampago: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const itens = lista(d.itens).map((it, i) => `<div style="display:grid;grid-template-columns:84px 1fr;gap:20px;align-items:start;background:${c.papel};border-radius:6px;padding:20px 24px;border-left:10px solid ${c.acento}">
      <div style="${T};font-size:64px;color:${c.acentoTexto};line-height:.9">${String(i + 1).padStart(2, '0')}</div>
      <div><div style="${X};font-weight:600;font-size:29px;line-height:1.28;color:${c.tinta}">${ctx.r(it.t, c.acentoTexto, c.tinta)}</div>
      <div style="display:flex;gap:12px;margin-top:12px;${M};font-size:18px;color:${c.cinza}"><span style="border:2px solid ${c.cinza};border-radius:4px;padding:4px 12px">C</span><span style="border:2px solid ${c.cinza};border-radius:4px;padding:4px 12px">E</span><span style="padding-top:6px">${ctx.esc(ctx.sub(it.fonte || ''))}</span></div></div></div>`).join('');
    const gabs = lista(d.itens).map((it, i) => `<span style="display:inline-flex;align-items:center;gap:8px"><b style="${MONO};font-size:22px;color:#fff">${i + 1}</b>${gab(it.g, 20)}</span>`).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:340px;z-index:10">${tit(ctx, d.titulo, 90, '#fff', c.acentoClaro)}${txt(ctx, d.sub, 30, 'rgba(255,255,255,.82)', c.acentoClaro, 'margin-top:12px')}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.itensY ?? 600}px;display:flex;flex-direction:column;gap:18px;z-index:8">${itens}</div>
    <div style="position:absolute;left:64px;right:64px;top:${d.gabY ?? 1440}px;display:flex;align-items:center;gap:22px;flex-wrap:wrap;z-index:10">
      <span style="${M};font-size:20px;color:${c.acentoClaro}">Gabarito</span>${gabs}</div>
    ${pe(d, ctx)}`;
  },

  // 11) Termo de cautela (feed): o material listado como cautela de equipamento, com a capa do pack.
  // d: titulo, itens [{q, t, e}], assinatura, carimbo
  cautela: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c);
    const itens = lista(d.itens).map(it => `<div style="display:grid;grid-template-columns:90px 1fr 120px;align-items:center;padding:13px 0;border-bottom:1.5px solid ${c.borda}">
      <div style="${T};font-size:40px;color:${c.acentoTexto}">${ctx.esc(ctx.sub(it.q))}</div>
      <div style="${X};font-weight:600;font-size:${d.pi ?? 28}px;line-height:1.22;color:${c.tinta}">${ctx.r(it.t, c.acentoTexto, c.tinta)}</div>
      <div style="${M};font-size:18px;color:${c.cinza};text-align:right">${ctx.esc(ctx.sub(it.e || 'novo'))}</div></div>`).join('');
    return `${fundoEscuro(c)}${topo(d, ctx)}
    <div style="position:absolute;left:64px;right:64px;top:146px;z-index:10">${tit(ctx, d.titulo, 84, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;top:${d.cardY ?? 350}px;width:${d.cardW ?? 640}px;background:${c.papel};border-radius:4px;padding:28px 34px 30px;transform:rotate(-1.2deg);${sombra};z-index:8">
      <div style="border-bottom:5px solid ${c.tinta};padding-bottom:12px"><div style="${M};font-size:18px;color:${c.acentoTexto}">Reserva de material · revisão</div>
        <div style="${T};font-size:50px;color:${c.tinta};margin-top:6px">Termo de cautela</div></div>
      <div style="display:grid;grid-template-columns:90px 1fr 120px;${M};font-size:16px;color:${c.cinza};padding:12px 0 4px"><span>Qtd.</span><span>Material</span><span style="text-align:right">Estado</span></div>
      ${itens}
      <div style="margin-top:34px;display:flex;justify-content:space-between;align-items:flex-end">
        <div style="width:300px"><div style="font-family:Caveat,cursive;font-weight:700;font-size:44px;color:#24407A;line-height:1;transform:rotate(-4deg);margin-left:20px">${ctx.esc(ctx.sub(d.assinatura || 'futuro cadete'))}</div>
        <div style="border-top:2px solid ${c.tinta};margin-top:6px;${M};font-size:15px;color:${c.cinza};padding-top:6px">Assinatura do cautelado</div></div>
        ${carimbo(ctx, d.carimbo || 'R$ {{preco}}', c.acentoTexto, 46)}</div>
    </div>
    <div data-livre style="position:absolute;left:${d.capaX ?? 640}px;top:${d.capaY ?? 470}px;transform:rotate(5deg);z-index:12;${sombra}">${capaImg(ctx, d.capaW ?? 400)}</div>
    ${pe(d, ctx)}`;
  },
};
