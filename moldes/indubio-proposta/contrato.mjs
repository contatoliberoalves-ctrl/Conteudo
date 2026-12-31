// Contratos de prestação de serviço na identidade da Indubio Pro Marketing (preto, off-white e dourado,
// títulos em Bricolage Grotesque, texto em Inter, logo em Montserrat), em A4 retrato com paginação automática.
// Uso: node contrato.mjs <id>  ->  lê contratos/<id>.json e gera saida/contratos/<id>.pdf e as páginas em PNG.
// contratos/ fica FORA do git: contrato tem CPF, CNPJ, endereço e e-mail, e o repositório é público.
// O texto do contrato entra exatamente como veio (só a diagramação muda).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { FONTES } from './template.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const id = process.argv[2];
if (!id) { console.log('uso: node contrato.mjs <id> (arquivo em contratos/<id>.json)'); process.exit(1); }
const c = JSON.parse(fs.readFileSync(path.join(root, 'contratos', id + '.json'), 'utf8'));
const COR = { preto: '#0E0E0F', grafite: '#1B1B1D', off: '#F6F5F1', ouro: '#B89A5E', ouroClaro: '#D9C18E', ouroEsc: '#8C7140', cinza: '#6E6C68', linha: '#E3E0D8', tinta: '#2A2927' };
const G = `linear-gradient(135deg,${COR.ouroClaro} 0%,${COR.ouro} 55%,${COR.ouroEsc} 100%)`;
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ouro = s => esc(s).replace(/\[\[(.+?)\]\]/g, `<span style="background:${G};-webkit-background-clip:text;background-clip:text;color:transparent">$1</span>`);
const logo = (cor, sub, px) => `<div style="font-family:Montserrat;font-weight:700;display:inline-flex;flex-direction:column;align-items:flex-end;line-height:1;color:${cor}"><span style="font-size:${px}px;letter-spacing:-.02em">indubio</span><span style="font-size:${px * .36}px;margin-top:${px * .06}px;color:${sub}">Pro Marketing</span></div>`;

const tabela = linhas => `<table class="tab"><thead><tr><th>Conteúdo</th><th>Frequência</th><th>Serviço incluído</th></tr></thead><tbody>${linhas.map(l => `<tr><td class="q">${esc(l[0])}</td><td class="f">${esc(l[1])}</td><td>${esc(l[2])}</td></tr>`).join('')}</tbody></table>`;
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTES}">
<style>
@page{size:A4;margin:16mm 0 18mm}
@page :first{margin-top:0}
*{box-sizing:border-box}
body{margin:0;font-family:Inter,sans-serif;color:${COR.tinta};font-size:9.5pt;line-height:1.46;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.corpo{padding:0 18mm}
.capa{margin:0 0 22px;padding:15mm 18mm 12mm;background:radial-gradient(80% 90% at 90% 100%,#2E2820 0%,${COR.preto} 62%);color:#fff;position:relative;overflow:hidden}
.capa svg{position:absolute;right:-60px;bottom:-90px;width:300px;opacity:.16}
.pil{display:inline-flex;align-items:center;gap:7px;font-weight:700;font-size:8pt;letter-spacing:.18em;text-transform:uppercase;padding:6px 12px;border-radius:99px;background:rgba(217,193,142,.12);color:${COR.ouroClaro};border:1px solid rgba(217,193,142,.35)}
.pil i{width:5px;height:5px;border-radius:50%;background:currentColor}
h1{font-family:'Bricolage Grotesque';font-weight:800;text-transform:uppercase;letter-spacing:-.035em;font-size:30pt;line-height:.92;margin:24px 0 0}
.barra{width:56px;height:3px;background:${G};margin:16px 0 0}
.partes{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px}
.parte{border:1px solid ${COR.linha};border-radius:16px;padding:16px 18px;background:#fff;break-inside:avoid}
.rot{font-weight:700;font-size:7.6pt;letter-spacing:.18em;text-transform:uppercase;color:${COR.ouroEsc}}
.nome{font-family:'Bricolage Grotesque';font-weight:800;font-size:13pt;letter-spacing:-.02em;line-height:1.15;margin:6px 0 6px;color:${COR.preto}}
.parte p{margin:0;font-size:9.4pt;line-height:1.55;color:#4A4844}
.parte .nota{margin-top:8px;padding-top:8px;border-top:1px solid ${COR.linha}}
.cl{margin-top:12px}
.topo{break-inside:avoid}
.cl h2{display:flex;align-items:center;gap:12px;font-family:'Bricolage Grotesque';font-weight:800;text-transform:uppercase;letter-spacing:-.02em;font-size:14pt;line-height:1.1;color:${COR.preto};margin:0 0 7px;break-after:avoid}
.cl h2 b{flex:none;width:30px;height:30px;border-radius:9px;background:${COR.preto};color:${COR.ouroClaro};display:flex;align-items:center;justify-content:center;font-size:12pt}
.it{display:flex;gap:12px;margin:0 0 5px;break-inside:avoid}
.it span{flex:none;width:30px;font-weight:700;color:${COR.ouro};font-size:9.4pt;padding-top:1px}
.it p{margin:0;text-align:justify;hyphens:auto}
.tab{width:calc(100% - 42px);margin:4px 0 12px 42px;border-collapse:separate;border-spacing:0;border:1px solid ${COR.linha};border-radius:14px;overflow:hidden;font-size:9.4pt;break-inside:avoid}
.tab th{background:${COR.preto};color:${COR.ouroClaro};text-align:left;font-weight:700;font-size:7.6pt;letter-spacing:.16em;text-transform:uppercase;padding:9px 14px}
.tab td{padding:7px 14px;border-top:1px solid ${COR.linha};vertical-align:top;line-height:1.45}
.tab tr:nth-child(even) td{background:${COR.off}}
.tab .q{font-family:'Bricolage Grotesque';font-weight:800;font-size:11pt;color:${COR.preto}}
.tab .f{font-weight:600;color:${COR.ouroEsc};white-space:nowrap}
.preco{margin:2px 0 12px 42px;display:flex;align-items:center;gap:18px;background:${G};border-radius:14px;padding:12px 18px;color:${COR.preto};break-inside:avoid}
.preco .por{font-family:'Bricolage Grotesque';font-weight:800;font-size:22pt;letter-spacing:-.03em;line-height:1}
.preco .de{font-size:9pt;text-decoration:line-through;color:#5A4A26}
.preco .sub{font-size:8.6pt;font-weight:600;color:#3A2E14}
.fim{margin-top:22px;break-inside:avoid}
.data{font-size:10pt;margin-bottom:36px}
.ass{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.ass div{border-top:1.5px solid ${COR.preto};padding-top:8px;font-size:9.2pt;line-height:1.7}
.ass b{font-family:'Bricolage Grotesque';font-weight:800;font-size:11pt;letter-spacing:-.01em;color:${COR.preto}}
.ass .l{color:${COR.cinza}}
</style></head><body>
<div class="capa">
  <svg viewBox="0 0 100 100" fill="none" stroke="${COR.ouroClaro}" stroke-width="3"><rect x="4" y="4" width="92" height="92" rx="26"/><path d="M40 30 L72 50 L40 70 Z" stroke-linejoin="round"/></svg>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;position:relative">${logo('#fff', COR.ouroClaro, 24)}<span class="pil"><i></i>${esc(c.plano)}</span></div>
  <h1>${c.titulo.map(ouro).join('<br>')}</h1><div class="barra"></div>
</div>
<div class="corpo"><div class="partes">${c.partes.map(p => `<div class="parte"><div class="rot">${esc(p.rotulo)}</div><div class="nome">${esc(p.nome)}</div><p>${esc(p.texto)}</p>${p.nota ? `<p class="nota">${esc(p.nota)}</p>` : ''}</div>`).join('')}</div>
${c.clausulas.map(k => { const it = ([n, t]) => n === 'tabela' ? tabela(t) : `<div class="it"><span>${esc(n)}</span><p>${esc(t)}</p></div>`;
  // título + preço + 1º item juntos, para o título nunca ficar sozinho no pé da página
  return `<div class="cl"><div class="topo"><h2><b>${esc(k.n)}</b>${esc(k.t)}</h2>
  ${k.preco ? `<div class="preco"><div class="por">${esc(k.preco.por)}</div><div><div class="de">de ${esc(k.preco.de)}</div><div class="sub">${esc(k.preco.sub)}</div></div></div>` : ''}
  ${it(k.itens[0])}</div>${k.itens.slice(1).map(it).join('')}</div>`; }).join('')}
<div class="fim"><div class="data">${esc(c.local)}, ______________________________________.</div>
<div class="ass">${c.assinaturas.map(a => `<div><b>${esc(a.nome)}</b><br>${(a.linhas || []).map(l => `<span class="l">${esc(l)}</span> ______________________`).join('<br>')}${(a.sub || []).map(esc).join('<br>')}</div>`).join('')}</div></div></div>
</body></html>`;

const build = path.join(root, 'build'), out = path.join(root, 'saida', 'contratos');
fs.mkdirSync(build, { recursive: true }); fs.mkdirSync(out, { recursive: true });
const hp = path.join(build, `contrato-${id}.html`);
fs.writeFileSync(hp, html);
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
await page.goto('file://' + hp);
await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(500);
const rod = `<div style="width:100%;padding:0 18mm;display:flex;justify-content:space-between;font-family:Inter,Arial;font-size:7.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#6E6C68"><span>${esc(c.rodape)} · ${esc(c.plano)}</span><span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`;
const pdf = path.join(out, `${id}.pdf`);
await page.pdf({ path: pdf, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<div></div>', footerTemplate: rod, preferCSSPageSize: true });
await browser.close();
console.log('✓', pdf);
