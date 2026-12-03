// Molde "Constitucional Criativos" (@constitucionalgabaritado): criativos de anúncio/divulgação em tela única,
// para feed (1080×1350) e stories (1080×1920), nas cores do perfil (base quase preta, verde, verde-claro,
// gelo; Bebas Neue + Poppins). Layouts inspirados em formatos que convertem: manchete com foto, etiquetas de
// story nativo, nota do iPhone, tweet, oferta com "Saiba mais" e lista de benefícios com preço.
// Fotos do autor (1080×1350) vêm de fotos/ ou de ../carrossel-explicativo/fotos (fora do git).

import { CG, DEGRADE } from '../cg-comum/identidade.mjs';
// Identidade única do @constitucionalgabaritado (cg-comum/identidade.mjs).
const COR = { base: CG.escuro, verde: CG.verde, cartao: CG.escuro2, claro: CG.claro, medio: CG.verde, gelo: CG.papel, texto: CG.tinta };
const W = 1080;
const ALTURA = { feed: 1350, story: 1920 };
const TITULO = "font-family:'Antonio',sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.005em";
const TEXTO = "font-family:'Poppins','Noto Color Emoji',sans-serif";
const IOS = "font-family:'Inter','Noto Color Emoji',sans-serif";
const PERFIL = '@constitucionalgabaritado';
const RUIDO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const ESCURO = DEGRADE;
const GRADE = `linear-gradient(rgba(221,235,168,.07) 2px,transparent 2px) 0 0/54px 54px,linear-gradient(90deg,rgba(221,235,168,.07) 2px,transparent 2px) 0 0/54px 54px`;

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
// **negrito**, {{destaque}} (cor do layout) e ~~riscado~~ (preço "de").
const rico = (s, cor) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:800">$1</b>').replace(/\{\{(.+?)\}\}/g, `<span style="color:${cor}">$1</span>`)
  .replace(/~~(.+?)~~/g, '<s style="opacity:.7;text-decoration-thickness:4px">$1</s>');
const textura = (op = .35, modo = 'overlay') => `<div style="position:absolute;inset:0;pointer-events:none;background-image:${RUIDO};opacity:${op};mix-blend-mode:${modo};z-index:30"></div>`;
const foto = (c, n) => (c._fotos || {})[n] || '';
// Foto do autor no topo (1080×1350), escurecendo para a base embaixo. "fotoY" desloca (px), "fotoEscala" amplia.
const fotoTopo = (p, c, H, ate = .55) => {
  const src = foto(c, p.foto);
  if (!src) return `<div style="position:absolute;left:0;right:0;top:0;height:1350px;display:flex;align-items:center;justify-content:center;color:${COR.claro};${TEXTO};font-size:28px">foto em fotos/${esc(p.foto || '')}</div>`;
  return `<img src="${src}" style="position:absolute;left:0;top:${p.fotoY ?? 0}px;width:1080px;height:1350px;object-fit:cover;transform:scale(${p.fotoEscala || 1});transform-origin:50% 20%;filter:saturate(.92)">
    <div style="position:absolute;left:0;right:0;top:0;height:${H}px;background:linear-gradient(180deg,rgba(8,12,10,0) ${Math.round(ate * 100 - 25)}%,rgba(8,12,10,.86) ${Math.round(ate * 100)}%,#0A0F0C ${Math.min(100, Math.round(ate * 100 + 18))}%);z-index:1"></div>`;
};
const marca = (cor = '#fff') => `<div style="display:flex;align-items:center;gap:16px">
    <span style="width:78px;height:78px;border-radius:20px;background:linear-gradient(150deg,${COR.claro},${COR.medio});display:flex;align-items:center;justify-content:center;${TITULO};font-size:46px;color:${COR.base}">CG</span>
    <span style="${TEXTO};font-size:34px;font-weight:700;line-height:1;color:${cor}">constitucional<br><span style="color:${COR.claro}">gabaritado</span></span></div>`;
const arroba = (cor, baixo) => `<div style="position:absolute;left:0;right:0;bottom:${baixo}px;text-align:center;${TEXTO};font-size:24px;font-weight:600;letter-spacing:.08em;color:${cor};z-index:20">${PERFIL}</div>`;

const LAYOUTS = {
  // Ref. "Como criar um produto digital lucrativo do zero": foto no alto, título empilhado com uma linha em
  // degradê verde, acento manuscrito e linha de apoio.
  manchete(p, c, H, story) {
    const t = lista(p.linhas);
    return `<div style="position:absolute;inset:0;background:#15301F"></div>${fotoTopo(p, c, H, story ? .62 : .55)}
      <div data-area style="position:absolute;left:60px;right:60px;bottom:${story ? 330 : 110}px;display:flex;flex-direction:column;align-items:center;text-align:center;z-index:4">
        ${t.map((l, i) => i === p.destaque ? `<div style="${TITULO};font-size:${p.td || 190}px;line-height:.86;background:linear-gradient(180deg,#EEF3D8,${COR.claro} 50%,${COR.medio});-webkit-background-clip:text;background-clip:text;color:transparent">${esc(l)}</div>`
          : `<div style="${TITULO};font-size:${p.ts || 104}px;line-height:.92;color:#fff">${esc(l)}</div>`).join('')}
        ${p.acento ? `<div style="align-self:flex-end;margin:-4px 30px 0 0;font-family:'Caveat',cursive;font-weight:700;font-size:66px;line-height:1;color:#fff;transform:rotate(-6deg)">${esc(p.acento)}</div>` : ''}
        ${p.sub ? `<div style="${TEXTO};font-size:34px;font-weight:500;line-height:1.3;color:#E9F0D2;margin-top:18px;max-width:880px">${rico(p.sub, COR.claro)}</div>` : ''}
      </div>${p.semArroba ? '' : arroba('rgba(221,235,168,.85)', story ? 230 : 44)}${textura()}`;
  },
  // Resultado / aviso (tela única), com elementos do insta pessoal adaptados à paleta do perfil: título condensado
  // gigante com [[faixa]] verde reta, carimbo de borda dupla, anéis cortados nos cantos, cartão branco com ícone de
  // link e caixa de comentário. Tudo opcional e centralizado na altura. Campos: kicker, titulo (linhas; [[faixa]],
  // {{verde-claro}}), ts, carimbo (linhas), carimboPos [right, top], tc, aviso {titulo, texto}, ta, texto,
  // comentario (texto da caixa de comentário).
  resultado(p, c, H, story) {
    const faixa = l => esc(l).replace(/\[\[(.+?)\]\]/g, `<span style="background:${COR.verde};color:#fff;padding:0 18px;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`)
      .replace(/\{\{(.+?)\}\}/g, `<span style="color:${COR.claro}">$1</span>`).replace(/\*\*(.+?)\*\*/g, '<b style="font-weight:800">$1</b>');
    const anel = (css, d, b) => `<div style="position:absolute;${css};width:${d}px;height:${d}px;border:${b}px solid ${COR.verde};border-radius:50%;opacity:.55;z-index:1"></div>`;
    const a = p.aviso;
    const link = `<svg viewBox="0 0 24 24" width="58" height="58" fill="none" stroke="${COR.verde}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>`;
    const balao = `<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="${COR.base}" stroke-width="2.2" stroke-linejoin="round"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.5-4.6A8.4 8.4 0 1 1 20.5 11.6z"/></svg>`;
    const cartao = a ? `<div style="background:#fff;border-left:16px solid ${COR.verde};box-shadow:0 30px 60px rgba(0,0,0,.35);padding:34px 40px;display:flex;align-items:center;gap:30px;transform:rotate(-1.5deg);margin-top:20px">
        <div style="flex:1"><div style="${TITULO};font-size:${p.ta || 76}px;line-height:1;color:${COR.base}">${faixa(a.titulo)}</div>
        ${a.texto ? `<div style="${TEXTO};font-size:32px;font-weight:600;color:${CG.cinza};margin-top:10px">${rico(a.texto, COR.verde)}</div>` : ''}</div>
        <div style="flex:none;width:120px;height:120px;border:6px solid ${COR.verde};display:flex;align-items:center;justify-content:center">${link}</div></div>` : '';
    const comentario = p.comentario ? `<div style="background:#fff;box-shadow:0 30px 60px rgba(0,0,0,.35);padding:28px 34px;display:flex;align-items:center;gap:24px;margin-top:20px;transform:rotate(-1.5deg)">
        ${balao}<span style="flex:1;${TEXTO};font-size:34px;font-weight:500;color:#7C877F">${esc(p.comentario)}</span>
        <span style="${TEXTO};font-size:30px;font-weight:700;color:${COR.verde}">Publicar</span></div>` : '';
    return `<div style="position:absolute;inset:0;background:${ESCURO}"></div>
      <div style="position:absolute;inset:0;background:${GRADE};z-index:0"></div>
      ${anel('right:-230px;top:-230px', 460, 70)}${anel(`left:-300px;top:${story ? 1300 : 920}px`, 420, 60)}
      <div style="position:absolute;left:90px;right:90px;top:${story ? 290 : 90}px;bottom:${story ? 330 : 130}px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:4">
        ${p.kicker ? `<div style="${TEXTO};font-size:28px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.claro}">${esc(p.kicker)}</div>` : ''}
        <h1 style="margin:0;${TITULO};font-size:${p.ts || 150}px;line-height:${p.lh || 1.14};color:#fff">${lista(p.titulo).map(faixa).join('<br>')}</h1>
        ${p.texto ? `<div style="${TEXTO};font-size:${p.tt || 40}px;font-weight:500;line-height:1.3;color:#fff;max-width:880px">${rico(p.texto, COR.claro)}</div>` : ''}
        ${cartao}${comentario}</div>
      ${p.carimbo ? `<div style="position:absolute;right:${(p.carimboPos || [70, 300])[0]}px;top:${(p.carimboPos || [70, 300])[1]}px;transform:rotate(-12deg);border:8px solid ${COR.claro};outline:3px solid ${COR.claro};outline-offset:7px;padding:10px 24px 6px;${TITULO};font-size:${p.tc || 64}px;line-height:.95;color:${COR.claro};text-align:center;background:rgba(21,48,31,.55);z-index:5">${lista(p.carimbo).map(esc).join('<br>')}</div>` : ''}
      ${arroba('rgba(221,235,168,.85)', story ? 230 : 44)}${textura(.4)}`;
  },
  // Ref. "Rápido antes que saia do ar": etiquetas do texto nativo do story (máquina de escrever), brancas e a
  // última em verde, sobre a foto.
  etiquetas(p, c, H, story) {
    const src = foto(c, p.foto);
    const fundo = src ? `<img src="${src}" style="position:absolute;left:0;top:0;width:1080px;height:${H}px;object-fit:cover;object-position:${esc(p.fotoPos || 'center top')}"><div style="position:absolute;inset:0;background:rgba(8,12,10,.28)"></div>` : `<div style="position:absolute;inset:0;background:${ESCURO}"></div>`;
    const blocos = lista(p.etiquetas).map((b, i, arr) => {
      const ultimo = i === arr.length - 1;
      return `<div style="display:flex;flex-direction:column;align-items:center">${lista(b).map(l => `<span style="display:inline-block;background:${ultimo ? COR.medio : '#fff'};color:${ultimo ? '#fff' : '#000'};font-family:'Courier Prime','Noto Color Emoji',monospace;font-weight:700;font-size:${p.tl || 44}px;line-height:1.18;padding:4px 16px;border-radius:6px;text-align:center">${esc(l)}</span>`).join('')}</div>`;
    }).join('');
    return `${fundo}<div data-area style="position:absolute;left:60px;right:60px;top:${p.etqTopo ?? (story ? 620 : 470)}px;bottom:${story ? 360 : 90}px;display:flex;flex-direction:column;justify-content:${p.etqJust || 'center'};align-items:center;gap:${story ? 40 : 26}px;z-index:4">${blocos}</div>`;
  },
  // Ref. nota do iPhone: barra de ícones, frase grande com o fim em verde e o fecho.
  nota(p, c, H, story) {
    const tr = 'stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"';
    const bola = (svg, bg = '#fff') => `<span style="width:76px;height:76px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.06)">${svg}</span>`;
    const topo = story ? 300 : 110;
    return `<div style="position:absolute;inset:0;background:#F2F2F7"></div>
      <div style="position:absolute;left:70px;right:70px;top:${topo}px;display:flex;justify-content:space-between;align-items:center;z-index:3">
        ${bola(`<svg width="30" height="30" viewBox="0 0 30 30"><path d="M19 5 9 15l10 10" ${tr}/></svg>`)}
        <div style="display:flex;gap:16px;align-items:center">
          <div style="display:flex;gap:6px;background:#fff;border-radius:40px;padding:0 10px;box-shadow:0 2px 8px rgba(0,0,0,.06)">
            ${['<path d="M10 8 5 13l5 5M5 13h13a7 7 0 0 1 0 14h-3" ' + tr + '/>', '<path d="M15 4v15M9 10l6-6 6 6M7 15v10h16V15" ' + tr + '/>', '<circle cx="7" cy="15" r="2" fill="#111"/><circle cx="15" cy="15" r="2" fill="#111"/><circle cx="23" cy="15" r="2" fill="#111"/>'].map(d => `<span style="width:72px;height:76px;display:flex;align-items:center;justify-content:center"><svg width="30" height="30" viewBox="0 0 30 30">${d}</svg></span>`).join('')}
          </div>
          ${bola(`<svg width="34" height="34" viewBox="0 0 30 30"><path d="M7 15.5 12.5 21 23 9" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`, COR.medio)}
        </div>
      </div>
      <div data-area style="position:absolute;left:80px;right:80px;top:${topo + 150}px;bottom:${story ? 520 : 260}px;display:flex;flex-direction:column;justify-content:center;gap:40px;z-index:3">
        <div style="${IOS};font-size:${p.tf || (story ? 88 : 80)}px;font-weight:800;line-height:1.13;letter-spacing:-.025em;color:#111">${rico(p.frase, COR.medio)}</div>
        ${p.fecho ? `<div style="${IOS};font-size:${story ? 56 : 52}px;font-weight:400;color:#111;letter-spacing:-.01em">${rico(p.fecho, COR.medio)}</div>` : ''}
      </div>
      <div style="position:absolute;left:80px;right:80px;bottom:${story ? 330 : 90}px;height:96px;background:#fff;border-radius:48px;display:flex;justify-content:space-around;align-items:center;box-shadow:0 2px 10px rgba(0,0,0,.05);z-index:3">
        <span style="${IOS};font-size:34px;color:#111">Aa</span>
        <svg width="40" height="40" viewBox="0 0 30 30"><circle cx="6" cy="9" r="2.4" ${tr}/><circle cx="6" cy="21" r="2.4" ${tr}/><path d="M12 9h13M12 21h13" ${tr}/></svg>
        <svg width="40" height="40" viewBox="0 0 30 30"><rect x="4" y="6" width="22" height="18" rx="3" ${tr}/><path d="M4 12h22M4 18h22M12 6v18" ${tr}/></svg>
        <svg width="40" height="40" viewBox="0 0 30 30"><path d="M20 9 11 18a3 3 0 0 0 4 4l9-9a5 5 0 0 0-7-7l-9 9a7 7 0 0 0 10 10l7-7" ${tr}/></svg>
        <svg width="40" height="40" viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" ${tr}/><path d="M11 20l4-10 4 10M12.5 16.5h5" ${tr}/></svg>
      </div>`;
  },
  // Ref. tweet: avatar (foto do autor recortada no rosto), nome com selo, @, frase com destaque e fecho.
  tweet(p, c, H, story) {
    const src = foto(c, p.avatar);
    const av = src ? `<img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:${esc(p.avatarPos || '50% 18%')};transform:scale(${p.avatarZoom || 2.2});transform-origin:${esc(p.avatarPos || '50% 18%')}">`
      : `<div style="width:100%;height:100%;background:${COR.verde};display:flex;align-items:center;justify-content:center;${TITULO};font-size:50px;color:${COR.claro}">CG</div>`;
    return `<div style="position:absolute;inset:0;background:#fff"></div>
      <div data-area style="position:absolute;left:80px;right:80px;top:${story ? 300 : 110}px;bottom:${story ? 360 : 110}px;display:flex;flex-direction:column;justify-content:center;gap:52px;z-index:3">
        <div style="display:flex;align-items:center;gap:22px">
          <div style="width:112px;height:112px;border-radius:50%;overflow:hidden;flex:none">${av}</div>
          <div style="flex:1;${IOS}"><div style="display:flex;align-items:center;gap:10px;font-size:38px;font-weight:700;color:#111">${esc(p.nome || 'Líbero Filho')}
            <svg width="36" height="36" viewBox="0 0 24 24"><path d="M12 1.5l2.6 1.9 3.2-.2 1 3 2.7 1.8-1 3.1 1 3-2.7 1.9-1 3-3.2-.2L12 22.5l-2.6-1.9-3.2.2-1-3-2.7-1.9 1-3-1-3.1L5.2 6.2l1-3 3.2.2z" fill="${COR.medio}"/><path d="M7.8 12.2l2.8 2.8 5.6-5.8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            ${p.semArroba ? '' : `<div style="font-size:32px;color:#6B6B70;margin-top:2px">${esc(p.arroba || PERFIL)}</div>`}</div>
          <span style="font-size:44px;color:#6B6B70;letter-spacing:2px;align-self:flex-start">•••</span>
        </div>
        <div style="${IOS};font-size:${p.tf || (story ? 84 : 76)}px;font-weight:800;line-height:1.12;letter-spacing:-.03em;color:#111">${rico(p.frase, COR.medio)}</div>
        ${p.fecho ? `<div style="${IOS};font-size:52px;font-weight:400;color:#111;letter-spacing:-.01em">${rico(p.fecho, COR.medio)}</div>` : ''}
      </div>`;
  },
  // Ref. "Inscrições abertas": foto à esquerda, marca e chamada gigante à direita, caixa com o preço, linha de
  // apoio e o painel de ação na base.
  oferta(p, c, H, story) {
    const src = foto(c, p.foto);
    const painel = story ? 380 : 250;
    return `<div style="position:absolute;inset:0;background:${ESCURO}"></div>
      ${src ? `<img src="${src}" style="position:absolute;left:${story ? -300 : -330}px;top:${story ? 330 : 120}px;width:${story ? 1000 : 900}px;height:${story ? 1250 : 1125}px;object-fit:cover;z-index:1;-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent 82%),linear-gradient(180deg,#000 70%,transparent 95%);-webkit-mask-composite:source-in;mask-composite:intersect">` : ''}
      <div data-area style="position:absolute;left:${story ? 400 : 430}px;right:60px;top:${story ? 290 : 90}px;display:flex;flex-direction:column;align-items:flex-start;gap:${story ? 26 : 18}px;z-index:4">
        ${marca()}
        <div style="${TITULO};font-size:${p.ts || (story ? 190 : 170)}px;line-height:.86;color:#fff;margin-top:12px">${lista(p.linhas).map(l => rico(l, COR.claro)).join('<br>')}</div>
        ${p.caixa ? `<div style="border:4px solid ${COR.claro};border-radius:14px;padding:8px 20px 4px;${TITULO};font-size:${story ? 66 : 58}px;line-height:1;color:${COR.claro}">${rico(p.caixa, '#fff')}</div>` : ''}
        ${p.sub ? `<div style="${TEXTO};font-size:30px;font-style:italic;font-weight:500;color:#E9F0D2">${esc(p.sub)}</div>` : ''}
        ${p.prova ? `<div style="${TITULO};font-size:${story ? 60 : 50}px;line-height:1;color:#fff;margin-top:${story ? 30 : 12}px">${lista(p.prova).map(l => rico(l, COR.claro)).join('<br>')}</div>` : ''}
      </div>
      <div style="position:absolute;left:${story ? 120 : 70}px;right:${story ? 120 : 70}px;bottom:0;height:${painel}px;background:linear-gradient(160deg,${COR.claro},${COR.medio});border-radius:40px 40px 0 0;padding:${story ? 60 : 44}px 56px;z-index:5;${TEXTO};font-size:${story ? 46 : 40}px;font-weight:700;line-height:1.2;color:${COR.base};text-align:center">${rico(p.acao || 'Toque em “Saiba mais” e garanta sua vaga.', '#fff')}</div>
      ${textura(.3)}`;
  },
  // Venda de produto: marca, chamada, mockup do produto sem fundo (PNG em fotos/, inteiro), preço e botão.
  produto(p, c, H, story) {
    const src = foto(c, p.foto);
    return `<div style="position:absolute;inset:0;background:${ESCURO}"></div><div style="position:absolute;inset:0;background:${GRADE}"></div>
      <div data-area style="position:absolute;left:70px;right:70px;top:${story ? 290 : 80}px;bottom:${story ? 340 : 70}px;display:flex;flex-direction:column;gap:${story ? 24 : 16}px;z-index:4">
        ${marca()}
        ${p.kicker ? `<div style="${TEXTO};font-size:26px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${COR.claro};margin-top:${story ? 30 : 18}px">${esc(p.kicker)}</div>` : ''}
        <div style="${TITULO};font-size:${p.ts || (story ? 170 : 150)}px;line-height:.86;color:#fff">${lista(p.linhas).map(l => rico(l, COR.claro)).join('<br>')}</div>
        ${p.sub ? `<div style="${TEXTO};font-size:${story ? 34 : 30}px;font-weight:500;line-height:1.3;color:#E9F0D2">${rico(p.sub, COR.claro)}</div>` : ''}
        <div style="flex:1 1 0;min-height:0;position:relative;margin:0 -40px">${src ? `<img src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain">` : ''}</div>
        <div style="flex:none;display:flex;align-items:center;justify-content:space-between;gap:20px;padding-bottom:14px">
          <div>${p.precoDe ? `<div style="${TEXTO};font-size:26px;font-weight:600;color:#E9F0D2">${rico(p.precoDe, COR.claro)}</div>` : ''}
            <div style="${TITULO};font-size:${story ? 110 : 100}px;line-height:1.05;white-space:nowrap;color:${COR.claro}">${rico(p.preco || '', '#fff')}</div></div>
          <span style="background:${COR.claro};color:${COR.base};${TEXTO};font-size:${story ? 36 : 32}px;font-weight:800;border-radius:44px 44px 44px 0;padding:20px 36px;white-space:nowrap">${esc(p.botao || 'Quero o meu')}</span>
        </div>
      </div>${textura(.3)}`;
  },
  // Lista de benefícios (✅) com título, preço e botão; foto opcional no canto.
  lista(p, c, H, story) {
    const src = foto(c, p.foto);
    const itens = lista(p.itens);
    return `<div style="position:absolute;inset:0;background:#15301F"></div><div style="position:absolute;inset:0;background:${GRADE}"></div>
      ${src ? `<img src="${src}" style="position:absolute;right:${story ? -170 : -60}px;top:${story ? 250 : 0}px;width:${story ? 640 : 560}px;height:${story ? 800 : 700}px;object-fit:cover;z-index:1;-webkit-mask-image:linear-gradient(270deg,#000 35%,transparent 80%),linear-gradient(180deg,#000 50%,transparent 88%);-webkit-mask-composite:source-in;mask-composite:intersect">` : ''}
      <div data-area style="position:absolute;left:70px;right:70px;top:${story ? 290 : 80}px;bottom:${story ? 340 : 70}px;display:flex;flex-direction:column;gap:${story ? 24 : 16}px;z-index:4">
        <div style="${TEXTO};font-size:26px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:${COR.claro}">${esc(p.kicker || 'Vagas abertas')}</div>
        <div style="${TITULO};font-size:${p.ts || (story ? 150 : 128)}px;line-height:.86;color:#fff">${lista(p.linhas).map(l => rico(l, COR.claro)).join('<br>')}</div>
        <div style="display:flex;flex-direction:column;gap:${story ? 14 : 8}px;margin-top:${story ? 30 : 10}px;max-width:${src && !story ? 660 : 940}px">
          ${itens.map(it => `<div style="display:flex;gap:16px;align-items:center;background:rgba(47,61,58,.82);border:1px solid rgba(221,235,168,.18);border-radius:16px;padding:${story ? '16px 22px' : '10px 18px'}">
            <span style="flex:none;width:${story ? 40 : 34}px;height:${story ? 40 : 34}px;border-radius:10px;background:${COR.medio};color:#fff;display:flex;align-items:center;justify-content:center;font-size:${story ? 26 : 22}px;font-weight:800">✓</span>
            <span style="${TEXTO};font-size:${p.ti || (story ? 32 : 28)}px;font-weight:500;line-height:1.2;color:#fff">${rico(it, COR.claro)}</span></div>`).join('')}
        </div>
        <div style="margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:20px">
          ${p.preco ? `<div style="${TITULO};font-size:${story ? 60 : 56}px;line-height:1;white-space:nowrap;color:#fff">${rico(p.preco, COR.claro)}</div>` : ''}
          <span style="background:${COR.claro};color:${COR.base};${TEXTO};font-size:${story ? 34 : 30}px;font-weight:800;border-radius:44px 44px 44px 0;padding:18px 34px;white-space:nowrap">${esc(p.botao || 'Quero minha vaga')}</span>
        </div>
      </div>${textura(.3)}`;
  },
};

// Post de dados/informação da OAB (o que caiu, o que mais cai, ranking de peças), no mesmo fundo do "resultado":
// kicker, titulo (linhas; [[faixa verde]], {{verde-claro}}), ts, e um dos blocos (ou os dois):
//   barras: [{rotulo, valor, texto, nota, destaque}] barras horizontais proporcionais ao maior valor
//   itens: ["**Rótulo:** texto", …] cartões numerados (numeros: false tira os números), ti (px do texto)
// rodape: nota pequena (fonte, recorte); carimbo/carimboPos/tc como no "resultado".
LAYOUTS.dados = (p, c, H, story) => {
  const faixa = l => esc(l).replace(/\[\[(.+?)\]\]/g, `<span style="background:${COR.verde};color:#fff;padding:0 18px;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`)
    .replace(/\{\{(.+?)\}\}/g, `<span style="color:${COR.claro}">$1</span>`);
  const anel = (css, d, b) => `<div style="position:absolute;${css};width:${d}px;height:${d}px;border:${b}px solid ${COR.verde};border-radius:50%;opacity:.55;z-index:1"></div>`;
  const barras = lista(p.barras), max = Math.max(...barras.map(b => b.valor), 1);
  const blocoBarras = barras.length ? `<div style="display:flex;flex-direction:column;gap:${p.gb ?? 14}px;margin-top:14px">${barras.map(b => `
      <div style="display:grid;grid-template-columns:${p.lr || 300}px 1fr;align-items:center;gap:20px">
        <div style="${TEXTO};font-size:${p.tr || 30}px;font-weight:700;line-height:1.05;color:${b.destaque ? COR.claro : '#fff'};text-align:right">${rico(b.rotulo, COR.claro)}${b.nota ? `<div style="font-size:19px;font-weight:500;color:rgba(236,237,227,.7);margin-top:4px">${esc(b.nota)}</div>` : ''}</div>
        <div style="display:flex;align-items:center;gap:16px"><div style="height:${p.ab || 56}px;width:${Math.max(4, Math.round(b.valor / max * 100))}%;max-width:calc(100% - 110px);background:${b.destaque ? COR.claro : COR.verde};box-shadow:0 10px 24px rgba(0,0,0,.25)"></div>
          <span style="${TITULO};font-size:${p.tv || 60}px;line-height:1;color:${b.destaque ? COR.claro : '#fff'};white-space:nowrap">${esc(b.texto ?? b.valor)}</span></div></div>`).join('')}</div>` : '';
  const itens = lista(p.itens);
  const blocoItens = itens.length ? `<div style="display:flex;flex-direction:column;gap:${p.gi ?? 14}px;margin-top:14px">${itens.map((it, i) => `
      <div style="display:flex;align-items:center;gap:24px;background:#fff;border-left:14px solid ${COR.verde};padding:${p.pi || '20px 28px'};box-shadow:0 18px 36px rgba(0,0,0,.3)">
        ${p.numeros === false ? '' : `<span style="flex:none;${TITULO};font-size:${p.tn || 64}px;line-height:.9;color:${COR.verde};min-width:44px">${String(i + 1).padStart(2, '0')}</span>`}
        <span style="${TEXTO};font-size:${p.ti || 30}px;font-weight:500;line-height:1.22;color:${COR.base}">${rico(it, COR.verde)}</span></div>`).join('')}</div>` : '';
  return `<div style="position:absolute;inset:0;background:${ESCURO}"></div>
    <div style="position:absolute;inset:0;background:${GRADE};z-index:0"></div>
    ${anel('right:-230px;top:-230px', 460, 70)}${anel(`left:-300px;top:${story ? 1400 : 1040}px`, 420, 60)}
    <div data-area style="position:absolute;left:80px;right:80px;top:${story ? 290 : 80}px;bottom:${story ? 330 : 110}px;display:flex;flex-direction:column;justify-content:center;gap:22px;z-index:4">
      ${p.kicker ? `<div style="${TEXTO};font-size:26px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.claro}">${esc(p.kicker)}</div>` : ''}
      <h1 style="margin:0 0 10px;${TITULO};font-size:${p.ts || 130}px;line-height:${p.lh || 1.12};color:#fff">${lista(p.titulo).map(faixa).join('<br>')}</h1>
      ${blocoBarras}${blocoItens}
      ${p.rodape ? `<div style="${TEXTO};font-size:22px;font-weight:500;line-height:1.35;color:rgba(236,237,227,.72);margin-top:8px">${rico(p.rodape, COR.claro)}</div>` : ''}
    </div>
    ${p.carimbo ? `<div style="position:absolute;right:${(p.carimboPos || [70, 300])[0]}px;top:${(p.carimboPos || [70, 300])[1]}px;transform:rotate(-12deg);border:8px solid ${COR.claro};outline:3px solid ${COR.claro};outline-offset:7px;padding:10px 24px 6px;${TITULO};font-size:${p.tc || 64}px;line-height:.95;color:${COR.claro};text-align:center;background:rgba(21,48,31,.55);z-index:5">${lista(p.carimbo).map(esc).join('<br>')}</div>` : ''}
    ${arroba('rgba(221,235,168,.85)', story ? 230 : 44)}${textura(.4)}`;
};

// Dúvida de aluno: a pergunta num balão de mensagem, o professor recortado num lado e, no outro, o selo da
// resposta (NÃO, SIM, CALMA…) gigante com a explicação. Campos: pergunta, selo, resposta, foto (recorte PNG),
// lado ("esquerda" | "direita", onde fica a foto), fundo ("escuro" | "verde" | "gelo" | "medio"), tp (px da pergunta).
const FUNDOS_DUVIDA = {
  escuro: { bg: `${GRADE},${ESCURO}`, balao: '#fff', tBalao: COR.base, selo: COR.claro, txt: '#ECEDE3', chip: COR.claro, tChip: COR.base, arroba: 'rgba(221,235,168,.85)' },
  verde: { bg: `linear-gradient(160deg,#DDEBA8 0%,${COR.claro} 60%,#C9DC8A 100%)`, balao: COR.base, tBalao: '#fff', selo: COR.base, txt: COR.texto, chip: COR.base, tChip: COR.claro, arroba: 'rgba(28,31,30,.7)' },
  gelo: { bg: `radial-gradient(rgba(59,76,73,.10) 2px,transparent 2px) 0 0/30px 30px,${COR.gelo}`, balao: COR.verde, tBalao: '#fff', selo: COR.medio, txt: COR.texto, chip: COR.medio, tChip: '#fff', arroba: 'rgba(59,76,73,.75)' },
  medio: { bg: `linear-gradient(165deg,${COR.medio} 0%,${COR.verde} 100%)`, balao: '#fff', tBalao: COR.base, selo: '#fff', txt: '#EEF3D8', chip: '#fff', tChip: COR.verde, arroba: 'rgba(255,255,255,.8)' },
};
LAYOUTS.duvida = (p, c, H, story) => {
  const f = FUNDOS_DUVIDA[p.fundo] || FUNDOS_DUVIDA.escuro, dir = p.lado !== 'esquerda', src = foto(c, p.foto);
  const topo = story ? 300 : 90;
  return `<div style="position:absolute;inset:0;background:${f.bg}"></div>
    <div style="position:absolute;left:60px;right:60px;top:${topo}px;display:flex;align-items:center;justify-content:space-between;z-index:5">
      <span style="background:${f.chip};color:${f.tChip};${TEXTO};font-size:26px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:10px 22px;border-radius:999px">${esc(p.kicker || 'Dúvida de aluno · OAB 47')}</span>
      <span style="${TEXTO};font-size:24px;font-weight:700;letter-spacing:.04em;color:${f.arroba}">${p.semArroba ? '' : PERFIL}</span></div>
    <div style="position:absolute;left:60px;right:60px;top:${topo + 100}px;z-index:5">
      <div style="position:relative;background:${f.balao};border-radius:46px;padding:44px 52px 48px;box-shadow:0 24px 50px rgba(0,0,0,.22)">
        <div style="${TITULO};font-size:${p.tp || 100}px;line-height:.98;color:${f.tBalao}">${rico(p.pergunta, f.balao === '#fff' ? COR.medio : COR.claro)}</div>
        <span style="position:absolute;${dir ? 'left:90px' : 'right:90px'};bottom:-34px;width:0;height:0;border-left:30px solid transparent;border-right:30px solid transparent;border-top:38px solid ${f.balao}"></span>
      </div></div>
    ${src ? `<img src="${src}" style="position:absolute;bottom:0;${dir ? 'right:0' : 'left:0'};height:${p.fotoH || (story ? 980 : 720)}px;max-width:560px;object-fit:contain;object-position:bottom;filter:drop-shadow(0 20px 40px rgba(0,0,0,.35));z-index:3">` : ''}
    <div data-area style="position:absolute;${dir ? 'left:60px' : 'right:60px'};width:${p.largura || 560}px;bottom:${story ? 380 : 120}px;display:flex;flex-direction:column;gap:14px;z-index:6;${dir ? '' : 'text-align:right;align-items:flex-end'}">
      <div style="${TITULO};font-size:${p.ts || 170}px;line-height:.82;color:${f.selo}">${esc(p.selo)}</div>
      <div style="${TEXTO};font-size:${p.tr || 38}px;font-weight:600;line-height:1.3;color:${f.txt}">${rico(p.resposta, f.selo)}</div>
    </div>${textura(.25)}`;
};

// Dúvida de aluno sem foto, nos fundos dos carrosséis: "caderno" (papel pautado com margem verde e marca-texto),
// "noturno" (quase preto com moldura fina verde-clara) e "documento" (grade escura e folha inclinada com carimbo).
// Campos: pergunta ({{marca-texto}}), selo, resposta, marca (texto gigante translúcido), tp, ts.
LAYOUTS.duvidaSimples = (p, c, H, story) => {
  const topo = story ? 300 : 110, tipo = p.fundo || 'caderno';
  const chip = (bg, cor) => `<span style="align-self:flex-start;background:${bg};color:${cor};${TEXTO};font-size:26px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:10px 22px;border-radius:999px">${esc(p.kicker || 'Dúvida de aluno · OAB 47')}</span>`;
  const marcaTxt = (cor, fundo) => esc(p.pergunta).replace(/\{\{(.+?)\}\}/g, `<span style="background:${fundo};color:${cor};padding:0 10px;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`);
  const marca = cor => p.marca ? `<div style="position:absolute;right:-20px;bottom:${story ? 260 : 60}px;${TITULO};font-size:${p.tm || 420}px;line-height:.8;color:${cor};white-space:nowrap;z-index:1">${esc(p.marca)}</div>` : '';
  const assinatura = cor => `<div style="position:absolute;left:0;right:0;bottom:${story ? 230 : 44}px;text-align:center;${TEXTO};font-size:24px;font-weight:600;letter-spacing:.06em;color:${cor};z-index:6">${p.semArroba ? '' : PERFIL}</div>`;
  if (tipo === 'documento') {
    return `<div style="position:absolute;inset:0;background:${GRADE},${ESCURO}"></div>
      <div style="position:absolute;left:70px;right:70px;top:${topo}px;display:flex;flex-direction:column;gap:30px;z-index:4">${chip(COR.claro, COR.base)}
        <div style="${TITULO};font-size:${p.tp || 104}px;line-height:.95;color:#fff">${marcaTxt(COR.base, COR.claro)}</div></div>
      <div data-area style="position:absolute;left:90px;right:90px;bottom:${story ? 460 : 230}px;transform:rotate(-2.5deg);background:#fbfaf6;border-radius:14px;padding:46px 52px 52px;box-shadow:0 30px 60px rgba(0,0,0,.45);z-index:4">
        <div style="${TEXTO};font-size:22px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${COR.medio};border-bottom:2px solid #e2e6e3;padding-bottom:14px;margin-bottom:22px">${esc(p.rotuloDoc || 'Resposta do professor')}</div>
        <div style="${TEXTO};font-size:${p.tr || 40}px;font-weight:600;line-height:1.35;color:${COR.texto}">${rico(p.resposta, COR.medio)}</div>
        <div style="position:absolute;right:30px;top:-70px;transform:rotate(9deg);border:8px solid #d64545;color:#d64545;${TITULO};font-size:${p.ts || 74}px;line-height:1;padding:12px 24px 4px;border-radius:12px;background:rgba(251,250,246,.95)">${esc(p.selo)}</div>
      </div>${assinatura('rgba(221,235,168,.85)')}${textura(.22)}`;
  }
  if (tipo === 'noturno') {
    return `<div style="position:absolute;inset:0;background:#171a19"></div>
      <div style="position:absolute;inset:34px;border:2px solid rgba(221,235,168,.45);border-radius:6px"></div>${marca('rgba(221,235,168,.08)')}
      <div data-area style="position:absolute;left:96px;right:96px;top:${topo + 30}px;bottom:${story ? 360 : 140}px;display:flex;flex-direction:column;gap:34px;z-index:4">${chip(COR.claro, COR.base)}
        <div style="${TITULO};font-size:${p.tp || 112}px;line-height:.95;color:#fff">${marcaTxt(COR.base, COR.claro)}</div>
        <div style="width:110px;height:8px;background:${COR.claro};border-radius:4px"></div>
        <div style="margin-top:auto"><div style="${TITULO};font-size:${p.ts || 190}px;line-height:.82;color:${COR.claro}">${esc(p.selo)}</div>
        <div style="${TEXTO};font-size:${p.tr || 42}px;font-weight:600;line-height:1.3;color:#ECEDE3;margin-top:18px">${rico(p.resposta, COR.claro)}</div></div>
      </div>${assinatura('rgba(221,235,168,.8)')}${textura(.25)}`;
  }
  // caderno
  return `<div style="position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0 62px,rgba(59,76,73,.16) 62px 64px),${COR.gelo}"></div>
    <div style="position:absolute;left:96px;top:0;bottom:0;width:3px;background:rgba(63,154,77,.6)"></div>${marca('rgba(59,76,73,.07)')}
    <div data-area style="position:absolute;left:140px;right:80px;top:${topo + 20}px;bottom:${story ? 360 : 140}px;display:flex;flex-direction:column;gap:34px;z-index:4">${chip(COR.verde, '#fff')}
      <div style="${TITULO};font-size:${p.tp || 112}px;line-height:1.02;color:${COR.base}">${marcaTxt(COR.base, COR.claro)}</div>
      <div style="margin-top:auto;background:${COR.verde};border-radius:28px;padding:40px 46px;box-shadow:0 20px 40px rgba(28,31,30,.18)">
        <div style="${TITULO};font-size:${p.ts || 150}px;line-height:.85;color:${COR.claro}">${esc(p.selo)}</div>
        <div style="${TEXTO};font-size:${p.tr || 40}px;font-weight:600;line-height:1.3;color:#fff;margin-top:14px">${rico(p.resposta, COR.claro)}</div></div>
    </div>${assinatura('rgba(59,76,73,.75)')}${textura(.18)}`;
};

export function renderCriativo(c) {
  const story = c.formato === 'story';
  const H = ALTURA[c.formato] || ALTURA.feed;
  const avisos = [];
  if (!LAYOUTS[c.layout]) avisos.push(`layout "${c.layout}" não existe (${Object.keys(LAYOUTS).join(', ')})`);
  const corpo = (LAYOUTS[c.layout] || LAYOUTS.manchete)(c, c, H, story);
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Antonio:wght@600;700&family=Poppins:ital,wght@0,500;0,600;0,700;0,800;1,500&family=Inter:wght@400;700;800&family=Caveat:wght@700&family=Courier+Prime:wght@700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0}</style></head><body>
<div id="slide-1" style="position:relative;width:${W}px;height:${H}px;overflow:hidden">${corpo}</div></body></html>`;
  return { html, largura: W, altura: H, avisos };
}
