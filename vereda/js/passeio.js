// Passeio pelo app: boas-vindas na primeira entrada, uma parada por seção e opção de rever quando quiser.
import { $, $$, ico, reduz } from './base.js';
import { salvaPrefs, prefs } from './estado.js';
const P = [ // hash, o que iluminar (o primeiro que estiver à vista), título, texto, foto
  ['ler-jhn-3', ['.v[data-v="16"]', '.folha'], 'Toque em qualquer palavra', 'Aparece a palavra do hebraico ou do grego, com o sentido e onde mais ela é usada. Tocando no número do versículo você grifa, comenta e compara versões.'],
  ['ler-jhn-3', ['.barra'], 'Escolha como ler', 'Aqui você troca de versão, lê duas lado a lado, ouve o capítulo e muda o tamanho da letra.'],
  ['devocional', ['.dv-h'], 'Uma mensagem por dia', 'Leia, escreva o que ficou para você e, se quiser, deixe um comentário. Os comentários passam por aprovação.'],
  ['', ['#nav [data-v=mapa]'], 'Mapa em três dimensões', 'Siga as viagens da Bíblia, conheça cidades e povos e entre no templo, na arca e em outras construções.', 'obra-tabernaculo'],
  ['', ['#nav [data-v=historia]', '#nav .mais'], 'A história em ordem', 'De Abraão às primeiras igrejas: o que aconteceu, quem viveu ali e como era o dia a dia.', 'jerusalem'],
  ['palavras', ['.dic-t', '.dic-c'], 'Dicionário do original', 'São 14 mil palavras, e coleções de nomes, lugares, festas e medidas. Em Praticar, os cartões ajudam a guardar o sentido.'],
  ['estudos', ['.wk > :last-child', '#tela > *'], 'Tudo o que você escreve', 'Notas, grifos, esboços, estudos guiados e planos de leitura ficam juntos aqui.'],
  ['inicio', ['#abreBusca'], 'Vá direto', 'Escreva João 3.16, graça ou Belém. O app encontra a passagem, a palavra ou o lugar.']];
const caixa = () => document.getElementById('passeio');
export function convida() { // só na primeira entrada
  if (prefs.tour) return; salvaPrefs({ tour: 1 });
  const d = $('#janela'); d.className = 'jan-bv'; d.innerHTML = `<img src="fotos/galileia.webp" alt=""><div><h2>Boas-vindas à Vereda</h2><p>Uma Bíblia para ler, entender as palavras do original e ver onde tudo aconteceu.</p><p class="bts"><button type="button" class="btn" data-sim>Conhecer o app</button><button type="button" class="btn-c" data-nao>Entrar direto</button></p><small>Leva um minuto. Depois você pode rever pelo início ou pela sua conta.</small></div>`;
  $('[data-sim]', d).onclick = () => { d.close(); comeca(); }; $('[data-nao]', d).onclick = () => d.close(); d.showModal(); $('[data-sim]', d).focus();
}
let i = -1, volta = '', vez = 0;
export function comeca() {
  if (caixa()) return; salvaPrefs({ tour: 1 }); const b = document.createElement('div'); b.id = 'passeio'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-modal', 'true'); b.setAttribute('aria-label', 'Passeio pelo app'); b.innerHTML = '<i class="ps-luz"></i><div class="ps-c" tabindex="-1"></div>'; document.body.append(b);
  volta = 'inicio'; $('#topo').inert = $('#tela').inert = true; document.body.classList.add('em-passeio'); addEventListener('keydown', tecla, true); addEventListener('resize', poe); addEventListener('scroll', poe, { passive: true }); i = -1; vai(0);
}
function fim(h = volta) { vez++; caixa()?.remove(); $('#topo').inert = $('#tela').inert = false; document.body.classList.remove('em-passeio'); removeEventListener('keydown', tecla, true); removeEventListener('resize', poe); removeEventListener('scroll', poe); if (location.hash.slice(1) !== h) location.hash = h; }
function tecla(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fim(); } else if (e.key === 'ArrowRight') { e.stopPropagation(); vai(i + 1); } else if (e.key === 'ArrowLeft' && i) { e.stopPropagation(); vai(i - 1); } }
const visivel = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).display !== 'none'; };
const espera = async (S, v) => { for (let n = 0; n < 40; n++) { if (v !== vez) return null; for (const s of S) { const e = $(s); if (visivel(e) && (n > 6 || s === S[0])) return e; } await new Promise(r => setTimeout(r, 70)); } return null; };
let alvo = null;
async function vai(n) {
  if (n < 0) return; const v = ++vez; i = n; if (n >= P.length) return ultimo();
  const [h, S, t, x, f] = P[n]; alvo = null; if (h && location.hash.slice(1) !== h) location.hash = h; else if (!h && $$('.cena').length) location.hash = 'inicio';
  cartao(`${f ? `<img src="fotos/${f}.webp" alt="">` : ''}<p class="ps-q">${n + 1} de ${P.length}</p><h2>${t}</h2><p>${x}</p><div class="ps-bt"><button type="button" class="lk" data-f>Sair</button><span></span>${n ? `<button type="button" class="btn-c" data-a aria-label="Anterior">${ico('esq')}</button>` : ''}<button type="button" class="btn" data-p>Próximo</button></div>`);
  poe(); const e = await espera(S, v); if (v !== vez) return; alvo = e; if (e && !e.closest('#topo')) { const r = e.getBoundingClientRect(); const y0 = h.startsWith('ler') && n === 0 ? 175 : Math.max(90, innerHeight * .16); if (r.top < y0 - 30 || r.top > innerHeight * .5) scrollBy({ top: r.top - y0, behavior: 'instant' }); } poe();
}
function ultimo() {
  alvo = null; cartao(`<h2>Por onde você quer começar?</h2><div class="ps-e">${[['devocional', 'Ler a mensagem de hoje'], ['ler-jhn-1', 'Começar pelo Evangelho de João'], ['estudos-planos', 'Escolher um plano de leitura'], ['mapa', 'Viajar pelo mapa']].map(([h, n]) => `<button type="button" data-h="${h}">${n}${ico('dir')}</button>`).join('')}</div><div class="ps-bt"><button type="button" class="lk" data-f>Só olhar o início</button></div>`); $$('[data-h]', caixa()).forEach(b => b.onclick = () => fim(b.dataset.h)); poe();
}
function cartao(h) { const c = $('.ps-c', caixa()); c.innerHTML = h; $('[data-f]', c).onclick = () => fim(); const p = $('[data-p]', c), a = $('[data-a]', c); if (p) p.onclick = () => vai(i + 1); if (a) a.onclick = () => vai(i - 1); c.focus({ preventScroll: true }); if (!reduz.matches) c.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.75,.2,1)' }); }
function poe() { // ilumina o alvo e põe o cartão no lado com espaço
  const b = caixa(); if (!b) return; const l = $('.ps-luz', b), c = $('.ps-c', b), W = innerWidth, H = innerHeight, cw = c.offsetWidth, ch = c.offsetHeight, m = 16; let r0 = alvo?.isConnected ? alvo.getBoundingClientRect() : null; if (r0 && alvo.matches('.v')) { const q = (alvo.closest('p') || alvo.parentElement).getBoundingClientRect(); r0 = { left: q.left - 6, right: q.right + 6, top: r0.top, bottom: r0.bottom }; }
  if (!r0) { l.style.cssText = `left:${W / 2}px;top:${H / 2}px;width:0;height:0`; c.style.left = (W - cw) / 2 + 'px'; c.style.top = Math.max(m, (H - ch) / 2) + 'px'; return; }
  const p = 6, x = Math.max(4, r0.left - p), y = Math.max(4, r0.top - p), x2 = Math.min(W - 4, r0.right + p), y2 = Math.min(H - 4, r0.bottom + p, Math.max(r0.top + p, H * .62 + (r0.top > H * .5 ? H : 0))); l.style.cssText = `left:${x}px;top:${y}px;width:${x2 - x}px;height:${Math.max(0, y2 - y)}px`;
  const meio = Math.min(W - cw - m, Math.max(m, x + (x2 - x) / 2 - cw / 2)); let cx, cy;
  if (W >= 1000 && x2 < 130) { cx = x2 + 18; cy = Math.min(H - ch - m, Math.max(m, y + (y2 - y) / 2 - ch / 2)); }
  else if (H - y2 > ch + m + 14) { cx = meio; cy = y2 + 14; } else if (y > ch + m + 14) { cx = meio; cy = y - ch - 14; } else { cx = W - cw - m; cy = H - ch - m; }
  c.style.left = cx + 'px'; c.style.top = cy + 'px';
}
addEventListener('click', e => { if (e.target.closest?.('[data-passeio]')) { e.preventDefault(); $('#janela').close?.(); comeca(); } });
