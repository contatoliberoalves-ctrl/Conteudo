// ---------- conteúdo fixo (dos posts e materiais da Eduarda) ----------
const PECAS = [['Apelação', 8], ['Embargos de terceiro', 5], ['Agravo de instrumento', 4], ['Contestação', 4], ['Todas as outras somadas', 24]];
const ULTIMAS = [['39º', 'Contrarrazões de apelação'], ['40º', 'Divórcio consensual'], ['41º', 'Reintegração de posse'], ['45º', 'Interdição e curatela'], ['46º', 'Embargos de terceiro']];
const MOTIVOS = [
  ['Você já estudou a matéria', 'Parte geral, obrigações, contratos, família e sucessões: você chega na 2ª fase com <b>anos de base</b> da faculdade.', 'chapeu'],
  ['As peças se repetem', 'A apelação caiu <b>8 vezes</b>; os embargos de terceiro, 5; agravo de instrumento e contestação, 4 cada.', 'repete'],
  ['Os casos são do dia a dia', 'Contrato, aluguel, família, herança, indenização: você entende o problema <b>na primeira leitura</b>.', 'casa'],
  ['Serve pra advocacia toda', 'O que você treina para a prova é <b>o que chega no escritório</b> depois da carteira.', 'pasta'],
  ['O Vade Mecum vira mapa', 'Código Civil e CPC organizados por tema: na prova você <b>consulta</b> em vez de depender só da memória.', 'mapa'],
  ['A lógica da peça se aprende', 'Sentença pede <b>apelação</b>; decisão interlocutória, <b>agravo de instrumento</b>; terceiro com bem constrito vai de <b>embargos de terceiro</b>.', 'chave'],
];
const DIZEM = [
  ['“Civil tem matéria demais.”', 'Você estuda todo o edital, com o peso certo: apelação, embargos de terceiro, agravo de instrumento e contestação somam <b>21 das 45 peças</b> cobradas do 2º ao 46º exame, e por isso ganham mais treino.'],
  ['“Processo Civil assusta.”', 'Endereçamento, cabimento e pedidos seguem uma <b>estrutura que se repete</b> de prova em prova. Com treino, vira automático.'],
  ['“Só passa quem já advoga.”', 'O que mais pesa é <b>reconhecer o cabimento da peça</b> antes de decorar esqueleto, e isso se aprende treinando.'],
  ['“Vou ter que decorar todos os prazos.”', 'Na prova você consulta a legislação. O prazo está no Vade Mecum; o que você precisa é <b>saber onde procurar</b>.'],
  ['“Civil só cobra peça difícil.”', 'A peça que mais caiu foi a <b>apelação</b>, o recurso contra sentença que você conhece desde a faculdade.'],
];
const QS = [
  { tema: 'Sucessões', p: 'São herdeiros necessários os descendentes, os ascendentes e o cônjuge.', r: true, c: 'É o rol do art. 1.845 do Código Civil.' },
  { tema: 'Sucessões', p: 'A legítima dos herdeiros necessários corresponde a um terço da herança.', r: false, c: 'Pertence aos herdeiros necessários a metade dos bens da herança (art. 1.846 do CC).' },
  { tema: 'Parte Geral', p: 'Quem tem 17 anos é absolutamente incapaz de exercer pessoalmente os atos da vida civil.', r: false, c: 'Absolutamente incapazes são os menores de 16 (art. 3º); entre 16 e 18 a incapacidade é relativa (art. 4º, I).' },
  { tema: 'Prescrição', p: 'Quando a lei não fixar prazo menor, a prescrição ocorre em dez anos.', r: true, c: 'É o prazo geral do art. 205 do Código Civil.' },
  { tema: 'Coisas', p: 'Na usucapião extraordinária, quinze anos de posse bastam, sem exigir justo título nem boa-fé.', r: true, c: 'Art. 1.238 do CC; o prazo cai para dez anos se houver moradia habitual ou obras produtivas.' },
  { tema: 'Contratos', p: 'É anulável a venda de ascendente a descendente sem o consentimento expresso dos outros descendentes e do cônjuge do alienante.', r: true, c: 'Art. 496 do Código Civil; o consentimento do cônjuge é dispensado no regime da separação obrigatória.' },
  { tema: 'Família', p: 'Na união estável sem contrato escrito, vale o regime da separação total de bens.', r: false, c: 'Sem contrato escrito, aplica-se no que couber o regime da comunhão parcial (art. 1.725 do CC).' },
  { tema: 'ECA', p: 'Para o ECA, criança é a pessoa até doze anos de idade incompletos.', r: true, c: 'Art. 2º do ECA; adolescente é quem tem entre doze e dezoito anos.' },
];
const PRODUTOS = [
  { id: 'pratica', t: 'Civil · Prática e Treino', sub: '2ª fase OAB · Editora JusPodivm', d: 'Peças e questões para treinar a prova prática de Civil. Escrito pela Eduarda com Giulia Christensen, na coordenação de Ana Clara Fernandes.', img: 'img/prod/pratica.webp', link: 'https://www.editorajuspodivm.com.br/civil-pratica-e-treino-2-fase-oab-2026-fernandes-caraciolo-christensen', selo: 'Livro da Eduarda', fase: '2', cta: 'Ver na JusPodivm' },
  { id: 'vadao', t: 'Vadão Civil', sub: '48º Exame de Ordem · Editora JusPodivm', d: 'A legislação de Civil para consultar na 2ª fase, atualizada até o edital do 48º exame. Organização de Giulia Christensen e Eduarda Caraciolo.', img: 'img/prod/vadao.webp', link: 'https://www.editorajuspodivm.com.br/fernandes-christensen-caraciolo-vadao-civil-47-exame-de-ordem', selo: 'Organizado pela Eduarda', fase: '2', cta: 'Ver na JusPodivm' },
  { id: 'etiquetas', t: 'Etiquetas Vadão Civil', sub: 'Método VDE · Marca Fácil', d: '60 etiquetas multicolor com textos e códigos para marcar o seu Vadão e achar o artigo em segundos. Uso permitido no Exame de Ordem.', img: 'img/prod/etiquetas.webp', link: 'https://meli.la/1tUUuBS', fase: '2', cta: 'Ver no Mercado Livre' },
  { id: 'vdeCivil', t: 'VDE Civil', sub: 'Curso da 2ª fase', d: 'A preparação completa para a 2ª fase de Civil, com a Eduarda e a equipe do VDE: cronograma, simulados com correção e aulas ao vivo.', bloco: 'c3', link: INSTA, fase: '2', cta: 'Conhecer o curso' },
  { id: 'vde1fase', t: 'VDE 1ª fase', sub: 'Curso da 1ª fase', d: 'Preparação para a prova objetiva da OAB, o passo antes da 2ª fase.', bloco: 'c1', link: INSTA, fase: '1', cta: 'Ver o curso' },
];
const DEP_FIXO = [{ texto: 'Na 1ª tentativa da segunda fase com Direito Civil não passei por 0,30… e agora na repescagem obtive a tão sonhada aprovação!', nome: 'Aluna do VDE Civil', detalhe: 'Aprovada na repescagem (nome preservado)', dest: true }];
const F = k => k.split('.').reduce((o, p) => (o && o[p] !== undefined ? o[p] : null), typeof FATOS !== 'undefined' ? FATOS : null);

// ---------- peças de página reaproveitadas ----------
const ph = (mig, titulo, lede, lado = '') => `<section class="ph"><div class="wrap"><div class="rv">
  <nav class="migalha" aria-label="Você está em"><a href="#/">Início</a>${ic('seta')}<span>${mig}</span></nav>
  <h1>${titulo}</h1><p class="lede">${lede}</p></div>${lado ? `<div class="lado-n rv d2">${lado}</div>` : ''}</div></section>${faixa()}`;
const numL = (n, t) => `<div class="n"><b>${n}</b><span>${t}</span></div>`;
const cab = (s, h, l = '') => `<div class="cab rv">${sob(s)}<h2>${h}</h2>${l ? `<p class="lede">${l}</p>` : ''}</div>`;
const cardProd = (p, k = 0) => {
  const ext = p.id !== 'vdeCivil' && p.id !== 'vde1fase' || urlOk(CONFIG.links[p.id]);
  const href = p.id === 'vdeCivil' && !urlOk(CONFIG.links.vdeCivil) ? '#/repescagem' : linkDe(p.id);
  return `<a class="prod rv d${k % 3}" href="${esc(href)}" ${ext ? 'target="_blank" rel="noopener"' : ''}>
    <div class="fx">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.t)}" loading="lazy">` : `<div class="bloco ${p.bloco}"><span>${esc(p.t)}</span></div>`}${p.selo ? `<span class="selo-a">${esc(p.selo)}</span>` : ''}</div>
    <div class="vi"><small>${esc(p.sub)}</small><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><span class="lk2">${esc(p.cta)} ${ic('seta')}</span></div></a>`; };
const cardArt = (a, cls = '', k = 0) => `<a class="art ${cls} rv d${k % 3}" href="#/artigo/${esc(a.id)}"><div class="cv"><img src="img/capas/${esc(a.capa)}" alt="" loading="lazy"></div>
  <div class="tx"><span class="cat">${esc(a.categoria)}</span><h3>${esc(a.titulo)}</h3><p>${esc(a.subtitulo)}</p><span class="meta"><span>${ic('relogio')} ${a.leitura} min de leitura</span></span></div></a>`;
const artigosDe = fase => (typeof ARTIGOS !== 'undefined' ? ARTIGOS : []).filter(a => !fase || a.fase === fase);
const blocoArtigos = (fase, titulo) => { const l = artigosDe(fase).slice(0, 3); if (!l.length) return '';
  return `<section class="s"><div class="wrap">${cab('Artigos', titulo)}<div class="gal">${l.map((a, k) => cardArt(a, '', k)).join('')}</div>
    <p style="text-align:center;margin-top:30px"><a class="btn out" href="#/artigos">Ver todos os artigos ${ic('seta')}</a></p></div></section>`; };
const blocoProds = (fase, titulo, lede) => `<section class="s alt"><div class="wrap">${cab('O que eu indico', titulo, lede)}<div class="prods">${PRODUTOS.filter(p => !fase || p.fase === fase).slice(0, 3).map(cardProd).join('')}</div></div></section>`;
const vdeSecao = () => `<section class="s" id="vde"><div class="wrap vde">
    <div class="vfoto rv">${foto('explica', 'Eduarda explicando na bancada do estúdio')}<span class="selo">Repescagem<br><b>28/02</b></span></div>
    <div class="rv d1">${sob('VDE Civil')}<h2>A preparação completa para a <span class="a1">2ª fase de Civil</span></h2>
      <p class="lede">Para a repescagem do ${REPESCAGEM.exame} exame, com a Eduarda e a equipe do VDE.</p>
      <ul class="inc">
        <li>${ic('check')}<span><b>Cronograma completo</b> com todo o conteúdo do edital</span></li>
        <li>${ic('check')}<span><b>10 simulados inéditos</b>, 5 com correção individual</span></li>
        <li>${ic('check')}<span><b>Videoaulas objetivas</b>, atualizadas conforme o edital</span></li>
        <li>${ic('check')}<span><b>Treino extra</b> de todo o conteúdo</span></li>
        <li>${ic('check')}<span><b>Aulas ao vivo</b> exclusivas e suporte na plataforma</span></li>
      </ul>
      <div class="acoes"><a class="btn" href="${esc(linkDe('vdeCivil'))}" target="_blank" rel="noopener">Entrar no VDE Civil ${ic('seta')}</a></div></div>
  </div></section>`;
const rankPecas = () => { const max = Math.max(...PECAS.map(p => p[1]));
  return `<div class="rank"><div class="painelR rv" data-anima>${PECAS.map(([nome, q], i) => `<div class="rk ${i === 4 ? 'out' : ''}"><div class="nm"><span>${nome}</span><b>${q}<small> ${q === 1 ? 'vez' : 'vezes'}</small></b></div><div class="b"><i class="${CORES[i % 4]}" data-w="${(q / max * 100).toFixed(1)}"></i></div></div>`).join('')}</div>
    <div class="lado rv d1"><h3>Nos últimos exames</h3><p>A banca variou bastante. Por isso o treino é de cabimento, e não só das campeãs.</p>
    <ol class="exs">${ULTIMAS.map(([e, t]) => `<li><b>${e}</b><span>${t}</span></li>`).join('')}</ol></div></div>`; };
const acordeao = (lista, pre = 'r') => `<div class="acc">${lista.map(([q, r], i) => `<div class="ac"><button aria-expanded="false" aria-controls="${pre}${i}" data-ac><span class="q">${q}</span><span class="mais" aria-hidden="true">+</span></button><div class="r" id="${pre}${i}"><div><p>${r}</p></div></div></div>`).join('')}</div>`;
const ctaFinal = (t = 'Pronta para a OAB?', d = `A repescagem do ${REPESCAGEM.exame} exame é em <b>${REPESCAGEM.texto}</b>. Treine de graça na área do aluno ou fale com a Eduarda no Instagram.`) => `<section class="cta">${faixa()}<div class="wrap">
    <h2>${t}</h2><p>${d}</p>
    <div class="acoes"><a class="btn rosa" href="#/aluno">Criar meu cadastro gratuito</a><a class="btn out cl" href="${INSTA}" target="_blank" rel="noopener">${ic('insta')}@eduardacaraciolo</a></div></div></section>`;

// ---------- teste rápido (certo ou errado) ----------
let jogo = store.get('ec-jogo', { resp: {}, atual: 0 });
const SELOS_T = [['Primeira resposta', (n, a) => n >= 1], ['Três acertos', (n, a) => a >= 3], ['Teste completo', (n, a) => n >= QS.length]];
function blocoTeste() {
  const n = Object.keys(jogo.resp).length, ac = Object.entries(jogo.resp).filter(([k, v]) => v === QS[k].r).length;
  const xp = ac * 20 + (n - ac) * 5, q = QS[jogo.atual], resp = jogo.resp[jogo.atual];
  return `<div class="wrap teste"><div>
      ${sob('Teste rápido')}<h2>Civil: <span class="a1">certo ou errado?</span></h2>
      <p class="lede">Oito afirmações de Civil e ECA. Cada acerto vale 20 pontos e cada erro, 5, porque errar aqui também ensina. Quer mais? Na área do aluno tem desafios no estilo FGV.</p>
      <div class="placar"><div><b>${xp}</b>pontos</div><div><b>${n} de ${QS.length}</b>respondidas</div></div>
      <div class="selos">${SELOS_T.map(([t, f]) => `<span class="selo ${f(n, ac) ? 'on' : ''}">${t}</span>`).join('')}</div>
      ${n ? '<p style="margin-top:22px"><button class="ul2" id="zerar">Recomeçar o teste</button></p>' : ''}</div>
    <div class="qc" aria-live="polite"><div class="qt"><b>${esc(q.tema)}</b><span>${jogo.atual + 1} de ${QS.length}</span></div><h3>${esc(q.p)}</h3>
      <div class="acts"><button class="sb" id="ant" aria-label="Afirmação anterior">←</button>${[true, false].map(v => `<button data-resp="${v}" class="${resp === undefined ? '' : v === q.r ? 'ok' : resp === v ? 'no' : ''}" ${resp !== undefined ? 'disabled' : ''}>${v ? 'Certo' : 'Errado'}</button>`).join('')}<button class="sb" id="prox" aria-label="Próxima afirmação">→</button></div>
      ${resp !== undefined ? `<p class="coment"><b>${resp === q.r ? 'Acertou.' : 'Não foi dessa vez.'}</b> A afirmação está ${q.r ? 'certa' : 'errada'}. ${esc(q.c)}</p>` : ''}</div></div>`;
}
function ligaTeste() { const t = $('#teste'); if (!t) return; const troca = () => { t.innerHTML = blocoTeste(); ligaTeste(); };
  $$('[data-resp]').forEach(b => b.onclick = () => { jogo.resp[jogo.atual] = b.dataset.resp === 'true'; store.set('ec-jogo', jogo); troca(); });
  $('#ant').onclick = () => { jogo.atual = (jogo.atual + QS.length - 1) % QS.length; store.set('ec-jogo', jogo); troca(); };
  $('#prox').onclick = () => { jogo.atual = (jogo.atual + 1) % QS.length; store.set('ec-jogo', jogo); troca(); };
  const z = $('#zerar'); if (z) z.onclick = () => { jogo = { resp: {}, atual: 0 }; store.set('ec-jogo', jogo); troca(); }; }

// ---------- páginas ----------
const PAG = {};
PAG[''] = () => {
  const onb = store.get('ec-onb', {}) || {}, fase = onb.fase || store.get('ec-fase', '');
  const arts = artigosDe().slice(0, 3);
  return `<section class="hero"><div class="wrap hg">
      <div class="txt rv">
        <p class="pil sel">Professora de <b>Civil</b> · OAB</p>
        <h1>Direito Civil ${ast('ah')} para a <span class="a1">${fase === '1' ? '1ª fase' : '2ª fase'}</span> da <span class="a2">OAB</span></h1>
        <p class="lede">Aulas, dados das provas, artigos e materiais da professora <b>Eduarda Caraciolo</b>, advogada de Direito Civil e ECA e autora do <b>Civil · Prática e Treino</b>.</p>
        <div class="acoes"><a class="btn" href="#/aluno">Treinar grátis na área do aluno</a><a class="btn out" href="#/gratuitos">${ic('baixar')}Materiais gratuitos</a></div>
        <ul class="chk"><li>${ic('check')}Desafios no estilo FGV</li><li>${ic('check')}Dados de todas as provas</li><li>${ic('check')}PDFs gratuitos</li></ul>
      </div>
      <div class="cartao rv d2">${estrela('OAB', 'est-hero')}<div class="ft">${foto('hero', 'Eduarda Caraciolo sorrindo, de óculos')}</div>
        <div class="chip"><span class="bol">${ic('relogio')}</span><span><b>Repescagem do ${REPESCAGEM.exame}</b>${REPESCAGEM.curto}</span></div></div>
    </div></section>${faixa()}
  <section class="s alt"><div class="wrap">${cab('Por onde começar', 'Escolha a sua <span class="a1">etapa da OAB</span>', 'Cada página reúne o que importa para a sua fase: como é a prova, o que mais cai, artigos e materiais.')}
    <div class="caminhos">
      ${[['1-fase', '1ª fase', 'A prova objetiva', 'Como é a prova, como o Direito Civil cai e onde treinar questões.', 'c1'], ['2-fase', '2ª fase', 'A prova prática', 'As peças que mais caíram em Civil, como a prova é corrigida e os recursos.', 'c2'], ['repescagem', 'Repescagem', 'Só a 2ª fase', `A próxima é em ${REPESCAGEM.curto}. Veja como funciona e como se preparar.`, 'c3']]
        .map(([h, t, tg, d, c], k) => `<a class="cam ${c} rv d${k}" href="#/${h}"><span class="tg">${tg}</span><h3>${t}</h3><p>${d}</p><span class="lk2">Abrir ${ic('seta')}</span></a>`).join('')}
    </div></div></section>
  <section class="s" id="teste">${blocoTeste()}</section>
  ${arts.length ? `<section class="s alt"><div class="wrap">${cab('Artigos', 'Leituras rápidas sobre a <span class="a2">OAB</span>', 'Datas, números e regras da prova, explicados sem complicar.')}<div class="gal">${arts.map((a, k) => cardArt(a, '', k)).join('')}</div>
    <p style="text-align:center;margin-top:30px"><a class="btn out" href="#/artigos">Ver todos os artigos ${ic('seta')}</a></p></div></section>` : ''}
  <section class="s"><div class="wrap cad">
    <div class="rv">${sob('Área do aluno')}<h2>Treine Civil como um <span class="a1">jogo</span>, sem perder a seriedade</h2>
      <p class="lede">Cadastro gratuito. Você resolve desafios no estilo FGV, ganha pontos e selos e acompanha o seu desempenho por tema do Código Civil.</p>
      <ul class="beneficios">
        <li><span class="ico c1">${ic('raio')}</span><span><b>Desafios por tema</b><span>Parte geral, obrigações, contratos, responsabilidade civil, reais, família e sucessões.</span></span></li>
        <li><span class="ico c2">${ic('grafico')}</span><span><b>Gráficos do seu desempenho</b><span>Veja onde você acerta mais e o que revisar primeiro.</span></span></li>
        <li><span class="ico c3">${ic('livro')}</span><span><b>Materiais e aulas extras</b><span>O que a Eduarda separar para os alunos fica lá.</span></span></li>
      </ul>
      <div class="acoes"><a class="btn" href="#/aluno">Criar meu cadastro gratuito ${ic('seta')}</a></div></div>
    <div class="previa rv d2" aria-hidden="true">
      <div style="display:flex;justify-content:space-between;align-items:center"><span style="font:700 11px Inter Tight;letter-spacing:.14em;text-transform:uppercase;color:var(--rosa)">Prévia da área do aluno</span><span style="font-size:12px;color:rgba(255,255,255,.5)">exemplo</span></div>
      <div style="display:flex;gap:16px;align-items:center;margin-top:16px">${anelNivel(0.62, 3)}<div><strong style="font:600 18px Inter Tight">Nível 3 · Constância</strong><div style="font-size:13px;color:rgba(255,255,255,.6)">320 pontos · faltam 130 para o nível 4</div></div></div>
      <div style="margin-top:18px;display:grid;gap:12px;color:#fff">${[['Parte Geral', 80], ['Contratos', 60], ['Família', 75], ['Sucessões', 40]].map(([r, v], k) => `<div class="br ${CORES[k]}"><div class="nm" style="font-size:13.5px"><span>${r}</span><span>${v}%</span></div><div class="b" style="background:rgba(255,255,255,.1)"><i data-w="${v}"></i></div></div>`).join('')}</div>
    </div></div></section>
  ${blocoProds('2', 'Os materiais que <span class="a1">eu uso e indico</span>', 'Dois deles têm a minha assinatura.')}
  <section class="s" id="sobre"><div class="wrap sobre">
    <div class="quadro rv">${foto('sorri', 'Eduarda Caraciolo no estúdio')}</div>
    <div class="rv d1">${sob('Quem ensina')}<h2>Eduarda <span class="a1">Caraciolo</span></h2>
      <p class="c">Advogada de <b>Direito Civil e ECA</b> e professora de Civil para a OAB no <b>VDE</b>, onde as alunas a chamam de prof. Duda. Coautora do <b>Civil · Prática e Treino</b> e organizadora do <b>Vadão Civil</b>, pela JusPodivm. Nas redes, explica a lei sem complicar e mostra os dados das provas.</p>
      <figure class="dep"><div class="est">${ic('estrela').repeat(5)}</div><q>${esc(DEP_FIXO[0].texto)}</q><cite>${esc(DEP_FIXO[0].nome)}, ${esc(DEP_FIXO[0].detalhe.toLowerCase())}</cite></figure>
      <div class="acoes"><a class="btn out" href="#/depoimentos">Ver depoimentos ${ic('seta')}</a></div></div>
  </div></section>
  ${ctaFinal()}`;
};
const anelNivel = (frac, n) => { const R = 27, C = 2 * Math.PI * R; return `<div class="anel"><svg viewBox="0 0 64 64"><defs><linearGradient id="gradAnel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7A3AE"/><stop offset="1" stop-color="#C48A86"/></linearGradient></defs><circle class="fu" cx="32" cy="32" r="${R}"/><circle class="pr" cx="32" cy="32" r="${R}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${(C * (1 - frac)).toFixed(1)}"/></svg><b>${n}</b></div>`; };

PAG['1-fase'] = () => {
  const f1 = F('f1') || {}, temas = [...new Set(QUESTOES.map(q => q.area))];
  const dist = (f1.dist || []).slice().sort((a, b) => b[1] - a[1]);
  return ph('1ª fase da OAB', 'A <span class="a1">1ª fase</span> da OAB, sem mistério', 'A prova objetiva é a porta de entrada. Aqui você vê como ela funciona, quanto o Direito Civil pesa e onde treinar.',
    [f1.questoes && numL(f1.questoes, 'questões objetivas, de múltipla escolha'), f1.minimo && numL(f1.minimo, f1.minimoTxt || 'acertos para passar'), f1.civil && numL(f1.civil, f1.civilTxt || 'questões de Direito Civil')].filter(Boolean).join(''))
  + (dist.length ? `<section class="s"><div class="wrap">${cab('Distribuição', `Quanto cada matéria vale na <span class="a1">prova objetiva</span>`, esc(f1.distFonte || ''))}
      <div class="est-grid"><div class="caixa rv">${barras(dist.map(([r, v]) => ({ r, v, t: v + (v === 1 ? ' questão' : ' questões'), cls: /civil/i.test(r) ? 'c3' : 'c1' })))}</div>
      <div class="caixa rv d1" style="align-self:start"><h3>Civil e Processo Civil juntos</h3><p>${f1.juntosTxt ? md(f1.juntosTxt) : ''}</p>${f1.fonte ? `<p class="fonte">Fonte: <a href="${esc(f1.fonte)}" target="_blank" rel="noopener">${esc(f1.fonteNome || 'edital')}</a></p>` : ''}</div></div></div></section>` : '')
  + `<section class="s alt"><div class="wrap">${cab('O que estudar', `Os <span class="a2">${temas.length} grandes temas</span> do Código Civil`, 'São os mesmos blocos das questões da área do aluno. Treine um por vez e acompanhe o seu desempenho em cada um.')}
      <div class="cards3">${temas.map((t, k) => { const qs = QUESTOES.filter(q => q.area === t); return `<div class="mini rv d${k % 3}"><span class="ico ${CORES[k % 4]}">${ic(['chapeu', 'chave', 'folha', 'balanca', 'casa', 'coracao', 'livro'][k % 7])}</span><h3>${esc(t)}</h3><p>${qs.map(q => esc(q.tema)).join(' · ')}</p></div>`; }).join('')}</div>
      <div class="acoes" style="justify-content:center;margin-top:34px"><a class="btn" href="#/aluno">${ic('raio')}Treinar esses temas</a><a class="btn out" href="#/gratuitos">${ic('baixar')}Baixar as 30 questões em PDF</a></div></div></section>`
  + blocoArtigos('1', 'Para ler antes da <span class="a1">1ª fase</span>')
  + `<section class="s alt"><div class="wrap">${cab('Curso', 'Para a prova objetiva')}<div class="prods" style="max-width:420px;margin-inline:auto;grid-template-columns:1fr">${cardProd(PRODUTOS.find(p => p.id === 'vde1fase'))}</div></div></section>`
  + ctaFinal('Passou na objetiva? A próxima é a 2ª fase.', 'Na área do aluno você treina Civil de graça desde já. E quando chegar a prova prática, a Eduarda está lá.');
};

PAG['2-fase'] = () => {
  const recurso = artigosDe('2').find(a => /recurso/i.test(a.titulo));
  return ph('2ª fase da OAB', 'A <span class="a1">2ª fase</span> de Civil, peça por peça', 'Uma peça profissional e quatro questões discursivas, todas da área que você escolheu na inscrição. A peça vale metade da nota.',
    numL('5 horas', 'para a peça e as quatro questões') + numL('6,0', 'nota mínima, de 10 pontos') + numL('5,00', 'vale a peça; cada questão, 1,25'))
  + `<section class="s"><div class="wrap">${cab('Estatísticas', 'As peças que mais caíram em <span class="a2">Civil</span>', 'Do 2º ao 46º Exame de Ordem, a prova de Civil cobrou <b>45 peças</b>. Só estas quatro somam 21.')}${rankPecas()}</div></section>`
  + (recurso ? `<section class="s alt"><div class="wrap">${cab('Recursos', 'Não passou por pouco? <span class="a1">O recurso existe</span> para isso.')}<div class="gal">${cardArt(recurso, 'grande')}</div></div></section>` : '')
  + blocoProds('2', 'Para a prova prática de <span class="a1">Civil</span>', 'O livro de treino, o Vade para consultar e as etiquetas para achar o artigo rápido.')
  + vdeSecao()
  + blocoArtigos('2', 'Leituras para a <span class="a1">2ª fase</span>')
  + ctaFinal();
};

PAG['repescagem'] = () => {
  const rep = F('rep') || {}, faq = rep.faq || [];
  return ph('Repescagem', `Repescagem do <span class="a1">${REPESCAGEM.exame} exame</span>`, rep.lede ? md(rep.lede) : 'Quem passou na 1ª fase e não foi aprovado na 2ª pode fazer só a prova prática no exame seguinte, sem refazer a objetiva.',
    numL(REPESCAGEM.curto.split(',')[0], 'data da prova prática da repescagem, às 13h') + (rep.n2 ? numL(rep.n2[0], rep.n2[1]) : '') + numL(Math.max(0, diasAte(REPESCAGEM.data)), 'dias até a prova'))
  + (rep.passos ? `<section class="s"><div class="wrap">${cab('Como funciona', 'A repescagem em <span class="a1">quatro passos</span>')}<div class="cards4">${rep.passos.map(([t, d], k) => `<div class="card ${CORES[k % 4]} rv d${k % 3}"><span class="ico">${ic(['check', 'cal', 'folha', 'trofeu'][k % 4])}</span><b class="num">${k + 1}</b><h3>${esc(t)}</h3><p>${md(d)}</p></div>`).join('')}</div>
      ${rep.fonte ? `<p class="status" style="text-align:center;margin-top:18px">Fonte: <a href="${esc(rep.fonte)}" target="_blank" rel="noopener" style="color:var(--queimado)">${esc(rep.fonteNome || 'OAB')}</a></p>` : ''}</div></section>` : '')
  + vdeSecao()
  + (faq.length ? `<section class="s alt"><div class="wrap dz"><div class="rv">${sob('Perguntas frequentes')}<h2>O que as alunas <span class="a1">mais perguntam</span></h2><div class="quadro">${foto('surpresa', 'Eduarda com expressão de surpresa')}</div></div>
      <div class="rv d1">${acordeao(faq.map(([q, r]) => [esc(q), md(r)]), 'fq')}</div></div></section>` : '')
  + blocoArtigos('rep', 'Para ler antes da <span class="a1">repescagem</span>')
  + blocoProds('2', 'O kit da <span class="a1">repescagem</span>')
  + ctaFinal('Dessa vez, a aprovação vem.', `A repescagem do ${REPESCAGEM.exame} exame é em <b>${REPESCAGEM.texto}</b>.`);
};

PAG['estatisticas'] = () => {
  const ap = F('aprov') || [], f1 = F('f1') || {};
  const dist = (f1.dist || []).slice().sort((a, b) => b[1] - a[1]);
  return ph('Estatísticas sobre a OAB', 'Estatísticas sobre a <span class="a1">OAB</span>', 'Os números do Exame de Ordem e o que eles mostram para quem vai fazer Civil. Sempre com a fonte.',
    ap.length ? numL(String(ap[ap.length - 1].taxa).replace('.', ',') + '%', `de aprovação no ${esc(ap[ap.length - 1].exame)} exame`) : '')
  + (ap.length ? `<section class="s"><div class="wrap">${cab('Aprovação', 'Quantos passam em <span class="a2">cada exame</span>', F('aprovTxt') ? md(F('aprovTxt')) : '')}
      <div class="caixa rv">${colunas(ap.map(a => ({ r: a.exame, v: a.taxa, t: String(a.taxa).replace('.', ',') + '%' })), ap.length - 1)}${F('aprovFonte') ? `<p class="fonte">Fonte: <a href="${esc(F('aprovFonte'))}" target="_blank" rel="noopener">${esc(F('aprovFonteNome') || 'FGV')}</a></p>` : ''}</div></div></section>` : '')
  + `<section class="s ${ap.length ? 'alt' : ''}"><div class="wrap">${cab('2ª fase de Civil', 'As peças que mais caíram em <span class="a2">Civil</span>', 'Do 2º ao 46º Exame de Ordem, a prova de Civil cobrou <b>45 peças</b>. Só estas quatro somam 21.')}${rankPecas()}</div></section>`
  + (dist.length ? `<section class="s"><div class="wrap">${cab('1ª fase', 'Questões por matéria na <span class="a1">prova objetiva</span>')}<div class="caixa rv">${barras(dist.map(([r, v]) => ({ r, v, t: String(v), cls: /civil/i.test(r) ? 'c3' : 'c1' })))}${f1.fonte ? `<p class="fonte">Fonte: <a href="${esc(f1.fonte)}" target="_blank" rel="noopener">${esc(f1.fonteNome || 'edital')}</a></p>` : ''}</div></div></section>` : '')
  + (F('extras') || []).map(x => `<section class="s alt"><div class="wrap">${cab(esc(x.sob), md(x.titulo), x.lede ? md(x.lede) : '')}<div class="caixa rv">${x.tipo === 'colunas' ? colunas(x.itens.map(i => ({ r: i[0], v: i[1], t: i[2] || String(i[1]) }))) : barras(x.itens.map(i => ({ r: i[0], v: i[1], t: i[2] || String(i[1]) })))}${x.fonte ? `<p class="fonte">Fonte: <a href="${esc(x.fonte)}" target="_blank" rel="noopener">${esc(x.fonteNome || 'fonte')}</a></p>` : ''}</div></div></section>`).join('')
  + blocoArtigos('', 'Para entender os <span class="a1">números</span>')
  + ctaFinal();
};

PAG['por-que-civil'] = () => ph('Por que escolher Civil na OAB', 'Por que escolher <span class="a1">Civil</span> na OAB', 'A matéria da 2ª fase é escolhida na inscrição e não muda depois. Estes são os motivos para ficar com Civil.',
    numL('8', 'vezes a apelação caiu, a peça campeã') + numL('21', 'das 45 peças vieram de só quatro tipos'))
  + `<section class="s"><div class="wrap">${cab('Por que Civil?', 'Seis motivos para escolher Civil <span class="a1">na 2ª fase</span>')}
      <div class="cards3">${MOTIVOS.map(([t, d, i], k) => `<div class="mini rv d${k % 3}"><span class="ico ${CORES[k % 4]}">${ic(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
  <section class="s alt"><div class="wrap dz"><div class="rv">${sob('Mitos sobre Civil')}<h2>O que dizem sobre Civil, e <span class="a1">o que a prova mostra</span></h2><div class="quadro">${foto('aula', 'Eduarda explicando, em close')}</div></div>
    <div class="rv d1">${acordeao(DIZEM)}</div></div></section>
  <section class="s"><div class="wrap">${cab('Os números', 'As peças que mais caíram em <span class="a2">Civil</span>')}${rankPecas()}</div></section>`
  + ctaFinal('Escolheu Civil? Então vamos juntas.');

PAG['indico'] = () => ph('O que eu indico', 'O que eu <span class="a1">indico</span>', 'Os materiais que eu uso, escrevi ou organizei para a OAB. Os links levam direto à loja.', numL('2', 'livros com a assinatura da Eduarda') + numL('60', 'etiquetas para o seu Vadão'))
  + `<section class="s"><div class="wrap"><div class="prods">${PRODUTOS.map(cardProd).join('')}</div>
    <p class="status" style="text-align:center;margin-top:26px">Os preços e as edições são os da loja no momento da compra.</p></div></section>` + ctaFinal();

PAG['gratuitos'] = () => { const l = typeof PDFS !== 'undefined' ? PDFS : [];
  return ph('Materiais gratuitos', 'Materiais <span class="a1">gratuitos</span>', 'PDFs para baixar, imprimir e estudar. Feitos pela Eduarda, com a lei e os números conferidos.', numL(String(l.length), l.length === 1 ? 'material para baixar' : 'materiais para baixar') + numL('R$ 0', 'é só baixar'))
  + `<section class="s"><div class="wrap"><div class="pdfs">${l.map((p, k) => `<div class="pdf rv d${k % 2}"><div class="capa-p"><img src="${esc(p.capa)}" alt="Capa: ${esc(p.titulo)}" loading="lazy"></div>
      <div class="tx"><div class="tags"><span class="tag">${esc(p.fase)}</span><span class="tag">${p.paginas} páginas</span></div><h3>${esc(p.titulo)}</h3><p>${esc(p.desc)}</p>
      <div class="acoes"><button class="btn sm" data-baixa="${esc(p.arquivo)}" data-nome="${esc(p.nome)}">${ic('baixar')}Baixar PDF</button></div></div></div>`).join('')}</div>
    <div class="aviso rv" style="margin-top:28px;text-align:center">Quer treinar com correção automática e acompanhar o seu desempenho? As 30 questões também estão na <a href="#/aluno" style="color:var(--wine);font-weight:600">área do aluno</a>, como desafios.</div></div></section>` + ctaFinal(); };
async function baixarArquivo(caminho, nome) {
  try { const d = await window.claude?.use?.('downloads');
    if (d) { const r = await fetch(caminho); if (!r.ok) throw 0; await d.save({ filename: nome, data: await r.blob() }); toast(`${ic('check')} Pronto: <b>${esc(nome)}</b>`); return; } } catch (e) { if (e && e.code === 'declined') return; }
  const a = document.createElement('a'); a.href = caminho; a.download = nome; a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove();
}

let filtroArt = 'Todos';
PAG['artigos'] = () => { const todos = artigosDe(), cats = ['Todos', ...new Set(todos.map(a => a.categoria))];
  const l = filtroArt === 'Todos' ? todos : todos.filter(a => a.categoria === filtroArt);
  return ph('Artigos', 'Artigos sobre a <span class="a1">OAB</span>', 'Datas, dados, regras e estratégias do Exame de Ordem, explicados de forma didática e com as fontes oficiais.', numL(String(todos.length), 'artigos publicados'))
  + `<section class="s"><div class="wrap"><div class="filtros" role="tablist">${cats.map(c => `<button data-cat="${esc(c)}" class="${c === filtroArt ? 'on' : ''}" role="tab" aria-selected="${c === filtroArt}">${esc(c)}</button>`).join('')}</div>
    <div class="gal">${l.map((a, k) => cardArt(a, k === 0 || (k === l.length - 1 && l.length > 3 && (l.length - 3) % 3 === 1) ? 'grande' : (k <= 2 ? 'meio' : ''), k)).join('') || '<div class="vazio" style="grid-column:1/-1"><h3>Em breve</h3><p>Os artigos desta categoria estão a caminho.</p></div>'}</div></div></section>` + ctaFinal(); };
PAG['artigo'] = id => { const a = artigosDe().find(x => x.id === id); if (!a) return PAG['artigos']();
  const outros = artigosDe().filter(x => x.id !== a.id).sort((x, y) => (y.fase === a.fase) - (x.fase === a.fase)).slice(0, 3);
  const corpo = a.blocos.map(b => b.t === 'h' ? `<h2>${md(b.x)}</h2>` : b.t === 'lista' ? `<ul>${b.x.map(i => `<li>${md(i)}</li>`).join('')}</ul>` : b.t === 'nota' ? `<p class="nota">${md(b.x)}</p>` : `<p>${md(b.x)}</p>`).join('');
  return `<article><header class="lcapa"><img src="img/capas/${esc(a.capa)}" alt=""><div class="wrap"><nav class="migalha" style="color:rgba(255,255,255,.7)"><a href="#/">Início</a>${ic('seta')}<a href="#/artigos">Artigos</a></nav>
      <span class="cat">${esc(a.categoria)}</span><h1>${esc(a.titulo)}</h1><p class="sub">${esc(a.subtitulo)}</p>
      <div class="meta"><span>Por Eduarda Caraciolo</span><span>${ic('relogio')} ${a.leitura} min de leitura</span><span>${ic('cal')} ${dataBR(parse(a.data))}</span></div></div>${a.credito ? `<span class="credito">${esc(a.credito)}</span>` : ''}</header>
    <div class="wrap leitura">${(a.destaques || []).length ? `<div class="destq">${a.destaques.map(d => `<div><b>${esc(d.n)}</b><span>${esc(d.t)}</span></div>`).join('')}</div>` : ''}
      <div class="corpo">${corpo}</div>
      ${(a.fontes || []).length ? `<div class="fontes"><h4>Fontes</h4>${a.fontes.filter(f => urlOk(f.url)).map(f => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nome)}</a>`).join('')}</div>` : ''}
      <div class="compart"><a class="btn out sm" href="#/artigos">${ic('volta')}Todos os artigos</a><button class="btn ghost sm" data-copia>${ic('link')}Copiar o link</button><a class="btn sm" href="#/aluno">${ic('raio')}Treinar na área do aluno</a></div></div></article>
    ${outros.length ? `<section class="s alt"><div class="wrap">${cab('Continue lendo', 'Outros <span class="a1">artigos</span>')}<div class="gal">${outros.map((o, k) => cardArt(o, '', k)).join('')}</div></div></section>` : ''}` + ctaFinal(); };

PAG['depoimentos'] = () => { const pub = daArea('depoimento'), l = [...DEP_FIXO, ...pub];
  return ph('Depoimentos', 'Quem estudou com a Eduarda <span class="a1">conta</span>', 'Depoimentos reais de alunas e alunos. Publicados com autorização.', numL(String(l.length), l.length === 1 ? 'depoimento' : 'depoimentos'))
  + `<section class="s"><div class="wrap"><div class="deps">${l.map((d, k) => `<figure class="dp ${d.dest ? 'dest' : ''} rv d${k % 3}"><div class="est">${ic('estrela').repeat(5)}</div><q>${esc(d.texto)}</q><cite><i>${esc(iniciais(d.nome))}</i><span><b>${esc(d.nome)}</b>${esc(d.detalhe || '')}</span></cite></figure>`).join('')}</div>
    <div class="caixa rv" style="margin-top:30px;display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div><h3>Estudou com a Eduarda?</h3><p>Conte como foi. O seu depoimento passa pela Eduarda antes de aparecer aqui.</p></div><a class="btn" href="#/aluno/depoimento">${ic('coracao')}Enviar meu depoimento</a></div></div></section>` + ctaFinal(); };
