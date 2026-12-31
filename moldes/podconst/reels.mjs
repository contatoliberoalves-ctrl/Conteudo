// Reels 1080×1920 da campanha do site e do Desafio Esquenta, na identidade do site/app do Podconst
// (kit-site.mjs: Poppins, navy, azul, menta). Sem narração: só trilha e texto na tela. Os prints do site e
// do app ficam em fotos/ (fora do git): pc-*.jpg (computador, mostrados numa janela de navegador, sem
// distorcer) e cel-*.jpg (celular, numa moldura de celular).
// Cada reel é uma lista de cenas em HTML animado (CSS), capturadas quadro a quadro (30 fps) e montadas com
// ffmpeg. A trilha fica em saida/reels/musica/ (gerada no ElevenLabs Music, sem voz).
//
// Uso (nuvem): CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node reels.mjs [id]
// Saída: saida/reels/<id>.mp4 e saida/reels/<id>-capa.jpg.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { C, FUNDO, FONTES, kitCss, pecas, PILL, XP, CHECK, CMT, QUOTE, DEPO } from './kit-site.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(root, 'saida', 'reels');
const FPS = 30;
const { win, fone, fig, foto } = pecas('../../fotos');

// ---------------------------------------------------------------- peças animadas
// Camada animada que cobre a cena (os filhos se posicionam dentro dela)
const L = (cls, a, html, est = '') => `<div class="${cls}" style="position:absolute;inset:0;--a:${a}s;${est}">${html}</div>`;
const AT = (est, html) => `<div style="position:absolute;${est}">${html}</div>`;
// Título com entrada palavra por palavra; *trecho* sai em destaque
function TIT(txt, tam = 118, a = 0.15, passo = 0.07, est = '') {
  let i = 0, dest = false;
  const pal = txt.split(/(\s+|<br>)/).filter(p => p && !/^\s+$/.test(p)).map(p => {
    if (p === '<br>') return '<br>';
    let w = p;
    if (w.startsWith('*')) { dest = true; w = w.slice(1); }
    const fecha = w.endsWith('*'); if (fecha) w = w.slice(0, -1);
    const s = `<span class="w${dest ? ' em' : ''}" style="--a:${(a + passo * i++).toFixed(2)}s">${w}</span>`;
    if (fecha) dest = false;
    return s;
  });
  return `<div class="k-h" style="font-size:${tam}px;${est}">${pal.join(' ')}</div>`;
}
const TOPO = (dir = '') => `<div class="topo"><img src="${foto('logo-app.png')}" alt="">${dir}</div>`;
const CENA = (fundo, d, corpo, v = '') => ({ fundo, d, corpo, v });

// Cena final: comenta DESAFIO
const CTA = (fundo = 'site', titulo = 'Comenta *DESAFIO*<br>que a gente te<br>manda o link.', d = 4.6) => CENA(fundo, d, `
${TOPO(PILL('<b>Grátis</b> · OAB 48'))}
${AT('left:80px;right:80px;top:330px', TIT(titulo, 112, 0.1, 0.06))}
${L('pop', 0.8, AT('left:80px;top:860px;transform:rotate(-3deg)', CMT('DESAFIO')))}
${L('sobe', 0.5, fig('apontando-esquerda', 'right:-10px;top:1020px;height:640px'))}
${L('sobe', 1.4, AT('left:80px;top:1180px', `<div class="k-p" style="font-size:32px;max-width:520px">Natália Valença e Líbero Filho<br><b style="color:${fundo === 'claro' ? C.ink : '#fff'}">Desafio Esquenta OAB 48</b></div>`))}`, 'v3');

// ---------------------------------------------------------------- reels
const R = [];

// 1. O site no ar
R.push({ id: 'reel-1-site-no-ar', titulo: 'O site do Podconst está no ar', musica: 'd-app.mp3', cenas: [
  CENA('site', 2.6, `
${TOPO(PILL('<i class="ponto"></i>Site novo'))}
${AT('left:80px;right:80px;top:520px', `<div class="k-eye sobe" style="--a:0s"><i></i>Novidade</div>${TIT('O site do<br>Podconst<br>*está no ar.*', 150, 0.2, 0.09, 'margin-top:34px')}`)}
${L('sobe', 1.0, AT('left:80px;top:1240px', PILL('Tudo da 2ª fase de <b>Constitucional</b>')))}`),
  CENA('site', 3.4, `
${TOPO(PILL('<i class="ponto"></i>Site novo'))}
${AT('left:80px;right:80px;top:300px', TIT('A sua OAB agora<br>tem *endereço.*', 96, 0.1))}
${L('entra zoom', 0.3, win('pc-site-hero.jpg', 'left:40px;top:760px', { w: 1000, h: 870, z: 1.3, x0: 170 }))}
${L('lado', 0.8, fone('cel-site-hero.jpg', 'left:690px;top:1000px', { w: 330 }))}`, 'v2'),
  CENA('claro', 2.8, `
${TOPO(PILL('<b>01</b> · Calendário'))}
${AT('left:80px;right:80px;top:300px', TIT('Cada data do Exame,<br>*no seu tempo.*', 92, 0.1))}
${L('entra', 0.2, win('pc-site-calendario.jpg', 'left:40px;top:700px', { w: 1000, h: 870, y0: 0, y1: 220, a: 0.6, dur: 2, z: 1.3, x0: 170 }))}`, 'v2'),
  CENA('site', 2.8, `
${TOPO(PILL('<b>02</b> · Peças cobradas'))}
${AT('left:80px;right:80px;top:300px', TIT('Todas as peças<br>*já cobradas.*', 100, 0.1))}
${L('entra', 0.2, win('pc-site-pecas.jpg', 'left:40px;top:700px', { w: 1000, h: 870, y0: 0, y1: 200, a: 0.6, dur: 2, z: 1.3, x0: 170 }))}`, 'v2'),
  CENA('site', 2.8, `
${TOPO(PILL('<b>03</b> · Aprovados'))}
${AT('left:80px;right:80px;top:300px', TIT('29 aprovados<br>*contando como foi.*', 96, 0.1))}
${L('entra', 0.2, win('pc-site-aprovados.jpg', 'left:40px;top:700px', { w: 1000, h: 870, y0: 0, y1: 260, a: 0.6, dur: 2, z: 1.3, x0: 170 }))}`, 'v2'),
  CENA('azul', 3.4, `
${TOPO(PILL('<i class="ponto"></i>Desafio gratuito'))}
${AT('left:80px;right:80px;top:300px', TIT('E o *Desafio<br>Esquenta*<br>é grátis.', 112, 0.1))}
${L('sobe', 0.4, fone('cel-desafio-jornada.jpg', 'left:330px;top:800px;transform:rotate(4deg)', { w: 440 }))}
${L('pop', 1.2, AT('left:90px;top:1100px;transform:rotate(-6deg)', XP('+30 XP')))}`, 'v3'),
  CTA('site'),
] });

// 2. Tour do site pelo computador
const TOUR = (n, rot, tit, img, y1 = 0, fundo = 'site') => CENA(fundo, 2.7, `
${TOPO(PILL(`<b>${n}</b> · ${rot}`))}
${AT('left:80px;right:80px;top:310px', TIT(tit, 96, 0.08, 0.06))}
${L('troca', 0, win(img, 'left:40px;top:740px', { w: 1000, h: 870, y0: 0, y1, a: 0.4, dur: 2.2, z: 1.3, x0: 170 }))}
${L('cursor', 0.7, AT('left:640px;top:1180px', `<div class="mouse"></div>`))}`, 'v4');
R.push({ id: 'reel-2-tour-site', titulo: 'Tour pelo site novo', musica: 'a-lancamento.mp3', cenas: [
  CENA('site', 2.8, `
${TOPO(PILL('<i class="ponto"></i>Site novo'))}
${AT('left:80px;right:80px;top:300px', TIT('Vem conhecer<br>o site *por dentro.*', 110, 0.15))}
${L('entra zoom', 0.5, win('pc-site-hero.jpg', 'left:40px;top:760px', { w: 1000, h: 870, z: 1.3, x0: 170 }))}`),
  TOUR('01', 'Cursos e materiais', 'Do primeiro contato<br>*à carteira.*', 'pc-site-cursos.jpg', 200, 'claro'),
  TOUR('02', 'Números da OAB', 'Os números oficiais<br>*sem achismo.*', 'pc-site-numeros.jpg', 200),
  TOUR('03', 'Calendário', 'As datas do<br>*48º e do 49º.*', 'pc-site-calendario.jpg', 200, 'claro'),
  TOUR('04', 'Peças cobradas', 'A banca gira em torno<br>de *poucas peças.*', 'pc-site-pecas.jpg', 200),
  TOUR('05', 'Aprovados', '29 aprovados<br>*em Constitucional.*', 'pc-site-aprovados.jpg', 240),
  TOUR('06', 'Desafios', 'E o desafio<br>*já liberado.*', 'pc-site-desafios.jpg', 120, 'claro'),
  CTA('site', 'Quer o link?<br>Comenta<br>*DESAFIO.*'),
] });

// 3. Site + plataforma: do site para dentro do desafio
R.push({ id: 'reel-3-site-e-desafio', titulo: 'Do site para dentro do desafio', musica: 'c-historia.mp3', cenas: [
  CENA('site', 2.8, `
${TOPO(PILL('<i class="ponto"></i>Site + desafio'))}
${AT('left:80px;right:80px;top:300px', TIT('Primeiro, *o site.*', 120, 0.15))}
${AT('left:80px;right:80px;top:470px', `<div class="k-p sobe" style="--a:.6s">Calendário, números, peças e aprovados.</div>`)}
${L('entra zoom', 0.4, win('pc-site-hero.jpg', 'left:40px;top:760px', { w: 1000, h: 870, z: 1.3, x0: 170 }))}`),
  CENA('claro', 2.8, `
${TOPO(PILL('<i class="ponto"></i>Site + desafio'))}
${AT('left:80px;right:80px;top:300px', TIT('Depois, *o desafio.*', 120, 0.1))}
${L('entra', 0.3, win('pc-desafio-jornada.jpg', 'left:40px;top:700px', { w: 1000, h: 870, url: 'podconst · desafio esquenta', z: 1.3, x0: 0 }))}`, 'v2'),
  CENA('azul', 3.2, `
${TOPO(PILL('Questões de treino'))}
${AT('left:80px;right:80px;top:300px', TIT('Responde<br>*a questão…*', 112, 0.1))}
${L('sobe', 0.3, fone('cel-desafio-questao.jpg', 'left:270px;top:720px', { w: 540 }))}
${L('toque', 1.9, AT('left:640px;top:1140px', '<div class="dedo"></div>'))}`, 'v3'),
  CENA('azul', 3.0, `
${TOPO(PILL('Questões de treino'))}
${AT('left:80px;right:80px;top:300px', TIT('…e ganha<br>*+30 XP.*', 120, 0.1))}
${L('', 0, fone('cel-desafio-acerto.jpg', 'left:270px;top:720px', { w: 540 }))}
${L('pop', 0.9, AT('left:70px;top:1000px;transform:rotate(-6deg)', XP('+30 XP')))}
${L('', 0.9, CONFETE())}`),
  CENA('claro', 2.8, `
${TOPO(PILL('Seu painel'))}
${AT('left:80px;right:80px;top:300px', TIT('Sobe na jornada<br>*a cada acerto.*', 100, 0.1))}
${L('entra zoom', 0.3, win('pc-desafio-jornada-xp.jpg', 'left:40px;top:700px', { w: 1000, h: 870, y0: 0, y1: 520, a: 0.7, dur: 1.8, url: 'podconst · desafio esquenta', z: 1.3, x0: 0 }))}`, 'v2'),
  CENA('site', 2.8, `
${TOPO(PILL('Bônus'))}
${AT('left:80px;right:80px;top:300px', TIT('E ainda tem<br>*ao vivo com a gente.*', 100, 0.1))}
${L('sobe', 0.4, AT('left:80px;right:80px;top:740px', `<div style="display:grid;gap:30px">${CHECK('<b>Encontros ao vivo</b> ao meio-dia')}${CHECK('<b>Quizzes</b> que liberam insígnias')}${CHECK('<b>Escolha da 2ª fase</b> em 12 perguntas')}</div>`))}
${L('sobe', 0.7, fig('boas-vindas', 'right:20px;top:1080px;height:560px'))}`),
  CTA('azul'),
] });

// 4. Desafio: vai encarar sozinho?
const DOR = (t, a) => `<div class="dor sobe" style="--a:${a}s"><i>×</i>${t}</div>`;
R.push({ id: 'reel-4-desafio-sozinho', titulo: 'Vai encarar a 2ª fase sozinho?', musica: 'c-historia.mp3', cenas: [
  CENA('site', 3.0, `
${TOPO()}
${AT('left:80px;right:80px;top:560px', TIT('Vai encarar<br>a 2ª fase<br>*sozinho?*', 140, 0.2, 0.1))}`),
  CENA('site', 3.4, `
${TOPO()}
${AT('left:80px;right:80px;top:330px', TIT('Estudar sozinho<br>é *assim:*', 100, 0.05))}
${AT('left:80px;right:80px;top:700px', `<div style="display:grid;gap:30px">${DOR('Sem saber o que mais cai', 0.6)}${DOR('Sem ninguém corrigindo', 1.1)}${DOR('Sem ritmo até a prova', 1.6)}</div>`)}
${L('sobe', 0.4, fig('duvida', 'left:50%;margin-left:-260px;top:1060px;height:560px'))}`, 'v4'),
  CENA('azul', 3.0, `
${TOPO(PILL('<i class="ponto"></i>Desafio gratuito'))}
${AT('left:80px;right:80px;top:330px', TIT('No *Desafio<br>Esquenta*<br>é diferente.', 112, 0.1))}
${L('sobe', 0.5, fone('cel-desafio-jornada.jpg', 'left:300px;top:900px;transform:rotate(4deg)', { w: 470 }))}`, 'v3'),
  CENA('claro', 3.2, `
${TOPO(PILL('Desafio Esquenta'))}
${AT('left:80px;right:80px;top:300px', TIT('Toda questão com<br>*gabarito comentado.*', 92, 0.1))}
${L('sobe', 0.3, fone('cel-desafio-acerto.jpg', 'left:110px;top:680px;transform:rotate(-4deg)', { w: 430 }))}
${L('sobe', 0.6, fone('cel-desafio-questao.jpg', 'left:560px;top:740px;transform:rotate(4deg)', { w: 410 }))}
${L('pop', 1.2, AT('left:350px;top:1360px', XP('+30 XP')))}`, 'v2'),
  CENA('site', 3.0, `
${TOPO(PILL('Ao vivo'))}
${AT('left:80px;right:80px;top:300px', TIT('Encontros ao vivo<br>*com Natália e Líbero.*', 92, 0.1))}
${L('sobe', 0.4, fig('aula-com-vade', 'left:50%;margin-left:-330px;top:640px;height:900px'))}`, 'v2'),
  CENA('site', 3.8, `
${TOPO(PILL('<b>29</b> aprovados'))}
${AT('left:80px;right:80px;top:300px', TIT('Quem treinou com a<br>gente, *passou.*', 92, 0.1))}
${L('sobe', 0.5, AT('left:80px;right:80px;top:640px', QUOTE(DEPO.tigra)))}
${L('sobe', 1.1, AT('left:80px;right:80px;top:980px', QUOTE(DEPO.marcos)))}`, 'v3'),
  CTA('azul', 'Não encare sozinho.<br>Comenta<br>*DESAFIO.*'),
] });

// 5. Desafio em 4 passos
const PASSO = (n, tit, corpo, fundo) => CENA(fundo, 3.0, `
${TOPO(PILL('<i class="ponto"></i>Desafio Esquenta'))}
${L('gira', 0.05, AT('left:80px;top:290px', `<div class="k-passo" style="width:150px;height:150px;font-size:76px;border-radius:40px">${n}</div>`))}
${AT('left:80px;right:80px;top:480px', TIT(tit, 104, 0.25))}
${corpo}`, 'v2');
R.push({ id: 'reel-5-desafio-4-passos', titulo: 'Entre no Desafio Esquenta em 4 passos', musica: 'd-app.mp3', cenas: [
  CENA('azul', 2.8, `
${TOPO(PILL('<i class="ponto"></i>Desafio gratuito'))}
${AT('left:80px;right:80px;top:420px', TIT('Entra no<br>*Desafio Esquenta*<br>em 4 passos.', 124, 0.15, 0.08))}
${L('sobe', 0.9, fig('boas-vindas', 'left:50%;margin-left:-290px;top:1060px;height:620px'))}`),
  PASSO('1', 'Comenta<br>*DESAFIO*', `
${L('pop', 0.7, AT('left:80px;top:860px;transform:rotate(-3deg)', CMT('DESAFIO')))}
${L('sobe', 1.3, AT('left:80px;top:1120px', `<div class="k-card" style="padding:32px 40px;width:640px;font-size:34px;line-height:1.4"><b style="display:block;font-size:26px;color:${C.blue};letter-spacing:.12em">DIRECT</b>Oi! Aqui está o link do Desafio Esquenta.</div>`))}`, 'claro'),
  PASSO('2', 'Cria sua<br>*conta grátis*', `
${L('entra', 0.5, win('pc-cadastro.jpg', 'left:40px;top:830px', { w: 1000, h: 870, z: 1.3, x0: 220 }))}`, 'site'),
  PASSO('3', 'Responde e<br>*ganha XP*', `
${L('sobe', 0.5, fone('cel-desafio-acerto.jpg', 'left:300px;top:820px', { w: 480 }))}
${L('pop', 1.6, AT('left:70px;top:1180px;transform:rotate(-6deg)', XP('+30 XP')))}`, 'azul'),
  PASSO('4', 'Sobe na<br>*jornada*', `
${L('entra', 0.5, win('pc-desafio-jornada-xp.jpg', 'left:40px;top:830px', { w: 1000, h: 870, y0: 0, y1: 520, a: 1.0, dur: 1.6, url: 'podconst · desafio esquenta', z: 1.3, x0: 0 }))}`, 'claro'),
  CTA('site', 'Passo 1 começa<br>agora: comenta<br>*DESAFIO.*'),
] });

export const REELS = R;

// ---------------------------------------------------------------- confete
function CONFETE(n = 44) {
  let semente = 7;
  const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => `<i class="conf" style="left:${(rnd() * 100).toFixed(1)}%;--b:${(rnd() * 0.5).toFixed(2)}s;--dx:${((rnd() - .5) * 300).toFixed(0)}px;--r:${(rnd() * 900).toFixed(0)}deg;background:${[C.mint, C.gold, '#fff', '#3fa1ff', C.coral][Math.floor(rnd() * 5)]};width:${14 + rnd() * 12}px;height:${20 + rnd() * 16}px"></i>`).join('');
}

// ---------------------------------------------------------------- estilo das cenas
const ez = 'cubic-bezier(.2,.9,.25,1)';
const anim = (nome, d, curva = ez) => `animation:${nome} ${d}s ${curva} calc(var(--t0) + var(--a,0s)) both`;
const css = kitCss(`
html,body{width:1080px;height:1920px;overflow:hidden;background:#000}
.cena{position:absolute;inset:0;overflow:hidden;display:none;font-family:Poppins,sans-serif;animation:cenaIn .55s ${ez} var(--t0) both}
.cena.v2{animation-name:cenaIn2}.cena.v3{animation-name:cenaIn3}.cena.v4{animation-name:cenaIn4;animation-duration:.35s}
@keyframes cenaIn{from{opacity:0}to{opacity:1}}
@keyframes cenaIn2{from{transform:translateX(100%)}to{transform:none}}
@keyframes cenaIn3{from{clip-path:circle(0% at 50% 50%)}to{clip-path:circle(150% at 50% 50%)}}
@keyframes cenaIn4{from{opacity:.4}to{opacity:1}}
.w{display:inline-block;${anim('palavra', .55)}}
.w.em{color:#2ee6d6}.claro .w.em{color:${C.blue}}.azul .w.em{color:${C.mint}}
.topo{position:absolute;top:150px;left:80px;right:80px;display:flex;align-items:center;justify-content:space-between;z-index:30}
.topo img{height:84px}
.ponto{width:14px;height:14px;border-radius:50%;background:${C.mint};display:block;box-shadow:0 0 0 6px #06e8ce33}
.k-pill{font-size:30px;padding:14px 26px}
.k-p{font-size:40px}
.k-win .bar{height:64px}.k-win .bar span{font-size:22px;height:38px}
.sobe{${anim('sobe', .7)}}
.pop{${anim('pop', .6, 'cubic-bezier(.3,1.6,.5,1)')}}
.lado{${anim('lado', .7)}}
.gira{${anim('gira', .7, 'cubic-bezier(.3,1.5,.5,1)')}}
.entra{${anim('entra', .8)}}
.troca{${anim('troca', .45)}}
.zoom .k-win{animation:zoom 3.4s ease-out calc(var(--t0) + var(--a,0s)) both;transform-origin:30% 0}
.rola{animation:rola var(--dur) cubic-bezier(.45,0,.3,1) calc(var(--t0) + var(--a,0s)) both}
.cursor{${anim('cursor', 1.4, 'cubic-bezier(.5,0,.3,1)')}}
.mouse{width:54px;height:66px;background:#fff;clip-path:polygon(0 0,0 80%,22% 62%,38% 100%,52% 94%,37% 57%,66% 57%);filter:drop-shadow(0 4px 6px #0008)}
.toque{${anim('toque', .9)}}
.dedo{width:90px;height:90px;border-radius:50%;background:#06e8ce55;border:5px solid #fff;box-shadow:0 10px 20px #0005}
.conf{position:absolute;top:-60px;animation:conf 2.4s cubic-bezier(.25,.6,.5,1) calc(var(--t0) + var(--a,0s) + var(--b,0s)) both;z-index:40}
.dor{display:flex;align-items:center;gap:24px;font-size:54px;font-weight:600;color:#c9d6ea}
.dor i{flex:none;width:64px;height:64px;border-radius:18px;background:#ff6b5e26;color:${C.coral};display:grid;place-items:center;font-style:normal;font-weight:800;font-size:44px}
.k-check{font-size:42px}.k-check i{width:58px;height:58px}
.k-quote p{font-size:34px}
@keyframes palavra{from{opacity:0;transform:translateY(60%);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes sobe{from{opacity:0;transform:translateY(120px)}to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
@keyframes lado{from{opacity:0;transform:translateX(-200px)}to{opacity:1;transform:none}}
@keyframes gira{from{opacity:0;transform:rotate(-30deg) scale(.3)}to{opacity:1;transform:none}}
@keyframes entra{from{opacity:0;transform:translateY(220px) scale(.94)}to{opacity:1;transform:none}}
@keyframes troca{from{opacity:0;transform:translateX(90px)}to{opacity:1;transform:none}}
@keyframes zoom{from{transform:scale(1)}to{transform:scale(1.07)}}
@keyframes rola{from{transform:translateY(var(--y0))}to{transform:translateY(var(--y1))}}
@keyframes cursor{0%{opacity:0;transform:translate(260px,240px)}30%{opacity:1}100%{opacity:1;transform:none}}
@keyframes toque{0%{opacity:0;transform:scale(1.8)}40%{opacity:1;transform:scale(.8)}100%{opacity:0;transform:scale(1.3)}}
@keyframes conf{from{transform:translate(0,0) rotate(0)}to{transform:translate(var(--dx),2100px) rotate(var(--r))}}
#barra{position:absolute;left:0;top:0;height:8px;background:${C.mint};z-index:99;transform-origin:left;animation:barra var(--total) linear 0s both}
@keyframes barra{from{transform:scaleX(0)}to{transform:scaleX(1)}}
`);

const base = c => `<div style="position:absolute;inset:0;background:${FUNDO[c.fundo]}"></div><div class="k-grade"></div>${c.corpo}`;

// ---------------------------------------------------------------- montagem
async function gerar(browser, reel) {
  let t = 0;
  const partes = reel.cenas.map(c => { const p = { ...c, t0: t, t1: t + c.d }; t += c.d; return p; });
  const total = +t.toFixed(2);
  const cls = { site: 'site', claro: 'claro', azul: 'azul' };
  const corpo = partes.map((p, i) => `<section class="cena k ${cls[p.fundo]} ${p.v}" data-ini="${p.t0}" data-fim="${i === partes.length - 1 ? total + 1 : p.t1}" style="--t0:${p.t0.toFixed(3)}s">${base(p)}</section>`).join('\n');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8">${FONTES}<style>${css}</style></head><body style="--total:${total}s"><div id="barra"></div>${corpo}</body></html>`;
  const build = path.join(root, 'build', 'reels');
  fs.mkdirSync(build, { recursive: true });
  const arq = path.join(build, reel.id + '.html');
  fs.writeFileSync(arq, html);
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto('file://' + arq);
  await pg.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))]));
  await pg.waitForTimeout(400);
  fs.mkdirSync(OUT, { recursive: true });
  if (process.env.PREVIA) { // PREVIA=1: só uma foto do fim de cada cena, em saida/reels/previa/
    const dir = path.join(OUT, 'previa'); fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < partes.length; i++) {
      const s = partes[i].t1 - 0.05;
      await pg.evaluate(s => { document.querySelectorAll('.cena').forEach(c => { c.style.display = s >= +c.dataset.ini && s < +c.dataset.fim ? 'block' : 'none'; }); document.getAnimations().forEach(a => { a.pause(); a.currentTime = s * 1000; }); }, s);
      await pg.screenshot({ path: path.join(dir, `${reel.id}-${i + 1}.jpg`), type: 'jpeg', quality: 80 });
    }
    await pg.close();
    return total;
  }
  const mudo = path.join(OUT, reel.id + '-mudo.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mudo], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fim = new Promise((ok, erro) => ff.on('close', c => (c ? erro(new Error('ffmpeg ' + c)) : ok())));
  const n = Math.round(total * FPS);
  const qCapa = Math.round(Math.min(2.0, partes[0].t1 - 0.2) * FPS);
  for (let q = 0; q < n; q++) {
    const s = q / FPS;
    await pg.evaluate(s => {
      document.querySelectorAll('.cena').forEach(c => { c.style.display = s >= +c.dataset.ini && s < +c.dataset.fim ? 'block' : 'none'; });
      document.getAnimations().forEach(a => { a.pause(); a.currentTime = s * 1000; });
    }, s);
    const img = await pg.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
    if (q === qCapa) fs.writeFileSync(path.join(OUT, reel.id + '-capa.jpg'), img);
  }
  ff.stdin.end();
  await fim;
  await pg.close();
  const musica = path.join(OUT, 'musica', reel.musica);
  const fade = `afade=t=in:d=0.3,afade=t=out:st=${(total - 1.4).toFixed(2)}:d=1.4`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mudo, '-stream_loop', '-1', '-i', musica, '-filter_complex', `[1:a]atrim=0:${total},volume=1.42,${fade},alimiter=limit=0.95[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(total), '-movflags', '+faststart', path.join(OUT, reel.id + '.mp4')]);
  fs.rmSync(mudo);
  return total;
}

if (process.argv[1] && process.argv[1].endsWith('reels.mjs')) {
  const filtro = process.argv[2];
  const launch = {};
  if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
  if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
  const browser = await chromium.launch(launch);
  for (const r of REELS) {
    if (filtro && r.id !== filtro) continue;
    const t0 = Date.now();
    const total = await gerar(browser, r);
    console.log('✓', r.id, `${total.toFixed(1)} s`, `(${((Date.now() - t0) / 1000).toFixed(0)} s para gerar)`);
  }
  await browser.close();
}
