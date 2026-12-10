import { html, useState, useEffect, useMemo } from '../vendor/preact-htm.mjs';
import { sb, mensagemErro, TIPOS, SUBTIPOS, TIPOS_SOLTOS, MODOS, NIVEIS, LETRAS, dividir, juntar, gerarCodigo, fmt, fmtTempo, textoGabarito, valorInicial, niveisDe, aplicarNivel, nomeNivel, embaralhar, semAcento } from './core.js';
import { montarPeca, montarQuestao, TEMPO_NIVEL } from './pecas.js';
import { Icone, Marca, Responder, Toast, useToast } from './ui.js';
import { useSessao, Login, useSalaProf, urlEntrada, rotuloFase, rotuloNivel } from './prof.js';

export const PECAS = ['Mandado de Segurança Individual', 'Mandado de Segurança Coletivo', 'Habeas Corpus', 'Habeas Data', 'Mandado de Injunção', 'Ação Popular', 'Ação Civil Pública', 'ADI', 'ADC', 'ADPF', 'ADO', 'Reclamação Constitucional', 'Recurso Extraordinário', 'Recurso Ordinário Constitucional', 'Agravo de Instrumento', 'Apelação'];

export function novoRascunho(tipo, modo) {
  switch (tipo) {
    case 'ce': return { afirmacao: '', certo: true, comentario: '' };
    case 'multipla': return { enunciado: '', alternativas: ['', '', '', ''], correta: 0, comentario: '' };
    case 'multi': return { enunciado: '', opcoes: ['', '', ''], corretas: [], comentario: '' };
    case 'ordenar': return { enunciado: '', itens: ['', '', ''], comentario: '' };
    case 'artigo': return { enunciado: '', dica: '', aceitas: [''], resposta: '', comentario: '' };
    case 'texto': return { enunciado: '', palavras: [''], artigos: [], blocos: false, modelo: '', comentario: '' };
    case 'grifar': return { enunciado: 'Marque no enunciado os fatos e as palavras do comando que decidem a questão.', texto: '', trechos: [''], comentario: '' };
    case 'etapas':
      if (modo === 'peca') return { enunciado: '', comentario: '', etapas: [
        { titulo: 'Qual é a peça cabível?', tipo: 'multipla', enunciado: '', alternativas: PECAS.slice(0, 8), correta: 0, comentario: '' },
        { titulo: 'Para quem a peça é endereçada?', tipo: 'multipla', enunciado: '', alternativas: ['', '', '', ''], correta: 0, comentario: '' },
        { titulo: 'Qual o fundamento do cabimento / legitimidade?', tipo: 'artigo', enunciado: '', dica: '', aceitas: [''], resposta: '', comentario: '' },
        { titulo: 'Quem fica no polo passivo?', tipo: 'multi', enunciado: '', opcoes: ['', '', ''], corretas: [], comentario: '' },
        { titulo: 'Quais teses de mérito entram?', tipo: 'multi', enunciado: '', opcoes: ['', '', '', ''], corretas: [], comentario: '' },
        { titulo: 'Monte a estrutura da peça', tipo: 'ordenar', enunciado: '', itens: ['Endereçamento', 'Qualificação das partes', 'Dos fatos', 'Do cabimento e da legitimidade', 'Do direito', 'Da liminar', 'Dos pedidos', 'Valor da causa', 'Fechamento'], comentario: '' },
        { titulo: 'Quais pedidos não podem faltar?', tipo: 'multi', enunciado: '', opcoes: ['', '', '', ''], corretas: [], comentario: '' },
      ] };
      return { enunciado: '', comentario: '', etapas: [
        { titulo: 'Qual é o problema jurídico (instituto)?', tipo: 'multipla', enunciado: '', alternativas: ['', '', '', ''], correta: 0, comentario: '' },
        { titulo: 'Qual o fundamento? Ache o artigo', tipo: 'artigo', enunciado: '', dica: '', aceitas: [''], resposta: '', comentario: '' },
        { titulo: 'Qual a conclusão?', tipo: 'multipla', enunciado: '', alternativas: ['Sim', 'Não'], correta: 0, comentario: '' },
        { titulo: 'Escreva a tese em uma frase', tipo: 'texto', enunciado: '', palavras: [''], modelo: '', comentario: '' },
      ] };
  }
  return {};
}
const tipoPadrao = (modo) => ({ quiz: 'ce', raciocinio: 'etapas', peca: 'etapas', artigo: 'artigo' }[modo] || 'multipla');
const tempoPadrao = (tipo) => ({ ce: 20, multipla: 30, multi: 45, ordenar: 60, artigo: 90, texto: 120, etapas: 240 }[tipo] || 60);

// ---------- entrada ----------
export function Admin({ rota, ir }) {
  const sessao = useSessao();
  if (sessao.carregando) return html`<div class="entrar-wrap"><div class="pontinhos"><span></span><span></span><span></span></div></div>`;
  if (!sessao.user || !sessao.admin) return html`<${Login} sessao=${sessao} />`;
  const [, , sub, id] = rota;
  return html`
    <div class="admin">
      <header class="topo"><a href="#/admin" class="marca" style="text-decoration:none"><${Marca} titulo="Painel do professor" /></a>
        <div class="acoes"><span class="fraco" style="font-size:13px">${sessao.user.email}</span><button class="btn btn-s btn-peq" onClick=${() => sb.auth.signOut()}><${Icone} n="sair" t="16" /> Sair</button></div></header>
      ${sub === 'aula' ? html`<${EditorAula} id=${id} ir=${ir} />` : sub === 'sala' ? html`<${ControleSala} codigo=${id} ir=${ir} />` : html`<${Painel} ir=${ir} aba=${sub || 'aulas'} />`}
    </div>`;
}

function Painel({ ir, aba }) {
  return html`<div class="admin-corpo">
    <div class="hero"><span class="sobrelinha" style="opacity:.85">Método VDE · aulas interativas</span><h1>Jogos da Ordem</h1>
      <p>Monte desafios, transmita a tela no StreamYard e libere o gabarito para a turma em tempo real.</p></div>
    <div class="abas" style="margin-top:22px">
      ${[['aulas', 'Aulas e treinos'], ['salas', 'Salas e resultados'], ['banco', 'Banco de atividades'], ['alunos', 'Alunos VDE'], ['ajuda', 'Como usar']].map(([k, t]) => html`<button class=${aba === k ? 'on' : ''} onClick=${() => ir(`#/admin/${k}`)}>${t}</button>`)}
    </div>
    ${aba === 'salas' ? html`<${Salas} ir=${ir} />` : aba === 'alunos' ? html`<${Alunos} />` : aba === 'banco' ? html`<${Banco} />` : aba === 'ajuda' ? html`<${Ajuda} />` : html`<${Aulas} ir=${ir} />`}
  </div>`;
}

function Aulas({ ir }) {
  const [aulas, setAulas] = useState(null);
  const [nova, setNova] = useState(false);
  const [iniciar, setIniciar] = useState(null);
  const [montar, setMontar] = useState(false);
  const [toast, mostrar] = useToast();
  const carregar = async () => {
    const { data, error } = await sb.from('aovivo_aulas').select('*, aovivo_perguntas(count)').order('atualizado_em', { ascending: false });
    if (error) mostrar(mensagemErro(error)); setAulas(data || []);
  };
  useEffect(() => { carregar(); }, []);
  const criar = async (modo) => {
    const { data, error } = await sb.from('aovivo_aulas').insert({ titulo: MODOS[modo].nome, modo, permitir_indice: true }).select().single();
    if (error) return mostrar(mensagemErro(error));
    ir(`#/admin/aula/${data.id}`);
  };
  const duplicar = async (a) => {
    const { data: qs } = await sb.from('aovivo_perguntas').select('*').eq('aula_id', a.id).order('ordem');
    const { data: n, error } = await sb.from('aovivo_aulas').insert({ titulo: a.titulo + ' (cópia)', descricao: a.descricao, modo: a.modo, permitir_indice: a.permitir_indice, vinheta: a.vinheta }).select().single();
    if (error) return mostrar(mensagemErro(error));
    if (qs?.length) await sb.from('aovivo_perguntas').insert(qs.map(({ id, aula_id, ...q }) => ({ ...q, aula_id: n.id })));
    mostrar('Aula duplicada'); carregar();
  };
  const excluir = async (a) => { if (!confirm(`Excluir "${a.titulo}"? As salas e resultados dela também somem.`)) return; await sb.from('aovivo_aulas').delete().eq('id', a.id); carregar(); };
  const importar = async () => {
    const txt = prompt('Cole o JSON da aula (exportado pelo painel):'); if (!txt) return;
    try { await importarAula(JSON.parse(txt)); mostrar('Aula importada'); carregar(); } catch (e) { alert('JSON inválido: ' + e.message); }
  };
  return html`
    <div class="linha-flex entre" style="margin-top:24px">
      <h2 style="margin:0">Suas aulas</h2>
      <div class="linha-flex"><button class="btn btn-s" onClick=${importar}>Importar JSON</button><button class="btn btn-s" onClick=${() => setNova(!nova)}><${Icone} n="mais" t="18" /> Aula em branco</button></div>
    </div>
    <div class="treino-atalhos">
      <button class="atalho" onClick=${() => setMontar('peca')}><span class="ic"><${Icone} n="banco" t="26" /></span><div><b>Treino de peças</b><small>Identificar a peça em 3 níveis: simples, mediana ou completa. Você escolhe quantos casos.</small></div><${Icone} n="seta" t="20" /></button>
      <button class="atalho" onClick=${() => setMontar('questao')}><span class="ic"><${Icone} n="marca" t="26" /></span><div><b>Treino de questões</b><small>Questões discursivas da OAB: completa (grifar, índice, construir) ou simplificada (responder).</small></div><${Icone} n="seta" t="20" /></button>
      <button class="atalho" onClick=${() => criar('quiz')}><span class="ic"><${Icone} n="raio" t="26" /></span><div><b>Quiz relâmpago</b><small>Certo ou errado em sequência, tempo curto e bônus por velocidade.</small></div><${Icone} n="seta" t="20" /></button>
    </div>
    ${nova && html`<div class="grade-aulas" style="animation:surge .3s">${Object.entries(MODOS).map(([k, m]) => html`
      <button class="cartao" style="text-align:left;border:2px solid transparent;cursor:pointer" onClick=${() => criar(k)}>
        <span class="chip">${m.nome}</span><p class="suave" style="margin:10px 0 0;font-size:14px">${m.desc}</p></button>`)}</div>`}
    ${!aulas ? html`<div class="vazio"><div class="pontinhos"><span></span><span></span><span></span></div></div>`
      : !aulas.length ? html`<div class="vazio">Nenhuma aula ainda. Clique em <b>Nova aula</b>.</div>`
      : html`<div class="grade-aulas">${aulas.map((a) => html`
        <div class="aula-card" key=${a.id}>
          <div class="capa" data-sigla=${(MODOS[a.modo]?.nome || 'VDE').split(' ')[0].slice(0, 4).toUpperCase()}><span class="chip branco">${MODOS[a.modo]?.nome || a.modo}</span><h3>${a.titulo}</h3></div>
          <div class="corpo">
            <div class="suave" style="font-size:14px">${a.aovivo_perguntas?.[0]?.count || 0} desafios ${a.permitir_indice ? '· índice liberado' : ''}</div>
            ${a.descricao && html`<div class="fraco" style="font-size:13px">${a.descricao}</div>`}
            <div class="acoes">
              <button class="btn btn-p btn-peq" onClick=${() => setIniciar(a)} disabled=${!a.aovivo_perguntas?.[0]?.count}><${Icone} n="play" t="14" /> Iniciar ao vivo</button>
              <button class="btn btn-s btn-peq" onClick=${() => ir(`#/admin/aula/${a.id}`)}><${Icone} n="editar" t="14" /> Editar</button>
              <button class="btn btn-s btn-peq" onClick=${() => duplicar(a)}><${Icone} n="copiar" t="14" /></button>
              <button class="btn btn-perigo btn-peq" onClick=${() => excluir(a)}><${Icone} n="lixo" t="14" /></button>
            </div></div></div>`)}</div>`}
    ${iniciar && html`<${IniciarSala} aula=${iniciar} fechar=${() => setIniciar(null)} ir=${ir} />`}
    ${montar && html`<${MontarTreino} tipo=${montar} fechar=${() => setMontar(false)} pronto=${(a) => { setMontar(false); carregar(); setIniciar(a); }} editar=${(a) => ir(`#/admin/aula/${a.id}`)} />`}
    <${Toast} msg=${toast} />`;
}

// ---------- montar treino a partir do banco ----------
const NOME_TREINO = { peca: 'Treino de peças', questao: 'Treino de questões' };
function MontarTreino({ tipo, fechar, pronto, editar }) {
  const [itens, setItens] = useState(null);
  const [filtro, setFiltro] = useState('');
  const [busca, setBusca] = useState('');
  const [modo, setModo] = useState('sortear');
  const [qtd, setQtd] = useState(tipo === 'peca' ? 5 : 2);
  const [sel, setSel] = useState([]);
  const [indo, setIndo] = useState(false);
  const [titulo, setTitulo] = useState('');
  useEffect(() => { sb.from('aovivo_banco').select('id,tipo,titulo,rotulo,dados').eq('tipo', tipo).order('id').then(({ data, error }) => { if (error) alert(mensagemErro(error)); setItens(data || []); }); }, [tipo]);
  const rotulos = useMemo(() => { const m = new Map(); for (const i of itens || []) m.set(i.rotulo, (m.get(i.rotulo) || 0) + 1); return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])); }, [itens]);
  const lista = useMemo(() => {
    const b = semAcento(busca).trim();
    return (itens || []).filter((i) => (!filtro || (filtro === '__completo' ? i.dados?.completo : i.rotulo === filtro)) && (!b || semAcento(`${i.titulo} ${i.rotulo} ${i.dados?.enunciado || ''}`).includes(b)));
  }, [itens, filtro, busca]);
  const max = Math.min(lista.length, 30);
  const n = modo === 'sortear' ? Math.min(qtd, max) : sel.length;
  const alternar = (id) => setSel(sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]);
  const criar = async (depois) => {
    const escolhidos = modo === 'sortear' ? embaralhar(lista).slice(0, n) : sel.map((id) => itens.find((i) => i.id === id)).filter(Boolean);
    if (!escolhidos.length) return;
    setIndo(true);
    try {
      const nome = titulo.trim() || `${NOME_TREINO[tipo]} · ${escolhidos.length} ${tipo === 'peca' ? (escolhidos.length === 1 ? 'caso' : 'casos') : (escolhidos.length === 1 ? 'questão' : 'questões')}${filtro && filtro !== '__completo' ? ' · ' + filtro : ''}`;
      const { data: a, error } = await sb.from('aovivo_aulas').insert({ titulo: nome, descricao: `Montado do banco em ${new Date().toLocaleDateString('pt-BR')}`, modo: tipo === 'peca' ? 'peca' : 'raciocinio', permitir_indice: true }).select().single();
      if (error) throw error;
      const qs = escolhidos.map((it, i) => { const q = tipo === 'peca' ? montarPeca(it) : montarQuestao(it); const d = dividir(q.tipo, q.r); return { aula_id: a.id, ordem: i, tipo: q.tipo, titulo: tipo === 'peca' ? `Caso ${i + 1}` : q.titulo, tempo: q.tempo, pontos: q.pontos, conteudo: d.c, gabarito: d.g }; });
      const { error: e2 } = await sb.from('aovivo_perguntas').insert(qs); if (e2) throw e2;
      a.aovivo_perguntas = [{ count: qs.length }];
      depois(a);
    } catch (e) { alert(mensagemErro(e)); }
    setIndo(false);
  };
  return html`<div class="gaveta-fundo" onClick=${fechar}></div>
    <div class="modal largo">
      <div class="modal-cab"><div><span class="sobrelinha" style="opacity:.85">Banco de atividades</span><h2>${NOME_TREINO[tipo]}</h2></div>
        <button class="btn btn-icone" style="background:rgba(255,255,255,.18);color:#fff" onClick=${fechar} aria-label="Fechar"><${Icone} n="fechar" t="18" /></button></div>
      <div class="modal-corpo">
        ${!itens ? html`<div class="vazio"><div class="pontinhos"><span></span><span></span><span></span></div></div>` : !itens.length ? html`<div class="vazio">O banco está vazio. Importe o arquivo do banco na aba <b>Banco de atividades</b>.</div>` : html`
        <div class="seg">${[['sortear', 'Sortear do banco', 'dado'], ['escolher', 'Escolher uma a uma', 'check']].map(([k, t]) => html`<button class=${modo === k ? 'on' : ''} onClick=${() => setModo(k)}>${t}</button>`)}</div>
        <div class="linha-flex" style="margin:14px 0 8px;gap:6px"><button class=${`btn btn-chip btn-peq ${!filtro ? 'on' : ''}`} onClick=${() => setFiltro('')}>Tudo (${itens.length})</button>
          ${tipo === 'peca' && html`<button class=${`btn btn-chip btn-peq ${filtro === '__completo' ? 'on' : ''}`} onClick=${() => setFiltro('__completo')}>Casos completos (${itens.filter((i) => i.dados?.completo).length})</button>`}
          ${tipo === 'peca' ? rotulos.map(([r, c]) => html`<button class=${`btn btn-chip btn-peq ${filtro === r ? 'on' : ''}`} onClick=${() => setFiltro(r)}>${r} (${c})</button>`)
            : html`<select class="inp" style="width:auto;padding:6px 10px;font-size:14px" value=${filtro} onChange=${(e) => setFiltro(e.target.value)}><option value="">Todos os exames</option>${[...rotulos].reverse().map(([r]) => html`<option value=${r}>${r}</option>`)}</select>`}</div>
        <div class="busca-banco"><${Icone} n="busca" t="18" /><input class="inp" placeholder=${tipo === 'peca' ? 'Buscar no caso (ex.: concurso, dados pessoais, lei municipal)…' : 'Buscar tema (ex.: medida provisória, CPI, competência)…'} value=${busca} onInput=${(e) => setBusca(e.target.value)} /></div>
        ${modo === 'sortear' ? html`<div class="qtd-box"><div><b>Quantas ${tipo === 'peca' ? 'peças' : 'questões'} neste treino?</b><small class="fraco">${lista.length} disponíveis com este filtro</small></div>
            <div class="passo"><button onClick=${() => setQtd(Math.max(1, Math.min(qtd, max) - 1))}>−</button><b>${Math.min(qtd, max)}</b><button onClick=${() => setQtd(Math.min(max, qtd + 1))}>+</button></div></div>`
          : html`<div class="lista-banco">${lista.slice(0, 120).map((i) => html`<label class=${`item-b ${sel.includes(i.id) ? 'on' : ''}`} key=${i.id}><input type="checkbox" checked=${sel.includes(i.id)} onChange=${() => alternar(i.id)} />
              <div><b>${i.titulo}</b><small>${tipo === 'peca' ? i.rotulo + (i.dados?.completo ? ' · caso completo' : '') : String(i.dados?.enunciado || '').slice(0, 150) + '…'}</small></div></label>`)}
              ${!lista.length && html`<div class="vazio">Nada com esse filtro.</div>`}</div>`}
        <label class="campo" style="margin-top:14px"><span>Nome do treino (opcional)</span><input class="inp" value=${titulo} placeholder=${`${NOME_TREINO[tipo]} · ${n || ''}`} onInput=${(e) => setTitulo(e.target.value)} /></label>`}
      </div>
      <div class="modal-pe"><span class="fraco" style="font-size:13px">${tipo === 'peca' ? 'O nível (simples, mediana, completa) e o cronômetro você escolhe ao abrir a sala.' : 'O nível (completa ou simplificada) e o cronômetro você escolhe ao abrir a sala.'}</span>
        <div class="linha-flex"><button class="btn btn-s" disabled=${indo || !n} onClick=${() => criar(editar)}>Criar e revisar</button>
        <button class="btn btn-p" disabled=${indo || !n} onClick=${() => criar(pronto)}>${indo ? 'Montando…' : html`Criar com ${n} e abrir sala <${Icone} n="seta" t="18" />`}</button></div></div>
    </div>`;
}

export async function importarAula(j) {
  const { data: a, error } = await sb.from('aovivo_aulas').insert({ titulo: j.titulo, descricao: j.descricao || '', modo: j.modo || 'misto', permitir_indice: j.permitir_indice !== false }).select().single();
  if (error) throw error;
  const qs = (j.perguntas || []).map((q, i) => { const d = dividir(q.tipo, q.r || q); return { aula_id: a.id, ordem: i, tipo: q.tipo, titulo: q.titulo || '', tempo: q.tempo ?? tempoPadrao(q.tipo), pontos: q.pontos ?? 1000, conteudo: d.c, gabarito: d.g }; });
  if (qs.length) { const { error: e2 } = await sb.from('aovivo_perguntas').insert(qs); if (e2) throw e2; }
  return a;
}

function IniciarSala({ aula, fechar, ir }) {
  const [exigir, setExigir] = useState(false);
  const [indo, setIndo] = useState(false);
  const [qs, setQs] = useState(null);
  const [nivel, setNivel] = useState(3);
  const [qtd, setQtd] = useState(0);
  const [sortear, setSortear] = useState(false);
  const [tempoModo, setTempoModo] = useState('padrao');   // padrao | fixo | livre
  const [seg, setSeg] = useState(120);
  const [mexeu, setMexeu] = useState(false);
  useEffect(() => { sb.from('aovivo_perguntas').select('id,tipo,tempo,conteudo').eq('aula_id', aula.id).order('ordem').order('id').then(({ data }) => { const l = data || []; setQs(l); setQtd(l.length); if (niveisDe(l)) setTempoModo('fixo'); }); }, [aula.id]);
  const nv = qs ? niveisDe(qs) : null;
  useEffect(() => { if (nv && !mexeu) setSeg(TEMPO_NIVEL[nv.familia][nivel]); }, [nivel, !!nv]);
  const criar = async () => {
    setIndo(true);
    let ids = qs.map((q) => q.id);
    if (sortear) ids = embaralhar(ids);
    ids = ids.slice(0, qtd);
    const base = { aula_id: aula.id, titulo: aula.titulo, modo: aula.modo, permitir_indice: aula.permitir_indice, vinheta: aula.vinheta !== false, exigir_lista: exigir, total: ids.length,
      nivel: nv ? nivel : 3, perguntas: sortear || ids.length < qs.length ? ids : null, tempo_fixo: tempoModo === 'fixo' ? Math.max(5, Number(seg) || 60) : tempoModo === 'livre' ? 0 : null };
    let sala, erro;
    for (let k = 0; k < 4 && !sala; k++) { const { data, error } = await sb.from('aovivo_salas').insert({ codigo: gerarCodigo(), ...base }).select().single(); sala = data; erro = error; }
    setIndo(false);
    if (!sala) return alert(mensagemErro(erro));
    window.open(`#/tela/${sala.codigo}`, `tela-${sala.codigo}`);
    ir(`#/admin/sala/${sala.codigo}`);
  };
  const previa = qs && nv ? aplicarNivel(qs.find((q) => q.tipo === 'etapas') || qs[0], nivel) : null;
  return html`<div class="gaveta-fundo" onClick=${fechar}></div>
    <div class="modal">
      <div class="modal-cab"><div><span class="sobrelinha" style="opacity:.85">${MODOS[aula.modo]?.nome} · abrir sala ao vivo</span><h2>${aula.titulo}</h2></div>
        <button class="btn btn-icone" style="background:rgba(255,255,255,.18);color:#fff" onClick=${fechar} aria-label="Fechar"><${Icone} n="fechar" t="18" /></button></div>
      <div class="modal-corpo">${!qs ? html`<div class="vazio"><div class="pontinhos"><span></span><span></span><span></span></div></div>` : html`
        ${nv && html`<div class="bloco-op"><b>Nível do treino</b>
          <div class="niveis">${nv.niveis.map((k) => html`<button class=${nivel === k ? 'on' : ''} onClick=${() => setNivel(k)}><i>${'●'.repeat(nv.niveis.indexOf(k) + 1)}</i><b>${NIVEIS[nv.familia][k][0]}</b><small>${NIVEIS[nv.familia][k][1]}</small></button>`)}</div>
          ${previa && html`<p class="fraco" style="font-size:13px;margin:8px 0 0">O aluno faz: ${previa.tipo === 'etapas' ? previa.conteudo.etapas.map((e) => e.titulo.toLowerCase().replace(/[?.]+$/, '')).join(' → ') : TIPOS[previa.tipo]?.nome.toLowerCase()}.</p>`}</div>`}
        <div class="bloco-op"><div class="qtd-box" style="margin:0"><div><b>Quantas atividades vão para a aula?</b><small class="fraco">a aula tem ${qs.length}</small></div>
          <div class="passo"><button onClick=${() => setQtd(Math.max(1, qtd - 1))}>−</button><b>${qtd}</b><button onClick=${() => setQtd(Math.min(qs.length, qtd + 1))}>+</button></div></div>
          <label class="linha-flex" style="cursor:pointer;margin-top:10px;font-size:14px"><input type="checkbox" checked=${sortear} onChange=${(e) => setSortear(e.target.checked)} /> Sortear quais entram e a ordem</label></div>
        <div class="bloco-op"><b><${Icone} n="relogio" t="17" /> Cronômetro</b>
          <div class="seg" style="margin-top:8px">${[['padrao', 'Tempo de cada desafio'], ['fixo', 'Definir o tempo'], ['livre', 'Sem limite']].map(([k, t]) => html`<button class=${tempoModo === k ? 'on' : ''} onClick=${() => setTempoModo(k)}>${t}</button>`)}</div>
          ${tempoModo === 'fixo' && html`<div class="tempo-def">
            <div class="passo"><button onClick=${() => { setMexeu(true); setSeg(Math.max(10, seg - (seg > 120 ? 30 : 10))); }}>−</button><b>${fmtTempo(seg)}${seg < 60 ? ' s' : ' min'}</b><button onClick=${() => { setMexeu(true); setSeg(Math.min(3600, seg + (seg >= 120 ? 30 : 10))); }}>+</button></div>
            <div class="linha-flex" style="gap:6px">${[30, 60, 120, 180, 300, 480, 600].map((t) => html`<button class=${`btn btn-chip btn-peq ${seg === t ? 'on' : ''}`} onClick=${() => { setMexeu(true); setSeg(t); }}>${t < 60 ? t + ' s' : t / 60 + ' min'}</button>`)}</div>
            <span class="fraco" style="font-size:13px">por atividade · total previsto ${Math.round((seg * qtd) / 60)} min. Durante a aula dá para somar ou tirar tempo.</span></div>`}
          ${tempoModo === 'padrao' && html`<p class="fraco" style="font-size:13px;margin:8px 0 0">Usa o tempo cadastrado em cada desafio (${qs.slice(0, qtd).reduce((t, q) => t + (q.tempo || 0), 0) >= 60 ? Math.round(qs.slice(0, qtd).reduce((t, q) => t + (q.tempo || 0), 0) / 60) + ' min no total' : qs.slice(0, qtd).reduce((t, q) => t + (q.tempo || 0), 0) + ' s no total'}).</p>`}
          ${tempoModo === 'livre' && html`<p class="fraco" style="font-size:13px;margin:8px 0 0">Você encerra cada atividade quando quiser (espaço).</p>`}</div>
        <label class="linha-flex" style="cursor:pointer;font-size:14px"><input type="checkbox" checked=${exigir} onChange=${(e) => setExigir(e.target.checked)} />
          <span>Só aceitar e-mails da lista de <b>Alunos VDE</b></span></label>`}
      </div>
      <div class="modal-pe"><span class="fraco" style="font-size:13px">A tela de transmissão abre numa janela nova: compartilhe essa janela no StreamYard.</span>
        <div class="linha-flex"><button class="btn btn-s" onClick=${fechar}>Cancelar</button><button class="btn btn-p" disabled=${indo || !qs || !qtd} onClick=${criar}>${indo ? 'Criando…' : 'Criar sala e abrir a tela'}</button></div></div>
    </div>`;
}

// ---------- editor ----------
function EditorAula({ id, ir }) {
  const [aula, setAula] = useState(null);
  const [qs, setQs] = useState([]);
  const [sel, setSel] = useState(0);
  const [sujo, setSujo] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [previa, setPrevia] = useState(false);
  const [toast, mostrar] = useToast();
  useEffect(() => { (async () => {
    const { data: a } = await sb.from('aovivo_aulas').select('*').eq('id', id).single();
    const { data: p } = await sb.from('aovivo_perguntas').select('*').eq('aula_id', id).order('ordem').order('id');
    setAula(a); setQs((p || []).map((q) => ({ id: q.id, tipo: q.tipo, titulo: q.titulo, tempo: q.tempo, pontos: q.pontos, r: juntar(q.tipo, q.conteudo, q.gabarito) })));
  })(); }, [id]);
  useEffect(() => { const f = (e) => { if (sujo) { e.preventDefault(); e.returnValue = ''; } }; addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f); }, [sujo]);
  if (!aula) return html`<div class="vazio"><div class="pontinhos"><span></span><span></span><span></span></div></div>`;
  const mudaAula = (k, v) => { setAula({ ...aula, [k]: v }); setSujo(true); };
  const mudaQ = (i, nq) => { const n = [...qs]; n[i] = nq; setQs(n); setSujo(true); };
  const add = (tipo) => { const t = tipo || tipoPadrao(aula.modo); setQs([...qs, { tipo: t, titulo: '', tempo: tempoPadrao(t), pontos: 1000, r: novoRascunho(t, aula.modo) }]); setSel(qs.length); setSujo(true); };
  const mover = (i, d) => { const j = i + d; if (j < 0 || j >= qs.length) return; const n = [...qs]; [n[i], n[j]] = [n[j], n[i]]; setQs(n); setSel(j); setSujo(true); };
  const remover = (i) => { if (!confirm('Remover este desafio?')) return; setQs(qs.filter((_, k) => k !== i)); setSel(Math.max(0, i - 1)); setSujo(true); };
  const salvar = async () => {
    setSalvando(true);
    try {
      const { error: e1 } = await sb.from('aovivo_aulas').update({ titulo: aula.titulo, descricao: aula.descricao, modo: aula.modo, permitir_indice: aula.permitir_indice, vinheta: aula.vinheta !== false, atualizado_em: new Date().toISOString() }).eq('id', id);
      if (e1) throw e1;
      const { data: antigos } = await sb.from('aovivo_perguntas').select('id').eq('aula_id', id);
      const manter = new Set(qs.filter((q) => q.id).map((q) => q.id));
      const apagar = (antigos || []).filter((x) => !manter.has(x.id)).map((x) => x.id);
      if (apagar.length) await sb.from('aovivo_perguntas').delete().in('id', apagar);
      const novos = [...qs];
      for (let i = 0; i < qs.length; i++) {
        const q = qs[i]; const d = dividir(q.tipo, q.r);
        const linha = { aula_id: id, ordem: i, tipo: q.tipo, titulo: q.titulo || '', tempo: Number(q.tempo) || 0, pontos: Number(q.pontos) || 1000, conteudo: d.c, gabarito: d.g };
        if (q.id) { const { error } = await sb.from('aovivo_perguntas').update(linha).eq('id', q.id); if (error) throw error; }
        else { const { data, error } = await sb.from('aovivo_perguntas').insert(linha).select('id').single(); if (error) throw error; novos[i] = { ...q, id: data.id }; }
      }
      setQs(novos); setSujo(false); mostrar('Aula salva');
    } catch (e) { alert(mensagemErro(e)); }
    setSalvando(false);
  };
  const exportar = () => {
    const j = { titulo: aula.titulo, descricao: aula.descricao, modo: aula.modo, permitir_indice: aula.permitir_indice, perguntas: qs.map(({ id, ...q }) => q) };
    const b = new Blob([JSON.stringify(j, null, 2)], { type: 'application/json' }); const a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = `${aula.titulo.replace(/[^\w\-]+/g, '-').slice(0, 50)}.json`; a.click();
  };
  const q = qs[sel];
  return html`<div class="admin-corpo">
    <div class="linha-flex entre">
      <button class="btn btn-s" onClick=${() => (!sujo || confirm('Sair sem salvar?')) && ir('#/admin')}><${Icone} n="voltar" t="18" /> Aulas</button>
      <div class="linha-flex"><button class="btn btn-s" onClick=${exportar}><${Icone} n="baixar" t="16" /> Exportar</button>
        <button class="btn btn-p" disabled=${salvando || !sujo} onClick=${salvar}>${salvando ? 'Salvando…' : sujo ? 'Salvar alterações' : 'Tudo salvo'}</button></div>
    </div>
    <div class="cartao" style="margin-top:16px">
      <div class="linha-flex" style="align-items:flex-start;gap:16px">
        <label class="campo cresce" style="min-width:240px"><span>Título da aula</span><input class="inp" style="font-size:18px;font-weight:600" value=${aula.titulo} onInput=${(e) => mudaAula('titulo', e.target.value)} /></label>
        <label class="campo" style="width:280px"><span>Tipo de aula</span><select class="inp" value=${aula.modo} onChange=${(e) => mudaAula('modo', e.target.value)}>${Object.entries(MODOS).map(([k, m]) => html`<option value=${k}>${m.nome}</option>`)}</select></label>
      </div>
      <label class="campo"><span>Descrição (só você vê)</span><input class="inp" value=${aula.descricao || ''} onInput=${(e) => mudaAula('descricao', e.target.value)} /></label>
      <label class="linha-flex" style="cursor:pointer"><input type="checkbox" checked=${aula.permitir_indice} onChange=${(e) => mudaAula('permitir_indice', e.target.checked)} /> Liberar o Índice Remissivo para os alunos durante a aula</label>
      <label class="linha-flex" style="cursor:pointer;margin-top:8px"><input type="checkbox" checked=${aula.vinheta !== false} onChange=${(e) => mudaAula('vinheta', e.target.checked)} /> Vinheta de convocação (7 s, toca obrigatoriamente na primeira entrada de cada aluno)</label>
    </div>
    <div class="editor-grid">
      <div>
        <div class="lista-q">${qs.map((x, i) => html`<button class=${`item-q ${i === sel ? 'on' : ''}`} onClick=${() => { setSel(i); setPrevia(false); }}>
          <span class="n">${i + 1}</span><span class="t"><small>${TIPOS[x.tipo]?.nome} · ${x.tempo}s</small><span>${x.titulo || resumoQ(x) || 'Sem título'}</span></span></button>`)}</div>
        <div class="cartao" style="margin-top:12px;padding:14px"><b style="font-size:13px">Adicionar desafio</b>
          <div class="linha-flex" style="margin-top:8px;gap:6px">${TIPOS_SOLTOS.map((k) => html`<button class="btn btn-chip btn-peq" onClick=${() => add(k)}>${TIPOS[k].curto}</button>`)}</div></div>
      </div>
      <div>${q ? html`<div class="cartao" key=${sel}>
        <div class="linha-flex entre" style="margin-bottom:14px"><span class="chip">${sel + 1}. ${TIPOS[q.tipo]?.nome}</span>
          <div class="linha-flex" style="gap:6px">
            <button class="btn btn-s btn-peq" onClick=${() => setPrevia(!previa)}><${Icone} n="olho" t="15" /> ${previa ? 'Editar' : 'Prévia do aluno'}</button>
            <button class="btn btn-s btn-icone" title="Subir" onClick=${() => mover(sel, -1)}><${Icone} n="cima" t="16" /></button>
            <button class="btn btn-s btn-icone" title="Descer" onClick=${() => mover(sel, 1)}><${Icone} n="baixo" t="16" /></button>
            <button class="btn btn-perigo btn-icone" title="Remover" onClick=${() => remover(sel)}><${Icone} n="lixo" t="16" /></button></div></div>
        ${previa ? html`<${Previa} q=${q} />` : html`
        <div class="linha-flex" style="align-items:flex-start;gap:12px">
          <label class="campo cresce" style="min-width:220px"><span>Título (aparece na tela)</span><input class="inp" value=${q.titulo} placeholder="Ex.: OAB 47 · Questão 1" onInput=${(e) => mudaQ(sel, { ...q, titulo: e.target.value })} /></label>
          <label class="campo" style="width:200px"><span>Tipo</span><select class="inp" value=${q.tipo} onChange=${(e) => confirm('Trocar o tipo apaga o conteúdo deste desafio. Continuar?') && mudaQ(sel, { ...q, tipo: e.target.value, tempo: tempoPadrao(e.target.value), r: novoRascunho(e.target.value, aula.modo) })}>${TIPOS_SOLTOS.map((k) => html`<option value=${k}>${TIPOS[k].nome}</option>`)}</select></label>
          <label class="campo" style="width:110px"><span>Tempo (s)</span><input class="inp" type="number" min="0" value=${q.tempo} onInput=${(e) => mudaQ(sel, { ...q, tempo: e.target.value })} /></label>
          <label class="campo" style="width:110px"><span>Pontos</span><input class="inp" type="number" min="0" step="100" value=${q.pontos} onInput=${(e) => mudaQ(sel, { ...q, pontos: e.target.value })} /></label>
        </div>
        <${EditorTipo} tipo=${q.tipo} r=${q.r} set=${(r) => mudaQ(sel, { ...q, r })} />`}
      </div>` : html`<div class="cartao vazio">Adicione o primeiro desafio ao lado.</div>`}</div>
    </div>
    <${Toast} msg=${toast} />
  </div>`;
}
const resumoQ = (q) => String(q.r?.afirmacao || q.r?.enunciado || '').slice(0, 70);

function Previa({ q }) {
  const d = dividir(q.tipo, q.r);
  const [v, setV] = useState(valorInicial(q.tipo, d.c));
  return html`<div style="max-width:480px;margin:0 auto;background:var(--fundo);border-radius:24px;padding:16px">
    <${Responder} tipo=${q.tipo} c=${d.c} valor=${v} setValor=${setV} />
    <div class="gabarito-box"><h4>Gabarito</h4>${q.tipo === 'etapas' ? (d.c.etapas || []).map((e, i) => html`<div style="font-size:14px"><b>${i + 1}.</b> ${textoGabarito(e.tipo, e, d.g.etapas[i])}</div>`) : textoGabarito(q.tipo, d.c, d.g)}</div>
  </div>`;
}

function Campo({ rot, v, set, area, ph, linhas }) {
  return html`<label class="campo"><span>${rot}</span>${area
    ? html`<textarea class="inp" rows=${linhas || 3} placeholder=${ph || ''} value=${v || ''} onInput=${(e) => set(e.target.value)}></textarea>`
    : html`<input class="inp" placeholder=${ph || ''} value=${v || ''} onInput=${(e) => set(e.target.value)} />`}</label>`;
}

function ListaEdit({ rot, itens, set, marcados, marcar, unico, ph, area }) {
  itens = itens || [];
  const mud = (i, t) => { const n = [...itens]; n[i] = t; set(n); };
  const tira = (i) => {
    set(itens.filter((_, k) => k !== i));
    if (marcar) unico ? marcar(marcados === i ? 0 : marcados > i ? marcados - 1 : marcados) : marcar((marcados || []).filter((k) => k !== i).map((k) => (k > i ? k - 1 : k)));
  };
  return html`<div class="campo"><span>${rot}</span><div class="lista-edit">${itens.map((t, i) => html`<div class="lin">
    ${marcar && html`<button type="button" title="Marcar como correta" class=${`marcador ${(unico ? marcados === i : (marcados || []).includes(i)) ? 'on' : ''}`}
      onClick=${() => unico ? marcar(i) : marcar((marcados || []).includes(i) ? marcados.filter((k) => k !== i) : [...(marcados || []), i].sort((a, b) => a - b))}>${unico ? LETRAS[i] : '✓'}</button>`}
    ${area ? html`<textarea class="inp cresce" rows="1" placeholder=${ph || ''} value=${t} onInput=${(e) => mud(i, e.target.value)}></textarea>` : html`<input class="inp cresce" placeholder=${ph || ''} value=${t} onInput=${(e) => mud(i, e.target.value)} />`}
    <button type="button" class="btn btn-s btn-icone" onClick=${() => tira(i)}><${Icone} n="fechar" t="14" /></button></div>`)}
    <button type="button" class="btn btn-chip btn-peq" style="justify-self:start" onClick=${() => set([...itens, ''])}><${Icone} n="mais" t="14" /> adicionar</button></div></div>`;
}

function EditorTipo({ tipo, r, set, sub }) {
  const m = (k) => (v) => set({ ...r, [k]: v });
  const com = html`<${Campo} rot="Comentário do professor (aparece no gabarito)" v=${r.comentario} set=${m('comentario')} area ph="Por que essa é a resposta…" />`;
  switch (tipo) {
    case 'ce': return html`
      <${Campo} rot="Afirmação" v=${r.afirmacao} set=${m('afirmacao')} area linhas="4" />
      <div class="campo"><span>Gabarito</span><div class="linha-flex">
        <button type="button" class=${`btn ${r.certo ? 'btn-p' : 'btn-s'}`} onClick=${() => set({ ...r, certo: true })}>Certo</button>
        <button type="button" class=${`btn ${!r.certo ? 'btn-p' : 'btn-s'}`} onClick=${() => set({ ...r, certo: false })}>Errado</button></div></div>${com}`;
    case 'multipla': return html`
      ${!sub || true ? html`<${Campo} rot=${sub ? 'Pergunta da etapa (opcional)' : 'Enunciado'} v=${r.enunciado} set=${m('enunciado')} area linhas=${sub ? 2 : 4} />` : null}
      ${sub && html`<div class="linha-flex" style="margin:-6px 0 10px"><span class="fraco" style="font-size:12px">Atalho:</span><button type="button" class="btn btn-chip btn-peq" onClick=${() => set({ ...r, alternativas: [...PECAS] })}>lista de peças</button><button type="button" class="btn btn-chip btn-peq" onClick=${() => set({ ...r, alternativas: ['Sim', 'Não'] })}>Sim / Não</button></div>`}
      <${ListaEdit} rot="Alternativas (clique na letra da correta)" itens=${r.alternativas} set=${m('alternativas')} marcados=${r.correta} marcar=${m('correta')} unico area />${com}`;
    case 'multi': return html`
      <${Campo} rot=${sub ? 'Pergunta da etapa (opcional)' : 'Enunciado'} v=${r.enunciado} set=${m('enunciado')} area linhas=${sub ? 2 : 4} />
      <${ListaEdit} rot="Opções (marque ✓ em todas as corretas)" itens=${r.opcoes} set=${m('opcoes')} marcados=${r.corretas} marcar=${m('corretas')} area />${com}`;
    case 'ordenar': return html`
      <${Campo} rot=${sub ? 'Instrução (opcional)' : 'Enunciado'} v=${r.enunciado} set=${m('enunciado')} area linhas="2" />
      <${ListaEdit} rot="Itens NA ORDEM CERTA (o aluno recebe embaralhado)" itens=${r.itens} set=${m('itens')} />${com}`;
    case 'artigo': return html`
      <${Campo} rot=${sub ? 'Pergunta da etapa (opcional)' : 'Enunciado'} v=${r.enunciado} set=${m('enunciado')} area linhas=${sub ? 2 : 4} />
      <${Campo} rot="Dica (opcional)" v=${r.dica} set=${m('dica')} ph="Ex.: pesquise “ação popular” no índice" />
      <${ListaEdit} rot="Respostas aceitas (ex.: 5 LXXIII · 22 parágrafo único · 176 §1 · 29 VI alínea a)" itens=${r.aceitas} set=${m('aceitas')} ph="art. 5º, LXXIII" />
      <p class="fraco" style="font-size:12px;margin:-8px 0 12px">A correção compara número do artigo, incisos, parágrafos e alíneas, na ordem. Acertar só o artigo vale 50%.</p>
      <${Campo} rot="Como mostrar no gabarito" v=${r.resposta} set=${m('resposta')} ph="Art. 5º, LXXIII, da CF/88" />${com}`;
    case 'texto': return html`
      <${Campo} rot=${sub ? 'Pergunta da etapa (opcional)' : 'Enunciado'} v=${r.enunciado} set=${m('enunciado')} area linhas=${sub ? 2 : 4} />
      <label class="linha-flex" style="cursor:pointer;margin:0 0 12px;font-size:14px"><input type="checkbox" checked=${!!r.blocos} onChange=${(e) => set({ ...r, blocos: e.target.checked })} /> Construir a resposta em 3 blocos (resposta direta, aplicação ao caso, fundamento)</label>
      <${ListaEdit} rot="Palavras-chave que valem ponto (sinônimos separados por | )" itens=${r.palavras} set=${m('palavras')} ph="subsídio|subsidio" />
      <${ListaEdit} rot="Artigos que devem ser citados (alternativas separadas por | )" itens=${r.artigos} set=${m('artigos')} ph="art. 62, § 1º, III" />
      <p class="fraco" style="font-size:12px;margin:-8px 0 12px">Sem palavras-chave, a nota usa os termos em comum com a resposta modelo. Com dois ou mais artigos, citar dois já vale o fundamento inteiro.</p>
      <${Campo} rot="Resposta modelo / padrão de resposta" v=${r.modelo} set=${m('modelo')} area linhas="5" />${com}`;
    case 'grifar': return html`
      <${Campo} rot="Instrução" v=${r.enunciado} set=${m('enunciado')} area linhas="2" />
      <${Campo} rot=${sub ? 'Texto a grifar (em branco = usa o enunciado do caso)' : 'Texto a grifar'} v=${r.texto} set=${m('texto')} area linhas=${sub ? 3 : 7} />
      <${ListaEdit} rot="Trechos-chave (copie do texto exatamente as palavras que o aluno deve grifar)" itens=${r.trechos} set=${m('trechos')} ph="medida provisória" />
      <p class="fraco" style="font-size:12px;margin:-8px 0 12px">Sem trechos-chave a etapa não vale nota: o aluno só compara os grifos dele com o mapa da turma na tela.</p>${com}`;
    case 'etapas': {
      const et = r.etapas || [];
      const mudE = (i, e) => { const n = [...et]; n[i] = e; set({ ...r, etapas: n }); };
      const moverE = (i, d) => { const j = i + d; if (j < 0 || j >= et.length) return; const n = [...et]; [n[i], n[j]] = [n[j], n[i]]; set({ ...r, etapas: n }); };
      return html`
        <${Campo} rot="Caso / enunciado (o aluno vê em todas as etapas)" v=${r.enunciado} set=${m('enunciado')} area linhas="7" />
        ${et.map((e, i) => html`<div class="sub-etapa">
          <div class="linha-flex" style="align-items:flex-start;gap:8px">
            <span class="chip roxo" style="margin-top:30px">Etapa ${i + 1}</span>
            <label class="campo cresce" style="min-width:200px"><span>Título da etapa</span><input class="inp" value=${e.titulo} onInput=${(ev) => mudE(i, { ...e, titulo: ev.target.value })} /></label>
            <label class="campo" style="width:190px"><span>Tipo</span><select class="inp" value=${e.tipo} onChange=${(ev) => mudE(i, { titulo: e.titulo, tipo: ev.target.value, n: e.n, x: e.x, ...novoRascunho(ev.target.value) })}>${SUBTIPOS.map((k) => html`<option value=${k}>${TIPOS[k].nome}</option>`)}</select></label>
            <label class="campo" style="width:190px"><span>Aparece no nível</span><select class="inp" value=${`${e.n || 1}-${e.x || 3}`} onChange=${(ev) => { const [n, x] = ev.target.value.split('-').map(Number); mudE(i, { ...e, n, x }); }}>
              <option value="1-3">todos</option><option value="2-3">mediana e completa</option><option value="3-3">só completa</option><option value="1-2">simples e mediana</option><option value="1-1">só simples</option></select></label>
            <div class="linha-flex" style="margin-top:28px;gap:4px"><button type="button" class="btn btn-s btn-icone" onClick=${() => moverE(i, -1)}><${Icone} n="cima" t="14" /></button><button type="button" class="btn btn-s btn-icone" onClick=${() => moverE(i, 1)}><${Icone} n="baixo" t="14" /></button>
            <button type="button" class="btn btn-perigo btn-icone" onClick=${() => set({ ...r, etapas: et.filter((_, k) => k !== i) })}><${Icone} n="lixo" t="14" /></button></div>
          </div>
          <${EditorTipo} tipo=${e.tipo} r=${e} set=${(x) => mudE(i, { ...x, titulo: e.titulo, tipo: e.tipo, n: e.n, x: e.x })} sub />
        </div>`)}
        <div class="linha-flex" style="margin-bottom:14px"><span class="fraco" style="font-size:13px">Nova etapa:</span>${SUBTIPOS.map((k) => html`<button type="button" class="btn btn-chip btn-peq" onClick=${() => set({ ...r, etapas: [...et, { titulo: '', tipo: k, ...novoRascunho(k) }] })}>${TIPOS[k].curto}</button>`)}</div>
        <${Campo} rot="Comentário geral (aparece no fim do gabarito)" v=${r.comentario} set=${m('comentario')} area />`;
    }
  }
  return null;
}

// ---------- salas e resultados ----------
function Salas({ ir }) {
  const [salas, setSalas] = useState(null);
  useEffect(() => { sb.from('aovivo_salas').select('*, aovivo_participantes(count)').order('criado_em', { ascending: false }).limit(100).then(({ data }) => setSalas(data || [])); }, []);
  if (!salas) return html`<div class="vazio"><div class="pontinhos"><span></span><span></span><span></span></div></div>`;
  if (!salas.length) return html`<div class="cartao vazio" style="margin-top:20px">Nenhuma sala ainda. Inicie uma aula ao vivo na aba Aulas.</div>`;
  return html`<div class="cartao rolagem-x" style="margin-top:20px;padding:10px"><table class="tabela"><thead><tr><th>Data</th><th>Aula</th><th>Código</th><th>Alunos</th><th>Situação</th><th></th></tr></thead><tbody>
    ${salas.map((s) => html`<tr><td>${new Date(s.criado_em).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</td><td><b>${s.titulo}</b></td><td><span class="chip">${s.codigo}</span></td>
      <td>${s.aovivo_participantes?.[0]?.count || 0}</td><td>${s.status === 'encerrada' ? html`<span class="chip verde">encerrada</span>` : s.status === 'lobby' ? 'sala de espera' : html`<span class="chip roxo">ao vivo</span>`}</td>
      <td style="text-align:right"><button class="btn btn-s btn-peq" onClick=${() => ir(`#/admin/sala/${s.codigo}`)}>${s.status === 'encerrada' ? 'Resultados' : 'Controlar'}</button></td></tr>`)}
  </tbody></table></div>`;
}

function ControleSala({ codigo, ir }) {
  const st = useSalaProf(codigo);
  const { sala, perguntas, participantes, respostas, pergunta, respAtual } = st;
  const [aba, setAba] = useState('aovivo');
  if (!sala) return html`<div class="admin-corpo">${st.erro ? html`<div class="erro">${st.erro}</div>` : html`<div class="vazio"><div class="pontinhos"><span></span><span></span><span></span></div></div>`}</div>`;
  const url = urlEntrada(codigo);
  return html`<div class="admin-corpo">
    <div class="linha-flex entre"><button class="btn btn-s" onClick=${() => ir('#/admin/salas')}><${Icone} n="voltar" t="18" /> Salas</button>
      <div class="linha-flex"><a class="btn btn-s" href=${`#/tela/${codigo}`} target=${`tela-${codigo}`}><${Icone} n="tela" t="16" /> Abrir tela de transmissão</a>
      <button class="btn btn-s" onClick=${() => { navigator.clipboard?.writeText(url); }}><${Icone} n="copiar" t="16" /> Copiar link dos alunos</button></div></div>
    <div class="hero" style="margin-top:16px;padding:26px 30px"><div class="linha-flex entre" style="position:relative;z-index:1">
      <div><span class="sobrelinha" style="opacity:.85">Sala ${codigo} · ${participantes.length} alunos${st.temNiveis ? ` · ${rotuloNivel(sala, true)}` : ''}${sala.tempo_fixo != null ? ` · ${sala.tempo_fixo ? fmtTempo(sala.tempo_fixo) + (sala.tempo_fixo < 60 ? ' s' : ' min') + ' por atividade' : 'sem limite de tempo'}` : ''}</span><h1 style="font-size:32px">${sala.titulo}</h1>
        <span class=${`fase-tag ${sala.fase === 'aberta' && sala.status === 'ativa' ? 'aberta' : ''}`}><i></i>${rotuloFase(sala, pergunta, perguntas)}</span></div>
      <div style="text-align:center"><div style="font-size:12px;opacity:.85">link dos alunos</div><div style="font-weight:600;word-break:break-all;max-width:320px;font-size:13px">${url}</div></div></div></div>
    <div class="abas" style="margin-top:18px">${[['aovivo', 'Controle ao vivo'], ['resultados', 'Resultados']].map(([k, t]) => html`<button class=${aba === k ? 'on' : ''} onClick=${() => setAba(k)}>${t}</button>`)}</div>
    ${aba === 'aovivo' ? html`<div class="controle-grid">
      <div>
        <button class="btn btn-p bloco grande-acao" disabled=${sala.status === 'encerrada'} onClick=${st.avancar}>${st.proximoRotulo()} <${Icone} n="seta" t="22" /></button>
        <div class="linha-flex" style="margin-top:10px">
          ${sala.fase === 'aberta' && html`<button class="btn btn-s" onClick=${() => st.controlar('mais_tempo', -15)}>−15 s</button><button class="btn btn-s" onClick=${() => st.controlar('mais_tempo', 15)}>+15 s</button><button class="btn btn-s" onClick=${() => st.controlar('mais_tempo', 60)}>+1 min</button>`}
          ${pergunta && (sala.fase === 'aberta' || sala.fase === 'fechada') && html`<button class="btn btn-s" onClick=${() => { const m = prompt('Recomeçar o cronômetro com quantos segundos? (0 = sem limite)', '60'); if (m != null && !isNaN(Number(m))) st.controlar('tempo', Math.max(0, Math.round(Number(m)))); }}><${Icone} n="relogio" t="16" /> Definir tempo</button>`}
          ${pergunta && sala.fase !== 'aguardando' && html`<button class="btn btn-s" onClick=${() => st.controlar('ir', sala.indice)}>Refazer esta pergunta</button>`}
          ${sala.status !== 'lobby' && html`<button class="btn btn-s" onClick=${() => st.controlar('lobby')}>Voltar à sala de espera</button>`}
          ${sala.status === 'encerrada' ? html`<button class="btn btn-s" onClick=${() => st.controlar('reabrir')}>Reabrir sala</button>` : html`<button class="btn btn-perigo" onClick=${() => confirm('Encerrar a aula e mostrar o pódio?') && st.controlar('encerrar')}>Encerrar aula</button>`}
        </div>
        <div class="cartao" style="margin-top:16px;padding:14px"><b>Ir direto para</b><div class="lista-q" style="margin-top:10px">${perguntas.map((q, i) => html`
          <button class=${`item-q ${sala.indice === i && sala.status !== 'lobby' ? 'on' : ''}`} onClick=${() => st.controlar('ir', i)}><span class="n">${i + 1}</span><span class="t"><small>${TIPOS[q.tipo]?.nome} · ${respostas.filter((r) => r.pergunta_id === q.id).length} respostas</small><span>${q.titulo || q.conteudo?.afirmacao || q.conteudo?.enunciado || ''}</span></span></button>`)}</div></div>
      </div>
      <div>
        ${pergunta && html`<div class="cartao" style="padding:18px"><div class="linha-flex entre"><b>Respostas agora</b><span class="chip">${respAtual.length} / ${participantes.length}</span></div>
          <div class="fraco" style="font-size:13px;margin:6px 0 10px">Gabarito: <b style="color:#0b7a45">${pergunta.tipo === 'etapas' ? `${(pergunta.conteudo.etapas || []).length} etapas` : textoGabarito(pergunta.tipo, pergunta.conteudo, pergunta.gabarito)}</b></div>
          <div style="max-height:300px;overflow:auto">${respAtual.map((r) => { const p = participantes.find((x) => x.id === r.participante_id); return html`<div class="linha-flex" style="padding:6px 0;border-top:1px solid var(--linha);font-size:14px"><span class="cresce">${p?.nome}</span><span class="fraco">${(r.ms / 1000).toFixed(1)}s</span>${r.fracao != null && html`<span class=${`chip ${r.fracao >= 1 ? 'verde' : r.fracao > 0 ? '' : 'vermelho'}`}>${Math.round(r.fracao * 100)}%</span>`}</div>`; })}</div></div>`}
        <div class="cartao" style="padding:18px;margin-top:16px"><b>Ranking</b>${[...participantes].sort((a, b) => b.pontos - a.pontos).slice(0, 10).map((p, i) => html`<div class="linha-flex" style="padding:6px 0;border-top:${i ? '1px solid var(--linha)' : 0};font-size:14px"><b style="width:26px;color:var(--indigo)">${i + 1}º</b><span class="cresce">${p.nome}</span><b>${fmt(p.pontos)}</b></div>`)}</div>
      </div></div>` : html`<${Resultados} st=${st} />`}
  </div>`;
}

function Resultados({ st }) {
  const { sala, perguntas, participantes, respostas } = st;
  const ord = [...participantes].sort((a, b) => b.pontos - a.pontos);
  const nota = (pid, qid) => respostas.find((r) => r.participante_id === pid && r.pergunta_id === qid);
  const media = (qid) => { const rs = respostas.filter((r) => r.pergunta_id === qid && r.fracao != null); return rs.length ? Math.round((rs.reduce((s, r) => s + Number(r.fracao), 0) / rs.length) * 100) : null; };
  const csv = () => {
    const cab = ['Posição', 'Nome', 'E-mail', 'Pontos', 'Acertos (100%)', ...perguntas.map((q, i) => `Q${i + 1} (%)`)];
    const linhas = ord.map((p, i) => [i + 1, p.nome, p.email, p.pontos, p.acertos, ...perguntas.map((q) => { const r = nota(p.id, q.id); return r?.fracao != null ? Math.round(r.fracao * 100) : ''; })]);
    const txt = [cab, ...linhas].map((l) => l.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(';')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + txt], { type: 'text/csv;charset=utf-8' })); a.download = `resultados-${sala.codigo}.csv`; a.click();
  };
  const cor = (f) => (f == null ? '#eef1f7' : f >= 1 ? 'var(--certo-f)' : f > 0 ? '#fff1dc' : 'var(--errado-f)');
  return html`<div class="cartao" style="margin-top:18px;padding:16px">
    <div class="linha-flex entre" style="margin-bottom:10px"><b>${participantes.length} participantes</b><button class="btn btn-p btn-peq" onClick=${csv}><${Icone} n="baixar" t="15" /> Baixar planilha (CSV)</button></div>
    <div class="rolagem-x"><table class="tabela"><thead><tr><th>#</th><th>Aluno</th><th>Pontos</th><th>Acertos</th>${perguntas.map((q, i) => html`<th title=${q.titulo}>Q${i + 1}<br /><span style="font-weight:400">${media(q.id) != null ? media(q.id) + '%' : '—'}</span></th>`)}</tr></thead><tbody>
      ${ord.map((p, i) => html`<tr><td><b>${i + 1}</b></td><td><b>${p.nome}</b><br /><span class="fraco" style="font-size:12px">${p.email}</span></td><td><b>${fmt(p.pontos)}</b></td><td>${p.acertos}</td>
        ${perguntas.map((q) => { const r = nota(p.id, q.id); return html`<td><span class="cel-nota" style=${{ background: cor(r?.fracao) }}>${r ? (r.fracao != null ? Math.round(r.fracao * 100) : '…') : '—'}</span></td>`; })}</tr>`)}
    </tbody></table></div></div>`;
}

function Alunos() {
  const [total, setTotal] = useState(null);
  const [txt, setTxt] = useState('');
  const [msg, setMsg] = useState('');
  const contar = () => sb.from('aovivo_alunos').select('email', { count: 'exact', head: true }).then(({ count }) => setTotal(count || 0));
  useEffect(() => { contar(); }, []);
  const importar = async () => {
    const linhas = txt.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const regs = []; const vistos = new Set();
    for (const l of linhas) { const m = l.match(/[^\s,;<>"']+@[^\s,;<>"']+\.[^\s,;<>"']+/); if (!m) continue; const email = m[0].toLowerCase(); if (vistos.has(email)) continue; vistos.add(email); const nome = l.replace(m[0], '').replace(/[,;"<>\t]+/g, ' ').trim(); regs.push({ email, nome }); }
    if (!regs.length) return setMsg('Nenhum e-mail encontrado no texto.');
    for (let i = 0; i < regs.length; i += 500) { const { error } = await sb.from('aovivo_alunos').upsert(regs.slice(i, i + 500)); if (error) return setMsg(mensagemErro(error)); }
    setMsg(`${regs.length} e-mails importados.`); setTxt(''); contar();
  };
  const limpar = async () => { if (!confirm('Apagar a lista inteira de alunos?')) return; await sb.from('aovivo_alunos').delete().neq('email', ''); contar(); };
  return html`<div class="cartao" style="margin-top:20px">
    <h3 style="margin:0 0 4px">Alunos cadastrados no VDE</h3>
    <p class="suave" style="margin:0 0 14px;font-size:14px">Opcional. Ao iniciar uma sala, você pode exigir que o aluno use um e-mail desta lista. Cole a exportação da plataforma (um aluno por linha; nome e e-mail em qualquer ordem, ou planilha copiada).</p>
    <div class="linha-flex" style="margin-bottom:12px"><span class="chip">${total == null ? '…' : `${fmt(total)} e-mails na lista`}</span>${total > 0 && html`<button class="btn btn-perigo btn-peq" onClick=${limpar}>Limpar lista</button>`}</div>
    <textarea class="inp" rows="8" placeholder="Maria Souza; maria@email.com&#10;joao@email.com" value=${txt} onInput=${(e) => setTxt(e.target.value)}></textarea>
    ${msg && html`<div class="ok-msg" style="margin-top:10px">${msg}</div>`}
    <button class="btn btn-p" style="margin-top:12px" onClick=${importar}>Importar e-mails</button>
  </div>`;
}

function Banco() {
  const [cont, setCont] = useState(null);
  const [msg, setMsg] = useState('');
  const contar = async () => {
    const { data, error } = await sb.from('aovivo_banco').select('tipo,materia');
    if (error) return setMsg(mensagemErro(error));
    const m = {}; for (const l of data || []) { const k = `${l.materia} · ${l.tipo === 'peca' ? 'casos de peças' : 'questões discursivas'}`; m[k] = (m[k] || 0) + 1; }
    setCont(Object.entries(m).sort());
  };
  useEffect(() => { contar(); }, []);
  const importar = async (ev) => {
    const f = ev.target.files?.[0]; if (!f) return;
    try {
      const linhas = JSON.parse(await f.text());
      if (!Array.isArray(linhas) || !linhas.every((l) => l.id && l.tipo && l.dados)) throw new Error('formato inesperado');
      for (let i = 0; i < linhas.length; i += 100) { const { error } = await sb.from('aovivo_banco').upsert(linhas.slice(i, i + 100).map(({ id, tipo, materia, titulo, rotulo, dados }) => ({ id, tipo, materia: materia || 'Constitucional', titulo: titulo || '', rotulo: rotulo || '', dados }))); if (error) throw error; }
      setMsg(`${linhas.length} atividades importadas.`); contar();
    } catch (e) { setMsg('Não deu para importar: ' + mensagemErro(e)); }
    ev.target.value = '';
  };
  return html`<div class="cartao" style="margin-top:20px">
    <h3 style="margin:0 0 4px">Banco de atividades</h3>
    <p class="suave" style="margin:0 0 14px;font-size:14px">É daqui que saem os treinos de peças e de questões (botões na aba Aulas e treinos). O conteúdo fica só no banco de dados, com acesso restrito ao professor: os gabaritos não vão para o site.</p>
    <div class="linha-flex" style="margin-bottom:14px">${!cont ? html`<span class="chip">…</span>` : !cont.length ? html`<span class="chip vermelho">banco vazio</span>` : cont.map(([k, n]) => html`<span class="chip">${k}: ${n}</span>`)}</div>
    <label class="btn btn-s" style="cursor:pointer"><${Icone} n="baixar" t="16" /> Importar arquivo do banco (.json)<input type="file" accept=".json,application/json" style="display:none" onChange=${importar} /></label>
    <p class="fraco" style="font-size:12.5px;margin:10px 0 0">O arquivo é gerado por <code>ferramentas/montar_banco.mjs</code> a partir do pacote do Argumenta (outras matérias: passe o nome da matéria). Importar de novo atualiza as atividades com o mesmo código.</p>
    ${msg && html`<div class="ok-msg" style="margin-top:10px">${msg}</div>`}
  </div>`;
}

function Ajuda() {
  const passos = [
    ['Monte a aula', 'Em Aulas e treinos, use os atalhos: Treino de peças e Treino de questões montam a aula direto do banco (você escolhe quantas atividades, sorteando ou uma a uma); Quiz relâmpago e Aula em branco são para escrever os seus desafios. Use “Prévia do aluno” para ver como fica no celular.'],
    ['Nível, quantidade e cronômetro', 'Ao iniciar ao vivo você escolhe o nível (peças: simples, mediana ou completa; questões: simplificada ou completa), quantas atividades entram e o tempo de cada uma. A mesma aula serve para os três níveis.'],
    ['Inicie ao vivo', '“Iniciar ao vivo” cria a sala com código e abre a tela de transmissão numa janela nova. No StreamYard, compartilhe essa janela (Compartilhar tela → Janela). Aperte F para tela cheia.'],
    ['Os alunos são convocados', 'Pelo QR code ou pelo link: nome, e-mail do VDE e Seccional. Na primeira entrada toca a vinheta de convocação (7 s). Na tela, V toca a vinheta de abertura para a live e S liga/desliga os sons.'],
    ['Patentes e Seccionais', 'Cada prova gabaritada sobe a patente do aluno (Examinando(a) → … → Lenda da Ordem). O placar mostra a Disputa das Seccionais: média de pontos por examinando de cada estado.'],
    ['Conduza com o espaço', 'Cada toque na barra de espaço (ou →) avança: abrir respostas → encerrar o tempo → revelar o gabarito → ranking → próxima pergunta. O tempo fecha sozinho quando acaba ou quando todos respondem. T dá +15 segundos, Shift+T tira 15 e M dá +1 minuto.'],
    ['Grifos e resposta construída', 'No nível completo das questões o aluno grifa o enunciado, acha o fundamento no Índice e monta a resposta em três blocos. Ao revelar, a tela mostra o mapa de grifos da turma e o padrão de resposta; cada aluno vê a nota por etapa. A nota da resposta escrita é automática (fundamento citado e termos do padrão): orienta, não substitui a sua correção.'],
    ['Controle pelo celular', 'Se preferir não mexer na janela transmitida, abra a página de Controle (no celular ou em outra janela) e conduza por lá.'],
    ['Resultados', 'Em Salas e resultados você vê a nota de cada aluno por pergunta e baixa a planilha.'],
  ];
  return html`<div class="grade-aulas">${passos.map(([t, d], i) => html`<div class="cartao"><span class="chip">${i + 1}</span><h3 style="margin:10px 0 6px">${t}</h3><p class="suave" style="margin:0;font-size:14px">${d}</p></div>`)}</div>`;
}
