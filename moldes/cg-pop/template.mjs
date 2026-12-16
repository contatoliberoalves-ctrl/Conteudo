// Molde "Constitucional Pop" (@constitucionalgabaritado): Direito Constitucional explicado a partir de uma
// série, um filme ou uma notícia (geralmente de fofoca), com humor. Identidade única do perfil (cg-comum):
// verde-mata, musgo, verde, limonada e papel; Antonio + Poppins; sem pílulas e sem tracinhos decorativos.
// Capas tipográficas (sem imagem da obra, que tem direito autoral) em dois estilos que se revezam:
// "streaming" (tela de plataforma de vídeo: episódio, título, barra de progresso e botão de play) e
// "fofoca" (tabloide: faixa URGENTE, manchete com marca-texto e o "print" da notícia).
// Slides próprios: cena (o que acontece na obra), paralelo (na tela x na Constituição), ficha (personagem
// vira instituto), veredito (seria constitucional? SIM/NÃO); e os comuns de cg-comum (texto, lei, lista,
// pegadinha, cta).
import { COR, TITULO, TEXTO, esc, lista, rico, kicker, par, area, rodape, pagina, tit, TEMAS_LISOS } from '../cg-comum/base.mjs';

const K = { mata: '#15301F', musgo: '#1F4A2E', verde: '#2F7A45', lim: '#DDEBA8', papel: '#F3F2EA', cinza: '#55645A', alerta: '#E2574C' };
const artigo = (a, t) => a ? `<div style="${TEXTO};font-size:26px;font-weight:600;letter-spacing:.02em;color:${t.destaque}">${esc(a)}</div>` : '';
const marca = s => esc(s).replace(/\{\{(.+?)\}\}/g, `<span style="background:${K.lim};color:${K.mata};padding:0 .1em;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`);

// Capa "streaming": tela escura de plataforma de vídeo.
function capaStreaming(s) {
  const l = lista(s.titulo), prog = Math.max(5, Math.min(95, s.progresso ?? 38));
  return `<div style="position:absolute;inset:0;background:radial-gradient(120% 80% at 80% 10%, #1F4A2E 0%, #15301F 55%, #0d1f14 100%)"></div>
    <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 2px, transparent 2px 6px)"></div>
    <div style="position:absolute;left:80px;right:80px;top:76px;display:flex;justify-content:space-between;align-items:center;${TEXTO};font-size:24px;font-weight:600;color:rgba(243,242,234,.75)">
      <span style="${TITULO};font-size:44px;letter-spacing:.04em;color:${K.lim}">CONSTITUCIONAL<span style="color:${K.papel}">FLIX</span></span><span>@constitucionalgabaritado</span></div>
    <div style="position:absolute;left:80px;top:250px;${TEXTO};font-size:28px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${K.lim}">${esc(s.selo || 'Baseado em fatos constitucionais')}</div>
    <div data-fit="capa" data-min="70" style="position:absolute;left:76px;right:80px;top:310px;height:${s.alt || 470}px;${TITULO};font-size:${s.tt || 150}px;line-height:.9;padding-top:.1em;color:${K.papel};overflow:hidden">${l.map((x, i) => i === l.length - 1 && l.length > 1 ? `<span style="color:${K.lim}">${esc(x)}</span>` : esc(x)).join('<br>')}</div>
    <div style="position:absolute;left:80px;right:80px;top:${310 + (s.alt || 470) + 30}px;${TEXTO};font-size:34px;font-weight:500;line-height:1.35;color:rgba(243,242,234,.9)">${marca(s.subtitulo || '')}</div>
    <div style="position:absolute;left:80px;right:80px;bottom:250px;display:flex;gap:14px;align-items:center;${TEXTO};font-size:24px;font-weight:600;color:rgba(243,242,234,.8)">
      <span style="border:2px solid rgba(243,242,234,.6);padding:4px 12px">${esc(s.classificacao || 'L')}</span><span>${esc(s.episodio || 'T1 · EP. 1')}</span><span style="opacity:.5">·</span><span>${esc(s.obra || '')}</span></div>
    <div style="position:absolute;left:80px;right:80px;bottom:200px;height:8px;background:rgba(243,242,234,.22)"><div style="width:${prog}%;height:100%;background:${K.lim}"></div></div>
    <div style="position:absolute;left:80px;bottom:80px;display:flex;gap:18px">
      <span style="display:flex;align-items:center;gap:16px;background:${K.papel};color:${K.mata};${TEXTO};font-size:32px;font-weight:700;padding:18px 34px"><span style="width:0;height:0;border-style:solid;border-width:14px 0 14px 22px;border-color:transparent transparent transparent ${K.mata}"></span>Assistir</span>
      <span style="display:flex;align-items:center;border:2px solid rgba(243,242,234,.7);color:${K.papel};${TEXTO};font-size:30px;font-weight:600;padding:16px 30px">${esc(s.botao2 || 'Arrasta pro lado')}</span></div>`;
}

// Capa "fofoca": tabloide claro com faixa URGENTE e o "print" da notícia.
function capaFofoca(s) {
  const l = lista(s.titulo);
  return `<div style="position:absolute;inset:0;background:${K.papel}"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:150px;background:${K.mata};display:flex;align-items:center;justify-content:space-between;padding:0 80px">
      <span style="${TITULO};font-size:74px;color:${K.lim};letter-spacing:.02em">${esc(s.selo || 'Plantão da fofoca')}</span>
      <span style="background:${K.alerta};color:#fff;${TITULO};font-size:40px;padding:8px 20px 4px;transform:rotate(3deg)">URGENTE</span></div>
    <div style="position:absolute;left:80px;right:80px;top:190px;${TEXTO};font-size:26px;font-weight:600;color:${K.cinza};display:flex;justify-content:space-between"><span>${esc(s.data || '')}</span><span>@constitucionalgabaritado</span></div>
    <div data-fit="capa" data-min="64" style="position:absolute;left:76px;right:80px;top:250px;height:${s.alt || 500}px;${TITULO};font-size:${s.tt || 124}px;line-height:1.08;padding-top:.06em;color:${K.mata};overflow:hidden">${l.map(x => marca(x)).join('<br>')}</div>
    <div style="position:absolute;left:110px;right:110px;bottom:140px;background:#fff;box-shadow:0 22px 40px rgba(21,48,31,.18);transform:rotate(-1.6deg);padding:30px 36px;border-top:10px solid ${K.verde}">
      <div style="${TEXTO};font-size:22px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${K.verde}">${esc(s.fonte || 'O que aconteceu')}</div>
      <div style="${TEXTO};font-size:${s.tp || 32}px;font-weight:500;line-height:1.35;color:${K.mata};margin-top:10px">${marca(s.subtitulo || '')}</div></div>
    <div style="position:absolute;left:0;right:0;bottom:56px;text-align:center;${TEXTO};font-size:26px;font-weight:700;color:${K.verde}">${esc(s.rodape || 'E o que a Constituição diz disso? Arrasta →')}</div>`;
}
// Versões com foto (campo "foto": nome em fotos/ ou "temas/<arquivo>.jpg" de cg-comum; "fotoPos" enquadra).
// Foto livre (Wikimedia Commons, crédito em cg-comum/temas/CREDITOS.md e na legenda), nunca still da obra.
const credito = s => s.credito ? `<div style="position:absolute;right:26px;top:50%;transform:rotate(90deg) translateX(50%);transform-origin:right top;${TEXTO};font-size:16px;color:rgba(255,255,255,.7);z-index:6;white-space:nowrap">${esc(s.credito)}</div>` : '';
function capaStreamingFoto(s, ctx) {
  const l = lista(s.titulo), prog = Math.max(5, Math.min(95, s.progresso ?? 38));
  return `<img src="${ctx.foto(s.foto)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.fotoPos || 'center 30%')};filter:brightness(${s.brilho || 1}) saturate(${s.saturacao || 1})">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(13,31,20,.85) 0%, rgba(13,31,20,.35) 12%, rgba(13,31,20,0) 22%, rgba(13,31,20,0) 34%, rgba(13,31,20,.82) 56%, #0d1f14 78%)"></div>${credito(s)}
    <div style="position:absolute;left:80px;right:80px;top:70px;display:flex;justify-content:space-between;align-items:center;${TEXTO};font-size:24px;font-weight:600;color:rgba(243,242,234,.9);z-index:5">
      <span style="${TITULO};font-size:44px;letter-spacing:.04em;color:${K.lim}">CONSTITUCIONAL<span style="color:${K.papel}">FLIX</span></span><span>@constitucionalgabaritado</span></div>
    <div data-fit="capa" data-min="70" style="position:absolute;left:80px;right:80px;bottom:250px;${TITULO};font-size:${s.tt || 132}px;line-height:1.04;padding-top:.08em;color:${K.papel};max-height:${s.alt || 440}px;overflow:hidden;z-index:5">${l.map((x, i) => i === l.length - 1 && l.length > 1 ? `<span style="color:${K.lim}">${esc(x)}</span>` : esc(x)).join('<br>')}</div>
    <div style="position:absolute;left:80px;right:80px;bottom:120px;display:flex;align-items:center;gap:26px;z-index:5">
      <span style="flex:none;width:92px;height:92px;border-radius:50%;background:${K.papel};display:grid;place-items:center"><span style="margin-left:8px;width:0;height:0;border-style:solid;border-width:20px 0 20px 32px;border-color:transparent transparent transparent ${K.mata}"></span></span>
      <span style="flex:1;display:flex;flex-direction:column;gap:14px"><span style="${TEXTO};font-size:26px;font-weight:600;color:rgba(243,242,234,.9)">${esc(s.obra || '')}<span style="opacity:.55"> · ${esc(s.episodio || '')}</span></span>
      <span style="display:block;height:8px;background:rgba(243,242,234,.22)"><span style="display:block;width:${prog}%;height:100%;background:${K.lim}"></span></span></span></div>`;
}
function capaFofocaFoto(s, ctx) {
  const l = lista(s.titulo);
  return `<img src="${ctx.foto(s.foto)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.fotoPos || 'center 20%')}">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(13,31,20,.75) 0%, rgba(13,31,20,0) 15%, rgba(13,31,20,0) 42%, rgba(13,31,20,.78) 60%, #0d1f14 80%)"></div>${credito(s)}
    <div style="position:absolute;left:0;top:64px;background:${K.lim};padding:14px 40px 8px 70px;${TITULO};font-size:56px;line-height:1;color:${K.mata};z-index:5">${esc(s.selo || 'Plantão da fofoca')}</div>
    <div style="position:absolute;right:70px;top:70px;${TEXTO};font-size:24px;font-weight:600;color:rgba(243,242,234,.9);z-index:5">@constitucionalgabaritado</div>
    <div style="position:absolute;left:80px;right:80px;bottom:110px;display:flex;flex-direction:column;gap:26px;z-index:5">
      <div style="display:flex;align-items:center;gap:20px"><span style="background:${K.alerta};color:#fff;${TITULO};font-size:44px;line-height:1;padding:10px 22px 4px;transform:rotate(-3deg)">URGENTE</span><span style="${TEXTO};font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${K.lim}">${esc(s.data || '')}</span></div>
      <div data-fit="capa" data-min="64" style="${TITULO};font-size:${s.tt || 124}px;line-height:1.18;padding-top:.04em;color:${K.papel};max-height:${s.alt || 440}px;overflow:hidden">${l.map(x => esc(x).replace(/\{\{(.+?)\}\}/g, `<span style="background:${K.lim};color:${K.mata};padding:0 .1em;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`)).join('<br>')}</div></div>`;
}
const CAPAS = { streaming: capaStreaming, fofoca: capaFofoca };
const CAPAS_FOTO = { streaming: capaStreamingFoto, fofoca: capaFofocaFoto };

// ---------- Miolo (v2): sem rótulos genéricos, títulos com entrelinha folgada, e o "infinito":
// um trilho contínuo perto do rodapé e figurinhas (emoji) que atravessam a divisão entre as telas,
// metade numa tela e metade na seguinte. Cada tela pode ter uma figurinha grande (s.emoji) ou uma foto
// em polaroide (s.foto, com s.legendaFoto) no canto de cima.
const TOPO = 270, BASE = 280;                     // área do conteúdo (deixa o alto livre para figurinha/foto e o pé para o trilho)
const Y_TRILHO = 1180;                            // altura do trilho e do centro das figurinhas de ligação
const LIGA_PADRAO = ['👀', '⚖️', '🔥', '🤯', '📜', '✨', '👑', '💸', '🍿', '🧠'];
const tituloPop = (s, t, px, alt) => lista(s.titulo).length ? `<div data-fit="${esc(lista(s.titulo).join(' '))}" data-min="56" style="flex:none;${TITULO};font-size:${s.ts || px}px;line-height:1.06;padding-top:.1em;color:${t.tit};max-height:${alt}px;overflow:hidden">${linhasPop(s.titulo, t)}</div>` : '';
const linhasPop = (v, t) => lista(v).map(l => rico(l, t)).join('<br>');
const caixa = (html, extra = '') => `<div style="position:absolute;left:100px;right:100px;top:${TOPO}px;bottom:${BASE}px;display:flex;flex-direction:column;justify-content:center;gap:30px;z-index:5${extra}" class="cx">${html}</div><style>.cx>*{flex-shrink:0}</style>`;
const pe = t => `<div style="position:absolute;left:0;right:0;bottom:40px;text-align:center;${TEXTO};font-size:22px;font-weight:500;letter-spacing:.06em;color:${t.escuro ? 'rgba(255,255,255,.6)' : COR.cinza};z-index:6">@CONSTITUCIONAL<b style="font-weight:700">GABARITADO</b></div>`;
const figurinha = (emoji, px, cor = K.lim, giro = -8) => `<span style="display:grid;place-items:center;width:${px}px;height:${px}px;border-radius:50%;background:${cor};border:6px solid #fff;box-shadow:0 14px 30px rgba(0,0,0,.28);transform:rotate(${giro}deg);font-size:${Math.round(px * .52)}px;line-height:1;font-family:'Noto Color Emoji',sans-serif">${esc(emoji)}</span>`;

// Trilho + figurinhas de ligação + figurinha/foto da própria tela (não entra na capa: a capa só recebe a
// metade esquerda da primeira figurinha, para puxar o dedo pro lado).
function decor(c, i, t, s, ctx) {
  const n = lista(c.slides).length, liga = lista(c.ligacoes).length ? lista(c.ligacoes) : LIGA_PADRAO;
  const corTrilho = t.escuro ? 'rgba(221,235,168,.55)' : 'rgba(47,122,69,.55)';
  let h = '';
  if (i > 0) h += `<div style="position:absolute;left:0;right:${i === n - 1 ? 100 : 0}px;top:${Y_TRILHO - 2}px;height:4px;background:${corTrilho};z-index:3"></div>`;
  if (i === n - 1) h += `<div style="position:absolute;left:${1080 - 100 - 13}px;top:${Y_TRILHO - 13}px;width:26px;height:26px;border-radius:50%;background:${t.escuro ? K.lim : K.verde};z-index:3"></div>`;
  const D = 168;
  const no = (k, x) => `<div style="position:absolute;left:${x - D / 2}px;top:${Y_TRILHO - D / 2}px;z-index:8">${figurinha(liga[k % liga.length], D, k % 2 ? '#fff' : K.lim, k % 2 ? 8 : -8)}</div>`;
  if (i < n - 1) h += no(i, 1080);      // ligação com a tela seguinte (metade aparece aqui)
  if (i > 0) h += no(i - 1, 0);          // e a outra metade, na tela seguinte
  if (i > 0 && s.emoji) h += `<div style="position:absolute;right:90px;top:70px;z-index:7">${figurinha(s.emoji, s.emojiTam || 190, s.emojiCor || (t.escuro ? K.lim : '#fff'), s.emojiGiro ?? 10)}</div>`;
  if (i > 0 && s.foto) h += `<div style="position:absolute;right:86px;top:56px;width:250px;background:#fff;padding:12px 12px 0;box-shadow:0 16px 34px rgba(0,0,0,.3);transform:rotate(${s.fotoGiro ?? 5}deg);z-index:7">
      <img src="${ctx.foto(s.foto)}" style="display:block;width:226px;height:200px;object-fit:cover;object-position:${esc(s.fotoPos || 'center')}">
      <div style="${TEXTO};font-size:17px;font-weight:600;color:${K.mata};padding:8px 2px 10px;text-align:center">${esc(s.legendaFoto || '')}</div></div>`;
  return h;
}

const TIPOS = {
  capa(s, t, ctx) { return s.foto ? (CAPAS_FOTO[s.estilo] || capaStreamingFoto)(s, ctx) : (CAPAS[s.estilo] || capaStreaming)(s); },
  // A cena da obra ou o fato da notícia, num "print" de legenda, e a virada pro Direito.
  cena(s, t) {
    const card = `<div style="background:${t.escuro ? 'rgba(0,0,0,.32)' : '#fff'};border-left:10px solid ${t.destaque};padding:30px 36px;box-shadow:${t.escuro ? 'none' : '0 10px 26px rgba(21,48,31,.08)'}">
      <div data-fit="cena" data-min="26" style="${TEXTO};font-size:${s.corpo || 38}px;font-weight:500;line-height:1.4;color:${t.tit};max-height:420px;overflow:hidden">${lista(s.cena).map(p => `<p style="margin:0 0 .5em">${rico(p, t)}</p>`).join('')}</div></div>`;
    return caixa(`${tituloPop(s, t, 112, 260)}${card}${s.virada ? `<div data-fit="virada" data-min="26" style="${TEXTO};font-size:36px;font-weight:600;line-height:1.32;color:${t.destaque};max-height:160px;overflow:hidden">${rico(s.virada, t)}</div>` : ''}`) + pe(t);
  },
  // Na tela x na Constituição: os ícones 🎬 e 📜 no lugar dos rótulos.
  paralelo(s, t) {
    const linha = ([a, b]) => `<div style="display:grid;grid-template-columns:1fr 54px 1fr;align-items:center;gap:12px;border-top:2px solid ${t.linha};padding:18px 0">
      <span style="${TEXTO};font-weight:500;line-height:1.3;color:${t.txt}">${rico(a, t)}</span>
      <span style="${TITULO};font-size:1.5em;color:${t.destaque};text-align:center">→</span>
      <span style="${TEXTO};font-weight:700;line-height:1.3;color:${t.tit}">${rico(b, t)}</span></div>`;
    return caixa(`${tituloPop(s, t, 104, 280)}
      <div data-fit="paralelo" data-min="24" style="font-size:${s.corpo || 32}px;max-height:470px;overflow:hidden;border-bottom:2px solid ${t.linha}">${lista(s.pares).map(linha).join('')}</div>${artigo(s.artigo, t)}`) + pe(t);
  },
  // Ficha: o personagem (ou famoso) visto como cargo ou instituto.
  ficha(s, t) {
    const campos = lista(s.campos).map(([r, v]) => `<div style="display:flex;gap:24px;border-top:2px solid ${t.linha};padding:16px 0"><span style="flex:none;width:240px;${TEXTO};font-size:.7em;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${t.kicker};padding-top:.3em">${esc(r)}</span><span style="${TEXTO};font-weight:500;line-height:1.32;color:${t.tit}">${rico(v, t)}</span></div>`).join('');
    return caixa(`<div data-fit="${esc(s.nome)}" data-min="60" style="${TITULO};font-size:${s.ts || 120}px;line-height:1.04;padding-top:.1em;color:${t.tit};max-height:240px;overflow:hidden">${rico(s.nome, t)}</div>
      <div style="${TEXTO};font-size:34px;font-weight:600;line-height:1.3;color:${t.destaque}">${rico(s.papel || '', t)}</div>
      <div data-fit="ficha" data-min="24" style="font-size:${s.corpo || 32}px;max-height:520px;overflow:hidden;border-bottom:2px solid ${t.linha}">${campos}</div>${artigo(s.artigo, t)}`) + pe(t);
  },
  // Veredito com carimbo SIM/NÃO.
  veredito(s, t) {
    const cor = /^s/i.test(s.resposta || '') ? (t.escuro ? K.lim : K.verde) : K.alerta;
    return caixa(`${tituloPop(s, t, 104, 260)}
      <div style="align-self:flex-start;transform:rotate(-4deg);border:8px solid ${cor};color:${cor};${TITULO};font-size:${s.tg || 160}px;line-height:1;padding:12px 40px 0">${esc(s.resposta || 'NÃO')}</div>
      <div data-fit="veredito" data-min="28" style="font-size:${s.corpo || 38}px;max-height:360px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`) + pe(t);
  },
  // Lei literal num quadro e a tradução.
  lei(s, t) {
    return caixa(`${tituloPop(s, t, 110, 180)}
      <div data-fit="citação" data-min="24" style="background:${t.escuro ? 'rgba(0,0,0,.32)' : '#fff'};border-left:10px solid ${t.destaque};padding:30px 36px;${TEXTO};font-size:${s.corpo || 32}px;font-weight:500;line-height:1.45;color:${t.txt};max-height:460px;overflow:hidden">“${rico(s.citacao, t)}”</div>
      ${s.traducao ? `<div data-fit="tradução" data-min="26" style="font-size:36px;max-height:180px;overflow:hidden">${par(s.traducao, t)}</div>` : ''}`) + pe(t);
  },
  // Lista com números em quadrados limonada.
  lista(s, t) {
    const itens = lista(s.itens).map((it, i) => `<div style="display:flex;gap:22px;align-items:center;border-top:2px solid ${t.linha};padding:18px 0">
      <span style="flex:none;width:58px;height:58px;background:${t.escuro ? K.lim : K.verde};color:${t.escuro ? K.mata : '#fff'};display:grid;place-items:center;${TITULO};font-size:36px">${s.numerada ? i + 1 : '✓'}</span>
      <span style="${TEXTO};font-weight:500;line-height:1.3;color:${t.tit}">${rico(it, t)}</span></div>`).join('');
    return caixa(`${tituloPop(s, t, 112, 260)}<div data-fit="lista" data-min="24" style="font-size:${s.corpo || 34}px;max-height:560px;overflow:hidden;border-bottom:2px solid ${t.linha}">${itens}</div>${artigo(s.artigo, t)}`) + pe(t);
  },
  texto(s, t) {
    return caixa(`${tituloPop(s, t, 116, 320)}<div data-fit="texto" data-min="28" style="font-size:${s.corpo || 40}px;max-height:460px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`) + pe(t);
  },
  // Pegadinha: o título já diz; o 🚨 fica na figurinha do canto (s.emoji).
  pegadinha(s, t) {
    return caixa(`${tituloPop(s, t, 108, 260)}
      <div data-fit="pegadinha" data-min="28" style="border-left:8px solid ${K.alerta};padding:6px 0 6px 34px;font-size:${s.corpo || 38}px;max-height:440px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`) + pe(t);
  },
  cta(s, t) {
    return caixa(`${tituloPop(s, t, 128, 380)}<div style="font-size:40px">${par(s.texto, t)}</div>
      ${s.botao ? `<span style="align-self:flex-start;background:${t.escuro ? COR.claro : COR.verde};color:${t.escuro ? COR.base : '#fff'};${TEXTO};font-size:36px;font-weight:700;padding:22px 40px">${esc(s.botao)}</span>` : ''}`) + pe(t);
  },
};

// Cada tela recebe o trilho e as figurinhas de ligação (o render recorta cada <section>, então a mesma figurinha
// é desenhada nas duas telas vizinhas, centrada na divisa: metade em cada uma).
export const renderCarrossel = (c, ctx) => {
  const comDecor = Object.fromEntries(Object.entries(TIPOS).map(([k, f]) => [k, (s, t, cx, cc, i) => f(s, t, cx, cc, i) + decor(cc, i, t, s, cx)]));
  return pagina(c.slides, comDecor, ctx, c, TEMAS_LISOS);
};
