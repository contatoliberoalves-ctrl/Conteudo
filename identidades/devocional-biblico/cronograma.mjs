// Cronograma de leitura bíblica em 1 ano (2027) na identidade Aurora do Devocional Bíblico.
// Duas leituras por dia: (1) Antigo Testamento sem Salmos, em ordem; (2) Novo Testamento em ordem com os Salmos intercalados.
// Gera entregas/devocional-biblico/cronograma/cronograma-leitura-biblica-2027.pdf e um PNG 1080×1920 por mês.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node identidades/devocional-biblico/cronograma.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, '../../entregas/devocional-biblico/cronograma');
const ANO = 2027;

const AT = [['Gênesis', 50], ['Êxodo', 40], ['Levítico', 27], ['Números', 36], ['Deuteronômio', 34], ['Josué', 24], ['Juízes', 21], ['Rute', 4], ['1 Samuel', 31], ['2 Samuel', 24], ['1 Reis', 22], ['2 Reis', 25], ['1 Crônicas', 29], ['2 Crônicas', 36], ['Esdras', 10], ['Neemias', 13], ['Ester', 10], ['Jó', 42], ['Provérbios', 31], ['Eclesiastes', 12], ['Cânticos', 8], ['Isaías', 66], ['Jeremias', 52], ['Lamentações', 5], ['Ezequiel', 48], ['Daniel', 12], ['Oseias', 14], ['Joel', 3], ['Amós', 9], ['Obadias', 1], ['Jonas', 4], ['Miqueias', 7], ['Naum', 3], ['Habacuque', 3], ['Sofonias', 3], ['Ageu', 2], ['Zacarias', 14], ['Malaquias', 4]];
const NT = [['Mateus', 28], ['Marcos', 16], ['Lucas', 24], ['João', 21], ['Atos', 28], ['Romanos', 16], ['1 Coríntios', 16], ['2 Coríntios', 13], ['Gálatas', 6], ['Efésios', 6], ['Filipenses', 4], ['Colossenses', 4], ['1 Tessalonicenses', 5], ['2 Tessalonicenses', 3], ['1 Timóteo', 6], ['2 Timóteo', 4], ['Tito', 3], ['Filemom', 1], ['Hebreus', 13], ['Tiago', 5], ['1 Pedro', 5], ['2 Pedro', 3], ['1 João', 5], ['2 João', 1], ['3 João', 1], ['Judas', 1], ['Apocalipse', 22]];

const caps = lista => lista.flatMap(([l, n]) => Array.from({ length: n }, (_, i) => [l, i + 1]));
const trilha1 = caps(AT);                                   // 779 capítulos
const nt = caps(NT), sl = caps([['Salmos', 150]]);          // 260 + 150
const trilha2 = [];                                          // NT com um salmo a cada ~1,7 capítulo
for (let i = 0, j = 0; i < nt.length || j < sl.length;) {
  if (j < sl.length && (i >= nt.length || j / sl.length <= i / nt.length)) trilha2.push(sl[j++]); else trilha2.push(nt[i++]);
}
const DIAS = 365;
const fatia = (t, d) => t.slice(Math.floor(t.length * d / DIAS), Math.floor(t.length * (d + 1) / DIAS));
// "Gênesis 1-3" · "Gênesis 50; Êxodo 1" · "Mateus 1; Salmo 1"
function fmt(cs) {
  const g = [];
  for (const [l, c] of cs) { const u = g[g.length - 1]; if (u && u.l === l && u.f === c - 1) u.f = c; else g.push({ l, i: c, f: c }); }
  return g.map(x => `${x.l === 'Salmos' ? (x.i === x.f ? 'Salmo' : 'Salmos') : x.l} ${x.i === x.f ? x.i : x.i + '-' + x.f}`).join('; ');
}
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const plano = Array.from({ length: DIAS }, (_, d) => {
  const dt = new Date(Date.UTC(ANO, 0, 1 + d));
  return { n: d + 1, mes: dt.getUTCMonth(), dia: dt.getUTCDate(), a: fmt(fatia(trilha1, d)), b: fmt(fatia(trilha2, d)) };
});
// conferência: todos os capítulos uma vez
const tot = plano.length && trilha1.length + trilha2.length;
if (tot !== 1189) throw new Error('total de capítulos ' + tot);
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'plano.json'), JSON.stringify(plano, null, 1));

const C = { branco: '#FFFFFF', creme: '#FBF4EA', areia: '#EFDCC4', terracota: '#C0643B', dourado: '#D9A441', cafe: '#3A2418' };
const FONTES = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@500;600;700;800&display=swap';
const sim = px => `<svg viewBox="0 0 100 100" width="${px}" height="${px}"><path d="M14 70 A36 36 0 0 1 86 70" fill="none" stroke="${C.terracota}" stroke-width="5"/><path d="M26 70 A24 24 0 0 1 74 70" fill="none" stroke="${C.dourado}" stroke-width="5"/><path d="M50 18 V82 M36 36 H64" stroke="${C.cafe}" stroke-width="7" stroke-linecap="round"/><path d="M8 82 H92" stroke="${C.cafe}" stroke-width="5" stroke-linecap="round"/></svg>`;
const caixa = px => `<span style="display:inline-block;width:${px}px;height:${px}px;border:2px solid ${C.terracota};border-radius:${px * .22}px;flex:none"></span>`;

// ---------- PDF A4 ----------
const pg = (corpo, bg = C.branco) => `<section style="width:210mm;height:297mm;background:${bg};position:relative;overflow:hidden;box-sizing:border-box;page-break-after:always">${corpo}</section>`;
const rodape = n => `<div style="position:absolute;left:18mm;right:18mm;bottom:10mm;display:flex;justify-content:space-between;align-items:center;font-size:8.5pt;color:#9a8878;border-top:1px solid ${C.areia};padding-top:3mm"><span style="display:flex;align-items:center;gap:2mm">${sim(14)} Devocional Bíblico</span><span>${n}</span></div>`;
const capa = pg(`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10mm;padding:0 20mm">
  ${sim(230)}
  <div style="font-size:11pt;font-weight:800;letter-spacing:.3em;color:${C.terracota}">DEVOCIONAL BÍBLICO</div>
  <div style="font-family:Fraunces;font-weight:600;font-size:48pt;line-height:1.02;color:${C.cafe}">A Bíblia inteira<br><span style="color:${C.terracota}">em um ano</span></div>
  <div style="font-size:13pt;line-height:1.55;color:#6b5a4c;max-width:130mm">Cronograma de leitura de 1º de janeiro a 31 de dezembro de ${ANO}. Cerca de 15 minutos por dia.</div></div>`);
const comoUsar = pg(`<div style="padding:24mm 20mm 0">
  <div style="font-size:9.5pt;font-weight:800;letter-spacing:.24em;color:${C.terracota}">COMO FUNCIONA</div>
  <div style="font-family:Fraunces;font-weight:600;font-size:30pt;line-height:1.1;color:${C.cafe};margin-top:3mm">Duas leituras curtas por dia</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin-top:10mm">
    ${[['1', 'Antigo Testamento', 'De Gênesis a Malaquias, na ordem da sua Bíblia, com 2 ou 3 capítulos por dia. Os Salmos ficam de fora desta coluna.'], ['2', 'Novo Testamento e Salmos', 'De Mateus a Apocalipse, com um Salmo a cada um ou dois dias. É a leitura que traz o evangelho e a oração para o seu dia.']].map(([n, t, x]) => `
    <div style="background:${C.creme};border:1px solid ${C.areia};border-radius:5mm;padding:7mm">
      <div style="font-family:Fraunces;font-weight:600;font-size:30pt;color:${C.terracota};line-height:1">${n}</div>
      <div style="font-size:13pt;font-weight:800;color:${C.cafe};margin-top:3mm">${t}</div>
      <div style="font-size:10.5pt;line-height:1.55;color:#5c4a3d;margin-top:2mm">${x}</div></div>`).join('')}</div>
  <div style="font-size:13pt;font-weight:800;color:${C.cafe};margin-top:12mm">Dicas para não desistir</div>
  ${['Escolha um horário fixo: antes do celular, no café da manhã ou antes de dormir.', 'Marque o quadradinho de cada leitura. Ver o progresso ajuda a continuar.', 'Atrasou? Não tente compensar tudo de uma vez. Retome no dia de hoje e recupere aos poucos no fim de semana.', 'Leia com uma pergunta: o que este texto me mostra sobre Deus? E o que ele pede de mim?', 'Comente no grupo o que te marcou. Ler junto é mais fácil do que ler sozinho.'].map(t => `
  <div style="display:flex;gap:4mm;align-items:flex-start;margin-top:4.5mm;font-size:11pt;line-height:1.5;color:#4a392d"><span style="width:2.2mm;height:2.2mm;border-radius:50%;background:${C.terracota};flex:none;margin-top:2.2mm"></span><span>${t}</span></div>`).join('')}
  <div style="margin-top:12mm;border-left:3px solid ${C.dourado};padding:2mm 0 2mm 6mm">
    <div style="font-family:Fraunces;font-weight:600;font-size:17pt;line-height:1.3;color:${C.cafe}">“Lâmpada para os meus pés é a tua palavra e, luz para os meus caminhos.”</div>
    <div style="font-size:10pt;font-weight:700;color:#8a7868;margin-top:2mm">Salmo 119.105</div></div>
  </div>${rodape(2)}`);
const paginasMes = MESES.map((m, mi) => {
  const dias = plano.filter(p => p.mes === mi);
  return pg(`<div style="padding:16mm 18mm 0">
    <div style="display:flex;justify-content:space-between;align-items:flex-end">
      <div><div style="font-size:9pt;font-weight:800;letter-spacing:.24em;color:${C.terracota}">MÊS ${String(mi + 1).padStart(2, '0')} · ${ANO}</div>
      <div style="font-family:Fraunces;font-weight:600;font-size:30pt;line-height:1;color:${C.cafe};margin-top:2mm">${m}</div></div>
      <div style="font-size:9pt;color:#8a7868;text-align:right">Dias ${dias[0].n} a ${dias[dias.length - 1].n} de 365</div></div>
    <div style="display:grid;grid-template-columns:13mm 1fr 1fr;font-size:7.5pt;font-weight:800;letter-spacing:.14em;color:#9a8878;margin-top:6mm;padding-bottom:1.5mm;border-bottom:1.5px solid ${C.cafe}">
      <span>DIA</span><span>1 · ANTIGO TESTAMENTO</span><span>2 · NOVO TESTAMENTO E SALMOS</span></div>
    ${dias.map((p, i) => `<div style="display:grid;grid-template-columns:13mm 1fr 1fr;align-items:center;height:7.25mm;font-size:9.6pt;color:${C.cafe};border-bottom:1px solid ${C.areia};${i % 2 ? '' : `background:${C.creme};`}">
      <span style="font-weight:800;padding-left:1.5mm">${String(p.dia).padStart(2, '0')}</span>
      <span style="display:flex;gap:2.5mm;align-items:center">${caixa(11)}${p.a}</span>
      <span style="display:flex;gap:2.5mm;align-items:center">${caixa(11)}${p.b}</span></div>`).join('')}
  </div>${rodape(mi + 3)}`);
});
const fim = pg(`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8mm;padding:0 25mm">
  ${sim(120)}
  <div style="font-family:Fraunces;font-weight:600;font-size:34pt;line-height:1.08;color:${C.cafe}">Você leu a Bíblia<br><span style="color:${C.terracota}">inteira.</span></div>
  <div style="font-size:12pt;line-height:1.6;color:#6b5a4c">1.189 capítulos, 365 dias. Conta pro grupo e comece de novo: cada leitura mostra coisas que a anterior não mostrou.</div>
  <div style="margin-top:6mm;font-size:10pt;font-weight:700;color:#8a7868">“Renovam-se cada manhã. Grande é a tua fidelidade.” · Lamentações 3.23</div></div>`);

const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const b = await chromium.launch(launch);
const head = `<!doctype html><html><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet"><style>@page{size:A4;margin:0}body{margin:0;font-family:Inter;font-variant-numeric:lining-nums;-webkit-print-color-adjust:exact}</style></head><body>`;
let p = await b.newPage();
await p.setContent(head + capa + comoUsar + paginasMes.join('') + fim + '</body></html>', { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
const estouro = await p.$$eval('section', ss => ss.map((s, i) => s.scrollHeight > s.clientHeight + 1 ? i + 1 : 0).filter(Boolean));
if (estouro.length) console.log('! páginas estouradas:', estouro);
await p.pdf({ path: path.join(OUT, `cronograma-leitura-biblica-${ANO}.pdf`), format: 'A4', printBackground: true });
await p.close();

// ---------- PNGs por mês (1080×1920) ----------
for (let mi = 0; mi < 12; mi++) {
  const dias = plano.filter(x => x.mes === mi);
  const h = Math.min(50, Math.floor(1400 / dias.length));
  const html = `<div style="width:1080px;height:1920px;background:#fff;position:relative;overflow:hidden;padding:0 70px 60px;box-sizing:border-box;color:${C.cafe};display:flex;flex-direction:column;justify-content:center">
    <div style="display:flex;align-items:center;gap:26px">${sim(96)}<div><div style="font-size:22px;font-weight:800;letter-spacing:.24em;color:${C.terracota}">LEITURA BÍBLICA ${ANO}</div>
      <div style="font-family:Fraunces;font-weight:600;font-size:84px;line-height:1">${MESES[mi]}</div></div></div>
    <div style="display:grid;grid-template-columns:76px 1fr 1fr;font-size:17px;font-weight:800;letter-spacing:.12em;color:#9a8878;margin-top:50px;padding-bottom:10px;border-bottom:3px solid ${C.cafe}"><span>DIA</span><span>ANTIGO TESTAMENTO</span><span>NOVO TEST. E SALMOS</span></div>
    ${dias.map((x, i) => `<div style="display:grid;grid-template-columns:76px 1fr 1fr;align-items:center;height:${h}px;font-size:25px;font-weight:600;border-bottom:1.5px solid ${C.areia};${i % 2 ? '' : `background:${C.creme};`}">
      <span style="font-weight:800;padding-left:10px">${String(x.dia).padStart(2, '0')}</span><span>${x.a}</span><span>${x.b}</span></div>`).join('')}
    <div style="margin-top:40px;text-align:center;font-size:24px;font-weight:700;color:#8a7868">Devocional Bíblico · comenta “li” quando terminar</div></div>`;
  p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(head + html + '</body></html>', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(OUT, `${String(mi + 1).padStart(2, '0')}-${MESES[mi].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}.png`) });
  await p.close();
}
await b.close();
console.log('✓ PDF (15 páginas) + 12 meses em', OUT);
