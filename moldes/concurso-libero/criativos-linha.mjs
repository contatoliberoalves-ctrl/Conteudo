// Criativos da campanha de início de ano na linha aprovada em 01/01/2027: identidade real do material
// (capa escura do kit com a textura e o carimbo do tema; papel branco com título verde dos Mapas), pouco texto
// (título de até ~7 palavras, no máximo uma linha de apoio, botão) e o material real como imagem.
// Textos em kits/criativos/linha-ano.json. Material em build/material/<id>/ (fora do git, veja kits/README.md).
// Cada peça sai em feed (1080×1350) e story (1080×1920; 250 px no topo e 330 no pé livres).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node criativos-linha.mjs [id ...]
//   DATA=2027-01-11 muda o dia usado na contagem de domingos (padrão: hoje).
//   → saida/linha-ano/<id>/<nome>-FEED.png e -STORY.png, e saida/linha-ano/<id>/_folha.jpg
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { TEMAS, tex, carimbo } from './kits/tema.mjs';
import { marca, FONTES } from './template.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'kits', 'criativos', 'linha-ano.json'), 'utf8'));
const so = process.argv.slice(2);
const hoje = process.env.DATA ? new Date(process.env.DATA + 'T12:00:00') : new Date();
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const br = s => esc(s).replace(/\n/g, '<br>');
const DIAS = ['DOMINGO', 'SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÁBADO'];
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255); return .2126 * r + .7152 * g + .0722 * b; };
const domingos = prova => { let n = 0; const d = new Date(hoje); d.setHours(12); d.setDate(d.getDate() + 1);
  for (; d < prova; d.setDate(d.getDate() + 1)) if (d.getDay() === 0) n++; return n; };

function paleta(id) {
  const fatos = JSON.parse(fs.readFileSync(path.join(root, 'kits', 'criativos', `mapas-${id}-fatos.json`), 'utf8'));
  const t = TEMAS[id], c = fatos.cores;
  const p = {
    fundo: t?.escuro || c.fundo, destaque: t?.suave || c.acentoClaro, botao: t?.cor || c.acento,
    selo: t?.carimbo || c.acentoClaro, logoSub: t?.claro || c.acentoClaro,
    textura: t ? `url("${tex(t, t.areia, .16, 120)}")` : `radial-gradient(80% 60% at 100% 0%, ${c.acento}33, transparent 70%)`,
  };
  p.botaoTxt = lum(p.botao) > .55 ? p.fundo : '#fff';
  return p;
}

const css = (w, h, fundo) => `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;overflow:hidden;position:relative;font-family:Inter,sans-serif;${fundo}}
.bs{font-family:'Big Shoulders Display',sans-serif;font-weight:900;line-height:.92;letter-spacing:-.01em;text-transform:uppercase}
.fit{white-space:nowrap;display:inline-block}
.cta{display:inline-flex;align-items:center;gap:14px;font:800 34px Sora,sans-serif;padding:22px 34px;border-radius:999px}
.pg{position:absolute;display:block;border-radius:6px;box-shadow:0 30px 60px rgba(0,0,0,.42)}
.abs{position:absolute}
</style></head><body>`;
// Diminui cada linha de título até caber na largura indicada em data-w.
// Um bloco com data-w diminui por inteiro (todas as linhas no mesmo tamanho) até a linha mais larga caber.
const FIT = `<script>document.fonts.ready.then(()=>{for(const e of document.querySelectorAll('[data-w]')){const w=+e.dataset.w,ls=[...e.querySelectorAll('.fit')];if(!ls.length)ls.push(e);const larg=()=>Math.max(...ls.map(l=>l.getBoundingClientRect().width));let f=parseFloat(getComputedStyle(e).fontSize);while(larg()>w&&f>40){f-=4;e.style.fontSize=f+'px'}}document.body.dataset.ok=1})</script>`;

function peca(c, p, x, story) {
  const W = 1080, H = story ? 1920 : 1350, T = story ? 250 : 0, B = story ? 330 : 0; // zonas livres do story
  const pasta = path.join(root, 'build', 'material', c.id);
  const img = r => 'file://' + path.join(pasta, r);
  const [dd, mm, aa] = c.prova.split('/');
  const dProva = new Date(`${aa}-${mm}-${dd}T12:00:00`);
  const selo = (px, id) => carimbo({ px, cor: p.selo, topo: c.seloTopo || 'PROVA OBJETIVA', base: c.seloBase, centro: `${dd}/${mm}`, sub: DIAS[dProva.getDay()], id });
  const escuroBg = `background:${p.fundo} ${p.textura};color:#fff`;
  const cta = (txt, bg, cor) => `<span class="cta" style="background:${bg};color:${cor}">${esc(txt)} →</span>`;
  const ctaTxt = x.cta || c.cta;
  const titulo = (t1, t2, px, top, corT1, corT2, larg = 936) => `<div class="abs bs" data-w="${larg}" style="left:72px;top:${top}px;font-size:${px}px">
     <div><span class="fit" style="color:${corT1}">${esc(t1)}</span></div>${t2 ? `<div><span class="fit" style="color:${corT2}">${esc(t2)}</span></div>` : ''}</div>`;

  if (x.tipo === 'capa') {
    const vis = x.visual || c.visual;
    const topoY = T + 64;
    let imgs = '';
    if (vis === 'kit') {
      const [a, b] = c.kit; const y = story ? 950 : 690, w = story ? 350 : 400;
      imgs = b ? `<img class="pg" src="${img(a)}" style="left:${story ? 560 : 600}px;top:${y - 30}px;width:${w}px;transform:rotate(6deg)">
                  <img class="pg" src="${img(b)}" style="left:${story ? 330 : 360}px;top:${y}px;width:${w}px;transform:rotate(-5deg)">`
               : `<img class="pg" src="${img(a)}" style="left:${story ? 330 : 520}px;top:${y - 20}px;width:${w}px;transform:rotate(4deg)">`;
    } else {
      // Páginas deitadas: a de trás acima e à direita, a da frente abaixo, sem chegar na faixa do botão.
      const [a, b] = x.paginas || c.paginas; const y = story ? 960 : 670, w = story ? 600 : 580;
      imgs = `${b ? `<img class="pg" src="${img('paginas/' + b)}" style="left:${story ? 410 : 430}px;top:${y - 20}px;width:${w}px;transform:rotate(5deg)">` : ''}
              <img class="pg" src="${img('paginas/' + a)}" style="left:${story ? 60 : 110}px;top:${y + (story ? 60 : 70)}px;width:${w}px;transform:rotate(-4deg)">`;
    }
    return css(W, H, escuroBg) + `
      <div class="abs" style="left:72px;top:${topoY}px">${marca(34, '#fff', p.logoSub)}</div>
      <div class="abs" style="right:64px;top:${topoY - 16}px">${selo(190, 'a')}</div>
      ${titulo(x.t1, x.t2, 150, T + 250, '#fff', p.destaque)}
      ${x.apoio ? `<div class="abs" style="left:72px;top:${T + 590}px;font:500 34px Inter;color:rgba(255,255,255,.82)">${esc(x.apoio)}</div>` : ''}
      ${imgs}
      <div class="abs" style="${vis === 'kit' ? 'left' : 'right'}:72px;bottom:${B + 64}px">${cta(ctaTxt, p.botao, p.botaoTxt)}</div>` + FIT;
  }

  if (x.tipo === 'numero' || x.tipo === 'contagem') {
    const n = x.tipo === 'contagem' ? String(domingos(dProva)) : x.n;
    const linhas = x.tipo === 'contagem' ? 'domingos\naté a prova.' : x.linhas;
    const grande = n.length <= 2 ? 560 : n.length <= 3 ? 440 : 330;
    const yN = story ? T + 150 : 190;
    return css(W, H, escuroBg) + `
      <div class="abs" style="left:72px;top:${T + 64}px">${marca(34, '#fff', p.logoSub)}</div>
      <div class="abs bs" data-w="936" style="left:60px;top:${yN}px;font-size:${grande}px;color:${p.destaque}"><span class="fit">${esc(n)}</span></div>
      <div class="abs bs" data-w="936" style="left:72px;top:${yN + grande * .95}px;font-size:${story ? 120 : 104}px;line-height:.98">${linhas.split('\n').map(l => `<div><span class="fit">${esc(l)}</span></div>`).join('')}</div>
      <div class="abs" style="left:72px;bottom:${B + 64}px">${cta(ctaTxt, p.botao, p.botaoTxt)}</div>
      <div class="abs" style="right:64px;bottom:${B + 40}px">${selo(170, 'n')}</div>` + FIT;
  }

  if (x.tipo === 'mapa') {
    const pgW = story ? 1040 : 1000, pgY = story ? T + 470 : 470;
    return css(W, H, 'background:#fff;color:#06201C') + `
      <div class="abs" style="left:72px;top:${T + 64}px">${marca(34, '#06201C', '#0BA457')}</div>
      ${titulo(x.t1, x.t2, story ? 140 : 124, T + 170, '#06201C', '#0BA457')}
      <img class="pg" src="${img('paginas/' + x.pagina)}" style="left:${(W - pgW) / 2}px;top:${pgY}px;width:${pgW}px;box-shadow:0 20px 50px rgba(6,32,28,.22)">
      <div class="abs" style="left:72px;right:72px;bottom:${B + 64}px;display:flex;justify-content:space-between;align-items:center">
        <span style="font:600 32px Inter;color:#38524C">${esc(x.rodape || c.rodape)}</span>${cta(x.cta || 'Link na bio', '#0BA457', '#fff')}</div>` + FIT;
  }
  throw new Error('tipo desconhecido: ' + x.tipo);
}

const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
for (const c of cfg.concursos) {
  if (so.length && !so.includes(c.id)) continue;
  const p = paleta(c.id);
  const out = path.join(root, 'saida', 'linha-ano', c.id);
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const feitos = [];
  for (const x of c.pecas) for (const story of [false, true]) {
    const nome = `ANO-${c.cod}-${x.lote}-${x.nn}-${x.ang}-${story ? 'STORY' : 'FEED'}`;
    const html = path.join(out, nome + '.html');
    fs.writeFileSync(html, peca(c, p, x, story));
    const pg = await b.newPage({ viewport: { width: 1080, height: story ? 1920 : 1350 } });
    await pg.goto('file://' + html, { waitUntil: 'networkidle' });
    await pg.waitForFunction(() => document.body.dataset.ok === '1', null, { timeout: 15000 });
    await pg.waitForTimeout(200);
    const quebradas = await pg.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.src));
    if (quebradas.length) console.log('! imagem não carregou', nome, quebradas);
    await pg.screenshot({ path: path.join(out, nome + '.png') }); await pg.close();
    fs.rmSync(html); feitos.push(nome);
  }
  console.log(c.id, feitos.length, 'PNGs');
}
await b.close();
