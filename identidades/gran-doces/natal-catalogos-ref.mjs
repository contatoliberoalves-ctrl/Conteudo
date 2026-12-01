// Gran Dooces · catálogos de Natal refeitos a partir de referências de confeitarias de luxo
// (catálogos de Natal da Pierre Hermé, Ladurée, Fortnum & Mason; latas de panetone premium; editoriais italianos).
// 5 direções, 6 páginas cada (1080×1350), com recortes fechados das fotos reais (fotos-natal/*-close.jpg, fora do git).
// Preços: sugestão (troque em PROD). Uso: CHROMIUM_PATH=... RENDER_PROXY=$HTTPS_PROXY node natal-catalogos-ref.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'catalogos-ref'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const F = n => `url(file://${path.join(root, 'fotos-natal', n + '.jpg')})`;
const W = 1080, H = 1350;
const FONTES = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital@0;1&family=Cinzel:wght@400;500&display=swap';

const PROD = {
  choco: { nome: 'Chocotone recheado', peso: '700 g', desc: 'Cobertura de chocolate', foto: 'pan-chocolate-caixa-close', op: [['Chocolate Nobre', 'R$ 119'], ['Brigadeiro de Ninho', 'R$ 119'], ['Nutella', 'R$ 139']] },
  dubai: { nome: 'Panetone Dubai', peso: '700 g', desc: 'Cobertura de chocolate com grãos', foto: 'pan-chocolate-urso-close', op: [['Unidade', 'R$ 169']] },
};
const sec = (bg, html) => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${bg};page-break-after:always">${html}</section>`;
const img = (foto, css) => `<div style="position:absolute;${css};background:${F(foto)} center/cover"></div>`;
const caps = (fam, px, cor, esp = .32, peso = 400) => `font-family:${fam};font-size:${px}px;letter-spacing:${esp}em;text-transform:uppercase;font-weight:${peso};color:${cor}`;
const lista = (op, fam, px, cor, corP, linha) => op.map(([n, v]) => `<div style="display:flex;justify-content:space-between;align-items:baseline;padding:12px 0;border-bottom:1px solid ${linha}"><span style="font-family:${fam};font-size:${px}px;color:${cor}">${n}</span><span style="font-family:Jost;font-size:${px * .8}px;color:${corP};letter-spacing:.04em">${v}</span></div>`).join('');

// 1 · MAISON — catálogo de casa francesa (à la Pierre Hermé): branco, produto pequeno no centro, versaletes finos.
function maison() {
  const T = { bg: '#FFFFFF', tx: '#1E1A18', sub: '#9A918A', cor: '#7A1424' };
  const topo = (n, cor = T.sub) => `<div style="position:absolute;top:56px;left:80px;right:80px;display:flex;justify-content:space-between;${caps('Jost', 13, cor, .4)}"><span>Gran Dooces</span><span>Noël 2026</span><span>${n}</span></div>`;
  const prodPg = (p, n) => sec(T.bg, `${topo(n)}${img(p.foto, 'left:290px;top:190px;width:500px;height:590px')}
    <div style="position:absolute;left:0;right:0;top:830px;text-align:center"><div style="${caps('Jost', 15, T.cor, .45)}">${p.peso}</div>
      <div style="${caps('Jost', 34, T.tx, .22, 300)};margin-top:16px">${p.nome}</div>
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:30px;color:${T.sub};margin-top:6px">${p.desc}</div>
      <div style="width:330px;margin:30px auto 0">${lista(p.op, "'Cormorant Garamond'", 28, T.tx, T.tx, '#EAE5E0')}</div></div>`);
  return [
    sec(T.cor, `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff">
      <div style="${caps('Jost', 16, '#E8C9CF', .6)}">Gran Dooces</div><div style="${caps('Jost', 64, '#fff', .3, 300)};margin-top:40px">Collection<br>de Noël</div>
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:36px;color:#F3DCE0;margin-top:30px">Natal 2026</div></div>`),
    sec(T.bg, `${topo('01')}${img('recheio-close', 'left:80px;right:80px;top:160px;height:760px')}
      <div style="position:absolute;left:80px;right:80px;top:980px;display:grid;grid-template-columns:1fr 1fr;gap:60px">
        <div style="${caps('Jost', 26, T.tx, .22, 300)}">A coleção</div>
        <div style="font-family:'Cormorant Garamond';font-size:30px;line-height:1.45;color:${T.tx}">Panetones artesanais para a mesa de Natal e para presentear quem você ama.</div></div>`),
    prodPg(PROD.choco, '02'), prodPg(PROD.dubai, '03'),
    sec('#F6F2EE', `${topo('04')}${img('mini-caixa-close', 'left:300px;top:190px;width:480px;height:540px')}
      <div style="position:absolute;left:0;right:0;top:800px;text-align:center"><div style="${caps('Jost', 30, T.tx, .22, 300)}">Pour offrir</div>
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:32px;color:${T.sub};margin-top:10px">Na caixa de Natal, pronto para presentear.</div></div>`),
    sec(T.bg, `${topo('05')}<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
      <div style="${caps('Jost', 30, T.tx, .22, 300)}">Commandes</div><div style="width:40px;height:1px;background:${T.cor};margin:34px auto"></div>
      ${['Escolha o produto e o recheio.', 'Chame no direct ou no WhatsApp.', 'Combinamos a retirada ou a entrega.'].map(l => `<div style="font-family:'Cormorant Garamond';font-size:34px;line-height:1.7;color:${T.tx}">${l}</div>`).join('')}
      <div style="${caps('Jost', 13, T.cor, .4)};margin-top:60px">Quantidades limitadas</div></div>`),
  ];
}

// 2 · SALON — verde-pistache pálido e dourado fino, molduras ovais (à la Ladurée).
function salon() {
  const T = { bg: '#E3EBDA', card: '#FBF8F1', tx: '#3B3A2E', sub: '#7D8070', ouro: '#B39456' };
  const moldura = (inner) => `<div style="position:absolute;inset:70px;background:${T.card};outline:1px solid ${T.ouro};outline-offset:-18px;box-shadow:inset 0 0 0 24px ${T.card},inset 0 0 0 25px ${T.ouro}">${inner}</div>`;
  const oval = (foto, w, h, top) => `<div style="position:absolute;left:50%;transform:translateX(-50%);top:${top}px;width:${w}px;height:${h}px;border-radius:50%;padding:10px;border:1px solid ${T.ouro}"><div style="width:100%;height:100%;border-radius:50%;background:${F(foto)} center/cover"></div></div>`;
  const orn = `<div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:22px 0"><span style="width:70px;height:1px;background:${T.ouro}"></span><span style="width:7px;height:7px;transform:rotate(45deg);border:1px solid ${T.ouro}"></span><span style="width:70px;height:1px;background:${T.ouro}"></span></div>`;
  const prodPg = p => sec(T.bg, moldura(`${oval(p.foto, 520, 600, 70)}<div style="position:absolute;left:90px;right:90px;top:720px;text-align:center">
      <div style="font-family:'Bodoni Moda';font-style:italic;font-size:62px;color:${T.tx}">${p.nome}</div>
      <div style="${caps('Jost', 15, T.ouro, .36)};margin-top:8px">${p.peso} · ${p.desc}</div>${orn}
      <div style="width:520px;margin:0 auto">${lista(p.op, "'Bodoni Moda'", 28, T.tx, T.ouro, '#E6DFC9')}</div></div>`));
  return [
    sec(T.bg, moldura(`${oval('pan-pistache-close', 560, 660, 110)}<div style="position:absolute;left:0;right:0;top:830px;text-align:center">
      <div style="${caps('Jost', 16, T.ouro, .5)}">Gran Dooces</div><div style="font-family:'Bodoni Moda';font-style:italic;font-size:92px;color:${T.tx};margin-top:12px">Noël</div>
      ${orn}<div style="${caps('Jost', 15, T.sub, .36)}">Coleção de Natal 2026</div></div>`)),
    sec(T.bg, moldura(`<div style="position:absolute;left:110px;right:110px;top:150px;text-align:center"><div style="font-family:'Bodoni Moda';font-style:italic;font-size:64px;color:${T.tx}">A coleção</div>${orn}
      <div style="font-family:'Bodoni Moda';font-size:30px;line-height:1.6;color:${T.sub}">Panetones artesanais para a mesa de Natal<br>e para presentear quem você ama.</div></div>${oval('recheio-close', 560, 560, 520)}`)),
    prodPg(PROD.choco), prodPg(PROD.dubai),
    sec(T.bg, moldura(`${oval('mini-caixa-close', 520, 600, 90)}<div style="position:absolute;left:0;right:0;top:760px;text-align:center"><div style="font-family:'Bodoni Moda';font-style:italic;font-size:62px;color:${T.tx}">Para presentear</div>${orn}
      <div style="${caps('Jost', 15, T.sub, .36)}">Na caixa de Natal</div></div>`)),
    sec(T.bg, moldura(`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
      <div style="font-family:'Bodoni Moda';font-style:italic;font-size:72px;color:${T.tx}">Encomendas</div>${orn}
      ${['Escolha o produto e o recheio.', 'Chame no direct ou no WhatsApp.', 'Combinamos a retirada ou a entrega.'].map(l => `<div style="font-family:'Bodoni Moda';font-size:30px;line-height:1.8;color:${T.sub}">${l}</div>`).join('')}
      <div style="${caps('Jost', 14, T.ouro, .4)};margin-top:50px">Quantidades limitadas · Gran Dooces</div></div>`)),
  ];
}

// 3 · EMPÓRIO — catálogo britânico de casa tradicional (à la Fortnum & Mason): verde-água e azul-marinho, cabeçalho de jornal, Caslon.
function emporio() {
  const T = { bg: '#F5F0E4', agua: '#9FCFC0', navy: '#1C2B48', tx: '#1C2B48', sub: '#5E6B7A' };
  const cabec = n => `<div style="position:absolute;top:60px;left:80px;right:80px;border-top:3px solid ${T.navy};border-bottom:1px solid ${T.navy};padding:12px 0;display:flex;justify-content:space-between;${caps("'Libre Caslon Text'", 14, T.navy, .24)}"><span>Gran Dooces</span><span>The Christmas Catalogue</span><span>Nº ${n}</span></div>`;
  const prodPg = (p, n) => sec(T.bg, `${cabec(n)}${img(p.foto, 'left:80px;top:150px;width:520px;height:640px')}
    <div style="position:absolute;left:640px;right:80px;top:150px;height:640px;display:flex;flex-direction:column;justify-content:flex-end">
      <div style="${caps('Jost', 14, T.sub, .3)}">${p.peso}</div><div style="font-family:'Libre Caslon Display';font-size:64px;line-height:1.02;color:${T.navy};margin-top:12px">${p.nome}</div>
      <div style="font-family:'Libre Caslon Text';font-style:italic;font-size:24px;color:${T.sub};margin-top:14px">${p.desc}.</div></div>
    <div style="position:absolute;left:80px;right:80px;top:850px;background:${T.agua};padding:36px 44px"><div style="${caps('Jost', 14, T.navy, .3, 500)};margin-bottom:10px">${p.op.length > 1 ? 'Escolha o recheio' : 'Preço'}</div>${lista(p.op, "'Libre Caslon Text'", 30, T.navy, T.navy, 'rgba(28,43,72,.25)')}</div>`);
  return [
    sec(T.agua, `<div style="position:absolute;inset:50px;border:2px solid ${T.navy}"></div><div style="position:absolute;inset:62px;border:1px solid ${T.navy}"></div>
      <div style="position:absolute;left:0;right:0;top:140px;text-align:center"><div style="${caps("'Libre Caslon Text'", 18, T.navy, .4)}">Gran Dooces</div>
        <div style="font-family:'Libre Caslon Display';font-size:110px;line-height:.95;color:${T.navy};margin-top:30px">Christmas</div><div style="font-family:'Libre Caslon Text';font-style:italic;font-size:44px;color:${T.navy};margin-top:8px">Catalogue · 2026</div></div>
      ${img('pan-chocolate-urso-close', 'left:250px;width:580px;top:520px;height:620px;border:10px solid #F5F0E4')}`),
    sec(T.bg, `${cabec('1')}<div style="position:absolute;left:80px;right:80px;top:170px"><div style="font-family:'Libre Caslon Display';font-size:84px;color:${T.navy};line-height:1">A coleção de Natal</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:50px;margin-top:40px;font-family:'Libre Caslon Text';font-size:24px;line-height:1.6;color:${T.tx}">
        <p style="margin:0"><span style="float:left;font-family:'Libre Caslon Display';font-size:92px;line-height:.8;margin:6px 10px 0 0">P</span>anetones artesanais para a mesa de Natal e para presentear quem você ama.</p>
        <p style="margin:0;font-style:italic;color:${T.sub}">Dois sabores nesta edição: o Chocotone recheado, em três recheios, e o Panetone Dubai.</p></div></div>
      ${img('recheio-close', 'left:80px;right:80px;top:560px;height:640px')}<div style="position:absolute;left:80px;top:1215px;font-family:'Libre Caslon Text';font-style:italic;font-size:20px;color:${T.sub}">O recheio, até o fim.</div>`),
    prodPg(PROD.choco, '2'), prodPg(PROD.dubai, '3'),
    sec(T.bg, `${cabec('4')}${img('mini-caixa-close', 'left:80px;right:80px;top:150px;height:820px')}
      <div style="position:absolute;left:80px;right:80px;top:1010px;display:flex;justify-content:space-between;align-items:flex-end"><div style="font-family:'Libre Caslon Display';font-size:72px;color:${T.navy};line-height:1">Para presentear</div>
      <div style="font-family:'Libre Caslon Text';font-style:italic;font-size:24px;color:${T.sub}">Na caixa de Natal.</div></div>`),
    sec(T.navy, `<div style="position:absolute;inset:50px;border:1px solid ${T.agua}"></div><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#F5F0E4">
      <div style="${caps("'Libre Caslon Text'", 16, T.agua, .4)}">Gran Dooces</div><div style="font-family:'Libre Caslon Display';font-size:88px;margin:26px 0 34px">Como encomendar</div>
      ${['Escolha o produto e o recheio.', 'Chame no direct ou no WhatsApp.', 'Combinamos a retirada ou a entrega.'].map(l => `<div style="font-family:'Libre Caslon Text';font-style:italic;font-size:30px;line-height:1.8">${l}</div>`).join('')}</div>`),
  ];
}

// 4 · LATA — como a lata de um panetone premium: bordô com pontinhos de neve, rótulo redondo dourado, Cinzel.
function lata() {
  const T = { bg: '#4A0D17', ouro: '#D4B06A', cr: '#F3E6D3' };
  const neve = `<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(243,230,211,.16) 1.6px,transparent 1.8px);background-size:38px 38px"></div>`;
  const rotulo = (foto, d, top) => `<div style="position:absolute;left:50%;transform:translateX(-50%);top:${top}px;width:${d}px;height:${d}px;border-radius:50%;border:2px solid ${T.ouro};padding:14px"><div style="width:100%;height:100%;border-radius:50%;border:1px solid ${T.ouro};padding:10px"><div style="width:100%;height:100%;border-radius:50%;background:${F(foto)} center/cover"></div></div></div>`;
  const prodPg = p => sec(T.bg, `${neve}${rotulo(p.foto, 600, 100)}<div style="position:absolute;left:0;right:0;top:760px;text-align:center">
      <div style="${caps('Cinzel', 50, T.cr, .12)}">${p.nome}</div><div style="${caps('Jost', 15, T.ouro, .4)};margin-top:12px">${p.peso} · ${p.desc}</div>
      <div style="width:560px;margin:34px auto 0">${lista(p.op, "'Cormorant Garamond'", 34, T.cr, T.ouro, 'rgba(212,176,106,.3)')}</div></div>`);
  return [
    sec(T.bg, `${neve}${rotulo('pan-pistache-close', 700, 130)}<div style="position:absolute;left:0;right:0;top:900px;text-align:center">
      <div style="${caps('Cinzel', 76, T.ouro, .14)}">Gran Dooces</div><div style="font-family:'Cormorant Garamond';font-style:italic;font-size:44px;color:${T.cr};margin-top:12px">Panetones de Natal · 2026</div></div>`),
    sec(T.bg, `${neve}<div style="position:absolute;left:0;right:0;top:170px;text-align:center"><div style="${caps('Cinzel', 46, T.ouro, .14)}">A coleção</div>
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:36px;line-height:1.5;color:${T.cr};margin-top:22px">Panetones artesanais para a mesa de Natal<br>e para presentear quem você ama.</div></div>${rotulo('recheio-close', 620, 500)}`),
    prodPg(PROD.choco), prodPg(PROD.dubai),
    sec(T.bg, `${neve}${rotulo('mini-caixa-close', 600, 110)}<div style="position:absolute;left:0;right:0;top:790px;text-align:center"><div style="${caps('Cinzel', 50, T.cr, .12)}">Para presentear</div>
      <div style="font-family:'Cormorant Garamond';font-style:italic;font-size:36px;color:${T.ouro};margin-top:12px">Na caixa de Natal</div></div>`),
    sec(T.bg, `${neve}<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
      <div style="${caps('Cinzel', 56, T.ouro, .14)}">Encomendas</div><div style="width:60px;height:1px;background:${T.ouro};margin:34px auto"></div>
      ${['Escolha o produto e o recheio.', 'Chame no direct ou no WhatsApp.', 'Combinamos a retirada ou a entrega.'].map(l => `<div style="font-family:'Cormorant Garamond';font-size:36px;line-height:1.7;color:${T.cr}">${l}</div>`).join('')}</div>`),
  ];
}

// 5 · EDITORIAL — revista italiana: creme e preto, numerais Didone gigantes, foto sangrando de um lado.
function editorial() {
  const T = { bg: '#F1ECE2', tx: '#141210', sub: '#7B7268', cor: '#8B1A2B' };
  const num = (n, css) => `<div style="position:absolute;${css};font-family:'Bodoni Moda';font-size:360px;line-height:.8;color:${T.tx}">${n}</div>`;
  const prodPg = (p, n, lado) => sec(T.bg, `${img(p.foto, lado === 'd' ? 'right:0;top:0;bottom:0;width:600px' : 'left:0;top:0;bottom:0;width:600px')}
    ${num(n, lado === 'd' ? 'left:70px;top:90px' : 'left:650px;top:90px')}
    <div style="position:absolute;${lado === 'd' ? 'left:70px;width:360px' : 'left:650px;width:360px'};bottom:90px">
      <div style="${caps('Jost', 14, T.cor, .4, 500)}">${p.peso}</div><div style="font-family:'Bodoni Moda';font-size:54px;line-height:1.02;color:${T.tx};margin-top:12px">${p.nome}</div>
      <div style="font-family:'Bodoni Moda';font-style:italic;font-size:24px;color:${T.sub};margin-top:10px">${p.desc}.</div>
      <div style="margin-top:26px">${lista(p.op, "'Bodoni Moda'", 24, T.tx, T.tx, 'rgba(20,18,16,.18)')}</div></div>`);
  return [
    sec(T.tx, `${img('recheio-close', 'inset:0;opacity:.82')}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.75))"></div>
      <div style="position:absolute;left:70px;right:70px;bottom:90px;color:${T.bg}"><div style="${caps('Jost', 15, '#E7D9C8', .45)}">Gran Dooces · Natale 2026</div>
        <div style="font-family:'Bodoni Moda';font-style:italic;font-size:150px;line-height:.9;margin-top:20px">Panettone</div></div>`),
    sec(T.bg, `<div style="position:absolute;left:70px;top:90px;${caps('Jost', 15, T.cor, .45, 500)}">Indice</div>
      <div style="position:absolute;left:70px;right:70px;top:170px;font-family:'Bodoni Moda';font-size:44px;line-height:1.3;color:${T.tx}">Panetones artesanais para a mesa de Natal e para presentear quem você ama.</div>
      <div style="position:absolute;left:70px;right:70px;top:520px">${[['01', 'Chocotone recheado'], ['02', 'Panetone Dubai'], ['03', 'Para presentear'], ['04', 'Encomendas']].map(([n, t]) => `<div style="display:flex;gap:40px;align-items:baseline;padding:24px 0;border-top:1px solid rgba(20,18,16,.2)"><span style="font-family:'Bodoni Moda';font-size:40px;color:${T.cor}">${n}</span><span style="font-family:'Bodoni Moda';font-style:italic;font-size:46px;color:${T.tx}">${t}</span></div>`).join('')}</div>`),
    prodPg(PROD.choco, '01', 'd'), prodPg(PROD.dubai, '02', 'e'),
    sec(T.bg, `${img('mini-caixa-close', 'left:70px;right:70px;top:70px;height:900px')}${num('03', 'left:70px;top:1010px;font-size:240px')}
      <div style="position:absolute;left:520px;right:70px;top:1030px"><div style="font-family:'Bodoni Moda';font-size:54px;color:${T.tx}">Para presentear</div><div style="font-family:'Bodoni Moda';font-style:italic;font-size:26px;color:${T.sub};margin-top:10px">Na caixa de Natal.</div></div>`),
    sec(T.cor, `${num('04', 'left:70px;top:90px;color:#F1ECE2')}<div style="position:absolute;left:70px;right:70px;bottom:120px;color:${T.bg}">
      <div style="font-family:'Bodoni Moda';font-size:76px;line-height:1">Como encomendar</div>
      ${['Escolha o produto e o recheio.', 'Chame no direct ou no WhatsApp.', 'Combinamos a retirada ou a entrega.'].map(l => `<div style="font-family:'Bodoni Moda';font-style:italic;font-size:32px;line-height:1.7;margin-top:6px">${l}</div>`).join('')}
      <div style="${caps('Jost', 14, '#F1D9DE', .45)};margin-top:40px">Gran Dooces · quantidades limitadas</div></div>`),
  ];
}

const DIR = { '1-maison': maison, '2-salon': salon, '3-emporio': emporio, '4-lata': lata, '5-editorial': editorial };
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: W, height: H } });
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
for (const [id, fn] of Object.entries(DIR)) {
  const arq = path.join(root, 'build', `ref-${id}.html`);
  fs.writeFileSync(arq, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}@page{size:${W}px ${H}px;margin:0}body{-webkit-font-smoothing:antialiased}</style></head><body>${fn().join('')}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(OUT, `Gran-Dooces-Natal-${id}.pdf`), width: W + 'px', height: H + 'px', printBackground: true });
  console.log('✓', id);
}
await browser.close();
