// Reels 1080×1920 da campanha de lançamento do site e do Desafio Esquenta (PodConst).
// Cada reel é uma lista de cenas em HTML animado (CSS), capturadas quadro a quadro (30 fps) e montadas
// com ffmpeg. A narração sai da voz do Líbero no ElevenLabs (api.elevenlabs.io, credencial injetada pelo
// proxy da sessão) e a trilha fica em saida/reels/musica/ (gerada no ElevenLabs Music).
//
// Uso (nuvem): CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node reels.mjs [id]
// Saída: saida/reels/<id>.mp4 (voz + trilha), saida/reels/<id>-so-trilha.mp4 e saida/reels/<id>-capa.jpg.
// O áudio de cada fala fica em cache em saida/reels/voz/ (refeito só quando o texto muda).
// Precisa de fotos/ (fora do git): figurinhas fig-*.png e telas tela-*.png (ver lancamento.mjs).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { LOGO, AZUL, MAG, NAVY, AMAR, BRANCO, TINTA } from './posts.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(root, 'saida', 'reels');
const VOZ_ID = 'CufYHxMjViVAOdW9jhL7'; // Líbero Filho (voz profissional na conta ElevenLabs)
const FPS = 30;
const ROSA = '#e224d6';
const F = n => `../../fotos/${n}`;

// ---------------------------------------------------------------- peças visuais
const FAIXA = (txt, bg, cor, tam, rot = -2, extra = '') => `<div class="bb" style="display:inline-block;background:${bg};color:${cor};font-size:${tam}px;line-height:1;padding:14px 30px 0;transform:rotate(${rot}deg);${extra}">${txt}</div>`;
// y0/y1: rolagem da tela em px da página no celular (390 px de largura), convertidos para o tamanho do celular desenhado.
const FONE = (img, estilo, y0 = 0, y1 = 0, a = 0, dur = 3) => {
  const k = ((+(estilo.match(/width:(\d+)px/) || [0, 426])[1]) - 36) / 390;
  const p0 = Math.round(y0 * k), p1 = Math.round(y1 * k);
  return `<div class="fone" style="${estilo}"><div class="ilha"></div><div class="tela-f"><img src="${F(img)}" alt="" class="${p1 !== p0 ? 'rola' : ''}" style="--y0:-${p0}px;--y1:-${p1}px;--a:${a}s;--dur:${dur}s;transform:translateY(-${p0}px)"></div></div>`;
};
const FIG = (n, estilo, cls = 'sobe', a = 0) => `<div class="${cls}" style="position:absolute;${estilo};--a:${a}s"><img class="fig" src="${F('fig-' + n + '.png')}" alt="" style="height:100%;width:auto"></div>`;
const ETIQ = `<div class="etq"><div style="background:${AMAR}">@LIBERO<span>FILHO</span></div><div style="background:${ROSA};margin-left:60px">@NATALIA<span>VALENCA</span></div></div>`;
const BLUR = (txt, cor, estilo) => `<div class="blur flut" style="${estilo};color:${cor}">${txt}</div>`;
const SELO = (txt, bg, cor, estilo, a = 0) => `<div class="pop" style="position:absolute;${estilo};--a:${a}s;z-index:8"><div class="bb" style="background:${bg};color:${cor};font-size:76px;line-height:1;padding:14px 26px 4px;box-shadow:0 18px 36px rgba(5,10,40,.35);transform:rotate(-8deg)">${txt}</div></div>`;
// "a" = atraso da entrada (s) em relação ao começo da cena
const E = (cls, a, html, estilo = '') => `<div class="${cls}" style="--a:${a}s;${estilo}">${html}</div>`;
let semente = 7;
const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
const CONFETE = (a = 0, n = 46) => Array.from({ length: n }, () => `<i class="conf" style="left:${(rnd() * 100).toFixed(1)}%;--a:${(a + rnd() * 0.5).toFixed(2)}s;--dx:${((rnd() - .5) * 300).toFixed(0)}px;--r:${(rnd() * 900).toFixed(0)}deg;background:${[AMAR, ROSA, '#06e8ce', '#fff', '#3fa1ff'][Math.floor(rnd() * 5)]};width:${14 + rnd() * 14}px;height:${20 + rnd() * 18}px"></i>`).join('');

const css = `
*{box-sizing:border-box;margin:0}
html,body{width:1080px;height:1920px;overflow:hidden;background:#000;font-family:'Space Grotesk',sans-serif}
.bb{font-family:'Bebas Neue',sans-serif;font-weight:400}
.cena{position:absolute;inset:0;overflow:hidden;color:#fff;display:none;animation:cenaIn .5s cubic-bezier(.2,.9,.2,1) var(--t0) both}
.cena.v2{animation-name:cenaIn2}.cena.v3{animation-name:cenaIn3}
@keyframes cenaIn{from{clip-path:circle(0% at 50% 45%)}to{clip-path:circle(150% at 50% 45%)}}
@keyframes cenaIn2{from{transform:translateX(100%)}to{transform:none}}
@keyframes cenaIn3{from{transform:scale(1.25);opacity:0}to{transform:none;opacity:1}}
.blur{position:absolute;font-family:'Bebas Neue';line-height:1;filter:blur(14px);white-space:nowrap;opacity:.55}
.etq{position:absolute;top:150px;left:80px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;font-weight:700;font-size:30px;color:${TINTA};z-index:9}
.etq div{padding:2px 12px}.etq span{font-weight:400}
.fone{position:absolute;background:#0b0f1c;border-radius:70px;padding:18px;box-shadow:0 50px 90px rgba(5,10,40,.55),inset 0 0 0 3px #2a3354}
.fone .tela-f{position:relative;width:100%;height:100%;border-radius:54px;overflow:hidden;background:#fff}
.fone .tela-f img{position:absolute;left:0;top:0;width:100%;height:auto}
.fone .ilha{position:absolute;top:34px;left:50%;width:30%;height:32px;margin-left:-15%;border-radius:20px;background:#0b0f1c;z-index:2}
.fig{filter:drop-shadow(0 30px 34px rgba(5,15,50,.45))}
.cx{position:absolute;left:80px;right:80px}
.t{font-weight:700;font-size:46px;line-height:1.25}
.dur{--ez:cubic-bezier(.2,.9,.25,1)}
.sobe{animation:sobe .7s cubic-bezier(.2,.9,.25,1) calc(var(--t0) + var(--a,0s)) both}
.pop{animation:pop .6s cubic-bezier(.3,1.6,.5,1) calc(var(--t0) + var(--a,0s)) both}
.bate{animation:bate .45s cubic-bezier(.2,.9,.25,1) calc(var(--t0) + var(--a,0s)) both}
.risca{animation:risca .6s cubic-bezier(.6,0,.2,1) calc(var(--t0) + var(--a,0s)) both}
.lado{animation:lado .6s cubic-bezier(.2,.9,.25,1) calc(var(--t0) + var(--a,0s)) both}
.gira{animation:gira .8s cubic-bezier(.3,1.5,.5,1) calc(var(--t0) + var(--a,0s)) both}
.flut{animation:flut 4s ease-in-out calc(var(--t0) + var(--a,0s)) infinite alternate}
.rola{animation:rola var(--dur) cubic-bezier(.45,0,.3,1) calc(var(--t0) + var(--a,0s)) both}
.treme{animation:treme .5s linear calc(var(--t0) + var(--a,0s)) both}
.brilha{animation:brilha .9s ease-out calc(var(--t0) + var(--a,0s)) both}
.pulsa{animation:pulsa .9s ease-in-out calc(var(--t0) + var(--a,0s)) infinite}
.tempo{animation:tempo var(--dur) linear calc(var(--t0) + var(--a,0s)) both;transform-origin:left}
.desce{animation:desce .8s ease-in-out calc(var(--t0) + var(--a,0s)) infinite alternate}
.conf{position:absolute;top:-60px;animation:conf 2.4s cubic-bezier(.25,.6,.5,1) calc(var(--t0) + var(--a,0s)) both;z-index:20}
.conta{animation:conta var(--dur,1.4s) cubic-bezier(.2,.8,.3,1) calc(var(--t0) + var(--a,0s)) both;counter-reset:n var(--n)}
.conta::after{content:counter(n)}
@property --n{syntax:'<integer>';inherits:false;initial-value:0}
@keyframes conta{from{--n:var(--de,0)}to{--n:var(--ate)}}
@keyframes sobe{from{opacity:0;transform:translateY(120px)}to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:none}}
@keyframes bate{from{opacity:0;transform:scale(2.6)}to{opacity:1;transform:none}}
@keyframes risca{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes lado{from{opacity:0;transform:translateX(-160px)}to{opacity:1;transform:none}}
@keyframes gira{from{opacity:0;transform:rotate(-25deg) scale(.3)}to{opacity:1;transform:none}}
@keyframes flut{from{transform:translateY(0)}to{transform:translateY(-36px)}}
@keyframes rola{from{transform:translateY(var(--y0))}to{transform:translateY(var(--y1))}}
@keyframes treme{0%,100%{transform:none}20%{transform:translateX(-22px)}40%{transform:translateX(20px)}60%{transform:translateX(-14px)}80%{transform:translateX(10px)}}
@keyframes brilha{0%{box-shadow:0 0 0 0 rgba(247,244,0,.9)}100%{box-shadow:0 0 0 40px rgba(247,244,0,0)}}
@keyframes pulsa{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes tempo{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@keyframes desce{from{transform:translateY(0)}to{transform:translateY(26px)}}
@keyframes conf{from{transform:translate(0,0) rotate(0)}to{transform:translate(var(--dx),2100px) rotate(var(--r))}}
#barra{position:absolute;left:0;top:0;height:10px;background:${AMAR};z-index:99;transform-origin:left;animation:tempo var(--total) linear 0s both reverse}
.opc{background:#fff;color:${TINTA};font-weight:700;font-size:50px;padding:30px 30px;display:flex;gap:20px;align-items:center;box-shadow:0 16px 30px rgba(5,15,50,.25)}
.opc b{flex:none;width:64px;height:64px;background:${TINTA};color:${AMAR};display:flex;align-items:center;justify-content:center;font-size:36px}
.cmt{display:flex;align-items:center;gap:24px;background:#fff;color:#111;border-radius:999px;padding:20px 44px 20px 20px;box-shadow:0 30px 60px rgba(5,10,40,.4)}
.cmt i{width:86px;height:86px;border-radius:50%;background:conic-gradient(from 200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75);flex:none;position:relative}
.cmt i::after{content:"";position:absolute;inset:6px;border-radius:50%;background:#dfe6f5;border:4px solid #fff}
.cmt small{display:block;font-weight:700;font-size:28px;color:#666}
.cmt b{font-size:64px;letter-spacing:2px;font-family:'Bebas Neue';font-weight:400;line-height:1}
`;

// Fundo + etiquetas + logo de toda cena
const CENA = (fundo, corpo, cor = '#fff', v = '') => ({ fundo, corpo, cor, v });
const base = (c) => `<div style="position:absolute;inset:0;background:${c.fundo}"></div>${ETIQ}${LOGO(44, 'top:150px;right:80px')}${c.corpo}`;

// CTA final, igual em todos os reels
const CTA = (palavra = 'DESAFIO', fundo = MAG, fala = `Comenta ${palavra.toLowerCase()} aqui embaixo, que a gente te manda o link no direct.`) => ({
  fala, min: 4.2, cena: CENA(fundo, `
${BLUR('COMENTA', fundo === AMAR ? ROSA : AMAR, 'top:260px;left:-80px;font-size:560px')}
<div class="cx" style="top:400px;text-align:center;z-index:5">
${E('bate', 0, `<div class="bb" style="font-size:190px;line-height:.86">QUER O LINK?</div>`)}
${E('pop', .35, FAIXA('COMENTA ' + palavra, fundo === AMAR ? TINTA : AMAR, fundo === AMAR ? AMAR : TINTA, 150), 'margin-top:24px')}
${E('sobe', .7, `<div class="t" style="font-size:44px;margin-top:40px">A gente te manda no direct. É grátis.</div>`)}
</div>
${E('lado', 1.0, `<div class="cmt" style="transform:rotate(-3deg)"><i></i><div><small>você · agora</small><b class="risca" style="--a:1.4s;display:inline-block">${palavra}</b></div><span style="font-size:48px;color:#ed4956;margin-left:16px">♥</span></div>`, 'position:absolute;left:110px;top:1060px;z-index:6')}
${E('desce', 1.4, `<div class="bb" style="font-size:150px;line-height:1;color:${fundo === AMAR ? TINTA : AMAR}">↓</div>`, 'position:absolute;left:170px;top:1290px;z-index:6')}
${FIG('apontando-esquerda', 'right:20px;bottom:120px;height:760px;z-index:4', 'sobe', .5)}`, '#fff', 'v3'),
});

// ---------------------------------------------------------------- roteiros
const R = [];

// 1 · O Podconst agora tem site (teaser)
R.push({ id: 'reel-1-site-no-ar', titulo: 'Reel 1 · O Podconst agora tem site', musica: 'a-lancamento.mp3', cenas: [
  { fala: 'Parou tudo! O Podconst agora tem site.', min: 2.6, cena: CENA(AZUL, `
${BLUR('NO AR', ROSA, 'top:420px;left:-80px;font-size:640px')}
<div class="cx" style="top:470px;z-index:5">
${E('bate', 0, `<div class="bb" style="font-size:230px;line-height:.86">PAROU TUDO.</div>`)}
${E('sobe', .55, `<div class="bb" style="font-size:150px;line-height:.86;margin-top:30px">O PODCONST</div>`)}
${E('gira', .85, FAIXA('AGORA TEM SITE.', AMAR, TINTA, 150), 'margin-top:10px')}
</div>
${FIG('boas-vindas', 'left:200px;bottom:200px;height:680px;z-index:4', 'sobe', 1.0)}
${SELO('NO AR', ROSA, '#fff', 'right:110px;top:1180px', 1.3)}`) },
  { fala: 'Tudo da OAB num lugar só: calendário, números oficiais e as peças que a FGV já cobrou.', min: 4, cena: CENA(MAG, `
${BLUR('OAB', AMAR, 'top:300px;right:-60px;font-size:700px')}
<div class="cx" style="top:330px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:150px;line-height:.86">TUDO DA OAB</div>`)}
${E('pop', .3, FAIXA('NUM LUGAR SÓ', AMAR, TINTA, 130), 'margin-top:8px')}
</div>
${FONE('tela-site.png', 'left:300px;top:720px;width:480px;height:1000px;z-index:3', 6398, 10368, .4, 3.8)}
${['📅 CALENDÁRIO', '📊 NÚMEROS', '⚖️ PEÇAS COBRADAS'].map((t, i) => E('lado', .9 + i * .5, `<div class="bb" style="background:${i === 1 ? AMAR : TINTA};color:${i === 1 ? TINTA : '#fff'};font-size:70px;line-height:1;padding:14px 24px 4px;box-shadow:0 16px 30px rgba(60,0,60,.35)">${t}</div>`, `position:absolute;left:${i % 2 ? 560 : 60}px;top:${880 + i * 230}px;z-index:6`)).join('')}`, '#fff', 'v2') },
  { fala: 'E tem até um jogo pra você descobrir se Constitucional é a sua matéria.', min: 3.6, cena: CENA(NAVY, `
${BLUR('GAME', ROSA, 'top:340px;left:-60px;font-size:640px')}
<div class="cx" style="top:340px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:150px;line-height:.86">E TEM UM JOGO:</div>`)}
${E('gira', .3, FAIXA('ARENA CONSTITUCIONAL', ROSA, '#fff', 120), 'margin-top:10px')}
</div>
${FONE('tela-arena-caso.png', 'left:470px;top:740px;width:470px;height:980px;transform:rotate(5deg);z-index:3', 0, 300, .4, 3)}
${SELO('+100 XP', AMAR, TINTA, 'left:420px;top:780px', 1.2)}
${FIG('quiz', 'left:30px;bottom:200px;height:620px;z-index:4', 'sobe', .6)}`) },
  CTA('DESAFIO', AZUL),
] });

// 2 · Tour do site + plataforma
R.push({ id: 'reel-2-tour-site', titulo: 'Reel 2 · Tour do site e da plataforma em 20 segundos', musica: 'a-lancamento.mp3', cenas: [
  { fala: 'Te mostro o site novo do Podconst em vinte segundos.', min: 2.8, cena: CENA(AZUL, `
${BLUR('TOUR', ROSA, 'top:420px;left:-60px;font-size:700px')}
<div class="cx" style="top:520px;z-index:5;text-align:center">
${E('bate', 0, `<div class="bb" style="font-size:420px;line-height:.8;color:${AMAR}">20s</div>`)}
${E('pop', .4, FAIXA('TOUR PELO SITE', ROSA, '#fff', 140), '')}
</div>
<img src="../../elementos/alarm_clock_3d.png" class="gira" alt="" style="position:absolute;right:90px;top:360px;width:260px;--a:.6s;filter:drop-shadow(0 20px 30px rgba(0,0,0,.4))">
${FIG('apontando-direita', 'left:140px;bottom:180px;height:560px;z-index:4', 'sobe', .7)}`) },
  { fala: 'Logo de cara, a contagem regressiva pra segunda fase.', min: 3, cena: CENA(MAG, `
<div class="cx" style="top:330px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:140px;line-height:.86">QUANTO FALTA</div>`)}
${E('pop', .25, FAIXA('PRA 2ª FASE?', AMAR, TINTA, 140), 'margin-top:8px')}
</div>
${FONE('tela-site.png', 'left:240px;top:720px;width:600px;height:1060px;z-index:3', 0, 420, .3, 2.2)}
<img src="../../elementos/alarm_clock_3d.png" class="pop" alt="" style="position:absolute;left:40px;top:780px;width:250px;--a:.8s;z-index:6;filter:drop-shadow(0 20px 30px rgba(0,0,0,.4))">`, '#fff', 'v2') },
  { fala: 'As datas do quadragésimo oitavo e do quadragésimo nono exame, com o que é oficial e o que é previsão.', min: 4.2, cena: CENA(BRANCO, `
<div class="cx" style="top:330px;z-index:5;color:${TINTA}">
${E('sobe', 0, `<div class="bb" style="font-size:150px;line-height:.86">CALENDÁRIO</div>`)}
${E('pop', .25, FAIXA('48º E 49º EXAME', ROSA, '#fff', 120), 'margin-top:8px')}
</div>
<div class="cx" style="top:760px;display:flex;flex-direction:column;gap:26px;z-index:5">
${[['1ª FASE · 48º', '10/01/2027', 'OFICIAL'], ['2ª FASE · 48º', '28/02/2027', 'OFICIAL'], ['1ª FASE · 49º', '09/05/2027', 'PREVISÃO'], ['2ª FASE · 49º', '04/07/2027', 'PREVISÃO']].map(([a, b, c], i) => E('lado', .5 + i * .45, `<div style="display:flex;align-items:center;justify-content:space-between;background:${i < 2 ? TINTA : '#fff'};color:${i < 2 ? '#fff' : TINTA};padding:30px 34px;box-shadow:0 18px 36px rgba(5,15,50,.18)"><div><div style="font-weight:700;font-size:36px">${a}</div><div style="font-weight:700;font-size:24px;letter-spacing:3px;color:${i < 2 ? AMAR : ROSA}">${c}</div></div><div class="bb" style="font-size:96px;line-height:1">${b}</div></div>`)).join('')}
<div class="sobe" style="--a:2.6s;font-size:26px;color:${TINTA};opacity:.7">Datas do 48º: prováveis, divulgadas pela OAB. 49º: previsão de cursinhos.</div>
</div>
${FIG('cafe-e-estudo', 'left:320px;bottom:90px;height:480px;z-index:4', 'sobe', 2.8)}`, TINTA) },
  { fala: 'As peças que a FGV já cobrou em Constitucional. E o mandado de segurança lidera.', min: 4, cena: CENA(AZUL, `
<div class="cx" style="top:330px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:140px;line-height:.86">AS PEÇAS QUE A</div>`)}
${E('pop', .25, FAIXA('FGV JÁ COBROU', AMAR, TINTA, 140), 'margin-top:8px')}
</div>
<div class="cx" style="top:780px;display:flex;flex-direction:column;gap:30px;z-index:5">
${[['Mandado de segurança', 4], ['ADI', 3], ['Ação popular', 3], ['Reclamação', 2], ['ADC', 2], ['Mandado de injunção', 1], ['ADPF', 1]].map(([n, v], i) => `<div style="display:grid;grid-template-columns:400px 1fr 90px;align-items:center;gap:20px;font-weight:700;font-size:38px"><span class="lado" style="--a:${.4 + i * .18}s">${n}</span><i style="height:40px;background:rgba(255,255,255,.14);display:block"><span class="risca" style="--a:${.6 + i * .18}s;display:block;height:100%;width:${v * 25}%;background:${i === 0 ? AMAR : v >= 3 ? '#fff' : ROSA}"></span></i><span class="bb pop" style="--a:${.9 + i * .18}s;font-size:70px;text-align:right">${v}x</span></div>`).join('')}
<div class="sobe" style="--a:2.4s;font-size:26px;opacity:.8">Do 32º ao 47º Exame. A peça do 47º ainda não tem padrão de resposta da FGV.</div>
</div>
${SELO('LIDERA', ROSA, '#fff', 'right:90px;top:690px', 1.6)}`, '#fff', 'v2') },
  { fala: 'E o Desafio Esquenta: questões com gabarito comentado, XP e encontros ao vivo. Tudo grátis.', min: 4.6, cena: CENA(MAG, `
<div class="cx" style="top:330px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:150px;line-height:.86">DESAFIO</div>`)}
${E('gira', .25, FAIXA('ESQUENTA', AMAR, TINTA, 150), 'margin-top:8px')}
</div>
${E('lado', .5, FONE('tela-esq-jornada.png', 'position:relative;width:400px;height:860px;', 0, 0), 'position:absolute;left:60px;top:760px;transform:rotate(-6deg);z-index:2')}
${E('sobe', 1.3, FONE('tela-esq-acerto.png', 'position:relative;width:420px;height:900px;', 150, 380, 1.6, 2.4), 'position:absolute;left:560px;top:730px;transform:rotate(6deg);z-index:3')}
${SELO('+30 XP', AMAR, TINTA, 'left:470px;top:760px', 2.0)}
${SELO('GRÁTIS', TINTA, AMAR, 'left:90px;top:1520px', 2.6)}`) },
  CTA('DESAFIO', AZUL),
] });

// 3 · Qual é a peça? (quiz com cronômetro)
R.push({ id: 'reel-3-qual-e-a-peca', titulo: 'Reel 3 · Qual é a peça? Você tem 5 segundos', musica: 'b-jogo.mp3', cenas: [
  { fala: 'Você tem cinco segundos. Qual é a peça?', min: 2.6, cena: CENA(NAVY, `
${BLUR('PEÇA', ROSA, 'top:460px;left:-40px;font-size:700px')}
<div class="cx" style="top:560px;text-align:center;z-index:5">
${E('bate', 0, `<div class="bb" style="font-size:300px;line-height:.8;color:${AMAR}">5s</div>`)}
${E('gira', .4, FAIXA('QUAL É A PEÇA?', ROSA, '#fff', 150), 'margin-top:10px')}
</div>
${FIG('duvida', 'left:250px;bottom:160px;height:620px;z-index:4', 'sobe', .6)}`) },
  { fala: 'O prefeito negou, sem motivo, a licença de uma clínica que cumpriu todos os requisitos. A prova é só documental, e o ato tem trinta dias.', min: 7, id: 'caso', cena: CENA(BRANCO, `
<div class="cx" style="top:300px;z-index:5">
${E('pop', 0, FAIXA('QUAL É A PEÇA?', TINTA, AMAR, 110))}
${E('sobe', .3, `<div style="background:#fff;color:${TINTA};padding:44px 46px;margin-top:34px;box-shadow:0 26px 60px rgba(5,15,50,.18);font-weight:700;font-size:58px;line-height:1.28">O prefeito negou, sem motivo, a licença de funcionamento de uma clínica que cumpriu todos os requisitos. A prova é só documental e o ato tem 30 dias.</div>`)}
<div style="display:flex;flex-direction:column;gap:20px;margin-top:40px">
${['Ação popular', 'Mandado de segurança', 'ADI', 'Habeas data'].map((t, i) => E('lado', 2.4 + i * .35, `<div class="opc"><b>${'ABCD'[i]}</b>${t}</div>`)).join('')}
</div>
</div>
<div style="position:absolute;left:80px;right:80px;top:1660px;height:24px;background:rgba(11,26,74,.12);z-index:5"><div class="tempo" style="--a:3.8s;--dur:3.2s;height:100%;background:${ROSA}"></div></div>`, TINTA, 'v2') },
  { fala: 'Três, dois, um...', min: 2.4, cena: CENA(ROSA, `
${['3', '2', '1'].map((n, i) => `<div class="bate" style="--a:${i * .7}s;position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:${5 + i}"><div class="bb" style="font-size:900px;line-height:1;color:${i === 2 ? AMAR : '#fff'};background:${[ROSA, '#c515c2', '#a90fa8'][i]};width:100%;height:100%;display:flex;align-items:center;justify-content:center">${n}</div></div>`).join('')}`, '#fff', 'v3') },
  { fala: 'Mandado de segurança! Direito líquido e certo, prova pré-constituída e dentro dos cento e vinte dias.', min: 5.4, cena: CENA(AZUL, `
${CONFETE(.3)}
<div class="cx" style="top:330px;z-index:5">
${E('bate', 0, `<div class="opc" style="font-size:56px;padding:34px 34px"><b style="background:${AMAR};color:${TINTA}">B</b>Mandado de segurança</div>`, '')}
${E('pop', .5, FAIXA('ACERTOU? +100 XP', AMAR, TINTA, 120), 'margin-top:40px')}
<div style="display:flex;flex-direction:column;gap:22px;margin-top:50px">
${['Direito líquido e certo', 'Prova pré-constituída', 'Dentro dos 120 dias', 'Lei 12.016/09'].map((t, i) => E('lado', 1.2 + i * .5, `<div style="display:flex;gap:20px;align-items:center;font-weight:700;font-size:50px"><span style="flex:none;width:66px;height:66px;background:${AMAR};color:${TINTA};display:flex;align-items:center;justify-content:center;font-size:44px">✓</span>${t}</div>`)).join('')}
</div>
</div>
${FIG('aprovacao-oab', 'right:40px;bottom:160px;height:640px;z-index:4', 'sobe', .8)}`) },
  { fala: 'Acertou? Tem mais cinco casos te esperando na Arena, com cronômetro e combo.', min: 4, cena: CENA(MAG, `
<div class="cx" style="top:330px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:150px;line-height:.86">MAIS 5 CASOS</div>`)}
${E('gira', .3, FAIXA('NA ARENA', AMAR, TINTA, 150), 'margin-top:8px')}
</div>
${FONE('tela-arena-inicio.png', 'left:290px;top:720px;width:500px;height:1040px;z-index:3', 0, 500, .5, 3)}
${SELO('COMBO x5', TINTA, AMAR, 'left:60px;top:900px', 1.0)}
${SELO('+100 XP', AMAR, TINTA, 'right:60px;top:1240px', 1.5)}`, '#fff', 'v2') },
  CTA('DESAFIO', AZUL),
] });

// 4 · Qual título você leva?
const RANKS = [['CALOURO DA CONSTITUIÇÃO', '0 XP', 'duvida', '#16307a'], ['ADVOGANDO EM CONSTITUCIONAL', '900 XP', 'ideia', '#0a3aa6'], ['GUARDIÃO DA CONSTITUIÇÃO', '1.700 XP', 'aprovacao-oab', ROSA], ['MINISTRO DO SUPREMO', '2.400 XP', 'missao-cumprida', AMAR]];
const RANK = (i, fala) => ({ fala, min: 2, cena: CENA(RANKS[i][3], `
${BLUR(String(i + 1), i === 3 ? ROSA : AMAR, 'top:300px;right:-40px;font-size:1100px')}
<div class="cx" style="top:340px;z-index:5;color:${i === 3 ? TINTA : '#fff'}">
${E('bate', 0, `<div class="bb" style="font-size:110px;line-height:1;opacity:.85">TÍTULO ${i + 1} DE 4 · ${RANKS[i][1]}</div>`)}
${E('sobe', .2, `<div class="bb" style="font-size:${i === 3 ? 230 : 190}px;line-height:.84;margin-top:16px">${RANKS[i][0]}</div>`)}
</div>
${i === 3 ? CONFETE(.4) : ''}
${FIG(RANKS[i][2], 'left:50%;margin-left:-330px;bottom:160px;height:760px;z-index:4', 'pop', .3)}`, i === 3 ? TINTA : '#fff', i % 2 ? 'v2' : '') });
R.push({ id: 'reel-4-qual-titulo', titulo: 'Reel 4 · Qual título você leva na Arena?', musica: 'b-jogo.mp3', cenas: [
  { fala: 'Qual título você leva na Arena Constitucional?', min: 2.6, cena: CENA(NAVY, `
${BLUR('ARENA', ROSA, 'top:440px;left:-60px;font-size:640px')}
<div class="cx" style="top:520px;z-index:5">
${E('bate', 0, `<div class="bb" style="font-size:200px;line-height:.86">QUAL TÍTULO</div>`)}
${E('gira', .35, FAIXA('VOCÊ LEVA?', AMAR, TINTA, 200), 'margin-top:10px')}
</div>
${FIG('quiz', 'left:260px;bottom:160px;height:620px;z-index:4', 'sobe', .6)}`) },
  RANK(0, 'Calouro da Constituição...'),
  RANK(1, 'Advogando em Constitucional...'),
  RANK(2, 'Guardião da Constituição...'),
  RANK(3, 'Ou Ministro do Supremo!'),
  { fala: 'São seis casos no estilo FGV, com cronômetro, combo e XP. Depois, me conta qual título você tirou.', min: 4.6, cena: CENA(MAG, `
<div class="cx" style="top:330px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:150px;line-height:.86">6 CASOS FGV</div>`)}
${E('pop', .3, FAIXA('CRONÔMETRO · COMBO · XP', AMAR, TINTA, 96), 'margin-top:8px')}
</div>
${FONE('tela-arena-placar.png', 'left:300px;top:700px;width:480px;height:1020px;z-index:3', 0, 600, .5, 3.5)}`, '#fff', 'v2') },
  CTA('DESAFIO', AZUL, 'Comenta desafio aqui embaixo que a gente te manda o link no direct.'),
] });

// 5 · 3 dados de Constitucional
R.push({ id: 'reel-5-tres-dados', titulo: 'Reel 5 · 3 dados que fazem Constitucional a melhor escolha', musica: 'a-lancamento.mp3', cenas: [
  { fala: 'Três dados que fazem Constitucional a melhor escolha na segunda fase.', min: 3, cena: CENA(AZUL, `
${BLUR('DADOS', ROSA, 'top:460px;left:-40px;font-size:640px')}
<div class="cx" style="top:480px;z-index:5">
${E('bate', 0, `<div class="bb" style="font-size:420px;line-height:.8;color:${AMAR}">3</div>`)}
${E('sobe', .3, `<div class="bb" style="font-size:150px;line-height:.86">DADOS QUE FAZEM</div>`)}
${E('gira', .6, FAIXA('CONSTITUCIONAL', ROSA, '#fff', 150), 'margin-top:8px')}
${E('sobe', .9, `<div class="bb" style="font-size:110px;line-height:.9;margin-top:14px">A MELHOR ESCOLHA</div>`)}
</div>
${FIG('checklist', 'left:330px;bottom:90px;height:500px;z-index:4', 'sobe', 1.1)}`) },
  { fala: 'Um: vinte e nove vírgula seis por cento. A maior taxa de aprovação entre as sete áreas, segundo a FGV.', min: 5, cena: CENA(AMAR, `
<div class="cx" style="top:330px;z-index:5;color:${TINTA}">
${E('pop', 0, FAIXA('DADO 1', TINTA, AMAR, 100))}
<div class="bb" style="font-size:470px;line-height:.8;margin-top:30px;letter-spacing:-6px;white-space:nowrap"><span class="conta" style="--a:.2s;--ate:29;--dur:1.6s"></span>,6%</div>
${E('sobe', 1.2, `<div class="t" style="font-size:56px;line-height:1.2;margin-top:20px;max-width:800px">a maior taxa de aprovação da 2ª fase entre as 7 áreas</div>`)}
${E('sobe', 1.8, `<div style="font-size:30px;margin-top:20px;opacity:.75">Exame de Ordem em Números, FGV/OAB, exames II a XXIX</div>`)}
</div>
${FIG('aprovacao-oab', 'right:30px;bottom:160px;height:600px;z-index:4', 'sobe', 1.0)}`, TINTA, 'v2') },
  { fala: 'Dois: do trigésimo segundo ao quadragésimo sexto exame, a banca cobrou só sete tipos de peça.', min: 4.8, cena: CENA(MAG, `
<div class="cx" style="top:330px;z-index:5">
${E('pop', 0, FAIXA('DADO 2', AMAR, TINTA, 100))}
${E('bate', .2, `<div class="bb" style="font-size:240px;line-height:.82;margin-top:26px">SÓ 7 PEÇAS</div>`)}
${E('sobe', .5, `<div class="t" style="font-size:48px">do 32º ao 46º Exame</div>`)}
<div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:60px">
${['Mandado de segurança', 'ADI', 'Ação popular', 'Reclamação', 'ADC', 'Mandado de injunção', 'ADPF'].map((t, i) => E('pop', 1 + i * .3, `<div class="bb" style="background:${i % 3 === 0 ? AMAR : TINTA};color:${i % 3 === 0 ? TINTA : '#fff'};font-size:84px;line-height:1;padding:14px 24px 4px">${t}</div>`)).join('')}
</div>
</div>
${FIG('aula-com-vade', 'left:400px;bottom:90px;height:560px;z-index:4', 'sobe', 2.6)}`) },
  { fala: 'Três: a lei seca é enxuta. A Constituição e meia dúzia de leis das ações.', min: 4.4, cena: CENA(NAVY, `
<div class="cx" style="top:330px;z-index:5">
${E('pop', 0, FAIXA('DADO 3', ROSA, '#fff', 100))}
${E('bate', .2, `<div class="bb" style="font-size:210px;line-height:.82;margin-top:26px">LEI SECA ENXUTA</div>`)}
</div>
<div class="cx" style="top:900px;display:flex;flex-direction:column;gap:20px;z-index:5">
${['CF/88', 'Lei 12.016 · MS', 'Lei 9.868 · ADI e ADC', 'Lei 9.882 · ADPF', 'Lei 4.717 · Ação popular', 'Lei 13.300 · MI'].map((t, i) => E('lado', .7 + i * .3, `<div style="display:flex;gap:20px;align-items:center;font-weight:700;font-size:48px;border-left:10px solid ${i ? AMAR : ROSA};padding-left:22px">${t}</div>`)).join('')}
</div>
<img src="${F('vadao-capa.webp')}" class="gira" alt="" style="position:absolute;right:30px;top:1250px;width:330px;--a:1.6s;z-index:4;filter:drop-shadow(0 30px 40px rgba(0,0,0,.5))">`, '#fff', 'v2') },
  CTA('DESAFIO', AZUL, 'Quer testar se é a sua matéria? Comenta desafio aqui embaixo, que a gente te manda o link.'),
] });

// 6 · Desafio Esquenta (história)
R.push({ id: 'reel-6-desafio-esquenta', titulo: 'Reel 6 · Você vai encarar a 2ª fase sozinho?', musica: 'c-historia.mp3', cenas: [
  { fala: 'Você vai mesmo encarar a segunda fase estudando sozinho?', min: 3.2, cena: CENA(NAVY, `
<div class="cx" style="top:560px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:170px;line-height:.86">VOCÊ VAI ENCARAR</div>`)}
${E('sobe', .4, `<div class="bb" style="font-size:170px;line-height:.86">A 2ª FASE</div>`)}
${E('gira', .8, FAIXA('SOZINHO?', ROSA, '#fff', 200), 'margin-top:14px')}
</div>
${FIG('duvida', 'left:280px;bottom:150px;height:560px;z-index:4', 'sobe', 1.0)}`) },
  { fala: 'Entra no Desafio Esquenta. É grátis.', min: 2.6, cena: CENA(MAG, `
${BLUR('GRÁTIS', AMAR, 'top:420px;left:-80px;font-size:600px')}
<div class="cx" style="top:520px;text-align:center;z-index:5">
${E('bate', 0, `<div class="bb" style="font-size:230px;line-height:.86">DESAFIO</div>`)}
${E('gira', .3, FAIXA('ESQUENTA', AMAR, TINTA, 230), 'margin-top:10px')}
</div>
${SELO('GRÁTIS', TINTA, AMAR, 'left:390px;top:1000px', .8)}
${FIG('boas-vindas', 'left:300px;bottom:150px;height:600px;z-index:4', 'sobe', .6)}`, '#fff', 'v3') },
  { fala: 'Questões com gabarito comentado. Acertou, ganha XP. Errou, aprende o porquê, e ganha XP também.', min: 5, cena: CENA(AZUL, `
<div class="cx" style="top:330px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:140px;line-height:.86">ACERTOU OU ERROU,</div>`)}
${E('pop', .3, FAIXA('VOCÊ EVOLUI', AMAR, TINTA, 140), 'margin-top:8px')}
</div>
${FONE('tela-esq-questao-escolhida.png', 'left:80px;top:740px;width:430px;height:920px;transform:rotate(-5deg);z-index:2', 0, 0)}
${E('sobe', 1.4, FONE('tela-esq-acerto.png', 'position:relative;width:440px;height:940px;', 150, 380, 1.8, 2.4), 'position:absolute;left:560px;top:700px;transform:rotate(5deg);z-index:3')}
${SELO('+30 XP', AMAR, TINTA, 'left:480px;top:760px', 2.2)}
${SELO('+10 XP NO ERRO', ROSA, '#fff', 'left:90px;top:1560px', 3.0)}`, '#fff', 'v2') },
  { fala: 'Missões rápidas que liberam insígnias.', min: 2.8, cena: CENA(AMAR, `
<div class="cx" style="top:330px;z-index:5;color:${TINTA}">
${E('sobe', 0, `<div class="bb" style="font-size:150px;line-height:.86">MISSÕES QUE</div>`)}
${E('pop', .3, FAIXA('LIBERAM INSÍGNIAS', ROSA, '#fff', 120), 'margin-top:8px')}
</div>
${FONE('tela-esq-quizzes.png', 'left:300px;top:720px;width:480px;height:1020px;z-index:3', 0, 500, .4, 2.4)}
<img src="../../elementos/trophy_3d.png" class="gira" alt="" style="position:absolute;left:40px;top:860px;width:260px;--a:.9s;z-index:5;filter:drop-shadow(0 20px 30px rgba(0,0,0,.3))">`, TINTA, 'v2') },
  { fala: 'E encontros ao vivo comigo e com a Natália.', min: 3, cena: CENA(NAVY, `
<div class="cx" style="top:330px;z-index:5">
${E('sobe', 0, `<div class="bb" style="font-size:150px;line-height:.86">ENCONTROS</div>`)}
${E('gira', .3, FAIXA('AO VIVO', ROSA, '#fff', 150), 'margin-top:8px')}
</div>
${FONE('tela-esq-encontros.png', 'left:520px;top:700px;width:450px;height:960px;transform:rotate(5deg);z-index:2', 0, 300, .5, 2.2)}
${FIG('podcast', 'left:-20px;bottom:180px;height:520px;z-index:4', 'sobe', .6)}`, '#fff', 'v2') },
  CTA('DESAFIO', MAG),
] });

// 7 · Mito ou verdade
const AFIRMA = (frase, fundo, cor) => ({ fala: frase, min: 2.6, cena: CENA(fundo, `
${BLUR('?', fundo === AMAR ? ROSA : AMAR, 'top:200px;right:-20px;font-size:1300px')}
<div class="cx" style="top:420px;z-index:5;color:${cor}">
${E('pop', 0, FAIXA('MITO OU VERDADE?', cor === TINTA ? TINTA : AMAR, cor === TINTA ? AMAR : TINTA, 100))}
${E('sobe', .25, `<div class="bb" style="font-size:${frase.length > 40 ? 124 : 150}px;line-height:.9;margin-top:40px">“${frase}”</div>`)}
</div>
${FIG('duvida', 'left:320px;bottom:120px;height:470px;z-index:4', 'sobe', .5)}`, cor) });
const RESPOSTA = (verdade, fala, linha, fundo) => ({ fala, min: 3.6, cena: CENA(fundo, `
${verdade ? CONFETE(.2, 30) : ''}
<div class="cx" style="top:520px;text-align:center;z-index:5">
${E('bate', 0, `<div class="bb ${verdade ? '' : ''}" style="display:inline-block;font-size:250px;line-height:.85;padding:20px 44px 0;background:${verdade ? AMAR : ROSA};color:${verdade ? TINTA : '#fff'};transform:rotate(-5deg)">${verdade ? 'VERDADE' : 'MITO'}</div>`)}
${E('sobe', .6, `<div class="t" style="font-size:56px;line-height:1.25;margin-top:70px">${linha}</div>`)}
</div>
${FIG(verdade ? 'aprovacao-oab' : 'ideia', 'left:280px;bottom:140px;height:520px;z-index:4', 'sobe', .8)}`, '#fff', 'v3') });
R.push({ id: 'reel-7-mito-ou-verdade', titulo: 'Reel 7 · Mito ou verdade da 2ª fase de Constitucional', musica: 'b-jogo.mp3', cenas: [
  { fala: 'Mito ou verdade? Responde rápido.', min: 2.4, cena: CENA(NAVY, `
${BLUR('MITO', ROSA, 'top:420px;left:-40px;font-size:640px')}
<div class="cx" style="top:560px;text-align:center;z-index:5">
${E('bate', 0, `<div class="bb" style="font-size:240px;line-height:.86">MITO</div>`)}
${E('pop', .3, `<div class="bb" style="font-size:120px;line-height:1;color:${AMAR}">OU</div>`)}
${E('gira', .5, FAIXA('VERDADE?', AMAR, TINTA, 240), '')}
</div>`) },
  AFIRMA('CONSTITUCIONAL TEM A MAIOR APROVAÇÃO DA 2ª FASE.', BRANCO, TINTA),
  RESPOSTA(true, 'Verdade! Vinte e nove vírgula seis por cento nos estudos da FGV. A maior entre as sete áreas.', '29,6% nos estudos da FGV/OAB (exames II a XXIX): a maior entre as 7 áreas.', AZUL),
  AFIRMA('PRA FAZER CONSTITUCIONAL, PRECISA TER ESTAGIADO EM TRIBUNAL.', AMAR, TINTA),
  RESPOSTA(false, 'Mito! A prova cobra identificar a peça e fundamentar com a lei. Isso se treina.', 'A prova cobra identificar a peça e fundamentar com a CF e as leis. Isso se treina.', MAG),
  AFIRMA('A BANCA COBRA TODO TIPO DE PEÇA.', BRANCO, TINTA),
  RESPOSTA(false, 'Mito! Do trigésimo segundo ao quadragésimo sexto exame, foram só sete tipos.', 'Do 32º ao 46º Exame foram só 7 tipos de peça.', NAVY),
  CTA('DESAFIO', MAG, 'Tem muito mais no Desafio Esquenta. Comenta desafio aqui embaixo, que a gente te manda o link.'),
] });

export const REELS = R;

// ---------------------------------------------------------------- áudio
const dur = f => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
async function voz(texto) {
  const dir = path.join(OUT, 'voz');
  fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, crypto.createHash('sha1').update(VOZ_ID + texto).digest('hex').slice(0, 16) + '.mp3');
  if (!fs.existsSync(f)) {
    // curl passa pelo proxy da sessão, que injeta a credencial do ElevenLabs (o fetch do Node não usa o proxy).
    const corpo = JSON.stringify({ text: texto, model_id: 'eleven_multilingual_v2', voice_settings: { stability: 0.42, similarity_boost: 0.88, style: 0.38, use_speaker_boost: true } });
    const cod = execFileSync('curl', ['-s', '-o', f, '-w', '%{http_code}', '-X', 'POST', `https://api.elevenlabs.io/v1/text-to-speech/${VOZ_ID}?output_format=mp3_44100_128`,
      '-H', 'content-type: application/json', '-H', `xi-api-key: ${process.env.ELEVENLABS_API_KEY || 'proxy'}`, '--data-binary', corpo]).toString();
    if (cod !== '200') { const msg = fs.readFileSync(f, 'utf8'); fs.rmSync(f); throw new Error(`ElevenLabs ${cod}: ${msg}`); }
  }
  return f;
}

// ---------------------------------------------------------------- montagem
const ATRASO_FALA = 0.25; // a fala começa logo depois da transição

async function gerar(browser, reel) {
  // 1. falas e tempos
  let t = 0; const partes = [];
  for (const c of reel.cenas) {
    const f = c.fala ? await voz(c.fala) : null;
    const d = Math.max(c.min || 2, f ? dur(f) + ATRASO_FALA + 0.35 : 0);
    partes.push({ ...c, t0: t, t1: t + d, audio: f });
    t += d;
  }
  const total = +(t + 0.3).toFixed(2);
  // 2. página
  const corpo = partes.map((p, i) => `<section class="cena ${p.cena.v}" data-ini="${p.t0}" data-fim="${i === partes.length - 1 ? total : p.t1}" style="--t0:${p.t0.toFixed(3)}s;color:${p.cena.cor}">${base(p.cena)}</section>`).join('\n');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@400;500;600;700&family=Unbounded:wght@900&display=swap" rel="stylesheet">
<style>${css}</style></head><body style="--total:${total}s"><div id="barra"></div>${corpo}</body></html>`;
  const build = path.join(root, 'build', 'reels');
  fs.mkdirSync(build, { recursive: true });
  const arq = path.join(build, reel.id + '.html');
  fs.writeFileSync(arq, html);
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto('file://' + arq);
  await pg.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))]));
  await pg.waitForTimeout(300);
  // 3. quadros → vídeo mudo
  fs.mkdirSync(OUT, { recursive: true });
  const mudo = path.join(OUT, reel.id + '-mudo.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mudo], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fim = new Promise((ok, erro) => ff.on('close', c => (c ? erro(new Error('ffmpeg ' + c)) : ok())));
  const n = Math.round(total * FPS);
  for (let q = 0; q < n; q++) {
    const s = q / FPS;
    await pg.evaluate(s => {
      document.querySelectorAll('.cena').forEach(c => { c.style.display = s >= +c.dataset.ini && s < +c.dataset.fim ? 'block' : 'none'; });
      document.getAnimations().forEach(a => { a.pause(); a.currentTime = s * 1000; });
    }, s);
    const img = await pg.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
    if (q === Math.round(Math.min(1.6, partes[0].t1 - .2) * FPS)) fs.writeFileSync(path.join(OUT, reel.id + '-capa.jpg'), img);
  }
  ff.stdin.end();
  await fim;
  await pg.close();
  // 4. áudio: trilha (baixa) + falas nos seus tempos
  const musica = path.join(OUT, 'musica', reel.musica);
  const falas = partes.filter(p => p.audio);
  const entradas = ['-i', mudo, '-stream_loop', '-1', '-i', musica, ...falas.flatMap(p => ['-i', p.audio])];
  const fade = `afade=t=in:d=0.4,afade=t=out:st=${(total - 1.2).toFixed(2)}:d=1.2`;
  const filtroVoz = falas.map((p, i) => `[${i + 2}:a]adelay=${Math.round((p.t0 + ATRASO_FALA) * 1000)}:all=1,volume=1.6[v${i}]`).join(';');
  const mixVoz = `${falas.map((_, i) => `[v${i}]`).join('')}amix=inputs=${falas.length}:normalize=0[voz]`;
  const comVoz = path.join(OUT, reel.id + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...entradas, '-filter_complex',
    `[1:a]atrim=0:${total},volume=0.16,${fade}[m];${filtroVoz};${mixVoz};[voz]asplit[vz][sc];[m][sc]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=400[md];[md][vz]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(total), '-movflags', '+faststart', comVoz]);
  const soTrilha = path.join(OUT, reel.id + '-so-trilha.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mudo, '-stream_loop', '-1', '-i', musica, '-filter_complex', `[1:a]atrim=0:${total},volume=0.55,${fade}[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(total), '-movflags', '+faststart', soTrilha]);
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
