// Biblioteca do Criador A · Campanha Início de Ano 2027 (família "ano").
// 12 direções visuais (D1 a D12 de build/estrategia-ano/direcoes-visuais.md), cada uma um layout (d, ctx) => html.
// Cada criativos-mapas/ano-<id>.mjs faz: export const layouts = criar('<id>').
// Material real (fora do git) em build/material/<id>/: paginas/ (mapas), kit/ (PDFs do kit), recortes/ (blocos em alta), capa.png.
// {{dias}}, {{mapasDia}}, {{hoje}}, {{diaSemana}} e {{precoKit}} são calculados no render (America/Sao_Paulo).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const FONTES_EXTRA = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Kalam:wght@400;700&family=Permanent+Marker&family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Anton&family=Unbounded:wght@700;800&family=Archivo+Black&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600;700&family=Reenie+Beanie&family=Manrope:wght@500;600;700;800&display=swap';
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const MES3 = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const SEMANA = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

// ---------- datas (dia civil em São Paulo)
const hojeSP = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return new Date(Date.UTC(+p.year, +p.month - 1, +p.day));
};
const dataBR = s => { const m = String(s).match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])) : null; };
const DIA = 864e5;
const entre = (a, b) => Math.round((b - a) / DIA);

// ---------- fábrica
export const criar = (id, opts = {}) => {
  const mat = rel => 'file://' + path.join(ROOT, 'build', 'material', id, rel);
  const temMat = rel => fs.existsSync(path.join(ROOT, 'build', 'material', id, rel));
  const kit = n => { // página do kit: 'kit-04-cronograma-a-1'
    const dir = path.join(ROOT, 'build', 'material', id, 'kit');
    const f = fs.existsSync(dir) && fs.readdirSync(dir).find(x => x === n + '.png' || x.startsWith(n));
    if (!f) throw new Error('kit não encontrado: ' + n);
    return 'file://' + path.join(dir, f);
  };
  const img = s => { // "kit:..." | "rec:..." | "pag:..." | "capa" | caminho relativo a build/material/<id>
    if (!s) return '';
    if (s === 'capa') return mat('capa.png');
    if (s.startsWith('kit:')) return kit(s.slice(4));
    if (s.startsWith('rec:')) return mat('recortes/' + s.slice(4) + '.png');
    if (s.startsWith('pag:')) { const dir = path.join(ROOT, 'build', 'material', id, 'paginas'); const f = fs.readdirSync(dir).find(x => x.startsWith(s.slice(4))); if (!f) throw new Error('página: ' + s); return 'file://' + path.join(dir, f); }
    return mat(s);
  };

  const base = ctx => {
    const c = ctx.cores, f = ctx.fatos;
    const prova = dataBR(opts.prova || f.prova), hoje = hojeSP();
    const dias = Math.max(1, entre(hoje, prova));
    const mapas = +String(opts.mapas || f.mapas).replace(/\D/g, '');
    const v = {
      dias, mapasDia: Math.ceil(mapas / dias), hoje: String(hoje.getUTCDate()).padStart(2, '0') + ' ' + MES3[hoje.getUTCMonth()],
      diaSemana: SEMANA[hoje.getUTCDay()], precoKit: '49,99', ...opts.vars,
    };
    const pre = s => String(s ?? '').replace(/\{\{(\w+)\}\}/g, (m, k) => v[k] ?? m);
    const R = (s, hl = c.acentoClaro, b = 'inherit') => ctx.r(pre(s), hl, b);
    const E = s => ctx.esc(ctx.sub(pre(s)));
    const T = `font-family:${c.fTitulo};font-weight:800`;
    const X = `font-family:${c.fTexto}`;
    const M = `font-family:'JetBrains Mono',monospace;font-weight:700;letter-spacing:.12em;text-transform:uppercase`;
    const MAO = "font-family:'Caveat',cursive;font-weight:700";
    const KAL = "font-family:'Kalam',cursive";
    const st = ctx.st, W = ctx.W, H = ctx.H;
    const mx = st ? 80 : 72; // margem externa
    const topo = st ? 262 : 72, pe = st ? H - 350 : H - 72; // área útil
    return { c, f, v, pre, R, E, T, X, M, MAO, KAL, st, W, H, mx, topo, pe, prova, hoje, dias, mapas };
  };

  // ---------- peças comuns
  const head = `<link rel="stylesheet" href="${FONTES_EXTRA}" onload="window.__fit&&window.__fit()"><script>window.__fit=()=>document.fonts.ready.then(()=>{document.querySelectorAll('[data-fit]').forEach(e=>{if(!e.dataset.px)e.dataset.px=parseFloat(getComputedStyle(e).fontSize);let s=+e.dataset.px,mh=+e.dataset.fit||0,n=0;e.style.fontSize=s+'px';while(n++<90&&(e.scrollWidth>e.clientWidth+1||(mh&&e.scrollHeight>mh))){s-=2;e.style.fontSize=s+'px'}})});window.__fit();document.fonts.addEventListener('loadingdone',()=>window.__fit())</script>`;
  const rotulo = (b, txt, cor, extra = '') => `<div style="${b.M};font-size:22px;color:${cor};${extra}">${b.E(txt)}</div>`;
  const assinatura = (b, cor) => rotulo(b, 'Concurso com Líbero · @concursocomlibero', cor, 'letter-spacing:.16em');
  // CTA: botão chapado (feed) ou figurinha de link (story)
  const cta = (b, txt, { fundo, cor, borda } = {}) => {
    if (b.st) return `<div style="display:inline-flex;align-items:center;gap:16px;background:#fff;border-radius:18px;padding:22px 34px 22px 26px;box-shadow:0 6px 18px rgba(0,0,0,.22)">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3478F6" stroke-width="2.6" stroke-linecap="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>
      <span style="font-family:'Inter',sans-serif;font-weight:800;font-size:34px;letter-spacing:.01em;color:#3478F6;text-transform:uppercase">${b.E(txt)}</span></div>`;
    return `<div style="display:inline-flex;align-items:center;gap:18px;background:${fundo || b.c.acentoClaro};color:${cor || b.c.btnTexto};${borda ? `border:3px solid ${borda};` : ''}padding:24px 32px;${b.X};font-weight:800;font-size:33px;letter-spacing:-.01em;white-space:nowrap">${b.E(txt)}<svg width="30" height="22" viewBox="0 0 30 22"><path d="M2 11h24M17 2l9 9-9 9" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="square"/></svg></div>`;
  };
  const selo = (b, txt, cor, fundo) => txt ? `<div style="display:inline-block;border:3px solid ${cor};color:${cor};background:${fundo || 'transparent'};padding:14px 18px;${b.M};font-size:21px;letter-spacing:.06em;white-space:nowrap">${b.E(txt)}</div>` : '';
  // página real com sombra curta e dura
  const folhaImg = (src, w, h, extra = '', pos = 'top center') => `<div style="width:${w}px;height:${h}px;background:#fff url('${src}') ${pos}/cover no-repeat;box-shadow:6px 8px 0 rgba(0,0,0,.28);${extra}"></div>`;
  const fita = (w = 150, giro = -6, extra = '') => `<div style="position:absolute;width:${w}px;height:46px;background:rgba(236,224,196,.82);box-shadow:0 1px 2px rgba(0,0,0,.15);transform:rotate(${giro}deg);${extra};clip-path:polygon(2% 8%,98% 0,100% 92%,0 100%)"></div>`;
  // traço manuscrito irregular (círculo) em SVG
  const circulo = (w, h, cor, sw = 6) => `<svg width="${w}" height="${h}" viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;left:0;top:0;overflow:visible;pointer-events:none"><path d="M52 6 C 82 4, 98 26, 95 52 C 92 80, 66 96, 44 93 C 18 90, 3 70, 6 46 C 9 22, 30 8, 60 9" fill="none" stroke="${cor}" stroke-width="${sw}" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>`;
  const risco = (cor, sw = 5) => `<svg viewBox="0 0 100 10" preserveAspectRatio="none" style="position:absolute;left:-2%;top:46%;width:104%;height:14px;overflow:visible"><path d="M0 6 C 20 3, 40 8, 60 4 S 90 6, 100 3" fill="none" stroke="${cor}" stroke-width="${sw}" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>`;
  const visto = (px, cor) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" style="display:block;overflow:visible"><path d="M8 56 C 20 62, 30 74, 38 88 C 52 58, 72 30, 96 8" fill="none" stroke="${cor}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const sublinhado = (w, cor, sw = 5, duplo = false) => `<svg width="${w}" height="${duplo ? 22 : 12}" viewBox="0 0 100 22" preserveAspectRatio="none" style="position:absolute;overflow:visible"><path d="M1 5 C 30 2, 60 7, 99 3" fill="none" stroke="${cor}" stroke-width="${sw}" vector-effect="non-scaling-stroke" stroke-linecap="round"/>${duplo ? `<path d="M4 17 C 35 13, 65 18, 97 14" fill="none" stroke="${cor}" stroke-width="${sw}" vector-effect="non-scaling-stroke" stroke-linecap="round"/>` : ''}</svg>`;
  const L = {};

  // =====================================================================================
  // D1 · Folhinha de parede 2027
  L.folhinha = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const ate = dataBR(d.ate || '') || b.prova; // marca-texto de 01/01 até ...
    const pw = st ? 940 : 930, cols = 4, k = st ? 1.06 : 1;
    const mes = m => {
      const ini = new Date(Date.UTC(2027, m, 1)), nd = new Date(Date.UTC(2027, m + 1, 0)).getUTCDate(), off = ini.getUTCDay();
      let cel = '';
      for (let i = 0; i < off; i++) cel += '<div></div>';
      for (let dd = 1; dd <= nd; dd++) {
        const dt = new Date(Date.UTC(2027, m, dd)), marcado = dt <= ate, ehProva = +dt === +b.prova, dom = dt.getUTCDay() === 0;
        const passado = dt < b.hoje;
        cel += `<div style="position:relative;text-align:center;${marcado ? `background:${c.realce === '#FFFFFF' ? c.acentoClaro : c.acentoClaro}${passado ? '' : ''};` : ''}${ehProva ? 'font-weight:900;' : ''}color:${ehProva ? c.tinta : dom ? c.acentoTexto || c.acento : c.corpo}">${dd}${ehProva ? `<div style="position:absolute;left:${-12 * k}px;top:${-10 * k}px;width:${Math.round(54 * k)}px;height:${Math.round(42 * k)}px">${circulo(Math.round(54 * k), Math.round(42 * k), c.acento, 5)}</div>` : ''}</div>`;
      }
      const temProva = b.prova.getUTCMonth() === m;
      return `<div style="position:relative">
        <div style="${b.X};font-weight:800;font-size:${Math.round(19 * k)}px;text-transform:uppercase;letter-spacing:.08em;color:${temProva ? c.acento : c.tinta};margin-bottom:${Math.round(4 * k)}px">${MESES[m]}</div>
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));row-gap:${Math.round(2 * k)}px;${b.X};font-size:${Math.round(17 * k)}px;line-height:${Math.round(21 * k)}px;font-weight:500;font-variant-numeric:tabular-nums">
          ${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(x => `<div style="text-align:center;font-size:${Math.round(12 * k)}px;line-height:${Math.round(16 * k)}px;font-weight:700;color:${c.cinza}">${x}</div>`).join('')}${cel}</div>
        ${temProva && d.nota ? `<div style="position:relative;z-index:3;margin-top:2px;display:flex;align-items:flex-start;gap:6px;${b.MAO};font-size:${Math.round(42 * k)}px;line-height:1;color:${c.acento};white-space:nowrap;${d.notaPos || ''};transform:rotate(-3deg);transform-origin:left top"><svg width="34" height="40" viewBox="0 0 34 40" style="flex:none;margin-top:-10px"><path d="M26 38 C 14 30, 8 20, 10 4 M3 12 L10 3 L18 11" fill="none" stroke="${c.acento}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>${b.E(d.nota)}</div>` : ''}
      </div>`;
    };
    // marca-texto: aplicado por célula (fundo acentoClaro translúcido); troca para realce forte
    const grade = Array.from({ length: 12 }, (_, m) => mes(m)).join('');
    const folha = `<div style="position:relative;width:${pw}px;background:${c.papel};padding:30px 38px 30px;transform:rotate(${d.giro ?? -1.5}deg);box-shadow:10px 12px 0 rgba(0,0,0,.35)">
      <div style="position:absolute;left:50%;top:-22px;width:18px;height:18px;border-radius:50%;background:#8c8c8c;box-shadow:inset -3px -3px 0 #555, 0 3px 0 rgba(0,0,0,.35);transform:translateX(-50%)"></div>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid ${c.tinta};padding-bottom:14px;margin-bottom:${Math.round(20 * k)}px">
        <div style="${b.T};font-size:${Math.round(92 * k)}px;line-height:.84;letter-spacing:-.04em;color:${c.tinta}">2027</div>
        <div style="${b.M};font-size:${Math.round(17 * k)}px;color:${c.corpo};text-align:right;line-height:1.5;max-width:${Math.round(470 * k)}px">${b.E(d.rotulo)}</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));column-gap:${Math.round(26 * k)}px;row-gap:${Math.round(12 * k)}px">${grade}</div>
      ${d.material ? `<div style="position:absolute;right:${Math.round(28 * k)}px;bottom:${Math.round(26 * k)}px;transform:rotate(4deg)">${folhaImg(img(d.material), Math.round(158 * k), Math.round(223 * k), '')}${fita(110, -8, 'left:24px;top:-22px')}</div>` : ''}
    </div>`;
    // o marca-texto precisa ser translúcido sobre o papel: usa cor com alfa
    const html = folha.replaceAll(`background:${c.acentoClaro};`, `background:${c.acentoClaro}8C;`);
    const hx = `<div data-fit style="${b.T};font-size:${d.hpx || 96}px;line-height:1.02;letter-spacing:-.035em;color:${c.papel};white-space:nowrap;width:${W - 2 * mx}px">${b.R(d.headline)}</div>`;
    if (st) return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mx}px;top:270px">${hx}</div>
      <div style="position:absolute;left:${(W - pw) / 2}px;top:${d.folhaY || 606}px">${html}</div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${d.ctaY || 1462}px;display:flex;align-items:center;justify-content:space-between;gap:20px">${selo(b, d.selo, c.acentoClaro)}${cta(b, d.cta)}</div>`;
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mx}px;top:${d.hy || 64}px">${hx}</div>
      <div style="position:absolute;left:${(W - pw) / 2}px;top:${d.folhaY || 300}px">${html}</div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;bottom:72px;display:flex;flex-direction:column;gap:22px">
        <div style="${b.X};font-size:29px;line-height:1.3;font-weight:500;color:${c.papel};opacity:.92;text-wrap:balance">${b.R(d.apoio)}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:30px">${selo(b, d.selo, c.acentoClaro)}${cta(b, d.cta)}</div></div>`;
  };

  // =====================================================================================
  // D4 · Lista de resoluções riscada à mão
  L.resolucoes = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const amarelo = d.papel === 'amarelo';
    const papel = amarelo ? '#FBF1B8' : '#FDFCF8', pauta = amarelo ? 'rgba(80,120,190,.34)' : 'rgba(70,110,190,.28)', margem = d.margem || c.acento;
    const lh = st ? 100 : 98, y0 = st ? 60 : 44;
    const nLin = 2 + (d.riscados || []).length + 1 + b.pre(d.meta).split('\n').length;
    const fw = st ? 920 : 936, fh = d.fh || (y0 + nLin * lh + 64), fx = (W - fw) / 2, fy = st ? 280 : 72, ml = st ? 150 : 136;
    // cada linha escrita fica sobre a pauta: linha n ocupa [y0 + n*lh, y0 + (n+1)*lh], texto encostado no fio de baixo
    const linha = (n, html, extra = '', alt = 1) => `<div style="position:absolute;left:${ml + 34}px;right:40px;top:${y0 + n * lh - (alt - 1) * lh}px;height:${lh * alt}px;display:flex;align-items:flex-end;${extra}">${html}</div>`;
    const giros = [-.8, .6, -.4, .8, -.6];
    let n = 0, out = '';
    out += linha(0, `<div style="${b.MAO};font-size:${st ? 120 : 116}px;line-height:1;color:${c.tinta};padding-bottom:6px;transform:rotate(-1deg)">${b.E(d.titulo || 'Metas 2027')}</div>`, '', 1.4);
    n = 2;
    for (const [i, t] of (d.riscados || []).entries()) out += linha(n++, `<div style="position:relative;${b.MAO};font-weight:600;font-size:${st ? 72 : 70}px;line-height:1;color:#454545;padding-bottom:10px;transform:rotate(${giros[i % 5]}deg)">${b.E(t)}${risco('#2f2f2f', 4.5)}</div>`);
    n += 1;
    const ml2 = b.pre(d.meta).split('\n');
    const mpx = d.mpx || (st ? 76 : 74);
    ml2.forEach((t, i) => { out += linha(n + i, `<div data-fit style="font-family:'Permanent Marker',cursive;font-size:${mpx}px;line-height:1;color:${c.acento};white-space:nowrap;width:${fw - ml - 74}px;padding-bottom:8px;transform:rotate(-1.2deg)">${b.R(t, c.acento)}</div>`); });
    const vy = y0 + n * lh - 10;
    const folha = `<div style="position:absolute;left:${fx}px;top:${fy}px;width:${fw}px;height:${fh}px;background:${papel};box-shadow:8px 10px 0 rgba(0,0,0,.3);overflow:hidden">
      <div style="position:absolute;left:0;right:0;top:${y0}px;bottom:0;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent ${lh - 2}px,${pauta} ${lh - 2}px,${pauta} ${lh}px)"></div>
      <div style="position:absolute;top:0;bottom:0;left:${ml}px;width:3px;background:${margem};opacity:.8"></div>
      ${out}
      <div style="position:absolute;left:${ml / 2 - 62}px;top:${vy}px;transform:rotate(-6deg)">${visto(st ? 130 : 118, c.acento)}</div>
    </div>`;
    const espiaMat = d.material ? `<div data-livre style="position:absolute;left:${fx + fw - 150}px;top:${fy + 190}px;transform:rotate(8deg)">${folhaImg(img(d.material), 380, 537)}</div>` : '';
    const pe = st ? `<div style="position:absolute;left:${mx}px;right:${mx}px;top:${fy + fh + 40}px">
        <div style="${b.X};font-size:34px;line-height:1.3;font-weight:600;color:${c.papel};text-wrap:balance">${b.R(d.apoio)}</div>
        <div style="margin-top:26px">${cta(b, d.cta)}</div></div>`
      : `<div style="position:absolute;left:${mx}px;right:${mx}px;bottom:72px;display:flex;align-items:flex-end;justify-content:space-between;gap:40px">
        <div style="display:flex;flex-direction:column;gap:18px">
          <div style="${b.X};font-size:32px;line-height:1.28;font-weight:600;color:${c.papel};text-wrap:balance">${b.R(d.apoio)}</div>
          ${rotulo(b, '@concursocomlibero', c.acentoClaro)}
        </div>${cta(b, d.cta)}</div>`;
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>${espiaMat}${folha}${pe}`;
  };

  // =====================================================================================
  // D3 · Planner semanal manuscrito (feed: página dupla; story: só a página da direita)
  L.planner = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const papel = '#FBF8F1', fio = 'rgba(60,50,40,.16)', cinzaP = '#8C847A';
    const dia = (x, i) => `<div style="position:relative;border-top:2px solid ${c.tinta};padding-top:10px;min-height:${x.h || (st ? 210 : 200)}px">
      <div style="${b.M};font-size:20px;color:${cinzaP};letter-spacing:.14em">${b.E(x.dia)}</div>
      <div style="${b.KAL};font-weight:${x.forte ? 700 : 400};font-size:${x.px || (st ? 40 : 34)}px;line-height:1.22;color:${x.forte ? c.acento : '#2B2622'};margin-top:6px;transform:rotate(${[-.6, .4, -.3, .5][i % 4]}deg);max-width:${x.w || 9999}px">${b.R(x.txt, c.acento)}</div>
      <div style="position:absolute;left:0;right:0;top:48px;bottom:0;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 43px,${fio} 43px,${fio} 45px);z-index:-1"></div></div>`;
    const clipe = `<svg width="120" height="120" viewBox="0 0 120 120" style="position:absolute;left:50%;top:-74px;transform:translateX(-50%)"><path d="M28 64 L40 14 H80 L92 64" fill="none" stroke="#2a2a2a" stroke-width="7" stroke-linejoin="round"/><path d="M38 70 L46 30 H74 L82 70" fill="none" stroke="#5a5a5a" stroke-width="5"/><rect x="14" y="60" width="92" height="34" rx="4" fill="#161616"/><rect x="14" y="60" width="92" height="8" fill="#3a3a3a"/></svg>`;
    const presa = (w, h, giro, pos) => `<div style="position:absolute;${pos};transform:rotate(${giro}deg);z-index:6">${folhaImg(img(d.material), w, h, '', d.matPos || 'top center')}${clipe}</div>`;
    const meta = `<div data-fit style="${b.MAO};font-size:${d.mpx || (st ? 100 : 92)}px;line-height:1;color:${c.acento};white-space:nowrap;width:${st ? W - 2 * mx : 900}px;transform:rotate(-1.5deg)">${b.R(d.meta, c.tinta)}</div>`;
    if (st) {
      const dias = d.dias.slice(-4);
      return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
        <div data-livre style="position:absolute;left:40px;right:-20px;top:240px;bottom:-20px;background:${papel};box-shadow:-8px 10px 0 rgba(0,0,0,.3)"></div>
        <div style="position:absolute;left:40px;top:240px;bottom:0;width:26px;background:linear-gradient(90deg,rgba(0,0,0,.18),transparent)"></div>
        <div style="position:absolute;left:${mx + 20}px;top:280px">${meta}</div>
        <div style="position:absolute;left:${mx + 20}px;top:420px;${b.M};font-size:20px;color:${cinzaP}">${b.E(d.cabecalho)}</div>
        <div style="position:absolute;left:${mx + 20}px;top:470px;width:${d.colW || 430}px;display:flex;flex-direction:column;gap:22px;isolation:isolate">${dias.map((x, i) => dia({ ...x, h: 200 }, i)).join('')}</div>
        ${presa(d.matW || 470, d.matH || Math.round((d.matW || 470) * 1.414), 4, `left:${d.matX || 540}px;top:${d.matY || 560}px`)}
        <div style="position:absolute;left:${mx + 20}px;right:${mx}px;top:1430px;display:flex;align-items:center;justify-content:space-between;gap:20px">
          <div style="${b.M};font-size:21px;color:${cinzaP};max-width:420px;line-height:1.5">${b.E(d.rodape)}</div>${cta(b, d.cta)}</div>`;
    }
    const nE = d.nEsq || 4, esq = d.dias.slice(0, nE), dir = d.dias.slice(nE);
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div data-livre style="position:absolute;left:-30px;right:-30px;top:56px;bottom:56px;background:${papel};box-shadow:0 12px 0 rgba(0,0,0,.3)"></div>
      <div style="position:absolute;left:510px;width:60px;top:56px;bottom:56px;background:linear-gradient(90deg,transparent,rgba(0,0,0,.14) 45%,rgba(0,0,0,.2) 50%,rgba(0,0,0,.14) 55%,transparent)"></div>
      ${Array.from({ length: 12 }, (_, i) => `<div style="position:absolute;left:522px;top:${290 + i * 80}px;width:36px;height:22px;border-radius:11px;border:5px solid #4a4a4a"></div>`).join('')}
      <div style="position:absolute;left:${mx}px;top:96px;${b.M};font-size:20px;color:${cinzaP}">${b.E(d.cabecalho)}</div>
      <div style="position:absolute;left:${mx}px;top:140px">${meta}</div>
      <div style="position:absolute;left:${mx}px;top:290px;width:400px;display:flex;flex-direction:column;gap:14px;isolation:isolate">${esq.map((x, i) => dia({ h: 176, ...x }, i)).join('')}</div>
      <div style="position:absolute;left:610px;top:290px;width:${d.colW || 390}px;display:flex;flex-direction:column;gap:14px;isolation:isolate">${dir.map((x, i) => dia({ h: 136, ...x }, i + nE)).join('')}</div>
      ${presa(d.matW || 350, Math.round((d.matW || 350) * 1.414), 3.5, `left:${d.matX || 640}px;top:${d.matY || 790}px`)}
      <div style="position:absolute;left:${mx}px;width:420px;bottom:84px;border-top:2px solid ${c.tinta};padding-top:16px">
        <div style="${b.X};font-weight:700;font-size:29px;line-height:1.25;color:${c.tinta}">${b.R(d.rodape, c.acento)}</div></div>`;
  };

  // =====================================================================================
  // D5 · Cartaz suíço de tipografia gigante
  L.cartaz = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const fNum = d.fNum || c.fTitulo;
    const grade = `<div style="position:absolute;inset:0;background-image:linear-gradient(90deg,${c.papel}33 1px,transparent 1px);background-size:${(W - 2 * mx) / 12}px 100%;background-position:${mx}px 0;opacity:.55"></div>
      <div style="position:absolute;left:0;right:0;top:${st ? 250 : 120}px;height:1px;background:${c.papel}40"></div>`;
    // tira: recorte real inteiro (contain), num pedaço de papel com borda e margem própria
    const tira = d.tira ? `<div style="position:absolute;left:${mx}px;right:${mx}px;bottom:40px;height:130px;background:${d.tiraBg || '#fff'} url('${img(d.tira)}') center/contain no-repeat;background-origin:content-box;padding:16px 28px;border:3px solid ${c.acentoClaro};box-shadow:7px 9px 0 rgba(0,0,0,.35);transform:rotate(-.8deg)"></div>` : '';
    if (st) {
      return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>${grade}
        <div data-livre style="position:absolute;left:${d.numX ?? -60}px;top:50%;transform-origin:0 0;transform:rotate(-90deg) translate(-50%, 0);${`font-family:${fNum}`};font-weight:900;font-size:${d.npx || 900}px;line-height:.78;letter-spacing:-.05em;color:${c.acentoClaro};white-space:nowrap">${b.E(d.numero)}</div>
        <div style="position:absolute;left:${d.txtX || 560}px;right:${mx}px;top:270px;${b.M};font-size:22px;color:${c.papel};opacity:.85;line-height:1.5">${b.E(d.rotulo)}</div>
        <div style="position:absolute;left:${d.txtX || 560}px;right:${mx}px;top:${d.apoioY || 760}px">
          <div style="${b.T};font-size:${d.apx || 64}px;line-height:1.04;letter-spacing:-.03em;color:${c.papel}">${b.R(d.apoio)}</div>
          <div style="${b.X};font-weight:500;font-size:31px;line-height:1.36;color:${c.papel};opacity:.86;margin-top:30px">${b.R(d.linha)}</div>
          ${d.tira ? `<div style="margin-top:36px;height:120px;background:${d.tiraBg || '#fff'} url('${img(d.tira)}') center/contain no-repeat;background-origin:content-box;padding:14px 22px;border:3px solid ${c.acentoClaro};box-shadow:6px 8px 0 rgba(0,0,0,.35)"></div>` : ''}
        </div>
        <div style="position:absolute;left:${d.txtX || 560}px;right:${mx}px;top:1440px">${cta(b, d.cta)}</div>`;
    }
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>${grade}
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${d.rotuloY || 72}px;z-index:2;display:flex;justify-content:space-between">${rotulo(b, d.rotulo, c.papel, 'opacity:.85')}${rotulo(b, '@concursocomlibero', c.acentoClaro)}</div>
      <div data-livre style="position:absolute;left:${d.numX ?? 40}px;top:${d.numY ?? 100}px;font-family:${fNum};font-weight:900;font-size:${d.npx || 960}px;line-height:.8;letter-spacing:-.05em;color:${c.acentoClaro};white-space:nowrap">${b.E(d.numero)}</div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${d.apoioY || 860}px;display:grid;grid-template-columns:repeat(12,1fr);column-gap:0">
        <div style="grid-column:1 / span 9;${b.T};font-size:${d.apx || 66}px;line-height:1.02;letter-spacing:-.03em;color:${c.papel}">${b.R(d.apoio)}</div>
        <div style="grid-column:1 / span 9;${b.X};font-weight:500;font-size:30px;line-height:1.36;color:${c.papel};opacity:.86;margin-top:22px">${b.R(d.linha)}</div>
      </div>
      <div style="position:absolute;left:${mx}px;bottom:${d.tira ? 226 : 72}px;${b.M};font-size:25px;color:${c.acentoClaro};border-bottom:3px solid ${c.acentoClaro};padding-bottom:6px">${b.E(d.cta)} →</div>
      ${tira}`;
  };

  // =====================================================================================
  // D6 · Recorte macro com anotação de margem
  // d.recorte: imagem; d.rw/d.rh: tamanho do recorte em px; d.marcas: [{t:'circ'|'sub'|'sub2', x,y,w,h}] no px do recorte
  // d.nota: {txt, x, y, giro, seta:[x1,y1,x2,y2]} em px da peça
  L.macro = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const cw = d.cw || (st ? 920 : 936), ch = Math.round(cw * d.rh / d.rw), cx = d.cx ?? (W - cw) / 2, cy = d.cy || (st ? 640 : 360);
    const cor = c.acento;
    const marcas = (d.marcas || []).map(m => {
      if (m.t === 'circ') return `<path d="M${m.x + m.w * .5} ${m.y - m.h * .08} C ${m.x + m.w * 1.02} ${m.y - m.h * .1}, ${m.x + m.w * 1.08} ${m.y + m.h * 1.0}, ${m.x + m.w * .5} ${m.y + m.h * 1.08} C ${m.x - m.w * .06} ${m.y + m.h * 1.1}, ${m.x - m.w * .08} ${m.y + m.h * .02}, ${m.x + m.w * .62} ${m.y - m.h * .02}" fill="none" stroke="${cor}" stroke-width="${m.sw || 9}" stroke-linecap="round"/>`;
      const l = (yy, k) => `<path d="M${m.x} ${yy} C ${m.x + m.w * .3} ${yy - 5 * k}, ${m.x + m.w * .7} ${yy + 4 * k}, ${m.x + m.w} ${yy - 2 * k}" fill="none" stroke="${cor}" stroke-width="${m.sw || 8}" stroke-linecap="round"/>`;
      return l(m.y, 1) + (m.t === 'sub2' ? l(m.y + 18, -1) : '');
    }).join('');
    const n = d.nota;
    const nota = n ? `<div style="position:absolute;left:${n.x}px;top:${n.y}px;z-index:5;${b.MAO};font-size:${n.px || 56}px;line-height:1;color:${cor};white-space:nowrap;transform:rotate(${n.giro ?? -4}deg);${n.fundo ? `background:${c.papel};padding:6px 14px;` : ''}">${b.R(n.txt, cor, cor)}</div>
      ${n.seta ? `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0;z-index:5;overflow:visible"><path d="M${n.seta[0]} ${n.seta[1]} Q ${(n.seta[0] + n.seta[2]) / 2 + (n.curva ?? 40)} ${(n.seta[1] + n.seta[3]) / 2 - (n.curva ?? 40)} ${n.seta[2]} ${n.seta[3]}" fill="none" stroke="${cor}" stroke-width="6" stroke-linecap="round"/><path d="M${n.seta[2]} ${n.seta[3]} l ${n.ponta?.[0] ?? -8} ${n.ponta?.[1] ?? -22} M${n.seta[2]} ${n.seta[3]} l ${n.ponta?.[2] ?? 20} ${n.ponta?.[3] ?? -10}" stroke="${cor}" stroke-width="6" stroke-linecap="round"/></svg>` : ''}` : '';
    const hy = st ? 270 : 64;
    return head + `<div style="position:absolute;inset:0;background:${c.papel}"></div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${hy}px">
        <div data-fit style="${b.T};font-size:${d.hpx || (st ? 104 : 96)}px;line-height:1.02;letter-spacing:-.035em;color:${c.tinta};white-space:nowrap;width:${W - 2 * mx}px">${b.R(d.headline, c.acento)}</div></div>
      <div style="position:absolute;left:${cx}px;top:${cy - 44}px;${b.M};font-size:21px;color:${c.cinza}">${b.E(d.rotulo)}</div>
      <div style="position:absolute;left:${cx}px;top:${cy}px;width:${cw}px;height:${ch}px;border:2px solid ${c.borda};background:#fff">
        <img src="${img(d.recorte)}" style="width:100%;height:100%;display:block">
        <svg viewBox="0 0 ${d.rw} ${d.rh}" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">${marcas}</svg>
      </div>
      ${nota}
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${cy + ch + (st ? 40 : 30)}px;${b.X};font-weight:500;font-size:${st ? 34 : 30}px;line-height:1.34;color:${c.corpo}">${b.R(d.legenda, c.acento, c.tinta)}</div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;${st ? 'top:1460px' : 'bottom:64px'};display:flex;align-items:center;justify-content:space-between">${st ? '' : rotulo(b, '@concursocomlibero', c.cinza)}${cta(b, d.cta, { fundo: c.tinta, cor: c.papel })}</div>`;
  };

  // =====================================================================================
  // D10 · Ano em pixels: um quadrado por dia de 01/01 até a prova
  L.pixels = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const ini = new Date(Date.UTC(2027, 0, 1)), n = entre(ini, b.prova) + 1;
    const extra = (d.marcos || []).map(m => ({ ...m, dt: dataBR(m.data) }));
    const q = d.q || (st ? 56 : 48), g = d.g || 8, off = ini.getUTCDay();
    const linhas = Math.ceil((n + off) / 7);
    let cel = '';
    for (let i = 0; i < n; i++) {
      const dt = new Date(+ini + i * DIA), k = i + off, r = Math.floor(k / 7), col = k % 7;
      const x = col * (q + g), y = r * (q + g);
      const passado = dt < b.hoje, hoje = +dt === +b.hoje, prova = +dt === +b.prova;
      const mk = extra.find(m => +m.dt === +dt);
      let st2 = `position:absolute;left:${x}px;top:${y}px;width:${q}px;height:${q}px;`;
      if (prova) st2 += `background:${c.acentoClaro};transform:scale(1.32);z-index:3;box-shadow:0 0 0 6px ${c.fundo};`;
      else if (passado) st2 += `background:${c.papel}26;`;
      else st2 += `background:${c.papel}E6;`;
      if (hoje) st2 += `box-shadow:0 0 0 5px ${c.fundo},0 0 0 10px ${c.acentoClaro};`;
      if (mk) st2 += `border:4px dashed ${c.papel};`;
      cel += `<div style="${st2}"></div>`;
      if (dt.getUTCDate() === 1) cel += `<div style="position:absolute;left:-${st ? 110 : 96}px;top:${y + q / 2 - 12}px;${b.M};font-size:21px;color:${c.papel};opacity:.75">${MES3[dt.getUTCMonth()]}</div>`;
      if (prova) cel += `<div style="position:absolute;left:${7 * (q + g) + 24}px;top:${y + q / 2 - 30}px;display:flex;align-items:center;gap:14px;white-space:nowrap"><svg width="46" height="20" viewBox="0 0 46 20"><path d="M44 10H4M12 2 4 10l8 8" fill="none" stroke="${c.acentoClaro}" stroke-width="4"/></svg><div style="${b.M};font-size:24px;line-height:1.3;color:${c.acentoClaro}">${b.R(d.provaRotulo)}</div></div>`;
      if (hoje) cel += `<div style="position:absolute;left:${7 * (q + g) + 24}px;top:${y + q / 2 - 14}px;display:flex;align-items:center;gap:14px;white-space:nowrap"><svg width="46" height="20" viewBox="0 0 46 20"><path d="M44 10H4M12 2 4 10l8 8" fill="none" stroke="${c.papel}" stroke-width="3"/></svg><div style="${b.M};font-size:22px;color:${c.papel};opacity:.85">hoje</div></div>`;
      if (mk) cel += `<div style="position:absolute;left:${7 * (q + g) + 24}px;top:${y + q / 2 - 14}px;display:flex;align-items:center;gap:14px;white-space:nowrap"><svg width="46" height="20" viewBox="0 0 46 20"><path d="M44 10H4M12 2 4 10l8 8" fill="none" stroke="${c.papel}" stroke-width="3" stroke-dasharray="6 4"/></svg><div style="${b.M};font-size:22px;color:${c.papel}">${b.E(mk.rotulo)}</div></div>`;
    }
    const gw = 7 * (q + g) - g, gh = linhas * (q + g) - g;
    const gx = d.gx || Math.round((W - gw) / 2 - 90), gy = d.gy || (st ? 560 : 330);
    const sem = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((x, i) => `<div style="position:absolute;left:${i * (q + g)}px;top:-38px;width:${q}px;text-align:center;${b.M};font-size:18px;color:${c.papel};opacity:.55">${x}</div>`).join('');
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${st ? 270 : 72}px">
        <div data-fit style="${b.T};font-size:${d.hpx || (st ? 104 : 92)}px;line-height:1.02;letter-spacing:-.035em;color:${c.papel};white-space:nowrap;width:${W - 2 * mx}px">${b.R(d.headline)}</div></div>
      <div data-livre style="position:absolute;left:${gx}px;top:${gy}px;width:${gw}px;height:${gh}px">${sem}${cel}</div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${gy + gh + (st ? 56 : 44)}px;${b.X};font-weight:600;font-size:${st ? 38 : 34}px;line-height:1.3;color:${c.papel}">${b.R(d.conta)}</div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;${st ? 'top:1470px' : 'bottom:72px'};display:flex;align-items:center;justify-content:space-between">${cta(b, d.cta)}${st ? '' : rotulo(b, '@concursocomlibero', c.acentoClaro)}</div>`;
  };

  // =====================================================================================
  // D11 · Tela com post-its (notebook de frente)
  L.postit = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const amarelo = '#FBE67A';
    const pi = (p, i) => `<div style="position:absolute;${p.pos};width:${p.w}px;min-height:${p.h || p.w}px;background:${p.cor || (i ? c.acentoClaro : amarelo)};padding:${Math.round(p.w * .1)}px ${Math.round(p.w * .09)}px;box-shadow:4px 7px 0 rgba(0,0,0,.28);transform:rotate(${p.giro}deg);z-index:${10 + i}">
      <div style="position:absolute;left:0;right:0;top:0;height:${Math.round(p.w * .12)}px;background:rgba(0,0,0,.05)"></div>
      <div style="${b.MAO};font-size:${p.px}px;line-height:1.02;color:${p.tinta || '#231d18'}">${b.R(p.txt, c.acento, c.acento)}</div></div>`;
    const sy = st ? 540 : 250, sx = -40, sw = W + 80;
    const tela = `<div style="position:absolute;left:${sx}px;top:${sy}px;width:${sw}px;height:${H - sy + 60}px;background:#141414;border-radius:30px 30px 0 0;padding:30px 30px 0">
        <div style="position:absolute;left:50%;top:12px;width:10px;height:10px;border-radius:50%;background:#333;transform:translateX(-50%)"></div>
        <div style="position:relative;width:100%;height:100%;background:#5c5f66;overflow:hidden">
          <div style="height:58px;background:#2b2d31;display:flex;align-items:center;justify-content:space-between;padding:0 ${40 + 40}px 0 ${40 + 40}px;font-family:'Inter',sans-serif;font-size:19px;color:#e6e6e6">
            <span style="display:flex;align-items:center;gap:12px"><span style="width:18px;height:22px;border:2px solid #e6e6e6;border-radius:2px;display:inline-block"></span>${b.E(d.arquivo)}</span><span style="opacity:.75">${b.E(d.pagina)}</span></div>
          <div style="position:absolute;left:50%;top:${58 + (d.folhaTop ?? 36)}px;transform:translateX(-50%);width:${d.folhaW || (st ? 820 : 760)}px;height:${Math.round((d.folhaW || (st ? 820 : 760)) * 1.414)}px;background:#fff url('${img(d.material)}') top center/100% auto no-repeat;box-shadow:0 4px 18px rgba(0,0,0,.35)"></div>
        </div></div>`;
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${st ? 280 : 76}px">
        <div data-fit style="${b.T};font-size:${d.hpx || (st ? 96 : 84)}px;line-height:1.04;letter-spacing:-.035em;color:${c.papel};white-space:nowrap;width:${W - 2 * mx}px">${b.R(d.faixa)}</div></div>
      <div data-livre>${tela}</div>
      ${(d.postits || []).map(pi).join('')}
      <div style="position:absolute;left:${mx}px;right:${mx}px;${st ? 'top:1476px' : 'bottom:64px'};display:flex;justify-content:${st ? 'center' : 'flex-end'};z-index:30">${cta(b, d.cta)}</div>`;
  };

  // =====================================================================================
  // D7 · Capa de revista "edição de ano novo"
  L.revista = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const SER = "font-family:'Fraunces',serif;font-weight:900";
    const py = d.pageY ?? (st ? 560 : 290), fy = d.faixaY ?? (st ? 1190 : 880);
    const sec = (d.secundarias || []).map(x => `<div style="border-top:3px solid ${c.acentoClaro};padding-top:14px;${b.X};font-weight:600;font-size:${st ? 34 : 30}px;line-height:1.22;color:${c.papel}">${b.R(x)}</div>`).join('');
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${st ? 252 : 26}px;display:flex;justify-content:space-between;${b.M};font-size:20px;color:${c.papel};opacity:.9"><span>${b.E(d.edicao)}</span><span>@concursocomlibero</span></div>
      <div data-fit style="position:absolute;left:${mx - 10}px;top:${st ? 300 : 70}px;width:${W - 2 * mx + 20}px;${SER};font-size:${st ? 300 : 250}px;line-height:.9;letter-spacing:-.04em;color:${c.acentoClaro};white-space:nowrap;text-align:center;font-variation-settings:'opsz' 144">${b.E(d.masthead)}</div>
      <div data-livre style="position:absolute;left:0;right:0;top:${py}px;height:${fy - py}px;background:#fff url('${img(d.material)}') ${d.matPos || 'center top'}/${d.matZoom || '100%'} auto no-repeat;box-shadow:0 -10px 0 ${c.fundo}33"></div>
      <div style="position:absolute;left:0;right:0;top:${fy}px;bottom:0;background:${c.fundo};border-top:10px solid ${c.acento}"></div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${fy + 44}px;display:grid;grid-template-columns:${st || !sec ? '1fr' : '1.55fr 1fr'};column-gap:44px;row-gap:34px;align-items:start">
        <div data-fit style="${b.T};font-size:${d.hpx || (st ? 100 : 80)}px;line-height:1.02;letter-spacing:-.03em;color:${c.papel};white-space:nowrap;width:${st || !sec ? W - 2 * mx : 560}px">${b.R(d.chamada)}</div>
        <div style="display:flex;flex-direction:column;gap:22px">${sec}</div>
      </div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;${st ? 'top:1470px' : 'bottom:56px'};display:flex;align-items:center;justify-content:space-between;gap:20px">${cta(b, d.cta)}<div style="${b.M};font-size:21px;color:${c.papel};opacity:.85;text-align:right;line-height:1.5">${b.E(d.canto).replace(' · ', '<br>')}</div></div>`;
  };

  // =====================================================================================
  // D9 · Linha de metrô até a prova. Rede desenhada à mão no JSON (coordenadas da peça):
  // d.linhas: [{cor, pts:[[x,y],...], tracejada}], d.estacoes: [{x,y,nome,sub,lado:'d'|'e'|'c'|'b'|'t', cor, grande, placa}]
  L.metro = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const corDe = k => ({ acento: c.acento, claro: c.acentoClaro, tinta: c.tinta, cinza: '#9A948C', papel: c.papel })[k] || k;
    const lin = (d.linhas || []).map(l => `<polyline points="${l.pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${corDe(l.cor)}" stroke-width="${l.w || 18}" stroke-linejoin="round" stroke-linecap="round" ${l.tracejada ? 'stroke-dasharray="4 30"' : ''}/>${l.contorno ? `<polyline points="${l.pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c.papel}" stroke-width="${(l.w || 18) - 9}" stroke-linejoin="round" stroke-linecap="round"/>` : ''}`).join('');
    const est = (d.estacoes || []).map(e => {
      const r = e.grande ? 30 : 17, cor = corDe(e.cor || 'acento');
      const pos = { d: `left:${e.x + r + 16}px;top:${e.y}px;transform:translateY(-50%)`, e: `right:${W - e.x + r + 16}px;top:${e.y}px;transform:translateY(-50%);text-align:right`, t: `left:${e.x}px;bottom:${H - e.y + r + 12}px;transform:translateX(-50%);text-align:center`, b: `left:${e.x}px;top:${e.y + r + 12}px;transform:translateX(-50%);text-align:center` }[e.lado || 'd'];
      return `<div style="position:absolute;left:${e.x - r}px;top:${e.y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${e.grande ? c.tinta : '#fff'};border:${e.grande ? 10 : 8}px solid ${cor};z-index:3"></div>
        <div style="position:absolute;${pos};z-index:4;white-space:nowrap;${e.w ? `white-space:normal;width:${e.w}px;` : ''}">
          <div style="${e.grande ? b.T : b.X};font-weight:${e.grande ? 800 : 700};font-size:${e.px || (e.grande ? 54 : 28)}px;line-height:1.08;color:${c.tinta}">${b.R(e.nome, c.acento)}</div>
          ${e.sub ? `<div style="${b.M};font-size:${e.spx || 19}px;color:${c.cinza};margin-top:6px;letter-spacing:.06em;line-height:1.35">${b.R(e.sub, c.acento)}</div>` : ''}</div>
        ${e.placa ? `<div style="position:absolute;${e.placa.pos};width:${e.placa.w}px;height:${Math.round(e.placa.w * 1.414)}px;z-index:2;background:#fff url('${img(e.placa.src)}') top center/cover;box-shadow:5px 6px 0 rgba(0,0,0,.25);transform:rotate(${e.placa.giro || 3}deg)"></div>` : ''}`;
    }).join('');
    const rot = (d.rotulos || []).map(t => `<div style="position:absolute;${t.pos};${b.M};font-size:${t.px || 19}px;letter-spacing:.08em;color:${corDe(t.cor || 'cinza')};white-space:nowrap;${t.w ? `white-space:normal;width:${t.w}px;line-height:1.4;` : ''}">${b.R(t.txt, c.acento)}</div>`).join('');
    const leg = d.legenda ? `<div style="position:absolute;${d.legenda.pos};width:${d.legenda.w || 380}px;border:3px solid ${c.tinta};background:#fff;padding:18px 22px;z-index:5">
        <div style="${b.M};font-size:18px;color:${c.cinza};margin-bottom:10px">Legenda da rede</div>
        ${d.legenda.itens.map(i => `<div style="display:flex;align-items:center;gap:14px;margin-top:8px;${b.X};font-weight:600;font-size:${d.legenda.px || 23}px;line-height:1.25;color:${c.tinta}">${i.cor ? `<span style="flex:none;width:34px;height:12px;background:${corDe(i.cor)};border-radius:6px"></span>` : ''}<span>${b.R(i.txt, c.acento)}</span></div>`).join('')}</div>` : '';
    return head + `<div style="position:absolute;inset:0;background:${c.papel}"></div>
      <div style="position:absolute;inset:0;background-image:radial-gradient(${c.tinta}14 1.6px,transparent 1.7px);background-size:36px 36px"></div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${st ? 270 : 64}px">
        ${d.kicker ? `<div style="${b.M};font-size:21px;color:${c.cinza};margin-bottom:16px">${b.E(d.kicker)}</div>` : ''}
        <div data-fit style="${b.T};font-size:${d.hpx || (st ? 100 : 88)}px;line-height:1.02;letter-spacing:-.035em;color:${c.tinta};white-space:nowrap;width:${d.hw || W - 2 * mx}px">${b.R(d.headline, c.acento)}</div></div>
      <svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">${lin}</svg>${est}${rot}${leg}
      <div style="position:absolute;${d.ctaPos || (st ? `left:${mx}px;top:1470px` : `right:${mx}px;bottom:64px`)};z-index:6">${cta(b, d.cta, { fundo: c.tinta, cor: c.papel })}</div>`;
  };

  // =====================================================================================
  // D2 · Bloco diário de arrancar
  L.arrancar = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx, hoje } = b;
    const dia = d.dia ? String(d.dia) : String(hoje.getUTCDate());
    const mes = d.mes || MESES[hoje.getUTCMonth()].toUpperCase(), sem = d.semana || SEMANA[hoje.getUTCDay()];
    const bw = st ? 860 : 700, bx = (W - bw) / 2, by = st ? 440 : 250, bh = st ? 990 : 840;
    const picote = `<div style="position:absolute;left:0;right:0;top:-14px;height:16px;background:radial-gradient(circle at 10px 0,transparent 7px,#fff 7.5px) 0 0/20px 16px repeat-x"></div>`;
    const rebarba = [0, 1].map(i => `<div style="position:absolute;left:${6 + i * 10}px;right:${6 + i * 10}px;top:${-30 - i * 14}px;height:22px;background:${['#e9e3d8', '#ddd6ca'][i]};clip-path:polygon(0 100%,3% 30%,7% 90%,12% 20%,18% 80%,25% 35%,31% 95%,38% 15%,45% 85%,52% 30%,58% 90%,66% 25%,72% 80%,79% 30%,86% 95%,92% 20%,100% 100%)"></div>`).join('');
    const grampo = d.recorte ? `<div style="position:absolute;left:${bx - (st ? 50 : 40)}px;top:${by + (st ? 330 : 290)}px;width:${d.recW || (st ? 340 : 280)}px;transform:rotate(-6deg);z-index:4">
        <div style="background:#fff;padding:10px;box-shadow:5px 7px 0 rgba(0,0,0,.28)"><img src="${img(d.recorte)}" style="width:100%;display:block"></div>
        <div style="position:absolute;left:40px;top:-8px;width:70px;height:16px;border:4px solid #8d939a;border-bottom:none;border-radius:3px 3px 0 0"></div></div>` : '';
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${st ? 272 : 72}px;${b.X};font-weight:700;font-size:${st ? 44 : 38}px;line-height:1.2;color:${c.papel};text-align:center">${b.R(d.acima)}</div>
      <div data-livre style="position:absolute;left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;background:#fff;box-shadow:10px 12px 0 rgba(0,0,0,.35)">
        ${rebarba}${picote}
        ${[0.32, 0.68].map(k => `<div style="position:absolute;top:22px;left:${bw * k - 14}px;width:28px;height:28px;border-radius:50%;background:${c.fundo}"></div>`).join('')}
        <div style="position:absolute;left:0;right:0;top:64px;height:${st ? 92 : 80}px;background:${c.acento};display:flex;align-items:center;justify-content:center;${b.M};font-size:${st ? 40 : 34}px;letter-spacing:.3em;color:#fff">${b.E(mes)}</div>
        <div style="position:absolute;left:0;right:0;top:${st ? 150 : 140}px;text-align:center;font-family:'Anton',sans-serif;font-size:${st ? 470 : 400}px;line-height:1.08;color:${c.tinta};letter-spacing:-.02em">${b.E(dia)}</div>
        <div style="position:absolute;left:0;right:0;top:${st ? 660 : 570}px;text-align:center;${b.X};font-weight:800;font-size:${st ? 40 : 34}px;letter-spacing:.2em;text-transform:uppercase;color:${c.acento}">${b.E(sem)}</div>
        <div style="position:absolute;left:${st ? 56 : 48}px;right:${st ? 56 : 48}px;top:${st ? 740 : 636}px;bottom:${st ? 40 : 34}px;border-top:3px solid ${c.tinta};padding-top:20px">
          <div style="${b.M};font-size:21px;color:${c.cinza}">${b.E(d.rotulo)}</div>
          <div style="${b.X};font-weight:700;font-size:${d.tpx || (st ? 44 : 38)}px;line-height:1.18;color:${c.tinta};margin-top:10px;${st ? '' : 'max-width:420px'}">${b.R(d.tarefa, c.acento, c.tinta)}</div>
          ${d.fonte ? `<div style="${b.X};font-weight:500;font-size:24px;color:${c.cinza};margin-top:10px">${b.E(d.fonte)}</div>` : ''}
        </div>
      </div>
      ${grampo}
      <div style="position:absolute;left:${mx}px;right:${mx}px;${st ? 'top:1476px' : 'bottom:64px'};display:flex;justify-content:center">${cta(b, d.cta)}</div>`;
  };

  // =====================================================================================
  // D8 · Retrospectiva "wrapped" 2026 → 2027
  L.wrapped = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const fN = d.fNum || "'Archivo Black',sans-serif";
    const formas = d.formas || 'a';
    const geo = formas === 'a'
      ? `<div style="position:absolute;width:${st ? 900 : 760}px;height:${st ? 900 : 760}px;border-radius:50%;background:${c.acento};right:${st ? -420 : -330}px;top:${st ? 120 : -260}px"></div>
         <div style="position:absolute;width:${st ? 620 : 560}px;height:${st ? 310 : 280}px;border-radius:0 0 ${st ? 310 : 280}px ${st ? 310 : 280}px;background:${c.acentoClaro};left:${st ? -160 : -140}px;bottom:${st ? -60 : -120}px;transform:rotate(18deg)"></div>`
      : `<div style="position:absolute;left:-60px;right:-60px;height:${st ? 170 : 150}px;background:${c.acento};top:${st ? 1240 : 990}px;transform:rotate(-8deg)"></div>
         <div style="position:absolute;width:${st ? 640 : 560}px;height:${st ? 640 : 560}px;border-radius:50%;border:${st ? 90 : 80}px solid ${c.acentoClaro};right:${st ? -330 : -300}px;top:${st ? 80 : -200}px"></div>`;
    const mat = d.material ? `<div style="position:absolute;${d.matPos || (st ? 'left:560px;top:1040px' : 'right:72px;bottom:190px')};width:${d.matW || 300}px;height:${Math.round((d.matW || 300) * (d.matProp || 1.414))}px;background:#fff url('${img(d.material)}') top center/cover;box-shadow:8px 10px 0 rgba(0,0,0,.35);transform:rotate(${d.matGiro ?? 4}deg);z-index:3"></div>` : '';
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div data-livre style="position:absolute;inset:0;overflow:hidden">${geo}</div>
      ${mat}
      <div style="position:absolute;left:${mx}px;top:${st ? 272 : 72}px;${b.M};font-size:24px;color:${c.papel};background:${c.fundo};padding:10px 16px;border:2px solid ${c.papel}88;z-index:4">${b.E(d.rotulo)}</div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${d.numY || (st ? 380 : 170)}px;z-index:4">
        <div style="font-family:${fN};font-size:${d.npx || (st ? 420 : 380)}px;line-height:.9;letter-spacing:-.04em;color:${c.papel}">${b.E(d.numero)}</div>
        <div style="${b.T};font-size:${d.fpx || (st ? 58 : 52)}px;line-height:1.08;letter-spacing:-.02em;color:${c.papel};margin-top:${st ? 30 : 24}px;max-width:${d.fw || (st ? 900 : 760)}px">${b.R(d.frase)}</div>
        ${d.linha ? `<div style="${b.X};font-weight:500;font-size:${st ? 34 : 30}px;line-height:1.35;color:${c.papel};opacity:.9;margin-top:26px;max-width:${d.lw || (st ? 620 : 640)}px">${b.R(d.linha)}</div>` : ''}
      </div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;${st ? 'top:1476px' : 'bottom:72px'};display:flex;z-index:5">${cta(b, d.cta, st ? {} : { fundo: c.papel, cor: c.tinta })}</div>`;
  };

  // =====================================================================================
  // D12 · Capa do caderno de prova (instruções)
  L['caderno-prova'] = (d, ctx) => {
    const b = base(ctx), { c, st, W, H, mx } = b;
    const PL = "font-family:'IBM Plex Sans',sans-serif", PM = "font-family:'IBM Plex Mono',monospace";
    const cw = st ? 940 : 936, cx = (W - cw) / 2, cy = st ? d.cy || 470 : d.cy || 300;
    const itens = (d.instrucoes || []).map((t, i, a) => {
      const ult = i === a.length - 1 && d.destacarUltima !== false;
      return `<div style="display:flex;gap:16px;align-items:baseline;padding:${st ? 11 : 9}px 14px;${ult ? `background:${c.realce};outline:3px solid ${c.acento};margin-top:6px;` : ''}">
        <span style="${PM};font-weight:700;font-size:${st ? 26 : 23}px;color:${ult ? c.acento : c.tinta};flex:none;width:34px">${i + 1}.</span>
        <span style="${PL};font-weight:${ult ? 700 : 500};font-size:${d.ipx || (st ? 30 : 26)}px;line-height:1.3;color:${c.tinta}">${b.R(t, c.acento, c.tinta)}</span></div>`;
    }).join('');
    // página real inteira, pequena e sem nada por cima: feed no canto inferior esquerdo, story à direita do CTA
    const mH = d.matH || (st ? 175 : 228), mW = Math.round(mH * (d.matProp || 0.707));
    const mat = d.material ? `<div style="position:absolute;${st ? `right:${mx}px;top:${d.matY || 1430}px` : `left:${mx}px;bottom:${d.matB || 46}px`};width:${mW}px;height:${mH}px;background:#fff url('${img(d.material)}') center/100% 100% no-repeat;border:4px solid #fff;box-shadow:6px 8px 0 rgba(0,0,0,.35);transform:rotate(${st ? 3 : -3}deg);z-index:3"></div>` : '';
    return head + `<div style="position:absolute;inset:0;background:${c.fundo}"></div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;top:${st ? 270 : 64}px">
        <div data-fit style="${b.T};font-size:${d.hpx || (st ? 100 : 88)}px;line-height:1.02;letter-spacing:-.035em;color:${c.papel};white-space:nowrap;width:${W - 2 * mx}px">${b.R(d.headline)}</div></div>
      ${mat}
      <div style="position:absolute;left:${cx}px;top:${cy}px;width:${cw}px;background:#FDFCF9;padding:${st ? '34px 40px 36px' : '28px 34px 30px'};box-shadow:8px 10px 0 rgba(0,0,0,.32);z-index:2">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${c.tinta};padding-bottom:12px">
          <div style="${PM};font-weight:700;font-size:${st ? 21 : 19}px;letter-spacing:.08em;text-transform:uppercase;color:${c.tinta}">${b.E(d.cabecalho)}</div>
          <div style="${PM};font-weight:600;font-size:${st ? 19 : 17}px;color:${c.cinza}">2027</div></div>
        <div style="display:flex;align-items:flex-end;gap:14px;margin-top:${st ? 24 : 18}px">
          <span style="${PL};font-weight:600;font-size:${st ? 24 : 21}px;color:${c.cinza};white-space:nowrap">Nome do candidato:</span>
          <span style="flex:1;border-bottom:2px solid ${c.tinta};${b.KAL};font-weight:700;font-size:${st ? 50 : 44}px;line-height:1;color:${c.acento};padding-left:18px">${b.E(d.candidato || 'você')}</span></div>
        <div style="margin-top:${st ? 26 : 20}px;border:5px double ${c.tinta};padding:${st ? '18px 16px' : '14px 12px'}">
          <div style="${PM};font-weight:700;font-size:${st ? 21 : 18}px;letter-spacing:.14em;text-transform:uppercase;color:${c.tinta};padding:0 14px 8px">Instruções</div>${itens}</div>
      </div>
      <div style="position:absolute;left:${mx}px;right:${mx}px;${st ? 'top:1476px' : 'bottom:56px'};display:flex;align-items:center;justify-content:space-between;z-index:4">${st ? '' : d.material ? '<span></span>' : rotulo(b, '@concursocomlibero', c.acentoClaro)}${cta(b, d.cta)}</div>`;
  };

  return L;
};
