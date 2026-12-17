// Prancha com as 10 variações do símbolo na identidade nova (as 10 primeiras de src/simbolos.js), em 3 fundos. Saída: saida/simbolos.png
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node prancha-simbolos.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const req = createRequire(import.meta.url);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const { SIMBOLOS } = req('./src/simbolos.js');
const N = +(process.env.QUANTOS || 10); // as 10 da identidade nova ficam na frente da lista
const fundos = [['#FBF3EE', '#6B1236', '#FF8AC6'], ['#FF8AC6', '#6B1236', '#FFFFFF'], ['#6B1236', '#FFFFFF', '#FF8AC6']];
const grade = 'linear-gradient(rgba(107,18,54,.07) 1px,transparent 1px) 0 0/26px 26px,linear-gradient(90deg,rgba(107,18,54,.07) 1px,transparent 1px) 0 0/26px 26px';
const html = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800&family=Space+Mono:wght@700&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:2300px;background:${grade},#FBF3EE;font-family:'Inter Tight';color:#2B0D1A;padding:70px}
h1{font:800 64px 'Inter Tight';letter-spacing:-.05em;color:#6B1236}p.s{color:#6A4655;font-size:24px;margin:10px 0 50px}
.g{display:grid;grid-template-columns:repeat(5,1fr);gap:34px}.c{background:#fff;border:2px solid #6B1236;border-radius:22px;overflow:hidden;box-shadow:8px 8px 0 #6B1236}
.f{display:grid;grid-template-columns:1fr 1fr}.f div{display:grid;place-items:center;height:190px}.f div:first-child{grid-column:1/-1;height:250px}.f div:first-child svg{width:170px;height:170px}.f svg{width:100px;height:100px}
.l{padding:18px 22px;border-top:2px solid #6B1236}.l b{font:800 27px 'Inter Tight';letter-spacing:-.03em}.l b i{font:700 18px 'Space Mono';font-style:normal;color:#E9529A;margin-right:10px}.l span{display:block;color:#6A4655;font-size:17px;margin-top:4px;line-height:1.3}
.m{display:flex;align-items:center;gap:12px;padding:0 22px 22px}.m svg{width:46px;height:46px;flex:none}.m em{font:800 22px 'Inter Tight';letter-spacing:-.04em;font-style:normal;color:#2B0D1A}.m small{display:block;font:700 10px 'Space Mono';letter-spacing:.12em;text-transform:uppercase;color:#A3245C}</style>
<h1>Símbolo da Eduarda · 10 variações</h1><p class="s">Identidade nova (rosa chiclete, vinho-amora e creme). Cada uma em creme, rosa e vinho, e no uso real ao lado do nome.</p>
<div class="g">${SIMBOLOS.slice(0, N).map((s, i) => `<div class="c"><div class="f">${fundos.map(([bg, c, a]) => `<div style="background:${bg === '#FBF3EE' ? grade + ',' : ''}${bg}"><svg viewBox="0 0 64 64">${s.svg(c, a)}</svg></div>`).join('')}</div>
<div class="l"><b><i>${String(i + 1).padStart(2, '0')}</i>${s.nome}</b><span>${s.desc}</span></div><div class="m"><svg viewBox="0 0 64 64">${s.svg('#6B1236', '#FF8AC6')}</svg><div><em>Eduarda Caraciolo</em><small>Advogada · Civil e ECA</small></div></div></div>`).join('')}</div>`;
const launch = {}; if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const b = await chromium.launch(launch); const p = await (await b.newContext({ deviceScaleFactor: 1, viewport: { width: 2300, height: 1200 } })).newPage();
await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
fs.mkdirSync(path.join(root, 'saida'), { recursive: true });
await p.screenshot({ path: path.join(root, 'saida/simbolos.png'), fullPage: true }); await b.close(); console.log('✓ saida/simbolos.png');
