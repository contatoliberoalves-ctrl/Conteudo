// @liberofilho · post de tela única (1080×1350), fundo branco, na identidade do Carrossel Libero
// (azul/navy/vermelho, Big Shoulders), com um boneco do Líbero e uma carteirinha da OAB desenhada (estilizada, de brincadeira).
// Boneco: bonecos/PNG/08_duvida.png (fora do git; veja bonecos/README.md).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node post-endoidar.mjs → saida/endoidar.png
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida'); fs.mkdirSync(OUT, { recursive: true });
const B = n => 'file://' + path.join(root, 'bonecos', 'PNG', n + '.png');

const C = { azul: '#0B4FD8', navy: '#14213A', vermelho: '#FF2D55', azulClaro: '#8FB0FF', off: '#EFF0F2', oab: '#B0161F', oab2: '#7E0E15' };
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase";
const BONECO = process.env.BONECO || '08_duvida';

const cartao = `<div style="position:absolute;right:70px;top:860px;width:500px;height:318px;transform:rotate(6deg);border-radius:26px;background:linear-gradient(150deg,${C.oab} 0%,${C.oab2} 100%);box-shadow:0 26px 0 -6px rgba(20,33,58,.10),0 6px 0 rgba(20,33,58,.10);overflow:hidden;color:#fff">
  <div style="position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 2px,transparent 2px 14px)"></div>
  <div style="position:absolute;left:34px;top:26px;right:34px;display:flex;justify-content:space-between;align-items:flex-start">
    <div><div style="${BS};font-size:96px;line-height:.82;letter-spacing:.02em">OAB</div>
      <div style="font-size:15px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;margin-top:10px;opacity:.9">Carteira de advogado</div></div>
    <div style="width:118px;height:140px;border-radius:14px;background:#F4E9DD;overflow:hidden;border:4px solid #fff;flex:none"><img src="${B(BONECO)}" style="width:250px;margin:-6px 0 0 -66px;display:block"></div></div>
  <div style="position:absolute;left:34px;bottom:28px;font-size:14px;letter-spacing:.14em;text-transform:uppercase"><div style="opacity:.7;font-weight:700">Nome</div><div style="font-size:26px;letter-spacing:.02em;font-weight:800;text-transform:none;margin-top:2px">Líbero Filho</div></div>
</div>
<div style="position:absolute;right:96px;top:1132px;transform:rotate(-8deg);border:6px solid ${C.azul};outline:2px solid ${C.azul};outline-offset:5px;color:${C.azul};background:#fff;padding:8px 22px 4px;text-align:center">
  <div style="font-size:15px;font-weight:800;letter-spacing:.24em">SANIDADE</div><div style="${BS};font-size:52px;line-height:.9">Dispensada</div></div>`;

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Schibsted+Grotesk:wght@500;600;700;800&family=Caveat:wght@700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{font-family:'Schibsted Grotesk',sans-serif;-webkit-font-smoothing:antialiased}</style></head><body>
<div id="post" style="position:relative;width:1080px;height:1350px;overflow:hidden;background:#fff;color:${C.navy}">
  <div style="position:absolute;right:-210px;top:-210px;width:440px;height:440px;border:70px solid ${C.vermelho};border-radius:50%"></div>
  <div style="position:absolute;right:-130px;bottom:-140px;width:300px;height:300px;border:46px solid ${C.azulClaro};border-radius:50%;opacity:.55"></div>
  <div style="position:absolute;left:84px;top:84px;display:flex;align-items:center;gap:16px">
    <span style="background:${C.azul};color:#fff;font-size:26px;font-weight:700;padding:7px 16px">@liberofilho</span>
    <span style="font-size:22px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${C.azul}">Nota mental</span></div>
  <h1 style="position:absolute;left:84px;top:170px;${BS};font-size:128px;line-height:1;letter-spacing:.005em;color:${C.navy}">
    Se o medo<br>era <span style="background:${C.vermelho};color:#fff;padding:0 16px;display:inline-block;transform:rotate(-2deg);line-height:.92">endoidar,</span><br>
    <span style="color:${C.azul}">não há mais</span><br><span style="color:${C.azul}">o que temer.</span></h1>
  <div style="position:absolute;right:96px;top:760px;font-family:Caveat;font-size:50px;color:${C.navy};transform:rotate(-3deg)">— Líbero</div>
  <img src="${B(BONECO)}" style="position:absolute;left:50px;bottom:-30px;height:640px;z-index:2">
  ${cartao}
</div></body></html>`;

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const arq = path.join(root, 'build', 'post-endoidar.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
fs.writeFileSync(arq, html);
await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
await (await page.$('#post')).screenshot({ path: path.join(OUT, `endoidar-${BONECO}.png`) });
console.log('✓', `saida/endoidar-${BONECO}.png`);
await browser.close();
