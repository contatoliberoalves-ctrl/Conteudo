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




// Grupo H: agradecimento pelo dia + pedidos para amanhã prestes a encerrar (sem horário inventado).
const enc = (st, txt = 'Pedidos pra amanhã quase encerrando') => `<div style="display:inline-flex;align-items:center;gap:14px;background:${C.vm};color:#fff;border-radius:99px;padding:${st ? '16px 30px' : '13px 26px'};font-size:${st ? 28 : 24}px;font-weight:700;box-shadow:0 12px 26px rgba(0,0,0,.3)"><span style="width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.3)"></span>${txt}</div>`;
const fim = (st, cta = 'Peça o seu agora') => `<div style="display:flex;justify-content:center">${pedido(C.ou, C.vi3, cta)}</div>`;
const itens = [
  { id: 'obrigado-hoje', fn: (w, h, st) => pg(w, h, bg('ensaio/113.jpg', st ? 'center 40%' : 'center 35%'), `
    ${veu(.9, .1, .95)}
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.ou, 32)}
      <div class="tit" style="font-size:${st ? 150 : 130}px;margin-top:${st ? 30 : 20}px">Obrigado<br><i style="color:${C.ou}">por hoje!</i> ❤️</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div style="font-size:${st ? 32 : 28}px;margin-bottom:${st ? 22 : 16}px">Ainda quer panetone ou torta pra amanhã?</div>
      ${enc(st)}<div style="height:${st ? 24 : 18}px"></div>${fim(st)}
    </div>`) },
  { id: 'bilhete', fn: (w, h, st) => pg(w, h, bg(FOTO.caixaVermelha, st ? 'center 40%' : 'center 45%'), `
    <div style="position:absolute;inset:0;background:rgba(30,4,9,.45)"></div>
    <div style="position:absolute;left:70px;right:70px;top:${st ? 380 : 150}px;background:#FFFDF6;padding:${st ? '60px 54px' : '46px 44px'};transform:rotate(-2deg);box-shadow:0 30px 60px rgba(0,0,0,.45);background-image:repeating-linear-gradient(180deg,transparent 0 ${st ? 63 : 55}px,rgba(109,15,30,.12) ${st ? 63 : 55}px ${st ? 65 : 57}px)">
      <div style="position:absolute;top:-22px;left:50%;width:170px;height:46px;transform:translateX(-50%) rotate(3deg);background:rgba(232,207,149,.9)"></div>
      <div class="cav" style="font-size:${st ? 62 : 52}px;color:${C.vi};line-height:1.2">Hoje foi lindo.<br>Obrigado a cada um que confiou na gente pra adoçar o Natal 🎄❤️</div>
      <div class="cav" style="font-size:${st ? 50 : 42}px;color:${C.vm};margin-top:${st ? 26 : 18}px;line-height:1.2">P.S.: os pedidos pra amanhã estão quase encerrando!</div>
      <div class="cav" style="font-size:${st ? 44 : 38}px;color:${C.tx};text-align:right;margin-top:14px">— Gran Dooces</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px">${fim(st)}</div>`) },
  { id: 'placa-fechando', fn: (w, h, st) => pg(w, h, `background:radial-gradient(ellipse at 50% 30%,${C.vm},${C.vi3});color:${C.cr}`, `
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center">
      <div class="tit" style="font-size:${st ? 92 : 78}px">Obrigado pelo<br><i style="color:${C.ou}">dia de hoje</i> ❤️</div>
    </div>
    <div style="position:absolute;left:50%;top:${st ? 560 : 300}px;transform:translateX(-50%) rotate(-4deg);width:${st ? 860 : 800}px;background:#1E0409;border:9px solid ${C.ou};border-radius:28px;padding:${st ? '46px 30px' : '34px 26px'};text-align:center;box-shadow:0 30px 60px rgba(0,0,0,.5)">
        <div class="caps" style="font-size:${st ? 28 : 24}px;letter-spacing:.3em;color:${C.ou}">Pedidos pra amanhã</div>
        <div class="ant" style="font-size:${st ? 180 : 156}px;color:#fff;line-height:1;margin:10px 0">FECHANDO</div>
        <div class="cav" style="font-size:${st ? 52 : 46}px;color:${C.ou}">ainda dá tempo, corre!</div>
    </div>
    <div style="position:absolute;left:70px;right:70px;top:${st ? 1010 : 720}px;display:flex;gap:22px">
      ${[[ABERTO, 'center 45%'], [FOTO.tortaHD, 'center 55%']].map(([f, pos]) => `<div style="flex:1;height:${st ? 420 : 400}px;border-radius:24px;border:6px solid ${C.cr};${bg(f, pos)};box-shadow:0 20px 40px rgba(0,0,0,.4)"></div>`).join('')}
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px">${fim(st)}</div>`) },
  { id: 'zap-gratidao', fn: (w, h, st) => {
    const msg = (t, hr) => `<div style="max-width:86%;background:#fff;color:#111;border-radius:6px 24px 24px 24px;padding:${st ? '20px 26px 10px' : '16px 22px 8px'};font-size:${st ? 40 : 34}px;line-height:1.3;margin:${st ? 22 : 14}px 0;box-shadow:0 2px 3px rgba(0,0,0,.1)">${t}<div style="text-align:right;font-size:17px;color:#667781">${hr}</div></div>`;
    return pg(w, h, `background:#EFE7DD;color:#111`, `
    <div style="position:absolute;inset:0;opacity:.5;background-image:radial-gradient(rgba(0,0,0,.05) 2px,transparent 2px);background-size:26px 26px"></div>
    <div style="position:absolute;top:${st ? 200 : 0}px;left:0;right:0;height:${st ? 124 : 108}px;background:#075E54;color:#fff;display:flex;align-items:center;gap:20px;padding:0 34px">
      <div style="width:66px;height:66px;border-radius:50%;${bg(FOTO.chocotone, 'center 55%')}"></div><div><div style="font-size:30px;font-weight:700">Gran Dooces 🎄</div><div style="font-size:19px;opacity:.85">online</div></div></div>
    <div style="position:absolute;top:${st ? 360 : 130}px;left:34px;right:34px">
      ${msg('Passando pra agradecer cada pedido de hoje 🥹❤️', '')}
      ${msg('Vocês tornaram o nosso Natal muito mais doce!', '')}
      ${msg('<b>Pedidos pra amanhã:</b> estamos quase encerrando. Se ainda não garantiu o seu, chama agora 👇', '')}
      <div style="width:${st ? 760 : 760}px;height:${st ? 640 : 590}px;border-radius:18px;border:8px solid #fff;${bg(ABERTO, 'center 45%')};box-shadow:0 2px 3px rgba(0,0,0,.1)"></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px">${fim(st, 'Chama no WhatsApp')}</div>`); } },
  { id: 'que-dia', fn: (w, h, st) => pg(w, h, bg(FOTO.abertoMaos, st ? 'center 55%' : 'center 50%'), `
    ${veu(.9, .05, .95)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      <div class="ant" style="font-size:${st ? 170 : 150}px;color:${C.ou}">Que dia!</div>
      <div class="tit" style="font-size:${st ? 64 : 56}px;margin-top:10px">Obrigado a cada cliente <i style="color:${C.ou}">que escolheu a Gran Dooces</i></div>
    </div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;color:${C.cr}">
      ${enc(st, 'Pedidos pra amanhã encerrando')}<div style="height:${st ? 24 : 18}px"></div>${pedido(C.ou, C.vi3, 'Garanta o seu')}
    </div>`) },
  { id: 'obrigado-gigante', fn: (w, h, st) => pg(w, h, `background:${C.cr};color:${C.vi}`, `
    <div style="position:absolute;top:${st ? 300 : 120}px;left:0;right:0;text-align:center">
      <div class="cav" style="font-size:${st ? 60 : 52}px;color:${C.vm}">de coração,</div>
      <div class="ant" style="font-size:${st ? 290 : 250}px;line-height:.88">OBRI<br>GADO</div>
      <div style="font-size:${st ? 90 : 76}px;margin-top:6px">❤️</div>
      <div style="font-size:${st ? 32 : 28}px;margin-top:${st ? 20 : 10}px;color:${C.tx}">por cada pedido de hoje</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">
      <div class="tit" style="font-size:${st ? 46 : 40}px;margin-bottom:${st ? 22 : 14}px">Ainda não pediu pra amanhã? <i style="color:${C.vm}">Corre!</i></div>
      ${enc(st, 'Estamos encerrando os pedidos')}<div style="height:${st ? 22 : 16}px"></div>${fim(st)}
    </div>`) },
  { id: 'gratidao-torta', fn: (w, h, st) => pg(w, h, bg(FOTO.tortaHD, st ? '42% center' : 'center 55%'), `
    ${veu(.9, .1, .95)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      ${fita('Gratidão', C.vm, '#fff', -3)}
      <div class="tit" style="font-size:${st ? 92 : 80}px;margin-top:${st ? 26 : 18}px">Obrigado por levar<br>a Gran Dooces <i style="color:${C.ou}">pra sua mesa</i></div>
    </div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;color:${C.cr}">
      <div style="font-size:${st ? 30 : 26}px;margin-bottom:${st ? 18 : 12}px">Torta Marlene e panetones: pedidos pra amanhã quase encerrando</div>
      ${pedido(C.ou, C.vi3, 'Encomende agora')}
    </div>`) },
  { id: 'caixas-sairam', fn: (w, h, st) => pg(w, h, bg(CAIXA2, st ? '45% center' : 'center 55%'), `
    ${veu(.9, .05, .95)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      <div class="tit" style="font-size:${st ? 90 : 78}px">Cada caixa que saiu hoje<br><i style="color:${C.ou}">levou um pedacinho de nós</i> ❤️</div>
      <div style="font-size:${st ? 32 : 28}px;margin-top:${st ? 22 : 14}px">Obrigado pela confiança!</div>
    </div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px">${enc(st)}<div style="height:${st ? 24 : 18}px"></div>${pedido(C.ou, C.vi3, 'Peça o seu')}</div>`) },
  { id: 'nosso-natal', fn: (w, h, st) => pg(w, h, bg(FOTO.panetoneArvore, st ? 'center 40%' : 'center 45%'), `
    ${veu(.95, .1, .95)}
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      <div class="cav" style="font-size:${st ? 56 : 48}px;color:${C.ou}">obrigado por fazer parte</div>
      <div class="tit" style="font-size:${st ? 120 : 104}px;margin-top:4px">do nosso <i style="color:${C.ou}">Natal</i> ✨</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${enc(st)}<div style="height:${st ? 24 : 18}px"></div>${fim(st)}</div>`) },
  { id: 'ultimo-aviso', fn: (w, h, st) => pg(w, h, `background:${C.vi3};color:${C.cr}`, `
    ${[0, 1].map(k => `<div style="position:absolute;left:-60px;right:-60px;${k ? `bottom:${st ? 560 : 330}px` : `top:${st ? 330 : 120}px`};height:${st ? 90 : 76}px;transform:rotate(${k ? 4 : -4}deg);background:repeating-linear-gradient(45deg,${C.ou} 0 40px,${C.vi3} 40px 80px)"></div>`).join('')}
    <div style="position:absolute;left:60px;right:60px;top:${st ? 560 : 290}px;text-align:center">
      <div class="caps" style="font-size:${st ? 28 : 24}px;letter-spacing:.3em;color:${C.ou}">Último aviso</div>
      <div class="ant" style="font-size:${st ? 150 : 128}px;margin-top:10px">Pedidos<br>pra amanhã</div>
      <div class="tit" style="font-size:${st ? 64 : 56}px;color:${C.ou};margin-top:8px"><i>prestes a encerrar</i></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">
      <div style="font-size:${st ? 30 : 26}px;margin-bottom:${st ? 20 : 14}px">E obrigado pela confiança de hoje ❤️</div>${fim(st)}</div>`) },
];
await render('h', itens);
