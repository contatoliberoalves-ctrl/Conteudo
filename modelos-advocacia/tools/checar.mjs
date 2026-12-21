// Abre um modelo no Chromium em desktop e celular: erros de console, rolagem horizontal e prints.
// Uso: node tools/checar.mjs modelos/01-x.html
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path';
const arq = path.resolve(process.argv[2]);
const nome = path.basename(arq, '.html');
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const b = await chromium.launch({ proxy: proxy ? { server: proxy } : undefined });
for (const [tag, w, h] of [['desk', 1440, 900], ['mob', 390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, ignoreHTTPSErrors: true });
  const p = await ctx.newPage();
  const erros = [];
  p.on('pageerror', e => erros.push('JS: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') erros.push('console: ' + m.text().slice(0, 200)); });
  p.on('requestfailed', r => erros.push('falhou: ' + r.url().slice(0, 120)));
  await p.goto('file://' + arq, { waitUntil: 'networkidle', timeout: 45000 }).catch(e => erros.push('goto: ' + e.message));
  // rola a página toda para disparar os reveals
  await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 500) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 90)); } scrollTo({ top: 0, behavior: 'instant' }); });
  await p.waitForTimeout(3000);
  const d = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight,
    quebradas: [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src')),
    fontes: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family).filter((v, i, a) => a.indexOf(v) === i) }));
  console.log(`[${tag} ${w}px] altura ${d.h}px` + (d.sw > d.cw + 1 ? `  !! ROLAGEM HORIZONTAL (${d.sw} > ${d.cw})` : '') + (d.quebradas.length ? '  !! IMAGENS QUEBRADAS: ' + d.quebradas.join(', ') : '') + `  fontes: ${d.fontes.join(', ') || 'NENHUMA carregada'}`);
  erros.forEach(e => console.log('   ' + e));
  await p.screenshot({ path: `prints/${nome}-${tag}.png`, fullPage: true });
  if (tag === 'desk') await p.screenshot({ path: `prints/${nome}-dobra.png` });
  await ctx.close();
}
await b.close();
