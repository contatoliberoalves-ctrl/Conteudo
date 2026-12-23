// Grupo E · urgência e emoção (23/12): "já encomendou?", chega de panetone seco/com cheiro de mofo,
// "sua família merece um artesanal e fresco", últimos pedidos para o Natal e presente (com as embalagens).
// Fatos: só os do base.mjs (preços, embalagem inclusa, Mini Jesus no panetone de 650 g). Sem prazos inventados.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node e.mjs [id] → ../saida/ads-natal/e/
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

const itens = [
  // 1. "Já encomendou seu panetone?" — pergunta gigante, chocolate aberto, contador de dias como etiquetas.
  { id: 'ja-encomendou', fn: (w, h, st) => pg(w, h, `${bg(ABERTO, st ? '58% center' : 'center 45%')}`, `
    ${veu(.85, .15, .95)}
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.ou, 34)}
      <div class="tit" style="font-size:${st ? 118 : 104}px;margin-top:${st ? 50 : 26}px">Já <i style="color:${C.ou}">encomendou</i><br>seu panetone?</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div style="margin-bottom:${st ? 26 : 18}px">${fita('Últimos pedidos para o Natal', C.vm, '#fff', -2)}</div>
      <div style="font-size:${st ? 32 : 28}px;margin-bottom:${st ? 30 : 22}px">Recheio que escorre, feito sob encomenda 🍫</div>
      ${pedido(C.ou, C.vi3, 'Garanta o seu no WhatsApp')}
    </div>`) },

  // 2. Chega de panetone com cheiro de mofo — comparação "o de sempre" x "o da Gran" (riscos à mão).
  { id: 'chega-de-mofo', fn: (w, h, st) => pg(w, h, `background:${C.cr};color:${C.tx}`, `
    <div style="position:absolute;top:${T(st)}px;left:70px;right:70px;text-align:center">
      <div class="tit" style="font-size:${st ? 104 : 88}px">Chega de panetone<br>com <span style="position:relative;display:inline-block;color:${C.vm}"><i>cheiro de mofo</i><svg viewBox="0 0 400 40" preserveAspectRatio="none" style="position:absolute;left:-2%;right:-2%;bottom:-14px;width:104%;height:24px"><path d="M4 30 C 90 6, 200 36, 396 10" stroke="${C.vm}" stroke-width="7" fill="none" stroke-linecap="round"/></svg></span></div>
    </div>
    <div style="position:absolute;top:${st ? 640 : 380}px;left:60px;right:60px;display:flex;gap:22px">
      <div style="flex:1;background:#E9E2D8;border-radius:22px;padding:30px 26px;color:#7A6E66">
        <div class="caps" style="font-size:18px;letter-spacing:.2em">O de sempre</div>
        ${['Seco', 'Cheiro de mofo', 'Recheio que some', 'Massa dura'].map(t => `<div style="font-size:${st ? 40 : 34}px;font-weight:700;margin-top:18px;position:relative;display:block"><span style="position:relative">✕ ${t}<span style="position:absolute;left:0;right:0;top:52%;height:3px;background:#9A8E85"></span></span></div>`).join('')}
      </div>
      <div style="flex:1.15;background:${C.vi};border-radius:22px;padding:30px 26px;color:${C.cr};box-shadow:0 20px 40px rgba(63,6,16,.35);transform:rotate(1.5deg)">
        <div class="caps" style="font-size:18px;letter-spacing:.2em;color:${C.ou}">O da Gran Dooces</div>
        ${['Artesanal', 'Fresquinho', 'Recheio que escorre', 'Feito sob encomenda'].map(t => `<div style="font-size:${st ? 40 : 34}px;font-weight:800;margin-top:18px">✓ ${t}</div>`).join('')}
      </div>
    </div>
    <div style="position:absolute;left:60px;right:60px;top:${st ? 1130 : 790}px;height:${st ? 330 : 330}px;border-radius:22px;${bg(FOTO.abertoMaos, 'center 40%')}"></div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.vi, C.cr, 'Encomende o seu')}</div>`) },

  // 3. Chega de panetone seco — macro do recheio escorrendo em tela cheia, frase em duas linhas.
  { id: 'chega-de-seco', fn: (w, h, st) => pg(w, h, `${bg(FOTO.abertoChoc, st ? '40% center' : 'center 35%')}`, `
    ${veu(.8, .05, .92)}
    <div style="position:absolute;top:${T(st)}px;left:64px;right:64px;color:${C.cr}">
      <div class="ant" style="font-size:${st ? 150 : 128}px">Chega de<br>panetone <span style="color:${C.ou}">seco.</span></div>
    </div>
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;color:${C.cr}">
      <div class="tit" style="font-size:${st ? 72 : 62}px">Aqui o recheio<br><i style="color:${C.ou}">escorre</i> 🤤</div>
      <div style="font-size:${st ? 30 : 26}px;margin:${st ? 22 : 16}px 0 ${st ? 30 : 22}px;opacity:.95">Chocotone recheado a partir de ${rs(P.choco.preco, .9)}</div>
      ${pedido(C.ou, C.vi3, 'Peça o seu no WhatsApp')}
    </div>`) },

  // 4. Sua família merece — emocional, foto do panetone na árvore iluminada, texto suave.
  { id: 'familia-merece', fn: (w, h, st) => pg(w, h, `${bg(FOTO.panetoneArvore, st ? 'center 40%' : 'center 45%')}`, `
    ${veu(.7, .05, .93)}
    <div style="position:absolute;top:${T(st)}px;left:0;right:0">${marca(C.cr, 34)}</div>
    <div style="position:absolute;left:60px;right:60px;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div class="cav" style="font-size:${st ? 64 : 56}px;color:${C.ou};line-height:1">neste Natal,</div>
      <div class="tit" style="font-size:${st ? 96 : 84}px;margin-top:6px">sua família merece<br>um panetone <i style="color:${C.ou}">artesanal</i><br>e fresquinho</div>
      <div style="font-size:${st ? 30 : 26}px;margin:${st ? 26 : 18}px 0 ${st ? 30 : 22}px;opacity:.92">Feito por nós, do nosso jeito, pra sua mesa ♥</div>
      ${pedido(C.ou, C.vi3, 'Encomende pelo WhatsApp')}
    </div>`) },

  // 5. Últimos pedidos — faixas de "atenção" cruzadas sobre a foto das caixas.
  { id: 'ultimos-pedidos', fn: (w, h, st) => {
    const faixa = (txt, top, rot, cor, fg) => `<div style="position:absolute;left:-80px;right:-80px;top:${top}px;transform:rotate(${rot}deg);background:${cor};color:${fg};padding:16px 0;white-space:nowrap;overflow:hidden;box-shadow:0 14px 30px rgba(0,0,0,.35)"><div class="ant" style="font-size:44px;letter-spacing:.06em">${Array(6).fill(txt).join(' &nbsp;✦&nbsp; ')}</div></div>`;
    return pg(w, h, `${bg(CAIXA, st ? '45% center' : 'center 60%')}`, `
    ${veu(.9, .35, .95)}
    ${faixa('Últimos pedidos', st ? 230 : 70, -6, C.ou, C.vi3)}
    <div style="position:absolute;top:${st ? 480 : 230}px;left:0;right:0;text-align:center;color:${C.cr}">
      <div class="ant" style="font-size:${st ? 190 : 160}px;color:#fff">Últimos<br><span style="color:${C.ou}">pedidos</span></div>
      <div class="tit" style="font-size:${st ? 64 : 54}px;margin-top:${st ? 22 : 14}px">de panetone <i>para o Natal</i></div>
    </div>
    ${faixa('Garanta o seu', st ? 1270 : 820, 5, C.vm, '#fff')}
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div style="font-size:${st ? 28 : 24}px;margin-bottom:18px">Embalagem de presente inclusa 🎁</div>
      ${pedido(C.ou, C.vi3, 'Encomende agora no WhatsApp')}
    </div>`); } },

  // 6. Conversa de WhatsApp em família (urgência + emoção).
  { id: 'zap-familia', fn: (w, h, st) => {
    const msg = (lado, txt, hora) => `<div style="display:flex;justify-content:${lado === 'eu' ? 'flex-end' : 'flex-start'};margin:${st ? 22 : 14}px 0"><div style="max-width:84%;background:${lado === 'eu' ? '#D9FDD3' : '#fff'};color:#111;border-radius:${lado === 'eu' ? '22px 6px 22px 22px' : '6px 22px 22px 22px'};padding:${st ? '18px 22px 10px' : '14px 20px 8px'};font-size:${st ? 42 : 36}px;line-height:1.25;box-shadow:0 2px 2px rgba(0,0,0,.08)">${txt}<div style="text-align:right;font-size:16px;color:#667781;margin-top:4px">${hora}${lado === 'eu' ? ' ✓✓' : ''}</div></div></div>`;
    return pg(w, h, `background:#EFE7DD;color:#111`, `
    <div style="position:absolute;inset:0;opacity:.5;background-image:radial-gradient(rgba(0,0,0,.05) 2px,transparent 2px);background-size:26px 26px"></div>
    <div style="position:absolute;top:${st ? 200 : 0}px;left:0;right:0;height:${st ? 120 : 108}px;background:#075E54;color:#fff;display:flex;align-items:center;gap:20px;padding:0 34px">
      <div style="width:64px;height:64px;border-radius:50%;${bg(FOTO.chocotone, 'center 55%')}"></div>
      <div><div style="font-size:30px;font-weight:700">Família 🎄❤️</div><div style="font-size:19px;opacity:.85">Mãe, Pai, Ju, Vó, você</div></div></div>
    <div style="position:absolute;top:${st ? 350 : 128}px;left:34px;right:34px">
      ${msg('ela', '<b style="color:#C2185B;font-size:.7em">Mãe</b><br>Quem vai levar o panetone da ceia esse ano? 👀', '19:02')}
      ${msg('ela', '<b style="color:#1E88E5;font-size:.7em">Ju</b><br>Pelo amor, aquele seco do ano passado não 😂', '19:03')}
      ${msg('eu', 'Deixa comigo. Já encomendei na <b>Gran Dooces</b> 😌🍫', '19:05')}
      ${msg('ela', '<b style="color:#8E24AA;font-size:.7em">Vó</b><br>Esse é o que escorre chocolate? Me guarda um pedaço ❤️', '19:06')}
    </div>
    <div style="position:absolute;left:40px;right:40px;bottom:${B(st)}px;background:${C.vi};color:${C.cr};border-radius:26px;padding:${st ? '30px 30px' : '22px 26px'};text-align:center;box-shadow:0 20px 40px rgba(63,6,16,.3)">
      <div class="tit" style="font-size:${st ? 56 : 46}px">Seja quem leva <i style="color:${C.ou}">o panetone</i></div>
      <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-top:14px;font-size:${st ? 30 : 26}px">${zap(C.ou, 34)}<span>Últimos pedidos:</span><b style="color:${C.ou}">${WHATS}</b></div>
    </div>`); } },

  // 7. Presente: "O presente que já chega embrulhado" — caixa carrossel em destaque, laço desenhado.
  { id: 'presente-embrulhado', fn: (w, h, st) => pg(w, h, `background:${C.vi};color:${C.cr}`, `
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center">
      ${marca(C.ou, 32)}
      <div class="tit" style="font-size:${st ? 100 : 84}px;margin-top:${st ? 40 : 22}px">O presente que<br>já chega <i style="color:${C.ou}">embrulhado</i></div>
    </div>
    <div style="position:absolute;left:70px;right:70px;top:${st ? 640 : 380}px;height:${st ? 760 : 560}px;border:14px solid #fff;box-shadow:0 30px 60px rgba(0,0,0,.4);transform:rotate(-2deg);${bg(CAIXA2, '55% center')}">
      <div style="position:absolute;right:-30px;top:-34px;transform:rotate(12deg)">${fita('Embalagem inclusa', C.ou, C.vi3, 0)}</div>
      <div style="position:absolute;left:-26px;bottom:${st ? 40 : 26}px;transform:rotate(-6deg);background:#fff;color:${C.vi};padding:14px 24px 14px 40px;clip-path:polygon(22px 0,100% 0,100% 100%,22px 100%,0 50%);box-shadow:0 10px 20px rgba(0,0,0,.25)"><div class="cav" style="font-size:40px;line-height:1">Para: quem você ama ♥</div></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">
      <div style="font-size:${st ? 30 : 26}px;margin-bottom:${st ? 26 : 18}px">🎁 + Mini Jesus de brinde no panetone de 650 g</div>
      ${pedido(C.ou, C.vi3, 'Encomende o presente')}
    </div>`) },

  // 8. Presente: lista de Natal riscando nomes (humor + emoção).
  { id: 'presente-lista', fn: (w, h, st) => {
    const itensL = [['Mãe', 1], ['Sogra', 1], ['Chefe', 1], ['Amigo secreto', 1], ['Professora do filho', 0]];
    return pg(w, h, `background:#F3E6D6;color:${C.tx}`, `
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center">
      <div class="tit" style="font-size:${st ? 92 : 76}px">Lista de presentes<br><i style="color:${C.vm}">resolvida</i> em 1 pedido</div>
    </div>
    <div style="position:absolute;top:${st ? 560 : 300}px;left:60px;width:${st ? 520 : 470}px;background:#FFFDF6;padding:${st ? '46px 40px' : '34px 32px'};transform:rotate(-3deg);box-shadow:0 22px 44px rgba(0,0,0,.2);background-image:repeating-linear-gradient(180deg,transparent 0 ${st ? 69 : 57}px,rgba(109,15,30,.14) ${st ? 69 : 57}px ${st ? 71 : 59}px)">
      <div class="cav" style="font-size:${st ? 54 : 46}px;color:${C.vm};line-height:1.2">Presentes de Natal 🎄</div>
      ${itensL.map(([n, ok]) => `<div class="cav" style="font-size:${st ? 50 : 42}px;line-height:1.38;color:${ok ? '#9A8B80' : C.tx}">${ok ? '☑' : '☐'} <span style="${ok ? `text-decoration:line-through;text-decoration-color:${C.vm};text-decoration-thickness:4px` : ''}">${n}</span></div>`).join('')}
    </div>
    <div style="position:absolute;top:${st ? 520 : 270}px;right:50px;width:${st ? 430 : 400}px;height:${st ? 700 : 540}px;border-radius:24px;${bg(CAIXAB, 'center 60%')};box-shadow:0 26px 50px rgba(0,0,0,.3);transform:rotate(3deg)"></div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">
      <div style="font-size:${st ? 30 : 26}px;margin-bottom:${st ? 24 : 16}px">Panetone artesanal + embalagem de presente inclusa 🎁<br><b>10% de desconto</b> a partir de 10 unidades</div>
      ${pedido(C.vi, C.cr, 'Encomende pelo WhatsApp')}
    </div>`); } },

  // 9. Presente: "Ninguém esquece quem dá um presente assim" — emocional, caixa vermelha + panetone.
  { id: 'presente-lembrado', fn: (w, h, st) => pg(w, h, `${bg(CAIXA, st ? '40% center' : 'center 55%')}`, `
    ${veu(.86, .1, .95)}
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center;color:${C.cr}">
      <div class="cav" style="font-size:${st ? 60 : 52}px;color:${C.ou};line-height:1">Ninguém esquece</div>
      <div class="tit" style="font-size:${st ? 104 : 90}px;margin-top:6px">quem dá um<br>presente <i style="color:${C.ou}">assim</i></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div style="display:flex;justify-content:center;gap:14px;margin-bottom:${st ? 30 : 22}px;flex-wrap:wrap">
        ${['🎁 Caixa de presente inclusa', '✨ Mini Jesus de brinde'].map(t => `<span style="background:rgba(250,243,234,.14);border:1.5px solid ${C.ou};border-radius:99px;padding:12px 22px;font-size:${st ? 26 : 23}px;font-weight:700">${t}</span>`).join('')}</div>
      ${pedido(C.ou, C.vi3, 'Últimos pedidos no WhatsApp')}
    </div>`) },

  // 10. Urgência tipográfica: "Natal não espera" com relógio/ampulheta desenhada e o chocolate.
  { id: 'natal-nao-espera', fn: (w, h, st) => {
    const d = st ? 560 : 440;
    return pg(w, h, `background:radial-gradient(circle at 50% 45%,${C.vi},${C.vi3} 75%);color:${C.cr}`, `
    <div style="position:absolute;top:${T(st)}px;left:0;right:0;text-align:center">
      ${marca(C.ou, 32)}
      <div class="ant" style="font-size:${st ? 140 : 116}px;margin-top:${st ? 40 : 22}px">O Natal <span style="color:${C.ou}">não espera</span></div>
    </div>
    <div style="position:absolute;left:50%;top:${st ? 640 : 360}px;transform:translateX(-50%);width:${d}px;height:${d}px;border-radius:50%;${bg(ABERTO, '55% 45%')};border:12px solid ${C.ou};box-shadow:0 0 0 14px rgba(232,207,149,.18),0 30px 60px rgba(0,0,0,.45)">
      ${Array.from({ length: 12 }, (_, i) => `<div style="position:absolute;left:50%;top:50%;width:6px;height:${i % 3 ? 16 : 30}px;background:${C.ou};transform:translate(-50%,-50%) rotate(${i * 30}deg) translateY(-${d / 2 - 34}px)"></div>`).join('')}
      <div style="position:absolute;left:50%;top:50%;width:10px;height:${d * .3}px;background:#fff;border-radius:6px;transform-origin:50% 100%;transform:translate(-50%,-100%) rotate(-30deg)"></div>
      <div style="position:absolute;left:50%;top:50%;width:7px;height:${d * .4}px;background:${C.ou};border-radius:6px;transform-origin:50% 100%;transform:translate(-50%,-100%) rotate(60deg)"></div>
      <div style="position:absolute;left:50%;top:50%;width:26px;height:26px;border-radius:50%;background:${C.ou};transform:translate(-50%,-50%)"></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">
      <div class="tit" style="font-size:${st ? 60 : 50}px">Últimos pedidos de <i style="color:${C.ou}">panetone</i></div>
      <div style="font-size:${st ? 28 : 24}px;margin:${st ? 18 : 12}px 0 ${st ? 28 : 20}px;opacity:.9">Artesanal, fresquinho e com embalagem de presente</div>
      ${pedido(C.ou, C.vi3, 'Garanta o seu agora')}
    </div>`); } },
];

await render('e', itens);
