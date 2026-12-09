// Gran Dooces · Natal: posts que copiam os formatos que mais engajam em confeitaria (doc "30 posts de confeitaria
// e panetone que estão engajando", 06/12/2026): print de tweet, meme com frase no topo e foto embaixo,
// comparação lado a lado, foto + trocadilho e carrossel com o recheio só no final. Também gera as legendas
// em texto nativo do Instagram (PNG transparente) que vão por cima dos Reels.
// Fotos em fotos-natal/ (fora do git; frames/ são quadros tirados dos vídeos brutos).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-memes.mjs → saida/natal-memes/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'natal-memes'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const F = n => 'file://' + path.join(root, 'fotos-natal', n + '.jpg');
const PERFIL = 'file://' + path.join(root, '../../moldes/gran-dooces-insta/saida/fotos-de-perfil-natal/4.png');

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{-webkit-font-smoothing:antialiased;background:transparent}.pg{position:relative;overflow:hidden}
.nat{font-family:Figtree,sans-serif;font-weight:800;text-align:center;line-height:1.32}
.nat span{padding:.16em .48em .2em;border-radius:.34em;box-decoration-break:clone;-webkit-box-decoration-break:clone}</style>`;
// Texto nativo do Instagram (balão arredondado por linha). cor: [fundo, letra].
const COR = { branco: ['#FFFFFF', '#000000'], preto: ['#000000', '#FFFFFF'], vermelho: ['#E0263B', '#FFFFFF'] };
const nativo = (texto, { y, tam = 64, cor = 'branco', largura = 960 } = {}) => {
  const [bg, fg] = COR[cor];
  return `<div style="position:absolute;left:0;right:0;top:${y}px;display:flex;justify-content:center">
  <div class="nat" style="max-width:${largura}px;font-size:${tam}px">${texto.split('\n').map(l => `<span style="background:${bg};color:${fg}">${l}</span>`).join('<br>')}</div></div>`;
};
const assinatura = (cor = '#8a8a8a') => `<div style="position:absolute;right:44px;bottom:34px;font:600 26px Inter;color:${cor}">@grandooces</div>`;

// #2 · Print de tweet: fundo branco, foto de perfil, frase grande.
const tweet = (texto) => `<div class="pg" style="width:1080px;height:1350px;background:#fff;font-family:Inter;display:flex;align-items:center">
  <div style="padding:0 80px;width:100%">
    <div style="display:flex;align-items:center;gap:26px">
      <img src="${PERFIL}" style="width:124px;height:124px;border-radius:50%">
      <div><div style="font-weight:700;font-size:44px;color:#0f1419">Gran Dooces</div>
        <div style="font-size:38px;color:#536471;margin-top:4px">@grandooces</div></div></div>
    <div style="font-size:66px;line-height:1.3;color:#0f1419;margin-top:44px;letter-spacing:-.01em">${texto}</div>
  </div></div>`;

// #4 · Meme: frase no topo em fundo branco, foto embaixo.
const meme = (texto, foto, pos = 'center', tam = 60) => `<div class="pg" style="width:1080px;height:1350px;background:#fff;font-family:Inter">
  <div style="padding:70px 70px 0;font-size:${tam}px;line-height:1.28;color:#000;font-weight:500;letter-spacing:-.01em">${texto}</div>
  <div style="position:absolute;left:0;right:0;bottom:0;top:${tam * 1.28 * 3 + 130}px;background:url(${F(foto)}) ${pos}/cover"></div></div>`;

// #16 · Comparação lado a lado: título em cima, duas fotos com legenda.
const versus = (titulo, a, b) => `<div class="pg" style="width:1080px;height:1350px;background:#fff;font-family:Inter;text-align:center">
  <div style="padding-top:90px;font-size:78px;font-weight:800;color:#000;letter-spacing:-.02em">${titulo}</div>
  <div style="position:absolute;left:40px;right:40px;top:290px;display:flex;gap:24px">
    ${[a, b].map(x => `<div style="flex:1"><div style="height:820px;border-radius:18px;background:url(${F(x.foto)}) ${x.pos || 'center'}/cover"></div>
      <div style="font-size:50px;font-weight:700;margin-top:30px;color:#000">${x.nome}</div>
      <div style="font-size:32px;color:#555;margin-top:8px">${x.sub}</div></div>`).join('')}
  </div>${assinatura()}</div>`;

// #18 · Foto + trocadilho por cima.
const fotoTexto = (foto, pos, texto, y = 150, tam = 66) => `<div class="pg" style="width:1080px;height:1350px;background:url(${F(foto)}) ${pos}/cover">${nativo(texto, { y, tam })}</div>`;

const P = [];
const add = (pasta, nome, w, h, html, transparente = false) => P.push({ pasta, nome, w, h, html, transparente });

add('posts', '02-tweet-orem-por-mim', 1080, 1350, tweet('Gente. Orem por mim.<br>Estou viciado em panetones (quero comer um todo&nbsp;dia)'));
add('posts', '04-meme-dezembro', 1080, 1350, meme('Já tô ansioso pra passar dezembro inteiro vivendo de panetone, salpicão e farofa', 'frames/C1499-16', 'center 30%'));
add('posts', '16-petrolina-x-juazeiro', 1080, 1350, versus('Petrolina x Juazeiro',
  { foto: 'cardapio/recheio-close', pos: 'center 40%', nome: 'Petrolina', sub: 'chocotone recheado' },
  { foto: 'cardapio/pistache-close', pos: 'center 40%', nome: 'Juazeiro', sub: 'panetone de pistache' }));
add('posts', '16-segunda-x-sexta', 1080, 1350, versus('Segunda x Sexta',
  { foto: 'pan-chocolate-caixa', pos: 'center 70%', nome: 'Segunda-feira', sub: 'comportado, na caixa' },
  { foto: 'cardapio/recheio-maos', pos: 'center 55%', nome: 'Sexta-feira', sub: 'sem limites' }));
add('posts', '18-panetame', 1080, 1350, fotoTexto('cardapio/recheio-mini', 'center 55%', 'Teu marido já te deu\num panetame esse ano?'));
// #28 · Carrossel: o recheio só aparece na última foto.
add('carrossel-ultima-foto', '1', 1080, 1350, fotoTexto('pan-chocolate-caixa', 'center 62%', 'Você consegue esperar\naté a última foto?', 140, 64));
add('carrossel-ultima-foto', '2', 1080, 1350, fotoTexto('cardapio/chocotone-caixa2', 'center 60%', 'calma…', 140, 64));
add('carrossel-ultima-foto', '3', 1080, 1350, fotoTexto('cardapio/chocotone', 'center 60%', 'quase…', 140, 64));
add('carrossel-ultima-foto', '4', 1080, 1350, fotoTexto('pan-chocolate-urso', 'center 55%', 'só mais uma', 140, 64));
add('carrossel-ultima-foto', '5', 1080, 1350, fotoTexto('cardapio/recheio-close', 'center 45%', 'valeu a espera? 🤤', 140, 64));

// Legendas nativas dos Reels (1080×1920, fundo transparente). Nome = <reel>-<n>.
const L = (reel, n, texto, y, o = {}) => add('overlays', `${reel}-${n}`, 1080, 1920, `<div class="pg" style="width:1080px;height:1920px">${nativo(texto, { y, ...o })}</div>`, true);
L('serve-10', 1, 'Serve até 10 pessoas', 300, { tam: 70 });
L('serve-10', 2, 'Eu depois de um dia difícil:', 420, { tam: 70 });
L('pov', 1, 'POV: eu quando vejo o\nchocotone da Gran Dooces', 860, { tam: 54 });
L('fato', 1, 'Sabia que comer 3 fatias de\npanetone por dia é muito\nmais saudável?', 150, { tam: 54 });
L('fato', 2, '…do que beber\nágua da Compesa', 1300, { tam: 66 });
L('fato', 3, 'ou comer um pneu de carro', 1530, { tam: 58, cor: 'preto' });
L('rica', 1, 'Recebo um pedido de\n50 panetones:', 300, { tam: 64 });
L('rica', 2, 'rica', 520, { tam: 90 });
L('rica', 3, 'Compro chocolate e\nembalagem:', 300, { tam: 64 });
L('rica', 4, 'pobre', 520, { tam: 90 });
L('presente', 1, 'Não sei o que te dar\nno Natal…', 300, { tam: 66 });
L('presente', 2, 'Eu:', 300, { tam: 80 });
L('atacar', 1, 'Eu vou obviamente atacar\no panetone inteiro', 300, { tam: 64 });
L('so-uma-vez', 1, 'O Natal é só uma vez por ano,\nme deixa com meu chocotone', 300, { tam: 58 });
L('fatias', 0, 'Qual você prova primeiro?', 260, { tam: 66 });
['1. chocolate', '2. pistache', '3. gotas de chocolate', '4. mini recheado'].forEach((t, i) => L('fatias', i + 1, t, 1500, { tam: 64 }));
L('fatias', 5, 'comenta o número 👇', 1500, { tam: 64 });

// ---------- 2º lote ----------
add('posts-2', '01-tweet-panetone-sobrando', 1080, 1350, tweet('Petrolina, se alguém tiver um panetone sobrando, eu aceito. Não precisa nem&nbsp;embrulhar.'));
add('posts-2', '02-tweet-plano-dezembro', 1080, 1350, tweet('Meu plano pra dezembro: acordar, comer panetone, dormir. Repetir até o dia&nbsp;25.'));
add('posts-2', '03-meme-tudo-igual', 1080, 1350, meme('Minha cara quando alguém diz que panetone recheado é tudo igual', 'frames/C1497-17.8', 'center 35%'));
add('posts-2', '04-meme-so-uma-fatia', 1080, 1350, meme('Eu jurando que ia comer só uma fatia', 'frames/C1499-9', 'center 30%'));
add('posts-2', '05-novembro-x-dezembro', 1080, 1350, versus('Eu em novembro x dezembro',
  { foto: 'mini-caixa-close', pos: 'center 55%', nome: 'Novembro', sub: '"só um mini, tô de dieta"' },
  { foto: 'frames/C1499-13', pos: 'center 40%', nome: 'Dezembro', sub: 'o panetone inteiro' }));
add('posts-2', '06-reuniao-de-familia', 1080, 1350, fotoTexto('pan-chocolate-urso', 'center 55%', 'Natal sem panetone recheado\né só uma reunião de família'));
L('luta', 1, 'Eu tentando parar de comer\nchocotone em dezembro', 260, { tam: 58 });
L('luta', 2, 'Mais alguém nessa luta?', 1500, { tam: 66 });
L('mae', 1, 'POV: sua mãe escondeu o\npanetone da ceia e você achou', 260, { tam: 58 });
L('2h', 1, 'Ninguém:', 260, { tam: 66 });
L('2h', 2, 'Eu às 2h da manhã na cozinha:', 380, { tam: 62 });
L('dieta', 1, 'Eu: esse ano vou fazer dieta', 260, { tam: 62 });
L('dieta', 2, 'Dezembro:', 380, { tam: 74 });

// ---------- 3º lote (09/12): Petrolina e Juazeiro ----------
L('pj', 1, 'Petrolina ou Juazeiro?', 260, { tam: 70 });
L('pj', 2, 'Aqui a briga é outra:', 390, { tam: 62 });
L('pj', 3, 'chocolate', 1500, { tam: 76 });
L('pj', 4, 'ou pistache?', 1500, { tam: 76 });
L('pj', 5, 'comenta o seu 👇', 1500, { tam: 66, cor: 'preto' });
L('calor', 1, 'Fazendo 38 graus em\nPetrolina e Juazeiro', 240, { tam: 62 });
L('calor', 2, 'e eu comendo panetone recheado\ncomo se fosse inverno', 430, { tam: 50, cor: 'preto' });
L('firma', 1, 'Amigo secreto da firma em\nPetrolina e Juazeiro:', 240, { tam: 60 });
L('firma', 2, 'por favor, não dá caneca\nde novo', 430, { tam: 54, cor: 'vermelho' });
L('firma', 3, 'dá chocotone recheado 🎁', 260, { tam: 66 });
L('firma', 4, 'encomendas no WhatsApp\n(87) 99975-0430', 1460, { tam: 56, cor: 'preto' });
L('vale', 1, 'O Natal em Petrolina e\nJuazeiro tem sabor de:', 240, { tam: 60 });
['chocotone recheado', 'panetone de pistache', 'panetone Dubai', 'mini panetone'].forEach((t, i) => L('vale', i + 2, t, 1500, { tam: 70 }));
L('vale', 6, 'Gran Dooces 🎄\nencomende: (87) 99975-0430', 1400, { tam: 58 });

// ---------- 4º lote (09/12): reels com locução ----------
L('r-chefe', 1, 'Chefe, se você tá vendo isso…', 250, { tam: 64 });
L('r-confra', 1, 'POV: você levou Gran Dooces\npra confraternização da firma', 240, { tam: 56 });
L('r-anuncio', 1, 'Natal em Petrolina\ne Juazeiro 🎄', 240, { tam: 70 });
L('r-ponte', 1, 'Vale atravessar a ponte\npor um panetone?', 240, { tam: 64 });
L('r-brinde', 1, 'Panetone que vem\ncom presente 🎁', 240, { tam: 70 });
L('r-ceia', 1, 'A ceia de Natal em\nPetrolina e Juazeiro:', 240, { tam: 64 });
L('r-fim', 1, 'Gran Dooces 🎄', 300, { tam: 84 });
L('r-fim', 2, 'WhatsApp (87) 99975-0430', 430, { tam: 54, cor: 'preto' });
L('r-fim', 3, '@grandooces · Petrolina e Juazeiro', 530, { tam: 38 });

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
const arq = path.join(root, 'build', 'natal-memes.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
for (const p of P) {
  fs.mkdirSync(path.join(OUT, p.pasta), { recursive: true });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${p.html}</body></html>`);
  await page.setViewportSize({ width: p.w, height: p.h });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(OUT, p.pasta, p.nome + '.png'), omitBackground: p.transparente });
  console.log('✓', p.pasta, p.nome);
}
await browser.close();
