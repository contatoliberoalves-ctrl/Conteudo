// ---------- render e início ----------
// página inicial da versão só de membros (zip): os dois cartões de entrada
const membrosHome = () => `<section class="s mb-home"><div class="wrap"><p class="pil sel">Eduarda Caraciolo · Civil para a OAB</p><h1>Área de <em class="it">membros</em>${ast('ah')}</h1><p class="lede">Escolha por onde entrar: a área do aluno, com os jogos de Civil, ou o painel da Eduarda.</p><div class="mb-grid">${cartoesMembros()}</div></div></section>`;
const TITULOS = { '': 'Eduarda Caraciolo · Direito Civil para a OAB', '1-fase': '1ª fase da OAB', '2-fase': '2ª fase da OAB', repescagem: 'Repescagem', estatisticas: 'Estatísticas sobre a OAB', 'por-que-civil': 'Por que escolher Civil na OAB', indico: 'O que eu indico', gratuitos: 'Materiais gratuitos', artigos: 'Artigos', depoimentos: 'Depoimentos', aluno: 'Área do aluno', admin: 'Painel' };
function render(anim) {
  const app = $('#app'), y = scrollY, [r, p] = rota(), pag = PAG[r] ? r : '';
  topo();
  const html = typeof MODO_MEMBROS !== 'undefined' && pag === '' ? membrosHome() : PAG[pag](p);
  app.innerHTML = html + (pag === 'admin' || pag === 'aluno' || typeof MODO_MEMBROS !== 'undefined' ? '' : rodape());
  document.title = pag === 'artigo' ? (artigosDe().find(a => a.id === p)?.titulo || 'Artigo') + ' · Eduarda Caraciolo' : (pag ? TITULOS[pag] + ' · Eduarda Caraciolo' : TITULOS['']);
  liga(app);
  if (!anim) { app.classList.add('sem-anim'); app.querySelectorAll('.rv').forEach(e => e.classList.add('vis'));
    app.querySelectorAll('[data-w]').forEach(b => { b.style.width = b.dataset.w + '%'; delete b.dataset.w; });
    app.querySelectorAll('[data-h]').forEach(b => { b.style.height = b.dataset.h + '%'; delete b.dataset.h; });
    app.querySelectorAll('[data-off]').forEach(b => { b.style.strokeDashoffset = b.dataset.off; delete b.dataset.off; });
    app.querySelectorAll('[data-conta]').forEach(b => { b.textContent = (+b.dataset.conta).toFixed(+(b.dataset.dec || 0)).replace('.', ',') + (b.dataset.suf || ''); delete b.dataset.conta; });
    requestAnimationFrame(() => requestAnimationFrame(() => app.classList.remove('sem-anim'))); scrollTo(0, y); }
  animar(app);
}
function liga(app) {
  ligaTeste();
  $$('[data-ac]').forEach(b => b.onclick = () => { const ab = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', ab); b.closest('.ac').classList.toggle('on', ab); });
  $$('[data-cat]').forEach(b => b.onclick = () => { filtroArt = b.dataset.cat; render(false); });
  $$('[data-baixa]').forEach(b => b.onclick = () => baixarArquivo(b.dataset.baixa, b.dataset.nome));
  $$('[data-copia]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast(`${ic('link')} Link copiado`); } catch { toast('Copie o endereço da barra do navegador.'); } });
  $$('[data-onb]').forEach(b => b.onclick = () => boasVindas(true));
  if (rota()[0] === 'aluno') ligaAluno();
  if (rota()[0] === 'admin') ligaAdmin();
}
aoMudarArea = () => { const [r] = rota(); if (['aluno', 'depoimentos'].includes(r) && !document.querySelector('.modal, .gaveta-d') && !(document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) render(false); };
addEventListener('hashchange', () => { quiz = null; $$('.gaveta.on').forEach(g => g.classList.remove('on')); render(true); scrollTo(0, 0); });
let rvT = 0;
addEventListener('scroll', () => { $('#topo').classList.toggle('sc', scrollY > 8);
  if (!rvT) rvT = setTimeout(() => { rvT = 0; $$('.rv:not(.vis)').forEach(e => { if (e.getBoundingClientRect().top < innerHeight) { e.classList.add('vis'); e.querySelectorAll('[data-conta]').forEach(contar); } }); }, 250); }, { passive: true });
render(true);
if (rota()[0] === '' && typeof MODO_MEMBROS === 'undefined') setTimeout(() => boasVindas(false), 700);
caps().then(() => { if (DB) ouvirArea(); });
