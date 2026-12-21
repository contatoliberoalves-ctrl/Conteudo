// Criativos autorais dos Mapas do Edital PM-SP (Soldado, Vunesp).
// Peças que só existem para este concurso, nas duas paletas das páginas de venda em teste A/B:
// pmsp-noite (preto, vermelho, Anton) e pmsp-sol (marinho, amarelo, Archivo Black), escolhida por `sol: true`.
// As duas portas da nota, a folha de redação com as linhas que zeram, calculadora da porcentagem, teclado de atalhos,
// planilha CONT.SE × SOMASE, sinalização da crase, boletim de ocorrência da concordância, o relógio das 5 horas,
// linha do tempo da Era Vargas, os números do Censo 2022, o calendário da LAI e CF × Constituição de SP.
// Sem brasão, farda ou símbolo oficial. Textos no JSON (kits/criativos/mapas-pm-sp-autoral.json);
// recortes em px da prévia 1400×990 do mapa.
import path from 'node:path';
import { REG } from './nativo.mjs';

const BW = 1400, BH = 990;
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const rgb = h => { const x = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)).join(','); };

const SOL = {
  fundo: '#14213D', fundo2: '#1C2D52', papel: '#FBF6EA', tinta: '#111111', corpo: '#33363F', cinza: '#6B6F7A', borda: '#E6DDC6',
  realce: '#FFF1BF', acento: '#FFC21A', acentoTexto: '#1D4ED8', acentoClaro: '#FFD43B', btnTexto: '#111111',
  fTitulo: "'Archivo Black',sans-serif", fTexto: "'DM Sans',sans-serif", fRotulo: "'Space Mono',monospace",
};
const pal = (d, ctx) => d.sol ? { ...SOL, sol: true } : { ...ctx.cores, fundo2: ctx.cores.fundo2 || '#1A1A1F' };
const F = c => ({
  T: `font-family:${c.fTitulo};font-weight:400;text-transform:uppercase;letter-spacing:${c.sol ? '-.01em' : '.005em'};line-height:${c.sol ? 1.0 : .98}`,
  X: `font-family:${c.fTexto}`,
  M: `font-family:${c.fRotulo};font-weight:700;letter-spacing:.08em;text-transform:uppercase`,
});
const caixa = o => Array.isArray(o.caixa) ? o.caixa : REG[o.regiao || 'inteiro'];
const crop = (ctx, o, w, estilo = '') => {
  const [x, y, cw, ch] = caixa(o), s = w / cw, h = Math.round(ch * s);
  const src = o.capa ? ctx.capa() : ctx.mapa(o.mapa);
  return `<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:#fff;${estilo}"><img src="${src}" style="position:absolute;width:${BW * s}px;height:${BH * s}px;left:${-x * s}px;top:${-y * s}px;max-width:none"></div>`;
};
const sombra = 'box-shadow:0 30px 60px -14px rgba(0,0,0,.6),0 10px 20px -8px rgba(0,0,0,.4)';
const foto = (ctx, o, w, x, y, giro = 3, z = 12) => o ? `<div data-livre style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${giro}deg);z-index:${z};background:#fff;padding:8px;border-radius:6px;${sombra}">${crop(ctx, o, w)}</div>` : '';

const fundo = (c, claro) => claro
  ? `<div style="position:absolute;inset:0;background:radial-gradient(900px 600px at 100% 0%,${c.realce},transparent 60%),${c.papel}"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(${rgb(c.tinta)},.045) 1px,transparent 1px),linear-gradient(90deg,rgba(${rgb(c.tinta)},.045) 1px,transparent 1px);background-size:54px 54px"></div>`
  : `<div style="position:absolute;inset:0;background:radial-gradient(900px 700px at 100% 0%,rgba(${rgb(c.acento)},.20),transparent 60%),radial-gradient(800px 700px at 0% 100%,rgba(${rgb(c.acento)},.10),transparent 60%),${c.fundo}"></div>
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px);background-size:54px 54px"></div>`;

const topo = (d, ctx, c, claro) => {
  const { M } = F(c), y = ctx.st ? 262 : 56, cor = claro ? c.tinta : '#fff', hl = claro ? c.acentoTexto : c.acentoClaro;
  const tag = d.tag ?? ctx.pack?.padrao?.concurso ?? '';
  return `<div style="position:absolute;left:64px;right:64px;top:${y}px;display:flex;justify-content:space-between;align-items:center;z-index:30">
    ${ctx.marca(30, cor, hl)}${tag ? `<div style="${M};font-size:21px;color:${hl};border:2px solid ${hl};padding:10px 16px;border-radius:6px">${ctx.esc(ctx.sub(tag))}</div>` : ''}</div>`;
};
const pe = (d, ctx, c, claro) => {
  const { T, M } = F(c), y = ctx.st ? 356 : 56;
  const bg = c.sol ? c.acento : `linear-gradient(100deg,${c.acentoClaro},${c.acento})`;
  return `<div style="position:absolute;left:64px;right:64px;bottom:${y}px;display:flex;align-items:center;justify-content:space-between;gap:28px;z-index:30">
    <div style="${T};font-size:${c.sol ? 34 : 42}px;color:${c.btnTexto};background:${bg};padding:22px 40px 20px;border-radius:8px;box-shadow:0 14px 40px rgba(${rgb(c.acento)},.32);white-space:nowrap">${ctx.esc(ctx.sub(d.cta ?? ctx.fatos.cta))} →</div>
    <div style="${M};font-size:22px;color:${claro ? c.cinza : 'rgba(255,255,255,.6)'};white-space:nowrap">${ctx.esc(ctx.sub(d.ctaNota ?? ctx.fatos.perfil))}</div></div>`;
};
const tit = (ctx, c, s, px, cor, hl, extra = '') => s ? `<div style="${F(c).T};font-size:${px}px;color:${cor};${extra}">${ctx.r(s, hl, cor)}</div>` : '';
const txt = (ctx, c, s, px, cor, hl, extra = '') => s ? `<div style="${F(c).X};font-weight:500;font-size:${px}px;line-height:1.34;color:${cor};${extra}">${ctx.r(s, hl, cor)}</div>` : '';
const kick = (ctx, c, s, cor, extra = '') => s ? `<div style="${F(c).M};font-size:23px;color:${cor};${extra}">${ctx.esc(ctx.sub(s))}</div>` : '';
const carimbo = (ctx, c, s, cor, px = 56, extra = '') => `<div style="transform:rotate(-10deg);border:7px double ${cor};border-radius:8px;padding:10px 22px 6px;${F(c).T};font-size:${px}px;color:${cor};opacity:.9;white-space:nowrap;${extra}">${ctx.esc(ctx.sub(s))}</div>`;
// Cabeçalho padrão: kicker + título no topo (abaixo da marca).
const cab = (d, ctx, c, claro, px) => {
  const cor = claro ? c.tinta : '#fff', hl = claro ? c.acentoTexto : c.acentoClaro;
  return `<div style="position:absolute;left:64px;right:64px;top:${ctx.st ? 360 : 150}px;z-index:10">
    ${kick(ctx, c, d.kicker, hl, 'margin-bottom:16px')}${tit(ctx, c, d.titulo, d.ts ?? px, cor, hl)}${txt(ctx, c, d.sub, d.ss ?? 32, claro ? c.corpo : 'rgba(255,255,255,.78)', hl, 'margin-top:18px')}</div>`;
};

export const layouts = {
  // 1) As duas portas da nota: três etapas empilhadas, ligadas por setas.
  // d: titulo, kicker, portas [{n, de, t, p}], print
  portas: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const ps = lista(d.portas).map((p, i) => `
      ${i ? `<div style="height:${st ? 62 : 44}px;display:flex;justify-content:center;align-items:center"><div style="width:0;height:0;border-left:22px solid transparent;border-right:22px solid transparent;border-top:26px solid ${c.acento}"></div></div>` : ''}
      <div style="display:flex;align-items:center;gap:30px;background:${i === 0 ? `linear-gradient(100deg,${c.acento},${c.acentoTexto})` : 'rgba(255,255,255,.06)'};border:2px solid ${i === 0 ? 'transparent' : 'rgba(255,255,255,.14)'};border-radius:10px;padding:${st ? 30 : 24}px 34px">
        <div style="width:150px;flex:none;text-align:center">
          <div style="${T};font-size:${st ? 108 : 92}px;color:#fff">${ctx.esc(ctx.sub(p.n))}</div>
          ${p.de ? `<div style="${M};font-size:20px;color:${i === 0 ? 'rgba(255,255,255,.85)' : c.acentoClaro};margin-top:4px">${ctx.esc(ctx.sub(p.de))}</div>` : ''}</div>
        <div style="width:2px;align-self:stretch;background:rgba(255,255,255,.22)"></div>
        <div><div style="${M};font-size:20px;color:${i === 0 ? '#fff' : c.acentoClaro}">${ctx.esc(ctx.sub(p.rot || ''))}</div>
          <div style="${X};font-weight:700;font-size:${st ? 38 : 34}px;line-height:1.2;color:#fff;margin-top:6px">${ctx.r(p.t, '#fff', '#fff')}</div>
          ${p.p ? `<div style="${X};font-weight:500;font-size:${st ? 28 : 25}px;line-height:1.3;color:rgba(255,255,255,.75);margin-top:6px">${ctx.r(p.p, c.acentoClaro, 'rgba(255,255,255,.75)')}</div>` : ''}</div></div>`).join('');
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 104 : 88)}
    <div style="position:absolute;left:64px;right:64px;top:${d.listaY ?? (st ? 700 : 420)}px;z-index:10">${ps}</div>
    ${foto(ctx, d.print, d.printW ?? 380, d.printX ?? 650, d.printY ?? 1010, 4)}
    ${pe(d, ctx, c)}`;
  },

  // 2) Folha de redação: 30 linhas numeradas com as faixas que zeram ou tiram ponto.
  // d: titulo, kicker, escritas (nº de linhas com rabisco), faixas [{ate, t, cor}], nota
  folha: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const n = 30, lh = d.lh ?? (st ? 30 : 23), esc = d.escritas ?? 9;
    const faixas = lista(d.faixas);
    const corDe = k => ({ v: '#D7262E', l: '#F08A24', a: '#E0B21C', ok: '#1F8A4C' }[k] || k);
    const linhas = Array.from({ length: n }, (_, i) => {
      const k = i + 1, fx = faixas.find(f => k === Number(f.ate));
      const w = k <= esc ? (k === esc ? 46 : 82 + ((k * 37) % 14)) : 0;
      return `<div style="position:relative;height:${lh}px;border-bottom:1.5px solid ${fx ? corDe(fx.cor) : '#D9D3C2'};${fx ? 'border-bottom-width:4px' : ''}">
        <span style="position:absolute;left:-46px;bottom:3px;font-family:'Space Mono',monospace;font-size:${st ? 17 : 14}px;color:#9A9384">${String(k).padStart(2, '0')}</span>
        ${w ? `<div style="position:absolute;left:6px;bottom:5px;height:${Math.round(lh * .32)}px;width:${w}%;background:repeating-linear-gradient(90deg,#4A5568 0 ${18 + (k % 5) * 6}px,transparent ${18 + (k % 5) * 6}px ${26 + (k % 5) * 6}px);opacity:.55;border-radius:3px"></div>` : ''}
        ${fx ? `<div style="position:absolute;right:-${st ? 400 : 380}px;bottom:-${Math.round(lh * .55)}px;width:${st ? 370 : 350}px;display:flex;align-items:center;gap:10px">
          <div style="width:20px;height:4px;background:${corDe(fx.cor)}"></div>
          <div style="${X};font-weight:700;font-size:${st ? 27 : 24}px;line-height:1.15;color:#fff">${ctx.r(fx.t, c.acentoClaro, '#fff')}</div></div>` : ''}</div>`;
    }).join('');
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 80)}
    <div style="position:absolute;left:64px;top:${d.folhaY ?? (st ? 690 : 400)}px;width:${st ? 560 : 540}px;background:#FDFBF4;border-radius:4px;padding:26px 28px 26px 70px;${sombra};z-index:8">
      <div style="${M};font-size:17px;color:#8A8372;margin:0 0 10px -42px">Folha de redação · Parte II</div>
      ${linhas}
    </div>
    ${pe(d, ctx, c)}`;
  },

  // 3) Calculadora: visor com a conta e teclas.
  // d: titulo, kicker, visor [linhas], resultado, nota, print
  calculadora: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const teclas = ['C', '%', '÷', '×', '7', '8', '9', '−', '4', '5', '6', '+', '1', '2', '3', '=', '0', ',', '±', '='];
    const k = teclas.slice(0, 16).map(t => `<div style="height:${st ? 92 : 70}px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:'Space Mono',monospace;font-weight:700;font-size:${st ? 36 : 30}px;color:${['%', '÷', '×', '−', '+', '='].includes(t) ? c.tinta : '#fff'};background:${['%', '÷', '×', '−', '+', '='].includes(t) ? c.acento : 'rgba(255,255,255,.09)'}">${t}</div>`).join('');
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 82)}
    <div style="position:absolute;left:64px;top:${d.calcY ?? (st ? 720 : 430)}px;width:${st ? 560 : 470}px;background:#0B1325;border-radius:28px;padding:26px;border:2px solid rgba(255,255,255,.12);${sombra};z-index:8">
      <div style="background:#E9F0D8;border-radius:12px;padding:18px 22px;text-align:right;margin-bottom:22px;box-shadow:inset 0 3px 8px rgba(0,0,0,.25)">
        ${lista(d.visor).map(v => `<div style="font-family:'Space Mono',monospace;font-size:${st ? 28 : 23}px;color:#3D4A2A;line-height:1.35">${ctx.esc(ctx.sub(v))}</div>`).join('')}
        <div style="font-family:'Space Mono',monospace;font-weight:700;font-size:${st ? 64 : 54}px;color:#1C2410;line-height:1.1">${ctx.esc(ctx.sub(d.resultado))}</div></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${k}</div></div>
    <div style="position:absolute;left:${st ? 660 : 570}px;right:64px;top:${d.notaY ?? (st ? 760 : 450)}px;z-index:10">
      ${lista(d.notas).map(n => `<div style="border-left:5px solid ${c.acento};padding:4px 0 4px 20px;margin-bottom:26px">
        <div style="${M};font-size:19px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(n.rot))}</div>
        <div style="${X};font-weight:700;font-size:${st ? 34 : 30}px;line-height:1.22;color:#fff;margin-top:6px">${ctx.r(n.t, c.acentoClaro, '#fff')}</div></div>`).join('')}</div>
    ${foto(ctx, d.print, d.printW ?? 400, d.printX ?? 600, d.printY ?? 900, 3)}
    ${pe(d, ctx, c)}`;
  },

  // 4) Teclado: teclas de atalho com o que cada uma faz.
  // d: titulo, kicker, atalhos [{k:[...], t, destaque}], print
  teclado: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const tecla = (s, dest) => `<div style="min-width:${s.length > 3 ? 120 : 82}px;height:82px;padding:0 18px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(#2B2B31,#18181C);border:2px solid ${dest ? c.acento : 'rgba(255,255,255,.18)'};box-shadow:0 6px 0 ${dest ? c.acentoTexto : '#000'},0 10px 18px rgba(0,0,0,.5);font-family:'Archivo',sans-serif;font-weight:800;font-size:${s.length > 3 ? 28 : 32}px;color:#fff">${ctx.esc(s)}</div>`;
    const ls = lista(d.atalhos).map(a => `<div style="display:flex;align-items:center;gap:26px;padding:${st ? 22 : 15}px 0;border-bottom:1.5px solid rgba(255,255,255,.1)">
      <div style="display:flex;align-items:center;gap:10px;width:${d.colK ?? 400}px;flex:none">${a.k.map((s, i) => `${i ? `<span style="${X};font-weight:700;font-size:30px;color:rgba(255,255,255,.5)">+</span>` : ''}${tecla(s, a.destaque)}`).join('')}</div>
      <div style="${X};font-weight:600;font-size:${st ? 34 : 31}px;line-height:1.22;color:#fff">${ctx.r(a.t, c.acentoClaro, '#fff')}</div></div>`).join('');
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 84)}
    <div style="position:absolute;left:64px;right:64px;top:${d.listaY ?? (st ? 700 : 400)}px;z-index:10">${ls}</div>
    ${foto(ctx, d.print, d.printW ?? 380, d.printX ?? 640, d.printY ?? 1000, 4)}
    ${pe(d, ctx, c)}`;
  },

  // 5) Planilha: grade de Excel com a barra de fórmulas e o resultado.
  // d: titulo, kicker, valores [n], formulas [{f, r, t}]
  planilha: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const vs = lista(d.valores), cond = Number(d.maiorQue ?? 5);
    const linhas = vs.map((v, i) => `<tr><td style="background:#EEF0F3;color:#5F6670;text-align:center;font-size:20px;border:1px solid #D5D9DF;width:56px">${i + 1}</td>
      <td style="border:1px solid #D5D9DF;text-align:right;padding:0 16px;font-size:28px;font-weight:700;color:${v > cond ? '#fff' : '#20252B'};background:${v > cond ? '#1F8A4C' : '#fff'}">${v}</td>
      <td style="border:1px solid #D5D9DF;background:#fff"></td></tr>`).join('');
    const fs = lista(d.formulas).map(f => `<div style="background:#fff;border-radius:10px;padding:18px 22px;margin-bottom:18px;border-left:8px solid ${f.cor || c.acento};box-shadow:0 10px 24px rgba(0,0,0,.25)">
      <div style="font-family:'Space Mono',monospace;font-weight:700;font-size:${st ? 27 : 24}px;color:#1D4ED8">${ctx.esc(f.f)}</div>
      <div style="display:flex;align-items:baseline;gap:14px;margin-top:6px"><span style="${T};font-size:${st ? 64 : 56}px;color:${c.tinta}">${ctx.esc(f.r)}</span>
      <span style="${X};font-weight:600;font-size:${st ? 28 : 25}px;color:${c.corpo}">${ctx.r(f.t, c.acentoTexto, c.corpo)}</span></div></div>`).join('');
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 82)}
    <div style="position:absolute;left:64px;top:${d.gradeY ?? (st ? 720 : 430)}px;width:${st ? 400 : 370}px;background:#fff;border-radius:10px;overflow:hidden;${sombra};z-index:8;font-family:'Archivo',sans-serif">
      <div style="display:flex;align-items:center;gap:10px;background:#F6F7F9;padding:10px 12px;border-bottom:1px solid #D5D9DF"><span style="font-style:italic;font-family:serif;font-size:24px;color:#5F6670">fx</span>
        <span style="font-family:'Space Mono',monospace;font-size:18px;color:#20252B;white-space:nowrap;overflow:hidden">${ctx.esc(d.barra || '')}</span></div>
      <table style="border-collapse:collapse;width:100%">
        <tr><td style="background:#EEF0F3;border:1px solid #D5D9DF;height:38px"></td><td style="background:#EEF0F3;border:1px solid #D5D9DF;text-align:center;color:#5F6670;font-size:20px">A</td><td style="background:#EEF0F3;border:1px solid #D5D9DF;text-align:center;color:#5F6670;font-size:20px">B</td></tr>
        ${linhas.replace(/<tr>/g, `<tr style="height:${st ? 74 : 62}px">`)}</table></div>
    <div style="position:absolute;left:${st ? 500 : 470}px;right:64px;top:${d.gradeY ?? (st ? 720 : 430)}px;z-index:10">${fs}
      ${txt(ctx, c, d.nota, st ? 30 : 27, 'rgba(255,255,255,.85)', c.acentoClaro, 'margin-top:8px')}</div>
    ${pe(d, ctx, c)}`;
  },

  // 6) Sinalização: placas de trânsito para regras (proibido, atenção, obrigatório).
  // d: titulo, kicker, placas [{tipo: proibido|atencao|sempre, rot, itens[]}]
  placa: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const icone = t => t === 'proibido'
      ? `<div style="width:120px;height:120px;border-radius:50%;background:#fff;border:16px solid #D7262E;position:relative;flex:none"><div style="position:absolute;left:-4px;right:-4px;top:36px;height:16px;background:#D7262E;transform:rotate(-45deg)"></div></div>`
      : t === 'atencao'
        ? `<div style="width:120px;height:120px;flex:none;display:flex;align-items:center;justify-content:center"><div style="width:96px;height:96px;background:#FFC21A;border:6px solid #111;transform:rotate(45deg);display:flex;align-items:center;justify-content:center"><span style="transform:rotate(-45deg);font-family:'Archivo Black',sans-serif;font-size:58px;color:#111">!</span></div></div>`
        : `<div style="width:120px;height:120px;border-radius:50%;background:#1D4ED8;border:6px solid #fff;flex:none;display:flex;align-items:center;justify-content:center"><svg width="62" height="62" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
    const ps = lista(d.placas).map(p => `<div style="display:flex;gap:30px;align-items:flex-start;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.12);border-radius:14px;padding:${st ? 28 : 22}px 28px;margin-bottom:${st ? 26 : 18}px">
      ${icone(p.tipo)}
      <div><div style="${T};font-size:${st ? 44 : 38}px;color:#fff;margin-bottom:10px">${ctx.r(p.rot, c.acentoClaro, '#fff')}</div>
      ${lista(p.itens).map(i => `<div style="${X};font-weight:500;font-size:${st ? 31 : 27}px;line-height:1.3;color:rgba(255,255,255,.85)">· ${ctx.r(i, c.acentoClaro, 'rgba(255,255,255,.85)')}</div>`).join('')}</div></div>`).join('');
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 84)}
    <div style="position:absolute;left:64px;right:64px;top:${d.listaY ?? (st ? 640 : 380)}px;z-index:10">${ps}</div>
    ${pe(d, ctx, c)}`;
  },

  // 7) Boletim de ocorrência: documento em papel com campos e carimbo.
  // d: titulo, numero, campos [{rot,val}], carimbo, print
  bo: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const campos = lista(d.campos).map(f => `<div style="display:grid;grid-template-columns:210px 1fr;gap:18px;padding:14px 0 12px;border-bottom:1.5px dashed #CFC8B6">
      <div style="${M};font-size:19px;color:#7A7466;padding-top:6px">${ctx.esc(ctx.sub(f.rot))}</div>
      <div style="${X};font-weight:600;font-size:${d.pc ?? 32}px;line-height:1.24;color:#141414">${ctx.r(f.val, c.acentoTexto, '#141414')}</div></div>`).join('');
    return `${fundo(c)}${topo(d, ctx, c)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 146}px;z-index:10">${tit(ctx, c, d.titulo, d.ts ?? 84, '#fff', c.acentoClaro)}</div>
    <div style="position:absolute;left:64px;top:${d.cardY ?? (st ? 640 : 350)}px;width:952px;background:#F7F3E8;border-radius:4px;padding:28px 44px 34px;transform:rotate(-1deg);${sombra};z-index:8">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:5px solid #141414;padding-bottom:14px">
        <div><div style="${M};font-size:18px;color:${c.acentoTexto}">Revisão do edital · Língua Portuguesa</div>
        <div style="${T};font-size:56px;color:#141414;margin-top:6px">Boletim de ocorrência</div></div>
        <div style="font-family:'Space Mono',monospace;font-weight:700;font-size:24px;color:#141414">Nº ${ctx.esc(ctx.sub(d.numero || '010'))}/2027</div></div>
      <div style="width:${d.largCampos ?? 860}px">${campos}</div></div>
    ${d.carimbo ? `<div style="position:absolute;left:${d.stampX ?? 600}px;top:${d.stampY ?? 300}px;z-index:13">${carimbo(ctx, c, d.carimbo, c.acentoClaro, 54, `background:rgba(${rgb(c.fundo)},.55)`)}</div>` : ''}
    ${foto(ctx, d.print, d.printW ?? 420, d.printX ?? 590, d.printY ?? 930, 3)}
    ${pe(d, ctx, c)}`;
  },

  // 8) Relógio: as 60 questões como 60 marcas no mostrador, coloridas por matéria.
  // d: titulo, kicker, fatias [{t, q, mapas}], centro, centroSub
  relogio: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const fs = lista(d.fatias), tot = fs.reduce((a, f) => a + Number(f.q), 0);
    const cores = d.cores || [c.acento, '#FFFFFF', c.acentoClaro, '#8A8A96', '#4B4B55'];
    const R = d.R ?? (st ? 330 : 270), cx = R + 30, size = 2 * cx;
    let acc = 0; const marcas = [];
    fs.forEach((f, i) => { for (let k = 0; k < Number(f.q); k++) { const a = (acc / tot) * 2 * Math.PI - Math.PI / 2; acc++; marcas.push(`<line x1="${cx + Math.cos(a) * (R - 46)}" y1="${cx + Math.sin(a) * (R - 46)}" x2="${cx + Math.cos(a) * R}" y2="${cx + Math.sin(a) * R}" stroke="${cores[i % cores.length]}" stroke-width="${st ? 13 : 11}" stroke-linecap="round"/>`); } });
    const leg = fs.map((f, i) => `<div style="display:flex;align-items:center;gap:16px;padding:${d.rowPad ?? (st ? 14 : 9)}px 0;border-bottom:1.5px solid rgba(255,255,255,.1)">
      <div style="width:26px;height:26px;border-radius:6px;background:${cores[i % cores.length]};flex:none"></div>
      <div style="${X};font-weight:700;font-size:${st ? 32 : 27}px;color:#fff;flex:1">${ctx.esc(ctx.sub(f.t))}</div>
      <div style="${T};font-size:${st ? 44 : 38}px;color:#fff">${ctx.esc(f.q)}</div>
      ${f.mapas ? `<div style="${M};font-size:18px;color:${c.acentoClaro};width:${st ? 150 : 130}px;text-align:right">${ctx.esc(ctx.sub(f.mapas))}</div>` : ''}</div>`).join('');
    const svg = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${cx}" cy="${cx}" r="${R + 22}" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.18)" stroke-width="3"/>${marcas.join('')}</svg>`;
    const top = d.relY ?? (st ? 640 : 380);
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 82)}
    <div data-livre style="position:absolute;left:${st ? (1080 - size) / 2 : 40}px;top:${top}px;width:${size}px;height:${size}px;z-index:8">${svg}
      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
        <div style="${T};font-size:${st ? 150 : 120}px;color:#fff">${ctx.esc(ctx.sub(d.centro))}</div>
        <div style="${M};font-size:${st ? 24 : 20}px;color:${c.acentoClaro};margin-top:6px;line-height:1.4">${ctx.r(d.centroSub, '#fff', c.acentoClaro)}</div></div></div>
    <div style="position:absolute;${st ? `left:64px;right:64px;top:${top + size + 30}px` : `left:${size + 60}px;right:64px;top:${top + 40}px`};z-index:10">${leg}
      ${txt(ctx, c, d.nota, st ? 30 : 25, 'rgba(255,255,255,.8)', c.acentoClaro, 'margin-top:18px')}</div>
    ${pe(d, ctx, c)}`;
  },

  // 9) Linha do tempo vertical, com um marco "fora" destacado.
  // d: titulo, kicker, marcos [{ano, t, fora}], print
  tempo: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const ms = lista(d.marcos).map(m => `<div style="position:relative;display:flex;gap:30px;align-items:flex-start;padding:${st ? 16 : 11}px 0 ${st ? 16 : 11}px 0;${m.fora ? `margin-top:${st ? 30 : 18}px` : ''}">
      <div style="position:absolute;left:${st ? 183 : 163}px;top:${st ? 30 : 24}px;width:26px;height:26px;border-radius:50%;background:${m.fora ? '#fff' : c.acento};border:5px solid ${c.fundo};box-shadow:0 0 0 3px ${m.fora ? '#fff' : c.acento}"></div>
      <div style="${T};font-size:${st ? 66 : 56}px;color:${m.fora ? 'rgba(255,255,255,.45)' : '#fff'};width:${st ? 160 : 140}px;flex:none;text-align:right">${ctx.esc(m.ano)}</div>
      <div style="width:40px;flex:none"></div>
      <div style="${X};font-weight:600;font-size:${st ? 33 : 29}px;line-height:1.25;color:${m.fora ? 'rgba(255,255,255,.7)' : '#fff'};padding-top:${st ? 12 : 9}px">${ctx.r(m.t, c.acentoClaro, m.fora ? 'rgba(255,255,255,.7)' : '#fff')}</div></div>`).join('');
    const top = d.listaY ?? (st ? 660 : 400);
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 82)}
    <div style="position:absolute;left:64px;right:64px;top:${top}px;z-index:10">
      <div style="position:absolute;left:${st ? 195 : 175}px;top:20px;bottom:20px;width:4px;background:linear-gradient(${c.acento},${c.acento} ${d.corte ?? 78}%,rgba(255,255,255,.3) ${d.corte ?? 78}%)"></div>
      ${ms}</div>
    ${foto(ctx, d.print, d.printW ?? 420, d.printX ?? 600, d.printY ?? 1000, 3)}
    ${pe(d, ctx, c)}`;
  },

  // 10) Números grandes em grade (dados do mapa), com o print da tabela.
  // d: titulo, kicker, numeros [{n, t}], fonte, print
  numeros: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const ns = lista(d.numeros).map((n, i) => `<div style="background:${i === 0 ? c.acento : 'rgba(255,255,255,.07)'};border:2px solid ${i === 0 ? c.acento : 'rgba(255,255,255,.14)'};border-radius:12px;padding:${st ? 30 : 24}px 26px">
      <div style="${T};font-size:${st ? 82 : 66}px;color:${i === 0 ? c.btnTexto : '#fff'}">${ctx.esc(ctx.sub(n.n))}</div>
      <div style="${X};font-weight:600;font-size:${st ? 28 : 24}px;line-height:1.25;color:${i === 0 ? c.btnTexto : 'rgba(255,255,255,.8)'};margin-top:8px">${ctx.r(n.t, c.acentoClaro, i === 0 ? c.btnTexto : 'rgba(255,255,255,.8)')}</div></div>`).join('');
    const top = d.gradeY ?? (st ? 640 : 390);
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 82)}
    <div style="position:absolute;left:64px;right:64px;top:${top}px;display:grid;grid-template-columns:1fr 1fr;gap:20px;z-index:10">${ns}</div>
    ${d.fonte ? `<div style="position:absolute;left:64px;right:64px;top:${d.fonteY ?? (st ? 1180 : 830)}px;${M};font-size:19px;color:rgba(255,255,255,.55);z-index:10">${ctx.esc(ctx.sub(d.fonte))}</div>` : ''}
    ${foto(ctx, d.print, d.printW ?? 420, d.printX ?? 590, d.printY ?? 900, 3)}
    ${pe(d, ctx, c)}`;
  },

  // 11) Calendário: um mês com os dias de prazo marcados.
  // d: titulo, kicker, dias (total), marcas [{dia, t, cor}], faixa [ini, fim], notas [{rot,t}]
  calendario: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const tot = d.dias ?? 30, ms = lista(d.marcas), cel = st ? 118 : 104;
    const cores = { a: c.acento, b: '#F08A24', c: '#1F8A4C' };
    const cells = Array.from({ length: tot }, (_, i) => {
      const n = i + 1, m = ms.find(x => Number(x.dia) === n), noIntervalo = n <= Number(d.ate ?? 0);
      return `<div style="height:${cel}px;border-radius:10px;position:relative;background:${m ? cores[m.cor] || c.acento : noIntervalo ? `rgba(${rgb(c.acento)},.16)` : '#fff'};border:1.5px solid ${m ? 'transparent' : '#E4DED0'}">
        <span style="position:absolute;left:10px;top:6px;font-family:'Space Mono',monospace;font-weight:700;font-size:${st ? 24 : 21}px;color:${m ? '#fff' : '#3A3A40'}">${n}</span>
        ${m ? `<span style="position:absolute;left:8px;right:6px;bottom:7px;${M};font-size:${st ? 15 : 13}px;letter-spacing:.02em;line-height:1.1;color:#fff">${ctx.esc(ctx.sub(m.t))}</span>` : ''}</div>`;
    }).join('');
    const top = d.calY ?? (st ? 660 : 380);
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 82)}
    <div style="position:absolute;left:64px;right:64px;top:${top}px;background:#F7F4EC;border-radius:16px;padding:22px;${sombra};z-index:8">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><div style="${T};font-size:${st ? 42 : 36}px;color:${c.tinta}">${ctx.r(d.mes || 'Dias corridos do pedido', c.acentoTexto, c.tinta)}</div>
      <div style="${M};font-size:18px;color:${c.cinza}">${ctx.esc(ctx.sub(d.mesNota || ''))}</div></div>
      <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:8px">${cells}</div></div>
    <div style="position:absolute;left:64px;right:64px;top:${d.notasY ?? (st ? top + 3 * cel + 170 : top + 3 * cel + 150)}px;display:flex;gap:22px;z-index:10">
      ${lista(d.notas).map(n => `<div style="flex:1;border-top:5px solid ${cores[n.cor] || c.acento};padding-top:14px">
        <div style="${T};font-size:${st ? 46 : 40}px;color:#fff">${ctx.esc(ctx.sub(n.rot))}</div>
        <div style="${X};font-weight:500;font-size:${st ? 27 : 23}px;line-height:1.3;color:rgba(255,255,255,.82);margin-top:6px">${ctx.r(n.t, c.acentoClaro, 'rgba(255,255,255,.82)')}</div></div>`).join('')}</div>
    ${pe(d, ctx, c)}`;
  },

  // 12) Duas colunas lado a lado (CF × Constituição de SP), linha a linha, com destaque na diferença.
  // d: titulo, kicker, cab [a, b], linhas [{rot, a, b, dif}], nota, print
  colunas: (d, ctx) => {
    const c = pal(d, ctx), { T, X, M } = F(c), st = ctx.st;
    const [ca, cb] = d.cab || ['A', 'B'];
    const ls = lista(d.linhas).map(l => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px">
      <div style="grid-column:1/3;${M};font-size:19px;color:${l.dif ? c.acentoClaro : 'rgba(255,255,255,.6)'};margin-bottom:-4px">${ctx.esc(ctx.sub(l.rot))}${l.dif ? ' · muda' : ' · igual'}</div>
      <div style="background:rgba(255,255,255,.07);border-radius:10px;padding:18px 22px;${X};font-weight:600;font-size:${st ? 31 : 27}px;line-height:1.25;color:#fff">${ctx.r(l.a, c.acentoClaro, '#fff')}</div>
      <div style="background:${l.dif ? c.acento : 'rgba(255,255,255,.07)'};border-radius:10px;padding:18px 22px;${X};font-weight:700;font-size:${st ? 31 : 27}px;line-height:1.25;color:${l.dif ? c.btnTexto : '#fff'}">${ctx.r(l.b, l.dif ? c.acentoTexto : c.acentoClaro, l.dif ? c.btnTexto : '#fff')}</div></div>`).join('');
    const top = d.listaY ?? (st ? 640 : 380);
    return `${fundo(c)}${topo(d, ctx, c)}${cab(d, ctx, c, false, st ? 100 : 82)}
    <div style="position:absolute;left:64px;right:64px;top:${top}px;z-index:10">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px">
        <div style="${T};font-size:${st ? 40 : 34}px;color:rgba(255,255,255,.75)">${ctx.esc(ctx.sub(ca))}</div>
        <div style="${T};font-size:${st ? 40 : 34}px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(cb))}</div></div>
      ${ls}
      ${txt(ctx, c, d.nota, st ? 30 : 26, 'rgba(255,255,255,.85)', c.acentoClaro, 'margin-top:10px')}</div>
    ${foto(ctx, d.print, d.printW ?? 380, d.printX ?? 640, d.printY ?? 1000, 4)}
    ${pe(d, ctx, c)}`;
  },
};
