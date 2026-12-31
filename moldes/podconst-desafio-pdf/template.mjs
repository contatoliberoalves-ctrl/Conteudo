// PodConst · Desafio Reta Final OAB 48 · PDF A4 retrato (materiais do desafio: dicas, resumo, mapas, questões, apoio).
// Capa no visual das capas do kit do desafio (azul-marinho com grade, emblema azul com ícone do tema, número do
// módulo em selo verde, trilha "fase X de 5"); miolo com a didática dos materiais de concurso do Líbero (motor de
// paginação da Revisão Gabaritada): capítulos em "fases", dicas numeradas, Regra / Pegadinha / Exemplo, lei seca
// com tradução, tabelas, linha do tempo, comparativos, mnemônicos, revisão relâmpago, questões com gabarito,
// checkpoint, insígnia desbloqueada e anotações. Identidade: Poppins; #101F43, #006CFF, branco e #B5EFB3.

export const W = 794, H = 1123;  // A4 a 96 dpi
export const COR = {
  navy: '#101F43', navy2: '#16295A', azul: '#006CFF', azulClaro: '#EAF2FF', verde: '#B5EFB3', verdeTxt: '#1F7A3A',
  verdeClaro: '#EEFBEE', branco: '#FFFFFF', papel: '#F5F8FD', tinta: '#14213D', cinza: '#5D6B85', linha: '#DCE3F0',
  laranja: '#E8890C', laranjaClaro: '#FFF4E3', laranjaTxt: '#A55F00', vermelho: '#E5484D',
};
const FONTES = 'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap';
const GRADE = `linear-gradient(rgba(255,255,255,.05) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,.05) 1.5px,transparent 1.5px)`;
const PONTOS = `radial-gradient(${COR.azul}22 2px,transparent 2.2px)`;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const n2 = n => String(n).padStart(2, '0');
// **negrito**, [[marca-texto verde]], {{destaque vermelho}}, _itálico_
const rico = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>')
  .replace(/\{\{(.+?)\}\}/g, '<em class="red">$1</em>')
  .replace(/(^|[\s(])_(.+?)_(?=[\s.,;:)!?]|$)/g, '$1<i>$2</i>');
const pars = v => lista(v).map(p => `<p>${rico(p)}</p>`).join('');

// Ícones do kit (quadro 48×48, traço).
const P = {
  dicas: c => `<path d="M24 6a13 13 0 0 0-7.5 23.6c1.3 1 2 2.4 2 4V35h11v-1.4c0-1.6.7-3 2-4A13 13 0 0 0 24 6z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M19 41h10" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  resumo: c => `<path d="M27 4L11 27h12l-3 17 17-24H25z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`,
  mapas: c => `<circle cx="24" cy="24" r="6" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="9" cy="10" r="4" fill="${c}"/><circle cx="40" cy="11" r="4" fill="${c}"/><circle cx="9" cy="38" r="4" fill="${c}"/><circle cx="39" cy="38" r="4" fill="${c}"/><path d="M12 13l7 7M37 14l-8 6M12 35l7-7M36 35l-7-7" stroke="${c}" stroke-width="3"/>`,
  questoes: c => `<rect x="7" y="6" width="34" height="36" rx="6" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M15 18l4 4 7-8M15 32h18" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  apoio: c => `<rect x="4" y="9" width="40" height="27" rx="5" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M20 16v13l11-6.5z" fill="${c}"/><path d="M16 42h16" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  radar: c => `<circle cx="24" cy="24" r="19" fill="none" stroke="${c}" stroke-width="3.5"/><circle cx="24" cy="24" r="11" fill="none" stroke="${c}" stroke-width="3"/><path d="M24 24L37 11" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><circle cx="31" cy="30" r="3" fill="${c}"/>`,
  alerta: c => `<path d="M24 6L4 42h40z" fill="none" stroke="${c}" stroke-width="3.8" stroke-linejoin="round"/><path d="M24 19v11M24 36v.5" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  regra: c => `<path d="M24 6v36M10 14h28M14 14l-6 13a6 6 0 0 0 12 0zM34 14l-6 13a6 6 0 0 0 12 0zM16 42h16" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  exemplo: c => `<path d="M8 10h32v22H22l-9 8v-8H8z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M16 19h16M16 25h10" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  check: c => `<path d="M10 25l9 9 19-20" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  lapis: c => `<path d="M30 8l10 10-22 22H8V30z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M26 12l10 10" stroke="${c}" stroke-width="3.5"/>`,
};
const ic = (nome, tam, c) => `<svg viewBox="0 0 48 48" width="${tam}" height="${tam}" class="ic">${P[nome](c)}</svg>`;

// Trilha de progresso (o elemento de jogo do kit).
function trilha(w, n, feitos, { r = 9, cor = COR.verde, vazio = 'rgba(255,255,255,.25)', fundo = COR.navy } = {}) {
  const h = r * 3.4, y = h / 2, x0 = r * 1.6, passo = (w - x0 * 2) / Math.max(1, n - 1);
  let s = `<line x1="${x0}" y1="${y}" x2="${w - x0}" y2="${y}" stroke="${vazio}" stroke-width="${r * .55}" stroke-linecap="round"/>`;
  if (feitos > 1) s += `<line x1="${x0}" y1="${y}" x2="${x0 + passo * (feitos - 1)}" y2="${y}" stroke="${cor}" stroke-width="${r * .55}" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) { const ok = i < feitos; s += `<circle cx="${x0 + passo * i}" cy="${y}" r="${i === n - 1 ? r * 1.45 : r}" fill="${ok ? cor : fundo}" stroke="${ok ? cor : vazio}" stroke-width="3"/>`; }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" class="trilha">${s}</svg>`;
}

// ---------- blocos ----------
let nDica = 0, nQuestao = 0, totalSec = 0, CTX = null;
function bloco(b) {
  switch (b.tipo) {
    case 'secao': return `<div class="b secao" data-kwn="1" id="sec-${b.n}">
      <div class="sec-n"><span>Fase</span>${n2(b.n)}</div>
      <div class="sec-c"><h2>${esc(b.titulo)}</h2>${b.sub ? `<div class="sec-sub">${rico(b.sub)}</div>` : ''}
      <div class="sec-tr">${trilha(170, totalSec, b.n, { r: 5.5, fundo: COR.navy })}<span>${b.n} de ${totalSec}</span></div></div></div>`;
    case 'titulo': return `<div class="b tit" data-kwn="1"><h3>${rico(b.texto)}</h3></div>`;
    case 'texto': return `<div class="b texto">${b.titulo ? `<h4>${rico(b.titulo)}</h4>` : ''}${pars(b.texto)}</div>`;
    case 'dica': return lista(b.itens).map(t => `<div class="b dica"><div class="dica-n">${ic('dicas', 17, COR.azul)}<span>Dica ${n2(++nDica)}</span></div><div class="dica-t">${rico(t)}</div></div>`).join('');
    case 'regra': return `<div class="b caixa regra"><div class="cx-k">${ic('regra', 16, COR.azul)}<span>${esc(b.rotulo || 'Regra')}</span>${b.ref ? `<em>${esc(b.ref)}</em>` : ''}</div>${pars(b.texto)}</div>`;
    case 'pegadinha': return `<div class="b caixa peg"><div class="cx-k">${ic('alerta', 16, COR.laranja)}<span>${esc(b.rotulo || 'Pegadinha')}</span></div>${pars(b.texto)}</div>`;
    case 'exemplo': return `<div class="b caixa exe"><div class="cx-k">${ic('exemplo', 16, COR.verdeTxt)}<span>${esc(b.rotulo || 'Exemplo')}</span></div>${pars(b.texto)}</div>`;
    case 'radar': return `<div class="b radar"><div class="carimbo">${ic('radar', 30, COR.azul)}<span>Radar<br>da prova</span></div>${b.titulo ? `<h4>${rico(b.titulo)}</h4>` : ''}${pars(b.texto)}</div>`;
    case 'jacaiu': return `<div class="b radar"><div class="carimbo">${ic('check', 26, COR.azul)}<span>Já caiu<br>na OAB</span></div>${b.titulo ? `<h4>${rico(b.titulo)}</h4>` : ''}${pars(b.texto)}</div>`;
    case 'lei': return `<div class="b lei"><div class="lei-k">${ic('regra', 15, COR.azul)}<span>${esc(b.ref)}</span></div><blockquote>${rico(b.texto)}</blockquote>${b.traducao ? `<div class="lei-t"><b>Traduzindo:</b> ${rico(b.traducao)}</div>` : ''}</div>`;
    case 'mnemonico': return `<div class="b mnem"><div class="mnem-k">Para decorar</div><div class="mnem-s">${rico(b.titulo)}</div><div class="mnem-g">${lista(b.itens).map(([l, p, e]) => `<div class="mnem-i"><div class="mnem-l">${esc(l)}</div><div><b>${rico(p)}</b>${e ? `<span>${rico(e)}</span>` : ''}</div></div>`).join('')}</div></div>`;
    case 'tabela': {
      const g = `grid-template-columns:${(b.larguras || b.cab.map(() => '1fr')).join(' ')}`;
      return `<div class="b tabela split">${b.titulo ? `<div class="tab-t">${rico(b.titulo)}</div>` : ''}<div class="tab-h" style="${g}">${b.cab.map(c => `<div>${rico(c)}</div>`).join('')}</div><div class="rows">${b.linhas.map(l => `<div class="r" style="${g}">${l.map((c, i) => `<div${i === 0 ? ' class="c0"' : ''}>${rico(c)}</div>`).join('')}</div>`).join('')}</div>${b.nota ? `<div class="tab-n">${rico(b.nota)}</div>` : ''}</div>`;
    }
    case 'comparar': return `<div class="b comp">${b.titulo ? `<div class="tab-t">${rico(b.titulo)}</div>` : ''}<div class="comp-g">${lista(b.lados).map((l, i) => `<div class="comp-l ${i ? 'b2' : ''}"><div class="comp-h">${rico(l.nome)}</div>${l.sub ? `<div class="comp-s">${rico(l.sub)}</div>` : ''}<ul>${lista(l.itens).map(t => `<li>${rico(t)}</li>`).join('')}</ul></div>`).join('<div class="vs"><span>x</span></div>')}</div></div>`;
    case 'linha': return `<div class="b linha split">${b.titulo ? `<div class="tab-t">${rico(b.titulo)}</div>` : ''}<div class="rows">${lista(b.fases).map(f => `<div class="r fase"><div class="fase-h">${rico(f.nome)}</div><div class="fase-p">${lista(f.passos).map((p, i) => `<div class="passo"><span class="pn">${i + 1}</span>${rico(p)}</div>`).join('')}</div></div>`).join('')}</div></div>`;
    case 'cartoes': return `<div class="b cards" style="grid-template-columns:repeat(${b.colunas || 2},1fr)">${lista(b.itens).map(c => `<div class="card"><div class="card-h">${rico(c.titulo)}</div><div class="card-t">${rico(c.texto)}</div>${c.ref ? `<div class="card-r">${esc(c.ref)}</div>` : ''}</div>`).join('')}</div>`;
    case 'resumo': return `<div class="b resumo split"><div class="res-k">Revisão relâmpago</div><div class="res-s">${esc(b.titulo || 'Se lembrar disso, você acerta')}</div><div class="rows">${lista(b.itens).map(t => `<div class="r res-i"><span class="ck">${ic('check', 11, COR.navy)}</span><div>${rico(t)}</div></div>`).join('')}</div></div>`;
    case 'questao': {
      const n = ++nQuestao;
      return `<div class="b quest"><div class="q-k"><span>Teste-se</span><span class="q-n">Questão ${n2(n)}</span>${b.fonte ? `<span class="q-f">${esc(b.fonte)}</span>` : ''}</div><div class="q-e">${pars(b.enunciado)}</div><div class="q-o">${lista(b.opcoes).map((o, i) => `<div class="op"><span>${'ABCDE'[i]}</span>${rico(o)}</div>`).join('')}</div><div class="q-g"><b>Gabarito: ${esc(b.gabarito)}.</b> ${rico(b.comentario)}</div></div>`;
    }
    case 'checkpoint': return `<div class="b check"><div class="chk-k">${ic('check', 14, COR.navy)}<span>${esc(b.titulo || 'Checkpoint da fase')}</span></div><div class="chk-g">${lista(b.itens).map(t => `<div class="chk-i"><span class="box"></span>${rico(t)}</div>`).join('')}</div></div>`;
    case 'insignia': {
      const img = CTX.arq(`assets/insignia-${b.id}-colorida.png`);
      return `<div class="b insig">${img ? `<img src="${img}">` : ''}<div><div class="ins-k">Insígnia desbloqueada</div><div class="ins-n">${esc(b.nome)}</div><div class="ins-t">${rico(b.texto || '')}</div></div></div>`;
    }
    case 'anotacoes': return `<div class="b notas"><div class="not-k">${ic('lapis', 14, COR.azul)}<span>${esc(b.titulo || 'Anotações')}</span></div>${'<div class="lin"></div>'.repeat(b.linhas || 5)}</div>`;
    default: return `<div class="b texto"><p style="color:red">bloco desconhecido: ${esc(b.tipo)}</p></div>`;
  }
}

// ---------- páginas fixas ----------
const TEMAS = { dicas: 'dicas', resumo: 'resumo', mapas: 'mapas', questoes: 'questoes', apoio: 'apoio' };
function capa(c, ctx) {
  const k = c.capa, fase = k.fase || 1, total = k.fases || 5;
  const escuro = k.estilo ? k.estilo !== 'claro' : fase % 2 === 1;
  const tit = lista(k.titulo);
  const logo = ctx.arq('marca/podconst-crop.png');
  const icone = TEMAS[k.tema] || 'dicas';
  return `<section class="pagina capa ${escuro ? 'escura' : 'clara'}">
  <div class="glow"></div>
  <div class="cap-top">${logo ? `<img class="cap-logo" src="${logo}">` : '<b class="cap-logo-txt">PODCONST</b>'}<div class="cap-ed">Desafio Reta Final · OAB 48</div></div>
  <div class="emblema">
    <svg width="520" height="520" viewBox="-260 -260 520 520"><circle r="246" fill="none" stroke="${COR.verde}" stroke-width="4" stroke-dasharray="5 16" stroke-linecap="round"/><circle r="205" fill="${COR.azul}"/><circle r="156" fill="${COR.navy}" opacity=".2"/></svg>
    <div class="emb-ic">${ic(icone, 230, '#fff')}</div>
    <div class="emb-n">${n2(k.modulo || fase)}</div>
  </div>
  <div class="cap-meio">
    <div class="cap-pre">${esc(k.pre || `Módulo ${n2(k.modulo || fase)}`)}</div>
    <h1 style="font-size:${k.ts || 66}px">${tit.map((l, i) => `<span class="${i === tit.length - 1 ? 'ult' : ''}">${esc(l)}</span>`).join('<br>')}</h1>
    ${k.sub ? `<div class="cap-sub">${rico(k.sub)}</div>` : ''}
    <div class="cap-chips">${lista(k.chips).map(t => `<span>${esc(t)}</span>`).join('')}</div>
  </div>
  <div class="cap-pe">
    <div class="cap-tr">${trilha(330, total, fase, { r: 10, cor: escuro ? COR.verde : COR.azul, vazio: escuro ? 'rgba(255,255,255,.25)' : '#D0D9EA', fundo: escuro ? COR.navy : '#fff' })}<span>fase ${fase} de ${total}</span></div>
    <div class="cap-aut"><b>Natália Valença e Líbero Filho</b><span>Constitucional no centro da sua revisão</span></div>
  </div>
</section>`;
}

function abertura(c) {
  const secoes = c.blocos.filter(b => b.tipo === 'secao');
  const passos = c.comoUsar || [
    ['Leia a fase', 'Texto curto, lei seca traduzida e tabelas: o essencial, sem enrolação.'],
    ['Marque as dicas', 'Toda dica é numerada. São elas que você relê na véspera.'],
    ['Fuja das pegadinhas', 'As caixas Regra, Pegadinha e Exemplo mostram o ponto que a banca usa para confundir.'],
    ['Teste-se e marque o checkpoint', 'Revisão relâmpago, questões com gabarito comentado e a lista do que você já domina.'],
  ];
  return `<section class="pagina abre">
  ${cab(c)}
  <div class="abre-in">
    <div class="abre-k">Antes de começar</div>
    <h2 class="abre-t">Sua missão neste <span>material</span></h2>
    ${c.missao ? `<p class="abre-m">${rico(c.missao)}</p>` : ''}
    <div class="abre-g">${passos.map(([t, d], i) => `<div class="abre-i"><span>${i + 1}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></div>`).join('')}</div>
    <div class="sum-k">Mapa das fases</div>
    <div class="sumario">${secoes.map((s, i) => `<a class="sum-i" href="#sec-${s.n}"><span class="sum-dot ${i === secoes.length - 1 ? 'ult' : ''}"></span><span class="sum-n">Fase ${n2(s.n)}</span><span class="sum-t">${esc(s.titulo)}</span><span class="sum-d"></span><span class="sum-p" data-sec="sec-${s.n}"></span></a>`).join('')}</div>
    ${c.aviso ? `<div class="abre-av">${rico(c.aviso)}</div>` : ''}
  </div>
  ${pe(2)}
</section>`;
}

function fim(c, ctx) {
  const img = ctx.arq('assets/insignia-missao-cumprida-sem-texto.png');
  const logo = ctx.arq('marca/podconst-crop.png');
  return `<section class="pagina capa escura fim">
  <div class="glow" style="left:120px;top:60px"></div>
  ${img ? `<img class="fim-ins" src="${img}">` : ''}
  <div class="fim-in">
    <div class="cap-pre">Fim do material</div>
    <h1 style="font-size:64px">Missão<br><span class="ult">cumprida</span></h1>
    <p>${rico(c.fim || 'Releia as dicas numeradas na véspera, refaça as questões que errou e marque o checkpoint. A próxima fase te espera.')}</p>
    ${c.proxima ? `<div class="fim-cta"><b>Próxima fase</b><span>${esc(c.proxima)}</span></div>` : ''}
  </div>
  <div class="cap-pe">${logo ? `<img class="cap-logo" src="${logo}" style="width:120px">` : ''}<div class="cap-aut"><b>Natália Valença e Líbero Filho</b><span>Desafio Reta Final · OAB 48</span></div></div>
</section>`;
}

let NOME = '';
const cab = c => `<div class="cab"><span><b>Podconst</b> · Desafio Reta Final OAB 48</span><span class="cab-m">${esc(c.nome)}</span></div>`;
const pe = n => `<div class="pe"><span>Natália Valença e Líbero Filho · Material de uso individual. Repasse proibido.</span><b class="pn">${n}</b></div>`;

export function renderCarrossel(c, ctx) {
  nDica = 0; nQuestao = 0; CTX = ctx; NOME = c.nome;
  totalSec = c.blocos.filter(b => b.tipo === 'secao').length;
  const fonte = c.blocos.map(bloco).join('\n');
  const css = `*{box-sizing:border-box}body{margin:0;background:#888;font-family:'Poppins',sans-serif;color:${COR.tinta};-webkit-font-smoothing:antialiased}
@page{size:210mm 297mm;margin:0}
p{margin:0 0 7px}p:last-child{margin-bottom:0}
b{font-weight:700}mark{background:linear-gradient(transparent 50%,${COR.verde} 50%);color:inherit;padding:0 2px}em.red{font-style:normal;color:${COR.vermelho};font-weight:700}
.ic{flex:none;display:block}
.pagina{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#fff;page-break-after:always;break-after:page}
.cab{position:absolute;left:54px;right:54px;top:28px;display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:500;letter-spacing:.04em;color:${COR.cinza};border-bottom:1.5px solid ${COR.linha};padding-bottom:9px}
.cab b{color:${COR.navy};font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.cab-m{font-weight:700;color:${COR.azul}}
.pe{position:absolute;left:54px;right:54px;bottom:24px;display:flex;justify-content:space-between;align-items:center;font-size:8.8px;color:${COR.cinza}}
.pe .pn{font-size:12px;font-weight:800;background:${COR.navy};color:${COR.verde};min-width:36px;height:24px;display:grid;place-items:center;border-radius:12px}
.corpo{position:absolute;left:54px;right:54px;top:70px;bottom:66px;overflow:hidden;display:flex;flex-direction:column;gap:11px}
.b{flex:none;font-size:11.6px;line-height:1.58}
/* capa */
.capa.escura{background:${COR.navy};background-image:${GRADE};background-size:38px 38px;color:#fff}
.capa.clara{background:#fff;background-image:${PONTOS};background-size:28px 28px;color:${COR.navy}}
.glow{position:absolute;left:260px;top:40px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,${COR.azul}88 0%,${COR.azul}00 68%)}
.capa.clara .glow{background:radial-gradient(circle,${COR.azul}40 0%,${COR.azul}00 68%)}
.cap-top{position:absolute;left:54px;right:54px;top:44px;display:flex;justify-content:space-between;align-items:center;z-index:5}
.cap-logo{width:132px;display:block}
.cap-logo-txt{font-size:26px;font-weight:800;color:${COR.azul}}
.cap-ed{font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.8}
.emblema{position:absolute;left:${W / 2 - 260}px;top:150px;width:520px;height:520px;z-index:3}
.emblema svg{position:absolute;inset:0}
.emb-ic{position:absolute;left:145px;top:145px}
.emb-n{position:absolute;left:372px;top:62px;width:104px;height:104px;border-radius:50%;background:${COR.verde};color:${COR.navy};display:grid;place-items:center;font-size:42px;font-weight:800;letter-spacing:-1px}
.cap-meio{position:absolute;left:60px;right:60px;top:716px;z-index:6}
.cap-pre{font-size:15px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:${COR.verde};margin-bottom:6px}
.capa.clara .cap-pre{color:${COR.azul}}
.capa h1{font-weight:800;line-height:1.08;margin:0;letter-spacing:-1.5px}
.capa h1 .ult{color:${COR.verde}}
.capa.clara h1 .ult{color:${COR.azul}}
.cap-sub{font-size:15px;line-height:1.5;margin-top:14px;opacity:.88;max-width:600px}
.cap-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.cap-chips span{font-size:10.5px;font-weight:600;letter-spacing:.03em;border:1.5px solid rgba(255,255,255,.28);background:rgba(255,255,255,.07);padding:5px 13px;border-radius:999px}
.capa.clara .cap-chips span{border-color:${COR.linha};background:${COR.azulClaro};color:${COR.navy}}
.cap-pe{position:absolute;left:54px;right:54px;bottom:42px;display:flex;justify-content:space-between;align-items:flex-end;z-index:6}
.cap-tr{display:flex;align-items:center;gap:12px}.cap-tr span{font-size:13px;font-weight:600;opacity:.85}
.cap-aut{display:flex;flex-direction:column;align-items:flex-end;gap:1px;text-align:right}
.cap-aut b{font-size:12.5px}.cap-aut span{font-size:10.5px;opacity:.75}
/* abertura */
.abre-in{position:absolute;left:54px;right:54px;top:80px;bottom:66px}
.abre-k{font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${COR.azul}}
.abre-t{font-size:36px;font-weight:800;line-height:1.1;margin:4px 0 12px;color:${COR.navy};letter-spacing:-1px}
.abre-t span{background:${COR.verde};padding:0 8px;border-radius:6px}
.abre-m{font-size:12.5px;line-height:1.55;color:${COR.tinta};margin:0 0 14px;max-width:640px}
.abre-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.abre-i{display:flex;gap:12px;background:${COR.papel};border:1px solid ${COR.linha};border-radius:12px;padding:12px 14px}
.abre-i>span{flex:none;width:30px;height:30px;border-radius:50%;background:${COR.azul};color:#fff;display:grid;place-items:center;font-weight:800;font-size:14px}
.abre-i b{font-size:12.5px;color:${COR.navy}}.abre-i p{font-size:10.8px;color:${COR.cinza};margin:2px 0 0;line-height:1.45}
.sum-k{font-size:22px;font-weight:800;color:${COR.navy};margin:26px 0 6px;letter-spacing:-.5px}
.sumario{display:flex;flex-direction:column;position:relative}
.sum-i{display:flex;align-items:center;gap:12px;padding:9px 2px;text-decoration:none;color:${COR.tinta};position:relative}
.sum-i:not(:last-child)::after{content:"";position:absolute;left:9px;top:28px;height:calc(100% - 10px);border-left:3px dotted ${COR.linha}}
.sum-dot{flex:none;width:21px;height:21px;border-radius:50%;border:3px solid ${COR.azul};background:#fff}
.sum-dot.ult{background:${COR.verde};border-color:${COR.navy}}
.sum-n{font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${COR.azul};width:58px}
.sum-t{font-size:13.5px;font-weight:600}
.sum-d{flex:1;border-bottom:2px dotted ${COR.linha};transform:translateY(-3px)}
.sum-p{font-size:13px;font-weight:800;color:${COR.navy}}
.abre-av{margin-top:16px;font-size:10.5px;color:${COR.cinza};background:${COR.papel};border-left:4px solid ${COR.azul};padding:9px 12px;border-radius:0 8px 8px 0}
/* seção (fase) */
.secao{display:flex;gap:18px;align-items:center;background:${COR.navy};background-image:${GRADE};background-size:30px 30px;color:#fff;border-radius:16px;padding:18px 22px;margin-top:4px;position:relative;overflow:hidden}
.secao::after{content:"";position:absolute;right:-70px;top:-80px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,${COR.azul}aa,${COR.azul}00 70%)}
.sec-n{flex:none;width:84px;height:84px;border-radius:50%;background:${COR.azul};display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:34px;font-weight:800;line-height:1;box-shadow:0 0 0 5px ${COR.navy},0 0 0 7px ${COR.verde};position:relative;z-index:2}
.sec-n span{font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${COR.verde};margin-bottom:3px}
.sec-c{position:relative;z-index:2}
.secao h2{font-size:24px;font-weight:800;line-height:1.15;margin:0;letter-spacing:-.5px}
.sec-sub{font-size:11.2px;color:#C9D6F5;margin-top:4px;max-width:520px;line-height:1.45}
.sec-tr{display:flex;align-items:center;gap:8px;margin-top:8px}.sec-tr span{font-size:9.5px;font-weight:600;color:${COR.verde}}
.tit h3{font-size:17px;font-weight:800;color:${COR.navy};margin:6px 0 -3px;display:flex;align-items:center;gap:9px;letter-spacing:-.3px}
.tit h3::before{content:"";flex:none;width:11px;height:11px;background:${COR.azul};border-radius:3px;box-shadow:3px 3px 0 ${COR.verde}}
.texto h4,.radar h4{font-size:12.5px;font-weight:700;margin:0 0 4px;color:${COR.navy}}
/* dica */
.dica{display:flex;gap:12px;background:#fff;border:1px solid ${COR.linha};border-left:4px solid ${COR.azul};border-radius:10px;padding:10px 13px;box-shadow:0 2px 0 ${COR.azulClaro}}
.dica-n{flex:none;display:flex;align-items:center;gap:6px;color:${COR.azul};font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;width:76px}
.dica-t{flex:1}
/* caixas Regra / Pegadinha / Exemplo */
.caixa{border-radius:0 12px 12px 0;padding:11px 15px;border-left:5px solid}
.cx-k{display:flex;align-items:center;gap:7px;font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin-bottom:4px}
.cx-k em{margin-left:auto;font-style:normal;font-weight:600;letter-spacing:.02em;text-transform:none;font-size:10px;opacity:.85}
.regra{background:${COR.azulClaro};border-color:${COR.azul}}.regra .cx-k{color:${COR.azul}}
.peg{background:${COR.laranjaClaro};border-color:${COR.laranja}}.peg .cx-k{color:${COR.laranjaTxt}}
.exe{background:${COR.verdeClaro};border-color:#3FAF54}.exe .cx-k{color:${COR.verdeTxt}}
/* radar */
.radar{position:relative;background:#fff;border:1.5px dashed ${COR.azul};border-radius:12px;padding:12px 16px 12px 112px;min-height:78px}
.carimbo{position:absolute;left:14px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;width:84px;font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${COR.azul};text-align:center;line-height:1.15}
/* lei */
.lei{background:${COR.papel};border:1px solid ${COR.linha};border-radius:12px;padding:12px 16px}
.lei-k{display:flex;align-items:center;gap:6px;font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${COR.azul}}
.lei blockquote{margin:6px 0 0;font-style:italic;color:${COR.navy};border-left:3px solid ${COR.verde};padding-left:12px}
.lei-t{margin-top:8px;font-size:11.2px;color:${COR.tinta}}.lei-t b{color:${COR.azul}}
/* mnemônico */
.mnem{background:${COR.navy};color:#fff;border-radius:14px;padding:14px 18px}
.mnem-k{font-size:9.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${COR.verde}}
.mnem-s{font-size:18px;font-weight:800;margin:2px 0 10px}
.mnem-s mark{background:${COR.verde};color:${COR.navy};padding:0 6px;border-radius:4px}
.mnem-g{display:grid;grid-template-columns:1fr 1fr;gap:8px 14px}
.mnem-i{display:flex;gap:10px;align-items:center}
.mnem-l{font-size:18px;font-weight:800;width:34px;height:34px;flex:none;display:grid;place-items:center;background:${COR.verde};color:${COR.navy};border-radius:8px}
.mnem-i span{display:block;font-size:10.2px;color:#BCCBEA;line-height:1.35}
/* tabela, comparar, linha */
.tabela,.comp,.linha{border-radius:12px;overflow:hidden;background:#fff;border:1px solid ${COR.linha}}
.tab-t{font-size:13px;font-weight:800;color:${COR.navy};padding:9px 14px 8px;background:${COR.azulClaro}}
.tab-h{display:grid;background:${COR.navy};color:#fff;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.tab-h>div,.tabela .r>div{padding:8px 12px}
.tabela .r{display:grid;border-top:1px solid ${COR.linha};font-size:11px;line-height:1.48}
.tabela .r:nth-child(even){background:${COR.papel}}
.tabela .c0{font-weight:700;color:${COR.navy}}
.tab-n{font-size:10.2px;color:${COR.cinza};padding:7px 12px;border-top:1px solid ${COR.linha}}
.comp-g{display:flex;align-items:stretch}
.comp-l{flex:1;padding:12px 16px 12px 18px}.comp-l.b2{padding-left:26px}.comp-l.b2{background:${COR.papel}}
.comp-h{font-size:16px;font-weight:800;color:${COR.navy}}.comp-l.b2 .comp-h{color:${COR.azul}}
.comp-s{font-size:10.2px;color:${COR.cinza};margin-top:1px}
.comp ul{margin:7px 0 0;padding-left:17px;font-size:11px}.comp li{margin-bottom:5px}
.vs{flex:none;width:2px;background:${COR.linha};position:relative}
.vs span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;background:${COR.azul};color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;box-shadow:0 0 0 4px #fff}
.linha .fase{display:flex;border-top:1px solid ${COR.linha}}
.fase-h{flex:none;width:150px;background:${COR.navy};color:${COR.verde};font-size:11.5px;font-weight:700;padding:10px 12px;line-height:1.25}
.fase-p{flex:1;display:flex;flex-wrap:wrap;gap:6px;padding:9px 12px;align-items:center}
.passo{display:flex;align-items:center;gap:6px;font-size:10.6px;font-weight:600;background:${COR.azulClaro};border-radius:999px;padding:4px 11px 4px 4px}
.passo .pn{width:19px;height:19px;border-radius:50%;background:${COR.azul};color:#fff;display:grid;place-items:center;font-size:9.5px;font-weight:800}
/* cartões */
.cards{display:grid;gap:9px}
.card{background:#fff;border:1px solid ${COR.linha};border-top:4px solid ${COR.azul};border-radius:10px;padding:10px 13px}
.card-h{font-weight:800;font-size:12.2px;color:${COR.navy};margin-bottom:3px}
.card-t{font-size:10.9px;line-height:1.48}
.card-r{margin-top:6px;font-size:9.2px;font-weight:700;letter-spacing:.08em;color:${COR.azul};text-transform:uppercase}
/* resumo */
.resumo{background:linear-gradient(150deg,${COR.azul},${COR.navy} 75%);color:#fff;border-radius:14px;padding:14px 18px}
.res-k{font-size:9.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${COR.verde}}
.res-s{font-size:18px;font-weight:800;margin:2px 0 8px}
.res-i{display:flex;gap:9px;align-items:flex-start;padding:6px 0;border-top:1px solid rgba(255,255,255,.16);font-size:11.2px}
.res-i mark{background:none;color:${COR.verde};font-weight:700}
.ck{flex:none;width:18px;height:18px;border-radius:50%;background:${COR.verde};display:grid;place-items:center;margin-top:2px}
/* questão */
.quest{background:#fff;border:1.5px solid ${COR.navy};border-radius:14px;overflow:hidden}
.q-k{display:flex;gap:10px;align-items:center;background:${COR.navy};color:#fff;padding:7px 14px;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.q-k span:first-child{color:${COR.verde}}.q-f{margin-left:auto;font-size:9.5px;font-weight:500;text-transform:none;letter-spacing:0;color:#C9D6F5}
.q-e{padding:11px 14px 6px}
.q-o{padding:0 14px 10px;display:flex;flex-direction:column;gap:5px}
.op{display:flex;gap:9px;align-items:flex-start;font-size:11.2px}
.op span{flex:none;width:21px;height:21px;border-radius:50%;border:1.5px solid ${COR.azul};color:${COR.azul};display:grid;place-items:center;font-weight:800;font-size:10px}
.q-g{background:${COR.verdeClaro};border-top:1.5px dashed #3FAF54;padding:10px 14px;font-size:11.2px}
.q-g b{color:${COR.verdeTxt}}
/* checkpoint, insígnia, anotações */
.check{border:1.5px solid ${COR.navy};border-radius:14px;padding:12px 16px;background:#fff}
.chk-k{display:flex;align-items:center;gap:8px;font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${COR.navy};margin-bottom:8px}
.chk-k .ic{background:${COR.verde};border-radius:50%;padding:3px;width:22px;height:22px}
.chk-g{display:grid;grid-template-columns:1fr 1fr;gap:7px 16px}
.chk-i{display:flex;gap:9px;align-items:flex-start;font-size:11px;line-height:1.4}
.box{flex:none;width:15px;height:15px;border:2px solid ${COR.azul};border-radius:4px;margin-top:1px}
.insig{display:flex;gap:16px;align-items:center;background:${COR.verdeClaro};border-radius:14px;padding:12px 18px}
.insig img{width:92px;flex:none}
.ins-k{font-size:9.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${COR.verdeTxt}}
.ins-n{font-size:19px;font-weight:800;color:${COR.navy};margin:1px 0 2px}
.ins-t{font-size:11px;line-height:1.45}
.notas{border:1px solid ${COR.linha};border-radius:12px;padding:10px 16px 14px;background:${COR.papel}}
.not-k{display:flex;align-items:center;gap:6px;font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${COR.azul}}
.lin{height:26px;border-bottom:1px solid #C9D3E6}
.cont{font-size:9.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${COR.cinza};padding:6px 12px}
/* fim */
.fim-ins{position:absolute;left:${W / 2 - 170}px;top:120px;width:340px;z-index:4;filter:drop-shadow(0 18px 40px rgba(0,0,0,.35))}
.fim-in{position:absolute;left:60px;right:60px;top:560px;z-index:6;text-align:center}
.fim-in .cap-pre{margin-bottom:8px}
.fim-in p{font-size:14px;line-height:1.6;opacity:.88;margin:16px auto 22px;max-width:540px}
.fim-cta{display:inline-flex;flex-direction:column;align-items:center;background:${COR.verde};color:${COR.navy};padding:12px 26px;border-radius:14px}
.fim-cta b{font-size:10px;letter-spacing:.18em;text-transform:uppercase}.fim-cta span{font-size:19px;font-weight:800}
.fim .cap-pe{align-items:center}`;

  const js = `
const fonte=document.getElementById('fonte'), livro=document.getElementById('livro'), fimPg=document.getElementById('fim');
let num=2, pg, corpo;
const CAB=${JSON.stringify(cab(c))};
function nova(){ num++; pg=document.createElement('section'); pg.className='pagina';
  pg.innerHTML=CAB+'<div class="corpo"></div>'+${JSON.stringify(pe('§'))}.replace('§',num);
  livro.insertBefore(pg,fimPg); corpo=pg.querySelector('.corpo'); }
const cabe=()=>corpo.scrollHeight<=corpo.clientHeight+1;
const avisos=[];
function partir(b){
  const rows=b.querySelector('.rows'); if(!rows) return null;
  const resto=b.cloneNode(true); const rr=resto.querySelector('.rows'); rr.innerHTML='';
  const t=resto.querySelector('.tab-t,.res-s'); if(t) t.innerHTML+=' <span style="font-size:.65em;opacity:.7">(continuação)</span>';
  while(rows.children.length && !cabe()){ rr.insertBefore(rows.lastElementChild, rr.firstChild); }
  if(!rows.children.length){ while(rr.children.length) rows.appendChild(rr.firstElementChild); return 'tudo'; }
  return rr.children.length? resto : null;
}
document.querySelectorAll('.capa h1').forEach(h=>{ h.style.whiteSpace='nowrap'; h.style.display='inline-block'; let fs=parseFloat(getComputedStyle(h).fontSize); while(h.getBoundingClientRect().width>670&&fs>36){ fs-=2; h.style.fontSize=fs+'px'; } h.style.display='block'; });
nova();
const blocos=[...fonte.children];
for(let i=0;i<blocos.length;i++){
  let b=blocos[i];
  corpo.appendChild(b);
  if(b.dataset.kwn){
    const prox=blocos[i+1];
    if(prox){ corpo.appendChild(prox); const ok=cabe(); fonte.insertBefore(prox, fonte.firstChild);
      if(!ok && corpo.children.length>1){ corpo.removeChild(b); nova(); corpo.appendChild(b); } }
    if(!cabe()&&corpo.children.length>1){ corpo.removeChild(b); nova(); corpo.appendChild(b); }
    continue;
  }
  if(cabe()) continue;
  if(b.classList.contains('split')){
    const r=partir(b);
    if(r==='tudo'){ corpo.removeChild(b); nova(); corpo.appendChild(b); if(!cabe()){ const r2=partir(b); if(r2&&r2!=='tudo'){ blocos.splice(i+1,0,r2);} } continue; }
    if(r){ blocos.splice(i+1,0,r); continue; }
  }
  if(corpo.children.length>1){ corpo.removeChild(b); nova(); corpo.appendChild(b); }
  if(!cabe()) avisos.push('página '+num+': bloco maior que a página');
}
if(!corpo.children.length){ pg.remove(); num--; }
document.querySelectorAll('.sum-p').forEach(s=>{ const alvo=document.getElementById(s.dataset.sec); const p=alvo&&alvo.closest('.pagina'); s.textContent=p?p.querySelector('.pe .pn').textContent:'?'; });
window.__avisos=avisos;
window.__pronto=true;
`;
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>${css}</style></head><body>
<div id="livro">${capa(c, ctx)}${abertura(c)}<div id="fim">${fim(c, ctx)}</div></div>
<div id="fonte" style="position:absolute;left:-3000px;top:0;width:${W - 108}px">${fonte}</div>
<script>document.fonts.ready.then(()=>{${js}});</script>
</body></html>`;
  return { html, avisos: [] };
}
