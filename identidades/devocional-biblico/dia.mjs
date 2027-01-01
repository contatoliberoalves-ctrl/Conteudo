// Arte da leitura do dia (identidade Aurora), a partir do plano do cronograma.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node identidades/devocional-biblico/dia.mjs <dia 1-365> [<dia> ...]
// Rode antes o cronograma.mjs (gera plano.json). Saída: entregas/devocional-biblico/dias/dia-XXX-post.png (1080×1350) e -stories.png (1080×1920).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const BASE = path.join(root, '../../entregas/devocional-biblico');
const plano = JSON.parse(fs.readFileSync(path.join(BASE, 'cronograma/plano.json'), 'utf8'));
const OUT = path.join(BASE, 'dias');
const TEXTOS = fs.existsSync(path.join(root, 'textos.json')) ? JSON.parse(fs.readFileSync(path.join(root, 'textos.json'), 'utf8')) : {};
const C = { creme: '#FBF4EA', areia: '#EFDCC4', terracota: '#C0643B', dourado: '#D9A441', cafe: '#3A2418' };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const FONTES = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@500;600;700;800&display=swap';
const sim = px => `<svg viewBox="0 0 100 100" width="${px}" height="${px}"><path d="M14 70 A36 36 0 0 1 86 70" fill="none" stroke="${C.terracota}" stroke-width="5"/><path d="M26 70 A24 24 0 0 1 74 70" fill="none" stroke="${C.dourado}" stroke-width="5"/><path d="M50 18 V82 M36 36 H64" stroke="${C.cafe}" stroke-width="7" stroke-linecap="round"/><path d="M8 82 H92" stroke="${C.cafe}" stroke-width="5" stroke-linecap="round"/></svg>`;
const bonito = s => s.replace(/(\d+)-(\d+)/g, (_, a, b) => `${a} ${+b === +a + 1 ? 'e' : 'a'} ${b}`).replace(/; /g, '<br>');

function arte(p, w, h) {
  const t = TEXTOS[p.n];
  const k = (h / 1350 > 1.2 ? 1.3 : 1) * (t ? .78 : 1);
  const bloco = !t ? '' : `<div style="text-align:left;width:100%;display:flex;flex-direction:column;gap:${26 * k}px">
    <div style="font-size:${33 * k}px;font-weight:500;line-height:1.55;color:#4a392d">${t.resumo}</div>
    <div style="border-left:${6 * k}px solid ${C.dourado};padding-left:${26 * k}px"><div style="font-size:${22 * k}px;font-weight:800;letter-spacing:.2em;color:${C.terracota}">PARA PENSAR</div>
    <div style="font-family:Fraunces;font-weight:600;font-size:${40 * k}px;line-height:1.25;margin-top:${8 * k}px">${t.pergunta}</div></div></div>`;
  const cartao = (n, rot, txt) => `<div style="background:${C.creme};border:2px solid ${C.areia};border-radius:${30 * k}px;padding:${38 * k}px ${44 * k}px;display:flex;gap:${30 * k}px;align-items:center;text-align:left">
    <div style="font-family:Fraunces;font-weight:600;font-size:${84 * k}px;line-height:1;color:${C.terracota};width:${60 * k}px">${n}</div>
    <div><div style="font-size:${21 * k}px;font-weight:800;letter-spacing:.18em;color:#9a8878">${rot}</div>
    <div style="font-family:Fraunces;font-weight:600;font-size:${56 * k}px;line-height:1.12;color:${C.cafe};margin-top:${8 * k}px">${bonito(txt)}</div></div></div>`;
  return `<div style="width:${w}px;height:${h}px;background:#fff;position:relative;overflow:hidden;font-family:Inter;font-variant-numeric:lining-nums;color:${C.cafe}">
  <div style="position:absolute;inset:0 ${84}px ${t ? 60 : 0}px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:${40 * k}px">
    ${sim(140 * k)}
    <div><div style="font-size:${26 * k}px;font-weight:800;letter-spacing:.26em;color:${C.terracota}">LEITURA DE HOJE · ${p.dia} DE ${MESES[p.mes].toUpperCase()}</div>
    <div style="font-family:Fraunces;font-weight:600;font-size:${150 * k}px;line-height:1;margin-top:${14 * k}px">Dia ${p.n}</div>
    <div style="font-size:${28 * k}px;font-weight:600;color:#8a7868;margin-top:${10 * k}px">de 365</div></div>
    ${t ? `<div style="font-family:Fraunces;font-weight:600;font-size:${46 * k}px;line-height:1.2;text-align:left;width:100%">${t.saudacao}</div>` : ''}
    <div style="display:flex;flex-direction:column;gap:${22 * k}px;width:100%">${cartao('1', 'ANTIGO TESTAMENTO', p.a)}${cartao('2', p.b.startsWith('Salmo') && !p.b.includes(';') ? 'SALMOS' : 'NOVO TESTAMENTO E SALMOS', p.b)}</div>
    ${bloco}
    <div style="font-size:${30 * k}px;font-weight:700;color:#6b5a4c">Comenta <span style="color:${C.terracota}">“li”</span> quando terminar</div></div>
  <div style="position:absolute;left:0;right:0;bottom:${50 * k}px;text-align:center;font-size:${22 * k}px;font-weight:800;letter-spacing:.22em;color:#b3a393">DEVOCIONAL BÍBLICO</div></div>`;
}

const dias = process.argv.slice(2).map(Number).filter(n => n >= 1 && n <= 365);
if (!dias.length) { console.log('informe o dia (1-365)'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const b = await chromium.launch(launch);
for (const n of dias) for (const [nome, w, h] of [['post', 1080, 1350], ['stories', 1080, 1920]]) {
  const pg = await b.newPage({ viewport: { width: w, height: h } });
  await pg.setContent(`<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>body{margin:0}</style></head><body>${arte(plano[n - 1], w, h)}</body></html>`, { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(OUT, `dia-${String(n).padStart(3, '0')}-${nome}.png`) });
  await pg.close();
}
await b.close();
console.log('✓', dias.length, 'dia(s) em', OUT);
