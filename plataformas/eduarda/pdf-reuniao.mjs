// PDF A4 de 6 páginas ("Plano de jogo") para a Eduarda ler e aprovar, em forma de missões com pontos: reunião de 09/12/2026, ideias de posts e
// referências de identidade visual (Behance). Visual da Linha Clara do molde Carrossel Eduarda (galeria de moldes):
// fundo branco → #F3EFEE, Gilda Display + Poppins, rosé #C99A9D, foto em arco com contorno deslocado, cards de cantos
// arredondados com borda rosé, faixa rosé no pé e a assinatura "Eduarda Caraciolo | Advogada · Direito Civil e ECA".
// Fonte: doc "REUNIÃO EDUARDA - 09/12/2026" (Drive) + "Referencias_Behance_Rosa_Rose.docx".
// Foto: moldes/carrossel-eduarda-pop/fotos/eduarda-oculos-base.jpg (fora do git).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node pdf-reuniao.mjs → saida/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida'); fs.mkdirSync(OUT, { recursive: true });
const FOTO = path.join(root, '../../moldes/carrossel-eduarda-pop/fotos/eduarda-oculos-base.jpg');

// ---------- conteúdo (edite aqui). n = ideia nova, sugerida além das da reunião ----------
const PAUTA = ['Produção de conteúdo', 'Novas estratégias para a Revisão Nocaute', 'Vídeos para gravar em Fortaleza'];
const COMBINADO = ['Programar os posts com antecedência', 'Definir a identidade visual', 'Concluir o site da Eduarda'];
const PRECISO = [
  ['Memes e trends novas', 'Podem ser de lugares em que você foi, não só seus.'],
  ['Temas para posts', 'O que as alunas perguntam, o que você quer ensinar.'],
  ['Memes e trends de que você gosta', 'Se não lembrar de nenhum agora, encaminhe quando achar no Insta.'],
  ['Escolher a identidade visual definitiva', 'As opções estão na missão 4, página 6.'],
];
const REPESCAGEM = [
  ['Novidades na repescagem', 'Carrossel'],
  ['Como não reprovar na repescagem', 'Nativo'],
  ['Aula aberta de segunda-feira', 'Tela única'],
  ['Minicurso', 'A confirmar'],
  ['Formulário de análise da prova + relatório', 'Forms'],
  ['Perguntas frequentes da repescagem, respondidas da caixinha', 'Stories', 1],
  ['Contagem regressiva até 28/02', 'Stories', 1],
];
const FORTALEZA = [
  ['Divulgação da 2ª fase', 'Reels'],
  ['Takes para o gabarito extraoficial', 'Reels'],
  ['Livro de Prática', 'Reels'],
  ['Peças mais cobradas', 'Reels'],
  ['Repescagem: diferenciais', 'Reels'],
  ['Novo cronograma: repescagem', 'Reels'],
  ['Novo cronograma: regular', 'Reels'],
  ['Convite para a semana de revisão', 'Reels'],
  ['Responda em 10 segundos: perguntas rápidas de Civil em sequência', 'Reels', 1],
  ['Bastidores do estúdio e da gravação', 'Stories', 1],
];
const NOCAUTE = [
  ['Assuntos explicados em carrossel', 'Carrossel'],
  ['Sorteio do Vade Mecum', 'Sorteio'],
  ['Questão autoral da 1ª fase', 'Carrossel'],
  ['Dicas de revisão + material gratuito no final', 'Carrossel'],
  ['Apostas de Civil', 'Carrossel'],
  ['Memes', 'Tela única'],
  ['Quizzes', 'Stories'],
  ['Foto: como foi a prova', 'Tela única'],
  ['Gabarito extraoficial', 'Carrossel'],
  ['Aposta dada em aula que caiu (take da aula)', 'Reels'],
  ['Artigo do dia: um artigo do Código Civil explicado em uma tela', 'Tela única', 1],
  ['Pegadinhas da FGV em Civil na 1ª fase', 'Carrossel', 1],
  ['Lei seca em 30 segundos', 'Reels', 1],
  ['Caixinha de dúvidas da véspera da prova', 'Stories', 1],
];
const FASE2 = [
  ['Materiais que eu compraria para a 2ª fase', 'Carrossel'],
  ['Você sabe a estrutura de uma petição inicial? (CTA: livro de prática)', 'Carrossel'],
  ['Dificuldades que a gente tem na 2ª fase', 'Nativo'],
  ['Guia do que você precisa saber da 2ª fase: índice remissivo, o que levar (CTA: VDE)', 'Carrossel'],
  ['Erros de todo iniciante na 2ª fase de Civil (o último: ainda não ter entrado no VDE)', 'Carrossel'],
  ['Quem não faz simulado reprova: mito ou verdade?', 'Nativo'],
  ['Descubra o seu nível para a 2ª fase: simulado de nivelamento', 'Carrossel'],
  ['Apostas de peças', 'Carrossel'],
  ['Apostas de material', 'Carrossel'],
  ['Qual peça cabe? Um caso em três linhas para o seguidor responder', 'Carrossel', 1],
  ['Como achar o artigo rápido pelo índice remissivo do Vade', 'Reels', 1],
  ['Endereçamento sem erro: competência nas peças de Civil', 'Carrossel', 1],
  ['Antes e depois de uma peça corrigida (com autorização da aluna)', 'Carrossel', 1],
  ['Rotina de treino de peças, semana a semana, até a prova', 'Carrossel', 1],
];
const SEMANA = [['Seg', 'Assunto explicado', 'Carrossel'], ['Ter', 'Questão autoral da 1ª fase', 'Carrossel'], ['Qua', 'Meme ou trend', 'Reels'], ['Qui', 'Dica de revisão + material gratuito', 'Carrossel'], ['Sex', 'Apostas de Civil', 'Carrossel'], ['Sáb', 'Quiz de certo ou errado', 'Stories'], ['Dom', 'Artigo do dia ou aviso da semana', 'Tela única']];
const MEMES = [
  ['POV: a FGV troca um detalhe do caso e a peça muda', 'Reels'],
  ['Eu explicando prescrição e decadência para a minha família no almoço', 'Reels'],
  ['Tipos de aluna na véspera da prova', 'Carrossel'],
  ['Expectativa x realidade: as 5 horas de prova', 'Reels'],
  ['Achei o artigo no índice remissivo em 10 segundos (trend de áudio)', 'Reels'],
  ['O que tem na minha bolsa no dia da 2ª fase', 'Reels'],
].map(([t, f]) => [t, f, 1]);
const REFS = [
  ['Estética', 'Rosa queimado e minimalista', 'https://www.behance.net/gallery/244989259/Social-Media-Design-Esttica', ['#C48A86', '#E9D3CF', '#FAF6F3']],
  ['Doceria', 'Rosa e creme, estilo retrô', 'https://www.behance.net/gallery/246242821/Social-Media-Design-Doceria', ['#E7A3AE', '#F5E7D3', '#8C4A52']],
  ['Daniele R.', 'Rosa, vinho e off-white', 'https://www.behance.net/gallery/255123841/Social-Media-Designer-Grafico-Daniele-R', ['#D9A0A6', '#6E2F3A', '#F7F2EE']],
  ['Pink Feminine', 'Branding para social media', 'https://www.behance.net/gallery/113654801/Pink-Feminine-Social-Media-Branding'],
  ['Rose Gold', 'Pacote para redes sociais', 'https://www.behance.net/gallery/44132225/ROSE-GOLD-Theme-Social-Media-Pack'],
  ['Pink Velvet', 'Social media de cafeteria', 'https://www.behance.net/gallery/65679573/Pink-Social-Media'],
  ['212 VIP Rosé', 'Campanha em rosa suave', 'https://www.behance.net/gallery/242082333/perfume-212-VIP-Ros-_-social-media'],
  ['Glow', 'Campanha de skincare', 'https://www.behance.net/gallery/244844985/Glow-Social-Media-Campaign-'],
  ['Pink Rebel Makeup', 'Identidade visual e social media', 'https://www.behance.net/gallery/216899687/Visual-Identity-Social-Media-Pink-Rebel-Makeup'],
  ['The Pink Foundry', 'Branding e social media', 'https://www.behance.net/gallery/152026319/The-Pink-Foundry-Branding-Social-Media'],
  ['Pink Hygiene', 'Branding e posts', 'https://www.behance.net/gallery/202716059/Branding-Social-Media-Pink-Hygiene'],
  ['PINK', 'Identidade de agência de social media', 'https://www.behance.net/gallery/182395867/PINK-Agencia-de-social-media-marketing'],
  ['Cliché', 'Branding e social media para vinhos rosé', 'https://www.behance.net/gallery/153283047/CLICHE-Branding-Materials-Social-Media-Design'],
  ['Sweets Rose', 'Campanha de social media', 'https://www.behance.net/gallery/207861407/%28Sweets-rose%29-Social-Media-Campaign'],
  ['Rose', 'Campanha de social media', 'https://www.behance.net/gallery/167934101/ROSE-SOCIAL-MEDIA-CAMPAIGN'],
];
const FONTES = [
  ["'Gilda Display'", 'Gilda Display', 'serifa clássica, a do site', 30],
  ["'Cormorant Garamond'; font-style:italic; font-weight:500", 'Cormorant Garamond itálico', 'elegante, para destaques', 32],
  ["'Instrument Serif'", 'Instrument Serif', 'editorial, moderna', 32],
  ["'Playfair Display'; font-weight:600", 'Playfair Display', 'revista, mais contraste', 28],
  ["'Anton'", 'Anton', 'condensada, impacto (cultura pop)', 28],
  ["'Poppins'; font-weight:600", 'Poppins', 'redonda, descontraída', 24],
];

// ---------- visual ----------
const C = { ink: '#2A2324', sec: '#4A3F40', mute: '#8C7F80', rose: '#C99A9D', roseEsc: '#A9767A', marca: '#D8B1B3', blush: '#F1E4E4', borda: '#D9B9BB', line: '#E3CBCC' };
const BG_CLARO = 'radial-gradient(130% 90% at 25% 15%,#FFFFFF 0%,#F3EFEE 100%)';
const BG_ROSE = 'linear-gradient(160deg,#C79496 0%,#D9AFB1 100%)';
const NPAG = 6;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// monograma do site: E reto e C itálico num selo de dois aros
const simbolo = (w = 30, cor = C.ink, ac = C.roseEsc) => `<svg width="${w}" height="${w}" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30.6" fill="none" stroke="${cor}" stroke-width="1.1"/><circle cx="32" cy="32" r="27.4" fill="none" stroke="${ac}" stroke-width=".6"/><text x="31.5" y="43.5" text-anchor="end" font-family="Cormorant Garamond" font-weight="500" font-size="33" fill="${cor}">E</text><text x="27.5" y="43.5" font-family="Cormorant Garamond" font-style="italic" font-weight="400" font-size="33" fill="${ac}">C</text></svg>`;
const caixa = '<span class="cx"></span>';
const item = ([t, f, n]) => `<li>${caixa}<span class="it">${esc(t)}${n ? '<em class="nv">nova</em>' : ''}</span><span class="fmt">${esc(f)}</span></li>`;
const MISSOES = [['Mande pra mim', 3], ['Grave em Fortaleza', 3], ['Aprove os posts', 4], ['Escolha o visual', 6]];
// trilha de progresso no topo: a missão da página fica cheia
const topo = (pag, m) => `<header class="tp"><span class="mar">${simbolo(17)}<b>Plano de jogo</b></span><div class="trilha">${MISSOES.map((x, i) => `<span class="no${i + 1 === m ? ' at' : ''}${i + 1 < m ? ' ok' : ''}">${i + 1 < m ? '✓' : i + 1}</span>`).join('<i></i>')}<i></i><span class="no tr">★</span></div><span class="pg">${String(pag).padStart(2, '0')}/${String(NPAG).padStart(2, '0')}</span></header>`;
const pe = `<footer class="pe"><span>Eduarda Caraciolo</span><span style="color:${C.rose}">|</span><b>Advogada · Direito Civil e ECA</b></footer><div class="barra"></div>`;
const enfeite = (css) => `<div class="bola" style="${css}"></div>`;
const legenda = `<p class="leg">${caixa} marque o que aprova (1 ponto cada) · <em class="nv">nova</em> ideia sugerida além das da reunião · risque o que não quiser e anote ao lado</p>`;
const foto = fs.existsSync(FOTO) ? `url(file://${FOTO})` : 'none';
// cabeçalho de missão: selo com o número, título, recompensa e o passo a passo
const missao = (n, titulo, sub, premio, passos) => `<div class="mh"><div class="selo"><small>Missão</small><b>0${n}</b></div><div><h1>${titulo}</h1><p class="sub">${sub}</p></div><div class="xp"><b>${premio[0]}</b><span>${premio[1]}</span></div></div>
  <div class="como"><b>Como fazer</b>${passos.map((p, i) => `<span><em>${i + 1}</em>${p}</span>`).join('')}</div>`;
const placar = (n, rot = 'aprovados') => `<p class="plc">${rot}: <span></span> / ${n}</p>`;
const FORMATOS = [['Carrossel', 'várias telas para arrastar'], ['Nativo', 'foto + texto do próprio Insta'], ['Tela única', 'um post de uma imagem só'], ['Reels', 'vídeo curto'], ['Stories', 'some em 24 h; bom para quiz e caixinha'], ['Forms', 'formulário do Google']];
const TOTAL = PRECISO.length + FORTALEZA.length + REPESCAGEM.length + NOCAUTE.length + FASE2.length + MEMES.length + 5;
const NIVEIS = [['Aquecendo', `0 a ${Math.round(TOTAL / 3)}`], ['No ritmo', `${Math.round(TOTAL / 3) + 1} a ${Math.round(TOTAL * 2 / 3)}`], ['Temporada aprovada', `${Math.round(TOTAL * 2 / 3) + 1} a ${TOTAL}`]];

const css = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font:10px/1.5 Poppins,sans-serif;color:${C.ink};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pag{width:210mm;height:297mm;padding:11mm 15mm 17mm;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column;background:${BG_CLARO}}
.pag>*{position:relative;z-index:1}
.pag:last-child{page-break-after:auto}
.bola{position:absolute!important;z-index:0!important;border-radius:50%;background:${C.blush}}
h1,h2,h3{font-family:'Gilda Display',serif;font-weight:400;line-height:1.05}
.r{color:${C.rose}}
.tp{display:flex;align-items:center;gap:10px;padding-bottom:4mm;border-bottom:1px solid ${C.line}}
.tp .mar{display:flex;align-items:center;gap:6px;font-size:8px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:${C.roseEsc}}
.trilha{margin-left:auto;display:flex;align-items:center}
.trilha i{width:9mm;height:1.2px;background:${C.borda}}
.no{width:19px;height:19px;border-radius:50%;border:1.2px solid ${C.borda};display:grid;place-items:center;font-size:8.5px;font-weight:600;color:${C.roseEsc};background:#fff}
.no.ok{background:${C.marca};border-color:${C.marca};color:${C.ink}}
.no.at{background:${C.roseEsc};border-color:${C.roseEsc};color:#fff;box-shadow:0 0 0 3px ${C.blush}}
.no.tr{color:${C.rose}}
.tp .pg{margin-left:7mm;font-size:8.5px;font-weight:600;letter-spacing:.12em;color:${C.roseEsc}}
.pe{position:absolute!important;left:0;right:0;bottom:7mm;display:flex;justify-content:center;gap:8px;font-size:8.5px;color:${C.mute}}
.pe b{font-weight:600;color:#5A4E4F}
.barra{position:absolute!important;left:0;right:0;bottom:0;height:2.2mm;background:${C.rose}}
h1{font-size:32px}
.sub{font-size:10px;color:${C.sec};margin-top:4px;max-width:120mm}
h2{font-size:19px;margin-bottom:6px}
h2 small{font-family:Poppins;font-size:9px;color:${C.mute};margin-left:6px}
ul{list-style:none}
.box{border:1.2px solid ${C.borda};border-radius:4.5mm;padding:4mm 5mm 3mm;background:rgba(255,255,255,.6)}
li{display:flex;align-items:flex-start;gap:8px;padding:4px 0;border-top:1px solid ${C.line}}
li:first-child{border-top:0}
.cx{flex:none;width:11px;height:11px;border:1.2px solid ${C.rose};border-radius:3px;margin-top:1.5px;background:#fff}
.it{flex:1;color:${C.ink}}
.it small{display:block;color:${C.mute};font-size:9px}
.fmt{flex:none;font-size:8px;font-weight:600;color:#fff;background:${C.rose};border-radius:99px;padding:1px 8px;margin-top:1px;white-space:nowrap}
.nv{font-style:normal;font-size:7.5px;font-weight:600;color:${C.ink};background:${C.marca};border-radius:99px;padding:0 6px;margin-left:6px;vertical-align:1px;letter-spacing:.04em}
.leg{font-size:8.5px;color:${C.mute};display:flex;align-items:center;gap:6px;margin-top:auto;padding-top:6px}
.leg .cx{margin-top:0;width:9px;height:9px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:7mm}
.bloco{margin-top:5mm}
.plc{display:flex;justify-content:flex-end;align-items:baseline;gap:5px;margin-top:2.5mm;font-size:8.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:${C.roseEsc}}
.plc span{display:inline-block;width:14mm;border-bottom:1.2px solid ${C.rose}}
/* cabeçalho de missão */
.mh{display:grid;grid-template-columns:23mm 1fr auto;gap:6mm;align-items:center;margin-top:6mm}
.selo{width:23mm;height:23mm;border-radius:50%;background:${BG_ROSE};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 1.5mm #fff,0 0 0 1.9mm ${C.borda}}
.selo small{font-size:7px;font-weight:600;letter-spacing:.26em;text-transform:uppercase}
.selo b{font-family:'Gilda Display';font-weight:400;font-size:30px;line-height:1}
.xp{border:1.2px dashed ${C.rose};border-radius:3.5mm;padding:2.5mm 4mm;text-align:center;transform:rotate(3deg);background:#fff}
.xp b{display:block;font-family:'Gilda Display';font-weight:400;font-size:20px;color:${C.roseEsc};line-height:1.05}
.xp span{font-size:7.5px;color:${C.mute};letter-spacing:.06em}
.como{display:flex;align-items:center;gap:5mm;margin-top:4mm;padding:2.6mm 4.5mm;border-radius:99px;background:${C.blush};font-size:9px;color:${C.sec}}
.como>b{font-size:7.5px;letter-spacing:.24em;text-transform:uppercase;color:${C.roseEsc};white-space:nowrap}
.como span{display:flex;align-items:center;gap:5px}
.como em{font-style:normal;flex:none;width:15px;height:15px;border-radius:50%;background:#fff;border:1px solid ${C.rose};display:grid;place-items:center;font-size:8px;font-weight:600;color:${C.roseEsc}}
.mh.m2{margin-top:8mm;padding-top:6mm;border-top:1px dashed ${C.borda}}
/* capa */
.capa{padding:13mm 15mm 17mm;align-items:center;text-align:center}
.capa .assin{display:flex;flex-direction:column;align-items:center;gap:7px}
.capa .assin b{font-family:'Cormorant Garamond';font-weight:500;font-size:16px;letter-spacing:.32em;text-transform:uppercase}
.capa .assin small{font-size:7.5px;font-weight:600;letter-spacing:.34em;text-transform:uppercase;color:${C.roseEsc};margin-top:-3px}
.capa .arco{position:relative;width:98mm;height:122mm;margin-top:9mm}
.arco .ct{position:absolute;inset:0;transform:translate(4mm,4mm);border:1.2px solid ${C.rose};border-radius:49mm 49mm 3mm 3mm}
.arco .ft{position:absolute;inset:0;border-radius:49mm 49mm 3mm 3mm;background:${foto} 38% 28%/cover;filter:grayscale(1) contrast(1.1) brightness(.95);box-shadow:0 14mm 20mm -12mm rgba(90,60,62,.55)}
.adesivo{position:absolute;right:-15mm;bottom:20mm;width:33mm;height:33mm;border-radius:50%;background:${BG_ROSE};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-12deg);box-shadow:0 0 0 1.6mm #fff,0 8mm 14mm -8mm rgba(90,60,62,.6)}
.adesivo b{font-family:'Gilda Display';font-weight:400;font-size:34px;line-height:.9}
.adesivo span{font-size:7.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase}
.capa .eb{margin-top:10mm;font-size:8.5px;font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:${C.roseEsc}}
.capa h1{font-size:62px;margin-top:3mm;letter-spacing:-.01em}
.capa h1 .r{font-family:'Cormorant Garamond';font-style:italic;font-weight:500;font-size:70px}
.capa .sub{font-size:11px;max-width:128mm;margin:4mm auto 0}
.capa .chips{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:8mm;width:100%}
.capa .chips div{border:1.2px solid ${C.borda};border-radius:3.5mm;padding:2.8mm 2mm;background:rgba(255,255,255,.7);font-size:9px;font-weight:600;line-height:1.25}
.capa .chips em{display:block;font-style:normal;font-family:'Gilda Display';font-weight:400;font-size:17px;color:${C.rose}}
/* como jogar */
.regras{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin-top:5mm}
.regras div{border:1.2px solid ${C.borda};border-radius:4.5mm;padding:4.5mm;background:#fff}
.regras em{font-style:normal;font-family:'Gilda Display';font-size:30px;color:${C.rose};line-height:1}
.regras b{display:block;font-size:10.5px;margin:2mm 0 1mm}
.regras p{font-size:9px;color:${C.sec}}
.mapa{position:relative;display:grid;grid-template-columns:repeat(5,1fr);margin-top:4mm}
.mapa:before{content:'';position:absolute;left:10%;right:10%;top:9mm;border-top:1.5px dashed ${C.rose}}
.mapa div{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 2mm}
.mapa .bl{width:18mm;height:18mm;border-radius:50%;background:#fff;border:1.2px solid ${C.rose};display:grid;place-items:center;font-family:'Gilda Display';font-size:24px;color:${C.roseEsc}}
.mapa .fim .bl{background:${BG_ROSE};border:0;color:#fff}
.mapa b{font-size:9.5px;margin-top:2.5mm;line-height:1.25}
.mapa span{font-size:8px;color:${C.mute}}
.gloss{display:grid;grid-template-columns:1fr 1fr 1fr;gap:2.5mm 6mm}
.gloss div{display:flex;align-items:center;gap:7px;font-size:9px;color:${C.sec}}
.mini{display:grid;grid-template-columns:1fr 1fr;gap:8mm;padding:5mm 6mm;background:${BG_ROSE};border-radius:4.5mm;color:#fff}
.mini h3{font-size:15px;margin-bottom:4px}
.mini ol{padding-left:14px;font-size:10px}
.mini ol li{display:list-item;border:0;padding:1.5px 0;color:#fff}
.linhas{margin-top:1.5mm}.linhas i{display:block;height:6.5mm;border-bottom:1px solid ${C.line}}
/* identidade */
.dest{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin-top:2mm}
.card{border:1.2px solid ${C.borda};border-radius:4.5mm;padding:4mm;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:3px;background:#fff;box-shadow:0 8mm 14mm -10mm rgba(90,60,62,.35)}
.card .n{font-family:'Gilda Display';font-size:24px;color:${C.rose};line-height:1}
.card b{font-family:'Gilda Display';font-weight:400;font-size:16px;margin-top:3px}
.card span{color:${C.mute};font-size:9px}
.sw{display:flex;gap:4px;margin-top:5px}
.sw i{width:17px;height:17px;border-radius:50%;border:1px solid rgba(0,0,0,.08)}
.card .ab{margin-top:5px;font-size:9px;font-weight:600;color:${C.roseEsc};text-decoration:underline}
.lst{display:grid;grid-template-columns:1fr 1fr;column-gap:8mm}
.lst a{display:flex;gap:8px;align-items:flex-start;padding:3px 0;border-top:1px solid ${C.line};text-decoration:none;color:inherit}
.lst a:nth-child(-n+2){border-top:0}
.lst a b{font-weight:600}
.lst a .num{font-family:'Gilda Display';color:${C.rose};width:16px}
.lst a u{margin-left:auto;font-size:8.5px;color:${C.roseEsc};text-decoration:underline;white-space:nowrap}
.fts{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5mm 6mm}
.fts div{display:flex;flex-direction:column}
.fts .am{line-height:1.05;margin:3px 0 2px}
.fts small{color:${C.mute};font-size:8.5px}
.fts .nm{display:flex;gap:6px;align-items:center;font-weight:600;font-size:9.5px}
.fts .nm .cx{margin:0;width:9px;height:9px}
.resp{margin-top:3mm;display:grid;grid-template-columns:1fr 1fr;gap:2mm 8mm}
.resp p{border-bottom:1.2px solid ${C.rose};padding:8px 0 3px;font-size:9.5px;color:${C.mute}}
.dens{font-size:9.2px}.dens li{padding:3.1px 0}.dens .box{padding:3mm 4.5mm 2.5mm}.dens h2{font-size:17px;margin-bottom:5px}
/* placar final */
.final{display:grid;grid-template-columns:1fr;gap:2.5mm;padding:4mm 5mm;border-radius:4.5mm;background:${BG_ROSE};color:#fff}
.final h3{font-size:19px}
.final table{width:100%;border-collapse:collapse;font-size:9.5px}
.final td{padding:1.6mm 0;border-top:1px solid rgba(255,255,255,.4)}
.final td:last-child{text-align:right;white-space:nowrap}
.final td u{display:inline-block;width:11mm;border-bottom:1.2px solid #fff;text-decoration:none}
.final .tot td{font-weight:600;font-size:11px}
.niv{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5mm}
.niv div{border:1.2px solid rgba(255,255,255,.6);border-radius:3mm;padding:2mm;text-align:center;font-size:8.5px;line-height:1.3}
.niv b{display:block;font-family:'Gilda Display';font-weight:400;font-size:12.5px}
`;

const p1 = `<section class="pag capa">${enfeite('left:-55mm;top:70mm;width:150mm;height:150mm')}${enfeite('right:-50mm;top:-40mm;width:110mm;height:110mm')}
  <div class="assin">${simbolo(46)}<b>Eduarda Caraciolo</b><small>Advogada · Direito Civil e ECA</small></div>
  <div class="arco"><div class="ct"></div><div class="ft"></div><div class="adesivo"><b>4</b><span>missões</span></div></div>
  <p class="eb">Reunião de conteúdo · 09/12/2026</p>
  <h1>Plano de <span class="r">jogo</span></h1>
  <p class="sub">Tudo o que combinamos, em 4 missões com pontos, para a temporada até a repescagem de 28/02/2027.</p>
  <div class="chips">${MISSOES.map(([t], i) => `<div><em>0${i + 1}</em>${t}</div>`).join('')}</div>
  ${pe}</section>`;

const p2 = `<section class="pag">${topo(2, 0)}
  ${enfeite('right:-45mm;top:-45mm;width:110mm;height:110mm')}
  <h1 style="margin-top:7mm;font-size:36px">Como <span class="r">jogar</span></h1><p class="sub">Leva uns 15 minutos. Pode ser no celular, com caneta ou em voz alta comigo.</p>
  <div class="regras"><div><em>1</em><b>Leia uma missão por vez</b><p>Cada missão tem o passo a passo no topo da página.</p></div><div><em>2</em><b>Marque e ganhe pontos</b><p>Cada ${caixa.replace('class="cx"', 'class="cx" style="display:inline-block;vertical-align:-1px"')} marcado vale 1 ponto. Riscou? Tudo bem, só anote o porquê.</p></div><div><em>3</em><b>Some o placar</b><p>No fim da missão 4 (página 6), some os pontos e veja o seu nível.</p></div></div>
  <h2 style="margin-top:8mm">O mapa</h2>
  <div class="mapa">${MISSOES.map(([t, p], i) => `<div><span class="bl">${i + 1}</span><b>${t}</b><span>página ${p}</span></div>`).join('')}<div class="fim"><span class="bl">★</span><b>Temporada no ar</b><span>repescagem 28/02</span></div></div>
  <div class="bloco" style="margin-top:8mm"><div class="mini"><div><h3>A pauta de 09/12</h3><ol>${PAUTA.map(t => `<li>${t}</li>`).join('')}</ol></div><div><h3>As metas que combinamos</h3><ol>${COMBINADO.map(t => `<li>${t}</li>`).join('')}</ol></div></div></div>
  <div class="bloco" style="margin-top:8mm"><h2>Glossário dos formatos</h2><p class="sub" style="margin:-2px 0 3mm">Cada ideia vem com uma etiqueta rosa dizendo o formato sugerido. Ela pode mudar.</p>
    <div class="gloss box">${FORMATOS.map(([f, d]) => `<div><span class="fmt">${f}</span>${d}</div>`).join('')}</div></div>
  ${pe}</section>`;

const p3 = `<section class="pag">${topo(3, 1)}
  ${enfeite('left:-40mm;bottom:-50mm;width:120mm;height:120mm')}
  ${missao(1, 'Mande <span class="r">pra mim</span>', 'O que eu preciso de você para programar os posts com antecedência.', ['+1', 'ponto por envio'], ['Leia os 4 pedidos', 'Mande pelo WhatsApp quando lembrar', 'Marque aqui o que já mandou'])}
  <ul class="box bloco">${PRECISO.map(([t, d]) => `<li>${caixa}<span class="it"><b style="font-weight:600">${t}</b><small>${d}</small><span class="linhas"><i></i></span></span></li>`).join('')}</ul>${placar(PRECISO.length, 'enviados')}
  <div class="mh m2"><div class="selo"><small>Missão</small><b>02</b></div><div><h1>Grave em <span class="r">Fortaleza</span></h1><p class="sub">Os vídeos para gravar na viagem. Marque os que topa gravar.</p></div><div class="xp"><b>+1</b><span>ponto por vídeo</span></div></div>
  <div class="como"><b>Como fazer</b><span><em>1</em>Marque os que topa</span><span><em>2</em>Risque os que não</span><span><em>3</em>Leve a lista na viagem</span></div>
  <ul class="box bloco">${FORTALEZA.map(item).join('')}</ul>${placar(FORTALEZA.length, 'topo gravar')}
  ${legenda}${pe}</section>`;

const p4 = `<section class="pag dens">${topo(4, 3)}
  ${enfeite('right:-45mm;top:-45mm;width:110mm;height:110mm')}
  ${missao(3, 'Aprove os <span class="r">posts</span>', 'As ideias da reunião e mais algumas sugestões, marcadas como <em class="nv">nova</em>. Parte 1 de 2.', ['+1', 'ponto por post'], ['Marque o que aprova', 'Risque o que não quer', 'Some no rodapé de cada lista'])}
  <div class="g2 bloco"><div><h2>Revisão Nocaute <small>post todo dia</small></h2><ul class="box">${NOCAUTE.map(item).join('')}</ul>${placar(NOCAUTE.length)}</div>
    <div><h2>Repescagem</h2><ul class="box">${REPESCAGEM.map(item).join('')}</ul>${placar(REPESCAGEM.length)}
    <h2 style="margin-top:4mm">Semana-tipo da Nocaute <small>para programar</small></h2><ul class="box">${SEMANA.map(([d, t, f]) => `<li><b style="font-family:'Gilda Display';font-weight:400;font-size:13px;width:30px;flex:none;color:${C.rose}">${d}</b><span class="it">${t}</span><span class="fmt">${f}</span></li>`).join('')}</ul></div></div>
  ${legenda}${pe}</section>`;

const p5 = `<section class="pag dens">${topo(5, 3)}
  ${enfeite('left:-40mm;bottom:-50mm;width:120mm;height:120mm')}
  <div class="mh"><div class="selo"><small>Missão</small><b>03</b></div><div><h1>Aprove os <span class="r">posts</span></h1><p class="sub">Parte 2 de 2: a 2ª fase e os memes. Quase lá!</p></div><div class="xp"><b>+1</b><span>ponto por post</span></div></div>
  <div class="g2 bloco"><div><h2>2ª fase</h2><ul class="box">${FASE2.map(item).join('')}</ul>${placar(FASE2.length)}</div>
    <div><h2>Memes e trends</h2><ul class="box">${MEMES.map(item).join('')}</ul>${placar(MEMES.length)}
    <h2 style="margin-top:5mm">Tem uma ideia sua?</h2><div class="box"><p style="color:${C.mute};font-size:9px">Escreva aqui. Cada ideia nova vale +1 ponto bônus.</p><div class="linhas"><i></i><i></i><i></i><i></i><i></i></div></div></div></div>
  ${legenda}${pe}</section>`;

const p6 = `<section class="pag dens">${topo(6, 4)}
  ${enfeite('left:-40mm;top:-40mm;width:100mm;height:100mm')}
  ${missao(4, 'Escolha o <span class="r">visual</span>', 'Referências no Behance em rosa e rosé. Clique no nome para abrir. As bolinhas de cor dos três primeiros são uma ideia das cores; confira no link.', ['+5', 'pontos ao responder'], ['Abra as que chamarem atenção', 'Marque quantas quiser', 'Responda as 4 perguntas'])}
  <div class="dest bloco">${REFS.slice(0, 3).map(([t, d, u, sw], i) => `<a class="card" href="${u}"><span class="n">0${i + 1}</span><b>${t}</b><span>${d}</span><div class="sw">${sw.map(c => `<i style="background:${c}"></i>`).join('')}</div><span class="ab">Abrir no Behance</span><span style="display:flex;gap:6px;align-items:center;margin-top:4px">${caixa} gostei</span></a>`).join('')}</div>
  <div class="lst box" style="margin-top:4mm">${REFS.slice(3).map(([t, d, u], i) => `<a href="${u}">${caixa}<span class="num">${String(i + 4).padStart(2, '0')}</span><span><b>${t}</b> · ${d}</span><u>abrir</u></a>`).join('')}</div>
  <div class="fts box" style="margin-top:4mm">${FONTES.map(([f, n, d, sz]) => `<div><span class="nm">${caixa}${n}</span><span class="am" style="font-family:${f};font-size:${Math.round(sz * .6)}px">Herdeiros necessários</span><small>${d}</small></div>`).join('')}</div>
  <div class="g2" style="margin-top:4mm;grid-template-columns:1fr 78mm;align-items:start"><div class="resp" style="margin:0;grid-template-columns:1fr"><p>Gostei das referências nº</p><p>Fontes que mais combinam comigo</p><p>Cores: mais claras, mais vinho ou mais rosa?</p><p>O que não quero de jeito nenhum</p></div>
  <div class="final"><h3>Placar final</h3><table>
    <tr><td>Missão 1 · Mande pra mim</td><td><u></u> / ${PRECISO.length}</td></tr>
    <tr><td>Missão 2 · Grave em Fortaleza</td><td><u></u> / ${FORTALEZA.length}</td></tr>
    <tr><td>Missão 3 · Aprove os posts</td><td><u></u> / ${REPESCAGEM.length + NOCAUTE.length + FASE2.length + MEMES.length}</td></tr>
    <tr><td>Missão 4 · Escolha o visual</td><td><u></u> / 5</td></tr>
    <tr class="tot"><td>Total (+ bônus)</td><td><u></u> / ${TOTAL}</td></tr></table>
    <div class="niv">${NIVEIS.map(([n, f]) => `<div><b>${n}</b>${f}</div>`).join('')}</div></div></div>
  ${pe}</section>`;

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Cormorant+Garamond:ital,wght@0,500;1,400;1,500&family=Gilda+Display&family=Hanken+Grotesk:wght@400;600;700&family=Instrument+Serif&family=Playfair+Display:wght@600&family=Poppins:wght@600&display=swap" rel="stylesheet">
<style>${css}</style></head><body>${p1}${p2}${p3}${p4}${p5}${p6}</body></html>`;

const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined, args: ['--allow-file-access-from-files', '--ignore-certificate-errors'] });
const p = await b.newPage();
fs.writeFileSync(path.join(OUT, 'reuniao.html'), html);
await p.goto('file://' + path.join(OUT, 'reuniao.html'), { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
// confere se alguma página estourou
const est = await p.evaluate(() => [...document.querySelectorAll('.pag')].map((s, i) => { const r = s.getBoundingClientRect(); const fora = [...s.querySelectorAll('*:not(.pe):not(.pe *):not(.barra):not(.bola)')].filter(e => e.getBoundingClientRect().bottom > r.bottom - 50).length; return fora ? `página ${i + 1}: ${fora} elementos encostando no fim` : ''; }).filter(Boolean));
if (est.length) console.log('⚠', est.join('; '));
await p.pdf({ path: path.join(OUT, 'Eduarda-Reuniao-09-12-2026.pdf'), format: 'A4', printBackground: true });
await p.setViewportSize({ width: 794, height: 1123 });
for (let i = 0; i < NPAG; i++) await (await p.$$('.pag'))[i].screenshot({ path: path.join(OUT, `pag-${i + 1}.png`) });
await b.close();
console.log('✓', path.join(OUT, 'Eduarda-Reuniao-09-12-2026.pdf'));
