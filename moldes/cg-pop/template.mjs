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
    <div style="position:absolute;left:80px;right:80px;bottom:300px;display:flex;flex-direction:column;gap:18px;z-index:5">
      <div style="${TEXTO};font-size:26px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:${K.lim}">${esc(s.selo || 'Baseado em fatos constitucionais')}</div>
      <div data-fit="capa" data-min="70" style="${TITULO};font-size:${s.tt || 138}px;line-height:.9;padding-top:.1em;color:${K.papel};max-height:${s.alt || 400}px;overflow:hidden">${l.map((x, i) => i === l.length - 1 && l.length > 1 ? `<span style="color:${K.lim}">${esc(x)}</span>` : esc(x)).join('<br>')}</div>
      ${s.subtitulo ? `<div style="${TEXTO};font-size:${s.tp || 32}px;font-weight:500;line-height:1.35;color:rgba(243,242,234,.92)">${marca(s.subtitulo)}</div>` : ''}</div>
    <div style="position:absolute;left:80px;right:80px;bottom:236px;display:flex;gap:14px;align-items:center;${TEXTO};font-size:24px;font-weight:600;color:rgba(243,242,234,.85);z-index:5">
      <span style="border:2px solid rgba(243,242,234,.6);padding:4px 12px">${esc(s.classificacao || 'L')}</span><span>${esc(s.episodio || 'T1 · EP. 1')}</span><span style="opacity:.5">·</span><span>${esc(s.obra || '')}</span></div>
    <div style="position:absolute;left:80px;right:80px;bottom:196px;height:8px;background:rgba(243,242,234,.22);z-index:5"><div style="width:${prog}%;height:100%;background:${K.lim}"></div></div>
    <div style="position:absolute;left:80px;bottom:76px;display:flex;gap:18px;z-index:5">
      <span style="display:flex;align-items:center;gap:16px;background:${K.papel};color:${K.mata};${TEXTO};font-size:32px;font-weight:700;padding:18px 34px"><span style="width:0;height:0;border-style:solid;border-width:14px 0 14px 22px;border-color:transparent transparent transparent ${K.mata}"></span>Assistir</span>
      <span style="display:flex;align-items:center;border:2px solid rgba(243,242,234,.7);color:${K.papel};${TEXTO};font-size:30px;font-weight:600;padding:16px 30px">${esc(s.botao2 || 'Arrasta pro lado')}</span></div>`;
}
function capaFofocaFoto(s, ctx) {
  const l = lista(s.titulo);
  return `<img src="${ctx.foto(s.foto)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${esc(s.fotoPos || 'center 20%')}">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(13,31,20,.75) 0%, rgba(13,31,20,0) 15%, rgba(13,31,20,0) 42%, rgba(13,31,20,.78) 60%, #0d1f14 80%)"></div>${credito(s)}
    <div style="position:absolute;left:0;top:64px;background:${K.lim};padding:14px 40px 8px 70px;${TITULO};font-size:56px;line-height:1;color:${K.mata};z-index:5">${esc(s.selo || 'Plantão da fofoca')}</div>
    <div style="position:absolute;right:70px;top:70px;${TEXTO};font-size:24px;font-weight:600;color:rgba(243,242,234,.9);z-index:5">@constitucionalgabaritado</div>
    <div style="position:absolute;left:80px;right:80px;bottom:150px;display:flex;flex-direction:column;gap:20px;z-index:5">
      <div style="display:flex;align-items:center;gap:20px"><span style="background:${K.alerta};color:#fff;${TITULO};font-size:44px;line-height:1;padding:10px 22px 4px;transform:rotate(-3deg)">URGENTE</span><span style="${TEXTO};font-size:26px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${K.lim}">${esc(s.data || '')}</span></div>
      <div data-fit="capa" data-min="64" style="${TITULO};font-size:${s.tt || 124}px;line-height:1.14;padding-top:.04em;color:${K.papel};max-height:${s.alt || 420}px;overflow:hidden">${l.map(x => esc(x).replace(/\{\{(.+?)\}\}/g, `<span style="background:${K.lim};color:${K.mata};padding:0 .1em;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`)).join('<br>')}</div>
      ${s.subtitulo ? `<div style="${TEXTO};font-size:${s.tp || 30}px;font-weight:500;line-height:1.35;color:rgba(243,242,234,.92)">${esc(s.subtitulo).replace(/\{\{(.+?)\}\}/g, `<b style="color:${K.lim};font-weight:700">$1</b>`)}</div>` : ''}</div>
    <div style="position:absolute;left:80px;right:80px;bottom:64px;${TEXTO};font-size:26px;font-weight:700;color:${K.lim};z-index:5">${esc(s.rodape || 'E o que a Constituição diz disso? Arrasta →')}</div>`;
}
const CAPAS = { streaming: capaStreaming, fofoca: capaFofoca };
const CAPAS_FOTO = { streaming: capaStreamingFoto, fofoca: capaFofocaFoto };

const TIPOS = {
  capa(s, t, ctx) { return s.foto ? (CAPAS_FOTO[s.estilo] || capaStreamingFoto)(s, ctx) : (CAPAS[s.estilo] || capaStreaming)(s); },
  // A cena da obra ou o fato da notícia, como uma legenda de vídeo ou um print, e a "virada" pro Direito.
  cena(s, t) {
    const legenda = `<div style="background:${t.escuro ? 'rgba(0,0,0,.35)' : '#fff'};border-left:10px solid ${t.destaque};padding:30px 36px">
      <div style="${TEXTO};font-size:22px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${t.kicker}">${esc(s.onde || 'Na tela')}</div>
      <div data-fit="cena" data-min="26" style="${TEXTO};font-size:${s.corpo || 38}px;font-weight:500;line-height:1.38;color:${t.tit};margin-top:12px;max-height:470px;overflow:hidden">${lista(s.cena).map(p => `<p style="margin:0 0 .5em">${rico(p, t)}</p>`).join('')}</div></div>`;
    return area(`${kicker(s.kicker, t)}${tit(s, t, 110, 250)}${legenda}${s.virada ? `<div data-fit="virada" data-min="26" style="${TEXTO};font-size:36px;font-weight:600;line-height:1.3;color:${t.destaque};max-height:200px;overflow:hidden">${rico(s.virada, t)}</div>` : ''}`) + rodape(t);
  },
  // Na tela x na Constituição: duas colunas com uma seta no meio.
  paralelo(s, t) {
    const pares = lista(s.pares);
    const linha = ([a, b]) => `<div style="display:grid;grid-template-columns:1fr 60px 1fr;align-items:center;gap:12px;border-top:2px solid ${t.linha};padding:18px 0">
      <span style="${TEXTO};font-weight:500;line-height:1.28;color:${t.txt}">${rico(a, t)}</span>
      <span style="${TITULO};font-size:1.5em;color:${t.destaque};text-align:center">→</span>
      <span style="${TEXTO};font-weight:700;line-height:1.28;color:${t.tit}">${rico(b, t)}</span></div>`;
    return area(`${kicker(s.kicker, t)}${tit(s, t, 104, 220)}
      <div style="display:grid;grid-template-columns:1fr 60px 1fr;gap:12px;${TEXTO};font-size:22px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${t.kicker}"><span>${esc(s.esquerda || 'Na tela')}</span><span></span><span>${esc(s.direita || 'Na CF/88')}</span></div>
      <div data-fit="paralelo" data-min="22" style="font-size:${s.corpo || 34}px;max-height:720px;overflow:hidden;border-bottom:2px solid ${t.linha}">${pares.map(linha).join('')}</div>${artigo(s.artigo, t)}`) + rodape(t);
  },
  // Ficha: o personagem (ou famoso) visto como cargo ou instituto da Constituição.
  ficha(s, t) {
    const campos = lista(s.campos).map(([r, v]) => `<div style="display:flex;gap:24px;border-top:2px solid ${t.linha};padding:16px 0"><span style="flex:none;width:250px;${TEXTO};font-size:.72em;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${t.kicker};padding-top:.25em">${esc(r)}</span><span style="${TEXTO};font-weight:500;line-height:1.3;color:${t.tit}">${rico(v, t)}</span></div>`).join('');
    return area(`${kicker(s.kicker || 'Ficha do personagem', t)}
      <div style="display:flex;align-items:flex-end;gap:26px"><div data-fit="${esc(s.nome)}" data-min="60" style="${TITULO};font-size:${s.ts || 120}px;line-height:.9;padding-top:.1em;color:${t.tit};max-height:240px;overflow:hidden">${rico(s.nome, t)}</div></div>
      <div style="${TEXTO};font-size:34px;font-weight:600;color:${t.destaque}">${rico(s.papel || '', t)}</div>
      <div data-fit="ficha" data-min="24" style="font-size:${s.corpo || 34}px;max-height:640px;overflow:hidden;border-bottom:2px solid ${t.linha}">${campos}</div>${artigo(s.artigo, t)}`) + rodape(t);
  },
  // Veredito: "Seria constitucional?" com o carimbo SIM/NÃO e a explicação.
  veredito(s, t) {
    const sim = /^s/i.test(s.resposta || '');
    const cor = sim ? (t.escuro ? K.lim : K.verde) : K.alerta;
    return area(`${kicker(s.kicker || 'Veredito', t)}${tit(s, t, 104, 260)}
      <div style="align-self:flex-start;transform:rotate(-4deg);border:8px solid ${cor};color:${cor};${TITULO};font-size:${s.tg || 170}px;line-height:1;padding:12px 40px 0">${esc(s.resposta || 'NÃO')}</div>
      <div data-fit="veredito" data-min="28" style="font-size:${s.corpo || 38}px;max-height:480px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`) + rodape(t);
  },
  // Comuns no visual limpo do perfil (artigo em texto, sem tracinho sob o título).
  texto(s, t) {
    return area(`${kicker(s.kicker, t)}${tit(s, t, 120, 360)}<div data-fit="texto" data-min="28" style="font-size:${s.corpo || 40}px;max-height:620px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`) + rodape(t);
  },
  pegadinha(s, t) {
    return area(`<span style="align-self:flex-start;background:${COR.claro};color:${COR.base};${TITULO};font-size:52px;line-height:1;padding:10px 24px 6px">${esc(s.selo || 'Pegadinha de prova')}</span>${tit(s, t, 100, 240)}
      <div data-fit="pegadinha" data-min="28" style="border-left:8px solid ${t.destaque};padding:6px 0 6px 34px;font-size:${s.corpo || 38}px;max-height:620px;overflow:hidden">${par(s.texto, t)}</div>${artigo(s.artigo, t)}`) + rodape(t);
  },
  cta(s, t) {
    return area(`${kicker(s.kicker, t)}${tit(s, t, 130, 380)}<div style="font-size:40px">${par(s.texto, t)}</div>
      ${s.botao ? `<span style="align-self:flex-start;background:${t.escuro ? COR.claro : COR.verde};color:${t.escuro ? COR.base : '#fff'};${TEXTO};font-size:36px;font-weight:700;padding:22px 40px">${esc(s.botao)}</span>` : ''}`) + rodape(t);
  },
};

export const renderCarrossel = (c, ctx) => pagina(c.slides, TIPOS, ctx, c, TEMAS_LISOS);
