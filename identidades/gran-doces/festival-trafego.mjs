// Gran Dooces × Churrasco Grego do Thiago · Festival de Fatias: 20 criativos de venda para tráfego pago (feed 1080×1350).
// 01–10 falam com Petrolina e Juazeiro; 11–20 com o Vale do São Francisco. Cada um num formato diferente
// (e diferentes dos 15 de festival-criativos.mjs): cidade gigante, ponte, mapa do rio, ingresso, conversa, busca,
// placa de rua, relógio, tela de bloqueio, "oxe"; pôr do sol no rio, VALE, calor, comanda, cartão de embarque,
// previsão do tempo, enquete, procura-se, raspadinha e capa de revista.
// Fatos: os mesmos dos outros criativos do festival (quinta 17/12, a partir das 14h, Churrasco Grego do Thiago,
// Av. da Integração, 1 · Vila Eduardo · Petrolina; 8 sabores, Kinder Bueno e Ninho com Morango são novos). Sem preço da fatia.
// Fotos: fotos-natal/festival/*.jpg e fotos-natal/ensaio/*.jpg (fora do git).
// Uso: PW=$(npm root -g)/playwright CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node festival-trafego.mjs [filtro]
//      → saida/festival-trafego/NN-nome.png
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright');
const OUT = path.join(root, 'saida', 'festival-trafego'), BUILD = path.join(root, 'build', 'festival-trafego');
const filtro = process.argv[2] || '';
if (!filtro) fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(BUILD, { recursive: true });

const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#D6B26B', cr: '#FBF1F1', pa: '#F7EFE6', tx: '#2A1216', amb: '#F2AC3E', pr: '#0E0B0A', rio: '#2C6E8F' };
const FE = f => 'file://' + path.join(root, 'fotos-natal', 'festival', f + '.jpg');
const EN = n => 'file://' + path.join(root, 'fotos-natal', 'ensaio', String(n).padStart(3, '0') + '.jpg');
const EV = { dia: 'Quinta, 17/12', hora: 'a partir das 14h', local: 'Churrasco Grego do Thiago', end: 'Av. da Integração, 1 · Vila Eduardo · Petrolina' };
const SAB = ['Chocolate Nobre', 'Ninho', 'Kinder', 'Ninho com Nutella', 'Pistache', 'Dubai', 'Kinder Bueno', 'Ninho com Morango'];
const NOVO = new Set(['Kinder Bueno', 'Ninho com Morango']);

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&family=Anton&family=Inter+Tight:ital,wght@0,500;0,700;0,800;0,900;1,800&family=Courier+Prime:wght@400;700&family=Rye&family=Caveat:wght@700&family=Overpass:wght@700;800;900&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.pg{position:relative;overflow:hidden;width:1080px;height:1350px}.ab{position:absolute}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.caps{text-transform:uppercase;letter-spacing:.16em;font-weight:700}
.an{font-family:Anton,sans-serif;text-transform:uppercase;line-height:.88}.it{font-family:'Inter Tight',sans-serif}
.cou{font-family:'Courier Prime',monospace}.hand{font-family:Caveat,cursive;font-weight:700}
</style>`;
const bg = (u, pos = '50% 50%', extra = '') => `<div class="ab" style="inset:0;background:url(${u}) ${pos}/cover;${extra}"></div>`;
const grad = g => `<div class="ab" style="inset:0;background:${g}"></div>`;
const pin = (cor, px = 26) => `<svg viewBox="0 0 24 24" style="width:${px}px;height:${px}px;flex:none" fill="none" stroke="${cor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`;
const collab = (cor = C.cr, s = 1, tc = C.amb) => `<div style="display:inline-flex;align-items:center;gap:${20 * s}px;color:${cor}">
  <div style="text-align:center;line-height:1"><div class="f" style="font-weight:800;font-size:${38 * s}px;letter-spacing:-.01em">Gran Dooces</div><div class="caps" style="font-size:${10.5 * s}px;letter-spacing:.42em;margin-top:${6 * s}px;margin-right:-.42em">Confeitaria</div></div>
  <div style="font-size:${30 * s}px;opacity:.7">×</div>
  <div class="f" style="font-weight:800;font-size:${25 * s}px;line-height:1.02;color:${tc}">Churrasco Grego<br>do Thiago</div></div>`;
// Rodapé padrão de anúncio: data/hora + local, numa faixa.
const faixa = (fundo = C.vi3, cor = C.cr, ac = C.ou) => `<div class="ab" style="left:0;right:0;bottom:0;background:${fundo};padding:30px 64px 34px;display:flex;justify-content:space-between;align-items:center;gap:24px">
  <div><div class="f" style="font-weight:800;font-size:36px;color:${cor};line-height:1.05">${EV.dia} · <span style="color:${ac}">${EV.hora}</span></div>
  <div style="display:flex;align-items:center;gap:8px;font-size:21px;color:${cor};opacity:.88;margin-top:8px">${pin(ac, 22)}${EV.local} · Vila Eduardo, Petrolina</div></div>
  <div style="flex:none">${collab(cor, .62, C.amb)}</div></div>`;
const CRIA = [];
const add = (nome, publico, html) => CRIA.push({ nome, publico, html });

// ============ PETROLINA E JUAZEIRO ============

// 01 · Cidade gigante: o nome da cidade é a manchete.
add('01-petrolina-quinta-tem-fatia', 'Petrolina e Juazeiro', `<div class="pg" style="background:${C.vi3}">${bg(FE('ab-112'), '50% 60%')}
  ${grad('linear-gradient(180deg,rgba(30,4,8,.92) 0%,rgba(30,4,8,.55) 34%,rgba(30,4,8,0) 55%)')}
  <div class="ab" style="left:56px;right:56px;top:60px">
    <div class="an" style="font-size:212px;color:${C.ou};letter-spacing:.005em">Petrolina,</div>
    <div class="it" style="font-weight:900;font-size:96px;line-height:.98;letter-spacing:-.035em;margin-top:14px">quinta tem<br>fatia de panetone<br>recheado.</div>
    <div style="font-size:28px;margin-top:26px;opacity:.92">E Juazeiro tá convidado também.</div></div>
  ${faixa()}</div>`);

// 02 · Ponte: Juazeiro, atravessa a ponte.
add('02-juazeiro-atravessa-a-ponte', 'Petrolina e Juazeiro', `<div class="pg" style="background:linear-gradient(180deg,#F6D9B8 0%,#F0B48A 46%,#C9633F 70%,#2C6E8F 70.2%,#1D4F69 100%)">
  <svg class="ab" style="left:0;top:560px" width="1080" height="420" viewBox="0 0 1080 420">
    <g fill="none" stroke="${C.vi3}" stroke-width="10">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-40 + i * 200},380 Q${60 + i * 200},250 ${160 + i * 200},380"/>`).join('')}</g>
    <rect x="-10" y="232" width="1100" height="26" fill="${C.vi3}"/>
    <g stroke="${C.vi3}" stroke-width="10">${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${160 + i * 200}" y1="258" x2="${160 + i * 200}" y2="400"/>`).join('')}</g></svg>
  <div class="ab" style="left:0;right:0;top:100px;text-align:center;color:${C.vi3}">
    <div class="caps" style="font-size:22px;letter-spacing:.34em">Recado pra Juazeiro</div>
    <div class="f" style="font-weight:900;font-size:128px;line-height:.92;letter-spacing:-.03em;margin-top:20px">Atravessa<br><i style="color:${C.vi}">a ponte</i></div>
    <div class="f" style="font-weight:700;font-style:italic;font-size:44px;margin-top:22px">que do lado de cá tem fatia.</div></div>
  <div class="ab" style="left:50%;top:700px;transform:translateX(-50%) rotate(-4deg);width:400px;height:400px;border-radius:50%;border:12px solid ${C.cr};background:url(${FE('ab-109')}) 45% 70%/cover;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)"></div>
  ${faixa()}</div>`);

// 03 · Mapa do rio: Petrolina de um lado, Juazeiro do outro, o pino no festival.
add('03-mapa-do-rio', 'Petrolina e Juazeiro', `<div class="pg" style="background:#F3ECE1">
  <svg class="ab" style="inset:0" width="1080" height="1350" viewBox="0 0 1080 1350">
    <defs><pattern id="q" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M54 0H0V54" fill="none" stroke="#E2D6C6" stroke-width="2"/></pattern></defs>
    <rect width="1080" height="1350" fill="url(#q)"/>
    <path d="M-60,1060 C200,960 360,1010 560,880 S900,640 1160,600" stroke="#9CC7DA" stroke-width="150" fill="none" stroke-linecap="round"/>
    <path d="M-60,1060 C200,960 360,1010 560,880 S900,640 1160,600" stroke="#7DB3CB" stroke-width="6" fill="none" stroke-dasharray="2 22"/>
    <path d="M610,700 L700,900" stroke="#B9A994" stroke-width="16" stroke-linecap="round"/>
    <g fill="none" stroke="#D9CBB8" stroke-width="10" stroke-linecap="round"><path d="M80,640 L520,600 L880,420"/><path d="M300,380 L380,780"/><path d="M700,980 L1020,1180"/><path d="M200,1260 L640,1130"/></g></svg>
  <div class="ab caps" style="left:120px;top:530px;font-size:30px;color:#6E5D4B;letter-spacing:.3em">Petrolina · PE</div>
  <div class="ab caps" style="left:640px;top:1000px;font-size:30px;color:#6E5D4B;letter-spacing:.3em">Juazeiro · BA</div>
  <div class="ab f" style="left:380px;top:860px;font-style:italic;font-weight:600;font-size:26px;color:#3E7E9C;transform:rotate(-22deg)">Rio São Francisco</div>
  <div class="ab" style="left:300px;top:310px;display:flex;flex-direction:column;align-items:center">
    <div style="background:${C.vi};color:${C.cr};border-radius:22px;padding:18px 26px;box-shadow:0 18px 36px -14px rgba(63,6,16,.6);text-align:center">
      <div class="caps" style="font-size:14px;color:${C.ou};letter-spacing:.24em">Festival de Fatias</div>
      <div class="f" style="font-weight:800;font-size:30px;margin-top:4px;white-space:nowrap">${EV.local}</div></div>
    <svg width="70" height="90" viewBox="0 0 24 30" style="margin-top:-4px"><path d="M12 30S2 18 2 11a10 10 0 0 1 20 0c0 7-10 19-10 19Z" fill="${C.vi}"/><circle cx="12" cy="11" r="4" fill="${C.ou}"/></svg></div>
  <div class="ab" style="left:64px;right:64px;top:60px;color:${C.vi3}">
    <div class="f" style="font-weight:900;font-size:86px;line-height:.95;letter-spacing:-.025em">Dos dois lados do rio,<br><i style="color:${C.vi}">o destino é um só.</i></div></div>
  <div class="ab" style="right:70px;top:600px;width:250px;height:250px;border-radius:50%;border:10px solid #fff;background:url(${FE('ab-106')}) 40% 72%/cover;box-shadow:0 20px 40px -16px rgba(0,0,0,.45)"></div>
  ${faixa()}</div>`);

// 04 · Ingresso destacável.
add('04-ingresso', 'Petrolina e Juazeiro', `<div class="pg" style="background:${C.vi}">${bg(FE('ab-108'), '50% 50%', 'filter:blur(14px) brightness(.55);transform:scale(1.1)')}
  <div class="ab" style="left:0;right:0;top:70px;text-align:center"><div class="it" style="font-weight:900;font-size:76px;letter-spacing:-.03em;line-height:1">Seu ingresso pra<br>quinta-feira tá aqui.</div></div>
  <div class="ab" style="left:90px;right:90px;top:330px;height:820px;border-radius:30px;background:${C.pa};color:${C.vi3};overflow:hidden;box-shadow:0 40px 80px -30px rgba(0,0,0,.7);transform:rotate(-2.5deg)">
    <div style="height:400px;background:url(${FE('ab-108')}) 50% 55%/cover;position:relative"><div class="ab caps" style="left:30px;top:28px;background:${C.vi};color:${C.ou};font-size:16px;padding:10px 16px;border-radius:8px">Admite 1 pessoa com fome</div></div>
    <div style="padding:34px 44px 0"><div class="caps" style="font-size:16px;letter-spacing:.3em;color:${C.vi}">Gran Dooces × Churrasco Grego do Thiago</div>
      <div class="f" style="font-weight:900;font-size:84px;line-height:.92;letter-spacing:-.02em;margin-top:10px">Festival<br><i style="color:${C.vi}">de Fatias</i></div></div>
    <div style="position:absolute;left:-24px;right:-24px;top:648px;display:flex;justify-content:space-between"><span style="width:48px;height:48px;border-radius:50%;background:#3a0b12"></span><span style="flex:1;border-top:4px dashed #D9C5B5;margin:22px 20px 0"></span><span style="width:48px;height:48px;border-radius:50%;background:#3a0b12"></span></div>
    <div style="position:absolute;left:44px;right:44px;bottom:36px;display:grid;grid-template-columns:1fr 1fr 1.4fr;gap:18px" class="cou">
      ${[['Data', 'Qui 17/12'], ['Horário', '14h'], ['Local', 'Vila Eduardo']].map(([a, b]) => `<div><div style="font-size:16px;letter-spacing:.2em;text-transform:uppercase;color:#9A7F84">${a}</div><div style="font-weight:700;font-size:32px;margin-top:4px">${b}</div></div>`).join('')}</div></div>
  <div class="ab" style="left:0;right:0;bottom:66px;text-align:center;font-size:25px;opacity:.95">${EV.local} · ${EV.end}</div></div>`);

// 05 · Conversa de WhatsApp entre amigas.
const bal = (t, eu, hora) => `<div style="display:flex;justify-content:${eu ? 'flex-end' : 'flex-start'};margin-top:16px"><div style="max-width:720px;background:${eu ? '#D9FDD3' : '#fff'};color:#111B21;border-radius:${eu ? '22px 6px 22px 22px' : '6px 22px 22px 22px'};padding:16px 22px 12px;font-size:34px;line-height:1.3;box-shadow:0 2px 2px rgba(0,0,0,.08)">${t}<span style="font-size:19px;color:#667781;margin-left:14px;float:right;margin-top:14px">${hora}${eu ? ' ✓✓' : ''}</span></div></div>`;
add('05-conversa', 'Petrolina e Juazeiro', `<div class="pg" style="background:#EFE7DD">
  <div class="ab" style="left:0;right:0;top:0;height:150px;background:#075E54;display:flex;align-items:center;gap:22px;padding:0 44px;color:#fff">
    <div style="width:84px;height:84px;border-radius:50%;background:url(${FE('ab-113')}) 50% 60%/cover"></div>
    <div><div style="font-weight:700;font-size:36px">Amigas de Petrolina 🍰</div><div style="font-size:24px;opacity:.8">você, Bia, Carol, Júlia</div></div></div>
  <div class="ab" style="left:44px;right:44px;top:180px">
    ${bal('gente, quinta vai ter <b>Festival de Fatias</b> da Gran Dooces 😱', false, '10:02')}
    ${bal('festival de quê??', true, '10:03')}
    ${bal('panetone recheado em FATIA. 8 sabores. tem Kinder Bueno e Ninho com Morango', false, '10:03')}
    ${bal('onde? que horas?', true, '10:04')}
    ${bal('Churrasco Grego do Thiago, Vila Eduardo. A partir das 14h', false, '10:04')}
    <div style="margin-top:26px;border-radius:24px;overflow:hidden;width:560px;box-shadow:0 2px 2px rgba(0,0,0,.08);background:#fff;padding:8px"><div style="height:340px;border-radius:18px;background:url(${FE('ab-106')}) 50% 70%/cover"></div></div>
    ${bal('já tô indo. guarda uma de Pistache pra mim!!', true, '10:05')}</div>
  <div class="ab" style="left:0;right:0;bottom:0;background:${C.vi3};padding:26px 50px;display:flex;justify-content:space-between;align-items:center"><div class="f" style="font-weight:800;font-size:34px">${EV.dia} · 14h</div>${collab(C.cr, .58)}</div></div>`);

// 06 · Busca no Google.
add('06-busca', 'Petrolina e Juazeiro', `<div class="pg" style="background:#fff;color:#202124">
  <div class="ab" style="left:60px;right:60px;top:90px">
    <div style="font-family:'Inter Tight';font-weight:800;font-size:64px;letter-spacing:-.03em;color:${C.vi}">O que tem pra fazer<br>em Petrolina na quinta?</div>
    <div style="margin-top:50px;display:flex;align-items:center;gap:22px;border-radius:999px;box-shadow:0 2px 10px rgba(32,33,36,.22);padding:26px 36px;font-size:34px">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#9AA0A6" stroke-width="2.4"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>doce em Petrolina quinta à tarde<span style="width:3px;height:40px;background:#1a73e8;margin-left:-14px"></span></div>
    <div style="margin-top:46px;font-size:22px;color:#70757a">Melhor resultado</div>
    <div style="margin-top:14px;border:1px solid #DADCE0;border-radius:24px;overflow:hidden">
      <div style="height:420px;background:url(${FE('ab-114')}) 50% 50%/cover"></div>
      <div style="padding:30px 36px">
        <div style="font-size:42px;color:#1a0dab;font-weight:500">Festival de Fatias · Gran Dooces</div>
        <div style="font-size:26px;color:#188038;margin-top:6px">Churrasco Grego do Thiago · Vila Eduardo, Petrolina</div>
        <div style="font-size:28px;line-height:1.4;margin-top:14px;color:#4d5156">Quinta, 17/12, a partir das 14h. Panetone recheado em fatia, 8 sabores, 2 novidades: Kinder Bueno e Ninho com Morango.</div>
        <div style="display:flex;gap:14px;margin-top:22px">${['📍 Como chegar', '🗓 Quinta · 14h'].map(t => `<span style="border:1px solid #DADCE0;border-radius:999px;padding:12px 24px;font-size:26px;color:#1a73e8;font-weight:500">${t}</span>`).join('')}</div></div></div></div>
  <div class="ab" style="left:0;right:0;bottom:48px;display:flex;justify-content:center">${collab(C.vi, .7, C.vi2)}</div></div>`);

// 07 · Placa de rua.
add('07-placa-de-rua', 'Petrolina e Juazeiro', `<div class="pg" style="background:${C.pr}">${bg(FE('ab-110'), '50% 50%', 'filter:brightness(.7)')}
  ${grad('linear-gradient(180deg,rgba(0,0,0,.2),rgba(0,0,0,.65))')}
  <div class="ab" style="left:50%;top:110px;width:16px;height:1300px;margin-left:-8px;background:linear-gradient(90deg,#666,#bbb,#666)"></div>
  <div class="ab" style="left:110px;right:110px;top:150px;background:#0B6E3A;border:8px solid #fff;outline:4px solid #0B6E3A;border-radius:14px;padding:22px 34px;color:#fff;font-family:Overpass;font-weight:800;box-shadow:0 20px 30px rgba(0,0,0,.4)">
    <div style="font-size:24px;letter-spacing:.06em;opacity:.9">VILA EDUARDO · PETROLINA</div><div style="font-size:66px;line-height:1.05;margin-top:4px">AV. DA INTEGRAÇÃO</div></div>
  <div class="ab" style="left:110px;right:240px;top:420px;background:#7A4A12;border:8px solid #fff;outline:4px solid #7A4A12;border-radius:14px;padding:22px 34px;color:#fff;font-family:Overpass;font-weight:800;display:flex;align-items:center;gap:26px;box-shadow:0 20px 30px rgba(0,0,0,.4)">
    <svg width="90" height="70" viewBox="0 0 90 70"><path d="M0 35h66M46 8l30 27-30 27" stroke="#fff" stroke-width="14" fill="none" stroke-linejoin="round"/></svg>
    <div><div style="font-size:24px;letter-spacing:.08em;opacity:.9">ATRAÇÃO TURÍSTICA DE QUINTA</div><div style="font-size:58px;line-height:1.02">FESTIVAL DE FATIAS</div></div></div>
  <div class="ab" style="left:64px;right:64px;bottom:200px"><div class="f" style="font-weight:900;font-size:96px;line-height:.92;letter-spacing:-.02em;text-shadow:0 4px 30px rgba(0,0,0,.6)">Não tem como<br><i style="color:${C.ou}">errar o caminho.</i></div></div>
  ${faixa('rgba(14,11,10,.92)')}</div>`);

// 08 · Relógio: 14h.
add('08-relogio-14h', 'Petrolina e Juazeiro', `<div class="pg" style="background:${C.pa};color:${C.vi3}">
  <div class="ab" style="left:64px;right:64px;top:64px"><div class="caps" style="font-size:22px;letter-spacing:.3em;color:${C.vi}">Petrolina · Juazeiro · quinta-feira</div>
    <div class="f" style="font-weight:900;font-size:104px;line-height:.92;letter-spacing:-.025em;margin-top:14px">Marca aí:<br><i style="color:${C.vi}">14h é hora da fatia.</i></div></div>
  <div class="ab" style="left:190px;top:470px;width:700px;height:700px;border-radius:50%;background:url(${FE('ab-112')}) 50% 58%/cover;box-shadow:0 0 0 22px ${C.vi},0 0 0 30px ${C.ou2},0 40px 80px -20px rgba(63,6,16,.6)">
    <div class="ab" style="inset:0;border-radius:50%;background:radial-gradient(circle,rgba(30,4,8,.05) 30%,rgba(30,4,8,.45) 100%)"></div>
    ${Array.from({ length: 12 }, (_, i) => `<div class="ab" style="left:50%;top:50%;width:${i % 3 ? 8 : 14}px;height:${i % 3 ? 34 : 58}px;margin-left:${i % 3 ? -4 : -7}px;background:${C.cr};border-radius:4px;transform:rotate(${i * 30}deg) translateY(-318px);transform-origin:50% 0"></div>`).join('')}
    <div class="ab" style="left:50%;top:50%;width:22px;height:200px;margin-left:-11px;background:${C.cr};border-radius:11px;transform-origin:50% 0;transform:rotate(240deg);box-shadow:0 4px 12px rgba(0,0,0,.4)"></div>
    <div class="ab" style="left:50%;top:50%;width:14px;height:290px;margin-left:-7px;background:${C.ou};border-radius:7px;transform-origin:50% 0;transform:rotate(180deg);box-shadow:0 4px 12px rgba(0,0,0,.4)"></div>
    <div class="ab" style="left:50%;top:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:${C.vi};border:6px solid ${C.ou}"></div></div>
  ${faixa()}</div>`);

// 09 · Tela de bloqueio com lembrete.
add('09-lembrete-celular', 'Petrolina e Juazeiro', `<div class="pg" style="background:#1A0A0E">${bg(FE('ab-122'), '50% 50%', 'filter:blur(2px) brightness(.62)')}
  ${grad('linear-gradient(180deg,rgba(20,4,8,.35),rgba(20,4,8,.1) 40%,rgba(20,4,8,.75))')}
  <div class="ab it" style="left:0;right:0;top:110px;text-align:center;color:#fff"><div style="font-weight:700;font-size:38px;opacity:.9">quinta-feira, 17 de dezembro</div><div style="font-weight:800;font-size:250px;line-height:1;letter-spacing:-.04em;margin-top:6px">13:45</div></div>
  <div class="ab" style="left:70px;right:70px;top:520px;display:flex;flex-direction:column;gap:20px">
    ${[['🍰', 'Lembrete', 'agora', 'Festival de Fatias em 15 minutos. Churrasco Grego do Thiago, Vila Eduardo.'], ['💬', 'Mãe', '2 min', 'traz uma fatia de Ninho com Nutella pra mim'], ['💬', 'Juazeiro 🌉', '5 min', 'tô atravessando a ponte, guarda lugar']].map(([e, t, h, m]) => `<div style="background:rgba(245,238,236,.86);backdrop-filter:blur(20px);border-radius:34px;padding:26px 30px;display:flex;gap:22px;color:#1c1c1e;box-shadow:0 10px 30px rgba(0,0,0,.25)">
      <div style="width:74px;height:74px;border-radius:18px;background:${C.vi};display:flex;align-items:center;justify-content:center;font-size:40px;flex:none">${e}</div>
      <div style="flex:1" class="it"><div style="display:flex;justify-content:space-between"><b style="font-size:30px">${t}</b><span style="font-size:24px;color:#6b6b70">${h}</span></div><div style="font-size:30px;line-height:1.3;margin-top:4px">${m}</div></div></div>`).join('')}</div>
  <div class="ab" style="left:64px;right:64px;bottom:70px;text-align:center"><div class="f" style="font-weight:900;font-size:74px;line-height:.98;text-shadow:0 4px 24px rgba(0,0,0,.6)">Coloca o lembrete <i style="color:${C.ou}">agora.</i></div>
    <div style="font-size:26px;margin-top:16px;opacity:.92">${EV.dia} · ${EV.hora} · ${EV.local}</div></div></div>`);

// 10 · "Oxe": gíria do sertão como gancho.
add('10-oxe', 'Petrolina e Juazeiro', `<div class="pg" style="background:${C.amb};color:${C.pr}">
  <div class="ab" style="right:-120px;top:240px;width:760px;height:980px;border-radius:380px 380px 0 0;background:url(${EN(124)}) 50% 60%/cover;border:14px solid ${C.pr}"></div>
  <div class="ab" style="left:60px;top:60px;width:640px">
    <div class="an" style="font-size:300px;letter-spacing:-.01em">Oxe,</div>
    <div class="it" style="font-weight:900;font-size:78px;line-height:.98;letter-spacing:-.035em;margin-top:10px">vai ficar<br>de fora<br>do Festival<br>de Fatias?</div>
    <div class="hand" style="font-size:62px;line-height:1;color:${C.vi};margin-top:30px;transform:rotate(-3deg);width:380px">Petrolina e<br>Juazeiro, bora!</div></div>
  ${faixa(C.pr, '#FFF6E8', C.amb)}</div>`);

// ============ VALE DO SÃO FRANCISCO ============

// 11 · Pôr do sol no rio.
add('11-por-do-sol-no-vale', 'Vale do São Francisco', `<div class="pg" style="background:linear-gradient(180deg,#3F0610 0%,#8E1F22 30%,#E0703A 52%,#F4B45E 62%,#2C5A70 62.2%,#163447 100%)">
  <div class="ab" style="left:50%;top:600px;width:420px;height:420px;margin-left:-210px;border-radius:50%;background:radial-gradient(circle,#FFE3A1 0%,#F9B65C 60%,rgba(249,182,92,0) 72%)"></div>
  <div class="ab" style="left:0;right:0;top:835px;height:515px;overflow:hidden">${Array.from({ length: 11 }, (_, i) => `<div class="ab" style="left:${380 - i * 14}px;right:${380 - i * 14}px;top:${18 + i * 34}px;height:${6 + i}px;border-radius:9px;background:rgba(255,214,140,${.75 - i * .06})"></div>`).join('')}</div>
  <div class="ab" style="left:0;right:0;top:70px;text-align:center"><div class="caps" style="font-size:22px;letter-spacing:.36em;color:${C.ou}">Vale do São Francisco</div>
    <div class="f" style="font-weight:900;font-size:110px;line-height:.92;letter-spacing:-.025em;margin-top:20px">O doce mais<br><i style="color:${C.ou}">esperado do Vale</i></div>
    <div style="font-size:30px;margin-top:22px;opacity:.95">chega em fatias nesta quinta.</div></div>
  <div class="ab" style="left:50%;top:880px;width:300px;height:300px;margin-left:-150px;border-radius:50%;border:10px solid ${C.ou};background:url(${FE('ab-109')}) 45% 70%/cover;box-shadow:0 24px 50px rgba(0,0,0,.5)"></div>
  ${faixa('rgba(22,52,71,.95)', C.cr, C.ou)}</div>`);

// 12 · VALE gigante vazado com a foto.
add('12-vale-vazado', 'Vale do São Francisco', `<div class="pg" style="background:${C.pa};color:${C.vi3}">
  <div class="ab" style="left:0;right:0;top:40px;text-align:center"><div class="caps" style="font-size:24px;letter-spacing:.36em;color:${C.vi}">Atenção,</div></div>
  <div class="ab an" style="left:0;right:0;top:100px;text-align:center;font-size:520px;letter-spacing:-.01em;background:url(${FE('ab-110')}) 50% 40%/cover;-webkit-background-clip:text;background-clip:text;color:transparent">Vale</div>
  <div class="ab" style="left:64px;right:64px;top:640px;text-align:center">
    <div class="caps" style="font-size:24px;letter-spacing:.3em;color:${C.vi}">do São Francisco</div>
    <div class="f" style="font-weight:900;font-size:86px;line-height:.95;letter-spacing:-.02em;margin-top:26px">Tem festival de<br><i style="color:${C.vi}">panetone recheado</i><br>em fatia.</div>
    <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin-top:34px">${SAB.map(s => `<span style="border:2px solid ${C.vi};border-radius:999px;padding:9px 18px;font-weight:700;font-size:21px;${NOVO.has(s) ? `background:${C.vi};color:${C.cr}` : ''}">${s}${NOVO.has(s) ? ' · novo' : ''}</span>`).join('')}</div></div>
  ${faixa()}</div>`);

// 13 · Calor: no Vale, quem derrete é o recheio.
add('13-calor-do-vale', 'Vale do São Francisco', `<div class="pg" style="background:${C.vi3}">${bg(EN(125), '50% 58%')}
  ${grad('linear-gradient(180deg,rgba(30,4,8,.85) 0%,rgba(30,4,8,0) 36%,rgba(30,4,8,0) 70%,rgba(30,4,8,.6) 100%)')}
  <div class="ab" style="right:60px;top:60px;background:rgba(255,255,255,.14);backdrop-filter:blur(10px);border:2px solid rgba(255,255,255,.35);border-radius:28px;padding:20px 30px;text-align:right" class="it"><div class="it" style="font-weight:800;font-size:96px;line-height:1">☀️ 35°</div><div class="it" style="font-weight:700;font-size:22px;opacity:.9">Vale do São Francisco</div></div>
  <div class="ab" style="left:64px;top:80px;width:560px"><div class="f" style="font-weight:900;font-size:96px;line-height:.92;letter-spacing:-.02em">No Vale,<br>quem derrete<br><i style="color:${C.ou}">é o recheio.</i></div></div>
  <div class="ab" style="left:64px;bottom:200px"><span style="background:${C.ou};color:${C.vi3};border-radius:999px;padding:16px 28px;font-weight:800;font-size:30px">Festival de Fatias · 8 sabores</span></div>
  ${faixa()}</div>`);

// 14 · Comanda de pedido.
add('14-comanda', 'Vale do São Francisco', `<div class="pg" style="background:${C.vi}">${bg(FE('ab-114'), '50% 50%', 'filter:brightness(.5) blur(3px);transform:scale(1.05)')}
  <div class="ab cou" style="left:130px;right:130px;top:50px;bottom:200px;background:#FFFDF6;color:#222;padding:56px 60px 40px;;box-shadow:0 40px 80px rgba(0,0,0,.5);transform:rotate(1.8deg);-webkit-mask:radial-gradient(14px at 50% 100%,#0000 98%,#000) 0 0/28px 100%;mask:radial-gradient(14px at 50% 100%,#0000 98%,#000) 50% 0/28px 100%">
    <div style="text-align:center"><div class="f" style="font-weight:800;font-size:55px;color:${C.vi}">Gran Dooces</div><div style="font-size:25px;letter-spacing:.2em;margin-top:4px">FESTIVAL DE FATIAS</div>
      <div style="font-size:26px;margin-top:10px">Churrasco Grego do Thiago<br>Av. da Integração, 1 · Petrolina</div></div>
    <div style="border-top:3px dashed #999;margin:26px 0 18px"></div>
    <div style="display:flex;justify-content:space-between;font-size:30px"><span>QUI 17/12</span><span>A PARTIR 14:00</span></div>
    <div style="border-top:3px dashed #999;margin:18px 0 18px"></div>
    <div style="font-size:30px;font-weight:700">ESCOLHA SEU SABOR:</div>
    ${SAB.map((s, i) => `<div style="display:flex;align-items:center;gap:16px;font-size:38px;margin-top:14px"><span style="width:32px;height:32px;border:3px solid #222;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;color:${C.vi}">${i === 4 || i === 6 ? '✕' : ''}</span>${s.toUpperCase()}${NOVO.has(s) ? ' <span style="font-size:25px;background:#222;color:#fff;padding:2px 8px">NOVO</span>' : ''}</div>`).join('')}
    <div style="border-top:3px dashed #999;margin:26px 0 16px"></div>
    <div style="font-size:30px;line-height:1.4">OBS: pode pedir mais de uma.<br>Vale todo convidado.</div>
    <div class="hand" style="font-size:70px;color:${C.vi};margin-top:16px;transform:rotate(-3deg)">te vejo lá! ♥</div></div>${faixa()}</div>`);

// 15 · Cartão de embarque.
add('15-cartao-de-embarque', 'Vale do São Francisco', `<div class="pg" style="background:linear-gradient(160deg,#163447,#2C6E8F)">
  <div class="ab" style="left:0;right:0;top:70px;text-align:center"><div class="it" style="font-weight:900;font-size:80px;letter-spacing:-.03em;line-height:1">Embarque confirmado<br>pro sabor.</div><div style="font-size:28px;margin-top:16px;opacity:.85">De qualquer canto do Vale do São Francisco.</div></div>
  <div class="ab" style="left:70px;right:70px;top:380px;height:780px;background:#fff;border-radius:30px;color:#1d2a33;overflow:hidden;box-shadow:0 40px 80px -30px rgba(0,0,0,.6)">
    <div style="background:${C.vi};color:${C.cr};padding:26px 40px;display:flex;justify-content:space-between;align-items:center"><div class="f" style="font-weight:800;font-size:38px">Gran Dooces Air ✈</div><div class="caps" style="font-size:18px;color:${C.ou}">Cartão de embarque</div></div>
    <div style="padding:34px 40px;display:flex;justify-content:space-between;align-items:center">
      <div><div class="it" style="font-weight:900;font-size:120px;line-height:.9;letter-spacing:-.03em">VSF</div><div style="font-size:22px;color:#6b7c87;margin-top:6px">Vale do São Francisco</div></div>
      <svg width="140" height="60" viewBox="0 0 140 60"><path d="M4 30h120" stroke="${C.vi}" stroke-width="4" stroke-dasharray="8 10"/><path d="M110 14l26 16-26 16" fill="none" stroke="${C.vi}" stroke-width="5"/></svg>
      <div style="text-align:right"><div class="it" style="font-weight:900;font-size:120px;line-height:.9;letter-spacing:-.03em;color:${C.vi}">FDF</div><div style="font-size:22px;color:#6b7c87;margin-top:6px">Festival de Fatias</div></div></div>
    <div style="margin:0 40px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px;border-top:2px solid #E5E9EC;padding-top:26px">
      ${[['Data', 'Qui, 17/12'], ['Embarque', '14:00'], ['Portão', 'Vila Eduardo'], ['Assento', 'Mesa livre'], ['Classe', 'Recheada'], ['Bagagem', 'Leve mais 1']].map(([a, b]) => `<div><div class="caps" style="font-size:16px;color:#6b7c87;letter-spacing:.18em">${a}</div><div class="it" style="font-weight:800;font-size:36px;margin-top:4px">${b}</div></div>`).join('')}</div>
    <div style="position:absolute;left:40px;right:40px;bottom:36px;display:flex;align-items:center;gap:24px">
      <div style="width:200px;height:200px;border-radius:20px;background:url(${FE('ab-113')}) 50% 60%/cover;flex:none"></div>
      <div><div style="font-size:22px;color:#6b7c87">Destino final</div><div class="f" style="font-weight:800;font-size:40px;line-height:1.1">${EV.local}</div><div style="font-size:22px;margin-top:6px">${EV.end}</div>
        <div style="margin-top:14px;height:46px;background:repeating-linear-gradient(90deg,#1d2a33 0 4px,#fff 4px 7px,#1d2a33 7px 9px,#fff 9px 14px)"></div></div></div></div>
  <div class="ab" style="left:0;right:0;bottom:62px;display:flex;justify-content:center">${collab(C.cr, .7)}</div></div>`);

// 16 · Previsão do tempo.
add('16-previsao-do-tempo', 'Vale do São Francisco', `<div class="pg" style="background:linear-gradient(180deg,#4A90C2 0%,#8FC1E3 55%,#F7EFE6 55.1%)">
  <div class="ab it" style="left:64px;right:64px;top:70px;color:#fff">
    <div style="font-weight:700;font-size:34px;opacity:.95">Vale do São Francisco</div>
    <div style="display:flex;align-items:center;gap:30px;margin-top:4px"><div style="font-weight:800;font-size:230px;line-height:1;letter-spacing:-.05em">100%</div><div style="font-size:120px">🍰</div></div>
    <div style="font-weight:800;font-size:52px;line-height:1.1">de chance de recheio<br>nesta quinta-feira.</div>
    <div style="font-size:28px;margin-top:12px;opacity:.95">Máx. de sabor: 8 · Mín. de fatias: 1 (mas ninguém come só uma)</div></div>
  <div class="ab" style="left:64px;right:64px;top:760px;background:#fff;border-radius:30px;padding:28px 34px;color:${C.vi3};box-shadow:0 20px 40px -20px rgba(0,0,0,.3)">
    <div class="caps" style="font-size:18px;color:#7b8a96">Previsão por hora · qui, 17/12</div>
    <div style="display:grid;grid-template-columns:repeat(5,1fr);margin-top:18px;text-align:center" class="it">
      ${[['12h', '☀️', 'calor'], ['13h', '☀️', 'ansiedade'], ['14h', '🍰', 'FATIA'], ['15h', '🍫', 'recheio'], ['16h', '😋', 'mais 1']].map(([h, e, t], i) => `<div style="${i === 2 ? `background:${C.vi};color:${C.cr};border-radius:22px;` : ''}padding:18px 4px"><div style="font-weight:700;font-size:28px">${h}</div><div style="font-size:60px;margin:10px 0">${e}</div><div style="font-weight:800;font-size:24px">${t}</div></div>`).join('')}</div></div>
  ${faixa()}</div>`);

// 17 · Enquete: qual sabor?
add('17-enquete-sabor', 'Vale do São Francisco', `<div class="pg" style="background:${C.vi3}">${bg(EN(117), '50% 62%', 'filter:brightness(.55)')}
  <div class="ab" style="left:90px;right:90px;top:120px;background:#fff;border-radius:40px;padding:44px 46px;color:#111;box-shadow:0 30px 60px rgba(0,0,0,.45)">
    <div class="it" style="font-weight:900;font-size:62px;line-height:1.02;letter-spacing:-.03em;text-align:center">Vale do São Francisco,<br>qual sabor você leva?</div>
    <div style="margin-top:34px;display:flex;flex-direction:column;gap:14px">${SAB.map(s => `<div class="it" style="border-radius:20px;background:${NOVO.has(s) ? '#FBE8EC' : '#F2F2F2'};padding:18px 26px;font-weight:800;font-size:32px;display:flex;justify-content:space-between;align-items:center">${s}${NOVO.has(s) ? `<span style="font-size:18px;background:${C.vi};color:#fff;border-radius:999px;padding:6px 14px">NOVO</span>` : ''}</div>`).join('')}</div>
    <div style="text-align:center;font-size:24px;color:#666;margin-top:22px">Responda indo provar: ${EV.dia}, 14h</div></div>
  ${faixa()}</div>`);

// 18 · Procura-se.
add('18-procura-se', 'Vale do São Francisco', `<div class="pg" style="background:#5A3A22">
  <div class="ab" style="left:110px;right:110px;top:70px;bottom:70px;background:#EEDDB8;color:#3B2414;padding:56px 60px;text-align:center;box-shadow:0 30px 60px rgba(0,0,0,.5);transform:rotate(-1.5deg);background-image:radial-gradient(ellipse at 20% 10%,rgba(120,80,30,.18),transparent 50%),radial-gradient(ellipse at 80% 90%,rgba(120,80,30,.22),transparent 55%)">
    <div style="font-family:Rye;font-size:120px;line-height:1">PROCURA-SE</div>
    <div style="font-family:Rye;font-size:34px;margin-top:10px">em todo o Vale do São Francisco</div>
    <div style="margin:30px auto 0;width:600px;height:430px;border:10px solid #3B2414;background:url(${FE('ab-106')}) 50% 70%/cover;filter:sepia(.35) contrast(1.05)"></div>
    <div class="f" style="font-weight:800;font-size:46px;line-height:1.15;margin-top:30px">Quem resiste a uma fatia<br>de panetone recheado.</div>
    <div style="font-size:26px;margin-top:14px">(até hoje ninguém foi encontrado)</div>
    <div style="font-family:Rye;font-size:42px;margin-top:30px;color:${C.vi}">RECOMPENSA: 8 SABORES</div>
    <div style="font-size:25px;margin-top:20px;font-weight:700;line-height:1.35">${EV.dia} · 14h · ${EV.local}<br>Vila Eduardo, Petrolina</div></div></div>`);

// 19 · Raspadinha.
add('19-raspadinha', 'Vale do São Francisco', `<div class="pg" style="background:${C.vi}">
  <div class="ab" style="left:0;right:0;top:70px;text-align:center"><div class="caps" style="font-size:22px;letter-spacing:.34em;color:${C.ou}">Vale do São Francisco</div><div class="an" style="font-size:150px;color:${C.cr};margin-top:16px">Raspou, ganhou</div><div class="f" style="font-weight:700;font-style:italic;font-size:46px;color:${C.ou};margin-top:12px">um motivo pra sair de casa na quinta.</div></div>
  <div class="ab" style="left:110px;right:110px;top:470px;height:560px;border-radius:30px;background:${C.ou};padding:22px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)">
    <div style="position:relative;height:100%;border-radius:20px;overflow:hidden;background:url(${FE('ab-108')}) 50% 55%/cover">
      <svg class="ab" style="inset:0" width="100%" height="100%" viewBox="0 0 820 516" preserveAspectRatio="none"><defs><mask id="rasp"><rect width="820" height="516" fill="white"/><path d="M60,120 C240,60 420,180 600,90 M80,250 C300,180 500,330 760,200 M110,380 C330,320 520,430 740,350" stroke="black" stroke-width="110" fill="none" stroke-linecap="round"/></mask>
        <pattern id="pr" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#B8B8B8"/><circle cx="3" cy="3" r="2" fill="#CFCFCF"/><circle cx="9" cy="9" r="1.5" fill="#A2A2A2"/></pattern></defs>
        <rect width="820" height="516" fill="url(#pr)" mask="url(#rasp)"/></svg>
      <div class="ab caps" style="right:18px;bottom:16px;background:${C.vi};color:${C.ou};font-size:16px;padding:8px 14px;border-radius:8px">Prêmio: panetone recheado em fatia</div></div></div>
  <div class="ab" style="left:300px;top:960px;font-size:110px;transform:rotate(-20deg)">🪙</div>
  ${faixa()}</div>`);

// 20 · Capa de revista.
add('20-capa-de-revista', 'Vale do São Francisco', `<div class="pg" style="background:${C.vi3}">${bg(FE('ab-113'), '50% 55%')}
  ${grad('linear-gradient(180deg,rgba(25,4,8,.55) 0%,rgba(25,4,8,0) 24%,rgba(25,4,8,0) 62%,rgba(25,4,8,.85) 100%)')}
  <div class="ab" style="left:50px;right:50px;top:36px;display:flex;justify-content:space-between;align-items:flex-end"><div class="f" style="font-weight:900;font-size:150px;line-height:.85;letter-spacing:-.04em;color:${C.cr}">Fatia</div>
    <div style="text-align:right;font-size:20px;line-height:1.35;font-weight:700"><div class="caps" style="font-size:16px;color:${C.ou}">Edição Vale do São Francisco</div>Dezembro · nº 17</div></div>
  <div class="ab" style="left:50px;top:250px;width:420px;color:${C.cr}">
    ${[['Exclusivo', 'Os 2 sabores novos: Kinder Bueno e Ninho com Morango'], ['Serviço', 'Quinta, 17/12, a partir das 14h, no Churrasco Grego do Thiago'], ['Teste', 'Pistache ou Dubai? Você decide lá']].map(([a, b]) => `<div style="margin-bottom:30px"><div class="caps" style="font-size:16px;color:${C.ou};letter-spacing:.24em">${a}</div><div class="f" style="font-weight:800;font-size:34px;line-height:1.12;margin-top:6px;text-shadow:0 2px 14px rgba(0,0,0,.6)">${b}</div></div>`).join('')}</div>
  <div class="ab" style="left:50px;right:50px;bottom:60px;color:${C.cr}"><div class="caps" style="font-size:20px;letter-spacing:.3em;color:${C.ou}">Capa · o evento da semana</div>
    <div class="f" style="font-weight:900;font-size:120px;line-height:.9;letter-spacing:-.025em;margin-top:12px">Festival<br><i style="color:${C.ou}">de Fatias</i></div>
    <div style="margin-top:22px;display:flex;justify-content:space-between;align-items:flex-end"><div style="font-size:24px">${EV.end}</div>${collab(C.cr, .56)}</div></div></div>`);

// ================= render =================
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const c of CRIA) {
  if (filtro && !c.nome.includes(filtro)) continue;
  const arq = path.join(BUILD, c.nome + '.html');
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${c.html}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(OUT, c.nome + '.png') });
  console.log('✓', c.nome, '·', c.publico);
}
fs.writeFileSync(path.join(OUT, 'publicos.json'), JSON.stringify(Object.fromEntries(CRIA.map(c => [c.nome, c.publico])), null, 1));
await browser.close();
