// Resumo gamificado em PDF A4 da Plataforma Estuda Ceci (`guias/<id>.json`), na estrutura do Libero PDF em tons de
// rosa: capa com o mapa de fases, páginas com faixa da fase (+XP), blocos de resumo (texto, cartões, linha, tabela,
// lista, destaque, etapas, fluxo, versus) e blocos de jogo (missao, quiz, vf, lacuna, ligue, powerup, armadilha). As páginas são fixas (794×1122): cada item de "paginas" é uma página do PDF.
// Gerar: node guia.mjs <id>  →  saida/<id>/<id>.pdf, 1.png … N.png e painel.png.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { COR, FONTES, TITULO, TEXTO, PERFIL, esc, lista, textura, anel } from './identidade.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const W = 794, H = 1122, M = 56;
// **negrito**, [[caixa azul]], {{vermelho}}.
const rico = (s, caixa = COR.azul) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:800">$1</b>')
  .replace(/\[\[(.+?)\]\]/g, `<span style="background:${caixa};color:#fff;padding:0 .14em;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`)
  .replace(/\{\{(.+?)\}\}/g, `<span style="color:${COR.vermelho}">$1</span>`);
const P = (t, px = 14.2, extra = '') => `<p style="${TEXTO};font-size:${px}px;font-weight:500;line-height:1.55;color:${COR.navy};margin:0 0 .7em;text-wrap:pretty${extra}">${rico(t)}</p>`;
const kick = (t, cor = COR.azul) => `<div style="${TEXTO};font-size:10.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${cor}">${esc(t)}</div>`;
const h3 = (t, px = 26) => `<div style="${TITULO};font-size:${px}px;line-height:1;color:${COR.navy};margin:2px 0 8px">${rico(t)}</div>`;

const BLOCOS = {
  texto: b => `${b.titulo ? h3(b.titulo, b.ts) : ''}${lista(b.texto).map(t => P(t, b.px)).join('')}`,
  // Cartões em grade: {titulo, texto, ref, cor: azul|vermelho|navy}.
  cartoes: b => `${b.titulo ? h3(b.titulo) : ''}<div style="display:grid;grid-template-columns:repeat(${b.colunas || 2},1fr);gap:12px">${lista(b.itens).map(c => {
    const cor = { vermelho: COR.vermelho, navy: COR.navy }[c.cor] || COR.azul;
    return `<div style="background:#fff;border-top:6px solid ${cor};border-radius:10px;padding:14px 16px;box-shadow:0 6px 18px rgba(120,20,70,.08)">
      <div style="${TITULO};font-size:${b.tc || 19}px;line-height:1.02;color:${cor};margin-bottom:6px">${rico(c.titulo)}</div>
      <div style="${TEXTO};font-size:${b.px || 13}px;font-weight:500;line-height:1.5;color:${COR.navy}">${rico(c.texto)}</div>
      ${c.ref ? `<div style="${TEXTO};font-size:9.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#B07A93;margin-top:7px">${esc(c.ref)}</div>` : ''}</div>`;
  }).join('')}</div>`,
  // Linha do tempo: {data, texto, destaque}.
  linha: b => `${b.titulo ? h3(b.titulo) : ''}<div style="position:relative;padding-left:4px">${lista(b.itens).map((it, i, a) => `<div style="display:flex;gap:16px;align-items:stretch">
      <div style="flex:none;width:118px;text-align:right;${TITULO};font-size:${it.destaque ? 21 : 18}px;line-height:1.05;color:${it.destaque ? COR.vermelho : COR.azul};padding-top:2px">${esc(it.data)}</div>
      <div style="flex:none;width:16px;display:flex;flex-direction:column;align-items:center"><span style="width:14px;height:14px;border-radius:50%;margin-top:4px;background:${it.destaque ? COR.vermelho : '#fff'};border:3px solid ${it.destaque ? COR.vermelho : COR.azul}"></span>${i < a.length - 1 ? `<span style="flex:1;width:3px;background:#F4BCD3"></span>` : ''}</div>
      <div style="flex:1;padding-bottom:${b.gap ?? 12}px;${TEXTO};font-size:${b.px || 13.4}px;font-weight:${it.destaque ? 700 : 500};line-height:1.45;color:${COR.navy}">${rico(it.texto)}</div></div>`).join('')}</div>`,
  // Barras horizontais: {rotulo, valor, destaque}; "sufixo" (ex.: %), "max".
  barras: b => {
    const max = b.max || Math.max(...lista(b.itens).map(i => i.valor));
    return `${b.titulo ? h3(b.titulo) : ''}<div style="display:flex;flex-direction:column;gap:${b.gb || 7}px">${lista(b.itens).map(i => `<div style="display:flex;align-items:center;gap:12px">
      <div style="flex:none;width:${b.lr || 150}px;${TEXTO};font-size:${b.tr || 12}px;font-weight:${i.destaque ? 800 : 600};color:${COR.navy};text-align:right">${esc(i.rotulo)}</div>
      <div style="flex:1;height:${b.ab || 22}px;background:#FBE1EC;border-radius:4px;overflow:hidden"><div style="width:${(i.valor / max * 100).toFixed(1)}%;height:100%;background:${i.destaque ? COR.vermelho : COR.azul}"></div></div>
      <div style="flex:none;width:${b.ab ? 84 : 58}px;${TITULO};font-size:${b.tv || 19}px;color:${i.destaque ? COR.vermelho : COR.navy}">${String(i.valor).replace('.', ',')}${esc(b.sufixo || '')}</div></div>`).join('')}</div>
      ${b.fonte ? `<div style="${TEXTO};font-size:9.5px;font-weight:600;color:#B07A93;margin-top:8px;line-height:1.4">${rico(b.fonte)}</div>` : ''}`;
  },
  // Tabela: cab [..], linhas [[..]]; "larguras" em fr.
  tabela: b => `${b.titulo ? h3(b.titulo) : ''}<table style="width:100%;border-collapse:collapse;${TEXTO};font-size:${b.px || 12.6}px;color:${COR.navy}">
      <thead><tr>${lista(b.cab).map((c, i) => `<th style="text-align:left;background:${COR.navy};color:#fff;font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:8px 10px;${b.larguras ? `width:${b.larguras[i]}` : ''}">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${lista(b.linhas).map((l, k) => `<tr style="background:${k % 2 ? '#fff' : '#FFEAF3'}">${l.map((c, i) => `<td style="padding:8px 10px;vertical-align:top;line-height:1.42;font-weight:${i ? 500 : 700}">${rico(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
  // Lista com marcador: "tipo": check (✓ azul), x (✗ vermelho), num.
  lista: b => `${b.titulo ? h3(b.titulo, b.ts) : ''}<div style="display:flex;flex-direction:column;gap:${b.gap ?? 7}px">${lista(b.itens).map((it, i) => {
    const m = b.marcador === 'x' ? `<span style="color:${COR.vermelho};font-weight:900">✕</span>` : b.marcador === 'num' ? `<span style="${TITULO};font-size:20px;color:${COR.vermelho};line-height:1">${String(i + 1).padStart(2, '0')}</span>` : `<span style="color:${COR.azul};font-weight:900">✓</span>`;
    return `<div style="display:flex;gap:10px;align-items:flex-start"><span style="flex:none;width:22px;text-align:center;${TEXTO};font-size:14px">${m}</span><span style="${TEXTO};font-size:${b.px || 13.6}px;font-weight:500;line-height:1.5;color:${COR.navy}">${rico(it)}</span></div>`;
  }).join('')}</div>`,
  // Destaque: caixa navy (ou vermelha) com rótulo e texto.
  destaque: b => `<div style="background:${b.cor === 'vermelho' ? COR.vermelho : COR.navy};border-radius:12px;padding:16px 20px;color:#fff">
      ${b.rotulo ? `<div style="${TEXTO};font-size:10.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${b.cor === 'vermelho' ? '#fff' : COR.azulClaro};margin-bottom:6px">${esc(b.rotulo)}</div>` : ''}
      ${b.titulo ? `<div style="${TITULO};font-size:${b.ts || 24}px;line-height:1.02;margin-bottom:6px">${rico(b.titulo, COR.azul)}</div>` : ''}
      ${lista(b.texto).map(t => `<p style="${TEXTO};font-size:${b.px || 13.6}px;font-weight:500;line-height:1.5;margin:0 0 .45em">${rico(t, COR.azul)}</p>`).join('')}</div>`,
  // Números grandes lado a lado: {numero, texto}.
  numeros: b => `<div style="display:grid;grid-template-columns:repeat(${lista(b.itens).length},1fr);gap:12px">${lista(b.itens).map(n => `<div style="border:3px solid ${COR.navy};border-radius:10px;padding:12px 14px;background:#fff">
      <div style="${TITULO};font-size:${b.tn || 40}px;line-height:.95;color:${n.cor === 'vermelho' ? COR.vermelho : COR.azul}">${esc(n.numero)}</div>
      <div style="${TEXTO};font-size:11px;font-weight:700;line-height:1.35;color:${COR.navy};margin-top:5px">${rico(n.texto)}</div></div>`).join('')}</div>`,
  // Ficha para preencher: linhas com rótulo e espaço em branco ({rotulo}), em colunas.
  ficha: b => `${b.titulo ? h3(b.titulo) : ''}<div style="background:#fff;border:2px dashed #E9A3C1;border-radius:12px;padding:14px 18px;display:grid;grid-template-columns:repeat(${b.colunas || 1},1fr);gap:12px 24px">${lista(b.itens).map(r => `<div style="display:flex;align-items:flex-end;gap:10px;${TEXTO};font-size:13px;font-weight:700;color:${COR.navy}"><span style="flex:none">${rico(r)}</span><span style="flex:1;border-bottom:2px solid #F4BCD3;height:20px"></span></div>`).join('')}</div>`,
  espaco: b => `<div style="height:${b.h || 10}px"></div>`,
  // Pirâmide das normas: degraus [{rotulo, texto}] do topo para a base; "nota" ao lado.
  piramide: b => {
    const d = lista(b.degraus), n = d.length;
    return `${b.titulo ? h3(b.titulo) : ''}<div style="display:flex;gap:22px;align-items:center">
      <div style="flex:none;width:340px;display:flex;flex-direction:column;align-items:center;gap:5px">${d.map((g, i) => {
        const w = 180 + i * (160 / Math.max(1, n - 1));
        return `<div style="width:${w}px;padding:9px 6px;text-align:center;border-radius:6px;background:${i === 0 ? COR.azul : i === n - 1 ? '#C9D3EA' : '#7E9BE0'};color:${i === n - 1 ? COR.navy : '#fff'};${TITULO};font-size:${i === 0 ? 22 : 16}px;line-height:1">${esc(g.rotulo)}</div>`;
      }).join('')}</div>
      <div style="flex:1">${lista(b.texto).map(t => P(t, 13.4)).join('')}</div></div>`;
  },
  // Versus: duas colunas lado a lado ({nome, cor}) e linhas [{rotulo, a, b}].
  versus: b => {
    const [A, B] = lista(b.lados), cA = COR.azul, cB = COR.navy;
    const cab = (x, c) => `<div style="background:${c};color:#fff;border-radius:12px 12px 0 0;padding:12px 16px;${TITULO};font-size:30px;line-height:1;text-align:center">${esc(x.nome)}<div style="${TEXTO};font-size:11px;font-weight:700;letter-spacing:.06em;margin-top:4px;opacity:.85;text-transform:none">${esc(x.sub || '')}</div></div>`;
    return `${b.titulo ? h3(b.titulo) : ''}<div style="display:grid;grid-template-columns:1fr 84px 1fr;align-items:stretch">
      ${cab(A, cA)}<div style="display:flex;align-items:center;justify-content:center"><span style="width:50px;height:50px;border-radius:50%;background:${COR.vermelho};color:#fff;${TITULO};font-size:24px;display:flex;align-items:center;justify-content:center">VS</span></div>${cab(B, cB)}
      ${lista(b.linhas).map((l, i) => `<div style="background:#fff;padding:10px 14px;border-left:4px solid ${cA};${TEXTO};font-size:12.8px;line-height:1.42;color:${COR.navy};${i === b.linhas.length - 1 ? 'border-radius:0 0 0 12px' : ''}">${rico(l.a)}</div>
        <div style="display:flex;align-items:center;justify-content:center;text-align:center;${TEXTO};font-size:8.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#B07A93;padding:0 4px;background:${i % 2 ? '#fff' : '#FFEAF3'}">${esc(l.rotulo)}</div>
        <div style="background:#fff;padding:10px 14px;border-right:4px solid ${cB};${TEXTO};font-size:12.8px;line-height:1.42;color:${COR.navy};${i === b.linhas.length - 1 ? 'border-radius:0 0 12px 0' : ''}">${rico(l.b)}</div>`).join('')}</div>`;
  },
  // Ações: blocos grandes com a sigla gigante ({sigla, nome, quando, objeto, ref, cor}).
  acoes: b => `${b.titulo ? h3(b.titulo) : ''}<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${lista(b.itens).map(a => {
    const c = { vermelho: COR.vermelho, navy: COR.navy }[a.cor] || COR.azul;
    return `<div style="position:relative;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 8px 20px rgba(120,20,70,.10)">
      <div style="background:${c};padding:10px 16px 8px;display:flex;align-items:baseline;gap:10px"><span style="${TITULO};font-size:46px;line-height:.9;color:#fff">${esc(a.sigla)}</span><span style="${TEXTO};font-size:10.5px;font-weight:700;color:rgba(255,255,255,.85);line-height:1.2">${esc(a.nome)}</span></div>
      <div style="padding:10px 16px 12px;display:flex;flex-direction:column;gap:6px">
        <div style="${TEXTO};font-size:9.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${c}">${esc(b.r1 || 'Quando usar')}</div>
        <div style="${TEXTO};font-size:12.8px;font-weight:600;line-height:1.4;color:${COR.navy}">${rico(a.quando)}</div>
        <div style="${TEXTO};font-size:9.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${c};margin-top:2px">${esc(b.r2 || 'Objeto')}</div>
        <div style="${TEXTO};font-size:12.4px;font-weight:500;line-height:1.4;color:${COR.navy}">${rico(a.objeto)}</div>
        <div style="${TEXTO};font-size:9.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#B07A93;margin-top:2px">${esc(a.ref)}</div></div></div>`;
  }).join('')}</div>`,
  // Grupos com número gigante e ícone: [{numero, rotulo, icone: pessoa|mesa|entidade, itens[], especial[]}].
  grupos: b => {
    const ic = {
      pessoa: `<svg viewBox="0 0 40 40" width="38" height="38"><circle cx="20" cy="13" r="7" fill="#fff"/><path d="M6 36c1-9 7-13 14-13s13 4 14 13z" fill="#fff"/></svg>`,
      mesa: `<svg viewBox="0 0 40 40" width="38" height="38"><rect x="4" y="12" width="32" height="6" rx="2" fill="#fff"/><rect x="8" y="18" width="4" height="16" fill="#fff"/><rect x="28" y="18" width="4" height="16" fill="#fff"/><rect x="15" y="5" width="10" height="5" rx="1" fill="#fff"/></svg>`,
      entidade: `<svg viewBox="0 0 40 40" width="38" height="38"><path d="M20 4l16 8H4z" fill="#fff"/><rect x="7" y="14" width="4" height="16" fill="#fff"/><rect x="15" y="14" width="4" height="16" fill="#fff"/><rect x="23" y="14" width="4" height="16" fill="#fff"/><rect x="31" y="14" width="4" height="16" fill="#fff"/><rect x="4" y="31" width="32" height="5" fill="#fff"/></svg>`,
    };
    return `${b.titulo ? h3(b.titulo) : ''}<div style="display:grid;grid-template-columns:repeat(${lista(b.itens).length},1fr);gap:12px">${lista(b.itens).map(g => `<div style="background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 8px 20px rgba(120,20,70,.10)">
      <div style="background:${COR.navy};padding:12px 14px;display:flex;align-items:center;gap:10px">${ic[g.icone] || ''}<span style="${TITULO};font-size:54px;line-height:.85;color:${COR.vermelho}">${esc(g.numero)}</span><span style="${TITULO};font-size:24px;line-height:1;color:#fff">${esc(g.rotulo)}</span></div>
      <div style="padding:10px 14px 12px;display:flex;flex-direction:column;gap:6px">${lista(g.itens).map(t => `<div style="${TEXTO};font-size:12.4px;font-weight:600;line-height:1.35;color:${COR.navy};display:flex;gap:7px;align-items:flex-start"><span style="flex:none;width:8px;height:8px;border-radius:50%;background:${lista(g.especial).includes(t) ? COR.vermelho : COR.azul};margin-top:5px"></span>${rico(t)}</div>`).join('')}</div></div>`).join('')}</div>
      ${b.legenda ? `<div style="display:flex;gap:18px;margin-top:8px;${TEXTO};font-size:11px;font-weight:700;color:${COR.navy}"><span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${COR.azul};margin-right:6px"></span>${esc(b.legenda[0])}</span><span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${COR.vermelho};margin-right:6px"></span>${esc(b.legenda[1])}</span></div>` : ''}`;
  },
  // Etapas em linha com setas: [{titulo, texto, selo}].
  etapas: b => `${b.titulo ? h3(b.titulo) : ''}<div style="display:flex;align-items:stretch;gap:0">${lista(b.itens).map((e, i, a) => `<div style="flex:1;display:flex;align-items:stretch">
      <div style="flex:1;background:#fff;border-radius:12px;padding:12px 11px;box-shadow:0 6px 16px rgba(120,20,70,.08);display:flex;flex-direction:column;gap:6px;border-top:5px solid ${e.cor === 'vermelho' ? COR.vermelho : COR.azul}">
        <span style="${TITULO};font-size:26px;line-height:.9;color:${e.cor === 'vermelho' ? COR.vermelho : COR.azul}">${String(i + 1).padStart(2, '0')}</span>
        <span style="${TITULO};font-size:16px;line-height:1.02;color:${COR.navy}">${esc(e.titulo)}</span>
        <span style="${TEXTO};font-size:11px;font-weight:500;line-height:1.4;color:${COR.navy}">${rico(e.texto)}</span>
        ${e.selo ? `<span style="margin-top:auto;align-self:flex-start;background:${COR.navy};color:#fff;${TEXTO};font-size:9.5px;font-weight:800;letter-spacing:.06em;padding:4px 7px;border-radius:4px">${esc(e.selo)}</span>` : ''}</div>
      ${i < a.length - 1 ? `<div style="flex:none;width:16px;display:flex;align-items:center;justify-content:center;${TITULO};font-size:20px;color:${COR.vermelho}">›</div>` : ''}</div>`).join('')}</div>`,
  // Fluxograma de decisão: [{pergunta, resposta, ref}] de cima para baixo; "Sim" leva à resposta, "Não" desce.
  fluxo: b => `${b.titulo ? h3(b.titulo) : ''}<div style="display:flex;flex-direction:column">${lista(b.itens).map((f, i, a) => `<div style="display:grid;grid-template-columns:1fr 54px 210px;align-items:center">
      <div style="background:#fff;border:3px solid ${COR.navy};border-radius:12px;padding:10px 14px;${TEXTO};font-size:12.8px;font-weight:600;line-height:1.38;color:${COR.navy}">${rico(f.pergunta)}</div>
      <div style="display:flex;align-items:center;justify-content:center;flex-direction:column;${TEXTO};font-size:9px;font-weight:800;color:${COR.azul};letter-spacing:.08em"><span>SIM</span><span style="${TITULO};font-size:22px;line-height:.8">→</span></div>
      <div style="background:${f.cor === 'vermelho' ? COR.vermelho : COR.azul};border-radius:12px;padding:9px 12px;color:#fff"><div style="${TITULO};font-size:21px;line-height:1">${esc(f.resposta)}</div>${f.ref ? `<div style="${TEXTO};font-size:9.5px;font-weight:700;opacity:.9;margin-top:3px">${esc(f.ref)}</div>` : ''}</div></div>
      ${i < a.length - 1 ? `<div style="display:grid;grid-template-columns:1fr 54px 210px"><div style="display:flex;align-items:center;gap:8px;padding:3px 0 3px 26px;${TEXTO};font-size:9px;font-weight:800;color:#B07A93;letter-spacing:.08em"><span style="width:3px;height:16px;background:#E9A3C1"></span>NÃO</div></div>` : ''}`).join('')}</div>`,
  // ---------- blocos de jogo ----------
  // Missão: cabeçalho de exercícios com moedas de XP. {titulo, xp, texto}
  missao: b => `<div style="display:flex;align-items:center;gap:14px;background:${COR.navy};border-radius:16px;padding:12px 18px;color:#fff">
      ${icone('controle', 34, COR.azulClaro)}
      <div style="flex:1"><div style="${TEXTO};font-size:10px;font-weight:900;letter-spacing:.2em;text-transform:uppercase;color:${COR.azulClaro}">${esc(b.rotulo || 'Missão')}</div>
        <div style="${TITULO};font-size:${b.ts || 22}px;line-height:1.05">${rico(b.titulo)}</div>${b.texto ? `<div style="${TEXTO};font-size:11.5px;font-weight:600;opacity:.85;margin-top:2px">${rico(b.texto)}</div>` : ''}</div>
      ${b.xp ? moeda(b.xp) : ''}</div>`,
  // Quiz de múltipla escolha: questoes [{enunciado, opcoes[]}], "inicio" (número da 1ª).
  quiz: b => `${b.titulo ? h3(b.titulo) : ''}<div style="display:flex;flex-direction:column;gap:${b.gap ?? 12}px">${lista(b.questoes).map((q, i) => `<div style="background:#fff;border-radius:14px;padding:12px 16px;box-shadow:0 6px 16px rgba(120,20,70,.08);border-left:6px solid ${COR.azul}">
      <div style="display:flex;gap:10px;align-items:flex-start"><span style="flex:none;${TITULO};font-size:20px;line-height:1;color:${COR.azul}">${(b.inicio || 1) + i}.</span><span style="${TEXTO};font-size:${b.px || 12.8}px;font-weight:700;line-height:1.45;color:${COR.navy}">${rico(q.enunciado)}</span></div>
      <div style="display:grid;grid-template-columns:${q.colunas === 1 || lista(q.opcoes).some(o => o.length > 46) ? '1fr' : '1fr 1fr'};gap:5px 18px;margin:8px 0 0 26px">${lista(q.opcoes).map((o, k) => `<div style="display:flex;gap:8px;align-items:flex-start;${TEXTO};font-size:${b.px ? b.px - .6 : 12.2}px;font-weight:600;line-height:1.38;color:${COR.navy}"><span style="flex:none;width:20px;height:20px;border-radius:50%;border:2px solid ${COR.azul};${TITULO};font-size:11px;color:${COR.azul};display:flex;align-items:center;justify-content:center">${'ABCDE'[k]}</span><span>${rico(o)}</span></div>`).join('')}</div></div>`).join('')}</div>`,
  // Verdadeiro ou falso: itens [texto]; "inicio".
  vf: b => `${b.titulo ? h3(b.titulo) : ''}<div style="display:flex;flex-direction:column;gap:${b.gap ?? 7}px">${lista(b.itens).map((t, i) => `<div style="display:flex;gap:12px;align-items:center;background:#fff;border-radius:12px;padding:9px 14px;box-shadow:0 4px 12px rgba(120,20,70,.06)">
      <span style="flex:none;display:flex;gap:5px">${['V', 'F'].map(l => `<span style="width:24px;height:24px;border-radius:7px;border:2px solid ${l === 'V' ? COR.menta : COR.vermelho};${TITULO};font-size:13px;color:${l === 'V' ? COR.menta : COR.vermelho};display:flex;align-items:center;justify-content:center">${l}</span>`).join('')}</span>
      <span style="${TITULO};font-size:15px;color:${COR.azul};flex:none">${(b.inicio || 1) + i}.</span>
      <span style="${TEXTO};font-size:${b.px || 12.6}px;font-weight:600;line-height:1.42;color:${COR.navy}">${rico(t)}</span></div>`).join('')}</div>`,
  // Complete a lacuna: itens com "____" (vira linha para escrever); "banco" (palavras para escolher).
  lacuna: b => `${b.titulo ? h3(b.titulo) : ''}${b.banco ? `<div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:10px">${lista(b.banco).map(p => `<span style="background:${COR.off};border:2px dashed ${COR.azul};border-radius:999px;padding:4px 12px;${TEXTO};font-size:11.5px;font-weight:800;color:${COR.vermelho}">${esc(p)}</span>`).join('')}</div>` : ''}
      <div style="display:flex;flex-direction:column;gap:${b.gap ?? 9}px">${lista(b.itens).map((t, i) => `<div style="${TEXTO};font-size:${b.px || 13}px;font-weight:600;line-height:1.7;color:${COR.navy}"><span style="${TITULO};color:${COR.azul};margin-right:6px">${(b.inicio || 1) + i}.</span>${rico(t).replace(/_{3,}/g, `<span style="display:inline-block;width:150px;border-bottom:2px solid ${COR.azul};margin:0 4px"></span>`)}</div>`).join('')}</div>`,
  // Ligue as colunas: esquerda [termos numerados], direita [definições com ( )].
  ligue: b => `${b.titulo ? h3(b.titulo) : ''}<div style="display:grid;grid-template-columns:.8fr 1.2fr;gap:12px 22px">
      <div style="display:flex;flex-direction:column;gap:8px">${lista(b.esquerda).map((t, i) => `<div style="background:${COR.azul};color:#fff;border-radius:12px;padding:9px 12px;${TEXTO};font-size:12.2px;font-weight:800;display:flex;gap:8px;align-items:center"><span style="${TITULO};font-size:18px">${i + 1}</span>${rico(t)}</div>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:8px">${lista(b.direita).map(t => `<div style="background:#fff;border-radius:12px;padding:8px 12px;${TEXTO};font-size:11.8px;font-weight:600;line-height:1.38;color:${COR.navy};display:flex;gap:8px;align-items:flex-start;box-shadow:0 4px 12px rgba(120,20,70,.06)"><span style="flex:none;${TITULO};color:${COR.azul}">(&nbsp;&nbsp;&nbsp;)</span><span>${rico(t)}</span></div>`).join('')}</div></div>`,
  // Power-up (macete) e Armadilha (pegadinha de prova): {titulo, texto}.
  powerup: b => caixaJogo(b, 'estrela', COR.ouro, '#FFF8E6', 'Power-up'),
  armadilha: b => caixaJogo(b, 'raio', COR.vermelho, '#FFE9F1', 'Armadilha de prova'),
  // Chefão: caso clínico grande. {titulo, texto, perguntas[]}
  chefao: b => `<div style="background:linear-gradient(150deg,${COR.navy},${COR.navyFundo});border-radius:18px;padding:18px 22px;color:#fff;position:relative;overflow:hidden">
      <div style="display:flex;align-items:center;gap:12px">${icone('coroa', 38, COR.ouro)}<div><div style="${TEXTO};font-size:10px;font-weight:900;letter-spacing:.2em;text-transform:uppercase;color:${COR.ouro}">Chefão da fase</div><div style="${TITULO};font-size:24px;line-height:1.05">${rico(b.titulo)}</div></div>${b.xp ? `<div style="margin-left:auto">${moeda(b.xp)}</div>` : ''}</div>
      ${lista(b.texto).map(t => `<p style="${TEXTO};font-size:12.8px;font-weight:600;line-height:1.5;margin:10px 0 0;color:#FFE4EF">${rico(t)}</p>`).join('')}
      <div style="display:flex;flex-direction:column;gap:9px;margin-top:12px">${lista(b.perguntas).map((q, i) => `<div style="background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px"><div style="${TEXTO};font-size:12.4px;font-weight:700;line-height:1.4"><span style="${TITULO};color:${COR.azulClaro};margin-right:6px">${String.fromCharCode(97 + i)})</span>${rico(q)}</div><div style="border-bottom:1.5px dashed rgba(255,184,212,.5);height:22px"></div><div style="border-bottom:1.5px dashed rgba(255,184,212,.5);height:22px"></div></div>`).join('')}</div></div>`,
  // Checklist de conquistas: itens [texto] com caixinha.
  conquistas: b => `${b.titulo ? h3(b.titulo) : ''}<div style="display:grid;grid-template-columns:repeat(${b.colunas || 2},1fr);gap:8px 16px">${lista(b.itens).map(t => `<div style="display:flex;gap:9px;align-items:center;${TEXTO};font-size:12.4px;font-weight:700;color:${COR.navy}"><span style="flex:none;width:20px;height:20px;border-radius:6px;border:2.5px solid ${COR.azul};background:#fff"></span>${rico(t)}</div>`).join('')}</div>`,
};

const ICONES = {
  controle: c => `<path d="M10 22h28a8 8 0 0 1 7.6 10.6l-2.4 7A5 5 0 0 1 34.6 41L30 34H18l-4.6 7a5 5 0 0 1-8.6-1.4l-2.4-7A8 8 0 0 1 10 22z" fill="${c}"/><rect x="11" y="27" width="9" height="3" rx="1.5" fill="#4A1236"/><rect x="14" y="24" width="3" height="9" rx="1.5" fill="#4A1236"/><circle cx="33" cy="26.5" r="2" fill="#4A1236"/><circle cx="37" cy="30.5" r="2" fill="#4A1236"/>`,
  estrela: c => `<path d="M24 4l5.9 12.4 13.6 1.7-10 9.4 2.6 13.5L24 34.4 11.9 41l2.6-13.5-10-9.4 13.6-1.7z" fill="${c}"/>`,
  raio: c => `<path d="M27 3L9 27h13l-3 18 19-25H25z" fill="${c}"/>`,
  coroa: c => `<path d="M5 15l10 9 9-15 9 15 10-9-4 24H9z" fill="${c}"/><rect x="9" y="40" width="30" height="4" rx="2" fill="${c}"/>`,
  coracao: c => `<path d="M24 42S5 30 5 17a10 10 0 0 1 19-4.5A10 10 0 0 1 43 17c0 13-19 25-19 25z" fill="${c}"/>`,
};
const icone = (n, px, c) => `<svg viewBox="0 0 48 48" width="${px}" height="${px}" style="flex:none">${ICONES[n](c)}</svg>`;
const moeda = xp => `<span style="flex:none;display:inline-flex;align-items:center;gap:6px;background:${COR.ouro};color:${COR.navy};border-radius:999px;padding:5px 12px 5px 6px;${TITULO};font-size:15px;box-shadow:0 3px 0 #D99A12"><span style="width:22px;height:22px;border-radius:50%;background:#FFE08A;border:2px solid #D99A12;display:flex;align-items:center;justify-content:center;font-size:10px">XP</span>+${esc(xp)}</span>`;
const caixaJogo = (b, ic, cor, fundo, rot) => `<div style="display:flex;gap:14px;align-items:flex-start;background:${fundo};border:2.5px solid ${cor};border-radius:16px;padding:12px 16px">
    ${icone(ic, 30, cor)}<div><div style="${TEXTO};font-size:10px;font-weight:900;letter-spacing:.18em;text-transform:uppercase;color:${cor === COR.ouro ? '#B07A00' : cor}">${esc(b.rotulo || rot)}</div>
    ${b.titulo ? `<div style="${TITULO};font-size:${b.ts || 17}px;line-height:1.1;color:${COR.navy};margin:2px 0 3px">${rico(b.titulo)}</div>` : ''}
    ${lista(b.texto).map(t => `<div style="${TEXTO};font-size:${b.px || 12.6}px;font-weight:600;line-height:1.45;color:${COR.navy}">${rico(t)}</div>`).join('')}</div></div>`;

const faixa = (p, n) => `<div style="position:absolute;left:0;right:0;top:0;height:132px;background:linear-gradient(160deg,${COR.azul},${COR.azulFundo});overflow:hidden">
    ${anel(W - 120, -110, 220, 30)}${textura(true)}
    <div style="position:absolute;left:${M}px;top:24px;width:76px;height:76px;border-radius:22px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 6px 0 rgba(0,0,0,.15)"><span style="${TEXTO};font-size:8.5px;font-weight:900;letter-spacing:.14em;color:${COR.azul}">${esc(p.selo || 'FASE')}</span><span style="${TITULO};font-size:34px;line-height:1;color:${COR.navy}">${esc(p.fase ?? String(n).padStart(2, '0'))}</span></div>
    <div style="position:absolute;left:${M + 96}px;top:26px;right:${M + 20}px">
      ${kick(p.rotulo || '', COR.off)}
      <div style="${TITULO};font-size:${p.ts || 32}px;line-height:1.05;color:#fff;margin-top:5px">${rico(p.titulo, COR.navyFundo)}</div>
      ${p.progresso != null ? `<div style="display:flex;align-items:center;gap:10px;margin-top:9px"><div style="flex:1;max-width:330px;height:10px;border-radius:999px;background:rgba(255,255,255,.3);overflow:hidden"><div style="width:${p.progresso}%;height:100%;background:${COR.ouro}"></div></div><span style="${TEXTO};font-size:10px;font-weight:900;letter-spacing:.12em;color:#fff">${p.progresso}% DA JORNADA</span>${p.xp ? moeda(p.xp) : ''}</div>` : ''}</div></div>`;

function capaCarimbo(c) {
  const linha = w => `<div style="height:7px;width:${w}%;background:#F8D3E3;border-radius:4px;margin:9px 0"></div>`;
  return `<section class="pagina" style="background:${COR.papel}">
    ${anel(W - 210, -150, 420, 54)}
    <div style="position:absolute;left:${M}px;top:58px;${TEXTO};font-size:12px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff;background:${COR.vermelho};padding:7px 13px;border-radius:6px;z-index:3">${esc(c.rotulo)}</div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:118px;z-index:3">
      ${c.pre ? `<div style="${TITULO};font-size:40px;line-height:1;color:${COR.azul}">${rico(c.pre)}</div>` : ''}
      <div style="${TITULO};font-size:${c.ts || 92}px;line-height:.95;color:${COR.navy};margin-top:8px">${lista(c.titulo).map(l => rico(l, COR.azul)).join('<br>')}</div></div>
    <div style="position:absolute;left:150px;top:470px;width:470px;height:430px;background:#fff;border-radius:10px;box-shadow:0 26px 60px rgba(120,20,70,.18);border:2px solid #F8D3E3;transform:rotate(-4deg);padding:34px 40px;z-index:2">
      <div style="${TEXTO};font-size:11px;font-weight:800;letter-spacing:.18em;color:#B07A93">DIÁRIO OFICIAL</div>
      <div style="${TITULO};font-size:30px;color:${COR.navy};margin:10px 0 14px">${esc(c.lei || 'Lei nº 0.000')}</div>
      ${[96, 88, 92, 70, 94, 84, 90, 60, 86, 78].map(linha).join('')}
      <div style="position:absolute;left:40px;right:40px;bottom:30px;display:flex;gap:8px">${lista(c.chips).map(t => `<span style="${TITULO};font-size:18px;color:${COR.azul};border:2px solid ${COR.azul};border-radius:6px;padding:4px 9px">${esc(t)}</span>`).join('')}</div>
    </div>
    <div style="position:absolute;left:250px;top:600px;transform:rotate(-14deg);border:7px solid ${COR.vermelho};border-radius:12px;padding:10px 20px;${TITULO};font-size:46px;line-height:1;color:${COR.vermelho};background:rgba(255,255,255,.55);z-index:4;letter-spacing:.02em">${esc(c.carimbo || 'Inconstitucional')}</div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:96px;${TEXTO};font-size:15px;font-weight:600;line-height:1.45;color:${COR.navy};z-index:3">${rico(c.sub || '')}</div>
    <div style="position:absolute;left:${M}px;bottom:52px;${TEXTO};font-size:13px;font-weight:800;letter-spacing:.06em;color:${COR.azul};z-index:3">${esc(c.autor || 'Por Líbero Filho')} · ${PERFIL}</div>
    ${textura(false)}</section>`;
}

function capa(c) {
  const fases = lista(c.fases), n = fases.length;
  const pos = fases.map((_, i) => [i % 2 ? 470 : 130, 0]);
  return `<section class="pagina" style="background:linear-gradient(165deg,#F25C97 0%,${COR.azul} 38%,${COR.azulFundo} 100%)">
    ${textura(true)}${anel(W - 230, -170, 480, 64)}${anel(-210, 820, 330, 46)}
    <div style="position:absolute;left:${M}px;top:52px;display:flex;align-items:center;gap:10px;z-index:3"><span style="${TEXTO};font-size:12px;font-weight:900;letter-spacing:.2em;text-transform:uppercase;color:${COR.azulFundo};background:#fff;padding:7px 13px;border-radius:999px">${esc(c.rotulo)}</span>
      <span style="display:flex;gap:4px">${[1, 2, 3].map(() => icone('coracao', 22, '#fff')).join('')}</span></div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:${c.y || 112}px;z-index:3">
      ${c.pre ? `<div style="${TITULO};font-size:30px;line-height:1;color:${COR.off}">${rico(c.pre)}</div>` : ''}
      <div style="${TITULO};font-size:${c.ts || 84}px;line-height:.95;color:#fff;margin-top:6px;text-shadow:0 5px 0 rgba(90,0,40,.25)">${lista(c.titulo).map(l => rico(l, COR.navy)).join('<br>')}</div>
      ${c.sub ? `<p style="${TEXTO};font-size:15px;font-weight:700;line-height:1.45;color:${COR.off};margin-top:16px;max-width:600px">${rico(c.sub)}</p>` : ''}</div>
    <div style="position:absolute;left:${M}px;right:${M}px;top:${c.mapaY || 470}px;z-index:3">
      <div style="${TEXTO};font-size:11px;font-weight:900;letter-spacing:.2em;text-transform:uppercase;color:#fff;margin-bottom:10px">Mapa da jornada</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px 16px">${fases.map((f, i) => `<div style="display:flex;align-items:center;gap:12px;background:${i === n - 1 ? COR.navy : '#fff'};border-radius:16px;padding:10px 14px;box-shadow:0 6px 0 rgba(90,0,40,.22)">
        <span style="flex:none;width:42px;height:42px;border-radius:50%;background:${i === n - 1 ? COR.ouro : COR.azul};color:${i === n - 1 ? COR.navy : '#fff'};${TITULO};font-size:20px;display:flex;align-items:center;justify-content:center">${i === n - 1 ? icone('coroa', 26, COR.navy) : i + 1}</span>
        <span style="${TEXTO};font-size:12.6px;font-weight:800;line-height:1.25;color:${i === n - 1 ? '#fff' : COR.navy}">${esc(f)}</span></div>`).join('')}</div></div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:96px;display:flex;gap:12px;z-index:3">${lista(c.numeros).map(x => `<div style="flex:1;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.5);border-radius:14px;padding:10px 14px;color:#fff"><div style="${TITULO};font-size:26px;line-height:1">${esc(x.numero)}</div><div style="${TEXTO};font-size:10.5px;font-weight:800;line-height:1.3;margin-top:3px">${esc(x.texto)}</div></div>`).join('')}</div>
    <div style="position:absolute;left:${M}px;bottom:52px;${TEXTO};font-size:13px;font-weight:900;letter-spacing:.08em;color:#fff;z-index:3">${esc(c.autor || PERFIL)}</div>
    <div style="position:absolute;right:${M}px;bottom:46px;${TEXTO};font-size:12px;font-weight:800;color:#fff;z-index:3;display:flex;align-items:center;gap:8px">Jogador(a): <span style="display:inline-block;width:170px;border-bottom:2px solid #fff"></span></div></section>`;
}

function pagina(p, n, total) {
  if (p.tipo === 'capa') return capa(p);
  const fundo = p.escura ? `radial-gradient(120% 90% at 100% 0%,#6B1D4E 0%,${COR.navyFundo} 60%)` : COR.papel;
  return `<section class="pagina" style="background:${fundo}">${textura(!!p.escura)}${p.escura ? '' : faixa(p, n)}
    <div class="conteudo" style="position:absolute;left:${M}px;right:${M}px;top:${p.escura ? 70 : 158}px;bottom:70px;display:flex;flex-direction:column;gap:${p.gap ?? 20}px">
      ${lista(p.blocos).map(b => (BLOCOS[b.tipo] || BLOCOS.texto)(b)).join('')}</div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:30px;display:flex;justify-content:space-between;${TEXTO};font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${p.escura ? '#E7A9C6' : '#B07A93'}">
      <span>${PERFIL}</span><span>${esc(p.rodape || '')}${n ? ` · ${n}/${total}` : ''}</span></div>
    </section>`;
}

const id = process.argv[2];
if (!id) { console.error('uso: node guia.mjs <id>'); process.exit(1); }
const guia = JSON.parse(fs.readFileSync(path.join(root, 'guias', `${id}.json`), 'utf8'));
const pags = guia.paginas;
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(guia.titulo)}</title><link href="${FONTES}" rel="stylesheet">
<style>@page{size:210mm 297mm;margin:0}*{box-sizing:border-box}body{margin:0;${TEXTO};-webkit-font-smoothing:antialiased;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pagina{position:relative;width:${W}px;height:${H}px;overflow:hidden;break-after:page}
@media print{*{box-shadow:none!important}[style*="mix-blend-mode"]{display:none!important}}</style></head><body>
${pags.map((p, i) => pagina(p, i, pags.length - 1)).join('\n')}</body></html>`;

const out = path.join(root, 'saida', id);
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(root, 'build', `${id}.html`), html);
const proxy = process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, proxy });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1080 / W });
await page.goto('file://' + path.join(root, 'build', `${id}.html`), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
// Confere se algum conteúdo passou do pé da página.
const avisos = await page.evaluate(() => [...document.querySelectorAll('.pagina')].flatMap((s, i) => {
  const c = s.querySelector(".conteudo");
  return c && c.scrollHeight > c.clientHeight + 1 ? [`página ${i + 1}: conteúdo passa ${c.scrollHeight - c.clientHeight}px`] : [];
}));
await page.pdf({ path: path.join(out, `${id}.pdf`), preferCSSPageSize: true, printBackground: true });
const secs = await page.$$('.pagina');
for (let i = 0; i < secs.length; i++) await secs[i].screenshot({ path: path.join(out, `${i + 1}.png`) });
await browser.close();
avisos.forEach(a => console.log('⚠', a));
console.log(avisos.length ? '✗' : '✓', id, `(${secs.length} páginas)`);
