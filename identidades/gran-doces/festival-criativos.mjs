// Gran Dooces × Churrasco Grego do Thiago · Festival de Fatias: 15 criativos de tela única (feed 1080×1350).
// 1 a 7: só o panetone de chocolate aberto no fundo, com o texto por cima. 8 a 15: variações sem foto de fundo.
// Fotos em fotos-natal/festival/ (fora do git): ab-*.jpg (panetone de chocolate aberto, fotos 106–114 da pasta "FOTOS EDITADAS"; aberto.json diz qual foto vai em cada criativo),
// choc-33.jpg (panetone de chocolate inteiro). O parceiro entra só pelo nome (sem logo).
// Uso: PW=$(npm root -g)/playwright CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node festival-criativos.mjs
//      → saida/festival-criativos/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const req = createRequire(import.meta.url);
const { chromium } = req(process.env.PW || 'playwright');
const OUT = path.join(root, 'saida', 'festival-criativos'); if (process.argv.length <= 2) fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#D6B26B', cr: '#FBF1F1', tx: '#2A1216', amb: '#F2AC3E', pr: '#0E0B0A' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const EV = { data: '17 de dezembro', end: 'Av. da Integração, 1 · Vila Eduardo · Petrolina' };
const SAB = [['Chocolate Nobre'], ['Ninho'], ['Kinder'], ['Ninho com Nutella'], ['Pistache'], ['Dubai'], ['Kinder Bueno', 1], ['Ninho com Morango', 1]];
// Foto do panetone aberto de cada criativo de fundo: [arquivo, posição].
const AB = JSON.parse(fs.readFileSync(path.join(root, 'fotos-natal/festival/aberto.json'), 'utf8'));
const ab = (i, extra = '') => { const [f, pos] = AB[i % AB.length]; return `<div style="position:absolute;inset:0;background:url(${U('festival/' + f)}) ${pos}/cover;${extra}"></div>`; };

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden;width:1080px;height:1350px}
.caps{text-transform:uppercase;letter-spacing:.16em;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.9;letter-spacing:-.02em}
.tit i{font-style:italic;font-weight:800;color:${C.ou}}
.pill{display:inline-flex;align-items:center;gap:10px;border-radius:999px;font-weight:800;white-space:nowrap}
</style>`;

const pin = (cor, px = 26) => `<svg viewBox="0 0 24 24" style="width:${px}px;height:${px}px;flex:none" fill="none" stroke="${cor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`;

// Assinatura: Gran Dooces × Churrasco Grego do Thiago (só tipografia).
const collab = (cor = C.cr, s = 1, tc = C.amb) => `<div style="display:flex;align-items:center;gap:${22 * s}px;color:${cor}">
  <div style="text-align:center;line-height:1"><div class="f" style="font-weight:800;font-size:${40 * s}px;letter-spacing:-.01em">Gran Dooces</div><div class="caps" style="font-size:${11 * s}px;letter-spacing:.42em;margin-top:${6 * s}px;margin-right:-.42em">Confeitaria</div></div>
  <div style="font-size:${32 * s}px;opacity:.7">×</div>
  <div class="f" style="font-weight:800;font-size:${27 * s}px;line-height:1.02;color:${tc}">Churrasco Grego<br>do Thiago</div></div>`;

// Selo do local (preto e âmbar do parceiro).
const thiago = (s = 1) => `<span style="display:inline-flex;align-items:center;gap:${12 * s}px;background:${C.pr};border:${2 * s}px solid ${C.amb};border-radius:999px;padding:${12 * s}px ${26 * s}px ${12 * s}px ${18 * s}px;vertical-align:middle">
  ${pin(C.amb, 30 * s)}<span style="line-height:1.05"><span class="caps" style="display:block;font-size:${12 * s}px;color:${C.amb};letter-spacing:.2em">Na casa do parceiro</span><span class="f" style="display:block;font-weight:800;font-size:${26 * s}px;color:#FFF6E8;margin-top:${4 * s}px;white-space:nowrap">Churrasco Grego do Thiago</span></span></span>`;

const end = (cor = C.cr, s = 1) => `<div style="font-size:${21 * s}px;color:${cor};opacity:.9;margin-top:${12 * s}px">${EV.end}</div>`;
const dataPill = (bg = C.ou, fg = C.vi3, s = 1) => `<span class="pill" style="background:${bg};color:${fg};font-size:${27 * s}px;padding:${15 * s}px ${26 * s}px">Quinta, 17/12 · a partir das 14h</span>`;
const sombra = 'text-shadow:0 4px 30px rgba(20,3,6,.55)';

// ================= 1 a 7: panetone de chocolate aberto no fundo =================

// 1 · Cartaz clássico: título grande embaixo.
const f1 = () => `<div class="pg" style="background:${C.vi3}">${ab(0)}
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.75) 0%,rgba(25,4,8,0) 17%,rgba(25,4,8,0) 45%,rgba(40,5,11,.92) 74%)"></div>
  <div style="position:absolute;top:56px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
  <div style="position:absolute;left:72px;right:72px;bottom:72px">
    <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">Panetone recheado em fatia</div>
    <div class="tit" style="font-size:150px;margin-top:16px;${sombra}">Festival<br><i>de Fatias</i></div>
    <div style="margin-top:30px;display:flex;gap:16px;flex-wrap:wrap;align-items:center">${dataPill()}${thiago(.82)}</div>
    ${end()}</div></div>`;

// 2 · A data é a manchete: 17.12 enorme no meio.
const f2 = () => `<div class="pg" style="background:${C.vi3}">${ab(1)}
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(40,5,11,.25) 0%,rgba(40,5,11,.78) 75%)"></div>
  <div style="position:absolute;top:64px;left:0;right:0;text-align:center"><div class="caps" style="font-size:22px;letter-spacing:.4em;color:${C.ou}">Festival de Fatias</div></div>
  <div style="position:absolute;left:0;right:0;top:50%;transform:translateY(-54%);text-align:center">
    <div class="tit" style="font-size:330px;letter-spacing:-.06em;line-height:.8;${sombra}">17<span style="color:${C.ou}">.</span>12</div>
    <div class="f" style="font-weight:700;font-style:italic;font-size:60px;margin-top:26px;${sombra}">quinta, a partir das 14h</div></div>
  <div style="position:absolute;left:0;right:0;bottom:70px;text-align:center">${thiago(.9)}${end()}
    <div style="display:flex;justify-content:center;margin-top:28px">${collab(C.cr, .7)}</div></div></div>`;

// 3 · Pergunta curta, quase sem texto.
const f3 = () => `<div class="pg" style="background:${C.vi3}">${ab(2)}
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.82) 0%,rgba(25,4,8,.2) 30%,rgba(25,4,8,0) 60%,rgba(25,4,8,.7) 100%)"></div>
  <div style="position:absolute;left:72px;right:72px;top:80px">
    <div class="tit" style="font-size:132px;${sombra}">Vai uma<br><i>fatia?</i></div></div>
  <div style="position:absolute;left:72px;right:72px;bottom:64px;display:flex;justify-content:space-between;align-items:flex-end;gap:24px">
    <div><div class="f" style="font-weight:800;font-size:38px;${sombra}">Festival de Fatias</div><div style="font-size:24px;margin-top:8px;opacity:.92">Quinta, 17/12 · a partir das 14h</div></div>
    <div style="text-align:right;font-size:20px;line-height:1.35;opacity:.92">no Churrasco Grego<br>do Thiago</div></div></div>`;

// 4 · Editorial: palavra FATIAS vazada na lateral, ficha à direita.
const f4 = () => `<div class="pg" style="background:${C.vi3}">${ab(3, 'filter:saturate(1.05)')}
  <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(25,4,8,.85) 0%,rgba(25,4,8,.25) 30%,rgba(25,4,8,0) 55%,rgba(25,4,8,.55) 100%)"></div>
  <div class="tit" style="position:absolute;left:-30px;top:50%;transform:translateY(-50%) rotate(-90deg);transform-origin:center;width:1350px;margin-left:-640px;text-align:center;font-size:250px;letter-spacing:.02em;color:transparent;-webkit-text-stroke:3px ${C.ou}">FATIAS</div>
  <div style="position:absolute;right:64px;top:64px;width:420px;text-align:right">
    <div class="caps" style="font-size:19px;letter-spacing:.3em;color:${C.ou}">Gran Dooces apresenta</div>
    <div class="tit" style="font-size:88px;margin-top:14px;${sombra}">Festival<br><i>de Fatias</i></div></div>
  <div style="position:absolute;right:64px;bottom:64px;width:520px;background:rgba(251,241,241,.96);color:${C.tx};border-radius:28px;padding:34px 36px">
    <div class="caps" style="font-size:15px;color:${C.vi};letter-spacing:.24em">Quinta-feira</div>
    <div class="f" style="font-weight:800;font-size:52px;color:${C.vi};line-height:1.05;margin-top:6px">17 de dezembro<br><span style="color:${C.ou2}">a partir das 14h</span></div>
    <div style="height:2px;background:#E8D5D7;margin:22px 0"></div>
    <div class="f" style="font-weight:800;font-size:28px;color:${C.tx}">Churrasco Grego do Thiago</div>
    <div style="font-size:19px;color:#7A6266;margin-top:6px">${EV.end}</div></div></div>`;

// 5 · Moldura creme com selo redondo de data.
const selo = (d = 260) => `<div style="width:${d}px;height:${d}px;border-radius:50%;background:${C.ou};color:${C.vi3};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 20px 50px -20px rgba(0,0,0,.6);outline:3px dashed ${C.vi};outline-offset:-16px;transform:rotate(-8deg)">
  <div class="caps" style="font-size:${d * .07}px;letter-spacing:.22em">Quinta</div><div class="tit" style="font-size:${d * .36}px;line-height:.9;margin-top:4px">17/12</div><div class="caps" style="font-size:${d * .07}px;letter-spacing:.18em;margin-top:6px">a partir das 14h</div></div>`;
const f5 = () => `<div class="pg" style="background:${C.cr}">
  <div style="position:absolute;left:40px;right:40px;top:40px;bottom:250px;border-radius:30px;overflow:hidden">${ab(4)}
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.72) 0%,rgba(25,4,8,0) 32%)"></div>
    <div style="position:absolute;left:52px;top:48px"><div class="tit" style="font-size:112px;${sombra}">Festival<br><i>de Fatias</i></div></div></div>
  <div style="position:absolute;right:70px;top:760px">${selo(300)}</div>
  <div style="position:absolute;left:72px;right:72px;bottom:56px;color:${C.tx};display:flex;justify-content:space-between;align-items:flex-end;gap:24px">
    <div>${collab(C.vi, .82, C.vi)}</div>
    <div style="text-align:right"><div class="f" style="font-weight:800;font-size:28px;color:${C.vi}">Churrasco Grego do Thiago</div><div style="font-size:18px;color:#7A6266;margin-top:6px;line-height:1.35">Av. da Integração, 1<br>Vila Eduardo · Petrolina</div></div></div></div>`;

// 6 · Frase em itálico, centralizada, faixa de informações embaixo.
const f6 = () => `<div class="pg" style="background:${C.vi3}">${ab(5)}
  <div style="position:absolute;inset:0;background:rgba(40,5,11,.42)"></div>
  <div style="position:absolute;top:60px;left:0;right:0;display:flex;justify-content:center">${collab(C.cr, .85)}</div>
  <div style="position:absolute;left:70px;right:70px;top:50%;transform:translateY(-60%);text-align:center">
    <div class="f" style="font-weight:700;font-style:italic;font-size:118px;line-height:1;letter-spacing:-.02em;${sombra}">Quinta é dia<br>de <span style="color:${C.ou}">fatia recheada</span></div></div>
  <div style="position:absolute;left:0;right:0;bottom:0;background:${C.ou};color:${C.vi3};padding:30px 64px;display:flex;justify-content:space-between;align-items:center;gap:20px">
    <div><div class="caps" style="font-size:15px;letter-spacing:.26em">Festival de Fatias</div><div class="f" style="font-weight:900;font-size:40px;margin-top:4px">17/12 · a partir das 14h</div></div>
    <div style="text-align:right"><div class="f" style="font-weight:800;font-size:27px">Churrasco Grego do Thiago</div><div style="font-size:17px;margin-top:4px">${EV.end}</div></div></div></div>`;

// 7 · Recheio até a borda: texto em cima e embaixo, sabores em pílulas de vidro.
const f7 = () => `<div class="pg" style="background:${C.vi3}">${ab(6, 'transform:scale(1.12);transform-origin:50% 60%')}
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(25,4,8,.8) 0%,rgba(25,4,8,0) 26%,rgba(25,4,8,0) 50%,rgba(25,4,8,.9) 80%)"></div>
  <div style="position:absolute;left:72px;right:72px;top:64px">
    <div class="caps" style="font-size:20px;letter-spacing:.3em;color:${C.ou}">Festival de Fatias · 17/12</div>
    <div class="tit" style="font-size:104px;margin-top:16px;${sombra}">Recheio do miolo<br><i>até a borda</i></div></div>
  <div style="position:absolute;left:72px;right:72px;bottom:64px">
    <div style="display:flex;flex-wrap:wrap;gap:10px">${SAB.map(([n, novo]) => `<span class="pill" style="font-size:22px;padding:11px 18px;${novo ? `background:${C.ou};color:${C.vi3}` : 'background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.4);backdrop-filter:blur(8px)'}">${n}${novo ? ' · novo' : ''}</span>`).join('')}</div>
    <div style="margin-top:26px;display:flex;justify-content:space-between;align-items:center;gap:16px"><div class="f" style="font-weight:800;font-size:32px">Quinta · a partir das 14h</div>${thiago(.76)}</div></div></div>`;

// ================= 8 a 15: sem foto de fundo =================

// 8 · Cardápio de parede (lousa vinho com pontilhado).
const f8 = () => `<div class="pg" style="background:${C.vi2}">
  <div style="position:absolute;inset:36px;border:2px solid rgba(232,207,149,.55);border-radius:24px"></div>
  <div style="position:absolute;inset:48px;border:1px solid rgba(232,207,149,.3);border-radius:16px"></div>
  <div style="position:absolute;left:110px;right:110px;top:110px;text-align:center">
    <div class="caps" style="font-size:20px;letter-spacing:.4em;color:${C.ou}">Cardápio do</div>
    <div class="tit" style="font-size:112px;margin-top:14px">Festival<br><i>de Fatias</i></div>
    <div style="margin-top:46px;text-align:left">${SAB.map(([n, novo]) => `<div style="display:flex;align-items:baseline;gap:14px;margin:16px 0"><span class="f" style="font-weight:600;font-size:40px;white-space:nowrap">${n}</span><span style="flex:1;border-bottom:3px dotted rgba(232,207,149,.45);transform:translateY(-8px)"></span><span class="caps" style="font-size:16px;color:${novo ? C.vi3 : C.ou};${novo ? `background:${C.ou};padding:7px 12px;border-radius:999px` : ''}">${novo ? 'novo' : 'fatia'}</span></div>`).join('')}</div></div>
  <div style="position:absolute;left:110px;right:110px;bottom:100px;text-align:center"><div class="f" style="font-weight:800;font-size:34px">Quinta, 17/12 · a partir das 14h</div><div style="font-size:22px;color:${C.ou};margin-top:10px">Churrasco Grego do Thiago · Petrolina</div></div></div>`;

// 9 · Folha de calendário com o 17 circulado.
const f9 = () => {
  const dias = []; for (let d = -1; d < 34; d++) dias.push(d >= 1 && d <= 31 ? d : '');
  const cel = dias.map(d => `<div style="height:104px;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:${d === 17 ? 800 : 500};color:${d === 17 ? C.vi : d ? '#5A4448' : 'transparent'};position:relative">${d === 17 ? `<span style="position:absolute;width:100px;height:100px;border:6px solid ${C.vi};border-radius:50%;transform:rotate(-12deg)"></span>` : ''}${d}</div>`).join('');
  return `<div class="pg" style="background:${C.vi}">
  <div style="position:absolute;top:60px;left:0;right:0;display:flex;justify-content:center">${collab(C.cr, .85)}</div>
  <div style="position:absolute;left:72px;right:72px;top:170px;background:${C.cr};border-radius:28px;box-shadow:0 40px 80px -36px rgba(0,0,0,.7);overflow:hidden;color:${C.tx}">
    <div style="background:${C.vi3};color:${C.ou};text-align:center;padding:24px 0"><div class="caps" style="font-size:36px;letter-spacing:.4em;margin-right:-.4em">Dezembro</div></div>
    <div style="padding:22px 34px 26px;display:grid;grid-template-columns:repeat(7,1fr)">${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(l => `<div class="caps" style="text-align:center;font-size:17px;color:#A78C90;padding-bottom:8px">${l}</div>`).join('')}${cel}</div></div>
  <div style="position:absolute;left:72px;right:72px;bottom:70px;text-align:center">
    <div class="tit" style="font-size:96px">Marque na agenda</div><div class="f" style="font-weight:800;font-style:italic;font-size:64px;color:${C.ou};margin-top:10px">Festival de Fatias</div>
    <div style="font-size:26px;margin-top:20px;color:#F3DADD">Quinta, a partir das 14h · Churrasco Grego do Thiago</div></div></div>`;
};

// 10 · Polaroide do panetone de chocolate inteiro, inclinada.
const f10 = () => `<div class="pg" style="background:${C.cr};color:${C.tx}">
  <div style="position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(109,15,30,.045) 0 22px,transparent 22px 44px)"></div>
  <div style="position:absolute;left:96px;top:110px;width:600px;background:#fff;padding:26px 26px 92px;box-shadow:0 34px 70px -30px rgba(63,6,16,.55);transform:rotate(-5deg)">
    <div style="height:620px;background:url(${U('festival/choc-33.jpg')}) 50% 52%/cover"></div>
    <div class="f" style="position:absolute;left:0;right:0;bottom:24px;text-align:center;font-style:italic;font-weight:600;font-size:36px;color:${C.vi}">Chocolate Nobre, em fatia</div></div>
  <div style="position:absolute;right:72px;top:190px;width:330px;text-align:right">
    <div class="caps" style="font-size:18px;letter-spacing:.3em;color:${C.vi}">Gran Dooces</div>
    <div class="tit" style="font-size:80px;color:${C.vi};margin-top:14px">Festival<br><i style="color:${C.ou2}">de Fatias</i></div></div>
  <div style="position:absolute;left:72px;right:72px;bottom:72px">
    <div style="font-size:30px;line-height:1.35;color:#5A4448;max-width:820px">Oito sabores de panetone recheado, vendidos em fatia. Duas novidades: <b style="color:${C.vi}">Kinder Bueno</b> e <b style="color:${C.vi}">Ninho com Morango</b>.</div>
    <div style="margin-top:28px;display:flex;gap:16px;flex-wrap:wrap;align-items:center">${dataPill(C.vi, C.cr)}${thiago(.8)}</div></div></div>`;

// 11 · As duas novidades em blocos de cor.
const f11 = () => `<div class="pg" style="background:${C.vi3}">
  <div style="position:absolute;left:72px;right:72px;top:72px">
    <div class="caps" style="font-size:20px;letter-spacing:.3em;color:${C.ou}">Festival de Fatias · 17/12</div>
    <div class="tit" style="font-size:150px;margin-top:20px">2 sabores<br><i>novos</i></div></div>
  <div style="position:absolute;left:72px;right:72px;top:470px;display:grid;gap:26px">
    <div style="background:${C.ou};color:${C.vi3};border-radius:30px;padding:56px 44px;display:flex;justify-content:space-between;align-items:center"><div class="f" style="font-weight:900;font-size:70px;letter-spacing:-.02em">Kinder Bueno</div><div class="caps" style="font-size:18px;border:2px solid ${C.vi3};border-radius:999px;padding:10px 16px">Novo</div></div>
    <div style="background:${C.cr};color:${C.vi};border-radius:30px;padding:56px 44px;display:flex;justify-content:space-between;align-items:center"><div class="f" style="font-weight:900;font-size:62px;letter-spacing:-.02em">Ninho com Morango</div><div class="caps" style="font-size:18px;border:2px solid ${C.vi};border-radius:999px;padding:10px 16px">Novo</div></div>
    <div style="font-size:30px;line-height:1.45;color:#EBCDD1;margin-top:14px">E mais: Chocolate Nobre, Ninho, Kinder, Ninho com Nutella, Pistache e Dubai.</div></div>
  <div style="position:absolute;left:72px;right:72px;bottom:64px;display:flex;justify-content:space-between;align-items:center;gap:16px"><div class="f" style="font-weight:800;font-size:32px">Quinta · a partir das 14h</div>${thiago(.8)}</div></div>`;

// 12 · Roteiro em checklist.
const check = `<svg viewBox="0 0 24 24" style="width:46px;height:46px;flex:none"><circle cx="12" cy="12" r="11" fill="${C.ou}"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="${C.vi3}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const f12 = () => `<div class="pg" style="background:${C.vi}">
  <div style="position:absolute;top:60px;left:72px">${collab(C.cr, .8)}</div>
  <div style="position:absolute;left:72px;right:72px;top:200px">
    <div class="tit" style="font-size:120px">Sua quinta<br><i>já tem plano</i></div>
    <div style="margin-top:56px">${[['Quinta-feira, 17 de dezembro', ''], ['A partir das 14h', ''], ['Churrasco Grego do Thiago', EV.end], ['Panetone recheado em fatia', 'Oito sabores, dois deles novos']].map(([a, b]) => `<div style="display:flex;gap:26px;align-items:center;padding:34px 0;border-bottom:1.5px solid rgba(232,207,149,.3)">${check}<div><div class="f" style="font-weight:700;font-size:50px;line-height:1.1">${a}</div>${b ? `<div style="font-size:25px;color:#EBCDD1;margin-top:8px">${b}</div>` : ''}</div></div>`).join('')}</div></div>
  <div style="position:absolute;left:72px;right:72px;bottom:72px"><div class="caps" style="font-size:22px;letter-spacing:.34em;color:${C.ou}">Festival de Fatias</div></div></div>`;

// 13 · Embrulho listrado com etiqueta redonda.
const f13 = () => `<div class="pg" style="background:${C.vi}">
  <div style="position:absolute;inset:0;background:repeating-linear-gradient(45deg,${C.vi} 0 70px,${C.vi2} 70px 140px)"></div>
  <div style="position:absolute;left:0;right:0;top:50%;height:120px;transform:translateY(-50%);background:${C.ou}"></div>
  <div style="position:absolute;top:50%;left:0;bottom:0;width:120px;left:50%;transform:translateX(-50%);"></div>
  <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:720px;height:720px;border-radius:50%;background:${C.cr};color:${C.vi};text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 18px ${C.ou},0 40px 90px -30px rgba(0,0,0,.7)">
    <div style="display:flex;justify-content:center">${collab(C.vi, .7, C.vi)}</div>
    <div class="tit" style="font-size:118px;margin-top:30px;color:${C.vi}">Festival<br><i style="color:${C.ou2}">de Fatias</i></div>
    <div class="f" style="font-weight:800;font-size:40px;margin-top:26px">Quinta, 17/12 · 14h</div>
    <div style="font-size:21px;color:#7A6266;margin-top:10px;line-height:1.35">Churrasco Grego do Thiago<br>Av. da Integração, 1 · Vila Eduardo</div></div></div>`;

// 14 · Onde fica: endereço é a manchete.
const f14 = () => `<div class="pg" style="background:${C.pr}">
  <div style="position:absolute;inset:0;background:radial-gradient(circle at 80% 15%,rgba(242,172,62,.22),transparent 45%),radial-gradient(circle at 10% 95%,rgba(109,15,30,.6),transparent 50%)"></div>
  <div style="position:absolute;left:72px;top:72px">${pin(C.amb, 110)}</div>
  <div style="position:absolute;left:72px;right:72px;top:240px">
    <div class="caps" style="font-size:22px;letter-spacing:.3em;color:${C.amb}">Festival de Fatias · onde vai ser</div>
    <div class="tit" style="font-size:118px;margin-top:22px;color:#FFF6E8">Churrasco<br>Grego <i style="color:${C.amb}">do Thiago</i></div>
    <div style="font-size:38px;line-height:1.35;margin-top:40px;color:#E9DCCB">Av. da Integração, 1<br>Vila Eduardo · Petrolina</div></div>
  <div style="position:absolute;left:72px;right:72px;bottom:72px;display:flex;justify-content:space-between;align-items:flex-end;gap:20px">
    <div><div class="caps" style="font-size:16px;letter-spacing:.24em;color:${C.amb}">Quando</div><div class="f" style="font-weight:800;font-size:44px;margin-top:6px">Quinta, 17/12 · 14h</div></div>
    <div style="text-align:right;line-height:1"><div class="f" style="font-weight:800;font-size:40px;color:${C.ou}">Gran Dooces</div><div style="font-size:19px;color:#CBB9A4;margin-top:8px">leva as fatias</div></div></div></div>`;

// 15 · Contagem dos sabores: número 8 gigante.
const f15 = () => `<div class="pg" style="background:${C.cr};color:${C.vi}">
  <div class="tit" style="position:absolute;right:-40px;top:-90px;font-size:1100px;line-height:1;color:${C.ou};opacity:.55;letter-spacing:-.06em">8</div>
  <div style="position:absolute;top:60px;left:72px">${collab(C.vi, .8, C.vi)}</div>
  <div style="position:absolute;left:72px;right:72px;top:250px">
    <div class="tit" style="font-size:132px;color:${C.vi}">8 sabores<br><i style="color:${C.ou2}">em fatia</i></div>
    <div style="margin-top:44px;columns:2;column-gap:30px">${SAB.map(([n, novo]) => `<div class="f" style="font-weight:700;font-size:35px;padding:12px 0;break-inside:avoid;white-space:nowrap;color:${C.tx}">${n}${novo ? ` <span class="caps" style="font:800 14px/1 'DM Sans';letter-spacing:.12em;background:${C.vi};color:${C.cr};padding:6px 9px;border-radius:999px;vertical-align:8px">novo</span>` : ''}</div>`).join('')}</div></div>
  <div style="position:absolute;left:0;right:0;bottom:0;background:${C.vi};color:${C.cr};padding:30px 72px;display:flex;justify-content:space-between;align-items:center;gap:20px">
    <div><div class="caps" style="font-size:15px;letter-spacing:.26em;color:${C.ou}">Festival de Fatias</div><div class="f" style="font-weight:800;font-size:36px;margin-top:4px">Quinta, 17/12 · 14h</div></div>${thiago(.78)}</div></div>`;

const P = [f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, f13, f14, f15];
const NOMES = ['cartaz', 'data', 'pergunta', 'editorial', 'moldura-selo', 'frase', 'recheio', 'cardapio', 'calendario', 'polaroide', 'novidades', 'checklist', 'embrulho', 'onde', 'oito-sabores'];

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const arq = path.join(root, 'build', 'festival-criativos.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
let erro = 0;
const so = process.argv.slice(2).map(Number);
for (const [i, fn] of P.entries()) {
  if (so.length && !so.includes(i + 1)) continue;
  const nome = String(i + 1).padStart(2, '0') + '-' + NOMES[i];
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn()}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  const fora = await page.evaluate(() => [...document.querySelectorAll('.pg *')].filter(e => { const r = e.getBoundingClientRect(); return e.children.length === 0 && e.textContent.trim().length > 1 && getComputedStyle(e).color !== 'rgba(0, 0, 0, 0)' && !e.closest('[data-ok]') && (r.right > 1050 || r.left < 30 || r.bottom > 1340); }).map(e => e.textContent.trim().slice(0, 30)));
  if (fora.length) { erro++; console.log('⚠', nome, 'encosta na borda:', fora); }
  await page.screenshot({ path: path.join(OUT, nome + '.png') });
  console.log('✓', nome);
}
await browser.close();
if (erro) process.exitCode = 1;
