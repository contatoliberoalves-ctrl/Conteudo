// Criativos autorais dos Mapas do Edital PCPE · Delegado de Polícia (só deste concurso).
// Ideias que não estão nos 30 modelos, no clima de delegacia: boletim de ocorrência, portaria de instauração,
// sacos de evidência, quadro de investigação, as representações da peça, cartaz de procura-se, painel de prazos,
// laudo pericial, mandado de busca, termo de declarações e linha de reconhecimento.
// Textos no JSON (kits/criativos/mapas-pcpe-delegado-autoral.json). Base comum (kit) do autoral-dpe-rn.
// Sem brasão, distintivo ou cores oficiais: só a paleta do tema inquerito-grafite.
import { kit } from './autoral-dpe-rn.mjs';

const mono = `font-family:'JetBrains Mono','Courier New',monospace;font-weight:600`;
const maq = `font-family:'Courier New','Liberation Mono',monospace;font-weight:700`;
const cab = (k, ctx, d, cor = '#fff') => `<div style="position:absolute;left:64px;right:64px;top:${k.top}px;display:flex;justify-content:space-between;align-items:center;z-index:30">${k.marca(cor)}<span style="${k.M};font-size:20px;color:${k.c.acentoClaro};border:2px solid ${k.c.acento};padding:9px 14px;border-radius:8px">${ctx.esc(ctx.sub(d.tag || 'PCPE · Delegado'))}</span></div>`;
const tit = (k, d, top, px, cor = '#fff', hl) => `<div style="position:absolute;left:64px;right:64px;top:${d.titY ?? top}px;z-index:20">
  ${d.kicker ? `<div style="${k.M};font-size:22px;color:${k.c.acentoClaro};margin-bottom:16px">${k.r(d.kicker)}</div>` : ''}
  <div style="${k.T};font-weight:700;letter-spacing:0;text-transform:uppercase;font-size:${d.ts ?? px}px;line-height:.98;color:${cor}">${k.r(d.titulo, hl)}</div>
  ${d.sub ? `<div style="${k.X};font-weight:500;font-size:${d.subPx ?? 30}px;line-height:1.35;color:rgba(255,255,255,.8);margin-top:18px">${k.r(d.sub)}</div>` : ''}</div>`;
const fundo = (c) => `<div style="position:absolute;inset:0;background:radial-gradient(900px 640px at 100% 0%,rgba(200,55,45,.30),transparent 60%),radial-gradient(800px 600px at 0% 100%,rgba(91,107,122,.22),transparent 60%),${c.fundo}"></div>`;
const carimbo = (k, txt, x, y, px = 50, giro = -12) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${giro}deg);z-index:14;border:7px solid ${k.c.acento};color:${k.c.acento};border-radius:10px;padding:6px 22px;${k.T};font-weight:700;letter-spacing:.06em;font-size:${px}px;background:rgba(243,240,234,.12);mix-blend-mode:normal;opacity:.95">${txt}</div>`;
const grampo = (x = 60) => `<div style="position:absolute;left:${x}px;top:-16px;width:84px;height:30px;background:linear-gradient(180deg,#d9d9d9,#a9a9a9);border-radius:4px;transform:rotate(-7deg);box-shadow:0 3px 6px rgba(0,0,0,.3)"></div>`;
const moldura = (k, mapa, reg, w, estilo = '') => `<div style="border-radius:12px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5);border:5px solid #fff;${estilo}">${k.rec(mapa, reg, w)}</div>`;

export const layouts = {
  // Boletim de ocorrência: formulário com campos datilografados, histórico e providência; mapa grampeado.
  // d: titulo, numero, campos [{rot, t}], historico, providencia, mapa, cardY, mapaY
  boletim: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const campos = (d.campos || []).map(f => `<div style="border:2px solid ${c.tinta};margin:-1px 0 0 -1px;padding:10px 14px;${f.largo ? 'grid-column:1/3' : ''}">
      <div style="${M};font-size:15px;color:${c.cinza}">${ctx.esc(f.rot)}</div>
      <div style="${maq};font-size:25px;line-height:1.25;color:#1d1d22;margin-top:4px">${k.r(f.t, c.acentoTexto)}</div></div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 74)}
    <div style="position:absolute;left:54px;width:${d.cardW ?? 760}px;top:${d.cardY ?? 360}px;background:${c.papel};border-radius:6px;transform:rotate(-1.4deg);box-shadow:0 40px 80px rgba(0,0,0,.55);padding:30px 34px 32px;z-index:8">${k.grao}
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid ${c.tinta};padding-bottom:12px;margin-bottom:16px">
        <div style="${T};font-weight:700;letter-spacing:.02em;font-size:36px;color:${c.tinta}">BOLETIM DE OCORRÊNCIA</div>
        <div style="${M};font-size:18px;color:${c.acentoTexto}">nº ${ctx.esc(ctx.sub(d.numero || '{{mapas}}'))}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr">${campos}</div>
      <div style="${M};font-size:15px;color:${c.cinza};margin-top:18px">Histórico</div>
      <div style="${maq};font-size:${d.hpx ?? 24}px;line-height:1.5;color:#1d1d22;margin-top:6px">${k.r(d.historico, c.acentoTexto)}</div>
      <div style="margin-top:16px;background:${c.realce};padding:14px 16px;border-left:6px solid ${c.acento}"><span style="${M};font-size:15px;color:${c.acentoTexto}">Providência</span>
        <div style="${X};font-weight:800;font-size:28px;line-height:1.2;color:${c.tinta};margin-top:4px">${k.r(d.providencia, c.acentoTexto)}</div></div>
    </div>
    <div data-livre style="position:absolute;left:${d.mapaX ?? 690}px;top:${d.mapaY ?? 900}px;transform:rotate(7deg);z-index:10">${k.folha(ctx.mapa(d.mapa), d.mapaW ?? 380)}${grampo(150)}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Portaria de instauração: "considerando… resolve…" em papel timbrado neutro, com o print do mapa.
  // d: titulo, cabecalho, considerandos [..], resolve [..], assinatura, mapa, regiao, printY
  portaria: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const cons = (d.considerandos || []).map(s => `<div style="${maq};font-size:23px;line-height:1.45;color:#1d1d22;margin-top:10px"><b style="color:${c.acentoTexto}">CONSIDERANDO</b> ${k.r(s, c.acentoTexto)};</div>`).join('');
    const res = (d.resolve || []).map((s, i) => `<div style="display:grid;grid-template-columns:44px 1fr;gap:8px;${X};font-weight:700;font-size:26px;line-height:1.3;color:${c.tinta};margin-top:10px"><span style="${T};color:${c.acento};font-size:30px">${i + 1}.</span><span>${k.r(s, c.acentoTexto)}</span></div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 74)}
    <div style="position:absolute;left:54px;right:54px;top:${d.cardY ?? 350}px;background:${c.papel};border-radius:6px;transform:rotate(-.8deg);box-shadow:0 40px 80px rgba(0,0,0,.5);padding:30px 40px 30px;z-index:8">${k.grao}
      <div style="text-align:center;border-bottom:3px double ${c.tinta};padding-bottom:12px">
        <div style="${T};font-weight:700;letter-spacing:.04em;font-size:38px;color:${c.tinta}">${ctx.esc(ctx.sub(d.cabecalho || 'PORTARIA'))}</div>
        <div style="${M};font-size:16px;color:${c.cinza};margin-top:4px">${ctx.esc(ctx.sub(d.cabSub || ''))}</div></div>
      ${cons}
      <div style="${T};font-weight:700;letter-spacing:.05em;font-size:30px;color:${c.tinta};margin-top:18px">RESOLVE:</div>
      ${res}
      <div style="font-family:'Caveat',cursive;font-weight:700;font-size:44px;color:#1F3B8C;margin-top:10px;text-align:right;transform:rotate(-3deg)">${ctx.esc(ctx.sub(d.assinatura || ''))}</div>
    </div>
    ${d.mapa ? `<div data-livre style="position:absolute;left:${d.mapaX ?? 660}px;top:${d.mapaY ?? 1000}px;transform:rotate(6deg);z-index:10">${k.folha(ctx.mapa(d.mapa), 360)}${grampo(130)}</div>` : ''}
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Sacos de evidência: o mapa dentro de um saco plástico com etiqueta de lacre.
  // d: titulo, sub, sacos [{mapa, n, t, s}], sacosY
  evidencias: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const sacos = (d.sacos || []).map((s, i) => {
      const giro = s.giro ?? [-4, 3, -2][i % 3], bw = s.w ?? 560;
      return `<div style="position:absolute;left:${s.x ?? 40}px;top:${s.y ?? i * 260}px;width:${bw}px;transform:rotate(${giro}deg);z-index:${5 + i}">
        <div style="position:relative;background:linear-gradient(160deg,rgba(255,255,255,.30),rgba(255,255,255,.12));border:2px solid rgba(255,255,255,.45);border-radius:10px;padding:64px 26px 26px;box-shadow:0 30px 60px rgba(0,0,0,.45);backdrop-filter:blur(1px)">
          <div style="position:absolute;left:0;right:0;top:0;height:44px;background:repeating-linear-gradient(90deg,${c.acento} 0 18px,${c.acentoTexto} 18px 36px);border-radius:8px 8px 0 0;opacity:.9"></div>
          <div style="position:relative">${k.folha(k.mini(s.mapa), bw - 220)}
            <div style="position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.35) 0%,transparent 30%,transparent 60%,rgba(255,255,255,.18) 75%,transparent 90%)"></div></div>
          <div style="position:absolute;right:22px;top:80px;width:210px;background:#fff;border:3px solid ${c.tinta};padding:12px 14px;transform:rotate(4deg)">
            <div style="${M};font-size:15px;color:${c.acentoTexto}">Evidência ${ctx.esc(s.n)}</div>
            <div style="${X};font-weight:800;font-size:24px;line-height:1.15;color:${c.tinta};margin-top:6px">${ctx.esc(ctx.sub(s.t))}</div>
            <div style="font-family:'Caveat',cursive;font-weight:700;font-size:30px;line-height:1;color:#1F3B8C;margin-top:8px">${ctx.esc(ctx.sub(s.s || ''))}</div></div>
        </div></div>`; }).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 110, 92)}
    <div style="position:absolute;left:0;top:${d.sacosY ?? 640}px;width:1080px;z-index:10">${sacos}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Quadro de investigação: cortiça com recortes presos por alfinete e fio vermelho até o cartão central.
  // d: titulo, centro {t, s}, pistas [{mapa, reg, rot, x, y, w, giro}]
  investigacao: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const qy = d.quadroY ?? 330, qh = d.quadroH ?? 760, cx = d.centroX ?? 540, cy = d.centroY ?? 380;
    const ps = d.pistas || [];
    const fios = ps.map(p => `<line x1="${p.x + p.w / 2}" y1="${p.y + 14}" x2="${cx}" y2="${cy}" stroke="#D2392E" stroke-width="4" />`).join('');
    const pins = ps.map(p => `<div style="position:absolute;left:${p.x}px;top:${p.y}px;width:${p.w}px;transform:rotate(${p.giro ?? 0}deg);background:#fff;padding:10px 10px 12px;box-shadow:0 14px 28px rgba(0,0,0,.45);z-index:5">
        ${k.rec(p.mapa, p.reg || 'titulo', p.w - 20)}
        <div style="font-family:'Caveat',cursive;font-weight:700;font-size:30px;line-height:1.05;color:#1d1d22;margin-top:6px">${ctx.esc(ctx.sub(p.rot || ''))}</div>
        <div style="position:absolute;left:50%;top:6px;width:24px;height:24px;margin-left:-12px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ff8c7a,#b3271d);box-shadow:0 3px 5px rgba(0,0,0,.4)"></div></div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 70)}
    <div style="position:absolute;left:30px;right:30px;top:${qy}px;height:${qh}px;border-radius:12px;background:#B98A5A;background-image:radial-gradient(rgba(60,30,10,.25) 1.5px,transparent 2px),radial-gradient(rgba(255,230,190,.25) 1px,transparent 1.5px);background-size:9px 9px,13px 13px;border:14px solid #5A3B22;box-shadow:inset 0 0 40px rgba(0,0,0,.35),0 30px 60px rgba(0,0,0,.5);z-index:6;overflow:hidden">
      <svg style="position:absolute;left:0;top:0;z-index:4" width="1020" height="${qh}">${fios}</svg>
      ${pins}
      <div style="position:absolute;left:${cx - 170}px;top:${cy - 80}px;width:340px;background:${c.papel};border:4px solid ${c.acento};padding:16px 18px;text-align:center;transform:rotate(-2deg);box-shadow:0 18px 34px rgba(0,0,0,.45);z-index:8">
        <div style="${T};font-weight:700;font-size:48px;line-height:1;color:${c.acentoTexto}">${ctx.esc(ctx.sub(d.centro.t))}</div>
        <div style="${X};font-weight:700;font-size:23px;line-height:1.25;color:${c.tinta};margin-top:8px">${k.r(d.centro.s || '', c.acentoTexto)}</div></div>
    </div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Representações: as espécies de peça do edital, cada uma com o mapa que traz os requisitos; print embaixo.
  // d: kicker, titulo, sub, itens [{t, m}], mapa, regiao, listaY, printY
  representacoes: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const it = (d.itens || []).map((i, n) => `<div style="display:grid;grid-template-columns:64px 1fr auto;gap:18px;align-items:center;padding:18px 0;border-bottom:2px solid rgba(255,255,255,.12)">
      <div style="${T};font-weight:700;font-size:44px;color:${c.acentoClaro}">${String(n + 1).padStart(2, '0')}</div>
      <div style="${X};font-weight:800;font-size:34px;line-height:1.15;color:#fff">${k.r(i.t)}</div>
      <div style="${M};font-size:18px;color:${c.btnTexto};background:${c.acentoClaro};padding:8px 12px;border-radius:6px;white-space:nowrap">${ctx.esc(ctx.sub(i.m))}</div></div>`).join('');
    const w = 940;
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 110, 96)}
    <div style="position:absolute;left:64px;right:64px;top:${d.listaY ?? 760}px;z-index:10">${it}</div>
    ${d.mapa ? `<div data-livre style="position:absolute;left:${(1080 - w) / 2}px;top:${d.printY ?? 1260}px;transform:rotate(-1.5deg);z-index:12">${moldura(k, d.mapa, d.regiao || 'topo', w - 10)}</div>` : ''}
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Procura-se: cartaz de papel com silhueta, "vulgo", modus operandi e o print onde ela é desmascarada.
  // d: titulo, procurado, vulgo, modus, mapa, regiao, cta
  procurase: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const sil = `<svg width="230" height="250" viewBox="0 0 230 250"><rect width="230" height="250" fill="#D9D4CC"/>
      ${[50, 90, 130, 170, 210].map(y => `<line x1="0" y1="${y}" x2="230" y2="${y}" stroke="#B9B2A6" stroke-width="2"/>`).join('')}
      <circle cx="115" cy="92" r="46" fill="#2A2A30"/><path d="M30 250 C35 175 75 150 115 150 C155 150 195 175 200 250 Z" fill="#2A2A30"/>
      <text x="115" y="104" font-family="Oswald,Arial" font-weight="700" font-size="48" fill="${c.acentoClaro}" text-anchor="middle">?</text></svg>`;
    const w = d.pw ?? 520;
    return `${fundo(c)}${cab(k, ctx, d)}
    <div style="position:absolute;left:54px;width:560px;top:${d.cartazY ?? 150}px;background:#EFE6D2;padding:30px 32px 34px;transform:rotate(-2deg);box-shadow:0 40px 80px rgba(0,0,0,.55);z-index:8;text-align:center">${k.grao}
      <div style="${T};font-weight:700;letter-spacing:.02em;font-size:${d.cpx ?? 76}px;line-height:.9;color:${c.tinta};white-space:nowrap">PROCURA-SE</div>
      <div style="margin:18px auto 0;width:230px;border:6px solid ${c.tinta}">${sil}</div>
      <div style="${T};font-weight:700;font-size:54px;line-height:1;color:${c.acentoTexto};margin-top:16px;text-transform:uppercase">${ctx.esc(ctx.sub(d.procurado))}</div>
      <div style="${M};font-size:18px;color:${c.cinza};margin-top:8px">vulgo ${ctx.esc(ctx.sub(d.vulgo || ''))}</div>
      <div style="text-align:left;border-top:3px solid ${c.tinta};margin-top:16px;padding-top:12px"><span style="${M};font-size:15px;color:${c.cinza}">Modus operandi</span>
        <div style="${maq};font-size:22px;line-height:1.42;color:#1d1d22;margin-top:6px">${k.r(d.modus, c.acentoTexto)}</div></div>
      <div style="position:absolute;left:-10px;top:-12px;width:70px;height:26px;background:rgba(255,240,170,.8);transform:rotate(-30deg)"></div>
      <div style="position:absolute;right:-12px;top:-10px;width:70px;height:26px;background:rgba(255,240,170,.8);transform:rotate(28deg)"></div></div>
    <div style="position:absolute;left:640px;right:56px;top:${d.ladoY ?? 300}px;z-index:9">
      <div style="${T};font-weight:700;text-transform:uppercase;font-size:${d.ts ?? 58}px;line-height:1;color:#fff">${k.r(d.titulo)}</div>
      <div style="${X};font-weight:500;font-size:27px;line-height:1.35;color:rgba(255,255,255,.8);margin-top:16px">${k.r(d.sub || '')}</div></div>
    <div data-livre style="position:absolute;left:${1080 - w - 40}px;top:${d.printY ?? 760}px;transform:rotate(3deg);z-index:12">${moldura(k, d.mapa, d.regiao || 'banca', w - 10)}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Painel de prazos: placar de números em LED, linha por linha, com a fonte (mapa) de cada um.
  // d: kicker, titulo, linhas [{t, v, u, m}], painelY, nota
  prazos: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const lin = (d.linhas || []).map(l => `<div style="display:grid;grid-template-columns:1fr 250px;gap:18px;align-items:center;padding:14px 0;border-bottom:2px solid rgba(255,255,255,.08)">
      <div><div style="${X};font-weight:700;font-size:29px;line-height:1.15;color:#fff">${k.r(l.t)}</div><div style="${M};font-size:15px;color:rgba(255,255,255,.5);margin-top:4px">${ctx.esc(ctx.sub(l.m || ''))}</div></div>
      <div style="text-align:right;${mono};font-size:52px;line-height:1;color:${c.acentoClaro};text-shadow:0 0 18px rgba(240,106,85,.55)">${ctx.esc(ctx.sub(l.v))}<span style="font-size:22px;margin-left:8px;color:rgba(240,106,85,.8)">${ctx.esc(ctx.sub(l.u || ''))}</span></div></div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 84)}
    <div style="position:absolute;left:54px;right:54px;top:${d.painelY ?? 390}px;background:#0B0B0D;border:3px solid #2E2E34;border-radius:18px;padding:12px 32px 18px;box-shadow:inset 0 0 40px rgba(0,0,0,.8),0 30px 60px rgba(0,0,0,.5);z-index:10">
      <div style="display:flex;gap:10px;justify-content:flex-end;padding:8px 0 4px">${['#C8372D', '#E8B23A', '#3FAE62'].map(x => `<i style="width:14px;height:14px;border-radius:50%;background:${x};box-shadow:0 0 10px ${x}"></i>`).join('')}</div>
      ${lin}
      ${d.nota ? `<div style="${X};font-weight:600;font-size:23px;color:rgba(255,255,255,.7);padding-top:14px">${k.r(d.nota)}</div>` : ''}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Laudo pericial: cabeçalho de laudo, quesitos e respostas, e o print do mapa como "anexo".
  // d: titulo, cabSub, quesitos [{q, r}], mapa, regiao, cardY, printY
  laudo: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const qs = (d.quesitos || []).map((q, i) => `<div style="margin-top:16px"><div style="${maq};font-size:24px;line-height:1.4;color:#1d1d22"><b style="color:${c.acentoTexto}">${i + 1}º quesito:</b> ${k.r(q.q, c.acentoTexto)}</div>
      <div style="${X};font-weight:700;font-size:27px;line-height:1.3;color:${c.tinta};margin-top:6px;padding-left:18px;border-left:5px solid ${c.acento}">${k.r(q.r, c.acentoTexto)}</div></div>`).join('');
    const w = d.pw ?? 900;
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 110, 88)}
    <div style="position:absolute;left:60px;right:60px;top:${d.cardY ?? 640}px;background:${c.papel};border-radius:6px;transform:rotate(-1deg);box-shadow:0 40px 80px rgba(0,0,0,.5);padding:30px 38px 32px;z-index:8">${k.grao}
      <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:4px solid ${c.tinta};padding-bottom:12px">
        <div style="${T};font-weight:700;letter-spacing:.03em;font-size:40px;color:${c.tinta}">LAUDO DE EXAME</div>
        <div style="${M};font-size:16px;color:${c.cinza}">${ctx.esc(ctx.sub(d.cabSub || ''))}</div></div>
      ${qs}</div>
    <div data-livre style="position:absolute;left:${(1080 - w) / 2}px;top:${d.printY ?? 1250}px;transform:rotate(2deg);z-index:12">
      <div style="position:absolute;left:24px;top:-22px;z-index:3;${M};font-size:17px;color:#fff;background:${c.acento};padding:7px 12px;border-radius:6px">${ctx.esc(ctx.sub(d.anexo || 'Anexo'))}</div>${moldura(k, d.mapa, d.regiao || 'comoCai', w - 10)}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Mandado: documento com objeto, local e forma de cumprimento; carimbo CUMPRA-SE e print.
  // d: titulo, campos [{rot, t}], mapa, regiao, cardY, printY, carimbo
  mandado: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const campos = (d.campos || []).map(f => `<div style="display:grid;grid-template-columns:170px 1fr;gap:16px;padding:12px 0;border-bottom:2px dotted #C9C1B2;align-items:baseline">
      <div style="${M};font-size:16px;color:${c.cinza}">${ctx.esc(f.rot)}</div>
      <div style="${maq};font-size:24px;line-height:1.4;color:#1d1d22">${k.r(f.t, c.acentoTexto)}</div></div>`).join('');
    const w = d.pw ?? 560;
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, 150, 74)}
    <div style="position:absolute;left:54px;width:${d.cardW ?? 800}px;top:${d.cardY ?? 350}px;background:${c.papel};border-radius:6px;transform:rotate(-1.2deg);box-shadow:0 40px 80px rgba(0,0,0,.5);padding:28px 36px 26px;z-index:8">${k.grao}
      <div style="text-align:center;border-bottom:4px solid ${c.tinta};padding-bottom:12px"><div style="${T};font-weight:700;letter-spacing:.03em;font-size:38px;line-height:1.05;color:${c.tinta}">MANDADO DE BUSCA<br>E APREENSÃO</div></div>
      ${campos}</div>
    ${carimbo(k, ctx.esc(ctx.sub(d.carimbo || 'CUMPRA-SE')), d.carimboX ?? 470, d.carimboY ?? 330, 44, -10)}
    <div data-livre style="position:absolute;left:${1080 - w - 40}px;top:${d.printY ?? 900}px;transform:rotate(3deg);z-index:12">${moldura(k, d.mapa, d.regiao || 'banca', w - 10)}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Termo de declarações: perguntas e respostas (P/R), cada resposta com o mapa de onde saiu.
  // d: titulo, pares [{p, r, m}], cardY
  termo: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const pr = (d.pares || []).map(p => `<div style="padding:16px 0 18px;border-bottom:2px dashed ${c.borda}">
      <div style="display:grid;grid-template-columns:50px 1fr;gap:10px;${maq};font-size:26px;line-height:1.38;color:#1d1d22"><b style="color:${c.cinza}">P:</b><span>${k.r(p.p, c.acentoTexto)}</span></div>
      <div style="display:grid;grid-template-columns:50px 1fr;gap:10px;margin-top:8px;${X};font-weight:700;font-size:29px;line-height:1.3;color:${c.tinta}"><b style="${maq};color:${c.acento}">R:</b><span>${k.r(p.r, c.acentoTexto)}</span></div>
      <div style="${M};font-size:15px;color:${c.acentoTexto};margin:8px 0 0 60px">${ctx.esc(ctx.sub(p.m || ''))}</div></div>`).join('');
    return `${fundo(c)}${cab(k, ctx, d)}${tit(k, d, k.top + 110, 88)}
    <div style="position:absolute;left:54px;right:54px;top:${d.cardY ?? 620}px;background:${c.papel};border-radius:6px;transform:rotate(-.6deg);box-shadow:0 40px 80px rgba(0,0,0,.5);padding:28px 38px 18px;z-index:8">${k.grao}
      <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:4px solid ${c.tinta};padding-bottom:10px"><div style="${T};font-weight:700;letter-spacing:.03em;font-size:38px;color:${c.tinta}">${ctx.esc(ctx.sub(d.cabecalho || 'TERMO DE DECLARAÇÕES'))}</div><div style="${M};font-size:15px;color:${c.cinza}">${ctx.esc(ctx.sub(d.cabSub || ''))}</div></div>
      ${pr}</div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },

  // Linha de reconhecimento: parede com régua de altura e 5 placas numeradas (afirmativas); uma é a errada.
  // d: kicker, titulo, placas [..], errada (0-4), resposta, paredeY
  reconhecimento: (d, ctx) => {
    const k = kit(ctx), { c, T, X, M } = k;
    const y0 = d.paredeY ?? 640;
    const placas = (d.placas || []).map((p, i) => `<div style="display:grid;grid-template-columns:92px 1fr;gap:20px;align-items:center;background:${i === d.errada && d.revela ? c.realce : '#F7F5F0'};border:3px solid ${i === d.errada && d.revela ? c.acento : '#1d1d22'};border-radius:8px;padding:14px 20px;margin-bottom:16px;box-shadow:0 14px 28px rgba(0,0,0,.35)">
      <div style="${T};font-weight:700;font-size:64px;line-height:1;color:${c.tinta};text-align:center;border-right:3px solid #1d1d22">${i + 1}</div>
      <div style="${X};font-weight:600;font-size:${d.px ?? 27}px;line-height:1.28;color:${c.corpo}">${k.r(p, c.acentoTexto, c.tinta)}</div></div>`).join('');
    const regua = Array.from({ length: 13 }, (_, i) => `<div style="position:absolute;left:0;right:0;top:${i * 70}px;border-top:2px solid rgba(255,255,255,${i % 2 ? .10 : .22})"><span style="position:absolute;right:6px;top:4px;${mono};font-size:16px;color:rgba(255,255,255,.35)">${(2.1 - i * .1).toFixed(1)}</span></div>`).join('');
    return `${fundo(c)}
    <div style="position:absolute;left:0;right:0;top:${y0 - 30}px;height:${13 * 70}px;background:#1E1E22;z-index:2">${regua}</div>
    ${cab(k, ctx, d)}${tit(k, d, k.top + 110, 86)}
    <div style="position:absolute;left:54px;right:54px;top:${y0}px;z-index:10">${placas}
      <div style="${X};font-weight:700;font-size:30px;line-height:1.3;color:#fff;background:${c.acento};padding:16px 22px;border-radius:10px;margin-top:6px">${k.r(d.resposta, '#fff')}</div></div>
    ${k.rodape('#fff', c.acentoClaro, c.btnTexto, d.cta)}`;
  },
};
