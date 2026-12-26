import { NOME, CONTATO_ZAP, LEVANTAMENTO, CATEGORIAS, COLECOES } from './config.js';
import { picto } from './pictos.js';

/* ───────── utilidades ───────── */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const semAcento = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const guarda = {
  ler(k, pad) { try { const v = localStorage.getItem('atv:' + k); return v === null ? pad : JSON.parse(v); } catch { return pad; } },
  por(k, v) { try { localStorage.setItem('atv:' + k, JSON.stringify(v)); } catch { /* modo privado: segue sem guardar */ } },
};
const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const largo = () => matchMedia('(min-width: 1100px)').matches;
const CAT = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c]));
const SIMBOLO = '<svg viewBox="0 0 512 512" aria-hidden="true" focusable="false"><circle class="s-sol" cx="256" cy="188" r="72"/><g class="s-ponte"><path fill-rule="evenodd" d="M88 60h80v240H88zM116 96h24v204h-24zM344 60h80v240h-80zM372 96h24v204h-24z"/><path d="M24 300H488V332Q432 332 404 364V400H364V364Q256 300 148 364V400H108V364Q80 332 24 332Z"/><path d="M136 428h240a12 12 0 0 1 0 24H136a12 12 0 0 1 0-24z"/></g></svg>';

/* ───────── estado ───────── */
const E = {
  lugares: [],
  porId: new Map(),
  margem: ['pe', 'ba', 'todas'].includes(guarda.ler('margem', 'todas')) ? guarda.ler('margem', 'todas') : 'todas',
  salvos: new Set(guarda.ler('salvos', [])),
  rota: null,          // rota da vista (lista) em tela
  ficha: null,         // id do lugar aberto
  empilhou: false,     // a ficha foi aberta por navegação dentro do app
  primeira: true,      // primeira pintura da sessão (entrada escalonada)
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

/* ───────── placa do lugar (no lugar da foto) ───────── */
const PULA = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'a', 'o', 'the', '&', 'di', 'del', 'la', 'le']);
function iniciais(nome) {
  const p = nome.replace(/[^\p{L}\p{N}\s&]/gu, ' ').split(/\s+/).filter((w) => w && !PULA.has(w.toLowerCase()));
  if (!p.length) return nome.slice(0, 2).toUpperCase();
  if (p.length === 1) return p[0].slice(0, 2).toUpperCase();
  return (p[0][0] + p[1][0]).toUpperCase();
}
// Quatro padrões tirados da paisagem: pivô de irrigação visto de cima, mísulas da ponte,
// fileiras de parreira e grade de gotejo. O nome decide qual e onde.
function padrao(h) {
  const tipo = h % 4, x = 20 + (h >> 3) % 60, y = 20 + (h >> 9) % 60;
  if (tipo === 0) return [14, 26, 38, 50].map((r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  if (tipo === 1) { const b = 58 + (h >> 5) % 24; return `<path d="M-10 ${b}Q20 ${b} 30 ${b + 22}M30 ${b + 22}Q50 ${b - 14} 70 ${b + 22}M70 ${b + 22}Q80 ${b} 110 ${b}"/><path d="M-10 ${b - 12}H110"/>`; }
  if (tipo === 2) { const g = (h >> 5) % 2 ? 1 : -1; let s = ''; for (let i = -100; i <= 200; i += 16) s += `<path d="M${i} ${g > 0 ? 110 : -10}l100 ${-120 * g}"/>`; return s; }
  let s = ''; for (let i = 10; i < 100; i += 16) for (let j = 10; j < 100; j += 16) s += `<path d="M${i + (x % 8)} ${j + (y % 8)}h.01"/>`;
  return `<g stroke-width="3.2" stroke-linecap="round">${s}</g>`;
}
function placa(l, extra = '') {
  const h = hash(l.id);
  return `<svg class="placa c-${l.cat}" viewBox="0 0 100 100" aria-hidden="true" focusable="false" ${extra}><rect width="100" height="100" class="placa-fundo"/><g class="placa-padrao" fill="none" stroke-width="2">${padrao(h)}</g><text x="50" y="50" class="placa-letra" text-anchor="middle" dominant-baseline="central">${esc(iniciais(l.nome))}</text></svg>`;
}

/* ───────── dados ───────── */
function prepara(lista) {
  for (const l of lista) {
    l.lado = l.uf === 'BA' ? 'ba' : 'pe';
    l._n = semAcento(l.nome);
    l._t = semAcento([l.nome, l.sub, CAT[l.cat]?.nome, l.bairro, l.cidade, (l.tags || []).join(' '), l.desc].filter(Boolean).join(' · '));
  }
  E.lugares = lista;
  E.porId = new Map(lista.map((l) => [l.id, l]));
}
const naMargem = (l) => E.margem === 'todas' || l.lado === E.margem;
function daColecao(c) {
  return E.lugares.filter((l) => (!c.cats || c.cats.includes(l.cat)) && c.termos.some((t) => l._t.includes(t)));
}
function busca({ q = '', cat = '', zap = false, ig = false }) {
  const termos = semAcento(q).split(/\s+/).filter(Boolean);
  const r = [];
  for (const l of E.lugares) {
    if (!naMargem(l)) continue;
    if (cat && l.cat !== cat) continue;
    if (zap && !l.zap) continue;
    if (ig && !l.ig) continue;
    let peso = 0, ok = true;
    for (const t of termos) {
      if (!l._t.includes(t)) { ok = false; break; }
      peso += l._n.startsWith(t) ? 3 : l._n.includes(t) ? 2 : 1;
    }
    if (ok) r.push([peso, l]);
  }
  if (termos.length) r.sort((a, b) => b[0] - a[0] || a[1].nome.localeCompare(b[1].nome, 'pt-BR'));
  return r.map((x) => x[1]);
}

/* ───────── rotas ───────── */
function leRota() {
  const bruto = location.hash.replace(/^#\/?/, '');
  const [caminho, qs = ''] = bruto.split('?');
  const partes = caminho.split('/').filter(Boolean).map(decodeURIComponent);
  const p = Object.fromEntries(new URLSearchParams(qs));
  return { nome: partes[0] || 'inicio', arg: partes[1] || '', p };
}
const hashBusca = (p) => {
  const u = new URLSearchParams();
  for (const k of ['q', 'cat', 'zap', 'ig']) if (p[k]) u.set(k, p[k]);
  const s = u.toString();
  return '#/buscar' + (s ? '?' + s : '');
};

/* ───────── pedaços de tela ───────── */
const selo = (l) => `<span class="selo selo-${l.lado}" title="${esc(l.cidade)}, ${esc(l.uf || '')}">${esc(l.uf || '')}</span>`;
function linha(l) {
  const meta = [l.sub, l.bairro || l.cidade].filter(Boolean).join(' · ');
  const salvo = E.salvos.has(l.id);
  return `<li class="linha" data-id="${esc(l.id)}">
    <a class="linha-link" href="#/l/${encodeURIComponent(l.id)}">
      ${placa(l)}
      <span class="linha-texto"><span class="linha-nome">${esc(l.nome)}</span><span class="linha-meta">${esc(meta)}</span></span>
    </a>
    ${selo(l)}
    <button class="bt-salvar" type="button" data-salvar="${esc(l.id)}" aria-pressed="${salvo}" aria-label="${salvo ? 'Tirar dos salvos' : 'Salvar'}: ${esc(l.nome)}">${picto(salvo ? 'salvo-cheio' : 'salvo', 20)}</button>
  </li>`;
}
function lista(itens, vazio) {
  if (!itens.length) return vazio;
  E.lote = { itens, ate: Math.min(40, itens.length) };
  return `<ul class="lista" id="lista">${itens.slice(0, E.lote.ate).map(linha).join('')}</ul>${itens.length > 40 ? '<div class="sentinela" id="sentinela"></div>' : ''}`;
}
const vazioMargem = (texto) => `<div class="vazio">${picto('buscar', 28)}<p>${texto}</p>${E.margem !== 'todas' ? '<button class="bt bt-linha" type="button" data-margem="todas">Olhar as duas margens</button>' : ''}</div>`;
const nomeMargem = () => (E.margem === 'pe' ? 'do lado de Petrolina' : E.margem === 'ba' ? 'do lado de Juazeiro' : 'nas duas margens');
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

function capa(c, n, i) {
  return `<a class="capa capa-${i % 4}" href="#/colecao/${c.id}"><span class="capa-titulo">${esc(c.titulo)}</span><span class="capa-meta">${plural(n, 'lugar', 'lugares')}</span></a>`;
}
function colecoesVivas() {
  return COLECOES.map((c) => ({ c, itens: daColecao(c).filter(naMargem) })).filter((x) => x.itens.length >= 3);
}

/* ───────── vistas ───────── */
function vistaInicio() {
  const aqui = E.lugares.filter(naMargem);
  const cont = {};
  for (const l of aqui) cont[l.cat] = (cont[l.cat] || 0) + 1;
  const cats = CATEGORIAS.filter((c) => cont[c.id]).map((c) => `<a class="cat c-${c.id}" href="#/buscar?cat=${c.id}"><span class="cat-picto">${picto(c.id, 24)}</span><span class="cat-nome">${esc(c.nome)}</span><span class="cat-n">${cont[c.id]}</span></a>`).join('');
  const cols = colecoesVivas().slice(0, 4);
  // "Para conhecer": uma seleção que muda a cada dia, igual para todo mundo.
  const dia = Math.floor(Date.now() / 864e5);
  const hoje = [...aqui].sort((a, b) => (hash(a.id + dia) - hash(b.id + dia))).slice(0, 6);
  return `<section class="inicio">
    <h1 class="titulo entra">${plural(aqui.length, 'lugar', 'lugares')} ${nomeMargem()}.</h1>
    <p class="sub entra">Comércio, serviço e profissional de Petrolina, Juazeiro e do Vale, com o contato na mão.</p>
    ${cats ? `<div class="cats entra">${cats}</div>` : ''}
    ${cols.length ? `<div class="bloco-topo"><h2>Por situação</h2><a class="mais" href="#/colecoes">Todas ${picto('seta', 16)}</a></div><div class="capas">${cols.map((x, i) => capa(x.c, x.itens.length, i)).join('')}</div>` : ''}
    ${hoje.length ? `<div class="bloco-topo"><h2>Para conhecer hoje</h2></div><ul class="lista">${hoje.map(linha).join('')}</ul>` : vazioMargem('Ainda não há lugares deste lado no guia.')}
  </section>`;
}
function vistaBuscar(p) {
  const f = { q: p.q || '', cat: CAT[p.cat] ? p.cat : '', zap: p.zap === '1', ig: p.ig === '1' };
  const itens = busca(f);
  const liga = (extra) => hashBusca({ ...p, ...extra });
  const fichas = [
    `<a class="ficha-f${f.cat ? '' : ' ativa'}" href="${liga({ cat: '' })}" ${f.cat ? '' : 'aria-current="true"'}>Tudo</a>`,
    ...CATEGORIAS.map((c) => `<a class="ficha-f${f.cat === c.id ? ' ativa' : ''}" href="${liga({ cat: f.cat === c.id ? '' : c.id })}" ${f.cat === c.id ? 'aria-current="true"' : ''}>${esc(c.curto)}</a>`),
  ].join('');
  const titulo = f.cat ? CAT[f.cat].nome : f.q ? `Busca por “${esc(f.q)}”` : 'Tudo no guia';
  const vazio = `<div class="vazio">${picto('buscar', 28)}<p>Nada ${f.q ? `para “${esc(f.q)}”` : 'por aqui'} ${nomeMargem()}.</p>
    <div class="vazio-acoes">${E.margem !== 'todas' ? '<button class="bt bt-linha" type="button" data-margem="todas">Olhar as duas margens</button>' : ''}${f.cat || f.zap || f.ig ? `<a class="bt bt-linha" href="${hashBusca({ q: f.q })}">Tirar os filtros</a>` : ''}${CONTATO_ZAP ? `<a class="bt bt-linha" target="_blank" rel="noopener" href="https://wa.me/${CONTATO_ZAP}?text=${encodeURIComponent(`Oi! Falta um lugar no ${NOME}: ${f.q}`)}">Avisar que falta</a>` : ''}</div></div>`;
  return `<section class="buscar">
    <h1 class="titulo">${titulo}</h1>
    <div class="fichas" role="group" aria-label="Categorias">${fichas}</div>
    <div class="fichas fichas-2" role="group" aria-label="Filtros">
      <a class="ficha-f${f.zap ? ' ativa' : ''}" href="${liga({ zap: f.zap ? '' : '1' })}" ${f.zap ? 'aria-current="true"' : ''}>${picto('whatsapp', 16)} Tem WhatsApp</a>
      <a class="ficha-f${f.ig ? ' ativa' : ''}" href="${liga({ ig: f.ig ? '' : '1' })}" ${f.ig ? 'aria-current="true"' : ''}>${picto('instagram', 16)} Tem Instagram</a>
    </div>
    <p class="conta">${plural(itens.length, 'lugar', 'lugares')} ${nomeMargem()}</p>
    ${lista(itens, vazio)}
  </section>`;
}
function vistaColecoes() {
  const cols = colecoesVivas();
  return `<section><h1 class="titulo">Por situação</h1><p class="sub">Em vez de categoria, o momento: cada lista junta os lugares que servem para aquilo.</p>
    ${cols.length ? `<div class="capas capas-todas">${cols.map((x, i) => capa(x.c, x.itens.length, i)).join('')}</div>` : vazioMargem(`Nenhuma lista com lugares ${nomeMargem()} ainda.`)}</section>`;
}
function vistaColecao(id) {
  const c = COLECOES.find((x) => x.id === id);
  if (!c) return vistaColecoes();
  const itens = daColecao(c).filter(naMargem);
  return `<section><a class="volta" href="#/colecoes">${picto('voltar', 16)} Por situação</a><h1 class="titulo">${esc(c.titulo)}</h1><p class="sub">${esc(c.texto)}</p>
    ${lista(itens, vazioMargem(`Nenhum lugar desta lista ${nomeMargem()}.`))}</section>`;
}
function vistaSalvos() {
  const itens = E.lugares.filter((l) => E.salvos.has(l.id));
  const vazio = `<div class="vazio">${picto('salvo', 28)}<p>Nada salvo ainda. Toque no marcador de qualquer lugar e ele fica guardado aqui, neste aparelho.</p></div>`;
  return `<section><h1 class="titulo">Salvos</h1>
    ${itens.length ? `<p class="sub">Guardados neste aparelho, sem cadastro.</p><div class="acoes-linha"><button class="bt bt-linha" type="button" id="bt-mandar-salvos">${picto('compartilhar', 16)} Mandar a lista</button></div>` : ''}
    ${lista(itens, vazio)}</section>`;
}
function vistaSobre() {
  const n = E.lugares.length;
  return `<section class="texto">
    <h1 class="titulo">Sobre o ${NOME}</h1>
    <p>O ${NOME} junta comércio, serviço e profissional de Petrolina, Juazeiro e do Vale do São Francisco num lugar só, das duas margens do rio. Hoje são ${n} lugares.</p>
    <h2>De onde vêm os dados</h2>
    <p>Cada ficha foi levantada em ${LEVANTAMENTO} a partir do que o próprio negócio publica: site, Instagram, perfil no Google. Telefone e endereço só entram quando aparecem numa dessas fontes. Horário e contato mudam, então vale confirmar antes de sair de casa.</p>
    ${CONTATO_ZAP ? `<p><a class="bt bt-rio" target="_blank" rel="noopener" href="https://wa.me/${CONTATO_ZAP}?text=${encodeURIComponent(`Oi! Quero corrigir ou incluir um lugar no ${NOME}.`)}">${picto('whatsapp', 18)} Corrigir ou incluir um lugar</a></p>` : ''}
    <h2>Instalar como aplicativo</h2>
    <dl class="passos">
      <dt>Android</dt><dd>No Chrome, toque nos três pontos e em “Instalar app” ou “Adicionar à tela inicial”.</dd>
      <dt>iPhone e iPad</dt><dd>No Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.</dd>
      <dt>Windows</dt><dd>No Chrome ou no Edge, clique no ícone de instalar que aparece na barra de endereço.</dd>
      <dt>Mac</dt><dd>No Chrome ou no Edge, use o ícone de instalar na barra de endereço. No Safari, menu Arquivo, “Adicionar ao Dock”.</dd>
    </dl>
    <p>Depois de aberto uma vez com internet, o guia fica guardado e abre mesmo sem sinal.</p>
    <h2>Tem um negócio no Vale?</h2>
    <p>A ficha básica é gratuita. ${CONTATO_ZAP ? 'Fale com a gente para incluir, completar ou destacar a sua.' : 'O canal para incluir e destacar negócios abre em breve.'}</p>
    ${CONTATO_ZAP ? `<p><a class="bt bt-linha" target="_blank" rel="noopener" href="https://wa.me/${CONTATO_ZAP}?text=${encodeURIComponent(`Oi! Tenho um negócio e quero aparecer no ${NOME}.`)}">${picto('whatsapp', 18)} Falar com o ${NOME}</a></p>` : ''}
  </section>`;
}

/* ───────── ficha do lugar ───────── */
function croqui(l) {
  const pe = l.lado === 'pe';
  const fora = !['Petrolina', 'Juazeiro'].includes(l.cidade);
  const x = fora ? (hash(l.cidade) % 2 ? 262 : 58) : 96 + (hash(l.id) % 5) * 12;
  const y = pe ? 26 : 94;
  return `<svg class="croqui" viewBox="0 0 320 120" role="img" aria-label="${esc(l.cidade)} fica na margem ${pe ? 'pernambucana' : 'baiana'} do rio São Francisco">
    <path class="cq-rio" d="M0 50C80 44 120 58 200 52S290 46 320 52V72C280 68 250 74 200 72S80 66 0 72Z"/>
    <path class="cq-ponte" d="M170 34V88"/><path class="cq-torre" d="M163 54h14M163 68h14"/>
    <text class="cq-rotulo" x="12" y="20">PETROLINA · PE</text><text class="cq-rotulo" x="12" y="108">JUAZEIRO · BA</text>
    <text class="cq-rio-nome" x="236" y="65">rio São Francisco</text>
    <circle class="cq-aqui-halo" cx="${x}" cy="${y}" r="9"/><circle class="cq-aqui" cx="${x}" cy="${y}" r="4.5"/>
  </svg>`;
}
function fichaHTML(l) {
  const c = CAT[l.cat];
  const salvo = E.salvos.has(l.id);
  const onde = [l.end, l.bairro, `${l.cidade}${l.uf ? ' · ' + l.uf : ''}`].filter(Boolean);
  const mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([l.nome, l.end, l.bairro, l.cidade, l.uf].filter(Boolean).join(', '));
  const telLimpo = l.tel ? l.tel.split(/[\/|;]| ou /)[0].replace(/\D/g, '') : '';
  const acoes = [
    l.zap && `<a class="bt bt-rio" target="_blank" rel="noopener" href="https://wa.me/${l.zap}?text=${encodeURIComponent(`Oi! Vi vocês no ${NOME}.`)}">${picto('whatsapp', 18)} WhatsApp</a>`,
    telLimpo.length >= 10 && `<a class="bt bt-linha" href="tel:+55${telLimpo}">${picto('ligar', 18)} Ligar</a>`,
    l.ig && `<a class="bt bt-linha" target="_blank" rel="noopener" href="https://www.instagram.com/${encodeURIComponent(l.ig)}/">${picto('instagram', 18)} Instagram</a>`,
    l.site && `<a class="bt bt-linha" target="_blank" rel="noopener" href="${esc(l.site)}">${picto('site', 18)} Site</a>`,
    `<a class="bt bt-linha" target="_blank" rel="noopener" href="${mapa}">${picto('rota', 18)} Rota</a>`,
  ].filter(Boolean).join('');
  const dados = [
    l.tel && `<div class="dado"><dt>Telefone</dt><dd class="mono">${esc(l.tel)}</dd></div>`,
    l.ig && `<div class="dado"><dt>Instagram</dt><dd class="mono">@${esc(l.ig)}</dd></div>`,
    l.hor && `<div class="dado"><dt>Horário</dt><dd>${esc(l.hor)}</dd></div>`,
    l.preco && `<div class="dado"><dt>Faixa de preço</dt><dd class="mono">${esc(l.preco)}</dd></div>`,
  ].filter(Boolean).join('');
  return `<article class="ficha" data-id="${esc(l.id)}">
    <div class="ficha-barra">
      <button class="bt-icone" type="button" data-fechar aria-label="Fechar a ficha">${picto(largo() ? 'fechar' : 'voltar', 22)}</button>
      <span class="ficha-barra-nome" aria-hidden="true">${esc(l.nome)}</span>
      <button class="bt-icone" type="button" data-compartilhar="${esc(l.id)}" aria-label="Compartilhar">${picto('compartilhar', 22)}</button>
      <button class="bt-icone bt-salvar" type="button" data-salvar="${esc(l.id)}" aria-pressed="${salvo}" aria-label="${salvo ? 'Tirar dos salvos' : 'Salvar'}">${picto(salvo ? 'salvo-cheio' : 'salvo', 22)}</button>
    </div>
    <div class="ficha-corpo">
      <header class="ficha-topo">
        ${placa(l, 'data-vt="placa"')}
        <div>
          <p class="ficha-cat"><a href="#/buscar?cat=${l.cat}">${picto(l.cat, 16)} ${esc(l.sub || c.nome)}</a></p>
          <h1 class="ficha-nome" tabindex="-1">${esc(l.nome)}</h1>
          <p class="ficha-meta">${esc([l.bairro, l.cidade].filter(Boolean).join(' · '))} ${selo(l)}</p>
        </div>
      </header>
      ${l.desc ? `<p class="ficha-desc">${esc(l.desc)}</p>` : ''}
      <div class="ficha-acoes">${acoes}</div>
      ${l.tags?.length ? `<section class="ficha-sec"><h2>O que tem</h2><ul class="tags">${l.tags.map((t) => `<li><a href="${hashBusca({ q: t })}">${esc(t)}</a></li>`).join('')}</ul></section>` : ''}
      ${dados ? `<section class="ficha-sec"><h2>Contato e horário</h2><dl class="dados">${dados}</dl>${l.hor ? '' : '<p class="nota">Horário não confirmado. Vale ligar antes.</p>'}</section>` : '<section class="ficha-sec"><p class="nota">Ainda sem telefone confirmado. O botão Rota abre o lugar no mapa.</p></section>'}
      <section class="ficha-sec"><h2>Onde fica</h2>
        <p class="onde">${onde.map(esc).join('<br>')}</p>
        ${l.end ? `<button class="bt bt-linha bt-p" type="button" data-copiar="${esc(onde.join(', '))}">${picto('copiar', 16)} Copiar endereço</button>` : ''}
        ${croqui(l)}
      </section>
      <p class="ficha-rodape">Dados públicos, levantados em ${LEVANTAMENTO}. Confirme com o lugar antes de ir.${CONTATO_ZAP ? ` <a target="_blank" rel="noopener" href="https://wa.me/${CONTATO_ZAP}?text=${encodeURIComponent(`Oi! Correção na ficha "${l.nome}" do ${NOME}: `)}">Corrigir esta ficha</a>` : ''}</p>
    </div>
  </article>`;
}
function painelVazio() {
  return `<div class="painel-vazio"><div class="painel-simbolo">${SIMBOLO}</div><p>Escolha um lugar na lista<br>e a ficha abre aqui.</p></div>`;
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
const TITULOS = { inicio: '', buscar: 'Buscar', colecoes: 'Por situação', colecao: 'Por situação', salvos: 'Salvos', sobre: 'Sobre' };

function pintaVista(r) {
  E.rota = r;
  E.lote = null;
  $('#vista').innerHTML = (VISTAS[r.nome] || VISTAS.inicio)(r);
  $('#vista').dataset.vista = r.nome;
  if (E.primeira) { $('#vista').classList.add('estreia'); E.primeira = false; } else $('#vista').classList.remove('estreia');
  marcaNav(r);
  observaLote();
  const q = $('#q');
  if (document.activeElement !== q) q.value = r.nome === 'buscar' ? r.p.q || '' : '';
}
function marcaNav(r) {
  const atual = r.nome === 'colecao' ? 'colecoes' : r.nome;
  for (const a of $$('[data-nav]')) {
    const on = a.dataset.nav === atual && !(a.dataset.cat) || (r.nome === 'buscar' && a.dataset.cat && a.dataset.cat === r.p.cat);
    a.classList.toggle('ativa', !!on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
}
function observaLote() {
  const s = $('#sentinela');
  if (!s || !E.lote) return;
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting) || !E.lote) return;
    const { itens, ate } = E.lote;
    const novo = Math.min(ate + 40, itens.length);
    $('#lista')?.insertAdjacentHTML('beforeend', itens.slice(ate, novo).map(linha).join(''));
    E.lote.ate = novo;
    if (novo >= itens.length) { io.disconnect(); s.remove(); }
  }, { rootMargin: '600px' });
  io.observe(s);
}
function pintaFicha(id) {
  const l = id && E.porId.get(id);
  const painel = $('#painel');
  E.ficha = l ? l.id : null;
  painel.innerHTML = l ? fichaHTML(l) : painelVazio();
  painel.classList.toggle('aberta', !!l);
  painel.scrollTop = 0;
  document.documentElement.classList.toggle('com-ficha', !!l);
  for (const li of $$('.linha')) li.classList.toggle('atual', !!l && li.dataset.id === l.id);
  $('#app').toggleAttribute('data-ficha', !!l);
}
function titulo(r, l) {
  const t = l ? l.nome : TITULOS[r.nome];
  document.title = (t ? t + ' · ' : '') + NOME + (t ? '' : ' · o guia das duas margens');
}

let ultimoHash = null;
function rotear() {
  if (location.hash === ultimoHash) return;
  ultimoHash = location.hash;
  const r = leRota();
  if (r.nome === 'l') {
    const l = E.porId.get(r.arg);
    if (!l) { location.replace('#/'); return; }
    if (!E.rota) pintaVista({ nome: 'inicio', arg: '', p: {} });
    const origem = $(`.linha[data-id="${CSS.escape(l.id)}"] .placa`);
    if (origem) origem.style.viewTransitionName = 'placa';
    transicao('ficha', () => {
      if (origem) origem.style.viewTransitionName = '';
      pintaFicha(l.id);
      const destino = origem && $('.ficha-topo .placa');
      if (destino) destino.style.viewTransitionName = 'placa';
    }).then(() => {
      if (origem) origem.style.viewTransitionName = '';
      const destino = $('.ficha-topo .placa');
      if (destino) destino.style.viewTransitionName = '';
    });
    titulo(r, l);
    if (!largo()) $('.ficha-nome')?.focus({ preventScroll: true });
    return;
  }
  const tinhaFicha = !!E.ficha;
  const mesma = E.rota && E.rota.nome === r.nome && E.rota.arg === r.arg && JSON.stringify(E.rota.p) === JSON.stringify(r.p);
  if (tinhaFicha && !largo()) {
    // No celular a ficha cobre a lista: fechar é só baixar a folha.
    transicao('fecha', () => { pintaFicha(null); if (!mesma) pintaVista(r); });
  } else {
    if (tinhaFicha && r.nome !== 'buscar' && r.nome !== 'colecao' && r.nome !== 'salvos') pintaFicha(null);
    if (!mesma) {
      const soFiltro = E.rota && E.rota.nome === 'buscar' && r.nome === 'buscar';
      if (soFiltro) pintaVista(r); else transicao('vista', () => pintaVista(r));
      if (!soFiltro) scrollTo(0, 0);
    }
  }
  E.empilhou = false;
  titulo(r);
}
function fechaFicha() {
  if (!E.ficha) return;
  if (E.empilhou && history.length > 1) history.back();
  else location.hash = E.rota && E.rota.nome !== 'inicio' ? hashDe(E.rota) : '#/';
}
function hashDe(r) {
  if (r.nome === 'buscar') return hashBusca(r.p);
  if (r.nome === 'colecao') return '#/colecao/' + r.arg;
  return r.nome === 'inicio' ? '#/' : '#/' + r.nome;
}

/* ───────── margens (a assinatura) ───────── */
const MARGENS = [['pe', 'Petrolina', 'PE'], ['todas', 'as duas', ''], ['ba', 'Juazeiro', 'BA']];
function pintaMargens() {
  const pos = { pe: 0, todas: 1, ba: 2 }[E.margem];
  $('#margens').innerHTML = MARGENS.map(([id, nome, uf]) => `<button type="button" role="radio" class="margem" data-margem="${id}" aria-checked="${E.margem === id}" tabindex="${E.margem === id ? 0 : -1}">${nome}${uf ? ` <span class="margem-uf">${uf}</span>` : ''}</button>`).join('')
    + `<span class="ponte" aria-hidden="true"><span class="ponte-sol" style="--pos:${pos}"></span></span>`;
}
function trocaMargem(m) {
  if (m === E.margem || !['pe', 'ba', 'todas'].includes(m)) return;
  const ordem = { pe: 0, todas: 1, ba: 2 };
  const dir = ordem[m] > ordem[E.margem] ? 'ida' : 'volta';
  E.margem = m;
  guarda.por('margem', m);
  for (const b of $$('.margem')) { const on = b.dataset.margem === m; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }
  $('.ponte-sol')?.style.setProperty('--pos', ordem[m]);
  document.documentElement.dataset.dir = dir;
  transicao('margem', () => pintaVista(E.rota || leRota()));
}

/* ───────── salvos, tema, avisos ───────── */
let avisoT;
function aviso(texto, acao) {
  const a = $('#aviso');
  a.innerHTML = `<span>${esc(texto)}</span>${acao ? `<button type="button" class="aviso-bt">${esc(acao.rotulo)}</button>` : ''}`;
  a.classList.add('visivel');
  if (acao) $('.aviso-bt', a).onclick = () => { acao.faz(); a.classList.remove('visivel'); };
  clearTimeout(avisoT);
  avisoT = setTimeout(() => a.classList.remove('visivel'), 4000);
}
function alternaSalvo(id, quieto) {
  const l = E.porId.get(id);
  if (!l) return;
  const vai = !E.salvos.has(id);
  vai ? E.salvos.add(id) : E.salvos.delete(id);
  guarda.por('salvos', [...E.salvos]);
  for (const b of $$(`[data-salvar="${CSS.escape(id)}"]`)) {
    b.setAttribute('aria-pressed', vai);
    b.setAttribute('aria-label', (vai ? 'Tirar dos salvos' : 'Salvar') + ': ' + l.nome);
    b.innerHTML = picto(vai ? 'salvo-cheio' : 'salvo', b.closest('.ficha-barra') ? 22 : 20);
    if (vai && !reduzido()) b.animate([{ transform: 'scale(.85)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }], { duration: 280, easing: 'cubic-bezier(.34,1.4,.64,1)' });
  }
  contaSalvos();
  if (vai) navigator.vibrate?.(10);
  if (!quieto) aviso(vai ? 'Salvo neste aparelho.' : 'Tirado dos salvos.', vai ? null : { rotulo: 'Desfazer', faz: () => alternaSalvo(id, true) });
  if (E.rota?.nome === 'salvos' && !vai) pintaVista(E.rota);
}
function contaSalvos() {
  for (const n of $$('[data-conta-salvos]')) { n.textContent = E.salvos.size || ''; n.hidden = !E.salvos.size; }
}
function pintaTema() {
  const escuro = document.documentElement.dataset.tema === 'escuro';
  const b = $('#bt-tema');
  b.innerHTML = picto(escuro ? 'sol' : 'lua', 22);
  b.setAttribute('aria-label', escuro ? 'Trocar para o modo claro' : 'Trocar para o modo escuro');
  $('#meta-tema').content = escuro ? '#0C1211' : '#FFFFFF';
}
function trocaTema() {
  const novo = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  document.documentElement.dataset.dir = novo;
  transicao('tema', () => { document.documentElement.dataset.tema = novo; pintaTema(); });
  guarda.por('tema', novo);
  try { localStorage.setItem('atv:tema', novo); } catch { /* sem armazenamento */ }
}
async function compartilha(dados, okCopia) {
  try {
    if (navigator.share) { await navigator.share(dados); return; }
    await navigator.clipboard.writeText([dados.text, dados.url].filter(Boolean).join('\n'));
    aviso(okCopia);
  } catch (e) { if (e?.name !== 'AbortError') aviso('Não deu para compartilhar por aqui.'); }
}
const urlDe = (id) => location.origin + location.pathname + '#/l/' + encodeURIComponent(id);

/* ───────── navegação fixa ───────── */
function pintaNav() {
  const itens = [['inicio', '#/', 'Início', 'inicio'], ['buscar', '#/buscar', 'Buscar', 'buscar'], ['colecoes', '#/colecoes', 'Situações', 'colecoes'], ['salvos', '#/salvos', 'Salvos', 'salvo']];
  $('#barra').innerHTML = itens.map(([id, h, n, p]) => `<a class="barra-item" data-nav="${id}" href="${h}">${picto(p, 22)}<span>${n}</span>${id === 'salvos' ? '<i class="pingo" data-conta-salvos hidden></i>' : ''}</a>`).join('');
  $('#trilho').innerHTML = `<div class="trilho-grupo">${itens.map(([id, h, n, p]) => `<a class="trilho-item" data-nav="${id}" href="${h}">${picto(p, 20)}<span>${n}</span>${id === 'salvos' ? '<i class="pingo" data-conta-salvos hidden></i>' : ''}</a>`).join('')}</div>
    <p class="trilho-rotulo">Categorias</p>
    <div class="trilho-grupo">${CATEGORIAS.map((c) => `<a class="trilho-item" data-nav="buscar" data-cat="${c.id}" href="#/buscar?cat=${c.id}">${picto(c.id, 20)}<span>${esc(c.nome)}</span></a>`).join('')}</div>
    <div class="trilho-pe"><a class="trilho-item" data-nav="sobre" href="#/sobre">${picto('info', 20)}<span>Sobre e instalar</span></a></div>`;
  $('#marca-simbolo').innerHTML = SIMBOLO;
  $('#busca-icone').innerHTML = picto('buscar', 20);
  $('#bt-instalar').innerHTML = picto('instalar', 22);
  $('.topo-acoes').insertAdjacentHTML('afterbegin', `<a class="bt-icone so-estreito" href="#/sobre" aria-label="Sobre o ${NOME} e como instalar">${picto('info', 22)}</a>`);
  contaSalvos();
}

/* ───────── eventos ───────── */
function liga() {
  addEventListener('hashchange', rotear);

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-salvar],[data-margem],[data-fechar],[data-copiar],[data-compartilhar],#bt-tema,#bt-instalar,#bt-mandar-salvos,a.linha-link');
    if (!t) return;
    if (t.matches('a.linha-link')) { E.empilhou = true; return; }
    if (t.dataset.salvar) return alternaSalvo(t.dataset.salvar);
    if (t.dataset.margem) return trocaMargem(t.dataset.margem);
    if ('fechar' in t.dataset) return fechaFicha();
    if (t.dataset.copiar) return navigator.clipboard?.writeText(t.dataset.copiar).then(() => aviso('Endereço copiado.'), () => aviso('Não deu para copiar.'));
    if (t.dataset.compartilhar) { const l = E.porId.get(t.dataset.compartilhar); return compartilha({ title: l.nome, text: `${l.nome}, no ${NOME}`, url: urlDe(l.id) }, 'Link copiado.'); }
    if (t.id === 'bt-tema') return trocaTema();
    if (t.id === 'bt-instalar') return instala();
    if (t.id === 'bt-mandar-salvos') {
      const itens = E.lugares.filter((l) => E.salvos.has(l.id));
      const texto = `Minha lista no ${NOME}:\n` + itens.map((l) => `• ${l.nome} (${l.cidade})${l.tel ? ' ' + l.tel : ''}`).join('\n');
      return compartilha({ title: `Lista no ${NOME}`, text: texto, url: location.origin + location.pathname }, 'Lista copiada.');
    }
  });

  // Busca a cada tecla, sem empilhar histórico a cada letra.
  const q = $('#q');
  let t;
  q.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const base = E.rota?.nome === 'buscar' ? E.rota.p : {};
      const destino = hashBusca({ ...base, q: q.value.trim() });
      if (E.rota?.nome === 'buscar') history.replaceState(null, '', destino); else history.pushState(null, '', destino);
      rotear();
    }, 90);
  });
  $('#busca').addEventListener('submit', (e) => { e.preventDefault(); q.blur(); });

  // Setas no seletor de margem, como grupo de rádio.
  $('#margens').addEventListener('keydown', (e) => {
    const i = MARGENS.findIndex((m) => m[0] === E.margem);
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const m = MARGENS[Math.max(0, Math.min(2, i + d))][0];
    trocaMargem(m);
    $(`.margem[data-margem="${m}"]`)?.focus();
  });

  document.addEventListener('keydown', (e) => {
    const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if (e.key === '/' && !digitando && !e.ctrlKey && !e.metaKey) { e.preventDefault(); q.focus(); q.select(); }
    else if (e.key === 'Escape') { if (digitando) q.blur(); else fechaFicha(); }
  });

  // Ao passar de celular para tela larga (ou o contrário), refaz o botão de fechar.
  matchMedia('(min-width: 1100px)').addEventListener('change', () => pintaFicha(E.ficha));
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
  const r = await fetch('dados/lugares.json');
  if (!r.ok) throw new Error('dados ' + r.status);
  return r.json();
}
async function partida() {
  pintaNav();
  pintaMargens();
  pintaTema();
  $('#painel').innerHTML = painelVazio();
  liga();
  try {
    prepara(await carrega());
  } catch {
    $('#vista').innerHTML = `<div class="vazio">${picto('info', 28)}<p>${navigator.onLine === false ? 'Sem internet. Abra uma vez conectado e o guia fica guardado no aparelho.' : 'Não deu para carregar o guia agora.'}</p><button class="bt bt-linha" type="button" onclick="location.reload()">Tentar de novo</button></div>`;
    return;
  }
  rotear();
  const seguro = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if ('serviceWorker' in navigator && seguro) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sem service worker: o guia funciona só conectado */ });
  }
}
partida();
