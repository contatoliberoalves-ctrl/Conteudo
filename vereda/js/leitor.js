// Leitura: texto, interlinear, paralelo e modo histórico; grifos, notas e painel de estudo.
import { $, $$, esc, json, LIVROS, IX, VERSOES, RE_PAL, NOTAS, DESTAQUES, ESQUEMA, TITULOS, PARAG, titCap, parteDe, lugares, cod, deCod, nomeRef, siglaRef, hashRef, limpo, capitulo, textoRef, copiar, aviso, semAcento, foto, credito, ico, TRANS, reduz } from './base.js';
import { itens, prefs, salvaPrefs, lista, salva, apaga, restaura, lido, marcaLido, aoMudar } from './estado.js';
import { fichaPalavra, semTraducao } from './palavra.js';
import { morfo } from './morfo.js';
import { gravuras, img, abreImagem } from './arte.js';

const CORES = ['amarelo', 'verde', 'azul', 'rosa', 'laranja'];
export const SENT = { amarelo: 'Promessa', verde: 'Prática', azul: 'Quem é Deus', rosa: 'Dúvida', laranja: 'Contexto' };
export const sentidos = () => ({ ...SENT, ...(itens.cores?.nomes || {}) });
const TIPO = { arqueologia: 'Arqueologia', cotidiano: 'Vida cotidiana', contexto: 'Contexto', geografia: 'Geografia' };
let GV = [], P, el, cap, orig, sel = null, aba = 'cap', geo = [], obs, ger = 0, palAt = null;
export const atual = () => P;

export async function abreLeitor(raiz, pos) {
  el = raiz; const g = ++ger; P = { l: pos.l, c: pos.c }; sel = null; palAt = null;
  if (VERSOES[prefs.ver].nt && !IX[P.l].nt) { prefs.ver = 'blj'; aviso('Essa versão só tem o Novo Testamento. Abri na Bíblia Livre.'); }
  salvaPrefs({ pos: { l: P.l, c: P.c }, rec: [[P.l, P.c], ...(prefs.rec || []).filter(r => r[0] !== P.l || r[1] !== P.c)].slice(0, 6) });
  const ver2 = VERSOES[prefs.ver2].nt && !IX[P.l].nt ? 'nbv' : prefs.ver2, L = IX[P.l];
  if (!$('.leitor', el)) el.innerHTML = '<div class="leitor"><nav class="indice" aria-label="Capítulos do livro"></nav><div class="barra"></div><article class="folha"></article><aside class="painel" aria-label="Estudo"></aside><div class="acoes" role="toolbar" aria-label="Versículo escolhido"></div></div>';
  let a, b, o;
  try { [a, o, b, GV] = await Promise.all([capitulo(prefs.ver, P.l, P.c), json(`original/${P.l}.json`), prefs.modo === 'paralelo' ? capitulo(ver2, P.l, P.c) : null, gravuras().catch(() => [])]); }
  catch { $('.folha', el).innerHTML = '<p class="vazio">Não consegui carregar este capítulo. Confira a conexão e tente de novo.</p>'; return; }
  if (g !== ger) return; cap = a; orig = o[P.c - 1] || []; if (prefs.modo === 'interlinear' && !GL) { GL = new Map((await json('lexico-indice.json').catch(() => [])).map(x => [x[0], x[3].split(',')[0]])); if (g !== ger) return; }
  indice(); barra(); pinta(b, ver2); painel(); acoes(); geo = [];
  lugares().then(X => { if (g !== ger) return; const k0 = L.i * 1e6 + P.c * 1e3; geo = X.map(x => ({ x, vs: x.vs.filter(v => v >= k0 && v < k0 + 1000).map(v => v % 1000) })).filter(x => x.vs.length).sort((p, q) => p.vs[0] - q.vs[0]); marcaLugares(); if (aba === 'cap' || prefs.modo === 'historica') painel(); });
  if (pos.v) { const e = verso(pos.v); if (e) { requestAnimationFrame(() => e.scrollIntoView({ block: 'center', behavior: 'instant' })); escolhe(pos.v, null, true); e.classList.add('chega'); } } else scrollTo({ top: 0, behavior: 'instant' });
  const px = viz(1); if (px) json(`biblia/${prefs.ver}/${px.l}.json`).catch(() => { });
}
const viz = d => { let { l, c } = P, i = IX[l].i; c += d; if (c < 1) { if (!i) return null; i--; c = LIVROS[i].caps; } else if (c > IX[l].caps) { if (i > 64) return null; i++; c = 1; } return { l: LIVROS[i].id, c }; };
const verso = v => $(`.v[data-v="${v}"]`, el);

// índice do livro ao lado do texto: partes e capítulos com o assunto
function indice() {
  const L = IX[P.l], n = $('.indice', el), ab = prefs.indice ?? innerWidth >= 1500; $('.leitor', el).classList.toggle('com-ind', ab);
  if (n.dataset.l !== P.l) { n.dataset.l = P.l; n.innerHTML = `<a class="ind-l" href="#livro-${P.l}"><b>${esc(L.n)}</b><span>Sobre o livro</span></a>${ESQUEMA[P.l].map(p => `<h3>${esc(p[2])}</h3><ol>${Array.from({ length: p[1] - p[0] + 1 }, (_, k) => p[0] + k).map(c => `<li><a href="${hashRef(P.l, c)}" data-c="${c}"><b>${c}</b><span>${esc(titCap(P.l, c)[0] || '')}</span></a></li>`).join('')}</ol>`).join('')}`; }
  $$('[data-c]', n).forEach(a => { const c = +a.dataset.c; a.classList.toggle('ok', lido(P.l, c)); if (c === P.c) { a.setAttribute('aria-current', 'page'); n.scrollTop = a.offsetTop - n.clientHeight / 2; } else a.removeAttribute('aria-current'); });
}
function barra() {
  const L = IX[P.l], vs = Object.entries(VERSOES).map(([k, x]) => `<option value="${k}" ${k === prefs.ver ? 'selected' : ''} ${x.nt && !L.nt ? 'disabled' : ''}>${x.n}</option>`).join('');
  $('.barra', el).innerHTML = `<button class="bi b-ind" type="button" aria-label="Mostrar ou esconder o índice do livro">${ico('indice')}</button><button class="passagem" type="button"><b>${L.n} ${P.c}</b>${ico('baixo')}</button>
    <label class="sele"><span class="so-leitor">Versão</span><select id="selVer">${vs}</select>${ico('baixo')}</label>
    <div class="modos" role="group" aria-label="Modo de leitura">${[['texto', 'Texto'], ['interlinear', 'Original'], ['paralelo', 'Paralelo'], ['historica', 'Com história']].map(([k, n]) => `<button type="button" data-m="${k}" aria-pressed="${prefs.modo === k}">${n}</button>`).join('')}</div>
    <button class="bi ouve" type="button" aria-label="Ouvir o capítulo">${ico('som')}</button><button class="bi ajuste" type="button" aria-label="Ajustar o texto">${ico('aA')}</button>`;
  $('.passagem', el).onclick = escolhePassagem; $('.b-ind', el).onclick = () => { if (innerWidth < 1100) return escolhePassagem(); salvaPrefs({ indice: !$('.leitor', el).classList.contains('com-ind') }); indice(); };
  $('#selVer', el).onchange = e => { salvaPrefs({ ver: e.target.value }); reabre(); };
  $$('.modos button', el).forEach(b => b.onclick = () => { salvaPrefs({ modo: b.dataset.m }); reabre(); });
  $('.ajuste', el).onclick = ajustes;
  const ov = $('.ouve', el); if (!('speechSynthesis' in window)) ov.remove(); else ov.onclick = () => ouvir(ov);
}
const reabre = () => { const v = sel?.v; calar(); abreLeitor(el, { ...P, v }); };

// ---------- texto
let GL = null;
function palavras(t, al, v) {
  let i = 0, out = '', u = 0; const a = (al || '').split(',');
  for (const m of t.matchAll(RE_PAL)) { out += esc(t.slice(u, m.index)); const o = a[i]; out += `<w data-i="${i}"${o ? ` data-o="${o}"` : ''}>${esc(m[0])}</w>`; u = m.index + m[0].length; i++; }
  return (out + esc(t.slice(u))).replace(/\n/g, '<br>');
}
function pinta(b, ver2) {
  const L = IX[P.l], f = $('.folha', el), m = prefs.modo; f.className = `folha m-${m} f-${prefs.fonte}`; f.style.cssText = `--tam:${prefs.tam}px;--alt:${prefs.alt};--larg:${prefs.larg * prefs.tam}px`;
  const TT = TITULOS[P.l][P.c - 1] || [], pt = parteDe(P.l, P.c), min = Math.max(1, Math.round(cap.v.join(' ').split(' ').length / 190));
  const gv = (m === 'texto' || m === 'historica') && GV.find(g => g.l === P.l && g.c === P.c), corrido = m === 'texto' || m === 'historica';
  let h = `<header class="cab"><p class="cab-l"><a href="#livro-${P.l}">${esc(L.n)}</a>, ${esc(pt[2][0].toLowerCase() + pt[2].slice(1))}</p><h1>${esc(TT[0]?.[1] || `${L.n} ${P.c}`)}</h1><p class="cab-i">Capítulo ${P.c}, ${min} min de leitura</p></header>${gv ? `<figure class="grav"><button type="button" aria-label="Ampliar a gravura">${img(gv)}</button><figcaption>${esc(gv.t)}. Gustave Doré, 1866.</figcaption></figure>` : ''}`; if (cap.t) h += `<p class="titulo-sl">${esc(cap.t)}</p>`;
  const temPar = cap.v.some(t => t.startsWith('¶')), PG = PARAG[P.l]?.[P.c - 1] || [];
  const notas = NOTAS.filter(n => n.l === P.l && n.c === P.c);
  if (m === 'paralelo') h += `<div class="par-cab"><span>${VERSOES[prefs.ver].n}</span><label class="sele"><span class="so-leitor">Segunda versão</span><select id="selVer2">${Object.entries(VERSOES).map(([k, x]) => `<option value="${k}" ${k === ver2 ? 'selected' : ''} ${x.nt && !L.nt ? 'disabled' : ''}>${x.n}</option>`).join('')}</select>${ico('baixo')}</label></div>`;
  if (m === 'historica') h += `<div class="ficha-livro"><dl><div><dt>Quando</dt><dd>${esc(L.data)}</dd></div><div><dt>Onde</dt><dd>${esc(L.onde)}</dd></div><div><dt>Autoria</dt><dd>${esc(L.autor)}</dd></div></dl></div>`;
  const nv = Math.max(cap.v.length, m === 'interlinear' ? orig.length : 0); h += `<div class="corpo${prefs.linhas ? ' linhas' : ''}${prefs.titulos === false ? ' sem-t' : ''}${prefs.numeros === false ? ' sem-n' : ''}">${corrido ? `<span class="cn" aria-hidden="true">${P.c}</span>` : ''}`;
  for (let v = 1; v <= nv; v++) {
    const t = cap.v[v - 1] || '', tt = TT.find(x => x[0] === v), par = v > 1 && !tt && (temPar ? t.startsWith('¶') : PG.includes(v)), num = `<button class="num" type="button" data-n="${v}" aria-label="Versículo ${v}">${v}</button>`;
    const corpo = `<span class="v" data-v="${v}">${num}${palavras(t.replace('¶', ''), cap.a[v - 1], v)}</span> `;
    if (tt && tt !== TT[0]) h += `<h2 class="sec" id="sec-${v}">${esc(tt[1])}</h2>`;
    if (m === 'interlinear') h += `<section class="inter">${corpo}<div class="orig" ${L.nt ? 'lang="grc"' : 'lang="hbo" dir="rtl"'}>${(orig[v - 1] || []).map((o, i) => `<button type="button" class="ow${o[5] ? ' var' : ''}" data-v="${v}" data-o="${i}"><b>${esc(o[0])}</b><i dir="ltr">${esc(TRANS(o[1]))}</i><span dir="ltr"${o[4] ? '' : ' class="sup"'}>${esc(o[4] || GL?.get(o[2]) || '·')}</span></button>`).join('')}</div></section>`;
    else if (m === 'paralelo') h += `<div class="par">${corpo}<p class="p2"><sup>${v}</sup>${esc(limpo(b?.v[v - 1] || '')) || '<em>Sem este versículo</em>'}</p></div>`;
    else h += (par ? '<span class="par-q"></span>' : '') + corpo;
    for (const n of notas) if (n.v === v || (v === nv && n.v > nv)) h += m === 'historica' ? cartao(n) : m === 'texto' ? `<button class="sinal" type="button" data-nota="${n.id}" aria-label="Nota histórica: ${esc(n.t)}">${ico('hist')}</button> ` : '';
  }
  const an = viz(-1), px = viz(1), ld = lido(P.l, P.c);
  h += `</div><footer class="fim"><button class="lido" type="button" aria-pressed="${ld}">${ico('ok')}<span>${ld ? 'Capítulo lido' : 'Marcar como lido'}</span></button><section class="resumo"><h2>O que fica deste capítulo?</h2><p>Escreva com as suas palavras. Fica guardado em Estudos.</p><label class="so-leitor" for="resumo">Seu resumo</label><textarea id="resumo" rows="3" placeholder="A ideia principal, uma pergunta, algo para praticar">${esc(resumoAtual()?.tx || '')}</textarea></section><div>${an ? `<a href="${hashRef(an.l, an.c)}">${ico('esq')}${IX[an.l].s} ${an.c}</a>` : '<span></span>'}${px ? `<a class="px" href="${hashRef(px.l, px.c)}">${IX[px.l].n} ${px.c}${ico('dir')}</a>` : ''}</div><p class="lic">${esc(VERSOES[prefs.ver].lic)}</p></footer>`;
  f.innerHTML = h; f.classList.remove('entra'); void f.offsetWidth; f.classList.add('entra');
  f.onclick = clicaTexto; f.onpointerup = () => setTimeout(selecaoLivre, 10);
  $('#selVer2', f)?.addEventListener('change', e => { salvaPrefs({ ver2: e.target.value }); reabre(); });
  $('.lido', f).onclick = e => { const s = !lido(P.l, P.c); marcaLido(P.l, P.c, s); e.currentTarget.setAttribute('aria-pressed', s); $('span', e.currentTarget).textContent = s ? 'Capítulo lido' : 'Marcar como lido'; indice(); };
  $('#resumo', f).oninput = e => { const n = resumoAtual(), tx = e.target.value; if (n && !tx.trim()) apaga(n.id); else if (tx.trim()) salva({ ...(n || { t: 'n', l: P.l, c: P.c, v: 0, v2: 0 }), tx }, true); };
  $('.grav button', f)?.addEventListener('click', () => abreImagem(`fotos/${gv.k}.webp`, gv.t, 'Gustave Doré, 1866. Domínio público.'));
  pintaMarcas(); marcaLugares(); obs?.disconnect(); if (m === 'historica') segue();
}
const resumoAtual = () => lista('n').find(n => n.l === P.l && n.c === P.c && !n.v);
function chaves() { // palavras do original com peso no capítulo: as que têm ficha escrita e mais se repetem
  const M = new Map(); orig.forEach((V, v) => V.forEach((o, i) => { const D = DESTAQUES[o[2]]; if (!D) return; const x = M.get(o[2]); if (x) x.n++; else M.set(o[2], { k: o[2], n: 1, v: v + 1, i, f: o[0].replace(/[^\p{L}\p{M}]/gu, ''), g: D[1].split(/[;:(]/)[0].split(',').slice(0, 2).join(',').trim() }); }));
  return [...M.values()].sort((a, b) => b.n - a.n).slice(0, 5);
}
export function cartao(n, link) {
  return `<aside class="nota-h${n.foto && foto(n.foto) ? ' com-foto' : ''}" data-id="${n.id}">${n.foto && foto(n.foto) ? `<figure>${foto(n.foto, n.t)}${credito(n.foto)}</figure>` : ''}<div><p class="tp">${TIPO[n.tipo]}${n.q ? ` <span>${esc(n.q)}</span>` : ''}</p><h3>${esc(n.t)}</h3><p>${esc(n.x)}</p><p class="ac">${link ? `<a href="${hashRef(n.l, n.c, n.v)}">Ler ${siglaRef(n.l, n.c, n.v)}</a>` : ''}${n.p ? `<a href="#mapa" data-voa="${n.p.join(',')}" data-nome="${esc(n.t)}">Ver no mapa</a>` : ''}</p></div></aside>`;
}
function marcaLugares() { // sublinha nomes de lugares no modo histórico
  if (prefs.modo !== 'historica') return;
  for (const { x, vs } of geo) for (const v of vs) { const e = verso(v); if (!e) continue; const parte = x.n.split(/[ -]/).filter(p => p.length > 2).pop(); $$('w', e).forEach(w => { if (parte && w.textContent.split('-').some(q => q === parte)) { w.classList.add('lug'); w.dataset.lug = x.id; } }); }
}
function segue() { // o mapa acompanha a rolagem
  obs = new IntersectionObserver(E => { for (const e of E) if (e.isIntersecting) { const v = +e.target.dataset.v, g = [...geo].reverse().find(x => x.vs.includes(v)); if (g && mini && mini.at !== g.x.id) mini.vai(g.x); } }, { rootMargin: '-35% 0px -50% 0px' });
  $$('.v', el).forEach(e => obs.observe(e));
}

// ---------- grifos: {t:'m', ver, l, c, v, i, f, cor, est}; i/f nulos = versículo inteiro
const daqui = t => lista(t).filter(x => x.l === P.l && x.c === P.c);
function pintaMarcas() {
  $$('w[class*="g-"],.v[class*="g-"]', el).forEach(w => w.className = w.className.replace(/\bg-\S+/g, '').trim() || (w.tagName === 'W' ? '' : 'v'));
  $$('.tem', el).forEach(e => e.classList.remove('tem', 'tem-n', 'tem-f'));
  for (const m of daqui('m')) { const e = verso(m.v); if (!e) continue; const k = [`g-${m.cor}`, `g-e-${m.est}`]; if (m.i == null) e.classList.add(...k); else if (m.ver === prefs.ver) $$('w', e).slice(m.i, m.f + 1).forEach(w => w.classList.add(...k)); }
  for (const n of daqui('n')) if (n.v) $(`.num[data-n="${n.v}"]`, el)?.classList.add('tem', 'tem-n');
  for (const n of daqui('f')) $(`.num[data-n="${n.v}"]`, el)?.classList.add('tem', 'tem-f');
}
function clicaTexto(e) {
  const s = e.target.closest('.sinal'); if (s) { mostraNota(s.dataset.nota); return; }
  const o = e.target.closest('.ow'); if (o) { escolhe(+o.dataset.v); palavra(+o.dataset.v, +o.dataset.o); return; }
  if (String(getSelection()).length > 1) return;
  const n = e.target.closest('.num'); if (n) { const v = +n.dataset.n; if (e.shiftKey && sel) escolhe(Math.min(sel.v, v), Math.max(sel.v2 || sel.v, v)); else if (sel?.v === v && !sel.v2) solta(); else escolhe(v); return; }
  const w = e.target.closest('w'); if (!w) return; const v = +w.closest('.v').dataset.v;
  if (w.dataset.lug && prefs.modo === 'historica') { const g = geo.find(x => x.x.id === w.dataset.lug); if (g) { abrePainel('cap'); mini?.vai(g.x); } }
  if (sel && sel.v !== v && !sel.i && sel.via === 'num') { escolhe(Math.min(sel.v, v), Math.max(sel.v2 || sel.v, v)); return; }
  escolhe(v); if (w.dataset.o) palavra(v, +w.dataset.o, w); else { palAt = null; $$('.pal', el).forEach(x => x.classList.remove('pal')); w.classList.add('pal'); aba = 'pal'; semTraducao($('.painel', el), w.textContent, orig[v - 1], i => palavra(v, i)); cabPainel(); acoes(); }
}
function selecaoLivre() { // arrastar sobre palavras = grifo de trecho
  const s = getSelection(); if (!s || s.isCollapsed || !$('.folha', el)?.contains(s.anchorNode)) return;
  const W = $$('.folha .v w', el).filter(w => s.containsNode(w, true)); if (W.length < 1) return;
  const v = +W[0].closest('.v').dataset.v, v2 = +W.at(-1).closest('.v').dataset.v;
  sel = { v, v2: v2 !== v ? v2 : 0, i: +W[0].dataset.i, f: +W.at(-1).dataset.i, trecho: W.map(w => w.textContent).join(' ') }; $$('.v.sel', el).forEach(x => x.classList.remove('sel')); acoes();
}
function escolhe(v, v2, quieto) {
  sel = { v, v2: v2 && v2 !== v ? v2 : 0 }; getSelection()?.removeAllRanges(); $$('.v', el).forEach(e => e.classList.toggle('sel', +e.dataset.v >= v && +e.dataset.v <= (v2 || v)));
  acoes(); if (!quieto && aba !== 'pal') painel(); else if (quieto) { aba = 'ver'; painel(); }
}
function solta() { sel = null; palAt = null; getSelection()?.removeAllRanges(); $$('.v.sel,.pal', el).forEach(e => e.classList.remove('sel', 'pal')); $('.leitor', el)?.classList.remove('aberto'); if (aba === 'pal' || aba === 'ver') { aba = 'cap'; painel(); } acoes(); }
const faixa = () => Array.from({ length: (sel.v2 || sel.v) - sel.v + 1 }, (_, i) => sel.v + i);
const textoSel = () => sel.trecho || faixa().map(v => limpo(cap.v[v - 1] || '')).join(' ');
let est = 'fundo';
function acoes() {
  const a = $('.acoes', el); if (!a) return; a.classList.toggle('on', !!sel); if (!sel) return;
  const fav = daqui('f').some(x => x.v === sel.v), tem = daqui('m').some(m => faixa().includes(m.v));
  a.innerHTML = `<div class="ac-l"><b>${sel.i != null ? 'Trecho de ' : ''}${siglaRef(P.l, P.c, sel.v, sel.v2)}</b>${palAt ? `<button type="button" class="ac-p"><span ${palAt.k[0] === 'H' ? 'lang="hbo"' : 'lang="grc"'}>${esc(palAt.o[0])}</span> ${esc(TRANS(palAt.o[1]))}</button>` : ''}<button class="bi" data-a="x" type="button" aria-label="Fechar">${ico('x')}</button></div>
  <div class="ac-c">${CORES.map(c => `<span class="cor-n"><button type="button" class="cor c-${c}" data-cor="${c}" aria-label="Grifar de ${c}: ${esc(sentidos()[c])}"></button><span>${esc(sentidos()[c])}</span></span>`).join('')}<button type="button" class="est" data-a="est" aria-pressed="${est === 'linha'}" aria-label="Grifar sublinhando"><u>A</u></button>${tem ? `<button type="button" class="est" data-a="limpa" aria-label="Tirar grifo">${ico('lixo')}</button>` : ''}</div>
  <div class="ac-b"><button type="button" data-a="nota">${ico('nota')}Anotar</button><button type="button" data-a="fav" aria-pressed="${fav}">${ico('fav')}${fav ? 'Salvo' : 'Salvar'}</button><button type="button" data-a="comp">${ico('compara')}Comparar</button><button type="button" data-a="esb">${ico('esb')}Pôr no esboço</button><button type="button" data-a="copia">${ico('copia')}Copiar</button></div>`;
  $('.ac-p', a)?.addEventListener('click', () => abrePainel('pal'));
  a.onclick = async e => {
    const c = e.target.closest('[data-cor]'), b = e.target.closest('[data-a]'); if (c) return grifa(c.dataset.cor); if (!b) return; const k = b.dataset.a;
    if (k === 'x') solta(); if (k === 'est') { est = est === 'linha' ? 'fundo' : 'linha'; b.setAttribute('aria-pressed', est === 'linha'); }
    if (k === 'limpa') { const vs = faixa(), M = daqui('m').filter(m => vs.includes(m.v)); M.forEach(m => apaga(m.id)); pintaMarcas(); acoes(); }
    if (k === 'nota') { abrePainel('ver'); novaNota(); } if (k === 'comp') { abrePainel('ver'); $('.comp', el)?.scrollIntoView({ block: 'start', behavior: reduz.matches ? 'instant' : 'smooth' }); }
    if (k === 'fav') { const f = daqui('f').find(x => x.v === sel.v); f ? apaga(f.id) : salva({ t: 'f', ...P, v: sel.v, v2: sel.v2 }); pintaMarcas(); acoes(); }
    if (k === 'copia') copiar(`${textoSel()}\n${nomeRef(P.l, P.c, sel.v, sel.v2)} (${VERSOES[prefs.ver].n})`, 'Versículo copiado');
    if (k === 'esb') (await import('./estudos.js')).poeNoEsboco({ ...P, v: sel.v, v2: sel.v2 || sel.v, ver: prefs.ver, tx: textoSel() });
  };
}
function grifa(cor) {
  const vs = faixa(); let cheios = sel.i == null;
  if (cheios) { const M = daqui('m').filter(m => m.i == null && vs.includes(m.v)), igual = M.length === vs.length && M.every(m => m.cor === cor && m.est === est); M.forEach(m => apaga(m.id)); if (!igual) vs.forEach(v => salva({ t: 'm', ...P, ver: prefs.ver, v, i: null, cor, est })); }
  else vs.forEach(v => { const n = $$('w', verso(v)).length; salva({ t: 'm', ...P, ver: prefs.ver, v, i: v === sel.v ? sel.i : 0, f: v === (sel.v2 || sel.v) ? sel.f : n - 1, cor, est, tx: sel.trecho.slice(0, 200) }); });
  getSelection()?.removeAllRanges(); pintaMarcas(); acoes();
}

// ---------- painel
const abrePainel = a => { aba = a; $('.leitor', el).classList.add('aberto'); painel(); };
function cabPainel() {
  const p = $('.painel', el); p.querySelector('.abas')?.remove();
  p.insertAdjacentHTML('afterbegin', `<div class="abas" role="tablist">${[['cap', 'Capítulo'], ['ver', 'Versículo'], ['pal', 'Palavra']].map(([k, n]) => `<button type="button" role="tab" aria-selected="${aba === k}" data-ab="${k}">${n}</button>`).join('')}<button class="bi fecha" type="button" aria-label="Fechar painel">${ico('x')}</button></div>`);
  $$('[data-ab]', p).forEach(b => b.onclick = () => { aba = b.dataset.ab; painel(); }); $('.fecha', p).onclick = () => $('.leitor', el).classList.remove('aberto');
}
let mini;
async function painel() {
  const p = $('.painel', el); if (!p) return; p.scrollTop = 0; $('.leitor', el).classList.toggle('hist', prefs.modo === 'historica');
  if (aba === 'pal') { if (palAt) return palavra(palAt.v, palAt.i); mini = null; p.innerHTML = '<div class="vazio"><h2>Toque numa palavra</h2><p>O texto está ligado ao hebraico, ao aramaico e ao grego. Toque em qualquer palavra para ver de onde ela vem, o que significa e onde mais aparece.</p></div>'; return cabPainel(); }
  if (aba === 'ver') { mini = null; return painelVerso(p); }
  const L = IX[P.l], N = NOTAS.filter(n => n.l === P.l && n.c === P.c);
  const TT = TITULOS[P.l][P.c - 1] || [], CH = chaves(), dob = (n, h, ab) => h ? `<details class="dob"${ab ? ' open' : ''}><summary>${n}</summary><div>${h}</div></details>` : '', hs = prefs.modo === 'historica';
  const lug = geo.length ? `<div class="mini"><div class="mini-c"></div><a class="btn-c" href="#mapa" data-cap="${P.l}-${P.c}">Abrir mapa 3D</a></div><ul class="lugs">${geo.map(g => `<li><button type="button" data-g="${g.x.id}">${ico('alfinete')}<b>${esc(g.x.n)}</b><span>${esc(g.x.tipo)}${g.x.cert < 2 ? ', lugar incerto' : ''}</span><i>v. ${g.vs.slice(0, 4).join(', ')}${g.vs.length > 4 ? '…' : ''}</i></button></li>`).join('')}</ul>` : '';
  p.innerHTML = (hs ? dob('Lugares', lug, 1) : '') + dob('Neste capítulo', TT.length > 1 ? `<div class="assu">${TT.map(([v, t]) => `<button type="button" data-vai="${v}"><i>${v}</i>${esc(t)}</button>`).join('')}</div>` : '', 1)
    + dob('Palavras de peso', CH.length ? `<ul class="peso">${CH.map(k => `<li><button type="button" data-ch="${k.v}-${k.i}"><b ${k.k[0] === 'G' ? 'lang="grc"' : 'lang="hbo"'}>${esc(k.f)}</b><span>${esc(k.g)}</span></button></li>`).join('')}</ul>` : '', 1)
    + (hs ? '' : dob('Lugares', lug, 1) + dob('Por trás do texto', N.map(n => cartao(n)).join('')))
    + dob('Sobre ' + esc(L.n), `<p class="tema">${esc(L.tema)}</p><dl class="dl"><div><dt>Quando</dt><dd>${esc(L.data)}</dd></div><div><dt>Onde</dt><dd>${esc(L.onde)}</dd></div><div><dt>Autoria</dt><dd>${esc(L.autor)}</dd></div></dl>`);
  $$('[data-vai]', p).forEach(b => b.onclick = () => { $('.leitor', el).classList.remove('aberto'); ($('#sec-' + b.dataset.vai, el) || verso(+b.dataset.vai) || $('.corpo', el))?.scrollIntoView({ block: 'start', behavior: reduz.matches ? 'instant' : 'smooth' }); }); $$('[data-ch]', p).forEach(b => b.onclick = () => { const [v, i] = b.dataset.ch.split('-').map(Number); verso(v)?.scrollIntoView({ block: 'center', behavior: reduz.matches ? 'instant' : 'smooth' }); palavra(v, i); });
  cabPainel(); mini = null; if (!geo.length) return;
  const mc = $('.mini-c', p); $$('[data-g]', p).forEach(b => b.onclick = () => mini?.vai(geo.find(g => g.x.id === b.dataset.g).x));
  if (!mc.offsetParent && innerWidth < 1000) return;    // no celular o painel começa fechado
  const { cena, melhorRegiao } = await import('./cena.js'); const C = cena(); if (!C || !mc.isConnected) { if (!C) $('.mini', p)?.remove(); return; }
  const g0 = ger, G = geo.slice(), reg = melhorRegiao(G.slice(0, 14).map(g => g.x.p)); C.monta(mc, { controla: true }); C.desvio(0, 0); await C.regiao(reg); if (g0 !== ger || !mc.isConnected) return;
  C.poePinos(G.map(g => ({ p: g.x.p, n: g.x.n, id: g.x.id, clique: () => m.vai(g.x) })));
  const m = mini = { at: null, vai(x) { this.at = x.id; $$('[data-g]', p).forEach(b => b.classList.toggle('on', b.dataset.g === x.id)); const i = C.pinos.findIndex(q => q.id === x.id); C.ativaPino(i); if (i >= 0) C.voa({ p: x.p, r: reg === 'mundo' ? 34 : 30, inc: 1.02, ms: 1700 }); } };
  C.voa({ p: G[0].x.p, r: 95, inc: .8, giro: .25, ms: 900 }); setTimeout(() => { if (mini === m && !m.at) m.vai((geo.find(g => sel && g.vs.includes(sel.v)) || G[0]).x); }, 1100);
}
const GRUPO_REF = [0, 11, 19, 27, 43]; // cada arquivo guarda as referências de um bloco de livros
export const refsDe = async l => (await json(`refs-${GRUPO_REF.filter(i => i <= IX[l].i).length - 1}.json`))[l];
async function painelVerso(p) {
  if (!sel) { p.innerHTML = '<div class="vazio"><h2>Escolha um versículo</h2><p>Toque no número ou no texto. Aqui aparecem suas notas, as outras versões e as passagens ligadas a ele.</p></div>'; return cabPainel(); }
  const s = sel, g = ger, nt = daqui('n').filter(n => n.v >= s.v && n.v <= (s.v2 || s.v));
  p.innerHTML = `<h2>${nomeRef(P.l, P.c, s.v, s.v2)}</h2><section class="notas">${nt.map(cartaoNota).join('')}<button type="button" class="btn-c" id="maisNota">${ico('mais')}Escrever nota</button></section><section class="comp"><h3>Em outras versões</h3></section><section class="refs"><h3>Passagens ligadas</h3></section>`; cabPainel();
  $('#maisNota', p).onclick = novaNota; ligaNotas(p);
  const cs = $('.comp', p); for (const k of Object.keys(VERSOES)) if (k !== prefs.ver && (!VERSOES[k].nt || IX[P.l].nt)) { const t = await textoRef(k, P.l, P.c, s.v, s.v2 || s.v).catch(() => ''); if (g !== ger || sel !== s) return; if (t) cs.insertAdjacentHTML('beforeend', `<div class="cp"><b>${VERSOES[k].n}</b><p>${esc(t)}</p></div>`); }
  const R = (await refsDe(P.l)).find(x => x.c === P.c)?.r[s.v] || [], rs = $('.refs', p); if (!R.length) return rs.remove();
  const T = await Promise.all(R.map(async r => { const d = deCod(r[0]); return { d, v2: r[1], t: await textoRef(prefs.ver, d.l, d.c, d.v, r[1] || d.v) }; })); if (sel !== s) return;
  rs.insertAdjacentHTML('beforeend', T.map(x => `<a class="cp" href="${hashRef(x.d.l, x.d.c, x.d.v)}"><b>${nomeRef(x.d.l, x.d.c, x.d.v, x.v2)}</b><p>${esc(x.t.slice(0, 220))}${x.t.length > 220 ? '…' : ''}</p></a>`).join(''));
}
export const cartaoNota = n => `<div class="nota" data-id="${n.id}"><label class="so-leitor" for="n-${n.id}">Nota</label><textarea id="n-${n.id}" rows="3" placeholder="O que esse texto te diz?">${esc(n.tx)}</textarea><div><span>${siglaRef(n.l, n.c, n.v, n.v2)}, ${new Date(n.cri).toLocaleDateString('pt-BR')}</span><button type="button" data-del aria-label="Apagar nota">${ico('lixo')}</button></div></div>`;
export function ligaNotas(p, dep) {
  $$('.nota', p).forEach(d => { const t = $('textarea', d), aj = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; }; t.oninput = () => { salva({ ...itens[d.dataset.id], tx: t.value }, true); aj(); }; aj(); $('[data-del]', d).onclick = () => { const x = apaga(d.dataset.id); d.remove(); pintaSeDa(); desfaz('Nota apagada', x, () => { pintaSeDa(); dep ? dep() : painel(); }); dep?.(); }; });
}
const pintaSeDa = () => { if (el?.isConnected && $('.folha', el)) pintaMarcas(); };
export function desfaz(t, x, f) { aviso(t); const a = $('#aviso'), b = document.createElement('button'); b.textContent = 'Desfazer'; b.onclick = () => { restaura(x); a.classList.remove('on'); f?.(); }; a.append(b); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 6000); }
function novaNota() { if (!sel) return; const n = salva({ t: 'n', ...P, v: sel.v, v2: sel.v2, tx: '' }, true); pintaMarcas(); painelVerso($('.painel', el)).catch(() => { }); setTimeout(() => $(`#n-${n.id}`)?.focus(), 60); }
function mostraNota(id) { const n = NOTAS.find(x => x.id === id), d = $('#janela'); d.className = 'jan-nota'; d.innerHTML = `<button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button>${cartao(n)}`; $('.fecha', d).onclick = () => d.close(); d.showModal(); }

async function palavra(v, i, w) {
  const o = orig[v - 1]?.[i]; if (!o) return; palAt = { v, i, o, k: o[2] || 'H0' }; aba = 'pal'; mini = null;
  $$('.pal', el).forEach(x => x.classList.remove('pal')); $$(`.v[data-v="${v}"] w[data-o="${i}"], .ow[data-v="${v}"][data-o="${i}"]`, el).forEach(x => x.classList.add('pal')); acoes();
  const p = $('.painel', el); p.scrollTop = 0; await fichaPalavra(p, o[2], { forma: o, morfo: morfo(o[2] || 'H', o[3]), pt: w?.textContent || o[4], l: P.l }); cabPainel();
}

// ---------- escolher passagem, ajustes, áudio
let sepLiv = 'tipo';
function escolhePassagem() {
  const d = $('#janela'); d.className = 'jan-pass'; let L = IX[P.l], q = '';
  const pinta = () => {
    const F = LIVROS.filter(x => !q || semAcento(x.n).includes(q)), G = sepLiv === 'az' ? [['', [...F].sort((a, b) => a.n.localeCompare(b.n, 'pt'))]] : sepLiv === 'ordem' ? [['Antigo Testamento', F.filter(x => !x.nt)], ['Novo Testamento', F.filter(x => x.nt)]] : [...new Set(LIVROS.map(x => x.g))].map(g => [g, F.filter(x => x.g === g)]);
    d.innerHTML = `<header><h2>Escolher passagem</h2><button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button></header><div class="ps-g"><div class="ps-l"><label class="campo">${ico('busca')}<span class="so-leitor">Filtrar livros</span><input id="qLiv" type="search" autocomplete="off" placeholder="Filtrar livros" value="${esc(q)}"></label><div class="filtro">${[['tipo', 'Por tipo'], ['ordem', 'Na ordem'], ['az', 'A a Z']].map(([k, n]) => `<button type="button" data-sp="${k}" aria-pressed="${sepLiv === k}">${n}</button>`).join('')}</div><div class="livs">${G.filter(g => g[1].length).map(([g, X]) => `${g ? `<h3>${g}</h3>` : ''}<div>${X.map(x => `<button type="button" data-l="${x.id}" class="${x === L ? 'at' : ''}">${x.n}</button>`).join('')}</div>`).join('')}</div></div>
    <div class="ps-c"><h3>${L.n}<button type="button" class="troca">Trocar livro</button></h3><ol>${Array.from({ length: L.caps }, (_, i) => i + 1).map(c => `<li><a href="${hashRef(L.id, c)}" class="${lido(L.id, c) ? 'ok' : ''}${L.id === P.l && c === P.c ? ' at' : ''}"><b>${c}</b><span>${esc(titCap(L.id, c)[0] || '')}</span></a></li>`).join('')}</ol></div></div>`;
    $('.fecha', d).onclick = () => d.close(); $('.troca', d).onclick = () => { $('.ps-g', d).scrollTop = 0; }; $$('[data-l]', d).forEach(b => b.onclick = () => { const y = $('.ps-l', d).scrollTop; L = IX[b.dataset.l]; pinta(); $('.ps-l', d).scrollTop = y; if (innerWidth < 760) $('.ps-c', d).scrollIntoView({ block: 'start' }); }); $$('[data-sp]', d).forEach(b => b.onclick = () => { sepLiv = b.dataset.sp; pinta(); });
    const i = $('#qLiv', d); i.oninput = () => { q = semAcento(i.value.trim()); pinta(); const k = $('#qLiv', d); k.focus(); k.setSelectionRange(k.value.length, k.value.length); };
  }; pinta(); d.showModal(); $('.ps-c .at', d)?.scrollIntoView({ block: 'center' });
}
function ajustes() {
  const d = $('#janela'); d.className = 'jan-aj'; const linha = (n, k, op) => `<div class="aj"><span>${n}</span><div role="group">${op.map(([v, t]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(prefs[k]) === String(v)}">${t}</button>`).join('')}</div></div>`;
  const pin = () => { d.innerHTML = `<header><h2>Ajustar o texto</h2><button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button></header>${linha('Tamanho', 'tam', [[17, 'P'], [19, 'M'], [22, 'G'], [26, 'GG']])}${linha('Entrelinha', 'alt', [[1.55, 'Justa'], [1.75, 'Média'], [2.1, 'Aberta']])}${linha('Letra', 'fonte', [['serifa', 'Com serifa'], ['lisa', 'Sem serifa']])}${linha('Coluna', 'larg', [[32, 'Estreita'], [40, 'Média'], [54, 'Larga']])}${linha('Versículos', 'linhas', [[0, 'Texto corrido'], [1, 'Um por linha']])}${linha('Títulos de assunto', 'titulos', [[true, 'Mostrar'], [false, 'Esconder']])}${linha('Números', 'numeros', [[true, 'Mostrar'], [false, 'Esconder']])}`; $('.fecha', d).onclick = () => d.close(); $$('[data-k]', d).forEach(b => b.onclick = () => { const v = b.dataset.v; salvaPrefs({ [b.dataset.k]: v === 'true' ? true : v === 'false' ? false : isNaN(v) ? v : +v }); const cp = $('.corpo', el); cp?.classList.toggle('linhas', !!prefs.linhas); cp?.classList.toggle('sem-t', prefs.titulos === false); cp?.classList.toggle('sem-n', prefs.numeros === false); const f = $('.folha', el); f.className = f.className.replace(/f-\w+/, 'f-' + prefs.fonte); f.style.cssText = `--tam:${prefs.tam}px;--alt:${prefs.alt};--larg:${prefs.larg * prefs.tam}px`; pin(); }); }; pin(); d.showModal();
}
let falando = false;
export function calar() { if (falando) { falando = false; speechSynthesis.cancel(); $$('.lendo').forEach(e => e.classList.remove('lendo')); const b = $('.ouve'); if (b) b.innerHTML = ico('som'); } }
function ouvir(b) {
  if (falando) return calar(); const voz = speechSynthesis.getVoices().find(v => /^pt[-_]BR/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^pt/i.test(v.lang)); falando = true; b.innerHTML = ico('pausa'); let v = sel?.v || 1;
  const prox = () => { if (!falando || v > cap.v.length) return calar(); const u = new SpeechSynthesisUtterance(limpo(cap.v[v - 1])); u.lang = 'pt-BR'; if (voz) u.voice = voz; const e = verso(v); u.onstart = () => { $$('.lendo').forEach(x => x.classList.remove('lendo')); e?.classList.add('lendo'); e?.scrollIntoView({ block: 'center', behavior: reduz.matches ? 'instant' : 'smooth' }); }; u.onend = () => { v++; prox(); }; u.onerror = () => { if (falando) aviso('A leitura em voz alta não funciona neste aparelho'); calar(); }; speechSynthesis.speak(u); }; prox();
}
export function teclas(e) { if (!$('.leitor') || e.target.closest('input,textarea,select,dialog,.cena') || e.ctrlKey || e.metaKey) return; if (e.key === 'Escape') solta(); const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d && !sel) { const x = viz(d); if (x) location.hash = hashRef(x.l, x.c); } }
aoMudar(() => { if (el?.isConnected && $('.folha .v', el)) pintaMarcas(); });
