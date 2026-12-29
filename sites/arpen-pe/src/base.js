/* Utilidades, ícones e a camada de dados.
   Hoje os dados ficam no navegador (localStorage). Para ligar a um servidor, basta trocar
   Banco.ler/gravar e Eu.ler/gravar por chamadas à API: o resto do site só usa essas funções.
   Tudo o que entra (leitura, cópia carregada, resposta do servidor) passa por normalizar(): as telas contam com esse formato. */
const PREVIA = !!window.ARPEN_PREVIA; // versão de prévia: YouTube e impressão não funcionam dentro dela
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const novoId = () => (Math.random().toString(36) + '0000000').slice(2, 9);
const semAcento = s => String(s || '').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[̀-ͯ]/g, '');
const contem = (texto, busca) => semAcento(texto).includes(semAcento(busca));
const ehData = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(new Date(s + 'T12:00:00'));
const dataBR = s => ehData(s) ? new Date(s + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ de /g, ' ').replace('.', '') : '';
/* O dia de hoje no horário de Pernambuco (o mesmo de Brasília). Em UTC, depois das 21 h já seria amanhã. */
function hojeLocal(d = new Date()) {
  try { const s = d.toLocaleDateString('sv-SE', { timeZone: 'America/Recife' }); if (ehData(s)) return s; } catch { /* navegador sem fusos: usa o relógio do aparelho */ }
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
/* Quando o encontro termina (início + 2 h; sem horário, vale o dia inteiro). Serve para separar próximos e anteriores. */
function fimEncontro(e) {
  const ini = new Date(`${e.data}T${e.hora || '23:59'}:00-03:00`).getTime();
  return isNaN(ini) ? 0 : ini + (e.hora ? 2 * 3600e3 : 60e3);
}
/* Links digitados: aceita http(s), completa "site.com.br/pagina" com https:// e mantém caminhos do próprio site (img/aula.mp4). */
const EXT_ARQUIVO = /\.(pdf|docx?|xlsx?|pptx?|odt|ods|zip|txt|csv|html?|json|png|jpe?g|webp|svg|gif|mp4|webm|m4v|mov|ogv|mp3|ics)$/i;
function arrumarLink(s) {
  s = String(s ?? '').trim();
  if (!s || /[\s<>"'`\\]/.test(s)) return '';
  if (/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(s)) return /^https?:\/\/[^/]/i.test(s) ? s : '';
  if (s.startsWith('//')) return 'https:' + s;
  const primeiro = s.split(/[/?#]/)[0];
  if (/^[\w-]+(\.[\w-]+)*\.[a-z]{2,}(:\d+)?$/i.test(primeiro) && !EXT_ARQUIVO.test(primeiro)) return 'https://' + s;
  return s.includes('/') || EXT_ARQUIVO.test(s) ? s : '';
}
const linkSeguro = s => { const a = arrumarLink(s); if (!a) return ''; try { const u = new URL(a, location.href); return ['https:', 'http:'].includes(u.protocol) || u.protocol === location.protocol ? u.href : ''; } catch { return ''; } };
const paragrafos = s => esc(s).split(/\n{2,}/).map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');

function tempo(seg) {
  seg = Math.max(0, Math.floor(seg || 0));
  const h = Math.floor(seg / 3600), m = Math.floor(seg % 3600 / 60), s = seg % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
}
function duracao(seg) {
  if (!seg) return '';
  const m = Math.round(seg / 60);
  return seg < 60 ? seg + ' s' : m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60 ? m % 60 + ' min' : '');
}
/* "1:02:03", "12:30" ou "90" → segundos */
function segundos(txt) {
  const p = String(txt).trim().split(':').map(Number);
  if (!String(txt).trim() || p.length > 3 || p.some(n => isNaN(n) || n < 0)) return null;
  return p.reduce((a, n) => a * 60 + n, 0);
}
/* Lê um índice colado (o mesmo formato da descrição do YouTube): linhas com 00:00 e um título.
   O tempo só vale no começo ou no fim da linha, para "Aula das 19:30 às 21:00" não virar trecho. */
function lerIndice(texto) {
  const itens = [], T = '((?:\\d{1,2}:)?\\d{1,2}:\\d{2})';
  const noComeco = new RegExp('^[\\s•*\\-–—(\\[]*' + T + '[)\\]]?(?=$|[\\s\\-–—:.|])[\\s\\-–—:.|]*(.*)$'), noFim = new RegExp('^(.*?)[\\s\\-–—:.|(\\[]+' + T + '[)\\]]?\\s*$');
  for (const linha of String(texto || '').split('\n')) {
    let m = linha.match(noComeco), t, titulo;
    if (m) [t, titulo] = [m[1], m[2]]; else if ((m = linha.match(noFim)) && !/\d:\d\d/.test(m[1])) [t, titulo] = [m[2], m[1]]; else continue; // dois horários na frase ("das 19:30 às 21:00") não é trecho
    titulo = titulo.replace(/^[\s\-–—:.)\]•*]+|[\s\-–—:(\[]+$/g, '').replace(/\s+/g, ' ').trim();
    itens.push({ t: segundos(t), titulo: titulo || 'Trecho ' + (itens.length + 1) });
  }
  return itens.sort((a, b) => a.t - b.t);
}
const escreverIndice = indice => (indice || []).map(c => tempo(c.t).padStart(5, '0') + ' ' + c.titulo).join('\n');

/* Reconhece o link colado: YouTube (qualquer formato) ou arquivo de vídeo (.mp4, .webm, .m4v, .mov). */
const EXT_VIDEO = /\.(mp4|webm|m4v|mov|ogv)$/i;
function lerVideo(link) {
  link = String(link || '').trim();
  if (!link) return null;
  const yt = link.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|live\/|shorts\/|v\/))([\w-]{11})/) || link.match(/^([\w-]{11})$/);
  if (yt) {
    const t = link.match(/[?&#](?:t|start)=(\d+)/);
    return { tipo: 'youtube', id: yt[1], inicio: t ? +t[1] : 0 };
  }
  const a = arrumarLink(link);
  if (!a) return null;
  let caminho = a; try { caminho = new URL(a, location.href).pathname; } catch { /* fica o texto digitado */ }
  return EXT_VIDEO.test(caminho) ? { tipo: 'arquivo', url: a } : null;
}
/* Por que o link não serve como vídeo, em palavras de quem cadastra. */
function motivoVideo(link) {
  if (/(drive|docs)\.google\.com/i.test(link)) return 'Este link é do Google Drive, que não toca dentro do site. Envie o vídeo ao YouTube como não listado ou use o endereço direto do arquivo .mp4.';
  if (/vimeo\.com/i.test(link)) return 'Este link é do Vimeo, que ainda não toca dentro do site. Use o YouTube (pode ser não listado) ou o endereço direto do arquivo .mp4.';
  if (/youtube\.com\/playlist|youtu.*[?&]list=/i.test(link)) return 'Este link é de uma lista do YouTube. Abra o vídeo dentro da lista e copie o link dele.';
  if (/youtube\.com\/(@|channel\/|c\/|user\/)/i.test(link)) return 'Este link é de um canal do YouTube. Abra o vídeo e copie o link dele.';
  return 'Não reconheci este link como vídeo. Cole o endereço completo do vídeo no YouTube ou de um arquivo .mp4 ou .webm.';
}
const linkDoVideo = v => !v ? '' : v.tipo === 'youtube' ? 'https://www.youtube.com/watch?v=' + v.id : v.url;

const TRACOS = {
  seta: 'M5 12h14m-6-6 6 6-6 6', voltar: 'M19 12H5m6-6-6 6 6 6', fora: 'M7 17 17 7M8 7h9v9', baixar: 'M12 3v12m-5-5 5 5 5-5M5 20h14',
  ok: 'm5 12 4.5 4.5L19 7', x: 'm6 6 12 12M18 6 6 18', mais: 'M12 5v14M5 12h14', busca: 'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm9 16-4-4',
  play: 'M8 5.5v13l11-6.5Z', pausa: 'M8 5v14M16 5v14', pessoa: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 8 0 0 1 16 0', pessoas: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-7 9a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 6.5m2.5 3a7 7 0 0 1 3.5 6',
  livro: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4Zm16 0h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6Z', agenda: 'M5 6h14v15H5ZM5 11h14M9 3v5m6-5v5', sino: 'M6 17V10a6 6 0 0 1 12 0v7l2 2H4Zm4 5h4',
  casa: 'M4 11 12 4l8 7v9h-5v-6H9v6H4Z', pasta: 'M3 6h6l2 2.5h10V19H3Z', jornal: 'M5 4h12v16H5ZM17 9h3v9a2 2 0 0 1-2 2M8 8h6M8 12h6M8 16h4', bussola: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm3.5 5.5-2 5-5 2 2-5Z',
  lapis: 'M4 20h4L19 9l-4-4L4 16Zm9-13 4 4', lixo: 'M5 7h14M10 7V4h4v3m-7 0 1 13h8l1-13', copiar: 'M9 9h11v11H9ZM5 15H4V4h11v1', arrastar: 'M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01',
  cima: 'm6 14 6-6 6 6', baixo: 'm6 10 6 6 6-6', lista: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', nota: 'M5 4h14v11l-5 5H5Zm9 16v-5h5M8 9h8M8 13h5',
  volume: 'M4 10v4h4l5 4V6L8 10Zm12-1a4 4 0 0 1 0 6m2.5-9a8 8 0 0 1 0 12', mudo: 'M4 10v4h4l5 4V6L8 10Zm12 0 5 5m0-5-5 5', tela: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5', pip: 'M3 5h18v14H3Zm9 6h7v6h-7Z',
  volta10: 'M4 5v5h5M4.6 10A8 8 0 1 1 4 13', avanca10: 'M20 5v5h-5m4.4 0A8 8 0 1 0 20 13', relogio: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 5v4l3 2', menu: 'M4 7h16M4 12h16M4 17h16',
  estrela: 'm12 3 2.6 5.6 6 .7-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.4 9.3l6-.7Z', olho: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10-3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z', sair: 'M14 4h6v16h-6M4 12h11m-4-4 4 4-4 4',
  youtube: 'M3 7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm7 1.5v6l5-3Z', filme: 'M4 5h16v14H4ZM8 5v14M16 5v14M4 9.5h4m8 0h4M4 14.5h4m8 0h4', raio: 'M13 3 5 13h6l-1 8 8-10h-6Z', caixa: 'M4 8 12 4l8 4v8l-8 4-8-4Zm0 0 8 4 8-4m-8 4v8',
  nascimento: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM9 11h.01M15 11h.01M9 14.5q3 2.5 6 0M10 4c0-2 4-2 3 1', casamento: 'M12 20 5 13C0 7.5 7 1.5 12 7c5-5.5 12 .5 7 6Z', certidao: 'M6 3h9l4 4v14H6Zm9 0v4h4M9 11h7M9 14.5h7M9 18h4',
  telasai: 'M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5', imprimir: 'M7 8V4h10v4M7 17H4V9h16v8h-3M7 14h10v6H7Z',
  nome: 'm3 18 5-12 5 12M5 14h6m5-2.500c4-2 5.500.5 5 3.500-.500 3-4.500 3-5 .5-.5-2.500 5-2.500 5-2.500m0-2v6.500', obito: 'M12 21V10m0 5c-7 1-9-7-7.500-10C10 5.500 13 9 12 15Zm0-3c6.500.5 8.500-7 7-8.500C13.500 5 11.500 8 12 12Z',
};
const ico = (nome, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${TRACOS[nome] || TRACOS.seta}"/></svg>`;

/* ---------- Formato dos dados ----------
   Deixa qualquer conteúdo (salvo, importado ou vindo de um servidor) no formato que as telas esperam:
   listas são listas, ids só têm letras, números, _ e -, textos são textos. Sem isso, um dado torto deixa a tela em branco
   e um id adulterado numa cópia de segurança poderia injetar código na página. */
const CAMPOS_COLECAO = {
  noticias: ['tipo', 'titulo', 'resumo', 'data', 'corpo', 'link'], orientacoes: ['tipo', 'titulo', 'resumo', 'corpo', 'link'],
  materiais: ['titulo', 'tipo', 'publico', 'link', 'resumo'], avisos: ['titulo', 'corpo', 'data'],
  encontros: ['titulo', 'data', 'hora', 'link', 'corpo'], participantes: ['nome', 'email', 'serventia', 'perfil'],
};
const ID_SEGURO = /^[\w-]{1,40}$/;
function normalizar(d) {
  d = d && typeof d === 'object' && !Array.isArray(d) ? d : {};
  const lista = v => Array.isArray(v) ? v.filter(x => x && typeof x === 'object' && !Array.isArray(x)) : [];
  const txt = (v, max = 20000) => typeof v === 'string' ? v.slice(0, max) : typeof v === 'number' && isFinite(v) ? String(v) : '';
  const num = v => { v = Number(v); return isFinite(v) && v > 0 ? v : 0; };
  const usados = {};
  const id = (v, grupo) => { const u = usados[grupo] ||= new Set(); let s = txt(v, 60); while (!ID_SEGURO.test(s) || u.has(s)) s = novoId(); u.add(s); return s; };
  const noAr = v => v === 'rascunho' ? 'rascunho' : 'publicado';
  const video = v => {
    if (!v || typeof v !== 'object') return null;
    if (v.tipo === 'youtube') return /^[\w-]{11}$/.test(v.id) ? { tipo: 'youtube', id: v.id } : null;
    const lido = lerVideo(txt(v.url, 2000));
    return lido && lido.tipo === 'arquivo' ? lido : null;
  };
  const aula = a => ({
    id: id(a.id, 'aulas'), titulo: txt(a.titulo, 300) || 'Aula sem título', desc: txt(a.desc), video: video(a.video), dur: Math.round(num(a.dur)),
    indice: lista(a.indice).map(c => ({ t: Math.floor(num(c.t)), titulo: txt(c.titulo, 300) || 'Trecho' })).sort((x, y) => x.t - y.t),
    anexos: lista(a.anexos).map(x => ({ titulo: txt(x.titulo, 300), url: arrumarLink(txt(x.url, 2000)) })).filter(x => x.url),
    status: a.status === 'publicado' ? 'publicado' : 'rascunho',
  });
  const saida = { versao: num(d.versao) || 1 };
  for (const [col, campos] of Object.entries(CAMPOS_COLECAO)) saida[col] = lista(d[col]).map(x => {
    const r = { id: id(x.id, col) };
    for (const k of campos) r[k] = k === 'data' ? (ehData(x.data) ? x.data : '') : k === 'hora' ? (/^\d{2}:\d{2}$/.test(x.hora) ? x.hora : '') : k === 'link' ? arrumarLink(txt(x.link, 2000)) : txt(x[k]);
    if (col !== 'participantes') r.status = noAr(x.status);
    return r;
  });
  saida.cursos = lista(d.cursos).map(c => ({
    id: id(c.id, 'cursos'), titulo: txt(c.titulo, 300) || 'Curso sem nome', cat: txt(c.cat, 120), desc: txt(c.desc), capa: txt(c.capa, 30) || 'generica', status: noAr(c.status),
    modulos: lista(c.modulos).map(m => ({ id: id(m.id, 'modulos'), titulo: txt(m.titulo, 300) || 'Módulo', aulas: lista(m.aulas).map(aula) })),
  }));
  return saida;
}

/* ---------- Dados do portal (o que a equipe publica) ---------- */
const Banco = {
  chave: 'arpen-pe-conteudo-v1',
  chaveCopia: 'arpen-pe-copia-v1', // quando houve alteração e quando foi baixada a última cópia de segurança
  dados: null,
  falhou: false,
  ler() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(this.chave)); } catch { d = null; }
    this.dados = normalizar(d && typeof d === 'object' && 'cursos' in d ? d : conteudoInicial());
    if (this.dados.versao < 2) { if (!this.dados.cursos.some(c => c.id === 'prov222')) this.dados.cursos.unshift(cursoProvimento222()); this.dados.versao = 2; this.gravar(); }
    return this.dados;
  },
  gravar() {
    try { localStorage.setItem(this.chave, JSON.stringify(this.dados)); }
    catch { this.falhou = true; aviso('O navegador não permitiu salvar. As alterações valem só até fechar a página.', null, true); return false; }
    this.salvoEm = Date.now(); this.falhou = false;
    if (Eu.d?.perfil === 'equipe' && !this.marcas().alteradoDesde) this.marcar({ alteradoDesde: Date.now() });
    return true;
  },
  restaurar() { this.dados = normalizar(conteudoInicial()); return this.gravar(); },
  /* Confere e arruma uma cópia de segurança antes de ela substituir o conteúdo. Lança erro se não for uma cópia do portal. */
  lerCopia(texto) {
    const d = JSON.parse(texto);
    if (!d || typeof d !== 'object' || !Array.isArray(d.cursos) || !Array.isArray(d.noticias)) throw new Error('formato');
    return Object.assign(normalizar(d), { versao: 2 });
  },
  marcas() { try { return JSON.parse(localStorage.getItem(this.chaveCopia)) || {}; } catch { return {}; } },
  marcar(m) { try { localStorage.setItem(this.chaveCopia, JSON.stringify(Object.assign(this.marcas(), m))); } catch { /* segue sem a marca */ } },
  diasSemCopia() { const de = this.marcas().alteradoDesde; return de ? Math.floor((Date.now() - de) / 864e5) : 0; },
};
/* ---------- Dados de quem está usando (progresso, anotações, guias) ---------- */
const Eu = {
  chave: 'arpen-pe-eu-v1',
  d: null,
  falhou: false,
  ler() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(this.chave)); } catch { s = null; }
    return this.d = this.normalizar(s);
  },
  /* Confere campo a campo: um valor de tipo errado volta ao padrão em vez de quebrar a tela. */
  normalizar(s) {
    s = s && typeof s === 'object' && !Array.isArray(s) ? s : {};
    const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? Object.entries(v).filter(([k]) => ID_SEGURO.test(k)) : [];
    const n = v => typeof v === 'number' && isFinite(v) && v >= 0 ? v : 0;
    const textos = v => Array.isArray(v) ? v.filter(x => typeof x === 'string') : [];
    const progresso = {}, notas = {}, concluidos = {};
    for (const [k, p] of obj(s.progresso)) if (p && typeof p === 'object') progresso[k] = { t: n(p.t), d: n(p.d), feita: p.feita === true, visto: n(p.visto), manual: p.manual === true };
    for (const [k, l] of obj(s.notas)) if (Array.isArray(l)) notas[k] = l.filter(x => x && typeof x.texto === 'string').map(x => ({ id: ID_SEGURO.test(x.id) ? x.id : novoId(), t: Math.floor(n(x.t)), texto: x.texto }));
    for (const [k, v] of obj(s.concluidos)) if (ehData(v)) concluidos[k] = v;
    return {
      perfil: ['aluno', 'equipe'].includes(s.perfil) ? s.perfil : null, nome: typeof s.nome === 'string' ? s.nome.slice(0, 80) : '',
      progresso, notas, concluidos, lidos: textos(s.lidos), guias: textos(s.guias), desafio: Math.min(5, Math.floor(n(s.desafio))), desafioFeito: s.desafioFeito === true,
      ultima: typeof s.ultima === 'string' && ID_SEGURO.test(s.ultima) ? s.ultima : null,
      velocidade: [0.75, 1, 1.25, 1.5, 1.75, 2].includes(s.velocidade) ? s.velocidade : 1, volume: n(s.volume) > 0 && s.volume <= 1 ? s.volume : 1,
    };
  },
  gravar() {
    try { localStorage.setItem(this.chave, JSON.stringify(this.d)); this.falhou = false; return true; }
    catch { if (!this.falhou) { this.falhou = true; aviso('O navegador não está deixando salvar seu progresso. Ele vale só até fechar a página.', null, true); } return false; }
  },
};

const publicados = lista => (lista || []).filter(x => x.status !== 'rascunho');
const ehEquipe = () => Eu.d.perfil === 'equipe';
const todasAulas = curso => curso.modulos.flatMap(m => m.aulas);
const aulasNoAr = curso => todasAulas(curso).filter(a => a.status === 'publicado' && a.video);
/* O que cada pessoa pode abrir: o participante só vê aula publicada em curso publicado; a equipe vê também os rascunhos. */
const cursoVisivel = c => c.status !== 'rascunho' || ehEquipe();
const aulaVisivel = (aula, curso) => !!aula.video && (ehEquipe() || (aula.status === 'publicado' && curso.status !== 'rascunho'));
const aulasVisiveis = curso => todasAulas(curso).filter(a => aulaVisivel(a, curso));
function acharAula(id) {
  for (const curso of Banco.dados.cursos) for (const modulo of curso.modulos) { const aula = modulo.aulas.find(a => a.id === id); if (aula) return { curso, modulo, aula }; }
  return null;
}
function progressoCurso(curso) {
  const aulas = aulasNoAr(curso);
  const feitas = aulas.filter(a => Eu.d.progresso[a.id]?.feita).length;
  return { total: aulas.length, feitas, pct: aulas.length ? Math.round(feitas / aulas.length * 100) : 0 };
}

/* ---------- Avisos rápidos, janela, confirmação, impressão e download ---------- */
let avisoTimer;
/* Recado no pé da tela. Com botão (Desfazer) fica 15 s; erro fica 8 s e é anunciado na hora; o tempo para enquanto o ponteiro ou o foco está nele. */
function aviso(texto, acao, erro = false) {
  let el = $('#aviso');
  if (!el) { el = document.createElement('div'); el.id = 'aviso'; el.className = 'aviso'; el.innerHTML = '<span id="aviso-texto" role="status"></span>'; }
  (document.fullscreenElement || document.body).append(el); // em tela cheia, o aviso precisa estar dentro do vídeo para aparecer
  const t = $('#aviso-texto', el);
  $('button', el)?.remove();
  el.hidden = false; el.classList.toggle('erro', erro);
  t.setAttribute('role', erro ? 'alert' : 'status'); t.textContent = texto;
  const some = () => { el.hidden = true; };
  if (acao) { const b = document.createElement('button'); b.type = 'button'; b.textContent = acao.rotulo; b.onclick = () => { some(); acao.fazer(); }; el.append(b); }
  el.classList.remove('entra'); void el.offsetWidth; el.classList.add('entra');
  clearTimeout(avisoTimer); avisoTimer = setTimeout(some, acao ? 15000 : erro ? 8000 : 4000);
  el.onpointerenter = el.onfocusin = () => clearTimeout(avisoTimer);
  el.onpointerleave = el.onfocusout = () => { clearTimeout(avisoTimer); avisoTimer = setTimeout(some, 4000); };
}
document.addEventListener('fullscreenchange', () => { const el = $('#aviso'); if (el && !document.fullscreenElement) document.body.append(el); });
function janela(html, cls = '') {
  const d = $('#janela');
  d.className = cls;
  $('#janela-corpo').innerHTML = html;
  if (!d.open) d.showModal();
}
const fecharJanela = () => $('#janela').open && $('#janela').close();
/* Pergunta antes de uma ação que não tem volta fácil. O foco começa no botão que não apaga nada. */
let aoConfirmar = null;
function confirmar({ titulo, texto, sim, nao = 'Cancelar', perigo = true, extra = '' }, fazer) {
  janela(`<h2>${esc(titulo)}</h2><p class="mudo">${esc(texto)}</p>${extra}<div class="acoes"><button class="bt ${perigo ? 'bt-perigo' : 'bt-verde'}" data-acao="confirma-sim"><span>${esc(sim)}</span></button><button class="bt bt-linha" data-acao="fechar-janela"><span>${esc(nao)}</span></button></div>`);
  aoConfirmar = fazer;
  $('#janela [data-acao="fechar-janela"]').focus();
}
/* Imprime só um trecho (anotações, comprovante): o resto da página some no papel. */
function imprimir(html) {
  let f = $('#folha');
  if (!f) { f = document.createElement('div'); f.id = 'folha'; document.body.append(f); }
  f.innerHTML = html; document.documentElement.classList.add('so-folha');
  const limpa = () => { document.documentElement.classList.remove('so-folha'); f.innerHTML = ''; removeEventListener('afterprint', limpa); };
  addEventListener('afterprint', limpa);
  window.print();
}

async function baixar(conteudo, nome, tipo) {
  const blob = new Blob([conteudo], { type: tipo });
  try {
    const cap = await window.claude?.use?.('downloads');
    if (cap) { await cap.save({ filename: nome, data: blob }); return; }
  } catch { /* cai no link comum */ }
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = nome; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
async function copiar(texto) {
  try { await navigator.clipboard.writeText(texto); aviso('Copiado.'); } catch { aviso('Não foi possível copiar. Selecione o texto e copie.', null, true); }
}
