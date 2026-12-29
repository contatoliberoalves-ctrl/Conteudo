// Ficha da palavra original e página de vocabulário.
import { $, $$, esc, json, IX, LIVROS, DESTAQUES, deCod, deHash, hashRef, siglaRef, textoRef, semAcento, ico, TRANS } from './base.js';
import { prefs } from './estado.js';
import { SENTIDO_VERBO } from './morfo.js';
import { DESTAQUE_DIA, FAMILIAS, NOMES, EXPR, PESSOAS, HEB, GRE } from './vocab.js';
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
  p.innerHTML = `<div class="fp-a"><div class="pal-t"><p class="gr" ${lingua(k)}>${esc(e.l.split(',')[0])}</p><div><p class="tr">${esc(TRANS(e.t))}</p><p class="cod">${k[0] === 'G' ? 'Grego' : 'Hebraico ou aramaico'}, Strong ${k}</p></div></div>
    <p class="sent">${esc(dq ? dq[1] : e.g)}</p>${dq ? `<p class="dq">${esc(dq[2])}</p>` : ''}
    ${forma ? `<div class="forma"><h3>Neste versículo</h3><p><b ${lingua(k)}>${esc(forma[0])}</b> <i>${esc(TRANS(forma[1]))}</i>${forma[4] ? `, traduzida por <mark>${esc(forma[4])}</mark>` : ''}</p>${morfo ? `<p class="mo">${esc(morfo[0].toUpperCase() + morfo.slice(1))}.${vb ? ` <span>${vb[0].toUpperCase() + vb.slice(1)}: ${SENTIDO_VERBO[vb]}.</span>` : ''}</p>` : ''}${forma[5] ? `<p class="mo">${forma[5] === 1 ? 'Presente no texto bizantino e no Textus Receptus, ausente nas edições críticas.' : 'Presente nas edições críticas, ausente no Textus Receptus.'}</p>` : ''}</div>` : ''}
    ${e.r.length ? `<h3>Como foi traduzida</h3><ul class="barras">${e.r.map(([w, n]) => `<li><span>${esc(w)}</span><i style="--p:${n / mx * 100}%"></i><b>${n}</b></li>`).join('')}</ul><p class="peq">Contagem automática na Bíblia Livre e na Portuguesa Mundial.</p>` : ''}
    ${e.s.length ? `<details><summary>Sentidos no dicionário</summary><ul class="sent-l">${e.s.map(s => { const m = PREF.exec(s), n = m ? (m[1].match(/[a-z]|\d+/g) || []).length : 1; return `<li style="--n:${Math.min(3, n - 1)}">${esc(m ? s.slice(m[0].length) : s)}</li>`; }).join('')}</ul><p class="peq">Traduzido do inglês por máquina. Pode ter erros.</p></details>` : ''}
    </div><div class="fp-b"><h3>${e.q === 1 ? 'Aparece em 1 versículo' : `Aparece em ${e.q.toLocaleString('pt-BR')} versículos`}</h3><div class="dist">${topo.slice(0, 12).map(([i, n]) => `<button type="button" data-li="${i}" title="${LIVROS[i].n}: ${n}"><i style="--p:${Math.max(6, n / mL * 100)}%"></i>${LIVROS[i].s}</button>`).join('')}</div><div class="ocor"></div></div>`;
  const oe = $('.ocor', p); let lst = oc, n = 0;
  const mais = async () => { const f = lst.slice(n, n + 8); n += 8; $('.mais', oe)?.remove(); const T = await Promise.all(f.map(async c => { const d = deCod(c); return { d, t: await textoRef(prefs.ver, d.l, d.c, d.v).catch(() => '') }; })); if (!oe.isConnected) return; oe.insertAdjacentHTML('beforeend', T.map(({ d, t }) => `<a class="cp" href="${hashRef(d.l, d.c, d.v)}"><b>${siglaRef(d.l, d.c, d.v)}</b><p>${destaca(t, e.r)}</p></a>`).join('') + (n < lst.length ? '<button type="button" class="btn-c mais">Mostrar mais</button>' : '')); $('.mais', oe)?.addEventListener('click', mais); };
  $$('[data-li]', p).forEach(b => b.onclick = () => { const on = b.classList.contains('on'); $$('[data-li]', p).forEach(x => x.classList.remove('on')); if (!on) b.classList.add('on'); lst = on ? oc : oc.filter(c => Math.floor(c / 1e6) === +b.dataset.li); n = 0; oe.innerHTML = ''; mais(); }); mais();
}
const destaca = (t, r) => { const s = new Set(r.map(x => x[0])); return t.split(/([\p{L}\p{M}]+(?:[-’'][\p{L}\p{M}]+)*)/u).map(x => s.has(x.toLowerCase()) ? `<mark>${esc(x)}</mark>` : esc(x)).join(''); };
export function semTraducao(p, w, toks, abre) {
  p.innerHTML = `<div class="vazio"><h2>${esc(w)}</h2><p>Esta palavra não corresponde sozinha a uma palavra do original: costuma ser artigo, preposição ou ajuste do português. Veja as palavras do versículo:</p></div><div class="ows">${(toks || []).map((o, i) => `<button type="button" data-i="${i}"><b ${lingua(o[2] || 'H')}>${esc(o[0])}</b><span>${esc(o[4] || TRANS(o[1]))}</span></button>`).join('')}</div>`;
  $$('[data-i]', p).forEach(b => b.onclick = () => abre(+b.dataset.i));
}

// ---------- página de uma palavra
async function pagina(r, k) {
  const ix = await json('lexico-indice.json'), at = ix.find(x => x[0] === k), fam = FAMILIAS.find(f => f[2].some(x => x[0] === k)), viz = fam ? fam[2].map(x => x[0]).filter(x => x !== k) : [], porK = new Map(ix.map(x => [x[0], x])), pes = PESSOAS.find(p => p[5] === k) || NOMES.find(p => p[5] === k);
  r.innerHTML = `<div class="pag fp"><p class="mig"><a href="#palavras">Palavras</a> / ${k[0] === 'G' ? 'Grego' : 'Hebraico'}</p><div class="fp-f"></div>${pes ? `<p class="fp-n">${esc(pes[3])} <a href="#ler-${pes[4]}">${siglaRef(...Object.values(deHash(pes[4])))}</a></p>` : ''}${viz.length ? `<section class="fp-v"><h2>Da mesma conversa: ${esc(fam[0].toLowerCase())}</h2><div class="fam-l">${viz.map(x => porK.get(x)).filter(Boolean).map(x => linha(x, fam[2].find(y => y[0] === x[0])[1])).join('')}</div></section>` : ''}</div>`;
  if (!at) { $('.fp-f', r).innerHTML = '<p class="vazio">Não achei essa palavra.</p>'; return; } await fichaPalavra($('.fp-f', r), k);
}
const linha = (x, t) => `<a class="gl" href="#palavra-${x[0]}"><b ${x[0][0] === 'G' ? 'lang="grc"' : 'lang="hbo"'}>${esc(x[1].split(',')[0])}</b><i>${esc(TRANS(x[2]))}</i><span>${esc(t || DESTAQUES[x[0]]?.[1] || x[3])}</span></a>`;
const rf = x => siglaRef(...Object.values(deHash(x)));

// ---------- página Palavras
let col = 'fam';
export async function abrePalavras(raiz, k) {
  if (k) return pagina(raiz, k);
  const ix = await json('lexico-indice.json'), porK = new Map(ix.map(x => [x[0], x])), dk = DESTAQUE_DIA[Math.floor(Date.now() / 864e5) % DESTAQUE_DIA.length], d = porK.get(dk), D = DESTAQUES[dk];
  raiz.innerHTML = `<div class="voc"><section class="voc-h"><a href="#palavra-${dk}"><span class="voc-o" ${dk[0] === 'G' ? 'lang="grc"' : 'lang="hbo"'}>${[...new Intl.Segmenter('he', { granularity: 'grapheme' }).segment(d[1].split(',')[0])].map((g, i) => dk[0] === 'G' ? `<span style="--i:${i}">${esc(g.segment)}</span>` : esc(g.segment)).join('')}</span></a><div><p class="tr">${esc(TRANS(d[2]))}</p><h1>${esc(D[1][0].toUpperCase() + D[1].slice(1))}</h1><p class="lead">${esc(D[2])}</p><p><a class="lk" href="#palavra-${dk}">Ver onde aparece</a></p></div></section>
  <section class="voc-b"><label class="campo">${ico('busca')}<span class="so-leitor">Procurar palavra</span><input id="qPal" type="search" autocomplete="off" placeholder="Procure em português, hebraico ou grego: graça, shalom, logos"></label><div class="filtro" id="lgs" role="group" aria-label="Língua" hidden>${[['', 'As duas línguas'], ['H', 'Hebraico'], ['G', 'Grego']].map(([k, n]) => `<button type="button" data-lg="${k}" aria-pressed="${!k}">${n}</button>`).join('')}</div><div id="resPal"></div></section>
  <section class="voc-c"><div class="abas" role="tablist">${[['fam', 'Famílias de sentido'], ['nom', 'Nomes de Deus'], ['exp', 'Expressões guardadas'], ['pes', 'Nomes que contam histórias'], ['alf', 'Os alfabetos']].map(([k, n]) => `<button type="button" role="tab" data-c="${k}">${n}</button>`).join('')}</div><div id="col"></div></section></div>`;
  const res = $('#resPal', raiz), cc = $('#col', raiz), bc = $('.voc-c', raiz); let lg = '';
  const COL = {
    fam: () => `<div class="fams">${FAMILIAS.map(([n, s, L]) => `<section><h2>${n}</h2><p>${s}</p><div class="fam-l">${L.filter(x => porK.has(x[0])).map(x => linha(porK.get(x[0]), x[1])).join('')}</div></section>`).join('')}</div>`,
    nom: () => `<ol class="nomes">${NOMES.map(([o, t, s, x, r, k]) => `<li><p class="no-o" lang="${/[\u0590-\u05ff]/.test(o) ? 'hbo' : 'grc'}">${o}</p><div><h2>${s}</h2><p class="tr">${t}</p><p>${x}</p><p class="ac"><a href="#ler-${r}">Ler ${rf(r)}</a>${k ? `<a href="#palavra-${k}">Ver a palavra</a>` : ''}</p></div></li>`).join('')}</ol>`,
    exp: () => `<p class="lead col-i">Os autores escreveram em grego, mas deixaram estas palavras como foram ouvidas.</p><div class="exprs">${EXPR.map(([n, l, s, x, r, k]) => `<article><h2>${n}</h2><p class="ex-s">${s}</p><p>${x}</p><p class="ac"><span>${l[0].toUpperCase() + l.slice(1)}</span><a href="#ler-${r}">${rf(r)}</a><a href="#palavra-${k}">Ver a palavra</a></p></article>`).join('')}</div>`,
    pes: () => `<div class="pess">${PESSOAS.map(([n, o, s, x, r, k]) => `<a href="#palavra-${k}"><b lang="${k[0] === 'G' ? 'grc' : 'hbo'}">${o}</b><h2>${n}</h2><p class="ex-s">${s}</p><p>${x} <span>${rf(r)}</span></p></a>`).join('')}</div>`,
    alf: () => `<div class="alf"><div class="alf-g"><p class="alf-l"></p><div class="alf-t"></div></div><div>${[['h', 'Hebraico, lido da direita para a esquerda', HEB], ['g', 'Grego', GRE]].map(([k, n, A]) => `<h2>${n}</h2><div class="alf-c" ${k === 'h' ? 'dir="rtl"' : ''}>${A.split(';').map((x, i) => `<button type="button" data-al="${k}-${i}" lang="${k === 'h' ? 'hbo' : 'grc'}">${k === 'h' ? x[0] : x.slice(0, 3)}</button>`).join('')}</div>`).join('')}</div></div>` };
  const letra = q => { const [k, i] = q.split('-'), x = (k === 'h' ? HEB : GRE).split(';')[i].split('|'), n = k === 'h' ? [x[0][0], x[0].slice(2)] : [x[0].slice(0, 3), x[0].slice(4)], pt = x[3].split(' '); $('.alf-l', cc).innerHTML = `<span class="entra" lang="${k === 'h' ? 'hbo' : 'grc'}">${n[0]}</span>`; $('.alf-t', cc).innerHTML = `<h2>${n[1][0].toUpperCase() + n[1].slice(1)}</h2><p>Som: ${x[2]}.</p>${x[1] ? `<p>O desenho antigo lembrava: ${x[1]}.</p>` : ''}<p class="alf-p"><b lang="${k === 'h' ? 'hbo' : 'grc'}">${pt[0]}</b> ${pt.slice(1).join(' ')}</p>`; $$('[data-al]', cc).forEach(b => b.setAttribute('aria-pressed', b.dataset.al === q)); };
  const poe = c => { col = c; $$('[data-c]', raiz).forEach(b => b.setAttribute('aria-selected', b.dataset.c === c)); cc.innerHTML = COL[c](); cc.className = 'entra'; if (c === 'alf') { $$('[data-al]', cc).forEach(b => b.onclick = () => letra(b.dataset.al)); letra('h-0'); } };
  $$('[data-c]', raiz).forEach(b => b.onclick = () => { cc.className = ''; void cc.offsetWidth; poe(b.dataset.c); }); poe(col);
  $$('[data-lg]', raiz).forEach(b => b.onclick = () => { lg = b.dataset.lg; $$('[data-lg]', raiz).forEach(x => x.setAttribute('aria-pressed', x === b)); busca($('#qPal', raiz).value); });
  const busca = q => { const s = semAcento(q.trim()), cru = q.trim(); bc.hidden = !!s; $('#lgs', raiz).hidden = !s; if (!s) return res.innerHTML = ''; const sem = t => semAcento(t).replace(/[^a-z]/g, ''), st = sem(s);
    const L = []; for (const x of ix) { let p = 0; if (lg && x[0][0] !== lg) continue; if (x[0].toLowerCase() === s || x[0].toLowerCase() === s.replace(/^([gh])(\d+)$/, (_, a, b) => a + b.padStart(4, '0'))) p = 1e6; else if (semAcento(x[1]).replace(/[\u0591-\u05c7]/g, '') === semAcento(cru).replace(/[\u0591-\u05c7]/g, '')) p = 9e5; else if (st.length > 1 && sem(x[2]) === st) p = 8e5; else { const i = x[4].findIndex(w => semAcento(w) === s); if (i >= 0) p = 5e5 / (i + 1) + Math.min(x[5], 4000) * 20; else if (s.length > 2 && x[4].some(w => semAcento(w).startsWith(s))) p = 1e4 + Math.min(x[5], 4000); else if (s.length > 2 && semAcento(x[3]).includes(s)) p = 5e3 + Math.min(x[5], 4000); else if (st.length > 2 && sem(x[2]).startsWith(st)) p = 6e3; } if (p) L.push([p, x]); }
    L.sort((a, b) => b[0] - a[0]); res.innerHTML = L.length ? `<p class="peq">${L.length > 40 ? 'Os 40 mais próximos' : L.length === 1 ? '1 resultado' : L.length + ' resultados'}</p><div class="fam-l">${L.slice(0, 40).map(x => linha(x[1])).join('')}</div>` : '<p class="vazio">Nenhuma palavra com esse termo. Tente a forma de dicionário: amar, em vez de amou.</p>'; };
  let t; $('#qPal', raiz).oninput = e => { clearTimeout(t); t = setTimeout(() => busca(e.target.value), 140); };
}
