// Gran Dooces × Churrasco Grego do Thiago · Festival de Fatias (feed 1080×1350 e stories 1080×1920).
// Fotos, logo do parceiro e QR ficam em fotos-natal/ (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node festival-fatias.mjs → saida/festival-fatias/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'festival-fatias'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#D6B26B', cr: '#FBF1F1', tx: '#2A1216', amb: '#F2AC3E' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const EV = { dia: 'Quinta, 17/12', data: '17 de dezembro', hora: 'a partir das 14h', local: 'Churrasco Grego do Thiago', end: 'Av. da Integração, 1 · Vila Eduardo · Petrolina' };
const SAB = [['Chocolate Nobre'], ['Ninho'], ['Kinder'], ['Ninho com Nutella'], ['Pistache'], ['Dubai'], ['Kinder Bueno', 1], ['Ninho com Morango', 1]];

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden}
.caps{text-transform:uppercase;letter-spacing:.16em;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.9;letter-spacing:-.02em}
.tit i{font-style:italic;font-weight:800;color:${C.ou}}
.novo{display:inline-block;background:${C.ou};color:${C.vi3};font:800 17px/1 'DM Sans';letter-spacing:.12em;text-transform:uppercase;padding:8px 12px 7px;border-radius:999px;vertical-align:middle;margin-left:14px}
</style>`;

const pin = (cor, px = 26) => `<svg viewBox="0 0 24 24" style="width:${px}px;height:${px}px;flex:none" fill="none" stroke="${cor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`;

// Assinatura da parceria: marca Gran Dooces × logo do Churrasco Grego.
const collab = (cor = C.cr, s = 1) => { const claro = cor !== C.cr; const tc = claro ? '#1A1210' : C.amb; return `<div style="display:flex;align-items:center;gap:${24 * s}px;color:${cor}">
  <div style="text-align:center;line-height:1"><div class="f" style="font-weight:800;font-size:${42 * s}px;letter-spacing:-.01em">Gran Dooces</div><div class="caps" style="font-size:${12 * s}px;letter-spacing:.42em;margin-top:${6 * s}px;margin-right:-.42em">Confeitaria</div></div>
  <div style="font-size:${34 * s}px;font-weight:400;opacity:.7">×</div>
  <div style="display:flex;align-items:center;gap:${14 * s}px"><img src="${U('festival/churrasco-logo.png')}" style="width:${78 * s}px;height:${78 * s}px;border-radius:50%;box-shadow:0 0 0 ${3 * s}px ${C.amb}">
  <div class="f" style="font-weight:800;font-size:${29 * s}px;line-height:1.02;color:${tc};letter-spacing:-.005em">Churrasco Grego<br>do Thiago</div></div></div>`; };

// Selo do parceiro: preto e âmbar do Churrasco Grego, usado onde aparece o local.
const thiago = (s = 1) => `<span style="display:inline-flex;align-items:center;gap:${14 * s}px;background:#0E0B0A;border:${2 * s}px solid ${C.amb};border-radius:999px;padding:${8 * s}px ${26 * s}px ${8 * s}px ${8 * s}px;text-align:left;vertical-align:middle">
  <img src="${U('festival/churrasco-logo.png')}" style="width:${56 * s}px;height:${56 * s}px;border-radius:50%;flex:none">
  <span style="line-height:1.05"><span class="caps" style="display:block;font-size:${13 * s}px;color:${C.amb};letter-spacing:.2em">Na casa do parceiro</span><span class="f" style="display:block;font-weight:800;font-size:${27 * s}px;color:#FFF6E8;margin-top:${5 * s}px;white-space:nowrap">Churrasco Grego do Thiago</span></span></span>`;

// Bloco de data e hora em duas colunas.
const quando = (s = 1, fundo = 'rgba(0,0,0,.28)', borda = C.ou) => `<div style="display:inline-grid;grid-template-columns:auto auto;border:${2 * s}px solid ${borda};border-radius:${22 * s}px;background:${fundo};overflow:hidden">
  <div style="padding:${18 * s}px ${30 * s}px;border-right:${2 * s}px solid ${borda}"><div class="caps" style="font-size:${15 * s}px;color:${C.ou};letter-spacing:.2em">Quinta-feira</div><div class="f" style="font-weight:800;font-size:${44 * s}px;line-height:1.05;margin-top:${4 * s}px">${EV.data}</div></div>
  <div style="padding:${18 * s}px ${30 * s}px"><div class="caps" style="font-size:${15 * s}px;color:${C.ou};letter-spacing:.2em">A partir das</div><div class="f" style="font-weight:800;font-size:${44 * s}px;line-height:1.05;margin-top:${4 * s}px">14h</div></div></div>`;

const onde = (cor = C.cr, s = 1) => `<div style="color:${cor}">${thiago(s)}<div style="display:flex;gap:${8 * s}px;align-items:center;font-size:${22 * s}px;opacity:.88;margin-top:${14 * s}px">${pin(C.ou, 24 * s)}${EV.end}</div></div>`;

// Recheios em pílulas (rodapé dos stories); as novidades vêm preenchidas.
const recheios = (centro = false) => `<div><div class="caps" style="font-size:19px;color:${C.ou};letter-spacing:.3em;${centro ? 'text-align:center;' : ''}">Os recheios</div>
  <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:18px;${centro ? 'justify-content:center;' : ''}">${SAB.map(([n, novo]) => `<span style="font-size:25px;font-weight:700;line-height:1;padding:13px 22px;border-radius:999px;white-space:nowrap;${novo ? `background:${C.ou};color:${C.vi3}` : `border:2px solid rgba(232,207,149,.6);color:${C.cr}`}">${n}${novo ? ' · novo' : ''}</span>`).join('')}</div></div>`;

// 1 · Cartaz: foto da fatia puxando o recheio, título grande, quando e onde.
const cartaz = (w, h) => {
  const st = h > 1500, base = st ? 400 : 70;
  return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi3}">
  <img src="${U(st ? 'cardapio/recheio-close.jpg' : 'festival/choc-33.jpg')}" style="position:absolute;left:0;top:0;width:100%;height:${st ? 1240 : 860}px;object-fit:cover;object-position:50% ${st ? 30 : 47}%">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.82) 0%,rgba(25,4,8,0) ${st ? 20 : 18}%,rgba(63,6,16,0) ${st ? 44 : 36}%,${C.vi3} ${st ? 66 : 63}%)"></div>
  <div style="position:absolute;top:${st ? 150 : 56}px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div style="position:absolute;left:72px;right:72px;bottom:${base}px">
    <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.28em">Fatias de panetone recheado</div>
    <div class="tit" style="font-size:${st ? 176 : 158}px;margin-top:18px">Festival<br><i>de Fatias</i></div>
    <div style="font-size:28px;line-height:1.4;margin-top:24px;color:#F3DADD;max-width:880px">Oito sabores da Gran Dooces, em fatia, com duas novidades: <b style="color:#fff">Kinder Bueno</b> e <b style="color:#fff">Ninho com Morango</b>.</div>
    <div style="margin-top:34px">${quando()}</div>
    <div style="margin-top:28px">${onde()}</div>
  </div>
  ${st ? `<div style="position:absolute;left:72px;right:72px;bottom:110px">${recheios()}</div>` : ''}</div>`;
};

// 2 · Sabores: lista com as duas novidades marcadas e a foto do pistache.
const sabores = (w, h) => {
  const st = h > 1500;
  const lista = SAB.map(([n, novo], i) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:${st ? 20 : 19}px 0;border-bottom:1.5px solid rgba(232,207,149,.28)${i === 0 ? `;border-top:1.5px solid rgba(232,207,149,.28)` : ''}">
    <div class="f" style="font-weight:600;font-size:${st ? 46 : 40}px;line-height:1.1">${n}</div>${novo ? '<span class="novo" style="margin:0">Novo</span>' : ''}</div>`).join('');
  if (!st) return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi}">
    <div style="position:absolute;right:0;top:0;bottom:0;width:400px;background:url(${U('festival/pist-30.jpg')}) 52% 58%/cover"></div>
    <div style="position:absolute;right:0;top:0;bottom:0;width:400px;background:linear-gradient(90deg,${C.vi} 0%,rgba(109,15,30,0) 22%)"></div>
    <div style="position:absolute;left:72px;top:64px;width:560px">
      <div class="caps" style="font-size:18px;color:${C.ou};letter-spacing:.28em">Festival de Fatias · Cardápio</div>
      <div class="tit" style="font-size:96px;margin-top:20px">Escolha<br><i>sua fatia</i></div>
      <div style="margin-top:38px">${lista}</div>
      <div style="font-size:22px;color:#EBCDD1;margin-top:22px;line-height:1.4">Recheio generoso do miolo até a borda.</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:0;background:${C.vi3};padding:26px 72px;display:flex;justify-content:space-between;align-items:center;gap:20px">
      <div class="f" style="font-weight:800;font-size:32px">${EV.dia} · 14h</div>${thiago(.82)}</div></div>`;
  return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi}">
    <img src="${U('festival/pist-30.jpg')}" style="position:absolute;left:0;top:0;width:100%;height:760px;object-fit:cover;object-position:50% 56%">
    <div style="position:absolute;left:0;right:0;top:0;height:760px;background:linear-gradient(180deg,rgba(25,4,8,.9) 0%,rgba(25,4,8,.55) 20%,rgba(25,4,8,0) 38%,rgba(109,15,30,0) 70%,${C.vi} 100%)"></div>
    <div style="position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
    <div style="position:absolute;left:80px;right:80px;top:640px">
      <div class="tit" style="font-size:118px">Escolha<br><i>sua fatia</i></div>
      <div style="margin-top:40px">${lista}</div>
      <div class="f" style="font-weight:800;font-size:38px;margin-top:40px">${EV.dia} · a partir das 14h</div>
      <div style="margin-top:18px">${thiago(.95)}</div>
    </div></div>`;
};

// 3 · Cupom: QR para o grupo do WhatsApp.
const cupom = (w, h) => {
  const st = h > 1500, q = st ? 520 : 400;
  return `<div class="pg" style="width:${w}px;height:${h}px;background:${C.cr};color:${C.tx}">
  <div style="position:absolute;top:${st ? 150 : 60}px;left:0;right:0;display:flex;justify-content:center">${collab(C.vi, .9)}</div>
  <div style="position:absolute;left:72px;right:72px;top:${st ? 330 : 180}px;text-align:center">
    <div class="caps" style="font-size:19px;color:${C.vi};letter-spacing:.28em">Festival de Fatias</div>
    <div class="tit" style="font-size:${st ? 120 : 98}px;color:${C.vi};margin-top:18px">Ganhe um<br><i style="color:${C.ou2}">cupom de desconto</i></div>
    <div style="font-size:${st ? 32 : 28}px;line-height:1.4;margin-top:24px;color:#6B5458">Entre no grupo da Gran Dooces no WhatsApp<br>e receba o seu cupom.</div>
    <div style="display:inline-block;margin-top:${st ? 54 : 36}px;background:#fff;padding:${st ? 34 : 28}px;border-radius:32px;border:3px solid ${C.vi};box-shadow:0 30px 60px -36px rgba(86,10,23,.55)">
      <img src="${U('festival/qr.png')}" style="display:block;width:${q}px;height:${q}px;image-rendering:pixelated">
      <div class="caps" style="font-size:${st ? 19 : 17}px;color:${C.vi};letter-spacing:.16em;margin-top:${st ? 22 : 18}px">Aponte a câmera do celular</div></div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:${st ? 0 : 0}px;background:${C.vi};color:${C.cr};padding:${st ? '40px 80px 250px' : '26px 72px'};display:flex;justify-content:space-between;align-items:center;gap:20px;${st ? 'flex-direction:column;text-align:center' : ''}">
    <div class="f" style="font-weight:800;font-size:${st ? 40 : 32}px">${EV.dia} · a partir das 14h</div>${thiago(st ? .95 : .8)}</div></div>`;
};

// 4 · Story do dia: É hoje.
const hoje = (w, h) => `<div class="pg" style="width:${w}px;height:${h}px;background:${C.vi3}">
  <img src="${U('festival/choc-33.jpg')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 46%">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.85) 0%,rgba(25,4,8,0) 22%,rgba(63,6,16,0) 48%,${C.vi3} 74%)"></div>
  <div style="position:absolute;top:150px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div style="position:absolute;left:80px;right:80px;bottom:400px;text-align:center">
    <div class="tit" style="font-size:230px">É <i>hoje</i></div>
    <div class="f" style="font-weight:700;font-size:62px;margin-top:20px">Festival de Fatias</div>
    <div style="font-size:30px;color:#F3DADD;margin-top:16px">Oito sabores de panetone recheado, em fatia.</div>
    <div style="margin-top:36px">${quando()}</div>
    <div style="margin-top:30px;display:flex;justify-content:center;text-align:left">${onde()}</div>
  </div>
  <div style="position:absolute;left:60px;right:60px;bottom:110px">${recheios(true)}</div></div>`;


// ---------- Telas únicas (feed 1080×1350): cada uma traz o essencial sozinha ----------
const foto = (f, pos = 'center', extra = '') => `background:url(${U(f)}) ${pos}/cover;${extra}`;
const rodapeInfo = (cor = C.cr, fundo = C.vi3) => `<div style="position:absolute;left:0;right:0;bottom:0;background:${fundo};color:${cor};padding:28px 72px 30px;display:flex;justify-content:space-between;align-items:center;gap:24px">
  <div><div class="f" style="font-weight:800;font-size:34px;line-height:1.1">${EV.dia} · a partir das 14h</div><div style="font-size:21px;opacity:.85;margin-top:6px">${EV.end}</div></div>${thiago(.8)}</div>`;

// A · Data gigante + foto do pistache.
const tuData = () => `<div class="pg" style="width:1080px;height:1350px;background:${C.vi}">
  <div style="position:absolute;top:56px;left:72px">${collab(C.cr, .85)}</div>
  <div style="position:absolute;right:72px;top:150px;width:420px;height:800px;border-radius:220px 220px 28px 28px;${foto('festival/pist-30.jpg', '52% 55%')}"></div>
  <div style="position:absolute;left:72px;top:170px;width:470px">
    <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">Próxima quinta</div>
    <div class="tit" style="font-size:330px;line-height:.82;color:${C.ou};margin-top:26px;letter-spacing:-.05em">17</div>
    <div class="caps" style="font-size:40px;letter-spacing:.32em;margin-top:18px">Dezembro</div>
    <div style="width:80px;height:3px;background:${C.ou};margin:34px 0"></div>
    <div class="f" style="font-weight:700;font-size:46px;line-height:1.1">Quinta-feira<br>a partir das 14h</div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:1000px">
    <div class="tit" style="font-size:112px">Festival <i>de Fatias</i></div>
    <div style="margin-top:30px">${onde()}</div></div></div>`;

// B · Grade de quatro fotos com o cartão no meio.
const tuGrade = () => `<div class="pg" style="width:1080px;height:1350px;background:${C.vi3}">
  <div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6px">
    <div style="${foto('festival/choc-33.jpg', '50% 48%')}"></div><div style="${foto('festival/pist-30.jpg', '50% 55%')}"></div>
    <div style="${foto('cardapio/dubai.jpg', '50% 55%')}"></div><div style="${foto('cardapio/recheio-maos.jpg', '50% 50%')}"></div></div>
  <div style="position:absolute;inset:0;background:rgba(30,4,9,.28)"></div>
  <div style="position:absolute;left:110px;right:110px;top:50%;transform:translateY(-50%);background:${C.vi};border-radius:36px;padding:52px 56px 50px;text-align:center;box-shadow:0 40px 80px -30px rgba(0,0,0,.7);border:2px solid rgba(232,207,149,.5)">
    <div style="display:flex;justify-content:center">${collab(C.cr, .78)}</div>
    <div class="tit" style="font-size:118px;margin-top:34px">Festival<br><i>de Fatias</i></div>
    <div style="font-size:25px;color:#F3DADD;margin-top:22px;line-height:1.4">Panetone recheado em fatia, oito sabores</div>
    <div style="margin-top:30px">${quando(.92)}</div>
    <div style="margin-top:26px">${thiago(.88)}</div><div style="font-size:21px;margin-top:12px;opacity:.85">${EV.end}</div></div></div>`;

// C · Ingresso com canhoto do cupom (QR).
const tuIngresso = () => `<div class="pg" style="width:1080px;height:1350px;background:${C.cr}">
  <div style="position:absolute;inset:0;${foto('festival/choc-33.jpg', '50% 45%')};filter:blur(0px)"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(63,6,16,.55),rgba(63,6,16,.85))"></div>
  <div style="position:absolute;left:130px;right:130px;top:70px;bottom:70px;background:${C.cr};border-radius:30px;color:${C.tx};
    -webkit-mask:radial-gradient(circle 34px at 0 790px,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 34px at 100% 790px,#0000 98%,#000) right/51% 100% no-repeat">
    <div style="padding:52px 60px 0;text-align:center">
      <div style="display:flex;justify-content:center">${collab(C.vi, .74)}</div>
      <div class="caps" style="font-size:17px;color:${C.vi};letter-spacing:.3em;margin-top:40px">Ingresso para o</div>
      <div class="tit" style="font-size:124px;color:${C.vi};margin-top:18px">Festival<br><i style="color:${C.ou2}">de Fatias</i></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;margin-top:38px;border-top:2px solid #E8D5D7;border-bottom:2px solid #E8D5D7">
        <div style="padding:20px 0;border-right:2px solid #E8D5D7"><div class="caps" style="font-size:14px;color:#9A7F84">Quando</div><div class="f" style="font-weight:800;font-size:34px;color:${C.vi};margin-top:6px">Quinta, 17/12</div></div>
        <div style="padding:20px 0"><div class="caps" style="font-size:14px;color:#9A7F84">Horário</div><div class="f" style="font-weight:800;font-size:34px;color:${C.vi};margin-top:6px">A partir das 14h</div></div></div>
      <div style="margin-top:22px">${thiago(.85)}</div><div style="font-size:20px;color:#7A6266;margin-top:10px">${EV.end}</div>
    </div>
    <div style="position:absolute;left:44px;right:44px;top:788px;border-top:3px dashed #D9C2C5"></div>
    <div style="position:absolute;left:60px;right:60px;top:836px;display:flex;align-items:center;gap:36px">
      <img src="${U('festival/qr.png')}" style="width:320px;height:320px;image-rendering:pixelated;flex:none">
      <div><div class="f" style="font-weight:800;font-size:50px;line-height:1.05;color:${C.vi}">Ganhe um cupom de desconto</div>
      <div style="font-size:22px;line-height:1.4;color:#6B5458;margin-top:14px">Aponte a câmera e entre no grupo da Gran Dooces no WhatsApp.</div></div></div>
  </div></div>`;

// D · Encontro das duas marcas: preto e âmbar do Churrasco Grego em cima, vinho da Gran Dooces embaixo.
const tuEncontro = () => `<div class="pg" style="width:1080px;height:1350px;background:${C.vi}">
  <div style="position:absolute;left:0;right:0;top:0;height:560px;background:#0E0B0A"></div>
  <div style="position:absolute;left:0;right:0;top:80px;text-align:center">
    <img src="${U('festival/churrasco-logo.png')}" style="width:120px;height:120px;border-radius:50%">
    <div class="caps" style="font-size:24px;letter-spacing:.2em;color:${C.amb};margin-top:22px">O Churrasco Grego do Thiago recebe</div></div>
  <div style="position:absolute;left:50%;top:560px;transform:translate(-50%,-50%);width:420px;height:420px;border-radius:50%;${foto('festival/choc-33.jpg', '50% 47%')};box-shadow:0 0 0 10px ${C.ou},0 30px 60px -20px rgba(0,0,0,.7)"></div>
  <div style="position:absolute;left:72px;right:72px;top:800px;text-align:center">
    <div class="caps" style="font-size:20px;letter-spacing:.3em;color:${C.ou}">da Gran Dooces</div>
    <div class="tit" style="font-size:120px;margin-top:14px">Festival <i>de Fatias</i></div>
    <div style="margin-top:34px">${quando(.95)}</div>
    <div style="font-size:22px;margin-top:24px;opacity:.88">${EV.end}</div></div></div>`;

// E · Sabores tipográficos: os oito nomes como cartaz de parede.
const tuSabores = () => {
  const cores = [C.vi, C.ou2, C.vi, C.vi2, C.ou2, C.vi, C.vi2, C.ou2];
  const nomes = SAB.map(([n, novo], i) => `<span style="color:${cores[i]}">${n}${novo ? '<sup class="caps" style="font:800 16px/1 DM Sans;letter-spacing:.1em;color:#fff;background:' + C.vi + ';border-radius:999px;padding:6px 9px 5px;margin-left:8px;vertical-align:28px">novo</sup>' : ''}</span>`).join('<span style="color:#D9C2C5"> · </span>');
  return `<div class="pg" style="width:1080px;height:1350px;background:${C.cr}">
  <div style="position:absolute;top:56px;left:72px">${collab(C.vi, .8)}</div>
  <div style="position:absolute;left:72px;right:72px;top:190px">
    <div class="caps" style="font-size:20px;color:${C.vi};letter-spacing:.3em">Festival de Fatias · oito sabores</div>
    <div class="f" style="font-weight:800;font-size:84px;line-height:1.08;letter-spacing:-.02em;margin-top:30px">${nomes}</div></div>
  <div style="position:absolute;left:72px;right:72px;top:770px;height:400px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px">
    <div style="border-radius:22px;${foto('festival/choc-33.jpg', '50% 47%')}"></div><div style="border-radius:22px;${foto('festival/pist-30.jpg', '50% 55%')}"></div><div style="border-radius:22px;${foto('cardapio/recheio-maos.jpg', '50% 50%')}"></div></div>
  ${rodapeInfo()}</div>`;
};

// F · Foto cheia com frase curta.
const tuFrase = () => `<div class="pg" style="width:1080px;height:1350px;background:${C.vi3}">
  <div style="position:absolute;inset:0;${foto('cardapio/recheio-maos.jpg', '50% 42%')}"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.8) 0%,rgba(25,4,8,0) 20%,rgba(25,4,8,0) 42%,rgba(63,6,16,.94) 72%)"></div>
  <div style="position:absolute;top:56px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div style="position:absolute;left:72px;right:72px;bottom:72px">
    <div class="tit" style="font-size:112px">Próxima quinta<br>tem <i>fatia recheada</i></div>
    <div style="font-size:28px;color:#F3DADD;margin-top:24px">Festival de Fatias da Gran Dooces · oito sabores</div>
    <div style="display:flex;gap:16px;margin-top:30px;flex-wrap:wrap">
      <div style="background:${C.ou};color:${C.vi3};border-radius:999px;padding:14px 24px;font-weight:800;font-size:26px">Quinta, 17/12 · 14h</div>
      ${thiago(.8)}</div></div></div>`;

const P = [
  ['feed', '1-cartaz', 1080, 1350, cartaz], ['feed', '2-sabores', 1080, 1350, sabores], ['feed', '3-cupom', 1080, 1350, cupom],
  ['stories', '1-cartaz', 1080, 1920, cartaz], ['stories', '2-sabores', 1080, 1920, sabores], ['stories', '3-cupom', 1080, 1920, cupom], ['stories', '4-e-hoje', 1080, 1920, hoje],
  ['tela-unica', 'A-data', 1080, 1350, tuData], ['tela-unica', 'B-grade', 1080, 1350, tuGrade], ['tela-unica', 'C-ingresso', 1080, 1350, tuIngresso],
  ['tela-unica', 'D-encontro', 1080, 1350, tuEncontro], ['tela-unica', 'E-sabores', 1080, 1350, tuSabores], ['tela-unica', 'F-frase', 1080, 1350, tuFrase],
];

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
const arq = path.join(root, 'build', 'festival-fatias.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
let erro = 0;
for (const [pasta, nome, w, h, fn] of P) {
  fs.mkdirSync(path.join(OUT, pasta), { recursive: true });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn(w, h)}</body></html>`);
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  const fora = await page.evaluate(([W, H]) => [...document.querySelectorAll('.pg *')].filter(e => { const r = e.getBoundingClientRect(); return e.children.length === 0 && e.textContent.trim() && (r.right > W - 40 || r.left < 40 || r.bottom > H - 20); }).map(e => e.textContent.trim().slice(0, 30)), [w, h]);
  if (fora.length) { erro++; console.log('⚠', pasta, nome, 'encosta na borda:', fora); }
  await page.screenshot({ path: path.join(OUT, pasta, nome + '.png') });
  console.log('✓', pasta, nome);
}
await browser.close();
if (erro) process.exitCode = 1;
