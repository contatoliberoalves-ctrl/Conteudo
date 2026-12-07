// Gran Dooces · foto de perfil de Natal (1080×1080, tudo dentro do círculo do Instagram).
// Monograma GD (G cacau, D dourado em itálico, como nos posts da marca) com gorro de Papai Noel,
// guirlanda ou azevinho. Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-perfil2.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'natal-perfil2'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

const C = { bordo: '#6D0F1E', vinho: '#4A0A14', creme: '#FCEEDF', cacau: '#3B2418', ouro: '#D9A441', verde: '#1E5A3C', verdeC: '#2F7A50', vermelho: '#C21B2F', branco: '#FFFFFF' };
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,800;1,700&family=DM+Sans:wght@700&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1080px;overflow:hidden}</style>`;

// GD como nos stories da marca: G reto e pesado, D itálico dourado.
const gd = (px, g, d) => `<div style="font-family:'Playfair Display';line-height:1;font-size:${px}px;letter-spacing:-.06em;white-space:nowrap">
  <span style="font-weight:800;color:${g}">G</span><span style="font-style:italic;font-weight:700;color:${d};margin-left:-.02em">D</span></div>`;
const legenda = (cor, txt = 'GRAN DOOCES', px = 46) => `<div style="font-family:'DM Sans';font-weight:700;font-size:${px}px;letter-spacing:.42em;margin-right:-.42em;color:${cor}">${txt}</div>`;

// Gorro de Papai Noel (SVG), para pôr inclinado sobre o G.
const gorro = (w, rot) => `<svg viewBox="0 0 200 170" style="width:${w}px;transform:rotate(${rot}deg)">
  <path d="M22 118 C40 60 80 20 128 18 C150 17 168 30 176 52 C160 44 148 48 146 70 L150 118 Z" fill="${C.vermelho}"/>
  <path d="M60 60 C80 40 110 30 130 32" stroke="rgba(255,255,255,.18)" stroke-width="10" fill="none" stroke-linecap="round"/>
  <rect x="10" y="108" width="152" height="40" rx="20" fill="${C.branco}"/>
  <circle cx="176" cy="60" r="20" fill="${C.branco}"/></svg>`;

// Guirlanda: folhas em volta de um círculo + frutinhas vermelhas.
const guirlanda = (r, cx = 540, cy = 540) => {
  let o = ''; const n = 84;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, rr = r + (i % 3 === 0 ? 0 : i % 3 === 1 ? 22 : -22);
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr, deg = a * 180 / Math.PI + (i % 2 ? 50 : -40);
    o += `<ellipse cx="${x}" cy="${y}" rx="50" ry="20" fill="${i % 3 ? C.verde : C.verdeC}" transform="rotate(${deg} ${x} ${y})"/>`;
  }
  for (let i = 0; i < 18; i++) {
    const a = (i / 18 + .02) * Math.PI * 2, x = cx + Math.cos(a) * (r + 4), y = cy + Math.sin(a) * (r + 4);
    o += `<circle cx="${x}" cy="${y}" r="13" fill="${C.vermelho}"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="rgba(255,255,255,.5)"/>`;
  }
  return `<svg viewBox="0 0 1080 1080" style="position:absolute;inset:0">${o}</svg>`;
};
// Ramo de azevinho (3 folhas + 3 frutinhas).
const azevinho = (w, rot) => `<svg viewBox="0 0 220 140" style="width:${w}px;transform:rotate(${rot}deg)">
  <path d="M110 70 C80 30 40 30 8 52 C30 56 34 74 26 88 C52 80 70 92 74 110 C88 92 104 84 110 70Z" fill="${C.verdeC}"/>
  <path d="M110 70 C140 30 180 30 212 52 C190 56 186 74 194 88 C168 80 150 92 146 110 C132 92 116 84 110 70Z" fill="${C.verde}"/>
  <circle cx="98" cy="74" r="16" fill="${C.vermelho}"/><circle cx="124" cy="78" r="16" fill="${C.vermelho}"/><circle cx="111" cy="56" r="16" fill="${C.vermelho}"/>
  <circle cx="94" cy="69" r="5" fill="rgba(255,255,255,.5)"/><circle cx="120" cy="73" r="5" fill="rgba(255,255,255,.5)"/><circle cx="107" cy="51" r="5" fill="rgba(255,255,255,.5)"/></svg>`;
const estrelas = (cor, n, seed) => { let r = seed, o = ''; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) { const a = rnd() * 6.283, d = 300 + rnd() * 200, x = 540 + Math.cos(a) * d, y = 540 + Math.sin(a) * d, s = 8 + rnd() * 14;
    o += `<circle cx="${x}" cy="${y}" r="${s / 3}" fill="${cor}" opacity="${.3 + rnd() * .5}"/>`; }
  return `<svg viewBox="0 0 1080 1080" style="position:absolute;inset:0">${o}</svg>`; };
const centro = html => `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">${html}</div>`;

const P = {
  // 1 · bordô com gorro no G
  '1-gorro-bordo': `<div style="position:relative;width:1080px;height:1080px;background:radial-gradient(circle at 50% 45%,${C.bordo},${C.vinho})">
    ${estrelas(C.ouro, 40, 3)}
    ${centro(`<div style="position:relative">${gd(400, C.creme, C.ouro)}
      <div style="position:absolute;left:-40px;top:-120px">${gorro(300, -14)}</div></div>
      <div style="margin-top:46px">${legenda(C.ouro)}</div>`)}</div>`,
  // 2 · creme com guirlanda
  '2-guirlanda-creme': `<div style="position:relative;width:1080px;height:1080px;background:${C.creme}">
    ${guirlanda(400)}
    ${centro(`${gd(330, C.cacau, C.ouro)}<div style="margin-top:26px">${legenda(C.bordo, 'GRAN DOOCES', 38)}</div>`)}
    <div style="position:absolute;left:50%;bottom:92px;transform:translateX(-50%)">${azevinho(190, 0)}</div></div>`,
  // 3 · verde com azevinho e "Natal" em itálico
  '3-azevinho-verde': `<div style="position:relative;width:1080px;height:1080px;background:radial-gradient(circle at 50% 45%,#215F40,#0E3826)">
    ${estrelas(C.ouro, 36, 11)}
    ${centro(`<div style="position:relative">${gd(380, C.creme, C.ouro)}
      <div style="position:absolute;right:-70px;top:-50px">${azevinho(220, 18)}</div></div>
      <div style="margin-top:40px">${legenda(C.creme, 'GRAN DOOCES', 42)}</div>
      <div style="font-family:'Playfair Display';font-style:italic;font-weight:700;font-size:64px;color:${C.ouro};margin-top:14px">Feliz Natal</div>`)}</div>`,
};

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
for (const [nome, html] of Object.entries(P)) {
  await page.setContent(`<!doctype html><html><head>${HEAD}</head><body>${html}</body></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, nome + '.png') });
  console.log('✓', nome);
}
await browser.close();
