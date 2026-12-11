// Gran Dooces · Cardápio de Natal (panetones) v2, replicando a diagramação REAL de dois catálogos de Natal 2026
// vistos página a página: MA Doces Especiais (PDF, foto em página inteira, texto pequeno no canto com ✦ e filete
// dourado, palavra de seção fina e gigante na vertical, foto de detalhe em arco, carta e informações em papel) e
// Vera Mendes Joias de Açúcar (9:16, foto em cima, painel de papel com borda ondulada e filete dourado, nome em
// serifa forte verde, especificações em caixa alta espaçada, faixa verde no rodapé).
// Fotos: fotos-natal/cardapio/*.jpg (fora do git). Conteúdo e preços enviados pela Gran Dooces em 02/12/2026.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-cardapio2.mjs → saida/cardapio-natal-v2/
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'cardapio-natal-v2'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const F = n => `url(file://${path.join(root, 'fotos-natal', process.env.LEVE ? 'cardapio-leve' : 'cardapio', n + '.jpg')})`;

// ---------- conteúdo ----------
const WHATS = '(87) 99975-0430', INSTA = '@grandooces';
const URL_WA = 'https://wa.me/5587999750430?text=Ol%C3%A1!%20Quero%20encomendar%20panetones%20de%20Natal';
const RECHEIOS = 'Chocolate Nobre, Ninho, Kinder ou Ninho com Nutella';
const PROD = {
  choco: { nome: 'Chocotone Recheado', peso: '650 g', desc: `Cobertura de chocolate. Recheio à escolha: ${RECHEIOS}.`, vm: 'Cobertura de chocolate. Escolha o recheio:', lista: 1, preco: 'Chocolate Nobre R$ 119,99', preco2: 'Ninho, Kinder ou Ninho com Nutella R$ 129,99', frase: 'Recheio até a última fatia.' },
  dubai: { nome: 'Panetone Dubai', peso: '650 g', desc: 'Cobertura de chocolate com grãos de pistache e recheio de pistache.', preco: 'R$ 129,99', frase: 'Chocolate e pistache na mesma fatia.' },
  pist: { nome: 'Panetone de Pistache', peso: '650 g', desc: 'Cobertura de pistache com grãos de pistache e recheio de pistache.', preco: 'R$ 139,99', frase: 'Para quem ama pistache.' },
  mini: { nome: 'Mini Panetone', peso: '200 g', desc: 'Os mesmos quatro recheios do Chocotone, em tamanho individual.', vm: 'Tamanho individual, com os mesmos recheios:', lista: 1, preco: 'R$ 29,99', preco2: 'Recheio de pistache R$ 34,99<br>Todo de pistache R$ 44,99', frase: 'Um presente para cada pessoa.' },
};
const EMB = 'Embalagem de alto padrão inclusa';
// Sobremesas (enviadas pela Gran Dooces em 11/12/2026; ainda sem foto).
const TORTA = { nome: 'Torta Gelada de Chocolate Marlene', peso: '1,8 kg', tag: 'Não leva trigo', desc: 'Especial para quem quer uma explosão de sabores chocolatudos e dividir em família no Natal.', preco: 'R$ 209,00' };
const TORTA_F = { nome: 'Torta Marlene', peso: '1,8 kg', linha: '1,8 kg · Não leva trigo', desc: 'Torta gelada de chocolate, sem trigo. Uma explosão de sabores chocolatudos para dividir em família no Natal.', vm: 'Torta gelada de chocolate. Especial para quem quer uma explosão de sabores chocolatudos e dividir em família no Natal.', preco: 'R$ 209,00', frase: 'Explosão de chocolate para a família.' };
const BROWNIE = { nome: 'Brownie com cobertura', desc: 'Massa de chocolate. Cobertura à escolha:', sabores: ['Chocolate', 'Ninho', 'Nutella', 'Kinder Bueno'], un: 'R$ 19,99', cx: 'R$ 69,99', cxNome: 'Caixinha decorada com 4 sabores' };

const MAT = JSON.parse(execFileSync('python3', ['-c', `import qrcode,json
q=qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M,border=0);q.add_data(${JSON.stringify(URL_WA)});q.make(fit=True)
print(json.dumps([[1 if c else 0 for c in r] for r in q.get_matrix()]))`]).toString());
const qr = (px, cor) => { const n = MAT.length; let d = ''; MAT.forEach((r, y) => r.forEach((c, x) => { if (c) d += `M${x} ${y}h1v1h-1z`; })); return `<svg viewBox="0 0 ${n} ${n}" width="${px}" height="${px}" shape-rendering="crispEdges" style="display:block"><path d="${d}" fill="${cor}"/></svg>`; };
const PAPEL = `url(data:image/svg+xml;base64,${Buffer.from(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .42 0 0 0 0 .34 0 0 0 0 .24 0 0 0 .16 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`).toString('base64')})`;
const brilho = (px, cor) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" style="display:block"><path d="M12 0C12.6 8 16 11.4 24 12C16 12.6 12.6 16 12 24C11.4 16 8 12.6 0 12C8 11.4 11.4 8 12 0Z" fill="${cor}"/></svg>`;

// ======================= MA DOCES (1080×1620, 2:3 = proporção das fotos) =======================
function ma() {
  const W = 1080, H = 1620, OU = '#E2C88C', CR = '#F4EBDD', TX = '#3A2E26';
  const sec = h => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#2A0B10;page-break-after:always">${h}</section>`;
  const fotoPag = (n, pos = 'center') => `<div style="position:absolute;inset:0;background:${F(n)} ${pos}/cover"></div>`;
  const sombra = (x, y, rx = 46, ry = 34, a = .55) => `<div style="position:absolute;inset:0;background:radial-gradient(ellipse ${rx}% ${ry}% at ${x}% ${y}%,rgba(18,4,6,${a}) 0%,rgba(18,4,6,${a * .6}) 45%,rgba(18,4,6,0) 100%)"></div>`;
  const cabec = `<div style="position:absolute;left:56px;top:50px;font-family:Jost;font-weight:400;font-size:15px;letter-spacing:.42em;color:${CR}">GRAN DOOCES</div>
    <div style="position:absolute;right:40px;top:46px;writing-mode:vertical-rl;font-family:Jost;font-weight:200;font-size:26px;letter-spacing:.16em;color:${OU}">NATAL 2026</div>`;
  const rodape = `<div style="position:absolute;left:0;right:0;bottom:0;height:160px;background:linear-gradient(180deg,rgba(18,4,6,0),rgba(18,4,6,.6))"></div>
    <a href="${URL_WA}" style="position:absolute;left:0;right:0;bottom:34px;text-align:center;text-decoration:none;font-family:Jost;font-weight:300;font-size:19px;letter-spacing:.04em;color:${CR}">Encomende pelo WhatsApp &nbsp;<b style="font-weight:500;color:${OU};text-decoration:underline;text-underline-offset:4px">${WHATS}</b> &nbsp;·&nbsp; ${INSTA}</a>`;
  const bloco = (p, css, w = 400) => `<div style="position:absolute;${css};width:${w}px">
      <div style="position:absolute;left:-15px;top:-6px">${brilho(30, OU)}</div>
      <div style="position:absolute;left:0;top:34px;bottom:4px;width:1px;background:linear-gradient(${OU},${OU}00)"></div>
      <div style="padding-left:24px">
        <div style="font-family:Jost;font-weight:300;font-size:38px;line-height:1.02;letter-spacing:.04em;text-transform:uppercase;color:${CR}">${p.nome.replace(' ', '<br>')}</div>
        <div style="font-family:Jost;font-style:italic;font-weight:300;font-size:22px;line-height:1.38;color:${CR};opacity:.92;margin-top:14px">${p.desc}</div>
        <div style="font-family:Jost;font-weight:400;font-size:30px;letter-spacing:.04em;color:${OU};margin-top:18px">${p.preco}${p.preco2 ? `<div style="font-size:24px;margin-top:4px">${p.preco2}</div>` : ''}</div>
        <div style="font-family:Jost;font-weight:300;font-size:17px;color:${CR};opacity:.85;margin-top:6px">${p.linha ? p.linha.toLowerCase() : `(${p.peso}) · ${EMB.toLowerCase()}`}</div></div></div>`;
  const arco = (n, pos, css) => `<div style="position:absolute;${css};border-radius:999px 999px 0 0;background:${F(n)} ${pos}/cover;box-shadow:0 18px 40px rgba(0,0,0,.35)"></div>`;
  const brilhos = pts => pts.map(([x, y, s, o]) => `<div style="position:absolute;left:${x}px;top:${y}px;opacity:${o ?? .8}">${brilho(s, OU)}</div>`).join('');
  const papel = h => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#EEE5D6;page-break-after:always">
    <div style="position:absolute;inset:0;background:${PAPEL}"></div><div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 70% at 50% 45%,rgba(255,250,240,.5),rgba(120,95,60,.12))"></div>${h}</section>`;
  return { W, H, pags: [
    // capa
    sec(`${fotoPag('chocotone-caixa2', 'center 70%')}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(24,5,9,.85) 0%,rgba(24,5,9,.55) 26%,rgba(24,5,9,0) 44%)"></div>
      <div style="position:absolute;left:0;right:0;top:70px;text-align:center">
        <div style="font-family:Jost;font-weight:400;font-size:20px;letter-spacing:.55em;margin-right:-.55em;color:${CR}">GRAN DOOCES</div>
        <div style="font-family:Jost;font-weight:100;font-size:172px;line-height:1;letter-spacing:-.01em;color:${OU};margin-top:34px">NATAL 2026</div>
        <div style="position:relative;width:820px;height:1px;margin:26px auto 0;background:${OU}"><div style="position:absolute;left:50%;top:-11px;transform:translateX(-50%);background:transparent">${brilho(22, OU)}</div></div>
        <div style="font-family:Jost;font-weight:400;font-size:19px;letter-spacing:.55em;margin-right:-.55em;color:${CR};margin-top:26px">PANETONES E SOBREMESAS</div></div>${rodape}`),
    // carta: foto do panetone aberto escorrendo chocolate em cima + texto no papel
    sec(`<div style="position:absolute;inset:0;background:#EEE5D6"><div style="position:absolute;inset:0;background:${PAPEL}"></div></div>
      <div style="position:absolute;left:0;right:0;top:0;height:1080px;background:${F('recheio-largo')} 45% 45%/cover"></div>
      <div style="position:absolute;left:0;right:0;top:820px;height:260px;background:linear-gradient(180deg,rgba(238,229,214,0),#EEE5D6)"></div>
      <div style="position:absolute;left:56px;top:50px;font-family:Jost;font-weight:400;font-size:15px;letter-spacing:.42em;color:${CR}">GRAN DOOCES</div>
      <div style="position:absolute;left:120px;right:120px;top:1040px">${brilhos([[0, 0, 30], [32, 26, 18], [-6, 40, 12]])}
        <div style="font-family:Jost;font-weight:400;font-size:30px;line-height:1.35;letter-spacing:.04em;color:${TX};margin-top:78px">NATAL É PARA DIVIDIR À MESA E PARA PRESENTEAR QUEM A GENTE AMA.</div>
        <p style="font-family:Jost;font-weight:300;font-size:22px;line-height:1.6;color:${TX};text-align:justify;margin:26px 0 0">Neste cardápio estão os nossos panetones de Natal: massa macia, recheio generoso e coberturas pensadas para cada sabor. Todos chegam na embalagem de alto padrão, prontos para presentear. E, para a sobremesa, a Torta Gelada de Chocolate Marlene e os nossos brownies com cobertura.</p>
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-top:28px"><p style="font-family:Jost;font-weight:300;font-size:22px;color:${TX};margin:0">Com carinho,</p>
        <div style="font-family:'Pinyon Script';font-size:68px;color:${TX}">Gran Dooces</div></div></div>`),
    // abertura da seção
    sec(`${fotoPag('chocotone', 'center 60%')}<div style="position:absolute;inset:0;background:linear-gradient(270deg,rgba(24,5,9,.55),rgba(24,5,9,0) 30%)"></div>${cabec.split('</div>')[0]}</div>
      <div style="position:absolute;right:22px;top:40px;writing-mode:vertical-rl;font-family:Jost;font-weight:100;font-size:232px;line-height:.86;letter-spacing:-.01em;color:${CR}">PANETONES</div>${rodape}`),
    // chocotone: foto inteira + detalhe em arco
    sec(`${fotoPag('chocotone-caixa', 'center 60%')}${sombra(74, 20, 44, 30, .6)}${cabec}
      ${arco('recheio-close', 'center 55%', 'left:60px;top:120px;width:330px;height:450px')}
      ${bloco(PROD.choco, 'left:560px;top:150px', 420)}${brilhos([[930, 1180, 22, .7]])}${rodape}`),
    // dubai
    sec(`${fotoPag('dubai', 'center 60%')}${sombra(26, 14, 50, 26, .7)}${cabec}${bloco(PROD.dubai, 'left:84px;top:140px', 440)}${brilhos([[960, 760, 20, .6], [70, 1250, 24, .7]])}${rodape}`),
    // pistache: close + detalhe em arco da peça inteira
    sec(`${fotoPag('pistache')}${sombra(24, 16, 50, 26, .65)}${cabec}${bloco(PROD.pist, 'left:84px;top:140px', 440)}${rodape}`),
    // mini
    sec(`${fotoPag('recheio-mini')}${sombra(72, 16, 46, 28, .55)}${cabec}${bloco(PROD.mini, 'left:580px;top:116px', 420)}${brilhos([[80, 300, 22, .6]])}${rodape}`),
    // presente + desconto
    sec(`${fotoPag('mini-caixa', 'center 62%')}${sombra(30, 12, 60, 24, .6)}${cabec}
      <div style="position:absolute;left:84px;top:140px;width:640px"><div style="position:absolute;left:-15px;top:-6px">${brilho(30, OU)}</div>
        <div style="position:absolute;left:0;top:34px;bottom:4px;width:1px;background:linear-gradient(${OU},${OU}00)"></div><div style="padding-left:24px">
        <div style="font-family:Jost;font-weight:300;font-size:38px;line-height:1.02;letter-spacing:.04em;color:${CR}">PRONTO PARA<br>PRESENTEAR</div>
        <div style="font-family:Jost;font-style:italic;font-weight:300;font-size:22px;line-height:1.38;color:${CR};margin-top:14px">Todos os valores incluem a embalagem de alto padrão.</div>
        <div style="font-family:Jost;font-weight:400;font-size:30px;color:${OU};margin-top:18px">10% de desconto</div>
        <div style="font-family:Jost;font-weight:300;font-size:19px;color:${CR};margin-top:4px">a partir de 10 unidades</div></div></div>${rodape}`),
    // brinde
    sec(`${fotoPag('brinde', 'center 60%')}${sombra(72, 16, 46, 28, .6)}${cabec}
      <div style="position:absolute;left:560px;top:150px;width:420px"><div style="position:absolute;left:-15px;top:-6px">${brilho(30, OU)}</div>
        <div style="position:absolute;left:0;top:34px;bottom:4px;width:1px;background:linear-gradient(${OU},${OU}00)"></div><div style="padding-left:24px">
        <div style="font-family:Jost;font-weight:300;font-size:38px;line-height:1.02;letter-spacing:.04em;color:${CR}">BRINDE<br>DE NATAL</div>
        <div style="font-family:Jost;font-style:italic;font-weight:300;font-size:22px;line-height:1.38;color:${CR};margin-top:14px">Na compra de um panetone de 650 g, você ganha um Mini Jesus.</div></div></div>${rodape}`),
    // torta Marlene: foto inteira + detalhe em arco
    sec(`${fotoPag('torta-3', 'center 70%')}${sombra(30, 14, 56, 26, .7)}${cabec}${bloco(TORTA_F, 'left:84px;top:140px', 460)}${rodape}`),
    // sobremesas: torta Marlene + brownies (papel)
    papel(`<div style="position:absolute;right:40px;top:46px;writing-mode:vertical-rl;font-family:Jost;font-weight:200;font-size:26px;letter-spacing:.16em;color:#B89660">NATAL 2026</div>
      <div style="position:absolute;left:56px;top:50px;font-family:Jost;font-weight:400;font-size:15px;letter-spacing:.42em;color:${TX}">GRAN DOOCES</div>
      <div style="position:absolute;left:120px;right:130px;top:150px;font-family:Jost;color:${TX}">
        <div style="font-weight:100;font-size:150px;line-height:.9;letter-spacing:-.01em;color:#8A6A3A">SOBREMESAS</div>
        <div style="position:relative;height:1px;background:#B89660;margin-top:34px"><div style="position:absolute;left:0;top:-11px">${brilho(22, '#B89660')}</div></div>
        <div style="margin-top:70px;display:flex;justify-content:space-between;align-items:flex-start;gap:30px">
          <div style="font-weight:300;font-size:44px;line-height:1.08;letter-spacing:.03em;text-transform:uppercase">Torta Gelada<br>de Chocolate<br><span style="font-weight:500">Marlene</span></div>
          <div style="text-align:right;flex:none"><div style="font-weight:500;font-size:44px">${TORTA.preco}</div><div style="font-weight:300;font-size:20px;opacity:.75;margin-top:4px">${TORTA.peso}</div></div></div>
        <div style="display:inline-block;margin-top:24px;padding:9px 20px;border:1px solid #B89660;border-radius:999px;font-size:17px;letter-spacing:.3em;text-transform:uppercase;color:#8A6A3A">${TORTA.tag}</div>
        <div style="font-style:italic;font-weight:300;font-size:27px;line-height:1.45;margin-top:22px;max-width:760px">${TORTA.desc}</div>
        <div style="height:1px;background:#B8966088;margin-top:70px"></div>
        <div style="margin-top:60px;font-weight:300;font-size:44px;line-height:1.08;letter-spacing:.03em;text-transform:uppercase">Brownie<br><span style="font-weight:500">com cobertura</span></div>
        <div style="font-style:italic;font-weight:300;font-size:27px;line-height:1.45;margin-top:18px">${BROWNIE.desc}</div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:20px">${BROWNIE.sabores.map(x => `<span style="padding:10px 22px;border:1px solid #B89660;border-radius:999px;font-size:21px;letter-spacing:.12em;text-transform:uppercase">${x}</span>`).join('')}</div>
        <div style="margin-top:44px;border-top:1px solid #B8966088">
          ${[['Brownie · unidade', BROWNIE.un], [BROWNIE.cxNome, BROWNIE.cx]].map(([n, v]) => `<div style="display:flex;align-items:baseline;padding:20px 0;border-bottom:1px solid #B8966088"><div style="font-weight:400;font-size:25px">${n}</div><div style="flex:1"></div><div style="font-weight:500;font-size:28px">${v}</div></div>`).join('')}</div>
        <div style="display:flex;justify-content:center;margin-top:60px">${brilho(26, '#B89660')}</div></div>`),
    // informações e pedidos: resumo de preços + condições + QR
    papel(`<div style="position:absolute;right:40px;top:46px;writing-mode:vertical-rl;font-family:Jost;font-weight:200;font-size:26px;letter-spacing:.16em;color:#B89660">NATAL 2026</div>
      <div style="position:absolute;left:150px;right:150px;top:120px;font-family:Jost;color:${TX}">
        <div style="display:flex;justify-content:center">${brilho(30, '#B89660')}</div>
        <div style="font-weight:400;font-size:34px;letter-spacing:.08em;text-align:center;margin-top:22px">INFORMAÇÕES E PEDIDOS</div>
        <div style="margin-top:56px;border-top:1px solid #B8966088">
          ${[['Chocotone · Chocolate Nobre', '650 g', 'R$ 119,99'], ['Chocotone · Ninho, Kinder ou Ninho c/ Nutella', '650 g', 'R$ 129,99'], ['Panetone Dubai', '650 g', 'R$ 129,99'], ['Panetone de Pistache', '650 g', 'R$ 139,99'], ['Mini Panetone', '200 g', 'R$ 29,99'], ['Mini · recheio de pistache', '200 g', 'R$ 34,99'], ['Mini Panetone de Pistache', '200 g', 'R$ 44,99'], ['Torta Gelada Marlene', '1,8 kg', 'R$ 209,00'], ['Brownie com cobertura', 'unidade', 'R$ 19,99'], ['Caixinha com 4 brownies', '4 sabores', 'R$ 69,99']].map(([n, g, v]) => `<div style="display:flex;align-items:baseline;padding:14px 0;border-bottom:1px solid #B8966088">
            <div style="font-weight:400;font-size:25px">${n}</div><div style="font-weight:300;font-size:19px;opacity:.7;margin-left:14px">${g}</div><div style="flex:1"></div><div style="font-weight:500;font-size:26px">${v}</div></div>`).join('')}
        </div>
        ${[['Embalagem de alto padrão', 'inclusa em todos os valores.'], ['10% de desconto', 'a partir de 10 unidades.'], ['Brinde', 'um Mini Jesus na compra de um panetone de 650 g.'], ['Torta Marlene', 'não leva trigo.']].map(([t, d]) => `<div style="position:relative;margin-top:18px;padding-left:40px;font-size:22px;line-height:1.4"><div style="position:absolute;left:0;top:3px">${brilho(20, '#B89660')}</div><b style="font-weight:500">${t}</b> <span style="font-weight:300">${d}</span></div>`).join('')}
        <div style="display:flex;gap:44px;align-items:center;margin-top:60px">
          <a href="${URL_WA}" style="display:block;padding:16px;border:1px solid #B89660;background:#F8F2E8">${qr(240, TX)}</a>
          <div style="font-weight:300;font-size:22px;line-height:1.7">Encomendas pelo WhatsApp<br><a href="${URL_WA}" style="font-weight:500;font-size:34px;color:${TX};text-decoration:none">${WHATS}</a><br>Instagram ${INSTA}<br><span style="font-size:18px;opacity:.75">Aponte a câmera para o código.</span></div></div>
        <div style="text-align:center;margin-top:64px;font-family:'Pinyon Script';font-size:54px">Gran Dooces</div></div>`),
  ] };
}

// ======================= VERA MENDES (1080×1920) =======================
function vm() {
  const W = 1080, H = 1920, VE = '#2E3B27', VE2 = '#1F2A1B', OU = '#B39257', TX = '#3B2E26', CR = '#F5ECDD';
  const ONDA = 'M0 92 C 220 20, 430 30, 620 78 S 930 120, 1080 40';
  const sec = h => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#2A0B10;page-break-after:always">${h}</section>`;
  const caps = (px, cor, esp = .3, peso = 400) => `font-family:'Libre Caslon Text';font-size:${px}px;letter-spacing:${esp}em;text-transform:uppercase;font-weight:${peso};color:${cor}`;
  const logo = (cor, frase) => `<div style="position:absolute;inset:0 0 auto 0;height:520px;background:linear-gradient(180deg,rgba(20,6,8,.7),rgba(20,6,8,.35) 55%,rgba(20,6,8,0))"></div>
    <div style="position:absolute;left:0;right:0;top:70px;text-align:center">
      <div style="font-family:'Pinyon Script';font-size:76px;line-height:1;color:${cor}">Gran Dooces</div>
      <div style="width:220px;height:1px;background:${OU};margin:18px auto 0"></div>
      ${frase ? `<div style="${caps(17, cor, .34)};margin-top:18px;line-height:1.7">${frase}</div>` : ''}</div>`;
  const painel = (top, inner) => `<div style="position:absolute;left:0;right:0;top:${top}px;bottom:0;clip-path:path('${ONDA} L1080 2000 L0 2000 Z');background:#EFE5D3">
      <div style="position:absolute;inset:0;background:${PAPEL}"></div><div style="position:absolute;inset:0;background:radial-gradient(ellipse 90% 70% at 40% 30%,rgba(255,250,238,.55),rgba(140,110,70,.14))"></div>${inner}</div>
    <svg style="position:absolute;left:0;top:${top + 16}px" width="1080" height="140"><path d="${ONDA}" fill="none" stroke="${OU}" stroke-width="1.6"/></svg>
    <div style="position:absolute;left:0;right:0;bottom:0;height:150px;clip-path:path('M0 60 C 300 10, 700 100, 1080 30 L1080 200 L0 200 Z');background:${VE}">
      <div style="position:absolute;left:0;right:0;bottom:40px;text-align:center;${caps(14, '#D9C79E', .4)}">Gran Dooces · Natal 2026</div></div>`;
  const foto = (n, pos, h = 1340) => `<div style="position:absolute;left:0;right:0;top:0;height:${h}px;background:${F(n)} ${pos}/cover"></div>`;
  const produto = (p, n, pos) => sec(`${foto(n, pos)}${logo(CR, p.frase.toUpperCase().replace(/\.$/, ''))}${painel(1210, `<div style="position:absolute;left:84px;right:84px;top:150px">
      <div style="font-family:'Libre Caslon Text';font-weight:700;font-size:74px;line-height:1.05;color:${VE}">${p.nome}</div>
      <div style="${caps(22, OU, .32)};margin-top:20px">${p.linha || `${p.peso} · ${EMB}`}</div>
      <div style="font-family:'Libre Caslon Text';font-style:italic;font-size:31px;line-height:1.45;color:${TX};margin-top:22px">${p.vm || p.desc}</div>
      ${p.lista ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 30px;margin-top:18px;${caps(19, TX, .14)}">${RECHEIOS.replace(' ou ', ', ').split(', ').map(x => `<div>· ${x}</div>`).join('')}</div>` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:8px 40px;align-items:baseline;margin-top:30px"><div style="${caps(44, VE, .1, 700)}">${p.preco}</div>${p.preco2 ? `<div style="${caps(28, VE, .12, 700)}">${p.preco2}</div>` : ''}</div></div>`)}`);
  return { W, H, pags: [
    sec(`${foto('chocotone-caixa2', 'center 70%', 1920)}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,6,8,.72) 0%,rgba(20,6,8,.35) 30%,rgba(20,6,8,0) 45%,rgba(20,6,8,0) 80%,rgba(20,6,8,.5) 100%)"></div>
      <div style="position:absolute;left:0;right:0;top:110px;text-align:center"><div style="font-family:'Pinyon Script';font-size:92px;line-height:1;color:${CR}">Gran Dooces</div>
        <div style="width:240px;height:1px;background:${OU};margin:22px auto 0"></div>
        <div style="${caps(34, CR, .22)};margin-top:44px">Cardápio de</div><div style="${caps(118, CR, .06)};line-height:1;margin-top:6px">Natal</div>
        <div style="${caps(18, '#E6D3AE', .4)};margin-top:22px">Panetones e sobremesas · 2026</div></div>
      <div style="position:absolute;left:0;right:0;bottom:90px;text-align:center;${caps(16, CR, .4)}">Encomendas: ${WHATS} · ${INSTA}</div>`),
    produto(PROD.choco, 'chocotone', 'center 72%'),
    produto(PROD.dubai, 'dubai', 'center 66%'),
    produto(PROD.pist, 'pistache', 'center 78%'),
    produto(PROD.mini, 'mini', '30% 82%'),
    produto(TORTA_F, 'torta-2', 'center 60%'),
    sec(`<div style="position:absolute;inset:0;background:#EFE5D3"></div><div style="position:absolute;inset:0;background:${PAPEL}"></div>
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 35%,rgba(255,250,238,.6),rgba(140,110,70,.14))"></div>
      <div style="position:absolute;left:0;right:0;top:100px;text-align:center"><div style="font-family:'Pinyon Script';font-size:76px;line-height:1;color:${VE}">Gran Dooces</div>
        <div style="width:220px;height:1px;background:${OU};margin:18px auto 0"></div><div style="${caps(20, OU, .4)};margin-top:22px">Sobremesas de Natal</div></div>
      <div style="position:absolute;left:84px;right:84px;top:360px">
        <div style="font-family:'Libre Caslon Text';font-weight:700;font-size:70px;line-height:1.05;color:${VE}">Torta Gelada de Chocolate Marlene</div>
        <div style="${caps(22, OU, .32)};margin-top:22px">${TORTA.peso} · ${TORTA.tag}</div>
        <div style="font-family:'Libre Caslon Text';font-style:italic;font-size:32px;line-height:1.45;color:${TX};margin-top:22px">${TORTA.desc}</div>
        <div style="${caps(48, VE, .1, 700)};margin-top:28px">${TORTA.preco}</div>
        <svg style="display:block;margin:70px 0 0" width="912" height="60"><path d="M0 30 C 200 0, 420 10, 560 34 S 820 60, 912 14" fill="none" stroke="${OU}" stroke-width="1.6"/></svg>
        <div style="font-family:'Libre Caslon Text';font-weight:700;font-size:70px;line-height:1.05;color:${VE};margin-top:50px">Brownie com cobertura</div>
        <div style="font-family:'Libre Caslon Text';font-style:italic;font-size:32px;line-height:1.45;color:${TX};margin-top:20px">${BROWNIE.desc}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 30px;margin-top:18px;${caps(22, TX, .14)}">${BROWNIE.sabores.map(x => `<div>· ${x}</div>`).join('')}</div>
        <div style="margin-top:34px;border-top:1px solid ${OU}">${[['Unidade', BROWNIE.un], [BROWNIE.cxNome, BROWNIE.cx]].map(([n, v]) => `<div style="display:flex;align-items:baseline;justify-content:space-between;gap:20px;padding:20px 0;border-bottom:1px solid ${OU}"><div style="${caps(22, TX, .14)}">${n}</div><div style="${caps(34, VE, .08, 700)};white-space:nowrap">${v}</div></div>`).join('')}</div></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:150px;clip-path:path('M0 60 C 300 10, 700 100, 1080 30 L1080 200 L0 200 Z');background:${VE}">
        <div style="position:absolute;left:0;right:0;bottom:40px;text-align:center;${caps(14, '#D9C79E', .4)}">Gran Dooces · Natal 2026</div></div>`),
    sec(`${foto('mini-caixa', 'center 62%')}${logo(CR, 'PRONTO PARA PRESENTEAR')}${painel(1210, `<div style="position:absolute;left:84px;right:84px;top:150px">
      <div style="font-family:'Libre Caslon Text';font-weight:700;font-size:64px;line-height:1.05;color:${VE}">Embalagem de alto padrão</div>
      <div style="font-family:'Libre Caslon Text';font-style:italic;font-size:30px;line-height:1.45;color:${TX};margin-top:20px">Todos os valores já incluem a embalagem.</div>
      <div style="${caps(30, VE, .14, 700)};margin-top:30px">10% de desconto</div><div style="${caps(20, OU, .32)};margin-top:8px">a partir de 10 unidades</div></div>`)}`),
    sec(`${foto('brinde', 'center 62%')}${logo(CR, 'BRINDE DE NATAL')}${painel(1210, `<div style="position:absolute;left:84px;right:84px;top:150px">
      <div style="font-family:'Libre Caslon Text';font-weight:700;font-size:64px;line-height:1.05;color:${VE}">Ganhe um Mini Jesus</div>
      <div style="${caps(22, OU, .32)};margin-top:18px">Brinde de Natal</div>
      <div style="font-family:'Libre Caslon Text';font-style:italic;font-size:30px;line-height:1.45;color:${TX};margin-top:20px">Na compra de um panetone de 650 g: Chocotone Recheado, Panetone Dubai ou Panetone de Pistache.</div></div>`)}`),
    sec(`<div style="position:absolute;inset:0;background:#EFE5D3"></div><div style="position:absolute;inset:0;background:${PAPEL}"></div>
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 35%,rgba(255,250,238,.6),rgba(140,110,70,.14))"></div>
      <div style="position:absolute;left:0;right:0;top:110px;text-align:center"><div style="font-family:'Pinyon Script';font-size:84px;line-height:1;color:${VE}">Gran Dooces</div>
        <div style="width:220px;height:1px;background:${OU};margin:20px auto 0"></div>
        <div style="font-family:'Libre Caslon Text';font-weight:700;font-size:78px;line-height:1.05;color:${VE};margin-top:50px">Faça a sua<br>encomenda</div>
        <div style="font-family:'Libre Caslon Text';font-style:italic;font-size:36px;color:${TX};margin-top:20px">e garanta o seu Natal</div>
        <div style="width:120px;height:1px;background:${OU};margin:40px auto 0"></div></div>
      <a href="${URL_WA}" style="position:absolute;left:340px;top:600px;width:400px;height:400px;padding:24px;background:#FBF6EC;border:1px solid ${OU};display:block">${qr(350, VE)}</a>
      <div style="position:absolute;left:0;right:0;top:1030px;text-align:center;${caps(16, OU, .4)}">Aponte a câmera para o código</div>
      <a href="${URL_WA}" style="position:absolute;left:120px;right:120px;top:1110px;display:flex;align-items:center;gap:30px;padding:30px 40px;border:1.5px solid ${OU};border-radius:120px;text-decoration:none">
        <svg width="64" height="64" viewBox="0 0 24 24"><path fill="${VE}" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>
        <div style="text-align:left"><div style="font-family:'Libre Caslon Text';font-size:30px;color:${VE}">Encomendas por WhatsApp</div><div style="font-family:'Libre Caslon Text';font-weight:700;font-size:40px;color:${VE};margin-top:4px">${WHATS}</div></div></a>
      <div style="position:absolute;left:130px;right:130px;top:1370px;${caps(21, TX, .1)};line-height:2">
        <div>· ${EMB} em todos</div><div>· 10% de desconto a partir de 10 unidades</div><div>· Torta Marlene e brownies: veja a página de sobremesas</div><div>· Instagram ${INSTA}</div></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:150px;clip-path:path('M0 60 C 300 10, 700 100, 1080 30 L1080 200 L0 200 Z');background:${VE}">
        <div style="position:absolute;left:0;right:0;bottom:40px;text-align:center;${caps(14, '#D9C79E', .4)}">Gran Dooces · Natal 2026</div></div>`),
  ] };
}

const FONTES = 'https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100;0,200;0,300;0,400;0,500;1,300&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Pinyon+Script&display=swap';
const EST = { 'A-ma-doces': ma, 'B-vera-mendes': vm };
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const so = process.argv[2];
for (const [id, fn] of Object.entries(EST)) {
  if (so && !id.includes(so)) continue;
  const { W, H, pags } = fn();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const arq = path.join(root, 'build', `cardapio2-${id}.html`);
  fs.writeFileSync(arq, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}@page{size:${W}px ${H}px;margin:0}body{-webkit-font-smoothing:antialiased}</style></head><body>${pags.join('')}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(OUT, `Gran-Dooces-Cardapio-Natal-${id}.pdf`), width: W + 'px', height: H + 'px', printBackground: true });
  const dir = path.join(OUT, id); fs.mkdirSync(dir, { recursive: true });
  for (const [i, el] of (await page.$$('section')).entries()) await el.screenshot({ path: path.join(dir, String(i + 1).padStart(2, '0') + '.png') });
  await page.close();
  console.log('✓', id, pags.length, 'páginas');
}
await browser.close();
