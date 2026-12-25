// Gera o PDF A4 e as páginas em PNG (para a galeria) de cada material do dados.json.
// Uso: node render.mjs [id ...]  -> saida/<id>/<id>.pdf, 1.png … N.png (1080 px de largura) e painel.png.
// Nuvem: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { renderDoc, W, H, semFigura } from './template.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../treino-de-pecas/package.json'))('playwright');
const filtro = process.argv.slice(2);
// dados.json (identidade, capas, apoio…) + uma lição por arquivo em licoes/ (licao-01.json, licao-02.json…).
const todos = JSON.parse(fs.readFileSync(path.join(root, 'dados.json'), 'utf8'));
const pastaLicoes = path.join(root, 'licoes');
if (fs.existsSync(pastaLicoes)) for (const f of fs.readdirSync(pastaLicoes).filter(f => /^licao-.*\.json$/.test(f)).sort()) todos.push(JSON.parse(fs.readFileSync(path.join(pastaLicoes, f), 'utf8')));
// Níveis (licoes/niveis.json: [{id, nome, sub, cor, licoes: [1, 2, …] ou de/ate}]): a capa de cada lição ganha o nome
// do nível e sai um "programa" por nível com a sequência de aulas. Sem o arquivo, um programa só com todas.
const arqNiveis = path.join(pastaLicoes, 'niveis.json');
const niveis = fs.existsSync(arqNiveis) ? JSON.parse(fs.readFileSync(arqNiveis, 'utf8')) : [{ id: 'todas', nome: 'All lessons', cor: 'indigo', de: 0, ate: 999 }];
const licoesTodas = todos.filter(d => /^licao-\d+/.test(d.id) && d.numero != null).sort((a, b) => a.numero - b.numero || a.id.localeCompare(b.id));
const semTags = s => String(s || '').replace(/<br>/g, ' ').replace(/\s+/g, ' ').trim();
const colecao = {};
niveis.forEach((n, k) => {
  const doNivel = licoesTodas.filter(d => n.licoes ? n.licoes.includes(d.numero) : d.numero >= n.de && d.numero <= n.ate);
  if (!doNivel.length) return;
  const pasta = `${String(k + 1).padStart(2, '0')} ${n.nome.replace(/[\\/:·]/g, '-').replace(/\s+/g, ' ')}`;
  const itens = doNivel.map(d => { const capa = d.paginas.find(p => p.tipo === 'capa') || {};
    if (niveis.length > 1 || n.id !== 'todas') capa.livro = `It's Up to You · ${n.nome}`;
    colecao[d.id] = [pasta, `Lesson ${String(d.numero).padStart(2, '0')} - ${semTags(capa.titulo || d.titulo).replace(/[\\/:?*"<>|]/g, '')}.pdf`];
    return { numero: d.numero, titulo: semTags(capa.titulo || d.titulo), sub: capa.sub, figuras: capa.figuras }; });
  const POR = 10, partes = Math.ceil(itens.length / POR), id = `programa-${n.id}`;
  todos.push({ id, titulo: `Programa · ${n.nome}`, legenda: `Sequência de aulas do nível ${n.nome} da It's Up to You, com o que se aprende em cada lição.`,
    paginas: Array.from({ length: partes }, (_, i) => ({ tipo: 'programa', nivel: n, todas: itens, licoes: itens.slice(i * POR, i * POR + POR), parte: i + 1, partes })) });
  colecao[id] = [pasta, '00 - Programme.pdf'];
});
const dados = todos.filter(c => !filtro.length || filtro.includes(c.id));
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
fs.mkdirSync(path.join(root, 'build'), { recursive: true });
const escala = 1080 / W;
for (const c of dados) {
  const html = renderDoc(c, todos);
  const htmlPath = path.join(root, 'build', `${c.id}.html`);
  fs.writeFileSync(htmlPath, html);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: escala });
  await page.goto('file://' + htmlPath);
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
  const avisos = await page.evaluate(h => [...document.querySelectorAll('.pagina')].flatMap((p, i) => {
    const c = p.querySelector('.corpo'); if (!c) return [];
    const sobra = c.getBoundingClientRect().bottom - p.getBoundingClientRect().top - (h - 50);
    return sobra > 1 ? [`página ${i + 1}: conteúdo passa ${Math.round(sobra)} px do rodapé`] : [];
  }), H);
  const outDir = path.join(root, 'saida', c.id);
  fs.rmSync(outDir, { recursive: true, force: true }); fs.mkdirSync(outDir, { recursive: true });
  const secoes = await page.$$('section.pagina');
  for (let i = 0; i < secoes.length; i++) await secoes[i].screenshot({ path: path.join(outDir, `${i + 1}.png`) });
  // unidades de container (cqw/cqh) fazem o Chromium gerar PDF em branco: fixa em px antes de imprimir
  await page.evaluate(() => {
    const P = ['width', 'height', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'];
    const lidos = [...document.querySelectorAll('[style*="cq"]')].map(e => [e, P.map(k => getComputedStyle(e)[k])]);
    lidos.forEach(([e, v]) => P.forEach((k, i) => { e.style[k] = v[i]; }));
    document.querySelectorAll('[style*="container-type"]').forEach(e => { e.style.containerType = 'normal'; });
  });
  await page.pdf({ path: path.join(outDir, `${c.id}.pdf`), width: '210mm', height: '297mm', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  if (fs.statSync(path.join(outDir, `${c.id}.pdf`)).size < 3000 * secoes.length) avisos.push('PDF saiu vazio (confira o arquivo)');
  await page.close();
  if (colecao[c.id]) { const dest = path.join(root, 'saida', '_colecao', colecao[c.id][0]); fs.mkdirSync(dest, { recursive: true }); fs.copyFileSync(path.join(outDir, `${c.id}.pdf`), path.join(dest, colecao[c.id][1])); }
  const n = Math.min(3, secoes.length), w = Math.round(W * escala), h = Math.round(H * escala);
  const painel = await browser.newPage({ viewport: { width: w * n, height: h } });
  const painelHtml = path.join(root, 'build', `${c.id}-painel.html`);
  fs.writeFileSync(painelHtml, `<body style="margin:0;display:flex">${Array.from({ length: n }, (_, i) => `<img src="file://${path.join(outDir, `${i + 1}.png`)}" style="width:${w}px">`).join('')}</body>`);
  await painel.goto('file://' + painelHtml);
  await painel.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
  await painel.screenshot({ path: path.join(outDir, 'painel.png') });
  await painel.close();
  console.log(avisos.length ? '!' : '✓', c.id, `(${secoes.length} páginas A4 + PDF)`);
  avisos.forEach(a => console.log('   ', a));
  if (semFigura.size) { console.log('    sem ilustração 3D (saiu como emoji comum; troque por outro):', [...semFigura].join(' ')); semFigura.clear(); }
  if (avisos.length) process.exitCode = 1;
}
await browser.close();
