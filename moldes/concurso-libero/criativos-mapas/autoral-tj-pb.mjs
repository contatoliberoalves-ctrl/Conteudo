// Criativos autorais dos Mapas do Edital TJPB Analista (FGV): peças que não existem nos 30 modelos,
// no clima do tema "Sol nascente" do kit: raios de sol com as matérias, folha de resposta da discursiva,
// fila dos 300, placar da nota, as quatro que mais caíram, a palavra que muda o crime, calendário de janeiro,
// contagem de prazo em dias úteis, estante de PDFs, "Para fixar" e as 5 horas de prova.
// Textos no JSON (kits/criativos/mapas-tj-pb-autoral.json); cores e fontes de fatos.cores.
import { aux } from './autoral-tj-sp.mjs';

const { PROP, F, folha, mini, corte, REG, caixaDe, diasAte, area, topo, botao, fundoEscuro, fundoPapel, titulo, texto, kicker, lista } = aux;
const W = 1080;

// cabeçalho padrão: kicker + título + sub, a partir de y
const cabeca = (ctx, d, y, { cor = '#fff', ts, sub = true, centro = false, max = 952 } = {}) => {
  const c = ctx.cores, hl = cor === '#fff' ? c.acentoClaro : c.acento;
  return `<div style="position:absolute;left:64px;right:64px;top:${y}px;z-index:10;${centro ? 'text-align:center' : ''}">
    ${kicker(ctx, d.kicker, cor === '#fff' ? c.acentoClaro : c.acentoTexto, 'margin-bottom:16px')}
    ${titulo(ctx, d.titulo, ts ?? d.ts ?? (ctx.st ? 92 : 78), cor, hl)}
    ${sub && d.sub ? texto(ctx, d.sub, d.ss ?? (ctx.st ? 34 : 30), cor === '#fff' ? 'rgba(255,255,255,.8)' : c.corpo, hl, `margin-top:18px;max-width:${max}px;${centro ? 'margin-left:auto;margin-right:auto' : ''}`) : ''}</div>`;
};
// meio-sol (a textura do kit) como decoração
const meioSol = (cor, px, op = .18) => `<svg width="${px}" height="${px / 2}" viewBox="0 0 200 100" style="display:block;opacity:${op}">${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (i + .5) / 9; return `<line x1="${100 - Math.cos(a) * 52}" y1="${100 - Math.sin(a) * 52}" x2="${100 - Math.cos(a) * 92}" y2="${100 - Math.sin(a) * 92}" stroke="${cor}" stroke-width="7" stroke-linecap="round"/>`; }).join('')}<path d="M58 100 a42 42 0 0 1 84 0Z" fill="${cor}"/></svg>`;
const porDisc = ctx => String(ctx.fatos.porDisciplina || '').split(' · ').map(s => { const m = s.match(/^(.*\S)\s+(\d+)$/); return m ? { t: m[1], n: +m[2] } : null; }).filter(Boolean);

export const layouts = {
  // Sol com um raio por matéria (comprimento = nº de mapas). d: kicker, titulo, sub, nota
  raios: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const it = d.itens || porDisc(ctx), max = Math.max(...it.map(i => i.n));
    const cx = W / 2, cy = st ? 1330 : 1010, r0 = 112, lmax = st ? 210 : 190;
    const raios = it.map((i, k) => {
      const a = Math.PI * (k + .5) / it.length, len = 40 + (i.n / max) * lmax, deg = 180 - a * 180 / Math.PI, vira = deg > 90;
      return `<div style="position:absolute;left:${cx}px;top:${cy}px;width:0;height:0;transform:rotate(${-deg}deg);z-index:4">
          <div style="position:absolute;left:${r0 + 10}px;width:${len - 10}px;top:-11px;height:22px;border-radius:11px;background:linear-gradient(90deg,${c.acentoClaro},${c.acentoClaro}AA)"></div>
          <div style="position:absolute;left:${r0 + len + 14}px;top:-17px;height:34px;display:flex;align-items:center;gap:10px;white-space:nowrap;${vira ? 'transform:rotate(180deg);flex-direction:row-reverse' : ''}">
            <span style="${T};font-size:30px;color:#fff">${i.n}</span><span style="${X};font-weight:600;font-size:19px;color:rgba(255,255,255,.8)">${ctx.esc(i.t)}</span></div></div>`;
    }).join('');
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    ${raios}
    <div style="position:absolute;left:${cx - r0}px;top:${cy - r0}px;width:${r0 * 2}px;height:${r0 * 2}px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#FFE08A,${c.acentoClaro});z-index:7;box-shadow:0 0 90px ${c.acentoClaro}88;display:flex;flex-direction:column;align-items:center;padding-top:26px">
      <div style="${T};font-size:52px;line-height:1;color:${c.btnTexto}">${ctx.esc(ctx.sub(d.centro || '{{mapas}}'))}</div>
      <div style="${M};font-size:16px;color:${c.btnTexto};margin-top:6px">mapas</div></div>
    <div style="position:absolute;left:0;right:0;top:${cy}px;bottom:0;background:${c.fundo};z-index:8;border-top:3px solid ${c.acentoClaro}55"></div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${cy + 36}px;z-index:9;text-align:center">${texto(ctx, d.nota, st ? 34 : 30, 'rgba(255,255,255,.82)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d, { centro: !!st })}`;
  },

  // Folha de resposta da discursiva: linhas numeradas, o roteiro do estudo de caso à mão e etiquetas na margem.
  // d: kicker, titulo, sub, linhas [{tag, texto}], total (30), nota, print {mapa, caixa|regiao, largura}
  folhaResposta: (d, ctx) => {
    const c = ctx.cores, { T, M, X, MAO } = F(c), st = ctx.st, a = area(ctx);
    const lh = st ? 54 : 46, top = d.folhaY ?? (st ? 760 : 520), n = d.visiveis ?? (st ? 12 : 11);
    const cores = [c.acento, '#0BA457', '#E07B00', '#E5484D'];
    let linha = 0;
    const blocos = lista(d.linhas).map((b, k) => {
      const ls = String(ctx.sub(b.texto)).split('\n');
      const html = ls.map((s, j) => `<div style="position:absolute;left:150px;right:30px;top:${(linha + j) * lh - 6}px;${MAO};font-size:${st ? 40 : 35}px;line-height:${lh}px;color:#1F2A6B;white-space:nowrap">${ctx.esc(s)}</div>`).join('');
      const tag = `<div style="position:absolute;left:-14px;top:${linha * lh + 6}px;${M};font-size:15px;color:#fff;background:${cores[k % 4]};padding:6px 10px;border-radius:6px;transform:rotate(-4deg)">${ctx.esc(ctx.sub(b.tag))}</div>`;
      linha += ls.length + (k < d.linhas.length - 1 ? 0 : 0);
      return html + tag;
    }).join('');
    const nums = Array.from({ length: n }, (_, i) => `<div style="position:absolute;left:0;right:0;top:${i * lh}px;height:${lh}px;border-bottom:2px solid #C9D3E8"><span style="position:absolute;left:96px;bottom:4px;${M};font-size:15px;color:#9AA3B8">${String(i + 1).padStart(2, '0')}</span></div>`).join('');
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    <div style="position:absolute;left:56px;right:56px;top:${top}px;z-index:6;background:#FDFCF8;border-radius:10px;padding:${st ? '30px 0 40px' : '24px 0 30px'};box-shadow:0 40px 90px rgba(0,0,0,.5);transform:rotate(-1deg)">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:0 34px 18px 140px;${M};font-size:17px;color:${c.cinza}"><span>${ctx.esc(ctx.sub(d.cabecalho || 'Folha de resposta · estudo de caso'))}</span><span>${ctx.esc(ctx.sub(d.pontos || '40 pontos'))}</span></div>
      <div style="position:relative;height:${n * lh}px">
        <div style="position:absolute;left:128px;top:-10px;bottom:-10px;width:2px;background:#E9A0A0"></div>
        ${nums}${blocos}</div>
      <div style="padding:14px 34px 0 140px;${M};font-size:17px;color:${c.cinza}">${ctx.esc(ctx.sub(d.rodape || '… até a linha 30'))}</div></div>
    ${d.print ? `<div data-livre style="position:absolute;right:46px;top:${d.printY ?? (top + n * lh + (st ? 30 : 10))}px;z-index:9;transform:rotate(3deg);border:7px solid #fff;box-shadow:0 20px 40px rgba(0,0,0,.45)">${corte(ctx.mapa(d.print.mapa), caixaDe(d.print), d.print.largura || 560)}</div>` : ''}
    ${d.nota ? `<div style="position:absolute;left:64px;width:${d.notaW ?? 420}px;top:${d.notaY ?? (top + n * lh + (st ? 150 : 110))}px;z-index:9">${texto(ctx, d.nota, st ? 32 : 28, 'rgba(255,255,255,.85)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d)}`;
  },

  // Fila: 300 quadradinhos (discursivas corrigidas), os primeiros em destaque (vagas). d: kicker, titulo, sub, total, destaque, legendas {destaque, resto}, nota
  fila: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const tot = d.total ?? 300, dest = d.destaque ?? 25, col = d.colunas ?? 20, q = d.q ?? (st ? 40 : 34), g = d.g ?? (st ? 7 : 6);
    const gw = col * q + (col - 1) * g, top = d.gradeY ?? (st ? 760 : 486);
    const cel = Array.from({ length: tot }, (_, i) => `<div style="width:${q}px;height:${q}px;border-radius:${q * .22}px;${i < dest ? `background:${c.acentoClaro};box-shadow:0 0 14px ${c.acentoClaro}66` : `background:${c.lilas}33;border:2px solid ${c.lilas}88`}"></div>`).join('');
    const rows = Math.ceil(tot / col), gh = rows * q + (rows - 1) * g;
    const L = d.legendas || {};
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    <div style="position:absolute;left:${(W - gw) / 2}px;top:${top}px;display:grid;grid-template-columns:repeat(${col},${q}px);gap:${g}px;z-index:6">${cel}</div>
    <div style="position:absolute;left:${(W - gw) / 2}px;top:${top - 40}px;${M};font-size:18px;color:${c.acentoClaro};z-index:6">1º</div>
    <div style="position:absolute;right:${(W - gw) / 2}px;top:${top + gh + 10}px;${M};font-size:18px;color:${c.lilas};z-index:6">${tot}º</div>
    <div style="position:absolute;left:${(W - gw) / 2}px;right:${(W - gw) / 2}px;top:${top + gh + (st ? 64 : 48)}px;z-index:6;display:flex;flex-direction:column;gap:14px">
      ${L.destaque ? `<div style="display:flex;align-items:center;gap:14px;${X};font-weight:600;font-size:${st ? 30 : 26}px;color:#fff"><span style="width:26px;height:26px;border-radius:6px;background:${c.acentoClaro};flex:none"></span>${ctx.r(L.destaque, c.acentoClaro, '#fff')}</div>` : ''}
      ${L.resto ? `<div style="display:flex;align-items:center;gap:14px;${X};font-weight:600;font-size:${st ? 30 : 26}px;color:#fff"><span style="width:22px;height:22px;border-radius:6px;background:${c.lilas}33;border:2px solid ${c.lilas};flex:none"></span>${ctx.r(L.resto, c.acentoClaro, '#fff')}</div>` : ''}
      ${d.nota ? texto(ctx, d.nota, st ? 30 : 26, 'rgba(255,255,255,.7)', c.acentoClaro, 'margin-top:8px') : ''}</div>
    ${botao(ctx, d)}`;
  },

  // Placar da nota: 60 + 40 = 100 em placas de virar, com os mínimos. d: kicker, titulo, placas [{rot, n, min}], total, nota
  placar: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const placa = (n, px, cor = '#fff', bg = '#2A2552') => `<div style="display:flex;gap:10px">${String(n).split('').map(ch => `<div style="position:relative;width:${px * .66}px;height:${px * 1.02}px;border-radius:${px * .1}px;background:linear-gradient(180deg,${bg} 50%,${bg}E6 50%);box-shadow:0 14px 30px rgba(0,0,0,.45),inset 0 0 0 2px rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;${T};font-size:${px * .82}px;color:${cor};letter-spacing:0">${ch}<div style="position:absolute;left:0;right:0;top:50%;height:3px;background:rgba(0,0,0,.45)"></div></div>`).join('')}</div>`;
    const P = lista(d.placas), y = d.placarY ?? (st ? 780 : 500);
    const cols = P.map(p => `<div style="display:flex;flex-direction:column;align-items:center;gap:16px">
        <div style="${M};font-size:${st ? 24 : 21}px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(p.rot))}</div>
        ${placa(p.n, st ? 150 : 124)}
        <div style="${X};font-weight:600;font-size:${st ? 27 : 23}px;color:rgba(255,255,255,.75);text-align:center;line-height:1.25">${ctx.r(p.min || '', c.acentoClaro, '#fff')}</div></div>`);
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150, { centro: true })}
    <div style="position:absolute;left:40px;right:40px;top:${y}px;z-index:6;display:flex;justify-content:center;align-items:flex-start;gap:${st ? 34 : 26}px">
      ${cols[0] || ''}<div style="${T};font-size:${st ? 100 : 84}px;color:${c.acentoClaro};margin-top:${st ? 70 : 56}px">+</div>${cols[1] || ''}</div>
    <div style="position:absolute;left:0;right:0;top:${y + (st ? 340 : 290)}px;z-index:6;display:flex;justify-content:center;align-items:center;gap:26px">
      <div style="${T};font-size:${st ? 100 : 84}px;color:${c.acentoClaro}">=</div>${placa(d.total ?? 100, st ? 190 : 150, c.btnTexto, c.acentoClaro)}</div>
    ${d.nota ? `<div style="position:absolute;left:84px;right:84px;top:${y + (st ? 600 : 500)}px;z-index:6;text-align:center">${texto(ctx, d.nota, st ? 34 : 28, 'rgba(255,255,255,.85)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d, { centro: true })}`;
  },

  // Quatro matérias em blocos 2×2 com miniaturas e um selo central. d: kicker, titulo, sub, itens [{t, n, mapa}], selo {n, t}
  quatro: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const top = d.blocosY ?? (st ? 800 : 480), bw = 466, bh = st ? 330 : 290;
    const it = lista(d.itens).map((i, k) => `<div style="position:absolute;left:${64 + (k % 2) * (bw + 20)}px;top:${top + Math.floor(k / 2) * (bh + 20)}px;width:${bw}px;height:${bh}px;border-radius:18px;background:rgba(255,255,255,.06);border:2px solid ${c.lilas}55;overflow:hidden;z-index:6">
        <div data-livre style="position:absolute;right:-40px;bottom:-36px;transform:rotate(-8deg);opacity:.95">${folha(mini(ctx, i.mapa), 250)}</div>
        <div style="position:absolute;left:28px;top:24px;right:20px">
          <div style="${T};font-size:${st ? 96 : 84}px;line-height:.9;color:${c.acentoClaro}">${ctx.esc(String(i.n))}</div>
          <div style="${M};font-size:17px;color:rgba(255,255,255,.65);margin-top:6px">mapas</div>
          <div style="${X};font-weight:700;font-size:${st ? 32 : 28}px;color:#fff;margin-top:8px;max-width:240px;line-height:1.1">${ctx.esc(ctx.sub(i.t))}</div></div></div>`).join('');
    const s = d.selo, sy = top + bh + 10 - 90;
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    ${it}
    ${s ? `<div style="position:absolute;left:${W / 2 - 92}px;top:${sy}px;width:184px;height:184px;border-radius:50%;background:${c.acentoClaro};z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 10px ${c.fundo},0 20px 40px rgba(0,0,0,.4);transform:rotate(-8deg)">
      <div style="${T};font-size:64px;line-height:.9;color:${c.btnTexto}">${ctx.esc(ctx.sub(s.n))}</div><div style="${M};font-size:16px;color:${c.btnTexto};margin-top:6px;text-align:center;line-height:1.2">${ctx.esc(ctx.sub(s.t))}</div></div>` : ''}
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${top + 2 * bh + 46}px;z-index:6">${texto(ctx, d.nota, st ? 34 : 30, 'rgba(255,255,255,.85)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d)}`;
  },

  // Duas palavras que a banca troca, lado a lado, e o recorte do mapa. d: kicker, titulo, sub, palavras [{p, rot}], sinal, print {mapa, caixa|regiao}
  troca: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const P = lista(d.palavras), y = d.palavrasY ?? (st ? 800 : 470), cw = 410;
    const card = (p, k) => `<div style="width:${cw}px;border-radius:18px;padding:30px 30px 26px;background:${k ? '#fff' : c.acentoClaro};transform:rotate(${k ? 2.5 : -2.5}deg);box-shadow:0 24px 50px rgba(0,0,0,.45)">
        <div style="${T};font-size:${st ? 76 : 66}px;line-height:1;color:${c.btnTexto};letter-spacing:-.02em">${ctx.esc(ctx.sub(p.p))}</div>
        <div style="${X};font-weight:700;font-size:${st ? 30 : 27}px;color:${k ? c.acento : c.btnTexto};margin-top:14px;line-height:1.2">${ctx.r(p.rot, k ? c.acento : c.btnTexto, k ? c.tinta : c.btnTexto)}</div></div>`;
    const ph = d.print ? Math.round(952 * caixaDe(d.print)[3] / caixaDe(d.print)[2]) : 0;
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    <div style="position:absolute;left:64px;right:64px;top:${y}px;z-index:6;display:flex;justify-content:space-between;align-items:center">
      ${P[0] ? card(P[0], 0) : ''}<div style="${T};font-size:90px;color:#fff">${ctx.esc(d.sinal || '≠')}</div>${P[1] ? card(P[1], 1) : ''}</div>
    ${d.print ? `<div style="position:absolute;left:64px;top:${d.printY ?? (y + (st ? 330 : 270))}px;z-index:5;border-radius:12px;overflow:hidden;border:6px solid #fff;box-shadow:0 24px 50px rgba(0,0,0,.45)">${corte(ctx.mapa(d.print.mapa), caixaDe(d.print), 940)}</div>` : ''}
    ${botao(ctx, d)}`;
  },

  // Calendário do mês da prova com o dia marcado e contagem calculada no render.
  // d: kicker, titulo ({{dias}}), sub, ano, mes (1-12), dia, data (ISO), rotuloDia, nota
  calendario: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const dias = diasAte(d.data), sub = s => String(s || '').replace(/\{\{dias\}\}/g, dias);
    const ini = new Date(Date.UTC(d.ano, d.mes - 1, 1)).getUTCDay(), nd = new Date(Date.UTC(d.ano, d.mes, 0)).getUTCDate();
    const cel = [];
    for (let i = 0; i < ini; i++) cel.push('<div></div>');
    for (let n = 1; n <= nd; n++) {
      const on = n === d.dia, dom = (ini + n - 1) % 7 === 0;
      cel.push(`<div style="height:${st ? 80 : 66}px;display:flex;align-items:center;justify-content:center;position:relative;${T};font-size:${st ? 40 : 34}px;color:${on ? c.btnTexto : dom ? c.acentoClaro + 'CC' : 'rgba(255,255,255,.82)'}">
        ${on ? `<div style="position:absolute;left:50%;top:50%;width:${st ? 104 : 88}px;height:${st ? 104 : 88}px;margin:${st ? -52 : -44}px 0 0 ${st ? -52 : -44}px;border-radius:50%;background:${c.acentoClaro};box-shadow:0 0 50px ${c.acentoClaro}AA"></div>` : ''}<span style="position:relative;${on && d.rotuloDia ? 'margin-top:-14px' : ''}">${n}</span>
        ${on && d.rotuloDia ? `<div style="position:absolute;left:0;right:0;top:50%;margin-top:${st ? 16 : 12}px;text-align:center;${M};font-size:13px;color:${c.btnTexto};white-space:nowrap">${ctx.esc(ctx.sub(d.rotuloDia))}</div>` : ''}</div>`);
    }
    const y = d.calY ?? (st ? 760 : 500);
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, { ...d, titulo: sub(d.titulo), sub: sub(d.sub) }, st ? 360 : 150)}
    <div style="position:absolute;left:64px;right:64px;top:${y}px;z-index:6;border-radius:22px;background:rgba(255,255,255,.05);border:2px solid ${c.lilas}44;padding:${st ? '34px 30px 44px' : '26px 26px 34px'}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:${st ? 22 : 14}px"><div style="${T};font-size:${st ? 44 : 38}px;color:#fff">${ctx.esc(ctx.sub(d.mesNome || ''))}</div><div style="${M};font-size:20px;color:${c.acentoClaro}">${ctx.esc(String(d.ano))}</div></div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);row-gap:${st ? 10 : 6}px">${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(s => `<div style="${M};font-size:18px;color:rgba(255,255,255,.5);text-align:center">${s}</div>`).join('')}${cel.join('')}</div></div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${d.notaY ?? (y + (st ? 720 : 590))}px;z-index:6">${texto(ctx, d.nota, st ? 32 : 28, 'rgba(255,255,255,.82)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d)}`;
  },

  // Prazo em dias úteis num quadro de semanas. d: kicker, titulo, sub, semanas [[cel×7]] (cel: '' | 'x' fim de semana | texto | {t, tipo: 'ini'|'fim'|'evento'}), nota, print
  prazo: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const y = d.quadroY ?? (st ? 780 : 470), ch = st ? 112 : 92;
    const dia = v => {
      const o = typeof v === 'object' && v ? v : { t: v };
      if (o.t === 'x') return `<div style="height:${ch}px;border-radius:10px;background:repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0 8px,transparent 8px 16px)"></div>`;
      if (!o.t) return `<div style="height:${ch}px"></div>`;
      const ev = o.tipo === 'evento', fim = o.tipo === 'fim', ini = o.tipo === 'ini';
      const bg = fim ? c.acentoClaro : ev ? `${c.lilas}33` : ini ? '#fff' : 'rgba(255,255,255,.1)';
      const cor = fim || ini ? c.btnTexto : '#fff';
      return `<div style="height:${ch}px;border-radius:10px;background:${bg};display:flex;flex-direction:column;align-items:center;justify-content:center;${ev ? `border:2px dashed ${c.lilas}` : ''}">
        <div style="${ev ? M : T};font-size:${ev ? 17 : (st ? 44 : 38)}px;line-height:1;color:${cor}">${ctx.esc(ctx.sub(o.t))}</div>
        ${o.r ? `<div style="${M};font-size:13px;color:${cor};opacity:.8;margin-top:6px">${ctx.esc(ctx.sub(o.r))}</div>` : ''}</div>`;
    };
    const head = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map(s => `<div style="${M};font-size:17px;color:rgba(255,255,255,.55);text-align:center">${s}</div>`).join('');
    const sem = lista(d.semanas).map(w => w.map(dia).join('')).join('');
    const nl = lista(d.semanas).length;
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    <div style="position:absolute;left:64px;right:64px;top:${y}px;z-index:6;display:grid;grid-template-columns:repeat(7,1fr);gap:10px">${head}${sem}</div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${d.notaY ?? (y + 40 + nl * (ch + 10) + 20)}px;z-index:6">${texto(ctx, d.nota, st ? 32 : 27, 'rgba(255,255,255,.82)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d)}`;
  },

  // Estante com um livro por matéria (altura = nº de mapas, cor da matéria no pack). d: kicker, titulo, sub
  estante: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const mats = ctx.pack.materias || {}, ks = Object.keys(mats);
    const max = Math.max(...ks.map(k => ctx.listaMapas(k).length)), base = d.baseY ?? (st ? 1440 : 1110);
    const n = ks.length, gap = 8, lw = Math.floor((952 - gap * (n - 1)) / n);
    const livros = ks.map((k, i) => {
      const q = ctx.listaMapas(k).length, h = 260 + (q / max) * (st ? 420 : 360), m = mats[k];
      const nome = ctx.sub((d.nomes && d.nomes[k]) || m.nome);
      return `<div style="width:${lw}px;height:${h}px;border-radius:6px 6px 2px 2px;background:linear-gradient(90deg,${m.cor},${m.cor}DD 70%,${m.cor}AA);box-shadow:inset 0 0 0 2px rgba(255,255,255,.18),0 10px 20px rgba(0,0,0,.35);position:relative;flex:none">
        <div style="position:absolute;left:0;right:0;top:14px;height:6px;background:rgba(255,255,255,.35)"></div>
        <div style="position:absolute;left:0;right:0;top:28px;text-align:center;${T};font-size:30px;color:#fff">${q}</div>
        <div style="position:absolute;left:50%;bottom:20px;transform:translateX(-50%) rotate(180deg);writing-mode:vertical-rl;${X};font-weight:700;font-size:21px;color:#fff;white-space:nowrap;max-height:${h - 90}px;overflow:hidden">${ctx.esc(nome)}</div></div>`;
    }).join('');
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    <div style="position:absolute;left:64px;right:64px;bottom:${(st ? 1920 : 1350) - base}px;z-index:6;display:flex;gap:${gap}px;align-items:flex-end">${livros}</div>
    <div style="position:absolute;left:40px;right:40px;top:${base}px;height:22px;border-radius:4px;background:linear-gradient(180deg,#8A6A3A,#5E4524);box-shadow:0 18px 30px rgba(0,0,0,.5);z-index:7"></div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${base + 50}px;z-index:6">${texto(ctx, d.nota, st ? 32 : 26, 'rgba(255,255,255,.8)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d)}`;
  },

  // "Para fixar": grupos de checkboxes tirados dos mapas, alguns marcados. d: kicker, titulo, sub, grupos [{rot, mapa, itens [..], feitos}], print, nota
  fixar: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const y = d.cartaoY ?? (st ? 760 : 470);
    const gs = lista(d.grupos).map((g, gi) => `<div style="${gi ? `border-top:2px dashed ${c.borda};padding-top:${st ? 22 : 16}px;margin-top:${st ? 22 : 16}px` : ''}">
        <div style="display:flex;align-items:center;gap:16px"><img src="${mini(ctx, g.mapa)}" style="width:${st ? 120 : 100}px;height:${Math.round((st ? 120 : 100) * PROP)}px;border-radius:4px;border:2px solid ${c.borda}"><div style="${M};font-size:${st ? 20 : 18}px;color:${c.acentoTexto};line-height:1.3">${ctx.esc(ctx.sub(g.rot))}</div></div>
        ${lista(g.itens).map((t, i) => { const ok = i < (g.feitos ?? 0); return `<div style="display:flex;align-items:center;gap:16px;margin-top:${st ? 14 : 10}px">
          <div style="width:${st ? 40 : 34}px;height:${st ? 40 : 34}px;border-radius:8px;border:3px solid ${ok ? c.acento : c.cinza};background:${ok ? c.acento : 'transparent'};display:flex;align-items:center;justify-content:center;color:#fff;font-size:${st ? 28 : 24}px;font-weight:900;flex:none">${ok ? '✓' : ''}</div>
          <div style="${X};font-weight:600;font-size:${st ? 32 : 27}px;color:${ok ? c.cinza : c.tinta};${ok ? 'text-decoration:line-through;text-decoration-color:' + c.acento : ''}">${ctx.esc(ctx.sub(t))}</div></div>`; }).join('')}</div>`).join('');
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    <div style="position:absolute;left:64px;right:64px;top:${y}px;z-index:6;background:${c.papel};border-radius:20px;padding:${st ? '34px 40px' : '26px 32px'};box-shadow:0 30px 70px rgba(0,0,0,.5)">
      <div style="${T};font-size:${st ? 36 : 30}px;color:${c.tinta};margin-bottom:${st ? 22 : 14}px">${ctx.esc(ctx.sub(d.cabecalho || 'PARA FIXAR'))}</div>${gs}</div>
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${d.notaY}px;z-index:6">${texto(ctx, d.nota, st ? 32 : 27, 'rgba(255,255,255,.82)', c.acentoClaro)}</div>` : ''}
    ${botao(ctx, d)}`;
  },

  // Régua do horário da prova com marcos. d: kicker, titulo, sub, inicio, fim (horas), marcos [{h, t, destaque, fora}], nota
  horas: (d, ctx) => {
    const c = ctx.cores, { T, M, X } = F(c), st = ctx.st;
    const ini = d.inicio ?? 12.5, fim = d.fim ?? 18, x0 = 100, x1 = 980, y = d.reguaY ?? (st ? 980 : 720);
    const px = h => x0 + (h - ini) / (fim - ini) * (x1 - x0);
    const hh = h => `${Math.floor(h)}h${h % 1 ? String(Math.round(h % 1 * 60)).padStart(2, '0') : ''}`;
    const ms = lista(d.marcos).map((m, i) => {
      const x = px(m.h), cima = i % 2 === 0;
      return `<div style="position:absolute;left:${x - 9}px;top:${y - 9}px;width:18px;height:18px;border-radius:50%;background:${m.destaque ? c.acentoClaro : m.fora ? c.lilas : '#fff'};box-shadow:0 0 0 6px ${c.fundo};z-index:8"></div>
        <div style="position:absolute;left:${x}px;top:${cima ? y - 20 : y + 20}px;transform:translate(-50%,${cima ? '-100%' : '0'});width:${m.w ?? 220}px;text-align:center;z-index:8">
          <div style="${T};font-size:${st ? 44 : 38}px;color:${m.destaque ? c.acentoClaro : '#fff'}">${hh(m.h)}</div>
          <div style="${X};font-weight:600;font-size:${st ? 25 : 22}px;line-height:1.2;color:rgba(255,255,255,.78);margin-top:4px">${ctx.r(m.t, c.acentoClaro, '#fff')}</div></div>`;
    }).join('');
    const a0 = px(d.provaIni ?? 13), a1 = px(d.provaFim ?? 18);
    return `${fundoEscuro(c)}${topo(ctx, '#fff', c.acentoClaro, d.tag)}
    ${cabeca(ctx, d, st ? 360 : 150)}
    <div style="position:absolute;left:${x0}px;width:${x1 - x0}px;top:${y - 3}px;height:6px;border-radius:3px;background:rgba(255,255,255,.18);z-index:6"></div>
    <div style="position:absolute;left:${a0}px;width:${a1 - a0}px;top:${y - 8}px;height:16px;border-radius:8px;background:linear-gradient(90deg,${c.acentoClaro},${c.acentoClaro}99);z-index:7"></div>
    <div style="position:absolute;left:${a0}px;width:${a1 - a0}px;top:${y + (st ? 190 : 170)}px;text-align:center;${M};font-size:20px;color:${c.acentoClaro};z-index:7">${ctx.esc(ctx.sub(d.faixa || ''))}</div>
    ${ms}
    ${d.nota ? `<div style="position:absolute;left:64px;right:64px;top:${d.notaY ?? (y + (st ? 280 : 250))}px;z-index:6">${texto(ctx, d.nota, st ? 32 : 28, 'rgba(255,255,255,.82)', c.acentoClaro)}</div>` : ''}
    <div data-livre style="position:absolute;right:-30px;top:${st ? 300 : 90}px;z-index:2">${meioSol(c.acentoClaro, 360, .12)}</div>
    ${botao(ctx, d)}`;
  },
};
