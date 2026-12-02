// Gran Dooces · Cardápio de Natal (panetones), em 3 estilos copiados das referências mais bem avaliadas do
// "Guia Natal" (pesquisa de 41 perfis): A = MA Doces (PDF 2:3, cores sólidas, título fino, seção vazada na vertical),
// B = Di Erica (stories 9:16, tudo bordô, Playfair, 1 panetone por tela com linha curva apontando o produto),
// C = Vera Mendes (9:16, foto em cima, painel creme com borda curva, frase em caixa alta sobre a foto).
// Fotos: fotos-natal/cardapio/*.jpg (fora do git). Conteúdo e preços: os enviados pela Gran Dooces em 02/12/2026.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-cardapio.mjs → saida/cardapio-natal/
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'cardapio-natal'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const F = n => `url(file://${path.join(root, 'fotos-natal', 'cardapio', n + '.jpg')})`;
const foto = (n, pos, css) => `<div style="position:absolute;${css};background:${F(n)} ${pos}/cover"></div>`;
const caps = (fam, px, cor, esp = .32, peso = 400) => `font-family:${fam};font-size:${px}px;letter-spacing:${esp}em;text-transform:uppercase;font-weight:${peso};color:${cor}`;

// ---------- conteúdo ----------
const WHATS = '(87) 99975-0430', INSTA = '@grandooces';
const URL_WA = 'https://wa.me/5587999750430?text=Ol%C3%A1!%20Quero%20encomendar%20panetones%20de%20Natal';
const RECHEIOS = ['Chocolate Nobre', 'Ninho', 'Nutella', 'Ovomaltine', 'Ninho com Nutella', 'Ferrero Rocher'];
const EMB = 'Valor inclui a embalagem de alto padrão';
const BRINDE = ['Compre um panetone e ganhe um', 'Mini Jesus'];
const DESC = '10% de desconto a partir de 10 unidades';
const BREVE = 'Em breve, tortas e outras delícias de Natal. Este é o nosso cardápio de panetones.';
const CARTA = ['Este é o nosso cardápio de panetones para o Natal: massa macia, recheio generoso e uma embalagem de alto padrão, pronta para presentear.', 'Escolha o seu, ou os de quem você ama.'];
const P = {
  choco: { nome: 'Chocotone Recheado', peso: '700 g', cob: 'Cobertura de chocolate', rech: RECHEIOS, precos: [['', 'R$ 119,99']], frase: 'Recheio até a última fatia' },
  dubai: { nome: 'Panetone Dubai', peso: '700 g', cob: 'Cobertura de chocolate com grãos de pistache', rech1: 'Recheio de pistache', precos: [['', 'R$ 129,99']], frase: 'Chocolate e pistache na mesma fatia' },
  pist: { nome: 'Panetone de Pistache', peso: '700 g', cob: 'Cobertura de pistache com grãos de pistache', rech1: 'Recheio de pistache', precos: [['', 'R$ 139,99']], frase: 'Para quem ama pistache' },
  mini: { nome: 'Mini Panetone', peso: '200 g', cob: 'Os mesmos recheios, em tamanho individual', rech: RECHEIOS, precos: [['', 'R$ 29,99'], ['Pistache', 'R$ 39,99']], frase: 'Um presente para cada pessoa' },
};

// QR do WhatsApp em SVG (matriz gerada pelo pacote qrcode do Python).
const MAT = JSON.parse(execFileSync('python3', ['-c', `import qrcode,json
q=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,border=0);q.add_data(${JSON.stringify(URL_WA)});q.make(fit=True)
print(json.dumps([[1 if c else 0 for c in r] for r in q.get_matrix()]))`]).toString());
const qr = (px, cor) => { const n = MAT.length; let d = ''; MAT.forEach((r, y) => r.forEach((c, x) => { if (c) d += `M${x} ${y}h1v1h-1z`; })); return `<svg viewBox="0 0 ${n} ${n}" width="${px}" height="${px}" shape-rendering="crispEdges" style="display:block"><path d="${d}" fill="${cor}"/></svg>`; };

// ======================= A · MA DOCES (PDF 2:3) =======================
function estiloA() {
  const W = 1080, H = 1620, V = '#1F3326', M = '#3F5A35', C = '#8E0E1C', O = '#E9DDB0', PA = '#EEE5D3';
  const sec = (bg, h) => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${bg};page-break-after:always">${h}</section>`;
  const it = (px, cor) => `font-family:'Cormorant Garamond';font-style:italic;font-size:${px}px;color:${cor}`;
  const vert = (t, cor, px = 150, max = 1500) => { px = Math.min(px, Math.floor(max / (t.length * .86))); return `<div style="position:absolute;right:56px;top:70px;writing-mode:vertical-rl;font-family:Montserrat;font-weight:200;font-size:${px}px;letter-spacing:.08em;line-height:1;color:transparent;-webkit-text-stroke:1.5px ${cor}">${t}</div>`; };
  const nota = `<div style="${caps('Montserrat', 13, 'rgba(233,221,176,.75)', .3)};margin-top:22px">${EMB}</div>`;
  const prod = (p, bg, f, pos, sect) => sec(bg, `${foto(f, pos, `left:0;right:0;top:0;height:1040px`)}${vert(sect, O, 104, 470).replace('top:70px', 'top:1090px')}
    <div style="position:absolute;left:90px;right:220px;top:1100px;display:flex;gap:30px"><div style="width:1px;background:${O};flex:none"></div><div>
      <div style="${caps('Montserrat', 20, O, .32, 500)}">✦ ${p.nome}</div>
      <div style="${it(34, PA)};margin-top:10px;line-height:1.2">${p.cob}${p.rech1 ? ' · ' + p.rech1.toLowerCase() : ''}</div>
      ${p.rech ? `<div style="${caps('Montserrat', 13, O, .32, 500)};margin-top:22px">Recheios</div><div style="${it(29, PA)};margin-top:6px;line-height:1.35">${p.rech.join(' · ')}</div>` : ''}
      <div style="display:flex;gap:40px;align-items:baseline;margin-top:24px">${p.precos.map(([s, v]) => `<div style="font-family:Montserrat;font-weight:300;font-size:40px;color:${O};letter-spacing:.04em">${s ? `<span style="${it(30, PA)}">${s} </span>` : ''}${v}</div>`).join('')}
        <div style="${caps('Montserrat', 16, O, .3)}">${p.peso}</div></div>${nota}</div></div>`);
  return { W, H, pags: [
    sec(V, `<div style="position:absolute;left:0;right:0;top:96px;text-align:center"><div style="${caps('Montserrat', 18, O, .6, 400)}">Gran Dooces</div>
      <div style="font-family:Montserrat;font-weight:200;font-size:128px;letter-spacing:.05em;color:${O};margin-top:34px;line-height:1">NATAL 2026</div>
      <div style="${caps('Montserrat', 17, O, .6)};margin-top:30px">Cardápio de panetones</div></div>
      ${foto('chocotone', 'center 62%', 'left:0;right:0;top:470px;bottom:0')}<div style="position:absolute;left:0;right:0;top:470px;height:1px;background:${O}"></div>`),
    sec(PA, `<div style="position:absolute;left:80px;width:400px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
      <div style="${caps('Montserrat', 14, M, .5, 500)}">Uma carta</div><div style="width:40px;height:1px;background:${M};margin:30px 0"></div>
      ${CARTA.map(l => `<p style="${it(38, V)};line-height:1.35;margin:0 0 26px">${l}</p>`).join('')}
      <div style="${it(56, C)};margin-top:20px">Gran Dooces</div></div>${foto('recheio-maos', 'center 60%', 'left:540px;right:0;top:0;bottom:0')}`),
    sec(C, `${foto('recheio-close', 'center 55%', 'left:0;top:0;bottom:0;width:820px')}${vert('PANETONES', O, 160)}`),
    prod(P.choco, C, 'chocotone-caixa', 'center 62%', 'CHOCOTONE'),
    prod(P.dubai, V, 'dubai', 'center 66%', 'DUBAI'),
    prod(P.pist, C, 'pistache', 'center 72%', 'PISTACHE'),
    prod(P.mini, V, 'mini', 'center 72%', 'MINI'),
    sec(C, `${foto('embalagem', 'center 25%', 'left:0;right:0;top:0;height:1040px')}${vert('PRESENTE', O, 104, 470).replace('top:70px', 'top:1090px')}
      <div style="position:absolute;left:90px;right:220px;top:1110px;display:flex;gap:30px"><div style="width:1px;background:${O};flex:none"></div><div>
      <div style="${caps('Montserrat', 20, O, .32, 500)}">✦ A embalagem</div>
      <div style="${it(36, PA)};margin-top:12px;line-height:1.25">Todos os valores incluem a embalagem de alto padrão, pronta para presentear.</div>
      <div style="font-family:Montserrat;font-weight:300;font-size:46px;color:${O};margin-top:30px">10% de desconto</div>
      <div style="${it(32, PA)}">a partir de 10 unidades</div></div></div>`),
    sec(V, `${foto('brinde', '30% 88%', 'left:0;right:0;top:0;height:1040px')}${vert('BRINDE', O, 104, 470).replace('top:70px', 'top:1090px')}
      <div style="position:absolute;left:90px;right:220px;top:1120px;display:flex;gap:30px"><div style="width:1px;background:${O};flex:none"></div><div>
      <div style="${caps('Montserrat', 20, O, .32, 500)}">✦ Brinde de Natal</div>
      <div style="${it(40, PA)};margin-top:16px">${BRINDE[0]}</div>
      <div style="font-family:Montserrat;font-weight:300;font-size:64px;letter-spacing:.04em;color:${O};margin-top:6px">${BRINDE[1]}</div></div></div>`),
    sec(V, `<div style="position:absolute;left:0;right:0;top:110px;text-align:center">
      <div style="font-family:Montserrat;font-weight:200;font-size:112px;letter-spacing:.06em;color:${O};line-height:1">ENCOMENDE</div>
      <div style="${it(40, PA)};margin-top:14px">aponte a câmera e fale com a gente no WhatsApp</div></div>
      <div style="position:absolute;left:330px;top:370px;width:420px;height:420px;background:${PA};padding:30px;outline:1px solid ${O};outline-offset:14px">${qr(360, V)}</div>
      <div style="position:absolute;left:0;right:0;top:860px;text-align:center">
        <div style="font-family:Montserrat;font-weight:300;font-size:40px;letter-spacing:.06em;color:${O}">${WHATS}</div>
        <div style="${it(46, PA)};margin-top:6px">${INSTA}</div>
        <div style="${caps('Montserrat', 15, O, .4)};margin-top:40px">${DESC}</div></div>
      <div style="position:absolute;left:140px;right:140px;top:1180px;border-top:1px solid ${O};padding-top:40px;text-align:center">
        <div style="${caps('Montserrat', 15, O, .5, 500)}">✦ Em breve</div><div style="${it(34, PA)};margin-top:14px;line-height:1.35">${BREVE}</div></div>
      <div style="position:absolute;left:0;right:0;bottom:70px;text-align:center;${caps('Montserrat', 13, 'rgba(233,221,176,.7)', .5)}">Gran Dooces · Natal 2026</div>`),
  ] };
}

// ======================= B · DI ERICA (stories 9:16) =======================
function estiloB() {
  const W = 1080, H = 1920, B1 = '#4A0F1A', CR = '#F3E6D3', OU = '#C9A27A';
  const fundo = 'radial-gradient(90% 60% at 50% 45%,#7A1E2C 0%,#5A1420 55%,#3E0C15 100%)';
  const sec = (bg, h) => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${bg};page-break-after:always">${h}</section>`;
  const sobre = t => `<div style="${caps('Montserrat', 17, OU, .5, 400)}">${t}</div>`;
  const veu = `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${B1}F2 0%,${B1}B0 20%,${B1}00 38%,${B1}00 70%,${B1}E6 86%,${B1} 100%)"></div>`;
  const curva = ([x1, y1], [x2, y2]) => `<svg style="position:absolute;inset:0" width="${W}" height="${H}"><path d="M${x1} ${y1} C ${x1 + 10} ${(y1 + y2) / 2 + 60}, ${x2 - 160} ${y2 - 20}, ${x2} ${y2}" fill="none" stroke="${CR}" stroke-width="1.4" opacity=".85"/><circle cx="${x2}" cy="${y2}" r="5" fill="${CR}"/></svg>`;
  const prod = (p, f, pos, alvo, extra = '') => sec(B1, `${foto(f, pos, 'inset:0')}${veu}
    <div style="position:absolute;left:90px;right:90px;top:150px">${sobre('Natal 2026 · Gran Dooces')}
      <div style="font-family:'Playfair Display';font-size:84px;line-height:1.02;color:${CR};margin-top:22px">${p.nome}</div>
      <div style="font-family:Montserrat;font-weight:300;font-size:27px;line-height:1.45;color:${CR};margin-top:18px">${p.cob}${p.rech1 ? `<br><i>${p.rech1.toLowerCase()}</i>` : ''}${extra}</div></div>
    ${curva([120, p.rech1 ? 500 : 470], alvo)}
    <div style="position:absolute;left:0;right:0;bottom:120px;text-align:center">
      <div style="display:flex;justify-content:center;gap:60px;align-items:baseline">${p.precos.map(([s, v]) => `<div>${s ? `<span style="font-family:'Playfair Display';font-style:italic;font-size:40px;color:${CR}">${s} </span>` : ''}<span style="font-family:'Playfair Display';font-size:64px;color:${CR}">${v}</span></div>`).join('')}</div>
      <div style="${caps('Montserrat', 16, OU, .4)};margin-top:16px">${p.peso} · ${EMB}</div></div>`);
  const tile = (n, pos, x, y, z) => `<div style="position:absolute;left:${x}px;top:${y}px;width:330px;height:470px;border-radius:165px 165px 6px 6px;background:${F(n)} ${pos}/cover;box-shadow:0 24px 50px rgba(0,0,0,.45);z-index:${z}"></div>`;
  return { W, H, pags: [
    sec(fundo, `${tile('chocotone', 'center 62%', 50, 260, 1)}${tile('dubai', 'center 66%', 270, 420, 2)}${tile('pistache', 'center 70%', 490, 580, 3)}${tile('mini', 'center 72%', 700, 740, 4)}
      <div style="position:absolute;left:90px;bottom:200px">${sobre('Seleção de panetones')}
        <div style="font-family:'Playfair Display';font-size:230px;line-height:.9;color:${CR};margin-top:20px">NATAL</div>
        <div style="${caps('Montserrat', 18, CR, .5, 300)};margin-top:26px">Gran Dooces · 2026</div></div>`),
    sec(fundo, `<div style="position:absolute;left:120px;right:120px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
      ${sobre('Cardápio de Natal')}<div style="width:50px;height:1px;background:${OU};margin:40px 0"></div>
      ${CARTA.map(l => `<p style="font-family:'Playfair Display';font-style:italic;font-size:50px;line-height:1.4;color:${CR};margin:0 0 36px">${l}</p>`).join('')}
      <div style="${caps('Montserrat', 17, OU, .5)};margin-top:30px">Gran Dooces</div></div>`),
    prod(P.choco, 'chocotone', 'center 60%', [430, 860], '<br><i>em seis recheios</i>'),
    sec(B1, `${foto('recheio-close', 'center 50%', 'inset:0')}<div style="position:absolute;inset:0;background:linear-gradient(180deg,${B1}00 30%,${B1}D9 58%,${B1} 72%)"></div>
      <div style="position:absolute;left:90px;right:90px;bottom:140px">${sobre('Chocotone recheado · 700 g')}
        <div style="font-family:'Playfair Display';font-size:84px;color:${CR};margin-top:18px">Os recheios</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 40px;margin-top:30px">${RECHEIOS.map(r => `<div style="font-family:'Playfair Display';font-style:italic;font-size:40px;color:${CR};padding:10px 0;border-bottom:1px solid rgba(201,162,122,.35)">${r}</div>`).join('')}</div>
        <div style="${caps('Montserrat', 16, OU, .4)};margin-top:34px">R$ 119,99 · ${EMB}</div></div>`),
    prod(P.dubai, 'dubai', 'center 62%', [430, 880]),
    prod(P.pist, 'pistache', 'center 66%', [400, 840]),
    prod(P.mini, 'mini', '25% 66%', [300, 960], '<br><i>Chocolate Nobre, Ninho, Nutella, Ovomaltine, Ninho com Nutella e Ferrero Rocher</i>'),
    sec(B1, `${foto('embalagem', 'center 30%', 'inset:0')}<div style="position:absolute;inset:0;background:linear-gradient(180deg,${B1}00 35%,${B1}E0 62%,${B1} 75%)"></div>
      <div style="position:absolute;left:90px;right:90px;bottom:150px">${sobre('Para presentear')}
        <div style="font-family:'Playfair Display';font-size:84px;color:${CR};margin-top:18px">A embalagem</div>
        <div style="font-family:Montserrat;font-weight:300;font-size:32px;line-height:1.45;color:${CR};margin-top:20px">Todos os valores incluem a <i>embalagem de alto padrão</i>, pronta para presentear.</div>
        <div style="height:1px;background:${OU};margin:44px 0"></div>
        <div style="font-family:'Playfair Display';font-size:64px;color:${CR}">10% de desconto</div>
        <div style="font-family:'Playfair Display';font-style:italic;font-size:40px;color:${CR}">a partir de 10 unidades</div></div>`),
    sec(B1, `${foto('brinde', 'center 58%', 'inset:0')}${veu}
      <div style="position:absolute;left:90px;right:90px;top:150px">${sobre('Brinde de Natal')}
        <div style="font-family:'Playfair Display';font-size:84px;line-height:1.02;color:${CR};margin-top:22px">Ganhe de brinde</div>
        <div style="font-family:Montserrat;font-weight:300;font-size:30px;line-height:1.45;color:${CR};margin-top:18px">${BRINDE[0]} <i>${BRINDE[1]}</i></div></div>
      ${curva([120, 470], [440, 1130])}
      <div style="position:absolute;left:0;right:0;bottom:120px;text-align:center"><div style="font-family:'Playfair Display';font-style:italic;font-size:76px;color:${CR}">${BRINDE[1]}</div>
        <div style="${caps('Montserrat', 16, OU, .4)};margin-top:12px">Na compra de um panetone</div></div>`),
    sec(fundo, `<div style="position:absolute;left:0;right:0;top:170px;text-align:center">${sobre('Gran Dooces · Natal 2026')}
      <div style="font-family:'Playfair Display';font-size:130px;color:${CR};margin-top:24px;line-height:1">Encomende</div>
      <div style="font-family:Montserrat;font-weight:300;font-size:28px;color:${CR};margin-top:20px">aponte a câmera para falar no <i>WhatsApp</i></div></div>
      <div style="position:absolute;left:290px;top:560px;width:500px;height:500px;background:${CR};padding:40px;border-radius:8px;box-shadow:0 30px 70px rgba(0,0,0,.4)">${qr(420, '#4A0F1A')}</div>
      <div style="position:absolute;left:0;right:0;top:1130px;text-align:center">
        <div style="font-family:'Playfair Display';font-size:54px;color:${CR}">${WHATS}</div>
        <div style="font-family:'Playfair Display';font-style:italic;font-size:48px;color:${OU};margin-top:6px">${INSTA}</div>
        <div style="${caps('Montserrat', 17, OU, .4)};margin-top:44px">${DESC}</div></div>
      <div style="position:absolute;left:150px;right:150px;bottom:170px;text-align:center;border-top:1px solid rgba(201,162,122,.5);padding-top:44px">
        ${sobre('Em breve')}<div style="font-family:'Playfair Display';font-style:italic;font-size:38px;line-height:1.4;color:${CR};margin-top:16px">${BREVE}</div></div>`),
  ] };
}

// ======================= C · VERA MENDES (9:16) =======================
function estiloC() {
  const W = 1080, H = 1920, AM = '#3B2A2A', VR = '#A3121E', PC = '#EFE6D6', VE = '#2F3B2A', DO = '#C8A46A';
  const sec = (bg, h) => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${bg};page-break-after:always">${h}</section>`;
  const cg = (px, cor, ital) => `font-family:'Cormorant Garamond';font-size:${px}px;color:${cor};${ital ? 'font-style:italic;' : ''}`;
  const frase = t => `<div style="position:absolute;inset:0 0 auto 0;height:380px;background:linear-gradient(180deg,rgba(30,10,10,.55),rgba(30,10,10,0))"></div>
    <div style="position:absolute;left:80px;right:80px;top:120px;text-align:center;${caps('Montserrat', 24, '#FFF8EF', .42, 500)};line-height:1.6">${t}</div>`;
  const painel = (top, inner) => `<div style="position:absolute;left:0;right:0;top:${top}px;bottom:0;background:${PC};border-radius:50% 50% 0 0 / 130px 130px 0 0">
    <div style="position:absolute;left:34px;right:34px;top:26px;height:300px;border:1px solid ${DO};border-bottom:none;border-radius:50% 50% 0 0 / 112px 112px 0 0;-webkit-mask:linear-gradient(#000 40%,transparent)"></div>${inner}</div>`;
  const nota = `<div style="${caps('Montserrat', 13, DO, .36, 500)};margin-top:26px">${EMB}</div>`;
  const prod = (p, f, pos) => sec(PC, `${foto(f, pos, 'left:0;right:0;top:0;height:1330px')}${frase(p.frase)}${painel(1210, `<div style="text-align:center;padding:120px 80px 0">
      <div style="${cg(94, VE)};line-height:1">${p.nome}</div>
      <div style="${cg(40, AM, 1)};margin-top:14px">${p.cob}${p.rech1 ? ',<br>' + p.rech1.toLowerCase() : ''}</div>
      <div style="${caps('Montserrat', 15, VE, .42, 500)};margin-top:22px">${p.peso}${p.rech ? ' · Recheios' : ''}</div>
      ${p.rech ? `<div style="${cg(34, AM, 1)};margin-top:12px;line-height:1.4">${p.rech.join(' · ')}</div>` : ''}
      <div style="display:flex;justify-content:center;gap:50px;margin-top:30px">${p.precos.map(([s, v]) => `<div style="${caps('Montserrat', 34, VR, .12, 500)}">${s ? `<span style="${cg(32, VR, 1)};text-transform:none;letter-spacing:0">${s} </span>` : ''}${v}</div>`).join('')}</div>${nota}</div>`)}`);
  const arco = t => `<svg width="700" height="180" viewBox="0 0 700 180" style="display:block;margin:0 auto"><defs><path id="arc" d="M60 170 A 330 260 0 0 1 640 170"/></defs><text style="font-family:Montserrat;font-weight:500;font-size:22px;letter-spacing:9px;fill:${VR}" text-anchor="middle"><textPath href="#arc" startOffset="50%">${t}</textPath></text></svg>`;
  return { W, H, pags: [
    sec(PC, `${foto('pistache', 'center 70%', 'left:0;right:0;top:0;height:1330px')}${painel(1190, `<div style="text-align:center;padding-top:40px">${arco('CARDÁPIO DE NATAL · 2026')}
      <div style="${cg(78, VR, 1)};margin-top:-70px">Gran Dooces</div><div style="${cg(190, VE)};line-height:1;margin-top:10px">Natal</div>
      <div style="${caps('Montserrat', 18, VE, .55, 500)};margin-top:20px">Panetones</div></div>`)}`),
    sec(PC, `<div style="position:absolute;inset:60px;border:1px solid ${DO}"></div><div style="position:absolute;inset:74px;border:1px solid ${DO}"></div>
      <div style="position:absolute;left:150px;right:150px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;text-align:center">
      <div style="${caps('Montserrat', 16, VR, .5, 500)}">Uma carta</div>
      ${CARTA.map(l => `<p style="${cg(50, VE)};line-height:1.4;margin:44px 0 0">${l}</p>`).join('')}
      <div style="${cg(60, VR, 1)};margin-top:60px">Gran Dooces</div></div>`),
    prod(P.choco, 'chocotone', 'center 58%'),
    sec(PC, `${foto('recheio-close', 'center 55%', 'left:0;right:0;top:0;height:1330px')}${frase('O recheio')}${painel(1210, `<div style="text-align:center;padding:120px 90px 0">
      <div style="${cg(84, VE)}">Seis recheios</div><div style="${caps('Montserrat', 15, VE, .42, 500)};margin-top:12px">Chocotone e mini panetone</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 40px;margin-top:30px">${RECHEIOS.map(r => `<div style="${cg(38, AM, 1)};padding:10px 0;border-bottom:1px solid rgba(200,164,106,.5)">${r}</div>`).join('')}</div></div>`)}`),
    prod(P.dubai, 'dubai', 'center 62%'),
    prod(P.pist, 'pistache-close', 'center 45%'),
    prod(P.mini, 'mini-caixa', 'center 55%'),
    sec(PC, `${foto('embalagem', 'center 28%', 'left:0;right:0;top:0;height:1330px')}${frase('Pronto para presentear')}${painel(1210, `<div style="text-align:center;padding:120px 90px 0">
      <div style="${cg(84, VE)}">A embalagem</div><div style="${cg(38, AM, 1)};margin-top:16px;line-height:1.35">Todos os valores incluem a embalagem de alto padrão.</div>
      <div style="width:60px;height:1px;background:${DO};margin:40px auto"></div>
      <div style="${caps('Montserrat', 34, VR, .12, 500)}">10% de desconto</div><div style="${cg(38, AM, 1)};margin-top:8px">a partir de 10 unidades</div></div>`)}`),
    sec(PC, `${foto('brinde', '30% 74%', 'left:0;right:0;top:0;height:1330px')}${frase('Brinde de Natal')}${painel(1210, `<div style="text-align:center;padding:120px 90px 0">
      <div style="${caps('Montserrat', 15, VE, .42, 500)}">Ganhe de brinde</div><div style="${cg(100, VE)};margin-top:10px;line-height:1">${BRINDE[1]}</div>
      <div style="${cg(40, AM, 1)};margin-top:18px">${BRINDE[0]} ${BRINDE[1]}.</div></div>`)}`),
    sec(PC, `${foto('mini-caixa', 'center 40%', 'left:0;right:0;top:0;height:760px')}${painel(640, `<div style="text-align:center;padding-top:110px">
      <div style="${cg(100, VE)}">Encomende</div><div style="${cg(36, AM, 1)}">aponte a câmera e fale no WhatsApp</div>
      <div style="width:400px;height:400px;margin:40px auto 0;padding:24px;border:1px solid ${DO};background:#FBF7F0">${qr(350, VE)}</div>
      <div style="${caps('Montserrat', 30, VR, .1, 500)};margin-top:36px">${WHATS}</div><div style="${cg(46, VE, 1)};margin-top:4px">${INSTA}</div>
      <div style="${caps('Montserrat', 14, VE, .4, 500)};margin-top:30px">${DESC}</div>
      <div style="width:60px;height:1px;background:${DO};margin:36px auto"></div>
      <div style="${cg(34, AM, 1)};padding:0 120px;line-height:1.35">${BREVE}</div></div>`)}`),
  ] };
}

const FONTES = 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,200;0,300;0,400;0,500;1,300&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Playfair+Display:ital,wght@0,400;1,400&display=swap';
const EST = { 'A-estilo-ma-doces': estiloA, 'B-estilo-di-erica': estiloB, 'C-estilo-vera-mendes': estiloC };
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
for (const [id, fn] of Object.entries(EST)) {
  const { W, H, pags } = fn();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const arq = path.join(root, 'build', `cardapio-${id}.html`);
  fs.writeFileSync(arq, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}@page{size:${W}px ${H}px;margin:0}body{-webkit-font-smoothing:antialiased}</style></head><body>${pags.join('')}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(OUT, `Gran-Dooces-Cardapio-Natal-${id}.pdf`), width: W + 'px', height: H + 'px', printBackground: true });
  const dir = path.join(OUT, id); fs.mkdirSync(dir);
  for (const [i, el] of (await page.$$('section')).entries()) await el.screenshot({ path: path.join(dir, String(i + 1).padStart(2, '0') + '.png') });
  await page.close();
  console.log('✓', id, pags.length, 'páginas');
}
await browser.close();
