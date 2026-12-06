// Painel do administrador: visão geral, alunos, cronograma (questões e artigos), encontros, configurações e imagens.
import { sb, online, esc, boneco, hojeISO, fmtDia, fmtSem, fmtHora, xpDia, XP, patente, FASES, TIPOS, padrao, aviso, waLink, BUCKET } from './base.js';

const raiz = document.getElementById('raiz');
const BONECOS = 'professor_livro comemorando apontando_direita apontando_esquerda apontando_acima apontando_abaixo atencao duvida ideia pensando certo errado pegadinha importante revisao estudando cafe cansado anotando notebook mapa_mental quiz cronometro meta oab etica constitucional concurso aprovado podio cartorio carimbo certidao registro assinatura documentos podcast bem_vindo segredo memorizacao'.split(' ');
let modo = 'online', D = null, aba = 'geral', diaSel = null;

// ---------- camada de dados (Supabase ou navegador) ----------
const LOCAL = 'missao48_admin_demo';
const ler = () => { try { return JSON.parse(localStorage.getItem(LOCAL)); } catch { return null; } };
const gravarLocal = () => { try { localStorage.setItem(LOCAL, JSON.stringify(D)); } catch {} };
async function carregar() {
  if (modo === 'demo') {
    D = ler();
    if (!D) { const p = await padrao(); D = { config: p.config, dias: p.dias, alunos: [], progresso: [], simulados: [], horarios: [] }; gravarLocal(); }
    return;
  }
  const c = sb();
  const [cf, di, al, pr, si, ho] = await Promise.all([
    c.from('missao_config').select('*').eq('id', 1).maybeSingle(), c.from('missao_dias').select('*').order('data'),
    c.from('missao_alunos').select('*').order('nome'), c.from('missao_progresso').select('*'),
    c.from('missao_simulados').select('*'), c.from('missao_horarios').select('*').order('inicio')]);
  const err = [cf, di, al, pr, si, ho].find(r => r.error);
  if (err) throw err.error;
  D = { config: cf.data?.dados || {}, dias: di.data, alunos: al.data, progresso: pr.data, simulados: si.data, horarios: ho.data };
}
async function salvar(tabela, linha, chave) {
  const lista = D[{ missao_dias: 'dias', missao_alunos: 'alunos', missao_horarios: 'horarios' }[tabela]];
  const i = lista.findIndex(x => x[chave] === linha[chave]);
  if (modo === 'demo') { i >= 0 ? (lista[i] = { ...lista[i], ...linha }) : lista.push(linha); gravarLocal(); return true; }
  const q = sb().from(tabela);
  const { error } = i >= 0 ? await q.update(linha).eq(chave, linha[chave]) : await q.insert(linha);
  if (error) { aviso('Erro ao salvar: ' + error.message); return false; }
  return true;
}
async function apagar(tabela, chave, valor) {
  if (modo === 'demo') { const k = { missao_alunos: 'alunos', missao_horarios: 'horarios' }[tabela]; D[k] = D[k].filter(x => x[chave] !== valor); gravarLocal(); return true; }
  const { error } = await sb().from(tabela).delete().eq(chave, valor);
  if (error) { aviso('Erro ao apagar: ' + error.message); return false; }
  return true;
}
async function salvarConfig() {
  if (modo === 'demo') { gravarLocal(); return true; }
  const { error } = await sb().from('missao_config').upsert({ id: 1, dados: D.config, atualizado_em: new Date().toISOString() });
  if (error) { aviso('Erro: ' + error.message); return false; } return true;
}

// ---------- utilidades ----------
const novoCodigo = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
const urlApp = () => new URL('app.html', location.href).href.split('?')[0];
function xpAluno(id) {
  return D.progresso.filter(p => p.aluno_id === id).reduce((a, p) => a + xpDia(p), 0) + D.simulados.filter(s => s.aluno_id === id).length * XP.simulado;
}
const simsDe = id => Object.fromEntries(D.simulados.filter(s => s.aluno_id === id).map(s => [s.numero, s.acertos]));
const progDe = id => Object.fromEntries(D.progresso.filter(p => p.aluno_id === id).map(p => [p.data, p]));
function msgAcesso(a) {
  return `Olá, ${a.nome.split(' ')[0]}! Seu acesso à Missão Aprovação OAB 48 está liberado.\n\nEntre em: ${urlApp()}\nE-mail: ${a.email}\nCódigo: ${a.codigo}\n\nComece pela missão do dia e lance seus simulados por lá. Bons estudos!`;
}
async function copiar(t) { try { await navigator.clipboard.writeText(t); aviso('Copiado.'); } catch { aviso('Não deu para copiar: selecione o texto.'); } }
const media = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : '—';

// ---------- moldura ----------
const ABAS = [['geral', 'Visão geral'], ['alunos', 'Alunos'], ['cronograma', 'Cronograma'], ['encontros', 'Encontros'], ['config', 'Configurações'], ['imagens', 'Imagens']];
function render() {
  const h = location.hash.slice(1); aba = ABAS.some(a => a[0] === h) ? h : 'geral';
  raiz.innerHTML = `${modo === 'demo' ? '<div class="demo">Modo demonstração: as alterações ficam só neste navegador. No site publicado, o painel grava no Supabase.</div>' : ''}
  <header class="topo"><div class="wrap"><div class="barraTopo"><a class="marca" href="index.html"><span class="hex">48</span>Missão · Administração</a>
    <div class="dir"><a class="sair" href="app.html" style="display:inline-flex;align-items:center;text-decoration:none">Área do aluno</a>${modo === 'online' ? '<button class="sair" id="sair">Sair</button>' : ''}</div></div>
    <nav class="abas" aria-label="Seções">${ABAS.map(([id, n]) => `<a href="#${id}" ${aba === id ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav></div></header>
  <main class="conteudo"><div class="wrap" id="tela"></div></main>`;
  const s = document.getElementById('sair'); if (s) s.onclick = async () => { await sb().auth.signOut(); location.reload(); };
  ({ geral, alunos, cronograma, encontros, config, imagens })[aba](document.getElementById('tela'));
}

// ---------- visão geral ----------
function geral(t) {
  const hoje = hojeISO(), ativos = D.alunos.filter(a => a.ativo);
  const vagas = D.config.oferta?.vagas || 20;
  const marcados = D.horarios.filter(h => h.aluno_id).length;
  const passados = D.dias.filter(d => d.data <= hoje && d.tipo !== 'opcional').map(d => d.data);
  const atrasados = ativos.filter(a => { const p = progDe(a.id); const ult = passados.slice(-2); return ult.length && ult.every(d => !p[d] || !(p[d].principal || p[d].corrigido)); });
  const semEncontro = ativos.filter(a => simsDe(a.id)[1] != null && !D.horarios.some(h => h.aluno_id === a.id));
  t.innerHTML = `${!D.dias.length ? `<div class="card mira" style="margin-bottom:22px"><h3>O cronograma está vazio</h3><p class="sub" style="margin:6px 0 12px">Carregue o cronograma padrão (27 dias, 14/12 a 9/1) e depois ajuste cada dia.</p><button class="btn" id="seed">Carregar cronograma padrão</button></div>` : ''}
    <div class="kpis">
      <div class="card"><b>${ativos.length}/${vagas}</b><span>alunos ativos / vagas</span></div>
      <div class="card"><b>${media(ativos.map(a => xpAluno(a.id)))}</b><span>XP médio</span></div>
      ${[1, 2, 3].map(n => `<div class="card"><b>${media(D.simulados.filter(s => s.numero === n).map(s => s.acertos))}</b><span>média no ${n}º simulado (${D.simulados.filter(s => s.numero === n).length} lançados)</span></div>`).join('')}
      <div class="card"><b>${marcados}/${D.horarios.length}</b><span>encontros marcados / horários</span></div></div>
    <div class="doisCol" style="margin-top:22px">
      <section class="card mira"><h3>Progresso da turma</h3><p class="sub pequeno" style="margin:4px 0 12px">Um quadrado por dia: azul cumprido, claro em andamento, dourado simulado lançado.</p>
        ${ativos.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Aluno</th><th>Dias</th><th class="n">XP</th><th class="n">Simulados</th></tr></thead><tbody>${ativos.map(a => { const p = progDe(a.id), s = simsDe(a.id); let k = 0;
          return `<tr><td><b>${esc(a.nome)}</b></td><td><div class="mini">${D.dias.map(d => { if (d.tipo === 'simulado') { k++; return `<i class="${s[k] != null ? 's' : ''}" title="${fmtDia(d.data)}"></i>`; } const x = p[d.data]; return `<i class="${x?.principal && (x.corrigido || d.tipo !== 'bateria') ? 'f' : x ? 'p' : ''}" title="${fmtDia(d.data)}"></i>`; }).join('')}</div></td>
          <td class="n">${xpAluno(a.id)}</td><td class="n">${[1, 2, 3].map(n => s[n] ?? '–').join(' · ')}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="vazio">Nenhum aluno cadastrado. Vá em Alunos.</p>'}</section>
      <aside class="lateral"><section class="card"><span class="rot">Precisam de atenção</span>
        <p class="sub pequeno" style="margin:6px 0 10px">Sem bateria nos 2 últimos dias.</p>${atrasados.map(a => `<div class="linha entre" style="padding:6px 0;border-top:1px solid var(--linha)"><span>${esc(a.nome)}</span>${a.whatsapp ? `<a class="pequeno" href="${esc(waLink(a.whatsapp, `Oi, ${a.nome.split(' ')[0]}! Tudo certo com a missão?`))}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</div>`).join('') || '<p class="sub">Ninguém atrasado.</p>'}</section>
        <section class="card"><span class="rot">Fizeram o 1º simulado e não marcaram encontro</span><div style="margin-top:8px">${semEncontro.map(a => `<div style="padding:6px 0;border-top:1px solid var(--linha)">${esc(a.nome)} · ${simsDe(a.id)[1]}/80</div>`).join('') || '<p class="sub">Nenhum.</p>'}</div></section></aside></div>`;
  const sd = document.getElementById('seed'); if (sd) sd.onclick = carregarPadrao;
}
async function carregarPadrao() {
  const p = await padrao();
  if (modo === 'demo') { D.dias = p.dias; D.config = { ...p.config, ...D.config }; gravarLocal(); }
  else {
    const { error } = await sb().from('missao_dias').upsert(p.dias, { onConflict: 'data', ignoreDuplicates: true });
    if (error) return aviso('Erro: ' + error.message);
    if (!Object.keys(D.config).length) { D.config = p.config; await salvarConfig(); }
    await carregar();
  }
  aviso('Cronograma padrão carregado.'); render();
}

// ---------- alunos ----------
function alunos(t) {
  t.innerHTML = `<div class="doisCol"><section class="card mira"><h2>Alunos</h2><p class="sub" style="margin:4px 0 14px">${D.alunos.filter(a => a.ativo).length} ativos. Cada aluno entra com o e-mail e o código: copie a mensagem de acesso e mande no WhatsApp.</p>
    ${D.alunos.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Nome</th><th>Código</th><th class="n">XP</th><th>Simulados</th><th>Último acesso</th><th></th></tr></thead><tbody>
    ${D.alunos.map(a => `<tr style="${a.ativo ? '' : 'opacity:.5'}"><td><b>${esc(a.nome)}</b><br><span class="sub pequeno">${esc(a.email)}</span></td><td><code>${esc(a.codigo)}</code></td>
      <td class="n">${xpAluno(a.id)}</td><td>${[1, 2, 3].map(n => simsDe(a.id)[n] ?? '–').join(' · ')}</td><td class="pequeno">${a.ultimo_acesso ? fmtHora(a.ultimo_acesso) : 'nunca'}</td>
      <td><div class="linha" style="gap:6px"><button class="btn linha peq" data-msg="${a.id}">Mensagem</button><button class="btn linha peq" data-ver="${a.id}">Abrir</button></div></td></tr>`).join('')}</tbody></table></div>` : '<p class="vazio">Nenhum aluno ainda.</p>'}</section>
    <aside class="lateral"><form class="card" id="novo"><h3>Cadastrar aluno</h3>
      <div><label class="l" for="nn">Nome completo</label><input class="campo" id="nn" required></div>
      <div><label class="l" for="ne">E-mail</label><input class="campo" id="ne" type="email" required></div>
      <div><label class="l" for="nw">WhatsApp (com DDD)</label><input class="campo" id="nw" inputmode="tel"></div>
      <button class="btn" type="submit">Cadastrar e gerar código</button></form>
      <section class="card"><h3>Vários de uma vez</h3><p class="sub pequeno" style="margin:4px 0 8px">Um por linha: nome; e-mail; WhatsApp (cole a planilha da plataforma de vendas).</p>
        <textarea class="campo" id="lote" placeholder="Maria Souza; maria@email.com; 87999990000"></textarea><button class="btn linha peq" id="importar" style="margin-top:10px">Importar</button></section></aside></div>
    <dialog id="dlg"></dialog>`;
  const cad = async (nome, email, whatsapp) => {
    email = email.trim().toLowerCase(); nome = nome.trim();
    if (!nome || !/@/.test(email)) return false;
    if (D.alunos.some(a => a.email === email)) { aviso(`${email} já está cadastrado.`); return false; }
    const a = { id: crypto.randomUUID(), nome, email, whatsapp: (whatsapp || '').trim(), codigo: novoCodigo(), ativo: true, notas: '', prioridades: [] };
    if (await salvar('missao_alunos', a, 'id')) { if (modo === 'online') a.criado_em = new Date().toISOString(); if (modo === 'online') D.alunos.push(a); return a; }
    return false;
  };
  document.getElementById('novo').onsubmit = async e => {
    e.preventDefault();
    const a = await cad(document.getElementById('nn').value, document.getElementById('ne').value, document.getElementById('nw').value);
    if (a) { aviso(`${a.nome} cadastrado: código ${a.codigo}`); render(); abrirAluno(a.id, true); }
  };
  document.getElementById('importar').onclick = async () => {
    let n = 0;
    for (const l of document.getElementById('lote').value.split('\n')) { const [nome, email, w] = l.split(/[;\t]/); if (nome && email && await cad(nome, email, w)) n++; }
    aviso(`${n} alunos importados.`); render();
  };
  t.querySelectorAll('[data-msg]').forEach(b => b.onclick = () => copiar(msgAcesso(D.alunos.find(a => a.id === b.dataset.msg))));
  t.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => abrirAluno(b.dataset.ver));
}
function abrirAluno(id, novo = false) {
  const a = D.alunos.find(x => x.id === id), dlg = document.getElementById('dlg'), p = progDe(id), s = simsDe(id);
  const h = D.horarios.find(x => x.aluno_id === id), pr = [...(a.prioridades || []), '', '', ''].slice(0, 3);
  dlg.innerHTML = `<div class="cab"><div><b style="font:700 20px var(--fd)">${esc(a.nome)}</b><br><span class="pequeno" style="color:#C9D6F3">${patente(xpAluno(id)).nome} · ${xpAluno(id)} XP</span></div><button class="sair" data-fechar>Fechar</button></div>
    <div class="corpo">${novo ? '<p class="chip ok">Cadastrado. Copie a mensagem abaixo e mande para o aluno.</p>' : ''}
      <div><label class="l">Mensagem de acesso</label><textarea class="campo" readonly id="msg" style="min-height:150px">${esc(msgAcesso(a))}</textarea>
        <div class="linha" style="margin-top:8px"><button class="btn peq" id="cp">Copiar</button>${a.whatsapp ? `<a class="btn linha peq" href="${esc(waLink(a.whatsapp, msgAcesso(a)))}" target="_blank" rel="noopener">Enviar no WhatsApp</a>` : ''}<button class="btn linha peq" id="novoCod">Gerar novo código</button></div></div>
      <div class="grid g2"><div><label class="l" for="an">Nome</label><input class="campo" id="an" value="${esc(a.nome)}"></div><div><label class="l" for="aw">WhatsApp</label><input class="campo" id="aw" value="${esc(a.whatsapp)}"></div></div>
      <div><label class="l">Simulados</label><p>${[1, 2, 3].map(n => `${n}º: <b>${s[n] ?? '–'}</b>`).join(' · ')} · Encontro: ${h ? fmtHora(h.inicio) : 'não marcado'}</p></div>
      <div><label class="l">As 3 prioridades do encontro (aparecem para o aluno)</label>${pr.map((x, i) => `<input class="campo" data-p="${i}" value="${esc(x)}" placeholder="Prioridade ${i + 1}" style="margin-bottom:8px">`).join('')}</div>
      <div><label class="l" for="anot">Notas internas</label><textarea class="campo" id="anot">${esc(a.notas)}</textarea></div>
      <div><label class="l">Dias</label><div class="mini">${D.dias.map(d => { const x = p[d.data]; return `<i class="${x?.principal ? 'f' : x ? 'p' : ''}" title="${fmtDia(d.data)}${x ? ` · extras ${x.extras} · erros ${(x.erros || []).length}` : ''}"></i>`; }).join('')}</div></div>
      <label class="linha"><input type="checkbox" id="aat" ${a.ativo ? 'checked' : ''} style="width:20px;height:20px"> Acesso ativo</label></div>
    <div class="pe"><button class="btn perigo peq" id="del">Excluir aluno</button><button class="btn" id="salv">Salvar</button></div>`;
  dlg.showModal();
  dlg.querySelector('[data-fechar]').onclick = () => dlg.close();
  document.getElementById('cp').onclick = () => copiar(document.getElementById('msg').value);
  document.getElementById('novoCod').onclick = async () => { a.codigo = novoCodigo(); if (await salvar('missao_alunos', { id: a.id, codigo: a.codigo }, 'id')) { aviso('Novo código: ' + a.codigo); abrirAluno(id); } };
  document.getElementById('salv').onclick = async () => {
    const upd = { id: a.id, nome: document.getElementById('an').value.trim(), whatsapp: document.getElementById('aw').value.trim(), notas: document.getElementById('anot').value,
      ativo: document.getElementById('aat').checked, prioridades: [...dlg.querySelectorAll('[data-p]')].map(i => i.value.trim()).filter(Boolean) };
    if (await salvar('missao_alunos', upd, 'id')) { Object.assign(a, upd); aviso('Salvo.'); dlg.close(); render(); }
  };
  document.getElementById('del').onclick = async () => {
    const b = document.getElementById('del');
    if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = 'Confirmar exclusão (apaga o progresso)'; return; }
    if (await apagar('missao_alunos', 'id', a.id)) { if (modo === 'online') D.alunos = D.alunos.filter(x => x.id !== a.id); dlg.close(); render(); }
  };
}

// ---------- cronograma ----------
const qParaTxt = qs => qs.map(q => [q.exame, q.numero, q.materia, q.gabarito, q.dispositivo, q.extra ? 'extra' : ''].join(' ; ')).join('\n');
const txtParaQ = t => t.split('\n').map(l => l.split(/\s*[;\t]\s*/)).filter(c => c[0]?.trim()).map(([exame, numero, materia, gabarito, dispositivo, extra]) =>
  ({ exame: exame.trim(), numero: (numero || '').trim(), materia: (materia || '').trim(), gabarito: (gabarito || '').trim().toUpperCase(), dispositivo: (dispositivo || '').trim(), extra: /extra/i.test(extra || '') }));
const aParaTxt = as => as.map(a => [a.lei, a.dispositivo, a.nota].join(' ; ')).join('\n');
const txtParaA = t => t.split('\n').map(l => l.split(/\s*;\s*/)).filter(c => c[0]?.trim()).map(([lei, dispositivo, nota]) => ({ lei: lei.trim(), dispositivo: (dispositivo || '').trim(), nota: (nota || '').trim() }));
const mParaTxt = ms => ms.map(m => `${m.titulo} | ${m.link}`).join('\n');
const txtParaM = t => t.split('\n').map(l => l.split('|').map(x => x.trim())).filter(c => c[0] && c[1]).map(([titulo, link]) => ({ titulo, link }));

function cronograma(t) {
  if (!D.dias.length) { t.innerHTML = `<div class="card mira"><h3>Sem dias ainda</h3><button class="btn" id="seed" style="margin-top:12px">Carregar cronograma padrão</button></div>`; document.getElementById('seed').onclick = carregarPadrao; return; }
  diaSel = diaSel && D.dias.some(d => d.data === diaSel) ? diaSel : (D.dias.find(d => d.data >= hojeISO()) || D.dias[0]).data;
  const d = D.dias.find(x => x.data === diaSel);
  t.innerHTML = `<div class="doisCol" style="grid-template-columns:minmax(0,320px) minmax(0,1fr)">
    <aside class="listaDias">${D.dias.map(x => `<button data-d="${x.data}" aria-current="${x.data === diaSel}"><b>${fmtSem(x.data)} ${fmtDia(x.data)}</b><span>${esc(x.titulo)}</span><span class="chip" title="questões">${x.tipo === 'bateria' ? (x.questoes || []).length + 'q' : TIPOS[x.tipo]}</span></button>`).join('')}</aside>
    <form class="card mira" id="fd"><div class="linha entre"><h2 style="font-size:26px">${fmtSem(d.data)} ${fmtDia(d.data)}</h2>${boneco(d.boneco)}</div>
      <div class="grid g2"><div><label class="l" for="dt">Título</label><input class="campo" id="dt" value="${esc(d.titulo)}"></div>
        <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px"><div><label class="l" for="dty">Tipo</label><select class="campo" id="dty">${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}" ${d.tipo === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
          <div><label class="l" for="dfa">Fase</label><select class="campo" id="dfa">${FASES.map(f => `<option value="${f.n}" ${d.fase === f.n ? 'selected' : ''}>${f.n} · ${f.nome}</option>`).join('')}</select></div></div></div>
      <div><label class="l" for="dfo">Foco do dia (o aluno lê isto)</label><textarea class="campo" id="dfo">${esc(d.foco)}</textarea></div>
      <div class="grid g2"><div><label class="l" for="dma">Matérias (separadas por vírgula)</label><input class="campo" id="dma" value="${esc((d.materias || []).join(', '))}"></div>
        <div><label class="l" for="dli">Link da bateria ou do simulado (PDF, caderno)</label><input class="campo" id="dli" value="${esc(d.link)}" placeholder="https://"></div></div>
      <div class="grid g2"><div><label class="l" for="dbo">Boneco do dia</label><select class="campo" id="dbo">${BONECOS.map(b => `<option ${d.boneco === b ? 'selected' : ''}>${b}</option>`).join('')}</select></div>
        <label class="linha" style="align-self:end;min-height:46px"><input type="checkbox" id="dpu" ${d.publicado !== false ? 'checked' : ''} style="width:20px;height:20px"> Publicado para os alunos</label></div>
      <div><label class="l" for="dq">Questões · uma por linha: exame ; número ; matéria ; gabarito ; dispositivo ; extra</label>
        <p class="sub pequeno" style="margin-bottom:6px">Ex.: <code>XLII ; 17 ; Constitucional ; C ; CF/88, art. 12, § 4º, II</code>. Marque <code>extra</code> no fim das 10 extras. Confira cada uma com a lei atual antes de publicar.</p>
        <textarea class="campo" id="dq" style="min-height:220px;font-family:ui-monospace,monospace;font-size:14px">${esc(qParaTxt(d.questoes || []))}</textarea><p class="pequeno sub" id="qc"></p></div>
      <div><label class="l" for="da">Artigos para ler · um por linha: lei ; dispositivo ; nota</label><textarea class="campo" id="da" style="min-height:140px">${esc(aParaTxt(d.artigos || []))}</textarea></div>
      <div><label class="l" for="dm">Materiais do dia · um por linha: título | link</label><textarea class="campo" id="dm">${esc(mParaTxt(d.materiais || []))}</textarea></div>
      <div class="linha"><button class="btn" type="submit">Salvar dia</button><span class="sub pequeno">Os alunos veem a mudança ao abrir o painel.</span></div></form></div>`;
  const qc = () => { const q = txtParaQ(document.getElementById('dq').value); document.getElementById('qc').textContent = `${q.filter(x => !x.extra).length} principais · ${q.filter(x => x.extra).length} extras${q.some(x => !/^[A-D]$/.test(x.gabarito)) ? ' · atenção: há gabarito fora de A a D' : ''}`; };
  qc(); document.getElementById('dq').oninput = qc;
  t.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { diaSel = b.dataset.d; render(); });
  document.getElementById('dbo').onchange = e => { d.boneco = e.target.value; t.querySelector('#fd .boneco').outerHTML = boneco(d.boneco); };
  t.querySelector('#fd .boneco').style.cssText = 'width:90px;height:100px';
  document.getElementById('fd').onsubmit = async e => {
    e.preventDefault();
    const linha = { data: d.data, titulo: document.getElementById('dt').value.trim(), tipo: document.getElementById('dty').value, fase: +document.getElementById('dfa').value,
      foco: document.getElementById('dfo').value.trim(), materias: document.getElementById('dma').value.split(',').map(x => x.trim()).filter(Boolean),
      link: document.getElementById('dli').value.trim(), boneco: document.getElementById('dbo').value, publicado: document.getElementById('dpu').checked,
      questoes: txtParaQ(document.getElementById('dq').value), artigos: txtParaA(document.getElementById('da').value), materiais: txtParaM(document.getElementById('dm').value) };
    if (await salvar('missao_dias', linha, 'data')) { Object.assign(d, linha); aviso('Dia salvo.'); render(); }
  };
}

// ---------- encontros ----------
function encontros(t) {
  const porDia = {};
  D.horarios.forEach(h => { const k = new Date(h.inicio).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' }); (porDia[k] ||= []).push(h); });
  const min = D.config.encontro?.minutos || 25;
  t.innerHTML = `<div class="doisCol"><section class="card mira"><h2>Horários dos encontros</h2><p class="sub" style="margin:4px 0 14px">O aluno escolhe um horário livre na área dele. Ponha o link da chamada em cada horário marcado.</p>
    ${Object.keys(porDia).length ? Object.entries(porDia).map(([dia, hs]) => `<h3 style="font-size:16px;text-transform:capitalize;margin-top:16px">${dia}</h3><div class="scroll"><table class="stack"><thead><tr><th>Hora</th><th>Aluno</th><th>Situação</th><th>Link da chamada</th><th></th></tr></thead><tbody>
      ${hs.map(h => { const a = D.alunos.find(x => x.id === h.aluno_id); return `<tr><td><b>${new Date(h.inicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</b></td><td>${a ? `${esc(a.nome)}<br><span class="pequeno sub">1º simulado: ${simsDe(a.id)[1] ?? '–'}/80</span>` : '<span class="sub">livre</span>'}</td>
        <td><select class="campo" data-st="${h.id}">${['livre', 'marcado', 'feito', 'faltou'].map(s => `<option ${h.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
        <td><input class="campo" data-lk="${h.id}" value="${esc(h.link)}" placeholder="https://meet…"></td><td><button class="btn linha peq" data-rm="${h.id}">Remover</button></td></tr>`; }).join('')}</tbody></table></div>`).join('') : '<p class="vazio">Nenhum horário. Crie os horários ao lado.</p>'}</section>
    <aside class="lateral"><form class="card" id="ger"><h3>Criar horários</h3>
      <div><label class="l" for="gd">Dia</label><input class="campo" id="gd" type="date" value="2026-12-21"></div>
      <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px"><div><label class="l" for="gi">Das</label><input class="campo" id="gi" type="time" value="09:00"></div><div><label class="l" for="gf">Até</label><input class="campo" id="gf" type="time" value="12:00"></div></div>
      <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px"><div><label class="l" for="gm">Minutos</label><input class="campo" id="gm" type="number" value="${min}"></div><div><label class="l" for="gp">Intervalo</label><input class="campo" id="gp" type="number" value="5"></div></div>
      <button class="btn" type="submit">Criar horários</button>
      <p class="sub pequeno">Com 20 alunos e 25 minutos por encontro, são 8h20 de atendimento individual.</p></form></aside></div>`;
  document.getElementById('ger').onsubmit = async e => {
    e.preventDefault();
    const dia = document.getElementById('gd').value, [hi, mi] = document.getElementById('gi').value.split(':').map(Number), [hf, mf] = document.getElementById('gf').value.split(':').map(Number);
    const m = +document.getElementById('gm').value || 25, passo = m + (+document.getElementById('gp').value || 0);
    const [y, mo, dd] = dia.split('-').map(Number); let n = 0;
    for (let tmin = hi * 60 + mi; tmin + m <= hf * 60 + mf; tmin += passo) {
      const inicio = new Date(y, mo - 1, dd, Math.floor(tmin / 60), tmin % 60).toISOString();
      if (D.horarios.some(h => new Date(h.inicio).getTime() === new Date(inicio).getTime())) continue;
      const h = { id: crypto.randomUUID(), inicio, minutos: m, aluno_id: null, link: '', status: 'livre' };
      if (await salvar('missao_horarios', h, 'id')) { if (modo === 'online') D.horarios.push(h); n++; }
    }
    D.horarios.sort((a, b) => a.inicio.localeCompare(b.inicio)); aviso(`${n} horários criados.`); render();
  };
  t.querySelectorAll('[data-st]').forEach(s => s.onchange = async () => { const h = D.horarios.find(x => x.id === s.dataset.st); h.status = s.value; if (s.value === 'livre') h.aluno_id = null; await salvar('missao_horarios', { id: h.id, status: h.status, aluno_id: h.aluno_id }, 'id'); render(); });
  t.querySelectorAll('[data-lk]').forEach(i => i.onchange = async () => { const h = D.horarios.find(x => x.id === i.dataset.lk); h.link = i.value.trim(); if (await salvar('missao_horarios', { id: h.id, link: h.link }, 'id')) aviso('Link salvo.'); });
  t.querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => { if (await apagar('missao_horarios', 'id', b.dataset.rm)) { D.horarios = D.horarios.filter(h => h.id !== b.dataset.rm); render(); } });
}

// ---------- configurações ----------
function config(t) {
  const c = D.config; c.oferta ||= {}; c.whatsapp ||= {}; c.encontro ||= {};
  t.innerHTML = `<form class="card mira" id="fc" style="max-width:860px;display:grid;gap:16px"><h2>Configurações</h2>
    <h3>Oferta (página de vendas)</h3>
    <div class="grid g3"><div><label class="l" for="cp">Preço à vista (R$)</label><input class="campo" id="cp" type="number" value="${esc(c.oferta.preco ?? 300)}"></div>
      <div><label class="l" for="cv">Vagas</label><input class="campo" id="cv" type="number" value="${esc(c.oferta.vagas ?? 20)}"></div>
      <div><label class="l" for="cpr">Data da prova</label><input class="campo" id="cpr" type="date" value="${esc(c.prova || '2027-01-10')}"></div></div>
    <div><label class="l" for="cpa">Texto das parcelas</label><input class="campo" id="cpa" value="${esc(c.oferta.parcelas || '')}"></div>
    <div><label class="l" for="cck">Link do checkout</label><input class="campo" id="cck" value="${esc(c.oferta.checkout || '')}" placeholder="https://pay.kiwify.com.br/…"></div>
    <h3>Suporte e encontro</h3>
    <div class="grid g3"><div><label class="l" for="cw">WhatsApp do suporte</label><input class="campo" id="cw" value="${esc(c.whatsapp.numero || '')}" placeholder="87 99999-0000"></div>
      <div style="grid-column:span 2"><label class="l" for="ch">Horários de resposta</label><input class="campo" id="ch" value="${esc(c.whatsapp.horarios || '')}"></div></div>
    <div class="grid g3"><div><label class="l" for="cm">Minutos por encontro</label><input class="campo" id="cm" type="number" value="${esc(c.encontro.minutos ?? 25)}"></div>
      <label class="linha" style="align-self:end;min-height:46px"><input type="checkbox" id="crk" ${c.ranking ? 'checked' : ''} style="width:20px;height:20px"> Mostrar ranking por XP (só o primeiro nome)</label></div>
    <div><label class="l" for="cma">Materiais gerais · um por linha: título | link</label><textarea class="campo" id="cma">${esc(mParaTxt(c.materiais || []))}</textarea></div>
    <div><label class="l" for="ccl">Checklist da véspera · um item por linha</label><textarea class="campo" id="ccl" style="min-height:140px">${esc((c.checklist || []).join('\n'))}</textarea></div>
    <div><button class="btn" type="submit">Salvar configurações</button></div></form>`;
  document.getElementById('fc').onsubmit = async e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    Object.assign(c, { prova: v('cpr'), ranking: document.getElementById('crk').checked, materiais: txtParaM(document.getElementById('cma').value),
      checklist: document.getElementById('ccl').value.split('\n').map(x => x.trim()).filter(Boolean) });
    Object.assign(c.oferta, { preco: +v('cp') || 300, vagas: +v('cv') || 20, parcelas: v('cpa'), checkout: v('cck') });
    Object.assign(c.whatsapp, { numero: v('cw'), horarios: v('ch') });
    c.encontro.minutos = +v('cm') || 25;
    if (await salvarConfig()) aviso('Configurações salvas.');
  };
}

// ---------- imagens ----------
async function paraWebp(arquivo, maxH = 720, maxW = 1000) {
  const bmp = await createImageBitmap(arquivo);
  const k = Math.min(1, maxH / bmp.height, maxW / bmp.width);
  const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  return new Promise(r => cv.toBlob(r, 'image/webp', 0.85));
}
const slug = n => n.replace(/\.[^.]+$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^\d+[\s_-]*/, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
function imagens(t) {
  t.innerHTML = `<section class="card mira"><h2>Bonecos e fotos</h2>
    <p class="sub" style="margin:6px 0 14px">As imagens ficam no armazenamento do site (fora do repositório, que é público). Envie os PNGs dos bonecos com o nome de cada um (ex.: <code>professor_livro.png</code>): eles são reduzidos para 720 px e convertidos para WebP.</p>
    ${modo === 'demo' ? '<p class="chip alerta">No modo demonstração o envio fica desligado.</p>' : `<div class="linha"><label class="btn" style="cursor:pointer">Enviar bonecos<input type="file" id="fb" accept="image/png,image/webp" multiple hidden></label>
      <label class="btn linha" style="cursor:pointer">Foto do topo (hero)<input type="file" id="fh" accept="image/*" hidden></label>
      <label class="btn linha" style="cursor:pointer">Foto do encontro (quadro)<input type="file" id="fq" accept="image/*" hidden></label><span id="prog" class="sub pequeno"></span></div>`}
    <div class="galeria" style="margin-top:20px">${BONECOS.map(b => `<figure>${boneco(b)}<figcaption>${b}</figcaption></figure>`).join('')}</div></section>`;
  if (modo === 'demo') return;
  const enviar = async (caminho, blob) => {
    const { error } = await sb().storage.from('missao').upload(caminho, blob, { upsert: true, contentType: 'image/webp', cacheControl: '3600' });
    if (error) throw error;
  };
  document.getElementById('fb').onchange = async e => {
    const fs = [...e.target.files], pr = document.getElementById('prog'); let n = 0, ign = [];
    for (const f of fs) {
      const nome = slug(f.name);
      if (!BONECOS.includes(nome)) { ign.push(f.name); continue; }
      try { await enviar(`bonecos/${nome}.webp`, await paraWebp(f)); n++; pr.textContent = `${n} de ${fs.length} enviados…`; } catch (er) { ign.push(f.name); }
    }
    pr.textContent = `${n} bonecos enviados.${ign.length ? ` Fora da lista: ${ign.join(', ')}` : ''}`; render();
  };
  for (const [id, nome] of [['fh', 'hero'], ['fq', 'quadro']]) document.getElementById(id).onchange = async e => {
    try { await enviar(`fotos/${nome}.webp`, await paraWebp(e.target.files[0], 1400, 1000)); aviso('Foto enviada.'); } catch (er) { aviso('Erro: ' + er.message); }
  };
}

// ---------- entrada ----------
function telaLogin(msg = '') {
  raiz.innerHTML = `<div class="login"><div class="lado"><span style="font:700 17px var(--fd)">Missão OAB 48 · Administração</span>${boneco('carimbo')}<h1 style="font-size:clamp(28px,3.6vw,44px)">Painel da missão</h1></div>
    <form id="f"><h2>Entrar</h2><p class="sub">Receba um link de acesso no e-mail de administrador.</p>
      <div><label class="l" for="em">E-mail</label><input class="campo" id="em" type="email" autocomplete="email" required></div>
      <p class="pequeno" id="msg" style="min-height:1.4em">${esc(msg)}</p><button class="btn" type="submit">Enviar link</button></form></div>`;
  document.getElementById('f').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb().auth.signInWithOtp({ email: document.getElementById('em').value.trim(), options: { shouldCreateUser: false, emailRedirectTo: location.href.split('#')[0] } });
    document.getElementById('msg').textContent = error ? 'Não deu para enviar: confira o e-mail.' : 'Link enviado. Abra o e-mail neste aparelho.';
  };
}
(async () => {
  if (!(await online())) { modo = 'demo'; await carregar(); render(); }
  else {
    const { data: { session } } = await sb().auth.getSession();
    if (!session) return telaLogin();
    const { data: adm } = await sb().rpc('missao_is_admin');
    if (!adm) return telaLogin('Este e-mail não é administrador da missão.');
    try { await carregar(); render(); } catch (er) { raiz.innerHTML = `<p class="vazio" style="margin:40px">Erro ao carregar: ${esc(er.message)}</p>`; }
  }
  addEventListener('hashchange', render);
})();
