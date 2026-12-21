// Monta o pack de mapas: capa e divisórias (A4 deitado), PDF por matéria, PDF completo e a ementa (A4 retrato).
// Rode depois do mapa.mjs: node mapas/pack.mjs kits/<id>/mapas
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { marca } from '../template.mjs';
import { FONTES } from './mapa.mjs';

const AQUI = dirname(fileURLToPath(import.meta.url));
const PACK = resolve(process.argv[2]);
const SAIDA = resolve(PACK, 'saida');
const cfg = JSON.parse(readFileSync(resolve(PACK, 'pack.json'), 'utf8'));
const INK = '#04312C', VERDE = '#0BA457';
const url = (p) => pathToFileURL(p).href;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const limpa = (s) => String(s ?? '').replace(/\*\*|!!|==|__|~~/g, '').replace(/\n/g, ' ');
const ic = (n, s, st = '') => `<img src="${url(resolve(AQUI, 'ic-contorno', n + '.png'))}" style="width:${s}px;height:${s}px;object-fit:contain;${st}">`;
const bon = (n, st) => existsSync(resolve(AQUI, 'bonecos')) ? (() => { const f = readdirSync(resolve(AQUI, 'bonecos')).find((x) => x.replace(/^\d+_|\.png$/g, '') === n); return f ? `<img src="${url(resolve(AQUI, 'bonecos', f))}" style="${st}">` : ''; })() : '';
const CORES = ['#0BA457', '#1F6AD6', '#009A8C', '#7446CF', '#E5484D', '#E07B00'];

// matérias e mapas
const mats = readdirSync(PACK).filter((d) => /^\d\d-/.test(d) && statSync(resolve(PACK, d)).isDirectory()).sort().map((d, i) => {
  const mapas = readdirSync(resolve(PACK, d)).filter((f) => f.endsWith('.json')).sort().map((f) => ({ arq: f, id: `${d}__${f.replace('.json', '')}`, ...JSON.parse(readFileSync(resolve(PACK, d, f), 'utf8')) }));
  const info = (cfg.materias || {})[d] || {};
  return { pasta: d, nome: info.nome || mapas[0]?.materia || d, icone: info.icone || 'livro', cor: info.cor || CORES[i % CORES.length], resumo: info.resumo || '', mapas };
}).filter((m) => m.mapas.length);
const total = mats.reduce((a, m) => a + m.mapas.length, 0);
const titulo = (m) => limpa(m.tema).replace('|', ' ');

const BASE = `*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}html,body{margin:0;background:#fff;font-family:Nunito}`;

// ── capa do pack (A4 deitado, 1754×1240)
const capa = () => `<div style="position:absolute;inset:0;background:#fff">
  <div style="position:absolute;left:60px;top:50px">${marca(40, INK, VERDE)}</div>
  <div style="position:absolute;right:60px;top:56px;font:800 22px 'Barlow Condensed';letter-spacing:.14em;color:${INK};border:3px solid ${VERDE};border-radius:10px;padding:7px 16px 5px">${esc(cfg.etiqueta || 'EDIÇÃO 2026')}</div>
  <div style="position:absolute;left:60px;right:60px;top:132px;height:6px;background:linear-gradient(90deg,#0BA457,#00D2C8);border-radius:3px"></div>
  <div style="position:absolute;left:60px;top:190px;font:800 30px 'Barlow Condensed';letter-spacing:.2em;color:${VERDE}">${esc(cfg.linha || 'O GUIA VISUAL DA SUA APROVAÇÃO')}</div>
  <div style="position:absolute;left:52px;top:228px;font:900 210px/0.84 'Big Shoulders Display';color:${INK};text-transform:uppercase">Mapas<br><span style="color:${VERDE}">do edital</span></div>
  <div style="position:absolute;left:60px;top:618px;display:inline-block;background:${INK};color:#fff;padding:12px 28px 8px;font:900 64px/1 'Big Shoulders Display';text-transform:uppercase;border-radius:10px;box-shadow:8px 8px 0 ${VERDE};transform:rotate(-1deg)">${esc(cfg.faixa || cfg.concurso || '')}</div>
  <div style="position:absolute;left:62px;top:730px;font:700 30px/1.3 Nunito;color:#2B3542;max-width:860px">${esc(cfg.cargo || '')}</div>
  <div style="position:absolute;left:60px;top:840px;display:flex;gap:22px">
    ${[[total, 'mapas visuais'], [mats.length, 'matérias'], (cfg.terceiro || ['100%', 'do edital'])].map(([n, t]) => `<div style="border:3px solid ${INK};border-radius:18px;padding:14px 26px;text-align:center;background:#fff"><div style="font:900 64px/1 'Big Shoulders Display';color:${VERDE}">${n}</div><div style="font:800 20px 'Barlow Condensed';letter-spacing:.06em;color:${INK};text-transform:uppercase">${t}</div></div>`).join('')}</div>
  <div style="position:absolute;left:60px;bottom:56px;right:60px;display:flex;flex-wrap:wrap;gap:10px">${mats.map((m) => `<span style="display:inline-flex;align-items:center;gap:8px;border:2.5px solid ${m.cor};border-radius:10px;padding:5px 12px 4px 6px;font:800 19px 'Barlow Condensed';color:${INK};text-transform:uppercase;letter-spacing:.03em">${ic(m.icone, 28)}${esc(m.nome)} · ${m.mapas.length}</span>`).join('')}</div>
  <div style="position:absolute;right:300px;top:200px;width:620px;height:600px">
    ${[2, 1, 0].map((k) => { const m = mats[k % mats.length]?.mapas[0]; const png = m && resolve(SAIDA, 'mini', m.id + '.jpg'); return png && existsSync(png) ? `<img src="${url(png)}" style="position:absolute;left:${k * 60}px;top:${k * 70}px;width:560px;border-radius:10px;border:2px solid #CFE3DA;box-shadow:0 16px 30px rgba(0,0,0,.18);transform:rotate(${[-6, 3, -1][k]}deg)">` : ''; }).join('')}</div>
  ${bon('mapa_mental', 'position:absolute;right:40px;top:300px;height:640px;filter:drop-shadow(0 10px 10px rgba(0,0,0,.18))')}
</div>`;

// ── divisória de matéria (A4 deitado)
const divisoria = (m, i) => `<div style="position:absolute;inset:0;background:#fff">
  <div style="position:absolute;left:60px;top:50px">${marca(30, INK, VERDE)}</div>
  <div style="position:absolute;right:60px;top:54px;font:900 30px 'Big Shoulders Display';letter-spacing:.08em;color:${INK}">${esc(cfg.serie || 'MAPAS DO EDITAL')} <span style="color:${VERDE}">· ${esc(cfg.concurso || '')}</span></div>
  <div style="position:absolute;left:60px;right:60px;top:118px;height:5px;background:linear-gradient(90deg,#0BA457,#00D2C8);border-radius:3px"></div>
  <div style="position:absolute;left:60px;top:170px;width:150px;height:150px;border-radius:50%;border:6px solid ${m.cor};display:grid;place-items:center;background:#fff">${ic(m.icone, 96)}</div>
  <div style="position:absolute;left:240px;top:168px;font:800 30px 'Barlow Condensed';letter-spacing:.2em;color:${m.cor}">MATÉRIA ${String(i + 1).padStart(2, '0')} · ${m.mapas.length} MAPAS</div>
  <div style="position:absolute;left:234px;top:204px;font:900 120px/0.9 'Big Shoulders Display';color:${INK};text-transform:uppercase;max-width:1150px">${esc(m.nome)}</div>
  ${m.resumo ? `<div style="position:absolute;left:240px;top:330px;font:700 24px Nunito;color:#4A5466;max-width:1100px">${esc(m.resumo)}</div>` : ''}
  <div style="position:absolute;left:60px;right:${m.mapas.length > 14 ? 60 : 420}px;top:400px;columns:${m.mapas.length > 14 ? 3 : 2};column-gap:40px">
    ${m.mapas.map((x, k) => `<div style="break-inside:avoid;display:flex;gap:14px;align-items:baseline;padding:9px 0;border-bottom:2px dashed #D5E3DD"><span style="font:900 30px/1 'Big Shoulders Display';color:${m.cor};min-width:44px">${String(k + 1).padStart(2, '0')}</span><span style="font:800 21px/1.2 Nunito;color:${INK}">${esc(titulo(x))}</span></div>`).join('')}</div>
  ${m.mapas.length > 14 ? '' : bon(['apontando_esquerda', 'professor_livro', 'ideia', 'memorizacao', 'estudando', 'anotando'][i % 6], 'position:absolute;right:70px;bottom:40px;height:560px;filter:drop-shadow(0 10px 10px rgba(0,0,0,.15))')}
</div>`;

// ── ementa (A4 retrato, 1240×1754)
const ementaCapa = () => `<div class="pg" style="background:#fff">
  <div style="position:absolute;left:70px;top:60px">${marca(36, INK, VERDE)}</div>
  <div style="position:absolute;left:70px;right:70px;top:140px;height:6px;background:linear-gradient(90deg,#0BA457,#00D2C8);border-radius:3px"></div>
  <div style="position:absolute;left:70px;top:200px;font:800 30px 'Barlow Condensed';letter-spacing:.2em;color:${VERDE}">EMENTA DO PACK</div>
  <div style="position:absolute;left:62px;top:240px;font:900 176px/0.84 'Big Shoulders Display';color:${INK};text-transform:uppercase">Mapas<br><span style="color:${VERDE}">do edital</span></div>
  <div style="position:absolute;left:70px;top:560px;display:inline-block;background:${INK};color:#fff;padding:10px 24px 6px;font:900 54px/1 'Big Shoulders Display';text-transform:uppercase;border-radius:10px;box-shadow:7px 7px 0 ${VERDE}">${esc(cfg.concurso || '')}</div>
  <div style="position:absolute;left:72px;top:650px;font:700 26px/1.35 Nunito;color:#2B3542;max-width:720px">${esc(cfg.cargo || '')}</div>
  <div style="position:absolute;left:70px;top:770px;display:flex;gap:18px">${[[total, 'mapas'], [mats.length, 'matérias'], ['A4', 'deitado, para imprimir']].map(([n, t]) => `<div style="border:3px solid ${INK};border-radius:16px;padding:12px 22px;text-align:center"><div style="font:900 56px/1 'Big Shoulders Display';color:${VERDE}">${n}</div><div style="font:800 18px 'Barlow Condensed';letter-spacing:.06em;color:${INK};text-transform:uppercase">${t}</div></div>`).join('')}</div>
  ${bon('mapa_mental', 'position:absolute;right:50px;top:420px;height:560px')}
  <div style="position:absolute;left:70px;right:70px;top:990px;border:3px solid ${VERDE};border-radius:20px;padding:26px 30px;background:linear-gradient(180deg,#fff,#EAF8F0)">
    <div style="font:900 34px 'Big Shoulders Display';color:${INK};text-transform:uppercase">O que tem em cada mapa</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 30px;margin-top:14px;font:700 20px/1.3 Nunito;color:#2B3542">
      ${[['chave', 'Em uma frase: o conceito sem enrolação'], ['lampada', 'Ilustração que explica o tema'], ['estrela', 'O que a banca quer (post-it)'], ['predio', 'Três quadros com o essencial'], ['lupa', 'Tabela comparativa ou quadro extra'], ['alvo', 'Fórmula para memorizar'], ['pergunta', 'Como cai na questão, com gabarito'], ['servidor', 'Exemplo do Líbero (caso prático)'], ['aviso', 'Cuidado: a pegadinha da banca'], ['cerebro', 'Passo mental e Para fixar']].map(([i, t]) => `<div style="display:flex;gap:12px;align-items:center">${ic(i, 34)}${t}</div>`).join('')}</div></div>
  <div style="position:absolute;left:70px;right:70px;bottom:60px;display:flex;flex-wrap:wrap;gap:10px">${mats.map((m) => `<span style="display:inline-flex;align-items:center;gap:8px;border:2.5px solid ${m.cor};border-radius:10px;padding:5px 12px 4px 6px;font:800 19px 'Barlow Condensed';color:${INK};text-transform:uppercase">${ic(m.icone, 26)}${esc(m.nome)} · ${m.mapas.length}</span>`).join('')}</div>
</div>`;

const ementaPaginas = () => {
  const linhas = [];
  mats.forEach((m, i) => { linhas.push({ cab: m, i }); m.mapas.forEach((x, k) => linhas.push({ mapa: x, m, k })); });
  const pags = []; let atual = [], alt = 0; const MAX = 1460;
  for (const l of linhas) { const h = l.cab ? 120 : 196; if (alt + h > MAX || (l.cab && alt + h + 196 > MAX)) { pags.push(atual); atual = []; alt = 0; } atual.push(l); alt += h; }
  if (atual.length) pags.push(atual);
  return pags.map((p, n) => `<div class="pg">
    <div style="position:absolute;left:70px;right:70px;top:46px;display:flex;justify-content:space-between;align-items:center">${marca(24, INK, VERDE)}<div style="font:900 24px 'Big Shoulders Display';letter-spacing:.08em;color:${INK}">EMENTA <span style="color:${VERDE}">· ${esc(cfg.concurso || '')}</span></div></div>
    <div style="position:absolute;left:70px;right:70px;top:100px;height:4px;background:linear-gradient(90deg,#0BA457,#00D2C8);border-radius:2px"></div>
    <div style="position:absolute;left:70px;right:70px;top:134px">
    ${p.map((l) => l.cab ? `<div style="height:120px;display:flex;align-items:center;gap:18px;padding-top:16px"><div style="width:76px;height:76px;border-radius:50%;border:5px solid ${l.cab.cor};display:grid;place-items:center">${ic(l.cab.icone, 48)}</div><div><div style="font:800 20px 'Barlow Condensed';letter-spacing:.18em;color:${l.cab.cor}">MATÉRIA ${String(l.i + 1).padStart(2, '0')} · ${l.cab.mapas.length} MAPAS</div><div style="font:900 50px/1 'Big Shoulders Display';color:${INK};text-transform:uppercase">${esc(l.cab.nome)}</div></div></div>`
      : (() => { const x = l.mapa; const png = resolve(SAIDA, 'mini', x.id + '.jpg'); const dentro = [...(x.caixas || []).map((c) => c.titulo), x.tabela?.titulo].filter(Boolean);
        return `<div style="height:196px;display:flex;gap:22px;align-items:center;border-bottom:2px dashed #D5E3DD">
          ${existsSync(png) ? `<img src="${url(png)}" style="width:232px;height:164px;object-fit:cover;border-radius:8px;border:2px solid #CFE3DA;flex:0 0 auto">` : `<div style="width:232px;height:164px;border-radius:8px;background:#EEF4F1;flex:0 0 auto"></div>`}
          <div style="flex:1;min-width:0"><div style="display:flex;gap:12px;align-items:baseline"><span style="font:900 30px/1 'Big Shoulders Display';color:${l.m.cor}">${String(l.k + 1).padStart(2, '0')}</span><span style="font:900 30px/1.02 'Big Shoulders Display';color:${INK};text-transform:uppercase">${esc(titulo(x))}</span></div>
          <div style="font:700 18px/1.3 Nunito;color:#2B3542;margin-top:6px">${esc(limpa(x.subtitulo))}</div>
          <div style="font:700 15.5px/1.35 Nunito;color:#4A5466;margin-top:6px"><b style="color:${VERDE}">Dentro:</b> ${esc(dentro.join(' · '))}${x.diagrama?.titulo ? ` · ilustração: ${esc(x.diagrama.titulo)}` : ''}</div>
          <div style="font:700 13.5px Nunito;color:#7A8494;margin-top:5px">${esc(x.fonte || '')}</div></div></div>`; })()).join('')}
    </div>
    <div style="position:absolute;left:70px;right:70px;bottom:40px;display:flex;justify-content:space-between;font:700 14px Nunito;color:#7A8494"><span>${esc(cfg.nome || '')}</span><span>${n + 2}</span></div></div>`);
};

const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
const pdf = async (corpo, arq, retrato = false, png) => {
  const w = retrato ? 1240 : 1754, h = retrato ? 1754 : 1240;
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  const f = resolve(SAIDA, '_html', arq.replace(/\//g, '_') + '.html');
  writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>${BASE}@page{size:${retrato ? '210mm 297mm' : '297mm 210mm'};margin:0}body{width:${w}px}.pg{position:relative;width:${w}px;height:${h}px;overflow:hidden;page-break-after:always}</style></head><body>${corpo}</body></html>`);
  await p.goto(url(f), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  if (png) await p.screenshot({ path: png });
  await p.pdf({ path: resolve(SAIDA, arq), width: retrato ? '210mm' : '297mm', height: retrato ? '297mm' : '210mm', printBackground: true, scale: ((retrato ? 210 : 297) / 25.4 * 96) / w });
  await p.close();
};
mkdirSync(resolve(SAIDA, 'pack'), { recursive: true });
execFileSync('python3', ['-c', `
import os,sys
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]; os.makedirs(dst,exist_ok=True)
for f in os.listdir(src):
  if f.endswith('.png'):
    im=Image.open(os.path.join(src,f)).convert('RGB'); im.thumbnail((440,440), Image.LANCZOS); im.save(os.path.join(dst,f[:-4]+'.jpg'),quality=68,optimize=True)
`, resolve(SAIDA, 'png'), resolve(SAIDA, 'mini')]); mkdirSync(resolve(SAIDA, '_html'), { recursive: true });
await pdf(`<div class="pg">${capa()}</div>`, 'pack/00-capa.pdf', false, resolve(SAIDA, 'pack', 'capa.png'));
for (const [i, m] of mats.entries()) await pdf(`<div class="pg">${divisoria(m, i)}</div>`, `pack/div-${m.pasta}.pdf`, false, i === 0 ? resolve(SAIDA, 'pack', 'divisoria-exemplo.png') : undefined);
await pdf(ementaCapa() + ementaPaginas().join(''), 'Ementa.pdf', true, resolve(SAIDA, 'pack', 'ementa-capa.png'));
// cópia para o Drive: o conector aceita ~7,4 MB por arquivo; acima disso, divide em partes (com folga, já que as partes não saem do mesmo tamanho)
const LIMITE = 7.3e6;
const nPartes = (tam) => Math.ceil(tam / (LIMITE * 0.85));
const fatias = (arr, n) => { const t = Math.ceil(arr.length / n); return Array.from({ length: n }, (_, k) => arr.slice(k * t, (k + 1) * t)).filter((x) => x.length); };
const nomeDrive = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w\s()-]/g, '').trim().replace(/\s+/g, ' ');
mkdirSync(resolve(SAIDA, 'drive'), { recursive: true });
{
  const nEm = `00 - Ementa - ${nomeDrive(cfg.nome || 'Mapas')}`;
  if (statSync(resolve(SAIDA, 'Ementa.pdf')).size <= LIMITE) execFileSync('cp', [resolve(SAIDA, 'Ementa.pdf'), resolve(SAIDA, 'drive', nEm + '.pdf')]);
  else {
    const fs = fatias(ementaPaginas(), nPartes(statSync(resolve(SAIDA, 'Ementa.pdf')).size));
    for (const [k, f] of fs.entries()) await pdf((k === 0 ? ementaCapa() : '') + f.join(''), `drive/${nEm} (parte ${k + 1}).pdf`, true);
  }
}
await b.close();

// junta num documento só por PDF (fontes e imagens compartilhadas, arquivo leve)
const final = resolve(SAIDA, 'final'); mkdirSync(final, { recursive: true });
const nomeArq = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, ' ');
const pgMapa = (x) => `<div class="pg">${readFileSync(resolve(SAIDA, '_html', x.id + '.fit.html'), 'utf8')}</div>`;
const b2 = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
const doc = async (paginas, arq) => {
  const p = await b2.newPage({ viewport: { width: 1754, height: 1240 } });
  const f = resolve(SAIDA, '_html', 'doc.html');
  writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>${BASE}@page{size:297mm 210mm;margin:0}body{width:1754px}.pg{position:relative;width:1754px;height:1240px;overflow:hidden;page-break-after:always;break-after:page}</style></head><body>${paginas.join('')}</body></html>`);
  await p.goto(url(f), { waitUntil: 'networkidle', timeout: 0 }); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: arq, width: '297mm', height: '210mm', printBackground: true, scale: (297 / 25.4 * 96) / 1754, timeout: 0 });
  await p.close();
};
const tudo = [`<div class="pg">${capa()}</div>`];
for (const [i, m] of mats.entries()) {
  const pags = [`<div class="pg">${divisoria(m, i)}</div>`, ...m.mapas.map(pgMapa)];
  const arqM = `${String(i + 1).padStart(2, '0')} - ${nomeArq(m.nome)}`;
  await doc(pags, resolve(final, arqM + '.pdf'));
  if (statSync(resolve(final, arqM + '.pdf')).size <= LIMITE) execFileSync('cp', [resolve(final, arqM + '.pdf'), resolve(SAIDA, 'drive', arqM + '.pdf')]);
  else {
    const fs = fatias(pags, nPartes(statSync(resolve(final, arqM + '.pdf')).size));
    for (const [k, f] of fs.entries()) await doc(f, resolve(SAIDA, 'drive', `${arqM} (parte ${k + 1}).pdf`));
  }
  tudo.push(...pags);
}
await doc(tudo, resolve(final, `${nomeArq(cfg.nome || 'Mapas')} - completo.pdf`));
await b2.close();
execFileSync('cp', [resolve(SAIDA, 'Ementa.pdf'), resolve(final, `${nomeArq(cfg.nome || 'Mapas')} - Ementa.pdf`)]);
console.log(`${total} mapas em ${mats.length} matérias → ${final}`);
