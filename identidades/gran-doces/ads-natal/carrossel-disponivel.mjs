import { C, P, FOTO, U, bg, marca, zap, pedido, rs, WHATS, INSTA, render } from './base.mjs';

const S = `<style>
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.95;letter-spacing:-.02em}
.tit i{font-style:italic;font-weight:600}
.ant{font-family:Anton;text-transform:uppercase;letter-spacing:.01em;line-height:.92}
.cav{font-family:Caveat;font-weight:700}
</style>`;
const pg = (w, h, css, html) => `${S}<div class="pg" style="width:${w}px;height:${h}px;${css}">${html}</div>`;
const T = st => (st ? 250 : 64), B = st => (st ? 320 : 64);
const veu = (a, b, c, d = 1) => `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,4,9,${a}) 0%,rgba(30,4,9,${b}) 35%,rgba(30,4,9,${b}) 55%,rgba(30,4,9,${c}) 100%);opacity:${d}"></div>`;
const ABERTO = 'ensaio/108.jpg', CAIXA = 'ensaio/092.jpg', CAIXA2 = 'ensaio/105.jpg', CAIXAB = 'ensaio/044.jpg';
const fita = (txt, cor = C.vm, fg = '#fff', rot = -4) => `<div class="caps" style="display:inline-block;background:${cor};color:${fg};font-size:22px;letter-spacing:.24em;padding:12px 26px;transform:rotate(${rot}deg);box-shadow:0 10px 24px rgba(0,0,0,.3)">${txt}</div>`;






// Carrossel "Temos disponível" (feed 1080×1350): capa, um slide por produto (dados do base.mjs) e CTA.
const N = 8;
const num = (i, cor = C.cr) => `<div class="caps" style="position:absolute;top:56px;right:60px;font-size:20px;letter-spacing:.2em;color:${cor};opacity:.85">${i}/${N}</div>`;
const prod = (i, f, pos, nome, peso, preco, pre, det) => ({ id: `car-${i}`, fn: (w, h, st) => pg(w, h, bg(f, pos), `
    ${veu(.55, 0, .95)}${num(i)}
    <div style="position:absolute;top:56px;left:60px">${marca(C.ou, 26)}</div>
    <div style="position:absolute;left:60px;right:60px;bottom:64px;color:${C.cr}">
      <div style="display:inline-block;background:${C.ou};color:${C.vi3};border-radius:99px;padding:8px 22px;font-size:22px;font-weight:700;margin-bottom:16px">${peso}</div>
      <div class="tit" style="font-size:84px">${nome}</div>
      ${det ? `<div style="font-size:28px;margin-top:10px;opacity:.9">${det}</div>` : ''}
      <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:20px">
        <div><div class="caps" style="font-size:19px;letter-spacing:.24em;opacity:.85">${pre}</div><div class="ant" style="font-size:120px;color:${C.ou};line-height:.9">${rs(preco, .9)}</div></div>
        <div class="caps" style="font-size:20px;letter-spacing:.2em;color:${C.ou};margin-bottom:16px">${i < N ? 'arrasta →' : ''}</div>
      </div>
    </div>`) });
const itens = [
  { id: 'car-1', fn: (w, h, st) => pg(w, h, bg(FOTO.panetoneArvore, 'center 42%'), `
    ${veu(.95, .1, .9)}${num(1)}
    <div style="position:absolute;inset:0 0 auto 0;height:640px;background:linear-gradient(180deg,rgba(30,4,9,.85),rgba(30,4,9,.55) 70%,transparent)"></div>
    <div style="position:absolute;top:120px;left:0;right:0;text-align:center;color:${C.cr};text-shadow:0 4px 18px rgba(0,0,0,.7)">
      ${marca(C.ou, 32)}
      <div class="tit" style="font-size:136px;margin-top:30px">Temos<br><i style="color:${C.ou}">disponível!</i></div>
      <div class="cav" style="font-size:52px;color:${C.ou};margin-top:14px">panetones e torta pra sua ceia 🎄</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:70px;text-align:center"><span style="display:inline-block;background:${C.ou};color:${C.vi3};border-radius:99px;padding:18px 40px;font-size:30px;font-weight:700">Arrasta pro lado e escolha o seu →</span></div>`) },
  prod(2, FOTO.chocotone, 'center 55%', 'Chocotone Recheado', '650 g', P.choco.preco, 'Chocolate nobre', 'Ninho, Kinder ou Ninho c/ Nutella: R$ 129,99'),
  prod(3, FOTO.dubai, 'center 55%', 'Panetone Dubai', '650 g', P.dubai.preco, 'Por', P.dubai.txt[0].toUpperCase() + P.dubai.txt.slice(1)),
  prod(4, FOTO.pistache, 'center 55%', 'Panetone de Pistache', '650 g', P.pist.preco, 'Por', P.pist.txt[0].toUpperCase() + P.pist.txt.slice(1)),
  prod(5, 'novas/p350-janela.jpg', 'center 40%', 'Panetone 350 g', 'Novo tamanho', '69,99', 'A partir de', 'Ideal pra presentear 🎁'),
  prod(6, FOTO.miniChoc, 'center 55%', 'Mini Panetone', '150 g', P.mini.preco, 'Por', 'Pistache: R$ 39,99'),
  prod(7, FOTO.tortaHD, 'center 55%', 'Torta Marlene', '2 kg', P.torta.preco, 'Inteira', 'Torta gelada de chocolate'),
  { id: 'car-8', fn: (w, h, st) => pg(w, h, bg(CAIXA2, 'center 55%'), `
    ${veu(.9, .15, .95)}${num(8)}
    <div style="position:absolute;top:130px;left:0;right:0;text-align:center;color:${C.cr}">
      <div class="tit" style="font-size:110px">Escolheu?<br><i style="color:${C.ou}">Garanta o seu!</i></div>
      <div style="font-size:32px;margin-top:24px">Embalagem de presente inclusa 🎁</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:80px;text-align:center;color:${C.cr}">
      ${pedido(C.ou, C.vi3, 'Peça pelo WhatsApp')}
      <div style="font-size:26px;margin-top:20px;opacity:.9">${INSTA}</div>
    </div>`) },
];
await render('carrossel-disponivel', itens);
