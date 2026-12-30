// Planos de leitura: um item { t: 'r', pl, ini, ok: [dias] } por plano.
import { $, $$, esc, LIVROS, IX, hashRef, ico, aviso } from './base.js';
import { itens, lista, salva, apaga, lido, marcaLido, aoLer } from './estado.js';
const faixa = (a, b) => LIVROS.slice(IX[a].i, IX[b].i + 1).map(x => x.id);
export const PLANOS = [ // id, nome, descrição, dias, livros
  ['evangelhos', 'Os quatro Evangelhos', 'Mateus, Marcos, Lucas e João em um mês', 30, () => faixa('mat', 'jhn')],
  ['nt90', 'Novo Testamento em 90 dias', 'Três capítulos por dia, de Mateus a Apocalipse', 90, () => faixa('mat', 'rev')],
  ['biblia', 'A Bíblia em um ano', 'De Gênesis a Apocalipse, três ou quatro capítulos por dia', 365, () => faixa('gen', 'rev')],
  ['salmos', 'Salmos em dois meses', 'Dois ou três salmos por dia', 60, () => ['psa']],
  ['proverbios', 'Provérbios, um por dia', 'Trinta e um capítulos, um mês', 31, () => ['pro']],
  ['paulo', 'Cartas de Paulo', 'De Romanos a Filemom em um mês', 30, () => faixa('rom', 'phm')],
  ['pentateuco', 'Os cinco primeiros livros', 'De Gênesis a Deuteronômio em nove semanas', 63, () => faixa('gen', 'deu')]];
const mapa = new Map();
export function dias(id) { // divide os capítulos em partes iguais, na ordem
  if (mapa.has(id)) return mapa.get(id); const p = PLANOS.find(p => p[0] === id); if (!p) return [];
  const C = p[4]().flatMap(l => Array.from({ length: IX[l].caps }, (_, i) => [l, i + 1])), D = Array.from({ length: p[3] }, (_, i) => C.slice(Math.round(i * C.length / p[3]), Math.round((i + 1) * C.length / p[3]))); mapa.set(id, D); return D;
}
export const hojeISO = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dt = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
export const atual = p => Math.round((dt(hojeISO()) - dt(p.ini)) / 864e5); // dia do plano em que estamos, a partir de 0
export const nomeP = id => PLANOS.find(p => p[0] === id)?.[1] || id;
export const rotulo = D => { const R = []; for (const [l, c] of D) { const u = R.at(-1); if (u && u[0] === l && u[2] === c - 1) u[2] = c; else R.push([l, c, c]); } return R.map(([l, a, b]) => `${IX[l].n} ${a}${b > a ? ' a ' + b : ''}`).join(', '); };
export const meus = () => lista('r').sort((a, b) => a.cri - b.cri);
export function comeca(pl, ini = hojeISO()) { const v = itens['pl-' + pl]; aviso('Plano começado'); return salva({ id: 'pl-' + pl, t: 'r', pl, ini, ok: v && !v.del ? v.ok : [] }); }
export function feito(p, i, sim) { const s = new Set(p.ok); sim ? s.add(i) : s.delete(i); salva({ ...p, ok: [...s].sort((a, b) => a - b) }); }
aoLer.add((l, c) => meus().forEach(p => { const D = dias(p.pl), i = D.findIndex(d => d.some(x => x[0] === l && x[1] === c)); if (i >= 0 && !p.ok.includes(i) && D[i].every(x => lido(...x))) feito(p, i, true); }));
// o próximo dia por ler, para o início e para a visão geral
export async function planoDoDia() {
  const p = meus().find(p => p.ok.length < dias(p.pl).length); if (!p) return `<div class="plh vz"><span>Plano de leitura</span><b>Leia um pouco por dia</b><p>Escolha um plano e a leitura de hoje aparece aqui.</p><button type="button" class="btn-c" data-novo-pl>Escolher um plano</button></div>`;
  const D = dias(p.pl), i = D.findIndex((_, k) => !p.ok.includes(k)), a = atual(p), at = i > a ? 'adiantado' : i < a ? `${a - i} ${a - i === 1 ? 'dia' : 'dias'} para alcançar` : 'em dia';
  return `<div class="plh"><span>${esc(nomeP(p.pl))}</span><b>Dia ${i + 1} de ${D.length}</b><ul>${D[i].map(([l, c]) => `<li><button type="button" class="chk" data-l="${l}" data-c="${c}" aria-pressed="${lido(l, c)}" aria-label="Marcar ${IX[l].n} ${c} como lido">${ico('ok')}</button><a href="${hashRef(l, c)}">${IX[l].n} ${c}</a></li>`).join('')}</ul><i class="pg" style="--p:${p.ok.length / D.length * 100}%"></i><em>${p.ok.length ? `${p.ok.length} ${p.ok.length === 1 ? 'dia feito' : 'dias feitos'}, ` : ''}${at}. <a href="#estudos-planos">Ver o plano</a></em></div>`;
}
export function ligaPlano(r, muda) { $$('.chk[data-l]', r).forEach(b => b.onclick = () => { const l = b.dataset.l, c = +b.dataset.c, s = !lido(l, c); marcaLido(l, c, s); b.setAttribute('aria-pressed', s); setTimeout(muda, 350); }); }
export function escolhePlano(ok) {
  const d = $('#janela'); d.className = 'jan-nov'; d.innerHTML = `<header><h2>Escolher um plano</h2><button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button></header><form class="frm"><div class="mods">${PLANOS.map(([k, n, x, q], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}"><b>${n}</b><span>${x}</span></button>`).join('')}</div><label>Começar em<input type="date" id="plIni" value="${hojeISO()}" required></label><button class="btn" type="submit">Começar o plano</button></form>`; let k = PLANOS[0][0];
  $('.fecha', d).onclick = () => d.close(); $$('[data-k]', d).forEach(b => b.onclick = () => { k = b.dataset.k; $$('[data-k]', d).forEach(x => x.setAttribute('aria-pressed', x === b)); }); $('form', d).onsubmit = e => { e.preventDefault(); const i = $('#plIni', d).value; d.close(); comeca(k, i || hojeISO()); ok?.(); }; if (!d.open) d.showModal();
}
// ---------- tela de planos, dentro de Estudos
let sem = null;
export function telaPlanos(m, muda) {
  const M = meus(); m.innerHTML = `<header class="tl-h"><div><h1>Planos de leitura</h1><p>A leitura de cada dia, no seu ritmo. Atrasou? O plano continua de onde você parou.</p></div><button type="button" class="btn" id="plNovo">${ico('mais')}Começar um plano</button></header>
  ${M.map(p => { const D = dias(p.pl), a = atual(p), prox = D.findIndex((_, k) => !p.ok.includes(k)), s = sem?.[0] === p.id ? sem[1] : Math.floor(Math.max(0, prox) / 7), S = Math.ceil(D.length / 7), i0 = dt(p.ini); return `<section class="pln"><header><div><h2>${esc(nomeP(p.pl))}</h2><p>${p.ok.length} de ${D.length} dias, ${Math.round(p.ok.length / D.length * 100)}%${prox < 0 ? '. Plano concluído' : prox < a ? `. ${a - prox} ${a - prox === 1 ? 'dia' : 'dias'} para alcançar` : '. Em dia'}</p></div>${prox >= 0 && prox < a ? `<button type="button" class="btn-c" data-re="${p.id}">Ajustar datas</button>` : ''}<button type="button" class="bi" data-ap="${p.id}" aria-label="Tirar o plano ${esc(nomeP(p.pl))}">${ico('lixo')}</button></header><i class="pg" style="--p:${p.ok.length / D.length * 100}%"></i>
    <nav><button type="button" class="bi" data-s="-1" data-id="${p.id}" aria-label="Semana anterior" ${s ? '' : 'disabled'}>${ico('esq')}</button><b>Semana ${s + 1} de ${S}</b><button type="button" class="bi" data-s="1" data-id="${p.id}" aria-label="Próxima semana" ${s < S - 1 ? '' : 'disabled'}>${ico('dir')}</button></nav>
    <ol>${D.slice(s * 7, s * 7 + 7).map((d, k) => { const i = s * 7 + k, q = new Date(i0); q.setDate(q.getDate() + i); return `<li class="${p.ok.includes(i) ? 'ok' : ''}${i === prox ? ' vez' : ''}"><button type="button" class="chk" data-id="${p.id}" data-i="${i}" aria-pressed="${p.ok.includes(i)}" aria-label="Marcar o dia ${i + 1}">${ico('ok')}</button><span>Dia ${i + 1}<small>${q.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '')}</small></span><a href="${hashRef(...(d.find(x => !lido(...x)) || d[0]))}">${esc(rotulo(d))}</a></li>`; }).join('')}</ol></section>`; }).join('')}
  <section class="pl-o"><h2>${M.length ? 'Outros planos' : 'Escolha por onde começar'}</h2><div>${PLANOS.filter(p => !M.some(x => x.pl === p[0])).map(([k, n, x, q]) => `<button type="button" data-k="${k}"><b>${n}</b><span>${x}</span><em>${q} dias</em></button>`).join('')}</div></section>`;
  const id = b => itens[b.dataset.id]; $('#plNovo', m).onclick = () => escolhePlano(muda); $$('[data-k]', m).forEach(b => b.onclick = () => { comeca(b.dataset.k); muda(); });
  $$('.chk', m).forEach(b => b.onclick = () => { const p = id(b), i = +b.dataset.i, s = !p.ok.includes(i); sem = [p.id, Math.floor(i / 7)]; feito(p, i, s); if (s) dias(p.pl)[i].forEach(x => lido(...x) || marcaLido(...x, true)); muda(); });
  $$('[data-s]', m).forEach(b => b.onclick = () => { const p = id(b), D = dias(p.pl), prox = Math.max(0, D.findIndex((_, k) => !p.ok.includes(k))), s = sem?.[0] === p.id ? sem[1] : Math.floor(prox / 7); sem = [p.id, s + +b.dataset.s]; muda(); });
  $$('[data-re]', m).forEach(b => b.onclick = () => { const p = itens[b.dataset.re], prox = dias(p.pl).findIndex((_, k) => !p.ok.includes(k)), d = new Date(); d.setDate(d.getDate() - prox); salva({ ...p, ini: hojeISO(d) }); aviso('Datas ajustadas: a leitura de hoje é a próxima da lista'); muda(); });
  $$('[data-ap]', m).forEach(b => b.onclick = () => { const v = apaga(b.dataset.ap), a = $('#aviso'); muda(); aviso('Plano retirado'); a.insertAdjacentHTML('beforeend', ' <button type="button">Desfazer</button>'); $('button', a).onclick = () => { salva({ ...v }); a.classList.remove('on'); muda(); }; });
}
