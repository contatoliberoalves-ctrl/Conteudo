// Campanha do site e do Desafio Esquenta, na identidade do site/app (kit-site.mjs): criativos de tela única
// (grupos 6a–6f) e carrosséis de 7 páginas (6g–6i), 1080×1350. Prints reais do site e do app em fotos/.
import { C, FUNDO, FONTES, kitCss, pecas, EYE, BTN, XP, PILL, CHECK, CMT, QUOTE, DEPO, ICO } from './kit-site.mjs';

const { win, fone, fig, nav } = pecas('../fotos');
const W = 1080, H = 1350;
const cls = f => (f === 'claro' ? 'claro' : f === 'azul' ? 'azul' : 'site');
const TELA = (f, corpo, grade = true) => `<section data-tela class="k ${cls(f)}" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${FUNDO[f]}">${grade ? '<div class="k-grade"></div>' : ''}${corpo}</section>`;
const TOPO = (f, dir = '') => nav(f, dir);
const TXT = (est, html) => `<div style="position:absolute;${est};z-index:10">${html}</div>`;
const H1 = (html, tam = 96, est = '') => `<div class="k-h" style="font-size:${tam}px;${est}">${html}</div>`;
const P = (t, est = '') => `<div class="k-p" style="${est}">${t}</div>`;
const RODAPE = f => TXT('left:80px;right:80px;bottom:64px;display:flex;align-items:center;justify-content:space-between', `${PILL('Comente <b>DESAFIO</b> e receba o link')}<span style="font-size:24px;font-weight:600;color:${f === 'claro' ? C.muted : '#9fb2cb'}">@liberofilho · @nataliavalenca</span>`);
const NUM = (n, f) => `<div class="k-passo">${n}</div>`;
const DESAFIO_TAG = PILL(`<i style="width:12px;height:12px;border-radius:50%;background:${C.mint};display:block"></i>Desafio gratuito · OAB 48`);
const SITE_TAG = PILL(`<i style="width:12px;height:12px;border-radius:50%;background:${C.mint};display:block"></i>Site novo`);

// CTA final dos carrosséis
const CTA = (f = 'site', titulo = 'Quer o link do <em>Desafio Esquenta?</em>') => TELA(f, `
${TOPO(f)}
${TXT('left:80px;right:80px;top:250px', `${EYE('É grátis')}${H1(titulo, 100, 'margin-top:26px')}${P('Comente <b style="color:' + (f === 'claro' ? C.ink : '#fff') + '">DESAFIO</b> no post e a gente te manda o link no direct.', 'margin-top:26px;max-width:860px')}`)}
${TXT('left:80px;top:790px;transform:rotate(-2deg)', CMT('DESAFIO'))}
${fig('apontando-esquerda', 'right:30px;bottom:0;height:640px;z-index:8')}
${TXT('left:80px;bottom:70px', `<span style="font-size:26px;font-weight:600;color:${f === 'claro' ? C.muted : '#9fb2cb'}">Natália Valença e Líbero Filho</span>`)}`);

/* ----------------------------------------------------------- criativos */
const c6a = [TELA('site', `
${TOPO('site', SITE_TAG)}
${TXT('left:80px;right:80px;top:230px', `${EYE('Novidade')}${H1('A sua OAB agora<br>tem <em>endereço.</em>', 108, 'margin-top:24px')}${P('Calendário, números oficiais, peças cobradas e o Desafio Esquenta num lugar só.', 'margin-top:24px;max-width:820px')}<div style="margin-top:30px">${PILL('Comente <b>DESAFIO</b> e receba o link')}</div>`)}
${win('pc-site-hero.jpg', 'left:190px;top:800px;z-index:4', { w: 1060, h: 660 })}
${fone('cel-site-hero.jpg', 'left:60px;top:860px;z-index:6', { w: 300, h: 610 })}
`)];

const c6b = [TELA('claro', `
${TOPO('claro', SITE_TAG)}
${TXT('left:80px;right:80px;top:220px', `${EYE('Tudo da 2ª fase')}${H1('Datas, números e peças.<br><em>Num site só.</em>', 78, 'margin-top:22px')}`)}
${win('pc-site-pecas.jpg', 'left:80px;top:600px;z-index:4', { w: 860, h: 520, y0: 50 })}
${fone('cel-site-calendario.jpg', 'right:60px;top:580px;z-index:6', { w: 310, h: 620 })}
${TXT('left:60px;top:1080px;z-index:8;transform:rotate(-3deg)', PILL('Peças cobradas · 32º ao 47º'))}
${TXT('right:90px;top:540px;z-index:8;transform:rotate(3deg)', PILL('Calendário'))}
${RODAPE('claro')}`)];

const c6c = [TELA('site', `
${TOPO('site', PILL('<b>29</b> aprovados'))}
${TXT('left:80px;right:80px;top:220px', `${EYE('Aprovados')}${H1('Quem treinou com a gente, <em>passou.</em>', 84, 'margin-top:22px;max-width:920px')}`)}
${TXT('left:80px;right:80px;top:440px', `<div style="display:grid;gap:18px">${QUOTE(DEPO.tigra)}${QUOTE(DEPO.marcos, 'margin-left:80px')}${QUOTE(DEPO.ezequias)}</div>`)}
${TXT('left:80px;right:80px;bottom:56px;text-align:center', `<span style="font-size:24px;font-weight:600;color:#9fb2cb">Comentários reais no Instagram · leia os 29 no site</span>`)}`)];

const c6d = [TELA('claro', `
${TOPO('claro', DESAFIO_TAG)}
${TXT('left:80px;top:230px;width:560px', `${EYE('Desafio Esquenta')}${H1('Seu aquecimento para a <em>OAB 48.</em>', 74, 'margin-top:22px')}${P('Questões com gabarito comentado, missões, XP e encontros ao vivo com Natália e Líbero.', 'margin-top:24px;font-size:32px')}<div style="margin-top:36px">${BTN('É grátis')}</div>`)}
${fone('cel-desafio-jornada.jpg', 'right:60px;top:220px;z-index:5;transform:rotate(4deg)', { w: 400, h: 820 })}
${TXT('right:330px;top:930px;z-index:8;transform:rotate(-6deg)', XP('+30 XP'))}
${TXT('left:80px;top:1080px', `<div style="display:flex;gap:14px;flex-wrap:wrap;max-width:600px">${PILL('<b>56</b> questões')}${PILL('<b>4</b> insígnias')}${PILL('Ao vivo ao meio-dia')}</div>`)}
${RODAPE('claro')}`)];

const c6e = [TELA('azul', `
${TOPO('azul', DESAFIO_TAG)}
${TXT('left:80px;right:80px;top:220px', `${H1('Acertou? <em>+30 XP.</em><br>Errou? Aprende o porquê.', 86)}`)}
${fone('cel-desafio-questao.jpg', 'left:70px;top:520px;z-index:4;transform:rotate(-5deg)', { w: 420, h: 860 })}
${fone('cel-desafio-acerto.jpg', 'right:70px;top:470px;z-index:5;transform:rotate(5deg)', { w: 440, h: 900 })}
${TXT('left:400px;top:1040px;z-index:8', XP('+30 XP'))}
`, false)];

const c6f = [TELA('claro', `
${TOPO('claro', DESAFIO_TAG)}
${TXT('left:80px;right:80px;top:220px', `${EYE('Desafio Esquenta')}${H1('Não encare a 2ª fase <em>sozinho.</em>', 96, 'margin-top:22px')}`)}
${win('pc-desafio-jornada-xp.jpg', 'left:80px;top:500px;z-index:4', { w: 1100, h: 600, url: 'podconst · desafio esquenta' })}
${TXT('left:80px;top:1140px;z-index:6', `<div style="display:flex;gap:14px">${PILL('<b>Ao vivo</b> com Natália e Líbero')}${PILL('<b>XP</b> e insígnias')}</div>`)}
${RODAPE('claro')}`)];

/* ----------------------------------------------------------- carrossel: o site */
const c6g = [
  TELA('site', `
${TOPO('site', SITE_TAG)}
${TXT('left:80px;right:80px;top:220px', `${EYE('Conheça o site')}${H1('O site que organiza a sua <em>2ª fase.</em>', 104, 'margin-top:22px')}`)}
${win('pc-site-hero.jpg', 'left:80px;top:620px;z-index:4', { w: 1160, h: 740 })}
${TXT('right:80px;top:560px', PILL('Arraste <b>→</b>'))}`),
  TELA('claro', `
${TOPO('claro', PILL('<b>01</b> · Cursos e materiais'))}
${TXT('left:80px;right:80px;top:220px', `${H1('Do primeiro contato <em>à carteira.</em>', 84)}${P('Método VDE de 2ª fase, Mentoria, Vadão e conteúdo gratuito, com os links certos.', 'margin-top:20px;max-width:880px')}`)}
${win('pc-site-cursos.jpg', 'left:80px;top:610px;z-index:4', { w: 1160, h: 720, y0: 60 })}`),
  TELA('site', `
${TOPO('site', PILL('<b>02</b> · Aprovados'))}
${TXT('left:80px;right:80px;top:220px', `${H1('29 aprovados contando <em>como foi.</em>', 84)}${P('Comentários reais de alunos do Método VDE aprovados em Constitucional.', 'margin-top:20px;max-width:880px')}`)}
${win('pc-site-aprovados.jpg', 'left:80px;top:600px;z-index:4', { w: 1160, h: 720, y0: 80 })}`),
  TELA('claro', `
${TOPO('claro', PILL('<b>03</b> · Calendário'))}
${TXT('left:80px;right:80px;top:220px', `${H1('Cada etapa, <em>no seu tempo.</em>', 84)}${P('As datas do 48º e do 49º Exame, com o que é oficial e o que é previsão.', 'margin-top:20px;max-width:880px')}`)}
${win('pc-site-calendario.jpg', 'left:80px;top:600px;z-index:4', { w: 1160, h: 720, y0: 60 })}`),
  TELA('site', `
${TOPO('site', PILL('<b>04</b> · Peças cobradas'))}
${TXT('left:80px;right:80px;top:220px', `${H1('A banca gira em torno de <em>poucas peças.</em>', 84)}${P('Todas as peças de Constitucional do 32º ao 47º Exame, exame por exame.', 'margin-top:20px;max-width:880px')}`)}
${win('pc-site-pecas.jpg', 'left:80px;top:620px;z-index:4', { w: 1160, h: 720, y0: 60 })}`),
  TELA('claro', `
${TOPO('claro', PILL('<b>05</b> · Desafios'))}
${TXT('left:80px;right:80px;top:220px', `${H1('E o <em>Desafio Esquenta</em> já está liberado.', 84)}${P('Entre de graça, treine com questões comentadas e acompanhe sua evolução.', 'margin-top:20px;max-width:880px')}`)}
${win('pc-site-desafios.jpg', 'left:80px;top:620px;z-index:4', { w: 1160, h: 720, y0: 60 })}`),
  CTA('site', 'Quer o link do <em>site e do desafio?</em>'),
];

/* ----------------------------------------------------------- carrossel: 4 passos */
const PASSO = (f, n, titulo, texto, visual) => TELA(f, `
${TOPO(f, DESAFIO_TAG)}
${TXT('left:80px;right:80px;top:220px', `<div style="display:flex;align-items:center;gap:28px">${NUM(n)}${H1(titulo, 78)}</div>${P(texto, 'margin-top:24px;max-width:900px')}`)}
${visual}`);
const c6h = [
  TELA('azul', `
${TOPO('azul', DESAFIO_TAG)}
${TXT('left:80px;right:80px;top:230px', `${EYE('Desafio Esquenta')}${H1('Entre no desafio em <em>4 passos.</em>', 112, 'margin-top:22px')}${P('Grátis, no celular ou no computador.', 'margin-top:22px')}`)}
${fone('cel-desafio-jornada.jpg', 'left:330px;top:720px;z-index:4', { w: 420, h: 860 })}
${fig('boas-vindas', 'left:-10px;bottom:0;height:470px;z-index:6')}
${TXT('right:80px;top:820px;z-index:8;transform:rotate(5deg)', XP('+30 XP'))}`, false),
  PASSO('claro', '1', 'Comente <em>DESAFIO</em>', 'No post, comente a palavra DESAFIO. A gente te manda o link no direct.', `
${TXT('left:80px;top:640px;transform:rotate(-2deg)', CMT('DESAFIO'))}
${TXT('left:80px;top:880px', `<div class="k-card" style="padding:30px 36px;width:560px;font-size:30px;line-height:1.4"><b style="display:block;font-size:24px;color:${C.blue};letter-spacing:.12em">DIRECT</b>Oi! Aqui está o link do Desafio Esquenta OAB 48.</div>`)}
${fig('apontando-esquerda', 'right:10px;bottom:0;height:600px')}`),
  PASSO('site', '2', 'Crie sua <em>conta grátis</em>', 'Nome, e-mail e senha. Leva menos de um minuto.', `
${win('pc-cadastro.jpg', 'left:80px;top:540px;z-index:3', { w: 920, h: 620 })}
${TXT('right:70px;top:1120px;z-index:6;transform:rotate(-3deg)', PILL('<b>Grátis</b> · menos de 1 minuto'))}`),
  PASSO('claro', '3', 'Responda e <em>ganhe XP</em>', 'Cada questão tem gabarito comentado. Acertou, ganha XP. Errou, entende o porquê.', `
${fone('cel-desafio-questao.jpg', 'left:110px;top:640px;z-index:4;transform:rotate(-4deg)', { w: 380, h: 780 })}
${fone('cel-desafio-acerto.jpg', 'right:110px;top:600px;z-index:5;transform:rotate(4deg)', { w: 400, h: 820 })}
${TXT('left:420px;top:1100px;z-index:8', XP('+30 XP'))}`),
  PASSO('azul', '4', 'Suba na <em>jornada</em>', 'Seu painel mostra XP, missões e as insígnias que você desbloqueia.', `
${win('pc-desafio-jornada-xp.jpg', 'left:80px;top:600px;z-index:4', { w: 1160, h: 720, y0: 520, url: 'podconst · desafio esquenta' })}`),
  TELA('claro', `
${TOPO('claro', DESAFIO_TAG)}
${TXT('left:80px;right:80px;top:220px', `${EYE('Bônus')}${H1('Ainda tem <em>mais.</em>', 96, 'margin-top:22px')}`)}
${TXT('left:80px;right:80px;top:470px', `<div style="display:grid;gap:26px">${CHECK('<b>Encontros ao vivo</b> ao meio-dia com Natália e Líbero')}${CHECK('<b>Quizzes</b>: missões rápidas que liberam insígnias')}${CHECK('<b>Escolha da 2ª fase</b>: 12 perguntas para ver se Constitucional é a sua matéria')}${CHECK('<b>Revisão da 2ª fase</b> para baixar')}</div>`)}
${win('pc-desafio-escolha.jpg', 'left:200px;top:900px;z-index:4', { w: 1000, h: 560, url: 'podconst · desafio esquenta' })}`),
  CTA('site'),
];

/* ----------------------------------------------------------- carrossel: por dentro do desafio */
const DENTRO = (f, eye, titulo, texto, visual) => TELA(f, `
${TOPO(f, DESAFIO_TAG)}
${TXT('left:80px;right:80px;top:220px', `${EYE(eye)}${H1(titulo, 84, 'margin-top:20px')}${P(texto, 'margin-top:20px;max-width:900px')}`)}
${visual}`);
const c6i = [
  TELA('claro', `
${TOPO('claro', DESAFIO_TAG)}
${TXT('left:80px;right:80px;top:220px', `${EYE('Por dentro')}${H1('O que tem no <em>Desafio Esquenta.</em>', 104, 'margin-top:22px')}`)}
${win('pc-desafio-jornada.jpg', 'left:80px;top:600px;z-index:4', { w: 1160, h: 740, url: 'podconst · desafio esquenta' })}
${TXT('right:80px;top:540px;z-index:6', PILL('Arraste <b>→</b>'))}`),
  DENTRO('site', 'Questões de treino', '56 questões com <em>gabarito comentado.</em>', 'Ética, Constitucional e estratégia de prova, com filtro por matéria.', `
${win('pc-desafio-questoes.jpg', 'left:80px;top:640px;z-index:4', { w: 1160, h: 720, url: 'podconst · desafio esquenta' })}`),
  DENTRO('claro', 'Feedback na hora', 'Acertou? <em>+30 XP.</em>', 'E a explicação do porquê, com o artigo de lei, logo abaixo da resposta.', `
${fone('cel-desafio-acerto.jpg', 'left:340px;top:610px;z-index:4', { w: 400, h: 820 })}
${TXT('right:90px;top:820px;z-index:8;transform:rotate(5deg)', XP('+30 XP'))}
${fig('aprovacao-oab', 'left:20px;bottom:0;height:470px;z-index:6')}`),
  DENTRO('azul', 'Quizzes', 'Missões que <em>liberam insígnias.</em>', 'Sprint de Ética, Radar Constitucional, Modo prova e mais.', `
${win('pc-desafio-quizzes.jpg', 'left:80px;top:640px;z-index:4', { w: 1160, h: 720, url: 'podconst · desafio esquenta' })}`),
  DENTRO('claro', 'Escolha da 2ª fase', 'Constitucional pode ser <em>a sua matéria?</em>', '12 perguntas para descobrir seu ponto de partida e testar a identificação de peças.', `
${win('pc-desafio-escolha.jpg', 'left:80px;top:660px;z-index:4', { w: 1160, h: 720, url: 'podconst · desafio esquenta' })}`),
  DENTRO('site', 'Seu painel', 'XP, missões e <em>insígnias.</em>', 'Você vê sua evolução a cada questão respondida.', `
${win('pc-desafio-jornada-xp.jpg', 'left:80px;top:620px;z-index:4', { w: 1160, h: 720, y0: 520, url: 'podconst · desafio esquenta' })}`),
  CTA('site'),
];

export const GRUPOS_CAMP = { '6a': c6a, '6b': c6b, '6c': c6c, '6d': c6d, '6e': c6e, '6f': c6f, '6g': c6g, '6h': c6h, '6i': c6i };
export function campanhaHtml(grupo) {
  const telas = GRUPOS_CAMP[grupo];
  if (!telas) return null;
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${FONTES}<style>${kitCss()}body{background:#000}</style></head><body>${telas.join('\n')}</body></html>`;
}
