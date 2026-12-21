// ---------- menu, rotas, rodapé e perguntas de boas-vindas ----------
const MENU = [
  { t: 'OAB', itens: [['1-fase', '1ª fase da OAB', 'Prova objetiva: como é e como Civil cai', 'chapeu', 'c1'], ['2-fase', '2ª fase da OAB', 'Prova prática de Civil, peças e recursos', 'folha', 'c2'], ['repescagem', 'Repescagem', 'Refaça só a 2ª fase, sem a objetiva', 'repete', 'c3']] },
  { r: 'estatisticas', t: 'Estatísticas sobre a OAB' },
  { r: 'artigos', t: 'Artigos' },
  { t: 'Materiais', itens: [['gratuitos', 'Materiais gratuitos', 'PDFs para baixar e estudar', 'baixar', 'c1'], ['indico', 'O que eu indico', 'Livros, Vade e etiquetas que eu uso', 'livro', 'c2']] },
  { r: 'por-que-civil', t: 'Por que Civil', op: true },
  { r: 'depoimentos', t: 'Depoimentos', op: true },
];
const rota = () => { const h = location.hash; if (h === '#painel') return ['admin']; if (!h.startsWith('#/')) return ['']; return h.slice(2).split('/').map(decodeURIComponent); };
const vai = r => { location.hash = '#/' + r; };

function topo() {
  const [r] = rota();
  $('#marca').innerHTML = `${simbolo()}<b>Eduarda Caraciolo</b><small>Advogada · Civil e ECA</small>`;
  $('#marca').setAttribute('href', '#/');
  $('#nav').innerHTML = MENU.map((m, k) => m.itens
    ? `<div class="dd ${m.itens.some(i => i[0] === r) ? 'on' : ''}"><button aria-expanded="false" data-dd="${k}">${m.t}${ic('baixo')}</button><div class="menu">${m.itens.map(([h, t, d, i, c]) => `<a href="#/${h}"><span class="ico ${c}">${ic(i)}</span><span><b>${t}</b><small>${d}</small></span></a>`).join('')}</div></div>`
    : `<a class="lk ${m.op ? 'op' : ''} ${r === m.r ? 'on' : ''}" href="#/${m.r}">${m.t}</a>`).join('')
    + `<button class="btn sm membros-bt" data-membros>${ic('chave')}Área de membros</button>`;
  if (typeof MODO_MEMBROS !== 'undefined') $('#nav').innerHTML = `<a class="lk ${r === 'aluno' ? 'on' : ''}" href="#/aluno">Área do aluno</a><a class="lk ${r === 'admin' ? 'on' : ''}" href="#/admin">Painel da Eduarda</a><button class="btn sm membros-bt" data-membros>${ic('chave')}Área de membros</button>`;
  $$('[data-membros]').forEach(b => b.onclick = e => { e.stopPropagation(); abreMembros(); });
  if (!$('#hamb')) { const b = document.createElement('button'); b.id = 'hamb'; b.className = 'hamb'; b.setAttribute('aria-label', 'Abrir o menu'); b.innerHTML = ic('menu'); $('#topo .wrap').append(b); b.onclick = abreGaveta; }
  $$('[data-dd]').forEach(b => { const dd = b.parentElement;
    b.onclick = e => { e.stopPropagation(); const ab = !dd.classList.contains('aberto'); $$('.dd.aberto').forEach(x => x.classList.remove('aberto')); dd.classList.toggle('aberto', ab); b.setAttribute('aria-expanded', ab); };
    dd.onmouseenter = () => { if (matchMedia('(hover:hover)').matches) { $$('.dd.aberto').forEach(x => x.classList.remove('aberto')); dd.classList.add('aberto'); } };
    dd.onmouseleave = () => { if (matchMedia('(hover:hover)').matches) dd.classList.remove('aberto'); }; });
}
document.addEventListener('click', () => $$('.dd.aberto').forEach(x => x.classList.remove('aberto')));
function abreGaveta() {
  const [r] = rota(); let g = $('.gaveta');
  if (!g) { g = document.createElement('div'); g.className = 'gaveta'; document.body.append(g); g.onclick = e => { if (e.target === g || e.target.closest('a') || e.target.closest('.fecha')) g.classList.remove('on'); }; }
  const a = (h, t) => `<a href="#/${h}" class="${r === h ? 'on' : ''}">${t}</a>`;
  g.innerHTML = `<div class="in" role="dialog" aria-label="Menu"><button class="icon fecha" aria-label="Fechar">${ic('x')}</button>
    <a class="brand" href="#/" style="padding:0 0 8px">${simbolo()}<b>Eduarda Caraciolo</b></a>
    <h5>Início</h5>${a('', 'Página inicial')}
    <h5>OAB</h5>${a('1-fase', '1ª fase da OAB')}${a('2-fase', '2ª fase da OAB')}${a('repescagem', 'Repescagem')}
    <h5>Conteúdo</h5>${a('estatisticas', 'Estatísticas sobre a OAB')}${a('artigos', 'Artigos')}${a('por-que-civil', 'Por que escolher Civil na OAB')}${a('depoimentos', 'Depoimentos')}
    <h5>Materiais</h5>${a('gratuitos', 'Materiais gratuitos')}${a('indico', 'O que eu indico')}
    <div style="margin-top:22px"><button class="btn" data-membros style="display:flex;width:100%">${ic('chave')}Área de membros</button></div></div>`;
  g.querySelectorAll('[data-membros]').forEach(b => b.onclick = () => { g.classList.remove('on'); abreMembros(); });
  requestAnimationFrame(() => g.classList.add('on'));
}

const rodape = () => `<footer class="rodape">${faixa()}<div class="wrap cols">
  <div><a class="brand cl" href="#/">${simbolo('#fff', 'var(--rosa)')}<b>Eduarda Caraciolo</b></a><p>Advogada de Direito Civil e ECA e professora de Civil para a OAB.</p>
    <a class="redes" href="${INSTA}" target="_blank" rel="noopener" aria-label="Instagram">${ic('insta')}</a></div>
  <div><h4>OAB</h4><a href="#/1-fase">1ª fase</a><a href="#/2-fase">2ª fase</a><a href="#/repescagem">Repescagem</a><a href="#/estatisticas">Estatísticas sobre a OAB</a><a href="#/por-que-civil">Por que escolher Civil</a></div>
  <div><h4>Estudar</h4><a href="#/artigos">Artigos</a><a href="#/gratuitos">Materiais gratuitos</a><a href="#/indico">O que eu indico</a><a href="#/depoimentos">Depoimentos</a></div>
  <div><h4>Área de membros</h4><a href="#/aluno">Área do aluno</a><a href="#/aluno">Cadastro gratuito</a><a href="${INSTA}" target="_blank" rel="noopener">Instagram @eduardacaraciolo</a><a href="#/admin">Painel da Eduarda</a></div>
  </div><div class="wrap fim"><span>© 2026 Eduarda Caraciolo</span><span>Advogada · Direito Civil e ECA</span></div></footer>`;

// ---------- perguntas de boas-vindas ----------
const ONB = {
  inicio: { t: 'Oi! Que bom ter você aqui.', d: 'Para eu te mostrar o que mais vai te ajudar: você está estudando para qual etapa da OAB?', ops: [
    ['1', '1ª fase', 'A prova objetiva', 'chapeu', 'c1'], ['2', '2ª fase', 'A prova prática', 'folha', 'c2'], ['rep', 'Repescagem', 'Vou refazer só a 2ª fase', 'repete', 'c3'], ['org', 'Ainda estou me organizando', 'Quero entender o caminho', 'mapa', 'c4']] },
  '1': { t: 'Boa! E o que você quer agora?', d: 'Escolha e eu te levo direto.', ops: [
    ['#/aluno', 'Treinar questões de Civil', 'Desafios no estilo FGV, com gabarito comentado', 'raio', 'c1'], ['#/1-fase', 'Entender a 1ª fase', 'Como é a prova e como Civil cai', 'chapeu', 'c2'], ['#/gratuitos', 'Baixar material gratuito', '30 questões de Civil em PDF', 'baixar', 'c3'], ['#/estatisticas', 'Ver os números da OAB', 'Aprovação e o que mais cai', 'grafico', 'c4']] },
  '2': { t: 'E qual matéria você escolheu para a 2ª fase?', d: 'Assim eu sei por onde começar.', ops: [
    ['#/2-fase', 'Direito Civil', 'Peças, questões e recursos de Civil', 'balanca', 'c1'], ['#/por-que-civil', 'Ainda estou decidindo', 'Veja por que escolher Civil', 'pergunta', 'c2'], ['#/estatisticas', 'Outra matéria', 'Comece pelos números da prova', 'grafico', 'c3'], ['#/artigos', 'Quero ler sobre a prova', 'Datas, regras e dicas', 'livro', 'c4']] },
  rep: { t: 'Repescagem! O que você precisa agora?', d: 'A repescagem do 48º exame é em ' + REPESCAGEM.texto + '.', ops: [
    ['#/repescagem', 'Entender como funciona', 'Regras, datas e o que muda', 'repete', 'c1'], ['#/2-fase', 'Revisar Civil para a prova', 'Peças que mais caíram', 'folha', 'c2'], ['#/indico', 'Ver os materiais', 'Vadão, Prática e Treino e etiquetas', 'livro', 'c3'], ['#/aluno', 'Treinar na área do aluno', 'Cadastro gratuito', 'raio', 'c4']] },
  org: { t: 'Vamos com calma. Por onde quer começar?', d: 'Você pode voltar a qualquer página pelo menu.', ops: [
    ['#/1-fase', 'Como é a OAB', 'As duas fases, do começo', 'mapa', 'c1'], ['#/estatisticas', 'Os números da prova', 'Aprovação e o que mais cai', 'grafico', 'c2'], ['#/artigos', 'Ler os artigos', 'Datas, regras e dicas', 'livro', 'c3'], ['#/', 'Ficar na página inicial', 'Quero só olhar o site', 'casa', 'c4']] },
};
function boasVindas(forcar) {
  if (!forcar && store.get('ec-onb', null)) return;
  const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'onbT');
  const fecha = (destino) => { m.remove(); document.removeEventListener('keydown', tecla); if (destino && destino !== '#/') location.hash = destino; };
  const tecla = e => { if (e.key === 'Escape') { store.set('ec-onb', { pulou: true, em: Date.now() }); fecha(); } };
  const passo = (k, n) => { const p = ONB[k];
    m.innerHTML = `<div class="mcx"><button class="x" aria-label="Fechar e ficar na página inicial">${ic('x')}</button>${simbolo()}
      <div class="passo"><h2 id="onbT">${p.t}</h2><p class="lede">${p.d}</p><div class="pontos"><i class="${n >= 1 ? 'on' : ''}"></i><i class="${n >= 2 ? 'on' : ''}"></i></div>
      <div class="opcoes">${p.ops.map(([v, t, d, i, c]) => `<button class="op" data-v="${esc(v)}"><span class="ico ${c}">${ic(i)}</span><span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div>
      <button class="pular">Prefiro só olhar o site</button></div></div>`;
    m.querySelector('.x').onclick = m.querySelector('.pular').onclick = () => { store.set('ec-onb', { pulou: true, em: Date.now() }); fecha(); };
    m.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const v = b.dataset.v;
      if (ONB[v]) { store.set('ec-fase', v); passo(v, 2); }
      else { store.set('ec-onb', { fase: store.get('ec-fase', ''), destino: v, em: Date.now() }); fecha(v); } });
    m.querySelector('.op').focus(); };
  m.onclick = e => { if (e.target === m) { store.set('ec-onb', { pulou: true, em: Date.now() }); fecha(); } };
  document.addEventListener('keydown', tecla);
  document.body.append(m); passo('inicio', 1);
}

// ---------- área de membros: escolha entre aluno e painel ----------
const cartaoMembro = (h, cls, i, t, d, itens) => `<a class="mb-card ${cls}" href="#/${h}"><span class="mb-ic">${ic(i)}</span><b>${t}</b><small>${d}</small><ul>${itens.map(x => `<li>${ic('check')}${x}</li>`).join('')}</ul><span class="mb-ir">Entrar ${ic('seta')}</span></a>`;
const cartoesMembros = () => cartaoMembro('aluno', 'c-al', 'user', 'Área do aluno', 'Para quem estuda Civil com a Eduarda. Cadastro gratuito.', ['Missão do dia e meta da semana', 'Relâmpago, Qual é a peça? e Mito ou verdade', 'Trilha do Código, caderno de erros e selos'])
  + cartaoMembro('admin', 'c-ad', 'grafico', 'Painel da Eduarda', 'Só para quem administra o site.', ['Alunos, filtros e exportação', 'Como a turma vai em cada jogo', 'Conteúdo, depoimentos e agenda']);
function abreMembros() {
  let m = $('.modal.membros'); if (m) m.remove();
  m = document.createElement('div'); m.className = 'modal membros';
  m.innerHTML = `<div class="mcx" role="dialog" aria-label="Área de membros"><button class="x" aria-label="Fechar">${ic('x')}</button>${simbolo()}<h2>Área de <em class="it">membros</em></h2><p class="lede">Por onde você quer entrar?</p><div class="mb-grid">${cartoesMembros()}</div></div>`;
  document.body.append(m);
  m.onclick = e => { if (e.target === m || e.target.closest('.x') || e.target.closest('a')) m.remove(); };
  addEventListener('keydown', function f(e) { if (e.key === 'Escape') { m.remove(); removeEventListener('keydown', f); } });
}
