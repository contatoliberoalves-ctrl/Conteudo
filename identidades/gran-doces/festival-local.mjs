// Gran Dooces × Churrasco Grego do Thiago · peças com a foto do local (Festival · Fatias de Panetone Recheados).
// Criativos nativos (texto e figurinhas no estilo do Instagram) em feed 1080×1350 e stories 1080×1920,
// e 3 carrosséis 1080×1350: (1) foto do local na página 2; (2) foto na última página, com os panetones grandes
// para presentear do meio para o fim; (3) foto na capa, também com os panetones para presentear.
// Fotos em fotos-natal/ (fora do git). local-1080.jpg = foto enviada pelo usuário ampliada para 1080 de largura.
// Uso: CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node festival-local.mjs → saida/festival-local/
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = createRequire(path.join(root, '../../moldes/treino-de-pecas/package.json'))('playwright');
const OUT = path.join(root, 'saida', 'festival-local'); fs.rmSync(OUT, { recursive: true, force: true });

const C = { vi: '#6D0F1E', vi2: '#560A17', vi3: '#3F0610', ou: '#E8CF95', ou2: '#C9A050', cr: '#FBF1F1', pa: '#FBF4EC', tx: '#2A1216', amb: '#F2AC3E', pr: '#0E0B0A' };
const U = f => 'file://' + path.join(root, 'fotos-natal', f);
const LOCAL = 'festival/local-1080.jpg';
const SAB = [['Chocolate Nobre'], ['Ninho'], ['Kinder'], ['Ninho com Nutella'], ['Pistache'], ['Dubai'], ['Kinder Bueno', 1], ['Ninho com Morango', 1]];
const END = 'Av. da Integração, 1 · Vila Eduardo · Petrolina';
const F = "font-family:Fraunces;font-variation-settings:'SOFT' 100;";

const HEAD = `<meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..900,100;1,9..144,400..900,100&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;color:${C.cr}}
.f{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100}.pg{position:relative;overflow:hidden}
.caps{text-transform:uppercase;letter-spacing:.2em;font-weight:700}
.tit{font-family:Fraunces,serif;font-variation-settings:'SOFT' 100;font-weight:900;line-height:.92;letter-spacing:-.02em}
.tit i{font-style:italic;font-weight:800;color:${C.ou}}
.nat{display:inline;font-weight:700;padding:.1em .34em;border-radius:.28em;-webkit-box-decoration-break:clone;box-decoration-break:clone;line-height:1.62}
</style>`;
const foto = (f, pos = 'center') => `background:url(${U(f)}) ${pos}/cover`;
const pin = (cor, px = 26) => `<svg viewBox="0 0 24 24" style="width:${px}px;height:${px}px;flex:none" fill="none" stroke="${cor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.6"/></svg>`;
const logoT = s => `<img src="${U('festival/churrasco-logo.png')}" style="width:${s}px;height:${s}px;border-radius:50%;box-shadow:0 0 0 ${Math.max(2, s / 26)}px ${C.amb};flex:none">`;

// ---------- peças da identidade do festival ----------
const collab = (cor = C.cr, s = 1) => { const tc = cor !== C.cr ? '#1A1210' : C.amb; return `<div style="display:flex;align-items:center;gap:${22 * s}px;color:${cor}">
  <div style="text-align:center;line-height:1"><div class="f" style="font-weight:800;font-size:${40 * s}px">Gran Dooces</div><div class="caps" style="font-size:${12 * s}px;letter-spacing:.42em;margin-top:${6 * s}px;margin-right:-.42em">Confeitaria</div></div>
  <div style="font-size:${32 * s}px;opacity:.7">×</div>
  <div style="display:flex;align-items:center;gap:${14 * s}px">${logoT(72 * s)}<div class="f" style="font-weight:800;font-size:${27 * s}px;line-height:1.02;color:${tc}">Churrasco Grego<br>do Thiago</div></div></div>`; };
const thiago = (s = 1) => `<span style="display:inline-flex;align-items:center;gap:${14 * s}px;background:${C.pr};border:${2 * s}px solid ${C.amb};border-radius:999px;padding:${8 * s}px ${26 * s}px ${8 * s}px ${8 * s}px;text-align:left">
  <img src="${U('festival/churrasco-logo.png')}" style="width:${56 * s}px;height:${56 * s}px;border-radius:50%;flex:none">
  <span style="line-height:1.05"><span class="caps" style="display:block;font-size:${13 * s}px;color:${C.amb}">Na casa do parceiro</span><span class="f" style="display:block;font-weight:800;font-size:${27 * s}px;color:#FFF6E8;margin-top:${5 * s}px;white-space:nowrap">Churrasco Grego do Thiago</span></span></span>`;
const quando = (s = 1, cor = C.cr, borda = C.ou, rot = C.ou) => `<div style="display:inline-grid;grid-template-columns:auto auto;border:${2 * s}px solid ${borda};border-radius:${22 * s}px;overflow:hidden;color:${cor};text-align:left">
  <div style="padding:${16 * s}px ${28 * s}px;border-right:${2 * s}px solid ${borda}"><div class="caps" style="font-size:${15 * s}px;color:${rot}">Quinta-feira</div><div class="f" style="font-weight:800;font-size:${42 * s}px;line-height:1.05;margin-top:${4 * s}px">17 de dezembro</div></div>
  <div style="padding:${16 * s}px ${28 * s}px"><div class="caps" style="font-size:${15 * s}px;color:${rot}">A partir das</div><div class="f" style="font-weight:800;font-size:${42 * s}px;line-height:1.05;margin-top:${4 * s}px">14h</div></div></div>`;
const nome = (cor = C.cr, dest = C.ou, s = 1) => `<div style="text-align:center;color:${cor}">
  <div class="f" style="font-weight:700;font-style:italic;font-size:${56 * s}px;color:${dest};line-height:1">Festival</div>
  <div class="tit" style="font-size:${150 * s}px;margin-top:${8 * s}px">Fatias de<br><i style="color:${dest}">Panetone</i></div>
  <div class="caps" style="font-size:${30 * s}px;letter-spacing:.34em;margin-top:${18 * s}px;margin-right:-.34em">Recheados</div></div>`;
const pilulas = (esc = true, px = 27, centro = false) => `<div style="display:flex;flex-wrap:wrap;gap:12px;${centro ? 'justify-content:center' : ''}">${SAB.map(([n, novo]) => `<span style="font-size:${px}px;font-weight:700;line-height:1;padding:14px 22px;border-radius:999px;white-space:nowrap;${novo ? `background:${esc ? C.ou : C.vi};color:${esc ? C.vi3 : '#fff'}` : `border:2px solid ${esc ? 'rgba(232,207,149,.6)' : 'rgba(109,15,30,.35)'};color:${esc ? C.cr : C.tx}`}">${n}${novo ? ' · novo' : ''}</span>`).join('')}</div>`;
const endereco = (cor = C.cr, px = 26) => `<div style="display:flex;gap:10px;align-items:center;font-size:${px}px;color:${cor};opacity:.92">${pin(C.ou2, px + 4)}${END}</div>`;

// Cabeçalho e rodapé de cada página do carrossel.
const topo = (n, t, cor = C.cr) => `<div style="position:absolute;top:54px;left:72px;right:72px;display:flex;justify-content:space-between;align-items:center;color:${cor}">
  <div class="caps" style="font-size:18px;letter-spacing:.26em;opacity:.85">Festival · Fatias de Panetone</div><div class="caps" style="font-size:18px;opacity:.7">${n}/${t}</div></div>`;
const seta = (cor = C.ou) => `<div style="position:absolute;right:72px;bottom:58px;display:flex;align-items:center;gap:12px;color:${cor}"><span class="caps" style="font-size:18px">Arrasta</span><svg width="44" height="20" viewBox="0 0 44 20" fill="none" stroke="${cor}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10h38M32 2l8 8-8 8"/></svg></div>`;
const pg = (bg, html, h = 1350) => `<div class="pg" style="width:1080px;height:${h}px;background:${bg}">${html}</div>`;

// Página com a foto do local em tela cheia.
const paginaLocal = (n, t, titulo, sub, ultima = false) => pg(C.vi3, `
  <div style="position:absolute;inset:0;${foto(LOCAL, '50% 34%')}"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,3,6,.75) 0%,rgba(20,3,6,0) 18%,rgba(20,3,6,0) 46%,rgba(45,4,11,.92) 72%,${C.vi3} 100%)"></div>
  ${topo(n, t)}
  <div style="position:absolute;left:72px;right:72px;bottom:${ultima ? 80 : 120}px">
    <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">${sub}</div>
    <div class="tit" style="font-size:104px;margin-top:16px">${titulo}</div>
    <div style="margin-top:30px">${thiago()}</div>
    <div style="margin-top:16px">${endereco()}</div>
  </div>${ultima ? '' : seta()}`);

// Página dos sabores (lista em pílulas).
const paginaSabores = (n, t) => pg(C.vi, `${topo(n, t)}
  <div style="position:absolute;right:0;top:0;bottom:0;width:380px;${foto('festival/pist-30.jpg', '52% 56%')}"></div>
  <div style="position:absolute;right:0;top:0;bottom:0;width:380px;background:linear-gradient(90deg,${C.vi} 0%,rgba(109,15,30,0) 30%)"></div>
  <div style="position:absolute;left:72px;width:600px;top:180px">
    <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">Os recheios</div>
    <div class="tit" style="font-size:96px;margin-top:16px">Oito sabores,<br><i>em fatia</i></div>
    <div style="margin-top:44px;display:flex;flex-direction:column;gap:0">${SAB.map(([s, novo]) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:17px 0;border-bottom:1px solid rgba(232,207,149,.28)"><span class="f" style="font-weight:700;font-size:38px">${s}</span>${novo ? `<span class="caps" style="font-size:15px;background:${C.ou};color:${C.vi3};padding:8px 12px;border-radius:999px">Novo</span>` : ''}</div>`).join('')}</div>
  </div>${seta()}`);

// Página do cupom (QR do grupo).
const paginaCupom = (n, t) => pg(C.pa, `${topo(n, t, C.vi)}
  <div style="position:absolute;left:72px;right:72px;top:190px;text-align:center;color:${C.tx}">
    <div class="caps" style="font-size:20px;color:${C.ou2};letter-spacing:.3em">Antes de ir</div>
    <div class="tit" style="font-size:104px;color:${C.vi};margin-top:16px">Ganhe um<br><i style="color:${C.ou2}">cupom de desconto</i></div>
    <div style="font-size:32px;line-height:1.4;color:#5A4448;margin-top:28px">Entre no grupo da Gran Dooces no WhatsApp<br>e receba o seu cupom para o Festival.</div>
    <div style="display:inline-block;margin-top:40px;background:#fff;border:3px solid ${C.vi};border-radius:30px;padding:26px"><img src="${U('festival/qr.png')}" style="display:block;width:330px;height:330px;image-rendering:pixelated"></div>
    <div class="caps" style="font-size:18px;color:${C.vi};margin-top:18px">Aponte a câmera ou chame no direct</div>
  </div>${seta(C.vi)}`);

// Panetones grandes para presentear.
const GRANDES = [['Chocotone Recheado', 'Cobertura de chocolate e recheio à escolha', 'pan-chocolate-caixa.jpg', '50% 60%'], ['Panetone Dubai', 'Chocolate, pistache e recheio de pistache', 'cardapio/dubai.jpg', '40% 62%'], ['Panetone de Pistache', 'Cobertura e recheio de pistache', 'cardapio/pistache-largo.jpg', '70% 50%']];
const paginaPresente = (n, t) => pg(C.vi3, `
  <div style="position:absolute;inset:0;${foto('pan-chocolate-caixa.jpg', '50% 58%')}"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,3,6,.7) 0%,rgba(20,3,6,0) 20%,rgba(20,3,6,0) 44%,rgba(45,4,11,.94) 70%,${C.vi3} 100%)"></div>
  ${topo(n, t)}
  <div style="position:absolute;left:72px;right:72px;bottom:120px">
    <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">E tem mais</div>
    <div class="tit" style="font-size:100px;margin-top:16px">Panetones grandes<br><i>pra presentear</i></div>
    <div style="font-size:31px;line-height:1.4;color:#F3DADD;margin-top:24px;max-width:860px">Além das fatias, no Festival você leva o panetone inteiro, de 700 g, na caixa de presente.</div>
  </div>${seta()}`);
const paginaGrandes = (n, t) => pg(C.pa, `${topo(n, t, C.vi)}
  <div style="position:absolute;left:72px;right:72px;top:150px;color:${C.tx}">
    <div class="caps" style="font-size:20px;color:${C.ou2};letter-spacing:.3em">Para presentear · 700 g na caixa</div>
    <div class="tit" style="font-size:84px;color:${C.vi};margin-top:14px">Leve um <i style="color:${C.ou2}">inteiro</i></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:40px">${GRANDES.map(([n2, d, f, pos]) => `<div>
      <div style="height:560px;border-radius:26px;${foto(f, pos)}"></div>
      <div class="f" style="font-weight:800;font-size:36px;line-height:1.05;color:${C.vi};margin-top:20px">${n2}</div>
      <div style="font-size:23px;line-height:1.35;color:#5A4448;margin-top:8px">${d}</div></div>`).join('')}</div>
    <div style="margin-top:34px;padding:22px 28px;border-radius:20px;background:${C.vi};color:${C.cr};font-size:27px;line-height:1.35">Garanta o seu no Festival ou <b>encomende pelo WhatsApp</b>.</div>
  </div>${seta(C.vi)}`);

// ---------- Carrossel 1 · "Onde vai ser" (foto do local na página 2) ----------
const c1 = () => { const T = 6; return [
  pg(C.vi3, `<div style="position:absolute;left:0;right:0;top:0;height:820px;${foto('festival/choc-33.jpg', '50% 44%')}"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:830px;background:linear-gradient(180deg,rgba(20,3,6,.8) 0%,rgba(20,3,6,0) 24%,rgba(63,6,16,0) 55%,${C.vi3} 100%)"></div>
    <div style="position:absolute;top:56px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
    <div style="position:absolute;left:72px;right:72px;top:560px">${nome()}<div style="display:flex;justify-content:center;margin-top:34px">${quando()}</div></div>${seta()}`),
  paginaLocal(2, T, 'É <i>aqui</i> que<br>vai acontecer', 'Onde vai ser'),
  pg(C.vi, `${topo(3, T)}
    <div style="position:absolute;left:72px;right:72px;top:190px">
      <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">Como funciona</div>
      <div class="tit" style="font-size:100px;margin-top:16px">Simples <i>assim</i></div>
      <div style="margin-top:56px;display:flex;flex-direction:column;gap:40px">${[['Chegue a partir das 14h', 'Quinta-feira, 17 de dezembro, no Churrasco Grego do Thiago.'], ['Escolha o recheio', 'São oito sabores, com duas novidades: Kinder Bueno e Ninho com Morango.'], ['Peça a sua fatia', 'Panetone recheado, servido em fatia, para comer ali mesmo ou levar.']].map(([a, b], i) => `<div style="display:flex;gap:34px;align-items:flex-start">
        <div class="f" style="flex:none;width:104px;height:104px;border-radius:50%;border:3px solid ${C.ou};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:56px;color:${C.ou}">${i + 1}</div>
        <div><div class="f" style="font-weight:800;font-size:48px;line-height:1.08">${a}</div><div style="font-size:30px;line-height:1.4;color:#F3DADD;margin-top:10px">${b}</div></div></div>`).join('')}</div>
    </div>${seta()}`),
  paginaSabores(4, T),
  paginaCupom(5, T),
  pg(C.vi3, `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 30%,${C.vi} 0%,${C.vi3} 75%)"></div>${topo(6, T)}
    <div style="position:absolute;left:72px;right:72px;top:220px;text-align:center">
      <div class="tit" style="font-size:118px">Marca quem<br><i>vai com você</i></div>
      <div style="font-size:34px;line-height:1.4;color:#F3DADD;margin-top:30px">Fatia boa é fatia dividida.<br>Salva este post pra não esquecer.</div>
      <div style="display:flex;justify-content:center;margin-top:56px">${quando()}</div>
      <div style="margin-top:30px">${thiago()}</div>
      <div style="display:flex;justify-content:center;margin-top:18px">${endereco()}</div>
      <div style="display:flex;justify-content:center;margin-top:60px">${collab()}</div>
    </div>`),
]; };

// ---------- Carrossel 2 · "Quinta tem fatia" (presentes do meio pro fim, foto do local na última) ----------
const c2 = () => { const T = 7; return [
  pg(C.vi, `<div style="position:absolute;top:56px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
    <div style="position:absolute;left:72px;right:72px;top:200px;height:560px;border-radius:300px 300px 30px 30px;${foto('festival/pist-30.jpg', '50% 56%')}"></div>
    <div style="position:absolute;left:72px;right:72px;top:800px">${nome(C.cr, C.ou, .82)}<div style="display:flex;justify-content:center;margin-top:28px">${quando(.9)}</div></div>${seta()}`),
  pg(C.vi3, `<div style="position:absolute;left:0;right:0;top:0;height:860px;${foto('festival/choc-33.jpg', '50% 46%')}"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:870px;background:linear-gradient(180deg,rgba(20,3,6,.75) 0%,rgba(20,3,6,0) 22%,rgba(63,6,16,0) 55%,${C.vi3} 100%)"></div>${topo(2, T)}
    <div style="position:absolute;left:72px;right:72px;bottom:120px">
      <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">O que é</div>
      <div class="tit" style="font-size:96px;margin-top:16px">Uma tarde de<br><i>panetone em fatia</i></div>
      <div style="font-size:31px;line-height:1.4;color:#F3DADD;margin-top:24px">A Gran Dooces leva os panetones recheados para a casa do Churrasco Grego do Thiago. Você escolhe o recheio e pede a fatia.</div>
    </div>${seta()}`),
  paginaSabores(3, T),
  paginaPresente(4, T),
  paginaGrandes(5, T),
  paginaCupom(6, T),
  paginaLocal(7, T, 'Te esperamos<br><i>aqui</i>', 'Quinta, 17/12 · a partir das 14h', true),
]; };

// ---------- Carrossel 3 · "A casa do Thiago recebe" (foto do local na capa; presentes do meio pro fim) ----------
const c3 = () => { const T = 6; return [
  pg(C.vi3, `<div style="position:absolute;inset:0;${foto(LOCAL, '50% 36%')}"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,3,6,.82) 0%,rgba(20,3,6,.1) 24%,rgba(20,3,6,0) 40%,rgba(45,4,11,.94) 66%,${C.vi3} 100%)"></div>
    <div style="position:absolute;top:56px;left:0;right:0;display:flex;justify-content:center">${collab()}</div>
    <div style="position:absolute;left:72px;right:72px;bottom:140px">
      <div class="caps" style="font-size:20px;color:${C.ou};letter-spacing:.3em">Quinta-feira · 17/12 · 14h</div>
      <div class="tit" style="font-size:108px;margin-top:16px">O Churrasco Grego<br>vira <i>confeitaria</i></div>
      <div style="font-size:32px;line-height:1.4;color:#F3DADD;margin-top:24px">Festival · Fatias de Panetone Recheados, na casa do Thiago.</div>
    </div>${seta()}`),
  paginaSabores(2, T),
  pg(C.pa, `${topo(3, T, C.vi)}
    <div style="position:absolute;left:72px;right:72px;top:180px;color:${C.tx}">
      <div class="caps" style="font-size:20px;color:${C.ou2};letter-spacing:.3em">As novidades</div>
      <div class="tit" style="font-size:96px;color:${C.vi};margin-top:16px">Dois sabores<br><i style="color:${C.ou2}">estreiam no Festival</i></div>
      <div style="height:440px;border-radius:28px;margin-top:44px;${foto('festival/choc-33.jpg', '50% 46%')}"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px">${['Kinder Bueno', 'Ninho com Morango'].map(n2 => `<div style="background:${C.vi};border-radius:26px;padding:30px 32px;color:${C.cr}">
        <span class="caps" style="font-size:15px;background:${C.ou};color:${C.vi3};padding:8px 12px;border-radius:999px">Novo</span>
        <div class="f" style="font-weight:800;font-size:48px;line-height:1.05;margin-top:18px">${n2}</div>
        <div style="font-size:24px;color:#F3DADD;margin-top:10px">Recheio novo, em fatia</div></div>`).join('')}</div>
    </div>${seta(C.vi)}`),
  paginaPresente(4, T),
  paginaGrandes(5, T),
  pg(C.vi3, `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 30%,${C.vi} 0%,${C.vi3} 75%)"></div>${topo(6, T)}
    <div style="position:absolute;left:72px;right:72px;top:180px;text-align:center">
      ${nome(C.cr, C.ou, .8)}
      <div style="display:flex;justify-content:center;margin-top:40px">${quando()}</div>
      <div style="margin-top:28px">${thiago()}</div>
      <div style="display:flex;justify-content:center;margin-top:18px">${endereco()}</div>
      <div style="display:flex;align-items:center;justify-content:center;gap:30px;margin-top:50px;padding:24px;border-radius:24px;border:2px solid rgba(232,207,149,.45);text-align:left">
        <div style="background:#fff;padding:12px;border-radius:14px"><img src="${U('festival/qr.png')}" style="display:block;width:150px;height:150px;image-rendering:pixelated"></div>
        <div><div class="f" style="font-weight:800;font-size:44px;line-height:1.05;color:${C.ou}">Ganhe um cupom<br>de desconto</div><div style="font-size:24px;color:#F3DADD;margin-top:10px">Entre no grupo da Gran Dooces no WhatsApp.</div></div></div>
    </div>`),
]; };

// ---------- Criativos nativos (texto e figurinhas no estilo do Instagram) ----------
// Texto nativo: blocos com fundo arredondado por linha.
const nat = (txt, px, bg = '#fff', cor = '#111', estilo = '') => `<div style="text-align:center;font-size:${px}px;${estilo}"><span class="nat" style="background:${bg};color:${cor}">${txt}</span></div>`;
// Figurinha de localização.
const figLocal = (px = 34) => `<div style="display:inline-flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:16px 26px;box-shadow:0 8px 24px rgba(0,0,0,.25)">
  <svg viewBox="0 0 24 24" width="${px + 6}" height="${px + 6}"><defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#F58529"/><stop offset=".5" stop-color="#DD2A7B"/><stop offset="1" stop-color="#8134AF"/></linearGradient></defs><path d="M12 22s-7.5-6.6-7.5-12.2A7.5 7.5 0 0 1 19.5 9.8C19.5 15.4 12 22 12 22Z" fill="url(#g)"/><circle cx="12" cy="9.8" r="2.8" fill="#fff"/></svg>
  <span style="font-weight:800;font-size:${px}px;text-transform:uppercase;letter-spacing:.01em;background:linear-gradient(90deg,#F58529,#DD2A7B 55%,#8134AF);-webkit-background-clip:text;color:transparent">Churrasco Grego do Thiago</span></div>`;
// Figurinha de contagem regressiva.
const figContagem = () => `<div style="display:inline-block;width:640px;background:#fff;border-radius:28px;padding:28px 34px 30px;color:#111;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.3)">
  <div style="font-weight:800;font-size:34px">Festival · Fatias de Panetone</div>
  <div style="display:flex;justify-content:center;gap:14px;margin-top:20px">${[['17', 'dez'], ['QUI', 'quinta'], ['14h', 'início']].map(([a, b]) => `<div style="flex:1"><div style="background:linear-gradient(135deg,#8134AF,#DD2A7B 55%,#F58529);color:#fff;border-radius:14px;padding:16px 0;font-weight:800;font-size:54px;line-height:1">${a}</div><div style="font-size:20px;color:#777;margin-top:8px">${b}</div></div>`).join('')}</div></div>`;
// Figurinha de enquete.
const figEnquete = () => `<div style="display:inline-block;width:640px;background:#fff;border-radius:28px;overflow:hidden;color:#111;box-shadow:0 10px 30px rgba(0,0,0,.3)">
  <div style="background:linear-gradient(135deg,#8134AF,#DD2A7B 55%,#F58529);color:#fff;font-weight:800;font-size:34px;padding:22px 30px;text-align:center">Qual fatia você vai pedir?</div>
  <div style="padding:18px 24px 24px;display:flex;flex-direction:column;gap:12px">${['Kinder Bueno', 'Ninho com Morango', 'Pistache', 'Dubai'].map(s => `<div style="border:2px solid #E4E4E4;border-radius:16px;padding:16px 22px;font-weight:700;font-size:30px;text-align:left">${s}</div>`).join('')}</div></div>`;

const fundoLocal = (h, pos) => `<div style="position:absolute;inset:0;${foto(LOCAL, pos)}"></div>`;
const nativos = h => {
  const st = h > 1500, sc = st ? 1 : .9;
  return [
    ['1-e-aqui', pg('#000', `${fundoLocal(h, st ? '50% 50%' : '50% 36%')}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 30%,rgba(0,0,0,0) 62%,rgba(0,0,0,.45) 100%)"></div>
      <div style="position:absolute;left:60px;right:60px;top:${st ? 230 : 90}px">${nat('quinta-feira (17/12)', 50 * sc)}${nat('o Festival de Fatias é AQUI', 50 * sc, C.vi, '#fff', 'margin-top:6px')}</div>
      <div style="position:absolute;left:0;right:0;top:${st ? 1130 : 760}px;display:flex;justify-content:center;transform:rotate(-4deg)">${figLocal(st ? 34 : 30)}</div>
      <div style="position:absolute;left:60px;right:60px;bottom:${st ? 300 : 90}px">${nat('panetone recheado em fatia, a partir das 14h', 40 * sc)}${nat('Av. da Integração, 1 · Vila Eduardo', 34 * sc, 'rgba(0,0,0,.65)', '#fff', 'margin-top:8px')}</div>`, h)],
    ['2-enquete', pg('#000', `${fundoLocal(h, st ? '50% 50%' : '50% 30%')}
      <div style="position:absolute;inset:0;background:rgba(0,0,0,.28)"></div>
      <div style="position:absolute;left:60px;right:60px;top:${st ? 220 : 80}px">${nat('levando panetone recheado', 48 * sc)}${nat('pro Churrasco Grego do Thiago', 48 * sc, '#fff', '#111', 'margin-top:4px')}</div>
      <div style="position:absolute;left:0;right:0;top:${st ? 560 : 330}px;display:flex;justify-content:center">${figEnquete()}</div>
      <div style="position:absolute;left:60px;right:60px;bottom:${st ? 300 : 90}px">${nat('quinta, 17/12 · a partir das 14h', 40 * sc, C.ou, C.vi3)}${nat('8 sabores, 2 novidades', 36 * sc, 'rgba(0,0,0,.65)', '#fff', 'margin-top:8px')}</div>`, h)],
    ['3-contagem', pg('#000', `${fundoLocal(h, st ? '50% 50%' : '50% 40%')}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,0) 35%,rgba(0,0,0,0) 60%,rgba(0,0,0,.5) 100%)"></div>
      <div style="position:absolute;left:60px;right:60px;top:${st ? 230 : 80}px">${nat('salva o endereço', 54 * sc, '#fff', '#111', 'font-family:Fraunces;font-variation-settings:\'SOFT\' 100;font-style:italic')}${nat('e marca quem vai com você', 44 * sc, C.vi, '#fff', 'margin-top:6px')}</div>
      <div style="position:absolute;left:0;right:0;bottom:${st ? 330 : 100}px;display:flex;flex-direction:column;align-items:center;gap:24px"><div style="transform:rotate(3deg)">${figContagem()}</div>${figLocal(st ? 32 : 28)}</div>`, h)],
  ];
};

// ---------- render ----------
const launch = {};
if (process.env.CHROMIUM_PATH) launch.executablePath = process.env.CHROMIUM_PATH;
if (process.env.RENDER_PROXY) Object.assign(launch, { proxy: { server: process.env.RENDER_PROXY }, args: ['--ignore-certificate-errors', '--allow-file-access-from-files'] });
const browser = await chromium.launch(launch);
const page = await browser.newPage();
const arq = path.join(root, 'build', 'festival-local.html'); fs.mkdirSync(path.dirname(arq), { recursive: true });
const shot = async (dir, nomeArq, html, h) => {
  fs.mkdirSync(path.join(OUT, dir), { recursive: true });
  await page.setViewportSize({ width: 1080, height: h });
  fs.writeFileSync(arq, `<!doctype html><html><head>${HEAD}</head><body>${html}</body></html>`);
  await page.goto('file://' + arq, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  const fora = await page.evaluate(([W, H]) => [...document.querySelectorAll('.pg *')].filter(e => e.children.length === 0 && e.textContent.trim()).filter(e => { const r = e.getBoundingClientRect(); return r.left < 40 || r.right > W - 40 || r.top < 30 || r.bottom > H - 30; }).map(e => e.textContent.trim().slice(0, 30)), [1080, h]);
  if (fora.length) console.log('⚠', dir, nomeArq, 'borda:', fora);
  await page.screenshot({ path: path.join(OUT, dir, nomeArq + '.png') });
};
for (const [dir, fn] of [['carrossel-1-onde-vai-ser', c1], ['carrossel-2-quinta-tem-fatia', c2], ['carrossel-3-casa-do-thiago', c3]]) {
  const sl = fn(); for (let i = 0; i < sl.length; i++) await shot(dir, String(i + 1).padStart(2, '0'), sl[i], 1350);
  console.log('✓', dir, sl.length);
}
for (const [dir, h] of [['nativo-feed', 1350], ['nativo-stories', 1920]]) { for (const [n, html] of nativos(h)) await shot(dir, n, html, h); console.log('✓', dir); }
await browser.close();
