// Gran Dooces · Apresentação da "Feira de Fatias Recheadas" (slides 16:9, 1920×1080) para mostrar ao dono do espaço.
// Mesma linguagem do cardápio de Natal v2: bordô profundo, papel creme, dourado fino, Jost leve e Playfair itálico.
// Fotos: fotos-natal/cardapio/*.jpg (fora do git). Recheios: os do cardápio de Natal (02/12/2026).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node natal-feira.mjs → saida/feira-fatias/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'feira-fatias'); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const F = n => `url(file://${path.join(root, 'fotos-natal', 'cardapio', n + '.jpg')})`;

// ---------- conteúdo (edite aqui) ----------
const DATA = { dia: '15', mes: 'DEZEMBRO', semana: 'Terça-feira', curta: '15.12' };
const HORARIOS = [['Opção 1', 'a partir das 15h', 'Fim de tarde: pega o movimento do café e de quem sai do trabalho mais cedo.'],
  ['Opção 2', 'a partir das 18h', 'Noite: hora do lanche e do passeio, ideal para quem vem em família.']];
const RECHEIOS = [
  ['Chocolate Nobre', 'Chocotone com cobertura de chocolate e recheio de chocolate nobre.', 'recheio-close'],
  ['Ninho', 'Chocotone com cobertura de chocolate e recheio de Ninho.', 'recheio-largo'],
  ['Kinder', 'Chocotone com cobertura de chocolate e recheio de Kinder.', 'recheio-maos'],
  ['Ninho com Nutella', 'Chocotone com cobertura de chocolate e recheio de Ninho com Nutella.', 'chocotone'],
  ['Pistache', 'Cobertura de pistache, grãos e recheio de pistache.', 'pistache-close'],
  ['Dubai', 'Cobertura de chocolate, grãos e recheio de pistache.', 'dubai'],
];

const BO = '#2A0B10', BO2 = '#4A0F1C', OU = '#E2C88C', CR = '#F4EBDD', TX = '#3A2E26', PAP = '#EEE5D6';
const W = 1920, H = 1080;
const PAPEL = `url(data:image/svg+xml;base64,${Buffer.from(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .45  0 0 0 0 .36  0 0 0 0 .25  0 0 0 .09 0'/></filter><rect width='400' height='400' filter='url(%23n)'/></svg>`).toString('base64')})`;
const brilho = (px, cor = OU) => `<svg width="${px}" height="${px}" viewBox="0 0 24 24" style="display:block"><path d="M12 0C12.6 8 16 11.4 24 12C16 12.6 12.6 16 12 24C11.4 16 8 12.6 0 12C8 11.4 11.4 8 12 0Z" fill="${cor}"/></svg>`;
const brilhos = pts => pts.map(([x, y, s, o]) => `<div style="position:absolute;left:${x}px;top:${y}px;opacity:${o ?? .85}">${brilho(s)}</div>`).join('');
const escuro = h => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:radial-gradient(ellipse 90% 80% at 30% 40%,${BO2},${BO})">${h}</section>`;
const papel = h => `<section style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${PAP}">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 80% 70% at 50% 45%,#F8F2E8,#E8DCC8)"></div>${h}</section>`;
const foto = (n, css, pos = 'center', extra = '') => `<div style="position:absolute;${css};background:${F(n)} ${pos}/cover;${extra}"></div>`;
const arco = (n, css, pos = 'center') => foto(n, css, pos, 'border-radius:999px 999px 0 0;box-shadow:0 24px 50px rgba(0,0,0,.28)');
const filete = (w, cor = OU) => `<div style="position:relative;width:${w}px;height:1px;background:${cor}"><div style="position:absolute;left:50%;top:-10px;transform:translateX(-50%)">${brilho(20)}</div></div>`;
const rot = (t, cor = OU, px = 18) => `<div style="font-family:Jost;font-weight:400;font-size:${px}px;letter-spacing:.5em;color:${cor}">${t}</div>`;
const tit = (t, cor, px = 96) => `<div style="font-family:Jost;font-weight:200;font-size:${px}px;line-height:1.02;letter-spacing:.02em;text-transform:uppercase;color:${cor}">${t}</div>`;
const it = (t, cor) => `<span style="font-family:'Playfair Display';font-style:italic;font-weight:500;text-transform:none;letter-spacing:0;color:${cor}">${t}</span>`;
const txt = (t, cor, px = 26) => `<div style="font-family:Jost;font-weight:300;font-size:${px}px;line-height:1.55;color:${cor}">${t}</div>`;
let pg = 0;
const marca = (cor = CR) => `<div style="position:absolute;left:90px;top:60px;font-family:Jost;font-weight:400;font-size:17px;letter-spacing:.5em;color:${cor}">GRAN DOOCES</div>
  <div style="position:absolute;right:90px;top:60px;font-family:Jost;font-weight:300;font-size:17px;letter-spacing:.3em;color:${cor};opacity:.8">FEIRA DE FATIAS · ${String(++pg).padStart(2, '0')}</div>`;
const lista = (itens, cor, cor2, px = 25) => itens.map(([a, b], i) => `<div style="display:flex;gap:26px;align-items:baseline;padding:20px 0;border-bottom:1px solid ${cor2}55">
  <span style="font-family:'Playfair Display';font-style:italic;font-size:34px;color:${cor2};width:46px;flex:none">${String(i + 1).padStart(2, '0')}</span>
  <div><div style="font-family:Jost;font-weight:500;font-size:${px + 3}px;letter-spacing:.06em;text-transform:uppercase;color:${cor}">${a}</div>
  <div style="font-family:Jost;font-weight:300;font-size:${px}px;line-height:1.45;color:${cor};opacity:.85;margin-top:4px">${b}</div></div></div>`).join('');

const S = [
  // 1 · capa
  () => escuro(`${foto('recheio-close', 'left:840px;right:0;top:0;bottom:0', 'center 55%')}
    <div style="position:absolute;left:840px;top:0;bottom:0;width:420px;background:linear-gradient(90deg,${BO},rgba(42,11,16,0))"></div>
    ${marca()}
    <div style="position:absolute;left:110px;top:250px;width:760px">
      ${rot('EDIÇÃO DE NATAL', OU, 20)}
      <div style="margin-top:34px">${tit(`Feira de<br>fatias<br>${it('recheadas', OU)}`, CR, 128)}</div>
      <div style="margin:46px 0 34px">${filete(420)}</div>
      ${txt(`Panetones e chocotones recheados, servidos em fatias.<br>${DATA.semana}, ${DATA.dia} de dezembro.`, CR, 28)}</div>
    ${brilhos([[760, 210, 30], [800, 250, 16, .6], [1700, 900, 26, .7]])}`),
  // 2 · a ideia
  () => papel(`${marca(TX)}
    <div style="position:absolute;left:110px;top:220px;width:820px">
      ${rot('A IDEIA', '#9A7B3F')}
      <div style="margin-top:28px">${tit(`Uma tarde de ${it('Natal', '#7A1F2E')}<br>em fatias`, TX, 88)}</div>
      <div style="margin-top:40px">${txt('A Feira de Fatias leva os panetones recheados da Gran Dooces para perto das pessoas: em vez da peça inteira, cada um escolhe o sabor e prova a fatia na hora, ou leva para casa.', TX, 29)}</div>
      <div style="margin-top:22px">${txt('Uma mesa posta com cuidado, decoração de Natal e atendimento da nossa equipe. Simples de montar, bonito de ver e gostoso de visitar.', TX, 29)}</div></div>
    ${arco('pistache-largo', 'left:1150px;top:150px;width:620px;height:820px', 'center 40%')}
    ${brilhos([[1110, 130, 34, .9], [1150, 175, 18, .7]].map(([x, y, s, o]) => [x, y, s, o]))}`),
  // 3 · os recheios
  () => escuro(`${marca()}
    <div style="position:absolute;left:110px;top:150px;right:110px;display:flex;justify-content:space-between;align-items:flex-end">
      <div>${rot('O CARDÁPIO')}<div style="margin-top:22px">${tit(`Os ${it('recheios', OU)}`, CR, 84)}</div></div>
      <div style="font-family:Jost;font-weight:300;font-size:24px;color:${CR};opacity:.8;text-align:right;line-height:1.5">Seis sabores para começar.<br>Todas as fatias embaladas uma a uma.</div></div>
    <div style="position:absolute;left:110px;right:110px;top:370px;display:grid;grid-template-columns:repeat(3,1fr);gap:36px">
      ${RECHEIOS.map(([n, d], i) => `<div style="position:relative;border:1px solid ${OU}88;padding:58px 48px 62px;background:rgba(255,255,255,.03)">
        <div style="position:absolute;inset:8px;border:1px solid ${OU}33"></div>
        <div style="display:flex;align-items:baseline;gap:20px"><span style="font-family:'Playfair Display';font-style:italic;font-size:44px;color:${OU}">${String(i + 1).padStart(2, '0')}</span>
          <span style="font-family:Jost;font-weight:400;font-size:30px;letter-spacing:.12em;text-transform:uppercase;color:${CR}">${n}</span></div>
        <div style="height:1px;background:${OU};opacity:.5;margin:18px 0 16px"></div>
        <div style="font-family:Jost;font-weight:300;font-size:26px;line-height:1.5;color:${CR};opacity:.85">${d}</div></div>`).join('')}</div>`),
  // 4 · destaque pistache
  () => escuro(`${foto('pistache-close', 'inset:0', 'center 45%')}
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(24,5,9,.92) 0%,rgba(24,5,9,.7) 38%,rgba(24,5,9,0) 70%)"></div>${marca()}
    <div style="position:absolute;left:110px;top:300px;width:700px">
      ${rot('OS QUERIDINHOS')}
      <div style="margin-top:28px">${tit(`Pistache<br>e ${it('Dubai', OU)}`, CR, 110)}</div>
      <div style="margin:40px 0 30px">${filete(360)}</div>
      ${txt('Os sabores que mais chamam atenção no balcão: o pistache puro e o Dubai, chocolate com pistache. São os que fazem a fila andar e as fotos aparecerem no Instagram.', CR, 27)}</div>`),
  // 5 · data e horário
  () => papel(`${marca(TX)}
    <div style="position:absolute;left:110px;top:200px;width:680px">
      ${rot('QUANDO', '#9A7B3F')}
      <div style="font-family:Jost;font-weight:100;font-size:250px;line-height:.95;color:#7A1F2E;margin-top:20px">${DATA.curta}</div>
      <div style="margin-top:18px">${tit(`${it(DATA.semana, '#7A1F2E')}`, TX, 64)}</div>
      <div style="margin-top:24px">${txt('Próxima terça. Escolhemos juntos o horário que funciona melhor para o espaço.', TX, 27)}</div></div>
    <div style="position:absolute;left:930px;right:110px;top:200px;display:flex;flex-direction:column;gap:34px">
      ${HORARIOS.map(([o, h, d], i) => `<div style="position:relative;background:${i ? '#FBF6EE' : BO};border:1px solid ${OU};padding:44px 52px;box-shadow:0 18px 40px rgba(60,20,20,.12)">
        <div style="position:absolute;inset:10px;border:1px solid ${OU};opacity:.55;pointer-events:none"></div>
        ${rot(o.toUpperCase(), i ? '#9A7B3F' : OU, 17)}
        <div style="font-family:Jost;font-weight:200;font-size:72px;line-height:1.1;color:${i ? TX : CR};margin-top:14px">${h.replace(/(\d+h)/, `<span style="font-weight:400">$1</span>`)}</div>
        <div style="font-family:Jost;font-weight:300;font-size:23px;line-height:1.5;color:${i ? TX : CR};opacity:.85;margin-top:12px">${d}</div></div>`).join('')}</div>`),
  // 6 · como vai funcionar
  () => escuro(`${marca()}
    ${arco('mini-caixa', 'left:110px;top:200px;width:560px;height:760px')}
    <div style="position:absolute;left:780px;right:110px;top:170px">
      ${rot('ORGANIZAÇÃO')}<div style="margin-top:22px">${tit(`Como vai ${it('funcionar', OU)}`, CR, 76)}</div>
      <div style="margin-top:26px">${lista([
        ['Mesa posta de Natal', 'Toalha, suportes de bolo, plaquinhas com o nome de cada sabor e decoração na identidade da Gran Dooces.'],
        ['Fatias embaladas uma a uma', 'Com etiqueta de sabor e validade: dá para comer na hora ou levar para casa.'],
        ['Equipe própria', 'Nós montamos, atendemos, cuidamos do caixa e deixamos tudo limpo no fim.'],
        ['Pagamento fácil', 'Pix e cartão, com troco para dinheiro.'],
        ['Encomendas no local', 'Quem provar pode encomendar o panetone inteiro para o Natal.']], CR, OU, 22)}</div></div>`),
  // 7 · o que o espaço ganha
  () => papel(`${marca(TX)}
    <div style="position:absolute;left:110px;top:190px;width:760px">
      ${rot('PARCERIA', '#9A7B3F')}<div style="margin-top:22px">${tit(`O que o ${it('espaço', '#7A1F2E')}<br>ganha`, TX, 80)}</div>
      <div style="margin-top:40px">${txt('A feira é pensada para somar ao lugar, sem dar trabalho a quem nos recebe.', TX, 28)}</div>
      ${arco('chocotone-caixa', 'position:relative;margin-top:50px;width:420px;height:360px', 'center 60%').replace('position:absolute;', '')}</div>
    <div style="position:absolute;left:980px;right:110px;top:190px">${lista([
      ['Movimento', 'Gente nova conhecendo o espaço numa data especial de dezembro.'],
      ['Divulgação', 'O espaço marcado em todos os posts e stories da feira no Instagram @grandooces.'],
      ['Zero custo e zero bagunça', 'Montagem, atendimento e desmontagem por nossa conta; o espaço volta como estava.'],
      ['Clima de Natal', 'Uma mesa bonita que deixa o ambiente mais festivo e rende fotos.'],
      ['Combinado claro', 'Horário, área e regras do espaço definidos antes, por escrito.']], TX, '#9A7B3F', 22)}</div>`),
  // 8 · divulgação
  () => escuro(`${marca()}
    <div style="position:absolute;left:110px;top:170px">${rot('DIVULGAÇÃO')}<div style="margin-top:22px">${tit(`Até o ${it('grande dia', OU)}`, CR, 80)}</div></div>
    <div style="position:absolute;left:110px;right:110px;top:470px;height:1px;background:${OU};opacity:.6"></div>
    <div style="position:absolute;left:110px;right:110px;top:440px;display:grid;grid-template-columns:repeat(4,1fr);gap:40px">
      ${[['QUI · 10.12', 'Anúncio', 'Post no feed apresentando a feira, a data e o espaço parceiro.'],
         ['SEX A SEG', 'Contagem regressiva', 'Stories diários com os sabores, a montagem e enquetes.'],
         ['TER · 15.12', 'O dia', 'Stories ao vivo da mesa, da fila e das fatias saindo.'],
         ['QUA · 16.12', 'Obrigado', 'Post de agradecimento ao espaço e aos clientes, com as melhores fotos.']].map(([d, t, x]) => `<div>
        <div style="width:60px;height:60px;display:grid;place-items:center;background:${BO};border:1px solid ${OU};border-radius:50%">${brilho(26)}</div>
        <div style="font-family:Jost;font-weight:400;font-size:18px;letter-spacing:.3em;color:${OU};margin-top:30px">${d}</div>
        <div style="font-family:'Playfair Display';font-style:italic;font-weight:500;font-size:42px;color:${CR};margin-top:12px">${t}</div>
        <div style="font-family:Jost;font-weight:300;font-size:23px;line-height:1.5;color:${CR};opacity:.85;margin-top:12px">${x}</div></div>`).join('')}</div>`),
  // 9 · o que precisamos
  () => papel(`${marca(TX)}
    <div style="position:absolute;left:110px;top:190px;width:700px">
      ${rot('LOGÍSTICA', '#9A7B3F')}<div style="margin-top:22px">${tit(`Do que a ${it('gente precisa', '#7A1F2E')}`, TX, 80)}</div>
      <div style="margin-top:40px">${txt('Pouca coisa. A estrutura da feira é toda nossa.', TX, 28)}</div></div>
    <div style="position:absolute;left:110px;right:110px;top:560px;display:grid;grid-template-columns:repeat(4,1fr);gap:30px">
      ${[['Área', 'Um cantinho para 1 ou 2 mesas, em local de passagem.'], ['Montagem', 'Acesso cerca de 1 hora antes do início.'],
         ['Energia', 'Uma tomada próxima, se possível, para a iluminação da mesa.'], ['Regras do espaço', 'O que pode e o que não pode, para seguirmos à risca.']]
        .map(([t, x]) => `<div style="position:relative;background:#FBF6EE;border:1px solid ${OU};padding:36px 34px 40px">
          <div style="position:absolute;inset:8px;border:1px solid ${OU};opacity:.5"></div>
          <div style="font-family:'Playfair Display';font-style:italic;font-weight:500;font-size:38px;color:#7A1F2E">${t}</div>
          <div style="height:1px;background:${OU};margin:16px 0"></div>
          <div style="font-family:Jost;font-weight:300;font-size:23px;line-height:1.5;color:${TX}">${x}</div></div>`).join('')}</div>`),
  // 10 · encerramento
  () => escuro(`${foto('recheio-mini', 'left:1100px;right:0;top:0;bottom:0', 'center')}
    <div style="position:absolute;left:1100px;top:0;bottom:0;width:360px;background:linear-gradient(90deg,${BO},rgba(42,11,16,0))"></div>${marca()}
    <div style="position:absolute;left:110px;top:300px;width:900px">
      ${rot('OBRIGADO')}
      <div style="margin-top:30px">${tit(`Vamos fazer<br>esse ${it('Natal', OU)}<br>juntos?`, CR, 110)}</div>
      <div style="margin:44px 0 30px">${filete(420)}</div>
      ${txt('Gran Dooces · @grandooces · (87) 99975-0430', CR, 26)}</div>
    ${brilhos([[980, 260, 30], [1020, 300, 16, .6]])}`),
];

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage({ viewport: { width: W, height: H } });
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Jost:wght@100;200;300;400;500&family=Playfair+Display:ital,wght@1,500&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:${W}px}section{page-break-after:always}</style>`;
const secs = S.map(f => f());
fs.writeFileSync(path.join(OUT, 'apresentacao.html'), `<!doctype html><html><head>${HEAD}</head><body>${secs.join('')}</body></html>`);
await page.goto('file://' + path.join(OUT, 'apresentacao.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(500);
const els = await page.$$('section');
for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(OUT, String(i + 1).padStart(2, '0') + '.png') });
await page.pdf({ path: path.join(OUT, 'Gran-Dooces-Feira-de-Fatias.pdf'), width: `${W}px`, height: `${H}px`, printBackground: true });
await browser.close();
console.log('✓', els.length, 'slides');
