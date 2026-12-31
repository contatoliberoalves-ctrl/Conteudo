// Gráficos da conta e do painel: uma cor só, valor ao passar o dedo ou o mouse, e texto sempre em tinta.
import { $, $$ } from './base.js';
import { hojeISO } from './planos.js';
export const N = n => Number(n || 0).toLocaleString('pt-BR'), pl = (n, a, b) => `${N(n)} ${+n === 1 ? a : b}`;
export const DT = t => new Date(t.length === 10 ? t + 'T12:00' : t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }), DH = t => new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
export const DC = t => new Date(t.length === 10 ? t + 'T12:00' : t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '');
export const iniciais = n => (n || '?').trim().split(/\s+/).filter((_, i, a) => !i || i === a.length - 1).map(x => x[0]).join('').toUpperCase();
const LG = 640, AL = 190, E0 = 38;
const teto = S => { const m = Math.max(4, ...S), e = 10 ** Math.floor(Math.log10(m)), p = [1, 2, 2.5, 5, 10].map(q => q * e).find(q => q * 2 >= m && Number.isInteger(q)) || m; return p * 2; };
export function linha(S, k, nome) {
  const mx = teto(S.map(o => o[k])), x = i => E0 + i * (LG - E0 - 14) / Math.max(1, S.length - 1), y = v => 14 + (AL - 40) * (1 - v / mx), P = S.map((o, i) => `${x(i).toFixed(1)},${y(o[k]).toFixed(1)}`).join(' L'), q = [0, Math.floor((S.length - 1) / 2), S.length - 1], c = d => DT(d).slice(0, 5);
  return `<div class="gf-b"><svg class="gf" viewBox="0 0 ${LG} ${AL}" data-k="${k}" data-mx="${mx}" tabindex="0" role="img" aria-label="${nome}, de ${c(S[0].d)} a ${c(S.at(-1).d)}. Último valor: ${S.at(-1)[k]}">${[0, mx / 2, mx].map(v => `<line x1="${E0}" x2="${LG - 14}" y1="${y(v)}" y2="${y(v)}" class="gr-l"/><text x="30" y="${y(v) + 4}" text-anchor="end">${N(v)}</text>`).join('')}${q.map((i, j) => `<text x="${x(i)}" y="${AL - 5}" text-anchor="${['start', 'middle', 'end'][j]}">${c(S[i].d)}</text>`).join('')}<path class="gf-a" d="M${P} L${x(S.length - 1)},${y(0)} L${x(0)},${y(0)}Z"/><path class="gf-l" pathLength="1" d="M${P}"/><g class="gf-c" hidden><line y1="14" y2="${y(0)}"/><circle r="5"/></g></svg><div class="gf-t" hidden></div></div>`;
}
export function ligaGraf(r, S, un) {
  $$('.gf', r).forEach(g => { const k = g.dataset.k, mx = +g.dataset.mx, c = $('.gf-c', g), tp = $('.gf-t', g.parentElement); let i = S.length - 1; const x = i => E0 + i * (LG - E0 - 14) / Math.max(1, S.length - 1), y = v => 14 + (AL - 40) * (1 - v / mx);
    const poe = q => { i = Math.max(0, Math.min(S.length - 1, q)); c.removeAttribute('hidden'); $('line', c).setAttribute('x1', x(i)); $('line', c).setAttribute('x2', x(i)); $('circle', c).setAttribute('cx', x(i)); $('circle', c).setAttribute('cy', y(S[i][k])); tp.hidden = false; tp.innerHTML = `<b>${N(S[i][k])}</b> ${un[k]}<span>${new Date(S[i].d + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '')}</span>`; const p = x(i) / LG * 100; tp.style.left = p + '%'; tp.style.translate = `${p < 18 ? 0 : p > 82 ? -100 : -50}% 0`; }, some = () => { c.setAttribute('hidden', ''); tp.hidden = true; };
    g.onpointermove = g.onpointerdown = e => { const b = g.getBoundingClientRect(); poe(Math.round(((e.clientX - b.left) / b.width * LG - E0) / (LG - E0 - 14) * (S.length - 1))); }; g.onpointerleave = some; g.onblur = some; g.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); poe(i + d); } }; });
}
// linha pequena, sem eixo, para acompanhar um número
export const faisca = S => { const m = Math.max(1, ...S), P = S.map((v, i) => `${(i * 100 / Math.max(1, S.length - 1)).toFixed(1)},${(27 - v / m * 24).toFixed(1)}`).join(' L'); return `<svg class="fsc" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path class="gf-a" d="M${P} L100,30 L0,30Z"/><path class="gf-l" d="M${P}" vector-effect="non-scaling-stroke"/></svg>`; };
// colunas: [[rótulo, valor, texto ao passar o mouse, destaque]]
export const colunas = (L, nome) => { const m = Math.max(1, ...L.map(x => x[1])); return `<ol class="col" aria-label="${nome}">${L.map(([r, v, t, d], i) => `<li title="${t}"${d ? ' class="ag"' : ''}><b>${v ? N(v) : ''}</b><i style="--p:${v / m * 100}%;--i:${i}"></i><span>${r}</span></li>`).join('')}</ol>`; };
export const barras = (L, trilho) => { const m = Math.max(1, ...L.map(x => x[1])); return `<ol class="bh">${L.map(([n, v, t, tt]) => `<li${tt ? ` title="${tt}"` : ''}><span>${n}</span><i style="--p:${trilho ? v : v / m * 100}%"${trilho ? ' class="tr"' : ''}></i><b>${t ?? N(v)}</b></li>`).join('')}</ol>`; };
export const anel = (p, dentro, cls = '') => `<div class="anl ${cls}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="an-v" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${Math.max(p > 0 ? 1 : 0, Math.min(100, p))} 200" ${p > 0 ? '' : 'opacity="0"'}/></svg><div>${dentro}</div></div>`;
// quadro de dias: uma coluna por semana, de domingo a sábado
export function quadro(M, semanas, diz, nivel) {
  const h = new Date(), n = (semanas - 1) * 7 + h.getDay() + 1, D = Array.from({ length: n }, (_, i) => { const q = new Date(h); q.setDate(q.getDate() - (n - 1 - i)); return q; }), ms = []; let u = -1;
  for (let s = 0; s < semanas; s++) { const q = D[s * 7], m = q.getMonth(); ms.push(m !== u && s < semanas - 1 ? q.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '') : ''); u = m; }
  return `<div class="qds" style="--n:${semanas}"><div class="qds-m" aria-hidden="true">${ms.map((x, i) => `<span>${i || D[0].getDate() < 20 ? x : ''}</span>`).join('')}</div><div class="cal">${D.map(q => { const s = hojeISO(q), o = M.get(s); return `<i class="k${nivel(o)}" title="${DT(s)}: ${diz(o)}"></i>`; }).join('')}</div><p class="cal-l">Menos <i class="k0"></i><i class="k1"></i><i class="k2"></i><i class="k3"></i><i class="k4"></i> Mais</p></div>`;
}
