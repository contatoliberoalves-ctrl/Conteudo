// Gran Dooces · Apresentação "Natal Corporativo" (PDF 16:9, 1920×1080) para empresas de Petrolina e Juazeiro.
// Só fotos reais da Gran Dooces (fotos-natal/, fora do git). Produtos, pesos e preços: cardápio enviado em 02/12/2026.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-corporativo.mjs
// Saída: saida/natal-corporativo/Gran-Dooces-Natal-Corporativo-2026.pdf e PNGs das páginas.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'natal-corporativo'), BUILD = path.join(root, 'build', 'corp');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(BUILD, { recursive: true });

// ---------- conteúdo ----------
const ANO = 2026;
const PRAZO = process.env.PRAZO || '[data]';
const WHATS = '(87) 99975-0430', INSTA = '@grandooces';
const URL_WA = 'https://wa.me/5587999750430?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20de%20panetones%20para%20a%20minha%20empresa';
const URL_IG = 'https://instagram.com/grandooces';
const PROD = [
  ['Chocotone Recheado', '650 g', 'Chocolate Nobre, Ninho, Kinder ou Ninho com Nutella', 'R$ 119,99 a R$ 129,99'],
  ['Panetone Dubai', '650 g', 'Chocolate com recheio e grãos de pistache', 'R$ 129,99'],
  ['Panetone de Pistache', '650 g', 'Cobertura, recheio e grãos de pistache', 'R$ 139,99'],
  ['Mini Panetone', '130 g', 'Os mesmos recheios, em tamanho individual', 'R$ 29,99 a R$ 39,99'],
];

// ---------- fotos reduzidas (PDF leve) ----------
const FOTOS = ['pan-chocolate-urso', 'pan-pistache-close', 'mini-caixa-close', 'recheio-close', 'pan-chocolate-caixa', 'gotas-corte', 'recheio'];
execFileSync('python3', ['-c', `
from PIL import Image, ImageOps
import sys
for n in sys.argv[2:]:
    im = ImageOps.exif_transpose(Image.open(f'{sys.argv[1]}/fotos-natal/{n}.jpg')).convert('RGB')
    im.thumbnail((1500, 1500)); im.save(f'${BUILD}/{n}.jpg', quality=80, optimize=True, progressive=True)
`, root, ...FOTOS]);
const F = n => `url(file://${path.join(BUILD, n + '.jpg')})`;

const MAT = JSON.parse(execFileSync('python3', ['-c', `import qrcode,json
q=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,border=0);q.add_data(${JSON.stringify(URL_WA)});q.make(fit=True)
print(json.dumps([[1 if c else 0 for c in r] for r in q.get_matrix()]))`]).toString());
const qr = (px, cor) => { const n = MAT.length; let d = ''; MAT.forEach((r, y) => r.forEach((c, x) => { if (c) d += `M${x} ${y}h1v1h-1z`; })); return `<svg viewBox="0 0 ${n} ${n}" width="${px}" height="${px}" shape-rendering="crispEdges" style="display:block"><path d="${d}" fill="${cor}"/></svg>`; };

// ---------- identidade (kit de Natal aprovado: bordô, ouro e bege; Fraunces, DM Sans e Pinyon Script) ----------
const BO = '#5A1022', BE = '#3E0A17', OU = '#D8B66A', OC = '#EED9A4', CR = '#FBF3E6', TX = '#2A1A14';
const OUROG = 'linear-gradient(120deg,#a8813d 0%,#e9cf8e 35%,#fff0c8 48%,#c9a35b 62%,#9c7533 100%)';
const ouroTxt = `background:${OUROG};-webkit-background-clip:text;background-clip:text;color:transparent`;
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..900,100;1,9..144,300..900,100&family=DM+Sans:wght@300;400;500;700&family=Pinyon+Script&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;background:#111}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.s{font-family:'Pinyon Script',cursive;font-weight:400}
.pg{position:relative;width:1920px;height:1080px;overflow:hidden;page-break-after:always}a{text-decoration:none;color:inherit}
@page{size:1920px 1080px;margin:0}</style>`;
const gd = (px, cor, d = null) => `<span class="f" style="font-weight:800;font-size:${px}px;line-height:1.1;letter-spacing:-.04em;color:${cor}">G<i style="display:inline-block;padding:0 .16em 0 .04em;margin:0 -.16em 0 -.04em;font-weight:600;${d ? `color:${d}` : ouroTxt}">D</i></span>`;
const marca = (px, cor, sub = cor) => `<div style="display:inline-flex;flex-direction:column;align-items:center;line-height:1">
  <div class="f" style="font-weight:900;font-size:${px}px;letter-spacing:-.035em;color:${cor};white-space:nowrap">Gran Dooces</div>
  <div style="font-weight:700;font-size:${px * .17}px;letter-spacing:.42em;margin:${px * .2}px -.42em 0 0;color:${sub}">CONFEITARIA</div></div>`;
const estrela = (px, cor) => `<svg viewBox="0 0 24 24" style="width:${px}px;height:${px}px;flex:none"><path d="M12 2l1.9 7.1L21 12l-7.1 1.9L12 21l-1.9-7.1L3 12l7.1-1.9z" fill="${cor}"/></svg>`;
const fio = (w, cor = OU) => `<div style="display:flex;align-items:center;gap:14px;width:${w}px"><span style="flex:1;height:1px;background:${cor};opacity:.7"></span>${estrela(18, cor)}<span style="flex:1;height:1px;background:${cor};opacity:.7"></span></div>`;
const caps = (px, cor, esp = .32) => `font-weight:500;font-size:${px}px;letter-spacing:${esp}em;text-transform:uppercase;color:${cor}`;
const foto = (n, pos, css) => `<div style="position:absolute;${css};background:${F(n)} ${pos}/cover"></div>`;
const rodape = (cor = OU) => `<div style="position:absolute;left:96px;right:96px;bottom:44px;display:flex;justify-content:space-between;align-items:center;${caps(15, cor, .3)};opacity:.85">
  <span>Gran Dooces · Natal Corporativo ${ANO}</span><span>${INSTA}</span></div>`;

// ---------- páginas ----------
const P = [];
// 1. Capa
P.push(`<div class="pg" style="background:${BE}">
  ${foto('pan-chocolate-urso', 'center 40%', 'left:820px;top:0;right:0;bottom:0')}
  <div style="position:absolute;left:820px;top:0;width:260px;bottom:0;background:linear-gradient(90deg,${BE},rgba(62,10,23,0))"></div>
  <div style="position:absolute;left:0;top:0;width:880px;bottom:0;background:radial-gradient(ellipse at 40% 45%,#6c1428 0%,${BO} 45%,${BE} 100%)"></div>
  <div style="position:absolute;left:40px;top:40px;width:800px;bottom:40px;border:1.5px solid ${OU};opacity:.55"></div>
  <div style="position:absolute;left:0;top:0;width:880px;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${CR}">
    ${gd(120, CR)}
    <div style="margin-top:18px">${marca(64, CR, OU)}</div>
    <div style="margin:56px 0 34px">${fio(420)}</div>
    <div class="f" style="font-weight:400;font-size:84px;line-height:1.02;letter-spacing:-.02em">Panetones<br>Artesanais</div>
    <div class="s" style="font-size:96px;line-height:1.3;${ouroTxt};padding:0 30px;margin-top:6px">Natal Corporativo ${ANO}</div>
    <div style="${caps(18, OC, .34)};margin-top:30px">Presentes para equipes e clientes</div>
  </div></div>`);

// 2. Por que presentear
const motivos = [['Artesanal', 'Feito à mão, como em casa.'], ['Ingredientes selecionados', 'Recheio generoso até a última fatia.'], ['Embalagem caprichada', 'Embalagem de alto padrão inclusa.'], ['Pronto para presentear', 'É só entregar: chega pronto para encantar.']];
P.push(`<div class="pg" style="background:${CR}">
  ${foto('mini-caixa-close', 'center 55%', 'left:0;top:0;width:800px;bottom:0')}
  <div style="position:absolute;left:880px;right:110px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;color:${TX}">
    <div style="${caps(17, BO)}">Por que presentear com Gran Dooces</div>
    <div class="f" style="font-weight:400;font-size:70px;line-height:1.05;letter-spacing:-.02em;color:${BO};margin-top:22px">Um gesto que <i style="font-weight:400">fica</i><br>na memória.</div>
    <div style="font-size:25px;line-height:1.55;color:${TX};opacity:.85;margin-top:28px;max-width:860px">Um presente feito à mão mostra à sua equipe e aos seus clientes que eles foram lembrados com cuidado. E esse cuidado aproxima as pessoas da sua empresa.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:34px 50px;margin-top:56px">
      ${motivos.map(([t, d]) => `<div style="border-top:1.5px solid ${OU};padding-top:20px"><div style="display:flex;gap:12px;align-items:center">${estrela(20, OU)}<span class="f" style="font-weight:600;font-size:32px;color:${BO}">${t}</span></div>
        <div style="font-size:21px;line-height:1.45;color:${TX};opacity:.78;margin-top:10px">${d}</div></div>`).join('')}
    </div></div><div style="position:absolute;right:96px;bottom:44px;${caps(15, BO, .3)};opacity:.85">${INSTA}</div></div>`);

// 3. O panetone
P.push(`<div class="pg" style="background:${BE}">
  ${foto('recheio-close', 'center 45%', 'left:0;top:0;width:620px;bottom:0')}
  ${foto('pan-pistache-close', 'center 40%', 'left:632px;top:0;width:440px;height:534px')}
  ${foto('pan-chocolate-caixa', 'center 60%', 'left:632px;top:546px;width:440px;bottom:0')}
  <div style="position:absolute;left:1150px;right:90px;top:110px;color:${CR}">
    <div style="${caps(17, OU)}">O panetone</div>
    <div class="f" style="font-weight:400;font-size:66px;line-height:1.05;letter-spacing:-.02em;margin-top:20px">Recheado<br>até a <i>última fatia</i>.</div>
    <div style="margin-top:44px;display:flex;flex-direction:column">
      ${PROD.map(([n, p, d, v]) => `<div style="padding:18px 0;border-top:1px solid rgba(216,182,106,.45)">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:20px"><span class="f" style="font-weight:600;font-size:30px">${n} <span style="font-family:'DM Sans';font-weight:400;font-size:19px;color:${OC};letter-spacing:.1em">· ${p}</span></span>
        <span style="font-weight:500;font-size:22px;color:${OU};white-space:nowrap">${v}</span></div>
        <div style="font-size:19px;color:${CR};opacity:.72;margin-top:6px">${d}</div></div>`).join('')}
    </div>
    <div style="${caps(15, OC, .28)};margin-top:26px">Embalagem de alto padrão inclusa · preço unitário</div>
  </div></div>`);

// 4. Condições
const faixas = [['10', '10%'], ['40', '20%'], ['100', '25%']];
P.push(`<div class="pg" style="background:radial-gradient(ellipse at 50% 30%,#6c1428 0%,${BO} 50%,${BE} 100%)">
  <div style="position:absolute;left:0;right:0;top:110px;text-align:center;color:${CR}">
    <div style="${caps(17, OU)}">Condições para empresas</div>
    <div class="f" style="font-weight:400;font-size:74px;line-height:1.05;letter-spacing:-.02em;margin-top:22px">Quanto mais presentes, <i>maior o desconto</i>.</div>
  </div>
  <div style="position:absolute;left:190px;right:190px;top:400px;display:flex;gap:44px">
    ${faixas.map(([q, d], i) => `<div style="flex:1;height:400px;background:${i === 2 ? CR : 'rgba(251,243,230,.06)'};border:1.5px solid ${OU};position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;color:${i === 2 ? BO : CR}">
      <div style="position:absolute;inset:12px;border:1px solid ${OU};opacity:.5"></div>
      <div style="${caps(18, i === 2 ? BO : OC, .3)}">Acima de</div>
      <div class="f" style="font-weight:500;font-size:60px;line-height:1.1;margin-top:6px">${q} <span style="font-size:30px">panetones</span></div>
      <div style="width:70px;height:1.5px;background:${OU};margin:26px 0 18px"></div>
      <div class="f" style="font-weight:800;font-size:128px;line-height:1;${i === 2 ? `color:${BO}` : ouroTxt};padding:0 12px">${d}</div>
      <div style="${caps(18, i === 2 ? BO : OC, .3)};margin-top:12px">de desconto</div></div>`).join('')}
  </div>
  <div style="position:absolute;left:0;right:0;bottom:118px;display:flex;justify-content:center">
    <div style="display:flex;align-items:center;gap:18px;padding:18px 40px;border:1.5px solid ${OU};border-radius:60px;color:${CR};font-size:26px">${estrela(22, OU)}<span>Encomendas até <b style="color:${OC}">${PRAZO}</b> para entrega antes do Natal</span>${estrela(22, OU)}</div></div>
  ${rodape()}</div>`);

// 5. Outras delícias (sem fotos desses itens: página tipográfica)
const outras = [['Caixa de brownies recheados', 'Para completar o presente ou adoçar a confraternização.'], ['Torta Marlene', 'Chocolate sem trigo: uma verdadeira experiência.'], ['Torta de tapioca com leite condensado', 'Sabor, beleza e suculência.']];
P.push(`<div class="pg" style="background:${CR}">
  <div style="position:absolute;left:40px;top:40px;right:40px;bottom:40px;border:1.5px solid ${OU};opacity:.6"></div>
  <div style="position:absolute;left:0;right:0;top:120px;text-align:center">
    <div style="${caps(17, BO)}">Outras delícias de Natal</div>
    <div class="f" style="font-weight:400;font-size:72px;line-height:1.05;letter-spacing:-.02em;color:${BO};margin-top:22px">Para completar o presente<br>ou a <i>confraternização</i>.</div>
  </div>
  <div style="position:absolute;left:150px;right:150px;top:430px;display:flex;gap:40px">
    ${outras.map(([t, d], i) => `<div style="flex:1;text-align:center;padding:60px 40px 56px;background:#fff;border-top:4px solid ${BO};box-shadow:0 20px 50px rgba(90,16,34,.08)">
      ${i ? `<div style="${caps(14, OU, .3)};margin-bottom:14px">Torta magnífica de Natal</div>` : `<div style="${caps(14, OU, .3)};margin-bottom:14px">Presente</div>`}
      <div class="f" style="font-weight:600;font-size:42px;line-height:1.15;color:${BO}">${t}</div>
      <div style="margin:22px auto;width:60px;height:1.5px;background:${OU}"></div>
      <div style="font-size:25px;line-height:1.5;color:${TX};opacity:.8">${d}</div></div>`).join('')}
  </div>
  <div style="position:absolute;left:0;right:0;bottom:120px;text-align:center;font-size:28px;color:${TX}">E temos outros itens. <b style="color:${BO}">Mais informações pelo WhatsApp.</b></div>
  ${rodape(BO)}</div>`);

// 6. Contato
P.push(`<div class="pg" style="background:${BE}">
  ${foto('recheio', 'center 50%', 'left:1000px;top:0;right:0;bottom:0')}
  <div style="position:absolute;left:1000px;top:0;width:220px;bottom:0;background:linear-gradient(90deg,${BE},rgba(62,10,23,0))"></div>
  <div style="position:absolute;left:110px;top:0;width:860px;bottom:0;display:flex;flex-direction:column;justify-content:center;color:${CR}">
    ${gd(80, CR)}
    <div class="f" style="font-weight:400;font-size:76px;line-height:1.04;letter-spacing:-.02em;margin-top:30px">Faça seu pedido ou peça<br>um <i>orçamento</i> pelo WhatsApp</div>
    <div style="display:flex;align-items:center;gap:44px;margin-top:56px">
      <a href="${URL_WA}" style="display:block;background:${CR};padding:18px;border-radius:12px">${qr(190, BE)}</a>
      <div style="display:flex;flex-direction:column;gap:22px">
        <a href="${URL_WA}" style="display:flex;flex-direction:column"><span style="${caps(16, OU)}">WhatsApp</span><span class="f" style="font-weight:600;font-size:52px;color:${CR}">${WHATS}</span></a>
        <a href="${URL_IG}" style="display:flex;flex-direction:column"><span style="${caps(16, OU)}">Instagram</span><span class="f" style="font-weight:500;font-size:40px;color:${CR}">${INSTA}</span></a>
      </div></div>
    <div style="${caps(16, OC, .3)};margin-top:50px">Aponte a câmera para o código ou toque no número</div>
  </div></div>`);

const html = `<!doctype html><html lang="pt-BR"><head>${HEAD}</head><body>${P.join('\n')}</body></html>`;
const htmlPath = path.join(BUILD, 'natal-corporativo.html'); fs.writeFileSync(htmlPath, html);

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(500);
const pgs = await page.$$('.pg');
for (let i = 0; i < pgs.length; i++) await pgs[i].screenshot({ path: path.join(OUT, `pagina-${i + 1}.png`) });
const pdf = path.join(OUT, `Gran-Dooces-Natal-Corporativo-${ANO}.pdf`);
await page.pdf({ path: pdf, width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`✓ ${pgs.length} páginas · ${(fs.statSync(pdf).size / 1e6).toFixed(2)} MB → ${pdf}`);
