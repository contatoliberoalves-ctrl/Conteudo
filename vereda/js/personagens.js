// Personagens: galeria por época e página de cada pessoa. Conteúdo em dados/personagens.json (scripts/13_personagens.py).
import { $, $$, esc, json, siglaRef, nomeRef, hashRef, deHash, textoRef, semAcento, credito, ico, reduz } from './base.js';
import { prefs, lido } from './estado.js';
import { revela } from './arte.js';
export const LADO = { f: 'Exemplos de fé', m: 'Acertos e erros', o: 'Vilões' }, UM = { f: 'Exemplo de fé', m: 'Acertos e erros', o: 'Vilão' };
const GR = { '': 'Todos', m: 'Mulheres', r: 'Reis e governantes', p: 'Profetas', l: 'Líderes do povo', d: 'Discípulos' }, COL = 8, LIN = 6;
export const pessoas = () => json('personagens.json');
export const retrato = (p, x = '') => p.f ? `<span class="rt" ${x}><img src="fotos/${p.f}.webp" alt="" loading="lazy"></span>` : `<span class="rt gv" style="background-position:${p.r % COL / (COL - 1) * 100}% ${Math.floor(p.r / COL) / (LIN - 1) * 100}%" ${x}></span>`;
let f = { s: '', g: '', e: '', q: '' };
export async function galeria(r) {
  const D = await pessoas(); if (!r.isConnected) return; const P = D.p;
  r.innerHTML = `<div class="pe-f"><label class="campo">${ico('busca')}<span class="so-leitor">Procurar personagem</span><input type="search" id="peQ" placeholder="Nome, por exemplo Rute" value="${esc(f.q)}"></label><div class="filtro" role="group" aria-label="Que tipo de exemplo">${Object.entries({ '': 'Todos', ...LADO }).map(([k, n]) => `<button type="button" data-s="${k}">${k ? `<i class="ld ld-${k}"></i>` : ''}${n}</button>`).join('')}</div>
    <span class="sele cx"><select id="peG" aria-label="Quem foi">${Object.entries(GR).map(([k, n]) => `<option value="${k}"${k === f.g ? ' selected' : ''}>${k ? n : 'Qualquer papel'}</option>`).join('')}</select>${ico('baixo')}</span><span class="sele cx"><select id="peE" aria-label="Época"><option value="">Qualquer época</option>${Object.entries(D.ep).map(([k, n]) => `<option value="${k}"${k === f.e ? ' selected' : ''}>${n}</option>`).join('')}</select>${ico('baixo')}</span></div><p class="dic-q" role="status"></p><div class="pe-l"></div>`;
  const pin = () => { const q = semAcento(f.q.trim()), V = P.filter(p => (!f.s || p.s === f.s) && (!f.g || p.g.includes(f.g)) && (!f.e || p.e === f.e) && (!q || semAcento(p.n + ' ' + p.q).includes(q))); $$('[data-s]', r).forEach(b => b.setAttribute('aria-pressed', b.dataset.s === f.s));
    $('.dic-q', r).textContent = V.length === P.length ? `${P.length} pessoas, da mais antiga à mais recente` : V.length === 1 ? '1 pessoa' : `${V.length} pessoas`;
    $('.pe-l', r).innerHTML = V.length ? Object.entries(D.ep).map(([k, n]) => { const X = V.filter(p => p.e === k); return X.length ? `<section><h2>${n}</h2><div class="pe-g">${X.map((p, i) => `<a href="#historia-pessoa-${p.id}" style="--i:${Math.min(i, 8)}">${retrato(p)}<b>${esc(p.n)}</b><span>${esc(p.q)}</span><i class="ld ld-${p.s}" title="${UM[p.s]}"></i></a>`).join('')}</div></section>` : ''; }).join('') : '<div class="vazio"><h2>Ninguém com esses filtros</h2><p>Tire um dos filtros ou procure por outro nome.</p></div>'; };
  $('#peQ', r).oninput = e => { f.q = e.target.value; pin(); }; $('#peG', r).onchange = e => { f.g = e.target.value; pin(); }; $('#peE', r).onchange = e => { f.e = e.target.value; pin(); }; $$('[data-s]', r).forEach(b => b.onclick = () => { f.s = b.dataset.s; pin(); }); pin();
}
export async function pessoa(r, id, rodape) {
  const D = await pessoas(), i = D.p.findIndex(p => p.id === id), p = D.p[i]; if (!p) { location.hash = 'historia-personagens'; return; }
  const v = deHash(p.v), [t, V] = await Promise.all([textoRef(prefs.ver, v.l, v.c, v.v).catch(() => ''), import('./vocab.js')]), nm = V.PESSOAS.find(x => x[0] === p.n), an = D.p[i - 1], px = D.p[i + 1], acha = k => D.p.find(x => x.id === k); if (!r.isConnected) return;
  r.innerHTML = `<div class="hi pe"><p class="mig"><a href="#historia">História</a> / <a href="#historia-personagens">Personagens</a></p>
  <header class="pe-h">${retrato(p)}<div><p class="pe-t"><i class="ld ld-${p.s}"></i>${UM[p.s]}<span>${D.ep[p.e]}</span></p><h1>${esc(p.n)}</h1><p class="pe-q">${esc(p.q)}</p><p class="lead">${esc(p.fr)}</p>${p.tx.map(x => `<p>${esc(x)}</p>`).join('')}${p.ir ? `<p class="hi-ir">${p.ir.map(([h, n], k) => `<a class="${k ? 'btn-c' : 'btn'}" href="#${h}">${esc(n)}</a>`).join('')}</p>` : ''}</div></header>
  <div class="pe-c"><section class="pe-m rv"><h2>Momentos</h2><ol>${p.mo.map(([ref, n]) => { const x = deHash(ref), ok = lido(x.l, x.c); return `<li${ok ? ' class="ok"' : ''}><a href="#ler-${ref}"><b>${esc(n)}</b><span>${nomeRef(x.l, x.c, x.v)}${ok ? ', capítulo lido' : ''}</span>${ico('dir')}</a></li>`; }).join('')}</ol></section>
    <div class="pe-d">${p.mais ? `<section class="pe-b rv"><h2>${p.s === 'o' ? 'O que havia de bom' : 'O que dá para aprender'}</h2><ul>${p.mais.map(x => `<li>${ico('ok')}${esc(x)}</li>`).join('')}</ul></section>` : ''}${p.menos ? `<section class="pe-b nao rv"><h2>Onde tropeçou</h2><ul>${p.menos.map(x => `<li>${ico('x')}${esc(x)}</li>`).join('')}</ul></section>` : ''}
    ${nm ? `<section class="pe-n rv"><h2>O nome</h2><p><b lang="hbo">${nm[1]}</b><span>${esc(nm[2])}. ${esc(nm[3])} <a href="#palavra-${nm[5]}">Ver a palavra</a></span></p></section>` : ''}</div></div>
  <blockquote class="pe-v rv"><p>${esc(t)}</p><a href="${hashRef(v.l, v.c, v.v)}">${nomeRef(v.l, v.c, v.v)}</a></blockquote>
  ${p.li ? `<section class="pe-li rv"><h2>Quem estava por perto</h2><div>${p.li.map(([k, q]) => { const x = acha(k); return `<a href="#historia-pessoa-${k}">${retrato(x)}<span><b>${esc(x.n)}</b>${esc(q)}</span></a>`; }).join('')}</div></section>` : ''}
  <p class="cred pe-cr">${p.f ? p.f.startsWith('obra-') ? 'Imagem: modelo 3D da Vereda.' : `${credito(p.f)}. Lugar ou objeto ligado à história.` : 'Gravura de Gustave Doré, 1866.'}</p>
  <nav class="hi-v">${an ? `<a href="#historia-pessoa-${an.id}">${ico('esq')}<span>Antes<b>${esc(an.n)}</b></span></a>` : '<span></span>'}${px ? `<a href="#historia-pessoa-${px.id}"><span>Depois<b>${esc(px.n)}</b></span>${ico('dir')}</a>` : ''}</nav>${rodape()}</div>`; revela(r);
}
