// Família "autoral" dos criativos dos Mapas do Edital Unificado MA (Conhecimentos Gerais dos 41 cargos):
// peças pensadas para o Maranhão e para a FCC (cartão-postal dos Lençóis, cartão de embarque para a prova,
// cupom de descontos sucessivos, ranking do Português da FCC, linha do tempo do MA, placas de crase, chat de IA,
// ofício corrigido, as 18 questões de Maranhão), mais desenhos do autoral da PC PE com conteúdo próprio.
// Textos em kits/criativos/mapas-unificado-ma-autoral.json; aqui só o desenho. Cores de fatos.cores.
import { layouts as base, lista, F, corte, tx, area, pe, fundoEscuro, padraoDe } from './autoral-pc-pe.mjs';

const HM = `font-family:'Patrick Hand','Caveat',cursive`;
const CP = `font-family:'Courier Prime','Courier New',monospace`;
const PC = `font-family:'Pacifico',cursive`;

// topo: marca + kicker
const topo = (d, ctx, cor = '#fff', sub) => {
  const c = ctx.cores, { M } = F(c), a = area(ctx);
  return `<div style="position:absolute;left:64px;right:64px;top:${a.top}px;display:flex;justify-content:space-between;align-items:center;z-index:30">${ctx.marca(30, cor, sub || c.acentoClaro)}<div style="${M};font-size:22px;color:${sub || c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker || ''))}</div></div>`;
};
// título grande em caixa alta
const titulo = (d, ctx, { cor = '#fff', hl, top, px = 92, w = 952 } = {}) => {
  const c = ctx.cores, { T } = F(c);
  return `<div style="position:absolute;left:64px;top:${top}px;width:${w}px;z-index:20;${T};font-size:${d.ts || px}px;line-height:.93;color:${cor};text-transform:uppercase">${tx(ctx, d.titulo, hl || c.acentoClaro, cor)}</div>`;
};
const subt = (d, ctx, { cor = 'rgba(255,255,255,.84)', hl, top, w = 920, px = 30 } = {}) => {
  const c = ctx.cores, { X } = F(c);
  return d.sub ? `<div style="position:absolute;left:64px;top:${top}px;width:${w}px;z-index:20;${X};font-weight:500;font-size:${px}px;line-height:1.32;color:${cor}">${tx(ctx, d.sub, hl || c.acentoClaro, cor === '#fff' ? '#fff' : 'inherit')}</div>` : '';
};
// fundo de areia (claro) com dunas
const areia = c => `<div style="position:absolute;inset:0;background:linear-gradient(170deg,${c.papel},${c.areia})"></div>
  <div style="position:absolute;inset:0;background-image:${padraoDe(c)(c.acentoTexto, .16, 150)}"></div>`;
const fita = (x, y, giro = -4, w = 130) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:42px;background:rgba(255,255,255,.62);transform:rotate(${giro}deg);z-index:5;box-shadow:0 2px 6px rgba(0,0,0,.15)"></div>`;

export const layouts = {
  ...base,

  // A) Cartão-postal: verso do postal com recado à mão, selo, carimbo de correio e o recorte do mapa preso com fita.
  // d: kicker, titulo, sub, recado, para, selo {n, t}, carimbo {topo, centro, base}, print {mapa, caixa, rot}
  postal: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const top = a.top + 96, py = d.postalY ?? 470;
    const linhasPara = lista(d.para).map(l => `<div style="${HM};font-size:34px;color:${c.tinta};border-bottom:2px solid ${c.borda};padding:6px 0 2px">${ctx.esc(ctx.sub(l))}</div>`).join('');
    return `${areia(c)}
      ${topo(d, ctx, c.tinta, c.acentoTexto)}
      ${titulo(d, ctx, { cor: c.tinta, hl: c.acentoTexto, top, px: 88 })}
      ${subt(d, ctx, { cor: c.corpo, hl: c.acentoTexto, top: top + (d.subDy ?? 190), px: 29 })}
      <div style="position:absolute;left:54px;top:${py}px;width:972px;height:${d.postalH ?? 560}px;background:#FFFDF7;border-radius:8px;transform:rotate(-1.6deg);box-shadow:0 30px 60px rgba(7,30,48,.30);z-index:10;overflow:hidden">
        <div style="position:absolute;inset:0;border:14px solid transparent;border-image:repeating-linear-gradient(45deg,${c.acento} 0 22px,#FFFDF7 22px 34px,${c.sol} 34px 56px,#FFFDF7 56px 68px) 14"></div>
        <div style="position:absolute;left:40px;top:44px;width:470px;${HM};font-size:${d.recadoPx || 33}px;line-height:1.3;color:${c.tinta}">${tx(ctx, d.recado, c.acentoTexto, c.tinta)}</div>
        <div style="position:absolute;left:532px;top:44px;bottom:44px;width:2px;background:${c.borda}"></div>
        <div style="position:absolute;right:40px;top:40px;width:184px;height:218px;padding:12px;background:radial-gradient(circle at 10px 10px,transparent 5px,#fff 5.5px) -1px -1px/20px 20px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))">
          <div style="width:100%;height:100%;background:linear-gradient(170deg,${c.acento},${c.fundo});display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden">
            <div style="position:absolute;inset:0;background-image:${padraoDe(c)('#ffffff', .16, 70)}"></div>
            <div style="${T};font-size:84px;line-height:.9;color:#fff;position:relative">${ctx.esc(ctx.sub(d.selo?.n || ''))}</div>
            <div style="${M};font-size:15px;color:${c.areia};position:relative;margin-top:6px;text-align:center">${ctx.esc(ctx.sub(d.selo?.t || ''))}</div></div></div>
        <div style="position:absolute;right:${d.carimboR ?? 170}px;top:${d.carimboY ?? 120}px;width:180px;height:180px;border-radius:50%;border:4px solid ${c.fundo}cc;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-14deg);color:${c.fundo}cc;${M};font-size:16px;text-align:center;line-height:1.25">
          <div style="position:absolute;inset:10px;border-radius:50%;border:2px solid ${c.fundo}99"></div>
          <div>${ctx.esc(ctx.sub(d.carimbo?.topo || ''))}</div><div style="${T};font-size:40px;letter-spacing:0;margin:4px 0">${ctx.esc(ctx.sub(d.carimbo?.centro || ''))}</div><div>${ctx.esc(ctx.sub(d.carimbo?.base || ''))}</div></div>
        <div style="position:absolute;left:570px;right:44px;top:${d.paraY ?? 330}px">${linhasPara}</div>
      </div>
      ${d.print ? `<div style="position:absolute;right:${d.printR ?? 44}px;top:${d.printY ?? 900}px;width:${d.printW ?? 360}px;transform:rotate(4deg);z-index:22">
        ${fita((d.printW ?? 360) / 2 - 65, -22, -5)}
        ${corte(ctx, d.print.mapa, d.print.caixa, d.printW ?? 360, { raio: 8 })}
        ${d.print.rot ? `<div style="${HM};font-size:30px;color:${c.tinta};margin-top:6px;text-align:right">${ctx.esc(ctx.sub(d.print.rot))}</div>` : ''}</div>` : ''}
      ${pe(d, ctx, { mute: c.cinza })}`;
  },

  // B) Cartão de embarque: da inscrição à prova, com os campos do bilhete e o canhoto com código de barras.
  // d: kicker, titulo, sub, cab, de {cod, t}, para {cod, t}, campos [{rot, t}], canhoto {rot, t}
  embarque: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const top = a.top + 96, by = d.bilheteY ?? (top + 330);
    const campos = lista(d.campos).map(f => `<div style="padding:14px 0;border-top:2px dashed ${c.borda}">
      <div style="${M};font-size:16px;color:${c.cinza};letter-spacing:.14em">${ctx.esc(f.rot)}</div>
      <div style="${X};font-weight:800;font-size:${f.px || 34}px;line-height:1.15;color:${c.tinta};margin-top:4px">${tx(ctx, f.t, c.acentoTexto, c.tinta)}</div></div>`).join('');
    const cod = (o, al) => `<div style="text-align:${al}"><div style="${T};font-size:108px;line-height:.86;color:${c.tinta}">${ctx.esc(ctx.sub(o.cod))}</div><div style="${X};font-weight:600;font-size:24px;color:${c.cinza};margin-top:8px">${tx(ctx, o.t, c.acentoTexto, c.tinta)}</div></div>`;
    return `${fundoEscuro(c)}
      ${topo(d, ctx)}
      ${titulo(d, ctx, { top, px: 100 })}
      ${subt(d, ctx, { top: top + (d.subDy ?? 205) })}
      <div style="position:absolute;left:56px;top:${by}px;width:968px;z-index:10;transform:rotate(-1.2deg);filter:drop-shadow(0 30px 50px rgba(0,0,0,.45))">
        <div style="background:#fff;border-radius:28px 28px 0 0;overflow:hidden">
          <div style="background:linear-gradient(100deg,${c.acento},${c.acentoTexto});padding:22px 36px;display:flex;justify-content:space-between;align-items:center">
            <div style="${M};font-size:22px;color:#fff;letter-spacing:.16em">${ctx.esc(ctx.sub(d.cab))}</div>
            <svg width="46" height="46" viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="#fff"/></svg></div>
          <div style="padding:30px 40px 10px;display:flex;justify-content:space-between;align-items:flex-end">
            ${cod(d.de, 'left')}
            <div style="flex:1;margin:0 26px 60px;border-top:4px dotted ${c.acento};position:relative"><div style="position:absolute;left:50%;top:-22px;transform:translateX(-50%);background:#fff;padding:0 10px;color:${c.acento};font-size:34px">✈</div></div>
            ${cod(d.para, 'right')}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:40px;padding:10px 40px 26px">${campos}</div></div>
        <div style="height:40px;background:radial-gradient(circle 20px at 0 50%,transparent 20px,#fff 21px) left/51% 100% no-repeat,radial-gradient(circle 20px at 100% 50%,transparent 20px,#fff 21px) right/51% 100% no-repeat;position:relative">
          <div style="position:absolute;left:40px;right:40px;top:19px;border-top:3px dashed ${c.borda}"></div></div>
        <div style="background:#fff;border-radius:0 0 28px 28px;padding:16px 40px 30px;display:flex;justify-content:space-between;align-items:center;gap:30px">
          <div><div style="${M};font-size:16px;color:${c.cinza};letter-spacing:.14em">${ctx.esc(ctx.sub(d.canhoto?.rot || ''))}</div>
            <div style="${T};font-size:64px;line-height:1;color:${c.acentoTexto};margin-top:4px">${ctx.esc(ctx.sub(d.canhoto?.t || ''))}</div></div>
          <div style="width:430px;height:96px;background:repeating-linear-gradient(90deg,${c.tinta} 0 3px,transparent 3px 7px,${c.tinta} 7px 12px,transparent 12px 15px,${c.tinta} 15px 16px,transparent 16px 21px)"></div></div>
      </div>
      ${pe(d, ctx)}`;
  },

  // C) Cupom de caixa: fita de papel com o preço, cada desconto (com o fator) e o total, ao lado do recorte do mapa.
  // d: kicker, titulo, sub, cab, linhas [{t, v, forte}], total {t, v}, nota, print {mapa, caixa, rot}
  cupom: (d, ctx) => {
    const c = ctx.cores, { M } = F(c), a = area(ctx);
    const top = a.top + 96, cy = d.cupomY ?? 470;
    const linhas = lista(d.linhas).map(l => l.sep ? `<div style="border-top:3px dashed #9a9a9a;margin:12px 0"></div>`
      : `<div style="display:flex;justify-content:space-between;gap:12px;${CP};font-weight:${l.forte ? 700 : 400};font-size:${l.px || 29}px;line-height:1.35;color:${l.cor || '#1b1b1b'}"><span>${tx(ctx, l.t, c.acentoTexto, '#000')}</span><span style="white-space:nowrap">${tx(ctx, l.v || '', c.acentoTexto, '#000')}</span></div>`).join('');
    const zig = `linear-gradient(135deg,#FFFEF8 12px,transparent 0) 0 0/24px 24px repeat-x,linear-gradient(225deg,#FFFEF8 12px,transparent 0) 0 0/24px 24px repeat-x`;
    return `${fundoEscuro(c)}
      ${topo(d, ctx)}
      ${titulo(d, ctx, { top, px: 96 })}
      ${subt(d, ctx, { top: top + (d.subDy ?? 210), w: 940 })}
      <div style="position:absolute;left:60px;top:${cy}px;width:${d.cupomW ?? 540}px;z-index:12;transform:rotate(-2deg);filter:drop-shadow(0 26px 40px rgba(0,0,0,.45))">
        <div style="background:#FFFEF8;padding:34px 34px 30px">
          <div style="${CP};font-weight:700;font-size:30px;text-align:center;color:#111;letter-spacing:.04em">${ctx.esc(ctx.sub(d.cab))}</div>
          <div style="${CP};font-size:22px;text-align:center;color:#555;margin-top:4px">${ctx.esc(ctx.sub(d.subcab || ''))}</div>
          <div style="border-top:3px dashed #9a9a9a;margin:16px 0 12px"></div>
          ${linhas}
          <div style="border-top:3px dashed #9a9a9a;margin:14px 0 10px"></div>
          <div style="display:flex;justify-content:space-between;${CP};font-weight:700;font-size:38px;color:#000"><span>${ctx.esc(ctx.sub(d.total.t))}</span><span style="background:${c.realce};padding:0 8px">${ctx.esc(ctx.sub(d.total.v))}</span></div>
          ${d.nota ? `<div style="${HM};font-size:34px;color:#C0262D;margin-top:14px;transform:rotate(-3deg)">${tx(ctx, d.nota, '#C0262D', '#C0262D')}</div>` : ''}
        </div>
        <div style="height:24px;background:${zig};transform:scaleY(-1)"></div></div>
      ${d.print ? `<div style="position:absolute;right:${d.printR ?? 50}px;top:${d.printY ?? 560}px;width:${d.printW ?? 420}px;z-index:14;transform:rotate(3deg)">
        <div style="${M};font-size:17px;color:${c.acentoClaro};margin-bottom:10px">${ctx.esc(ctx.sub(d.print.rot || 'No mapa'))}</div>
        ${corte(ctx, d.print.mapa, d.print.caixa || 'tabela', d.printW ?? 420, { raio: 10 })}</div>` : ''}
      ${pe(d, ctx)}`;
  },

  // D) Ranking: barras do que mais cai, com número e percentual, e um destaque surpresa (a barra pequena) no fim.
  // d: kicker, titulo, sub, itens [{t, n, pct, surpresa}], nota, print {mapa, caixa}
  ranking: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const top = a.top + 96, ry = d.rankY ?? 470, max = Math.max(...lista(d.itens).map(i => +i.n));
    const itens = lista(d.itens).map((i, k) => `<div style="margin-bottom:${d.gap ?? 22}px">
      <div style="display:flex;justify-content:space-between;align-items:baseline;${X};font-weight:700;font-size:29px;color:${c.tinta}"><span>${tx(ctx, i.t, c.acentoTexto, c.tinta)}</span><span style="${M};font-size:20px;color:${c.cinza}">${ctx.esc(i.pct || '')}</span></div>
      <div style="display:flex;align-items:center;gap:16px;margin-top:8px">
        <div style="height:46px;width:${Math.max(12, (+i.n / max) * 800)}px;border-radius:6px;background:${i.surpresa ? c.sol : (k ? c.acento : `linear-gradient(90deg,${c.acentoTexto},${c.acento})`)}"></div>
        <div style="${T};font-size:52px;line-height:1;color:${i.surpresa ? '#B5650A' : c.acentoTexto}">${ctx.esc(String(i.n))}</div></div></div>`).join('');
    return `${areia(c)}
      ${topo(d, ctx, c.tinta, c.acentoTexto)}
      ${titulo(d, ctx, { cor: c.tinta, hl: c.acentoTexto, top, px: 90 })}
      ${subt(d, ctx, { cor: c.corpo, hl: c.acentoTexto, top: top + (d.subDy ?? 190) })}
      <div style="position:absolute;left:64px;right:64px;top:${ry}px;z-index:12">${itens}</div>
      ${d.nota ? `<div style="position:absolute;right:70px;top:${d.notaY ?? 1010}px;z-index:14;${HM};font-size:40px;color:#B5650A;transform:rotate(-4deg);text-align:right">${tx(ctx, d.nota, c.acentoTexto, '#B5650A')}</div>` : ''}
      ${pe(d, ctx, { mute: c.cinza })}`;
  },

  // E) Linha do tempo vertical: ano grande e o fato, com destaque para um marco.
  // d: kicker, titulo, sub, marcos [{ano, t, destaque}], rodape
  linha: (d, ctx) => {
    const c = ctx.cores, { T, X } = F(c), a = area(ctx);
    const top = a.top + 96, ly = d.linhaY ?? (top + 300), passo = d.passo ?? 112;
    const ms = lista(d.marcos);
    const itens = ms.map((m, i) => `<div style="position:absolute;left:0;right:0;top:${i * passo}px;display:flex;align-items:center;gap:30px">
      <div style="flex:none;width:${d.colAno ?? 250}px;text-align:right;${T};font-size:${m.destaque ? 62 : 54}px;line-height:1;color:${m.destaque ? c.sol : c.acentoClaro}">${ctx.esc(m.ano)}</div>
      <div style="flex:none;width:${m.destaque ? 34 : 24}px;height:${m.destaque ? 34 : 24}px;border-radius:50%;background:${m.destaque ? c.sol : c.fundo};border:5px solid ${m.destaque ? c.sol : c.acentoClaro};box-shadow:${m.destaque ? `0 0 0 10px ${c.sol}44` : 'none'};margin-left:${m.destaque ? -5 : 0}px"></div>
      <div style="${X};font-weight:${m.destaque ? 800 : 600};font-size:${m.destaque ? 32 : 30}px;line-height:1.22;color:#fff">${tx(ctx, m.t, c.acentoClaro, '#fff')}</div></div>`).join('');
    const lx = (d.colAno ?? 250) + 30 + 12;
    return `${fundoEscuro(c)}
      ${topo(d, ctx)}
      ${titulo(d, ctx, { top, px: 96 })}
      ${subt(d, ctx, { top: top + (d.subDy ?? 200) })}
      <div style="position:absolute;left:40px;right:64px;top:${ly}px;height:${(ms.length - 1) * passo + 60}px;z-index:10">
        <div style="position:absolute;left:${lx - 2}px;top:20px;bottom:30px;width:4px;background:linear-gradient(${c.acentoClaro},${c.sol})"></div>${itens}</div>
      ${pe(d, ctx)}`;
  },

  // F) Placas de estrada: o teste da crase em placas verdes (vou à / volto da), e o recorte do mapa.
  // d: kicker, titulo, sub, placas [{linhas [..], seta}], print {mapa, caixa, rot}
  placas: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const top = a.top + 96;
    const placa = (p, i) => {
      const y = (d.placasY ?? (top + 330)) + i * (d.passo ?? 310), w = p.w ?? 860, x = i % 2 ? 1080 - 64 - w : 64;
      const linhas = lista(p.linhas).map(l => `<div style="display:flex;align-items:center;gap:20px;${X};font-weight:800;font-size:${p.px || 58}px;line-height:1.15;color:#fff;letter-spacing:-.01em">${l.seta ? `<span style="font-size:${(p.px || 58) * .9}px">${l.seta}</span>` : ''}<span>${tx(ctx, l.t, c.sol, '#fff')}</span></div>`).join('');
      return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;z-index:${12 + i}">
        <div style="position:absolute;left:${w * .2}px;top:100%;width:22px;height:70px;background:linear-gradient(90deg,#8b949a,#d5dadd,#8b949a)"></div>
        <div style="position:absolute;right:${w * .2}px;top:100%;width:22px;height:70px;background:linear-gradient(90deg,#8b949a,#d5dadd,#8b949a)"></div>
        <div style="position:relative;background:#0D6B45;border-radius:22px;padding:30px 40px;box-shadow:0 22px 40px rgba(0,0,0,.45);outline:5px solid #fff;outline-offset:-16px;transform:rotate(${i % 2 ? 1 : -1}deg)">
          <div style="${M};font-size:18px;color:#D6F5E4;margin-bottom:8px">${ctx.esc(ctx.sub(p.rot || ''))}</div>${linhas}</div></div>`;
    };
    return `${fundoEscuro(c)}
      ${topo(d, ctx)}
      ${titulo(d, ctx, { top, px: 100 })}
      ${subt(d, ctx, { top: top + (d.subDy ?? 205) })}
      ${lista(d.placas).map(placa).join('')}
      ${d.print ? `<div style="position:absolute;right:${d.printR ?? 56}px;top:${d.printY ?? 1130}px;width:${d.printW ?? 440}px;z-index:20;transform:rotate(3deg)">
        ${fita((d.printW ?? 440) / 2 - 65, -22, -4)}
        ${corte(ctx, d.print.mapa, d.print.caixa || 'tabela', d.printW ?? 440, { raio: 10 })}</div>
        <div style="position:absolute;left:70px;top:${(d.printY ?? 1130) + 60}px;width:${1080 - 140 - (d.printW ?? 440)}px;z-index:20;${HM};font-size:42px;line-height:1.2;color:#fff;transform:rotate(-3deg)">${tx(ctx, d.print.rot || '', c.sol, '#fff')}</div>` : ''}
      ${pe(d, ctx)}`;
  },

  // G) Chat com IA: pedido do usuário, resposta com a frase inventada circulada à mão e o recorte do mapa.
  // d: kicker, titulo, app, pedido, resposta [..] (linha com {t, falso}), anotacao, print {mapa, caixa, rot}
  chat: (d, ctx) => {
    const c = ctx.cores, { X, M } = F(c), a = area(ctx);
    const top = a.top + 96, cy = d.chatY ?? 440;
    const resp = lista(d.resposta).map(l => typeof l === 'string'
      ? `<div style="${X};font-size:29px;line-height:1.4;color:#1f2328">${tx(ctx, l, c.acentoTexto, '#000')}</div>`
      : `<div style="position:relative;display:inline-block;${X};font-size:29px;line-height:1.4;color:#1f2328">${tx(ctx, l.t, c.acentoTexto, '#000')}
          <svg style="position:absolute;left:-26px;top:-14px;width:calc(100% + 52px);height:calc(100% + 28px);overflow:visible" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M6 22C3 8 40 2 70 4s30 12 26 22-40 14-70 11S2 30 8 18" fill="none" stroke="#D7262E" stroke-width="2.2" vector-effect="non-scaling-stroke" style="stroke-width:5px"/></svg></div>`).join('');
    return `<div style="position:absolute;inset:0;background:linear-gradient(170deg,#F7F8FA,${c.realce})"></div>
      <div style="position:absolute;inset:0;background-image:${padraoDe(c)(c.acentoTexto, .10, 150)}"></div>
      ${topo(d, ctx, c.tinta, c.acentoTexto)}
      ${titulo(d, ctx, { cor: c.tinta, hl: '#C0262D', top, px: 90 })}
      <div style="position:absolute;left:54px;right:54px;top:${cy}px;background:#fff;border-radius:28px;box-shadow:0 24px 60px rgba(7,30,48,.18);overflow:hidden;z-index:10">
        <div style="display:flex;align-items:center;gap:14px;padding:20px 30px;border-bottom:1px solid #e6e8eb;${X};font-weight:700;font-size:26px;color:#1f2328">
          <svg width="34" height="34" viewBox="0 0 24 24"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" fill="${c.acento}"/><path d="M19 15l.9 2.4 2.4.9-2.4.9L19 21.6l-.9-2.4-2.4-.9 2.4-.9z" fill="${c.sol}"/></svg>${ctx.esc(ctx.sub(d.app || 'Assistente de IA'))}</div>
        <div style="padding:26px 30px 30px">
          <div style="display:flex;justify-content:flex-end"><div style="max-width:76%;background:${c.acento};color:#fff;border-radius:24px 24px 6px 24px;padding:18px 24px;${X};font-weight:500;font-size:29px;line-height:1.35">${tx(ctx, d.pedido, '#fff', '#fff')}</div></div>
          <div style="margin-top:26px;display:flex;gap:16px"><div style="flex:none;width:44px;height:44px;border-radius:50%;background:${c.realce};display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" fill="${c.acento}"/></svg></div>
            <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start;max-width:${d.respW ?? 600}px">${resp}</div></div></div></div>
      ${d.anotacao ? `<div style="position:absolute;left:${d.anotX ?? 120}px;top:${d.anotY ?? 1010}px;z-index:16;${HM};font-size:44px;line-height:1.1;color:#C0262D;transform:rotate(-5deg)">${tx(ctx, d.anotacao, '#C0262D', '#C0262D')}</div>` : ''}
      ${d.print ? `<div style="position:absolute;right:${d.printR ?? 48}px;top:${d.printY ?? 820}px;width:${d.printW ?? 380}px;z-index:18;transform:rotate(4deg)">
        ${fita((d.printW ?? 380) / 2 - 65, -22, -4)}
        ${corte(ctx, d.print.mapa, d.print.caixa, d.printW ?? 380, { raio: 10 })}</div>` : ''}
      ${pe(d, ctx, { mute: c.cinza })}`;
  },

  // H) Ofício corrigido: folha datilografada no padrão ofício, com a correção em caneta vermelha.
  // d: kicker, titulo, folha {cab, local, dest, vocativo, corpo [..], fecho, assina}, correcoes [{t, x, y, giro}], print {mapa, caixa}
  oficio: (d, ctx) => {
    const c = ctx.cores, { X, M } = F(c), a = area(ctx), f = d.folha;
    const top = a.top + 96, fy = d.folhaY ?? 420;
    const risca = h => h.replace(/~~(.+?)~~/g, '<s style="text-decoration-color:#D7262E;text-decoration-thickness:5px">$1</s>');
    const P = (s, extra = '') => `<div style="${CP};font-size:28px;line-height:1.45;color:#1b1b1b;${extra}">${risca(tx(ctx, s, '#1b1b1b', '#000'))}</div>`;
    const corpo = lista(f.corpo).map(s => P(s, 'text-indent:60px;margin-top:10px')).join('');
    const corr = lista(d.correcoes).map(k => `<div style="position:absolute;left:${k.x}px;top:${k.y}px;${HM};font-size:${k.px || 40}px;line-height:1;color:#D7262E;transform:rotate(${k.giro ?? -6}deg);white-space:nowrap">${tx(ctx, k.t, '#D7262E', '#D7262E')}</div>`).join('');
    return `${fundoEscuro(c)}
      ${topo(d, ctx)}
      ${titulo(d, ctx, { top, px: 92 })}
      <div style="position:absolute;left:70px;top:${fy}px;width:880px;min-height:${d.folhaH ?? 700}px;background:#FFFEFA;border-radius:4px;transform:rotate(-1.4deg);box-shadow:0 30px 60px rgba(0,0,0,.5);padding:44px 56px;z-index:10">
        ${P(f.cab, 'font-weight:700')}
        ${P(f.local, 'text-align:right;margin-top:8px')}
        ${P(f.dest, 'margin-top:18px')}
        ${P(f.vocativo, 'margin-top:18px')}
        ${corpo}
        ${P(f.fecho, 'text-indent:60px;margin-top:18px')}
        ${P(f.assina, 'text-align:center;margin-top:30px')}
        ${corr}</div>
      ${d.print ? `<div style="position:absolute;right:${d.printR ?? 44}px;top:${d.printY ?? 940}px;width:${d.printW ?? 420}px;z-index:18;transform:rotate(3deg)">
        <div style="${M};font-size:17px;color:${c.acentoClaro};margin-bottom:10px">${ctx.esc(ctx.sub(d.print.rot || 'No mapa'))}</div>
        ${corte(ctx, d.print.mapa, d.print.caixa || 'comoCai', d.printW ?? 420, { raio: 10 })}</div>` : ''}
      ${pe(d, ctx)}`;
  },

  // I) Quadradinhos: cada questão já aplicada vira um quadrado colorido pelo grupo, com legenda e a conta dos mapas.
  // d: kicker, titulo, sub, grupos [{n, rot, cor}], colunas, lado, nota
  quadrados: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const top = a.top + 96, qy = d.quadY ?? 470, lado = d.lado ?? 126, cols = d.colunas ?? 6;
    const cores = { acento: c.acento, sol: c.sol };
    const qs = lista(d.grupos).flatMap(g => Array.from({ length: g.n }, () => cores[g.cor] || g.cor));
    const grade = qs.map((cor, i) => `<div style="width:${lado}px;height:${lado}px;border-radius:14px;background:${cor};box-shadow:inset 0 -8px 0 rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;${T};font-size:${lado * .42}px;color:${cor === c.sol ? c.tinta : '#fff'}">${i + 1}</div>`).join('');
    const leg = lista(d.grupos).map(g => `<div style="display:flex;align-items:center;gap:14px"><i style="width:30px;height:30px;border-radius:6px;background:${cores[g.cor] || g.cor}"></i><span style="${X};font-weight:700;font-size:29px;color:#fff">${tx(ctx, g.rot, c.acentoClaro, '#fff')}</span></div>`).join('');
    return `${fundoEscuro(c)}
      ${topo(d, ctx)}
      ${titulo(d, ctx, { top, px: 90 })}
      ${subt(d, ctx, { top: top + (d.subDy ?? 190) })}
      <div style="position:absolute;left:64px;top:${qy}px;display:grid;grid-template-columns:repeat(${cols},${lado}px);gap:${d.gap ?? 26}px;z-index:10">${grade}</div>
      <div style="position:absolute;left:64px;right:64px;top:${qy + Math.ceil(qs.length / cols) * (lado + (d.gap ?? 26)) + 10}px;display:flex;gap:40px;z-index:10">${leg}</div>
      ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${d.notaY ?? 1060}px;z-index:10;${X};font-weight:600;font-size:31px;line-height:1.3;color:rgba(255,255,255,.9);background:rgba(255,255,255,.08);border-left:6px solid ${c.sol};padding:16px 22px;border-radius:0 12px 12px 0">${tx(ctx, d.nota, c.sol, '#fff')}</div>` : ''}
      ${pe(d, ctx)}`;
  },
};
