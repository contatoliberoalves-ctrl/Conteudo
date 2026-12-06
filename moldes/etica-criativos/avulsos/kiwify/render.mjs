// Artes da Kiwify do Desafio Ética Gabaritada (OAB 48): banner do checkout (1200×360), capa da aula extra (300×250)
// e capa principal (300×250), na identidade do app (vinho, rosa, branco; Big Shoulders + Schibsted Grotesk).
// Saída: saida/kiwify/<nome>-<largura>x<altura>.png em alta resolução (4x nas capas, 3x no banner). A foto do autor fica em fotos/ (fora do git).
// Uso (nuvem): CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node avulsos/kiwify/render.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { COR } from '../../../carrossel-etica/template.mjs';
import { celular, ESCURO, DEGRADE, TITULO, TEXTO, textura } from '../../template.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const foto = 'file://' + path.join(root, 'fotos', 'recorte-0211.png');
const app = { dia: 'DIA 3 DE 14', tema: 'Honorários e publicidade', progresso: 21, feitas: 1, rota: 'Rota de 14 dias', missoes: [['📖', 'Estatuto + Código de Ética', 'Leia os artigos'], ['📝', 'Banco de questões', 'Questões do dia'], ['⚡', 'Revisão', 'Revise as dicas']] };
const T = TITULO, S = TEXTO;

const ARTES = {
  'banner-checkout': [1200, 360, `<div style="position:absolute;inset:0;background:${ESCURO}"></div>
    <div style="position:absolute;right:40px;top:-120px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(240,139,180,.45) 0%,rgba(240,139,180,0) 65%)"></div>
    <div style="position:absolute;left:70px;top:0;bottom:0;width:700px;display:flex;flex-direction:column;justify-content:center;z-index:3">
      <div style="${S};font-size:20px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${COR.rosaSuave}">OAB 48 · Prof. Líbero Filho</div>
      <div style="${T};font-size:92px;line-height:.92;color:#fff;margin-top:14px">Desafio Ética<br><span style="color:${COR.rosa}">Gabaritada</span></div>
      <div style="${S};font-size:30px;font-weight:600;color:#FDEEF4;margin-top:20px">Escolha sua rota de <b style="color:#fff;font-weight:800">14 ou 7 dias</b></div>
    </div>
    <div style="position:absolute;right:110px;top:34px;transform:rotate(-6deg);z-index:2">${celular(250, app)}</div>`],
  'capa-aula-extra': [300, 250, `<div style="position:absolute;inset:0;background:${ESCURO}"></div>
    <div style="position:absolute;right:-70px;bottom:-40px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,rgba(240,139,180,.5) 0%,rgba(240,139,180,0) 68%)"></div>
    <img src="${foto}" style="position:absolute;right:-28px;bottom:0;height:232px;z-index:2">
    <div style="position:absolute;left:18px;top:20px;width:160px;z-index:3">
      <div style="display:inline-block;border:1.5px solid ${COR.rosaSuave};color:${COR.rosaSuave};${S};font-size:11px;font-weight:800;letter-spacing:.14em;padding:3px 7px;border-radius:5px">OAB 48</div>
      <div style="${T};font-size:47px;line-height:.9;color:#fff;margin-top:12px">Aula<br>exclusiva<br>de <span style="color:${COR.rosa}">Ética</span></div>
      <div style="${S};font-size:12.5px;font-weight:700;color:#FDEEF4;margin-top:12px">Prof. Líbero Filho</div>
    </div>`],
  'capa-principal': [300, 250, `<div style="position:absolute;inset:0;background:${DEGRADE}"></div>
    <div style="position:absolute;right:-80px;bottom:-110px;width:230px;height:230px;border-radius:50%;border:16px solid rgba(247,182,207,.22)"></div>
    <div style="position:absolute;left:20px;right:20px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;z-index:3">
      <div style="align-self:flex-start;background:#fff;color:${COR.vinho};${T};font-size:22px;line-height:1;padding:5px 9px 4px">OAB 48</div>
      <div style="${T};font-size:56px;line-height:.88;color:#fff;margin-top:12px">Desafio<br>Ética<br><span style="color:${COR.rosaClaro}">Gabaritada</span></div>
      <div style="${S};font-size:21px;font-weight:800;color:#fff;margin-top:12px;letter-spacing:.01em">14 ou 7 dias</div>
    </div>`],
};

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const out = path.join(root, 'saida', 'kiwify'); fs.mkdirSync(out, { recursive: true });
const build = path.join(root, 'build'); fs.mkdirSync(build, { recursive: true });
for (const [nome, [w, h, corpo]] of Object.entries(ARTES)) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Schibsted+Grotesk:wght@500;600;700;800&family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;-webkit-font-smoothing:antialiased}</style></head><body>
<div id="arte" style="position:relative;width:${w}px;height:${h}px;overflow:hidden">${corpo}${textura(.3)}</div></body></html>`;
  const f = path.join(build, `kiwify-${nome}.html`); fs.writeFileSync(f, html);
  // Alta resolução (mesma proporção): capas 300×250 saem em 1200×1000 e o banner em 3600×1080, para não pixelar
  // quando a plataforma amplia a imagem.
  const k = w <= 400 ? 4 : 3;
  for (const v of fs.readdirSync(out).filter(a => a.startsWith(nome))) fs.rmSync(path.join(out, v));
  {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: k });
    await page.goto('file://' + f); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
    await page.locator('#arte').screenshot({ path: path.join(out, `${nome}-${w * k}x${h * k}.png`) });
    await page.close();
  }
  console.log('✓', nome, `${w * k}×${h * k}`);
}
await browser.close();
