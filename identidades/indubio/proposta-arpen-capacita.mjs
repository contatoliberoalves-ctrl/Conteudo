// Proposta Indubio → ARPEN: ARPEN Capacita (suporte mensal de aulas gravadas) + curso do Provimento 222.
// Mesmo visual da proposta "Gravação do curso de capacitação · Provimento 222" (Montserrat, preto, branco e cinza).
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node proposta-arpen-capacita.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const OUT = path.join(root, 'saida', 'arpen-capacita');
fs.mkdirSync(OUT, { recursive: true });
const uri = f => 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'assets', f)).toString('base64');
const LB = uri('logo-branco.png'), LP = uri('logo-preto.png');
const DATA = 'Dezembro de 2026';

const ok = (escuro) => `<svg class="ok" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${escuro ? '#fff' : '#111'}"/><path d="M7 12.4l3.2 3.1L17 8.8" fill="none" stroke="${escuro ? '#111' : '#fff'}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const rod = n => `<div class="rod"><img src="${LP}" alt=""><span>PROPOSTA ARPEN · ${String(n).padStart(2, '0')}</span></div>`;
const lista = (itens, escuro) => `<ul class="it">${itens.map(t => `<li>${ok(escuro)}<span>${t}</span></li>`).join('')}</ul>`;

const P01 = ['Gravação de aula online a cada 15 dias', 'Criação dos links do Meet ou sala no StreamYard', 'Suporte na gravação de cada aula', 'Disponibilização da aula gravada'];
const P02 = ['Tudo o que está no pacote 01', 'Artes próprias para as aulas', 'Identidade visual do ARPEN Capacita'];
const CURSO = ['Suporte para a gravação remota', 'Sistema para hospedar o curso', 'Plano de fundo para a gravação', 'Adaptação dos slides', 'Upload das aulas no sistema'];

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
@page{size:210mm 297mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Montserrat,sans-serif;color:#111}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;padding:20mm 17mm 0;page-break-after:always;break-after:page}
.pg:last-child{page-break-after:auto;break-after:auto}
.preto{background:#111;color:#fff}.cinza{background:#F2F2F0}
.kick{font-size:8.2pt;font-weight:700;letter-spacing:.32em;color:#8a8a8a;text-transform:uppercase}
h2{font-size:31pt;font-weight:800;line-height:1.04;letter-spacing:-.025em;margin-top:5mm}
.rod{position:absolute;left:17mm;right:17mm;bottom:11mm;display:flex;justify-content:space-between;align-items:center}
.rod img{height:6mm}
.rod span{font-size:7.6pt;font-weight:600;letter-spacing:.24em;color:#8a8a8a}
.ok{width:4.4mm;height:4.4mm;flex:none}
.it{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:2.6mm 6mm}
.it li{display:flex;gap:2.6mm;align-items:flex-start;font-size:9.6pt;font-weight:600;line-height:1.3}
/* capa */
.capa .lg{height:12mm;margin-top:-2mm}
.capa .tit{position:absolute;left:17mm;right:17mm;top:84mm}
.capa h1{font-size:47pt;font-weight:800;line-height:1.02;letter-spacing:-.03em;margin-top:6mm}
.capa .barra{width:17mm;height:1.4mm;background:#fff;margin:10mm 0 9mm}
.capa .s1{font-size:15pt;font-weight:700}
.capa .s2{font-size:11.5pt;font-weight:300;color:#cfcfcf;margin-top:2.5mm;line-height:1.5}
.capa .pe{position:absolute;left:17mm;right:17mm;bottom:15mm;border-top:1px solid #3a3a3a;padding-top:8mm;display:flex;justify-content:space-between;align-items:flex-end}
.capa .pe b{display:block;font-size:22pt;font-weight:800;margin-top:3mm;letter-spacing:-.01em}
.capa .pe span.d{font-size:8.2pt;font-weight:600;letter-spacing:.3em;color:#9a9a9a;text-transform:uppercase}
/* proposta */
.grande{font-size:50pt;font-weight:900;letter-spacing:-.035em;line-height:1;margin-top:5mm}
.sil{font-size:11pt;color:#8a8a8a;margin-top:2mm}
.def{font-size:14pt;line-height:1.55;margin-top:6mm;max-width:155mm}
.hr{height:1px;background:#dcdcdc;margin:12mm 0 10mm}
.txt{font-size:11.5pt;line-height:1.75;max-width:165mm}
.txt+.txt{margin-top:3mm}
.passos{display:grid;grid-template-columns:repeat(4,1fr);gap:3.2mm;margin-top:5mm}
.passos div{background:#F2F2F0;border-radius:4.5mm;padding:6mm 5mm 7mm;min-height:52mm}
.passos b{display:block;font-size:22pt;font-weight:800}
.passos strong{display:block;font-size:10.5pt;font-weight:700;margin-top:8mm}
.passos span{display:block;font-size:8.6pt;font-weight:300;line-height:1.5;color:#444;margin-top:1.6mm}
/* formato */
.opcs{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:10mm}
.opc{border:1px solid #dcdcdc;border-radius:5mm;padding:8mm 7mm;background:#fff;position:relative}
.opc.top{background:#111;color:#fff;border-color:#111}
.opc .n{font-size:8.2pt;font-weight:800;letter-spacing:.28em;color:#8a8a8a}
.opc h3{font-size:19pt;font-weight:800;letter-spacing:-.02em;margin-top:2.5mm;line-height:1.1}
.opc p{font-size:9.8pt;font-weight:400;line-height:1.6;color:#555;margin-top:3mm}
.opc.top p{color:#cfcfcf}
.selo{display:inline-block;background:#fff;color:#111;font-size:7.2pt;font-weight:800;letter-spacing:.18em;padding:1.6mm 3mm;border-radius:99px;margin-left:3mm;vertical-align:middle}
.opc .it{grid-template-columns:1fr;margin-top:6mm;padding-top:6mm;border-top:1px solid #dcdcdc}
.opc.top .it{border-color:#333}
.nota{display:flex;gap:4mm;align-items:center;background:#F2F2F0;border-radius:4.5mm;padding:6mm 7mm;margin-top:6mm;font-size:10pt;line-height:1.6}
.nota .seta{font-size:22pt;font-weight:800;flex:none}
/* pacotes */
.pac{background:#fff;border:1px solid #e1e1e1;border-radius:5mm;padding:7mm 8mm 7.5mm;margin-top:5mm}
.pac.escuro{background:#111;color:#fff;border-color:#111}
.pac .cab{display:flex;justify-content:space-between;align-items:flex-start;gap:8mm}
.pac .n{font-size:10pt;font-weight:800;letter-spacing:.24em;color:#8a8a8a}
.pac h3{font-size:19pt;font-weight:800;letter-spacing:-.02em;margin-top:1.5mm}
.pac p{font-size:9.6pt;font-weight:400;line-height:1.55;color:#666;margin-top:1.5mm;max-width:100mm}
.pac.escuro p{color:#bdbdbd}
.val{text-align:right;flex:none}
.val small{display:block;font-size:8.6pt;color:#8a8a8a}
.val b{font-size:33pt;font-weight:800;letter-spacing:-.035em;line-height:1.05}
.val b i{font-style:normal;font-size:12pt;letter-spacing:0;margin-right:1mm}
.val em{font-style:normal;font-size:11pt;font-weight:600;color:#8a8a8a}
.pac .it{margin-top:5mm;padding-top:5mm;border-top:1px solid #e1e1e1}
.pac.escuro .it{border-color:#333}
.pac .selo{background:#fff;color:#111}
.pac:not(.escuro) .selo{background:#111;color:#fff}
/* combo */
.combo{background:#111;color:#fff;border-radius:6mm;padding:10mm 9mm;margin-top:9mm}
.combo .de{display:flex;align-items:flex-end;gap:7mm;margin-top:7mm;flex-wrap:wrap}
.combo .riscado{font-size:22pt;font-weight:700;color:#7a7a7a;text-decoration:line-through;text-decoration-thickness:2px}
.combo .por{font-size:54pt;font-weight:900;letter-spacing:-.04em;line-height:.95}
.combo .por i{font-style:normal;font-size:16pt;letter-spacing:0;margin-right:1.5mm}
.combo .eco{display:inline-block;background:#fff;color:#111;font-size:9pt;font-weight:800;letter-spacing:.14em;padding:2.2mm 4mm;border-radius:99px;margin-bottom:3mm}
.combo p{font-size:10.5pt;line-height:1.65;color:#cfcfcf;margin-top:6mm;max-width:150mm}
.tab{width:100%;border-collapse:collapse;margin-top:9mm;font-size:10pt}
.tab th{font-size:7.8pt;font-weight:700;letter-spacing:.22em;color:#8a8a8a;text-align:left;padding:0 3mm 3mm;text-transform:uppercase}
.tab th:not(:first-child),.tab td:not(:first-child){text-align:right}
.tab td{padding:4.2mm 3mm;border-top:1px solid #e1e1e1;font-weight:500}
.tab td b{font-weight:800}
.tab tr.tot td{font-weight:800;font-size:12pt;border-top:2px solid #111}
.tab td s{color:#9a9a9a;font-weight:500;margin-right:2mm}
.peq{font-size:8.6pt;color:#777;margin-top:4mm;line-height:1.6}
/* fim */
.fim .ps{margin-top:10mm}
.fim .p{display:grid;grid-template-columns:22mm 1fr;padding:7mm 0;border-top:1px solid #333}
.fim .p:last-child{border-bottom:1px solid #333}
.fim .p b{font-size:22pt;font-weight:800}
.fim .p strong{display:block;font-size:12.5pt;font-weight:700}
.fim .p span{display:block;font-size:9.6pt;font-weight:300;color:#cfcfcf;margin-top:1.5mm;line-height:1.5}
.fim .ch{position:absolute;left:17mm;right:17mm;bottom:22mm}
.fim .ch h3{font-size:22pt;font-weight:800;line-height:1.2;letter-spacing:-.02em;max-width:150mm}
.fim .ch img{height:15mm;margin-top:11mm}
</style></head><body>

<section class="pg preto capa">
  <img class="lg" src="${LB}" alt="indubio Pro Marketing">
  <div class="tit">
    <div class="kick">Proposta comercial</div>
    <h1>ARPEN<br>Capacita</h1>
    <div class="barra"></div>
    <div class="s1">Aulas online gravadas, com suporte mensal</div>
    <div class="s2">e o curso de capacitação sobre o Provimento 222</div>
  </div>
  <div class="pe"><div><div class="kick">Preparada para</div><b>ARPEN</b></div><span class="d">${DATA}</span></div>
</section>

<section class="pg">
  <div class="kick">A proposta</div>
  <div class="grande">AULA GRAVADA</div>
  <div class="sil">au-la gra-va-da</div>
  <p class="def">Aula online que fica disponível para ser assistida quando e quantas vezes o aluno precisar, com a mesma qualidade da primeira vez.</p>
  <div class="hr"></div>
  <p class="txt">O <b>ARPEN Capacita</b> ganha um suporte mensal da <b>In Dubio Pro Marketing</b>: a cada 15 dias, uma aula online é gravada com o nosso acompanhamento e fica pronta para os alunos.</p>
  <p class="txt">Junto com o suporte, a ARPEN pode fechar a gravação do <b>curso do Provimento 222</b> com valor especial.</p>
  <div class="kick" style="margin-top:14mm">Como funciona</div>
  <div class="passos">
    <div><b>1</b><strong>Agenda</strong><span>Tema e data de cada aula, a cada 15 dias.</span></div>
    <div><b>2</b><strong>Sala pronta</strong><span>Criamos os links do Meet ou a sala no StreamYard.</span></div>
    <div><b>3</b><strong>Gravação</strong><span>Aula online gravada com o nosso suporte.</span></div>
    <div><b>4</b><strong>Publicação</strong><span>A aula gravada fica disponível para os alunos.</span></div>
  </div>
  ${rod(2)}
</section>

<section class="pg cinza">
  <div class="kick">Formato da gravação</div>
  <h2>Duas formas de<br>gravar as aulas</h2>
  <div class="opcs">
    <div class="opc"><span class="n">OPÇÃO A</span><h3>Google Meet</h3><p>Criamos os links do Meet para cada gravação. Simples e conhecido por todos.</p>
      ${lista(['Links do Meet criados por nós', 'Gravação da aula online'], false)}</div>
    <div class="opc top"><span class="n">OPÇÃO B</span><span class="selo">SUGERIDA</span><h3>StreamYard</h3><p>Suporte com maior qualidade de vídeo e de apresentação, e a aula já vai para o YouTube.</p>
      ${lista(['Maior qualidade de vídeo', 'Apresentação mais profissional na tela', 'Gravação direto no YouTube', 'Aula disponibilizada no YouTube'], true)}</div>
  </div>
  <div class="nota"><span class="seta">→</span><span>O formato vale para os dois pacotes mensais. Recomendamos o <b>StreamYard</b>: a aula sai com mais qualidade e já fica no YouTube, sem etapa extra de envio.</span></div>
  ${rod(3)}
</section>

<section class="pg cinza">
  <div class="kick">Pacotes</div>
  <h2>ARPEN Capacita<br>e curso do Provimento 222</h2>
  <div class="pac">
    <div class="cab"><div><div class="n">PACOTE 01</div><h3>Suporte mensal</h3><p>As aulas online gravadas a cada 15 dias, com o nosso suporte.</p></div>
      <div class="val"><small>investimento</small><b><i>R$</i>500</b><em>/mês</em></div></div>
    ${lista(P01, false)}
  </div>
  <div class="pac escuro">
    <div class="cab"><div><div class="n">PACOTE 02 <span class="selo">IDENTIDADE VISUAL</span></div><h3>Suporte + artes próprias</h3><p>Tudo do pacote 01, com artes e identidade visual próprias do ARPEN Capacita.</p></div>
      <div class="val"><small>investimento</small><b><i>R$</i>600</b><em>/mês</em></div></div>
    ${lista(P02, true)}
  </div>
  <div class="pac">
    <div class="cab"><div><div class="n">CURSO</div><h3>Curso do Provimento 222</h3><p>Gravação remota do curso de capacitação com a psicóloga Rayanna Lucena.</p></div>
      <div class="val"><small>valor único</small><b><i>R$</i>1.100</b></div></div>
    ${lista(CURSO, false)}
  </div>
  ${rod(4)}
</section>

<section class="pg">
  <div class="kick">Pacote especial</div>
  <h2>Curso + suporte mensal</h2>
  <p class="def" style="font-size:12.5pt">Fechando o curso do Provimento 222 junto com um dos pacotes mensais do ARPEN Capacita, o curso sai com desconto.</p>
  <div class="combo">
    <div class="kick" style="color:#9a9a9a">Curso do Provimento 222 · valor único</div>
    <div class="de"><span class="riscado">R$ 1.100</span><span class="por"><i>R$</i>800</span><span class="eco">ECONOMIA DE R$ 300</span></div>
    <p>O valor especial do curso vale ao contratar junto o suporte mensal (pacote 01 ou 02). A mensalidade do pacote escolhido segue igual.</p>
  </div>
  <table class="tab">
    <thead><tr><th>Como fica</th><th>Com pacote 01</th><th>Com pacote 02</th></tr></thead>
    <tbody>
      <tr><td>Curso do Provimento 222 (valor único)</td><td><s>R$ 1.100</s><b>R$ 800</b></td><td><s>R$ 1.100</s><b>R$ 800</b></td></tr>
      <tr><td>Suporte mensal ARPEN Capacita</td><td><b>R$ 500</b>/mês</td><td><b>R$ 600</b>/mês</td></tr>
      <tr class="tot"><td>Primeiro mês</td><td>R$ 1.300</td><td>R$ 1.400</td></tr>
    </tbody>
  </table>
  <p class="peq">Primeiro mês = curso com desconto + primeira mensalidade. Nos meses seguintes, apenas a mensalidade do pacote.</p>
  ${rod(5)}
</section>

<section class="pg preto fim">
  <div class="kick">Próximo passo</div>
  <h2>Depois da escolha<br>do pacote</h2>
  <div class="ps">
    <div class="p"><b>1</b><div><strong>A ARPEN escolhe o pacote</strong><span>Pacote 01 ou 02 e, se quiser, o curso do Provimento 222 junto, com o valor especial.</span></div></div>
    <div class="p"><b>2</b><div><strong>Alinhamos o formato e a agenda</strong><span>Meet ou StreamYard, datas das gravações a cada 15 dias e, no curso, os slides com a Rayanna Lucena.</span></div></div>
    <div class="p"><b>3</b><div><strong>Gravamos e publicamos</strong><span>Aulas gravadas com o nosso suporte e disponíveis para os alunos.</span></div></div>
  </div>
  <div class="ch"><h3>Vamos juntos fazer do ARPEN Capacita uma rotina de aulas de qualidade?</h3><img src="${LB}" alt="indubio"></div>
</section>
</body></html>`;

fs.writeFileSync(path.join(OUT, 'proposta.html'), html);
const proxy = process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined;
const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, proxy });
const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
// confere estouro dentro de cada página
const avisos = await p.evaluate(() => [...document.querySelectorAll('.pg')].flatMap((pg, i) => {
  const r = pg.getBoundingClientRect(), rod = pg.querySelector('.rod, .ch');
  const lim = rod ? rod.getBoundingClientRect().top - 4 : r.bottom;
  return [...pg.children].filter(c => c !== rod && !c.classList.contains('pe') && c.getBoundingClientRect().bottom > lim).map(c => `pág ${i + 1}: ${c.className || c.tagName} passa do limite`);
}));
const pgs = await p.$$('.pg');
for (let i = 0; i < pgs.length; i++) await pgs[i].screenshot({ path: path.join(OUT, `${String(i + 1).padStart(2, '0')}.png`) });
await p.pdf({ path: path.join(OUT, 'Proposta_InDubio_ARPEN_Capacita.pdf'), preferCSSPageSize: true, printBackground: true });
await b.close();
console.log(avisos.length ? avisos.join('\n') : '✓ ' + pgs.length + ' páginas → ' + OUT);
