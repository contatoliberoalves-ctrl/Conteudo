// Estudo de logo da escola de inglês It's Up to You (Anderson Menezes): o nome é fixo; são 8 desenhos, cada um
// com símbolo (SVG), letra, cores e conceito. Página de tipo "propostas" (visão geral) e "proposta" (uma por página, campo "n").
import { COR, T, X, esc, simbolo } from './identidade.mjs';

export const FONTES_PROPOSTAS = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Space+Grotesk:wght@600;700&family=Fraunces:ital,wght@0,600;0,700;1,900&family=Sora:wght@700;800&family=Unbounded:wght@700;800&display=swap';
const svg = (h, w, corpo) => `<svg viewBox="0 0 ${w} 110" height="${h}" style="display:block;flex:none">${corpo}</svg>`;
// Cores da marca em cada fundo: claro (papel), escuro (cor escura) e cor (cor principal).
const tons = (p, t) => t === 'claro' ? [p.pri, '#fff', p.ac] : t === 'escuro' ? [p.ac, p.esc, p.pri] : ['#fff', p.pri, p.ac];

const ASSIN = 'English · Anderson Menezes';
const subl = (h, c, txt = ASSIN) => `<div style="${X};font-weight:700;font-size:${Math.max(6, h * .15)}px;letter-spacing:.2em;text-transform:uppercase;color:${c};opacity:.7;margin-top:${h * .1}px;white-space:nowrap">${txt}</div>`;
const tx = (p, t) => t === 'claro' ? p.esc : '#fff';
// Assinatura padrão: símbolo + nome em uma linha (html da palavra) + linha de apoio.
const lado = (p, h, t, palavra, k = .56) => `<div style="display:inline-flex;align-items:center;gap:${h * .22}px">${p.marca(h, t)}<div style="line-height:1"><div style="${p.fonte};font-size:${h * k}px;color:${tx(p, t)};white-space:nowrap">${palavra}</div>${subl(h, tx(p, t))}</div></div>`;
const dest = (p, t) => t === 'claro' ? p.pri : p.ac;

// O nome é sempre It's Up to You; muda o desenho: símbolo, letra e cores.
export const PROPOSTAS = [
  { nome: 'Balão', fonte: "font-family:'Outfit',sans-serif;font-weight:800;letter-spacing:-.02em",
    esc: '#17133A', pri: '#4F3FF0', ac: '#FFC531', extra: '#FF5C4D', claro: '#EEEBFF',
    tagline: 'Your English. Your move.', conceito: 'O "up" mora dentro de um balão de fala com a seta subindo: conversa + progresso. O balão fica no meio do nome.',
    pontos: ['O balão sozinho já é a marca: avatar, selo, carimbo.', 'Lê o nome inteiro em uma linha.', 'Tom jovem, combina com XP e fases.'], cuidado: 'Balão de fala é um símbolo comum em cursos de idioma; a seta é o que diferencia.',
    marca(h, t) { return t === 'claro' ? simbolo(h) : t === 'escuro' ? simbolo(h, '#FF5C4D', '#fff', '#fff') : simbolo(h, '#fff', '#4F3FF0', '#FF5C4D'); },
    logo(h, t) { const c = tx(this, t), f = `${this.fonte};font-size:${h * .6}px;color:${c};white-space:nowrap`; return `<div style="display:inline-block;line-height:1"><div style="display:flex;align-items:center;gap:${h * .16}px"><span style="${f}">it's</span>${this.marca(h, t)}<span style="${f}">to you</span></div><div style="text-align:center">${subl(h, c)}</div></div>`; } },
  { nome: 'Empilhado', fonte: "font-family:'Unbounded',sans-serif;font-weight:800;letter-spacing:-.04em",
    esc: '#0E1330', pri: '#1F4BFF', ac: '#C8F031', extra: '#FF7A59', claro: '#EAF0FF',
    tagline: "It's UP to you.", conceito: 'Logo tipográfico em três andares: o UP é gigante e a seta sai da letra P. Não precisa de símbolo: o nome é o desenho.',
    pontos: ['Muito forte em capa, camiseta e post.', 'O bloco UP funciona sozinho como ícone.', 'Moderno, cara de marca de tecnologia.'], cuidado: 'Ocupa mais altura: em rodapé usa-se só o bloco UP.',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 110, `<rect width="110" height="110" rx="24" fill="${b}"/><text x="10" y="74" font-family="Unbounded" font-weight="800" font-size="44" letter-spacing="-3" fill="${f}">UP</text><path d="M84 30V12M75 20l9-9 9 9" fill="none" stroke="${a}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`); },
    logo(h, t) { const c = tx(this, t), a = dest(this, t); return `<div style="display:inline-block;line-height:.86;${this.fonte};color:${c}"><div style="font-size:${h * .3}px;margin-bottom:${h * .06}px">it's</div><div style="font-size:${h * .92}px;color:${a};display:flex;align-items:flex-start">UP<svg viewBox="0 0 40 60" height="${h * .62}" style="margin-left:${h * .03}px"><path d="M20 56V10M6 24 20 8 34 24" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div style="font-size:${h * .44}px;margin-top:${h * .05}px">to you</div>${subl(h * .9, c)}</div>`; } },
  { nome: 'Chave ligada', fonte: "font-family:'Space Grotesk',sans-serif;font-weight:700;letter-spacing:-.03em",
    esc: '#14112B', pri: '#6C3BFF', ac: '#2EE6A8', extra: '#FFB020', claro: '#F0EBFF',
    tagline: 'Switch your English on.', conceito: 'Um interruptor virado para cima: quem liga é o aluno. A escolha (up to you) vira um gesto.',
    pontos: ['Ideia rara em escola de inglês: fácil de lembrar.', 'O interruptor vira marcador de "feito" nos exercícios.', 'Limpo e geométrico, funciona minúsculo.'], cuidado: 'Precisa da frase "switch on" por perto nas primeiras vezes para a ideia ficar clara.',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 70, `<rect width="70" height="110" rx="35" fill="${b}"/><circle cx="35" cy="35" r="25" fill="${a}"/><path d="M35 46V26M26 34l9-9 9 9" fill="none" stroke="${t === 'cor' ? '#fff' : this.esc}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="35" cy="86" r="6" fill="${f}" opacity=".45"/>`); },
    logo(h, t) { return lado(this, h, t, `it's <span style="color:${dest(this, t)}">up</span> to you`); } },
  { nome: 'O "i" que sobe', fonte: "font-family:'Fraunces',serif;font-style:italic;font-weight:900;letter-spacing:-.02em",
    esc: '#231815', pri: '#F2452E', ac: '#FFD23F', extra: '#2B59C3', claro: '#FFF3DC',
    tagline: 'It starts with I.', conceito: 'O "i" de it\'s vira uma pessoa: o pingo é a cabeça e a haste é uma seta para cima. O aluno é o símbolo.',
    pontos: ['Humano e caloroso, bom para adultos travados.', 'Serifa itálica dá personalidade de editora.', 'O "i-seta" vira ícone de cada conquista.'], cuidado: 'Itálico pesado pede tamanho: abaixo de 2 cm usar só o símbolo.',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 110, `<circle cx="55" cy="55" r="55" fill="${b}"/><circle cx="55" cy="24" r="10" fill="${a}"/><path d="M55 92V46M38 60l17-17 17 17" fill="none" stroke="${f}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`); },
    logo(h, t) { return lado(this, h, t, `it’s <span style="color:${dest(this, t)}">up</span> to you`, .6); } },
  { nome: 'U com seta', fonte: "font-family:'Sora',sans-serif;font-weight:800;letter-spacing:-.04em",
    esc: '#0C2A20', pri: '#0B7A53', ac: '#B7F34D', extra: '#FF8A3D', claro: '#EEF6E6',
    tagline: 'U go up.', conceito: 'Um U (de up e de you) cuja ponta direita vira seta. Verde foge do azul que todo curso de inglês usa.',
    pontos: ['Monograma simples: desenha-se à mão em 2 segundos.', 'U = up e you ao mesmo tempo.', 'Verde e lima dão frescor e diferenciam da concorrência.'], cuidado: 'Sozinho, o U não diz "inglês": sempre com a assinatura nas primeiras aparições.',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 110, `<rect width="110" height="110" rx="30" fill="${b}"/><path d="M32 30v28a23 23 0 0 0 46 0V30" fill="none" stroke="${f}" stroke-width="13" stroke-linecap="round"/><path d="M63 36 78 21 93 36" fill="none" stroke="${a}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`); },
    logo(h, t) { return lado(this, h, t, `it's up to you`); } },
  { nome: 'Tecla ↑', fonte: "font-family:'Space Grotesk',sans-serif;font-weight:700;letter-spacing:-.03em",
    esc: '#101828', pri: '#FF6B2C', ac: '#FFD9A0', extra: '#7CC4FF', claro: '#FFF1E8',
    tagline: 'Press up to start.', conceito: 'A tecla de seta para cima do teclado e do videogame. É a versão mais "jogo": apertar para subir de fase.',
    pontos: ['Casa direto com XP, fases e Boss Challenge.', 'Laranja é quente e pouco usado no segmento.', 'A tecla vira botão em todo material ("press ↑").'], cuidado: 'Fala mais com adolescentes e jovens; para público corporativo fica informal.',
    marca(h, t) { const b = t === 'claro' ? this.esc : t === 'escuro' ? this.pri : this.esc, top = t === 'claro' ? this.pri : t === 'escuro' ? '#FF8A55' : '#253049'; return svg(h, 110, `<rect y="8" width="110" height="102" rx="24" fill="${b}" opacity="${t === 'escuro' ? .55 : 1}"/><rect width="110" height="94" rx="24" fill="${top}"/><path d="M55 70V28M36 44l19-19 19 19" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`); },
    logo(h, t) { return lado(this, h, t, `it's <span style="color:${t === 'cor' ? this.esc : this.pri}">up</span> to you`); } },
  { nome: 'Selo', fonte: "font-family:'Fraunces',serif;font-weight:700;letter-spacing:-.01em",
    esc: '#173B33', pri: '#24574B', ac: '#C9A24B', extra: '#E9DFC6', claro: '#F7F3E8',
    tagline: 'Approved by your own effort.', conceito: 'Carimbo redondo com o nome girando em volta e a seta no centro. Cara de escola tradicional, com selo de aprovação.',
    pontos: ['O selo é o próprio carimbo do passaporte e do certificado.', 'Verde-garrafa e dourado passam seriedade.', 'Bom para adultos, empresas e preparatórios.'], cuidado: 'Menos lúdico: a camada de jogo teria de ser mais discreta.',
    marca(h, t) { const fill = t === 'claro' ? this.esc : this.claro, txc = t === 'claro' ? this.claro : this.esc; return svg(h, 110, `<defs><path id="selo" d="M55 55m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"/></defs><circle cx="55" cy="55" r="54" fill="${fill}"/><circle cx="55" cy="55" r="50" fill="none" stroke="${this.ac}" stroke-width="1.6"/><text font-family="DM Sans" font-weight="800" font-size="8.8" letter-spacing="1.5" fill="${txc}"><textPath href="#selo">IT'S UP TO YOU · ENGLISH SCHOOL ·</textPath></text><circle cx="55" cy="55" r="27" fill="none" stroke="${this.ac}" stroke-width="1.6"/><path d="M55 70V42M43 53l12-12 12 12" fill="none" stroke="${this.ac}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`); },
    logo(h, t) { return lado(this, h, t, `It’s Up to You`, .5); } },
  { nome: 'À mão', fonte: "font-family:'Caveat',cursive;font-weight:700;letter-spacing:0",
    esc: '#2B1A4F', pri: '#FF4D8D', ac: '#23C9D6', extra: '#FFE1D2', claro: '#FFF0EA',
    tagline: 'Write your own story, in English.', conceito: 'O nome escrito à mão, como recado do teacher no caderno, sublinhado por um traço que termina em seta.',
    pontos: ['A mais pessoal: parece a letra do próprio Anderson.', 'Ótima para Instagram e para bilhetes de incentivo.', 'O traço com seta vira sublinhado de títulos.'], cuidado: 'Letra cursiva cansa em texto longo: usar só no logo e em destaques.',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 110, `<circle cx="55" cy="55" r="55" fill="${b}"/><text x="55" y="66" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="56" fill="${f}">up</text><path d="M26 82q30 10 54-4M70 70l12 7-7 12" fill="none" stroke="${a}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`); },
    logo(h, t) { const c = tx(this, t), a = dest(this, t); return `<div style="display:inline-block;line-height:.9;text-align:left"><div style="${this.fonte};font-size:${h * .95}px;color:${c};white-space:nowrap">it's up to you</div><svg viewBox="0 0 300 30" width="100%" height="${h * .26}" preserveAspectRatio="none" style="display:block;margin-top:${-h * .06}px"><path d="M4 20Q120 2 284 14" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="M272 4 286 14 272 26" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>${subl(h, c)}</div>`; } },
];

const fundo = (p, t) => t === 'claro' ? p.claro : t === 'escuro' ? p.esc : p.pri;
export const assinaturaLogo = (p, h, t = 'claro') => p.logo(h, t);
const rot = (t, c = COR.cinza) => `<div style="${X};font-size:9.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${c}">${t}</div>`;
const painel = (p, t, alt, h) => `<div style="background:${fundo(p, t)};border-radius:24px;height:${alt}px;display:grid;place-items:center">${assinaturaLogo(p, h, t)}</div>`;

// Visão geral: as 8 lado a lado.
export function propostas() {
  return `<div style="position:absolute;inset:0;background:#fff"></div><div class="corpo" style="position:absolute;left:48px;right:48px;top:46px">
    ${rot("Estudo de logo · It's Up to You · Anderson Menezes", COR.coral)}<div style="${T};font-weight:900;font-size:50px;line-height:.96;letter-spacing:-.03em;color:${COR.tinta};margin-top:6px">Um nome, 8 logos.</div>
    <div style="${X};font-size:13.5px;line-height:1.5;color:${COR.cinza};margin-top:10px;max-width:560px">O nome é sempre <b>It's Up to You</b>. Muda o desenho: símbolo, letra, cores e tom. Escolha um (ou misture: o símbolo de um com as cores de outro) e eu aplico em todos os materiais.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px">${PROPOSTAS.map((p, i) => `<div style="background:${fundo(p, i % 3 === 1 ? 'escuro' : 'claro')};border-radius:24px;height:190px;padding:16px 20px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="display:flex;justify-content:space-between">${rot(`${String(i + 1).padStart(2, '0')} · ${p.nome}`, i % 3 === 1 ? '#fff' : p.esc)}<div style="display:flex;gap:4px">${[p.esc, p.pri, p.ac, p.extra].map(c => `<span style="width:13px;height:13px;border-radius:50%;background:${c};border:1.5px solid #fff"></span>`).join('')}</div></div>
      <div style="display:grid;place-items:center">${assinaturaLogo(p, 46, i % 3 === 1 ? 'escuro' : 'claro')}</div>
      <div style="${X};font-size:11px;font-weight:600;color:${i % 3 === 1 ? '#fff' : p.esc};opacity:.75;text-align:center">${esc(p.tagline)}</div></div>`).join('')}</div></div>`;
}
// Uma proposta por página.
export function proposta(pg) {
  const p = PROPOSTAS[pg.n - 1];
  const amostra = (c, n) => `<div style="flex:1;min-width:0"><div style="height:54px;border-radius:14px;background:${c};border:1.5px solid ${COR.linha}"></div><div style="${T};font-weight:800;font-size:9.5px;color:${COR.tinta};margin-top:5px">${c}</div><div style="${X};font-size:9.5px;color:${COR.cinza}">${n}</div></div>`;
  return `<div style="position:absolute;inset:0;background:#fff"></div><div class="corpo" style="position:absolute;left:48px;right:48px;top:44px;height:${1122 - 44 - 54}px;display:flex;flex-direction:column;justify-content:space-between">
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:28px;padding-bottom:14px;border-bottom:2px solid ${p.esc}"><div>${rot(`It's Up to You · logo ${String(pg.n).padStart(2, '0')} de ${String(PROPOSTAS.length).padStart(2, '0')}`, p.pri)}<div style="${T};font-weight:900;letter-spacing:-.02em;font-size:42px;line-height:1;color:${p.esc};margin-top:5px">${esc(p.nome)}</div></div>
      <div style="${X};font-size:12px;line-height:1.5;color:${COR.cinza};max-width:310px">${esc(p.conceito)}</div></div>
    ${painel(p, 'claro', 270, 92)}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${painel(p, 'escuro', 150, 44)}${painel(p, 'cor', 150, 44)}</div>
    <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:12px">
      <div style="border:1.5px solid ${COR.linha};border-radius:24px;padding:16px 20px;min-width:0">${rot('Símbolo sozinho · avatar, carimbo, favicon')}<div style="display:flex;align-items:center;gap:11px;margin-top:12px">
        ${['claro', 'escuro', 'cor'].map(t => `<div style="flex:none;width:74px;height:74px;border-radius:50%;background:${fundo(p, t)};display:grid;place-items:center">${p.marca(40, t)}</div>`).join('')}
        <div style="flex:none;width:44px;height:44px;border-radius:12px;background:${p.claro};display:grid;place-items:center">${p.marca(24, 'claro')}</div>${p.marca(15, 'claro')}</div></div>
      <div style="border:1.5px solid ${COR.linha};border-radius:24px;padding:16px 18px;min-width:0">${rot('Cores')}<div style="display:flex;gap:8px;margin-top:12px">${amostra(p.esc, 'texto')}${amostra(p.pri, 'marca')}${amostra(p.ac, 'destaque')}${amostra(p.extra, 'apoio')}${amostra(p.claro, 'fundo')}</div></div></div>
    <div style="display:grid;grid-template-columns:150px 1fr;gap:16px;align-items:stretch">
      <div style="height:212px;border-radius:14px;background:${p.esc};position:relative;overflow:hidden;padding:14px"><div style="position:absolute;right:-34px;bottom:-34px;width:120px;height:120px;border-radius:50%;background:${p.pri}"></div><div style="position:absolute;right:38px;bottom:66px;width:26px;height:26px;border-radius:50%;background:${p.ac}"></div>
        <div style="position:relative">${p.marca(20, 'escuro')}<div style="${p.fonte};font-size:54px;line-height:.9;color:${p.ac};margin-top:16px">17</div><div style="${p.fonte};font-size:23px;line-height:.95;color:#fff;margin-top:8px">Fun<br>things</div></div></div>
      <div style="display:flex;flex-direction:column;justify-content:space-between;gap:10px"><div style="background:${p.claro};border-radius:20px;padding:16px 20px">${rot('Frase da marca', p.pri)}<div style="${p.fonte};font-size:27px;line-height:1.05;color:${p.esc};margin-top:6px">${esc(p.tagline)}</div></div>
        <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:12px"><div>${rot('Por que funciona', '#12B48B')}${p.pontos.map(t => `<div style="${X};font-size:11.6px;line-height:1.4;color:${COR.tinta};margin-top:4px">• ${esc(t)}</div>`).join('')}</div>
          <div>${rot('Ponto de atenção', COR.coral)}<div style="${X};font-size:11.6px;line-height:1.4;color:${COR.tinta};margin-top:4px">${esc(p.cuidado)}</div></div></div></div></div></div>`;
}

// ---------- Refino do logo escolhido (1 · Balão): variações do símbolo, da assinatura e das cores ----------
const OUT = "font-family:'Outfit',sans-serif;font-weight:800;letter-spacing:-.02em";
const up = (f, x = 13, y = 63, s = 56) => `<text x="${x}" y="${y}" font-family="Outfit" font-weight="900" font-size="${s}" letter-spacing="-2" fill="${f}">up</text>`;
const seta = (c, d = 'M86 42 104 24M91 24h13v13', w = 7.5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const BALAO = 'M24 0h72a24 24 0 0 1 24 24v40a24 24 0 0 1-24 24H54L26 110V88h-2A24 24 0 0 1 0 64V24A24 24 0 0 1 24 0z';
export const SIMBOLOS = [
  { nome: 'A · Original', nota: 'O que ele escolheu: balão arredondado, seta no canto.', d: (h, b, f, a) => simbolo(h, b, f, a) },
  { nome: 'B · Seta que escapa', nota: 'A seta fura o balão e sai para fora: mais movimento.', d: (h, b, f, a) => `<svg viewBox="0 -14 134 124" height="${h * 1.13}" style="display:block;flex:none;overflow:visible"><path d="${BALAO}" fill="${b}"/>${up(f)}${seta(a, 'M88 40 122 6M104 4h20v20', 9)}</svg>` },
  { nome: 'C · Redondo', nota: 'Balão em círculo: mais amigável, perfeito para avatar.', d: (h, b, f, a) => svg(h, 112, `<circle cx="56" cy="50" r="50" fill="${b}"/><path d="M24 86 16 110 50 96z" fill="${b}"/>${up(f, 17, 66, 52)}${seta(a, 'M80 40 94 26M83 26h11v11', 7)}`) },
  { nome: 'D · Contorno', nota: 'Só a linha: leve, bom para carimbo e marca d\'água.', d: (h, b, f, a) => svg(h, 120, `<path d="M24 5h72a19 19 0 0 1 19 19v40a19 19 0 0 1-19 19H52L31 100V83h-7A19 19 0 0 1 5 64V24A19 19 0 0 1 24 5z" fill="none" stroke="${b}" stroke-width="8" stroke-linejoin="round"/>${up(b, 17, 62, 50)}${seta(a, 'M84 42 100 26M88 26h12v12', 7)}`) },
  { nome: 'E · Seta reta', nota: 'Seta para cima, direta: reforça o "up" e a ideia de nível.', d: (h, b, f, a) => svg(h, 120, `<path d="${BALAO}" fill="${b}"/>${up(f, 11, 63, 54)}${seta(a, 'M96 60V24M84 35 96 23 108 35', 8)}`) },
  { nome: 'F · Diálogo', nota: 'Dois balões: conversa de verdade, professor e aluno.', d: (h, b, f, a) => `<svg viewBox="0 0 140 116" height="${h * 1.05}" style="display:block;flex:none"><path d="M60 18h58a22 22 0 0 1 22 22v36a22 22 0 0 1-22 22h-2v18L92 98H60z" fill="${a}"/><path d="${BALAO}" fill="${b}"/>${up(f)}${seta(f === '#fff' ? '#fff' : a, 'M86 42 104 24M91 24h13v13')}</svg>` },
];
const PALETAS = [
  { nome: 'Índigo + sol', nota: 'A atual: jovem, gamificada.', esc: '#17133A', pri: '#4F3FF0', ac: '#FFC531', ex: '#FF5C4D', claro: '#EEEBFF' },
  { nome: 'Azul + lima', nota: 'Mais tecnológica e fresca.', esc: '#0E1330', pri: '#1F4BFF', ac: '#C8F031', ex: '#FF7A59', claro: '#EAF0FF' },
  { nome: 'Coral + tinta', nota: 'Quente, chama atenção no feed.', esc: '#231815', pri: '#F2452E', ac: '#FFD23F', ex: '#2B59C3', claro: '#FFF3DC' },
  { nome: 'Verde + lima', nota: 'Foge do azul dos concorrentes.', esc: '#0C2A20', pri: '#0B7A53', ac: '#B7F34D', ex: '#FF8A3D', claro: '#EEF6E6' },
  { nome: 'Roxo + rosa', nota: 'Ousada, cara de Instagram.', esc: '#2B1A4F', pri: '#7A3CF0', ac: '#FF4D8D', ex: '#23C9D6', claro: '#F4ECFF' },
  { nome: 'Petróleo + laranja', nota: 'Madura, boa para adultos.', esc: '#0F2A33', pri: '#12687A', ac: '#FF8A3D', ex: '#F4D35E', claro: '#E8F3F4' },
];
const assin = (h, c, txt = ASSIN) => subl(h, c, txt);
// Assinaturas (jeitos de montar símbolo + nome). s = desenho do símbolo, b/a = cores, c = cor do texto.
const ASSINATURAS = [
  { nome: '1 · Em linha', nota: 'Principal: capas, cabeçalhos, site.', d: (h, s, b, a, c) => `<div style="display:inline-block;line-height:1"><div style="display:flex;align-items:center;gap:${h * .16}px"><span style="${OUT};font-size:${h * .62}px;color:${c}">it's</span>${s(h, b, '#fff', a)}<span style="${OUT};font-size:${h * .62}px;color:${c};white-space:nowrap">to you</span></div><div style="text-align:center">${assin(h, c)}</div></div>` },
  { nome: '2 · Empilhada', nota: 'Quadrada: post, camiseta, capa de caderno.', d: (h, s, b, a, c) => `<div style="display:inline-flex;flex-direction:column;align-items:center;line-height:1"><span style="${OUT};font-size:${h * .5}px;color:${c}">it's</span><div style="margin:${h * .1}px 0 ${h * .02}px">${s(h * 1.25, b, '#fff', a)}</div><span style="${OUT};font-size:${h * .66}px;color:${c};white-space:nowrap">to you</span>${assin(h * .85, c)}</div>` },
  { nome: '3 · Compacta', nota: 'Símbolo à esquerda, nome em duas linhas.', d: (h, s, b, a, c) => `<div style="display:inline-flex;align-items:center;gap:${h * .2}px;line-height:.95">${s(h * 1.15, b, '#fff', a)}<div><div style="${OUT};font-size:${h * .36}px;color:${c};opacity:.75">it's up</div><div style="${OUT};font-size:${h * .66}px;color:${c};white-space:nowrap">to you</div>${assin(h * .8, c)}</div></div>` },
  { nome: '4 · Só o símbolo', nota: 'Avatar, favicon, carimbo, rodapé.', d: (h, s, b, a, c) => s(h * 1.3, b, '#fff', a) },
];
const cartao = (bg, alt, conteudo, rotulo, nota, cr = COR.tinta) => `<div style="background:${bg};border-radius:22px;height:${alt}px;padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;min-width:0"><div style="${X};font-size:9.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${cr}">${rotulo}</div><div style="display:grid;place-items:center">${conteudo}</div><div style="${X};font-size:10.8px;line-height:1.35;color:${cr};opacity:.75">${nota}</div></div>`;
const topoRef = (n, titulo, texto) => `<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:30px;padding-bottom:14px;border-bottom:2px solid ${COR.tinta}"><div>${rot(`It's Up to You · refino do logo · ${n}`, COR.coral)}<div style="${T};font-weight:900;font-size:42px;line-height:.98;letter-spacing:-.025em;color:${COR.tinta};margin-top:4px">${titulo}</div></div><div style="${X};font-size:12px;line-height:1.5;color:${COR.cinza};max-width:300px">${texto}</div></div>`;
const P0 = PALETAS[0];
const REFINO = {
  simbolos: () => `${topoRef('01', 'O balão, 6 jeitos', 'Mesma ideia (balão de fala + "up" + seta), seis desenhos. Cada um aparece no claro e no escuro.')}
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">${SIMBOLOS.map((s, i) => `<div style="display:flex;flex-direction:column;gap:8px">${cartao(P0.claro, 205, s.d(92, P0.pri, '#fff', P0.ac), s.nome, s.nota)}
      <div style="background:${P0.esc};border-radius:18px;height:92px;display:grid;place-items:center">${s.d(48, P0.ex, '#fff', '#fff')}</div></div>`).join('')}</div>
    <div style="border:1.5px solid ${COR.linha};border-radius:22px;padding:14px 18px">${rot('Teste de tamanho · tem de ler bem pequeno')}<div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:12px">${SIMBOLOS.map(s => `<div style="display:flex;align-items:flex-end;gap:7px">${[40, 24, 14].map(h => s.d(h, P0.pri, '#fff', P0.ac)).join('')}</div>`).join('')}</div></div>`,
  assinaturas: () => `${topoRef('02', 'Como o nome entra', 'Quatro montagens do mesmo logo, para caber em qualquer espaço. Aqui com o símbolo A; vale para qualquer um dos seis.')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${ASSINATURAS.map((a, i) => cartao(i % 3 ? P0.claro : P0.claro, 250, a.d(i === 1 ? 62 : 70, SIMBOLOS[0].d, P0.pri, P0.ac, P0.esc), a.nome, a.nota)).join('')}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">${[[P0.esc, P0.ex, '#fff', 1], [P0.pri, '#fff', P0.ex, 0], [P0.ex, P0.esc, '#fff', 2]].map(([bg, b, a, k]) => `<div style="background:${bg};border-radius:22px;height:200px;display:grid;place-items:center">${ASSINATURAS[k].d(k === 1 ? 38 : 42, (h, _b, _f, _a) => SIMBOLOS[0].d(h, b, b === '#fff' ? P0.pri : '#fff', a), b, a, '#fff')}</div>`).join('')}</div>
    <div style="border:1.5px solid ${COR.linha};border-radius:22px;padding:14px 18px">${rot('Linha de apoio · o que vai embaixo do nome')}<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-top:8px">${['English · Anderson Menezes', 'English School', 'Teacher Anderson Menezes'].map(x => `<div style="${X};font-weight:700;font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;color:${COR.tinta}">${x}</div>`).join('')}</div></div>`,
  cores: () => `${topoRef('03', 'O mesmo logo, 6 cores', 'O desenho não muda; muda o clima. Cada cartão mostra o logo no claro, no escuro e as cinco cores da paleta.')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${PALETAS.map(q => `<div style="border:1.5px solid ${COR.linha};border-radius:22px;overflow:hidden"><div style="display:grid;grid-template-columns:1.25fr 1fr"><div style="background:${q.claro};height:150px;display:grid;place-items:center">${ASSINATURAS[0].d(40, SIMBOLOS[0].d, q.pri, q.ac, q.esc)}</div><div style="background:${q.esc};height:150px;display:grid;place-items:center">${ASSINATURAS[1].d(26, SIMBOLOS[0].d, q.ac, q.esc === q.ac ? '#fff' : q.pri, '#fff')}</div></div>
      <div style="padding:11px 16px 13px;display:flex;justify-content:space-between;align-items:center"><div><div style="${T};font-weight:800;font-size:15px;color:${COR.tinta}">${q.nome}</div><div style="${X};font-size:11px;color:${COR.cinza}">${q.nota}</div></div><div style="display:flex;gap:5px">${[q.esc, q.pri, q.ac, q.ex, q.claro].map(c => `<span style="width:22px;height:22px;border-radius:50%;background:${c};border:1.5px solid ${COR.linha}"></span>`).join('')}</div></div></div>`).join('')}</div>`,
};
export function refino(pg) {
  return `<div style="position:absolute;inset:0;background:#fff"></div><div class="corpo" style="position:absolute;left:48px;right:48px;top:44px;height:${1122 - 44 - 54}px;display:flex;flex-direction:column;justify-content:space-between">${REFINO[pg.pagina]()}</div>`;
}
