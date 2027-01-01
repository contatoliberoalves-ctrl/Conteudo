// Criativos de divulgação dos Mapas do Edital (feed 1080×1350 e stories 1080×1920), com prints reais dos mapas.
// Textos em kits/criativos/mapas-<id>-<familia>.json (vão para o git: material de divulgação).
// Layouts em criativos-mapas/<familia>.mjs; cada um exporta { layouts: { nome: (d, ctx) => html } }.
// Famílias de hoje: "marca" (identidade da página de venda, prints em destaque) e "nativo" (cara de post de gente: story, Notas, tweet, print, trash).
// Nos stories, 250 px no topo e 330 no pé ficam livres (interface do Instagram).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node criativos-mapas.mjs <id> [familia] [nome]
//   → saida/mapas-<id>/criativos/NN-<familia>-<nome>.png e saida/mapas-<id>/criativos/_folha.png (folha de contato)
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { marca, simbolo } from './template.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const [id, soFam, soNome] = process.argv.slice(2);
if (!id) { console.log('uso: node criativos-mapas.mjs <id> [familia] [nome]'); process.exit(1); }
const FAMILIAS = ['marca', 'nativo', 'autoral'];
const dirMapas = path.join(root, 'kits', id, 'mapas');
// Material real do pack. Numa sessão nova (conteúdo pago fora do git), as páginas vêm dos PDFs do Drive,
// renderizadas em build/material/<id>/ (capa.png, boneco*.png e paginas/*.png): veja kits/README.md.
const cache = path.join(root, 'build', 'material', id);
const pack = fs.existsSync(path.join(dirMapas, 'pack.json')) ? JSON.parse(fs.readFileSync(path.join(dirMapas, 'pack.json'), 'utf8')) : {};
const saidaMapas = path.join(dirMapas, 'saida');
const fatos = JSON.parse(fs.readFileSync(path.join(root, 'kits', 'criativos', `mapas-${id}-fatos.json`), 'utf8'));

// ---------- contexto comum aos layouts
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sub = s => String(s ?? '').replace(/\{\{(\w+)\}\}/g, (_, k) => fatos[k] ?? `{{${k}}}`);
// [[destaque]] na cor hl, **negrito** na cor b, \n quebra de linha
const r = (s, hl = fatos.cores.acentoClaro, b = 'inherit') => esc(sub(s)).replace(/\n/g, '<br>')
  .replace(/\*\*(.+?)\*\*/g, `<b style="font-weight:800;color:${b}">$1</b>`)
  .replace(/\[\[(.+?)\]\]/g, `<span style="color:${hl}">$1</span>`);
const existe = f => fs.existsSync(f);
// mapa('10-legislacao-tributaria__46') aceita o nome inteiro ou só "pasta__NN"
const lista = d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.png')).sort() : [];
const todos = lista(path.join(saidaMapas, 'png'));
const doCache = lista(path.join(cache, 'paginas'));
// pagina('03-informatica-p2-012') ou só um trecho do nome: página real do PDF, renderizada no cache
const pagina = nome => {
  const f = doCache.find(x => x === nome + '.png') || doCache.find(x => x.includes(nome));
  if (!f) throw new Error('página não encontrada no cache: ' + nome);
  return 'file://' + path.join(cache, 'paginas', f);
};
const paginas = (trecho = '') => doCache.filter(f => f.includes(trecho)).map(f => f.replace(/\.png$/, ''));
const mapa = nome => {
  const f = todos.find(x => x === nome + '.png') || todos.find(x => x.startsWith(nome + '-') || x.startsWith(nome));
  if (!f) return pagina(nome);
  return 'file://' + path.join(saidaMapas, 'png', f);
};
const capa = () => 'file://' + (existe(path.join(saidaMapas, 'pack', 'capa.png')) ? path.join(saidaMapas, 'pack', 'capa.png') : path.join(cache, 'capa.png'));
const boneco = n => {
  for (const d of [path.join(root, 'mapas', 'bonecos'), cache, path.join(root, 'build', 'material')]) {
    const f = lista(d).find(x => x.startsWith(n) || x.startsWith('boneco-' + n));
    if (f) return 'file://' + path.join(d, f);
  }
  throw new Error('boneco: ' + n);
};
const listaMapas = pasta => todos.filter(f => f.startsWith(pasta)).map(f => f.replace(/\.png$/, ''));
// Os layouts nasceram na paleta da Receita (fisco-menta). Para outro concurso, os tons fixos dessa paleta
// são trocados pelos de fatos.cores (acento, acentoClaro, fundo, lilas): basta o fatos.json trazer as cores do tema.
const rgb = h => { const x = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)).join(','); };
const BASE = { '95,227,182': 'acentoClaro', '31,184,137': 'acento', '26,20,48': 'fundo', '140,110,240': 'lilas' };
const recolor = html => {
  const c = fatos.cores;
  for (const [k, nome] of Object.entries(BASE)) if (c[nome]) html = html.replaceAll(`rgba(${k},`, `rgba(${rgb(c[nome])},`);
  if (c.acento) html = html.replaceAll('#25C996', c.acentoClaro || c.acento).replaceAll('#159E74', c.acentoTexto || c.acento).replaceAll('#CFCAE6', c.suave || '#CFCAE6');
  return html;
};
const ctx = { esc, r, sub, fatos, pack, mapa, pagina, paginas, capa, boneco, listaMapas, marca, simbolo, cores: fatos.cores };

const FONTES = 'https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&family=Big+Shoulders+Display:wght@800;900&family=Inter:wght@400;500;600;700;800;900&family=Roboto:wght@400;500;700&family=Comic+Neue:wght@700&family=Caveat:wght@600;700&display=swap';

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const base = path.join(root, 'saida', 'mapas-' + id);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
// famílias além das 3 fixas (ex.: lotes de campanha "ano-a"): qualquer kits/criativos/mapas-<id>-<familia>.json,
// com layouts em criativos-mapas/<familia>.mjs; cada uma sai numa pasta própria, numerada a partir de 01.
const extras = fs.readdirSync(path.join(root, 'kits', 'criativos')).map(f => (f.match(new RegExp(`^mapas-${id}-(.+)\\.json$`)) || [])[1])
  .filter(f => f && f !== 'fatos' && !FAMILIAS.includes(f)).sort();

let n = 0, avisos = 0, num = 0;
const feitos = [];
let out;
for (const fam of [...FAMILIAS, ...extras]) {
  const propria = !FAMILIAS.includes(fam);
  out = path.join(base, propria ? 'criativos-' + fam : 'criativos'); fs.mkdirSync(out, { recursive: true });
  if (propria) num = 0;
  // a família "autoral" tem layouts próprios de cada concurso: criativos-mapas/autoral-<id>.mjs
  const fj = path.join(root, 'kits', 'criativos', `mapas-${id}-${fam}.json`), fl = path.join(root, 'criativos-mapas', fam === 'autoral' ? `autoral-${id}.mjs` : existe(path.join(root, 'criativos-mapas', `${fam}-${id}.mjs`)) ? `${fam}-${id}.mjs` : fam + '.mjs');
  if (!existe(fj) || !existe(fl)) continue;
  const { layouts } = await import(fl + '?t=' + Date.now());
  const lista = JSON.parse(fs.readFileSync(fj, 'utf8'));
  for (const d of lista) {
    num++;
    const nn = String(num).padStart(2, '0'), arq = `${nn}-${fam}-${d.nome}.png`;
    if (soFam && soFam !== fam) continue;
    if (soNome && soNome !== d.nome && soNome !== nn) continue;
    const st = d.formato === 'story', W = 1080, H = st ? 1920 : 1350;
    if (!layouts[d.layout]) { console.log('! layout inexistente', fam, d.layout); avisos++; continue; }
    let corpo;
    try { corpo = recolor(layouts[d.layout](d, { ...ctx, W, H, st })); } catch (e) { console.log('!', nn, d.nome, e.message); avisos++; continue; }
    const html = `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet">${fatos.fontes ? `<link href="${fatos.fontes}" rel="stylesheet">` : ''}<style>*{box-sizing:border-box}body{margin:0}</style></head><body><div id="a" style="position:relative;width:${W}px;height:${H}px;overflow:hidden">${corpo}</div>
<script>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.complete?1:new Promise(o=>{i.onload=i.onerror=o}))]).then(()=>{const a=document.getElementById('a').getBoundingClientRect();window.__fora=[...document.querySelectorAll('#a *')].filter(e=>{if(e.closest('[data-livre]')||e.tagName==='IMG'||e.closest('svg'))return false;const b=e.getBoundingClientRect();return b.width&&(b.right>a.right+2||b.bottom>a.bottom+2||b.left<a.left-2)}).length;window.__quebrada=[...document.images].filter(i=>!i.naturalWidth).length;window.__pronto=true})</script></body></html>`;
    const f = path.join(root, 'build', `criativo-mapas-${id}-${fam}.html`); fs.writeFileSync(f, html);
    const page = await browser.newPage({ viewport: { width: W, height: H } });
    await page.goto('file://' + f, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__pronto === true, null, { timeout: 60000 }); await page.waitForTimeout(150);
    const [fora, quebrada] = await page.evaluate(() => [window.__fora, window.__quebrada]);
    await (await page.$('#a')).screenshot({ path: path.join(out, arq) });
    await page.close(); n++; feitos.push(arq);
    if (fora || quebrada) { avisos++; console.log('!', arq, fora ? `${fora} elementos passam da borda` : '', quebrada ? `${quebrada} imagens quebradas` : ''); }
  }
}
await browser.close();
console.log(avisos ? '!' : '✓', n, 'criativos em', base, avisos ? `(${avisos} avisos)` : '');
