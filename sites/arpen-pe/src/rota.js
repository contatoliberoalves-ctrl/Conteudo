/* Navegação entre as páginas (pelo # do endereço), movimento e todos os cliques. */
const Rota = {
  atual: 'inicio',
  titulo: '',
  n: 0, rolagem: {}, // posição da rolagem de cada página visitada, para o botão voltar do navegador cair no mesmo ponto
  /* Endereço colado pela metade (um % solto, comum em link cortado no WhatsApp) não pode derrubar a página. */
  ler() { try { return decodeURIComponent(location.hash.slice(1)) || 'inicio'; } catch { return 'inicio'; } },
  /* Devolve o HTML da tela e deixa em Rota.titulo o nome dela (vai para o título da aba). */
  tela(r) {
    const [base, ...resto] = r.split('-'), id = resto.join('-'), D = Banco.dados;
    const T = (titulo, html) => { this.titulo = titulo; return html; };
    const precisa = perfil => {
      if (!Eu.d.perfil) { Rota.depois = r; return T('Entrar', paginaEntrar()); }
      if (perfil === 'equipe' && !ehEquipe()) { Rota.depois = r; return T('Área da equipe', paginaSoEquipe()); }
    };
    if (r === 'inicio') return T('', paginaInicio());
    if (r === 'noticias') return T('Notícias', paginaColecao(r));
    if (r === 'orientacoes') return T('Informativos e orientações', paginaColecao(r));
    if (base === 'noticia' || base === 'orientacao') { const col = base === 'noticia' ? 'noticias' : 'orientacoes'; return T(publicados(D[col]).find(x => x.id === id)?.titulo || 'Publicação não encontrada', paginaLeitura(col, id)); }
    if (r === 'materiais') return T('Materiais', paginaMateriais());
    if (base === 'cidadao') {
      const nome = { '': 'Espaço do cidadão', faq: 'Tire suas dúvidas', quiz: 'Desafio cidadão', conquistas: 'Suas descobertas' }[id] ?? SERVICOS.find(s => s.id === id)?.titulo;
      return nome ? T(nome, paginaCidadao(id)) : T('Página não encontrada', pagina404());
    }
    if (r === 'entrar') return T('Entrar', paginaEntrar());
    if (base === 'aluno' || base === 'curso' || base === 'aula') {
      const bloqueio = precisa('aluno'); if (bloqueio) return bloqueio;
      if (base === 'curso') return T(D.cursos.find(c => c.id === id && cursoVisivel(c))?.titulo || 'Curso não encontrado', telaCurso(id));
      if (base === 'aula') { const a = acharAula(id); return T(a && aulaVisivel(a.aula, a.curso) ? a.aula.titulo : 'Aula não disponível', telaAula(id)); }
      const t = { '': ['Área do aluno', telaAlunoInicio], cursos: ['Cursos', telaCursos], encontros: ['Encontros ao vivo', telaEncontros], materiais: ['Materiais', telaMateriaisAluno], avisos: ['Avisos', telaAvisos] }[id];
      return t ? T(t[0], t[1]()) : T('Página não encontrada', naoAchei(MENU_ALUNO, '', 'busca', 'Não encontramos esta página', 'O endereço pode estar incompleto ou a página mudou de lugar.', 'aluno', 'Ir para o início da área do aluno'));
    }
    if (base === 'painel') {
      const bloqueio = precisa('equipe'); if (bloqueio) return bloqueio;
      if (id === '') return T('Painel da equipe', telaPainel());
      if (id === 'cursos' || id.startsWith('cursos-')) return T('Cursos e aulas · Painel', telaPainelCursos(id.slice(7)));
      return COLECOES[id] ? T(COLECOES[id].nome + ' · Painel', telaColecao(id)) : T('Página não encontrada', naoAchei(MENU_EQUIPE, '', 'busca', 'Não encontramos esta página', 'O endereço pode estar incompleto ou a página mudou de lugar.', 'painel', 'Ir para a visão geral do painel', true));
    }
    return T('Página não encontrada', pagina404());
  },
  /* op.nova: é uma troca de página (o foco vai para o conteúdo). Sem isso é só um redesenho, e o foco volta para o mesmo botão. */
  pintar(op = {}) {
    let r = this.ler();
    /* quem já entrou não precisa escolher o perfil de novo */
    if (r === 'entrar' && Eu.d.perfil) { r = this.depois || (ehEquipe() ? 'painel' : 'aluno'); this.depois = null; try { history.replaceState(history.state, '', '#' + r); } catch { /* prévia sem histórico */ } }
    const foco = op.nova ? null : seletorDe(document.activeElement);
    if (Sala?.player) Sala.player.destruir();
    Sala = null;
    this.atual = r; this.titulo = '';
    let html;
    /* Uma tela que falha não pode deixar a página em branco: mostra o erro com saída. */
    try { html = this.tela(r); } catch (erro) { console.error(erro); Sala = null; this.titulo = 'Algo deu errado'; html = telaErro(); }
    const app = /class="area"/.test(html.slice(0, 40));
    document.body.classList.toggle('app-modo', app);
    $('#app').innerHTML = html;
    document.title = this.titulo ? this.titulo + ' · ARPEN Pernambuco' : 'ARPEN Pernambuco';
    $('#app').setAttribute('aria-label', this.titulo || 'Início');
    const base = r.split('-')[0], grupo = { noticia: 'noticias', orientacao: 'orientacoes' }[base] || base;
    $$('#menu a').forEach(a => { const on = a.dataset.rota === grupo; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    $('#menu-entrar span').textContent = Eu.d.perfil ? 'Minha área' : 'Área do aluno';
    try {
      if (r === 'noticias' || r === 'orientacoes') listarColecao(r);
      if (Sala && $('#player-ponto')) iniciarSala();
      if (app && base === 'painel') depoisDePintarPainel();
    } catch (erro) { console.error(erro); Sala = null; document.body.classList.remove('app-modo'); $('#app').innerHTML = telaErro(); }
    revelar(); contar();
    const rolo = $('.barra-rolo'), on = rolo && $('a.on', rolo); if (on) rolo.scrollLeft = on.offsetLeft - (rolo.clientWidth - on.offsetWidth) / 2; // o atalho da página atual fica à vista na barra do celular
    if (foco) { try { $(foco)?.focus({ preventScroll: true }); } catch { /* seletor que não existe mais */ } }
    this.pendente = false;
  },
};
/* Como reencontrar um elemento depois que a tela é redesenhada (pelo id ou pelos dados do botão). */
function seletorDe(el) {
  if (!el || !el.closest || !el.closest('#app')) return null;
  if (el.id) return '#' + CSS.escape(el.id);
  const partes = ['adm', 'id', 'col', 'dir', 'acao', 'lido', 'aba', 'filtro', 'agenda'].filter(k => el.dataset[k] !== undefined).map(k => `[data-${k}="${CSS.escape(el.dataset[k])}"]`);
  if (partes.length) return el.tagName.toLowerCase() + partes.join('');
  return el.matches('a[href^="#"]') ? `#app a[href="${CSS.escape(el.getAttribute('href'))}"]` : null;
}

/* Elementos que entram ao rolar: só ficam escondidos quando o script está ativo. */
const observador = 'IntersectionObserver' in window ? new IntersectionObserver(itens => itens.forEach(i => { if (i.isIntersecting) { i.target.classList.add('visto'); observador.unobserve(i.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
function revelar() { $$('.rv:not(.visto)').forEach(el => observador ? observador.observe(el) : el.classList.add('visto')); }
function contar() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('[data-conta]').forEach(el => {
    const alvo = +el.dataset.conta; if (!alvo) return;
    const ini = performance.now(), passo = agora => { const f = Math.min(1, (agora - ini) / 900); el.textContent = Math.round(alvo * (1 - Math.pow(1 - f, 3))); if (f < 1 && el.isConnected) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  });
}
/* Menu do celular: enquanto está aberto, o resto da página fica inerte (o foco não escapa para trás dele). */
function menuMovel(abre) {
  const m = $('#menu'), b = $('#menu-botao');
  if (abre === m.classList.contains('aberto')) return;
  m.classList.toggle('aberto', abre); b.setAttribute('aria-expanded', abre); b.setAttribute('aria-label', abre ? 'Fechar menu' : 'Abrir menu');
  $('#app').inert = abre; $('#rodape').inert = abre;
}
matchMedia('(min-width: 901px)').addEventListener?.('change', () => menuMovel(false));
const estadoHistorico = () => { try { return history.state; } catch { return null; } };
function mudarPagina() {
  guardarGavetaAoSair(); fecharGaveta(); fecharJanela(); menuMovel(false);
  const estado = estadoHistorico(), volta = !!estado && typeof estado.n === 'number'; // página já visitada: veio pelo voltar ou avançar
  const troca = () => {
    Rota.pintar({ nova: true });
    if (volta) Rota.n = estado.n; else { Rota.n = Date.now() + Math.random(); try { history.replaceState({ n: Rota.n }, ''); } catch { /* prévia sem histórico */ } }
    window.scrollTo({ top: volta ? Rota.rolagem[estado.n] || 0 : 0, behavior: 'instant' });
    $('#app').focus({ preventScroll: true });
  };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const t = document.startViewTransition(troca);
    [t.ready, t.finished, t.updateCallbackDone].forEach(p => p?.catch(() => {})); // girar o celular no meio da troca cancela a animação; não é erro
  } else troca();
}

/* ---------- Cliques ---------- */
document.addEventListener('click', ev => {
  const alvo = s => ev.target.closest(s);
  let el;
  if (alvo('.pular')) { ev.preventDefault(); const a = $('#app'); a.focus({ preventScroll: true }); a.scrollIntoView({ behavior: 'instant', block: 'start' }); return; }
  if ((el = alvo('[data-adm]')) && !el.matches('input')) return acaoAdm(el, ev);
  if (alvo('#menu-botao')) return menuMovel(!$('#menu').classList.contains('aberto'));
  if (ev.target === $('#janela')) return fecharJanela();
  if ((el = alvo('[data-filtro]'))) { Lista.filtro = el.dataset.filtro; $$('[data-filtro]').forEach(c => { c.classList.toggle('on', c === el); c.setAttribute('aria-pressed', c === el); }); return listarColecao(Rota.atual); }
  if ((el = alvo('[data-escolha]'))) { Guia.escolha = +el.dataset.escolha; Guia.passo = 1; Guia.feitos = []; return redesenharCidadao(); }
  if ((el = alvo('[data-passo]'))) { Guia.passo = +el.dataset.passo; return redesenharCidadao(); }
  if ((el = alvo('[data-resposta]'))) { if (Quiz.respostas[Quiz.i] === undefined) { Quiz.respostas[Quiz.i] = +el.dataset.resposta; redesenharCidadao(); } return; }
  if ((el = alvo('[data-entrar]'))) {
    Eu.d.perfil = el.dataset.entrar; const nome = $('#entrar-nome'); if (nome) Eu.d.nome = nome.value.trim().slice(0, 80); Eu.gravar();
    const ir = Rota.depois || (ehEquipe() ? 'painel' : 'aluno'); Rota.depois = null;
    if (Rota.ler() === ir) mudarPagina(); else location.hash = ir; return;
  }
  if ((el = alvo('[data-lido]'))) { if (!Eu.d.lidos.includes(el.dataset.lido)) Eu.d.lidos.push(el.dataset.lido); Eu.gravar(); return Rota.pintar(); }
  if ((el = alvo('[data-agenda]'))) return baixarAgenda(el.dataset.agenda);
  if ((el = alvo('[data-aba]'))) { Sala.aba = el.dataset.aba; Sala.trechoVisto = null; return pintarPainelAula(); }
  if ((el = alvo('[data-ir]'))) { Sala?.player?.ir(+el.dataset.ir); if (innerWidth < 1080) $('#pl')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if ((el = alvo('[data-apagar-nota]'))) {
    const idAula = Sala.aula.id, lista = Eu.d.notas[idAula] || [], nota = lista.find(n => n.id === el.dataset.apagarNota);
    if (!nota) return;
    Eu.d.notas[idAula] = lista.filter(n => n !== nota); Eu.gravar(); pintarPainelAula();
    return aviso('Anotação apagada.', { rotulo: 'Desfazer', fazer() { (Eu.d.notas[idAula] ||= []).push(nota); Eu.gravar(); if (Sala?.aula.id === idAula) pintarPainelAula(); } });
  }
  if ((el = alvo('[data-acao]'))) {
    switch (el.dataset.acao) {
      case 'fechar-janela': fecharJanela(); break;
      case 'confirma-sim': { const fazer = aoConfirmar; aoConfirmar = null; fecharJanela(); fazer?.(); break; }
      case 'banner': baixar(bannerSVG(), 'Banner-ARPEN-PE-modelo.svg', 'image/svg+xml'); break;
      case 'creditos': janela(`<h2>Fotografias e créditos</h2><p class="mudo">Imagens de apoio editorial, sem vínculo dos fotografados com a ARPEN.</p>${CREDITOS_FOTOS.map(c => `<a class="fonte" href="${c[1]}" target="_blank" rel="noopener noreferrer">${c[0]} ${ico('fora')}</a>`).join('')}`); break;
      case 'concluir-guia': { const id = Guia.id; if (!Eu.d.guias.includes(id)) { Eu.d.guias.push(id); Eu.gravar(); } $('#guia-fim').innerHTML = `<div class="festa">${ico('ok')}<div><h3>${id === 'obito' ? 'Orientação concluída.' : 'Mais um caminho descoberto.'}</h3><p>${id === 'obito' ? 'Esperamos que estas informações ajudem neste momento.' : 'Seu progresso foi salvo. Você pode explorar outros guias quando quiser.'}</p><a class="link-seta" href="#cidadao">Voltar aos serviços ${ico('seta')}</a></div></div>`; break; }
      case 'quiz-comecar': Quiz = { i: 0, respostas: [], comecou: true }; redesenharCidadao(); break;
      case 'quiz-proxima': Quiz.i++; if (Quiz.i === DESAFIO.length) { Eu.d.desafio = Math.max(Eu.d.desafio, Quiz.respostas.filter((a, i) => a === DESAFIO[i].certa).length); Eu.d.desafioFeito = true; Eu.gravar(); } redesenharCidadao(); break;
      case 'imprimir-pagina': window.print(); break;
      case 'mais': folhaMais(!!el.dataset.equipe); break;
      case 'sair': Eu.d.perfil = null; Eu.gravar(); fecharJanela(); if (Rota.ler() === 'inicio') mudarPagina(); else location.hash = 'inicio'; break;
      /* desmarcar à mão vale mais que a conclusão automática: a aula não é remarcada sozinha */
      case 'aula-feita': { const p = Eu.d.progresso[Sala.aula.id] || (Eu.d.progresso[Sala.aula.id] = { t: 0, d: 0, feita: false, visto: 0, manual: false }); p.feita = !p.feita; p.manual = !p.feita; pintarFeita(); break; }
      case 'ler-tudo': Eu.d.lidos = publicados(Banco.dados.avisos).map(a => a.id); Eu.gravar(); Rota.pintar(); aviso('Todos os avisos marcados como lidos.'); break;
      case 'comprovante': abrirComprovante(el.dataset.id); break;
      case 'imprimir-comprovante': { const c = Banco.dados.cursos.find(x => x.id === el.dataset.id), nome = $('#comp-nome').value.trim(); if (!c) break; if (nome && !Eu.d.nome) { Eu.d.nome = nome.slice(0, 80); Eu.gravar(); } fecharJanela(); imprimir(comprovanteHTML(c, nome)); break; }
      case 'notas-baixar': baixar(notasEmTexto(), 'Anotacoes-da-aula.txt', 'text/plain;charset=utf-8'); break;
      case 'notas-imprimir': imprimir(notasEmHTML()); break;
      case 'recarregar': location.reload(); break;
      case 'erro-restaurar': confirmar({ titulo: 'Restaurar o conteúdo inicial?', texto: 'O conteúdo cadastrado neste navegador será trocado pelo conteúdo de exemplo. O progresso das aulas não é apagado.', sim: 'Restaurar' }, () => { Banco.restaurar(); Eu.ler(); Rota.pintar({ nova: true }); aviso('Conteúdo inicial restaurado.'); }); break;
    }
  }
});

/* ---------- Digitação e trocas ---------- */
let esperaGravar;
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'busca-colecao') { Lista.busca = t.value; return listarColecao(Rota.atual); }
  if (t.id === 'busca-duvida') { buscaDuvida = t.value; $('#lista-duvidas').innerHTML = listaDuvidas(); return; }
  if (t.id === 'busca-indice') return $$('#painel-corpo .ind').forEach(el => { el.hidden = !contem(el.textContent, t.value); });
  if (t.id === 'busca-aulas') { buscaAulas = t.value; $('#lista-cursos-aluno').innerHTML = listaCursosAluno(); return revelar(); }
  if (t.id === 'busca-adm') { Adm.busca = t.value; $('#lista-adm').innerHTML = listaColecaoAdm(t.dataset.col); return; } // só a lista: o campo continua com o foco
  if (t.id === 'comp-nome') { const c = Banco.dados.cursos.find(x => x.id === t.dataset.id); if (c) $('#comp-previa').innerHTML = comprovanteHTML(c, t.value); return; }
  if (t.closest('.gaveta')) limparErro(t);
  if (t.id === 'aula-link') return previaVideo();
  if (t.id === 'aula-indice' || t.id === 'aula-dur') return previaIndice();
  if (t.id === 'colar-texto') return t.dataset.colar === 'aulas' ? previaAulasColadas() : previaParticipantes();
  if (t.dataset.campoCurso || t.dataset.campoModulo) {
    const c = cursoAtual(); if (!c) return;
    if (t.dataset.campoCurso) { c[t.dataset.campoCurso] = t.value; if (t.dataset.campoCurso === 'titulo') { const s = $('.lista-cursos a.on strong'); if (s) s.textContent = t.value; } }
    else { const m = c.modulos.find(m => m.id === t.dataset.campoModulo); if (m) m.titulo = t.value; }
    clearTimeout(esperaGravar); esperaGravar = setTimeout(() => salvarAdm(), 500);
  }
});
document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.matches('input[data-adm]')) return acaoAdm(t, ev);
  if (t.dataset.feito !== undefined) { const i = +t.dataset.feito; Guia.feitos = t.checked ? [...new Set([...Guia.feitos, i])] : Guia.feitos.filter(x => x !== i); return; }
  /* curso ou módulo sem nome vira uma linha em branco para o participante: ao sair do campo vazio, volta um nome padrão */
  if ((t.dataset.campoCurso === 'titulo' || t.dataset.campoModulo) && !t.value.trim()) {
    const c = cursoAtual(); if (!c) return;
    if (t.dataset.campoCurso) c.titulo = t.value = 'Curso sem nome'; else { const m = c.modulos.find(m => m.id === t.dataset.campoModulo); if (m) m.titulo = t.value = 'Módulo ' + (c.modulos.indexOf(m) + 1); }
    clearTimeout(esperaGravar); salvarAdm(); aviso('O nome não pode ficar vazio. Colocamos um nome padrão.'); Rota.pintar(); return;
  }
  if (t.id === 'importar-arquivo' && t.files[0]) {
    const leitor = new FileReader();
    leitor.onload = () => importarCopia(leitor.result);
    leitor.onerror = () => aviso('Não foi possível ler este arquivo.', null, true);
    leitor.readAsText(t.files[0]); t.value = '';
  }
});
document.addEventListener('submit', ev => {
  ev.preventDefault();
  if (ev.target.id === 'gaveta-form') {
    if (Adm.gaveta && (Adm.gaveta.tipo === 'aula' ? salvarAula() : salvarRegistro())) { fecharGaveta(); Rota.pintar(); }
  }
  if (ev.target.id === 'nota-form') {
    const texto = $('#nota-texto').value.trim(); if (!texto) return $('#nota-texto').focus();
    (Eu.d.notas[Sala.aula.id] ||= []).push({ id: novoId(), t: Math.floor(Sala.player?.estado.t || 0), texto });
    const ok = Eu.gravar(); pintarPainelAula(); if (ok) aviso('Anotação salva.');
  }
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') {
    if ($('#janela').open) return; // a janela fecha sozinha com Esc; a gaveta atrás dela continua aberta
    if ($('.gaveta')) { ev.preventDefault(); return pedirFecharGaveta(); } // sem o preventDefault, o mesmo Esc fecharia a pergunta que acabou de abrir
    if ($('#menu').classList.contains('aberto')) { menuMovel(false); $('#menu-botao').focus(); }
    return;
  }
  /* Tab não sai da gaveta aberta */
  if (ev.key === 'Tab' && $('.gaveta') && !$('#janela').open) {
    const itens = $$('.gaveta button, .gaveta input, .gaveta select, .gaveta textarea, .gaveta a[href]').filter(e => !e.disabled && e.offsetParent !== null), primeiro = itens[0], ultimo = itens.at(-1), ativo = document.activeElement;
    if (!itens.length) return;
    if (!ativo?.closest('.gaveta') || (ev.shiftKey && ativo === primeiro) || (!ev.shiftKey && ativo === ultimo)) { ev.preventDefault(); (ev.shiftKey ? ultimo : primeiro).focus(); }
    return;
  }
  /* Abas do painel da aula: setas trocam de aba */
  if ((ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && ev.target.matches?.('.painel-abas [role="tab"]')) {
    const abas = $$('.painel-abas [role="tab"]'), i = (abas.indexOf(ev.target) + (ev.key === 'ArrowRight' ? 1 : abas.length - 1)) % abas.length;
    ev.preventDefault(); ev.stopPropagation(); abas[i].focus(); abas[i].click();
  }
}, true);

/* ---------- Movimento que acompanha o ponteiro ---------- */
document.addEventListener('pointermove', ev => {
  if (ev.pointerType === 'touch') return;
  const h = $('#heroi'), c = $('#cena');
  if (h) { const r = h.getBoundingClientRect(); if (ev.clientY < r.bottom) { const i = $('.heroi-img', h); i.style.setProperty('--px', ((ev.clientX - r.left) / r.width - .5) * -18 + 'px'); i.style.setProperty('--py', ((ev.clientY - r.top) / r.height - .5) * -12 + 'px'); } }
  if (c) { const r = c.getBoundingClientRect(); if (ev.clientY > r.top - 100 && ev.clientY < r.bottom + 100) { const p = $('.passaporte', c); p.style.setProperty('--rx', ((ev.clientX - r.left) / r.width - .5) * 26 + 'deg'); p.style.setProperty('--ry', ((ev.clientY - r.top) / r.height - .5) * -18 + 'deg'); } }
}, { passive: true });
window.addEventListener('scroll', () => { $('#topo').classList.toggle('rolou', scrollY > 12); Rota.rolagem[Rota.n] = scrollY; }, { passive: true });
window.addEventListener('hashchange', mudarPagina);
window.addEventListener('pagehide', () => Eu.gravar());
window.addEventListener('beforeunload', ev => { if (gavetaMudou()) { ev.preventDefault(); ev.returnValue = ''; } });
/* Imagem que não carrega (capa de curso, ilustração) dá lugar à capa genérica em vez de um quadro quebrado. */
document.addEventListener('error', ev => { const i = ev.target; if (i.tagName === 'IMG' && !i.dataset.caiu && i.closest('#app')) { i.dataset.caiu = '1'; i.removeAttribute('srcset'); i.src = 'img/generica.svg'; } }, true);
/* Outra aba salvou alguma coisa: esta aba relê os dados para não gravar por cima com uma versão velha.
   A tela só é redesenhada se a pessoa não estiver no meio de uma aula, de um formulário ou digitando. */
window.addEventListener('storage', ev => {
  if (ev.key !== null && ev.key !== Banco.chave && ev.key !== Eu.chave) return;
  if (ev.key !== Eu.chave) Banco.ler();
  if (ev.key !== Banco.chave) { const meu = Sala && Eu.d.progresso[Sala.aula.id], id = Sala?.aula.id; Eu.ler(); if (meu) Eu.d.progresso[id] = meu; }
  const ocupado = Sala || $('.gaveta') || $('#janela').open || document.activeElement?.matches?.('input, textarea, select');
  if (ocupado && Eu.d.perfil) Rota.pendente = true; else Rota.pintar();
});

document.documentElement.classList.add('js');
try { Banco.ler(); Eu.ler(); } catch (erro) { console.error(erro); Banco.dados = normalizar(conteudoInicial()); Eu.d = Eu.normalizar(null); }
Rota.n = estadoHistorico()?.n ?? Date.now();
if (!estadoHistorico()) { try { history.replaceState({ n: Rota.n }, ''); } catch { /* prévia sem histórico */ } }
Rota.pintar({ nova: true });
