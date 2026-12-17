// @liberofilho · post de tela única (1080×1350), 5 variações: "O primeiro passo nunca parece grande coisa. Até o dia em que você realiza o sonho."
// Boneco 08 (dúvida) no início do caminho com o balão "Fiz 10 questões e errei 8" e boneco 29 (aprovado) no fim,
// com a carteira da OAB desenhada no lugar da prova (bonecos/PNG/_aprovado_sem_prova.png, gerado a partir do 29; fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node primeiro-passo.mjs → saida/primeiro-passo/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'primeiro-passo'); fs.mkdirSync(OUT, { recursive: true });
const B = n => 'file://' + path.join(root, '..', 'bonecos', 'PNG', n);
const C = { azul: '#0B4FD8', azul2: '#0839A8', off: '#EFF0F2', navy: '#14213A', navy2: '#121A27', claro: '#8FB0FF', verm: '#FF2D55', ouro: '#F5C542' };
const RUIDO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E")`;
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Schibsted+Grotesk:wght@500;600;700;800&family=Caveat:wght@700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Schibsted Grotesk',sans-serif;-webkit-font-smoothing:antialiased}
.pg{position:relative;overflow:hidden;width:1080px;height:1350px}
.pg::after{content:"";position:absolute;inset:0;background:${RUIDO};mix-blend-mode:overlay;opacity:.35;pointer-events:none;z-index:50}
.t{font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase;line-height:.88;letter-spacing:-.005em}
.mao{font-family:Caveat,cursive;font-weight:700}
.bon{position:absolute;container-type:inline-size;z-index:5}.bon img{display:block;width:100%;position:relative;z-index:2;filter:drop-shadow(0 22px 26px rgba(0,0,0,.35))}
.cart{position:absolute;left:68.5%;top:1.2%;width:22%;aspect-ratio:.74;z-index:1;transform:rotate(9deg);transform-origin:50% 100%;border-radius:4cqw;
  background:linear-gradient(150deg,#9B1630,#6E0C20);border:.7cqw solid #E8C46A;box-shadow:0 2cqw 4cqw rgba(0,0,0,.35);color:#F3D88E;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:2.4cqw;text-align:center}
.cart small{font:800 1.35cqw/1.15 'Schibsted Grotesk';letter-spacing:.06em;text-transform:uppercase;padding:0 1.6cqw}
.cart b{font:900 6.6cqw/1 'Big Shoulders Display';margin-top:.6cqw;letter-spacing:.04em}
.cart svg{width:6.5cqw;height:6.5cqw;margin-top:.4cqw}
.balao{position:absolute;z-index:6;background:#fff;color:${C.navy};border-radius:30px;padding:20px 26px;box-shadow:0 14px 30px -10px rgba(0,0,0,.35)}
.balao .mao{font-size:44px;line-height:1}
.perfil{position:absolute;z-index:8;font:800 22px 'Schibsted Grotesk';letter-spacing:.04em}</style>`;

const balanca = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M5 7h14M12 5l-1 2h2z"/><path d="M5 7l-3 6a3 3 0 0 0 6 0L5 7M19 7l-3 6a3 3 0 0 0 6 0l-3-6"/></svg>';
const inicio = (x, y, w) => `<div class="bon" style="left:${x}px;top:${y}px;width:${w}px"><img src="${B('08_duvida.png')}"></div>`;
const fim = (x, y, w) => `<div class="bon" style="left:${x}px;top:${y}px;width:${w}px"><div class="cart"><small>Ordem dos Advogados do Brasil</small><b>OAB</b>${balanca}<small style="margin-top:.6cqw;font-size:1.1cqw">Advogado</small></div><img src="${B('_aprovado_sem_prova.png')}"></div>`;
const balao = (x, y, seta = 'baixo-esq', extra = '') => {
  const pos = { 'baixo-esq': 'left:60px;bottom:-14px', 'baixo-dir': 'right:60px;bottom:-14px', esq: 'left:-14px;top:40%', dir: 'right:-14px;top:40%' }[seta];
  return `<div class="balao" style="left:${x}px;top:${y}px;${extra}"><span class="mao">Fiz 10 questões<br>e errei 8 😅</span><style>.b${x}${y}::after{}</style></div>`.replace('class="balao"', `class="balao" data-s="${pos}"`);
};
const frase = (cor1, cor2, sz = 92) => `<div class="t" style="font-size:${sz}px;color:${cor1}">O primeiro passo<br>nunca parece<br><span style="color:${cor2}">grande coisa.</span></div>`;
const frase2 = (cor, dest, sz = 46) => `<div style="font:800 ${sz}px/1.12 'Schibsted Grotesk';color:${cor};margin-top:22px">Até o dia em que você<br><span style="background:${dest};color:#fff;padding:0 12px;box-decoration-break:clone;-webkit-box-decoration-break:clone">realiza o sonho.</span></div>`;

// 1 · Trilha pontilhada em curva (azul)
const v1 = () => `<div class="pg" style="background:linear-gradient(170deg,${C.azul},${C.azul2})">
  <svg width="1080" height="1350" style="position:absolute;inset:0"><path d="M170 1230 C 420 1220, 360 980, 560 940 S 860 900, 830 640" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 34"/>
    ${[[170, 1236], [390, 1130], [560, 940], [760, 880], [840, 700]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${30 + i * 4}" ry="12" fill="rgba(255,255,255,.18)"/>`).join('')}</svg>
  <div style="position:absolute;left:70px;top:80px;z-index:7">${frase('#fff', C.ouro, 104)}${frase2('#fff', C.navy)}</div>
  ${inicio(40, 960, 230)}<div class="balao" style="left:250px;top:930px"><span class="mao">Fiz 10 questões<br>e errei 8 😅</span><i style="position:absolute;left:-12px;top:52px;width:30px;height:30px;background:#fff;transform:rotate(45deg)"></i></div>
  ${fim(690, 380, 360)}
  <div class="perfil" style="right:60px;bottom:44px;color:rgba(255,255,255,.8)">@liberofilho</div></div>`;

// 2 · Escada (claro)
const v2 = () => { const deg = [...Array(7)].map((_, i) => `<div style="position:absolute;left:${60 + i * 140}px;bottom:0;width:142px;height:${120 + i * 100}px;background:${i === 6 ? C.azul : i % 2 ? '#D9DEE8' : '#E4E8EF'};border-top:6px solid ${i === 6 ? C.ouro : C.azul};"><span class="t" style="position:absolute;left:16px;top:10px;font-size:34px;color:${i === 6 ? '#fff' : 'rgba(11,79,216,.45)'}">${i === 6 ? 'OAB' : String(i + 1).padStart(2, '0')}</span></div>`).join('');
  return `<div class="pg" style="background:${C.off}">${deg}
  <div style="position:absolute;left:70px;top:76px;z-index:7">${frase(C.navy, C.azul, 100)}${frase2(C.navy, C.azul)}</div>
  ${inicio(40, 940, 200)}<div class="balao" style="left:200px;top:820px;background:${C.navy};color:#fff"><span class="mao">Fiz 10 questões<br>e errei 8 😅</span><i style="position:absolute;left:60px;bottom:-12px;width:30px;height:30px;background:${C.navy};transform:rotate(45deg)"></i></div>
  ${fim(770, 285, 300)}
  <div class="perfil" style="right:60px;top:60px;color:${C.navy}">@liberofilho</div></div>`; };

// 3 · Mapa com pinos "você está aqui" e "aprovação" (navy)
const pino = (x, y, cor, txt) => `<div style="position:absolute;left:${x}px;top:${y}px;z-index:4;text-align:center;transform:translateX(-50%)"><div style="font:800 20px 'Schibsted Grotesk';letter-spacing:.12em;text-transform:uppercase;background:${cor};color:#fff;padding:8px 16px;border-radius:99px;white-space:nowrap">${txt}</div></div>`;
const v3 = () => `<div class="pg" style="background:radial-gradient(120% 90% at 100% 0%,#1d3566,${C.navy2} 60%)">
  <svg width="1080" height="1350" style="position:absolute;inset:0;opacity:.18">${[...Array(12)].map((_, i) => `<line x1="0" y1="${i * 120}" x2="1080" y2="${i * 120}" stroke="${C.claro}"/><line x1="${i * 100}" y1="0" x2="${i * 100}" y2="1350" stroke="${C.claro}"/>`).join('')}</svg>
  <svg width="1080" height="1350" style="position:absolute;inset:0"><path d="M200 1150 C 340 1000, 200 900, 420 860 S 700 940, 720 760 S 640 560, 820 520" fill="none" stroke="${C.verm}" stroke-width="9" stroke-linecap="round" stroke-dasharray="26 22"/></svg>
  <div style="position:absolute;left:70px;top:78px;z-index:7">${frase('#fff', C.claro, 100)}${frase2('#E4E8F0', C.verm)}</div>
  ${pino(440, 1250, C.azul, 'Você está aqui')}${pino(840, 940, C.verm, 'Aprovação')}
  ${inicio(60, 970, 220)}<div class="balao" style="left:270px;top:1000px"><span class="mao">Fiz 10 questões<br>e errei 8 😅</span><i style="position:absolute;left:-12px;top:52px;width:30px;height:30px;background:#fff;transform:rotate(45deg)"></i></div>
  ${fim(680, 450, 330)}
  <div class="perfil" style="right:60px;top:60px;color:rgba(255,255,255,.7)">@liberofilho</div></div>`;

// 4 · Fase de jogo: barra de progresso do nível 1 ao "Zerou" (azul)
const v4 = () => `<div class="pg" style="background:linear-gradient(170deg,${C.azul},${C.azul2})">
  <div style="position:absolute;left:70px;top:76px;z-index:7">${frase('#fff', C.ouro, 104)}${frase2('#fff', C.navy)}</div>
  <div style="position:absolute;left:70px;right:70px;top:640px;z-index:3">
    <div style="display:flex;justify-content:space-between;font:800 20px 'Schibsted Grotesk';letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.85)"><span>Fase 1 · 2/10 acertos</span><span style="color:${C.ouro}">Fase final · OAB ★</span></div>
    <div style="margin-top:14px;height:34px;border-radius:99px;background:rgba(18,26,39,.45);border:3px solid rgba(255,255,255,.5);overflow:hidden;position:relative">
      <div style="position:absolute;inset:0;width:100%;background:repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 2px,transparent 2px 94px)"></div>
      <div style="height:100%;width:14%;background:linear-gradient(90deg,${C.ouro},#FFE08A);border-radius:99px"></div></div>
    <div style="display:flex;justify-content:space-between;margin-top:10px;font:800 18px 'Schibsted Grotesk';color:rgba(255,255,255,.6)">${['1', '', '', '', '', '', '', '', '', '★'].map(x => `<span style="width:20px;text-align:center">${x}</span>`).join('')}</div></div>
  ${inicio(60, 880, 260)}<div class="balao" style="left:250px;top:780px"><span class="mao">Fiz 10 questões<br>e errei 8 😅</span><i style="position:absolute;left:50px;bottom:-12px;width:30px;height:30px;background:#fff;transform:rotate(45deg)"></i></div>
  ${fim(620, 800, 420)}
  <div style="position:absolute;right:70px;top:760px;z-index:7;font:900 46px 'Big Shoulders Display';color:${C.ouro};text-transform:uppercase;letter-spacing:.04em">Missão cumprida</div>
  <div class="perfil" style="left:70px;bottom:40px;color:rgba(255,255,255,.8)">@liberofilho</div></div>`;

// 5 · Montanha com bandeira no topo (navy → azul)
const v5 = () => `<div class="pg" style="background:linear-gradient(180deg,${C.navy2} 0%,#1d3566 55%,${C.azul2} 100%)">
  ${[...Array(40)].map((_, i) => `<i style="position:absolute;left:${(i * 137) % 1060}px;top:${(i * 89) % 520 + 300}px;width:${i % 5 ? 3 : 5}px;height:${i % 5 ? 3 : 5}px;border-radius:50%;background:#fff;opacity:${.25 + (i % 4) * .15}"></i>`).join('')}
  <svg width="1080" height="1350" style="position:absolute;inset:0">
    <path d="M-40 1350 L 520 760 L 640 860 L 820 640 L 1120 1350 Z" fill="${C.azul}"/>
    <path d="M820 640 L 760 712 L 800 700 L 830 730 L 860 700 L 892 760 Z" fill="#fff" opacity=".9"/>
    <path d="M-40 1350 L 300 1010 L 520 1350 Z" fill="#0A46C2" opacity=".8"/>
    <path d="M120 1300 C 300 1220, 380 1120, 520 1060 S 700 960, 780 760" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 26" opacity=".85"/>
    <line x1="958" y1="560" x2="958" y2="440" stroke="#fff" stroke-width="6"/><path d="M958 442 L 1040 466 L 958 492 Z" fill="${C.verm}"/></svg>
  <div style="position:absolute;left:70px;top:76px;z-index:7">${frase('#fff', C.claro, 104)}${frase2('#E4E8F0', C.verm)}</div>
  ${inicio(50, 1010, 210)}<div class="balao" style="left:240px;top:1000px"><span class="mao">Fiz 10 questões<br>e errei 8 😅</span><i style="position:absolute;left:-12px;top:52px;width:30px;height:30px;background:#fff;transform:rotate(45deg)"></i></div>
  ${fim(650, 330, 320)}
  <div class="perfil" style="right:60px;bottom:40px;color:#fff">@liberofilho</div></div>`;

const P = [['v1-trilha', v1], ['v2-escada', v2], ['v3-mapa', v3], ['v4-jogo', v4], ['v5-montanha', v5]];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const [nome, fn] of P) {
  if (process.argv[2] && !nome.startsWith(process.argv[2])) continue;
  const arq = path.join(root, 'build', nome + '.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn()}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.locator('.pg').screenshot({ path: path.join(OUT, nome + '.png') });
  console.log('✓', nome);
}
await browser.close();
