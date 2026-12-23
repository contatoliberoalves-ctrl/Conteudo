// Monta o PDF de proposta (A4 horizontal) com as variações de site de um cliente.
// Uso: node modelos-advocacia/tools/proposta.mjs <pasta do cliente> [--sem-captura]
// A pasta tem v1.html…vN.html, meta.json (variações) e resumo.json (briefing). Saída: <pasta>/<slug>-proposta.pdf
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');

const aqui = path.dirname(new URL(import.meta.url).pathname);
const dir = path.resolve(process.argv[2]);
const semCaptura = process.argv.includes('--sem-captura');
const meta = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8'));
const R = JSON.parse(fs.readFileSync(path.join(dir, 'resumo.json'), 'utf8'));
const caps = path.join(dir, 'caps');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- capturas (site inteiro, computador e celular) e fatias em colunas ----------
if (!semCaptura) execFileSync('node', [path.join(aqui, 'capturar.mjs'), dir, ...meta.variacoes.map(v => v.arquivo)], { stdio: 'inherit' });
const COL = { d: { larg: 126, alt: 156, porPag: 2, max: 10, base: 1440 }, m: { larg: 40, alt: 154, porPag: 6, max: 18, base: 390 } };
const fatias = meta.variacoes.map(v => {
  const nome = path.basename(v.arquivo, '.html'), o = {};
  for (const t of ['d', 'm']) o[t] = JSON.parse(execFileSync('python3', [path.join(aqui, 'fatiar.py'), caps, nome, t, String(COL[t].alt / COL[t].larg * COL[t].base), String(COL[t].max), String(COL[t].porPag)]).toString());
  return o;
});
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const b = await chromium.launch({ proxy: proxy ? { server: proxy } : undefined });

// ---------- páginas ----------
const img = nome => 'file://' + path.join(caps, nome);
const claro = hex => { const c = hex.replace('#', ''); const [r, g, bl] = [0, 2, 4].map(k => parseInt(c.slice(k, k + 2), 16)); return (r * 299 + g * 587 + bl * 114) / 1000 > 150; };
const sw = (cores, g = false) => `<div class="sw${g ? ' g' : ''}">${cores.map(c => `<div class="c"><i style="background:${c.hex}${claro(c.hex) ? ';box-shadow:inset 0 0 0 .25mm #d9d2c2' : ''}"></i><b>${esc(c.nome)}</b><span>${esc(c.hex.toUpperCase())}</span></div>`).join('')}</div>`;
const logo = (esc_ = false) => `<div class="logo${esc_ ? ' esc' : ''}"><span class="p">p<i>▸</i></span><span class="lt">PRATFLIX<small>A advocacia na prática</small></span></div>`;
const janela = (src, cls = '') => `<div class="jan ${cls}"><div class="bar"><i></i><i></i><i></i><span>${esc(R.dominio || '')}</span></div><img src="${src}"></div>`;
const fone = src => `<div class="fone"><img src="${src}"></div>`;
const N = meta.variacoes.length;
const grupos = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));
const porPagM = n => Math.ceil(n / Math.ceil(n / COL.m.porPag));   // celular: colunas repartidas por igual entre as páginas
const total = 2 + fatias.reduce((t, f) => t + 1 + Math.ceil(f.d.fatias.length / COL.d.porPag) + Math.ceil(f.m.fatias.length / COL.m.porPag), 0) + 1;
let pg = 1;
const pe = () => `<footer><span>Proposta de site · ${esc(R.nomeSite)}</span><span>${String(++pg).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span></footer>`;

const capa = `<section class="pg capa">
  <div class="topo">${logo()}<span class="data">${esc(R.data || '')}</span></div>
  <div class="meio">
    <div class="rot">Proposta de site</div>
    <h1>${N} direções<br>para <em>${esc(R.nomeSite)}</em></h1>
    <p>${esc(R.linha)}</p>
  </div>
  <div class="minis">${meta.variacoes.map((v, i) => `<figure><img src="${img(`v${i + 1}-d0.jpg`)}"><figcaption><b>${String(i + 1).padStart(2, '0')}</b>${esc(v.nome)}</figcaption></figure>`).join('')}</div>
</section>`;

const ouvimos = `<section class="pg ouv">
  <header><div><div class="rot">O ponto de partida</div><h2>O que ouvimos de você</h2></div>${logo(true)}</header>
  <div class="colunas">
    <div class="cards">${R.ouvimos.map(o => `<div class="card"><h4>${esc(o.t)}</h4><p>${esc(o.d)}</p></div>`).join('')}</div>
    <aside>
      <h4>${esc(R.tituloCores || 'Cores que você pediu')}</h4>${sw(R.cores, true)}
      <h4 class="mt">Como ler esta proposta</h4>
      <ol><li>Cada direção é um site completo, já com seus dados e textos escritos para você.</li><li>Todas respeitam o que você pediu e o que pediu para evitar. O que muda é o caminho visual.</li><li>Você escolhe uma, ou combina: as cores de uma com a estrutura de outra.</li></ol>
      <p class="nota">${esc(R.notaFotos || 'As fotos das telas são ilustrativas, do professor Líbero. No site publicado entram as suas.')}</p>
    </aside>
  </div>${pe()}
</section>`;

const paginasV = meta.variacoes.map((v, i) => {
  const n = String(i + 1).padStart(2, '0'), f = fatias[i];
  const gd = grupos(f.d.fatias, COL.d.porPag), gm = grupos(f.m.fatias, porPagM(f.m.fatias.length));
  const cab = (tit, k, q) => `<header><div><div class="rot">Direção ${n} · ${esc(v.nome)}</div><h2>${tit}${q > 1 ? ` <small>${k + 1} de ${q}</small>` : ''}</h2></div>${logo(true)}</header>`;
  return `<section class="pg dir">
  <div class="txt">
    <div class="num">Direção ${n}</div>
    <h2>${esc(v.nome)}</h2>
    <p class="conc">${esc(v.conceito)}</p>
    <h4>Por que para você</h4><p>${esc(v.porque)}</p>
    <h4>Cores</h4>${sw(v.cores)}
    <div class="duo"><div><h4>Letras</h4><p>${esc(v.fontes)}</p></div><div><h4>Movimento</h4><p>${esc(v.movimento)}</p></div></div>
  </div>
  <div class="tela">${janela(img(`v${i + 1}-d0.jpg`))}<div class="leg">Primeira tela, no computador</div></div>${pe()}
</section>` + gd.map((g, k) => `<section class="pg rolo">
  ${cab('O site inteiro, no computador', k, gd.length)}
  <div class="cols d">${g.map(x => `<div class="tira d"><img src="${img(x.arq)}"></div>`).join('')}</div>
  <div class="dica">${k === 0 ? 'Leia de cima para baixo, uma coluna depois da outra, como quem rola a página.' : 'Continuação da página.'}${k === gd.length - 1 && f.d.fatias.at(-1).fim < f.d.total - 4 ? ' O site continua além deste trecho.' : ''}</div>${pe()}
</section>`).join('') + gm.map((g, k) => `<section class="pg rolo">
  ${cab('O site inteiro, no celular', k, gm.length)}
  <div class="cols m">${g.map(x => `<div class="tira m"><img src="${img(x.arq)}"></div>`).join('')}</div>
  <div class="dica">${k === 0 ? 'A mesma página na tela do celular, de cima para baixo, uma coluna depois da outra.' : 'Continuação da página no celular.'}${k === gm.length - 1 && f.m.fatias.at(-1).fim < f.m.total - 4 ? ' O site continua além deste trecho.' : ''}</div>${pe()}
</section>`).join('');
}).join('');

const fim = `<section class="pg fim">
  <header><div><div class="rot">Lado a lado</div><h2>Qual delas é a sua?</h2></div>${logo(true)}</header>
  <div class="corpo"><div class="quatro">${meta.variacoes.map((v, i) => `<figure>${janela(img(`v${i + 1}-d0.jpg`))}<figcaption><b>${String(i + 1).padStart(2, '0')}</b><span>${esc(v.nome)}</span><em>${v.cores.slice(0, 5).map(c => `<i style="background:${c.hex}${claro(c.hex) ? ';box-shadow:inset 0 0 0 .2mm #cfc7b5' : ''}"></i>`).join('')}</em></figcaption></figure>`).join('')}</div>
  <div class="passos">
    <div><b>1</b><h4>Escolha a direção</h4><p>Responda com o número da que mais combina com você. Pode pedir mistura: as cores de uma, a estrutura de outra.</p></div>
    <div><b>2</b><h4>Envie o que falta</h4><p>${esc(R.pendencias)}</p></div>
    <div><b>3</b><h4>Ajustes e publicação</h4><p>${esc(R.publicacao || 'Com a direção escolhida, ajustamos textos e detalhes com você, colocamos suas fotos e publicamos no seu domínio.')}</p></div>
  </div></div>${pe()}
</section>`;

const css = `
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Manrope,sans-serif;color:#1b1a17;font-size:9.6pt;line-height:1.5}
.pg{width:297mm;height:210mm;position:relative;overflow:hidden;page-break-after:always;background:#F4F1EA;padding:13mm 15mm 14mm}
h1,h2{font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-.005em;line-height:.9}
h2{font-size:30pt}
h4{font:800 6.8pt Manrope;letter-spacing:.2em;text-transform:uppercase;color:#9A7B3A;margin:0 0 1.6mm}
.rot{font:800 7pt Manrope;letter-spacing:.26em;text-transform:uppercase;color:#9A7B3A;margin-bottom:2mm}
.logo{display:flex;align-items:center;gap:3mm}
.logo .p{width:10mm;height:10mm;border-radius:2.6mm;background:linear-gradient(135deg,#E3D6B4,#C9B88E);display:grid;place-items:center;font:800 21pt/1 Manrope;letter-spacing:-.06em;color:#121212;padding:0 0 1.4mm .6mm}
.logo .p i{font-style:normal;font-size:.42em;vertical-align:.32em;margin-left:.3mm}
.logo .lt{font:800 9pt Manrope;letter-spacing:.3em;color:#EDEAE3;line-height:1.25}
.logo .lt small{display:block;font:600 5.6pt Manrope;letter-spacing:.24em;text-transform:uppercase;color:#C9B88E}
.logo.esc .p{background:#121212;color:#E3D6B4}.logo.esc .lt{color:#121212}.logo.esc .lt small{color:#9A7B3A}
header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6mm}
footer{position:absolute;left:15mm;right:15mm;bottom:6mm;display:flex;justify-content:space-between;font:700 6.4pt Manrope;letter-spacing:.16em;text-transform:uppercase;color:#8c8778}
.jan{border-radius:2.4mm;overflow:hidden;background:#fff;box-shadow:0 0 0 .25mm rgba(18,18,18,.14),0 5mm 12mm -4mm rgba(18,18,18,.3)}
.jan .bar{height:5mm;background:#E9E4D8;display:flex;align-items:center;gap:1.2mm;padding:0 2.4mm;position:relative}
.jan .bar i{width:1.6mm;height:1.6mm;border-radius:50%;background:#c9c2b0}
.jan .bar span{position:absolute;left:50%;transform:translateX(-50%);font:600 5.4pt Manrope;color:#8c8778;letter-spacing:.04em}
.jan img{display:block;width:100%}
.fone{width:40mm;border-radius:5.5mm;padding:1.5mm;background:#121212;box-shadow:0 5mm 12mm -4mm rgba(18,18,18,.4)}
.fone img{display:block;width:100%;border-radius:4.2mm}
.leg{font:700 6.2pt Manrope;letter-spacing:.18em;text-transform:uppercase;color:#8c8778;margin-top:3mm}
.sw{display:flex;gap:2.6mm;flex-wrap:wrap}
.sw .c{width:16.5mm}.sw i{display:block;height:11mm;border-radius:1.6mm;margin-bottom:1.3mm}
.sw b{display:block;font:700 6.2pt/1.25 Manrope}.sw span{font:600 5.6pt Manrope;color:#8c8778;letter-spacing:.05em}
.sw.g .c{width:19mm}.sw.g i{height:15mm}

.capa{background:radial-gradient(110% 80% at 100% 0%,#2a271f 0%,#121212 60%);color:#EDEAE3;padding:14mm 16mm}
.capa .topo{display:flex;justify-content:space-between;align-items:center}
.capa .data{font:700 7pt Manrope;letter-spacing:.24em;text-transform:uppercase;color:#C9B88E}
.capa .meio{margin-top:17mm}
.capa .rot{color:#E3D6B4;font-size:8pt}
.capa h1{font-size:62pt;color:#fff;margin-top:2mm}
.capa h1 em{font-style:normal;color:#E3D6B4}
.capa .meio p{font:600 12pt Manrope;color:#bdb7a8;margin-top:6mm}
.capa .minis{position:absolute;left:16mm;right:16mm;bottom:13mm;display:grid;grid-template-columns:repeat(4,1fr);gap:5mm}
.capa figure img{display:block;width:100%;border-radius:1.8mm;box-shadow:0 0 0 .25mm rgba(227,214,180,.28)}
.capa figcaption{font:700 7pt Manrope;letter-spacing:.06em;color:#EDEAE3;margin-top:2.4mm;display:flex;gap:2mm}
.capa figcaption b{color:#E3D6B4}

.ouv .colunas{display:grid;grid-template-columns:1fr 84mm;gap:9mm}
.ouv .cards{display:grid;grid-template-columns:1fr 1fr;gap:4mm;align-content:start}
.ouv .card{background:#fff;border:.25mm solid #e3ddcf;border-radius:2.6mm;padding:5.6mm 6mm 6mm}
.ouv .card p{font-size:10pt;line-height:1.45}
.ouv aside{background:#121212;color:#EDEAE3;border-radius:3.4mm;padding:6mm;align-self:start}
.ouv aside h4{color:#E3D6B4}.ouv aside .mt{margin-top:6mm}
.ouv aside .sw b{color:#EDEAE3}.ouv aside .sw span{color:#a39d8d}
.ouv aside ol{padding-left:4.4mm;font-size:8.4pt;line-height:1.45;color:#d9d4c7}
.ouv aside li{margin-bottom:1.6mm}.ouv aside li::marker{color:#E3D6B4;font-weight:800}
.ouv .nota{margin-top:4mm;padding-top:4mm;border-top:.25mm solid #3a372f;font-size:7.6pt;color:#a39d8d}

.dir{display:grid;grid-template-columns:82mm 1fr;gap:10mm;align-items:center;padding-top:12mm}
.dir .num{font:800 7.4pt Manrope;letter-spacing:.26em;text-transform:uppercase;color:#fff;background:#121212;display:inline-block;padding:1.5mm 3mm;border-radius:1.2mm}
.dir h2{font-size:30pt;margin:4mm 0 4mm}
.dir .conc{font-size:10pt;line-height:1.5;margin-bottom:4.6mm}
.dir .txt>p{margin-bottom:4.6mm;font-size:9pt}
.dir .sw{margin-bottom:4.6mm}
.dir .sw{gap:2mm;flex-wrap:nowrap}.dir .sw .c{width:11.6mm;flex:none}.dir .sw i{height:9mm}.dir .sw b{font-size:5.6pt}.dir .sw span{font-size:5.2pt}
.dir .duo{display:grid;grid-template-columns:1fr 1.25fr;gap:5mm}.dir .duo p{font-size:8.2pt;line-height:1.4}
.dir .tela .leg{text-align:right}

.rolo header{margin-bottom:4.5mm}.rolo h2{font-size:22pt}.rolo h2 small{font:700 8pt Manrope;letter-spacing:.14em;color:#8c8778;margin-left:2mm;vertical-align:middle}
.cols{display:flex;align-items:flex-start;justify-content:center}
.cols.d{gap:9mm}.cols.m{gap:5.2mm}
.tira{flex:none;overflow:hidden;background:#fff}
.tira img{display:block;width:100%}
.tira.d{width:126mm;border-radius:1.6mm;outline:.25mm solid rgba(18,18,18,.16)}
.tira.m{width:40mm;border-radius:3.2mm;outline:.9mm solid #121212}
.dica{position:absolute;left:15mm;bottom:10.5mm;font:600 6.6pt Manrope;color:#8c8778}
.fim .corpo{display:grid;grid-template-columns:158mm 1fr;gap:10mm;align-items:start}
.fim .quatro{display:grid;grid-template-columns:1fr 1fr;gap:6mm 5mm}
.fim figcaption{display:flex;align-items:center;gap:2mm;margin-top:3mm;font:800 8pt Manrope}
.fim figcaption b{background:#121212;color:#E3D6B4;border-radius:1mm;padding:.6mm 1.8mm;font-size:7pt}
.fim figcaption em{margin-left:auto;display:flex;gap:.8mm}.fim figcaption em i{width:3.2mm;height:3.2mm;border-radius:50%}
.fim .passos{display:grid;gap:4mm}
.fim .passos>div{background:#fff;border:.25mm solid #e3ddcf;border-radius:2.6mm;padding:5mm 5.4mm;position:relative}
.fim .passos b{font:900 26pt/1 'Big Shoulders Display';color:#C9B88E;position:absolute;right:5mm;top:3.6mm}
.fim .passos h4{color:#121212;font-size:7.6pt;margin-bottom:2mm}.fim .passos p{font-size:9.2pt;line-height:1.45;padding-right:9mm}
`;
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet"><style>${css}</style></head><body>${capa}${ouvimos}${paginasV}${fim}</body></html>`;
fs.writeFileSync(path.join(dir, 'proposta.html'), html);
const ctx = await b.newContext({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 2.4, ignoreHTTPSErrors: true });
const p = await ctx.newPage();
await p.goto('file://' + path.join(dir, 'proposta.html'), { waitUntil: 'networkidle', timeout: 90000 });
await p.evaluate(() => document.fonts.ready);
// cada página vira uma imagem: o PDF abre igual em qualquer leitor (sem sombras ou transparências para o leitor interpretar)
await p.addStyleTag({ content: 'body{margin:0}.pg{width:1123px!important;height:794px!important;display:none}.pg.vez{display:block}.pg.dir.vez{display:grid}' });
const nPg = await p.locator('.pg').count();
const pasta = path.join(dir, 'paginas'); fs.rmSync(pasta, { recursive: true, force: true }); fs.mkdirSync(pasta);
const jpgs = [];
for (let i = 0; i < nPg; i++) {
  await p.evaluate(i => document.querySelectorAll('.pg').forEach((e, k) => e.classList.toggle('vez', k === i)), i);
  await p.waitForTimeout(120);
  const f = path.join(pasta, `p${String(i + 1).padStart(2, '0')}.jpg`);
  await p.screenshot({ path: f, type: 'jpeg', quality: 90, clip: { x: 0, y: 0, width: 1123, height: 794 } });
  jpgs.push(f);
}
await b.close();
if (nPg !== total) console.log(`!! total de páginas previsto ${total}, gerado ${nPg}`);
const saida = path.join(dir, `${R.slug}-proposta.pdf`);
execFileSync('python3', ['-c', 'import img2pdf,sys; open(sys.argv[1],"wb").write(img2pdf.convert(sys.argv[2:], layout_fun=img2pdf.get_layout_fun((img2pdf.mm_to_pt(297), img2pdf.mm_to_pt(210)))))', saida, ...jpgs]);
console.log('PDF:', saida, nPg + ' páginas', (fs.statSync(saida).size / 1e6).toFixed(1) + ' MB');
