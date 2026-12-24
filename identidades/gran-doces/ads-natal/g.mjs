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



// Grupo G (24/12): sobremesa da ceia (torta + panetone), "o panetone pra quem não gosta de panetone",
// "o panetone mais famoso do Vale" (frase do cliente) e "sua família merece o melhor". Sem trigo, sem prazos.
const selo = (st, a, b, c, rot = 8) => `<div style="width:${st ? 240 : 205}px;height:${st ? 240 : 205}px;border-radius:50%;background:${C.ou};color:${C.vi3};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transform:rotate(${rot}deg);box-shadow:0 20px 40px rgba(0,0,0,.4);outline:3px dashed ${C.vi};outline-offset:-14px"><div class="caps" style="font-size:16px;letter-spacing:.18em">${a}</div><div class="ant" style="font-size:${st ? 70 : 60}px;line-height:.95">${b}</div><div class="caps" style="font-size:15px;letter-spacing:.18em">${c}</div></div>`;
const preco = (st, v, pre = 'A partir de') => `<div style="color:${C.cr}"><div class="caps" style="font-size:${st ? 22 : 19}px;letter-spacing:.24em;opacity:.9">${pre}</div><div class="ant" style="font-size:${st ? 130 : 108}px;color:${C.ou};line-height:.9">${rs(v, .9)}</div></div>`;
const base = (st, v, pre, cta) => `<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:20px">${preco(st, v, pre)}<div style="margin-bottom:12px">${pedido(C.ou, C.vi3, cta)}</div></div>`;
const itens = [
  // 1. Pergunta + as duas respostas (torta e panetone) lado a lado.
  { id: 'sobremesa-ceia', fn: (w, h, st) => {
    const card = (f, pos, nome, info, v) => `<div style="flex:1;background:${C.cr};border-radius:26px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,.4)"><div style="height:${st ? 640 : 640}px;${bg(f, pos)}"></div><div style="padding:${st ? '22px 22px 26px' : '16px 18px 20px'};color:${C.vi}"><div class="tit" style="font-size:${st ? 40 : 34}px">${nome}</div><div style="font-size:${st ? 22 : 19}px;color:${C.tx};margin:4px 0 8px">${info}</div><div class="ant" style="font-size:${st ? 48 : 40}px;color:${C.vm}">${rs(v)}</div></div></div>`;
    return pg(w, h, `background:radial-gradient(ellipse at 50% 0%,${C.vm} 0%,${C.vi} 45%,${C.vi3} 100%);color:${C.cr}`, `
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;text-align:center">
      <div class="tit" style="font-size:${st ? 84 : 72}px">Ainda não sabe qual a<br><i style="color:${C.ou}">sobremesa da sua ceia?</i></div>
      <div class="cav" style="font-size:${st ? 50 : 42}px;color:${C.ou};margin-top:${st ? 18 : 10}px">a gente resolve 😌</div>
    </div>
    <div style="position:absolute;left:50px;right:50px;top:${st ? 600 : 360}px;display:flex;gap:24px">
      ${card(FOTO.tortaHD, 'center 55%', 'Torta Marlene', 'Torta gelada de chocolate · 2 kg', P.torta.preco)}
      ${card(ABERTO, 'center 45%', 'Panetone artesanal', 'Chocotone 650 g · a partir de', P.choco.preco)}
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.ou, C.vi3, 'Encomende pelo WhatsApp')}</div>`); } },
  // 2. Torta em destaque.
  { id: 'sobremesa-torta', fn: (w, h, st) => pg(w, h, bg(FOTO.tortaHD, st ? '42% center' : 'center 55%'), `
    ${veu(.85, .05, .94)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      ${fita('Sobremesa da ceia', C.vm, '#fff', -3)}
      <div class="tit" style="font-size:${st ? 96 : 82}px;margin-top:${st ? 28 : 20}px">Ainda não sabe<br>qual a sobremesa<br><i style="color:${C.ou}">da sua ceia?</i></div>
    </div>
    <div style="position:absolute;right:56px;top:${st ? 980 : 640}px">${selo(st, 'Torta', '2 kg', 'Marlene', 8)}</div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;color:${C.cr}">
      <div style="font-size:${st ? 32 : 28}px;margin-bottom:${st ? 14 : 8}px"><b style="color:${C.ou}">Torta Marlene</b>, gelada de chocolate 🍫</div>
      ${base(st, P.torta.preco, 'Inteira, 2 kg', 'Encomende')}
    </div>`) },
  // 3. Panetone pra quem não gosta de panetone: recheio escorrendo nas mãos.
  { id: 'quem-nao-gosta', fn: (w, h, st) => pg(w, h, bg(FOTO.abertoMaos, st ? 'center 55%' : 'center 50%'), `
    ${veu(.88, .05, .94)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      <div class="cav" style="font-size:${st ? 56 : 48}px;color:${C.ou};line-height:1">não gosta de panetone?</div>
      <div class="tit" style="font-size:${st ? 100 : 86}px;margin-top:8px">O panetone pra quem<br><i style="color:${C.ou}">não gosta de panetone</i></div>
    </div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;color:${C.cr}">
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:${st ? 26 : 18}px">${['Sem frutas cristalizadas? Pode pedir de chocolate 🍫', 'Recheio que escorre', 'Artesanal'].slice(1).map(t => `<span style="background:rgba(250,243,234,.14);border:1.5px solid ${C.ou};border-radius:99px;padding:10px 20px;font-size:${st ? 26 : 22}px;font-weight:700">${t}</span>`).join('')}</div>
      ${base(st, P.choco.preco, 'Chocotone 650 g a partir de', 'Encomende')}
    </div>`) },
  // 4. O panetone mais famoso do Vale.
  { id: 'mais-famoso-vale', fn: (w, h, st) => pg(w, h, bg('ensaio/113.jpg', st ? 'center 40%' : 'center 35%'), `
    ${veu(.9, .1, .94)}
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.ou, 32)}
      <div style="margin-top:${st ? 30 : 18}px">${fita('📍 Vale do São Francisco', C.vm, '#fff', -2)}</div>
      <div class="tit" style="font-size:${st ? 92 : 78}px;margin-top:${st ? 28 : 18}px">Ainda não garantiu<br><i style="color:${C.ou}">o panetone mais<br>famoso do Vale?</i></div>
    </div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px">${base(st, P.choco.preco, 'A partir de', 'Garanta o seu')}</div>`) },
  // 5. Sua família merece o melhor.
  { id: 'familia-melhor', fn: (w, h, st) => pg(w, h, bg(FOTO.panetoneArvore, st ? 'center 40%' : 'center 45%'), `
    ${veu(.95, .1, .94)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      <div class="tit" style="font-size:${st ? 100 : 86}px">Sua família<br>merece <i style="color:${C.ou}">o melhor</i><br>nesse Natal</div>
    </div>
    <div style="position:absolute;right:56px;top:${st ? 940 : 600}px">${selo(st, 'Panetone', 'Artesanal', 'Gran Dooces', 8).replace(/font-size:(70|60)px;line-height:.95/, 'font-size:44px;line-height:1')}</div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;color:${C.cr}">
      <div style="font-size:${st ? 32 : 28}px;margin-bottom:${st ? 14 : 8}px">Compre um <b style="color:${C.ou}">panetone artesanal</b> 🎄</div>
      ${base(st, P.choco.preco, 'A partir de', 'Encomende')}
    </div>`) },
];
await render('g', itens);
