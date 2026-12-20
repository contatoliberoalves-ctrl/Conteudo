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
    <div style="position:absolute;right:${st ? 70 : 60}px;top:${st ? 600 : 300}px;width:${st ? 330 : 270}px;background:#fff;padding:12px 12px 6px;transform:rotate(4deg);box-shadow:0 20px 40px rgba(0,0,0,.4)"><div style="height:${st ? 340 : 270}px;${bg(FOTO.tortaFrente, '50% 52%')}"></div><div style="font-family:Caveat;font-weight:700;font-size:${st ? 40 : 34}px;color:${C.vi};text-align:center">Torta Marlene</div></div>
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
  { id: 'chocotone-ninho-nutella', fn: (w, h, st) => pg(w, h, `${bg(FOTO.abertoMaos2, st ? '50% 30%' : '50% 22%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5) 0%,rgba(0,0,0,0) 22%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca('#fff', 40)}</div>
    <div style="position:absolute;left:56px;right:56px;bottom:${B(st)}px;background:#fff;border-radius:34px;padding:44px 48px 42px;box-shadow:0 30px 70px rgba(0,0,0,.45)">
      <div style="position:absolute;top:-44px;right:44px;background:${C.vm};color:#fff;border-radius:99px;padding:10px 30px 12px;text-align:center;line-height:1"><div class="caps" style="font-size:14px">a partir de</div><div class="f" style="font-weight:800;font-size:40px">${rs(P.choco.preco)}</div></div>
      <div class="caps" style="font-size:20px;color:${C.vm}">Chocotone Recheado · 650 g</div>
      <div class="f" style="font-weight:800;font-size:${st ? 66 : 60}px;line-height:1.04;color:${C.choc};margin:12px 0 14px">Ninho, Kinder ou <span style="font-style:italic;color:${C.vm}">Ninho c/ Nutella</span></div>
      <div style="font-size:26px;line-height:1.35;color:#6a5050;margin-bottom:24px">Chocolate Nobre R$ 119,99 · demais sabores R$ 129,99.<br>Na caixa de presente decorada.</div>
      <div style="display:flex;align-items:center;gap:16px;border-top:2px solid #eee;padding-top:24px">${zap('#25A244', 46)}<div><div class="caps" style="font-size:16px;color:#777">Quero esse · peça no WhatsApp</div><div class="f" style="font-weight:800;font-size:40px;color:${C.choc}">${WHATS}</div></div></div>
    </div>`) },

  // 4. Faixa diagonal estilo promoção sobre a foto da caixa vermelha.
  { id: 'natal-chegando-garantido', fn: (w, h, st) => {
    const fita = (txt, rot, top, cor, fundo, fs) => `<div style="position:absolute;left:-200px;right:-200px;top:${top}px;transform:rotate(${rot}deg);background:${fundo};color:${cor};padding:14px 0;white-space:nowrap;overflow:hidden;box-shadow:0 14px 30px rgba(0,0,0,.35);font-family:'Bebas Neue';font-size:${fs}px;letter-spacing:.06em;text-align:center">${txt}</div>`;
    const rep = s => Array(8).fill(s).join(' ');
    return pg(w, h, `${bg(FOTO.caixaVermelha2, st ? '50% 45%' : '50% 40%')}`, `
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,0,4,.75) 0%,rgba(30,0,4,.1) 40%,rgba(30,0,4,.1) 62%,rgba(30,0,4,.9) 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.cr, 40)}</div>
    <div style="position:absolute;top:${st ? 400 : 175}px;left:60px;right:60px;text-align:center;color:#fff;font-family:Anton;font-size:${st ? 104 : 92}px;line-height:.98;text-transform:uppercase;text-shadow:0 6px 30px rgba(0,0,0,.5)">Seu panetone de Natal já está <span style="color:${C.ou}">garantido?</span></div>
    ${fita(rep('ENCOMENDAS DE NATAL ABERTAS ★'), -8, st ? 1120 : 830, C.vi3, C.ou, 46)}
    ${fita(rep('CHOCOTONE · DUBAI · PISTACHE ★'), 5, st ? 1205 : 912, '#fff', C.vm, 40)}
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center;color:#fff">
      <div style="font-size:28px;margin-bottom:6px">Escolha o sabor com calma, sem correria.</div>
      <div class="f" style="font-weight:800;font-size:50px;margin-bottom:22px"><span style="font-size:.55em;font-weight:600">a partir de </span>${rs(P.choco.preco)}</div>
      ${pedido(C.ou, C.vi3, 'Encomendar agora')}
    </div>`); } },

  // 5. Fundo verde-pistache com recorte PNG e sombra.
  { id: 'pistache-de-verdade', fn: (w, h, st) => pg(w, h, `background:radial-gradient(circle at 50% ${st ? 55 : 60}%,#B8CC85 0%,${C.pist} 45%,#7E9550 100%)`, `
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ve, 40)}</div>
    <div style="position:absolute;top:${st ? 390 : 160}px;left:${st ? 80 : 64}px;right:${st ? 80 : 64}px;color:${C.ve};text-align:center">
      <div class="caps" style="font-size:24px">Pistache de verdade, em três lugares</div>
      <div style="font-family:'Archivo Black';font-size:${st ? 62 : 60}px;line-height:1.08;text-transform:uppercase;letter-spacing:-.01em;margin-top:18px">Cobertura · Recheio<br>· e grãos ·</div>
    </div>
    <div style="position:absolute;left:50%;transform:translateX(-50%);top:${st ? 690 : 400}px;width:${st ? 680 : 540}px;height:${st ? 783 : 622}px;border-radius:50%;background:radial-gradient(ellipse at 50% 92%,rgba(40,60,20,.45),transparent 60%)"></div>
    <img src="${U(FOTO.recPist)}" style="position:absolute;left:50%;transform:translateX(-50%);top:${st ? 640 : 370}px;width:${st ? 680 : 540}px;filter:drop-shadow(0 0 3px rgba(157,179,106,.9)) drop-shadow(0 36px 40px rgba(30,50,15,.45)) drop-shadow(0 8px 12px rgba(0,0,0,.25))">
    <div style="position:absolute;left:${st ? 80 : 64}px;right:${st ? 80 : 64}px;bottom:${B(st)}px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px">
      <div style="color:${C.ve}"><div class="caps" style="font-size:20px">Panetone de Pistache · 650 g</div><div class="f" style="font-weight:800;font-size:76px;line-height:1">${rs(P.pist.preco)}</div></div>
      ${pedido(C.ve, '#fff', 'Peça o seu')}
    </div>`) },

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
  { id: 'torta-sem-trigo', fn: (w, h, st) => {
    const iw = st ? 1080 : 1000, it = st ? 210 : -60;
    return pg(w, h, `background:#1A0C07`, `
    <img src="${U(FOTO.tortaLado)}" style="position:absolute;left:${(w - iw) / 2}px;top:${it}px;width:${iw}px;-webkit-mask-image:linear-gradient(180deg,transparent 16%,#000 33%,#000 84%,transparent 96%),linear-gradient(90deg,transparent 0,#000 6%,#000 94%,transparent 100%);-webkit-mask-composite:source-in">
    <div style="position:absolute;left:0;right:0;top:0;height:${st ? 760 : 420}px;background:linear-gradient(180deg,#1A0C07 0%,rgba(26,12,7,.92) 70%,rgba(26,12,7,0) 100%)"></div>
    <div style="position:absolute;top:${T(st) - 10}px;left:0;right:0">${marca(C.ou, st ? 40 : 34)}</div>
    <div style="position:absolute;top:${st ? 370 : 140}px;left:56px;right:56px;text-align:center;color:${C.cr}">
      <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.4em;margin-bottom:12px">Torta Marlene</div>
      <span style="font-family:'Playfair Display';font-weight:900;font-style:italic;font-size:${st ? 112 : 80}px;line-height:.98">Só chocolate.</span><br><span style="font-family:'Playfair Display';font-weight:900;font-size:${st ? 112 : 80}px;line-height:.98;color:${C.ou}">Trigo nenhum.</span>
    </div>
    <div style="position:absolute;left:56px;right:56px;bottom:${B(st)}px;display:flex;align-items:center;justify-content:space-between;gap:20px;color:${C.cr}">
      <div style="line-height:1"><div class="caps" style="font-size:17px;color:#EAD9C9">Gelada · sem trigo · 1,8 kg</div><div class="f" style="font-weight:800;font-size:68px;color:${C.ou}">${rs(P.torta.preco)}</div></div>
      ${pedido(C.cr, C.choc, 'Peça a sua')}
    </div>`); } },

  // 9. Minimalista: muito espaço, título pequeno e elegante (Instrument Serif). Torta, sem foto.
  { id: 'torta-dividir-em-familia', fn: (w, h, st) => {
    const aw = st ? 640 : 470, ah = st ? 720 : 860, ax = st ? (w - aw) / 2 : 64, ay = st ? 330 : 150;
    const arco = `<div style="position:absolute;left:${ax}px;top:${ay}px;width:${aw}px;height:${ah}px;border-radius:${aw / 2}px ${aw / 2}px 20px 20px;${bg(FOTO.tortaFrente, '50% 52%')};${st ? 'background-size:125%' : ''};box-shadow:0 26px 50px rgba(80,20,20,.3);border:8px solid #fff"></div>`;
    const texto = `<div style="font-family:Fraunces;font-weight:900;font-size:${st ? 170 : 150}px;line-height:.85;color:${C.vi};letter-spacing:-.03em">1,8<span style="font-family:'Instrument Serif';font-weight:400;font-style:italic;font-size:.55em;letter-spacing:0"> kg</span></div>
      <div style="width:80px;height:3px;background:${C.ou2};margin:${st ? 26 : 34}px ${st ? 'auto' : '0'}"></div>
      <div style="font-family:'Instrument Serif';font-size:${st ? 70 : 62}px;line-height:1.05;color:${C.choc}">Uma torta inteira ${st ? '' : '<br>'}pra dividir em <i style="color:${C.vi}">família</i></div>
      <div class="caps" style="font-size:18px;letter-spacing:.24em;margin-top:${st ? 24 : 30}px;color:#7a5446;line-height:1.6">Torta Marlene · gelada ·${st ? ' ' : '<br>'}sem trigo</div>`;
    return pg(w, h, `background:radial-gradient(circle at 50% 42%,#FBEFE4 0%,#F0DCCB 55%,#E2C4AE 100%)`, `
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(109,15,30,.035) 0 2px,transparent 2px 22px)"></div>
    <div style="position:absolute;top:${T(st) - 14}px;${st ? 'left:0;right:0' : 'right:64px;width:436px'}">${marca(C.vi, 34)}</div>
    ${arco}
    <div style="position:absolute;${st ? `left:80px;right:80px;top:${ay + ah + 40}px;text-align:center` : `left:580px;right:56px;top:330px`}">${texto}</div>
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st)}px;display:flex;align-items:center;justify-content:${st ? 'center' : 'space-between'};gap:34px">
      <div class="f" style="font-weight:900;font-size:${st ? 84 : 84}px;line-height:1;color:${C.vi}">${rs(P.torta.preco)}</div>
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
    ${foto(FOTO.tortaFrente, '50% 50%', st ? 310 : 330, y0 + (st ? 400 : 340), st ? 420 : 340, st ? 380 : 300, -2)}
    <div style="position:absolute;left:64px;right:64px;bottom:${B(st) + (st ? 120 : 120)}px;text-align:center;color:${C.cr}">
      <div class="f" style="font-weight:800;font-size:${st ? 72 : 60}px;line-height:1.02">Panetone e torta:<br>a mesa de Natal <i style="color:${C.ou}">completa</i></div>
      <div style="font-size:27px;margin-top:14px;color:#D8E6DC">Panetones recheados e Torta Marlene sem trigo.</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:${B(st)}px;text-align:center">${pedido(C.ou, C.ve, 'Fale no WhatsApp')}</div>`); } },
];

await render('c', itens);
