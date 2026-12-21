// Molde "TDAH · Carrossel" (TDAH com Líbero, TDAH na OAB, TDAH nos estudos): slides 1080×1350.
// Tipos: capa, texto, lista, foco, cta. "marca" do post escolhe a linha; cada slide pode escolher o fundo.
import { C, D, MARCAS, assinatura, esc, espiral, foco, fundos, lista, logo, rico } from '../tdah-comum/identidade.mjs';

const kicker = (s, f) => s.kicker ? `<div style="font-weight:700;font-size:28px;letter-spacing:.14em;text-transform:uppercase;color:${f.kick}">${esc(s.kicker)}</div>` : '';
const titulo = (s, f, px) => `<div style="${D};font-size:${s.ts || px}px;line-height:1.04;color:${f.tit}">${rico(s.titulo, f)}</div>`;
const area = (html, extra = '') => `<div data-cabe style="position:absolute;left:96px;right:96px;top:230px;bottom:150px;display:flex;flex-direction:column;gap:38px;overflow:hidden;${extra}">${html}</div>`;
const topo = (m, f, i, n) => `<div style="position:absolute;left:96px;right:96px;top:90px;display:flex;justify-content:space-between;align-items:center">${assinatura(30, m, f)}<div style="font-family:'Red Hat Display';font-weight:700;font-size:26px;letter-spacing:.06em;color:${f.txt};opacity:.75">${String(i + 1).padStart(2, '0')}/${String(n).padStart(2, '0')}</div></div>`;
const p = (t, f, px) => `<p style="font-size:${px}px;font-weight:500;line-height:1.4;color:${f.txt}">${rico(t, f)}</p>`;

const TIPOS = {
  capa: (s, f) => `${espiral(760, f.agua, f.agua, 8, 'position:absolute;right:-150px;bottom:-170px')}${area(`${kicker(s, f)}${titulo(s, f, 116)}${s.texto ? p(s.texto, f, 42) : ''}`, 'justify-content:center')}
    <div style="position:absolute;left:96px;bottom:92px;font-weight:600;font-size:28px;color:${f.txt}">${esc(s.rodape || 'Arraste para o lado')} →</div>`,
  texto: (s, f) => area(`${kicker(s, f)}${titulo(s, f, 84)}${lista(s.texto).map(t => p(t, f, s.corpo || 42)).join('')}`, 'justify-content:center'),
  lista: (s, f) => area(`${kicker(s, f)}${titulo(s, f, 84)}<div style="display:flex;flex-direction:column;gap:26px;margin-top:6px">${lista(s.itens).map((t, i) => `<div style="display:flex;gap:28px;align-items:baseline;padding-bottom:24px;border-bottom:2px solid ${f.linha}"><span style="${D};font-size:40px;color:${f.num}">${String(i + 1).padStart(2, '0')}</span><span style="font-size:${s.corpo || 40}px;font-weight:500;line-height:1.32;color:${f.txt}">${rico(t, f)}</span></div>`).join('')}</div>`, 'justify-content:center'),
  foco: (s, f) => area(`${foco(150, f.tinta, f.bg === C.amarelo ? C.coral : C.amarelo)}${kicker(s, f)}${titulo(s, f, 108)}${s.texto ? p(s.texto, f, 42) : ''}`, 'justify-content:center'),
  cta: (s, f, m) => `${area(`${kicker(s, f)}${titulo(s, f, 100)}${s.texto ? p(s.texto, f, 42) : ''}${s.botao ? `<div><span style="display:inline-block;background:${f.dBg};color:${f.dFg};${D};letter-spacing:-.01em;font-size:38px;padding:24px 40px;border-radius:14px">${esc(s.botao)}</span></div>` : ''}`, 'justify-content:center;bottom:330px')}
    <div style="position:absolute;left:96px;bottom:96px">${logo(92, m, f)}</div>`,
};
const PADRAO = { libero: { capa: 'indigo', foco: 'cor', cta: 'indigo' }, oab: { capa: 'cor', foco: 'indigo', cta: 'indigo' }, estudos: { capa: 'cor', foco: 'indigo', cta: 'indigo' } };

export function slides(c) {
  const marca = MARCAS[c.marca] ? c.marca : 'libero', m = MARCAS[marca], F = fundos(m), ss = lista(c.slides);
  return { w: 1080, h: 1350, slides: ss.map((s, i) => {
    const f = F[s.fundo] || F[PADRAO[marca][s.tipo] || 'nevoa'];
    return `<div style="position:absolute;inset:0;background:${f.bg}"></div>${(TIPOS[s.tipo] || TIPOS.texto)(s, f, m)}${s.tipo === 'cta' ? '' : topo(m, f, i, ss.length)}`;
  }) };
}
