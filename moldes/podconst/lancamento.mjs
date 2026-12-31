// Campanha de lançamento do site e do Desafio Esquenta (grupos 5a–5i), na identidade do PodConst.
// 5a–5f: criativos de tela única · 5g–5i: carrosséis. Telas 1080×1350.
// Usa arquivos de fotos/ (fora do git): figurinhas da dupla (fig-*.png), telas reais da plataforma
// (tela-*.png, capturadas do site no celular), capas dos livros e a foto da dupla (dupla-sobre.jpg).
// Para recriar as telas: rode a plataforma e capture no iPhone 13 (390 px) a página inicial, a Arena
// (/por-que-constitucional) e o Desafio Esquenta (jornada, questões, acerto, quizzes, encontros).
import { LOGO, ETIQ, LINHAS, AZUL, MAG, NAVY, AMAR, BRANCO, TINTA } from './posts.mjs';

const ROSA = '#e224d6';
const F = n => `../fotos/${n}`;

const css = `
*{box-sizing:border-box}
body{margin:0;background:#141418;font-family:'Space Grotesk',sans-serif}
.tela{position:relative;width:1080px;height:1350px;overflow:hidden;color:#fff;margin-bottom:40px}
.bb{font-family:'Bebas Neue',sans-serif;font-weight:400}
.ab{position:absolute}
.blur{position:absolute;font-family:'Bebas Neue';line-height:1;filter:blur(13px);white-space:nowrap;pointer-events:none}
.marca{position:absolute;font-family:'Bebas Neue';line-height:1;white-space:nowrap;pointer-events:none}
.kick{display:inline-block;background:${TINTA};color:${AMAR};font-weight:700;font-size:26px;letter-spacing:4px;padding:6px 16px}
.fone{position:absolute;background:#0b0f1c;border-radius:64px;padding:16px;box-shadow:0 40px 70px rgba(5,10,40,.5),inset 0 0 0 3px #2a3354}
.fone .tela-f{position:relative;width:100%;height:100%;border-radius:50px;overflow:hidden;background:#fff}
.fone .tela-f img{position:absolute;left:0;top:0;width:100%;height:auto}
.fone .ilha{position:absolute;top:30px;left:50%;width:30%;height:30px;margin-left:-15%;border-radius:20px;background:#0b0f1c;z-index:2}
.fig{position:absolute;object-fit:contain;object-position:bottom;filter:drop-shadow(0 26px 30px rgba(5,15,50,.42))}
.cmt{position:absolute;display:flex;align-items:center;gap:20px;background:#fff;color:#111;border-radius:999px;padding:16px 34px 16px 16px;box-shadow:0 24px 50px rgba(5,10,40,.35)}
.cmt i{width:66px;height:66px;border-radius:50%;background:conic-gradient(from 200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75);flex:none;position:relative}
.cmt i::after{content:"";position:absolute;inset:5px;border-radius:50%;background:#dfe6f5;border:3px solid #fff}
.cmt small{display:block;font-weight:700;font-size:22px;color:#555}
.cmt b{font-size:44px;letter-spacing:1px}
.cmt em{font-style:normal;font-size:34px;color:#ed4956;margin-left:12px}
.chip{display:inline-flex;align-items:center;gap:12px;font-weight:700}
.tile{background:#fff;color:${TINTA};padding:26px 26px 24px;display:flex;flex-direction:column;gap:10px;box-shadow:0 18px 40px rgba(5,15,50,.18)}
.tile b{font-family:'Bebas Neue';font-weight:400;font-size:52px;line-height:.9}
.tile span{font-size:24px;line-height:1.3;font-weight:500}
.arr{position:absolute;left:80px;bottom:72px;font-weight:700;font-size:30px;z-index:7}
`;

const tela = (fundo, corpo, cor = '#fff') => `<div class="tela" data-tela style="background:${fundo};color:${cor}">${corpo}</div>`;
// Celular com uma tela real da plataforma. y = quanto a imagem sobe (rolagem), em px da largura do celular.
const FONE = (img, estilo, y = 0) => `<div class="fone" style="${estilo}"><div class="ilha"></div><div class="tela-f"><img src="${F(img)}" alt="" style="transform:translateY(-${y}px)"></div></div>`;
const FIG = (n, estilo) => `<img class="fig" src="${F('fig-' + n + '.png')}" alt="" style="${estilo}">`;
const CMT = (palavra, estilo, quem = 'você') => `<div class="cmt" style="${estilo}"><i></i><div><small>${quem}</small><b>${palavra}</b></div><em>♥</em></div>`;
const FAIXA = (txt, bg, cor, tam, rot = -2, extra = '') => `<div class="bb" style="display:inline-block;align-self:flex-start;background:${bg};color:${cor};font-size:${tam}px;line-height:1;padding:12px 26px 0;transform:rotate(${rot}deg);${extra}">${txt}</div>`;
const SELO = (txt, bg, cor, estilo) => `<div class="bb" style="position:absolute;${estilo};background:${bg};color:${cor};font-size:54px;line-height:1;padding:12px 22px 4px;box-shadow:0 14px 30px rgba(5,10,40,.3);z-index:6">${txt}</div>`;
const CTA_FIM = (fundo, palavra = 'DESAFIO', cor = '#fff') => tela(fundo, `
<div class="blur" style="top:-60px;left:-40px;font-size:420px;color:${fundo === AMAR ? ROSA : AMAR};opacity:.55">COMENTA</div>
${ETIQ('top:56px;left:0;right:0', 'center', 100)}
<div class="ab" style="top:230px;left:80px;right:80px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;z-index:4">
<div class="bb" style="font-size:150px;line-height:.86">QUER O LINK?</div>
${FAIXA('COMENTA ' + palavra, fundo === AMAR ? TINTA : AMAR, fundo === AMAR ? AMAR : TINTA, 120, -2, 'align-self:center')}
<div style="font-weight:600;font-size:36px;line-height:1.3;margin-top:22px;max-width:820px">A gente te manda o link no direct. É grátis.</div>
</div>
${CMT(palavra, 'left:140px;top:770px;transform:rotate(-3deg);z-index:5')}
${FIG('apontando-esquerda', 'right:30px;bottom:0;height:560px;z-index:4')}
${LOGO(40, 'bottom:56px;left:80px')}`, cor);

// ================================================================ CRIATIVOS (tela única)

// 5a · Está no ar
const g5a = [tela(AZUL, `
<div class="blur" style="top:120px;left:-60px;font-size:520px;color:${ROSA};opacity:.6">NO AR</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:210px;left:80px;right:80px;display:flex;flex-direction:column;gap:6px;z-index:4">
<div class="kick" style="align-self:flex-start;margin-bottom:12px">LANÇAMENTO</div>
<div class="bb" style="font-size:168px;line-height:.86">O PODCONST</div>
${FAIXA('AGORA É SITE.', ROSA, '#fff', 168, -2)}
<div style="font-weight:600;font-size:32px;line-height:1.3;margin-top:26px;max-width:430px">Calendário da OAB, números oficiais, peças cobradas e um jogo de Constitucional.</div>
</div>
${FONE('tela-site-escuro.png', 'left:730px;top:520px;width:330px;height:700px;transform:rotate(9deg);z-index:2', 0)}
${FONE('tela-site.png', 'left:570px;top:600px;width:360px;height:760px;transform:rotate(-3deg);z-index:3', 0)}
${SELO('GRÁTIS', AMAR, TINTA, 'left:540px;top:610px;transform:rotate(-8deg)')}
${FIG('boas-vindas', 'left:40px;bottom:0;height:560px;z-index:5')}
${LOGO(40, 'bottom:44px;right:60px')}`)];

// 5b · Qual é a peça?
const g5b = [tela(BRANCO, `
<div class="blur" style="bottom:-140px;right:-60px;font-size:520px;color:#8fb3ff;opacity:.7">PEÇA</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:56px;right:70px;width:150px;height:150px;border-radius:50%;background:${ROSA};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(8deg);box-shadow:0 16px 30px rgba(120,0,120,.3)"><span class="bb" style="font-size:80px;line-height:.8">20s</span><span style="font-weight:700;font-size:20px">VALENDO</span></div>
<div class="ab" style="top:210px;left:80px;right:80px;display:flex;flex-direction:column;gap:20px;z-index:3">
${FAIXA('QUAL É A PEÇA?', TINTA, AMAR, 150, -2)}
<div style="background:#fff;color:${TINTA};padding:40px 44px;box-shadow:0 26px 60px rgba(5,15,50,.18);font-weight:700;font-size:38px;line-height:1.25;margin-top:16px;max-width:700px">O prefeito negou, sem motivo, a licença de funcionamento de uma clínica que cumpriu todos os requisitos. A prova é só documental e o ato tem 30 dias.</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:700px">${['A · Ação popular', 'B · Mandado de segurança', 'C · ADI', 'D · Habeas data'].map((t, i) => `<div style="background:${i % 2 ? '#0a3aa6' : TINTA};color:#fff;font-weight:700;font-size:32px;padding:20px 24px">${t}</div>`).join('')}</div>
</div>
${FIG('duvida', 'right:10px;bottom:150px;height:520px;z-index:2')}
<div class="ab" style="left:80px;right:80px;bottom:72px;display:flex;align-items:center;justify-content:space-between;z-index:4"><div style="background:${AMAR};color:${TINTA};font-weight:700;font-size:32px;padding:12px 22px">Responde aqui embaixo 👇 · mais 5 casos no site</div></div>
${LOGO(30, 'bottom:56px;right:60px')}`, TINTA)];

// 5c · Calouro ou Ministro?
const ranks = [['CALOURO DA CONSTITUIÇÃO', '0 XP', 'duvida'], ['ADVOGANDO EM CONSTITUCIONAL', '900 XP', 'ideia'], ['GUARDIÃO DA CONSTITUIÇÃO', '1.700 XP', 'aprovacao-oab'], ['MINISTRO DO SUPREMO', '2.400 XP', 'missao-cumprida']];
const g5c = [tela(NAVY, `
<div class="marca" style="top:-40px;left:-30px;font-size:560px;color:rgba(255,255,255,.04)">ARENA</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:200px;left:80px;right:80px;z-index:4">
<div class="bb" style="font-size:132px;line-height:.86">VOCÊ É CALOURO</div>
${FAIXA('OU MINISTRO DO STF?', AMAR, TINTA, 132, -2, 'margin-top:8px')}
</div>
<div class="ab" style="left:80px;right:80px;top:540px;bottom:170px;display:flex;align-items:flex-end;gap:16px;z-index:3">
${ranks.map(([n, xp, p], i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:0">
<img src="${F('fig-' + p + '.png')}" alt="" style="height:${170 + i * 26}px;object-fit:contain;filter:drop-shadow(0 16px 20px rgba(0,0,0,.4));margin-bottom:-6px">
<div style="width:100%;height:${130 + i * 95}px;background:${['#16307a', '#0a3aa6', ROSA, AMAR][i]};color:${i === 3 ? TINTA : '#fff'};padding:18px 14px;display:flex;flex-direction:column;gap:8px">
<span class="bb" style="font-size:44px;line-height:.9">${xp}</span><span style="font-weight:700;font-size:21px;line-height:1.15">${n}</span></div></div>`).join('')}
</div>
<div class="ab" style="left:80px;right:80px;bottom:70px;display:flex;justify-content:space-between;align-items:center;z-index:4"><div style="font-weight:700;font-size:32px">Joga a Arena e comenta o seu título 👇</div></div>
${LOGO(34, 'top:70px;right:70px')}`)];

// 5d · Desafio Esquenta grátis
const g5d = [tela(MAG, `
<div class="blur" style="top:60px;left:-40px;font-size:440px;color:${AMAR};opacity:.5">XP</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:200px;left:80px;width:560px;display:flex;flex-direction:column;gap:8px;z-index:4">
<div class="kick" style="align-self:flex-start;margin-bottom:10px">GRÁTIS · OAB 48</div>
<div class="bb" style="font-size:150px;line-height:.86">DESAFIO</div>
${FAIXA('ESQUENTA', AMAR, TINTA, 150, -2)}
<div style="display:flex;flex-direction:column;gap:16px;margin-top:34px">${['Questões com gabarito comentado', 'Missões, XP e insígnias', 'Encontros ao vivo com a dupla', 'Revisão da 2ª fase grátis'].map(t => `<div style="display:flex;gap:16px;align-items:center;font-weight:700;font-size:34px;line-height:1.15"><span style="flex:none;width:46px;height:46px;background:${AMAR};color:${TINTA};display:flex;align-items:center;justify-content:center;font-size:30px">✓</span>${t}</div>`).join('')}</div>
</div>
${FONE('tela-esq-acerto.png', 'left:650px;top:300px;width:360px;height:760px;transform:rotate(6deg);z-index:3', 150)}
${SELO('+30 XP', AMAR, TINTA, 'left:600px;top:330px;transform:rotate(-10deg)')}
${CMT('DESAFIO', 'left:80px;bottom:86px;transform:rotate(-2deg);z-index:5', 'comenta')}
${FIG('quiz', 'right:30px;bottom:0;height:400px;z-index:4')}
${LOGO(34, 'top:70px;right:70px')}`)];

// 5e · 29,6%
const g5e = [tela(AMAR, `
<div class="marca" style="bottom:-80px;left:-30px;font-size:520px;color:rgba(11,26,74,.06)">FGV</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:190px;left:70px;right:70px;z-index:3">
<div class="bb" style="font-size:420px;line-height:.8;color:${TINTA};letter-spacing:-4px">29,6%</div>
${FAIXA('É CONSTITUCIONAL.', ROSA, '#fff', 110, -2, 'margin-top:10px')}
<div style="font-weight:700;font-size:40px;line-height:1.2;color:${TINTA};margin-top:34px;max-width:560px">A maior taxa de aprovação da 2ª fase entre as 7 áreas.</div>
<div style="font-weight:500;font-size:24px;line-height:1.35;color:${TINTA};opacity:.75;margin-top:16px;max-width:540px">Exame de Ordem em Números (FGV/OAB), exames II a XXIX. Empresarial teve a menor: 11,8%.</div>
</div>
${FIG('aprovacao-oab', 'right:20px;bottom:120px;height:600px;z-index:2')}
<div class="ab" style="left:80px;bottom:70px;background:${TINTA};color:${AMAR};font-weight:700;font-size:30px;padding:12px 22px;z-index:4">Mais dados da OAB no nosso site · link na bio</div>
${LOGO(34, 'top:70px;right:70px')}`, TINTA)];

// 5f · 28/02
const g5f = [tela(AZUL, `
<div class="blur" style="top:120px;right:-80px;font-size:520px;color:${ROSA};opacity:.55">28.02</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:190px;left:80px;width:520px;z-index:4">
<div style="width:330px;background:#fff;color:${TINTA};box-shadow:0 30px 60px rgba(5,10,40,.4);transform:rotate(-5deg)"><div style="background:${ROSA};color:#fff;font-weight:700;font-size:26px;letter-spacing:2px;padding:12px 22px;white-space:nowrap">FEVEREIRO 2027</div><div class="bb" style="font-size:250px;line-height:.85;padding:26px 26px 0;text-align:center">28</div><div style="font-weight:700;font-size:28px;text-align:center;padding:4px 0 26px">2ª fase · 48º Exame</div></div>
<div class="bb" style="font-size:118px;line-height:.88;margin-top:60px">A 2ª FASE TEM DATA.</div>
${FAIXA('E VOCÊ, TEM MÉTODO?', AMAR, TINTA, 96, -2, 'margin-top:10px')}
<div style="font-weight:600;font-size:30px;line-height:1.3;margin-top:24px">Contagem regressiva e calendário do 48º e do 49º no site. Data provável divulgada pela OAB.</div>
</div>
${FONE('tela-site.png', 'left:640px;top:380px;width:380px;height:800px;transform:rotate(6deg);z-index:3', 360)}
${LOGO(40, 'bottom:44px;right:60px')}
<div class="arr" style="font-size:28px">Link na bio</div>`)];

// ================================================================ CARROSSÉIS

// 5g · O Podconst virou site
const g5g = [
  tela(AZUL, `
<div class="blur" style="top:140px;left:-60px;font-size:500px;color:${ROSA};opacity:.6">SITE</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:210px;left:80px;right:80px;display:flex;flex-direction:column;gap:6px;z-index:4">
<div class="kick" style="align-self:flex-start;margin-bottom:12px">NOVIDADE NO AR</div>
<div class="bb" style="font-size:176px;line-height:.86">O PODCONST</div>
${FAIXA('VIROU SITE.', AMAR, TINTA, 176, -2)}
<div style="font-weight:600;font-size:34px;line-height:1.3;margin-top:24px;max-width:480px">E tem coisa que nenhum outro tem. Arrasta pra ver.</div>
</div>
${FONE('tela-site.png', 'left:600px;top:470px;width:400px;height:840px;transform:rotate(6deg);z-index:3', 0)}
${FIG('apontando-direita', 'left:60px;bottom:0;height:470px;z-index:5')}
${LOGO(40, 'bottom:44px;right:60px')}`),

  tela(BRANCO, `
${LINHAS(TINTA)}
<div class="ab" style="top:150px;left:80px;right:80px">
<div class="bb" style="font-size:120px;line-height:.86">TUDO DA OAB</div>
${FAIXA('NUM LUGAR SÓ', ROSA, '#fff', 120, -2, 'margin-top:6px')}
</div>
<div class="ab" style="top:470px;left:80px;right:80px;display:grid;grid-template-columns:1fr 1fr;gap:22px">
${[['📅', 'CALENDÁRIO', '48º e 49º Exame, com o que é oficial e o que é previsão'], ['📊', 'NÚMEROS', 'Inscritos e aprovação dos últimos exames'], ['⚖️', 'PEÇAS COBRADAS', 'Do 32º ao 47º Exame, peça por peça'], ['📝', 'COMO É A PROVA', '1ª fase por matéria e a nota da 2ª'], ['🎮', 'ARENA', 'Um jogo pra testar se Constitucional é a sua'], ['📚', 'CURSOS E MATERIAIS', 'Método VDE, Vadão e o kit da 2ª fase']].map(([e, t, s]) => `<div class="tile"><b><span style="font-family:'Space Grotesk'">${e}</span> ${t}</b><span>${s}</span></div>`).join('')}
</div>`, TINTA),

  tela(MAG, `
${LINHAS()}
<div class="blur" style="bottom:-120px;right:-60px;font-size:460px;color:${AMAR};opacity:.5">TIC TAC</div>
<div class="ab" style="top:150px;left:80px;right:80px;display:flex;flex-direction:column;gap:6px">
<div class="bb" style="font-size:120px;line-height:.86">CONTAGEM</div>
${FAIXA('REGRESSIVA', AMAR, TINTA, 120, -2)}
<div style="font-weight:600;font-size:34px;line-height:1.3;margin-top:22px;max-width:760px">Assim que você abre o site, sabe quanto falta para a 2ª fase.</div>
</div>
<div class="ab" style="top:620px;left:80px;right:80px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px">
${[['DIAS', '59'], ['HORAS', '17'], ['MIN', '40'], ['SEG', '22']].map(([l, n]) => `<div style="background:${TINTA};padding:26px 0 18px;text-align:center;box-shadow:0 20px 40px rgba(60,0,60,.3)"><div class="bb" style="font-size:150px;line-height:.85">${n}</div><div style="font-weight:700;font-size:24px;letter-spacing:4px;color:${AMAR}">${l}</div></div>`).join('')}
</div>
<div class="ab" style="top:930px;left:80px;right:80px;display:flex;flex-direction:column;gap:14px">
${[['1ª FASE', '10/01/2027'], ['2ª FASE', '28/02/2027']].map(([a, b]) => `<div style="display:flex;justify-content:space-between;align-items:center;background:rgba(80,0,80,.22);padding:16px 26px;font-weight:700;font-size:38px"><span>${a} · 48º Exame</span><span class="bb" style="font-size:60px;color:${AMAR}">${b}</span></div>`).join('')}
<div style="font-size:24px;opacity:.85">Datas prováveis divulgadas pela OAB. Exemplo de contagem.</div>
</div>`),

  tela(AZUL, `
${LINHAS()}
<div class="ab" style="top:150px;left:80px;right:80px">
<div class="bb" style="font-size:112px;line-height:.86">AS PEÇAS QUE A</div>
${FAIXA('FGV JÁ COBROU', AMAR, TINTA, 112, -2, 'margin-top:6px')}
<div style="font-weight:600;font-size:30px;margin-top:22px">Constitucional, do 32º ao 47º Exame*</div>
</div>
<div class="ab" style="top:520px;left:80px;right:80px;display:flex;flex-direction:column;gap:20px">
${[['Mandado de segurança', 4], ['ADI', 3], ['Ação popular', 3], ['Reclamação', 2], ['ADC', 2], ['Mandado de injunção', 1], ['ADPF', 1]].map(([n, v]) => `<div style="display:grid;grid-template-columns:360px 1fr 70px;align-items:center;gap:18px;font-weight:700;font-size:32px"><span>${n}</span><i style="height:30px;background:rgba(255,255,255,.14);display:block"><span style="display:block;height:100%;width:${v * 25}%;background:${v >= 3 ? AMAR : ROSA}"></span></i><span class="bb" style="font-size:54px;text-align:right">${v}x</span></div>`).join('')}
</div>
<div class="ab" style="left:80px;right:80px;bottom:120px;font-size:22px;opacity:.85">*Peça do 47º divulgada por cursinho, ainda sem o padrão de resposta da FGV. No site você toca na peça e vê em quais exames ela caiu.</div>`),

  tela(AMAR, `
${LINHAS(TINTA)}
<div class="ab" style="top:150px;left:80px;width:540px;display:flex;flex-direction:column;gap:6px;z-index:3">
<div class="kick" style="align-self:flex-start;margin-bottom:10px">EXCLUSIVO</div>
<div class="bb" style="font-size:120px;line-height:.86">E TEM UM JOGO:</div>
${FAIXA('ARENA', ROSA, '#fff', 150, -2)}
<div style="font-weight:700;font-size:34px;line-height:1.25;margin-top:24px">6 casos no estilo FGV com cronômetro, combo e XP. Depois, mito ou verdade.</div>
<div style="font-weight:500;font-size:28px;line-height:1.3;margin-top:14px">No fim, você ganha um título: de Calouro da Constituição a Ministro do Supremo.</div>
</div>
${FONE('tela-arena-caso.png', 'left:640px;top:330px;width:370px;height:780px;transform:rotate(6deg);z-index:3', 0)}
${SELO('+100 XP', TINTA, AMAR, 'left:590px;top:380px;transform:rotate(-8deg)')}`, TINTA),

  tela(NAVY, `
${LINHAS()}
<div class="ab" style="top:150px;left:80px;right:80px">
<div class="bb" style="font-size:120px;line-height:.86">CURSOS E</div>
${FAIXA('MATERIAIS', AMAR, TINTA, 120, -2, 'margin-top:6px')}
</div>
<img src="${F('pratica-e-treino-capa.webp')}" alt="" style="position:absolute;left:350px;top:640px;width:300px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.5));transform:rotate(7deg)">
<img src="${F('vadao-capa.webp')}" alt="" style="position:absolute;left:50px;top:470px;width:370px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.5));transform:rotate(-5deg);z-index:2">
<div class="ab" style="right:70px;top:480px;width:290px;display:flex;flex-direction:column;gap:18px">
${[['MÉTODO VDE', '2ª fase com a dupla'], ['MENTORIA', 'exclusiva para alunos VDE'], ['VADÃO', '12ª edição · OAB 48'], ['PRÁTICA E TREINO', 'peças e questões']].map(([a, b]) => `<div style="border-left:6px solid ${AMAR};padding-left:16px"><div class="bb" style="font-size:46px;line-height:.95">${a}</div><div style="font-size:22px;opacity:.9">${b}</div></div>`).join('')}
</div>
<div class="ab" style="left:80px;bottom:120px;background:${ROSA};font-weight:700;font-size:30px;padding:10px 20px">Cupom SOUVDE</div>`),

  CTA_FIM(AZUL, 'SITE'),
];

// 5h · Site + plataforma: entra no desafio em 4 passos
const PASSO = (n, fundo, cor, titulo, faixa, faixaBg, faixaCor, texto, fone, y, selo) => tela(fundo, `
${LINHAS(cor)}
<div class="ab" style="top:150px;left:80px;width:560px;display:flex;flex-direction:column;gap:6px;z-index:3">
<div class="bb" style="font-size:230px;line-height:.75;color:${faixaBg};opacity:.95">0${n}</div>
<div class="bb" style="font-size:112px;line-height:.86;margin-top:24px">${titulo}</div>
${FAIXA(faixa, faixaBg, faixaCor, 112, -2)}
<div style="font-weight:600;font-size:33px;line-height:1.3;margin-top:24px">${texto}</div>
</div>
${FONE(fone, 'left:650px;top:300px;width:360px;height:760px;transform:rotate(6deg);z-index:2', y)}
${selo || ''}`, cor);
const g5h = [
  tela(MAG, `
<div class="blur" style="top:100px;left:-60px;font-size:480px;color:${AMAR};opacity:.5">ABERTO</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:210px;left:80px;width:600px;display:flex;flex-direction:column;gap:6px;z-index:4">
<div class="kick" style="align-self:flex-start;margin-bottom:12px">SITE + PLATAFORMA</div>
<div class="bb" style="font-size:136px;line-height:.86">O DESAFIO<br>ESQUENTA</div>
${FAIXA('ESTÁ ABERTO', AMAR, TINTA, 128, -2, 'white-space:nowrap')}
<div style="font-weight:600;font-size:32px;line-height:1.3;margin-top:24px;max-width:500px">Entra em 4 passos. Leva menos de 1 minuto.</div>
</div>
${FONE('tela-esq-jornada.png', 'left:680px;top:470px;width:350px;height:740px;transform:rotate(6deg);z-index:3', 0)}
${SELO('GRÁTIS', AMAR, TINTA, 'left:640px;top:500px;transform:rotate(-8deg)')}
${FIG('boas-vindas', 'left:60px;bottom:0;height:400px;z-index:5')}
${LOGO(40, 'bottom:44px;right:60px')}`),
  PASSO(1, BRANCO, TINTA, 'ENTRA NO', 'SITE', ROSA, '#fff', 'É o link que a gente te manda. A página inicial já mostra o calendário e quanto falta para a prova.', 'tela-site.png', 0),
  PASSO(2, AZUL, '#fff', 'CRIA SUA', 'CONTA GRÁTIS', AMAR, TINTA, 'Nome, e-mail e senha. Pronto: seu progresso fica salvo, no celular ou no computador.', 'tela-cadastro.png', 0),
  PASSO(3, AMAR, TINTA, 'RESPONDE E', 'GANHA XP', ROSA, '#fff', '+30 XP no acerto, +10 no erro. E todo gabarito vem comentado, com o porquê da resposta.', 'tela-esq-acerto.png', 150, SELO('+30 XP', TINTA, AMAR, 'left:600px;top:330px;transform:rotate(-8deg)')),
  PASSO(4, NAVY, '#fff', 'MISSÕES E', 'ENCONTROS AO VIVO', AMAR, TINTA, 'Quizzes que liberam insígnias e encontros ao vivo com a Natália e o Líbero.', 'tela-esq-quizzes.png', 0),
  tela(MAG, `
${LINHAS()}
<div class="ab" style="top:150px;left:80px;right:80px">
<div class="bb" style="font-size:130px;line-height:.86">E AINDA TEM</div>
${FAIXA('DE BÔNUS', AMAR, TINTA, 130, -2, 'margin-top:6px')}
</div>
<div class="ab" style="top:520px;left:80px;right:80px;display:flex;flex-direction:column;gap:22px">
${[['Revisão da 2ª fase', 'material gratuito para baixar'], ['App no celular', 'instala direto do site, sem loja'], ['Grupo no WhatsApp', 'avisos dos desafios e materiais novos'], ['Arena Constitucional', 'o jogo para escolher sua área']].map(([a, b]) => `<div style="display:flex;gap:22px;align-items:center;background:rgba(80,0,80,.22);padding:20px 26px"><span style="flex:none;width:58px;height:58px;background:${AMAR};color:${TINTA};display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:700">✓</span><div><div style="font-weight:700;font-size:40px;line-height:1.1">${a}</div><div style="font-size:27px;opacity:.9">${b}</div></div></div>`).join('')}
</div>`),
  CTA_FIM(AZUL, 'DESAFIO'),
];

// 5i · A 2ª fase virou jogo
const g5i = [
  tela(NAVY, `
<div class="marca" style="top:-30px;left:-30px;font-size:600px;color:rgba(255,255,255,.04)">GAME</div>
${ETIQ('top:56px;left:80px', 'flex-start', 0)}
<div class="ab" style="top:60px;right:70px;display:flex;gap:12px;z-index:5">${[['XP', '1.240'], ['COMBO', 'x5']].map(([a, b]) => `<div style="background:#16307a;border:3px solid ${AMAR};padding:8px 16px;font-weight:700;font-size:24px"><span style="color:${AMAR}">${a}</span> ${b}</div>`).join('')}</div>
<div class="ab" style="top:240px;left:80px;right:80px;display:flex;flex-direction:column;gap:6px;z-index:4">
<div class="bb" style="font-size:170px;line-height:.86">A 2ª FASE</div>
${FAIXA('VIROU JOGO.', ROSA, '#fff', 170, -2)}
<div style="font-weight:600;font-size:34px;line-height:1.3;margin-top:24px;max-width:560px">XP, combo, missões e títulos. Só que o prêmio é a carteira.</div>
</div>
${FIG('quiz', 'right:30px;bottom:0;height:640px;z-index:3')}
<div class="arr">Arrasta →</div>
`),

  tela(BRANCO, `
${LINHAS(TINTA)}
<div class="ab" style="top:150px;left:80px;right:80px">
<div class="bb" style="font-size:120px;line-height:.86">COMO SE</div>
${FAIXA('GANHA XP', ROSA, '#fff', 120, -2, 'margin-top:6px')}
</div>
<div class="ab" style="top:480px;left:80px;right:80px;display:flex;flex-direction:column;gap:16px">
${[['+30', 'acerto nas questões do Desafio Esquenta'], ['+10', 'erro também conta: você aprende com o gabarito'], ['+100', 'cada peça certa na Arena'], ['+100', 'bônus de rapidez: quanto antes, mais XP'], ['+25', 'por acerto seguido no combo']].map(([a, b], i) => `<div style="display:flex;gap:26px;align-items:center;background:#fff;padding:18px 26px;box-shadow:0 14px 30px rgba(5,15,50,.1)"><span class="bb" style="flex:none;width:170px;font-size:84px;line-height:.9;color:${i % 2 ? ROSA : '#0a3aa6'}">${a}</span><span style="font-weight:700;font-size:33px;line-height:1.2">${b}</span></div>`).join('')}
</div>
<div class="ab" style="left:80px;right:80px;bottom:120px;font-size:22px;opacity:.75">Bônus de rapidez de até 100 XP por caso. Combo: +25 XP a cada acerto seguido a partir do segundo.</div>`, TINTA),

  tela(AZUL, `
${LINHAS()}
<div class="ab" style="top:150px;left:80px;right:80px">
<div class="bb" style="font-size:120px;line-height:.86">QUAL TÍTULO</div>
${FAIXA('VOCÊ LEVA?', AMAR, TINTA, 120, -2, 'margin-top:6px')}
</div>
<div class="ab" style="top:500px;left:80px;right:80px;display:flex;flex-direction:column;gap:18px">
${ranks.map(([n, xp, p], i) => `<div style="display:flex;align-items:center;gap:22px;background:${i === 3 ? AMAR : 'rgba(255,255,255,.1)'};color:${i === 3 ? TINTA : '#fff'};padding:12px 24px 12px 12px;height:150px"><img src="${F('fig-' + p + '.png')}" alt="" style="height:130px;width:110px;object-fit:contain;object-position:bottom"><div style="flex:1"><div class="bb" style="font-size:56px;line-height:.95">${n}</div><div style="font-weight:600;font-size:24px">a partir de ${xp}</div></div><span class="bb" style="font-size:80px;opacity:.5">${i + 1}</span></div>`).join('')}
</div>`),

  tela(MAG, `
${LINHAS()}
<div class="ab" style="top:150px;left:80px;width:560px;display:flex;flex-direction:column;gap:6px;z-index:3">
<div class="bb" style="font-size:120px;line-height:.86">MISSÕES QUE</div>
${FAIXA('LIBERAM INSÍGNIAS', AMAR, TINTA, 100, -2)}
<div style="font-weight:600;font-size:33px;line-height:1.3;margin-top:24px">Cada quiz é uma missão rápida. Terminou, desbloqueou. A sua jornada mostra tudo o que você já conquistou.</div>
</div>
${FONE('tela-esq-quizzes.png', 'left:650px;top:300px;width:360px;height:760px;transform:rotate(6deg);z-index:2', 0)}
${FIG('revisao-flashcards', 'left:80px;bottom:0;height:400px;z-index:3')}`),

  tela(AMAR, `
${LINHAS(TINTA)}
<div class="ab" style="top:150px;left:80px;right:80px">
<div class="bb" style="font-size:112px;line-height:.86">E O GABARITO</div>
${FAIXA('TE ENSINA', ROSA, '#fff', 112, -2, 'margin-top:6px')}
</div>
<div class="ab" style="top:470px;left:80px;width:520px;font-weight:600;font-size:34px;line-height:1.3">Errou? A dupla aparece com a explicação e o artigo. Acertou? Confete e XP. O erro também soma: +10.</div>
${FONE('tela-esq-acerto.png', 'left:650px;top:330px;width:360px;height:760px;transform:rotate(6deg);z-index:2', 300)}
${FIG('ideia', 'left:120px;bottom:0;height:470px;z-index:3')}`, TINTA),

  tela(NAVY, `
${LINHAS()}
<div class="ab" style="top:150px;left:80px;right:80px">
<div class="bb" style="font-size:120px;line-height:.86">DESAFIA UM</div>
${FAIXA('AMIGO', AMAR, TINTA, 140, -2, 'margin-top:6px')}
<div style="font-weight:600;font-size:34px;line-height:1.3;margin-top:26px;max-width:860px">Terminou a Arena? Manda o seu placar e vê quem leva o título mais alto. Estudar junto rende mais.</div>
</div>
${FONE('tela-arena-placar-escuro.png', 'left:200px;top:640px;width:330px;height:700px;transform:rotate(-6deg);z-index:2', 0)}
${FONE('tela-arena-placar.png', 'left:540px;top:600px;width:330px;height:700px;transform:rotate(6deg);z-index:3', 0)}
${SELO('VS', ROSA, '#fff', 'left:470px;top:780px;font-size:90px;transform:rotate(-6deg)')}`),

  CTA_FIM(MAG, 'DESAFIO'),
];

export const GRUPOS_LANC = { '5a': g5a, '5b': g5b, '5c': g5c, '5d': g5d, '5e': g5e, '5f': g5f, '5g': g5g, '5h': g5h, '5i': g5i };

export function lancamentoHtml(grupo) {
  const telas = GRUPOS_LANC[grupo];
  if (!telas) return null;
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@400;500;600;700&family=Unbounded:wght@900&display=swap" rel="stylesheet">
<style>${css}</style></head><body>${telas.join('\n')}</body></html>`;
}
