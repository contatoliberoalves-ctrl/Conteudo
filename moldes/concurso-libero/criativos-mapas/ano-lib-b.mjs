// Biblioteca de layouts do CRIADOR B · Campanha Início de Ano 2027 (família "ano").
// Direções D1 a D12 de build/estrategia-ano/direcoes-visuais.md. Cada ano-<id>.mjs chama criar({...}) com
// as fontes do concurso; as cores vêm sempre de ctx.cores (fatos.json do concurso).
// Datas ("faltam N dias", "N mapas por dia", dia do bloco) são calculadas no render, no fuso de São Paulo.
// Para pré-visualizar outra data: ANO_HOJE=2027-02-08 (só para conferência; a entrega usa o dia real).
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const FONTES = `<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Kalam:wght@400;700&family=Permanent+Marker&family=Anton&family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,900&family=Unbounded:wght@600;800;900&family=Archivo+Black&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&family=Big+Shoulders+Display:wght@700;800;900&family=Inter:wght@400;500;600;700;800;900&family=Courier+Prime:wght@400;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Mono:wght@400;700&family=Archivo+Narrow:wght@500;600;700&display=swap" rel="stylesheet">`;

// ---------- datas
const MES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const MESL = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const SEMANA = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const dia = s => new Date(s + 'T12:00:00Z');
const isoDe = d => d.toISOString().slice(0, 10);
const somaDias = (d, n) => new Date(d.getTime() + n * 864e5);
const hojeSP = () => process.env.ANO_HOJE ? dia(process.env.ANO_HOJE)
  : dia(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
const deBR = s => { const m = String(s || '').match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? dia(`${m[3]}-${m[2]}-${m[1]}`) : null; };
const dd = d => String(d.getUTCDate()).padStart(2, '0');
const ddmm = d => `${dd(d)}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`;

export function datas(ctx, d = {}) {
  const prova = d.prova ? dia(d.prova) : deBR(ctx.fatos.prova);
  // d.noAr (AAAA-MM-DD): peça que só entra no ar depois; até lá, conta a partir do dia de estreia
  const h0 = hojeSP(), hoje = d.noAr && dia(d.noAr) > h0 ? dia(d.noAr) : h0;
  const dias = Math.round((prova - hoje) / 864e5);
  const mapas = +String(d.mapas || ctx.fatos.mapas).replace(/\./g, '');
  return { prova, hoje, dias, mapas, mapasDia: Math.ceil(mapas / Math.max(dias, 1)), semanas: Math.floor(dias / 7) };
}

// ---------- utilidades
const rgba = (h, a) => { const x = h.replace('#', ''); return `rgba(${[0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)).join(',')},${a})`; };
const dim = url => { const b = fs.readFileSync(fileURLToPath(url)); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };
// gerador pseudoaleatório fixo (traço à mão sempre igual entre renders)
const rnd = seed => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };

// círculo à mão: volta irregular que passa do ponto de partida
export const circuloMao = (w, h, cor, esp = 6, seed = 7) => {
  const R = rnd(seed), cx = w / 2, cy = h / 2, pts = [];
  for (let i = 0; i <= 30; i++) {
    const a = -2.2 + i / 30 * (Math.PI * 2 + .55), j = 1 + (R() - .5) * .07;
    pts.push([cx + Math.cos(a) * (w / 2 - esp) * j, cy + Math.sin(a) * (h / 2 - esp) * j]);
  }
  let p = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) { const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; p += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible;display:block"><path d="${p}" fill="none" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round"/></svg>`;
};
// risco à mão por cima de um texto
const riscoMao = (w, cor, seed = 3, esp = 5) => {
  const R = rnd(seed); let p = `M0 ${10 + R() * 6}`;
  for (let x = 40; x <= w; x += 40) p += ` L${Math.min(x, w)} ${9 + R() * 9}`;
  return `<svg width="${w}" height="26" viewBox="0 0 ${w} 26" style="position:absolute;left:-6px;top:50%;margin-top:-13px;overflow:visible"><path d="${p}" fill="none" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
// seta à mão de (x1,y1) até (x2,y2), ponta no fim
const setaMao = (x1, y1, x2, y2, cor, esp = 5, curva = .25) => {
  const mx = (x1 + x2) / 2 - (y2 - y1) * curva, my = (y1 + y2) / 2 + (x2 - x1) * curva;
  const ang = Math.atan2(y2 - my, x2 - mx), L = 26;
  const a1 = [x2 - L * Math.cos(ang - .45), y2 - L * Math.sin(ang - .45)], a2 = [x2 - L * Math.cos(ang + .45), y2 - L * Math.sin(ang + .45)];
  return `<path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round"/><path d="M${a1[0]} ${a1[1]} L${x2} ${y2} L${a2[0]} ${a2[1]}" fill="none" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
const visto = (px, cor) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" style="display:block;overflow:visible"><path d="M8 52 C20 60 30 72 38 88 C52 58 72 30 96 8" fill="none" stroke="${cor}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const fita = (x, y, w = 150, rot = -6, z = 20) => `<div data-livre style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:44px;background:rgba(236,226,196,.82);transform:rotate(${rot}deg);z-index:${z};box-shadow:0 1px 2px rgba(0,0,0,.18);clip-path:polygon(0 8%,4% 0,9% 10%,14% 0,100% 0,97% 50%,100% 100%,6% 100%,0 92%,3% 50%)"></div>`;
const iconeLink = cor => `<svg width="34" height="34" viewBox="0 0 24 24" style="flex:none"><path d="M10 14a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5M14 10a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" fill="none" stroke="${cor}" stroke-width="2.4" stroke-linecap="round"/></svg>`;

// recorte de uma imagem (fração da página: x, y, w, h de 0 a 1) numa caixa de largura bw
export const recorte = (url, f, bw, extra = '') => {
  const { w, h } = dim(url), cw = f.w * w, ch = f.h * h, s = bw / cw, bh = Math.round(ch * s);
  return { bh, html: `<div style="position:relative;width:${bw}px;height:${bh}px;overflow:hidden;${extra}"><img src="${url}" style="position:absolute;left:${-f.x * w * s}px;top:${-f.y * h * s}px;width:${w * s}px;height:${h * s}px;max-width:none"></div>` };
};

export function criar(o = {}) {
  const MAO = o.mao || `'Caveat',cursive`;
  const KALAM = `'Kalam','Caveat',cursive`;
  const MARKER = `'Permanent Marker','Caveat',cursive`;

  // contexto de uma peça: cores, fontes, datas e texto com {{...}} e [[...]]
  const P = (d, ctx) => {
    const c = ctx.cores, D = datas(ctx, d);
    const MONO = o.mono || (/(Mono|Courier)/.test(c.fRotulo) ? c.fRotulo : `'JetBrains Mono',monospace`);
    const T = `font-family:${c.fTitulo}`, X = `font-family:${c.fTexto}`, M = `font-family:${MONO}`;
    const NUM = `font-family:${o.num || c.fTitulo}`;
    const fill = s => String(s ?? '').replace(/\{\{(dias|mapasDia|hoje|diaSemana|semanas|provaDM)\}\}/g, (_, k) =>
      k === 'dias' ? D.dias : k === 'mapasDia' ? D.mapasDia : k === 'semanas' ? D.semanas : k === 'provaDM' ? ddmm(D.prova)
        : k === 'hoje' ? `${dd(D.hoje)} ${MES[D.hoje.getUTCMonth()]}` : SEMANA[D.hoje.getUTCDay()]);
    const tx = (s, hl = c.acentoClaro, b = 'inherit') => ctx.r(fill(s), hl, b);
    const W = ctx.W, H = ctx.H, st = ctx.st;
    const mg = st ? 80 : 72;
    // imagem do material: 'capa', 'capa-kit' ou nome de página no cache
    const img = n => n === 'capa' ? ctx.capa() : ctx.pagina(n);
    return { c, D, T, X, M, NUM, tx, fill, W, H, st, mg, img, esc: ctx.esc };
  };

  // CTA: no feed, botão reto; no story, figurinha de link do Instagram
  const cta = (p, txt, { claro = false, x, y, alinhar = 'left', cor } = {}) => {
    const { c, X, st } = p;
    const pos = `position:absolute;${alinhar === 'center' ? `left:0;right:0;display:flex;justify-content:center` : alinhar === 'right' ? `right:${x ?? p.mg}px` : `left:${x ?? p.mg}px`};top:${y}px;z-index:40`;
    if (st) return `<div style="${pos}"><div style="display:inline-flex;align-items:center;gap:14px;background:#fff;border-radius:16px;padding:20px 30px;box-shadow:0 8px 22px rgba(0,0,0,.22);font-family:'Inter',sans-serif;font-weight:800;font-size:34px;letter-spacing:.02em;color:${c.acentoTexto || c.acento};text-transform:uppercase">${iconeLink(c.acentoTexto || c.acento)}${p.esc(p.fill(txt))}</div></div>`;
    const fg = cor || (claro ? c.tinta : c.papel);
    return `<div style="${pos}"><div style="display:inline-flex;align-items:center;gap:16px;${X};font-weight:800;font-size:31px;padding:16px 26px;border:3px solid ${fg};color:${fg}">${p.esc(p.fill(txt))}<svg width="30" height="20" viewBox="0 0 30 20"><path d="M2 10 H26 M18 2 L27 10 L18 18" fill="none" stroke="${fg}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;
  };
  const assina = (p, cor, { x, y, alinhar = 'left' } = {}) =>
    `<div style="position:absolute;${alinhar === 'right' ? `right:${x ?? p.mg}px` : `left:${x ?? p.mg}px`};top:${y}px;${p.M};font-size:21px;letter-spacing:.16em;text-transform:uppercase;color:${cor};z-index:30">Concurso com Líbero</div>`;
  const rot = (p, s, cor, px = 23) => `<div style="${p.M};font-size:${px}px;letter-spacing:.14em;text-transform:uppercase;color:${cor}">${p.esc(p.fill(s))}</div>`;

  // ===================================================================== D1 · Folhinha de parede 2027
  // d: titulo, apoio, selo, cta, rotulo, marcas [{de, ate, cor, nota, nx, ny}], circulo {data, cor, nota, nx, ny}, anexo {src, w, x, y, rot}
  const folhinha = (d, ctx) => {
    const p = P(d, ctx), { c, D, T, X, M, tx, W, H, st, mg } = p;
    const cols = st ? 3 : 4, fw = st ? 920 : 940, fx = (W - fw) / 2, pad = st ? 34 : 34, gap = st ? 22 : 18;
    const mw = (fw - pad * 2 - gap * (cols - 1)) / cols, cw = mw / 7, chh = st ? 22 : 23, fs = st ? 18 : 16, gapY = d.gapY ?? (st ? 36 : 40), rowH = 7 * chh + gapY + 6, topG = st ? 150 : 128;
    const alvo = d.circulo?.data ? dia(d.circulo.data) : D.prova;
    const marcas = d.marcas || [{ de: '2027-01-01', ate: isoDe(somaDias(D.prova, -1)), cor: c.acentoClaro }];
    const marca = dt => marcas.find(m => dt >= dia(m.de) && dt <= dia(m.ate));
    const notas = [];
    let meses = '';
    for (let m = 0; m < 12; m++) {
      const ini = dia(`2027-${String(m + 1).padStart(2, '0')}-01`), off = ini.getUTCDay(), nd = new Date(Date.UTC(2027, m + 1, 0)).getUTCDate();
      let cel = '';
      for (let i = 0; i < off; i++) cel += `<div></div>`;
      for (let k = 1; k <= nd; k++) {
        const dt = dia(`2027-${String(m + 1).padStart(2, '0')}-${String(k).padStart(2, '0')}`), mk = marca(dt), ehAlvo = +dt === +alvo;
        const dom = dt.getUTCDay() === 0;
        const bg = mk ? `background:${rgba(mk.cor || c.acentoClaro, .62)};` : '';
        let extra = '';
        if (ehAlvo) extra = `<div data-livre style="position:absolute;left:${-cw * .62}px;top:${-chh * .66}px;z-index:5">${circuloMao(cw * 2.24, chh * 2.32, d.circulo?.cor || c.acento, st ? 7 : 6, 11)}</div>`;
        cel += `<div style="position:relative;height:${chh}px;display:flex;align-items:center;justify-content:center;${bg}font-family:'Inter',sans-serif;font-size:${fs}px;font-weight:${ehAlvo ? 800 : 500};color:${dom ? c.acentoTexto || c.acento : c.tinta}">${k}${extra}</div>`;
      }
      const col = m % cols, row = Math.floor(m / cols);
      meses += `<div style="position:absolute;left:${pad + col * (mw + gap)}px;top:${topG + row * rowH}px;width:${mw}px">
        <div style="${M};font-size:${st ? 19 : 16}px;font-weight:700;letter-spacing:.14em;color:${c.tinta};border-bottom:2px solid ${c.tinta};padding-bottom:3px;margin-bottom:4px">${MESL[m].toUpperCase()}</div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);font-family:'Inter',sans-serif;font-size:${fs - 4}px;font-weight:700;color:${c.cinza};text-align:center;margin-bottom:2px">${'DSTQQSS'.split('').map(x => `<div>${x}</div>`).join('')}</div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr)">${cel}</div></div>`;
    }
    for (const n of [...marcas.filter(m => m.nota), ...(d.circulo?.nota ? [d.circulo] : [])])
      notas.push(`<div data-livre style="position:absolute;left:${n.nx}px;top:${n.ny}px;font-family:${MAO};font-weight:700;font-size:${n.px || (st ? 44 : 38)}px;line-height:1;color:${n.corNota || c.acentoTexto || c.acento};transform:rotate(${n.rot ?? -4}deg);white-space:nowrap;z-index:8">${p.esc(p.fill(n.nota))}</div>`);
    const fy = d.folhaY ?? (st ? 545 : 345), fh = topG + (12 / cols) * rowH - gapY + 30;
    const an = d.anexo ? (() => { const a = d.anexo, u = p.img(a.src), { w, h } = dim(u), aw = a.w || 210, ah = aw * h / w; return `<div style="position:absolute;left:${a.x}px;top:${a.y}px;width:${aw}px;height:${ah}px;transform:rotate(${a.rot ?? 3}deg);z-index:12;box-shadow:4px 6px 0 rgba(0,0,0,.22)"><img src="${u}" style="width:100%;height:100%;display:block"></div>${fita(a.x + aw / 2 - 60, a.y - 18, 120, (a.rot ?? 3) - 4, 13)}`; })() : '';
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mg}px;top:${st ? 262 : 70}px;width:${W - mg * 2}px;${T};font-weight:800;font-size:${d.tpx || (st ? 118 : 108)}px;line-height:.98;color:${c.papel}">${tx(d.titulo, c.acentoClaro)}</div>
      <div style="position:absolute;left:${fx}px;top:${fy}px;width:${fw}px;height:${fh}px;background:${c.papel};transform:rotate(${d.giro ?? -1.5}deg);box-shadow:14px 16px 0 rgba(0,0,0,.32)">
        <div style="position:absolute;left:${fw / 2 - 9}px;top:14px;width:18px;height:18px;border-radius:50%;background:#2a2a2a;box-shadow:0 2px 0 rgba(0,0,0,.3)"></div>
        <div style="position:absolute;left:${pad}px;top:${st ? 30 : 24}px;${T};font-weight:900;font-size:${st ? 112 : 96}px;line-height:1;color:${c.tinta}">2027</div>
        <div style="position:absolute;right:${pad}px;top:${st ? 58 : 46}px;text-align:right">${rot(p, d.rotulo || 'Concurso com Líbero', c.acentoTexto || c.acento, st ? 21 : 18)}${d.rotulo2 ? rot(p, d.rotulo2, c.cinza, st ? 19 : 16) : ''}</div>
        ${meses}${notas.join('')}${an}
      </div>
      ${d.apoio ? `<div style="position:absolute;left:${mg}px;top:${st ? fy + fh + 34 : fy + fh + 28}px;width:${st ? W - mg * 2 : (d.selo ? 480 : 560)}px;${X};font-weight:500;font-size:${st ? 32 : 28}px;line-height:1.3;color:${rgba(c.papel, .86)}">${tx(d.apoio, c.acentoClaro)}</div>` : ''}
      ${d.selo && !st ? `<div style="position:absolute;right:${mg}px;top:${fy + fh + 24}px;${M};font-size:21px;letter-spacing:.1em;text-transform:uppercase;color:${c.acentoClaro}">${p.esc(d.selo)}</div>` : ''}
      ${cta(p, d.cta || 'Link na bio', st ? { y: fy + fh + (d.apoio ? 34 + (d.apoioH ?? 96) : 40), alinhar: 'left' } : { y: fy + fh + (d.selo ? 62 : 30), alinhar: 'right' })}`;
  };

  // ===================================================================== D2 · Bloco diário de arrancar
  // d: titulo (acima), dia (fixo, opcional), rotuloBloco, faixaRot, faixa, faixaSub, recorte {pag, f, w, x, y, rot}, cta
  const arrancar = (d, ctx) => {
    const p = P(d, ctx), { c, D, T, X, M, tx, W, H, st, mg } = p;
    const bw = st ? 860 : 620, bx = d.bx ?? (W - bw) / 2, by = d.by ?? (st ? 470 : 320);
    const num = d.dia || dd(D.hoje).replace(/^0/, ''), mes = MESL[D.hoje.getUTCMonth()].toUpperCase(), sem = SEMANA[D.hoje.getUTCDay()];
    const npx = d.npx || (st ? 470 : 400), faixaH = d.faixaH || (st ? 330 : 230), bh = (st ? 150 : 120) + npx * .98 + (st ? 160 : 118) + faixaH;
    const rec = d.recorte ? (() => { const r = d.recorte, R = recorte(p.img(r.pag), r.f, r.w || 300, `border:1px solid ${c.borda}`); return `<div style="position:absolute;left:${r.x}px;top:${r.y}px;transform:rotate(${r.rot ?? 4}deg);z-index:12;background:#fff;padding:10px;box-shadow:3px 5px 0 rgba(0,0,0,.25)">${R.html}<div style="position:absolute;left:34px;top:-8px;width:64px;height:20px;border:5px solid #9a9a9a;border-bottom:none;border-radius:3px 3px 0 0"></div></div>`; })() : '';
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      ${d.titulo ? `<div style="position:absolute;left:${mg}px;right:${mg}px;top:${st ? 262 : 72}px;${T};font-weight:800;font-size:${d.tpx || (st ? 96 : 96)}px;line-height:.98;color:${c.papel};text-align:${d.tAlinhar || 'left'}">${tx(d.titulo, c.acentoClaro)}</div>` : ''}
      <div style="position:absolute;left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;z-index:5">
        <div style="position:absolute;left:10px;right:10px;top:-14px;height:22px;background:${rgba(c.papel, .55)};clip-path:polygon(0 100%,0 30%,3% 60%,6% 20%,9% 55%,12% 25%,15% 60%,18% 30%,21% 55%,24% 20%,27% 60%,30% 35%,33% 55%,36% 25%,39% 60%,42% 30%,45% 55%,48% 20%,51% 60%,54% 30%,57% 55%,60% 25%,63% 60%,66% 35%,69% 55%,72% 20%,75% 60%,78% 30%,81% 55%,84% 25%,87% 60%,90% 35%,93% 55%,96% 20%,100% 50%,100% 100%)"></div>
        <div style="position:absolute;inset:0;background:${c.papel};box-shadow:0 18px 0 -6px ${rgba(c.papel, .35)},0 30px 0 -12px ${rgba(c.papel, .18)}"></div>
        <div style="position:absolute;left:0;right:0;top:0;height:${st ? 74 : 60}px;background:${d.corBarra || c.acentoTexto || c.acento};display:flex;justify-content:center;gap:${bw * .42}px;align-items:center">${('<div style="width:26px;height:26px;border-radius:50%;background:' + c.fundo + ';box-shadow:inset 0 3px 0 rgba(0,0,0,.5)"></div>').repeat(2)}</div>
        <div style="position:absolute;left:0;right:0;top:${st ? 106 : 84}px;text-align:center;${M};font-size:${st ? 34 : 28}px;font-weight:700;letter-spacing:.34em;color:${c.acentoTexto || c.acento}">${mes}</div>
        <div style="position:absolute;left:0;right:0;top:${st ? 120 : 96}px;text-align:center;font-family:'Anton',sans-serif;font-size:${npx}px;line-height:1.08;color:${c.tinta}">${num}</div>
        <div style="position:absolute;left:0;right:0;top:${(st ? 150 : 120) + npx * .98 + 6}px;text-align:center;${X};font-weight:600;font-size:${st ? 40 : 32}px;color:${c.corpo}">${sem}</div>
        <div style="position:absolute;left:0;right:0;top:${(st ? 150 : 120) + npx * .98 + (st ? 70 : 54)}px;text-align:center">${rot(p, d.rotuloBloco || 'faltam {{dias}} dias', c.cinza, st ? 23 : 19)}</div>
        <div style="position:absolute;left:0;right:0;bottom:0;height:${faixaH}px;background:${c.realce};border-top:2px dashed ${rgba(c.tinta, .35)};padding:${st ? '30px 44px' : '22px 34px'}">
          ${rot(p, d.faixaRot || 'Tarefa do dia', c.acentoTexto || c.acento, st ? 24 : 20)}
          <div style="${X};font-weight:800;font-size:${d.fpx || (st ? 46 : 38)}px;line-height:1.12;color:${c.tinta};margin-top:10px">${tx(d.faixa, c.acentoTexto || c.acento)}</div>
          ${d.faixaSub ? `<div style="${X};font-weight:500;font-size:${st ? 31 : 26}px;line-height:1.3;color:${c.corpo};margin-top:12px">${tx(d.faixaSub, c.acentoTexto || c.acento, c.tinta)}</div>` : ''}
        </div>
      </div>
      ${rec}
      ${cta(p, d.cta || 'Link na bio', { y: st ? (d.ctaY || 1490) : (d.ctaY || 1232), alinhar: d.ctaAlinhar || 'center' })}`;
  };

  // ===================================================================== D3 · Planner semanal manuscrito
  // d: cabecalho, meta, dias [{d:'SEG 04', t:'...'}], rodape, clip {pag, w, x, y, rot}, cta
  const planner = (d, ctx) => {
    const p = P(d, ctx), { c, T, X, M, tx, W, H, st, mg } = p;
    const linhas = (arr, px) => arr.map(x => `<div style="border-bottom:2px solid ${rgba(c.tinta, .14)};padding:${st ? '20px 0 16px' : '14px 0 12px'};min-height:${d.diaH || 0}px">
        <div style="${M};font-size:${st ? 22 : 18}px;letter-spacing:.16em;color:${c.cinza}">${p.esc(x.d)}</div>
        <div style="font-family:${KALAM};font-weight:700;font-size:${px}px;line-height:1.16;color:${x.cor === 'acento' ? c.acentoTexto || c.acento : '#2B3340'};margin-top:4px">${tx(x.t, c.acentoTexto || c.acento)}</div></div>`).join('');
    const clip = d.clip ? (() => { const k = d.clip, u = p.img(k.pag), { w, h } = dim(u), cw = k.w || 380, chh = cw * (k.f ? (k.f.h * h) / (k.f.w * w) : h / w); const inner = k.f ? recorte(u, k.f, cw).html : `<img src="${u}" style="width:${cw}px;height:${chh}px;display:block">`;
      return `<div style="position:absolute;left:${k.x}px;top:${k.y}px;transform:rotate(${k.rot ?? 3}deg);z-index:12;box-shadow:6px 8px 0 rgba(0,0,0,.2);border:1px solid ${c.borda}">${inner}
        <div style="position:absolute;left:${cw / 2 - 50}px;top:-30px;width:100px;height:46px;background:#1d1d1f;clip-path:polygon(8% 100%,0 0,100% 0,92% 100%);"></div>
        <div style="position:absolute;left:${cw / 2 - 40}px;top:-58px;width:80px;height:40px;border:6px solid #9b9ba3;border-bottom:none;border-radius:30px 30px 0 0"></div></div>`; })() : '';
    if (st) {
      // só a página da direita
      return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>
        <div style="position:absolute;left:60px;right:60px;top:190px;bottom:230px;background:${c.papel};box-shadow:12px 14px 0 rgba(0,0,0,.3)">
          <div style="position:absolute;left:-30px;top:0;bottom:0;width:60px;background:repeating-linear-gradient(180deg,transparent 0 22px,#2a2a2e 22px 32px,transparent 32px 56px)"></div>
          <div style="position:absolute;left:70px;right:56px;top:74px">
            ${rot(p, d.cabecalho, c.cinza, 21)}
            <div style="font-family:${KALAM};font-weight:700;font-size:${d.mpx || 80}px;line-height:1.06;color:${c.tinta};margin-top:18px">${tx(d.meta, c.acentoTexto || c.acento)}</div>
            <div style="margin-top:22px">${linhas(d.dias, d.lpx || 40)}</div>
          </div>
          ${d.rodape ? `<div style="position:absolute;left:70px;bottom:26px;${M};font-size:18px;letter-spacing:.12em;text-transform:uppercase;color:${c.cinza}">${p.esc(d.rodape)}</div>` : ''}
        </div>${clip}
        ${cta(p, d.cta || 'Link na bio', { y: 1500, alinhar: 'center' })}`;
    }
    const half = d.esq ?? 3;
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div data-livre style="position:absolute;left:-24px;right:-24px;top:58px;bottom:118px;background:${c.papel};box-shadow:0 14px 0 rgba(0,0,0,.3)">
        <div style="position:absolute;left:50%;top:0;bottom:0;width:3px;background:${rgba(c.tinta, .18)}"></div>
        <div style="position:absolute;left:calc(50% - 22px);top:0;bottom:0;width:46px;background:repeating-linear-gradient(180deg,transparent 0 20px,#2a2a2e 20px 29px,transparent 29px 50px)"></div>
        <div style="position:absolute;left:92px;width:420px;top:46px">
          ${rot(p, d.cabecalho, c.cinza, 18)}
          <div style="${M};font-size:16px;letter-spacing:.18em;color:${c.acentoTexto || c.acento};margin-top:26px">META DA SEMANA</div>
          <div style="font-family:${KALAM};font-weight:700;font-size:${d.mpx || 62}px;line-height:1.05;color:${c.tinta};margin-top:6px;min-height:${d.metaH || 230}px">${tx(d.meta, c.acentoTexto || c.acento)}</div>
          ${linhas(d.dias.slice(0, half), d.lpx || 33)}
        </div>
        <div style="position:absolute;left:602px;width:410px;top:46px">
          ${rot(p, 'Semana 1 · 2027', c.cinza, 18)}
          <div style="margin-top:10px">${linhas(d.dias.slice(half), d.lpx || 33)}</div>
        </div>
      </div>${clip}
      ${d.rodape ? `<div style="position:absolute;left:${mg}px;top:1262px;${M};font-size:20px;letter-spacing:.12em;text-transform:uppercase;color:${rgba(c.papel, .8)}">${p.esc(d.rodape)}</div>` : ''}
      ${cta(p, d.cta || 'Link na bio', { y: 1248, alinhar: 'right' })}`;
  };

  // ===================================================================== D4 · Lista de resoluções riscada à mão
  // d: bloco ('amarelo' | 'papel'), titulo, riscados [], meta, fora, cta, canto {pag}
  const resolucoes = (d, ctx) => {
    const p = P(d, ctx), { c, X, M, tx, W, H, st, mg } = p;
    const amarelo = d.bloco === 'amarelo';
    const bg = amarelo ? '#F6E58A' : '#FFFDF6', pauta = amarelo ? 'rgba(70,110,160,.28)' : 'rgba(70,110,160,.22)', margem = amarelo ? '#D9534F' : c.acento;
    const lh = st ? 84 : 74, top = st ? 190 : 50, bh = d.bh ?? (st ? 1280 : 1050), bx = st ? 70 : 60, bw = W - bx * 2;
    const itens = d.riscados.map((t, i) => { const w = Math.min(bw - 210, t.length * (st ? 30 : 27) + 20);
      return `<div style="position:relative;display:inline-block;font-family:${MAO};font-weight:500;font-size:${st ? 70 : 62}px;line-height:${lh}px;color:#555A60">${p.esc(t)}${riscoMao(w + 12, '#3C4046', i + 5, st ? 6 : 5)}</div><br>`; }).join('');
    const canto = d.canto ? `<img src="${p.img(d.canto.pag)}" style="position:absolute;right:${d.canto.r ?? -60}px;top:${d.canto.y ?? (top + bh - 180)}px;width:${d.canto.w || 520}px;transform:rotate(${d.canto.rot ?? -8}deg);box-shadow:0 6px 18px rgba(0,0,0,.35);z-index:1">` : '';
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>${canto}
      <div style="position:absolute;left:${bx}px;top:${top}px;width:${bw}px;height:${bh}px;background-color:${bg};background-image:repeating-linear-gradient(180deg,transparent 0 ${lh - 2}px,${pauta} ${lh - 2}px ${lh}px);background-position:0 ${(st ? 212 : 184)}px;box-shadow:0 16px 0 -4px rgba(0,0,0,.28);z-index:2">
        ${amarelo ? `<div style="position:absolute;left:0;right:0;top:0;height:54px;background:${c.fundo2 || c.tinta};box-shadow:0 4px 0 rgba(0,0,0,.15)"></div>` : `<div style="position:absolute;left:0;right:0;top:0;height:${lh + 40}px;background:${bg}"></div>`}
        <div style="position:absolute;left:${st ? 130 : 116}px;top:0;bottom:0;width:3px;background:${margem};opacity:.85"></div>
        <div style="position:absolute;left:${st ? 160 : 146}px;right:40px;top:${st ? 70 : 56}px;font-family:${MAO};font-weight:700;font-size:${st ? 124 : 112}px;line-height:${st ? 140 : 124}px;color:${c.tinta}">${p.esc(d.titulo || 'Metas 2027')}</div>
        <div style="position:absolute;left:${st ? 160 : 146}px;right:40px;top:${(st ? 212 : 184) + (st ? 8 : 6)}px">${itens}</div>
        <div style="position:absolute;left:${st ? 60 : 48}px;top:${(st ? 212 : 184) + lh * (d.riscados.length + (st ? 1.4 : 0.9))}px">${visto(st ? 92 : 80, margem)}</div>
        <div style="position:absolute;left:${st ? 160 : 146}px;right:36px;top:${(st ? 212 : 184) + lh * (d.riscados.length + (st ? 1.3 : 0.8))}px;font-family:${MARKER};font-size:${d.mpx || (st ? 90 : 84)}px;line-height:1.14;color:${d.corMeta || c.acentoTexto || c.acento};transform:rotate(-1.5deg);transform-origin:left top">${tx(d.meta, c.tinta)}</div>
      </div>
      ${d.fora ? `<div style="position:absolute;left:${d.foraX ?? mg}px;top:${d.foraY ?? (st ? 1500 : 1140)}px;width:${d.foraW ?? (st ? W - mg * 2 : 560)}px;${X};font-weight:600;font-size:${st ? 32 : 28}px;line-height:1.28;color:${rgba(c.papel, .9)}">${tx(d.fora, c.acentoClaro)}</div>` : ''}
      ${cta(p, d.cta || 'Link na bio', st ? { y: d.ctaY || 1500, alinhar: d.ctaAlinhar || (d.fora ? 'right' : 'center') } : { y: d.ctaY || 1150, alinhar: d.ctaAlinhar || 'right' })}
      ${assina(p, rgba(c.papel, .6), { y: st ? 1600 : 1290, alinhar: d.assinaAlinhar || 'left' })}`;
  };

  // ===================================================================== D5 · Cartaz suíço de tipografia gigante
  // d: numero, npx, nx, ny, apoio, linha, rotulo, tira {pag, f}, cta, corNum
  const cartaz = (d, ctx) => {
    const p = P(d, ctx), { c, X, M, NUM, tx, W, H, st, mg } = p;
    const grade = Array.from({ length: 11 }, (_, i) => `<div style="position:absolute;top:0;bottom:0;left:${mg + (W - mg * 2) / 12 * (i + 1)}px;width:1px;background:${rgba(c.papel, .12)}"></div>`).join('')
      + [st ? 250 : 0, st ? 1590 : 1170].map(y => `<div style="position:absolute;left:0;right:0;top:${y}px;height:1px;background:${rgba(c.papel, .2)}"></div>`).join('');
    const numero = st && !d.reto
      ? `<div data-livre style="position:absolute;left:${d.nx ?? -40}px;top:${d.ny ?? 1920}px;transform-origin:0 0;transform:rotate(-90deg);${NUM};font-weight:900;font-size:${d.npx || 820}px;line-height:.8;color:${d.corNum || c.acento};white-space:nowrap">${p.esc(d.numero)}</div>`
      : `<div data-livre style="position:absolute;left:${d.nx ?? -30}px;top:${d.ny ?? (st ? 330 : -120)}px;${NUM};font-weight:900;font-size:${d.npx || (st ? 520 : 1100)}px;line-height:.8;color:${d.corNum || c.acento};white-space:nowrap;letter-spacing:-.02em">${p.esc(d.numero)}</div>`;
    const tira = d.tira ? (() => { const R = recorte(p.img(d.tira.pag), d.tira.f, W); return `<div style="position:absolute;left:0;top:${st ? 1930 : H - R.bh}px;">${R.html}</div>`; })() : '';
    const tiraH = d.tira ? recorte(p.img(d.tira.pag), d.tira.f, W).bh : 0;
    const colX = st ? (d.colX || 560) : (d.colX || mg + (W - mg * 2) / 12 * 7);
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>${grade}${numero}
      <div style="position:absolute;left:${mg}px;top:${st ? 262 : 60}px;z-index:3">${rot(p, d.rotulo, c.papel, st ? 24 : 22)}</div>
      <div style="position:absolute;left:${colX}px;right:${mg}px;top:${d.ay ?? (st ? 760 : 700)}px;z-index:3">
        <div style="${X};font-weight:800;font-size:${d.apx || (st ? 54 : 50)}px;line-height:1.08;color:${c.papel}">${tx(d.apoio, c.acentoClaro)}</div>
        ${d.linha ? `<div style="width:60px;height:6px;background:${c.acentoClaro};margin:28px 0 22px"></div><div style="${X};font-weight:500;font-size:${d.lpx || 30}px;line-height:1.32;color:${rgba(c.papel, .86)}">${tx(d.linha, c.acentoClaro)}</div>` : ''}
      </div>
      ${st ? '' : tira}
      ${st ? cta(p, d.cta || 'Link na bio', { x: colX, y: 1490 })
        : `<div style="position:absolute;left:${colX}px;top:${H - tiraH - 80}px;${M};font-size:26px;font-weight:700;letter-spacing:.16em;color:${c.acentoClaro};z-index:3">${p.esc(p.fill(d.cta || 'LINK NA BIO'))} →</div>`}
      ${assina(p, rgba(c.papel, .55), st ? { y: 1600, x: colX } : { y: H - tiraH - 76, x: mg })}`;
  };

  // ===================================================================== D6 · Recorte macro com anotação de margem
  // d: titulo, rotulo, rec {pag, f}, circ {x,y,w,h} (fração do recorte), subl {x,y,w}, nota {t, x, y, px, rot}, seta [x1,y1,x2,y2] (px da peça), linha, cta
  const macro = (d, ctx) => {
    const p = P(d, ctx), { c, T, X, M, tx, W, H, st, mg } = p;
    const tTop = st ? 262 : 64, rTop = d.rTop ?? (st ? 560 : 330);
    const bw = d.bw || W - mg * 2, R = recorte(p.img(d.rec.pag), d.rec.f, bw), rx = d.rx ?? mg;
    const ac = d.corAnota || c.acentoTexto || c.acento;
    const circ = d.circ ? `<div data-livre style="position:absolute;left:${rx + d.circ.x * bw}px;top:${rTop + 44 + d.circ.y * R.bh}px;z-index:6">${circuloMao(d.circ.w * bw, d.circ.h * R.bh, ac, 7, 5)}</div>` : '';
    const subl = (d.subl || []).map(s => `<div data-livre style="position:absolute;left:${rx + s.x * bw}px;top:${rTop + 44 + s.y * R.bh}px;width:${s.w * bw}px;height:14px;border-top:5px solid ${ac};border-bottom:5px solid ${ac};border-radius:3px;transform:rotate(-.6deg);z-index:6"></div>`).join('');
    const seta = d.seta ? `<svg data-livre width="${W}" height="${H}" style="position:absolute;left:0;top:0;z-index:7;overflow:visible">${setaMao(...d.seta, ac, 6, d.curva ?? .2)}</svg>` : '';
    const nota = d.nota ? `<div data-livre style="position:absolute;left:${d.nota.x}px;top:${d.nota.y}px;width:${d.nota.w || 420}px;font-family:${MAO};font-weight:700;font-size:${d.nota.px || (st ? 60 : 54)}px;line-height:1;color:${ac};transform:rotate(${d.nota.rot ?? -3}deg);z-index:8">${p.esc(p.fill(d.nota.t))}</div>` : '';
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.papel}"></div>
      <div style="position:absolute;left:${mg}px;right:${mg}px;top:${tTop}px;${T};font-weight:800;font-size:${d.tpx || (st ? 104 : 96)}px;line-height:1;color:${c.tinta}">${tx(d.titulo, c.acentoTexto || c.acento)}</div>
      <div style="position:absolute;left:${rx}px;top:${rTop}px">${rot(p, d.rotulo, c.cinza, st ? 22 : 20)}</div>
      <div style="position:absolute;left:${rx}px;top:${rTop + 44}px;border:2px solid ${c.tinta};box-shadow:10px 10px 0 ${rgba(c.tinta, .12)}">${R.html}</div>
      ${circ}${subl}${seta}${nota}
      ${d.linha ? `<div style="position:absolute;left:${mg}px;width:${d.lw || W - mg * 2}px;top:${d.ly ?? rTop + 44 + R.bh + 40}px;${X};font-weight:500;font-size:${st ? 32 : 29}px;line-height:1.32;color:${c.corpo}">${tx(d.linha, c.acentoTexto || c.acento, c.tinta)}</div>` : ''}
      ${cta(p, d.cta || 'Link na bio', { claro: true, y: st ? 1500 : 1246, alinhar: d.ctaAlinhar || 'left' })}
      ${st ? '' : assina(p, c.cinza, { y: 1270, alinhar: 'right' })}`;
  };

  // ===================================================================== D7 · Capa de revista "edição de ano novo"
  // d: masthead, edicao, chamada, sec [{n, t}], canto, img {pag, f?, y, h}, cta
  const revista = (d, ctx) => {
    // página real em largura total (título inteiro), legenda tipo crédito de foto, destaques numa faixa própria
    // abaixo da página (nunca por cima dela nem uns dos outros) e a chamada; tudo em fluxo, sem sobreposição.
    const p = P(d, ctx), { c, X, M, tx, W, H, st, mg } = p;
    const SER = `font-family:${o.serif || `'Fraunces',serif`}`;
    const mh = d.mpx || (st ? 250 : 236), mTop = st ? 238 : 34;
    const iy = d.img?.y ?? Math.round(mTop + mh * .86 + (st ? 74 : 60));
    const u = p.img(d.img.pag), f = d.img.f || { x: 0, y: 0, w: 1, h: 1 }, { w: nw, h: nh } = dim(u);
    const iw = W - mg * 2, sc = iw / (f.w * nw), ih = Math.round(f.h * nh * sc);
    const sec = (d.sec || []).map(x => `<div style="flex:1;border-top:6px solid ${c.acentoClaro};padding-top:12px"><div style="${SER};font-weight:900;font-size:${d.npx || (st ? 66 : 54)}px;line-height:.95;color:${c.acentoClaro}">${p.esc(x.n)}</div><div style="${X};font-weight:600;font-size:${st ? 29 : 25}px;line-height:1.22;color:${c.papel};margin-top:8px">${tx(x.t, c.acentoClaro)}</div></div>`).join('');
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:0;right:0;top:${mTop}px;text-align:center;${SER};font-weight:900;font-size:${mh}px;line-height:.86;letter-spacing:-.03em;color:${c.papel}">${p.esc(d.masthead || 'REVISÃO')}</div>
      <div style="position:absolute;left:${mg}px;right:${mg}px;top:${iy - 38}px">${rot(p, d.edicao, c.acentoClaro, st ? 22 : 20)}</div>
      <div style="position:absolute;left:${mg}px;top:${iy}px;width:${iw}px;height:${ih}px;overflow:hidden;box-shadow:10px 10px 0 ${rgba('#000000', .3)}"><img src="${u}" style="position:absolute;left:${-f.x * nw * sc}px;top:${-f.y * nh * sc}px;width:${nw * sc}px;height:${nh * sc}px;max-width:none"></div>
      <div style="position:absolute;left:${mg}px;right:${mg}px;top:${iy + ih + 18}px;display:flex;flex-direction:column;gap:${d.gap ?? (st ? 40 : 30)}px">
        ${d.canto ? `<div style="text-align:right;${M};font-size:${st ? 20 : 18}px;letter-spacing:.1em;text-transform:uppercase;color:${rgba(c.papel, .7)}">${p.esc(d.canto)}</div>` : ''}
        ${sec ? `<div style="display:flex;gap:36px">${sec}</div>` : ''}
        <div style="${SER};font-weight:900;font-size:${d.cpx || (st ? 96 : 76)}px;line-height:.98;letter-spacing:-.01em;color:${c.papel}">${tx(d.chamada, c.acentoClaro)}</div>
      </div>
      ${cta(p, d.cta || 'Link na bio', { y: st ? 1500 : 1262, alinhar: st ? 'left' : 'right' })}
      ${st ? '' : assina(p, rgba(c.papel, .55), { y: 1284, alinhar: 'left' })}`;
  };

  // ===================================================================== D8 · Retrospectiva "wrapped"
  // d: rotulo, antes, numero, frase, linha, fundo ('fundo'|'acento'|'papel'), formas ('a'|'b'|'c'), img {pag, w}, cta, ctaTipo ('texto'|'sticker')
  const wrapped = (d, ctx) => {
    const p = P(d, ctx), { c, X, M, tx, W, H, st, mg } = p;
    const WR = `font-family:${o.wrap || `'Unbounded',sans-serif`}`;
    const tema = d.fundo || 'fundo';
    const bg = tema === 'acento' ? c.acento : tema === 'papel' ? c.papel : c.fundo;
    const fg = tema === 'papel' ? c.tinta : tema === 'acento' ? (d.fgAcento || '#fff') : c.papel;
    const f1 = d.f1 || (tema === 'acento' ? c.fundo : c.acento), f2 = d.f2 || (tema === 'acento' ? c.acentoClaro : c.acentoClaro), f3 = d.f3 || o.extra || c.realce;
    const formas = {
      a: `<div data-livre style="position:absolute;right:-220px;top:${st ? 120 : -200}px;width:620px;height:620px;border-radius:50%;background:${f1}"></div><div data-livre style="position:absolute;left:-160px;bottom:${st ? -40 : -180}px;width:520px;height:260px;border-radius:260px 260px 0 0;background:${f2}"></div>`,
      b: `<div data-livre style="position:absolute;left:-120px;top:${st ? -230 : -80}px;width:460px;height:460px;border-radius:50%;background:${f2}"></div><div data-livre style="position:absolute;right:-60px;bottom:${st ? 340 : -40}px;width:300px;height:${st ? 760 : 520}px;background:repeating-linear-gradient(180deg,${f1} 0 46px,transparent 46px 80px)"></div>`,
      c: `<div data-livre style="position:absolute;right:-200px;bottom:${st ? 330 : -260}px;width:640px;height:640px;border-radius:50%;background:${f3}"></div><div data-livre style="position:absolute;right:140px;bottom:${st ? 420 : 60}px;width:300px;height:320px;border-radius:50%;background:${f1}"></div><div data-livre style="position:absolute;left:-100px;top:${st ? -10 : -60}px;width:360px;height:180px;border-radius:0 0 180px 180px;background:${f2}"></div>`,
    }[d.formas || 'a'];
    const len = String(d.numero).length, npx = d.npx || Math.min(st ? 400 : 380, Math.round((W - mg * 2) / (len * .78)));
    const ny = d.ny ?? (st ? 620 : 330);
    const im = d.img ? (() => { const u = p.img(d.img.pag), { w, h } = dim(u), iw = d.img.w || (st ? 700 : 520), ih = iw * h / w; return `<img src="${u}" style="position:absolute;left:${d.img.x ?? mg}px;top:${d.img.y}px;width:${iw}px;height:${ih}px;box-shadow:12px 12px 0 ${rgba('#000000', .28)};z-index:4">`; })() : '';
    return `${FONTES}<div style="position:absolute;inset:0;background:${bg}"></div>${formas}
      <div style="position:absolute;left:${mg}px;top:${st ? 262 : 72}px;z-index:3">${rot(p, d.rotulo, fg, st ? 25 : 23)}</div>
      ${d.antes ? `<div style="position:absolute;left:${mg}px;top:${ny - (st ? 96 : 84)}px;${X};font-weight:800;font-size:${st ? 56 : 48}px;color:${fg};z-index:3">${tx(d.antes, fg)}</div>` : ''}
      <div style="position:absolute;left:${mg - 6}px;top:${ny}px;${WR};font-weight:800;font-size:${npx}px;line-height:.9;letter-spacing:-.04em;color:${fg};z-index:3;white-space:nowrap">${p.esc(d.numero)}</div>
      <div style="position:absolute;left:${mg}px;right:${mg}px;top:${ny + npx * .92 + (st ? 40 : 30)}px;${X};font-weight:700;font-size:${d.fpx || (st ? 50 : 46)}px;line-height:1.14;color:${fg};z-index:3">${tx(d.frase, d.hl || (tema === 'papel' ? c.acentoTexto : tema === 'acento' ? c.fundo : c.acentoClaro))}</div>
      ${d.linha ? `<div style="position:absolute;left:${mg}px;right:${mg}px;top:${d.ly ?? (ny + npx * .92 + (st ? 220 : 200))}px;${X};font-weight:500;font-size:${st ? 32 : 30}px;line-height:1.3;color:${fg};opacity:.88;z-index:3">${tx(d.linha, fg)}</div>` : ''}
      ${im}
      ${d.ctaTipo === 'texto'
        ? `<div style="position:absolute;left:${mg}px;top:${st ? 1520 : 1250}px;${M};font-size:${st ? 28 : 26}px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${fg};z-index:5">${p.esc(p.fill(d.cta))} →</div>`
        : cta(p, d.cta || 'Link na bio', { y: st ? 1500 : 1236, alinhar: 'left', cor: fg })}
      ${assina(p, fg === c.tinta ? c.cinza : rgba(fg === '#fff' ? '#ffffff' : c.papel, .6), { y: st ? 1604 : 1290, alinhar: 'right' })}`;
  };

  // ===================================================================== D9 · Linha de metrô até a prova
  // d: titulo, linhas [{nome, cor, esp, rotulo, est: [{n, s, g}]}], baldeacao {n, s}, final {n, s}, rede (legenda), placa {pag, f}, cta, modo ('colunas' | 'tronco')
  const metro = (d, ctx) => {
    const p = P(d, ctx), { c, T, X, M, tx, W, H, st, mg } = p;
    const y0 = d.y0 ?? (st ? 560 : 360), yF = d.yF ?? (st ? 1380 : 1110); // final station y
    const nL = d.linhas.length, colW = d.colW || (W - mg * 2 - 20) / nL;
    let svg = '', nomes = '';
    let fx = d.fx ?? W / 2; const yB = d.baldeacao ? yF - (st ? 170 : 130) : null;
    if (d.modo === 'tronco') {
      // linhas paralelas (corredor comum) com estações em cápsula; depois abrem em leque e voltam para a final
      const tx0 = d.tx0 ?? 150, g = 14, n = nL, larg = (n - 1) * g;
      const ests = d.tronco, ty0 = y0, ty1 = d.ty1 ?? (st ? 1040 : 880), passo = (ty1 - ty0) / (ests.length - 1);
      const yE = ty1 + (st ? 100 : 70), ab = d.abreG || 58, cx = tx0 + larg / 2, yS = yF - (d.desce || 150);
      const yW = yE + 2 * (ab - g) + 10, yMid = (yW + yS - 2 * (ab - g)) / 2;
      d.linhas.forEach((L, i) => {
        const x = tx0 + i * g, xs = cx + (i - (n - 1) / 2) * ab;
        svg += `<path d="M${x} ${ty0 - 90} V${yE} L${xs} ${yE + Math.abs(xs - x)} V${yS - Math.abs(xs - x)} L${x} ${yS} V${yF}" fill="none" stroke="${L.cor}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`;
        svg += `<circle cx="${xs}" cy="${yMid}" r="10" fill="#fff" stroke="${c.tinta}" stroke-width="5"/>`;
      });
      nomes += `<div style="position:absolute;left:${cx + (n - 1) / 2 * ab + 40}px;top:${yMid - 22}px;${X};font-weight:800;font-size:${st ? 34 : 30}px;color:${c.tinta};white-space:nowrap">${tx(d.abre.n, c.acentoTexto)}<span style="font-weight:500;color:${c.cinza}">${d.abre.s ? ' · ' + p.esc(d.abre.s) : ''}</span></div>`;
      fx = cx;
      ests.forEach((e, i) => {
        const y = ty0 + i * passo;
        svg += `<rect x="${tx0 - 18}" y="${y - 18}" width="${larg + 36}" height="36" rx="18" fill="#fff" stroke="${c.tinta}" stroke-width="6"/>`;
        nomes += `<div style="position:absolute;left:${tx0 + larg + 44}px;top:${y - 24}px;${X};font-weight:700;font-size:${st ? 34 : 30}px;line-height:1.05;color:${c.tinta};white-space:nowrap">${tx(e.n, c.acentoTexto)}<span style="font-weight:500;color:${c.cinza}">${e.s ? ' · ' + p.esc(e.s) : ''}</span></div>`;
      });
    } else {
      d.linhas.forEach((L, i) => {
        const x = mg + 26 + i * colW, esp = L.esp || 16, ests = L.est, yEnd = (yB || yF) - (st ? 120 : 90);
        const passo = ests.length > 1 ? (yEnd - y0) / (ests.length - 1 + (L.folga ?? .35)) : 0;
        const xAlvo = (yB ? fx - (nL - 1) * 9 + i * 18 : fx - (nL - 1) * 9 + i * 18);
        const yAlvo = yB || yF;
        const dx = xAlvo - x;
        const yq = yAlvo - Math.abs(dx) - 20;
        svg += `<path d="M${x} ${y0 - 70} V${Math.max(yq, y0)} L${xAlvo} ${Math.max(yq, y0) + Math.abs(dx)} V${yAlvo}" fill="none" stroke="${L.cor}" stroke-width="${esp}" stroke-linejoin="round" stroke-linecap="round"/>`;
        if (L.rotulo) nomes += `<div style="position:absolute;left:${x - 14}px;top:${y0 - 128}px;${M};font-size:${st ? 21 : 19}px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${c.papel};background:${L.corRot || L.cor};padding:6px 10px;white-space:nowrap">${p.esc(L.rotulo)}</div>`;
        ests.forEach((e, k) => {
          const y = y0 + k * passo, r = e.g ? 20 : 14;
          svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c.tinta}" stroke-width="${e.g ? 8 : 6}"/>`;
          nomes += `<div style="position:absolute;left:${x + 36}px;top:${y - (e.s ? 24 : 20)}px;width:${colW - 60}px;${X};line-height:1.08">
            <div style="font-weight:${e.g ? 800 : 700};font-size:${e.g ? (st ? 38 : 33) : (st ? 31 : d.epx || 27)}px;color:${c.tinta}">${tx(e.n, c.acentoTexto)}</div>
            ${e.s ? `<div style="font-weight:500;font-size:${st ? 25 : 22}px;color:${c.cinza};margin-top:3px">${p.esc(e.s)}</div>` : ''}</div>`;
        });
      });
      if (d.baldeacao) {
        const bw = (nL - 1) * 18 + 44;
        svg += `<path d="M${fx} ${yB} V${yF}" stroke="${c.tinta}" stroke-width="14"/><rect x="${fx - bw / 2}" y="${yB - 22}" width="${bw}" height="44" rx="22" fill="#fff" stroke="${c.tinta}" stroke-width="7"/>`;
        nomes += `<div style="position:absolute;left:${fx + bw / 2 + 20}px;top:${yB - 22}px;${X};font-weight:800;font-size:${st ? 34 : 30}px;color:${c.tinta};white-space:nowrap">${tx(d.baldeacao.n, c.acentoTexto)}<span style="font-weight:500;color:${c.cinza}">${d.baldeacao.s ? ' · ' + p.esc(d.baldeacao.s) : ''}</span></div>`;
      }
    }
    // estação final
    svg += `<circle cx="${fx}" cy="${yF}" r="${st ? 44 : 38}" fill="${c.tinta}"/><circle cx="${fx}" cy="${yF}" r="${st ? 22 : 18}" fill="#fff"/>`;
    const placa = d.placa ? (() => { const R = recorte(p.img(d.placa.pag), d.placa.f, d.placa.w || 200); return `<div style="position:absolute;left:${d.placa.x ?? fx - (d.placa.w || 200) - 70}px;top:${yF - R.bh / 2}px;border:4px solid ${c.tinta};z-index:4">${R.html}</div>`; })() : '';
    nomes += `<div style="position:absolute;left:${fx + (st ? 70 : 62)}px;top:${yF - (st ? 52 : 46)}px;">
      <div style="${M};font-size:${st ? 21 : 18}px;letter-spacing:.14em;color:${c.cinza}">ESTAÇÃO FINAL</div>
      <div style="${T};font-weight:900;font-size:${st ? 72 : 62}px;line-height:1;color:${c.tinta};white-space:nowrap">${tx(d.final.n, c.acentoTexto)}</div>
      ${d.final.s ? `<div style="${X};font-weight:600;font-size:${st ? 26 : 23}px;color:${c.cinza};margin-top:4px">${p.esc(d.final.s)}</div>` : ''}</div>`;
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.papel}"></div>
      <div style="position:absolute;left:${mg}px;right:${mg}px;top:${st ? 262 : 60}px;${T};font-weight:800;font-size:${d.tpx || (st ? 100 : 88)}px;line-height:1;color:${c.tinta}">${tx(d.titulo, c.acentoTexto || c.acento)}</div>
      <svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">${svg}</svg>${nomes}${placa}
      ${d.rede ? `<div style="position:absolute;left:${mg}px;top:${st ? 1430 : 1180}px;width:${st ? W - mg * 2 : 560}px;border:2px solid ${c.tinta};padding:12px 16px;${X};font-weight:500;font-size:${st ? 26 : 22}px;line-height:1.3;color:${c.corpo};background:${c.papel}">${tx(d.rede, c.acentoTexto, c.tinta)}</div>` : ''}
      ${cta(p, d.cta || 'Link na bio', { claro: true, y: st ? 1510 : 1236, alinhar: 'right' })}
      ${st ? '' : assina(p, c.cinza, { y: 1292 })}`;
  };

  // ===================================================================== D10 · Ano em pixels (grade de dias)
  // d: titulo, faixas [{de, ate, cor, rot}], bordas [{data, rot}], rotProva, conta, cta
  const pixels = (d, ctx) => {
    const p = P(d, ctx), { c, D, T, X, M, tx, W, H, st, mg } = p;
    const ini = dia('2027-01-01'), fim = D.prova;
    const semanas = Math.ceil((((fim - ini) / 864e5) + ini.getUTCDay() + 1) / 7);
    const areaH = st ? 900 : 700, q = d.q ?? Math.min(st ? 64 : 56, Math.floor(areaH / semanas) - 8), g = Math.max(5, Math.round(q * .16));
    const gx = d.gx ?? (st ? 200 : 250), gy = d.gy ?? (st ? 560 : 340);
    let cel = '', lab = '', cham = '';
    const hoje = D.hoje;
    for (let t = +ini; t <= +fim; t += 864e5) {
      const dt = new Date(t), idx = Math.round((t - +ini) / 864e5) + ini.getUTCDay(), r = Math.floor(idx / 7), k = idx % 7;
      const x = gx + k * (q + g), y = gy + r * (q + g);
      const faixa = (d.faixas || []).find(f => dt >= dia(f.de) && dt <= dia(f.ate));
      const borda = (d.bordas || []).find(b => +dia(b.data) === t);
      const prova = t === +fim, passado = t < +hoje, ehHoje = t === +hoje;
      let st2 = `background:${faixa ? faixa.cor : passado ? rgba(c.papel, .55) : rgba(c.papel, .1)};`;
      if (ehHoje) st2 += `box-shadow:inset 0 0 0 5px ${c.acentoClaro};background:transparent;`;
      if (borda) st2 += `box-shadow:inset 0 0 0 5px ${c.papel};`;
      if (prova) st2 = `background:${d.corProva || c.acentoClaro};transform:scale(1.5);box-shadow:0 0 0 6px ${c.fundo};z-index:3;`;
      cel += `<div style="position:absolute;left:${x}px;top:${y}px;width:${q}px;height:${q}px;border-radius:${Math.round(q * .12)}px;${st2}"></div>`;
      if (dt.getUTCDate() === 1 || t === +ini) lab += `<div style="position:absolute;left:${gx - 110}px;top:${y + q / 2 - 13}px;width:90px;text-align:right;${M};font-size:${st ? 24 : 21}px;font-weight:700;letter-spacing:.1em;color:${rgba(c.papel, .7)}">${MES[dt.getUTCMonth()]}</div>`;
      const ch = prova ? (d.rotProva || 'prova') : borda ? borda.rot : (faixa && +dia(faixa.de) === t) ? faixa.rot : (ehHoje && d.rotHoje) ? d.rotHoje : null;
      if (ch) { const cx = gx + 7 * (q + g) + 24; cham += `<div style="position:absolute;left:${gx + (k + 1) * (q + g) + (prova ? q * .3 : 0)}px;top:${y + q / 2}px;width:${cx - (gx + (k + 1) * (q + g)) + 10}px;height:2px;background:${rgba(c.papel, .55)}"></div><div style="position:absolute;left:${cx + 16}px;top:${y + q / 2 - 20}px;${M};font-size:${st ? 25 : 22}px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${prova ? d.corProva || c.acentoClaro : faixa && !borda ? faixa.corRot || faixa.cor : c.papel};white-space:nowrap">${p.esc(ch)}</div>`; }
    }
    const gradeFim = gy + semanas * (q + g);
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mg}px;right:${mg}px;top:${st ? 262 : 62}px;${T};font-weight:800;font-size:${d.tpx || (st ? 104 : 96)}px;line-height:1;color:${c.papel}">${tx(d.titulo, c.acentoClaro)}</div>
      <div style="position:absolute;left:${gx}px;top:${gy - 40}px;display:grid;grid-template-columns:repeat(7,${q + g}px);${M};font-size:18px;font-weight:700;color:${rgba(c.papel, .55)}">${'DSTQQSS'.split('').map(x => `<div style="width:${q}px;text-align:center">${x}</div>`).join('')}</div>
      ${lab}${cel}${cham}
      ${d.conta ? `<div style="position:absolute;left:${mg}px;right:${mg}px;top:${d.cy ?? gradeFim + 40}px;${X};font-weight:600;font-size:${st ? 36 : 32}px;line-height:1.28;color:${c.papel}">${tx(d.conta, c.acentoClaro)}</div>` : ''}
      ${cta(p, d.cta || 'Link na bio', { y: st ? 1500 : 1240, alinhar: st ? 'left' : 'right' })}
      ${st ? '' : assina(p, rgba(c.papel, .55), { y: 1270 })}`;
  };

  // ===================================================================== D11 · Tela com post-its
  // d: faixa (headline acima), arquivo, pagina ('página 3 de 9'), tela {pag, f}, postits [{t, x, y, w, rot, cor, px}], cta
  const postit = (d, ctx) => {
    const p = P(d, ctx), { c, T, X, M, tx, W, H, st, mg } = p;
    const ny = d.ny ?? (st ? 560 : 330), nh = d.nh ?? (st ? 900 : 850), bz = 28;
    const sw = W + 80 - bz * 2, u = p.img(d.tela.pag);
    const R = recorte(u, d.tela.f || { x: 0, y: 0, w: 1, h: 1 }, sw - 40);
    const pts = d.postits.map((x, i) => `<div style="position:absolute;left:${x.x}px;top:${x.y}px;width:${x.w || 300}px;min-height:${x.h || x.w || 300}px;background:${x.cor || (i ? '#FFE875' : c.realce === '#FBE3E4' ? '#FFE03A' : '#FFE03A')};transform:rotate(${x.rot ?? (i % 2 ? 4 : -3)}deg);box-shadow:3px 8px 10px rgba(0,0,0,.28);padding:26px 24px;font-family:${o.maoPost || MAO};font-weight:700;font-size:${x.px || (i ? 50 : 66)}px;line-height:1.02;color:#1d1d1f;z-index:${10 + i}"><div style="position:absolute;left:0;right:0;top:0;height:24px;background:rgba(0,0,0,.05)"></div>${tx(x.t, x.hl || c.acentoTexto || c.acento, '#1d1d1f')}</div>`).join('');
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mg}px;right:${mg}px;top:${st ? 262 : 64}px;${T};font-weight:800;font-size:${d.tpx || (st ? 100 : 92)}px;line-height:1;color:${c.papel}">${tx(d.faixa, c.acentoClaro)}</div>
      <div data-livre style="position:absolute;left:-40px;top:${ny}px;width:${W + 80}px;height:${nh}px;background:#141416;border-radius:26px;box-shadow:0 20px 40px rgba(0,0,0,.4)">
        <div style="position:absolute;left:${bz}px;top:${bz}px;right:${bz}px;bottom:${bz}px;background:#E9E9EC;overflow:hidden;border-radius:4px">
          <div style="height:54px;background:#2B2B30;display:flex;align-items:center;justify-content:space-between;padding:0 ${40 + 20}px;font-family:'Inter',sans-serif;font-size:19px;color:#E8E8EC">
            <span style="font-weight:600">${p.esc(d.arquivo)}</span><span style="opacity:.75">${p.esc(d.pagina || '')}</span></div>
          <div style="position:absolute;left:20px;top:74px;box-shadow:0 2px 10px rgba(0,0,0,.2)">${R.html}</div>
        </div>
        <div style="position:absolute;left:50%;top:10px;width:10px;height:10px;border-radius:50%;background:#333;margin-left:-5px"></div>
      </div>${pts}
      ${cta(p, d.cta || 'Link na bio', { y: st ? 1500 : (d.ctaY || 1232), alinhar: d.ctaAlinhar || 'left' })}`;
  };

  // ===================================================================== D12 · Capa do caderno de prova (instruções)
  // d: titulo, cabecalho, instrucoes [], pagina {pag, w, rot}, cta
  const caderno = (d, ctx) => {
    const p = P(d, ctx), { c, T, tx, W, H, st, mg } = p;
    const PS = `font-family:'IBM Plex Sans',sans-serif`, PM = `font-family:'IBM Plex Mono',monospace`;
    const n = d.instrucoes.length;
    const it = d.instrucoes.map((t, i) => { const ult = i === n - 1;
      return `<div style="display:flex;gap:16px;align-items:flex-start;padding:${st ? '13px 14px' : '9px 12px'};${ult ? `background:${c.realce};margin-top:8px;border-left:8px solid ${c.acento}` : ''}">
        <div style="${PM};font-weight:700;font-size:${st ? 28 : 24}px;color:${ult ? c.acentoTexto || c.acento : c.tinta};min-width:34px">${i + 1}.</div>
        <div style="${PS};font-weight:${ult ? 700 : 500};font-size:${ult ? (st ? 33 : 29) : (st ? 29 : 25)}px;line-height:1.28;color:${c.tinta}">${tx(t, c.tinta, c.tinta)}</div></div>`; }).join('');
    const pg = d.pagina ? (() => { const u = p.img(d.pagina.pag), { w, h } = dim(u), pw = d.pagina.w || 560; return `<img src="${u}" style="position:absolute;left:${d.pagina.x ?? W - pw * .55}px;top:${d.pagina.y ?? (st ? 1340 : 1020)}px;width:${pw}px;height:${pw * h / w}px;transform:rotate(${d.pagina.rot ?? -7}deg);box-shadow:0 10px 24px rgba(0,0,0,.3);z-index:1">`; })() : '';
    const py = st ? 200 : 40, ph = d.ph ?? (st ? 1360 : 1150);
    return `${FONTES}<div style="position:absolute;inset:0;background:${c.fundo}"></div>${pg}
      <div style="position:absolute;left:${st ? 60 : 50}px;right:${st ? 60 : 50}px;top:${py}px;height:${ph}px;background:#FFFFFF;box-shadow:12px 14px 0 rgba(0,0,0,.28);z-index:2">
        <div style="position:absolute;left:40px;right:40px;top:34px;display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${c.tinta};padding-bottom:14px">
          <div style="${PM};font-weight:600;font-size:${st ? 21 : 19}px;letter-spacing:.08em;text-transform:uppercase;color:${c.tinta}">${p.esc(d.cabecalho)}</div>
          <div style="${PM};font-size:${st ? 20 : 18}px;color:${c.cinza}">2027</div></div>
        <div style="position:absolute;left:40px;right:40px;top:${st ? 112 : 96}px;${T};font-weight:800;font-size:${d.tpx || (st ? 112 : 100)}px;line-height:.98;color:${c.tinta}">${tx(d.titulo, c.acentoTexto || c.acento)}</div>
        <div style="position:absolute;left:40px;right:40px;top:${d.nomeY ?? (st ? 380 : 326)}px;display:flex;align-items:flex-end;gap:14px;${PS};font-size:${st ? 25 : 22}px;font-weight:600;color:${c.tinta}">
          <span style="white-space:nowrap">Nome do candidato:</span><div style="flex:1;border-bottom:2px solid ${c.tinta};position:relative;height:40px"><span style="position:absolute;left:24px;bottom:-4px;font-family:${KALAM};font-weight:700;font-size:${st ? 58 : 50}px;color:${c.acentoTexto || c.acento};line-height:1">você</span></div></div>
        <div style="position:absolute;left:40px;right:40px;top:${d.boxY ?? (st ? 470 : 404)}px;border:6px double ${c.tinta};padding:${st ? '22px 20px 20px' : '16px 16px 14px'}">
          <div style="${PM};font-weight:700;font-size:${st ? 22 : 19}px;letter-spacing:.18em;color:${c.tinta};margin:0 0 ${st ? 12 : 6}px 12px">INSTRUÇÕES</div>${it}</div>
      </div>
      ${cta(p, d.cta || 'Link na bio', { y: d.ctaY ?? (st ? 1500 : 1222), alinhar: d.ctaAlinhar || (st ? 'center' : 'left') })}`;
  };

  return { folhinha, arrancar, planner, resolucoes, cartaz, macro, revista, wrapped, metro, pixels, postit, caderno };
}
