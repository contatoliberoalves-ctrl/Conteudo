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





// Grupo I: "temos disponível" (stories). Lista só com os produtos e preços do base.mjs.
const linha = (n, p, d = '') => `<div style="display:flex;align-items:baseline;gap:12px;padding:${'14px 0'};border-bottom:1.5px dashed rgba(232,207,149,.45)"><div style="flex:1"><div class="tit" style="font-size:40px">${n}</div>${d ? `<div style="font-size:22px;opacity:.8;margin-top:2px">${d}</div>` : ''}</div><div class="ant" style="font-size:46px;color:${C.ou};white-space:nowrap">${rs(p)}</div></div>`;
const itens = [
  { id: 'temos-disponivel', fn: (w, h, st) => pg(w, h, bg('ensaio/113.jpg', 'center 40%'), `
    ${veu(.92, .15, .96)}
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.ou, 32)}
      <div class="tit" style="font-size:${st ? 132 : 112}px;margin-top:${st ? 40 : 24}px">Temos<br><i style="color:${C.ou}">disponível!</i></div>
      <div class="cav" style="font-size:${st ? 56 : 48}px;color:${C.ou};margin-top:${st ? 20 : 12}px">panetone artesanal pra sua ceia 🎄</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.ou, C.vi3, 'Chama no WhatsApp')}</div>`) },
  { id: 'disponivel-lista', fn: (w, h, st) => pg(w, h, `background:radial-gradient(ellipse at 50% 0%,${C.vm},${C.vi} 40%,${C.vi3});color:${C.cr}`, `
    <div style="position:absolute;top:${T(st)}px;left:70px;right:70px">
      <div style="text-align:center">${fita('Temos disponível', C.ou, C.vi3, -2)}</div>
      <div style="margin-top:${st ? 40 : 24}px">
        ${linha('Chocotone Recheado', P.choco.preco, '650 g · Ninho, Kinder ou Ninho c/ Nutella: R$ 129,99')}
        ${linha('Panetone Dubai', P.dubai.preco, '650 g')}
        ${linha('Panetone de Pistache', P.pist.preco, '650 g')}
        ${linha('Panetone 350 g', '69,99', 'a partir de')}
        ${linha('Mini Panetone', P.mini.preco, '150 g · pistache: R$ 39,99')}
        ${linha('Torta Marlene', P.torta.preco, '2 kg · gelada de chocolate')}
      </div>
      <div style="display:flex;gap:16px;margin-top:${st ? 44 : 24}px">${[[ABERTO, 'center 45%'], [FOTO.pistache, 'center 55%'], [FOTO.tortaHD, 'center 55%']].map(([f, pos]) => `<div style="flex:1;height:${st ? 380 : 200}px;border-radius:22px;border:5px solid ${C.cr};${bg(f, pos)};box-shadow:0 16px 30px rgba(0,0,0,.4)"></div>`).join('')}</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.ou, C.vi3, 'Peça pelo WhatsApp')}</div>`) },
  { id: 'disponivel-foto', fn: (w, h, st) => pg(w, h, bg(FOTO.panetoneArvore, 'center 40%'), `
    ${veu(.95, .1, .96)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      <div class="caps" style="font-size:24px;letter-spacing:.3em;color:${C.ou}">Ainda dá tempo</div>
      <div class="tit" style="font-size:${st ? 112 : 96}px;margin-top:10px">Ainda temos<br><i style="color:${C.ou}">panetone</i><br>disponível 🎄</div>
    </div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;color:${C.cr}">
      <div style="font-size:32px;margin-bottom:20px">Artesanal, a partir de <b style="color:${C.ou}">R$ 29,99</b></div>
      ${pedido(C.ou, C.vi3, 'Garanta o seu')}
    </div>`) },
];
await render('i', itens);
