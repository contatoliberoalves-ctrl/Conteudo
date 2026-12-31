// Dados, referências e utilidades.
export const $ = (s, e = document) => e.querySelector(s);
export const $$ = (s, e = document) => [...e.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const RE_PAL = /[\p{L}\p{N}\p{M}]+(?:[-’'][\p{L}\p{N}\p{M}]+)*/gu; // igual ao do pipeline
export const reduz = matchMedia('(prefers-reduced-motion: reduce)');

export const VERSOES = {
  blj: { n: 'Bíblia Livre', d: 'Formal, na linha de Almeida', lic: 'Bíblia Livre, 2018. CC BY.' },
  bpm: { n: 'Portuguesa Mundial', d: 'Equilibrada, português atual', lic: 'Bíblia Portuguesa Mundial. Domínio público.' },
  nbv: { n: 'Nova Bíblia Viva', d: 'Leitura fluida', lic: 'Biblica® Open Nova Bíblia Viva 2007. © Biblica, Inc. CC BY-SA 4.0.' },
  blt: { n: 'Livre Para Todos', d: 'Linguagem simples, só Novo Testamento', nt: 1, lic: 'Bíblia Livre Para Todos. © Free Bible Ministry. CC BY-SA 4.0.' },
  tft: { n: 'Para Tradutores', d: 'Explica o sentido, só Novo Testamento', nt: 1, lic: 'Tradução para Tradutores. © Ellis W. Deibler Jr. CC BY-SA 4.0.' }
};
const cache = new Map();
export function json(cam) {
  if (!cache.has(cam)) cache.set(cam, fetch('dados/' + cam).then(r => { if (!r.ok) throw Error(cam); return r.json(); }).catch(e => { cache.delete(cam); throw e; }));
  return cache.get(cam);
}
export let TITULOS = {}, ESQUEMA = {}, PARAG = {}, LIVROS = [], IX = {}, LUGARES = [], NOTAS = [], DESTAQUES = {}, CREDITOS = {};
export const NCAP = [50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
export async function inicia() {
  let l, n, d, c; [l, n, d, c, TITULOS, ESQUEMA, PARAG] = await Promise.all(['livros', 'notas', 'destaques', 'creditos', 'titulos', 'esquema', 'paragrafos'].map(x => json(x + '.json')));
  LIVROS = l.map((x, i) => ({ id: x[0], n: x[1], s: x[2], g: x[3], autor: x[4], data: x[5], onde: x[6], tema: x[7], i, caps: NCAP[i], nt: i > 38 }));
  LIVROS.forEach(x => IX[x.id] = x);
  NOTAS = n.map(x => ({ id: x[0], l: x[1], c: x[2], v: x[3], tipo: x[4], t: x[5], x: x[6], q: x[7], foto: x[8], p: x[9] }));
  d.forEach(x => DESTAQUES[x[0]] = x);
  c.forEach(x => CREDITOS[x[0]] = x);
}
// cada conjunto de livros tem uma cor, a mesma no app inteiro
export const GRUPOS = { 'Lei': 'lei', 'Históricos': 'his', 'Poéticos': 'poe', 'Profetas': 'pro', 'Evangelhos': 'eva', 'História da igreja': 'ato', 'Cartas de Paulo': 'pau', 'Cartas gerais': 'car', 'Apocalipse': 'apo' };
export const EPOCAS = [['Origens e patriarcas', 'gen job'], ['Egito e deserto', 'exo lev num deu'], ['Terra e juízes', 'jos jdg rut'], ['Reino unido', '1sa 2sa 1ch psa pro ecc sng 1ki'], ['Dois reinos', '2ki 2ch jon amo hos isa mic nam zep hab jer'], ['Exílio na Babilônia', 'lam ezk dan oba'], ['A volta', 'ezr neh est hag zec mal jol'], ['Vida de Jesus', 'mat mrk luk jhn'], ['Primeiras igrejas', 'act rom 1co 2co gal eph php col 1th 2th 1ti 2ti tit phm heb jas 1pe 2pe 1jn 2jn 3jn jud rev']].map(([n, l]) => [n, l.split(' ')]);
export const corL = l => 'c-g-' + GRUPOS[IX[l].g];
export const titCap = (l, c) => (TITULOS[l]?.[c - 1] || []).map(x => x[1]);
export const parteDe = (l, c) => ESQUEMA[l].find(p => c >= p[0] && c <= p[1]);
let pLug;
export const lugares = () => pLug ??= json('lugares.json').then(L => LUGARES = L.map(x => ({ id: x[0], n: x[1], en: x[2], p: [x[3], x[4]], tipo: x[5], cert: x[6], vs: x[7] })));
// código numérico de versículo: livro*1e6 + cap*1e3 + v
export const cod = (l, c, v) => IX[l].i * 1e6 + c * 1e3 + v;
export const deCod = k => ({ l: LIVROS[Math.floor(k / 1e6)].id, c: Math.floor(k / 1e3) % 1000, v: k % 1000 });
export const nomeRef = (l, c, v, v2) => `${IX[l].n} ${c}${v ? '.' + v : ''}${v2 && v2 !== v ? '-' + v2 : ''}`;
export const siglaRef = (l, c, v, v2) => `${IX[l].s} ${c}${v ? '.' + v : ''}${v2 && v2 !== v ? '-' + v2 : ''}`;
export const hashRef = (l, c, v) => `#ler-${l}-${c}${v ? '-' + v : ''}`;
export const deHash = h => { const m = /^(\w{3})-(\d+)(?:-(\d+))?$/.exec(h); return m && IX[m[1]] ? { l: m[1], c: +m[2], v: +m[3] || 0 } : null; };
export const limpo = t => t.replace(/[¶\n]/g, ' ').replace(/\s+/g, ' ').trim();
export async function capitulo(ver, l, c) { return (await json(`biblia/${ver}/${l}.json`))[c - 1]; }
export async function textoRef(ver, l, c, v, v2 = v) {
  if (VERSOES[ver].nt && !IX[l].nt) ver = 'blj';
  const k = await capitulo(ver, l, c);
  return k ? limpo(k.v.slice(v - 1, v2).join(' ')) : '';
}
const chave = s => semAcento(s).replace(/[^a-z0-9]/g, '');
const ALIAS = { jo: 'jhn', job: 'job', joao: 'jhn', sl: 'psa', salmo: 'psa', apoc: 'rev', cantares: 'sng', canticos: 'sng', mt: 'mat', cor: '1co' };
export function leRef(q) {
  const m = /^\s*([1-3]?\s*[\p{L}º. ]+?)\.?\s*(\d+)?(?:\s*[.:,]\s*(\d+)(?:\s*[-–a]\s*(\d+))?)?\s*$/u.exec(q);
  if (!m) return null;
  const k = chave(m[1]); if (!k) return null;
  let b = ALIAS[k] ? IX[ALIAS[k]] : LIVROS.find(x => chave(x.s) === k) || LIVROS.find(x => chave(x.n) === k) || (k.length > 1 && LIVROS.find(x => chave(x.n).startsWith(k)));
  if (semAcento(m[1]).trim() === 'jo' && /ó/i.test(m[1])) b = IX.job;
  if (!b) return null;
  const c = Math.min(+m[2] || 1, b.caps);
  return { l: b.id, c, v: +m[3] || 0, v2: +m[4] || 0, soLivro: !m[2] };
}
export const TRANS = s => s.replace(/\./g, '').replace(/^[^\p{L}]+/u, '');
export function aviso(t) {
  const e = $('#aviso'); e.textContent = t; e.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => e.classList.remove('on'), 2600);
}
export async function copiar(t, ok = 'Copiado') {
  try { await navigator.clipboard.writeText(t); aviso(ok); } catch { aviso('Não consegui copiar daqui'); }
}
// capas: as que vêm no app ficam em fotos/; as enviadas pela administração (u-…) ficam no servidor, ou na memória durante a prévia
export const API = 'https://loqepvclohxogkvvnggs.supabase.co', capasAqui = {};
export const capaDe = k => k?.startsWith('u-') ? capasAqui[k] || `${API}/storage/v1/object/public/vereda-capas/${k}` : `fotos/${k}.webp`;
export const foto = (k, alt = '', larg = '') => k && CREDITOS[k] ? `<img src="fotos/${k}.webp" alt="${esc(alt)}" loading="lazy" ${larg}>` : '';
export const credito = k => { const c = CREDITOS[k]; return c ? `<a class="cred" href="${esc(c[3])}" target="_blank" rel="noopener">Foto: ${esc(c[1])}, ${esc(c[2])}</a>` : ''; };
const I = { pessoa: 'M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6', olho: 'M2.500 12C5 7.500 8.300 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.800 6.500-9.500 6.500S5 16.500 2.500 12zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z', cal: 'M4 6h16v14H4zM4 10.500h16M8 3.500V8M16 3.500V8', alvo: 'M12 3.500a8.500 8.500 0 1 1 0 17 8.500 8.500 0 0 1 0-17zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z', graf: 'M4 20h16M7 16v-5M12 16V6M17 16v-8', turma: 'M9 5a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM2.500 19.500c.6-3.500 3-5 6.500-5s5.900 1.500 6.500 5M16 5.500a3.300 3.300 0 0 1 0 6.300M18 14.800c2 .7 3.200 2.200 3.600 4.700', carta: 'M3.500 6h17v12.500h-17zM4 6.500l8 6.500 8-6.500', sino: 'M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4', escudo: 'M12 3.500l7.500 3v5c0 4.500-3 7.500-7.500 9.500-4.500-2-7.500-5-7.500-9.500v-5z', ajuste: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5', grade: 'M4 4.500h4.500v15H4zM10 4.500h4.500v10H10zM16 4.500h4.500v7H16z', lista: 'M4 6h16M4 12h16M4 18h16', cadeado: 'M5.500 11h13v9.500h-13zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', mais3: 'M5.500 12h.01M12 12h.01M18.500 12h.01', casa: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', indice: 'M4 6h2M4 12h2M4 18h2M9 6h11M9 12h11M9 18h11', pasta: 'M3 6h7l2 3h9v10H3z', sol: 'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', planta: 'M4 4h16v16H4zM4 12h8M12 4v10M12 18v2M16 12h4', trilha: 'M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 18h7a3.5 3.5 0 0 0 0-7H9a3 3 0 0 1 0-6h7', 
  livro: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 21H20v-3', mapa: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15', hist: 'M12 7v5l3 2M3.5 12a8.5 8.5 0 1 0 3-6.5M3 4v4h4', pal: 'M4 19L10 5h1l6 14M6.3 14h8.4M17 8h4M19 6v4', caderno: 'M5 3h14v18H5zM9 3v18M12 8h4M12 12h4', busca: 'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM16 16l5 5', lua: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z', x: 'M6 6l12 12M18 6L6 18', esq: 'M15 5l-7 7 7 7', dir: 'M9 5l7 7-7 7', mais: 'M12 5v14M5 12h14', cima: 'M6 15l6-6 6 6', baixo: 'M6 9l6 6 6-6', lixo: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13', copia: 'M8 8h12v12H8zM16 8V4H4v12h4', nota: 'M5 4h14v11l-5 5H5zM14 20v-5h5M9 9h6M9 13h3', fav: 'M7 4h10v16l-5-4-5 4z', compara: 'M4 5h7v14H4zM13 5h7v14h-7z', aA: 'M3 18L8 6l5 12M4.8 14h6.4M15 18l3-7 3 7M16 16h4', play: 'M8 5l11 7-11 7z', pausa: 'M8 5v14M16 5v14', toca: 'M8 5.500l10.500 6.500L8 18.500z', som: 'M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6', esb: 'M4 6h16M8 12h12M12 18h8', tela: 'M4 5h16v11H4zM9 20h6M12 16v4', baixa: 'M12 4v11M7 11l5 5 5-5M5 20h14', seta: 'M5 12h14M13 6l6 6-6 6', alfinete: 'M12 21s-7-6.5-7-11.5a7 7 0 0 1 14 0C19 14.5 12 21 12 21zM12 7.5a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6z', ok: 'M5 12.5l4.5 4.5L19 7.5', recuo: 'M4 5h16M11 10h9M11 14h9M4 19h16M4 9.5l3.5 2.5L4 14.5'
};
export const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
