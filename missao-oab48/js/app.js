// Área do aluno: login por e-mail + código, missão do dia (tarefas em lista), cronograma, simulados (download, cronômetro,
// folha de respostas e relatório), mentoria, desempenho e conquistas. Suporte no botão flutuante do WhatsApp.
import { sb, online, esc, boneco, marca, hojeISO, dataLocal, fmtDia, fmtSem, diasEntre, XP, xpDia, patente, PATENTES,
  FASES, TIPOS, sequencia, conquistas, icone, padrao, aviso, waLink, ORDEM_OAB, corrigir } from './base.js';

const raiz = document.getElementById('raiz');
const CHAVE = 'missao48_acesso', CHAVE_DEMO = 'missao48_demo';
let S = null;          // { aluno, config, dias, prog{data:p}, sims{n:acertos}, resp{n:[80]}, gabs{n:{link,gabarito,liberado}}, ranking }
let modo = 'online';   // online | demo
let hoje = hojeISO();
const abertas = {};    // tarefa aberta em cada lista (chave -> id)
const verRel = {};     // simulado com a folha reaberta para edição

const ler = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

// ---------- dados ----------
// chama uma função do banco; erro de acesso volta como {erro} (o banco conta as tentativas erradas)
async function rpc(nome, args) {
  const { data, error } = await sb().rpc(nome, args);
  if (error) throw Object.assign(new Error('Sem conexão com o servidor. Tente de novo.'), { rede: true });
  if (data?.erro) throw Object.assign(new Error(data.erro === 'bloqueado' ? 'Muitas tentativas erradas. Espere 15 minutos e tente de novo.' : 'E-mail ou código não conferem.'), { acesso: true });
  return data;
}
async function carregarOnline(email, codigo) {
  montar(await rpc('missao_painel', { p_email: email, p_codigo: codigo }));
}
// gravações em fila, uma por vez e na ordem dos cliques (cliques rápidos não chegam fora de ordem ao banco)
let fila = Promise.resolve(), pendentes = 0;
function enfileirar(fn, erroMsg) {
  pendentes++;
  fila = fila.then(fn).catch(er => aviso(er.acesso ? er.message : erroMsg)).finally(() => pendentes--);
  return fila;
}
addEventListener('beforeunload', e => { if (pendentes) { e.preventDefault(); e.returnValue = ''; } });
async function carregarDemo() {
  const base = await padrao();
  const salvo = ler(CHAVE_DEMO, null);
  // dias de bateria sem questões cadastradas ganham questões de exemplo, só para mostrar a correção
  base.dias.forEach(d => {
    if (d.tipo === 'bateria' && !d.questoes?.length) d.questoes = Array.from({ length: 30 }, (_, i) => {
      const a = d.artigos[i % Math.max(d.artigos.length, 1)];
      return { exame: 'exemplo', numero: i + 1, materia: d.materias[i % d.materias.length] || '', gabarito: 'ABCD'[(i * 7 + d.data.length) % 4],
        dispositivo: a ? `${a.lei}, ${a.dispositivo}` : '', extra: i >= 20,
        enunciado: `Questão de exemplo de ${d.materias[i % d.materias.length] || 'Direito'}. No site publicado, aqui aparece o enunciado oficial da questão da OAB, cadastrado no painel.`,
        alternativas: ['Primeira alternativa de exemplo.', 'Segunda alternativa de exemplo.', 'Terceira alternativa de exemplo.', 'Quarta alternativa de exemplo.'] };
    });
  });
  const prog = salvo?.prog ?? {
    '2026-12-14': { principal: true, extras: 10, corrigido: true, artigos_lidos: true, erros: [2, 7, 11, 15], refeitos: [2] },
    '2026-12-15': { principal: true, extras: 4, corrigido: true, artigos_lidos: false, erros: [0, 5, 9], refeitos: [] } };
  const gab = n => base.simulados?.find(x => x.numero === n) || { link: '', gabarito: Array.from({ length: 80 }, (_, i) => 'ABCD'[(i * 5 + 3) % 4]).join('') };
  montar({ aluno: { nome: 'Aluno de demonstração', email: 'demo', prioridades: [],
      mentoria_em: '2026-12-22T14:00:00-03:00', mentoria_link: 'https://meet.google.com/', mentoria_feita: false },
    config: base.config, dias: base.dias,
    progresso: Object.entries(prog).map(([data, p]) => ({ data, ...p })),
    simulados: Object.entries(salvo?.sims ?? {}).map(([n, s]) => ({ numero: +n, ...s })),
    gabaritos: [1, 2, 3].map(n => ({ numero: n, link: gab(n).link, liberado: true, gabarito: gab(n).gabarito })), ranking: null });
  S.aluno.plano = salvo?.plano || {};
  S.dias = aplicarPlano(S.diasBase);
}
function montar(d) {
  S = { aluno: d.aluno, config: d.config || {}, diasBase: d.dias || [], ranking: d.ranking,
    prog: Object.fromEntries((d.progresso || []).map(p => [p.data, p])),
    sims: Object.fromEntries((d.simulados || []).map(s => [s.numero, s.acertos])),
    resp: Object.fromEntries((d.simulados || []).map(s => [s.numero, s.respostas || []])),
    gabs: Object.fromEntries((d.gabaritos || []).map(g => [g.numero, g])) };
  S.dias = aplicarPlano(S.diasBase);
}

// ---------- plano do aluno: tempo, questões por dia, folgas e data dos simulados ----------
const PLANO = { minutos: 120, questoes: 20, folgas: [], simulados: {} };
const plano = () => ({ ...PLANO, ...(S.aluno.plano || {}) });
const MIN_Q = 3;  // minutos por questão, como na prova (5 h para 80)
const folga = d => plano().folgas.includes(dataLocal(d.data).getDay()) && d.tipo !== 'simulado' && d.tipo !== 'vespera';
function aplicarPlano(base) {
  const pl = { ...PLANO, ...(S.aluno.plano || {}) };
  const dias = base.map(d => ({ ...d }));
  // simulado em outra data: troca de lugar com o dia escolhido (o conteúdo dos dois só muda de data)
  const sims = dias.filter(d => d.tipo === 'simulado');
  sims.forEach((sd, k) => {
    const alvo = pl.simulados?.[k + 1]; if (!alvo || alvo === sd.data) return;
    const outro = dias.find(d => d.data === alvo);
    if (!outro || outro.tipo === 'simulado' || outro.tipo === 'vespera') return;
    [outro.data, sd.data] = [sd.data, outro.data];
  });
  dias.sort((a, b) => a.data < b.data ? -1 : 1);
  // questões por dia: as primeiras N da lista (principais antes das extras) viram o bloco principal
  for (const d of dias) if (d.tipo === 'bateria' && d.questoes?.length) {
    const ord = [...d.questoes.map((q, i) => ({ q, i })).filter(x => !x.q.extra), ...d.questoes.map((q, i) => ({ q, i })).filter(x => x.q.extra)];
    const n = Math.min(pl.questoes, ord.length), princ = new Set(ord.slice(0, n).map(x => x.i));
    d.questoes = d.questoes.map((q, i) => ({ ...q, extra: !princ.has(i) }));
  }
  return dias;
}
// a tela muda na hora; a gravação no banco segue em segundo plano
function salvarDia(data, p) {
  const v = JSON.parse(JSON.stringify({ ...p, data }));
  S.prog[data] = v;
  if (modo === 'demo') return gravar(CHAVE_DEMO, { ...ler(CHAVE_DEMO, {}), prog: S.prog });
  const a = ler(CHAVE, {});
  enfileirar(() => rpc('missao_salvar', { p_email: a.email, p_codigo: a.codigo, p_data: data, p: v }), 'Não salvou. Confira a conexão e marque de novo.');
}
function salvarSimulado(n, acertos, por, respostas) {
  S.sims[n] = acertos; S.resp[n] = respostas;
  if (modo === 'demo') {
    const sv = ler(CHAVE_DEMO, {}); sv.sims = { ...(sv.sims || {}), [n]: { acertos, por_materia: por, respostas } };
    return gravar(CHAVE_DEMO, sv);
  }
  const a = ler(CHAVE, {});
  return enfileirar(() => rpc('missao_simulado', { p_email: a.email, p_codigo: a.codigo, p_numero: n, p_acertos: acertos, p_por_materia: por, p_respostas: respostas }), 'Não salvou o simulado. Confira a conexão e gere o relatório de novo.');
}
async function salvarPlano(pl) {
  if (modo === 'demo') { gravar(CHAVE_DEMO, { ...ler(CHAVE_DEMO, {}), plano: pl }); S.aluno.plano = pl; }
  else { const a = ler(CHAVE, {}); const r = await rpc('missao_plano', { p_email: a.email, p_codigo: a.codigo, p_plano: pl }); S.aluno.plano = r.plano; }
  S.dias = aplicarPlano(S.diasBase);
}

// ---------- cálculos ----------
const pDe = d => S.prog[d] || { principal: false, extras: 0, corrigido: false, artigos_lidos: false, erros: [], refeitos: [] };
const xpTotal = () => Object.values(S.prog).reduce((a, p) => a + xpDia(p), 0) + Object.keys(S.sims).length * XP.simulado + (S.aluno.mentoria_feita ? XP.mentoria : 0);
const diasSim = () => S.dias.filter(d => d.tipo === 'simulado');
const numSimulado = data => diasSim().findIndex(d => d.data === data) + 1;
const ordem = () => (S.config.ordem_oab?.length ? S.config.ordem_oab : ORDEM_OAB);
const isoDe = ts => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const hora = ts => new Date(ts).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const mentoriaDia = () => S.aluno.mentoria_em ? isoDe(S.aluno.mentoria_em) : null;
function estado(d) {
  const p = S.prog[d.data];
  const cheio = d.tipo === 'simulado' ? S.sims[numSimulado(d.data)] != null : p && p.principal && (d.tipo !== 'bateria' || (p.corrigido && p.artigos_lidos));
  if (cheio) return 'feito';
  if (p && (p.principal || p.corrigido || p.artigos_lidos || p.extras)) return 'parcial';
  if (d.data === hoje) return 'hoje';
  if (folga(d)) return 'folga';
  if (d.data < hoje && d.tipo !== 'opcional') return 'perdido';
  return '';
}
function diaAtual() {
  if (!S.dias.length) return null;
  return S.dias.find(d => d.data === hoje) || (hoje < S.dias[0].data ? S.dias[0] : S.dias[S.dias.length - 1]);
}
function todosErros() {
  const out = [];
  for (const d of S.dias) {
    const p = S.prog[d.data]; if (!p) continue;
    for (const i of p.erros || []) { const q = d.questoes?.[i]; if (q) out.push({ d, i, q, refeito: (p.refeitos || []).includes(i) }); }
  }
  return out;
}
const nomeQ = q => q.exame === 'exemplo' ? `Questão ${esc(q.numero)}` : `Exame ${esc(q.exame)} · questão ${esc(q.numero)}`;
const dispo = a => `<b>${esc(a.lei)}</b>, ${esc(a.dispositivo)}${a.nota ? ` <span class="sub">· ${esc(a.nota)}</span>` : ''}`;

// ---------- respostas das baterias ----------
const respK = data => `missao48_resp_${data}`;                       // rascunho das letras, neste aparelho, até conferir
const rascunho = data => ({ ...(pDe(data).respostas || {}), ...ler(respK(data), {}) });
const certa = (q, l) => q.gabarito === '*' || (!!l && l === q.gabarito);   // * = anulada, vale para todos
const linkQ = (data, i) => `#questoes-${data}-q${i}`;
const minLei = (d, erros) => Math.max(10, ((d.artigos?.length || 0) + erros) * 2);
function tempoDia(d) {
  if (d.tipo === 'simulado') return 300;
  if (d.tipo !== 'bateria') return 60;
  const qs = d.questoes || [], np = qs.filter(q => !q.extra).length || plano().questoes;
  return np * MIN_Q + 15 + minLei(d, (pDe(d.data).erros || []).length);
}

// ---------- lista de tarefas: a lista é a própria tela, cada item abre o que fazer ----------
function tog(id, on, txt) { return `<button class="toggle" id="${id}" aria-pressed="${!!on}"><span class="cx"></span>${txt}</button>`; }
function listaTarefas(el, chave, ts) {
  const obrig = ts.filter(t => !t.opcional), ok = obrig.filter(t => t.feito).length;
  const proxima = ts.find(t => !t.feito && !t.bloqueada && !t.opcional) || ts.find(t => !t.feito && !t.bloqueada);
  const aberta = abertas[chave] !== undefined ? abertas[chave] : proxima?.id;
  el.innerHTML = `<div class="progTarefas"><span><b>${ok} de ${obrig.length}</b> tarefas feitas${ts.length > obrig.length ? ` <span class="sub">· mais ${ts.length - obrig.length} opcional</span>` : ''}</span>
      <div class="barra"><i style="width:${obrig.length ? ok / obrig.length * 100 : 0}%"></i></div></div>
    <ol class="tarefas">${ts.map((t, k) => `<li class="tarefa ${t.feito ? 'ok' : ''} ${t.bloqueada ? 'trava' : ''}" id="t-${t.id}">
      <button class="tCab" aria-expanded="${aberta === t.id}" data-t="${t.id}">
        <span class="nT">${t.feito ? '✓' : t.marca || k + 1}</span>
        <span class="tTxt"><b>${t.titulo}</b><small>${t.resumo}</small></span>
        <span class="tFim">${t.opcional ? '<span class="chip">opcional</span>' : ''}${t.xp ? `<span class="xp">+${t.xp} XP</span>` : ''}<span class="seta" aria-hidden="true"></span></span></button>
      <div class="tCorpo" ${aberta === t.id ? '' : 'hidden'}>${t.bloqueada ? `<p class="sub">${t.bloqueada}</p>` : t.corpo}</div></li>`).join('')}</ol>`;
  el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
    const id = b.dataset.t, abrir = b.getAttribute('aria-expanded') !== 'true';
    abertas[chave] = abrir ? id : null;
    el.querySelectorAll('[data-t]').forEach(x => { const on = abrir && x.dataset.t === id; x.setAttribute('aria-expanded', on); x.nextElementSibling.hidden = !on; });
  });
  ts.forEach(t => { if (!t.bloqueada && t.ligar) t.ligar(el.querySelector(`#t-${t.id} .tCorpo`)); });
}
function irPara(chave, id, alvo) {
  abertas[chave] = id; render();
  requestAnimationFrame(() => {
    const el = document.getElementById(alvo) || document.getElementById(`t-${id}`); if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('pisca'); setTimeout(() => el.classList.remove('pisca'), 1800);
  });
}

// ---------- tarefas de cada tipo de dia ----------
function tarefasDia(d) {
  const p = { ...pDe(d.data) }; p.erros = [...(p.erros || [])]; p.refeitos = [...(p.refeitos || [])];
  const chave = d.tipo === 'simulado' ? `sim-${numSimulado(d.data)}` : d.data;
  const salvar = async msg => { await salvarDia(d.data, p); if (msg) aviso(msg); render(); };
  const link = txt => d.link ? `<a class="btn peq" href="${esc(d.link)}" target="_blank" rel="noopener">${icone('download', 18)} ${txt}</a>` : '<span class="chip alerta">O link aparece aqui quando for publicado</span>';
  const ts = [];
  if (mentoriaDia() === d.data) ts.push(tarefaMentoria());
  if (d.tipo === 'simulado') return [...ts, ...tarefasSimulado(numSimulado(d.data), chave)];

  if (d.tipo === 'vespera') {
    const lista = S.config.checklist || [];
    ts.push({ id: 'check', titulo: 'Confira o checklist da prova', resumo: 'Documento, caneta, local e horário. Marque o que já está pronto.', feito: lista.length > 0 && lista.every((_, i) => p.erros.includes(i)),
      corpo: `<div class="questoes">${lista.map((t, i) => `<label class="qq check"><input type="checkbox" data-c="${i}" ${p.erros.includes(i) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>`,
      ligar: c => c.querySelectorAll('[data-c]').forEach(x => x.onchange = () => { const i = +x.dataset.c; p.erros = x.checked ? [...p.erros, i] : p.erros.filter(y => y !== i); salvar(); }) });
    ts.push({ id: 'curta', titulo: 'Faça uma revisão curta', resumo: 'Só os artigos que mais geraram erros. Nada de matéria nova.', feito: p.principal, xp: XP.principal,
      corpo: `<div class="linha"><a class="btn linha peq" href="#desempenho">Ver os artigos que mais errei</a>${tog('tPrinc', p.principal, 'Revisão feita')}</div>`,
      ligar: c => c.querySelector('#tPrinc').onclick = () => { p.principal = !p.principal; salvar(p.principal ? `Pronto para amanhã. +${XP.principal} XP` : ''); } });
    return ts;
  }

  if (d.tipo === 'revisao' || d.tipo === 'opcional') {
    const erros = todosErros().filter(e => !e.refeito && (!d.materias?.length || d.materias.includes(e.q.materia)));
    ts.push({ id: 'refazer', titulo: d.tipo === 'opcional' ? 'Revisão curta' : 'Refaça as questões que você errou', opcional: d.tipo === 'opcional', xp: XP.principal, feito: p.principal,
      resumo: erros.length ? `${erros.length} questões erradas${d.materias?.length ? ' destas matérias' : ''} esperam por você. Refaça sem olhar o gabarito.` : 'Nenhum erro pendente aqui: use o tempo para reler os artigos.',
      corpo: `${erros.length ? `<div class="questoes">${erros.slice(0, 30).map(e => `<div class="qq"><span class="g">${esc(e.q.gabarito)}</span>
          <span><a href="${linkQ(e.d.data, e.i)}">${nomeQ(e.q)}</a><small>errada em ${fmtDia(e.d.data)} · ${esc(e.q.materia || '')}${e.q.dispositivo ? ` · ${esc(e.q.dispositivo)}` : ''}</small></span>
          <button data-rf="${e.d.data}|${e.i}">refiz</button></div>`).join('')}</div>` : ''}
        <div class="linha" style="margin-top:12px">${d.link ? link('Abrir a lista do dia') : ''}${tog('tPrinc', p.principal, 'Revisão feita')}</div>`,
      ligar: c => {
        c.querySelector('#tPrinc').onclick = () => { p.principal = !p.principal; salvar(p.principal ? `Revisão registrada. +${XP.principal} XP` : ''); };
        c.querySelectorAll('[data-rf]').forEach(b => b.onclick = async () => { const [dt, i] = b.dataset.rf.split('|'); const q = { ...pDe(dt) }; q.refeitos = [...new Set([...(q.refeitos || []), +i])]; await salvarDia(dt, q); render(); });
      } });
    if (d.artigos?.length) ts.push({ id: 'lei', titulo: 'Releia a lei', resumo: `${d.artigos.length} dispositivos ligados aos temas de hoje.`, xp: XP.artigos, feito: p.artigos_lidos, opcional: d.tipo === 'opcional',
      corpo: `<div class="leis">${d.artigos.map(a => `<div>${dispo(a)}</div>`).join('')}</div><div style="margin-top:12px">${tog('tArt', p.artigos_lidos, 'Li os artigos')}</div>`,
      ligar: c => c.querySelector('#tArt').onclick = () => { p.artigos_lidos = !p.artigos_lidos; salvar(p.artigos_lidos ? `+${XP.artigos} XP` : ''); } });
    return ts;
  }

  // bateria: as questões abrem numa página própria (#questoes-AAAA-MM-DD-qN), com correção automática
  const qs = d.questoes || [], idx = qs.map((q, i) => ({ q, i })), princ = idx.filter(x => !x.q.extra), extras = idx.filter(x => x.q.extra);
  const errosHoje = p.erros.map(i => ({ q: qs[i], i })).filter(x => x.q);
  const rasc = rascunho(d.data), resp = p.respostas || {}, auto = princ.some(x => resp[x.i]);
  const nP = princ.length || plano().questoes, feitasP = princ.filter(x => rasc[x.i]).length;
  const prox = princ.find(x => !rasc[x.i]) || princ[0];
  const estQ = (q, i) => resp[i] && p.corrigido ? (certa(q, resp[i]) ? 'ok' : 'erro') : rasc[i] ? 'marcada' : '';
  const listaQ = l => `<div class="listaQ">${l.map(({ q, i }) => `<a class="${estQ(q, i)}" href="${linkQ(d.data, i)}">${q.exame === 'exemplo' ? `Q${esc(q.numero)}` : `${esc(q.exame)} · ${esc(q.numero)}`}<small>${esc(q.materia || '')}</small></a>`).join('')}</div>`;
  const acertosP = princ.filter(x => certa(x.q, resp[x.i])).length;
  ts.push({ id: 'resolver', titulo: `Resolva as ${nP} questões principais`, resumo: `Sem consultar nada, como na prova. Cerca de ${nP * MIN_Q} minutos.`, xp: XP.principal, feito: p.principal,
    corpo: qs.length ? `<div class="linha"><a class="btn" href="${linkQ(d.data, prox.i)}">${auto ? 'Ver as questões corrigidas' : feitasP ? `Continuar da questão ${princ.indexOf(prox) + 1}` : 'Começar as questões'} →</a>${d.link ? link('Prefiro o PDF') : ''}</div>
        <p class="sub pequeno" style="margin:12px 0 6px">${auto ? `Corrigidas: ${acertosP} de ${princ.length} certas.` : `${feitasP} de ${princ.length} respondidas.`} Toque numa questão para ir direto a ela.</p>${listaQ(princ)}
        ${auto ? '' : `<div style="margin-top:14px">${tog('tPrinc', p.principal, 'Resolvi no PDF ou no papel')}</div>`}`
      : `<div class="linha">${link('Abrir as questões do dia')}</div><div style="margin-top:14px">${tog('tPrinc', p.principal, `Terminei as ${nP}`)}</div>`,
    ligar: c => { const t = c.querySelector('#tPrinc'); if (t) t.onclick = () => { p.principal = !p.principal; abertas[chave] = p.principal ? 'corrigir' : 'resolver'; salvar(p.principal ? `Bloco principal feito. +${XP.principal} XP` : ''); }; } });
  ts.push({ id: 'corrigir', titulo: auto ? 'Correção' : 'Corrija e marque o que errou', resumo: auto ? `Feita automaticamente: ${acertosP} de ${princ.length} certas. Cada erro leva ao artigo da tarefa 3.` : 'Confira com o gabarito oficial. Cada erro leva você ao artigo da tarefa 3. Cerca de 15 minutos.', xp: XP.corrigido, feito: p.corrigido,
    bloqueada: !p.principal ? 'O gabarito abre quando você terminar a tarefa 1.' : !qs.length ? 'As questões e o gabarito deste dia aparecem aqui quando forem publicados.' : '',
    corpo: `<p class="sub pequeno">A letra à esquerda é o gabarito.${auto ? '' : ' Toque em <b>Errei</b> nas que você errou:'} ${qs.length - p.erros.length} de ${qs.length} certas até agora.</p>
      <div class="questoes">${idx.map(({ q, i }) => `<div class="qq ${p.erros.includes(i) ? 'errei' : ''}"><span class="g" title="Gabarito">${esc(q.gabarito || '?')}</span>
        <span><a href="${linkQ(d.data, i)}">${nomeQ(q)}</a>${q.extra ? ' <span class="chip">extra</span>' : ''}<small>${resp[i] ? `você marcou ${esc(resp[i])} · ` : ''}${esc(q.materia || '')}${q.dispositivo ? ` · <a href="#" data-ir="${i}">${esc(q.dispositivo)}</a>` : ''}</small></span>
        <button data-q="${i}" aria-pressed="${p.erros.includes(i)}">${p.erros.includes(i) ? 'Errei ✓' : 'Errei'}</button></div>`).join('')}</div>
      ${auto ? '' : `<div style="margin-top:12px">${tog('tCor', p.corrigido, 'Corrigi tudo')}</div>`}`,
    ligar: c => {
      const t = c.querySelector('#tCor'); if (t) t.onclick = () => { p.corrigido = !p.corrigido; abertas[chave] = p.corrigido ? 'lei' : 'corrigir'; salvar(p.corrigido ? `Correção feita. +${XP.corrigido} XP` : ''); };
      c.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q; p.erros = p.erros.includes(i) ? p.erros.filter(x => x !== i) : [...p.erros, i]; abertas[chave] = 'corrigir'; salvar(); });
      c.querySelectorAll('[data-ir]').forEach(a => a.onclick = e => { e.preventDefault(); const i = +a.dataset.ir; irPara(chave, 'lei', p.erros.includes(i) ? `lei-q${i}` : `lei-tema`); });
    } });
  ts.push({ id: 'lei', titulo: 'Leia os artigos', resumo: `${errosHoje.length ? `Primeiro os ${errosHoje.length} dispositivos das questões que você errou, depois os do tema.` : 'Os dispositivos ligados aos temas de hoje.'} Cerca de ${minLei(d, errosHoje.length)} minutos.`, xp: XP.artigos, feito: p.artigos_lidos,
    corpo: `${errosHoje.length ? `<p class="rotP">Das questões que você errou</p><div class="leis">${errosHoje.map(({ q, i }) => `<div class="quente" id="lei-q${i}">${q.dispositivo ? `<b>${esc(q.dispositivo)}</b>` : 'Sem dispositivo indicado'}<small><a href="${linkQ(d.data, i)}">${nomeQ(q)}</a> · gabarito ${esc(q.gabarito)}${resp[i] ? ` · você marcou ${esc(resp[i])}` : ''}</small></div>`).join('')}</div>` : ''}
      ${d.artigos?.length ? `<p class="rotP" id="lei-tema">Do tema de hoje</p><div class="leis">${d.artigos.map(a => `<div>${dispo(a)}</div>`).join('')}</div>` : ''}
      <div style="margin-top:12px">${tog('tArt', p.artigos_lidos, 'Li os artigos')}</div>`,
    ligar: c => c.querySelector('#tArt').onclick = () => { p.artigos_lidos = !p.artigos_lidos; abertas[chave] = p.artigos_lidos ? 'extras' : 'lei'; salvar(p.artigos_lidos ? `Lei em dia. +${XP.artigos} XP` : ''); } });
  const nE = Math.min(extras.length || 10, 10), autoE = extras.some(x => resp[x.i]);
  ts.push({ id: 'extras', titulo: 'Questões extras', resumo: `Até ${nE} questões a mais, se sobrar tempo (cerca de ${nE * MIN_Q} minutos).`, xp: XP.extra * nE, opcional: true, feito: (p.extras || 0) >= nE,
    corpo: `${extras.length ? `<div class="linha" style="margin-bottom:12px"><a class="btn linha peq" href="${linkQ(d.data, (extras.find(x => !rasc[x.i]) || extras[0]).i)}">${autoE ? 'Ver as extras corrigidas' : 'Fazer as extras aqui'} →</a></div>${listaQ(extras)}` : ''}
      <div class="linha" style="margin-top:12px"><div class="stepper"><button id="menos" aria-label="Menos uma">−</button><output id="ext">${p.extras || 0} / ${nE}</output><button id="mais" aria-label="Mais uma">+</button></div>
      <span class="sub pequeno">+${XP.extra} XP cada. Na página de questões a contagem é automática.</span></div>`,
    ligar: c => {
      const mudar = n => { p.extras = Math.max(0, Math.min(nE, (p.extras || 0) + n)); abertas[chave] = 'extras'; salvar(p.extras === nE && n > 0 ? 'Extras feitas!' : ''); };
      c.querySelector('#menos').onclick = () => mudar(-1); c.querySelector('#mais').onclick = () => mudar(1);
    } });
  return ts;
}
function tarefaMentoria() {
  const a = S.aluno;
  return { id: 'mentoria', marca: '★', titulo: `Mentoria individual às ${hora(a.mentoria_em)}`, resumo: `Cerca de ${S.config.encontro?.minutos || 25} minutos comigo, por chamada de vídeo.`, feito: !!a.mentoria_feita, xp: XP.mentoria,
    corpo: `${a.mentoria_link ? `<a class="btn peq" href="${esc(a.mentoria_link)}" target="_blank" rel="noopener">Entrar na chamada</a>` : '<span class="chip alerta">O link da chamada aparece aqui antes do horário</span>'}
      <p class="sub pequeno" style="margin-top:10px">Tenha à mão o relatório do 1º simulado (aba Simulados) e o seu Desempenho. Saímos com três prioridades para as próximas semanas.</p>` };
}

// ---------- simulado: baixar, cronômetro, folha de respostas, relatório ----------
const DUR = 5 * 3600e3;
const cronoK = n => `missao48_crono_${n}`, folhaK = n => `missao48_folha_${n}`;
function usadoMs(n) { const c = ler(cronoK(n), { ini: null, acc: 0 }); return c.acc + (c.ini ? Date.now() - c.ini : 0); }
const fmtT = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
setInterval(() => document.querySelectorAll('[data-crono]').forEach(el => {
  const ms = DUR - usadoMs(+el.dataset.crono); el.textContent = fmtT(ms); el.classList.toggle('fim', ms <= 0); el.classList.toggle('pouco', ms > 0 && ms < 30 * 60e3);
}), 1000);

function tarefasSimulado(n, chave) {
  const g = S.gabs[n] || {}, dia = diasSim()[n - 1], feito = S.sims[n] != null;
  const c = ler(cronoK(n), { ini: null, acc: 0 }), rodando = !!c.ini, usado = usadoMs(n);
  const editando = !!verRel[n];
  const folha = feito && !editando ? S.resp[n] || [] : ler(folhaK(n), S.resp[n]?.length ? S.resp[n] : []);
  const marcadas = folha.filter(Boolean).length;
  const gabOk = g.liberado && (g.gabarito || '').length >= 80;
  let pos = 0;
  const folhaHtml = ordem().map(([m, q]) => { const ini = pos; pos += q;
    return `<fieldset><legend>${esc(m)} <small>${ini + 1}${q > 1 ? `–${ini + q}` : ''}</small></legend>${Array.from({ length: q }, (_, k) => { const i = ini + k;
      return `<div class="fq"><span>${i + 1}</span>${'ABCD'.split('').map(l => `<button data-f="${i}" data-l="${l}" aria-pressed="${folha[i] === l}" aria-label="Questão ${i + 1}, letra ${l}">${l}</button>`).join('')}</div>`; }).join('')}</fieldset>`; }).join('');
  return [
    { id: 'baixar', titulo: 'Baixe o caderno do simulado', resumo: `80 questões na ordem da prova da OAB${dia ? `, liberado em ${fmtDia(dia.data)}` : ''}. Imprima ou deixe aberto em outra tela.`, feito: usado > 0 || feito,
      corpo: g.link ? `<a class="btn peq" href="${esc(g.link)}" target="_blank" rel="noopener">${icone('download', 18)} Baixar o ${n}º simulado</a>` : `<span class="chip alerta">O caderno fica disponível aqui${dia ? ` em ${fmtDia(dia.data)}` : ''}</span>` },
    { id: 'tempo', titulo: 'Ligue o cronômetro e faça a prova', resumo: '5 horas, como no dia. Marque as respostas no caderno e passe para a folha no fim.', feito: usado > 0 || feito,
      corpo: `<div class="crono"><output data-crono="${n}">${fmtT(DUR - usado)}</output><div class="linha">
        <button class="btn peq" id="cIni">${rodando ? 'Pausar' : usado ? 'Continuar' : 'Iniciar o cronômetro'}</button>${usado ? '<button class="btn linha peq" id="cZero">Zerar</button>' : ''}</div></div>
        <p class="sub pequeno" style="margin-top:8px">O tempo continua contando mesmo se você fechar a página.</p>`,
      ligar: el => {
        el.querySelector('#cIni').onclick = () => { const k = ler(cronoK(n), { ini: null, acc: 0 }); gravar(cronoK(n), k.ini ? { ini: null, acc: k.acc + Date.now() - k.ini } : { ini: Date.now(), acc: k.acc }); abertas[chave] = 'tempo'; render(); };
        const z = el.querySelector('#cZero'); if (z) z.onclick = () => { if (z.dataset.ok !== '1') { z.dataset.ok = '1'; z.textContent = 'Confirmar: zerar'; return; } gravar(cronoK(n), { ini: null, acc: 0 }); abertas[chave] = 'tempo'; render(); };
      } },
    { id: 'folha', titulo: 'Passe suas respostas para a folha', resumo: `Toque na letra que você marcou em cada questão. ${marcadas} de 80 preenchidas.`, feito: feito && !editando,
      corpo: `${feito && !editando ? '<p class="sub pequeno" style="margin-bottom:10px">Folha já corrigida. Para mudar alguma resposta, use "Corrigir minhas respostas" no relatório.</p>' : ''}
        <div class="folha ${feito && !editando ? 'travada' : ''}">${folhaHtml}</div>
        ${feito && !editando ? '' : `<div class="linha" style="margin-top:14px"><button class="btn" id="gerar">Corrigir e gerar relatório</button><span class="sub pequeno" id="fCont">${marcadas} de 80 preenchidas</span></div>
        ${gabOk ? '' : '<p class="chip alerta" style="margin-top:10px">O gabarito oficial ainda não foi liberado. Suas respostas ficam guardadas neste aparelho: volte para gerar o relatório quando ele sair.</p>'}`}`,
      ligar: el => {
        if (feito && !editando) return;
        const f = [...folha]; while (f.length < 80) f.push('');
        el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
          const i = +b.dataset.f; f[i] = f[i] === b.dataset.l ? '' : b.dataset.l; gravar(folhaK(n), f);
          el.querySelectorAll(`[data-f="${i}"]`).forEach(x => x.setAttribute('aria-pressed', f[i] === x.dataset.l));
          el.querySelector('#fCont').textContent = `${f.filter(Boolean).length} de 80 preenchidas`;
        });
        el.querySelector('#gerar').onclick = async () => {
          if (!gabOk) return aviso('O gabarito deste simulado ainda não foi liberado.');
          const vaz = f.filter(x => !x).length, b = el.querySelector('#gerar');
          if (vaz && b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = `${vaz} em branco: gerar assim mesmo`; return; }
          const r = corrigir(f, g.gabarito, ordem()), por = Object.fromEntries(Object.entries(r.por).map(([m, v]) => [m, v.acertos]));
          verRel[n] = false; abertas[chave] = 'relatorio';
          await salvarSimulado(n, r.acertos, por, f); localStorage.removeItem(folhaK(n));
          const k = ler(cronoK(n), null); if (k?.ini) gravar(cronoK(n), { ini: null, acc: k.acc + Date.now() - k.ini });
          aviso(`${n}º simulado: ${r.acertos}/80. +${XP.simulado} XP`); render();
          requestAnimationFrame(() => document.getElementById('t-relatorio')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        };
      } },
    { id: 'relatorio', titulo: 'Veja o relatório', resumo: 'Acertos, erros por matéria e onde focar daqui para a frente.', feito: feito && !editando,
      bloqueada: !feito ? 'O relatório aparece quando você corrigir a folha de respostas.' : '',
      corpo: feito ? relatorio(n) : '',
      ligar: el => {
        const e = el.querySelector('#editar'); if (e) e.onclick = () => { gravar(folhaK(n), S.resp[n]); verRel[n] = true; abertas[chave] = 'folha'; render(); };
        const pr = el.querySelector('#imprimir'); if (pr) pr.onclick = () => window.print();
      } }];
}
function relatorio(n) {
  const g = S.gabs[n] || {}, resp = S.resp[n] || [];
  const r = resp.length && (g.gabarito || '').length >= 80 ? corrigir(resp, g.gabarito, ordem()) : null;
  const ac = S.sims[n], ant = S.sims[n - 1];
  if (!r) return `<div class="relTopo"><div class="placar"><b>${ac}</b><span>/80</span></div><p class="sub">O relatório por matéria aparece quando a folha de respostas for preenchida.</p></div>`;
  const ord = ordem().map(([m]) => m).filter(m => r.por[m]);
  return `<div class="relTopo"><div class="placar ${ac >= 40 ? 'ok' : ''}"><b>${ac}</b><span>/80</span></div>
      <div><p><b>${ac >= 40 ? `${ac - 40} acima` : `${40 - ac} abaixo`} da nota de corte (40)</b>${ant != null ? ` · ${ac - ant >= 0 ? '+' : ''}${ac - ant} em relação ao ${n - 1}º simulado` : ''}</p>
      <p class="sub pequeno">${80 - ac - r.branco} erradas · ${r.branco} em branco</p></div></div>
    <h4 class="rotP">Onde focar</h4>
    <div class="foco">${r.foco.slice(0, 3).map((f, i) => `<div><b>${i + 1}</b><span><b>${esc(f.materia)}</b>: você deixou ${f.perdidos} ${f.perdidos > 1 ? 'pontos' : 'ponto'} (acertou ${f.acertos} de ${f.total}). ${f.total >= 5 ? 'Peso alto na prova: priorize.' : 'Matéria curta: revisar os artigos rende rápido.'}</span></div>`).join('') || '<p>Nenhum erro. Gabaritou!</p>'}</div>
    <h4 class="rotP">Por matéria, na ordem da prova</h4>
    <div class="porMat">${ord.map(m => { const v = r.por[m], pc = v.acertos / v.total * 100;
      return `<div><span>${esc(m)}</span><div class="barra ${pc < 50 ? 'baixa' : ''}"><i style="width:${pc}%"></i></div><b>${v.acertos}/${v.total}</b></div>`; }).join('')}</div>
    <h4 class="rotP">Questões que você errou <span class="sub pequeno">(sua letra → gabarito)</span></h4>
    <div class="errosSim">${r.erros.map(e => `<span title="${esc(e.materia)}"><b>${e.n}</b>${e.marcou || '–'} → ${e.certa}<small>${esc(e.materia)}</small></span>`).join('')}</div>
    <div class="linha naoImprime" style="margin-top:16px"><button class="btn linha peq" id="imprimir">Salvar relatório em PDF</button><button class="btn linha peq" id="editar">Corrigir minhas respostas</button></div>`;
}

// ---------- telas ----------
const ABAS = [['hoje', 'Missão do dia'], ['cronograma', 'Cronograma'], ['simulados', 'Simulados'], ['mentoria', 'Mentoria'], ['desempenho', 'Desempenho'], ['conquistas', 'Conquistas']];
function rota() { const h = location.hash.slice(1); return ABAS.some(a => a[0] === h) ? h : h.startsWith('dia-') ? 'dia' : h.startsWith('questoes-') ? 'questoes' : h.startsWith('simulado-') ? 'simulados' : 'hoje'; }
let irDepois = null;   // elemento para rolar depois da próxima troca de tela
function rolar(id, centro = true, piscar = true) {
  requestAnimationFrame(() => { const el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: centro ? 'center' : 'start' });
    if (piscar) { el.classList.add('pisca'); setTimeout(() => el.classList.remove('pisca'), 1800); } });
}
function aposRota() {
  const q = location.hash.match(/^#questoes-.*-q(\d+)$/), alvo = irDepois || (q ? `q-${q[1]}` : null);
  irDepois = null;
  if (alvo === 'lei-alvo') rolar('t-lei', false, false);
  else if (alvo) rolar(alvo); else scrollTo({ top: 0 });
}

function render() {
  const xp = xpTotal(), pt = patente(xp), seq = sequencia(S.dias.filter(d => !folga(d) || S.prog[d.data]), S.prog, hoje);
  const prova = S.config.prova || '2027-01-10', falta = diasEntre(hoje, prova);
  const feitos = S.dias.filter(d => estado(d) === 'feito').length;
  const atual = diaAtual(), r = rota();
  const primeiro = esc((S.aluno.nome || '').split(' ')[0]);
  const y = scrollY;
  raiz.innerHTML = `
  ${modo === 'demo' ? '<div class="demo">Modo demonstração: dados de exemplo, salvos só neste navegador. A data simulada é 16/12.</div>' : ''}
  <header class="topo"><div class="wrap">
    <div class="barraTopo">${marca('index.html')}
      <div class="dir"><button class="sair" id="sair">${modo === 'demo' ? 'Sair da demonstração' : 'Sair'}</button></div></div>
    <div class="heroi">
      ${boneco(atual?.boneco || 'bem_vindo')}
      <div><span class="rot">${hoje < S.dias[0]?.data ? `Começa em ${fmtDia(S.dias[0].data)}` : falta > 0 ? `Faltam ${falta} dias para a prova` : 'Dia de prova'}</span>
        <h1>${hoje < S.dias[0]?.data ? `Bem-vindo, ${primeiro}` : `Bons estudos, ${primeiro}`}</h1>
        <div class="stats"><div><b>${seq}</b><span>dias seguidos</span></div><div><b>${feitos}/${S.dias.length}</b><span>dias cumpridos</span></div><div><b>${Object.keys(S.sims).length}/3</b><span>simulados</span></div></div></div>
      <div class="painelXP"><div class="linha entre"><span class="pat">${pt.nome}</span><span class="xp">${xp} XP</span></div>
        <div class="barra"><i style="width:${pt.pct}%"></i></div>
        <span class="pequeno">${pt.prox ? `${pt.prox.xp - xp} XP para ${pt.prox.nome}` : 'Patente máxima'}</span></div>
    </div>
    <nav class="abas" aria-label="Seções">${ABAS.map(([id, n]) => `<a href="#${id}" ${(r === id || ((r === 'dia' || r === 'questoes') && id === 'hoje')) ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
  </div></header>
  <main class="conteudo"><div class="wrap" id="tela"></div></main>
  ${suporte()}`;
  document.getElementById('sair').onclick = () => { localStorage.removeItem(CHAVE); location.hash = ''; entrar(); };
  ligarSuporte();
  const tela = document.getElementById('tela');
  ({ hoje: telaHoje, dia: telaHoje, questoes: telaQuestoes, cronograma: telaCronograma, simulados: telaSimulados, mentoria: telaMentoria, desempenho: telaDesempenho, conquistas: telaConquistas })[r](tela);
  if (!render.trocou) scrollTo(0, y);
  render.trocou = false;
}

function suporte() {
  const w = S.config.whatsapp || {}, link = waLink(w.numero, 'Olá, Líbero! Sou aluno da Missão Aprovação e tenho uma dúvida:');
  return `<div class="suporte"><div class="balao" id="balao" hidden><b>Suporte no WhatsApp</b><p class="sub pequeno">Dúvidas sobre questões, artigos e o plano até a prova. Mande o exame e o número da questão.</p>
    <p class="pequeno"><b>Respostas:</b> ${esc(w.horarios || 'a definir')}</p>
    ${link ? `<a class="btn peq" href="${esc(link)}" target="_blank" rel="noopener">Abrir o WhatsApp</a>` : '<p class="sub pequeno">O número aparece aqui em breve.</p>'}</div>
    <button class="botaoZap" id="zap" aria-expanded="false" aria-controls="balao" aria-label="Suporte no WhatsApp">${icone('zap', 26)}</button></div>`;
}
function ligarSuporte() {
  const b = document.getElementById('zap'), bl = document.getElementById('balao');
  b.onclick = () => { bl.hidden = !bl.hidden; b.setAttribute('aria-expanded', !bl.hidden); };
}

function telaHoje(tela) {
  const r = rota();
  const d = r === 'dia' ? S.dias.find(x => `dia-${x.data}` === location.hash.slice(1)) || diaAtual() : diaAtual();
  if (!d) { tela.innerHTML = '<p class="vazio">O cronograma ainda não foi publicado.</p>'; return; }
  const idx = S.dias.indexOf(d), ant = S.dias[idx - 1], prox = S.dias[idx + 1];
  const fase = FASES[d.fase - 1];
  tela.innerHTML = `<div class="doisCol">
    <section class="card">
      <div class="cabDia"><div><span class="rot">Dia ${idx + 1} de ${S.dias.length} · ${fmtSem(d.data)} ${fmtDia(d.data)}${d.data === hoje ? ' · hoje' : ''} · ${esc(fase?.nome || '')}</span>
        <h2 style="margin-top:8px">${esc(d.titulo)}</h2></div><span class="chip ${d.tipo === 'simulado' ? 'escuro2' : ''}">${TIPOS[d.tipo] || esc(d.tipo)}</span></div>
      <p class="sub">${esc(d.foco)}</p>
      ${folga(d) ? `<p class="chip alerta" style="margin-top:10px">Dia de folga no seu plano: as tarefas ficam livres e não quebram sua sequência.</p>` : ''}
      ${d.materias?.length ? `<div class="linha" style="margin-top:10px;gap:8px">${d.materias.map(m => `<span class="chip">${esc(m)}</span>`).join('')}</div>` : ''}
      <h3 class="oQue">O que fazer hoje</h3>
      <div id="tarefas"></div>
      <div class="linha entre" style="margin-top:18px;border-top:1px solid var(--linha);padding-top:16px">
        ${ant ? `<a class="btn linha peq" href="#dia-${ant.data}">← ${fmtDia(ant.data)}</a>` : '<span></span>'}
        ${prox ? `<a class="btn linha peq" href="#dia-${prox.data}">${fmtDia(prox.data)} →</a>` : ''}</div>
    </section>
    <aside class="lateral" id="lateral"></aside></div>`;
  listaTarefas(document.getElementById('tarefas'), d.tipo === 'simulado' ? `sim-${numSimulado(d.data)}` : d.data, tarefasDia(d));
  lateral(d);
}

// ---------- página de questões de uma bateria ----------
function telaQuestoes(tela) {
  const m = location.hash.match(/^#questoes-(\d{4}-\d\d-\d\d)/), d = m && S.dias.find(x => x.data === m[1]);
  if (!d || !d.questoes?.length) {
    tela.innerHTML = `<section class="card"><h2>Questões do dia</h2><p class="vazio" style="margin-top:12px">As questões deste dia ainda não foram publicadas aqui.${d?.link ? ` Use o <a href="${esc(d.link)}" target="_blank" rel="noopener">PDF do dia</a>.` : ''}</p>
      <a class="btn linha peq" href="#${d ? `dia-${d.data}` : 'hoje'}">← Voltar para a missão</a></section>`; return;
  }
  const qs = d.questoes, p = { ...pDe(d.data) }; p.erros = [...(p.erros || [])];
  const resp = p.respostas || {}, f = rascunho(d.data);
  const princ = qs.map((q, i) => ({ q, i })).filter(x => !x.q.extra), extras = qs.map((q, i) => ({ q, i })).filter(x => x.q.extra);
  const confP = !!p.corrigido && princ.some(x => resp[x.i]), confE = extras.some(x => resp[x.i]);
  const conferida = q => q.extra ? confE : confP;
  const rotulo = x => x.q.extra ? `E${extras.indexOf(x) + 1}` : `${princ.indexOf(x) + 1}`;
  const est = x => conferida(x.q) ? (certa(x.q, resp[x.i]) ? 'ok' : 'erro') : f[x.i] ? 'marcada' : '';
  const acP = princ.filter(x => certa(x.q, resp[x.i])).length, acE = extras.filter(x => resp[x.i] && certa(x.q, resp[x.i])).length;
  const card = x => { const { q, i } = x, c = conferida(q), marc = c ? resp[i] : f[i], ok = c && certa(q, marc);
    return `<article class="questao ${c ? (ok ? 'acertou' : 'errou') : ''}" id="q-${i}">
      <header><span class="nQ">${rotulo(x)}</span><div><b>${nomeQ(q)}</b><small>${esc(q.materia || '')}</small></div>
        ${c ? `<span class="chip ${ok ? 'ok' : 'alerta'}">${ok ? 'Acertou' : marc ? 'Errou' : 'Em branco'}</span>` : ''}</header>
      ${q.enunciado ? `<p class="enun">${esc(q.enunciado).replace(/\n/g, '<br>')}</p>` : ''}
      <div class="alts ${q.alternativas?.length ? '' : 'curtas'}" role="group" aria-label="Alternativas">${'ABCD'.split('').map((l, j) =>
        `<button data-r="${i}" data-l="${l}" aria-pressed="${marc === l}" ${c ? 'disabled' : ''} class="${c && l === q.gabarito ? 'gab' : ''}"><b>${l}</b>${q.alternativas?.[j] ? `<span>${esc(q.alternativas[j])}</span>` : ''}</button>`).join('')}</div>
      ${c ? `<div class="pos"><span>Gabarito: <b>${esc(q.gabarito)}</b>${q.gabarito === '*' ? ' (anulada: vale para todos)' : ''}</span>${q.dispositivo ? `<a href="#" data-lei="${i}">${icone('livro', 16)} ${esc(q.dispositivo)}</a>` : ''}</div>` : ''}
    </article>`; };
  const resumo = confP ? `<div class="qResumo"><div class="placar ${acP / princ.length >= .5 ? 'ok' : ''}"><b>${acP}</b><span>/${princ.length}</span></div>
      <div><p><b>${acP === princ.length ? 'Gabaritou o bloco principal!' : `${princ.length - acP} para revisar`}</b>${confE ? ` · extras: ${acE} de ${extras.filter(x => resp[x.i]).length}` : ''}</p>
      <p class="sub pequeno">Os erros já estão no seu caderno de erros, para refazer na revisão.</p>
      <div class="linha" style="margin-top:8px"><a class="btn peq" href="#dia-${d.data}" id="irLei">Ler os artigos das que errei</a></div></div></div>` : '';
  tela.innerHTML = `<section class="card pagQ">
    <div class="qTopo"><a class="btn linha peq" href="#dia-${d.data}">← Missão do dia</a>
      <div><span class="rot">${fmtSem(d.data)} ${fmtDia(d.data)} · ${esc(d.titulo)}</span><h2>Questões do dia</h2></div></div>
    <p class="sub" style="margin:6px 0 4px">Responda sem consultar, como na prova: cerca de ${MIN_Q} minutos por questão (${princ.length * MIN_Q} min no bloco principal). Toque na letra; no fim, confira. A correção é automática.</p>
    ${d.link ? `<p class="pequeno"><a href="${esc(d.link)}" target="_blank" rel="noopener">Prefere o PDF? Abrir o caderno do dia</a></p>` : ''}
    ${resumo}
    <nav class="mapaQ" aria-label="Ir para a questão">${[...princ, ...extras].map(x => `<a href="${linkQ(d.data, x.i)}" data-ir="${x.i}" class="${est(x)} ${x.q.extra ? 'ex' : ''}">${rotulo(x)}</a>`).join('')}</nav>
    <h3 class="rotQ">Bloco principal <small>${princ.length} questões</small></h3>${princ.map(card).join('')}
    ${extras.length ? `<h3 class="rotQ" id="extras">Extras <small>opcionais, se sobrar tempo</small></h3>${extras.map(card).join('')}` : ''}
    <div class="barraQ"><span id="contQ"></span><span class="linha" style="gap:8px">${!confP ? `<button class="btn" id="confP">Conferir as ${princ.length} principais</button>` : extras.length && !confE ? `<button class="btn" id="confE">Conferir as extras</button>` : `<a class="btn linha" href="#dia-${d.data}">Voltar para a missão</a>`}</span></div>
  </section>`;
  const cont = () => { const g = rascunho(d.data); tela.querySelector('#contQ').textContent = !confP ? `${princ.filter(x => g[x.i]).length} de ${princ.length} respondidas` : extras.length && !confE ? `${extras.filter(x => g[x.i]).length} de ${extras.length} extras respondidas` : `Tudo conferido`; };
  cont();
  tela.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
    const i = +b.dataset.r, g = ler(respK(d.data), {}); g[i] = g[i] === b.dataset.l ? '' : b.dataset.l; if (!g[i]) delete g[i]; gravar(respK(d.data), g);
    tela.querySelectorAll(`[data-r="${i}"]`).forEach(x => x.setAttribute('aria-pressed', g[i] === x.dataset.l));
    tela.querySelector(`.mapaQ [data-ir="${i}"]`)?.classList.toggle('marcada', !!g[i]);
    cont();
  });
  tela.querySelectorAll('.mapaQ [data-ir]').forEach(a => a.onclick = e => { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); rolar(`q-${a.dataset.ir}`); });
  tela.querySelectorAll('[data-lei]').forEach(a => a.onclick = e => { e.preventDefault(); const i = +a.dataset.lei; abertas[d.data] = 'lei'; irDepois = p.erros.includes(i) ? `lei-q${i}` : 'lei-tema'; location.hash = `#dia-${d.data}`; });
  const il = tela.querySelector('#irLei'); if (il) il.onclick = e => { e.preventDefault(); abertas[d.data] = 'lei'; irDepois = 'lei-alvo'; location.hash = `#dia-${d.data}`; };
  const conferir = (lista, extra, btn) => {
    const g = rascunho(d.data), vaz = lista.filter(x => !g[x.i]);
    if (extra && vaz.length === lista.length) return aviso('Marque pelo menos uma extra.');
    if (!extra && vaz.length && btn.dataset.ok !== '1') { btn.dataset.ok = '1'; btn.textContent = `${vaz.length} em branco: conferir assim mesmo`; return; }
    const r = { ...resp }; lista.forEach(x => { if (g[x.i]) r[x.i] = g[x.i]; });
    const feitas = extra ? lista.filter(x => g[x.i]) : lista, erros = feitas.filter(x => !certa(x.q, g[x.i])).map(x => x.i);
    const antes = xpDia(p);
    p.respostas = r;
    if (extra) { p.extras = Math.min(10, feitas.length); p.erros = [...new Set([...p.erros, ...erros])]; }
    else { p.principal = true; p.corrigido = true; p.erros = [...new Set([...p.erros.filter(i => qs[i]?.extra), ...erros])]; abertas[d.data] = 'lei'; }
    salvarDia(d.data, p);
    const sobra = ler(respK(d.data), {}); lista.forEach(x => delete sobra[x.i]); gravar(respK(d.data), sobra);
    const ac = feitas.length - erros.length;
    aviso(`${ac} de ${feitas.length} certas. +${xpDia(p) - antes} XP`);
    render(); rolar(extra ? 'extras' : 'tela', false, false);
  };
  const bP = tela.querySelector('#confP'); if (bP) bP.onclick = () => conferir(princ, false, bP);
  const bE = tela.querySelector('#confE'); if (bE) bE.onclick = () => conferir(extras, true, bE);
}

function tempoCard(d) {
  const pl = plano(), t = tempoDia(d), fmt = m => m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}` : `${m} min`;
  const sobra = pl.minutos - t, ext = d.tipo === 'bateria' ? (d.questoes || []).filter(q => q.extra).length * MIN_Q : 0;
  return `<section class="card"><span class="rot">Seu tempo hoje</span>
    <div class="num" style="margin:8px 0 2px">${fmt(t)}</div>
    <p class="sub pequeno">${d.tipo === 'simulado' ? 'Dia de simulado: reserve 5 horas seguidas, como na prova.'
      : sobra >= 0 ? `Cabe no seu plano de ${fmt(pl.minutos)} por dia.${ext && sobra >= ext ? ' Sobra tempo para as extras.' : ''}`
      : `Passa ${fmt(-sobra)} do seu plano de ${fmt(pl.minutos)}. Faça o bloco principal e a lei; deixe as extras.`}</p>
    <a class="pequeno" href="#cronograma" style="font-weight:600">Ajustar meu plano</a></section>`;
}
function lateral(d) {
  const el = document.getElementById('lateral');
  const prio = S.aluno.prioridades || [], m = S.aluno.mentoria_em;
  const mats = [...(d.materiais || []), ...(S.config.materiais || [])];
  el.innerHTML = `
    ${prio.length ? `<section class="card"><span class="rot">Suas 3 prioridades</span>${prio.map((t, i) => `<div class="diretriz"><b>${i + 1}</b><span>${esc(t)}</span></div>`).join('')}</section>` : ''}
    <section class="card"><span class="rot">Mentoria individual</span>
      <p style="margin-top:8px">${m ? `${S.aluno.mentoria_feita ? 'Feita em' : 'Marcada para'} <b>${fmtSem(isoDe(m))} ${fmtDia(isoDe(m))}, às ${hora(m)}</b>` : 'Depois do 1º simulado eu marco o dia da sua mentoria. Ela aparece aqui e no seu cronograma.'}</p>
      ${m && !S.aluno.mentoria_feita && isoDe(m) !== d.data ? `<a class="btn linha peq" href="#dia-${isoDe(m)}" style="margin-top:12px">Ver o dia</a>` : ''}</section>
    ${tempoCard(d)}
    <section class="card"><span class="rot">Pontos de hoje</span>
      <div class="num" style="margin:8px 0 2px">${xpDia(pDe(d.data)) + (d.tipo === 'simulado' && S.sims[numSimulado(d.data)] != null ? XP.simulado : 0)} XP</div>
      <p class="sub pequeno">Cada tarefa mostra quanto vale. O XP sobe sua patente, de Calouro a Advogado.</p></section>
    ${mats.length ? `<section class="card"><span class="rot">Materiais</span><div class="leis">${mats.map(x => `<div><a href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.titulo)}</a></div>`).join('')}</div></section>` : ''}`;
}

const SEMANA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
function formPlano() {
  const pl = plano(), base = S.diasBase.filter(d => d.tipo === 'simulado');
  const fmtM = m => m >= 60 ? `${m / 60} h`.replace('.5 h', 'h30').replace('.', ',') : `${m} min`;
  const opcoesSim = (n, sd) => {
    const fixo = S.sims[n] != null || sd.data < hoje;
    const atual = pl.simulados?.[n] || sd.data;
    const datas = S.diasBase.filter(d => Math.abs(diasEntre(sd.data, d.data)) <= 4 && (d.data === sd.data || (d.tipo !== 'simulado' && d.tipo !== 'vespera' && d.data >= hoje && !S.prog[d.data]))).map(d => d.data);
    return `<label><span class="l">${n}º simulado</span><select class="campo" data-sim="${n}" ${fixo ? 'disabled' : ''}>${datas.map(x => `<option value="${x}" ${x === atual ? 'selected' : ''}>${fmtSem(x)} ${fmtDia(x)}${x === sd.data ? ' (sugerido)' : ''}</option>`).join('')}</select></label>`;
  };
  return `<details class="card plano" ${plano.aberto ? 'open' : ''}><summary><span><b>Ajustar meu plano</b><small>${fmtM(pl.minutos)} por dia · ${pl.questoes} questões no bloco principal${pl.folgas.length ? ` · folga: ${pl.folgas.map(x => SEMANA[x].toLowerCase()).join(', ')}` : ''}</small></span><span class="seta" aria-hidden="true"></span></summary>
    <form id="fPlano" class="grid" style="gap:16px;margin-top:14px">
      <div class="grid g3">
        <label><span class="l">Tempo de estudo por dia</span><select class="campo" id="plMin">${[30, 60, 90, 120, 150, 180, 240, 300, 360].map(m => `<option value="${m}" ${pl.minutos === m ? 'selected' : ''}>${fmtM(m)}</option>`).join('')}</select></label>
        <label><span class="l">Questões no bloco principal</span><select class="campo" id="plQ">${[10, 15, 20, 25, 30].map(q => `<option value="${q}" ${pl.questoes === q ? 'selected' : ''}>${q} por dia (~${q * MIN_Q} min)</option>`).join('')}</select></label>
        <div><span class="l">Dias de folga</span><div class="semana">${SEMANA.map((n, i) => `<label><input type="checkbox" value="${i}" data-folga ${pl.folgas.includes(i) ? 'checked' : ''}><span>${n.slice(0, 3)}</span></label>`).join('')}</div></div></div>
      <div><span class="l">Quando você vai fazer cada simulado</span><div class="grid g3">${base.map((sd, k) => opcoesSim(k + 1, sd)).join('')}</div>
        <p class="sub pequeno" style="margin-top:6px">Escolha um dia com 5 horas livres. O dia escolhido troca de lugar com o do simulado. Simulado já feito ou com data passada não muda.</p></div>
      <div class="linha"><button class="btn" type="submit">Salvar meu plano</button><span class="sub pequeno">Questões que saírem do bloco principal viram extras. Nas folgas nada conta como atraso.</span></div>
    </form></details>`;
}
function ligarPlano(tela) {
  const f = tela.querySelector('#fPlano'); if (!f) return;
  tela.querySelector('details.plano').ontoggle = e => { plano.aberto = e.target.open; };
  f.onsubmit = async e => {
    e.preventDefault();
    const sims = {}; f.querySelectorAll('[data-sim]').forEach(s => { if (!s.disabled) sims[s.dataset.sim] = s.value; });
    const vals = Object.values(sims); if (new Set(vals).size !== vals.length) return aviso('Dois simulados no mesmo dia. Escolha datas diferentes.');
    const pl = { minutos: +f.querySelector('#plMin').value, questoes: +f.querySelector('#plQ').value,
      folgas: [...f.querySelectorAll('[data-folga]:checked')].map(x => +x.value), simulados: { ...(plano().simulados || {}), ...sims } };
    const b = f.querySelector('[type=submit]'); b.disabled = true;
    try { await salvarPlano(pl); plano.aberto = false; aviso('Plano salvo. O cronograma e a missão do dia já seguem o novo plano.'); render(); }
    catch (er) { aviso(er.message); b.disabled = false; }
  };
}
function telaCronograma(tela) {
  const md = mentoriaDia();
  tela.innerHTML = `<h2>Cronograma</h2><p class="sub" style="margin-top:6px">${S.dias.length} dias até a prova. Toque num dia para ver as tarefas.</p>
    ${formPlano()}
    <div class="legenda" style="margin:14px 0 22px"><span class="lg feito">cumprido</span><span class="lg parcial">começado</span><span class="lg hoje">hoje</span><span class="lg perdido">ficou para trás</span>${plano().folgas.length ? '<span class="lg folga">folga</span>' : ''}</div>
    <div class="fases">${FASES.map(f => `<section><h3 class="faseT">${f.n}. ${f.nome} <small>${f.periodo}</small></h3><p class="sub pequeno" style="margin:4px 0 12px">${f.txt}</p>
      <div class="dias">${S.dias.filter(d => d.fase === f.n).map(d => {
        const e = estado(d), ns = numSimulado(d.data);
        return `<a class="dia ${e} ${d.tipo}" href="#dia-${d.data}"><span class="dData"><b>${fmtDia(d.data)}</b>${fmtSem(d.data)}</span><span class="dTit">${esc(d.titulo)}</span>
          <span class="dTags">${d.tipo === 'simulado' ? `<span class="chip escuro2">${ns}º simulado${S.sims[ns] != null ? ` · ${S.sims[ns]}/80` : ''}</span>` : d.tipo !== 'bateria' ? `<span class="chip">${TIPOS[d.tipo]}</span>` : ''}
          ${md === d.data ? `<span class="chip ok">Mentoria ${hora(S.aluno.mentoria_em)}</span>` : ''}</span></a>`; }).join('')}
      ${f.n === 4 ? `<div class="dia prova"><span class="dData"><b>${fmtDia(S.config.prova || '2027-01-10')}</b>${fmtSem(S.config.prova || '2027-01-10')}</span><span class="dTit">Prova da OAB</span></div>` : ''}</div></section>`).join('')}</div>`;
  ligarPlano(tela);
}

function telaSimulados(tela) {
  const sd = diasSim(), h = location.hash.match(/simulado-(\d)/);
  const n = h ? +h[1] : ([1, 2, 3].find(k => S.sims[k] == null && sd[k - 1] && sd[k - 1].data <= hoje) || [1, 2, 3].find(k => S.sims[k] == null) || 3);
  tela.innerHTML = `<div class="doisCol"><section class="card">
      <h2>Simulados</h2>
      <div class="seg" role="tablist" style="margin-top:14px">${[1, 2, 3].map(k => `<a role="tab" href="#simulado-${k}" aria-selected="${k === n}">${k}º simulado<small>${sd[k - 1] ? fmtDia(sd[k - 1].data) : ''}${S.sims[k] != null ? ` · ${S.sims[k]}/80` : ''}</small></a>`).join('')}</div>
      <p class="sub" style="margin:14px 0 4px">80 questões na ordem da prova, com 5 horas. Siga as quatro tarefas abaixo.</p>
      <div id="tarefas"></div></section>
    <aside class="lateral"><section class="card"><span class="rot">Evolução</span>${grafico()}</section>
      <section class="card"><span class="rot">Ordem da prova</span><div class="ordem">${ordem().map(([m, q]) => `<span>${esc(m)}<b>${q}</b></span>`).join('')}</div></section></aside></div>`;
  listaTarefas(document.getElementById('tarefas'), `sim-${n}`, tarefasSimulado(n, `sim-${n}`));
}
function grafico() {
  const sd = diasSim();
  return `<div class="grafSim"><div class="linhaAprov" style="bottom:50%"><span>40 · corte</span></div>
    ${[1, 2, 3].map(n => { const v = S.sims[n]; return `<div class="col">${v != null ? `<b style="bottom:calc(${v / 80 * 100}% + 6px)">${v}</b>` : ''}<i style="height:${v != null ? v / 80 * 100 : 0}%"></i></div>`; }).join('')}</div>
    <div class="eixo">${[1, 2, 3].map(n => `<span>${n}º · ${fmtDia(sd[n - 1]?.data || '2026-12-20')}</span>`).join('')}</div>`;
}

function telaMentoria(tela) {
  const a = S.aluno, m = a.mentoria_em, prio = a.prioridades || [], min = S.config.encontro?.minutos || 25;
  tela.innerHTML = `<div class="doisCol"><section class="card"><h2>Mentoria individual</h2>
    <p class="sub" style="margin:8px 0 18px">Cerca de ${min} minutos comigo, depois do 1º simulado. Olhamos sua nota, achamos onde você está perdendo pontos e definimos três prioridades para as semanas seguintes.</p>
    ${m ? `<div class="agenda"><div class="calDia"><small>${new Date(m).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</small><b>${new Date(m).getDate()}</b><small>${fmtSem(isoDe(m))}</small></div>
        <div><b class="grande">${hora(m)}</b><p class="sub">${a.mentoria_feita ? 'Mentoria realizada.' : 'Chamada de vídeo. O link abre aqui e na sua Missão do dia.'}</p>
        ${a.mentoria_link && !a.mentoria_feita ? `<a class="btn peq" href="${esc(a.mentoria_link)}" target="_blank" rel="noopener" style="margin-top:10px">Entrar na chamada</a>` : ''}</div></div>`
      : `<p class="vazio">Eu marco o dia e o horário da sua mentoria depois do 1º simulado (20/12). Quando estiver marcada, ela aparece aqui, no seu cronograma e na missão do dia.</p>`}
    <h3 style="margin-top:22px;font-size:18px">Para aproveitar melhor</h3>
    <ol class="prep"><li>Corrija o 1º simulado na aba Simulados: o relatório por matéria é o ponto de partida.</li><li>Dê uma olhada no seu Desempenho, principalmente nos artigos que mais geraram erros.</li><li>Anote as dúvidas que quer tirar comigo.</li></ol></section>
    <aside class="lateral"><section class="card"><span class="rot">Suas 3 prioridades</span>${prio.length ? prio.map((t, i) => `<div class="diretriz"><b>${i + 1}</b><span>${esc(t)}</span></div>`).join('') : '<p class="sub" style="margin-top:8px">Definidas na mentoria, aparecem aqui e ao lado da sua missão do dia.</p>'}</section>
    <section class="card bonecoCard">${boneco('apontando_esquerda')}</section></aside></div>`;
}

function telaDesempenho(tela) {
  const erros = todosErros();
  const porMat = {}, porDisp = {};
  for (const d of S.dias) { const p = S.prog[d.data]; if (!p?.corrigido || !d.questoes?.length) continue;
    d.questoes.forEach((q, i) => { const m = q.materia || 'Outras'; porMat[m] ||= { t: 0, e: 0 }; porMat[m].t++; if ((p.erros || []).includes(i)) porMat[m].e++; }); }
  erros.forEach(e => { if (e.q.dispositivo) porDisp[e.q.dispositivo] = (porDisp[e.q.dispositivo] || 0) + 1; });
  const top = Object.entries(porDisp).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const tot = Object.values(porMat).reduce((a, v) => ({ t: a.t + v.t, e: a.e + v.e }), { t: 0, e: 0 });
  const pend = erros.filter(e => !e.refeito);
  tela.innerHTML = `<h2>Desempenho</h2>
    <div class="kpis" style="margin:16px 0 22px">
      <div class="card"><b>${tot.t ? Math.round((tot.t - tot.e) / tot.t * 100) + '%' : '–'}</b><span>de acerto nas baterias corrigidas</span></div>
      <div class="card"><b>${[1, 2, 3].map(n => S.sims[n] ?? '–').join(' · ')}</b><span>acertos nos simulados</span></div>
      <div class="card"><b>${pend.length}</b><span>erros para refazer</span></div></div>
    <div class="doisCol"><section class="card"><div class="linha entre"><h3>Caderno de erros</h3><span class="chip">${erros.filter(e => e.refeito).length} / ${erros.length} refeitas</span></div>
      <p class="sub pequeno" style="margin:6px 0 12px">Tudo o que você marcou como erro nas correções, com o artigo de cada uma. Refaça e marque.</p>
      ${erros.length ? `<div class="questoes">${erros.map(e => `<div class="qq ${e.refeito ? '' : 'errei'}"><span class="g">${esc(e.q.gabarito)}</span>
        <span><a href="${linkQ(e.d.data, e.i)}">${nomeQ(e.q)}</a><small><a href="#dia-${e.d.data}">${fmtDia(e.d.data)}</a> · ${esc(e.q.materia || '')}${e.q.dispositivo ? ` · <b>${esc(e.q.dispositivo)}</b>` : ''}</small></span>
        <button data-d="${e.d.data}" data-i="${e.i}">${e.refeito ? 'refeita ✓' : 'refiz'}</button></div>`).join('')}</div>` : '<p class="vazio">Nenhum erro marcado ainda. Eles aparecem aqui quando você corrige uma bateria.</p>'}</section>
    <aside class="lateral"><section class="card"><span class="rot">Acerto por matéria (baterias)</span><div class="porMat" style="margin-top:12px">${Object.entries(porMat).sort((a, b) => a[1].e / a[1].t - b[1].e / b[1].t).reverse().map(([m, v]) => { const pc = (v.t - v.e) / v.t * 100;
      return `<div><span>${esc(m)}</span><div class="barra ${pc < 50 ? 'baixa' : ''}"><i style="width:${pc}%"></i></div><b>${Math.round(pc)}%</b></div>`; }).join('') || '<p class="sub">Aparece depois da primeira correção.</p>'}</div></section>
    <section class="card"><span class="rot">Artigos que mais geraram erros</span><div class="leis">${top.map(([t, n]) => `<div class="quente">${esc(t)} <small>${n} ${n > 1 ? 'erros' : 'erro'}</small></div>`).join('') || '<p class="sub">Sem dados ainda.</p>'}</div></section>
    <section class="card"><span class="rot">Simulados</span>${grafico()}</section></aside></div>`;
  tela.querySelectorAll('[data-i]').forEach(b => b.onclick = async () => {
    const data = b.dataset.d, i = +b.dataset.i, p = { ...pDe(data) }; const r = new Set(p.refeitos || []);
    r.has(i) ? r.delete(i) : r.add(i); p.refeitos = [...r]; await salvarDia(data, p); render();
  });
}

function telaConquistas(tela) {
  const xp = xpTotal(), pt = patente(xp);
  const cs = conquistas(S.dias, S.prog, S.sims, S.aluno.mentoria_feita);
  tela.innerHTML = `<div class="doisCol"><section><h2>Conquistas</h2><p class="sub" style="margin:6px 0 18px">${cs.filter(c => c.ok).length} de ${cs.length} destravadas.</p>
    <div class="badges">${cs.map(c => `<div class="badge ${c.ok ? '' : 'off'}"><i>${icone(c.ic, 28)}</i><b>${c.nome}</b><small>${c.txt}</small></div>`).join('')}</div></section>
    <aside class="lateral"><section class="card"><span class="rot">Patentes</span><div class="escada" style="margin-top:12px">${PATENTES.map((p, i) =>
      `<div class="${i + 1 === pt.nivel ? 'atual' : i + 1 < pt.nivel ? 'passou' : ''}"><span>${p.nome}</span><span>${p.xp} XP</span></div>`).join('')}</div>
      <p class="sub pequeno" style="margin-top:12px">Bloco principal ${XP.principal} · correção ${XP.corrigido} · artigos ${XP.artigos} · extras ${XP.extra} cada · simulado ${XP.simulado} · mentoria ${XP.mentoria}</p></section>
    ${S.ranking ? `<section class="card"><span class="rot">Ranking da turma</span><table style="margin-top:8px"><tbody>${S.ranking.slice(0, 20).map((r, i) => `<tr${r.eu ? ' style="font-weight:700;color:var(--a3)"' : ''}><td>${i + 1}º</td><td>${esc(r.nome)}</td><td class="n">${r.xp} XP</td></tr>`).join('')}</tbody></table></section>` : ''}</aside></div>`;
}

// ---------- entrada ----------
function telaLogin(erro = '') {
  raiz.innerHTML = `<div class="login"><div class="lado">${marca('index.html')}
      ${boneco('bem_vindo')}<div><h1 style="font-size:clamp(28px,3.6vw,44px)">Sua missão de hoje está pronta.</h1><p style="margin-top:10px;color:#C9D6F3">Questões reais, a lei na correção e cada dia cumprido valendo XP até a prova.</p></div></div>
    <form id="f" novalidate><h2>Entrar</h2><p class="sub">Use o e-mail da sua inscrição e o código de acesso que você recebeu.</p>
      <div><label class="l" for="em">E-mail</label><input class="campo" id="em" type="email" autocomplete="email" required></div>
      <div><label class="l" for="cd">Código de acesso</label><input class="campo" id="cd" autocomplete="one-time-code" required style="text-transform:uppercase;letter-spacing:.12em"></div>
      <p class="pequeno" style="color:var(--erro);min-height:1.4em" id="erro">${esc(erro)}</p>
      <button class="btn" type="submit">Entrar</button>
      <button class="btn linha" type="button" id="demo">Ver a demonstração</button>
      <p class="sub pequeno">Perdeu o código? Chame no WhatsApp do suporte.</p></form></div>`;
  document.getElementById('demo').onclick = () => iniciarDemo();
  document.getElementById('f').onsubmit = async e => {
    e.preventDefault();
    const email = document.getElementById('em').value.trim().toLowerCase(), codigo = document.getElementById('cd').value.trim().toUpperCase();
    if (!email || !codigo) return document.getElementById('erro').textContent = 'Preencha e-mail e código.';
    try { await carregarOnline(email, codigo); gravar(CHAVE, { email, codigo }); render(); }
    catch (er) { document.getElementById('erro').textContent = er.message; }
  };
}
async function iniciarDemo() { modo = 'demo'; hoje = '2026-12-16'; await carregarDemo(); render(); aposRota(); }
async function entrar() {
  modo = 'online'; hoje = hojeISO();
  const a = ler(CHAVE, null), demo = new URLSearchParams(location.search).has('demo');
  // com acesso salvo, carrega direto (sem a checagem extra de conexão)
  if (a && !demo && window.supabase) {
    try { await carregarOnline(a.email, a.codigo); render(); return aposRota(); }
    catch (er) { if (er.acesso) { localStorage.removeItem(CHAVE); return telaLogin(er.message); } }
  }
  if (!(await online())) return iniciarDemo();
  telaLogin();
}
addEventListener('hashchange', () => { if (S) { render.trocou = true; render(); aposRota(); } });
// página aberta de um dia para o outro: atualiza o "hoje"
addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S && modo === 'online' && hojeISO() !== hoje) { hoje = hojeISO(); render(); } });
entrar();
