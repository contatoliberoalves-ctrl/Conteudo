// Revisão Gabaritada (1ª fase OAB) · PDF A4 retrato.
// Identidade: o Carrossel Libero (@liberofilho: Big Shoulders + Schibsted Grotesk, granulado, anéis, faixas com
// número vazado) nas cores da plataforma Mentoria com Líbero (verde-petróleo, menta, papel esverdeado), com a
// didática dos PDFs de concurso (dica numerada, "já caiu", pegadinha, mnemônico, tabela, linha do tempo,
// revisão relâmpago e questões comentadas). O conteúdo corre sozinho pelas páginas (paginação no navegador).

export const W = 794, H = 1123;  // A4 a 96 dpi
export const COR = {
  mata: '#0C3842', petroleo: '#1C5A62', verde: '#0C716F', menta: '#7FD8C6', mentaClara: '#E3F6F1',
  fundo: '#F3F8F7', tinta: '#11242E', cinza: '#5B6F74', linha: '#CFE3DF', amarelo: '#F4C24D', amareloClaro: '#FFF5D9', vermelho: '#E5484D',
};
const FONTES = 'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Schibsted+Grotesk:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap';
const T = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:.01em";
const RUIDO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
// **negrito**, [[marca-texto menta]], {{destaque vermelho}}, _itálico_
const rico = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>')
  .replace(/\{\{(.+?)\}\}/g, '<em class="red">$1</em>')
  .replace(/(^|[\s(])_(.+?)_(?=[\s.,;:)!?]|$)/g, '$1<i>$2</i>');
const pars = v => lista(v).map(p => `<p>${rico(p)}</p>`).join('');

const ICONE = {
  dica: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg>',
  alerta: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 21h20L12 3z"/><path d="M12 10v5M12 18h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  lei: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0L7 7zM17 7l-3 7a3 3 0 0 0 6 0l-3-7zM8 21h8"/></svg>',
};

// ---------- blocos ----------
let nDica = 0, nQuestao = 0;
function bloco(b) {
  switch (b.tipo) {
    case 'secao': return `<div class="b secao" data-kwn="1" data-secao="${esc(b.titulo)}" id="sec-${b.n}">
      <div class="sec-n">${String(b.n).padStart(2, '0')}</div><div><div class="sec-k">Capítulo ${b.n}</div><h2>${esc(b.titulo)}</h2>${b.sub ? `<div class="sec-sub">${rico(b.sub)}</div>` : ''}</div></div>`;
    case 'titulo': return `<div class="b tit" data-kwn="1"><h3>${rico(b.texto)}</h3></div>`;
    case 'texto': return `<div class="b texto">${b.titulo ? `<h4>${rico(b.titulo)}</h4>` : ''}${pars(b.texto)}</div>`;
    case 'dica': return lista(b.itens).map(t => `<div class="b dica"><div class="dica-n">${ICONE.dica}<span>Dica ${String(++nDica).padStart(2, '0')}</span></div><div class="dica-t">${rico(t)}</div></div>`).join('');
    case 'jacaiu': return `<div class="b jacaiu"><div class="carimbo">Já caiu<br>na OAB</div>${b.titulo ? `<h4>${rico(b.titulo)}</h4>` : ''}${pars(b.texto)}</div>`;
    case 'pegadinha': return `<div class="b peg"><div class="peg-k">${ICONE.alerta}<span>${esc(b.rotulo || 'Pegadinha')}</span></div>${pars(b.texto)}</div>`;
    case 'lei': return `<div class="b lei"><div class="lei-k">${ICONE.lei}<span>${esc(b.ref)}</span></div><blockquote>${rico(b.texto)}</blockquote>${b.traducao ? `<div class="lei-t"><b>Traduzindo:</b> ${rico(b.traducao)}</div>` : ''}</div>`;
    case 'mnemonico': return `<div class="b mnem"><div class="mnem-k">Para decorar</div><div class="mnem-s">${rico(b.titulo)}</div><div class="mnem-g">${lista(b.itens).map(([l, p, e]) => `<div class="mnem-i"><div class="mnem-l">${esc(l)}</div><div><b>${rico(p)}</b>${e ? `<span>${rico(e)}</span>` : ''}</div></div>`).join('')}</div></div>`;
    case 'tabela': {
      const lg = b.larguras || b.cab.map(() => '1fr');
      const g = `grid-template-columns:${lg.join(' ')}`;
      return `<div class="b tabela split">${b.titulo ? `<div class="tab-t">${rico(b.titulo)}</div>` : ''}<div class="tab-h" style="${g}">${b.cab.map(c => `<div>${rico(c)}</div>`).join('')}</div><div class="rows">${b.linhas.map(l => `<div class="r" style="${g}">${l.map((c, i) => `<div${i === 0 ? ' class="c0"' : ''}>${rico(c)}</div>`).join('')}</div>`).join('')}</div>${b.nota ? `<div class="tab-n">${rico(b.nota)}</div>` : ''}</div>`;
    }
    case 'comparar': return `<div class="b comp">${b.titulo ? `<div class="tab-t">${rico(b.titulo)}</div>` : ''}<div class="comp-g">${lista(b.lados).map((l, i) => `<div class="comp-l ${i ? 'b2' : ''}"><div class="comp-h">${rico(l.nome)}</div>${l.sub ? `<div class="comp-s">${rico(l.sub)}</div>` : ''}<ul>${lista(l.itens).map(t => `<li>${rico(t)}</li>`).join('')}</ul></div>`).join('<div class="vs">x</div>')}</div></div>`;
    case 'linha': return `<div class="b linha split">${b.titulo ? `<div class="tab-t">${rico(b.titulo)}</div>` : ''}<div class="rows">${lista(b.fases).map(f => `<div class="r fase"><div class="fase-h">${rico(f.nome)}</div><div class="fase-p">${lista(f.passos).map((p, i) => `<div class="passo"><span class="pn">${i + 1}</span>${rico(p)}</div>`).join('')}</div></div>`).join('')}</div></div>`;
    case 'cartoes': return `<div class="b cards" style="grid-template-columns:repeat(${b.colunas || 2},1fr)">${lista(b.itens).map(c => `<div class="card"><div class="card-h">${rico(c.titulo)}</div><div class="card-t">${rico(c.texto)}</div>${c.ref ? `<div class="card-r">${esc(c.ref)}</div>` : ''}</div>`).join('')}</div>`;
    case 'resumo': return `<div class="b resumo"><div class="res-k">Revisão relâmpago</div><div class="res-s">${esc(b.titulo || 'Se lembrar disso, você acerta')}</div><div class="rows">${lista(b.itens).map(t => `<div class="r res-i"><span class="ck">${ICONE.check}</span><div>${rico(t)}</div></div>`).join('')}</div></div>`;
    case 'questao': {
      const n = ++nQuestao;
      return `<div class="b quest"><div class="q-k"><span>Teste-se</span><span class="q-n">Questão ${String(n).padStart(2, '0')}</span>${b.fonte ? `<span class="q-f">${esc(b.fonte)}</span>` : ''}</div><div class="q-e">${pars(b.enunciado)}</div><div class="q-o">${lista(b.opcoes).map((o, i) => `<div class="op"><span>${'ABCDE'[i]}</span>${rico(o)}</div>`).join('')}</div><div class="q-g"><b>Gabarito: ${esc(b.gabarito)}.</b> ${rico(b.comentario)}</div></div>`;
    }
    default: return `<div class="b texto"><p style="color:red">bloco desconhecido: ${esc(b.tipo)}</p></div>`;
  }
}

// ---------- páginas fixas ----------
function capa(c, ctx) {
  const tit = lista(c.capa.titulo);
  const foto = ctx.foto(c.capa.foto || 'libero-capa.png');
  return `<section class="pagina capa">
  <div class="aneis"><i style="left:470px;top:-170px;width:520px;height:520px"></i><i style="left:600px;top:-40px;width:260px;height:260px;border-width:26px;opacity:.55"></i></div>
  <div class="cap-top"><div class="cap-marca"><span class="m1">Revisão</span><span class="m2">Gabaritada</span></div><div class="cap-ed">${esc(c.capa.edicao || '1ª fase · OAB')}</div></div>
  ${foto ? `<img class="cap-foto" src="${foto}">` : ''}
  <div class="cap-meio">
    <div class="cap-pre">${esc(c.capa.pre || 'Direito')}</div>
    <h1 style="font-size:${c.capa.ts || 116}px">${tit.map((l, i) => `<span class="${i === tit.length - 1 ? 'ult' : ''}">${esc(l)}</span>`).join('<br>')}</h1>
    <div class="cap-sub">${rico(c.capa.sub || '')}</div>
    <div class="cap-chips">${lista(c.capa.chips).map(t => `<span>${esc(t)}</span>`).join('')}</div>
  </div>
  <div class="cap-pe"><div><b>Prof. Líbero Filho</b><span>@liberofilho · Mentoria com Líbero</span></div></div>
  <div class="grao" style="opacity:.6;mix-blend-mode:overlay"></div>
</section>`;
}

function abertura(c) {
  const secoes = c.blocos.filter(b => b.tipo === 'secao');
  return `<section class="pagina abre">
  <div class="cab"><span>Revisão Gabaritada</span><span>${esc(c.nome)}</span></div>
  <div class="abre-in">
    <div class="abre-k">Antes de começar</div>
    <h2 class="abre-t">Como usar este <span>material</span></h2>
    <div class="abre-g">
      ${[['Leia o capítulo', 'Texto curto, tabela e linha do tempo: o essencial do tema, sem enrolação.'], ['Marque as dicas', 'Cada dica é numerada. Volte nelas na véspera da prova.'], ['Veja o que já caiu', 'Os quadros "Já caiu na OAB" mostram o jeito que a banca cobra.'], ['Teste-se', 'No fim de cada capítulo, a revisão relâmpago e questões com gabarito comentado.']].map(([t, d], i) => `<div class="abre-i"><span>${i + 1}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}
    </div>
    <div class="sum-k">Sumário</div>
    <div class="sumario">${secoes.map(s => `<a class="sum-i" href="#sec-${s.n}"><span class="sum-n">${String(s.n).padStart(2, '0')}</span><span class="sum-t">${esc(s.titulo)}</span><span class="sum-d"></span><span class="sum-p" data-sec="sec-${s.n}"></span></a>`).join('')}</div>
    ${c.aviso ? `<div class="abre-av">${rico(c.aviso)}</div>` : ''}
  </div>
  <div class="pe"><span>Prof. Líbero Filho · @liberofilho · Material de uso individual. Repasse proibido.</span><b class="pn">2</b></div>
  <div class="grao"></div>
</section>`;
}

function fim(c, ctx) {
  const foto = ctx.foto(c.capa.foto || 'libero-capa.png');
  return `<section class="pagina capa fim">
  <div class="aneis"><i style="left:-200px;top:640px;width:560px;height:560px"></i></div>
  <div class="fim-in">
    <div class="cap-pre">Fechou a revisão</div>
    <h1 style="font-size:96px">Agora é<br><span class="ult">gabaritar</span></h1>
    <p>${rico(c.fim || 'Revise as dicas numeradas na véspera, refaça as questões que errou e confie no treino. Bons estudos e boa prova!')}</p>
    <div class="fim-cta"><b>Me segue no Instagram</b><span>@liberofilho</span></div>
  </div>
  ${foto ? `<img class="cap-foto" src="${foto}" style="right:-30px;height:620px">` : ''}
  <div class="grao" style="opacity:.6;mix-blend-mode:overlay"></div>
</section>`;
}

export function renderCarrossel(c, ctx) {
  nDica = 0; nQuestao = 0;
  const fonte = c.blocos.map(bloco).join('\n');
  const css = `*{box-sizing:border-box}body{margin:0;background:#888;font-family:'Schibsted Grotesk',sans-serif;color:${COR.tinta};-webkit-font-smoothing:antialiased}
@page{size:210mm 297mm;margin:0}
@media print{.grao{display:none}}
p{margin:0 0 7px}p:last-child{margin-bottom:0}
b{font-weight:700}mark{background:linear-gradient(transparent 52%,${COR.menta} 52%);color:inherit;padding:0 1px}em.red{font-style:normal;color:${COR.vermelho};font-weight:700}
.pagina{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${COR.fundo};page-break-after:always;break-after:page}
.grao{position:absolute;inset:0;pointer-events:none;background-image:${RUIDO};opacity:.32;mix-blend-mode:multiply;z-index:30}
.cab{position:absolute;left:56px;right:56px;top:30px;display:flex;justify-content:space-between;align-items:center;${T};font-size:15px;color:${COR.petroleo};border-bottom:2px solid ${COR.linha};padding-bottom:9px;letter-spacing:.06em}
.cab span:last-child{color:${COR.verde}}
.pe{position:absolute;left:56px;right:56px;bottom:26px;display:flex;justify-content:space-between;align-items:center;font-size:9.5px;color:${COR.cinza}}
.pe .pn{${T};font-size:17px;background:${COR.mata};color:#fff;min-width:38px;height:30px;display:grid;place-items:center;border-radius:6px}
.corpo{position:absolute;left:56px;right:56px;top:74px;bottom:72px;overflow:hidden;display:flex;flex-direction:column;gap:11px}
.b{flex:none;font-size:12.6px;line-height:1.5}
/* capa */
.capa{background:radial-gradient(120% 80% at 85% 10%,${COR.verde} 0%,${COR.mata} 55%,#082a31 100%);color:#fff}
.aneis i{position:absolute;border:58px solid ${COR.menta};border-radius:50%;opacity:.9}
.cap-top{position:absolute;left:56px;right:56px;top:52px;display:flex;justify-content:space-between;align-items:flex-start;z-index:5}
.cap-marca{display:flex;flex-direction:column;line-height:.86}
.cap-marca .m1{${T};font-size:30px;color:${COR.menta};letter-spacing:.08em}
.cap-marca .m2{${T};font-size:48px;color:#fff}
.cap-ed{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.mata};background:${COR.menta};padding:7px 12px;border-radius:4px;margin-top:6px}
.cap-foto{position:absolute;right:-150px;bottom:0;height:600px;z-index:3;filter:drop-shadow(0 20px 40px rgba(0,0,0,.35))}
.cap-meio{position:absolute;left:56px;top:540px;width:470px;z-index:6}
.cap-pre{${T};font-size:30px;color:${COR.menta};letter-spacing:.14em;margin-bottom:6px}
.capa h1{${T};line-height:.86;margin:0;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,.25)}
.capa h1 .ult{color:${COR.menta}}
.cap-sub{font-size:16px;line-height:1.45;margin-top:18px;color:#E4F2EF;max-width:420px}
.cap-sub b{color:#fff}
.cap-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:20px}
.cap-chips span{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border:1.5px solid rgba(127,216,198,.7);color:${COR.menta};padding:6px 11px;border-radius:999px;background:rgba(8,42,49,.55)}
.cap-pe{position:absolute;left:56px;right:56px;bottom:40px;display:flex;justify-content:space-between;z-index:6;font-size:12px}
.cap-pe div{display:flex;flex-direction:column;gap:2px}.cap-pe b{font-size:14px}.cap-pe span{color:${COR.menta}}
.cap-mc{text-align:right;align-items:flex-end;background:rgba(8,42,49,.72);padding:9px 14px;border-radius:8px;border:1px solid rgba(127,216,198,.35)}
/* abertura */
.abre-in{position:absolute;left:56px;right:56px;top:84px;bottom:72px}
.abre-k{font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${COR.verde}}
.abre-t{${T};font-size:54px;line-height:.9;margin:6px 0 18px;color:${COR.mata}}
.abre-t span{background:${COR.mata};color:${COR.menta};padding:0 8px}
.abre-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.abre-i{display:flex;gap:12px;background:#fff;border:1px solid ${COR.linha};border-radius:10px;padding:12px 14px}
.abre-i>span{${T};font-size:30px;color:${COR.menta};-webkit-text-stroke:1.5px ${COR.verde};line-height:1}
.abre-i b{font-size:13px;color:${COR.mata}}.abre-i p{font-size:11.5px;color:${COR.cinza};margin:3px 0 0;line-height:1.4}
.sum-k{${T};font-size:30px;color:${COR.mata};margin:26px 0 8px;border-bottom:3px solid ${COR.mata};padding-bottom:6px}
.sumario{display:flex;flex-direction:column}
.sum-i{display:flex;align-items:baseline;gap:12px;padding:8px 2px;border-bottom:1px solid ${COR.linha};text-decoration:none;color:${COR.tinta}}
.sum-n{${T};font-size:22px;color:${COR.verde};width:30px}
.sum-t{font-size:14.5px;font-weight:600}
.sum-d{flex:1;border-bottom:2px dotted ${COR.linha};transform:translateY(-4px)}
.sum-p{${T};font-size:18px;color:${COR.mata}}
.abre-av{margin-top:16px;font-size:11px;color:${COR.cinza};background:#fff;border-left:4px solid ${COR.menta};padding:9px 12px;border-radius:0 8px 8px 0}
/* seção */
.secao{display:flex;gap:16px;align-items:center;background:${COR.mata};color:#fff;border-radius:12px;padding:16px 20px;margin-top:6px;position:relative;overflow:hidden}
.secao::after{content:"";position:absolute;right:-60px;top:-60px;width:170px;height:170px;border:26px solid ${COR.menta};border-radius:50%;opacity:.35}
.sec-n{${T};font-size:76px;line-height:.8;color:transparent;-webkit-text-stroke:2px ${COR.menta}}
.sec-k{font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${COR.menta}}
.secao h2{${T};font-size:36px;line-height:.92;margin:2px 0 0}
.sec-sub{font-size:12px;color:#CFE9E3;margin-top:5px;max-width:520px;line-height:1.4}
.tit h3{${T};font-size:24px;color:${COR.mata};margin:6px 0 -3px;display:flex;align-items:center;gap:8px}
.tit h3::before{content:"";width:10px;height:10px;background:${COR.menta};border:2px solid ${COR.verde};border-radius:50%}
.texto h4,.jacaiu h4{font-size:13.5px;margin:0 0 4px;color:${COR.mata}}
/* dica */
.dica{display:flex;gap:12px;background:#fff;border:1px solid ${COR.linha};border-left:4px solid ${COR.verde};border-radius:8px;padding:9px 12px}
.dica-n{flex:none;display:flex;align-items:center;gap:5px;color:${COR.verde};${T};font-size:15px;width:68px;letter-spacing:.04em}
.dica-t{flex:1}
/* já caiu */
.jacaiu{position:relative;background:${COR.mentaClara};border:1.5px dashed ${COR.verde};border-radius:10px;padding:13px 16px 13px 104px;min-height:74px}
.carimbo{position:absolute;left:14px;top:50%;transform:translateY(-50%) rotate(-10deg);${T};font-size:15px;line-height:1;color:${COR.verde};border:2.5px solid ${COR.verde};border-radius:6px;padding:6px 8px;text-align:center;width:76px}
/* pegadinha */
.peg{background:${COR.amareloClaro};border-left:5px solid ${COR.amarelo};border-radius:0 10px 10px 0;padding:11px 14px}
.peg-k{display:flex;align-items:center;gap:6px;${T};font-size:15px;color:#9A6A00;margin-bottom:3px;letter-spacing:.05em}
/* lei */
.lei{background:#fff;border:1px solid ${COR.linha};border-radius:10px;padding:12px 16px}
.lei-k{display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${COR.verde}}
.lei blockquote{margin:6px 0 0;font-style:italic;font-weight:500;color:${COR.mata};border-left:3px solid ${COR.menta};padding-left:12px}
.lei-t{margin-top:8px;font-size:12px;color:${COR.cinza}}
/* mnemônico */
.mnem{background:${COR.mata};color:#fff;border-radius:12px;padding:14px 18px}
.mnem-k{font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${COR.menta}}
.mnem-s{${T};font-size:24px;margin:2px 0 10px}
.mnem-s mark{background:${COR.menta};color:${COR.mata};padding:0 5px}
.mnem-g{display:grid;grid-template-columns:1fr 1fr;gap:7px 14px}
.mnem-i{display:flex;gap:10px;align-items:center}
.mnem-l{${T};font-size:24px;width:34px;height:34px;flex:none;display:grid;place-items:center;background:${COR.menta};color:${COR.mata};border-radius:6px}
.mnem-i span{display:block;font-size:11px;color:#BFE0DA;line-height:1.35}
/* tabela */
.tabela,.comp,.linha{border-radius:10px;overflow:hidden;background:#fff;border:1px solid ${COR.linha}}
.tab-t{${T};font-size:17px;color:${COR.mata};padding:9px 14px 7px;background:${COR.mentaClara};letter-spacing:.03em}
.tab-h{display:grid;background:${COR.mata};color:#fff;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.tab-h>div,.r>div{padding:8px 12px}
.tabela .r{display:grid;border-top:1px solid ${COR.linha};font-size:12px;line-height:1.42}
.tabela .r:nth-child(even){background:#F7FBFA}
.tabela .c0{font-weight:700;color:${COR.mata}}
.tab-n{font-size:11px;color:${COR.cinza};padding:7px 12px;border-top:1px solid ${COR.linha}}
/* comparar */
.comp-g{display:flex;align-items:stretch}
.comp-l{flex:1;padding:12px 16px}
.comp-l.b2{background:#F7FBFA}
.comp-h{${T};font-size:22px;color:${COR.mata}}
.comp-l.b2 .comp-h{color:${COR.verde}}
.comp-s{font-size:11px;color:${COR.cinza};margin-top:1px}
.comp ul{margin:7px 0 0;padding-left:17px;font-size:12px}.comp li{margin-bottom:5px}
.vs{flex:none;width:30px;display:grid;place-items:center;${T};font-size:18px;background:${COR.menta};color:${COR.mata}}
/* linha do tempo */
.linha .fase{display:flex;border-top:1px solid ${COR.linha}}
.fase-h{flex:none;width:150px;background:${COR.mata};color:${COR.menta};${T};font-size:16px;padding:10px 12px;line-height:1.05;letter-spacing:.03em}
.fase-p{flex:1;display:flex;flex-wrap:wrap;gap:6px;padding:9px 12px;align-items:center}
.passo{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;background:${COR.mentaClara};border-radius:999px;padding:4px 10px 4px 4px}
.passo .pn{width:19px;height:19px;border-radius:50%;background:${COR.verde};color:#fff;display:grid;place-items:center;font-size:10px;font-weight:800}
/* cartões */
.cards{display:grid;gap:9px}
.card{background:#fff;border:1px solid ${COR.linha};border-top:4px solid ${COR.verde};border-radius:8px;padding:10px 13px}
.card-h{font-weight:800;font-size:13px;color:${COR.mata};margin-bottom:3px}
.card-t{font-size:11.8px;line-height:1.42}
.card-r{margin-top:6px;font-size:10px;font-weight:800;letter-spacing:.08em;color:${COR.verde};text-transform:uppercase}
/* resumo */
.resumo{background:linear-gradient(160deg,${COR.verde},${COR.mata});color:#fff;border-radius:12px;padding:14px 18px}
.res-k{font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${COR.menta}}
.res-s{${T};font-size:24px;margin:2px 0 8px}
.res-i{display:flex;gap:9px;align-items:flex-start;padding:5px 0;border-top:1px solid rgba(255,255,255,.14);font-size:12.2px}
.res-i mark{background:none;color:${COR.menta};font-weight:700}
.ck{flex:none;width:18px;height:18px;border-radius:50%;background:${COR.menta};color:${COR.mata};display:grid;place-items:center;margin-top:1px}
/* questão */
.quest{background:#fff;border:1.5px solid ${COR.mata};border-radius:12px;overflow:hidden}
.q-k{display:flex;gap:10px;align-items:center;background:${COR.mata};color:#fff;padding:7px 14px;${T};font-size:15px;letter-spacing:.05em}
.q-k span:first-child{color:${COR.menta}}.q-f{margin-left:auto;font-family:'Schibsted Grotesk';font-size:10px;font-weight:600;text-transform:none;letter-spacing:0;color:#CFE9E3}
.q-e{padding:11px 14px 6px}
.q-o{padding:0 14px 10px;display:flex;flex-direction:column;gap:5px}
.op{display:flex;gap:9px;align-items:flex-start;font-size:12px}
.op span{flex:none;width:21px;height:21px;border-radius:50%;border:1.5px solid ${COR.verde};color:${COR.verde};display:grid;place-items:center;font-weight:800;font-size:11px}
.q-g{background:${COR.mentaClara};border-top:1.5px dashed ${COR.verde};padding:10px 14px;font-size:12px}
.q-g b{color:${COR.verde}}
.cont{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${COR.cinza};padding:6px 12px}
/* fim */
.fim-in{position:absolute;left:56px;top:300px;width:420px;z-index:6}
.fim-in p{font-size:16px;line-height:1.5;color:#E4F2EF;margin:20px 0 26px}
.fim-cta{display:inline-flex;flex-direction:column;background:${COR.menta};color:${COR.mata};padding:14px 20px;border-radius:10px}
.fim-cta b{font-size:13px;letter-spacing:.08em;text-transform:uppercase}.fim-cta span{${T};font-size:34px;line-height:1}`;

  const js = `
const H=${H};
const fonte=document.getElementById('fonte'), livro=document.getElementById('livro'), fimPg=document.getElementById('fim');
let num=2, pg, corpo;
function nova(){ num++; pg=document.createElement('section'); pg.className='pagina';
  pg.innerHTML='<div class="cab"><span>Revisão Gabaritada</span><span>'+${JSON.stringify(esc(c.nome))}+'</span></div><div class="corpo"></div><div class="pe"><span>Prof. Líbero Filho · @liberofilho · Material de uso individual. Repasse proibido.</span><b class="pn">'+num+'</b></div><div class="grao"></div>';
  livro.insertBefore(pg,fimPg); corpo=pg.querySelector('.corpo'); }
const cabe=()=>corpo.scrollHeight<=corpo.clientHeight+1;
const avisos=[];
function partir(b){ // move linhas (.r) até caber; devolve o resto (ou null)
  const rows=b.querySelector('.rows'); if(!rows) return null;
  const todas=[...rows.children]; const resto=b.cloneNode(true); const rr=resto.querySelector('.rows'); rr.innerHTML='';
  const t=resto.querySelector('.tab-t,.res-s'); if(t) t.innerHTML+=' <span style="font-size:.6em;opacity:.7">(continuação)</span>';
  while(rows.children.length && !cabe()){ rr.insertBefore(rows.lastElementChild, rr.firstChild); }
  if(!rows.children.length){ while(rr.children.length) rows.appendChild(rr.firstElementChild); return 'tudo'; }
  return rr.children.length? resto : null;
}
document.querySelectorAll('.capa h1').forEach(h=>{ h.style.whiteSpace='nowrap'; h.style.display='inline-block'; let fs=parseFloat(getComputedStyle(h).fontSize); while(h.getBoundingClientRect().width>460&&fs>56){ fs-=2; h.style.fontSize=fs+'px'; } h.style.display='block'; });
nova();
const blocos=[...fonte.children];
for(let i=0;i<blocos.length;i++){
  let b=blocos[i];
  corpo.appendChild(b);
  if(b.dataset.kwn){ // título/abertura não fica sozinho no pé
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
// tira a última página vazia
if(!corpo.children.length){ pg.remove(); num--; }
// sumário
document.querySelectorAll('.sum-p').forEach(s=>{ const alvo=document.getElementById(s.dataset.sec); const p=alvo&&alvo.closest('.pagina'); s.textContent=p?p.querySelector('.pn').textContent:'?'; });
window.__avisos=avisos;
document.fonts.ready.then(()=>{ window.__pronto=true; });
`;
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>${css}</style></head><body>
<div id="livro">${capa(c, ctx)}${abertura(c)}<div id="fim">${fim(c, ctx)}</div></div>
<div id="fonte" style="position:absolute;left:-3000px;top:0;width:${W - 112}px">${fonte}</div>
<script>document.fonts.ready.then(()=>{${js.replace(/document\.fonts\.ready\.then\(\(\)=>\{ window\.__pronto=true; \}\);/, 'window.__pronto=true;')}});</script>
</body></html>`;
  return { html, avisos: [] };
}
