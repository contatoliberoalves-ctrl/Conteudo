// Molde "Carrossel Infinito" (versão 2): 5 a 7 slides 1080x1350 desenhados numa faixa contínua e recortados
// de 1080 em 1080. O que atravessa as divisões: uma fita contínua (verde no papel, limonada no verde) que corre
// pelo pé de todos os slides e termina numa seta no último, e o número da etapa, gigante e vazado, que começa
// num slide e termina no seguinte. Identidade do @constitucionalgabaritado (moldes/cg-comum): mata, musgo,
// verde, limonada e papel; Antonio + Poppins; sem pílulas, sem cantos arredondados e sem tracinhos antes de rótulos.
// Carrosséis sem "versao": 2 usam o visual antigo (template-v1.mjs).
import { renderCarrossel as renderV1 } from './template-v1.mjs';

const C = { mata: '#15301F', musgo: '#1F4A2E', verde: '#2F7A45', limao: '#DDEBA8', papel: '#F3F2EA', creme: '#ECEDE3' };
const TEMAS = {
  // fundo, título, texto, destaque (números, rótulos), fita, marca (fundo do ==realce==), cor do texto realçado, linha fina
  papel: { bg: C.papel, title: C.mata, fg: '#2B3F31', acc: C.verde, fita: C.verde, hl: C.limao, hlFg: C.mata, fio: 'rgba(21,48,31,.16)', ghost: 'rgba(47,122,69,.16)', card: C.mata, cardFg: C.creme, cardAcc: C.limao },
  mata: { bg: `linear-gradient(165deg,${C.mata} 0%,#18372A 60%,${C.musgo} 100%)`, title: '#F6F5EE', fg: '#C9D3BE', acc: C.limao, fita: C.limao, hl: C.limao, hlFg: C.mata, fio: 'rgba(221,235,168,.22)', ghost: 'rgba(221,235,168,.16)', card: 'rgba(221,235,168,.08)', cardFg: '#F6F5EE', cardAcc: C.limao },
  limao: { bg: C.limao, title: C.mata, fg: '#24402D', acc: C.mata, fita: C.mata, hl: C.mata, hlFg: C.limao, fio: 'rgba(21,48,31,.2)', ghost: 'rgba(21,48,31,.12)', card: C.mata, cardFg: C.creme, cardAcc: C.limao },
};
const ORDEM = ['mata', 'papel', 'limao', 'papel'];
const W = 1080, H = 1350, PAD = 100;
const TS = { capa: 200, texto: 120, lista: 104, versus: 104, ficha: 112, macete: 170, prova: 100, fim: 120 };

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\n/g, '<br>');
const pad2 = n => String(n).padStart(2, '0');
function tamanho(texto, base, coluna, fator = 0.44) {
  const maior = Math.max(...String(texto).replace(/\*\*|==/g, '').split(/\s+/).map(p => p.length), 1);
  return Math.min(base, Math.floor(coluna / (maior * fator)));
}
// Capa: o maior tamanho em que o título cabe em ~620px de altura.
function capaTs(txt, col, alt = 620) {
  const limpo = String(txt).replace(/\*\*|==/g, '');
  for (let ts = 200; ts > 90; ts -= 6) {
    const cpl = Math.floor(col / (ts * 0.43)); let linhas = 1, atual = 0;
    for (const p of limpo.split(/\s+/)) { if (atual && atual + 1 + p.length > cpl) { linhas++; atual = p.length; } else atual += (atual ? 1 : 0) + p.length; }
    if (linhas * ts * 1.0 <= alt) return ts;
  }
  return 90;
}
const rotulo = (txt, t) => txt ? `<div class="rot" style="color:${t.acc}">${md(txt)}</div>` : '';
const titulo = (s, t, base, col, extra = '') => `<h1 data-titulo style="color:${t.title};font-size:${tamanho(s.title, s.ts || base, col)}px${extra}">${md(s.title)}</h1>`;

const TIPOS = {
  // Capa: gancho curto acima (opcional), título enorme com uma palavra realçada em limonada e a promessa embaixo.
  capa(s, t, col) {
    return `<div class="capa">
      ${s.gancho ? `<div class="gancho" style="color:${t.acc}">${md(s.gancho)}</div>` : ''}
      ${s.numero ? `<div class="numg" style="color:var(--acc)">${esc(s.numero)}</div>` : ''}
      ${titulo({ ...s, ts: s.ts || capaTs(s.title, col, s.numero ? 330 : 620) }, t, TS.capa, col, ';line-height:1.04')}
      ${s.sub ? `<p class="sub" style="color:${t.fg}">${md(s.sub)}</p>` : ''}
    </div>`;
  },
  // Texto: rótulo, título, frase de impacto grande e um parágrafo curto.
  texto(s, t, col) {
    return `${rotulo(s.rotulo, t)}${titulo(s, t, TS.texto, col)}
      ${s.frase ? `<p class="frase" style="color:${t.title};border-left:10px solid ${t.acc}">${md(s.frase)}</p>` : ''}
      ${s.body ? `<p class="corpo" style="color:${t.fg}">${md(s.body)}</p>` : ''}`;
  },
  // Lista: itens numerados separados por fios finos (sem cartões).
  lista(s, t, col) {
    return `${rotulo(s.rotulo, t)}${titulo(s, t, TS.lista, col)}
      <div class="lista${(s.items || []).length >= 5 ? ' justa' : ''}">${(s.items || []).map((i, k) => `<div class="li" style="border-top:2px solid ${t.fio}"><span style="color:${t.acc}">${esc(i.n ?? pad2(k + 1))}</span><p style="color:${t.fg}">${md(i.t)}</p></div>`).join('')}</div>`;
  },
  // Versus: o jeito errado (vazado, com ✕) e o certo (cheio, com ✓), um embaixo do outro.
  versus(s, t, col) {
    const bloco = (b, certo) => `<div class="vs ${certo ? 'cheio' : ''}" style="${certo ? `background:${t.card};color:${t.cardFg}` : `border:3px solid ${t.fio.replace(/[\d.]+\)$/, '.55)')};color:${t.fg}`}">
      <div class="vs-t" style="color:${certo ? t.cardAcc : t.title}">${s.neutro ? '' : `<i>${certo ? '✓' : '✕'}</i>`}${md(b.t)}</div>
      ${(b.items || []).map(x => `<p>${md(x)}</p>`).join('')}</div>`;
    return `${rotulo(s.rotulo, t)}${titulo(s, t, TS.versus, col)}${bloco(s.a, false)}${bloco(s.b, true)}`;
  },
  // Ficha: referência (artigo) grande, título e linhas chave/valor; "alerta" vira a caixa "Pegadinha".
  ficha(s, t, col) {
    return `<div class="ref" style="color:${t.acc}">${md(s.ref || '')}</div>${titulo(s, t, TS.ficha, col)}
      <div class="linhas">${(s.rows || []).map(r => `<b style="color:${t.acc}">${md(r.k)}</b><span style="color:${t.fg}">${md(r.v)}</span>`).join('')}</div>
      ${s.alerta ? `<div class="alerta" style="background:${t.card};color:${t.cardFg}"><b style="color:${t.cardAcc}">Pegadinha</b>${md(s.alerta)}</div>` : ''}`;
  },
  // Macete: a sigla gigante num bloco limonada e o significado de cada letra.
  macete(s, t, col) {
    const ts = tamanho(s.word, s.ts || TS.macete, col - 60, 0.5);
    return `${rotulo(s.rotulo, t)}
      <div class="palavra" data-titulo style="background:${t.hl};color:${t.hlFg};font-size:${ts}px">${md(s.word)}</div>
      <div class="letras" style="grid-template-columns:${s.cols || '1fr'}">${(s.rows || []).map(r => `<div><span style="color:${t.acc}">${esc(r.l)}</span><p style="color:${t.fg}">${md(r.t)}</p></div>`).join('')}</div>`;
  },
  // Prova: um trecho de resposta como apareceria na folha (papel pautado) e as notas do que ele faz certo.
  prova(s, t, col) {
    return `${rotulo(s.rotulo, t)}${titulo(s, t, TS.prova, col)}
      <div class="folha"><p>${md(s.frase)}</p></div>
      ${s.notas ? `<div class="notas">${s.notas.map(n => `<p style="color:${t.fg}"><b style="color:${t.acc}">→</b> ${md(n)}</p>`).join('')}</div>` : ''}`;
  },
  // Fim: resumo de bolso numa tabela limpa, chamada e pedido.
  fim(s, t, col) {
    return `${s.resumo ? `<div class="rot" style="color:${t.acc}">Resumo de bolso</div>
      <div class="resumo">${s.resumo.map(r => `<b style="color:${t.acc};border-top:2px solid ${t.fio}">${md(r.k)}</b><span style="color:${t.title};border-top:2px solid ${t.fio}">${md(r.v)}</span>`).join('')}</div>` : ''}
      ${titulo(s, t, TS.fim, col, ';margin-top:20px')}
      ${s.body ? `<p class="corpo" style="color:${t.fg}">${md(s.body)}</p>` : ''}`;
  },
};

function temas(slides) {
  const out = [];
  slides.forEach((s, i) => {
    let bg = s.bg;
    if (!bg) bg = ORDEM.find(o => o !== out[i - 1] && o !== (slides[i + 1] || {}).bg) || 'mata';
    out.push(bg);
  });
  return out;
}

// Fita: uma onda contínua pelo pé da faixa. Cada slide recebe o trecho dele na cor do seu fundo (clipPath).
function fita(n, bgs) {
  const y0 = 1232, amp = 34, x1 = n * W - 150;
  let d = `M ${PAD} ${y0}`;
  const passo = W / 2;
  for (let x = PAD, k = 0; x < x1; x += passo, k++) {
    const xe = Math.min(x + passo, x1);
    d += ` C ${x + (xe - x) / 2} ${y0 + (k % 2 ? amp : -amp) * 2}, ${x + (xe - x) / 2} ${y0 + (k % 2 ? amp : -amp) * 2}, ${xe} ${y0}`;
  }
  const clips = bgs.map((_, i) => `<clipPath id="c${i}"><rect x="${i * W}" y="0" width="${W}" height="${H}"/></clipPath>`).join('');
  const trechos = bgs.map((b, i) => `<path d="${d}" clip-path="url(#c${i})" stroke="${TEMAS[b].fita}"/>`).join('');
  const tb = TEMAS[bgs[n - 1]];
  const seta = `<path d="M ${x1 - 6} ${y0 - 30} L ${x1 + 40} ${y0} L ${x1 - 6} ${y0 + 30}" stroke="${tb.fita}"/>`;
  return `<svg class="fita" width="${n * W}" height="${H}" viewBox="0 0 ${n * W} ${H}" fill="none" stroke-width="12" stroke-linecap="square" stroke-linejoin="miter"><defs>${clips}</defs>${trechos}${seta}</svg>`;
}

export function renderCarrossel(c) {
  if (c.versao !== 2) return renderV1(c);
  const slides = c.slides, n = slides.length, bgs = temas(slides), avisos = [];
  bgs.forEach((b, i) => { if (!TEMAS[b]) avisos.push(`slide ${i + 1}: fundo "${b}" não existe`); if (i && b === bgs[i - 1]) avisos.push(`slides ${i} e ${i + 1} com o mesmo fundo (${b})`); });
  if (n < 5 || n > 7) avisos.push(`o carrossel tem ${n} slides (o molde pede de 5 a 7)`);
  const col = W - 2 * PAD;

  const secoes = slides.map((s, i) => {
    const t = TEMAS[bgs[i]] || TEMAS.mata;
    const corpo = (TIPOS[s.type] || TIPOS.texto)(s, t, col);
    const capa = s.type === 'capa';
    return `<section style="background:${t.bg};--acc:${bgs[i] === 'limao' ? C.verde : t.acc}">
      ${bgs[i] === 'papel' ? '<div class="grao"></div>' : ''}
      <header style="color:${t.acc};border-bottom:2px solid ${t.fio}"><span><b>@CONSTITUCIONAL</b>GABARITADO</span><span class="cont">${capa ? 'ARRASTE' : `${pad2(i + 1)}<em style="color:${t.fio.replace(/[\d.]+\)$/, '.9)')}"> / ${pad2(n)}</em>`}</span></header>
      <div class="conteudo tipo-${s.type}" data-conteudo style="left:${PAD}px;right:${PAD}px${capa ? ';justify-content:flex-end;bottom:220px' : ''}">${corpo}</div>
    </section>`;
  }).join('');

  // Número da etapa, gigante e vazado, centrado em cada divisão (atrás do conteúdo): começa num slide e termina no outro.
  const numeros = Array.from({ length: n - 1 }, (_, i) => {
    const t = TEMAS[bgs[i + 1]] || TEMAS.mata;
    return `<div class="gigante" style="left:${(i + 1) * W - 300}px;-webkit-text-stroke:3px ${t.ghost};top:${i % 2 ? 470 : 150}px">${pad2(i + 2)}</div>`;
  }).join('');

  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Antonio:wght@600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:${n * W}px;height:${H}px;overflow:hidden;font-family:Poppins,sans-serif;-webkit-font-smoothing:antialiased}
.faixa{position:relative;display:flex;width:${n * W}px;height:${H}px}
section{position:relative;flex:none;width:${W}px;height:${H}px;overflow:hidden}
.grao{position:absolute;inset:0;opacity:.35;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .08 0 0 0 0 .19 0 0 0 0 .12 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")}
header{position:absolute;left:${PAD}px;right:${PAD}px;top:72px;height:70px;display:flex;align-items:center;justify-content:space-between;font:400 22px Poppins;letter-spacing:3px;z-index:4}
header b{font-weight:700}
header .cont{font:700 30px Antonio,sans-serif;letter-spacing:2px}
header .cont em{font-style:normal}
.conteudo{position:absolute;top:190px;bottom:200px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:3}
.gigante{position:absolute;width:600px;text-align:center;font:700 560px/1 Antonio,sans-serif;color:transparent;z-index:1;letter-spacing:-10px}
.fita{position:absolute;left:0;top:0;z-index:2;pointer-events:none}
h1,.ref,.li span,.palavra,.letras span,.resumo b,.vs-t{font-family:Antonio,sans-serif;font-weight:700;text-transform:uppercase}
h1{line-height:1;letter-spacing:-.5px;text-wrap:balance}
mark{background:none;color:inherit;font-weight:700}
h1 mark{color:var(--acc)}
.rot{font:600 24px Poppins;letter-spacing:5px;text-transform:uppercase}
.capa{display:flex;flex-direction:column;gap:34px}
.numg{font:700 400px/.78 Antonio,sans-serif;letter-spacing:-8px;margin:-6px 0 22px}
.gancho{font:600 30px Poppins;letter-spacing:4px;text-transform:uppercase}
.sub{font-size:38px;line-height:1.38;max-width:800px;text-wrap:pretty}
.frase{font:600 44px/1.3 Poppins;padding-left:34px;text-wrap:pretty}
.corpo{font-size:35px;line-height:1.48;text-wrap:pretty}
.corpo b,.li p b,.vs p b,.linhas span b,.letras p b,.notas b,.sub b{font-weight:700}
.lista{display:flex;flex-direction:column}
.li{display:grid;grid-template-columns:110px 1fr;align-items:baseline;padding:20px 0 18px}
.li span{font-size:62px;line-height:1}
.justa .li{padding:13px 0 11px}.justa .li p{font-size:31px}.justa .li span{font-size:54px}
.li p{font-size:33px;line-height:1.38;text-wrap:pretty}
.vs{padding:30px 36px}
.vs-t{display:flex;align-items:baseline;gap:18px;font-size:46px;line-height:1.05;margin-bottom:12px}
.vs-t i{font-style:normal;font-family:Poppins;font-weight:700;font-size:38px}
.vs p{font-size:32px;line-height:1.42;text-wrap:pretty}
.vs p+p{margin-top:8px}
.ref{font-size:44px;letter-spacing:1px}
.linhas{margin-top:6px;display:grid;grid-template-columns:max-content 1fr;gap:20px 30px;font-size:33px;line-height:1.38}
.linhas b{font-weight:600;font-family:Antonio,sans-serif;text-transform:uppercase;font-size:36px;letter-spacing:1px}
.alerta{padding:26px 32px;font-size:31px;line-height:1.42}
.alerta b{display:block;font:700 28px Antonio,sans-serif;letter-spacing:3px;text-transform:uppercase;margin-bottom:6px}
.palavra{align-self:flex-start;padding:16px 30px 10px;line-height:1}
.letras{display:grid;gap:18px 40px}
.letras div{display:flex;align-items:baseline;gap:24px}
.letras span{font-size:58px;flex:none;min-width:44px;line-height:1}
.letras p{font-size:31px;line-height:1.35}
.folha{background:#FFFFFF;color:#1E2A22;padding:34px 40px 30px;box-shadow:0 26px 50px rgba(0,0,0,.18);background-image:repeating-linear-gradient(transparent 0 55px,rgba(47,122,69,.18) 55px 57px);background-position:0 26px;border-left:8px solid ${C.verde}}
.folha p{font:500 33px/57px Poppins;text-wrap:pretty}
.folha p b{font-weight:700;background:${C.limao}}
.notas{display:flex;flex-direction:column;gap:10px}
.notas p{font-size:33px;line-height:1.4}
.resumo{display:grid;grid-template-columns:max-content 1fr;column-gap:34px}
.resumo b,.resumo span{padding:16px 0 14px}
.resumo b{font-size:40px;line-height:1.05}
.resumo span{font-size:32px;line-height:1.3;font-weight:500}
</style></head><body><div class="faixa">${secoes}${fita(n, bgs)}</div></body></html>`;
  return { html, total: n, avisos };
}
