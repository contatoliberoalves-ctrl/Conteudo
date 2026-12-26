import { NOME, CONTATO_ZAP, LEVANTAMENTO, CATEGORIAS, COLECOES, SINONIMOS, CATALOGO_ROTULOS, FOTOS } from './config.js';
import { picto } from './pictos.js';

/* ───────── utilidades ───────── */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const semAcento = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const guarda = {
  ler(k, pad) { try { const v = localStorage.getItem('pj:' + k); return v === null ? pad : JSON.parse(v); } catch { return pad; } },
  por(k, v) { try { localStorage.setItem('pj:' + k, JSON.stringify(v)); return true; } catch { return false; } },
};
const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const CAT = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c]));
const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const SIMBOLO = '<svg viewBox="0 0 512 512" aria-hidden="true" focusable="false"><circle class="s-sol" cx="256" cy="188" r="72"/><g class="s-ponte"><path fill-rule="evenodd" d="M88 60h80v240H88zM116 96h24v204h-24zM344 60h80v240h-80zM372 96h24v204h-24z"/><path d="M24 300H488V332Q432 332 404 364V400H364V364Q256 300 148 364V400H108V364Q80 332 24 332Z"/><path d="M136 428h240a12 12 0 0 1 0 24H136a12 12 0 0 1 0-24z"/></g></svg>';
const DEMO = 'exemplo';

/* ───────── estado ───────── */
const margemGuardada = guarda.ler('margem', 'todas');
const salvosGuardados = guarda.ler('salvos', []);
const E = {
  lugares: [],
  porId: new Map(),
  catalogos: {},       // id do lugar → catálogo de produtos e preços
  pronto: false,
  margem: ['pe', 'ba', 'todas'].includes(margemGuardada) ? margemGuardada : 'todas',
  posAntes: null,      // de onde o seletor de cidade parte ao redesenhar (para deslizar)
  salvos: new Set(Array.isArray(salvosGuardados) ? salvosGuardados.filter((x) => typeof x === 'string') : []),
  rota: null,          // rota da lista em tela
  ficha: null,         // id do lugar aberto
  aba: 'info',         // aba da ficha: 'cat' (catálogo) ou 'info'
  pedido: { id: null, q: {} },   // itens escolhidos no catálogo do lugar aberto
  empilhou: false,     // a ficha aberta ocupa uma entrada própria no histórico
  lote: null,
};

/* ───────── transições ───────── */
function transicao(tipo, muda) {
  if (!document.startViewTransition || reduzido()) { muda(); return Promise.resolve(); }
  const raiz = document.documentElement;
  raiz.dataset.vt = tipo;
  let t;
  try { t = document.startViewTransition(muda); } catch { muda(); delete raiz.dataset.vt; return Promise.resolve(); }
  const fim = () => { if (raiz.dataset.vt === tipo) delete raiz.dataset.vt; };
  return t.finished.then(fim, fim);
}

/* ───────── arte do lugar (enquanto o negócio não manda foto) ───────── */
const PULA = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'a', 'o', 'the', 'di', 'del', 'la', 'le', 'em', 'no', 'na']);
// Palavras que dizem o tipo, não o nome: ficam fora da sigla para duas clínicas não saírem iguais.
const GENERICAS = new Set(['restaurante', 'hospital', 'clinica', 'hotel', 'colegio', 'bar', 'escola', 'faculdade', 'academia', 'laboratorio', 'farmacia', 'pousada', 'pizzaria', 'loja', 'studio', 'estudio', 'salao', 'centro', 'instituto', 'grupo', 'casa', 'espaco', 'dr', 'dra', 'churrascaria', 'cafe', 'cafeteria', 'imobiliaria', 'construtora', 'otica', 'universidade', 'vinicola', 'barbearia', 'shopping', 'mercado', 'livraria', 'curso', 'unidade', 'cantina', 'exemplo']);
function iniciais(nome) {
  const todas = nome.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w && !PULA.has(w.toLowerCase()));
  let p = todas.filter((w) => !GENERICAS.has(semAcento(w)));
  if (!p.length) p = todas;
  if (!p.length) return nome.slice(0, 2).toUpperCase();
  if (p.length === 1) return p[0].slice(0, 2).toUpperCase();
  return (p[0][0] + p[1][0]).toUpperCase();
}
function arte(l, classe = '') {
  const h = hash(l.id);
  const dentro = l.foto
    ? `<img src="${esc(l.foto)}" alt="" loading="lazy" decoding="async">`
    : `<span class="arte-letra">${esc(iniciais(l.nome))}</span>${picto(l.cat, 96)}`;
  return `<span class="arte c-${l.cat} ${classe}" style="--g:${((h >>> 6) % 7 - 3) * 7}deg;--p:${(h >>> 11) % 3};--a:${(h >>> 14) % 4 * 25}deg;--e:${(h >>> 17) % 4 * 9}%" aria-hidden="true">${dentro}<span class="arte-brilho"></span></span>`;
}
const foto = (nome, peq) => `fotos/${nome}${peq ? '-p' : ''}.webp`;

/* ───────── dados ───────── */
function indexa(l) {
  l.lado = l.uf === 'BA' ? 'ba' : 'pe';
  l._n = semAcento(l.nome).split(/[^a-z0-9]+/).filter(Boolean);
  l._t = semAcento([l.nome, l.sub, CAT[l.cat]?.nome, l.bairro, l.cidade, (l.tags || []).join(' '), l.desc].filter(Boolean).join(' · '));
  l._p = [...new Set(l._t.split(/[^a-z0-9]+/).filter(Boolean))];
  l._d = ((l.tel || '') + ' ' + (l.zap || '')).replace(/\D/g, '');
  l.contato = !!(l.tel || l.zap || l.ig || l.site);
  return l;
}
function prepara(lista, cats) {
  lista.forEach(indexa);
  E.lugares = lista;
  E.porId = new Map(lista.map((l) => [l.id, l]));
  E.catalogos = { ...(cats?.catalogos || {}) };
  // O lugar de exemplo abre pelo link, mas não entra em lista, busca nem contagem.
  if (cats?.demo?.lugar && cats.demo.catalogo) {
    const d = indexa({ ...cats.demo.lugar, id: DEMO, demo: true });
    E.porId.set(DEMO, d);
    E.catalogos[DEMO] = cats.demo.catalogo;
  }
  E.pronto = true;
}
const naMargem = (l) => E.margem === 'todas' || l.lado === E.margem;
const temCatalogo = (l) => !!E.catalogos[l.id]?.secoes?.length;

const reTermo = (t) => { const inteira = t.endsWith('$'); const m = (inteira ? t.slice(0, -1) : t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return new RegExp('(^|[^a-z0-9])' + m + (inteira ? '(?![a-z0-9])' : '')); };
for (const c of COLECOES) { c._re = c.termos.map(reTermo); c._sem = (c.sem || []).map(reTermo); }
function daColecao(c) {
  return E.lugares.filter((l) => (!c.cats || c.cats.includes(l.cat)) && c._re.some((r) => r.test(l._t)) && !c._sem.some((r) => r.test(l._t)));
}

// Uma palavra do lugar atende ao termo quando começa por ele; termo curto (até 3 letras) exige
// a palavra inteira, para "bar" não trazer barbearia; termo longo aceita variação no fim
// (psicólogo acha psicologia).
function casaPalavra(palavras, termo) {
  if (termo.length <= 3) return palavras.includes(termo);
  if (palavras.some((w) => w.startsWith(termo))) return true;
  if (termo.length < 6) return false;
  const raiz = termo.slice(0, termo.length - 2);
  return palavras.some((w) => w.startsWith(raiz));
}
function busca({ q = '', cat = '', zap = false, ig = false }) {
  const termos = semAcento(q).split(/[^a-z0-9]+/).filter(Boolean);
  const digitos = q.replace(/\D/g, '');
  const porTelefone = digitos.length >= 4 && !/[a-z]/i.test(q);
  const r = [];
  for (const l of E.lugares) {
    if (!naMargem(l)) continue;
    if (cat && l.cat !== cat) continue;
    if (zap && !l.zap) continue;
    if (ig && !l.ig) continue;
    let peso = 0, ok = true;
    if (porTelefone) { ok = l._d.includes(digitos); peso = 1; }
    else for (const t of termos) {
      if (casaPalavra(l._n, t)) peso += 4;
      else if (casaPalavra(l._p, t)) peso += 2;
      else if ((SINONIMOS[t] || []).some((s) => casaPalavra(l._p, s))) peso += 1;
      else { ok = false; break; }
    }
    if (ok) r.push([peso + (l.contato ? .5 : 0), l]);
  }
  if (termos.length) r.sort((a, b) => b[0] - a[0] || a[1].nome.localeCompare(b[1].nome, 'pt-BR'));
  return r.map((x) => x[1]);
}

/* ───────── rotas ───────── */
function leRota() {
  try {
    const bruto = location.hash.replace(/^#\/?/, '');
    const [caminho, qs = ''] = bruto.split('?');
    const partes = caminho.split('/').filter(Boolean).map(decodeURIComponent);
    const p = Object.fromEntries(new URLSearchParams(qs));
    return { nome: partes[0] || 'inicio', arg: partes[1] || '', p };
  } catch { return { nome: 'erro', arg: '', p: {} }; }
}
const hashBusca = (p) => {
  const u = new URLSearchParams();
  for (const k of ['q', 'cat', 'zap', 'ig']) if (p[k]) u.set(k, p[k]);
  const s = u.toString();
  return '#/buscar' + (s ? '?' + s : '');
};
function hashDe(r) {
  if (!r || r.nome === 'inicio') return '#/';
  if (r.nome === 'buscar') return hashBusca(r.p);
  if (r.nome === 'colecao') return '#/colecao/' + r.arg;
  return '#/' + r.nome;
}

/* ───────── pedaços de tela ───────── */
const selo = (l) => `<span class="selo" title="${esc(l.cidade)}, ${esc(l.uf || '')}">${esc(l.uf || '')}</span>`;
function cartao(l) {
  const salvo = E.salvos.has(l.id);
  const sinais = [
    temCatalogo(l) && `<i class="sinal sinal-cat">${picto('catalogo', 13)} ${esc((CATALOGO_ROTULOS[l.cat] || {}).aba || 'Catálogo')}</i>`,
    l.zap && `<i class="sinal">${picto('whatsapp', 13)} WhatsApp</i>`,
    !l.zap && l.tel && `<i class="sinal">${picto('ligar', 13)} Telefone</i>`,
    l.ig && `<i class="sinal">${picto('instagram', 13)} Instagram</i>`,
  ].filter(Boolean).slice(0, 2).join('');
  return `<li class="cartao${E.ficha === l.id ? ' atual' : ''}" data-id="${esc(l.id)}">
    <a class="cartao-link" href="#/l/${encodeURIComponent(l.id)}">
      ${arte(l)}
      <span class="cartao-corpo">
        <span class="cartao-sub">${esc(l.sub || CAT[l.cat]?.nome || '')}</span>
        <span class="cartao-nome">${esc(l.nome)}</span>
        <span class="cartao-meta">${selo(l)}<span>${esc(l.bairro || l.cidade)}</span></span>
        ${sinais ? `<span class="cartao-sinais">${sinais}</span>` : ''}
      </span>
    </a>
    <button class="bt-salvar" type="button" data-salvar="${esc(l.id)}" aria-pressed="${salvo}" aria-label="${salvo ? 'Tirar dos salvos' : 'Salvar'}: ${esc(l.nome)}">${picto(salvo ? 'salvo-cheio' : 'salvo', 20)}</button>
  </li>`;
}
function lista(itens, vazio) {
  if (!itens.length) return vazio;
  E.lote = { itens, ate: Math.min(36, itens.length) };
  return `<ul class="grade" id="lista">${itens.slice(0, E.lote.ate).map(cartao).join('')}</ul>${itens.length > 36 ? '<div class="sentinela" id="sentinela"></div>' : ''}`;
}
const MARGENS = [['pe', 'Petrolina'], ['todas', 'As duas'], ['ba', 'Juazeiro']];
const POS = { pe: 0, todas: 1, ba: 2 };
function margensHTML() {
  const pos = E.posAntes ?? POS[E.margem];
  return `<div class="margens" role="radiogroup" aria-label="Cidade" style="--pos:${pos}">${MARGENS.map(([id, nome]) => `<button type="button" role="radio" class="margem" data-margem="${id}" aria-checked="${E.margem === id}" tabindex="${E.margem === id ? 0 : -1}">${nome}</button>`).join('')}</div>`;
}
const vazioMargem = (texto) => `<div class="vazio">${picto('buscar', 30)}<p>${texto}</p>${E.margem !== 'todas' ? '<button class="bt bt-linha bt-p" type="button" data-margem="todas">Olhar as duas cidades</button>' : ''}</div>`;
const nomeMargem = () => (E.margem === 'pe' ? 'em Petrolina' : E.margem === 'ba' ? 'em Juazeiro' : 'nas duas cidades');
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const zapGuia = (texto) => `https://wa.me/${CONTATO_ZAP}?text=${encodeURIComponent(texto)}`;

function capa(c, n, grande) {
  const cls = c.foto ? '' : ` sem-foto c-${c.cats?.[0] || 'saude'}`;
  return `<a class="capa${cls}" href="#/colecao/${c.id}">
    ${c.foto ? `<img src="${foto(c.foto, !grande)}" alt="" loading="lazy" decoding="async">` : picto(c.cats?.[0] || 'colecoes', 96)}
    <span class="capa-seta" aria-hidden="true">${picto('seta', 18)}</span>
    <span class="capa-n">${plural(n, 'lugar', 'lugares')}</span>
    <span class="capa-titulo">${esc(c.titulo)}</span>
    <span class="capa-texto">${esc(c.texto)}</span>
  </a>`;
}
function colecoesVivas() {
  return COLECOES.map((c) => ({ c, itens: daColecao(c).filter(naMargem) })).filter((x) => x.itens.length >= 3);
}
const trilha = (dentro, classe = '', tag = 'ul') => `<div class="trilha-caixa">
  <button class="trilha-bt antes" type="button" data-rola="-1" aria-label="Ver os anteriores">${picto('seta-esq', 20)}</button>
  <${tag} class="trilha ${classe}">${dentro}</${tag}>
  <button class="trilha-bt depois" type="button" data-rola="1" aria-label="Ver os próximos">${picto('seta', 20)}</button>
</div>`;
const secTopo = (olho, titulo, extra = '') => `<div class="sec-topo"><div><span class="sec-olho">${olho}</span><h2 class="sec-titulo">${titulo}</h2></div>${extra}</div>`;
const marca = () => `<span class="marca-simbolo" aria-hidden="true">${SIMBOLO}</span><span class="marca-nome">Petro<b>Jua</b></span>`;

/* ───────── vistas ───────── */
function vistaInicio() {
  const aqui = E.lugares.filter(naMargem);
  const cont = {};
  for (const l of aqui) cont[l.cat] = (cont[l.cat] || 0) + 1;
  const catsVivas = CATEGORIAS.filter((c) => cont[c.id]);
  const cidades = new Set(aqui.map((l) => l.cidade)).size;
  const palavras = E.margem === 'pe' ? [['Tudo'], ['de'], ['Petrolina', 1], ['num'], ['lugar'], ['só.']]
    : E.margem === 'ba' ? [['Tudo'], ['de'], ['Juazeiro', 1], ['num'], ['lugar'], ['só.']]
      : [['Petrolina'], ['e'], ['Juazeiro'], ['num'], ['lugar', 1], ['só.', 1]];
  const titulo = palavras.map(([w, forte], i) => `<span class="pal" style="--i:${i}">${forte ? `<em>${w}</em>` : w}</span>`).join(' ');

  const cats = catsVivas.map((c, i) => `<a class="cat c-${c.id}" href="#/buscar?cat=${c.id}" data-revela style="--i:${i}"><span class="cat-picto">${picto(c.id, 22)}</span><span class="cat-nome">${esc(c.nome)}<span class="cat-n">${plural(cont[c.id], 'lugar', 'lugares')}</span></span></a>`).join('');

  // "Para conhecer hoje": muda a cada dia, igual para todo mundo; só ficha com contato e conferida em mais de uma fonte.
  const dia = Math.floor(Date.now() / 864e5);
  const hoje = aqui.filter((l) => l.contato && l.conf).sort((a, b) => hash(a.id + dia) - hash(b.id + dia)).slice(0, 10);
  const cols = colecoesVivas().slice(0, 4);

  const lado = { pe: 0, ba: 0 };
  for (const l of E.lugares) lado[l.lado]++;
  const cidade = (m, nome, uf, f) => `<button class="cidade" type="button" data-ir-margem="${m}"><img src="${foto(f)}" alt="" loading="lazy" decoding="async"><span class="cidade-uf">${uf}</span><span class="cidade-nome">${nome}</span><span class="cidade-n">${plural(lado[m], 'lugar', 'lugares')} ${picto('seta', 18)}</span></button>`;

  // Etiquetas mais comuns, para a fita que corre.
  const conta = new Map();
  for (const l of aqui) for (const t of l.tags || []) { const k = semAcento(t); if (k.length > 3) conta.set(k, [t.toLowerCase(), (conta.get(k)?.[1] || 0) + 1]); }
  const tags = [...conta.values()].filter((x) => x[1] >= 3 && !['centro', 'venda', 'aluguel'].includes(semAcento(x[0]))).sort((a, b) => b[1] - a[1]).slice(0, 16).map((x) => x[0]);
  const grupo = (oculto) => `<div class="fita-grupo"${oculto ? ' aria-hidden="true"' : ''}>${tags.map((t) => `<a href="${hashBusca({ q: t })}"${oculto ? ' tabindex="-1"' : ''}>${esc(t)}</a><i></i>`).join('')}</div>`;

  const demo = E.catalogos[DEMO];
  const amostra = demo ? demo.secoes.flatMap((s) => s.itens).filter((i) => i.preco && !i.esgotado).slice(0, 3) : [];

  return `<section class="heroi">
      <img class="heroi-foto dia" src="${foto('ponte-dia')}" alt="" fetchpriority="high" decoding="async">
      <img class="heroi-foto noite" src="${foto('ponte-noite')}" alt="" loading="lazy" decoding="async">
      <div class="miolo heroi-in">
        <p class="heroi-olho"><i></i> Vale do São Francisco</p>
        <h1 class="heroi-titulo">${titulo}</h1>
        <p class="heroi-sub">Comércio, serviços e profissionais dos dois lados da ponte, com contato e catálogo na mão.</p>
        <div class="heroi-pe">
          ${margensHTML()}
          <div class="fatos">
            <div class="fato"><b data-conta="${aqui.length}">${aqui.length}</b><span>lugares</span></div>
            <div class="fato"><b data-conta="${catsVivas.length}">${catsVivas.length}</b><span>categorias</span></div>
            <div class="fato"><b data-conta="${cidades}">${cidades}</b><span>${cidades === 1 ? 'cidade' : 'cidades'}</span></div>
          </div>
        </div>
      </div>
    </section>
    <div class="miolo">
      ${cats ? `<section class="sec">${secTopo('Categorias', 'O que você procura?', `<a class="mais" href="#/buscar">Ver tudo ${picto('seta', 16)}</a>`)}<div class="cats">${cats}</div></section>` : vazioMargem('Ainda não há lugares desta cidade no guia.')}
      ${hoje.length ? `<section class="sec" data-revela>${secTopo('Muda todo dia', 'Para conhecer hoje')}${trilha(hoje.map(cartao).join(''))}</section>` : ''}
      ${cols.length ? `<section class="sec" data-revela>${secTopo('Listas', 'Escolha pelo momento', `<a class="mais" href="#/colecoes">Todas ${picto('seta', 16)}</a>`)}${trilha(cols.map((x, i) => capa(x.c, x.itens.length, i === 0)).join(''), 'mosaico', 'div')}</section>` : ''}
      <section class="sec" data-revela>${secTopo('Um rio, duas cidades', 'De que lado você está?')}<div class="cidades">${cidade('pe', 'Petrolina', 'PE', 'petrolina')}${cidade('ba', 'Juazeiro', 'BA', 'vapor')}</div></section>
    </div>
    ${tags.length >= 6 ? `<div class="fita" data-revela><div class="fita-in">${grupo(false)}${grupo(true)}</div></div>` : ''}
    <div class="miolo">
      <section class="sec" data-revela>
        <div class="vitrine">
          <div>
            <h2>Seu negócio com catálogo e preço, pronto para receber pedido.</h2>
            <p>Cada lugar do ${NOME} pode mostrar produtos, serviços e valores. O cliente escolhe, e o pedido chega montado no WhatsApp do negócio.</p>
            <div class="vitrine-acoes">
              ${demo ? `<a class="bt bt-claro" href="#/l/${DEMO}">${picto('catalogo', 18)} Ver um catálogo de exemplo</a>` : ''}
              ${CONTATO_ZAP ? `<a class="bt bt-vidro" target="_blank" rel="noopener" href="${zapGuia(`Oi! Tenho um negócio e quero colocar meu catálogo no ${NOME}.`)}">${picto('whatsapp', 18)} Quero o meu</a>` : ''}
            </div>
          </div>
          ${amostra.length ? `<div class="amostra" aria-hidden="true"><div class="amostra-topo">Cardápio <span>exemplo</span></div>${amostra.map((i) => `<div class="amostra-item"><div><b>${esc(i.nome)}</b><span>${reais.format(i.preco)}</span></div><i>${picto('mais', 16)}</i></div>`).join('')}<div class="amostra-total">${picto('whatsapp', 18)} Enviar pedido</div></div>` : ''}
        </div>
      </section>
      <footer class="rodape">
        <div class="rodape-marca">${marca()}</div>
        <nav aria-label="Rodapé"><a href="#/buscar">Explorar</a><a href="#/colecoes">Listas</a><a href="#/sobre">Sobre e instalar</a></nav>
        <p>Dados levantados em ${LEVANTAMENTO} em fontes públicas. Confirme com o lugar antes de ir. Fotos da região: ${[...new Set(FOTOS.map((f) => f.autor))].join(', ')}, via Wikimedia Commons (CC BY 2.0). <a class="link" href="#/sobre">Créditos</a></p>
      </footer>
    </div>`;
}
function vistaBuscar(p) {
  const f = { q: p.q || '', cat: CAT[p.cat] ? p.cat : '', zap: p.zap === '1', ig: p.ig === '1' };
  const itens = busca(f);
  const liga = (extra) => hashBusca({ ...p, ...extra });
  const ficha = (ativa, href, rotulo, cls = '') => `<a class="ficha-f${cls}${ativa ? ' ativa' : ''}" href="${href}" role="button" aria-pressed="${ativa}">${rotulo}</a>`;
  const fichas = [ficha(!f.cat, liga({ cat: '' }), 'Tudo'), ...CATEGORIAS.map((c) => ficha(f.cat === c.id, liga({ cat: f.cat === c.id ? '' : c.id }), picto(c.id, 16) + ' ' + esc(c.curto), ' c-' + c.id))].join('');
  const titulo = f.q ? `Busca por “${esc(f.q)}”` : f.cat ? CAT[f.cat].nome : 'Explorar';
  const vazio = `<div class="vazio">${picto('buscar', 30)}<p>Nada ${f.q ? `para “${esc(f.q)}”` : 'por aqui'} ${nomeMargem()}.</p>
    <div class="vazio-acoes">${E.margem !== 'todas' ? '<button class="bt bt-linha bt-p" type="button" data-margem="todas">Olhar as duas cidades</button>' : ''}${f.cat || f.zap || f.ig ? `<a class="bt bt-linha bt-p" href="${hashBusca({ q: f.q })}">Tirar os filtros</a>` : ''}${f.q ? `<a class="bt bt-linha bt-p" href="#/buscar">Ver tudo</a>` : ''}${CONTATO_ZAP ? `<a class="bt bt-linha bt-p" target="_blank" rel="noopener" href="${zapGuia(`Oi! Falta um lugar no ${NOME}: ${f.q}`)}">Avisar que falta</a>` : ''}</div></div>`;
  return `<div class="miolo">
    <div class="cabeca"><h1 class="titulo">${titulo}</h1></div>
    <div class="fichas" role="group" aria-label="Categorias">${fichas}</div>
    <div class="filtros-pe">
      <div class="filtros" role="group" aria-label="Filtros">
        ${ficha(f.zap, liga({ zap: f.zap ? '' : '1' }), picto('whatsapp', 16) + ' Tem WhatsApp')}
        ${ficha(f.ig, liga({ ig: f.ig ? '' : '1' }), picto('instagram', 16) + ' Tem Instagram')}
      </div>
      ${margensHTML()}
    </div>
    <p class="conta" role="status">${plural(itens.length, 'lugar', 'lugares')} ${nomeMargem()}</p>
    ${lista(itens, vazio)}
  </div>`;
}
function vistaColecoes() {
  const cols = colecoesVivas();
  return `<div class="miolo"><div class="cabeca"><h1 class="titulo">Listas pelo momento</h1><p class="sub">Em vez do tipo de lugar, a situação: cada lista junta o que serve para aquilo.</p></div>
    <div class="filtros-pe">${margensHTML()}</div>
    ${cols.length ? `<div class="capas" style="margin-top:20px">${cols.map((x) => capa(x.c, x.itens.length, true)).join('')}</div>` : vazioMargem(`Nenhuma lista com lugares ${nomeMargem()} ainda.`)}</div>`;
}
function vistaColecao(id) {
  const c = COLECOES.find((x) => x.id === id);
  if (!c) return vistaColecoes();
  const itens = daColecao(c).filter(naMargem);
  return `<div class="miolo"><a class="volta" href="#/colecoes" style="margin-top:10px">${picto('voltar', 16)} Listas</a>
    <div class="faixa${c.foto ? '' : ` sem-foto c-${c.cats?.[0] || 'saude'}`}">${c.foto ? `<img src="${foto(c.foto)}" alt="" decoding="async">` : ''}<h1 class="titulo">${esc(c.titulo)}</h1><p class="sub">${esc(c.texto)}</p></div>
    <div class="filtros-pe"><p class="conta" role="status" style="margin:0">${plural(itens.length, 'lugar', 'lugares')} ${nomeMargem()}</p>${margensHTML()}</div>
    <div style="height:16px"></div>
    ${lista(itens, vazioMargem(`Nenhum lugar desta lista ${nomeMargem()}.`))}</div>`;
}
function vistaSalvos() {
  const itens = E.lugares.filter((l) => E.salvos.has(l.id));
  const vazio = `<div class="vazio">${picto('salvo', 30)}<p>Nada salvo ainda. Toque no marcador de qualquer lugar e ele fica guardado aqui, neste aparelho.</p><a class="bt bt-rio bt-p" href="#/buscar">Explorar os lugares</a></div>`;
  return `<div class="miolo"><div class="cabeca"><h1 class="titulo">Salvos</h1>
    ${itens.length ? `<p class="sub">Guardados neste aparelho, sem cadastro.</p><div class="acoes-linha"><button class="bt bt-linha bt-p" type="button" id="bt-mandar-salvos">${picto('compartilhar', 16)} Mandar a lista</button></div>` : ''}</div>
    <div style="height:10px"></div>
    ${lista(itens, vazio)}</div>`;
}
function vistaSobre() {
  return `<div class="miolo"><section class="texto">
    <h1 class="titulo">Sobre o ${NOME}</h1>
    <p>O ${NOME} junta comércio, serviço e profissional de Petrolina, Juazeiro e do Vale do São Francisco num lugar só, dos dois lados da ponte. Hoje são ${E.lugares.length} lugares.</p>
    <h2>De onde vêm os dados</h2>
    <p>As fichas foram levantadas em ${LEVANTAMENTO} em fontes públicas da internet: o site e o Instagram do próprio negócio quando existem, e também guias e diretórios locais. Telefone e endereço só entram quando aparecem numa dessas fontes; quando duas fontes discordam, o campo fica vazio. Ninguém foi visitado nem recebeu ligação para conferir, então cada ficha diz se veio de uma fonte só ou de mais de uma. Horário e contato mudam: confirme antes de sair de casa.</p>
    ${CONTATO_ZAP ? `<p><a class="bt bt-rio" target="_blank" rel="noopener" href="${zapGuia(`Oi! Quero corrigir ou incluir um lugar no ${NOME}.`)}">${picto('whatsapp', 18)} Corrigir ou incluir um lugar</a></p>` : ''}
    <h2>Catálogo de produtos e preços</h2>
    <p>Cada ficha tem uma aba de catálogo. Ela só é preenchida com o que o próprio negócio envia: o ${NOME} não inventa produto nem preço. Enquanto o lugar não manda o dele, a aba oferece pedir o catálogo direto pelo WhatsApp do negócio. <a class="link" href="#/l/${DEMO}">Veja um exemplo de catálogo</a>.</p>
    <h2>Privacidade</h2>
    <p>O guia lista negócios e escritórios com o contato profissional que eles mesmos divulgam. Profissional autônomo só entra a pedido dele. Não há cadastro: os lugares salvos e a sua cidade preferida ficam só neste aparelho. ${CONTATO_ZAP ? `Quer tirar ou corrigir uma ficha? <a class="link" target="_blank" rel="noopener" href="${zapGuia(`Oi! Quero tirar ou corrigir uma ficha do ${NOME}.`)}">Fale com a gente</a> e ela sai do ar.` : 'O canal para pedir correção ou retirada de uma ficha abre junto com o lançamento.'}</p>
    <h2>Instalar como aplicativo</h2>
    <dl class="passos">
      <div><dt>Android</dt><dd>No Chrome, toque nos três pontos e em “Instalar app” ou “Adicionar à tela inicial”.</dd></div>
      <div><dt>iPhone e iPad</dt><dd>No Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.</dd></div>
      <div><dt>Windows</dt><dd>No Chrome ou no Edge, clique no ícone de instalar que aparece na barra de endereço.</dd></div>
      <div><dt>Mac</dt><dd>No Chrome ou no Edge, use o ícone de instalar na barra de endereço. No Safari, menu Arquivo, “Adicionar ao Dock”.</dd></div>
    </dl>
    <p>Depois de aberto uma vez com internet, o guia fica guardado e abre mesmo sem sinal.</p>
    <h2>Tem um negócio no Vale?</h2>
    <p>A ficha básica é gratuita. ${CONTATO_ZAP ? 'Fale com a gente para incluir, completar, publicar o catálogo ou destacar a sua.' : 'O canal para incluir negócios e publicar catálogos abre junto com o lançamento.'}</p>
    ${CONTATO_ZAP ? `<p><a class="bt bt-linha" target="_blank" rel="noopener" href="${zapGuia(`Oi! Tenho um negócio e quero aparecer no ${NOME}.`)}">${picto('whatsapp', 18)} Falar com o ${NOME}</a></p>` : ''}
    <h2>Fotos da região</h2>
    <p>As fotos da ponte, do rio e das cidades são do Wikimedia Commons, usadas sob a licença <a class="link" target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/2.0/deed.pt-br">CC BY 2.0</a>, reduzidas e recortadas.</p>
    <ul class="creditos">${FOTOS.map((f) => `<li><a class="link" target="_blank" rel="noopener" href="${esc(f.url)}">${esc(f.oque)}</a>, de ${esc(f.autor)}</li>`).join('')}</ul>
  </section></div>`;
}
function esqueleto() {
  return `<div class="miolo esqueleto" aria-hidden="true"><div class="esq alto"></div>${'<div class="esq"></div>'.repeat(3)}</div><p class="so-leitor" role="status">Carregando o guia.</p>`;
}

/* ───────── catálogo de produtos e preços ───────── */
const rotulos = (l) => CATALOGO_ROTULOS[l.cat] || { aba: 'Catálogo', enviar: 'Enviar pedido', oi: 'pedido' };
const itensDe = (id) => (E.catalogos[id]?.secoes || []).flatMap((s) => s.itens);
function precoHTML(i) {
  if (i.preco == null) return '<p class="item-preco">Sob consulta</p>';
  return `<p class="item-preco">${i.de ? `<s>${reais.format(i.de)}</s>` : ''}${i.aPartir ? '<small>a partir de </small>' : ''}${reais.format(i.preco)}${i.unidade ? ` <small>/ ${esc(i.unidade)}</small>` : ''}</p>`;
}
function qtdHTML(i) {
  if (i.esgotado) return '<span class="item-fim">Esgotado</span>';
  const n = E.pedido.q[i.id] || 0;
  const mais = `<button class="bt-qtd mais" type="button" data-qtd="1" data-item="${esc(i.id)}" aria-label="Adicionar ${esc(i.nome)}"><i>${picto('mais', 18)}</i></button>`;
  if (!n) return mais;
  return `<button class="bt-qtd" type="button" data-qtd="-1" data-item="${esc(i.id)}" aria-label="Tirar um: ${esc(i.nome)}"><i>${picto('menos', 18)}</i></button><b aria-label="${n} no pedido">${n}</b>${mais}`;
}
function catalogoHTML(l) {
  const c = E.catalogos[l.id];
  const r = rotulos(l);
  if (!temCatalogo(l)) {
    const pede = `Oi! Vi vocês no ${NOME}. Podem me mandar ${l.cat === 'comer-beber' ? 'o cardápio' : 'a lista de produtos e serviços'} com os preços?`;
    return `<div class="cat-vazio"><i>${picto('catalogo', 26)}</i>
      <h3>${esc(l.nome)} ainda não publicou ${l.cat === 'comer-beber' ? 'o cardápio' : 'o catálogo'} aqui.</h3>
      <p>Quando publicar, os itens e os preços aparecem nesta aba, e dá para montar o pedido e mandar direto no WhatsApp.</p>
      <div class="vazio-acoes">
        ${l.zap ? `<a class="bt bt-zap bt-p" target="_blank" rel="noopener" href="https://wa.me/${l.zap}?text=${encodeURIComponent(pede)}">${picto('whatsapp', 18)} Pedir pelo WhatsApp</a>` : ''}
        <a class="bt bt-linha bt-p" href="#/l/${DEMO}">Ver um exemplo</a>
        ${CONTATO_ZAP ? `<a class="bt bt-linha bt-p" target="_blank" rel="noopener" href="${zapGuia(`Oi! Sou de "${l.nome}" e quero publicar meu catálogo no ${NOME}.`)}">É o seu negócio?</a>` : ''}
      </div></div>`;
  }
  const nav = c.secoes.length > 1 ? `<div class="cat-nav" role="group" aria-label="Seções">${c.secoes.map((s, i) => `<button type="button" data-ir-sec="${i}">${esc(s.nome)}</button>`).join('')}</div>` : '';
  const secoes = c.secoes.map((s, i) => `<section class="cat-sec" id="cat-sec-${i}"><h3>${esc(s.nome)}</h3><ul class="itens">${s.itens.map((it) => `<li class="item${it.esgotado ? ' esgotado' : ''}" data-item-linha="${esc(it.id)}">
      <div><p class="item-nome">${esc(it.nome)}${it.destaque ? `<span class="item-selo">${esc(it.destaque === true ? 'Destaque' : it.destaque)}</span>` : ''}</p>${it.desc ? `<p class="item-desc">${esc(it.desc)}</p>` : ''}${precoHTML(it)}</div>
      ${it.foto ? `<img class="item-foto" src="${esc(it.foto)}" alt="" loading="lazy">` : ''}
      ${c.pedido === false ? '' : `<div class="item-qtd">${qtdHTML(it)}</div>`}
    </li>`).join('')}</ul></section>`).join('');
  const nota = l.demo ? 'Exemplo fictício: itens e preços inventados para mostrar o formato.' : `Itens e preços informados pelo próprio negócio${c.atualizado ? ` em ${esc(c.atualizado)}` : ''}. Confirme na hora do pedido.`;
  return `${nav}${secoes}<p class="cat-nota">${nota}</p>`;
}
function resumoPedido() {
  const its = itensDe(E.pedido.id).filter((i) => E.pedido.q[i.id]);
  const qtd = its.reduce((s, i) => s + E.pedido.q[i.id], 0);
  const total = its.reduce((s, i) => s + (i.preco || 0) * E.pedido.q[i.id], 0);
  return { its, qtd, total, consulta: its.some((i) => i.preco == null) };
}
function pedidoHTML(l) {
  const { qtd, total, consulta } = resumoPedido();
  if (!qtd) return '';
  return `<div class="pedido"><div class="pedido-res"><b>${reais.format(total)}${consulta ? ' +' : ''}</b><span>${plural(qtd, 'item', 'itens')}${consulta ? ', parte sob consulta' : ''}</span></div>
    <button class="bt bt-zap" type="button" data-enviar-pedido>${picto('whatsapp', 18)} ${esc(rotulos(l).enviar)}</button></div>`;
}
function mudaQtd(itemId, d) {
  const l = E.porId.get(E.ficha);
  const it = l && itensDe(l.id).find((i) => i.id === itemId);
  if (!it || it.esgotado) return;
  const n = Math.max(0, Math.min(99, (E.pedido.q[itemId] || 0) + d));
  if (n) E.pedido.q[itemId] = n; else delete E.pedido.q[itemId];
  const caixa = $(`[data-item-linha="${CSS.escape(itemId)}"] .item-qtd`);
  if (caixa) {
    caixa.innerHTML = qtdHTML(it);
    $('b', caixa)?.classList.add('quique');
    $(`[data-qtd="${n ? d : 1}"]`, caixa)?.focus({ preventScroll: true });
  }
  const barra = $('#pedido-caixa');
  const havia = !!barra.firstElementChild;
  const { qtd, total, consulta } = resumoPedido();
  if (qtd && havia) {
    $('.pedido-res b', barra).textContent = reais.format(total) + (consulta ? ' +' : '');
    $('.pedido-res span', barra).textContent = plural(qtd, 'item', 'itens') + (consulta ? ', parte sob consulta' : '');
    $('.pedido-res b', barra).classList.remove('quique'); void barra.offsetWidth; $('.pedido-res b', barra).classList.add('quique');
  } else barra.innerHTML = pedidoHTML(l);
  const conta = $('#aba-cat em');
  if (conta) { conta.textContent = qtd || ''; conta.hidden = !qtd; }
  if (d > 0) navigator.vibrate?.(8);
}
function textoPedido(l) {
  const { its, total, consulta } = resumoPedido();
  const linhas = its.map((i) => `• ${E.pedido.q[i.id]}x ${i.nome}${i.preco == null ? ' (sob consulta)' : ` (${reais.format(i.preco)})`}`);
  return `Oi! Vi vocês no ${NOME} e quero fazer um ${rotulos(l).oi}:\n${linhas.join('\n')}\n\nTotal${consulta ? ' sem os itens sob consulta' : ''}: ${reais.format(total)}`;
}
function enviaPedido() {
  const l = E.porId.get(E.ficha);
  if (!l) return;
  const texto = textoPedido(l);
  if (l.zap) { window.open(`https://wa.me/${l.zap}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener'); return; }
  const fim = (ok) => aviso(l.demo
    ? (ok ? 'No exemplo o pedido não é enviado. A mensagem que iria para o WhatsApp foi copiada.' : 'No exemplo o pedido não é enviado. Num lugar de verdade, ele abre o WhatsApp do negócio.')
    : (ok ? 'Este lugar não tem WhatsApp no guia. O pedido foi copiado para você colar onde quiser.' : 'Não deu para copiar o pedido.'));
  (navigator.clipboard ? navigator.clipboard.writeText(texto) : Promise.reject()).then(() => fim(true), () => fim(false));
}

/* ───────── ficha do lugar ───────── */
function telHref(t) {
  const d = t.split(/[\/|;]| ou /)[0].replace(/\D/g, '');
  if (/^(0800|0300|3003|4004|4020)/.test(d)) return 'tel:' + d;
  return d.length === 10 || d.length === 11 ? 'tel:+55' + d : null;
}
function croqui(l) {
  const pe = l.lado === 'pe';
  const fora = !['Petrolina', 'Juazeiro'].includes(l.cidade);
  const rotulo = (fora ? `${l.cidade}, ` : '') + (pe ? 'lado pernambucano' : 'lado baiano');
  return `<svg class="croqui" viewBox="0 0 320 120" role="img" aria-label="${esc(l.cidade)} fica na margem ${pe ? 'pernambucana' : 'baiana'} do rio São Francisco">
    <path class="cq-lado" d="${pe ? 'M0 0H320V52C290 46 250 52 200 52S80 44 0 50Z' : 'M0 72C80 66 150 72 200 72S280 68 320 72V120H0Z'}"/>
    <path class="cq-rio" d="M0 50C80 44 120 58 200 52S290 46 320 52V72C280 68 250 74 200 72S80 66 0 72Z"/>
    <path class="cq-ponte" d="M170 36V86"/><path class="cq-torre" d="M163 54h14M163 68h14"/>
    <text class="cq-rotulo${pe ? ' cq-aqui' : ''}" x="14" y="24">PETROLINA · PE</text><text class="cq-rotulo${pe ? '' : ' cq-aqui'}" x="14" y="104">JUAZEIRO · BA</text>
    <text class="cq-rio-nome" x="150" y="65" text-anchor="end">rio São Francisco</text>
    <text class="cq-fica" x="306" y="${pe ? 24 : 104}" text-anchor="end">${esc(rotulo)}</text>
  </svg>`;
}
function infoHTML(l) {
  const bairroNoEnd = l.bairro && l.end && semAcento(l.end).includes(semAcento(l.bairro));
  const onde = [l.end, bairroNoEnd ? null : l.bairro, `${l.cidade}${l.uf ? ' · ' + l.uf : ''}`].filter(Boolean);
  const tel = l.tel ? telHref(l.tel) : null;
  const dados = [
    l.tel && `<div class="dado"><dt>Telefone</dt><dd>${tel ? `<a class="link" href="${tel}">${esc(l.tel)}</a>` : esc(l.tel)}</dd></div>`,
    l.ig && `<div class="dado"><dt>Instagram</dt><dd>@${esc(l.ig)}</dd></div>`,
    l.hor && `<div class="dado"><dt>Horário</dt><dd>${esc(l.hor)}</dd></div>`,
    l.preco && `<div class="dado"><dt>Faixa de preço</dt><dd>${esc(l.preco)}</dd></div>`,
    l.ent != null && `<div class="dado"><dt>Entrega</dt><dd>${l.ent ? 'Faz entrega' : 'Não faz entrega'}</dd></div>`,
    l.pag?.length && `<div class="dado"><dt>Pagamento</dt><dd>${esc(l.pag.join(', '))}</dd></div>`,
  ].filter(Boolean).join('');
  const semHorario = l.hor ? '' : `<p class="nota">Horário não confirmado.${l.tel || l.zap ? ' Vale ligar antes.' : ''}</p>`;
  const origem = l.conf
    ? `Conferido em mais de uma fonte pública em ${LEVANTAMENTO}.`
    : `Vem de uma fonte só (guia ou diretório), levantada em ${LEVANTAMENTO}.`;
  if (l.demo) return `<section class="ficha-sec"><h2>Contato e horário</h2><dl class="dados">${dados}</dl><p class="nota">Num lugar de verdade, aqui ficam telefone, Instagram, endereço e o lado do rio.</p></section>`;
  return `${l.tags?.length ? `<section class="ficha-sec"><h2>O que tem</h2><ul class="tags">${l.tags.map((t) => `<li><a href="${hashBusca({ q: t })}">${esc(t)}</a></li>`).join('')}</ul></section>` : ''}
    <section class="ficha-sec"><h2>Contato e horário</h2>${dados ? `<dl class="dados">${dados}</dl>` : ''}${l.contato ? '' : '<p class="nota">Ainda sem telefone confirmado. O botão Rota abre o lugar no mapa.</p>'}${semHorario}</section>
    <section class="ficha-sec"><h2>Onde fica</h2>
      <p class="onde">${onde.map(esc).join('<br>')}</p>
      ${l.end ? `<button class="bt bt-linha bt-p" type="button" data-copiar="${esc(onde.join(', '))}">${picto('copiar', 16)} Copiar endereço</button>` : ''}
      ${croqui(l)}
    </section>
    <p class="ficha-rodape">${origem} Confirme com o lugar antes de ir.${CONTATO_ZAP ? ` <a class="link" target="_blank" rel="noopener" href="${zapGuia(`Oi! Correção na ficha "${l.nome}" do ${NOME}: `)}">Corrigir esta ficha</a>` : ''}</p>`;
}
function fichaHTML(l) {
  const c = CAT[l.cat];
  const salvo = E.salvos.has(l.id);
  const mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([l.nome, l.end, l.bairro, l.cidade, l.uf].filter(Boolean).join(', '));
  const tel = l.tel ? telHref(l.tel) : null;
  const acao = (href, p, rotulo, forte, fora = true) => `<a class="acao${forte ? ' forte' : ''}" href="${href}"${fora ? ' target="_blank" rel="noopener"' : ''}><i>${picto(p, 22)}</i>${rotulo}</a>`;
  const acoes = l.demo ? '' : [
    l.zap && acao(`https://wa.me/${l.zap}?text=${encodeURIComponent(`Oi! Vi vocês no ${NOME}.`)}`, 'whatsapp', 'WhatsApp', true),
    tel && acao(tel, 'ligar', 'Ligar', false, false),
    l.ig && acao(`https://www.instagram.com/${encodeURIComponent(l.ig)}/`, 'instagram', 'Instagram'),
    l.site && acao(esc(l.site), 'site', 'Site'),
    acao(mapa, 'rota', 'Rota'),
  ].filter(Boolean).join('');
  const { qtd } = resumoPedido();
  const naCat = E.aba === 'cat';
  return `<article class="ficha" data-id="${esc(l.id)}">
    <div class="ficha-barra">
      <button class="bt-icone" type="button" data-fechar aria-label="Fechar a ficha">${picto('fechar', 22)}</button>
      <div>${l.demo ? '' : `<button class="bt-icone" type="button" data-compartilhar="${esc(l.id)}" aria-label="Compartilhar">${picto('compartilhar', 20)}</button>
      <button class="bt-icone bt-salvar" type="button" data-salvar="${esc(l.id)}" aria-pressed="${salvo}" aria-label="${salvo ? 'Tirar dos salvos' : 'Salvar'}: ${esc(l.nome)}">${picto(salvo ? 'salvo-cheio' : 'salvo', 20)}</button>`}</div>
    </div>
    ${arte(l, 'ficha-capa')}
    <div class="ficha-corpo">
      <p class="ficha-cat c-${l.cat}"><a href="#/buscar?cat=${l.cat}">${picto(l.cat, 14)} ${esc(l.demo ? c.nome : l.sub || c.nome)}</a></p>
      <h1 class="ficha-nome" tabindex="-1">${esc(l.nome)}</h1>
      <p class="ficha-meta">${selo(l)} ${esc([l.bairro, l.cidade].filter(Boolean).join(' · '))}</p>
      ${l.demo ? `<p class="ficha-aviso">${esc(l.desc)}</p>` : l.desc ? `<p class="ficha-desc">${esc(l.desc)}</p>` : ''}
      ${acoes ? `<div class="acoes">${acoes}</div>` : ''}
      <div class="abas" role="tablist" aria-label="Seções da ficha" style="--aba:${naCat ? 0 : 1}">
        <button class="aba" type="button" role="tab" id="aba-cat" data-aba="cat" aria-controls="aba-painel" aria-selected="${naCat}" tabindex="${naCat ? 0 : -1}">${picto('catalogo', 16)} ${esc(rotulos(l).aba)} <em${qtd ? '' : ' hidden'}>${qtd || ''}</em></button>
        <button class="aba" type="button" role="tab" id="aba-info" data-aba="info" aria-controls="aba-painel" aria-selected="${!naCat}" tabindex="${naCat ? -1 : 0}">${picto('info', 16)} Informações</button>
      </div>
      <div class="aba-painel" id="aba-painel" role="tabpanel" aria-labelledby="aba-${E.aba}">${naCat ? catalogoHTML(l) : infoHTML(l)}</div>
    </div>
    <div id="pedido-caixa">${pedidoHTML(l)}</div>
  </article>`;
}
function trocaAba(aba, foco) {
  const l = E.porId.get(E.ficha);
  if (!l || aba === E.aba || !['cat', 'info'].includes(aba)) return;
  E.aba = aba;
  $('.abas').style.setProperty('--aba', aba === 'cat' ? 0 : 1);
  for (const b of $$('.aba')) { const on = b.dataset.aba === aba; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }
  const p = $('#aba-painel');
  p.setAttribute('aria-labelledby', 'aba-' + aba);
  p.innerHTML = aba === 'cat' ? catalogoHTML(l) : infoHTML(l);
  p.style.animation = 'none'; void p.offsetWidth; p.style.animation = '';
  if (foco) $('#aba-' + aba).focus();
}

/* ───────── pintura ───────── */
const VISTAS = {
  inicio: () => vistaInicio(),
  buscar: (r) => vistaBuscar(r.p),
  colecoes: () => vistaColecoes(),
  colecao: (r) => vistaColecao(r.arg),
  salvos: () => vistaSalvos(),
  sobre: () => vistaSobre(),
};
const TITULOS = { inicio: '', buscar: 'Explorar', colecoes: 'Listas', colecao: 'Listas', salvos: 'Salvos', sobre: 'Sobre' };

let revelador = null;
function vivifica(raiz) {
  // Entrada ao rolar.
  if (revelador) for (const el of $$('[data-revela]:not(.visto)', raiz)) revelador.observe(el);
  // Números que contam.
  const parado = reduzido();
  for (const el of $$('[data-conta]', raiz)) {
    const fim = +el.dataset.conta;
    if (parado || !fim) continue;
    const t0 = performance.now(), dur = 1100;
    el.textContent = '0';
    const passo = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(fim * (1 - Math.pow(1 - k, 3)));
      if (k < 1 && el.isConnected) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
}
function pintaVista(r) {
  E.rota = r;
  E.lote = null;
  const v = $('#vista');
  v.innerHTML = VISTAS[r.nome](r);
  document.documentElement.dataset.vista = r.nome;
  marcaNav(r);
  observaLote();
  vivifica(v);
  rolou();
  const q = $('#q');
  if (document.activeElement !== q) q.value = r.nome === 'buscar' ? r.p.q || '' : '';
}
function marcaNav(r) {
  const atual = r.nome === 'colecao' ? 'colecoes' : r.nome;
  for (const a of $$('[data-nav]')) {
    const on = a.dataset.nav === atual;
    a.classList.toggle('ativa', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
}
function observaLote() {
  const s = $('#sentinela');
  if (!s || !E.lote) return;
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting) || !E.lote) return;
    const { itens, ate } = E.lote;
    const novo = Math.min(ate + 36, itens.length);
    $('#lista')?.insertAdjacentHTML('beforeend', itens.slice(ate, novo).map(cartao).join(''));
    E.lote.ate = novo;
    if (novo >= itens.length) { io.disconnect(); s.remove(); }
  }, { rootMargin: '700px' });
  io.observe(s);
}
// A ficha cobre a tela (ou abre em gaveta com véu): o que está atrás sai do alcance do teclado e do leitor.
function isola() {
  const cobre = !!E.ficha;
  for (const s of ['.topo', '.coluna', '.barra']) $(s).inert = cobre;
  $('#veu').hidden = !cobre;
  document.documentElement.classList.toggle('com-ficha', cobre);
}
function pintaFicha(id) {
  const l = id && E.porId.get(id);
  const painel = $('#painel');
  if (l && E.pedido.id !== l.id) { E.pedido = { id: l.id, q: {} }; E.aba = temCatalogo(l) ? 'cat' : 'info'; }
  E.ficha = l ? l.id : null;
  painel.innerHTML = l ? fichaHTML(l) : '';
  painel.classList.toggle('aberta', !!l);
  painel.scrollTop = 0;
  for (const li of $$('.cartao')) li.classList.toggle('atual', !!l && li.dataset.id === l.id);
  isola();
}
function titulo(r, l) {
  const t = l ? l.nome : TITULOS[r.nome];
  document.title = (t ? t + ' · ' : '') + NOME + (t ? '' : ' · Petrolina, Juazeiro e o Vale num lugar só');
}
const cartaoDe = (id) => $(`.cartao[data-id="${CSS.escape(id)}"]`);

let ultimoHash = null;
function rotear() {
  if (!E.pronto || location.hash === ultimoHash) return;
  ultimoHash = location.hash;
  const r = leRota();

  if (r.nome === 'l') {
    const l = E.porId.get(r.arg);
    if (!l) { location.replace('#/'); return; }
    if (!E.rota) pintaVista({ nome: 'inicio', arg: '', p: {} });
    const origem = E.ficha ? null : cartaoDe(l.id)?.querySelector('.arte');
    if (origem) origem.style.viewTransitionName = 'placa';
    transicao('ficha', () => {
      if (origem) origem.style.viewTransitionName = '';
      pintaFicha(l.id);
      const destino = origem && $('.ficha-capa');
      if (destino) destino.style.viewTransitionName = 'placa';
      $('.ficha-nome')?.focus({ preventScroll: true });
    }).then(() => { for (const p of $$('.arte')) p.style.viewTransitionName = ''; });
    titulo(r, l);
    return;
  }

  if (!VISTAS[r.nome]) { location.replace('#/'); return; }
  const fechando = E.ficha;
  const mesma = E.rota && E.rota.nome === r.nome && E.rota.arg === r.arg && JSON.stringify(E.rota.p) === JSON.stringify(r.p);
  const soFiltro = E.rota && E.rota.nome === 'buscar' && r.nome === 'buscar';
  const muda = () => {
    if (fechando) pintaFicha(null);
    if (!mesma) pintaVista(r);
    if (!mesma && !soFiltro) scrollTo(0, 0);
    // Ao fechar a ficha, o foco volta para o cartão de onde ela saiu.
    if (fechando && mesma) cartaoDe(fechando)?.querySelector('.cartao-link')?.focus({ preventScroll: true });
  };
  if (fechando) transicao('fecha', muda);
  else if (mesma || soFiltro) muda();
  else transicao('vista', muda);
  if (fechando) E.empilhou = false;
  titulo(r);
}
// Fechar a ficha é voltar para a lista: a URL manda, e qualquer rota que não seja de ficha a fecha.
function fechaFicha() {
  if (!E.ficha) return;
  if (E.empilhou && history.length > 1) history.back();
  else location.replace(hashDe(E.rota));
}

/* ───────── cidade ───────── */
function trocaMargem(m, foco) {
  if (m === E.margem || !['pe', 'ba', 'todas'].includes(m)) return;
  E.posAntes = POS[E.margem];
  E.margem = m;
  guarda.por('margem', m);
  if (!E.rota) { E.posAntes = null; return; }
  pintaVista(E.rota);
  E.posAntes = null;
  const v = $('#vista');
  v.classList.remove('troca'); void v.offsetWidth; v.classList.add('troca');
  // O seletor nasce na posição antiga e desliza até a nova.
  requestAnimationFrame(() => requestAnimationFrame(() => { for (const g of $$('.margens')) g.style.setProperty('--pos', POS[m]); }));
  if (foco) $('.margem[aria-checked="true"]')?.focus({ preventScroll: true });
}

/* ───────── salvos, tema, avisos ───────── */
let avisoT;
function aviso(texto, acao) {
  const a = $('#aviso');
  const fecha = () => { a.classList.remove('visivel'); a.inert = true; };
  a.innerHTML = `<span>${esc(texto)}</span>${acao ? `<button type="button" class="aviso-bt">${esc(acao.rotulo)}</button>` : ''}`;
  a.inert = false;
  a.classList.add('visivel');
  if (acao) $('.aviso-bt', a).onclick = () => { fecha(); acao.faz(); };
  clearTimeout(avisoT);
  avisoT = setTimeout(fecha, acao ? 6000 : 4500);
}
function alternaSalvo(id, quieto) {
  const l = E.porId.get(id);
  if (!l) return;
  const vai = !E.salvos.has(id);
  vai ? E.salvos.add(id) : E.salvos.delete(id);
  const guardou = guarda.por('salvos', [...E.salvos]);
  if (E.rota?.nome === 'salvos') pintaVista(E.rota);
  for (const b of $$(`[data-salvar="${CSS.escape(id)}"]`)) {
    b.setAttribute('aria-pressed', vai);
    b.setAttribute('aria-label', (vai ? 'Tirar dos salvos' : 'Salvar') + ': ' + l.nome);
    b.innerHTML = picto(vai ? 'salvo-cheio' : 'salvo', 20);
    if (vai && !reduzido()) b.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.34,1.5,.5,1)' });
  }
  contaSalvos();
  if (vai) navigator.vibrate?.(10);
  if (quieto) return;
  if (vai) aviso(guardou ? 'Salvo neste aparelho.' : 'Salvo só até fechar: este navegador não deixa guardar.');
  else aviso('Tirado dos salvos.', { rotulo: 'Desfazer', faz: () => alternaSalvo(id, true) });
}
function contaSalvos() {
  const n = [...E.salvos].filter((id) => !E.pronto || E.porId.has(id)).length;
  for (const el of $$('[data-conta-salvos]')) { el.textContent = n || ''; el.hidden = !n; }
}
function pintaTema() {
  const escuro = document.documentElement.dataset.tema === 'escuro';
  const b = $('#bt-tema');
  b.innerHTML = picto(escuro ? 'sol' : 'lua', 22);
  b.setAttribute('aria-label', escuro ? 'Trocar para o modo claro' : 'Trocar para o modo escuro');
  $('#meta-tema').content = escuro ? '#0A100F' : '#FFFFFF';
}
function trocaTema() {
  const raiz = document.documentElement;
  const novo = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  const r = $('#bt-tema').getBoundingClientRect();
  raiz.style.setProperty('--tx', r.left + r.width / 2 + 'px');
  raiz.style.setProperty('--ty', r.top + r.height / 2 + 'px');
  transicao('tema', () => { raiz.dataset.tema = novo; pintaTema(); });
  try { localStorage.setItem('pj:tema', novo); } catch { /* sem armazenamento: vale só nesta visita */ }
}
async function compartilha(dados, okCopia) {
  try {
    if (navigator.share) { await navigator.share(dados); return; }
    await navigator.clipboard.writeText([dados.text, dados.url].filter(Boolean).join('\n'));
    aviso(okCopia);
  } catch (e) { if (e?.name !== 'AbortError') aviso('Não deu para compartilhar por aqui.'); }
}
const urlDe = (id) => location.origin + location.pathname + '#/l/' + encodeURIComponent(id);
function rolou() { document.documentElement.classList.toggle('rolou', scrollY > 28); }

/* ───────── navegação fixa ───────── */
function pintaNav() {
  const itens = [['inicio', '#/', 'Início', 'inicio'], ['buscar', '#/buscar', 'Explorar', 'buscar'], ['colecoes', '#/colecoes', 'Listas', 'colecoes'], ['salvos', '#/salvos', 'Salvos', 'salvo']];
  const pingo = (id) => (id === 'salvos' ? '<i class="pingo" data-conta-salvos hidden></i>' : '');
  $('#barra').innerHTML = itens.map(([id, h, n, p]) => `<a class="barra-item" data-nav="${id}" href="${h}">${picto(p, 22)}<span>${n}</span>${pingo(id)}</a>`).join('');
  $('#topo-nav').innerHTML = itens.map(([id, h, n]) => `<a data-nav="${id}" href="${h}">${n}${pingo(id)}</a>`).join('') + '<a data-nav="sobre" href="#/sobre">Sobre</a>';
  $('#marca-simbolo').innerHTML = SIMBOLO;
  $('#busca-icone').innerHTML = picto('buscar', 20);
  $('#bt-instalar').innerHTML = picto('instalar', 22);
  $('#topo-acoes').insertAdjacentHTML('afterbegin', `<a class="bt-icone so-estreito" href="#/sobre" aria-label="Sobre o ${NOME} e como instalar">${picto('info', 22)}</a>`);
  contaSalvos();
}

/* ───────── eventos ───────── */
function liga() {
  addEventListener('hashchange', rotear);
  addEventListener('scroll', rolou, { passive: true });

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-salvar],[data-margem],[data-ir-margem],[data-fechar],[data-copiar],[data-compartilhar],[data-aba],[data-qtd],[data-ir-sec],[data-enviar-pedido],[data-rola],#bt-tema,#bt-instalar,#bt-mandar-salvos,a.cartao-link,a.ficha-f');
    if (!t) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (t.matches('a.cartao-link')) { E.empilhou = true; return; }
    if (t.matches('a.ficha-f')) { e.preventDefault(); location.replace(t.hash); return; }   // filtro não empilha histórico
    if (t.dataset.salvar) return alternaSalvo(t.dataset.salvar);
    if (t.dataset.margem) return trocaMargem(t.dataset.margem, true);
    if (t.dataset.irMargem) { E.margem = t.dataset.irMargem; guarda.por('margem', E.margem); location.hash = '#/buscar'; return; }
    if ('fechar' in t.dataset) return fechaFicha();
    if (t.dataset.aba) return trocaAba(t.dataset.aba);
    if (t.dataset.qtd) return mudaQtd(t.dataset.item, +t.dataset.qtd);
    if (t.dataset.irSec) return $('#cat-sec-' + t.dataset.irSec)?.scrollIntoView({ behavior: reduzido() ? 'auto' : 'smooth', block: 'start' });
    if ('enviarPedido' in t.dataset) return enviaPedido();
    if (t.dataset.rola) { const tr = $('.trilha', t.parentElement); return tr?.scrollBy({ left: +t.dataset.rola * tr.clientWidth * .8, behavior: reduzido() ? 'auto' : 'smooth' }); }
    if (t.dataset.copiar) return (navigator.clipboard ? navigator.clipboard.writeText(t.dataset.copiar) : Promise.reject()).then(() => aviso('Endereço copiado.'), () => aviso('Não deu para copiar.'));
    if (t.dataset.compartilhar) { const l = E.porId.get(t.dataset.compartilhar); return compartilha({ title: l.nome, text: `${l.nome}, no ${NOME}`, url: urlDe(l.id) }, 'Link copiado.'); }
    if (t.id === 'bt-tema') return trocaTema();
    if (t.id === 'bt-instalar') return instala();
    if (t.id === 'bt-mandar-salvos') {
      const itens = E.lugares.filter((l) => E.salvos.has(l.id));
      const texto = `Minha lista no ${NOME}:\n` + itens.map((l) => `• ${l.nome} (${l.cidade})${l.tel ? ' ' + l.tel : ''}`).join('\n');
      return compartilha({ title: `Lista no ${NOME}`, text: texto, url: location.origin + location.pathname }, 'Lista copiada.');
    }
  });

  // Busca a cada tecla: a primeira letra cria uma entrada no histórico, as seguintes só a atualizam.
  const q = $('#q');
  let t;
  q.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const naBusca = !E.ficha && E.rota?.nome === 'buscar';
      const destino = hashBusca({ ...(E.rota?.nome === 'buscar' ? E.rota.p : {}), q: q.value.trim() });
      if (destino === location.hash) return;
      if (naBusca) history.replaceState(null, '', destino); else history.pushState(null, '', destino);
      rotear();
    }, 90);
  });
  $('#busca').addEventListener('submit', (e) => { e.preventDefault(); q.blur(); });

  document.addEventListener('keydown', (e) => {
    const alvo = document.activeElement;
    const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(alvo?.tagName);
    if (e.key === '/' && !digitando && !E.ficha && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); q.focus(); q.select(); }
    else if (e.key === 'Escape') { if (digitando) q.blur(); else fechaFicha(); }
    else if (alvo?.matches?.('.margem')) {
      // Seletor de cidade como grupo de rádio: setas, Home e End.
      const i = MARGENS.findIndex((m) => m[0] === E.margem);
      const para = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: 2 }[e.key];
      if (para === undefined) return;
      e.preventDefault();
      trocaMargem(MARGENS[Math.max(0, Math.min(2, para))][0], true);
    } else if (alvo?.matches?.('.aba') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      trocaAba(E.aba === 'cat' ? 'info' : 'cat', true);
    } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && alvo?.matches?.('.grade .cartao-link')) {
      const li = alvo.closest('.cartao');
      const outra = e.key === 'ArrowDown' ? li.nextElementSibling : li.previousElementSibling;
      const link = outra?.querySelector?.('.cartao-link');
      if (link) { e.preventDefault(); link.focus(); }
    }
  });

  // Versão nova do guia chegou por trás: oferece recarregar.
  navigator.serviceWorker?.addEventListener('message', (e) => {
    if (e.data?.tipo === 'guia-novo') aviso('Tem atualização do guia.', { rotulo: 'Atualizar', faz: () => location.reload() });
  });
}

/* ───────── instalar ───────── */
let convite = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); convite = e; $('#bt-instalar').hidden = false; });
addEventListener('appinstalled', () => { convite = null; $('#bt-instalar').hidden = true; aviso(`${NOME} instalado.`); });
async function instala() {
  if (!convite) { location.hash = '#/sobre'; return; }
  convite.prompt();
  await convite.userChoice.catch(() => null);
  convite = null;
  $('#bt-instalar').hidden = true;
}

/* ───────── partida ───────── */
async function carrega() {
  const [lugares, cats] = await Promise.all([
    fetch('dados/lugares.json').then((r) => { if (!r.ok) throw new Error('dados ' + r.status); return r.json(); }),
    fetch('dados/catalogos.json').then((r) => (r.ok ? r.json() : null)).catch(() => null),   // sem catálogos o guia segue funcionando
  ]);
  return [lugares, cats];
}
async function partida() {
  pintaNav();
  pintaTema();
  liga();
  if ('IntersectionObserver' in window && !reduzido()) {
    revelador = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); revelador.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    document.documentElement.classList.add('revela');
  }
  const espera = setTimeout(() => { if (!E.pronto) $('#vista').innerHTML = esqueleto(); }, 200);
  try {
    prepara(...await carrega());
  } catch {
    clearTimeout(espera);
    $('#vista').innerHTML = `<div class="miolo"><div class="vazio">${picto('info', 30)}<p>${navigator.onLine === false ? 'Sem internet. Abra uma vez conectado e o guia fica guardado no aparelho.' : 'Não deu para carregar o guia agora.'}</p><button class="bt bt-linha bt-p" type="button" onclick="location.reload()">Tentar de novo</button></div></div>`;
    return;
  }
  clearTimeout(espera);
  contaSalvos();
  ultimoHash = null;
  rotear();
  const seguro = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if ('serviceWorker' in navigator && seguro) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sem service worker: o guia funciona só conectado */ });
  }
}
partida();
