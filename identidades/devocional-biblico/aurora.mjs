// Kit final da identidade "Aurora" do grupo Devocional Bíblico (fundo branco).
// Gera arquivos separados em entregas/devocional-biblico/aurora/.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node identidades/devocional-biblico/aurora.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, '../../entregas/devocional-biblico/aurora');

const C = { branco: '#FFFFFF', creme: '#FBF4EA', areia: '#EFDCC4', terracota: '#C0643B', dourado: '#D9A441', cafe: '#3A2418' };
const FONTES = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@500;600;700;800&display=swap';

// Símbolo: dois arcos do sol (terracota e dourado) atrás da cruz café, sobre a linha do horizonte.
const simboloSVG = (cruz = C.cafe, arco1 = C.terracota, arco2 = C.dourado) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<path d="M14 70 A36 36 0 0 1 86 70" fill="none" stroke="${arco1}" stroke-width="5"/>
<path d="M26 70 A24 24 0 0 1 74 70" fill="none" stroke="${arco2}" stroke-width="5"/>
<path d="M50 18 V82 M36 36 H64" stroke="${cruz}" stroke-width="7" stroke-linecap="round"/>
<path d="M8 82 H92" stroke="${cruz}" stroke-width="5" stroke-linecap="round"/></svg>`;
const sim = (px, ...cores) => simboloSVG(...cores).replace('<svg ', `<svg width="${px}" height="${px}" `);

const nome = (px, cor = C.cafe, acento = C.terracota) => `<div style="font-family:Fraunces;font-weight:600;font-size:${px}px;line-height:.95;color:${cor}">Devocional<br><span style="color:${acento}">Bíblico</span></div>`;
const tela = (w, h, corpo, bg = C.branco) => ({ w, h, html: `<div style="width:${w}px;height:${h}px;background:${bg};position:relative;overflow:hidden;font-family:Inter;font-variant-numeric:lining-nums">${corpo}</div>` });

const PECAS = {
  'simbolo-transparente': { ...tela(1200, 1200, `<div style="position:absolute;inset:100px">${sim(1000)}</div>`, 'transparent'), transp: true },
  'simbolo-fundo-branco': tela(1200, 1200, `<div style="position:absolute;inset:150px">${sim(900)}</div>`),
  'foto-perfil': tela(1080, 1080, `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${sim(640)}</div>`),
  'logo-horizontal': tela(1800, 700, `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:70px">${sim(380)}${nome(170)}</div>`),
  'logo-vertical': tela(1200, 1400, `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:50px;text-align:center">${sim(520)}${nome(150)}</div>`),
  'logo-transparente': { ...tela(1800, 700, `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:70px">${sim(380)}${nome(170)}</div>`, 'transparent'), transp: true },
  'post-versiculo-do-dia': tela(1080, 1350, `
    <div style="position:absolute;left:96px;right:96px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:56px">
      <div style="font-size:26px;font-weight:800;letter-spacing:.24em;color:${C.terracota}">VERSÍCULO DO DIA</div>
      <div style="font-family:Fraunces;font-weight:600;font-size:92px;line-height:1.1;color:${C.cafe}">“As misericórdias do Senhor <span style="color:${C.terracota}">renovam-se cada manhã.”</span></div>
      <div style="font-size:32px;font-weight:700;color:rgba(58,36,24,.6)">Lamentações 3.22-23</div></div>
    <div style="position:absolute;left:96px;right:96px;bottom:80px;display:flex;justify-content:space-between;align-items:center;border-top:2px solid ${C.areia};padding-top:36px">
      <div style="font-size:26px;font-weight:700;color:${C.cafe}">Devocional Bíblico</div>${sim(70)}</div>`),
  'stories-leitura-de-hoje': tela(1080, 1920, `
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:60px;padding:0 110px">
      ${sim(200)}
      <div style="font-size:32px;font-weight:800;letter-spacing:.24em;color:${C.terracota}">LEITURA DE HOJE</div>
      <div style="font-family:Fraunces;font-weight:600;font-size:190px;line-height:1;color:${C.cafe}">Dia 1</div>
      <div style="background:${C.creme};border:2px solid ${C.areia};border-radius:32px;padding:50px 60px;width:100%;box-sizing:border-box;font-size:56px;font-weight:700;line-height:1.5;color:${C.cafe}">Gênesis 1 e 2<br>Salmo 1</div>
      <div style="font-size:38px;font-weight:600;color:rgba(58,36,24,.65)">Comenta “li” quando terminar</div></div>`),
  'paleta-e-fontes': tela(1920, 1080, `
    <div style="position:absolute;inset:90px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="display:flex;align-items:center;gap:40px">${sim(160)}${nome(76)}</div>
      <div style="display:flex;gap:24px">${[['Branco', C.branco], ['Creme', C.creme], ['Areia', C.areia], ['Terracota', C.terracota], ['Dourado', C.dourado], ['Café', C.cafe]].map(([n, h]) => `
        <div style="flex:1"><div style="height:220px;border-radius:20px;background:${h};border:2px solid ${C.areia}"></div>
        <div style="font-size:28px;font-weight:700;color:${C.cafe};margin-top:16px">${n}</div><div style="font-size:24px;color:#8a7a6e">${h}</div></div>`).join('')}</div>
      <div style="display:flex;gap:90px;color:${C.cafe}">
        <div><div style="font-family:Fraunces;font-weight:600;font-size:96px;line-height:1">Aa</div><div style="font-size:26px;margin-top:10px">Fraunces SemiBold · títulos</div></div>
        <div><div style="font-weight:700;font-size:96px;line-height:1">Aa</div><div style="font-size:26px;margin-top:10px">Inter · textos</div></div></div></div>`),
};

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'simbolo.svg'), simboloSVG());
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const b = await chromium.launch(launch);
for (const [id, p] of Object.entries(PECAS)) {
  const pg = await b.newPage({ viewport: { width: p.w, height: p.h } });
  await pg.setContent(`<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>body{margin:0;background:transparent}</style></head><body>${p.html}</body></html>`, { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(OUT, id + '.png'), omitBackground: !!p.transp });
  await pg.close();
}
await b.close();
console.log('✓', Object.keys(PECAS).length, 'imagens + simbolo.svg em', OUT);
