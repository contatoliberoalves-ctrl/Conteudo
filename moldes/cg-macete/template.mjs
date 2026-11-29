// Molde "Macete" (@constitucionalgabaritado): uma sigla ou regra para decorar (GPS, LIMPE, SOCIDIVAPLU, 3·3·3).
// Capa sem foto em três estilos que se revezam (tabela periódica, estante, post-it); um slide por pedaço da
// sigla ("letra": pedaço vazado gigante, a palavra com o pedaço em verde, explicação e artigo); "resumo" com a
// sigla inteira; e os slides comuns de cg-comum (pegadinha, lista, lei, cta…).
import { DEGRADE as DEGRADE_CG } from '../cg-comum/identidade.mjs';
import { COR, TITULO, TEXTO, esc, lista, rico, kicker, par, area, rodape, pagina, tit, TEMAS_LISOS } from '../cg-comum/base.mjs';

// Artigo como uma linha de texto (sem pílula nem caixa).
const artigo = (a, t) => a ? `<div style="${TEXTO};font-size:26px;font-weight:600;letter-spacing:.02em;color:${t.destaque}">${esc(a)}</div>` : '';

const PESADO = "font-family:'Poppins',sans-serif;font-weight:900;letter-spacing:-.04em";

// Capa sem foto, em três estilos que se revezam (campo "estilo"; nunca o mesmo do macete anterior, para o feed
// não parecer repetido): "tabela" (cada pedaço é um elemento da tabela periódica, com o inciso e o nome),
// "estante" (cada pedaço é a lombada de um livro numa prateleira) e "postit" (o texto real do artigo ao fundo
// e a sigla num post-it colado por cima). Campos: titulo (2 linhas), pedacos, nomes, sigla, artigo, lei (postit).
const K = { mata: '#15301F', musgo: '#1F4A2E', verde: '#2F7A45', lim: '#DDEBA8', papel: '#F3F2EA', cinza: '#55645A' };
const FONTES_CAPA = '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=Inter+Tight:wght@800&family=Instrument+Serif&display=swap" rel="stylesheet">';
const TT = "font-family:'Inter Tight',sans-serif;font-weight:800;letter-spacing:-.035em";
const IN = "font-family:Inter,sans-serif";
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
const elemento = p => /^[A-Za-zÀ-ú]+$/.test(p) ? p[0].toUpperCase() + p.slice(1).toLowerCase() : p;
const topoCapa = (cor, ac) => `<div style="position:absolute;left:90px;right:90px;top:84px;display:flex;justify-content:space-between;${IN};font-size:22px;font-weight:600;color:${cor}"><span style="color:${ac};letter-spacing:.14em;text-transform:uppercase">Macete</span><span>@constitucionalgabaritado</span></div>`;
const tituloCapa = (s, cor, ac) => { const l = lista(s.titulo); return `<div style="position:absolute;left:88px;right:90px;top:150px;${TT};font-size:${s.tt || 104}px;line-height:.98;color:${cor}">${esc(l[0] || '')}${l[1] ? `<br><span style="color:${ac}">${esc(l[1])}</span>` : ''}</div>`; };

function capaTabela(s) {
  const ped = lista(s.pedacos), nomes = lista(s.nomes), n = ped.length, w = 290;
  return `<div style="position:absolute;inset:0;background:${K.papel}"></div>${topoCapa(K.cinza, K.verde)}${tituloCapa(s, K.mata, K.verde)}
    <div style="position:absolute;left:90px;top:${n > 3 ? 560 : 700}px;display:grid;grid-template-columns:repeat(3,${w}px);gap:16px">
    ${ped.map((p, i) => { const e = elemento(p), cor = i === 0 ? K.lim : i % 2 ? K.mata : K.musgo, fg = i === 0 ? K.mata : K.papel; return `<div style="height:${w}px;background:${cor};color:${fg};position:relative;padding:22px 24px">
      <div style="${IN};font-size:26px;font-weight:600;opacity:.8">${ROM[i]}</div>
      <div style="position:absolute;left:22px;top:${e.length > 2 ? 78 : 62}px;${TT};font-size:${e.length > 2 ? 120 : 150}px;letter-spacing:-.04em">${esc(e)}</div>
      <div style="position:absolute;left:24px;bottom:22px;${IN};font-size:24px;font-weight:500;opacity:.85">${esc(nomes[i] || '')}</div></div>`; }).join('')}
    </div>
    <div style="position:absolute;left:90px;bottom:70px;${IN};font-size:26px;font-weight:600;color:${K.verde}">${esc(s.artigo || '')}</div>`;
}

function capaEstante(s) {
  const ped = lista(s.pedacos), nomes = lista(s.nomes), n = ped.length, lw = n > 3 ? 150 : 210;
  const alt = [760, 690, 730, 650, 710, 680, 720], cores = [K.papel, K.lim, K.verde, '#2a5a3a', K.papel, K.lim, K.verde];
  return `<div style="position:absolute;inset:0;background:${K.mata}"></div>${topoCapa('rgba(243,242,234,.7)', K.lim)}${tituloCapa(s, K.papel, K.lim)}
    <div style="position:absolute;left:90px;right:90px;bottom:170px;display:flex;align-items:flex-end;gap:12px">
    ${ped.map((p, i) => { const c = cores[i], fg = c === K.papel || c === K.lim ? K.mata : K.papel; return `<div style="width:${lw}px;height:${alt[i] - (n > 3 ? 60 : 0)}px;background:${c};color:${fg};position:relative;${i === 2 && n > 3 ? 'transform:rotate(-4deg);transform-origin:bottom left;margin-right:24px;' : ''}">
      <div style="position:absolute;left:0;right:0;top:34px;height:6px;background:${fg};opacity:.25"></div><div style="position:absolute;left:0;right:0;top:48px;height:2px;background:${fg};opacity:.25"></div>
      <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-90deg);${TITULO};font-size:${n > 3 ? 120 : 170}px;white-space:nowrap">${esc(p)}</div>
      <div style="position:absolute;left:0;right:0;bottom:22px;text-align:center;${IN};font-size:${n > 3 ? 17 : 22}px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.8">${esc(String(nomes[i] || '').split(' ')[0])}</div></div>`; }).join('')}
    </div>
    <div style="position:absolute;left:60px;right:60px;bottom:150px;height:20px;background:#0b1a11"></div>
    <div style="position:absolute;left:90px;bottom:70px;${IN};font-size:26px;font-weight:600;color:${K.lim}">${esc(s.artigo || '')}</div>`;
}

function capaPostit(s) {
  const sig = String(s.sigla || lista(s.pedacos).join(''));
  return `<div style="position:absolute;inset:0;background:#fff"></div>
    <div style="position:absolute;left:70px;right:70px;top:60px;font-family:'Instrument Serif',serif;font-size:50px;line-height:1.5;color:rgba(21,48,31,.30);text-align:justify">${[1, 2, 3].map(() => esc(s.lei || '')).join(' ')}</div>
    <div style="position:absolute;left:150px;width:780px;top:380px;height:640px;background:${K.lim};transform:rotate(-3deg);box-shadow:0 26px 40px rgba(0,0,0,.18)">
      <div style="position:absolute;left:300px;top:-26px;width:180px;height:52px;background:rgba(243,242,234,.75);transform:rotate(2deg)"></div>
      <div style="position:absolute;left:60px;top:66px;${IN};font-size:24px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${K.verde}">Macete · ${esc(s.artigo || '')}</div>
      <div style="position:absolute;left:56px;right:40px;top:120px;${TITULO};font-size:${s.tsigla || (sig.length > 6 ? 150 : 300)}px;line-height:1;white-space:nowrap;color:${K.mata}">${esc(sig)}</div>
      <div style="position:absolute;left:60px;right:50px;bottom:70px;${TT};font-size:64px;line-height:1;color:${K.mata}">${esc(lista(s.titulo).join(' '))}</div>
    </div>
    <div style="position:absolute;left:0;right:0;bottom:48px;text-align:center"><span style="background:#fff;padding:10px 24px;${IN};font-size:24px;font-weight:600;color:${K.cinza}">@constitucionalgabaritado</span></div>`;
}
const CAPAS = { tabela: capaTabela, estante: capaEstante, postit: capaPostit };

const TIPOS = {
  capa(s) { return FONTES_CAPA + (CAPAS[s.estilo] || capaTabela)(s); },
  // Um pedaço da sigla: "letra" vazada gigante, "palavra" (com {{pedaço}} em verde), texto e artigo.
  letra(s, t) {
    const px = s.tl || Math.min(420, Math.floor(1500 / Math.max(String(s.letra).length, 1)));
    return `<div style="position:absolute;right:-30px;top:40px;${PESADO};font-size:${px}px;line-height:.85;color:transparent;-webkit-text-stroke:5px ${t.escuro ? 'rgba(221,235,168,.4)' : 'rgba(47,122,69,.22)'};z-index:1">${esc(s.letra)}</div>`
      + area(`${kicker(s.kicker, t)}
        <div data-fit="${esc(s.palavra)}" data-min="60" style="${TITULO};font-size:${s.ts || 130}px;line-height:.9;padding-top:.12em;color:${t.tit};max-height:360px;overflow:hidden">${rico(s.palavra, t)}</div>
        <div data-fit="texto" data-min="28" style="font-size:${s.corpo || 40}px;max-height:560px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`, '', 330) + rodape(t);
  },
  // A sigla inteira, como uma régua: cada pedaço grande à esquerda e a palavra à direita, separados por filetes
  // finos; o primeiro pedaço ganha o marca-texto limonada.
  resumo(s, t) {
    const it = lista(s.itens), n = it.length;
    const fs = s.corpo || Math.min(44, Math.floor(820 / (n * 2.1)));
    const larg = Math.max(...it.map(([p]) => String(p).length), 1);
    const itens = it.map(([pedaco, palavra], i) => `<div style="display:flex;align-items:center;gap:36px;border-top:2px solid ${t.escuro ? 'rgba(255,255,255,.35)' : COR.base};padding:12px 0 10px;${i === n - 1 ? `border-bottom:2px solid ${t.escuro ? 'rgba(255,255,255,.35)' : COR.base};` : ''}">
      <span style="flex:none;width:${Math.round(larg * fs * 1.25 + 30)}px;${TITULO};font-size:${Math.round(fs * 2.3)}px;line-height:1;text-align:center;${i === 0 ? `background:${COR.claro};color:${COR.base}` : `color:${t.destaque}`}">${esc(pedaco)}</span>
      <span style="${TEXTO};font-size:${fs}px;font-weight:500;line-height:1.2;color:${t.tit}">${rico(palavra, t)}</span></div>`).join('');
    return area(`${kicker(s.kicker, t)}<div data-fit="resumo" data-min="20" style="display:flex;flex-direction:column;max-height:900px;overflow:hidden">${itens}</div>${artigo(s.artigo, t)}`) + rodape(t);
  },
  // Slides comuns no visual do macete: sem tracinho sob o título, artigo em texto, pegadinha num bloco reto.
  texto(s, t) {
    return area(`${kicker(s.kicker, t)}${tit(s, t, 120, 360)}<div data-fit="texto" data-min="28" style="font-size:${s.corpo || 40}px;max-height:620px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`) + rodape(t);
  },
  pegadinha(s, t) {
    return area(`<span style="align-self:flex-start;background:${COR.claro};color:${COR.base};${TITULO};font-size:52px;line-height:1;padding:10px 24px 6px">${esc(s.selo || 'Pegadinha')}</span>${tit(s, t, 100, 240)}
      <div data-fit="pegadinha" data-min="28" style="border-left:8px solid ${t.destaque};padding:6px 0 6px 34px;font-size:${s.corpo || 38}px;max-height:620px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`) + rodape(t);
  },
  cta(s, t) {
    return area(`${kicker(s.kicker, t)}${tit(s, t, 130, 380)}<div style="font-size:40px">${par(s.texto, t)}</div>
      ${s.botao ? `<span style="align-self:flex-start;background:${t.escuro ? COR.claro : COR.verde};color:${t.escuro ? COR.base : '#fff'};${TEXTO};font-size:36px;font-weight:700;padding:22px 40px">${esc(s.botao)}</span>` : ''}`) + rodape(t);
  },
};

export const renderCarrossel = (c, ctx) => pagina(c.slides, TIPOS, ctx, c, TEMAS_LISOS);
