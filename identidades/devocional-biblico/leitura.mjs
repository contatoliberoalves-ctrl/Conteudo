// PDF com a leitura completa do dia (identidade Aurora), texto da Bíblia Portuguesa Mundial (domínio público, eBible.org).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node identidades/devocional-biblico/leitura.mjs <dia 1-365> [...]
// Precisa do plano.json (rode o cronograma.mjs antes). O texto bíblico é baixado na 1ª vez para entregas/devocional-biblico/biblia/.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const BASE = path.join(root, '../../entregas/devocional-biblico');
const plano = JSON.parse(fs.readFileSync(path.join(BASE, 'cronograma/plano.json'), 'utf8'));
const TEXTOS = fs.existsSync(path.join(root, 'textos.json')) ? JSON.parse(fs.readFileSync(path.join(root, 'textos.json'), 'utf8')) : {};
const OUT = path.join(BASE, 'leituras');
const BIB = path.join(BASE, 'biblia');

const COD = { 'Gênesis': 'GEN', 'Êxodo': 'EXO', 'Levítico': 'LEV', 'Números': 'NUM', 'Deuteronômio': 'DEU', 'Josué': 'JOS', 'Juízes': 'JDG', 'Rute': 'RUT', '1 Samuel': '1SA', '2 Samuel': '2SA', '1 Reis': '1KI', '2 Reis': '2KI', '1 Crônicas': '1CH', '2 Crônicas': '2CH', 'Esdras': 'EZR', 'Neemias': 'NEH', 'Ester': 'EST', 'Jó': 'JOB', 'Salmos': 'PSA', 'Salmo': 'PSA', 'Provérbios': 'PRO', 'Eclesiastes': 'ECC', 'Cânticos': 'SNG', 'Isaías': 'ISA', 'Jeremias': 'JER', 'Lamentações': 'LAM', 'Ezequiel': 'EZK', 'Daniel': 'DAN', 'Oseias': 'HOS', 'Joel': 'JOL', 'Amós': 'AMO', 'Obadias': 'OBA', 'Jonas': 'JON', 'Miqueias': 'MIC', 'Naum': 'NAM', 'Habacuque': 'HAB', 'Sofonias': 'ZEP', 'Ageu': 'HAG', 'Zacarias': 'ZEC', 'Malaquias': 'MAL', 'Mateus': 'MAT', 'Marcos': 'MRK', 'Lucas': 'LUK', 'João': 'JHN', 'Atos': 'ACT', 'Romanos': 'ROM', '1 Coríntios': '1CO', '2 Coríntios': '2CO', 'Gálatas': 'GAL', 'Efésios': 'EPH', 'Filipenses': 'PHP', 'Colossenses': 'COL', '1 Tessalonicenses': '1TH', '2 Tessalonicenses': '2TH', '1 Timóteo': '1TI', '2 Timóteo': '2TI', 'Tito': 'TIT', 'Filemom': 'PHM', 'Hebreus': 'HEB', 'Tiago': 'JAS', '1 Pedro': '1PE', '2 Pedro': '2PE', '1 João': '1JN', '2 João': '2JN', '3 João': '3JN', 'Judas': 'JUD', 'Apocalipse': 'REV' };

if (!fs.existsSync(BIB)) {
  fs.mkdirSync(BIB, { recursive: true });
  execSync(`curl -sL -o "${BIB}/b.zip" https://ebible.org/Scriptures/porbrbsl_usfm.zip && cd "${BIB}" && unzip -oq b.zip && rm b.zip`);
}
const cache = {};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const limpa = s => s.replace(/\\f .*?\\f\*/g, '').replace(/\\x .*?\\x\*/g, '').replace(/\\\+?w ([^|\\]*)(\|[^\\]*)?\\\+?w\*/g, '$1').replace(/\\\+?[a-z]+\d?\*?/g, '').replace(/\s+/g, ' ');
// Um livro vira {cap: [blocos]}; bloco = {tipo: 'p'|'q1'|'q2'|'d'|'s'|'qs'|'b', partes: [{v, txt}]}
function livro(cod) {
  if (cache[cod]) return cache[cod];
  const arq = fs.readdirSync(BIB).find(f => f.includes(`-${cod}`) && f.endsWith('.usfm'));
  const caps = {}; let cap = 0, bloco = null;
  const novo = tipo => { bloco = { tipo, partes: [] }; (caps[cap] ||= []).push(bloco); };
  for (const linha of fs.readFileSync(path.join(BIB, arq), 'utf8').split(/\r?\n/)) {
    const m = linha.match(/^\\(\S+)\s?(.*)$/); if (!m) { if (bloco && linha.trim()) bloco.partes.push({ txt: limpa(linha) }); continue; }
    const [, mk, resto] = m;
    if (mk === 'c') { cap = +resto.trim(); bloco = null; continue; }
    if (!cap) continue;
    if (['p', 'm', 'pi', 'pi1', 'nb', 'li', 'li1', 'pmo', 'mi'].includes(mk)) novo('p');
    else if (/^q\d?$/.test(mk)) novo(mk === 'q' || mk === 'q1' ? 'q1' : 'q2');
    else if (mk === 'ms1') { bloco = null; continue; }
    else if (mk === 'd' || /^s\d?$/.test(mk) || mk === 'qs' || mk === 'b') { novo(mk === 'qs' ? 'qs' : mk === 'b' ? 'b' : mk === 'd' ? 'd' : 's'); }
    else if (mk !== 'v') continue;
    const txt = mk === 'v' ? resto : resto;
    if (mk === 'v') { const vm = txt.match(/^(\d+\S*)\s(.*)$/); if (!bloco) novo('p'); bloco.partes.push({ v: vm[1], txt: limpa(vm[2]) }); }
    else if (txt.trim()) bloco.partes.push({ txt: limpa(txt) });
  }
  return (cache[cod] = caps);
}
// "Gênesis 1-2; Salmo 1" -> [{nome, cap}]
const refs = s => s.split('; ').flatMap(r => { const m = r.match(/^(.+) (\d+)(?:-(\d+))?$/); const a = +m[2], b = +(m[3] || m[2]); return Array.from({ length: b - a + 1 }, (_, i) => ({ nome: m[1], cap: a + i })); });

const C = { creme: '#FBF4EA', areia: '#EFDCC4', terracota: '#C0643B', dourado: '#D9A441', cafe: '#3A2418' };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const FONTES = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Literata:opsz,wght@7..72,400;7..72,600&family=Inter:wght@500;600;700;800&display=swap';
const sim = px => `<svg viewBox="0 0 100 100" width="${px}" height="${px}"><path d="M14 70 A36 36 0 0 1 86 70" fill="none" stroke="${C.terracota}" stroke-width="5"/><path d="M26 70 A24 24 0 0 1 74 70" fill="none" stroke="${C.dourado}" stroke-width="5"/><path d="M50 18 V82 M36 36 H64" stroke="${C.cafe}" stroke-width="7" stroke-linecap="round"/><path d="M8 82 H92" stroke="${C.cafe}" stroke-width="5" stroke-linecap="round"/></svg>`;
const bonito = s => s.replace(/(\d+)-(\d+)/g, (_, a, b) => `${a} ${+b === +a + 1 ? 'e' : 'a'} ${b}`).replace(/; /g, ' · ');

function capitulo({ nome, cap }) {
  const blocos = livro(COD[nome])[cap] || [];
  const rot = nome === 'Salmos' || nome === 'Salmo' ? `Salmo ${cap}` : `${nome} ${cap}`;
  const corpo = blocos.map(b => {
    const t = b.partes.map(p => (p.v ? `<sup>${p.v}</sup>` : '') + esc(p.txt.trim())).join(' ');
    if (b.tipo === 'b') return '<div style="height:2.5mm"></div>';
    if (!t) return '';
    if (b.tipo === 'd') return `<p class="d">${t}</p>`;
    if (b.tipo === 's') return `<p class="s">${t}</p>`;
    if (b.tipo === 'qs') return `<p class="qs">${t}</p>`;
    return `<p class="${b.tipo}">${t}</p>`;
  }).filter(Boolean);
  const n = blocos.some(b => b.tipo === 'q1') ? 4 : 0;
  return `<section class="cap"><div style="break-inside:avoid"><h2><span>${rot.replace(/ (\d+)$/, '')}</span> ${cap}</h2>${corpo.slice(0, n).join('')}</div>${corpo.slice(n).join('')}</section>`;
}

function documento(p) {
  const t = TEXTOS[p.n];
  const lista = [...refs(p.a), ...refs(p.b)];
  return `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>
  @page{size:A4;margin:18mm 20mm 20mm}
  body{margin:0;font-family:Inter;color:${C.cafe};font-variant-numeric:lining-nums;-webkit-print-color-adjust:exact}
  .topo{text-align:center;padding:6mm 0 8mm;border-bottom:1.5px solid ${C.areia};margin-bottom:6mm}
  .k{font-size:9pt;font-weight:800;letter-spacing:.26em;color:${C.terracota}}
  .dia{font-family:Fraunces;font-weight:600;font-size:46pt;line-height:1;margin-top:2mm}
  .passagens{display:flex;gap:4mm;justify-content:center;margin-top:5mm}
  .pill{background:${C.creme};border:1px solid ${C.areia};border-radius:3mm;padding:2.5mm 5mm;font-family:Fraunces;font-weight:600;font-size:13pt}
  .intro{font-size:11pt;line-height:1.6;color:#4a392d;margin:0 0 4mm}
  .cap{margin-top:7mm}
  h2{font-family:Fraunces;font-weight:600;font-size:22pt;margin:0 0 3mm;padding-bottom:2mm;border-bottom:1px solid ${C.areia};break-after:avoid}
  h2 span{color:${C.terracota}}
  p{font-family:Literata;font-size:11.5pt;line-height:1.62;margin:0 0 2.2mm;text-align:justify;hyphens:auto;orphans:2;widows:2}
  p.q1{text-align:left;margin:0 0 .6mm;padding-left:6mm;text-indent:-6mm}
  p.q2{text-align:left;margin:0 0 .6mm;padding-left:12mm;text-indent:-6mm}
  p.d{font-family:Inter;font-size:9.5pt;font-style:italic;color:#8a7868}
  p.s{font-family:Inter;font-size:10pt;font-weight:700;color:${C.terracota};margin-top:4mm}
  p.qs{text-align:right;font-style:italic;color:#8a7868}
  sup{font-family:Inter;font-size:7pt;font-weight:800;color:${C.terracota};margin-right:.8mm;vertical-align:super;line-height:0}
  .fim{break-inside:avoid;margin-top:10mm;background:${C.creme};border:1px solid ${C.areia};border-radius:4mm;padding:7mm}
  .linha{border-bottom:1px solid ${C.areia};height:9mm}
  .cred{font-size:8pt;color:#9a8878;text-align:center;margin-top:8mm}
  </style></head><body>
  <div class="topo">${sim(64)}<div class="k" style="margin-top:3mm">DEVOCIONAL BÍBLICO · ${p.dia} DE ${MESES[p.mes].toUpperCase()} DE 2027</div>
    <div class="dia">Dia ${p.n} <span style="font-size:16pt;color:#8a7868">de 365</span></div>
    <div class="passagens"><span class="pill">${bonito(p.a)}</span><span class="pill">${bonito(p.b)}</span></div></div>
  ${t ? `<p class="intro" style="font-family:Fraunces;font-weight:600;font-size:14pt;color:${C.cafe}">${t.saudacao}</p><p class="intro">${t.resumo}</p>` : ''}
  ${lista.map(capitulo).join('')}
  <div class="fim"><div class="k">PARA PENSAR</div>
    <div style="font-family:Fraunces;font-weight:600;font-size:15pt;margin-top:2mm">${t ? t.pergunta : 'O que esta leitura me mostra sobre Deus? E o que ela pede de mim?'}</div>
    <div class="linha"></div><div class="linha"></div><div class="linha"></div>
    <div style="font-size:10.5pt;font-weight:700;margin-top:5mm;color:#6b5a4c">Terminou? Comenta <span style="color:${C.terracota}">“li”</span> no grupo.</div></div>
  <div class="cred">Texto bíblico: Bíblia Portuguesa Mundial (domínio público), eBible.org</div>
  </body></html>`;
}

const dias = process.argv.slice(2).map(Number).filter(n => n >= 1 && n <= 365);
if (!dias.length) { console.log('informe o dia (1-365)'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const b = await chromium.launch(launch);
for (const n of dias) {
  const p = plano[n - 1];
  const pg = await b.newPage();
  await pg.setContent(documento(p), { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  const rodape = `<div style="width:100%;font-family:Inter,sans-serif;font-size:7.5pt;color:#9a8878;padding:0 20mm;display:flex;justify-content:space-between"><span>Devocional Bíblico · Dia ${n}</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`;
  await pg.pdf({ path: path.join(OUT, `leitura-dia-${String(n).padStart(3, '0')}.pdf`), format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<div></div>', footerTemplate: rodape, margin: { top: '18mm', bottom: '20mm', left: '20mm', right: '20mm' } });
  await pg.close();
}
await b.close();
console.log('✓', dias.length, 'leitura(s) em', OUT);
