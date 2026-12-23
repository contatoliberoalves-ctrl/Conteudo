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
  // 2. Claro: título vinho no creme, foto em cartão grande, selo e preço.
  { id: 'ideal-presentear', fn: (w, h, st) => pg(w, h, `background:${C.cr};color:${C.vi}`, `
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px">
      <div class="cav" style="font-size:${st ? 58 : 50}px;color:${C.vm};line-height:1">o presente certo 🎁</div>
      <div class="tit" style="font-size:${st ? 112 : 96}px;margin-top:6px">Ideal pra <i style="color:${C.vm}">presentear</i></div>
    </div>
    <div style="position:absolute;left:60px;right:60px;top:${st ? 520 : 380}px;bottom:${st ? 140 : 60}px;border-radius:34px;${bg(MESA, 'center 62%')};box-shadow:0 30px 60px rgba(63,6,16,.28)">
      <div style="position:absolute;inset:0;border-radius:34px;background:linear-gradient(180deg,rgba(0,0,0,0) ${st ? 45 : 55}%,rgba(30,4,9,.9) 100%)"></div>
      <div style="position:absolute;right:-24px;top:-40px">${selo(st, 8)}</div>
      <div style="position:absolute;left:36px;right:36px;bottom:${st ? 210 : 30}px;display:flex;align-items:flex-end;justify-content:space-between">${preco(st)}<div style="margin-bottom:12px">${pedido(C.ou, C.vi3, 'Encomende')}</div></div>
    </div>`) },
  // 3. Foto da mão sem véu pesado: título no topo, painel vinho embaixo (cobre o fundo da sala).
  { id: 'cabe-na-mao', fn: (w, h, st) => pg(w, h, bg(MAO, st ? 'center 22%' : 'center 30%'), `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,4,9,.75) 0%,rgba(30,4,9,0) 26%)"></div>
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      <div class="tit" style="font-size:${st ? 100 : 86}px">Cabe na mão.<br><i style="color:${C.ou}">Cabe no presente.</i></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:${st ? 780 : 400}px;background:${C.vi};border-radius:46px 46px 0 0;box-shadow:0 -20px 50px rgba(0,0,0,.35)">
      <div style="position:absolute;left:60px;top:-34px">${fita('Novo tamanho · 350 g', C.ou, C.vi3, -3)}</div>
      <div style="position:absolute;left:60px;right:60px;top:${st ? 90 : 70}px;color:${C.cr};font-size:${st ? 32 : 28}px;line-height:1.35">Panetone artesanal no tamanho certo pra dar de presente 🎁</div>
      <div style="position:absolute;left:60px;right:60px;top:${st ? 210 : 170}px;display:flex;align-items:flex-end;justify-content:space-between">${preco(st)}<div style="margin-bottom:12px">${pedido(C.ou, C.vi3, 'Peça o seu')}</div></div>
    </div>${rodape(st)}`) },
  // 4. Três tamanhos: foto em cima, creme embaixo com cartões limpos.
  { id: 'tres-tamanhos', fn: (w, h, st) => {
    const t = (g, v, novo) => `<div style="flex:1;background:${novo ? C.vi : '#fff'};color:${novo ? C.cr : C.vi};border-radius:22px;padding:${st ? '30px 10px' : '22px 8px'};text-align:center;position:relative;box-shadow:0 14px 30px rgba(63,6,16,${novo ? .35 : .1});${novo ? 'transform:scale(1.1)' : ''}">${novo ? `<div class="caps" style="position:absolute;top:-18px;left:50%;transform:translateX(-50%);background:${C.ou};color:${C.vi3};font-size:15px;padding:7px 16px;letter-spacing:.2em;white-space:nowrap;border-radius:99px">Novo</div>` : ''}<div class="ant" style="font-size:${st ? 76 : 64}px;color:${novo ? C.ou : C.vi}">${g}</div><div class="caps" style="font-size:14px;letter-spacing:.16em;margin:8px 0 4px;opacity:.7">a partir de</div><div class="tit" style="font-size:${st ? 40 : 34}px">${rs(v)}</div></div>`;
    return pg(w, h, `background:${C.cr};color:${C.vi}`, `
    <div style="position:absolute;left:0;right:0;top:0;height:${st ? 860 : 560}px;${bg(JAN, st ? '35% 40%' : 'center 40%')};border-radius:0 0 46px 46px"></div>
    <div style="position:absolute;top:${st ? 900 : 590}px;left:60px;right:60px;text-align:center">
      <div class="tit" style="font-size:${st ? 92 : 76}px">Panetone do <i style="color:${C.vm}">seu tamanho</i></div>
    </div>
    <div style="position:absolute;left:70px;right:70px;top:${st ? 1110 : 760}px;display:flex;gap:20px;align-items:center">${t('150g', '29,99')}${t('350g', '69,99', 1)}${t('650g', '119,99')}</div>
    <div style="position:absolute;left:0;right:0;bottom:${st ? 340 : 64}px;text-align:center">${pedido(C.vi, C.cr, 'Encomende pelo WhatsApp')}</div>`); } },
  // 5. Mesmo espírito do 1: foto cheia (mesa, com a caixa do Noel), faixa diagonal "Ideal pra presentear".
  { id: 'presente-350-selo', fn: (w, h, st) => pg(w, h, bg(MESA, st ? '60% center' : 'center 58%'), `
    ${veu(.7, 0, .9)}
    <div style="position:absolute;top:${st ? 330 : 150}px;left:-80px;right:-80px;transform:rotate(-6deg);background:${C.vm};color:#fff;text-align:center;padding:${st ? '24px 0' : '18px 0'};box-shadow:0 16px 36px rgba(0,0,0,.35)"><span class="caps" style="font-size:${st ? 34 : 30}px;letter-spacing:.3em">🎁 Ideal pra presentear 🎁</span></div>
    <div style="position:absolute;top:${T(st) - 30}px;left:0;right:0">${marca(C.ou, 30)}</div>
    <div style="position:absolute;right:56px;top:${st ? 620 : 330}px">${selo(st, 8)}</div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;color:${C.cr}">
      <div class="tit" style="font-size:${st ? 64 : 56}px;margin-bottom:${st ? 16 : 10}px">Panetone artesanal <i style="color:${C.ou}">350 g</i></div>
      <div style="display:flex;align-items:flex-end;justify-content:space-between">${preco(st)}<div style="margin-bottom:12px">${pedido(C.ou, C.vi3, 'Encomende')}</div></div>
    </div>`) },
];
await render('f', itens);
