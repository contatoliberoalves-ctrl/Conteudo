// Molde "Renato · Criativos" (Formação Bíblica com Renato Torres, identidade Brasa): criativos de anúncio em
// tela única, feed 1080×1350 e stories 1080×1920. Um post com "de": "<id>" herda os campos daquele post
// (o mesmo criativo no outro formato). Layouts: manchete, foto, metas, oferta, numero, calendario, versiculo, celular.
import fs from 'node:fs';
import path from 'node:path';
import { C, G, FUNDOS, T, agua, canto, esc, lista, pill, rico } from '../renato-comum/brasa.mjs';

const aqui = path.dirname(new URL(import.meta.url).pathname);
const porId = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(aqui, 'dados.json'), 'utf8')).map(c => [c.id, c]));
const foto = n => 'file://' + path.join(aqui, 'fotos', n);
const B = "font-family:'Bricolage Grotesque',sans-serif;font-weight:800;letter-spacing:-.03em";

const marca = f => `<div style="flex:none"><div style="${T};font-size:32px;line-height:1;color:${f.tit}">Formação Bíblica</div><div style="font-weight:600;font-size:22px;color:${f.txt};opacity:.8;margin-top:8px">com Renato Torres</div></div>`;
const kicker = (t, f) => t ? `<div>${pill(esc(t).toUpperCase(), 24, f === FUNDOS.degrade ? C.carvao : C.brasa, f === FUNDOS.degrade ? C.creme : '#fff')}</div>` : '';
const check = (px, bg, fg = '#fff') => `<span style="flex:none;width:${px}px;height:${px}px;border-radius:6px;background:${bg};display:flex;align-items:center;justify-content:center"><svg width="${px * .62}" height="${px * .62}" viewBox="0 0 24 24" fill="none" stroke="${fg}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg></span>`;
// Preço: "de R$ 127 por" riscado, o valor grande e a nota (pagamento único).
const preco = (c, f, px) => `<div style="flex:none">${c.precoDe ? `<div style="font-weight:600;font-size:${px * .2}px;color:${f.txt};opacity:.85;margin-bottom:${px * .06}px">de <s>${esc(c.precoDe)}</s> por</div>` : ''}
  <div style="${T};font-size:${px}px;line-height:.86;color:${f.tit};white-space:nowrap"><span style="font-size:.42em;vertical-align:.95em;margin-right:.12em">R$</span>${esc(String(c.preco).replace(/^R\$\s*/, ''))}</div>
  ${c.nota ? `<div style="font-weight:600;font-size:${px * .19}px;color:${f.txt};opacity:.85;margin-top:${px * .12}px">${esc(c.nota)}</div>` : ''}</div>`;
// Linha de oferta curta, em faixa: "3 cursos · 25 aulas · R$ 99".
const faixa = (t, f, px) => t ? `<div style="flex:none"><span style="display:inline-block;background:${f === FUNDOS.degrade ? C.carvao : G};color:#fff;font-weight:700;font-size:${px}px;padding:${px * .5}px ${px * .9}px;border-radius:999px;white-space:nowrap">${esc(t)}</span></div>` : '';
const tit = (c, f, px, caixa = true) => `<div style="${caixa ? T : B};font-size:${px}px;line-height:${caixa ? 1 : 1.06};color:${f.tit}">${rico(c.chamada, f).replace(/\n/g, '<br>')}</div>`;
const sub = (t, f, px) => t ? `<div style="font-size:${px}px;font-weight:500;line-height:1.35;color:${f.txt};opacity:.92">${rico(t, f)}</div>` : '';
const celular = (img, w) => `<div style="flex:none;width:${w}px;height:${w * 1960 / 1170 + 60}px;border:14px solid #170800;border-radius:${w * .13}px;background:#170800;overflow:hidden;box-shadow:0 40px 80px rgba(43,14,0,.35)">
  <div style="height:46px;background:#fdf6ec;display:flex;justify-content:center;align-items:center"><span style="width:${w * .26}px;height:20px;border-radius:99px;background:#170800"></span></div>
  <img src="${foto(img)}" style="display:block;width:100%"></div>`;

const LAYOUTS = {
  // Título gigante, apoio e o preço embaixo.
  manchete: (c, f, F) => `${marca(f)}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:${36 * F.k}px">${kicker(c.kicker, f)}${tit(c, f, (c.ts || 112) * F.k)}${sub(c.texto, f, 40 * F.k)}</div>${preco(c, f, 150 * F.k)}`,
  // Foto do autor em cima (sem texto sobre ela), título e oferta embaixo.
  foto: (c, f, F) => `<div style="margin-top:${F.fh - F.top + 50}px;display:flex;flex-direction:column;gap:${30 * F.k}px;flex:1">${kicker(c.kicker, f)}${tit(c, f, (c.ts || 84) * F.k)}${sub(c.texto, f, 36 * F.k)}<div style="margin-top:auto;display:flex;flex-direction:column;gap:26px">${faixa(c.oferta, f, 30 * F.k)}<div style="font-weight:600;font-size:${24 * F.k}px;color:${f.txt};opacity:.8">Formação Bíblica com Renato Torres</div></div></div>`,
  // Lista de metas marcadas.
  metas: (c, f, F) => `${marca(f)}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:${34 * F.k}px">${tit(c, f, (c.ts || 92) * F.k)}
    <div style="display:flex;flex-direction:column">${lista(c.itens).map(t => `<div style="display:flex;gap:26px;align-items:center;padding:${22 * F.k}px 0;border-bottom:2px solid ${f.linha}">${check(52 * F.k, G)}<span style="font-family:'Bricolage Grotesque';font-weight:700;font-size:${44 * F.k}px;line-height:1.15;color:${f.tit}">${rico(t, f)}</span></div>`).join('')}</div>
    ${sub(c.texto, f, 40 * F.k)}</div>${faixa(c.oferta, f, 32 * F.k)}`,
  // O que vem na formação: capas dos cursos, bônus e preço.
  oferta: (c, f, F) => `${marca(f)}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:${30 * F.k}px">${kicker(c.kicker, f)}${tit(c, f, (c.ts || 70) * F.k)}
    <div style="display:flex;flex-direction:column;gap:${18 * F.k}px">${lista(c.cursos).map(x => `<div style="display:flex;gap:28px;align-items:center"><img src="${foto(x.capa)}" style="flex:none;width:${230 * F.k}px;aspect-ratio:16/9;object-fit:cover;border-radius:6px">
      <div><div style="font-family:'Bricolage Grotesque';font-weight:700;font-size:${40 * F.k}px;line-height:1.1;color:${f.tit}">${esc(x.nome)}</div><div style="font-weight:600;font-size:${26 * F.k}px;color:${f.kick};margin-top:6px">${esc(x.aulas)}</div></div></div>`).join('')}
      ${c.bonus ? `<div style="display:flex;gap:20px;align-items:center;margin-top:${8 * F.k}px;padding-top:${22 * F.k}px;border-top:2px solid ${f.linha}">${pill('BÔNUS', 24 * F.k, C.brasa, '#fff')}<span style="font-weight:600;font-size:${32 * F.k}px;color:${f.txt}">${esc(c.bonus)}</span></div>` : ''}</div></div>${preco(c, f, 130 * F.k)}`,
  // O preço como protagonista.
  numero: (c, f, F) => `${marca(f)}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:${30 * F.k}px">${tit(c, f, (c.ts || 62) * F.k, false)}
    <div style="${T};font-size:${400 * F.k}px;line-height:.82;white-space:nowrap;background:${G};-webkit-background-clip:text;background-clip:text;color:transparent;margin-left:-8px;padding-right:20px"><span style="font-size:.32em;vertical-align:1.55em;margin-right:.08em">R$</span>${esc(String(c.preco).replace(/^R\$\s*/, ''))}</div>
    ${sub(c.texto, f, 40 * F.k)}</div><div style="display:flex;gap:16px;flex-wrap:wrap;padding-right:130px">${lista(c.fatos).map(t => `<span style="border:2px solid ${f.tit};color:${f.tit};font-weight:700;font-size:${F.st ? 27 : 28}px;padding:${F.st ? 14 : 14}px ${F.st ? 22 : 26}px;border-radius:999px;white-space:nowrap">${esc(t)}</span>`).join('')}</div>`,
  // Folha do calendário com os primeiros dias já riscados.
  calendario: (c, f, F) => { const dias = [...Array(c.inicio || 0).fill(''), ...Array.from({ length: c.dias || 31 }, (_, i) => i + 1)];
    return `${marca(f)}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:${34 * F.k}px">${tit(c, f, (c.ts || 104) * F.k)}${sub(c.texto, f, 40 * F.k)}
    <div style="background:${C.creme};border-radius:6px;overflow:hidden"><div style="background:${G};color:#fff;${T};font-size:${36 * F.k}px;padding:${16 * F.k}px ${30 * F.k}px;display:flex;justify-content:space-between"><span>${esc(c.mes)}</span><span>${esc(c.ano)}</span></div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);padding:${14 * F.k}px ${20 * F.k}px ${20 * F.k}px;row-gap:${4 * F.k}px">${'DSTQQSS'.split('').map(d => `<span style="text-align:center;font-weight:700;font-size:${20 * F.k}px;color:${C.brasa};padding-bottom:6px">${d}</span>`).join('')}
      ${dias.map(d => `<span style="position:relative;text-align:center;font-family:'Bricolage Grotesque';font-weight:700;font-size:${32 * F.k}px;line-height:${54 * F.k}px;color:${d && d <= c.riscados ? 'rgba(43,14,0,.35)' : C.carvao}">${d}${d && d <= c.riscados ? `<svg viewBox="0 0 40 40" style="position:absolute;left:50%;top:50%;width:${46 * F.k}px;height:${46 * F.k}px;transform:translate(-50%,-50%)"><path d="M8 8l24 24M32 8L8 32" stroke="${C.brasa}" stroke-width="4" stroke-linecap="round"/></svg>` : ''}</span>`).join('')}</div></div>
    <div style="font-family:'Bricolage Grotesque';font-weight:700;font-size:${46 * F.k}px;color:${f.tit}">${rico(c.fecho || '', f)}</div></div>${faixa(c.oferta, f, 32 * F.k)}`; },
  // Versículo com a referência e o convite.
  versiculo: (c, f, F) => `${marca(f)}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:${30 * F.k}px"><div style="${T};font-size:${200 * F.k}px;line-height:.5;height:${70 * F.k}px;color:${f.kick}">“</div>
    <div style="font-family:'Bricolage Grotesque';font-weight:700;font-size:${(c.ts || 58) * F.k}px;line-height:1.16;letter-spacing:-.02em;color:${f.tit}">${rico(c.versiculo, f)}</div>
    <div style="font-weight:700;font-size:${26 * F.k}px;letter-spacing:.2em;text-transform:uppercase;color:${f.kick}">${esc(c.ref)}</div>
    <div style="height:2px;background:${f.linha}"></div>${sub(c.texto, f, 40 * F.k)}</div>
    <div style="display:flex;align-items:center;gap:24px"><img src="${foto('retrato.webp')}" style="flex:none;width:${96 * F.k}px;height:${96 * F.k}px;border-radius:50%;object-fit:cover;object-position:45% 20%">${faixa(c.oferta, f, 30 * F.k)}</div>`,
  // Tela da plataforma no celular com os benefícios ao lado (feed) ou em cima (stories).
  celular: (c, f, F) => { const txt = `${kicker(c.kicker, f)}${tit(c, f, (c.ts || 64) * (F.st ? 1.45 : 1), false)}
      <div style="display:flex;flex-direction:column;gap:${20 * F.k}px">${lista(c.itens).map(t => `<div style="display:flex;gap:20px;align-items:flex-start">${check(F.st ? 52 : 40, f === FUNDOS.degrade ? C.carvao : G)}<span style="font-weight:600;font-size:${F.st ? 42 : 32}px;line-height:1.25;color:${f.txt}">${rico(t, f)}</span></div>`).join('')}</div>${faixa(c.oferta, f, F.st ? 38 : 28)}`;
    return F.st ? `${marca(f)}<div style="display:flex;flex-direction:column;gap:${30 * F.k}px;margin-top:50px">${txt}</div><div style="flex:1;min-height:0;overflow:hidden;margin-top:40px;display:flex;justify-content:center;align-items:flex-start">${celular(c.tela, 600)}</div>`
      : `<div style="flex:1;display:flex;gap:50px;align-items:center;margin-left:-20px">${celular(c.tela, 470)}<div style="align-self:stretch;flex:1;min-width:0;display:flex;flex-direction:column;gap:30px">${marca(f)}<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:28px;padding-bottom:120px">${txt}</div></div></div>`; },
};

export function slides(bruto) {
  const c = bruto.de ? { ...porId[bruto.de], ...bruto } : bruto;
  const st = c.formato === 'story';
  const F = st ? { h: 1920, top: 250, bot: 340, k: 1.16, st, fh: 800 } : { h: 1350, top: 90, bot: 90, k: 1, st, fh: 560 };
  const f = FUNDOS[c.fundo] || FUNDOS.carvao;
  const fundo = c.layout === 'foto'
    ? `<div style="position:absolute;inset:0;background:${C.carvao}"></div><img src="${foto(c.foto)}" style="position:absolute;left:0;top:0;width:1080px;height:${F.fh}px;object-fit:cover;object-position:${c.fotoPos || '50% 30%'}"><div style="position:absolute;left:0;top:${F.fh - 220}px;width:1080px;height:222px;background:linear-gradient(180deg,rgba(43,14,0,0),${C.carvao})"></div>`
    : `<div style="position:absolute;inset:0;background:${f.bg}"></div>${agua(1500, -520, -400, f.agua)}`;
  const corpo = (LAYOUTS[c.layout] || LAYOUTS.manchete)(c, f, F);
  return { w: 1080, h: F.h, slides: [`${fundo}<div data-cabe style="position:absolute;left:90px;right:90px;top:${F.top}px;bottom:${st && c.layout === 'celular' ? 0 : F.bot}px;display:flex;flex-direction:column;gap:${30 * F.k}px;overflow:hidden">${corpo}</div>${canto(f.sim, 96, st ? 90 : 84).replace(/bottom:\d+px/, `bottom:${st ? F.bot : 84}px`)}`] };
}
