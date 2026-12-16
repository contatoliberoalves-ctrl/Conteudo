// Uso: node render.mjs [id ...] -> saida/<NN>/1.png (1754×1240 a 2×), saida/<NN>/<NN>.pdf (A4 deitada)
// e, quando gera todos, saida/mapas-etica.pdf com todos os mapas juntos.
// No ambiente em nuvem: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { renderMapa, W, H } from './template.mjs';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, 'package.json'))('playwright');

const nn = id => String(id).padStart(2, '0');
const todos = JSON.parse(fs.readFileSync(path.join(root, process.env.DADOS || 'dados.json'), 'utf8'));
const pedidos = process.argv.slice(2).map(nn);
const dados = pedidos.length ? todos.filter(m => pedidos.includes(nn(m.id))) : todos;
const SAIDA = path.join(root, 'saida');
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const imgPdf = async (pngs, destino) => {
  const p = await browser.newPage();
  await p.setContent(`<style>@page{size:297mm 210mm;margin:0}body{margin:0}img{display:block;width:297mm;height:210mm;break-after:page}img:last-child{break-after:auto}</style>${pngs.map(f => `<img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}">`).join('')}`);
  await p.pdf({ path: destino, width: '297mm', height: '210mm', printBackground: true });
  await p.close();
};
let erro = 0;
for (const m of dados) {
  const f = path.join(root, 'build', `${nn(m.id)}.html`);
  fs.writeFileSync(f, renderMapa(m, root));
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await page.goto('file://' + f);
  await page.waitForFunction(() => window.__pronto === true, null, { timeout: 30000 });
  await page.waitForTimeout(150);
  const avisos = await page.evaluate(() => window.__avisos || []);
  const out = path.join(SAIDA, nn(m.id));
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  await page.screenshot({ path: path.join(out, '1.png') });
  await page.screenshot({ path: path.join(out, 'pdf.jpg'), type: 'jpeg', quality: 86 });
  await page.close();
  await imgPdf([path.join(out, 'pdf.jpg')], path.join(out, `${nn(m.id)}.pdf`));
  console.log(avisos.length ? '!' : '✓', nn(m.id), m.tema, m.tema2 || '');
  avisos.forEach(a => console.log('   ', a));
  if (avisos.length) erro = 1;
}
if (!pedidos.length) {
  await imgPdf(todos.map(m => path.join(SAIDA, nn(m.id), 'pdf.jpg')), path.join(SAIDA, 'mapas-etica.pdf'));
  console.log('PDF com todos: saida/mapas-etica.pdf');
}
await browser.close();
process.exitCode = erro;
