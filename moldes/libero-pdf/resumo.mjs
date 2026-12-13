// Resumo didático (Libero PDF, `tipo: "resumo"`): resumo de uma matéria na identidade do Carrossel Libero com os
// elementos didáticos do Concurso PDF. Capa azul com anel, mapa do resumo (sumário com páginas e links), faixa azul
// abrindo cada tema (sempre em página nova) e blocos variados: subtítulo, texto, tabela, "cai muito", macete,
// pegadinha, esquema em etapas, lei seca + tradução, versus, analogia, lista, novidade, questão comentada e CTA.
// A paginação é feita no navegador: o bloco que não cabe vai inteiro para a página seguinte; tabelas longas são
// divididas entre linhas (o cabeçalho se repete), e o subtítulo nunca fica sozinho no pé da página.
import { COR, FONTES, TITULO, TEXTO, PERFIL, esc, rico, linhas, lista, textura, anel } from '../libero-comum/identidade.mjs';

const W = 794, H = 1122, M = 58;
const dois = n => String(n).padStart(2, '0');
const gradAzul = `linear-gradient(170deg,${COR.azul} 0%,${COR.azulFundo} 100%)`;
const LINHA = '#D5DAE4', CINZA = '#5B6478', AZUL_CLARO = '#E4ECFF', ROSA = '#FFE6E3';
const chip = (txt, bg, cor) => `<span style="display:inline-block;background:${bg};color:${cor};${TEXTO};font-size:10.5px;font-weight:700;line-height:1.35;padding:3px 9px;border-radius:5px">${esc(txt)}</span>`;
const kicker = (txt, cor = COR.azul) => `<div style="${TEXTO};font-size:10px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${cor}">${esc(txt)}</div>`;
const par = (v, px = 12.4, cor = COR.navy, caixa = COR.azul) => lista(v).map((t, i) => `<p style="${TEXTO};font-size:${px}px;font-weight:500;line-height:1.48;color:${cor};${i ? 'margin-top:6px' : ''}">${rico(t, caixa)}</p>`).join('');
const tituloBloco = (t, cor = COR.navy) => t ? `<div style="${TITULO};font-size:22px;line-height:1;color:${cor};margin-bottom:8px">${rico(t)}</div>` : '';
// Selo com um anel vermelho pequeno (o anel da identidade) antes do rótulo.
const selo = (txt, bg = COR.vermelho, cor = '#fff') => `<span style="display:inline-flex;align-items:center;gap:7px;background:${bg};color:${cor};${TEXTO};font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:5px 11px 5px 8px;border-radius:999px"><span style="width:11px;height:11px;border-radius:50%;border:3px solid ${cor === '#fff' ? '#fff' : COR.vermelho};box-sizing:border-box"></span>${esc(txt)}</span>`;
const icone = ok => ok
  ? `<svg width="18" height="18" viewBox="0 0 20 20" style="flex:none;display:block"><circle cx="10" cy="10" r="10" fill="${COR.azul}"/><path d="M5.5 10.4l3 3 6-6.4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  : `<svg width="18" height="18" viewBox="0 0 20 20" style="flex:none;display:block"><circle cx="10" cy="10" r="10" fill="${COR.vermelho}"/><path d="M6.5 6.5l7 7M13.5 6.5l-7 7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`;

// ---------- blocos ----------
const B = {
  sub: (b, ctx) => `<div id="${ctx.alvo}" style="display:flex;align-items:flex-end;gap:12px;border-bottom:3px solid ${COR.azul};padding-bottom:7px">
      <span style="${TITULO};font-size:30px;line-height:.85;color:transparent;-webkit-text-stroke:1.4px ${COR.vermelho}">${ctx.num}</span>
      <span style="${TITULO};font-size:28px;line-height:.95;color:${COR.azul}">${rico(b.titulo)}</span></div>
    ${b.texto ? `<div style="margin-top:8px">${par(b.texto)}</div>` : ''}`,

  texto: b => `${tituloBloco(b.titulo)}${par(b.texto)}`,

  tabela: b => {
    const n = b.colunas.length, larg = b.larguras || Array(n).fill(1), soma = larg.reduce((a, c) => a + c, 0);
    const cel = (v, j, h) => `<td style="padding:${h ? '7px 9px' : '6px 9px'};vertical-align:top;${TEXTO};font-size:${b.px || 11.2}px;line-height:1.38;${j === 0 ? `font-weight:700;color:${COR.azul}` : `font-weight:500;color:${COR.navy}`}">${rico(v)}</td>`;
    return `<div class="tit">${tituloBloco(b.titulo)}</div><div class="cont" style="display:none;${TEXTO};font-size:10px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${CINZA};margin-bottom:6px">${esc(b.titulo || 'Tabela')} · continuação</div>
      <div style="border-radius:12px;overflow:hidden;border:1.5px solid ${LINHA};background:#fff">
      <table style="width:100%;border-collapse:collapse;table-layout:fixed"><colgroup>${larg.map(x => `<col style="width:${(100 * x / soma).toFixed(2)}%">`).join('')}</colgroup>
      <thead><tr style="background:${COR.navy}">${b.colunas.map(c => `<th style="text-align:left;padding:8px 10px;${TEXTO};font-size:9.6px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fff;line-height:1.3">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${b.linhas.map((l, i) => `<tr style="background:${i % 2 ? '#fff' : '#F3F5F9'};border-top:1px solid ${LINHA}">${l.map((v, j) => cel(v, j)).join('')}</tr>`).join('')}</tbody></table></div>
      ${b.nota ? `<p class="nota" style="${TEXTO};font-size:11px;line-height:1.45;color:${CINZA};margin-top:7px">${rico(b.nota)}</p>` : ''}`;
  },

  cai: b => `<div style="position:relative;overflow:hidden;background:#FFF1F3;border:2px solid ${COR.vermelho};border-radius:14px;padding:12px 16px">
      <div style="position:absolute;right:-46px;top:-46px;width:110px;height:110px;border:16px solid ${COR.vermelho};border-radius:50%;opacity:.16"></div>
      <div style="position:relative">${selo(b.rotulo || 'Cai muito')}
      <div style="${TITULO};font-size:23px;line-height:1;color:${COR.navy};margin-top:9px">${rico(b.titulo)}</div>
      ${b.texto ? `<div style="margin-top:6px">${par(b.texto, 12.6)}</div>` : ''}
      ${b.itens ? `<div style="margin-top:7px;display:flex;flex-direction:column;gap:5px">${b.itens.map(x => `<div style="display:grid;grid-template-columns:12px 1fr;gap:8px;${TEXTO};font-size:12.4px;line-height:1.45;color:${COR.navy}"><span style="width:7px;height:7px;border-radius:50%;background:${COR.vermelho};margin-top:6px"></span><span>${rico(x)}</span></div>`).join('')}</div>` : ''}</div></div>`,

  macete: b => `<div style="position:relative;overflow:hidden;background:radial-gradient(120% 90% at 100% 0%,#1d3566 0%,${COR.navyFundo} 60%);border-radius:16px;padding:14px 18px;color:#fff">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">${selo('Macete', COR.azul)}<span style="${TEXTO};font-size:11.5px;font-weight:700;color:${COR.azulClaro}">${esc(b.titulo || '')}</span></div>
      <div style="${TITULO};font-size:${b.ts || 52}px;line-height:.9;letter-spacing:.02em;margin-top:10px;color:#fff">${esc(b.sigla)}</div>
      <div style="display:grid;grid-template-columns:repeat(${b.colunas || Math.min(b.itens.length, 3)},1fr);gap:8px 14px;margin-top:12px">${b.itens.map(([l, s]) => `<div style="display:flex;gap:9px;align-items:baseline;border-top:1px solid rgba(255,255,255,.2);padding-top:6px"><span style="${TITULO};font-size:22px;line-height:1;color:${COR.vermelho};min-width:${b.min || 26}px">${esc(l)}</span><span style="${TEXTO};font-size:12px;font-weight:600;line-height:1.35;color:#E4E8F0">${rico(s, COR.azul)}</span></div>`).join('')}</div>
      ${b.texto ? `<div style="margin-top:10px">${par(b.texto, 12, '#E4E8F0', COR.azul)}</div>` : ''}</div>`,

  pegadinha: b => `<div style="background:#fff;border:2px dashed ${COR.vermelho};border-radius:14px;padding:12px 16px">
      <div style="display:flex;align-items:center;gap:10px">${selo('Pegadinha FGV', COR.navy)}${b.titulo ? `<span style="${TITULO};font-size:20px;line-height:1;color:${COR.navy}">${rico(b.titulo)}</span>` : ''}</div>
      <div style="display:grid;grid-template-columns:22px 1fr;gap:8px;align-items:start;margin-top:10px">${icone(false)}<div><div style="${TEXTO};font-size:9.6px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${COR.vermelho}">A alternativa diz</div><p style="${TEXTO};font-size:12.8px;font-weight:600;line-height:1.45;color:${COR.navy};text-decoration:line-through;text-decoration-color:rgba(255,45,85,.55)">${rico(b.errado)}</p></div></div>
      <div style="display:grid;grid-template-columns:22px 1fr;gap:8px;align-items:start;margin-top:8px">${icone(true)}<div><div style="${TEXTO};font-size:9.6px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${COR.azul}">O certo é</div><p style="${TEXTO};font-size:12.8px;font-weight:700;line-height:1.45;color:${COR.navy}">${rico(b.certo)}</p></div></div>
      ${b.texto ? `<div style="margin-top:8px;padding-top:8px;border-top:1px solid ${LINHA}">${par(b.texto, 12, CINZA)}</div>` : ''}</div>`,

  etapas: b => b.horizontal
    ? `${tituloBloco(b.titulo)}<div style="display:grid;grid-template-columns:repeat(${b.etapas.length},1fr);gap:10px;position:relative">
        <div style="position:absolute;left:24px;right:24px;top:17px;height:3px;background:${COR.azul};opacity:.35"></div>
        ${b.etapas.map((e, i) => `<div style="position:relative"><div style="width:36px;height:36px;border-radius:50%;background:${i === b.etapas.length - 1 ? COR.vermelho : COR.azul};color:#fff;display:flex;align-items:center;justify-content:center;${TITULO};font-size:19px">${i + 1}</div>
          <div style="${TITULO};font-size:${b.etapas.length > 5 ? 15 : 17}px;line-height:1;color:${COR.navy};margin-top:8px;overflow-wrap:anywhere">${rico(e.nome)}</div>
          ${e.texto ? `<p style="${TEXTO};font-size:11.3px;line-height:1.42;color:${COR.navy};margin-top:4px">${rico(e.texto)}</p>` : ''}</div>`).join('')}</div>`
    : `${tituloBloco(b.titulo)}<div style="position:relative;padding-left:4px">${b.etapas.map((e, i) => `<div style="display:grid;grid-template-columns:36px 1fr;gap:12px;position:relative;padding-bottom:${i === b.etapas.length - 1 ? 0 : 10}px">
        ${i < b.etapas.length - 1 ? `<div style="position:absolute;left:17px;top:34px;bottom:0;width:3px;background:${COR.azul};opacity:.3"></div>` : ''}
        <div style="width:36px;height:36px;border-radius:50%;background:${i === b.etapas.length - 1 ? COR.vermelho : COR.azul};color:#fff;display:flex;align-items:center;justify-content:center;${TITULO};font-size:19px;position:relative">${i + 1}</div>
        <div style="padding-top:2px"><div style="${TITULO};font-size:18px;line-height:1;color:${COR.navy}">${rico(e.nome)}</div>${e.texto ? `<p style="${TEXTO};font-size:12.2px;line-height:1.45;color:${COR.navy};margin-top:3px">${rico(e.texto)}</p>` : ''}</div></div>`).join('')}</div>`,

  artigo: b => `<div style="display:grid;grid-template-columns:1.15fr 1fr;border-radius:14px;overflow:hidden;border:1.5px solid ${LINHA}">
      <div style="background:#fff;padding:14px 16px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">${kicker('Lei seca', COR.navy)}${chip(b.fonte, AZUL_CLARO, COR.azul)}</div>
        <div style="margin-top:8px;border-left:3px solid ${COR.navy};padding-left:11px">${lista(b.literal).map((t, i) => `<p style="${TEXTO};font-size:11.8px;font-weight:500;font-style:italic;line-height:1.5;color:${COR.navy};${i ? 'margin-top:4px' : ''}">${rico(t)}</p>`).join('')}</div>
      </div>
      <div style="background:${COR.azul};padding:14px 16px;color:#fff">
        ${kicker('Traduzindo', COR.off)}
        <div style="margin-top:8px">${par(b.traducao, 12.3, '#fff', COR.navyFundo)}</div>
      </div></div>`,

  versus: b => `${tituloBloco(b.titulo)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;position:relative">
      ${[b.a, b.b].map((l, k) => `<div style="background:#fff;border:1.5px solid ${LINHA};border-radius:14px;overflow:hidden">
        <div style="background:${k ? COR.navy : COR.azul};padding:10px 16px 10px ${k ? 26 : 16}px;${TITULO};font-size:22px;line-height:1;color:#fff">${rico(l.titulo, COR.vermelho)}</div>
        <div style="padding:10px 16px 12px ${k ? 26 : 16}px;display:flex;flex-direction:column;gap:6px">${l.itens.map(x => `<div style="display:grid;grid-template-columns:10px 1fr;gap:8px;${TEXTO};font-size:12px;line-height:1.42;color:${COR.navy}"><span style="width:6px;height:6px;border-radius:50%;background:${k ? COR.navy : COR.azul};margin-top:6px"></span><span>${rico(x)}</span></div>`).join('')}</div></div>`).join('')}
      <div style="position:absolute;left:50%;top:6px;transform:translateX(-50%);width:34px;height:34px;border-radius:50%;background:${COR.vermelho};border:3px solid ${COR.papel};color:#fff;display:flex;align-items:center;justify-content:center;${TITULO};font-size:15px">X</div></div>`,

  analogia: b => `<div style="display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;background:${COR.off};border:2px solid ${COR.azul};border-radius:14px;padding:12px 16px">
      <div style="${TITULO};font-size:19px;line-height:.95;color:${COR.azul};text-align:center;border-right:2px dashed ${COR.azul};padding-right:14px">${lista(b.rotulo || ['Na vida', 'real']).map(esc).join('<br>')}</div>
      <div>${par(b.texto, 12.6)}</div></div>`,

  lista: b => `${tituloBloco(b.titulo)}<div style="display:grid;grid-template-columns:${b.colunas === 1 ? '1fr' : '1fr 1fr'};gap:6px 16px">${b.itens.map(x => `<div style="display:grid;grid-template-columns:16px 1fr;gap:8px;${TEXTO};font-size:12.2px;line-height:1.42;color:${COR.navy}"><span style="width:13px;height:13px;border-radius:3px;border:2px solid ${COR.azul};margin-top:2px"></span><span>${rico(x)}</span></div>`).join('')}</div>`,

  novidade: b => `<div style="background:#fff;border:2px solid ${COR.navy};border-radius:14px;padding:12px 16px;position:relative;overflow:hidden">
      <div style="position:absolute;right:0;top:0;bottom:0;width:8px;background:repeating-linear-gradient(180deg,${COR.vermelho} 0 14px,${COR.azul} 14px 28px)"></div>
      <div style="display:flex;align-items:center;gap:10px">${selo(b.rotulo || 'Novidade', COR.vermelho)}${b.fonte ? chip(b.fonte, AZUL_CLARO, COR.azul) : ''}</div>
      <div style="${TITULO};font-size:23px;line-height:1;color:${COR.navy};margin-top:9px">${rico(b.titulo)}</div>
      ${b.texto ? `<div style="margin-top:6px">${par(b.texto, 12.5)}</div>` : ''}
      ${b.itens ? `<div style="margin-top:7px;display:flex;flex-direction:column;gap:5px">${b.itens.map(x => `<div style="display:grid;grid-template-columns:12px 1fr;gap:8px;${TEXTO};font-size:12.3px;line-height:1.45;color:${COR.navy}"><span style="width:7px;height:7px;background:${COR.azul};margin-top:6px"></span><span>${rico(x)}</span></div>`).join('')}</div>` : ''}</div>`,

  questao: (b, ctx) => `<div style="background:#fff;border:1.5px solid ${LINHA};border-radius:16px;overflow:hidden">
      <div style="display:flex;align-items:center;justify-content:space-between;background:${COR.off};border-bottom:1.5px solid ${LINHA};padding:9px 16px">
        <span style="display:flex;align-items:center;gap:10px"><span style="${TITULO};font-size:24px;line-height:1;color:${COR.azul}">Questão ${dois(ctx.q)}</span>${chip('estilo FGV · autoral', COR.navy, '#fff')}</span>
        <span style="${TEXTO};font-size:10.5px;font-weight:700;color:${CINZA}">${esc(b.tema || '')}</span></div>
      <div style="padding:12px 16px 14px">
        ${par(b.enunciado, 12.6)}
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">${b.alternativas.map((a, i) => { const l = 'ABCD'[i], ok = l === b.gabarito; return `<div style="display:grid;grid-template-columns:26px 1fr;gap:9px;align-items:start"><span style="width:24px;height:24px;border-radius:50%;border:2px solid ${ok ? COR.azul : '#B8C0CF'};background:${ok ? COR.azul : '#fff'};color:${ok ? '#fff' : COR.navy};display:flex;align-items:center;justify-content:center;${TEXTO};font-size:11.5px;font-weight:800">${l}</span><span style="${TEXTO};font-size:12.2px;line-height:1.45;color:${COR.navy};padding-top:3px;${ok ? 'font-weight:700' : 'font-weight:500'}">${rico(a)}</span></div>`; }).join('')}</div>
        <div style="margin-top:11px;display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:start;background:${AZUL_CLARO};border-radius:10px;padding:10px 14px">
          <div style="text-align:center"><div style="${TEXTO};font-size:9px;font-weight:800;letter-spacing:.14em;color:${COR.azul}">GABARITO</div><div style="${TITULO};font-size:34px;line-height:.9;color:${COR.azul}">${esc(b.gabarito)}</div></div>
          <div>${par(b.comentario, 12)}</div></div>
      </div></div>`,

  duas: (b, ctx) => `<div style="display:grid;grid-template-columns:${b.larguras ? b.larguras.map(x => x + 'fr').join(' ') : '1fr 1fr'};gap:12px;align-items:stretch">${b.blocos.map(x => `<div style="display:flex;flex-direction:column">${B[x.t](x, ctx)}</div>`).join('')}</div>`,
};

// ---------- páginas fixas ----------
function contar(p) {
  const todos = p.temas.flatMap(t => t.blocos.flatMap(b => b.t === 'duas' ? b.blocos : [b]));
  const n = t => todos.filter(b => b.t === t).length;
  return { temas: p.temas.length, tabelas: n('tabela') + n('versus'), pegadinhas: n('pegadinha'), macetes: n('macete'), questoes: n('questao'), cai: n('cai') };
}

function capa(p) {
  const c = p.capa, k = contar(p);
  const num = (n, rot) => `<div style="flex:1;border-top:3px solid rgba(255,255,255,.35);padding-top:14px">
      <div style="${TITULO};font-size:60px;line-height:.9;color:#fff">${n}</div>
      <div style="${TEXTO};font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${COR.off};margin-top:6px">${rot}</div></div>`;
  const nums = c.numeros || [[k.temas, 'temas'], [k.tabelas, 'tabelas'], [k.pegadinhas, 'pegadinhas'], [k.questoes, 'questões']];
  return `<section class="pagina" style="background:${gradAzul}">
    ${anel(480, -180, 460, 52)}
    <div style="position:absolute;left:${M}px;top:70px;${TEXTO};font-size:15px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#fff;background:${COR.navyFundo};padding:9px 16px;border-radius:6px;z-index:3">${esc(c.rotulo)}</div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:${c.topo || 250}px;z-index:3">
      <div style="${TITULO};font-size:${c.ts || 130}px;line-height:.98;color:#fff">${linhas(c.titulo, COR.navyFundo)}</div>
      <p style="${TEXTO};font-size:22px;font-weight:700;line-height:1.35;color:#fff;margin-top:28px;max-width:600px">${esc(c.sub)}</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:22px;max-width:640px">${(c.selos || ['tabelas', 'cai muito', 'macetes', 'pegadinhas FGV', 'lei seca traduzida', 'questões comentadas']).map(s => `<span style="${TEXTO};font-size:12px;font-weight:700;letter-spacing:.06em;color:#fff;border:1.5px solid rgba(255,255,255,.5);border-radius:999px;padding:6px 13px">${esc(s)}</span>`).join('')}</div>
    </div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:165px;display:flex;gap:26px;z-index:3">${nums.map(([n, r]) => num(n, esc(r))).join('')}</div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:56px;display:flex;justify-content:space-between;align-items:flex-end;z-index:3">
      <span style="${TITULO};font-size:46px;line-height:1;color:#fff;text-transform:none">${esc(c.autor || 'Prof. Líbero Filho')}</span>
      <span style="${TEXTO};font-size:15px;font-weight:700;letter-spacing:.08em;color:${COR.off}">${PERFIL}</span>
    </div>
    ${textura(true)}
  </section>`;
}

// Mapa do resumo: uma linha por tema (nome, rótulo de incidência e página) com os subtítulos embaixo, todos com link.
function mapa(p) {
  const item = (t, i) => `<div style="break-inside:avoid;margin-bottom:12px">
    <a href="#t-${t.id}" style="text-decoration:none;display:grid;grid-template-columns:38px 1fr 40px;gap:8px;align-items:baseline;border-bottom:2.5px solid ${COR.azul};padding-bottom:5px">
      <span style="${TITULO};font-size:26px;line-height:.9;color:transparent;-webkit-text-stroke:1.3px ${COR.azul}">${dois(i + 1)}</span>
      <span><span style="${TITULO};font-size:20px;line-height:1;color:${COR.azul}">${esc(t.nome)}</span>${t.rotulo ? `<span style="display:block;margin-top:3px;${TEXTO};font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${COR.vermelho}">${esc(t.rotulo)}</span>` : ''}</span>
      <span data-pag="t-${t.id}" style="${TEXTO};font-size:11px;font-weight:800;color:${COR.azul};text-align:right"></span></a>
    ${t.blocos.filter(b => b.t === 'sub').map((b, j) => `<a href="#t-${t.id}-${j + 1}" style="text-decoration:none;display:grid;grid-template-columns:38px 1fr 40px;gap:8px;align-items:baseline;padding:3px 0;border-bottom:1px dashed #C9CFDB">
      <span style="${TEXTO};font-size:10px;font-weight:800;color:${COR.vermelho}">${i + 1}.${j + 1}</span>
      <span style="${TEXTO};font-size:11.2px;font-weight:600;line-height:1.3;color:${COR.navy}">${esc(b.titulo.replace(/\*\*|\[\[|\]\]/g, ''))}</span>
      <span data-pag="t-${t.id}-${j + 1}" style="${TEXTO};font-size:10px;font-weight:700;color:${CINZA};text-align:right"></span></a>`).join('')}
  </div>`;
  const leg = [['Cai muito', COR.vermelho, '#fff'], ['Macete', COR.azul, '#fff'], ['Pegadinha FGV', COR.navy, '#fff'], ['Novidade', COR.vermelho, '#fff']];
  return `<section class="pagina" style="background:${COR.off}">
    ${anel(650, 960, 280, 36)}
    <div style="position:absolute;left:${M}px;right:${M}px;top:60px;z-index:3">
      <div style="${TEXTO};font-size:13px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${COR.azul}">Mapa do resumo</div>
      <div style="${TITULO};font-size:64px;line-height:1.04;color:${COR.azul};margin-top:6px">${linhas(p.mapaTitulo || ['O que [[cai]]'], COR.azul)}</div>
      <p style="${TEXTO};font-size:13.5px;line-height:1.45;color:${COR.navy};margin-top:10px;max-width:620px">${rico(p.mapaTexto || '')}</p>
      <div style="column-count:2;column-gap:28px;margin-top:20px">${p.temas.map(item).join('')}</div>
      <div style="margin-top:8px;border:2px dashed #C9CFDB;border-radius:14px;padding:11px 14px;background:#fff;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;${TEXTO};font-size:11.5px;line-height:1.4;color:${COR.navy}">
        <b style="font-weight:800">Como ler:</b>${leg.map(([t, bg, c]) => selo(t, bg, c)).join('')}<span>${esc(p.comoLer || 'Lei seca vem com a tradução ao lado; as questões são autorais, no estilo FGV, com gabarito comentado.')}</span></div>
    </div>
    <div class="rodape"></div>
    ${textura(false)}
  </section>`;
}

function abertura(t, i) {
  return `<div class="bloco" data-sec="${esc(t.nome)}" data-alvo="t-${t.id}" data-nova="1" data-junto="1" style="margin-bottom:16px">
    <div id="t-${t.id}" style="position:relative;overflow:hidden;background:${gradAzul};border-radius:18px;padding:20px 28px 18px;color:#fff">
      <div style="position:absolute;right:-110px;top:-120px;width:230px;height:230px;border:34px solid ${COR.vermelho};border-radius:50%"></div>
      <div style="position:relative;display:flex;align-items:flex-end;gap:18px">
        <span style="${TITULO};font-size:84px;line-height:.8;color:transparent;-webkit-text-stroke:2px rgba(255,255,255,.6)">${dois(i + 1)}</span>
        <span style="${TITULO};font-size:${t.ts || 44}px;line-height:1;max-width:480px">${esc(t.nome)}</span>
      </div>
      <p style="position:relative;${TEXTO};font-size:13.5px;line-height:1.45;color:${COR.off};margin-top:12px;max-width:580px">${rico(t.descricao, COR.navyFundo)}</p>
      ${t.rotulo ? `<div style="position:relative;display:flex;gap:8px;margin-top:12px">${selo(t.rotulo, '#fff', COR.vermelho)}${t.base ? chip(t.base, COR.navyFundo, '#fff') : ''}</div>` : ''}
    </div>
  </div>`;
}

function cta(c) {
  return `<section class="pagina" style="background:${gradAzul}">
    ${anel(-180, 760, 420, 50)}
    <div style="position:absolute;left:${M}px;right:${M}px;top:50%;transform:translateY(-55%);text-align:center;z-index:3">
      <div style="${TITULO};font-size:${c.ts || 124}px;line-height:.95;color:#fff">${linhas(c.titulo, COR.navyFundo)}</div>
      <p style="${TEXTO};font-size:20px;font-weight:500;line-height:1.45;color:${COR.off};margin:28px auto 0;max-width:540px">${rico(c.texto, COR.navyFundo)}</p>
      ${c.passos ? `<div style="display:flex;flex-direction:column;gap:9px;margin:28px auto 0;max-width:520px;text-align:left">${c.passos.map((s, i) => `<div style="display:grid;grid-template-columns:34px 1fr;gap:12px;align-items:center;background:rgba(255,255,255,.1);border:1.5px solid rgba(255,255,255,.25);border-radius:12px;padding:9px 14px"><span style="${TITULO};font-size:26px;line-height:1;color:#fff">${i + 1}</span><span style="${TEXTO};font-size:14px;font-weight:600;line-height:1.4;color:#fff">${rico(s, COR.navyFundo)}</span></div>`).join('')}</div>` : ''}
      <div style="display:inline-block;margin-top:36px;background:#fff;color:${COR.azul};border-radius:999px;padding:14px 34px;${TITULO};font-size:40px;line-height:1;text-transform:none">${esc(c.botao || 'Seguir ' + PERFIL)}</div>
    </div>
    ${textura(true)}
  </section>`;
}

export function renderResumo(p) {
  const avisos = [];
  let q = 0;
  const blocos = p.temas.map((t, i) => {
    let s = 0;
    return abertura(t, i) + t.blocos.map(b => {
      if (!B[b.t]) { avisos.push(`bloco desconhecido "${b.t}" em ${t.id}`); return ''; }
      const ctx = { num: '', alvo: '', q: 0 };
      let attrs = `data-sec="${esc(t.nome)}"`;
      if (b.t === 'sub') { s++; ctx.num = `${i + 1}.${s}`; ctx.alvo = `t-${t.id}-${s}`; attrs += ` data-alvo="${ctx.alvo}" data-junto="1"`; }
      if (b.t === 'questao') ctx.q = ++q;
      if (b.t === 'duas') b.blocos.forEach(x => { if (x.t === 'questao') ctx.q = ++q; });
      if (b.t === 'tabela') attrs += ' data-divide="1"';
      const mb = b.t === 'sub' ? 9 : 12;
      return `<div class="bloco" ${attrs} style="margin-bottom:${mb}px">${B[b.t](b, ctx)}</div>`;
    }).join('');
  }).join('');

  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet">
<style>@page{size:210mm 297mm;margin:0}*{box-sizing:border-box}body{margin:0;${TEXTO};-webkit-font-smoothing:antialiased;-webkit-print-color-adjust:exact;print-color-adjust:exact}
p{margin:0}.pagina{position:relative;width:${W}px;height:${H}px;overflow:hidden;break-after:page}
#fluxo{position:absolute;left:-9999px;top:0;width:${W - 2 * M}px}</style></head><body>
${capa(p)}${mapa(p)}<div id="paginas"></div>${cta(p.cta)}
<div id="fluxo">${blocos}</div>
<script>
document.fonts.ready.then(() => {
  const TOPO = 96, BASE = ${H} - 74, ALT = BASE - TOPO, M = ${M}, azul = '${COR.azul}', navy = '${COR.navy}';
  const fila = [...document.querySelectorAll('#fluxo .bloco')];
  const paginas = document.getElementById('paginas');
  const aviso = s => { window.__avisos = (window.__avisos || []).concat(s); };
  let pag = null, corpo = null, usado = 0;
  const nova = () => {
    pag = document.createElement('section'); pag.className = 'pagina'; pag.style.background = '${COR.papel}';
    pag.innerHTML = '<div style="position:absolute;left:' + M + 'px;right:' + M + 'px;top:40px;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid ' + navy + ';padding-bottom:10px;font-size:10.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase"><span style="color:' + azul + '">${esc(p.cabecalho)}</span><span class="sec" style="color:' + navy + '"></span></div><div class="corpo" style="position:absolute;left:' + M + 'px;right:' + M + 'px;top:' + TOPO + 'px"></div><div class="rodape"></div>' + ${JSON.stringify(textura(false))};
    paginas.appendChild(pag); corpo = pag.querySelector('.corpo'); usado = 0;
  };
  const alt = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.height + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); };
  const por = b => { const sec = pag.querySelector('.sec'); if (!sec.textContent) sec.textContent = b.dataset.sec;
    const alvo = document.querySelectorAll('[data-pag="' + b.dataset.alvo + '"]'); alvo.forEach(a => { a.dataset.n = 2 + paginas.children.length; });
    corpo.appendChild(b); usado += alt(b); };
  // Divide uma tabela: deixa nesta página as linhas que cabem e devolve um bloco novo com o resto (cabeçalho repetido).
  const dividir = b => {
    corpo.appendChild(b);
    const nota = b.querySelector('.nota'); if (nota) nota.style.display = 'none';
    const tb = b.querySelector('tbody'), sobra = [];
    while (usado + alt(b) > ALT && tb.rows.length > 2) sobra.unshift(tb.removeChild(tb.lastElementChild));
    if (usado + alt(b) > ALT || sobra.length === 0 || tb.rows.length < 2) { sobra.forEach(r => tb.appendChild(r)); if (nota) nota.style.display = ''; corpo.removeChild(b); return null; }
    const resto = b.cloneNode(true); resto.removeAttribute('data-alvo');
    const rtb = resto.querySelector('tbody'); rtb.innerHTML = ''; sobra.forEach(r => rtb.appendChild(r));
    const t = resto.querySelector('.tit'); if (t) t.style.display = 'none';
    const c = resto.querySelector('.cont'); if (c) c.style.display = 'block';
    const rn = resto.querySelector('.nota'); if (rn) rn.style.display = '';
    corpo.removeChild(b);
    document.getElementById('fluxo').appendChild(resto);
    return resto;
  };
  nova();
  for (let i = 0; i < fila.length; i++) {
    const b = fila[i], prox = fila[i + 1];
    if (b.dataset.nova && usado > 0) nova();
    const h = alt(b);
    let hNec = h;
    if (b.dataset.junto && prox) hNec += prox.dataset.divide ? Math.min(alt(prox), 170) : alt(prox);
    if (usado > 0 && usado + hNec > ALT) {
      if (b.dataset.divide && ALT - usado > 170) { const r = dividir(b); if (r) { por(b); fila.splice(i + 1, 0, r); nova(); continue; } }
      nova();
    }
    por(b);
    if (usado > ALT + 2) aviso('bloco maior que a página: ' + (b.dataset.alvo || b.dataset.sec) + ' (' + Math.round(h) + 'px)');
  }
  const todas = [...document.querySelectorAll('.pagina')];
  todas.forEach((s, i) => { const r = s.querySelector('.rodape'); if (!r) return;
    r.outerHTML = '<div style="position:absolute;left:' + M + 'px;right:' + M + 'px;bottom:34px;display:flex;justify-content:space-between;font-size:11px;font-weight:700;letter-spacing:.08em;color:' + navy + '"><span>${PERFIL}</span><span style="font-family:\\'Big Shoulders Display\\';font-weight:900;font-size:16px;color:' + azul + '">' + String(i + 1).padStart(2, '0') + '</span></div>'; });
  document.querySelectorAll('[data-pag]').forEach(el => { el.textContent = 'p. ' + String(el.dataset.n || '').padStart(2, '0'); });
  document.getElementById('fluxo').remove();
  todas[todas.length - 1].style.breakAfter = 'auto';
  window.__pronto = true;
});
</script></body></html>`;
  return { html, avisos, largura: W, altura: H };
}
