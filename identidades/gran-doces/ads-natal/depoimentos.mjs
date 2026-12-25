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







// Carrosséis de depoimentos (feed 1080×1350). Prints reais em fotos-natal/depoimentos/ (fora do git).
// d1 indicação aos amigos · d2 "gosto de quero mais" · d3 áudio "sem palavras" · d4 Dubai · d5 funcionários
// d6 "melhor panetone da minha vida" · d7 "esses panetones ainda vêm pra Petrolina?" · d8 story "ganhou meu coração"
const N = 7;
const D = n => `depoimentos/d${n}.jpg`;
const pr = (n, w = 940, rot = 0, extra = '') => `<img src="${U(D(n))}" style="display:block;width:${w}px;max-width:100%;border-radius:26px;box-shadow:0 24px 50px rgba(0,0,0,.45);transform:rotate(${rot}deg);margin:0 auto;${extra}">`;
const foto = (f, pos = 'center 50%') => `<div style="flex:1;min-height:0;border-radius:26px;border:6px solid rgba(250,243,234,.9);${bg(f, pos)};box-shadow:0 24px 50px rgba(0,0,0,.35)"></div>`;
const num = (i, cor = C.cr) => `<div class="caps" style="position:absolute;top:56px;right:60px;font-size:20px;letter-spacing:.2em;color:${cor};opacity:.8">${i}/${N}</div>`;
const logo = (cor = C.ou) => `<div style="position:absolute;top:50px;left:60px">${marca(cor, 24)}</div>`;
const seta = (cor = C.ou) => `<div class="caps" style="position:absolute;right:60px;bottom:56px;font-size:20px;letter-spacing:.2em;color:${cor}">arrasta →</div>`;
const vinho = `background:radial-gradient(ellipse at 50% 0%,${C.vm},${C.vi} 45%,${C.vi3});color:${C.cr}`;
const creme = `background:${C.cr};color:${C.vi}`;
const cta = (i, tit, sub) => ({ id: `${i}`, fn: (w, h) => pg(w, h, bg(ABERTO, 'center 45%'), `
    ${veu(.92, .25, .96)}${num(N)}
    <div style="position:absolute;top:130px;left:60px;right:60px;text-align:center;color:${C.cr}">
      ${marca(C.ou, 30)}
      <div class="tit" style="font-size:104px;margin-top:40px">${tit}</div>
      <div style="font-size:32px;margin-top:26px;line-height:1.35">${sub}</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:90px;text-align:center;color:${C.cr}">${pedido(C.ou, C.vi3, 'Peça pelo WhatsApp')}<div style="font-size:26px;margin-top:18px;opacity:.9">${INSTA}</div></div>`) });

// A · "Pedimos perdão" (storytelling)
const sA = (i, css, cor, kicker, tit, prints, f = null, pos) => ({ id: `${i}`, fn: (w, h) => pg(w, h, css, `
    ${logo(cor === C.vi ? C.vi : C.ou)}${num(i, cor)}
    <div style="position:absolute;top:140px;left:70px;right:70px;bottom:120px;display:flex;flex-direction:column;gap:34px;color:${cor}">
      <div><div class="cav" style="font-size:52px;color:${cor === C.vi ? C.vm : C.ou}">${kicker}</div>
      <div class="tit" style="font-size:76px;margin-top:6px">${tit}</div></div>
      ${f ? prints + foto(f, pos) : `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:34px">${prints}</div>`}
    </div>
    ${seta(cor === C.vi ? C.vm : C.ou)}`) });
const XA = [
  { id: '1', fn: (w, h) => pg(w, h, bg('ensaio/113.jpg', 'center 55%'), `
    ${veu(.96, .55, .9)}${num(1)}
    <div style="position:absolute;top:110px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.ou, 30)}
      <div class="tit" style="font-size:196px;margin-top:150px;line-height:.9">Pedimos<br><i style="color:${C.ou}">perdão.</i></div>
      <div class="cav" style="font-size:58px;color:${C.ou};margin-top:40px">a gente precisa falar sobre<br>o que aconteceu nesse Natal…</div>
    </div>
    ${seta()}`) },
  sA(2, vinho, C.cr, 'Perdão ao marido de Petrolina 🙏', 'A esposa comeu o panetone todo <i style="color:#E8CF95">antes do Natal</i>… e agora quer outro', pr(7, 940, -1.5), 'ensaio/113.jpg', 'center 45%'),
  sA(3, creme, C.vi, 'Perdão à equipe que ganhou de presente', 'Teve gente que <i style="color:#B3141E">quase comeu tudo sozinha</i> 😂', pr(5, 900, 1), CAIXA2, 'center 50%'),
  sA(4, vinho, C.cr, 'Perdão aos outros panetones', 'A comparação ficou <i style="color:#E8CF95">difícil</i> pra eles', pr(6, 900, -1) + pr(8, 820, 1.5)),
  sA(5, creme, C.vi, 'Perdão a quem ficou sem palavras', 'Literalmente <i style="color:#B3141E">sem palavras</i>', pr(3, 820, -1) + pr(2, 900, 1), FOTO.pistache, 'center 50%'),
  sA(6, vinho, C.cr, 'E perdão aos amigos de quem provou', 'Agora todo mundo <i style="color:#E8CF95">tá indicando</i>', pr(1, 940, 1) + pr(4, 940, -1), FOTO.dubai, 'center 50%'),
  cta(7, 'Desculpa.<br><i style="color:#E8CF95">Mas a gente não vai parar</i> 😌', 'Panetone artesanal, feito com carinho no Vale.<br>Peça o seu e entre pra essa lista.'),
];

// B · "Quem provou, conta" (mural de prints)
const sB = (i, css, cor, selo, prints, rodape = '') => ({ id: `${i}`, fn: (w, h) => pg(w, h, css, `
    ${logo(cor === C.vi ? C.vi : C.ou)}${num(i, cor)}
    <div style="position:absolute;top:110px;left:0;right:0;text-align:center"><span class="caps" style="display:inline-block;background:${cor === C.vi ? C.vi : C.ou};color:${cor === C.vi ? C.cr : C.vi3};font-size:22px;letter-spacing:.24em;padding:12px 26px;border-radius:99px">${selo}</span></div>
    <div style="position:absolute;inset:200px 70px 150px;display:flex;flex-direction:column;justify-content:center;gap:40px">${prints}</div>
    ${rodape ? `<div class="cav" style="position:absolute;left:70px;right:70px;bottom:70px;text-align:center;font-size:46px;color:${cor === C.vi ? C.vm : C.ou}">${rodape}</div>` : seta(cor === C.vi ? C.vm : C.ou)}`) });
const XB = [
  { id: '1', fn: (w, h) => pg(w, h, bg(ABERTO, 'center 45%'), `
    ${veu(.95, .2, .97)}${num(1)}
    <div style="position:absolute;top:90px;left:0;right:0;text-align:center;color:${C.cr}">
      ${marca(C.ou, 30)}
      <div class="tit" style="font-size:150px;margin-top:40px">Quem provou,<br><i style="color:${C.ou}">conta</i> 💬</div>
    </div>
    <div style="position:absolute;left:70px;right:70px;bottom:120px">${pr(6, 940, -1.5)}</div>
    ${seta()}`) },
  sB(2, creme, C.vi, 'Panetone Dubai', pr(4, 940, -1) + pr(8, 820, 1.5)),
  sB(3, vinho, C.cr, 'Presente pra equipe', pr(5, 940, 1)),
  sB(4, creme, C.vi, 'Petrolina pedindo mais', pr(7, 940, -1) + `<div style="height:420px;display:flex">${foto(FOTO.panetoneArvore, 'center 55%')}</div>`),
  sB(5, vinho, C.cr, 'No áudio do WhatsApp', pr(3, 860, 1) + pr(2, 940, -1)),
  sB(6, creme, C.vi, 'Indicando pros amigos', pr(1, 940, -1) + pr(6, 900, 1)),
  cta(7, 'Agora é a sua<br><i style="color:#E8CF95">vez de provar</i>', 'Panetone artesanal da Gran Dooces.<br>Peça o seu pelo WhatsApp.'),
];

// C · "Não é a gente que tá dizendo" (frase gigante + print como prova)
const sC = (i, css, cor, frase, n, w = 860, f = null, pos) => ({ id: `${i}`, fn: (w2, h) => pg(w2, h, css, `
    ${logo(cor === C.vi ? C.vi : C.ou)}${num(i, cor)}
    <div class="tit" style="position:absolute;top:120px;left:60px;font-size:260px;line-height:1;color:${cor === C.vi ? C.vm : C.ou};opacity:.9">“</div>
    <div style="position:absolute;top:300px;left:80px;right:80px;bottom:120px;display:flex;flex-direction:column;gap:40px;color:${cor}">
      <div class="tit" style="font-size:96px;line-height:1">${frase}</div>
      ${pr(n, w, cor === C.vi ? 1 : -1)}
      ${f ? foto(f, pos) : ''}
    </div>
    ${seta(cor === C.vi ? C.vm : C.ou)}`) });
const Cc = [
  { id: '1', fn: (w, h) => pg(w, h, creme, `
    ${logo(C.vi)}${num(1, C.vi)}
    <div class="tit" style="position:absolute;top:150px;left:60px;font-size:300px;line-height:1;color:${C.vm}">“</div>
    <div style="position:absolute;top:360px;left:80px;right:80px"><div class="tit" style="font-size:150px;line-height:.96">Foi o melhor panetone que eu já comi <i style="color:${C.vm}">na minha vida!</i></div></div>
    <div style="position:absolute;left:80px;right:80px;bottom:150px;display:flex;align-items:center;gap:30px">
      <div style="flex:1;height:4px;background:${C.vi};opacity:.25"></div>
      <div class="cav" style="font-size:54px;color:${C.vm}">não é a gente que tá dizendo 👇</div>
    </div>
    ${seta(C.vm)}`) },
  sC(2, vinho, C.cr, 'Amo panetone e esse <i style="color:#E8CF95">ganhou meu coração</i>', 8, 820, FOTO.pistache, 'center 50%'),
  sC(3, creme, C.vi, 'Provei o panetone Dubai! <i style="color:#B3141E">Deliciosoooooo</i>', 4, 940, FOTO.dubai, 'center 50%'),
  sC(4, vinho, C.cr, 'Amei tanto que <i style="color:#E8CF95">quase comia tudo sozinha</i> 😂', 5, 900, ABERTO, 'center 50%'),
  sC(5, creme, C.vi, 'Sem palavras… <i style="color:#B3141E">muito, muito, muito bom</i>', 3, 820, FOTO.abertoMaos, 'center 50%'),
  sC(6, vinho, C.cr, 'Saboroso, <i style="color:#E8CF95">gosto de quero mais</i>', 2, 940, FOTO.chocotone, 'center 50%'),
  cta(7, 'Prova e<br><i style="color:#E8CF95">depois conta pra gente</i> 😌', 'Panetone artesanal da Gran Dooces.<br>Peça o seu pelo WhatsApp.'),
];

const qual = process.argv[2];
for (const [g, itens] of [['dep-perdao', XA], ['dep-quem-provou', XB], ['dep-frases', Cc]]) if (!qual || qual === g) await render(g, itens);
