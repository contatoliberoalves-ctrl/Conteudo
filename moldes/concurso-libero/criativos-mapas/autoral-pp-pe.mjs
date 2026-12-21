// Família "autoral" dos criativos dos Mapas do Edital Polícia Penal PE: peças pensadas para o policial penal
// (placa de regras do RDD, escada das frações do art. 112, riscos na parede, o que mudou na lei), mais os
// desenhos do autoral da PC PE com conteúdo próprio. Textos em kits/criativos/mapas-pp-pe-autoral.json.
import { layouts as base, lista, F, corte, tx, area, pe, fundoEscuro, padraoDe } from './autoral-pc-pe.mjs';

const ST = `font-family:'Saira Stencil One','Big Shoulders Display',sans-serif;font-weight:400`;

// muro de blocos (textura do tema em escala grande)
const muro = (c, cor = '#ffffff', op = .10, lado = 260) => `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${c.fundo2},${c.fundo})"></div>
  <div style="position:absolute;inset:0;background-image:${padraoDe(c)(cor, op, lado)}"></div>
  <div style="position:absolute;inset:0;box-shadow:inset 0 0 220px rgba(0,0,0,.55)"></div>`;

const topo = (d, ctx, cor = '#fff') => {
  const c = ctx.cores, { M } = F(c), a = area(ctx);
  return `<div style="position:absolute;left:64px;right:64px;top:${a.top}px;display:flex;justify-content:space-between;align-items:center;z-index:30">${ctx.marca(30, cor, c.acentoClaro)}<div style="${M};font-size:22px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.kicker || ''))}</div></div>`;
};

export const layouts = {
  ...base,

  // A) Placa de regras: chapa de metal parafusada no muro, números em estêncil, e o recorte do mapa ao lado.
  // d: kicker, titulo, cabeca, itens [{n, t}], print {mapa, caixa}, nota, rodape
  placa: (d, ctx) => {
    const c = ctx.cores, { T, X, M, H } = F(c), a = area(ctx);
    const parafuso = (x, y) => `<div style="position:absolute;${x}:18px;${y}:18px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#9aa0a6 55%,#5d6368);box-shadow:0 1px 2px rgba(0,0,0,.5)"></div>`;
    const itens = lista(d.itens).map(it => `<div style="display:flex;align-items:center;gap:22px;padding:16px 0;border-top:3px solid ${c.tinta}22">
      <div style="${ST};font-size:${it.px || 64}px;line-height:.95;color:${c.tinta};flex:none;width:${d.colN ?? 250}px">${ctx.esc(ctx.sub(it.n))}</div>
      <div style="${X};font-weight:700;font-size:27px;line-height:1.22;color:${c.corpo}">${tx(ctx, it.t, c.acentoTexto, c.tinta)}</div></div>`).join('');
    const top = a.top + 100;
    return `${muro(c)}
      ${topo(d, ctx)}
      <div style="position:absolute;left:64px;right:64px;top:${top}px;z-index:10">
        <div style="${T};font-size:${d.ts || 92}px;line-height:.92;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;left:56px;top:${top + (d.placaDy ?? 200)}px;width:${d.placaW ?? 620}px;background:linear-gradient(160deg,#F7F5F0,#DCD8D0);border-radius:14px;box-shadow:0 26px 50px rgba(0,0,0,.55),inset 0 0 0 4px rgba(0,0,0,.06);padding:0 34px 26px;z-index:12;transform:rotate(-1deg)">
        ${parafuso('left', 'top')}${parafuso('right', 'top')}${parafuso('left', 'bottom')}${parafuso('right', 'bottom')}
        <div style="margin:0 -34px 10px;background:${c.acento};border-radius:14px 14px 0 0;padding:26px 40px 20px;${ST};font-size:${d.cabecaPx || 40}px;line-height:1;color:${c.tinta};text-align:center;letter-spacing:.02em">${ctx.esc(ctx.sub(d.cabeca))}</div>
        ${itens}</div>
      ${d.print ? `<div style="position:absolute;right:44px;top:${top + (d.printDy ?? 250)}px;width:${d.printW ?? 340}px;z-index:14;transform:rotate(3deg)">
        <div style="${M};font-size:17px;color:${c.acentoClaro};margin-bottom:10px">${ctx.esc(ctx.sub(d.print.rot || 'No mapa'))}</div>
        ${corte(ctx, d.print.mapa, d.print.caixa || 'banca', d.printW ?? 340, { raio: 10 })}
        <div style="${H};font-size:${d.notaPx || 40}px;line-height:1.05;color:#fff;margin-top:16px">${tx(ctx, d.nota, c.acentoClaro, '#fff')}</div></div>` : ''}
      ${d.rodape ? `<div style="position:absolute;left:64px;right:64px;bottom:${a.bot + 120}px;z-index:20;${X};font-weight:600;font-size:30px;line-height:1.3;color:rgba(255,255,255,.88)">${tx(ctx, d.rodape, c.acentoClaro, '#fff')}</div>` : ''}
      ${pe(d, ctx)}`;
  },

  // B) Escada das frações: régua vertical com cada fração do art. 112 e quem cumpre, do menor ao maior.
  // d: kicker, titulo, degraus [{n, t}], print {mapa, caixa}, rodape
  regua: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const deg = lista(d.degraus), N = deg.length, alt = d.passo ?? 92, y0 = a.top + (d.escadaDy ?? 250);
    const mix = i => { const t = N > 1 ? i / (N - 1) : 1; return `color-mix(in srgb, ${c.acentoClaro} ${Math.round(t * 100)}%, ${c.claro || '#F6D2B4'})`; };
    const linhas = deg.map((g, i) => `<div style="position:absolute;left:64px;right:64px;top:${y0 + i * alt}px;height:${alt}px;display:flex;align-items:center;gap:30px">
      <div style="position:relative;flex:none;width:44px;height:${alt}px;display:flex;align-items:center;justify-content:center">
        <div style="position:absolute;top:0;bottom:0;width:6px;background:rgba(255,255,255,.16);${i === 0 ? 'top:50%;' : ''}${i === N - 1 ? 'bottom:50%;' : ''}"></div>
        <div style="position:relative;width:30px;height:30px;border-radius:50%;background:${mix(i)};box-shadow:0 0 0 6px ${c.fundo}"></div></div>
      <div style="${ST};font-size:${g.px || 74}px;line-height:1;color:${mix(i)};flex:none;width:${d.colN ?? 220}px">${ctx.esc(g.n)}</div>
      <div style="${X};font-weight:600;font-size:29px;line-height:1.2;color:rgba(255,255,255,.9)">${tx(ctx, g.t, c.acentoClaro, '#fff')}</div></div>`).join('');
    return `${fundoEscuro(c)}
      ${topo(d, ctx)}
      <div style="position:absolute;left:64px;right:64px;top:${a.top + 100}px;z-index:10">
        <div style="${T};font-size:${d.ts || 96}px;line-height:.92;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;inset:0;z-index:10">${linhas}</div>
      ${d.rodape ? `<div style="position:absolute;left:64px;right:64px;top:${y0 + N * alt + 26}px;z-index:12;${X};font-weight:600;font-size:30px;line-height:1.32;color:rgba(255,255,255,.82)">${tx(ctx, d.rodape, c.acentoClaro, '#fff')}</div>` : ''}
      ${pe(d, ctx)}`;
  },

  // C) Riscos na parede: o muro com riscos de giz em grupos de 5, a conta dos mapas por dia.
  // d: kicker, titulo, sub, dias, porLinha, nota
  riscos: (d, ctx) => {
    const c = ctx.cores, { T, X, M, H } = F(c), a = area(ctx);
    const dias = +d.dias || 85, grupos = Math.ceil(dias / 5), porLinha = d.porLinha ?? 6;
    let s = 0;
    const rnd = () => { s = (s * 9301 + 49297 + 1) % 233280; return s / 233280; };
    const grupo = n => {
      const p = [];
      for (let k = 0; k < Math.min(n, 4); k++) { const x = 14 + k * 22 + rnd() * 4, i = rnd() * 6 - 3; p.push(`<path d="M${x.toFixed(1)} ${(12 + rnd() * 6).toFixed(1)} L${(x + i).toFixed(1)} ${(92 - rnd() * 6).toFixed(1)}"/>`); }
      if (n === 5) p.push(`<path d="M4 ${(70 + rnd() * 8).toFixed(1)} L${(100 + rnd() * 6).toFixed(1)} ${(26 + rnd() * 8).toFixed(1)}"/>`);
      return `<svg width="${d.riscoW ?? 120}" height="${Math.round((d.riscoW ?? 120) * 104 / 120)}" viewBox="0 0 110 104" fill="none" stroke="rgba(255,255,255,.88)" stroke-width="6.5" stroke-linecap="round" style="filter:url(#giz)">${p.join('')}</svg>`;
    };
    const gs = Array.from({ length: grupos }, (_, g) => grupo(Math.min(5, dias - g * 5))).join('');
    return `${muro(c, '#ffffff', .09, 240)}
      <svg width="0" height="0" style="position:absolute"><filter id="giz"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="5"/></filter></svg>
      ${topo(d, ctx)}
      <div style="position:absolute;left:64px;right:64px;top:${a.top + 100}px;z-index:10">
        <div style="${T};font-size:${d.ts || 104}px;line-height:.92;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div>
        <div style="${X};font-weight:500;font-size:31px;line-height:1.32;color:rgba(255,255,255,.86);margin-top:20px;max-width:900px">${tx(ctx, d.sub, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;left:70px;right:70px;top:${d.riscosY ?? 520}px;display:grid;grid-template-columns:repeat(${porLinha},1fr);row-gap:${d.gapRiscos ?? 22}px;justify-items:center;z-index:10;transform:rotate(-1.5deg)">${gs}</div>
      ${d.nota ? `<div style="position:absolute;right:70px;top:${d.notaY ?? 1000}px;z-index:12;${H};font-size:${d.notaPx || 50}px;line-height:1.05;color:${c.acentoClaro};text-align:right;transform:rotate(-3deg)">${tx(ctx, d.nota, '#fff', c.acentoClaro)}</div>` : ''}
      ${pe(d, ctx)}`;
  },

  // D) O que mudou na lei: livro de registro com o antigo riscado e o novo, com a lei ao lado.
  // d: kicker, titulo, linhas [{tema, antes, agora, lei}], rodape
  mudou: (d, ctx) => {
    const c = ctx.cores, { T, X, M } = F(c), a = area(ctx);
    const rows = lista(d.linhas).map(l => `<div style="padding:20px 0;border-bottom:2px solid ${c.borda}">
      <div style="${M};font-size:17px;color:${c.acentoTexto}">${ctx.esc(l.tema)}</div>
      <div style="display:flex;align-items:baseline;gap:18px;margin-top:10px;flex-wrap:wrap">
        <span style="${X};font-weight:600;font-size:30px;color:${c.cinza};text-decoration:line-through;text-decoration-color:${c.acento};text-decoration-thickness:4px">${ctx.esc(l.antes)}</span>
        <span style="${T};font-size:38px;color:${c.acento}">→</span>
        <span style="${X};font-weight:800;font-size:33px;color:${c.tinta}">${tx(ctx, l.agora, c.acentoTexto, c.tinta)}</span></div>
      <div style="${X};font-weight:500;font-size:22px;color:${c.cinza};margin-top:6px">${ctx.esc(l.lei)}</div></div>`).join('');
    return `${fundoEscuro(c)}
      ${topo(d, ctx)}
      <div style="position:absolute;left:64px;right:64px;top:${a.top + 100}px;z-index:10">
        <div style="${T};font-size:${d.ts || 92}px;line-height:.92;color:#fff;text-transform:uppercase">${tx(ctx, d.titulo, c.acentoClaro, '#fff')}</div></div>
      <div style="position:absolute;left:56px;right:56px;top:${a.top + (d.livroDy ?? 300)}px;background:${c.papel};border-radius:10px;padding:10px 40px 18px 64px;box-shadow:0 26px 50px rgba(0,0,0,.5);z-index:10">
        <div style="position:absolute;left:34px;top:0;bottom:0;width:3px;background:${c.acento}66"></div>${rows}</div>
      ${d.rodape ? `<div style="position:absolute;left:64px;right:64px;bottom:${a.bot + 120}px;z-index:12;${X};font-weight:700;font-size:31px;line-height:1.3;color:#fff">${tx(ctx, d.rodape, c.acentoClaro, '#fff')}</div>` : ''}
      ${pe(d, ctx)}`;
  },
};
