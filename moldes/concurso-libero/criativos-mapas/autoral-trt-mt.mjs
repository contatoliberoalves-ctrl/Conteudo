// Criativos autorais dos Mapas do Edital TRT-MT · Analista Judiciário (só deste concurso).
// Ideias que não estão nos 30 modelos, no clima de tribunal: despacho, pauta, balança dos pesos, a conta da nota,
// súmula do dia, questão com 5 alternativas, edital × mapa, holerite, a tarde da prova, o funil até o estudo de caso
// e quadro de revisão. Textos no JSON (kits/criativos/mapas-trt-mt-autoral.json). Base comum (kit) do autoral-dpe-rn.
import { kit } from './autoral-dpe-rn.mjs';

const cab = (k, ctx, d, cor = '#fff') => `<div style="position:absolute;left:64px;right:64px;top:${k.top}px;display:flex;justify-content:space-between;align-items:center;z-index:30">${k.marca(cor)}<span style="${k.M};font-size:20px;color:${k.c.acentoClaro};border:2px solid ${k.c.acento};padding:9px 14px;border-radius:8px">${ctx.esc(ctx.sub(d.tag || 'TRT-MT · Analista'))}</span></div>`;
const tit = (k, d, top, px, cor = '#fff', hl) => `<div style="position:absolute;left:64px;right:64px;top:${top}px;z-index:20">
  ${d.kicker ? `<div style="${k.M};font-size:22px;color:${k.c.acentoClaro};margin-bottom:16px">${k.r(d.kicker)}</div>` : ''}
  <div style="${k.T};font-size:${d.ts ?? px}px;line-height:1.02;color:${cor}">${k.r(d.titulo, hl)}</div>
  ${d.sub ? `<div style="${k.X};font-weight:500;font-size:${d.subPx ?? 30}px;line-height:1.35;color:rgba(255,255,255,.78);margin-top:18px">${k.r(d.sub)}</div>` : ''}</div>`;
const fundo = (c, extra = '') => `<div style="position:absolute;inset:0;background:radial-gradient(900px 640px at 100% 0%,rgba(201,102,30,.30),transparent 60%),radial-gradient(800px 600px at 0% 100%,rgba(94,138,110,.20),transparent 60%),${c.fundo}"></div>${extra}`;

export const layouts = {
  // Despacho: folha datilografada (conclusão + despacho) com carimbo e o mapa juntado.
  // d: titulo, conclusao, despacho (texto com [[ ]]), assinatura, carimbo, mapa, folhaY
  despacho: (d, ctx) => {
    const k = kit(ctx), { c, T, M } = k;
    const mono = `font-family:'Courier New','Liberation Mono',monospace;font-weight:700`;
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 70)}
    <div style="position:absolute;left:64px;top:${d.folhaY ?? 380}px;width:640px;background:${c.papel};border-radius:6px;transform:rotate(-1.6deg);box-shadow:0 40px 80px rgba(0,0,0,.5);padding:40px 44px 44px;z-index:8">${k.grao}
      <div style="${M};font-size:20px;color:${c.cinza};border-bottom:3px solid ${c.tinta};padding-bottom:12px">Conclusão</div>
      <div style="${mono};font-size:24px;line-height:1.45;color:#2a2018;margin:16px 0 26px">${k.r(d.conclusao, c.acentoTexto)}</div>
      <div style="${T};font-size:38px;color:${c.tinta};letter-spacing:.02em">DESPACHO</div>
      <div style="${mono};font-size:27px;line-height:1.45;color:#2a2018;margin-top:14px">${k.r(d.despacho, c.acentoTexto)}</div>
      <div style="font-family:'Caveat',cursive;font-weight:700;font-size:46px;color:#1F3B8C;margin-top:22px;transform:rotate(-3deg)">${ctx.esc(ctx.sub(d.assinatura || ''))}</div>
    </div>
    <div style="position:absolute;left:${d.carimboX ?? 380}px;top:${d.carimboY ?? 900}px;transform:rotate(-12deg);z-index:12;border:7px solid ${c.acento};color:${c.acento};border-radius:12px;padding:8px 24px;${T};font-size:50px;letter-spacing:.05em;background:rgba(34,22,15,.25)">${ctx.esc(ctx.sub(d.carimbo || 'DEFERIDO'))}</div>
    <div data-livre style="position:absolute;left:620px;top:${d.mapaY ?? 640}px;transform:rotate(6deg);z-index:9">${k.folha(ctx.mapa(d.mapa), 430)}
      <div style="position:absolute;left:180px;top:-16px;width:80px;height:30px;background:linear-gradient(180deg,#d9d9d9,#a9a9a9);border-radius:4px;transform:rotate(-6deg);box-shadow:0 3px 6px rgba(0,0,0,.3)"></div></div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Pauta: tabela de pauta (hora, matéria, detalhe, status) em papel + miniaturas.
  // d: titulo, sub, cabecalho, linhas [{h, t, s, tag, on}], mapas [..], nota
  pauta: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const lin = (d.linhas || []).map(l => `<div style="display:grid;grid-template-columns:130px 1fr auto;gap:22px;align-items:center;padding:20px 0;border-bottom:2px solid ${c.borda}">
      <div style="${M};font-size:24px;color:${c.cinza}">${ctx.esc(l.h)}</div>
      <div><div style="${X};font-weight:800;font-size:33px;color:${c.tinta}">${k.r(l.t, c.acentoTexto)}</div><div style="${X};font-weight:500;font-size:24px;color:${c.corpo};margin-top:4px">${k.r(l.s || '', c.acentoTexto)}</div></div>
      <div style="${M};font-size:18px;padding:8px 12px;border-radius:6px;background:${l.on ? c.acento : c.realce};color:${l.on ? '#fff' : c.acentoTexto}">${ctx.esc(ctx.sub(l.tag || ''))}</div></div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 110, 78)}
    <div style="position:absolute;left:64px;right:64px;top:${d.cardY ?? 700}px;background:${c.papel};border-radius:18px;box-shadow:0 40px 80px rgba(0,0,0,.45);padding:34px 40px 18px;z-index:10">${k.grao}
      <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:4px solid ${c.tinta};padding-bottom:14px"><div style="${T};font-size:40px;color:${c.tinta}">${ctx.esc(ctx.sub(d.cabecalho || 'PAUTA'))}</div><div style="${M};font-size:18px;color:${c.cinza}">${ctx.esc(ctx.sub(d.cabSub || ''))}</div></div>
      ${lin}
      ${d.nota ? `<div style="${X};font-weight:600;font-size:25px;color:${c.corpo};padding:18px 0 10px">${k.r(d.nota, c.acentoTexto)}</div>` : ''}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Balança: os dois blocos da objetiva numa gangorra que pende para o peso 3.
  // d: kicker, titulo, esq {rot, q, peso, mapas}, dir {...}, nota
  balanca: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const prato = (p, x, y, on) => `<div style="position:absolute;left:${x}px;top:${y}px;width:400px;z-index:12;text-align:center">
      <div style="background:${on ? `linear-gradient(160deg,${c.acentoClaro},${c.acento})` : c.fundo2};border:2px solid ${on ? c.acentoClaro : 'rgba(255,255,255,.18)'};border-radius:22px;padding:28px 24px 26px;box-shadow:0 30px 60px rgba(0,0,0,.45)">
        <div style="${M};font-size:20px;color:${on ? c.btnTexto : c.acentoClaro}">${ctx.esc(ctx.sub(p.rot))}</div>
        <div style="${T};font-size:96px;line-height:1;color:${on ? c.btnTexto : '#fff'};margin:12px 0 6px">peso ${ctx.esc(p.peso)}</div>
        <div style="${X};font-weight:700;font-size:30px;color:${on ? c.btnTexto : 'rgba(255,255,255,.85)'}">${ctx.esc(ctx.sub(p.q))}</div>
        <div style="${M};font-size:19px;color:${on ? c.btnTexto : 'rgba(255,255,255,.6)'};margin-top:10px">${ctx.esc(ctx.sub(p.mapas))}</div></div></div>`;
    const yb = d.y ?? 600;
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 76)}
    <svg data-livre style="position:absolute;left:0;top:${yb}px;z-index:8" width="1080" height="520" viewBox="0 0 1080 520">
      <g transform="rotate(9 540 120)"><rect x="150" y="112" width="780" height="16" rx="8" fill="${c.acentoClaro}"/>
        <line x1="250" y1="128" x2="250" y2="190" stroke="${c.acentoClaro}" stroke-width="5"/><line x1="830" y1="128" x2="830" y2="190" stroke="${c.acentoClaro}" stroke-width="5"/></g>
      <circle cx="540" cy="120" r="22" fill="${c.acento}"/><polygon points="540,130 470,470 610,470" fill="${c.fundo2}" stroke="rgba(255,255,255,.2)" stroke-width="2"/>
      <rect x="420" y="466" width="240" height="22" rx="8" fill="${c.fundo2}" stroke="rgba(255,255,255,.2)" stroke-width="2"/></svg>
    ${prato(d.esq, 60, yb + 120, false)}${prato(d.dir, 620, yb + 270, true)}
    ${d.nota ? `<div style="position:absolute;left:64px;width:470px;top:${yb + 470}px;${X};font-weight:500;font-size:28px;line-height:1.35;color:rgba(255,255,255,.82);z-index:14">${k.r(d.nota)}</div>` : ''}
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // A conta da nota: fita de calculadora com a média ponderada + print do exemplo do mapa.
  // d: kicker, titulo, linhas [{t, v, on}], mapa, regiao, legenda
  conta: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const mono = `font-family:'Courier New','Liberation Mono',monospace;font-weight:700`;
    const lin = (d.linhas || []).map(l => `<div style="display:flex;justify-content:space-between;gap:20px;padding:14px 0;border-bottom:2px dashed #CDBFA8;${mono};font-size:${l.on ? 40 : (d.fpx ?? 30)}px;color:${l.on ? c.acentoTexto : '#2a2018'}"><span>${ctx.esc(l.t)}</span><span>${ctx.esc(l.v)}</span></div>`).join('');
    const w = d.pw ?? 600;
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 72)}
    <div style="position:absolute;left:50px;top:${d.fitaY ?? 440}px;width:${d.fitaW ?? 440}px;background:#FFFDF7;padding:30px 30px 40px;transform:rotate(-2deg);box-shadow:0 30px 60px rgba(0,0,0,.45);z-index:10">
      <div style="${M};font-size:18px;color:${c.cinza};text-align:center;margin-bottom:8px">${ctx.esc(ctx.sub(d.fitaTit || 'média ponderada'))}</div>${lin}
      <div style="position:absolute;left:0;right:0;bottom:-14px;height:16px;background:linear-gradient(-45deg,transparent 8px,#FFFDF7 0) 0 0/16px 16px repeat-x,linear-gradient(45deg,transparent 8px,#FFFDF7 0) 0 0/16px 16px repeat-x"></div></div>
    <div data-livre style="position:absolute;left:${1080 - w - 40}px;top:${d.printY ?? 520}px;transform:rotate(3deg);z-index:11;border-radius:14px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5);border:5px solid #fff">${k.rec(d.mapa, d.regiao || 'exemplo', w - 10)}</div>
    ${d.legenda ? `<div style="position:absolute;left:${1080 - w - 40}px;width:${w}px;top:${(d.printY ?? 520) + k.altRec(d.regiao || 'exemplo', w - 10) + 40}px;${X};font-weight:600;font-size:27px;line-height:1.35;color:rgba(255,255,255,.85);z-index:12">${k.r(d.legenda)}</div>` : ''}
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Súmula do dia: bloco de calendário destacável com o número da súmula + print.
  // d: titulo, rotulo, numero, orgao, frase, mapa, regiao
  sumula: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const w = d.pw ?? 900;
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 110, 80)}
    <div style="position:absolute;left:90px;width:900px;top:${d.blocoY ?? 640}px;transform:rotate(-2deg);z-index:10;box-shadow:0 40px 80px rgba(0,0,0,.5);border-radius:18px;overflow:hidden">
      <div style="background:${c.acento};padding:22px 30px;display:flex;justify-content:space-between;align-items:center"><span style="${M};font-size:24px;color:#fff">${ctx.esc(ctx.sub(d.rotulo || 'Súmula do dia'))}</span>
        <span style="display:flex;gap:26px">${'<i style="width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,.25)"></i>'.repeat(4)}</span></div>
      <div style="background:${c.papel};padding:26px 40px 34px;text-align:center">${k.grao}
        <div style="${M};font-size:26px;color:${c.cinza}">${ctx.esc(ctx.sub(d.orgao || ''))}</div>
        <div style="${T};font-size:${d.npx ?? 200}px;line-height:.95;color:${c.tinta}">${ctx.esc(ctx.sub(d.numero))}</div>
        <div style="${X};font-weight:700;font-size:36px;line-height:1.3;color:${c.corpo};margin-top:10px">${k.r(d.frase, c.acentoTexto)}</div></div></div>
    <div data-livre style="position:absolute;left:${(1080 - w) / 2}px;top:${d.printY ?? 1220}px;transform:rotate(2deg);z-index:12;border-radius:14px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5);border:5px solid #fff">${k.rec(d.mapa, d.regiao || 'comoCai', w - 10)}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Questão com 5 alternativas (A a E), montada com afirmativas dos mapas; gabarito embaixo.
  // d: kicker, titulo, materia, enunciado, alts [..], certa (0-4), gabarito
  questao: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const L = 'ABCDE';
    const alts = (d.alts || []).map((a, i) => `<div style="display:grid;grid-template-columns:56px 1fr;gap:18px;align-items:start;padding:14px 0">
      <div style="width:50px;height:50px;border-radius:50%;border:3px solid ${i === d.certa ? c.acento : c.borda};background:${i === d.certa ? c.acento : 'transparent'};color:${i === d.certa ? '#fff' : c.tinta};display:flex;align-items:center;justify-content:center;${T};font-size:28px">${L[i]}</div>
      <div style="${X};font-weight:500;font-size:${d.px ?? 29}px;line-height:1.3;color:${c.corpo};padding-top:6px">${k.r(a, c.acentoTexto, c.tinta)}</div></div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 100, 72)}
    <div style="position:absolute;left:54px;right:54px;top:${d.cardY ?? 610}px;background:${c.papel};border-radius:18px;box-shadow:0 40px 80px rgba(0,0,0,.45);padding:34px 40px 26px;z-index:10">${k.grao}
      <div style="${M};font-size:20px;color:${c.acentoTexto};margin-bottom:12px">${ctx.esc(ctx.sub(d.materia || ''))}</div>
      <div style="${X};font-weight:800;font-size:33px;line-height:1.25;color:${c.tinta};margin-bottom:8px">${k.r(d.enunciado, c.acentoTexto)}</div>
      ${alts}
      <div style="margin-top:14px;border-top:3px dashed ${c.borda};padding-top:18px;${X};font-weight:600;font-size:25px;line-height:1.35;color:${c.corpo}">${k.r(d.gabarito, c.acentoTexto, c.tinta)}</div></div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Edital × mapa: trecho do edital datilografado com marca-texto, seta e o print do mapa.
  // d: kicker, titulo, item, trecho ([[marca]]), mapa, regiao, legenda
  editalMapa: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const mono = `font-family:'Courier New','Liberation Mono',monospace;font-weight:700`;
    const trecho = ctx.esc(ctx.sub(d.trecho)).replace(/\[\[(.+?)\]\]/g, `<span style="background:linear-gradient(transparent 12%,#F7D3A6 12%,#F7D3A6 88%,transparent 88%)">$1</span>`).replace(/\n/g, '<br>');
    const w = 940;
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 68)}
    <div style="position:absolute;left:70px;right:70px;top:${d.trechoY ?? 400}px;background:#FFFDF7;border-radius:6px;padding:30px 36px;transform:rotate(-1deg);box-shadow:0 30px 60px rgba(0,0,0,.45);z-index:10">
      <div style="${M};font-size:19px;color:${c.cinza};margin-bottom:12px">${ctx.esc(ctx.sub(d.item || ''))}</div>
      <div style="${mono};font-size:26px;line-height:1.5;color:#2a2a2a">${trecho}</div></div>
    <div style="position:absolute;left:500px;top:${(d.setaY ?? 690)}px;${T};font-size:70px;color:${c.acentoClaro};z-index:11">↓</div>
    <div data-livre style="position:absolute;left:${(1080 - w) / 2}px;top:${d.printY ?? 790}px;transform:rotate(1.5deg);z-index:12;border-radius:14px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5);border:5px solid #fff">${k.rec(d.mapa, d.regiao || 'topo', w - 10)}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Holerite: comprovante com a remuneração do edital e, embaixo, o investimento na revisão.
  // d: titulo, cabecalho, linhas [{t, v, nota}], total {t, v}, mapa
  holerite: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const mono = `font-family:'Courier New','Liberation Mono',monospace;font-weight:700`;
    const lin = (d.linhas || []).map(l => `<div style="display:flex;justify-content:space-between;gap:20px;padding:16px 0;border-bottom:2px dotted #CDBFA8"><div><div style="${mono};font-size:27px;color:#2a2018">${ctx.esc(ctx.sub(l.t))}</div>${l.nota ? `<div style="${X};font-size:21px;color:${c.cinza};margin-top:4px">${ctx.esc(ctx.sub(l.nota))}</div>` : ''}</div><div style="${mono};font-size:30px;color:#2a2018;white-space:nowrap">${ctx.esc(ctx.sub(l.v))}</div></div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 66)}
    <div style="position:absolute;left:64px;width:700px;top:${d.cardY ?? 420}px;background:#FFFDF7;border-radius:8px;padding:32px 36px 30px;transform:rotate(-1.2deg);box-shadow:0 40px 80px rgba(0,0,0,.5);z-index:10">
      <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:4px solid ${c.tinta};padding-bottom:12px"><span style="${T};font-size:34px;color:${c.tinta}">${ctx.esc(ctx.sub(d.cabecalho || 'HOLERITE'))}</span><span style="${M};font-size:17px;color:${c.cinza}">${ctx.esc(ctx.sub(d.cabSub || ''))}</span></div>
      ${lin}
      <div style="margin-top:22px;background:${c.realce};border-radius:10px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:18px"><span style="${X};font-weight:800;font-size:28px;color:${c.tinta}">${ctx.esc(ctx.sub(d.total.t))}</span><span style="${T};font-size:52px;color:${c.acentoTexto};white-space:nowrap">${ctx.esc(ctx.sub(d.total.v))}</span></div>
    </div>
    <div data-livre style="position:absolute;left:640px;top:${d.mapaY ?? 820}px;transform:rotate(7deg);z-index:12">${k.folha(ctx.mapa(d.mapa), 400)}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // A tarde da prova: barra vertical de 4h30 com o que cabe nela.
  // d: kicker, titulo, blocos [{t, s, h (altura relativa), on}], rotulo, mapa
  tarde: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const bl = d.blocos || [], tot = bl.reduce((a, b) => a + (b.h || 1), 0), H = d.altura ?? 760, y0 = d.barraY ?? 760;
    let y = 0;
    const partes = bl.map(b => { const h = H * (b.h || 1) / tot, top = y; y += h;
      return `<div style="position:absolute;left:0;top:${top}px;width:150px;height:${h - 8}px;border-radius:14px;background:${b.on ? `linear-gradient(180deg,${c.acentoClaro},${c.acento})` : c.fundo2};border:2px solid ${b.on ? c.acentoClaro : 'rgba(255,255,255,.18)'}"></div>
      <div style="position:absolute;left:190px;top:${top + (h - 8) / 2}px;transform:translateY(-50%);width:700px"><div style="${X};font-weight:800;font-size:40px;line-height:1.1;color:${b.on ? c.acentoClaro : '#fff'}">${k.r(b.t)}</div><div style="${X};font-weight:500;font-size:28px;line-height:1.3;color:rgba(255,255,255,.75);margin-top:6px">${k.r(b.s || '')}</div></div>`; }).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 110, 84)}
    <div style="position:absolute;left:80px;top:${y0}px;width:920px;height:${H}px;z-index:10">
      <div style="position:absolute;left:-14px;top:-62px;${M};font-size:22px;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.rotulo || ''))}</div>${partes}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Funil: da objetiva ao estudo de caso, etapa por etapa, afinando.
  // d: kicker, titulo, etapas [{n, t, s}], nota
  funil: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const et = d.etapas || [];
    const cards = et.map((e, i) => { const w = 952 - i * 90; return `<div style="margin:0 auto ${i < et.length - 1 ? 22 : 0}px;width:${w}px;background:${i === et.length - 1 ? `linear-gradient(160deg,${c.acentoClaro},${c.acento})` : (i % 2 ? 'rgba(255,255,255,.06)' : c.fundo2)};border:2px solid ${i === et.length - 1 ? c.acentoClaro : 'rgba(255,255,255,.16)'};border-radius:20px;padding:26px 30px;display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:center">
      <div style="${T};font-size:68px;line-height:1;color:${i === et.length - 1 ? c.btnTexto : c.acentoClaro};min-width:110px;text-align:center">${ctx.esc(ctx.sub(e.n))}</div>
      <div><div style="${X};font-weight:800;font-size:33px;line-height:1.15;color:${i === et.length - 1 ? c.btnTexto : '#fff'}">${k.r(e.t)}</div><div style="${X};font-weight:500;font-size:25px;line-height:1.3;color:${i === et.length - 1 ? c.btnTexto : 'rgba(255,255,255,.72)'};margin-top:6px">${k.r(e.s || '')}</div></div></div>`; }).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 110, 80)}
    <div style="position:absolute;left:64px;right:64px;top:${d.funilY ?? 720}px;z-index:10">${cards}
      ${d.nota ? `<div style="${M};font-size:19px;color:rgba(255,255,255,.55);text-align:center;margin-top:22px">${ctx.esc(ctx.sub(d.nota))}</div>` : ''}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Quadro de revisão: três colunas (a revisar, revisando, revisado) com post-its e recortes do título dos mapas.
  // d: titulo, colunas [{t, itens [{mapa, rot}]}], quadroY
  quadro: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const cores = ['#FFF4B8', '#FFD8B0', '#D6EBD9'];
    const cols = (d.colunas || []).map((col, j) => `<div style="flex:1;background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.12);border-radius:16px;padding:18px 14px 20px">
      <div style="${M};font-size:19px;color:${c.acentoClaro};text-align:center;margin-bottom:14px">${ctx.esc(ctx.sub(col.t))}</div>
      ${(col.itens || []).map((it, i) => `<div style="background:${cores[j % 3]};padding:12px 12px 14px;margin-bottom:16px;transform:rotate(${(i % 2 ? 1.5 : -1.5)}deg);box-shadow:0 10px 20px rgba(0,0,0,.35)">
        ${k.rec(it.mapa, it.reg || 'inteiro', 262, 'border-radius:4px')}
        <div style="font-family:'Caveat',cursive;font-weight:700;font-size:32px;line-height:1.05;color:#2a2018;margin-top:8px">${ctx.esc(ctx.sub(it.rot || ''))}</div></div>`).join('')}</div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 66)}
    <div style="position:absolute;left:44px;right:44px;top:${d.quadroY ?? 420}px;display:flex;gap:16px;z-index:10">${cols}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },
};
