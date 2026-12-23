// Captura um site de cima a baixo, como a pessoa vê ao rolar, no computador (1440) e no celular (390).
// Uso: node modelos-advocacia/tools/capturar.mjs <pasta> [v1.html v2.html ...]
// Saída em <pasta>/caps/: <nome>-d0.jpg e -m0.jpg (primeira tela), <nome>-d-full.png e -m-full.png (site inteiro),
// e, com --ladrilhos, <nome>-d-t01.jpg… e -m-t01.jpg… (pedaços para revisão a olho).
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');

const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const ladrilhos = process.argv.includes('--ladrilhos');
const dir = path.resolve(args[0]);
const arquivos = args.length > 1 ? args.slice(1) : fs.readdirSync(dir).filter(f => /^v\d+\.html$/.test(f)).sort();
const caps = path.join(dir, 'caps');
fs.mkdirSync(caps, { recursive: true });
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const b = await chromium.launch({ proxy: proxy ? { server: proxy } : undefined });

for (const arq of arquivos) {
  const nome = path.basename(arq, '.html');
  for (const [tag, w, h, dsf] of [['d', 1440, 900, 1.5], ['m', 390, 844, 2]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, ignoreHTTPSErrors: true, isMobile: tag === 'm', hasTouch: tag === 'm' });
    const p = await ctx.newPage();
    const erros = [];
    p.on('pageerror', e => erros.push('JS: ' + e.message));
    p.on('requestfailed', r => erros.push('falhou: ' + r.url().slice(0, 100)));
    await p.goto('file://' + path.join(dir, arq), { waitUntil: 'networkidle', timeout: 60000 }).catch(e => erros.push('goto: ' + e.message));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(3500);
    // primeira tela, exatamente como abre (em alta, num contexto próprio no caso do computador)
    if (tag === 'm') await p.screenshot({ path: path.join(caps, `${nome}-m0.jpg`), type: 'jpeg', quality: 92 });
    // passa pela página toda para disparar entradas e imagens
    await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 250) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 120)); } scrollTo({ top: 0, behavior: 'instant' }); });
    // para a costura: elementos "sticky" pequenos (cartões laterais, menus flutuantes) voltam ao fluxo, senão repetem a cada quadro;
    // e uma película transparente por cima impede que o mouse parado acione hover
    await p.evaluate(h => {
      document.documentElement.classList.add('captura');   // o site pode ter regras html.captura para a versão impressa (ex.: seções presas à rolagem)
      for (const e of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(e); if (cs.position !== 'sticky') continue;
        const r = e.getBoundingClientRect();
        const barraTopo = parseFloat(cs.top) <= 2 && r.height < 190 && r.width > innerWidth * .5;
        if (!barraTopo && r.height < h * .8) { e.style.setProperty('position', 'relative', 'important'); e.style.setProperty('top', 'auto', 'important'); }
      }
      const v = document.createElement('div'); v.id = '__pelicula'; v.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:transparent';
      document.body.appendChild(v);
    }, h);
    await p.waitForTimeout(1200);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    const d = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, quebradas: [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src')) }));
    if (d.sw > d.cw + 1) erros.push(`ROLAGEM HORIZONTAL (${d.sw} > ${d.cw})`);
    if (d.quebradas.length) erros.push('IMAGENS QUEBRADAS: ' + d.quebradas.join(', '));
    const quadros = [];
    for (let k = 0, y = 0; ; k++) {
      const alvo = Math.min(y, Math.max(0, H - h));
      await p.evaluate(async ([alvo, k, h]) => {
        scrollTo({ top: alvo, behavior: 'instant' });
        await new Promise(r => setTimeout(r, 60));
        // barras fixas e botões flutuantes: só no primeiro quadro (barra do topo); depois saem para não repetir
        for (const e of document.querySelectorAll('body *')) {
          if (e.id === '__pelicula') continue;
          const cs = getComputedStyle(e); if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
          const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
          const barraTopo = r.top <= 2 && r.height < 190 && r.width > innerWidth * .5;
          const fixo = cs.position === 'fixed';
          let esconder = false;
          if (fixo) esconder = k > 0 || !barraTopo;            // flutuantes somem sempre; barra do topo só aparece no 1º quadro
          else if (barraTopo && r.height < 190) esconder = k > 0; // cabeçalho sticky
          if (fixo && r.height > h * .8 && r.width > innerWidth * .8) esconder = false; // fundos de página inteira
          if (esconder) e.style.setProperty('visibility', 'hidden', 'important');
        }
      }, [alvo, k, h]);
      await p.waitForTimeout(k === 0 ? 600 : 1300);
      const f = path.join(caps, `_q-${nome}-${tag}-${String(k).padStart(2, '0')}.png`);
      await p.screenshot({ path: f });
      quadros.push({ f, y: alvo });
      if (alvo >= H - h) break;
      y += h;
    }
    fs.writeFileSync(path.join(caps, `_q-${nome}-${tag}.json`), JSON.stringify({ quadros, H, h, w, dsf }));
    await ctx.close();
    console.log(`[${nome} ${tag}] altura ${H}px, ${quadros.length} quadros` + (erros.length ? '\n   !! ' + [...new Set(erros)].join('\n   !! ') : ''));
  }
  // primeira tela do computador em alta
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, ignoreHTTPSErrors: true });
  const p = await ctx.newPage();
  await p.goto('file://' + path.join(dir, arq), { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(3800);
  await p.screenshot({ path: path.join(caps, `${nome}-d0.jpg`), type: 'jpeg', quality: 92 });
  await ctx.close();
  execFileSync('python3', [path.join(path.dirname(new URL(import.meta.url).pathname), 'costurar.py'), caps, nome, ladrilhos ? '1' : '0'], { stdio: 'inherit' });
}
await b.close();
