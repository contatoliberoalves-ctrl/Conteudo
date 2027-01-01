// Stories 1080×1920 do @liberofilho. Uso: node render.mjs [id ...]
// Nuvem: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { slides, HEAD } from './template.mjs';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../treino-de-pecas/package.json'))('playwright');
const dados = JSON.parse(fs.readFileSync(path.join(root, 'dados.json'), 'utf8'));
const filtro = process.argv.slice(2);
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
for (const c of dados) {
  if (filtro.length && !filtro.includes(c.id)) continue;
  const ss = slides(c), w = 1080, h = 1920, n = ss.length;
  const html = `<!doctype html><html><head>${HEAD}</head><body><div style="display:flex;width:${w * n}px">${ss.map((s, i) => `<div id="s${i + 1}" style="position:relative;width:${w}px;height:${h}px;overflow:hidden;flex:none">${s}</div>`).join('')}</div></body></html>`;
  fs.mkdirSync(path.join(root, 'build'), { recursive: true });
  const arq = path.join(root, 'build', c.id + '.html'); fs.writeFileSync(arq, html);
  const page = await browser.newPage({ viewport: { width: w * n, height: h } });
  await page.goto('file://' + arq); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
  const avisos = await page.evaluate(() => [...document.querySelectorAll('[data-cabe]')].filter(e => e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 2).map(e => 'slide ' + e.closest('[id^=s]').id.slice(1) + ': texto passa da área'));
  const out = path.join(root, 'saida', c.id); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  for (let i = 0; i < n; i++) await page.screenshot({ path: path.join(out, `${i + 1}.png`), clip: { x: i * w, y: 0, width: w, height: h } });
  await page.screenshot({ path: path.join(out, 'painel.png'), clip: { x: 0, y: 0, width: w * n, height: h } });
  await page.close();
  console.log(avisos.length ? '!' : '✓', c.id, `(${n} stories)`); avisos.forEach(a => console.log('   ', a));
  if (avisos.length) process.exitCode = 1;
}
await browser.close();
