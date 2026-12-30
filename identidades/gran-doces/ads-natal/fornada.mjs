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
  { id: 'nova-fornada', fn: (w, h, st) => pg(w, h, `background:radial-gradient(ellipse at 50% 38%,${C.vm} 0%,${C.vi} 45%,${C.vi3} 100%);color:${C.cr}`, `
    <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(232,207,149,.18) 2px,transparent 2.5px);background-size:44px 44px"></div>
    ${[[8,12,40],[86,9,28],[14,46,22],[90,40,34],[6,78,30],[84,74,24],[50,6,20],[72,58,18],[24,62,16]].map(([x,y,z]) => `<div style="position:absolute;left:${x}%;top:${y}%;font-size:${z * (st ? 1.3 : 1.1)}px;color:${C.ou};opacity:.8">✦</div>`).join('')}
    <div class="ant" style="position:absolute;left:-40px;right:-40px;top:${st ? 1060 : 760}px;text-align:center;font-size:${st ? 330 : 290}px;color:rgba(232,207,149,.07);white-space:nowrap">FORNADA</div>
    <div style="position:absolute;top:${st ? 330 : 110}px;left:0;right:0;text-align:center;color:${C.cr}">
      <div style="display:inline-flex;align-items:center;gap:16px;background:${C.vm};color:#fff;border-radius:99px;padding:${st ? '18px 40px' : '14px 34px'};box-shadow:0 14px 30px rgba(0,0,0,.4)"><span style="font-size:${st ? 44 : 38}px">⚠️</span><span class="ant" style="font-size:${st ? 62 : 54}px;letter-spacing:.04em">Atenção!</span></div>
      <div class="tit" style="font-size:${st ? 176 : 158}px;margin-top:${st ? 60 : 44}px;text-shadow:0 4px 20px rgba(0,0,0,.6)">Nova fornada<br>de <i style="color:${C.ou}">panetones</i><br>saindo! 🔥</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div style="display:inline-block;border:3px dashed ${C.ou};color:${C.ou};border-radius:18px;padding:${st ? '22px 46px' : '18px 40px'};font-size:${st ? 46 : 42}px;font-weight:700;margin-bottom:${st ? 40 : 30}px;background:rgba(30,4,9,.5)">⏳ Quantidade limitada</div><br>
      ${pedido(C.ou, C.vi3, 'Encomende o seu')}
    </div>`) },
  // Fornada de panetones: últimas unidades.
  { id: 'ultimas-unidades', fn: (w, h, st) => pg(w, h, `background:radial-gradient(ellipse at 50% 42%,${C.vm} 0%,${C.vi} 45%,${C.vi3} 100%);color:${C.cr}`, `
    <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(232,207,149,.18) 2px,transparent 2.5px);background-size:44px 44px"></div>
    ${[[8,12,40],[86,9,28],[14,46,22],[90,40,34],[6,78,30],[84,74,24],[50,6,20],[72,58,18],[24,62,16]].map(([x,y,z]) => `<div style="position:absolute;left:${x}%;top:${y}%;font-size:${z * (st ? 1.3 : 1.1)}px;color:${C.ou};opacity:.8">✦</div>`).join('')}
    <div class="ant" style="position:absolute;left:-40px;right:-40px;top:${st ? 960 : 640}px;text-align:center;font-size:${st ? 300 : 280}px;color:rgba(232,207,149,.09);white-space:nowrap">ÚLTIMAS</div>
    <div style="position:absolute;top:${st ? 400 : 120}px;left:0;right:0;text-align:center;color:${C.cr}">
      <div class="cav" style="font-size:${st ? 96 : 84}px;color:${C.ou};transform:rotate(-3deg)">saiu do forno 🔥</div>
      <div class="tit" style="font-size:${st ? 212 : 196}px;margin-top:${st ? 26 : 14}px;text-shadow:0 4px 20px rgba(0,0,0,.6)">Fornada<br>de <i style="color:${C.ou}">panetones</i></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st) + (st ? 30 : 0)}px;text-align:center">
      <div style="display:inline-block;background:${C.ou};color:${C.vi3};border-radius:22px;padding:${st ? '26px 56px' : '22px 50px'};transform:rotate(-2deg);box-shadow:0 18px 40px rgba(0,0,0,.45)">
        <div class="ant" style="font-size:${st ? 118 : 124}px;letter-spacing:.02em;line-height:1">Últimas unidades</div></div><br>
      <div style="margin-top:${st ? 54 : 40}px"><div style="transform:scale(${st ? 1.35 : 1.2});transform-origin:center top">${pedido(C.vm, '#fff', 'Garanta o seu')}</div></div>
    </div>`) },
  // Últimas unidades com foto: panetone inteiro no alto (foto em bloco, sem texto por cima), carimbo girando
  // "encomende o seu", título vazado + cheio embaixo e barra de estoque quase no fim.
  { id: 'ultimas-foto', fn: (w, h, st) => {
    const sel = (r, txt) => `<svg viewBox="0 0 200 200" style="width:${r}px;height:${r}px"><defs><path id="cc" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>
      <circle cx="100" cy="100" r="98" fill="${C.vm}"/><circle cx="100" cy="100" r="88" fill="none" stroke="${C.ou}" stroke-width="2" stroke-dasharray="3 5"/>
      <text font-family="Anton" font-size="17.5" letter-spacing="1.6" fill="${C.ou}"><textPath href="#cc">${txt}</textPath></text>
      <text x="100" y="118" text-anchor="middle" font-size="54">🎁</text></svg>`;
    const fh = st ? 1000 : 640;
    return pg(w, h, `background:${C.vi3};color:${C.cr}`, `
    <div style="position:absolute;left:0;right:0;top:0;height:${fh}px;${bg(FOTO.dubai, st ? 'center 58%' : 'center 52%')}"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:${fh}px;background:linear-gradient(180deg,rgba(63,6,16,.5) 0%,rgba(63,6,16,0) 22%,rgba(63,6,16,0) 70%,${C.vi3} 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:64px">${marca(C.cr, st ? 40 : 34)}</div>
    <div style="position:absolute;top:${fh - (st ? 350 : 250)}px;right:56px;transform:rotate(12deg)">${sel(st ? 250 : 210, 'ENCOMENDE O SEU • ENCOMENDE O SEU • ')}</div>
    <div style="position:absolute;left:64px;right:64px;top:${fh - (st ? 70 : 60)}px">
      <div class="cav" style="font-size:${st ? 70 : 66}px;color:${C.ou};line-height:1;white-space:nowrap">Fornada de panetones <span style="background:${C.vm};color:#fff;border-radius:12px;padding:0 .22em">de amanhã</span></div>
      <div style="display:flex;align-items:baseline;gap:${st ? 0 : 26}px;flex-wrap:wrap;margin-top:${st ? 40 : 30}px">
        <div class="ant" style="font-size:${st ? 236 : 196}px;color:transparent;-webkit-text-stroke:${st ? 3 : 2.5}px ${C.cr}">Últimas</div>
        <div class="ant" style="font-size:${st ? 236 : 196}px;color:${C.ou}">unidades</div>
      </div>
      <div style="display:flex;align-items:center;gap:22px;margin-top:${st ? 44 : 32}px">
        <div class="caps" style="font-size:${st ? 22 : 20}px;letter-spacing:.24em;color:${C.cr};opacity:.85">Estoque</div>
        <div style="flex:1;height:${st ? 22 : 18}px;border-radius:99px;background:rgba(250,243,234,.16);overflow:hidden"><div style="width:12%;height:100%;background:linear-gradient(90deg,#FF5A4E,${C.vm});border-radius:99px;box-shadow:0 0 18px #FF5A4E"></div></div>
        <div class="caps" style="font-size:${st ? 22 : 20}px;letter-spacing:.2em;color:#FF7A6E">quase no fim</div>
      </div>
      <div style="margin-top:${st ? 48 : 34}px">${pedido(C.ou, C.vi3, 'Garanta o seu pelo WhatsApp')}</div>
    </div>`); } },
];
await render('fornada', itens);
