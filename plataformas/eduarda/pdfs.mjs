// Gera os PDFs gratuitos do site da Eduarda (A4) e as capas em WebP.
// CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node pdfs.mjs
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const R = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(path.join(R, '../../moldes/treino-de-pecas/package.json'))('playwright');
const ler = f => JSON.parse(fs.readFileSync(path.join(R, 'src', f), 'utf8'));
const Q = ler('questoes.json'), F = ler('fatos.json');
const { SIMBOLOS } = createRequire(import.meta.url)(path.join(R, 'src/simbolos.js'));
const simb = (c = '#241B1D', a = '#C48A86') => `<svg viewBox="0 0 64 64" class="simb">${SIMBOLOS[0].svg(c, a)}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const L = 'ABCD';

const CSS = `@page{size:A4;margin:12mm 0 14mm}@page full{margin:0}.capa,.fim{page:full}
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#241B1D;--mute:#6E6164;--rosa:#E7A3AE;--rose:#C99A9D;--queimado:#C48A86;--wine:#6E2F3A;--blush:#F7E9EA;--blush2:#F1DADB;--off:#FBF6F5;--line:#EEDFE0;--ok:#3F7A57}
body{font:10.5pt/1.55 Inter,sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:Sora,sans-serif;letter-spacing:-.02em;line-height:1.12}
.faixa{display:grid;grid-template-columns:repeat(4,1fr);height:7px}.faixa i:nth-child(1){background:var(--rosa)}.faixa i:nth-child(2){background:var(--queimado)}.faixa i:nth-child(3){background:var(--wine)}.faixa i:nth-child(4){background:var(--rose)}
.pg{width:210mm;min-height:297mm;position:relative;page-break-after:always;overflow:hidden}
.capa{background:#241B1D;color:#fff;display:flex;flex-direction:column;height:297mm}
.capa .in{flex:1;padding:22mm 20mm 18mm;display:flex;flex-direction:column;position:relative}
.capa .bola{position:absolute;right:-60mm;top:-40mm;width:170mm;height:170mm;border-radius:50%;background:radial-gradient(circle at 35% 35%,rgba(231,163,174,.38),rgba(110,47,58,.0) 65%)}
.capa .bola2{position:absolute;left:-50mm;bottom:-70mm;width:150mm;height:150mm;border-radius:50%;border:1px solid rgba(231,163,174,.25)}
.capa .marca{display:flex;gap:12px;align-items:center;position:relative}.capa .simb{width:15mm;height:15mm}
.capa .marca b{font:400 15pt 'Gilda Display';letter-spacing:.2em;text-transform:uppercase;display:block}.capa .marca small{font:600 7.5pt Inter;letter-spacing:.24em;color:var(--rosa);text-transform:uppercase}
.capa .pil{margin-top:auto;display:inline-flex;align-self:flex-start;padding:6px 14px;border-radius:99px;background:rgba(231,163,174,.16);color:var(--rosa);font:700 8pt Inter;letter-spacing:.18em;text-transform:uppercase;position:relative}
.capa h1{font-size:44pt;margin-top:8mm;position:relative}.capa h1 em{font:italic 500 50pt 'Cormorant Garamond';color:var(--rosa);letter-spacing:0}
.capa .sub{font-size:13pt;color:rgba(255,255,255,.75);margin-top:5mm;max-width:140mm;position:relative}
.capa .nums{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin-top:14mm;border-top:1px solid rgba(255,255,255,.15);padding-top:7mm;position:relative}
.capa .nums b{display:block;font:700 24pt Sora;color:#fff}.capa .nums span{font-size:9pt;color:rgba(255,255,255,.65)}
.capa .rod{margin-top:12mm;font-size:8.5pt;color:rgba(255,255,255,.55);display:flex;justify-content:space-between;position:relative}
.cab{display:flex;justify-content:space-between;align-items:center;padding:0 16mm;font:600 7.5pt Inter;letter-spacing:.2em;text-transform:uppercase;color:var(--queimado)}
.cab span:last-child{color:var(--mute)}
.ct{padding:6mm 16mm 0}
.sob{font:700 8pt Inter;letter-spacing:.2em;text-transform:uppercase;color:var(--queimado);margin-bottom:2mm;display:flex;gap:6px;align-items:center}
.sob i{width:5px;height:5px;border-radius:50%;background:var(--rosa)}.sob i:nth-child(2){background:var(--queimado)}.sob i:nth-child(3){background:var(--wine)}
h2.t{font-size:22pt;margin-bottom:4mm}h2.t em{font:italic 500 25pt 'Cormorant Garamond';color:var(--queimado);letter-spacing:0}
.lede{font-size:11pt;color:var(--mute);max-width:160mm}
.box{background:var(--off);border:1px solid var(--line);border-radius:5mm;padding:6mm 7mm}
.passos{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-top:6mm}
.passos div{background:#fff;border:1px solid var(--line);border-radius:4mm;padding:5mm;border-top:3px solid var(--rosa)}.passos div:nth-child(2){border-top-color:var(--queimado)}.passos div:nth-child(3){border-top-color:var(--wine)}
.passos b{font:700 18pt Sora;color:var(--wine);display:block}.passos h3{font-size:11pt;margin:1mm 0}.passos p{font-size:9pt;color:var(--mute)}
.sum{margin-top:7mm;display:grid;gap:2.5mm}.sum div{display:flex;align-items:center;gap:4mm;padding:3.2mm 5mm;border-radius:3mm;background:#fff;border:1px solid var(--line)}
.sum .n{width:8mm;height:8mm;border-radius:50%;display:grid;place-items:center;background:var(--blush);color:var(--wine);font:700 9pt Sora;flex:none}
.sum b{flex:1;font:600 11pt Sora}.sum span{font-size:9pt;color:var(--mute)}
.tema{display:flex;align-items:center;gap:4mm;margin:2mm 0 5mm;padding:5mm 6mm;border-radius:5mm;background:linear-gradient(120deg,var(--wine),#4A1F28);color:#fff;break-after:avoid}
.tema .n{font:700 22pt Sora;color:var(--rosa)}.tema h2{font-size:16pt}.tema small{display:block;font-size:9pt;color:rgba(255,255,255,.7)}
.q{border:1px solid var(--line);border-radius:5mm;padding:5mm 6mm;margin-bottom:5mm;break-inside:avoid;background:#fff}
.q .tp{display:flex;justify-content:space-between;align-items:center;margin-bottom:2.5mm}
.q .num{font:700 10pt Sora;color:var(--wine);display:flex;gap:3mm;align-items:center}.q .num i{font-style:normal;background:var(--blush);padding:1mm 3mm;border-radius:99px;font:700 7pt Inter;letter-spacing:.14em;text-transform:uppercase;color:var(--queimado)}
.q .resp{font-size:8pt;color:var(--mute);display:flex;gap:2mm;align-items:center}.q .resp span{display:inline-block;width:8mm;height:6mm;border:1.2px solid var(--rose);border-radius:2mm}
.q .en{text-align:justify;hyphens:auto}.q .cmd{font-weight:700;margin-top:2mm}
.alts{margin-top:3mm;display:grid;gap:2mm}.alts div{display:flex;gap:3mm;align-items:flex-start;font-size:10pt;text-align:justify;hyphens:auto}
.alts b{flex:none;width:6.2mm;height:6.2mm;border-radius:50%;border:1.3px solid var(--rose);display:grid;place-items:center;font:700 8pt Sora;color:var(--wine);margin-top:-.3mm}
.grade{display:grid;grid-template-columns:repeat(6,1fr);gap:2.5mm;margin-top:5mm}
.grade div{border:1px solid var(--line);border-radius:3mm;padding:2.5mm;display:flex;justify-content:space-between;align-items:center;background:#fff}
.grade small{font:600 8pt Inter;color:var(--mute)}.grade b{font:700 13pt Sora;color:var(--wine)}
.cm{display:grid;grid-template-columns:13mm 1fr;gap:4mm;padding:4mm 0;border-bottom:1px solid var(--line);break-inside:avoid}
.cm .l{width:13mm;height:13mm;border-radius:3.5mm;background:var(--wine);color:#fff;display:grid;place-items:center;font:700 14pt Sora;line-height:1}.cm .l small{display:block;font:600 6pt Inter;letter-spacing:.1em;color:var(--rosa);margin-bottom:-2.5mm}
.cm h4{font:600 10pt Sora;margin-bottom:1mm}.cm h4 span{color:var(--queimado);font-weight:500}.cm p{text-align:justify;hyphens:auto;font-size:9.6pt;color:#3B3033}
.final{background:var(--blush);border-radius:6mm;padding:9mm;margin-top:6mm;break-inside:avoid}
.final h2{font-size:20pt}.final p{margin-top:2mm;color:#4C3F42}
.tab{width:100%;border-collapse:collapse;margin-top:4mm;font-size:9.6pt;break-inside:auto}
.tab th{text-align:left;font:700 7.5pt Inter;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:var(--wine);padding:2.8mm 3.5mm}
.tab th:first-child{border-radius:3mm 0 0 0}.tab th:last-child{border-radius:0 3mm 0 0}
.tab td{padding:2.6mm 3.5mm;border-bottom:1px solid var(--line);vertical-align:top}.tab tr{break-inside:avoid}
.tab tr:nth-child(even) td{background:var(--off)}.tab td.pz{font:700 10pt Sora;color:var(--wine);white-space:nowrap}.tab td.art{white-space:nowrap;color:var(--queimado);font-weight:600;font-size:9pt}
.bloco{margin-top:8mm;break-inside:avoid-page}
.dois{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:5mm}
.card{border:1px solid var(--line);border-radius:4mm;padding:5mm;background:#fff;break-inside:avoid}.card h3{font-size:11pt;margin-bottom:2mm;color:var(--wine)}.card p,.card li{font-size:9.6pt;color:#3B3033}.card ul{padding-left:4mm;display:grid;gap:1.2mm}
.dica{margin-top:5mm;border-left:3px solid var(--queimado);background:var(--off);padding:4mm 5mm;border-radius:0 3mm 3mm 0;font-size:9.6pt;break-inside:avoid}
.dts{display:grid;gap:0;margin-top:4mm}.dts div{display:grid;grid-template-columns:30mm 1fr;gap:4mm;padding:2.6mm 0;border-bottom:1px dashed var(--line);font-size:9.8pt}.dts b{font:700 10pt Sora;color:var(--wine)}
.bars{display:grid;gap:2.6mm;margin-top:4mm}.bars div{display:grid;grid-template-columns:42mm 1fr 18mm;gap:3mm;align-items:center;font-size:9.4pt}.bars u{display:block;height:4mm;border-radius:2mm;background:var(--blush);overflow:hidden}.bars u i{display:block;height:100%;background:linear-gradient(90deg,var(--rosa),var(--wine))}.bars span{text-align:right;font:700 9.4pt Sora;color:var(--wine)}
.fonte{font-size:7.5pt;color:var(--mute);margin-top:2.5mm}
.rodape{position:absolute;bottom:8mm;left:16mm;right:16mm;display:flex;justify-content:space-between;font-size:7.5pt;color:var(--mute)}
.fim{background:#241B1D;color:#fff;height:297mm;display:flex;flex-direction:column}
.fim .in{flex:1;padding:24mm 20mm;display:flex;flex-direction:column;justify-content:center}.fim .simb{width:18mm;height:18mm}
.fim h2{font-size:28pt;margin-top:8mm}.fim h2 em{font:italic 500 32pt 'Cormorant Garamond';color:var(--rosa)}.fim p{color:rgba(255,255,255,.75);font-size:11.5pt;margin-top:4mm;max-width:150mm}
.fim .aula{margin-top:9mm;display:grid;grid-template-columns:repeat(3,1fr);border:1px solid rgba(255,255,255,.18);border-radius:5mm;overflow:hidden}
.fim .aula div{padding:5mm 6mm;border-right:1px solid rgba(255,255,255,.18)}.fim .aula div:last-child{border:0}.fim .aula small{display:block;font:700 7.5pt Inter;letter-spacing:.18em;text-transform:uppercase;color:var(--rosa)}.fim .aula b{font:700 16pt Sora}
.fim .lk{margin-top:10mm;display:inline-flex;align-self:flex-start;padding:4mm 7mm;border-radius:99px;background:var(--rosa);color:#241B1D;font:700 11pt Sora;text-decoration:none}`;

const faixa = '<div class="faixa"><i></i><i></i><i></i><i></i></div>';
const sob = t => `<p class="sob"><i></i><i></i><i></i>${t}</p>`;
const capa = (pil, titulo, sub, nums) => `<section class="pg capa">${faixa}<div class="in"><div class="bola"></div><div class="bola2"></div>
  <div class="marca">${simb('#fff', '#E7A3AE')}<div><b>Eduarda Caraciolo</b><small>Advogada · Direito Civil e ECA</small></div></div>
  <span class="pil">${pil}</span><h1>${titulo}</h1><p class="sub">${sub}</p>
  <div class="nums">${nums.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
  <div class="rod"><span>Material gratuito · pode compartilhar</span><span>@eduardacaraciolo</span></div></div>${faixa}</section>`;
const fim = (titulo, texto, extra = '') => `<section class="pg fim">${faixa}<div class="in">${simb('#fff', '#E7A3AE')}<h2>${titulo}</h2><p>${texto}</p>${extra}
  <a class="lk" href="https://www.instagram.com/eduardacaraciolo/">Siga @eduardacaraciolo no Instagram</a></div>${faixa}</section>`;
// páginas de fluxo contínuo (o Chrome quebra as páginas sozinho); cabeçalho repetido por página não é possível sem margens, então vai no topo de cada bloco
const fluxo = (cab, html) => `<section class="flx"><div class="cab"><span>${cab}</span><span>Eduarda Caraciolo · Direito Civil</span></div><div class="ct">${html}</div></section>`;

// ---------- 1) 30 questões ----------
function pdfQuestoes() {
  const areas = [...new Set(Q.map(q => q.area))];
  const intro = `${sob('Antes de começar')}<h2 class="t">Como tirar o máximo <em>destas questões</em></h2>
    <p class="lede">São 30 questões no estilo da FGV, organizadas pelos 7 grandes temas do Código Civil que mais aparecem na 1ª fase. No fim, você encontra o gabarito rápido e o gabarito comentado, com o artigo de lei de cada resposta.</p>
    <div class="passos"><div><b>1</b><h3>Resolva sem consultar</h3><p>Marque a sua resposta no quadrinho de cada questão, como se fosse o dia da prova.</p></div>
      <div><b>2</b><h3>Confira e conte</h3><p>Use o gabarito rápido e anote quantas você acertou em cada tema.</p></div>
      <div><b>3</b><h3>Leia os comentários</h3><p>Inclusive das que acertou: é ali que estão os artigos e as pegadinhas da banca.</p></div></div>
    <div class="sum">${areas.map((a, k) => { const qs = Q.filter(q => q.area === a); return `<div><span class="n">${k + 1}</span><b>${esc(a)}</b><span>questões ${String(qs[0].n).padStart(2, '0')} a ${String(qs.at(-1).n).padStart(2, '0')} · ${qs.length} questões</span></div>`; }).join('')}</div>
    <div class="dica"><b>Meta para a prova:</b> Direito Civil tem 6 das 80 questões da 1ª fase. Somando Processo Civil (6), ECA (2) e Consumidor (2), são 16 questões, 20% da prova.</div>`;
  const qs = areas.map((a, k) => { const l = Q.filter(q => q.area === a);
    return `<div class="tema"><span class="n">${String(k + 1).padStart(2, '0')}</span><div><h2>${esc(a)}</h2><small>${l.length} questões · ${esc([...new Set(l.map(q => q.tema))].join(' · '))}</small></div></div>`
      + l.map(q => `<div class="q"><div class="tp"><span class="num">Questão ${String(q.n).padStart(2, '0')}<i>${esc(q.tema)}</i></span><span class="resp">Sua resposta <span></span></span></div>
        <p class="en">${esc(q.enunciado)}</p><p class="cmd">${esc(q.comando)}</p><div class="alts">${q.alt.map((t, i) => `<div><b>${L[i]}</b><span>${esc(t)}</span></div>`).join('')}</div></div>`).join(''); }).join('');
  const gab = `<div style="break-before:page"></div>${sob('Gabarito rápido')}<h2 class="t">Confira <em>as suas respostas</em></h2><p class="lede">Conte os acertos por tema e anote abaixo. O tema com menos acertos é o primeiro da sua revisão.</p>
    <div class="grade">${Q.map(q => `<div><small>${String(q.n).padStart(2, '0')}</small><b>${L[q.r]}</b></div>`).join('')}</div>
    <table class="tab" style="margin-top:8mm"><tr><th>Tema</th><th>Questões</th><th>Meus acertos</th></tr>${areas.map(a => { const l = Q.filter(q => q.area === a); return `<tr><td><b>${esc(a)}</b></td><td>${String(l[0].n).padStart(2, '0')} a ${String(l.at(-1).n).padStart(2, '0')}</td><td>______ de ${l.length}</td></tr>`; }).join('')}</table>
    <div style="break-before:page"></div>${sob('Gabarito comentado')}<h2 class="t">O porquê <em>de cada resposta</em></h2>
    ${Q.map(q => `<div class="cm"><div class="l"><span><small>Q${String(q.n).padStart(2, '0')}</small>${L[q.r]}</span></div><div><h4>${esc(q.area)} <span>· ${esc(q.tema)}</span></h4><p>${esc(q.coment)}</p></div></div>`).join('')}`;
  const final = fim('Te espero na <em>Revisão Nocaute!</em>', 'Gostou de treinar com essas questões? Então não perde a Revisão Nocaute, a semana de revisão com os assuntos que têm mais chance de cair na prova. Na aula de Direito Civil, eu vou trazer as minhas apostas para a prova, ou seja, aquilo que eu acredito que a FGV vai cobrar.',
    `<div class="aula"><div><small>Aula</small><b>Direito Civil</b></div><div><small>Data</small><b>5/01</b></div><div><small>Horário</small><b>9h</b></div></div><p>Bons estudos e rumo à aprovação!</p>`);
  return { arquivo: '30-questoes-direito-civil-oab.pdf', titulo: '30 questões de Direito Civil para a 1ª fase', fase: '1ª fase', desc: 'Questões no estilo FGV, organizadas pelos 7 temas do Código Civil, com gabarito rápido, tabela de desempenho por tema e gabarito comentado com o artigo de cada resposta.',
    html: capa('OAB · 1ª fase', '30 questões de<br><em>Direito Civil</em>', 'Questões no estilo FGV, organizadas por tema, com gabarito comentado e o artigo de lei de cada resposta.', [['30', 'questões objetivas'], ['7', 'temas do Código Civil'], ['100%', 'com gabarito comentado']]) + fluxo('30 questões de Direito Civil', intro + `<div style="break-before:page"></div>` + qs + gab) + final };
}

// ---------- 2) prazos ----------
const PRESC = [
  ['10 anos', 'Regra geral: quando a lei não fixar prazo menor', 'art. 205'],
  ['1 ano', 'Hospedeiros e fornecedores de víveres, pelo pagamento da hospedagem ou dos alimentos', 'art. 206, §1º, I'],
  ['1 ano', 'Segurado contra o segurador, ou este contra aquele (fora o seguro de responsabilidade civil, com regra própria)', 'art. 206, §1º, II'],
  ['1 ano', 'Tabeliães, auxiliares da justiça, serventuários, árbitros e peritos, pelos emolumentos, custas e honorários', 'art. 206, §1º, III'],
  ['2 anos', 'Para haver prestações alimentares, a partir de quando se vencerem', 'art. 206, §2º'],
  ['3 anos', 'Aluguéis de prédios urbanos ou rústicos', 'art. 206, §3º, I'],
  ['3 anos', 'Ressarcimento de enriquecimento sem causa', 'art. 206, §3º, IV'],
  ['3 anos', 'Reparação civil', 'art. 206, §3º, V'],
  ['3 anos', 'Pagamento de título de crédito, a contar do vencimento (ressalvadas as leis especiais)', 'art. 206, §3º, VIII'],
  ['3 anos', 'Beneficiário contra o segurador, e terceiro prejudicado, no seguro de responsabilidade civil obrigatório', 'art. 206, §3º, IX'],
  ['4 anos', 'Pretensão relativa à tutela, a contar da data da aprovação das contas', 'art. 206, §4º'],
  ['5 anos', 'Cobrança de dívidas líquidas constantes de instrumento público ou particular', 'art. 206, §5º, I'],
  ['5 anos', 'Honorários de profissionais liberais, procuradores judiciais, curadores e professores, contados da conclusão dos serviços ou do fim do contrato ou mandato', 'art. 206, §5º, II'],
  ['5 anos', 'Vencedor, para haver do vencido o que despendeu em juízo', 'art. 206, §5º, III'],
];
const DECAD = [
  ['4 anos', 'Anular negócio por coação (do dia em que ela cessar), erro, dolo, fraude contra credores, estado de perigo ou lesão (do dia do negócio) e atos de incapaz (do dia em que cessar a incapacidade)', 'art. 178'],
  ['2 anos', 'Anular quando a lei diz que o ato é anulável, mas não fixa prazo, a contar da conclusão do ato', 'art. 179'],
  ['3 anos', 'Anular a constituição de pessoa jurídica de direito privado por defeito do ato, contado da publicação da inscrição', 'art. 45, parágrafo único'],
  ['30 dias · 1 ano', 'Vícios redibitórios: redibição ou abatimento do preço, 30 dias para móvel e 1 ano para imóvel, contados da entrega efetiva', 'art. 445'],
  ['1 ano', 'Venda ad mensuram: complemento da área, abatimento ou resolução, contado do registro do título', 'art. 501'],
  ['180 dias', 'Condômino preterido na venda de coisa indivisível, para haver a parte vendida depositando o preço', 'art. 504'],
  ['3 anos', 'Retrovenda: prazo máximo para o vendedor de imóvel recobrá-lo', 'art. 505'],
  ['180 dias · 2 anos', 'Preempção (preferência): prazo máximo convencionado, 180 dias para móvel e 2 anos para imóvel', 'art. 513, parágrafo único'],
  ['180 dias', 'Empreitada: dono da obra contra o empreiteiro, a contar do aparecimento do vício ou defeito', 'art. 618, parágrafo único'],
  ['2 anos', 'Anular ato praticado por cônjuge sem a outorga do outro, a contar do fim da sociedade conjugal', 'art. 1.649'],
  ['4 anos', 'Excluir herdeiro ou legatário por indignidade, contados da abertura da sucessão', 'art. 1.815, §1º'],
  ['5 anos', 'Impugnar a validade do testamento, contado do seu registro', 'art. 1.859'],
  ['4 anos', 'Anular disposição testamentária por erro, dolo ou coação, a contar de quando o interessado soube do vício', 'art. 1.909, parágrafo único'],
];
function pdfPrazos() {
  const tab = l => `<table class="tab"><tr><th style="width:27mm">Prazo</th><th>Para quê</th><th style="width:34mm">Onde está</th></tr>${l.map(([p, t, a]) => `<tr><td class="pz">${p}</td><td>${esc(t)}</td><td class="art">${esc(a)}, CC</td></tr>`).join('')}</table>`;
  const corpo = `${sob('Primeiro, a diferença')}<h2 class="t">Prescrição ou <em>decadência?</em></h2>
    <p class="lede">As duas extinguem algo pelo decurso do tempo, mas não são a mesma coisa. A FGV adora trocar uma pela outra nas alternativas.</p>
    <div class="dois"><div class="card"><h3>Prescrição</h3><ul><li>Extingue a <b>pretensão</b> (art. 189).</li><li>Ligada a direitos a uma prestação, ações condenatórias.</li><li>Pode ser <b>impedida, suspensa ou interrompida</b> (arts. 197 a 204); a interrupção só ocorre <b>uma vez</b> (art. 202).</li><li>Prazos legais <b>não podem ser alterados</b> por acordo das partes (art. 192).</li><li>Pode ser <b>renunciada depois de consumada</b>, sem prejuízo de terceiro (art. 191).</li></ul></div>
      <div class="card"><h3>Decadência</h3><ul><li>Extingue o próprio <b>direito potestativo</b>.</li><li>Ligada a ações constitutivas, como a anulação.</li><li><b>Não se impede, suspende nem interrompe</b>, salvo disposição legal em contrário (art. 207); exceção: não corre contra absolutamente incapaz (art. 208).</li><li>A <b>legal</b> não pode ser renunciada (art. 209) e o juiz a conhece de ofício (art. 210).</li><li>A <b>convencional</b> pode ser alegada pela parte, mas o juiz não supre a alegação (art. 211).</li></ul></div></div>
    <div class="dica"><b>Macete da prova:</b> prazo em <b>dias, meses ou ano e dia</b> é sempre decadência. Prazo em anos pode ser um ou outro: os de prescrição estão concentrados nos <b>arts. 205 e 206</b>; os demais prazos do Código são, em regra, decadenciais.</div>
    <div class="bloco">${sob('Tabela 1')}<h2 class="t">Prazos de <em>prescrição</em></h2>${tab(PRESC)}
    <div class="dica"><b>Atenção:</b> para a reparação civil <b>extracontratual</b>, o prazo é de 3 anos (art. 206, §3º, V). Para o inadimplemento <b>contratual</b>, o STJ aplica a regra geral de 10 anos (art. 205), conforme decidido nos EREsp 1.281.594/SP e 1.280.825/RJ.</div></div>
    <div class="bloco">${sob('Tabela 2')}<h2 class="t">Prazos de <em>decadência</em></h2>${tab(DECAD)}</div>
    <div class="bloco">${sob('Quando o prazo não corre')}<h2 class="t">Causas que <em>impedem ou suspendem</em> a prescrição</h2>
    <div class="dois"><div class="card"><h3>Entre pessoas (art. 197)</h3><ul><li>Entre os cônjuges, na constância da sociedade conjugal.</li><li>Entre ascendentes e descendentes, durante o poder familiar.</li><li>Entre tutelados ou curatelados e seus tutores ou curadores, durante a tutela ou curatela.</li></ul></div>
      <div class="card"><h3>Contra quem (art. 198) e outros casos (art. 199)</h3><ul><li>Contra os absolutamente incapazes (art. 3º).</li><li>Contra os ausentes do país em serviço público e os que servem nas Forças Armadas em tempo de guerra.</li><li>Pendendo condição suspensiva, não estando vencido o prazo ou pendendo ação de evicção.</li></ul></div></div></div>`;
  return { arquivo: 'prazos-prescricao-decadencia-codigo-civil.pdf', titulo: 'Prescrição e decadência no Código Civil', fase: '1ª e 2ª fase', desc: 'A diferença entre os dois institutos, as tabelas de prazos com o artigo de cada um, as causas que impedem ou suspendem a prescrição e o macete para não errar na prova.',
    html: capa('OAB · 1ª e 2ª fase', 'Prescrição e<br><em>decadência</em>', 'Todos os prazos que caem na prova, com o artigo do Código Civil ao lado, para consultar e revisar em poucos minutos.', [[String(PRESC.length), 'prazos de prescrição'], [String(DECAD.length), 'prazos de decadência'], ['1', 'macete que resolve a maioria']]) + fluxo('Prescrição e decadência', corpo)
      + fim('Na 2ª fase, o prazo <em>pode estar no Vade</em>', 'Na prova prática você consulta a legislação. O que faz diferença é saber onde procurar e como fundamentar. É isso que eu treino com as minhas alunas, peça por peça.') };
}

// ---------- 3) OAB em números ----------
function pdfNumeros() {
  const d1 = [['04/01/2027', 'Divulgação dos locais de prova'], ['10/01/2027', 'Prova objetiva, das 13h às 18h; gabarito preliminar até as 22h'], ['12 a 14/01/2027', 'Recurso contra o gabarito preliminar'], ['27/01/2027', 'Gabarito definitivo e resultado preliminar']];
  const d2 = [['22/02/2027', 'Divulgação dos locais da 2ª fase'], ['28/02/2027', 'Prova prático-profissional, das 13h às 18h'], ['24/03/2027', 'Padrão de respostas definitivo e resultado preliminar'], ['25 a 27/03/2027', 'Recurso contra o resultado preliminar'], ['07/04/2027', 'Resultado final do Exame']];
  const dist = [...F.f1.dist].sort((a, b) => b[1] - a[1]);
  const max = dist[0][1];
  const aprov = F.aprov, maxA = Math.max(...aprov.map(a => a.taxa));
  const area = F.extras.find(e => e.sob === '2ª fase por área'), rep = F.extras.find(e => e.sob === 'Repescagem');
  const pecas = [['Apelação', 8], ['Embargos de terceiro', 5], ['Agravo de instrumento', 4], ['Contestação', 4]];
  const corpo = `${sob('Calendário oficial')}<h2 class="t">As datas do <em>48º Exame</em></h2><p class="lede">Datas prováveis do edital de abertura (CFOAB/FGV, 21/09/2026). Confira sempre o site da FGV antes de cada etapa.</p>
    <div class="dois"><div class="card"><h3>1ª fase · prova objetiva</h3><div class="dts">${d1.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>
      <div class="card"><h3>2ª fase · prova prática</h3><div class="dts">${d2.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div></div>
    <div class="dica"><b>Próximos exames (previsão da OAB, sujeita a alterações):</b> 49º com 1ª fase em 09/05/2027 e 2ª fase em 04/07/2027; 50º com 1ª fase em 12/09/2027 e 2ª fase em 31/10/2027.</div>
    <div class="bloco">${sob('1ª fase')}<h2 class="t">Como as 80 questões <em>se dividem</em></h2><p class="lede">${md(F.f1.juntosTxt)}</p>
      <div class="bars">${dist.map(([n, v]) => `<div><b style="font-weight:${/Civil|ECA|Consumidor/.test(n) ? 700 : 500}">${esc(n)}</b><u><i style="width:${v / max * 100}%"></i></u><span>${v}</span></div>`).join('')}</div><p class="fonte">${esc(F.f1.distFonte)} Fonte: ${esc(F.f1.fonteNome)}.</p></div>
    <div class="bloco">${sob('Aprovação')}<h2 class="t">Quantos <em>passam</em> no Exame</h2><p class="lede">${md(F.aprovTxt)}</p>
      <div class="bars">${aprov.map(a => `<div><b>${a.exame} Exame</b><u><i style="width:${a.taxa / maxA * 100}%"></i></u><span>${String(a.taxa.toFixed(2)).replace('.', ',')}%</span></div>`).join('')}</div><p class="fonte">Fonte: ${esc(F.aprovFonteNome)}.</p></div>
    <div class="bloco">${sob('Repescagem')}<h2 class="t">Quem reaproveita <em>passa mais</em></h2><p class="lede">${md(rep.lede)}</p>
      <div class="bars">${rep.itens.map(([e, v, t]) => `<div><b>${e} Exame</b><u><i style="width:${v / 45 * 100}%"></i></u><span>${t}</span></div>`).join('')}</div><p class="fonte">Fonte: ${esc(rep.fonteNome)}.</p></div>
    <div class="bloco">${sob('2ª fase')}<h2 class="t">Civil na <em>prova prática</em></h2><p class="lede">${md(area.lede)}</p>
      <div class="bars">${area.itens.map(([n, v, t]) => `<div><b style="font-weight:${n === 'Civil' ? 700 : 500}">${esc(n)}</b><u><i style="width:${v / 30 * 100}%"></i></u><span>${esc(t.replace('cerca de ', '~'))}</span></div>`).join('')}</div><p class="fonte">Fonte: ${esc(area.fonteNome)}.</p>
      <div class="dois"><div class="card"><h3>Como a 2ª fase é corrigida</h3><ul><li>Peça profissional: <b>5,00 pontos</b>.</li><li>Quatro questões discursivas: <b>1,25</b> cada, até 30 linhas.</li><li>Nota mínima: <b>6,00</b>, sem arredondamento.</li><li>Peça inadequada zera a nota da peça.</li></ul></div>
        <div class="card"><h3>As peças de Civil que mais caíram</h3><ul>${pecas.map(([p, n]) => `<li><b>${p}</b>: ${n} vezes</li>`).join('')}</ul></div></div></div>`;
  return { arquivo: 'oab-48-exame-em-numeros.pdf', titulo: 'OAB em números: datas e estatísticas do 48º Exame', fase: 'Geral', desc: 'O calendário oficial do 48º Exame, a divisão das 80 questões da 1ª fase, as taxas de aprovação do 40º ao 46º, a repescagem e o desempenho de Civil na 2ª fase, com as fontes.',
    html: capa('OAB · 48º Exame', 'A OAB em<br><em>números</em>', 'Datas, regras e estatísticas oficiais do Exame de Ordem em um só lugar, para você planejar a sua preparação.', [['10/01', '1ª fase do 48º'], ['28/02', '2ª fase do 48º'], ['22,08%', 'aprovação no 46º']]) + fluxo('A OAB em números', corpo)
      + fim('Dado bom é dado <em>que vira plano</em>', 'Agora que você conhece o calendário e os números, transforme isso em rotina: um pouco de Civil por dia, com questões e revisão. Na área do aluno do meu site você treina de graça e acompanha o seu desempenho.') };
}

const lista = [pdfQuestoes(), pdfPrazos(), pdfNumeros()];
const out = path.join(R, 'dist/pdf'), outC = path.join(R, 'dist/img/pdf'); fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(outC, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, proxy: process.env.RENDER_PROXY ? { server: process.env.RENDER_PROXY } : undefined });
const meta = [];
for (const p of lista) {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  await page.setContent(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500&family=Gilda+Display&family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body>${p.html}</body></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(out, p.arquivo), format: 'A4', printBackground: true, preferCSSPageSize: true });
  const capaPng = await page.locator('.capa').screenshot();
  const nome = p.arquivo.replace('.pdf', '');
  fs.writeFileSync(path.join(outC, nome + '.png'), capaPng);
  // páginas: conta pelo PDF
  const buf = fs.readFileSync(path.join(out, p.arquivo)).toString('latin1'); const paginas = (buf.match(/\/Type\s*\/Page[^s]/g) || []).length;
  meta.push({ titulo: p.titulo, desc: p.desc, fase: p.fase, paginas, arquivo: 'pdf/' + p.arquivo, nome: p.arquivo, capa: 'img/pdf/' + nome + '.webp' });
  console.log('✓', p.arquivo, paginas, 'páginas'); await page.close();
}
await browser.close();
fs.writeFileSync(path.join(R, 'src/pdfs.json'), JSON.stringify(meta, null, 1));
