// Fotos de perfil (1080×1080) da Gran Dooces na versão de Natal, pensadas para o recorte redondo do Instagram:
// todo o texto fica no miolo (círculo de ~800 px). Cores e letras da linha de Natal (natal-pecas.mjs).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-perfil.mjs → saida/perfil-natal/*.png
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'perfil-natal'); fs.mkdirSync(OUT, { recursive: true });

const C = { vermelho: '#A8142A', vinho: '#6D0F1E', verde: '#1E4A3A', verdeEsc: '#16352B', creme: '#FCEEDF', ouro: '#D9B66E', bordo: '#5A1022', bordoEsc: '#3E0A17' };
const OUROG = 'linear-gradient(120deg,#a8813d 0%,#e9cf8e 35%,#fff0c8 48%,#c9a35b 62%,#9c7533 100%)';
const ouroTxt = `background:${OUROG};-webkit-background-clip:text;background-clip:text;color:transparent`;
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,500..900,100;1,9..144,500..900,100&family=DM+Sans:wght@500;700&family=Pinyon+Script&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.s{font-family:'Pinyon Script',cursive}
.p{position:relative;width:1080px;height:1080px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center}</style>`;
const estrela = (px, cor) => `<svg viewBox="0 0 24 24" width="${px}" height="${px}" style="display:block"><path d="M12 1.5l2.6 7.2 7.6.3-6 4.7 2.1 7.4L12 16.8 5.7 21.1l2.1-7.4-6-4.7 7.6-.3z" fill="${cor}"/></svg>`;
let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
const ceu = (n, cor, op = 1) => Array.from({ length: n }, () => { const t = 10 + rnd() * 22; return `<div style="position:absolute;left:${rnd() * 1060}px;top:${rnd() * 1060}px;opacity:${(.35 + rnd() * .65) * op}">${estrela(t, cor)}</div>`; }).join('');
const aro = (inset, cor, w = 6, op = 1) => `<div style="position:absolute;inset:${inset}px;border-radius:50%;border:${w}px solid ${cor};opacity:${op}"></div>`;
const marca = (px, estilo) => `<div class="f" style="font-weight:900;font-size:${px}px;letter-spacing:-.035em;line-height:.9;white-space:nowrap;${estilo}">Gran Dooces</div>`;
const sub = (txt, cor, px = 30) => `<div style="font-weight:700;font-size:${px}px;letter-spacing:.42em;margin-right:-.42em;color:${cor}">${txt}</div>`;

const P = {
  'bordo-dourado': `<div class="p" style="background:radial-gradient(70% 70% at 50% 45%,${C.bordo} 0%,${C.bordoEsc} 100%)">
    ${ceu(26, '#E9CF8E', .55)}${aro(150, C.ouro, 4, .8)}${aro(168, C.ouro, 1.5, .5)}
    ${estrela(56, '#E9CF8E')}<div style="height:30px"></div>${marca(146, ouroTxt)}
    <div class="s" style="font-size:112px;line-height:1.3;color:#FFF8EF;margin-top:22px">Feliz Natal</div></div>`,
  'vermelho-creme': `<div class="p" style="background:radial-gradient(75% 75% at 50% 40%,#C21B33 0%,${C.vermelho} 55%,${C.vinho} 100%)">
    ${ceu(18, C.creme, .35)}
    <div class="s" style="font-size:120px;line-height:1.3;padding:0 20px;color:${C.ouro}">Natal</div>
    <div style="height:14px"></div>${marca(150, `color:${C.creme}`)}<div style="height:30px"></div>${sub('CONFEITARIA', C.creme)}</div>`,
  'verde-estrelado': `<div class="p" style="background:radial-gradient(75% 75% at 50% 40%,${C.verde} 0%,${C.verdeEsc} 100%)">
    ${ceu(60, C.ouro)}
    <div style="position:relative;z-index:2;width:780px;height:780px;border-radius:50%;background:${C.verdeEsc};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 6px ${C.ouro} inset,0 0 80px rgba(0,0,0,.35)">
      <div class="s" style="font-size:108px;line-height:1.3;padding:0 20px;${ouroTxt}">Feliz Natal</div>
      <div style="height:18px"></div>${marca(126, `color:${C.creme}`)}<div style="height:26px"></div>${sub('CONFEITARIA', C.ouro, 26)}</div></div>`,
  'bengala-creme': `<div class="p" style="background:repeating-linear-gradient(45deg,${C.vermelho} 0 46px,${C.creme} 46px 92px)">
    <div style="width:840px;height:840px;border-radius:50%;background:${C.creme};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 14px ${C.verde},0 20px 60px rgba(0,0,0,.25)">
      ${estrela(54, C.ouro)}<div style="height:20px"></div>
      ${marca(142, `color:${C.vermelho}`)}<div style="height:28px"></div>${sub('NATAL 2026', C.verde, 28)}</div></div>`,
  'monograma-bordo': `<div class="p" style="background:radial-gradient(70% 70% at 50% 45%,${C.bordo} 0%,${C.bordoEsc} 100%)">
    ${aro(120, C.ouro, 8)}${aro(150, C.ouro, 2, .7)}
    <div class="f" style="font-weight:800;font-size:330px;line-height:1;letter-spacing:-.05em;${ouroTxt}">G<i style="font-weight:600">D</i></div>
    <div class="s" style="font-size:100px;line-height:1.3;color:#FFF8EF;margin-top:20px">Feliz Natal</div></div>`,
  'creme-minimal': `<div class="p" style="background:${C.creme}">
    ${ceu(22, C.ouro, .6)}
    <div class="f" style="font-style:italic;font-weight:600;font-size:165px;letter-spacing:-.03em;line-height:1;color:${C.vermelho}">Gran Dooces</div>
    <div style="display:flex;align-items:center;gap:22px;margin-top:34px">${estrela(34, C.ouro)}${sub('NATAL', C.verde, 32)}${estrela(34, C.ouro)}</div></div>`,
};

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
for (const [id, html] of Object.entries(P)) {
  await page.setContent(`<!doctype html><html><head>${HEAD}</head><body>${html}</body></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(OUT, id + '.png') });
  console.log('✓', id);
}
await browser.close();
