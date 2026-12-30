// Memorizar: versículos guardados de cor, com revisão espaçada. Item { t: 'v', l, c, v, v2, cx: caixa, px: próxima data }.
import { $, $$, esc, VERSOES, IX, leRef, nomeRef, hashRef, textoRef, ico, aviso } from './base.js';
import { itens, prefs, lista, salva, apaga } from './estado.js';
import { hojeISO } from './planos.js';
const INT = [1, 2, 4, 8, 16, 35, 70], hoje = () => hojeISO(), mais = n => { const d = new Date(); d.setDate(d.getDate() + n); return hojeISO(d); };
export const devidos = () => lista('v').filter(x => (x.px || '') <= hoje());
const ID = r => `mem-${r.l}-${r.c}-${r.v}-${r.v2 || r.v}`;
export const naMemoria = r => { const x = itens[ID(r)]; return !!x && !x.del; };
export function memoriza(r) { if (naMemoria(r)) { apaga(ID(r)); aviso('Tirado da memorização'); return false; } salva({ id: ID(r), t: 'v', l: r.l, c: r.c, v: r.v, v2: r.v2 || r.v, cx: 0, px: hoje() }); aviso('Posto para memorizar, em Estudos'); return true; }
const txt = x => textoRef(VERSOES[prefs.ver].nt && !IX[x.l].nt ? 'blj' : prefs.ver, x.l, x.c, x.v, x.v2).then(t => t.replace(/^\([^)]{1,12}\):?\s*/, '')).catch(() => ''), nome = x => nomeRef(x.l, x.c, x.v, x.v2 > x.v ? x.v2 : undefined);
const quando = x => { if ((x.px || '') <= hoje()) return 'hoje'; const [a, m, d] = x.px.split('-').map(Number), n = Math.round((new Date(a, m - 1, d) - new Date(new Date().toDateString())) / 864e5); return n === 1 ? 'amanhã' : `em ${n} dias`; };
const SUG = [['psa', 119, 105], ['jhn', 3, 16], ['php', 4, 6, 7], ['rom', 8, 28], ['psa', 23, 1], ['jos', 1, 9]];
export async function memoria(m, muda) {
  const L = lista('v').sort((a, b) => (a.px || '') < (b.px || '') ? -1 : 1), D = devidos().length; const T = await Promise.all(L.map(txt)); if (!m?.isConnected) return;
  m.innerHTML = `<header class="tl-h"><div><h1>Memorizar</h1><p>Cada versículo volta para revisão no tempo certo: primeiro amanhã, depois cada vez mais espaçado.</p></div>${D ? `<button type="button" class="btn" id="rev">Revisar ${D} agora</button>` : ''}</header>
  <form class="wk-f" id="fMem"><label class="campo">${ico('livro')}<span class="so-leitor">Versículo</span><input id="qMem" autocomplete="off" placeholder="Salmo 119.105"></label><button class="btn-c" type="submit">Acrescentar</button></form>
  ${L.length ? `<ul class="mem">${L.map((x, i) => `<li><div><a href="${hashRef(x.l, x.c, x.v)}"><b>${nome(x)}</b></a><p>${esc(T[i])}</p></div><span class="mem-n" role="img" aria-label="Nível ${x.cx || 0} de 6">${INT.slice(0, 6).map((_, k) => `<i${k < (x.cx || 0) ? ' class="on"' : ''}></i>`).join('')}</span><time>${quando(x)}</time><button type="button" class="bi" data-t="${x.id}" aria-label="Treinar ${nome(x)}">${ico('play')}</button><button type="button" class="bi" data-r="${x.id}" aria-label="Tirar ${nome(x)}">${ico('lixo')}</button></li>`).join('')}</ul>`
    : `<section class="pl-o"><h2>Bons para começar</h2><div>${(await Promise.all(SUG.map(async ([l, c, v, v2]) => { const x = { l, c, v, v2: v2 || v }; return `<button type="button" data-s="${[l, c, v, v2 || v]}"><b>${nome(x)}</b><span>${esc((await txt(x)))}</span></button>`; }))).join('')}</div></section>`}`;
  $('#fMem', m).onsubmit = e => { e.preventDefault(); const r = leRef($('#qMem', m).value); if (!r?.v) return aviso('Escreva livro, capítulo e versículo, como Salmo 119.105'); if (!naMemoria(r)) memoriza(r); muda(); };
  $$('[data-s]', m).forEach(b => b.onclick = () => { const [l, c, v, v2] = b.dataset.s.split(','); memoriza({ l, c: +c, v: +v, v2: +v2 }); muda(); });
  $$('[data-r]', m).forEach(b => b.onclick = () => { const v = apaga(b.dataset.r), a = $('#aviso'); muda(); aviso('Versículo tirado'); a.insertAdjacentHTML('beforeend', ' <button type="button">Desfazer</button>'); $('button', a).onclick = () => { salva({ ...v }); a.classList.remove('on'); muda(); }; });
  $$('[data-t]', m).forEach(b => b.onclick = () => treina([itens[b.dataset.t]], muda)); if (D) $('#rev', m).onclick = () => treina(devidos(), muda);
}
async function treina(F, fim) { // esconde palavras aos poucos; quem treina diz como foi
  const d = $('#janela'), T = await Promise.all(F.map(txt)); let i = 0, nv = 1; d.className = 'jan-mem'; d.onclose = () => { d.onclose = null; fim(); };
  const pin = () => {
    if (i >= F.length) { d.innerHTML = `<div class="tr-f"><h2>Revisão feita</h2><p>${F.length} ${F.length === 1 ? 'versículo' : 'versículos'}. O próximo volta no dia certo.</p><button type="button" class="btn">Fechar</button></div>`; $('.btn', d).onclick = () => d.close(); return; }
    const x = F[i], P = T[i].split(/([\p{L}\p{M}\d]+)/u); let k = 0; const N = P.filter((_, j) => j % 2).length, some = j => nv === 2 || (nv === 1 && (j * 7 + 3) % 5 < 2);
    d.innerHTML = `<header><h2>${nome(x)}</h2><span>${i + 1} de ${F.length}</span><button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button></header><p class="tr-t">${P.map((w, j) => { if (!(j % 2)) return esc(w); const q = k++; return some(q) ? `<button type="button" class="esc" aria-label="Mostrar palavra" data-w="${esc(w)}">${esc(w[0])}${'_'.repeat(Math.max(1, w.length - 1))}</button>` : esc(w); }).join('')}</p>
      <div class="modos" role="group" aria-label="Quanto esconder">${['Ler', 'Esconder algumas', 'Só iniciais'].map((n, q) => `<button type="button" data-n="${q}" aria-pressed="${nv === q}">${n}</button>`).join('')}</div><p class="peq">Diga em voz alta. Toque numa palavra para ver.</p><footer><button type="button" class="btn-c" data-f="0">Errei</button><button type="button" class="btn-c" data-f="1">Quase</button><button type="button" class="btn" data-f="2">Sabia de cor</button></footer>`;
    $('.fecha', d).onclick = () => d.close(); $$('.esc', d).forEach(b => b.onclick = () => { b.replaceWith(Object.assign(document.createElement('mark'), { textContent: b.dataset.w })); }); $$('[data-n]', d).forEach(b => b.onclick = () => { nv = +b.dataset.n; pin(); });
    $$('[data-f]', d).forEach(b => b.onclick = () => { const f = +b.dataset.f, cx = f === 2 ? Math.min(6, (x.cx || 0) + 1) : f === 1 ? x.cx || 0 : 0; salva({ ...itens[x.id], cx, px: mais(f === 0 ? 1 : INT[cx]) }, true); i++; pin(); });
  }; pin(); if (!d.open) d.showModal();
}
