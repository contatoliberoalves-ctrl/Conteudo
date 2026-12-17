// @liberofilho · post 1080×1350 no formato "print de vídeo": 3 quadros empilhados com legenda amarela.
// Fotos do ensaio do abajur (moldes/carrossel-nativo/fotos, fora do git). O quadro mostra da cabeça ao peito
// e a legenda fica abaixo do queixo (nunca em cima do rosto); as laterais são a própria foto desfocada.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node print-video.mjs [id] → saida/print-video/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../../moldes/treino-de-pecas/package.json'))('playwright');
const FOTOS = path.join(root, '../../../moldes/carrossel-nativo/fotos');
const OUT = path.join(root, 'saida', 'print-video'); fs.mkdirSync(OUT, { recursive: true });

// rosto: centro x do rosto e topo do recorte (px da foto original 1600×2400)
const F = {
  desconfiado: { f: 'libero-desconfiado.jpg', cx: 811, top: 470 },
  surpreso: { f: 'libero-surpreso.jpg', cx: 865, top: 450 },
  temporas: { f: 'libero-temporas.jpg', cx: 850, top: 470 },
  vibrando: { f: 'libero-vibrando.jpg', cx: 811, top: 450 },
  vibrando2: { f: 'libero-vibrando2.jpg', cx: 811, top: 450 },
};
const POSTS = [
  { id: '1-ninguem-estuda-por-voce', q: [['desconfiado', 'Ninguém vai estudar por você.'], ['surpreso', 'Nem o cursinho, nem o professor, nem o PDF salvo no celular.'], ['vibrando', 'A aprovação vai ter o seu nome. O esforço também precisa ter.']] },
  { id: '2-escolha-a-dor', q: [['desconfiado', 'Estudar cansa. Errar questão dói.'], ['temporas', 'Mas ver o resultado sem o seu nome dói muito mais.'], ['surpreso', 'Escolha qual dor você vai sentir.']] },
  { id: '3-sem-atalho', q: [['surpreso', 'Não existe atalho pra aprovação.'], ['temporas', 'Existe o caminho chato: estudar, errar, revisar e voltar amanhã.'], ['vibrando2', 'É difícil. Mas é o único que chega lá.']] },
  { id: '4-vontade-e-visita', q: [['temporas', 'Vai ter dia que você vai estudar sem vontade nenhuma.'], ['desconfiado', 'E tudo bem. Vontade é visita: aparece quando quer.'], ['vibrando', 'Disciplina é quem mora na casa.']] },
  { id: '5-sua-versao-do-futuro', q: [['desconfiado', 'Estude de um jeito que, se a sua versão do futuro visse,'], ['surpreso', 'ela agradeceria.'], ['vibrando2', 'Não precisa ser muito. Precisa ser todo dia.']] },
];

const H = 450, BAND = 1400; // altura do quadro e faixa da foto (px originais) que cabe nele
const quadro = ([k, txt]) => {
  const p = F[k], s = H / BAND, w = 1600 * s, src = 'file://' + path.join(FOTOS, p.f);
  const left = 540 - p.cx * s, top = -p.top * s;
  return `<div class="q"><img class="bg" src="${src}"><img class="fg" src="${src}" style="width:${w}px;left:${left}px;top:${top}px">
    <div class="leg">${txt}</div></div>`;
};
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Arimo:ital,wght@1,700&display=swap" rel="stylesheet"><style>
*{margin:0;padding:0;box-sizing:border-box}body{background:#000}
.pg{width:1080px;height:1350px;display:flex;flex-direction:column;overflow:hidden}
.q{position:relative;width:1080px;height:${H}px;overflow:hidden}
.bg{position:absolute;inset:-60px;width:calc(100% + 120px);height:calc(100% + 120px);object-fit:cover;object-position:50% 30%;filter:blur(26px) brightness(.85)}
.fg{position:absolute;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}
.leg{position:absolute;left:60px;right:60px;bottom:26px;text-align:center;font:italic 700 46px/1.12 Arimo,Arial,sans-serif;color:#FFF35C;letter-spacing:-.01em;
  -webkit-text-stroke:7px #000;paint-order:stroke fill;text-shadow:0 2px 8px rgba(0,0,0,.5)}
</style>`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const p of POSTS) {
  if (process.argv[2] && !p.id.startsWith(process.argv[2])) continue;
  const arq = path.join(root, 'build', 'print-' + p.id + '.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body><div class="pg">${p.q.map(quadro).join('')}</div></body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.locator('.pg').screenshot({ path: path.join(OUT, p.id + '.png') });
  console.log('✓', p.id);
}
await browser.close();
