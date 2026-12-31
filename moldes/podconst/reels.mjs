// Reels 1080×1920 da campanha do site e do Desafio Esquenta, na identidade do site/app do Podconst
// (kit-site.mjs: Poppins, navy, azul, menta). Sem narração: só trilha e texto na tela.
//
// Cada reel é uma linha do tempo: um celular (ou janela de navegador) fica na tela o vídeo inteiro mostrando
// o site/app de verdade, com rolagem suave (devagar dentro de cada seção, rápida entre seções), toques, troca
// de telas e zoom; as legendas trocam em cima. Cenas de tela cheia (gancho, dores, depoimentos, passo 1 e o CTA
// final "Comenta DESAFIO") entram por cima nos trechos marcados.
//
// As telas são capturas reais (fora do git) em fotos/v/, feitas no formato do vídeo: celular 390×720 css
// (a 2× ou 3×) e computador 1180×1400 css a 2×; páginas compridas ficam divididas em blocos de 6.000 px.
// fotos/v/telas.json guarda tamanhos, densidade e as posições das seções (para a rolagem parar nelas).
// Trilhas (ElevenLabs Music, sem voz) em saida/reels/musica/.
//
// Uso (nuvem): CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node reels.mjs [id]
// PREVIA=1 gera só fotos dos instantes em `previa` de cada reel (saida/reels/previa/), em segundos.
// Saída: saida/reels/<id>.mp4 e saida/reels/<id>-capa.jpg.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { C, FUNDO, FONTES, kitCss, pecas, PILL, XP, CHECK, QUOTE, DEPO } from './kit-site.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(root, 'saida', 'reels');
const FPS = 30;
const { fig, foto } = pecas('../../fotos');
const TL = JSON.parse(fs.readFileSync(path.join(root, 'fotos', 'v', 'telas.json'), 'utf8'));
const SEC = { cel: TL.meta.celSite, pc: TL.meta.pcSite };

// ---------------------------------------------------------------- utilidades
const f2 = n => (+n).toFixed(3);
const vis = (t0, t1) => `data-ini="${f2(t0)}" data-fim="${f2(t1)}"`;
let KF = [], nKF = 0; // keyframes gerados para rolagem e zoom
const SUAVE = 'cubic-bezier(.45,.05,.55,.95)', RAPIDO = 'cubic-bezier(.75,0,.25,1)';
function keyframes(stops, t0, t1, valor) {
  const nome = 'k' + (nKF++), d = t1 - t0;
  const linhas = stops.map(([t, ...v], i) => {
    const pct = Math.min(100, Math.max(0, ((t - t0) / d) * 100)).toFixed(3);
    const prox = stops[i + 1];
    const ease = prox && prox[0] - t < 1.0 ? RAPIDO : SUAVE; // trecho curto = salto entre seções
    return `${pct}%{transform:${valor(...v)};animation-timing-function:${ease}}`;
  });
  KF.push(`@keyframes ${nome}{${linhas.join('')}}`);
  return `animation:${nome} ${f2(d)}s linear ${f2(t0)}s both`;
}

// Título com entrada palavra por palavra a partir de t; *trecho* sai em destaque
function TIT(txt, tam, t, passo = 0.06, est = '') {
  let i = 0, dest = false;
  const pal = txt.split(/(\s+|<br>)/).filter(p => p && !/^\s+$/.test(p)).map(p => {
    if (p === '<br>') return '<br>';
    let w = p;
    if (w.startsWith('*')) { dest = true; w = w.slice(1); }
    const fecha = w.endsWith('*'); if (fecha) w = w.slice(0, -1);
    const s = `<span class="w${dest ? ' em' : ''}" style="--a:${f2(t + passo * i++)}s">${w}</span>`;
    if (fecha) dest = false;
    return s;
  });
  return `<div class="k-h" style="font-size:${tam}px;${est}">${pal.join(' ')}</div>`;
}
const TOPO = (dir = '') => `<div class="topo"><img src="${foto('logo-app.png')}" alt="">${dir}</div>`;

// ---------------------------------------------------------------- aparelhos
// Uma tela (captura) dentro do aparelho, visível de t0 a t1. rola: [[t, y em px css da página], ...].
// cab: altura do cabeçalho fixo da página (fica parado no topo enquanto a página rola).
function tela(nome, t0, t1, k, vh, { rola = null, cab = 0, toques = [] } = {}) {
  const T = TL.telas[nome];
  if (!T) throw new Error('tela não encontrada: ' + nome);
  const cssW = T.w / T.dsf, cssH = T.h / T.dsf, max = Math.max(0, cssH - vh);
  const blocos = T.tiles.map(([n]) => `<img src="${foto('v/' + n)}" alt="">`).join('');
  const st = rola ? rola.map(([t, y]) => [t, Math.min(y, max) * k]) : null;
  const anim = st ? `style="${keyframes(st, t0, t1, y => `translateY(${-y.toFixed(1)}px)`)}"` : '';
  const fixo = cab ? `<div class="cab" style="height:${(cab * k).toFixed(1)}px"><img src="${foto('v/' + T.tiles[0][0])}" alt=""></div>` : '';
  const tq = toques.map(([t, x, y]) => `<i class="tq" ${vis(t - 0.05, t + 0.9)} style="left:${(x * k).toFixed(0)}px;top:${(y * k).toFixed(0)}px;--a:${f2(t - 0.05)}s"></i>`).join('');
  return `<div class="tl" ${vis(t0, t1 + 0.4)} style="--a:${f2(t0)}s"><div class="rolo" ${anim}>${blocos}</div>${fixo}${tq}</div>`;
}
// Celular grande no centro. telas: lista de [nome, t0, t1, opções]. zoom: [[t, escala, dx, dy], ...]
const CEL_W = 660, CEL_SW = CEL_W - 32, CEL_K = CEL_SW / 390, CEL_SH = Math.round(720 * CEL_K);
function CEL(t0, t1, telas, { zoom = null, top = 560 } = {}) {
  const z = zoom ? `style="${keyframes(zoom.map(([t, s, dx, dy]) => [t, s, dx, dy]), t0, t1, (s, dx, dy) => `translate(${dx}px,${dy}px) scale(${s})`)}"` : '';
  return `<div class="ap" ${vis(t0, t1)} style="left:${(1080 - CEL_W) / 2}px;top:${top}px;--a:${f2(t0)}s"><div ${z}><div class="flut" style="--a:${f2(t0)}s"><div class="cel" style="width:${CEL_W}px;height:${CEL_SH + 32}px"><div class="ilha"></div><div class="tela" style="height:${CEL_SH}px">${telas.map(([n, a, b, o]) => tela(n, a, b, CEL_K, 720, o)).join('')}</div></div></div></div></div>`;
}
// Janela de navegador (computador, 1180 css de largura)
const PC_W = 1000, PC_K = PC_W / 1180, PC_SH = 1100;
function PC(t0, t1, telas, { top = 580 } = {}) {
  return `<div class="ap" ${vis(t0, t1)} style="left:40px;top:${top}px;--a:${f2(t0)}s"><div class="flut" style="--a:${f2(t0)}s"><div class="k-win" style="position:relative;width:${PC_W}px"><div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>podconst · site</span></div><div class="tela" style="height:${PC_SH}px">${telas.map(([n, a, b, o]) => tela(n, a, b, PC_K, PC_SH / PC_K, o)).join('')}</div></div></div></div>`;
}

// ---------------------------------------------------------------- camadas
const LEG = (t0, t1, txt, tam = 84) => `<div class="leg" ${vis(t0, t1)} style="--s:${f2(t1 - 0.22)}s">${TIT(txt, tam, t0 + 0.05)}</div>`;
const LEGP = (t0, t1, n, txt) => `<div class="leg" ${vis(t0, t1)} style="--s:${f2(t1 - 0.22)}s;display:flex;align-items:center;gap:30px"><div class="k-passo pop" style="--a:${f2(t0)}s;width:130px;height:130px;font-size:66px;border-radius:36px;flex:none">${n}</div>${TIT(txt, 80, t0 + 0.15)}</div>`;
const SELO = (t0, t1, html, est) => `<div class="selo pop" ${vis(t0, t1)} style="--a:${f2(t0)}s;${est}"><div class="flut2" style="--a:${f2(t0)}s">${html}</div></div>`;
// Cena de tela cheia por cima de tudo
const CENA = (t0, t1, fundo, corpo) => `<div class="cena ${fundo}" ${vis(t0, t1)} style="--a:${f2(t0)}s"><div style="position:absolute;inset:0;background:${FUNDO[fundo]}"></div><div class="k-grade"></div>${corpo}</div>`;
const AT = (est, html) => `<div style="position:absolute;${est}">${html}</div>`;
const SOBE = (a, est, html) => `<div class="sobe" style="position:absolute;--a:${f2(a)}s;${est}">${html}</div>`;
function CONFETE(t, n = 50) {
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return `<div ${vis(t, t + 3)} style="position:absolute;inset:0;z-index:60;pointer-events:none">${Array.from({ length: n }, () => `<i class="conf" style="left:${(r() * 100).toFixed(1)}%;--a:${f2(t + r() * 0.4)}s;--dx:${((r() - .5) * 320).toFixed(0)}px;--r:${(r() * 900).toFixed(0)}deg;background:${[C.mint, C.gold, '#fff', '#3fa1ff', C.coral][Math.floor(r() * 5)]};width:${14 + r() * 12}px;height:${20 + r() * 16}px"></i>`).join('')}</div>`;
}
const COMENT = a => `<div class="coment pop" style="--a:${f2(a)}s"><div class="av"></div><div><small>você · agora</small><b class="digita" style="--a:${f2(a + 0.5)}s">DESAFIO</b></div><svg viewBox="0 0 24 24" fill="#ed4956"><path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2 0 3.4 1.1 4.2 2.4C11.8 6.1 13.2 5 15.2 5c3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z"/></svg></div>`;
const CTA = (t0, t1, fundo = 'site', titulo = 'Comenta *DESAFIO*<br>que a gente te<br>manda o link.') => CENA(t0, t1 + 1, fundo, `
${TOPO(PILL('<b>Grátis</b> · OAB 48'))}
${AT('left:80px;right:80px;top:330px', TIT(titulo, 108, t0 + 0.2, 0.07))}
${SOBE(t0 + 1.0, 'left:70px;top:860px;transform:rotate(-3deg)', COMENT(t0 + 1.0))}
${SOBE(t0 + 0.6, 'right:-10px;top:1010px;height:660px', fig('apontando-esquerda', 'position:relative;height:660px'))}
${SOBE(t0 + 1.6, 'left:80px;top:1130px', `<div class="k-p" style="font-size:34px;max-width:520px">Natália Valença e Líbero Filho<br><b style="color:${fundo === 'claro' ? C.ink : '#fff'}">Desafio Esquenta OAB 48</b></div>`)}`);

// Rolagens do site: para em cada seção (px css do topo da seção menos o cabeçalho)
const s = (ap, id, extra = 0) => SEC[ap][id] - SEC[ap].header - 24 + extra;
// Fluxo da questão no celular: q-1 (pergunta) → toque na B → q-2 → toque em Confirmar → q-3 → q-4 (explicação)
const QUESTAO = (t, d = [1.5, 1.2, 1.2, 2.6]) => {
  const [a, b, c, e] = d, t1 = t + a, t2 = t1 + b, t3 = t2 + c, t4 = t3 + e;
  return { telas: [['cel-q-1', t, t1, { toques: [[t1 - 0.45, 190, 300]] }], ['cel-q-2', t1, t2, { toques: [[t2 - 0.45, 195, 548]] }], ['cel-q-3', t2, t3], ['cel-q-4', t3, t4]], acerto: t2, fim: t4 };
};
const XPSELO = (t, t1) => SELO(t + 0.15, t1, XP('+30 XP'), 'left:40px;top:1180px;transform:rotate(-6deg)') + CONFETE(t + 0.15);

// ---------------------------------------------------------------- reels
const R = [];

// 1. O site no ar (celular)
{
  const sc = (id, e = 0) => s('cel', id, e);
  const rola = [[0.3, 0], [3.0, 0], [3.8, sc('cursos-e-materiais')], [7.0, sc('cursos-e-materiais', 360)], [7.8, sc('aprovados')], [11.4, sc('aprovados', 480)],
    [12.2, sc('oab')], [15.4, sc('oab', 380)], [16.2, sc('calendario')], [19.4, sc('calendario', 320)], [20.2, sc('pecas')], [23.4, sc('pecas', 360)], [24.2, sc('desafios')], [27.8, sc('desafios', 260)]];
  R.push({ id: 'reel-1-site-no-ar', musica: 'e-site.mp3', fundo: 'site', total: 32.4, previa: [2.8, 6.8, 11, 15, 19, 23, 27, 31.5], corpo: `
${TOPO(PILL('<i class="ponto"></i>Site novo'))}
${CEL(0.3, 28.2, [['cel-site-full', 0.3, 28.2, { rola, cab: SEC.cel.header }]])}
${LEG(0, 3.2, 'O site do Podconst<br>*está no ar.*')}${LEG(3.2, 7.4, 'Cursos e materiais,<br>*do zero à carteira.*')}${LEG(7.4, 11.8, '29 aprovados<br>*contando como foi.*')}
${LEG(11.8, 15.8, 'Os números<br>*da OAB.*')}${LEG(15.8, 19.8, 'Todas as datas<br>*do Exame.*')}${LEG(19.8, 23.8, 'As peças que<br>*a banca cobra.*')}${LEG(23.8, 28.2, 'E o *Desafio Esquenta,*<br>grátis.')}
${SELO(8.4, 11.6, PILL('<b>29</b> aprovados'), 'left:40px;top:1150px;transform:rotate(-5deg)')}
${SELO(20.8, 23.6, PILL('Do <b>32º</b> ao <b>47º</b> Exame'), 'right:40px;top:1260px;transform:rotate(4deg)')}
${SELO(24.8, 28, PILL('<b>Grátis</b> · OAB 48'), 'left:40px;top:1240px;transform:rotate(-4deg)')}
${CTA(28.2, 32.4)}` });
}

// 2. Tour do site no computador
{
  const sp = (id, e = 0) => s('pc', id, e);
  const rola = [[0.3, 0], [3.0, 0], [3.8, sp('cursos-e-materiais')], [6.6, sp('cursos-e-materiais', 220)], [7.4, sp('aprovados')], [10.4, sp('aprovados', 260)],
    [11.2, sp('oab')], [14.0, sp('oab', 160)], [14.8, sp('calendario')], [17.6, sp('calendario', 120)], [18.4, sp('pecas')], [21.4, sp('pecas', 220)], [22.2, sp('desafios')], [26.6, sp('desafios', 120)]];
  R.push({ id: 'reel-2-tour-site', musica: 'd-app.mp3', fundo: 'site', total: 31.2, previa: [2.8, 6.4, 10, 13.8, 17.4, 21, 25.5, 30.5], corpo: `
${TOPO(PILL('<i class="ponto"></i>No computador'))}
${PC(0.3, 27, [['pc-site-full', 0.3, 27, { rola, cab: SEC.pc.header }]])}
${LEG(0, 3.0, 'O site novo,<br>*no computador.*')}${LEG(3.0, 6.8, 'Cursos e materiais<br>*num lugar só.*')}${LEG(6.8, 10.8, '29 aprovados<br>*em Constitucional.*')}
${LEG(10.8, 14.4, 'Os números<br>*da OAB.*')}${LEG(14.4, 18.0, 'O calendário<br>*do Exame.*')}${LEG(18.0, 21.8, 'As peças que<br>*a banca cobra.*')}${LEG(21.8, 27, 'E os desafios,<br>*já liberados.*')}
${CTA(27, 31.2, 'site', 'Quer o link?<br>Comenta<br>*DESAFIO.*')}` });
}

// 3. Por dentro do Desafio Esquenta (celular)
{
  const q = QUESTAO(13.6);
  R.push({ id: 'reel-3-desafio-por-dentro', musica: 'f-desafio.mp3', fundo: 'azul', total: 36.8, previa: [2.9, 7.6, 9.9, 13.2, 15.1, 16.6, 20.5, 25, 28.2, 31.6, 36], corpo: `
${TOPO(PILL('<i class="ponto"></i>Desafio gratuito'))}
${CEL(0.3, 32.2, [
    ['cel-jornada', 0.3, 8.0, { rola: [[0.3, 0], [3.2, 0], [7.8, 1300]], cab: 68 }],
    ['cel-menu', 8.0, 10.4, { toques: [[9.9, 130, 344]] }],
    ['cel-questoes', 10.4, 13.6, { rola: [[10.4, 0], [11.0, 0], [13.4, 520]], cab: 68 }],
    ...q.telas,
    ['cel-quizzes', q.fim, 25.6, { rola: [[q.fim, 0], [q.fim + 0.8, 0], [25.4, 1400]], cab: 68 }],
    ['cel-encontros', 25.6, 28.8, { rola: [[25.6, 0], [26.4, 0], [28.6, 360]], cab: 68 }],
    ['cel-escolha', 28.8, 32.2, { rola: [[28.8, 0], [29.6, 0], [32.0, 900]], cab: 68 }]],
    { zoom: [[0.3, 1, 0, 0], [q.acerto + 0.1, 1, 0, 0], [q.acerto + 0.8, 1.12, 0, 40], [q.fim - 0.6, 1.12, 0, 40], [q.fim, 1, 0, 0], [32.2, 1, 0, 0]] })}
${LEG(0, 3.2, 'Por dentro do<br>*Desafio Esquenta.*')}${LEG(3.2, 8.0, 'Sua jornada<br>*até a OAB 48.*')}${LEG(8.0, 13.6, 'Questões com<br>*gabarito comentado.*')}
${LEG(13.6, q.acerto, 'Responde<br>*a questão…*')}${LEG(q.acerto, q.fim, '…e ganha<br>*+30 XP.*')}${XPSELO(q.acerto, q.fim)}
${LEG(q.fim, 25.6, 'Quizzes que<br>*liberam insígnias.*')}${LEG(25.6, 28.8, 'Encontros<br>*ao vivo.*')}${LEG(28.8, 32.2, 'Constitucional é<br>*a sua matéria?*')}
${CTA(32.2, 36.8, 'azul')}` });
}

// 4. Vai encarar sozinho?
{
  const q = QUESTAO(11.0, [1.4, 1.1, 1.1, 2.4]);
  const DOR = (t, a) => `<div class="dor sobe" style="--a:${f2(a)}s"><i>×</i>${t}</div>`;
  R.push({ id: 'reel-4-desafio-sozinho', musica: 'c-historia.mp3', fundo: 'azul', total: 31.4, previa: [3.2, 7.4, 10.8, 13.6, 16.5, 21, 26.5, 31], corpo: `
${TOPO(PILL('<i class="ponto"></i>Desafio gratuito'))}
${CEL(7.4, 21.6, [
    ['cel-jornada', 7.4, 11.0, { rola: [[7.4, 0], [8.6, 0], [10.8, 700]], cab: 68 }],
    ...q.telas,
    ['cel-encontros', q.fim, 21.6, { rola: [[q.fim, 0], [q.fim + 0.8, 0], [21.4, 360]], cab: 68 }]],
    { zoom: [[7.4, 1, 0, 0], [q.acerto + 0.1, 1, 0, 0], [q.acerto + 0.8, 1.12, 0, 40], [q.fim - 0.6, 1.12, 0, 40], [q.fim, 1, 0, 0], [21.6, 1, 0, 0]] })}
${LEG(7.4, 11.0, 'No *Desafio Esquenta*<br>você não treina só.', 80)}${LEG(11.0, q.fim, 'Toda questão com<br>*gabarito comentado.*')}${XPSELO(q.acerto, q.fim)}${LEG(q.fim, 21.6, 'E encontros<br>*ao vivo com a gente.*')}
${CENA(0, 3.6, 'site', `${TOPO()}${AT('left:80px;right:80px;top:600px', TIT('Vai encarar<br>a 2ª fase<br>*sozinho?*', 140, 0.2, 0.12))}`)}
${CENA(3.6, 7.5, 'site', `${TOPO()}${AT('left:80px;right:80px;top:330px', TIT('Estudar sozinho<br>é *assim:*', 100, 3.7))}
${AT('left:80px;right:80px;top:680px', `<div style="display:grid;gap:34px">${DOR('Sem saber o que mais cai', 4.3)}${DOR('Sem ninguém corrigindo', 4.9)}${DOR('Sem ritmo até a prova', 5.5)}</div>`)}
${SOBE(4.0, 'left:50%;margin-left:-280px;top:1080px', fig('duvida', 'position:relative;height:580px'))}`)}
${CENA(21.6, 26.8, 'site', `${TOPO(PILL('<b>29</b> aprovados'))}${AT('left:80px;right:80px;top:300px', TIT('Quem treinou com a<br>gente, *passou.*', 92, 21.7))}
${SOBE(22.4, 'left:80px;right:80px;top:640px', QUOTE(DEPO.tigra))}${SOBE(23.4, 'left:80px;right:80px;top:990px', QUOTE(DEPO.marcos))}`)}
${CTA(26.8, 31.4, 'azul', 'Não encare sozinho.<br>Comenta<br>*DESAFIO.*')}` });
}

// 5. Desafio em 4 passos
{
  const q = QUESTAO(12.4, [1.6, 1.2, 1.2, 3.0]);
  R.push({ id: 'reel-5-desafio-4-passos', musica: 'd-app.mp3', fundo: 'azul', total: 31.4, previa: [2.8, 7.2, 9.5, 12.2, 15.6, 18.8, 23, 26.6, 31], corpo: `
${TOPO(PILL('<i class="ponto"></i>Desafio Esquenta'))}
${CEL(7.4, 26.8, [
    ['cel-cad-1', 7.4, 8.6], ['cel-cad-2', 8.6, 9.6], ['cel-cad-3', 9.6, 10.6], ['cel-cad-4', 10.6, 12.4, { toques: [[12.0, 201, 532]] }],
    ...q.telas,
    ['cel-jornada-xp', q.fim, 26.8, { rola: [[q.fim, 0], [q.fim + 1.0, 0], [23.6, 900], [26.6, 1700]], cab: 68 }]],
    { zoom: [[7.4, 1, 0, 0], [q.acerto + 0.1, 1, 0, 0], [q.acerto + 0.8, 1.12, 0, 40], [q.fim - 0.6, 1.12, 0, 40], [q.fim, 1, 0, 0], [26.8, 1, 0, 0]] })}
${LEGP(7.4, 12.4, '2', 'Cria sua<br>*conta grátis.*')}${LEGP(12.4, q.fim, '3', 'Responde e<br>*ganha XP.*')}${XPSELO(q.acerto, q.fim)}${LEGP(q.fim, 26.8, '4', 'Sobe na<br>*jornada.*')}
${CENA(0, 3.0, 'azul', `${TOPO(PILL('<i class="ponto"></i>Desafio gratuito'))}${AT('left:80px;right:80px;top:400px', TIT('Entra no<br>*Desafio Esquenta*<br>em 4 passos.', 120, 0.15, 0.08))}
${SOBE(0.9, 'left:50%;margin-left:-300px;top:1080px', fig('boas-vindas', 'position:relative;height:640px'))}`)}
${CENA(3.0, 7.5, 'claro', `${TOPO(PILL('<i class="ponto"></i>Desafio Esquenta'))}${AT('left:80px;right:80px;top:300px', `<div style="display:flex;align-items:center;gap:30px"><div class="k-passo pop" style="--a:3.05s;width:130px;height:130px;font-size:66px;border-radius:36px;flex:none">1</div>${TIT('Comenta<br>*DESAFIO*', 80, 3.2)}</div>`)}
${SOBE(3.8, 'left:70px;top:720px;transform:rotate(-3deg)', COMENT(3.8))}
${SOBE(5.2, 'left:80px;top:990px', `<div class="k-card" style="padding:34px 42px;width:620px;font-size:36px;line-height:1.4"><b style="display:block;font-size:26px;color:${C.blue};letter-spacing:.12em">DIRECT</b>Oi! Aqui está o link do Desafio Esquenta.</div>`)}
${SOBE(4.4, 'right:0;top:1060px', fig('apontando-esquerda', 'position:relative;height:620px'))}`)}
${CTA(26.8, 31.4, 'site', 'Passo 1 começa<br>agora: comenta<br>*DESAFIO.*')}` });
}

// 6. Do site para dentro do desafio
{
  const sc = (id, e = 0) => s('cel', id, e);
  const q = QUESTAO(13.0, [1.6, 1.2, 1.2, 2.4]);
  R.push({ id: 'reel-6-site-e-desafio', musica: 'e-site.mp3', fundo: 'site', total: 31.6, previa: [2.6, 6.2, 9.3, 12.6, 14.4, 17, 22.6, 26.6, 31], corpo: `
${TOPO(PILL('<i class="ponto"></i>Site + desafio'))}
${CEL(0.3, 27, [
    ['cel-site-full', 0.3, 9.6, { rola: [[0.3, 0], [2.8, 0], [3.6, sc('aprovados')], [6.0, sc('aprovados', 380)], [6.8, sc('desafios')], [9.4, sc('desafios', 120)]], cab: SEC.cel.header }],
    ['cel-jornada', 9.6, 13.0, { rola: [[9.6, 0], [10.4, 0], [12.8, 600]], cab: 68 }],
    ...q.telas,
    ['cel-quizzes', q.fim, 23.0, { rola: [[q.fim, 0], [q.fim + 0.8, 0], [22.8, 1200]], cab: 68 }],
    ['cel-encontros', 23.0, 27, { rola: [[23.0, 0], [23.8, 0], [26.8, 360]], cab: 68 }]],
    { zoom: [[0.3, 1, 0, 0], [q.acerto + 0.1, 1, 0, 0], [q.acerto + 0.8, 1.12, 0, 40], [q.fim - 0.6, 1.12, 0, 40], [q.fim, 1, 0, 0], [27, 1, 0, 0]] })}
${LEG(0, 2.8, 'Primeiro,<br>*o site.*')}${LEG(2.8, 6.6, 'Tudo da 2ª fase<br>*de Constitucional.*')}${LEG(6.6, 9.6, 'Lá dentro,<br>*o desafio.*')}${LEG(9.6, 13.0, 'Entrou, já<br>*começa a treinar.*')}
${LEG(13.0, q.acerto, 'Responde<br>*a questão…*')}${LEG(q.acerto, q.fim, '…e ganha<br>*+30 XP.*')}${XPSELO(q.acerto, q.fim)}${LEG(q.fim, 23.0, 'Quizzes e<br>*insígnias.*')}${LEG(23.0, 27, 'E encontros<br>*ao vivo com a gente.*')}
${CTA(27, 31.6)}` });
}

export const REELS = R;

// ---------------------------------------------------------------- estilo
const ez = 'cubic-bezier(.2,.9,.25,1)';
const an = (nome, d, curva = ez) => `animation:${nome} ${d}s ${curva} var(--a,0s) both`;
const css = () => kitCss(`
html,body{width:1080px;height:1920px;overflow:hidden;background:#000}
.k{position:absolute;inset:0;overflow:hidden;font-family:Poppins,sans-serif}
[data-ini]:not([data-on]){display:none}
.w{display:inline-block;${an('palavra', .55)}}
.w.em{color:#2ee6d6}.claro .w.em{color:${C.blue}}.azul .w.em{color:${C.mint}}
.topo{position:absolute;top:150px;left:80px;right:80px;display:flex;align-items:center;justify-content:space-between;z-index:30}
.topo img{height:84px}
.ponto{width:14px;height:14px;border-radius:50%;background:${C.mint};display:block;box-shadow:0 0 0 6px #06e8ce33}
.k-pill{font-size:30px;padding:14px 26px}
.leg{position:absolute;left:80px;right:80px;top:280px;z-index:20;animation:sai .22s ease-in var(--s) forwards}
.ap{position:absolute;z-index:10;${an('aparece', 1.0)}}
.cel{position:relative;background:#0b0f1c;border-radius:84px;padding:16px;box-shadow:0 70px 120px -40px #020a18ee,inset 0 0 0 3px #2b3450,0 0 0 2px #ffffff10}
.cel .ilha{position:absolute;top:34px;left:50%;width:30%;height:40px;margin-left:-15%;border-radius:22px;background:#0b0f1c;z-index:5}
.cel .tela{position:relative;border-radius:68px;overflow:hidden;background:#fff}
.k-win .tela{position:relative;overflow:hidden;background:#fff}
.k-win .bar{height:64px}.k-win .bar span{font-size:22px;height:38px}
.tl{position:absolute;inset:0;background:#fff;${an('troca', .35, 'ease-out')}}
.tela .rolo img,.tela .cab img{position:static;display:block;width:100%;max-width:100%;height:auto}
.cab{position:absolute;left:0;right:0;top:0;overflow:hidden;z-index:2}
.cab img{display:block;width:100%;height:auto}
.tq{position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;background:#06e8ce66;border:5px solid #fff;box-shadow:0 10px 24px #0006;z-index:4;${an('toque', .9)}}
.flut{animation:flut 5s ease-in-out var(--a,0s) infinite alternate}
.flut2{animation:flut2 3s ease-in-out var(--a,0s) infinite alternate}
.selo{position:absolute;z-index:25}
.selo .k-pill{font-size:34px;padding:16px 30px;background:#fff;color:${C.ink};border:0;box-shadow:0 24px 50px -20px #020a18cc}
.selo .k-pill b{color:${C.blue}}
.sobe{${an('sobe', .7)}}
.pop{${an('pop', .6, 'cubic-bezier(.3,1.6,.5,1)')}}
.cena{position:absolute;inset:0;z-index:50;overflow:hidden;${an('cenaIn', .55)}}
.conf{position:absolute;top:-60px;${an('conf', 2.6, 'cubic-bezier(.25,.6,.5,1)')}}
.dor{display:flex;align-items:center;gap:26px;font-size:54px;font-weight:600;color:#c9d6ea}
.dor i{flex:none;width:70px;height:70px;border-radius:20px;background:#ff6b5e26;color:${C.coral};display:grid;place-items:center;font-style:normal;font-weight:800;font-size:46px}
.k-quote p{font-size:34px}
.coment{display:flex;align-items:center;gap:26px;background:#fff;color:#111;border-radius:999px;padding:22px 50px 22px 22px;box-shadow:0 30px 60px -20px #020a18aa}
.coment .av{width:96px;height:96px;border-radius:50%;background:conic-gradient(from 200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75);flex:none;position:relative}
.coment .av::after{content:"";position:absolute;inset:6px;border-radius:50%;background:#e7edf7;border:4px solid #fff}
.coment small{display:block;font-weight:600;font-size:28px;color:#7a8699}
.coment b{display:block;font-size:66px;font-weight:800;line-height:1.05;color:${C.ink};letter-spacing:.02em}
.coment svg{width:50px;height:50px;margin-left:22px}
.digita{${an('digita', .9, 'steps(7,end)')}}
@keyframes digita{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes palavra{from{opacity:0;transform:translateY(60%);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes sai{to{opacity:0;transform:translateY(-30px)}}
@keyframes aparece{from{opacity:0;transform:translateY(260px) scale(.92)}to{opacity:1;transform:none}}
@keyframes troca{from{opacity:0}to{opacity:1}}
@keyframes toque{0%{opacity:0;transform:scale(1.8)}35%{opacity:1;transform:scale(.8)}100%{opacity:0;transform:scale(1.4)}}
@keyframes flut{from{transform:translateY(0)}to{transform:translateY(-14px)}}
@keyframes flut2{from{transform:translateY(0)}to{transform:translateY(-18px)}}
@keyframes sobe{from{opacity:0;transform:translateY(120px)}to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
@keyframes cenaIn{from{clip-path:circle(0% at 50% 50%)}to{clip-path:circle(150% at 50% 50%)}}
@keyframes conf{from{transform:translate(0,0) rotate(0)}to{transform:translate(var(--dx),2100px) rotate(var(--r))}}
#barra{position:absolute;left:0;top:0;height:8px;background:${C.mint};z-index:99;transform-origin:left;animation:barra var(--total) linear 0s both}
@keyframes barra{from{transform:scaleX(0)}to{transform:scaleX(1)}}
${KF.join('\n')}
`);

// ---------------------------------------------------------------- montagem
const mostra = s => {
  document.querySelectorAll('[data-ini]').forEach(e => e.toggleAttribute('data-on', s >= +e.dataset.ini && s < +e.dataset.fim));
  document.getAnimations().forEach(a => { a.pause(); a.currentTime = s * 1000; });
};
async function gerar(browser, reel) {
  const total = reel.total;
  const cls = { site: 'site', claro: 'claro', azul: 'azul' }[reel.fundo];
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8">${FONTES}<style>${css()}</style></head><body style="--total:${total}s"><div id="barra"></div><div class="k ${cls}"><div style="position:absolute;inset:0;background:${FUNDO[reel.fundo]}"></div><div class="k-grade"></div>${reel.corpo}</div></body></html>`;
  const build = path.join(root, 'build', 'reels');
  fs.mkdirSync(build, { recursive: true });
  const arq = path.join(build, reel.id + '.html');
  fs.writeFileSync(arq, html);
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto('file://' + arq);
  await pg.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode().catch(() => {}))]));
  await pg.waitForTimeout(500);
  fs.mkdirSync(OUT, { recursive: true });
  if (process.env.PREVIA) {
    const dir = path.join(OUT, 'previa'); fs.mkdirSync(dir, { recursive: true });
    for (const [i, s] of reel.previa.entries()) {
      await pg.evaluate(mostra, s);
      await pg.waitForTimeout(60);
      await pg.screenshot({ path: path.join(dir, `${reel.id}-${String(i + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 80 });
    }
    await pg.close();
    return total;
  }
  const mudo = path.join(OUT, reel.id + '-mudo.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mudo], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fim = new Promise((ok, erro) => ff.on('close', c => (c ? erro(new Error('ffmpeg ' + c)) : ok())));
  const n = Math.round(total * FPS), qCapa = Math.round((reel.capa || 2.6) * FPS);
  for (let q = 0; q < n; q++) {
    await pg.evaluate(mostra, q / FPS);
    const img = await pg.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
    if (q === qCapa) fs.writeFileSync(path.join(OUT, reel.id + '-capa.jpg'), img);
  }
  ff.stdin.end();
  await fim;
  await pg.close();
  const musica = path.join(OUT, 'musica', reel.musica);
  const fade = `afade=t=in:d=0.3,afade=t=out:st=${(total - 1.6).toFixed(2)}:d=1.6`;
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
