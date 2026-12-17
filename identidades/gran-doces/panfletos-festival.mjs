// Gran Dooces × Churrasco Grego do Thiago · Festival de Fatias: 10 panfletos A5 para entregar na rua.
// Arte em 1540×2160 px = A5 (148×210 mm) + 3 mm de sangria de cada lado (154×216 mm). Margem de segurança de 9 mm.
// Saída: saida/panfletos-festival/ (PNG de cada um, PDF de cada um e um PDF com os 10).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node panfletos-festival.mjs
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
// FORMATO=feed: os panfletos 11 a 15 em 4:5 para o feed do Instagram (1080×1350), sem sangria; no 12 e no 15 a foto é o panetone de chocolate aberto.
const FEED = process.env.FORMATO === 'feed';
const OUT = path.join(root, 'saida', FEED ? 'panfletos-festival-feed' : 'panfletos-festival'); fs.rmSync(OUT, { recursive: true, force: true });
for (const d of FEED ? ['png'] : ['png', 'pdf']) fs.mkdirSync(path.join(OUT, d), { recursive: true });

const W = 1540, H = FEED ? 1925 : 2160, M = FEED ? 90 : 125; // M = sangria (31 px) + margem de segurança
const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#C9A050', cr: '#FBF1F1', tx: '#2A1216', amb: '#F2AC3E', pr: '#0E0B0A' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const EV = { data: '17 de dezembro', end: 'Av. da Integração, 1 · Vila Eduardo · Petrolina' };
const SAB = [['Chocolate Nobre'], ['Ninho'], ['Kinder'], ['Ninho com Nutella'], ['Pistache'], ['Dubai'], ['Kinder Bueno', 1], ['Ninho com Morango', 1]];

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden;width:${W}px;height:${H}px}
.caps{text-transform:uppercase;letter-spacing:.18em;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.9;letter-spacing:-.02em}
.tit i{font-style:italic;font-weight:800;color:${C.ou}}
.ab{position:absolute;left:${M}px;right:${M}px}
@page{size:154mm 216mm;margin:0}</style>`;
const foto = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;
const pin = (cor, px) => `<svg viewBox="0 0 24 24" style="width:${px}px;height:${px}px;flex:none" fill="none" stroke="${cor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`;

// Assinatura das duas marcas, com o mesmo peso.
const collab = (cor = C.cr, s = 1.4) => { const tc = cor !== C.cr ? '#1A1210' : C.amb; return `<div style="display:flex;align-items:center;gap:${24 * s}px;color:${cor}">
  <div style="text-align:center;line-height:1"><div class="f" style="font-weight:800;font-size:${42 * s}px;letter-spacing:-.01em">Gran Dooces</div><div class="caps" style="font-size:${12 * s}px;letter-spacing:.42em;margin-top:${6 * s}px;margin-right:-.42em">Confeitaria</div></div>
  <div style="font-size:${34 * s}px;opacity:.7">×</div>
  <div style="display:flex;align-items:center;gap:${14 * s}px"><img src="${U('festival/churrasco-logo.png')}" style="width:${78 * s}px;height:${78 * s}px;border-radius:50%;box-shadow:0 0 0 ${3 * s}px ${C.amb}">
  <div class="f" style="font-weight:800;font-size:${29 * s}px;line-height:1.02;color:${tc}">Churrasco Grego<br>do Thiago</div></div></div>`; };

// Selo do parceiro (preto e âmbar do Churrasco Grego).
const thiago = (s = 1.4) => `<span style="display:inline-flex;align-items:center;gap:${14 * s}px;background:${C.pr};border:${2 * s}px solid ${C.amb};border-radius:999px;padding:${8 * s}px ${26 * s}px ${8 * s}px ${8 * s}px;text-align:left;vertical-align:middle">
  <img src="${U('festival/churrasco-logo.png')}" style="width:${56 * s}px;height:${56 * s}px;border-radius:50%;flex:none">
  <span style="line-height:1.05"><span class="caps" style="display:block;font-size:${13 * s}px;color:${C.amb};letter-spacing:.2em">Na casa do parceiro</span><span class="f" style="display:block;font-weight:800;font-size:${27 * s}px;color:#FFF6E8;margin-top:${5 * s}px;white-space:nowrap">Churrasco Grego do Thiago</span></span></span>`;

const quando = (s = 1.4, cor = C.cr, borda = C.ou, rot = C.ou) => `<div style="display:inline-grid;grid-template-columns:auto auto;border:${2 * s}px solid ${borda};border-radius:${22 * s}px;color:${cor};overflow:hidden;text-align:left">
  <div style="padding:${18 * s}px ${30 * s}px;border-right:${2 * s}px solid ${borda}"><div class="caps" style="font-size:${15 * s}px;color:${rot};letter-spacing:.2em">Quinta-feira</div><div class="f" style="font-weight:800;font-size:${44 * s}px;line-height:1.05;margin-top:${4 * s}px">${EV.data}</div></div>
  <div style="padding:${18 * s}px ${30 * s}px"><div class="caps" style="font-size:${15 * s}px;color:${rot};letter-spacing:.2em">A partir das</div><div class="f" style="font-weight:800;font-size:${44 * s}px;line-height:1.05;margin-top:${4 * s}px">14h</div></div></div>`;

const onde = (cor = C.cr, s = 1.4, centro = false) => `<div style="color:${cor}">${thiago(s)}<div style="display:flex;gap:${8 * s}px;align-items:center;${centro ? 'justify-content:center;' : ''}font-size:${22 * s}px;opacity:.9;margin-top:${14 * s}px">${pin(C.ou2, 24 * s)}${EV.end}</div></div>`;

// Faixa do cupom (QR do grupo) no pé do panfleto. Altura 440 px.
const RQ = FEED ? 420 : 440;
const rodape = (tema = 'escuro', centro = false) => {
  if (FEED) return rodapeFeed(tema);
  const esc = tema === 'escuro', fundo = esc ? C.vi3 : '#fff', cor = esc ? C.cr : C.tx, dest = esc ? C.ou : C.vi;
  return `<div style="position:absolute;left:0;right:0;bottom:0;height:${RQ}px;background:${fundo};${esc ? '' : `border-top:6px solid ${C.vi};`}color:${cor}">
  <div style="position:absolute;left:${M}px;right:${M}px;top:${FEED ? 36 : 50}px;bottom:${FEED ? 50 : M - 20}px;display:flex;align-items:center;${centro ? 'justify-content:center;' : ''}gap:${FEED ? 44 : 52}px">
    <div style="background:#fff;padding:${FEED ? 14 : 18}px;border-radius:22px;${esc ? '' : `border:3px solid ${C.vi};`}flex:none"><img src="${U('festival/qr.png')}" style="display:block;width:${FEED ? 200 : 230}px;height:${FEED ? 200 : 230}px;image-rendering:pixelated"></div>
    <div><div class="f" style="font-weight:800;font-size:${FEED ? 56 : 60}px;line-height:1.02;color:${dest}">Ganhe um cupom<br>de desconto</div>
      <div style="font-size:${FEED ? 28 : 30}px;line-height:1.35;margin-top:${FEED ? 12 : 16}px;opacity:.9">${FEED ? 'Entre no grupo da Gran Dooces<br>no WhatsApp pelo QR code.' : 'Aponte a câmera e entre no grupo<br>da Gran Dooces no WhatsApp.'}</div>
      <div class="caps" style="font-size:20px;letter-spacing:.12em;margin-top:18px;color:${esc ? C.amb : '#8A6E73'}">@grandooces · @churrascogregodothiago</div></div></div></div>`;
};
// No feed: os recheios em pílulas e, embaixo, o cupom com um QR menor.
const rodapeFeed = tema => {
  const esc = tema === 'escuro', fundo = esc ? C.vi3 : '#fff', cor = esc ? C.cr : C.tx, dest = esc ? C.ou : C.vi;
  const pil = SAB.map(([n, novo]) => `<span style="font-size:30px;font-weight:700;line-height:1;padding:12px 22px;border-radius:999px;white-space:nowrap;${novo ? `background:${dest};color:${esc ? C.vi3 : '#fff'}` : `border:2px solid ${esc ? 'rgba(232,207,149,.55)' : 'rgba(109,15,30,.4)'};color:${cor}`}">${n}${novo ? ' · novo' : ''}</span>`).join('');
  return `<div style="position:absolute;left:0;right:0;bottom:0;height:${RQ}px;background:${fundo};${esc ? '' : `border-top:6px solid ${C.vi};`}color:${cor}">
  <div style="position:absolute;left:${M}px;right:${M}px;top:30px">
    <div class="caps" style="font-size:20px;color:${dest};letter-spacing:.3em;text-align:center">Os recheios</div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:14px">${pil}</div></div>
  <div style="position:absolute;left:${M}px;right:${M}px;bottom:36px;display:flex;align-items:center;justify-content:center;gap:28px;border-top:2px solid ${esc ? 'rgba(232,207,149,.3)' : 'rgba(109,15,30,.2)'};padding-top:22px">
    <div style="background:#fff;padding:8px;border-radius:12px;${esc ? '' : `border:2px solid ${C.vi};`}flex:none"><img src="${U('festival/qr.png')}" style="display:block;width:104px;height:104px;image-rendering:pixelated"></div>
    <div><div class="f" style="font-weight:800;font-size:42px;line-height:1.02;color:${dest}">Ganhe um cupom de desconto</div>
      <div style="font-size:24px;margin-top:8px;opacity:.9">Entre no grupo da Gran Dooces no WhatsApp pelo QR code.</div></div></div></div>`;
};
const HT = H - RQ; // altura útil acima do rodapé

// 01 · Cartaz com a foto do chocolate.
const p01 = () => `<div class="pg" style="background:${C.vi3}">
  <div style="position:absolute;left:0;right:0;top:0;height:1180px;${foto('festival/choc-33.jpg', '50% 46%')}"></div>
  <div style="position:absolute;left:0;right:0;top:0;height:${HT}px;background:linear-gradient(180deg,rgba(25,4,8,.85) 0%,rgba(25,4,8,0) 15%,rgba(63,6,16,0) 38%,${C.vi3} 66%)"></div>
  <div style="position:absolute;top:${M}px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div class="ab" style="bottom:${RQ + 70}px">
    <div class="caps" style="font-size:28px;color:${C.ou};letter-spacing:.28em">Fatias de panetone recheado</div>
    <div class="tit" style="font-size:224px;margin-top:22px">Festival<br><i>de Fatias</i></div>
    <div style="font-size:38px;line-height:1.35;margin-top:30px;color:#F3DADD">Oito sabores, com duas novidades: <b style="color:#fff">Kinder Bueno</b> e <b style="color:#fff">Ninho com Morango</b>.</div>
    <div style="margin-top:40px">${quando()}</div>
    <div style="margin-top:34px">${onde()}</div></div>
  ${rodape()}</div>`;

// 02 · Data gigante e foto do pistache em arco.
const p02 = () => `<div class="pg" style="background:${C.vi}">
  <div style="position:absolute;top:${M}px;left:${M}px">${collab(C.cr, 1.25)}</div>
  <div style="position:absolute;right:${M}px;top:300px;width:600px;height:1000px;border-radius:300px 300px 36px 36px;${foto('festival/pist-30.jpg', '52% 55%')}"></div>
  <div style="position:absolute;left:${M}px;top:320px;width:620px">
    <div class="caps" style="font-size:28px;color:${C.ou};letter-spacing:.3em">Próxima quinta</div>
    <div class="tit" style="font-size:470px;line-height:.82;color:${C.ou};margin-top:30px;letter-spacing:-.05em">17</div>
    <div class="caps" style="font-size:56px;letter-spacing:.3em;margin-top:22px">Dezembro</div>
    <div style="width:110px;height:4px;background:${C.ou};margin:44px 0"></div>
    <div class="f" style="font-weight:700;font-size:64px;line-height:1.1">Quinta-feira<br>a partir das 14h</div></div>
  <div class="ab" style="bottom:${RQ + 70}px">
    <div class="tit" style="font-size:158px">Festival <i>de Fatias</i></div>
    <div style="margin-top:36px">${onde()}</div></div>
  ${rodape()}</div>`;

// 03 · Grade de quatro fotos com cartão no meio.
const p03 = () => `<div class="pg" style="background:${C.vi3}">
  <div style="position:absolute;left:0;right:0;top:0;height:${HT}px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:8px">
    <div style="${foto('festival/choc-33.jpg', '50% 48%')}"></div><div style="${foto('festival/pist-30.jpg', '50% 55%')}"></div>
    <div style="${foto('cardapio/dubai.jpg', '50% 55%')}"></div><div style="${foto('cardapio/recheio-maos.jpg', '50% 50%')}"></div></div>
  <div style="position:absolute;left:0;right:0;top:0;height:${HT}px;background:rgba(30,4,9,.3)"></div>
  <div style="position:absolute;left:${M + 20}px;right:${M + 20}px;top:${HT / 2}px;transform:translateY(-50%);background:${C.vi};border-radius:48px;padding:70px 64px 66px;text-align:center;border:3px solid rgba(232,207,149,.55);box-shadow:0 50px 90px -30px rgba(0,0,0,.7)">
    <div style="display:flex;justify-content:center">${collab(C.cr, 1.05)}</div>
    <div class="tit" style="font-size:170px;margin-top:44px">Festival<br><i>de Fatias</i></div>
    <div style="font-size:36px;color:#F3DADD;margin-top:28px">Panetone recheado em fatia, oito sabores</div>
    <div style="margin-top:40px">${quando(1.25)}</div>
    <div style="margin-top:34px">${onde(C.cr, 1.2, true)}</div></div>
  ${rodape()}</div>`;

// 04 · Ingresso, com o canhoto do cupom.
const p04 = () => `<div class="pg" style="background:${C.vi3}">
  <div style="position:absolute;inset:0;${foto('festival/choc-33.jpg', '50% 45%')}"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(63,6,16,.6),rgba(63,6,16,.9))"></div>
  <div style="position:absolute;left:${M + 30}px;right:${M + 30}px;top:${M + 10}px;bottom:${M + 10}px;background:${C.cr};border-radius:44px;color:${C.tx};
    -webkit-mask:radial-gradient(circle 46px at 0 1330px,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 46px at 100% 1330px,#0000 98%,#000) right/51% 100% no-repeat">
    <div style="padding:76px 70px 0;text-align:center">
      <div style="display:flex;justify-content:center">${collab(C.vi, 1.05)}</div>
      <div class="caps" style="font-size:26px;color:${C.vi};letter-spacing:.3em;margin-top:58px">Ingresso para o</div>
      <div class="tit" style="font-size:186px;color:${C.vi};margin-top:20px">Festival<br><i style="color:${C.ou2}">de Fatias</i></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;margin-top:52px;border-top:3px solid #E8D5D7;border-bottom:3px solid #E8D5D7">
        <div style="padding:28px 0;border-right:3px solid #E8D5D7"><div class="caps" style="font-size:20px;color:#9A7F84">Quando</div><div class="f" style="font-weight:800;font-size:50px;color:${C.vi};margin-top:8px">Quinta, 17/12</div></div>
        <div style="padding:28px 0"><div class="caps" style="font-size:20px;color:#9A7F84">Horário</div><div class="f" style="font-weight:800;font-size:50px;color:${C.vi};margin-top:8px">A partir das 14h</div></div></div>
      <div style="margin-top:38px">${thiago(1.25)}</div>
      <div style="font-size:30px;color:#7A6266;margin-top:16px">${EV.end}</div></div>
    <div style="position:absolute;left:60px;right:60px;top:1328px;border-top:4px dashed #D9C2C5"></div>
    <div style="position:absolute;left:70px;right:70px;top:1400px;display:flex;align-items:center;gap:48px">
      <img src="${U('festival/qr.png')}" style="width:400px;height:400px;image-rendering:pixelated;flex:none">
      <div><div class="f" style="font-weight:800;font-size:70px;line-height:1.02;color:${C.vi}">Ganhe um cupom de desconto</div>
      <div style="font-size:32px;line-height:1.35;color:#6B5458;margin-top:20px">Aponte a câmera e entre no grupo da Gran Dooces no WhatsApp.</div>
      <div class="caps" style="font-size:19px;letter-spacing:.1em;color:#8A6E73;margin-top:20px">@grandooces · @churrascogregodothiago</div></div></div>
  </div></div>`;

// 05 · Encontro das marcas: preto do Churrasco Grego em cima, vinho da Gran Dooces embaixo.
const p05 = () => `<div class="pg" style="background:${C.vi}">
  <div style="position:absolute;left:0;right:0;top:0;height:780px;background:${C.pr}"></div>
  <div style="position:absolute;left:0;right:0;top:${M}px;text-align:center">
    <img src="${U('festival/churrasco-logo.png')}" style="width:190px;height:190px;border-radius:50%">
    <div class="f" style="font-weight:800;font-size:64px;color:${C.amb};margin-top:26px">Churrasco Grego do Thiago</div>
    <div class="caps" style="font-size:28px;letter-spacing:.3em;color:#E9DCC6;margin-top:14px">recebe a Gran Dooces</div></div>
  <div style="position:absolute;left:50%;top:780px;transform:translate(-50%,-50%);width:520px;height:520px;border-radius:50%;${foto('festival/choc-33.jpg', '50% 47%')};box-shadow:0 0 0 14px ${C.ou},0 40px 80px -20px rgba(0,0,0,.7)"></div>
  <div class="ab" style="top:1080px;text-align:center">
    <div class="tit" style="font-size:168px">Festival <i>de Fatias</i></div>
    <div style="font-size:36px;color:#F3DADD;margin-top:24px">Panetone recheado em fatia, oito sabores</div>
    <div style="margin-top:40px">${quando(1.3)}</div>
    <div style="font-size:32px;margin-top:30px;display:flex;gap:10px;justify-content:center;align-items:center;opacity:.92">${pin(C.ou, 36)}${EV.end}</div></div>
  ${rodape()}</div>`;

// 06 · Sabores tipográficos com fotos.
const p06 = () => {
  const cores = [C.vi, C.ou2, C.vi, C.vi2, C.ou2, C.vi, C.vi2, C.ou2];
  const nomes = SAB.map(([n, novo], i) => `<span style="color:${cores[i]}">${n}${novo ? `<sup class="caps" style="font:800 22px/1 DM Sans;letter-spacing:.1em;color:#fff;background:${C.vi};border-radius:999px;padding:8px 12px 7px;margin-left:10px;vertical-align:40px">novo</sup>` : ''}</span>`).join('<span style="color:#D9C2C5"> · </span>');
  return `<div class="pg" style="background:${C.cr};color:${C.tx}">
  <div style="position:absolute;top:${M}px;left:${M}px">${collab(C.vi, 1.25)}</div>
  <div class="ab" style="top:330px">
    <div class="caps" style="font-size:28px;color:${C.vi};letter-spacing:.3em">Festival de Fatias · oito sabores</div>
    <div class="f" style="font-weight:800;font-size:118px;line-height:1.08;letter-spacing:-.02em;margin-top:36px">${nomes}</div></div>
  <div class="ab" style="top:1110px;height:330px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px">
    <div style="border-radius:28px;${foto('festival/choc-33.jpg', '50% 47%')}"></div><div style="border-radius:28px;${foto('festival/pist-30.jpg', '50% 55%')}"></div><div style="border-radius:28px;${foto('cardapio/recheio-maos.jpg', '50% 50%')}"></div></div>
  <div class="ab" style="top:1490px;display:flex;align-items:center;justify-content:space-between;gap:30px">
    <div class="f" style="font-weight:800;font-size:58px;color:${C.vi};line-height:1.05">Quinta, 17/12<br><span style="font-size:42px">a partir das 14h</span></div>${thiago(1.15)}</div>
  ${rodape()}</div>`;
};

// 07 · Foto cheia com frase curta.
const p07 = () => `<div class="pg" style="background:${C.vi3}">
  <div style="position:absolute;left:0;right:0;top:0;height:${HT}px;${foto('cardapio/recheio-maos.jpg', '50% 40%')}"></div>
  <div style="position:absolute;left:0;right:0;top:0;height:${HT + 2}px;background:linear-gradient(180deg,rgba(25,4,8,.85) 0%,rgba(25,4,8,0) 16%,rgba(25,4,8,0) 38%,${C.vi3} 76%)"></div>
  <div style="position:absolute;top:${M}px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div class="ab" style="bottom:${RQ + 70}px">
    <div class="tit" style="font-size:164px">Próxima quinta<br>tem <i>fatia recheada</i></div>
    <div style="font-size:40px;color:#F3DADD;margin-top:30px">Festival de Fatias da Gran Dooces · oito sabores</div>
    <div style="margin-top:40px">${quando()}</div>
    <div style="margin-top:34px">${onde()}</div></div>
  ${rodape()}</div>`;

// 08 · Cardápio em lista com foto lateral.
const p08 = () => {
  const lista = SAB.map(([n, novo], i) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0;border-bottom:2px solid rgba(232,207,149,.3)${i === 0 ? ';border-top:2px solid rgba(232,207,149,.3)' : ''}">
    <div class="f" style="font-weight:600;font-size:56px;line-height:1.1">${n}</div>${novo ? `<span class="caps" style="background:${C.ou};color:${C.vi3};font-size:22px;padding:10px 16px 9px;border-radius:999px">Novo</span>` : ''}</div>`).join('');
  return `<div class="pg" style="background:${C.vi}">
  <div style="position:absolute;right:0;top:0;width:520px;height:${HT}px;${foto('festival/pist-30.jpg', '52% 58%')}"></div>
  <div style="position:absolute;right:0;top:0;width:520px;height:${HT}px;background:linear-gradient(90deg,${C.vi} 0%,rgba(109,15,30,0) 26%)"></div>
  <div style="position:absolute;left:${M}px;top:${M}px;width:800px">
    ${collab(C.cr, 1.1)}
    <div class="tit" style="font-size:150px;margin-top:60px">Escolha<br><i>sua fatia</i></div>
    <div style="margin-top:46px">${lista}</div>
    <div class="f" style="font-weight:800;font-size:50px;margin-top:44px">Quinta, 17/12 · a partir das 14h</div>
    <div style="margin-top:24px">${thiago(1.2)}</div></div>
  ${rodape()}</div>`;
};

// 09 · Branco e econômico de tinta: foto redonda, texto vinho.
const p09 = () => `<div class="pg" style="background:#fff;color:${C.tx}">
  <div style="position:absolute;top:${M}px;left:0;right:0;display:flex;justify-content:center">${collab(C.vi, 1.25)}</div>
  <div style="position:absolute;left:50%;top:330px;transform:translateX(-50%);width:620px;height:620px;border-radius:50%;${foto('festival/choc-33.jpg', '50% 47%')};box-shadow:0 0 0 12px #fff,0 0 0 16px ${C.vi}"></div>
  <div class="ab" style="top:1010px;text-align:center">
    <div class="tit" style="font-size:176px;color:${C.vi}">Festival <i style="color:${C.ou2}">de Fatias</i></div>
    <div style="font-size:38px;color:#6B5458;margin-top:44px">Panetone recheado em fatia · oito sabores</div>
    <div style="margin-top:42px">${quando(1.3, C.vi, C.vi, '#9A7F84')}</div>
    <div style="margin-top:34px">${thiago(1.25)}</div>
    <div style="font-size:30px;color:#6B5458;margin-top:16px">${EV.end}</div></div>
  ${rodape('claro')}</div>`;

// 10 · Desafio: quantos sabores você prova?
const p10 = () => {
  const caixa = `<span style="width:52px;height:52px;border:5px solid ${C.vi};border-radius:12px;flex:none;display:inline-block"></span>`;
  const itens = SAB.map(([n, novo]) => `<div style="display:flex;align-items:center;gap:26px;padding:16px 0">${caixa}<span class="f" style="font-weight:700;font-size:54px;color:${C.tx}">${n}</span>${novo ? `<span class="caps" style="background:${C.vi};color:#fff;font-size:20px;padding:9px 14px 8px;border-radius:999px">Novo</span>` : ''}</div>`);
  return `<div class="pg" style="background:${C.cr};color:${C.tx}">
  <div style="position:absolute;top:${M}px;left:${M}px">${collab(C.vi, 1.15)}</div>
  <div class="ab" style="top:300px">
    <div class="caps" style="font-size:28px;color:${C.vi};letter-spacing:.3em">Festival de Fatias</div>
    <div class="tit" style="font-size:132px;color:${C.vi};margin-top:22px">Quantos sabores<br><i style="color:${C.ou2}">você vai provar?</i></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:40px;margin-top:50px">${itens.join('')}</div></div>
  <div class="ab" style="top:1440px;display:flex;align-items:center;justify-content:space-between;gap:30px;padding-top:40px;border-top:3px solid #E3CDD0">
    <div class="f" style="font-weight:800;font-size:58px;color:${C.vi};line-height:1.05">Quinta, 17/12<br><span style="font-size:42px">a partir das 14h</span></div>
    <div style="text-align:right">${thiago(1.1)}<div style="font-size:24px;color:#6B5458;margin-top:12px">${EV.end}</div></div></div>
  ${rodape()}</div>`;
};


// ---------- 11 a 15: o nome "Festival de Fatias" como protagonista ----------
// .fit = linha que cresce até ocupar a largura indicada em data-w (ajustada no navegador antes de gerar).
const fit = (txt, w, estilo = '') => `<div class="fit" data-w="${w}" style="white-space:nowrap;line-height:.86;${estilo}"><span style="display:inline-block">${txt}</span></div>`;
const L = W - 2 * M; // largura útil
// Nome do evento: "Festival" e "Recheados" pequenos, "Fatias de Panetone" grande.
const faixa = (txt, cor, tam, estilo = '', linha = cor) => `<div style="display:flex;align-items:center;gap:30px"><div style="flex:1;height:4px;background:${linha}"></div><div style="font-size:${tam}px;color:${cor};line-height:1;white-space:nowrap;${estilo}">${txt}</div><div style="flex:1;height:4px;background:${linha}"></div></div>`;
const festival = (cor, tam, linha) => faixa('Festival', cor, tam, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:700;font-style:italic`, linha);
const recheados = (cor, tam, linha) => faixa('RECHEADOS', cor, tam, 'font-weight:800;letter-spacing:.32em;padding-left:.32em', linha);

// 11 · Pilha: FESTIVAL / de / FATIAS de borda a borda.
const p11 = () => `<div class="pg" style="background:${C.vi}">
  <div style="position:absolute;top:${M}px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div class="ab" style="top:${FEED ? 240 : 380}px;text-align:center">
    <div style="margin-bottom:${FEED ? 24 : 34}px">${festival(C.ou, 110)}</div>
    ${fit('Fatias de', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;letter-spacing:-.02em;color:${C.cr}`)}
    ${fit('Panetone', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:800;font-style:italic;letter-spacing:-.02em;color:${C.ou};margin-top:16px`)}
    <div style="margin-top:${FEED ? 30 : 40}px">${recheados(C.ou, 60)}</div>
    ${FEED ? '' : `<div style="font-size:40px;color:#F3DADD;margin-top:40px">Oito sabores · dois lançamentos</div>`}
    <div style="margin-top:${FEED ? 30 : 44}px">${quando(1.35)}</div>
    <div style="margin-top:36px">${onde(C.cr, 1.3, true)}</div></div>
  ${rodape()}</div>`;

// 12 · Foto em cima e o nome gigante entrando nela.
const p12 = () => `<div class="pg" style="background:${C.vi3}">
  <div style="position:absolute;left:0;right:0;top:0;height:1000px;${FEED ? foto('festival/ab-112.jpg', '50% 55%') : foto('festival/choc-33.jpg', '50% 44%')}"></div>
  <div style="position:absolute;left:0;right:0;top:0;height:1010px;background:linear-gradient(180deg,rgba(25,4,8,.8) 0%,rgba(25,4,8,0) 22%,rgba(63,6,16,0) 55%,${C.vi3} 100%)"></div>
  <div style="position:absolute;top:${M}px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div class="ab" style="top:${FEED ? 470 : 560}px">
    <div style="margin-bottom:26px">${faixa('FESTIVAL', '#fff', 64, 'font-weight:800;letter-spacing:.32em;padding-left:.32em;text-shadow:0 4px 20px rgba(0,0,0,.6)', C.ou)}</div>
    ${fit('FATIAS DE', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;letter-spacing:-.01em;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.45)`)}
    ${fit('PANETONE', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;letter-spacing:-.01em;color:${C.ou};margin-top:14px`)}
    <div style="margin-top:30px">${recheados('#fff', 64, C.ou)}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:30px;margin-top:56px">${quando(1.25)}<div style="font-size:36px;line-height:1.3;color:#F3DADD;text-align:right">8 sabores<br>2 novidades</div></div>
    <div style="margin-top:36px">${onde()}</div></div>
  ${rodape()}</div>`;

// 13 · Sanduíche: FESTIVAL em cima, a foto no meio, DE FATIAS embaixo.
const p13 = () => `<div class="pg" style="background:${C.cr};color:${C.tx}">
  <div style="position:absolute;top:${M}px;left:0;right:0;display:flex;justify-content:center">${collab(C.vi, 1.2)}</div>
  <div class="ab" style="top:${FEED ? 220 : 270}px">
    <div style="margin-bottom:20px">${festival(C.vi, 96, C.ou2)}</div>
    ${fit('FATIAS DE', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;color:${C.vi}`)}
    <div style="height:${FEED ? 300 : 380}px;border-radius:40px;margin:30px 0;${foto('festival/pist-30.jpg', '50% 56%')}"></div>
    ${fit('PANETONE', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;color:${C.vi}`)}
    <div style="margin-top:22px">${recheados(C.vi, 56, C.ou2)}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:30px;margin-top:36px">${quando(1.2, C.vi, C.vi, '#9A7F84')}${thiago(1.1)}</div></div>
  ${rodape()}</div>`;

// 14 · Branco econômico com o nome enorme.
const p14 = () => `<div class="pg" style="background:#fff;color:${C.tx}">
  <div style="position:absolute;top:${M}px;left:0;right:0;display:flex;justify-content:center">${collab(C.vi, 1.25)}</div>
  <div class="ab" style="top:${FEED ? 240 : 290}px;text-align:center">
    <div style="margin-bottom:28px">${festival(C.ou2, 100)}</div>
    ${fit('Fatias de', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;letter-spacing:-.02em;color:${C.vi}`)}
    ${fit('Panetone', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:800;font-style:italic;letter-spacing:-.02em;color:${C.ou2};margin-top:10px`)}
    <div style="margin-top:30px">${recheados(C.vi, 54, C.ou2)}</div>
    ${FEED ? '' : `<div style="display:flex;justify-content:center;gap:30px;margin-top:36px">${['festival/choc-33.jpg|50% 47%', 'festival/pist-30.jpg|50% 55%', 'cardapio/recheio-maos.jpg|50% 50%'].map(x => { const [f, pos] = x.split('|'); return `<div style="width:${FEED ? 120 : 200}px;height:${FEED ? 120 : 200}px;border-radius:50%;${foto(f, pos)};box-shadow:0 0 0 6px #fff,0 0 0 9px ${C.vi}"></div>`; }).join('')}</div>`}
    <div style="margin-top:${FEED ? 28 : 40}px">${quando(1.3, C.vi, C.vi, '#9A7F84')}</div>
    <div style="margin-top:${FEED ? 22 : 30}px">${thiago(1.2)}</div>
    <div style="font-size:28px;color:#6B5458;margin-top:14px">${EV.end}</div></div>
  ${rodape('claro')}</div>`;

// 15 · Selo: o nome dentro de um emblema redondo, com as marcas escritas na volta.
const p15 = () => `<div class="pg" style="background:${C.vi3}">
  <div style="position:absolute;inset:0;${FEED ? foto('festival/ab-114.jpg', '50% 50%') : foto('festival/choc-33.jpg', '50% 46%')}"></div>
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,rgba(63,6,16,.55) 0%,rgba(63,6,16,.9) 60%,${C.vi3} 85%)"></div>
  <div style="position:absolute;left:50%;top:${FEED ? 120 : 150}px;transform:translateX(-50%);width:1180px;height:1180px">
    <div style="position:absolute;inset:0;border-radius:50%;background:${C.vi};box-shadow:0 0 0 10px ${C.ou},0 40px 90px -20px rgba(0,0,0,.7)"></div>
    <svg viewBox="0 0 1180 1180" style="position:absolute;inset:0"><defs><path id="aro" d="M590,590 m-500,0 a500,500 0 1,1 1000,0 a500,500 0 1,1 -1000,0"/></defs>
      <circle cx="590" cy="590" r="455" fill="none" stroke="${C.ou}" stroke-width="3" opacity=".6"/>
      <text fill="${C.ou}" font-family="DM Sans" font-weight="800" font-size="46" letter-spacing="10"><textPath href="#aro" startOffset="0">GRAN DOOCES × CHURRASCO GREGO DO THIAGO · QUINTA, 17 DE DEZEMBRO · A PARTIR DAS 14H ·</textPath></text></svg>
    <div style="position:absolute;left:150px;right:150px;top:250px;text-align:center">
      <div style="margin:0 60px 24px">${festival(C.ou, 84)}</div>
      ${fit('Fatias de', 800, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;color:${C.cr}`)}
      ${fit('Panetone', 820, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:800;font-style:italic;color:${C.ou};margin-top:10px`)}
      <div style="margin:26px 60px 0">${recheados(C.ou, 46)}</div>
      <div style="font-size:36px;color:#F3DADD;margin-top:26px">8 sabores · 2 novidades</div></div></div>
  <div class="ab" style="top:${FEED ? 1340 : 1420}px;display:flex;justify-content:center">${onde(C.cr, 1.3, true)}</div>
  ${rodape()}</div>`;


// 16–20 · Variações do 12 (foto em cima, nome gigante) com os recheios no espaço livre.
const rech = (modo, esc = true) => {
  const cor = esc ? C.cr : C.tx, dest = esc ? C.ou : C.vi, fraco = esc ? 'rgba(232,207,149,.55)' : 'rgba(109,15,30,.35)';
  const tit = `<div style="margin-bottom:24px">${faixa('OS RECHEIOS', dest, 26, 'font-weight:800;letter-spacing:.34em;padding-left:.34em', fraco)}</div>`;
  if (modo === 'pilulas') return tit + `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px">${SAB.map(([n, novo]) => `<span style="font-size:32px;font-weight:700;line-height:1;padding:15px 26px;border-radius:999px;white-space:nowrap;${novo ? `background:${dest};color:${esc ? C.vi3 : '#fff'}` : `border:2.5px solid ${fraco};color:${cor}`}">${n}${novo ? ' · novo' : ''}</span>`).join('')}</div>`;
  if (modo === 'lista') return tit + `<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 60px">${SAB.map(([n, novo]) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:2px solid ${fraco}"><span class="f" style="font-weight:700;font-size:35px;color:${novo ? dest : cor}">${n}</span>${novo ? `<span class="caps" style="font-size:16px;background:${dest};color:${esc ? C.vi3 : '#fff'};padding:7px 12px;border-radius:999px">Novo</span>` : ''}</div>`).join('')}</div>`;
  if (modo === 'linha') return tit + `<div class="f" style="text-align:center;font-weight:600;font-style:italic;font-size:46px;line-height:1.45;color:${cor}">${SAB.map(([n, novo]) => novo ? `<span style="color:${dest};font-weight:800;white-space:nowrap">${n}<sup class="caps" style="font:800 15px/1 DM Sans;letter-spacing:.12em;color:${esc ? C.vi3 : '#fff'};background:${dest};border-radius:999px;padding:6px 10px;margin-left:8px;vertical-align:22px;font-style:normal">novo</sup></span>` : n).join(`<span style="color:${fraco}"> · </span>`)}</div>`;
  // grade 4 × 2
  return tit + `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">${SAB.map(([n, novo]) => `<div style="position:relative;display:flex;align-items:center;justify-content:center;text-align:center;height:98px;padding:0 12px;border-radius:20px;${novo ? `background:${dest};color:${esc ? C.vi3 : '#fff'}` : `background:${esc ? 'rgba(251,241,241,.08)' : '#F6EDEE'};border:2px solid ${fraco};color:${cor}`}"><span class="f" style="font-weight:800;font-size:30px;line-height:1.05">${n}</span>${novo ? `<span class="caps" style="position:absolute;top:-13px;right:12px;font-size:14px;background:${esc ? C.cr : C.vi3};color:${esc ? C.vi : '#fff'};padding:6px 10px;border-radius:999px">Novo</span>` : ''}</div>`).join('')}</div>`;
};
// Foto + degradê já misturados num JPG (degradê transparente sobre foto sai rosado em alguns leitores de PDF).
const fundoJpg = (f, pos, h, cor, cheia) => {
  const out = path.join(root, 'build', `fundo-${path.basename(f, '.jpg')}-${h}-${cor.slice(1)}${cheia ? '-c' : ''}.jpg`);
  const py = `import sys
from PIL import Image, ImageOps
W,H=${W},${h}
im=ImageOps.exif_transpose(Image.open(sys.argv[1])).convert('RGB')
px,py=[float(v.strip('%'))/100 for v in sys.argv[2].split()]
k=max(W/im.width,H/im.height);im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
x=round((im.width-W)*px);y=round((im.height-H)*py);im=im.crop((x,y,x+W,y+H))
cor=tuple(int(sys.argv[3][i:i+2],16) for i in (1,3,5));esc=(25,4,8);vi3=(63,6,16)
cheia=sys.argv[5]=='1'
st=[(0,esc,.75),(.18,esc,.2),(.40,vi3,.55),(.60,vi3,.94),(.80,cor,1),(1,cor,1)] if cheia else [(0,esc,.8),(.22,esc,0),(.55,cor,0),(1,cor,1)]
ov=Image.new('RGB',(W,H));m=Image.new('L',(W,H))
from PIL import ImageDraw
d1=ImageDraw.Draw(ov);d2=ImageDraw.Draw(m)
for yy in range(H):
  t=yy/(H-1)
  for i in range(len(st)-1):
    a,b=st[i],st[i+1]
    if a[0]<=t<=b[0]:
      u=(t-a[0])/((b[0]-a[0]) or 1);c=tuple(round(a[1][j]+(b[1][j]-a[1][j])*u) for j in range(3));al=a[2]+(b[2]-a[2])*u;break
  d1.line([(0,yy),(W,yy)],fill=c);d2.line([(0,yy),(W,yy)],fill=round(al*255))
im.paste(ov,(0,0),m);im.save(sys.argv[4],quality=90)`;
  if (!fs.existsSync(out)) { fs.mkdirSync(path.dirname(out), { recursive: true }); execFileSync('python3', ['-c', py, path.join(root, 'fotos-natal', f), pos, cor, out, cheia ? '1' : '0']); }
  return 'file://' + out;
};
const varFoto = ({ f, pos, fundo = C.vi3, claro = false, alt = 1000, top = 520, modo = 'pilulas', centro = false, cheia = false }) => {
  const esc = !claro, tx = esc ? '#fff' : C.vi, dest = esc ? C.ou : C.ou2;
  return `<div class="pg" style="background:${fundo};color:${esc ? C.cr : C.tx}">
  <img src="${fundoJpg(f, pos, cheia ? H : alt + 10, fundo, cheia)}" style="position:absolute;left:0;top:0;width:${W}px;height:${cheia ? H : alt + 10}px;display:block">
  <div style="position:absolute;top:${M}px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div class="ab" style="top:${top}px;${centro ? 'text-align:center' : ''}">
    <div style="margin-bottom:26px">${faixa('FESTIVAL', esc ? '#fff' : C.vi, 64, `font-weight:800;letter-spacing:.32em;padding-left:.32em`, dest)}</div>
    ${fit('FATIAS DE', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;letter-spacing:-.01em;color:${tx}`)}
    ${fit('PANETONE', L, `font-family:Fraunces;font-variation-settings:'SOFT' 100;font-weight:900;letter-spacing:-.01em;color:${dest};margin-top:14px`)}
    <div style="margin-top:28px">${recheados(esc ? '#fff' : C.vi, 60, dest)}</div>
    <div style="display:flex;justify-content:${centro ? 'center' : 'space-between'};align-items:center;gap:30px;margin-top:44px">${esc ? quando(1.12) : quando(1.12, C.vi, C.vi, '#9A7F84')}${thiago(1.08)}</div>
    <div style="display:flex;gap:10px;align-items:center;justify-content:${centro ? 'center' : 'flex-start'};font-size:29px;opacity:.9;margin-top:18px">${pin(C.ou2, 32)}${EV.end}</div>
    <div style="margin-top:44px">${rech(modo, esc)}</div></div>
  ${rodape(esc ? 'escuro' : 'claro', true)}</div>`;
};
const p16 = () => varFoto({ f: 'festival/choc-33.jpg', pos: '50% 44%', modo: 'pilulas' });
const p17 = () => varFoto({ f: 'cardapio/recheio-maos.jpg', pos: '50% 48%', fundo: C.vi, modo: 'lista', top: 470 });
const p18 = () => varFoto({ f: 'festival/pist-30.jpg', pos: '50% 55%', fundo: '#FBF4EC', claro: true, modo: 'grade', centro: true, alt: 600, top: 530 });
const p19 = () => varFoto({ f: 'cardapio/recheio-largo.jpg', pos: '45% 45%', modo: 'linha', centro: true });
const p20 = () => varFoto({ f: 'cardapio/chocotone.jpg', pos: '50% 30%', cheia: true, top: 560, modo: 'grade' });

let P = [['01-cartaz', p01], ['02-data-17', p02], ['03-grade-de-fotos', p03], ['04-ingresso', p04], ['05-encontro-das-marcas', p05],
  ['06-sabores', p06], ['07-proxima-quinta', p07], ['08-cardapio', p08], ['09-branco-economico', p09], ['10-quantos-sabores', p10],
  ['11-nome-em-pilha', p11], ['12-nome-sobre-a-foto', p12], ['13-nome-com-foto-no-meio', p13], ['14-nome-branco-economico', p14], ['15-nome-no-selo', p15],
  ['16-foto-recheios-pilulas', p16], ['17-foto-recheios-lista', p17], ['18-foto-recheios-claro', p18], ['19-foto-recheios-linha', p19], ['20-foto-inteira-recheios', p20]];

if (FEED) P = P.slice(10, 15);
if (process.env.SO) P = P.filter(([n]) => n.startsWith(process.env.SO) || process.env.SO.split(',').some(x => n.startsWith(x)));
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await (await browser.newContext({ deviceScaleFactor: FEED ? 1080 / W : 1 })).newPage();
const arq = path.join(root, 'build', 'panfletos-festival.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
const Z = (154 * 96 / 25.4) / W; // escala da arte para 154 mm
let erro = 0;
const FIT = {};
const ajusta = () => page.evaluate(() => [...document.querySelectorAll('.fit')].map(d => { const sp = d.firstElementChild; d.style.fontSize = '100px'; const px = Math.floor(100 * +d.dataset.w / sp.getBoundingClientRect().width * 10) / 10; d.style.fontSize = px + 'px'; return px; }));
const aplica = tam => page.evaluate(t => [...document.querySelectorAll('.fit')].forEach((d, i) => { d.style.fontSize = t[i] + 'px'; }), tam);
const abrir = async html => { fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${html}</body></html>`); await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); };
await page.setViewportSize({ width: W, height: H });
for (const [nome, fn] of P) {
  await abrir(fn());
  FIT[nome] = await ajusta();
  // Texto fora da área segura (sangria + 6 mm) ou um bloco de texto em cima de outro.
  const prob = await page.evaluate(([W, H, m]) => {
    const els = [...document.querySelectorAll('.pg *')].filter(e => e.children.length === 0 && e.textContent.trim());
    const out = [];
    for (const e of els) { const r = e.getBoundingClientRect(); if (r.left < m || r.right > W - m || r.top < m || r.bottom > H - m) out.push('borda: ' + e.textContent.trim().slice(0, 28)); }
    const rs = els.map(e => [e, e.getBoundingClientRect()]);
    for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) {
      const [a, A] = rs[i], [b, B] = rs[j]; if (a.contains(b) || b.contains(a)) continue;
      if (Math.min(A.right, B.right) - Math.max(A.left, B.left) > 4 && Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top) > 4) out.push('sobrepõe: ' + a.textContent.trim().slice(0, 20) + ' × ' + b.textContent.trim().slice(0, 20));
    }
    return out;
  }, [W, H, FEED ? 60 : 31 + 62]);
  if (prob.length) { erro++; console.log('⚠', nome, prob.slice(0, 6)); }
  await page.screenshot({ path: path.join(OUT, 'png', nome + '.png') });
  if (FEED) { console.log('✓', nome); continue; }
  await abrir(`<div style="zoom:${Z}">${fn()}</div>`);
  await aplica(FIT[nome]);
  await page.pdf({ path: path.join(OUT, 'pdf', nome + '.pdf'), width: '154mm', height: '216mm', printBackground: true });
  console.log('✓', nome);
}
if (!FEED) {
await abrir(P.map(([, fn]) => `<div style="zoom:${Z};break-after:page">${fn()}</div>`).join(''));
await aplica(P.flatMap(([n]) => FIT[n]));
await page.pdf({ path: path.join(OUT, 'Panfletos-Festival-de-Fatias-A5.pdf'), width: '154mm', height: '216mm', printBackground: true });
console.log('✓ PDF com todos');
const NOVOS = P.filter(([n]) => +n.slice(0, 2) >= 11 && +n.slice(0, 2) <= 15);
await abrir(NOVOS.map(([, fn]) => `<div style="zoom:${Z};break-after:page">${fn()}</div>`).join(''));
await aplica(NOVOS.flatMap(([n]) => FIT[n]));
await page.pdf({ path: path.join(OUT, 'Panfletos-Festival-de-Fatias-A5-nome-em-destaque.pdf'), width: '154mm', height: '216mm', printBackground: true });
console.log('✓ PDF dos 5 com o nome em destaque');
const VAR = P.filter(([n]) => +n.slice(0, 2) >= 16);
if (VAR.length) { await abrir(VAR.map(([, fn]) => `<div style="zoom:${Z};break-after:page">${fn()}</div>`).join('')); await aplica(VAR.flatMap(([n]) => FIT[n]));
await page.pdf({ path: path.join(OUT, 'Panfletos-Festival-de-Fatias-A5-foto-e-recheios.pdf'), width: '154mm', height: '216mm', printBackground: true }); console.log('✓ PDF das 5 variações com os recheios'); }
}
// A4 com 4 panfletos (2 × 2, sem sangria, com marcas de corte), só do 16.
const A4 = P.find(([n]) => n.startsWith('16'));
if (!FEED && A4) {
  const SG = 31, TW = W - 2 * SG, TH = H - 2 * SG; // área final sem sangria
  const PX = 96 / 25.4, cw = 105 * PX, ch = 148.5 * PX, zc = Math.min(cw / TW, ch / TH);
  const ox = (cw - TW * zc) / 2, oy = (ch - TH * zc) / 2;
  const cel = (x, y) => `<div style="position:absolute;left:${x * cw + ox}px;top:${y * ch + oy}px;width:${TW * zc}px;height:${TH * zc}px;overflow:hidden"><div style="zoom:${zc};margin:-${SG}px 0 0 -${SG}px">${A4[1]()}</div></div>`;
  const corte = `<div style="position:absolute;left:${cw}px;top:0;bottom:0;border-left:.5px dashed #999"></div><div style="position:absolute;top:${ch}px;left:0;right:0;border-top:.5px dashed #999"></div>`;
  await abrir(`<style>@page{size:210mm 297mm;margin:0}</style><div style="position:relative;width:${210 * PX}px;height:${297 * PX}px;overflow:hidden;background:#fff">${cel(0, 0)}${cel(1, 0)}${cel(0, 1)}${cel(1, 1)}${corte}</div>`);
  await aplica([...FIT[A4[0]], ...FIT[A4[0]], ...FIT[A4[0]], ...FIT[A4[0]]]);
  await page.pdf({ path: path.join(OUT, 'Panfleto-Festival-16-4-por-folha-A4.pdf'), width: '210mm', height: '297mm', printBackground: true, pageRanges: '1' });
  console.log('✓ A4 com 4');
}
await browser.close();
if (erro) process.exitCode = 1;
