// Prints e checagem automática de um site de aluno (etapa 6, revisão).
// Tira a página inteira e cada seção em 375 px (celular) e 1440 px (desktop) e procura problemas
// que dá para medir: rolagem lateral, texto estourando, imagem sem alt, alvo de toque pequeno,
// contraste baixo, título/descrição/og:image ausentes, links de WhatsApp quebrados, número da OAB.
//
// Uso (na raiz do repositório):
//   CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node sites-alunos/ferramentas/prints.mjs <cliente> [pasta]
// <cliente> é a pasta em sites-alunos/clientes/; [pasta] é o que fotografar: "site" (padrão) ou "opcoes".
// Saída: clientes/<cliente>/revisao/<pasta>/<página>-<largura>[-secao-N].png e checagem.json (fora do git).
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [cliente, alvo = 'site'] = process.argv.slice(2);
if (!cliente) { console.error('uso: node prints.mjs <cliente> [site|opcoes]'); process.exit(1); }
const pasta = path.join(RAIZ, 'clientes', cliente, alvo);
if (!fs.existsSync(pasta)) { console.error('não existe: ' + pasta); process.exit(1); }
const saida = path.join(RAIZ, 'clientes', cliente, 'revisao', alvo);
fs.mkdirSync(saida, { recursive: true });

let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = createRequire(path.join(RAIZ, '../moldes/treino-de-pecas/package.json'))('playwright')); }

// servidor estático simples (nunca file://: fontes, módulos e fetch se comportam como no ar)
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = path.join(pasta, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(pasta) || !fs.existsSync(f)) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'content-type': TIPOS[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const porta = srv.address().port;

const paginas = fs.readdirSync(pasta, { recursive: true }).filter((f) => f.endsWith('.html')).sort();
const opts = { executablePath: process.env.CHROMIUM_PATH || undefined };
if (process.env.RENDER_PROXY) opts.proxy = { server: process.env.RENDER_PROXY, bypass: '127.0.0.1,localhost' };
const browser = await chromium.launch(opts);
const relatorio = {};

for (const pg of paginas) {
  const nome = pg.replace(/\.html$/, '').replace(/[\\/]/g, '_');
  relatorio[pg] = {};
  for (const largura of [375, 1440]) {
    const ctx = await browser.newContext({ viewport: { width: largura, height: largura < 800 ? 812 : 900 }, deviceScaleFactor: 1,
      reducedMotion: 'no-preference' });
    const page = await ctx.newPage();
    const erros = [];
    page.on('pageerror', (e) => erros.push('JS: ' + e.message));
    page.on('requestfailed', (r) => erros.push('falhou: ' + r.url()));
    await page.goto(`http://127.0.0.1:${porta}/${pg}`, { waitUntil: 'networkidle' });
    // rola até o fim para disparar lazy-load e animações de entrada, depois volta ao topo
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 2500));
    });
    await page.screenshot({ path: path.join(saida, `${nome}-${largura}.png`), fullPage: true });
    // dobra (primeira tela): o que o visitante vê em 5 segundos
    await page.screenshot({ path: path.join(saida, `${nome}-${largura}-dobra.png`) });
    const secoes = await page.$$('body > section, main > section, body > header, body > footer, main > header');
    for (let i = 0; i < secoes.length && largura === 375; i++) {
      await secoes[i].screenshot({ path: path.join(saida, `${nome}-${largura}-secao-${String(i + 1).padStart(2, '0')}.png`) }).catch(() => {});
    }
    const achados = await page.evaluate((largura) => {
      const a = [];
      const doc = document.documentElement;
      if (doc.scrollWidth > window.innerWidth + 1) a.push(`rolagem lateral: página tem ${doc.scrollWidth}px em ${window.innerWidth}px`);
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width && r.right > window.innerWidth + 1 && getComputedStyle(el).position !== 'fixed') {
          a.push(`estoura a largura: <${el.tagName.toLowerCase()}${el.className ? ' .' + String(el.className).split(' ')[0] : ''}> vai até ${Math.round(r.right)}px`);
          if (a.length > 12) break;
        }
      }
      for (const img of document.images) if (!img.hasAttribute('alt')) a.push('imagem sem alt: ' + img.src.split('/').pop());
      if (largura < 800) {
        for (const el of document.querySelectorAll('a, button, input, select, textarea, [role=button]')) {
          const r = el.getBoundingClientRect();
          if (r.width && r.height && (r.width < 24 || r.height < 24) && getComputedStyle(el).display !== 'inline')
            a.push(`alvo de toque < 24px: "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" (${Math.round(r.width)}×${Math.round(r.height)})`);
        }
      }
      // contraste aproximado: texto sobre a cor de fundo do ancestral mais próximo com fundo sólido
      const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
      const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const fundo = (el) => { for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length >= 3 && (c[3] ?? 1) > 0.9 && !getComputedStyle(e).backgroundImage.includes('url')) return c; } return [255, 255, 255]; };
      const vistos = new Set();
      for (const el of document.querySelectorAll('p, li, a, span, h1, h2, h3, h4, button, label, small')) {
        if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
        const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity < 0.1) continue;
        const c = rgb(cs.color); const f = fundo(el);
        const L1 = lum(c), L2 = lum(f); const cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
        const grande = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
        if (cr < (grande ? 3 : 4.5)) { const t = el.textContent.trim().slice(0, 40); if (!vistos.has(t)) { vistos.add(t); a.push(`contraste ${cr.toFixed(1)}:1 em "${t}" (confira: fundo pode ser imagem)`); } }
        if (vistos.size > 10) break;
      }
      const meta = (s) => document.querySelector(s);
      if (!document.title) a.push('sem <title>');
      if (!meta('meta[name=description]')) a.push('sem meta description');
      if (!meta('meta[property="og:image"]')) a.push('sem og:image (imagem de compartilhamento)');
      if (!meta('meta[name=viewport]')) a.push('sem meta viewport');
      if (document.documentElement.lang !== 'pt-BR') a.push('html sem lang="pt-BR"');
      if (document.querySelectorAll('h1').length !== 1) a.push(`${document.querySelectorAll('h1').length} h1 na página (deve ser 1)`);
      for (const l of document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]')) {
        if (!/wa\.me\/55\d{10,11}(\?|$)/.test(l.href) && !/api\.whatsapp\.com\/send\?phone=55\d{10,11}/.test(l.href)) a.push('link de WhatsApp fora do formato wa.me/55DDDNÚMERO: ' + l.href);
      }
      if (!/OAB\s*\/?\s*[A-Z]{2}\s*[\d.]+/i.test(document.body.innerText)) a.push('número de inscrição na OAB não encontrado no texto (obrigatório)');
      if (!document.querySelector('script[type="application/ld+json"]')) a.push('sem JSON-LD (schema.org LegalService/Attorney)');
      const fontes = new Set([...document.querySelectorAll('body *')].map((e) => getComputedStyle(e).fontFamily.split(',')[0].trim()));
      if (fontes.size > 3) a.push('famílias de fonte em uso: ' + [...fontes].join(' | '));
      return a;
    }, largura);
    relatorio[pg][largura] = [...achados, ...erros];
    await ctx.close();
  }
}
await browser.close();
srv.close();
fs.writeFileSync(path.join(saida, 'checagem.json'), JSON.stringify(relatorio, null, 2));
let total = 0;
for (const [pg, porLargura] of Object.entries(relatorio)) for (const [l, itens] of Object.entries(porLargura)) {
  if (itens.length) console.log(`\n${pg} @ ${l}px`); for (const i of itens) { console.log('  - ' + i); total++; }
}
console.log(`\n${paginas.length} página(s), ${total} achado(s). Prints em ${path.relative(process.cwd(), saida)}/`);
