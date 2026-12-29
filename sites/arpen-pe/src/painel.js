/* Painel da equipe: cursos e aulas (com índice e vídeo), encontros, avisos, materiais, notícias, orientações e participantes. */
const MENU_EQUIPE = [['painel', 'Visão geral', 'casa'], ['painel-cursos', 'Cursos e aulas', 'play'], ['painel-encontros', 'Encontros', 'agenda'], ['painel-avisos', 'Avisos', 'sino'], ['painel-materiais', 'Materiais', 'pasta'], ['painel-noticias', 'Notícias', 'jornal'], ['painel-orientacoes', 'Orientações', 'certidao'], ['painel-participantes', 'Participantes', 'pessoas']];
/* campo: [chave, rótulo, tipo, obrigatório, opções ou dica] */
const COLECOES = {
  encontros: { um: 'encontro', nome: 'Encontros', icone: 'agenda', frase: 'Agenda dos encontros ao vivo. O participante vê a data, entra na sala e adiciona ao calendário.', campos: [['titulo', 'Título', 'texto', 1], ['data', 'Data', 'date', 1], ['hora', 'Horário de Brasília', 'time', 1], ['link', 'Link da sala (Meet, Zoom, YouTube)', 'url'], ['corpo', 'Descrição', 'longo']], detalhe: e => `${dataBR(e.data)} · ${e.hora || ''}` },
  avisos: { um: 'aviso', nome: 'Avisos', icone: 'sino', frase: 'Recados que aparecem na área do aluno com o selo de novo.', campos: [['titulo', 'Título', 'texto', 1], ['corpo', 'Mensagem', 'longo', 1]], detalhe: a => dataBR(a.data), novo: () => ({ data: hojeLocal() }) },
  materiais: { um: 'material', nome: 'Materiais', icone: 'pasta', frase: 'Cartilhas, modelos e apresentações. Cole o link do arquivo (Drive, site ou PDF).', campos: [['titulo', 'Título', 'texto', 1], ['tipo', 'Tipo', 'select', 1, ['Cartilha', 'Modelo', 'Banner', 'Apresentação']], ['publico', 'Quem vê', 'select', 1, ['Público', 'Alunos']], ['link', 'Link do arquivo', 'url'], ['resumo', 'Descrição curta', 'longo']], detalhe: m => `${m.tipo} · ${m.publico}` },
  noticias: { um: 'notícia', nome: 'Notícias', icone: 'jornal', frase: 'Publicações da capa e da página de notícias.', campos: [['titulo', 'Título', 'texto', 1], ['tipo', 'Categoria', 'select', 1, ['Institucional', 'Cidadania']], ['data', 'Data', 'date', 1], ['resumo', 'Resumo (uma frase)', 'texto', 1], ['corpo', 'Texto', 'longo', 1], ['link', 'Link da fonte original', 'url']], detalhe: n => `${n.tipo} · ${dataBR(n.data)}`, novo: () => ({ data: hojeLocal() }) },
  orientacoes: { um: 'orientação', nome: 'Orientações', icone: 'certidao', frase: 'Informativos, decisões e instruções para o registrador.', campos: [['titulo', 'Título', 'texto', 1], ['tipo', 'Categoria', 'select', 1, ['Informativos', 'Decisões', 'Instruções']], ['resumo', 'Resumo (uma frase)', 'texto', 1], ['corpo', 'Explicação, aplicação prática e fonte', 'longo', 1], ['link', 'Link da fonte oficial', 'url']], detalhe: n => n.tipo },
  participantes: { um: 'participante', nome: 'Participantes', icone: 'pessoas', frase: 'Quem terá acesso à área do aluno quando o login individual for ativado.', semStatus: true, tituloDe: 'nome', campos: [['nome', 'Nome', 'texto', 1], ['email', 'E-mail', 'email', 1], ['serventia', 'Serventia', 'texto'], ['perfil', 'Perfil', 'select', 1, ['Aluno', 'Instrutor']]], detalhe: p => `${p.email} · ${p.perfil}${p.serventia ? ' · ' + p.serventia : ''}` },
};
const feminino = def => ['notícia', 'orientação'].includes(def.um);
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const Adm = { curso: null, busca: '', buscaCol: null, gaveta: null, reabrir: null };

/* Só diz que salvou quando o navegador gravou de verdade; se falhar, o selo do topo fica avisando. */
function pintarSalvo() {
  const s = $('.salvo'); if (!s) return;
  s.classList.toggle('falhou', Banco.falhou); s.textContent = Banco.falhou ? 'Não foi possível salvar' : 'Tudo salvo neste navegador';
  s.classList.remove('agora'); void s.offsetWidth; s.classList.add('agora');
}
function salvarAdm(msg) {
  const ok = Banco.gravar();
  pintarSalvo();
  if (ok && msg) aviso(msg);
  return ok;
}
/* Exclui um item e oferece Desfazer. O desfazer devolve só o item, no lugar onde estava: o que foi editado depois continua. */
function excluirComDesfazer(msg, pegarLista, item, depois) {
  const lista = pegarLista(), i = lista ? lista.indexOf(item) : -1;
  if (i < 0) return;
  lista.splice(i, 1); Banco.gravar(); Rota.pintar();
  aviso(msg, { rotulo: 'Desfazer', fazer() {
    const l = pegarLista();
    if (!l) return aviso('Não foi possível restaurar: o lugar de origem não existe mais.', null, true);
    l.splice(Math.min(i, l.length), 0, item); Banco.gravar(); depois?.(); Rota.pintar(); aviso('Restaurado.');
  } });
}
const topoAdm = (titulo, direita = '') => topoApp('Painel da equipe', titulo, `<div class="acoes"><span class="salvo ${Banco.falhou ? 'falhou' : ''}" role="status">${Banco.falhou ? 'Não foi possível salvar' : 'Tudo salvo neste navegador'}</span>${direita}</div>`);
const chave = (ligado, attrs, rotulo) => `<label class="chave"><input type="checkbox" ${ligado ? 'checked' : ''} ${attrs}><i></i><span>${rotulo}</span></label>`;
const cursoNovo = () => ({ id: novoId(), titulo: 'Novo curso', cat: '', desc: '', capa: 'generica', status: 'rascunho', modulos: [{ id: novoId(), titulo: 'Módulo 1', aulas: [] }] });

/* ---------- Visão geral ---------- */
function telaPainel() {
  const D = Banco.dados, aulas = D.cursos.flatMap(c => todasAulas(c).map(a => ({ a, c })));
  const semVideo = aulas.filter(x => !x.a.video), semIndice = aulas.filter(x => x.a.video && x.a.status === 'publicado' && !x.a.indice?.length), rascunho = aulas.filter(x => x.a.video && x.a.status !== 'publicado');
  const pend = [
    semVideo.length && [`${semVideo.length} ${semVideo.length === 1 ? 'aula está' : 'aulas estão'} sem vídeo`, 'painel-cursos'],
    rascunho.length && [`${rascunho.length} ${rascunho.length === 1 ? 'aula com vídeo ainda está' : 'aulas com vídeo ainda estão'} em rascunho`, 'painel-cursos'],
    semIndice.length && [`${semIndice.length} ${semIndice.length === 1 ? 'aula publicada não tem' : 'aulas publicadas não têm'} índice`, 'painel-cursos'],
    !proximosEncontros().length && ['Nenhum encontro marcado na agenda', 'painel-encontros'],
    !publicados(D.materiais).length && ['Nenhum material publicado', 'painel-materiais'],
    !D.participantes.length && ['Nenhum participante cadastrado', 'painel-participantes'],
  ].filter(Boolean);
  const dias = Banco.diasSemCopia(), copia = Banco.marcas().copiaEm;
  return moldura(MENU_EQUIPE, 'painel', `${topoAdm(`Olá${primeiroNome() ? ', ' + esc(primeiroNome()) : ''}. <em>O que vamos publicar?</em>`)}
    ${dias >= 7 ? `<div class="nota lembrete" role="status">${ico('caixa')}<span>Há alterações feitas há ${dias} dias que ainda não estão em nenhuma cópia de segurança. O conteúdo fica só neste navegador.</span><button class="bt bt-linha bt-p" data-adm="exportar">${ico('baixar')}<span>Baixar cópia agora</span></button></div>` : ''}
    <div class="rapidas">
      <button class="rapida" data-adm="nova-aula-rapida">${ico('play')}Nova aula<small>Cole o link do vídeo e o índice</small></button>
      <button class="rapida" data-adm="novo" data-col="avisos">${ico('sino')}Novo aviso<small>Recado para os participantes</small></button>
      <button class="rapida" data-adm="novo" data-col="encontros">${ico('agenda')}Novo encontro<small>Data, hora e link da sala</small></button>
      <button class="rapida" data-adm="novo" data-col="noticias">${ico('jornal')}Nova notícia<small>Vai para a capa do portal</small></button>
      <button class="rapida" data-adm="novo" data-col="materiais">${ico('pasta')}Novo material<small>Cartilha, modelo ou banner</small></button>
    </div>
    <div class="duas">
      <section class="bloco"><h2>Para resolver</h2><div class="tarefas">${pend.map(p => `<a class="tarefa" href="#${p[1]}">${ico('relogio')}<span>${p[0]}</span>${ico('seta')}</a>`).join('') || `<div class="tarefa tudo-certo">${ico('ok')}<span>Tudo em dia. Nada pendente.</span></div>`}</div></section>
      <section class="bloco"><h2>No ar agora</h2><div class="tarefas">${[['Cursos publicados', publicados(D.cursos).length, 'painel-cursos'], ['Aulas publicadas', aulas.filter(x => x.a.video && x.a.status === 'publicado').length, 'painel-cursos'], ['Notícias', publicados(D.noticias).length, 'painel-noticias'], ['Orientações', publicados(D.orientacoes).length, 'painel-orientacoes'], ['Participantes', D.participantes.length, 'painel-participantes']].map(x => `<a class="tarefa tudo-certo" href="#${x[2]}"><b style="min-width:26px;font-variant-numeric:tabular-nums">${x[1]}</b><span>${x[0]}</span>${ico('seta')}</a>`).join('')}</div></section>
    </div>
    <section class="bloco"><div class="bloco-topo"><div><h2>Cópia de segurança</h2><p class="miudo">O conteúdo fica salvo só neste navegador. Baixe uma cópia para guardar, levar a outro computador ou para a versão hospedada.${copia ? ` Última cópia baixada em ${dataBR(hojeLocal(new Date(copia)))}.` : ''}</p></div>
      <div class="acoes"><button class="bt bt-linha bt-p" data-adm="exportar">${ico('baixar')}<span>Baixar cópia</span></button><label class="bt bt-linha bt-p" style="cursor:pointer">${ico('caixa')}<span>Carregar cópia</span><input type="file" id="importar-arquivo" accept="application/json,.json" class="so-leitor"></label><button class="bt bt-linha bt-p" data-adm="restaurar">${ico('volta10')}<span>Voltar ao exemplo inicial</span></button></div></div></section>`, true);
}

/* ---------- Cursos e aulas ---------- */
function seloVideo(a) {
  return !a.video ? `<span class="tag ambar">Sem vídeo</span>` : `<span class="tag ${a.video.tipo === 'youtube' ? 'rubro' : 'azul'}">${ico(a.video.tipo === 'youtube' ? 'youtube' : 'filme')} ${a.video.tipo === 'youtube' ? 'YouTube' : 'Arquivo'}</span>`;
}
function linhaAulaAdm(a) {
  const id = esc(a.id);
  return `<div class="aula-adm" draggable="true" data-aula="${id}"><span class="pega" title="Arraste para reordenar">${ico('arrastar')}</span>
    <button class="meio" data-adm="editar-aula" data-id="${id}"><strong>${esc(a.titulo)}</strong><span class="meta">${seloVideo(a)}${a.video && a.status !== 'publicado' ? '<span class="tag ambar">Rascunho</span>' : ''}${a.dur ? `<span class="tag cinza">${duracao(a.dur)}</span>` : ''}<span class="tag ${a.indice?.length ? '' : 'cinza'}">${a.indice?.length ? a.indice.length + ' no índice' : 'Sem índice'}</span></span></button>
    <span class="fim">${chave(a.status === 'publicado', `data-adm="status-aula" data-id="${id}" ${a.video ? '' : 'disabled'} aria-label="Publicada: ${esc(a.titulo)}"`, '')}
      <button class="mini" data-adm="mover-aula" data-id="${id}" data-dir="-1" aria-label="Subir">${ico('cima')}</button><button class="mini" data-adm="mover-aula" data-id="${id}" data-dir="1" aria-label="Descer">${ico('baixo')}</button>
      <button class="mini" data-adm="duplicar-aula" data-id="${id}" aria-label="Duplicar">${ico('copiar')}</button><button class="mini perigo" data-adm="apagar-aula" data-id="${id}" aria-label="Excluir">${ico('lixo')}</button></span></div>`;
}
/* O curso aberto fica no endereço (#painel-cursos-<id>): recarregar e o botão voltar do navegador mantêm o curso. */
function telaPainelCursos(id) {
  const D = Banco.dados;
  if (id && D.cursos.some(c => c.id === id)) Adm.curso = id;
  if (!D.cursos.some(c => c.id === Adm.curso)) Adm.curso = D.cursos[0]?.id || null;
  const c = D.cursos.find(x => x.id === Adm.curso);
  const lista = `<nav class="lista-cursos" aria-label="Cursos">${D.cursos.map(x => `<a href="#painel-cursos-${esc(x.id)}" class="${x.id === Adm.curso ? 'on' : ''}" ${x.id === Adm.curso ? 'aria-current="true"' : ''}><strong>${esc(x.titulo)}</strong><small><span class="tag ${x.status === 'publicado' ? '' : 'ambar'}">${x.status === 'publicado' ? 'Publicado' : 'Rascunho'}</span>${todasAulas(x).length} aulas</small></a>`).join('')}<button class="fantasma" data-adm="novo-curso">${ico('mais')} Novo curso</button></nav>`;
  const editor = !c ? `<div class="vazio">${ico('play')}<b>Crie o primeiro curso.</b>Depois é só adicionar módulos e colar os links das aulas.</div>` : `<div class="editor-curso">
    <section class="bloco">
      <div class="bloco-topo"><input class="titulo-vivo" id="curso-titulo" data-campo-curso="titulo" value="${esc(c.titulo)}" aria-label="Nome do curso">
        <div class="acoes">${chave(c.status === 'publicado', 'data-adm="status-curso" id="curso-status"', 'Publicado')}<a class="mini" href="#curso-${esc(c.id)}" aria-label="Ver como aluno" title="Ver como aluno">${ico('olho')}</a><button class="mini" data-adm="duplicar-curso" aria-label="Duplicar curso" title="Duplicar curso">${ico('copiar')}</button><button class="mini perigo" data-adm="apagar-curso" aria-label="Excluir curso" title="Excluir curso">${ico('lixo')}</button></div></div>
      <div class="campos"><label class="campo"><span>Categoria</span><input id="curso-cat" data-campo-curso="cat" value="${esc(c.cat || '')}" placeholder="Ex.: Rotina da serventia"></label>
        <div class="campo"><span>Capa</span><div class="capas">${CAPAS.map(n => `<label><input type="radio" name="curso-capa" id="capa-${n}" value="${n}" data-adm="capa-curso" ${nomeCapa(c) === n ? 'checked' : ''}><img src="${capa(n)}" alt="Capa ${n}" width="92" height="58" loading="lazy"></label>`).join('')}</div></div>
        <label class="campo larga"><span>Descrição</span><textarea id="curso-desc" data-campo-curso="desc" style="min-height:70px">${esc(c.desc || '')}</textarea></label></div>
    </section>
    ${c.modulos.map((m, i) => { const id = esc(m.id); return `<section class="mod-adm" data-modulo="${id}"><header><span class="tag">Módulo ${i + 1}</span><input id="mod-${id}" data-campo-modulo="${id}" value="${esc(m.titulo)}" aria-label="Nome do módulo ${i + 1}">
        <span class="mod-botoes"><button class="mini" data-adm="mover-modulo" data-id="${id}" data-dir="-1" aria-label="Subir módulo">${ico('cima')}</button><button class="mini" data-adm="mover-modulo" data-id="${id}" data-dir="1" aria-label="Descer módulo">${ico('baixo')}</button><button class="mini" data-adm="duplicar-modulo" data-id="${id}" aria-label="Duplicar módulo" title="Duplicar módulo">${ico('copiar')}</button><button class="mini perigo" data-adm="apagar-modulo" data-id="${id}" aria-label="Excluir módulo">${ico('lixo')}</button></span></header>
      ${m.aulas.map(linhaAulaAdm).join('')}
      <div class="mod-pe"><button class="fantasma" data-adm="nova-aula" data-id="${id}">${ico('mais')} Aula</button><button class="fantasma" data-adm="colar-aulas" data-id="${id}">${ico('lista')} Colar várias aulas</button></div></section>`; }).join('')}
    <button class="fantasma" data-adm="novo-modulo" style="justify-self:start">${ico('mais')} Novo módulo</button></div>`;
  return moldura(MENU_EQUIPE, 'painel-cursos', `${topoAdm('Cursos e <em>aulas</em>')}<div class="editor">${lista}${editor}</div>`, true);
}
const cursoAtual = () => Banco.dados.cursos.find(c => c.id === Adm.curso);

/* Gaveta da aula. A aula nova só entra no curso quando é salva: fechar a gaveta não deixa aula vazia para trás.
   O campo "Curso e módulo" também serve para mover uma aula que já existe. */
function abrirAula(id, destino = '') {
  const achado = id ? acharAula(id) : null, nova = !achado, aula = achado?.aula || aulaVazia('');
  const D = Banco.dados, padrao = achado ? achado.curso.id + '|' + achado.modulo.id : destino || (cursoAtual() || D.cursos[0] ? (cursoAtual() || D.cursos[0]).id + '|' + ((cursoAtual() || D.cursos[0]).modulos.at(-1)?.id || '') : '|');
  const lugares = D.cursos.length ? D.cursos.map(c => `<optgroup label="${esc(c.titulo)}">${(c.modulos.length ? c.modulos : [{ id: '', titulo: 'Módulo 1 (será criado)' }]).map(m => { const v = c.id + '|' + m.id; return `<option value="${esc(v)}" ${v === padrao ? 'selected' : ''}>${esc(m.titulo)}</option>`; }).join('')}</optgroup>`).join('') : '<option value="|">Novo curso · Módulo 1 (serão criados)</option>';
  Adm.gaveta = { tipo: 'aula', id: achado ? id : null };
  gaveta(nova ? 'Nova aula' : 'Editar aula', `
    <label class="campo"><span>Título da aula</span><input id="aula-titulo" value="${esc(aula.titulo)}" required></label>
    <label class="campo"><span>Curso e módulo</span><select id="aula-lugar">${lugares}</select>${nova ? '' : '<small>Para mover a aula, escolha outro módulo ou outro curso.</small>'}</label>
    <label class="campo"><span>Link do vídeo</span><input id="aula-link" type="url" inputmode="url" placeholder="Cole o link do YouTube ou do arquivo .mp4" value="${esc(linkDoVideo(aula.video))}"><small>Aceita qualquer link de vídeo do YouTube (inclusive ao vivo e não listado) ou o endereço de um arquivo .mp4 ou .webm.</small></label>
    <div id="aula-video-previa" aria-live="polite"></div>
    <label class="campo"><span>Índice da aula</span><textarea id="aula-indice" placeholder="00:00 Abertura&#10;04:10 Documentos exigidos&#10;12:30 Dúvidas frequentes" style="min-height:130px;font-variant-numeric:tabular-nums">${esc(escreverIndice(aula.indice))}</textarea><small>Um trecho por linha: o tempo e o assunto. Pode colar a descrição inteira do YouTube; só as linhas que começam ou terminam com o tempo são aproveitadas.</small></label>
    <div id="aula-indice-previa"></div>
    <label class="campo"><span>Descrição</span><textarea id="aula-desc" style="min-height:90px">${esc(aula.desc || '')}</textarea></label>
    <div class="campo"><span>Materiais da aula</span><div id="aula-anexos" style="display:grid;gap:8px">${(aula.anexos || []).map(linhaAnexo).join('')}</div><button type="button" class="fantasma" data-adm="mais-anexo" style="justify-self:start">${ico('mais')} Adicionar link</button></div>
    <div class="campos"><label class="campo"><span>Duração</span><input id="aula-dur" placeholder="mm:ss" inputmode="numeric" value="${aula.dur ? tempo(aula.dur) : ''}"><small>Preenchida sozinha na primeira vez que a equipe tocar o vídeo.</small></label>
      <div class="campo"><span>Situação</span>${chave(aula.status === 'publicado', 'id="aula-status"', 'Publicada para os participantes')}<small>Desligada, a aula fica em rascunho e só a equipe vê.</small></div></div>`,
    `${nova ? '<span></span>' : `<button class="bt bt-linha bt-p" type="button" data-adm="apagar-aula" data-id="${esc(id)}">${ico('lixo')}<span>Excluir</span></button>`}<div class="acoes"><button class="bt bt-linha bt-p" type="button" data-adm="testar-aula">${ico('play')}<span>Salvar e assistir</span></button><button class="bt bt-verde bt-p" type="submit">${ico('ok')}<span>Salvar aula</span></button></div>`);
  previaVideo(); previaIndice();
  retratarGaveta();
  $('#aula-titulo').focus(); if (!nova) $('#aula-titulo').setSelectionRange(0, 0);
}
const linhaAnexo = (x = {}) => `<div class="anexo-linha"><input class="solto" placeholder="Nome do material" aria-label="Nome do material" value="${esc(x.titulo || '')}"><input class="solto" type="url" placeholder="https://" aria-label="Link do material" value="${esc(x.url || '')}"><button type="button" class="mini perigo" data-adm="menos-anexo" aria-label="Remover">${ico('x')}</button></div>`;
function previaVideo() {
  const link = $('#aula-link').value.trim(), v = lerVideo(link), el = $('#aula-video-previa');
  if (!link) return el.innerHTML = '';
  if (!v) return el.innerHTML = `<div class="video-previa erro">${esc(motivoVideo(link))}</div>`;
  el.innerHTML = v.tipo === 'youtube'
    ? `<div class="video-previa"><div class="quadro" ${PREVIA ? '' : `style="background-image:url('https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg')"`}>${ico('youtube')}</div><div><strong>Vídeo do YouTube reconhecido</strong><br><span class="miudo">Código ${esc(v.id)}. Ele toca dentro do site, com o índice ao lado.</span></div></div>`
    : `<div class="video-previa"><div class="quadro">${ico('filme')}</div><div><strong>Arquivo de vídeo</strong><br><span class="miudo">Toca no reprodutor do site, com velocidade, tela cheia e janela flutuante.${/^http:/i.test(v.url) ? ' Atenção: endereço com http:// pode não tocar no site publicado. Prefira https://.' : ''}</span></div></div>`;
}
function previaIndice() {
  const itens = lerIndice($('#aula-indice').value), el = $('#aula-indice-previa'), temTexto = $('#aula-indice').value.trim();
  const dur = segundos($('#aula-dur')?.value || '') || 0, passam = dur ? itens.filter(c => c.t >= dur).length : 0;
  el.innerHTML = itens.length ? `<div class="indice-previa">${itens.map(c => `<div class="${dur && c.t >= dur ? 'passa' : ''}"><time>${tempo(c.t)}</time><span>${esc(c.titulo)}</span></div>`).join('')}</div><small class="miudo">${itens.length} ${itens.length === 1 ? 'trecho reconhecido' : 'trechos reconhecidos'}. É assim que aparece para o participante.${passam ? ` Atenção: ${passam} ${passam === 1 ? 'trecho passa' : 'trechos passam'} da duração da aula (${tempo(dur)}).` : ''}</small>` : temTexto ? `<div class="video-previa erro">Nenhum tempo encontrado. Comece cada linha com o tempo, por exemplo: 04:10 Documentos exigidos.</div>` : '';
}
/* Erro escrito ao lado do campo (e lido por leitor de tela), em vez de só um aviso que some. */
function erroCampo(el, msg) {
  el.setAttribute('aria-invalid', 'true');
  const s = document.createElement('small'); s.className = 'erro-campo'; s.id = 'erro-' + novoId(); s.textContent = msg;
  const linha = el.closest('.anexo-linha'); linha ? linha.append(s) : el.insertAdjacentElement('afterend', s);
  el.setAttribute('aria-describedby', s.id);
}
function limparErro(el) { if (!el.hasAttribute('aria-invalid')) return; document.getElementById(el.getAttribute('aria-describedby'))?.remove(); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
function conferirErros(f) {
  const primeiro = $('[aria-invalid]', f);
  if (!primeiro) return true;
  primeiro.focus(); aviso('Confira os campos marcados.', null, true);
  return false;
}
function salvarAula() {
  const g = Adm.gaveta, achado = g.id ? acharAula(g.id) : null, f = $('#gaveta-form');
  if (g.id && !achado) { aviso('Esta aula não existe mais. Ela pode ter sido excluída em outra aba.', null, true); return false; }
  $$('[aria-invalid]', f).forEach(limparErro);
  const titulo = $('#aula-titulo'), link = $('#aula-link'), campoDur = $('#aula-dur'), v = lerVideo(link.value);
  const d = campoDur.value.trim() ? segundos(campoDur.value) : 0;
  if (!titulo.value.trim()) erroCampo(titulo, 'Dê um título para a aula.');
  if (link.value.trim() && !v) erroCampo(link, motivoVideo(link.value));
  if (d === null) erroCampo(campoDur, 'Use minutos e segundos, por exemplo 12:30.');
  const anexos = [];
  for (const l of $$('#aula-anexos .anexo-linha')) {
    const [t, u] = $$('input', l), url = arrumarLink(u.value);
    if (!t.value.trim() && !u.value.trim()) continue;
    if (!url) erroCampo(u, u.value.trim() ? 'Este link não parece válido. Cole o endereço completo, começando por https://' : 'Falta o link deste material.');
    else anexos.push({ titulo: t.value.trim(), url });
  }
  if (!conferirErros(f)) return false;
  const aula = achado?.aula || aulaVazia(''), mudouVideo = linkDoVideo(aula.video) !== linkDoVideo(v);
  aula.titulo = titulo.value.trim(); aula.desc = $('#aula-desc').value.trim();
  aula.video = v ? (v.tipo === 'youtube' ? { tipo: 'youtube', id: v.id } : v) : null;
  aula.indice = lerIndice($('#aula-indice').value); aula.anexos = anexos;
  aula.dur = mudouVideo && !campoDur.value.trim() ? 0 : d;
  aula.status = $('#aula-status').checked && aula.video ? 'publicado' : 'rascunho';
  /* lugar: cria o curso ou o módulo se ainda não existem; se mudou, a aula vai para o fim do novo módulo */
  const [cid, mid] = $('#aula-lugar').value.split('|');
  let curso = Banco.dados.cursos.find(c => c.id === cid);
  if (!curso) { curso = cursoNovo(); curso.modulos = []; Banco.dados.cursos.push(curso); }
  let modulo = curso.modulos.find(m => m.id === mid);
  if (!modulo) { modulo = { id: novoId(), titulo: 'Módulo ' + (curso.modulos.length + 1), aulas: [] }; curso.modulos.push(modulo); }
  const moveu = achado && achado.modulo !== modulo;
  if (moveu) achado.modulo.aulas.splice(achado.modulo.aulas.indexOf(aula), 1);
  if (!achado || moveu) modulo.aulas.push(aula);
  if (Rota.atual.startsWith('painel-cursos')) Adm.curso = curso.id;
  if (Banco.gravar()) aviso($('#aula-status').checked && !aula.video ? 'Aula salva como rascunho: falta o link do vídeo.' : moveu ? `Aula salva e movida para “${modulo.titulo}”.` : aula.status === 'publicado' ? 'Aula salva e publicada.' : 'Aula salva como rascunho.');
  pintarSalvo();
  return aula.id;
}

/* ---------- Coleções (encontros, avisos, materiais, notícias, orientações, participantes) ---------- */
function telaColecao(col) {
  const def = COLECOES[col], todos = Banco.dados[col];
  if (Adm.buscaCol !== col) { Adm.busca = ''; Adm.buscaCol = col; } // a busca de uma lista não vale para a outra
  return moldura(MENU_EQUIPE, 'painel-' + col, `${topoAdm(def.nome, `<button class="bt bt-verde bt-p" data-adm="novo" data-col="${col}">${ico('mais')}<span>${feminino(def) ? 'Nova' : 'Novo'} ${def.um}</span></button>`)}
    <p class="mudo" style="max-width:70ch">${def.frase}</p>
    <section class="bloco"><div class="bloco-topo"><label class="campo-busca" style="margin:0">${ico('busca')}<input id="busca-adm" data-col="${col}" type="search" placeholder="Buscar" aria-label="Buscar em ${def.nome}" value="${esc(Adm.busca)}"></label>
      ${col === 'participantes' ? `<button class="fantasma" data-adm="colar-participantes">${ico('lista')} Colar lista ou planilha (CSV)</button>` : `<span class="miudo">${todos.length} ${todos.length === 1 ? 'registro' : 'registros'}</span>`}</div>
      <div id="lista-adm">${listaColecaoAdm(col)}</div></section>`, true);
}
/* A busca redesenha só esta lista (e não a tela inteira), para o campo não perder o foco nem letras no celular.
   No celular cada linha vira um cartão; o título é um botão, para abrir pelo teclado. */
function listaColecaoAdm(col) {
  const def = COLECOES[col], k = def.tituloDe || 'titulo', todos = Banco.dados[col], lista = todos.filter(x => contem(Object.values(x).join(' '), Adm.busca));
  if (!lista.length) return `<div class="vazio" style="border:0">${ico(def.icone)}<b>${todos.length ? 'Nada encontrado.' : 'Nada cadastrado ainda.'}</b>${todos.length ? 'Tente outro termo.' : `Use o botão acima para criar ${feminino(def) ? 'a primeira' : 'o primeiro'} ${def.um}.`}</div>`;
  return `<div class="tabela-rolo"><table class="dados"><thead><tr><th>${def.tituloDe ? 'Nome' : 'Título'}</th><th>Detalhes</th>${def.semStatus ? '' : '<th>No ar</th>'}<th><span class="so-leitor">Ações</span></th></tr></thead><tbody>${lista.map(x => { const id = esc(x.id); return `<tr data-adm="editar" data-col="${col}" data-id="${id}"><td><button type="button" class="linha-titulo" data-adm="editar" data-col="${col}" data-id="${id}"><strong>${esc(x[k]) || 'Sem título'}</strong></button></td><td><small>${esc(def.detalhe(x))}</small></td>${def.semStatus ? '' : `<td class="td-chave">${chave(x.status !== 'rascunho', `data-adm="status" data-col="${col}" data-id="${id}" aria-label="No ar: ${esc(x[k])}"`, '<span class="so-cartao">No ar</span>')}</td>`}
    <td class="acoes-td"><button class="mini" data-adm="duplicar" data-col="${col}" data-id="${id}" aria-label="Duplicar">${ico('copiar')}</button><button class="mini perigo" data-adm="apagar" data-col="${col}" data-id="${id}" aria-label="Excluir">${ico('lixo')}</button></td></tr>`; }).join('')}</tbody></table></div>`;
}
function abrirRegistro(col, id, modelo = null) {
  const def = COLECOES[col], achado = id ? Banco.dados[col].find(r => r.id === id) : null, novo = !achado, x = achado || { ...(def.novo?.() || {}), ...(modelo || {}) };
  Adm.gaveta = { tipo: 'registro', col, id: achado ? id : null };
  const campo = ([k, rot, tipo, obr, op]) => {
    const v = esc(x[k] ?? ''), req = obr ? 'required' : '', idc = `reg-${k}`;
    const corpo = tipo === 'longo' ? `<textarea id="${idc}" name="${k}" ${req}>${v}</textarea>` : tipo === 'select' ? `<select id="${idc}" name="${k}">${op.map(o => `<option ${x[k] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>` : `<input id="${idc}" name="${k}" type="${tipo === 'texto' ? 'text' : tipo}" value="${v}" ${req} ${tipo === 'url' ? 'placeholder="https://" inputmode="url"' : tipo === 'email' ? 'inputmode="email" autocapitalize="none"' : ''}>`;
    return `<label class="campo ${['longo', 'url'].includes(tipo) || k === 'titulo' || k === 'resumo' ? 'larga' : ''}"><span>${rot}${obr ? '' : ' <span class="miudo">(opcional)</span>'}</span>${corpo}</label>`;
  };
  gaveta(`${novo ? (feminino(def) ? 'Nova' : 'Novo') : 'Editar'} ${def.um}`, `<div class="campos">${def.campos.map(campo).join('')}</div>${def.semStatus ? '' : chave(novo ? true : x.status !== 'rascunho', 'id="reg-status"', 'Publicado no site')}`,
    `${novo ? '<span></span>' : `<button class="bt bt-linha bt-p" type="button" data-adm="apagar" data-col="${col}" data-id="${esc(id)}">${ico('lixo')}<span>Excluir</span></button>`}<button class="bt bt-verde bt-p" type="submit">${ico('ok')}<span>Salvar</span></button>`);
  retratarGaveta();
  $('.gaveta-corpo input, .gaveta-corpo textarea')?.focus();
}
function salvarRegistro() {
  const { col, id } = Adm.gaveta, def = COLECOES[col], f = $('#gaveta-form'), dados = {};
  if (id && !Banco.dados[col].some(r => r.id === id)) { aviso('Este registro não existe mais. Ele pode ter sido excluído em outra aba.', null, true); return false; }
  $$('[aria-invalid]', f).forEach(limparErro);
  for (const [k, rot, tipo, obr] of def.campos) {
    const el = $('#reg-' + k), v = el.value.trim();
    dados[k] = v;
    if (!v) { if (obr) erroCampo(el, `Preencha: ${rot.toLowerCase()}.`); continue; }
    if (tipo === 'email' && !EMAIL.test(v)) erroCampo(el, 'Este e-mail não parece completo. Exemplo: nome@cartorio.com.br');
    else if (tipo === 'email' && Banco.dados[col].some(p => p.id !== id && p.email.toLowerCase() === v.toLowerCase())) erroCampo(el, 'Este e-mail já está cadastrado.');
    else if (tipo === 'url') { const url = arrumarLink(v); url ? (dados[k] = url) : erroCampo(el, 'Este link não parece válido. Cole o endereço completo, começando por https://'); }
    else if (tipo === 'date' && !ehData(v)) erroCampo(el, 'Escolha uma data válida.');
    else if (tipo === 'time' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) erroCampo(el, 'Use o horário com horas e minutos, por exemplo 19:30.');
  }
  if (!conferirErros(f)) return false;
  if (!def.semStatus) dados.status = $('#reg-status').checked ? 'publicado' : 'rascunho';
  if (id) Object.assign(Banco.dados[col].find(r => r.id === id), dados); else Banco.dados[col].unshift({ id: novoId(), ...(def.novo?.() || {}), ...dados });
  if (Banco.gravar()) aviso(id ? 'Alterações salvas.' : `${def.um[0].toUpperCase() + def.um.slice(1)} ${feminino(def) ? 'criada' : 'criado'}.`);
  pintarSalvo();
  return true;
}

/* ---------- Gaveta lateral: uma janela de verdade (o resto da página fica inerte e o foco volta para onde estava) ---------- */
function gaveta(titulo, corpo, pe) {
  const abriu = seletorDe(document.activeElement);
  $('.gaveta-fundo')?.remove(); $('.gaveta')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<div class="gaveta-fundo" data-adm="fechar-gaveta"></div><form class="gaveta" id="gaveta-form" novalidate role="dialog" aria-modal="true" aria-labelledby="gaveta-titulo"><header><h2 id="gaveta-titulo">${titulo}</h2><button type="button" class="mini" data-adm="fechar-gaveta" aria-label="Fechar">${ico('x')}</button></header><div class="gaveta-corpo">${corpo}</div><footer>${pe}</footer></form>`);
  $('#app').inert = true;
  if (Adm.gaveta) Adm.gaveta.abriu = abriu;
}
/* Retrato do que está escrito na gaveta: serve para saber se algo mudou e para devolver o texto se a pessoa sair sem salvar. */
function capturarGaveta() {
  return { campos: Object.fromEntries($$('#gaveta-form input[id], #gaveta-form select[id], #gaveta-form textarea[id]').map(e => [e.id, e.type === 'checkbox' ? e.checked : e.value])), anexos: $$('#aula-anexos .anexo-linha').map(l => $$('input', l).map(i => i.value)) };
}
function retratarGaveta() { if (Adm.gaveta) Adm.gaveta.retrato = JSON.stringify(capturarGaveta()); }
const gavetaMudou = () => !!(Adm.gaveta && $('.gaveta') && Adm.gaveta.retrato && JSON.stringify(capturarGaveta()) !== Adm.gaveta.retrato);
function reporGaveta(c) {
  for (const [id, v] of Object.entries(c.campos)) { const e = document.getElementById(id); if (e) typeof v === 'boolean' ? (e.checked = v) : (e.value = v); }
  if ($('#aula-anexos')) { $('#aula-anexos').innerHTML = c.anexos.map(([titulo, url]) => linhaAnexo({ titulo, url })).join(''); previaVideo(); previaIndice(); }
}
function fecharGaveta() {
  if (!$('.gaveta')) { Adm.gaveta = null; return; }
  const voltar = Adm.gaveta?.abriu;
  $('.gaveta-fundo')?.remove(); $('.gaveta')?.remove(); $('#app').inert = false; Adm.gaveta = null;
  if (voltar) queueMicrotask(() => { try { $(voltar)?.focus({ preventScroll: true }); } catch { /* o botão que abriu não existe mais */ } }); // depois de a tela ser redesenhada
}
/* Fechar pelo X, pelo Esc ou clicando fora: se algo foi escrito, pergunta antes de jogar fora. */
function pedirFecharGaveta() {
  if (!gavetaMudou()) return fecharGaveta();
  confirmar({ titulo: 'Descartar o que você escreveu?', texto: 'As alterações desta janela ainda não foram salvas.', sim: 'Descartar', nao: 'Continuar editando' }, fecharGaveta);
}
/* Se a página mudou (botão voltar do navegador) com a gaveta escrita, guarda o texto e oferece voltar a editar. */
function guardarGavetaAoSair() {
  if (!gavetaMudou()) return;
  const guardado = { g: { ...Adm.gaveta }, valores: capturarGaveta(), rota: Rota.atual };
  aviso('Você saiu sem salvar o que estava escrevendo.', { rotulo: 'Voltar a editar', fazer() { Adm.reabrir = guardado; if (Rota.ler() === guardado.rota) depoisDePintarPainel(); else location.hash = guardado.rota; } });
}

/* Colar várias de uma vez */
function lerAulasColadas(texto) {
  return texto.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const m = l.match(/https?:\/\/\S+/), v = m ? lerVideo(m[0]) : null;
    /* tira só a numeração de lista ("1. ", "2) ", "- "); "10 passos" e "2ª aula" ficam como estão */
    const titulo = (m ? l.replace(m[0], '') : l).replace(/^\s*(?:\d{1,3}\s*[.)\-–]|[-–—•*])\s+/, '').replace(/^[\s|;,]+|[\s|;,\-–—]+$/g, '').trim();
    return { titulo: titulo || 'Aula sem título', video: v ? (v.tipo === 'youtube' ? { tipo: 'youtube', id: v.id } : v) : null, linkRuim: !!m && !v };
  });
}
function previaAulasColadas() {
  const n = lerAulasColadas($('#colar-texto').value), comVideo = n.filter(x => x.video).length;
  $('#colar-conta').textContent = n.length ? `${n.length} ${n.length === 1 ? 'aula reconhecida' : 'aulas reconhecidas'}, ${comVideo} com vídeo.` : 'Nenhuma aula reconhecida ainda.';
  $('#colar-previa').innerHTML = n.map((x, i) => `<div><time>${String(i + 1).padStart(2, '0')}</time><span>${esc(x.titulo)}</span>${x.linkRuim ? '<span class="tag ambar">Link não reconhecido</span>' : seloVideo(x)}</div>`).join('');
  $('#colar-previa').hidden = !n.length;
}
/* Lista ou planilha de participantes: aceita vírgula, ponto e vírgula, tabulação ou barra, campos entre aspas e linha de cabeçalho. */
function lerParticipantesColados(texto) {
  const partir = l => {
    const sep = l.includes('\t') ? '\t' : l.includes(';') ? ';' : l.includes('|') ? '|' : ',', saida = [];
    let atual = '', aspas = false;
    for (let i = 0; i < l.length; i++) {
      const ch = l[i];
      if (ch === '"') { if (aspas && l[i + 1] === '"') { atual += '"'; i++; } else aspas = !aspas; }
      else if (ch === sep && !aspas) { saida.push(atual); atual = ''; } else atual += ch;
    }
    saida.push(atual);
    return saida.map(s => s.trim());
  };
  const acharEmail = s => (s.match(/[^\s;,<>|"()]+@[^\s;,<>|"()]+\.[^\s;,<>|"()]{2,}/) || [''])[0];
  const pessoas = [], vistos = new Set();
  let colunas = null, semEmail = 0, repetidos = 0;
  for (const l of texto.split(/\r?\n/).map(l => l.trim()).filter(Boolean)) {
    const cel = partir(l), iEmail = cel.findIndex(c => acharEmail(c));
    if (iEmail < 0) { if (!colunas && !pessoas.length && /nome|e-?mail/i.test(l)) colunas = cel.map(semAcento); else semEmail++; continue; }
    const email = acharEmail(cel[iEmail]), sobra = cel[iEmail].replace(email, '').replace(/[<>()]/g, '').trim();
    const col = re => { const i = colunas ? colunas.findIndex(c => re.test(c)) : -1; return i >= 0 && i !== iEmail ? (cel[i] || '') : null; };
    const outros = cel.filter((c, i) => i !== iEmail && c), ehPerfil = c => /^(aluno|aluna|instrutor|instrutora)$/i.test(c);
    const nome = col(/nome/) ?? (sobra || outros.find(c => !ehPerfil(c)) || email.split('@')[0]);
    const serventia = col(/serventia|cartorio|unidade/) ?? (outros.filter(c => !ehPerfil(c) && c !== nome)[0] || '');
    const perfil = /instrutor/i.test(col(/perfil|papel/) ?? outros.find(ehPerfil) ?? '') ? 'Instrutor' : 'Aluno';
    if (vistos.has(email.toLowerCase())) { repetidos++; continue; }
    vistos.add(email.toLowerCase());
    pessoas.push({ nome: nome.replace(/[<>]/g, ''), email, serventia: serventia.replace(/[<>]/g, ''), perfil });
  }
  return { pessoas, semEmail, repetidos };
}
function previaParticipantes() {
  const r = lerParticipantesColados($('#colar-texto').value), ja = new Set(Banco.dados.participantes.map(p => p.email.toLowerCase()));
  const novos = r.pessoas.filter(p => !ja.has(p.email.toLowerCase())), jaTem = r.pessoas.length - novos.length;
  $('#colar-conta').textContent = r.pessoas.length || r.semEmail ? [`${novos.length} ${novos.length === 1 ? 'pessoa nova' : 'pessoas novas'}`, jaTem && `${jaTem} já ${jaTem === 1 ? 'cadastrada' : 'cadastradas'}`, r.repetidos && `${r.repetidos} ${r.repetidos === 1 ? 'repetida' : 'repetidas'} na lista`, r.semEmail && `${r.semEmail} ${r.semEmail === 1 ? 'linha' : 'linhas'} sem e-mail`].filter(Boolean).join(', ') + '.' : 'Nenhuma pessoa reconhecida ainda.';
  $('#colar-previa').innerHTML = novos.slice(0, 50).map(p => `<div><span><b>${esc(p.nome)}</b> · ${esc(p.email)}${p.serventia ? ' · ' + esc(p.serventia) : ''}</span><span class="tag ${p.perfil === 'Instrutor' ? 'azul' : 'cinza'}">${p.perfil}</span></div>`).join('') + (novos.length > 50 ? `<div><span>e mais ${novos.length - 50}</span></div>` : '');
  $('#colar-previa').hidden = !novos.length;
  return novos;
}

/* ---------- Ações do painel (cliques) ---------- */
function acaoAdm(el, ev) {
  const a = el.dataset.adm, id = el.dataset.id, col = el.dataset.col, c = cursoAtual(), D = Banco.dados;
  const mover = (lista, i, dir) => { const j = i + dir; if (j < 0 || j >= lista.length) return false; [lista[i], lista[j]] = [lista[j], lista[i]]; return true; };
  const copia = x => JSON.parse(JSON.stringify(x));
  switch (a) {
    case 'fechar-gaveta': pedirFecharGaveta(); break;
    case 'novo-curso': { const n = cursoNovo(); D.cursos.push(n); salvarAdm(); Adm.selecionar = '#curso-titulo'; location.hash = 'painel-cursos-' + n.id; break; }
    case 'status-curso': c.status = el.checked ? 'publicado' : 'rascunho'; salvarAdm(el.checked ? 'Curso publicado.' : 'Curso voltou para rascunho.'); Rota.pintar(); break;
    case 'capa-curso': c.capa = el.value; salvarAdm(); break;
    case 'duplicar-curso': { const n = copia(c); n.id = novoId(); n.titulo += ' (cópia)'; n.status = 'rascunho'; n.modulos.forEach(m => { m.id = novoId(); m.aulas.forEach(x => { x.id = novoId(); }); }); D.cursos.splice(D.cursos.indexOf(c) + 1, 0, n); salvarAdm('Curso duplicado como rascunho.'); location.hash = 'painel-cursos-' + n.id; break; }
    case 'apagar-curso': { const n = todasAulas(c).length;
      confirmar({ titulo: 'Excluir este curso?', texto: `“${c.titulo}” será excluído${n ? ` com ${n} ${n === 1 ? 'aula' : 'aulas'}` : ''}. Os participantes deixam de ver o curso na hora.`, sim: 'Excluir curso' }, () => {
        Adm.curso = null; if (Rota.ler() !== 'painel-cursos') history.replaceState(history.state, '', '#painel-cursos');
        excluirComDesfazer(`Curso “${c.titulo}” excluído.`, () => Banco.dados.cursos, c, () => { Adm.curso = c.id; });
      }); break; }
    case 'novo-modulo': c.modulos.push({ id: novoId(), titulo: 'Módulo ' + (c.modulos.length + 1), aulas: [] }); salvarAdm(); Rota.pintar(); $(`#mod-${c.modulos.at(-1).id}`)?.select(); break;
    case 'mover-modulo': if (mover(c.modulos, c.modulos.findIndex(m => m.id === id), +el.dataset.dir)) { salvarAdm(); Rota.pintar(); } break;
    case 'duplicar-modulo': { const m = c.modulos.find(x => x.id === id), n = copia(m); n.id = novoId(); n.titulo += ' (cópia)'; n.aulas.forEach(x => { x.id = novoId(); x.status = 'rascunho'; }); c.modulos.splice(c.modulos.indexOf(m) + 1, 0, n); salvarAdm(n.aulas.length ? 'Módulo duplicado. As aulas da cópia ficam em rascunho.' : 'Módulo duplicado.'); Rota.pintar(); break; }
    case 'apagar-modulo': { const m = c.modulos.find(x => x.id === id), cid = c.id, n = m.aulas.length;
      const excluir = () => excluirComDesfazer(`Módulo “${m.titulo}” excluído${n ? ` com ${n} ${n === 1 ? 'aula' : 'aulas'}` : ''}.`, () => Banco.dados.cursos.find(x => x.id === cid)?.modulos, m);
      n ? confirmar({ titulo: 'Excluir este módulo?', texto: `“${m.titulo}” será excluído com ${n} ${n === 1 ? 'aula' : 'aulas'}.`, sim: 'Excluir módulo' }, excluir) : excluir(); break; }
    case 'nova-aula': abrirAula(null, c.id + '|' + id); break;
    case 'nova-aula-rapida': abrirAula(null); break;
    case 'editar-aula': abrirAula(id); break;
    case 'status-aula': { const { aula, curso } = acharAula(id); aula.status = el.checked ? 'publicado' : 'rascunho'; salvarAdm(!el.checked ? 'Aula voltou para rascunho.' : curso.status === 'rascunho' ? 'Aula publicada. O curso ainda está em rascunho.' : 'Aula publicada.'); Rota.pintar(); break; }
    case 'mover-aula': { const { modulo, aula } = acharAula(id), i = modulo.aulas.indexOf(aula), dir = +el.dataset.dir, mi = c.modulos.indexOf(modulo); if (!mover(modulo.aulas, i, dir)) { const outro = c.modulos[mi + dir]; if (!outro) break; modulo.aulas.splice(i, 1); dir > 0 ? outro.aulas.unshift(aula) : outro.aulas.push(aula); } salvarAdm(); Rota.pintar(); break; }
    case 'duplicar-aula': { const { modulo, aula } = acharAula(id), n = { ...copia(aula), id: novoId(), titulo: aula.titulo + ' (cópia)', status: 'rascunho' }; modulo.aulas.splice(modulo.aulas.indexOf(aula) + 1, 0, n); salvarAdm('Aula duplicada como rascunho.'); Rota.pintar(); break; }
    case 'apagar-aula': { const { modulo, aula } = acharAula(id), mid = modulo.id; fecharGaveta(); excluirComDesfazer(`Aula “${aula.titulo}” excluída.`, () => Banco.dados.cursos.flatMap(x => x.modulos).find(m => m.id === mid)?.aulas, aula); break; }
    case 'mais-anexo': $('#aula-anexos').insertAdjacentHTML('beforeend', linhaAnexo()); $('#aula-anexos .anexo-linha:last-child input').focus(); break;
    case 'menos-anexo': el.closest('.anexo-linha').remove(); $('[data-adm="mais-anexo"]')?.focus(); break;
    case 'testar-aula': { const idAula = salvarAula(); if (!idAula) break; if (!acharAula(idAula).aula.video) { retratarGaveta(); Adm.gaveta.id = idAula; aviso('Cole o link do vídeo para assistir.'); break; } fecharGaveta(); location.hash = 'aula-' + idAula; break; }
    case 'colar-aulas': Adm.colarEm = id; janela(`<h2>Colar várias aulas</h2><p class="mudo">Uma aula por linha: o título e o link do vídeo, em qualquer ordem. Linha sem link vira aula em rascunho, para completar depois.</p><textarea class="solto" id="colar-texto" data-colar="aulas" aria-label="Lista de aulas" style="min-height:170px" placeholder="Boas-vindas https://youtu.be/...&#10;Documentos do casamento | https://www.youtube.com/watch?v=...&#10;Aula ainda sem vídeo"></textarea><p class="miudo" id="colar-conta" role="status">Nenhuma aula reconhecida ainda.</p><div class="indice-previa colar-previa" id="colar-previa" hidden></div>${chave(false, 'id="colar-publicar"', 'Publicar agora as aulas que têm vídeo')}<div class="acoes"><button class="bt bt-verde" data-adm="confirmar-colar-aulas"><span>Adicionar aulas</span></button></div>`); $('#colar-texto').focus(); break;
    case 'confirmar-colar-aulas': { const novas = lerAulasColadas($('#colar-texto').value); if (!novas.length) { aviso('Cole pelo menos uma linha.', null, true); break; } const m = c.modulos.find(x => x.id === Adm.colarEm), publicar = $('#colar-publicar').checked; novas.forEach(n => m.aulas.push({ ...aulaVazia(n.titulo), video: n.video, status: n.video && publicar ? 'publicado' : 'rascunho' })); fecharJanela(); salvarAdm(`${novas.length} ${novas.length === 1 ? 'aula adicionada' : 'aulas adicionadas'}${publicar ? '' : ' como rascunho'}.`); Rota.pintar(); break; }
    case 'colar-participantes': janela(`<h2>Colar lista de participantes</h2><p class="mudo">Uma pessoa por linha: nome, e-mail e serventia, separados por vírgula, ponto e vírgula ou tabulação. Pode colar direto da planilha ou de um arquivo CSV, com ou sem a linha de títulos.</p><textarea class="solto" id="colar-texto" data-colar="participantes" aria-label="Lista de participantes" style="min-height:170px" placeholder="Nome;E-mail;Serventia&#10;Maria Souza; maria@cartorio.com.br; 1º RCPN de Caruaru"></textarea><p class="miudo" id="colar-conta" role="status">Nenhuma pessoa reconhecida ainda.</p><div class="indice-previa colar-previa" id="colar-previa" hidden></div><div class="acoes"><button class="bt bt-verde" data-adm="confirmar-colar-participantes"><span>Adicionar participantes</span></button></div>`, 'larga'); $('#colar-texto').focus(); break;
    case 'confirmar-colar-participantes': { const novos = previaParticipantes(); if (!novos.length) { aviso('Nenhum e-mail novo encontrado.', null, true); break; } D.participantes.unshift(...novos.map(p => ({ id: novoId(), ...p }))); fecharJanela(); salvarAdm(`${novos.length} ${novos.length === 1 ? 'participante adicionado' : 'participantes adicionados'}.`); Rota.pintar(); break; }
    case 'novo': if (Rota.atual !== 'painel-' + col) { Adm.novoDepois = col; location.hash = 'painel-' + col; } else abrirRegistro(col); break;
    case 'editar': if (el.matches('button') || !ev.target.closest('button, label, a, input')) abrirRegistro(col, id); break;
    case 'status': { const x = D[col].find(r => r.id === id); x.status = el.checked ? 'publicado' : 'rascunho'; salvarAdm(el.checked ? 'Publicado.' : 'Fora do ar (rascunho).'); break; }
    /* participante não é duplicado direto (ficaria sem e-mail): abre um cadastro novo já preenchido, que só entra ao salvar */
    case 'duplicar': { const lista = D[col], x = lista.find(r => r.id === id), k = COLECOES[col].tituloDe || 'titulo';
      if (COLECOES[col].semStatus) { abrirRegistro(col, null, { ...x, id: undefined, [k]: x[k] + ' (cópia)', email: '' }); $('#reg-email')?.focus(); break; }
      lista.splice(lista.indexOf(x) + 1, 0, { ...x, id: novoId(), [k]: x[k] + ' (cópia)', status: 'rascunho' }); salvarAdm('Duplicado como rascunho.'); Rota.pintar(); break; }
    case 'apagar': { const x = D[col].find(r => r.id === id); fecharGaveta(); excluirComDesfazer(`“${x[COLECOES[col].tituloDe || 'titulo']}” excluído.`, () => Banco.dados[col], x); break; }
    case 'exportar': baixar(JSON.stringify(D, null, 2), `arpen-pe-conteudo-${hojeLocal()}.json`, 'application/json'); Banco.marcar({ copiaEm: Date.now(), alteradoDesde: 0 }); $('.lembrete')?.remove(); if (!$('#janela').open) aviso('Cópia baixada. Guarde o arquivo em lugar seguro.'); break;
    case 'restaurar': confirmar({ titulo: 'Voltar ao exemplo inicial?', texto: 'Tudo o que foi cadastrado neste navegador será trocado pelo conteúdo de exemplo. Baixe uma cópia antes, se quiser guardar.', sim: 'Sim, voltar ao exemplo' }, () => { const antes = JSON.stringify(Banco.dados); Banco.restaurar(); Rota.pintar(); aviso('Conteúdo de exemplo restaurado.', { rotulo: 'Desfazer', fazer() { Banco.dados = normalizar(JSON.parse(antes)); Banco.gravar(); Rota.pintar(); aviso('Conteúdo anterior de volta.'); } }); }); break;
  }
}
/* Carregar cópia: confere e arruma o arquivo antes; só troca o conteúdo depois de confirmar, e dá para desfazer. */
function importarCopia(texto) {
  let novo;
  try { novo = Banco.lerCopia(texto); } catch { return aviso('Este arquivo não é uma cópia do conteúdo do portal. Nada foi alterado.', null, true); }
  const aulas = novo.cursos.reduce((s, c) => s + todasAulas(c).length, 0);
  confirmar({ titulo: 'Substituir todo o conteúdo?', texto: `O arquivo tem ${novo.cursos.length} cursos, ${aulas} aulas e ${novo.noticias.length} notícias. Tudo o que está neste navegador será trocado por ele.`, sim: 'Substituir pelo arquivo', extra: `<div class="acoes"><button class="fantasma" data-adm="exportar">${ico('baixar')} Baixar antes uma cópia do conteúdo atual</button></div>` }, () => {
    const antes = JSON.stringify(Banco.dados);
    Banco.dados = novo; Banco.gravar(); Rota.pintar();
    aviso('Cópia carregada.', { rotulo: 'Desfazer', fazer() { Banco.dados = normalizar(JSON.parse(antes)); Banco.gravar(); Rota.pintar(); aviso('Conteúdo anterior de volta.'); } });
  });
}
function depoisDePintarPainel() {
  if (Adm.novoDepois && Rota.atual === 'painel-' + Adm.novoDepois) { const col = Adm.novoDepois; Adm.novoDepois = null; abrirRegistro(col); }
  if (Adm.selecionar) { const s = Adm.selecionar; Adm.selecionar = null; $(s)?.select(); }
  if (Adm.reabrir && Rota.atual === Adm.reabrir.rota) {
    const r = Adm.reabrir; Adm.reabrir = null;
    r.g.tipo === 'aula' ? abrirAula(r.g.id) : abrirRegistro(r.g.col, r.g.id);
    const retrato = Adm.gaveta.retrato; reporGaveta(r.valores); Adm.gaveta.retrato = retrato;
  }
}
/* Arrastar aulas para reordenar (inclusive entre módulos) */
let arrastada = null;
document.addEventListener('dragstart', ev => { const l = ev.target.closest?.('.aula-adm'); if (!l) return; arrastada = l.dataset.aula; l.classList.add('arrastando'); ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', arrastada); });
document.addEventListener('dragend', () => { arrastada = null; $$('.arrastando, .alvo').forEach(e => e.classList.remove('arrastando', 'alvo')); });
document.addEventListener('dragover', ev => { if (!arrastada) return; const alvo = ev.target.closest?.('.aula-adm, .mod-adm'); if (!alvo) return; ev.preventDefault(); $$('.alvo').forEach(e => e.classList.remove('alvo')); if (alvo.classList.contains('aula-adm')) alvo.classList.add('alvo'); });
document.addEventListener('drop', ev => {
  if (!arrastada) return; const linha = ev.target.closest?.('.aula-adm'), mod = ev.target.closest?.('.mod-adm'); if (!mod) return; ev.preventDefault();
  const de = acharAula(arrastada), destino = cursoAtual().modulos.find(m => m.id === mod.dataset.modulo);
  if (!de || !destino || linha?.dataset.aula === arrastada) return;
  de.modulo.aulas.splice(de.modulo.aulas.indexOf(de.aula), 1);
  const i = linha ? destino.aulas.findIndex(a => a.id === linha.dataset.aula) : -1;
  i >= 0 ? destino.aulas.splice(i, 0, de.aula) : destino.aulas.push(de.aula);
  arrastada = null; salvarAdm(); Rota.pintar();
});
