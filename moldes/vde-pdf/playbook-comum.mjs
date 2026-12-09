// Peças comuns dos playbooks internos do time (recursos e simulados) em PDF A4 na identidade do Método VDE:
// abertura de parte, seções numeradas, caixas, cards, linha do tempo, se → então, checklist e o render
// (cada página cresce até preencher o espaço, no máximo 42% maior). Usado por playbook.mjs e playbook-simulados.mjs.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { W, H, M, COR, DEGRADE, DEG_H, FONTES, F, TIT, PERFIS, esc, lista, dois, rico, arcos, kick, quadro, chip } from './template.mjs';
export { W, H, M, COR, DEGRADE, DEG_H, FONTES, F, TIT, PERFIS, esc, lista, dois, rico, arcos, kick, quadro, chip };

const root = path.dirname(new URL(import.meta.url).pathname);
export const grad = t => `<span style="background:${DEG_H};-webkit-background-clip:text;background-clip:text;color:transparent">${t}</span>`;
export const VERDE = '#1C9B6C';
let num = 0, CAB = '', RODAPE = '';
export const config = (cab, rodape = 'Método VDE · uso interno do time de recursos') => { CAB = cab; RODAPE = rodape; num = 0; };

// ---------- peças ----------
export function pg(corpo, cab, bg = '#fff') {
  const n = ++num;
  return `<section class="pagina" style="background:${bg}">
    <div style="position:absolute;left:0;right:0;top:0;height:7px;background:${DEG_H}"></div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:30px;display:flex;justify-content:space-between;${F};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.indigo}"><span>${CAB}</span><span style="color:${COR.cinza}">${esc(cab)}</span></div>
    <div class="cabe" style="position:absolute;left:${M}px;right:${M}px;top:68px;bottom:70px;overflow:hidden"><div class="fit" style="display:flex;flex-direction:column">${corpo}</div></div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:28px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid ${COR.borda};padding-top:10px;${F};font-size:10px;font-weight:500;color:${COR.cinza}"><span>${RODAPE}</span><span style="font-weight:700;color:${COR.roxo}">${dois(n)}</span></div>
  </section>`;
}
// Abertura de parte: faixa em degradê com o número gigante.
export const parte = (n, nome, sub) => `<div style="background:${DEGRADE};border-radius:18px;padding:18px 24px;color:#fff;display:flex;align-items:center;gap:20px;position:relative;overflow:hidden;flex:none">
  <svg width="260" height="160" style="position:absolute;right:-60px;top:-40px">${[0, 1, 2, 3, 4].map(k => `<circle cx="160" cy="80" r="${30 + k * 20}" fill="none" stroke="rgba(201,184,255,.28)" stroke-width="1.2"/>`).join('')}</svg>
  <div style="${TIT};font-size:58px;line-height:1;color:${COR.lavanda}">${dois(n)}</div>
  <div style="position:relative"><div style="${F};font-size:10px;font-weight:700;letter-spacing:.18em;color:${COR.lavanda}">PARTE ${n}</div>
  <div style="${TIT};font-size:27px;line-height:1.08">${nome}</div>${sub ? `<div style="${F};font-size:11.5px;color:#ECE8FF;margin-top:3px">${rico(sub, true)}</div>` : ''}</div></div>`;
// Subseção numerada (2.1, 2.2…).
export const sec = (n, t, mt = 20) => `<div style="display:flex;align-items:center;gap:10px;margin-top:${mt}px;flex:none"><span style="flex:none;background:${COR.lavandaClara};color:${COR.roxo};border:1px solid ${COR.borda};${F};font-weight:800;font-size:11px;padding:3px 9px;border-radius:8px">${n}</span><span style="${TIT};font-size:19px;color:${COR.tinta}">${t}</span><span style="flex:1;height:1px;background:${COR.borda}"></span></div>`;
export const txt = (s, tam = 12) => `<p style="${F};font-size:${tam}px;line-height:1.55;color:${COR.tinta};margin-top:8px">${rico(s)}</p>`;
// Caixas didáticas.
const CAIXAS = {
  ouro: [DEGRADE, '#fff', COR.lavanda, 'none'],
  atencao: ['#FFF1F4', COR.tinta, COR.vermelho, '1px solid #F8C9D4'],
  dica: [COR.lavandaClara, COR.tinta, COR.roxo, `1px solid ${COR.borda}`],
  ok: ['#EAF7F1', COR.tinta, VERDE, '1px solid #BFE6D4'],
};
export const caixa = (tipo, rot, corpo, mt = 14) => {
  const [bg, cor, rc, borda] = CAIXAS[tipo];
  return `<div style="margin-top:${mt}px;background:${bg};border:${borda};border-left:${tipo === 'ouro' ? 'none' : `4px solid ${rc}`};border-radius:12px;padding:12px 16px;color:${cor};flex:none">
    <div style="${F};font-size:9.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${rc}">${esc(rot)}</div>
    <div style="${F};font-size:11.8px;line-height:1.5;margin-top:4px">${corpo}</div></div>`;
};
export const bullets = (itens, tam = 11.8, gap = 6) => `<div style="display:flex;flex-direction:column;gap:${gap}px;margin-top:8px">${lista(itens).map(t => `<div style="display:flex;gap:9px;${F};font-size:${tam}px;line-height:1.5;color:${COR.tinta}"><span style="flex:none;width:6px;height:6px;border-radius:2px;background:${DEG_H};margin-top:${tam * .55}px"></span><span>${rico(t)}</span></div>`).join('')}</div>`;
export const numerados = (itens, tam = 11.8) => `<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">${lista(itens).map((t, i) => `<div style="display:flex;gap:11px;align-items:flex-start">${quadro(i + 1, 24)}<span style="${F};font-size:${tam}px;line-height:1.5;color:${COR.tinta};padding-top:2px">${rico(t)}</span></div>`).join('')}</div>`;
// Cards com título + texto, em grade.
export const cards = (itens, cols = 2, tam = 11) => `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:10px;margin-top:10px">${itens.map(([t, d], i) => `<div style="background:#fff;border:1px solid ${COR.borda};border-radius:12px;padding:11px 13px">
  <div style="display:flex;gap:9px;align-items:center">${quadro(i + 1, 22)}<span style="${F};font-size:12px;font-weight:700;line-height:1.25;color:${COR.tinta}">${rico(t)}</span></div>
  <div style="${F};font-size:${tam}px;line-height:1.48;color:${COR.cinza};margin-top:6px">${rico(d)}</div></div>`).join('')}</div>`;
// Linha do tempo vertical.
export const linhaTempo = (itens, tam = 11.3) => `<div style="position:relative;margin-top:12px;padding-left:4px">${itens.map(([t, d], i) => `<div style="display:grid;grid-template-columns:34px 1fr;gap:12px;position:relative;padding-bottom:${i < itens.length - 1 ? 11 : 0}px">
  ${i < itens.length - 1 ? `<span style="position:absolute;left:16px;top:30px;bottom:0;width:2px;background:${COR.borda}"></span>` : ''}
  ${quadro(i + 1, 32)}
  <div style="padding-top:2px"><div style="${F};font-size:12.5px;font-weight:700;color:${COR.tinta}">${rico(t)}</div><div style="${F};font-size:${tam}px;line-height:1.45;color:${COR.cinza};margin-top:2px">${rico(d)}</div></div></div>`).join('')}</div>`;
// Quadro "se → então".
export const seEntao = (linhas, tam = 11) => `<div style="border:1px solid ${COR.borda};border-radius:12px;overflow:hidden;margin-top:10px">${linhas.map(([se, entao], i) => `<div style="display:grid;grid-template-columns:1fr 24px 1.15fr;align-items:center;gap:8px;padding:8px 13px;background:${i % 2 ? '#FBFAFF' : '#fff'};${i ? `border-top:1px solid ${COR.borda}` : ''}">
  <span style="${F};font-size:${tam}px;line-height:1.42;color:${COR.tinta};font-weight:600">${rico(se)}</span><span style="${F};color:${COR.indigo};font-weight:800;text-align:center">→</span><span style="${F};font-size:${tam}px;line-height:1.42;color:${COR.cinza}">${rico(entao)}</span></div>`).join('')}</div>`;
export const cabSeEntao = (a, b) => `<div style="display:grid;grid-template-columns:1fr 24px 1.15fr;gap:8px;padding:0 13px;margin-top:10px;${F};font-size:9.5px;font-weight:800;letter-spacing:.14em;color:${COR.indigo}"><span>${a}</span><span></span><span>${b}</span></div>`;
export const caixinha = () => `<span style="flex:none;width:13px;height:13px;border:1.7px solid ${COR.roxo};border-radius:3px;display:inline-block;margin-top:2px"></span>`;

export async function gerarPdf(pags, id, arquivo) {
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet">
<style>@page{size:210mm 297mm;margin:0}*{box-sizing:border-box}body{margin:0;${F};-webkit-font-smoothing:antialiased;-webkit-print-color-adjust:exact;print-color-adjust:exact}
p{margin:0}.pagina{position:relative;width:${W}px;height:${H}px;overflow:hidden;break-after:page}.pagina:last-child{break-after:auto}</style></head><body>
${pags.join('\n')}
<script>document.fonts.ready.then(() => {
  // Cada página cresce até preencher o espaço (no máximo 32% maior; encolhe até 10% se passar).
  window.__avisos = [...document.querySelectorAll('.pagina')].flatMap((s, i) => {
    const c = s.querySelector('.cabe'); if (!c) return [];
    const f = c.firstElementChild, w = c.clientWidth, h = c.clientHeight;
    let z = Math.max(.9, Math.min(1.42, h / f.scrollHeight * .985));
    f.style.zoom = z; f.style.width = (w / z) + 'px';
    for (let k = 0; k < 20 && c.scrollHeight > h + 1 && z > .9; k++) { z -= .01; f.style.zoom = z; f.style.width = (w / z) + 'px'; }
    return ['página ' + (i + 1) + (c.scrollHeight > h + 1 ? ': passa ' + (c.scrollHeight - h) + ' px' : ': zoom ' + z.toFixed(2))];
  });
  window.__pronto = true; });</script></body></html>`;

fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const htmlPath = path.join(root, 'build', `${id}.html`);
fs.writeFileSync(htmlPath, html);
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1080 / W });
await page.goto('file://' + htmlPath);
await page.waitForFunction(() => window.__pronto === true, null, { timeout: 30000 });
const avisos = await page.evaluate(() => window.__avisos);
const out = path.join(root, 'saida', id);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const secoes = await page.$$('section.pagina');
for (let i = 0; i < secoes.length; i++) await secoes[i].screenshot({ path: path.join(out, `${i + 1}.png`) });
await page.pdf({ path: path.join(out, arquivo), width: '210mm', height: '297mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
await browser.close();
const ruim = avisos.filter(a => a.includes('passa'));
console.log(ruim.length ? '!' : '✓', `${secoes.length} páginas`);
avisos.forEach(a => console.log('   ', a));
if (ruim.length) process.exitCode = 1;
}
