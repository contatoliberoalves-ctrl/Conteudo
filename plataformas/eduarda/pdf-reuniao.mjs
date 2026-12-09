// PDF A4 de 3 páginas para a Eduarda ler e aprovar: reunião de 09/12/2026, ideias de posts e
// referências de identidade visual (Behance). Mesmo visual do site dela (branco, Gilda Display, rosé e vinho).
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
  ['Escolher a identidade visual definitiva', 'As opções estão na página 3.'],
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
const C = { ink: '#1F1819', mute: '#6C6062', rose: '#C08B8D', wine: '#6E2F3A', blush: '#F6EEEC', blush2: '#ECDCDA', line: '#E8DFDE' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const simbolo = (w = 30) => `<svg width="${w}" height="${w * 1.25}" viewBox="0 0 64 80"><path d="M6 79V33a26 26 0 0 1 52 0v46" fill="none" stroke="${C.ink}" stroke-width="1.8"/><path d="M32 13l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" fill="${C.rose}"/><text x="14" y="66" font-family="Gilda Display" font-size="36" fill="${C.ink}">E</text><text x="32" y="67" font-family="Cormorant Garamond" font-style="italic" font-weight="500" font-size="42" fill="${C.rose}">c</text></svg>`;
const caixa = '<span class="cx"></span>';
const item = ([t, f, n]) => `<li>${caixa}<span class="it">${esc(t)}${n ? '<em class="nv">nova</em>' : ''}</span><span class="fmt">${esc(f)}</span></li>`;
const topo = (pag, tit) => `<header class="tp">${simbolo(22)}<span>Eduarda Caraciolo · ${tit}</span><span class="pg">${pag} / 3</span></header>`;
const legenda = `<p class="leg">${caixa} marque o que aprova · <em class="nv">nova</em> ideia sugerida além das da reunião · anote ao lado o que mudar</p>`;
const foto = fs.existsSync(FOTO) ? `url(file://${FOTO})` : 'none';

const css = `
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font:10.5px/1.5 'Hanken Grotesk',sans-serif;color:${C.ink};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pag{width:210mm;height:297mm;padding:13mm 15mm 12mm;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.pag:last-child{page-break-after:auto}
h1,h2,h3{font-family:'Gilda Display',serif;font-weight:400;letter-spacing:-.015em;line-height:1.05}
.tp{display:flex;align-items:center;gap:10px;font-size:9.5px;color:${C.mute};padding-bottom:9px;border-bottom:1px solid ${C.line}}
.tp .pg{margin-left:auto}
h1{font-size:40px;margin-top:20px}
.sub{font-size:12px;color:${C.mute};margin-top:8px;max-width:118mm}
h2{font-size:21px;margin-bottom:8px}
h2 small{font-family:'Hanken Grotesk';font-size:10px;color:${C.mute};letter-spacing:0;margin-left:6px}
ul{list-style:none}
li{display:flex;align-items:flex-start;gap:9px;padding:5.5px 0;border-top:1px solid ${C.line}}
li:last-child{border-bottom:1px solid ${C.line}}
.cx{flex:none;width:11px;height:11px;border:1.2px solid ${C.ink};border-radius:2px;margin-top:2px}
.it{flex:1}
.it small{display:block;color:${C.mute};font-size:9.5px}
.fmt{flex:none;font-size:9px;font-weight:600;color:${C.wine};background:${C.blush};border-radius:99px;padding:1px 8px;margin-top:1px;white-space:nowrap}
.nv{font-style:normal;font-size:8.5px;font-weight:700;color:#fff;background:${C.rose};border-radius:3px;padding:0 4px;margin-left:6px;vertical-align:1px;letter-spacing:.03em}
.leg{font-size:9px;color:${C.mute};display:flex;align-items:center;gap:6px;margin-top:auto;padding-top:8px}
.leg .cx{margin-top:0;width:9px;height:9px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:9mm}
.bloco{margin-top:7mm}
/* página 1 */
.cab1{display:grid;grid-template-columns:1fr 52mm;gap:9mm;align-items:end}
.ft{height:64mm;border-radius:26mm 26mm 2px 2px;background:#211a1b ${foto} 35% 30%/cover;filter:grayscale(1) sepia(.18) contrast(1.05)}
.mini{display:grid;grid-template-columns:1fr 1fr;gap:9mm;margin-top:7mm;padding:5mm 6mm;background:${C.blush};border-radius:3px}
.mini h3{font-size:15px;margin-bottom:4px}
.mini ol{padding-left:14px;font-size:10.5px}
.mini ol li{display:list-item;border:0;padding:1.5px 0}
/* página 3 */
.dest{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin-top:6mm}
.card{border:1px solid ${C.line};border-radius:3px;padding:5mm;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:3px}
.card .n{font-family:'Gilda Display';font-size:24px;color:${C.rose};line-height:1}
.card b{font-family:'Gilda Display';font-weight:400;font-size:17px;margin-top:4px}
.card span{color:${C.mute};font-size:9.5px}
.sw{display:flex;gap:4px;margin-top:6px}
.sw i{width:18px;height:18px;border-radius:50%;border:1px solid rgba(0,0,0,.08)}
.card .ab{margin-top:6px;font-size:9.5px;font-weight:600;color:${C.wine};text-decoration:underline}
.card .cx{position:relative}
.lst{display:grid;grid-template-columns:1fr 1fr;column-gap:9mm;margin-top:5mm}
.lst a{display:flex;gap:9px;align-items:flex-start;padding:5px 0;border-top:1px solid ${C.line};text-decoration:none;color:inherit}
.lst a b{font-weight:600}
.lst a .num{font-family:'Gilda Display';color:${C.rose};width:16px}
.lst a u{margin-left:auto;font-size:9px;color:${C.wine};text-decoration:underline;white-space:nowrap}
.fts{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm 6mm;margin-top:4mm}
.fts div{display:flex;flex-direction:column;border-top:1px solid ${C.line};padding-top:5px}
.fts .am{line-height:1.05;margin:3px 0 2px}
.fts small{color:${C.mute};font-size:9px}
.fts .nm{display:flex;gap:6px;align-items:center;font-weight:600;font-size:10px}
.fts .nm .cx{margin:0;width:9px;height:9px}
.resp{margin-top:6mm;display:grid;grid-template-columns:1fr 1fr;gap:4mm 9mm}
.resp p{border-bottom:1px solid ${C.ink};padding:10px 0 3px;font-size:10px;color:${C.mute}}
`;

const p1 = `<section class="pag">${topo(1, 'Reunião de 09/12/2026')}
  <div class="cab1"><div><h1>Reunião de conteúdo</h1><p class="sub">O que conversamos em 09/12, o que preciso de você e o plano de posts. Marque o que aprova e escreva ao lado o que quer mudar.</p></div><div class="ft"></div></div>
  <div class="mini"><div><h3>Pauta</h3><ol>${PAUTA.map(t => `<li>${t}</li>`).join('')}</ol></div><div><h3>Combinado</h3><ol>${COMBINADO.map(t => `<li>${t}</li>`).join('')}</ol></div></div>
  <div class="bloco"><h2>O que preciso de você</h2><ul>${PRECISO.map(([t, d]) => `<li>${caixa}<span class="it">${t}<small>${d}</small></span></li>`).join('')}</ul></div>
  <div class="g2 bloco"><div><h2>Repescagem</h2><ul>${REPESCAGEM.map(item).join('')}</ul></div>
    <div><h2>Gravar em Fortaleza</h2><ul>${FORTALEZA.map(item).join('')}</ul></div></div>
  ${legenda}</section>`;

const p2 = `<section class="pag">${topo(2, 'Ideias de posts')}
  <h1 style="font-size:34px">Ideias de posts</h1><p class="sub">As da reunião e mais algumas sugestões, marcadas como <em class="nv">nova</em>. O formato é uma sugestão e pode mudar.</p>
  <div class="g2 bloco"><div><h2>Revisão Nocaute <small>post todo dia</small></h2><ul>${NOCAUTE.map(item).join('')}</ul></div>
    <div><h2>2ª fase</h2><ul>${FASE2.map(item).join('')}</ul></div></div>
  <div class="g2 bloco"><div><h2>Semana-tipo da Nocaute <small>para programar</small></h2><ul>${SEMANA.map(([d, t, f]) => `<li><b style="font-family:'Gilda Display';font-weight:400;font-size:14px;width:34px;flex:none;color:${C.wine}">${d}</b><span class="it">${t}</span><span class="fmt">${f}</span></li>`).join('')}</ul></div>
    <div><h2>Memes e trends</h2><ul>${MEMES.map(item).join('')}</ul></div></div>
  ${legenda}</section>`;

const p3 = `<section class="pag">${topo(3, 'Identidade visual')}
  <h1 style="font-size:34px">Escolha a identidade visual</h1><p class="sub">Referências no Behance em rosa, rosé e tons próximos. Clique no nome para abrir. Marque as de que gostou, quantas quiser, e diga o que gostou: as cores, as fontes ou o estilo.</p>
  <h2 style="margin-top:6mm">Ponto de partida sugerido</h2>
  <div class="dest">${REFS.slice(0, 3).map(([t, d, u, sw], i) => `<a class="card" href="${u}"><span class="n">0${i + 1}</span><b>${t}</b><span>${d}</span><div class="sw">${sw.map(c => `<i style="background:${c}"></i>`).join('')}</div><span class="ab">Abrir no Behance</span><span style="display:flex;gap:6px;align-items:center;margin-top:6px">${caixa} gostei</span></a>`).join('')}</div>
  <h2 style="margin-top:6mm">Outras referências</h2>
  <div class="lst">${REFS.slice(3).map(([t, d, u], i) => `<a href="${u}">${caixa}<span class="num">${String(i + 4).padStart(2, '0')}</span><span><b>${t}</b> · ${d}</span><u>abrir</u></a>`).join('')}</div>
  <h2 style="margin-top:6mm">Fontes para testar</h2>
  <div class="fts">${FONTES.map(([f, n, d, sz]) => `<div><span class="nm">${caixa}${n}</span><span class="am" style="font-family:${f};font-size:${sz}px">Herdeiros necessários</span><small>${d}</small></div>`).join('')}</div>
  <div class="resp"><p>Gostei das referências nº</p><p>Fontes que mais combinam comigo</p><p>Cores: mais claras, mais vinho ou mais rosa?</p><p>O que não quero de jeito nenhum</p></div>
  <p class="leg">As bolinhas de cor dos três primeiros resumem a descrição de cada projeto; confira as cores reais no link.</p></section>`;

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Cormorant+Garamond:ital,wght@1,500&family=Gilda+Display&family=Hanken+Grotesk:wght@400;600;700&family=Instrument+Serif&family=Playfair+Display:wght@600&family=Poppins:wght@600&display=swap" rel="stylesheet">
<style>${css}</style></head><body>${p1}${p2}${p3}</body></html>`;

const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined, args: ['--allow-file-access-from-files', '--ignore-certificate-errors'] });
const p = await b.newPage();
fs.writeFileSync(path.join(OUT, 'reuniao.html'), html);
await p.goto('file://' + path.join(OUT, 'reuniao.html'), { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
// confere se alguma página estourou
const est = await p.evaluate(() => [...document.querySelectorAll('.pag')].map((s, i) => { const r = s.getBoundingClientRect(); const fora = [...s.querySelectorAll('*')].filter(e => e.getBoundingClientRect().bottom > r.bottom - 30).length; return fora ? `página ${i + 1}: ${fora} elementos encostando no fim` : ''; }).filter(Boolean));
if (est.length) console.log('⚠', est.join('; '));
await p.pdf({ path: path.join(OUT, 'Eduarda-Reuniao-09-12-2026.pdf'), format: 'A4', printBackground: true });
await p.setViewportSize({ width: 794, height: 1123 });
for (let i = 0; i < 3; i++) await (await p.$$('.pag'))[i].screenshot({ path: path.join(OUT, `pag-${i + 1}.png`) });
await b.close();
console.log('✓', path.join(OUT, 'Eduarda-Reuniao-09-12-2026.pdf'));
