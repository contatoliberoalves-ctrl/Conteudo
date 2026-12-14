// Gran Dooces · Natal 2026: criativos inspirados no estudo "60 criativos que mais engajam em confeitaria" (14/12/2026).
// O número entre parênteses em cada peça é o do estudo (C = lista de confeitaria, N = lista de Natal).
// Linguagem visual dos virais do estudo: foto de corte/mãos em tela cheia + frase de meme no texto nativo do Instagram
// (caixas arredondadas, Figtree 800); peças de venda na identidade da Gran Dooces (vinho, ouro, Fraunces + DM Sans).
// Fotos: fotos-natal/ensaio/NNN.jpg (fora do git; número = arquivo "NNN-DSC….jpg" da pasta FOTOS EDITADAS do ensaio).
// Produtos e preços: os mesmos do cardápio v2 (enviados pela Gran Dooces em 02 e 11/12/2026).
// Uso: PW=$(npm root -g)/playwright CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-60.mjs [filtro]
//      → saida/natal-60/<grupo>/<peça>.png
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(import.meta.url)(process.env.PW || 'playwright');
const OUT = path.join(root, 'saida', 'natal-60');
const filtro = process.argv[2] || '';
if (!filtro) fs.rmSync(OUT, { recursive: true, force: true });

const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#D6B26B', cr: '#FBF1F1', pa: '#F6EBDD', tx: '#2A1216', ve: '#1F4D3A', pi: '#B9C98A' };
const F = n => 'file://' + path.join(root, 'fotos-natal', 'ensaio', String(n).padStart(3, '0') + '.jpg');
const WHATS = '(87) 99975-0430', INSTA = '@grandooces', PRAZO = '20/12';
const P = {
  choco: { nome: 'Chocotone Recheado', peso: '650 g', txt: 'Cobertura de chocolate. Recheio: Chocolate Nobre, Ninho, Kinder ou Ninho com Nutella.', preco: 'R$ 119,99', obs: 'Chocolate Nobre · demais recheios R$ 129,99', foto: 33 },
  dubai: { nome: 'Panetone Dubai', peso: '650 g', txt: 'Cobertura de chocolate com grãos de pistache e recheio de pistache.', preco: 'R$ 129,99', foto: 26 },
  pist: { nome: 'Panetone de Pistache', peso: '650 g', txt: 'Cobertura, recheio e grãos de pistache.', preco: 'R$ 139,99', foto: 56 },
  mini: { nome: 'Mini Panetone', peso: '150 g', txt: 'Os mesmos recheios do Chocotone, em tamanho individual.', preco: 'R$ 29,99', obs: 'De pistache · R$ 39,99', foto: 105 },
  torta: { nome: 'Torta Marlene', peso: '1,8 kg', txt: 'Torta gelada de chocolate, não leva trigo. Explosão de sabores chocolatudos para dividir em família.', preco: 'R$ 209,00' },
  brownie: { nome: 'Brownie com cobertura', txt: 'Massa de chocolate. Cobertura: Chocolate, Ninho, Nutella ou Kinder Bueno.', preco: 'R$ 19,99', obs: 'Caixinha decorada com 4 sabores · R$ 69,99' },
};

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..900,100;1,9..144,300..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&family=Figtree:wght@600;800;900&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.pg{position:relative;overflow:hidden}.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}
.caps{text-transform:uppercase;letter-spacing:.18em;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.92;letter-spacing:-.02em}
.tit i{font-style:italic;font-weight:800;color:${C.ou}}
.nat{font-family:Figtree,sans-serif;font-weight:800;line-height:1.34;text-align:center}
.nat span{padding:.14em .46em .2em;border-radius:.32em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.hand{font-family:Caveat,cursive;font-weight:700}
</style>`;

// ---------- peças de apoio ----------
const foto = (n, pos = '50% 50%', extra = '') => `<div style="position:absolute;inset:0;background:url(${F(n)}) ${pos}/cover;${extra}"></div>`;
const grad = g => `<div style="position:absolute;inset:0;background:${g}"></div>`;
// Texto nativo do Instagram: linhas em caixas arredondadas.
const nat = (linhas, { bg = '#fff', fg = '#111', tam = 58, w = 900 } = {}) => `<div class="nat" style="font-size:${tam}px;max-width:${w}px;margin:0 auto">${linhas.map(l => `<span style="background:${bg};color:${fg}">${l}</span>`).join('<br>')}</div>`;
// Texto "forte" (sem caixa, com contorno), como o modo Strong/Neon dos stories.
const forte = (t, tam = 80, cor = '#fff') => `<div class="nat" style="font-size:${tam}px;line-height:1.08;color:${cor};font-weight:900;text-shadow:0 0 2px #000,0 3px 18px rgba(0,0,0,.65)">${t}</div>`;
const marca = (cor = C.cr, s = 1) => `<div style="text-align:center;line-height:1;color:${cor}"><div class="f" style="font-weight:800;font-size:${40 * s}px;letter-spacing:-.01em">Gran Dooces</div><div class="caps" style="font-size:${11 * s}px;letter-spacing:.44em;margin:${7 * s}px -.44em 0 0">Confeitaria</div></div>`;
const arroba = (cor = '#fff') => `<div style="font-family:Figtree;font-weight:800;font-size:30px;color:${cor};text-shadow:0 2px 10px rgba(0,0,0,.5)">${INSTA}</div>`;
const wa = (s = 1, cor = C.cr, bg = 'rgba(0,0,0,.0)') => `<span style="display:inline-flex;align-items:center;gap:${12 * s}px;font-weight:800;font-size:${28 * s}px;color:${cor};background:${bg}">${zap(34 * s, cor)}${WHATS}</span>`;
const zap = (px, cor) => `<svg viewBox="0 0 24 24" width="${px}" height="${px}" fill="${cor}"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>`;
const pg = (w, h, bg, corpo) => `<div class="pg" style="width:${w}px;height:${h}px;background:${bg}">${corpo}</div>`;
const R = (corpo, bg = C.vi3) => pg(1080, 1920, bg, corpo); // 9:16
const Q = (corpo, bg = C.vi3) => pg(1080, 1350, bg, corpo); // 4:5
const brilho = (px, cor) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" style="display:inline-block"><path d="M12 0C12.6 8 16 11.4 24 12C16 12.6 12.6 16 12 24C11.4 16 8 12.6 0 12C8 11.4 11.4 8 12 0Z" fill="${cor}"/></svg>`;
const somb = 'text-shadow:0 4px 30px rgba(20,3,6,.6)';

// =============== 01 · Capas de Reels (9:16): corte + meme no texto nativo ===============
// Zona segura: texto entre y≈260 e y≈1500 (os botões do Reels ficam embaixo e à direita).
const reel = (n, pos, textoTopo, { rodape = '', escurecer = .45, y = 300 } = {}) => R(`${foto(n, pos)}
  ${grad(`linear-gradient(180deg,rgba(0,0,0,${escurecer}) 0%,rgba(0,0,0,0) 30%,rgba(0,0,0,0) 70%,rgba(0,0,0,.55) 100%)`)}
  <div style="position:absolute;left:60px;right:60px;top:${y}px">${textoTopo}</div>
  ${rodape ? `<div style="position:absolute;left:60px;right:160px;bottom:420px">${rodape}</div>` : ''}
  <div style="position:absolute;left:60px;bottom:330px">${arroba()}</div>`);

const REELS = [
  ['01-marca-quem-te-deve', '(N1/C4) Panetone partido com as mãos + pedido de marcação', () => reel(109, '50% 70%', nat(['marca quem te deve', 'um desse 👇']))],
  ['02-normalize-o-exagero', '(N2) Frase-meme + excesso de recheio', () => reel(114, '50% 50%', nat(['normalize o exagero', 'natalino 🎄'], { tam: 62 }), { y: 340 })],
  ['03-ja-envia-pro-marido', '(N3) Pedido de envio direto', () => reel(112, '55% 50%', nat(['já envia pro marido', 'e diz que é indireta 🙂'], { tam: 56 }))],
  ['04-nao-precisa-esperar', '(N4) Humor + presente', () => reel(122, '50% 50%', nat(['não precisa esperar o Natal', 'pra me dar um panetone', 'só pra deixar claro'], { tam: 50 }), { rodape: nat(['Chocotone · Dubai · Pistache · Mini'], { tam: 34, bg: C.vi, fg: '#fff' }) })],
  ['05-duas-horas-de-fofoca', '(C3) Fatia + frase do dia a dia', () => reel(117, '50% 60%', nat(['isso e duas horas', 'de fofoca ☕'], { tam: 64 }))],
  ['06-mentalmente-ja-estou-aqui', '(N6) Desejo, sem preço', () => reel(92, '40% 50%', forte('mentalmente<br>eu já estou aqui', 92), { y: 360 })],
  ['07-minha-dieta-vendo-isso', '(C3) Meme + recheio', () => reel(125, '50% 55%', nat(['minha dieta vendo isso', 'escorrer em câmera lenta:'], { tam: 54 }), { rodape: forte('🫠', 130) })],
  ['08-nutricionista-vs-natal', '(C3 / meme "nutricionista vs.") Pessoa provando', () => reel(139, '50% 40%', nat(['nutricionista: evita doce', 'eu no dia 24:'], { tam: 58 }), { escurecer: .55, y: 280 })],
  ['09-como-me-sequestrar', '(C9 / "como me sequestrar") Fatia oferecida', () => reel(116, '50% 60%', nat(['como me sequestrar:'], { tam: 66 }), { rodape: nat(['é de pistache. com recheio de pistache.', 'e grãos de pistache.'], { tam: 36, bg: C.pi, fg: '#1E2A12' }) })],
  ['10-acertamos', '(C2 / "acertamos?") Recheio escorrendo', () => reel(110, '50% 50%', forte('acertamos? 🤌', 110), { y: 380 })],
  ['11-comente-quero', '(C28) Comente uma palavra e recebe o cardápio', () => reel(108, '50% 50%', nat(['comenta QUERO', 'que eu te mando o cardápio', 'de Natal no direct 📩'], { tam: 54 }))],
  ['12-amigo-secreto', '(N3/C4) Presente + marcação', () => reel(106, '45% 70%', nat(['se for meu amigo secreto', 'já sabe o que me dar'], { tam: 56 }), { rodape: nat(['marca ele(a) aqui 👇'], { tam: 40, bg: C.ou, fg: C.vi3 }) })],
  ['13-presente-do-chefe', '(N18) Presente corporativo', () => reel(129, '50% 45%', nat(['o chefe recebendo', 'o presente de fim de ano'], { tam: 56 }), { escurecer: .6, y: 270, rodape: nat(['presente para a equipe toda?', 'chama no direct'], { tam: 34, bg: C.vi, fg: '#fff' }) })],
  ['14-chocolate-e-pistache', '(N27/C15) Sabor-herói: Dubai', () => reel(86, '50% 60%', nat(['chocolate e pistache', 'na mesma fatia'], { tam: 62 }), { rodape: nat(['Panetone Dubai'], { tam: 40, bg: C.vi, fg: '#fff' }) })],
  ['15-aumenta-o-som', '(C6) ASMR: capa para vídeo com som ambiente', () => reel(124, '50% 55%', forte('🔊 aumenta o som', 86), { y: 330, rodape: nat(['sem música. só o barulho do recheio.'], { tam: 34 }) })],
];

// =============== 02 · Feed (4:5) ===============
const ficha = (p, cor = C.cr) => `<div class="caps" style="font-size:18px;letter-spacing:.3em;color:${C.ou}">${p.peso || ''}</div>
  <div class="tit" style="font-size:92px;margin-top:14px;color:${cor}">${p.nome.replace(/ (\S+)$/, ' <i>$1</i>')}</div>
  <div style="font-size:26px;line-height:1.4;margin-top:18px;max-width:640px;opacity:.92">${p.txt}</div>
  <div class="f" style="font-weight:800;font-size:58px;color:${C.ou};margin-top:24px;white-space:nowrap">${p.preco}</div>${p.obs ? `<div style="font-size:22px;opacity:.85;margin-top:6px">${p.obs}</div>` : ''}`;
const heroi = (p, n, pos) => Q(`${foto(n, pos)}${grad('linear-gradient(180deg,rgba(40,5,11,.55) 0%,rgba(40,5,11,0) 22%,rgba(40,5,11,0) 42%,rgba(40,5,11,.95) 78%)')}
  <div style="position:absolute;top:50px;left:0;right:0;display:flex;justify-content:center">${marca()}</div>
  <div style="position:absolute;left:72px;right:72px;bottom:64px">${ficha(p)}<div style="margin-top:22px">${wa(.9)}</div></div>`);

const FEED = [
  ['01-pistache-heroi', '(C15) Produto-herói em fundo fixo', () => heroi(P.pist, 8, '50% 45%')],
  ['02-dubai-heroi', '(C15) Produto-herói em fundo fixo', () => heroi(P.dubai, 26, '50% 35%')],
  ['03-chocotone-heroi', '(C15) Produto-herói em fundo fixo', () => heroi(P.choco, 33, '50% 45%')],
  ['04-mini-heroi', '(C15/N16) Opção de entrada', () => heroi(P.mini, 105, '30% 50%')],
  ['05-embalagem', '(N28) Embalagem em destaque', () => Q(`${foto(104, '60% 50%')}${grad('linear-gradient(90deg,rgba(40,5,11,.92) 0%,rgba(40,5,11,.6) 38%,rgba(40,5,11,0) 62%)')}
    <div style="position:absolute;left:72px;top:72px">${marca(C.cr, .9)}</div>
    <div style="position:absolute;left:72px;top:330px;width:520px"><div class="hand" style="font-size:64px;color:${C.ou};transform:rotate(-4deg)">já vem pronto pra presentear</div>
      <div class="tit" style="font-size:96px;margin-top:30px">Embalagem<br><i>de alto padrão</i></div>
      <div style="font-size:28px;line-height:1.4;margin-top:26px;opacity:.92">Inclusa em todos os panetones. É só entregar.</div></div>
    <div style="position:absolute;left:72px;bottom:64px">${wa(.95)}</div>`)],
  ['06-tamanhos', '(C27) Comparativo de tamanhos', () => Q(`<div style="position:absolute;inset:0;background:${C.pa}"></div>
    <div style="position:absolute;left:72px;right:72px;top:64px;color:${C.vi};text-align:center"><div class="caps" style="font-size:19px;letter-spacing:.32em">Qual tamanho?</div><div class="tit" style="font-size:96px;margin-top:14px">Um pra mesa,<br><i style="color:${C.ou2}">um pra cada um</i></div></div>
    <div style="position:absolute;left:60px;right:60px;top:430px;display:grid;grid-template-columns:1.25fr 1fr;gap:24px;align-items:end">
      ${[[P.choco, 33, 640, '650 g', 'para dividir na ceia', 'a partir de R$ 119,99'], [P.mini, 101, 470, '150 g', 'individual, para presentear', 'a partir de R$ 29,99']].map(([p, n, h, g, s, pr]) => `<div><div style="height:${h}px;border-radius:26px;background:url(${F(n)}) 50% 45%/cover;box-shadow:0 30px 50px -30px rgba(63,6,16,.6)"></div>
        <div style="color:${C.tx};margin-top:20px"><div class="f" style="font-weight:900;font-size:64px;color:${C.vi}">${g}</div><div style="font-size:24px;margin-top:4px">${s}</div><div style="font-weight:800;font-size:26px;color:${C.vi};margin-top:8px">${pr}</div></div></div>`).join('')}</div>`)],
  ['07-corte', '(C13) Corte transversal', () => Q(`${foto(113, '50% 50%')}${grad('linear-gradient(180deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,0) 30%)')}
    <div style="position:absolute;left:72px;top:64px"><div class="tit" style="font-size:118px;${somb}">Recheio até<br><i>a última fatia</i></div></div>
    <div style="position:absolute;right:56px;bottom:56px;transform:rotate(-6deg);background:${C.ou};color:${C.vi3};border-radius:18px;padding:18px 26px;text-align:center"><div class="hand" style="font-size:48px;line-height:1">sem economia</div><div class="caps" style="font-size:16px;margin-top:6px">${INSTA}</div></div>`)],
  ['08-enquete-1-ou-2', '(C21/N20) Enquete no feed', () => Q(`<div style="position:absolute;left:0;top:0;bottom:0;width:50%;background:url(${F(116)}) 50% 60%/cover"></div><div style="position:absolute;right:0;top:0;bottom:0;width:50%;background:url(${F(111)}) 50% 50%/cover"></div>
    ${grad('linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 26%,rgba(0,0,0,0) 70%,rgba(0,0,0,.6) 100%)')}
    <div style="position:absolute;left:0;right:0;top:60px">${nat(['só pode escolher UM'], { tam: 60 })}</div>
    <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:150px;height:150px;border-radius:50%;background:${C.vi};border:6px solid #fff;display:flex;align-items:center;justify-content:center" class="f"><span style="font-weight:900;font-size:60px;font-style:italic">ou</span></div>
    <div style="position:absolute;left:0;width:50%;bottom:70px">${nat(['1 · pistache'], { tam: 48, bg: C.pi, fg: '#1E2A12' })}</div>
    <div style="position:absolute;right:0;width:50%;bottom:70px">${nat(['2 · chocolate'], { tam: 48, bg: '#3B2016', fg: '#fff' })}</div>`)],
  ['09-ultimo-dia-encomendas', '(N25/N12) Prazo de encomendas', () => Q(`${foto(123, '50% 50%', 'filter:brightness(.75)')}${grad(`linear-gradient(180deg,rgba(40,5,11,.2),rgba(40,5,11,.85))`)}
    <div style="position:absolute;left:72px;right:72px;top:72px;display:flex;justify-content:space-between;align-items:center">${marca(C.cr, .85)}<div class="caps" style="font-size:18px;color:${C.ou}">Natal 2026</div></div>
    <div style="position:absolute;left:72px;right:72px;bottom:72px"><div class="caps" style="font-size:22px;color:${C.ou};letter-spacing:.3em">Encomendas até</div>
      <div class="tit" style="font-size:300px;letter-spacing:-.05em;line-height:.85;margin-top:10px">${PRAZO}</div>
      <div style="font-size:30px;margin-top:22px;line-height:1.4">Panetones, Torta Marlene e brownies.<br>Garanta o seu pelo WhatsApp.</div><div style="margin-top:22px">${wa(1)}</div></div>`)],
  ['10-feliz-natal', '(N30) Feliz Natal sem venda', () => Q(`${foto(145, '50% 50%')}${grad('radial-gradient(ellipse at 50% 60%,rgba(0,0,0,0) 30%,rgba(30,3,8,.7) 100%)')}
    <div style="position:absolute;left:0;right:0;top:90px;text-align:center"><div class="hand" style="font-size:72px;color:${C.ou}">de todo o coração,</div></div>
    <div style="position:absolute;left:72px;right:72px;bottom:90px;text-align:center"><div style="font-size:30px;line-height:1.5;${somb}">Obrigado por deixar a Gran Dooces fazer<br>parte da sua mesa neste Natal.</div><div style="margin-top:34px;display:flex;justify-content:center">${marca(C.cr, 1)}</div></div>`)],
  ['11-torta-marlene', '(N26) Sobremesa da ceia (sem foto: tipográfico)', () => Q(`<div style="position:absolute;inset:0;background:${C.vi3}"></div>
    <div style="position:absolute;inset:0;background:repeating-radial-gradient(circle at 50% 120%,rgba(232,207,149,.07) 0 2px,transparent 2px 46px)"></div>
    <div style="position:absolute;left:72px;right:72px;top:70px;text-align:center">${marca(C.cr, .8)}</div>
    <div style="position:absolute;left:72px;right:72px;top:260px;text-align:center">
      <span class="caps" style="display:inline-block;font-size:20px;letter-spacing:.2em;border:2px solid ${C.ou};color:${C.ou};border-radius:999px;padding:12px 24px">Não leva trigo</span>
      <div class="tit" style="font-size:170px;margin-top:40px">Torta<br><i>Marlene</i></div>
      <div class="f" style="font-weight:400;font-style:italic;font-size:44px;margin-top:30px;color:#F3DADD">torta gelada de chocolate</div>
      <div style="font-size:28px;line-height:1.45;margin:30px auto 0;max-width:760px;opacity:.9">Uma explosão de sabores chocolatudos<br>para dividir em família no Natal.</div></div>
    <div style="position:absolute;left:72px;right:72px;bottom:72px;display:flex;justify-content:space-between;align-items:flex-end"><div><div class="caps" style="font-size:17px;color:${C.ou}">1,8 kg</div><div class="f" style="font-weight:800;font-size:62px;color:${C.ou};margin-top:4px">R$ 209,00</div></div>${wa(.9)}</div>`)],
  ['12-brownie', '(C1/C15) Opção de entrada (sem foto: tipográfico)', () => Q(`<div style="position:absolute;inset:0;background:#3B2016"></div>
    <div style="position:absolute;left:60px;right:60px;top:60px;bottom:60px;border:3px dashed rgba(232,207,149,.5);border-radius:30px"></div>
    <div style="position:absolute;left:110px;right:110px;top:120px">
      <div class="hand" style="font-size:58px;color:${C.ou};transform:rotate(-3deg)">o lanchinho do dia 25</div>
      <div class="tit" style="font-size:150px;margin-top:20px">Brownie<br><i>com cobertura</i></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:50px">${['Chocolate', 'Ninho', 'Nutella', 'Kinder Bueno'].map((s, i) => `<div style="background:${['#5A3121', C.cr, '#7A4A2A', C.ou][i]};color:${[C.cr, C.vi3, C.cr, C.vi3][i]};border-radius:20px;padding:26px 28px" class="f"><span style="font-weight:800;font-size:40px">${s}</span></div>`).join('')}</div></div>
    <div style="position:absolute;left:110px;right:110px;bottom:120px;display:flex;justify-content:space-between;align-items:flex-end;gap:20px">
      <div><div class="f" style="font-weight:800;font-size:56px;color:${C.ou}">R$ 19,99</div><div style="font-size:22px;opacity:.85">a unidade</div></div>
      <div style="text-align:right"><div class="f" style="font-weight:800;font-size:56px;color:${C.ou}">R$ 69,99</div><div style="font-size:22px;opacity:.85">caixinha decorada com os 4 sabores</div></div></div>`)],
];

// =============== 03 · Carrossel: cardápio de Natal (N11/C11) ===============
const capaCar = (n, pos, sobre, titulo, sub) => Q(`${foto(n, pos)}${grad('linear-gradient(180deg,rgba(40,5,11,.7) 0%,rgba(40,5,11,0) 30%,rgba(40,5,11,0) 50%,rgba(40,5,11,.95) 85%)')}
  <div style="position:absolute;top:50px;left:0;right:0;display:flex;justify-content:center">${marca()}</div>
  <div style="position:absolute;left:72px;right:72px;bottom:80px"><div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">${sobre}</div><div class="tit" style="font-size:120px;margin-top:16px">${titulo}</div><div style="font-size:28px;margin-top:22px;opacity:.92">${sub}</div></div>
  <div style="position:absolute;right:60px;top:50%;font-family:Figtree;font-weight:800;font-size:26px;background:rgba(255,255,255,.92);color:#111;border-radius:999px;padding:12px 20px">arrasta ➜</div>`);
const slideProd = (p, n, pos, i, tot, lado = 'esq') => Q(`<div style="position:absolute;inset:0;background:${i % 2 ? C.vi : C.vi3}"></div>
  <div style="position:absolute;${lado === 'esq' ? 'left' : 'right'}:0;top:0;bottom:0;width:470px;background:url(${F(n)}) ${pos}/cover"></div>
  <div style="position:absolute;${lado === 'esq' ? 'left:470px;right:0' : 'left:0;right:470px'};top:0;bottom:0;padding:90px 60px 70px;display:flex;flex-direction:column;justify-content:space-between">
    <div class="caps" style="font-size:18px;color:${C.ou};letter-spacing:.3em">${String(i).padStart(2, '0')} / ${String(tot).padStart(2, '0')}</div>
    <div>${ficha(p).replace('font-size:92px', 'font-size:78px').replace('max-width:640px', 'max-width:100%')}</div>
    <div style="font-size:19px;opacity:.8">Embalagem de alto padrão inclusa</div></div>`);
const slideTipo = (p, i, tot, bg, extra = '') => Q(`<div style="position:absolute;inset:0;background:${bg}"></div>${extra}
  <div style="position:absolute;left:90px;right:90px;top:90px;bottom:90px;display:flex;flex-direction:column;justify-content:space-between">
    <div class="caps" style="font-size:18px;color:${C.ou};letter-spacing:.3em">${String(i).padStart(2, '0')} / ${String(tot).padStart(2, '0')}</div>
    <div>${ficha(p).replace('font-size:92px', 'font-size:120px').replace('max-width:640px', 'max-width:820px')}</div><div></div></div>`);
const num = (html, i, tot) => html.replace(/<\/div>$/, `<div style="position:absolute;right:72px;top:72px" class="caps"><span style="font-size:18px;color:${C.ou};letter-spacing:.3em">${String(i).padStart(2, '0')} / ${String(tot).padStart(2, '0')}</span></div></div>`);
const comoPedir = (i, tot) => Q(`<div style="position:absolute;inset:0;background:${C.pa}"></div>
  <div style="position:absolute;left:90px;right:90px;top:90px;color:${C.tx}">
    <div class="caps" style="font-size:18px;color:${C.vi};letter-spacing:.3em">${String(i).padStart(2, '0')} / ${String(tot).padStart(2, '0')}</div>
    <div class="tit" style="font-size:130px;color:${C.vi};margin-top:40px">Como<br><i style="color:${C.ou2}">encomendar</i></div>
    <div style="margin-top:50px">${[['Escolha', 'o panetone, a torta ou o brownie (salva este post 😉)'], ['Chame no WhatsApp', WHATS], ['Garanta até ' + PRAZO, 'as encomendas de Natal vão até essa data']].map(([a, b], k) => `<div style="display:flex;gap:28px;align-items:flex-start;padding:38px 0;border-top:2px solid #E2CDB8">
      <div class="f" style="font-weight:900;font-size:72px;color:${C.ou2};width:60px;line-height:1">${k + 1}</div><div><div class="f" style="font-weight:800;font-size:52px;color:${C.vi}">${a}</div><div style="font-size:29px;color:#5A4448;margin-top:6px">${b}</div></div></div>`).join('')}</div></div>
  <div style="position:absolute;left:90px;right:90px;bottom:80px;display:flex;justify-content:space-between;align-items:center;color:${C.vi}"><div style="font-weight:800;font-size:28px">${INSTA}</div><div class="hand" style="font-size:44px">salva pra não esquecer ↗</div></div>`);
const CARD = [
  ['01-capa', 'Capa', () => capaCar(111, '50% 50%', 'Natal 2026', 'Cardápio<br><i>de Natal</i>', 'Panetones, torta e brownies. Salva este post.')],
  ['02-chocotone', '', () => slideProd(P.choco, 33, '50% 50%', 2, 8)],
  ['03-dubai', '', () => slideProd(P.dubai, 29, '50% 50%', 3, 8, 'dir')],
  ['04-pistache', '', () => slideProd(P.pist, 8, '50% 50%', 4, 8)],
  ['05-mini', '', () => slideProd(P.mini, 107, '22% 60%', 5, 8, 'dir')],
  ['06-torta', '', () => num(FEED[10][2](), 6, 8)],
  ['07-brownie', '', () => num(FEED[11][2](), 7, 8)],
  ['08-como-encomendar', '(C12) Como encomendar', () => comoPedir(8, 8)],
];

// =============== 04 · Carrossel: presente por faixa de preço (N17) ===============
const faixa = (i, titulo, itens, n, pos, bg) => Q(`<div style="position:absolute;inset:0;background:${bg}"></div>
  <div style="position:absolute;left:0;right:0;top:0;height:620px;background:url(${F(n)}) ${pos}/cover"></div>
  <div style="position:absolute;left:0;right:0;top:0;height:620px;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,${bg} 100%)"></div>
  <div style="position:absolute;left:72px;top:60px;background:${C.ou};color:${C.vi3};border-radius:999px;padding:12px 22px" class="caps"><span style="font-size:18px">${String(i).padStart(2, '0')} / 06</span></div>
  <div style="position:absolute;left:72px;right:72px;bottom:80px"><div class="tit" style="font-size:124px">${titulo}</div>
    <div style="margin-top:34px">${itens.map(([a, b, c]) => `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:24px 0;border-bottom:1.5px solid rgba(232,207,149,.3)"><div><div class="f" style="font-weight:700;font-size:46px">${a}</div><div style="font-size:24px;opacity:.82;margin-top:4px">${b}</div></div><div class="f" style="font-weight:800;font-size:44px;color:${C.ou};white-space:nowrap">${c}</div></div>`).join('')}</div></div>`);
const PRES = [
  ['01-capa', '(N17) Guia de presentes por preço', () => Q(`<div style="position:absolute;inset:0;background:${C.vi}"></div>
    <div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;opacity:.95">${[101, 86, 95].map(n => `<div style="background:url(${F(n)}) 50% 50%/cover"></div>`).join('')}</div>
    ${grad('linear-gradient(180deg,rgba(40,5,11,.2) 0%,rgba(40,5,11,.92) 62%)')}
    <div style="position:absolute;top:50px;left:0;right:0;display:flex;justify-content:center">${marca()}</div>
    <div style="position:absolute;left:72px;right:72px;bottom:80px"><div class="hand" style="font-size:60px;color:${C.ou}">sem saber o que dar?</div><div class="tit" style="font-size:118px;margin-top:10px">Presente<br>por <i>faixa de preço</i></div><div style="font-size:28px;margin-top:22px">Do amigo secreto à ceia da família.</div></div>`)],
  ['02-ate-30', '', () => faixa(2, 'Até <i>R$ 30</i>', [['Brownie com cobertura', 'a unidade · 4 coberturas', 'R$ 19,99'], ['Mini Panetone', '150 g · individual', 'R$ 29,99']], 107, '50% 55%', C.vi3)],
  ['03-ate-70', '', () => faixa(3, 'Até <i>R$ 70</i>', [['Mini Panetone de Pistache', '150 g · individual', 'R$ 39,99'], ['Caixinha de brownies', 'decorada, com os 4 sabores', 'R$ 69,99']], 104, '50% 50%', C.vi)],
  ['04-ate-130', '', () => faixa(4, 'Até <i>R$ 130</i>', [['Chocotone Recheado', '650 g · Chocolate Nobre', 'R$ 119,99'], ['Chocotone Recheado', '650 g · Ninho, Kinder ou Ninho com Nutella', 'R$ 129,99'], ['Panetone Dubai', '650 g · chocolate e pistache', 'R$ 129,99']], 47, '50% 60%', C.vi3)],
  ['05-acima', '', () => faixa(5, 'Para <i>impressionar</i>', [['Panetone de Pistache', '650 g · cobertura, recheio e grãos', 'R$ 139,99'], ['Torta Marlene', '1,8 kg · gelada, não leva trigo', 'R$ 209,00']], 59, '50% 50%', C.vi)],
  ['06-cta', '', () => Q(`<div style="position:absolute;inset:0;background:${C.pa}"></div>
    <div style="position:absolute;left:90px;right:90px;top:50%;transform:translateY(-50%);color:${C.vi};text-align:center"><div class="tit" style="font-size:130px">Escolheu?<br><i style="color:${C.ou2}">Chama a gente</i></div>
      <div style="font-size:30px;color:#5A4448;margin-top:30px;line-height:1.45">Todos os panetones vão na embalagem<br>de alto padrão. Encomendas até ${PRAZO}.</div>
      <div style="display:inline-flex;margin-top:56px;background:${C.vi};border-radius:999px;padding:26px 44px">${wa(1.3)}</div>
      <div class="hand" style="font-size:52px;margin-top:70px;color:${C.vi}">manda pra quem sempre<br>erra no presente 😅</div></div>`)],
];

// =============== 05 · Carrossel quiz: qual panetone é a sua cara? (C21/C22) ===============
const quiz = (i, pergunta, resp, p, n, pos, bg) => Q(`<div style="position:absolute;inset:0;background:${bg}"></div>
  <div style="position:absolute;right:0;top:0;bottom:0;width:440px;background:url(${F(n)}) ${pos}/cover"></div>
  <div style="position:absolute;left:72px;top:90px;bottom:120px;width:520px;display:flex;flex-direction:column;justify-content:space-between">
    <div><div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">Se você…</div>
    <div class="f" style="font-weight:700;font-size:66px;line-height:1.1;margin-top:26px">${pergunta}</div></div>
    <div><div style="width:70px;height:3px;background:${C.ou};margin-bottom:40px"></div><div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">…o seu é o</div>
    <div class="tit" style="font-size:96px;margin-top:18px">${resp}</div>
    <div style="font-size:26px;margin-top:22px;opacity:.88">${p.peso} · ${p.preco}</div></div></div>
  <div style="position:absolute;left:72px;bottom:60px;font-family:Figtree;font-weight:800;font-size:24px;opacity:.75">${String(i).padStart(2, '0')} / 06</div>`);
const QUIZ = [
  ['01-capa', '(C21/C22) Quiz que pede comentário', () => Q(`${foto(142, '50% 35%')}${grad('linear-gradient(180deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,0) 30%,rgba(0,0,0,0) 55%,rgba(40,5,11,.9) 85%)')}
    <div style="position:absolute;left:60px;right:60px;top:60px">${nat(['qual panetone', 'é a sua cara?'], { tam: 70 })}</div>
    <div style="position:absolute;left:72px;right:72px;bottom:70px;text-align:center"><div style="font-size:30px">Arrasta e comenta qual saiu pra você 👇</div><div style="margin-top:20px;display:flex;justify-content:center">${marca(C.cr, .8)}</div></div>`)],
  ['02-chocolatra', '', () => quiz(2, 'acha que chocolate nunca é demais', 'Chocotone <i>Recheado</i>', P.choco, 20, '50% 50%', C.vi3)],
  ['03-pistache', '', () => quiz(3, 'pede pistache em tudo, até no sorvete', 'Panetone <i>de Pistache</i>', P.pist, 11, '50% 50%', C.ve)],
  ['04-dubai', '', () => quiz(4, 'não consegue escolher entre chocolate e pistache', 'Panetone <i>Dubai</i>', P.dubai, 83, '50% 60%', C.vi)],
  ['05-mini', '', () => quiz(5, 'quer dar um presente pra cada pessoa da firma', 'Mini <i>Panetone</i>', P.mini, 101, '50% 50%', C.vi3)],
  ['06-cta', '', () => Q(`${foto(136, '50% 40%')}${grad('linear-gradient(180deg,rgba(0,0,0,.2),rgba(40,5,11,.85))')}
    <div style="position:absolute;left:60px;right:60px;bottom:120px">${nat(['comenta qual saiu pra você', 'e marca quem é o seu oposto 😂'], { tam: 50 })}
      <div style="margin-top:36px;text-align:center">${wa(1)}</div></div>`)],
];

// =============== 06 · Stories (9:16) ===============
const sticker = (pergunta, a, b) => `<div style="background:#fff;border-radius:34px;width:780px;margin:0 auto;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.35);font-family:Figtree;text-align:center">
  <div style="background:linear-gradient(90deg,#F7A13B,#E3355E,#A03CC8);color:#fff;font-weight:800;font-size:44px;padding:30px 30px 26px">${pergunta}</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;color:#111;font-weight:800;font-size:44px"><div style="padding:34px 0;border-right:2px solid #eee">${a}</div><div style="padding:34px 0">${b}</div></div></div>`;
const caixa = pergunta => `<div style="background:#fff;border-radius:34px;width:760px;margin:0 auto;font-family:Figtree;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35);overflow:hidden">
  <div style="background:${C.vi};color:#fff;font-weight:800;font-size:44px;padding:34px 40px;line-height:1.2">${pergunta}</div>
  <div style="color:#9a9a9a;font-weight:600;font-size:34px;padding:34px">Digite algo…</div></div>`;
const contagem = (n, dia) => R(`${foto([109, 112, 114, 113, 108][5 - n], '50% 55%', 'filter:brightness(.6)')}${grad(`linear-gradient(180deg,rgba(40,5,11,.55),rgba(40,5,11,.35) 40%,rgba(40,5,11,.9))`)}
  <div style="position:absolute;top:240px;left:0;right:0;display:flex;justify-content:center">${marca(C.cr, 1)}</div>
  <div style="position:absolute;left:0;right:0;top:560px;text-align:center"><div class="caps" style="font-size:30px;letter-spacing:.34em;color:${C.ou}">${n === 1 ? 'Falta' : 'Faltam'}</div>
    <div class="tit" style="font-size:520px;line-height:.85;letter-spacing:-.06em;margin-top:10px;${somb}">${n}</div>
    <div class="f" style="font-weight:700;font-size:72px;margin-top:6px">${n === 1 ? 'dia' : 'dias'}</div>
    <div style="font-size:34px;margin-top:24px;opacity:.92">para o fim das encomendas de Natal (${PRAZO})</div></div>
  <div style="position:absolute;left:0;right:0;bottom:300px;text-align:center"><span style="display:inline-flex;background:#fff;border-radius:22px;padding:22px 34px">${wa(1.1, '#111')}</span></div>`);
const STORIES = [
  ['01-enquete-sabor', '(N20) Enquete de sabor', () => R(`<div style="position:absolute;left:0;right:0;top:0;height:50%;background:url(${F(118)}) 50% 55%/cover"></div><div style="position:absolute;left:0;right:0;bottom:0;height:50%;background:url(${F(125)}) 50% 50%/cover"></div>
    <div style="position:absolute;left:0;right:0;top:50%;transform:translateY(-50%)">${sticker('Hoje eu levaria…', '💚 Pistache', '🍫 Chocolate')}</div>
    <div style="position:absolute;left:60px;top:230px">${arroba()}</div>`)],
  ['02-caixa-pergunta', '(N20/C21) Caixa de perguntas', () => R(`${foto(121, '50% 60%')}${grad('rgba(0,0,0,.25)')}
    <div style="position:absolute;left:0;right:0;top:420px">${caixa('Qual recheio você quer provar primeiro?')}</div>
    <div style="position:absolute;left:60px;right:60px;bottom:360px">${nat(['Chocolate Nobre · Ninho · Kinder', 'Ninho com Nutella · Pistache'], { tam: 40, bg: 'rgba(0,0,0,.6)', fg: '#fff' })}</div>`)],
  ['03-contagem-5-postar-15-12', '(N12) Contagem regressiva, postar em 15/12', () => contagem(5)],
  ['04-contagem-4-postar-16-12', '(N12) Contagem regressiva, postar em 16/12', () => contagem(4)],
  ['05-contagem-3-postar-17-12', '(N12) Contagem regressiva, postar em 17/12', () => contagem(3)],
  ['06-contagem-2-postar-18-12', '(N12) Contagem regressiva, postar em 18/12', () => contagem(2)],
  ['07-contagem-1-postar-19-12', '(N12) Contagem regressiva, postar em 19/12', () => contagem(1)],
  ['08-ultimo-dia', '(N25) Último dia de encomendas', () => R(`${foto(122, '50% 50%', 'filter:brightness(.7)')}${grad('linear-gradient(180deg,rgba(40,5,11,.3),rgba(40,5,11,.9))')}
    <div style="position:absolute;left:60px;right:60px;top:300px">${nat(['HOJE é o último dia', 'de encomendas de Natal'], { tam: 64, bg: C.ou, fg: C.vi3 })}</div>
    <div style="position:absolute;left:72px;right:72px;bottom:330px;text-align:center"><div class="tit" style="font-size:130px">Ainda dá<br><i>tempo</i></div><div style="margin-top:44px"><span style="display:inline-flex;background:#fff;border-radius:22px;padding:22px 34px">${wa(1.1, '#111')}</span></div></div>`)],
  ['09-link-pedido', 'Stories diários: link de pedido', () => R(`${foto(119, '50% 55%')}${grad('rgba(0,0,0,.2)')}
    <div style="position:absolute;left:60px;right:60px;top:300px">${nat(['bateu a vontade?', 'o pedido é por aqui 👇'], { tam: 62 })}</div>
    <div style="position:absolute;left:0;right:0;top:1180px;text-align:center"><span style="display:inline-flex;align-items:center;gap:14px;background:#fff;border-radius:16px;padding:20px 32px;font-family:Figtree;font-weight:800;font-size:40px;color:#2F7CF6">🔗 ENCOMENDAR NO WHATSAPP</span></div>`)],
];

const GRUPOS = [['01-capas-reels', REELS, 1080, 1920], ['02-feed', FEED, 1080, 1350], ['03-carrossel-cardapio', CARD, 1080, 1350], ['04-carrossel-presentes', PRES, 1080, 1350], ['05-carrossel-quiz', QUIZ, 1080, 1350], ['06-stories', STORIES, 1080, 1920]];

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
const arq = path.join(root, 'build', 'natal-60.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
const lista = [];
let erro = 0;
for (const [g, itens, w, h] of GRUPOS) for (const [nome, ref, fn] of itens) {
  const id = `${g}/${nome}`; lista.push([id, ref]);
  if (filtro && !id.includes(filtro)) continue;
  fs.mkdirSync(path.join(OUT, g), { recursive: true });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${fn()}</body></html>`);
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  const fora = await page.evaluate(([W, H]) => [...document.querySelectorAll('.pg *')].filter(e => { if (e.children.length || !e.textContent.trim()) return false; const r = e.getBoundingClientRect(); return r.width && (r.right > W - 24 || r.left < 24 || r.bottom > H - 16 || r.top < 16); }).map(e => e.textContent.trim().slice(0, 30)), [w, h]);
  if (fora.length) { erro++; console.log('⚠', id, 'encosta na borda:', fora); }
  await page.screenshot({ path: path.join(OUT, g, nome + '.png') });
  console.log('✓', id);
}
fs.writeFileSync(path.join(root, 'build', 'natal-60-lista.json'), JSON.stringify(lista, null, 1));
await browser.close();
if (erro) process.exitCode = 1;
