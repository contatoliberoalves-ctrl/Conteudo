import { createRequire } from 'node:module';
import fs from 'node:fs';
const { chromium } = createRequire('/home/user/Conteudo/moldes/enac-dados/package.json')('playwright');
const itens = JSON.parse(process.argv[2]);
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
for (const it of itens) {
  const bg = 'data:image/jpeg;base64,' + fs.readFileSync(it.bg).toString('base64');
  const t = it.titulo.replace(/\[\[(.+?)\]\]/g, '<span style="color:#C6FF3D">$1</span>');
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@800;900&family=IBM+Plex+Mono:wght@600&display=swap" rel="stylesheet">
  <body style="margin:0"><div style="position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Inter;color:#fff">
  <img src="${bg}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
  <div style="position:absolute;inset:0;background:linear-gradient(#0008 0%,#0003 30%,#000c 62%,#000d 100%)"></div>
  <div style="position:absolute;left:70px;top:330px;font:600 32px 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;background:#C6FF3D;color:#0B0D10;padding:12px 20px">Concurso de cartório</div>
  <div style="position:absolute;left:70px;right:70px;top:640px;font:900 ${it.px || 118}px/1.04 Inter;text-transform:uppercase;letter-spacing:-.02em;-webkit-text-stroke:12px #0B0D10;paint-order:stroke fill;text-shadow:0 8px 24px #000a">${t}</div>
  <div style="position:absolute;left:70px;top:1500px;font:800 34px Inter">@enacemdados</div></div></body>`);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: it.out, type: 'jpeg', quality: 90 }); await p.close();
}
await b.close();
