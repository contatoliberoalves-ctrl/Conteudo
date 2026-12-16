// Molde "Mapas de Ética" (@eticagabaritadanaoba): mapa mental de revisão numa página A4 deitada (1754×1240),
// na identidade da plataforma Desafio Ética Gabaritada (vinho, rosa e branco; Sora + Inter + Caveat; símbolo "E").
// renderMapa(m, raiz) devolve o HTML de uma página; o render.mjs fotografa e gera o PDF.
// Marcação nos textos: **termo** (destaque), !!não!! (vermelho), ==mais cai== (marca-texto), ++certo++ (verde).

export const W = 1754, H = 1240;

export const CORES = {
  vinho: '#812152', framboesa: '#C2366F', ameixa: '#6E2C7F', ambar: '#C27A12', verde: '#2F7A58', coral: '#D0543A',
};
const C = {
  tinta: '#4B1231', escuro: '#351022', mag: '#A23568', rosa: '#D77AA5', rosaClaro: '#FBE6EF', blush: '#FDF2F7',
  corpo: '#24151C', cinza: '#7A6670', verde: '#2F7A58', verm: '#C62828', marca: '#F6C3D8',
};
const BLOCOS = {
  'Advocacia e inscrição': 1, 'Direitos e prerrogativas': 2, 'Sociedade, empregado e honorários': 3, 'Ética e deveres': 4, 'Infrações e OAB': 5,
};
const MARK = '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="4" height="16" rx="1.5" fill="#fff"/><rect x="5" y="4" width="13" height="3.6" rx="1.8" fill="#fff"/><rect x="5" y="16.4" width="13" height="3.6" rx="1.8" fill="#fff"/><rect x="5" y="10.2" width="7.4" height="3.6" rx="1.8" fill="#fff"/><circle cx="16.4" cy="12" r="2.7" fill="#f4a3c4"/></svg>';

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Marcação leve -> HTML
export const md = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<b class="k">$1</b>')
  .replace(/!!(.+?)!!/g, '<b class="n">$1</b>')
  .replace(/==(.+?)==/g, '<mark>$1</mark>')
  .replace(/\+\+(.+?)\+\+/g, '<b class="v">$1</b>');
const faixaMd = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');

export function renderMapa(m, raiz) {
  const emo = k => `file://${raiz}/assets/emoji/${k}.webp`;
  const bon = k => `file://${raiz}/fotos/bonecos/${k}.webp`;
  const ic = (k, cls = 'ic') => `<img class="${cls}" src="${emo(k)}" alt="">`;
  const cor = k => CORES[k] || CORES.vinho;
  const bloco = BLOCOS[m.bloco] || '';

  // ---------- diagrama do centro ----------
  const d = m.diagrama || {};
  let diag = '';
  if (d.tipo === 'fluxo') {
    const ps = d.passos || [];
    diag = `<div class="fluxo n${ps.length}">${ps.map((p, i) => `${i ? '<span class="seta">➜</span>' : ''}<div class="fc" style="--c:${Object.values(CORES)[i % 6]}"><span class="fn">${i + 1}</span><b>${md(p.t)}</b><p class="fit">${md(p.d)}</p></div>`).join('')}</div>`;
  } else if (d.tipo === 'versus') {
    const lado = (l, c, cl) => `<div class="vs ${cl}" style="--c:${c}"><b class="vt">${md(l.t)}</b><ul class="fit">${(l.itens || []).map(t => `<li>${md(t)}</li>`).join('')}</ul></div>`;
    diag = `<div class="versus">${lado(d.a || {}, CORES.vinho, 'va')}<span class="selo">${esc(d.selo || '×')}</span>${lado(d.b || {}, CORES.framboesa, 'vb')}</div>`;
  } else if (d.tipo === 'linha') {
    const ms = d.marcos || [];
    diag = `<div class="linha n${ms.length}"><div class="trilho"></div>${ms.map((x, i) => `<div class="marco ${i % 2 ? 'baixo' : 'cima'}" style="--c:${Object.values(CORES)[i % 6]};--i:${i}"><span class="bol"></span><div class="mc"><b>${md(x.t)}</b><p class="fit">${md(x.d)}</p></div></div>`).join('')}</div>`;
  } else {
    const rs = d.ramos || [];
    const esq = rs.slice(0, Math.ceil(rs.length / 2)), dir = rs.slice(Math.ceil(rs.length / 2));
    const card = (r, i, lado) => `<div class="ramo ${lado}" style="--c:${Object.values(CORES)[i % 6]}"><b>${md(r.t)}</b><p class="fit">${md(r.d)}</p></div>`;
    diag = `<div class="arvore"><svg class="curvas"></svg><div class="col">${esq.map((r, i) => card(r, i, 'e')).join('')}</div><div class="nucleo">${md(d.centro || '')}</div><div class="col">${dir.map((r, i) => card(r, i + esq.length, 'd')).join('')}</div></div>`;
  }

  // ---------- caixas ----------
  const caixa = (cx, i) => {
    const c = cor(cx.cor);
    let corpo;
    if (cx.tabela) {
      const t = cx.tabela;
      corpo = `<table class="tab fit"><thead><tr>${t.cab.map((h, j) => `<th style="background:${j % 2 ? C.mag : C.tinta}">${md(h)}</th>`).join('')}</tr></thead><tbody>${t.linhas.map(l => `<tr>${l.map((v, j) => j ? `<td>${md(v)}</td>` : `<th>${md(v)}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
    } else {
      corpo = `<ul class="itens fit">${(cx.itens || []).map(it => `<li>${ic(it.ic)}<span>${md(it.t)}</span></li>`).join('')}</ul>`;
    }
    return `<div class="caixa${cx.tabela ? ' comtab' : ''}" style="--c:${c}"><div class="aba"><i>${ic(cx.ic)}</i>${esc(cx.rotulo)}</div>${corpo}</div>`;
  };

  const q = m.questao || {};
  const certo = q.gabarito === 'certo';
  const titulo = `<span>${esc(m.tema)}</span>${m.tema2 ? ` <span class="t2">${esc(m.tema2)}</span>` : ''}`;

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@500;600;700;800&family=Caveat:wght@700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
.fit{min-height:0}
html,body{width:${W}px;height:${H}px;background:#fff}
body{font-family:Inter,sans-serif;color:${C.corpo};-webkit-font-smoothing:antialiased}
section.pagina{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:
 radial-gradient(900px 420px at 100% 0%,#fdf0f6 0%,#fff0 70%),radial-gradient(700px 380px at 0% 100%,#fdf0f6 0%,#fff0 70%),#fff}
b.k{color:${C.mag};font-weight:800}
b.n{color:${C.verm};font-weight:800}
b.v{color:${C.verde};font-weight:800}
mark{background:linear-gradient(transparent 52%,${C.marca} 52%,${C.marca} 92%,transparent 92%);color:inherit;font-weight:800;padding:0 2px}
.ic{width:30px;height:30px;flex:none;filter:drop-shadow(0 0 0 #fff) drop-shadow(1.5px 0 0 #fff) drop-shadow(-1.5px 0 0 #fff) drop-shadow(0 1.5px 0 #fff) drop-shadow(0 -1.5px 0 #fff) drop-shadow(0 3px 4px rgba(75,18,49,.22))}

/* cabeçalho */
.cab{position:absolute;left:48px;right:48px;top:0;height:70px;display:flex;align-items:center;justify-content:space-between}
.logo{display:flex;align-items:center;gap:12px}
.logo .mk{width:44px;height:44px;border-radius:13px;background:linear-gradient(145deg,${C.mag},${C.escuro});display:grid;place-items:center;box-shadow:0 6px 14px -6px ${C.tinta}}
.logo .mk svg{width:28px;height:28px}
.logo b{display:block;font:800 19px/1 Sora;color:${C.tinta};letter-spacing:-.3px}
.logo small{display:block;font:600 12.5px/1 Inter;color:${C.mag};margin-top:5px;letter-spacing:.3px}
.cab .meio{font:800 26px/1 Sora;letter-spacing:5px;color:${C.tinta}}
.cab .meio span{color:${C.mag}}
.cab .mat{font:800 14px/1 Sora;letter-spacing:1.5px;text-transform:uppercase;color:${C.tinta};border:2.5px solid ${C.mag};border-radius:8px;padding:9px 14px}
.cab .mat span{color:${C.mag}}
.linhacab{position:absolute;left:0;right:0;top:70px;height:4px;background:linear-gradient(90deg,${C.vinho||'#812152'},#812152 0%,#C2366F 50%,#F2A7C6 100%)}

/* título */
.topo{position:absolute;left:48px;right:48px;top:84px;height:212px}
.deco{position:absolute;left:0;top:6px;width:230px;height:200px}
.deco img{position:absolute;width:74px;height:74px}
.deco img:nth-child(1){left:8px;top:8px;transform:rotate(-12deg)}
.deco img:nth-child(2){left:118px;top:0;width:66px;height:66px;transform:rotate(9deg)}
.deco img:nth-child(3){left:60px;top:96px;width:84px;height:84px;transform:rotate(-4deg)}
.deco .lap{left:160px;top:104px;width:58px;height:58px;transform:rotate(18deg)}
.deco svg{position:absolute;left:0;top:0;width:230px;height:200px;overflow:visible}
.titulo{position:absolute;left:250px;right:250px;top:0;height:150px;display:flex;align-items:center;justify-content:center;text-align:center}
.titulo h1{font:800 112px/1 Sora;letter-spacing:-3px;text-transform:uppercase;color:${C.tinta};white-space:nowrap}
.titulo h1.duas{white-space:nowrap;line-height:.98}.titulo h1.duas .t2{display:block}
.titulo .t2{color:${C.mag}}
.faixa{position:absolute;left:50%;top:160px;transform:translateX(-50%) rotate(-1deg);background:${C.tinta};color:#fff;font:700 23px/1 Sora;padding:12px 26px 13px;box-shadow:5px 5px 0 ${C.mag};white-space:nowrap;letter-spacing:.2px}
.faixa em{font-style:normal;color:#F7B6CF}
.boneco{position:absolute;right:20px;top:-6px;height:222px;transform:scaleX(-1);filter:drop-shadow(-6px 10px 10px rgba(75,18,49,.22))}
.boneco.nf{transform:none;filter:drop-shadow(6px 10px 10px rgba(75,18,49,.22))}

/* faixa do meio */
.meio3{position:absolute;left:48px;right:48px;top:312px;height:270px;display:grid;grid-template-columns:440px 720px 1fr;gap:24px;align-items:center}
.umafrase{height:236px;border:2.5px dashed ${C.tinta};border-radius:16px;padding:42px 24px 18px;position:relative;background:#fff}
.rot{position:absolute;top:-17px;left:20px;display:flex;align-items:center;gap:8px;background:#fff;padding:0 10px;font:800 16px/1 Sora;letter-spacing:1.5px;text-transform:uppercase;color:${C.tinta}}
.rot .ic{width:32px;height:32px}
.umafrase .fit{font:600 20.5px/1.45 Inter;height:100%}
.diag{height:270px;position:relative;display:flex;flex-direction:column}
.diag .dt{font:700 31px/1 Caveat;color:${C.mag};text-align:center;height:34px;transform:rotate(-1.2deg)}
.diag .dc{flex:1;position:relative;margin-top:6px}
.postit{height:250px;background:linear-gradient(170deg,#FFF0F6,#FCE1EC);transform:rotate(1.6deg);padding:30px 24px 16px;box-shadow:0 14px 22px -12px rgba(75,18,49,.35),0 2px 0 rgba(75,18,49,.05);position:relative}
.postit:before{content:"";position:absolute;top:-14px;left:50%;width:120px;height:30px;transform:translateX(-50%) rotate(-3deg);background:rgba(255,206,92,.62);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.postit .star{position:absolute;right:14px;top:12px;width:34px;height:34px}
.postit h3{font:800 16px/1 Sora;letter-spacing:1.5px;text-transform:uppercase;color:${C.tinta};display:inline-block;border-bottom:3px solid ${C.mag};padding-bottom:5px;margin-bottom:12px}
.postit .fit{font:600 18.5px/1.45 Inter;height:172px}

/* diagramas */
.fluxo{position:absolute;inset:14px 0 0;display:flex;align-items:stretch;gap:0}
.fluxo .seta{align-self:center;font-size:22px;color:${C.mag};width:22px;text-align:center;flex:none}
.fc{flex:1;min-width:0;background:linear-gradient(180deg,#fff 55%,color-mix(in srgb,var(--c) 9%,#fff));border:2.5px solid var(--c);border-radius:14px;padding:26px 11px 10px;position:relative;display:flex;flex-direction:column;justify-content:center;box-shadow:0 8px 16px -12px rgba(75,18,49,.4)}
.fc .fn{position:absolute;top:-15px;left:50%;transform:translateX(-50%);width:32px;height:32px;border-radius:50%;background:var(--c);color:#fff;font:800 16px/32px Sora;text-align:center;box-shadow:0 0 0 3px #fff}
.fc b{font:800 17px/1.15 Sora;color:var(--c);display:block;margin-bottom:6px;text-align:center}
.fc .fit{font:500 16px/1.38 Inter;text-align:center;max-height:150px}
.versus{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:26px}
.vs{border-radius:16px;padding:16px 18px;background:color-mix(in srgb,var(--c) 9%,#fff);border:2.5px solid var(--c);display:flex;flex-direction:column}
.vs .vt{display:block;background:var(--c);color:#fff;font:800 17px/1.1 Sora;text-transform:uppercase;letter-spacing:.8px;border-radius:9px;padding:9px 10px;text-align:center;margin-bottom:10px}
.vs ul{list-style:none;flex:1;font:600 15.5px/1.35 Inter}
.vs li{padding-left:18px;position:relative;margin-bottom:7px}
.vs li:before{content:"";position:absolute;left:2px;top:.5em;width:8px;height:8px;border-radius:50%;background:var(--c)}
.selo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-10deg);width:62px;height:62px;border-radius:50%;background:#FFC94D;color:${C.tinta};font:800 26px/62px Sora;text-align:center;box-shadow:0 0 0 5px #fff,0 8px 16px -6px rgba(0,0,0,.35);z-index:2}
.linha{position:absolute;inset:0}
.linha .trilho{position:absolute;left:4px;right:22px;top:50%;height:14px;margin-top:-7px;border-radius:7px;background:linear-gradient(90deg,${C.rosa},${C.mag},${C.tinta})}
.linha .trilho:after{content:"";position:absolute;right:-24px;top:-11px;border:18px solid transparent;border-left:26px solid ${C.tinta};border-right:0}
.marco{position:absolute;top:0;bottom:0;width:var(--w);left:calc(var(--i) * var(--w) + 10px)}
.linha.n3{--w:225px}.linha.n4{--w:172px}.linha.n5{--w:138px}
.marco .bol{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:var(--c);box-shadow:0 0 0 5px #fff}
.marco .mc{position:absolute;left:3px;right:3px;text-align:center;display:flex;flex-direction:column}
.marco.cima .mc{bottom:calc(50% + 20px);top:0;justify-content:flex-end}
.marco.baixo .mc{top:calc(50% + 20px);bottom:0}
.marco .mc b{font:800 19px/1.05 Sora;color:var(--c);display:block;margin-bottom:3px}
.marco .mc .fit{font:500 13.5px/1.3 Inter;max-height:76px}
.marco.cima .mc .fit{order:2}
.arvore{position:absolute;inset:0;display:grid;grid-template-columns:1fr 132px 1fr;gap:34px;align-items:center}
.arvore .curvas{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.arvore .col{display:flex;flex-direction:column;gap:9px;height:100%;justify-content:center;position:relative;z-index:1}
.nucleo{width:132px;height:132px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#7a1d4c,${C.tinta} 70%);border:6px solid ${C.rosa};color:#fff;display:grid;place-items:center;text-align:center;font:800 22px/1.05 Sora;padding:10px;box-shadow:0 12px 24px -10px ${C.tinta};position:relative;z-index:1}
.nucleo b.k{color:#F7B6CF}
.ramo{background:#fff;border-radius:12px;padding:8px 12px;border:2px solid color-mix(in srgb,var(--c) 35%,#fff);box-shadow:0 6px 14px -10px rgba(75,18,49,.45);flex:1;max-height:86px;display:flex;flex-direction:column;justify-content:center;min-height:0}
.ramo.e{border-right:7px solid var(--c)}
.ramo.d{border-left:7px solid var(--c)}
.ramo b{font:800 15px/1.1 Sora;color:var(--c)}
.ramo .fit{font:500 13.5px/1.3 Inter;margin-top:2px}

/* caixas */
.caixas{position:absolute;left:48px;right:48px;top:612px;height:306px;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:minmax(0,1fr);gap:19px}
.caixa{position:relative;min-height:0;border:3px solid var(--c);border-radius:16px;background:linear-gradient(180deg,#fff 45%,color-mix(in srgb,var(--c) 10%,#fff));padding:36px 16px 12px;display:flex;flex-direction:column}
.aba{position:absolute;top:-19px;left:50%;transform:translateX(-50%);background:var(--c);color:#fff;font:800 15px/1 Sora;letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;border-radius:10px;padding:5px 16px 5px 5px;display:flex;align-items:center;gap:9px;box-shadow:0 6px 12px -6px var(--c)}
.aba i{width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center}
.aba i .ic{width:23px;height:23px;filter:none}
.itens{list-style:none;flex:1;display:flex;flex-direction:column;justify-content:space-evenly;font:500 18px/1.36 Inter}
.itens li{display:flex;gap:11px;align-items:flex-start}
.itens li .ic{margin-top:0;width:34px;height:34px}
.caixa.comtab{border-color:${C.tinta};padding:34px 12px 12px}
.tab{width:100%;border-collapse:separate;border-spacing:0;font:500 15px/1.25 Inter;flex:1;border-radius:10px;overflow:hidden;border:2px solid ${C.tinta}}
.tab thead th{color:#fff;font:800 13.5px/1.1 Sora;text-transform:uppercase;letter-spacing:.8px;padding:9px 8px;text-align:left}
.tab tbody th{background:${C.rosaClaro};font:700 14.5px/1.2 Sora;color:${C.tinta};text-align:left;padding:7px 9px;width:52%}
.tab td{padding:7px 9px;border-left:1.5px solid #efd5e1}
.tab tbody tr+tr th,.tab tbody tr+tr td{border-top:1.5px solid #efd5e1}

/* memorização */
.memo{position:absolute;left:0;right:0;top:934px;height:44px;display:flex;align-items:center;justify-content:center;gap:14px}
.memo .eq{font:800 30px/1 Sora;color:${C.rosa}}
.memo .p{font:800 19px/1 Sora;text-transform:uppercase;letter-spacing:1px;padding:11px 18px;border-radius:7px}
.memo .p1{background:${C.tinta};color:#F7B6CF}
.memo .p2{background:${C.mag};color:#fff}
.memo .sep{font:800 26px/1 Sora;color:${C.tinta}}

/* caixas finais */
.finais{position:absolute;left:48px;right:48px;top:1004px;height:166px;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:minmax(0,1fr);gap:19px}
.fim{position:relative;min-height:0;overflow:visible;border:3px solid var(--c);border-radius:14px;background:linear-gradient(180deg,#fff 50%,color-mix(in srgb,var(--c) 8%,#fff));padding:24px 14px 10px}
.fim .aba{left:14px;transform:none;top:-17px;font-size:13.5px;padding:4px 13px 4px 4px}
.fim .aba i{width:27px;height:27px}.fim .aba i .ic{width:20px;height:20px}
.fim .fit{font:500 15.5px/1.36 Inter;height:100%}
.fim.q .fit{padding-right:84px}
.fim.q .af{font-style:italic;font-weight:600}
.gab{display:inline-block;font:800 12.5px/1 Sora;letter-spacing:1px;color:#fff;border-radius:5px;padding:4px 7px 3px;margin:0 3px 0 2px;vertical-align:1px}
.fim.q .bq{position:absolute;right:-16px;bottom:-14px;height:142px;filter:drop-shadow(0 6px 8px rgba(75,18,49,.25))}
.passos{list-style:none;counter-reset:p;display:flex;flex-direction:column;justify-content:space-between}
.passos li{counter-increment:p;display:flex;gap:8px;align-items:flex-start}
.passos li:before{content:counter(p);flex:none;width:21px;height:21px;border-radius:50%;background:var(--c);color:#fff;font:800 12px/21px Sora;text-align:center;margin-top:1px}

/* rodapé */
.rodape{position:absolute;left:48px;right:48px;top:1184px;height:44px;border-top:2px dashed #d9c6cf;display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:6px}
.fix{display:flex;align-items:center;gap:14px;font:600 14.5px/1.2 Inter;white-space:nowrap}
.fix .ic{width:30px;height:30px}
.fix b{font:800 14.5px/1 Sora;color:${C.tinta};letter-spacing:1px}
.fix span{display:flex;align-items:center;gap:7px}
.fix span:before{content:"";width:16px;height:16px;border:2px solid ${C.tinta};border-radius:4px;flex:none}
.base{font:500 12.5px/1.3 Inter;color:${C.cinza};text-align:right;max-width:600px}
</style></head><body>
<section class="pagina">
  <header class="cab">
    <div class="logo"><span class="mk">${MARK}</span><div><b>Ética Gabaritada</b><small>com Líbero · OAB</small></div></div>
    <div class="meio">MAPAS DO DESAFIO · <span>ÉTICA OAB</span></div>
    <div class="mat">${bloco ? `Bloco ${bloco} · ` : ''}<span>${esc(m.bloco || 'Ética')}</span></div>
  </header>
  <div class="linhacab"></div>

  <div class="topo">
    <div class="deco">
      <svg viewBox="0 0 230 200"><g fill="none" stroke="${C.rosa}" stroke-width="4" stroke-linecap="round"><path d="M196 34l14-8M200 50l18 0M194 66l14 8"/><path d="M28 120q-10 20 4 40" stroke-dasharray="2 9"/></g></svg>
      ${(m.decor || []).slice(0, 3).map(k => `<img src="${emo(k)}" class="ic" alt="">`).join('')}
      <img class="ic lap" src="${emo('lapis')}" alt="">
    </div>
    <div class="titulo"><h1 id="tit">${titulo}</h1></div>
    <div class="faixa">${faixaMd(m.faixa)}</div>
    <img class="boneco${m.boneco === 'apontando_direita' ? '' : ' nf'}" src="${bon(m.boneco || 'apontando_direita')}" alt="">
  </div>

  <div class="meio3">
    <div class="umafrase"><div class="rot">${ic('lampada')}Em uma frase</div><p class="fit">${md(m.frase)}</p></div>
    <div class="diag"><div class="dt">${esc(d.titulo || '')}</div><div class="dc">${diag}</div></div>
    <div class="postit">${ic('estrela2', 'ic star')}<h3>O que a banca quer</h3><p class="fit">${md(m.banca)}</p></div>
  </div>

  <div class="caixas">${(m.caixas || []).map(caixa).join('')}</div>

  <div class="memo"><span class="eq">≡</span><span class="p p1">${md(m.memo?.a)}</span><span class="sep">${esc(m.memo?.sep || '·')}</span><span class="p p2">${md(m.memo?.b)}</span><span class="eq">≡</span></div>

  <div class="finais">
    <div class="fim q" style="--c:${C.tinta}"><div class="aba"><i>${ic('alvo')}</i>Como cai na questão</div>
      <p class="fit"><span class="af">"${md(q.afirmativa)}"</span> <span class="gab" style="background:${certo ? C.verde : C.verm}">${certo ? 'CERTO' : 'ERRADO'}</span> ${md(q.explica)}</p>
      <img class="bq" src="${bon(certo ? 'certo' : 'errado')}" alt=""></div>
    <div class="fim" style="--c:${CORES.framboesa}"><div class="aba"><i>${ic('professor')}</i>Exemplo do Líbero</div><p class="fit">${md(m.exemplo)}</p></div>
    <div class="fim" style="--c:${C.verm}"><div class="aba"><i>${ic('alerta')}</i>Cuidado: pegadinha</div><p class="fit">${md(m.pegadinha)}</p></div>
    <div class="fim" style="--c:${CORES.ameixa}"><div class="aba"><i>${ic('cerebro')}</i>Passo mental</div><ol class="fit passos">${(m.passos || []).map(p => `<li>${md(p)}</li>`).join('')}</ol></div>
  </div>

  <footer class="rodape">
    <div class="fix">${ic('alvo')}<b>PARA FIXAR:</b>${(m.fixar || []).map(f => `<span>${esc(f)}</span>`).join('')}</div>
    <div class="base fit1">${esc(m.base)}</div>
  </footer>
</section>
<script>
(async () => {
  await document.fonts.ready;
  const avisos = [];
  // título: encolhe para caber numa linha; se ficar pequeno demais, vai para duas
  const h = document.getElementById('tit'), box = h.parentElement;
  let fs = 112;
  while (h.scrollWidth > box.clientWidth && fs > 76) { fs -= 2; h.style.fontSize = fs + 'px'; }
  if (h.scrollWidth > box.clientWidth) {
    h.classList.add('duas'); fs = 100; h.style.fontSize = fs + 'px';
    while ((h.scrollHeight > box.clientHeight || h.scrollWidth > box.clientWidth) && fs > 46) { fs -= 2; h.style.fontSize = fs + 'px'; }
  }
  // faixa
  const fx = document.querySelector('.faixa');
  if (fx.offsetWidth > 900) avisos.push('faixa longa demais');
  // árvore: curvas do núcleo aos cartões
  const arv = document.querySelector('.arvore');
  if (arv) {
    const svg = arv.querySelector('.curvas'), R = arv.getBoundingClientRect(), n = arv.querySelector('.nucleo').getBoundingClientRect();
    const cx = n.left + n.width / 2 - R.left, cy = n.top + n.height / 2 - R.top;
    let p = '';
    arv.querySelectorAll('.ramo').forEach(r => {
      const b = r.getBoundingClientRect(), esq = r.classList.contains('e');
      const x = (esq ? b.right : b.left) - R.left, y = b.top + b.height / 2 - R.top;
      const x0 = cx + (esq ? -1 : 1) * n.width / 2 * .9;
      const c = getComputedStyle(r).getPropertyValue('--c');
      p += '<path d="M' + x0 + ' ' + cy + ' C ' + (x0 + x) / 2 + ' ' + cy + ', ' + (x0 + x) / 2 + ' ' + y + ', ' + x + ' ' + y + '" stroke="' + c + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    });
    svg.innerHTML = p;
  }
  // encolhe os textos que vazam (mínimo 12px)
  const vaza = el => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1;
  const alvoDe = el => el.closest('.ramo,.mc,.vs,.fc,.caixa,.fim,.umafrase,.postit') || el;
  for (const el of document.querySelectorAll('.fit')) {
    const cont = el.closest('.ramo,.mc') ? el.closest('.ramo,.mc') : el;
    let f = parseFloat(getComputedStyle(el).fontSize);
    const test = () => el.closest('.ramo') ? vaza(el.closest('.ramo')) : el.closest('.mc') ? (el.closest('.mc').scrollHeight > el.closest('.mc').clientHeight + 1) : vaza(el);
    while (test() && f > 12) { f -= .5; el.style.fontSize = f + 'px'; }
    if (test()) avisos.push('vazou: ' + (alvoDe(el).className) + ' · ' + el.textContent.slice(0, 50));
  }
  // caixas com itens: confere a altura da caixa
  document.querySelectorAll('.caixa').forEach(c => { if (c.scrollHeight > c.clientHeight + 2) avisos.push('caixa vazou: ' + c.textContent.trim().slice(0, 40)); });
  const fix = document.querySelector('.rodape');
  if (fix.scrollWidth > fix.clientWidth + 1) avisos.push('rodapé vazou');
  window.__avisos = avisos; window.__pronto = true;
})();
</script>
</body></html>`;
}
