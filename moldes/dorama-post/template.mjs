// Molde "Dorama · Tela única" (@cristaodorameiro): uma peça 1080×1350 na identidade Cristão Dorameiro.
// Layouts: indicacao, nota, meme, curiosidade, reflexao. Cada post escolhe o fundo (noite, creme, rosa).
import { C, SERIF, fundo, rico, esc, lista, bokeh, petalas, logo, arroba, kicker, hangul, estrelas, barra, cartaz, quadro, chip, enfeite, foto, marca } from '../dorama-comum/identidade.mjs';

const W = 1080, H = 1350, M = 90;
const tit = (p, f, px, extra = '') => p.titulo ? `<div style="${SERIF};font-weight:700;font-size:${p.ts || px}px;line-height:1.04;letter-spacing:-.015em;color:${f.tit};${f.sombra ? `text-shadow:${f.sombra};` : ''}${extra}">${rico(p.titulo, f)}</div>` : '';
const cab = f => `<div style="position:absolute;left:${M}px;right:${M}px;top:80px;display:flex;justify-content:space-between;align-items:center">${logo(50, { cor: f.tit, dest: f.dest })}${arroba(f, 22)}</div>`;
const pe = (p, f) => p.rodape ? `<div style="position:absolute;left:${M}px;right:${M}px;bottom:70px;text-align:center;font-weight:700;font-size:28px;color:${f.tit}">${rico(p.rodape, f)}</div>` : '';
const caixa = (html, top, bottom, extra = '') => `<div data-cabe style="position:absolute;left:${M}px;right:${M}px;top:${top}px;bottom:${bottom}px;display:flex;flex-direction:column;gap:28px;overflow:hidden;padding-bottom:12px;${extra}">${html}</div>`;
const fichaLinha = (d, f) => [d.onde && '📺 ' + d.onde, d.eps && d.eps + ' episódios', d.genero, d.ano].filter(Boolean).map(t => chip(String(t), f, 24)).join('');

const LAYOUTS = {
  // Indicação: manchete, cartaz, motivos e a ficha em etiquetas.
  indicacao: (p, f) => { const d = p.dorama || {}; return `${petalas([[930, 300, 40, 20], [990, 400, 24, -20, .6]])}${cab(f)}
    ${caixa(`${kicker(p.kicker, f)}${tit(p, f, 80)}`, 190, 900, 'justify-content:flex-end')}
    <div style="position:absolute;left:${M}px;top:490px;transform:rotate(-3deg)">${cartaz(d, 400, 560)}</div>
    ${caixa(`<div>${hangul(d.hangul, 30, f.dest)}<div style="margin-top:10px;${SERIF};font-weight:700;font-size:44px;line-height:1.05;color:${f.tit}">${esc(d.titulo)}</div>${p.estrelas ? `<div style="margin-top:14px">${estrelas(p.estrelas, 40)}</div>` : ''}</div>
      <div style="display:flex;flex-direction:column;gap:20px">${lista(p.motivos).map(t => `<div style="display:flex;gap:16px;align-items:flex-start;font-size:${p.corpo || 30}px;font-weight:500;line-height:1.38;color:${f.txt}"><span style="flex:none;width:34px;height:34px;margin-top:4px;border-radius:50%;background:${f.escuro ? C.rosaForte : C.noite};color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800">✓</span><span>${rico(t, f)}</span></div>`).join('')}</div>`, 500, 250, 'left:550px;justify-content:center')}
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:${p.rodape ? 140 : 96}px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${fichaLinha(d, f)}</div>${pe(p, f)}`; },
  // Nota: cartaz e nota gigante, barras por critério e alertas.
  nota: (p, f) => { const d = p.dorama || {}; return `${cab(f)}
    ${caixa(`${kicker(p.kicker, f)}${tit(p, f, 68)}`, 170, 970, 'justify-content:flex-end')}
    <div style="position:absolute;left:${M}px;top:410px;transform:rotate(-2.5deg)">${cartaz(d, 280, 380, { raio: 22 })}</div>
    <div style="position:absolute;left:440px;right:${M}px;top:430px;text-align:center;color:${f.tit}">
      <div style="${SERIF};font-weight:900;font-size:220px;line-height:.9;letter-spacing:-.04em">${String(p.nota ?? '').replace('.', ',')}</div>
      <div style="margin-top:14px;font-weight:700;font-size:24px;letter-spacing:.16em;opacity:.6">DE 10</div>
      <div style="margin-top:20px">${estrelas((p.nota ?? 0) / 2, 52)}</div></div>
    ${caixa(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px 44px">${lista(p.criterios).map(([r, v]) => barra(r, v, f, 26)).join('')}</div>
      ${p.alertas ? `<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center"><span style="font-weight:800;font-size:20px;letter-spacing:.18em;color:${f.kick};margin-right:6px">ANTES DO PLAY</span>${lista(p.alertas).map(a => chip(a, f, 20)).join('')}</div>` : ''}`, 815, p.rodape ? 130 : 80, 'justify-content:center;gap:26px')}${pe(p, f)}`; },
  // Meme: texto de cima e cena com legenda de dorama.
  meme: (p, f) => `${cab(f)}${caixa(`${kicker(p.kicker, f)}${tit(p, f, 66)}`, 170, 1350 - 470, 'justify-content:flex-end')}
    <div style="position:absolute;left:${M}px;right:${M}px;top:500px">${quadro(p, W - 2 * M, p.rodape ? 640 : 700)}</div>${pe(p, f)}`,
  // Curiosidade: "Você sabia?" com hangul gigante ao fundo.
  curiosidade: (p, f) => `<div style="position:absolute;right:-30px;top:170px;writing-mode:vertical-rl;opacity:.08">${hangul(p.hangul, 240, f.tit)}</div>${petalas([[940, 1080, 40, 30], [880, 1160, 24, -10, .6]])}${cab(f)}
    ${caixa(`<div style="display:flex;align-items:center;gap:24px">${p.emoji ? `<span style="font-size:110px;line-height:1">${p.emoji}</span>` : ''}<span style="${SERIF};font-style:italic;font-weight:700;font-size:96px;line-height:1;color:${f.dest}">Você sabia?</span></div>
      ${tit(p, f, 76)}${lista(p.texto).map(t => `<p style="font-size:${p.corpo || 36}px;font-weight:500;line-height:1.45;color:${f.txt}">${rico(t, f)}</p>`).join('')}
      ${p.fonte ? `<div style="font-size:22px;font-weight:600;color:${f.txt};opacity:.7">Fonte: ${esc(p.fonte)}</div>` : ''}`, 200, p.rodape ? 150 : 100, 'justify-content:center')}${pe(p, f)}`,
  // Reflexão: versículo grande no centro e a ponte com o dorama.
  reflexao: (p, f) => `${petalas([[120, 230, 44, -20, .8], [60, 320, 26, 30, .5], [930, 1060, 48, 40], [990, 980, 28, 0, .5]])}${cab(f)}
    ${caixa(`${kicker(p.kicker, f)}<div style="${SERIF};font-style:italic;font-weight:500;font-size:${p.ts || 80}px;line-height:1.18;color:${f.tit}">“${rico(p.versiculo, f)}”</div>
      <div style="font-weight:800;font-size:28px;letter-spacing:.16em;color:${f.dest}">${esc(p.ref).toUpperCase()}</div>
      ${p.texto ? `<div style="display:flex;gap:26px;align-items:center;padding:26px 30px;border-radius:26px;background:${f.card};border:2px solid ${f.cardBorda}">${p.dorama ? cartaz(p.dorama, 150, 205, { raio: 16, sombra: false }) : ''}<div style="font-size:${p.corpo || 32}px;font-weight:500;line-height:1.45;color:${f.txt}">${rico(p.texto, f)}</div></div>` : ''}`, 210, p.rodape ? 150 : 100, 'justify-content:center;align-items:flex-start')}${pe(p, f)}`,
};
// ---- Layouts com o pôster/cena do dorama de fundo ----
const img = (f, pos = 'center', extra = '') => { const src = foto(f); return src ? `<img src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos};${extra}">` : `<div style="position:absolute;inset:0;background:${C.noite}"></div>`; };
const credito = (p, cor = 'rgba(255,255,255,.75)') => p.credito ? `<div style="position:absolute;right:28px;bottom:18px;font-size:16px;font-weight:600;color:${cor};text-shadow:0 1px 4px rgba(0,0,0,.5)">${esc(p.credito)}</div>` : '';
const selinho = (x = 'left:36px', y = 'top:36px') => `<div style="position:absolute;${x};${y};display:flex;align-items:center;gap:10px;padding:10px 18px 10px 12px;border-radius:999px;background:rgba(14,42,39,.78)">${marca(40, '#FFFFFF')}<span style="font-weight:700;font-size:22px;color:#fff">@cristaodorameiro</span></div>`;
const impacto = (txt, px) => `<div style="font-family:Anton,Impact,sans-serif;font-size:${px}px;line-height:1.08;text-transform:uppercase;text-align:center;color:#fff;-webkit-text-stroke:${px * .09}px #000;paint-order:stroke fill;letter-spacing:.01em">${esc(txt).replace(/\n/g, '<br>')}</div>`;
Object.assign(LAYOUTS, {
  // Meme de pôster: o pôster em tela cheia com texto em cima e embaixo, no estilo clássico de meme.
  memeposter: (p, f) => `${img(p.foto, p.fotoPos)}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 26%,rgba(0,0,0,0) 70%,rgba(0,0,0,.4) 100%)"></div>
    <div style="position:absolute;left:50px;right:50px;top:50px;max-height:420px;overflow:hidden">${impacto(p.topo || '', p.tamTopo || 74)}</div>
    <div style="position:absolute;left:50px;right:50px;bottom:130px;max-height:420px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end">${impacto(p.base || '', p.tamBase || 74)}</div>
    ${selinho('left:50%;transform:translateX(-50%)', 'bottom:40px')}${credito(p)}`,
  // Pergunta: pôster de fundo e um cartão branco com a pergunta e as opções, como o quiz do Insta.
  pergunta: (p, f) => `${img(p.foto, p.fotoPos)}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,42,39,.55) 0%,rgba(14,42,39,0) 25%,rgba(14,42,39,0) 45%,rgba(14,42,39,.65) 100%)"></div>
    ${selinho()}
    <div data-cabe style="position:absolute;left:70px;right:70px;bottom:${p.rodape ? 150 : 90}px;max-height:700px;padding:44px 46px 40px;border-radius:40px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:22px;overflow:hidden">
      <div style="font-weight:800;font-size:24px;letter-spacing:.06em;text-transform:uppercase;color:${C.turqEsc}">${esc(p.kicker || 'Pergunta do dia')}</div>
      <div style="${SERIF};font-weight:700;font-size:${p.ts || 62}px;line-height:1.08;color:${C.tinta}">${rico(p.pergunta, FUNDOS_CLARO)}</div>
      <div style="display:flex;flex-direction:column;gap:14px;margin-top:6px">${lista(p.opcoes).map((o, i) => `<div style="display:flex;align-items:center;gap:18px;padding:20px 24px;border-radius:20px;border:3px solid ${i ? C.laranja : C.turquesa};font-weight:800;font-size:32px;color:${C.tinta}"><span style="flex:none;width:44px;height:44px;border-radius:50%;background:${i ? C.laranja : C.turquesa};color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px">${'ABC'[i]}</span>${esc(o)}</div>`).join('')}</div></div>
    ${p.rodape ? `<div style="position:absolute;left:0;right:0;bottom:50px;text-align:center"><span style="display:inline-block;padding:14px 30px;border-radius:999px;background:#0E2A27;font-weight:800;font-size:28px;color:#fff">${esc(p.rodape)}</span></div>` : ''}${credito(p)}`,
  // Esse ou esse: dois pôsteres lado a lado com o VS no meio e a pergunta em cima.
  versus: (p, f) => { const lado = (q, x) => `<div style="position:absolute;top:0;bottom:0;${x};width:540px;overflow:hidden">${img(q.foto, q.fotoPos)}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,42,39,.1) 35%,rgba(14,42,39,.75) 60%,rgba(14,42,39,.97) 100%)"></div>
      <div style="position:absolute;left:36px;right:36px;bottom:150px;text-align:center;${SERIF};font-weight:700;font-size:${q.ts || 52}px;line-height:1.05;color:#fff">${rico(q.titulo, FUNDOS_ESCURO)}</div></div>`;
    return `${lado(p.esquerda || {}, 'left:0')}${lado(p.direita || {}, 'right:0')}<div style="position:absolute;left:537px;top:0;bottom:0;width:6px;background:#fff"></div>
    <div data-cabe style="position:absolute;left:60px;right:60px;top:50px;padding:30px 36px;border-radius:32px;background:rgba(14,42,39,.86);text-align:center;overflow:hidden;max-height:330px"><div style="font-weight:800;font-size:24px;letter-spacing:.06em;text-transform:uppercase;color:${C.turquesa}">${esc(p.kicker || 'Esse ou esse?')}</div><div style="margin-top:10px;${SERIF};font-weight:700;font-size:${p.ts || 56}px;line-height:1.08;color:#fff">${rico(p.titulo, FUNDOS_ESCURO)}</div></div>
    <div style="position:absolute;left:50%;top:640px;transform:translate(-50%,-50%);width:170px;height:170px;border-radius:50%;background:${C.turquesa};border:8px solid #fff;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 40px rgba(0,0,0,.35)"><span style="font-family:'Lilita One';font-size:84px;color:${C.laranja};-webkit-text-stroke:7px ${C.noite};paint-order:stroke fill">VS</span></div>
    ${p.rodape ? `<div style="position:absolute;left:0;right:0;bottom:56px;z-index:3;text-align:center"><span style="display:inline-block;padding:14px 30px;border-radius:999px;background:#0E2A27;font-weight:800;font-size:28px;color:#fff">${esc(p.rodape)}</span></div>` : ''}${credito(p)}`; },
  // Reflexão com pôster: a imagem em cima e uma faixa escura com a frase e o versículo embaixo.
  reflexaofoto: (p, f) => `${img(p.foto, p.fotoPos)}<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,42,39,.35) 0%,rgba(14,42,39,0) 18%,rgba(14,42,39,0) 38%,rgba(14,42,39,.9) 58%,${C.noite} 72%)"></div>
    ${selinho()}
    <div data-cabe style="position:absolute;left:80px;right:80px;bottom:${p.rodape ? 150 : 100}px;max-height:640px;display:flex;flex-direction:column;gap:24px;overflow:hidden">
      <div style="font-weight:800;font-size:24px;letter-spacing:.06em;text-transform:uppercase;color:${C.turquesa}">${esc(p.kicker || 'Reflexão')}</div>
      <div style="${SERIF};font-weight:700;font-size:${p.ts || 70}px;line-height:1.06;color:#fff">${rico(p.titulo, FUNDOS_ESCURO)}</div>
      ${p.texto ? `<div style="font-size:${p.corpo || 30}px;font-weight:500;line-height:1.45;color:rgba(255,255,255,.88)">${rico(p.texto, FUNDOS_ESCURO)}</div>` : ''}
      ${p.versiculo ? `<div style="padding-left:24px;border-left:4px solid ${C.laranja}"><div style="${SERIF};font-style:italic;font-weight:500;font-size:${p.tv || 34}px;line-height:1.3;color:#fff">“${esc(p.versiculo)}”</div><div style="margin-top:10px;font-weight:800;font-size:22px;letter-spacing:.1em;color:${C.laranja}">${esc(p.ref || '').toUpperCase()}</div></div>` : ''}</div>
    ${p.rodape ? `<div style="position:absolute;left:0;right:0;bottom:60px;text-align:center;font-weight:700;font-size:28px;color:#fff">${rico(p.rodape, FUNDOS_ESCURO)}</div>` : ''}${credito(p)}`,
});
const FUNDOS_CLARO = fundo('creme'), FUNDOS_ESCURO = fundo('noite');
const PADRAO = { indicacao: 'turquesa', nota: 'creme', meme: 'laranja', curiosidade: 'turquesa', reflexao: 'noite' };

export const slides = p => { const f = fundo(p.fundo || PADRAO[p.layout] || 'creme'); return { w: W, h: H, slides: [`<div style="position:absolute;inset:0;background:${f.bg}"></div>${(p.foto && p.layout !== 'meme') || p.layout === 'versus' ? '' : enfeite(f, W, H)}${(LAYOUTS[p.layout] || LAYOUTS.indicacao)(p, f)}`] }; };
