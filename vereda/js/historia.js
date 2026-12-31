// História em cinco partes: períodos, personagens, reis e profetas, achados e lugares, vida diária.
import { $, $$, esc, json, IX, NOTAS, CREDITOS, credito, siglaRef, hashRef, deHash, ico, reduz } from './base.js';
import { prefs, salvaPrefs } from './estado.js';
import { rodape } from './inicio.js';
import { abreImagem, revela, gravuras } from './arte.js';
import { galeria, pessoa } from './personagens.js';
// quadro: [linha, nome, início, fim, ref, avaliação?] (anos antes de Cristo; datas aproximadas)
const QD = [['Impérios', [['Assíria', 935, 609, '2ki-17-6'], ['Babilônia', 609, 539, '2ki-24-1'], ['Pérsia', 539, 400, 'ezr-1-1']]],
['Reis de Israel', [['Jeroboão I', 930, 909, '1ki-12-20'], ['Baasa', 908, 886, '1ki-15-33'], ['Onri', 885, 874, '1ki-16-23'], ['Acabe', 874, 853, '1ki-16-29'], ['Jorão', 852, 841, '2ki-3-1'], ['Jeú', 841, 814, '2ki-10-30'], ['Jeoacaz e Jeoás', 814, 782, '2ki-13-1'], ['Jeroboão II', 782, 753, '2ki-14-23'], ['Seis reis em 30 anos', 753, 722, '2ki-15-8']]],
['Reis de Judá', [['Roboão', 930, 913, '1ki-14-21'], ['Asa', 911, 870, '1ki-15-9'], ['Josafá', 870, 848, '1ki-22-41'], ['Atalia', 841, 835, '2ki-11-1'], ['Joás', 835, 796, '2ki-12-1'], ['Amazias', 796, 767, '2ki-14-1'], ['Uzias', 767, 740, '2ch-26-1'], ['Acaz', 735, 716, '2ki-16-1'], ['Ezequias', 716, 687, '2ki-18-1'], ['Manassés', 687, 643, '2ki-21-1'], ['Josias', 640, 609, '2ki-22-1'], ['Jeoaquim', 609, 598, '2ki-23-36'], ['Zedequias', 597, 586, '2ki-24-18']]],
['Profetas a Israel', [['Elias', 870, 850, '1ki-17-1'], ['Eliseu', 850, 797, '2ki-2-9'], ['Jonas', 780, 762, 'jon-1-1'], ['Amós', 761, 748, 'amo-1-1'], ['Oseias', 747, 722, 'hos-1-1']]],
['Profetas a Judá', [['Isaías', 740, 690, 'isa-6-1'], ['Jeremias', 627, 580, 'jer-1-2'], ['Ageu e Zacarias', 520, 505, 'hag-1-1'], ['Malaquias', 450, 425, 'mal-1-1']]],
['Também em Judá', [['Miqueias', 735, 700, 'mic-1-1'], ['Naum', 660, 632, 'nam-1-1'], ['Sofonias', 630, 612, 'zep-1-1'], ['Habacuque', 609, 590, 'hab-1-1']]],
['No exílio e na volta', [['Daniel', 605, 535, 'dan-1-6'], ['Ezequiel', 593, 571, 'ezk-1-1'], ['Ester', 483, 465, 'est-2-17'], ['Esdras e Neemias', 458, 430, 'ezr-7-6']]]];
const COR = ['ap', 'lei', 'eva', 'pau', 'pro', 'pro', 'his'], MARCO = [[930, 'O reino se divide'], [722, 'Queda de Samaria'], [586, 'Queda de Jerusalém'], [539, 'Ciro libera a volta']];

const PARTES = [['', 'Períodos', 'De Abraão às primeiras igrejas, uma época por vez.'], ['personagens', 'Personagens', 'Gente de carne e osso: quem confiou, quem tropeçou e quem escolheu o outro lado.'], ['reis', 'Reis e profetas', 'Do reino dividido à volta do exílio. Toque num nome para ver com quem ele conviveu.'], ['achados', 'Achados e lugares', 'O que a terra guardou, e o que cada achado ajuda a entender.'], ['vida', 'Vida diária', 'Como se comia, vestia, viajava e trabalhava.']];
const rf = x => siglaRef(...Object.values(deHash(x)));
const cred = (k, GV) => k.startsWith('g-') ? 'Gustave Doré, 1866.' : k.startsWith('obra-') ? 'Modelo 3D da Vereda.' : credito(k);

export async function historia(r, arg) {
  if (arg?.startsWith('pessoa-')) return pessoa(r, arg.slice(7), rodape);
  const [H, GV] = await Promise.all([json('historia.json'), gravuras()]), ip = H.per.findIndex(p => p.id === arg), qual = ip >= 0 ? '' : PARTES.some(p => p[0] === arg) ? arg : '', at = PARTES.find(p => p[0] === qual);
  r.innerHTML = `<div class="hi"><header class="hi-h"><h1>História</h1><p>${at[2]}</p><nav class="hi-n" aria-label="Partes da história">${PARTES.map(([k, n]) => `<a href="#historia${k ? '-' + k : ''}"${k === qual ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav></header><div class="hi-c"></div>${rodape()}</div>`;
  const n = $('.hi-n', r), a = $('[aria-current]', n); n.scrollLeft = a.offsetLeft - n.offsetLeft - 20;
  ({ '': () => periodos($('.hi-c', r), H.per, GV, ip >= 0 ? ip : Math.min(prefs.per || 0, H.per.length - 1)), personagens: () => galeria($('.hi-c', r)), reis: () => reis($('.hi-c', r)), achados: () => achados($('.hi-c', r)), vida: () => vida($('.hi-c', r), H.vida, GV) })[qual]();
}

function periodos(r, P, GV, i0) {
  r.innerHTML = `<div class="hi-r" role="group" aria-label="Escolher o período">${P.map((p, i) => `<button type="button" data-i="${i}"><b>${esc(p.n)}</b><span>${esc(p.d)}</span></button>`).join('')}</div><div class="hi-p" aria-live="polite"></div>`;
  const R = $('.hi-r', r), el = $('.hi-p', r), B = $$('button', R); let at = -1;
  const im = (k, alt) => `<img src="fotos/${k}.webp" alt="${esc(alt)}" loading="lazy">`;
  const vai = (i, rola) => {
    if (!P[i] || i === at) return; const lado = i > at ? 1 : -1, p = P[i], an = P[i - 1], px = P[i + 1]; at = i; salvaPrefs({ per: i });
    B.forEach((b, k) => { b.setAttribute('aria-pressed', k === i); b.classList.toggle('foi', k < i); }); R.scrollTo({ left: B[i].offsetLeft - (R.clientWidth - B[i].offsetWidth) / 2, behavior: rola && !reduz.matches ? 'smooth' : 'instant' });
    el.innerHTML = `<section class="hi-a" style="--l:${lado * 26}px"><figure class="hi-f"><div>${im(p.f, '')}</div><figcaption>${cred(p.f)}</figcaption></figure><div class="hi-t"><p class="hi-d">${esc(p.d)}</p><h2>${esc(p.n)}</h2><p class="lead">${esc(p.fr)}</p>${p.tx.map(x => `<p>${esc(x)}</p>`).join('')}<p class="hi-ir">${p.ir.map(([n, h], k) => `<a class="${k ? 'btn-c' : 'btn'}" href="#${h}">${esc(n)}</a>`).join('')}</p></div></section>
      <section class="hi-e"><h3>O que aconteceu</h3><ol>${p.ev.map(([d, n, x, ref, k]) => `<li class="${k ? 'cf' : ''}">${k ? `<button type="button" data-img="${k}" data-t="${esc(n)}" aria-label="Ampliar imagem: ${esc(n)}">${im(k, '')}</button>` : ''}<div>${d ? `<time>${esc(d)}${/d\.C|a\.C/.test(d) ? '' : p.id === 'igreja' || p.id === 'jesus' ? ' d.C.' : ' a.C.'}</time>` : ''}<b>${esc(n)}</b><p>${esc(x)}</p>${ref ? `<a href="#ler-${ref}">Ler ${rf(ref)}</a>` : ''}</div></li>`).join('')}</ol></section>
      <section class="hi-o"><div><h3>Quem viveu nessa época</h3><ul class="hi-g">${p.ge.map(([n, q, h]) => `<li><a href="#${h}"><b>${esc(n)}</b><span>${esc(q)}</span>${ico('dir')}</a></li>`).join('')}</ul></div><div><h3>Enquanto isso, no mundo</h3><dl class="hi-m">${p.mu.map(([o, x]) => `<div><dt>${esc(o)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl></div></section>
      <nav class="hi-v">${an ? `<button type="button" data-v="${i - 1}">${ico('esq')}<span>Antes<b>${esc(an.n)}</b></span></button>` : '<span></span>'}${px ? `<button type="button" data-v="${i + 1}"><span>Depois<b>${esc(px.n)}</b></span>${ico('dir')}</button>` : ''}</nav>`;
    $('.hi-f img', el).style.objectPosition = p.pos; $$('[data-img]', el).forEach(b => b.onclick = () => abreImagem(`fotos/${b.dataset.img}.webp`, GV.find(g => g.k === b.dataset.img)?.t || b.dataset.t, cred(b.dataset.img)));
    $$('[data-v]', el).forEach(b => b.onclick = () => { vai(+b.dataset.v, true); R.scrollIntoView({ block: 'start', behavior: 'instant' }); B[at].focus({ preventScroll: true }); });
    if (rola) history.replaceState(null, '', '#historia-' + p.id);
  };
  B.forEach((b, i) => b.onclick = () => vai(i, true)); R.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && B[at + d]) { e.preventDefault(); vai(at + d, true); B[at].focus({ preventScroll: true }); } }; vai(i0);
}

function reis(r) {
  r.innerHTML = `<div class="quad vi"><div class="qd" tabindex="0" aria-label="Quadro de reis, profetas e impérios"><div class="qd-c"><div class="qd-r">${Array.from({ length: 11 }, (_, i) => 900 - i * 50).map(a => `<span style="--x:${(940 - a) / 540 * 100}%">${a}</span>`).join('')}</div>${QD.map(([n, L], k) => `<div class="qd-l"><h3>${n}</h3><div>${L.map(([m, a, b, ref]) => `<button type="button" class="c-q-${COR[k]}" data-a="${a}" data-b="${b}" data-r="${ref}" style="--x:${(940 - a) / 540 * 100}%;--w:${(a - b) / 540 * 100}%" title="${m}, ${a} a ${b} a.C."><span>${m}</span></button>`).join('')}</div></div>`).join('')}${MARCO.map(([a, n]) => `<i class="qd-m" style="--f:${(940 - a) / 540}"><b>${n}</b></i>`).join('')}</div></div><p class="qd-i" aria-live="polite">As datas são aproximadas, e alguns reinados se sobrepõem.</p></div>`;
  const qb = $$('.qd button', r), qi = $('.qd-i', r); qb.forEach(b => b.onclick = () => { const on = b.classList.contains('eu'), a = +b.dataset.a, z = +b.dataset.b, V = qb.filter(x => x !== b && +x.dataset.a > z && +x.dataset.b < a); qb.forEach(x => { x.classList.toggle('eu', !on && x === b); x.classList.toggle('fora', !on && x !== b && !V.includes(x)); }); qi.innerHTML = on ? 'As datas são aproximadas, e alguns reinados se sobrepõem.' : `<b>${b.textContent}</b>, de ${a} a ${z} a.C. Viveu na época de ${esc(V.map(x => x.textContent).join(', ') || 'ninguém deste quadro')}. <a href="#ler-${b.dataset.r}">Ler ${rf(b.dataset.r)}</a>`; });
}

function achados(r) {
  const T = { '': 'Tudo', arqueologia: 'Arqueologia', geografia: 'Geografia', contexto: 'Contexto', cotidiano: 'Costumes' }; let f = '', ft = '';
  r.innerHTML = `<div class="gal-f"><div class="filtro" role="group" aria-label="Assunto">${Object.entries(T).map(([k, n]) => `<button type="button" data-f="${k}">${n}</button>`).join('')}</div><div class="filtro" role="group" aria-label="Parte da Bíblia">${[['', 'Bíblia toda'], ['a', 'Antigo Testamento'], ['n', 'Novo Testamento']].map(([k, n]) => `<button type="button" data-ft="${k}">${n}</button>`).join('')}</div></div><div class="ach"></div>`;
  const pin = () => { $$('[data-f]', r).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); $$('[data-ft]', r).forEach(b => b.setAttribute('aria-pressed', b.dataset.ft === ft)); const L = NOTAS.filter(n => (!f || n.tipo === f) && (!ft || IX[n.l].nt === (ft === 'n'))).sort((a, b) => IX[a.l].i - IX[b.l].i || a.c - b.c), com = L.filter(n => CREDITOS[n.foto]), sem = L.filter(n => !CREDITOS[n.foto]);
    $('.ach', r).innerHTML = `<div class="hi-gr">${com.map(n => `<button type="button" data-n="${n.id}"><span class="cort"><img src="fotos/${n.foto}.webp" alt="" loading="lazy"></span><b>${esc(n.t)}</b><span>${siglaRef(n.l, n.c, n.v)}</span></button>`).join('')}</div>${sem.length ? `<h3 class="hi-s">Também vale saber</h3><ul class="mus-l">${sem.map(n => `<li><details><summary><b>${esc(n.t)}</b><span>${siglaRef(n.l, n.c, n.v)}</span></summary><p>${esc(n.x)} <a href="${hashRef(n.l, n.c, n.v)}">Ler no texto</a></p></details></li>`).join('')}</ul>` : ''}`; $$('[data-n]', r).forEach(b => b.onclick = () => peca(com, com.findIndex(n => String(n.id) === b.dataset.n))); };
  const peca = (L, i) => { const n = L[i]; ficha({ f: n.foto, c: credito(n.foto), tp: n.q || T[n.tipo], t: n.t, tx: [n.x], ac: `<a class="btn" href="${hashRef(n.l, n.c, n.v)}">Ler ${siglaRef(n.l, n.c, n.v)}</a>${n.p ? `<a class="btn-c" href="#mapa" data-voa="${n.p.join(',')}">Ver no mapa</a>` : ''}` }, i, L.length, k => peca(L, k)); };
  $$('[data-ft]', r).forEach(b => b.onclick = () => { ft = b.dataset.ft; pin(); }); $$('[data-f]', r).forEach(b => b.onclick = () => { f = b.dataset.f; pin(); }); pin();
}

function vida(r, V, GV) {
  r.innerHTML = `<div class="hi-vd">${V.map((v, i) => `<button type="button" data-i="${i}" style="--i:${i}"><span class="cort"><img src="fotos/${v.f}.webp" alt="" loading="lazy"></span><b>${esc(v.t)}</b><span>${esc(v.fr)}</span></button>`).join('')}</div>`;
  const abre = i => { const v = V[i]; ficha({ f: v.f, c: cred(v.f, GV), tp: v.fr, t: v.t, tx: v.tx, cu: v.cu, ac: `${v.a ? `<a class="btn" href="#${v.a[1]}">${esc(v.a[0])}</a>` : ''}${v.r.map(x => `<a class="btn-c" href="#ler-${x}">${rf(x)}</a>`).join('')}` }, i, V.length, abre); };
  $$('[data-i]', r).forEach(b => b.onclick = () => abre(+b.dataset.i));
}
// ficha com imagem, texto e passagem para a anterior e a próxima
function ficha(o, i, q, vai) {
  const d = $('#janela'); d.className = 'jan-mus'; d.innerHTML = `<button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button><figure><img src="fotos/${o.f}.webp" alt="${esc(o.t)}">${o.c.startsWith('<') ? o.c : `<span class="cred">${o.c}</span>`}</figure><div><p class="tp">${esc(o.tp)}</p><h2>${esc(o.t)}</h2>${o.tx.map(x => `<p>${esc(x)}</p>`).join('')}${o.cu ? `<p class="hi-cu">${esc(o.cu)}</p>` : ''}<p class="ac">${o.ac}</p><nav><button type="button" class="bi" data-d="-1" aria-label="Anterior">${ico('esq')}</button><span>${i + 1} de ${q}</span><button type="button" class="bi" data-d="1" aria-label="Próximo">${ico('dir')}</button></nav></div>`;
  $('.fecha', d).onclick = () => d.close(); $$('[data-d]', d).forEach(b => b.onclick = () => vai((i + +b.dataset.d + q) % q)); if (!d.open) d.showModal(); d.scrollTop = 0;
}
