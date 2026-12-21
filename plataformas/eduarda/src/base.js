// ---------- utilidades ----------
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md = v => esc(v).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const pad = n => String(n).padStart(2, '0');
const isoDe = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const hojeISO = () => isoDe(new Date());
const parse = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const MES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESL = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const diasAte = s => Math.round((parse(s) - parse(hojeISO())) / 864e5);
const dataBR = ms => { const d = new Date(ms); return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`; };
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }, del(k) { try { localStorage.removeItem(k); } catch {} } };
const iniciais = n => String(n || '?').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join('') || '?';
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const urlOk = u => typeof u === 'string' && u.startsWith('https://');

// ---------- configuração ----------
const FOTOS = { aula: '/_blob/5db168f7baa3a6a942a3329c9548fde1', hero: '/_blob/eb6c80899c916bdf15a84c8101e2e7bc', explica: '/_blob/511429adaaa63b1d3dcd3d8711617c61', surpresa: '/_blob/e933751696283bbf2a33d9d90a8f09e4', joinha: '/_blob/cbfbe39eac4e14b60d2b44ceedbf2795', sorri: '/_blob/5ecb7abfe9777c3bac408345e9e3330d', tela: '/_blob/b25ef638b175044a52c3038c1d24999d' };
const INSTA = 'https://www.instagram.com/eduardacaraciolo/';
let CONFIG = { simbolo: store.get('ec-simb', 0), links: {} };
let SIMB_ATUAL = CONFIG.simbolo;
const linkDe = k => urlOk(CONFIG.links[k]) ? CONFIG.links[k] : (PRODUTOS.find(p => p.id === k)?.link || INSTA);
const foto = (k, alt, extra = '') => FOTOS[k] ? `<img src="${esc(FOTOS[k])}" alt="${esc(alt)}" decoding="async" ${extra}>` : '';
const REPESCAGEM = { data: '2027-02-28', texto: '28 de fevereiro de 2027, às 13h', curto: '28/02/2027, às 13h', exame: '48º' };

const IC = {
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  livro: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  folha: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  chapeu: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  repete: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
  casa: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>',
  pasta: '<path d="M3 7h7l2 2h9v11H3z"/>',
  mapa: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  chave: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  volta: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
  estrela: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
  baixo: '<path d="M6 9l6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  baixar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  trofeu: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/>',
  fogo: '<path d="M12 21c4 0 7-2.7 7-6.6 0-3.7-2.6-5.8-4.3-8.4-.6 2.3-1.8 3.6-3.4 4.4.2-2.6-.8-5-2.8-7.4C8 6 5 9.2 5 14.4 5 18.3 8 21 12 21z"/>',
  grafico: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  sair: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  filtro: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  lixo: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  olho: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  raio: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  medalha: '<circle cx="12" cy="14" r="6"/><path d="M8.5 9.2L6 3h4l2 4 2-4h4l-2.5 6.2"/><path d="M12 11.5l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>',
  whats: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1.1-.4-2.3-1.6-2.8-2.8l.9-1-1-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  balanca: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  lapis: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  pergunta: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  bolsa: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  coracao: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  config: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
};
const ic = (k, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;
// asterisco gordo da identidade (8 braços arredondados)
const ast = (cls = '') => `<svg class="ast ${cls}" viewBox="0 0 100 100" aria-hidden="true">${[0, 45, 90, 135].map(r => `<rect x="41" y="4" width="18" height="92" rx="9" transform="rotate(${r} 50 50)"/>`).join('')}</svg>`;
// selo-estrela com texto curto dentro
const estrela = (t, cls = '') => `<span class="estrela ${cls}"><span>${t}</span></span>`;
const sob = t => `<p class="sob">${ast()}${t}</p>`;
const CORES = ['c1', 'c2', 'c3', 'c4'];
const FAIXA_TXT = ['Direito Civil para a OAB', '1ª fase', '2ª fase', 'Repescagem', 'Eduarda Caraciolo', 'Prática e Treino'];
const faixa = () => `<div class="faixa-txt" aria-hidden="true"><div>${Array(2).fill(FAIXA_TXT.map(x => `<span>${x}</span>${ast()}`).join('')).join('')}</div></div>`;

// ---------- avisos rápidos ----------
function toast(html) {
  let t = $('.toasts'); if (!t) { t = document.createElement('div'); t.className = 'toasts'; t.setAttribute('aria-live', 'polite'); document.body.append(t); }
  const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = html; t.append(d); setTimeout(() => d.remove(), 3300);
}

// ---------- gráficos (SVG e barras em CSS, animados ao aparecer) ----------
const barras = (itens, opts = {}) => { const max = opts.max || Math.max(1, ...itens.map(i => i.v));
  return `<div class="chart" data-anima>${itens.map((i, k) => `<div class="br ${i.cls || CORES[k % 4]}"><div class="nm"><span>${esc(i.r)}</span><span>${i.t ?? ''}</span></div><div class="b"><i data-w="${(i.v / max * 100).toFixed(1)}"></i></div></div>`).join('')}</div>`; };
const colunas = (itens, dest = -1) => { const max = Math.max(1, ...itens.map(i => i.v));
  return `<div class="colunas" data-anima>${itens.map((i, k) => `<div class="cl ${k === dest ? 'dest' : ''}"><b>${i.t ?? i.v}</b><i data-h="${(i.v / max * 100).toFixed(1)}" title="${esc(i.r)}: ${esc(i.t ?? i.v)}"></i><small>${esc(i.r)}</small></div>`).join('')}</div>`; };
const PAL = ['#6E2F3A', '#C48A86', '#E7A3AE', '#C99A9D', '#3A2C2F', '#F1DADB'];
const donut = (segs, centro, sub) => { const R = 52, C = 2 * Math.PI * R, tot = segs.reduce((a, s) => a + s.v, 0) || 1; let acc = 0;
  return `<div class="donut" data-anima><svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="${R}" stroke="var(--blush)"/>${segs.map((s, k) => { const len = s.v / tot * C, off = acc; acc += len;
    return `<circle class="seg" cx="65" cy="65" r="${R}" stroke="${s.cor || PAL[k % PAL.length]}" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}" data-off="${(-off).toFixed(2)}"/>`; }).join('')}</svg>
    <div class="ctr"><b>${centro}</b><small>${sub || ''}</small></div></div>`; };
const legenda = segs => `<div class="leg">${segs.map((s, k) => `<span><i style="--c:${s.cor || PAL[k % PAL.length]}"></i>${esc(s.r)} <small style="color:var(--mute)">${s.t ?? s.v}</small></span>`).join('')}</div>`;
function animar(raiz = document) {
  const vai = el => {
    el.querySelectorAll('[data-w]').forEach((b, i) => setTimeout(() => b.style.width = b.dataset.w + '%', 60 + i * 90));
    el.querySelectorAll('[data-h]').forEach((b, i) => setTimeout(() => b.style.height = b.dataset.h + '%', 60 + i * 50));
    el.querySelectorAll('[data-off]').forEach(b => setTimeout(() => b.style.strokeDashoffset = b.dataset.off, 80));
    el.querySelectorAll('[data-conta]').forEach(b => contar(b));
  };
  const alvos = [...raiz.querySelectorAll('[data-anima],.rv')];
  if (!('IntersectionObserver' in window)) { alvos.forEach(a => { a.classList.add('vis'); vai(a); }); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); vai(e.target); io.unobserve(e.target); } }), { threshold: .15 });
  alvos.forEach(a => io.observe(a));
}
function contar(el) { const fim = parseFloat(el.dataset.conta), dec = el.dataset.dec ? +el.dataset.dec : 0, suf = el.dataset.suf || '', t0 = performance.now(), dur = 1100;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fim.toFixed(dec).replace('.', ',') + suf; return; }
  const p = t => { const k = Math.min(1, (t - t0) / dur), v = fim * (1 - Math.pow(1 - k, 3)); el.textContent = v.toFixed(dec).replace('.', ',') + suf; if (k < 1) requestAnimationFrame(p); }; requestAnimationFrame(p); }

// ---------- capacidades da página (banco e usuário) ----------
let DB = null, USER = null, capsProntas = null;
function caps() {
  if (!capsProntas) capsProntas = (async () => {
    try { USER = await window.claude?.use?.('user'); } catch { USER = null; }
    try { DB = await window.claude?.use?.('db'); } catch { DB = null; }
    // fora do Claude (zip, outro servidor): banco e usuário deste aparelho
    if (!window.claude?.use && typeof MEMDB !== 'undefined') { DB = MEMDB; USER = USER_LOCAL; }
  })();
  return capsProntas;
}
// conteúdo da área (questões autorais, materiais, aulas, depoimentos, configuração): coleção "area", leitura aberta
let AREA = [], areaOuvindo = false;
function ouvirArea() {
  if (areaOuvindo || !DB) return; areaOuvindo = true;
  DB.collection('area').onSnapshot(s => {
    AREA = s.docs.map(d => ({ id: d.id, ...d.data() }));
    const cfg = AREA.find(a => a.id === 'config');
    if (cfg) { CONFIG = { simbolo: cfg.simbolo ?? 0, links: cfg.links || {} }; if (SIMB_ATUAL !== CONFIG.simbolo) { SIMB_ATUAL = CONFIG.simbolo; store.set('ec-simb', SIMB_ATUAL); topo(); } }
    aoMudarArea();
  }, () => {});
}
let aoMudarArea = () => {};
const daArea = tipo => AREA.filter(a => a.tipo === tipo).sort((a, b) => (a.criado || 0) - (b.criado || 0));
