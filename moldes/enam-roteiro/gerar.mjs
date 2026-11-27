// Roteiro visual de aula da Revisão ENAM em slides 16:9 (1920×1080), com pouco texto e letra grande.
// Tudo o que importa fica dentro de uma área segura central (margens largas), para ler mesmo com a tela cortada.
// Cada dica vira 3 slides: esquema, "explique assim" (3 pontos) e "na prática" (caso + pergunta à turma).
// Dados em dados/<id>.json + dados/<id>_meta.json (fora do git: material da revisão).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node gerar.mjs <id> [...]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const R = path.dirname(new URL(import.meta.url).pathname);
const W = 1920, H = 1080, MX = 250, MY = 120;   // área segura: 1420 × 840 no centro
const C = { verde: '#14524E', verde2: '#1F6E68', menta: '#E3F0EC', fundo: '#F6F9F7', tinta: '#15302D', cinza: '#5C716D', ouro: '#E5A332', ouroClaro: '#FCEFD3' };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const nn = n => String(n).padStart(2, '0');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',sans-serif;color:${C.tinta}}
@page{size:${W}px ${H}px;margin:0}
.sl{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${C.fundo};page-break-after:always}
.safe{position:absolute;left:${MX}px;right:${MX}px;top:${MY}px;bottom:${MY}px;display:flex;flex-direction:column}
.topo{display:flex;align-items:center;justify-content:space-between;font-size:24px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${C.verde2}}
.topo a{color:${C.verde2};text-decoration:none;border:2px solid ${C.verde2};border-radius:40px;padding:6px 20px;font-size:20px}
.chip{display:inline-block;background:${C.verde};color:#fff;border-radius:40px;padding:8px 22px;font-size:24px;font-weight:800;letter-spacing:.1em}
h1{font-family:'Inter Tight','Inter',sans-serif;font-size:72px;line-height:1.05;font-weight:800;color:${C.verde};letter-spacing:-.01em}
h2{font-size:34px;font-weight:700;color:${C.cinza}}
.box{background:#fff;border-radius:26px;border:3px solid ${C.menta};padding:40px 40px;box-shadow:0 6px 0 ${C.menta}}
.rot{font-size:44px;font-weight:800;color:${C.verde};line-height:1.1}
.txt{font-size:36px;line-height:1.3;margin-top:14px;color:${C.tinta}}
.seta{font-size:60px;color:${C.ouro};font-weight:800;align-self:center}
.pt{display:flex;gap:30px;align-items:flex-start}
.num{flex:none;width:74px;height:74px;border-radius:50%;background:${C.verde};color:#fff;font-size:38px;font-weight:800;display:flex;align-items:center;justify-content:center}
.ptx{font-size:52px;line-height:1.25;font-weight:600;padding-top:6px}
.ptx b{color:${C.verde}}
.muitos .box{padding:24px 28px}.muitos .rot{font-size:36px}.muitos .txt{font-size:29px;margin-top:8px}.muitos h1{font-size:60px}
.base{font-size:24px;color:${C.cinza};margin-top:auto}`;
const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@700;800&display=swap" rel="stylesheet"><style>${CSS}</style>`;

const topo = (meta, d, etapa) => `<div class="topo"><span>Revisão ENAM · ${esc(meta.materia)}</span><span style="display:flex;gap:18px;align-items:center"><span style="color:${C.cinza}">${etapa}</span><a href="#sumario">Sumário</a></span></div>`;

function slidesDica(d, meta) {
  const n = d.itens.length;
  const cols = d.fluxo ? n : n <= 2 ? 2 : n === 4 ? 2 : 3;
  const itens = d.fluxo
    ? `<div style="display:flex;gap:22px;align-items:stretch">${d.itens.map((it, i) => `${i ? '<div class="seta">→</div>' : ''}<div class="box" style="flex:1"><div class="rot">${esc(it.rotulo)}</div><div class="txt">${esc(it.texto)}</div></div>`).join('')}</div>`
    : `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:26px">${d.itens.map(it => `<div class="box"><div class="rot">${esc(it.rotulo)}</div><div class="txt">${esc(it.texto)}</div></div>`).join('')}</div>`;
  const cab = (etapa) => `${topo(meta, d, etapa)}<div style="margin-top:34px;display:flex;align-items:center;gap:24px"><span class="chip">DICA ${nn(d.n)}</span></div><h1 style="margin-top:18px" data-cabe>${esc(d.titulo)}</h1>`;
  const s1 = `<div class="sl${n > 4 ? ' muitos' : ''}" id="d${d.n}"><div class="safe">${cab('1/3 · Esquema')}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center"><h2 style="margin-bottom:28px">${esc(d.esquema)}</h2>${itens}</div></div></div>`;
  const s2 = `<div class="sl"><div class="safe">${cab('2/3 · Explique assim')}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:50px">${d.chave.map((c, i) => `<div class="pt"><div class="num">${i + 1}</div><div class="ptx">${esc(c).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</div></div>`).join('')}</div></div></div>`;
  const s3 = `<div class="sl"><div class="safe">${topo(meta, d, '3/3 · Na prática')}
    <div style="margin-top:34px"><span class="chip">DICA ${nn(d.n)}</span></div>
    <div class="box" style="margin-top:28px;border-color:${C.menta};background:${C.menta};box-shadow:none"><div style="font-size:24px;font-weight:800;letter-spacing:.12em;color:${C.verde2}">TRAGA O CASO</div><div style="font-size:40px;line-height:1.3;margin-top:12px;font-weight:500">${esc(d.caso)}</div></div>
    <div style="margin-top:40px;font-size:24px;font-weight:800;letter-spacing:.12em;color:${C.ouro}">PERGUNTE À TURMA</div>
    <div style="font-size:50px;line-height:1.15;font-weight:800;margin-top:10px;color:${C.tinta}">${esc(d.pergunta)}</div>
    <div style="margin-top:26px;display:flex;gap:20px;align-items:flex-start;background:${C.ouroClaro};border-radius:22px;padding:22px 28px"><span style="font-size:38px;font-weight:800;color:${C.ouro}">✓</span><span style="font-size:38px;line-height:1.25;font-weight:600">${esc(d.resposta)}</span></div>
    <div class="base" style="padding-top:20px"><b style="color:${C.verde2}">Base:</b> ${esc(d.base)}</div></div></div>`;
  return [s1, s2, s3];
}

function capa(meta, dicas) {
  return `<div class="sl" style="background:${C.verde}"><div class="safe" style="justify-content:center;color:#fff">
    <div style="font-size:28px;font-weight:700;letter-spacing:.2em;opacity:.8">REVISÃO ENAM · ROTEIRO VISUAL DE AULA</div>
    <div style="font-family:'Inter Tight';font-size:150px;font-weight:800;line-height:1;margin-top:24px">${esc(meta.materia)}</div>
    <div style="font-size:42px;margin-top:30px;opacity:.9;max-width:1200px;line-height:1.3">${esc(meta.subtitulo)}</div>
    <div style="margin-top:60px"><a href="#sumario" style="display:inline-block;background:${C.ouro};color:${C.tinta};text-decoration:none;font-size:32px;font-weight:800;border-radius:50px;padding:18px 40px">${dicas.length} dicas · ver sumário →</a></div>
  </div></div>`;
}
function sumario(meta, dicas) {
  const col = l => `<div style="display:flex;flex-direction:column;gap:10px">${l.map(d => `<a href="#d${d.n}" style="display:flex;gap:18px;align-items:center;text-decoration:none;color:${C.tinta};background:#fff;border:2px solid ${C.menta};border-radius:16px;padding:6px 16px"><span style="flex:none;width:46px;height:46px;border-radius:50%;background:${C.verde};color:#fff;font-weight:800;font-size:24px;display:flex;align-items:center;justify-content:center">${nn(d.n)}</span><span style="font-size:25px;font-weight:600;line-height:1.1">${esc(d.titulo)}</span></a>`).join('')}</div>`;
  const m = Math.ceil(dicas.length / 2);
  return `<div class="sl" id="sumario"><div class="safe" style="left:${MX - 60}px;right:${MX - 60}px;top:${MY - 40}px;bottom:${MY - 40}px">
    <div class="topo"><span>Revisão ENAM · ${esc(meta.materia)}</span><span style="color:${C.cinza}">Toque numa dica</span></div>
    <h1 style="margin:10px 0 18px;font-size:52px">Sumário</h1>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:26px">${col(dicas.slice(0, m))}${col(dicas.slice(m))}</div></div></div>`;
}

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(R, 'build'), { recursive: true }); fs.mkdirSync(path.join(R, 'saida'), { recursive: true });
for (const id of process.argv.slice(2)) {
  const dicas = JSON.parse(fs.readFileSync(path.join(R, 'dados', id + '.json'), 'utf8'));
  const meta = JSON.parse(fs.readFileSync(path.join(R, 'dados', id + '_meta.json'), 'utf8'));
  const html = `<!doctype html><html><head>${HEAD}</head><body>${capa(meta, dicas)}${sumario(meta, dicas)}${dicas.flatMap(d => slidesDica(d, meta)).join('')}</body></html>`;
  const arq = path.join(R, 'build', id + '.html'); fs.writeFileSync(arq, html);
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto('file://' + arq, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // avisa se algum slide estoura a área segura
  const av = await page.evaluate(() => [...document.querySelectorAll('.safe')].map((s, i) => [i + 1, s.scrollHeight > s.clientHeight + 2]).filter(x => x[1]).map(x => x[0]));
  if (av.length) console.log('! passa da área segura nos slides', av.join(', '));
  const out = path.join(R, 'saida', id + '.pdf');
  await page.pdf({ path: out, width: W + 'px', height: H + 'px', printBackground: true });
  // prévias
  const prev = path.join(R, 'saida', id); fs.rmSync(prev, { recursive: true, force: true }); fs.mkdirSync(prev);
  const n = await page.evaluate(() => document.querySelectorAll('.sl').length);
  await page.setViewportSize({ width: W, height: H * n });
  for (let i = 0; i < n; i++) await page.screenshot({ path: path.join(prev, nn(i + 1) + '.png'), clip: { x: 0, y: i * H, width: W, height: H } });
  await page.close(); console.log('✓', id, n, 'slides →', out);
}
await browser.close();
