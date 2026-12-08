// Molde "Método VDE" (Mentoria de Natália Valença e Líbero Filho): slides de AULA 1920×1080.
// Capa, divisores e fechamento no degradê roxo → índigo do caderno da mentoria; páginas internas quase sempre
// brancas (faixa fina em degradê no topo) ou lavanda clarinho. Poppins em tudo. Detalhes discretos: arcos finos
// no canto, números em quadradinhos com degradê e rodapé com os dois perfis. Gerado por libero-comum/render-base.mjs.

const W = 1920, H = 1080;
// Marcas: "vde" (padrão, Mentoria Método VDE) e as variações dos cursos da dupla. Cada aula escolhe com "marca".
const MARCAS = {
  vde: { cor: { roxo: '#2E0575', indigo: '#1937B1', meio: '#261C8C', lavanda: '#C9B8FF', lavandaClara: '#F2EEFF', borda: '#E4DDFB', tinta: '#1A1340', cinza: '#5B5875', vermelho: '#E5486A' },
    perfis: '@nataliavalenca · @liberofilho', rotulo: 'MÉTODO VDE', deco: 'arcos', mono: false },
  // Aprofundamento na Repescagem: cores do VDE; a seta de "nova tentativa" no lugar dos arcos.
  repescagem: { cor: { roxo: '#2E0575', indigo: '#1937B1', meio: '#261C8C', lavanda: '#C9B8FF', lavandaClara: '#F2EEFF', borda: '#E4DDFB', tinta: '#1A1340', cinza: '#5B5875', vermelho: '#E5486A' },
    perfis: 'Líbero Filho @liberofilho · Natália Valença @nataliavalenca', rotulo: 'APROFUNDAMENTO NA REPESCAGEM', deco: 'seta', mono: false },
  // Hackeando a OAB: cores do VDE; rótulos em fonte mono com cursor e malha de pontos no lugar dos arcos.
  hackeando: { cor: { roxo: '#2E0575', indigo: '#1937B1', meio: '#261C8C', lavanda: '#C9B8FF', lavandaClara: '#F2EEFF', borda: '#E4DDFB', tinta: '#1A1340', cinza: '#5B5875', vermelho: '#E5486A' },
    perfis: 'Líbero Filho @liberofilho · Natália Valença @nataliavalenca', rotulo: 'HACKEANDO A OAB', deco: 'malha', mono: true },
};
let MARCA, COR, DEGRADE, DEG_H, TEMAS, PERFIS;
function usarMarca(nome) {
  MARCA = MARCAS[nome] || MARCAS.vde; COR = MARCA.cor; PERFIS = MARCA.perfis;
  DEGRADE = `linear-gradient(180deg,${COR.roxo} 0%,${COR.meio} 45%,${COR.indigo} 100%)`;
  DEG_H = `linear-gradient(90deg,${COR.roxo},${COR.indigo})`;
  TEMAS = {
    degrade: { bg: DEGRADE, tit: '#fff', txt: '#ECE8FF', kicker: COR.lavanda, acento: COR.lavanda, linha: 'rgba(255,255,255,.22)', cartao: 'rgba(255,255,255,.08)', escuro: true },
    branco: { bg: '#FFFFFF', tit: COR.tinta, txt: COR.tinta, kicker: COR.indigo, acento: COR.roxo, linha: COR.borda, cartao: '#fff', escuro: false },
    lavanda: { bg: COR.lavandaClara, tit: COR.tinta, txt: COR.tinta, kicker: COR.indigo, acento: COR.roxo, linha: '#D9D0F7', cartao: '#fff', escuro: false },
  };
}
usarMarca('vde');
const FONTE = "font-family:'Poppins','Noto Color Emoji',sans-serif";
const TITULO = `${FONTE};font-weight:800;letter-spacing:-.02em`;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
// **negrito** e [[destaque]] (palavra em lavanda no degradê, em degradê de texto nas páginas claras).
const rico = (s, t) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:700">$1</b>')
  .replace(/\[\[(.+?)\]\]/g, t.escuro ? `<span style="color:${COR.lavanda}">$1</span>`
    : `<span style="background:${DEG_H};-webkit-background-clip:text;background-clip:text;color:transparent">$1</span>`);
const linhas = (v, t) => lista(v).map(l => rico(l, t)).join('<br>');
const MONO = "font-family:'JetBrains Mono',monospace";
const kick = (txt, t) => txt ? (MARCA.mono ? `<div style="${MONO};font-size:28px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${t.kicker}">&gt; ${esc(txt)}<span style="display:inline-block;width:.55em;height:1em;background:${t.kicker};margin-left:.3em;vertical-align:-.12em"></span></div>` : `<div style="${FONTE};font-size:26px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${t.kicker}">${esc(txt)}</div>`) : '';
const barra = t => `<span style="display:block;width:100px;height:8px;border-radius:4px;background:${t.escuro ? COR.lavanda : DEG_H};flex:none"></span>`;
const pilula = (txt, t) => txt ? `<span style="align-self:flex-start;background:${t.escuro ? 'rgba(255,255,255,.14)' : COR.lavandaClara};color:${t.escuro ? '#fff' : COR.roxo};border:2px solid ${t.escuro ? 'rgba(255,255,255,.28)' : COR.borda};border-radius:999px;padding:12px 30px;${FONTE};font-size:28px;font-weight:600">${esc(txt)}</span>` : '';
// Título que encolhe até caber (data-fit); "alt" é a altura máxima.
const tit = (s, t, px, alt) => lista(s.titulo).length ? `<div data-fit="${esc(lista(s.titulo).join(' '))}" data-min="56" style="${TITULO};font-size:${s.ts || px}px;line-height:1.05;color:${t.tit};max-height:${alt}px;overflow:hidden">${linhas(s.titulo, t)}</div>` : '';
const par = (v, t) => lista(v).map(p => `<p style="margin:0 0 .7em;${FONTE};font-weight:400;line-height:1.45;color:${t.txt};text-wrap:pretty">${rico(p, t)}</p>`).join('');
const faixa = t => t.escuro ? '' : `<div style="position:absolute;left:0;right:0;top:0;height:12px;background:${DEG_H};z-index:4"></div>`;
// Arcos finos concêntricos saindo de um canto (o detalhe da capa do caderno).
function arcos(t, lado = 'direita', y = 540, n = 6) {
  if (MARCA.deco === 'seta') return selo(t, 'lupa');
  if (MARCA.deco === 'malha') return selo(t, 'hack');
  const cor = t.escuro ? 'rgba(201,184,255,.28)' : 'rgba(46,5,117,.10)';
  const cx = lado === 'direita' ? W + 260 : -260;
  return `<svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:1;pointer-events:none">${Array.from({ length: n }, (_, k) => `<circle cx="${cx}" cy="${y}" r="${420 + k * 46}" fill="none" stroke="${cor}" stroke-width="2"/>`).join('')}</svg>`;
}
// Selos dos cursos (os mesmos da divulgação): anel com o nome no arco de cima, complemento no de baixo, ícone e
// MÉTODO VDE no centro. Na capa: selo grande inclinado, um eco menor saindo pelo canto e brilhos de quatro pontas.
const ICONES = {
  lupa: '<circle cx="42" cy="42" r="24" fill="none" stroke="#fff" stroke-width="10"/><line x1="60" y1="60" x2="82" y2="82" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M42 30v24M30 42h24" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
  hack: '<rect x="12" y="20" width="76" height="60" rx="12" fill="none" stroke="#fff" stroke-width="8"/><polyline points="28,40 42,50 28,60" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><line x1="50" y1="62" x2="70" y2="62" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
};
let _selo = 0;
function emblema(tipo, px, rot = 0, opac = 1) {
  const i = ++_selo, anel = COR.lavanda;
  const [cima, baixo] = tipo === 'lupa' ? ['APROFUNDAMENTO', 'NA REPESCAGEM'] : ['HACKEANDO', 'A OAB'];
  return `<svg viewBox="0 0 300 300" width="${px}" height="${px}" style="display:block;overflow:visible;transform:rotate(${rot}deg);opacity:${opac};filter:drop-shadow(0 30px 50px rgba(10,0,40,.45))">
    <defs><path id="sc${i}" d="M 40,150 A 110,110 0 0,1 260,150"/><path id="sb${i}" d="M 22,150 A 128,128 0 0,0 278,150"/>
      <linearGradient id="sg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tipo === 'lupa' ? '#5B3FE0' : '#7B3FE4'}"/><stop offset="1" stop-color="${COR.roxo}"/></linearGradient></defs>
    <circle cx="150" cy="150" r="146" fill="url(#sg${i})"/><circle cx="150" cy="150" r="140" fill="none" stroke="${anel}" stroke-width="4"/><circle cx="150" cy="150" r="90" fill="none" stroke="${anel}" stroke-width="2.5"/>
    <text font-family="Poppins" font-weight="800" font-size="${cima.length > 10 ? 27 : 34}" letter-spacing="${cima.length > 10 ? 1 : 3}" fill="#fff" text-anchor="middle"><textPath href="#sc${i}" startOffset="50%">${cima}</textPath></text>
    <text font-family="Poppins" font-weight="700" font-size="18" letter-spacing="4" fill="${anel}" text-anchor="middle"><textPath href="#sb${i}" startOffset="50%">${baixo}</textPath></text>
    <text x="26" y="157" font-size="20" fill="${anel}" text-anchor="middle">★</text><text x="274" y="157" font-size="20" fill="${anel}" text-anchor="middle">★</text>
    <g transform="translate(112,88) scale(.76)">${ICONES[tipo]}</g>
    <text x="150" y="202" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="17" letter-spacing="4" fill="${anel}">MÉTODO VDE</text></svg>`;
}
const brilho = (x, y, px, cor, op = 1) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" style="position:absolute;left:${x}px;top:${y}px;opacity:${op}"><path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z" fill="${cor}"/></svg>`;
function selo(t, tipo) {
  if (!t.escuro) return `<div style="position:absolute;right:-120px;bottom:-140px;z-index:1;pointer-events:none">${emblema(tipo, 520, -10, .07)}</div>`;
  return `<div style="position:absolute;inset:0;z-index:1;pointer-events:none">
    <div style="position:absolute;left:1350px;top:200px;width:640px;height:640px;border-radius:50%;background:radial-gradient(circle,rgba(201,184,255,.28),rgba(201,184,255,0) 65%)"></div>
    <div style="position:absolute;right:-110px;top:-120px">${emblema(tipo, 300, 14, .22)}</div>
    <div style="position:absolute;left:1450px;top:300px">${emblema(tipo, 440, -9)}</div>
    ${brilho(1360, 230, 54, COR.lavanda)}${brilho(1830, 760, 40, '#fff', .85)}${brilho(1300, 820, 28, COR.lavanda, .7)}${brilho(1760, 170, 22, '#fff', .6)}</div>`;
}
// Repescagem: arco grande com ponta de seta (nova tentativa) saindo pela direita.
function seta(t) {
  const cor = t.escuro ? 'rgba(201,184,255,.42)' : 'rgba(46,5,117,.12)', fraco = t.escuro ? 'rgba(201,184,255,.16)' : 'rgba(46,5,117,.06)';
  const cx = 1700, cy = 560, r = 330, a0 = -70, a1 = 225, rad = g => g * Math.PI / 180;
  const p = g => [cx + r * Math.cos(rad(g)), cy + r * Math.sin(rad(g))];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  const tg = rad(a1 + 90), ax = Math.cos(tg), ay = Math.sin(tg);
  const ponta = `M${x1 + 46 * Math.cos(rad(a1)) - 10 * ax},${y1 + 46 * Math.sin(rad(a1)) - 10 * ay} L${x1 + 44 * ax},${y1 + 44 * ay} L${x1 - 46 * Math.cos(rad(a1)) - 10 * ax},${y1 - 46 * Math.sin(rad(a1)) - 10 * ay}`;
  return `<svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:1;pointer-events:none">
    <circle cx="${cx}" cy="${cy}" r="${r + 70}" fill="none" stroke="${fraco}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r + 130}" fill="none" stroke="${fraco}" stroke-width="2"/>
    <path d="M${x0},${y0} A${r},${r} 0 1,1 ${x1},${y1}" fill="none" stroke="${cor}" stroke-width="18" stroke-linecap="round"/>
    <path d="${ponta}" fill="none" stroke="${cor}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
// Hackeando: malha de pontos à direita, com alguns pontos acesos e uma linha de código.
function malha(t) {
  const base = t.escuro ? 'rgba(255,255,255,.16)' : 'rgba(25,55,177,.12)', aceso = t.escuro ? COR.lavanda : COR.indigo;
  let pts = '';
  for (let i = 0; i < 13; i++) for (let j = 0; j < 17; j++) {
    const x = 1240 + i * 52, y = 120 + j * 52, h = (i * 7 + j * 13) % 23;
    pts += `<rect x="${x}" y="${y}" width="${h === 0 ? 14 : 6}" height="${h === 0 ? 14 : 6}" rx="2" fill="${h === 0 ? aceso : base}" opacity="${(0.25 + i / 13).toFixed(2)}"/>`;
  }
  return `<svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:1;pointer-events:none">${pts}
    <text x="1250" y="84" font-family="JetBrains Mono, monospace" font-size="22" fill="${t.escuro ? 'rgba(201,184,255,.55)' : 'rgba(25,55,177,.35)'}">if (enunciado) { return tese; }</text></svg>`;
}
const rodape = t => `<div style="position:absolute;left:120px;right:120px;bottom:44px;display:flex;justify-content:space-between;align-items:center;${FONTE};font-size:24px;font-weight:500;color:${t.escuro ? 'rgba(255,255,255,.75)' : COR.cinza};z-index:6">
    <span>${PERFIS}</span><span style="font-weight:700;letter-spacing:.14em;color:${t.kicker}">${MARCA.rotulo}</span></div>`;
// Número num quadradinho (degradê nas páginas claras, translúcido no degradê).
const numero = (n, t, tam = 84) => `<span style="flex:none;width:${tam}px;height:${tam}px;border-radius:${Math.round(tam * .26)}px;background:${t.escuro ? 'rgba(255,255,255,.14)' : DEG_H};color:#fff;display:flex;align-items:center;justify-content:center;${FONTE};font-weight:700;font-size:${Math.round(tam * .4)}px">${esc(n)}</span>`;
const topo = (s, t, px = 92) => `<div style="position:absolute;left:120px;right:120px;top:90px;display:flex;flex-direction:column;gap:12px;z-index:3">${kick(s.kicker, t)}${tit(s, t, px, 220)}</div>`;

// Capa "dados" (minicurso de estatística): no lugar dos arcos, um painel com os números grandes em cartões e um
// gráfico de barras decorativo; o título fica à esquerda. "painel" = [{valor, rotulo}], "grafico" = valores das barras.
function capaDados(s, t) {
  const g = lista(s.grafico).length ? lista(s.grafico) : [9, 8, 7, 3, 3, 2, 2], mx = Math.max(...g);
  const barras = g.map((v, i) => `<div style="flex:1;height:${Math.round(v / mx * 100)}%;border-radius:10px 10px 4px 4px;background:${i === 0 ? '#fff' : `rgba(201,184,255,${(.85 - i * .08).toFixed(2)})`}"></div>`).join('');
  const tiles = lista(s.painel).map(p => `<div style="background:rgba(255,255,255,.09);border:2px solid rgba(255,255,255,.2);border-radius:26px;padding:22px 30px;display:flex;align-items:baseline;gap:20px">
      <span style="${TITULO};font-size:84px;line-height:1;color:#fff">${esc(p.valor)}</span><span style="${FONTE};font-size:26px;font-weight:600;line-height:1.2;color:${COR.lavanda};text-transform:uppercase;letter-spacing:.08em">${esc(p.rotulo)}</span></div>`).join('');
  return `<div style="position:absolute;left:1320px;top:-200px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(201,184,255,.22),rgba(201,184,255,0) 65%);z-index:1"></div>
    <div style="position:absolute;right:110px;top:110px;bottom:130px;width:560px;display:flex;flex-direction:column;gap:22px;z-index:3">
      ${tiles}
      <div style="flex:1;min-height:0;display:flex;align-items:flex-end;gap:14px;padding:26px 28px 0;border-left:3px solid rgba(255,255,255,.35);border-bottom:3px solid rgba(255,255,255,.35)">${barras}</div></div>
    <div style="position:absolute;left:120px;top:110px;bottom:150px;width:1080px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:3">
      ${s.pilula ? pilula(s.pilula, t) : ''}${kick(s.kicker, t)}${tit(s, t, 120, 560)}${barra(t)}
      ${s.texto ? `<div style="font-size:36px;max-width:1000px">${par(s.texto, t)}</div>` : ''}
    </div>${rodape(t)}`;
}

const TIPOS = {
  // Barras horizontais (dados): "itens" = [{rotulo, valor, nota}]; "unidade" vai depois do valor; "destaque" = quantas
  // barras do topo saem em degradê cheio (as outras em lavanda). "nota" do slide aparece no pé (fonte, observação).
  barras(s, t) {
    const its = lista(s.itens), mx = Math.max(...its.map(i => +i.valor || 0)), dq = s.destaque ?? 3;
    const linha = (it, i) => `<div style="display:grid;grid-template-columns:${s.larg || 430}px 1fr;align-items:center;gap:30px">
      <span style="font-weight:600;line-height:1.15;color:${t.tit};text-align:right">${rico(it.rotulo, t)}</span>
      <div style="display:flex;align-items:center;gap:20px"><div style="height:1.35em;width:${Math.max(2, (+it.valor || 0) / mx * 100) * .82}%;border-radius:0 14px 14px 0;background:${i < dq ? DEG_H : COR.lavanda}"></div>
        <span style="${TITULO};white-space:nowrap;color:${i < dq ? COR.roxo : COR.cinza}">${esc(it.valor)}${s.unidade ? `<span style="font-size:.6em;font-weight:600"> ${esc(s.unidade)}</span>` : ''}${it.nota ? `<span style="font-size:.55em;font-weight:500;color:${COR.cinza};letter-spacing:0"> · ${esc(it.nota)}</span>` : ''}</span></div></div>`;
    return `${topo(s, t, 80)}
    <div data-fit="barras" data-min="20" style="position:absolute;left:120px;right:120px;top:${s.titulo ? 290 : 180}px;bottom:${s.nota ? 170 : 130}px;display:flex;flex-direction:column;justify-content:center;gap:${s.gap || 20}px;${FONTE};font-size:${s.corpo || 32}px;overflow:hidden;z-index:3">${its.map(linha).join('')}</div>
    ${s.nota ? `<div style="position:absolute;left:120px;right:120px;bottom:100px;${FONTE};font-size:22px;color:${COR.cinza};z-index:3">${rico(s.nota, t)}</div>` : ''}${rodape(t)}`;
  },
  // Capa: kicker, título grande, texto e pílula; arcos à direita.
  capa(s, t) {
    if (s.painel) return capaDados(s, t);
    return `${arcos(t, 'direita', 560, 7)}
    <div style="position:absolute;left:120px;top:110px;bottom:150px;width:1300px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:3">
      ${kick(s.kicker, t)}${tit(s, t, 150, 520)}${barra(t)}
      ${s.texto ? `<div style="font-size:40px;max-width:1150px">${par(s.texto, t)}</div>` : ''}${pilula(s.pilula, t)}
    </div>${rodape(t)}`;
  },
  // Divisor de parte: número grande em contorno e título.
  secao(s, t) {
    return `${arcos(t, 'direita', 540, 6)}
    <div style="position:absolute;left:120px;top:50%;transform:translateY(-50%);${TITULO};font-size:${s.tn || 420}px;line-height:.9;color:transparent;-webkit-text-stroke:4px ${t.escuro ? 'rgba(201,184,255,.7)' : COR.roxo};z-index:2">${esc(s.numero)}</div>
    <div style="position:absolute;left:${s.recuo || 120 + Math.round(String(s.numero ?? '').length * (s.tn || 420) * .62) + 60}px;right:160px;top:150px;bottom:150px;display:flex;flex-direction:column;justify-content:center;gap:26px;z-index:3">
      ${kick(s.kicker, t)}${tit(s, t, 120, 460)}${s.texto ? `<div style="font-size:38px">${par(s.texto, t)}</div>` : ''}${pilula(s.pilula, t)}
    </div>${rodape(t)}`;
  },
  // Duas colunas: título à esquerda, texto à direita.
  texto(s, t) {
    return `<div style="position:absolute;left:120px;top:140px;bottom:150px;width:680px;display:flex;flex-direction:column;justify-content:center;gap:26px;z-index:3">
      ${kick(s.kicker, t)}${tit(s, t, 100, 520)}${barra(t)}${pilula(s.pilula, t)}
    </div>
    <div data-fit="texto" data-min="26" style="position:absolute;left:900px;right:120px;top:140px;bottom:150px;display:flex;flex-direction:column;justify-content:center;font-size:${s.corpo || 40}px;overflow:hidden;z-index:3">${par(s.texto, t)}</div>${rodape(t)}`;
  },
  // Cards (número ou ícone, rótulo, título e texto) em grade.
  cards(s, t) {
    const cs = lista(s.cards), cols = s.colunas || (cs.length > 4 ? 3 : cs.length > 3 ? 2 : cs.length);
    const card = (k, i) => `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:16px;background:${t.cartao};border:2px solid ${t.escuro ? 'rgba(255,255,255,.18)' : COR.borda};border-radius:28px;padding:34px 36px;box-shadow:${t.escuro ? 'none' : '0 14px 30px rgba(46,5,117,.07)'}">
        ${numero(k.icone || String(i + 1).padStart(2, '0'), t, 72)}
        ${k.rotulo ? `<span style="font-size:.58em;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:${t.kicker}">${esc(k.rotulo)}</span>` : ''}
        <span style="font-weight:700;line-height:1.2;color:${t.tit}">${rico(k.titulo, t)}</span>
        ${k.texto ? `<span style="font-size:.74em;font-weight:400;line-height:1.4;color:${t.escuro ? t.txt : COR.cinza}">${rico(k.texto, t)}</span>` : ''}</div>`;
    return `${topo(s, t)}
    <div data-fit="cards" data-min="22" style="position:absolute;left:120px;right:120px;top:${s.titulo ? 320 : 180}px;bottom:130px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:28px;align-content:center;${FONTE};font-size:${s.corpo || 36}px;overflow:hidden;z-index:3">${cs.map(card).join('')}</div>${rodape(t)}`;
  },
  // Lei literal num quadro à direita; título e tradução à esquerda.
  lei(s, t) {
    return `<div style="position:absolute;left:120px;top:140px;bottom:150px;width:700px;display:flex;flex-direction:column;justify-content:center;gap:26px;z-index:3">
      ${kick(s.kicker, t)}${tit(s, t, 96, 420)}${barra(t)}
      ${s.traducao ? `<div data-fit="tradução" data-min="24" style="font-size:36px;max-height:320px;overflow:hidden">${par(s.traducao, t)}</div>` : ''}
    </div>
    <div style="position:absolute;left:900px;right:120px;top:140px;bottom:150px;display:flex;align-items:center;z-index:3">
      <div data-fit="citação" data-min="26" style="position:relative;max-height:100%;overflow:hidden;background:${t.escuro ? 'rgba(255,255,255,.08)' : COR.lavandaClara};border:2px solid ${t.escuro ? 'rgba(255,255,255,.2)' : COR.borda};border-radius:32px;padding:56px 60px;${FONTE};font-size:${s.corpo || 40}px;font-weight:500;line-height:1.45;color:${t.txt}">
        <div style="${TITULO};font-size:150px;line-height:.6;height:56px;color:${t.escuro ? COR.lavanda : COR.roxo};opacity:.5">“</div>${rico(s.citacao, t)}
        ${s.fonte ? `<div style="margin-top:22px;font-size:.6em;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${t.kicker}">${esc(s.fonte)}</div>` : ''}
      </div></div>${rodape(t)}`;
  },
  // Lista numerada: título à esquerda, itens à direita com o número no quadradinho.
  lista(s, t) {
    const itens = lista(s.itens).map((it, i) => `<div style="display:flex;gap:28px;align-items:center;padding-bottom:22px;border-bottom:2px solid ${t.linha}">
      ${numero(String(i + 1 + (s.inicio || 0)).padStart(2, '0'), t, 64)}<span style="font-weight:400;line-height:1.35;color:${t.txt}">${rico(it, t)}</span></div>`).join('');
    return `<div style="position:absolute;left:120px;top:140px;bottom:150px;width:620px;display:flex;flex-direction:column;justify-content:center;gap:26px;z-index:3">
      ${kick(s.kicker, t)}${tit(s, t, 100, 520)}${barra(t)}
    </div>
    <div data-fit="lista" data-min="24" style="position:absolute;left:840px;right:120px;top:130px;bottom:140px;display:flex;flex-direction:column;justify-content:center;gap:24px;${FONTE};font-size:${s.corpo || 38}px;overflow:hidden;z-index:3">${itens}</div>${rodape(t)}`;
  },
  // Comparação: dois cartões (o primeiro em degradê) com o selo VS.
  comparar(s, t) {
    const lado = (l, i) => {
      const forte = i === 0;
      return `<div style="background:${forte ? DEGRADE : '#fff'};border:${forte ? 0 : `2px solid ${COR.borda}`};border-radius:36px;padding:48px 52px;display:flex;flex-direction:column;gap:18px;box-shadow:0 20px 44px rgba(46,5,117,.14)">
        ${l.rotulo ? `<div style="font-size:.6em;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${forte ? COR.lavanda : COR.indigo}">${esc(l.rotulo)}</div>` : ''}
        <div style="${TITULO};font-size:1.7em;line-height:1.05;color:${forte ? '#fff' : COR.tinta}">${esc(l.titulo)}</div>
        ${lista(l.itens).map(x => `<div style="display:flex;gap:16px;align-items:baseline;color:${forte ? '#ECE8FF' : COR.tinta};line-height:1.4"><span style="flex:none;width:12px;height:12px;border-radius:3px;background:${forte ? COR.lavanda : DEG_H};transform:translateY(-3px)"></span><span>${rico(x, forte ? TEMAS.degrade : TEMAS.branco)}</span></div>`).join('')}
      </div>`;
    };
    return `${topo(s, t)}
    <div data-fit="comparação" data-min="22" style="position:absolute;left:120px;right:120px;top:${s.titulo ? 320 : 170}px;bottom:130px;display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center;${FONTE};font-size:${s.corpo || 34}px;overflow:hidden;z-index:3">${lista(s.lados).slice(0, 2).map(lado).join('')}</div>
    <div style="position:absolute;left:50%;top:${s.titulo ? 615 : 540}px;transform:translate(-50%,-50%);width:120px;height:120px;border-radius:50%;background:#fff;border:6px solid ${COR.lavanda};display:flex;align-items:center;justify-content:center;${TITULO};font-size:42px;color:${COR.roxo};box-shadow:0 12px 30px rgba(46,5,117,.25);z-index:5">VS</div>${rodape(t)}`;
  },
  // Tabela: "colunas" (cabeçalho) e "linhas" (listas de células).
  tabela(s, t) {
    const cols = lista(s.colunas);
    return `${topo(s, t)}
    <div data-fit="tabela" data-min="20" style="position:absolute;left:120px;right:120px;top:${s.titulo ? 310 : 170}px;bottom:130px;display:flex;align-items:center;${FONTE};font-size:${s.corpo || 32}px;overflow:hidden;z-index:3">
      <table style="width:100%;border-collapse:separate;border-spacing:0 10px">
        <tr>${cols.map((c, i) => `<th style="background:${DEG_H};background-size:${cols.length * 100}% 100%;background-position:${cols.length > 1 ? i / (cols.length - 1) * 100 : 0}% 0;color:#fff;text-align:left;padding:18px 26px;font-size:.74em;font-weight:600;letter-spacing:.1em;text-transform:uppercase;${i === 0 ? 'border-radius:16px 0 0 16px;' : ''}${i === cols.length - 1 ? 'border-radius:0 16px 16px 0;' : ''}">${esc(c)}</th>`).join('')}</tr>
        ${lista(s.linhas).map(l => `<tr>${lista(l).map((c, i) => `<td style="background:${t.escuro ? 'rgba(255,255,255,.08)' : COR.lavandaClara};color:${t.txt};padding:18px 26px;line-height:1.35;vertical-align:top;font-weight:${i === 0 ? 700 : 400};${i === 0 ? 'border-radius:16px 0 0 16px;' : ''}${i === l.length - 1 ? 'border-radius:0 16px 16px 0;' : ''}">${rico(c, t)}</td>`).join('')}</tr>`).join('')}
      </table></div>${rodape(t)}`;
  },
  // Teste rápido: enunciado e alternativas; com "gabarito": true, a "correta" (0 = A) fica marcada.
  questao(s, t) {
    const alts = lista(s.alternativas);
    return `${topo(s, t, 80)}
    <div data-fit="questão" data-min="22" style="position:absolute;left:120px;right:120px;top:${s.titulo ? 270 : 180}px;bottom:130px;display:flex;flex-direction:column;justify-content:center;gap:18px;${FONTE};font-size:${s.corpo || 34}px;overflow:hidden;z-index:3">
      <div style="font-weight:500;line-height:1.45;color:${t.txt};margin-bottom:12px">${rico(s.enunciado, t)}</div>
      ${alts.map((a, i) => {
        const certa = s.gabarito && i === s.correta, errada = s.gabarito && i !== s.correta;
        return `<div style="display:flex;gap:24px;align-items:center;background:${certa ? DEG_H : t.escuro ? 'rgba(255,255,255,.08)' : '#fff'};border:2px solid ${certa ? 'transparent' : t.escuro ? 'rgba(255,255,255,.2)' : COR.borda};border-radius:22px;padding:16px 26px;opacity:${errada ? .45 : 1}">
          <span style="flex:none;width:58px;height:58px;border-radius:16px;background:${certa ? '#fff' : t.escuro ? 'rgba(255,255,255,.14)' : COR.lavandaClara};color:${COR.roxo};display:flex;align-items:center;justify-content:center;font-weight:700">${certa ? '✓' : 'ABCDE'[i]}</span>
          <span style="font-weight:500;line-height:1.35;color:${certa ? '#fff' : t.txt}">${rico(a, t)}</span></div>`;
      }).join('')}
    </div>${rodape(t)}`;
  },
  // Atenção / pegadinha: balão com a borda em degradê.
  balao(s, t) {
    return `<div style="position:absolute;left:120px;top:140px;bottom:150px;width:560px;display:flex;flex-direction:column;justify-content:center;gap:26px;z-index:3">${kick(s.kicker, t)}${tit(s, t, 100, 460)}${barra(t)}</div>
    <div style="position:absolute;left:780px;right:140px;top:160px;bottom:170px;display:flex;align-items:center;z-index:3">
      <div style="position:relative;max-height:100%;padding:6px;border-radius:56px 56px 56px 0;background:${DEG_H}">
        <div data-fit="balão" data-min="26" style="max-height:640px;overflow:hidden;background:#fff;border-radius:50px 50px 50px 0;padding:70px 70px 56px;${FONTE};font-size:${s.corpo || 42}px">
          ${lista(s.texto).map(p => `<p style="margin:0 0 .5em;font-weight:500;line-height:1.4;color:${COR.tinta}">${rico(p, TEMAS.branco)}</p>`).join('')}
        </div></div></div>${rodape(t)}`;
  },
  // Caso (enunciado): título à esquerda e o texto numa folha branca com borda em degradê; "pergunta" no pé da folha.
  caso(s, t) {
    return `<div style="position:absolute;left:120px;top:140px;bottom:150px;width:460px;display:flex;flex-direction:column;justify-content:center;gap:26px;z-index:3">
      ${kick(s.kicker, t)}${tit(s, t, 96, 520)}${barra(t)}${pilula(s.pilula, t)}
    </div>
    <div style="position:absolute;left:660px;right:120px;top:110px;bottom:120px;display:flex;align-items:center;z-index:3">
      <div style="width:100%;max-height:100%;padding:6px 6px 6px 14px;border-radius:30px;background:${DEG_H}">
        <div data-fit="caso" data-min="22" style="max-height:832px;overflow:hidden;background:#fff;border-radius:24px;padding:44px 52px;${FONTE};font-size:${s.corpo || 30}px">
          ${lista(s.texto).map(p => `<p style="margin:0 0 .65em;font-weight:400;line-height:1.48;color:${COR.tinta};text-wrap:pretty">${rico(p, TEMAS.branco)}</p>`).join('')}
          ${s.pergunta ? `<p style="margin:.4em 0 0;font-weight:700;color:${COR.roxo}">${rico(s.pergunta, TEMAS.branco)}</p>` : ''}
        </div></div></div>${rodape(t)}`;
  },
  // Esqueleto VDE (gabarito destrinchado): 3 pontos por slide, cada um com número, nome, texto e artigos em etiquetas.
  esqueleto(s, t) {
    const ps = lista(s.pontos);
    const card = p => `<div style="display:flex;flex-direction:column;gap:18px;background:${t.cartao};border:2px solid ${t.escuro ? 'rgba(255,255,255,.18)' : COR.borda};border-top:8px solid ${COR.roxo};border-radius:26px;padding:34px 34px 30px;box-shadow:0 14px 30px rgba(46,5,117,.07)">
        <div style="display:flex;align-items:center;gap:18px">${numero(p.n, t, 64)}<span style="font-size:.74em;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${t.kicker};line-height:1.15">${esc(p.nome)}</span></div>
        ${lista(p.texto).map(x => `<div style="display:flex;gap:14px;align-items:baseline;line-height:1.4;color:${t.txt}"><span style="flex:none;width:10px;height:10px;border-radius:3px;background:${DEG_H};transform:translateY(-3px)"></span><span>${rico(x, t)}</span></div>`).join('')}
        ${lista(p.artigos).length ? `<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:auto;padding-top:6px">${lista(p.artigos).map(a => `<span style="background:${COR.lavandaClara};color:${COR.roxo};border:1.5px solid ${COR.borda};border-radius:999px;padding:6px 16px;font-size:.66em;font-weight:600">${esc(a)}</span>`).join('')}</div>` : ''}</div>`;
    return `${topo(s, t, 80)}
    <div data-fit="esqueleto" data-min="20" style="position:absolute;left:120px;right:120px;top:${s.titulo ? 270 : 180}px;bottom:120px;display:grid;grid-template-columns:repeat(${ps.length || 3},1fr);gap:28px;align-items:stretch;${FONTE};font-size:${s.corpo || 30}px;overflow:hidden;z-index:3">${ps.map(card).join('')}</div>${rodape(t)}`;
  },
  // Fechamento: título, texto e botão.
  fim(s, t) {
    return `${arcos(t, 'direita', 540, 7)}
    <div style="position:absolute;left:120px;top:140px;bottom:150px;width:1250px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:3">
      ${kick(s.kicker, t)}${tit(s, t, 140, 440)}${barra(t)}${s.texto ? `<div style="font-size:40px">${par(s.texto, t)}</div>` : ''}
      ${s.botao ? `<span style="align-self:flex-start;background:${t.escuro ? '#fff' : DEG_H};color:${t.escuro ? COR.roxo : '#fff'};border-radius:999px;padding:22px 44px;${FONTE};font-size:34px;font-weight:700">${esc(s.botao)}</span>` : ''}
    </div>${rodape(t)}`;
  },
};

export function renderCarrossel(c) {
  usarMarca(c.marca);
  const slides = lista(c.slides), avisos = [];
  slides.forEach((s, i) => {
    if (!TEMAS[s.tema]) avisos.push(`slide ${i + 1}: tema "${s.tema}" não existe (use ${Object.keys(TEMAS).join(', ')})`);
    if (!TIPOS[s.tipo]) avisos.push(`slide ${i + 1}: tipo "${s.tipo}" não existe (${Object.keys(TIPOS).join(', ')})`);
  });
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;${FONTE};-webkit-font-smoothing:antialiased}section{position:relative;width:${W}px;height:${H}px;overflow:hidden}</style></head><body>
${slides.map((s, i) => {
    const t = TEMAS[s.tema] || TEMAS.branco;
    return `<section id="slide-${i + 1}" style="background:${t.bg}">${faixa(t)}${(TIPOS[s.tipo] || TIPOS.texto)(s, t)}</section>`;
  }).join('\n')}
</body></html>`;
  return { html, total: slides.length, avisos, largura: W, altura: H };
}
