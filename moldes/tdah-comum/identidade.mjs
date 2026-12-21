// Identidade do projeto TDAH com Líbero (e das linhas TDAH na OAB e TDAH nos estudos): cores, fontes,
// símbolos autorais (espiral-seta, quadro de foco, T marca-texto) e assinatura. Molde novo: importe daqui.
export const C = { indigo: '#1E1B4B', amarelo: '#FFD43B', coral: '#FF5C4D', turquesa: '#12B3A6', nevoa: '#F1F3F9', cinza: '#565B78', branco: '#FFFFFF' };
export const D = "font-family:'Red Hat Display',sans-serif;font-weight:900;letter-spacing:-.03em";
export const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@500;600;700;900&family=Red+Hat+Text:wght@400;500;600;700&display=swap" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}body{font-family:'Red Hat Text',sans-serif;-webkit-font-smoothing:antialiased}</style>`;
export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);

// As três linhas do projeto: muda a segunda linha do nome e a cor.
export const MARCAS = {
  libero: { sub: 'com Líbero', cor: C.amarelo, claro: C.coral },
  oab: { sub: 'na OAB', cor: C.coral, claro: C.coral },
  estudos: { sub: 'nos estudos', cor: C.turquesa, claro: C.turquesa },
};

// Símbolo principal: espiral (tinta) que vira seta (cor de destaque). sw = espessura do traço (8 grande, 9 pequeno).
export const espiral = (px, tinta, seta, sw = 8, extra = '') => `<svg width="${px}" height="${px}" viewBox="15 -8 120 120" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${sw}" style="display:block;flex:none;${extra}"><path d="M60 62 A8 8 0 0 0 76 62 A16 16 0 0 0 44 62 A24 24 0 0 0 92 62" stroke="${tinta}"/><path d="M92 62 L92 20 M78 34 L92 18 L106 34" stroke="${seta}"/></svg>`;
// Quadro de foco: cantos de enquadramento, um ponto em foco e três pontinhos de distração.
export const foco = (px, tinta, ponto = C.amarelo, extra = '') => `<svg width="${px}" height="${px}" viewBox="0 0 120 120" fill="none" style="display:block;flex:none;${extra}"><path d="M22 44 V22 H44 M76 22 H98 V44 M98 76 V98 H76 M44 98 H22 V76" stroke="${tinta}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="58" cy="62" r="17" fill="${ponto}"/><circle cx="40" cy="38" r="4.5" fill="${C.coral}"/><circle cx="84" cy="40" r="3.5" fill="${C.turquesa}"/><circle cx="86" cy="82" r="5" fill="${C.coral}"/></svg>`;
// T marca-texto: o T de TDAH com a barra riscada em marca-texto.
export const tmarca = (px, tinta, extra = '') => `<svg width="${px}" height="${px}" viewBox="0 0 120 120" fill="none" style="display:block;flex:none;${extra}"><rect x="51" y="36" width="18" height="66" rx="3" fill="${tinta}"/><rect x="16" y="22" width="88" height="24" rx="4" transform="rotate(-6 60 34)" fill="${C.amarelo}"/><path d="M97 58 Q98.5 67.5 108 69 Q98.5 70.5 97 80 Q95.5 70.5 86 69 Q95.5 67.5 97 58Z" fill="${C.coral}"/></svg>`;

// Assinatura em linha (símbolo + "TDAH com Líbero") e em bloco (TDAH em cima, segunda linha embaixo).
export const assinatura = (px, m, { tinta, seta, sub = tinta }) => `<div style="display:flex;align-items:center;gap:${px * .5}px">${espiral(px * 1.9, tinta, seta, 9)}<div style="${D};font-size:${px}px;color:${tinta};white-space:nowrap">TDAH <span style="font-weight:600;letter-spacing:-.01em;color:${sub}">${m.sub}</span></div></div>`;
export const logo = (px, m, { tinta, seta, sub = tinta }) => `<div style="display:flex;align-items:center;gap:${px * .28}px">${espiral(px * 1.75, tinta, seta, 8)}<div><div style="${D};font-size:${px}px;line-height:.9;color:${tinta}">TDAH</div><div style="font-family:'Red Hat Display';font-weight:600;font-size:${px * .42}px;line-height:1;margin-top:${px * .08}px;color:${sub}">${m.sub}</div></div></div>`;

// Fundos de um slide para cada linha: indigo, cor (a cor da linha) e nevoa (claro).
export const fundos = m => ({
  indigo: { bg: C.indigo, tit: '#fff', txt: '#DADCF0', kick: m.cor, tinta: '#fff', seta: m.cor, sub: m.cor, dBg: C.amarelo, dFg: C.indigo, linha: 'rgba(255,255,255,.18)', num: m.cor, agua: 'rgba(255,255,255,.07)' },
  cor: { bg: m.cor, tit: C.indigo, txt: C.indigo, kick: C.indigo, tinta: C.indigo, seta: m.cor === C.amarelo ? C.coral : '#fff', sub: C.indigo, dBg: C.indigo, dFg: m.cor === C.amarelo ? C.amarelo : '#fff', linha: 'rgba(30,27,75,.22)', num: C.indigo, agua: 'rgba(30,27,75,.08)' },
  nevoa: { bg: C.nevoa, tit: C.indigo, txt: '#3A3E5C', kick: C.cinza, tinta: C.indigo, seta: m.claro, sub: C.indigo, dBg: C.amarelo, dFg: C.indigo, linha: 'rgba(30,27,75,.14)', num: C.indigo, agua: 'rgba(30,27,75,.05)' },
});
// Texto rico: **negrito** e [[destaque]] (risco de marca-texto).
export const rico = (s, f) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:700">$1</b>')
  .replace(/\[\[(.+?)\]\]/g, `<span style="background:${f.dBg};color:${f.dFg};padding:0 .14em;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`);
