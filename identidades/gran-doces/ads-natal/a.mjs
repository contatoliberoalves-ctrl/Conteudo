// Grupo A · criativos de tráfego "com base no que já temos" (panetones e Torta Marlene).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node a.mjs [id] → ../saida/ads-natal/a/
import { C, P, FOTO, U, bg, marca, pedido, rs, render, INSTA } from './base.mjs';

// Estilos próprios deste grupo (títulos Fraunces com itálico dourado, selos, textura de chocolate).
const S = `<style>
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.95;letter-spacing:-.02em}
.tit i{font-style:italic;font-weight:700}
.selo{display:inline-flex;align-items:center;justify-content:center;text-align:center;border-radius:50%;font-weight:800;text-transform:uppercase;letter-spacing:.08em;line-height:1.05}
.choc{background:
  radial-gradient(120% 60% at 20% 10%,rgba(120,64,40,.55) 0%,transparent 60%),
  radial-gradient(90% 50% at 90% 80%,rgba(90,45,25,.6) 0%,transparent 60%),
  repeating-linear-gradient(135deg,rgba(255,255,255,.025) 0 2px,transparent 2px 14px),
  linear-gradient(160deg,#4A2618 0%,#2A140C 60%,#1C0C07 100%)}
</style>`;
const pg = (w, h, css, html) => `${S}<div class="pg" style="width:${w}px;height:${h}px;${css}">${html}</div>`;
const T = st => st ? 250 : 64, B = st => st ? 320 : 64;

// Gotas de chocolate escorrendo (borda inferior de uma faixa).
const gotas = (w, cor, alt) => {
  const xs = [40, 150, 230, 330, 470, 560, 690, 780, 900, 1000];
  const hs = [.55, .9, .4, 1, .6, .85, .45, 1, .5, .75];
  return xs.map((x, i) => { const g = 46 + (i % 3) * 12; return `<div style="position:absolute;left:${x * w / 1080}px;top:-2px;width:${g}px;height:${alt * hs[i]}px;background:${cor};border-radius:0 0 ${g / 2}px ${g / 2}px"></div>`; }).join('');
};

// Frase inteira num bloco acima da foto do panetone de pistache (círculo com selo de preço).
const cidade = (nome, w, h, st) => { const d = st ? 680 : 640, cy = st ? 620 : 372;
  return pg(w, h, `background:#EEF1DE;color:${C.ve}`, `
  <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;text-align:center">
    <div class="f" style="font-weight:900;font-style:italic;font-size:${st ? 150 : 124}px;line-height:.9;letter-spacing:-.03em">${nome},</div>
    <div class="caps" style="font-size:${st ? 32 : 26}px;margin-top:${st ? 24 : 14}px;letter-spacing:.22em;color:${C.vi}">prove o verdadeiro</div>
    <div class="tit" style="font-size:${st ? 96 : 78}px;margin-top:${st ? 14 : 8}px"><i>pistache</i> nesse Natal</div>
  </div>
  <div style="position:absolute;left:50%;top:${cy}px;transform:translateX(-50%);width:${d}px;height:${d}px;border-radius:50%;border:16px solid ${C.pist};outline:3px solid ${C.ve};outline-offset:10px;${bg(FOTO.pistache2, '50% 58%')};box-shadow:0 30px 60px rgba(14,74,47,.35)"></div>
  <div class="selo" style="position:absolute;right:${st ? 60 : 90}px;top:${cy + d * .02}px;width:${st ? 230 : 196}px;height:${st ? 230 : 196}px;background:${C.vi};color:${C.cr};transform:rotate(10deg);flex-direction:column;font-size:18px;box-shadow:0 14px 30px rgba(63,6,16,.35)">
    <div>650 g</div><div class="f" style="font-size:${st ? 50 : 42}px;letter-spacing:0;text-transform:none;color:${C.ou};margin-top:6px">${rs(P.pist.preco)}</div></div>
  <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;text-align:center">
    <div style="font-size:${st ? 30 : 26}px;color:#3F5A3A">Cobertura, recheio e grãos de pistache</div>
    <div style="margin-top:${st ? 30 : 20}px">${pedido(C.ve, C.cr)}</div>
    <div style="margin-top:${st ? 34 : 20}px">${marca(C.ve, st ? 34 : 28)}</div>
  </div>`); };

const itens = [
  // 1 · Presente pronto: foto da caixa de presente em tela cheia, cartão creme embaixo com laço.
  { id: 'panetone-caixa-presente', fn: (w, h, st) => pg(w, h, `${bg(FOTO.caixaVermelha, st ? '50% 30%' : '50% 34%')};background-size:${st ? 'auto 125%' : 'cover'}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(63,6,16,.85) 0%,rgba(63,6,16,0) 22%)"></div>
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px">${marca(C.cr, 40)}</div>
    <div style="position:absolute;left:56px;right:56px;bottom:${st ? 300 : 56}px;background:${C.cr};border-radius:36px;padding:${st ? '70px 56px 56px' : '58px 50px 46px'};text-align:center;color:${C.vi};box-shadow:0 30px 70px rgba(0,0,0,.45)">
      <div class="caps" style="position:absolute;top:-28px;left:50%;transform:translateX(-50%);background:${C.vm};color:${C.cr};padding:14px 30px;border-radius:99px;font-size:22px;white-space:nowrap">🎁 Presente de Natal</div>
      <div class="tit" style="font-size:${st ? 96 : 84}px">Presente <i style="color:${C.vm}">pronto</i><br>pra quem você ama</div>
      <div style="font-size:${st ? 32 : 28}px;margin-top:18px;color:#6B4A50">Panetone recheado na caixa de presente</div>
      <div style="margin-top:${st ? 36 : 28}px">${pedido(C.vi, C.cr)}</div>
    </div>`) },

  // 2 · Pergunta: fundo creme, pergunta enorme em cima e foto do panetone dentro de um arco.
  { id: 'ja-encomendou', fn: (w, h, st) => { const top = T(st), arco = st ? 820 : 600;
    return pg(w, h, `background:${C.cr};color:${C.vi}`, `
    <div style="position:absolute;top:${top}px;left:70px;right:70px">
      <div style="display:flex;justify-content:space-between;align-items:center">${marca(C.vi, 32)}<div class="caps" style="font-size:18px;color:${C.ou2}">Natal 2026</div></div>
      <div class="tit" style="font-size:${st ? 112 : 96}px;margin-top:${st ? 60 : 36}px">Você já <i style="color:${C.vm}">encomendou</i> seu panetone pro Natal?</div>
    </div>
    <div style="position:absolute;left:90px;right:90px;bottom:${B(st)}px;height:${arco}px;border-radius:450px 450px 30px 30px;${bg(FOTO.chocotone, st ? '50% 62%' : '50% 66%')};box-shadow:0 30px 60px rgba(63,6,16,.3)">
      <div style="position:absolute;left:0;right:0;bottom:-1px;height:200px;border-radius:0 0 30px 30px;background:linear-gradient(0deg,rgba(63,6,16,.9),rgba(63,6,16,0))"></div>
      <div style="position:absolute;left:0;right:0;bottom:34px;text-align:center">${pedido()}</div>
    </div>`); } },

  // 3 · Cardápio: os 4 panetones em cartões 2×2 com recortes e preços.
  { id: 'cardapio-panetones', fn: (w, h, st) => {
    const ch = st ? 470 : 400, img = st ? 260 : 210;
    const card = (f, p, extra = '') => `<div style="background:${C.cr};color:${C.vi};border-radius:28px;height:${ch}px;padding:22px 24px 24px;display:flex;flex-direction:column;align-items:center;text-align:center">
      <div style="height:${img}px;display:flex;align-items:flex-end;justify-content:center">${f}</div>
      <div class="f" style="font-weight:800;font-size:30px;line-height:1.05;margin-top:12px">${p.nome}</div>
      <div style="font-size:19px;color:#7A5A60;margin-top:6px">${p.peso}</div>
      <div style="margin-top:auto;display:flex;align-items:baseline;gap:10px"><span class="f" style="font-weight:900;font-size:46px;color:${C.vm}">${rs(p.preco)}</span></div>
      ${extra ? `<div style="font-size:19px;color:#7A5A60;margin-top:2px">${extra}</div>` : ''}</div>`;
    const im = (f, s) => `<img src="${U(f)}" style="height:${s}px;filter:drop-shadow(0 14px 16px rgba(63,6,16,.35))">`;
    const mini = `<div style="width:${img}px;height:${img}px;border-radius:50%;background:${C.vi};color:${C.ou};display:flex;flex-direction:column;align-items:center;justify-content:center"><div class="f" style="font-weight:900;font-style:italic;font-size:${st ? 76 : 60}px;line-height:1">mini</div><div class="caps" style="font-size:18px;margin-top:6px;color:${C.cr}">150 g</div></div>`;
    return pg(w, h, `background:radial-gradient(90% 60% at 50% 30%,${C.vi} 0%,${C.vi3} 85%);color:${C.cr}`, `
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;text-align:center">
      ${marca(C.ou, 34)}
      <div class="tit" style="font-size:${st ? 86 : 68}px;margin-top:${st ? 34 : 20}px">Panetones <i style="color:${C.ou}">de Natal</i></div>
    </div>
    <div style="position:absolute;left:50px;right:50px;top:${st ? 520 : 282}px;display:grid;grid-template-columns:1fr 1fr;gap:${st ? 26 : 20}px">
      ${card(im(FOTO.recPist, img), P.pist)}${card(im(FOTO.recDubai, img * .92), P.dubai)}
      ${card(im(FOTO.recChoc, img), P.choco, 'Ninho, Kinder ou Ninho c/ Nutella: R$ 129,99')}${card(mini, P.mini, 'pistache: R$ 39,99')}
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido()}</div>`); } },

  // 4 e 5 · Cidade (teste A/B Petrolina × Juazeiro): mesmo layout, só muda o nome da cidade.
  { id: 'pistache-petrolina', fn: (w, h, st) => cidade('Petrolina', w, h, st) },
  { id: 'pistache-juazeiro', fn: (w, h, st) => cidade('Juazeiro', w, h, st) },

  // 6 · Torta (pergunta): textura de chocolate, pergunta grande e três selos.
  { id: 'torta-sem-trigo-pergunta', fn: (w, h, st) => {
    const sel = (a, b, bgc, c) => `<div class="selo" style="width:${st ? 230 : 196}px;height:${st ? 230 : 196}px;background:${bgc};color:${c};flex-direction:column;font-size:${st ? 22 : 19}px;border:4px dashed rgba(255,255,255,.35)"><div class="f" style="font-size:${st ? 52 : 44}px;letter-spacing:0;text-transform:none;font-weight:900">${a}</div><div style="margin-top:4px">${b}</div></div>`;
    return pg(w, h, `color:${C.cr}`, `<div class="choc" style="position:absolute;inset:0"></div>
    <div style="position:absolute;top:${T(st)}px;left:70px;right:70px">
      ${marca(C.ou, 36).replace('text-align:center', 'text-align:left').replace('margin-right:-.42em', '')}
      <div class="tit" style="font-size:${st ? 118 : 100}px;margin-top:${st ? 80 : 44}px">Você já provou a torta de chocolate que <i style="color:${C.ou}">não leva trigo?</i></div>
    </div>
    <div style="position:absolute;left:60px;right:60px;top:${st ? 1010 : 720}px;display:flex;justify-content:space-between">
      ${sel('0%', 'trigo', C.ou, C.choc)}${sel('1,8', 'kg', C.vi, C.cr)}${sel('❄', 'gelada', C.cr, C.choc)}
    </div>
    <div style="position:absolute;left:70px;right:70px;bottom:${B(st)}px;display:flex;flex-direction:column;gap:${st ? 34 : 26}px">
      <div style="display:flex;align-items:baseline;justify-content:space-between;border-top:2px solid rgba(232,207,149,.4);padding-top:22px">
        <div class="f" style="font-weight:800;font-size:${st ? 52 : 46}px">${P.torta.nome}</div>
        <div class="f" style="font-weight:900;font-size:${st ? 58 : 52}px;color:${C.ou}">${rs(P.torta.preco)}</div></div>
      <div>${pedido()}</div>
    </div>`); } },

  // 7 · Torta (chegou no Vale): faixa de chocolate escorrendo sobre creme, manchete de anúncio.
  { id: 'torta-chegou-no-vale', fn: (w, h, st) => { const fx = st ? 640 : 430;
    return pg(w, h, `background:${C.cr};color:${C.choc}`, `
    <div class="choc" style="position:absolute;left:0;right:0;top:0;height:${fx}px"></div>
    <div style="position:absolute;left:0;right:0;top:${fx}px">${gotas(w, '#2A140C', st ? 150 : 110)}</div>
    <div style="position:absolute;top:${T(st)}px;left:60px;right:60px;text-align:center;color:${C.cr}">
      ${marca(C.ou, 38)}
      <div class="caps" style="display:inline-block;margin-top:${st ? 56 : 34}px;border:2px solid ${C.ou};color:${C.ou};padding:12px 26px;border-radius:99px;font-size:22px">Chegou no Vale</div>
    </div>
    <div style="position:absolute;left:70px;right:70px;top:${st ? 860 : 620}px;text-align:center">
      <div class="tit" style="font-size:${st ? 104 : 100}px">A melhor torta de chocolate <i style="color:${C.vm}">(sem trigo)</i> chegou no Vale</div>
      <div style="font-size:${st ? 30 : 26}px;margin-top:22px;color:#6B4A3A">${P.torta.nome} · ${P.torta.peso} · torta gelada · <b style="color:${C.vi};white-space:nowrap">R$ ${P.torta.preco}</b></div>
      <div style="display:flex;justify-content:center;gap:18px;margin-top:${st ? 70 : 40}px">${['Sem trigo', '1,8 kg', 'Gelada'].map(t => `<div class="caps" style="background:${C.choc};color:${C.ou};padding:${st ? '18px 30px' : '15px 26px'};border-radius:99px;font-size:${st ? 24 : 21}px">${t}</div>`).join('')}</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.choc, C.ou, 'Peça pelo WhatsApp')}</div>`); } },

  // 8 · Torta (peça gelada): ticket de pedido sobre fundo vinho com flocos, título em caixa.
  { id: 'torta-peca-gelada', fn: (w, h, st) => {
    const flocos = Array.from({ length: 22 }, (_, i) => `<div style="position:absolute;left:${40 + (i * 197) % 960}px;top:${40 + (i * 331) % (h - 120)}px;font-size:${24 + (i % 4) * 14}px;opacity:${.08 + (i % 3) * .05}">❄</div>`).join('');
    const lin = (a, b) => `<div style="display:flex;justify-content:space-between;align-items:baseline;padding:${st ? 18 : 13}px 0;border-bottom:2px dashed #D9C3B5;font-size:${st ? 30 : 26}px"><span>${a}</span><b>${b}</b></div>`;
    return pg(w, h, `background:linear-gradient(170deg,${C.vi} 0%,${C.vi3} 100%);color:${C.cr}`, `${flocos}
    <div style="position:absolute;top:${T(st)}px;bottom:${B(st)}px;left:70px;right:70px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center">
      <div>
        ${marca(C.ou, 34)}
        <div class="tit" style="font-size:${st ? 130 : 118}px;margin-top:${st ? 50 : 26}px;text-transform:uppercase;letter-spacing:-.01em;line-height:.9">Peça sua torta <i style="color:${C.ou};text-transform:none">gelada</i> de chocolate</div>
        <div style="display:flex;justify-content:center;gap:16px;margin-top:${st ? 44 : 30}px">${['❄ Gelada', 'Sem trigo', '1,8 kg'].map(t => `<div class="caps" style="border:2px solid ${C.ou};color:${C.ou};padding:${st ? '16px 28px' : '13px 24px'};border-radius:99px;font-size:${st ? 24 : 21}px">${t}</div>`).join('')}</div>
      </div>
      <div style="align-self:stretch;margin:0 40px;text-align:left;background:${C.cr};color:${C.choc};border-radius:22px;padding:${st ? '40px 46px 36px' : '28px 40px 24px'};box-shadow:0 30px 60px rgba(0,0,0,.4)">
        <div class="caps" style="font-size:18px;color:${C.ou2}">Seu pedido</div>
        <div class="f" style="font-weight:900;font-size:${st ? 56 : 46}px;margin:6px 0 4px">${P.torta.nome}</div>
        ${lin('Torta gelada de chocolate', P.torta.peso)}${lin('Leva trigo?', 'Não')}
        <div style="display:flex;justify-content:space-between;align-items:baseline;padding-top:${st ? 20 : 12}px"><span class="caps" style="font-size:20px">Total</span><span class="f" style="font-weight:900;font-size:${st ? 64 : 54}px;color:${C.vi}">${rs(P.torta.preco)}</span></div>
      </div>
      ${pedido()}
    </div>`); } },
];

await render('a', itens);
