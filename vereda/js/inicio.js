// Início (estante e trilhas), página de cada livro e página de trilha.
import { $, $$, esc, json, LIVROS, IX, NOTAS, RE_PAL, GRUPOS, EPOCAS, ESQUEMA, corL, titCap, lugares, capitulo, leRef, hashRef, nomeRef, textoRef, ico, TRANS } from './base.js';
import { prefs, salvaPrefs, lista, lido, itens } from './estado.js';
import { cartao } from './leitor.js';
import { verbete } from './palavra.js';

export const tracado = j => { const X = j.p.map(p => p[0]), Y = j.p.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), d = Math.max(...Y), e = Math.min(168 / (b - a || 1), 80 / (d - c || 1)), ox = (200 - (b - a) * e) / 2, oy = (110 - (d - c) * e) / 2, P = j.p.map(p => [ox + (p[0] - a) * e, oy + (d - p[1]) * e]); return `<polyline pathLength="1" points="${P.map(p => p.map(n => n.toFixed(1)).join()).join(' ')}"/>${P.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i === 0 || i === P.length - 1 ? 4.5 : 2.6}"/>`).join('')}`; };
const nLidos = l => itens['lido-' + l]?.caps?.length || 0;
export const rodape = () => `<footer class="rod"><p><b>Vereda</b> Bíblia de estudo em português.</p><nav><a href="#fontes">Fontes e licenças</a></nav></footer>`;
const DIA = [['psa', 119, 105], ['jhn', 1, 14], ['isa', 40, 31], ['mic', 6, 8], ['psa', 23, 1], ['rom', 8, 38], ['pro', 3, 5], ['mat', 5, 9], ['lam', 3, 22], ['jhn', 14, 27], ['ecc', 3, 1], ['1co', 13, 4], ['psa', 46, 1], ['jer', 29, 11], ['gal', 5, 22], ['mat', 11, 28], ['deu', 6, 4], ['jos', 1, 9], ['psa', 121, 1], ['php', 4, 6], ['heb', 11, 1]];

// ---------- estante: um lombo por livro, largura pelo número de capítulos
function estante(r) {
  const e = $('.estante', r), fi = $('.est-f', r); let modo = prefs.estante || 'grupo';
  const lombo = l => { const n = nLidos(l.id), w = 21 + Math.min(27, Math.sqrt(l.caps) * 2.9), h = 150 + (l.i * 37 % 5) * 9 + (l.n.length > 13 ? 16 : 0); return `<a class="lb ${corL(l.id)}${modo === 'lidos' && !n ? ' fraco' : ''}" href="#livro-${l.id}" data-l="${l.id}" style="--w:${w.toFixed(0)}px;--h:${h}px" aria-label="${esc(l.n)}, ${l.caps} capítulos"><span>${esc(l.n.length > 15 ? l.s : l.n)}</span>${modo === 'lidos' ? `<i style="--p:${n / l.caps * 100}%"></i>` : ''}</a>`; };
  const pin = () => {
    const G = modo === 'epoca' ? EPOCAS.map(([n, L]) => [n, L.map(x => IX[x])]) : Object.keys(GRUPOS).map(g => [g, LIVROS.filter(l => l.g === g)]);
    e.className = 'estante m-' + modo; e.innerHTML = G.map(([n, L]) => `<div class="est-g" style="--n:${L.length}"><div class="lbs">${L.map(lombo).join('')}</div><p>${esc(n === 'História da igreja' ? 'Igreja' : n)}${modo === 'lidos' ? ` <span>${L.reduce((s, l) => s + nLidos(l.id), 0)}/${L.reduce((s, l) => s + l.caps, 0)}</span>` : ''}</p></div>`).join('');
    $$('[data-mo]', r).forEach(b => b.setAttribute('aria-pressed', b.dataset.mo === modo));
  };
  const mostra = l => { fi.innerHTML = `<b>${esc(l.n)}</b> ${esc(l.tema)}`; };
  $$('[data-mo]', r).forEach(b => b.onclick = () => { modo = b.dataset.mo; salvaPrefs({ estante: modo }); pin(); });
  e.addEventListener('pointerover', x => { const a = x.target.closest('.lb'); if (a) mostra(IX[a.dataset.l]); }); e.addEventListener('focusin', x => { const a = x.target.closest('.lb'); if (a) mostra(IX[a.dataset.l]); }); pin();
}
const feitas = t => t.p.filter(([r]) => { const [l, c] = r.split('-'); return lido(l, +c); }).length;
const fita = t => `<span class="fita" aria-hidden="true">${t.p.map(([r]) => { const [l, c] = r.split('-'); return `<i class="${corL(l)}${lido(l, +c) ? ' ok' : ''}"></i>`; }).join('')}</span>`;

export async function inicio(r, { abreBusca }) {
  const dia = DIA[Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) % DIA.length], p = prefs.pos || { l: 'jhn', c: 1 }, tot = LIVROS.reduce((s, l) => s + nLidos(l.id), 0), J = await json('jornadas.json'), TR = await json('trilhas.json');
  r.innerHTML = `<section class="ini"><div class="ini-t"><h1>O que você quer ler hoje?</h1><form id="fIni" class="campo g">${ico('busca')}<label class="so-leitor" for="qIni">Buscar</label><input id="qIni" type="search" autocomplete="off" placeholder="João 3.16, graça, Belém"><button type="submit">Buscar</button></form></div>
    <a class="segue ${corL(p.l)}" href="${hashRef(p.l, p.c)}"><span>${prefs.pos ? 'Continuar' : 'Começar por'}</span><b>${IX[p.l].n} ${p.c}</b><span>${esc(titCap(p.l, p.c).join(' · '))}</span></a></section>
  <section class="est-s"><div class="est-t"><h2>A estante</h2><p class="est-f" aria-live="polite">Passe por um livro para ver do que ele trata.${tot ? ` Você já leu ${tot} de 1.189 capítulos.` : ''}</p><div class="modos" role="group" aria-label="Separar os livros">${[['grupo', 'Por tipo'], ['epoca', 'Por época'], ['lidos', 'O que já li']].map(([k, n]) => `<button type="button" data-mo="${k}">${n}</button>`).join('')}</div></div><div class="estante"></div></section>
  <section class="faixa"><div class="dupla"><div><h2>Trilhas de leitura</h2><p class="lead">Não sabe por onde começar? Siga uma sequência pronta, um capítulo por vez.</p></div><div class="filtro" id="ftr" role="group" aria-label="Separar as trilhas"></div></div><div class="trs"></div></section>
  <section class="obs-h"><a class="ob-g" href="#mapa-obra-tabernaculo"><img src="fotos/obra-tabernaculo.webp" alt=""><span><b>O tabernáculo</b>Entre na tenda do deserto, do pátio ao Santo dos Santos</span></a><a href="#mapa-obra-templo"><img src="fotos/obra-templo.webp" alt=""><span><b>O templo de Salomão</b>As colunas, o mar de bronze e os querubins</span></a><a href="#mapa-obra-arca"><img src="fotos/obra-arca.webp" alt=""><span><b>A arca de Noé</b>Suba a rampa e veja o tamanho dela</span></a></section>
  <section class="faixa demo"><div class="demo-t"><h2>Toque numa palavra</h2><p>Ela abre em grego ou hebraico, com o sentido e onde mais aparece. Vale para qualquer versículo.</p><p class="demo-v" id="demoV"></p></div><div class="demo-f" id="demoF" aria-live="polite"></div></section>
  <section class="faixa jor-h"><h2>Percursos no mapa</h2><div class="jors" id="jors"></div></section>
  <section class="dia"><p>Para hoje</p><blockquote id="vDia"></blockquote><a href="${hashRef(...dia)}">${nomeRef(...dia)}</a></section>${rodape()}`;
  estante(r); $('#fIni', r).onsubmit = e => { e.preventDefault(); const q = $('#qIni', r).value.trim(), f = leRef(q); if (f?.soLivro) location.hash = 'livro-' + f.l; else if (f) location.hash = hashRef(f.l, f.c, f.v); else abreBusca(q); };
  let ft = ''; const ts = [...new Set(TR.map(t => t.t))], pinT = () => { $('#ftr', r).innerHTML = ['', ...ts].map(t => `<button type="button" data-t="${t}" aria-pressed="${t === ft}">${t || 'Todas'}</button>`).join(''); $('.trs', r).innerHTML = TR.filter(t => !ft || t.t === ft).map(t => `<a href="#trilha-${t.id}"><b>${esc(t.n)}</b><span>${esc(t.d)}</span>${fita(t)}<small>${feitas(t) ? `${feitas(t)} de ${t.p.length} lidos` : `${t.p.length} capítulos`}</small></a>`).join(''); };
  $('#ftr', r).onclick = e => { const b = e.target.closest('[data-t]'); if (b) { ft = b.dataset.t; pinT(); } }; pinT();
  $('#jors', r).innerHTML = J.map(j => `<a href="#mapa-${j.id}"><svg viewBox="0 0 200 110" aria-hidden="true">${tracado(j)}</svg><span><b>${esc(j.n)}</b>${esc(j.d)}</span></a>`).join('');
  textoRef(prefs.ver, ...dia).then(t => { const e = $('#vDia', r); if (e) e.textContent = t; });
  const [c, o] = await Promise.all([capitulo('blj', 'jhn', 1), json('original/jhn.json')]), e = $('#demoV', r), f = $('#demoF', r); if (!e) return;
  const t = c.v[0], a = c.a[0].split(','), toks = o[0][0]; let i = 0, u = 0, h = '';
  for (const m of t.matchAll(RE_PAL)) { h += esc(t.slice(u, m.index)) + (a[i] ? `<button type="button" data-o="${a[i]}">${esc(m[0])}</button>` : esc(m[0])); u = m.index + m[0].length; i++; } e.innerHTML = h + esc(t.slice(u)) + ' <cite>João 1.1</cite>';
  const abre = async b => { const x = toks[+b.dataset.o]; $$('button', e).forEach(y => y.classList.toggle('on', y.dataset.o === b.dataset.o)); const v = await verbete(x[2]), D = (await json('destaques.json')).find(d => d[0] === x[2]); f.innerHTML = `<p class="gr" lang="grc">${esc(x[0].replace(/[.,·;]/g, ''))}</p><p class="tr">${esc(TRANS(x[1]))}</p><p class="sent">${esc(D ? D[1] : v.r.slice(0, 3).map(y => y[0]).join(', '))}</p>${D ? `<p>${esc(D[2])}</p>` : ''}<a href="#palavra-${x[2]}">Abrir a ficha completa</a>`; f.classList.remove('entra'); void f.offsetWidth; f.classList.add('entra'); };
  e.onclick = q => { const b = q.target.closest('button'); if (b) abre(b); }; const b0 = $$('button', e).find(b => toks[+b.dataset.o][2] === 'G3056'); if (b0) abre(b0);
}

// ---------- livro: partes, capítulos com assunto, contexto, lugares e anotações
export async function livro(r, id) {
  const l = IX[id] || IX.jhn, ns = NOTAS.filter(n => n.l === l.id), meus = [...lista('n'), ...lista('m'), ...lista('f')].filter(x => x.l === l.id), n = nLidos(l.id), an = LIVROS[l.i - 1], px = LIVROS[l.i + 1], prox = Array.from({ length: l.caps }, (_, i) => i + 1).find(c => !lido(l.id, c)) || 1;
  r.innerHTML = `<div class="liv ${corL(l.id)}"><header><p><a href="#inicio">Estante</a> / ${esc(l.g)}</p><h1>${esc(l.n)}</h1><p class="lead">${esc(l.tema)}</p><p class="atalhos"><a class="btn-b" href="${hashRef(l.id, prox)}">${n ? 'Continuar no capítulo ' + prox : 'Ler o capítulo 1'}</a></p><dl><div><dt>Quando</dt><dd>${esc(l.data)}</dd></div><div><dt>Onde</dt><dd>${esc(l.onde)}</dd></div><div><dt>Autoria</dt><dd>${esc(l.autor)}</dd></div><div><dt>Lidos</dt><dd>${n} de ${l.caps}</dd></div></dl></header>
  <div class="liv-c"><section class="partes"><nav class="liv-n" aria-label="Partes do livro">${ESQUEMA[l.id].map((p, i) => `<button type="button" data-i="${i}">${esc(p[2])}</button>`).join('')}</nav>${ESQUEMA[l.id].map((p, i) => `<section id="parte-${i}"><h2>${esc(p[2])} <span>${p[0] === p[1] ? 'capítulo ' + p[0] : `capítulos ${p[0]} a ${p[1]}`}</span></h2><ol>${Array.from({ length: p[1] - p[0] + 1 }, (_, k) => p[0] + k).map(c => { const t = titCap(l.id, c); return `<li class="${lido(l.id, c) ? 'ok' : ''}"><a href="${hashRef(l.id, c)}"><b>${c}</b><span>${esc(t[0] || '')}${t.length > 1 ? `<small>${esc(t.slice(1).join(' · '))}</small>` : ''}</span></a></li>`; }).join('')}</ol></section>`).join('')}</section>
  <aside>${meus.length ? `<section><h2>Suas anotações</h2><p>${meus.length} ${meus.length === 1 ? 'marca' : 'marcas'} neste livro. <a href="#estudos">Ver em Estudos</a></p></section>` : ''}<section id="livLug" hidden><h2>Lugares mais citados</h2><ul class="lugs"></ul></section>${ns.length ? `<section><h2>Por trás do texto</h2>${ns.slice(0, 4).map(x => cartao(x, true)).join('')}</section>` : ''}</aside></div>
  <nav class="liv-p">${an ? `<a href="#livro-${an.id}">${ico('esq')}${an.n}</a>` : '<span></span>'}${px ? `<a href="#livro-${px.id}">${px.n}${ico('dir')}</a>` : ''}</nav></div>`;
  $$('[data-i]', r).forEach(b => b.onclick = () => $('#parte-' + b.dataset.i, r).scrollIntoView({ behavior: 'smooth' })); if (ESQUEMA[l.id].length < 3) $('.liv-n', r).remove();
  const X = await lugares(), a = l.i * 1e6, L = X.map(x => [x, x.vs.filter(v => v > a && v < a + 1e6).length]).filter(x => x[1]).sort((p, q) => q[1] - p[1]).slice(0, 7), s = $('#livLug', r); if (L.length && s) { s.hidden = false; $('ul', s).innerHTML = L.map(([x, k]) => `<li><a href="#mapa-${x.id}">${ico('alfinete')}<b>${esc(x.n)}</b><span>${esc(x.tipo)}</span><i>${k}</i></a></li>`).join(''); }
}

export async function trilha(r, id) {
  const TR = await json('trilhas.json'), t = TR.find(x => x.id === id) || TR[0], n = feitas(t); let at = false; salvaPrefs({ trilha: t.id });
  r.innerHTML = `<div class="tri"><header><p><a href="#inicio">Trilhas</a> / ${esc(t.t)}</p><h1>${esc(t.n)}</h1><p class="lead">${esc(t.d)}. ${n ? `Você leu ${n} de ${t.p.length}.` : `São ${t.p.length} capítulos, no seu ritmo.`}</p></header><ol>${t.p.map(([ref, x], i) => { const [l, c] = ref.split('-'), ok = lido(l, +c), vez = !ok && !at; if (vez) at = true; return `<li class="${corL(l)}${ok ? ' ok' : ''}${vez ? ' vez' : ''}"><i>${ok ? ico('ok') : i + 1}</i><a href="${hashRef(l, +c)}"><b>${IX[l].n} ${c}</b><span>${esc(x)}</span><small>${esc(titCap(l, +c).join(' · '))}</small>${vez ? '<em>Ler agora</em>' : ''}</a></li>`; }).join('')}</ol><section class="tri-o"><h2>Outras trilhas</h2>${TR.filter(x => x !== t).slice(0, 5).map(x => `<a href="#trilha-${x.id}">${esc(x.n)}</a>`).join('')}</section></div>`;
}
