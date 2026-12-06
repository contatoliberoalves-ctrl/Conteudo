// Mapas mentais do Concurso com Líbero: ficha de revisão visual em A4 deitada (1754×1240 = 150 dpi).
// Uso: node mapas/mapa.mjs <pasta do pack> [filtro]   (ex.: node mapas/mapa.mjs kits/tj-sp/mapas penal)
// Cada mapa é um .json em <pack>/<NN-materia>/<NN-tema>.json; saída em <pack>/saida/ (PNG 300 dpi + PDF por mapa,
// PDF por matéria e PDF completo). Formato dos dados: mapas/README.md.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, resolve, basename, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { marca } from '../template.mjs';

const AQUI = dirname(fileURLToPath(import.meta.url));
export const W = 1754, H = 1240;
export const FONTES = 'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Sora:wght@600;800&family=Barlow+Condensed:ital,wght@0,700;0,800;0,900;1,800&family=Nunito:wght@600;700;800;900&family=Caveat:wght@700&display=swap';
const INK = '#04312C', VERDE = '#0BA457';
const COR = { verde: '#0BA457', azul: '#1F6AD6', teal: '#009A8C', roxo: '#7446CF', vermelho: '#E5484D', ink: INK, laranja: '#E07B00' };
const cor = (c, d = 'verde') => COR[c] || c || COR[d];
const url = (p) => pathToFileURL(p).href;
const ICONES = new Set(readdirSync(resolve(AQUI, 'ic')).map((f) => f.replace('.png', '')));
const BONECOS = Object.fromEntries(existsSync(resolve(AQUI, 'bonecos')) ? readdirSync(resolve(AQUI, 'bonecos')).map((f) => [f.replace(/^\d+_|\.png$/g, ''), resolve(AQUI, 'bonecos', f)]) : []);
const avisos = [];
const ic = (n, s = 64, st = '') => {
  if (!ICONES.has(n)) { avisos.push(`ícone inexistente: ${n}`); n = 'estrela'; }
  // contorno já desenhado no arquivo (ic-contorno/): sem filtro, o PDF reaproveita a mesma imagem em todas as páginas
  const k = s * 1.075;
  return `<img src="${url(resolve(AQUI, 'ic-contorno', n + '.png'))}" style="width:${k}px;height:${k}px;margin:${(s - k) / 2}px;object-fit:contain;${st}">`;
};
const boneco = (n, st) => (BONECOS[n] ? `<img src="${url(BONECOS[n])}" style="${st}">` : '');

// marcação: **azul** !!vermelho!! ==marca-texto== __verde__
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rico = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<b style="color:#1F6AD6">$1</b>')
  .replace(/!!(.+?)!!/g, '<b style="color:#E5484D">$1</b>')
  .replace(/==(.+?)==/g, '<span class="hl">$1</span>')
  .replace(/__(.+?)__/g, `<b style="color:${VERDE}">$1</b>`)
  .replace(/\n/g, '<br>');
// subtítulo da faixa escura: **menta** !!amarelo!! ~~rosa~~
const ricoFaixa = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<span style="color:#B9FFF1">$1</span>').replace(/!!(.+?)!!/g, '<span style="color:#FFB511">$1</span>').replace(/~~(.+?)~~/g, '<span style="color:#FF8A8D">$1</span>');

const caixa = (x, y, w, h, c, titulo, icn, corpo, o = {}) => `<div class="cx" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-color:${c};background:linear-gradient(180deg,#fff 55%,${c}12);${o.dash ? 'border-style:dashed;' : ''}">
  <div class="tab" style="background:linear-gradient(180deg,${c},${c}E0);${o.esq ? 'left:18px;transform:none' : ''}"><span class="bola" style="color:${c}">${ic(icn, 34)}</span>${esc(titulo)}</div><div class="corpo fit">${corpo}</div></div>`;
const li = (icn, html) => `<div class="li">${ic(icn || 'check', 24)}<div>${html}</div></div>`;

// ── diagramas da área central (720×262)
const DIAG = {
  fluxo: (d) => {
    const n = d.etapas.length, gap = 22, w = (720 - gap * (n - 1)) / n;
    return `<div style="display:flex;gap:${gap}px;height:${(d.rodape ? 212 : 248) - (d.titulo ? 28 : 0)}px;align-items:stretch">${d.etapas.map((e, i) => `<div style="position:relative;flex:0 0 ${w}px;border:3px solid ${cor(e.cor, ['verde', 'azul', 'teal', 'roxo', 'laranja'][i % 5])};border-radius:16px;background:#fff;padding:30px 10px 8px;text-align:center">
      <div style="position:absolute;left:50%;top:-18px;transform:translateX(-50%);width:36px;height:36px;border-radius:50%;background:${cor(e.cor, ['verde', 'azul', 'teal', 'roxo', 'laranja'][i % 5])};color:#fff;font:900 22px/36px 'Big Shoulders Display'">${i + 1}</div>
      ${ic(e.ic, n > 4 ? 46 : 54)}<div style="font:800 ${n > 4 ? 18 : 21}px/1.02 'Barlow Condensed';color:${INK};text-transform:uppercase;margin-top:4px">${esc(e.t)}</div><div class="fit" style="font:700 ${n > 4 ? 13.5 : 14.5}px/1.25 Nunito;color:#2B3542;margin-top:4px;height:${(d.rodape ? 76 : 112) - (d.titulo ? 28 : 0)}px;overflow:hidden">${rico(e.d)}</div>
      ${i < n - 1 ? `<div style="position:absolute;right:-${gap + 3}px;top:50%;width:${gap + 6}px;text-align:center;font:900 24px/1 'Barlow Condensed';color:${INK};transform:translateY(-50%);z-index:2">➜</div>` : ''}</div>`).join('')}</div>${d.rodape ? `<div style="margin-top:12px;text-align:center;font:800 16.5px Nunito;color:${INK}">${ic('ferramentas', 22, 'vertical-align:-5px;margin-right:6px')}${rico(d.rodape)}</div>` : ''}`;
  },
  versus: (d) => {
    const lado = (s, c) => `<div style="flex:1;border:3px solid ${c};border-radius:18px;background:linear-gradient(180deg,#fff 50%,${c}14);padding:12px 16px">
      <div style="display:flex;align-items:center;gap:10px">${ic(s.ic, 52)}<div style="font:900 30px/1 'Big Shoulders Display';color:${c};text-transform:uppercase">${esc(s.t)}</div></div>
      <div class="fit" style="font:700 15.5px/1.32 Nunito;color:#1B2230;margin-top:8px;height:${d.rodape ? 126 : 162}px;overflow:hidden">${s.d.map((x) => `<div style="display:flex;gap:6px;margin-bottom:4px"><span style="color:${c};font-weight:900">●</span><div>${rico(x)}</div></div>`).join('')}</div></div>`;
    return `<div style="display:flex;gap:44px;position:relative">${lado(d.a, cor(d.a.cor, 'vermelho'))}${lado(d.b, cor(d.b.cor, 'verde'))}
      <div style="position:absolute;left:50%;top:${d.rodape ? 92 : 108}px;transform:translate(-50%,-50%) rotate(-6deg);width:62px;height:62px;border-radius:50%;background:#FFB511;border:4px solid #fff;box-shadow:0 0 0 3px ${INK};display:grid;place-items:center;font:900 28px 'Big Shoulders Display';color:${INK}">${esc(d.centro || 'VS')}</div></div>${d.rodape ? `<div style="margin-top:10px;text-align:center;font:800 16.5px Nunito;color:${INK}">${rico(d.rodape)}</div>` : ''}`;
  },
  linha: (d) => {
    const n = d.marcos.length, x0 = 40, x1 = 680, step = (x1 - x0) / Math.max(1, n - 1);
    const pos = (i) => (n === 1 ? 360 : x0 + i * step);
    const lw = Math.min(200, step + 30);
    return `<div style="position:relative;height:262px">
      <svg width="720" height="262" style="position:absolute;inset:0"><defs><marker id="pt" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker></defs>
      <line x1="10" y1="${d.rodape ? 118 : 131}" x2="712" y2="${d.rodape ? 118 : 131}" stroke="${INK}" stroke-width="5" stroke-linecap="round" marker-end="url(#pt)"/>
      ${d.marcos.map((m, i) => `<circle cx="${pos(i)}" cy="${d.rodape ? 118 : 131}" r="11" fill="${cor(m.cor, ['verde', 'azul', 'teal', 'roxo', 'laranja', 'vermelho'][i % 6])}" stroke="${INK}" stroke-width="3.5"/>`).join('')}</svg>
      ${d.marcos.map((m, i) => { const cima = i % 2 === 0; const y = d.rodape ? 118 : 131; return `<div style="position:absolute;left:${Math.min(720 - lw, Math.max(0, pos(i) - lw / 2))}px;width:${lw}px;${cima ? `bottom:${262 - y + 20}px` : `top:${y + 20}px`};text-align:center">
        ${m.ic ? ic(m.ic, 38) : ''}<div style="font:900 23px/1 'Big Shoulders Display';color:${cor(m.cor, ['verde', 'azul', 'teal', 'roxo', 'laranja', 'vermelho'][i % 6])};text-transform:uppercase">${esc(m.t)}</div><div style="font:700 15px/1.22 Nunito;color:#2B3542;margin-top:2px">${rico(m.d)}</div></div>`; }).join('')}
      ${d.rodape ? `<div style="position:absolute;left:0;right:0;bottom:0;text-align:center;font:800 16px Nunito;color:${INK}">${rico(d.rodape)}</div>` : ''}</div>`;
  },
  arvore: (d) => {
    const n = d.ramos.length; const cols = n <= 4 ? 2 : 3; const pos = [];
    const esq = Math.ceil(n / 2);
    d.ramos.forEach((r, i) => pos.push(i < esq ? { lado: 'e', k: i, tot: esq } : { lado: 'd', k: i - esq, tot: n - esq }));
    const ch = (r, i) => { const p = pos[i]; const hh = 262 / p.tot; const top = p.k * hh + (hh - Math.min(hh - 6, 118)) / 2; const c = cor(r.cor, ['verde', 'azul', 'teal', 'roxo', 'laranja', 'vermelho'][i % 6]);
      return `<div style="position:absolute;${p.lado === 'e' ? 'left:0' : 'right:0'};top:${top}px;width:236px;max-height:${Math.min(hh - 6, 118)}px;border:2.5px solid ${c};border-left-width:${p.lado === 'e' ? 9 : 2.5}px;border-right-width:${p.lado === 'd' ? 9 : 2.5}px;border-radius:12px;background:#fff;padding:5px 10px;overflow:hidden">
        <div style="font:900 20px/1.05 'Big Shoulders Display';color:${c};text-transform:uppercase">${esc(r.t)}</div><div style="font:700 14.5px/1.22 Nunito;color:#2B3542">${rico(r.d)}</div></div>`; };
    const linhas = d.ramos.map((r, i) => { const p = pos[i]; const hh = 262 / p.tot; const y = p.k * hh + hh / 2; const c = cor(r.cor, ['verde', 'azul', 'teal', 'roxo', 'laranja', 'vermelho'][i % 6]);
      return p.lado === 'e' ? `<path d="M236 ${y} C 280 ${y}, 290 131, 300 131" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>` : `<path d="M484 ${y} C 440 ${y}, 430 131, 420 131" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }).join('');
    return `<div style="position:relative;height:262px"><svg width="720" height="262" style="position:absolute;inset:0">${linhas}</svg>
      <div style="position:absolute;left:290px;top:66px;width:140px;height:130px;border-radius:50%;background:${INK};border:5px solid ${VERDE};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6px">${ic(d.centro.ic, 46)}<div style="font:900 17px/1 'Big Shoulders Display';color:#fff;text-transform:uppercase;margin-top:4px">${esc(d.centro.t)}</div></div>
      ${d.ramos.map(ch).join('')}</div>`;
  },
};

// usados também pelo mapa infinito (mapas/infinito.mjs)
export { INK, VERDE, COR, cor, ic, boneco, BONECOS, esc, rico, ricoFaixa, caixa, li, DIAG, avisos };

export const pagina = (m) => {
  const [t1, t2] = String(m.tema).includes('|') ? m.tema.split('|') : [m.tema, ''];
  const bc = m.bonecos || {};
  const caixas = m.caixas || [];
  const quarta = m.tabela ? (() => {
    const tb = m.tabela; const c1 = cor(tb.cores?.[0], 'vermelho'), c2 = cor(tb.cores?.[1], 'verde');
    return `<div class="cx" style="left:1306px;top:586px;width:402px;height:306px;border-color:${INK};padding:34px 14px 10px;background:#fff">
      <div class="tab" style="background:${INK}"><span class="bola" style="color:${INK}">${ic(tb.icone || 'lupa', 34)}</span>${esc(tb.titulo)}</div>
      <div class="fit" style="height:100%;overflow:hidden"><table><tr><th style="background:${INK}"></th><th style="background:${c1}">${esc(tb.cab[0])}</th><th style="background:${c2}">${esc(tb.cab[1])}</th></tr>
      ${tb.linhas.map((l) => `<tr><td>${esc(l[0])}</td><td>${rico(l[1])}</td><td>${rico(l[2])}</td></tr>`).join('')}</table></div></div>`;
  })() : caixaG(1306, 402, caixas[3]);
  function caixaG(x, w, c) {
    if (!c) return '';
    const k = cor(c.cor, 'verde');
    return caixa(x, 586, w, 306, k, c.titulo, c.icone, `${c.sigla ? `<div style="font:900 30px/1 'Barlow Condensed';color:${k};margin:0 0 8px;text-align:center">${esc(c.sigla)}</div>` : ''}${c.intro ? `<p>${rico(c.intro)}</p>` : ''}${(c.itens || []).map((it) => li(it.ic, rico(it.t))).join('')}${c.nota ? `<p style="margin-top:6px">${rico(c.nota)}</p>` : ''}`);
  }
  const cc = m.comoCai || {};
  const bq = bc.quiz === false ? '' : (bc.quiz || (cc.gabarito === 'CERTO' ? 'certo' : 'errado'));
  const f = m.formula || [];
  return `<style>
  .folha{position:absolute;inset:18px;background:#fff;border-radius:16px}
  .cx{position:absolute;border:3px solid;border-radius:20px;padding:36px 18px 12px}
  .tab{position:absolute;left:50%;transform:translateX(-50%);top:-21px;display:inline-flex;white-space:nowrap;align-items:center;gap:8px;color:#fff;font:800 25px/1 'Barlow Condensed';letter-spacing:.03em;text-transform:uppercase;padding:6px 18px 6px 8px;border-radius:10px;box-shadow:0 3px 0 rgba(0,0,0,.20)}
  .bola{display:grid;place-items:center;width:40px;height:40px;margin:-10px 0 -10px -16px;background:#fff;border:3px solid currentColor;border-radius:50%}
  .bola img{width:28px!important;height:28px!important}
  .corpo{font:700 16.5px/1.33 Nunito;color:#1B2230;height:100%;overflow:hidden}
  .corpo p{margin:0 0 6px}
  .li{display:flex;gap:8px;align-items:flex-start;margin-bottom:5px}
  .li img{flex:0 0 auto;margin-top:-1px}
  .hl{background:linear-gradient(transparent 52%,#7FF0D9AA 52%,#7FF0D9AA 92%,transparent 92%);font-weight:900}
  table{border-collapse:separate;border-spacing:0;width:100%;font:700 15px/1.22 Nunito;border:2px solid #D5DBE5;border-radius:10px;overflow:hidden}
  td,th{border-bottom:2px solid #E3E7EE;padding:5px 8px;text-align:left;vertical-align:top}
  tr:last-child td{border-bottom:0}
  td:first-child{font:800 16px/1.05 'Barlow Condensed';color:${INK};text-transform:uppercase;background:#EAF6F1;width:72px}
  th{font:800 18px 'Barlow Condensed';color:#fff;letter-spacing:.03em;text-transform:uppercase}
  .ck{display:inline-flex;align-items:center;gap:8px;margin-right:22px}
  .ck i{width:22px;height:22px;border:3px solid ${INK};border-radius:5px;display:inline-block;background:#fff;flex:0 0 auto}
  .raios{font:900 30px 'Barlow Condensed';color:${INK}}
  </style>
  <div class="folha"></div>
  <div style="position:absolute;left:18px;right:18px;top:18px;height:70px;display:flex;align-items:center;justify-content:space-between;padding:0 34px">
    ${marca(30, INK, VERDE)}
    <div style="font:900 30px 'Big Shoulders Display';letter-spacing:.08em;color:${INK}">${esc(m.serie || 'MAPAS DO EDITAL')} <span style="color:#00B8AE">·</span> <span style="color:${VERDE}">${esc(m.concurso || 'REVISÃO VISUAL')}</span></div>
    <div style="font:800 18px 'Barlow Condensed';letter-spacing:.12em;color:${INK};border:2.5px solid ${VERDE};border-radius:8px;padding:4px 12px 3px;text-transform:uppercase">${esc(m.materia)}</div></div>
  <div style="position:absolute;left:18px;right:18px;top:90px;height:4px;background:linear-gradient(90deg,#0BA457,#00D2C8);border-radius:2px"></div>
  <div id="titulo" style="position:absolute;left:420px;right:210px;top:104px;height:112px;display:flex;align-items:center;justify-content:center;text-align:center;font:900 112px/0.92 'Big Shoulders Display';text-transform:uppercase;letter-spacing:-.005em;color:${INK}"><div>${esc(t1)} <span style="color:${VERDE}">${esc(t2)}</span></div></div>
  <div style="position:absolute;left:420px;right:210px;top:222px;display:flex;justify-content:center"><div style="background:${INK};color:#fff;padding:6px 22px 4px;font:800 25px 'Barlow Condensed';letter-spacing:.02em;border-radius:8px;transform:rotate(-1deg);box-shadow:4px 4px 0 ${VERDE};white-space:nowrap">${ricoFaixa(m.subtitulo)}</div></div>
  <div style="position:absolute;left:226px;top:112px">${ic((m.decor || [])[0] || 'lampada', 80, 'transform:rotate(-14deg)')}</div><div class="raios" style="position:absolute;left:200px;top:112px;transform:rotate(-30deg)">\\ ·</div>
  <div style="position:absolute;left:280px;top:168px">${ic((m.decor || [])[1] || 'pergaminho', 104, 'transform:rotate(-10deg)')}</div>
  <div class="raios" style="position:absolute;left:120px;top:128px;transform:rotate(14deg);color:${VERDE}">//</div>
  ${boneco(bc.topo || 'apontando_esquerda', 'position:absolute;right:46px;top:96px;height:196px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.15))')}
  ${!bc.topo || BONECOS[bc.topo] ? '' : ''}
  <div style="position:absolute;left:60px;top:200px">${ic((m.decor || [])[2] || 'lapis', 60, 'transform:rotate(-30deg)')}</div>

  ${caixa(46, 316, 440, 230, INK, m.frase?.titulo || 'Em uma frase', m.frase?.icone || 'chave', `<div style="font-size:18.5px">${rico(m.frase?.texto || m.frase)}</div>`, { dash: 1, esq: 1 })}
  <div style="position:absolute;left:510px;top:${m.diagrama?.tipo === 'fluxo' || m.diagrama?.tipo === 'versus' ? 300 : 290}px;width:720px;height:262px">${m.diagrama ? (m.diagrama.titulo ? `<div style="position:absolute;left:0;right:0;top:-14px;text-align:center;font:700 26px/1 Caveat;color:${INK}">${esc(m.diagrama.titulo)}</div>` : '') + `<div style="position:absolute;inset:${m.diagrama.titulo ? (m.diagrama.tipo === 'fluxo' ? 30 : 18) : 0}px 0 0 0">${DIAG[m.diagrama.tipo](m.diagrama)}</div>` : ''}</div>
  <div style="position:absolute;left:1262px;top:316px;width:446px;height:236px;background:#D9FFF6;border:2px solid #9EEADB;transform:rotate(1.6deg);box-shadow:0 10px 16px rgba(0,0,0,.14);padding:24px 24px 14px">
    <div style="position:absolute;left:160px;top:-14px;width:120px;height:28px;background:rgba(255,181,17,.55);transform:rotate(-3deg)"></div>
    <div style="position:absolute;right:16px;top:12px">${ic('estrela', 34)}</div>
    <div style="font:800 25px 'Barlow Condensed';color:${INK};letter-spacing:.03em;margin-bottom:4px;text-decoration:underline 3px ${VERDE};text-underline-offset:4px;text-transform:uppercase">${esc(m.banca?.titulo || 'O que a banca quer')}</div>
    <div class="fit" style="font:700 19px/1.4 Nunito;color:#1B2230;height:160px;overflow:hidden">${rico(m.banca?.texto || m.banca)}</div></div>

  ${caixaG(46, 400, caixas[0])}${caixaG(466, 400, caixas[1])}${caixaG(886, 400, caixas[2])}${quarta}

  ${f.length ? `<div style="position:absolute;left:46px;right:46px;top:906px;display:flex;justify-content:center;gap:16px;align-items:center;font:800 25px 'Barlow Condensed';letter-spacing:.02em" id="formula">
    <span class="raios">≡</span>${f.map((t, i) => `${i ? `<span style="color:${INK};font-size:30px">${esc(m.formulaSep || '·')}</span>` : ''}<span style="background:${i % 2 ? VERDE : INK};color:${i % 2 ? '#fff' : '#B9FFF1'};padding:5px 16px;border-radius:9px;white-space:nowrap">${esc(t)}</span>`).join('')}<span class="raios">≡</span></div>` : ''}

  ${caixa(46, 984, 400, 172, INK, 'Como cai na questão', 'pergunta', `<div style="display:flex;gap:10px;height:100%"><div class="fit" style="flex:1;font-size:17px;height:100%;overflow:hidden">“${rico(cc.enunciado)}” <b style="color:${cc.gabarito === 'CERTO' ? VERDE : '#E5484D'}">${esc(cc.gabarito || '')}.</b> ${rico(cc.explicacao)}</div>${bq && BONECOS[bq] ? '<div style="flex:0 0 92px"></div>' : ''}</div>`, { esq: 1 })}
  ${bq && BONECOS[bq] ? `<div style="position:absolute;left:336px;top:1000px;width:108px;height:152px;display:flex;justify-content:center;align-items:flex-end;z-index:5">${boneco(bq, 'height:150px')}</div>` : ''}
  ${caixa(466, 984, 400, 172, COR.teal, m.exemplo?.titulo || 'Exemplo do Líbero', 'servidor', `<div style="font-size:17.5px">${rico(m.exemplo?.texto || m.exemplo)}</div>`, { esq: 1 })}
  ${caixa(886, 984, 400, 172, COR.vermelho, 'Cuidado: pegadinha', 'aviso', `<div style="font-size:17.5px">${rico(m.pegadinha)}</div>`, { esq: 1 })}
  ${caixa(1306, 984, 402, 172, COR.roxo, m.passosTitulo || 'Passo mental', 'cerebro', `<div style="font-size:16.5px;line-height:1.38">${(m.passos || []).map((p, i) => `${i + 1}. ${rico(p)}`).join('<br>')}</div>`, { esq: 1 })}

  <div style="position:absolute;left:46px;right:46px;top:1170px;border-top:2.5px dashed #C9CEDA;padding-top:8px;display:flex;align-items:center;justify-content:space-between;gap:16px">
    <div style="display:flex;align-items:center;font:800 16px Nunito;color:${INK};white-space:nowrap;overflow:hidden">${ic('alvo', 32, 'margin-right:8px')}<span style="font:800 22px 'Barlow Condensed';letter-spacing:.03em">PARA FIXAR:</span>&nbsp;&nbsp;&nbsp;${(m.fixar || []).map((t) => `<span class="ck"><i></i>${esc(t)}</span>`).join('')}</div>
    <div style="font:700 12.5px Nunito;color:#6B7080;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:560px">${esc(m.fonte || '')}</div></div>`;
};

// encolhe o que não couber (título na largura; caixas na altura)
const ajustar = () => {
  const out = [];
  const t = document.querySelector('#titulo'), ti = t.firstElementChild;
  let fs = 112; while ((ti.scrollWidth > t.clientWidth || ti.offsetHeight > t.clientHeight) && fs > 50) { fs -= 2; t.style.fontSize = fs + 'px'; }
  if (fs <= 50) out.push('título não coube');
  const fo = document.querySelector('#formula'); if (fo) { let s = 25; while (fo.scrollWidth > fo.clientWidth && s > 15) { s -= 1; fo.style.fontSize = s + 'px'; } if (fo.scrollWidth > fo.clientWidth) out.push('fórmula não coube'); }
  document.querySelectorAll('.fit').forEach((el) => {
    let s = parseFloat(getComputedStyle(el.firstElementChild && el.children.length === 1 && el.firstElementChild.style.fontSize ? el.firstElementChild : el).fontSize);
    const alvo = el.children.length === 1 && el.firstElementChild.style.fontSize ? el.firstElementChild : el;
    let g = 0; while (el.scrollHeight > el.clientHeight + 1 && s > 12 && g++ < 40) { s -= 0.5; alvo.style.fontSize = s + 'px'; alvo.querySelectorAll('[style*="font-size"]').forEach((k) => { if (k !== alvo) k.style.fontSize = s + 'px'; }); }
    if (el.scrollHeight > el.clientHeight + 1) out.push('texto não coube: ' + el.textContent.slice(0, 50));
  });
  return out;
};

const html = (m) => `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:297mm 210mm;margin:0}html,body{margin:0;width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#fff}</style></head><body>${pagina(m)}</body></html>`;

export async function renderizar(pack, filtro, opts = {}) {
  const SAIDA = resolve(pack, 'saida'); mkdirSync(resolve(SAIDA, 'png'), { recursive: true }); mkdirSync(resolve(SAIDA, '_html'), { recursive: true }); mkdirSync(resolve(SAIDA, 'pdf'), { recursive: true });
  const cfg = existsSync(resolve(pack, 'pack.json')) ? JSON.parse(readFileSync(resolve(pack, 'pack.json'), 'utf8')) : {};
  const mats = readdirSync(pack).filter((d) => /^\d\d-/.test(d) && statSync(resolve(pack, d)).isDirectory()).sort();
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: opts.escala ?? 2 });
  const relatorio = [];
  for (const mat of mats) {
    const arqs = readdirSync(resolve(pack, mat)).filter((f) => f.endsWith('.json')).sort();
    for (const a of arqs) {
      const id = `${mat}__${a.replace('.json', '')}`;
      if (filtro && !id.includes(filtro)) continue;
      const m = { ...cfg.padrao, ...JSON.parse(readFileSync(resolve(pack, mat, a), 'utf8')) };
      avisos.length = 0;
      const f = resolve(SAIDA, '_html', id + '.html'); writeFileSync(f, html(m));
      await p.goto(url(f), { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      const prob = await p.evaluate(ajustar);
      writeFileSync(resolve(SAIDA, '_html', id + '.fit.html'), await p.evaluate(() => document.body.innerHTML));
      if (opts.png !== false) await p.screenshot({ path: resolve(SAIDA, 'png', id + '.png') });
      await p.pdf({ path: resolve(SAIDA, 'pdf', id + '.pdf'), width: '297mm', height: '210mm', printBackground: true, scale: (297 / 25.4 * 96) / W });
      const tudo = [...avisos, ...prob];
      relatorio.push({ id, problemas: tudo });
      console.log((tudo.length ? '⚠ ' : '✓ ') + id + (tudo.length ? '  ' + tudo.join(' | ') : ''));
    }
  }
  await b.close();
  writeFileSync(resolve(SAIDA, 'relatorio.json'), JSON.stringify(relatorio, null, 1));
  return relatorio;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  await renderizar(resolve(process.argv[2]), process.argv[3], { escala: process.env.ESCALA ? +process.env.ESCALA : 2 });
}
