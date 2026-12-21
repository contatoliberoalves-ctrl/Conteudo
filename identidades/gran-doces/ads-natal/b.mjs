// Criativos de tráfego de Natal da Gran Dooces, grupo B: estilos novos, fora do vinho/dourado da marca.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node b.mjs [id]
import { C, P, FOTO, U, WHATS, bg, marca, zap, rs, render } from './base.mjs';

const pg = (w, h, css, inner) => `<div class="pg" style="width:${w}px;height:${h}px;${css}">${inner}</div>`;
const abs = (css, inner = '') => `<div style="position:absolute;${css}">${inner}</div>`;

// 1. Macro do recheio, tela cheia, Anton
const macro = (w, h, st) => pg(w, h, `background:#000;font-family:'DM Sans'`,
  abs(`top:${st ? 310 : 40}px;left:0;right:0;height:${st ? 720 : 680}px;${bg('ensaio/112.jpg', '50% 50%')};filter:brightness(1.12) contrast(1.06) saturate(1.08)`) +
  abs(`top:${st ? 310 : 40}px;left:0;right:0;height:${st ? 720 : 680}px;background:linear-gradient(180deg,#000 0%,rgba(0,0,0,0) 14%,rgba(0,0,0,0) 78%,#000 100%)`) +
  abs('inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,0) 100%)') +
  abs(`top:${st ? 245 : 46}px;left:0;right:0;display:flex;justify-content:center`, marca('#fff', st ? 44 : 40)) +
  abs(`left:64px;right:64px;bottom:${st ? 500 : 214}px;color:#fff`,
    `<div style="display:inline-block;background:#FFD400;color:#111;font-weight:800;font-size:${st ? 30 : 26}px;text-transform:uppercase;letter-spacing:.1em;padding:9px 18px">${P.choco.nome} · ${P.choco.peso}</div>
     <div style="font-family:Anton;font-size:${st ? 160 : 140}px;line-height:1.14;text-transform:uppercase;margin-top:14px;letter-spacing:.005em">Recheio<br>até a <span style="color:#FFD400">borda</span></div>
     <div style="font-size:${st ? 34 : 30}px;margin-top:20px;font-weight:500;line-height:1.35">Chocolate Nobre, Ninho, Kinder ou Ninho c/ Nutella<br><span style="white-space:nowrap">a partir de <b>R$ ${P.choco.preco}</b></span></div>`) +
  abs(`left:0;right:0;bottom:${st ? 330 : 0}px;height:${st ? 160 : 170}px;background:#FFD400;color:#111;display:flex;align-items:center;justify-content:center;gap:26px`,
    `${zap('#111', 64)}<div style="line-height:1"><div style="font-family:Anton;font-size:40px;text-transform:uppercase;letter-spacing:.02em">Encomende pelo WhatsApp</div><div style="font-family:Anton;font-size:56px;margin-top:4px">${WHATS}</div></div>`));

// 2. Etiqueta de varejo em fundo liso claro, Archivo Black
const etiqueta = (w, h, st) => {
  const AB = `font-family:'Archivo Black'`, fW = st ? 700 : 620, fH = st ? 770 : 800, fT = st ? 625 : 320;
  const tag = `<div style="width:${st ? 470 : 440}px;background:#FFE14D;border-radius:18px;box-shadow:0 18px 40px rgba(0,0,0,.22);transform:rotate(-6deg);overflow:hidden;color:#141414;position:relative">
    <div style="position:absolute;top:22px;left:50%;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:#F2EFE8;box-shadow:inset 0 2px 4px rgba(0,0,0,.25)"></div>
    <div style="background:#E3121B;color:#fff;${AB};font-size:38px;text-transform:uppercase;line-height:1.02;padding:66px 30px 20px">Panetone<br>Dubai</div>
    <div style="padding:20px 30px 26px">
      <div style="${AB};font-size:30px">${P.dubai.peso}</div>
      <div style="font-size:23px;font-weight:700;line-height:1.25;margin-top:6px">chocolate, grãos e<br>recheio de pistache</div>
      <div style="${AB};color:#E3121B;line-height:.9;margin-top:16px;display:flex;align-items:flex-start"><span style="font-size:40px;margin-top:12px;margin-right:6px">R$</span><span style="font-size:130px;letter-spacing:-.03em">129</span><span style="font-size:56px;margin-top:8px">,99</span></div>
    </div></div>`;
  return pg(w, h, `background:radial-gradient(ellipse 70% 40% at 50% ${st ? 74 : 76}%,#E2DDD2 0%,rgba(226,221,210,0) 70%),#F2EFE8;font-family:'DM Sans';color:#141414`,
    abs(`top:${st ? 245 : 44}px;left:0;right:0;display:flex;justify-content:center`, marca('#141414', 38)) +
    abs(`top:${st ? 360 : 150}px;left:60px;right:60px;text-align:center;${AB};font-size:${st ? 68 : 56}px;line-height:1.05;text-transform:uppercase`, 'Você já encomendou seu <span style="color:#E3121B">panetone</span> pro Natal?') +
    abs(`left:${st ? 56 : 66}px;top:${fT}px;width:${fW}px;height:${fH}px;background:#fff;padding:16px;border-radius:30px;box-shadow:0 24px 50px rgba(0,0,0,.22);transform:rotate(-2deg)`, `<div style="width:100%;height:100%;border-radius:18px;${bg(FOTO.dubai2, 'center 55%')}"></div>`) +
    abs(`right:${st ? 44 : 56}px;top:${st ? 950 : 640}px`, tag) +
    abs(`left:0;right:0;bottom:${st ? 330 : 0}px;height:${st ? 150 : 160}px;background:#E3121B;color:#fff;display:flex;align-items:center;justify-content:center;gap:24px`,
      `${zap('#fff', 58)}<div style="line-height:1.05"><div style="${AB};font-size:30px;text-transform:uppercase">Encomende pelo WhatsApp</div><div style="${AB};font-size:52px">${WHATS}</div></div>`));
};

// 3. Capa de revista, Instrument Serif
const revista = (w, h, st) => {
  if (st) return revistaSt(w, h);
  const IS = `font-family:'Instrument Serif',serif`;
  const barras = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1].map((b, i) => `<i style="display:inline-block;width:${b * 2}px;height:60px;background:#111;margin-right:${i % 3 ? 2 : 3}px"></i>`).join('');
  return pg(w, h, `${st ? `background:url(${U(FOTO.caixaPist)}) center 40px/auto 2050px no-repeat,linear-gradient(180deg,#3E0C0C,#4F1310 300px)` : bg(FOTO.caixaPist, 'center 18%')};color:#fff;font-family:'DM Sans'`,
    (st ? abs('top:20px;left:0;right:0;height:140px;background:linear-gradient(180deg,#4F1310,rgba(79,19,16,0))') : '') +
    abs(`inset:0;background:linear-gradient(180deg,rgba(40,0,6,.55) 0%,rgba(40,0,6,0) ${st ? 24 : 30}%,rgba(0,0,0,0) ${st ? 58 : 52}%,rgba(15,0,3,.72) ${st ? 70 : 68}%,rgba(15,0,3,.86) ${st ? 84 : 86}%,rgba(15,0,3,.95) 100%)`) +
    abs(`top:${st ? 240 : 40}px;left:56px;right:56px;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid rgba(255,255,255,.7);padding-bottom:16px`,
      `${marca('#fff', 30)}<div style="font-size:21px;letter-spacing:.24em;text-transform:uppercase;font-weight:700;text-align:right;line-height:1.5">Dezembro 2026<br>Petrolina · Juazeiro</div>`) +
    abs(`top:${st ? 335 : 136}px;left:0;right:0;text-align:center;${IS};font-style:italic;font-size:${st ? 176 : 176}px;line-height:.9;letter-spacing:-.02em;text-shadow:0 4px 30px rgba(0,0,0,.35)`, 'Edição<br>de Natal') +
    abs(`left:56px;right:56px;bottom:${st ? 330 : 50}px;display:flex;justify-content:space-between;align-items:flex-end;gap:30px`,
      `<div style="max-width:640px">
                <div style="${IS};font-size:${st ? 76 : 86}px;line-height:.95;margin-top:10px">O verdadeiro ${st ? '' : '<br>'}<i style="color:#D8E6B0">pistache</i></div>
        <div style="font-size:26px;line-height:1.35;margin-top:14px">${P.pist.nome} · ${P.pist.peso}<br>${P.pist.txt} · <b>R$ ${P.pist.preco}</b></div>
        ${st ? '' : '<div style="font-size:20px;line-height:1.4;margin-top:16px;opacity:.85;border-top:1px solid rgba(255,255,255,.45);padding-top:12px">Também nesta edição: Chocotone Recheado · Panetone Dubai · Mini Panetone · Torta Marlene</div>'}
      </div>
      <div style="background:#fff;color:#111;padding:14px 16px 10px;text-align:center;flex:none">
        <div style="white-space:nowrap;line-height:0">${barras}</div>
        <div style="font-size:15px;font-weight:800;letter-spacing:.06em;margin-top:8px;text-transform:uppercase">Encomende no WhatsApp</div>
        <div style="font-size:26px;font-weight:800">${WHATS}</div>
      </div>`));
};

// Stories da revista: foto vertical do pistache aberto, texto sobre o vestido preto, produto livre embaixo.
const revistaSt = (w, h) => {
  const IS = `font-family:'Instrument Serif',serif`;
  const barras = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 2, 1].map((b, i) => `<i style="display:inline-block;width:${b * 2}px;height:52px;background:#111;margin-right:${i % 3 ? 2 : 3}px"></i>`).join('');
  return pg(w, h, `${bg(FOTO.pistAberto1, 'center center')};color:#fff;font-family:'DM Sans'`,
    abs('inset:0;background:linear-gradient(180deg,rgba(10,0,2,.75) 0%,rgba(10,0,2,.55) 30%,rgba(10,0,2,0) 42%,rgba(0,0,0,0) 76%,rgba(10,0,2,.6) 90%,rgba(10,0,2,.8) 100%)') +
    abs(`top:240px;left:56px;right:56px;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid rgba(255,255,255,.7);padding-bottom:16px`,
      `${marca('#fff', 30)}<div style="font-size:21px;letter-spacing:.24em;text-transform:uppercase;font-weight:700;text-align:right;line-height:1.5">Dezembro 2026<br>Petrolina · Juazeiro</div>`) +
    abs(`top:350px;left:40px;right:40px;text-align:center;${IS};font-style:italic;font-size:150px;line-height:.9;letter-spacing:-.02em;text-shadow:0 4px 30px rgba(0,0,0,.35)`, 'Edição de Natal') +
    abs(`top:540px;left:56px;right:56px;text-align:center`,
      `       <div style="${IS};font-size:88px;line-height:.95;margin-top:8px">O verdadeiro <i style="color:#D8E6B0">pistache</i></div>
       <div style="font-size:27px;line-height:1.35;margin-top:12px">${P.pist.nome} · ${P.pist.peso} · <b>R$ ${P.pist.preco}</b><br>${P.pist.txt}</div>`) +
    abs(`right:56px;bottom:330px;background:#fff;color:#111;padding:14px 16px 10px;text-align:center`,
      `<div style="white-space:nowrap;line-height:0">${barras}</div>
       <div style="font-size:15px;font-weight:800;letter-spacing:.06em;margin-top:8px;text-transform:uppercase">Encomende no WhatsApp</div>
       <div style="font-size:26px;font-weight:800">${WHATS}</div>`));
};

// 4. Conversa do WhatsApp com o modelo de pedido
const whats = (w, h, st) => {
  const top = st ? 230 : 0;
  const doodle = `background-color:#EFE7DE;background-image:radial-gradient(circle at 20px 20px,rgba(160,140,110,.12) 3px,transparent 4px),radial-gradient(circle at 60px 70px,rgba(160,140,110,.1) 6px,transparent 7px);background-size:90px 90px`;
  const check = `<svg viewBox="0 0 18 12" style="width:26px;height:18px;vertical-align:-2px"><path d="M1 6.5l3.2 3.2L11 2.6M7 9.7l1 .9L15.8 2.6" fill="none" stroke="#53BDEB" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const fotoH = 500;
  return pg(w, h, `${doodle};font-family:'DM Sans',sans-serif;color:#111B21`,
    (st ? abs(`top:0;left:0;right:0;height:${top}px;background:#008069`) : '') +
    abs(`top:${top}px;left:0;right:0;height:128px;background:#008069;color:#fff;display:flex;align-items:center;gap:22px;padding:0 40px`,
      `<svg viewBox="0 0 24 24" style="width:40px;height:40px" fill="#fff"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>
       <div style="width:84px;height:84px;border-radius:50%;background:#FBF1F1;display:flex;align-items:center;justify-content:center;flex:none"><span class="f" style="font-weight:800;font-size:34px;color:${C.vi}">GD</span></div>
       <div style="line-height:1.2"><div style="font-size:36px;font-weight:700">Gran Dooces Confeitaria</div><div style="font-size:26px;opacity:.85">${WHATS}</div></div>`) +
    abs(`top:${top + 150}px;left:50px;right:50px;text-align:center`,
      `<div style="background:#fff;border-radius:22px;padding:22px 30px 24px;box-shadow:0 2px 3px rgba(0,0,0,.12)">
        <div style="font-family:'DM Sans';font-weight:800;font-size:${st ? 58 : 48}px;line-height:1.08;letter-spacing:-.01em">Você já encomendou seu panetone pro Natal?</div>
        <div style="font-size:${st ? 30 : 26}px;margin-top:10px;color:#54656F">É só mandar essa mensagem pra gente 👇</div></div>`) +
    abs(`top:${top + (st ? 410 : 390)}px;left:40px;right:40px;display:flex;flex-direction:column`,
      `<div style="align-self:flex-start;width:${st ? 760 : 660}px;background:#fff;border-radius:6px 22px 22px 22px;padding:10px;box-shadow:0 2px 3px rgba(0,0,0,.13)">
        <div style="height:${fotoH}px;border-radius:14px;${bg(FOTO.pistache, 'center 62%')}"></div>
        <div style="font-size:${st ? 32 : 28}px;padding:12px 12px 2px;line-height:1.3">${P.pist.nome} · ${P.pist.peso} · R$ ${P.pist.preco}</div>
        <div style="text-align:right;font-size:20px;color:#667781;padding:0 8px 2px">10:23</div></div>
      <div style="align-self:flex-end;width:${st ? 760 : 660}px;background:#D9FDD3;border-radius:22px 6px 22px 22px;padding:16px 22px 10px;margin-top:18px;box-shadow:0 2px 3px rgba(0,0,0,.13)">
        <div style="font-size:${st ? 40 : 34}px;line-height:1.3">Oi! Quero encomendar meu panetone de pistache 🎄</div>
        <div style="text-align:right;font-size:20px;color:#667781">10:24 ${check}</div></div>`) +
    abs(`left:0;right:0;bottom:${st ? 330 : 30}px;display:flex;align-items:center;gap:22px;padding:0 40px`,
      `<div style="flex:1;background:#fff;border-radius:99px;height:104px;display:flex;align-items:center;justify-content:space-between;padding:0 30px;box-shadow:0 2px 3px rgba(0,0,0,.1)">
        <div style="display:flex;align-items:center;gap:18px">${zap('#00A884', 56)}<div style="line-height:1.15"><div style="font-size:20px;font-weight:700;color:#008069;text-transform:uppercase;letter-spacing:.12em">Peça pelo WhatsApp</div><div style="font-size:40px;font-weight:800">${WHATS}</div></div></div>
        <div style="flex:none;padding-left:16px;border-left:2px solid #E9EDEF">${marca('#6D0F1E', 28)}</div></div>`));
};

// 5. Torta Marlene, tipográfico com selo SEM TRIGO, Bebas Neue
const torta = (w, h, st) => {
  const BB = `font-family:'Bebas Neue'`;
  const pingo = (w, y) => `<svg viewBox="0 0 1080 200" preserveAspectRatio="none" style="position:absolute;left:0;top:${y}px;width:${w}px;height:200px"><path d="M0 0H1080V70c-30 0-38 30-46 70-6 28-36 28-40 0-6-40-14-64-50-64-40 0-30 100-62 100s-22-90-64-90c-34 0-28 46-56 46s-24-60-70-60c-40 0-36 120-70 120s-26-110-74-110c-36 0-34 44-62 44s-26-40-60-40c-38 0-34 76-66 76s-30-70-70-70c-34 0-32 30-58 30s-30-36-66-36c-40 0-40 108-72 108s-26-96-70-96c-30 0-34 40-60 40s-28-46-74-46c-14 0-22 4-30 8Z" fill="#2B140C"/></svg>`;
  const selo = (s) => `<div style="width:${s}px;height:${s}px;position:relative;transform:rotate(-12deg)">
    <svg viewBox="0 0 200 200" style="position:absolute;inset:0;width:100%;height:100%"><defs><path id="cir" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>
      <circle cx="100" cy="100" r="98" fill="#F6C3CF"/><circle cx="100" cy="100" r="88" fill="none" stroke="#2B140C" stroke-width="2" stroke-dasharray="4 5"/>
      <text style="font-family:'Bebas Neue';font-size:22px;letter-spacing:5px" fill="#2B140C"><textPath href="#cir" textLength="462" lengthAdjust="spacing">TORTA MARLENE · GELADA · 2 KG · SEM TRIGO ·</textPath></text></svg>
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;${BB};color:#2B140C;line-height:.86;text-align:center"><span style="font-size:${s * .23}px">SEM</span><span style="font-size:${s * .3}px">TRIGO</span></div></div>`;
  const ganache = `background:radial-gradient(ellipse 60% 30% at 20% 70%,rgba(120,62,34,.45),transparent 70%),radial-gradient(ellipse 50% 25% at 85% 40%,rgba(110,55,30,.4),transparent 70%),repeating-linear-gradient(172deg,rgba(255,255,255,0) 0 46px,rgba(255,220,190,.045) 46px 50px,rgba(0,0,0,0) 50px 96px),linear-gradient(180deg,#3A1B10 0%,#2B140C 60%,#1C0C06 100%)`;
  const ph = st ? { t: 705, h: 670 } : { t: 440, h: 620 };
  return pg(w, h, `${ganache};color:#FBE9DC;font-family:'DM Sans'`,
    abs(`top:${st ? 245 : 36}px;left:0;right:0;display:flex;justify-content:center`, marca('#F6C3CF', st ? 42 : 36)) +
    abs(`top:${st ? 350 : 120}px;left:50px;width:${st ? 660 : 690}px`,
      `<div style="${BB};font-size:${st ? 40 : 34}px;letter-spacing:.14em;color:#F6C3CF">Torta Marlene · ${P.torta.peso} · gelada</div>
       <div style="${BB};font-size:${st ? 100 : 88}px;line-height:.92;margin-top:6px;color:#FFF4EA">Você já provou a torta de <span style="color:#F6C3CF">chocolate</span> que não leva trigo?</div>`) +
    abs(`right:46px;top:${st ? 400 : 130}px`, selo(st ? 290 : 270)) +
    abs(`left:40px;right:40px;top:${ph.t}px;height:${ph.h}px;border-radius:30px;border:6px solid #F6C3CF;box-shadow:0 24px 50px rgba(0,0,0,.45);${bg(FOTO.tortaHD, 'center 60%')}`) +
    abs(`left:50px;right:50px;top:${ph.t + ph.h + (st ? 18 : 14)}px;display:flex;align-items:center;justify-content:space-between;gap:24px`,
      `<div style="font-size:${st ? 30 : 27}px;line-height:1.3">Peça sua torta gelada de chocolate.<br>${P.torta.peso} pra dividir em família.</div>
       <div style="${BB};font-size:${st ? 104 : 96}px;line-height:1;color:#FFF4EA;flex:none">${rs(P.torta.preco, .8)}</div>`) +
    abs(`left:50px;right:50px;bottom:${st ? 330 : 30}px;height:${st ? 100 : 92}px;border-radius:99px;background:#F6C3CF;color:#2B140C;display:flex;align-items:center;justify-content:center;gap:22px`,
      `${zap('#2B140C', 46)}<div style="${BB};font-size:${st ? 48 : 46}px;letter-spacing:.04em;line-height:1">Encomende pelo WhatsApp · ${WHATS}</div>`));
};

// 6/7. Mapa do Vale com o alfinete na cidade, Playfair Display + Caveat
const mapa = cidade => (w, h, st) => {
  const pet = cidade === 'Petrolina';
  const PF = `font-family:'Playfair Display',serif`;
  const ruas = `repeating-linear-gradient(0deg,transparent 0 118px,rgba(255,255,255,.75) 118px 124px),repeating-linear-gradient(90deg,transparent 0 146px,rgba(255,255,255,.75) 146px 152px),repeating-linear-gradient(35deg,transparent 0 380px,rgba(255,255,255,.9) 380px 392px)`;
  const rio = `<svg viewBox="0 0 1080 1920" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="M600 -20C560 220 470 330 520 560S700 820 620 1060 420 1300 500 1520 640 1760 590 1960" fill="none" stroke="#9CCBE8" stroke-width="150" stroke-linecap="round"/><path d="M600 -20C560 220 470 330 520 560S700 820 620 1060 420 1300 500 1520 640 1760 590 1960" fill="none" stroke="#B9DCF1" stroke-width="96"/></svg>`;
  const pin = `<svg viewBox="0 0 60 80" style="width:36px;height:48px;filter:drop-shadow(0 8px 8px rgba(0,0,0,.3))"><path d="M30 2C14 2 2 14 2 30c0 20 28 48 28 48s28-28 28-48C58 14 46 2 30 2Z" fill="#E8261C"/><circle cx="30" cy="29" r="11" fill="#fff"/></svg>`;
  const card = `<div style="background:#fff;border-radius:30px;box-shadow:0 20px 50px rgba(30,40,30,.28);overflow:hidden;color:#1F2A1F">
    <div style="height:${st ? 720 : 600}px;${bg(pet ? FOTO.pistAberto2 : FOTO.pistAberto1, pet ? '50% 45%' : '50% 71%')}"></div>
    <div style="padding:22px 30px 24px">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px">
        <div><div style="font-weight:800;font-size:${st ? 36 : 33}px;line-height:1.15">${P.pist.nome}</div>
        <div style="font-size:${st ? 24 : 22}px;color:#5B6656;margin-top:6px;line-height:1.3">${P.pist.peso} · ${P.pist.txt}</div></div>
        <div style="${PF};font-weight:900;font-size:${st ? 76 : 70}px;color:#4F6B1F;line-height:1;flex:none">${rs(P.pist.preco, 1.2)}</div></div>
      <div style="height:1px;background:#E3E6DE;margin:18px 0"></div>
      <div style="display:flex;justify-content:space-between;align-items:center">${marca(C.vi, 30)}
        <div style="display:flex;align-items:center;gap:12px;background:#25D366;color:#fff;border-radius:99px;padding:12px 24px;font-weight:800;font-size:${st ? 32 : 29}px;white-space:nowrap">${zap('#fff', 38)}${WHATS}</div></div>
    </div></div>`;
  return pg(w, h, `background:#E8EDDF;font-family:'DM Sans';color:#1F2A1F`,
    abs(`inset:0;opacity:.55;background:${ruas}`, rio) +
    abs(`left:36px;right:36px;top:${st ? 236 : 34}px;background:rgba(240,243,234,.94);border-radius:28px;padding:22px 28px 26px;text-align:${pet ? 'left' : 'right'}`,
      `<div style="display:flex;align-items:center;gap:14px;justify-content:${pet ? 'flex-start' : 'flex-end'};font-size:22px;font-weight:800;letter-spacing:.22em;color:#6E7A66">${pin}${pet ? 'PETROLINA · PE' : 'JUAZEIRO · BA'}</div>
       <div style="${PF};font-weight:900;font-size:${st ? 150 : 140}px;line-height:.95;letter-spacing:-.03em;color:#1F2A1F;margin-top:4px">${cidade},</div>
       <div style="font-family:Caveat;font-weight:700;font-size:${st ? 74 : 66}px;line-height:.95;color:#4F6B1F;margin-top:8px">prove o verdadeiro pistache<br>nesse Natal</div>`) +
    abs(`left:36px;right:36px;bottom:${st ? 330 : 36}px`, card));
};

// 8. Grade 2×2 de sabores, estilo menu moderno, Space Grotesk
const grade = (w, h, st) => {
  const SG = `font-family:'Space Grotesk',sans-serif`;
  const fotoH = st ? 270 : 250;
  const cel = (n, foto, nome, peso, preco, pos) => `<div style="background:#fff;border:3px solid #111;border-radius:22px;overflow:hidden;display:flex;flex-direction:column">
    ${foto ? `<div style="height:${fotoH}px;${bg(foto, pos)}"></div>` : `<div style="height:${fotoH}px;background:#C7D99A;display:flex;flex-direction:column;align-items:center;justify-content:center;${SG};color:#111"><div style="font-size:${st ? 150 : 120}px;font-weight:700;line-height:.85;letter-spacing:-.04em">MINI</div><div style="font-size:28px;font-weight:700;margin-top:10px">150 g · ideal pra presentear</div></div>`}
    <div style="padding:16px 20px 18px;border-top:3px solid #111;${SG}">
      <div style="display:flex;justify-content:space-between;font-size:20px;font-weight:700;letter-spacing:.08em"><span>${n}</span><span>${peso}</span></div>
      <div style="font-size:${st ? 36 : 33}px;font-weight:700;line-height:1.05;margin-top:6px;letter-spacing:-.01em">${nome}</div>
      <div style="font-size:${st ? 40 : 36}px;font-weight:700;margin-top:6px;color:#D7261E;white-space:nowrap">${preco.includes('R$') ? preco : 'R$ ' + preco}</div></div></div>`;
  return pg(w, h, `background:#F3F0EA;color:#111;${SG}`,
    abs(`top:${st ? 240 : 40}px;left:50px;right:50px;display:flex;justify-content:space-between;align-items:center`,
      `${marca('#111', 32)}<div style="font-size:22px;font-weight:700;letter-spacing:.14em;border:2.5px solid #111;border-radius:99px;padding:8px 18px">MENU DE NATAL</div>`) +
    abs(`top:${st ? 350 : 136}px;left:50px;right:50px;font-size:${st ? 80 : 66}px;font-weight:700;line-height:.98;letter-spacing:-.035em`, 'Você já encomendou seu panetone pro Natal?') +
    abs(`top:${st ? 545 : 296}px;left:50px;right:50px;display:grid;grid-template-columns:1fr 1fr;gap:20px`,
      cel('01', FOTO.chocotone2, 'Chocotone Recheado', P.choco.peso, `<span style="font-size:.62em;color:#111">a partir de</span> R$ ${P.choco.preco}`, 'center 45%') +
      cel('02', FOTO.dubai2, 'Panetone Dubai', P.dubai.peso, P.dubai.preco, 'center 40%') +
      cel('03', FOTO.pistacheClose, 'Panetone de Pistache', P.pist.peso, P.pist.preco, 'center 40%') +
      cel('04', FOTO.miniChoc, 'Mini Panetone', P.mini.peso, P.mini.preco, '50% 45%')) +
    abs(`left:50px;right:50px;bottom:${st ? 330 : 40}px;height:96px;background:#111;color:#F3F0EA;border-radius:99px;display:flex;align-items:center;justify-content:space-between;padding:0 18px 0 36px`,
      `<div style="font-size:26px;font-weight:700;letter-spacing:.06em">ENCOMENDE PELO WHATSAPP</div>
       <div style="display:flex;align-items:center;gap:12px;background:#25D366;color:#111;border-radius:99px;padding:12px 24px 12px 18px;font-size:34px;font-weight:700">${zap('#111', 40)}${WHATS}</div>`));
};

// 9/10. Mais conversas de WhatsApp (zap-2 escuro, zap-3 claro): pergunta do cliente, resposta da loja com foto.
const chat = (cfg) => (w, h, st) => {
  const dk = cfg.tema === 'escuro', top = st ? 230 : 0;
  const T = dk ? { bg: '#0B141A', dot: 'rgba(255,255,255,.035)', head: '#1F2C34', tin: '#202C33', tout: '#005C4B', tx: '#E9EDEF', meta: '#8696A0', card: '#1F2C34', sub: '#8696A0', bar: '#1F2C34' }
    : { bg: '#EFE7DE', dot: 'rgba(160,140,110,.12)', head: '#008069', tin: '#FFFFFF', tout: '#D9FDD3', tx: '#111B21', meta: '#667781', card: '#FFFFFF', sub: '#54656F', bar: '#FFFFFF' };
  const check = `<svg viewBox="0 0 18 12" style="width:26px;height:18px;vertical-align:-2px"><path d="M1 6.5l3.2 3.2L11 2.6M7 9.7l1 .9L15.8 2.6" fill="none" stroke="#53BDEB" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const fs = st ? 38 : 33;
  const msg = m => {
    const cli = m.de === 'cli';
    return `<div style="align-self:${cli ? 'flex-end' : 'flex-start'};max-width:${st ? 800 : 720}px;${m.foto ? `width:${st ? 800 : 720}px;` : ''}background:${cli ? T.tout : T.tin};color:${T.tx};border-radius:${cli ? '22px 6px 22px 22px' : '6px 22px 22px 22px'};padding:${m.foto ? '10px' : '14px 22px 8px'};margin-top:18px;box-shadow:0 2px 3px rgba(0,0,0,.13)">
      ${m.foto ? `<div style="height:${st ? m.fotoH[1] : m.fotoH[0]}px;border-radius:14px;${bg(m.foto, m.pos || 'center')}"></div>` : ''}
      <div style="font-size:${fs}px;line-height:1.3;${m.foto ? 'padding:12px 12px 0' : ''}">${m.texto}</div>
      <div style="text-align:right;font-size:20px;color:${T.meta};padding:${m.foto ? '0 10px 4px' : '0'}">${m.hora}${cli ? ' ' + check : ''}</div></div>`;
  };
  return pg(w, h, `background-color:${T.bg};background-image:radial-gradient(circle at 20px 20px,${T.dot} 3px,transparent 4px),radial-gradient(circle at 60px 70px,${T.dot} 6px,transparent 7px);background-size:90px 90px;font-family:'DM Sans',sans-serif;color:${T.tx}`,
    (st ? abs(`top:0;left:0;right:0;height:${top}px;background:${T.head}`) : '') +
    abs(`top:${top}px;left:0;right:0;height:120px;background:${T.head};color:#fff;display:flex;align-items:center;gap:22px;padding:0 40px`,
      `<svg viewBox="0 0 24 24" style="width:40px;height:40px" fill="#fff"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>
       <div style="width:80px;height:80px;border-radius:50%;background:#FBF1F1;display:flex;align-items:center;justify-content:center;flex:none"><span class="f" style="font-weight:800;font-size:32px;color:${C.vi}">GD</span></div>
       <div style="line-height:1.2"><div style="font-size:34px;font-weight:700">Gran Dooces Confeitaria</div><div style="font-size:24px;opacity:.8">online</div></div>`) +
    abs(`top:${top + 140}px;left:40px;right:40px;display:flex;flex-direction:column`,
      `<div style="align-self:center;background:${T.card};border-radius:20px;padding:18px 30px 20px;text-align:center;box-shadow:0 2px 3px rgba(0,0,0,.12)">
        <div style="font-weight:800;font-size:${st ? 54 : 44}px;line-height:1.08;letter-spacing:-.01em">${cfg.titulo}</div>
        ${cfg.sub ? `<div style="font-size:${st ? 28 : 24}px;margin-top:8px;color:${T.sub}">${cfg.sub}</div>` : ''}</div>` + cfg.msgs.map(msg).join('')) +
    abs(`left:40px;right:40px;bottom:${st ? 330 : 28}px;background:${T.bar};border-radius:99px;height:100px;display:flex;align-items:center;justify-content:space-between;padding:0 30px;box-shadow:0 2px 3px rgba(0,0,0,.1)`,
      `<div style="display:flex;align-items:center;gap:18px">${zap('#00A884', 54)}<div style="line-height:1.15"><div style="font-size:19px;font-weight:700;color:#00A884;text-transform:uppercase;letter-spacing:.12em">${cfg.cta}</div><div style="font-size:38px;font-weight:800;color:${T.tx}">${WHATS}</div></div></div>
       <div style="flex:none;padding-left:16px;border-left:2px solid ${dk ? '#2A3942' : '#E9EDEF'}">${marca(dk ? '#F6C3CF' : '#6D0F1E', 27)}</div>`));
};
const lista = `<div style="font-size:.82em;line-height:1.45;margin-top:8px">🍫 Chocotone: a partir de R$ ${P.choco.preco}<br>🟤 Dubai: R$ ${P.dubai.preco}<br>💚 Pistache: R$ ${P.pist.preco}<br>🎁 Mini (150 g): R$ ${P.mini.preco}</div>`;
const zap2 = chat({ tema: 'escuro', titulo: 'Encomendas de Natal abertas 🎄', sub: '', cta: 'Encomende pelo WhatsApp', msgs: [
  { de: 'cli', texto: 'Oi! Ainda dá tempo de encomendar pro Natal?', hora: '10:02' },
  { de: 'loja', foto: FOTO.caixaVermelha, fotoH: [420, 440], pos: 'center 62%', texto: `Dá sim! 😊 Chocotone, Dubai, Pistache e Mini:${lista}`, hora: '10:03' },
  { de: 'cli', texto: 'Quero um Dubai! 😍', hora: '10:04' },
] });
const zap3 = chat({ tema: 'claro', titulo: 'Peça sua torta gelada de chocolate', sub: 'Torta Marlene · ' + P.torta.peso + ' · não leva trigo', cta: 'Peça pelo WhatsApp', msgs: [
  { de: 'cli', texto: 'Oi! Vocês têm a Torta Marlene? 🍫', hora: '15:10' },
  { de: 'loja', foto: FOTO.tortaHD, fotoH: [480, 470], pos: 'center 60%', texto: `Temos! Torta gelada de chocolate, ${P.torta.peso}, não leva trigo.<br><b>R$ ${P.torta.preco}</b>`, hora: '15:11' },
  { de: 'cli', texto: 'Quero uma pra ceia! 😋', hora: '15:12' },
] });

// 11. Faça seu pedido em 3 passos: verde de Natal, Fraunces
const pedido1 = (w, h, st) => {
  const thumb = (f, pos) => `<div style="width:${st ? 140 : 100}px;height:${st ? 140 : 100}px;border-radius:50%;border:4px solid #FAF3EA;${bg(f, pos)}"></div>`;
  const passo = (n, tit, sub, extra = '') => `<div style="display:flex;gap:30px;align-items:flex-start;position:relative">
    <div style="width:${st ? 124 : 110}px;height:${st ? 124 : 110}px;flex:none;border-radius:50%;background:#E8261C;color:#fff;display:flex;align-items:center;justify-content:center" class="f"><span style="font-weight:900;font-size:${st ? 72 : 64}px">${n}</span></div>
    <div style="padding-top:6px"><div class="f" style="font-weight:800;font-size:${st ? 54 : 48}px;line-height:1.05">${tit}</div>
      <div style="font-size:${st ? 32 : 28}px;margin-top:8px;opacity:.88;line-height:1.3">${sub}</div>${extra}</div></div>`;
  return pg(w, h, `background:radial-gradient(circle at 15% 10%,rgba(255,255,255,.07) 0 3px,transparent 4px) 0 0/70px 70px,radial-gradient(circle at 60% 50%,rgba(255,255,255,.05) 0 2px,transparent 3px) 0 0/50px 50px,linear-gradient(180deg,#0E4A2F,#08331F);color:#FAF3EA;font-family:'DM Sans'`,
    abs(`top:${st ? 245 : 40}px;left:0;right:0;display:flex;justify-content:center`, marca('#FAF3EA', 36)) +
    abs(`top:${st ? 350 : 130}px;left:60px;right:60px`, `<div class="f" style="font-weight:900;font-size:${st ? 112 : 96}px;line-height:.98;letter-spacing:-.02em">Faça seu pedido<br><i style="font-weight:600;color:#F6C3CF">em 3 passos</i></div>`) +
    abs(`top:${st ? 640 : 380}px;left:60px;right:60px;display:flex;flex-direction:column;gap:${st ? 96 : 44}px`,
      `<div style="position:absolute;left:${st ? 60 : 53}px;top:40px;bottom:40px;border-left:4px dashed rgba(250,243,234,.35)"></div>` +
      passo(1, 'Escolha o sabor', 'Chocotone, Dubai, Pistache ou Mini', `<div style="display:flex;gap:14px;margin-top:16px">${thumb(FOTO.chocotone2, 'center 45%')}${thumb(FOTO.dubai2, 'center 50%')}${thumb(FOTO.pistacheClose, 'center 40%')}${thumb(FOTO.miniChoc, '50% 45%')}</div>`) +
      passo(2, 'Chame no WhatsApp', `${WHATS}`) +
      passo(3, 'Combine retirada ou entrega', 'É só acertar os detalhes com a gente pelo WhatsApp.')) +
    (st ? '' : abs(`left:60px;right:60px;top:925px;height:250px;border-radius:26px;border:4px solid #FAF3EA;${bg(FOTO.caixaLarga2, 'center 60%')}`)) +
    abs(`left:60px;right:60px;bottom:${st ? 330 : 40}px;height:${st ? 112 : 104}px;border-radius:99px;background:#FAF3EA;color:#0E4A2F;display:flex;align-items:center;justify-content:center;gap:20px`,
      `${zap('#0E4A2F', 52)}<div style="font-weight:800;font-size:${st ? 42 : 40}px">Peça já: ${WHATS}</div>`));
};

// 12. Cupom de pedido com os preços, JetBrains Mono
const pedido2 = (w, h, st) => {
  const M = `font-family:'JetBrains Mono',monospace`;
  const li = (a, b, sub) => `<div style="display:flex;align-items:baseline;gap:10px;${sub ? 'font-size:.86em;color:#555;padding-left:22px' : 'font-weight:700'}"><span style="white-space:nowrap">${a}</span><span style="flex:1;border-bottom:3px dotted #999;transform:translateY(-6px)"></span><span style="white-space:nowrap">${b}</span></div>`;
  const barras = Array.from({ length: 46 }, (_, i) => `<i style="display:inline-block;width:${[2, 4, 2, 6, 2, 3][i % 6]}px;height:64px;background:#111;margin-right:3px"></i>`).join('');
  const zig = `<div style="height:26px;background:linear-gradient(135deg,#FFFDF8 50%,transparent 50%) 0 0/26px 26px,linear-gradient(225deg,#FFFDF8 50%,transparent 50%) 0 0/26px 26px"></div>`;
  return pg(w, h, `background:#1a0d08;font-family:'DM Sans'`,
    abs(`inset:-40px;${bg(FOTO.caixaLarga, 'center')};filter:blur(14px) brightness(.55)`) +
    abs(`top:${st ? 250 : 36}px;left:40px;right:40px;text-align:center;color:#fff;font-weight:800;font-size:${st ? 92 : 74}px;letter-spacing:-.02em;line-height:1`, 'Faça seu pedido 🎄') +
    abs(`top:${st ? 370 : 136}px;left:${st ? 50 : 60}px;right:${st ? 50 : 60}px;transform:rotate(-1.5deg);filter:drop-shadow(0 24px 40px rgba(0,0,0,.5))`,
      `<div style="background:#FFFDF8;color:#1a1a1a;padding:${st ? '40px 46px 30px' : '30px 40px 22px'};${M};font-size:${st ? 46 : 41}px;line-height:1.48">
        <div style="display:flex;justify-content:center">${marca('#1a1a1a', 34)}</div>
        <div style="text-align:center;margin-top:12px;font-weight:700;letter-spacing:.2em">PEDIDO DE NATAL</div>
        <div style="border-top:3px dashed #999;margin:14px 0"></div>
        ${li('CHOCOTONE 650G', P.choco.preco)}${li('NINHO/KINDER/NUTELLA', '129,99', 1)}
        ${li('PANETONE DUBAI 650G', P.dubai.preco)}
        ${li('PISTACHE 650G', P.pist.preco)}
        ${li('MINI PANETONE 150G', P.mini.preco)}${li('MINI DE PISTACHE', '39,99', 1)}
        ${li('TORTA MARLENE 2KG', P.torta.preco)}
        <div style="border-top:3px dashed #999;margin:14px 0"></div>
        <div style="text-align:center;font-weight:800;font-size:1.2em">PEÇA PELO WHATSAPP</div>
        <div style="text-align:center;font-weight:800;font-size:1.7em;line-height:1.2;display:flex;justify-content:center;align-items:center;gap:14px">${zap('#1a1a1a', st ? 52 : 44)}${WHATS}</div>
        <div style="text-align:center;margin-top:14px;line-height:0;white-space:nowrap;overflow:hidden">${barras}</div>
        <div style="text-align:center;font-size:.75em;margin-top:8px;letter-spacing:.2em">OBRIGADO E FELIZ NATAL!</div>
      </div>${zig}`));
};

// 13. Foto grande do panetone diante da árvore, Fraunces itálico
const pedido3 = (w, h, st) => pg(w, h, `${bg(FOTO.panetoneArvore, st ? '50% 50%' : '50% 58%')};color:#fff;font-family:'DM Sans'`,
  abs(`inset:0;background:linear-gradient(180deg,rgba(0,0,0,.72) 0%,rgba(0,0,0,.25) ${st ? 32 : 30}%,rgba(0,0,0,0) 44%,rgba(0,0,0,0) 66%,rgba(0,0,0,.8) ${st ? 82 : 86}%,rgba(0,0,0,.9) 100%)`) +
  abs(`top:${st ? 245 : 40}px;left:0;right:0;display:flex;justify-content:center`, marca('#fff', 36)) +
  abs(`top:${st ? 340 : 120}px;left:40px;right:40px;text-align:center`,
    `<div class="f" style="font-style:italic;font-weight:800;font-size:${st ? 150 : 132}px;line-height:.92;letter-spacing:-.02em;text-shadow:0 4px 30px rgba(0,0,0,.5)">Faça seu<br>pedido</div>`) +
  abs(`left:50px;right:50px;bottom:${st ? 330 : 40}px;text-align:center`,
    `<div style="font-size:${st ? 36 : 32}px;font-weight:700;line-height:1.3;text-shadow:0 2px 12px rgba(0,0,0,.6)">Chocotone · Dubai · Pistache · Mini<br><span style="font-weight:500">panetones de Natal a partir de</span> <span style="white-space:nowrap;color:#FFD400">R$ ${P.mini.preco}</span></div>
     <div style="margin-top:22px;height:${st ? 108 : 100}px;border-radius:99px;background:#fff;color:#111;display:flex;align-items:center;justify-content:center;gap:20px">${zap('#25D366', 54)}<div style="font-weight:800;font-size:${st ? 42 : 40}px">Encomende: ${WHATS}</div></div>`));

await render('b', [
  { id: 'macro-recheio', fn: macro },
  { id: 'etiqueta-varejo', fn: etiqueta },
  { id: 'editorial-revista', fn: revista },
  { id: 'whatsapp-pedido', fn: whats },
  { id: 'torta-selo-sem-trigo', fn: torta },
  { id: 'mapa-vale', fn: mapa('Petrolina') },
  { id: 'mapa-vale-juazeiro', fn: mapa('Juazeiro') },
  { id: 'grade-sabores', fn: grade },
  { id: 'zap-2', fn: zap2 },
  { id: 'zap-3', fn: zap3 },
  { id: 'pedido-1', fn: pedido1 },
  { id: 'pedido-2', fn: pedido2 },
  { id: 'pedido-3', fn: pedido3 },
]);
