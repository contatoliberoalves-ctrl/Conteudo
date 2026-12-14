// Estudo de nomes e logos para a escola de inglês do Anderson Menezes: 8 propostas, cada uma com marca (SVG),
// letra, cores e conceito. Página de tipo "propostas" (visão geral) e "proposta" (uma por página, campo "n").
import { COR, T, X, esc, simbolo } from './identidade.mjs';

export const FONTES_PROPOSTAS = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Space+Grotesk:wght@600;700&family=Fraunces:ital,wght@0,600;0,700;1,900&family=Sora:wght@700;800&family=Unbounded:wght@700;800&display=swap';
const svg = (h, w, corpo) => `<svg viewBox="0 0 ${w} 110" height="${h}" style="display:block;flex:none">${corpo}</svg>`;
// Cores da marca em cada fundo: claro (papel), escuro (cor escura) e cor (cor principal).
const tons = (p, t) => t === 'claro' ? [p.pri, '#fff', p.ac] : t === 'escuro' ? [p.ac, p.esc, p.pri] : ['#fff', p.pri, p.ac];

export const PROPOSTAS = [
  { nome: 'Up to You English', palavra: 'to you', fonte: "font-family:'Outfit',sans-serif;font-weight:800;letter-spacing:-.02em", sub: 'English · Anderson Menezes',
    esc: '#17133A', pri: '#4F3FF0', ac: '#FFC531', extra: '#FF5C4D', claro: '#EEEBFF',
    tagline: 'Your English. Your move.', conceito: 'A decisão de evoluir é do aluno. Balão de fala (conversa) com a seta subindo (progresso).',
    pontos: ['Nome é uma expressão real do inglês: já ensina.', 'Tom jovem e gamificado, combina com XP e fases.', '"Up" sozinho vira selo, avatar e carimbo.'], cuidado: 'Nome comprido: no dia a dia vira "a Up".',
    marca(h, t) { return t === 'claro' ? simbolo(h) : t === 'escuro' ? simbolo(h, '#FF5C4D', '#fff', '#fff') : simbolo(h, '#fff', '#4F3FF0', '#FF5C4D'); } },
  { nome: 'AM English', palavra: 'English', fonte: "font-family:'Bricolage Grotesque',sans-serif;font-weight:800;letter-spacing:-.03em", sub: 'I am learning · Anderson Menezes',
    esc: '#0E1330', pri: '#1F4BFF', ac: '#C8F031', extra: '#FF7A59', claro: '#EAF0FF',
    tagline: 'I am learning. I am speaking. I am fluent.', conceito: 'AM são as iniciais do Anderson Menezes e o verbo mais importante do inglês: I am. Cada material completa a frase.',
    pontos: ['Curto, fácil de falar e de achar no Instagram.', 'Leva o nome do teacher sem ficar personalista.', 'Rende campanha: "I am ready", "I am fluent".'], cuidado: 'Sigla de duas letras é comum: registrar sempre como "AM English".',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 110, `<rect width="110" height="110" rx="30" fill="${b}"/><text x="11" y="76" font-family="Bricolage Grotesque" font-weight="800" font-size="62" letter-spacing="-3" fill="${f}">am</text><circle cx="95" cy="68" r="8" fill="${a}"/>`); } },
  { nome: 'Next Level English', palavra: 'next level', fonte: "font-family:'Space Grotesk',sans-serif;font-weight:700;letter-spacing:-.03em", sub: 'English · Anderson Menezes',
    esc: '#14112B', pri: '#6C3BFF', ac: '#2EE6A8', extra: '#FFB020', claro: '#F0EBFF',
    tagline: 'Every class, one level up.', conceito: 'A escola como um jogo: cada lição é uma fase. Três barras subindo, a última acesa.',
    pontos: ['É a proposta mais gamificada: o nome já explica o método.', 'Barras viram medidor de progresso em todo material.', 'Fala com adolescente e adulto jovem.'], cuidado: 'Expressão muito usada por cursos e academias: nome menos exclusivo.',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 110, `<rect width="110" height="110" rx="26" fill="${b}"/><rect x="19" y="62" width="19" height="30" rx="6" fill="${f}" opacity=".55"/><rect x="45.5" y="43" width="19" height="49" rx="6" fill="${f}" opacity=".8"/><rect x="72" y="20" width="19" height="72" rx="6" fill="${a}"/>`); } },
  { nome: 'Say It! English', palavra: 'say it!', fonte: "font-family:'Fraunces',serif;font-style:italic;font-weight:900;letter-spacing:-.02em", sub: 'English · Anderson Menezes',
    esc: '#231815', pri: '#F2452E', ac: '#FFD23F', extra: '#2B59C3', claro: '#FFF3DC',
    tagline: "Don't think. Say it!", conceito: 'Foco em destravar a fala. Balão com ponto de exclamação: o aluno fala desde a primeira aula.',
    pontos: ['Promessa clara: conversação, sem medo de errar.', 'Quente e simpático, bom para adultos travados.', 'A exclamação vira selo de "speaking mission".'], cuidado: 'Serifa itálica pede cuidado em tamanhos pequenos.',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 110, `<circle cx="56" cy="50" r="50" fill="${b}"/><path d="M26 84 18 110 50 96z" fill="${b}"/><rect x="48" y="20" width="16" height="40" rx="8" fill="${f}"/><circle cx="56" cy="76" r="9" fill="${a}"/>`); } },
  { nome: 'Go Ahead English', palavra: 'go ahead', fonte: "font-family:'Sora',sans-serif;font-weight:800;letter-spacing:-.04em", sub: 'English · Anderson Menezes',
    esc: '#0C2A20', pri: '#0B7A53', ac: '#B7F34D', extra: '#FF8A3D', claro: '#EEF6E6',
    tagline: 'Go ahead. Speak.', conceito: 'Incentivo em forma de nome: "vá em frente". Duas setas de avançar, como o botão de pular fase.',
    pontos: ['Verde foge do azul que todo curso de inglês usa.', 'As setas servem de marcador em listas e botões.', 'Tom de coach: motiva sem infantilizar.'], cuidado: 'Menos ligado ao nome do Anderson: a assinatura precisa aparecer sempre.',
    marca(h, t) { const [b, f, a] = tons(this, t); return svg(h, 110, `<circle cx="55" cy="55" r="55" fill="${b}"/><path d="M30 33 52 55 30 77" fill="none" stroke="${f}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/><path d="M57 33 79 55 57 77" fill="none" stroke="${a}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`); } },
  { nome: 'Bridge English', palavra: 'bridge', fonte: "font-family:'Fraunces',serif;font-weight:700;letter-spacing:-.02em", sub: 'English · Anderson Menezes',
    esc: '#12284C', pri: '#1F4E8C', ac: '#E2673F', extra: '#8FB8E8', claro: '#F4EBDD',
    tagline: 'From Portuguese to the world.', conceito: 'O inglês como ponte entre o aluno e o mundo: trabalho, viagem, intercâmbio. Dois arcos e a pista.',
    pontos: ['A mais séria e premium: boa para adultos e empresas.', 'Serifa passa confiança de escola tradicional.', 'A ponte vira ilustração de capa e de certificado.'], cuidado: 'Menos lúdica: a camada de jogo teria de ser mais discreta.',
    marca(h, t) { const f = t === 'claro' ? this.esc : '#fff', a = t === 'cor' ? '#F4EBDD' : this.ac; return svg(h, 130, `<path d="M12 82Q65 -8 118 82" fill="none" stroke="${f}" stroke-width="10" stroke-linecap="round"/><path d="M36 82Q65 30 94 82" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round"/><path d="M6 90H124" stroke="${f}" stroke-width="10" stroke-linecap="round"/>`); } },
  { nome: 'Anderson Menezes · English Teacher', palavra: 'Anderson Menezes', fonte: "font-family:'Fraunces',serif;font-weight:600;letter-spacing:-.01em", sub: 'English Teacher', menor: .74,
    esc: '#173B33', pri: '#24574B', ac: '#C9A24B', extra: '#E9DFC6', claro: '#F7F3E8',
    tagline: 'English with a teacher, not an app.', conceito: 'Marca pessoal: o produto é o professor. Monograma AM em selo, como um carimbo de aprovação.',
    pontos: ['Constrói autoridade do Anderson, não de uma franquia.', 'O selo AM é o carimbo do passaporte e do certificado.', 'Elegante: verde-garrafa e dourado.'], cuidado: 'Difícil de crescer com outros professores sob o mesmo nome.',
    marca(h, t) { const fill = t === 'claro' ? this.esc : this.claro, tx = t === 'claro' ? this.claro : this.esc; return svg(h, 110, `<circle cx="55" cy="55" r="52" fill="none" stroke="${this.ac}" stroke-width="3"/><circle cx="55" cy="55" r="44" fill="${fill}"/><text x="55" y="70" text-anchor="middle" font-family="Fraunces" font-weight="700" font-size="42" letter-spacing="-1" fill="${tx}">AM</text>`); } },
  { nome: 'Talk English Studio', palavra: 'talk', fonte: "font-family:'Unbounded',sans-serif;font-weight:800;letter-spacing:-.04em", sub: 'English Studio · Anderson Menezes',
    esc: '#2B1A4F', pri: '#FF4D8D', ac: '#23C9D6', extra: '#FFE1D2', claro: '#FFF0EA',
    tagline: 'Less grammar talk. More talk.', conceito: 'Estúdio de conversação: dois balões que se cruzam, um diálogo. Visual de marca de Instagram.',
    pontos: ['A mais ousada: chama atenção no feed.', 'Nome de uma sílaba, impossível de esquecer.', '"Studio" sugere turma pequena e atendimento próximo.'], cuidado: 'Rosa e ciano são marcantes: pode cansar em apostila longa (usar mais o roxo).',
    marca(h, t) { const [b, , ] = tons(this, t), a = t === 'escuro' ? this.pri : this.ac, b2 = t === 'escuro' ? this.ac : b; return svg(h, 116, `<circle cx="42" cy="46" r="38" fill="${b2}"/><path d="M16 70 8 98 40 82z" fill="${b2}"/><circle cx="78" cy="64" r="32" fill="${a}" opacity=".92"/><path d="M98 86 106 108 82 94z" fill="${a}" opacity=".92"/>`); } },
];

const fundo = (p, t) => t === 'claro' ? p.claro : t === 'escuro' ? p.esc : p.pri;
export const assinaturaLogo = (p, h, t = 'claro') => {
  const c = t === 'claro' ? p.esc : '#fff', px = h * .62 * (p.menor || 1);
  return `<div style="display:inline-flex;align-items:center;gap:${h * .22}px">${p.marca(h, t)}<div style="line-height:1"><div style="${p.fonte};font-size:${px}px;color:${c};white-space:nowrap">${esc(p.palavra)}</div>
    <div style="${X};font-weight:700;font-size:${Math.max(6, h * .15)}px;letter-spacing:.2em;text-transform:uppercase;color:${c};opacity:.7;margin-top:${h * .09}px;white-space:nowrap">${esc(p.sub)}</div></div></div>`;
};
const rot = (t, c = COR.cinza) => `<div style="${X};font-size:9.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${c}">${t}</div>`;
const painel = (p, t, alt, h) => `<div style="background:${fundo(p, t)};border-radius:24px;height:${alt}px;display:grid;place-items:center">${assinaturaLogo(p, h, t)}</div>`;

// Visão geral: as 8 lado a lado.
export function propostas() {
  return `<div style="position:absolute;inset:0;background:#fff"></div><div class="corpo" style="position:absolute;left:48px;right:48px;top:46px">
    ${rot('Estudo de nome e logo · Anderson Menezes', COR.coral)}<div style="${T};font-weight:900;font-size:50px;line-height:.96;letter-spacing:-.03em;color:${COR.tinta};margin-top:6px">8 nomes, 8 logos.</div>
    <div style="${X};font-size:13.5px;line-height:1.5;color:${COR.cinza};margin-top:10px;max-width:560px">Cada proposta é uma escola diferente: nome, símbolo, letra, cores e tom de voz. Escolha uma (ou misture: o nome de uma com as cores de outra) e eu aplico em todos os materiais.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px">${PROPOSTAS.map((p, i) => `<div style="background:${fundo(p, i % 3 === 1 ? 'escuro' : 'claro')};border-radius:24px;height:190px;padding:16px 20px;display:flex;flex-direction:column;justify-content:space-between">
      <div style="display:flex;justify-content:space-between">${rot(String(i + 1).padStart(2, '0'), i % 3 === 1 ? '#fff' : p.esc)}<div style="display:flex;gap:4px">${[p.esc, p.pri, p.ac, p.extra].map(c => `<span style="width:13px;height:13px;border-radius:50%;background:${c};border:1.5px solid #fff"></span>`).join('')}</div></div>
      <div style="display:grid;place-items:center">${assinaturaLogo(p, 56, i % 3 === 1 ? 'escuro' : 'claro')}</div>
      <div style="${X};font-size:11px;font-weight:600;color:${i % 3 === 1 ? '#fff' : p.esc};opacity:.75;text-align:center">${esc(p.tagline)}</div></div>`).join('')}</div></div>`;
}
// Uma proposta por página.
export function proposta(pg) {
  const p = PROPOSTAS[pg.n - 1];
  const amostra = (c, n) => `<div style="flex:1;min-width:0"><div style="height:54px;border-radius:14px;background:${c};border:1.5px solid ${COR.linha}"></div><div style="${T};font-weight:800;font-size:9.5px;color:${COR.tinta};margin-top:5px">${c}</div><div style="${X};font-size:9.5px;color:${COR.cinza}">${n}</div></div>`;
  return `<div style="position:absolute;inset:0;background:#fff"></div><div class="corpo" style="position:absolute;left:48px;right:48px;top:44px;height:${1122 - 44 - 54}px;display:flex;flex-direction:column;justify-content:space-between">
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:28px;padding-bottom:14px;border-bottom:2px solid ${p.esc}"><div>${rot(`Proposta ${String(pg.n).padStart(2, '0')} de ${String(PROPOSTAS.length).padStart(2, '0')}`, p.pri)}<div style="${p.fonte};font-size:${p.nome.length > 22 ? 30 : 42}px;line-height:1;color:${p.esc};margin-top:5px">${esc(p.nome)}</div></div>
      <div style="${X};font-size:12px;line-height:1.5;color:${COR.cinza};max-width:310px">${esc(p.conceito)}</div></div>
    ${painel(p, 'claro', 270, 108)}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${painel(p, 'escuro', 150, 52)}${painel(p, 'cor', 150, 52)}</div>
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
