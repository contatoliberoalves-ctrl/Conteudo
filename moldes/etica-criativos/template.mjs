// Molde "Ética Criativos" (@eticagabaritadanaoba): criativos de anúncio/divulgação em tela única, para feed
// (1080×1350) e stories (1080×1920), na identidade do Carrossel Ética (vinho, rosa, branco). Layouts inspirados
// em formatos que convertem: manchete com o app no celular, etiquetas de story "nativo", nota do iPhone, tweet,
// oferta com "Saiba mais" e plano do dia com as missões do app. No lugar de foto de pessoa, o celular com a tela
// do app Ética Gabaritada (desenhada aqui); com "foto" (em fotos/, fora do git) a foto entra no fundo.
import { COR } from '../carrossel-etica/template.mjs';

const W = 1080;
const ALTURA = { feed: 1350, story: 1920, quadrado: 1080 };
const TITULO = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase";
const TEXTO = "font-family:'Schibsted Grotesk','Noto Color Emoji',sans-serif";
const IOS = "font-family:'Inter','Noto Color Emoji',sans-serif";
const PERFIL = '@eticagabaritadanaoba';
// Ícone do app Desafio Ética Gabaritada (o "E" com o ponto rosa).
const MARK = '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="4" height="16" rx="1.5" fill="#fff"/><rect x="5" y="4" width="13" height="3.6" rx="1.8" fill="#fff"/><rect x="5" y="16.4" width="13" height="3.6" rx="1.8" fill="#fff"/><rect x="5" y="10.2" width="7.4" height="3.6" rx="1.8" fill="#fff"/><circle cx="16.4" cy="12" r="2.7" fill="#f4a3c4"/></svg>';
const RUIDO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const ESCURO = `radial-gradient(90% 55% at 50% 28%,${COR.vinhoMedio} 0%,${COR.vinhoEscuro} 55%,#1A0610 100%)`;
const DEGRADE = `radial-gradient(135% 95% at 100% 0%,${COR.rosa} 0%,#C94A82 26%,${COR.vinhoMedio} 56%,${COR.vinhoEscuro} 100%)`;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
// **negrito** e {{destaque}} (cor de destaque do layout).
const rico = (s, cor) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:800">$1</b>').replace(/\{\{(.+?)\}\}/g, `<span style="color:${cor}">$1</span>`);
const textura = (op = .4, modo = 'overlay') => `<div style="position:absolute;inset:0;pointer-events:none;background-image:${RUIDO};opacity:${op};mix-blend-mode:${modo};z-index:30"></div>`;
const foto = (c, n) => (c._fotos || {})[n] || '';

// Tela do app Ética Gabaritada (390×844, como um iPhone), reproduzindo o card do desafio e as missões.
function telaApp(a = {}) {
  if (a._img) return `<img src="${a._img}" style="display:block;width:390px;height:884px;object-fit:cover;object-position:top">`;
  const v = a.progresso ?? 60, r = 34, circ = 2 * Math.PI * r;
  const missoes = lista(a.missoes || [['📖', 'Leitura direcionada', 'Os artigos que mais caem'], ['📝', 'Banco de questões', 'Resolva 20 questões'], ['⚡', 'Revisão', 'Revise 10 dicas']]);
  return `<div style="width:390px;height:844px;background:#FBF7F9;${TEXTO};overflow:hidden;position:relative">
    <div style="height:150px;background:linear-gradient(160deg,${COR.vinho},${COR.vinhoEscuro});padding:62px 22px 0;color:#fff">
      <div style="font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${COR.rosaSuave}">Desafio · OAB</div>
      <div style="font-size:24px;font-weight:800;margin-top:4px">Ética Gabaritada</div>
    </div>
    <div style="margin:-22px 14px 0;background:linear-gradient(160deg,${COR.rosaClaro},#fff 70%);border-radius:22px;padding:20px;box-shadow:0 10px 26px rgba(90,20,48,.14);position:relative">
      <div style="display:flex;justify-content:space-between;gap:10px">
        <div style="flex:1">
          <div style="font-size:12px;font-weight:800;letter-spacing:.14em;color:${COR.magenta}">✦ ${esc(a.dia || 'DIA 5 DE 14')}</div>
          <div style="font-size:21px;font-weight:800;line-height:1.15;color:${COR.tinta};margin-top:8px">${esc(a.tema || 'Sanções, processo disciplinar e OAB')}</div>
          <div style="font-size:13px;color:${COR.cinza};margin-top:6px">Estatuto + Código de Ética</div>
        </div>
        <div style="position:relative;width:84px;height:84px;flex:none"><svg width="84" height="84" style="transform:rotate(-90deg)"><circle cx="42" cy="42" r="${r}" fill="none" stroke="${COR.rosaClaro}" stroke-width="9"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${COR.magenta}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${circ * v / 100} ${circ}"/></svg>
          <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800;color:${COR.vinho}">${v}%</div></div>
      </div>
      <div style="display:inline-block;margin-top:14px;background:${COR.rosaClaro};color:${COR.vinho};border-radius:999px;padding:6px 14px;font-size:12px;font-weight:700">Rota 14 dias · 20 questões/dia</div>
    </div>
    <div style="padding:20px 14px 0;font-size:13px;font-weight:800;letter-spacing:.12em;color:${COR.vinho}">MISSÕES DE HOJE</div>
    ${missoes.map(([ic, rot, tit], i) => `<div style="margin:12px 14px 0;display:flex;gap:14px;align-items:center;background:#fff;border:1px solid #F3D9E4;border-left:6px solid ${COR.magenta};border-radius:16px;padding:14px">
      <span style="width:46px;height:46px;border-radius:13px;background:${COR.rosaClaro};display:flex;align-items:center;justify-content:center;font-size:24px">${ic}</span>
      <div style="flex:1"><div style="font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${COR.magenta}">${esc(rot)}</div><div style="font-size:17px;font-weight:800;color:${COR.tinta}">${esc(tit)}</div></div>
      <span style="width:24px;height:24px;border-radius:50%;border:2px solid ${i < (a.feitas ?? 1) ? COR.magenta : '#E6C9D6'};background:${i < (a.feitas ?? 1) ? COR.magenta : 'transparent'};color:#fff;font-size:14px;display:flex;align-items:center;justify-content:center">${i < (a.feitas ?? 1) ? '✓' : ''}</span></div>`).join('')}
  </div>`;
}
// Celular (moldura preta com ilha) com a tela do app, na largura w.
function celular(w, a, extra = '') {
  const k = w / 430;
  return `<div style="width:${w}px;height:${Math.round(924 * k)}px;${extra}"><div style="width:430px;height:924px;transform:scale(${k});transform-origin:0 0;background:#111;border-radius:68px;padding:20px;box-shadow:0 40px 90px rgba(10,2,6,.55),inset 0 0 0 3px #333">
    <div style="position:relative;border-radius:50px;overflow:hidden;width:390px;height:884px;background:#FBF7F9">${telaApp(a)}
      <div style="position:absolute;top:14px;left:50%;margin-left:-62px;width:124px;height:36px;border-radius:20px;background:#000"></div></div></div></div>`;
}
const arroba = (cor, baixo) => `<div style="position:absolute;left:0;right:0;bottom:${baixo}px;text-align:center;${TEXTO};font-size:26px;font-weight:700;letter-spacing:.08em;color:${cor};z-index:20">${PERFIL}</div>`;


// ---- Ano novo (layout "ano", quadrado): estilos diferentes dos clássicos, todos com a marca do app ----
function rng(seed) { let x = 0; for (const ch of String(seed)) x = (x * 31 + ch.charCodeAt(0)) >>> 0; x = x || 7; return () => ((x = (x * 16807) % 2147483647) / 2147483647); }
function confete(seed, n, cores, area = [0, 0, 1080, 1080]) {
  const r = rng(seed); let h = '';
  for (let i = 0; i < n; i++) { const w = 8 + r() * 14, t = r() < .5; h += `<div style="position:absolute;left:${area[0] + r() * area[2]}px;top:${area[1] + r() * area[3]}px;width:${w}px;height:${t ? w : w * .42}px;border-radius:${t && r() < .5 ? '50%' : '2px'};background:${cores[i % cores.length]};transform:rotate(${r() * 180}deg);opacity:${.55 + r() * .45};z-index:1"></div>`; }
  return h;
}
function fogos(cx, cy, raio, cor, n = 22, seed = 'f') {
  const r = rng(seed + cx); let h = `<svg style="position:absolute;left:${cx - raio}px;top:${cy - raio}px;z-index:1" width="${raio * 2}" height="${raio * 2}">`;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = .75 + r() * .25, x1 = raio + Math.cos(a) * raio * .28, y1 = raio + Math.sin(a) * raio * .28, x2 = raio + Math.cos(a) * raio * k, y2 = raio + Math.sin(a) * raio * k;
    h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${cor}" stroke-width="3" stroke-linecap="round" opacity=".85"/><circle cx="${x2}" cy="${y2}" r="4" fill="${cor}"/>`; }
  return h + `<circle cx="${raio}" cy="${raio}" r="6" fill="${cor}"/></svg>`;
}
const seloAno = (txt, claro) => `<div style="position:absolute;right:80px;top:86px;z-index:8;transform:rotate(6deg);border:4px solid ${claro ? COR.magenta : '#F2C76E'};color:${claro ? COR.magenta : '#F2C76E'};border-radius:14px;padding:8px 18px;font-family:'Big Shoulders Display';font-weight:900;font-size:40px;letter-spacing:.04em;text-transform:uppercase">${esc(txt)}</div>`;
function marcaApp(tema = 'escuro', pos = 'left:80px;top:80px') {
  const claro = tema === 'claro', cT = claro ? COR.vinho : '#fff', cD = claro ? COR.magenta : COR.rosaSuave;
  return `<div style="position:absolute;${pos};display:flex;align-items:center;gap:18px;z-index:12">
    <div style="width:76px;height:76px;border-radius:24px;background:linear-gradient(140deg,${COR.vinhoMedio},${COR.vinhoEscuro});display:grid;place-items:center;box-shadow:0 10px 24px rgba(20,4,12,.35)${claro ? '' : ';border:2px solid rgba(255,255,255,.25)'}">${MARK.replace('<svg', '<svg width="50" height="50"')}</div>
    <div style="${TEXTO};line-height:1.05"><div style="font-size:34px;font-weight:800;color:${cT};letter-spacing:-.01em">Ética Gabaritada</div><div style="font-size:21px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${cD};margin-top:4px">Desafio · OAB 48</div></div></div>`;
}
const botaoApp = (txt, tema = 'escuro', pos = 'left:80px;bottom:80px') => `<div style="position:absolute;${pos};z-index:12"><span style="display:inline-block;background:${tema === 'claro' ? COR.vinho : '#fff'};color:${tema === 'claro' ? '#fff' : COR.vinho};${TEXTO};font-size:36px;font-weight:800;border-radius:48px 48px 48px 0;padding:22px 40px;box-shadow:0 18px 36px rgba(20,4,12,.3);white-space:nowrap">${rico(txt, tema === 'claro' ? COR.rosaSuave : COR.magenta)}</span></div>`;
const tit = (p, cor, dest, ts) => `<div style="${TITULO};font-size:${p.ts || ts}px;line-height:.88;color:${cor}">${lista(p.linhas).map(l => rico(l, dest)).join('<br>')}</div>`;
const SKY = `radial-gradient(80% 60% at 50% 0%,#4A1030 0%,#1E0713 55%,#0D0308 100%)`;

const ANO = {
  // Folha de calendário de janeiro de 2027 com o dia 3 circulado à mão e a semana da rota marcada.
  calendario(p) {
    const ini = 5, dias = []; for (let i = 0; i < ini; i++) dias.push(''); for (let d = 1; d <= 31; d++) dias.push(d);
    const cel = dias.map(d => { const rota = d >= 3 && d <= 9, tres = d === 3, nove = d === 9;
      return `<div style="position:relative;height:64px;display:flex;align-items:center;justify-content:center;${TEXTO};font-size:28px;font-weight:${rota ? 800 : 600};color:${rota ? COR.vinho : d ? '#9b8790' : 'transparent'};${rota ? `background:${COR.rosaClaro};` : ''}${d === 3 ? 'border-radius:32px 0 0 32px;' : nove ? 'border-radius:0 32px 32px 0;' : ''}">${d}${tres ? `<svg style="position:absolute;left:-6px;top:-8px" width="82" height="80"><path d="M41 6 C66 5 78 22 76 41 C74 62 56 75 37 74 C17 73 5 58 6 39 C7 20 22 9 46 8" fill="none" stroke="${COR.magenta}" stroke-width="5" stroke-linecap="round"/></svg>` : ''}${nove ? `<span style="position:absolute;top:-6px;right:2px;font-size:22px">🏁</span>` : ''}</div>`; }).join('');
    return `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#fff,${COR.rosaClaro})"></div>${confete('cal', 28, [COR.magenta, COR.rosa, '#E8B04B'], [560, 160, 480, 200])}${marcaApp('claro')}
      <div data-area style="position:absolute;left:80px;right:80px;top:200px;z-index:6">${p.kicker ? `<div style="${TEXTO};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${COR.magenta};margin-bottom:14px">${esc(p.kicker)}</div>` : ''}${tit(p, COR.vinho, COR.magenta, 104)}</div>
      <div style="position:absolute;left:80px;width:360px;bottom:200px;${TEXTO};font-size:34px;font-weight:600;line-height:1.28;color:${COR.tinta};z-index:6">${rico(p.sub || '', COR.magenta)}</div>
      <div style="position:absolute;right:80px;bottom:80px;width:520px;background:#fff;border-radius:28px;box-shadow:0 30px 60px rgba(90,20,48,.22);overflow:hidden;transform:rotate(-2.5deg);z-index:5">
        <div style="background:linear-gradient(140deg,${COR.vinhoMedio},${COR.vinhoEscuro});padding:20px 28px;display:flex;justify-content:space-between;align-items:baseline"><span style="${TITULO};font-size:54px;color:#fff">Janeiro</span><span style="${TITULO};font-size:54px;color:${COR.rosaSuave}">2027</span></div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);padding:14px 20px 0;${TEXTO};font-size:20px;font-weight:800;color:${COR.magenta};text-align:center">${'DSTQQSS'.split('').map(x => `<div>${x}</div>`).join('')}</div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);row-gap:4px;padding:6px 20px 22px">${cel}</div></div>
      ${botaoApp(p.botao || 'Garanta sua vaga', 'claro')}${textura(.22)}`;
  },
  // Folha de caderno com a lista de metas de 2027 escrita à mão e as de Ética riscadas de marca-texto.
  metas(p) {
    const its = lista(p.itens).map(([ok, t]) => `<div style="display:flex;align-items:center;gap:22px;height:78px;font-family:'Caveat';font-weight:700;font-size:60px;color:${ok ? COR.vinho : '#5b6b8c'}"><span style="flex:none;width:46px;height:46px;border:4px solid ${ok ? COR.magenta : '#7d8aa6'};border-radius:8px;display:grid;place-items:center;font-size:44px;color:${COR.magenta};line-height:1">${ok ? '✓' : ''}</span><span style="${ok ? `background:linear-gradient(180deg,transparent 52%,${COR.rosaSuave} 52%,${COR.rosaSuave} 90%,transparent 90%);padding:0 6px` : ''}">${esc(t)}</span></div>`).join('');
    return `<div style="position:absolute;inset:0;background:#FFFDF7;background-image:repeating-linear-gradient(180deg,transparent 0 77px,#D6E2F2 77px 79px);background-position:0 30px"></div><div style="position:absolute;left:150px;top:0;bottom:0;width:3px;background:#F1A7B5;z-index:1"></div>
      ${marcaApp('claro', 'right:80px;top:80px')}
      <div data-area style="position:absolute;left:190px;right:80px;top:188px;z-index:6"><div style="font-family:'Caveat';font-weight:700;font-size:112px;line-height:1;color:${COR.magenta};transform:rotate(-3deg);transform-origin:left">${esc(p.titulo2 || 'Metas 2027')}</div><div style="margin-top:20px">${its}</div></div>
      <img src="${foto(p, p.boneco)}" style="position:absolute;right:40px;bottom:0;height:470px;z-index:4;filter:drop-shadow(0 20px 30px rgba(90,20,48,.25))">
      <div style="position:absolute;left:190px;width:480px;bottom:200px;${TEXTO};font-size:32px;font-weight:600;line-height:1.28;color:${COR.tinta};z-index:6">${rico(p.sub || '', COR.magenta)}</div>
      ${botaoApp(p.botao || 'Entre no desafio', 'claro', 'left:190px;bottom:80px')}${textura(.2)}`;
  },
  // Tela de bloqueio à meia-noite da virada, com fogos e notificações do app.
  notificacao(p) {
    const nots = lista(p.notificacoes).map(([t, m], i) => `<div style="background:rgba(255,255,255,.2);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.22);border-radius:34px;padding:24px 28px;display:flex;gap:22px;align-items:flex-start;${i ? 'transform:scale(.97);opacity:.92' : ''}">
      <div style="flex:none;width:68px;height:68px;border-radius:18px;background:linear-gradient(140deg,${COR.vinhoMedio},${COR.vinhoEscuro});display:grid;place-items:center">${MARK.replace('<svg', '<svg width="44" height="44"')}</div>
      <div style="flex:1;${IOS};color:#fff"><div style="display:flex;justify-content:space-between;font-size:24px;font-weight:700;opacity:.85"><span>ÉTICA GABARITADA</span><span style="font-weight:400">${i ? '00:01' : 'agora'}</span></div><div style="font-size:32px;font-weight:800;margin-top:6px;line-height:1.2">${esc(t)}</div><div style="font-size:30px;font-weight:400;line-height:1.25;margin-top:4px">${rico(m, COR.rosaSuave)}</div></div></div>`).join('');
    return `<div style="position:absolute;inset:0;background:${SKY}"></div>${fogos(170, 250, 150, COR.rosa, 24, 'a')}${fogos(900, 190, 120, '#F2C76E', 20, 'b')}${fogos(760, 420, 80, COR.rosaSuave, 16, 'c')}
      <div style="position:absolute;left:0;right:0;top:100px;text-align:center;${IOS};color:#fff;z-index:5"><div style="font-size:34px;font-weight:700;opacity:.9">sexta-feira, 1 de janeiro</div><div style="font-size:230px;font-weight:700;line-height:.95;letter-spacing:-.02em">00:00</div></div>
      <div data-area style="position:absolute;left:80px;right:80px;top:420px;display:flex;flex-direction:column;gap:18px;z-index:6">${nots}</div>
      ${botaoApp(p.botao || 'Garanta sua vaga', 'escuro')}${textura(.3)}`;
  },
  // Contagem regressiva: a data de início gigante em degradê, com fogos.
  contagem(p) {
    return `<div style="position:absolute;inset:0;background:${SKY}"></div>${fogos(880, 300, 170, COR.rosa, 26, 'd')}${fogos(960, 700, 110, '#F2C76E', 20, 'e')}${confete('cont', 40, [COR.rosa, '#F2C76E', '#fff'])}${marcaApp()}
      <div data-area style="position:absolute;left:80px;right:80px;top:230px;z-index:6">
        <div style="${TEXTO};font-size:34px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#F2C76E">${esc(p.kicker)}</div>
        <div style="${TITULO};font-size:${p.tn || 330}px;line-height:.85;margin-top:16px;background:linear-gradient(180deg,#fff 20%,${COR.rosa});-webkit-background-clip:text;background-clip:text;color:transparent">${esc(p.numero)}</div>
        ${tit(p, '#fff', COR.rosaSuave, 92)}
        <div style="${TEXTO};font-size:34px;font-weight:600;line-height:1.28;color:#FDEEF4;margin-top:20px;max-width:700px">${rico(p.sub || '', COR.rosaSuave)}</div></div>
      ${botaoApp(p.botao || 'Garanta sua vaga')}${textura(.3)}`;
  },
  // Conversa de WhatsApp (o cabeçalho traz a marca do app).
  chat(p) {
    const msg = lista(p.mensagens).map(([eu, t, h]) => `<div style="align-self:${eu ? 'flex-end' : 'flex-start'};max-width:720px;background:${eu ? '#D9FDD3' : '#fff'};border-radius:${eu ? '26px 6px 26px 26px' : '6px 26px 26px 26px'};padding:18px 26px 14px;box-shadow:0 2px 3px rgba(0,0,0,.08);${IOS};font-size:38px;line-height:1.28;color:#111">${rico(t, COR.magenta)}<div style="text-align:right;font-size:22px;color:#8a8a8a;margin-top:2px">${h}${eu ? ' <span style="color:#53bdeb">✓✓</span>' : ''}</div></div>`).join('');
    return `<div style="position:absolute;inset:0;background:#EFE6DC"></div>${confete('chat', 30, ['#E2D3C2', '#E8C7D4'])}
      <div style="position:absolute;left:0;right:0;top:0;height:190px;background:linear-gradient(140deg,${COR.vinhoMedio},${COR.vinhoEscuro});z-index:5"></div>${marcaApp('escuro', 'left:80px;top:60px')}
      <div style="position:absolute;right:80px;top:82px;${IOS};font-size:26px;color:${COR.rosaSuave};z-index:12">online</div>
      <div data-area style="position:absolute;left:80px;right:80px;top:230px;bottom:200px;display:flex;flex-direction:column;justify-content:center;gap:20px;z-index:6">${msg}</div>
      ${botaoApp(p.botao || 'Entre pelo link', 'claro')}${textura(.15)}`;
  },
  // Papel com carimbo vermelho de REPROVADO riscado e o carimbo rosa de 2027.
  carimbo(p) {
    return `<div style="position:absolute;inset:0;background:#F7F1EA"></div>${marcaApp('claro')}
      <div data-area style="position:absolute;left:80px;right:80px;top:210px;z-index:6">${tit(p, COR.vinho, COR.magenta, 104)}<div style="${TEXTO};font-size:34px;font-weight:600;line-height:1.28;color:${COR.tinta};margin-top:22px;max-width:500px">${rico(p.sub || '', COR.magenta)}</div></div>
      <div style="position:absolute;right:60px;bottom:270px;transform:rotate(-10deg);z-index:4;opacity:.8"><div style="position:relative;border:8px solid #C9302C;border-radius:16px;padding:10px 30px;font-family:'Courier Prime';font-weight:700;font-size:72px;color:#C9302C;letter-spacing:.06em">REPROVADO<div style="font-size:30px;text-align:center;letter-spacing:.3em">OAB · 2026</div><div style="position:absolute;left:-20px;right:-20px;top:50%;height:10px;background:${COR.vinho};transform:rotate(8deg)"></div></div></div>
      <div style="position:absolute;right:90px;bottom:100px;transform:rotate(5deg);z-index:5"><div style="border:8px solid ${COR.magenta};border-radius:16px;padding:12px 32px;${TITULO};font-size:76px;line-height:.9;color:${COR.magenta};text-align:center">2027<div style="font-size:40px;letter-spacing:.06em">${esc(p.selo || 'Ano de gabaritar')}</div></div></div>
      ${botaoApp(p.botao || 'Entre pelo link', 'claro')}${textura(.35, 'multiply')}`;
  },
  // Ingresso destacável para 2027.
  ingresso(p) {
    const campos = lista(p.campos).map(([k, v]) => `<div><div style="${TEXTO};font-size:18px;font-weight:800;letter-spacing:.16em;color:${COR.magenta}">${esc(k)}</div><div style="${TITULO};font-size:46px;line-height:1;color:${COR.vinho};margin-top:4px">${esc(v)}</div></div>`).join('');
    const barras = Array.from({ length: 34 }, (_, i) => `<div style="width:${[3, 6, 2, 4][i % 4]}px;height:100%;background:${COR.vinho}"></div>`).join('');
    return `<div style="position:absolute;inset:0;background:${DEGRADE}"></div>${confete('ing', 40, ['#F2C76E', '#fff', COR.rosaSuave])}${marcaApp()}
      <div data-area style="position:absolute;left:80px;right:80px;top:200px;z-index:6">${tit(p, '#fff', COR.rosaSuave, 112)}</div>
      <div style="position:absolute;left:80px;right:80px;top:470px;height:340px;transform:rotate(-3deg);display:flex;filter:drop-shadow(0 30px 40px rgba(20,4,12,.45));z-index:5">
        <div style="flex:1;background:#FFF7EE;border-radius:28px 0 0 28px;padding:34px 40px;display:flex;flex-direction:column;justify-content:space-between">
          <div><div style="${TEXTO};font-size:22px;font-weight:800;letter-spacing:.2em;color:${COR.magenta}">INGRESSO · OAB 48 · 1ª FASE</div><div style="${TITULO};font-size:66px;line-height:.9;color:${COR.vinho};margin-top:8px">Desafio Ética Gabaritada</div></div>
          <div style="display:flex;gap:40px">${campos}</div></div>
        <div style="width:0;border-left:6px dotted ${COR.rosa};background:#FFF7EE"></div>
        <div style="width:190px;background:#FFF7EE;border-radius:0 28px 28px 0;padding:30px 24px;display:flex;flex-direction:column;align-items:center;justify-content:space-between"><div style="${TITULO};font-size:46px;line-height:.95;color:${COR.magenta};text-align:center">${esc(p.canhoto || 'Entrada 2027')}</div><div style="display:flex;gap:4px;height:90px">${barras}</div></div></div>
      ${botaoApp(p.botao || 'Garanta sua vaga')}${textura(.3)}`;
  },
  // Brinde: 2027 gigante em contorno, confete dourado e rosa.
  brinde(p) {
    return `<div style="position:absolute;inset:0;background:${SKY}"></div>${confete('brinde', 70, ['#F2C76E', COR.rosa, '#fff', COR.rosaSuave])}
      <div style="position:absolute;left:0;right:0;top:250px;text-align:center;${TITULO};font-size:480px;line-height:1;color:transparent;-webkit-text-stroke:4px rgba(247,182,207,.55);z-index:2">2027</div>${marcaApp()}
      <div data-area style="position:absolute;left:80px;right:80px;top:330px;z-index:6;text-align:center">
        <div style="font-family:'Caveat';font-weight:700;font-size:96px;line-height:1;color:#F2C76E;transform:rotate(-3deg)">${esc(p.manuscrito || 'Feliz ano novo!')}</div>
        <div style="margin-top:24px">${tit(p, '#fff', COR.rosa, 124)}</div>
        <div style="${TEXTO};font-size:34px;font-weight:600;line-height:1.28;color:#FDEEF4;margin:24px auto 0;max-width:780px">${rico(p.sub || '', COR.rosaSuave)}</div></div>
      ${botaoApp(p.botao || 'Comece 2027 pelo desafio', 'escuro', 'left:50%;bottom:80px;transform:translateX(-50%)')}${textura(.3)}`;
  },
  // Tela dividida 2026 × 2027.
  split(p) {
    const col = (ano, its, nova) => `<div style="flex:1;position:relative;padding:220px 40px 0 ${nova ? 44 : 80}px;${nova ? `background:${DEGRADE}` : 'background:#ECE6E8'}">
      <div style="${TITULO};font-size:210px;line-height:.85;color:${nova ? '#fff' : '#B9AAB0'}">${ano}</div>
      <div style="display:flex;flex-direction:column;gap:34px;margin-top:40px">${lista(its).map(t => `<div style="display:flex;gap:14px;align-items:flex-start;${TEXTO};font-size:40px;font-weight:700;line-height:1.15;color:${nova ? '#fff' : '#8E7D84'}"><span style="flex:none;width:48px;height:48px;margin-top:2px;border-radius:50%;display:grid;place-items:center;font-size:24px;background:${nova ? '#fff' : '#CDBFC5'};color:${nova ? COR.magenta : '#fff'}">${nova ? '✓' : '✕'}</span><span style="${nova ? '' : 'text-decoration:line-through;text-decoration-thickness:3px'}">${esc(t)}</span></div>`).join('')}</div></div>`;
    return `<div style="position:absolute;inset:0;display:flex">${col('2026', p.antes, false)}${col('2027', p.depois, true)}</div>${confete('split', 24, ['#F2C76E', '#fff'], [560, 120, 480, 300])}
      ${marcaApp('claro')}<div data-area style="position:absolute;left:80px;right:80px;top:230px;bottom:200px;z-index:-1"></div>
      ${botaoApp(p.botao || 'Vire a chave', 'claro', 'left:50%;bottom:80px;transform:translateX(-50%)')}${textura(.28)}`;
  },
};

const LAYOUTS = {
  // Quadrado 1080×1080 para grupo de WhatsApp: margem de segurança de 80 px, marca do app no alto (ícone "E" +
  // Ética Gabaritada), título grande para ler na miniatura e um visual à direita: celular com tela real do app
  // (tela), boneco do Líbero (boneco) ou cards de números (cards). fundo: degrade | escuro | claro.
  zap(p) {
    const M = 80, claro = p.fundo === 'claro';
    const fundo = claro ? `linear-gradient(160deg,#fff 0%,${COR.rosaClaro} 100%)` : p.fundo === 'escuro' ? ESCURO : DEGRADE;
    const cTit = claro ? COR.vinho : '#fff', cDest = claro ? COR.magenta : COR.rosaSuave, cTxt = claro ? COR.tinta : '#FDEEF4';
    const marca = `<div style="position:absolute;left:${M}px;top:${M}px;display:flex;align-items:center;gap:18px;z-index:8">
      <div style="width:76px;height:76px;border-radius:24px;background:linear-gradient(140deg,${COR.vinhoMedio},${COR.vinhoEscuro});display:grid;place-items:center;box-shadow:0 10px 24px rgba(20,4,12,.35)${claro ? '' : ';border:2px solid rgba(255,255,255,.25)'}">${MARK.replace('<svg', '<svg width="50" height="50"')}</div>
      <div style="${TEXTO};line-height:1.05"><div style="font-size:34px;font-weight:800;color:${cTit};letter-spacing:-.01em">Ética Gabaritada</div><div style="font-size:21px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${cDest};margin-top:4px">Desafio · OAB 48</div></div></div>`;
    const temVis = p.tela || p.boneco || p.cards;
    let vis = '';
    if (p.cards) vis = `<div style="position:absolute;left:${M}px;right:${M}px;bottom:${M + 140}px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;z-index:4">${lista(p.cards).map(([n, t]) => `<div style="background:${claro ? '#fff' : 'rgba(255,255,255,.1)'};border:2px solid ${claro ? '#F3D9E4' : 'rgba(255,255,255,.22)'};border-radius:28px;padding:24px 24px 22px"><div style="${TITULO};font-size:96px;line-height:.9;color:${claro ? COR.vinho : '#fff'}">${esc(n)}</div><div style="${TEXTO};font-size:26px;font-weight:700;line-height:1.15;color:${cDest};margin-top:8px">${esc(t)}</div></div>`).join('')}</div>`;
    else if (p.boneco) vis = `<div style="position:absolute;right:${M - 10}px;bottom:0;width:470px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(240,139,180,.5),rgba(240,139,180,0) 68%);z-index:2"></div><img src="${foto(p, p.boneco)}" style="position:absolute;right:${p.bx ?? 40}px;bottom:0;height:${p.bh || 640}px;filter:drop-shadow(0 30px 40px rgba(20,4,12,.45));z-index:3">`;
    else if (p.tela) vis = `<div style="position:absolute;right:${p.cx ?? 20}px;top:${p.cy ?? 250}px;transform:rotate(${p.rot ?? 6}deg);z-index:3">${celular(400, { _img: foto(p, p.tela) })}</div>`;
    const larg = temVis && !p.cards ? 520 : 920;
    const corpo = `<div data-area style="position:absolute;left:${M}px;width:${larg}px;top:${M + 140}px;bottom:${p.cards ? M + 400 : M + 120}px;display:flex;flex-direction:column;justify-content:center;gap:22px;z-index:6">
      ${p.kicker ? `<div style="${TEXTO};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${cDest}">${esc(p.kicker)}</div>` : ''}
      ${p.numero ? `<div style="${TITULO};font-size:${p.tn || 300}px;line-height:.8;background:linear-gradient(180deg,#fff,${COR.rosaSuave});-webkit-background-clip:text;background-clip:text;color:transparent;padding-top:8px">${esc(p.numero)}</div>` : ''}
      <div style="${TITULO};font-size:${p.ts || 120}px;line-height:.88;color:${cTit}">${lista(p.linhas).map(l => rico(l, cDest)).join('<br>')}</div>
      ${p.sub ? `<div style="${TEXTO};font-size:${p.tsub || 36}px;font-weight:600;line-height:1.28;color:${cTxt}">${rico(p.sub, cDest)}</div>` : ''}
    </div>`;
    const botao = `<div style="position:absolute;left:${M}px;bottom:${M}px;z-index:7"><span style="display:inline-block;background:${claro ? COR.vinho : '#fff'};color:${claro ? '#fff' : COR.vinho};${TEXTO};font-size:36px;font-weight:800;border-radius:48px 48px 48px 0;padding:22px 40px;box-shadow:0 18px 36px rgba(20,4,12,.3)">${rico(p.botao || 'Entre pelo link', claro ? COR.rosaSuave : COR.magenta)}</span></div>`;
    return `<div style="position:absolute;inset:0;background:${fundo}"></div>${p.festa ? confete(p.festa, 46, claro ? [COR.magenta, COR.rosa, '#E8B04B', COR.vinho] : [COR.rosa, '#F2C76E', '#fff', COR.rosaSuave]) : ''}${p.selo ? seloAno(p.selo, claro) : ''}${marca}${vis}${corpo}${botao}${textura(claro ? .25 : .35)}`;
  },
  ano(p) { return (ANO[p.estilo] || ANO.calendario)(p); },
  // Ref. "Como criar um produto digital lucrativo do zero": celular (ou foto) no alto, título empilhado com uma
  // palavra em degradê rosa, acento manuscrito e linha de apoio.
  manchete(p, c, H, story) {
    const fundoFoto = p.foto && foto(c, p.foto);
    const cel = fundoFoto ? `<img src="${fundoFoto}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(p.fotoPos || 'center top')}">`
      : `<div style="position:absolute;left:50%;top:${story ? 210 : 70}px;transform:translateX(-50%) rotate(-7deg);z-index:2">${celular(story ? 560 : 470, p.app)}</div>
        <div style="position:absolute;left:50%;top:${story ? 430 : 260}px;width:820px;height:820px;margin-left:-410px;border-radius:50%;background:radial-gradient(circle,rgba(240,139,180,.45),rgba(240,139,180,0) 65%);z-index:1"></div>`;
    const t = lista(p.linhas);
    return `<div style="position:absolute;inset:0;background:${ESCURO}"></div>${cel}
      <div style="position:absolute;left:0;right:0;bottom:0;height:${story ? 1000 : 720}px;background:linear-gradient(180deg,rgba(26,6,16,0) 0%,rgba(26,6,16,.85) 40%,#1A0610 70%);z-index:3"></div>
      <div data-area style="position:absolute;left:70px;right:70px;bottom:${story ? 330 : 120}px;display:flex;flex-direction:column;align-items:center;text-align:center;z-index:4">
        ${t.map((l, i) => i === p.destaque ? `<div style="${TITULO};font-size:${p.td || 210}px;line-height:.88;background:linear-gradient(180deg,${COR.rosaSuave},${COR.rosa} 55%,${COR.magenta});-webkit-background-clip:text;background-clip:text;color:transparent">${esc(l)}</div>`
          : `<div style="${TITULO};font-size:${p.ts || 100}px;line-height:.92;color:#fff">${esc(l)}</div>`).join('')}
        ${p.acento ? `<div style="align-self:flex-end;margin:-6px 40px 0 0;font-family:'Caveat',cursive;font-weight:700;font-size:68px;line-height:1;color:#fff;transform:rotate(-6deg)">${esc(p.acento)}</div>` : ''}
        ${p.sub ? `<div style="${TEXTO};font-size:38px;font-weight:600;line-height:1.25;color:#F6DCE7;margin-top:20px;max-width:860px">${rico(p.sub, COR.rosaSuave)}</div>` : ''}
      </div>${arroba('rgba(247,182,207,.85)', story ? 230 : 46)}${textura(.35)}`;
  },
  // Ref. "Rápido antes que saia do ar": etiquetas do texto nativo do story (máquina de escrever), brancas e a
  // última em magenta, sobre o celular inclinado num fundo degradê (ou foto).
  etiquetas(p, c, H, story) {
    const fundoFoto = p.foto && foto(c, p.foto);
    const fundo = fundoFoto ? `<img src="${fundoFoto}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><div style="position:absolute;inset:0;background:rgba(26,6,16,.25)"></div>`
      : `<div style="position:absolute;inset:0;background:${DEGRADE}"></div><div style="position:absolute;left:${story ? -170 : -150}px;top:${story ? 300 : 120}px;transform:rotate(-14deg);filter:blur(3px)">${celular(story ? 720 : 600, p.app)}</div><div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(58,13,33,.55),rgba(58,13,33,.15))"></div>`;
    const blocos = lista(p.etiquetas).map((b, i, arr) => {
      const ultimo = i === arr.length - 1;
      return `<div style="display:flex;flex-direction:column;align-items:center;gap:0">${lista(b).map(l => `<span style="display:inline-block;background:${ultimo ? COR.magenta : '#fff'};color:${ultimo ? '#fff' : '#000'};font-family:'Courier Prime','Noto Color Emoji',monospace;font-weight:700;font-size:${p.tl || 46}px;line-height:1.18;padding:4px 16px;border-radius:6px;text-align:center">${esc(l)}</span>`).join('')}</div>`;
    }).join('');
    return `${fundo}<div data-area style="position:absolute;left:70px;right:70px;top:${story ? 300 : 120}px;bottom:${story ? 380 : 130}px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:${story ? 46 : 34}px;z-index:4">${blocos}</div>
      ${arroba('#fff', story ? 250 : 46)}`;
  },
  // Ref. nota do iPhone: barra de ícones, frase grande com o fim em magenta e o "Corre pro…".
  nota(p, c, H, story) {
    const ic = (svg, bg = '#fff') => `<span style="width:76px;height:76px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.06)">${svg}</span>`;
    const tr = 'stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"';
    const topo = story ? 300 : 110;
    return `<div style="position:absolute;inset:0;background:#F2F2F7"></div>
      <div style="position:absolute;left:70px;right:70px;top:${topo}px;display:flex;justify-content:space-between;align-items:center;z-index:3">
        ${ic(`<svg width="30" height="30" viewBox="0 0 30 30"><path d="M19 5 9 15l10 10" ${tr}/></svg>`)}
        <div style="display:flex;gap:16px;align-items:center">
          <div style="display:flex;gap:6px;background:#fff;border-radius:40px;padding:0 10px;box-shadow:0 2px 8px rgba(0,0,0,.06)">
            ${['<path d="M10 8 5 13l5 5M5 13h13a7 7 0 0 1 0 14h-3" ' + tr + '/>', '<path d="M15 4v15M9 10l6-6 6 6M7 15v10h16V15" ' + tr + '/>', '<circle cx="7" cy="15" r="2" fill="#111"/><circle cx="15" cy="15" r="2" fill="#111"/><circle cx="23" cy="15" r="2" fill="#111"/>'].map(d => `<span style="width:72px;height:76px;display:flex;align-items:center;justify-content:center"><svg width="30" height="30" viewBox="0 0 30 30">${d}</svg></span>`).join('')}
          </div>
          ${ic(`<svg width="34" height="34" viewBox="0 0 30 30"><path d="M7 15.5 12.5 21 23 9" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`, COR.magenta)}
        </div>
      </div>
      <div data-area style="position:absolute;left:80px;right:80px;top:${topo + 150}px;bottom:${story ? 520 : 260}px;display:flex;flex-direction:column;justify-content:center;gap:40px;z-index:3">
        <div style="${IOS};font-size:${p.tf || (story ? 88 : 80)}px;font-weight:800;line-height:1.13;letter-spacing:-.025em;color:#111">${rico(p.frase, COR.magenta)}</div>
        ${p.fecho ? `<div style="${IOS};font-size:${story ? 56 : 52}px;font-weight:400;color:#111;letter-spacing:-.01em">${rico(p.fecho, COR.magenta)}</div>` : ''}
      </div>
      <div style="position:absolute;left:80px;right:80px;bottom:${story ? 330 : 90}px;height:96px;background:#fff;border-radius:48px;display:flex;justify-content:space-around;align-items:center;box-shadow:0 2px 10px rgba(0,0,0,.05);z-index:3">
        <span style="${IOS};font-size:34px;color:#111">Aa</span>
        <svg width="40" height="40" viewBox="0 0 30 30"><circle cx="6" cy="9" r="2.4" ${tr}/><circle cx="6" cy="21" r="2.4" ${tr}/><path d="M12 9h13M12 21h13" ${tr}/></svg>
        <svg width="40" height="40" viewBox="0 0 30 30"><rect x="4" y="6" width="22" height="18" rx="3" ${tr}/><path d="M4 12h22M4 18h22M12 6v18" ${tr}/></svg>
        <svg width="40" height="40" viewBox="0 0 30 30"><path d="M20 9 11 18a3 3 0 0 0 4 4l9-9a5 5 0 0 0-7-7l-9 9a7 7 0 0 0 10 10l7-7" ${tr}/></svg>
        <svg width="40" height="40" viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" ${tr}/><path d="M11 20l4-10 4 10M12.5 16.5h5" ${tr}/></svg>
      </div>`;
  },
  // Ref. tweet: avatar com a marca, nome com selo, @, frase grande com destaque e o "Corre pro…".
  tweet(p, c, H, story) {
    const avatar = p.avatar && foto(c, p.avatar) ? `<img src="${foto(c, p.avatar)}" style="width:100%;height:100%;object-fit:cover">`
      : `<div style="width:100%;height:100%;background:${DEGRADE};display:flex;align-items:center;justify-content:center;${TITULO};font-size:46px;color:#fff">ÉG</div>`;
    return `<div style="position:absolute;inset:0;background:#fff"></div>
      <div data-area style="position:absolute;left:80px;right:80px;top:${story ? 300 : 120}px;bottom:${story ? 360 : 120}px;display:flex;flex-direction:column;justify-content:center;gap:56px;z-index:3">
        <div style="display:flex;align-items:center;gap:22px">
          <div style="width:112px;height:112px;border-radius:50%;overflow:hidden;flex:none">${avatar}</div>
          <div style="flex:1;${IOS}"><div style="display:flex;align-items:center;gap:10px;font-size:38px;font-weight:700;color:#111">${esc(p.nome || 'Ética Gabaritada')}
            <svg width="36" height="36" viewBox="0 0 24 24"><path d="M12 1.5l2.6 1.9 3.2-.2 1 3 2.7 1.8-1 3.1 1 3-2.7 1.9-1 3-3.2-.2L12 22.5l-2.6-1.9-3.2.2-1-3-2.7-1.9 1-3-1-3.1L5.2 6.2l1-3 3.2.2z" fill="${COR.magenta}"/><path d="M7.8 12.2l2.8 2.8 5.6-5.8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            <div style="font-size:32px;color:#6B6B70;margin-top:2px">${esc(p.arroba || PERFIL)}</div></div>
          <span style="font-size:44px;color:#6B6B70;letter-spacing:2px;align-self:flex-start">•••</span>
        </div>
        <div style="${IOS};font-size:${p.tf || (story ? 96 : 88)}px;font-weight:800;line-height:1.12;letter-spacing:-.03em;color:#111">${rico(p.frase, COR.magenta)}</div>
        ${p.fecho ? `<div style="${IOS};font-size:56px;font-weight:400;color:#111;letter-spacing:-.01em">${rico(p.fecho, COR.magenta)}</div>` : ''}
      </div>`;
  },
  // Ref. "Inscrições abertas": marca no alto, chamada gigante, caixa contornada, linha de prova e o painel de
  // ação na base (com o celular espiando atrás).
  oferta(p, c, H, story) {
    const painel = story ? 520 : 300;
    return `<div style="position:absolute;inset:0;background:${ESCURO}"></div>
      <div style="position:absolute;right:${story ? 60 : -30}px;bottom:${story ? -170 : painel - 330}px;transform:rotate(10deg);z-index:2">${celular(story ? 460 : 440, p.app)}</div>
      <div data-area style="position:absolute;left:80px;right:${story ? 80 : 360}px;top:${story ? 280 : 110}px;display:flex;flex-direction:column;align-items:flex-start;gap:${story ? 30 : 22}px;z-index:4">
        <div style="display:flex;align-items:center;gap:18px">
          <span style="width:84px;height:84px;border-radius:22px;background:linear-gradient(150deg,${COR.rosa},${COR.magenta});display:flex;align-items:center;justify-content:center;font-size:46px;color:#fff">✦</span>
          <span style="${TEXTO};font-size:50px;font-weight:800;letter-spacing:-.02em;color:#fff;line-height:.95">ética<br><span style="color:${COR.rosaSuave}">gabaritada</span></span>
        </div>
        <div style="${TITULO};font-size:${p.ts || (story ? 200 : 170)}px;line-height:.86;color:#fff;margin-top:10px">${lista(p.linhas).map(l => rico(l, COR.rosa)).join('<br>')}</div>
        ${p.caixa ? `<div style="border:4px solid ${COR.rosa};border-radius:16px;padding:10px 24px;${TEXTO};font-size:${story ? 42 : 36}px;font-weight:800;color:${COR.rosaSuave};text-transform:uppercase;letter-spacing:.02em">${esc(p.caixa)}</div>` : ''}
        ${p.sub ? `<div style="${TEXTO};font-size:30px;font-style:italic;font-weight:500;color:#F6DCE7">${esc(p.sub)}</div>` : ''}
        ${p.prova ? `<div style="${TITULO};font-size:${story ? 64 : 54}px;line-height:1;color:#fff;margin-top:${story ? 30 : 14}px">${lista(p.prova).map(l => rico(l, COR.rosa)).join('<br>')}</div>` : ''}
      </div>
      <div style="position:absolute;left:${story ? 120 : 80}px;right:${story ? 120 : 80}px;bottom:0;height:${painel}px;background:linear-gradient(160deg,${COR.rosa},${COR.magenta});border-radius:40px 40px 0 0;padding:${story ? 64 : 44}px 56px;z-index:5;${TEXTO};font-size:${story ? 48 : 42}px;font-weight:800;line-height:1.2;color:#fff;text-align:center">${rico(p.acao || 'Toque em “Saiba mais” e comece hoje.', COR.vinhoEscuro)}</div>
      ${textura(.3)}`;
  },
  // Plano do dia: título, celular com as missões do app e o botão.
  plano(p, c, H, story) {
    return `<div style="position:absolute;inset:0;background:linear-gradient(165deg,${COR.rosaClaro} 0%,#FFF6FA 50%,#fff 100%)"></div>
      <div style="position:absolute;left:0;right:0;top:0;height:16px;background:linear-gradient(90deg,${COR.rosa},${COR.vinho});z-index:5"></div>
      <div data-area style="position:absolute;left:80px;right:80px;top:${story ? 290 : 100}px;display:flex;flex-direction:column;gap:18px;z-index:4">
        <div style="${TEXTO};font-size:28px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.magenta}">✦ ${esc(p.kicker || 'Seu plano de hoje')}</div>
        <div style="${TITULO};font-size:${p.ts || (story ? 150 : 118)}px;line-height:.88;color:${COR.vinho}">${lista(p.linhas).map(l => rico(l, COR.magenta)).join('<br>')}</div>
        ${p.sub ? `<div style="${TEXTO};font-size:36px;font-weight:500;line-height:1.3;color:${COR.tinta};max-width:${story ? 920 : 520}px">${rico(p.sub, COR.magenta)}</div>` : ''}
        ${story ? `<span style="align-self:flex-start;margin-top:14px;background:${COR.vinho};color:#fff;${TEXTO};font-size:42px;font-weight:800;border-radius:48px 48px 48px 0;padding:24px 44px;box-shadow:0 18px 36px rgba(90,20,48,.3)">${esc(p.botao || 'Comece o desafio')}</span>` : ''}
      </div>
      <div style="position:absolute;${story ? 'left:50%;margin-left:-300px;top:1020px' : 'right:-30px;top:300px'};transform:rotate(${story ? -3 : 6}deg);z-index:3">${celular(story ? 600 : 470, p.app)}</div>
      <div style="position:absolute;left:80px;bottom:110px;z-index:6;${story ? 'display:none' : ''}"><span style="display:inline-block;background:${COR.vinho};color:#fff;${TEXTO};font-size:${story ? 42 : 38}px;font-weight:800;border-radius:48px 48px 48px 0;padding:24px 44px;box-shadow:0 18px 36px rgba(90,20,48,.3)">${esc(p.botao || 'Comece o desafio')}</span></div>
      ${story ? '' : `<div style="position:absolute;left:80px;bottom:56px;${TEXTO};font-size:24px;font-weight:700;letter-spacing:.08em;color:${COR.vinho};z-index:6">${PERFIL}</div>`}
      ${textura(.25, 'multiply')}`;
  },
  // Número gigante (dado verdadeiro do desafio ou da prova), rótulo, texto, boneco do Líbero ou o celular com a
  // tela do app e a ação no pé. Campos: kicker, numero, tn (px), rotulo, texto, boneco (fotos/), tela, acao.
  numero(p, c, H, story) {
    const bon = p.boneco && foto(c, p.boneco);
    const lado = bon ? `<img src="${bon}" style="position:absolute;right:${story ? 30 : 10}px;bottom:${story ? 330 : 150}px;height:${story ? 680 : 600}px;filter:drop-shadow(0 30px 40px rgba(20,4,12,.5));z-index:3">`
      : `<div style="position:absolute;right:${story ? 30 : -40}px;bottom:${story ? 420 : 140}px;transform:rotate(8deg);z-index:3">${celular(story ? 360 : 400, p.app)}</div>`;
    return `<div style="position:absolute;inset:0;background:${DEGRADE}"></div>
      <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 1.6px,transparent 1.8px);background-size:34px 34px;-webkit-mask:linear-gradient(180deg,#000,transparent 60%)"></div>
      ${lado}
      <div data-area style="position:absolute;left:80px;right:${story ? 80 : 80}px;top:${story ? 300 : 100}px;display:flex;flex-direction:column;align-items:flex-start;gap:14px;z-index:4">
        <span style="background:#fff;color:${COR.vinho};${TEXTO};font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:9px 24px;border-radius:999px">${esc(p.kicker || 'Ética na OAB')}</span>
        <div style="${TITULO};font-size:${p.tn || (story ? 460 : 400)}px;line-height:.8;margin-top:18px;background:linear-gradient(180deg,#fff,${COR.rosaSuave});-webkit-background-clip:text;background-clip:text;color:transparent">${esc(p.numero)}</div>
        <div style="${TITULO};font-size:${p.ts || (story ? 104 : 92)}px;line-height:.92;color:#fff;max-width:600px">${lista(p.rotulo).map(l => rico(l, COR.rosaSuave)).join('<br>')}</div>
        ${p.texto ? `<div style="${TEXTO};font-size:${story ? 40 : 34}px;font-weight:600;line-height:1.3;color:#FDEEF4;max-width:${story ? 620 : 560}px;margin-top:8px">${rico(p.texto, COR.rosaSuave)}</div>` : ''}
      </div>
      <div style="position:absolute;left:80px;bottom:${story ? 300 : 70}px;background:#fff;color:${COR.vinho};${TEXTO};font-size:${story ? 40 : 36}px;font-weight:800;border-radius:48px 48px 48px 0;padding:22px 40px;box-shadow:0 18px 36px rgba(20,4,12,.35);z-index:6">${rico(p.acao || 'Toque em Saiba mais', COR.magenta)}</div>
      ${textura(.3)}`;
  },
  // Lista com vistos: o que vem no desafio. Título, itens com ✓, celular com a tela do app e o botão.
  // Campos: kicker, linhas, ts, itens, ti (px), tela, botao.
  lista(p, c, H, story) {
    const its = lista(p.itens).map(i => `<div style="display:flex;gap:18px;align-items:flex-start"><span style="flex:none;width:50px;height:50px;border-radius:50%;background:${COR.magenta};color:#fff;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;margin-top:2px">✓</span><span style="${TEXTO};font-size:${p.ti || (story ? 42 : 40)}px;font-weight:500;line-height:1.25;color:${COR.tinta}">${rico(i, COR.magenta)}</span></div>`).join('');
    return `<div style="position:absolute;inset:0;background:linear-gradient(165deg,${COR.rosaClaro} 0%,#FFF6FA 50%,#fff 100%)"></div>
      <div style="position:absolute;left:0;right:0;top:0;height:16px;background:linear-gradient(90deg,${COR.rosa},${COR.vinho});z-index:5"></div>
      <div style="position:absolute;${story ? 'right:-60px;bottom:250px' : 'right:-70px;top:330px'};transform:rotate(${story ? -6 : 7}deg);z-index:2">${celular(story ? 470 : 430, p.app)}</div>
      <div data-area style="position:absolute;left:80px;right:${story ? 80 : 400}px;top:${story ? 290 : 90}px;display:flex;flex-direction:column;gap:${story ? 30 : 24}px;z-index:4">
        <div style="${TEXTO};font-size:28px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.magenta}">✦ ${esc(p.kicker || 'Desafio Ética Gabaritada')}</div>
        <div style="${TITULO};font-size:${p.ts || (story ? 136 : 112)}px;line-height:.88;color:${COR.vinho};${story ? '' : 'margin-right:-320px'}">${lista(p.linhas).map(l => rico(l, COR.magenta)).join('<br>')}</div>
        <div style="display:flex;flex-direction:column;gap:${story ? 26 : 20}px;margin-top:10px;${story ? 'max-width:560px' : ''}">${its}</div>
      </div>
      <div style="position:absolute;left:80px;bottom:${story ? 330 : 70}px;z-index:6"><span style="display:inline-block;background:${COR.vinho};color:#fff;${TEXTO};font-size:${story ? 42 : 36}px;font-weight:800;border-radius:48px 48px 48px 0;padding:22px 40px;box-shadow:0 18px 36px rgba(90,20,48,.3)">${esc(p.botao || 'Toque em Saiba mais')}</span></div>
      ${textura(.25, 'multiply')}`;
  },
};

export function renderCriativo(c) {
  if (c.tela) c = { ...c, app: { ...(c.app || {}), _img: (c._fotos || {})[c.tela] } };
  const story = c.formato === 'story';
  const H = ALTURA[c.formato] || ALTURA.feed;
  const avisos = [];
  if (!LAYOUTS[c.layout]) avisos.push(`layout "${c.layout}" não existe (${Object.keys(LAYOUTS).join(', ')})`);
  const corpo = (LAYOUTS[c.layout] || LAYOUTS.manchete)(c, c, H, story);
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Schibsted+Grotesk:ital,wght@0,500;0,600;0,700;0,800;1,500&family=Inter:wght@400;700;800&family=Caveat:wght@700&family=Courier+Prime:wght@700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0}</style></head><body>
<div id="slide-1" style="position:relative;width:${W}px;height:${H}px;overflow:hidden">${corpo}</div></body></html>`;
  return { html, largura: W, altura: H, avisos };
}
