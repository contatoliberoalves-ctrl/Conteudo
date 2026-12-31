// PodConst · Desafio Reta Final OAB 48. Gera o PDF A4 e as páginas em PNG de cada material do dados.json.
// Uso: node render.mjs [id]  -> saida/<id>/<id>.pdf, saida/<id>/1.png … N.png (1080 px de largura) e painel.png.
// Nuvem: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { renderCarrossel, W, H } from './template.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const todos = JSON.parse(fs.readFileSync(path.join(root, 'dados.json'), 'utf8'))
  .map(d => ({ ...JSON.parse(fs.readFileSync(path.join(root, 'conteudo', `${d.conteudo || d.id}.json`), 'utf8')), ...d }));
const dados = todos.filter(c => !process.argv[2] || c.id === process.argv[2]);
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const escala = 1080 / W;
const ctx = {
  arq: f => { const p = path.join(root, f); if (!fs.existsSync(p)) { console.log('   (sem arquivo:', f, ')'); return ''; } return 'data:image/png;base64,' + fs.readFileSync(p).toString('base64'); },
};
for (const c of dados) {
  const { html } = renderCarrossel(c, ctx);
  const htmlPath = path.join(root, 'build', `${c.id}.html`);
  fs.writeFileSync(htmlPath, html);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: escala });
  await page.goto('file://' + htmlPath);
  await page.waitForFunction(() => window.__pronto === true, null, { timeout: 60000 });
  const avisos = await page.evaluate(() => window.__avisos || []);
  const outDir = path.join(root, 'saida', c.id);
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  const secoes = await page.$$('section.pagina');
  for (let i = 0; i < secoes.length; i++) await secoes[i].screenshot({ path: path.join(outDir, `${i + 1}.png`) });
  await page.emulateMedia({ media: 'print' });
  await page.addStyleTag({ content: 'body{background:none!important}' });
  await page.pdf({ path: path.join(outDir, `${c.arquivo || c.id}.pdf`), width: '210mm', height: '297mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await page.close();
  const n = Math.min(3, secoes.length), w = 1080, h = Math.round(H * escala);
  const painel = await browser.newPage({ viewport: { width: w * n, height: h } });
  const painelHtml = path.join(root, 'build', `${c.id}-painel.html`);
  fs.writeFileSync(painelHtml, `<body style="margin:0;display:flex">${Array.from({ length: n }, (_, i) => `<img src="file://${path.join(outDir, `${i + 1}.png`)}" style="width:${w}px">`).join('')}</body>`);
  await painel.goto('file://' + painelHtml);
  await painel.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
  await painel.screenshot({ path: path.join(outDir, 'painel.png') });
  await painel.close();
  console.log(avisos.length ? '!' : '✓', c.id, `(${secoes.length} páginas)`);
  avisos.forEach(a => console.log('   ', a));
  if (avisos.length) process.exitCode = 1;
}
await browser.close();
