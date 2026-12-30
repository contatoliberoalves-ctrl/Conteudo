// Gravuras, visor de imagem e revelação ao rolar.
import { $, $$, esc, json, ico, reduz } from './base.js';
let GR = null; export const gravuras = async () => GR ??= (await json('gravuras.json')).map(g => ({ k: 'g-' + g[0], t: g[1], l: g[2].split('-')[0], c: +g[2].split('-')[1], w: g[3], h: g[4] }));
export const img = (g, extra = '') => `<img src="fotos/${g.k}.webp" alt="Gravura: ${esc(g.t)}" width="${g.w}" height="${g.h}" ${extra}>`;
export function revela(r) { // elementos com .rv entram quando aparecem na tela
  const E = $$('.rv:not(.vi)', r); if (reduz.matches || !('IntersectionObserver' in self)) return E.forEach(e => e.classList.add('vi'));
  const io = new IntersectionObserver(L => L.forEach(x => { if (x.isIntersecting) { x.target.classList.add('vi'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' }); E.forEach(e => io.observe(e));
}
export function abreImagem(src, leg = '', cred = '') {
  const d = $('#janela'); d.className = 'jan-img'; d.innerHTML = `<button class="bi fecha" type="button" aria-label="Fechar">${ico('x')}</button><figure><div class="zm"><img src="${src}" alt="${esc(leg)}"></div><figcaption><b>${esc(leg)}</b> ${cred}</figcaption></figure>`; const z = $('.zm', d), i = $('img', d);
  $('.fecha', d).onclick = () => d.close(); i.onclick = e => { const on = z.classList.toggle('on'); if (on) { const b = i.getBoundingClientRect(); i.style.transformOrigin = `${(e.clientX - b.left) / b.width * 100}% ${(e.clientY - b.top) / b.height * 100}%`; } }; z.onpointermove = e => { if (!z.classList.contains('on')) return; const b = z.getBoundingClientRect(); i.style.transformOrigin = `${(e.clientX - b.left) / b.width * 100}% ${(e.clientY - b.top) / b.height * 100}%`; }; d.showModal();
}
