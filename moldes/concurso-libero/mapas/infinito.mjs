// Mapa mental em carrossel infinito de 3 telas (Instagram 1080×1350 cada), no visual das fichas dos produtos
// (mapas/mapa.mjs): o mesmo .json da ficha A4 vira um painel de 3240×1350 com fundo pontilhado contínuo, cortado em
// 3 slides. Setas pontilhadas atravessam as divisas para o leitor arrastar.
//   Tela 1: título, subtítulo, "Em uma frase", ícones/boneco e "O que a banca quer".
//   Tela 2: diagrama, caixas 1 e 2, fórmula e "Para fixar".
//   Tela 3: caixa 3 (ou a 4ª) e a tabela, "Como cai", "Exemplo", "Pegadinha" e "Passo mental", com a fonte.
// O painel é desenhado em 2160×900 (as medidas da ficha) e fotografado com zoom 1,5.
// Uso: node mapas/infinito.mjs <arquivo.json> <pasta de saída>   (gera 1.png, 2.png, 3.png e painel.png)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { marca } from '../template.mjs';
import { FONTES, INK, VERDE, COR, cor, ic, boneco, BONECOS, esc, rico, ricoFaixa, caixa, li, DIAG, avisos } from './mapa.mjs';

const VW = 2160, VH = 900, P = 720, Z = 1.5;

export function painel(m) {
  const [t1, t2] = String(m.tema).includes('|') ? m.tema.split('|') : [m.tema, ''];
  const bc = m.bonecos || {}, cx = m.caixas || [], cc = m.comoCai || {}, f = m.formula || [];
  const caixaG = (x, y, w, h, c) => {
    if (!c) return '';
    const k = cor(c.cor, 'verde');
    return caixa(x, y, w, h, k, c.titulo, c.icone, `${c.sigla ? `<div style="font:900 30px/1 'Barlow Condensed';color:${k};margin:0 0 8px;text-align:center">${esc(c.sigla)}</div>` : ''}${c.intro ? `<p>${rico(c.intro)}</p>` : ''}${(c.itens || []).map((it) => li(it.ic, rico(it.t))).join('')}${c.nota ? `<p style="margin-top:6px">${rico(c.nota)}</p>` : ''}`);
  };
  const tabela = (x, y, w, h) => {
    const tb = m.tabela; if (!tb) return caixaG(x, y, w, h, cx[3]);
    const c1 = cor(tb.cores?.[0], 'vermelho'), c2 = cor(tb.cores?.[1], 'verde');
    return `<div class="cx" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-color:${INK};padding:34px 12px 10px;background:#fff">
      <div class="tab" style="background:${INK}"><span class="bola" style="color:${INK}">${ic(tb.icone || 'lupa', 34)}</span>${esc(tb.titulo)}</div>
      <div class="fit" style="height:100%;overflow:hidden"><table><tr><th style="background:${INK}"></th><th style="background:${c1}">${esc(tb.cab[0])}</th><th style="background:${c2}">${esc(tb.cab[1])}</th></tr>
      ${tb.linhas.map((l) => `<tr><td>${esc(l[0])}</td><td>${rico(l[1])}</td><td>${rico(l[2])}</td></tr>`).join('')}</table></div></div>`;
  };
  const d = m.diagrama;
  const bTopo = bc.topo && BONECOS[bc.topo];
  const seta = (dd, c = INK) => `<path d="${dd}" fill="none" stroke="${c}" stroke-width="3.5" stroke-dasharray="3 10" stroke-linecap="round" marker-end="url(#ps)" opacity=".6"/>`;
  return `<style>
  .cx{position:absolute;border:3px solid;border-radius:20px;padding:36px 16px 12px}
  .tab{position:absolute;left:50%;transform:translateX(-50%);top:-21px;display:inline-flex;white-space:nowrap;align-items:center;gap:8px;color:#fff;font:800 25px/1 'Barlow Condensed';letter-spacing:.03em;text-transform:uppercase;padding:6px 18px 6px 8px;border-radius:10px;box-shadow:0 3px 0 rgba(0,0,0,.20)}
  .bola{display:grid;place-items:center;width:40px;height:40px;margin:-10px 0 -10px -16px;background:#fff;border:3px solid currentColor;border-radius:50%}
  .bola img{width:28px!important;height:28px!important}
  .corpo{font:700 17.5px/1.33 Nunito;color:#1B2230;height:100%;overflow:hidden}
  .corpo p{margin:0 0 6px}
  .li{display:flex;gap:8px;align-items:flex-start;margin-bottom:6px}
  .li img{flex:0 0 auto;margin-top:-1px}
  .hl{background:linear-gradient(transparent 52%,#7FF0D9AA 52%,#7FF0D9AA 92%,transparent 92%);font-weight:900}
  table{border-collapse:separate;border-spacing:0;width:100%;font:700 16px/1.22 Nunito;border:2px solid #D5DBE5;border-radius:10px;overflow:hidden}
  td,th{border-bottom:2px solid #E3E7EE;padding:5px 7px;text-align:left;vertical-align:top}
  tr:last-child td{border-bottom:0}
  td:first-child{font:800 16px/1.05 'Barlow Condensed';color:${INK};text-transform:uppercase;background:#EAF6F1;width:72px}
  th{font:800 18px 'Barlow Condensed';color:#fff;letter-spacing:.03em;text-transform:uppercase}
  .ck{display:inline-flex;align-items:center;gap:8px;margin:0 16px 6px 0}
  .ck i{width:20px;height:20px;border:3px solid ${INK};border-radius:5px;display:inline-block;background:#fff;flex:0 0 auto}
  .raios{font:900 30px 'Barlow Condensed';color:${INK}}
  </style>
  <svg width="${VW}" height="${VH}" style="position:absolute;inset:0;overflow:visible;z-index:1"><defs><marker id="ps" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${INK}" opacity=".7"/></marker></defs>
    ${seta(`M 610 560 C 700 520, 690 210, 760 190`)}
    ${seta(`M 1300 300 C 1420 300, 1420 230, 1466 220`)}
  </svg>

  <!-- TELA 1 -->
  <div style="position:absolute;left:32px;top:30px">${marca(26, INK, VERDE)}</div>
  <div style="position:absolute;right:${VW - 690}px;top:36px;font:800 17px 'Barlow Condensed';letter-spacing:.12em;color:${INK};border:2.5px solid ${VERDE};border-radius:8px;padding:4px 12px 3px;text-transform:uppercase">${esc(m.materia)}</div>
  <div style="position:absolute;left:32px;top:92px;font:900 26px 'Big Shoulders Display';letter-spacing:.08em;color:${INK}">${esc(m.serie || 'MAPAS DO EDITAL')} <span style="color:${VERDE}">· ${esc(m.concurso || 'REVISÃO VISUAL')}</span></div>
  <div id="tit" style="position:absolute;left:30px;width:660px;top:148px;font:900 120px/.88 'Big Shoulders Display';text-transform:uppercase;letter-spacing:-.005em">
    <div class="tl" style="color:${INK}">${esc(t1)}</div><div class="tl" style="color:${VERDE}">${esc(t2)}</div></div>
  <div id="pill" style="position:absolute;left:32px;top:0;max-width:650px;background:${INK};color:#fff;padding:7px 20px 5px;font:800 25px 'Barlow Condensed';letter-spacing:.02em;border-radius:8px;transform:rotate(-1deg);box-shadow:4px 4px 0 ${VERDE}">${ricoFaixa(m.subtitulo)}</div>
  ${caixa(32, 430, 400, 220, INK, m.frase?.titulo || 'Em uma frase', m.frase?.icone || 'chave', `<div style="font-size:18.5px">${rico(m.frase?.texto || m.frase)}</div>`, { dash: 1, esq: 1 })}
  ${bTopo ? boneco(bc.topo, 'position:absolute;left:452px;top:400px;height:260px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.15))')
    : `<div style="position:absolute;left:470px;top:430px">${ic((m.decor || [])[0] || 'lampada', 120, 'transform:rotate(-10deg)')}</div><div style="position:absolute;left:560px;top:540px">${ic((m.decor || [])[1] || 'pergaminho', 110, 'transform:rotate(8deg)')}</div>`}
  <div style="position:absolute;left:470px;top:600px">${ic((m.decor || [])[2] || 'lapis', 54, 'transform:rotate(-30deg)')}</div>
  <div style="position:absolute;left:32px;top:690px;width:650px;height:180px;background:#D9FFF6;border:2px solid #9EEADB;transform:rotate(-.8deg);box-shadow:0 10px 16px rgba(0,0,0,.14);padding:20px 24px 12px">
    <div style="position:absolute;left:250px;top:-14px;width:120px;height:28px;background:rgba(255,181,17,.55);transform:rotate(-3deg)"></div>
    <div style="position:absolute;right:16px;top:12px">${ic('estrela', 34)}</div>
    <div style="font:800 25px 'Barlow Condensed';color:${INK};letter-spacing:.03em;margin-bottom:4px;text-decoration:underline 3px ${VERDE};text-underline-offset:4px;text-transform:uppercase">${esc(m.banca?.titulo || 'O que a banca quer')}</div>
    <div class="fit" style="font:700 19px/1.4 Nunito;color:#1B2230;height:112px;overflow:hidden">${rico(m.banca?.texto || m.banca)}</div></div>

  <!-- TELA 2 -->
  ${d ? `<div style="position:absolute;left:${P + 22}px;top:${d.titulo ? 46 : 70}px;width:720px;height:${d.titulo ? 290 : 262}px;transform:scale(.94);transform-origin:0 0">
    ${d.titulo ? `<div style="position:absolute;left:0;right:0;top:-8px;text-align:center;font:700 30px/1 Caveat;color:${INK}">${esc(d.titulo)}</div>` : ''}
    <div style="position:absolute;inset:${d.titulo ? (d.tipo === 'fluxo' ? 36 : 26) : 0}px 0 0 0">${DIAG[d.tipo](d)}</div></div>` : ''}
  ${caixaG(P + 30, 360, 320, 370, cx[0])}${caixaG(P + 370, 360, 320, 370, cx[1])}
  ${f.length ? `<div id="formula" style="position:absolute;left:${P + 30}px;width:660px;top:752px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px 12px;align-items:center;font:800 23px 'Barlow Condensed';letter-spacing:.02em">
    ${f.map((t, i) => `${i ? `<span style="color:${INK};font-size:28px">${esc(m.formulaSep || '·')}</span>` : ''}<span style="background:${i % 2 ? VERDE : INK};color:${i % 2 ? '#fff' : '#B9FFF1'};padding:5px 14px;border-radius:9px">${esc(t)}</span>`).join('')}</div>` : ''}
  <div id="fixar" style="position:absolute;left:${P + 30}px;width:660px;top:845px;display:flex;flex-wrap:wrap;align-items:center;font:800 16.5px Nunito;color:${INK}">${ic('alvo', 30, 'margin-right:8px')}<span style="font:800 22px 'Barlow Condensed';letter-spacing:.03em;margin-right:14px">PARA FIXAR:</span>${(m.fixar || []).map((t) => `<span class="ck"><i></i>${esc(t)}</span>`).join('')}</div>

  <!-- TELA 3 -->
  ${caixaG(2 * P + 30, 40, 320, 330, cx[2])}${tabela(2 * P + 370, 40, 320, 330)}
  ${caixa(2 * P + 30, 410, 320, 200, INK, 'Como cai na questão', 'pergunta', `<div class="fit" style="font-size:17.5px;height:100%;overflow:hidden">“${rico(cc.enunciado)}” <b style="color:${cc.gabarito === 'CERTO' ? VERDE : '#E5484D'}">${esc(cc.gabarito || '')}.</b> ${rico(cc.explicacao)}</div>`, { esq: 1 })}
  ${caixa(2 * P + 370, 410, 320, 200, COR.teal, m.exemplo?.titulo || 'Exemplo do Líbero', 'servidor', `<div style="font-size:17.5px">${rico(m.exemplo?.texto || m.exemplo)}</div>`, { esq: 1 })}
  ${caixa(2 * P + 30, 646, 320, 200, COR.vermelho, 'Cuidado: pegadinha', 'aviso', `<div style="font-size:17.5px">${rico(m.pegadinha)}</div>`, { esq: 1 })}
  ${caixa(2 * P + 370, 646, 320, 200, COR.roxo, m.passosTitulo || 'Passo mental', 'cerebro', `<div style="font-size:17px;line-height:1.38">${(m.passos || []).map((p, i) => `${i + 1}. ${rico(p)}`).join('<br>')}</div>`, { esq: 1 })}
  <div style="position:absolute;left:${2 * P + 30}px;width:660px;top:862px;font:700 13px Nunito;color:#6B7080;text-align:right">${esc(m.fonte || '')}</div>
  <div style="position:absolute;left:${P - 200}px;width:180px;top:872px;text-align:right;font:700 15px Nunito;color:#6B7080">@concursocomlibero</div>`;
}

const ajustar = () => {
  const out = [];
  const t = document.getElementById('tit'), tl = [...t.querySelectorAll('.tl')];
  let fs = 120;
  const larg = () => tl.some((e) => { e.style.display = 'inline-block'; const w = e.getBoundingClientRect().width; e.style.display = 'block'; return w > 660; });
  const pill = document.getElementById('pill');
  const pos = () => { pill.style.top = (t.getBoundingClientRect().bottom + 22) + 'px'; return pill.getBoundingClientRect().bottom > 400; };
  while (fs > 50 && (larg() || pos())) { fs -= 2; t.style.fontSize = fs + 'px'; }
  pos();
  if (pill.getBoundingClientRect().bottom > 410) out.push('título + subtítulo invadem "Em uma frase"');
  const fo = document.getElementById('formula'); if (fo && fo.getBoundingClientRect().bottom > 840) out.push('fórmula alta demais');
  document.querySelectorAll('.fit').forEach((el) => {
    const alvo = el.children.length === 1 && el.firstElementChild.style.fontSize ? el.firstElementChild : el;
    let s = parseFloat(getComputedStyle(alvo).fontSize), g = 0;
    while (el.scrollHeight > el.clientHeight + 1 && s > 13 && g++ < 40) { s -= 0.5; alvo.style.fontSize = s + 'px'; alvo.querySelectorAll('[style*="font-size"]').forEach((k) => { if (k !== alvo) k.style.fontSize = s + 'px'; }); }
    if (el.scrollHeight > el.clientHeight + 1) out.push('texto não coube: ' + el.textContent.slice(0, 50));
  });
  return out;
};

export async function render(json, outDir) {
  const m = JSON.parse(readFileSync(json, 'utf8'));
  mkdirSync(outDir, { recursive: true });
  avisos.length = 0;
  const html = `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>*{box-sizing:border-box}html,body{margin:0}
    #pan{position:relative;width:${VW}px;height:${VH}px;overflow:hidden;background:#FCFEFD;background-image:radial-gradient(circle,#D5E3DF 1.5px,transparent 1.8px);background-size:24px 24px;background-position:12px 12px}</style></head>
    <body><div id="pan">${painel(m)}</div></body></html>`;
  const f = resolve(outDir, 'painel.html'); writeFileSync(f, html);
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined, args: ['--ignore-certificate-errors'] });
  const p = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: Z });
  await p.goto(pathToFileURL(f).href, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const prob = await p.evaluate(ajustar);
  await p.screenshot({ path: resolve(outDir, 'painel.png'), clip: { x: 0, y: 0, width: VW, height: VH } });
  for (let i = 0; i < 3; i++) await p.screenshot({ path: resolve(outDir, `${i + 1}.png`), clip: { x: i * P, y: 0, width: P, height: VH } });
  await b.close();
  const tudo = [...avisos, ...prob];
  console.log((tudo.length ? '⚠ ' : '✓ ') + json + (tudo.length ? '  ' + tudo.join(' | ') : ''));
  return tudo;
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname)) await render(resolve(process.argv[2]), resolve(process.argv[3]));
