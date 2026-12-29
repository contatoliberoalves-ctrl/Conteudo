// Molde "VDE Concursos" (Método VDE · Concursos, aulas do Prof. Líbero Filho): slides de AULA 1920×1080.
// Três estilos (campo "estilo" da aula), todos com páginas internas BRANCAS e só a capa/fechamento em cor:
//   edital  · barra lateral roxa com o número do slide e a seção, títulos grandes, caixas com filete à esquerda.
//   painel  · cabeçalho fino com a trilha (disciplina › aula › tópico), cartões lavanda, etiquetas de comando.
//   caderno · número grande do tópico, título em roxo, linhas finas e marca-texto amarelo, rodapé com o logo.
// Tom diretivo: cada slide pode ter "comando" (MEMORIZE, NA PROVA, CUIDADO…) e "naProva" (a frase que a banca cobra).
// Páginas internas dentro da moldura de sempre do VDE Concursos (assets/moldura.png: borda em degradê roxo, cartão branco e símbolo no canto).
// Gerado por ../libero-comum/render-base.mjs (data-fit encolhe o texto até caber e avisa se não couber).

const W = 1920, H = 1080;
const C = { roxo: '#4A1094', roxo2: '#6A1FC2', lilas: '#8B55D6', lav: '#F3EEFC', lav2: '#E6DCF8', amarelo: '#FFC93C', amarelo2: '#FFF3CC',
  tinta: '#17102B', cinza: '#5E5873', linha: '#E4E0EC', vermelho: '#D9304F' };
// Mesmo degradê do fundo da apresentação original do VDE Concursos (#5A009F → #936CDA).
const DEG = `linear-gradient(115deg,#5A009F 0%,#5A009F 34%,#6A1BB0 56%,#8149C7 80%,#936CDA 100%)`;
const F = "font-family:'Poppins','Noto Color Emoji',sans-serif";
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
// **negrito** (roxo) e [[marca-texto]] (fundo amarelo).
const rico = (s, escuro = false) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, `<b style="font-weight:800;color:${escuro ? '#fff' : C.roxo}">$1</b>`)
  .replace(/\[\[(.+?)\]\]/g, escuro ? `<span style="color:${C.amarelo}">$1</span>` : `<span style="background:linear-gradient(180deg,transparent 52%,${C.amarelo} 52%);padding:0">$1</span>`);
const linhas = (v, e) => lista(v).map(l => rico(l, e)).join('<br>');

let EST = 'edital', LOGO = {};
const COMANDOS = { 'MEMORIZE': C.roxo, 'NA PROVA': C.roxo2, 'CUIDADO': C.vermelho, 'ENTENDA': C.lilas, 'APLIQUE': '#1E7A5A', 'COMPARE': C.roxo2 };
const tag = (txt, cor = COMANDOS[txt] || C.roxo, s = 22) => `<span style="align-self:flex-start;width:max-content;display:inline-flex;align-items:center;gap:10px;background:${cor};color:#fff;${F};font-weight:800;font-size:${s}px;letter-spacing:.14em;text-transform:uppercase;padding:9px 18px;border-radius:${EST === 'painel' ? 999 : 6}px">${esc(txt)}</span>`;

const em = px => (px / 40) + 'em';
// ---------- Blocos de conteúdo (iguais nos 3 estilos, com pequenas variações) ----------
const seta = cor => `<svg viewBox="0 0 24 24" style="width:.95em;height:.95em;flex:none;margin-top:.12em" fill="none" stroke="${cor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const itens = (v, s = 40) => `<div style="display:flex;flex-direction:column;gap:${s * .6}px;font-size:${em(s)};line-height:1.32;color:${C.tinta}">${lista(v).map((t, i) => {
  const marca = EST === 'caderno' ? `<span style="flex:none;width:1.5em;${F};font-weight:800;color:${C.lilas}">${String(i + 1).padStart(2, '0')}</span>`
    : EST === 'painel' ? `<span style="flex:none;width:.5em;height:.5em;border-radius:50%;background:${C.roxo2};margin-top:.42em"></span>` : seta(C.roxo2);
  return `<div style="display:flex;gap:22px;align-items:flex-start">${marca}<div>${rico(t)}</div></div>`;
}).join('')}</div>`;
const caixa = (rot, txt, tipo = 'conceito', s = 36) => {
  const cor = tipo === 'atencao' ? C.vermelho : tipo === 'exemplo' ? '#1E7A5A' : C.roxo;
  const fundo = tipo === 'atencao' ? '#FDECEF' : tipo === 'exemplo' ? '#EAF6F0' : C.lav;
  const r = EST === 'painel' ? 24 : EST === 'caderno' ? 0 : 8;
  const borda = EST === 'caderno' ? `border-top:4px solid ${cor};background:#fff;box-shadow:0 0 0 2px ${C.linha} inset` : `border-left:10px solid ${cor};background:${fundo}`;
  return `<div style="${borda};border-radius:${r}px;padding:30px 38px">
    <div style="${F};font-weight:800;font-size:${em(22)};letter-spacing:.16em;text-transform:uppercase;color:${cor};margin-bottom:12px">${tipo === 'atencao' ? '⚠ ' : ''}${esc(rot)}</div>
    <div style="font-size:${em(s)};line-height:1.38;color:${C.tinta}">${linhas(txt)}</div></div>`;
};
const naProva = s => s.naProva ? `<div style="font-size:40px"><div style="display:flex;align-items:center;gap:24px;background:${EST === 'caderno' ? C.amarelo2 : C.tinta};color:${EST === 'caderno' ? C.tinta : '#fff'};border-radius:${EST === 'painel' ? 20 : 8}px;padding:26px 36px;font-size:${em(38)};line-height:1.3">
    <span style="flex:none;${F};font-weight:800;font-size:${em(24)};letter-spacing:.16em;background:${C.amarelo};color:${C.tinta};padding:10px 18px;border-radius:6px">NA PROVA</span><div>${rico(s.naProva, EST !== 'caderno')}</div></div></div>` : '';

const TIPOS = {
  // Tópicos: lista de afirmações diretas + caixa opcional (conceito/atenção/exemplo).
  topicos: s => `<div style="display:grid;grid-template-columns:${s.caixa ? '1.15fr 1fr' : '1fr'};gap:60px;align-items:start">
      ${itens(s.itens, 48)}${s.caixa ? caixa(s.caixa.rotulo || 'Conceito', s.caixa.texto, s.caixa.tipo, 40) : ''}</div>`,
  // Conceito: definição em destaque + exemplo + regra.
  conceito: s => `<div style="display:flex;flex-direction:column;gap:34px">
      <div style="font-size:${em(62)};line-height:1.22;${F};font-weight:600;color:${C.tinta};max-width:1500px">${linhas(s.definicao)}</div>
      <div style="display:grid;grid-template-columns:${s.exemplo && s.itens ? '1fr 1fr' : '1fr'};gap:50px;align-items:start">
        ${s.itens ? itens(s.itens, 44) : ''}${s.exemplo ? caixa('Exemplo', s.exemplo, 'exemplo', 38) : ''}</div></div>`,
  // Comparação: duas colunas lado a lado (A × B) + atenção.
  comparacao: s => {
    const col = (c, i) => {
      const topo = i ? C.amarelo : C.roxo, cor = i ? C.tinta : '#fff';
      const r = EST === 'painel' ? 24 : EST === 'caderno' ? 0 : 10;
      return `<div style="border:2px solid ${C.linha};border-radius:${r}px;overflow:hidden;background:#fff">
        <div style="background:${topo};color:${cor};${F};font-weight:800;font-size:${em(50)};padding:26px 40px">${esc(c.titulo)}</div>
        <div style="padding:40px 40px">${itens(c.itens, 46)}</div></div>`;
    };
    return `<div style="display:flex;flex-direction:column;gap:34px">
      <div style="display:grid;grid-template-columns:1fr 90px 1fr;align-items:stretch">${col(s.colunas[0], 0)}
        <div style="display:flex;align-items:center;justify-content:center;${F};font-weight:800;font-size:${em(56)};color:${C.lilas}">${esc(s.sinal || '×')}</div>${col(s.colunas[1], 1)}</div>
      ${s.atencao ? caixa('Atenção', s.atencao, 'atencao', 40) : ''}</div>`;
  },
  // Fluxo: etapas numeradas com seta + o que cada uma significa.
  fluxo: s => {
    const et = lista(s.etapas);
    return `<div style="display:flex;flex-direction:column;gap:40px">
      <div style="display:grid;grid-template-columns:repeat(${et.length},1fr);gap:28px">${et.map((e, i) => `
        <div style="position:relative;background:${i === et.length - 1 ? C.roxo : C.lav};color:${i === et.length - 1 ? '#fff' : C.tinta};border-radius:${EST === 'painel' ? 24 : EST === 'caderno' ? 0 : 10}px;padding:44px 40px;min-height:330px;${EST === 'caderno' ? `border-top:6px solid ${C.roxo}` : ''}">
          <div style="${F};font-weight:800;font-size:${em(24)};letter-spacing:.16em;color:${i === et.length - 1 ? C.amarelo : C.lilas}">ETAPA ${i + 1}</div>
          <div style="${F};font-weight:800;font-size:${em(60)};margin:10px 0 16px">${esc(e.nome)}</div>
          <div style="font-size:${em(40)};line-height:1.32">${rico(e.texto, i === et.length - 1)}</div>
          ${i < et.length - 1 ? `<div style="position:absolute;right:-30px;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;background:#fff;border:3px solid ${C.roxo2};display:flex;align-items:center;justify-content:center;z-index:2;font-size:${em(28)};color:${C.roxo2}">${seta(C.roxo2)}</div>` : ''}
        </div>`).join('')}</div>
      ${s.itens ? itens(s.itens, 44) : ''}</div>`;
  },
  // Tabela: cabeçalho roxo, primeira coluna em destaque.
  tabela: s => {
    const [cab, ...rows] = s.linhas;
    const r = EST === 'painel' ? 20 : EST === 'caderno' ? 0 : 10;
    return `<div style="border-radius:${r}px;overflow:hidden;border:2px solid ${C.linha}">
      <table style="width:100%;border-collapse:collapse;font-size:${em(EST === 'caderno' ? 34 : 38)};line-height:1.25;color:${C.tinta}">
        <tr>${cab.map(c => `<th style="background:${C.roxo};color:#fff;${F};font-weight:800;text-align:left;padding:26px 34px;font-size:${em(32)};letter-spacing:.04em">${esc(c)}</th>`).join('')}</tr>
        ${rows.map((l, i) => `<tr style="background:${i % 2 ? C.lav : '#fff'}">${l.map((c, j) => `<td style="padding:${EST === 'caderno' ? 15 : 24}px 30px;border-top:1px solid ${C.linha};${j === 0 ? `${F};font-weight:800;color:${C.roxo};width:24%` : ''}">${rico(c)}</td>`).join('')}</tr>`).join('')}
      </table></div>${s.atencao ? `<div style="margin-top:30px">${caixa('Atenção', s.atencao, 'atencao', 38)}</div>` : ''}`;
  },
};

// ---------- Moldura de cada estilo ----------
const titulo = (s, size) => `<div data-fit="titulo" data-min="44" style="${F};font-weight:800;font-size:${size}px;line-height:1.04;letter-spacing:-.025em;color:${EST === 'caderno' ? C.roxo : C.tinta};max-height:${size * 2.2}px;overflow:hidden">${linhas(s.titulo)}</div>`;
const comando = s => s.comando ? tag(s.comando) : '';

function interno(s, i, n, aula) {
  const corpo = `<div data-fit="corpo" data-min="20" style="font-size:40px;flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:30px">${(TIPOS[s.tipo] || TIPOS.topicos)(s)}</div>`;
  if (EST === 'edital') return `
    <div style="position:absolute;left:0;top:0;bottom:0;width:150px;background:${DEG};display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:50px 0">
      <div style="${F};font-weight:800;font-size:56px;color:#fff">${String(i).padStart(2, '0')}</div>
      <div style="writing-mode:vertical-rl;transform:rotate(180deg);${F};font-weight:700;font-size:22px;letter-spacing:.24em;text-transform:uppercase;color:rgba(255,255,255,.8)">${esc(s.secao || aula.disciplina || '')}</div>
      <img src="${LOGO.branco}" style="width:110px;transform:rotate(-90deg)">
    </div>
    <div style="position:absolute;left:230px;right:110px;top:80px;bottom:70px;display:flex;flex-direction:column;gap:36px">
      <div style="display:flex;flex-direction:column;gap:18px">${comando(s)}${titulo(s, 76)}<div style="width:120px;height:8px;background:${C.amarelo};border-radius:4px"></div></div>
      ${corpo}${naProva(s)}
    </div>`;
  if (EST === 'painel') return `
    <div style="position:absolute;left:0;right:0;top:0;height:96px;border-bottom:2px solid ${C.linha};display:flex;align-items:center;justify-content:space-between;padding:0 90px">
      <div style="display:flex;align-items:center;gap:16px;${F};font-weight:600;font-size:24px;color:${C.cinza}">
        <span style="color:${C.roxo};font-weight:800">${esc(aula.disciplina || '')}</span><span>›</span><span>${esc(aula.aula || '')}</span><span>›</span><span style="color:${C.tinta}">${esc(s.secao || '')}</span></div>
      <span style="width:120px"></span>
    </div>
    <div style="position:absolute;left:90px;right:90px;top:150px;bottom:90px;display:flex;flex-direction:column;gap:34px">
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:40px">${titulo(s, 72)}<div style="flex:none">${comando(s)}</div></div>
      ${corpo}${naProva(s)}
    </div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:12px;background:${C.lav2}"><div style="height:100%;width:${(i / n) * 100}%;background:${DEG}"></div></div>
    <div style="position:absolute;right:90px;bottom:30px;${F};font-weight:700;font-size:22px;color:${C.cinza}">${i} / ${n}</div>`;
  return `
    <div style="position:absolute;left:110px;top:70px;${F};font-weight:800;font-size:170px;line-height:.8;color:${C.lav2};letter-spacing:-.04em">${String(i).padStart(2, '0')}</div>
    <div style="position:absolute;left:110px;right:110px;top:110px;bottom:120px;display:flex;flex-direction:column;gap:32px">
      <div style="padding-left:230px;display:flex;flex-direction:column;gap:16px">
        <div style="display:flex;align-items:center;gap:20px">${comando(s)}<span style="${F};font-weight:700;font-size:22px;letter-spacing:.2em;text-transform:uppercase;color:${C.cinza}">${esc(s.secao || '')}</span></div>
        ${titulo(s, 72)}</div>
      <div style="height:2px;background:${C.linha}"></div>
      ${corpo}${naProva(s)}
    </div>
    <div style="position:absolute;left:110px;right:110px;bottom:44px;display:flex;align-items:center;justify-content:space-between;border-top:2px solid ${C.linha};padding-top:20px">
      <span style="${F};font-weight:700;font-size:22px;color:${C.cinza}">${esc(aula.professor || '')} · ${esc(aula.disciplina || '')}</span><img src="${LOGO.roxo}" style="height:44px"></div>`;
}

function capa(s, aula, fim = false) {
  const kick = esc(s.kicker || aula.disciplina || ''), tit = linhas(s.titulo, true);
  const prof = esc(s.professor || aula.professor || '');
  if (EST === 'edital') return `<div style="position:absolute;inset:0;background:${DEG}"></div>
    <div style="position:absolute;right:-180px;top:-180px;width:900px;height:900px;border-radius:50%;border:2px solid rgba(255,255,255,.16)"></div>
    <div style="position:absolute;right:-60px;top:-60px;width:660px;height:660px;border-radius:50%;border:2px solid rgba(255,255,255,.12)"></div>
    <img src="${LOGO.branco}" style="position:absolute;left:150px;top:110px;height:96px">
    <div style="position:absolute;left:150px;right:300px;bottom:150px;color:#fff">
      ${tag(kick, C.amarelo, 24).replace('color:#fff', `color:${C.tinta}`)}
      <div data-fit="capa" data-min="60" style="${F};font-weight:800;font-size:${fim ? 120 : 140}px;line-height:1;letter-spacing:-.03em;margin-top:34px;max-height:440px;overflow:hidden">${tit}</div>
      ${s.texto ? `<div style="font-size:38px;margin-top:28px;opacity:.9;max-width:1200px">${rico(s.texto, true)}</div>` : ''}
      <div style="display:flex;align-items:center;gap:22px;margin-top:44px;font-size:32px;${F};font-weight:700"><span style="width:60px;height:4px;background:${C.amarelo}"></span>${prof}${s.aulaNum ? `<span style="opacity:.6">·</span>${esc(s.aulaNum)}` : ''}</div>
    </div>`;
  if (EST === 'painel') return `<div style="position:absolute;inset:0;background:${DEG}"></div>
    <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.05) 2px,transparent 2px);background-size:80px 80px"></div>
    <div style="position:absolute;left:110px;right:110px;top:90px;display:flex;justify-content:space-between;align-items:center"><img src="${LOGO.branco}" style="height:84px">
      ${s.aulaNum ? `<span style="border:2px solid rgba(255,255,255,.4);color:#fff;border-radius:999px;padding:12px 28px;${F};font-weight:700;font-size:26px">${esc(s.aulaNum)}</span>` : ''}</div>
    <div style="position:absolute;left:110px;right:420px;top:330px;color:#fff">
      <div style="${F};font-weight:800;font-size:26px;letter-spacing:.22em;text-transform:uppercase;color:${C.amarelo}">${kick}</div>
      <div data-fit="capa" data-min="60" style="${F};font-weight:800;font-size:${fim ? 116 : 132}px;line-height:1.02;letter-spacing:-.03em;margin-top:24px;max-height:420px;overflow:hidden">${tit}</div>
      ${s.texto ? `<div style="font-size:36px;margin-top:26px;opacity:.85;max-width:1100px">${rico(s.texto, true)}</div>` : ''}
    </div>
    <div style="position:absolute;left:110px;right:110px;bottom:90px;display:flex;justify-content:space-between;align-items:center;border-top:2px solid rgba(255,255,255,.18);padding-top:30px;color:#fff;${F};font-weight:700;font-size:30px">
      <span>${prof}</span><span style="opacity:.6;font-size:24px;letter-spacing:.18em">MÉTODO VDE · CONCURSOS</span></div>`;
  return `<div style="position:absolute;inset:0;background:${DEG}"></div>
    <div style="position:absolute;right:90px;bottom:-60px;${F};font-weight:800;font-size:640px;line-height:1;color:transparent;-webkit-text-stroke:3px rgba(255,255,255,.18);letter-spacing:-.05em">${esc(s.numero || '01')}</div>
    <div style="position:absolute;left:0;top:0;bottom:0;width:24px;background:${C.amarelo}"></div>
    <div style="position:absolute;left:150px;top:120px;right:150px;display:flex;justify-content:space-between;align-items:center;color:#fff;${F};font-weight:700;font-size:26px;letter-spacing:.2em;text-transform:uppercase">
      <span>${kick}</span><img src="${LOGO.branco}" style="height:80px"></div>
    <div style="position:absolute;left:150px;right:700px;top:340px;color:#fff">
      <div data-fit="capa" data-min="60" style="${F};font-weight:800;font-size:${fim ? 112 : 128}px;line-height:1.02;letter-spacing:-.03em;max-height:420px;overflow:hidden">${tit}</div>
      ${s.texto ? `<div style="font-size:36px;margin-top:30px;opacity:.88">${rico(s.texto, true)}</div>` : ''}
    </div>
    <div style="position:absolute;left:150px;bottom:120px;color:#fff;${F};font-weight:700;font-size:32px"><div style="width:80px;height:6px;background:${C.amarelo};margin-bottom:20px"></div>${prof}${s.aulaNum ? ` · <span style="opacity:.7">${esc(s.aulaNum)}</span>` : ''}</div>`;
}

export function renderCarrossel(aula, ctx) {
  EST = ['edital', 'painel', 'caderno'].includes(aula.estilo) ? aula.estilo : 'edital';
  const base = new URL('./assets/', import.meta.url).href;
  LOGO = { branco: base + 'logo-branco.png', roxo: base + 'logo-roxo.png', moldura: base + 'moldura.png' };
  const slides = lista(aula.slides), avisos = [];
  if (!['edital', 'painel', 'caderno'].includes(aula.estilo)) avisos.push(`estilo "${aula.estilo}" não existe (edital, painel, caderno)`);
  slides.forEach((s, i) => { if (!['capa', 'fim'].includes(s.tipo) && !TIPOS[s.tipo]) avisos.push(`slide ${i + 1}: tipo "${s.tipo}" não existe (capa, fim, ${Object.keys(TIPOS).join(', ')})`); });
  const internos = slides.filter(s => !['capa', 'fim'].includes(s.tipo)).length;
  let k = 0;
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;${F};-webkit-font-smoothing:antialiased;color:${C.tinta}}section{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#fff}</style></head><body>
${slides.map((s, i) => `<section id="slide-${i + 1}">${s.tipo === 'capa' || s.tipo === 'fim' ? capa(s, aula, s.tipo === 'fim') : `<div style="position:absolute;inset:0;background:url(${LOGO.moldura}) center/cover"></div><div style="position:absolute;left:27px;top:33px;width:1866px;height:1014px;border-radius:60px;overflow:hidden">${interno(s, ++k, internos, aula)}</div>`}</section>`).join('\n')}
</body></html>`;
  return { html, total: slides.length, avisos, largura: W, altura: H };
}
