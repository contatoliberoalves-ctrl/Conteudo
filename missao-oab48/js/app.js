// Área do aluno: login por e-mail + código, painel do dia, mapa da missão, caderno de erros, simulados, encontro e suporte.
import { sb, online, esc, boneco, hojeISO, fmtDia, fmtSem, fmtHora, diasEntre, dataLocal, XP, xpDia, patente, PATENTES,
  FASES, TIPOS, sequencia, conquistas, icone, padrao, aviso, waLink } from './base.js';

const raiz = document.getElementById('raiz');
const CHAVE = 'missao48_acesso', CHAVE_DEMO = 'missao48_demo';
let S = null;          // estado: { aluno, config, dias, prog{data:p}, sims{n:acertos}, horarios, ranking }
let modo = 'online';   // online | demo
let hoje = hojeISO();
let aberto = null;     // data do dia aberto na aba "Dia"

const ler = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

// ---------- dados ----------
async function carregarOnline(email, codigo) {
  const { data, error } = await sb().rpc('missao_painel', { p_email: email, p_codigo: codigo });
  if (error) throw new Error(/acesso_invalido/.test(error.message) ? 'E-mail ou código não conferem.' : 'Não deu para carregar agora. Tente de novo.');
  montar(data);
}
async function carregarDemo() {
  const base = await padrao();
  const salvo = ler(CHAVE_DEMO, null);
  // questões de exemplo nos dias de bateria, só para mostrar a correção
  base.dias.forEach(d => {
    if (d.tipo === 'bateria') d.questoes = Array.from({ length: 20 }, (_, i) => ({
      exame: 'exemplo', numero: i + 1, materia: d.materias[i % d.materias.length] || '', gabarito: 'ABCD'[(i * 7 + d.data.length) % 4],
      dispositivo: d.artigos[i % Math.max(d.artigos.length, 1)] ? `${d.artigos[i % d.artigos.length].lei}, ${d.artigos[i % d.artigos.length].dispositivo}` : '' }));
  });
  const prog = salvo?.prog ?? {
    '2026-12-14': { principal: true, extras: 10, corrigido: true, artigos_lidos: true, erros: [2, 7, 11, 15], refeitos: [2] },
    '2026-12-15': { principal: true, extras: 4, corrigido: true, artigos_lidos: false, erros: [0, 5, 9], refeitos: [] } };
  const horarios = [21, 22, 23].flatMap(d => ['09:00', '09:30', '10:00', '14:00', '14:30'].map((h, i) => ({
    id: `h${d}${i}`, inicio: new Date(`2026-12-${d}T${h}:00-03:00`).toISOString(), minutos: 25, livre: !(d === 21 && i < 3), meu: salvo?.horario === `h${d}${i}`, link: '', status: '' })));
  montar({ aluno: { nome: 'Aluno de demonstração', email: 'demo', prioridades: [] }, config: base.config, dias: base.dias,
    progresso: Object.entries(prog).map(([data, p]) => ({ data, ...p })), simulados: Object.entries(salvo?.sims ?? {}).map(([n, a]) => ({ numero: +n, acertos: a })),
    horarios, ranking: null });
}
function montar(d) {
  S = { aluno: d.aluno, config: d.config || {}, dias: d.dias || [], horarios: d.horarios || [], ranking: d.ranking,
    prog: Object.fromEntries((d.progresso || []).map(p => [p.data, p])), sims: Object.fromEntries((d.simulados || []).map(s => [s.numero, s.acertos])) };
}
async function salvarDia(data, p) {
  S.prog[data] = { ...p, data };
  if (modo === 'demo') return gravar(CHAVE_DEMO, { ...ler(CHAVE_DEMO, {}), prog: S.prog });
  const a = ler(CHAVE, {});
  const { error } = await sb().rpc('missao_salvar', { p_email: a.email, p_codigo: a.codigo, p_data: data, p });
  if (error) aviso('Não salvou. Confira a conexão.');
}
async function salvarSimulado(n, acertos) {
  S.sims[n] = acertos;
  if (modo === 'demo') return gravar(CHAVE_DEMO, { ...ler(CHAVE_DEMO, {}), sims: S.sims });
  const a = ler(CHAVE, {});
  const { error } = await sb().rpc('missao_simulado', { p_email: a.email, p_codigo: a.codigo, p_numero: n, p_acertos: acertos, p_por_materia: {} });
  if (error) aviso('Não salvou o simulado.');
}
async function agendar(id) {
  if (modo === 'demo') {
    S.horarios.forEach(h => { h.meu = h.id === id; });
    gravar(CHAVE_DEMO, { ...ler(CHAVE_DEMO, {}), horario: id }); return true;
  }
  const a = ler(CHAVE, {});
  const { error } = await sb().rpc('missao_agendar', { p_email: a.email, p_codigo: a.codigo, p_horario: id });
  if (error) { aviso(/ocupado/.test(error.message) ? 'Esse horário acabou de ser ocupado. Escolha outro.' : 'Não deu para marcar.'); }
  await carregarOnline(a.email, a.codigo); return !error;
}

// ---------- cálculos ----------
const pDe = d => S.prog[d] || { principal: false, extras: 0, corrigido: false, artigos_lidos: false, erros: [], refeitos: [] };
const xpTotal = () => Object.values(S.prog).reduce((a, p) => a + xpDia(p), 0) + Object.keys(S.sims).length * XP.simulado + (encontroFeito() ? XP.encontro : 0);
const encontroFeito = () => S.horarios.some(h => h.meu && h.status === 'feito') || (S.aluno.prioridades || []).length > 0;
const numSimulado = data => S.dias.filter(d => d.tipo === 'simulado').findIndex(d => d.data === data) + 1;
function estado(d) {
  const p = S.prog[d.data];
  const cheio = d.tipo === 'simulado' ? !!S.sims[numSimulado(d.data)] : p && p.principal && (d.tipo !== 'bateria' || (p.corrigido && p.artigos_lidos));
  if (cheio) return 'feito';
  if (p && (p.principal || p.corrigido || p.artigos_lidos || p.extras)) return 'parcial';
  if (d.data === hoje) return 'hoje';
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

// ---------- telas ----------
const ABAS = [['hoje', 'Missão do dia'], ['mapa', 'Mapa'], ['erros', 'Caderno de erros'], ['simulados', 'Simulados'], ['encontro', 'Encontro'], ['conquistas', 'Conquistas'], ['suporte', 'Suporte']];
function rota() { const h = location.hash.slice(1); return ABAS.some(a => a[0] === h) ? h : h.startsWith('dia-') ? 'dia' : 'hoje'; }

function render() {
  const xp = xpTotal(), pt = patente(xp), seq = sequencia(S.dias, S.prog, hoje);
  const prova = S.config.prova || '2027-01-10', falta = diasEntre(hoje, prova);
  const feitos = S.dias.filter(d => estado(d) === 'feito').length;
  const atual = diaAtual(), r = rota();
  const primeiro = esc((S.aluno.nome || '').split(' ')[0]);
  raiz.innerHTML = `
  ${modo === 'demo' ? '<div class="demo">Modo demonstração: dados de exemplo, salvos só neste navegador. A data simulada é 16/12.</div>' : ''}
  <header class="topo"><div class="wrap">
    <div class="barraTopo"><a class="marca" href="index.html"><span class="hex">48</span>Missão Aprovação</a>
      <div class="dir"><button class="sair" id="sair">${modo === 'demo' ? 'Sair da demonstração' : 'Sair'}</button></div></div>
    <div class="heroi">
      ${boneco(atual?.boneco || 'bem_vindo')}
      <div><span class="rot">${hoje < S.dias[0]?.data ? `Decolagem em ${fmtDia(S.dias[0].data)}` : falta > 0 ? `Faltam ${falta} dias para a prova` : 'Dia de prova'}</span>
        <h1>${hoje < S.dias[0]?.data ? `Bem-vindo à missão, ${primeiro}` : `Missão do dia, ${primeiro}`}</h1>
        <div class="stats"><div><b>${seq}</b><span>dias seguidos</span></div><div><b>${feitos}/${S.dias.length}</b><span>dias cumpridos</span></div><div><b>${Object.keys(S.sims).length}/3</b><span>simulados</span></div></div></div>
      <div class="painelXP"><div class="linha entre"><span class="pat">${pt.nome}</span><span class="xp" style="color:var(--gelo)">${xp} XP</span></div>
        <div class="barra"><i style="width:${pt.pct}%"></i></div>
        <span class="pequeno" style="color:#B7C6EA">${pt.prox ? `${pt.prox.xp - xp} XP para ${pt.prox.nome}` : 'Patente máxima'}</span></div>
    </div>
    <nav class="abas" aria-label="Seções">${ABAS.map(([id, n]) => `<a href="#${id}" ${(r === id || (r === 'dia' && id === 'hoje')) ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
  </div></header>
  <main class="conteudo"><div class="wrap" id="tela"></div></main>`;
  document.getElementById('sair').onclick = () => { localStorage.removeItem(CHAVE); location.hash = ''; entrar(); };
  const tela = document.getElementById('tela');
  ({ hoje: telaHoje, dia: telaHoje, mapa: telaMapa, erros: telaErros, simulados: telaSimulados, encontro: telaEncontro, conquistas: telaConquistas, suporte: telaSuporte })[r](tela);
}

function telaHoje(tela) {
  const r = rota();
  const d = r === 'dia' ? S.dias.find(x => `dia-${x.data}` === location.hash.slice(1)) || diaAtual() : diaAtual();
  if (!d) { tela.innerHTML = '<p class="vazio">O cronograma ainda não foi publicado.</p>'; return; }
  aberto = d.data;
  const idx = S.dias.indexOf(d), ant = S.dias[idx - 1], prox = S.dias[idx + 1];
  const fase = FASES[d.fase - 1];
  tela.innerHTML = `<div class="doisCol">
    <section class="card mira">
      <div class="cabDia"><div><span class="rot">Dia ${idx + 1} · ${fmtSem(d.data)} ${fmtDia(d.data)} · Fase ${d.fase}: ${esc(fase?.nome || '')}</span>
        <h2 style="margin-top:8px">${esc(d.titulo)}</h2></div><span class="chip ${d.tipo === 'simulado' ? 'escuro2' : ''}">${TIPOS[d.tipo] || esc(d.tipo)}</span></div>
      <p class="sub">${esc(d.foco)}</p>
      ${d.materias?.length ? `<div class="linha" style="margin-top:12px">${d.materias.map(m => `<span class="chip">${esc(m)}</span>`).join('')}</div>` : ''}
      <div id="passos" style="margin-top:14px"></div>
      <div class="linha entre" style="margin-top:18px;border-top:1px solid var(--linha);padding-top:16px">
        ${ant ? `<a class="btn linha peq" href="#dia-${ant.data}">← ${fmtDia(ant.data)}</a>` : '<span></span>'}
        ${prox ? `<a class="btn linha peq" href="#dia-${prox.data}">${fmtDia(prox.data)} →</a>` : ''}</div>
    </section>
    <aside class="lateral" id="lateral"></aside></div>`;
  passos(d);
  lateral(d);
}

function tog(id, on, txt) { return `<button class="toggle" id="${id}" aria-pressed="${!!on}"><span class="cx"></span>${txt}</button>`; }
function passos(d) {
  const el = document.getElementById('passos'), p = { ...pDe(d.data) };
  p.erros = [...(p.erros || [])]; p.refeitos = [...(p.refeitos || [])];
  const salvar = async (msg) => { await salvarDia(d.data, p); if (msg) aviso(msg); render(); };
  const link = d.link ? `<a class="btn peq" href="${esc(d.link)}" target="_blank" rel="noopener">Abrir ${d.tipo === 'simulado' ? 'o simulado' : 'a bateria'}</a>` : '';
  if (d.tipo === 'simulado') {
    const n = numSimulado(d.data), v = S.sims[n];
    el.innerHTML = `<div class="passoDia ${v != null ? 'ok' : ''}"><span class="marcador">${n}</span><div>
      <h3>${n}º simulado · 80 questões <span class="xp">+${XP.simulado} XP</span></h3>
      <p class="sub" style="margin:4px 0 12px">Hoje a atividade é o simulado inteiro, com tempo de prova. Depois, lance seus acertos.</p>
      <div class="linha">${link}<label class="l" for="ac" style="margin:0">Acertos</label>
        <input class="campo" id="ac" type="number" min="0" max="80" inputmode="numeric" value="${v ?? ''}" style="width:110px">
        <button class="btn peq" id="lancar">Lançar nota</button></div>
      ${n === 1 ? '<p class="sub pequeno" style="margin-top:12px">Com a nota lançada, marque seu encontro individual na aba Encontro.</p>' : ''}</div></div>`;
    document.getElementById('lancar').onclick = async () => {
      const a = Math.round(+document.getElementById('ac').value);
      if (!(a >= 0 && a <= 80) || document.getElementById('ac').value === '') return aviso('Digite um número de 0 a 80.');
      await salvarSimulado(n, a); p.principal = true; await salvar(`Simulado lançado: ${a}/80. +${XP.simulado} XP`);
    };
    return;
  }
  if (d.tipo === 'vespera') {
    const lista = S.config.checklist || [];
    el.innerHTML = `<div class="passoDia ${p.principal ? 'ok' : ''}"><span class="marcador">✓</span><div><h3>Checklist da prova</h3>
      <div class="questoes">${lista.map((t, i) => `<label class="qq" style="grid-template-columns:28px 1fr"><input type="checkbox" data-c="${i}" ${p.erros.includes(i) ? 'checked' : ''} style="width:22px;height:22px"><span>${esc(t)}</span></label>`).join('')}</div>
      <div style="margin-top:14px">${tog('tPrinc', p.principal, 'Revisão curta feita')}</div></div></div>`;
    el.querySelectorAll('[data-c]').forEach(c => c.onchange = () => { const i = +c.dataset.c; p.erros = c.checked ? [...p.erros, i] : p.erros.filter(x => x !== i); salvarDia(d.data, p); });
    document.getElementById('tPrinc').onclick = () => { p.principal = !p.principal; salvar(p.principal ? `Pronto para amanhã. +${XP.principal} XP` : ''); };
    return;
  }
  if (d.tipo === 'revisao' || d.tipo === 'opcional') {
    const erros = todosErros().filter(e => !e.refeito && (!d.materias?.length || d.materias.includes(e.q.materia)));
    el.innerHTML = `<div class="passoDia ${p.principal ? 'ok' : ''}"><span class="marcador">1</span><div>
      <h3>${d.tipo === 'opcional' ? 'Revisão curta (opcional)' : 'Refaça seus erros'} <span class="xp">+${XP.principal} XP</span></h3>
      <p class="sub" style="margin:4px 0 10px">${erros.length ? `${erros.length} questões do seu caderno de erros${d.materias?.length ? ' destas matérias' : ''} esperam por você.` : 'Nenhum erro pendente aqui. Use o dia para reler os artigos.'}</p>
      <div class="linha"><a class="btn linha peq" href="#erros">Abrir caderno de erros</a>${link}${tog('tPrinc', p.principal, 'Revisão feita')}</div></div></div>
      ${d.artigos?.length ? `<div class="passoDia ${p.artigos_lidos ? 'ok' : ''}"><span class="marcador">2</span><div><h3>Releia a lei <span class="xp">+${XP.artigos} XP</span></h3>
      <div class="leis">${d.artigos.map(a => `<div><b>${esc(a.lei)}</b>, ${esc(a.dispositivo)}${a.nota ? ` · ${esc(a.nota)}` : ''}</div>`).join('')}</div>
      <div style="margin-top:12px">${tog('tArt', p.artigos_lidos, 'Li os artigos')}</div></div></div>` : ''}`;
    document.getElementById('tPrinc').onclick = () => { p.principal = !p.principal; salvar(p.principal ? `Revisão registrada. +${XP.principal} XP` : ''); };
    const ta = document.getElementById('tArt'); if (ta) ta.onclick = () => { p.artigos_lidos = !p.artigos_lidos; salvar(p.artigos_lidos ? `+${XP.artigos} XP` : ''); };
    return;
  }
  // bateria
  const qs = d.questoes || [], principais = qs.filter(q => !q.extra), temQ = qs.length > 0;
  const quentes = new Set(p.erros.map(i => qs[i]?.dispositivo).filter(Boolean));
  el.innerHTML = `
    <div class="passoDia ${p.principal ? 'ok' : ''}"><span class="marcador">1</span><div>
      <h3>Bloco principal · ${principais.length || 20} questões <span class="xp">+${XP.principal} XP</span></h3>
      <p class="sub" style="margin:4px 0 12px">Resolva sem consultar, como na prova. Só depois abra a correção.</p>
      <div class="linha">${link}${tog('tPrinc', p.principal, 'Terminei o bloco principal')}</div></div></div>
    <div class="passoDia ${p.corrigido ? 'ok' : ''}"><span class="marcador">2</span><div>
      <h3>Correção <span class="xp">+${XP.corrigido} XP</span>${temQ && p.principal ? `<span class="chip">${qs.length - p.erros.length} / ${qs.length} certas</span>` : ''}</h3>
      ${!temQ ? '<p class="sub" style="margin:4px 0 12px">As questões e o gabarito oficial deste dia aparecem aqui quando forem publicados.</p>'
        : !p.principal ? '<p class="sub" style="margin-top:4px">O gabarito abre quando você marcar o bloco principal como feito.</p>'
        : `<p class="sub" style="margin:4px 0 0">Marque as que você errou: elas vão para o seu caderno de erros.</p>
           <div class="questoes">${qs.map((q, i) => `<div class="qq ${p.erros.includes(i) ? 'errei' : ''}"><span class="g">${esc(q.gabarito || '?')}</span>
             <span>${q.exame === 'exemplo' ? `Questão de exemplo ${q.numero}` : `${esc(q.exame)} · questão ${esc(q.numero)}`}${q.extra ? ' · extra' : ''}<small>${esc(q.materia || '')}${q.dispositivo ? ` · ${esc(q.dispositivo)}` : ''}</small></span>
             <button data-q="${i}">${p.erros.includes(i) ? 'errei' : 'marcar erro'}</button></div>`).join('')}</div>`}
      ${p.principal ? `<div style="margin-top:12px">${tog('tCor', p.corrigido, 'Corrigi tudo')}</div>` : ''}</div></div>
    <div class="passoDia ${p.artigos_lidos ? 'ok' : ''}"><span class="marcador">3</span><div>
      <h3>Volte à lei <span class="xp">+${XP.artigos} XP</span></h3>
      <p class="sub" style="margin-top:4px">${quentes.size ? 'Em amarelo, os dispositivos das questões que você errou hoje.' : 'Os dispositivos ligados aos temas do dia.'}</p>
      <div class="leis">${[...quentes].map(t => `<div class="quente">${esc(t)}</div>`).join('')}${(d.artigos || []).map(a => `<div><b>${esc(a.lei)}</b>, ${esc(a.dispositivo)}${a.nota ? ` · ${esc(a.nota)}` : ''}</div>`).join('')}</div>
      <div style="margin-top:12px">${tog('tArt', p.artigos_lidos, 'Li os artigos')}</div></div></div>
    <div class="passoDia ${p.extras >= 10 ? 'ok' : ''}"><span class="marcador">+</span><div>
      <h3>Extras <span class="xp">+${XP.extra} XP cada</span></h3>
      <p class="sub" style="margin:4px 0 12px">Até 10 questões extras, se der tempo.</p>
      <div class="stepper"><button id="menos" aria-label="Menos uma">−</button><output id="ext">${p.extras || 0} / 10</output><button id="mais" aria-label="Mais uma">+</button></div></div></div>`;
  document.getElementById('tPrinc').onclick = () => { p.principal = !p.principal; salvar(p.principal ? `Bloco principal feito. +${XP.principal} XP` : ''); };
  const tc = document.getElementById('tCor'); if (tc) tc.onclick = () => { p.corrigido = !p.corrigido; salvar(p.corrigido ? `Correção feita. +${XP.corrigido} XP` : ''); };
  document.getElementById('tArt').onclick = () => { p.artigos_lidos = !p.artigos_lidos; salvar(p.artigos_lidos ? `Lei em dia. +${XP.artigos} XP` : ''); };
  el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q; p.erros = p.erros.includes(i) ? p.erros.filter(x => x !== i) : [...p.erros, i]; salvar(); });
  const mudar = n => { p.extras = Math.max(0, Math.min(10, (p.extras || 0) + n)); salvar(p.extras === 10 && n > 0 ? 'As 10 extras! +50 XP no dia' : ''); };
  document.getElementById('menos').onclick = () => mudar(-1); document.getElementById('mais').onclick = () => mudar(1);
}

function lateral(d) {
  const el = document.getElementById('lateral');
  const prio = S.aluno.prioridades || [];
  const meu = S.horarios.find(h => h.meu);
  const mats = [...(d.materiais || []), ...(S.config.materiais || [])];
  el.innerHTML = `
    ${prio.length ? `<section class="card"><span class="rot">Suas 3 prioridades</span>${prio.map((t, i) => `<div class="diretriz"><b>${i + 1}</b><span>${esc(t)}</span></div>`).join('')}</section>` : ''}
    <section class="card"><span class="rot">Pontos do dia</span>
      <div class="num" style="margin:8px 0 2px">${xpDia(pDe(d.data)) + (d.tipo === 'simulado' && S.sims[numSimulado(d.data)] != null ? XP.simulado : 0)} XP</div>
      <p class="sub pequeno">Principal ${XP.principal} · correção ${XP.corrigido} · lei ${XP.artigos} · extras ${XP.extra} cada · simulado ${XP.simulado}</p></section>
    <section class="card"><span class="rot">Encontro individual</span>
      <p style="margin-top:8px">${meu ? `Marcado: <b>${fmtHora(meu.inicio)}</b>` : S.sims[1] != null ? 'Seu 1º simulado está lançado: escolha seu horário.' : 'Depois do 1º simulado (20/12), você escolhe um horário entre 21 e 23/12.'}</p>
      <a class="btn linha peq" href="#encontro" style="margin-top:12px">${meu ? 'Ver encontro' : 'Ver horários'}</a></section>
    ${mats.length ? `<section class="card"><span class="rot">Materiais</span><div class="leis">${mats.map(m => `<div><a href="${esc(m.link)}" target="_blank" rel="noopener">${esc(m.titulo)}</a></div>`).join('')}</div></section>` : ''}
    <section class="card"><span class="rot">Dúvida em alguma questão?</span><p class="sub" style="margin:8px 0 12px">${esc(S.config.whatsapp?.horarios || '')}</p>
      <a class="btn linha peq" href="#suporte">Falar no WhatsApp</a></section>`;
}

function telaMapa(tela) {
  tela.innerHTML = `<h2>Mapa da missão</h2><p class="sub" style="margin-top:6px">Toque num dia para abrir. Os simulados são os chefes de cada fase.</p>
    <div class="legenda" style="margin:14px 0 24px"><span style="--c:var(--a3)">cumprido</span><span style="--c:#AFC8F7">em andamento</span><span style="--c:var(--gelo)">hoje</span><span style="--c:#F2B8C1">ficou para trás</span><span style="--c:var(--ouro)">simulado feito</span></div>
    <div class="fases">${FASES.map(f => `<section class="card mira faseMapa"><h3>Fase ${f.n} · ${f.nome} <small>${f.periodo}</small></h3><p class="sub pequeno" style="margin-top:4px">${f.txt}</p>
      <div class="nos">${S.dias.filter(d => d.fase === f.n).map(d => {
        const e = estado(d), i = S.dias.indexOf(d) + 1;
        return `<button class="no ${e} ${d.tipo === 'simulado' ? 'chefe' : ''} ${d.tipo === 'opcional' ? 'opc' : ''}" data-d="${d.data}" title="${esc(d.titulo)}"><i>${d.tipo === 'simulado' ? 'S' + numSimulado(d.data) : i}</i>${fmtDia(d.data)}</button>`; }).join('')}
      ${f.n === 4 ? `<span class="no chefe"><i>${icone('estrela', 26)}</i>Prova ${fmtDia(S.config.prova || '2027-01-10')}</span>` : ''}</div></section>`).join('')}</div>`;
  tela.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { location.hash = 'dia-' + b.dataset.d; });
}

function telaErros(tela) {
  const erros = todosErros();
  const porMat = {}, porDisp = {};
  erros.forEach(e => { porMat[e.q.materia || 'Outras'] = (porMat[e.q.materia || 'Outras'] || 0) + 1; if (e.q.dispositivo) porDisp[e.q.dispositivo] = (porDisp[e.q.dispositivo] || 0) + 1; });
  const top = Object.entries(porDisp).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const max = Math.max(1, ...Object.values(porMat));
  tela.innerHTML = `<div class="doisCol"><section class="card mira"><div class="linha entre"><h2>Caderno de erros</h2><span class="chip">${erros.filter(e => e.refeito).length} / ${erros.length} refeitas</span></div>
    <p class="sub" style="margin:6px 0 14px">Tudo o que você marcou como erro nas correções. Refaça e marque: cada uma refeita conta para a conquista Caçador de erros.</p>
    ${erros.length ? `<div class="questoes">${erros.map(e => `<div class="qq ${e.refeito ? '' : 'errei'}"><span class="g">${esc(e.q.gabarito)}</span>
      <span>${e.q.exame === 'exemplo' ? `Exemplo ${e.q.numero}` : `${esc(e.q.exame)} · questão ${esc(e.q.numero)}`}<small>${fmtDia(e.d.data)} · ${esc(e.q.materia || '')}${e.q.dispositivo ? ` · ${esc(e.q.dispositivo)}` : ''}</small></span>
      <button data-d="${e.d.data}" data-i="${e.i}">${e.refeito ? 'refeita ✓' : 'marcar refeita'}</button></div>`).join('')}</div>` : '<p class="vazio">Nenhum erro marcado ainda. Eles aparecem aqui quando você corrige uma bateria.</p>'}</section>
    <aside class="lateral"><section class="card"><span class="rot">Erros por matéria</span><div style="display:grid;gap:10px;margin-top:12px">${Object.entries(porMat).sort((a, b) => b[1] - a[1]).map(([m, n]) =>
      `<div><div class="linha entre pequeno"><span>${esc(m)}</span><b>${n}</b></div><div class="barra"><i style="width:${n / max * 100}%"></i></div></div>`).join('') || '<p class="sub">Sem dados ainda.</p>'}</div></section>
    <section class="card"><span class="rot">Artigos que mais geraram erros</span><div class="leis">${top.map(([t, n]) => `<div class="quente">${esc(t)} · ${n}×</div>`).join('') || '<p class="sub">Sem dados ainda.</p>'}</div></section></aside></div>`;
  tela.querySelectorAll('[data-i]').forEach(b => b.onclick = async () => {
    const data = b.dataset.d, i = +b.dataset.i, p = { ...pDe(data) }; const r = new Set(p.refeitos || []);
    r.has(i) ? r.delete(i) : r.add(i); p.refeitos = [...r]; await salvarDia(data, p); render();
  });
}

function telaSimulados(tela) {
  const sd = S.dias.filter(d => d.tipo === 'simulado');
  const nomes = ['Diagnóstico', 'Evolução', 'Ensaio da prova'];
  tela.innerHTML = `<h2>Simulados</h2><p class="sub" style="margin:6px 0 18px">80 questões cada. A linha amarela marca 40 acertos, o mínimo para passar na 1ª fase.</p>
    <div class="doisCol"><section class="card mira"><div class="grafSim" id="graf">
      <div class="linhaAprov" style="bottom:${40 / 80 * 100}%"><span>40 · aprovação</span></div>
      ${[1, 2, 3].map(n => { const v = S.sims[n]; return `<div class="col">${v != null ? `<b style="bottom:calc(${v / 80 * 100}% + 6px)">${v}</b>` : ''}<i style="height:${v != null ? v / 80 * 100 : 0}%"></i></div>`; }).join('')}</div>
      <div class="eixo">${[1, 2, 3].map(n => `<span>${n}º · ${fmtDia(sd[n - 1]?.data || '2026-12-20')}</span>`).join('')}</div></section>
    <div class="sims" style="grid-template-columns:minmax(0,1fr)">${[1, 2, 3].map(n => `<div class="card"><div class="linha entre"><b style="font-family:var(--fd)">${n}º simulado · ${nomes[n - 1]}</b><span class="chip ${S.sims[n] != null ? 'ok' : ''}">${S.sims[n] != null ? `${S.sims[n]}/80` : sd[n - 1] ? fmtDia(sd[n - 1].data) : ''}</span></div>
      <div class="linha" style="margin-top:10px"><input class="campo" type="number" min="0" max="80" inputmode="numeric" aria-label="Acertos no ${n}º simulado" id="s${n}" value="${S.sims[n] ?? ''}" style="width:110px"><button class="btn peq" data-s="${n}">Salvar</button>
      ${sd[n - 1] ? `<a class="btn linha peq" href="#dia-${sd[n - 1].data}">Abrir o dia</a>` : ''}</div></div>`).join('')}</div></div>`;
  tela.querySelectorAll('[data-s]').forEach(b => b.onclick = async () => {
    const n = +b.dataset.s, inp = document.getElementById('s' + n), v = Math.round(+inp.value);
    if (inp.value === '' || !(v >= 0 && v <= 80)) return aviso('Digite um número de 0 a 80.');
    await salvarSimulado(n, v); aviso(`${n}º simulado: ${v}/80`); render();
  });
}

function telaEncontro(tela) {
  const meu = S.horarios.find(h => h.meu), prio = S.aluno.prioridades || [];
  const porDia = {};
  S.horarios.forEach(h => { const k = new Date(h.inicio).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' }); (porDia[k] ||= []).push(h); });
  const min = S.config.encontro?.minutos || 25;
  tela.innerHTML = `<div class="doisCol"><section class="card mira"><h2>Encontro individual</h2>
    <p class="sub" style="margin:8px 0 16px">Cerca de ${min} minutos comigo, depois do 1º simulado. A gente olha sua nota, acha onde você está perdendo pontos e define três prioridades para as semanas seguintes.</p>
    ${S.sims[1] == null ? '<p class="chip alerta" style="margin-bottom:14px">Lance a nota do 1º simulado antes do encontro: é com ela que a gente trabalha.</p>' : ''}
    ${meu ? `<div class="card" style="background:var(--suave);box-shadow:none;margin-bottom:18px"><b style="font-family:var(--fd)">Seu horário: ${fmtHora(meu.inicio)}</b>
      ${meu.link ? `<p style="margin-top:6px"><a href="${esc(meu.link)}" target="_blank" rel="noopener">Entrar na chamada</a></p>` : '<p class="sub pequeno" style="margin-top:6px">O link da chamada aparece aqui antes do encontro.</p>'}
      ${meu.status === 'marcado' ? '<button class="btn linha peq" id="desmarcar" style="margin-top:10px">Desmarcar</button>' : ''}</div>` : ''}
    ${Object.keys(porDia).length ? Object.entries(porDia).map(([dia, hs]) => `<h3 style="font-size:16px;text-transform:capitalize">${dia}</h3>
      <div class="slots">${hs.map(h => `<button class="slot ${h.meu ? 'meu' : ''}" data-h="${esc(h.id)}" ${!h.livre && !h.meu ? 'disabled' : ''}>${new Date(h.inicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</button>`).join('')}</div>`).join('')
      : '<p class="vazio">Os horários dos encontros ainda vão ser abertos.</p>'}</section>
    <aside class="lateral"><section class="card"><span class="rot">Suas 3 prioridades</span>${prio.length ? prio.map((t, i) => `<div class="diretriz"><b>${i + 1}</b><span>${esc(t)}</span></div>`).join('') : '<p class="sub" style="margin-top:8px">Definidas no encontro, aparecem aqui e no topo do seu dia.</p>'}</section>
    <section class="card">${boneco('apontando_esquerda')}</section></aside></div>`;
  tela.querySelectorAll('[data-h]').forEach(b => b.onclick = async () => { if (b.classList.contains('meu')) return; if (await agendar(b.dataset.h)) aviso('Encontro marcado!'); render(); });
  const dm = document.getElementById('desmarcar'); if (dm) dm.onclick = async () => { await agendar(null); aviso('Horário liberado.'); render(); };
  tela.querySelector('aside .card:last-child .boneco').style.height = '220px';
}

function telaConquistas(tela) {
  const xp = xpTotal(), pt = patente(xp);
  const cs = conquistas(S.dias, S.prog, S.sims, encontroFeito());
  tela.innerHTML = `<div class="doisCol"><section><h2>Conquistas</h2><p class="sub" style="margin:6px 0 18px">${cs.filter(c => c.ok).length} de ${cs.length} destravadas.</p>
    <div class="badges">${cs.map(c => `<div class="badge ${c.ok ? '' : 'off'}"><i>${icone(c.ic, 28)}</i><b>${c.nome}</b><small>${c.txt}</small></div>`).join('')}</div></section>
    <aside class="lateral"><section class="card mira"><span class="rot">Patentes</span><div class="escada" style="margin-top:12px">${PATENTES.map((p, i) =>
      `<div class="${i + 1 === pt.nivel ? 'atual' : i + 1 < pt.nivel ? 'passou' : ''}"><span>${p.nome}</span><span>${p.xp} XP</span></div>`).join('')}</div></section>
    ${S.ranking ? `<section class="card"><span class="rot">Ranking da turma</span><table style="margin-top:8px"><tbody>${S.ranking.slice(0, 20).map((r, i) => `<tr${r.eu ? ' style="font-weight:700;color:var(--a3)"' : ''}><td>${i + 1}º</td><td>${esc(r.nome)}</td><td class="n">${r.xp} XP</td></tr>`).join('')}</tbody></table></section>` : ''}</aside></div>`;
}

function telaSuporte(tela) {
  const w = S.config.whatsapp || {}, link = waLink(w.numero, 'Olá, Líbero! Sou da Missão OAB 48 e tenho uma dúvida:');
  tela.innerHTML = `<div class="doisCol"><section class="card mira"><h2>Suporte pelo WhatsApp</h2>
    <p class="sub" style="margin:8px 0 16px">Canal direto para dúvidas sobre questões, artigos e execução do plano até a prova. Mande o número do exame e da questão para eu achar mais rápido.</p>
    <p><b>Horários de resposta:</b> ${esc(w.horarios || 'a definir')}</p>
    ${link ? `<p style="margin-top:16px"><a class="btn" href="${esc(link)}" target="_blank" rel="noopener">Abrir o WhatsApp</a></p><p class="sub pequeno" style="margin-top:8px">Número: ${esc(w.numero)}</p>` : '<p class="vazio" style="margin-top:16px">O número do suporte aparece aqui em breve.</p>'}</section>
    <aside class="lateral"><section class="card">${boneco('podcast')}</section>
    ${(S.config.materiais || []).length ? `<section class="card"><span class="rot">Materiais da missão</span><div class="leis">${S.config.materiais.map(m => `<div><a href="${esc(m.link)}" target="_blank" rel="noopener">${esc(m.titulo)}</a></div>`).join('')}</div></section>` : ''}</aside></div>`;
  tela.querySelector('aside .boneco').style.height = '220px';
}

// ---------- entrada ----------
function telaLogin(erro = '') {
  raiz.innerHTML = `<div class="login"><div class="lado"><a class="marca" href="index.html" style="display:flex;gap:10px;align-items:center;color:#fff;text-decoration:none;font:700 17px var(--fd)"><span class="hex" style="background:#fff;color:var(--a1)">48</span>Missão Aprovação OAB 48</a>
      ${boneco('bem_vindo')}<div><h1 style="font-size:clamp(28px,3.6vw,44px)">Pronto para a missão de hoje?</h1><p style="margin-top:10px;color:#C9D6F3">Questões reais, a lei na correção e cada dia cumprido valendo XP até a prova.</p></div></div>
    <form id="f" novalidate><h2>Entrar</h2><p class="sub">Use o e-mail da sua inscrição e o código de acesso que você recebeu.</p>
      <div><label class="l" for="em">E-mail</label><input class="campo" id="em" type="email" autocomplete="email" required></div>
      <div><label class="l" for="cd">Código de acesso</label><input class="campo" id="cd" autocomplete="one-time-code" required style="text-transform:uppercase;letter-spacing:.12em"></div>
      <p class="pequeno" style="color:var(--erro);min-height:1.4em" id="erro">${esc(erro)}</p>
      <button class="btn" type="submit">Entrar na missão</button>
      <button class="btn linha" type="button" id="demo">Explorar a demonstração</button>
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
async function iniciarDemo() { modo = 'demo'; hoje = '2026-12-16'; await carregarDemo(); render(); }
async function entrar() {
  modo = 'online'; hoje = hojeISO();
  if (!(await online())) return iniciarDemo();
  const a = ler(CHAVE, null);
  if (a) { try { await carregarOnline(a.email, a.codigo); return render(); } catch { localStorage.removeItem(CHAVE); } }
  telaLogin();
}
addEventListener('hashchange', () => { if (S) { render(); scrollTo({ top: 0, behavior: 'smooth' }); } });
entrar();
