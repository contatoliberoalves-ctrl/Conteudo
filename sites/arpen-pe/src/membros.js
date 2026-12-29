/* Área do aluno: início, cursos, sala de aula com reprodutor, índice clicável e anotações. */
const MENU_ALUNO = [['aluno', 'Início', 'casa'], ['aluno-cursos', 'Cursos', 'play'], ['aluno-encontros', 'Encontros', 'agenda'], ['aluno-materiais', 'Materiais', 'pasta'], ['aluno-avisos', 'Avisos', 'sino']];
const avisosNovos = () => publicados(Banco.dados.avisos).filter(a => !Eu.d.lidos.includes(a.id)).length;
const primeiroNome = () => (Eu.d.nome || '').trim().split(' ')[0];
const CAPAS = ['generica', 'recife', 'varanda', 'certidao', 'nascimento', 'casamento'];
const capa = n => n === 'generica' ? 'img/generica.svg' : img(n);
const nomeCapa = c => CAPAS.includes(c.capa) ? c.capa : 'generica';
const capaCurso = c => capa(nomeCapa(c));
const imgCurso = (c, attrs = '') => foto(nomeCapa(c), '', attrs, '(max-width: 900px) 100vw, 480px');
/* A miniatura do YouTube vem por cima da capa genérica: se o vídeo não tiver miniatura, a genérica aparece. */
const miniatura = (a, n, marca) => { const yt = a.video?.tipo === 'youtube' && !PREVIA; return `<span class="miniatura" style="background-image:${yt ? `url('https://i.ytimg.com/vi/${esc(a.video.id)}/mqdefault.jpg'),` : ''}url('img/generica.svg')"><b>${yt ? '' : 'Aula ' + String(n).padStart(2, '0')}</b><i>${ico(marca)}</i></span>`; };

function moldura(menu, ativa, conteudo, equipe = false) {
  const conta = r => r === 'aluno-avisos' && avisosNovos() ? `<span class="conta">${avisosNovos()}</span>` : '';
  const item = ([r, t, i], curto) => `<a href="#${r}" class="${ativa === r ? 'on' : ''}" ${ativa === r ? 'aria-current="page"' : ''}>${ico(i)}<span>${curto ? t.split(' ')[0] : t}</span>${conta(r)}</a>`;
  return `<div class="area"><aside class="lado ${equipe ? 'equipe' : ''}">
      <a class="marca" href="#inicio"><span class="marca-nome"><strong>arpen<span>/pe</span></strong><small>${equipe ? 'Painel da equipe' : 'Área do aluno'}</small></span></a>
      <nav aria-label="${equipe ? 'Painel da equipe' : 'Área do aluno'}">${menu.map(m => item(m)).join('')}</nav>
      <div class="lado-pe">
        ${equipe ? `<a href="#aluno">${ico('olho')}<span>Ver como aluno</span></a>` : ehEquipe() ? `<a href="#painel">${ico('lapis')}<span>Painel da equipe</span></a>` : ''}
        <a href="#inicio">${ico('voltar')}<span>Voltar ao portal</span></a>
        <button class="item" data-acao="sair">${ico('sair')}<span>Sair</span></button>
        <div class="lado-eu"><span>${esc((primeiroNome() || (equipe ? 'E' : 'A'))[0].toUpperCase())}</span><div><strong>${esc(primeiroNome() || (ehEquipe() ? 'Equipe ARPEN' : 'Participante'))}</strong><small>${ehEquipe() ? 'Equipe' : 'Participante'}</small></div></div>
      </div></aside>
    <div class="miolo-app">${conteudo}</div>
    <nav class="barra-movel" aria-label="Navegação"><div class="barra-rolo">${menu.map(m => item(m, true)).join('')}</div><button type="button" class="mais" data-acao="mais" data-equipe="${equipe ? 1 : ''}" aria-haspopup="dialog">${ico('pessoa')}<span>Mais</span></button></nav></div>`;
}
/* No celular não há barra lateral: sair, voltar ao portal e trocar de visão ficam nesta folha, aberta pelo "Mais". */
function folhaMais(equipe) {
  janela(`<h2>${esc(primeiroNome() || (ehEquipe() ? 'Equipe ARPEN' : 'Participante'))}</h2><p class="mudo">${ehEquipe() ? 'Você entrou como equipe.' : 'Você entrou como participante.'}</p>
    <div class="tarefas">
      ${equipe ? `<a class="tarefa tudo-certo" href="#aluno">${ico('olho')}<span>Ver como aluno</span>${ico('seta')}</a>` : ehEquipe() ? `<a class="tarefa tudo-certo" href="#painel">${ico('lapis')}<span>Painel da equipe</span>${ico('seta')}</a>` : ''}
      <a class="tarefa tudo-certo" href="#inicio">${ico('voltar')}<span>Voltar ao portal</span>${ico('seta')}</a>
      <button class="tarefa tudo-certo" data-acao="sair">${ico('sair')}<span>Sair</span>${ico('seta')}</button>
    </div>`);
}
const topoApp = (olho, titulo, direita = '') => `<header class="app-topo"><div><span class="olho">${olho}</span><h1>${titulo}</h1></div>${direita}</header>`;
const naoAchei = (menu, ativa, icone, titulo, texto, link, rotulo, equipe = false) => moldura(menu, ativa, `<div class="vazio">${ico(icone)}<h1>${titulo}</h1><p>${texto}</p><a class="link-seta" href="#${link}">${rotulo} ${ico('seta')}</a></div>`, equipe);

function cartaoCurso(c, i = 0) {
  const p = progressoCurso(c), primeira = aulasNoAr(c)[0];
  return `<article class="curso rv" style="--d:${i % 4}"><div class="curso-capa">${imgCurso(c, 'loading="lazy"')}<span class="tag">${esc(c.cat || 'Capacitação')}</span>${primeira ? `<span class="tocar">${ico('play')}</span>` : ''}</div>
    <div class="curso-corpo"><h3><a class="cobre" href="#curso-${esc(c.id)}">${esc(c.titulo)}</a></h3><p>${esc(c.desc)}</p>
    ${p.total ? `<div class="barra"><i style="--v:${p.pct}%"></i></div><div class="curso-pe"><span>${p.feitas} de ${p.total} ${p.total === 1 ? 'aula' : 'aulas'}</span><span>${p.pct === 100 ? 'Concluído' : p.pct + '%'}</span></div>` : `<div class="curso-pe"><span class="tag cinza">Aulas em preparação</span><span>${todasAulas(c).length} ${todasAulas(c).length === 1 ? 'aula' : 'aulas'}</span></div>`}</div></article>`;
}
function linhaAviso(a) {
  const lido = Eu.d.lidos.includes(a.id);
  return `<div class="aviso-linha ${lido ? 'lido' : ''}"><span class="ponto"></span><div><h3>${esc(a.titulo)}</h3><p>${esc(a.corpo)}</p><div class="acoes" style="margin-top:6px"><span class="miudo">${dataBR(a.data)}</span>${lido ? '' : `<button class="fonte" data-lido="${esc(a.id)}">Marcar como lido</button>`}</div></div></div>`;
}
const proximosEncontros = () => publicados(Banco.dados.encontros).filter(e => fimEncontro(e) > Date.now()).sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
function cartaoEncontro(e) {
  const d = new Date(e.data + 'T12:00:00'), link = linkSeguro(e.link);
  return `<div class="bloco encontro"><div class="encontro-data"><span>${d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</span><b>${d.getDate()}</b><span>${d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</span></div>
    <div style="display:grid;gap:8px"><span class="tag aovivo" style="width:fit-content">${esc(e.hora || 'Horário a confirmar')}${e.hora ? ' · Horário de Brasília' : ''}</span><h2>${esc(e.titulo)}</h2><p class="mudo">${esc(e.corpo || '')}</p>
    <div class="acoes">${link ? `<a class="bt bt-verde bt-p" target="_blank" rel="noopener noreferrer" href="${esc(link)}"><span>Acessar sala</span>${ico('fora')}</a>` : ''}<button class="bt bt-linha bt-p" data-agenda="${esc(e.id)}"><span>Adicionar ao calendário</span>${ico('baixar')}</button></div></div></div>`;
}
/* Arquivo de calendário (.ics): campo vazio fica de fora e linha longa é dobrada em 75 bytes, como o formato pede. */
function baixarAgenda(id) {
  const e = Banco.dados.encontros.find(x => x.id === id), ini = e && new Date(e.data + 'T' + (e.hora || '19:00') + ':00-03:00');
  if (!e || isNaN(ini)) return aviso('Data do encontro inválida.', null, true);
  const f = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''), limpo = t => String(t || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');
  const bytes = new TextEncoder();
  const dobra = linha => { const partes = []; let atual = ''; for (const ch of linha) { if (bytes.encode(atual + ch).length > (partes.length ? 74 : 75)) { partes.push(atual); atual = ''; } atual += ch; } partes.push(atual); return partes.join('\r\n '); };
  const link = linkSeguro(e.link);
  const linhas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ARPEN PE//PT', 'BEGIN:VEVENT', `UID:${e.id}@arpen-pe`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(ini)}`, `DTEND:${f(new Date(+ini + 3600000))}`, `SUMMARY:${limpo(e.titulo)}`,
    e.corpo && `DESCRIPTION:${limpo(e.corpo)}`, link && `LOCATION:${limpo(link)}`, link && `URL:${link}`, 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean);
  baixar(linhas.map(dobra).join('\r\n') + '\r\n', 'Encontro-ARPEN.ics', 'text/calendar');
}

function telaAlunoInicio() {
  const cursos = publicados(Banco.dados.cursos), noAr = x => x && x.aula.video && x.aula.status === 'publicado' && x.curso.status !== 'rascunho';
  let alvo = Eu.d.ultima && acharAula(Eu.d.ultima);
  if (!noAr(alvo)) { const c = cursos.find(c => aulasNoAr(c).length); alvo = c ? acharAula(aulasNoAr(c)[0].id) : null; }
  const pr = alvo ? Eu.d.progresso[alvo.aula.id] : null;
  const aulas = cursos.flatMap(aulasNoAr), feitas = aulas.filter(a => Eu.d.progresso[a.id]?.feita).length, pct = aulas.length ? Math.round(feitas / aulas.length * 100) : 0;
  const comAulas = cursos.filter(c => aulasNoAr(c).length), completos = comAulas.filter(c => progressoCurso(c).pct === 100).length;
  const hora = new Date().getHours(), oi = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
  const enc = proximosEncontros()[0], avisos = publicados(Banco.dados.avisos).slice(0, 3);
  return moldura(MENU_ALUNO, 'aluno', `
    ${topoApp('ARPEN Capacita', `${oi}${primeiroNome() ? ', ' + esc(primeiroNome()) : ''}. <em>Bom ter você aqui.</em>`)}
    ${alvo ? `<section class="continuar rv">${imgCurso(alvo.curso)}<div><span class="olho">${pr?.t ? 'Continue de onde parou' : 'Comece por aqui'}</span><h2>${esc(alvo.aula.titulo)}</h2><p>${esc(alvo.curso.titulo)}${pr?.t && pr.d ? ` · parou em ${tempo(pr.t)} de ${tempo(pr.d)}` : ''}</p>${pr?.d ? `<div class="barra escuro" style="color:#fff;max-width:340px"><i style="--v:${Math.min(100, pr.t / pr.d * 100)}%"></i></div>` : ''}<a class="cobre" href="#aula-${esc(alvo.aula.id)}" aria-label="Assistir: ${esc(alvo.aula.titulo)}"></a></div><span class="botao-play">${ico('play')}</span></section>` : `<div class="vazio">${ico('play')}<b>As aulas chegam em breve.</b>A equipe está preparando os primeiros vídeos.</div>`}
    ${aulas.length ? `<section class="bloco geral rv" aria-label="Seu progresso geral"><div class="geral-topo"><div><h2>Seu progresso</h2><p class="mudo">${feitas} de ${aulas.length} ${aulas.length === 1 ? 'aula concluída' : 'aulas concluídas'}${comAulas.length ? ` · ${completos} de ${comAulas.length} ${comAulas.length === 1 ? 'curso completo' : 'cursos completos'}` : ''}</p></div><b>${pct}%</b></div><div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progresso geral"><i style="--v:${pct}%"></i></div></section>` : ''}
    <div class="numeros">
      <div class="numero rv">${ico('ok')}<div><b data-conta="${feitas}">${feitas}</b><span>aulas concluídas</span></div></div>
      <div class="numero rv" style="--d:1">${ico('livro')}<div><b data-conta="${cursos.length}">${cursos.length}</b><span>cursos disponíveis</span></div></div>
      <div class="numero rv" style="--d:2">${ico('sino')}<div><b data-conta="${avisosNovos()}">${avisosNovos()}</b><span>avisos novos</span></div></div>
      <div class="numero rv" style="--d:3">${ico('agenda')}<div><b data-conta="${proximosEncontros().length}">${proximosEncontros().length}</b><span>encontros marcados</span></div></div>
    </div>
    <section style="display:grid;gap:18px"><div class="bloco-topo"><h2 style="font-size:30px">Seus cursos</h2><a class="link-seta" href="#aluno-cursos">Ver todos ${ico('seta')}</a></div><div class="cursos">${cursos.slice(0, 3).map(cartaoCurso).join('')}</div></section>
    <div class="duas">
      <section class="bloco rv"><div class="bloco-topo"><h2>O que há de novo</h2><a class="link-seta" href="#aluno-avisos">Todos os avisos ${ico('seta')}</a></div><div>${avisos.map(linhaAviso).join('') || '<p class="mudo">Nenhum aviso por enquanto.</p>'}</div></section>
      <section class="bloco rv" style="--d:1;background:var(--mata);color:#fff"><span class="olho" style="color:var(--lima)">Encontros ao vivo</span>${enc ? `<h2>${esc(enc.titulo)}</h2><p style="opacity:.8">${dataBR(enc.data)} · ${esc(enc.hora || '')}</p>` : `<h2>Conhecimento também nasce da conversa.</h2><p style="opacity:.8">A próxima data será anunciada nos avisos.</p>`}<a class="bt bt-lima bt-p" href="#aluno-encontros" style="width:fit-content"><span>Ver agenda</span>${ico('seta')}</a></section>
    </div>`);
}
/* Cursos, com busca que também procura dentro das aulas (título, descrição e índice). */
let buscaAulas = '';
function telaCursos() {
  const cursos = publicados(Banco.dados.cursos);
  return moldura(MENU_ALUNO, 'aluno-cursos', `${topoApp('Biblioteca de capacitações', 'Conhecimento com <em>raízes e horizontes.</em>', cursos.length ? `<label class="campo-busca" style="margin:0">${ico('busca')}<input id="busca-aulas" type="search" placeholder="Buscar curso ou aula" aria-label="Buscar curso ou aula" value="${esc(buscaAulas)}"></label>` : '')}
    <div id="lista-cursos-aluno" aria-live="polite">${listaCursosAluno()}</div>`);
}
function listaCursosAluno() {
  const cursos = publicados(Banco.dados.cursos), b = buscaAulas.trim();
  if (!cursos.length) return `<div class="vazio">${ico('livro')}<b>Nenhum curso publicado.</b>Os cursos aparecem aqui assim que a equipe publicar.</div>`;
  if (!b) return `<div class="cursos">${cursos.map(cartaoCurso).join('')}</div>`;
  const achados = cursos.filter(c => contem(c.titulo + ' ' + c.desc + ' ' + c.cat, b));
  const aulas = cursos.flatMap(c => aulasNoAr(c).map(a => ({ a, c }))).filter(x => contem(x.a.titulo + ' ' + x.a.desc + ' ' + x.a.indice.map(i => i.titulo).join(' '), b));
  if (!achados.length && !aulas.length) return `<div class="vazio">${ico('busca')}<b>Nada encontrado.</b>Tente outra palavra, como o assunto da aula.</div>`;
  return `<div style="display:grid;gap:22px">
    ${aulas.length ? `<section class="modulo"><div class="resultado-topo"><h2>${aulas.length} ${aulas.length === 1 ? 'aula encontrada' : 'aulas encontradas'}</h2></div>${aulas.map((x, i) => { const pr = Eu.d.progresso[x.a.id], trecho = x.a.indice.find(t => contem(t.titulo, b)); return `<a class="aula-linha ${pr?.feita ? 'feita' : ''}" href="#aula-${esc(x.a.id)}">${miniatura(x.a, i + 1, pr?.feita ? 'ok' : 'play')}<div><strong>${esc(x.a.titulo)}</strong><small>${esc(x.c.titulo)}${trecho ? ` · no índice: ${esc(trecho.titulo)} (${tempo(trecho.t)})` : ''}</small></div>${ico('seta')}</a>`; }).join('')}</section>` : ''}
    ${achados.length ? `<div class="cursos">${achados.map(cartaoCurso).join('')}</div>` : ''}</div>`;
}
function telaCurso(id) {
  const c = Banco.dados.cursos.find(x => x.id === id && cursoVisivel(x));
  if (!c) return naoAchei(MENU_ALUNO, 'aluno-cursos', 'livro', 'Curso não encontrado', 'Ele pode ter saído do ar ou o endereço está incompleto.', 'aluno-cursos', 'Ver cursos');
  const p = progressoCurso(c), fila = aulasVisiveis(c), prox = fila.find(a => !Eu.d.progresso[a.id]?.feita) || fila[0];
  const total = aulasNoAr(c).reduce((s, a) => s + (a.dur || 0), 0), completo = p.total > 0 && p.feitas === p.total;
  let n = 0;
  return moldura(MENU_ALUNO, 'aluno-cursos', `
    <section class="continuar">${imgCurso(c)}<div><a class="link-seta" href="#aluno-cursos" style="color:var(--lima);width:fit-content;position:relative;z-index:2">${ico('voltar')} Cursos</a><span class="olho">${esc(c.cat || 'Capacitação')}</span><h1>${esc(c.titulo)}</h1><p>${esc(c.desc)}</p>
      ${c.status === 'rascunho' ? '<span class="tag ambar" style="width:fit-content">Curso em rascunho, só a equipe vê</span>' : ''}
      ${p.total ? `<div class="barra" style="color:#fff;max-width:340px"><i style="--v:${p.pct}%;background:var(--lima)"></i></div><p style="font-size:14px">${p.feitas} de ${p.total} aulas concluídas${total ? ' · ' + duracao(total) + ' de conteúdo' : ''}</p>` : ''}
      ${prox ? `<a class="cobre" href="#aula-${esc(prox.id)}" aria-label="Assistir: ${esc(prox.titulo)}"></a>` : ''}</div>${prox ? `<span class="botao-play">${ico('play')}</span>` : ''}</section>
    ${completo ? `<section class="festa concluiu">${ico('ok')}<div><h3>Você concluiu este curso.</h3><p>Parabéns pela dedicação. Se precisar, gere um comprovante simples de conclusão.</p></div><button class="bt bt-verde bt-p" data-acao="comprovante" data-id="${esc(c.id)}">${ico('certidao')}<span>Comprovante de conclusão</span></button></section>` : ''}
    <div style="display:grid;gap:14px">${c.modulos.map((m, i) => { const noAr = m.aulas.filter(a => aulaVisivel(a, c)).length; return `<details class="modulo rv" style="--d:${i}" open><summary><span class="num">${String(i + 1).padStart(2, '0')}</span><h2>${esc(m.titulo)}</h2><span class="miudo">${noAr ? noAr + (noAr === 1 ? ' aula' : ' aulas') : 'Em breve'}</span>${ico('baixo')}</summary>
      ${m.aulas.map(a => {
        const pr = Eu.d.progresso[a.id]; n++;
        return aulaVisivel(a, c) ? `<a class="aula-linha ${pr?.feita ? 'feita' : ''}" href="#aula-${esc(a.id)}">${miniatura(a, n, pr?.feita ? 'ok' : 'play')}<div><strong>${esc(a.titulo)}</strong><small>${[a.status !== 'publicado' ? 'Rascunho, só a equipe vê' : '', duracao(a.dur), a.indice?.length ? a.indice.length + ' trechos no índice' : '', pr?.t && !pr.feita ? 'parou em ' + tempo(pr.t) : ''].filter(Boolean).join(' · ')}</small></div>${ico('seta')}</a>`
          : `<div class="aula-linha breve">${miniatura(a, n, 'relogio')}<div><strong>${esc(a.titulo)}</strong><small>Aula em preparação</small></div><span class="tag cinza">Em breve</span></div>`;
      }).join('') || '<div class="aula-linha breve"><span></span><div><small>Nenhuma aula neste módulo ainda.</small></div></div>'}</details>`; }).join('')}</div>`);
}
/* Comprovante de conclusão: simples, impresso pelo próprio participante. O certificado oficial depende do cadastro individual. */
function comprovanteHTML(c, nome) {
  const aulas = aulasNoAr(c), total = aulas.reduce((s, a) => s + (a.dur || 0), 0);
  return `<div class="comprovante"><small>ARPEN Pernambuco · ARPEN Capacita</small><h2>Comprovante de conclusão</h2>
    <p>Registramos que <strong>${esc(nome.trim() || 'Participante')}</strong> concluiu todas as aulas do curso</p><h3>${esc(c.titulo)}</h3>
    <p>${aulas.length} ${aulas.length === 1 ? 'aula' : 'aulas'}${total ? ' · ' + duracao(total) + ' de vídeo' : ''} · concluído em ${dataBR(Eu.d.concluidos[c.id] || hojeLocal())}</p>
    <p class="miudo">Comprovante simples, gerado pelo próprio participante no portal, sem verificação. O certificado oficial depende do cadastro individual dos participantes.</p></div>`;
}
function abrirComprovante(id) {
  const c = Banco.dados.cursos.find(x => x.id === id);
  if (!c || progressoCurso(c).pct !== 100) return aviso('Conclua todas as aulas para gerar o comprovante.');
  janela(`<h2>Comprovante de conclusão</h2><label class="campo"><span>Nome que vai no comprovante</span><input id="comp-nome" data-id="${esc(id)}" autocomplete="name" value="${esc(Eu.d.nome)}" placeholder="Seu nome completo"></label>
    <div id="comp-previa">${comprovanteHTML(c, Eu.d.nome)}</div>
    <div class="acoes">${PREVIA ? '<span class="miudo">A impressão funciona no site publicado.</span>' : `<button class="bt bt-verde" data-acao="imprimir-comprovante" data-id="${esc(id)}">${ico('imprimir')}<span>Imprimir ou salvar em PDF</span></button>`}</div>`, 'larga');
}

/* ---------- Sala de aula ---------- */
let Sala = null; // { aula, curso, fila, pos, player, aba }
function telaAula(id) {
  const achado = acharAula(id);
  if (!achado || !aulaVisivel(achado.aula, achado.curso)) return naoAchei(MENU_ALUNO, 'aluno-cursos', 'play', 'Aula não disponível', 'Ela pode ter saído do ar ou ainda está em preparação.', 'aluno-cursos', 'Ver cursos');
  const { curso, aula } = achado, fila = aulasVisiveis(curso), pos = fila.findIndex(a => a.id === aula.id), feita = Eu.d.progresso[aula.id]?.feita;
  const rascunho = aula.status !== 'publicado' ? 'Aula em rascunho, só a equipe vê' : curso.status === 'rascunho' ? 'Curso em rascunho, só a equipe vê' : '';
  Sala = { aula, curso, fila, pos, aba: aula.indice?.length ? 'indice' : 'aulas', player: null };
  const aba = (k, i, t) => `<button data-aba="${k}" role="tab" id="aba-${k}" aria-controls="painel-corpo" aria-selected="false">${ico(i)} ${t}</button>`;
  return moldura(MENU_ALUNO, 'aluno-cursos', `<div class="sala">
    <div class="sala-principal">
      <div id="player-ponto"></div>
      <div class="aula-topo"><div><a class="link-seta" href="#curso-${esc(curso.id)}" style="width:fit-content;font-size:14px">${ico('voltar')} ${esc(curso.titulo)}</a><h1>${esc(aula.titulo)}</h1><div class="nt-meta"><span class="tag ${aula.video.tipo === 'youtube' ? 'rubro' : ''}">${ico(aula.video.tipo === 'youtube' ? 'youtube' : 'filme')} ${aula.video.tipo === 'youtube' ? 'YouTube' : 'Vídeo'}</span><span>Aula ${pos + 1} de ${fila.length}</span>${rascunho ? `<span class="tag ambar">${rascunho}</span>` : ''}</div></div>
        <div class="acoes"><button class="bt bt-linha bt-p bt-feito ${feita ? 'on' : ''}" id="bt-feita" data-acao="aula-feita" aria-pressed="${!!feita}">${ico('ok')}<span>${feita ? 'Concluída' : 'Marcar como concluída'}</span></button>
          ${fila[pos - 1] ? `<a class="bt bt-linha bt-p" href="#aula-${esc(fila[pos - 1].id)}">${ico('voltar')}<span>Aula anterior</span></a>` : ''}${fila[pos + 1] ? `<a class="bt bt-verde bt-p" href="#aula-${esc(fila[pos + 1].id)}"><span>Próxima aula</span>${ico('seta')}</a>` : ''}</div></div>
      ${aula.desc ? `<div class="bloco"><h2>Sobre esta aula</h2><div style="display:grid;gap:10px;color:var(--mudo)">${paragrafos(aula.desc)}</div></div>` : ''}
      ${aula.anexos?.length ? `<div class="bloco"><h2>Materiais da aula</h2><div class="tarefas">${aula.anexos.filter(x => linkSeguro(x.url)).map(x => `<a class="tarefa tudo-certo" target="_blank" rel="noopener noreferrer" href="${esc(linkSeguro(x.url))}">${ico('baixar')}<span>${esc(x.titulo || x.url)}</span>${ico('fora')}</a>`).join('')}</div></div>` : ''}
      <div class="atalhos-tecla"><span><kbd>Espaço</kbd>tocar ou pausar</span><span><kbd>←</kbd><kbd>→</kbd>10 segundos</span><span><kbd>F</kbd>tela cheia</span><span><kbd>N</kbd>anotar neste ponto</span><span><kbd>↑</kbd><kbd>↓</kbd>volume, com o vídeo selecionado</span></div>
    </div>
    <aside class="painel-aula" aria-label="Índice, aulas e anotações"><div class="painel-abas" role="tablist" aria-label="Painel da aula">${aba('indice', 'lista', 'Índice')}${aba('aulas', 'play', 'Aulas')}${aba('notas', 'nota', 'Anotações')}</div>
      <div class="painel-corpo" id="painel-corpo" role="tabpanel" tabindex="-1"></div></aside></div>`);
}
const notasDaAula = () => (Eu.d.notas[Sala.aula.id] || []).slice().sort((a, b) => a.t - b.t);
function pintarPainelAula() {
  const { aula, curso, aba, fila } = Sala, corpo = $('#painel-corpo');
  if (!corpo) return;
  $$('.painel-abas button').forEach(b => { const on = b.dataset.aba === aba; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  corpo.setAttribute('aria-labelledby', 'aba-' + aba);
  if (aba === 'indice') {
    const fora = PREVIA && aula.video.tipo === 'youtube';
    corpo.innerHTML = aula.indice?.length ? `${aula.indice.length > 6 ? `<div class="ind-busca"><input id="busca-indice" type="search" placeholder="Buscar no índice" aria-label="Buscar no índice"></div>` : ''}` + aula.indice.map((c, i) => fora
      ? `<a class="ind" data-i="${i}" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${esc(aula.video.id)}&t=${+c.t}s"><time>${tempo(c.t)}</time><span>${esc(c.titulo)}</span></a>`
      : `<button class="ind" data-ir="${+c.t}" data-i="${i}"><time>${tempo(c.t)}</time><span>${esc(c.titulo)}</span><i></i></button>`).join('')
      : `<div class="vazio" style="border:0">${ico('lista')}<b>Sem índice nesta aula.</b>Quando a equipe cadastrar os trechos, você pula direto para cada assunto.</div>`;
    Sala.player && marcarTrecho(Sala.player.estado.t, Sala.player.estado.dur);
  } else if (aba === 'aulas') {
    let n = 0;
    corpo.innerHTML = curso.modulos.map(m => {
      const linhas = m.aulas.filter(a => fila.includes(a)).map(a => { n++; const f = Eu.d.progresso[a.id]?.feita; return `<a class="fila ${a.id === aula.id ? 'on' : ''} ${f ? 'feita' : ''}" href="#aula-${esc(a.id)}" ${a.id === aula.id ? 'aria-current="true"' : ''}><span class="bola">${f ? ico('ok') : n}</span><div><strong>${esc(a.titulo)}</strong><small>${a.status !== 'publicado' ? 'Rascunho · ' : ''}${duracao(a.dur) || (a.video.tipo === 'youtube' ? 'YouTube' : 'Vídeo')}</small></div></a>`; }).join('');
      return linhas ? `<div class="fila-mod">${esc(m.titulo)}</div>${linhas}` : '';
    }).join('');
    $('.fila.on', corpo)?.scrollIntoView({ block: 'nearest' });
  } else {
    const notas = notasDaAula();
    corpo.innerHTML = `<form class="nota-nova" id="nota-form"><textarea id="nota-texto" placeholder="Escreva uma anotação. Ela guarda o ponto do vídeo em que você está." aria-label="Nova anotação"></textarea><button class="bt bt-verde bt-p" type="submit">${ico('mais')}<span>Anotar em <b id="nota-tempo">${tempo(Sala.player?.estado.t || 0)}</b></span></button></form>
      ${notas.map(n => `<div class="nota-item"><header><button class="tag" data-ir="${+n.t}" aria-label="Ir para ${tempo(n.t)}">${ico('play')} ${tempo(n.t)}</button><button class="mini perigo" data-apagar-nota="${esc(n.id)}" aria-label="Apagar anotação">${ico('lixo')}</button></header><p>${esc(n.texto)}</p></div>`).join('') || '<p class="miudo" style="padding:6px 4px">Suas anotações ficam salvas neste navegador e só você vê.</p>'}
      ${notas.length ? `<div class="notas-pe"><button class="fantasma" data-acao="notas-baixar">${ico('baixar')} Baixar anotações</button>${PREVIA ? '' : `<button class="fantasma" data-acao="notas-imprimir">${ico('imprimir')} Imprimir</button>`}</div>` : ''}`;
  }
}
function notasEmTexto() {
  const { aula, curso } = Sala;
  return `Anotações da aula: ${aula.titulo}\nCurso: ${curso.titulo}\n\n` + notasDaAula().map(n => `[${tempo(n.t)}] ${n.texto}`).join('\n\n') + '\n';
}
const notasEmHTML = () => `<div class="folha-notas"><small>ARPEN Pernambuco · ARPEN Capacita</small><h2>${esc(Sala.aula.titulo)}</h2><p>${esc(Sala.curso.titulo)} · anotações${primeiroNome() ? ' de ' + esc(Eu.d.nome) : ''}</p>${notasDaAula().map(n => `<div><b>${tempo(n.t)}</b><p>${esc(n.texto)}</p></div>`).join('')}</div>`;
function marcarTrecho(t, dur) {
  const indice = Sala?.aula.indice || [];
  let atual = -1;
  indice.forEach((c, i) => { if (t + .25 >= c.t) atual = i; });
  if (Sala.aba === 'indice') $$('#painel-corpo .ind').forEach(el => {
    const i = +el.dataset.i, ativo = i === atual;
    el.classList.toggle('on', ativo); el.classList.toggle('passou', i < atual);
    const fim = indice[i + 1]?.t ?? dur ?? 0, barra = $('i', el);
    if (barra) barra.style.setProperty('--v', ativo && fim > indice[i].t ? Math.min(100, (t - indice[i].t) / (fim - indice[i].t) * 100) + '%' : '0%');
    if (ativo && Sala.trechoVisto !== i) { Sala.trechoVisto = i; el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  });
  const nt = $('#nota-tempo'); if (nt) nt.textContent = tempo(t);
  return atual >= 0 ? indice[atual].titulo : '';
}
function iniciarSala() {
  const { aula, fila, pos } = Sala, salvo = Eu.d.progresso[aula.id];
  const prog = () => Eu.d.progresso[aula.id] || (Eu.d.progresso[aula.id] = { t: 0, d: 0, feita: false, visto: 0, manual: false });
  Eu.d.ultima = aula.id; Eu.gravar();
  Sala.player = criarPlayer($('#player-ponto'), aula, {
    inicio: salvo && !salvo.feita && salvo.d && salvo.t < salvo.d - 8 ? salvo.t : 0,
    proxima: fila[pos + 1] || null, capa: capaCurso(Sala.curso),
    /* A conclusão automática conta o tempo realmente assistido (não a posição da barra): pular para o fim não conclui.
       Quem desmarcou à mão não é remarcado sozinho. */
    aoTempo(t, dur, tocando) {
      marcarTrecho(t, dur);
      const p = prog(), passo = t - (Sala.tAntes ?? t);
      Sala.tAntes = t;
      if (tocando && passo > 0 && passo < 3) p.visto = Math.min((p.visto || 0) + passo, dur || Infinity);
      p.t = t; if (dur) p.d = dur;
      if (dur && !p.feita && !p.manual && p.visto >= dur * .8) { p.feita = true; pintarFeita(); }
      if (!Sala.gravouEm || Date.now() - Sala.gravouEm > 4000) { Sala.gravouEm = Date.now(); Eu.gravar(); }
    },
    aoPausar() { Eu.gravar(); },
    aoAcabar() { const p = prog(); if (!p.feita && !p.manual && p.d && p.visto >= p.d * .8) { p.feita = true; pintarFeita(); } },
  });
  pintarPainelAula();
}
function pintarFeita() {
  const b = $('#bt-feita'), f = Eu.d.progresso[Sala.aula.id]?.feita, c = Sala.curso;
  if (b) { b.classList.toggle('on', !!f); b.setAttribute('aria-pressed', !!f); $('span', b).textContent = f ? 'Concluída' : 'Marcar como concluída'; }
  /* Guarda o dia em que o curso ficou completo (vai no comprovante) e avisa uma vez. */
  const p = progressoCurso(c);
  if (p.total && p.feitas === p.total) { if (!Eu.d.concluidos[c.id]) { Eu.d.concluidos[c.id] = hojeLocal(); if (c.status !== 'rascunho') aviso('Você concluiu o curso. O comprovante fica na página do curso.', { rotulo: 'Ver', fazer: () => { location.hash = 'curso-' + c.id; } }); } }
  else delete Eu.d.concluidos[c.id];
  Eu.gravar();
  if (Sala.aba === 'aulas') pintarPainelAula();
}

/* ---------- Reprodutor: o mesmo controle para arquivo de vídeo e para YouTube ---------- */
const VELOCIDADES = [0.75, 1, 1.25, 1.5, 1.75, 2];
function criarPlayer(ponto, aula, op = {}) {
  const v = aula.video, yt = v.tipo === 'youtube', indice = aula.indice || [];
  const E = { t: op.inicio || 0, dur: aula.dur || 0, tocando: false, carga: 0, vol: Eu.d.volume || 1, mudo: false, vel: Eu.d.velocidade || 1, pronto: false };
  const capa = yt ? `url('https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg'),` : '';
  ponto.innerHTML = `<div class="pl" id="pl" tabindex="0" role="group" aria-label="Reprodutor de vídeo">
    ${yt ? '' : `<video playsinline preload="metadata" src="${esc(v.url)}"></video>`}
    <div class="pl-toque"></div>
    <button type="button" class="pl-capa" aria-label="Tocar o vídeo" style="background-image:${capa}url('${esc(op.capa || 'img/generica.svg')}')"><span class="botao-play">${ico('play')}</span></button>
    <div class="pl-centro">${ico('play')}</div><div class="pl-gira"></div>
    <div class="pl-controles">
      <div class="pl-trecho"></div>
      <div class="pl-linha" role="slider" tabindex="0" aria-label="Posição do vídeo" aria-valuemin="0"><div class="pl-trilho"><div class="pl-carga"></div><div class="pl-feito"></div><span class="pl-cortes"></span></div><div class="pl-dica"></div></div>
      <div class="pl-botoes">
        <button class="pl-b cheio" data-pl="alterna" aria-label="Tocar ou pausar">${ico('play')}</button>
        <button class="pl-b" data-pl="volta" aria-label="Voltar 10 segundos">${ico('volta10')}<small>10</small></button>
        <button class="pl-b" data-pl="avanca" aria-label="Avançar 10 segundos">${ico('avanca10')}<small>10</small></button>
        <span class="pl-vol"><button class="pl-b" data-pl="mudo" aria-label="Som">${ico('volume')}</button><input type="range" id="pl-volume" min="0" max="1" step="0.05" value="${E.vol}" aria-label="Volume"></span>
        <span class="pl-tempo"><b>0:00</b> <span>/ 0:00</span></span><span class="vao"></span>
        <button class="pl-b txt" data-pl="menu" aria-label="Velocidade e opções" aria-haspopup="menu" aria-expanded="false">${E.vel}×</button>
        ${yt ? '' : `<button class="pl-b some" data-pl="pip" aria-label="Janela flutuante">${ico('pip')}</button>`}
        <button class="pl-b" data-pl="tela" aria-label="Tela cheia">${ico('tela')}</button>
      </div></div></div>`;
  const pl = $('.pl', ponto), video = $('video', pl), linha = $('.pl-linha', pl), q = s => $(s, pl);
  let quadro = null, ocioso, ytOuvindo = null, ytFalhou = null, fim = null, vivo = true, ultimoAviso = 0, arrastando = false, ponteiro = 'mouse', toqueTimer = null;
  /* Em celular e tablet o YouTube costuma barrar o início comandado de fora: ali o vídeo já abre com os controles do próprio YouTube. */
  if (yt && matchMedia('(pointer: coarse)').matches) pl.classList.add('yt-nativo');

  if (yt && PREVIA) {
    pl.insertAdjacentHTML('beforeend', `<div class="pl-previa" style="background-image:linear-gradient(rgba(4,38,29,.86),rgba(4,38,29,.94)),url('${img('recife')}')"><div>${ico('youtube')}<h3>O vídeo do YouTube toca aqui no site publicado</h3><p>Esta prévia não consegue incorporar o YouTube. No site hospedado, o vídeo roda neste reprodutor com o índice clicável ao lado. Por enquanto, os trechos do índice abrem direto no YouTube.</p><a class="bt bt-lima bt-p" target="_blank" rel="noopener noreferrer" href="${esc(linkDoVideo(v))}"><span>Abrir no YouTube</span>${ico('fora')}</a></div></div>`);
  }

  /* --- comandos para as duas fontes --- */
  const mandaYT = (func, ...args) => quadro?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  const C = {
    tocar() { if (yt) { if (!quadro) return montarYT(true); mandaYT('playVideo'); } else video.play().catch(() => {}); },
    pausar() { yt ? mandaYT('pauseVideo') : video.pause(); },
    ir(t) {
      t = Math.max(0, Math.min(t, (E.dur || 1e9) - .2)); E.t = t; pl.classList.add('iniciou');
      if (yt) { if (!quadro || (!E.pronto && pl.classList.contains('yt-nativo'))) return montarYT(true); mandaYT('seekTo', t, true); } else video.currentTime = t;
      pintar(); op.aoTempo?.(E.t, E.dur, false);
    },
    /* Volume zero não é guardado: a próxima aula não abre muda, e tirar o mudo volta ao último volume audível. */
    volume(n) {
      E.vol = Math.max(0, Math.min(1, n)); E.mudo = E.vol === 0;
      if (E.vol > 0) { E.ultimoVol = E.vol; Eu.d.volume = E.vol; Eu.gravar(); }
      if (yt) { mandaYT('setVolume', E.vol * 100); mandaYT(E.mudo ? 'mute' : 'unMute'); } else { video.volume = E.vol; video.muted = E.mudo; }
      pintar();
    },
    mudo() { if (E.mudo && !E.vol) return C.volume(E.ultimoVol || .5); E.mudo = !E.mudo; if (yt) mandaYT(E.mudo ? 'mute' : 'unMute'); else video.muted = E.mudo; pintar(); },
    velocidade(n) { E.vel = n; yt ? mandaYT('setPlaybackRate', n) : (video.playbackRate = n); Eu.d.velocidade = n; Eu.gravar(); q('[data-pl="menu"]').textContent = n + '×'; },
  };
  const pisca = icone => { const c = q('.pl-centro'); c.innerHTML = ico(icone); c.classList.remove('pulsa'); void c.offsetWidth; c.classList.add('pulsa'); };
  function alterna() { pl.classList.add('iniciou'); pisca(E.tocando ? 'pausa' : 'play'); E.tocando ? C.pausar() : C.tocar(); }
  function pulo(seg) { pisca(seg < 0 ? 'volta10' : 'avanca10'); C.ir(E.t + seg); }

  /* --- YouTube por mensagens (sem carregar script externo), pelo endereço sem cookies --- */
  function montarYT(tocar, nativo = pl.classList.contains('yt-nativo')) {
    if (PREVIA) return;
    quadro?.remove(); q('.pl-erro')?.remove();
    const origem = location.origin.startsWith('http') ? '&origin=' + encodeURIComponent(location.origin) : '';
    quadro = document.createElement('iframe');
    quadro.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; quadro.allowFullscreen = true; quadro.title = aula.titulo;
    quadro.src = `https://www.youtube-nocookie.com/embed/${v.id}?enablejsapi=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&controls=${nativo ? 1 : 0}&disablekb=${nativo ? 0 : 1}&fs=${nativo ? 1 : 0}&autoplay=${tocar ? 1 : 0}&start=${Math.floor(E.t)}${origem}`;
    pl.prepend(quadro); pl.classList.add('iniciou'); pl.classList.toggle('yt-nativo', nativo); pl.classList.toggle('carregando', !nativo);
    E.pronto = false;
    let n = 0;
    clearInterval(ytOuvindo); clearTimeout(ytFalhou);
    const este = quadro;
    este.addEventListener('load', () => {
      if (!vivo || quadro !== este) return;
      ytOuvindo = setInterval(() => { if (E.pronto || ++n > 60 || !vivo || quadro !== este) return clearInterval(ytOuvindo); este.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'arpen', channel: 'widget' }), '*'); }, 250);
      if (tocar && !nativo) vigiarYT(); // o prazo conta depois que o quadro carregou, para rede lenta não ser confundida com bloqueio
    });
  }
  /* Se o navegador não deixar comandar o vídeo, mostramos os controles do próprio YouTube. */
  function vigiarYT() { clearTimeout(ytFalhou); if (pl.classList.contains('yt-nativo')) return; ytFalhou = setTimeout(() => { if (vivo && !E.tocando && !E.jaTocou && !q('.pl-erro')) { montarYT(false, true); pl.classList.remove('carregando'); aviso('Toque no vídeo para iniciar.'); } }, 12000); }
  const ERROS_YT = { 2: 'O endereço deste vídeo do YouTube parece incompleto.', 5: 'O YouTube não conseguiu tocar este vídeo aqui.', 100: 'Este vídeo foi removido ou é privado no YouTube.', 101: 'O dono deste vídeo não permite que ele toque fora do YouTube.', 150: 'O dono deste vídeo não permite que ele toque fora do YouTube.' };
  function ouvirYT(ev) {
    if (!quadro || ev.source !== quadro.contentWindow) return;
    let m; try { m = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data; } catch { return; }
    if (m?.event === 'onError') { clearTimeout(ytFalhou); return erroVideo(ERROS_YT[m.info] || 'Não foi possível carregar este vídeo do YouTube.'); }
    const i = m?.info; if (!i || typeof i !== 'object') return;
    if (!E.pronto) { E.pronto = true; pl.classList.remove('carregando'); mandaYT('addEventListener', 'onError'); mandaYT('setVolume', E.vol * 100); if (E.vel !== 1) mandaYT('setPlaybackRate', E.vel); }
    if (typeof i.duration === 'number' && i.duration) { E.dur = i.duration; lembrarDuracao(); }
    if (typeof i.currentTime === 'number' && !arrastando) E.t = i.currentTime;
    if (typeof i.videoLoadedFraction === 'number') E.carga = i.videoLoadedFraction;
    if (typeof i.muted === 'boolean') E.mudo = i.muted;
    if (typeof i.playbackRate === 'number') { E.vel = i.playbackRate; q('[data-pl="menu"]').textContent = E.vel + '×'; }
    if (typeof i.playerState === 'number') {
      const antes = E.tocando;
      E.tocando = i.playerState === 1 || i.playerState === 3;
      if (!pl.classList.contains('yt-nativo')) pl.classList.toggle('carregando', i.playerState === 3);
      if (i.playerState === 1) { E.jaTocou = true; clearTimeout(ytFalhou); fecharFim(); }
      if (antes && !E.tocando) op.aoPausar?.();
      if (i.playerState === 0) acabou();
    }
    pintar(); avisarTempo();
  }
  /* A duração descoberta fica guardada no conteúdo só quando quem assiste é a equipe: o participante nunca grava conteúdo. */
  function lembrarDuracao() {
    if (!E.dur || Math.abs((aula.dur || 0) - E.dur) <= 1) return;
    aula.dur = Math.round(E.dur); cortes();
    const salva = ehEquipe() && acharAula(aula.id)?.aula;
    if (salva) { salva.dur = aula.dur; Banco.gravar(); }
  }
  function avisarTempo(forca) { if (forca || Date.now() - ultimoAviso > 220) { ultimoAviso = Date.now(); op.aoTempo?.(E.t, E.dur, E.tocando); } }
  function erroVideo(texto) {
    pl.classList.remove('carregando'); pl.classList.add('iniciou'); q('.pl-erro')?.remove();
    pl.insertAdjacentHTML('beforeend', `<div class="pl-erro" role="alert"><div>${ico('filme')}<h3>${esc(texto)}</h3><p>${ehEquipe() ? 'Confira o link do vídeo no painel da equipe.' : 'Confira sua internet e tente de novo. Se continuar, avise a equipe.'}</p><div class="acoes" style="justify-content:center"><button class="bt bt-lima bt-p" data-pl="de-novo"><span>Tentar de novo</span></button>${yt ? `<a class="bt bt-claro bt-p" target="_blank" rel="noopener noreferrer" href="${esc(linkDoVideo(v))}"><span>Abrir no YouTube</span>${ico('fora')}</a>` : ''}</div></div></div>`);
  }
  function deNovo() {
    q('.pl-erro')?.remove();
    if (yt) return montarYT(true);
    const t = E.t; pl.classList.add('carregando');
    video.addEventListener('loadedmetadata', () => { if (t) video.currentTime = t; }, { once: true });
    video.load(); video.play().catch(() => {});
  }

  /* --- pintura --- */
  function cortes() { q('.pl-cortes').innerHTML = E.dur ? indice.filter(c => c.t > 0 && c.t < E.dur).map(c => `<i class="pl-corte" style="left:${c.t / E.dur * 100}%"></i>`).join('') : ''; }
  function pintar() {
    const pct = E.dur ? Math.min(100, E.t / E.dur * 100) : 0;
    q('.pl-feito').style.width = pct + '%'; q('.pl-carga').style.width = E.carga * 100 + '%';
    q('.pl-tempo').innerHTML = `<b>${tempo(E.t)}</b> <span>/ ${tempo(E.dur)}</span>`;
    const bt = q('[data-pl="alterna"]'); bt.innerHTML = ico(E.tocando ? 'pausa' : 'play'); bt.setAttribute('aria-label', E.tocando ? 'Pausar' : 'Tocar');
    const som = q('[data-pl="mudo"]'), calado = E.mudo || !E.vol; som.innerHTML = ico(calado ? 'mudo' : 'volume'); som.setAttribute('aria-label', calado ? 'Ligar o som' : 'Desligar o som');
    if (document.activeElement !== q('#pl-volume')) q('#pl-volume').value = calado ? 0 : E.vol;
    pl.classList.toggle('tocando', E.tocando);
    linha.setAttribute('aria-valuemax', Math.round(E.dur)); linha.setAttribute('aria-valuenow', Math.round(E.t)); linha.setAttribute('aria-valuetext', tempo(E.t));
    let nome = ''; indice.forEach(c => { if (E.t + .25 >= c.t) nome = c.titulo; });
    q('.pl-trecho').textContent = nome;
  }
  /* Fim da aula: mostra a próxima e conta 8 s, mas só se a pessoa não estiver escrevendo, em tela cheia ou em outra aba.
     Qualquer tecla ou toque fora do botão cancela a contagem (o cartão fica, sem trocar sozinho). */
  function acabou() {
    E.tocando = false; pintar(); avisarTempo(true); op.aoAcabar?.();
    if (!op.proxima || q('.pl-fim')) return;
    const ocupado = () => !!document.activeElement?.closest?.('input, textarea, select') || !!$('#nota-texto')?.value.trim() || document.hidden || emCheia() || $('#janela').open;
    const contar = !ocupado();
    let s = 8;
    pl.insertAdjacentHTML('beforeend', `<div class="pl-fim"><div><small>A seguir</small><h3>${esc(op.proxima.titulo)}</h3><div class="acoes" style="justify-content:center"><a class="bt bt-lima bt-p" href="#aula-${esc(op.proxima.id)}"><span>Assistir agora${contar ? ` <span id="pl-conta">(${s})</span>` : ''}</span>${ico('seta')}</a><button class="bt bt-claro bt-p" data-pl="ficar"><span>Ficar nesta aula</span></button></div></div></div>`);
    if (!contar) return;
    fim = setInterval(() => {
      if (!vivo || ocupado()) return pararContagem();
      s--; const c = q('#pl-conta'); if (c) c.textContent = `(${s})`;
      if (s <= 0) { pararContagem(); location.hash = 'aula-' + op.proxima.id; }
    }, 1000);
    document.addEventListener('keydown', pararContagem, true); document.addEventListener('pointerdown', pararContagem, true);
  }
  function pararContagem(ev) {
    if (ev?.target?.closest?.('.pl-fim a')) return;
    clearInterval(fim); fim = null; q('#pl-conta')?.remove();
    document.removeEventListener('keydown', pararContagem, true); document.removeEventListener('pointerdown', pararContagem, true);
  }
  function fecharFim() { pararContagem(); q('.pl-fim')?.remove(); }
  function acordar() { pl.classList.remove('ocioso'); clearTimeout(ocioso); ocioso = setTimeout(() => !q('.pl-menu') && pl.classList.add('ocioso'), 2800); }
  function fecharMenu(devolveFoco) {
    const m = q('.pl-menu'); if (!m) return false;
    const tinhaFoco = m.contains(document.activeElement);
    m.remove(); const b = q('[data-pl="menu"]'); b.setAttribute('aria-expanded', 'false');
    if (devolveFoco || tinhaFoco) b.focus();
    return true;
  }
  function menu() {
    if (fecharMenu()) return;
    q('.pl-controles').insertAdjacentHTML('beforebegin', `<div class="pl-menu" role="menu" aria-label="Velocidade e opções"><small>Velocidade</small>${VELOCIDADES.map(n => `<button role="menuitemradio" aria-checked="${E.vel === n}" data-vel="${n}" class="${E.vel === n ? 'on' : ''}">${n === 1 ? 'Normal' : n + '×'}${E.vel === n ? ico('ok') : ''}</button>`).join('')}${yt ? `<small>YouTube</small><button role="menuitem" data-pl="nativo">Usar controles do YouTube</button>` : ''}</div>`);
    q('[data-pl="menu"]').setAttribute('aria-expanded', 'true');
    (q('.pl-menu .on') || q('.pl-menu button')).focus();
    acordar();
  }
  const foraDoMenu = ev => { if (q('.pl-menu') && !pl.contains(ev.target)) fecharMenu(); };

  /* --- tela cheia: a do navegador; onde ela não existe (YouTube no iPhone), o vídeo ocupa a janela inteira --- */
  const emCheia = () => document.fullscreenElement === pl || pl.classList.contains('cheia-falsa');
  function pintarCheia() { const b = q('[data-pl="tela"]'); b.innerHTML = ico(emCheia() ? 'telasai' : 'tela'); b.setAttribute('aria-label', emCheia() ? 'Sair da tela cheia' : 'Tela cheia'); }
  function falsa(liga) { pl.classList.toggle('cheia-falsa', liga); document.documentElement.classList.toggle('sem-rolar', liga); pintarCheia(); }
  function telaCheia() {
    if (document.fullscreenElement) return document.exitFullscreen().catch(() => {});
    if (pl.classList.contains('cheia-falsa')) return falsa(false);
    if (pl.requestFullscreen) return pl.requestFullscreen().then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => falsa(true));
    if (video?.webkitEnterFullscreen) { try { return video.webkitEnterFullscreen(); } catch { /* cai na tela cheia da página */ } }
    falsa(true);
  }
  const aoMudarCheia = () => { if (!document.fullscreenElement) screen.orientation?.unlock?.(); pintarCheia(); };
  document.addEventListener('fullscreenchange', aoMudarCheia);

  /* --- eventos --- */
  if (video) {
    video.volume = E.vol; video.playbackRate = E.vel;
    video.addEventListener('loadedmetadata', () => { E.dur = video.duration; E.pronto = true; if (op.inicio && !video.currentTime) video.currentTime = op.inicio; lembrarDuracao(); cortes(); pintar(); });
    video.addEventListener('timeupdate', () => { if (!arrastando) E.t = video.currentTime; pintar(); avisarTempo(); });
    video.addEventListener('progress', () => { try { E.carga = video.buffered.length ? video.buffered.end(video.buffered.length - 1) / video.duration : 0; } catch { /* sem buffer */ } pintar(); });
    video.addEventListener('play', () => { E.tocando = true; fecharFim(); q('.pl-erro')?.remove(); pintar(); acordar(); });
    video.addEventListener('pause', () => { E.tocando = false; pintar(); op.aoPausar?.(); });
    video.addEventListener('waiting', () => pl.classList.add('carregando'));
    ['playing', 'canplay', 'seeked'].forEach(e => video.addEventListener(e, () => pl.classList.remove('carregando')));
    video.addEventListener('ended', acabou);
    video.addEventListener('error', () => { if (vivo && video.getAttribute('src')) erroVideo('Não foi possível carregar este vídeo.'); });
  } else window.addEventListener('message', ouvirYT);

  const pontoDaLinha = ev => { const r = linha.getBoundingClientRect(); return Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)); };
  function dica(ev) {
    const f = pontoDaLinha(ev), t = f * E.dur, d = q('.pl-dica');
    let nome = ''; indice.forEach(c => { if (t >= c.t) nome = c.titulo; });
    d.innerHTML = `${nome ? `<b>${esc(nome)}</b>` : ''}${tempo(t)}`;
    const r = linha.getBoundingClientRect(), meio = d.offsetWidth / 2;
    d.style.left = Math.max(meio, Math.min(r.width - meio, f * r.width)) + 'px';
    return t;
  }
  linha.addEventListener('pointermove', ev => { const t = dica(ev); if (arrastando) { E.t = t; pintar(); } });
  linha.addEventListener('pointerdown', ev => { if (!E.dur) return; arrastando = true; linha.classList.add('arrasta'); linha.setPointerCapture(ev.pointerId); E.t = dica(ev); pintar(); });
  const soltar = ev => { if (!arrastando) return; arrastando = false; linha.classList.remove('arrasta'); C.ir(dica(ev)); };
  linha.addEventListener('pointerup', soltar); linha.addEventListener('pointercancel', soltar);
  linha.addEventListener('keydown', ev => {
    const passo = { ArrowRight: 5, ArrowLeft: -5, ArrowUp: 5, ArrowDown: -5 }[ev.key];
    if (passo) C.ir(E.t + passo); else if (ev.key === 'Home') C.ir(0); else if (ev.key === 'End' && E.dur) C.ir(E.dur - 1); else return;
    ev.stopPropagation(); ev.preventDefault(); acordar();
  });
  q('#pl-volume').addEventListener('input', ev => C.volume(+ev.target.value));
  pl.addEventListener('pointerdown', ev => { ponteiro = ev.pointerType || 'mouse'; }, true);
  pl.addEventListener('pointermove', acordar); pl.addEventListener('pointerleave', () => E.tocando && !q('.pl-menu') && pl.classList.add('ocioso'));
  pl.addEventListener('focusin', acordar);
  /* Com o dedo: o primeiro toque só mostra os controles se estiverem escondidos; com eles à vista, um toque pausa ou toca
     e dois toques seguidos pulam 10 s (metade esquerda volta, metade direita avança). Com o mouse, clique pausa e duplo clique abre a tela cheia. */
  q('.pl-toque').addEventListener('click', ev => {
    if (fecharMenu()) return;
    if (ponteiro !== 'touch') { alterna(); return acordar(); }
    const r = pl.getBoundingClientRect(), lado = ev.clientX < r.left + r.width / 2 ? -10 : 10;
    if (toqueTimer) { clearTimeout(toqueTimer); toqueTimer = null; pulo(lado); return acordar(); }
    const escondido = pl.classList.contains('ocioso') && E.tocando;
    acordar();
    toqueTimer = setTimeout(() => { toqueTimer = null; if (vivo && !escondido) alterna(); }, 260);
  });
  q('.pl-toque').addEventListener('dblclick', () => { if (ponteiro !== 'touch') telaCheia(); });
  q('.pl-capa').addEventListener('click', alterna);
  pl.addEventListener('click', ev => {
    const b = ev.target.closest('[data-pl],[data-vel]'); if (!b) return;
    if (b.dataset.vel) { C.velocidade(+b.dataset.vel); return fecharMenu(true); }
    const a = b.dataset.pl;
    if (a === 'alterna') alterna(); else if (a === 'volta') C.ir(E.t - 10); else if (a === 'avanca') C.ir(E.t + 10); else if (a === 'mudo') C.mudo(); else if (a === 'menu') menu();
    else if (a === 'tela') telaCheia(); else if (a === 'ficar') fecharFim(); else if (a === 'de-novo') deNovo();
    else if (a === 'pip') (document.pictureInPictureElement ? document.exitPictureInPicture() : video.requestPictureInPicture?.())?.catch?.(() => aviso('Janela flutuante indisponível neste navegador.'));
    else if (a === 'nativo') { fecharMenu(); montarYT(E.tocando, true); }
  });
  /* Atalhos: só valem com o foco no vídeo ou em lugar nenhum. Com o foco num link, botão ou lista da página, as teclas são da página
     (rolagem, leitor de tela). Volume e números pedem o foco dentro do vídeo. */
  function teclas(ev) {
    if (!vivo || !ev.key || ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const ativo = document.activeElement, noVideo = pl.contains(ativo);
    if (ev.target.closest?.('input, textarea, select, [contenteditable]') || $('#janela').open || $('.gaveta')) return;
    if (ev.key === 'Escape') { if (fecharMenu(true) || (pl.classList.contains('cheia-falsa') && (falsa(false), true))) ev.preventDefault(); return; }
    if (!noVideo && ativo && ativo !== document.body && ativo.id !== 'app') return;
    const itens = $$('.pl-menu button', pl), k = ev.key.toLowerCase();
    if (itens.length && itens.includes(ativo) && (k === 'arrowdown' || k === 'arrowup')) { ev.preventDefault(); return itens[(itens.indexOf(ativo) + (k === 'arrowdown' ? 1 : itens.length - 1)) % itens.length].focus(); }
    let usou = true;
    const iniciou = pl.classList.contains('iniciou'); // antes de dar play, as setas não mexem no tempo por trás da capa
    if (k === ' ' || k === 'k') { if (k === ' ' && (!noVideo || ev.target.closest('button, a'))) return; alterna(); } // espaço fora do vídeo continua rolando a página
    else if ((k === 'arrowright' || k === 'l') && iniciou) C.ir(E.t + 10); else if ((k === 'arrowleft' || k === 'j') && iniciou) C.ir(E.t - 10);
    else if (k === 'arrowup' && noVideo) C.volume(E.vol + .1); else if (k === 'arrowdown' && noVideo) C.volume(E.vol - .1);
    else if (k === 'm') C.mudo(); else if (k === 'f') telaCheia();
    else if (k === 'n') { Sala.aba = 'notas'; pintarPainelAula(); $('#nota-texto')?.focus(); }
    else if (/^[0-9]$/.test(k) && E.dur && noVideo) C.ir(E.dur * k / 10); else usou = false;
    if (usou) { ev.preventDefault(); acordar(); }
  }
  document.addEventListener('keydown', teclas);
  document.addEventListener('pointerdown', foraDoMenu);
  cortes(); pintar();
  if (yt && !PREVIA && E.t > 0) op.aoTempo?.(E.t, E.dur, false);

  return {
    estado: E, ir(t) { fecharFim(); C.ir(t); if (!E.tocando) C.tocar(); }, pausar: C.pausar,
    /* Ao sair da aula: para tudo, solta o arquivo de vídeo e fecha a janela flutuante e a tela cheia. */
    destruir() {
      vivo = false; clearInterval(ytOuvindo); clearTimeout(ytFalhou); clearTimeout(ocioso); clearTimeout(toqueTimer); pararContagem();
      document.removeEventListener('keydown', teclas); document.removeEventListener('pointerdown', foraDoMenu); document.removeEventListener('fullscreenchange', aoMudarCheia); window.removeEventListener('message', ouvirYT);
      document.documentElement.classList.remove('sem-rolar');
      if (video) { if (document.pictureInPictureElement === video) document.exitPictureInPicture().catch(() => {}); video.pause(); video.removeAttribute('src'); video.load(); }
      Eu.gravar();
    },
  };
}

function telaEncontros() {
  const prox = proximosEncontros(), passados = publicados(Banco.dados.encontros).filter(e => fimEncontro(e) <= Date.now()).sort((a, b) => (b.data + b.hora).localeCompare(a.data + a.hora));
  return moldura(MENU_ALUNO, 'aluno-encontros', `${topoApp('Encontros ao vivo', 'Um encontro. <em>Muitas perspectivas.</em>')}
    ${prox.length ? prox.map(cartaoEncontro).join('') : `<div class="vazio">${ico('agenda')}<b>A agenda ganha vida por aqui.</b>Assim que a equipe publicar um encontro, você encontra o tema, a data e o acesso à sala neste espaço.</div>`}
    <div class="numeros">${[['Prepare suas perguntas', 'Traga situações da rotina para enriquecer a conversa.'], ['Participe do encontro', 'Acesse a sala pelo link disponível na agenda.'], ['Leve o aprendizado', 'Consulte os materiais publicados depois da capacitação.']].map((x, i) => `<div class="bloco rv" style="--d:${i}"><h2 style="font-size:22px">${x[0]}</h2><p class="mudo">${x[1]}</p></div>`).join('')}</div>
    ${passados.length ? `<section class="bloco"><h2>Encontros anteriores</h2>${passados.map(e => `<div class="aviso-linha lido"><span class="ponto"></span><div><h3>${esc(e.titulo)}</h3><p>${dataBR(e.data)}${linkSeguro(e.link) ? ` · <a class="fonte" target="_blank" rel="noopener noreferrer" href="${esc(linkSeguro(e.link))}">abrir link</a>` : ''}</p></div></div>`).join('')}</section>` : ''}`);
}
function telaMateriaisAluno() {
  const lista = publicados(Banco.dados.materiais);
  return moldura(MENU_ALUNO, 'aluno-materiais', `${topoApp('Biblioteca de apoio', 'Recursos para <em>levar com você.</em>')}
    ${lista.length ? `<div class="cartoes">${lista.map(cartaoMaterial).join('')}</div>` : `<div class="vazio">${ico('pasta')}<b>Nenhum material publicado ainda.</b>Cartilhas, modelos e apresentações aparecem aqui.</div>`}`);
}
function telaAvisos() {
  const lista = publicados(Banco.dados.avisos);
  return moldura(MENU_ALUNO, 'aluno-avisos', `${topoApp('Fique por dentro', 'Seus <em>avisos.</em>', avisosNovos() ? `<button class="bt bt-linha bt-p" data-acao="ler-tudo">${ico('ok')}<span>Marcar todos como lidos</span></button>` : '')}
    <section class="bloco">${lista.map(linhaAviso).join('') || `<div class="vazio" style="border:0">${ico('sino')}<b>Nenhum aviso.</b></div>`}</section>`);
}
