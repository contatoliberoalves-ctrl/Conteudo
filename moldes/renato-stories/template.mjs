// Molde "Renato · Stories" (Interpretação Bíblica, identidade Brasa): stories 1080×1920.
// Tipos: logo (abertura com o logo e uma frase), versiculo, aviso (título grande + texto + botão), lista.
import { C, G, FUNDOS, T, agua, canto, esc, lista, logo, pill, botao, rico } from '../renato-comum/brasa.mjs';

const selo = f => pill('INTERPRETAÇÃO BÍBLICA · RENATO TORRES', 26, f === FUNDOS.degrade ? C.carvao : C.brasa, f === FUNDOS.degrade ? C.creme : '#fff');
const area = (html, extra = '') => `<div data-cabe style="position:absolute;left:110px;right:110px;top:200px;bottom:200px;display:flex;flex-direction:column;gap:50px;overflow:hidden;${extra}">${html}</div>`;
const TIPOS = {
  logo: (s, f) => area(`${logo(118, { cor: f.tit, pBg: f === FUNDOS.degrade ? C.carvao : C.brasa, pFg: f === FUNDOS.degrade ? C.creme : '#fff', semSimbolo: true })}
    <div style="margin-top:auto;font-family:'Bricolage Grotesque';font-weight:700;font-size:${s.ts || 72}px;line-height:1.15;color:${f.tit}">${rico(s.texto || '', f)}</div>${s.botao ? `<div>${botao(s.botao, 44, f === FUNDOS.degrade ? C.carvao : undefined, f === FUNDOS.degrade ? C.creme : undefined)}</div>` : ''}`),
  versiculo: (s, f) => area(`<div>${selo(f)}</div><div style="margin-top:auto;font-family:'Bricolage Grotesque';font-weight:700;font-size:${s.ts || 66}px;line-height:1.2;color:${f.tit}">“${rico(s.texto, f)}”</div>
    <div style="font-weight:700;font-size:32px;letter-spacing:.2em;text-transform:uppercase;color:${f.txt};opacity:.85;margin-bottom:auto">${esc(s.ref)}</div>${s.botao ? `<div>${botao(s.botao, 44, f === FUNDOS.degrade ? C.carvao : undefined, f === FUNDOS.degrade ? C.creme : undefined)}</div>` : ''}`),
  aviso: (s, f) => area(`<div>${selo(f)}</div><div style="${T};font-size:${s.ts || 140}px;line-height:1;color:${f.tit}">${rico(s.titulo, f)}</div>
    ${s.texto ? `<div style="font-size:50px;font-weight:500;line-height:1.35;color:${f.txt}">${rico(s.texto, f)}</div>` : ''}${s.botao ? `<div style="margin-top:20px">${botao(s.botao, 46, f === FUNDOS.degrade ? C.carvao : undefined, f === FUNDOS.degrade ? C.creme : undefined)}</div>` : ''}`, 'justify-content:center'),
  lista: (s, f) => area(`<div>${selo(f)}</div><div style="font-family:'Bricolage Grotesque';font-weight:800;font-size:${s.ts || 100}px;line-height:1.02;letter-spacing:-.035em;color:${f.tit}">${rico(s.titulo, f)}</div>
    <div style="display:flex;flex-direction:column;gap:30px">${lista(s.itens).map((t, i) => `<div style="display:flex;gap:28px;align-items:baseline;padding-bottom:26px;border-bottom:2px solid ${f.linha}"><span style="font-family:'Bricolage Grotesque';font-weight:800;font-size:46px;color:${f.num}">${String(i + 1).padStart(2, '0')}</span><span style="font-size:48px;font-weight:500;line-height:1.3;color:${f.txt}">${rico(t, f)}</span></div>`).join('')}</div>
    ${s.botao ? `<div style="margin-top:20px">${botao(s.botao, 46)}</div>` : ''}`, 'justify-content:center'),
};
// link: story com um espaço vazio para o adesivo de link do Instagram (fica entre 1180 e 1520 px de altura).
TIPOS.link = (s, f) => {
  const esc2 = f === FUNDOS.degrade;
  const stats = lista(s.stats).map(([n, l]) => `<div style="flex:1;text-align:center;padding:22px 0;border-radius:26px;background:${esc2 ? 'rgba(43,14,0,.16)' : f.linha}"><div style="font-family:'Bricolage Grotesque';font-weight:800;font-size:66px;line-height:1;color:${f.tit}">${esc(n)}</div><div style="font-size:24px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${f.txt};opacity:.85;margin-top:8px">${esc(l)}</div></div>`).join('');
  return `<div style="position:absolute;left:100px;right:100px;top:250px;display:flex;flex-direction:column;gap:34px">
    <div>${pill(esc(s.kicker || 'DESAFIO'), 28, esc2 ? C.carvao : C.brasa, esc2 ? C.creme : '#fff')}</div>
    <div style="${T};font-size:${s.ts || 128}px;line-height:.98;color:${f.tit}">${rico(s.titulo, f)}</div>
    ${s.texto ? `<div style="font-size:42px;font-weight:500;line-height:1.38;color:${f.txt}">${rico(s.texto, f)}</div>` : ''}
    ${stats ? `<div style="display:flex;gap:18px">${stats}</div>` : ''}
    ${s.meses ? `<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-top:6px">${['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'].map((m, i) => `<div style="text-align:center;padding:14px 0;border-radius:18px;font-size:26px;font-weight:700;letter-spacing:.08em;${i === 0 ? `background:${esc2 ? C.carvao : G};color:${esc2 ? C.creme : '#fff'}` : `border:3px solid ${esc2 ? 'rgba(255,255,255,.45)' : f.linha};color:${f.txt}`}">${m}</div>`).join('')}</div>` : ''}
  </div>
  <div style="position:absolute;left:100px;right:100px;top:1200px;text-align:center">
    <div style="font-size:40px;font-weight:700;color:${f.tit}">${esc(s.chamada || 'Toque no link para entrar')}</div>
    <svg width="60" height="60" viewBox="0 0 48 48" style="margin-top:14px"><path d="M24 8v30M12 27l12 12 12-12" fill="none" stroke="${f.tit}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div style="margin:18px auto 0;width:760px;height:190px;border-radius:40px;${s.guia === false ? '' : `border:4px dashed ${esc2 ? 'rgba(255,255,255,.55)' : f.linha}`}"></div>
  </div>
  ${s.rodape ? `<div style="position:absolute;left:100px;right:100px;bottom:200px;text-align:center;color:${f.txt}"><div style="font-family:'Bricolage Grotesque';font-weight:700;font-size:36px;line-height:1.3">“${rico(s.rodape, f)}”</div>${s.ref ? `<div style="font-size:24px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;opacity:.8;margin-top:10px">${esc(s.ref)}</div>` : ''}</div>` : ''}`;
};
export function slides(c) {
  return { w: 1080, h: 1920, slides: lista(c.slides).map(s => {
    const f = FUNDOS[s.fundo] || FUNDOS[{ aviso: 'carvao', lista: 'creme' }[s.tipo] || 'degrade'];
    const semMarca = s.tipo === 'link';
    return `<div style="position:absolute;inset:0;background:${f.bg}"></div>${semMarca ? '' : agua(1500, -500, -380, f.agua)}${(TIPOS[s.tipo] || TIPOS.aviso)(s, f)}${semMarca ? '' : canto(f.sim, 140, 100)}`;
  }) };
}
