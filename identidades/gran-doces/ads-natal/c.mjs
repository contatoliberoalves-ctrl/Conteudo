// Grupo C: variações de tratamento (cartão flutuante, split, círculo, recorte em cor viva,
// colagem, tipografia vazada, bilhete à mão, faixa diagonal, minimalista, torta tipográfica).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node c.mjs [id]
import { C, P, FOTO, U, bg, marca, zap, pedido, rs, WHATS, render } from './base.mjs';

const pg = (w, h, css, inner) => `<div class="pg" style="width:${w}px;height:${h}px;${css}">${inner}</div>`;
// Margens seguras do stories: 230 px em cima, 300 px embaixo.
const T = st => (st ? 250 : 64), B = st => (st ? 320 : 64);
const sombra = 'filter:drop-shadow(0 40px 50px rgba(0,0,0,.45)) drop-shadow(0 10px 14px rgba(0,0,0,.3))';

const itens = [
  // 1. Bilhete de Natal escrito à mão, preso na foto da caixa branca.
  { id: 'caixa-carinho-antes-de-abrir', fn: (w, h, st) => pg(w, h, `${bg(FOTO.caixaBranca, st ? '45% 40%' : '45% 62%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,4,8,.55) 0%,rgba(20,4,8,0) ${st ? 24 : 18}%,rgba(20,4,8,0) 60%,rgba(20,4,8,.92) 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.cr, 40)}</div>
    <div style="position:absolute;top:${st ? 400 : 190}px;right:${st ? 56 : 48}px;width:${st ? 560 : 500}px;transform:rotate(4deg);background:#FFFDF6;padding:${st ? '64px 46px 44px' : '54px 40px 36px'};box-shadow:0 26px 50px rgba(0,0,0,.45);background-image:repeating-linear-gradient(180deg,transparent 0 51px,rgba(109,15,30,.13) 51px 53px)">
      <div style="position:absolute;top:-26px;left:50%;width:170px;height:52px;transform:translateX(-50%) rotate(-5deg);background:rgba(232,207,149,.85);box-shadow:0 2px 4px rgba(0,0,0,.15)"></div>
      <div style="font-family:Caveat;font-weight:700;font-size:${st ? 76 : 68}px;line-height:1;color:${C.vi}">Quem recebe sente o <span style="color:${C.vm};text-decoration:underline;text-decoration-thickness:5px;text-underline-offset:8px">carinho</span> antes de abrir ♥</div>
      <div style="font-family:Caveat;font-weight:600;font-size:${st ? 40 : 36}px;color:${C.tx};margin-top:18px;text-align:right">— Gran Dooces</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div class="caps" style="font-size:22px;color:${C.ou}">Panetone 650 g · caixa de presente decorada</div>
      <div class="f" style="font-weight:800;font-size:${st ? 64 : 58}px;margin:10px 0 26px"><span style="font-size:.5em;font-weight:600">a partir de </span>${rs(P.choco.preco)}</div>
      ${pedido(C.ou, C.vi3, 'Peça no WhatsApp')}
    </div>`) },

  // 2. Split horizontal: foto do panetone aberto em cima, cor sólida creme embaixo.
  { id: 'ceia-sobremesa-resolvida', fn: (w, h, st) => {
    const fh = st ? 1000 : 600;
    return pg(w, h, `background:${C.cr}`, `
    <div style="position:absolute;top:0;left:0;right:0;height:${fh}px;${bg(FOTO.abertoChoc2, st ? '42% 50%' : '45% 45%')}"></div>
    <div style="position:absolute;right:${st ? 70 : 60}px;top:${st ? 600 : 300}px;width:${st ? 380 : 320}px;background:#fff;padding:12px 12px 6px;transform:rotate(4deg);box-shadow:0 20px 40px rgba(0,0,0,.4)"><div style="height:${st ? 290 : 230}px;${bg(FOTO.tortaHD, '42% 55%')}"></div><div style="font-family:Caveat;font-weight:700;font-size:${st ? 40 : 34}px;color:${C.vi};text-align:center">Torta Marlene</div></div>
    <div style="position:absolute;top:${fh - 40}px;left:64px;background:${C.vm};color:#fff;padding:14px 26px;border-radius:8px" class="caps"><span style="font-size:24px">Ceia de Natal</span></div>
    <div style="position:absolute;top:${fh + 56}px;left:64px;right:64px;color:${C.tx}">
      <div style="font-family:'Playfair Display';font-weight:900;font-size:${st ? 84 : 78}px;line-height:1.02;letter-spacing:-.01em">A sobremesa da sua <i style="color:${C.vm}">ceia</i> já está resolvida</div>
      <div style="font-size:${st ? 36 : 30}px;line-height:1.35;margin-top:20px;color:#5a3a3e">Panetone recheado ou Torta Marlene:<br>escolha o que fecha a noite em família.</div>
      <div style="display:flex;align-items:baseline;gap:14px;margin-top:${st ? 40 : 26}px;color:${C.vm}"><span class="caps" style="font-size:20px">Panetones a partir de</span><span class="f" style="font-weight:800;font-size:${st ? 76 : 64}px;line-height:1">${rs(P.choco.preco)}</span></div>
    </div>
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;display:flex;justify-content:space-between;align-items:center">
      ${pedido(C.vm, '#fff', 'Veja os sabores no WhatsApp')}
      ${marca(C.vi, 36)}
    </div>`); } },

  // 3. Foto em tela cheia com texto num cartão branco flutuante.
  { id: 'chocotone-ninho-nutella', fn: (w, h, st) => pg(w, h, `${bg(FOTO.chocotone, '50% 100%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(40,4,10,.75) 0%,rgba(40,4,10,0) ${st ? 40 : 34}%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca('#fff', 36)}</div>
    <div style="position:absolute;left:56px;right:56px;top:${st ? 360 : 140}px;background:#fff;border-radius:28px;padding:${st ? '34px 40px' : '26px 34px'};box-shadow:0 24px 60px rgba(0,0,0,.4);display:flex;gap:26px;align-items:center">
      <div style="flex:1">
        <div class="caps" style="font-size:17px;color:${C.vm}">Chocotone Recheado · 650 g</div>
        <div class="f" style="font-weight:800;font-size:${st ? 50 : 42}px;line-height:1.04;color:${C.choc};margin:8px 0 12px">Ninho, Kinder ou <span style="font-style:italic;color:${C.vm}">Ninho c/ Nutella</span></div>
        <div style="display:flex;align-items:center;gap:12px">${zap('#25A244', 34)}<span class="f" style="font-weight:800;font-size:32px;color:${C.choc}">${WHATS}</span></div>
      </div>
      <div style="background:${C.vm};color:#fff;border-radius:20px;padding:16px 20px;text-align:center;line-height:1"><div class="caps" style="font-size:13px">a partir de</div><div class="f" style="font-weight:800;font-size:44px;margin-top:4px">${rs(P.choco.preco)}</div><div style="font-size:14px;margin-top:6px;opacity:.9">Nobre 119,99<br>demais 129,99</div></div>
    </div>`) },

  // 4. Faixa diagonal estilo promoção sobre a foto da caixa vermelha.
  { id: 'natal-chegando-garantido', fn: (w, h, st) => {
    const fita = (txt, rot, top, cor, fundo, fs) => `<div style="position:absolute;left:-200px;right:-200px;top:${top}px;transform:rotate(${rot}deg);background:${fundo};color:${cor};padding:14px 0;white-space:nowrap;overflow:hidden;box-shadow:0 14px 30px rgba(0,0,0,.35);font-family:'Bebas Neue';font-size:${fs}px;letter-spacing:.06em;text-align:center">${txt}</div>`;
    const rep = s => Array(8).fill(s).join(' ');
    return pg(w, h, `${bg(FOTO.panetoneArvore, st ? '50% 100%' : '50% 72%')}${st ? ';background-size:1411px auto' : ''}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,0,4,.85) 0%,rgba(20,0,4,.35) ${st ? 38 : 32}%,rgba(20,0,4,0) 50%,rgba(20,0,4,0) 70%,rgba(20,0,4,.9) 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.cr, 40)}</div>
    <div style="position:absolute;top:${st ? 400 : 175}px;left:60px;right:60px;text-align:center;color:#fff;font-family:Anton;font-size:${st ? 104 : 92}px;line-height:.98;text-transform:uppercase;text-shadow:0 6px 30px rgba(0,0,0,.5)">Seu panetone de Natal já está <span style="color:${C.ou}">garantido?</span></div>
    ${fita(rep('ENCOMENDAS DE NATAL ABERTAS ★'), -6, st ? 670 : 420, C.vi3, C.ou, 46)}
    ${fita(rep('CHOCOTONE · DUBAI · PISTACHE ★'), 4, st ? 750 : 498, '#fff', C.vm, 40)}
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:#fff">
      ${st ? '' : '<div style="font-size:28px;margin-bottom:6px">Escolha o sabor com calma, sem correria.</div>'}
      <div class="f" style="font-weight:800;font-size:50px;margin-bottom:22px"><span style="font-size:.55em;font-weight:600">a partir de </span>${rs(P.choco.preco)}</div>
      ${pedido(C.ou, C.vi3, 'Encomendar agora')}
    </div>`); } },

  // 5. Fundo verde-pistache com recorte PNG e sombra.
  { id: 'pistache-de-verdade', fn: (w, h, st) => {
    const fw = st ? 780 : 640, fh = st ? 860 : 700, ft = st ? 590 : 350;
    return pg(w, h, `background:radial-gradient(circle at 50% ${st ? 55 : 60}%,#B8CC85 0%,${C.pist} 45%,#7E9550 100%)`, `
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ve, 40)}</div>
    <div style="position:absolute;top:${st ? 370 : 150}px;left:${st ? 80 : 64}px;right:${st ? 80 : 64}px;color:${C.ve};text-align:center">
      <div class="caps" style="font-size:24px">Pistache de verdade, em três lugares</div>
      <div style="font-family:'Archivo Black';font-size:${st ? 62 : 56}px;line-height:1.06;text-transform:uppercase;letter-spacing:-.01em;margin-top:14px">Cobertura · Recheio<br>· e grãos ·</div>
    </div>
    <div style="position:absolute;left:${(w - fw) / 2}px;top:${ft}px;width:${fw}px;height:${fh}px;border-radius:40px;${bg(FOTO.pistAberto1, '50% 68%')};box-shadow:0 34px 60px rgba(30,50,15,.45),0 8px 16px rgba(0,0,0,.2);border:8px solid #F4F7EA"></div>
    <div style="position:absolute;left:${st ? 80 : 64}px;right:${st ? 80 : 64}px;bottom:${B(st)}px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px">
      <div style="color:${C.ve}"><div class="caps" style="font-size:20px">Panetone de Pistache · 650 g</div><div class="f" style="font-weight:800;font-size:76px;line-height:1">${rs(P.pist.preco)}</div></div>
      ${pedido(C.ve, '#fff', 'Peça o seu')}
    </div>`); } },

  // 6. Tipografia gigante vazada (contorno) atrás do recorte do Panetone Dubai.
  { id: 'panetone-dubai', fn: (w, h, st) => {
    const aw = st ? 600 : 470, ah = st ? 680 : 540, at = st ? 610 : 400;
    return pg(w, h, `background:radial-gradient(circle at 50% ${st ? 52 : 50}%,#5a2f1d 0%,${C.choc} 45%,#1c0d08 100%)`, `
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ou, 40)}</div>
    <div style="position:absolute;top:${st ? 340 : 150}px;left:0;right:0;text-align:center;font-family:Anton;font-size:${st ? 250 : 230}px;line-height:1;color:${C.pist};letter-spacing:.02em">DUBAI</div>
    <div style="position:absolute;left:${(w - aw) / 2}px;top:${at}px;width:${aw}px;height:${ah}px;border-radius:${aw / 2}px ${aw / 2}px 24px 24px;${bg(FOTO.dubai2, '50% 62%')};box-shadow:0 30px 60px rgba(0,0,0,.55);border:6px solid ${C.ou}"></div>
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;text-align:center;color:${C.cr}">
      <div class="caps" style="font-size:22px;color:${C.pist}">Panetone Dubai · 650 g</div>
      <div class="f" style="font-weight:700;font-size:${st ? 60 : 50}px;line-height:1.05;margin:10px 0 18px">Chocolate com <i style="color:${C.pist}">pistache</i> no mesmo panetone</div>
      <div style="display:flex;align-items:center;justify-content:center;gap:28px">
        <div class="f" style="font-weight:800;font-size:64px;color:${C.ou}">${rs(P.dubai.preco)}</div>
        ${pedido(C.pist, C.choc, 'Quero o Dubai')}
      </div>
    </div>`); } },

  // 7. Foto dentro de um círculo grande com tipografia ao redor.
  { id: 'comparacao-mercado', fn: (w, h, st) => {
    const d = st ? 740 : 590, cy = st ? 810 : 540, r = d / 2 + 52;
    const txt = 'NÃO É PANETONE DE MERCADO ✦ 650 G ✦ RECHEADO DE VERDADE ✦ CAIXA DE PRESENTE ✦ ';
    return pg(w, h, `background:${C.cr}`, `
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.vi, 40)}</div>
    <svg width="${w}" height="${h}" style="position:absolute;inset:0"><defs><path id="cir" d="M ${w / 2 - r},${cy} a ${r},${r} 0 1,1 ${2 * r},0 a ${r},${r} 0 1,1 -${2 * r},0"/></defs>
      <text style="font-family:'Space Grotesk';font-weight:700;font-size:34px" fill="${C.vi}"><textPath href="#cir" textLength="${(2 * Math.PI * r - 6).toFixed(0)}" lengthAdjust="spacing">${txt}</textPath></text></svg>
    <div style="position:absolute;left:${(w - d) / 2}px;top:${cy - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;${bg(FOTO.chocotone2, '50% 55%')};box-shadow:0 24px 50px rgba(60,10,20,.35)"></div>
    <div style="position:absolute;left:64px;right:64px;top:${cy + r + 70}px;text-align:center;color:${C.tx}">
      <div style="font-family:'Playfair Display';font-weight:900;font-size:${st ? 78 : 66}px;line-height:1.03">Esqueça o panetone de <span style="position:relative;color:#7a5f58">prateleira<span style="position:absolute;left:-4%;right:-4%;top:52%;height:6px;background:${C.vm};transform:rotate(-4deg)"></span></span> neste Natal</div>
    </div>
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;display:flex;align-items:center;justify-content:center;gap:30px">
      <div style="color:${C.vi};text-align:right;line-height:1"><div class="caps" style="font-size:16px">a partir de</div><div class="f" style="font-weight:800;font-size:56px">${rs(P.choco.preco)}</div></div>
      ${pedido(C.vi, C.cr, 'Veja a diferença no WhatsApp')}
    </div>`); } },

  // 8. Torta tipográfica: ganache escorrendo (CSS/SVG), sem foto.
  { id: 'torta-sem-trigo', fn: (w, h, st) => pg(w, h, `${bg(FOTO.tortaMacro, st ? '38% 50%' : '40% 50%')};background-color:#1A0C07`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,9,5,.92) 0%,rgba(22,9,5,.7) ${st ? 30 : 26}%,rgba(22,9,5,0) ${st ? 44 : 42}%,rgba(22,9,5,0) ${st ? 68 : 74}%,rgba(22,9,5,.92) 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ou, st ? 40 : 34)}</div>
    <div style="position:absolute;top:${st ? 370 : 140}px;left:56px;right:56px;text-align:center;color:${C.cr}">
      <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.4em;margin-bottom:12px">Torta Marlene</div>
      <span style="font-family:'Playfair Display';font-weight:900;font-style:italic;font-size:${st ? 112 : 88}px;line-height:.98">Só chocolate.</span><br><span style="font-family:'Playfair Display';font-weight:900;font-size:${st ? 112 : 88}px;line-height:.98;color:${C.ou}">Trigo nenhum.</span>
    </div>
    <div style="position:absolute;left:56px;right:56px;bottom:${B(st)}px;display:flex;align-items:center;justify-content:space-between;gap:20px;color:${C.cr}">
      <div style="line-height:1"><div class="caps" style="font-size:17px;color:#EAD9C9">Gelada · sem trigo · 2 kg</div><div class="f" style="font-weight:800;font-size:68px;color:${C.ou}">${rs(P.torta.preco)}</div></div>
      ${pedido(C.cr, C.choc, 'Peça a sua')}
    </div>`) },

  // 9. Minimalista: muito espaço, título pequeno e elegante (Instrument Serif). Torta, sem foto.
  { id: 'torta-dividir-em-familia', fn: (w, h, st) => {
    const aw = st ? 860 : 820, ah = st ? 680 : 600, ay = st ? 330 : 140, ax = (w - aw) / 2;
    return pg(w, h, `background:radial-gradient(circle at 50% 42%,#FBEFE4 0%,#F0DCCB 55%,#E2C4AE 100%)`, `
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(109,15,30,.035) 0 2px,transparent 2px 22px)"></div>
    <div style="position:absolute;top:${T(st) - (st ? 14 : 22)}px;left:0;right:0">${marca(C.vi, st ? 34 : 28)}</div>
    <div style="position:absolute;left:${ax}px;top:${ay}px;width:${aw}px;height:${ah}px;border-radius:${aw / 2.6}px ${aw / 2.6}px 20px 20px;${bg(FOTO.tortaHD, '40% 55%')};box-shadow:0 26px 50px rgba(80,20,20,.3);border:8px solid #fff"></div>
    <div style="position:absolute;left:80px;right:80px;top:${ay + ah + (st ? 50 : 34)}px;text-align:center">
      <div style="font-family:Fraunces;font-weight:900;font-size:${st ? 170 : 140}px;line-height:.85;color:${C.vi};letter-spacing:-.03em">2<span style="font-family:'Instrument Serif';font-weight:400;font-style:italic;font-size:.55em;letter-spacing:0"> kg</span></div>
      <div style="width:80px;height:3px;background:${C.ou2};margin:${st ? 30 : 20}px auto"></div>
      <div style="font-family:'Instrument Serif';font-size:${st ? 72 : 60}px;line-height:1.05;color:${C.choc}">Uma torta inteira pra dividir em <i style="color:${C.vi}">família</i></div>
      <div class="caps" style="font-size:18px;letter-spacing:.24em;margin-top:${st ? 26 : 16}px;color:#7a5446">Torta Marlene · gelada · sem trigo</div>
    </div>
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;display:flex;align-items:center;justify-content:center;gap:34px">
      <div class="f" style="font-weight:900;font-size:84px;line-height:1;color:${C.vi}">${rs(P.torta.preco)}</div>
      ${pedido(C.vi, '#fff', 'Peça pelo WhatsApp')}
    </div>`); } },

  // 10. Colagem de 3 fotos (caixa + aberto + panetone) em fundo verde de Natal.
  { id: 'mesa-de-natal-completa', fn: (w, h, st) => {
    const foto = (f, pos, x, y, fw, fh, rot) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${fw}px;height:${fh}px;background:#fff;padding:14px;transform:rotate(${rot}deg);box-shadow:0 22px 40px rgba(0,0,0,.45)"><div style="width:100%;height:100%;${bg(f, pos)}"></div></div>`;
    const y0 = st ? 440 : 270;
    return pg(w, h, `background:radial-gradient(circle at 50% 40%,#16603F 0%,${C.ve} 55%,#082E1D 100%)`, `
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ou, 40)}</div>
    <div style="position:absolute;top:${st ? 380 : 170}px;left:0;right:0;text-align:center" class="caps"><span style="font-size:22px;color:${C.ou};letter-spacing:.3em">Natal Gran Dooces</span></div>
    ${foto(FOTO.caixaLarga, '50% 55%', 70, y0, 600, st ? 460 : 420, -4)}
    ${foto(FOTO.abertoChoc3, '45% 40%', 560, y0 + (st ? 100 : 90), 450, st ? 380 : 320, 5)}
    ${foto(FOTO.tortaHD, '40% 55%', st ? 310 : 330, y0 + (st ? 400 : 340), st ? 420 : 340, st ? 380 : 300, -2)}
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st) + (st ? 120 : 120)}px;text-align:center;color:${C.cr}">
      <div class="f" style="font-weight:800;font-size:${st ? 72 : 60}px;line-height:1.02">Panetone e torta:<br>a mesa de Natal <i style="color:${C.ou}">completa</i></div>
      <div style="font-size:27px;margin-top:14px;color:#D8E6DC">Panetones recheados e Torta Marlene sem trigo.</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.ou, C.ve, 'Fale no WhatsApp')}</div>`); } },

  // 11. Cupom destacável: brinde Mini Jesus (Bebas Neue + Fraunces).
  { id: 'jesus-1', fn: (w, h, st) => {
    const fh = st ? 1150 : 800;
    return pg(w, h, `background:${C.vi3}`, `
    <div style="position:absolute;top:0;left:0;right:0;height:${fh}px;${bg(FOTO.jesusPist, st ? '30% 70%' : '30% 75%')}"></div>
    <div style="position:absolute;top:0;left:0;right:0;height:${fh}px;background:linear-gradient(180deg,rgba(40,4,10,.7) 0%,rgba(40,4,10,0) 30%,rgba(63,6,16,0) 75%,${C.vi3} 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ou, 38)}</div>
    <div style="position:absolute;left:56px;right:56px;top:${fh - 60}px;background:${C.ou};color:${C.vi3};border-radius:18px;padding:${st ? '40px 44px' : '30px 40px'};-webkit-mask:radial-gradient(circle 26px at 0 50%,transparent 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 26px at 100% 50%,transparent 98%,#000) right/51% 100% no-repeat">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px dashed rgba(63,6,16,.35);padding-bottom:${st ? 22 : 14}px">
        <span style="font-family:'Bebas Neue';font-size:${st ? 64 : 54}px;letter-spacing:.06em">Brinde de Natal</span>
        <span style="font-family:'Bebas Neue';font-size:30px;letter-spacing:.1em;background:${C.vi3};color:${C.ou};padding:6px 16px;border-radius:8px">Mini Jesus</span>
      </div>
      <div class="f" style="font-weight:800;font-size:${st ? 62 : 50}px;line-height:1.05;margin-top:${st ? 24 : 16}px">Comprou um panetone de 650 g, <i style="color:${C.vm}">ganhou um Mini Jesus</i></div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.cr, C.vi3, 'Encomende pelo WhatsApp')}</div>`); } },

  // 12. Equação: panetone + Mini Jesus (Space Grotesk + Instrument Serif).
  { id: 'jesus-2', fn: (w, h, st) => {
    const ph = st ? 720 : 560, pw = st ? 440 : 420, top = st ? 640 : 300;
    const card = (f, pos, rot, lbl) => `<div style="width:${pw}px;transform:rotate(${rot}deg)"><div style="height:${ph}px;border-radius:24px;${bg(f, pos)};box-shadow:0 22px 44px rgba(20,40,25,.35)"></div><div style="font-family:'Space Grotesk';font-weight:700;font-size:24px;letter-spacing:.14em;text-transform:uppercase;text-align:center;margin-top:16px;color:${C.ve}">${lbl}</div></div>`;
    return pg(w, h, `background:#EFF2E6`, `
    <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#fff 0%,rgba(255,255,255,0) 60%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ve, 38)}</div>
    <div style="position:absolute;top:${st ? 360 : 150}px;left:64px;right:64px;text-align:center;font-family:'Instrument Serif';font-size:${st ? 92 : 70}px;line-height:1;color:${C.ve}">Seu panetone <i>vem com</i> companhia</div>
    <div style="position:absolute;top:${top}px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:20px">
      ${card(FOTO.caixaVermelha, '60% 70%', -2, 'Panetone 650 g')}
      <div style="font-family:'Space Grotesk';font-weight:700;font-size:110px;color:${C.vm};margin-top:-50px">+</div>
      ${card(FOTO.jesus, '30% 60%', 2, 'Mini Jesus de brinde')}
    </div>
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;text-align:center">
      <div style="font-family:'Space Grotesk';font-weight:500;font-size:28px;color:${C.tx};margin-bottom:20px">Na compra de um panetone de 650 g, o Mini Jesus vai junto.</div>
      ${pedido(C.ve, '#fff', 'Garanta o seu')}
    </div>`); } },

  // 13. Checklist de vantagens para pedidos em quantidade (Archivo Black).
  { id: 'quantidade-1', fn: (w, h, st) => {
    const fh = st ? 700 : 470;
    const item = (n, t, d) => `<div style="display:flex;gap:22px;align-items:flex-start;padding:${st ? 40 : 18}px 0;border-bottom:2px solid rgba(63,6,16,.15)"><div style="flex:none;width:58px;height:58px;border-radius:50%;background:${C.vm};color:#fff;display:flex;align-items:center;justify-content:center;font-family:'Archivo Black';font-size:28px">${n}</div><div><div style="font-family:'Archivo Black';font-size:${st ? 46 : 36}px;line-height:1.05;color:${C.vi3};text-transform:uppercase">${t}</div><div style="font-size:${st ? 30 : 24}px;color:#6a4a44;margin-top:4px">${d}</div></div></div>`;
    return pg(w, h, `background:${C.cr}`, `
    <div style="position:absolute;top:0;left:0;right:0;height:${fh}px;${bg(FOTO.miniCaixa, '45% 60%')}"></div>
    <div style="position:absolute;top:0;left:0;right:0;height:${st ? 420 : 200}px;background:linear-gradient(180deg,rgba(40,4,10,.75),rgba(40,4,10,0))"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca('#fff', 36)}</div>
    <div style="position:absolute;top:${fh - 46}px;left:64px;background:${C.vi3};color:${C.ou};padding:16px 28px;border-radius:10px;font-family:'Archivo Black';font-size:${st ? 40 : 34}px;text-transform:uppercase">Pedidos em quantidade</div>
    <div style="position:absolute;top:${fh + (st ? 60 : 40)}px;left:64px;right:${st ? 64 : 300}px">
      ${item(1, '10% de desconto', 'a partir de 10 unidades')}
      ${item(2, 'Mini Jesus de brinde', 'na compra do panetone de 650 g')}
      ${item(3, 'Brinde com a sua marca', 'personalizado para a sua empresa')}
    </div>
    <div style="position:absolute;right:56px;top:${fh + (st ? 520 : 150)}px;text-align:center;${st ? 'display:none' : ''}">
      <div style="width:210px;height:210px;border-radius:50%;overflow:hidden;border:6px solid #fff;box-shadow:0 14px 30px rgba(0,0,0,.25)"><div style="width:100%;height:100%;${bg(FOTO.chaveiro, '45% 52%')};filter:blur(4px);transform:scale(1.15)"></div></div>
      <div style="font-family:Caveat;font-weight:700;font-size:30px;color:${C.vi};margin-top:8px;line-height:1">ex.: chaveiro<br>com a sua marca</div>
    </div>
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;display:flex;align-items:center;justify-content:${st ? 'center' : 'flex-start'};gap:24px">${pedido(C.vm, '#fff', 'Peça seu orçamento')}${st ? `<div style="text-align:center"><div style="width:150px;height:150px;border-radius:50%;overflow:hidden;border:5px solid #fff;box-shadow:0 10px 24px rgba(0,0,0,.25)"><div style="width:100%;height:100%;${bg(FOTO.chaveiro, '45% 52%')};filter:blur(4px);transform:scale(1.15)"></div></div><div style="font-family:Caveat;font-weight:700;font-size:26px;color:${C.vi};line-height:1;margin-top:4px">ex.: brinde<br>com a sua marca</div></div>` : ''}</div>`); } },

  // 14. Número gigante: 10% (Anton) sobre foto escura.
  { id: 'quantidade-2', fn: (w, h, st) => pg(w, h, `${bg(FOTO.caixaLarga, st ? '45% 50%' : '50% 50%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,2,5,.88) 0%,rgba(15,2,5,.55) 45%,rgba(15,2,5,.25) 62%,rgba(15,2,5,.92) 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ou, 36)}</div>
    <div style="position:absolute;top:${st ? 330 : 120}px;left:0;right:0;text-align:center;color:#fff">
      <div style="font-family:Anton;font-size:${st ? 380 : 300}px;line-height:1;color:${C.ou};letter-spacing:-.01em">10%<span style="font-size:.28em;color:#fff;letter-spacing:.02em"> OFF</span></div>
      <div style="font-family:Anton;font-size:${st ? 62 : 52}px;letter-spacing:.04em;text-transform:uppercase;margin-top:-10px">a partir de 10 unidades</div>
      <div style="font-size:26px;margin-top:10px;color:#EAD9C9">Para empresas, equipes e família</div>
    </div>
    <div style="position:absolute;left:56px;right:56px;bottom:${B(st) + 120}px;display:flex;gap:18px;justify-content:center">
      ${['+ Mini Jesus de brinde', '+ brinde com a sua marca'].map(t => `<div style="background:rgba(255,255,255,.14);backdrop-filter:blur(8px);border:2px solid ${C.ou};color:#fff;border-radius:99px;padding:14px 26px;font-family:Anton;font-size:30px;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap">${t}</div>`).join('')}
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.ou, C.vi3, 'Peça pelo WhatsApp')}</div>`) },

  // 15. Mosaico de embalagens (Instrument Serif), fundo verde com filetes dourados.
  { id: 'embalagem-1', fn: (w, h, st) => {
    const g = st ? 900 : 720, gt = st ? 590 : 290, gw = 952;
    const cel = (f, pos, x, y, cw, ch) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${cw}px;height:${ch}px;${bg(f, pos)};border:2px solid ${C.ou}"></div>`;
    const h1 = g * .55, h2 = g - h1 - 14, c1 = gw * .5 - 7;
    return pg(w, h, `background:radial-gradient(circle at 50% 30%,#16603F 0%,${C.ve} 55%,#082E1D 100%)`, `
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ou, 38)}</div>
    <div style="position:absolute;top:${st ? 360 : 140}px;left:64px;right:64px;text-align:center;color:${C.cr};font-family:'Instrument Serif';font-size:${st ? 76 : 64}px;line-height:1">Embalagens <i style="color:${C.ou}">personalizadas</i><div style="font-family:'DM Sans';font-size:${st ? 30 : 26}px;color:#D8E6DC;margin-top:14px">Caixa de presente de alto padrão, já inclusa</div></div>
    ${cel(FOTO.caixaVermelha, '45% 40%', 64, gt, c1, h1)}
    ${cel(FOTO.caixaBranca, '40% 45%', 64 + c1 + 14, gt, c1, h1)}
    ${cel(FOTO.caixaLarga, '50% 55%', 64, gt + h1 + 14, c1, h2)}
    ${cel(FOTO.miniJanela, '50% 50%', 64 + c1 + 14, gt + h1 + 14, c1, h2)}
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;display:flex;align-items:center;justify-content:space-between;gap:20px;color:${C.cr}">
      <div style="font-size:26px;line-height:1.3">Caixa de presente decorada<br>em todos os panetones.</div>
      ${pedido(C.ou, C.ve, 'Escolha o seu')}
    </div>`); } },

  // 16. Etiqueta de presente pendurada na foto da caixa (Playfair).
  { id: 'embalagem-2', fn: (w, h, st) => pg(w, h, `${bg(FOTO.caixaBranca2, st ? '40% 50%' : '40% 70%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,4,8,.6) 0%,rgba(30,4,8,0) 22%,rgba(30,4,8,0) 70%,rgba(30,4,8,.85) 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca('#fff', 38)}</div>
    <svg style="position:absolute;left:${st ? 650 : 660}px;top:${st ? 230 : 110}px" width="200" height="${st ? 180 : 110}"><path d="M10 0 C 60 ${st ? 90 : 50}, 120 ${st ? 60 : 40}, 150 ${st ? 180 : 110}" stroke="${C.ou}" stroke-width="4" fill="none"/></svg>
    <div style="position:absolute;right:${st ? 60 : 56}px;top:${st ? 400 : 210}px;width:${st ? 460 : 420}px;transform:rotate(8deg);transform-origin:50% 0">
      <div style="background:#FFFDF6;color:${C.vi};padding:${st ? '70px 40px 40px' : '60px 34px 32px'};clip-path:polygon(18% 0,82% 0,100% 12%,100% 100%,0 100%,0 12%);box-shadow:0 20px 40px rgba(0,0,0,.4);text-align:center;position:relative">
        <div style="position:absolute;top:22px;left:50%;width:28px;height:28px;margin-left:-14px;border-radius:50%;background:#3a1a1a;box-shadow:inset 0 0 0 5px ${C.ou}"></div>
        <div class="caps" style="font-size:16px;color:${C.vm}">Caixa de presente inclusa</div>
        <div style="font-family:'Playfair Display';font-weight:900;font-size:${st ? 58 : 50}px;line-height:1.02;margin-top:12px">Embalagem personalizada, <i>pronta pra presentear</i></div>
        <div style="width:60px;height:2px;background:${C.ou2};margin:18px auto"></div>
        <div style="font-size:22px;color:#6a4a44;line-height:1.35">Embalagem de alto padrão em todo panetone de 650 g</div>
      </div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">
      <div class="f" style="font-weight:800;font-size:44px;color:#fff;margin-bottom:18px"><span style="font-size:.55em;font-weight:600">panetones a partir de </span>${rs(P.choco.preco)}</div>
      ${pedido(C.ou, C.vi3, 'Peça no WhatsApp')}
    </div>`) },
];

await render('c', itens);
