// Base comum dos criativos de tráfego de Natal da Gran Dooces (panetones e Torta Marlene).
// Cada script (a.mjs, b.mjs, c.mjs…) exporta uma lista de criativos e chama render().
// Fotos em ../fotos-natal/ (fora do git: repo público). Saída em ../saida/ads-natal/<grupo>/.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node a.mjs [id]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
export const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../../moldes/treino-de-pecas/package.json'))('playwright');

// Identidade: vinho, dourado, rosé e creme (marca); verde e vermelho de Natal como apoio.
export const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#C9A050', rose: '#FBF1F1', cr: '#FAF3EA', choc: '#3B1F14', tx: '#2A1216', ve: '#0E4A2F', vm: '#B3141E', pist: '#9DB36A' };
export const WHATS = '(87) 99975-0430', INSTA = '@grandooces';
// Fatos (não inventar outros): preços e descrições enviados pelo cliente.
export const P = {
  choco: { nome: 'Chocotone Recheado', peso: '650 g', preco: '119,99', obs: 'Ninho, Kinder ou Ninho c/ Nutella: R$ 129,99' },
  dubai: { nome: 'Panetone Dubai', peso: '650 g', preco: '129,99', txt: 'chocolate, grãos e recheio de pistache' },
  pist: { nome: 'Panetone de Pistache', peso: '650 g', preco: '139,99', txt: 'cobertura, recheio e grãos de pistache' },
  mini: { nome: 'Mini Panetone', peso: '150 g', preco: '29,99', obs: 'pistache: R$ 39,99' },
  torta: { nome: 'Torta Marlene', peso: '2 kg', preco: '209,00', txt: 'torta gelada de chocolate, não leva trigo' },
};
// Fotos reais (caminho relativo a fotos-natal/).
export const FOTO = {
  // panetone com a caixa de presente
  caixaBranca: 'ensaio/044.jpg', caixaBranca2: 'ensaio/047.jpg', caixaVermelha: 'ensaio/083.jpg', caixaVermelha2: 'ensaio/086.jpg',
  caixaPist: 'ensaio/089.jpg', caixaLarga: 'ensaio/092.jpg', caixaLarga2: 'ensaio/105.jpg', caixaJanela: 'ensaio/101.jpg',
  // panetone sozinho
  pistache: 'ensaio/001.jpg', pistache2: 'ensaio/008.jpg', pistacheClose: 'cardapio-insta/pistache-close.webp',
  chocotone: 'ensaio/033.jpg', chocotone2: 'cardapio-insta/chocotone.webp', dubai: 'ensaio/026.jpg', dubai2: 'cardapio-insta/dubai.webp', simples: 'ensaio/003.jpg',
  // recortes PNG sem fundo
  recPist: 'recortes/008.png', recChoc: 'recortes/020.png', recDubai: 'recortes/026.png', recPist2: 'recortes/056.png',
  // panetone aberto (recheio escorrendo)
  abertoChoc: 'ensaio/113.jpg', abertoChoc2: 'ensaio/110.jpg', abertoChoc3: 'ensaio/108.jpg', abertoMaos: 'ensaio/121.jpg', abertoMaos2: 'ensaio/124.jpg',
  abertoPist: 'ensaio/117.jpg', abertoPist2: 'ensaio/119.jpg', recheio: 'cardapio-insta/recheio-close.webp',
  // fatias (prints do cliente: qualidade média, usar em tamanho moderado)
  // Torta Marlene (pote transparente quadrado sobre sousplat vermelho; 1300×1950)
  // tortaFrente: de cima/frente, com o 'Feliz Natal' vermelho atrás. tortaLado: lateral, mostra as camadas, fundo com luzes.
  tortaFrente: 'torta/torta-frente.jpg', tortaLado: 'torta/torta-lado.jpg',
  // Fotos novas enviadas pelo cliente (20/12)
  tortaHD: 'novas/torta-hd.jpg', // torta de 3/4 no sousplat, urso e festão; 2000×1333 (paisagem), a melhor da torta
  tortaMacro: 'novas/torta-macro.jpg', // macro do granulado da torta, fundo desfocado; 2000×1333
  pistAberto1: 'novas/pistache-aberto-1.jpg', pistAberto2: 'novas/pistache-aberto-2.jpg', // pistache aberto nas mãos, creme escorrendo (corpo de vestido preto, sem rosto); 1025×1535
  panetoneArvore: 'novas/panetone-arvore.jpg', // chocotone na mão diante de árvore de Natal iluminada (noite, praça); 1336×2000
  chocAbertoMaos: 'novas/choc-aberto-maos.jpg', // chocotone rasgado nas mãos, fundo preto; 2000×1336
  miniConfete: 'novas/mini-confete.jpg', // mini panetone com confeito vermelho/verde na mão, luzes; 1336×2000 (sabor não confirmado)
  // Mini panetone 150 g (ensaio)
  miniChoc: 'ensaio/039.jpg', // mini de chocolate com ursinho, paisagem 2000×1336
  miniJanela: 'ensaio/101.jpg', // mini na caixinha com janela "Feliz Natal", vertical 1336×2000
  miniCaixa: 'ensaio/104.jpg', miniCaixa2: 'ensaio/107.jpg', // mini de chocolate ao lado da caixa carrossel, paisagem
  // Brinde Mini Jesus (bonequinho)
  jesusPist: 'ensaio/066.jpg', // mini Jesus em primeiro plano, panetone de pistache desfocado atrás, vertical
  jesus: 'ensaio/133.jpg', // mini Jesus sentado na beira de um móvel, árvore ao fundo, vertical
  chaveiro: 'novas/chaveiro-brinde.jpg', // exemplo de brinde personalizado: chaveiro 3D com a marca de um cliente (na mão), 1500×2000
  fatiaPist: 'feira/pistache-print.jpg', fatiaDrizzle: 'feira/drizzle-print.jpg',
};
export const U = f => 'file://' + path.join(root, '..', 'fotos-natal', f);
export const bg = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;
export const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..900,100;1,9..144,300..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&family=Anton&family=Bebas+Neue&family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Caveat:wght@600;700&family=Archivo+Black&family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}
.pg{position:relative;overflow:hidden}.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}
.caps{text-transform:uppercase;letter-spacing:.18em;font-weight:700}</style>`;
// Marca oficial: "Gran Dooces" em Fraunces + "CONFEITARIA" espaçado.
export const marca = (cor, s = 34) => `<div style="text-align:center;line-height:1;color:${cor}"><div class="f" style="font-weight:800;font-size:${s}px">Gran Dooces</div><div class="caps" style="font-size:${s * .3}px;letter-spacing:.42em;margin-top:5px;margin-right:-.42em">Confeitaria</div></div>`;
export const zap = (cor, s = 34) => `<svg viewBox="0 0 24 24" style="width:${s}px;height:${s}px;flex:none" fill="${cor}"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>`;
// Pílula de pedido pelo WhatsApp.
export const pedido = (fundo = C.ou, cor = C.vi3, rot = 'Encomende pelo WhatsApp') => `<div style="display:inline-flex;align-items:center;gap:16px;background:${fundo};color:${cor};border-radius:99px;padding:16px 34px 16px 24px">${zap(cor)}<div style="line-height:1.1"><div class="caps" style="font-size:14px">${rot}</div><div class="f" style="font-weight:800;font-size:34px">${WHATS}</div></div></div>`;
export const rs = (v, s = 1) => `<span style="white-space:nowrap"><small style="font-size:${.5 * s}em;margin-right:.12em">R$</small>${v}</span>`;

// Renderiza cada criativo em feed (1080×1350) e stories (1080×1920).
// itens: [{ id, fn(w, h, st) → html }]. No stories, deixar livres ~230 px em cima e ~300 px embaixo.
export async function render(grupo, itens) {
  const OUT = path.join(root, '..', 'saida', 'ads-natal', grupo); fs.mkdirSync(OUT, { recursive: true });
  const BUILD = path.join(root, '..', 'build', 'ads-natal'); fs.mkdirSync(BUILD, { recursive: true });
  const only = process.argv[2];
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
  for (const it of itens) {
    if (only && only !== it.id) continue;
    for (const [fmt, w, h] of [['feed', 1080, 1350], ['stories', 1080, 1920]]) {
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      const arq = path.join(BUILD, `${grupo}-${it.id}-${fmt}.html`);
      fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${it.fn(w, h, h > 1400)}</body></html>`);
      await page.goto('file://' + arq, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const fora = await page.evaluate(([W, H]) => [...document.querySelectorAll('.pg *')].filter(e => { if (e.children.length || !e.textContent.trim()) return false; const r = e.getBoundingClientRect(); return r.right > W - 20 || r.left < 20 || r.bottom > H - 16 || r.top < 16; }).map(e => e.textContent.trim().slice(0, 28)), [w, h]);
      if (fora.length) console.log('⚠ perto da borda:', it.id, fmt, fora.join(' | '));
      await page.locator('.pg').first().screenshot({ path: path.join(OUT, `${it.id}-${fmt}.png`) });
      await page.close();
    }
    console.log('✓', grupo, it.id);
  }
  await browser.close();
}
