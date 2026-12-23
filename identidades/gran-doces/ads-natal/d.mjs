// Grupo D: fatia da Torta Marlene em promoção, hoje, R$ 19,99 (pedido do cliente em 22/12).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node d.mjs [id]
import { C, FOTO, bg, marca, pedido, rs, INSTA, render } from './base.mjs';

const NOME = 'Torta Marlene', PRECO = '19,99';
const pg = (w, h, css, inner) => `<div class="pg" style="width:${w}px;height:${h}px;${css}">${inner}</div>`;
const T = st => (st ? 250 : 64), B = st => (st ? 320 : 64);

// Selo redondo de preço.
const selo = (d, fundo = C.vm, cor = '#fff') => `<div style="width:${d}px;height:${d}px;border-radius:50%;background:${fundo};color:${cor};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-8deg);box-shadow:0 18px 40px rgba(0,0,0,.4);border:6px dashed rgba(255,255,255,.55);outline:10px solid ${fundo}">
  <div class="caps" style="font-size:${d * .075}px;letter-spacing:.16em">Apenas</div>
  <div class="f" style="font-weight:900;font-size:${d * .27}px;line-height:1">${rs(PRECO, .9)}</div>
  <div class="caps" style="font-size:${d * .06}px;letter-spacing:.14em;margin-top:6px">a fatia</div></div>`;
const tag = (txt, fundo = C.ou, cor = C.vi3) => `<span class="caps" style="display:inline-block;background:${fundo};color:${cor};font-size:24px;padding:12px 24px;border-radius:99px">${txt}</span>`;

const itens = [
  // 1. Foto cheia da torta + "Hoje tem" + selo de preço.
  { id: 'fatia-hoje-tem', fn: (w, h, st) => pg(w, h, `${bg(FOTO.tortaHD, st ? '42% center' : 'center 60%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(40,5,12,.85) 0%,rgba(40,5,12,.2) ${st ? 38 : 34}%,rgba(40,5,12,0) 55%,rgba(40,5,12,.9) 100%)"></div>
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.cr, 36)}
      <div style="margin-top:${st ? 40 : 26}px">${tag('Promocional')}</div>
      <div class="f" style="font-weight:900;font-size:${st ? 120 : 108}px;line-height:.95;margin-top:18px">Hoje tem<br><i style="font-weight:600;color:${C.ou}">fatia</i> da</div>
      <div class="f" style="font-weight:900;font-size:${st ? 84 : 72}px;line-height:1">${NOME}</div>
    </div>
    <div style="position:absolute;right:${st ? 60 : 56}px;bottom:${st ? 560 : 250}px">${selo(st ? 330 : 290)}</div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div class="caps" style="font-size:20px;color:${C.ou};margin-bottom:20px">Torta gelada de chocolate</div>
      ${pedido(C.ou, C.vi3, 'Peça a sua no WhatsApp')}
    </div>`) },

  // 2. Tipográfico: preço gigante no vinho, torta num círculo.
  { id: 'fatia-preco-gigante', fn: (w, h, st) => pg(w, h, `background:radial-gradient(circle at 50% 30%,${C.vi},${C.vi3})`, `
    <div style="position:absolute;top:${T(st)}px;left:0;right:0">${marca(C.ou, 36)}</div>
    <div style="position:absolute;top:${st ? 400 : 170}px;left:50%;transform:translateX(-50%);width:${st ? 620 : 470}px;height:${st ? 620 : 470}px;border-radius:50%;${bg(FOTO.tortaLado, 'center 55%')};border:10px solid ${C.ou};box-shadow:0 30px 60px rgba(0,0,0,.5)"></div>
    <div style="position:absolute;top:${st ? 340 : 140}px;right:${st ? 90 : 150}px;transform:rotate(10deg)">${tag('Hoje', C.vm, '#fff')}</div>
    <div style="position:absolute;left:0;right:0;top:${st ? 1060 : 660}px;text-align:center;color:${C.cr}">
      <div class="caps" style="font-size:26px;color:${C.ou}">Fatia da ${NOME} · preço promocional</div>
      <div style="font-family:Anton;font-size:${st ? 300 : 270}px;line-height:1;color:${C.ou};margin-top:8px"><span style="font-size:.32em;vertical-align:.95em;margin-right:12px">R$</span>${PRECO}</div>
      <div class="f" style="font-weight:600;font-style:italic;font-size:40px;margin-top:-6px">apenas, a fatia</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.ou, C.vi3, 'Peça no WhatsApp')}</div>`) },

  // 3. Etiqueta de promoção pendurada sobre a foto vertical da torta.
  { id: 'fatia-etiqueta', fn: (w, h, st) => pg(w, h, `${bg(FOTO.tortaFrente, st ? 'center 60%' : 'center 70%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.75) 0%,rgba(25,4,8,0) 30%,rgba(25,4,8,0) 60%,rgba(25,4,8,.88) 100%)"></div>
    <div style="position:absolute;top:${T(st)}px;left:${st ? 70 : 64}px;color:${C.cr}">
      <div class="caps" style="font-size:24px;color:${C.ou}">Hoje na Gran Dooces</div>
      <div class="f" style="font-weight:900;font-size:${st ? 96 : 86}px;line-height:.95;margin-top:12px">Fatia da<br>${NOME}</div>
    </div>
    <div style="position:absolute;top:${st ? 640 : 380}px;right:${st ? 70 : 60}px;transform:rotate(7deg);transform-origin:top center">
      <div style="width:4px;height:${st ? 120 : 70}px;background:${C.ou};margin:0 auto"></div>
      <div style="position:relative;width:${st ? 360 : 330}px;background:${C.cr};color:${C.vi};padding:56px 30px 34px;text-align:center;clip-path:polygon(50% 0,100% 13%,100% 100%,0 100%,0 13%);box-shadow:0 20px 40px rgba(0,0,0,.4)">
        <div style="position:absolute;top:22px;left:50%;width:24px;height:24px;margin-left:-12px;border-radius:50%;background:${C.vi3}"></div>
        <div class="caps" style="font-size:22px;color:${C.vm};margin-top:8px">Promoção</div>
        <div class="f" style="font-weight:900;font-size:${st ? 100 : 92}px;line-height:1;margin:8px 0">${rs(PRECO, .9)}</div>
        <div class="caps" style="font-size:17px;color:${C.tx}">apenas · a fatia</div>
      </div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div class="f" style="font-style:italic;font-weight:500;font-size:36px;margin-bottom:22px">Gelada e cheia de chocolate.</div>
      ${pedido(C.ou, C.vi3, 'Garanta a sua no WhatsApp')}
    </div>`) },

  // 4. Folha de calendário "HOJE" + foto macro do granulado (split).
  { id: 'fatia-calendario-hoje', fn: (w, h, st) => {
    const fh = st ? 980 : 760;
    return pg(w, h, `background:${C.cr}`, `
    <div style="position:absolute;top:0;left:0;right:0;height:${fh}px;${bg(FOTO.tortaMacro, 'center')}"></div>
    <div style="position:absolute;top:${T(st)}px;left:0;right:0">${marca(C.cr, 36)}</div>
    <div style="position:absolute;top:${fh - (st ? 230 : 200)}px;left:50%;transform:translateX(-50%) rotate(-4deg);width:${st ? 340 : 300}px;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,.35);text-align:center">
      <div class="caps" style="background:${C.vm};color:#fff;font-size:26px;padding:16px 0;letter-spacing:.3em">Hoje</div>
      <div class="f" style="font-weight:900;font-size:${st ? 70 : 62}px;color:${C.vi};padding:22px 10px 26px;line-height:1">tem fatia</div>
    </div>
    <div style="position:absolute;left:0;right:0;top:${fh + (st ? 160 : 150)}px;text-align:center;color:${C.vi}">
      <div class="f" style="font-weight:800;font-size:${st ? 70 : 62}px;line-height:1">${NOME}</div>
      <div style="margin-top:${st ? 30 : 20}px;display:inline-flex;align-items:center;gap:18px">
        ${tag('Promocional', C.vi, C.ou)}
        <span class="f" style="font-weight:900;font-size:${st ? 86 : 78}px;color:${C.vm}"><span style="font-size:.4em;font-weight:700;color:${C.tx}">apenas </span>${rs(PRECO)}</span>
      </div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.vi, C.cr, 'Peça no WhatsApp')}<div class="caps" style="font-size:18px;color:${C.vi};margin-top:16px">${INSTA}</div></div>`); } },
  // 5. Aviso: fatias esgotadas, nova fornada amanhã (23/12).
  { id: 'marlene-esgotada', fn: (w, h, st) => pg(w, h, `${bg(FOTO.tortaLado, st ? 'center 55%' : 'center 62%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(40,5,12,.88) 0%,rgba(40,5,12,.35) ${st ? 34 : 30}%,rgba(40,5,12,.35) 55%,rgba(40,5,12,.94) 100%)"></div>
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.ou, 36)}
      <div class="f" style="font-weight:900;font-size:${st ? 92 : 82}px;line-height:1;margin-top:${st ? 60 : 36}px">Fatias da<br><i style="font-weight:600;color:${C.ou}">${NOME.replace('Torta ', '')}</i></div>
    </div>
    <div style="position:absolute;top:${st ? 760 : 470}px;left:0;right:0;display:flex;justify-content:center">
      <div style="transform:rotate(-9deg);border:10px solid ${C.vm};color:${C.vm};background:rgba(255,248,240,.93);padding:${st ? '22px 46px' : '18px 40px'};border-radius:18px;box-shadow:0 24px 50px rgba(0,0,0,.45);outline:3px solid ${C.vm};outline-offset:-22px">
        <div style="font-family:Anton;font-size:${st ? 150 : 128}px;line-height:1;letter-spacing:.04em">ESGOTADAS</div></div></div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div class="f" style="font-weight:800;font-size:${st ? 60 : 52}px;line-height:1.08">Amanhã teremos uma<br><i style="font-weight:500;color:${C.ou}">nova fornada!</i></div>
      <div style="font-size:${st ? 32 : 28}px;margin:${st ? 22 : 16}px 0 ${st ? 34 : 26}px;opacity:.95">Encomende e garanta a sua 🍫</div>
      ${pedido(C.ou, C.vi3, 'Encomende pelo WhatsApp')}
    </div>`) },
];

await render('d', itens);
