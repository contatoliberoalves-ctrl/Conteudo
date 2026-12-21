// ---------- jogos da área do aluno ----------
// Material: src/jogos.json (gerado por jogos.py a partir dos posts publicados da Eduarda) e o teste da home (QS).
// Os itens dos jogos usam o mesmo formato das questões (enunciado, comando, alt, r, coment), então entram no
// mesmo motor de quiz, nos gráficos, nos selos e no painel da Eduarda.
const mdl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const itensJogos = () => {
  if (typeof JOGOS === 'undefined') return [];
  const P = JOGOS.pecas, out = [];
  P.forEach((c, i) => {
    const outras = [3, 7, 11].map(d => P[(i + d) % P.length].peca), r = (c.n * 7) % 4, alt = [...outras];
    alt.splice(r, 0, c.peca);
    out.push({ id: `peca-${String(c.n).padStart(2, '0')}`, tipo: 'peca', area: 'Peças (2ª fase)', tema: `Caso ${c.n}`, desafio: c.n <= 8 ? 'Qual é a peça? · casos 1 a 8' : 'Qual é a peça? · casos 9 a 15',
      serie: 'Jogos', enunciado: c.caso, comando: c.pergunta, alt, r, coment: `**${c.peca}** · ${c.fund}` });
  });
  JOGOS.mitos.forEach((m, k) => out.push({ id: `mito-adocao-${k + 1}`, tipo: 'mito', area: 'ECA', tema: m.tema, desafio: 'Mito ou verdade · Adoção (ECA)', serie: 'Jogos',
    enunciado: `“${m.frase}”`, comando: 'Mito ou verdade?', alt: ['Mito', 'Verdade'], r: m.r ? 1 : 0, coment: m.c }));
  (typeof QS !== 'undefined' ? QS : []).forEach((q, k) => out.push({ id: `mito-civil-${k + 1}`, tipo: 'mito', area: q.tema === 'ECA' ? 'ECA' : q.tema, tema: q.tema, desafio: 'Mito ou verdade · Código Civil', serie: 'Jogos',
    enunciado: q.p, comando: 'Mito ou verdade?', alt: ['Mito', 'Verdade'], r: q.r ? 1 : 0, coment: q.c }));
  return out;
};
const ehMito = q => q.tipo === 'mito';

// missão do dia: 3 itens escolhidos pela data (1 questão FGV, 1 caso de peça, 1 mito ou verdade)
const hashDia = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
function missaoHoje() {
  const h = hashDia(hojeISO()), qs = todasQ(), pega = f => { const l = qs.filter(f); return l[h % l.length]; };
  return [pega(q => !q.tipo), pega(q => q.tipo === 'peca'), pega(ehMito)].filter(Boolean);
}
const XP_MISSAO = 30, META_SEMANA = 25;
const respSemana = a => { const ini = new Date(); ini.setHours(0, 0, 0, 0); ini.setDate(ini.getDate() - ((ini.getDay() + 6) % 7)); return Object.values(a?.resp || {}).filter(r => (r.t || 0) >= +ini).length; };

// confete (respeita quem prefere menos movimento)
function confete() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confete'; box.setAttribute('aria-hidden', 'true');
  const cores = ['#FF8AC6', '#6B1236', '#E9529A', '#FFD3E7', '#FFF7F2'];
  box.innerHTML = [...Array(70)].map((_, k) => `<i style="left:${Math.random() * 100}%;background:${cores[k % 5]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.4}s;--r:${Math.random() * 720 - 360}deg;--x:${Math.random() * 200 - 100}px"></i>`).join('');
  document.body.append(box); setTimeout(() => box.remove(), 3600);
}

// selos extras dos jogos
const SELOS_JOGOS = [
  ['Detetive de peças', 'Acerte 10 casos de "Qual é a peça?"', a => Object.entries(a?.resp || {}).filter(([id, r]) => id.startsWith('peca-') && r.ok).length >= 10, 'busca'],
  ['Caça-mitos', 'Responda todas as de mito ou verdade', a => itensJogos().filter(ehMito).every(q => a?.resp?.[q.id]), 'estrela'],
  ['Relâmpago', 'Acerte 10 no modo relâmpago', a => (a?.relampago || 0) >= 10, 'raio'],
  ['Missão cumprida', 'Complete 5 missões do dia', a => Object.keys(a?.missoes || {}).length >= 5, 'cal'],
  ['Combo de 5', 'Acerte 5 seguidas num desafio', a => (a?.maiorCombo || 0) >= 5, 'fogo'],
  ['Caderno em dia', 'Refaça e acerte 5 que você tinha errado', a => Object.values(a?.resp || {}).filter(r => r.rev).length >= 5, 'repete'],
];

// trilha do Código Civil: uma parada por área, com estrelas pelo aproveitamento
const TRILHA = ['Parte Geral', 'Obrigações', 'Contratos', 'Responsabilidade Civil', 'Direitos Reais', 'Direito de Família', 'Sucessões', 'ECA', 'Peças (2ª fase)'];
function trilhaAluno() {
  const qs = todasQ();
  const paradas = TRILHA.map(a => { const l = qs.filter(q => q.area === a || (a === 'Direitos Reais' && q.area === 'Coisas') || (a === 'Direito de Família' && q.area === 'Família') || (a === 'Parte Geral' && q.area === 'Prescrição'));
    const r = l.map(q => EU.resp?.[q.id]).filter(Boolean), ac = r.filter(x => x.ok).length, p = l.length ? pct(ac, l.length) : 0;
    return { a, n: l.length, feitas: r.length, p, est: p >= 100 ? 3 : p >= 70 ? 2 : p >= 40 ? 1 : 0, ids: l.map(q => q.id) }; }).filter(x => x.n);
  const atual = paradas.findIndex(x => x.feitas < x.n);
  return `<div class="cx rv"><h3>Trilha do Código <small>${paradas.filter(x => x.est === 3).length} de ${paradas.length} áreas com 3 estrelas</small></h3>
    <p style="color:var(--mute);margin-top:-6px">Do art. 1º às peças da 2ª fase. Cada parada vale até 3 estrelas: 40% de acerto vale 1, 70% vale 2 e gabaritar vale 3.</p>
    <div class="trilha-cc">${paradas.map((x, k) => `<button class="pa ${x.feitas >= x.n ? 'ok' : ''} ${k === atual ? 'atual' : ''} ${k % 2 ? 'dir' : 'esq'}" data-trilha="${esc(x.a)}">
      <span class="no">${k === atual ? ic('pin') : x.est === 3 ? ic('trofeu') : k + 1}</span>
      <span class="tx"><b>${esc(x.a)}</b><small>${x.feitas}/${x.n} respondidas · ${x.p}% de acerto</small><span class="estrelas">${[1, 2, 3].map(e => `<i class="${x.est >= e ? 'on' : ''}">${ic('estrela')}</i>`).join('')}</span></span></button>`).join('')}</div></div>`;
}
function abreTrilha(area) {
  const qs = todasQ().filter(q => q.area === area || (area === 'Direitos Reais' && q.area === 'Coisas') || (area === 'Direito de Família' && q.area === 'Família') || (area === 'Parte Geral' && q.area === 'Prescrição'));
  if (!qs.length) return; quiz = { nome: `Trilha · ${area}`, qs, i: 0, esc: {}, ganho: 0, combo: 0, tipo: 'trilha' }; render(true); scrollTo({ top: 0, behavior: 'smooth' });
}

// caderno de erros
const errosAbertos = () => todasQ().filter(q => EU.resp?.[q.id] && !EU.resp[q.id].ok && !EU.resp[q.id].rev);
function cadernoAluno() {
  const l = errosAbertos(), feitos = Object.values(EU.resp || {}).filter(r => r.rev).length;
  return `<div class="g2" style="margin-top:0"><div class="cx rv"><h3>Caderno de erros <small>${l.length} para refazer</small></h3>
    ${l.length ? `<p style="color:var(--mute);margin-top:-6px">Cada questão que você errou fica guardada aqui. Refaça: acertando, ela sai do caderno e vale +3 pontos.</p>
      <div class="lista-erros">${l.slice(0, 12).map(q => `<div class="le"><span class="tg">${esc(q.area)}</span><b>${esc(q.tema)}</b><small>${esc(q.desafio || '')}</small></div>`).join('')}${l.length > 12 ? `<p class="status">e mais ${l.length - 12}</p>` : ''}</div>
      <div class="acoes" style="margin-top:18px"><button class="btn" data-caderno="1">${ic('repete')}Refazer os erros</button></div>`
      : `<div class="vazio"><h3>${Object.keys(EU.resp || {}).length ? 'Caderno zerado!' : 'Seu caderno está vazio'}</h3><p>${Object.keys(EU.resp || {}).length ? 'Você refez tudo o que tinha errado. Bora para um desafio novo?' : 'Quando você errar uma questão, ela aparece aqui para revisar depois.'}</p></div>`}</div>
    <div class="cx rv d1" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center"><h3 style="margin:0">Erros transformados em acerto</h3>
      ${donut([{ r: 'Refeitos', v: feitos, cor: 'var(--wine)' }, { r: 'Em aberto', v: l.length, cor: 'var(--rosa)' }], feitos, 'refeitos')}${legenda([{ r: 'Refeitos', v: feitos, cor: '#6B1236' }, { r: 'Em aberto', v: l.length, cor: '#FF8AC6' }])}</div></div>`;
}
function abreCaderno() { const l = errosAbertos(); if (!l.length) return; quiz = { nome: 'Caderno de erros', qs: l, i: 0, esc: {}, ganho: 0, combo: 0, tipo: 'revisao' }; render(true); scrollTo({ top: 0, behavior: 'smooth' }); }
function abreMissao() { quiz = { nome: 'Missão de hoje', qs: missaoHoje(), i: 0, esc: {}, ganho: 0, combo: 0, tipo: 'missao' }; render(true); scrollTo({ top: 0, behavior: 'smooth' }); }

// relâmpago: 60 segundos de mito ou verdade, combo dá bônus
let rel = null, relT = null;
const embaralha = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function abreRelampago() { rel = { fim: Date.now() + 60000, fila: embaralha(itensJogos().filter(ehMito)), i: 0, ac: 0, er: 0, combo: 0, maior: 0, fb: null, acabou: false }; quiz = null; alunoAba = 'relampago'; render(true);
  clearInterval(relT); relT = setInterval(() => { const el = $('#relT'); if (!rel || rel.acabou) { clearInterval(relT); return; } const s = Math.max(0, Math.ceil((rel.fim - Date.now()) / 1000));
    if (el) { el.textContent = s; el.closest('.rel-relogio')?.style.setProperty('--p', (s / 60 * 100) + '%'); } if (s <= 0) fimRelampago(); }, 200); }
function fimRelampago() { if (!rel || rel.acabou) return; rel.acabou = true; clearInterval(relT);
  const ganho = Math.min(40, rel.ac * 3 + (rel.maior >= 5 ? 10 : 0)); rel.ganho = ganho; const rec = rel.ac > (EU.relampago || 0);
  EU.relampago = Math.max(EU.relampago || 0, rel.ac); EU.xp = (EU.xp || 0) + ganho; registraDia(); salvaAluno(); if (rec && rel.ac >= 5) confete(); if (rota()[0] === 'aluno') render(false); }
function telaRelampago() {
  if (!rel) return `<div class="cx rel-intro rv"><span class="ico c3" style="margin:0 auto">${ic('raio')}</span><h2>Modo relâmpago</h2>
    <p class="lede" style="margin-inline:auto">60 segundos de <b>mito ou verdade</b>. Acerte o máximo que conseguir. Acertos seguidos viram combo, e 5 seguidos valem bônus.</p>
    <p class="status">Seu recorde: <b>${EU.relampago || 0}</b> ${EU.relampago === 1 ? 'acerto' : 'acertos'}</p><div class="acoes" style="justify-content:center"><button class="btn" data-rel="ir">${ic('raio')}Começar</button></div></div>`;
  if (rel.acabou) return `<div class="cx rel-intro"><h2>Tempo!</h2>${donut([{ r: 'Acertos', v: rel.ac, cor: 'var(--wine)' }, { r: 'Erros', v: rel.er, cor: 'var(--rosa)' }], rel.ac, 'acertos')}
    <p class="lede" style="margin-inline:auto">${rel.ac >= (EU.relampago || 0) && rel.ac ? 'Novo recorde!' : `Seu recorde é ${EU.relampago || 0}.`} Maior combo: ${rel.maior}.</p><p style="font:800 22px 'Inter Tight';color:var(--wine)">+${rel.ganho} pontos</p>
    <div class="acoes" style="justify-content:center"><button class="btn" data-rel="ir">${ic('repete')}Jogar de novo</button><button class="btn out" data-alaba="desafios">${ic('volta')}Voltar aos jogos</button></div></div>`;
  if (rel.i >= rel.fila.length) { rel.fila = rel.fila.concat(embaralha(rel.fila)); }
  const q = rel.fila[rel.i], s = Math.max(0, Math.ceil((rel.fim - Date.now()) / 1000));
  return `<div class="relampago"><div class="rel-topo"><div class="rel-relogio" style="--p:${s / 60 * 100}%"><b id="relT">${s}</b><small>seg</small></div>
      <div class="rel-placar"><span><b>${rel.ac}</b> acertos</span><span class="combo ${rel.combo >= 3 ? 'on' : ''}">${ic('fogo')} combo ${rel.combo}</span></div></div>
    <div class="qcard rel-card ${rel.fb || ''}"><div class="qt"><b>${esc(q.tema)}</b><span>Mito ou verdade?</span></div><p class="rel-frase">${mdl(q.enunciado)}</p>
      <div class="rel-bts"><button class="btn out" data-relr="0">Mito</button><button class="btn" data-relr="1">Verdade</button></div>
      ${rel.ultima ? `<p class="rel-ult ${rel.ultima.ok ? 'ok' : 'no'}"><b>${rel.ultima.ok ? 'Acertou a anterior.' : 'Errou a anterior.'}</b> ${mdl(rel.ultima.c)}</p>` : ''}</div></div>`;
}
function respRelampago(k) { if (!rel || rel.acabou) return; const q = rel.fila[rel.i], ok = k === q.r;
  if (ok) { rel.ac++; rel.combo++; rel.maior = Math.max(rel.maior, rel.combo); } else { rel.er++; rel.combo = 0; }
  EU.maiorCombo = Math.max(EU.maiorCombo || 0, rel.combo); rel.fb = ok ? 'pisca-ok' : 'pisca-no'; rel.ultima = { ok, c: q.coment }; rel.i++; render(false); }

function ligaJogos() {
  $$('[data-trilha]').forEach(b => b.onclick = () => abreTrilha(b.dataset.trilha));
  $$('[data-caderno]').forEach(b => b.onclick = abreCaderno);
  $$('[data-missao]').forEach(b => b.onclick = abreMissao);
  $$('[data-rel]').forEach(b => b.onclick = abreRelampago);
  $$('[data-relr]').forEach(b => b.onclick = () => respRelampago(+b.dataset.relr));
}
