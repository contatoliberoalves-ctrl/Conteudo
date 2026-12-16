// Materiais em PDF A4 da It's Up to You (Anderson Menezes). Cada item de "paginas" do material é uma página fixa
// (794×1122). Tipos de página: capa (7 estilos), licao (cabeçalho da lição + seção + blocos), ficha (folha de apoio
// com nome/data/nota + blocos), flashcards, cacapalavras, passaporte, certificado, plano, caderno e as do manual.
// Marcação nos textos: **negrito**, [[marca-texto]], {{coral}}, ____ (lacuna para escrever).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { propostas, proposta, refino, FONTES_PROPOSTAS } from './propostas.mjs';
import { COR, FONTES, T, X, MAO, ESCOLA, AUTOR, esc, lista, cor, claro, simbolo, logo, pontos } from './identidade.mjs';

export const W = 794, H = 1122;
const M = 48;
const rico = s => esc(s).replace(/&lt;br&gt;/g, '<br>').replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:800">$1</b>')
  .replace(/\[\[(.+?)\]\]/g, `<span style="background:${COR.sol};padding:0 .18em;border-radius:.2em;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`)
  .replace(/\{\{(.+?)\}\}/g, `<b style="color:${COR.coral};font-weight:800">$1</b>`)
  .replace(/_{3,}/g, m => `<span style="display:inline-block;width:${m.length * 11}px;border-bottom:1.5px solid ${COR.tinta};height:.9em"></span>`);
const emoji = (e, px) => String(e).startsWith('il:') ? figura(e.slice(3), px * 1.3) : ilArq(String(e)) ? figura(String(e), px * 1.25, 'vertical-align:middle') : `<span style="font-family:'Noto Color Emoji',sans-serif;font-size:${px}px;line-height:1">${e}</span>`;
const tile = (e, s = 64, bg = '#fff', extra = '') => `<div style="width:${s}px;height:${s}px;border-radius:${s * .28}px;background:${bg};display:grid;place-items:center;flex:none;${extra}">${emoji(e, s * .56)}</div>`;
const kick = (t, c = COR.indigo, px = 10) => `<div style="${X};font-size:${px}px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:${c}">${esc(t)}</div>`;
const xp = (n, px = 12) => n ? `<div style="display:inline-flex;align-items:center;gap:5px;background:${COR.sol};color:${COR.tinta};border-radius:99px;padding:${px * .42}px ${px * .95}px;${T};font-weight:800;font-size:${px}px;white-space:nowrap;flex:none">★ +${n} XP</div>` : '';
const h3 = (t, c = COR.tinta, px = 17) => t ? `<div style="${T};font-weight:800;font-size:${px}px;line-height:1.1;color:${c};margin-bottom:9px">${rico(t)}</div>` : '';
const sub = t => t ? `<div style="${X};font-size:11.5px;font-weight:500;color:${COR.cinza};margin:-5px 0 9px">${rico(t)}</div>` : '';
const linhaEscrita = (alt = 26) => `<div style="height:${alt}px;border-bottom:1.3px solid ${COR.lavanda}"></div>`;
const letra = i => String.fromCharCode(97 + i);
// Fotos: arquivos de fotos/ (licença livre, crédito em fotos/creditos.json), embutidos na página.
const PASTA_FOTOS = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fotos');
const cacheFotos = {}, usadas = new Set();
const foto = nome => { usadas.add(nome); return cacheFotos[nome] ??= 'data:image/jpeg;base64,' + fs.readFileSync(path.join(PASTA_FOTOS, nome + '.jpg')).toString('base64'); };
// Ilustrações: ilustra/<nome>.webp (Fluent Emoji 3D, MIT). "il:lobster,fries,soda@coral" monta um painel com a 1ª figura maior.
const PASTA_IL = path.join(path.dirname(fileURLToPath(import.meta.url)), 'ilustra');
// Aceita o nome do arquivo (lobster) ou o próprio emoji (🦞): nesse caso procura pelo código unicode em ilustra/ e,
// se não achar, em ilustra/todos/ (o conjunto inteiro, fora do git), copiando o arquivo para ilustra/.
export const semFigura = new Set();
const arqs = {};
function ilArq(nome) {
  if (nome in arqs) return arqs[nome];
  let a = null;
  if (/^[\w-]+$/.test(nome)) { const f = path.join(PASTA_IL, nome + '.webp'); if (fs.existsSync(f)) a = f; }
  else if (/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(nome) && [...nome].length <= 8) {
    const cod = [...nome].map(ch => ch.codePointAt(0).toString(16)).join('-');
    for (const c of [cod, cod.replace(/-fe0f/g, '')]) {
      const f = path.join(PASTA_IL, c + '.webp'), t = path.join(PASTA_IL, 'todos', c + '.webp');
      if (fs.existsSync(f)) { a = f; break; }
      if (fs.existsSync(t)) { fs.copyFileSync(t, f); a = f; break; }
    }
    if (!a) semFigura.add(nome);
  }
  return arqs[nome] = a;
}
const il = nome => { const a = ilArq(nome); if (!a) throw new Error(`ilustração não encontrada: ${nome}`); return cacheFotos['il:' + nome] ??= 'data:image/webp;base64,' + fs.readFileSync(a).toString('base64'); };
const figura = (nome, px, extra = '') => `<img src="${il(nome)}" style="width:${px}px;height:${px}px;object-fit:contain;flex:none;${extra}">`;
const FUNDOS_IL = ['lilas', 'coral', 'menta', 'sol', 'indigo'];
function painel(spec, estilo, pos) {
  const dir = pos === 'direita';
  const [nomes, corNome] = spec.slice(3).split('@'), ns = nomes.split(',').map(s => s.trim());
  const c = cor(corNome || FUNDOS_IL[[...nomes].reduce((s, ch) => s + ch.charCodeAt(0), 0) % 4]), n = ns.length;
  const m = `min(74cqh, ${((dir ? 50 : 86) / (1 + .6 * (n - 1))).toFixed(1)}cqw)`;
  const ordem = ns.slice(1).filter((_, k) => k % 2 === 0).reverse().concat([ns[0]], ns.slice(1).filter((_, k) => k % 2 === 1));
  return `<div style="background:${c === COR.indigo ? COR.indigo : claro(c)};overflow:hidden;container-type:size;${estilo}"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:${dir ? 'flex-end;padding-right:7cqw' : 'center'}">
    <div style="position:absolute;left:${dir ? 72 : 50}%;top:54%;width:min(86cqh,70cqw);height:min(86cqh,70cqw);transform:translate(-50%,-50%);border-radius:50%;background:rgba(255,255,255,${c === COR.indigo ? .14 : .6})"></div>
    ${ordem.map((x, k) => { const g = x === ns[0] && k === ordem.indexOf(ns[0]); return `<img src="${il(x)}" style="position:relative;width:calc(${m} * ${g ? 1 : .62});height:calc(${m} * ${g ? 1 : .62});object-fit:contain;flex:none;margin:0 calc(${m} * -.03);align-self:${g ? 'center' : 'flex-end'};margin-bottom:${g ? 0 : '6cqh'};transform:rotate(${g ? 0 : k % 2 ? 7 : -7}deg)">`; }).join('')}</div></div>`;
}
const img = (nome, estilo = '', pos = 'center') => nome.startsWith('il:') ? painel(nome, /position:absolute/.test(estilo) ? estilo : 'position:relative;' + estilo, pos) : `<div style="background:${COR.lavanda} url(${foto(nome)}) ${pos}/cover no-repeat;${estilo}"></div>`;

// ---------- Blocos (páginas "licao" e "ficha") ----------
const BLOCOS = {
  texto: b => `${h3(b.titulo)}${lista(b.texto).map(t => `<p style="${X};font-size:${b.px || 13}px;line-height:1.55;color:${COR.tinta};margin:0 0 .6em">${rico(t)}</p>`).join('')}`,
  // Check-in do começo da aula: data, hora e o tempo lá fora para circular.
  checkin: b => `<div style="display:flex;align-items:center;gap:18px;background:#fff;border:1.5px solid ${COR.linha};border-radius:16px;padding:11px 18px">
    <div style="${MAO};font-size:23px;font-weight:700;color:${COR.coral};line-height:1;flex:none">${esc(b.titulo || "Let's check in!")}</div>
    ${['Date', 'Time'].map(r => `<div style="flex:1;display:flex;align-items:flex-end;gap:7px">${kick(r, COR.cinza, 9)}<div style="flex:1;border-bottom:1.3px solid ${COR.lavanda};height:16px"></div></div>`).join('')}
    <div style="display:flex;align-items:center;gap:7px;flex:none">${kick('Weather', COR.cinza, 9)}${['☀️', '⛅', '🌧️', '⛈️'].map(e => `<div style="width:30px;height:30px;border-radius:50%;border:1.3px dashed ${COR.lavanda};display:grid;place-items:center">${emoji(e, 16)}</div>`).join('')}</div></div>`,
  // "Ao fim desta lição você consegue…"
  objetivos: (b, c) => `<div style="background:${claro(c)};border-radius:16px;padding:14px 18px">${kick(b.titulo || 'By the end of this lesson, you can', c)}
    <div style="display:grid;grid-template-columns:repeat(${b.colunas || 2},1fr);gap:6px 18px;margin-top:9px">${lista(b.itens).map(t => `<div style="display:flex;gap:9px;align-items:flex-start;${X};font-size:12.5px;font-weight:600;line-height:1.35;color:${COR.tinta}"><span style="flex:none;width:15px;height:15px;border-radius:5px;border:1.8px solid ${c};margin-top:1px;background:#fff"></span><span>${rico(t)}</span></div>`).join('')}</div></div>`,
  // Foto em faixa, com legenda opcional por cima: {arquivo, alt, legenda, pos}.
  foto: (b, c) => `${h3(b.titulo)}<div style="position:relative">${img(b.arquivo, `height:${b.alt || 190}px;border-radius:20px`, b.pos)}${b.legenda ? `<div style="position:absolute;left:14px;bottom:14px;max-width:80%;background:#fff;border-radius:12px;padding:7px 13px;${T};font-weight:800;font-size:14px;color:${COR.tinta}">${rico(b.legenda)}</div>` : ''}${b.selo ? `<div style="position:absolute;right:14px;top:14px;background:${c};color:#fff;border-radius:99px;padding:5px 12px;${X};font-weight:800;font-size:10px;letter-spacing:.16em;text-transform:uppercase">${esc(b.selo)}</div>` : ''}</div>`,
  // Foto ao lado de outro bloco: {foto, largura (%), legenda, pos, inverte, bloco: {...}}.
  lado: (b, c) => `${h3(b.titulo)}${sub(b.sub)}<div style="display:flex;gap:16px;align-items:stretch;${b.inverte ? 'flex-direction:row-reverse' : ''}">
    <div style="flex:none;width:${b.largura || 36}%;position:relative;min-height:${b.alt || 150}px">${img(b.foto, 'position:absolute;inset:0;border-radius:20px', b.pos)}${b.legenda ? `<div style="position:absolute;left:10px;right:10px;bottom:10px;background:#fff;border-radius:11px;padding:6px 10px;${X};font-weight:700;font-size:11px;line-height:1.3;color:${COR.tinta}">${rico(b.legenda)}</div>` : ''}</div>
    <div style="flex:1;min-width:0">${BLOCOS[b.bloco.tipo](b.bloco, c)}</div></div>`,
  // "Look and talk": fotos com pergunta e linhas (ou frases prontas) embaixo: itens {f, q, linhas, frases, pos}.
  olhe: (b, c) => `${h3(b.titulo)}${sub(b.sub)}<div style="display:grid;grid-template-columns:repeat(${b.colunas || 3},1fr);gap:12px">${lista(b.itens).map((f, i) => `<div style="background:#fff;border:1.5px solid ${COR.linha};border-radius:18px;overflow:hidden;display:flex;flex-direction:column">
      <div style="position:relative">${img(f.f, `height:${b.alt || 120}px`, f.pos)}<div style="position:absolute;left:9px;top:9px;width:24px;height:24px;border-radius:50%;background:${c};color:#fff;${T};font-weight:800;font-size:12px;display:grid;place-items:center">${i + 1}</div></div>
      <div style="padding:9px 12px 11px">${f.q ? `<div style="${T};font-weight:700;font-size:12.5px;line-height:1.25;color:${COR.tinta}">${rico(f.q)}</div>` : ''}${lista(f.frases).map(t => `<div style="${X};font-size:11.5px;line-height:1.4;color:${COR.tinta};margin-top:4px">${rico(t)}</div>`).join('')}${Array.from({ length: f.linhas ?? (f.frases ? 0 : 2) }, () => linhaEscrita(22)).join('')}</div></div>`).join('')}</div>`,
  // Créditos das fotos usadas no material (exigidos pelas licenças CC BY / CC BY-SA).
  creditos: b => { if (!usadas.size) return `<div style="${X};font-size:8.5px;color:${COR.cinza}">Illustrations: Fluent Emoji by Microsoft (MIT License).</div>`; const cr = JSON.parse(fs.readFileSync(path.join(PASTA_FOTOS, 'creditos.json'), 'utf8'));
    return `${h3(b.titulo || 'Photo credits', COR.tinta, 13)}<div style="columns:2;column-gap:22px;${X};font-size:8.5px;line-height:1.45;color:${COR.cinza}">${[...usadas].sort().filter(n => cr[n]).map(n => `<div style="break-inside:avoid;margin-bottom:3px"><b style="color:${COR.tinta}">${esc(cr[n].rotulo || n)}</b> · ${esc(cr[n].autor)} · ${esc(cr[n].licenca)} · ${esc({ flickr: 'Flickr', rawpixel: 'rawpixel', stocksnap: 'StockSnap' }[cr[n].fonte] || cr[n].fonte)}</div>`).join('')}</div>`; },
  // Vocabulário com figura: {e (emoji), en, pt}; com foto: {f (arquivo de fotos/), en, pt}.
  figuras: (b, c) => lista(b.itens).some(f => f.f) ? `${h3(b.titulo)}${sub(b.sub)}<div style="display:grid;grid-template-columns:repeat(${b.colunas || 3},1fr);gap:11px">${lista(b.itens).map((f, i) => `<div style="background:#fff;border:1.5px solid ${COR.linha};border-radius:18px;overflow:hidden">
      <div style="position:relative">${img(f.f, `height:${b.alt || 118}px`, f.pos)}<div style="position:absolute;left:9px;top:9px;min-width:24px;height:24px;border-radius:99px;background:#fff;color:${c};${T};font-weight:800;font-size:12px;display:grid;place-items:center">${i + 1}</div></div>
      <div style="padding:8px 12px 10px;display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0"><div style="${T};font-weight:800;font-size:${b.px || 16}px;line-height:1.1;color:${COR.tinta}">${esc(f.en)}</div><div style="${X};font-size:10.5px;font-weight:500;color:${COR.cinza};margin-top:2px">${esc(f.pt || '')}</div></div><span style="width:16px;height:16px;border-radius:5px;border:1.5px solid ${COR.lavanda};flex:none"></span></div></div>`).join('')}</div>`
    : `${h3(b.titulo)}${sub(b.sub)}<div style="display:grid;grid-template-columns:repeat(${b.colunas || 3},1fr);gap:9px">${lista(b.itens).map((f, i) => `<div style="display:flex;align-items:center;gap:11px;background:#fff;border:1.5px solid ${COR.linha};border-radius:16px;padding:8px 11px">
      ${tile(f.e, b.s || 50, [COR.lilas, COR.coralClaro, COR.mentaClara, COR.solClaro][i % 4])}
      <div><div style="${T};font-weight:800;font-size:${b.px || 16}px;line-height:1.05;color:${COR.tinta}">${esc(f.en)}</div>${f.pt ? `<div style="${X};font-size:11px;font-weight:500;color:${COR.cinza};margin-top:3px">${esc(f.pt)}</div>` : ''}</div></div>`).join('')}</div>`,
  // Glossário em colunas: {en, pt}.
  glossario: (b, c) => `${h3(b.titulo)}${sub(b.sub)}<div style="columns:${b.colunas || 3};column-gap:22px">${lista(b.itens).map(g => `<div style="break-inside:avoid;display:flex;align-items:baseline;gap:7px;padding:5.5px 0;border-bottom:1px solid ${COR.linha}">
      <span style="${T};font-weight:700;font-size:13.5px;color:${COR.tinta}">${esc(g.en)}</span><span style="flex:1;border-bottom:1.5px dotted ${COR.lavanda};transform:translateY(-3px)"></span><span style="${X};font-size:11.5px;font-weight:500;color:${COR.cinza};text-align:right">${esc(g.pt)}</span></div>`).join('')}</div>`,
  // Verbos: {base, passado, pt}.
  verbos: (b, c) => `${h3(b.titulo)}${sub(b.sub)}<div style="border-radius:14px;overflow:hidden;border:1.5px solid ${COR.linha}">
    <div style="display:grid;grid-template-columns:1.1fr 1fr 1.5fr;background:${COR.tinta};color:#fff;${X};font-size:9.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase"><div style="padding:7px 14px">Base form</div><div style="padding:7px 14px">Past</div><div style="padding:7px 14px">Português</div></div>
    ${lista(b.itens).map((v, i) => `<div style="display:grid;grid-template-columns:1.1fr 1fr 1.5fr;background:${i % 2 ? COR.papel : '#fff'};align-items:center"><div style="padding:7px 14px;${T};font-weight:800;font-size:14px;color:${COR.tinta}">${rico(v.base)}</div><div style="padding:7px 14px;${T};font-weight:700;font-size:14px;color:${c}">${rico(v.passado)}</div><div style="padding:7px 14px;${X};font-size:12px;color:${COR.cinza}">${esc(v.pt)}</div></div>`).join('')}</div>`,
  // Expressões: {expr, pt, exemplo}.
  expressoes: (b, c) => `${h3(b.titulo)}<div style="display:grid;grid-template-columns:repeat(${b.colunas || 3},1fr);gap:11px">${lista(b.itens).map(x => `<div style="background:#fff;border:1.5px solid ${COR.linha};border-radius:16px;padding:13px 15px;position:relative">
      <div style="${T};font-weight:800;font-size:18px;line-height:1.05;color:${c}">${esc(x.expr)}</div>
      <div style="${MAO};font-size:17px;font-weight:600;color:${COR.cinza};line-height:1.1;margin:3px 0 8px">= ${esc(x.pt)}</div>
      <div style="${X};font-size:12px;line-height:1.45;color:${COR.tinta};border-left:3px solid ${claro(c)};padding-left:9px">${rico(x.exemplo)}</div></div>`).join('')}</div>`,
  // Treino oral em pares: [pergunta, resposta].
  drill: (b, c) => `${h3(b.titulo)}${sub(b.sub)}<div style="display:flex;flex-direction:column;gap:${b.gap ?? 5}px">${lista(b.itens).map((p, i) => `<div style="display:grid;grid-template-columns:26px 1fr 18px 1fr;align-items:center;gap:8px">
      <div style="${T};font-weight:800;font-size:11px;color:${c};text-align:right">${String(i + 1).padStart(2, '0')}</div>
      <div style="background:${claro(c)};border-radius:10px 10px 10px 3px;padding:5.5px 12px;${X};font-size:12.3px;font-weight:600;color:${COR.tinta}">${rico(p[0])}</div>
      <div style="${T};font-weight:800;color:${c};font-size:13px;text-align:center">→</div>
      <div style="background:#fff;border:1.3px solid ${COR.linha};border-radius:10px 10px 3px 10px;padding:4.5px 12px;${X};font-size:12.3px;font-weight:500;color:${COR.tinta}">${rico(p[1])}</div></div>`).join('')}</div>`,
  // Diálogo em balões: falas [{quem, texto}].
  dialogo: (b, c) => {
    const nomes = [...new Set(lista(b.falas).map(f => f.quem))];
    return `${h3(b.titulo)}${sub(b.sub)}<div style="${b.colunas ? `display:grid;grid-template-columns:repeat(${b.colunas},1fr);gap:${b.gap ?? 8}px 16px` : `display:flex;flex-direction:column;gap:${b.gap ?? 8}px`}">${lista(b.falas).map(f => {
      const d = nomes.indexOf(f.quem) % 2 === 1, cf = d ? COR.coral : c;
      return `<div style="display:flex;gap:10px;align-items:flex-start;${d && !b.colunas ? 'flex-direction:row-reverse' : ''}">
        <div style="flex:none;width:34px;height:34px;border-radius:50%;background:${cf};color:#fff;${T};font-weight:800;font-size:15px;display:grid;place-items:center">${esc(f.quem[0])}</div>
        <div style="${b.colunas ? 'flex:1' : `max-width:${b.larg || 78}%`};background:${d ? '#fff' : claro(c)};${d ? `border:1.3px solid ${COR.linha};` : ''}border-radius:${d ? '14px 4px 14px 14px' : '4px 14px 14px 14px'};padding:8px 14px">
          <div style="${X};font-size:9px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${cf};margin-bottom:2px">${esc(f.quem)}</div>
          <div style="${X};font-size:${b.px || 13}px;font-weight:500;line-height:1.45;color:${COR.tinta}">${rico(f.texto)}</div></div></div>`;
    }).join('')}</div>`;
  },
  // Caixa de troca: grupos [{rotulo, opcoes}] para refazer o diálogo.
  troca: (b, c) => `<div style="border:1.6px dashed ${c};border-radius:16px;padding:12px 16px">
    <div style="${MAO};font-size:21px;font-weight:700;color:${c};line-height:1;margin-bottom:9px">${esc(b.titulo || 'Now swap the words and try again!')}</div>
    <div style="display:grid;grid-template-columns:repeat(${lista(b.grupos).length},1fr);gap:14px">${lista(b.grupos).map(g => `<div>${kick(g.rotulo, COR.cinza, 9)}<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">${lista(g.opcoes).map(o => `<span style="background:${claro(c)};border-radius:8px;padding:3.5px 9px;${X};font-size:11.5px;font-weight:600;color:${COR.tinta}">${esc(o)}</span>`).join('')}</div></div>`).join('')}</div></div>`,
  // Perguntas de conversa em cartões numerados.
  conversa: (b, c) => `${h3(b.titulo)}${sub(b.sub)}<div style="display:grid;grid-template-columns:repeat(${b.colunas || 3},1fr);gap:10px">${lista(b.itens).map((q, i) => {
    const cc = [COR.indigo, COR.coral, COR.menta][i % 3];
    return `<div style="background:#fff;border:1.5px solid ${COR.linha};border-radius:16px;padding:11px 13px;min-height:${b.alt || 86}px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">
      <div style="display:flex;justify-content:space-between;align-items:center"><span style="${T};font-weight:900;font-size:20px;line-height:1;color:${cc}">${String(i + 1).padStart(2, '0')}</span><span style="width:16px;height:16px;border-radius:50%;border:1.6px solid ${COR.lavanda}"></span></div>
      <div style="${X};font-size:12.6px;font-weight:600;line-height:1.35;color:${COR.tinta}">${rico(q)}</div></div>`;
  }).join('')}</div>`,
  // Gramática em colunas: {termo, pt, cor, usos[], exemplos[{en, pt}]}.
  gramatica: b => `<div style="display:grid;grid-template-columns:repeat(${lista(b.itens).length},1fr);gap:12px">${lista(b.itens).map(g => {
    const cg = cor(g.cor);
    return `<div style="background:#fff;border-radius:18px;overflow:hidden;border:1.5px solid ${COR.linha};display:flex;flex-direction:column">
      <div style="background:${cg};color:${cg === COR.sol ? COR.tinta : '#fff'};padding:12px 16px 11px"><div style="${T};font-weight:900;font-size:36px;line-height:.95;letter-spacing:-.01em">${esc(g.termo)}</div><div style="${X};font-size:11px;font-weight:600;opacity:.92;margin-top:5px;line-height:1.3">${esc(g.pt)}</div></div>
      <div style="padding:12px 15px 13px;flex:1">${lista(g.usos).map(u => `<div style="display:flex;gap:7px;${X};font-size:11.8px;line-height:1.4;color:${COR.tinta};margin-bottom:5px"><span style="color:${cg};font-weight:900;flex:none">•</span><span>${rico(u)}</span></div>`).join('')}
        <div style="margin-top:9px;display:flex;flex-direction:column;gap:7px">${lista(g.exemplos).map(e => `<div style="background:${claro(cg)};border-radius:10px;padding:6.5px 10px"><div style="${X};font-size:12.2px;font-weight:700;color:${COR.tinta};line-height:1.3">${rico(e.en)}</div><div style="${X};font-size:10.5px;color:${COR.cinza};line-height:1.3;margin-top:1px">${esc(e.pt)}</div></div>`).join('')}</div></div></div>`;
  }).join('')}</div>`,
  // Caminho de decisão: passos [{se, use, cor}].
  fluxo: b => `${h3(b.titulo)}<div style="display:grid;grid-template-columns:repeat(${lista(b.itens).length},1fr);gap:9px">${lista(b.itens).map(p => `<div style="text-align:center"><div style="background:${COR.papel};border:1.5px solid ${COR.linha};border-radius:12px;padding:8px 8px;${X};font-size:11.3px;font-weight:600;line-height:1.3;color:${COR.tinta};height:46px;display:grid;place-items:center">${rico(p.se)}</div>
      <div style="${T};font-weight:900;color:${cor(p.cor)};font-size:14px;line-height:1.1;margin:2px 0">↓</div><div style="background:${cor(p.cor)};color:#fff;border-radius:99px;padding:5px 0;${T};font-weight:800;font-size:13.5px;letter-spacing:.04em">${esc(p.use)}</div></div>`).join('')}</div>`,
  // Dica (menta) e alerta (coral), com título à mão.
  dica: b => caixa(b, COR.menta, b.titulo || 'Tip!', '💡'),
  alerta: b => caixa(b, COR.coral, b.titulo || 'Watch out!', '⚠️'),
  // Exercício: comando, banco de palavras, itens (com ____) e linhas para responder.
  exercicio: (b, c) => `<div><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span style="flex:none;background:${c};color:#fff;border-radius:9px;min-width:26px;height:26px;padding:0 7px;box-sizing:border-box;display:grid;place-items:center;${T};font-weight:900;font-size:14px">${esc(b.letra || '')}</span>
      <div style="flex:1"><div style="${T};font-weight:800;font-size:15.5px;line-height:1.1;color:${COR.tinta}">${rico(b.comando)}</div>${b.pt ? `<div style="${X};font-size:10.8px;color:${COR.cinza};margin-top:1px">${esc(b.pt)}</div>` : ''}</div>${xp(b.xp, 10.5)}</div>
    ${b.banco ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin:0 0 9px 36px">${lista(b.banco).map(w => `<span style="border:1.5px solid ${c};border-radius:8px;padding:2.5px 10px;${T};font-weight:800;font-size:11.5px;letter-spacing:.06em;color:${c};text-transform:uppercase">${esc(w)}</span>`).join('')}</div>` : ''}
    <div style="display:grid;grid-template-columns:repeat(${b.colunas || 1},1fr);gap:${b.gap ?? 5}px 26px;margin-left:36px">${lista(b.itens).map((it, i) => `<div><div style="display:flex;gap:7px;${X};font-size:12.6px;font-weight:500;line-height:1.5;color:${COR.tinta}"><b style="font-weight:800;color:${c};flex:none">${letra(i)}.</b><span>${rico(it)}</span></div>${Array.from({ length: b.linhas ?? 0 }, (_, k) => b.duplas ? `<div style="display:flex;align-items:flex-end;gap:7px;margin-left:16px"><span style="${T};font-weight:900;font-size:12px;color:${k ? COR.coral : COR.menta};width:12px">${k ? '✘' : '✔'}</span><div style="flex:1">${linhaEscrita(b.alt || 22)}</div></div>` : `<div style="margin-left:16px">${linhaEscrita(b.alt || 22)}</div>`).join('')}</div>`).join('')}</div></div>`,
  // Múltipla escolha: questoes [{enunciado, opcoes}].
  quiz: (b, c) => `<div style="display:grid;grid-template-columns:repeat(${b.colunas || 2},1fr);gap:${b.gap ?? 11}px 24px">${lista(b.questoes).map((q, i) => `<div style="break-inside:avoid"><div style="display:flex;gap:8px;${X};font-size:12.6px;font-weight:700;line-height:1.4;color:${COR.tinta};margin-bottom:5px"><span style="flex:none;${T};font-weight:900;color:${c}">${(b.inicio || 1) + i}.</span><span>${rico(q.enunciado)}</span></div>
      <div style="display:flex;flex-direction:column;gap:3px;margin-left:20px">${lista(q.opcoes).map((o, k) => `<div style="display:flex;gap:8px;align-items:center;${X};font-size:12px;color:${COR.tinta}"><span style="flex:none;width:16px;height:16px;border-radius:50%;border:1.5px solid ${COR.lavanda};display:grid;place-items:center;font-size:8.5px;font-weight:800;color:${COR.cinza}">${letra(k).toUpperCase()}</span>${rico(o)}</div>`).join('')}</div></div>`).join('')}</div>`,
  // Ligue as colunas.
  ligue: (b, c) => `${h3(b.titulo)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px 70px">${lista(b.esquerda).map((e, i) => `<div style="display:flex;align-items:center;gap:8px;${X};font-size:12.6px;font-weight:600;color:${COR.tinta}"><b style="${T};font-weight:900;color:${c}">${i + 1}</b><span style="flex:1">${rico(e)}</span><span style="width:9px;height:9px;border-radius:50%;background:${c}"></span></div>
      <div style="display:flex;align-items:center;gap:8px;${X};font-size:12.6px;color:${COR.tinta}"><span style="width:9px;height:9px;border-radius:50%;border:1.8px solid ${c};box-sizing:border-box"></span><span>${rico(lista(b.direita)[i])}</span></div>`).join('')}</div>`,
  // Desafio final da lição.
  chefao: b => `<div style="background:${COR.tinta};border-radius:20px;padding:18px 22px;color:#fff;position:relative;overflow:hidden">${pontos('rgba(255,255,255,.07)', 18)}
    <div style="position:relative"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">${kick(b.rotulo || 'Boss challenge', COR.sol)}${xp(b.xp)}</div>
    <div style="${T};font-weight:800;font-size:23px;line-height:1.08">${rico(b.titulo)}</div>
    <div style="${X};font-size:12.6px;line-height:1.5;color:rgba(255,255,255,.85);margin-top:6px">${rico(b.texto)}</div>
    ${b.use ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${lista(b.use).map(u => `<span style="border:1.4px solid rgba(255,255,255,.45);border-radius:8px;padding:2.5px 10px;${T};font-weight:700;font-size:11.5px">☐ ${esc(u)}</span>`).join('')}</div>` : ''}
    <div style="margin-top:10px">${Array.from({ length: b.linhas ?? 5 }, () => `<div style="height:25px;border-bottom:1.2px solid rgba(255,255,255,.28)"></div>`).join('')}</div></div></div>`,
  // Autoavaliação "I can…".
  eucan: (b, c) => `<div style="background:#fff;border:1.5px solid ${COR.linha};border-radius:18px;padding:14px 18px"><div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px"><div style="${T};font-weight:800;font-size:17px;color:${COR.tinta}">${esc(b.titulo || 'I can…')}</div><div style="${MAO};font-size:17px;font-weight:600;color:${COR.cinza}">pinte as estrelas: 1 = ainda não · 3 = com certeza!</div></div>
    ${lista(b.itens).map(t => `<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-top:1px solid ${COR.linha}"><span style="flex:1;${X};font-size:12.6px;font-weight:600;color:${COR.tinta}">${rico(t)}</span><span style="${T};font-size:19px;letter-spacing:5px;color:${COR.lavanda};line-height:1">☆☆☆</span></div>`).join('')}</div>`,
  // Placar da lição: XP, visto do teacher e tarefa de casa.
  placar: b => `<div style="display:grid;grid-template-columns:1fr 1fr 1.5fr;gap:11px">
    <div style="background:${COR.sol};border-radius:18px;padding:13px 16px">${kick('My score', COR.tinta, 9)}<div style="${T};font-weight:900;font-size:27px;color:${COR.tinta};line-height:1.2;margin-top:4px;white-space:nowrap">____<span style="font-size:15px;font-weight:800"> / ${b.total || 100} XP</span></div></div>
    <div style="border:1.6px dashed ${COR.indigo};border-radius:18px;padding:13px 16px">${kick("Teacher's stamp", COR.indigo, 9)}<div style="${MAO};font-size:17px;color:${COR.lavanda};margin-top:8px;font-weight:600">well done!</div></div>
    <div style="background:${COR.lilas};border-radius:18px;padding:13px 16px">${kick('Homework', COR.indigo, 9)}<div style="${X};font-size:12px;font-weight:500;line-height:1.45;color:${COR.tinta};margin-top:5px">${rico(b.tarefa || '')}</div></div></div>`,
  // Gabarito compacto: grupos [{titulo, itens}].
  gabarito: (b, c) => `<div style="columns:${b.colunas || 2};column-gap:26px">${lista(b.grupos).map(g => `<div style="break-inside:avoid;margin-bottom:13px"><div style="${T};font-weight:800;font-size:13.5px;color:${c};margin-bottom:4px">${esc(g.titulo)}</div>${lista(g.itens).map((t, i) => `<div style="display:flex;gap:6px;${X};font-size:11.6px;line-height:1.45;color:${COR.tinta}"><b style="font-weight:800;flex:none">${letra(i)}.</b><span>${rico(t)}</span></div>`).join('')}</div>`).join('')}</div>`,
  // Linhas em branco para escrever.
  linhas: b => `${h3(b.titulo)}${Array.from({ length: b.n || 4 }, () => linhaEscrita(b.alt || 27)).join('')}`,
};
function caixa(b, c, titulo, e) {
  return `<div style="display:flex;gap:13px;align-items:flex-start;background:${claro(c)};border-radius:16px;padding:12px 16px">${tile(e, 38, '#fff')}
    <div style="flex:1"><div style="${MAO};font-size:22px;font-weight:700;line-height:1;color:${c};margin-bottom:3px">${esc(titulo)}</div>${lista(b.texto).map(t => `<div style="${X};font-size:12.4px;line-height:1.5;color:${COR.tinta}">${rico(t)}</div>`).join('')}
    ${b.errado ? `<div style="display:flex;gap:18px;margin-top:6px;${X};font-size:12.4px;font-weight:700"><span style="color:${COR.coral}">✘ <span style="text-decoration:line-through">${esc(b.errado)}</span></span><span style="color:${COR.menta}">✔ ${rico(b.certo)}</span></div>` : ''}</div></div>`;
}
const blocos = (p, c) => lista(p.blocos).map(b => {
  if (!BLOCOS[b.tipo]) throw new Error(`bloco desconhecido: ${b.tipo}`);
  return `<div>${BLOCOS[b.tipo](b, cor(b.cor, c))}</div>`;
}).join('');
const rodape = (doc, i, c = COR.indigo, total = 1, esq = M) => `<div style="position:absolute;left:${esq}px;right:${M}px;bottom:22px;display:flex;align-items:center;gap:12px">
  <div style="${X};font-size:8.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${COR.cinza};white-space:nowrap">${ESCOLA} · ${AUTOR}</div>
  <div style="flex:1;height:4px;border-radius:9px;background:${COR.linha};overflow:hidden"><div style="width:${(i + 1) / total * 100}%;height:100%;background:${c};border-radius:9px"></div></div>
  <div style="${T};font-weight:800;font-size:11px;color:#fff;background:${c};border-radius:99px;min-width:22px;height:22px;display:grid;place-items:center;padding:0 6px;box-sizing:border-box">${i + 1}</div></div>`;

// ---------- Página de lição ----------
function licao(p, doc, i, total) {
  const c = cor(p.cor), et = lista(doc.etapas), at = p.etapa ?? 0;
  const tema = p.tema || doc.tema;
  if (tema && tema !== 'clean') return licaoTema(tema, p, doc, i, total);
  return `<div style="position:absolute;inset:0;background:${COR.papel}"></div>
  <div style="position:absolute;left:${M}px;right:${M}px;top:26px;display:flex;align-items:center;justify-content:space-between">${logo(26, { sub: false })}
    <div style="display:flex;align-items:center;gap:10px">${et.length ? `<div style="display:flex;gap:4px">${et.map((_, k) => `<span style="width:${k + 1 === at ? 22 : 8}px;height:8px;border-radius:9px;background:${k + 1 === at ? c : k + 1 < at ? COR.tinta : COR.lavanda}"></span>`).join('')}</div>` : ''}
    <div style="${X};font-size:9px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${COR.tinta}">${esc(doc.rotulo || '')}</div></div></div>
  <div class="corpo" style="position:absolute;left:${M}px;right:${M}px;top:74px;display:flex;flex-direction:column;gap:${p.gap ?? 14}px">
    <div style="display:flex;align-items:center;gap:15px;padding-bottom:13px;border-bottom:2px solid ${COR.tinta}">
      <div style="width:62px;height:62px;border-radius:19px;background:${c};color:#fff;${T};font-weight:900;font-size:${String(p.selo ?? '').length > 2 ? 20 : 29}px;display:grid;place-items:center;flex:none">${esc(p.selo ?? String(at).padStart(2, '0'))}</div>
      <div style="flex:1">${kick(p.rotulo || '', c)}<div style="${T};font-weight:800;font-size:33px;line-height:1.02;letter-spacing:-.015em;color:${COR.tinta};margin-top:2px">${rico(p.titulo)}</div>${p.sub ? `<div style="${X};font-size:12px;font-weight:500;color:${COR.cinza};margin-top:3px">${rico(p.sub)}</div>` : ''}</div>${xp(p.xp, 13)}</div>
    ${blocos(p, c)}</div>${rodape(doc, i, c, total)}`;
}
// Estilos alternativos da página de lição (campo "tema" da página ou do material): faixa, lateral, caderno, game, revista.
function licaoTema(tema, p, doc, i, total) {
  const c = cor(p.cor), et = lista(doc.etapas), at = p.etapa ?? 0, selo = esc(p.selo ?? String(at).padStart(2, '0'));
  const pts = (on, feito, off, vert) => et.length ? `<div style="display:flex;${vert ? 'flex-direction:column;' : ''}gap:4px">${et.map((_, k) => `<span style="${vert ? `height:${k + 1 === at ? 22 : 8}px;width:8px` : `width:${k + 1 === at ? 22 : 8}px;height:8px`};border-radius:9px;background:${k + 1 === at ? on : k + 1 < at ? feito : off}"></span>`).join('')}</div>` : '';
  const rotDoc = cc => `<div style="${X};font-size:9px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${cc}">${esc(doc.rotulo || '')}</div>`;
  const corpo = (top, esq, dir, dentro) => `<div class="corpo" style="position:absolute;left:${esq}px;right:${dir}px;top:${top}px;display:flex;flex-direction:column;gap:${p.gap ?? 14}px">${dentro}${blocos(p, c)}</div>`;
  const subt = (cc, px = 12) => p.sub ? `<div style="${X};font-size:${px}px;font-weight:500;color:${cc};margin-top:3px">${rico(p.sub)}</div>` : '';
  if (tema === 'faixa') return `<div style="position:absolute;inset:0;background:#fff"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:166px;background:${c};border-radius:0 0 36px 36px;overflow:hidden">${pontos('rgba(255,255,255,.12)', 20)}<div style="position:absolute;right:-50px;top:-70px;width:230px;height:230px;border-radius:50%;background:rgba(255,255,255,.12)"></div>
      <div style="position:absolute;left:${M}px;right:${M}px;top:24px;display:flex;align-items:center;justify-content:space-between">${logo(24, { escuro: true, sub: false, fundo: '#fff', letra: c, seta: COR.tinta })}<div style="display:flex;align-items:center;gap:10px">${pts('#fff', 'rgba(255,255,255,.75)', 'rgba(255,255,255,.3)')}${rotDoc('#fff')}</div></div>
      <div style="position:absolute;left:${M}px;right:${M}px;top:68px;display:flex;align-items:center;gap:16px"><div style="${T};font-weight:900;font-size:74px;line-height:.8;letter-spacing:-.04em;color:#fff;flex:none">${selo}</div>
        <div style="flex:1">${kick(p.rotulo || '', 'rgba(255,255,255,.85)')}<div style="${T};font-weight:800;font-size:35px;line-height:1.02;letter-spacing:-.015em;color:#fff;margin-top:2px">${rico(p.titulo)}</div>${subt('rgba(255,255,255,.9)', 11.5)}</div>${xp(p.xp, 13)}</div></div>
    ${corpo(184, M, M, '')}${rodape(doc, i, c, total)}`;
  if (tema === 'lateral') return `<div style="position:absolute;inset:0;background:${COR.papel}"></div>
    <div style="position:absolute;left:0;top:0;bottom:0;width:60px;background:${c};display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:26px 0">${simbolo(30, '#fff', c, COR.tinta)}
      <div style="writing-mode:vertical-rl;transform:rotate(180deg);${T};font-weight:800;font-size:13px;letter-spacing:.34em;text-transform:uppercase;color:#fff;white-space:nowrap">${esc(p.rotulo || '')}</div>${pts('#fff', 'rgba(255,255,255,.75)', 'rgba(255,255,255,.3)', true)}</div>
    ${corpo(34, 92, 42, `<div style="display:flex;align-items:flex-end;gap:14px;padding-bottom:12px;border-bottom:2px solid ${COR.tinta}"><div style="flex:1">${rotDoc(c)}<div style="${T};font-weight:900;font-size:44px;line-height:1;letter-spacing:-.025em;color:${COR.tinta};margin-top:4px"><span style="color:${c}">${selo}</span> ${rico(p.titulo)}</div>${subt(COR.cinza)}</div>${xp(p.xp, 13)}</div>`)}${rodape(doc, i, c, total, 92)}`;
  if (tema === 'caderno') return `<div style="position:absolute;inset:0;background:#fff;background-image:linear-gradient(${COR.lilas} 1px,transparent 1px),linear-gradient(90deg,${COR.lilas} 1px,transparent 1px);background-size:22px 22px"></div>
    <div style="position:absolute;left:16px;top:40px;bottom:40px;width:22px;display:flex;flex-direction:column;justify-content:space-between">${Array.from({ length: 22 }, () => `<span style="width:18px;height:18px;border-radius:50%;background:${COR.papel};border:1.5px solid ${COR.lavanda}"></span>`).join('')}</div>
    <div style="position:absolute;right:54px;top:-8px;width:150px;height:38px;background:${COR.sol};opacity:.85;transform:rotate(4deg)"></div>
    ${corpo(34, 62, 42, `<div style="display:flex;align-items:center;gap:14px;padding-bottom:6px"><div style="width:66px;height:66px;border-radius:50%;border:2.5px dashed ${c};color:${c};background:#fff;${MAO};font-weight:700;font-size:38px;display:grid;place-items:center;flex:none">${selo}</div>
      <div style="flex:1"><div style="display:flex;align-items:center;gap:10px">${logo(18, { sub: false })}${kick(p.rotulo || '', c, 9)}</div><div style="${MAO};font-weight:700;font-size:54px;line-height:.9;color:${COR.tinta};margin-top:2px"><span style="background:linear-gradient(transparent 55%,${claro(c) === COR.lilas ? COR.sol : claro(c)} 55%);padding:0 6px">${rico(p.titulo)}</span></div>${subt(COR.cinza)}</div>${xp(p.xp, 13)}</div>`)}${rodape(doc, i, c, total, 62)}`;
  if (tema === 'game') return `<div style="position:absolute;inset:0;background:${COR.lilas}"></div>${pontos('rgba(79,63,240,.12)', 22)}
    <div style="position:absolute;left:30px;right:30px;top:22px;height:136px;background:${COR.tinta};border-radius:26px;padding:16px 20px;display:flex;flex-direction:column;justify-content:space-between;border-bottom:6px solid ${c}">
      <div style="display:flex;align-items:center;gap:14px">${logo(20, { escuro: true, sub: false })}<div style="background:${COR.sol};color:${COR.tinta};border-radius:99px;padding:3px 11px;${T};font-weight:900;font-size:10.5px;letter-spacing:.16em;white-space:nowrap">${esc((doc.rotulo || '').split('·')[0].trim().toUpperCase().replace('LESSON', 'LEVEL'))}</div>
        <div style="flex:1;height:10px;border-radius:99px;background:rgba(255,255,255,.16);overflow:hidden"><div style="width:${Math.max(8, at / Math.max(1, et.length) * 100)}%;height:100%;background:${COR.sol};border-radius:99px"></div></div>
        <div style="${T};font-weight:800;font-size:11px;color:#fff;white-space:nowrap">STAGE ${at}/${et.length || 6}</div><div style="${T};font-size:15px;letter-spacing:2px;color:${COR.coral};line-height:1">♥♥♥</div></div>
      <div style="display:flex;align-items:center;gap:14px"><div style="width:56px;height:56px;border-radius:16px;background:${c === COR.tinta ? COR.indigo : c};color:#fff;${T};font-weight:900;font-size:26px;display:grid;place-items:center;flex:none;box-shadow:0 5px 0 rgba(255,255,255,.2)">${selo}</div>
        <div style="flex:1">${kick(p.rotulo || '', COR.sol, 9.5)}<div style="${T};font-weight:800;font-size:31px;line-height:1.02;color:#fff">${rico(p.titulo)}</div></div>${xp(p.xp, 14)}</div></div>
    ${corpo(174, 30, 30, p.sub ? `<div style="${X};font-size:12px;font-weight:600;color:${COR.tinta};margin-bottom:-4px">▶ ${rico(p.sub)}</div>` : '')}${rodape(doc, i, c, total, 30)}`;
  if (tema === 'revista') return `<div style="position:absolute;inset:0;background:#fff"></div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:24px;display:flex;align-items:center;justify-content:space-between;padding-bottom:9px;border-bottom:1px solid ${COR.tinta}">${logo(20, { sub: false })}<div style="display:flex;align-items:center;gap:10px">${pts(c, COR.tinta, COR.lavanda)}${rotDoc(COR.tinta)}</div></div>
    ${corpo(64, M, M, `<div style="display:flex;align-items:flex-end;gap:18px;padding-bottom:12px;border-bottom:7px solid ${c}"><div style="${T};font-weight:900;font-size:112px;line-height:.76;letter-spacing:-.05em;color:transparent;-webkit-text-stroke:2.5px ${c};flex:none">${selo}</div>
      <div style="flex:1;padding-bottom:2px">${kick(p.rotulo || '', c)}<div style="${T};font-weight:900;font-size:50px;line-height:.94;letter-spacing:-.03em;color:${COR.tinta};margin-top:2px">${rico(p.titulo)}</div>${subt(COR.cinza)}</div>${xp(p.xp, 13)}</div>`)}${rodape(doc, i, c, total)}`;
  throw new Error(`tema de lição desconhecido: ${tema}`);
}
// ---------- Folha de apoio (tarefa, quiz, revisão) ----------
function ficha(p, doc, i, total) {
  const c = cor(p.cor);
  return `<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;right:0;top:0;height:10px;background:${c}"></div>
  <div class="corpo" style="position:absolute;left:${M}px;right:${M}px;top:36px;display:flex;flex-direction:column;gap:${p.gap ?? 14}px">
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:20px"><div>${logo(30)}<div style="margin-top:14px">${kick(p.rotulo || '', c)}</div><div style="${T};font-weight:800;font-size:31px;line-height:1.02;letter-spacing:-.015em;color:${COR.tinta};margin-top:2px">${rico(p.titulo)}</div>${p.sub ? `<div style="${X};font-size:12px;color:${COR.cinza};margin-top:4px">${rico(p.sub)}</div>` : ''}</div>
      <div style="flex:none;width:250px;background:${COR.papel};border-radius:16px;padding:12px 16px;display:flex;gap:14px;align-items:center"><div style="flex:1;display:flex;flex-direction:column;gap:8px">${['Name', 'Class', 'Date'].map(r => `<div style="display:flex;align-items:flex-end;gap:6px">${kick(r, COR.cinza, 8.5)}<div style="flex:1;border-bottom:1.3px solid ${COR.lavanda};height:13px"></div></div>`).join('')}</div>
        ${p.nota ? `<div style="flex:none;width:62px;height:62px;border-radius:50%;background:${COR.sol};display:grid;place-items:center;text-align:center;${T};font-weight:900;color:${COR.tinta};font-size:13px;line-height:1.1"><span><span style="font-size:10px;font-weight:700;display:block;letter-spacing:.1em">SCORE</span>&nbsp;&nbsp;&nbsp;/${p.nota}</span></div>` : ''}</div></div>
    <div style="height:2px;background:${COR.tinta}"></div>${blocos(p, c)}</div>${rodape(doc, i, c, total)}`;
}

// ---------- Capas ----------
const fig = p => lista(p.figuras);
const assinatura = (escuro, txt = `Teacher ${AUTOR}`) => `<div style="${X};font-size:10px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${escuro ? 'rgba(255,255,255,.7)' : COR.cinza}">${esc(txt)}</div>`;
const topicos = (p, c, txt) => lista(p.topicos).map(t => `<div style="display:flex;gap:9px;align-items:center;${X};font-size:13px;font-weight:600;color:${txt}"><span style="width:7px;height:7px;border-radius:50%;background:${c};flex:none"></span>${rico(t)}</div>`).join('');
const CAPAS = {
  // Ilustrações 3D espalhadas num círculo de sol sobre o índigo; título grande embaixo. figuras: nomes de ilustra/.
  ilustra: p => { const f = lista(p.figuras), pos = [[250, 150, 250, 0], [70, 230, 170, -10], [520, 215, 180, 9], [150, 430, 150, 8], [470, 430, 160, -8], [315, 425, 140, 0], [600, 80, 110, 12], [628, 408, 96, 12]];
    return `<div style="position:absolute;inset:0;background:${COR.indigo}"></div>${pontos('rgba(255,255,255,.1)', 24)}
    <div style="position:absolute;left:107px;top:60px;width:580px;height:580px;border-radius:50%;background:${COR.sol}"></div>
    <div style="position:absolute;left:-120px;bottom:-150px;width:420px;height:420px;border-radius:50%;background:${COR.coral}"></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:430px;background:${COR.tinta};border-radius:90px 0 0 0"></div>
    ${f.slice(0, 8).map((x, k) => `<div style="position:absolute;left:${pos[k][0]}px;top:${pos[k][1]}px">${figura(x, pos[k][2], `transform:rotate(${pos[k][3]}deg)`)}</div>`).join('')}
    <div style="position:absolute;left:${M}px;top:40px;background:#fff;border-radius:18px;padding:12px 18px">${logo(32, {})}</div>
    <div style="position:absolute;right:${M}px;top:612px;width:160px;height:160px;border-radius:50%;background:${COR.coral};display:flex;flex-direction:column;align-items:center;justify-content:center;border:8px solid ${COR.tinta}"><div style="${X};font-weight:800;font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:#fff">${esc(p.rotulo || 'Lesson')}</div><div style="${T};font-weight:900;font-size:84px;line-height:.9;letter-spacing:-.04em;color:#fff">${esc(p.numero)}</div></div>
    <div style="position:absolute;left:${M + 6}px;right:${M}px;top:736px">${kick(p.livro || '', COR.sol, 11)}<div style="${T};font-weight:900;font-size:${p.ts || 108}px;line-height:.9;letter-spacing:-.035em;color:#fff;margin-top:10px">${rico(p.titulo)}</div>
      <div style="${X};font-size:15px;line-height:1.5;font-weight:500;color:rgba(255,255,255,.82);margin-top:16px;max-width:520px">${rico(p.sub || '')}</div></div>
    <div style="position:absolute;left:${M + 6}px;right:${M}px;bottom:44px;display:flex;align-items:center;justify-content:space-between;${X};font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.6)"><span>Teacher ${esc(AUTOR)}</span><span style="display:flex;gap:6px">${[COR.indigo, COR.coral, COR.sol, COR.menta].map(k => `<span style="width:26px;height:6px;border-radius:9px;background:${k}"></span>`).join('')}</span></div>`; },
  // Foto em tela cheia na parte de cima, título grande na tinta embaixo.
  foto: p => `<div style="position:absolute;inset:0;background:${COR.tinta}"></div>
    ${img(p.foto, `position:absolute;left:0;right:0;top:0;height:${p.fotoAlt || 650}px;border-radius:0 0 0 120px`, p.pos)}
    <div style="position:absolute;left:${M}px;top:44px;background:#fff;border-radius:18px;padding:12px 18px">${logo(34, {})}</div>
    <div style="position:absolute;right:${M}px;top:${(p.fotoAlt || 650) - 92}px;width:184px;height:184px;border-radius:50%;background:${COR.sol};display:flex;flex-direction:column;align-items:center;justify-content:center;border:8px solid ${COR.tinta}"><div style="${X};font-weight:800;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:${COR.tinta}">${esc(p.rotulo || 'Lesson')}</div><div style="${T};font-weight:900;font-size:96px;line-height:.9;letter-spacing:-.04em;color:${COR.tinta}">${esc(p.numero)}</div></div>
    <div style="position:absolute;left:${M + 6}px;right:${M}px;top:${(p.fotoAlt || 650) + 54}px">${kick(p.livro || '', COR.sol, 11)}<div style="${T};font-weight:900;font-size:${p.ts || 108}px;line-height:.9;letter-spacing:-.035em;color:#fff;margin-top:10px">${rico(p.titulo)}</div>
      <div style="${X};font-size:15px;line-height:1.5;font-weight:500;color:rgba(255,255,255,.82);margin-top:16px;max-width:520px">${rico(p.sub || '')}</div></div>
    <div style="position:absolute;left:${M + 6}px;right:${M}px;bottom:44px;display:flex;align-items:center;justify-content:space-between;${X};font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.6)"><span>Teacher ${esc(AUTOR)}</span><span style="display:flex;gap:6px">${[COR.indigo, COR.coral, COR.sol, COR.menta].map(k => `<span style="width:26px;height:6px;border-radius:9px;background:${k}"></span>`).join('')}</span></div>`,
  // Tinta com o número gigante, círculo coral e as figuras da lição.
  bolha: p => `<div style="position:absolute;inset:0;background:${COR.tinta}"></div>${pontos('rgba(255,255,255,.08)', 24)}
    <div style="position:absolute;right:-200px;bottom:-190px;width:560px;height:560px;border-radius:50%;background:${COR.coral}"></div>
    <div style="position:absolute;right:150px;bottom:310px;width:120px;height:120px;border-radius:50%;background:${COR.sol}"></div>
    <div style="position:absolute;left:${M + 8}px;top:52px">${logo(46, { escuro: true })}</div>
    <div style="position:absolute;right:${M + 8}px;top:60px;text-align:right">${kick(p.livro || '', COR.sol, 11)}</div>
    <div style="position:absolute;left:${M}px;top:190px;${T};font-weight:900;font-size:330px;line-height:.8;letter-spacing:-.04em;color:${COR.indigo}">${esc(p.numero)}</div>
    <div style="position:absolute;left:${M + 8}px;top:500px;right:${M}px">${kick(p.rotulo || 'Lesson', COR.coral, 13)}<div style="${T};font-weight:900;font-size:${p.ts || 104}px;line-height:.92;letter-spacing:-.03em;color:#fff;margin-top:8px">${rico(p.titulo)}</div>
      <div style="${X};font-size:17px;line-height:1.45;color:rgba(255,255,255,.8);max-width:400px;margin-top:20px">${rico(p.sub || '')}</div></div>
    <div style="position:absolute;left:${M + 8}px;bottom:150px;display:flex;gap:10px">${fig(p).slice(0, 5).map(e => tile(e, 62, '#fff')).join('')}</div>
    <div style="position:absolute;left:${M + 8}px;bottom:56px;display:flex;flex-direction:column;gap:7px">${assinatura(true)}</div>`,
  // Papel claro com faixa índigo lateral e número em contorno.
  papel: p => `<div style="position:absolute;inset:0;background:${COR.papel}"></div>
    <div style="position:absolute;left:0;top:0;bottom:0;width:104px;background:${COR.indigo}"></div>
    <div style="position:absolute;left:0;top:0;width:104px;height:${H}px;display:grid;place-items:center"><div style="writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;${T};font-weight:800;font-size:15px;letter-spacing:.42em;color:#fff;text-transform:uppercase">${esc(p.livro || ESCOLA)} &nbsp;·&nbsp; ${esc(p.rotulo || 'Lesson')} ${esc(p.numero)}</div></div>
    <div style="position:absolute;left:36px;top:44px">${simbolo(34, '#fff', COR.indigo, COR.coral)}</div>
    <div style="position:absolute;right:${M}px;top:20px;${T};font-weight:900;font-size:300px;line-height:1;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:3px ${COR.lavanda}">${esc(p.numero)}</div>
    <div style="position:absolute;left:156px;right:${M}px;top:400px">${kick(`${p.rotulo || 'Lesson'} ${p.numero}`, COR.coral, 13)}
      <div style="${T};font-weight:900;font-size:${p.ts || 100}px;line-height:.94;letter-spacing:-.03em;color:${COR.tinta};margin-top:10px">${rico(p.titulo)}</div>
      <div style="${X};font-size:17px;line-height:1.45;color:${COR.cinza};max-width:430px;margin-top:20px">${rico(p.sub || '')}</div>
      <div style="display:flex;gap:10px;margin-top:34px">${fig(p).slice(0, 6).map((e, i) => tile(e, 78, [COR.lilas, COR.coralClaro, COR.mentaClara, COR.solClaro][i % 4])).join('')}</div>
      <div style="margin-top:34px;background:#fff;border:1.5px solid ${COR.linha};border-radius:20px;padding:20px 24px">${kick('In this lesson', COR.indigo, 10.5)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px 20px;margin-top:12px">${topicos(p, COR.coral, COR.tinta)}</div></div></div>
    <div style="position:absolute;left:156px;right:${M}px;bottom:54px;display:flex;justify-content:space-between;align-items:flex-end">${logo(38)}${assinatura(false)}</div>`,
  // Cartão de fase: level, estrelas, barra de XP e o mapa de etapas.
  nivel: p => {
    const et = lista(p.etapas), xs = [70, 180, 290, 400, 510, 400, 290, 180];
    return `<div style="position:absolute;inset:0;background:${COR.indigo}"></div>${pontos('rgba(255,255,255,.10)', 24)}
    <div style="position:absolute;left:${M + 6}px;top:48px">${logo(40, { escuro: true, fundo: '#fff', letra: COR.indigo, seta: COR.coral })}</div>
    <div style="position:absolute;right:${M + 6}px;top:58px">${kick(p.livro || '', '#fff', 11)}</div>
    <div style="position:absolute;left:${M + 6}px;right:${M + 6}px;top:150px;bottom:70px;background:#fff;border-radius:40px;box-shadow:0 14px 0 ${COR.indigoEsc};padding:44px 46px;box-sizing:border-box">
      <div style="display:flex;justify-content:space-between;align-items:center"><div style="background:${COR.tinta};color:#fff;border-radius:99px;padding:8px 20px;${T};font-weight:800;font-size:15px;letter-spacing:.2em">LEVEL ${esc(p.numero)}</div><div style="${T};font-size:34px;letter-spacing:6px;color:${COR.sol};line-height:1">★<span style="color:${COR.lavanda}">★★</span></div></div>
      <div style="${T};font-weight:900;font-size:${p.ts || 96}px;line-height:.92;letter-spacing:-.03em;color:${COR.tinta};margin-top:34px">${rico(p.titulo)}</div>
      <div style="${X};font-size:16px;line-height:1.45;color:${COR.cinza};margin-top:14px;max-width:440px">${rico(p.sub || '')}</div>
      <div style="display:flex;align-items:center;gap:12px;margin-top:26px"><div style="flex:1;height:16px;border-radius:99px;background:${COR.lilas};overflow:hidden"><div style="width:12%;height:100%;background:${COR.sol};border-radius:99px"></div></div><div style="${T};font-weight:800;font-size:14px;color:${COR.tinta}">0 / ${p.xp || 100} XP</div></div>
      <div style="position:relative;height:${et.length * 62 + 10}px;margin-top:30px">${et.map((e, k) => { const x = xs[k % xs.length] * .62, cc = [COR.indigo, COR.coral, COR.menta][k % 3];
        return `<div style="position:absolute;left:${x}px;top:${k * 62}px;display:flex;align-items:center;gap:12px"><div style="width:42px;height:42px;border-radius:50%;background:${cc};color:#fff;${T};font-weight:900;font-size:17px;display:grid;place-items:center;box-shadow:0 0 0 5px ${claro(cc)}">${k + 1}</div><div style="${T};font-weight:800;font-size:16px;color:${COR.tinta};white-space:nowrap">${esc(e)}</div></div>`; }).join('')}</div>
      <div style="position:absolute;left:46px;right:46px;bottom:40px;display:flex;align-items:flex-end;gap:16px"><div style="flex:1">${kick('Player', COR.cinza, 9.5)}<div style="border-bottom:2px solid ${COR.tinta};height:30px"></div></div><div style="background:${COR.coral};color:#fff;border-radius:99px;padding:13px 28px;${T};font-weight:900;font-size:17px;letter-spacing:.14em">START ▶</div></div></div>
    <div style="position:absolute;left:0;right:0;bottom:30px;text-align:center">${assinatura(true)}</div>`;
  },
  // Tipográfica: o título ocupa a página, sobre o balão gigante.
  tipo: p => { const c = cor(p.cor), sobre = c === COR.sol ? COR.tinta : '#fff';
    return `<div style="position:absolute;inset:0;background:${c}"></div>
    <div style="position:absolute;right:-120px;top:120px;opacity:.16">${simbolo(760, c === COR.tinta ? COR.indigo : COR.tinta, 'transparent', 'transparent')}</div>
    <div style="position:absolute;left:${M + 8}px;top:52px">${logo(44, { escuro: true, fundo: '#fff', letra: c, seta: COR.coral === c ? COR.tinta : COR.coral })}</div>
    <div style="position:absolute;right:${M + 8}px;top:54px;text-align:right;${T};font-weight:900;font-size:64px;line-height:.9;color:${sobre}"><span style="display:block;${X};font-size:10.5px;font-weight:800;letter-spacing:.24em;margin-bottom:6px">${esc((p.rotulo || 'Lesson').toUpperCase())}</span>${esc(p.numero)}</div>
    <div style="position:absolute;left:${M + 8}px;right:${M}px;top:270px;${T};font-weight:900;font-size:${p.ts || 150}px;line-height:.88;letter-spacing:-.04em;color:${sobre}">${rico(p.titulo)}</div>
    <div style="position:absolute;left:${M + 8}px;right:${M + 8}px;bottom:56px;background:#fff;border-radius:28px;padding:24px 28px;display:flex;gap:26px;align-items:center">
      <div style="flex:1"><div style="${X};font-size:15.5px;font-weight:500;line-height:1.45;color:${COR.tinta}">${rico(p.sub || '')}</div><div style="margin-top:12px">${assinatura(false, `${p.livro ? p.livro + ' · ' : ''}Teacher ${AUTOR}`)}</div></div>
      <div style="display:flex;gap:8px;flex:none">${fig(p).slice(0, 3).map((e, i) => tile(e, 62, [COR.lilas, COR.coralClaro, COR.solClaro][i])).join('')}</div></div>`; },
  // Adesivos espalhados em volta do título.
  adesivos: p => { const pos = [[60, 150, -10], [300, 96, 8], [560, 160, 12], [620, 380, -8], [70, 400, 9], [90, 800, -7], [330, 880, 6], [590, 810, 10], [640, 600, -12], [40, 620, 5]];
    return `<div style="position:absolute;inset:0;background:${COR.lilas}"></div>${pontos('rgba(79,63,240,.13)', 26)}
    ${fig(p).slice(0, pos.length).map((e, i) => `<div style="position:absolute;left:${pos[i][0]}px;top:${pos[i][1]}px;transform:rotate(${pos[i][2]}deg)">${tile(e, i % 3 ? 96 : 116, '#fff', `box-shadow:0 7px 0 ${COR.lavanda};border:5px solid #fff;background:${[COR.solClaro, '#fff', COR.coralClaro, COR.mentaClara][i % 4]}`)}</div>`).join('')}
    <div style="position:absolute;left:150px;right:150px;top:455px;text-align:center"><div style="display:inline-block;background:${COR.coral};color:#fff;border-radius:99px;padding:8px 22px;${T};font-weight:800;font-size:15px;letter-spacing:.2em;transform:rotate(-3deg)">${esc((p.rotulo || 'Lesson').toUpperCase())} ${esc(p.numero)}</div>
      <div style="${T};font-weight:900;font-size:${p.ts || 96}px;line-height:.92;letter-spacing:-.03em;color:${COR.tinta};margin-top:16px">${rico(p.titulo)}</div>
      <div style="${X};font-size:15.5px;line-height:1.45;color:${COR.cinza};margin-top:14px">${rico(p.sub || '')}</div></div>
    <div style="position:absolute;left:0;right:0;top:42px;display:flex;justify-content:center">${logo(40)}</div>
    <div style="position:absolute;left:0;right:0;bottom:40px;text-align:center">${assinatura(false, `${p.livro ? p.livro + ' · ' : ''}Teacher ${AUTOR}`)}</div>`; },
  // Cartão de embarque: a lição como uma viagem.
  bilhete: p => `<div style="position:absolute;inset:0;background:${COR.coral}"></div>${pontos('rgba(255,255,255,.14)', 24)}
    <div style="position:absolute;left:${M + 8}px;top:52px">${logo(44, { escuro: true, fundo: COR.tinta })}</div>
    <div style="position:absolute;left:${M + 8}px;right:${M}px;top:185px;${T};font-weight:900;font-size:${p.ts || 120}px;line-height:.9;letter-spacing:-.035em;color:#fff">${rico(p.titulo)}</div>
    <div style="position:absolute;left:${M + 8}px;top:470px;${X};font-size:17px;line-height:1.45;color:rgba(255,255,255,.92);max-width:470px">${rico(p.sub || '')}</div>
    <div style="position:absolute;left:${M + 8}px;right:${M + 8}px;bottom:120px;height:330px;background:#fff;border-radius:30px;display:flex;box-shadow:10px 12px 0 ${COR.tinta};transform:rotate(-2.5deg)">
      <div style="flex:1;padding:28px 30px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;justify-content:space-between;align-items:center">${kick('Boarding pass', COR.coral, 11)}<div style="${T};font-weight:800;font-size:13px;color:${COR.tinta}">${esc(p.livro || '')}</div></div>
        <div style="display:flex;align-items:center;gap:18px"><div><div style="${T};font-weight:900;font-size:66px;line-height:.9;color:${COR.tinta}">${esc(p.de || 'HOME')}</div>${kick(p.deRotulo || 'From', COR.cinza, 9)}</div>
          <div style="flex:1;border-top:2.5px dashed ${COR.lavanda};position:relative"><div style="position:absolute;left:50%;top:-22px;margin-left:-20px">${emoji(p.figuras?.[0] || '✈️', 36)}</div></div>
          <div style="text-align:right"><div style="${T};font-weight:900;font-size:66px;line-height:.9;color:${COR.indigo}">${esc(p.para || 'ENG')}</div>${kick(p.paraRotulo || 'To', COR.cinza, 9)}</div></div>
        <div style="display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:16px">${[['Passenger', ''], [p.rotulo || 'Lesson', p.numero], ['Seat', '1A']].map(([r, v]) => `<div>${kick(r, COR.cinza, 9)}<div style="${T};font-weight:800;font-size:22px;color:${COR.tinta};border-bottom:${v ? 0 : 1.6}px solid ${COR.tinta};height:30px;margin-top:3px">${esc(v)}</div></div>`).join('')}</div></div>
      <div style="width:150px;border-left:2.5px dashed ${COR.lavanda};padding:28px 20px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;position:relative">
        <div style="position:absolute;left:-13px;top:-13px;width:24px;height:24px;border-radius:50%;background:${COR.coral}"></div><div style="position:absolute;left:-13px;bottom:-13px;width:24px;height:24px;border-radius:50%;background:${COR.coral}"></div>
        ${simbolo(54)}<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${fig(p).slice(1, 5).map(e => emoji(e, 30)).join('')}</div>
        <div style="width:100%;height:46px;background:repeating-linear-gradient(90deg,${COR.tinta} 0 3px,transparent 3px 6px,${COR.tinta} 6px 8px,transparent 8px 13px)"></div></div></div>
    <div style="position:absolute;left:${M + 8}px;bottom:50px">${assinatura(true)}</div>`,
  // Capa do livro (coleção), uma cor por nível.
  livro: p => { const c = cor(p.cor), sobre = c === COR.sol ? COR.tinta : '#fff';
    return `<div style="position:absolute;inset:0;background:${c}"></div>${pontos(c === COR.sol ? 'rgba(23,19,58,.10)' : 'rgba(255,255,255,.10)', 24)}
    <div style="position:absolute;left:-70px;top:230px">${simbolo(560, c === COR.tinta ? COR.indigo : COR.tinta, '#fff', COR.sol === c ? COR.coral : COR.sol)}</div>
    <div style="position:absolute;left:${M + 8}px;top:56px;${X};font-size:12px;font-weight:800;letter-spacing:.26em;text-transform:uppercase;color:${sobre}">${ESCOLA}</div>
    <div style="position:absolute;right:${M + 8}px;top:46px;width:120px;height:120px;border-radius:50%;background:#fff;display:grid;place-items:center;text-align:center;${T};font-weight:900;font-size:58px;line-height:.9;color:${COR.tinta}"><span><span style="display:block;${X};font-size:9.5px;font-weight:800;letter-spacing:.22em;margin-bottom:3px">BOOK</span>${esc(p.numero)}</span></div>
    <div style="position:absolute;right:${M + 8}px;top:330px;text-align:right;${T};font-weight:900;font-size:120px;line-height:.9;letter-spacing:-.03em;color:${sobre}">to<br>you</div>
    <div style="position:absolute;left:${M + 8}px;right:${M + 8}px;bottom:54px;display:flex;justify-content:space-between;align-items:flex-end">
      <div><div style="${T};font-weight:900;font-size:60px;line-height:.92;letter-spacing:-.02em;color:${sobre}">${rico(p.titulo)}</div><div style="${X};font-size:16px;line-height:1.4;color:${sobre};opacity:.88;margin-top:12px;max-width:400px">${rico(p.sub || '')}</div></div>
      <div style="text-align:right">${kick('Teacher', sobre, 9.5)}<div style="${T};font-weight:800;font-size:20px;color:${sobre};margin-top:3px;white-space:nowrap">${AUTOR}</div></div></div>`; },
};
const capa = p => { if (!CAPAS[p.estilo || 'bolha']) throw new Error(`estilo de capa desconhecido: ${p.estilo}`); return CAPAS[p.estilo || 'bolha'](p); };

// ---------- Materiais de apoio ----------
// Flashcards 3×3 para recortar: frente (figura + palavra) ou verso (tradução + frase), este espelhado para frente e verso.
function flashcards(p) {
  const it = lista(p.itens), verso = p.verso, ordem = verso ? [2, 1, 0, 5, 4, 3, 8, 7, 6] : [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return `<div style="position:absolute;inset:0;background:#fff"></div>
  <div style="position:absolute;left:${M}px;right:${M}px;top:30px;display:flex;justify-content:space-between;align-items:center">${logo(26, { sub: false })}<div style="${X};font-size:9px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${COR.cinza}">✂ ${esc(p.rotulo || 'Flashcards')} · ${verso ? 'verso (imprima no verso da folha)' : 'frente'}</div></div>
  <div style="position:absolute;left:${M}px;right:${M}px;top:78px;bottom:54px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr)">${ordem.map(k => { const f = it[k]; if (!f) return '<div></div>';
    const cc = [COR.indigo, COR.coral, COR.menta][k % 3];
    return `<div style="border:1.4px dashed ${COR.lavanda};margin:-.7px;padding:14px;display:flex"><div style="flex:1;border-radius:22px;${verso ? `background:${cc};color:#fff` : `background:${claro(cc)}`};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px;gap:10px;position:relative">
      <div style="position:absolute;left:14px;top:12px;${T};font-weight:800;font-size:11px;color:${verso ? 'rgba(255,255,255,.75)' : cc}">${String(k + 1).padStart(2, '0')}</div>
      ${verso ? `<div style="${T};font-weight:900;font-size:25px;line-height:1.05">${esc(f.pt)}</div><div style="${X};font-size:12.5px;line-height:1.4;opacity:.95">${rico(f.frase || '')}</div>`
        : `${tile(f.e, String(f.e).startsWith('il:') ? 132 : 104, '#fff')}<div style="${T};font-weight:900;font-size:25px;line-height:1.05;color:${COR.tinta}">${esc(f.en)}</div>`}</div></div>`; }).join('')}</div>
  <div style="position:absolute;left:0;right:0;bottom:24px;text-align:center;${X};font-size:8.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${COR.cinza}">${ESCOLA} · ${AUTOR}</div>`;
}
// Caça-palavras gerado a partir da lista (sempre o mesmo para a mesma lista).
function cacaGrade(palavras, n = 12) {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const g = Array.from({ length: n }, () => Array(n).fill(''));
  const dirs = [[0, 1], [1, 0], [1, 1], [-1, 1]];
  for (const p of [...palavras].map(w => w.toUpperCase().replace(/[^A-Z]/g, '')).sort((a, b) => b.length - a.length)) {
    for (let t = 0; t < 400; t++) {
      const [dy, dx] = dirs[Math.floor(rnd() * dirs.length)], y = Math.floor(rnd() * n), x = Math.floor(rnd() * n);
      const cab = [...p].every((l, k) => { const yy = y + dy * k, xx = x + dx * k; return yy >= 0 && yy < n && xx >= 0 && xx < n && (!g[yy][xx] || g[yy][xx] === l); });
      if (cab) { [...p].forEach((l, k) => { g[y + dy * k][x + dx * k] = l; }); break; }
      if (t === 399) throw new Error(`caça-palavras: não coube "${p}"`);
    }
  }
  return g.map(l => l.map(c => c || 'ABCDEFGHIKLMNOPRSTUVWY'[Math.floor(rnd() * 22)]));
}
function cacapalavras(p, doc, i, total) {
  const c = cor(p.cor, COR.coral), n = p.n || 12, g = cacaGrade(lista(p.palavras).map(w => w.en || w), n), cel = Math.floor(468 / n);
  const b = { ...p, blocos: undefined };
  return ficha({ ...b, blocos: [] }, doc, i, total).replace('</div>' + rodape(doc, i, c, total), `
    <div style="display:flex;gap:26px;align-items:flex-start"><div style="flex:none;background:${COR.papel};border-radius:24px;padding:18px;display:grid;grid-template-columns:repeat(${n},${cel}px);grid-auto-rows:${cel}px">${g.flat().map(l => `<div style="display:grid;place-items:center;${T};font-weight:700;font-size:${cel * .5}px;color:${COR.tinta}">${l}</div>`).join('')}</div>
      <div style="flex:1">${kick('Find the words', c)}<div style="${MAO};font-size:18px;font-weight:600;color:${COR.cinza};line-height:1.1;margin:4px 0 10px">→ ↓ ↘ ↗ · ache e escreva a tradução</div>
        ${lista(p.palavras).map(w => `<div style="display:flex;align-items:flex-end;gap:7px;padding:4.5px 0"><span style="width:13px;height:13px;border-radius:4px;border:1.6px solid ${c};flex:none"></span><span style="${T};font-weight:800;font-size:13px;color:${COR.tinta};white-space:nowrap">${esc(w.en || w)}</span><span style="flex:1;border-bottom:1.3px solid ${COR.lavanda}"></span></div>`).join('')}</div></div>
    ${blocos({ blocos: p.blocos }, c)}</div>` + rodape(doc, i, c, total));
}
// Passaporte de progresso: um carimbo por lição, prêmios a cada 5 e a sequência da semana.
function passaporte(p) {
  const n = p.licoes || 20;
  return `<div style="position:absolute;inset:0;background:${COR.tinta}"></div>${pontos('rgba(255,255,255,.07)', 24)}
  <div class="corpo" style="position:absolute;left:${M}px;right:${M}px;top:44px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">${logo(40, { escuro: true })}<div style="text-align:right">${kick(p.livro || '', COR.sol, 10.5)}</div></div>
    <div style="${T};font-weight:900;font-size:66px;line-height:.92;letter-spacing:-.03em;color:#fff;margin-top:24px">${rico(p.titulo || 'My English<br>Passport')}</div>
    <div style="display:flex;gap:14px;margin-top:20px">${['Name', 'Class', 'Started on'].map((r, k) => `<div style="flex:${k ? 1 : 2}">${kick(r, 'rgba(255,255,255,.6)', 9)}<div style="border-bottom:1.5px solid rgba(255,255,255,.5);height:26px"></div></div>`).join('')}</div>
    <div style="background:#fff;border-radius:28px;padding:24px 26px;margin-top:26px"><div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px"><div style="${T};font-weight:800;font-size:19px;color:${COR.tinta}">One stamp per lesson</div><div style="${MAO};font-size:19px;font-weight:600;color:${COR.cinza}">o teacher carimba a cada lição concluída</div></div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">${Array.from({ length: n }, (_, k) => { const premio = (k + 1) % 5 === 0;
        return `<div style="aspect-ratio:1;border-radius:50%;border:2px dashed ${premio ? COR.coral : COR.lavanda};background:${premio ? COR.coralClaro : COR.papel};display:grid;place-items:center;text-align:center"><span><span style="display:block;${T};font-weight:900;font-size:30px;line-height:1;color:${premio ? COR.coral : COR.lavanda}">${String(k + 1).padStart(2, '0')}</span>${premio ? `<span style="${X};font-size:8.5px;font-weight:800;letter-spacing:.14em;color:${COR.coral}">★ BONUS</span>` : ''}</span></div>`; }).join('')}</div></div>
    <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:14px;margin-top:14px">
      <div style="background:${COR.indigo};border-radius:22px;padding:16px 20px;color:#fff">${kick('Weekly streak', COR.sol, 9.5)}<div style="${X};font-size:12px;opacity:.9;margin:4px 0 10px">Estudou hoje? Pinte o dia. 10 minutos já contam!</div><div style="display:flex;gap:7px">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<div style="flex:1;aspect-ratio:1;border-radius:11px;background:rgba(255,255,255,.14);display:grid;place-items:center;${T};font-weight:800;font-size:14px">${d}</div>`).join('')}</div></div>
      <div style="background:${COR.sol};border-radius:22px;padding:16px 20px">${kick('Rewards', COR.tinta, 9.5)}${lista(p.premios || ['5 stamps · Bronze speaker', '10 stamps · Silver speaker', '15 stamps · Gold speaker', '20 stamps · Level up!']).map(t => `<div style="${X};font-size:12px;font-weight:700;color:${COR.tinta};margin-top:6px">★ ${esc(t)}</div>`).join('')}</div></div></div>`;
}
function certificado(p) {
  return `<div style="position:absolute;inset:0;background:${COR.papel}"></div><div style="position:absolute;inset:26px;border:2px solid ${COR.tinta};border-radius:30px"></div><div style="position:absolute;inset:36px;border:1.3px solid ${COR.lavanda};border-radius:22px"></div>
  <div style="position:absolute;left:-90px;top:-90px;width:300px;height:300px;border-radius:50%;background:${COR.indigo}"></div><div style="position:absolute;right:-110px;bottom:-110px;width:340px;height:340px;border-radius:50%;background:${COR.coral}"></div><div style="position:absolute;right:150px;bottom:150px;width:70px;height:70px;border-radius:50%;background:${COR.sol}"></div>
  <div style="position:absolute;left:0;right:0;top:262px;text-align:center;padding:0 110px"><div style="display:flex;justify-content:center">${logo(54)}</div>
    <div style="margin-top:60px">${kick('Certificate of achievement', COR.coral, 13)}</div>
    <div style="${X};font-size:15px;color:${COR.cinza};margin-top:30px">This certificate is proudly presented to</div>
    <div style="border-bottom:2px solid ${COR.tinta};height:74px;margin:0 30px;${MAO};font-size:56px;font-weight:700;color:${COR.tinta};line-height:74px">${esc(p.aluno || '')}</div>
    <div style="${X};font-size:15px;line-height:1.6;color:${COR.tinta};margin-top:26px">${rico(p.texto || 'for successfully completing')}</div>
    <div style="${T};font-weight:900;font-size:50px;line-height:1;letter-spacing:-.02em;color:${COR.indigo};margin-top:12px">${rico(p.titulo || 'Book 1')}</div>
    <div style="display:inline-flex;gap:6px;margin-top:22px;${T};font-size:30px;color:${COR.sol}">★★★</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:60px;margin-top:86px">${[[AUTOR, 'Teacher'], ['', 'Date']].map(([n, r]) => `<div><div style="border-bottom:1.6px solid ${COR.tinta};height:40px;${MAO};font-size:30px;font-weight:700;color:${COR.indigo}">${esc(n)}</div><div style="margin-top:7px">${kick(r, COR.cinza, 9.5)}</div></div>`).join('')}</div></div>`;
}
// Plano de aula do teacher: linha do tempo com os minutos de cada etapa.
function plano(p, doc, i, total) {
  const c = COR.indigo, tot = lista(p.etapas).reduce((s, e) => s + e.min, 0);
  return `<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;right:0;top:0;height:10px;background:${COR.tinta}"></div>
  <div class="corpo" style="position:absolute;left:${M}px;right:${M}px;top:36px;display:flex;flex-direction:column;gap:14px">
    <div style="display:flex;justify-content:space-between;align-items:flex-start"><div>${logo(30)}<div style="margin-top:14px">${kick("Teacher's lesson plan", COR.coral)}</div><div style="${T};font-weight:800;font-size:31px;line-height:1.02;color:${COR.tinta};margin-top:2px">${rico(p.titulo)}</div></div>
      <div style="background:${COR.tinta};color:#fff;border-radius:18px;padding:12px 18px;text-align:center"><div style="${T};font-weight:900;font-size:32px;line-height:1">${tot}'</div><div style="${X};font-size:8.5px;font-weight:800;letter-spacing:.18em">MINUTES</div></div></div>
    <div style="display:flex;height:16px;border-radius:99px;overflow:hidden">${lista(p.etapas).map(e => `<div style="flex:${e.min};background:${cor(e.cor)};border-right:2px solid #fff"></div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${[['Aims', p.objetivos], ['Materials', p.materiais]].map(([r, l]) => `<div style="background:${COR.papel};border-radius:16px;padding:12px 16px">${kick(r, c, 9.5)}${lista(l).map(t => `<div style="${X};font-size:12px;line-height:1.4;color:${COR.tinta};margin-top:4px">• ${rico(t)}</div>`).join('')}</div>`).join('')}</div>
    <div>${lista(p.etapas).map((e, k, a) => `<div style="display:flex;gap:14px"><div style="flex:none;width:54px;text-align:right;${T};font-weight:900;font-size:20px;color:${cor(e.cor)};line-height:1.2">${e.min}'</div>
      <div style="flex:none;display:flex;flex-direction:column;align-items:center"><span style="width:14px;height:14px;border-radius:50%;background:${cor(e.cor)};margin-top:5px"></span>${k < a.length - 1 ? `<span style="flex:1;width:2.5px;background:${COR.linha}"></span>` : ''}</div>
      <div style="flex:1;padding-bottom:22px"><div style="${T};font-weight:800;font-size:17px;color:${COR.tinta}">${esc(e.nome)}</div><div style="${X};font-size:13px;line-height:1.45;color:${COR.cinza};margin-top:1px">${rico(e.texto)}</div></div></div>`).join('')}</div>
    <div style="border:1.6px dashed ${COR.lavanda};border-radius:16px;padding:12px 16px">${kick('Notes for next class', COR.cinza, 9.5)}${linhaEscrita(28).repeat(4)}</div></div>${rodape(doc, i, c, total)}`;
}
// Folha de caderno com a marca (anotações da aula).
function caderno(p, doc, i, total) {
  return `<div style="position:absolute;inset:0;background:#fff"></div><div style="position:absolute;left:0;top:0;bottom:0;width:16px;background:${cor(p.cor)}"></div>
  <div style="position:absolute;left:${M + 16}px;right:${M}px;top:34px;display:flex;justify-content:space-between;align-items:flex-end">${logo(30)}<div style="display:flex;gap:16px">${['Lesson', 'Date'].map(r => `<div style="display:flex;align-items:flex-end;gap:6px">${kick(r, COR.cinza, 9)}<div style="width:86px;border-bottom:1.3px solid ${COR.lavanda};height:14px"></div></div>`).join('')}</div></div>
  <div style="position:absolute;left:${M + 16}px;right:${M}px;top:98px;${MAO};font-size:30px;font-weight:700;color:${cor(p.cor)};line-height:1">${esc(p.titulo || 'My notes')}</div>
  <div style="position:absolute;left:${M + 16}px;right:${M}px;top:140px;bottom:230px;background-image:linear-gradient(${COR.linha} 1.2px,transparent 1.2px);background-size:100% 30px;background-position:0 29px"></div>
  <div style="position:absolute;left:${M + 16}px;right:${M}px;bottom:58px;height:156px;display:grid;grid-template-columns:1fr 1fr;gap:12px">
    <div style="background:${COR.lilas};border-radius:18px;padding:13px 16px">${kick('New words today', COR.indigo, 9.5)}</div><div style="background:${COR.solClaro};border-radius:18px;padding:13px 16px">${kick('My sentence of the day', COR.tinta, 9.5)}</div></div>${rodape(doc, i, cor(p.cor), total)}`;
}

// ---------- Manual da identidade ----------
const amostra = (nome, hex, uso, txt = '#fff') => `<div style="border-radius:20px;overflow:hidden;border:1.5px solid ${COR.linha};background:#fff"><div style="height:118px;background:${hex};padding:12px 14px;box-sizing:border-box;${T};font-weight:800;font-size:17px;color:${txt}">${nome}</div><div style="padding:9px 14px 11px"><div style="${T};font-weight:800;font-size:12.5px;color:${COR.tinta}">${hex}</div><div style="${X};font-size:10.5px;line-height:1.35;color:${COR.cinza};margin-top:2px">${uso}</div></div></div>`;
const manualTopo = (n, titulo, texto) => `<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:30px;padding-bottom:16px;border-bottom:2px solid ${COR.tinta}"><div>${kick(`Brand guide · ${n}`, COR.coral)}<div style="${T};font-weight:900;font-size:44px;line-height:.98;letter-spacing:-.025em;color:${COR.tinta};margin-top:4px">${titulo}</div></div><div style="${X};font-size:12px;line-height:1.5;color:${COR.cinza};max-width:300px">${texto}</div></div>`;
const MANUAL = {
  logo: () => `${manualTopo('01', 'O logo', 'Um balão de fala (conversa) com a seta subindo (progresso). "up" fica dentro do balão, "to you" ao lado. A decisão de evoluir é do aluno.')}
    <div style="background:${COR.papel};border-radius:28px;height:310px;display:grid;place-items:center">${logo(112)}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">${[[COR.tinta, logo(44, { escuro: true })], [COR.indigo, logo(44, { escuro: true, fundo: '#fff', letra: COR.indigo, seta: COR.coral })], [COR.coral, logo(44, { escuro: true, fundo: COR.tinta })]].map(([bg, l]) => `<div style="background:${bg};border-radius:22px;height:150px;display:grid;place-items:center">${l}</div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${[[COR.lilas, simbolo(78)], [COR.tinta, simbolo(78, COR.coral, '#fff', '#fff')], [COR.sol, simbolo(78, COR.tinta, '#fff', COR.sol)], [COR.mentaClara, simbolo(78, COR.menta, '#fff', COR.tinta)]].map(([bg, s]) => `<div style="background:${bg};border-radius:22px;height:150px;display:grid;place-items:center">${s}</div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${[['Pode', COR.menta, ['Usar o símbolo sozinho em avatar, carimbo e rodapé.', 'Trocar o fundo do balão entre índigo, coral, tinta e branco.', 'Manter área livre de meio balão em volta.']], ['Evite', COR.coral, ['Esticar, girar ou colocar sombra no logo.', 'Escrever "up" fora do balão.', 'Usar o sol como cor de fundo do balão.']]].map(([t, c, l]) => `<div style="border:1.5px solid ${COR.linha};border-radius:20px;padding:14px 18px"><div style="${T};font-weight:800;font-size:16px;color:${c}">${t}</div>${l.map(x => `<div style="${X};font-size:12px;line-height:1.45;color:${COR.tinta};margin-top:5px">• ${x}</div>`).join('')}</div>`).join('')}</div>`,
  cores: () => `${manualTopo('02', 'Cores e letras', 'Poucas cores, cada uma com função. O sol é só recompensa (XP, estrelas, marca-texto), nunca fundo de texto longo.')}
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${amostra('Tinta', COR.tinta, 'Texto, títulos e capas escuras')}${amostra('Índigo', COR.indigo, 'Cor da marca, vocabulário')}${amostra('Coral', COR.coral, 'Energia, fala, alertas')}${amostra('Menta', COR.menta, 'Acerto, dicas, prática')}
      ${amostra('Sol', COR.sol, 'XP, estrelas, marca-texto', COR.tinta)}${amostra('Lilás', COR.lilas, 'Fundo suave de cartões', COR.tinta)}${amostra('Papel', COR.papel, 'Fundo das páginas', COR.tinta)}${amostra('Cinza', COR.cinza, 'Traduções e legendas')}</div>
    <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:12px">
      <div style="background:${COR.papel};border-radius:24px;padding:22px 26px">${kick('Títulos · Outfit 800/900')}<div style="${T};font-weight:900;font-size:66px;line-height:.92;letter-spacing:-.03em;color:${COR.tinta};margin-top:8px">Speak up.<br><span style="color:${COR.indigo}">Level up.</span></div><div style="${T};font-weight:700;font-size:15px;color:${COR.cinza};margin-top:12px">Aa Bb Cc Dd Ee Ff Gg 0123456789</div></div>
      <div style="display:flex;flex-direction:column;gap:12px"><div style="background:${COR.papel};border-radius:24px;padding:18px 22px;flex:1">${kick('Texto · DM Sans')}<div style="${X};font-size:13.5px;line-height:1.5;color:${COR.tinta};margin-top:8px">Frases curtas, exemplos reais e a tradução sempre em cinza, menor, logo abaixo.</div></div>
        <div style="background:${COR.solClaro};border-radius:24px;padding:18px 22px;flex:1">${kick('À mão · Caveat', COR.tinta)}<div style="${MAO};font-size:30px;font-weight:700;line-height:1.05;color:${COR.coral};margin-top:6px">Tip! Watch out! Your turn!</div></div></div></div>
    <div style="border:1.5px solid ${COR.linha};border-radius:24px;padding:18px 22px">${kick('Marcação nos textos')}<div style="${X};font-size:14px;line-height:1.9;color:${COR.tinta};margin-top:6px">${rico('I ate **some** salad. · Did you eat [[any]] salad? · I ate {{no}} salad. · She has ____ money.')}</div></div>`,
  componentes: () => `${manualTopo('03', 'Peças do jogo', 'Cada lição é uma fase com 6 etapas. Cada etapa tem cor, selo numerado e XP. O aluno fecha a fase no Boss Challenge e ganha o carimbo.')}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px">${[['01', 'Word Bank', 'Vocabulário', COR.indigo], ['02', 'Speak Out', 'Expressões e treino oral', COR.coral], ['03', 'Story Time', 'Diálogos e leitura', COR.menta], ['04', 'Chat Time', 'Conversação', COR.coral], ['05', 'Grammar Lab', 'Gramática', COR.indigo], ['06', 'Practice Zone', 'Exercícios e desafio', COR.menta]].map(([n, t, s, c]) => `<div style="display:flex;align-items:center;gap:12px;border:1.5px solid ${COR.linha};border-radius:20px;padding:12px 14px"><div style="width:50px;height:50px;border-radius:16px;background:${c};color:#fff;${T};font-weight:900;font-size:22px;display:grid;place-items:center;flex:none">${n}</div><div><div style="${T};font-weight:800;font-size:17px;color:${COR.tinta};line-height:1.05">${t}</div><div style="${X};font-size:11px;color:${COR.cinza};margin-top:2px">${s}</div></div></div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div style="background:${COR.papel};border-radius:22px;padding:18px 20px">${kick('Recompensas')}<div style="display:flex;flex-wrap:wrap;gap:9px;align-items:center;margin-top:12px">${xp(20, 14)}${xp(100, 11)}<span style="${T};font-size:26px;letter-spacing:4px;color:${COR.sol}">★★<span style="color:${COR.lavanda}">★</span></span></div><div style="display:flex;align-items:center;gap:10px;margin-top:14px"><div style="flex:1;height:14px;border-radius:99px;background:${COR.lilas};overflow:hidden"><div style="width:64%;height:100%;background:${COR.sol};border-radius:99px"></div></div><span style="${T};font-weight:800;font-size:12px;color:${COR.tinta}">64 / 100 XP</span></div></div>
      <div style="background:${COR.papel};border-radius:22px;padding:18px 20px">${kick('Etapas e figuras')}<div style="display:flex;gap:5px;margin-top:14px">${[1, 2, 3, 4, 5, 6].map(k => `<span style="width:${k === 3 ? 30 : 11}px;height:11px;border-radius:9px;background:${k === 3 ? COR.coral : k < 3 ? COR.tinta : COR.lavanda}"></span>`).join('')}</div><div style="display:flex;gap:8px;margin-top:14px">${['🦞', '🥧', '👻', '📬'].map((e, k) => tile(e, 50, [COR.lilas, COR.coralClaro, COR.mentaClara, COR.solClaro][k])).join('')}</div></div></div>
    ${BLOCOS.dialogo({ falas: [{ quem: 'Teacher', texto: 'Balões de fala para os diálogos, sempre com o nome de quem fala.' }, { quem: 'Student', texto: 'Got it! **By the way**, I love the colors.' }], gap: 7 }, COR.indigo)}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${BLOCOS.dica({ texto: 'Dica em menta: macete, regra rápida, atalho.' })}${BLOCOS.alerta({ texto: 'Alerta em coral: o erro que todo mundo comete.' })}</div>
    ${BLOCOS.chefao({ titulo: 'O desafio fecha a fase', texto: 'Produção livre com as palavras da lição. Vale mais XP e libera o carimbo do passaporte.', xp: 30, linhas: 1 })}`,
};
function manual(p, doc, i, total) {
  return `<div style="position:absolute;inset:0;background:#fff"></div><div class="corpo" style="position:absolute;left:${M}px;right:${M}px;top:48px;height:${H - 48 - 66}px;display:flex;flex-direction:column;justify-content:space-between">${MANUAL[p.pagina]()}</div>${rodape(doc, i, COR.indigo, total)}`;
}

// Programa do nível: a sequência de aulas (número, título, o que se aprende e 3 figuras). O render.mjs monta sozinho
// a partir de licoes/*.json e licoes/niveis.json: { nivel: {nome, sub, cor}, licoes: [{numero, titulo, sub, figuras}], parte, partes }.
function programa(p, doc, i, total) {
  const c = cor(p.nivel?.cor), cores = [COR.indigo, COR.coral, COR.menta, COR.tinta], primeira = !p.parte || p.parte === 1;
  return `<div style="position:absolute;inset:0;background:${COR.papel}"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:${primeira ? 236 : 96}px;background:${c};border-radius:0 0 0 70px;overflow:hidden">${pontos('rgba(255,255,255,.12)', 22)}
      <div style="position:absolute;right:-70px;top:-90px;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.13)"></div>
      <div style="position:absolute;left:${M}px;top:30px">${logo(28, { escuro: true, sub: false, fundo: '#fff', letra: c, seta: COR.tinta })}</div>
      <div style="position:absolute;right:${M}px;top:38px;${X};font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff">Programme${p.partes > 1 ? ` · ${p.parte}/${p.partes}` : ''}</div>
      ${primeira ? `<div style="position:absolute;left:${M}px;right:${M}px;top:92px">${kick(`${lista(p.todas || p.licoes).length} lessons · ${lista(p.todas || p.licoes).length * 100} XP`, COR.sol, 11)}<div style="${T};font-weight:900;font-size:58px;line-height:.95;letter-spacing:-.03em;color:#fff;margin-top:6px">${rico(p.nivel?.nome || 'All lessons')}</div>
        ${p.nivel?.sub ? `<div style="${X};font-size:13px;font-weight:500;color:rgba(255,255,255,.88);margin-top:8px">${rico(p.nivel.sub)}</div>` : ''}</div>` : ''}</div>
    <div class="corpo" style="position:absolute;left:${M}px;right:${M}px;top:${primeira ? 258 : 118}px;display:flex;flex-direction:column;gap:9px">${lista(p.licoes).map((l, k) => { const cl = cores[(l.numero ?? k) % 4];
      return `<div style="display:flex;align-items:center;gap:14px;background:#fff;border:1.5px solid ${COR.linha};border-radius:18px;padding:9px 14px 9px 9px">
        <div style="flex:none;width:52px;height:52px;border-radius:15px;background:${cl};color:#fff;${T};font-weight:900;font-size:23px;display:grid;place-items:center">${esc(String(l.numero).padStart(2, '0'))}</div>
        <div style="flex:1;min-width:0"><div style="${T};font-weight:800;font-size:17.5px;line-height:1.1;color:${COR.tinta}">${esc(l.titulo)}</div><div style="${X};font-size:10.8px;line-height:1.35;color:${COR.cinza};margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${rico(l.sub || '')}</div></div>
        <div style="display:flex;gap:5px;flex:none">${lista(l.figuras).slice(0, 3).map((e, j) => tile(e, 42, [COR.lilas, COR.coralClaro, COR.mentaClara][j])).join('')}</div>
        <span style="width:18px;height:18px;border-radius:6px;border:1.5px solid ${COR.lavanda};flex:none"></span></div>`; }).join('')}</div>${rodape(doc, i, c, total)}`;
}
const TIPOS = { programa, propostas, proposta, refino, capa, licao, ficha, flashcards, cacapalavras, passaporte, certificado, plano, caderno, manual };
export function renderDoc(doc, todos = []) {
  usadas.clear();
  // { copia: [idDoMaterial, nº da página], ...campos trocados }: reaproveita uma página de outro material.
  let ps = lista(doc.paginas).map(p => { if (!p.copia) return p; const o = todos.find(d => d.id === p.copia[0]); return { ...o.paginas[p.copia[1] - 1], ...p }; });
  const base = ps.find(p => p.copia) && todos.find(d => d.id === ps.find(p => p.copia).copia[0]);
  if (base) doc = { rotulo: base.rotulo, etapas: base.etapas, ...doc };
  const secoes = ps.map((p, i) => {
    const f = TIPOS[p.tipo || 'licao'];
    if (!f) throw new Error(`tipo de página desconhecido: ${p.tipo}`);
    return `<section class="pagina" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;page-break-after:always;break-after:page">${f(p, doc, i, ps.length)}</section>`;
  }).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTES}">${ps.some(p => /^proposta/.test(p.tipo)) ? `<link rel="stylesheet" href="${FONTES_PROPOSTAS}">` : ''}<style>@page{size:210mm 297mm;margin:0}html,body{margin:0;padding:0;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}*{box-sizing:border-box}section{box-sizing:border-box}</style></head><body>${secoes}</body></html>`;
}
