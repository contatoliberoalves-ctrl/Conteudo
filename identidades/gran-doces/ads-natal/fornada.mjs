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





// Nova fornada: atenção, quantidade limitada.
const itens = [
  { id: 'nova-fornada', fn: (w, h, st) => pg(w, h, bg(FOTO.abertoChoc, st ? 'center 50%' : 'center 55%'), `
    ${veu(.95, .2, .96)}
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      <div style="display:inline-flex;align-items:center;gap:16px;background:${C.vm};color:#fff;border-radius:99px;padding:${st ? '18px 40px' : '14px 34px'};box-shadow:0 14px 30px rgba(0,0,0,.4)"><span style="font-size:${st ? 44 : 38}px">⚠️</span><span class="ant" style="font-size:${st ? 62 : 54}px;letter-spacing:.04em">Atenção!</span></div>
      <div class="tit" style="font-size:${st ? 128 : 112}px;margin-top:${st ? 44 : 30}px;text-shadow:0 4px 20px rgba(0,0,0,.6)">Nova fornada<br>de <i style="color:${C.ou}">panetones</i><br>saindo! 🔥</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div style="display:inline-block;border:3px dashed ${C.ou};color:${C.ou};border-radius:18px;padding:${st ? '16px 34px' : '12px 28px'};font-size:${st ? 34 : 30}px;font-weight:700;margin-bottom:${st ? 28 : 20}px;background:rgba(30,4,9,.5)">⏳ Quantidade limitada</div><br>
      ${pedido(C.ou, C.vi3, 'Encomende o seu')}
    </div>`) },
];
await render('fornada', itens);
