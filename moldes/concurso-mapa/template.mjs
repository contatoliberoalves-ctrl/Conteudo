// Molde "Mapa do Edital · infinito" (@concursocomlibero): o mapa mental de revisão de um tema do edital
// em carrossel de 3 páginas ligadas. Tudo é desenhado num painel único de 3240×1350 (fundo pontilhado contínuo)
// e cortado em 3 slides de 1080×1350; a linha do tempo, as setas e alguns ícones atravessam as divisas.
// Página 1: título, "em uma frase", avatar e "o que a banca quer". Página 2: linha do tempo (anulação),
// requisitos, atributos, faixa vinculados × mérito e "para fixar". Página 3: revogação, conserto,
// tabela anular × revogar, questão, exemplo, pegadinha e passo mental.
import fs from 'node:fs';
import path from 'node:path';
import { marca } from '../concurso-libero/template.mjs';

export const W = 1080, H = 1350, N = 3;
const root = path.dirname(new URL(import.meta.url).pathname);
const PET = '#04312C', VERDE = '#0BA457', VERDE2 = '#078A4A', TINTA = '#17322D', MUTE = '#5E7A74';
const COR = { verde: VERDE, azul: '#2D6BE0', teal: '#0E9C8C', petroleo: PET, rosa: '#E0336B', vermelho: '#E5484D', roxo: '#7A4BD6', laranja: '#F08A00' };
export const FONTES = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Nunito:wght@500;600;700;800;900&family=Caveat:wght@700&family=Sora:wght@600;800&display=swap';
const B = "font-family:'Barlow Condensed',sans-serif;text-transform:uppercase";
const NU = "font-family:'Nunito',sans-serif";

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
// **x** negrito na cor do bloco · ==x== verde · !!x!! vermelho · ^^x^^ laranja · ++x++ azul · __x__ marca-texto
const rico = (s, cor = PET) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, `<b style="font-weight:900;color:${cor}">$1</b>`)
  .replace(/==(.+?)==/g, `<b style="font-weight:900;color:${VERDE}">$1</b>`)
  .replace(/!!(.+?)!!/g, `<b style="font-weight:900;color:${COR.vermelho}">$1</b>`)
  .replace(/\^\^(.+?)\^\^/g, `<b style="font-weight:900;color:${COR.laranja}">$1</b>`)
  .replace(/\+\+(.+?)\+\+/g, `<b style="font-weight:900;color:${COR.azul}">$1</b>`)
  .replace(/\n/g, '<br>')
  .replace(/__(.+?)__/g, `<span style="background:linear-gradient(transparent 58%,#B9F5D6 58%);font-weight:800">$1</span>`);

const b64 = f => fs.existsSync(f) ? `data:image/png;base64,${fs.readFileSync(f).toString('base64')}` : '';
const ic = (nome, px, st = '') => {
  const src = b64(path.join(root, 'assets', `${nome}.png`));
  return src ? `<img src="${src}" style="width:${px}px;height:${px}px;object-fit:contain;flex:none;${st}">` : '';
};
const foto = nome => b64(path.join(root, 'fotos', nome));

// Bloco com aba colorida (como no mapa em PDF). O conteúdo se ajusta à caixa (classe "fit").
const bloco = ({ x, y, w, h, cor, titulo, icone, corpo, tracejado, fundo = '#fff' }) => `
  <div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:3px ${tracejado ? 'dashed' : 'solid'} ${cor};border-radius:26px;background:${fundo};box-shadow:0 10px 26px rgba(4,49,44,.09)">
    <div style="position:absolute;left:22px;top:-27px;display:flex;align-items:center;gap:10px;background:${cor};color:#fff;border-radius:14px;padding:5px 18px 5px 10px;${B};font-weight:800;font-size:32px;letter-spacing:.02em;line-height:1.15;white-space:nowrap">
      ${icone ? ic(icone, 46, 'margin:-12px 0') : ''}${esc(titulo)}</div>
    <div class="fit" data-nome="${esc(titulo)}" style="position:absolute;left:22px;right:22px;top:38px;bottom:14px;${NU};font-weight:600;font-size:27px;line-height:1.36;color:${TINTA};display:flex;flex-direction:column;justify-content:center">${corpo}</div>
  </div>`;
const itens = (v, cor, icone) => lista(v).map(it => {
  const o = typeof it === 'string' ? { t: it } : it;
  const i = o.ic || icone;
  return `<div style="display:flex;gap:12px;align-items:flex-start;margin:.22em 0">${i ? ic(i, 34, 'margin-top:.12em') : ''}<div>${rico(o.t, cor)}</div></div>`;
}).join('');
const pars = (v, cor) => lista(v).map(p => `<p style="margin:.25em 0">${rico(p, cor)}</p>`).join('');
const sigla = (s, cor) => s ? `<div style="${B};font-weight:900;font-size:1.75em;letter-spacing:.06em;color:${cor};text-align:center;margin-bottom:.25em;line-height:1">${esc(s)}</div>` : '';

export function renderMapa(c) {
  const L = c.linha || {};
  const P2 = 1080, P3 = 2160;
  // ---- linha do tempo (SVG em todo o painel) ----
  const yL = 300, xAto = 1265, xHoje = 1985, xFim = 3150;
  const svg = `<svg width="${W * N}" height="${H}" style="position:absolute;inset:0;pointer-events:none;overflow:visible">
    <defs>
      <marker id="pv" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${COR.vermelho}"/></marker>
      <marker id="pg" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${VERDE}"/></marker>
      <marker id="pp" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${PET}"/></marker>
      <linearGradient id="gr" x1="0" x2="1"><stop offset="0" stop-color="#FFD9DB" stop-opacity=".2"/><stop offset="1" stop-color="#FFC9CC"/></linearGradient>
      <linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#C9F2DD"/><stop offset="1" stop-color="#C9F2DD" stop-opacity="0"/></linearGradient>
    </defs>
    <!-- elo página 1 → 2: do dedo do avatar até o ato praticado -->
    <path d="M 990 735 C 1110 720, 1100 ${yL}, ${xAto - 30} ${yL}" fill="none" stroke="${PET}" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round" marker-end="url(#pp)" opacity=".55"/>
    <rect x="${xAto}" y="${yL + 4}" width="${xHoje - xAto}" height="26" fill="url(#gr)" rx="6"/>
    <rect x="${xHoje}" y="${yL + 4}" width="${xFim - xHoje - 200}" height="26" fill="url(#gg)" rx="6"/>
    <line x1="1175" y1="${yL}" x2="${xFim}" y2="${yL}" stroke="${PET}" stroke-width="7" stroke-linecap="round" marker-end="url(#pp)"/>
    <path d="M ${xHoje - 10} ${yL - 14} Q ${(xAto + xHoje) / 2} 30, ${xAto + 12} ${yL - 18}" fill="none" stroke="${COR.vermelho}" stroke-width="8" stroke-linecap="round" marker-end="url(#pv)"/>
    <path d="M ${xHoje + 12} ${yL - 16} Q ${xHoje + 300} 70, ${xHoje + 560} ${yL - 22}" fill="none" stroke="${VERDE}" stroke-width="8" stroke-linecap="round" marker-end="url(#pg)"/>
    <circle cx="${xAto}" cy="${yL}" r="17" fill="#fff" stroke="${PET}" stroke-width="7"/>
    <circle cx="${xHoje}" cy="${yL}" r="19" fill="#FFB511" stroke="${PET}" stroke-width="7"/>
  </svg>`;
  const rot = (x, y, t, d, cor, icone, w = 430) => `<div style="position:absolute;left:${x - w / 2}px;top:${y}px;width:${w}px;display:flex;align-items:center;gap:14px;background:#fff;border:3px solid ${cor};border-radius:18px;padding:10px 18px;box-shadow:0 8px 20px rgba(4,49,44,.08)">
    ${ic(icone, 58)}<div><div style="${B};font-weight:900;font-size:36px;line-height:1;color:${cor}">${esc(t)}</div><div style="${NU};font-weight:700;font-size:24px;color:${TINTA};margin-top:4px">${rico(d)}</div></div></div>`;
  const no = (x, t) => `<div style="position:absolute;left:${x - 160}px;top:${yL + 40}px;width:320px;text-align:center;${B};font-weight:800;font-size:30px;line-height:1.02;color:${PET}">${esc(t).replace('\n', '<br>')}</div>`;

  const req = c.requisitos || {}, atr = c.atributos || {}, con = c.conserto || {}, tab = c.tabela || {};
  const tabela = `<table style="width:100%;border-collapse:separate;border-spacing:0;font-size:1em;line-height:1.25">
    <tr><td></td>${lista(tab.cols).map((k, i) => `<th style="${B};font-weight:800;font-size:1.15em;color:#fff;background:${i ? VERDE : COR.vermelho};padding:.3em .5em;text-align:left;${i ? 'border-radius:0 12px 0 0' : 'border-radius:12px 0 0 0'}">${esc(k)}</th>`).join('')}</tr>
    ${lista(tab.linhas).map((l, j) => `<tr style="background:${j % 2 ? '#fff' : '#F2F8F6'}"><th style="${B};font-weight:800;font-size:1em;color:${PET};text-align:left;padding:.28em .4em;vertical-align:top;width:19%">${esc(l[0])}</th>${l.slice(1).map(v => `<td style="padding:.28em .4em;vertical-align:top">${rico(v)}</td>`).join('')}</tr>`).join('')}
  </table>`;
  const faixa = lista(c.faixa);
  const fix = c.fixar || {};
  const avatar = foto('libero-apontando.png');

  const corpo = `
  ${svg}
  <!-- ======== PÁGINA 1 ======== -->
  <div style="position:absolute;left:70px;top:62px">${marca(42, PET, VERDE)}</div>
  <div style="position:absolute;right:${W * N - 1010}px;top:74px;border:3px solid ${VERDE};border-radius:12px;padding:6px 16px;${B};font-weight:800;font-size:28px;letter-spacing:.08em;color:${PET}">${esc(c.materia)}</div>
  <div style="position:absolute;left:70px;top:178px;${B};font-weight:800;font-size:34px;letter-spacing:.06em;color:${PET}">${esc(lista(c.kicker)[0])}<span style="color:${VERDE}"> · ${esc(lista(c.kicker)[1] || '')}</span></div>
  <div id="tit" style="position:absolute;left:66px;top:222px;width:950px;${B};font-weight:900;line-height:.86;letter-spacing:-.005em">
    <div class="tl" style="color:${PET}">${esc(c.titulo1)}</div><div class="tl" style="color:${VERDE}">${esc(c.titulo2)}</div></div>
  <div id="pill" style="position:absolute;left:70px;top:0;background:${PET};color:#fff;border-radius:16px;padding:12px 26px;${NU};font-weight:800;font-size:34px;box-shadow:0 8px 0 ${VERDE}">${rico(c.sub, '#fff').replace(/color:#0BA457/g, 'color:#3CF09A')}</div>
  <div id="deco1" style="position:absolute;top:0;left:0">${ic('lampada', 120, 'transform:rotate(-8deg)')}</div>
  <div id="deco2" style="position:absolute;top:0;left:0">${ic('pergaminho', 110, 'transform:rotate(6deg)')}</div>
  ${bloco({ x: 70, y: 690, w: 600, h: 380, cor: PET, titulo: c.frase?.t || 'Em uma frase', icone: 'chave', tracejado: true, corpo: pars(c.frase?.p, COR.azul) })}
  ${avatar ? `<img src="${avatar}" style="position:absolute;left:690px;top:600px;height:480px;transform:scaleX(-1)">` : ''}
  <div style="position:absolute;left:70px;top:1110px;width:940px;height:190px;background:#E9FBF2;border-left:12px solid ${VERDE};border-radius:8px 22px 22px 8px;transform:rotate(-.6deg);box-shadow:0 10px 24px rgba(4,49,44,.1)">
    <div style="position:absolute;left:28px;top:16px;${B};font-weight:900;font-size:34px;color:${PET};text-decoration:underline;text-decoration-color:${VERDE};text-decoration-thickness:4px;text-underline-offset:6px">${esc(c.banca?.t || 'O que a banca quer')}</div>
    ${ic('estrela', 64, 'position:absolute;right:22px;top:-26px;transform:rotate(12deg)')}
    <div class="fit" data-nome="banca" style="position:absolute;left:28px;right:28px;top:62px;bottom:14px;${NU};font-weight:700;font-size:28px;line-height:1.35;color:${TINTA};display:flex;align-items:center"><div>${rico(c.banca?.p)}</div></div>
  </div>
  ${ic('lapis', 110, `position:absolute;left:1028px;top:540px;transform:rotate(18deg)`)}

  <!-- ======== PÁGINA 2 ======== -->
  ${ic('pergaminho', 76, `position:absolute;left:${xAto - 135}px;top:${yL - 96}px;transform:rotate(-10deg)`)}
  ${rot((xAto + xHoje) / 2, 26, L.anula?.t, L.anula?.d, COR.vermelho, 'juiz', 470)}
  ${no(xAto, L.ato || 'Ato\npraticado')}${no(xHoje, L.hoje || 'Hoje')}
  ${ic('calendario', 60, `position:absolute;left:${xHoje + 52}px;top:${yL + 26}px`)}
  <div style="position:absolute;left:${P2 + 60}px;width:960px;top:${yL + 118}px;display:flex;justify-content:center;align-items:center;gap:12px;${NU};font-weight:700;font-size:27px;color:${TINTA}">${ic('ferramentas', 44)}${rico(L.nota)}</div>
  ${bloco({ x: P2 + 60, y: 520, w: 455, h: 520, cor: VERDE, titulo: req.t || 'Requisitos', icone: req.ic || 'predio', corpo: sigla(req.sigla, VERDE) + itens(req.itens, VERDE2) })}
  ${bloco({ x: P2 + 555, y: 520, w: 465, h: 520, cor: COR.azul, titulo: atr.t || 'Atributos', icone: atr.ic || 'raio', corpo: sigla(atr.sigla, COR.azul) + itens(atr.itens, COR.azul) })}
  ${faixa.length ? `<div style="position:absolute;left:${P2 + 60}px;width:960px;top:1066px;display:flex;flex-direction:column;align-items:center;gap:12px;${B};font-weight:800;font-size:34px;letter-spacing:.03em">
    <div style="background:${PET};color:#fff;border-radius:12px;padding:6px 22px">≡ ${esc(faixa[0])}</div>
    <div style="display:flex;align-items:center;gap:16px"><span style="color:${PET};font-size:46px;line-height:1">≠</span><span style="background:${VERDE};color:#fff;border-radius:12px;padding:6px 22px">${esc(faixa[1] || '')}</span></div></div>` : ''}
  ${lista(fix.itens).length ? `<div style="position:absolute;left:${P2 + 60}px;width:960px;top:1212px;display:flex;align-items:center;flex-wrap:wrap;gap:6px 22px;${NU};font-weight:700;font-size:24px;color:${TINTA}">
    <span style="display:flex;align-items:center;gap:8px;${B};font-weight:900;font-size:30px;color:${PET}">${ic('alvo', 38)}${esc(fix.t || 'Para fixar')}:</span>${lista(fix.itens).map(t => `<span style="display:flex;align-items:center;gap:8px"><span style="width:22px;height:22px;border:3px solid ${PET};border-radius:5px;display:inline-block"></span>${rico(t)}</span>`).join('')}</div>` : ''}

  <div style="position:absolute;left:${P2 + 60}px;width:960px;top:1300px;text-align:right;${NU};font-weight:700;font-size:19px;color:${MUTE}">${esc(c.fonte)}</div>

  <!-- ======== PÁGINA 3 ======== -->
  ${rot(xHoje + 760, 70, L.revoga?.t, L.revoga?.d, VERDE, 'renovar', 420)}
  <div style="position:absolute;left:${xFim - 200}px;top:${yL - 74}px;font-family:'Caveat',cursive;font-weight:700;font-size:48px;color:${PET}">${esc(L.tempo || 'tempo →')}</div>
  ${bloco({ x: P3 + 60, y: 390, w: 470, h: 410, cor: COR.teal, titulo: con.t || 'Tem conserto?', icone: con.ic || 'ferramentas', corpo: pars(con.p, COR.teal) + itens(con.itens, COR.teal) + pars(con.rodape, COR.teal) })}
  ${bloco({ x: P3 + 560, y: 390, w: 460, h: 410, cor: PET, titulo: tab.t || 'Anular × Revogar', icone: 'lupa', corpo: tabela })}
  ${bloco({ x: P3 + 60, y: 838, w: 470, h: 222, cor: COR.rosa, titulo: c.questao?.t || 'Como cai na questão', icone: 'interrogacao', corpo: pars(c.questao?.p, COR.rosa) })}
  ${bloco({ x: P3 + 560, y: 838, w: 460, h: 222, cor: COR.teal, titulo: c.exemplo?.t || 'Exemplo do Líbero', icone: 'pessoa', corpo: pars(c.exemplo?.p, COR.teal) })}
  ${bloco({ x: P3 + 60, y: 1098, w: 470, h: 222, cor: COR.vermelho, titulo: c.pegadinha?.t || 'Cuidado: pegadinha', icone: 'alerta', corpo: pars(c.pegadinha?.p, COR.vermelho) })}
  ${bloco({ x: P3 + 560, y: 1098, w: 460, h: 222, cor: COR.roxo, titulo: c.passos?.t || 'Passo mental', icone: 'cerebro', corpo: lista(c.passos?.itens).map((t, i) => `<div style="margin:.12em 0"><b style="color:${COR.roxo};font-weight:900">${i + 1}.</b> ${rico(t, COR.roxo)}</div>`).join('') })}
  
  `;

  const html = `<!doctype html><html><head><meta charset="utf-8">
  <link rel="stylesheet" href="${FONTES}">
  <style>*{box-sizing:border-box}html,body{margin:0}p{margin:0}
  #pan{position:relative;width:${W * N}px;height:${H}px;overflow:hidden;background:#FCFEFD;
    background-image:radial-gradient(circle,#D5E3DF 2.2px,transparent 2.6px);background-size:36px 36px;background-position:18px 18px}</style></head>
  <body><div id="pan">${corpo}</div>
  <script>
  document.fonts.ready.then(() => {
    const av = [];
    // título: as duas linhas no mesmo tamanho, o maior que cabe em 950px
    const tit = document.getElementById('tit'), tl = [...tit.querySelectorAll('.tl')];
    let fs = 260; tit.style.fontSize = fs + 'px';
    while (fs > 60 && tl.some(e => { e.style.display = 'inline-block'; const w = e.getBoundingClientRect().width; e.style.display = 'block'; return w > 950; })) { fs -= 2; tit.style.fontSize = fs + 'px'; }
    const tb = tit.getBoundingClientRect();
    const pill = document.getElementById('pill'); pill.style.top = (tb.bottom + 26) + 'px';
    if (pill.getBoundingClientRect().right > 1010) av.push('subtítulo passa da largura da página 1');
    if (pill.getBoundingClientRect().bottom > 670) av.push('título + subtítulo invadem o bloco "em uma frase"');
    // ícones ao lado da 1ª linha do título
    const l1 = tl[0]; l1.style.display = 'inline-block'; const r1 = l1.getBoundingClientRect(); l1.style.display = 'block';
    const d1 = document.getElementById('deco1'), d2 = document.getElementById('deco2');
    d1.style.left = (r1.right + 40) + 'px'; d1.style.top = (r1.top + 10) + 'px';
    d2.style.left = (r1.right + 190) + 'px'; d2.style.top = (r1.top + 30) + 'px';
    // textos dos blocos: diminuem até caber (mínimo 21px)
    for (const el of document.querySelectorAll('.fit')) {
      let f = parseFloat(getComputedStyle(el).fontSize);
      while (f > 20 && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) { f -= .5; el.style.fontSize = f + 'px'; }
      if (el.scrollHeight > el.clientHeight + 1) av.push('o texto não cabe em "' + el.dataset.nome + '"');
      else if (f < 21) av.push('texto pequeno (' + f + 'px) em "' + el.dataset.nome + '"');
    }
    window.__avisos = av; window.__pronto = true;
  });
  </script></body></html>`;
  return { html };
}
