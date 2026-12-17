// Prancha com as 7 variações do símbolo (src/simbolos.js), em 3 fundos. Saída: saida/simbolos.png
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node prancha-simbolos.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const req = createRequire(import.meta.url);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const { SIMBOLOS } = req('./src/simbolos.js');
const fundos = [['#FFFCFB', '#241B1D', '#C48A86'], ['#F7E9EA', '#6E2F3A', '#C48A86'], ['#241B1D', '#FFFFFF', '#E7A3AE']];
const html = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400&family=Gilda+Display&family=Sora:wght@600;700&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:2100px;background:#FBF6F5;font-family:Inter;color:#241B1D;padding:70px}
h1{font:600 44px Sora;letter-spacing:-.02em}p.s{color:#6E6164;font-size:22px;margin:10px 0 50px}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:34px}.c{background:#fff;border:1px solid #EEE2E2;border-radius:26px;overflow:hidden}
.f{display:grid;grid-template-columns:1.4fr 1fr 1fr}.f div{display:grid;place-items:center;height:250px}.f div:first-child svg{width:150px;height:150px}.f svg{width:92px;height:92px}
.l{padding:20px 24px;border-top:1px solid #EEE2E2}.l b{font:600 24px Sora}.l b i{font-style:normal;color:#C48A86;margin-right:10px}.l span{display:block;color:#6E6164;font-size:18px;margin-top:4px}
.m{display:flex;align-items:center;gap:14px;padding:0 24px 22px}.m svg{width:44px;height:44px}.m em{font:22px 'Gilda Display';font-style:normal}.m small{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#6E6164}</style>
<h1>Símbolo · 7 variações</h1><p class="s">Cada uma em fundo claro, rosé e escuro, e no uso real (com o nome ao lado).</p>
<div class="g">${SIMBOLOS.map((s, i) => `<div class="c"><div class="f">${fundos.map(([bg, c, a]) => `<div style="background:${bg}"><svg viewBox="0 0 64 64">${s.svg(c, a)}</svg></div>`).join('')}</div>
<div class="l"><b><i>${i + 1}</i>${s.nome}</b><span>${s.desc}</span></div><div class="m"><svg viewBox="0 0 64 64">${s.svg('#241B1D', '#C48A86')}</svg><div><em>Eduarda Caraciolo</em><small>Advogada · Civil e ECA</small></div></div></div>`).join('')}</div>`;
const launch = {}; if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const b = await chromium.launch(launch); const p = await (await b.newContext({ deviceScaleFactor: 1 })).newPage();
await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
fs.mkdirSync(path.join(root, 'saida'), { recursive: true });
await p.screenshot({ path: path.join(root, 'saida/simbolos.png'), fullPage: true }); await b.close(); console.log('✓ saida/simbolos.png');
