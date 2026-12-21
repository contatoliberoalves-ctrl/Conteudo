// Família "marca" dos criativos dos Mapas do Edital: peças desenhadas na identidade da página de venda de cada
// concurso (cores e fontes vêm de fatos.cores), com prints reais dos mapas e da capa do pack.
// Nenhum texto do concurso fica aqui: tudo vem do JSON (kits/criativos/mapas-<id>-marca.json) e dos fatos.
// Campos comuns a todos os layouts:
//   tema: "escuro" (padrão) | "papel"   ·   tag: rótulo do canto (padrão: pack.padrao.concurso)
//   cta: texto do botão (padrão: fatos.cta)   ·   ctaNota: linha ao lado do botão (padrão: o @ do perfil)
//   Texto: \n quebra, **negrito**, [[destaque na cor de acento]], {{chave}} vira o fato.
// Mapas: nome inteiro ou prefixo "pasta__NN". Recortes (zoom, lente): {x, y, w, h} em fração da página do mapa.
import fs from 'node:fs';

const PROP = 2480 / 3508; // altura/largura da página A4 deitada dos mapas

// ---------- base
const tema = (d, c) => d.tema === 'papel'
  ? { papel: true, bg: c.papel, tit: c.tinta, txt: c.corpo, forte: c.tinta, hl: c.acentoTexto, mute: c.cinza, linha: c.borda, card: '#fff', cardBorda: c.borda, chip: c.realce, chipTxt: c.acentoTexto }
  : { papel: false, bg: c.fundo, tit: '#fff', txt: 'rgba(255,255,255,.80)', forte: '#fff', hl: c.acentoClaro, mute: 'rgba(255,255,255,.55)', linha: 'rgba(255,255,255,.14)', card: c.fundo2, cardBorda: 'rgba(255,255,255,.12)', chip: 'rgba(95,227,182,.14)', chipTxt: c.acentoClaro };

const fundo = (t, c, extra = '') => t.papel
  ? `<div style="position:absolute;inset:0;background:radial-gradient(900px 600px at 100% 0%,${c.realce},transparent 60%),radial-gradient(700px 600px at 0% 100%,rgba(140,110,240,.10),transparent 60%),${c.papel}"></div>
     <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(26,20,48,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(26,20,48,.045) 1px,transparent 1px);background-size:54px 54px"></div>${extra}`
  : `<div style="position:absolute;inset:0;background:radial-gradient(900px 760px at 92% 4%,rgba(140,110,240,.30),transparent 62%),radial-gradient(900px 800px at -6% 102%,rgba(31,184,137,.26),transparent 60%),${c.fundo}"></div>
     <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:54px 54px"></div>${extra}`;

const F = c => ({ T: `font-family:${c.fTitulo};font-weight:800;letter-spacing:-.035em`, X: `font-family:${c.fTexto}`, M: `font-family:${c.fRotulo};font-weight:700;letter-spacing:.08em;text-transform:uppercase` });

// topo: marca à esquerda, rótulo à direita. Nos stories desce para depois dos 250 px da interface.
const topo = (d, ctx, t) => {
  const { M } = F(ctx.cores), y = ctx.st ? 262 : 56, tag = d.tag ?? ctx.pack?.padrao?.concurso ?? '';
  return `<div style="position:absolute;left:64px;right:64px;top:${y}px;display:flex;justify-content:space-between;align-items:center;z-index:30">
    ${ctx.marca(30, t.tit, t.hl)}
    ${tag ? `<div style="${M};font-size:22px;color:${t.hl};border:2px solid ${t.papel ? ctx.cores.acento : 'rgba(95,227,182,.45)'};padding:10px 16px;border-radius:8px">${ctx.esc(ctx.sub(tag))}</div>` : ''}
  </div>`;
};

// rodapé: botão + nota. Nos stories fica acima dos 330 px do pé.
const pe = (d, ctx, t, { centro = false } = {}) => {
  const { T, M } = F(ctx.cores), c = ctx.cores, y = ctx.st ? 356 : 56;
  const cta = ctx.sub(d.cta ?? ctx.fatos.cta), nota = ctx.sub(d.ctaNota ?? ctx.fatos.perfil);
  return `<div style="position:absolute;left:64px;right:64px;bottom:${y}px;display:flex;align-items:center;justify-content:${centro ? 'center' : 'space-between'};gap:28px;z-index:30">
    <div style="${T};font-weight:700;letter-spacing:-.02em;font-size:36px;color:${c.btnTexto};background:linear-gradient(100deg,#25C996,#159E74);padding:26px 40px;border-radius:14px;box-shadow:0 14px 40px rgba(31,184,137,.35);white-space:nowrap">${ctx.esc(cta)} <span style="margin-left:6px">→</span></div>
    ${nota ? `<div style="${M};font-size:24px;color:${t.mute};white-space:nowrap">${ctx.esc(nota)}</div>` : ''}
  </div>`;
};

const titulo = (s, px, t, ctx, extra = '') => s ? `<div style="${F(ctx.cores).T};font-size:${px}px;line-height:1.02;color:${t.tit};${extra}">${ctx.r(s, t.hl, t.forte)}</div>` : '';
const texto = (s, px, t, ctx, extra = '') => s ? `<div style="${F(ctx.cores).X};font-weight:500;font-size:${px}px;line-height:1.34;color:${t.txt};${extra}">${ctx.r(s, t.hl, t.forte)}</div>` : '';
const kicker = (s, t, ctx, extra = '') => s ? `<div style="${F(ctx.cores).M};font-size:24px;color:${t.hl};${extra}">${ctx.esc(ctx.sub(s))}</div>` : '';

// página do mapa (ou a capa): moldura branca, cantos levemente arredondados, sombra de papel
const sombra = 'box-shadow:0 2px 0 rgba(0,0,0,.04),0 30px 60px -12px rgba(10,6,30,.55),0 12px 24px -8px rgba(10,6,30,.35)';
const folha = (src, w, estilo = '') => `<div style="width:${w}px;height:${Math.round(w * PROP)}px;border-radius:${Math.max(6, Math.round(w / 90))}px;overflow:hidden;background:#fff;${sombra};${estilo}"><img src="${src}" style="width:100%;height:100%;display:block"></div>`;
// miniatura (usa o JPG pequeno da pasta mini quando existe: grades com dezenas de mapas)
const mini = (ctx, nome) => {
  const f = ctx.mapa(nome), j = f.replace('/png/', '/mini/').replace(/\.png$/, '.jpg');
  return fs.existsSync(j.replace('file://', '')) ? j : f;
};
// recorte de um trecho do mapa, com largura w em px
const recorte = (src, z, w, estilo = '') => {
  const esc = w / z.w, h = Math.round(w * (z.h * PROP) / z.w);
  return `<div style="width:${w}px;height:${h}px;overflow:hidden;position:relative;background:#fff;${estilo}"><img src="${src}" style="position:absolute;width:${esc}px;height:${esc * PROP}px;left:${-z.x * esc}px;top:${-z.y * esc * PROP}px;max-width:none"></div>`;
};
const altRecorte = (z, w) => Math.round(w * (z.h * PROP) / z.w);

// selo redondo (ex.: "522 mapas")
const selo = (s, ctx, px = 200, estilo = '') => {
  if (!s) return '';
  const { T, M } = F(ctx.cores), c = ctx.cores;
  return `<div style="width:${px}px;height:${px}px;border-radius:50%;background:${c.acentoClaro};color:${c.btnTexto};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 18px 40px rgba(10,6,30,.4);${estilo}">
    <div style="${T};font-size:${px * .36}px;line-height:.9">${ctx.esc(ctx.sub(s.n))}</div>
    <div style="${M};font-size:${Math.max(18, px * .1)}px;margin-top:${px * .05}px;line-height:1.15;max-width:${px * .78}px">${ctx.esc(ctx.sub(s.t))}</div></div>`;
};
const check = (cor, px = 34) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" style="flex:none"><circle cx="12" cy="12" r="12" fill="${cor}"/><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="#0E2A20" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// ---------- layouts
export const layouts = {
  // 1) Mapa herói: título forte + página grande inclinada saindo pela direita, outra atrás, selo e (opcional) boneco.
  // campos: kicker, titulo, ts, sub, mapa, mapa2, rot, selo {n,t}, boneco, tema
  heroMapa: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st;
    const ts = d.ts ?? (st ? 108 : 92);
    const topT = st ? 360 : 160;
    const mw = st ? 1000 : 980, my = d.mapaY ?? (st ? 840 : 760), mx = st ? 120 : 130;
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${topT}px;z-index:10">
      ${kicker(d.kicker, t, ctx, 'margin-bottom:22px')}
      ${titulo(d.titulo, ts, t, ctx)}
      ${texto(d.sub, st ? 38 : 34, t, ctx, `margin-top:26px;max-width:${st ? 900 : 860}px`)}
    </div>
    ${d.mapa2 ? `<div data-livre style="position:absolute;left:${mx + 120}px;top:${my - 70}px;transform:rotate(${(d.rot ?? -5) + 9}deg);transform-origin:0 0;opacity:.9;z-index:4">${folha(ctx.mapa(d.mapa2), mw * .92)}</div>` : ''}
    <div data-livre style="position:absolute;left:${mx}px;top:${my}px;transform:rotate(${d.rot ?? -5}deg);transform-origin:0 0;z-index:5">${folha(ctx.mapa(d.mapa), mw)}</div>
    ${d.selo ? `<div style="position:absolute;left:${st ? 52 : 50}px;top:${my - (st ? 120 : 110)}px;z-index:12;transform:rotate(-8deg)">${selo(d.selo, ctx, st ? 230 : 200)}</div>` : ''}
    ${d.boneco ? `<img data-livre src="${ctx.boneco(d.boneco)}" style="position:absolute;right:${st ? 20 : 10}px;bottom:${st ? 470 : 150}px;height:${st ? 470 : 400}px;z-index:14;filter:drop-shadow(0 20px 30px rgba(0,0,0,.35))">` : ''}
    <div style="position:absolute;left:0;right:0;bottom:0;height:${st ? 760 : 320}px;background:linear-gradient(transparent,${t.bg} ${st ? 40 : 62}%);z-index:8"></div>
    ${pe(d, ctx, t)}`;
  },

  // 2) Lupa: a página inteira à esquerda e um trecho ampliado, com cone de projeção.
  // campos: kicker, titulo, ts, sub, mapa, zoom {x,y,w,h}, rotulo (etiqueta da lente), legenda, lente {x,y,w}, mapaPos {x,y,w}, tema
  lupa: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { M } = F(c);
    const ts = d.ts ?? (st ? 100 : 84);
    const mp = { x: 64, y: st ? 790 : 470, w: st ? 720 : 640, ...(d.mapaPos || {}) }, mh = mp.w * PROP;
    const z = d.zoom;
    const L = { x: st ? 316 : 320, y: st ? 1050 : 760, w: st ? 700 : 696, ...(d.lente || {}) }, lh = altRecorte(z, L.w);
    const sx = mp.x + z.x * mp.w, sy = mp.y + z.y * mh, sw = z.w * mp.w, sh = z.h * mh;
    // casco convexo dos 8 cantos para o cone
    const pts = [[sx, sy], [sx + sw, sy], [sx + sw, sy + sh], [sx, sy + sh], [L.x, L.y], [L.x + L.w, L.y], [L.x + L.w, L.y + lh], [L.x, L.y + lh]];
    const ord = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], hi = []; for (const p of ord) { while (lo.length > 1 && cr(lo.at(-2), lo.at(-1), p) <= 0) lo.pop(); lo.push(p); }
    for (const p of [...ord].reverse()) { while (hi.length > 1 && cr(hi.at(-2), hi.at(-1), p) <= 0) hi.pop(); hi.push(p); }
    const casco = [...lo.slice(0, -1), ...hi.slice(0, -1)].map(p => p.join(',')).join(' ');
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 160}px;z-index:10">
      ${kicker(d.kicker, t, ctx, 'margin-bottom:20px')}
      ${titulo(d.titulo, ts, t, ctx)}
      ${texto(d.sub, st ? 38 : 32, t, ctx, 'margin-top:22px;max-width:900px')}
    </div>
    <div style="position:absolute;left:${mp.x}px;top:${mp.y}px;z-index:4">${folha(ctx.mapa(d.mapa), mp.w)}</div>
    <svg width="${ctx.W}" height="${ctx.H}" style="position:absolute;left:0;top:0;z-index:5;pointer-events:none">
      <polygon points="${casco}" fill="${c.acentoClaro}" fill-opacity=".16"/>
      <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="4" fill="none" stroke="${c.acentoClaro}" stroke-width="4"/>
    </svg>
    <div style="position:absolute;left:${L.x}px;top:${L.y}px;z-index:7;border-radius:16px;padding:8px;background:${c.acentoClaro};box-shadow:0 30px 70px rgba(10,6,30,.55)">
      ${recorte(ctx.mapa(d.mapa), z, L.w - 16, 'border-radius:10px')}
      ${d.rotulo ? `<div style="position:absolute;left:24px;top:-26px;${M};font-size:22px;background:${c.fundo};color:${c.acentoClaro};padding:10px 16px;border-radius:8px;display:flex;gap:10px;align-items:center"><svg width="24" height="24" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" fill="none" stroke="${c.acentoClaro}" stroke-width="2.6"/><path d="M15.5 15.5L22 22" stroke="${c.acentoClaro}" stroke-width="3" stroke-linecap="round"/></svg>${ctx.esc(ctx.sub(d.rotulo))}</div>` : ''}
    </div>
    ${d.legenda ? `<div style="position:absolute;left:${st ? 64 : 64}px;right:64px;top:${L.y + lh + (st ? 44 : 30)}px;z-index:8">${texto(d.legenda, st ? 36 : 30, t, ctx)}</div>` : ''}
    ${pe(d, ctx, t)}`;
  },

  // 3) Pilha: número gigante e um leque de páginas.
  // campos: n, unidade, titulo, ts, sub, mapas [3 a 5], tema
  pilha: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { T, M } = F(c);
    const ms = d.mapas || [], N = ms.length;
    const base = d.base ?? (st ? 880 : 700), w = st ? 640 : 600;
    const leque = ms.map((m, i) => {
      const k = i - (N - 1) / 2, rot = k * 7, dx = k * (st ? 120 : 110), dy = Math.abs(k) * 26;
      return `<div data-livre style="position:absolute;left:${540 - w / 2 + dx}px;top:${base + dy}px;transform:rotate(${rot}deg);transform-origin:50% 120%;z-index:${10 - Math.abs(Math.round(k * 2)) + (k > 0 ? 1 : 0)}">${folha(ctx.mapa(m), w)}</div>`;
    }).join('');
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 350 : 150}px;z-index:20;text-align:center">
      <div style="${T};font-size:${d.nts ?? (st ? 290 : 250)}px;line-height:.86;background:linear-gradient(100deg,${c.acento},${c.acentoClaro} 60%,#B8F5DF);-webkit-background-clip:text;background-clip:text;color:transparent">${ctx.esc(ctx.sub(d.n))}</div>
      ${d.unidade ? `<div style="${M};font-size:${st ? 32 : 28}px;color:${t.hl};margin-top:${st ? 18 : 10}px">${ctx.esc(ctx.sub(d.unidade))}</div>` : ''}
      ${titulo(d.titulo, d.ts ?? (st ? 70 : 58), t, ctx, `margin-top:${st ? 26 : 18}px`)}
    </div>
    ${leque}
    <div style="position:absolute;left:0;right:0;bottom:0;height:${st ? 800 : 420}px;background:linear-gradient(transparent,${t.bg} ${st ? 32 : 52}%);z-index:15"></div>
    ${d.sub ? `<div style="position:absolute;left:90px;right:90px;bottom:${st ? 490 : 180}px;z-index:20;text-align:center">${texto(d.sub, st ? 38 : 32, t, ctx, 'font-weight:700')}</div>` : ''}
    ${pe(d, ctx, t, { centro: true })}`;
  },

  // 4) Grade: dezenas de miniaturas inclinadas (volume), com um cartão por cima.
  // campos: pasta (prefixo da disciplina) ou mapas [...], colunas, n, rotulo, titulo, sub, tema
  grade: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { T, M } = F(c);
    const nomes = d.mapas || ctx.listaMapas(d.pasta);
    const col = d.colunas ?? 4, w = 340, gap = 22, h = Math.round(w * PROP);
    const linhas = Math.ceil((st ? 2300 : 1750) / (h + gap));
    const cel = [];
    for (let i = 0; i < col * linhas; i++) cel.push(`<div style="width:${w}px;height:${h}px;border-radius:6px;overflow:hidden;background:#fff;box-shadow:0 10px 24px rgba(10,6,30,.4)"><img src="${mini(ctx, nomes[i % nomes.length])}" style="width:100%;height:100%;display:block"></div>`);
    const cardTop = st ? 760 : 470;
    return `${fundo(t, c)}
    <div data-livre style="position:absolute;left:-160px;top:-260px;display:grid;grid-template-columns:repeat(${col},${w}px);gap:${gap}px;transform:rotate(-12deg);transform-origin:50% 50%;opacity:.95">${cel.join('')}</div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(26,20,48,.45) 0px,rgba(26,20,48,.92) ${st ? 250 : 40}px,rgba(26,20,48,.92) ${st ? 350 : 140}px,rgba(26,20,48,.35) ${st ? 560 : 330}px,rgba(26,20,48,.35) ${st ? 900 : 560}px,rgba(26,20,48,.9) ${st ? 1500 : 1150}px,${c.fundo})"></div>
    ${topo(d, ctx, tema({}, c))}
    <div style="position:absolute;left:64px;right:64px;top:${cardTop}px;z-index:20;background:${c.fundo};border:2px solid rgba(95,227,182,.35);border-radius:20px;padding:${st ? '52px 52px 56px' : '44px 48px 48px'};box-shadow:0 40px 90px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:baseline;gap:22px">
        <div style="${T};font-size:${st ? 200 : 170}px;line-height:.85;color:${c.acentoClaro}">${ctx.esc(ctx.sub(d.n ?? nomes.length))}</div>
        <div style="${M};font-size:${st ? 28 : 26}px;color:#fff;line-height:1.3">${ctx.r(d.rotulo || '', c.acentoClaro)}</div>
      </div>
      ${titulo(d.titulo, d.ts ?? (st ? 72 : 62), tema({}, c), ctx, 'margin-top:26px')}
      ${texto(d.sub, st ? 36 : 32, tema({}, c), ctx, 'margin-top:20px')}
    </div>
    ${pe(d, ctx, tema({}, c))}`;
  },

  // 5) Celular: o mapa aberto num celular deitado (mock em CSS) + benefícios.
  // campos: kicker, titulo, ts, sub, mapa, arquivo (nome do PDF na barra), pagina ("46 / 60"), itens [..], tema
  celular: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { M, X } = F(c);
    const sw = d.tela ?? (st ? 720 : 760), sh = Math.round(sw * PROP) + 64; // tela: barra + página
    const pw = sw + 56, ph = sh + 56;
    const nItens = (d.itens || []).length;
    const py = d.telaY ?? (st ? (nItens ? 720 + nItens * 62 : 800) : 470);
    const tel = `<div style="width:${pw}px;height:${ph}px;border-radius:64px;background:linear-gradient(145deg,#3B3460,#120E22);padding:28px;box-shadow:0 50px 100px rgba(5,3,15,.6),inset 0 0 0 2px rgba(255,255,255,.12);position:relative">
      <div style="position:absolute;left:10px;top:50%;width:6px;height:90px;margin-top:-45px;border-radius:3px;background:#0b0816"></div>
      <div style="width:${sw}px;height:${sh}px;border-radius:38px;overflow:hidden;background:#2A2633;position:relative">
        <div style="height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 34px;background:#1d1a26;${M};font-size:20px;color:rgba(255,255,255,.85);letter-spacing:.04em;text-transform:none">
          <span style="display:flex;gap:12px;align-items:center"><span style="width:28px;height:28px;border-radius:6px;background:#E5484D;display:inline-flex;align-items:center;justify-content:center;font-size:12px;color:#fff">PDF</span>${ctx.esc(ctx.sub(d.arquivo || ''))}</span>
          <span>${ctx.esc(ctx.sub(d.pagina || ''))}</span></div>
        <img src="${ctx.mapa(d.mapa)}" style="display:block;width:${sw}px;height:${sw * PROP}px">
      </div></div>`;
    const itens = (d.itens || []).map(i => `<div style="display:flex;gap:18px;align-items:flex-start">${check(c.acentoClaro, st ? 40 : 36)}<div style="${X};font-weight:600;font-size:${st ? 36 : 31}px;line-height:1.3;color:${t.tit}">${ctx.r(i, t.hl, t.forte)}</div></div>`).join('');
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 160}px;z-index:10">
      ${kicker(d.kicker, t, ctx, 'margin-bottom:20px')}
      ${titulo(d.titulo, d.ts ?? (st ? 104 : 84), t, ctx)}
      ${texto(d.sub, st ? 38 : 32, t, ctx, 'margin-top:22px')}
    </div>
    <div data-livre style="position:absolute;left:${(1080 - pw) / 2 + (st ? 20 : 60)}px;top:${py}px;transform:rotate(-5deg);transform-origin:100% 0;z-index:6">${tel}</div>
    ${itens ? `<div style="position:absolute;left:64px;right:64px;top:${st ? (d.kicker ? 680 : 640) : py + ph + 40}px;display:grid;gap:${st ? 18 : 16}px;z-index:10">${itens}</div>` : ''}
    ${pe(d, ctx, t)}`;
  },

  // 6) Antes e depois: pilha de páginas de texto corrido (desenhadas) x um mapa.
  // campos: titulo, ts, antes {rot, t}, depois {rot, t}, mapa, tema
  antesDepois: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { M, T } = F(c);
    const pag = (i) => `<div style="position:absolute;left:${i * 30}px;top:${i * 12}px;width:250px;height:330px;background:#ECEAE3;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.35);transform:rotate(${[-8, 5, -3, 9, -12, 2][i]}deg);padding:28px 24px;
      background-image:repeating-linear-gradient(180deg,transparent 0 14px,#B9B5AA 14px 19px);background-clip:content-box"></div>`;
    const topA = st ? 640 : 370, hA = st ? 400 : 320;
    const topB = topA + hA + (st ? 50 : 36), hB = st ? 420 : 400;
    const mw = st ? 560 : 520;
    const tw = st ? 380 : 360, fs = st ? 50 : 44;
    const bloco = (o, cor, corTit) => `<div style="position:absolute;left:44px;top:0;bottom:0;width:${tw}px;display:flex;flex-direction:column;justify-content:center;z-index:3"><div style="${M};font-size:24px;color:${cor}">${ctx.esc(ctx.sub(o?.rot || ''))}</div><div style="${T};font-size:${fs}px;line-height:1.06;color:${corTit};margin-top:14px">${ctx.r(o?.t || '', cor)}</div></div>`;
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 156}px;z-index:10">${titulo(d.titulo, d.ts ?? (st ? 92 : 76), t, ctx)}</div>
    <div style="position:absolute;left:64px;top:${topA}px;width:952px;height:${hA}px;border-radius:20px;background:${t.papel ? '#E9E7DF' : 'rgba(255,255,255,.04)'};border:2px dashed ${t.linha};overflow:hidden">
      ${bloco(d.antes, '#FF8A8A', t.tit)}
      <div style="position:absolute;left:${st ? 520 : 500}px;top:${(hA - 340) / 2}px;width:400px;height:400px;filter:saturate(.4) brightness(.92)">${[0, 1, 2, 3, 4].map(pag).join('')}</div>
    </div>
    <div style="position:absolute;left:64px;top:${topB}px;width:952px;height:${hB}px;border-radius:20px;background:${c.fundo2};border:2px solid ${c.acentoClaro}">
      ${bloco(d.depois, c.acentoClaro, '#fff')}
    </div>
    <div data-livre style="position:absolute;left:${st ? 460 : 470}px;top:${topB + (hB - mw * PROP) / 2 + 10}px;transform:rotate(-4deg);z-index:12">${folha(ctx.mapa(d.mapa), mw)}</div>
    <div style="position:absolute;left:${540 - 40}px;top:${topA + hA + (st ? 25 : 18) - 40}px;width:80px;height:80px;border-radius:50%;background:${c.acentoClaro};color:${c.btnTexto};display:flex;align-items:center;justify-content:center;${T};font-size:44px;z-index:14;box-shadow:0 10px 30px rgba(0,0,0,.4)">↓</div>
    ${pe(d, ctx, t)}`;
  },
  // 7) Peso: barras de pontuação por bloco da prova + páginas do bloco que pesa mais.
  // campos: kicker, titulo, ts, blocos [{rot, q, peso, pts, destaque}], total, nota, mapas [..], tema
  peso: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { T, M, X } = F(c);
    const bl = d.blocos || [], tot = Number(d.total) || bl.reduce((a, b) => a + Number(b.pts), 0);
    const topB = st ? 800 : 520;
    const barras = bl.map(b => {
      const p = Number(b.pts) / tot, cor = b.destaque ? `linear-gradient(90deg,${c.acento},${c.acentoClaro})` : (t.papel ? '#CFCAE6' : 'rgba(140,110,240,.55)');
      return `<div style="margin-bottom:${st ? 46 : 34}px">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px">
          <div style="${X};font-weight:700;font-size:${st ? 36 : 32}px;color:${t.tit}">${ctx.esc(ctx.sub(b.rot))}</div>
          <div style="${M};font-size:${st ? 26 : 24}px;color:${b.destaque ? t.hl : t.mute}">${ctx.esc(b.q)} × peso ${ctx.esc(b.peso)}</div></div>
        <div style="position:relative;height:${st ? 96 : 84}px;border-radius:12px;background:${t.papel ? '#E7E4DA' : 'rgba(255,255,255,.07)'}">
          <div style="position:absolute;left:0;top:0;bottom:0;width:${(p * 100).toFixed(1)}%;border-radius:12px;background:${cor};display:flex;align-items:center;justify-content:flex-end;padding-right:22px">
            <span style="${T};font-size:${st ? 58 : 50}px;color:${b.destaque ? c.btnTexto : (t.papel ? c.tinta : '#fff')}">${ctx.esc(b.pts)}</span></div>
        </div></div>`;
    }).join('');
    const ms = d.mapas || [];
    const fan = ms.map((m, i) => `<div data-livre style="position:absolute;left:${(st ? 330 : 560) + i * 60}px;top:${(st ? 1200 : 870) + i * 40}px;transform:rotate(${-10 + i * 6}deg);z-index:${5 + i}">${folha(ctx.mapa(m), st ? 620 : 560)}</div>`).join('');
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 160}px;z-index:10">
      ${kicker(d.kicker, t, ctx, 'margin-bottom:20px')}
      ${titulo(d.titulo, d.ts ?? (st ? 112 : 92), t, ctx)}
    </div>
    <div style="position:absolute;left:64px;right:64px;top:${topB}px;z-index:10">${barras}
      ${d.nota ? texto(d.nota, st ? 34 : 30, t, ctx, `max-width:${st ? 952 : 440}px`) : ''}</div>
    ${fan}
    <div style="position:absolute;left:0;right:0;bottom:0;height:${st ? 560 : 280}px;background:linear-gradient(transparent,${t.bg} 62%);z-index:12"></div>
    ${pe(d, ctx, t)}`;
  },

  // 8) Disciplinas: barras com o número de mapas por disciplina (de fatos.porDisciplina, ou itens [{t, n, grupo}]).
  // campos: kicker, titulo, ts, total, destaque (lista de nomes em acento), legenda {destaque, outros}, tema
  disciplinas: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { T, M, X } = F(c);
    const itens = d.itens || String(ctx.fatos.porDisciplina || '').split(' · ').map(s => { const m = s.match(/^(.*\S)\s+(\d+)$/); return m ? { t: m[1], n: +m[2] } : null; }).filter(Boolean);
    const dest = new Set(d.destaque || []), max = Math.max(...itens.map(i => i.n));
    const rowH = st ? 74 : 60;
    const linhas = itens.map(i => {
      const on = dest.has(i.t) || i.grupo === 'destaque';
      return `<div style="display:grid;grid-template-columns:${st ? 440 : 430}px 1fr;align-items:center;gap:24px;height:${rowH}px">
        <div style="${X};font-weight:${on ? 800 : 600};font-size:${st ? 31 : 27}px;color:${on ? t.tit : t.txt};text-align:right;white-space:nowrap">${ctx.esc(i.t)}</div>
        <div style="display:flex;align-items:center;gap:14px"><div style="height:${st ? 40 : 34}px;width:${(i.n / max) * (st ? 380 : 380)}px;border-radius:6px;background:${on ? `linear-gradient(90deg,${c.acento},${c.acentoClaro})` : (t.papel ? '#CFCAE6' : 'rgba(140,110,240,.6)')}"></div>
        <div style="${T};font-size:${st ? 40 : 34}px;color:${on ? t.hl : t.tit}">${i.n}</div></div></div>`;
    }).join('');
    const leg = d.legenda ? `<div style="display:flex;gap:30px;margin-top:${st ? 30 : 18}px;justify-content:center;${M};font-size:22px;color:${t.mute}">
      <span style="display:flex;gap:10px;align-items:center"><i style="width:22px;height:22px;border-radius:4px;background:${c.acentoClaro}"></i>${ctx.esc(ctx.sub(d.legenda.destaque))}</span>
      <span style="display:flex;gap:10px;align-items:center"><i style="width:22px;height:22px;border-radius:4px;background:rgba(140,110,240,.7)"></i>${ctx.esc(ctx.sub(d.legenda.outros))}</span></div>` : '';
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 156}px;z-index:10;display:flex;justify-content:space-between;align-items:flex-end;gap:24px">
      <div>${kicker(d.kicker, t, ctx, 'margin-bottom:18px')}${titulo(d.titulo, d.ts ?? (st ? 96 : 78), t, ctx)}</div>
      ${d.total ? `<div style="text-align:right;flex:none"><div style="${T};font-size:${st ? 150 : 130}px;line-height:.85;color:${t.hl}">${ctx.esc(ctx.sub(d.total.n))}</div><div style="${M};font-size:22px;color:${t.mute};margin-top:10px">${ctx.esc(ctx.sub(d.total.t))}</div></div>` : ''}
    </div>
    <div style="position:absolute;left:40px;right:64px;top:${st ? (d.kicker ? 760 : 700) : (d.kicker ? 470 : 420)}px;z-index:10">${linhas}${leg}</div>
    ${pe(d, ctx, t)}`;
  },

  // 9) Oferta: capa do pack com páginas atrás, título, preço grande e o que vem.
  // campos: kicker, titulo, ts, mapas [2], preco, precoNota, itens [..], garantia, tema
  oferta: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { T, M, X } = F(c);
    const cw = st ? 720 : 640, cx = (1080 - cw) / 2 - 30;
    const ts = d.ts ?? (st ? 84 : 76);
    const tTop = st ? 360 : 156;
    // feed: título em cima e a capa no meio; story: capa em cima e título embaixo
    const cy = st ? (d.kicker ? 480 : 420) : tTop + (d.kicker ? 44 : 0) + ts * 2.1 + 70;
    const ms = d.mapas || [];
    const atras = ms.map((m, i) => `<div data-livre style="position:absolute;left:${cx + 60 + i * 70}px;top:${cy - (st ? 20 + i * 30 : 4 + i * 12)}px;transform:rotate(${5 + i * 5}deg);z-index:${3 - i}">${folha(ctx.mapa(m), cw * .94)}</div>`).join('');
    const itens = (d.itens || []).map(i => `<div style="display:flex;gap:14px;align-items:flex-start">${check(c.acentoClaro, 32)}<div style="${X};font-weight:600;font-size:${st ? 31 : 29}px;line-height:1.25;color:${t.tit}">${ctx.r(i, t.hl, t.forte)}</div></div>`).join('');
    const ch = cw * PROP;
    const tit = titulo(d.titulo, ts, t, ctx);
    const py = st ? cy + ch + 270 : cy + ch + 50;
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${tTop}px;z-index:10">${kicker(d.kicker, t, ctx, 'margin-bottom:18px')}${st ? '' : tit}</div>
    ${atras}
    <div data-livre style="position:absolute;left:${cx}px;top:${cy}px;transform:rotate(-3deg);z-index:6">${folha(ctx.capa(), cw)}</div>
    ${st ? `<div style="position:absolute;left:64px;right:64px;top:${cy + ch + 70}px;z-index:10">${tit}</div>` : ''}
    <div style="position:absolute;left:64px;right:64px;top:${py}px;z-index:10;display:grid;grid-template-columns:470px 1fr;gap:30px;align-items:center">
      <div>
        <div style="display:flex;align-items:flex-start;gap:8px;color:${t.tit}"><span style="${T};font-size:44px;margin-top:16px">R$</span><span style="${T};font-size:${st ? 150 : 140}px;line-height:.92;color:${t.hl}">${ctx.esc(ctx.sub(d.preco ?? '{{preco}}'))}</span></div>
        ${d.precoNota ? `<div style="${M};font-size:22px;color:${t.mute};margin-top:12px">${ctx.esc(ctx.sub(d.precoNota))}</div>` : ''}
      </div>
      <div style="display:grid;gap:12px">${itens}</div>
    </div>
    ${d.garantia ? `<div style="position:absolute;right:${st ? 40 : 40}px;top:${cy - 50}px;z-index:12;transform:rotate(6deg);${M};font-size:22px;line-height:1.35;max-width:300px;text-align:center;color:${c.btnTexto};background:${c.acentoClaro};padding:16px 22px;border-radius:10px;box-shadow:0 14px 30px rgba(10,6,30,.45)">${ctx.esc(ctx.sub(d.garantia))}</div>` : ''}
    ${pe(d, ctx, t)}`;
  },
  // 10) Anatomia: a página com pinos numerados e a legenda de cada parte (itens curtos, uma linha).
  // campos: kicker, titulo, ts, mapa, pontos [{x, y, t}] (x,y em fração da página), tema
  anatomia: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { T, X } = F(c);
    const mw = st ? 952 : 900, mh = mw * PROP, mx = (1080 - mw) / 2, my = st ? 700 : 410;
    const pinos = (d.pontos || []).map((p, i) => `<div style="position:absolute;left:${mx + p.x * mw - 28}px;top:${my + p.y * mh - 28}px;width:56px;height:56px;border-radius:50%;background:${c.lilas};color:#fff;border:4px solid #fff;display:flex;align-items:center;justify-content:center;${T};font-size:28px;z-index:8;box-shadow:0 0 0 10px rgba(140,110,240,.30),0 10px 20px rgba(0,0,0,.35)">${i + 1}</div>`).join('');
    const leg = (d.pontos || []).map((p, i) => `<div style="display:flex;gap:14px;align-items:center">
      <div style="flex:none;width:44px;height:44px;border-radius:50%;background:${c.lilas};color:#fff;display:flex;align-items:center;justify-content:center;${T};font-size:23px">${i + 1}</div>
      <div style="${X};font-weight:600;font-size:${st ? 34 : 30}px;line-height:1.2;color:${t.tit}">${ctx.r(p.t, t.hl, t.forte)}</div></div>`).join('');
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 156}px;z-index:10">
      ${kicker(d.kicker, t, ctx, 'margin-bottom:18px')}
      ${titulo(d.titulo, d.ts ?? (st ? 96 : 72), t, ctx)}
    </div>
    <div style="position:absolute;left:${mx}px;top:${my}px;z-index:4">${folha(ctx.mapa(d.mapa), mw)}</div>
    ${pinos}
    <div style="position:absolute;left:${mx}px;right:${mx}px;top:${my + mh + (st ? 56 : 34)}px;display:grid;grid-template-columns:${st ? '1fr' : '1fr 1fr'};gap:${st ? '22px' : '16px 24px'};z-index:10">${leg}</div>
    ${pe(d, ctx, t)}`;
  },
  // 11) Marcos: linha do tempo de datas reais (inscrição, prova) + uma página.
  // campos: kicker, titulo, ts, marcos [{data, t, destaque}], sub, mapa, tema
  marcos: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { T, M, X } = F(c);
    const mk = d.marcos || [];
    const lin = mk.map((m, i) => `<div style="display:grid;grid-template-columns:54px 1fr;gap:26px;position:relative;padding-bottom:${i < mk.length - 1 ? (st ? 54 : 34) : 0}px">
      <div style="position:relative;display:flex;justify-content:center">
        <div style="width:${m.destaque ? 46 : 34}px;height:${m.destaque ? 46 : 34}px;margin-top:${m.destaque ? 10 : 16}px;border-radius:50%;background:${m.destaque ? c.acentoClaro : t.bg};border:5px solid ${m.destaque ? c.acentoClaro : c.lilas};box-shadow:${m.destaque ? '0 0 0 12px rgba(95,227,182,.22)' : 'none'};z-index:2"></div>
        ${i < mk.length - 1 ? `<div style="position:absolute;top:40px;bottom:-16px;width:4px;background:${t.linha}"></div>` : ''}
      </div>
      <div><div style="${T};font-size:${m.destaque ? (st ? 92 : 76) : (st ? 64 : 54)}px;line-height:1;color:${m.destaque ? t.hl : t.tit}">${ctx.esc(ctx.sub(m.data))}</div>
      <div style="${X};font-weight:600;font-size:${st ? 34 : 30}px;color:${t.txt};margin-top:8px">${ctx.r(m.t, t.hl, t.forte)}</div></div></div>`).join('');
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 160}px;z-index:10">
      ${kicker(d.kicker, t, ctx, 'margin-bottom:18px')}
      ${titulo(d.titulo, d.ts ?? (st ? 104 : 86), t, ctx)}
    </div>
    <div style="position:absolute;left:64px;width:${st ? 952 : 560}px;top:${st ? 780 : 520}px;z-index:10">${lin}
      ${d.sub ? texto(d.sub, st ? 36 : 30, t, ctx, `margin-top:${st ? 50 : 36}px`) : ''}</div>
    ${d.mapa ? `<div data-livre style="position:absolute;left:${st ? 620 : 640}px;top:${d.mapaY ?? (st ? 1290 : 560)}px;transform:rotate(8deg);z-index:6">${folha(ctx.mapa(d.mapa), st ? 620 : 560)}</div>` : ''}
    ${pe(d, ctx, t)}`;
  },

  // 12) Série: os concursos que já tiveram Mapas do Edital, com o atual em destaque, e a capa.
  // campos: kicker, titulo, ts, itens [nomes], novo (nome em destaque), sub, tema
  serie: (d, ctx) => {
    const c = ctx.cores, t = tema(d, c), st = ctx.st, { T, M, X } = F(c);
    const chips = (d.itens || []).map(n => `<span style="${X};font-weight:700;font-size:${st ? 30 : 27}px;color:${t.txt};border:2px solid ${t.linha};border-radius:10px;padding:12px 18px;display:inline-flex;gap:10px;align-items:center">${check(t.papel ? c.acento : 'rgba(95,227,182,.7)', st ? 26 : 24)}${ctx.esc(n)}</span>`).join('');
    const novo = d.novo ? `<span style="${T};font-size:${st ? 40 : 36}px;color:${c.btnTexto};background:${c.acentoClaro};border-radius:12px;padding:14px 22px;display:inline-flex;gap:12px;align-items:center;box-shadow:0 12px 30px rgba(31,184,137,.4)">${ctx.esc(ctx.sub(d.novo))}<span style="${M};font-size:20px;background:${c.fundo};color:${c.acentoClaro};padding:6px 10px;border-radius:6px">novo</span></span>` : '';
    const cw = st ? 720 : 520;
    return `${fundo(t, c)}${topo(d, ctx, t)}
    <div style="position:absolute;left:64px;right:64px;top:${st ? 360 : 156}px;z-index:10">
      ${kicker(d.kicker, t, ctx, 'margin-bottom:18px')}
      ${titulo(d.titulo, d.ts ?? (st ? 96 : 76), t, ctx)}
      <div style="display:flex;flex-wrap:wrap;gap:${st ? 14 : 12}px;margin-top:${st ? 50 : 36}px">${chips}</div>
      <div style="margin-top:${st ? 34 : 26}px">${novo}</div>
      ${texto(d.sub, st ? 36 : 30, t, ctx, `margin-top:${st ? 34 : 24}px;max-width:${st ? 952 : 440}px`)}
    </div>
    <div data-livre style="position:absolute;left:${st ? 300 : 540}px;top:${st ? 1180 : 800}px;transform:rotate(-6deg);z-index:6">${folha(ctx.capa(), cw)}</div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:${st ? 600 : 260}px;background:linear-gradient(transparent,${t.bg} ${st ? 50 : 70}%);z-index:8"></div>
    ${pe(d, ctx, t)}`;
  },
};
