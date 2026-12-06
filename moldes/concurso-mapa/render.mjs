// Gera o mapa em painel único (3240×1350) e corta em 3 slides: saida/<id>/1.png, 2.png, 3.png e painel.png.
// Uso: node render.mjs [id]. Nuvem: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { renderMapa, W, H, N } from './template.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const dados = JSON.parse(fs.readFileSync(path.join(root, 'dados.json'), 'utf8')).filter(c => !process.argv[2] || c.id === process.argv[2]);
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
for (const c of dados) {
  const { html } = renderMapa(c);
  const f = path.join(root, 'build', `${c.id}.html`);
  fs.writeFileSync(f, html);
  const page = await browser.newPage({ viewport: { width: W * N, height: H } });
  await page.goto('file://' + f);
  await page.waitForFunction(() => window.__pronto === true, null, { timeout: 30000 });
  await page.waitForTimeout(300);
  const avisos = await page.evaluate(() => window.__avisos || []);
  const out = path.join(root, 'saida', c.id);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  for (let i = 0; i < N; i++) await page.screenshot({ path: path.join(out, `${i + 1}.png`), clip: { x: i * W, y: 0, width: W, height: H } });
  await page.screenshot({ path: path.join(out, 'painel.png'), clip: { x: 0, y: 0, width: W * N, height: H } });
  await page.close();
  console.log(avisos.length ? '!' : '✓', c.id, `(${N} slides)`);
  avisos.forEach(a => console.log('   ', a));
  if (avisos.length) process.exitCode = 1;
}
await browser.close();
