// Ficha da palavra original e página de vocabulário.
import { $, $$, esc, json, IX, LIVROS, DESTAQUES, deCod, hashRef, siglaRef, textoRef, semAcento, ico, TRANS } from './base.js';
import { prefs } from './estado.js';
import { SENTIDO_VERBO } from './morfo.js';
const balde = k => k[0] + Math.floor(+k.slice(1) / 500);
export const verbete = async k => (await json(`lexico/${balde(k)}.json`)).find(x => x.k === k);
const ocorre = e => { let a = 0; return e.o.map(d => a += d); };
const lingua = k => k[0] === 'G' ? 'lang="grc"' : 'lang="hbo" dir="rtl"';
const PREF = /^(\d+\w*\)?\.?\)?|\(\w+\))\s*/;

export async function fichaPalavra(p, k, { forma, morfo, pt, l } = {}) {
  const e = k && await verbete(k).catch(() => null), dq = DESTAQUES[k];
  if (!e) { p.innerHTML = `<div class="pal-t"><p class="gr" ${lingua(k || 'H')}>${esc(forma?.[0] || '')}</p></div><p>Sem verbete para esta palavra.</p>`; return; }
  const oc = ocorre(e), tot = e.r.reduce((s, x) => s + x[1], 0) || 1, mx = e.r[0]?.[1] || 1, vb = Object.keys(SENTIDO_VERBO).find(x => new RegExp(`\\b${x}\\b`).test(morfo || ''));
  const porLiv = {}; oc.forEach(c => { const i = Math.floor(c / 1e6); porLiv[i] = (porLiv[i] || 0) + 1; }); const topo = Object.entries(porLiv).sort((a, b) => b[1] - a[1]), mL = topo[0]?.[1] || 1;
  p.innerHTML = `<div class="pal-t"><p class="gr" ${lingua(k)}>${esc(e.l)}</p><div><p class="tr">${esc(TRANS(e.t))}</p><p class="cod">${k[0] === 'G' ? 'Grego' : 'Hebraico ou aramaico'}, Strong ${k}</p></div></div>
    <p class="sent">${esc(dq ? dq[1] : e.g)}</p>${dq ? `<p class="dq">${esc(dq[2])}</p>` : ''}
    ${forma ? `<div class="forma"><h3>Neste versículo</h3><p><b ${lingua(k)}>${esc(forma[0])}</b> <i>${esc(TRANS(forma[1]))}</i>${forma[4] ? `, traduzida por <mark>${esc(forma[4])}</mark>` : ''}</p>${morfo ? `<p class="mo">${esc(morfo[0].toUpperCase() + morfo.slice(1))}.${vb ? ` <span>${vb[0].toUpperCase() + vb.slice(1)}: ${SENTIDO_VERBO[vb]}.</span>` : ''}</p>` : ''}${forma[5] ? `<p class="mo">${forma[5] === 1 ? 'Presente no texto bizantino e no Textus Receptus, ausente nas edições críticas.' : 'Presente nas edições críticas, ausente no Textus Receptus.'}</p>` : ''}</div>` : ''}
    ${e.r.length ? `<h3>Como foi traduzida</h3><ul class="barras">${e.r.map(([w, n]) => `<li><span>${esc(w)}</span><i style="--p:${n / mx * 100}%"></i><b>${n}</b></li>`).join('')}</ul><p class="peq">Contagem automática na Bíblia Livre e na Portuguesa Mundial.</p>` : ''}
    ${e.s.length ? `<details><summary>Sentidos no dicionário</summary><ul class="sent-l">${e.s.map(s => { const m = PREF.exec(s), n = m ? (m[1].match(/[a-z]|\d+/g) || []).length : 1; return `<li style="--n:${Math.min(3, n - 1)}">${esc(m ? s.slice(m[0].length) : s)}</li>`; }).join('')}</ul><p class="peq">Traduzido do inglês por máquina. Pode ter erros.</p></details>` : ''}
    <h3>${e.q === 1 ? 'Aparece em 1 versículo' : `Aparece em ${e.q.toLocaleString('pt-BR')} versículos`}</h3><div class="dist">${topo.slice(0, 12).map(([i, n]) => `<button type="button" data-li="${i}" title="${LIVROS[i].n}: ${n}"><i style="--p:${Math.max(6, n / mL * 100)}%"></i>${LIVROS[i].s}</button>`).join('')}</div><div class="ocor"></div>`;
  const oe = $('.ocor', p); let lst = oc, n = 0;
  const mais = async () => { const f = lst.slice(n, n + 8); n += 8; $('.mais', oe)?.remove(); const T = await Promise.all(f.map(async c => { const d = deCod(c); return { d, t: await textoRef(prefs.ver, d.l, d.c, d.v).catch(() => '') }; })); if (!oe.isConnected) return; oe.insertAdjacentHTML('beforeend', T.map(({ d, t }) => `<a class="cp" href="${hashRef(d.l, d.c, d.v)}"><b>${siglaRef(d.l, d.c, d.v)}</b><p>${destaca(t, e.r)}</p></a>`).join('') + (n < lst.length ? '<button type="button" class="btn-c mais">Mostrar mais</button>' : '')); $('.mais', oe)?.addEventListener('click', mais); };
  $$('[data-li]', p).forEach(b => b.onclick = () => { const on = b.classList.contains('on'); $$('[data-li]', p).forEach(x => x.classList.remove('on')); if (!on) b.classList.add('on'); lst = on ? oc : oc.filter(c => Math.floor(c / 1e6) === +b.dataset.li); n = 0; oe.innerHTML = ''; mais(); }); mais();
}
const destaca = (t, r) => { const s = new Set(r.map(x => x[0])); return t.split(/([\p{L}\p{M}]+(?:[-’'][\p{L}\p{M}]+)*)/u).map(x => s.has(x.toLowerCase()) ? `<mark>${esc(x)}</mark>` : esc(x)).join(''); };
export function semTraducao(p, w, toks, abre) {
  p.innerHTML = `<div class="vazio"><h2>${esc(w)}</h2><p>Esta palavra não corresponde sozinha a uma palavra do original: costuma ser artigo, preposição ou ajuste do português. Veja as palavras do versículo:</p></div><div class="ows">${(toks || []).map((o, i) => `<button type="button" data-i="${i}"><b ${lingua(o[2] || 'H')}>${esc(o[0])}</b><span>${esc(o[4] || TRANS(o[1]))}</span></button>`).join('')}</div>`;
  $$('[data-i]', p).forEach(b => b.onclick = () => abre(+b.dataset.i));
}

// ---------- página Palavras
const TEMAS = [['Deus', ['H0430', 'H3068', 'G2316', 'G2962', 'H4899', 'G5547']], ['Amor e aliança', ['H2617', 'G0026', 'G5368', 'H1285', 'G5485', 'G2842']], ['Vida e pessoa', ['H7307', 'H5315', 'H3820', 'G4151', 'G5590', 'G4561', 'G2222']], ['Justiça e pecado', ['H6666', 'H4941', 'G1343', 'G0266', 'H3722', 'G3341']], ['Fé e caminho', ['H0539', 'G4102', 'H7725', 'H8451', 'H8085', 'G1680']], ['Paz e começo', ['H7965', 'G1515', 'H7225', 'H1254', 'G3056', 'H1892']]];
export async function abrePalavras(raiz, k) {
  const ix = await json('lexico-indice.json'), porK = new Map(ix.map(x => [x[0], x])); let at = k && porK.has(k) ? k : 'H2617';
  raiz.innerHTML = `<div class="pag voc"><section class="voc-e"><h1>Palavras do original</h1><p class="lead">Procure em português, em hebraico, em grego, pela transliteração ou pelo número Strong.</p><label class="campo">${ico('busca')}<span class="so-leitor">Procurar palavra</span><input id="qPal" type="search" autocomplete="off" placeholder="graça, shalom, logos, H2617"></label><div class="filtro" role="group" aria-label="Língua">${[['', 'Todas'], ['H', 'Hebraico e aramaico'], ['G', 'Grego']].map(([k, n]) => `<button type="button" data-lg="${k}" aria-pressed="${!k}">${n}</button>`).join('')}</div><div id="resPal"></div></section><aside class="painel solto" aria-label="Ficha da palavra"></aside></div>`;
  const res = $('#resPal', raiz), pn = $('.painel', raiz), item = x => `<button type="button" class="vb${x[0] === at ? ' on' : ''}" data-k="${x[0]}"><b ${lingua(x[0])}>${esc(x[1])}</b><span><i>${esc(TRANS(x[2]))}</i>${esc(DESTAQUES[x[0]]?.[1] || x[3])}</span></button>`;
  const abre = async (q, rola) => { at = q; $$('.vb', res).forEach(b => b.classList.toggle('on', b.dataset.k === q)); await fichaPalavra(pn, q); if (rola && innerWidth < 1000) pn.scrollIntoView({ behavior: 'smooth' }); else pn.scrollTop = 0; };
  let lg = ''; $$('[data-lg]', raiz).forEach(b => b.onclick = () => { lg = b.dataset.lg; $$('[data-lg]', raiz).forEach(x => x.setAttribute('aria-pressed', x === b)); busca($('#qPal', raiz).value); });
  const temas = () => { res.innerHTML = TEMAS.map(([n, L]) => [n, L.filter(k => !lg || k[0] === lg)]).filter(x => x[1].length).map(([n, L]) => `<h2>${n}</h2><div class="vbs">${L.filter(x => porK.has(x)).map(x => item(porK.get(x))).join('')}</div>`).join(''); };
  const busca = q => { const s = semAcento(q.trim()), cru = q.trim(); if (!s) return temas(); const sem = t => semAcento(t).replace(/[^a-z]/g, ''), st = sem(s);
    const L = []; for (const x of ix) { let p = 0; if (lg && x[0][0] !== lg) continue; if (x[0].toLowerCase() === s || x[0].toLowerCase() === s.replace(/^([gh])(\d+)$/, (_, a, b) => a + b.padStart(4, '0'))) p = 1e6; else if (semAcento(x[1]).replace(/[\u0591-\u05c7]/g, '') === semAcento(cru).replace(/[\u0591-\u05c7]/g, '')) p = 9e5; else if (st.length > 1 && sem(x[2]) === st) p = 8e5; else { const i = x[4].findIndex(w => semAcento(w) === s); if (i >= 0) p = 5e5 / (i + 1) + Math.min(x[5], 4000) * 20; else if (s.length > 2 && x[4].some(w => semAcento(w).startsWith(s))) p = 1e4 + Math.min(x[5], 4000); else if (s.length > 2 && semAcento(x[3]).includes(s)) p = 5e3 + Math.min(x[5], 4000); else if (st.length > 2 && sem(x[2]).startsWith(st)) p = 6e3; } if (p) L.push([p, x]); }
    L.sort((a, b) => b[0] - a[0]); res.innerHTML = L.length ? `<h2>${L.length > 40 ? 'Os 40 mais próximos' : L.length === 1 ? '1 resultado' : L.length + ' resultados'}</h2><div class="vbs">${L.slice(0, 40).map(x => item(x[1])).join('')}</div>` : '<p class="vazio">Nenhuma palavra com esse termo. Tente a forma de dicionário: amar, em vez de amou.</p>'; };
  res.onclick = e => { const b = e.target.closest('[data-k]'); if (b) abre(b.dataset.k, true); }; let t; $('#qPal', raiz).oninput = e => { clearTimeout(t); t = setTimeout(() => busca(e.target.value), 140); }; temas(); abre(at, !!k);
}
