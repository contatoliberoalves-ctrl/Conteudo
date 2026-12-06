// Grava a página rolando (com o movimento de verdade) para mostrar ao cliente.
// Uso (na raiz): CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node sites-alunos/ferramentas/video.mjs <cliente> <pasta> <arquivo.html> [largura] [altura]
// Saída: clientes/<cliente>/revisao/video/<nome>-<largura>.mp4 (precisa de ffmpeg) e quadros a cada 2 s em quadros-<nome>-<largura>/.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [cliente, alvo, arq, L = '1440', A = '900'] = process.argv.slice(2);
const largura = +L, altura = +A;
const pasta = path.join(RAIZ, 'clientes', cliente, alvo);
const saida = path.join(RAIZ, 'clientes', cliente, 'revisao', 'video');
fs.mkdirSync(saida, { recursive: true });
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = createRequire(path.join(RAIZ, '../moldes/treino-de-pecas/package.json'))('playwright')); }
const TIPOS = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => { const f = path.join(pasta, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(pasta) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const opts = { executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] };
if (process.env.RENDER_PROXY) opts.proxy = { server: process.env.RENDER_PROXY, bypass: '127.0.0.1,localhost' };
const browser = await chromium.launch(opts);
const tmp = path.join(saida, '_tmp-' + arq.replace(/\.html$/, '') + '-' + largura); fs.rmSync(tmp, { recursive: true, force: true });
const ctx = await browser.newContext({ viewport: { width: largura, height: altura }, recordVideo: { dir: tmp, size: { width: largura, height: altura } } });
const page = await ctx.newPage();
await page.goto(`http://127.0.0.1:${srv.address().port}/${arq}`, { waitUntil: 'networkidle' });
await page.mouse.move(largura * 0.6, altura * 0.5);
await page.waitForTimeout(3000);
const total = await page.evaluate(() => document.documentElement.scrollHeight);
let y = 0;
while (y < total - altura) {
  await page.mouse.wheel(0, 140); y += 140;
  // passa o mouse sobre itens de lista para mostrar o hover
  if (y % 1400 === 0) await page.mouse.move(largura * (0.35 + Math.random() * 0.3), altura * (0.4 + Math.random() * 0.3), { steps: 12 });
  await page.waitForTimeout(110);
  y = Math.max(y, await page.evaluate(() => scrollY));
}
await page.waitForTimeout(2500);
const nome = arq.replace(/\.html$/, '');
await ctx.close(); await browser.close(); srv.close();
const webm = fs.readdirSync(tmp).find((f) => f.endsWith('.webm'));
const mp4 = path.join(saida, `${nome}-${largura}.mp4`);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(tmp, webm), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '26', '-preset', 'veryfast', '-movflags', '+faststart', mp4]);
const qd = path.join(saida, `quadros-${nome}-${largura}`); fs.rmSync(qd, { recursive: true, force: true }); fs.mkdirSync(qd);
execFileSync('ffmpeg', ['-loglevel', 'error', '-i', mp4, '-vf', 'fps=1/2,scale=720:-1', path.join(qd, '%02d.jpg')]);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(mp4);
