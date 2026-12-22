// ---------- painel administrador ----------
const ETAPAS = ['Ideia', 'Roteiro', 'Gravação', 'Edição', 'Publicado'];
const TIPOS = ['Prazo processual', 'Audiência', 'Reunião', 'Aula ou live', 'Pessoal'];
const FORMATOS = ['Carrossel', 'Reels', 'Stories', 'Live', 'Aula'];
let admAcesso = 'carregando', admErro = '', ALUNOS = [], ENVIOS = [], prazos = [], conteudos = [], admOuvindo = false;
let admAba = store.get('ec-adm-aba', 'geral'), mesVis = null, selAl = new Set(), ordAl = ['criado', -1];
let filAl = { busca: '', estado: '', materia: '', fase: '', periodo: '' };

async function abreAdmin() {
  if (admAcesso !== 'carregando' || admOuvindo) return;
  await caps();
  try {
    const pode = USER ? await USER.canEdit() : false;
    if (!pode || !DB) { admAcesso = 'negado'; if (rota()[0] === 'admin') render(false); return; }
    admOuvindo = true; ouvirArea();
    const t = setTimeout(() => { if (admAcesso === 'carregando') { admAcesso = 'erro'; admErro = 'Os dados demoraram para responder.'; rota()[0] === 'admin' && render(false); } }, 10000);
    const re = () => { if (rota()[0] === 'admin' && !document.querySelector('.gaveta-d, .modal')) render(false); };
    DB.collection('alunos').onSnapshot(s => { clearTimeout(t); ALUNOS = s.docs.map(d => ({ id: d.id, ...d.data() })); admAcesso = 'ok'; re(); }, e => { clearTimeout(t); admAcesso = 'erro'; admErro = e.message || 'Sem acesso aos dados.'; re(); });
    DB.collection('envios').onSnapshot(s => { ENVIOS = s.docs.map(d => ({ id: d.id, ...d.data() })); re(); }, () => {});
    DB.collection('prazos').onSnapshot(s => { prazos = s.docs.map(d => ({ id: d.id, ...d.data() })); re(); }, () => {});
    DB.collection('conteudos').onSnapshot(s => { conteudos = s.docs.map(d => ({ id: d.id, ...d.data() })); re(); }, () => {});
  } catch { admAcesso = 'erro'; admErro = 'Não foi possível abrir os dados.'; render(false); }
}

const dt = s => { const d = parse(s); return `<div class="dt"><b>${pad(d.getDate())}</b><small>${MES[d.getMonth()]}</small></div>`; };
const quando = s => { const n = diasAte(s); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n < 0 ? `há ${-n} dia${n === -1 ? '' : 's'}` : `em ${n} dias`; };
const vazioA = (t, d) => `<div class="vazio"><h3>${t}</h3><p>${d}</p></div>`;
const PERIODOS = { '7': 'Últimos 7 dias', '30': 'Últimos 30 dias', '90': 'Últimos 90 dias' };

function alunosFiltrados() {
  const f = filAl, b = f.busca.trim().toLowerCase(), agora = Date.now();
  const l = ALUNOS.filter(a => (!b || [a.nome, a.email, a.whats, a.estado].some(x => String(x || '').toLowerCase().includes(b)))
    && (!f.estado || a.estado === f.estado) && (!f.materia || a.materia === f.materia) && (!f.fase || a.fase === f.fase)
    && (!f.periodo || (a.criado || 0) >= agora - +f.periodo * 864e5));
  const [k, dir] = ordAl, val = a => k === 'xp' ? (a.xp || 0) : k === 'acerto' ? statsDe(a).pc : k === 'resp' ? statsDe(a).n : k === 'nome' ? String(a.nome || '').toLowerCase() : (a[k] || 0);
  return l.sort((x, y) => (val(x) > val(y) ? 1 : val(x) < val(y) ? -1 : 0) * dir);
}

PAG['admin'] = () => {
  if (admAcesso === 'carregando') { abreAdmin(); return `<div class="interna"><div class="wrap lock">${simbolo()}<h2>Abrindo o painel…</h2><p class="status">Conferindo o seu acesso.</p></div></div>`; }
  if (admAcesso !== 'ok') return `<div class="interna"><div class="wrap lock">${simbolo()}<h2>Painel da Eduarda</h2><p class="status">${admAcesso === 'erro' ? esc(admErro) + ' ' : ''}${USER?.local ? 'Esta é a versão para abrir no computador: o painel funciona com os dados guardados neste aparelho. Para ver o painel, entre abaixo; ele vem com alunos de exemplo (fictícios) para você conhecer as telas.' : 'Esta parte é só para quem administra o site. Entre com uma conta que tenha permissão de edição.'}</p><p style="margin-top:18px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${USER?.local ? `<button class="btn" data-admlocal>${ic('chave')}Entrar no painel neste aparelho</button>` : ''}<a class="btn out sm" href="#/">${ic('volta')}Voltar</a></p></div></div>`;
  const novosEnv = ENVIOS.filter(e => !e.visto).length;
  const tabs = [['geral', 'Visão geral', 'grafico'], ['alunos', `Alunos · ${ALUNOS.length}`, 'users'], ['conteudo', 'Conteúdo da área', 'livro'], ['depoimentos', `Depoimentos${novosEnv ? ' · ' + novosEnv : ''}`, 'coracao'], ['agenda', 'Agenda', 'cal'], ['site', 'Site', 'config']];
  const corpo = { geral: admGeral, alunos: admAlunos, conteudo: admConteudo, depoimentos: admDepo, agenda: admAgenda, site: admSite }[admAba] || admGeral;
  return `<div class="interna adm"><div class="wrap">
    <div class="sec-h"><div><h2>${new Date().getHours() < 12 ? 'Bom dia' : new Date().getHours() < 18 ? 'Boa tarde' : 'Boa noite'}, <em class="it">Eduarda</em></h2><p>${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })} · painel do site</p></div><a class="btn ghost sm" href="#/">${ic('olho')}Ver o site</a></div>
    ${DB?.local ? `<p class="aviso demo">${ic('pergunta')}<span>Painel neste aparelho${ALUNOS.some(a => a.origem === 'exemplo') ? ': os alunos marcados como <b>exemplo</b> são fictícios, para você ver as telas funcionando' : ''}. Os alunos que se cadastrarem neste mesmo navegador aparecem aqui.</span>${ALUNOS.some(a => a.origem === 'exemplo') ? '<button class="btn ghost sm" data-apaga-ex>Apagar exemplos</button>' : '<button class="btn ghost sm" data-semeia>Carregar exemplos</button>'}<button class="btn ghost sm" data-sai-local>Sair</button></p>` : ''}<div class="tabs" role="tablist">${tabs.map(([k, t, i]) => `<button role="tab" data-adm="${k}" aria-selected="${admAba === k}">${ic(i)}${t}</button>`).join('')}</div>${corpo()}</div></div>`;
};

function admGeral() {
  const agora = Date.now(), sem = ALUNOS.filter(a => (a.criado || 0) >= agora - 7 * 864e5).length;
  const ativos = ALUNOS.filter(a => (a.ultimo || 0) >= agora - 7 * 864e5).length;
  const resp = ALUNOS.reduce((s, a) => s + statsDe(a).n, 0), ac = ALUNOS.reduce((s, a) => s + statsDe(a).ac, 0);
  const conta = campo => { const m = {}; ALUNOS.forEach(a => { const k = campo === 'fase' ? (FASES[a.fase] || 'Não informou') : (a[campo] || 'Não informou'); m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const dias = [...Array(30)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 29 + k); const iso = isoDe(d); const n = ALUNOS.filter(a => a.criado && isoDe(new Date(a.criado)) === iso).length; return { r: k % 5 === 4 || k === 29 ? `${d.getDate()}/${d.getMonth() + 1}` : '', v: n, t: n || '' }; });
  const porQ = {}; ALUNOS.forEach(a => Object.entries(a.resp || {}).forEach(([id, r]) => { porQ[id] = porQ[id] || { n: 0, ac: 0 }; porQ[id].n++; if (r.ok) porQ[id].ac++; }));
  const dificeis = Object.entries(porQ).filter(([, v]) => v.n >= 3).map(([id, v]) => ({ q: todasQ().find(q => q.id === id), ...v })).filter(x => x.q).sort((a, b) => a.ac / a.n - b.ac / b.n).slice(0, 5);
  const top = [...ALUNOS].sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 5);
  const fases = conta('fase'), est = conta('estado').slice(0, 8);
  const vazio = !ALUNOS.length;
  return `<div class="kp4">
      <div class="kp rv"><span class="ico c1">${ic('users')}</span><div><b data-conta="${ALUNOS.length}">0</b><span>alunos cadastrados</span></div></div>
      <div class="kp rv d1"><span class="ico c2">${ic('mais')}</span><div><b data-conta="${sem}">0</b><span>novos nos últimos 7 dias</span></div></div>
      <div class="kp rv d2"><span class="ico c3">${ic('fogo')}</span><div><b data-conta="${ativos}">0</b><span>estudaram nos últimos 7 dias</span></div></div>
      <div class="kp rv d3"><span class="ico c4">${ic('alvo')}</span><div><b data-conta="${pct(ac, resp)}" data-suf="%">0</b><span>de acerto em ${resp} respostas</span></div></div></div>
    ${vazio ? `<div class="cx" style="margin-top:18px">${vazioA('Nenhum aluno ainda', 'Quando alguém se cadastrar na área do aluno, os dados aparecem aqui. Você também pode adicionar alunos à mão na aba Alunos.')}</div>` : `
    <div class="g2b"><div class="cx rv"><h3>Cadastros por dia <small>últimos 30 dias</small></h3>${colunas(dias, 29)}</div>
      <div class="cx rv d1" style="display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center"><h3 style="margin:0;align-self:flex-start">Por etapa</h3>${donut(fases.map(([r, v], k) => ({ r, v, cor: PAL[k % PAL.length] })), ALUNOS.length, 'alunos')}${legenda(fases.map(([r, v], k) => ({ r, v, cor: PAL[k % PAL.length] })))}</div></div>
    <div class="g2"><div class="cx rv"><h3>Estados com mais alunos</h3>${barras(est.map(([r, v], k) => ({ r, v, t: v, cls: CORES[k % 4] })))}</div>
      <div class="cx rv d1"><h3>Questões que mais derrubam <small>mín. 3 respostas</small></h3>${dificeis.length ? `<div class="chart">${dificeis.map((x, k) => `<div class="br c${(k % 4) + 1}"><div class="nm"><span>${esc(x.q.area)} · ${esc(x.q.tema)}</span><small>${pct(x.ac, x.n)}% de acerto</small></div><div class="b"><i style="width:${pct(x.ac, x.n)}%"></i></div></div>`).join('')}</div>` : '<p class="status">Ainda poucas respostas para comparar.</p>'}</div></div>
    ${admJogos()}<div class="cx rv" style="margin-top:18px"><h3>Destaques <small>mais pontos</small></h3><div class="itens-adm">${top.map((a, k) => `<div class="ia"><span class="av">${k + 1}º</span><div><b>${esc(a.nome)}</b><small>${esc(a.estado || '')} · ${esc(FASES[a.fase] || '')} · nível ${nivelDe(a.xp || 0).n}</small></div><b>${a.xp || 0} pts</b></div>`).join('')}</div></div>`}`;
}

function admAlunos() {
  const l = alunosFiltrados(), f = filAl, ests = [...new Set(ALUNOS.map(a => a.estado).filter(Boolean))].sort();
  const th = (k, t) => `<th data-ord="${k}">${t}${ordAl[0] === k ? (ordAl[1] > 0 ? ' ↑' : ' ↓') : ''}</th>`;
  const todosSel = l.length && l.every(a => selAl.has(a.id));
  return `<div class="barra-f">
      <input id="fBusca" type="search" placeholder="Buscar por nome, e-mail, WhatsApp…" value="${esc(f.busca)}" aria-label="Buscar aluno">
      <select data-fil="estado" aria-label="Estado"><option value="">Todos os estados</option>${ests.map(u => `<option ${u === f.estado ? 'selected' : ''}>${u}</option>`).join('')}</select>
      <select data-fil="materia" aria-label="Matéria"><option value="">Todas as matérias</option>${MATERIAS.map(m => `<option ${m === f.materia ? 'selected' : ''}>${m}</option>`).join('')}</select>
      <select data-fil="fase" aria-label="Etapa"><option value="">Todas as etapas</option>${Object.entries(FASES).map(([k, v]) => `<option value="${k}" ${k === f.fase ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <select data-fil="periodo" aria-label="Período do cadastro"><option value="">Desde o início</option>${Object.entries(PERIODOS).map(([k, v]) => `<option value="${k}" ${k === f.periodo ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <button class="btn ghost sm" id="limpaF">${ic('x')}Limpar</button></div>
    <div class="acoes-t"><span class="info">${l.length} de ${ALUNOS.length} ${ALUNOS.length === 1 ? 'aluno' : 'alunos'}${selAl.size ? ` · <b>${selAl.size} selecionado${selAl.size > 1 ? 's' : ''}</b>` : ''}</span>
      <div class="acoes" style="margin:0">${selAl.size ? `<button class="btn ghost sm" id="remSel">${ic('lixo')}Remover selecionados</button>` : ''}<button class="btn out sm" id="expCsv">${ic('baixar')}Exportar ${selAl.size ? 'selecionados' : 'lista filtrada'} (CSV)</button><button class="btn sm" id="novoAl">${ic('mais')}Adicionar aluno</button></div></div>
    ${l.length ? `<div class="tabela"><table><thead><tr><th style="width:36px"><input type="checkbox" id="selTodos" ${todosSel ? 'checked' : ''} aria-label="Selecionar todos"></th>${th('nome', 'Aluno')}<th>Contato</th>${th('estado', 'UF')}<th>Matéria</th><th>Etapa</th>${th('xp', 'Pontos')}${th('resp', 'Respostas')}${th('acerto', 'Acerto')}${th('criado', 'Cadastro')}<th></th></tr></thead><tbody>
      ${l.map(a => { const s = statsDe(a); return `<tr><td><input type="checkbox" data-sel="${esc(a.id)}" ${selAl.has(a.id) ? 'checked' : ''} aria-label="Selecionar ${esc(a.nome)}"></td>
        <td><div style="display:flex;gap:10px;align-items:center"><span class="av">${esc(iniciais(a.nome))}</span><span class="nm"><b>${esc(a.nome)}</b><small>${a.origem === 'painel' ? 'adicionado no painel' : 'nível ' + nivelDe(a.xp || 0).n}</small></span></div></td>
        <td><small style="display:block">${esc(a.email || '')}</small><small style="color:var(--mute)">${esc(a.whats || '')}</small></td><td>${esc(a.estado || '')}</td><td>${esc(a.materia || '')}</td><td>${esc(FASES[a.fase] || '')}</td><td><b>${a.xp || 0}</b></td><td>${s.n}</td>
        <td><span class="pct"><i><u style="width:${s.pc}%"></u></i>${s.n ? s.pc + '%' : '–'}</span></td><td>${a.criado ? dataBR(a.criado) : ''}</td>
        <td><div style="display:flex;gap:6px"><button class="icon" data-ver="${esc(a.id)}" aria-label="Ver ${esc(a.nome)}" title="Ver detalhes">${ic('olho')}</button>${whatsLink(a.whats) ? `<a class="icon" href="${whatsLink(a.whats)}" target="_blank" rel="noopener" aria-label="WhatsApp" title="Abrir no WhatsApp">${ic('whats')}</a>` : ''}<button class="icon" data-rem="${esc(a.id)}" aria-label="Remover ${esc(a.nome)}" title="Remover">${ic('lixo')}</button></div></td></tr>`; }).join('')}</tbody></table></div>`
      : `<div class="cx">${ALUNOS.length ? vazioA('Nenhum aluno com esses filtros', 'Mude os filtros ou clique em Limpar.') : vazioA('Nenhum aluno ainda', 'Os cadastros da área do aluno aparecem aqui. Clique em Adicionar aluno para incluir alguém à mão.')}</div>`}`;
}
const whatsLink = w => { const d = String(w || '').replace(/\D/g, ''); return d.length >= 10 ? `https://wa.me/55${d}` : ''; };

function detalheAluno(id) {
  const a = ALUNOS.find(x => x.id === id); if (!a) return;
  const s = statsDe(a), nv = nivelDe(a.xp || 0), areas = [...new Set(todasQ().map(q => q.area))];
  const porArea = areas.map((ar, k) => { const r = todasQ().filter(q => q.area === ar).map(q => a.resp?.[q.id]).filter(Boolean); return { r: ar, v: r.length ? pct(r.filter(x => x.ok).length, r.length) : 0, t: r.length ? `${pct(r.filter(x => x.ok).length, r.length)}% · ${r.length}` : '–', cls: CORES[k % 4] }; });
  const g = document.createElement('div'); g.className = 'gaveta-d'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true');
  g.innerHTML = `<div class="in"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><div style="display:flex;gap:14px;align-items:center"><span class="av" style="width:54px;height:54px;font-size:18px">${esc(iniciais(a.nome))}</span><div><h3 style="font-size:22px">${esc(a.nome)}</h3><small style="color:var(--mute)">Nível ${nv.n} · ${nv.nome} · ${a.xp || 0} pontos</small></div></div><button class="icon fecha" aria-label="Fechar">${ic('x')}</button></div>
    <dl class="dl" style="margin-top:22px"><dt>E-mail</dt><dd>${esc(a.email || '–')}</dd><dt>WhatsApp</dt><dd>${esc(a.whats || '–')}</dd><dt>Estado</dt><dd>${esc(a.estado || '–')}</dd><dt>Matéria</dt><dd>${esc(a.materia || '–')}</dd><dt>Etapa</dt><dd>${esc(FASES[a.fase] || '–')}</dd><dt>Cadastro</dt><dd>${a.criado ? dataBR(a.criado) : '–'}</dd><dt>Último acesso</dt><dd>${a.ultimo ? dataBR(a.ultimo) : '–'}</dd><dt>Respostas</dt><dd>${s.n} (${s.pc}% de acerto)</dd><dt>Dias seguidos</dt><dd>${sequencia(a.dias)}</dd><dt>Selos</dt><dd>${SELOS.filter(x => x[2](a)).map(x => x[0]).join(', ') || '–'}</dd></dl>
    <h4 style="margin:24px 0 12px;font:600 13px Inter Tight;letter-spacing:.14em;text-transform:uppercase;color:var(--wine)">Acerto por tema</h4>${barras(porArea, { max: 100 })}
    <h4 style="margin:24px 0 12px;font:600 13px Inter Tight;letter-spacing:.14em;text-transform:uppercase;color:var(--wine)">Editar</h4>
    <form id="fEdA" style="display:grid;gap:10px"><div class="grid2"><div class="campo"><label for="eUF">Estado</label><select id="eUF">${UFS.map(u => `<option ${u === a.estado ? 'selected' : ''}>${u}</option>`).join('')}</select></div><div class="campo"><label for="eFase">Etapa</label><select id="eFase">${Object.entries(FASES).map(([k, v]) => `<option value="${k}" ${k === a.fase ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>
      <div class="campo"><label for="eNota">Anotação (só você vê)</label><textarea id="eNota" maxlength="500">${esc(a.nota || '')}</textarea></div><button class="btn sm">${ic('check')}Salvar</button></form>
    <div class="acoes">${whatsLink(a.whats) ? `<a class="btn out sm" href="${whatsLink(a.whats)}" target="_blank" rel="noopener">${ic('whats')}WhatsApp</a>` : ''}${a.email ? `<a class="btn out sm" href="mailto:${esc(a.email)}">${ic('mail')}E-mail</a>` : ''}</div></div>`;
  const fecha = () => { g.remove(); document.removeEventListener('keydown', esc_); render(false); };
  const esc_ = e => { if (e.key === 'Escape') fecha(); };
  g.onclick = e => { if (e.target === g || e.target.closest('.fecha')) fecha(); };
  document.addEventListener('keydown', esc_); document.body.append(g);
  g.querySelector('#fEdA').onsubmit = async e => { e.preventDefault(); try { await DB.collection('alunos').doc(id).update({ estado: $('#eUF').value, fase: $('#eFase').value, nota: $('#eNota').value.trim() }); toast(`${ic('check')} Dados de <b>${esc(a.nome)}</b> salvos`); } catch { toast('Não consegui salvar agora.'); } };
}

function modalNovoAluno() {
  const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = `<form class="mcx" id="fNovo"><button type="button" class="x" aria-label="Fechar">${ic('x')}</button><h2 style="margin-top:0">Adicionar aluno</h2><p class="lede">Para incluir quem se inscreveu por outro canal (WhatsApp, evento, aula ao vivo).</p>
    <div style="display:grid;gap:12px;margin-top:18px"><div class="campo"><label for="nNome">Nome completo</label><input id="nNome" required maxlength="80"></div>
    <div class="grid2"><div class="campo"><label for="nUF">Estado</label><select id="nUF"><option value="">Escolha</option>${UFS.map(u => `<option>${u}</option>`).join('')}</select></div><div class="campo"><label for="nFase">Etapa</label><select id="nFase">${Object.entries(FASES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div></div>
    <div class="campo"><label for="nMat">Matéria</label><select id="nMat">${MATERIAS.map(x => `<option>${x}</option>`).join('')}</select></div>
    <div class="grid2"><div class="campo"><label for="nWhats">WhatsApp</label><input id="nWhats" inputmode="tel" maxlength="16"></div><div class="campo"><label for="nMail">E-mail</label><input id="nMail" type="email" maxlength="90"></div></div>
    <p class="erro-f" id="nErro" role="alert"></p><button class="btn">${ic('mais')}Adicionar</button></div></form>`;
  const fecha = () => m.remove();
  m.onclick = e => { if (e.target === m || e.target.closest('.x')) fecha(); };
  document.body.append(m); $('#nNome').focus();
  $('#nWhats').oninput = e => e.target.value = mascaraWhats(e.target.value);
  $('#fNovo').onsubmit = async e => { e.preventDefault(); const nome = $('#nNome').value.trim(); if (nome.length < 3) { $('#nErro').textContent = 'Escreva o nome completo.'; return; }
    const id = 'adm_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    try { await DB.collection('alunos').doc(id).set({ nome, estado: $('#nUF').value, fase: $('#nFase').value, materia: $('#nMat').value, whats: $('#nWhats').value.trim(), email: $('#nMail').value.trim(), criado: Date.now(), xp: 0, resp: {}, desafios: {}, dias: [], origem: 'painel' });
      fecha(); toast(`${ic('check')} <b>${esc(nome)}</b> adicionado`); } catch { $('#nErro').textContent = 'Não consegui salvar agora. Tente de novo.'; } };
}

async function exportaCSV() {
  const l = selAl.size ? ALUNOS.filter(a => selAl.has(a.id)) : alunosFiltrados();
  if (!l.length) { toast('Nenhum aluno para exportar.'); return; }
  const cel = v => { let s = String(v ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const cab = ['Nome', 'E-mail', 'WhatsApp', 'Estado', 'Matéria', 'Etapa', 'Pontos', 'Nível', 'Respostas', 'Acerto (%)', 'Desafios feitos', 'Cadastro', 'Último acesso', 'Origem', 'Anotação'];
  const linhas = l.map(a => { const s = statsDe(a); return [a.nome, a.email, a.whats, a.estado, a.materia, FASES[a.fase] || '', a.xp || 0, nivelDe(a.xp || 0).n, s.n, s.pc, Object.keys(a.desafios || {}).length, a.criado ? dataBR(a.criado) : '', a.ultimo ? dataBR(a.ultimo) : '', a.origem === 'painel' ? 'Painel' : 'Site', a.nota || ''].map(cel).join(';'); });
  const csv = '\ufeff' + [cab.join(';'), ...linhas].join('\r\n');
  const nome = `alunos-eduarda-${hojeISO()}.csv`;
  try { const dl = await window.claude?.use?.('downloads'); if (dl) { await dl.save({ filename: nome, data: new Blob([csv], { type: 'text/csv;charset=utf-8' }) }); toast(`${ic('baixar')} Lista com <b>${l.length}</b> ${l.length === 1 ? 'aluno' : 'alunos'} exportada`); return; } } catch (e) { if (e?.code === 'declined') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

function admConteudo() {
  const qs = daArea('questao'), mats = daArea('material'), aulas = daArea('aula');
  const item = (x, sub) => `<div class="ia"><div><b>${esc(x.titulo || x.enunciado?.slice(0, 90) + '…')}</b><small>${sub}</small></div><button class="icon" data-delarea="${esc(x.id)}" aria-label="Apagar">${ic('lixo')}</button></div>`;
  return `<div class="g2" style="margin-top:0"><form class="cx" id="fQ"><h3>Nova questão autoral <small>aparece nos desafios</small></h3><div style="display:grid;gap:10px">
      <div class="grid2"><div class="campo"><label for="qDes">Desafio</label><input id="qDes" list="lDes" required placeholder="Ex.: Desafio da semana 1" maxlength="60"><datalist id="lDes">${[...new Set(qs.map(q => q.desafio))].map(d => `<option value="${esc(d)}">`).join('')}</datalist></div>
        <div class="campo"><label for="qArea">Tema</label><select id="qArea">${[...new Set(QUESTOES.map(q => q.area))].map(a => `<option>${a}</option>`).join('')}</select></div></div>
      <div class="campo"><label for="qTema">Assunto</label><input id="qTema" placeholder="Ex.: Usucapião especial urbana" maxlength="60"></div>
      <div class="campo"><label for="qEnun">Enunciado</label><textarea id="qEnun" required maxlength="1500"></textarea></div>
      ${[0, 1, 2, 3].map(k => `<div class="campo"><label for="qA${k}">Alternativa ${'ABCD'[k]}</label><input id="qA${k}" required maxlength="400"></div>`).join('')}
      <div class="campo"><label for="qR">Gabarito</label><select id="qR">${[0, 1, 2, 3].map(k => `<option value="${k}">Letra ${'ABCD'[k]}</option>`).join('')}</select></div>
      <div class="campo"><label for="qCom">Comentário (aparece depois da resposta)</label><textarea id="qCom" required maxlength="1500"></textarea></div>
      <button class="btn sm">${ic('mais')}Publicar questão</button></div></form>
    <div><form class="cx" id="fM"><h3>Material de apoio <small>link do Drive, PDF etc.</small></h3><div style="display:grid;gap:10px"><div class="campo"><label for="mTit">Título</label><input id="mTit" required maxlength="80"></div><div class="campo"><label for="mDesc">Descrição</label><input id="mDesc" maxlength="120"></div><div class="campo"><label for="mLink">Link (https://…)</label><input id="mLink" type="url" required></div><button class="btn sm">${ic('mais')}Publicar material</button></div></form>
      <form class="cx" id="fAu" style="margin-top:18px"><h3>Aula extra <small>YouTube ou outro link</small></h3><div style="display:grid;gap:10px"><div class="campo"><label for="auTit">Título</label><input id="auTit" required maxlength="80"></div><div class="campo"><label for="auDesc">Descrição</label><input id="auDesc" maxlength="120"></div><div class="campo"><label for="auLink">Link (https://…)</label><input id="auLink" type="url" required></div><button class="btn sm">${ic('mais')}Publicar aula</button></div></form></div></div>
    <div class="g2"><div class="cx"><h3>Questões autorais <small>${qs.length}</small></h3><div class="itens-adm">${qs.map(q => item(q, `${esc(q.desafio)} · ${esc(q.area)} · letra ${'ABCD'[q.r]}`)).join('') || '<p class="status">Nenhuma ainda. As 30 questões do PDF já estão nos desafios.</p>'}</div></div>
      <div class="cx"><h3>Materiais e aulas <small>${mats.length + aulas.length}</small></h3><div class="itens-adm">${[...mats.map(x => item(x, 'Material · ' + esc(x.link))), ...aulas.map(x => item(x, 'Aula · ' + esc(x.link)))].join('') || '<p class="status">Nada publicado ainda.</p>'}</div></div></div>`;
}

function admDepo() {
  const pub = daArea('depoimento');
  return `<div class="g2" style="margin-top:0"><div class="cx"><h3>Recebidos dos alunos <small>${ENVIOS.length}</small></h3><div class="itens-adm">${ENVIOS.sort((a, b) => (b.criado || 0) - (a.criado || 0)).map(e => `<div class="ia"><div><b>${esc(e.nome)}${e.estado ? ', ' + esc(e.estado) : ''}</b><small>${esc(e.detalhe || '')} · ${e.criado ? dataBR(e.criado) : ''}</small><p style="margin-top:6px">${esc(e.texto)}</p></div><div style="display:grid;gap:6px"><button class="btn sm" data-aprova="${esc(e.id)}">${ic('check')}Publicar</button><button class="btn ghost sm" data-descarta="${esc(e.id)}">Descartar</button></div></div>`).join('') || '<p class="status">Nenhum depoimento recebido ainda. Os alunos enviam pela área do aluno, em Meu perfil.</p>'}</div></div>
    <div><form class="cx" id="fDp"><h3>Adicionar depoimento</h3><div style="display:grid;gap:10px"><div class="grid2"><div class="campo"><label for="dpNome">Nome</label><input id="dpNome" required maxlength="40"></div><div class="campo"><label for="dpDet">Detalhe</label><input id="dpDet" maxlength="80" placeholder="Aprovada no 46º exame"></div></div><div class="campo"><label for="dpTxt">Depoimento</label><textarea id="dpTxt" required maxlength="600"></textarea></div><button class="btn sm">${ic('mais')}Publicar</button></div></form>
      <div class="cx" style="margin-top:18px"><h3>Publicados no site <small>${pub.length + DEP_FIXO.length}</small></h3><div class="itens-adm">${DEP_FIXO.map(d => `<div class="ia"><div><b>${esc(d.nome)}</b><small>${esc(d.detalhe)} · fixo no site</small></div></div>`).join('')}${pub.map(d => `<div class="ia"><div><b>${esc(d.nome)}</b><small>${esc(d.detalhe || '')}</small></div><button class="icon" data-delarea="${esc(d.id)}" aria-label="Apagar">${ic('lixo')}</button></div>`).join('')}</div></div></div></div>`;
}

function admAgenda() {
  const hoje = hojeISO(), sub = store.get('ec-adm-ag', 'prazos');
  const abertos = prazos.filter(p => !p.feito).sort((a, b) => a.data.localeCompare(b.data));
  const linhaPrazo = p => `<div class="row ${p.feito ? 'done' : ''}">${dt(p.data)}<div><div class="t">${esc(p.titulo)}</div><div class="m"><span class="tag ${!p.feito && diasAte(p.data) <= 2 ? 'urg' : ''}">${esc(p.tipo)}</span> ${quando(p.data)}</div></div>
    <div style="display:flex;gap:6px"><button class="icon" data-feito="${esc(p.id)}" aria-label="${p.feito ? 'Reabrir' : 'Concluir'}">${p.feito ? '↺' : '✓'}</button><button class="icon" data-apaga="${esc(p.id)}" aria-label="Apagar">×</button></div></div>`;
  const subs = [['prazos', 'Datas e prazos'], ['producao', 'Produção de conteúdo'], ['calendario', 'Calendário']];
  let corpo;
  if (sub === 'prazos') corpo = `<form class="add" id="fPrazo"><input id="pTit" placeholder="O que é (ex.: contestação, processo de João)" required><input id="pData" type="date" required value="${hoje}"><select id="pTipo">${TIPOS.map(t => `<option>${t}</option>`).join('')}</select><button class="btn">Adicionar</button></form>
      <div class="panel">${[...abertos, ...prazos.filter(p => p.feito).sort((a, b) => b.data.localeCompare(a.data))].map(linhaPrazo).join('') || vazioA('Sem datas cadastradas', 'Adicione o primeiro prazo acima. Ele aparece também no calendário.')}</div>`;
  else if (sub === 'producao') corpo = `<form class="add" id="fCont"><input id="cTit" placeholder="Tema do conteúdo (ex.: regime de bens)" required><input id="cData" type="date" value="${hoje}"><select id="cFmt">${FORMATOS.map(t => `<option>${t}</option>`).join('')}</select><button class="btn">Anotar</button></form>
      <div class="board">${ETAPAS.map((e, i) => { const cs = conteudos.filter(c => c.etapa === i); return `<div class="colu"><h4>${e} <span>${cs.length}</span></h4>${cs.map(c => `<div class="kc"><b>${esc(c.titulo)}</b><small>${esc(c.formato)}${c.data ? ' · ' + parse(c.data).getDate() + ' ' + MES[parse(c.data).getMonth()] : ''}</small>
        <div class="mv">${i > 0 ? `<button data-mv="${esc(c.id)}" data-d="-1" aria-label="Voltar etapa">←</button>` : ''}${i < 4 ? `<button data-mv="${esc(c.id)}" data-d="1" aria-label="Avançar etapa">→</button>` : ''}<button data-apc="${esc(c.id)}" aria-label="Apagar">×</button></div></div>`).join('')}</div>`; }).join('')}</div>`;
  else { const base = mesVis || new Date(), y = base.getFullYear(), m = base.getMonth(), ini = new Date(y, m, 1), off = (ini.getDay() + 6) % 7, dias = [];
    for (let k = 0; k < 42; k++) dias.push(new Date(y, m, 1 - off + k));
    corpo = `<div class="sec-h"><h2>${MESL[m]} de ${y}</h2><div class="calnav"><button class="icon" id="mAnt" aria-label="Mês anterior">←</button><button class="btn ghost" id="mHoje" style="padding:8px 16px">Hoje</button><button class="icon" id="mProx" aria-label="Próximo mês">→</button></div></div>
      <div class="cal">${['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map(h => `<div class="h">${h}</div>`).join('')}${dias.map(d => { const s = isoDe(d), ps = prazos.filter(p => p.data === s), cs = conteudos.filter(c => c.data === s);
        return `<div class="dia ${d.getMonth() !== m ? 'fora' : ''} ${s === hoje ? 'hoje' : ''}"><b>${d.getDate()}</b>${ps.map(p => `<span class="ev" title="${esc(p.titulo)}">${esc(p.titulo)}</span>`).join('')}${cs.map(c => `<span class="ev c" title="${esc(c.titulo)}">${esc(c.formato)}: ${esc(c.titulo)}</span>`).join('')}</div>`; }).join('')}</div>
      <p class="status" style="margin-top:12px">Rosé escuro: prazos e compromissos. Rosé claro: conteúdos com data prevista.</p>`; }
  return `<div class="filtros" style="justify-content:flex-start;margin-bottom:18px">${subs.map(([k, t]) => `<button data-agsub="${k}" class="${sub === k ? 'on' : ''}">${t}</button>`).join('')}</div>${corpo}`;
}

function admSite() {
  const lk = CONFIG.links || {};
  return `<div class="cx" style="margin-top:0"><h3>Símbolo da marca <small>muda na hora para todos os visitantes</small></h3><div class="simbs">${SIMBOLOS.map((s, k) => `<button data-simb="${k}" class="${k === SIMB_ATUAL ? 'on' : ''}">${simbolo('var(--ink)', 'var(--queimado)', k)}${esc(s.nome)}</button>`).join('')}</div></div>
    <form class="cx" id="fLinks" style="margin-top:18px"><h3>Links do site <small>deixe em branco para usar o padrão</small></h3><div style="display:grid;gap:10px">
      ${[['vdeCivil', 'VDE Civil (2ª fase)'], ['vde1fase', 'VDE 1ª fase'], ['whats', 'WhatsApp de atendimento (link wa.me)'], ['grupo', 'Grupo de estudos']].map(([k, t]) => `<div class="campo"><label for="lk_${k}">${t}</label><input id="lk_${k}" data-lk="${k}" type="url" placeholder="https://" value="${esc(lk[k] || '')}"></div>`).join('')}
      <button class="btn sm">${ic('check')}Salvar links</button></div></form>
    <div class="cx" style="margin-top:18px"><h3>Boas-vindas</h3><p class="status">As perguntas de entrada aparecem uma vez para cada visitante. Para ver de novo neste aparelho:</p><div class="acoes"><button class="btn out sm" id="verOnb">${ic('olho')}Mostrar as perguntas agora</button></div></div>`;
}
const salvaConfig = async patch => { CONFIG = { ...CONFIG, ...patch }; try { await DB.collection('area').doc('config').set({ tipo: 'config', simbolo: CONFIG.simbolo ?? 0, links: CONFIG.links || {} }); return true; } catch { toast('Não consegui salvar agora.'); return false; } };

function ligaAdmin() {
  $$('[data-admlocal]').forEach(b => b.onclick = async () => { store.set('ec-adm-local', true); const s = await MEMDB.collection('alunos').doc('exemplo-1').get(); if (!s.exists && !store.get('ec-ex-apagados', false)) semearExemplos(); admAcesso = 'carregando'; admOuvindo = false; render(true); });
  $$('[data-apaga-ex]').forEach(b => b.onclick = () => { MEMDB.apagarExemplos('alunos'); store.set('ec-ex-apagados', true); toast('Exemplos apagados'); });
  $$('[data-semeia]').forEach(b => b.onclick = () => { store.set('ec-ex-apagados', false); semearExemplos(); toast('Exemplos carregados'); });
  $$('[data-sai-local]').forEach(b => b.onclick = () => { store.set('ec-adm-local', false); location.hash = '#/'; location.reload(); });
  $$('[data-adm]').forEach(b => b.onclick = () => { admAba = b.dataset.adm; store.set('ec-adm-aba', admAba); render(true); });
  // alunos
  const bu = $('#fBusca'); if (bu) bu.oninput = () => { filAl.busca = bu.value; const p = bu.selectionStart; render(false); const n = $('#fBusca'); n.focus(); n.setSelectionRange(p, p); };
  $$('[data-fil]').forEach(s => s.onchange = () => { filAl[s.dataset.fil] = s.value; render(false); });
  const lf = $('#limpaF'); if (lf) lf.onclick = () => { filAl = { busca: '', estado: '', materia: '', fase: '', periodo: '' }; render(false); };
  $$('[data-ord]').forEach(t => t.onclick = () => { const k = t.dataset.ord; ordAl = [k, ordAl[0] === k ? -ordAl[1] : (k === 'nome' || k === 'estado' ? 1 : -1)]; render(false); });
  $$('[data-sel]').forEach(c => c.onchange = () => { c.checked ? selAl.add(c.dataset.sel) : selAl.delete(c.dataset.sel); render(false); });
  const st = $('#selTodos'); if (st) st.onchange = () => { alunosFiltrados().forEach(a => st.checked ? selAl.add(a.id) : selAl.delete(a.id)); render(false); };
  $$('[data-ver]').forEach(b => b.onclick = () => detalheAluno(b.dataset.ver));
  $$('[data-rem]').forEach(b => b.onclick = async () => { const a = ALUNOS.find(x => x.id === b.dataset.rem); if (!a || !confirm(`Remover ${a.nome}? Os dados e o progresso dessa pessoa serão apagados.`)) return; try { await DB.collection('alunos').doc(a.id).delete(); selAl.delete(a.id); toast(`${ic('lixo')} ${esc(a.nome)} removido`); } catch { toast('Não consegui remover agora.'); } });
  const rs = $('#remSel'); if (rs) rs.onclick = async () => { const n = selAl.size; if (!confirm(`Remover ${n} ${n === 1 ? 'aluno' : 'alunos'}? Os dados e o progresso serão apagados.`)) return; for (const id of [...selAl]) { try { await DB.collection('alunos').doc(id).delete(); selAl.delete(id); } catch {} } toast(`${ic('lixo')} ${n} removido${n > 1 ? 's' : ''}`); };
  const ex = $('#expCsv'); if (ex) ex.onclick = exportaCSV;
  const na = $('#novoAl'); if (na) na.onclick = modalNovoAluno;
  // conteúdo
  const add = (doc, f) => DB.collection('area').add({ ...doc, criado: Date.now() }).then(() => { f.reset(); toast(`${ic('check')} Publicado na área do aluno`); }).catch(() => toast('Não consegui publicar agora.'));
  const fq = $('#fQ'); if (fq) fq.onsubmit = e => { e.preventDefault(); add({ tipo: 'questao', desafio: $('#qDes').value.trim(), area: $('#qArea').value, tema: $('#qTema').value.trim() || $('#qArea').value, enunciado: $('#qEnun').value.trim(), comando: '', alt: [0, 1, 2, 3].map(k => $('#qA' + k).value.trim()), r: +$('#qR').value, coment: $('#qCom').value.trim() }, fq); };
  const fm = $('#fM'); if (fm) fm.onsubmit = e => { e.preventDefault(); if (!urlOk($('#mLink').value)) { toast('O link precisa começar com https://'); return; } add({ tipo: 'material', titulo: $('#mTit').value.trim(), desc: $('#mDesc').value.trim(), link: $('#mLink').value.trim() }, fm); };
  const fa = $('#fAu'); if (fa) fa.onsubmit = e => { e.preventDefault(); if (!urlOk($('#auLink').value)) { toast('O link precisa começar com https://'); return; } add({ tipo: 'aula', titulo: $('#auTit').value.trim(), desc: $('#auDesc').value.trim(), link: $('#auLink').value.trim() }, fa); };
  $$('[data-delarea]').forEach(b => b.onclick = () => { if (confirm('Apagar este item do site?')) DB.collection('area').doc(b.dataset.delarea).delete().catch(() => toast('Não consegui apagar.')); });
  // depoimentos
  $$('[data-aprova]').forEach(b => b.onclick = async () => { const e = ENVIOS.find(x => x.id === b.dataset.aprova); try { await DB.collection('area').add({ tipo: 'depoimento', nome: e.nome, detalhe: e.detalhe || (e.estado ? 'Aluna(o) · ' + e.estado : ''), texto: e.texto, criado: Date.now() }); await DB.collection('envios').doc(e.id).delete(); toast(`${ic('coracao')} Depoimento publicado`); } catch { toast('Não consegui publicar agora.'); } });
  $$('[data-descarta]').forEach(b => b.onclick = () => { if (confirm('Descartar este depoimento?')) DB.collection('envios').doc(b.dataset.descarta).delete(); });
  const fdp = $('#fDp'); if (fdp) fdp.onsubmit = e => { e.preventDefault(); add({ tipo: 'depoimento', nome: $('#dpNome').value.trim(), detalhe: $('#dpDet').value.trim(), texto: $('#dpTxt').value.trim() }, fdp); };
  // agenda
  $$('[data-agsub]').forEach(b => b.onclick = () => { store.set('ec-adm-ag', b.dataset.agsub); render(false); });
  const fp = $('#fPrazo'); if (fp) fp.onsubmit = e => { e.preventDefault(); DB.collection('prazos').add({ titulo: $('#pTit').value.trim(), data: $('#pData').value, tipo: $('#pTipo').value, feito: false, criado: Date.now() }); };
  const fc = $('#fCont'); if (fc) fc.onsubmit = e => { e.preventDefault(); DB.collection('conteudos').add({ titulo: $('#cTit').value.trim(), data: $('#cData').value, formato: $('#cFmt').value, etapa: 0, criado: Date.now() }); };
  $$('[data-feito]').forEach(b => b.onclick = () => { const p = prazos.find(x => x.id === b.dataset.feito); DB.collection('prazos').doc(p.id).update({ feito: !p.feito }); });
  $$('[data-apaga]').forEach(b => b.onclick = () => DB.collection('prazos').doc(b.dataset.apaga).delete());
  $$('[data-apc]').forEach(b => b.onclick = () => DB.collection('conteudos').doc(b.dataset.apc).delete());
  $$('[data-mv]').forEach(b => b.onclick = () => { const c = conteudos.find(x => x.id === b.dataset.mv); DB.collection('conteudos').doc(c.id).update({ etapa: c.etapa + Number(b.dataset.d) }); });
  const nav = k => { const b = mesVis || new Date(); mesVis = k === 0 ? null : new Date(b.getFullYear(), b.getMonth() + k, 1); render(false); };
  if ($('#mAnt')) { $('#mAnt').onclick = () => nav(-1); $('#mProx').onclick = () => nav(1); $('#mHoje').onclick = () => nav(0); }
  // site
  $$('[data-simb]').forEach(b => b.onclick = async () => { const k = +b.dataset.simb; SIMB_ATUAL = k; store.set('ec-simb', k); topo(); if (await salvaConfig({ simbolo: k })) toast(`${ic('check')} Símbolo <b>${esc(SIMBOLOS[k].nome)}</b> aplicado`); render(false); });
  const fl = $('#fLinks'); if (fl) fl.onsubmit = async e => { e.preventDefault(); const links = {}; let ruim = false; $$('[data-lk]').forEach(i => { const v = i.value.trim(); if (v && !urlOk(v)) ruim = true; else if (v) links[i.dataset.lk] = v; }); if (ruim) { toast('Os links precisam começar com https://'); return; } if (await salvaConfig({ links })) toast(`${ic('check')} Links salvos`); };
  const vo = $('#verOnb'); if (vo) vo.onclick = () => boasVindas(true);
}

// jogos: acerto por modo, peças e mitos que mais derrubam, missões e recordes
function admJogos() {
  const qs = todasQ(), porId = Object.fromEntries(qs.map(q => [q.id, q])), modo = q => q.tipo === 'peca' ? 'Qual é a peça?' : ehMito(q) ? 'Mito ou verdade' : 'Questões FGV';
  const m = {}, porQ = {}; let misHoje = 0, misTot = 0;
  ALUNOS.forEach(a => { Object.entries(a.resp || {}).forEach(([id, r]) => { const q = porId[id]; if (!q) return; const k = modo(q); m[k] = m[k] || { n: 0, ac: 0 }; m[k].n++; if (r.ok) m[k].ac++;
      if (q.tipo) { porQ[id] = porQ[id] || { n: 0, ac: 0 }; porQ[id].n++; if (r.ok) porQ[id].ac++; } });
    const ms = Object.keys(a.missoes || {}); misTot += ms.length; if (a.missoes?.[hojeISO()]) misHoje++; });
  const modos = ['Questões FGV', 'Qual é a peça?', 'Mito ou verdade'].map(k => ({ k, ...(m[k] || { n: 0, ac: 0 }) }));
  const derruba = Object.entries(porQ).filter(([, v]) => v.n >= 2).map(([id, v]) => ({ q: porId[id], ...v })).sort((a, b) => a.ac / a.n - b.ac / b.n).slice(0, 4);
  const rel = [...ALUNOS].filter(a => a.relampago).sort((a, b) => b.relampago - a.relampago).slice(0, 3);
  if (!ALUNOS.length) return '';
  return `<div class="cx rv" style="margin-top:18px"><h3>Jogos <small>como a turma está indo em cada modo</small></h3>
    <div class="jg-modos">${modos.map(x => `<div class="jg"><small>${x.k}</small><b>${x.n ? pct(x.ac, x.n) : 0}%</b><span>de acerto · ${x.n} respostas</span><div class="bar"><i style="width:${x.n ? pct(x.ac, x.n) : 0}%"></i></div></div>`).join('')}
      <div class="jg"><small>Missão do dia</small><b>${misHoje}</b><span>cumpriram hoje · ${misTot} no total</span></div></div>
    <div class="jg-2"><div><h4>Casos e frases que mais derrubam</h4>${derruba.length ? derruba.map(x => `<div class="ia"><span class="av">${pct(x.ac, x.n)}%</span><div><b>${esc(x.q.desafio || '')}</b><small>${esc(String(x.q.enunciado || '').replace(/\*\*/g, '').slice(0, 110))}…</small></div></div>`).join('') : '<p class="status">Ainda poucas respostas.</p>'}</div>
      <div><h4>Recordes do Relâmpago</h4>${rel.length ? rel.map((a, k) => `<div class="ia"><span class="av">${k + 1}º</span><div><b>${esc(a.nome)}</b><small>maior combo ${a.maiorCombo || 0}</small></div><b>${a.relampago}</b></div>`).join('') : '<p class="status">Ninguém jogou ainda.</p>'}</div></div></div>`;
}
