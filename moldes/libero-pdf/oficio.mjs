// Ofícios em A4 (210×297 mm) na identidade do @liberofilho (azul, off-white, navy, anel vermelho,
// Big Shoulders Display + Schibsted Grotesk). Texto em oficios.json (o do usuário, como veio).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node oficio.mjs [id]
// Saída: saida/oficios/<id>.pdf e <id>.png
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { COR, FONTES, TITULO, TEXTO, esc } from '../libero-comum/identidade.mjs';

const R = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(R, '../treino-de-pecas/package.json'))('playwright');
const W = 794, H = 1123, M = 72;
const negrito = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:700;color:' + COR.navy + '">$1</b>');

function oficio(o) {
  return `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${COR.papel}">
  <div style="position:absolute;left:0;right:0;top:0;height:168px;background:linear-gradient(170deg,${COR.azul} 0%,${COR.azulFundo} 100%)"></div>
  <div style="position:absolute;right:-70px;top:-90px;width:250px;height:250px;border:38px solid ${COR.vermelho};border-radius:50%"></div>
  <div style="position:absolute;left:${M}px;top:46px;color:#fff">
    <div style="${TEXTO};font-size:11px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;opacity:.8">${esc(o.remetente)}</div>
    <div style="${TITULO};font-size:78px;line-height:.9;margin-top:8px">${esc(o.tipo || 'Ofício')}</div>
  </div>
  <div style="position:absolute;left:${M}px;right:${M}px;top:206px;${TEXTO};color:${COR.navy}">
    <div style="text-align:right;font-size:13.5px;font-weight:600;color:#5B6478">${esc(o.local)}</div>
    <div style="display:flex;gap:16px;margin-top:26px;align-items:stretch">
      <div style="width:4px;border-radius:2px;background:${COR.azul}"></div>
      <div style="font-size:14px;line-height:1.55">${o.destinatario.map((l, i) => i === 0 ? `<b style="font-weight:800">${esc(l)}</b>` : /@/.test(l) ? `<span style="color:${COR.azul};font-weight:600">${esc(l)}</span>` : esc(l)).join('<br>')}</div>
    </div>
    <div style="margin-top:28px;background:#fff;border:1px solid #DCE1EA;border-radius:14px;padding:14px 18px;display:flex;gap:14px;align-items:baseline">
      <span style="${TEXTO};font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${COR.vermelho};flex:none">Assunto</span>
      <span style="font-size:15px;font-weight:700;line-height:1.35">${esc(o.assunto)}</span></div>
    <div style="margin-top:26px;font-size:14px;line-height:1.7;color:#2A3348">
      <p style="margin:0 0 12px">${esc(o.saudacao)}</p>
      ${o.paragrafos.map(p => `<p style="margin:0 0 12px;text-align:justify;hyphens:auto">${negrito(p)}</p>`).join('')}
    </div>
    <div style="display:grid;grid-template-columns:repeat(${o.datas.length},1fr);gap:12px;margin:8px 0 20px">${o.datas.map(d => `
      <div style="border-radius:14px;background:${COR.navy};color:#fff;padding:14px 16px">
        <div style="${TITULO};font-size:34px;line-height:1">${esc(d.dia)}</div>
        <div style="font-size:11.5px;font-weight:600;letter-spacing:.06em;opacity:.8;margin-top:2px">${esc(d.mes)}</div>
        <div style="display:inline-block;margin-top:10px;background:${COR.azul};border-radius:999px;padding:4px 10px;font-size:12px;font-weight:700">às ${esc(d.hora)}</div></div>`).join('')}</div>
    <div style="font-size:14px;line-height:1.7;color:#2A3348">${o.fecho.map(p => `<p style="margin:0 0 12px;text-align:justify">${negrito(p)}</p>`).join('')}</div>
    <div style="margin-top:22px;font-size:14px;color:#2A3348">${esc(o.despedida)}</div>
    <div style="margin-top:46px;width:290px;border-top:1.5px solid ${COR.navy};padding-top:10px">
      <div style="${TITULO};font-size:26px;color:${COR.azul};line-height:1">${esc(o.assinatura)}</div>
      <div style="font-size:12px;font-weight:600;color:#5B6478;margin-top:5px;line-height:1.4">${esc(o.cargo)}</div></div>
  </div>
  <div style="position:absolute;left:${M}px;right:${M}px;bottom:30px;display:flex;justify-content:space-between;${TEXTO};font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#8A93A6">
    <span>${esc(o.rodape || '')}</span><span style="color:${COR.azul}">@liberofilho</span></div>
</section>`;
}

const dados = JSON.parse(fs.readFileSync(path.join(R, 'oficios.json'), 'utf8'));
const pedidos = process.argv.slice(2);
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const out = path.join(R, 'saida', 'oficios'); fs.mkdirSync(out, { recursive: true });
for (const o of dados) {
  if (pedidos.length && !pedidos.includes(o.id)) continue;
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box}@page{size:210mm 297mm;margin:0}body{margin:0;-webkit-font-smoothing:antialiased}</style></head><body>${oficio(o)}</body></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const passa = await page.evaluate(() => { const s = document.querySelector('section > div:nth-of-type(4)'); return s.getBoundingClientRect().bottom > 1123 - 60; });
  await page.pdf({ path: path.join(out, o.id + '.pdf'), width: '210mm', height: '297mm', printBackground: true });
  await page.screenshot({ path: path.join(out, o.id + '.png') });
  await page.close();
  console.log(passa ? '!' : '✓', o.id, passa ? '(o texto encosta no rodapé)' : '');
}
await browser.close();
