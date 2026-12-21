// ---------- área do aluno ----------
const UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
const MATERIAS = ['Direito Civil', 'Direito Constitucional', 'Direito Penal', 'Direito do Trabalho', 'Direito Administrativo', 'Direito Tributário', 'Direito Empresarial', 'Ainda não escolhi'];
const FASES = { '1': '1ª fase', '2': '2ª fase', rep: 'Repescagem', org: 'Me organizando' };
const NIVEIS = [[0, 'Primeiros passos'], [100, 'Em ritmo'], [250, 'Constância'], [450, 'Precisão'], [700, 'Alta performance'], [1000, 'Pronta para a prova'], [1400, 'Referência']];
const nivelDe = xp => { let i = 0; NIVEIS.forEach(([m], k) => { if (xp >= m) i = k; }); const [ini, nome] = NIVEIS[i], prox = NIVEIS[i + 1];
  return { n: i + 1, nome, ini, prox: prox ? prox[0] : null, frac: prox ? (xp - ini) / (prox[0] - ini) : 1 }; };
const XP_ACERTO = 10, XP_ERRO = 2, XP_DESAFIO = 20;

// todas as questões: as 30 do PDF + as autorais que a Eduarda cadastrar no painel
const todasQ = () => [...QUESTOES.map(q => ({ ...q, desafio: q.area, serie: '30 questões de Civil' })), ...daArea('questao').map(q => ({ ...q, serie: q.serie || 'Questões autorais' })), ...itensJogos()];
const desafios = () => { const m = new Map(); todasQ().forEach(q => { const k = q.desafio || 'Avulsas'; if (!m.has(k)) m.set(k, { nome: k, serie: q.serie, qs: [] }); m.get(k).qs.push(q); }); return [...m.values()]; };

let EU = null, modoAluno = 'carregando', alunoAba = 'painel', quiz = null, salvarT = null, uidAluno = null, avisoAluno = '';
const statsDe = a => { const r = Object.values(a?.resp || {}); const ac = r.filter(x => x.ok).length; return { n: r.length, ac, pc: pct(ac, r.length) }; };
const sequencia = dias => { const s = new Set(dias || []); let n = 0, d = new Date(); if (!s.has(isoDe(d))) d.setDate(d.getDate() - 1); while (s.has(isoDe(d))) { n++; d.setDate(d.getDate() - 1); } return n; };
const SELOS = [
  ['Primeiro passo', 'Responda a 1ª questão', a => statsDe(a).n >= 1, 'raio'],
  ['Dez na conta', 'Responda 10 questões', a => statsDe(a).n >= 10, 'check'],
  ['Maratona', 'Responda 30 questões', a => statsDe(a).n >= 30, 'fogo'],
  ['Gabaritou', '100% em um desafio', a => Object.values(a?.desafios || {}).some(d => d.melhor === 100), 'trofeu'],
  ['Três dias seguidos', 'Estude 3 dias em sequência', a => sequencia(a?.dias) >= 3 || (a?.maiorSeq || 0) >= 3, 'cal'],
  ['Volta completa', 'Treine todos os temas', a => { const ar = new Set(Object.keys(a?.resp || {}).map(id => todasQ().find(q => q.id === id)?.area).filter(Boolean)); return ar.size >= 7; }, 'mapa'],
  ['Mira certeira', '80% de acerto em 20+ questões', a => { const s = statsDe(a); return s.n >= 20 && s.pc >= 80; }, 'alvo'],
  ['Perfil completo', 'Cadastro com todos os dados', a => !!(a?.nome && a?.estado && a?.whats && a?.email), 'user'],
];
SELOS.push(...SELOS_JOGOS);

async function iniciaAluno() {
  if (modoAluno !== 'carregando') return;
  await caps();
  let podeDB = false;
  try { if (USER && DB) { const pode = await USER.can?.('data.write'); uidAluno = await USER.id?.(); podeDB = !!uidAluno && pode !== false; } } catch { podeDB = false; }
  if (podeDB) {
    try { const s = await Promise.race([DB.collection('alunos').doc(uidAluno).get(), new Promise((_, r) => setTimeout(() => r(new Error('tempo')), 10000))]);
      EU = s.exists ? { ...s.data() } : null; modoAluno = 'db'; ouvirArea();
    } catch { modoAluno = 'local'; EU = store.get('ec-aluno', null); avisoAluno = 'Não consegui falar com o servidor agora. Seu progresso fica salvo neste aparelho.'; }
  } else { modoAluno = 'local'; EU = store.get('ec-aluno', null); if (DB) ouvirArea(); }
  if (rota()[0] === 'aluno') render(false);
}
function salvaAluno(ja) {
  if (!EU) return; EU.ultimo = Date.now();
  store.set('ec-aluno', EU);
  if (modoAluno !== 'db') return;
  clearTimeout(salvarT);
  const vai = () => DB.collection('alunos').doc(uidAluno).set(EU).catch(e => { if (!avisoAluno) { avisoAluno = 'Seu progresso foi salvo neste aparelho, mas não no servidor.'; } });
  if (ja) vai(); else salvarT = setTimeout(vai, 700);
}
function registraDia() { const h = hojeISO(); EU.dias = [...new Set([...(EU.dias || []), h])].slice(-60); EU.maiorSeq = Math.max(EU.maiorSeq || 0, sequencia(EU.dias)); }

PAG['aluno'] = sub => {
  if (modoAluno === 'carregando') { iniciaAluno(); return `<div class="al"><div class="wrap lock">${simbolo()}<h2>Abrindo a área do aluno…</h2><p class="status">Um instante.</p></div></div>`; }
  if (sub === 'depoimento' && EU) alunoAba = 'depoimento';
  if (!EU) return cadastroAluno(sub === 'depoimento');
  const s = statsDe(EU), nv = nivelDe(EU.xp || 0), nome = String(EU.nome || '').split(' ')[0];
  const nErr = errosAbertos().length, tabs = [['painel', 'Meu painel', 'grafico'], ['desafios', 'Jogos e desafios', 'raio'], ['relampago', 'Relâmpago', 'fogo'], ['trilha', 'Trilha do Código', 'mapa'], ['caderno', `Caderno de erros${nErr ? ' · ' + nErr : ''}`, 'repete'], ['conquistas', 'Conquistas', 'medalha'], ['materiais', 'Materiais', 'livro'], ['aulas', 'Aulas extras', 'play'], ['perfil', 'Meu perfil', 'user']];
  return `<div class="al"><div class="al-top"><div class="wrap">
      <div><h1>${new Date().getHours() < 12 ? 'Bom dia' : new Date().getHours() < 18 ? 'Boa tarde' : 'Boa noite'}, <em>${esc(nome)}</em></h1><p>${s.n ? `Você já respondeu ${s.n} ${s.n === 1 ? 'questão' : 'questões'}. Bora para a próxima?` : 'Comece pelo primeiro desafio. Leva poucos minutos.'}</p></div>
      <div class="nivel" data-anima>${anelNivel(nv.frac, nv.n)}<div><small>Nível ${nv.n}</small><strong>${nv.nome}</strong><span>${EU.xp || 0} pontos${nv.prox ? ` · faltam ${nv.prox - (EU.xp || 0)} para o nível ${nv.n + 1}` : ''}</span></div></div>
    </div><div class="wrap"><div class="al-tabs" role="tablist">${tabs.map(([k, t, i]) => `<button role="tab" data-alaba="${k}" class="${alunoAba === k ? 'on' : ''}" aria-selected="${alunoAba === k}">${ic(i)}${t}</button>`).join('')}</div></div></div>
    <div class="wrap al-corpo">${avisoAluno || modoAluno === 'local' || DB?.local ? `<p class="aviso" style="margin-bottom:18px">${esc(avisoAluno || 'Versão deste aparelho: seu progresso fica salvo aqui. Para acompanhar de qualquer lugar, use a área do aluno no link do site.')}</p>` : ''}
    ${quiz ? telaQuiz() : alunoAba === 'painel' ? painelAluno() : alunoAba === 'desafios' ? listaDesafios() : alunoAba === 'relampago' ? telaRelampago() : alunoAba === 'trilha' ? trilhaAluno() : alunoAba === 'caderno' ? cadernoAluno() : alunoAba === 'materiais' ? materiaisAluno() : alunoAba === 'aulas' ? aulasAluno() : alunoAba === 'conquistas' ? conquistas() : alunoAba === 'depoimento' ? formDepoimento() : perfilAluno()}</div></div>`;
};

function cadastroAluno(depo) {
  const fase = store.get('ec-fase', '');
  return `<div class="al"><div class="wrap cad">
    <div class="rv">${sob('Área do aluno')}<h2>Treine Civil de graça, <span class="a1">no seu ritmo</span></h2>
      <p class="lede">${depo ? 'Para enviar o seu depoimento, crie o seu cadastro gratuito. Leva um minuto.' : 'Crie o seu cadastro gratuito e libere os desafios, os materiais de apoio e as aulas extras da Eduarda.'}</p>
      <ul class="beneficios">
        <li><span class="ico c1">${ic('raio')}</span><span><b>${todasQ().length} questões no estilo FGV</b><span>Em desafios por tema, com gabarito comentado e artigo de lei.</span></span></li>
        <li><span class="ico c2">${ic('grafico')}</span><span><b>Seu desempenho em gráficos</b><span>Acertos por tema, evolução por dia e o que revisar primeiro.</span></span></li>
        <li><span class="ico c3">${ic('medalha')}</span><span><b>Pontos, níveis e selos</b><span>Do nível 1, Primeiros passos, ao nível 7, Referência.</span></span></li>
        <li><span class="ico c4">${ic('play')}</span><span><b>Materiais e aulas extras</b><span>O que a Eduarda separar para os alunos fica aqui.</span></span></li>
      </ul></div>
    <form class="form rv d1" id="fCad" novalidate>
      <h3 style="font-size:22px">Cadastro gratuito</h3>
      <div class="campo"><label for="cNome">Nome completo</label><input id="cNome" autocomplete="name" required maxlength="80"></div>
      <div class="grid2"><div class="campo"><label for="cUF">Estado</label><select id="cUF" required><option value="">Escolha</option>${UFS.map(u => `<option>${u}</option>`).join('')}</select></div>
        <div class="campo"><label for="cFase">Etapa</label><select id="cFase">${Object.entries(FASES).map(([k, v]) => `<option value="${k}" ${k === fase ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>
      <div class="campo"><label for="cMat">Matéria da 2ª fase</label><select id="cMat" required>${MATERIAS.map(m => `<option>${m}</option>`).join('')}</select></div>
      <div class="grid2"><div class="campo"><label for="cWhats">WhatsApp</label><input id="cWhats" inputmode="tel" autocomplete="tel" placeholder="(81) 99999-9999" required maxlength="16"></div>
        <div class="campo"><label for="cMail">E-mail</label><input id="cMail" type="email" autocomplete="email" required maxlength="90"></div></div>
      <label class="consent"><input type="checkbox" id="cOk" required><span>Autorizo a Eduarda Caraciolo a usar estes dados para me enviar conteúdos e avisos de estudo. Posso pedir a exclusão a qualquer momento.</span></label>
      <p class="erro-f" id="cErro" role="alert"></p>
      <button class="btn" type="submit">${ic('check')}Criar meu cadastro</button>
    </form></div></div>`;
}
const mascaraWhats = v => { const d = v.replace(/\D/g, '').slice(0, 11); if (d.length <= 2) return d; if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`; if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`; return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`; };

function painelAluno() {
  const s = statsDe(EU), qs = todasQ(), areas = [...new Set(qs.map(q => q.area))];
  const porArea = areas.map(a => { const ids = qs.filter(q => q.area === a).map(q => q.id), r = ids.map(id => EU.resp?.[id]).filter(Boolean); return { r: a, n: r.length, ac: r.filter(x => x.ok).length }; });
  const dias = [...Array(14)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 13 + k); const iso = isoDe(d); const n = Object.values(EU.resp || {}).filter(x => x.t && isoDe(new Date(x.t)) === iso).length; return { r: k === 13 ? 'hoje' : k % 2 ? '' : `${d.getDate()}/${d.getMonth() + 1}`, v: n, t: n || '' }; });
  const fraca = porArea.filter(a => a.n).sort((a, b) => a.ac / a.n - b.ac / b.n)[0];
  const prox = desafios().find(d => !EU.desafios?.[d.nome]) || desafios()[0];
  const mis = missaoHoje(), misFeita = !!EU.missoes?.[hojeISO()], misN = mis.filter(q => EU.resp?.[q.id] && isoDe(new Date(EU.resp[q.id].t)) === hojeISO()).length, sem = respSemana(EU);
  return `${faixaJogo(mis, misFeita, misN, sem)}<div class="kp4">
      <div class="kp rv"><span class="ico c1">${ic('check')}</span><div><b data-conta="${s.n}">0</b><span>questões respondidas</span></div></div>
      <div class="kp rv d1"><span class="ico c2">${ic('alvo')}</span><div><b data-conta="${s.pc}" data-suf="%">0</b><span>de acerto</span></div></div>
      <div class="kp rv d2"><span class="ico c3">${ic('fogo')}</span><div><b data-conta="${sequencia(EU.dias)}">0</b><span>${sequencia(EU.dias) === 1 ? 'dia seguido' : 'dias seguidos'}</span></div></div>
      <div class="kp rv d3"><span class="ico c4">${ic('medalha')}</span><div><b data-conta="${SELOS.filter(x => x[2](EU)).length}">0</b><span>de ${SELOS.length} selos</span></div></div></div>
    <div class="g2"><div class="cx rv"><h3>Desempenho por tema <small>acertos / respondidas</small></h3>
        ${s.n ? barras(porArea.map((a, k) => ({ r: a.r, v: a.n ? pct(a.ac, a.n) : 0, t: a.n ? `${pct(a.ac, a.n)}% · ${a.ac}/${a.n}` : 'ainda não treinou', cls: CORES[k % 4] })), { max: 100 }) : `<div class="vazio"><h3>Seu gráfico começa aqui</h3><p>Responda ao primeiro desafio e veja o seu desempenho por tema.</p></div>`}</div>
      <div class="cx rv d1" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center"><h3 style="margin:0">Aproveitamento geral</h3>
        ${donut([{ r: 'Acertos', v: s.ac, cor: 'var(--wine)' }, { r: 'Erros', v: s.n - s.ac, cor: 'var(--rosa)' }], s.pc + '%', 'de acerto')}
        ${legenda([{ r: 'Acertos', v: s.ac, cor: '#6E2F3A' }, { r: 'Erros', v: s.n - s.ac, cor: '#E7A3AE' }])}</div></div>
    <div class="g2b"><div class="cx rv"><h3>Seus últimos 14 dias <small>questões por dia</small></h3>${colunas(dias, 13)}</div>
      <div class="cx rv d1"><h3>Próximo passo</h3>
        ${fraca ? `<p style="color:var(--mute)">Seu tema com menos acertos até agora é <b style="color:var(--ink)">${esc(fraca.r)}</b> (${pct(fraca.ac, fraca.n)}%). Que tal refazer esse desafio?</p><div class="acoes" style="margin-top:16px"><button class="btn" data-desafio="${esc(fraca.r)}">${ic('repete')}Treinar ${esc(fraca.r)}</button></div>`
          : `<p style="color:var(--mute)">Comece pelo desafio <b style="color:var(--ink)">${esc(prox.nome)}</b>: ${prox.qs.length} questões no estilo FGV, com gabarito comentado.</p><div class="acoes" style="margin-top:16px"><button class="btn" data-desafio="${esc(prox.nome)}">${ic('raio')}Começar agora</button></div>`}
      </div></div>`;
}
function listaDesafios() {
  const ds = desafios(), series = [...new Set(ds.map(d => d.serie))].sort((a, b) => (a === 'Jogos' ? -1 : b === 'Jogos' ? 1 : 0));
  return modosJogo() + series.map(se => `<div class="sec-h" style="margin-top:8px"><div><h2 style="font-size:26px">${esc(se)}</h2><p>${se === '30 questões de Civil' ? 'Questões no estilo FGV, com gabarito comentado. Cada acerto vale 10 pontos; terminar um desafio vale mais 20.' : 'Questões autorais da Eduarda.'}</p></div></div>
    <div class="desafios" style="margin-bottom:34px">${ds.filter(d => d.serie === se).map((d, k) => { const feitos = d.qs.filter(q => EU.resp?.[q.id]).length, info = EU.desafios?.[d.nome];
      return `<button class="dsf ${info ? 'feito' : ''} rv d${k % 3}" data-desafio="${esc(d.nome)}">${info?.melhor === 100 ? `<span class="med" title="Gabaritou">${ic('trofeu')}</span>` : ''}
        <div class="tp"><span class="tg">${d.qs.length} ${d.qs.length === 1 ? 'questão' : 'questões'}</span></div><h3>${esc(d.nome)}</h3><p>${esc([...new Set(d.qs.map(q => q.tema))].slice(0, 4).join(' · '))}</p>
        <div class="pb"><i style="width:${pct(feitos, d.qs.length)}%"></i></div><div class="rod"><span>${info ? `Melhor resultado: ${info.melhor}%` : feitos ? `${feitos} de ${d.qs.length} respondidas` : 'Ainda não começou'}</span><span>${ic('seta')}</span></div></button>`; }).join('')}</div>`).join('');
}
function abreDesafio(nome) { const d = desafios().find(x => x.nome === nome); if (!d) return; quiz = { nome, qs: d.qs, i: 0, esc: {}, ganho: 0, combo: 0 }; alunoAba = 'desafios'; render(true); scrollTo({ top: 0, behavior: 'smooth' }); }
function telaQuiz() {
  const z = quiz;
  if (z.i >= z.qs.length) { const ac = z.qs.filter(q => z.esc[q.id] === q.r).length, p = pct(ac, z.qs.length);
    return `<div class="resultado"><span class="sob" style="justify-content:center">${sob('Desafio concluído')}</span><h2>${esc(z.nome)}</h2>
      ${donut([{ r: 'Acertos', v: ac, cor: 'var(--wine)' }, { r: 'Erros', v: z.qs.length - ac, cor: 'var(--rosa)' }], p + '%', `${ac} de ${z.qs.length}`)}
      ${z.tipo === 'missao' ? `<p class="status">${EU.missoes?.[hojeISO()] ? 'Missão de hoje cumprida! Volte amanhã para manter a sequência.' : ''}</p>` : ''}<p class="lede" style="margin-inline:auto">${p === 100 ? 'Gabaritou! Selo garantido.' : p >= 70 ? 'Mandou bem. Leia os comentários das que errou e siga em frente.' : 'Cada erro aqui é um acerto na prova. Releia os comentários e tente de novo.'}</p>
      <p style="margin-top:12px;font:700 18px Inter Tight;color:var(--wine)">+${z.ganho} pontos</p>
      <div class="acoes" style="justify-content:center"><button class="btn" data-quiz="sair">${ic('volta')}Voltar aos desafios</button>${z.tipo ? '' : `<button class="btn out" data-desafio="${esc(z.nome)}">${ic('repete')}Refazer</button>`}</div></div>`; }
  const q = z.qs[z.i], e = z.esc[q.id], resp = e !== undefined;
  return `<div class="quiz"><div class="topo-q"><button class="btn ghost sm" data-quiz="sair">${ic('volta')}Sair</button><div class="trilha" aria-hidden="true">${z.qs.map((x, k) => `<i class="${z.esc[x.id] !== undefined ? (z.esc[x.id] === x.r ? 'ok' : 'no') : k === z.i ? 'at' : ''}"></i>`).join('')}</div><span class="combo ${(z.combo || 0) >= 3 ? 'on' : ''}" title="Acertos seguidos">${ic('fogo')} ${z.combo || 0}</span><span class="status">${z.i + 1} de ${z.qs.length}</span></div>
    <div class="qcard" aria-live="polite"><div class="qt"><b>${esc(q.area)} · ${esc(q.tema)}</b><span>${esc(z.nome)}</span></div>
      <p class="enun ${ehMito(q) ? 'frase' : ''}">${mdl(q.enunciado)}</p><p class="cmd">${esc(q.comando || 'Assinale a afirmativa correta.')}</p>
      <div class="alts ${ehMito(q) ? 'mv' : ''}">${q.alt.map((a, k) => `<button class="alt ${resp ? (k === q.r ? 'ok' : k === e ? 'no' : '') : ''}" data-alt="${k}" ${resp ? 'disabled' : ''}>${ehMito(q) ? '' : `<span class="l">${'ABCD'[k]}</span>`}<span>${mdl(a)}</span></button>`).join('')}</div>
      ${resp ? `<div class="explic"><b class="r ${e === q.r ? 'ok' : 'no'}">${e === q.r ? (z.combo >= 3 ? `Acertou · combo ${z.combo}!` : 'Acertou') : ehMito(q) ? `É ${q.alt[q.r].toLowerCase()}` : `Resposta: letra ${'ABCD'[q.r]}`}</b><div>${mdl(q.coment)}</div></div>
        <div class="acoes" style="justify-content:flex-end"><button class="btn" data-quiz="prox">${z.i + 1 < z.qs.length ? 'Próxima questão' : 'Ver resultado'} ${ic('seta')}</button></div>` : ''}</div></div>`;
}
function responde(k, el) {
  const z = quiz, q = z.qs[z.i]; if (z.esc[q.id] !== undefined) return; z.esc[q.id] = k;
  const ok = k === q.r; EU.resp = EU.resp || {};
  let ganho = 0;
  z.combo = ok ? (z.combo || 0) + 1 : 0; EU.maiorCombo = Math.max(EU.maiorCombo || 0, z.combo);
  if (!EU.resp[q.id]) { ganho = ok ? XP_ACERTO : XP_ERRO; EU.resp[q.id] = { e: k, ok, t: Date.now() }; }
  else if (z.tipo === 'revisao' && ok && !EU.resp[q.id].ok && !EU.resp[q.id].rev) { ganho = 3; EU.resp[q.id].rev = Date.now(); }
  if (ok && z.combo >= 3) ganho += 2;
  const nvAntes = nivelDe(EU.xp || 0).n;
  if (z.i + 1 === z.qs.length) { const ac = z.qs.filter(x => z.esc[x.id] === x.r).length, p = pct(ac, z.qs.length), d = EU.desafios?.[z.nome];
    if (z.tipo === 'missao') { EU.missoes = EU.missoes || {}; if (!EU.missoes[hojeISO()]) { EU.missoes[hojeISO()] = p; ganho += XP_MISSAO; setTimeout(confete, 300); toast(`${ic('cal')} Missão de hoje cumprida: <b>+${XP_MISSAO} pontos</b>`); } }
    else if (!z.tipo || z.tipo === 'trilha') { EU.desafios = EU.desafios || {}; if (!d) ganho += XP_DESAFIO; EU.desafios[z.nome] = { melhor: Math.max(d?.melhor || 0, p), vezes: (d?.vezes || 0) + 1, t: Date.now() }; }
    if (p === 100 && z.qs.length >= 3) setTimeout(confete, 300); }
  EU.xp = (EU.xp || 0) + ganho; z.ganho += ganho; registraDia(); salvaAluno();
  render(false);
  if (ganho && el) { const r = el.getBoundingClientRect(), v = document.createElement('div'); v.className = 'xp-voa'; v.textContent = `+${ganho}`; v.style.left = (r.right - 70) + 'px'; v.style.top = (r.top) + 'px'; document.body.append(v); setTimeout(() => v.remove(), 1300); }
  const nv = nivelDe(EU.xp).n; if (nv > nvAntes) confete(); if (nv > nvAntes) toast(`${ic('medalha')} Você subiu para o <b>nível ${nv}: ${esc(nivelDe(EU.xp).nome)}</b>`);
}
function materiaisAluno() { const pdfs = typeof PDFS !== 'undefined' ? PDFS : [], extra = daArea('material');
  return `<div class="g2b" style="margin-top:0"><div><h3 style="font-size:20px;margin-bottom:14px">PDFs da Eduarda</h3><div class="lista-m">${pdfs.map(p => `<button class="lm" style="text-align:left;width:100%" data-baixa="${esc(p.arquivo)}" data-nome="${esc(p.nome)}"><span class="ico c1">${ic('baixar')}</span><span><b>${esc(p.titulo)}</b><small>${esc(p.fase)} · ${p.paginas} páginas</small></span><span class="ir">${ic('baixar')}</span></button>`).join('')}</div></div>
    <div><h3 style="font-size:20px;margin-bottom:14px">Materiais de apoio</h3><div class="lista-m">${extra.map(m => `<a class="lm" href="${urlOk(m.link) ? esc(m.link) : '#/aluno'}" target="_blank" rel="noopener"><span class="ico c2">${ic('link')}</span><span><b>${esc(m.titulo)}</b><small>${esc(m.desc || '')}</small></span><span class="ir">${ic('seta')}</span></a>`).join('') || `<div class="cx vazio"><h3>Em breve</h3><p>Quando a Eduarda separar um material para os alunos, ele aparece aqui.</p></div>`}</div></div></div>`; }
const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };
function aulasAluno() { const l = daArea('aula');
  return l.length ? `<div class="g2b" style="margin-top:0">${l.map(a => `<div class="cx rv"><h3>${esc(a.titulo)}</h3><p style="color:var(--mute);margin-top:-8px">${esc(a.desc || '')}</p>${ytId(a.link) ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(a.link)}" title="${esc(a.titulo)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>` : urlOk(a.link) ? `<a class="btn sm" href="${esc(a.link)}" target="_blank" rel="noopener">${ic('play')}Assistir</a>` : ''}</div>`).join('')}</div>`
    : `<div class="cx vazio"><span class="ico c3" style="margin:0 auto 14px">${ic('play')}</span><h3>As aulas extras chegam aqui</h3><p>Quando a Eduarda gravar uma aula exclusiva para os alunos, ela aparece nesta aba. Enquanto isso, que tal um desafio?</p><div class="acoes" style="justify-content:center"><button class="btn" data-alaba="desafios">${ic('raio')}Ver os desafios</button></div></div>`; }
function conquistas() { return `<div class="selos-g">${SELOS.map(([t, d, f, i], k) => `<div class="sl ${f(EU) ? 'on' : ''} rv d${k % 3}"><div class="md">${ic(i)}</div><b>${t}</b><small>${f(EU) ? 'Conquistado' : d}</small></div>`).join('')}</div>
  <div class="cx rv" style="margin-top:18px"><h3>Níveis</h3><div class="chart">${NIVEIS.map(([m, n], k) => { const nv = nivelDe(EU.xp || 0).n; return `<div class="br ${k + 1 <= nv ? 'c3' : 'c4'}"><div class="nm"><span>Nível ${k + 1} · ${n}</span><small>${m} pontos</small></div><div class="b"><i style="width:${k + 1 < nv ? 100 : k + 1 === nv ? Math.round(nivelDe(EU.xp || 0).frac * 100) : 0}%"></i></div></div>`; }).join('')}</div></div>`; }
function perfilAluno() { return `<div class="g2b" style="margin-top:0"><form class="cx" id="fPerfil"><h3>Meus dados</h3><div style="display:grid;gap:12px">
    <div class="campo"><label for="pNome">Nome completo</label><input id="pNome" value="${esc(EU.nome)}" required maxlength="80"></div>
    <div class="grid2"><div class="campo"><label for="pUF">Estado</label><select id="pUF">${UFS.map(u => `<option ${u === EU.estado ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
      <div class="campo"><label for="pFase">Etapa</label><select id="pFase">${Object.entries(FASES).map(([k, v]) => `<option value="${k}" ${k === EU.fase ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>
    <div class="campo"><label for="pMat">Matéria da 2ª fase</label><select id="pMat">${MATERIAS.map(m => `<option ${m === EU.materia ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
    <div class="grid2"><div class="campo"><label for="pWhats">WhatsApp</label><input id="pWhats" value="${esc(EU.whats)}" maxlength="16"></div><div class="campo"><label for="pMail">E-mail</label><input id="pMail" type="email" value="${esc(EU.email)}" maxlength="90"></div></div>
    <button class="btn" type="submit">${ic('check')}Salvar</button></div></form>
    <div class="cx"><h3>Meu histórico</h3><dl class="dl"><dt>Cadastro</dt><dd>${dataBR(EU.criado || Date.now())}</dd><dt>Pontos</dt><dd>${EU.xp || 0}</dd><dt>Desafios feitos</dt><dd>${Object.keys(EU.desafios || {}).length}</dd><dt>Onde fica salvo</dt><dd>${modoAluno === 'db' ? 'Na sua conta' : 'Neste aparelho'}</dd></dl>
      <div class="acoes"><button class="btn out sm" data-alaba="depoimento">${ic('coracao')}Enviar um depoimento</button><button class="btn ghost sm" id="sairAluno">${ic('sair')}Sair deste aparelho</button></div></div></div>`; }
function formDepoimento() { return `<form class="cx" id="fDep" style="max-width:640px;margin-inline:auto"><h3>Conte como foi estudar com a Eduarda</h3><div style="display:grid;gap:12px">
  <div class="campo"><label for="dTexto">Seu depoimento</label><textarea id="dTexto" required maxlength="600" placeholder="Ex.: como foi a sua preparação, a prova e o resultado"></textarea></div>
  <div class="campo"><label for="dDet">Como quer aparecer</label><input id="dDet" maxlength="80" placeholder="Ex.: aprovada no 46º exame, Recife/PE"></div>
  <label class="consent"><input type="checkbox" id="dOk" required><span>Autorizo a publicação do meu depoimento com o meu primeiro nome no site da Eduarda.</span></label>
  <p class="erro-f" id="dErro" role="alert"></p><button class="btn" type="submit">${ic('coracao')}Enviar depoimento</button></div></form>`; }

function ligaAluno() {
  ligaJogos();
  $$('[data-alaba]').forEach(b => b.onclick = () => { alunoAba = b.dataset.alaba; quiz = null; if (alunoAba !== 'relampago') { rel = null; clearInterval(relT); } render(true); });
  $$('[data-desafio]').forEach(b => b.onclick = () => abreDesafio(b.dataset.desafio));
  $$('[data-alt]').forEach(b => b.onclick = () => responde(+b.dataset.alt, b));
  $$('[data-quiz]').forEach(b => b.onclick = () => { if (b.dataset.quiz === 'sair') { quiz = null; alunoAba = 'desafios'; } else quiz.i++; render(true); });
  const w = $('#cWhats'); if (w) w.oninput = () => w.value = mascaraWhats(w.value);
  const pw = $('#pWhats'); if (pw) pw.oninput = () => pw.value = mascaraWhats(pw.value);
  const fc = $('#fCad'); if (fc) fc.onsubmit = e => { e.preventDefault();
    const nome = $('#cNome').value.trim(), uf = $('#cUF').value, whats = $('#cWhats').value.trim(), email = $('#cMail').value.trim();
    const erro = !nome || nome.length < 3 ? 'Escreva o seu nome completo.' : !uf ? 'Escolha o seu estado.' : whats.replace(/\D/g, '').length < 10 ? 'Confira o WhatsApp, com DDD.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Confira o e-mail.' : !$('#cOk').checked ? 'Marque a autorização para continuar.' : '';
    if (erro) { $('#cErro').textContent = erro; return; }
    EU = { nome, estado: uf, materia: $('#cMat').value, fase: $('#cFase').value, whats, email, criado: Date.now(), xp: 0, resp: {}, desafios: {}, dias: [], origem: 'site', ...(EU && EU.resp ? { resp: EU.resp } : {}) };
    salvaAluno(true); toast(`${ic('check')} Cadastro criado. Boas-vindas à <b>área do aluno</b>!`); alunoAba = rota()[1] === 'depoimento' ? 'depoimento' : 'painel'; render(true); };
  const fp = $('#fPerfil'); if (fp) fp.onsubmit = e => { e.preventDefault(); Object.assign(EU, { nome: $('#pNome').value.trim() || EU.nome, estado: $('#pUF').value, fase: $('#pFase').value, materia: $('#pMat').value, whats: $('#pWhats').value.trim(), email: $('#pMail').value.trim() }); salvaAluno(true); toast(`${ic('check')} Dados salvos`); render(false); };
  const sa = $('#sairAluno'); if (sa) sa.onclick = () => { if (!confirm('Sair deste aparelho? Se o seu progresso estiver só aqui, ele será apagado.')) return; store.del('ec-aluno'); EU = null; if (modoAluno === 'local') modoAluno = 'local'; render(true); };
  const fd = $('#fDep'); if (fd) fd.onsubmit = async e => { e.preventDefault(); const texto = $('#dTexto').value.trim();
    if (texto.length < 20) { $('#dErro').textContent = 'Escreva um pouco mais (pelo menos 20 caracteres).'; return; }
    if (!$('#dOk').checked) { $('#dErro').textContent = 'Marque a autorização para enviar.'; return; }
    const doc = { texto, detalhe: $('#dDet').value.trim(), nome: String(EU.nome || '').split(' ')[0], estado: EU.estado || '', criado: Date.now() };
    if (modoAluno === 'db') { try { await DB.collection('envios').doc(uidAluno).set(doc); toast(`${ic('coracao')} Recebido! A Eduarda vai ler o seu depoimento.`); alunoAba = 'painel'; render(true); return; } catch {} }
    $('#dErro').innerHTML = `Não consegui enviar daqui. Mande pelo Instagram: <a href="${INSTA}" target="_blank" rel="noopener" style="color:var(--wine)">@eduardacaraciolo</a>.`; };
}

// faixa do topo do painel: missão do dia, meta da semana e relâmpago
function faixaJogo(mis, feita, n, sem) {
  return `<div class="faixa-jogo">
    <div class="fj missao rv ${feita ? 'feita' : ''}"><span class="est-m">${feita ? ic('check') : ic('cal')}</span><div><small>Missão de hoje</small><b>${feita ? 'Cumprida!' : `${mis.length} desafios rápidos`}</b><span>${feita ? 'Volte amanhã para manter a sequência.' : `1 questão FGV, 1 caso de peça e 1 mito ou verdade · +${XP_MISSAO} pontos`}</span></div>${feita ? '' : `<button class="btn sm" data-missao="1">${n ? 'Continuar' : 'Começar'}</button>`}</div>
    <div class="fj meta rv d1"><div class="anel-meta" style="--p:${Math.min(100, pct(sem, META_SEMANA))}%"><b>${sem}</b></div><div><small>Meta da semana</small><b>${sem >= META_SEMANA ? 'Meta batida!' : `${sem} de ${META_SEMANA} questões`}</b><span>${sem >= META_SEMANA ? 'Siga treinando, cada uma conta.' : `Faltam ${META_SEMANA - sem}. A semana vira na segunda.`}</span></div></div>
    <div class="fj rel rv d2"><span class="est-m">${ic('raio')}</span><div><small>Relâmpago</small><b>Recorde: ${EU.relampago || 0}</b><span>60 segundos de mito ou verdade</span></div><button class="btn sm rosa" data-alaba="relampago">Jogar</button></div></div>`;
}
// cartões dos modos de jogo no topo da aba de desafios
function modosJogo() {
  const qs = todasQ(), r = EU.resp || {}, conta = f => { const l = qs.filter(f); return [l.filter(q => r[q.id]).length, l.length]; };
  const [pf, pt] = conta(q => q.tipo === 'peca'), [mf, mt] = conta(ehMito), [ff, ft] = conta(q => !q.tipo), err = errosAbertos().length;
  const card = (cls, i, t, d, rod, attr) => `<button class="modo ${cls} rv" ${attr}><span class="mi">${ic(i)}</span><b>${t}</b><small>${d}</small><span class="mr">${rod}</span></button>`;
  return `<div class="sec-h" style="margin-top:0"><div><h2 style="font-size:30px">Escolha o seu <span class="a1">jogo</span></h2><p>Tudo vale pontos, selos e sobe o seu nível.</p></div></div>
  <div class="modos">${card('m1', 'cal', 'Missão de hoje', '3 desafios rápidos que mudam todo dia', EU.missoes?.[hojeISO()] ? 'Cumprida ✓' : `+${XP_MISSAO} pontos`, 'data-missao="1"')}
    ${card('m2', 'raio', 'Relâmpago', '60 segundos de mito ou verdade, com combo', `Recorde ${EU.relampago || 0}`, 'data-alaba="relampago"')}
    ${card('m3', 'busca', 'Qual é a peça?', 'Casos autorais da Eduarda: descubra a medida cabível', `${pf}/${pt} casos`, `data-desafio="Qual é a peça? · casos 1 a 8"`)}
    ${card('m4', 'estrela', 'Mito ou verdade', 'Frases de Civil e ECA com o artigo na resposta', `${mf}/${mt} frases`, `data-desafio="Mito ou verdade · Código Civil"`)}
    ${card('m5', 'balanca', 'Questões FGV', `${ft} questões no estilo da prova, por tema`, `${ff}/${ft} questões`, `data-alaba="trilha"`)}
    ${card('m6', 'repete', 'Caderno de erros', 'Refaça o que errou e transforme em acerto', err ? `${err} para refazer` : 'Em dia', `data-alaba="caderno"`)}</div>`;
}
