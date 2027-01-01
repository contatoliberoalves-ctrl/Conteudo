// Molde "Libero Stories" (@liberofilho): stories 1080×1920.
// Tipo "link": chamada com um espaço vazio para o adesivo de link do Instagram (entre 1290 e 1480 px de altura,
// longe das áreas que o Instagram cobre). Três estilos ("estilo" no story):
//   libero     — a identidade do Carrossel Libero (azul, Big Shoulders, anéis vermelhos, granulado, caixa navy);
//   pergaminho — tema bíblico: papel envelhecido, serifada Cormorant Garamond, tinta sépia e dourado;
//   lampada    — tema bíblico (Salmo 119.105): noite azul quase preta, luz dourada de lamparina, serifada creme.
// Campos: kicker, titulo (lista de linhas; [[caixa]] na última palavra de destaque), texto, stats [[n, rótulo]],
// meses (true: tabela JAN–DEZ com o mês de "mesAtual", 0–11, destacado), chamada, versiculo, ref, guia (false tira a
// moldura tracejada do espaço do link).
import { COR, TITULO, textura, TEMAS } from '../carrossel-libero/template.mjs';

export const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Schibsted+Grotesk:wght@500;600;700;800&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Inter:wght@500;600;700&display=swap" rel="stylesheet"><style>*{box-sizing:border-box;margin:0;font-variant-numeric:lining-nums}body{-webkit-font-smoothing:antialiased}</style>`;
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const RUIDO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .22 0 0 0 0 .08 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const E = {
  libero: {
    fundo: `<div style="position:absolute;inset:0;background:${TEMAS.blue.bg}"></div>
      <div style="position:absolute;right:-230px;top:-230px;width:520px;height:520px;border:84px solid ${COR.vermelho};border-radius:50%"></div>
      <div style="position:absolute;left:-360px;top:1650px;width:560px;height:560px;border:80px solid ${COR.vermelho};border-radius:50%"></div>`,
    pos: textura(TEMAS.blue),
    tit: `${TITULO};font-size:150px;line-height:.92;color:#fff`, caixa: `background:${COR.navyFundo};color:#fff;padding:0 .1em`,
    corpo: "font-family:'Schibsted Grotesk';font-weight:600;font-size:44px;line-height:1.35;color:#fff",
    kick: `background:${COR.navyFundo};color:#fff;font-family:'Schibsted Grotesk';font-weight:700;font-size:30px;letter-spacing:.12em;padding:10px 22px`,
    handle: "font-family:'Schibsted Grotesk';font-weight:700;font-size:30px;color:#fff",
    stat: `background:rgba(18,26,39,.28)`, statN: `${TITULO};font-size:84px;line-height:1;color:#fff`, statL: "font-family:'Schibsted Grotesk';font-weight:700;font-size:24px;letter-spacing:.14em;color:#fff;opacity:.85",
    mes: `border:3px solid rgba(255,255,255,.45);color:#fff`, mesOn: `background:${COR.navyFundo};color:#fff;border:3px solid ${COR.navyFundo}`, mesF: "font-family:'Schibsted Grotesk';font-weight:800",
    cham: "font-family:'Schibsted Grotesk';font-weight:800;font-size:42px;color:#fff", seta: '#fff', guia: 'rgba(255,255,255,.6)',
    vers: `${TITULO};font-size:46px;line-height:1.05;color:#fff`, ref: "font-family:'Schibsted Grotesk';font-weight:700;font-size:24px;letter-spacing:.2em;color:#fff;opacity:.8",
    raio: 0,
  },
  pergaminho: {
    fundo: `<div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 40%,#F6EBD0 0%,#EAD7AE 62%,#C9A86E 100%)"></div>
      <div style="position:absolute;inset:0;background-image:${RUIDO};opacity:.55;mix-blend-mode:multiply"></div>
      <div style="position:absolute;left:60px;right:60px;top:170px;bottom:170px;border:3px solid rgba(122,82,34,.55)"></div>
      <div style="position:absolute;left:74px;right:74px;top:184px;bottom:184px;border:1.5px solid rgba(122,82,34,.4)"></div>`,
    pos: '',
    tit: "font-family:'Cormorant Garamond';font-weight:700;font-size:150px;line-height:.95;color:#3E250E;letter-spacing:-1px", caixa: 'color:#9A6A1F;font-style:italic',
    corpo: "font-family:Inter;font-weight:500;font-size:40px;line-height:1.45;color:#4A2E14",
    kick: "color:#8A5A17;font-family:Inter;font-weight:700;font-size:28px;letter-spacing:.3em",
    handle: "font-family:Inter;font-weight:600;font-size:28px;color:#6B4520",
    stat: 'border:2.5px solid rgba(122,82,34,.5);background:rgba(255,248,230,.45)', statN: "font-family:'Cormorant Garamond';font-weight:700;font-size:86px;line-height:1;color:#3E250E", statL: "font-family:Inter;font-weight:700;font-size:22px;letter-spacing:.16em;color:#6B4520",
    mes: 'border:2.5px solid rgba(122,82,34,.45);color:#5A3A18', mesOn: 'background:#3E250E;color:#F6EBD0;border:2.5px solid #3E250E', mesF: "font-family:Inter;font-weight:700",
    cham: "font-family:'Cormorant Garamond';font-weight:700;font-style:italic;font-size:54px;color:#3E250E", seta: '#3E250E', guia: 'rgba(90,58,24,.5)',
    vers: "font-family:'Cormorant Garamond';font-weight:600;font-style:italic;font-size:48px;line-height:1.2;color:#3E250E", ref: "font-family:Inter;font-weight:700;font-size:22px;letter-spacing:.24em;color:#8A5A17",
    raio: 999,
  },
  lampada: {
    fundo: `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#0A1020 0%,#0E1528 55%,#151B2E 100%)"></div>
      <div style="position:absolute;left:50%;top:1390px;width:1500px;height:1500px;margin-left:-750px;margin-top:-750px;border-radius:50%;background:radial-gradient(circle,rgba(255,190,92,.42) 0%,rgba(255,170,60,.14) 32%,rgba(255,170,60,0) 62%)"></div>`,
    pos: `<div style="position:absolute;inset:0;background-image:${RUIDO};opacity:.18;mix-blend-mode:screen"></div>`,
    tit: "font-family:'Cormorant Garamond';font-weight:700;font-size:150px;line-height:.95;color:#FFF3DC;letter-spacing:-1px", caixa: 'color:#FFC36B;font-style:italic',
    corpo: "font-family:Inter;font-weight:500;font-size:40px;line-height:1.45;color:#E9DFCB",
    kick: "color:#FFC36B;font-family:Inter;font-weight:700;font-size:28px;letter-spacing:.3em",
    handle: "font-family:Inter;font-weight:600;font-size:28px;color:#E9DFCB",
    stat: 'border:2px solid rgba(255,195,107,.35);background:rgba(255,195,107,.06)', statN: "font-family:'Cormorant Garamond';font-weight:700;font-size:86px;line-height:1;color:#FFC36B", statL: "font-family:Inter;font-weight:700;font-size:22px;letter-spacing:.16em;color:#E9DFCB",
    mes: 'border:2px solid rgba(233,223,203,.3);color:#E9DFCB', mesOn: 'background:#FFC36B;color:#0E1528;border:2px solid #FFC36B', mesF: "font-family:Inter;font-weight:700",
    cham: "font-family:'Cormorant Garamond';font-weight:700;font-style:italic;font-size:54px;color:#FFF3DC", seta: '#FFC36B', guia: 'rgba(255,195,107,.6)',
    vers: "font-family:'Cormorant Garamond';font-weight:600;font-style:italic;font-size:48px;line-height:1.2;color:#FFF3DC", ref: "font-family:Inter;font-weight:700;font-size:22px;letter-spacing:.24em;color:#FFC36B",
    raio: 999,
  },
};

// Lamparina de barro (traço), usada só no estilo lampada, acima do título.
const LAMP = c => `<svg width="110" height="81" viewBox="0 0 150 110"><path d="M75 8c6 10 12 16 12 25a12 12 0 0 1-24 0c0-9 6-15 12-25z" fill="${c}"/><path d="M14 62c14-10 40-14 61-14s46 4 58 12l13-6-4 14c-8 18-34 30-67 30S19 86 14 62z" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><path d="M58 52c5-6 29-6 34 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`;

function link(s) {
  const e = E[s.estilo] || E.libero;
  const tit = lista(s.titulo).map(l => esc(l).replace(/\[\[(.+?)\]\]/g, `<span style="${e.caixa}">$1</span>`)).join('<br>');
  const stats = lista(s.stats).map(([n, l]) => `<div style="flex:1;text-align:center;padding:22px 0 20px;border-radius:${e.raio ? 24 : 0}px;${e.stat}"><div style="${e.statN}">${esc(n)}</div><div style="${e.statL};margin-top:8px;text-transform:uppercase">${esc(l)}</div></div>`).join('');
  const meses = s.meses ? `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:12px">${MESES.map((m, i) => `<div style="text-align:center;padding:13px 0;border-radius:${e.raio ? 999 : 0}px;font-size:25px;letter-spacing:.08em;${e.mesF};${i === (s.mesAtual ?? 0) ? e.mesOn : e.mes}">${m}</div>`).join('')}</div>` : '';
  const centro = s.estilo !== 'libero';
  return `${e.fundo}
  <div data-cabe style="position:absolute;left:110px;right:110px;top:250px;height:900px;display:flex;flex-direction:column;gap:32px;${centro ? 'align-items:center;text-align:center' : ''}">
    <div style="display:flex;width:100%;justify-content:${centro ? 'center' : 'space-between'};align-items:center">${s.estilo === 'lampada' ? '' : `<span style="${e.kick}">${esc(s.kicker || 'DESAFIO')}</span>`}${centro ? '' : `<span style="${e.handle}">@liberofilho</span>`}</div>
    ${s.estilo === 'lampada' ? `<div style="display:flex;align-items:center;gap:22px;margin:-20px 0 -10px">${LAMP('#FFC36B')}<span style="${e.kick}">${esc(s.kicker || 'DESAFIO')}</span></div>` : ''}
    <div style="${e.tit}${s.ts ? `;font-size:${s.ts}px` : ''}">${tit}</div>
    ${s.texto ? `<div style="${e.corpo}">${esc(s.texto)}</div>` : ''}
    ${stats ? `<div style="display:flex;gap:16px;width:100%">${stats}</div>` : ''}
    ${meses ? `<div style="width:100%">${meses}</div>` : ''}
  </div>
  <div style="position:absolute;left:100px;right:100px;top:1190px;text-align:center">
    <div style="${e.cham}">${esc(s.chamada || 'Toque no link')}</div>
    <svg width="56" height="56" viewBox="0 0 48 48" style="margin-top:10px"><path d="M24 8v30M12 27l12 12 12-12" fill="none" stroke="${e.seta}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div style="margin:14px auto 0;width:760px;height:190px;border-radius:${e.raio ? 40 : 0}px;${s.guia === false ? '' : `border:4px dashed ${e.guia}`}"></div>
  </div>
  ${s.versiculo ? `<div style="position:absolute;left:120px;right:120px;bottom:${centro ? 250 : 240}px;text-align:center"><div style="${e.vers}">“${esc(s.versiculo)}”</div>${s.ref ? `<div style="${e.ref};margin-top:12px;text-transform:uppercase">${esc(s.ref)}</div>` : ''}</div>` : ''}
  ${centro ? `<div style="position:absolute;left:0;right:0;bottom:${s.estilo === 'pergaminho' ? 196 : 190}px;text-align:center;${e.handle};opacity:.85">@liberofilho</div>` : ''}
  ${e.pos}`;
}

// simples: tons claros e só texto (kicker, título, chamada) com o espaço do link livre embaixo, sem moldura.
//   estilo papel (creme, serifada sépia), linho (branco quente, verde-oliva) ou libero (off-white, azul, Big Shoulders).
const S = {
  papel: { bg: '#F7F1E6', grao: .22, kick: "font-family:Inter;font-weight:700;font-size:30px;letter-spacing:.42em;color:#A67C3A",
    tit: "font-family:'Cormorant Garamond';font-weight:600;font-size:150px;line-height:1;color:#3B2A1A;letter-spacing:-1px", des: 'font-style:italic;color:#A67C3A',
    cham: "font-family:Inter;font-weight:500;font-size:40px;color:#5C4630" },
  linho: { bg: '#FBFAF6', grao: .12, kick: "font-family:Inter;font-weight:700;font-size:30px;letter-spacing:.42em;color:#7E8F6A",
    tit: "font-family:'Cormorant Garamond';font-weight:600;font-size:150px;line-height:1;color:#2E3A28;letter-spacing:-1px", des: 'font-style:italic;color:#7E8F6A',
    cham: "font-family:Inter;font-weight:500;font-size:40px;color:#4A5443" },
  libero: { bg: COR.off, grao: .35, kick: `font-family:'Schibsted Grotesk';font-weight:800;font-size:32px;letter-spacing:.16em;color:#fff;background:${COR.azul};padding:10px 24px`,
    tit: `${TITULO};font-size:168px;line-height:.92;color:${COR.azul}`, des: `color:${COR.navy}`,
    cham: `font-family:'Schibsted Grotesk';font-weight:700;font-size:42px;color:${COR.navy}` },
};
function simples(s) {
  const e = S[s.estilo] || S.papel;
  const tit = lista(s.titulo).map(l => esc(l).replace(/\[\[(.+?)\]\]/g, `<span style="${e.des}">$1</span>`)).join('<br>');
  const esq = s.estilo === 'libero';
  return `<div style="position:absolute;inset:0;background:${e.bg}"></div>
  <div style="position:absolute;inset:0;background-image:${RUIDO};opacity:${e.grao};mix-blend-mode:multiply"></div>
  <div data-cabe style="position:absolute;left:120px;right:120px;top:480px;height:724px;padding-bottom:24px;display:flex;flex-direction:column;justify-content:flex-end;gap:40px;${esq ? '' : 'align-items:center;text-align:center'}">
    <div><span style="${e.kick}">${esc(s.kicker || 'DESAFIO')}</span></div>
    <div style="${e.tit}${s.ts ? `;font-size:${s.ts}px` : ''}">${tit}</div>
  </div>
  <div style="position:absolute;left:120px;right:120px;top:1250px;${esq ? '' : 'text-align:center'};${e.cham}">${esc(s.chamada || 'Link do grupo pra participar:')}</div>`;
}

export function slides(c) {
  return lista(c.slides).map(s => s.tipo === 'simples' ? simples(s) : link(s));
}
