// Letra capitular, gravuras, visor de imagem e revelação ao rolar.
import { $, $$, esc, json, ico, reduz } from './base.js';
let GR = null, n = 0; export const gravuras = async () => GR ??= (await json('gravuras.json')).map(g => ({ k: 'g-' + g[0], t: g[1], l: g[2].split('-')[0], c: +g[2].split('-')[1], w: g[3], h: g[4] }));
export const img = (g, extra = '') => `<img src="fotos/${g.k}.webp" alt="Gravura: ${esc(g.t)}" width="${g.w}" height="${g.h}" ${extra}>`;
// ramo em espiral com folhas, espelhado nos quatro cantos do quadro
const espiral = (() => { const P = []; for (let i = 0; i <= 46; i++) { const t = i / 46, a = 1.2 + t * 8.2, r = 21 * (1 - t) ** .85 + 1.2; P.push([25 + Math.cos(a) * r, 25 + Math.sin(a) * r]); } return P; })();
const ramo = 'M' + espiral.map(p => p.map(x => x.toFixed(1)).join(' ')).join('L'), folhas = [3, 8, 13, 19, 26].map((i, k) => { const [x, y] = espiral[i], [u, v] = espiral[i + 1], g = Math.atan2(v - y, u - x) * 57.3 + (k % 2 ? 62 : -62); return `<path d="M0 0c3-4 8-4 11 0c-3 4-8 4-11 0z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(0)}) scale(${(1 - k * .11).toFixed(2)})"/>`; }).join('');
export function capitular(L, cls = '') { // L: letra desenhada por cima do ramo
  const id = 'rm' + ++n, m = [[1, 1, 3, 3], [-1, 1, 97, 3], [1, -1, 3, 97], [-1, -1, 97, 97]].map(([a, b, x, y]) => `<use href="#${id}" transform="translate(${x} ${y}) scale(${a * .9} ${b * .9})"/>`).join('');
  return `<svg class="capit ${cls}" viewBox="0 0 100 100" aria-hidden="true"><defs><g id="${id}"><path class="rm" pathLength="1" d="${ramo}"/><g class="fo">${folhas}</g><circle cx="26" cy="25" r="2.4"/></g></defs><rect width="100" height="100" class="fd"/>${m}<rect x="3" y="3" width="94" height="94" class="mo"/><rect x="5.5" y="5.5" width="89" height="89" class="mi"/><text x="50" y="${/[QJ]/.test(L) ? 75 : 78}" text-anchor="middle">${esc(L)}</text></svg>`;
}
export const comCapitular = (t, cls) => { const s = t.replace(/^[^\p{L}]+/u, ''), k = s[0] || 'A'; return `${capitular(k.normalize('NFD')[0].toUpperCase(), cls)}<span class="so-leitor">${esc(k)}</span><span class="ini-r">${esc(s.slice(1))}</span>`; };
export const filete = `<svg class="filete" viewBox="0 0 240 16" aria-hidden="true"><path d="M0 8h96M144 8h96M108 8c4-7 8-7 12 0c4 7 8 7 12 0c-4-7-8-7-12 0c-4 7-8 7-12 0z"/></svg>`;
export function revela(r) { // elementos com .rv entram quando aparecem na tela
  const E = $$('.rv:not(.vi)', r); if (reduz.matches || !('IntersectionObserver' in self)) return E.forEach(e => e.classList.add('vi'));
  const io = new IntersectionObserver(L => L.forEach(x => { if (x.isIntersecting) { x.target.classList.add('vi'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' }); E.forEach(e => io.observe(e));
}
export function abreImagem(src, leg = '', cred = '') {
  const d = $('#janela'); d.className = 'jan-img'; d.innerHTML = `<button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button><figure><div class="zm"><img src="${src}" alt="${esc(leg)}"></div><figcaption><b>${esc(leg)}</b> ${cred}</figcaption></figure>`; const z = $('.zm', d), i = $('img', d);
  $('.fecha', d).onclick = () => d.close(); i.onclick = e => { const on = z.classList.toggle('on'); if (on) { const b = i.getBoundingClientRect(); i.style.transformOrigin = `${(e.clientX - b.left) / b.width * 100}% ${(e.clientY - b.top) / b.height * 100}%`; } }; z.onpointermove = e => { if (!z.classList.contains('on')) return; const b = z.getBoundingClientRect(); i.style.transformOrigin = `${(e.clientX - b.left) / b.width * 100}% ${(e.clientY - b.top) / b.height * 100}%`; }; d.showModal();
}
