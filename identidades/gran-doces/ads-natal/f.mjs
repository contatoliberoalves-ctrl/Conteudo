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


// Grupo F · novo tamanho 350 g, a partir de R$ 69,99 (fotos novas p350-*, fora do git).
const JAN = 'novas/p350-janela.jpg', MESA = 'novas/p350-mesa.jpg', MAO = 'novas/p350-mao.jpg';
const preco = (st, cor = C.ou) => `<div style="color:${C.cr}"><div class="caps" style="font-size:${st ? 24 : 20}px;letter-spacing:.24em;opacity:.9">A partir de</div><div class="ant" style="font-size:${st ? 150 : 124}px;color:${cor};line-height:.9">${rs('69,99', .9)}</div></div>`;
const selo = (st, rot = 8) => `<div style="width:${st ? 250 : 210}px;height:${st ? 250 : 210}px;border-radius:50%;background:${C.ou};color:${C.vi3};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(${rot}deg);box-shadow:0 20px 40px rgba(0,0,0,.4);outline:3px dashed ${C.vi};outline-offset:-14px"><div class="caps" style="font-size:18px;letter-spacing:.2em">Novo</div><div class="ant" style="font-size:${st ? 96 : 80}px;line-height:.9">350g</div><div class="caps" style="font-size:16px;letter-spacing:.2em">tamanho</div></div>`;
const rodape = st => st ? `<div style="position:absolute;left:0;right:0;bottom:170px;text-align:center;color:${C.ou}"><div style="width:120px;height:2px;background:${C.ou};margin:0 auto 18px;opacity:.6"></div>${marca(C.ou, 30)}<div style="font-size:22px;margin-top:8px;color:${C.cr};opacity:.85">${INSTA} · ${WHATS}</div></div>` : '';
const itens = [
  { id: 'novo-tamanho', fn: (w, h, st) => pg(w, h, bg(JAN, st ? '30% center' : 'center 40%'), `
    ${veu(.85, .05, .92)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      ${fita('Novidade na Gran Dooces', C.vm, '#fff', -3)}
      <div class="tit" style="font-size:${st ? 112 : 96}px;margin-top:${st ? 30 : 22}px">Novo tamanho<br><i style="color:${C.ou}">de panetone</i></div>
    </div>
    <div style="position:absolute;right:56px;top:${st ? 760 : 520}px">${selo(st)}</div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px">
      ${preco(st)}<div style="margin-bottom:14px">${pedido(C.ou, C.vi3, 'Encomende')}</div></div>`) },
  { id: 'ideal-presentear', fn: (w, h, st) => pg(w, h, bg(MESA, st ? '62% center' : 'center 60%'), `
    ${veu(.88, .1, .94)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      <div class="cav" style="font-size:${st ? 64 : 54}px;color:${C.ou};line-height:1">o presente certo 🎁</div>
      <div class="tit" style="font-size:${st ? 118 : 100}px;margin-top:8px">Ideal pra<br><i style="color:${C.ou}">presentear</i></div>
    </div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;color:${C.cr}">
      <div style="font-size:${st ? 32 : 28}px;margin-bottom:${st ? 18 : 12}px">Panetone artesanal de <b style="color:${C.ou}">350 g</b>, o novo tamanho</div>
      ${preco(st)}
      <div style="margin-top:${st ? 26 : 18}px">${pedido(C.ou, C.vi3, 'Encomende pelo WhatsApp')}</div>
    </div>`) },
  { id: 'cabe-na-mao', fn: (w, h, st) => pg(w, h, bg(MAO, st ? 'center 30%' : 'center 28%'), `
    ${veu(.8, .05, .97)}
    <div style="position:absolute;left:0;right:0;bottom:0;height:${st ? 60 : 55}%;background:linear-gradient(180deg,rgba(30,4,9,0) 0%,rgba(30,4,9,.97) 38%,#1E0409 100%)"></div>
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.ou, 30)}
      <div class="tit" style="font-size:${st ? 96 : 82}px;margin-top:${st ? 24 : 16}px">Cabe na mão.<br><i style="color:${C.ou}">Cabe no presente.</i></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${st ? 400 : B(st)}px;text-align:center;color:${C.cr}">
      <div style="display:inline-block;background:${C.vm};color:#fff;border-radius:99px;padding:12px 30px;font-size:${st ? 30 : 26}px;font-weight:700;margin-bottom:${st ? 16 : 10}px">Novo tamanho: 350 g</div>
      <div style="display:flex;justify-content:center">${preco(st)}</div>
      <div style="margin-top:${st ? 24 : 16}px">${pedido(C.ou, C.vi3, 'Peça o seu')}</div>
    </div>${rodape(st)}`) },
  { id: 'tres-tamanhos', fn: (w, h, st) => {
    const t = (g, v, novo) => `<div style="flex:1;background:${novo ? C.ou : 'rgba(250,243,234,.1)'};color:${novo ? C.vi3 : C.cr};border:2px solid ${C.ou};border-radius:20px;padding:${st ? '24px 10px' : '18px 8px'};text-align:center;position:relative;${novo ? 'transform:scale(1.08);box-shadow:0 18px 40px rgba(0,0,0,.4)' : ''}">${novo ? `<div class="caps" style="position:absolute;top:-16px;left:50%;transform:translateX(-50%);background:${C.vm};color:#fff;font-size:15px;padding:6px 14px;letter-spacing:.2em;white-space:nowrap">Novo</div>` : ''}<div class="ant" style="font-size:${st ? 70 : 60}px">${g}</div><div class="caps" style="font-size:15px;letter-spacing:.16em;margin:6px 0 4px;opacity:.8">a partir de</div><div class="tit" style="font-size:${st ? 40 : 34}px">${rs(v)}</div></div>`;
    return pg(w, h, bg(MESA, st ? '62% center' : 'center 55%'), `
    ${veu(.9, .15, .96)}
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;color:${C.cr}">
      <div class="tit" style="font-size:${st ? 96 : 82}px">Agora tem panetone<br><i style="color:${C.ou}">do seu tamanho</i></div>
    </div>
    <div style="position:absolute;left:50px;right:50px;bottom:${B(st) + (st ? 150 : 120)}px;display:flex;gap:18px;align-items:center">
      ${t('150g', '29,99')}${t('350g', '69,99', 1)}${t('650g', '119,99')}</div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.ou, C.vi3, 'Encomende pelo WhatsApp')}</div>`); } },
  { id: 'presente-350-selo', fn: (w, h, st) => pg(w, h, `background:${C.vi};color:${C.cr}`, `
    <div style="position:absolute;left:60px;right:60px;top:${T(st)}px;height:${st ? 930 : 850}px;border-radius:30px;${bg(JAN, 'center 45%')};box-shadow:0 30px 60px rgba(0,0,0,.45)"></div>
    <div style="position:absolute;left:36px;top:${T(st) - 26}px">${fita('Ideal pra presentear 🎁', C.ou, C.vi3, -4)}</div>
    <div style="position:absolute;right:40px;top:${T(st) + (st ? 760 : 640)}px">${selo(st, -8)}</div>
    <div style="position:absolute;left:60px;right:60px;bottom:${st ? 400 : B(st)}px">
      <div class="tit" style="font-size:${st ? 62 : 54}px;margin-bottom:${st ? 14 : 8}px">Panetone artesanal <i style="color:${C.ou}">350 g</i></div>
      <div style="display:flex;align-items:flex-end;justify-content:space-between">${preco(st)}<div style="margin-bottom:12px">${pedido(C.ou, C.vi3, 'Encomende')}</div></div>
    </div>${rodape(st)}`) },
];
await render('f', itens);
