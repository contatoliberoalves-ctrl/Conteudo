// Simulação do boneco/árvore de caixas de panetone para a calçada (fotos fora do git).
import { createRequire } from 'node:module';
const { chromium } = createRequire(new URL('../../../moldes/treino-de-pecas/package.json', import.meta.url).pathname)('playwright');
import fs from 'node:fs';
const FACE = 'data:image/jpeg;base64,' + fs.readFileSync('/tmp/claude-0/s/044360552242/scratchpad/caixa-face.jpg').toString('base64');
const B = 132; // lado da caixa em px
const cx = (n, i) => `left:calc(50% + ${(i - (n - 1) / 2) * B - B / 2}px)`;
const caixa = (x, y, extra = '') => `<div class="cx" style="left:${x}px;bottom:${y}px;${extra}"><i></i></div>`;
const chao = 300;
const cena = (fig, titulo, sub, lista) => `<!doctype html><html><head><meta charset=utf8>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;1,9..144,600&family=DM+Sans:wght@400;700&display=swap" rel=stylesheet>
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:'DM Sans';background:#2a0a10}
.loja{position:absolute;inset:0 0 ${chao}px 0;background:linear-gradient(180deg,#3d0c15,#5a1420)}
.vitrine{position:absolute;left:60px;right:60px;top:170px;bottom:0;background:linear-gradient(180deg,#f7d9a8 0%,#e9b878 100%);border:14px solid #1d0508;border-bottom:none;box-shadow:inset 0 0 120px rgba(120,40,0,.35)}
.toldo{position:absolute;left:30px;right:30px;top:90px;height:90px;background:repeating-linear-gradient(90deg,#8E1B2B 0 70px,#FAF3EA 70px 140px);clip-path:polygon(0 0,100% 0,100% 70%,97% 100%,93% 70%,89% 100%,85% 70%,81% 100%,77% 70%,73% 100%,69% 70%,65% 100%,61% 70%,57% 100%,53% 70%,49% 100%,45% 70%,41% 100%,37% 70%,33% 100%,29% 70%,25% 100%,21% 70%,17% 100%,13% 70%,9% 100%,5% 70%,1% 100%,0 70%)}
.letreiro{position:absolute;top:22px;left:0;right:0;text-align:center;font-family:Fraunces;font-size:54px;color:#E8C98F;text-shadow:0 0 18px rgba(232,201,143,.6)}
.luz{position:absolute;top:190px;left:80px;right:80px;height:30px;background:radial-gradient(circle,#ffe9a8 0 5px,transparent 6px) 0 0/48px 30px;filter:drop-shadow(0 0 6px #ffd76a)}
.calcada{position:absolute;left:0;right:0;bottom:0;height:${chao}px;background:repeating-linear-gradient(90deg,#9b938a 0 178px,#8a8279 178px 180px),#9b938a}
.calcada:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0 88px,rgba(0,0,0,.15) 88px 90px)}
.fig{position:absolute;left:0;right:0;bottom:${chao - 20}px;height:1000px}
.cx{position:absolute;width:${B}px;height:${B}px;background:url(${FACE}) center/cover;box-shadow:inset 0 0 0 2px rgba(0,0,0,.25),10px 8px 0 #6d1220,10px 8px 14px rgba(0,0,0,.35);border-radius:3px}
.cx i{display:none}

.sombra{position:absolute;bottom:${chao - 50}px;left:50%;transform:translateX(-50%);width:620px;height:60px;border-radius:50%;background:rgba(0,0,0,.35);filter:blur(14px)}
.card{position:absolute;left:40px;right:40px;bottom:20px;background:#FAF3EA;border-radius:22px;padding:22px 28px;display:flex;gap:24px;align-items:center;box-shadow:0 18px 40px rgba(0,0,0,.4)}
.card h1{font-family:Fraunces;font-size:38px;white-space:nowrap;color:#8E1B2B;line-height:1}.card p{font-size:20px;color:#3a2a25;margin-top:6px}
.card ul{list-style:none;font-size:18px;color:#3a2a25;flex:1.4}.card li b{color:#8E1B2B}
.placa{position:absolute;bottom:${chao + 10}px;width:210px;background:#1d0508;border:6px solid #E8C98F;border-radius:12px;color:#FAF3EA;text-align:center;padding:16px 10px;font-size:20px;line-height:1.25;transform:rotate(-3deg)}
.placa b{font-family:Fraunces;font-size:30px;color:#E8C98F;display:block}
</style></head><body>
<div class=loja><div class=letreiro>Gran Dooces</div><div class=toldo></div><div class=vitrine></div><div class=luz></div></div>
<div class=calcada></div><div class=sombra></div>
<div class=fig>${fig}</div>
<div class=placa style="left:44px">Panetone<b>artesanal</b>Encomende já 🎄<br>(87) 99975-0430</div>
<div class=card><div style="flex:1"><h1>${titulo}</h1><p>${sub}</p></div><ul>${lista}</ul></div>
</body></html>`;

const W = 1080, M = W / 2;
// Papai Noel: 13 caixas
const noel = (() => {
  let s = '';
  const L = (col, row) => caixa(M + col * B - B / 2, row * B);
  [-0.55, 0.55].forEach(c => [0, 1].forEach(r => s += L(c, r))); // pernas
  [-1, 0, 1].forEach(c => [2, 3].forEach(r => s += L(c, r)));       // corpo
  s += caixa(M - 2 * B - B / 2 - 6, 3 * B - 30, 'transform:rotate(-12deg)') + caixa(M + 2 * B - B / 2 + 6, 3 * B - 30, 'transform:rotate(12deg)'); // braços
  s += L(0, 4); // cabeça
  // botas
  [-0.55, 0.55].forEach(c => s += `<div style="position:absolute;left:${M + c * B - B / 2 - 14}px;bottom:-14px;width:${B + 28}px;height:44px;background:#151010;border-radius:22px 22px 8px 8px"></div>`);
  // cinto
  s += `<div style="position:absolute;left:${M - 1.5 * B - 10}px;bottom:${3 * B - 26}px;width:${3 * B + 20}px;height:52px;background:#141010;box-shadow:0 4px 0 rgba(0,0,0,.3)"></div><div style="position:absolute;left:${M - 42}px;bottom:${3 * B - 34}px;width:84px;height:68px;border:12px solid #E8C98F;border-radius:8px"></div>`;
  // luvas
  [-1, 1].forEach(d => s += `<div style="position:absolute;left:${M + d * (2.5 * B + 10) - 38}px;bottom:${3 * B - 72}px;width:76px;height:76px;border-radius:50%;background:#151010"></div>`);
  // barba de algodão + olhos + nariz
  s += `<div style="position:absolute;left:${M - B / 2 - 26}px;bottom:${4 * B - 70}px;width:${B + 52}px;height:120px;background:radial-gradient(circle at 30% 40%,#fff 0 30%,transparent 31%),radial-gradient(circle at 70% 40%,#fff 0 30%,transparent 31%),radial-gradient(circle at 50% 70%,#fff 0 42%,transparent 43%),radial-gradient(circle at 15% 15%,#fff 0 25%,transparent 26%),radial-gradient(circle at 85% 15%,#fff 0 25%,transparent 26%);filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))"></div>`;
  s += `<div style="position:absolute;left:${M - 36}px;bottom:${4 * B + 72}px;width:18px;height:18px;border-radius:50%;background:#151010;box-shadow:54px 0 0 #151010"></div><div style="position:absolute;left:${M - 12}px;bottom:${4 * B + 46}px;width:24px;height:24px;border-radius:50%;background:#e07a6a"></div>`;
  // gorro de papel
  s += `<div style="position:absolute;left:${M - B / 2 - 20}px;bottom:${5 * B - 6}px;width:${B + 40}px;height:200px;background:linear-gradient(90deg,#7a1424,#a82236 60%,#7a1424);clip-path:polygon(0 100%,100% 100%,62% 0)"></div><div style="position:absolute;left:${M - B / 2 - 26}px;bottom:${5 * B - 20}px;width:${B + 52}px;height:40px;border-radius:20px;background:#fff"></div><div style="position:absolute;left:${M + 8}px;bottom:${5 * B + 178}px;width:50px;height:50px;border-radius:50%;background:#fff"></div>`;
  return s;
})();
// Árvore: 10 caixas (4-3-2-1)
const arvore = (() => {
  let s = '';
  [4, 3, 2, 1].forEach((n, r) => { for (let i = 0; i < n; i++) s += caixa(M + (i - (n - 1) / 2) * B - B / 2, r * B); });
  s += `<div style="position:absolute;left:${M - 70}px;bottom:${4 * B}px;width:140px;height:140px;background:#C9962E;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);filter:drop-shadow(0 0 14px #ffd76a)"></div>`;
  s += `<svg style="position:absolute;left:${M - 2.2 * B}px;bottom:0;width:${4.4 * B}px;height:${4 * B}px" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M5 10 Q50 22 95 6 M14 36 Q50 48 86 32 M25 62 Q50 72 75 58 M36 86 Q50 92 64 84" stroke="#2f5a2a" stroke-width="2.2" fill="none"/>${[[10,11],[30,16],[50,16],[70,13],[90,8],[20,38],[40,43],[60,42],[80,36],[32,64],[50,67],[68,62],[44,88],[56,88]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#ffd76a"/>`).join('')}</svg>`;
  return s;
})();

const lista1 = '<li><b>13 caixas</b> de 500 g (fechadas, cheias ou vazias)</li><li>Pernas 2+2 · corpo 3×2 · braços 2 · cabeça 1</li><li>Fita dupla-face, cartolina vermelha (gorro), algodão (barba), EVA preto (cinto, botas, luvas)</li>';
const lista2 = '<li><b>10 caixas</b> de 500 g</li><li>Fileiras de 4, 3, 2 e 1</li><li>Fita dupla-face, pisca-pisca de pilha, festão verde e estrela de papel dourado</li>';
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
for (const [id, fig, t, s, l] of [['papai-noel', noel, 'Papai Noel de caixas', 'Cerca de 1 m de altura, na porta da loja', lista1], ['arvore', arvore, 'Árvore de caixas', 'Cerca de 60 cm de altura, com luzinhas', lista2]]) {
  await p.setContent(cena(fig, t, s, l), { waitUntil: 'networkidle' });
  await p.screenshot({ path: `../saida/boneco-${id}.png` });
  console.log('✓', id);
}
await b.close();
