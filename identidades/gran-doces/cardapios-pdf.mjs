// Gran Dooces · cardápio em PDF A4, 2 páginas (1: fatias, 2: panetones), em 5 variações de design.
// Fatos só dos já enviados pelo cliente (preços dos panetones de 02/12 e fatias como no site/festival).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node cardapios-pdf.mjs [n]
// Saída: saida/cardapios-pdf/cardapio-0N-<estilo>.pdf (+ PNG de cada página para conferir).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const bg = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;

const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#C9A050', cr: '#FAF3EA', rose: '#FBF1F1', choc: '#2B1610', tx: '#2A1216', ve: '#0E3B27', vm: '#B3141E' };
const WHATS = '(87) 99975-0430', INSTA = '@grandooces';

// ---------- Conteúdo ----------
const FATIA = { preco: '25', especial: '29', espNomes: 'Pistache ou Dubai' };
const SABORES = [
  { n: 'Chocolate Nobre' }, { n: 'Ninho' }, { n: 'Kinder' }, { n: 'Ninho com Nutella' },
  { n: 'Kinder Bueno', novo: 1 }, { n: 'Ninho com Morango', novo: 1 }, { n: 'Pistache', esp: 1 }, { n: 'Dubai', esp: 1 },
];
const PAN = [
  { n: 'Chocotone Recheado', peso: '650 g', d: 'Cobertura de chocolate e recheio cremoso', f: 'ensaio/033.jpg', precos: [['Chocolate Nobre', '119,99'], ['Ninho, Kinder ou Ninho c/ Nutella', '129,99']] },
  { n: 'Panetone Dubai', peso: '650 g', d: 'Chocolate, grãos e recheio de pistache', f: 'ensaio/026.jpg', precos: [['', '129,99']] },
  { n: 'Panetone de Pistache', peso: '650 g', d: 'Cobertura, recheio e grãos de pistache', f: 'ensaio/001.jpg', precos: [['', '139,99']] },
  { n: 'Mini Panetone', peso: '150 g', d: 'O presente certo para lembrancinhas', f: 'ensaio/039.jpg', precos: [['Chocolate', '29,99'], ['Pistache', '39,99']] },
  { n: 'Torta Marlene', peso: '2 kg', d: 'Torta gelada de chocolate', f: 'torta/torta-lado.jpg', precos: [['', '209,00']] },
];
const EXTRAS = ['Embalagem de alto padrão inclusa', 'Brinde Mini Jesus na compra de um panetone de 650 g', '10% de desconto a partir de 10 unidades'];
const F_FATIAS = { a: 'feira/drizzle-print.jpg', b: 'feira/pistache-print.jpg', c: 'festival/ab-112.jpg', d: 'feira/mao-print.jpg', e: 'festival/ab-113.jpg' };

const rs = (v, s = .5) => `<span style="white-space:nowrap"><small style="font-size:${s}em;margin-right:.1em;font-weight:inherit">R$</small>${v}</span>`;
const zap = (cor, s = 18) => `<svg viewBox="0 0 24 24" style="width:${s}px;height:${s}px;flex:none;vertical-align:-.18em" fill="${cor}"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>`;
const marca = (cor, s = 30) => `<div style="text-align:center;line-height:1;color:${cor}"><div class="f" style="font-weight:800;font-size:${s}px">Gran Dooces</div><div class="caps" style="font-size:${s * .3}px;letter-spacing:.42em;margin-top:4px;margin-right:-.42em">Confeitaria</div></div>`;
const contato = (cor, ac) => `<div style="display:flex;justify-content:center;gap:26px;align-items:center;font-size:13px;color:${cor}"><span>${zap(ac, 16)} <b style="font-size:15px">${WHATS}</b></span><span style="opacity:.5">•</span><span class="caps" style="letter-spacing:.2em;font-size:11px">${INSTA}</span></div>`;
const novo = (bgc, fg) => `<span class="caps" style="font-size:8px;letter-spacing:.16em;background:${bgc};color:${fg};padding:3px 7px;border-radius:99px;margin-left:8px;vertical-align:.25em">novo</span>`;

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..900,100;1,9..144,300..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&family=Playfair+Display:ital,wght@0,500;0,700;0,900;1,500;1,700&family=Instrument+Serif:ital@0;1&family=Archivo+Black&family=Caveat:wght@700&family=Bebas+Neue&display=swap" rel="stylesheet">
<style>@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}html,body{width:794px}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{position:relative;width:794px;height:1123px;overflow:hidden;page-break-after:always;break-after:page}.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}
.caps{text-transform:uppercase;letter-spacing:.18em;font-weight:700}.pf{font-family:'Playfair Display',serif}.is{font-family:'Instrument Serif',serif}</style>`;

// ---------- 1. Clássico: vinho e dourado com moldura ----------
function v1() {
  const moldura = `<div style="position:absolute;inset:26px;border:1.5px solid ${C.ou2};pointer-events:none"></div><div style="position:absolute;inset:32px;border:.6px solid rgba(232,207,149,.5);pointer-events:none"></div>`;
  const orn = `<div style="display:flex;align-items:center;justify-content:center;gap:12px;color:${C.ou};margin:10px 0"><span style="width:70px;height:1px;background:${C.ou2}"></span>✦<span style="width:70px;height:1px;background:${C.ou2}"></span></div>`;
  const p1 = `<div class="pg" style="background:radial-gradient(circle at 50% 0%,${C.vi},${C.vi3} 75%);color:${C.cr}">${moldura}
    <div style="position:absolute;top:64px;left:0;right:0">${marca(C.ou, 34)}</div>
    <div style="position:absolute;top:150px;left:0;right:0;text-align:center"><div class="caps" style="font-size:11px;color:${C.ou};letter-spacing:.4em">Cardápio</div>
      <div class="f" style="font-size:66px;font-weight:800;line-height:1;margin-top:8px">Fatias <i style="font-weight:400;color:${C.ou}">recheadas</i></div>${orn}</div>
    <div style="position:absolute;top:300px;left:70px;right:70px;height:250px;display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:10px">
      <div style="${bg(F_FATIAS.a)};border:2px solid ${C.ou2}"></div><div style="${bg(F_FATIAS.b)};border:2px solid ${C.ou2}"></div><div style="${bg(F_FATIAS.d)};border:2px solid ${C.ou2}"></div></div>
    <div style="position:absolute;top:585px;left:90px;right:90px;display:grid;grid-template-columns:1fr 1fr;column-gap:56px">
      ${SABORES.map(s => `<div style="display:flex;align-items:baseline;gap:8px;padding:11px 0;border-bottom:1px dotted rgba(232,207,149,.45)"><span class="f" style="font-size:19px;font-weight:600;white-space:nowrap">${s.n}</span>${s.novo ? novo(C.ou, C.vi3) : ''}<span style="flex:1"></span><span class="f" style="font-size:19px;color:${C.ou};font-weight:700">${rs(s.esp ? FATIA.especial : FATIA.preco)}</span></div>`).join('')}</div>
    <div style="position:absolute;top:840px;left:0;right:0;display:flex;justify-content:center;gap:22px">
      <div style="border:1.5px solid ${C.ou};padding:14px 26px;text-align:center"><div class="f" style="font-size:44px;font-weight:800;color:${C.ou};line-height:1">${rs(FATIA.preco)}</div><div class="caps" style="font-size:10px;margin-top:6px">a fatia · qualquer recheio</div></div>
      <div style="background:${C.ou};color:${C.vi3};padding:14px 26px;text-align:center"><div class="f" style="font-size:44px;font-weight:800;line-height:1">${rs(FATIA.especial)}</div><div class="caps" style="font-size:10px;margin-top:6px">${FATIA.espNomes}</div></div></div>
    <div style="position:absolute;bottom:110px;left:0;right:0;text-align:center;font-size:11px;opacity:.75;font-style:italic" class="f">Sabores sujeitos à disponibilidade do dia</div>
    <div style="position:absolute;bottom:62px;left:0;right:0">${contato(C.cr, C.ou)}</div></div>`;
  const p2 = `<div class="pg" style="background:radial-gradient(circle at 50% 0%,${C.vi},${C.vi3} 75%);color:${C.cr}">${moldura}
    <div style="position:absolute;top:64px;left:0;right:0">${marca(C.ou, 34)}</div>
    <div style="position:absolute;top:150px;left:0;right:0;text-align:center"><div class="caps" style="font-size:11px;color:${C.ou};letter-spacing:.4em">Natal 2026 · sob encomenda</div>
      <div class="f" style="font-size:66px;font-weight:800;line-height:1;margin-top:8px">Panetones <i style="font-weight:400;color:${C.ou}">&amp; torta</i></div>${orn}</div>
    <div style="position:absolute;top:290px;left:70px;right:70px">
      ${PAN.map(p => `<div style="display:flex;gap:20px;align-items:center;padding:13px 0;border-bottom:1px solid rgba(232,207,149,.3)">
        <div style="width:96px;height:96px;border-radius:50%;flex:none;${bg(p.f)};border:2px solid ${C.ou2}"></div>
        <div style="flex:1"><div class="f" style="font-size:24px;font-weight:700">${p.n} <span style="font-size:13px;color:${C.ou};font-weight:500;font-family:'DM Sans'">${p.peso}</span></div><div style="font-size:12.5px;opacity:.8;margin-top:3px">${p.d}</div></div>
        <div style="text-align:right">${p.precos.map(([l, v]) => `<div style="margin:2px 0">${l ? `<span style="font-size:11px;opacity:.8;margin-right:8px">${l}</span>` : ''}<span class="f" style="font-size:24px;font-weight:800;color:${C.ou}">${rs(v)}</span></div>`).join('')}</div></div>`).join('')}</div>
    <div style="position:absolute;bottom:120px;left:70px;right:70px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
      ${EXTRAS.map(e => `<div style="border:1px solid ${C.ou2};padding:12px 12px;text-align:center;font-size:12px;line-height:1.35"><div style="color:${C.ou};margin-bottom:4px">✦</div>${e}</div>`).join('')}</div>
    <div style="position:absolute;bottom:62px;left:0;right:0">${contato(C.cr, C.ou)}</div></div>`;
  return p1 + p2;
}

// ---------- 2. Editorial creme: revista, foto grande, tipografia fina ----------
function v2() {
  const top = (k, t, it) => `<div style="position:absolute;top:44px;left:56px;right:56px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid ${C.tx};padding-bottom:12px"><div class="caps" style="font-size:10px;letter-spacing:.3em">${k}</div><div class="is" style="font-size:24px;font-style:italic">Gran Dooces</div><div class="caps" style="font-size:10px;letter-spacing:.3em">${INSTA}</div></div>
    <div style="position:absolute;top:96px;left:56px;right:56px"><div class="is" style="font-size:112px;line-height:.85;letter-spacing:-.02em">${t} <i style="color:${C.vm}">${it}</i></div></div>`;
  const pe = `<div style="position:absolute;bottom:40px;left:56px;right:56px;border-top:1px solid ${C.tx};padding-top:12px;display:flex;justify-content:space-between;font-size:12px"><span>Pedidos pelo WhatsApp ${zap(C.vm, 15)} <b>${WHATS}</b></span><span class="caps" style="font-size:10px;letter-spacing:.25em">Confeitaria · Natal 2026</span></div>`;
  const p1 = `<div class="pg" style="background:${C.cr};color:${C.tx}">${top('Cardápio · Nº 1', 'Fatias', 'recheadas')}
    <div style="position:absolute;top:250px;left:56px;width:380px;height:580px;${bg(F_FATIAS.c, '50% 40%')}"></div>
    <div class="caps" style="position:absolute;top:840px;left:56px;font-size:9px;letter-spacing:.22em;opacity:.6">Recheio de verdade, do primeiro ao último pedaço</div>
    <div style="position:absolute;top:250px;left:466px;right:56px">
      <div style="display:flex;gap:16px;margin-bottom:22px"><div><div class="is" style="font-size:58px;line-height:1;color:${C.vm}">${rs(FATIA.preco, .4)}</div><div style="font-size:11px">a fatia, qualquer recheio</div></div>
        <div style="border-left:1px solid ${C.tx};padding-left:16px"><div class="is" style="font-size:58px;line-height:1">${rs(FATIA.especial, .4)}</div><div style="font-size:11px">${FATIA.espNomes}</div></div></div>
      <div class="caps" style="font-size:10px;letter-spacing:.3em;border-bottom:1px solid ${C.tx};padding-bottom:8px;margin-bottom:4px">Os sabores</div>
      ${SABORES.map((s, i) => `<div style="display:flex;align-items:baseline;padding:9px 0;border-bottom:1px solid rgba(42,18,22,.15)"><span class="is" style="font-size:13px;width:26px;opacity:.5">${String(i + 1).padStart(2, '0')}</span><span class="is" style="font-size:24px;white-space:nowrap">${s.n}</span>${s.novo ? novo(C.vm, '#fff') : ''}<span style="flex:1"></span><span style="font-size:13px;font-weight:700;${s.esp ? `color:${C.vm}` : ''}">${rs(s.esp ? FATIA.especial : FATIA.preco, .7)}</span></div>`).join('')}
      <div style="font-size:11px;font-style:italic;margin-top:12px;opacity:.65">Sabores sujeitos à disponibilidade do dia.</div></div>
    <div style="position:absolute;top:870px;left:466px;right:56px;height:160px;${bg(F_FATIAS.b, '50% 45%')}"></div>
    <div style="position:absolute;top:870px;left:56px;width:380px;height:160px;${bg(F_FATIAS.a)}"></div>${pe}</div>`;
  const p2 = `<div class="pg" style="background:${C.cr};color:${C.tx}">${top('Cardápio · Nº 2', 'Panetones', '&amp; torta')}
    <div style="position:absolute;top:250px;left:56px;right:56px;display:grid;grid-template-columns:1fr 1fr;gap:34px 30px">
      ${PAN.map((p, i) => `<div style="display:flex;gap:16px;${i === 4 ? 'grid-column:1/3' : ''}">
        <div style="width:${i === 4 ? 230 : 130}px;height:150px;flex:none;${bg(p.f, '50% 55%')}"></div>
        <div style="flex:1"><div class="caps" style="font-size:9px;letter-spacing:.25em;opacity:.6">${p.peso}</div><div class="is" style="font-size:30px;line-height:1;margin:4px 0 6px">${p.n}</div><div style="font-size:11.5px;line-height:1.35;opacity:.8;margin-bottom:8px">${p.d}</div>
          ${p.precos.map(([l, v]) => `<div style="display:flex;align-items:baseline;gap:6px;font-size:11px;border-top:1px solid rgba(42,18,22,.15);padding-top:5px;margin-top:4px"><span>${l || 'Unidade'}</span><span style="flex:1"></span><b class="is" style="font-size:24px;font-weight:400;color:${C.vm}">${rs(v, .5)}</b></div>`).join('')}</div></div>`).join('')}</div>
    <div style="position:absolute;bottom:96px;left:56px;right:56px;background:${C.vi};color:${C.cr};padding:18px 24px;display:flex;justify-content:space-between;gap:18px">
      ${EXTRAS.map(e => `<div style="flex:1;font-size:12px;line-height:1.35"><span class="is" style="font-size:20px;color:${C.ou};display:block">✦</span>${e}</div>`).join('')}</div>${pe}</div>`;
  return p1 + p2;
}

// ---------- 3. Moderno: metade foto, metade lista, blocos de cor ----------
function v3() {
  const lateral = (f, pos, titulo, sub) => `<div style="position:absolute;top:0;left:0;bottom:0;width:330px;${bg(f, pos)}"><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(63,6,16,.85),rgba(63,6,16,0) 40%,rgba(63,6,16,0) 60%,rgba(63,6,16,.9))"></div>
    <div style="position:absolute;top:44px;left:34px">${marca(C.cr, 26).replace('text-align:center', 'text-align:left')}</div>
    <div style="position:absolute;bottom:46px;left:34px;right:30px;color:${C.cr}"><div class="caps" style="font-size:10px;color:${C.ou};letter-spacing:.3em">${sub}</div><div style="font-family:'Archivo Black';font-size:38px;line-height:.95;margin-top:8px;text-transform:uppercase">${titulo}</div></div></div>`;
  const pe = (cor) => `<div style="position:absolute;bottom:36px;left:370px;right:44px;display:flex;align-items:center;gap:12px;background:${cor};color:#fff;border-radius:14px;padding:14px 20px">${zap('#fff', 26)}<div><div class="caps" style="font-size:9px;letter-spacing:.2em;opacity:.85">Peça pelo WhatsApp</div><div style="font-size:21px;font-weight:800">${WHATS}</div></div><span style="flex:1"></span><span class="caps" style="font-size:10px">${INSTA}</span></div>`;
  const p1 = `<div class="pg" style="background:#fff;color:${C.tx}">${lateral(F_FATIAS.e, '50% 40%', 'Fatias<br>recheadas', 'Cardápio')}
    <div style="position:absolute;top:50px;left:370px;right:44px">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div style="background:${C.vi};color:#fff;border-radius:16px;padding:18px 20px"><div style="font-family:'Archivo Black';font-size:50px;line-height:1">${rs(FATIA.preco, .42)}</div><div style="font-size:12px;margin-top:4px">a fatia, qualquer recheio</div></div>
        <div style="background:${C.ou};color:${C.vi3};border-radius:16px;padding:18px 20px"><div style="font-family:'Archivo Black';font-size:50px;line-height:1">${rs(FATIA.especial, .42)}</div><div style="font-size:12px;margin-top:4px">a fatia de ${FATIA.espNomes}</div></div></div>
      <div class="caps" style="font-size:11px;letter-spacing:.28em;color:${C.vm};margin:30px 0 8px">8 sabores</div>
      ${SABORES.map((s, i) => `<div style="display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:1.5px solid #F1E6E2"><span style="width:34px;height:34px;border-radius:10px;background:${s.esp ? C.ou : C.rose};color:${C.vi};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px">${i + 1}</span><span style="font-size:20px;font-weight:700">${s.n}</span>${s.novo ? novo(C.vm, '#fff') : ''}<span style="flex:1"></span><span style="font-weight:800;font-size:16px;color:${C.vi}">${rs(s.esp ? FATIA.especial : FATIA.preco, .6)}</span></div>`).join('')}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px"><div style="height:170px;border-radius:16px;${bg(F_FATIAS.a)}"></div><div style="height:170px;border-radius:16px;${bg(F_FATIAS.b)}"></div></div>
      <div style="font-size:11px;opacity:.6;margin-top:10px">Sabores sujeitos à disponibilidade do dia.</div></div>${pe(C.vi)}</div>`;
  const p2 = `<div class="pg" style="background:#fff;color:${C.tx}">${lateral('ensaio/089.jpg', '50% 50%', 'Panetones<br>de Natal', 'Sob encomenda')}
    <div style="position:absolute;top:44px;left:370px;right:44px">
      ${PAN.map(p => `<div style="display:flex;gap:16px;align-items:center;padding:12px;margin-bottom:10px;background:${C.rose};border-radius:16px">
        <div style="width:92px;height:92px;border-radius:12px;flex:none;${bg(p.f, '50% 55%')}"></div>
        <div style="flex:1"><div style="font-size:19px;font-weight:800">${p.n} <span style="font-size:11px;font-weight:700;color:${C.vm}">${p.peso}</span></div><div style="font-size:11.5px;opacity:.75;margin:2px 0 4px">${p.d}</div>
          ${p.precos.length > 1 ? p.precos.map(([l, v]) => `<div style="font-size:12px;display:flex;gap:6px"><span>${l}</span><span style="flex:1;border-bottom:1px dotted rgba(0,0,0,.25);margin-bottom:4px"></span><b>${rs(v, .8)}</b></div>`).join('') : ''}</div>
        ${p.precos.length === 1 ? `<div style="font-family:'Archivo Black';font-size:26px;color:${C.vi}">${rs(p.precos[0][1], .45)}</div>` : ''}</div>`).join('')}
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:8px">${EXTRAS.map((e, i) => `<div style="background:${[C.vi, C.ou, C.ve][i]};color:${i === 1 ? C.vi3 : '#fff'};border-radius:14px;padding:14px;font-size:12px;font-weight:700;line-height:1.3">${e}</div>`).join('')}</div></div>${pe(C.vi)}</div>`;
  return p1 + p2;
}

// ---------- 4. Festivo: verde de Natal, vermelho e dourado, cartões ----------
function v4() {
  const neve = Array.from({ length: 46 }, (_, i) => { const x = (i * 137) % 794, y = (i * 271) % 1123, r = 2 + (i % 3); return `<span style="position:absolute;left:${x}px;top:${y}px;width:${r}px;height:${r}px;border-radius:50%;background:rgba(255,255,255,.22)"></span>`; }).join('');
  const cab = (t, s) => `<div style="position:absolute;top:44px;left:0;right:0;text-align:center;color:${C.cr}">${marca(C.ou, 30)}<div style="font-family:Caveat;font-size:40px;color:${C.ou};margin-top:16px;line-height:1">${s}</div><div class="pf" style="font-size:64px;font-weight:900;line-height:1">${t}</div></div>`;
  const pe = `<div style="position:absolute;bottom:0;left:0;right:0;height:74px;background:${C.vm};color:#fff;display:flex;align-items:center;justify-content:center;gap:16px;font-size:14px">${zap('#fff', 22)}<span>Encomendas pelo WhatsApp</span><b style="font-size:22px">${WHATS}</b><span style="opacity:.6">•</span><span class="caps" style="font-size:11px">${INSTA}</span></div>`;
  const p1 = `<div class="pg" style="background:${C.ve}">${neve}${cab('Fatias recheadas', 'um pedacinho do Natal')}
    <div style="position:absolute;top:246px;left:50px;right:50px;display:flex;gap:16px">
      ${[F_FATIAS.a, F_FATIAS.c, F_FATIAS.b].map((f, i) => `<div style="flex:1;height:290px;background:#fff;padding:8px 8px 30px;transform:rotate(${[-3, 2, -2][i]}deg);box-shadow:0 12px 24px rgba(0,0,0,.35)"><div style="width:100%;height:100%;${bg(f)}"></div></div>`).join('')}</div>
    <div style="position:absolute;top:600px;left:50px;right:50px;background:${C.cr};border-radius:22px;padding:24px 30px;color:${C.tx}">
      <div style="display:flex;gap:14px;margin-bottom:16px">
        <div style="flex:1;background:${C.vm};color:#fff;border-radius:14px;padding:10px 16px;display:flex;align-items:center;gap:12px"><span class="pf" style="font-size:44px;font-weight:900">${rs(FATIA.preco, .45)}</span><span style="font-size:12px;line-height:1.2">a fatia<br><b>qualquer recheio</b></span></div>
        <div style="flex:1;background:${C.ou};color:${C.vi3};border-radius:14px;padding:10px 16px;display:flex;align-items:center;gap:12px"><span class="pf" style="font-size:44px;font-weight:900">${rs(FATIA.especial, .45)}</span><span style="font-size:12px;line-height:1.2">a fatia de<br><b>${FATIA.espNomes}</b></span></div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:30px">
        ${SABORES.map(s => `<div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px dashed rgba(14,59,39,.3)"><span style="color:${s.esp ? C.ou2 : C.vm};font-size:14px">❄</span><span class="pf" style="font-size:20px;font-weight:700">${s.n}</span>${s.novo ? novo(C.ve, '#fff') : ''}</div>`).join('')}</div>
      <div style="font-size:11px;opacity:.6;margin-top:10px;text-align:center">Sabores sujeitos à disponibilidade do dia.</div></div>${pe}</div>`;
  const p2 = `<div class="pg" style="background:${C.ve}">${neve}${cab('Panetones', 'feitos para presentear')}
    <div style="position:absolute;top:246px;left:50px;right:50px;display:grid;grid-template-columns:1fr 1fr;gap:14px">
      ${PAN.map((p, i) => `<div style="background:${C.cr};border-radius:18px;overflow:hidden;display:flex;${i === 4 ? 'grid-column:1/3' : ''};color:${C.tx}">
        <div style="width:${i === 4 ? 260 : 130}px;flex:none;${bg(p.f, '50% 55%')}"></div>
        <div style="padding:20px 18px;flex:1"><div class="pf" style="font-size:22px;font-weight:900;line-height:1.05">${p.n}</div><div style="font-size:10.5px;color:${C.vm};font-weight:700;margin:3px 0" class="caps">${p.peso}</div><div style="font-size:11px;opacity:.75;line-height:1.3;margin-bottom:6px">${p.d}</div>
          ${p.precos.map(([l, v]) => `<div style="display:flex;align-items:baseline;gap:6px;font-size:10.5px"><span>${l}</span><span style="flex:1"></span><b class="pf" style="font-size:21px;color:${C.vm}">${rs(v, .5)}</b></div>`).join('')}</div></div>`).join('')}</div>
    <div style="position:absolute;bottom:100px;left:50px;right:50px;display:flex;gap:12px">${EXTRAS.map(e => `<div style="flex:1;border:1.5px solid ${C.ou};border-radius:14px;padding:12px;color:${C.cr};font-size:12px;line-height:1.3;text-align:center"><div style="color:${C.ou};font-size:18px">🎁</div>${e}</div>`).join('')}</div>${pe}</div>`;
  return p1 + p2;
}

// ---------- 5. Premium chocolate: escuro, dourado, foto recortada em arco ----------
function v5() {
  const cab = (n, t) => `<div style="position:absolute;top:56px;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center;color:${C.ou}"><div class="caps" style="font-size:10px;letter-spacing:.35em">${n}</div>${marca(C.ou, 24)}<div class="caps" style="font-size:10px;letter-spacing:.35em">${t}</div></div>`;
  const pe = `<div style="position:absolute;bottom:50px;left:64px;right:64px;border-top:1px solid rgba(232,207,149,.35);padding-top:16px">${contato(C.cr, C.ou)}</div>`;
  const p1 = `<div class="pg" style="background:${C.choc};color:${C.cr}">${cab('Cardápio', 'Fatias')}
    <div style="position:absolute;top:130px;left:64px;width:300px;height:430px;border-radius:150px 150px 0 0;${bg(F_FATIAS.d, '50% 50%')};border:1px solid ${C.ou2}"></div>
    <div style="position:absolute;top:150px;left:400px;right:64px"><div class="pf" style="font-size:62px;line-height:.95;font-weight:500">Fatias<br><i style="color:${C.ou}">recheadas</i></div>
      <div style="width:50px;height:2px;background:${C.ou};margin:22px 0"></div>
      <div style="font-size:13px;line-height:1.55;opacity:.85">Panetone recheado em fatias generosas, para provar um sabor ou vários.</div>
      <div style="display:flex;gap:26px;margin-top:28px"><div><div class="pf" style="font-size:46px;color:${C.ou};line-height:1">${rs(FATIA.preco, .4)}</div><div class="caps" style="font-size:9px;margin-top:6px;opacity:.8">qualquer recheio</div></div>
        <div><div class="pf" style="font-size:46px;color:${C.ou};line-height:1">${rs(FATIA.especial, .4)}</div><div class="caps" style="font-size:9px;margin-top:6px;opacity:.8">${FATIA.espNomes}</div></div></div></div>
    <div style="position:absolute;top:600px;left:64px;right:64px"><div class="caps" style="font-size:10px;letter-spacing:.35em;color:${C.ou};text-align:center;margin-bottom:10px">— Sabores —</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:50px">${SABORES.map(s => `<div style="display:flex;align-items:baseline;gap:8px;padding:11px 0;border-bottom:1px solid rgba(232,207,149,.18)"><span class="pf" style="font-size:21px">${s.n}</span>${s.novo ? novo(C.ou, C.choc) : ''}<span style="flex:1"></span><span class="pf" style="font-size:17px;color:${C.ou}">${s.esp ? FATIA.especial : FATIA.preco}</span></div>`).join('')}</div>
      <div style="font-size:10.5px;opacity:.55;margin-top:12px;text-align:center;font-style:italic">Valores em reais. Sabores sujeitos à disponibilidade do dia.</div></div>
    <div style="position:absolute;bottom:120px;left:64px;right:64px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${[F_FATIAS.a, F_FATIAS.c, F_FATIAS.b].map(f => `<div style="height:110px;${bg(f)};border:1px solid rgba(232,207,149,.4)"></div>`).join('')}</div>${pe}</div>`;
  const p2 = `<div class="pg" style="background:${C.choc};color:${C.cr}">${cab('Natal 2026', 'Panetones')}
    <div style="position:absolute;top:130px;left:0;right:0;text-align:center"><div class="pf" style="font-size:60px;font-weight:500;line-height:1">Panetones <i style="color:${C.ou}">artesanais</i></div><div class="caps" style="font-size:10px;letter-spacing:.35em;margin-top:12px;opacity:.7">Sob encomenda · embalagem de alto padrão</div></div>
    <div style="position:absolute;top:240px;left:64px;right:64px">
      ${PAN.map((p, i) => `<div style="display:flex;gap:22px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(232,207,149,.18);${i % 2 ? 'flex-direction:row-reverse;text-align:right' : ''}">
        <div style="width:100px;height:112px;flex:none;border-radius:50px 50px 0 0;${bg(p.f, '50% 55%')};border:1px solid ${C.ou2}"></div>
        <div style="flex:1"><div class="caps" style="font-size:9px;letter-spacing:.3em;color:${C.ou}">${p.peso}</div><div class="pf" style="font-size:28px;line-height:1.05;margin:4px 0">${p.n}</div><div style="font-size:12px;opacity:.7">${p.d}</div></div>
        <div style="${i % 2 ? 'text-align:left' : 'text-align:right'}">${p.precos.map(([l, v]) => `<div style="margin:3px 0">${l ? `<div style="font-size:10px;opacity:.7">${l}</div>` : ''}<span class="pf" style="font-size:28px;color:${C.ou}">${rs(v, .45)}</span></div>`).join('')}</div></div>`).join('')}</div>
    <div style="position:absolute;bottom:112px;left:64px;right:64px;display:flex;justify-content:space-between;gap:16px;text-align:center">${EXTRAS.map(e => `<div style="flex:1;font-size:11.5px;line-height:1.35;opacity:.9"><div style="color:${C.ou};font-size:14px;margin-bottom:4px">◆</div>${e}</div>`).join('')}</div>${pe}</div>`;
  return p1 + p2;
}

const V = [['classico-vinho', v1], ['editorial-creme', v2], ['moderno-blocos', v3], ['festivo-verde', v4], ['premium-chocolate', v5]];
const OUT = path.join(root, 'saida', 'cardapios-pdf'), BUILD = path.join(root, 'build', 'cardapios-pdf');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(BUILD, { recursive: true });
const so = process.argv[2];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
for (const [i, [nome, fn]] of V.entries()) {
  if (so && so !== String(i + 1)) continue;
  const id = `cardapio-0${i + 1}-${nome}`, arq = path.join(BUILD, id + '.html');
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn()}</body></html>`);
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const fora = await page.evaluate(() => [...document.querySelectorAll('.pg')].flatMap((pg, k) => { const R = pg.getBoundingClientRect(); return [...pg.querySelectorAll('*')].filter(e => !e.children.length && e.textContent.trim()).filter(e => { const r = e.getBoundingClientRect(); return r.bottom > R.bottom - 8 || r.right > R.right - 8 || r.left < R.left + 8; }).map(e => `p${k + 1}: ${e.textContent.trim().slice(0, 30)}`); }));
  if (fora.length) console.log('⚠', id, fora.join(' | '));
  await page.pdf({ path: path.join(OUT, id + '.pdf'), width: '210mm', height: '297mm', printBackground: true, pageRanges: '1-2' });
  const pgs = await page.locator('.pg').all();
  for (const [k, el] of pgs.entries()) await el.screenshot({ path: path.join(BUILD, `${id}-p${k + 1}.png`) });
  await page.close(); console.log('✓', id);
}
await browser.close();
