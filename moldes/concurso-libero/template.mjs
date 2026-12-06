// Molde "Concurso com Líbero" (plataforma de cursos para concursos): identidade da plataforma (degradê verde →
// petróleo → ciano sobre preto, símbolo "L com visto", Sora) com o jeito do Carrossel Libero do insta pessoal
// (títulos em Big Shoulders caixa alta, [[palavra]] em caixa, granulado; rodapé só com o @).
// Três estilos de carrossel (`estilo`): "alternado" (páginas alternando verde e branco, como o Carrossel Libero),
// "claro" (capa e fim verdes, conteúdo em papel claro) e "ficha" (ficha branca do edital sobre fundo petróleo).
// Fundos em cores fixas (verde, petróleo, papel), no máximo um degradê leve entre dois verdes.
// `tipo: "post"` gera a tela única. Tipos de slide: capa, numeros, comparativo, datas, lista, blocos, texto, cta.

export const W = 1080, H = 1350;
const M = 90;
export const COR = { verde: '#00A651', ciano: '#00D2C8', petroleo: '#04312C', preto: '#020B0A', menta: '#B9FFF1', papel: '#F3F7F5', tinta: '#06201C', cinza: '#5E7A74', aviso: '#FFB511', erro: '#FF5A5F' };
export const DEG = `radial-gradient(60% 75% at 0% 0%,#00B85A 0%,rgba(0,150,80,.55) 40%,transparent 75%),radial-gradient(70% 70% at 62% 108%,#14F0E4 0%,#00C2BA 22%,rgba(0,140,135,.6) 50%,transparent 78%),radial-gradient(55% 55% at 100% 0%,#010807 0%,transparent 70%),linear-gradient(160deg,#03703F 0%,#035C4E 38%,#02443F 62%,#010D0C 100%)`;
const DEGH = `linear-gradient(100deg,${COR.verde},${COR.ciano})`;
// Fundos dos posts: cores fixas da marca, no máximo um degradê leve entre dois verdes (sem brilhos).
// O degradê cheio da plataforma (DEG) fica só para capas de curso e telas da plataforma.
const VERDE_BG = 'linear-gradient(165deg,#0BA457 0%,#078A4A 100%)';
const PETROLEO_BG = '#062A26';
export const FONTES = 'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Sora:wght@300;400;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap';
const T = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-.005em";
const S = "font-family:'Sora',sans-serif", I = "font-family:'Inter',sans-serif";
export const PERFIL = '@concursocomlibero';
const RUIDO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .35 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const textura = escuro => `<div style="position:absolute;inset:0;pointer-events:none;background-image:${RUIDO};opacity:${escuro ? .5 : .45};mix-blend-mode:${escuro ? 'overlay' : 'multiply'};z-index:20"></div>`;

export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lista = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const dois = n => String(n).padStart(2, '0');
// **negrito** e [[caixa]] (fundo sólido, como no insta pessoal).
const rico = (s, t) => esc(s).replace(/\*\*(.+?)\*\*/g, `<b style="font-weight:800;color:${t.forte}">$1</b>`)
  .replace(/\[\[(.+?)\]\]/g, `<span style="background:${t.caixaBg};color:${t.caixaTxt};padding:0 .12em;box-decoration-break:clone;-webkit-box-decoration-break:clone">$1</span>`);
const linhas = (v, t) => lista(v).map(l => rico(l, t)).join('<br>');

let gid = 0;
export const simbolo = (px, fundo = 'deg', traco = '#fff') => {
  const id = `s${++gid}`;
  return `<svg width="${px}" height="${px}" viewBox="0 0 100 100" style="flex:none;display:block"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00B85A"/><stop offset=".55" stop-color="#009A8C"/><stop offset="1" stop-color="#14E6DA"/></linearGradient></defs>
    <rect x="2" y="2" width="96" height="96" rx="28" fill="${fundo === 'deg' ? `url(#${id})` : fundo}"/>
    <path d="M34 22 V66 H58 L76 34" fill="none" stroke="${traco}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="76" cy="20" r="5.5" fill="${traco}" opacity=".9"/></svg>`;
};
export const marca = (px = 30, cor = '#fff', sub = COR.menta) => `<div style="display:inline-flex;align-items:center;gap:${px * .3}px">${simbolo(px * 1.25)}
  <div style="display:flex;flex-direction:column;line-height:1"><span style="${S};font-weight:600;font-size:${px * .36}px;letter-spacing:.22em;text-transform:uppercase;color:${sub}">Concurso com</span><span style="${S};font-weight:800;font-size:${px}px;letter-spacing:-.035em;color:${cor};margin-top:${px * .08}px">Líbero</span></div></div>`;

// Temas: escuro (degradê), claro (papel) e ficha (cartão branco sobre petróleo).
const TEMA = {
  escuro: { bg: VERDE_BG, tit: '#fff', txt: '#EFFFF6', forte: '#fff', acento: '#CFFFE4', caixaBg: COR.petroleo, caixaTxt: '#fff', card: 'rgba(3,40,32,.22)', cardBorda: 'rgba(255,255,255,.2)', linha: 'rgba(255,255,255,.3)', mute: 'rgba(239,255,246,.75)', escuro: true, anel: COR.petroleo, cab: COR.petroleo, num1: COR.petroleo, num2: 'rgba(3,40,32,.35)', ponto: COR.petroleo, contorno: '#fff' },
  claro: { bg: COR.papel, tit: COR.tinta, txt: '#1E3A35', forte: COR.tinta, acento: '#078A4A', caixaBg: '#0BA457', caixaTxt: '#fff', card: '#fff', cardBorda: '#D7E6E2', linha: '#CFE0DB', mute: COR.cinza, escuro: false, anel: '#0BA457', cab: COR.tinta, num1: '#0BA457', num2: COR.tinta, ponto: '#0BA457', contorno: '#0BA457' },
};
TEMA.ficha = { ...TEMA.claro, bg: '#fff', card: COR.papel };

// ---------- Blocos de conteúdo (usados pelos três estilos) ----------
const kicker = (s, t) => s ? `<div style="${S};font-size:22px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:${t.acento}">${esc(s)}</div>` : '';
const titulo = (v, t, px = 92) => `<div style="${T};font-size:${px}px;line-height:1.02;color:${t.tit};margin-top:14px">${linhas(v, t)}</div>`;
const fonte = (s, t) => s ? `<div style="${I};font-size:21px;line-height:1.4;color:${t.mute};margin-top:26px">${esc(s)}</div>` : '';
const CONTEUDO = {
  numeros: (s, t) => `${kicker(s.kicker, t)}${titulo(s.titulo, t, s.ts || 92)}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:46px">${lista(s.itens).map(x => `<div style="background:${t.card};border:1px solid ${t.cardBorda};border-radius:24px;padding:34px 30px 30px">
      <div style="${T};font-size:${x.px || 100}px;line-height:.9;color:${t.tit}">${esc(x.n)}</div>
      <div style="${I};font-size:28px;font-weight:600;line-height:1.35;color:${t.txt};margin-top:12px">${rico(x.rot, t)}</div></div>`).join('')}</div>${fonte(s.fonte, t)}`,
  comparativo: (s, t) => `${kicker(s.kicker, t)}${titulo(s.titulo, t, s.ts || 84)}
    <div style="margin-top:34px;border-radius:24px;overflow:hidden;border:1px solid ${t.cardBorda}">
      <div style="display:grid;grid-template-columns:200px 1fr 1fr;background:${t.cab};${S};font-size:24px;font-weight:700;color:#fff">
        <span style="padding:18px 20px"></span>${lista(s.colunas).map((c, i) => `<span style="padding:18px 20px;border-left:1px solid rgba(255,255,255,.18);color:#fff">${esc(c)}</span>`).join('')}</div>
      ${lista(s.linhas).map((l, i) => `<div style="display:grid;grid-template-columns:200px 1fr 1fr;background:${i % 2 ? (t.escuro ? 'rgba(3,40,32,.14)' : t.card) : (t.escuro ? 'rgba(3,40,32,.26)' : (t === TEMA.claro ? '#E9F2EF' : '#fff'))};border-top:1px solid ${t.cardBorda}">
        <span style="padding:20px 20px;${S};font-size:18px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${t.acento}">${esc(l[0])}</span>
        ${l.slice(1).map(c => `<span style="padding:20px 20px;border-left:1px solid ${t.cardBorda};${I};font-size:26px;font-weight:600;line-height:1.3;color:${t.txt}">${rico(c, t)}</span>`).join('')}</div>`).join('')}
    </div>${fonte(s.fonte, t)}`,
  datas: (s, t) => `${kicker(s.kicker, t)}${titulo(s.titulo, t, s.ts || 92)}
    <div style="position:relative;margin-top:40px;padding-left:46px">
      <div style="position:absolute;left:13px;top:12px;bottom:12px;width:4px;border-radius:4px;background:${t.linha}"></div>
      ${lista(s.itens).map(x => `<div style="position:relative;margin-bottom:34px">
        <span style="position:absolute;left:-46px;top:6px;width:30px;height:30px;border-radius:50%;background:${x.destaque ? t.ponto : (t.escuro ? '#0BA457' : '#fff')};border:4px solid ${x.destaque ? '#fff' : t.ponto}"></span>
        <div style="${T};font-size:58px;line-height:1;color:${x.destaque ? t.tit : t.acento}">${esc(x.data)}</div>
        <div style="${I};font-size:29px;font-weight:600;line-height:1.35;color:${t.txt};margin-top:6px">${rico(x.t, t)}</div></div>`).join('')}
    </div>${fonte(s.fonte, t)}`,
  lista: (s, t) => `${kicker(s.kicker, t)}${titulo(s.titulo, t, s.ts || 92)}
    <div style="display:flex;flex-direction:column;gap:18px;margin-top:40px">${lista(s.itens).map((x, i) => `<div style="display:grid;grid-template-columns:84px 1fr;gap:20px;align-items:start;background:${t.card};border:1px solid ${t.cardBorda};border-radius:22px;padding:26px 28px">
      <span style="${T};font-size:64px;line-height:.85;color:transparent;-webkit-text-stroke:2px ${t.contorno}">${dois(i + 1)}</span>
      <div><div style="${S};font-size:32px;font-weight:700;line-height:1.25;color:${t.tit}">${rico(x.t, t)}</div>${x.d ? `<div style="${I};font-size:25px;line-height:1.4;color:${t.txt};margin-top:6px">${rico(x.d, t)}</div>` : ''}</div></div>`).join('')}</div>${fonte(s.fonte, t)}`,
  // Blocos da prova: cada bloco com o número de questões em destaque e as matérias.
  blocos: (s, t) => `${kicker(s.kicker, t)}${titulo(s.titulo, t, s.ts || 88)}
    <div style="display:flex;flex-direction:column;gap:16px;margin-top:34px">${lista(s.itens).map(x => `<div style="display:grid;grid-template-columns:150px 1fr;background:${t.card};border:1px solid ${t.cardBorda};border-radius:22px;overflow:hidden">
      <div style="background:${x.elim ? t.num1 : t.num2};display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px 0;color:#fff"><span style="${T};font-size:76px;line-height:.85">${esc(x.n)}</span><span style="${S};font-size:15px;font-weight:700;letter-spacing:.18em">QUESTÕES</span></div>
      <div style="padding:24px 26px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px"><span style="${S};font-size:31px;font-weight:800;color:${t.tit}">${esc(x.nome)}</span><span style="${S};font-size:15px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${x.elim ? t.acento : t.mute};white-space:nowrap">${x.elim ? 'eliminatório' : 'classificatório'}</span></div>
        <div style="${I};font-size:24px;line-height:1.42;color:${t.txt};margin-top:8px">${rico(x.d, t)}</div></div></div>`).join('')}</div>${fonte(s.fonte, t)}`,
  texto: (s, t) => `${kicker(s.kicker, t)}${titulo(s.titulo, t, s.ts || 96)}
    ${lista(s.paragrafos).map(p => `<p style="${I};font-size:33px;line-height:1.45;color:${t.txt};margin:32px 0 0">${rico(p, t)}</p>`).join('')}
    ${s.destaque ? `<div style="margin-top:36px;border-left:8px solid ${t.escuro ? COR.petroleo : '#0BA457'};background:${t.card};border-radius:0 22px 22px 0;padding:22px 28px;${S};font-size:31px;font-weight:700;line-height:1.35;color:${t.tit}">${rico(s.destaque, t)}</div>` : ''}${fonte(s.fonte, t)}`,
};

// ---------- Moldura de cada estilo ----------
// Cada página leva só um sinal da marca: o logo no topo (capa, CTA e tela única) ou o @ no rodapé (miolo).
const topo = t => `<div style="position:absolute;left:0;right:0;top:70px;display:flex;justify-content:center;z-index:5">${marca(30, t.escuro ? '#fff' : COR.tinta, t.escuro ? COR.menta : '#078A4A')}</div>`;
const rodape = t => `<div style="position:absolute;left:${M}px;bottom:62px;${I};font-size:24px;font-weight:600;letter-spacing:.06em;color:${t.escuro ? 'rgba(255,255,255,.8)' : COR.cinza};z-index:15">${PERFIL}</div>`;
const secao = (bg, corpo) => `<section style="background:${bg}">${corpo}</section>`;
// Relógio-despertador (elemento de urgência da capa).
const relogio = (px, cor, fundo) => `<svg width="${px}" height="${px}" viewBox="0 0 100 100" style="display:block"><path d="M16 26 L28 14 M84 26 L72 14" stroke="${cor}" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="55" r="34" fill="${fundo}" stroke="${cor}" stroke-width="8"/><path d="M50 36 V56 L64 64" fill="none" stroke="${cor}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 92 L34 84 M72 92 L66 84" stroke="${cor}" stroke-width="8" stroke-linecap="round"/></svg>`;
// Capa: só o título (centralizado) e, se houver, o alerta de prazo. Fundo verde (alternado), papel (claro) ou petróleo (ficha).
const CAPA_BG = { alternado: [VERDE_BG, TEMA.escuro], claro: [COR.papel, TEMA.claro], ficha: [PETROLEO_BG, { ...TEMA.escuro, caixaBg: '#0BA457' }] };
// Capas com elemento gráfico (`visual` na capa), para chamar atenção no feed:
// numero (número gigante vazado + título), trio (três fichas lado a lado com "?"), versus (duas metades com o
// selo VS), contagem (folhinha de calendário com os dias que faltam) e curva (gráfico da curva do esquecimento
// com as revisões). Campos comuns: pre, titulo, ts, sub; e os do visual: numero, numeroSub | fichas [{sigla, nome}]
// | lados [a, b] | dias, diasRotulo, data | rotulos (eixo).
const CAPAS = {
  numero: (s, t) => `<div style="${T};font-size:${s.tn || 470}px;line-height:.8;color:transparent;-webkit-text-stroke:5px ${t.escuro ? '#fff' : '#0BA457'};letter-spacing:-.02em">${esc(s.numero)}</div>
    ${s.numeroSub ? `<div style="display:inline-block;margin-top:24px;${S};font-size:30px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;background:${t.escuro ? COR.petroleo : COR.tinta};color:#fff;padding:12px 24px;border-radius:12px">${esc(s.numeroSub)}</div>` : ''}
    <div style="${T};font-size:${s.ts || 110}px;line-height:1.02;color:${t.tit};margin-top:40px">${linhas(s.titulo, t)}</div>`,
  trio: (s, t) => `<div style="${T};font-size:${s.ts || 130}px;line-height:1.02;color:${t.tit}">${linhas(s.titulo, t)}</div>
    <div style="display:flex;justify-content:center;gap:26px;margin-top:64px">${lista(s.fichas).map((f, i) => `<div style="width:270px;background:#fff;border-radius:26px;padding:34px 14px 30px;box-shadow:0 26px 50px rgba(0,0,0,.28);transform:rotate(${[-5, 0, 5][i] || 0}deg) translateY(${[20, 0, 20][i] || 0}px)">
      <div style="${T};font-size:104px;line-height:.9;color:${['#0BA457', COR.petroleo, '#078A4A'][i]}">${esc(f.sigla)}</div>
      <div style="${I};font-size:23px;font-weight:600;line-height:1.3;color:#1E3A35;margin-top:14px">${esc(f.nome)}</div></div>`).join('')}</div>`,
  versus: (s, t) => `<div style="${T};font-size:${s.ts || 120}px;line-height:1.02;color:${t.tit}">${linhas(s.titulo, t)}</div>
    <div style="position:relative;display:grid;grid-template-columns:1fr 1fr;margin-top:60px;border-radius:30px;overflow:hidden;box-shadow:0 26px 50px rgba(0,0,0,.3)">
      ${lista(s.lados).map((l, i) => `<div style="background:${i ? COR.petroleo : '#fff'};padding:70px 20px;${T};font-size:118px;line-height:.95;color:${i ? '#fff' : COR.tinta}">${linhas(l, TEMA.claro)}</div>`).join('')}
      <div style="position:absolute;left:50%;top:50%;width:150px;height:150px;transform:translate(-50%,-50%) rotate(-8deg);border-radius:50%;background:#FFB511;border:8px solid #fff;display:flex;align-items:center;justify-content:center;${T};font-size:76px;color:${COR.tinta}">VS</div></div>`,
  contagem: (s, t) => `<div style="display:flex;justify-content:center"><div style="width:470px;background:#fff;border-radius:34px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.32);transform:rotate(-4deg)">
      <div style="position:relative;background:${COR.petroleo};padding:26px 0 20px;${S};font-size:30px;font-weight:800;letter-spacing:.2em;color:#fff">${esc(s.data || '')}
        ${[.25, .75].map(x => `<span style="position:absolute;top:-14px;left:${x * 100}%;width:22px;height:46px;margin-left:-11px;border-radius:11px;background:#9FB7B1;border:4px solid #fff"></span>`).join('')}</div>
      <div style="${T};font-size:${s.tdias || 300}px;line-height:.95;color:${COR.tinta};padding-top:20px">${esc(s.dias)}</div>
      <div style="${S};font-size:34px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#D93A30;padding-bottom:34px">${esc(s.diasRotulo || 'dias')}</div></div></div>
    <div style="${T};font-size:${s.ts || 110}px;line-height:1.02;color:${t.tit};margin-top:60px">${linhas(s.titulo, t)}</div>`,
  // Pilha: título e as normas novas como folhas espalhadas na mesa (sigla grande, órgão e ano), com o selo
  // amarelo redondo (`selo`, linhas). Campos: titulo, ts, folhas [{sigla, nome}] (até 4), selo, pilhaH.
  pilha: (s, t) => {
    const pos = [[-30, 0, -9], [430, -20, 6], [-10, 250, 5], [450, 240, -7]];
    const cores = ['#0BA457', COR.petroleo, '#078A4A', '#0BA457'];
    return `<div style="${T};font-size:${s.ts || 120}px;line-height:1.02;color:${t.tit}">${linhas(s.titulo, t)}</div>
    <div style="position:relative;height:${s.pilhaH || 560}px;margin:56px auto 0;width:880px;text-align:left">
      ${lista(s.folhas).slice(0, 4).map((f, i) => `<div style="position:absolute;left:${pos[i][0] + 20}px;top:${pos[i][1] + 20}px;width:440px;background:#fff;border-radius:18px;box-shadow:0 26px 50px rgba(0,0,0,.35);transform:rotate(${pos[i][2]}deg);overflow:hidden">
        <div style="background:${cores[i]};${S};font-size:20px;font-weight:800;letter-spacing:.2em;color:#fff;padding:12px 26px">${esc(s.rotuloFolha || "NOVIDADE")}</div>
        <div style="padding:20px 26px 26px"><div style="${T};font-size:92px;line-height:.9;color:${COR.tinta}">${esc(f.sigla)}</div>
        <div style="${I};font-size:24px;font-weight:600;line-height:1.3;color:#1E3A35;margin-top:10px">${esc(f.nome)}</div>
        ${[0, 1, 2].map(k => `<div style="height:8px;border-radius:4px;background:#E3ECE9;margin-top:12px;width:${[90, 70, 80][k]}%"></div>`).join('')}</div></div>`).join('')}
      ${s.selo ? `<div style="position:absolute;right:${s.seloR ?? -50}px;top:${s.seloY ?? 430}px;width:230px;height:230px;border-radius:50%;background:#FFB511;border:8px solid #fff;box-shadow:0 20px 40px rgba(0,0,0,.35);transform:rotate(12deg);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;${T};font-size:52px;line-height:.92;color:${COR.tinta};z-index:3">${lista(s.selo).map(esc).join('<br>')}</div>` : ''}
    </div>`;
  },
  // Mapas: título e três folhas de mapa mental em leque (cabeçalho com a matéria e um mapinha desenhado),
  // com o selo amarelo (`selo`, linhas). Campos: titulo, ts, folhas [nomes] (3), selo.
  mapas: (s, t) => {
    const cores = ['#0BA457', COR.petroleo, '#FFB511'];
    const mini = c => `<svg viewBox="0 0 300 300" width="100%" style="display:block"><g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round">
      <path d="M150 150 C110 150 100 60 60 60"/><path d="M150 150 C110 150 100 150 60 150"/><path d="M150 150 C110 150 100 240 60 240"/>
      <path d="M150 150 C190 150 200 60 240 60"/><path d="M150 150 C190 150 200 150 240 150"/><path d="M150 150 C190 150 200 240 240 240"/></g>
      ${[[10, 40], [10, 130], [10, 220], [240, 40], [240, 130], [240, 220]].map(([x, y], k) => `<rect x="${x}" y="${y}" width="56" height="40" rx="8" fill="#fff" stroke="${k % 2 ? COR.petroleo : '#0BA457'}" stroke-width="4"/><rect x="${x}" y="${y}" width="56" height="12" rx="4" fill="${k % 2 ? COR.petroleo : '#0BA457'}"/>`).join('')}
      <circle cx="150" cy="150" r="46" fill="${c}"/><rect x="122" y="140" width="56" height="8" rx="4" fill="#fff"/><rect x="132" y="154" width="36" height="7" rx="3.5" fill="#fff" opacity=".7"/></svg>`;
    const pos = [[-6, 40, -10], [0, 0, 0], [6, 40, 10]];
    return `<div style="${T};font-size:${s.ts || 130}px;line-height:1;color:${t.tit}">${linhas(s.titulo, t)}</div>
    <div style="position:relative;display:flex;justify-content:center;gap:0;margin-top:70px;height:${s.pilhaH || 500}px">
      ${lista(s.folhas).slice(0, 3).map((f, i) => `<div style="width:330px;margin:0 -24px;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.4);transform:rotate(${pos[i][2]}deg) translateY(${pos[i][1]}px);z-index:${i === 1 ? 3 : 1};align-self:flex-start">
        <div style="background:${cores[i]};${S};font-size:22px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${i === 2 ? COR.tinta : '#fff'};padding:14px 0">${esc(f)}</div>
        <div style="padding:26px 24px 18px">${mini(cores[i] === '#FFB511' ? '#E09A00' : cores[i])}</div>
        ${[0, 1].map(k => `<div style="height:9px;border-radius:5px;background:#E3ECE9;margin:0 30px 14px;width:${[70, 50][k]}%"></div>`).join('')}</div>`).join('')}
      ${s.selo ? `<div style="position:absolute;right:${s.seloR ?? -30}px;top:${s.seloY ?? -40}px;width:220px;height:220px;border-radius:50%;background:#FFB511;border:8px solid #fff;box-shadow:0 20px 40px rgba(0,0,0,.35);transform:rotate(12deg);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;${T};font-size:${s.seloPx || 40}px;line-height:.92;color:${COR.tinta};z-index:5">${lista(s.selo).map(esc).join('<br>')}</div>` : ''}
    </div>`;
  },
  // Chat: título e uma conversa com IA em balões (pergunta do aluno à direita, resposta da IA à esquerda com um trecho
  // riscado em vermelho e o selo "não existe"). Campos: titulo, ts, pergunta, resposta, errado (trecho da resposta), selo.
  chat: (s, t) => `<div style="${T};font-size:${s.ts || 120}px;line-height:1;color:${t.tit}">${linhas(s.titulo, t)}</div>
    <div style="position:relative;width:860px;margin:56px auto 0;text-align:left;${I}">
      <div style="margin-left:auto;width:max-content;max-width:600px;background:${COR.petroleo};color:#fff;border-radius:34px 34px 8px 34px;padding:22px 30px;font-size:32px;font-weight:600;line-height:1.3">${esc(s.pergunta)}</div>
      <div style="display:flex;gap:18px;align-items:flex-end;margin-top:26px">
        <div style="flex:none;width:74px;height:74px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:40px;box-shadow:0 10px 24px rgba(0,0,0,.25)">✦</div>
        <div style="position:relative;max-width:720px;background:#fff;color:${COR.tinta};border-radius:34px 34px 34px 8px;padding:24px 30px;font-size:31px;line-height:1.38;box-shadow:0 20px 40px rgba(0,0,0,.28)">${esc(s.resposta).replace(esc(s.errado || '¤'), `<span style="background:#FFE1E2;color:#C8262C;font-weight:800;text-decoration:line-through;text-decoration-thickness:4px">${esc(s.errado)}</span>`)}
          ${s.selo ? `<div style="position:absolute;right:-30px;top:-46px;transform:rotate(9deg);border:6px solid #E5484D;color:#E5484D;background:rgba(255,255,255,.92);border-radius:14px;padding:6px 18px;${T};font-size:44px;line-height:1">${esc(s.selo)}</div>` : ''}</div></div></div>`,
  // Resultado: título e a lista de aprovados de um edital (folha branca com linhas cinza) com um nome em destaque
  // marcado em verde e o carimbo. Campos: titulo, ts, cabecalho, destaque, carimbo.
  resultado: (s, t) => `<div style="${T};font-size:${s.ts || 130}px;line-height:1;color:${t.tit}">${linhas(s.titulo, t)}</div>
    <div style="position:relative;width:780px;margin:60px auto 0;background:#fff;border-radius:22px;padding:30px 36px 40px;box-shadow:0 30px 60px rgba(0,0,0,.32);transform:rotate(-2.5deg);text-align:left">
      <div style="${S};font-size:22px;font-weight:800;letter-spacing:.16em;color:${COR.cinza};text-transform:uppercase">${esc(s.cabecalho || 'Resultado final · aprovados')}</div>
      ${[1, 2, 3, 4, 5, 6].map(k => k === 4 ? `<div style="display:flex;align-items:center;gap:18px;margin-top:18px;background:#C9F5DD;border-radius:10px;padding:10px 14px;margin-left:-14px;margin-right:-14px"><span style="${T};font-size:40px;color:${COR.tinta}">${String(k).padStart(2, '0')}</span><span style="${S};font-size:32px;font-weight:800;color:${COR.tinta}">${esc(s.destaque || 'Você')}</span><span style="margin-left:auto;font-size:34px">✓</span></div>`
        : `<div style="display:flex;align-items:center;gap:18px;margin-top:18px"><span style="${T};font-size:34px;color:#9FB7B1">${String(k).padStart(2, '0')}</span><span style="height:14px;border-radius:7px;background:#E3ECE9;width:${[60, 72, 50, 0, 66, 55][k - 1]}%"></span></div>`).join('')}
      ${s.carimbo ? `<div style="position:absolute;right:-40px;bottom:-34px;transform:rotate(-12deg);border:7px solid #0BA457;color:#0BA457;background:rgba(255,255,255,.9);border-radius:16px;padding:8px 22px;${T};font-size:56px;line-height:1">${esc(s.carimbo)}</div>` : ''}
    </div>`,
  // Grifo: título e uma folha de PDF com todas as linhas pintadas de marca-texto, o marca-texto inclinado e o
  // carimbo vermelho (`carimbo`). Campos: titulo, ts, carimbo.
  grifo: (s, t) => `<div style="${T};font-size:${s.ts || 120}px;line-height:1;color:${t.tit}">${linhas(s.titulo, t)}</div>
    <div style="position:relative;width:720px;margin:60px auto 0;background:#fff;border-radius:16px;padding:36px 40px 44px;box-shadow:0 30px 60px rgba(0,0,0,.3);transform:rotate(2deg);text-align:left">
      ${[92, 84, 96, 70, 88, 90, 62, 80].map((w, k) => `<div style="position:relative;height:16px;margin:${k ? 26 : 0}px 0 0;width:${w}%;border-radius:8px;background:#C9D6D2"><div style="position:absolute;left:-8px;right:-8px;top:-10px;bottom:-10px;background:rgba(255,229,0,.65);border-radius:4px;transform:rotate(${k % 2 ? .6 : -.5}deg)"></div></div>`).join('')}
      <div style="position:absolute;right:-70px;top:-60px;width:70px;height:300px;transform:rotate(35deg)"><div style="height:60px;background:#F3E600;border-radius:10px 10px 0 0;clip-path:polygon(25% 0,75% 0,100% 100%,0 100%)"></div><div style="height:240px;background:#FFD400;border-radius:0 0 18px 18px;box-shadow:inset -10px 0 0 rgba(0,0,0,.12)"></div></div>
      ${s.carimbo ? `<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-12deg);border:8px solid #E5484D;color:#E5484D;background:rgba(255,255,255,.88);border-radius:18px;padding:10px 28px;${T};font-size:72px;line-height:1;white-space:nowrap">${esc(s.carimbo)}</div>` : ''}
    </div>`,
  curva: (s, t) => {
    const c = t.escuro ? '#fff' : COR.tinta, a = t.escuro ? '#FFB511' : '#0BA457';
    return `<div style="${T};font-size:${s.ts || 120}px;line-height:1.02;color:${t.tit}">${linhas(s.titulo, t)}</div>
    <svg viewBox="0 0 900 470" width="900" height="470" style="display:block;margin:50px auto 0;overflow:visible">
      <path d="M60 20 V420 H880" fill="none" stroke="${c}" stroke-width="5" opacity=".55"/>
      <path d="M60 40 C140 300 260 380 880 400" fill="none" stroke="${c}" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round" opacity=".7"/>
      <path d="M60 40 C110 170 150 210 190 230 L190 60 C250 170 300 190 360 200 L360 70 C460 150 540 160 600 165 L600 80 C700 120 800 130 880 132" fill="none" stroke="${a}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
      ${[190, 360, 600].map((x, i) => `<circle cx="${x}" cy="${[60, 70, 80][i]}" r="16" fill="${a}" stroke="${t.escuro ? '#078A4A' : '#fff'}" stroke-width="5"/>`).join('')}
      ${lista(s.rotulos).map((r, i) => `<text x="${[190, 360, 600][i]}" y="460" text-anchor="middle" font-family="Sora" font-weight="800" font-size="30" fill="${c}">${esc(r)}</text>`).join('')}
      <text x="870" y="380" text-anchor="end" font-family="Sora" font-weight="700" font-size="26" fill="${c}" opacity=".8">sem revisão</text>
    </svg>`;
  },
};
function capa(s, estilo) {
  const [bg, t] = CAPA_BG[estilo] || CAPA_BG.alternado;
  if (s.visual && CAPAS[s.visual]) return secao(bg, `${textura(t.escuro)}${topo(t)}
    <div style="position:absolute;left:${M - 20}px;right:${M - 20}px;top:52%;transform:translateY(-46%);text-align:center;z-index:5">
      ${s.pre ? `<div style="${S};font-size:34px;font-weight:600;color:${t.escuro ? '#DFFFEA' : '#078A4A'};margin-bottom:22px">${esc(s.pre)}</div>` : ''}
      ${CAPAS[s.visual](s, t)}
      ${s.sub ? `<p style="${S};font-size:32px;font-weight:600;line-height:1.35;color:${t.escuro ? '#fff' : COR.tinta};margin:34px auto 0;max-width:820px">${rico(s.sub, t)}</p>` : ''}
    </div>`);
  const alerta = s.alerta ? `<div style="display:inline-flex;align-items:center;gap:18px;margin-top:56px;background:${t.escuro ? '#fff' : COR.tinta};border-radius:20px;padding:14px 28px 14px 18px">
      ${relogio(64, t.escuro ? '#D93A30' : '#FFB511', t.escuro ? '#fff' : COR.tinta)}<span style="${S};font-size:32px;font-weight:800;color:${t.escuro ? COR.tinta : '#fff'}">${rico(s.alerta, t)}</span></div>` : '';
  return secao(bg, `${textura(t.escuro)}${topo(t)}
    <div style="position:absolute;left:${M}px;right:${M}px;top:50%;transform:translateY(-46%);text-align:center;z-index:5">
      ${s.pre ? `<div style="${S};font-size:36px;font-weight:600;color:${t.escuro ? '#DFFFEA' : '#078A4A'}">${esc(s.pre)}</div>` : ''}
      <div style="${T};font-size:${s.ts || 160}px;line-height:1;color:${t.tit};margin-top:22px">${linhas(s.titulo, t)}</div>
      ${s.sub ? `<p style="${S};font-size:34px;font-weight:600;line-height:1.35;color:${t.escuro ? '#fff' : COR.tinta};margin:36px auto 0;max-width:820px">${rico(s.sub, t)}</p>` : ''}
      ${alerta}
    </div>`);
}
function cta(s) {
  const t = TEMA.escuro;
  return secao(VERDE_BG, `${textura(true)}${topo(t)}
    <div style="position:absolute;left:${M}px;right:${M}px;top:50%;transform:translateY(-46%);text-align:center;z-index:5">
      <div style="${T};font-size:${s.ts || 140}px;line-height:1;color:#fff">${linhas(s.titulo, t)}</div>
      ${s.texto ? `<p style="${I};font-size:32px;line-height:1.45;color:#EFFFF6;margin:36px auto 0;max-width:820px">${rico(s.texto, t)}</p>` : ''}
      ${s.comenta ? `<div style="margin:50px auto 0;max-width:640px;display:flex;align-items:center;gap:20px;background:${COR.petroleo};border-radius:999px;padding:18px 26px">
        <span style="${S};font-size:34px;font-weight:700;color:#fff">Comenta <span style="color:#3DF0A0">${esc(s.comenta)}</span><span style="display:inline-block;width:3px;height:34px;background:#fff;margin-left:6px;vertical-align:-6px"></span></span>
        <span style="margin-left:auto;${S};font-size:24px;font-weight:800;color:#3DF0A0">Publicar</span></div>` : ''}
      ${s.botao ? `<div style="display:inline-block;margin-top:40px;background:#fff;color:${COR.tinta};border-radius:999px;padding:18px 38px;${S};font-size:28px;font-weight:800">${esc(s.botao)}</div>` : ''}
    </div>`);
}
function conteudo(s, estilo, i) {
  const corpo = t => `<div class="caixa" style="position:absolute;left:${M}px;right:${M}px;top:100px;bottom:150px;display:flex;align-items:center;z-index:5"><div class="enc" style="width:100%">${CONTEUDO[s.tipo](s, t)}</div></div>${rodape(t)}`;
  // alternado: páginas alternando verde e branco, como o azul e o off-white do Carrossel Libero.
  if (estilo === 'alternado') return i % 2 ? secao(COR.papel, `${textura(false)}${corpo(TEMA.claro)}`) : secao(VERDE_BG, `${textura(true)}${corpo(TEMA.escuro)}`);
  if (estilo === 'claro') return secao(COR.papel, `${textura(false)}<div style="position:absolute;left:0;top:0;bottom:0;width:16px;background:#0BA457"></div>${corpo(TEMA.claro)}`);
  // ficha: cartão branco com aba sobre fundo petróleo com grade.
  const t = TEMA.ficha;
  return secao(PETROLEO_BG, `${textura(true)}
    <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(185,255,241,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(185,255,241,.06) 1px,transparent 1px);background-size:54px 54px"></div>
    <div style="position:absolute;left:60px;right:60px;top:90px;bottom:120px;background:#fff;border-radius:30px;z-index:4;box-shadow:0 30px 70px rgba(0,0,0,.35)">
      ${s.aba ? `<div style="position:absolute;left:40px;top:-22px;${S};font-size:18px;font-weight:800;letter-spacing:.18em;color:#fff;background:#0BA457;padding:9px 18px;border-radius:10px">${esc(s.aba)}</div>` : ''}
      <div class="caixa" style="position:absolute;left:46px;right:46px;top:50px;bottom:46px;display:flex;align-items:center"><div class="enc" style="width:100%">${CONTEUDO[s.tipo](s, t)}</div></div></div>${rodape(TEMA.escuro)}`);
}

// Mapa mental de uma página: título da matéria no topo, nó central (`centro`, `centroSub`) e até 6 ramos em
// duas colunas, cada um num cartão com cabeçalho colorido (`t`, `tag` = incidência ou artigo) e explicação (`d`),
// ligados ao centro por curvas; `pegadinha` numa barra embaixo e `fonte` no rodapé.
const RAMO_COR = ['#0BA457', COR.petroleo, '#FFB511', '#078A4A', '#0E5C52', '#E09A00'];
function mapa(s) {
  const t = TEMA.claro, rs = lista(s.ramos), meio = Math.ceil(rs.length / 2);
  const card = (r, k) => { const c = r.cor || RAMO_COR[k % RAMO_COR.length], claro = ['#FFB511', '#E09A00'].includes(c);
    return `<div class="ramo" data-cor="${c}" style="background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 10px 26px rgba(4,49,44,.13);border:2px solid ${c}">
      <div style="display:flex;align-items:center;gap:10px;background:${c};padding:11px 16px">
        <span style="${S};font-size:21px;font-weight:800;line-height:1.15;color:${claro ? COR.tinta : '#fff'}">${esc(r.t)}</span>
        ${r.tag ? `<span style="margin-left:auto;flex:none;${S};font-size:17px;font-weight:800;background:${claro ? COR.tinta : '#fff'};color:${claro ? '#fff' : c};border-radius:8px;padding:3px 9px">${esc(r.tag)}</span>` : ''}</div>
      <div style="${I};font-size:21px;line-height:1.36;color:#1E3A35;padding:12px 16px 14px">${rico(r.d, t)}</div></div>`; };
  const col = (xs, k0) => `<div style="display:flex;flex-direction:column;justify-content:center;gap:24px">${xs.map((r, k) => card(r, k0 + k)).join('')}</div>`;
  const grade = `linear-gradient(rgba(11,164,87,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(11,164,87,.07) 1px,transparent 1px)`;
  return secao(COR.papel, `${textura(false)}<div style="position:absolute;inset:0;background-image:${grade};background-size:45px 45px"></div>
    <div style="position:absolute;left:${M - 30}px;right:${M - 30}px;top:66px;z-index:5;display:flex;align-items:flex-end;gap:20px">
      <div><div style="${S};font-size:21px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#078A4A">${esc(s.kicker || '')}</div>
      <div style="${T};font-size:${s.ts || 84}px;line-height:1;color:${COR.tinta};margin-top:10px">${linhas(s.titulo, t)}</div></div>
      ${s.numero ? `<div style="margin-left:auto;${T};font-size:150px;line-height:.8;color:transparent;-webkit-text-stroke:3px #0BA457">${esc(s.numero)}</div>` : ''}</div>
    <div class="caixa mapa-area" style="position:absolute;left:${M - 40}px;right:${M - 40}px;top:${s.topo || 270}px;bottom:${s.pegadinha ? 270 : 150}px;display:flex;align-items:center;z-index:5">
      <div class="enc mapa" style="width:100%;display:grid;grid-template-columns:1fr 210px 1fr;gap:30px;align-items:center">
        ${col(rs.slice(0, meio), 0)}
        <div class="no" style="width:210px;height:210px;border-radius:50%;background:${COR.tinta};border:8px solid #0BA457;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 14px 30px rgba(4,49,44,.3);position:relative;z-index:2">
          <div style="${T};font-size:${s.cs || 40}px;line-height:.95;color:#fff">${lista(s.centro).map(esc).join('<br>')}</div>
          ${s.centroSub ? `<div style="${S};font-size:16px;font-weight:700;line-height:1.2;color:${COR.menta};margin-top:8px;padding:0 18px">${esc(s.centroSub)}</div>` : ''}</div>
        ${col(rs.slice(meio), meio)}
      </div></div>
    ${s.pegadinha ? `<div style="position:absolute;left:${M - 40}px;right:${M - 40}px;bottom:128px;height:118px;display:flex;align-items:center;gap:22px;background:${COR.tinta};border-radius:20px;padding:0 30px;z-index:5">
      <div style="flex:none;${S};font-size:19px;font-weight:800;letter-spacing:.16em;color:${COR.tinta};background:#FFB511;border-radius:10px;padding:8px 14px">${esc(s.pegadinhaRot || 'PEGADINHA')}</div>
      <div style="${I};font-size:23px;line-height:1.35;color:#fff">${rico(s.pegadinha, { ...t, forte: '#FFD466' })}</div></div>` : ''}
    ${rodape(t)}
    ${s.fonte ? `<div style="position:absolute;right:${M - 40}px;bottom:58px;max-width:620px;text-align:right;${I};font-size:16px;line-height:1.35;color:${COR.cinza};z-index:15">${esc(s.fonte)}</div>` : ''}`);
}

// Tela única de material grátis: manchete, capa do PDF desenhada (papel com faixa verde, título e selo
// "PDF grátis") e a caixa de comentário com a palavra. Campos: selo, manchete, ts, sub, pdf {titulo[], sub, itens[]},
// comenta, comentaTexto.
function postPdf(p) {
  const t = TEMA.escuro, f = p.pdf || {};
  return secao(PETROLEO_BG, `${textura(true)}
    <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(185,255,241,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(185,255,241,.06) 1px,transparent 1px);background-size:54px 54px"></div>${topo(t)}
    <div style="position:absolute;left:${M}px;right:${M}px;top:180px;z-index:5">
      ${p.selo ? `<span style="display:inline-block;${S};font-size:24px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${COR.tinta};background:#FFB511;padding:10px 18px;border-radius:10px;transform:rotate(-2deg)">${esc(p.selo)}</span>` : ''}
      <div style="${T};font-size:${p.ts || 130}px;line-height:1;color:#fff;margin-top:22px">${linhas(p.manchete, { ...t, caixaBg: '#0BA457' })}</div>
      ${p.sub ? `<p style="${I};font-size:30px;font-weight:500;line-height:1.4;color:#CFEDE6;margin:22px 0 0;max-width:430px">${rico(p.sub, t)}</p>` : ''}</div>
    <div style="position:absolute;right:70px;top:${p.pdfY || 620}px;width:470px;height:560px;transform:rotate(5deg);z-index:4">
      <div style="position:absolute;inset:0;transform:translate(26px,18px) rotate(3deg);background:#CFE0DB;border-radius:18px"></div>
      <div style="position:absolute;inset:0;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.45)">
        <div style="background:${VERDE_BG};padding:30px 30px 26px">${marca(22)}<div style="${T};font-size:64px;line-height:.98;color:#fff;margin-top:22px">${linhas(f.titulo, t)}</div></div>
        <div style="padding:26px 30px">${f.sub ? `<div style="${S};font-size:21px;font-weight:700;color:#078A4A;letter-spacing:.06em">${esc(f.sub)}</div>` : ''}
          ${lista(f.itens).map(x => `<div style="display:flex;gap:12px;align-items:center;margin-top:16px;${I};font-size:21px;font-weight:600;color:#1E3A35"><span style="flex:none;width:26px;height:26px;border-radius:7px;border:3px solid #0BA457"></span>${esc(x)}</div>`).join('')}
          <div style="margin-top:22px;display:flex;flex-direction:column;gap:12px">${[90, 76, 84].map(w => `<span style="height:10px;width:${w}%;border-radius:5px;background:#E4EEEB"></span>`).join('')}</div></div></div>
      <div style="position:absolute;right:-50px;top:-60px;width:170px;height:170px;border-radius:50%;background:#FFB511;border:6px solid #fff;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(12deg);box-shadow:0 18px 30px rgba(0,0,0,.35)"><span style="${T};font-size:54px;line-height:.9;color:${COR.tinta}">PDF</span><span style="${S};font-size:22px;font-weight:800;letter-spacing:.12em;color:${COR.tinta}">GRÁTIS</span></div></div>
    ${p.comenta ? `<div style="position:absolute;left:${M}px;right:${M}px;bottom:80px;display:flex;align-items:center;gap:20px;background:#fff;border-radius:999px;padding:16px 22px 16px 16px;z-index:6;box-shadow:0 18px 40px rgba(0,0,0,.35)">
      <span style="flex:none;width:58px;height:58px;border-radius:50%;background:${VERDE_BG}"></span>
      <span style="${S};font-size:32px;font-weight:700;color:${COR.tinta}">Comenta <span style="color:#078A4A">${esc(p.comenta)}</span><span style="display:inline-block;width:3px;height:32px;background:${COR.tinta};margin-left:6px;vertical-align:-6px"></span></span><span style="margin-left:auto;${I};font-size:22px;font-weight:700;color:#078A4A">${esc(p.comentaTexto || 'e receba o PDF')}</span></div>` : ''}`);
}

// Quiz rápido de uma página (tela única, visual "quiz"): pergunta, alternativas A–D em cartões e a barra
// "Comenta a letra". O gabarito fica no dados.json (campo "gabarito", para a legenda ou o comentário fixado).
function postQuiz(p) {
  const t = TEMA.escuro, ops = lista(p.opcoes);
  const L = 'ABCDE';
  return secao(PETROLEO_BG, `${textura(true)}
    <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(185,255,241,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(185,255,241,.05) 1px,transparent 1px);background-size:54px 54px"></div>${topo(t)}
    <div class="caixa" style="position:absolute;left:${M}px;right:${M}px;top:170px;bottom:200px;display:flex;align-items:center;z-index:5"><div class="enc" style="width:100%">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
        <span style="display:inline-block;${S};font-size:24px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${COR.tinta};background:#FFB511;padding:10px 18px;border-radius:10px;transform:rotate(-2deg)">${esc(p.selo || 'Quiz rápido')}</span>
        ${p.assunto ? `<span style="${S};font-size:22px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#B9FFF1;border:2px solid rgba(185,255,241,.45);border-radius:999px;padding:8px 18px">${esc(p.assunto)}</span>` : ''}
      </div>
      <div style="${T};font-size:${p.ts || 86}px;line-height:1.02;color:#fff;margin-top:30px">${linhas(p.pergunta, { ...t, caixaBg: '#0BA457' })}</div>
      ${p.contexto ? `<p style="${I};font-size:28px;font-weight:500;line-height:1.4;color:#CFEDE6;margin:20px 0 0">${rico(p.contexto, t)}</p>` : ''}
      <div style="display:flex;flex-direction:column;gap:16px;margin-top:38px">${ops.map((o, k) => `<div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:20px;padding:18px 24px;box-shadow:0 10px 24px rgba(0,0,0,.25)">
        <span style="flex:none;width:58px;height:58px;border-radius:14px;background:${VERDE_BG};display:flex;align-items:center;justify-content:center;${T};font-size:40px;line-height:1;padding-top:4px;color:#fff">${L[k]}</span>
        <span style="${I};font-size:${p.to || 32}px;font-weight:600;line-height:1.3;color:${COR.tinta}">${rico(o, TEMA.claro || t)}</span></div>`).join('')}</div>
    </div></div>
    <div style="position:absolute;left:${M}px;right:${M}px;bottom:80px;display:flex;align-items:center;gap:20px;background:#fff;border-radius:999px;padding:16px 26px 16px 16px;z-index:6;box-shadow:0 18px 40px rgba(0,0,0,.35)">
      <span style="flex:none;width:58px;height:58px;border-radius:50%;background:${VERDE_BG}"></span>
      <span style="${S};font-size:32px;font-weight:700;color:${COR.tinta}">Comenta <span style="color:#078A4A">a letra</span><span style="display:inline-block;width:3px;height:32px;background:${COR.tinta};margin-left:6px;vertical-align:-6px"></span></span>
      <span style="margin-left:auto;${I};font-size:22px;font-weight:700;color:#078A4A">${esc(p.rodape || 'gabarito nos comentários')}</span></div>
    ${p.fonte ? `<div style="position:absolute;left:${M}px;right:${M}px;bottom:36px;text-align:center;${I};font-size:18px;font-weight:500;color:rgba(207,237,230,.7);z-index:6">${esc(p.fonte)}</div>` : ''}`);
}

// Tela única: manchete com números e CTA.
function post(p) {
  if (p.visual === 'pdf') return postPdf(p);
  if (p.visual === 'quiz') return postQuiz(p);
  const t = TEMA.escuro;
  return secao(VERDE_BG, `${textura(true)}${topo(t)}
    <div class="caixa" style="position:absolute;left:${M}px;right:${M}px;top:170px;bottom:90px;display:flex;align-items:center;z-index:5"><div class="enc" style="width:100%">
      ${p.selo ? `<span style="display:inline-block;${S};font-size:24px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#fff;background:${COR.petroleo};padding:10px 18px;border-radius:10px;transform:rotate(-2deg)">${esc(p.selo)}</span>` : ''}
      <div style="${T};font-size:${p.ts || 160}px;line-height:.98;color:#fff;margin-top:26px">${linhas(p.manchete, t)}</div>
      ${p.sub ? `<p style="${I};font-size:30px;font-weight:500;line-height:1.4;color:#E3FFF8;margin:26px 0 0">${rico(p.sub, t)}</p>` : ''}
      <div style="display:grid;grid-template-columns:repeat(${lista(p.numeros).length},1fr);gap:16px;margin-top:40px">${lista(p.numeros).map(x => `<div style="background:rgba(3,40,32,.25);border:1px solid rgba(255,255,255,.2);border-radius:22px;padding:22px 20px">
        <div style="${T};font-size:${x.px || 64}px;line-height:.9;color:#fff;white-space:nowrap">${esc(x.n)}</div><div style="${I};font-size:20px;font-weight:600;line-height:1.3;color:#E3FFF8;margin-top:8px">${rico(x.rot, t)}</div></div>`).join('')}</div>
    ${p.comenta ? `<div style="margin-top:56px;display:flex;align-items:center;gap:20px;background:${COR.petroleo};border-radius:999px;padding:16px 22px">
      <span style="${S};font-size:32px;font-weight:700;color:#fff">Comenta <span style="color:#3DF0A0">${esc(p.comenta)}</span></span><span style="margin-left:auto;${I};font-size:22px;font-weight:600;color:#E3FFF8">${esc(p.comentaTexto || 'e receba o link')}</span></div>` : ''}
    </div></div>`);
}

// Capa de grupo (WhatsApp/Telegram) 1080×1080: tudo dentro do círculo central (o app recorta redondo).
// `bandeira`: "sp" (listras pretas e brancas com o cantão vermelho, círculo branco e 4 estrelas) ou
// "pe" (arco-íris vermelho, amarelo e verde com a estrela, na ordem do desenho oficial).
const bandeiraSP = w => { const h = w * .66, c = h * 7 / 13;
  return `<div style="position:relative;width:${w}px;height:${h}px;border-radius:${w * .05}px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.3)"><div style="display:flex;flex-direction:column;width:100%;height:100%">${Array.from({ length: 13 }, (_, k) => `<span style="flex:1;background:${k % 2 ? '#fff' : '#111'}"></span>`).join('')}</div>
  <div style="position:absolute;left:0;top:0;width:${c}px;height:${c}px;background:#E30613"><div style="position:absolute;left:50%;top:50%;width:${c * .58}px;height:${c * .58}px;transform:translate(-50%,-50%);border-radius:50%;background:#fff"></div>
  ${[[.14, .14], [.86, .14], [.14, .86], [.86, .86]].map(([x, y]) => `<svg width="${c * .15}" height="${c * .15}" viewBox="0 0 100 100" style="position:absolute;left:${x * c - c * .075}px;top:${y * c - c * .075}px"><path d="M50 4 L61.8 38.2 L97.6 38.2 L68.6 59.4 L79.4 93.6 L50 72.4 L20.6 93.6 L31.4 59.4 L2.4 38.2 L38.2 38.2Z" fill="#FFD100"/></svg>`).join('')}</div></div>`; };
const bandeiraPE = w => `<svg width="${w}" height="${w * .62}" viewBox="0 0 280 174" style="display:block;overflow:visible">
  <path d="M10 170 A130 130 0 0 1 270 170" fill="none" stroke="#C34342" stroke-width="18"/><path d="M28 170 A112 112 0 0 1 252 170" fill="none" stroke="#FFB511" stroke-width="18"/><path d="M46 170 A94 94 0 0 1 234 170" fill="none" stroke="#00AD4A" stroke-width="18"/>
  <path d="M140 0 L148.8 26.6 L176.8 26.6 L154.2 43.2 L162.8 69.8 L140 53.4 L117.2 69.8 L125.8 43.2 L103.2 26.6 L131.2 26.6Z" fill="#FFB511"/></svg>`;
function grupo(p) {
  const t = TEMA.escuro;
  const elemento = p.bandeira === 'sp' ? bandeiraSP(300) : bandeiraPE(300);
  return `<section style="width:1080px;height:1080px;background:${VERDE_BG}">${textura(true)}
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:5">
      ${elemento}
      <div style="${S};font-size:38px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#DFFFEA;margin-top:46px">${esc(p.rotulo || 'Grupo de estudos')}</div>
      <div style="${T};font-size:${p.ts || 190}px;line-height:1.02;color:#fff;margin-top:34px">${linhas(p.manchete, t)}</div>
      <div style="margin-top:44px">${marca(34)}</div></div></section>`;
}

export function renderCarrossel(p) {
  const avisos = [];
  let secoes;
  if (p.tipo === 'post') secoes = [post(p)];
  else if (p.tipo === 'grupo') secoes = [grupo(p)];
  else {
    const total = p.slides.length;
    secoes = p.slides.map((s, i) => s.tipo === 'capa' ? capa(s, p.estilo) : s.tipo === 'cta' ? cta(s) : s.tipo === 'mapa' ? mapa(s) : conteudo(s, p.estilo, i));
    p.slides.forEach((s, i) => { if (!['capa', 'cta', 'mapa'].includes(s.tipo) && !CONTEUDO[s.tipo]) avisos.push(`slide ${i + 1}: tipo desconhecido ${s.tipo}`); });
  }
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="${FONTES}" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;${I};-webkit-font-smoothing:antialiased}section{position:relative;width:${W}px;height:${H}px;overflow:hidden}p{margin:0}</style></head>
<body>${secoes.join('\n')}
<script>document.fonts.ready.then(()=>{
document.querySelectorAll('.caixa').forEach(c=>{const e=c.firstElementChild,W=c.clientWidth,A=c.clientHeight;e.style.flex='none';
  // procura o maior zoom (até 1,3x) em que o conteúdo, com a largura da caixa, ocupa no máximo 92% da altura
  let lo=.7,hi=1.3;const cabe=z=>{e.style.zoom=z;e.style.width=(W/z)+'px';return e.getBoundingClientRect().height<=A*.92;};
  if(cabe(hi)){return;} for(let k=0;k<14;k++){const m=(lo+hi)/2;if(cabe(m))lo=m;else hi=m;} cabe(lo);});
document.querySelectorAll('.mapa').forEach(m=>{const a=m.closest('.caixa'),A=a.getBoundingClientRect(),n=m.querySelector('.no').getBoundingClientRect();
  const cx=n.left+n.width/2-A.left,cy=n.top+n.height/2-A.top,r=n.width/2;let d='';
  m.querySelectorAll('.ramo').forEach(c=>{const b=c.getBoundingClientRect(),esq=b.right<n.left,x=(esq?b.right:b.left)-A.left,y=b.top+b.height/2-A.top,x0=cx+(esq?-r:r),mx=(x0+x)/2,cor=c.dataset.cor;
    d+='<path d="M'+x0+' '+cy+' C'+mx+' '+cy+' '+mx+' '+y+' '+x+' '+y+'" fill="none" stroke="'+cor+'" stroke-width="5" stroke-linecap="round"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="'+cor+'"/>';});
  a.insertAdjacentHTML('beforeend','<svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:1">'+d+'</svg>');});
const caixas=[...document.querySelectorAll('.caixa')].flatMap(c=>{const e=c.firstElementChild;return e.getBoundingClientRect().height>c.clientHeight+2?['conteúdo não cabe: '+(c.closest('section').querySelector('div').textContent||'').slice(0,30)]:[]});
window.__avisos=caixas.concat([...document.querySelectorAll('section')].flatMap((s,i)=>{const r=s.getBoundingClientRect();return [...s.querySelectorAll('div,p,span')].some(e=>{const b=e.getBoundingClientRect();return b.width&&(b.bottom>r.bottom-40||b.right>r.right+1)&&getComputedStyle(e).position!=='absolute'})?['slide '+(i+1)+': conteúdo passa da página']:[]}));window.__pronto=true});</script></body></html>`;
  return { html, avisos, n: secoes.length };
}
