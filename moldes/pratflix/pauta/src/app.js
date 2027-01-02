/* Libs Production · estúdio de conteúdo jurídico (PratFlix) · v2
   App de página única, sem servidor. Várias contas (marcas), cada uma com plano de 6 meses,
   peças, métricas e identidade. Dados no navegador (localStorage), com exportação. */
(() => {
const P = window.PAUTA, AREAS = window.AREAS, TD = window.TENDENCIAS, COLS = { editorial:window.ESTUDIO, escritorio:window.ESCRITORIO, classica:window.MODELOS };
// Coleções extras opcionais (Ateliê, Retrato, Formatos): cada uma entra sozinha quando o seu .js estiver no pacote (window.ATELIE,
// window.RETRATO, window.FORMATOS), com a mesma API. TPL com `tipo` ganha `grupo` (o app agrupa os modelos por ele).
const EXTRAS = ['atelie', 'retrato', 'formatos', 'autorais'], GLOBAL_X = { atelie:'ATELIE', retrato:'RETRATO', formatos:'FORMATOS', autorais:'AUTORAIS' }, PREF_X = { atelie:'at', retrato:'rt', formatos:'fm', autorais:'au' };
EXTRAS.forEach(c => { const X = window[GLOBAL_X[c]]; if (X?.IDT?.length && X?.TPL?.length) { X.TPL.forEach(t => { t.grupo ||= t.tipo }); COLS[c] = X } });
const XS = () => EXTRAS.filter(c => COLS[c]), ehX = col => EXTRAS.includes(col) && !!COLS[col];
const prefX = c => COLS[c]?.cls || PREF_X[c];
// Coleção extra com catálogo próprio de capas (CAPAS): a composição vai para slides() como ctx.v, em vez das variações comuns.
// Coleção com capas por identidade (capasDe): cada identidade tem o seu próprio catálogo; sem idt, vale a identidade aberta no editor.
const capasX = (col, idt) => { if (!ehX(col)) return null; const X = COLS[col];
  if (typeof X.capasDe === 'function') { let i = idt; if (!i) { try { i = idtAtual() } catch {} } const L = X.capasDe(i || X.IDT[0]); return L?.length ? L : null }
  return Array.isArray(X.CAPAS) && X.CAPAS.length ? X.CAPAS : null };
// Ordem das capas no automático: intercala os grupos (fundo, lado, separado) para vizinhas não se parecerem.
function ordemCapas(L) { if (!L.some(x => x[2])) return L.map(x => x[0]); const g = {}; L.forEach(x => (g[x[2] || '_'] ||= []).push(x[0])); const ks = Object.keys(g), out = [];
  for (let i = 0; out.length < L.length; i++) ks.forEach(k => { if (g[k][i]) out.push(g[k][i]) }); return out }
const capaPadraoX = (col, idt) => { const L = capasX(col, idt); if (!L) return null; return idt?.capa && L.some(x => x[0] === idt.capa) ? idt.capa : L[0][0] };
const NOME_COL = { editorial:'Editorial', escritorio:'Escritórios', classica:'Clássica', ...Object.fromEntries(XS().map(c => [c, COLS[c].nome || c])) };
// Fontes das coleções: carregadas só quando uma arte daquela coleção aparece.
const fontesOk = new Set();
function fontesCol(col) { const u = COLS[col]?.FONTES_URL; if (!u || fontesOk.has(u)) return; fontesOk.add(u); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; document.head.append(l) }
const AREA = Object.fromEntries(AREAS.map(a => [a.id, a]));
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const KEY0 = 'pauta.v2', KEY1 = 'pauta.v1', EMK = 'pauta.email';
let EMAIL = (() => { try { return localStorage.getItem(EMK) || '' } catch { return '' } })();
const chave = () => KEY0 + ':' + EMAIL.toLowerCase();
const STATUS = [
  { id:'ideia', nome:'Ideia', chip:'IDEIA' }, { id:'roteiro', nome:'Roteiro', chip:'ROTEIRO' }, { id:'producao', nome:'Gravar / criar', chip:'EM PRODUÇÃO' },
  { id:'edicao', nome:'Em revisão', chip:'EM REVISÃO' }, { id:'agendado', nome:'Programado', chip:'PROGRAMADO' }, { id:'publicado', nome:'Publicado', chip:'PUBLICADO' }
];
const STI = Object.fromEntries(STATUS.map((s, i) => [s.id, i]));
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const CORES = ['#E0457B', '#1D5BF0', '#6D3FE0', '#E8590C', '#16A34A', '#0F766E', '#111827'];

/* ---------- ícones ---------- */
const IP = {
  home:'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z', cal:'M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18', layers:'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5',
  play:'M5 4h14v16H5z M10 9l5 3-5 3z', image:'M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M15 9h.01', board:'M3 4h5v16H3z M10 4h5v10h-5z M17 4h4v13h-4z', bulb:'M9 18h6 M9 21h6 M8 14a7 7 0 1 1 8 0l-1 2H9z',
  pen:'M14 4l6 6 M3 21l5-1L21 7l-5-5L3 15z', spark:'M12 2v5 M12 17v5 M2 12h5 M17 12h5 M5 5l3.5 3.5 M15.5 15.5L19 19 M19 5l-3.5 3.5 M8.5 15.5L5 19', chart:'M4 20V4 M4 20h17 M8 16v-4 M13 16V8 M18 16V3',
  trophy:'M8 21h8 M12 17v4 M7 4h10v5a5 5 0 0 1-10 0z M17 6h3v2a3 3 0 0 1-3 3 M7 6H4v2a3 3 0 0 0 3 3', send:'M22 2L11 13 M22 2l-7 20-4-9-9-4z', user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  palette:'M12 22a10 10 0 1 1 10-10c0 3-3 3-5 3h-2a2 2 0 0 0-1 3.7A2 2 0 0 1 12 22z M7.5 10.5h.01 M12 7h.01 M16.5 10.5h.01', cam:'M3 7h4l2-3h6l2 3h4v13H3z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  shield:'M12 2L3 6v6c0 5 9 10 9 10s9-5 9-10V6z M8 12l3 3 5-6', grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z', users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8',
  gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M4 12h2 M18 12h2 M12 4v2 M12 18v2 M6.3 6.3l1.4 1.4 M16.3 16.3l1.4 1.4 M6.3 17.7l1.4-1.4 M16.3 7.7l1.4-1.4',
  check:'M5 12l4 4L19 6', plus:'M12 4v16 M4 12h16', star:'M12 2l3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1z', copy:'M8 8h12v12H8z M16 8V4H4v12h4', close:'M6 6l12 12 M6 18L18 6',
  left:'M15 18l-6-6 6-6', right:'M9 18l6-6-6-6', search:'M21 21l-6-6 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0', flame:'M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z',
  bolt:'M13 2L4 14h7l-1 8 9-12h-7z', target:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0 M12 12h.01', flag:'M5 21V4 M5 4h11l-2 4 2 4H5', eye:'M2 12s4-8 10-8 10 8 10 8-4 8-10 8-10-8-10-8z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  download:'M12 3v12 M7 10l5 5 5-5 M3 16v5h18v-5', upload:'M12 21V9 M7 14l5-5 5 5 M3 8V3h18v5', trash:'M4 7h16 M9 7V4h6v3 M6 7l1 14h10l1-14', refresh:'M21 12a9 9 0 1 1-3-6.7L21 8 M21 3v5h-5',
  lock:'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4', menu:'M3 6h18 M3 12h18 M3 18h18', history:'M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5 M12 7v5l3 2',
  heart:'M12 21s-8-5-8-11a5 5 0 0 1 8-3 5 5 0 0 1 8 3c0 6-8 11-8 11z', tree:'M12 22v-6 M12 16l-6-6h3L5 5h4L12 2l3 3h4l-4 5h3z', bag:'M5 8h14l-1 13H6z M9 8V6a3 3 0 0 1 6 0v2', briefcase:'M3 7h18v13H3z M9 7V4h6v3 M3 12h18',
  scale:'M12 3v18 M5 21h14 M4 8h16 M6 8l-3 6a3 3 0 0 0 6 0z M18 8l-3 6a3 3 0 0 0 6 0z', doc:'M5 2h9l5 5v15H5z M14 2v6h5 M8 13h8 M8 17h8', card:'M2 6h20v13H2z M2 10h20 M6 15h4',
  coin:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15 9a3 3 0 0 0-3-1.5c-2 0-3 1-3 2s1 1.6 3 2 3 1 3 2-1 2-3 2a3 3 0 0 1-3-1.5 M12 6v1.5 M12 16.5V18', building:'M4 21V3h11v18 M15 9h5v12 M8 7h3 M8 11h3 M8 15h3',
  at:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-4 7.5', columns:'M3 21h18 M4 10h16 M12 3l9 5H3z M6 10v8 M10 10v8 M14 10v8 M18 10v8', stamp:'M9 3h6l-1 8h-4z M4 14h16v4H4z M6 21h12',
  cap:'M2 9l10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5 M22 9v6', mic:'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z M5 11a7 7 0 0 0 14 0 M12 18v3',
  chevs:'M8 9l4-4 4 4 M8 15l4 4 4-4', help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3 M12 17h.01', moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z', tom:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 3v18 M12 7h6 M12 11h8.5 M12 15h8 M12 19h4', sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 1v2 M12 21v2 M4.2 4.2l1.4 1.4 M18.4 18.4l1.4 1.4 M1 12h2 M21 12h2 M4.2 19.8l1.4-1.4 M18.4 5.6l1.4-1.4',
  logout:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9', undo:'M9 14L4 9l5-5 M4 9h11a5 5 0 0 1 0 10h-3', dup:'M9 9h11v11H9z M5 15H4V4h11v1', list:'M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01', week:'M3 5h18v16H3z M3 10h18 M9 10v11 M15 10v11', sliders:'M4 21v-7 M4 10V3 M12 21v-9 M12 8V3 M20 21v-5 M20 12V3 M1 14h6 M9 8h6 M17 16h6', arrow:'M5 12h14 M13 6l6 6-6 6'
};
const I = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IP[n] || IP.doc}"/></svg>`;

/* ---------- estado ---------- */
const uid = () => Math.random().toString(36).slice(2, 10);
const contaNova = (cor = CORES[0]) => ({ id:uid(), cor, perfil:null, posts:[], tarefas:{}, favoritas:[], metricas:[], identidade:{ paleta:'marca', fonte:'figtree' }, missoes:{}, passos:{}, nivelVisto:0, conqVistas:[], flags:{} });
// Completa uma conta vinda de backup ou de versão antiga com os campos que faltarem.
const completaConta = c => { const b = contaNova(c.cor || CORES[0]); const o = { ...b, ...c, flags:{ ...(c.flags || {}) }, identidade:{ ...b.identidade, ...(c.identidade || {}) } };
  ['posts', 'favoritas', 'metricas', 'conqVistas'].forEach(k => { if (!Array.isArray(o[k])) o[k] = [] }); ['tarefas', 'missoes', 'passos'].forEach(k => { if (!o[k] || typeof o[k] !== 'object') o[k] = {} });
  o.posts.forEach(p => { p.versoes ||= []; p.check ||= []; p.roteiro ??= ''; p.legenda ??= ''; p.notas ??= '' }); return o };
// Migração da v1 só acontece uma vez por navegador (antes, qualquer e-mail novo recebia o plano antigo).
const KEYMIG = KEY1 + ':migrado';
function carregar() {
  try { const s = JSON.parse(localStorage.getItem(chave())); if (s && s.v === 2 && s.contas?.length) { s.contas = s.contas.map(completaConta); s.rev ||= 0; return s } } catch {}
  try { if (EMAIL && !localStorage.getItem(KEYMIG)) { const o = JSON.parse(localStorage.getItem(KEY1)); if (o?.perfil) { const c = completaConta({ ...o, identidade:{ paleta:'marca', fonte:'figtree' } }); delete c.v; localStorage.setItem(KEYMIG, EMAIL || '1'); return { v:2, rev:0, contas:[c], atual:c.id, migradoV1:true } } } } catch {}
  const c = contaNova(); return { v:2, rev:0, contas:[c], atual:c.id };
}
let S = carregar(), C = S.contas.find(c => c.id === S.atual) || S.contas[0];
const revGuardada = () => { try { return JSON.parse(localStorage.getItem(chave()))?.rev || 0 } catch { return 0 } };
// Devolve true quando salvou. Se outra aba salvou antes, recarrega a versão mais nova em vez de apagar o que ela fez.
function salvar() {
  if (!EMAIL) return false;
  try {
    if (revGuardada() > (S.rev || 0)) { recarregarDeFora('Esta conta foi alterada em outra aba. Carregamos a versão mais nova; confira a sua última mudança.'); return false }
    S.rev = (S.rev || 0) + 1; localStorage.setItem(chave(), JSON.stringify(S)); return true;
  } catch (e) { S.rev = Math.max(0, (S.rev || 1) - 1); toast('O navegador está sem espaço: esta mudança não foi salva. Remova fotos em Modelos ou exporte um backup em Ajustes.', 'close', null, 7000); return false }
}
function recarregarDeFora(msg) {
  const id = C?.id; S = carregar(); C = S.contas.find(c => c.id === id) || S.contas.find(c => c.id === S.atual) || S.contas[0];
  if (vw && !C.posts.some(p => p.id === vw.id)) { vw = null; $('#modal').innerHTML = '' }
  if (!vw && !ed && !$('.wiz')) render(false); else if (vw) desenhaVw();
  if (msg) toast(msg, 'refresh', null, 6000);
}
window.addEventListener('storage', e => { if (e.key === chave() && e.newValue && EMAIL) { try { if ((JSON.parse(e.newValue).rev || 0) > (S.rev || 0)) recarregarDeFora('Atualizado com as mudanças feitas em outra aba.') } catch {} } });
let rota = 'inicio', toastT = null, toastAcao = null;
// Bonequinho do Líbero: só na interface (nunca nas artes nem nos PNGs). Existe só na versão com fotos (window.BONECO).
const boneco = (pose, cls = '') => { const src = window.BONECO?.[pose]; return src ? `<img class="bnc ${cls}" src="${src}" alt="" aria-hidden="true" draggable="false">` : '' };
const TOAST_BNC = { close:'errado', flag:'atencao', check:'certo', bolt:'certo', target:'certo', chart:'certo', trophy:'certo', spark:'certo' };
// toast(texto, ícone, ação opcional { rot, fn }, duração)
function toast(t, ic = 'check', acao = null, ms) {
  const el = $('#toast'); toastAcao = acao?.fn || null;
  const bp = TOAST_BNC[ic], bn = bp ? boneco(bp, 'mini') : '';
  el.innerHTML = `${bn || I(ic)}<span>${E(t)}</span>${acao ? `<button type="button" data-toastacao>${E(acao.rot)}</button>` : ''}`;
  el.classList.remove('on'); void el.offsetWidth;
  el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => { el.classList.remove('on'); toastAcao = null }, ms || (acao ? 6000 : 3200));
}
async function copiar(t, ok = 'Copiado.') { try { await navigator.clipboard.writeText(t); toast(ok, 'copy') } catch { toast('Não foi possível copiar. Selecione o texto e copie.', 'close') } }
const lum = h => { const x = String(h || '#000').replace('#', ''), n = parseInt(x.length === 3 ? x.replace(/./g, m => m + m) : x.slice(0, 6), 16) || 0, [r, g, b] = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * r + .7152 * g + .0722 * b };
function aplicaCor(cor = C?.cor || CORES[0]) { const r = document.documentElement.style; r.setProperty('--brand', cor); r.setProperty('--on-brand', lum(cor) > .42 ? '#141414' : '#FFFFFF') }

/* ---------- datas ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dataDe = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) };
const somaDias = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x };
const segunda = d => { const x = new Date(d); const w = (x.getDay() + 6) % 7; x.setDate(x.getDate() - w); x.setHours(0, 0, 0, 0); return x };
const hoje = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d };
const fmt = (s, o = { day:'2-digit', month:'short' }) => new Intl.DateTimeFormat('pt-BR', o).format(typeof s === 'string' ? dataDe(s) : s).replace(/\./g, '');
const fmt2 = d => fmt(d, { day:'2-digit', month:'long' });
const cap1 = t => t ? t[0].toUpperCase() + t.slice(1) : t;
const fmtD = s => cap1(fmt(s, { weekday:'short', day:'2-digit', month:'short' }));
const num = n => Number(n || 0).toLocaleString('pt-BR');
const semanaDe = d => Math.max(0, Math.floor((dataDe(d) - segunda(dataDe(C.perfil.inicio))) / 864e5 / 7));
const semanaAtual = () => C.perfil ? Math.max(0, Math.min(25, Math.floor((hoje() - segunda(dataDe(C.perfil.inicio))) / 864e5 / 7))) : 0;

/* ---------- ideias ---------- */
const fillV = (s, a, x) => s.replace(/\{t\}/g, x.t).replace(/\{a\}/g, a.nome).replace(/\{q\}/g, x.q.replace(/\?$/, '') + '?');
function ideia(id) {
  if (id.startsWith('v:')) { const [, i, ar, ti] = id.split(':'), v = TD.VIRAIS[+i], a = AREA[ar] || AREA[C.perfil?.principal] || AREAS[0], x = a.temas[+ti || 0] || a.temas[0];
    return { id, titulo:fillV(v.titulo, a, x), formato:v.f, pilar:v.p, area:a.id, viral:v, ...x, gancho:fillV(v.titulo, a, x) } }
  if (id.startsWith('va:')) { const [, ar, i] = id.split(':'), a = AREA[ar], z = TD.AREA_VIRAIS[ar][+i];
    return { id, titulo:z[0], formato:z[1], pilar:z[2], area:ar, t:z[0].toLowerCase(), q:'', m:'', gancho:z[0] } }
  if (id.startsWith('g:')) { const g = P.IDEIAS_GERAIS[+id.slice(2)], a = AREA[C.perfil?.principal] || AREAS[0];
    return { id, titulo:g.t.replace('{area}', a.nome.toLowerCase()), formato:g.f, pilar:g.p, area:a.id, geral:true, t:a.nome.toLowerCase(), q:'', m:'' } }
  if (id.startsWith('d:')) { const [, i, ar] = id.split(':'), d = P.DATAS[+i], a = AREA[ar] || AREA[C.perfil?.principal] || AREAS[0];
    return { id, titulo:`${d.t}: o que você precisa saber`, formato:'carrossel', pilar:'educar', area:a.id, data:true, t:d.t.toLowerCase(), q:'', m:'' } }
  const [ar, ti, mi] = id.split(':'), a = AREA[ar], x = a.temas[+ti], mo = P.MODELOS_IDEIA.find(m => m.id === mi);
  return { id, titulo:mo.titulo(x), gancho:mo.gancho(x), formato:mo.formato, pilar:mo.pilar, area:ar, modelo:mi, ...x };
}
function todasIdeias(areas) {
  const out = [];
  areas.forEach(ar => (TD.AREA_VIRAIS[ar] || []).forEach((_, i) => out.push(`va:${ar}:${i}`)));
  areas.forEach(ar => AREA[ar].temas.forEach((x, ti) => P.MODELOS_IDEIA.forEach(mo => out.push(`${ar}:${ti}:${mo.id}`))));
  P.IDEIAS_GERAIS.forEach((g, i) => out.push('g:' + i));
  return out;
}

/* ---------- gerador do plano ---------- */
const DIAS_FREQ = { 2:[2, 4], 3:[1, 3, 5], 4:[1, 2, 4, 5], 5:[1, 2, 3, 4, 5] };
const novoPost = o => ({ id:'p' + uid(), status:'ideia', roteiro:'', legenda:'', notas:'', check:[], versoes:[], num:null, ...o });
function gerarPlano(pf, manter = []) {
  const ini = segunda(dataDe(pf.inicio)), areas = pf.areas, posts = [];
  const filas = Object.fromEntries(['carrossel', 'reels', 'post', 'stories', 'live', 'youtube'].map(f => [f, []]));
  const ordemAreas = areas.length > 1 ? [pf.principal, ...areas.filter(a => a !== pf.principal), pf.principal] : areas;
  const maxT = Math.max(...areas.map(a => AREA[a].temas.length));
  for (let ti = 0; ti < maxT; ti++) ordemAreas.forEach(ar => { if (!AREA[ar].temas[ti]) return;
    P.MODELOS_IDEIA.forEach(mo => { const k = `${ar}:${ti}:${mo.id}`; if (!filas[mo.formato].includes(k)) filas[mo.formato].push(k) }) });
  for (const f in filas) { const porModelo = {}; filas[f].forEach(k => { const m = k.split(':')[2]; (porModelo[m] ||= []).push(k) });
    const ms = Object.values(porModelo), r = []; for (let i = 0; r.length < filas[f].length; i++) ms.forEach(l => l[i] && r.push(l[i])); filas[f] = r }
  const usados = new Set(manter.map(p => p.ideia));
  const pega = f => { const fila = filas[f] || filas.carrossel; let k; while ((k = fila.shift()) && usados.has(k)); if (!k) k = filas.carrossel.shift() || `g:${(posts.length % (P.IDEIAS_GERAIS.length - 1)) + 1}`; usados.add(k); return k };
  const gerais = P.IDEIAS_GERAIS.map((g, i) => i).filter(i => i > 0); let gi = 0, nPost = 0, liveFeita = false, apres = manter.some(p => p.ideia === 'g:0');
  // Segunda primeiro (domingo por último) e nenhuma peça nova em data que já passou.
  const dias = (pf.dias && pf.dias.length ? pf.dias : DIAS_FREQ[pf.freq] || DIAS_FREQ[3]).slice().sort((x, y) => (x + 6) % 7 - (y + 6) % 7), hj = iso(hoje());
  for (let w = 0; w < 26; w++) {
    const sem = P.SEMANAS[w], fase = P.FASES[sem.f - 1], seg = somaDias(ini, w * 7);
    dias.forEach((dw, k) => {
      const data = iso(somaDias(seg, (dw + 6) % 7));
      if (data < hj || manter.some(p => p.data === data)) return;
      let fmt = fase.mix[(k + w) % fase.mix.length], id;
      if (fmt === 'live') { if (liveFeita || sem.f !== 5) fmt = 'carrossel'; else liveFeita = true }
      if (!apres) { id = 'g:0'; fmt = null; apres = true }
      else if (fmt === 'post' && (nPost++ % 2)) { id = 'g:' + gerais[gi++ % gerais.length]; fmt = null }
      else if (k === dias.length - 1 && w % 3 === 1 && sem.f !== 4) { id = 'g:' + gerais[gi++ % gerais.length]; fmt = null }
      else id = pega(fmt);
      const dt = P.DATAS.findIndex(d => [new Date(seg.getFullYear(), d.m - 1, d.d), new Date(seg.getFullYear() + 1, d.m - 1, d.d)].some(x => x >= seg && x < somaDias(seg, 7)) && (!d.areas.length || d.areas.some(a => areas.includes(a))));
      if (dt >= 0 && k === 0 && w > 0) { const d = P.DATAS[dt]; id = `d:${dt}:${d.areas.find(a => areas.includes(a)) || pf.principal}` }
      const ide = ideia(id); let formato = fmt || ide.formato;
      if (id.startsWith('d:')) formato = 'carrossel';
      if (formato === 'reels' && pf.video === 'nao') formato = 'reels-texto';
      if (formato === 'reels' && pf.video === 'asvezes' && (w + k) % 2) formato = 'reels-texto';
      if (formato === 'live' && pf.video === 'nao') formato = 'carrossel';
      posts.push(novoPost({ data, semana:w, formato, pilar:ide.pilar, area:ide.area, ideia:id, titulo:ide.titulo }));
    });
  }
  return [...manter, ...posts].sort((a, b) => a.data.localeCompare(b.data));
}

/* ---------- roteiros ---------- */
const CTA = (a, i = 0) => P.CTAS[i % P.CTAS.length].replace('{area}', a.nome.toLowerCase()).replace('{palavra}', (a.destaques[0] || 'GUIA').toUpperCase());
function roteiro(post) {
  const x = ideia(post.ideia), a = AREA[post.area] || AREAS[0], t = x.t || x.titulo, f = post.formato, mod = x.modelo, gancho = (x.gancho || x.titulo).replace(/^[“"]|[”"]$/g, '').replace(/^(.+)[”"](\s+Será\?)$/, '$1$2');
  if (x.viral) { const F = P.FORMATOS[f] || P.FORMATOS.carrossel, ex = x.viral.est.replace(/\[situação\]|\[procedimento\]|\[processo\]/g, t);
    return `${F.nome.toUpperCase()} · ${F.dur}\nFORMATO VIRAL · ${x.viral.nome}\n\nTEMA\n${x.titulo}\n\n${ex}\n\nPOR QUE FUNCIONA\n• ${x.viral.porque}\n• Sinal que este formato puxa: ${x.viral.sinal.toLowerCase()}.\n\nCUIDADO\n• Regra geral e caso fictício; nada de promessa de resultado.` }
  if (post.ideia === 'g:0') { const pf = C.perfil || {}, car = f === 'carrossel';
    return `${car ? 'CARROSSEL · 6 slides' : 'POST ÚNICO + LEGENDA'}\n\nSLIDE 1 · CAPA\nPrazer, ${pf.nome || '[seu nome]'}\n${pf.areas ? pf.areas.map(z => AREA[z].nome).join(', ') : '[suas áreas]'} em ${pf.cidade || '[cidade]'}\n\n${car ? 'SLIDE 2 · QUEM SOU\n' : ''}[Formação, tempo de advocacia e número da OAB]\n\n${car ? 'SLIDE 3 · COM O QUE TRABALHO\n' : ''}[As áreas e os assuntos que você mais atende, em linguagem simples]\n\n${car ? 'SLIDE 4 · PARA QUEM FALO\n' : ''}[Quem vai se beneficiar do perfil]\n\n${car ? 'SLIDE 5 · O QUE VOCÊ VAI ENCONTRAR AQUI\n' : ''}[As séries e os temas: dúvidas, mitos, passo a passo]\n\n${car ? 'SLIDE 6 · CONVITE\n' : ''}Siga para acompanhar e comente de onde você é.\n\nDEPOIS DE PUBLICAR\n• Fixe este post no topo do perfil.\n• Repita a apresentação nos stories e salve no destaque “Sobre mim”.` }
  if (f === 'carrossel') {
    let miolo;
    if (mod === 'passo') miolo = `SLIDE 2 · QUANDO ISSO ACONTECE\n[Quem passa por ${t} e por que precisa saber o caminho]\n\nSLIDE 3 · PASSO 1\n[Primeira ação] — [documento ou lugar]\n\nSLIDE 4 · PASSO 2\n[Segunda ação] — [prazo, se houver]\n\nSLIDE 5 · PASSO 3\n[Terceira ação] — [o que pode dar errado]\n\nSLIDE 6 · PASSO 4\n[Última ação e resultado esperado]\n\nSLIDE 7 · DOCUMENTOS\n[Lista curta dos documentos mais importantes]`;
    else if (mod === 'erros') miolo = `SLIDE 2 · POR QUE ISSO IMPORTA\n[O prejuízo de errar em ${t}]\n\nSLIDE 3 · ERRO 1\n[O erro] → Faça assim: [o certo]\n\nSLIDE 4 · ERRO 2\n[O erro] → Faça assim: [o certo]\n\nSLIDE 5 · ERRO 3\n[O erro] → Faça assim: [o certo]\n\nSLIDE 6 · BÔNUS\n[Uma dica prática que quase ninguém conhece]\n\nSLIDE 7 · O QUE DIZ A LEI\n[Artigo e lei, em linguagem simples]`;
    else if (mod === 'pergunta') miolo = `SLIDE 2 · A DÚVIDA\n“${x.q}”\n[Por que essa dúvida é tão comum]\n\nSLIDE 3 · A RESPOSTA CURTA\n[Responda em uma frase direta]\n\nSLIDE 4 · O QUE DIZ A LEI\n[Artigo, lei ou súmula, explicado]\n\nSLIDE 5 · NA PRÁTICA\n[Exemplo fictício: “Maria, 34 anos…”]\n\nSLIDE 6 · ATENÇÃO\n[Exceção ou cuidado importante]\n\nSLIDE 7 · RESUMO\n[3 linhas para salvar]`;
    else miolo = `SLIDE 2 · CONTEXTO\n[Por que esse assunto importa para quem segue]\n\nSLIDE 3 · PONTO 1\n[Ideia principal]\n\nSLIDE 4 · PONTO 2\n[Segunda ideia]\n\nSLIDE 5 · PONTO 3\n[Terceira ideia]\n\nSLIDE 6 · EXEMPLO\n[Situação fictícia ou fonte]\n\nSLIDE 7 · RESUMO\n[3 linhas para salvar]`;
    return `CARROSSEL · ${P.FORMATOS.carrossel.dur}\n\nSLIDE 1 · CAPA\n${x.titulo}\n[uma frase curta que gere curiosidade]\n\n${miolo}\n\nSLIDE 8 · CONVITE\n${CTA(a, 0)}\n${CTA(a, 1)}\n\nDESIGN\n• Uma ideia por slide, no máximo 40 palavras.\n• Título dos slides sempre na mesma posição.\n• Destaque uma palavra por slide com a cor de acento.\n• Foto sua ou elemento ligado ao tema na capa, com “arrasta →”.`;
  }
  if (f === 'reels' || f === 'reels-texto') {
    let conteudo;
    if (mod === 'mito') conteudo = `“Não é bem assim.” [A regra correta em 2 ou 3 frases, com a lei.]\n[Na prática, o que isso muda para quem assiste]`;
    else if (mod === 'caso') conteudo = `“Imagine: [personagem fictício] passou por ${t}.”\n“O que a lei diz: [regra].”\n“O que fazer: 1. [ação] 2. [ação] 3. [ação].”`;
    else conteudo = `“Primeiro: [ponto 1].”\n“Segundo: [ponto 2].”\n“Terceiro: [ponto 3].”`;
    if (f === 'reels-texto') return `REELS SEM ROSTO · 15 a 30 s · 1080×1920\n\nTELA 1 · GANCHO (0–3 s)\n${gancho}\n\nTELA 2 · CONTEXTO (3–8 s)\n[Contexto em uma frase]\n\nTELA 3 · CONTEÚDO (8–22 s)\n${conteudo.replace(/“|”/g, '')}\n\nTELA 4 · FECHAMENTO\n${CTA(a, 1)}\n\nEDIÇÃO\n• Texto grande no meio da tela, no máximo 12 palavras por tela.\n• Troca de tela a cada 3 a 4 segundos, imagem de fundo: [mãos escrevendo, mesa, cidade].\n• Música baixa e sem letra.\n• Nada nos 250 px de cima e nos 420 px de baixo.`;
    return `REELS · 30 a 45 s · 1080×1920\n\nCENA 1 · GANCHO (0–3 s)\n“${gancho}”\n[texto na tela: o gancho em letras grandes]\n\nCENA 2 · CONTEXTO (3–10 s)\n[Com quem isso acontece e por que importa]\n\nCENA 3 · CONTEÚDO (10–35 s)\n${conteudo}\n\nCENA 4 · FECHAMENTO (35–45 s)\n“${CTA(a, 0)}”\n\nEDIÇÃO\n• Corte as pausas: um corte a cada 2 a 4 s.\n• Legenda em 2 linhas, palavra-chave em destaque.\n• Zoom de 110% na frase mais importante.\n• Imagens de apoio: [mãos escrevendo, cidade, mesa].\n\nGRAVAÇÃO\n• Luz de frente, celular na altura dos olhos, microfone de lapela.\n• Grave 2 versões do gancho.`;
  }
  if (f === 'stories') return `STORIES · 5 telas\n\nTELA 1 · PERGUNTA\nVocê sabe o que fazer em caso de ${t}?\n[enquete Sim / Não]\n\nTELA 2 · CONTEXTO\n[Uma frase sobre por que isso importa]\n\nTELA 3 · CAIXA DE PERGUNTAS\nMe pergunte sobre ${t}\n\nTELA 4 · RESPOSTAS (no dia seguinte)\n[Responda 3 perguntas em vídeos curtos, sem mostrar quem perguntou]\n\nTELA 5 · CONVITE\nO conteúdo completo está no feed\n[figurinha de link ou menção]\n\nCUIDADO\n• Responda a regra geral, nunca o caso concreto de quem perguntou.`;
  if (f === 'post') return `POST ÚNICO · 1080×1350\n\nSLIDE 1 · FRASE PRINCIPAL\n${x.titulo}\n[apoio: complete a ideia em até 25 palavras]\n\nNA LEGENDA\n[Explique em 3 parágrafos curtos e termine com: ${CTA(a, 2)}]\n\nVISUAL\n• Foto sua em ambiente de trabalho ou fundo liso com a frase grande.`;
  if (f === 'live') return `LIVE · 30 a 40 min\n\nBLOCO 1 · ABERTURA (0–3 min)\n${x.titulo}\n[Apresente-se e peça para quem chegar comentar a cidade]\n\nBLOCO 2 · CONTEÚDO (3–15 min)\n1. [ponto]\n2. [ponto]\n3. [ponto]\n\nBLOCO 3 · PERGUNTAS (15–30 min)\n“Cada caso tem detalhes; aqui eu explico a regra.”\n\nBLOCO 4 · ENCERRAMENTO (30–35 min)\n[Resumo em 3 frases + próximo conteúdo da semana]\n\nANTES E DEPOIS\n• Divulgue 3 dias antes e no dia (contagem regressiva).\n• Salve a live e corte 3 trechos para reels.`;
  return `VÍDEO LONGO · 6 a 12 min · 16:9\n\nPARTE 1 · GANCHO (0:00)\n${gancho}\n\nPARTE 2 · O QUE VOCÊ VAI APRENDER (0:20)\n[3 tópicos]\n\nPARTE 3 · CONTEÚDO (1:00)\n[conteúdo em 3 blocos]\n\nPARTE 4 · EXEMPLO FICTÍCIO (7:00)\n[conteúdo]\n\nPARTE 5 · RESUMO E CONVITE (9:30)\n${CTA(a, 3)}\n\nMINIATURA\n• Rosto + 3 a 4 palavras grandes · 1280×720.`;
}
function legenda(post) {
  const x = ideia(post.ideia), a = AREA[post.area] || AREAS[0], cidade = (C.perfil?.cidade || '').split('/')[0].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
  const tags = [...a.tags.slice(0, 3), '#advocacia', cidade ? '#' + cidade : ''].filter(Boolean).join(' ');
  return `${x.gancho || x.titulo}\n\n[Explique em 2 ou 3 parágrafos curtos, uma ideia por parágrafo.]\n\n[Se citar lei, coloque o artigo: “art. ___ da Lei ___”.]\n\n📌 ${CTA(a, 0)}\n\n${tags}`;
}
const checagem = txt => P.ETICA_REGRAS.filter(r => r.re.test(txt || ''));
// Transforma o roteiro em telas para a prévia (SLIDE, TELA, CENA, BLOCO, PARTE).
function telas(p) {
  const txt = p.roteiro || roteiro(p), blocos = txt.split(/\n\s*\n/), out = [], notas = [];
  blocos.forEach(b => { const [h, ...r] = b.split('\n'); const m = h.match(/^(SLIDE|TELA|TELAS|CENA|BLOCO|PARTE)\s*\d*[^·]*·\s*(.+)$/i);
    if (m) out.push({ rot:m[2].trim(), linhas:r.filter(Boolean) }); else if (/^(DESIGN|EDIÇÃO|GRAVAÇÃO|CUIDADO|NA LEGENDA|VISUAL|ANTES|DEPOIS|MINIATURA)/.test(h)) notas.push({ h, r }) });
  if (!out.length) out.push({ rot:'CAPA', linhas:[p.titulo] });
  return { out, notas };
}

/* ---------- gamificação ---------- */
const NIVEIS = [[0, 'Iniciante'], [150, 'Primeiros passos'], [400, 'Constante'], [800, 'Produtor'], [1400, 'Autoridade em formação'], [2200, 'Autoridade'], [3200, 'Referência local'], [4500, 'Referência'], [6000, 'Mestre da pauta'], [8000, 'Lenda']];
const PTS = { ideia:0, roteiro:10, producao:20, edicao:30, agendado:40, publicado:60 };
const semanaOk = w => { const l = C.posts.filter(p => p.semana === w); return l.length && l.every(p => p.status === 'publicado') };
function semanasCompletas() { let n = 0; for (let w = 0; w < 26; w++) if (semanaOk(w)) n++; return n }
function sequencia() { let s = 0, w = semanaAtual(); if (semanaOk(w)) s++; for (let i = w - 1; i >= 0; i--) { if (semanaOk(i)) s++; else break } return s }
function xp() {
  const pos = C.posts.reduce((a, p) => a + PTS[p.status], 0), tar = Object.values(C.tarefas).filter(Boolean).length * 15;
  const met = C.metricas.length * 30, sem = semanasCompletas() * 50, mis = Object.values(C.missoes).reduce((a, l) => a + l.length * 10, 0);
  const pas = [true, C.flags.identidade, C.flags.bio, C.posts.some(p => STI[p.status] >= 1), C.metricas.length > 0].filter(Boolean).length * 25;
  return pos + tar + met + sem + mis + pas;
}
function nivel(x = xp()) { let i = 0; NIVEIS.forEach((n, k) => { if (x >= n[0]) i = k }); const atual = NIVEIS[i], prox = NIVEIS[i + 1];
  return { n:i + 1, nome:atual[1], de:atual[0], ate:prox ? prox[0] : atual[0], pct:prox ? (x - atual[0]) / (prox[0] - atual[0]) : 1, prox:prox?.[1] } }
const pubF = f => C.posts.filter(p => p.status === 'publicado' && (f === 'reels' ? p.formato.startsWith('reels') : p.formato === f)).length;
const CONQ = [
  { id:'plano', ic:'flag', t:'Plano no ar', d:'Criou o plano de 6 meses.', ok:() => !!C.perfil },
  { id:'identidade', ic:'palette', t:'Cara própria', d:'Escolheu a identidade visual.', ok:() => !!C.flags.identidade },
  { id:'roteiro1', ic:'pen', t:'Primeiro roteiro', d:'Levou uma peça para a etapa Roteiro.', ok:() => C.posts.some(p => STI[p.status] >= 1) },
  { id:'pub1', ic:'send', t:'Primeira publicação', d:'Publicou a primeira peça.', ok:() => C.posts.some(p => p.status === 'publicado') },
  { id:'semana', ic:'check', t:'Semana fechada', d:'Publicou todas as peças de uma semana.', ok:() => semanasCompletas() >= 1 },
  { id:'seq3', ic:'flame', t:'Em chamas', d:'3 semanas seguidas completas.', ok:() => sequencia() >= 3 },
  { id:'reels1', ic:'play', t:'Diante da câmera', d:'Publicou o primeiro reels.', ok:() => pubF('reels') >= 1 },
  { id:'car5', ic:'layers', t:'Carrosséis em série', d:'5 carrosséis publicados.', ok:() => pubF('carrossel') >= 5 },
  { id:'rot10', ic:'doc', t:'Roteirista', d:'10 peças com roteiro em andamento.', ok:() => C.posts.filter(p => STI[p.status] >= 1).length >= 10 },
  { id:'tar20', ic:'target', t:'Mão na massa', d:'20 tarefas do cronograma concluídas.', ok:() => Object.values(C.tarefas).filter(Boolean).length >= 20 },
  { id:'met4', ic:'chart', t:'De olho nos números', d:'4 semanas de métricas registradas.', ok:() => C.metricas.length >= 4 },
  { id:'etica', ic:'shield', t:'Ética em dia', d:'Usou o verificador de ética.', ok:() => !!C.flags.etica },
  { id:'fav10', ic:'star', t:'Curadoria', d:'10 ideias favoritas.', ok:() => C.favoritas.length >= 10 },
  { id:'live', ic:'mic', t:'Ao vivo', d:'Publicou a primeira live.', ok:() => pubF('live') >= 1 },
  { id:'mes1', ic:'trophy', t:'Fundação completa', d:'Publicou tudo do mês 1.', ok:() => { const l = C.posts.filter(p => p.semana < 4); return l.length > 0 && l.every(p => p.status === 'publicado') } },
  { id:'meio', ic:'bolt', t:'Metade do caminho', d:'Metade do plano publicada.', ok:() => C.posts.length > 0 && C.posts.filter(p => p.status === 'publicado').length >= C.posts.length / 2 },
  { id:'fim', ic:'trophy', t:'Seis meses', d:'Plano inteiro publicado.', ok:() => C.posts.length > 0 && C.posts.every(p => p.status === 'publicado') }
];
function verificaGanhos() {
  if (!C.perfil) return;
  const nv = nivel(); let mudou = false; if (nv.n > (C.nivelVisto || 0)) { if (C.nivelVisto) { confete(); festa('aprovado', `Nível ${nv.n}: ${nv.nome}`, 'Você subiu de nível.') || toast(`Subiu para o nível ${nv.n}: ${nv.nome}!`, 'trophy') } C.nivelVisto = nv.n; mudou = true }
  const novas = CONQ.filter(c => c.ok() && !C.conqVistas.includes(c.id));
  if (novas.length) { if (C.conqVistas.length) { confete(); festa('podio', novas[0].t, 'Conquista desbloqueada.') || toast(`Conquista desbloqueada: ${novas[0].t}`, 'trophy') } C.conqVistas.push(...novas.map(c => c.id)); mudou = true }
  if (mudou) salvar();
}
function missoesHoje() {
  const d = iso(hoje()), feitas = C.missoes[d] || [], w = semanaAtual(), out = [];
  const prox = C.posts.find(p => p.status !== 'publicado' && dataDe(p.data) >= hoje()) || C.posts.find(p => p.status !== 'publicado');
  if (prox) out.push({ k:'peca', t:STI[prox.status] < 1 ? `Escreva o roteiro de “${prox.titulo}”` : `Avance “${prox.titulo}” para ${STATUS[Math.min(5, STI[prox.status] + 1)].nome}`, xp:10, post:prox.id });
  const dw = new Date().getDay(), st = P.STORIES_SEMANA[(dw + 6) % 7];
  out.push({ k:'stories', t:`Stories de hoje: ${st.ideia}`, xp:10 });
  const tf = P.SEMANAS[w].tarefas.findIndex((_, i) => !C.tarefas[`${w}.${i}`]);
  if (tf >= 0) out.push({ k:'tarefa', t:P.SEMANAS[w].tarefas[tf], xp:10, tarefa:`${w}.${tf}` });
  else out.push({ k:'ideia', t:'Favorite 3 ideias novas no Banco de ideias', xp:10 });
  if (dw === 5 || dw === 6 || dw === 0) out.push({ k:'metricas', t:'Registre as métricas da semana em Analytics', xp:10 });
  return out.map(m => ({ ...m, feita:feitas.includes(m.k) }));
}

/* ---------- comemoração com o bonequinho (some sozinha) ---------- */
function festa(pose, t, d) {
  const b = boneco(pose, ''); if (!b) return false;
  $('.festa')?.remove(); const el = document.createElement('div'); el.className = 'festa'; el.setAttribute('role', 'status');
  el.innerHTML = `${b}<strong>${E(t)}</strong><span>${E(d)}</span>`; document.body.appendChild(el); setTimeout(() => el.remove(), 3500); return true;
}
/* ---------- confete ---------- */
function confete() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'); cv.className = 'confete'; cv.width = innerWidth; cv.height = innerHeight; document.body.appendChild(cv);
  const x = cv.getContext('2d'), cores = [getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#1D5BF0', '#FFC53D', '#2BD47E', '#FF5C8A', '#FFFFFF'];
  const ps = Array.from({ length:140 }, () => ({ x:innerWidth / 2, y:innerHeight / 3, vx:(Math.random() - .5) * 16, vy:Math.random() * -14 - 4, r:Math.random() * 6 + 4, c:cores[Math.floor(Math.random() * cores.length)], a:Math.random() * 6 }));
  let t = 0; (function f() { x.clearRect(0, 0, cv.width, cv.height); ps.forEach(p => { p.vy += .45; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore() });
    if (++t < 110) requestAnimationFrame(f); else cv.remove() })();
}

/* ---------- capas (prévia visual das peças) ---------- */
const PAL_MARCA = () => ({ cores:['#FFFFFF', '#17171A', C.cor, '#F4F3EF'] });
function paleta() { const id = C.identidade.paleta; return id === 'marca' ? PAL_MARCA() : (P.PALETAS.find(p => p.id === id) || PAL_MARCA()) }
function fonteT() { const f = P.FONTES.find(f => f.id === C.identidade.fonte); return f ? f.titulo + ", var(--f-disp)" : 'var(--f-disp)' }
const hashN = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const clone = o => JSON.parse(JSON.stringify(o));
function destaca(t) { const w = String(t).replace(/[“”"]/g, '').split(' '); if (w.length < 3) return E(t); const k = w.length > 6 ? 2 : 1;
  return E(w.slice(0, -k).join(' ')) + ' <mark>' + E(w.slice(-k).join(' ')) + '</mark>' }
/* ---------- arte do estilo escolhido nas peças ---------- */
// Divide o título em duas vozes: antes dos dois-pontos, ou ~40% finais das palavras (no máximo 3).
function partesTit(t) { t = String(t || '').replace(/[*_]/g, ''); const c = t.indexOf(':'); if (c > 3 && c < t.length - 3) return [t.slice(0, c).trim(), t.slice(c + 1).trim()];
  const w = t.split(' '); const k = Math.max(1, Math.min(3, Math.ceil(w.length * .4))); return [w.slice(0, -k).join(' ') || t, w.slice(-k).join(' ')] }
function capaSerie(s0, p) {
  const [a, b] = partesTit(p.titulo), ar = AREA[p.area]?.nome || '', pi = P.PILARES[p.pilar]?.nome || '', v = s0.v; s0.area = ar;
  if (v === 'foto') Object.assign(s0, { pill:a, titulo:b, nota:ar });
  else if (v === 'manchete') Object.assign(s0, { tag:ar, titulo:`${a}\n*${b}*`, pill:pi });
  else if (v === 'cartaz') Object.assign(s0, { sobre:a, titulo:`*${b}*`, linha:ar, creditos:`Um conteúdo de ${C.perfil?.nome || ''} sobre ${ar.toLowerCase()}.`, selo:'Salve para assistir de novo.' });
  else if (v === 'nativa') Object.assign(s0, { titulo:`${a}\n*${b}*`, caixa:'Arrasta para entender…' });
  else if (v === 'zine') Object.assign(s0, { tag1:ar, tag2:pi, titulo:a, baixo:`*${b}*` });
  else if (v === 'janela') Object.assign(s0, { lead:ar, titulo:`${a} *${b}*` });
  else if (v === 'caderno') Object.assign(s0, { titulo:`${a}\n*${b}*`, nota:pi, rodape:ar });
  else if (v === 'papel') Object.assign(s0, { titulo:a, script:b, assin:ar });
  else if (v === 'pop') Object.assign(s0, { titulo:`${a}\n*${b}*`, baixo:ar });
  else if (v === 'data') Object.assign(s0, { antes:a, titulo:b, depois:ar });
  else Object.assign(s0, { titulo:`${a} *${b}*` });
  return s0;
}
const horaDe = id => { const h = hashN(id); return `${String(7 + h % 12).padStart(2, '0')}:${String((h >>> 4) % 60).padStart(2, '0')}` };
const principal = t => t.linhas.find(x => !/^\[.*\]$/.test(x)) || t.linhas[0] || t.rot || '';
const limpa = l => (l || '').replace(/^“|”$/g, '').replace(/^\[|\]$/g, '');
const itensDe = T => T.map(t => { const pr = principal(t); return { t:limpa(pr), d:t.linhas.filter(x => x !== pr).map(limpa).join(' ') } });
const fimDe = u => ({ titulo:limpa(u.linhas[0] || u.rot), sub:limpa(u.linhas.slice(1).join(' ')) });
const tplDe = (col, grupo) => (COLS[col].TPL.find(t => t.grupo === grupo) || COLS[col].TPL.find(t => t.grupo === 'carrossel') || COLS[col].TPL[0]).id;
// Variação automática: cada peça escolhe o estilo (alterna entre os até 2 da pessoa), a composição da capa e a paleta de forma
// determinística, pela posição entre as peças do mesmo formato (data, depois id), para que vizinhas não se repitam e o feed pareça
// planejado. Lista e passo a passo puxam a capa com número; mito/pergunta, a capa de pergunta. p.arte = { v, paleta } tem prioridade.
const SEQ_V = { feed:['nativa', 'tipo', 'foto', 'invertida', 'nativa', 'recorte', 'citacao', 'split', 'nativa', 'manchete', 'moldura', 'pergunta'], classica:['nativa', 'tipo', 'invertida', 'moldura', 'nativa', 'manchete', 'citacao', 'pergunta'],
  vert:['nativa', 'foto', 'tipo', 'invertida', 'moldura', 'citacao'], vertcl:['nativa', 'tipo', 'invertida', 'moldura', 'citacao', 'pergunta'], ed:['manchete', 'janela', 'zine', 'cartaz', 'caderno', 'foto', 'pop', 'papel', 'nativa', 'data'] };
const SEQ_PAL = ['', '', 'tom', '', '', 'noite'];
const DICA_COL = { editorial:{ tipo:null, pergunta:'pop', foto:'foto', manchete:'manchete' }, classica:{ foto:'citacao' } };
const vertDe = p => p.formato.startsWith('reels') || p.formato === 'stories';
let planoC = { k:'', m:null };
function dicaV(p) { const t = String(p.titulo || '').replace(/[*_]/g, '');
  if (/^\s*\d{1,3}(?=\D|$)/.test(t)) return 'tipo'; if (/\bmitos?\b|\bverdade\b|\bpode ou não\b/i.test(t) || p.pilar === 'desmistificar') return 'pergunta';
  if (p.pilar === 'conexao') return 'foto'; if (p.pilar === 'autoridade') return 'manchete'; return null }
function listaVar(e, vert) {
  if (capasX(e.col, e.i)) { const L = ordemCapas(capasX(e.col, e.i)), pr = capaPadraoX(e.col, e.i); return [pr, ...L.filter(x => x !== pr)] }
  if (e.col === 'editorial') { if (vert) return ['nativa', ...VAR_ST_ED]; const pr = COLS.editorial.PACKS[e.serie || 'ea2']?.s?.[0]?.v || 'manchete'; return [pr, ...SEQ_V.ed.filter(x => x !== pr)] }
  return e.col === 'classica' ? (vert ? SEQ_V.vertcl : SEQ_V.classica) : (vert ? SEQ_V.vert : SEQ_V.feed);
}
// Plano de todas as peças de uma vez (por formato, em ordem de data): a peça não repete a composição da vizinha nem a da última do mesmo estilo.
// Capas do Editorial desenhadas para um destaque curto (uma ou duas palavras ao lado da foto): só entram no automático quando o fim do título é curto.
const CAPA_CURTA = ['foto', 'manchete', 'zine', 'pop', 'data', 'papel'];
function curtas(L, e, p) { if (e.col !== 'editorial' || (partesTit(p.titulo)[1] || '').length <= 14) return L; const L2 = L.filter(x => !CAPA_CURTA.includes(x)); return L2.length ? L2 : L }
function planoArte() {
  const est = C.perfil?.estilos || [], k = est.join(',') + '#' + C.posts.map(x => x.id + x.data + x.formato + x.pilar + (x.arte ? JSON.stringify(x.arte) : '') + x.titulo.slice(0, 12)).join('|');
  if (planoC.k === k) return planoC.m;
  const es = est.map(achaEst).filter(Boolean), m = {}, g = {};
  if (es.length) [...C.posts].sort((a, b) => a.data < b.data ? -1 : a.data > b.data ? 1 : a.id < b.id ? -1 : 1).forEach(p => (g[p.formato] ||= []).push(p));
  Object.values(g).forEach(l => { const ult = {}; let viz = null;
    l.forEach((p, i) => { const e = es[i % es.length], vi = Math.floor(i / es.length), vert = vertDe(p), L = curtas(listaVar(e, vert), e, p), man = p.arte || {}, ke = (e.serie || e.col + e.i?.id) + vert;
      const seq = j => L[((j % L.length) + L.length) % L.length], h0 = dicaV(p), h = L.includes(DICA_COL[e.col]?.[h0] || h0) ? (DICA_COL[e.col]?.[h0] || h0) : null, evita = [ult[ke], viz];
      let v = h && !evita.includes(h) ? h : seq(vi);
      for (let j = 1; evita.includes(v) && j < L.length; j++) v = seq(vi + j);
      if (man.v && L.includes(man.v)) v = man.v;
      m[p.id] = { e, v, paleta:man.paleta !== undefined ? man.paleta : e.col === 'autorais' ? '' : SEQ_PAL[vi % SEQ_PAL.length], lista:L, manual:!!(man.v || man.paleta !== undefined) };
      ult[ke] = v; viz = v }) });
  planoC = { k, m }; return m;
}
const escolhaArte = p => planoArte()[p.id] || null;
// Monta as telas da peça na arte escolhida (capa da série + uma tela por bloco do roteiro). Sem estilo escolhido: null.
function artePost(p, todas = false) {
  const esc0 = escolhaArte(p); if (!esc0) return null; const { e, v } = esc0;
  fontesCol(e.col);
  const vert = vertDe(p), [a, b] = partesTit(p.titulo), ar = AREA[p.area]?.nome || '', pi = P.PILARES[p.pilar]?.nome || '', T = todas ? telas(p).out : [];
  const ctx = (d, idt) => ({ idt, d, handle:handle(), nome:C.perfil.nome, fotos:fotosEf() });
  // O que a pessoa ajustou no editor para aquele modelo (fontes, destaque, elementos, cores) vale também no cronograma.
  const estDo = tid => { const s = estDe(tid), pal = p.arte?.paleta !== undefined ? p.arte.paleta : (s.paleta || Object.keys(s.cores || {}).length ? s.paleta : esc0.paleta); return { ...s, v, paleta:pal } };
  const acab = (sl, st) => { const ce = classesEl(st, e.col); return sl.map(h => h.replace('class="mx ', `class="mx ${st.grao ? '' : 'sem-grao '}${ce}`)) };
  const nTel = () => todas ? 0 : p.formato === 'carrossel' ? telas(p).out.length : 1;
  const dcP = { d:{ tag:ar, titulo:`${a} *${b}*`, sub:'' }, k:{}, area:ar };
  if (e.col === 'editorial') {
    const tidE = vert ? 'es3' : (e.serie || 'ea2'), st = estDo(tidE), idt = idtEf('editorial', idtCol('editorial'), st), base = tidE;
    const pk = clone(COLS.editorial.PACKS[base]); pk.area = ar;
    let s0 = pk.s[0]; if (vert) Object.assign(s0, { pre:a, titulo:`*${b}*`, sub:ar, hora:horaDe(p.id) }); else { s0 = v === s0.v ? capaSerie(s0, p) : COLS.editorial.capaComo({ v:'foto', pill:a, titulo:b, foto:s0.foto }, v, { area:ar, pilar:pi, nome:C.perfil?.nome }); s0.area = ar }
    const ss = [s0];
    if (todas) T.slice(1).forEach((t, i, l) => { const pr = principal(t), resto = t.linhas.filter(x => x !== pr).map(limpa).join(' ');
      ss.push(i === l.length - 1 ? { t:'cta', tom:i % 2 ? 'cl' : 'es', titulo:limpa(pr), sub:resto || 'Salve e compartilhe.' } : { t:'texto', tom:i % 2 ? 'cl' : 'es', lead:t.rot, titulo:limpa(pr), nota:resto }) });
    pk.s = ss; let sl = COLS.editorial.slides('x', ctx(pk, idt));
    if (vert && v !== 'nativa') { sl = sl.slice(); sl[0] = capaVar('editorial', v, idt, st, dcP, { story:true, n:todas ? sl.length : nTel() }) }
    return acab(sl, st);
  }
  const fim = (tid, sl, st, idt) => { if (v === 'nativa') return acab(sl, st); const out = sl.slice(); out[0] = capaVar(e.col, v, idt, st, dcP, { story:vert, n:todas ? sl.length : nTel() }); return acab(out, st) };
  if (e.col === 'escritorio') { const tid = vert ? 'o4' : p.formato === 'post' ? 'o3' : 'o1', st = estDo(tid), idt = idtEf('escritorio', e.i, st), pk = clone(COLS.escritorio.PACKS[tid]);
    Object.assign(pk, { area:ar, tag:ar, titulo:`${a} *${b}*`, sub:pi });
    if (tid === 'o1' && todas) { pk.itens = itensDe(T.slice(1, -1)); const u = T[T.length - 1]; if (u && T.length > 1) pk.fim = fimDe(u) }
    const sl = COLS.escritorio.slides(tid, ctx(pk, idt)); return fim(tid, todas || tid !== 'o1' ? sl : sl.slice(0, 1), st, idt) }
  if (ehX(e.col)) { const A = COLS[e.col], tid = tplDe(e.col, vert ? 'stories' : p.formato === 'post' ? 'unica' : 'carrossel'), st = estDo(tid), idt = idtEf(e.col, e.i, st);
    let pk;
    if (typeof A.dePeca === 'function') pk = A.dePeca(tid, { titulo:p.titulo, partes:[a, b], area:ar, pilar:pi, formato:p.formato, telas:T.map(t => ({ rot:t.rot, titulo:limpa(principal(t)), texto:t.linhas.filter(x => x !== principal(t)).map(limpa).join(' ') })), nome:C.perfil.nome, handle:handle() });
    if (!pk) { pk = clone(A.PACKS?.[tid] || {});
      if (Array.isArray(pk.s) && pk.s[0]) { pk.area = ar; Object.assign(pk.s[0], { titulo:`${a} *${b}*` }) }
      else { Object.assign(pk, { area:ar, tag:ar, titulo:`${a} *${b}*`, sub:pi }); if (todas && Array.isArray(pk.itens) && T.length > 2) { pk.itens = itensDe(T.slice(1, -1)); pk.fim = fimDe(T[T.length - 1]) } } }
    if (capasX(e.col)) { const sl = A.slides(tid, { ...ctx(pk, idt), v }); return acab(todas ? sl : sl.slice(0, 1), st) }
    const sl = A.slides(tid, ctx(pk, idt)); return fim(tid, todas ? sl : sl.slice(0, 1), st, idt) }
  const tid = vert ? (p.formato === 'stories' ? 's1' : 'e1') : p.formato === 'post' ? 't2' : 'c1', st = estDo(tid), idt = idtEf('classica', e.i, st), pk = clone(COLS.classica.PACKS[tid]);
  Object.assign(pk, { area:ar, tag:ar, titulo:`${a} *${b}*` });
  if (tid === 'c1') { const mid = T.slice(1, -1); pk.itens = todas ? itensDe(mid) : pk.itens.slice(0, 1).map(t => ({ t:limpa(t.t || ''), d:t.d || '' })); if (todas && T.length > 1) pk.fim = fimDe(T[T.length - 1]) }
  const sl = COLS.classica.slides(tid, ctx(pk, idt));
  return fim(tid, tid === 'c1' && todas ? [sl[0], ...sl.slice(1, 1 + pk.itens.length), sl[sl.length - 1]] : sl, st, idt);
}
const arteHTML = (h, cls = '') => `<span class="arte ${cls} ${h.includes(' story ') ? 'arte-v' : ''}"><span class="arte-in">${h}</span></span>`;
// Escala as artes ao tamanho do cartão e ajusta os títulos (também nas miniaturas dos modelos).
function escalaArtes(raiz = document) {
  const pronto = document.fonts.status === 'loaded';
  raiz.querySelectorAll('.arte').forEach(a => { const w = a.clientWidth, i = a.firstElementChild; if (!i) return; if (w) i.style.transform = `scale(${w / 540})`; if (!i.dataset.fit && pronto && w) { i.dataset.fit = 1; ajustaTextos(i) } });
  if (pronto) raiz.querySelectorAll('.th:not([data-fit])').forEach(t => { if (t.closest('.ed-it') || !t.offsetWidth) return; t.dataset.fit = 1; ajustaTextos(t) });
}
let escT = null; const agendaEscala = () => { cancelAnimationFrame(escT); escT = requestAnimationFrame(() => escalaArtes()) };
const obs = new MutationObserver(agendaEscala); ['#app', '#modal'].forEach(s => { const el = $(s); if (el) obs.observe(el, { childList:true, subtree:true }) });
window.addEventListener('resize', agendaEscala);
// Fonte que chega depois do primeiro ajuste: mede de novo (o ajuste parte do tamanho original, então repetir não acumula).
document.fonts.addEventListener?.('loadingdone', () => { $$('.arte > [data-fit], .th[data-fit]').forEach(el => delete el.dataset.fit); agendaEscala() });
function capa(p, o = {}) {
  const arte = !o.generica && artePost(p);
  if (arte) { const st = STATUS[STI[p.status]]; return `<div class="capa capa-arte ${arte[0].includes(' story ') ? 'vert' : ''}">${arteHTML(arte[0])}${o.chips === false ? '' : `<div class="capa-chips"><span class="cchip c-${p.status}">${st.chip}</span></div>`}</div>` }
  const pal = paleta(), escuro = o.escuro ?? (hashN(p.id) % 3 === 1), bg = escuro ? pal.cores[2] : pal.cores[0], fg = escuro ? (lum(pal.cores[2]) > .5 ? '#141414' : '#FFFFFF') : pal.cores[1], ac = escuro ? fg : pal.cores[2];
  const vert = p.formato.startsWith('reels') || p.formato === 'stories', st = STATUS[STI[p.status]];
  return `<div class="capa ${vert && !o.quad ? 'vert' : ''} ${o.quad ? 'quad' : ''} ${escuro ? 'escura' : ''}" style="--bg:${bg};--fg:${fg};--ac:${ac};--ft:${fonteT()}">
    <span class="capa-deco"></span>${vert ? `<span class="capa-tag">${I('play')}${p.formato === 'stories' ? 'Stories' : 'Reel'}</span>` : p.formato === 'carrossel' ? '<span class="capa-arrasta">Arrasta →</span>' : ''}
    <div class="capa-t">${destaca(o.titulo || p.titulo)}</div><div class="capa-sub">${E(AREA[p.area]?.nome || '')}</div>
    ${o.chips === false ? '' : `<div class="capa-chips"><span class="cchip c-${p.status}">${st.chip}</span></div>`}</div>`;
}

/* ---------- layout ---------- */
const cnt = f => C.posts.filter(p => f === 'reels' ? p.formato.startsWith('reels') : f === 'outros' ? ['post', 'stories', 'live', 'youtube'].includes(p.formato) : p.formato === f).filter(p => p.status !== 'publicado' && p.semana <= semanaAtual() + 4).length;
const soProduzir = () => C.perfil?.modo === 'produzir';
const NAV = () => [
  { id:'inicio', nome:'Início', ic:'home' }, { id:'cronograma', nome:'Cronograma', ic:'cal' },
  { sep:'Criação' }, { id:'carrosseis', nome:'Carrosséis', ic:'layers', n:cnt('carrossel') }, { id:'reels', nome:'Reels', ic:'play', n:cnt('reels') }, { id:'outros', nome:'Posts e stories', ic:'image', n:cnt('outros') },
  { id:'producao', nome:'Produção', ic:'board' }, { id:'ideias', nome:'Banco de ideias', ic:'bulb' }, { id:'roteiros', nome:'Roteiros', ic:'pen' }, { id:'tendencias', nome:'Tendências', ic:'flame' },
  { sep:'Desempenho' }, ...(soProduzir() ? [] : [{ id:'insights', nome:'Insights', ic:'spark' }, { id:'analytics', nome:'Analytics', ic:'chart' }]), { id:'publicados', nome:'Publicados', ic:'send', n:C.posts.filter(p => p.status === 'publicado').length }, { id:'conquistas', nome:'Conquistas', ic:'trophy' },
  { sep:'Marca' }, { id:'identidade', nome:'Identidade', ic:'palette' }, { id:'modelos', nome:'Modelos', ic:'grid' }, { id:'estudio', nome:'Estúdio', ic:'cam' }, { id:'etica', nome:'Ética', ic:'shield' }, { id:'contas', nome:'Contas', ic:'users' }, { id:'ajustes', nome:'Ajustes', ic:'gear' }
];
const MOBILE = ['inicio', 'cronograma', 'producao', 'ideias'];
const MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const av = (c, cls = '') => `<span class="av ${cls}" style="--c:${c.cor}" aria-hidden="true">${E(((c.perfil?.marca || c.perfil?.nome || '?').trim()[0] || '?').toUpperCase())}</span>`;
const temaEscuro = () => (S.tema || 'auto') === 'dark' || ((S.tema || 'auto') === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
function shell(html) {
  const nv = nivel(), x = xp(), pf = C.perfil, nc = S.contas.filter(c => c.perfil).length;
  $('#app').innerHTML = `<a class="sr" href="#conteudo" data-pular>Pular para o conteúdo</a><div class="app">
  <aside class="side" id="side" aria-label="Navegação principal">
    <div class="side-top"><a href="#inicio" class="wordmark" aria-label="Libs Production, ir para o início">libs <i>production</i><small>PratFlix</small></a>
      <button type="button" class="conta-bt" data-acao="contas" aria-haspopup="dialog" aria-label="Conta aberta: ${E(pf.marca || pf.nome)}. Trocar de conta">${av(C)}<span><strong>${E(pf.marca || pf.nome)}</strong><small>${E(pf.arroba || '@seuperfil')}${nc > 1 ? ` · ${nc} contas` : ''}</small></span>${I('chevs')}</button>
      <button type="button" class="busca-bt" data-acao="busca">${I('search')}<span>Buscar ou ir para…</span><kbd>${MAC ? '⌘' : 'Ctrl'} K</kbd></button></div>
    <nav class="side-nav">${NAV().map(n => n.sep ? `<div class="side-sep">${n.sep}</div>` : `<a href="#${n.id}" class="nav ${rota === n.id ? 'on' : ''}" ${rota === n.id ? 'aria-current="page"' : ''}>${I(n.ic)}<span>${n.nome}</span>${n.n ? `<b aria-label="${n.n} pendentes">${n.n}</b>` : ''}</a>`).join('')}</nav>
    <div class="side-pe"><a href="#conquistas" class="nivel-mini" aria-label="Nível ${nv.n}, ${E(nv.nome)}, ${num(x)} pontos"><span><strong>Nível ${nv.n} · ${E(nv.nome)}</strong><small>${num(x)} XP</small></span><i class="barra"><b style="width:${Math.round(nv.pct * 100)}%"></b></i></a>
      <div class="side-acoes"><button type="button" data-acao="ajuda">${I('help')}Ajuda</button><button type="button" data-acao="tematroca" aria-label="${temaEscuro() ? 'Usar tema claro' : 'Usar tema escuro'}" title="${temaEscuro() ? 'Tema claro' : 'Tema escuro'}">${I(temaEscuro() ? 'sun' : 'moon')}</button><button type="button" class="dir" data-acao="sair" title="Sair de ${E(EMAIL)}">${I('logout')}Sair</button></div></div>
  </aside>
  <div class="scrim" data-acao="fechamenu" aria-hidden="true"></div>
  <div class="main"><header class="topbar"><button type="button" data-acao="menu" aria-label="Abrir o menu" aria-expanded="false" aria-controls="side">${I('menu')}</button><a href="#inicio" class="wordmark">libs <i>production</i></a><button type="button" data-acao="busca" aria-label="Buscar">${I('search')}</button><button type="button" data-acao="contas" aria-label="Trocar de conta">${av(C)}</button></header>
  <main class="page" id="conteudo" tabindex="-1">${html}</main></div>
  <nav class="tabbar" aria-label="Atalhos">${MOBILE.map(id => { const n = NAV().find(x => x.id === id); return `<a href="#${id}" class="${rota === id ? 'on' : ''}" ${rota === id ? 'aria-current="page"' : ''}>${I(n.ic)}<span>${n.nome.split(' ')[0] === 'Banco' ? 'Ideias' : n.nome.split(' ')[0]}</span></a>` }).join('')}<button type="button" data-acao="menu" aria-label="Todas as seções" aria-expanded="false" aria-controls="side">${I('menu')}<span>Mais</span></button></nav></div>`;
}
const marcaNome = () => (C.perfil.marca || C.perfil.nome);
const cab = (sec, h, p = '', acoes = '', pose = '') => { const b = pose ? boneco(pose, 'vivo') : ''; return `<header class="cab ${b ? 'com-bnc' : ''}"><div>${b ? `<span class="cab-bnc">${b}</span>` : ''}<div class="cab-txt">${sec ? `<span class="eyebrow">${E(sec)}</span>` : ''}<h1>${h}</h1>${p ? `<p class="lead">${p}</p>` : ''}</div></div>${acoes ? `<div class="cab-acoes">${acoes}</div>` : ''}</header>` };
const cabP = (pose, sec, h, p = '', acoes = '') => cab(sec, h, p, acoes, pose);
const chipF = f => `<span class="fchip" style="--c:${P.FORMATOS[f]?.cor || '#888'}">${E(P.FORMATOS[f]?.curto || f)}</span>`;
const dot = ar => `<span class="adot" style="--c:${AREA[ar]?.cor || '#888'}" title="${E(AREA[ar]?.nome)}"></span>`;
const stTag = s => `<span class="st st-${s}">${STATUS[STI[s]].nome}</span>`;
const vazio = (ic, t, d = '', btn = '', cls = '') => `<div class="vazio ${cls}">${boneco(ic === 'search' ? 'pensando' : 'duvida', 'vivo') || `<span class="v-ic">${I(ic)}</span>`}<strong>${t}</strong>${d ? `<p>${d}</p>` : ''}${btn}</div>`;

/* ---------- onboarding (com prévia ao vivo) ---------- */
let wiz = { passo:0, d:{} };
const PASSOS = ['Você', 'Sua marca', 'Áreas', 'Rotina', 'Voz', 'Artes'];
// Primeiro dia do plano: a próxima segunda-feira (ou hoje, se hoje for segunda).
const proxSegunda = () => { const h = hoje(); return h.getDay() === 1 ? h : segunda(somaDias(h, 7)) };
function onboarding(modo = 'novo') {
  wiz.modo = modo;
  wiz.d = modo === 'editar' ? { estilos:[], trat:'', oab:'', ...C.perfil, cor:C.cor, manter:true, dias:(C.perfil.dias || []).slice() } : { nome:'', marca:'', arroba:'', cidade:'', trat:'', oab:'', cor:modo === 'conta' ? CORES[S.contas.filter(c => c.perfil).length % CORES.length] : C.cor || CORES[0], tempo:'ate2', areas:[], principal:'', publico:['pessoas'], objetivo:'autoridade', redes:['instagram'], freq:3, dias:[], video:'sim', tom:'didatico', estilos:[], inicio:iso(proxSegunda()) };
  wiz.passo = modo === 'novo' && !wiz.vistoIntro ? -1 : 0; desenhaWiz();
}
function previa() {
  const d = wiz.d, h = new Date().getHours(), nome = (d.nome || 'você').split(' ')[0];
  return `<div class="prev" style="--brand:${d.cor}"><div class="prev-bar"><i></i><i></i><i></i></div><div class="prev-in"><div class="prev-side"><span class="prev-av">${E((d.marca || d.nome || 'L')[0].toUpperCase())}</span>${'<i></i>'.repeat(7)}</div>
    <div class="prev-main"><small>${E(d.marca || 'Sua marca')}</small><b>${h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'}, <em>${E(nome)}</em>.</b>
      <div class="prev-cards"><div><small>Seguidores</small><strong>2.940</strong><div class="pc-bars">${[30, 45, 38, 60, 72, 90].map(v => `<i style="height:${v}%"></i>`).join('')}</div></div><div><small>Alcance</small><strong>14,2 mil</strong><svg viewBox="0 0 100 30" aria-hidden="true"><path d="M0 24 L25 22 L45 23 L60 12 L80 9 L100 4" fill="none" stroke="currentColor" stroke-width="2"/></svg></div><div><small>Ideias</small><strong>${d.areas.length ? d.areas.length * 100 : '—'}</strong><span class="pc-chip">${d.areas.length ? 'prontas' : 'escolha as áreas'}</span></div></div>
      <div class="prev-capas">${(d.areas.length ? d.areas : ['familia', 'consumidor', 'trabalho']).concat(['previdenciario']).slice(0, 4).map((a, i) => `<div class="prev-capa ${i % 2 ? 'esc' : ''}"><span>${E(AREA[a].temas[i].q)}</span></div>`).join('')}</div></div></div></div>`;
}
const diasDe = d => (d.dias && d.dias.length ? d.dias : DIAS_FREQ[d.freq] || DIAS_FREQ[3]);
const POSE_WIZ = ['anotando', 'assinatura', 'mapa_mental', 'cronometro', 'podcast', 'notebook'];
function desenhaWiz() {
  const d = wiz.d, p = wiz.passo;
  aplicaCor(d.cor || CORES[0]);
  if (p === -1) { $('#app').innerHTML = `<div class="wiz wiz-intro"><div class="intro">${boneco('bem_vindo')}<span class="wordmark">libs <i>production</i><small>PratFlix</small></span><h1>Seu estúdio de conteúdo jurídico pronto em 3 minutos</h1><p>Responda seis perguntas rápidas. A Libs Production monta o seu plano de 6 meses e deixa as artes com a cara da sua marca.</p>
    <ul class="intro-lista"><li>${I('user')}Você, a sua marca e as suas áreas</li><li>${I('cal')}O ritmo que cabe na sua semana</li><li>${I('palette')}O estilo das suas artes</li></ul><button class="btn lg" data-wiz="1">Começar ${I('arrow')}</button></div></div>`; $('[data-wiz]')?.focus(); return }
  const op = (name, v, l, sub = '', multi = false) => { const on = multi ? (d[name] || []).includes(v) : d[name] === v;
    return `<button type="button" class="opt ${on ? 'on' : ''}" data-op="${name}" data-v="${v}" data-multi="${multi ? 1 : ''}" aria-pressed="${on}"><strong>${l}</strong>${sub ? `<small>${sub}</small>` : ''}</button>` };
  let corpo = '';
  if (p === 0) corpo = `<h2>Como você quer ser chamado?</h2><p class="sub">Aparece na saudação, nas bios prontas e na apresentação.</p>
    <input id="w-nome" class="w-in" value="${E(d.nome)}" placeholder="Seu nome" autocomplete="name" aria-label="Seu nome">
    <div class="grupo"><span class="grupo-t">Como você se apresenta</span><div class="opts">${op('trat', 'advogada', 'Advogada')}${op('trat', 'advogado', 'Advogado')}${op('trat', 'estudante', 'Estudante de Direito')}</div></div>
    <label class="campo">Número da OAB <small>opcional · entra nas bios (ex.: OAB/PE 12.345)</small><input id="w-oab" value="${E(d.oab || '')}" placeholder="OAB/UF 00.000" autocomplete="off"></label>
    <div class="grupo"><span class="grupo-t">Tempo de advocacia</span><div class="opts">${op('tempo', 'estudante', 'Ainda estudo')}${op('tempo', 'ate2', 'Até 2 anos')}${op('tempo', '2a5', '2 a 5 anos')}${op('tempo', 'mais5', 'Mais de 5')}</div></div>`;
  if (p === 1) corpo = `<h2>Agora, a sua marca.</h2><p class="sub">A cor aparece nos botões, nas seleções e nas barras de progresso. Dá para trocar depois.</p>
    <div class="w-marca"><span class="w-logo" style="background:${d.cor}">${E((d.marca || d.nome || 'L')[0].toUpperCase())}</span><div class="w-col"><input id="w-marca" class="w-in" value="${E(d.marca)}" placeholder="Nome do perfil (ex.: Ana Souza Advocacia)" aria-label="Nome do perfil"><input id="w-arroba" class="w-in" value="${E(d.arroba)}" placeholder="@seuinstagram" aria-label="Seu @ no Instagram"><input id="w-cidade" class="w-in" value="${E(d.cidade)}" placeholder="Cidade/UF" aria-label="Cidade e estado"></div></div>
    <div class="grupo"><span class="grupo-t">Cor da marca</span><div class="cores">${CORES.map(c => `<button type="button" class="cor ${d.cor === c ? 'on' : ''}" style="--c:${c}" data-cor="${c}" aria-label="Cor ${c}" aria-pressed="${d.cor === c}"></button>`).join('')}<label class="cor arco" title="Outra cor"><span class="sr">Escolher outra cor</span><input type="color" id="w-corlivre" value="${d.cor}"></label></div></div>`;
  if (p === 2) corpo = `<h2>Em quais áreas você atua?</h2><p class="sub">De 1 a 4. Cada área traz 100 ideias prontas. A principal aparece mais no calendário.</p>
    <div class="areas-w">${AREAS.map(a => { const on = d.areas.includes(a.id), pr = d.principal === a.id;
      return `<button type="button" class="aw ${on ? 'on' : ''}" data-area="${a.id}" style="--c:${a.cor}" aria-pressed="${on}"><span class="aw-ic">${I(a.ic)}</span><strong>${a.nome}</strong>${on ? `<span class="aw-pr ${pr ? 'is' : ''}" data-principal="${a.id}" role="button" tabindex="0">${pr ? `${I('star')}Principal` : 'Tornar principal'}</span>` : ''}</button>` }).join('')}</div>`;
  if (p === 3) { const dl = diasDe(d);
    corpo = `<h2>Qual ritmo cabe na sua semana?</h2><p class="sub">Constância vale mais que volume.</p>
    <div class="grupo"><span class="grupo-t">Publicações por semana</span><div class="opts">${[2, 3, 4, 5].map(n => `<button type="button" class="opt ${dl.length === n ? 'on' : ''}" data-freq="${n}" aria-pressed="${dl.length === n}"><strong>${n}×</strong><small>cerca de ${n} h por semana</small></button>`).join('')}</div></div>
    <div class="grupo"><span class="grupo-t">Dias <small>${dl.length} ${dl.length === 1 ? 'dia escolhido' : 'dias escolhidos'} · toque para ligar ou desligar</small></span><div class="opts dias">${[1, 2, 3, 4, 5, 6, 0].map(n => { const on = dl.includes(n); return `<button type="button" class="opt dia ${on ? 'on' : ''}" data-dia="${n}" aria-pressed="${on}"><strong>${DIAS[n]}</strong></button>` }).join('')}</div></div>
    <div class="grupo"><span class="grupo-t">Topa aparecer em vídeo?</span><div class="opts">${op('video', 'sim', 'Sim', 'reels falando para a câmera')}${op('video', 'asvezes', 'Às vezes', 'metade com rosto')}${op('video', 'nao', 'Prefiro não', 'reels com texto e imagens')}</div></div>
    <label class="campo lbl-data">Começar na semana de<input id="w-inicio" type="date" value="${E(d.inicio)}" min="${iso(segunda(hoje()))}"><small>Datas que já passaram ficam sem peças.</small></label>`; }
  if (p === 4) corpo = `<h2>Para quem você fala e como?</h2><p class="sub">Isso ajusta a linguagem dos roteiros.</p>
    <div class="grupo"><span class="grupo-t">Público</span><div class="opts">${op('publico', 'pessoas', 'Pessoas físicas', '', true)}${op('publico', 'empresas', 'Empresas', '', true)}${op('publico', 'colegas', 'Advogados e estudantes', '', true)}</div></div>
    <div class="grupo"><span class="grupo-t">Objetivo</span><div class="opts">${op('objetivo', 'autoridade', 'Ser referência')}${op('objetivo', 'clientes', 'Ser lembrado por quem precisa')}${op('objetivo', 'networking', 'Rede com colegas')}${op('objetivo', 'ensinar', 'Ensinar')}</div></div>
    <div class="grupo"><span class="grupo-t">Tom de voz</span><div class="opts">${op('tom', 'didatico', 'Didático')}${op('tom', 'proximo', 'Próximo')}${op('tom', 'tecnico', 'Técnico')}${op('tom', 'leve', 'Bem-humorado')}</div></div>`;
  if (p === 5) { if (!d.estilos?.length && !d.estMexeu) { d.estilos = [estilosRec(d.principal || d.areas[0])[0]]; d.estAuto = true }
    const nFeitas = wiz.modo === 'editar' ? C.posts.filter(x => x.status !== 'ideia').length : 0;
    corpo = `<h2>Escolha o estilo das suas artes.</h2><p class="sub">Até 2 estilos. As capas do cronograma e as prévias das peças usam o primeiro. Os outros continuam em Modelos.</p>
    ${gradeEstilos(d.estilos, d, 'wz')}
    ${wiz.modo === 'editar' ? `<label class="check-w"><input type="checkbox" id="w-manter" ${d.manter ? 'checked' : ''}><span><b>Manter as ${nFeitas} ${nFeitas === 1 ? 'peça que já saiu' : 'peças que já saíram'} de “Ideia”</b><br><span class="muted">Roteiros, status, legendas e números continuam. Só as ideias ainda não trabalhadas são refeitas.</span></span></label>` : ''}`; }
  const ok = p === 0 ? (d.nome || '').trim().length > 1 : p === 2 ? d.areas.length > 0 : p === 5 ? d.estilos.length > 0 : true;
  $('#app').innerHTML = `<div class="wiz"><div class="wiz-topo"><span class="wordmark">libs <i>production</i></span><span class="wiz-prog" role="progressbar" aria-valuemin="1" aria-valuemax="6" aria-valuenow="${p + 1}" aria-label="Passo ${p + 1} de 6">${PASSOS.map((_, i) => `<i class="${i <= p ? 'on' : ''}"></i>`).join('')}</span>${p > 0 ? `<button class="link-w" data-wiz="-1">${I('left')}Voltar</button>` : wiz.modo !== 'novo' ? `<button class="link-w" data-acao="cancelawiz">Cancelar</button>` : '<span></span>'}</div>
    <div class="wiz-grid ${p === 5 ? 'larga' : ''}"><section class="wiz-l"><div class="wiz-cab">${boneco(POSE_WIZ[p], 'vivo')}<span class="passo">Passo ${p + 1} de 6 · ${PASSOS[p]}</span></div>${corpo}
      <div class="acoes"><button class="btn lg" data-wiz="1" ${ok ? '' : 'disabled'}>${p === 5 ? (wiz.modo === 'editar' ? 'Salvar e refazer o plano' : 'Salvar e gerar meu plano') : 'Continuar'} ${I(p === 5 ? 'check' : 'arrow')}</button>${p === 0 && !ok ? '<span class="small muted">Digite pelo menos 2 letras.</span>' : ''}${p === 2 && !ok ? '<span class="small muted">Escolha pelo menos uma área.</span>' : ''}</div></section>
      ${p === 5 ? '' : `<div class="wiz-r" aria-hidden="true">${previa()}</div>`}</div></div>`;
  fontesCol(filtroEst);
  if (p === 5) ajustaTextos($('#app'));
}
function lerWiz() { const d = wiz.d; ['nome', 'marca', 'arroba', 'cidade', 'inicio', 'oab'].forEach(k => { const el = $('#w-' + k); if (el) d[k] = el.value.trim() }); const m = $('#w-manter'); if (m) d.manter = m.checked }
function concluirWiz() {
  const d = wiz.d; if (!d.principal || !d.areas.includes(d.principal)) d.principal = d.areas[0];
  // Os dias escolhidos mandam na frequência (antes eram descartados sem aviso).
  d.dias = diasDe(d).slice(); d.freq = d.dias.length;
  if (!d.marca) d.marca = d.nome; if (d.arroba && !d.arroba.startsWith('@')) d.arroba = '@' + d.arroba;
  if (wiz.modo === 'conta') { const c = contaNova(d.cor); S.contas.push(c); C = c; S.atual = c.id }
  const manter = wiz.modo === 'editar' && d.manter ? C.posts.filter(p => p.status !== 'ideia') : [];
  const antes = wiz.modo === 'editar' ? clone(C.posts) : null;
  const { cor, estAuto, estMexeu, manter:_m, ...pf } = d; C.cor = cor; C.perfil = pf; aplicaEstilo(pf.estilos?.[0]); C.posts = gerarPlano(pf, manter); if (wiz.modo !== 'editar') C.tarefas = {};
  salvar(); aplicaCor();
  if (antes) { wiz = { passo:0, d:{}, vistoIntro:true }; location.hash = 'cronograma'; render(); toast(`Plano refeito: ${C.posts.length} peças${manter.length ? `, ${manter.length} mantidas` : ''}.`, 'refresh', { rot:'Desfazer', fn:() => { C.posts = antes; salvar(); render(false); toast('Plano anterior de volta.', 'undo') } }, 9000); return }
  $('#app').innerHTML = `<div class="wiz wiz-intro"><div class="intro">${boneco('comemorando')}<span class="wordmark">libs <i>production</i></span><h1>Sua marca está no ar</h1><p>${C.posts.length} peças distribuídas em 26 semanas, ${todasIdeias(pf.areas).length} ideias no seu banco e a primeira missão esperando por você.</p><button class="btn lg" data-acao="abrirpauta">Abrir minha Libs Production ${I('arrow')}</button></div></div>`;
  $('[data-acao="abrirpauta"]')?.focus(); confete(); wiz = { passo:0, d:{}, vistoIntro:true };
}

/* ---------- estilos de arte escolhidos ---------- */
const chEst = (col, id) => col + ':' + id;
const SERIE_IDT = { ea1:'vinho', ea2:'cafe', ea3:'tijolo', ea4:'nativa', ea5:'zine', ea6:'eletrico', ea7:'ferrugem', ea8:'areia', eu1:'magenta', eu2:'uva', eu3:'noir' };
// Séries que funcionam sem foto vêm primeiro (a primeira é a sugestão do cadastro); Apresentação fica por último.
const ORD_SERIE = ['ea6', 'ea8', 'ea3', 'ea2', 'ea5', 'ea7', 'ea4', 'ea1', 'eu1', 'eu2', 'eu3'];
const SERIES = () => COLS.editorial.TPL.filter(t => SERIE_IDT[t.id]).sort((a, b) => (ORD_SERIE.indexOf(a.id) + 99) % 99 - (ORD_SERIE.indexOf(b.id) + 99) % 99);
const achaEst = k => { const [col, id] = (k || '').split(':');
  if (col === 'serie') { const t = COLS.editorial.TPL.find(x => x.id === id); if (!t) return null; const i = COLS.editorial.IDT.find(x => x.id === (mstate().idt.editorial || SERIE_IDT[id])) || COLS.editorial.IDT[0]; return { col:'editorial', serie:id, t, i } }
  const i = COLS[col]?.IDT.find(x => x.id === id); return i ? { col, i } : null };
const nomeEst = e => e.serie ? e.t.nome : e.i.nome;
const porArea = (l, area) => [...l.filter(i => (i.ideal || []).includes(area)), ...l.filter(i => !(i.ideal || []).includes(area))];
function estilosRec(area) { return [...SERIES().map(t => 'serie:' + t.id), ...porArea(COLS.escritorio.IDT, area).map(i => 'escritorio:' + i.id), ...XS().flatMap(c => porArea(COLS[c].IDT, area).map(i => c + ':' + i.id)), ...porArea(COLS.classica.IDT, area).map(i => 'classica:' + i.id)] }
let filtroEst = 'editorial';
const tidPadrao = col => ({ editorial:'ea2', escritorio:'o1', classica:'c1' }[col] || tplDe(col, 'carrossel'));
function thumbEstilo(col, idt, d = {}, serie) {
  const C2 = COLS[col], tid = serie || tidPadrao(col), pack = clone(C2.PACKS?.[tid] || {}); fontesCol(col);
  if (serie) idt = COLS.editorial.IDT.find(x => x.id === SERIE_IDT[serie]) || idt;
  return C2.slides(tid, { idt, d:pack, handle:(d.arroba || C.perfil?.arroba || '@seuperfil'), nome:d.nome || C.perfil?.nome || '', fotos:fotosEf() })[0];
}
const ABAS_EST = () => [['editorial', 'Séries editoriais', 'com foto'], ['escritorio', 'Escritórios', `${COLS.escritorio.IDT.length} variações`], ...XS().map(c => [c, NOME_COL[c], `${COLS[c].IDT.length} estilos`]), ['classica', 'Clássica', `${COLS.classica.IDT.length} identidades`]];
function gradeEstilos(sel, d, modo) {
  if (!COLS[filtroEst]) filtroEst = 'editorial';
  fontesCol(filtroEst);
  const area = d.principal || d.areas?.[0] || C.perfil?.principal, ord = estilosRec(area).map(achaEst).filter(e => e && e.col === filtroEst);
  const recC = new Set(['classica', 'escritorio', ...EXTRAS].filter(c => COLS[c]).flatMap(c => COLS[c].IDT.filter(i => (i.ideal || []).includes(area)).map(i => c + ':' + i.id)));
  return `<div class="est-top"><div class="seg" role="group" aria-label="Coleção">${ABAS_EST().map(([k, n, s]) => `<button type="button" data-festilo="${k}" data-modo="${modo}" aria-pressed="${filtroEst === k}">${n} <span>${s}</span></button>`).join('')}</div><span class="est-sel" aria-live="polite">${sel.length} de 2 escolhidos${sel.map(k => { const e = achaEst(k); return e ? ` · <b>${E(nomeEst(e))}</b>` : '' }).join('')}</span></div>${filtroEst === 'editorial' ? '<p class="est-nota">Cada série tem um jeito próprio de contar: capa, miolo e fechamento. As cores você escolhe depois, em Modelos.</p>' : ''}
    <div class="est-grade ${filtroEst === 'editorial' ? 'series' : ''}">${ord.map(e => { const k = e.serie ? 'serie:' + e.serie : chEst(e.col, e.i.id), on = sel.includes(k);
      const tela = e.serie ? COLS.editorial.slides(e.serie, { idt:COLS.editorial.IDT.find(x => x.id === SERIE_IDT[e.serie]), d:clone(COLS.editorial.PACKS[e.serie]), handle:d.arroba || C.perfil?.arroba || '@seuperfil', nome:d.nome || C.perfil?.nome || '', fotos:fotosEf() }) : null;
      return `<button type="button" class="est ${on ? 'on' : ''}" data-estilo="${k}" data-modo="${modo}" aria-pressed="${on}">${e.serie ? `<span class="est-tira">${tela.slice(0, 3).map(h => `<span class="th ${h.includes(' story ') ? 'story' : ''}">${h}</span>`).join('')}</span>` : `<span class="th">${thumbEstilo(e.col, e.i, d)}</span>`}<span class="est-n"><strong>${E(nomeEst(e))}</strong>${e.serie ? `<small>${E(e.t.desc)}</small><em>${tela.length} ${tela.length > 1 ? 'telas' : 'tela'}</em>` : recC.has(k) ? '<em>Para a sua área</em>' : ''}</span>${on ? `<span class="est-ok">${I('check')}</span>` : ''}</button>` }).join('')}</div>`;
}
function alternaEstilo(lista, k) { const l = lista.includes(k) ? lista.filter(x => x !== k) : [...lista, k]; return l.length > 2 ? l.slice(-2) : l }
function aplicaEstilo(k) { const e = achaEst(k); if (!e) return; const m = mstate(); m.col = e.col; if (e.serie) { m.idt.editorial ||= SERIE_IDT[e.serie]; abaMod = e.t.grupo } else m.idt[e.col] = e.i.id }
function modalEstilos() {
  const sel = C.perfil.estilos || [];
  modal(`<span class="eyebrow">Seus estilos</span><h2 class="m-t" id="m-tit">Escolha até 2 estilos de arte</h2><p class="muted">O primeiro vira a capa das peças no cronograma. Os dois ficam à mão em Modelos.</p><div class="est-modal">${gradeEstilos(sel, C.perfil, 'm')}</div><div class="acoes fim"><button class="btn" data-mfechar ${sel.length ? '' : 'disabled'}>${I('check')}Pronto</button></div>`, 'larga');
  ajustaTextos($('#modal'));
}

/* ---------- componentes ---------- */
const atrasada = p => p.status !== 'publicado' && p.data < iso(hoje());
function linhaPost(p) {
  return `<button class="lpost ${p.status === 'publicado' ? 'feito' : ''}" data-post="${p.id}"><span class="lp-capa">${capa(p, { chips:false })}</span><span class="lp-meio"><span class="lp-meta">${chipF(p.formato)}<small class="${atrasada(p) ? 'atraso' : ''}">${fmtD(p.data)}${atrasada(p) ? ' · atrasada' : ''}</small></span><strong>${E(p.titulo)}</strong></span>${stTag(p.status)}</button>`;
}
function grafLinha(vals, o = {}) {
  const W = 320, H = 80, n = vals.length; if (n < 2) return `<div class="graf-vazio">${o.vazio || 'Registre 2 semanas para ver a linha.'}</div>`;
  const max = Math.max(...vals, 1), min = Math.min(...vals), y = v => H - 6 - ((v - min) / Math.max(max - min, 1)) * (H - 12), x = i => i * (W / (n - 1));
  const d = vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg class="graf" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${o.label || 'Evolução'}"><path class="g-fill" d="${d} L${W},${H} L0,${H} Z" fill="currentColor" opacity=".1"/><path class="g-lin" d="${d}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}
const met = () => C.metricas.slice().sort((a, b) => a.data.localeCompare(b.data));
const delta = (a, b) => b ? Math.round((a - b) / b * 1000) / 10 : null;
const dChip = v => v === null ? '' : `<span class="dchip ${v >= 0 ? 'up' : 'down'}">${v >= 0 ? '↑' : '↓'} ${String(Math.abs(v)).replace('.', ',')}%</span>`;
// Palavras que viram link nas tarefas do cronograma.
const LINKS_T = [['Identidade', 'identidade'], ['Analytics', 'analytics'], ['Banco de ideias', 'ideias'], ['Modelos', 'modelos'], ['Estúdio', 'estudio'], ['Roteiros', 'roteiros']];
const linkaT = t => LINKS_T.reduce((s, [n, r]) => s.replace(new RegExp(`\\b(aba |tela |em |no |na )?${n}\\b`), m => `<a href="#${r}">${m}</a>`), E(t));
const tarefaLi = (k, t) => `<li><label><input type="checkbox" data-tarefa="${k}" ${C.tarefas[k] ? 'checked' : ''}><span class="box-ck">${I('check')}</span><span>${linkaT(t)}</span></label></li>`;
const proximoPasso = p => ({ ideia:'Escrever o roteiro', roteiro:'Gravar ou criar as artes', producao:'Revisar o texto e as artes', edicao:'Programar a publicação', agendado:'Publicar e registrar os números', publicado:'Registrar os números da peça' }[p.status]);

/* ---------- páginas ---------- */
function inicio() {
  const pf = C.perfil, w = semanaAtual(), sem = P.SEMANAS[w], fase = P.FASES[sem.f - 1], ps = C.posts.filter(p => p.semana === w);
  const h = new Date().getHours(), hj = C.posts.filter(p => p.data === iso(hoje()) && p.status !== 'publicado'), rev = C.posts.filter(p => p.status === 'edicao').length, atr = C.posts.filter(atrasada).length;
  const sub = [hj.length ? `${hj.length} ${hj.length === 1 ? 'peça marcada' : 'peças marcadas'} para hoje` : 'Nada marcado para hoje', rev ? `${rev} em revisão` : '', atr ? `${atr} ${atr === 1 ? 'atrasada' : 'atrasadas'}` : ''].filter(Boolean).join(' · ') + '.';
  const m = met(), u = m[m.length - 1], a = m[m.length - 2], mis = missoesHoje(), nv = nivel(), x = xp();
  const passos = [{ t:'Seu plano', d:'Criado no cadastro.', ok:true }, { t:'Estilo das artes', d:'Escolha a cara das suas capas.', ok:!!C.flags.identidade, href:'#identidade' }, { t:'Bio do perfil', d:'Copie uma das 3 bios prontas.', ok:!!C.flags.bio, href:'#identidade' }, { t:'Primeiro roteiro', d:'Abra a primeira peça e avance.', ok:C.posts.some(p => STI[p.status] >= 1), post:C.posts.find(p => p.status === 'ideia')?.id }, ...(soProduzir() ? [] : [{ t:'Primeiros números', d:'Registre a semana em Analytics.', ok:C.metricas.length > 0, href:'#analytics' }])];
  const feitos = passos.filter(z => z.ok).length, iAt = passos.findIndex(z => !z.ok), prox = C.posts.filter(p => p.status !== 'publicado' && p.data >= iso(hoje())).slice(0, 6), pub = ps.filter(p => p.status === 'publicado').length, conqs = CONQ.filter(c => c.ok()).slice(-3).reverse();
  const foco = C.posts.find(atrasada) || prox[0], tag = s => s.href ? ['a', `href="${s.href}"`] : s.post ? ['button', `data-post="${s.post}"`] : ['div', ''];
  const saud = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  const poseSaud = atr ? 'atencao' : ps.length && pub === ps.length ? 'comemorando' : h < 12 ? 'cafe' : h < 18 ? 'notebook' : 'estudando';
  const cFoco = `<section class="card c7"><div class="card-h"><div><h2>${foco && atrasada(foco) ? 'Peça atrasada' : 'Próxima peça'}</h2><span class="rot">${foco ? `${fmtD(foco.data)} · semana ${foco.semana + 1}` : 'Cronograma em dia'}</span></div>${foco ? `<a href="#cronograma" class="link">Cronograma ${I('right')}</a>` : ''}</div>
      ${foco ? `<div class="foco"><button class="foco-capa" data-post="${foco.id}" aria-label="Abrir ${E(foco.titulo)}">${capa(foco, { chips:false })}</button><div class="foco-corpo"><span class="lp-meta">${chipF(foco.formato)}${stTag(foco.status)}</span><h3>${E(foco.titulo)}</h3>${atrasada(foco) && boneco('cronometro') ? `<p class="foco-aviso">${boneco('cronometro')}<span>Passou do dia marcado. Publique ou troque a data.</span></p>` : ''}<p class="muted small">Próximo passo: ${proximoPasso(foco)}.</p>
        <div class="acoes"><button class="btn" data-post="${foco.id}">${I('eye')}Abrir a peça</button>${STI[foco.status] < 5 ? `<button class="btn sec" data-mover="${foco.id}" data-d="1">Avançar para ${STATUS[STI[foco.status] + 1].nome} ${I('right')}</button>` : ''}</div></div></div>` : vazio('check', 'Nenhuma peça pendente', 'Todas as peças do plano estão publicadas. Que tal pegar uma ideia nova no banco?', '<a class="btn sec" href="#ideias">Abrir o Banco de ideias</a>')}</section>`;
  const cSemana = (cls = '') => `<section class="card ${cls}"><div class="card-h"><div><h2>Sua semana</h2><span class="rot">Semana ${w + 1} · ${E(sem.tema)}</span></div><a href="#producao" class="link">Produção ${I('right')}</a></div>
      <div class="semana-anel"><div class="anel" style="--p:${ps.length ? pub / ps.length : 0}" role="img" aria-label="${pub} de ${ps.length} publicadas"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42"/></svg><div><strong>${pub}/${ps.length}</strong><span>publicadas</span></div></div>
      <div class="semana-l">${ps.map(p => `<button class="sp ${p.status === 'publicado' ? 'ok' : ''}" data-post="${p.id}"><span>${p.status === 'publicado' ? I('check') : fmt(p.data, { weekday:'short' }).replace('.', '')}</span><strong>${E(p.titulo)}</strong></button>`).join('') || '<p class="muted small">Crie uma peça para esta semana com “Nova peça”.</p>'}</div></div></section>`;
  const cMissoes = cls => `<section class="card ${cls}"><div class="card-h"><div><h2>Missões de hoje</h2><span class="rot">${mis.filter(z => z.feita).length} de ${mis.length} feitas · +10 XP cada</span></div></div>
      <ul class="missoes">${mis.map(z => `<li class="${z.feita ? 'ok' : ''}"><button class="mis-ck" data-missao="${z.k}" aria-pressed="${z.feita}" aria-label="${z.feita ? 'Desmarcar' : 'Marcar como feita'}: ${E(z.t)}">${I('check')}</button><div>${z.post ? `<button class="link-t" data-post="${z.post}">${E(z.t)}</button>` : `<span>${E(z.t)}</span>`}</div><em>+${z.xp}</em></li>`).join('')}</ul></section>`;
  const cNivel = cls => `<section class="card ${cls}"><div class="nivel-l"><div><h2>Nível ${nv.n} · ${E(nv.nome)}</h2><span class="rot"><span data-cnt="${x}">${num(x)}</span> XP${nv.prox ? ` · faltam ${num(nv.ate - x)} para ${E(nv.prox)}` : ' · nível máximo'}</span></div><span class="fogo" title="Semanas completas seguidas">${I('flame')}${sequencia()}</span></div>
      <i class="barra grossa"><b style="width:${Math.round(nv.pct * 100)}%"></b></i>
      <div class="conq-mini">${conqs.map(c => `<div class="cm">${I(c.ic)}<span>${E(c.t)}</span></div>`).join('')}<a class="cm mais" href="#conquistas"><b>${CONQ.filter(c => c.ok()).length}/${CONQ.length}</b><span>conquistas</span></a></div></section>`;
  const cProx = cls => `<section class="card ${cls}"><div class="card-h"><div><h2>Próximas peças</h2><span class="rot">As ${prox.length} próximas do cronograma</span></div><a href="#cronograma" class="link">Ver tudo ${I('right')}</a></div>${prox.length ? `<div class="prox-capas">${prox.map(p => `<button class="pc-item" data-post="${p.id}" aria-label="${E(p.titulo)}">${capa(p, { chips:false, quad:true })}<small>${fmtD(p.data)}</small></button>`).join('')}</div>` : vazio('cal', 'Nenhuma peça futura', 'Acrescente ideias do banco ao cronograma.', '<a class="btn sec" href="#ideias">Banco de ideias</a>', 'compacto')}</section>`;
  const l8 = m.slice(-8), mx8 = Math.max(...l8.map(z => +z.alcance), 1), dSeg = u && a ? u.seguidores - a.seguidores : null;
  const cSeg = `<section class="card rosa so-metricas"><div class="card-h"><div><h2>Seguidores</h2></div><span class="pill-b">${E(pf.arroba || '@seuperfil')}</span></div>
      ${u ? `<div class="big-row"><div><span class="big" data-cnt="${u.seguidores}">${num(u.seguidores)}</span><small>seguidores agora</small></div>${dSeg !== null ? `<div><span class="mid">${dSeg >= 0 ? '+' : ''}${num(dSeg)}</span><small>na semana</small></div>` : ''}</div>
      <div class="barras" aria-hidden="true">${l8.map((r, i) => `<i class="${i === l8.length - 1 ? 'ult' : ''}" style="height:${Math.max(3, +r.alcance / mx8 * 100)}%;--k:${i}" title="${fmt(r.data)}: ${num(r.alcance)}"></i>`).join('')}</div><div class="rosa-f"><span>Alcance por semana</span><span>${Math.min(8, m.length)} ${m.length === 1 ? 'semana' : 'semanas'}</span></div>`
      : `<div class="big-row"><div><span class="big">0</span><small>semanas registradas</small></div></div><p class="rosa-vazio">Registre a primeira semana e acompanhe seguidores e alcance crescerem aqui.</p><button class="btn branco sm" data-acao="regmet">${I('plus')}Registrar semana</button>`}</section>`;
  const cAlc = `<section class="card so-metricas"><div class="card-h"><div><h2>Alcance</h2><span class="rot">Última semana registrada</span></div>${u && a ? dChip(delta(+u.alcance, +a.alcance)) : ''}</div>
      ${u ? `<span class="big" data-cnt="${u.alcance}">${num(u.alcance)}</span>${grafLinha(l8.map(r => +r.alcance), { label:'Alcance por semana', vazio:'Com 2 semanas registradas, a curva aparece aqui.' })}
      <div class="mini3"><div><strong data-cnt="${u.salvos}">${num(u.salvos)}</strong><small>salvamentos</small></div><div><strong data-cnt="${u.compart}">${num(u.compart)}</strong><small>compartilhamentos</small></div><div><strong data-cnt="${u.mensagens}">${num(u.mensagens)}</strong><small>mensagens</small></div></div>`
      : vazio('spark', 'A leitura começa com 2 semanas', 'Depois disso, a Libs Production compara formatos e sugere o próximo passo em Insights.', '<a class="btn ghost sm" href="#analytics">Como registrar</a>', 'compacto')}</section>`;
  return cab('', `${saud}, <em>${E(pf.nome.split(' ')[0])}</em>.`, sub, `<span class="semana-pill" style="--c:${fase.cor}">Mês ${fase.n} · ${E(fase.nome)}</span><button class="btn" data-novo="${iso(somaDias(hoje(), 1))}">${I('plus')}Nova peça</button>`, poseSaud) +
  (feitos < passos.length ? `<section class="card passos" aria-label="Primeiros passos"><div class="card-h"><div><h2>Deixe a Libs Production com a sua cara</h2><span class="rot">Primeiros passos · ${feitos} de ${passos.length} · +25 XP cada</span></div><i class="barra" role="progressbar" aria-valuenow="${feitos}" aria-valuemin="0" aria-valuemax="${passos.length}"><b style="width:${feitos / passos.length * 100}%"></b></i></div>
    <div class="passos-l" style="--n:${passos.length}">${passos.map((s, i) => { const [tg, at] = tag(s); return `<${tg} ${at} class="passo-i ${s.ok ? 'ok' : ''} ${i === iAt ? 'atual' : ''}"><span class="passo-n">${s.ok ? I('check') : i + 1}</span><strong>${s.t}</strong><small>${s.d}</small>${s.ok ? '' : '<em>+25 XP</em>'}</${tg}>` }).join('')}</div></section>` : '') +
  (soProduzir() ? `<div class="g12">${cFoco}${cSemana('c5')}</div><div class="g12">${cMissoes('c7')}${cNivel('c5')}</div>${cProx('')}`
    : `<div class="g3 topo">${cSeg}${cAlc}${cSemana('')}</div><div class="g12">${cFoco}${cMissoes('c5')}</div><div class="g12">${cProx('c8')}${cNivel('c4')}</div>`) +
  `<div class="g2"><section class="card"><div class="card-h"><div><h2>Tarefas da semana ${w + 1}</h2><span class="rot">${sem.tarefas.filter((_, i) => C.tarefas[`${w}.${i}`]).length} de ${sem.tarefas.length} · +15 XP cada</span></div></div>
      <ul class="tarefas">${sem.tarefas.map((t, i) => tarefaLi(`${w}.${i}`, t)).join('')}</ul></section>
    <section class="card"><div class="card-h"><div><h2>Stories da semana</h2><span class="rot">Uma ideia por dia</span></div></div><ul class="stories-sem">${P.STORIES_SEMANA.map((s, i) => `<li class="${(new Date().getDay() + 6) % 7 === i ? 'hoje' : ''}"><b>${s.d}</b><span>${E(s.ideia)}</span></li>`).join('')}</ul></section></div>`;
}
let vistaCron = null, mesCal = null, semCal = null, listaN = 6;
function cronograma() {
  if (!vistaCron) vistaCron = innerWidth < 760 ? 'lista' : 'mes';
  const tabs = `<div class="seg" role="group" aria-label="Visão do cronograma">${[['mes', 'Mês', 'cal'], ['semana', 'Semana', 'week'], ['lista', 'Lista', 'list'], ['plano', '6 meses', 'layers']].map(([k, l, ic]) => `<button data-vcron="${k}" aria-pressed="${vistaCron === k}">${I(ic)}${l}</button>`).join('')}</div>`;
  const dica = { mes:'Arraste uma peça para outro dia ou abra a peça e troque a data.', semana:'A semana em detalhe. Arraste entre os dias ou abra a peça.', lista:'Tudo em ordem de data. Mude o dia direto na lista, sem arrastar.', plano:'Uma fase por mês, com metas, tarefas e peças distribuídas.' }[vistaCron];
  const topo = cabP('cronometro', 'Planejamento', 'Cronograma', dica, tabs + `<button class="btn sec" data-acao="ics">${I('download')}Exportar agenda</button>`);
  if (vistaCron === 'plano') return topo + plano6();
  if (vistaCron === 'semana') return topo + semanaV();
  if (vistaCron === 'lista') return topo + listaV();
  if (!mesCal) { const d = hoje(); mesCal = new Date(d.getFullYear(), d.getMonth(), 1) }
  const y = mesCal.getFullYear(), m = mesCal.getMonth(), ini = segunda(new Date(y, m, 1)), cel = [];
  for (let i = 0; i < 42; i++) { const d = somaDias(ini, i); if (i >= 35 && d.getMonth() !== m) break; cel.push(d) }
  const datas = P.DATAS.filter(d => d.m === m + 1);
  return topo + `<div class="cal-top"><div class="cal-mes"><h2>${cap1(MESES[m])} <span>${y}</span></h2><button class="btn sec sq sm" data-mes="-1" aria-label="Mês anterior">${I('left')}</button><button class="btn sec sq sm" data-mes="1" aria-label="Próximo mês">${I('right')}</button><button class="btn ghost sm" data-mes="0">Hoje</button></div>
    <div class="legenda">${STATUS.map(s => `<span><i style="--c:var(--s-${s.id})"></i>${s.nome}</span>`).join('')}<span><i style="--c:var(--warn)"></i>Data comemorativa</span></div></div>
  <div class="cal" role="grid" aria-label="${cap1(MESES[m])} de ${y}"><div class="cal-sem" role="row">${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map(d => `<span role="columnheader">${d}</span>`).join('')}</div><div class="cal-grade">${cel.map(d => { const s = iso(d), ps = C.posts.filter(p => p.data === s), fora = d.getMonth() !== m, hjd = s === iso(hoje()), dt = datas.find(x => x.d === d.getDate() && !fora);
      return `<div class="cal-dia ${fora ? 'fora' : ''} ${hjd ? 'hoje' : ''}" data-drop="${s}" role="gridcell" aria-label="${fmt2(d)}${ps.length ? `, ${ps.length} ${ps.length === 1 ? 'peça' : 'peças'}` : ''}"><div class="cal-dia-h"><span class="cal-n">${d.getDate()}</span><button class="cal-add" data-novo="${s}" aria-label="Nova peça em ${fmt2(d)}">${I('plus')}</button></div>${dt ? `<span class="cal-data" title="${E(dt.t)}">${E(dt.t)}</span>` : ''}
        ${ps.map(p => `<button class="cal-post s-${p.status}" draggable="true" data-drag="${p.id}" data-post="${p.id}" title="${E(p.titulo)} · ${STATUS[STI[p.status]].nome}"><span class="cp-mini">${capa(p, { chips:false })}</span><span class="cp-t"><b>${E(P.FORMATOS[p.formato].curto)}</b><span>${E(p.titulo)}</span></span></button>`).join('')}</div>` }).join('')}</div></div>`;
}
function semanaV() {
  if (!semCal) semCal = segunda(hoje());
  const dias = [...Array(7).keys()].map(i => somaDias(semCal, i)), fim = dias[6], w = C.perfil ? semanaDe(iso(semCal)) : 0;
  return `<div class="cal-top"><div class="cal-mes"><h2>${fmt(semCal, { day:'2-digit', month:'short' })} a ${fmt(fim, { day:'2-digit', month:'short' })} <span>semana ${w + 1}</span></h2><button class="btn sec sq sm" data-semc="-1" aria-label="Semana anterior">${I('left')}</button><button class="btn sec sq sm" data-semc="1" aria-label="Próxima semana">${I('right')}</button><button class="btn ghost sm" data-semc="0">Esta semana</button></div><span class="muted small">${E(P.SEMANAS[Math.min(25, w)]?.tema || '')}</span></div>
  <div class="semana-v">${dias.map(d => { const s = iso(d), ps = C.posts.filter(p => p.data === s), dt = P.DATAS.find(x => x.m === d.getMonth() + 1 && x.d === d.getDate());
    return `<div class="sv-dia ${s === iso(hoje()) ? 'hoje' : ''}" data-drop="${s}"><div class="sv-h"><b>${d.getDate()}</b><small>${DIAS[d.getDay()]}</small></div>${dt ? `<span class="cal-data">${E(dt.t)}</span>` : ''}
      ${ps.map(p => `<button class="sv-post" draggable="true" data-drag="${p.id}" data-post="${p.id}">${capa(p)}<strong>${E(p.titulo)}</strong></button>`).join('')}<button class="sv-add" data-novo="${s}">${I('plus')}Peça</button></div>` }).join('')}</div>`;
}
function listaV() {
  const w0 = semanaAtual(), ini = segunda(dataDe(C.perfil.inicio)), atr = C.posts.filter(atrasada);
  const bloco = (titulo, sub, ps, vazioTxt) => `<section class="ag-sem"><header><strong>${titulo}</strong><small>${sub}</small></header>${ps.map(p => { const d = dataDe(p.data);
    return `<div class="ag-it ${p.data === iso(hoje()) ? 'hoje' : ''}"><span class="ag-dia"><b>${d.getDate()}</b><small>${DIAS[d.getDay()]}</small></span><button class="lp-capa" data-post="${p.id}" aria-label="Abrir ${E(p.titulo)}">${capa(p, { chips:false })}</button><button class="ag-txt" data-post="${p.id}"><span class="lp-meta">${chipF(p.formato)}${stTag(p.status)}</span><strong>${E(p.titulo)}</strong></button><label class="ag-data"><span class="sr">Mudar a data de ${E(p.titulo)}</span><input type="date" value="${p.data}" data-mudadata="${p.id}"></label></div>` }).join('') || `<p class="ag-vazio">${vazioTxt}</p>`}</section>`;
  let h = atr.length ? bloco('Atrasadas', `${atr.length} ${atr.length === 1 ? 'peça' : 'peças'} com a data vencida`, atr, '') : '';
  for (let w = w0; w < Math.min(26, w0 + listaN); w++) { const seg = somaDias(ini, w * 7), ps = C.posts.filter(p => p.semana === w && !atrasada(p));
    h += bloco(`Semana ${w + 1} · ${E(P.SEMANAS[w].tema)}`, `${fmt(seg)} a ${fmt(somaDias(seg, 6))} · ${ps.filter(p => p.status === 'publicado').length}/${ps.length} publicadas`, ps, 'Sem peças nesta semana.') }
  return `<div class="agenda">${h}</div>${w0 + listaN < 26 ? `<div class="mais-f"><button class="btn sec" data-listamais>Mostrar mais 6 semanas</button><span class="rot">Até a semana ${Math.min(26, w0 + listaN)} de 26</span></div>` : ''}`;
}
function plano6() {
  const w0 = semanaAtual();
  return `<div class="mapa">${P.FASES.map(f => { const ps = C.posts.filter(p => P.SEMANAS[p.semana]?.f === f.n), pub = ps.filter(p => p.status === 'publicado').length, at = P.SEMANAS[w0].f === f.n, feito = ps.length && pub === ps.length;
      return `<a href="#fase-${f.n}" data-irfase="${f.n}" class="mapa-n ${at ? 'at' : ''} ${feito ? 'ok' : ''}" style="--c:${f.cor}"><span class="mn-bola">Mês ${f.n}${feito ? ' · completo' : at ? ' · agora' : ''}</span><strong>${f.nome}</strong><small>${pub}/${ps.length} peças</small></a>` }).join('')}</div>
  <div class="fases">${P.FASES.map(f => { const sems = P.SEMANAS.map((s, i) => ({ ...s, i })).filter(s => s.f === f.n), ps = C.posts.filter(p => sems.some(s => s.i === p.semana)), pub = ps.filter(p => p.status === 'publicado').length, at = sems.some(s => s.i === w0);
    return `<section class="card fase ${at ? 'atual' : ''}" id="fase-${f.n}" style="--c:${f.cor}"><div class="fase-cab"><span class="fase-n">${f.n}</span><div><span class="eyebrow">Mês ${f.n}${at ? ' · você está aqui' : ''}</span><h2>${f.nome}</h2><p class="muted small">${E(f.obj)}</p></div><div class="fase-prog"><strong>${pub}/${ps.length}</strong><small>peças publicadas</small><i class="barra"><b style="width:${ps.length ? pub / ps.length * 100 : 0}%"></b></i></div></div>
      <ul class="kpis">${f.kpis.map(k => `<li>${I('flag')}${E(k)}</li>`).join('')}</ul>
      <div class="semanas">${sems.map(s => { const lp = C.posts.filter(p => p.semana === s.i), tf = s.tarefas.filter((_, j) => C.tarefas[`${s.i}.${j}`]).length;
        return `<details class="semana" ${s.i === w0 ? 'open' : ''}><summary><span class="sem-n">Semana ${s.i + 1}</span><strong>${E(s.tema)}</strong><span class="muted">${fmt(somaDias(segunda(dataDe(C.perfil.inicio)), s.i * 7))} · ${lp.filter(p => p.status === 'publicado').length}/${lp.length} peças · ${tf}/${s.tarefas.length} tarefas</span>${I('right', 'ic chev')}</summary>
          <div class="sem-corpo"><div class="plist">${lp.map(linhaPost).join('') || '<p class="muted small">Sem peças nesta semana.</p>'}</div><ul class="tarefas">${s.tarefas.map((t, j) => tarefaLi(`${s.i}.${j}`, t)).join('')}</ul></div></details>` }).join('')}</div></section>` }).join('')}</div>`;
}
let filtroP = { st:'todos', q:'', dens:4 };
function pecas(tipo) {
  const nome = { carrosseis:'Carrosséis', reels:'Reels', outros:'Posts e stories' }[tipo];
  const base = C.posts.filter(p => tipo === 'reels' ? p.formato.startsWith('reels') : tipo === 'outros' ? ['post', 'stories', 'live', 'youtube'].includes(p.formato) : p.formato === 'carrossel');
  const grupos = [['todos', 'Todas', () => true], ['ideia', 'Ideias', p => p.status === 'ideia'], ['prod', 'Em produção', p => ['roteiro', 'producao', 'edicao'].includes(p.status)], ['agendado', 'Programadas', p => p.status === 'agendado'], ['publicado', 'Publicadas', p => p.status === 'publicado']];
  const g = grupos.find(x => x[0] === filtroP.st) || grupos[0], q = filtroP.q.toLowerCase();
  const lista = base.filter(g[2]).filter(p => !q || (p.titulo + ' ' + p.legenda).toLowerCase().includes(q));
  return cab('Criação', nome, `${base.length} ${base.length === 1 ? 'peça' : 'peças'} no plano, da mais próxima para a mais distante.`, `<button class="btn" data-novo="${iso(somaDias(hoje(), 1))}" data-fmt="${tipo === 'reels' ? 'reels' : tipo === 'outros' ? 'post' : 'carrossel'}">${I('plus')}Nova peça</button>`) +
  `<div class="barra-f"><div class="seg" role="group" aria-label="Filtrar por etapa">${grupos.map(([k, l, f]) => `<button data-fst="${k}" aria-pressed="${filtroP.st === k}">${l} <span>${base.filter(f).length}</span></button>`).join('')}</div>
    <label class="busca">${I('search')}<input id="fpq" type="search" placeholder="Buscar por título ou legenda" value="${E(filtroP.q)}" aria-label="Buscar peças"></label>
    <div class="seg dens" role="group" aria-label="Colunas">${[3, 4, 5, 6].map(n => `<button data-dens="${n}" aria-pressed="${filtroP.dens === n}" aria-label="${n} colunas">${'<i></i>'.repeat(n)}</button>`).join('')}</div></div>
  ${lista.length ? `<div class="grade" style="--cols:${filtroP.dens}">${lista.map(p => `<button class="gcard" data-post="${p.id}">${capa(p)}<span class="gc-info"><small class="${atrasada(p) ? 'atraso' : ''}">${fmtD(p.data).toLowerCase()} · semana ${p.semana + 1}</small><strong>${E(p.titulo)}</strong>${p.num ? `<span class="gc-nums"><span><b>${num(p.num.alcance)}</b>alcance</span><span><b>${num(p.num.salvos)}</b>salvos</span></span>` : ''}</span></button>`).join('')}</div>`
    : vazio(q ? 'search' : 'layers', q ? 'Nada encontrado' : 'Nenhuma peça nesta etapa', q ? `Nenhuma peça com “${E(filtroP.q)}”.` : 'Troque o filtro ou crie uma peça nova.', q ? '<button class="btn sec" data-limpabusca>Limpar a busca</button>' : '')}`;
}
let etapaMob = null;
function producao() {
  const w = semanaAtual(), f = window.__pf || 'proximas';
  const lista = C.posts.filter(p => f === 'todas' ? true : f === 'proximas' ? p.semana >= w && p.semana <= w + 2 : p.semana === w);
  if (!etapaMob || !STATUS.some(s => s.id === etapaMob)) etapaMob = (STATUS.find(s => s.id !== 'publicado' && lista.some(p => p.status === s.id)) || STATUS[0]).id;
  return cab('Criação', 'Produção', 'Cada peça anda da ideia ao publicado. Arraste os cartões ou use as setas. Cada avanço rende XP.', `<div class="seg" role="group" aria-label="Período">${[['semana', 'Esta semana'], ['proximas', '3 semanas'], ['todas', 'Tudo']].map(([v, l]) => `<button data-prodf="${v}" aria-pressed="${f === v}">${l}</button>`).join('')}</div>`) +
  `<div class="seg etapas-mob" role="group" aria-label="Etapa">${STATUS.map(s => `<button data-etapa="${s.id}" aria-pressed="${etapaMob === s.id}">${s.nome} <span>${lista.filter(p => p.status === s.id).length}</span></button>`).join('')}</div>
  <div class="kanban mob">${STATUS.map(s => { const l = lista.filter(p => p.status === s.id);
    return `<section class="col ${etapaMob === s.id ? 'vis' : ''}" data-dropst="${s.id}" aria-label="${s.nome}"><div class="col-h"><span class="st st-${s.id}">${s.nome}</span><b>${l.length}</b>${PTS[s.id] ? `<em>+${PTS[s.id]} XP</em>` : ''}</div>
      <div class="col-l">${l.map(p => `<article class="kcard" draggable="true" data-drag="${p.id}"><button class="kc-b" data-post="${p.id}"><span class="kc-capa">${capa(p, { chips:false })}</span><span class="kc-t"><span class="lp-meta">${chipF(p.formato)}<small class="${atrasada(p) ? 'atraso' : ''}">${fmt(p.data)}</small></span><strong>${E(p.titulo)}</strong></span></button>
        <div class="kc-nav">${STI[p.status] > 0 ? `<button data-mover="${p.id}" data-d="-1" aria-label="Voltar para ${STATUS[STI[p.status] - 1].nome}">${I('left')}</button>` : '<span></span>'}${STI[p.status] < 5 ? `<button data-mover="${p.id}" data-d="1" aria-label="Avançar para ${STATUS[STI[p.status] + 1].nome}">${STATUS[STI[p.status] + 1].nome} ${I('right')}</button>` : ''}</div></article>`).join('') || '<p class="vazio-c">Arraste uma peça para cá.</p>'}</div></section>` }).join('')}</div>`;
}
let fId = { area:'todas', formato:'todos', pilar:'todos', q:'', fav:false }, limIdeias = 60;
function ideias() {
  const areas = C.perfil.areas, todas = todasIdeias(areas).map(ideia), usadas = new Set(C.posts.map(p => p.ideia)), q = fId.q.toLowerCase();
  const lista = todas.filter(x => (fId.area === 'todas' || x.area === fId.area) && (fId.formato === 'todos' || x.formato === fId.formato) && (fId.pilar === 'todos' || x.pilar === fId.pilar) && (!fId.fav || C.favoritas.includes(x.id)) && (!q || (x.titulo + ' ' + (x.t || '')).toLowerCase().includes(q)));
  const sel = (k, v, l) => `<button class="chip" data-fid="${k}" data-v="${v}" aria-pressed="${fId[k] === v}">${l}</button>`, vis = lista.slice(0, limIdeias);
  return cab('Criação', 'Banco de ideias', `${num(todas.length)} ideias para as suas áreas. Favorite as melhores e ponha no cronograma com um clique.`) +
  `<div class="filtros"><label class="busca">${I('search')}<input id="fq" type="search" placeholder="Buscar tema ou palavra" value="${E(fId.q)}" aria-label="Buscar ideias"></label>
    <div class="filtros-l"><span class="rot">Área</span><div class="chips">${sel('area', 'todas', 'Todas')}${areas.map(a => sel('area', a, AREA[a].nome)).join('')}<button class="chip" data-favf aria-pressed="${fId.fav}">${I('star')}Favoritas <span class="mono">${C.favoritas.length}</span></button></div></div>
    <div class="filtros-l"><span class="rot">Formato</span><div class="chips">${sel('formato', 'todos', 'Todos')}${['carrossel', 'reels', 'post', 'stories', 'live', 'youtube'].map(f => sel('formato', f, P.FORMATOS[f].curto)).join('')}</div></div>
    <div class="filtros-l"><span class="rot">Pilar</span><div class="chips">${sel('pilar', 'todos', 'Todos')}${Object.entries(P.PILARES).map(([k, p]) => sel('pilar', k, p.nome)).join('')}</div></div></div>
  <p class="contagem" aria-live="polite">Mostrando ${num(vis.length)} de ${num(lista.length)} ideias</p>
  ${lista.length ? `<div class="ideias">${vis.map(x => { const fav = C.favoritas.includes(x.id), us = usadas.has(x.id);
    return `<article class="icard"><div class="ic-top"><span class="lp-meta">${chipF(x.formato)}<small>${P.PILARES[x.pilar].nome}</small></span><button class="fav ${fav ? 'on' : ''}" data-fav="${x.id}" aria-pressed="${fav}" aria-label="${fav ? 'Tirar das favoritas' : 'Favoritar'}">${I('star')}</button></div>
      <h3>${E(x.titulo)}</h3><p class="ic-area">${dot(x.area)}${E(AREA[x.area].nome)}${us ? ' · já no cronograma' : ''}</p>
      <div class="acoes"><button class="btn sm sec" data-addideia="${x.id}">${I('plus')}Cronograma</button><button class="btn sm ghost" data-verideia="${x.id}">Ver roteiro</button></div></article>` }).join('')}</div>
    ${lista.length > vis.length ? `<div class="mais-f"><button class="btn sec" data-maisideias>Mostrar mais ${Math.min(60, lista.length - vis.length)}</button></div>` : ''}`
    : vazio('bulb', 'Nenhuma ideia com esses filtros', fId.fav ? 'Você ainda não favoritou ideias com esses filtros.' : 'Tente outra palavra ou limpe os filtros.', '<button class="btn sec" data-limpaideias>Limpar filtros</button>')}`;
}
let abaRot = 'ganchos', temaG = '';
function roteiros() {
  const pf = C.perfil, a = AREA[pf.principal], tema = temaG || a.temas[0].t, abas = [['ganchos', 'Ganchos'], ['ctas', 'Chamadas finais'], ['estruturas', 'Estruturas'], ['meus', 'Próximos roteiros']];
  let c = '';
  if (abaRot === 'meus') { const w = semanaAtual(), l = C.posts.filter(p => p.semana >= w && p.semana <= w + 3); c = l.length ? `<section class="card"><div class="plist">${l.map(linhaPost).join('')}</div></section>` : vazio('pen', 'Nenhum roteiro nas próximas 4 semanas') }
  if (abaRot === 'ganchos') c = `<label class="campo" style="max-width:420px;margin-bottom:16px">Tema para testar<select id="gt">${pf.areas.flatMap(ar => AREA[ar].temas.map(x => `<option ${x.t === tema ? 'selected' : ''}>${E(x.t)}</option>`)).join('')}</select></label>
    <ol class="glist">${P.GANCHOS.map(g => { const t = g.replace('{t}', tema); return `<li><span>${E(t)}</span><button class="btn sm ghost" data-copy="${E(t)}">${I('copy')}Copiar</button></li>` }).join('')}</ol>`;
  if (abaRot === 'ctas') c = `<ol class="glist">${P.CTAS.map((x, i) => { const t = CTA(a, i); return `<li><span>${E(t)}</span><button class="btn sm ghost" data-copy="${E(t)}">${I('copy')}Copiar</button></li>` }).join('')}</ol><div class="nota">${I('shield')}<span>Convide a salvar, compartilhar e comentar. “Me chame para contratar” soa como captação: veja a tela <a class="link" href="#etica">Ética</a>.</span></div>`;
  if (abaRot === 'estruturas') c = `<div class="estr">${Object.entries(P.FORMATOS).map(([k, f]) => `<button class="card estr-c" data-estr="${k}">${chipF(k)}<h3>${f.nome}</h3><p class="muted small">${f.dur} · cerca de ${f.tempo} min</p></button>`).join('')}</div>`;
  return cabP('anotando', 'Criação', 'Roteiros', '20 fórmulas de gancho, chamadas finais dentro da ética e a estrutura de cada formato.') + `<div class="tabs" role="tablist">${abas.map(([k, l]) => `<button role="tab" data-abarot="${k}" aria-selected="${abaRot === k}">${l}</button>`).join('')}</div>${c}`;
}
function leitura() {
  const pubs = C.posts.filter(p => p.status === 'publicado'), comN = pubs.filter(p => p.num && +p.num.alcance), m = met(), u = m[m.length - 1], a = m[m.length - 2];
  const media = (l, k) => l.length ? l.reduce((s, p) => s + (+p.num[k] || 0), 0) / l.length : 0, nomeF = f => (P.FORMATOS[f]?.nome || f).toLowerCase();
  const porF = {}; comN.forEach(p => { const f = p.formato.startsWith('reels') ? 'reels' : p.formato; (porF[f] ||= []).push(p) });
  const fs = Object.keys(porF), melhorAl = fs.slice().sort((x, y) => media(porF[y], 'alcance') - media(porF[x], 'alcance'))[0], melhorSa = fs.slice().sort((x, y) => media(porF[y], 'salvos') - media(porF[x], 'salvos'))[0];
  let titulo, texto;
  if (comN.length >= 3 && melhorAl && melhorSa) { titulo = melhorAl === melhorSa ? `${P.cap(nomeF(melhorAl))} lidera em alcance e em salvamentos.` : `${P.cap(nomeF(melhorAl))} puxa alcance; ${nomeF(melhorSa)} puxa salvamento.`;
    texto = `Com ${comN.length} peças medidas, ${nomeF(melhorAl)} teve alcance médio de ${num(Math.round(media(porF[melhorAl], 'alcance')))} e ${nomeF(melhorSa)} teve ${num(Math.round(media(porF[melhorSa], 'salvos')))} salvamentos por peça.${u && a ? ` Na última semana, o alcance da conta ${+u.alcance >= +a.alcance ? 'subiu' : 'caiu'} ${String(Math.abs(delta(+u.alcance, +a.alcance))).replace('.', ',')}%.` : ''}` }
  else if (u && a) { const d = delta(+u.alcance, +a.alcance) || 0; titulo = d >= 0 ? `Alcance subiu ${String(d).replace('.', ',')}% na última semana.` : `Alcance caiu ${String(Math.abs(d)).replace('.', ',')}%: hora de testar ganchos.`;
    texto = `A conta alcançou ${num(u.alcance)} pessoas, com ${num(u.salvos)} salvamentos e ${num(u.compart)} compartilhamentos. Registre os números de cada peça publicada para a leitura comparar formatos.` }
  else { titulo = 'A primeira leitura começa com os primeiros números.'; texto = 'Registre a semana em Analytics e os números de cada peça publicada (no painel da peça). Com 2 semanas e 3 peças medidas, a Libs Production compara formatos e pilares e sugere o próximo passo.' }
  const w = semanaAtual(), fase = P.FASES[P.SEMANAS[w].f - 1], seq = sequencia(), func = [], exp = [], temas = [];
  if (seq) func.push(`Constância: ${seq} ${seq === 1 ? 'semana completa' : 'semanas completas seguidas'}.`);
  if (melhorSa) func.push(`${P.cap(nomeF(melhorSa))} é o formato mais salvo: guarde esse molde.`);
  if (u && a && +u.compart > +a.compart) func.push(`Compartilhamentos subiram de ${num(a.compart)} para ${num(u.compart)}.`);
  const pubP = {}; pubs.forEach(p => pubP[p.pilar] = (pubP[p.pilar] || 0) + 1); const topP = Object.entries(pubP).sort((x, y) => y[1] - x[1])[0];
  if (topP) func.push(`Pilar mais publicado: ${P.PILARES[topP[0]].nome} (${topP[1]} ${topP[1] === 1 ? 'peça' : 'peças'}).`);
  if (!func.length) func.push('Ainda sem dados suficientes. Publique as peças da semana e registre os números.');
  if (!pubF('reels')) exp.push('Publique o primeiro reels nesta semana: é o formato que mais leva o perfil a quem não te segue.');
  if (melhorSa && melhorAl && melhorSa !== melhorAl) exp.push(`Transforme o ${nomeF(melhorSa)} mais salvo em ${nomeF(melhorAl)}, com o mesmo tema.`);
  exp.push(`Foco do mês ${fase.n} (${fase.nome}): ${fase.kpis[0].toLowerCase()}.`);
  if (C.metricas.length < 2) exp.push('Registre as métricas por 2 semanas seguidas, sempre no mesmo dia.');
  const usados = new Set(C.posts.map(p => p.ideia)); C.favoritas.filter(f => !usados.has(f)).slice(0, 3).forEach(f => temas.push(ideia(f).titulo));
  todasIdeias([C.perfil.principal]).filter(i => !usados.has(i) && !i.startsWith('g:')).slice(0, Math.max(0, 3 - temas.length)).forEach(i => temas.push(ideia(i).titulo));
  return { titulo, texto, func:func.slice(0, 3), exp:exp.slice(0, 3), temas };
}
const PROMPT_PRINT = `Vou te mandar prints do Instagram (Painel profissional > Insights) da última semana.
Leia os números e me devolva SÓ estas linhas, sem texto extra:
data: AAAA-MM-DD (o último dia da semana)
seguidores: total de seguidores hoje
alcance: contas alcançadas na semana
salvos: salvamentos na semana
compart: compartilhamentos na semana
visitas: visitas ao perfil na semana
mensagens: conversas iniciadas na semana
Se um número não aparecer, escreva 0.`;
const promptAnalise = () => `Sou ${C.perfil.trat === 'advogado' ? 'advogado' : C.perfil.trat === 'estudante' ? 'estudante de Direito' : C.perfil.trat === 'advogada' ? 'advogada' : 'advogado(a)'} de ${(C.perfil.areas || []).map(a => AREA[a].nome).join(', ')} e publico no Instagram ${C.perfil.arroba || ''}.
Estes são os meus números por semana (data; seguidores; alcance; salvos; compartilhamentos; visitas; mensagens):
${met().map(r => [r.data, r.seguidores, r.alcance, r.salvos, r.compart, r.visitas, r.mensagens].join('; ')).join('\n') || '(ainda não registrei)'}
E estas foram as últimas peças publicadas:
${C.posts.filter(p => p.status === 'publicado').slice(-8).map(p => `- ${p.data} · ${P.FORMATOS[p.formato]?.curto || p.formato} · ${p.titulo}${p.num ? ` · alcance ${p.num.alcance || 0}, salvos ${p.num.salvos || 0}` : ''}`).join('\n') || '(nenhuma ainda)'}
Analise: 1) o que está crescendo e o que caiu; 2) quais formatos e temas funcionaram melhor; 3) três ações para a próxima semana, respeitando o Provimento 205/2021 da OAB (sem promessa de resultado nem captação).`;
function comoConectar() {
  return `<section class="card"><div class="card-h"><div><h2>Três jeitos de trazer os números</h2><span class="rot">Nada precisa ser conectado</span></div><button class="btn ghost sm" data-acao="modoproduzir">${I('pen')}Usar só para produzir</button></div>
    <div class="cx3"><div class="cx"><b>À mão, 2 minutos por semana</b><p class="muted">No Instagram: perfil › Painel profissional › Insights › últimos 7 dias. Copie os 6 números, sempre no mesmo dia.</p><button class="btn sm" data-acao="regmet">${I('plus')}Registrar semana</button></div>
      <div class="cx"><b>Com IA, a partir de prints</b><p class="muted">Mande os prints de Insights ao ChatGPT ou ao Claude com o pedido pronto e cole a resposta aqui.</p><div class="acoes"><button class="btn sm sec" data-copy="${E(PROMPT_PRINT)}">${I('copy')}Copiar o pedido</button><button class="btn sm" data-acao="colarmet">${I('upload')}Colar a resposta</button></div></div>
      <div class="cx"><b>Pedir uma análise completa</b><p class="muted">O pedido já vai com os seus números e as peças publicadas. Cole numa IA e receba uma leitura detalhada.</p><button class="btn sm sec" data-copy="${E(promptAnalise())}">${I('copy')}Copiar o pedido de análise</button></div></div>
    <p class="muted small" style="margin-top:14px">A ligação automática com o Instagram depende de conta comercial e da API da Meta. Ela poderá ser ativada quando a Libs Production estiver no servidor da PratFlix.</p></section>`;
}
function insights() {
  const l = leitura(), ini = somaDias(hoje(), -30), pub = C.posts.filter(p => p.status === 'publicado').length, prod = C.posts.filter(p => ['roteiro', 'producao', 'edicao'].includes(p.status)).length, atr = C.posts.filter(atrasada).length;
  return cabP('revisao', 'Desempenho', 'Insights', 'Uma leitura dos seus números e do seu cronograma, refeita sempre que você registra dados.', `<button class="btn sec" data-acao="leitura">${I('refresh')}Refazer a leitura</button>`) +
  `<section class="card leitura"><div class="lt-top"><span>Leitura da Libs</span><span>${fmt(ini, { day:'2-digit', month:'2-digit', year:'numeric' })} a ${fmt(hoje(), { day:'2-digit', month:'2-digit', year:'numeric' })}</span></div>
    <h2>${E(l.titulo)}</h2><p>${E(l.texto)}</p>
    <div class="lt-cols"><div><h3>O que está funcionando</h3><ul>${l.func.map(x => `<li>${E(x)}</li>`).join('')}</ul></div><div><h3>Experimentos</h3><ul>${l.exp.map(x => `<li>${E(x)}</li>`).join('')}</ul></div><div><h3>Próximos temas</h3><ul>${l.temas.map(x => `<li>${E(x)}</li>`).join('')}</ul></div></div></section>
  <div class="g3">${[['Publicadas', pub, `de ${C.posts.length} no plano`, '#publicados'], ['Em produção', prod, 'roteiro, gravação ou revisão', '#producao'], ['Atrasadas', atr, atr ? 'a data passou sem publicar' : 'nenhuma, tudo em dia', '#cronograma']].map(([t, v, s, h]) => `<a class="card kpi" href="${h}"><span class="rot">${t}</span><span class="num">${v}</span><small class="muted">${s}</small></a>`).join('')}</div>` + comoConectar();
}
function publicados() {
  const l = C.posts.filter(p => p.status === 'publicado').sort((a, b) => b.data.localeCompare(a.data)), ord = window.__ord || 'recentes';
  const ls = ord === 'recentes' ? l : l.slice().sort((a, b) => (+b.num?.[ord] || 0) - (+a.num?.[ord] || 0)), comN = l.filter(p => p.num && +p.num.alcance), md = comN.length ? Math.round(comN.reduce((s, p) => s + +p.num.alcance, 0) / comN.length) : 0;
  return cab('Desempenho', 'Publicados', `${l.length} ${l.length === 1 ? 'peça publicada' : 'peças publicadas'}${comN.length ? ` · alcance médio de ${num(md)}` : ''}. Abra uma peça para registrar os números dela.`, l.length ? `<div class="seg" role="group" aria-label="Ordenar">${[['recentes', 'Recentes'], ['alcance', 'Alcance'], ['salvos', 'Salvos'], ['compart', 'Compart.']].map(([k, n]) => `<button data-ord="${k}" aria-pressed="${ord === k}">${n}</button>`).join('')}</div>` : '') +
  (l.length ? `<div class="grade" style="--cols:4">${ls.map(p => `<button class="gcard" data-post="${p.id}">${capa(p, { chips:false })}${p.num && md && +p.num.alcance > md ? '<span class="acima">Acima da média</span>' : ''}<span class="gc-info"><small>${fmt(p.data, { day:'2-digit', month:'short', year:'2-digit' })} · ${E(P.FORMATOS[p.formato].curto)}</small><strong>${E(p.titulo)}</strong>${p.num ? `<span class="gc-nums"><span><b>${num(p.num.alcance)}</b>alcance</span><span><b>${num(p.num.salvos)}</b>salvos</span><span><b>${num(p.num.compart)}</b>compart.</span></span>` : '<span class="gc-nums">Sem números ainda</span>'}</span></button>`).join('')}</div>`
    : `<section class="card">${vazio('send', 'Nenhuma peça publicada ainda', 'Quando uma peça chegar em “Publicado”, ela aparece aqui com os números.', '<a class="btn" href="#producao">Ir para a Produção</a>')}</section>`);
}
let perA = 8;
function analytics() {
  const m = met(), cur = m.slice(-perA), prev = m.slice(-perA * 2, -perA), soma = (l, k) => l.reduce((s, r) => s + (+r[k] || 0), 0);
  const novos = l => l.length > 1 ? (+l[l.length - 1].seguidores) - (+l[0].seguidores) : 0;
  const kpis = [['Alcance', soma(cur, 'alcance'), prev.length ? soma(prev, 'alcance') : null], ['Salvamentos', soma(cur, 'salvos'), prev.length ? soma(prev, 'salvos') : null], ['Compartilhamentos', soma(cur, 'compart'), prev.length ? soma(prev, 'compart') : null], ['Seguidores novos', novos(cur), prev.length > 1 ? novos(prev) : null]];
  const u = m[m.length - 1];
  if (!C.metricas.length) return cabP('meta', 'Desempenho', 'Analytics', 'Seus números semana a semana, em gráficos e tabela.') + `<section class="card" style="margin-bottom:16px">${vazio('chart', 'Nenhuma semana registrada', 'Comece pelos números desta semana. Em 2 semanas, os gráficos e a leitura de Insights aparecem.', `<button class="btn" data-acao="regmet">${I('plus')}Registrar a primeira semana</button>`)}</section>` + comoConectar();
  return cabP('meta', 'Desempenho', 'Analytics', `${E(C.perfil.arroba || '')}${u ? ` · ${num(u.seguidores)} seguidores` : ''} · ${m.length} ${m.length === 1 ? 'semana registrada' : 'semanas registradas'}`, `<div class="seg" role="group" aria-label="Período">${[4, 8, 12, 26].map(n => `<button data-per="${n}" aria-pressed="${perA === n}">${n} sem.</button>`).join('')}</div><button class="btn" data-acao="regmet">${I('plus')}Registrar semana</button>`) +
  `<div class="g4">${kpis.map(([t, v, p]) => `<section class="card kpi"><span class="rot">${t}</span><div class="kpi-v"><span class="num">${num(v)}</span>${p !== null ? dChip(delta(v, p)) : ''}</div><small class="muted">${p !== null ? `Período anterior: ${num(p)}` : 'Compara quando houver o período anterior'}</small></section>`).join('')}</div>
  <section class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>Alcance e visitas ao perfil</h2><span class="rot">Por semana · linha cheia: alcance · tracejada: visitas</span></div></div>${grafDuplo(cur)}</section>
  <section class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>Semanas registradas</h2><span class="rot">Da mais recente para a mais antiga</span></div></div><div class="tab-w"><table><thead><tr><th>Semana</th><th>Seguidores</th><th>Alcance</th><th>Salvos</th><th>Compart.</th><th>Visitas</th><th>Mensagens</th><th><span class="sr">Ações</span></th></tr></thead><tbody>${m.slice().reverse().map(r => `<tr><td>${fmt(r.data)}</td>${['seguidores', 'alcance', 'salvos', 'compart', 'visitas', 'mensagens'].map(k => `<td>${num(r[k])}</td>`).join('')}<td><button class="btn ghost sq sm" data-delmet="${r.data}" aria-label="Apagar a semana de ${fmt(r.data)}">${I('trash')}</button></td></tr>`).join('')}</tbody></table></div></section>
  <section class="card"><div class="card-h"><div><h2>Perguntas para a revisão do mês</h2></div></div><ol class="fix"><li><b>O que mais foi salvo?</b><span>Repita o formato e o tema com outra abordagem.</span></li><li><b>O que mais foi compartilhado?</b><span>Esse assunto conversa com quem ainda não te segue.</span></li><li><b>De onde vieram as mensagens?</b><span>É o assunto que gera confiança.</span></li><li><b>O que não funcionou?</b><span>Troque o gancho e a capa antes de desistir do tema.</span></li></ol></section>`;
}
function grafDuplo(l) {
  if (l.length < 2) return `<div class="graf-vazio alto">${I('chart')}<span>Registre pelo menos 2 semanas para ver o gráfico.</span></div>`;
  const W = 900, H = 260, pl = 54, pb = 28, max = Math.max(...l.map(r => Math.max(+r.alcance, +r.visitas)), 1), x = i => pl + i * ((W - pl - 14) / (l.length - 1)), y = v => H - pb - (v / max) * (H - pb - 14);
  const path = k => l.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(+r[k]).toFixed(1)}`).join(' ');
  const ticks = [0, .5, 1].map(t => Math.round(max * t));
  return `<svg class="graf2" viewBox="0 0 ${W} ${H}" role="img" aria-label="Alcance e visitas por semana">${ticks.map(t => `<line x1="${pl}" x2="${W - 10}" y1="${y(t)}" y2="${y(t)}" class="g-grid"/><text x="${pl - 8}" y="${y(t) + 4}" text-anchor="end" class="g-tx">${t >= 1000 ? (t / 1000).toFixed(1).replace('.', ',') + ' mil' : t}</text>`).join('')}
    ${l.map((r, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="g-tx">${fmt(r.data)}</text>`).join('')}
    <path d="${path('alcance')} L${x(l.length - 1)},${H - pb} L${pl},${H - pb} Z" class="g-area"/><path d="${path('alcance')}" class="g-l1"/><path d="${path('visitas')}" class="g-l2"/>
    ${l.map((r, i) => `<circle cx="${x(i)}" cy="${y(+r.alcance)}" r="${i === l.length - 1 ? 5 : 3.5}" class="g-pt"><title>${fmt(r.data)}: ${num(r.alcance)} de alcance, ${num(r.visitas)} visitas</title></circle>`).join('')}</svg>`;
}
function conquistas() {
  const nv = nivel(), x = xp(), ok = CONQ.filter(c => c.ok()).length;
  return cabP('podio', 'Desempenho', 'Conquistas', 'Cada etapa vale XP: roteiros, publicações, tarefas, números registrados e missões do dia.') +
  `<section class="card nivel-g" style="margin-bottom:16px"><span class="ng-n">${nv.n}</span><div><span class="rot">Nível ${nv.n} de ${NIVEIS.length}</span><h2>${E(nv.nome)}</h2><p>${num(x)} XP${nv.prox ? ` · faltam ${num(nv.ate - x)} XP para ${E(nv.prox)}` : ' · nível máximo'}</p></div><span class="fogo" title="Semanas completas seguidas">${I('flame')}${sequencia()} ${sequencia() === 1 ? 'semana' : 'semanas'} seguidas</span><i class="barra grossa"><b style="width:${Math.round(nv.pct * 100)}%"></b></i></section>
  <div class="niveis">${NIVEIS.map((n, i) => `<div class="nv ${i + 1 < nv.n ? 'ok' : i + 1 === nv.n ? 'at' : ''}"><span>${i + 1 < nv.n ? I('check') : i + 1}</span><strong>${n[1]}</strong><small>${num(n[0])} XP</small></div>`).join('')}</div>
  <section class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>Conquistas</h2><span class="rot">${ok} de ${CONQ.length} desbloqueadas</span></div></div><div class="badges">${CONQ.map(c => { const k = c.ok(); return `<div class="badge ${k ? 'ok' : ''}"><span class="bd-ic">${I(k ? c.ic : 'lock')}</span><strong>${c.t}</strong><small>${c.d}</small></div>` }).join('')}</div></section>
  <section class="card"><div class="card-h"><div><h2>Como ganhar XP</h2></div></div><div class="xp-tab">${[['Peça em Roteiro', 10], ['Em gravação ou criação', 20], ['Em revisão', 30], ['Programada', 40], ['Publicada', 60], ['Tarefa do cronograma', 15], ['Missão do dia', 10], ['Primeiro passo', 25], ['Semana de métricas', 30], ['Semana completa', 50]].map(([t, v]) => `<div><span>${t}</span><b>+${v}</b></div>`).join('')}</div></section>`;
}
function contas() {
  const lista = S.contas.filter(c => c.perfil);
  return cab('Marca', 'Contas', 'Cada perfil tem cronograma, números e identidade próprios. Troque de conta pelo seletor no alto da barra lateral.') +
  `<div class="g3">${lista.map(c => { const m = c.metricas.slice().sort((a, b) => a.data.localeCompare(b.data)), u = m[m.length - 1], pub = c.posts.filter(p => p.status === 'publicado').length;
    return `<section class="card conta" style="--c:${c.cor}"><div class="ct-top">${av(c, 'grande')}<div><strong>${E(c.perfil.marca || c.perfil.nome)}</strong><small>${E(c.perfil.arroba || 'sem @')}</small></div><span class="on-dot ${c.id === C.id ? 'on' : ''}">${c.id === C.id ? 'Aberta' : ''}</span></div>
      <div><span class="num-g" style="font-size:38px">${u ? num(u.seguidores) : '—'}</span><span class="rot" style="display:block">Seguidores</span></div>
      <div class="mini3"><div><strong>${c.posts.length}</strong><small>peças</small></div><div><strong>${pub}</strong><small>publicadas</small></div><div><strong>${c.perfil.areas.length}</strong><small>${c.perfil.areas.length === 1 ? 'área' : 'áreas'}</small></div></div>
      <div class="ct-f"><div class="cores mini" role="group" aria-label="Cor da conta">${CORES.map(k => `<button class="cor ${c.cor === k ? 'on' : ''}" style="--c:${k}" data-corconta="${c.id}" data-k="${k}" aria-label="Cor ${k}" aria-pressed="${c.cor === k}"></button>`).join('')}</div>
        <div class="ct-b">${lista.length > 1 ? `<button class="btn perigo-l sm" data-delconta="${c.id}">Remover</button>` : ''}${c.id === C.id ? '' : `<button class="btn sm tinta" data-conta="${c.id}">Abrir ${I('right')}</button>`}</div></div></section>` }).join('')}
    <button class="card conta add" data-acao="novaconta"><span class="ic-bola">${I('plus')}</span><strong>Adicionar conta</strong><small>Outro perfil, com plano e identidade próprios</small></button></div>`;
}
// Bios: usam o tratamento (advogado/advogada/estudante) e o número da OAB do cadastro.
function bios() {
  const pf = C.perfil, a = AREA[pf.principal], outras = pf.areas.filter(x => x !== pf.principal).map(x => AREA[x].nome), cid = pf.cidade || 'Sua cidade/UF', areasTxt = [a.nome, ...outras].join(' e ');
  const prof = pf.trat === 'advogado' ? 'Advogado' : pf.trat === 'advogada' ? 'Advogada' : (pf.trat === 'estudante' || pf.tempo === 'estudante') ? 'Estudante de Direito' : 'Advocacia', oab = pf.oab || (prof.startsWith('Estudante') ? '' : 'OAB/UF 00.000'), oabL = oab ? ` · ${oab}` : '';
  return [`${prof} | ${areasTxt}\nExplico seus direitos em linguagem simples\n${cid}${oabL}\nConteúdos e contato ↓`, `${a.nome} sem juridiquês\n${prof} em ${cid}\nToda semana: dúvidas, passos e mitos sobre ${a.nome.toLowerCase()}${oab ? `\n${oab}` : ''}`, `${pf.nome} · ${prof}\n${areasTxt} para ${pf.publico?.includes('empresas') ? 'empresas e empreendedores' : 'pessoas e famílias'}\n${cid} · presencial e online${oabL}`];
}
const DEST_IC = { 'Sobre mim':'users', 'Dúvidas':'help', 'Conteúdos':'layers' };
function identidade() {
  const pf = C.perfil, k = pf.estilos?.[0], e = k && achaEst(k), e2 = pf.estilos?.[1] && achaEst(pf.estilos[1]);
  const dest = ['Sobre mim', ...pf.areas.flatMap(a => AREA[a].destaques.slice(0, pf.areas.length > 2 ? 1 : 2).map(d => ({ d, ic:AREA[a].ic }))), 'Dúvidas', 'Conteúdos'].slice(0, 7).map(x => typeof x === 'string' ? { d:x, ic:DEST_IC[x] } : x);
  const amostra = C.posts.filter(p => p.formato === 'carrossel' || p.formato === 'post').slice(0, 4);
  return cab('Marca', 'Identidade', 'A cor da marca e o estilo das artes. Capas do cronograma, prévias e modelos seguem estas escolhas.') +
  `<div class="g12"><section class="card c5"><div class="card-h"><div><h2>Cor da marca</h2><span class="rot">Botões, seleções e barras de progresso</span></div></div><div class="cores" role="group" aria-label="Cor da marca">${CORES.map(c => `<button class="cor ${C.cor === c ? 'on' : ''}" style="--c:${c}" data-corconta="${C.id}" data-k="${c}" aria-label="Cor ${c}" aria-pressed="${C.cor === c}"></button>`).join('')}<label class="cor arco" title="Outra cor"><span class="sr">Escolher outra cor</span><input type="color" id="corlivre" value="${C.cor}"></label></div>
      <div class="card-h" style="margin:24px 0 12px"><div><h2>Estilo das artes</h2><span class="rot">${e ? `${E(NOME_COL[e.col])}${e2 ? ` · segundo estilo: ${E(nomeEst(e2))}` : ''}` : 'Nenhum escolhido'}</span></div></div>
      <div class="est-atual">${e ? `<span class="th" style="--s:.22">${e.serie ? thumbEstilo('editorial', e.i, pf, e.serie) : thumbEstilo(e.col, e.i, pf)}</span>` : ''}<div style="display:grid;gap:8px;min-width:0;flex:1"><strong>${e ? E(nomeEst(e)) : 'Capas no estilo simples'}</strong><span class="muted small">${e ? 'As capas do cronograma usam este estilo. Cores, fotos e textos se ajustam em Modelos.' : 'Escolha um estilo para as capas ganharem a cara da sua marca.'}</span><div class="acoes"><button class="btn sm" data-acao="estilos">${I('palette')}${e ? 'Trocar estilo' : 'Escolher estilo'}</button><a class="btn sm sec" href="#modelos">Abrir Modelos</a></div></div></div></section>
    <section class="card c7"><div class="card-h"><div><h2>Como as capas ficam</h2><span class="rot">As próximas peças, já no seu estilo</span></div><a class="link" href="#carrosseis">Ver peças ${I('right')}</a></div>${amostra.length ? `<div class="prev-grade">${amostra.map(p => `<button data-post="${p.id}" aria-label="${E(p.titulo)}">${capa(p, { chips:false })}</button>`).join('')}</div>` : vazio('image', 'Sem carrosséis no plano')}</section></div>
  <div class="g2"><section class="card"><div class="card-h"><div><h2>Bio pronta para usar</h2><span class="rot">Até 150 caracteres</span></div><button class="btn ghost sm" data-acao="editarperfil">${I('pen')}Editar dados</button></div>${pf.oab ? '' : '<p class="muted small">Sem número da OAB no cadastro: troque “OAB/UF 00.000” pelo seu.</p>'}${bios().map(b => `<div class="bio"><pre>${E(b)}</pre><div class="bio-f"><small class="${b.length > 150 ? 'longo' : 'muted'}">${b.length}/150 caracteres</small><button class="btn sm ghost" data-copybio="${E(b)}">${I('copy')}Copiar</button></div></div>`).join('')}</section>
    <section class="card"><div class="card-h"><div><h2>Destaques sugeridos</h2><span class="rot">Capas redondas dos stories fixos</span></div></div><div class="dest">${dest.map(d => `<div class="dest-i"><span>${I(d.ic || 'star')}</span><small>${E(d.d)}</small></div>`).join('')}</div>
      <h3>3 posts para fixar</h3><ol class="fix"><li><b>Apresentação</b><span>Quem você é, para quem fala e o que publica.</span></li><li><b>O conteúdo mais salvo</b><span>Um carrossel educativo da área principal.</span></li><li><b>Um passo a passo</b><span>O procedimento que mais gera dúvidas.</span></li></ol></section></div>`;
}
let abaEst = 'design';
function estudio() {
  const g = P.GUIAS[abaEst];
  const fig = abaEst === 'video' ? `<figure class="card safe"><svg viewBox="0 0 270 480" role="img" aria-label="Zona segura de um vídeo 9:16"><rect x="1" y="1" width="268" height="478" rx="16" class="sz-out"/><rect x="1" y="1" width="268" height="62" class="sz-no"/><rect x="1" y="374" width="268" height="105" class="sz-no"/><rect x="238" y="63" width="31" height="311" class="sz-no"/><rect x="24" y="80" width="200" height="280" rx="10" class="sz-ok"/><text x="124" y="215" text-anchor="middle" class="sz-t">área segura</text><text x="124" y="233" text-anchor="middle" class="sz-s">título e legendas aqui</text><text x="135" y="36" text-anchor="middle" class="sz-s">250 px · nome e botões</text><text x="135" y="430" text-anchor="middle" class="sz-s">420 px · legenda do app</text></svg><figcaption class="muted">Vídeo 1080×1920: deixe livres o topo, a base e a lateral direita.</figcaption></figure>` : '';
  return cab('Marca', 'Estúdio', 'Guias práticos de design, gravação, edição e rotina, com medidas e listas de conferência.') + `<div class="tabs" role="tablist">${Object.entries(P.GUIAS).map(([k, x]) => `<button role="tab" data-abaest="${k}" aria-selected="${abaEst === k}">${x.titulo}</button>`).join('')}</div>
  <div class="guia ${fig ? 'com-fig' : ''}"><div class="guia-l">${g.secoes.map(s => `<section class="card"><div class="card-h"><div><h2>${E(s.h)}</h2></div></div><ul class="lista-ok">${s.itens.map(i => `<li>${I('check')}<span>${E(i)}</span></li>`).join('')}</ul></section>`).join('')}</div>${fig}</div>`;
}
function etica() {
  return cabP('etica', 'Marca', 'Ética', 'Cole o texto do post, do roteiro ou da legenda. A Libs Production aponta trechos que costumam contrariar o Provimento 205/2021 e o Código de Ética da OAB.') +
  `<div class="g12"><section class="card c7"><div class="card-h"><div><h2>Verificador de texto</h2><span class="rot">O resultado aparece enquanto você digita</span></div></div><label class="sr" for="etx">Texto para verificar</label><textarea id="etx" rows="10" placeholder="Cole aqui a legenda, o roteiro ou o texto do post."></textarea><div id="eres" class="eres"></div><p class="muted small" style="margin-top:12px">O verificador procura padrões comuns e não substitui a sua leitura das normas da OAB.</p></section>
    <div class="coluna c5"><section class="card"><div class="card-h"><div><h2>Pode</h2></div></div><ul class="lista-ok">${P.ETICA_PODE.map(x => `<li>${I('check')}<span>${E(x)}</span></li>`).join('')}</ul></section><section class="card"><div class="card-h"><div><h2>Não pode</h2></div></div><ul class="lista-no">${P.ETICA_NAO.map(x => `<li>${I('close')}<span>${E(x)}</span></li>`).join('')}</ul></section></div></div>`;
}
/* ---------- modelos de posts (15 identidades) ---------- */
const GRUPOS = [['carrossel', 'Carrosséis', 'layers'], ['unica', 'Tela única', 'image'], ['stories', 'Stories e destaques', 'cam'], ['extras', 'Mais ideias', 'spark']];
let abaMod = 'carrossel', ed = null, verTodos = false;
const mstate = () => { const m = (C.modelos ||= { col:'editorial', idt:{}, txt:{}, fotos:{} }); if (typeof m.idt !== 'object' || !m.idt) m.idt = m.idt ? { classica:m.idt } : {}; m.col ||= 'classica'; if (!COLS[m.col]) m.col = 'editorial'; m.fotos ||= {}; m.txt ||= {}; return m };
const MC = () => COLS[mstate().col] || COLS.editorial;
const PADRAO = window.FOTOS_PADRAO || {};
const fotosEf = () => { const F = mstate().fotos; return { f1:F.f1 || PADRAO.f1, f2:F.f2 || F.f1 || PADRAO.f2 || PADRAO.f1, f3:F.f3 || F.f1 || PADRAO.f3 || PADRAO.f1 } };
const estDe = tid => ({ cores:{}, tk:1, fz:1, fx:50, fy:50, grao:true, ...(mstate().estilo?.[tid] || {}) });
function comCores(idt, ov, col = mstate().col) {
  if (!ov || !Object.keys(ov).length) return idt; const c = { ...idt.c, ...ov };
  if (col === 'editorial') {
    if (ov.cl) c.ink = lum(c.cl) > .4 ? (lum(idt.c.ink) < .2 ? idt.c.ink : '#1A1A1A') : '#FFFFFF';
    if (ov.es) c.on = lum(c.es) > .45 ? '#1A1A1A' : '#FFFFFF';
    if (ov.ac) { c.aon = lum(c.ac) > .45 ? '#1A1A1A' : '#FFFFFF'; c.hcl = lum(c.ac) > .6 ? c.ink : c.ac; c.hca = c.aon }
    if (ov.ac2 || ov.es || ov.ac) c.hce = lum(c.es) < .3 ? (lum(c.ac2) > .25 ? c.ac2 : '#FFFFFF') : c.ac;
  } else if (ehX(col) && typeof COLS[col].comCores === 'function') return COLS[col].comCores(idt, ov);
  else {
    if (ov.bg) { c.ink = lum(c.bg) > .4 ? '#141414' : '#F5F5F5'; c.mu = lum(c.bg) > .4 ? '#555555' : '#BBBBBB'; c.sf = lum(c.bg) > .4 ? '#FFFFFF' : '#1E1E1E' }
    if (ov.cbg) c.cink = lum(c.cbg) > .4 ? '#141414' : '#F5F5F5';
    if (ov.ac) c.on = lum(c.ac) > .45 ? '#141414' : '#FFFFFF';
  }
  return { ...idt, c };
}
const idtRec = () => MC().IDT.find(i => (i.ideal || []).includes(C.perfil.principal)) || MC().IDT[0];
const idtAtual = () => MC().IDT.find(i => i.id === mstate().idt[mstate().col]) || idtRec();
const idtCol = col => COLS[col].IDT.find(i => i.id === mstate().idt[col]) || COLS[col].IDT.find(i => (i.ideal || []).includes(C.perfil?.principal)) || COLS[col].IDT[0];
const handle = () => { const a = (C.perfil.arroba || '').trim(); return a ? (a.startsWith('@') ? a : '@' + a) : '@seuperfil' };
function setK(o, k, v) { const ks = k.split('.'); let x = o; ks.slice(0, -1).forEach((z, i) => { x = x[z] ??= (/^\d+$/.test(ks[i + 1]) ? [] : {}) }); x[ks.at(-1)] = v }
function dadosMod(tid) { const m = mstate(); if (m.dados?.[tid]) return JSON.parse(JSON.stringify(m.dados[tid])); const base = JSON.parse(JSON.stringify(MC().PACKS[tid])), ov = m.txt[tid] || {}; Object.entries(ov).forEach(([k, v]) => setK(base, k, v)); return base }
const materializa = tid => { const m = mstate(); m.dados ||= {}; if (!m.dados[tid]) { m.dados[tid] = dadosMod(tid); delete m.txt[tid] } return m.dados[tid] };
/* ---------- variações de capa, paletas, fontes, destaques e elementos (window.VARIA) ---------- */
const VA = window.VARIA;
// Pares de fonte e destaques do editor: os da coleção em VARIA; nas extras sem entrada própria, os que a coleção declara (FONTES_ALT, HL) ou os do Ateliê.
const fontesColDe = col => (VA?.FONTES_COL[col] || (ehX(col) && (COLS[col].FONTES_ALT || VA?.FONTES_COL.atelie)) || []).filter(id => VA?.FONTES[id]);
const dqDe = col => VA?.DQ_COL[col] || (ehX(col) && VA ? (COLS[col].HL || VA.DQ_COL.atelie || []).filter(x => VA.DQ_NOME[x]) : []);
const CAPA_TIDS = { escritorio:['o1', 'o2', 'o3', 'o4'], atelie:['a1', 'a2', 'a3', 'a4', 'a5', 'a7', 'a8'], classica:['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'c16', 's1'] };
const VAR_COL = col => col === 'classica' ? ['tipo', 'invertida', 'moldura', 'citacao', 'pergunta', 'manchete'] : VA.V.map(v => v.id);
const VAR_ST_ED = ['foto', 'tipo', 'invertida', 'moldura', 'citacao', 'pergunta'];
// Variações que um modelo aceita. Editorial no feed: as composições de capa da própria coleção; nos stories: as comuns.
const capaTids = {};
function variacoesDe(col, tid, d, sl) {
  if (!VA) return [];
  if (col === 'editorial') { const s0 = d?.s?.[0]; if (!s0) return []; if (s0.t === 'capa') return COLS.editorial.CAPAS.map(([id, nome]) => ({ id, nome, ed:true }));
    return s0.t === 'story' && s0.v === 'bastidor' ? [{ id:'nativa', nome:'Original' }, ...VAR_ST_ED.map(id => ({ id, nome:VA.VID[id].nome }))] : [] }
  if (capasX(col)) { const L = capasX(col), tem = sl ? roteiroTemCapa(col, tid, sl) : (capaTids[col + tid] ??= roteiroTemCapa(col, tid, COLS[col].slides(tid, { idt:COLS[col].IDT[0], d:clone(COLS[col].PACKS?.[tid] || {}), fotos:{} })));
    return tem ? ordemCapas(L).map(id => ({ id, nome:L.find(x => x[0] === id)[1], x:true })) : [] }
  if (!(CAPA_TIDS[col] || []).includes(tid)) return [];
  return [{ id:'nativa', nome:'Original' }, ...VAR_COL(col).map(id => ({ id, nome:VA.VID[id].nome }))];
}
// Primeira tela é capa? (as coleções extras marcam a capa com a classe <prefixo>-capa na raiz)
const roteiroTemCapa = (col, tid, sl) => { const p = prefX(col), cl = (sl?.[0] || '').match(/class="mx ([^"]*)"/)?.[1] || ''; return !!cl && (new RegExp(`\\b${p}-capa\\b`).test(cl) || !new RegExp(`\\b${p}-(meio|miolo)\\b`).test(cl)) };
const vAtual = (col, st, d, idt) => { if (capasX(col, idt)) { const L = capasX(col, idt); return st.v && L.some(x => x[0] === st.v) ? st.v : capaPadraoX(col, idt || idtAtual()) }
  return col === 'editorial' && d?.s?.[0]?.t === 'capa' ? d.s[0].v : (st.v || 'nativa') };
function fontesAlt(id) { const u = id === 'caveat' ? 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap' : VA?.fonteURL(id); if (!u || fontesOk.has(u)) return; fontesOk.add(u); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; document.head.append(l) }
// Identidade com a paleta pronta, as cores personalizadas, o par de fontes e o destaque escolhidos.
function idtEf(col, idt, st) {
  let o = idt;
  if (VA && st.paleta && st.paleta !== 'id') { const c = VA.paleta(idt, col, st.paleta); if (c) o = { ...o, c:{ ...o.c, ...c } } }
  if (st.cores && Object.keys(st.cores).length) o = comCores(o, st.cores, col);
  if (VA && st.fonte && VA.FONTES[st.fonte]) { o = { ...o, f:VA.fonte(col, st.fonte, o.f) }; fontesAlt(st.fonte) }
  if (st.dq && dqDe(col).includes(st.dq)) { o = { ...o, hl:st.dq }; if (['manuscrita', 'caneta'].includes(st.dq)) fontesAlt('caveat') }
  return o;
}
// Texto da capa para as variações comuns (e as chaves editáveis).
function dadosCapa(col, idt, d) {
  const ex = idt.ex || {};
  if (col === 'editorial') { const s = d.s[0]; return { d:{ tag:d.area || '', titulo:s.pre ? `${s.pre}\n${s.titulo}` : s.titulo, sub:s.sub || '' }, k:{ tag:'area', titulo:s.pre ? '' : 's.0.titulo', sub:'s.0.sub' }, area:d.area || '' } }
  return { d:{ tag:d.tag || ex.tag || d.area || '', titulo:d.titulo || ex.titulo || '', sub:d.sub || ex.sub || '' }, k:{ tag:'tag', titulo:'titulo', sub:'sub' }, area:d.area || d.tag || ex.tag || '' };
}
function capaVar(col, v, idt, st, dc, o = {}) {
  if (st.dq && ['manuscrita', 'caneta'].includes(idt.hl)) fontesAlt('caveat');
  return VA.slide(v, { T:VA.fichas(col, idt), d:dc.d, k:o.edit ? dc.k : {}, fotos:fotosEf(), nome:C.perfil.nome, handle:handle(), story:o.story, n:o.n || 1, el:st.el, al:st.al, edit:o.edit, area:dc.area, temFoto:col !== 'classica', hl:idt.hl });
}
// Troca a primeira tela pela variação escolhida (quando o modelo tem capa e a variação é comum).
function comVar(col, tid, sl, ie, st, d, edit) {
  const v = st.v; if (!VA || !v || v === 'nativa' || !sl.length || capasX(col)) return sl;
  const lv = variacoesDe(col, tid, d); if (!lv.some(x => x.id === v && !x.ed)) return sl;
  const out = sl.slice(); out[0] = capaVar(col, v, ie, st, dadosCapa(col, ie, d), { story:sl[0].includes(' story '), n:sl.length, edit }); return out;
}
const classesEl = (st, col) => `${Object.entries(st.el || {}).filter(([, on]) => on === false).map(([k]) => 'el-sem-' + k).join(' ')}${st.al === 'c' && col === 'classica' ? ' al-c' : ''} `;
function slidesDe(tid, idt, edit = false) {
  const st = estDe(tid), col = mstate().col, ie = idtEf(col, idt, st), d = dadosMod(tid), aj = `--tk:${st.tk};--fx:${st.fx}%;--fy:${st.fy}%;--fz:${st.fz};`, ce = classesEl(st, col);
  const sl = comVar(col, tid, MC().slides(tid, { idt:ie, d, edit, handle:handle(), nome:C.perfil.nome, fotos:fotosEf(), ...(capasX(col) ? { v:vAtual(col, st, d, idt) } : {}) }), ie, st, d, edit);
  return sl.map(h => h.replace('style="', 'style="' + aj).replace('class="mx ', `class="mx ${st.grao ? '' : 'sem-grao '}${ce}`));
}
const tipoTh = h => h.includes(' story ') ? 'story' : h.includes(' quad ') ? 'quad' : '';
function modelos() {
  fontesCol(mstate().col);
  const idt = idtAtual(), rec = idtRec(), minhasS = (C.perfil.estilos || []).filter(k => k.startsWith('serie:')).map(k => k.slice(6)), lista = MC().TPL.filter(t => t.grupo === abaMod).sort((a, b) => minhasS.includes(b.id) - minhasS.includes(a.id));
  const comFoto = mstate().col !== 'classica', m = mstate(), F = m.fotos, meus = (C.perfil.estilos || []).map(achaEst).filter(Boolean);
  const fotosBox = comFoto ? `<div class="fotos-box">${['f1', 'f2', 'f3'].map((k, i) => { const u = F[k] || (i && F.f1) || PADRAO[k]; return `<label class="fb ${F[k] ? 'sua' : ''}" style="${u ? `background-image:url(${u})` : ''}" title="Foto ${i + 1}">${u ? '' : I('cam')}<span>${i + 1}</span><input type="file" accept="image/*" data-upfoto="${k}" class="sr" aria-label="Trocar a foto ${i + 1}"></label>` }).join('')}<div><b>${F.f1 ? 'Suas fotos estão nos modelos' : 'Ponha as suas fotos'}</b><p class="muted small">${F.f1 ? 'A foto 1 entra onde não houver a 2 ou a 3. ' : 'Toque em 1, 2 ou 3 para escolher. '}Ficam só neste navegador.${Object.keys(F).length ? ' <button class="link" data-delfoto="todas">Tirar as minhas fotos</button>' : ''}</p></div></div>` : '';
  const atual = chEst(m.col, idt.id), chE = e => e.serie ? 'serie:' + e.serie : chEst(e.col, e.i.id), ativo = e => e.serie ? m.col === 'editorial' : chE(e) === atual, foraDosMeus = meus.length && !meus.some(ativo);
  const am = i => { const c = i.c || {}, f = i.f || {};
    if (m.col === 'editorial') return `<span class="idt-am" style="background:${c.es};color:${c.on}"><b style="font-family:${f.d};font-weight:${f.dw};letter-spacing:${f.dl}">Aa<em style="font-family:${f.s};font-style:${f.it ? 'italic' : 'normal'};font-weight:400;color:${c.hce};margin-left:4px">a</em></b><i>${[c.cl, c.ac, c.ac2].map(x => `<span style="background:${x}"></span>`).join('')}</i></span>`;
    if (ehX(m.col) || !(c.cbg || c.bg)) return `<span class="th" style="--s:.27;justify-self:start">${thumbEstilo(m.col, i)}</span>`;
    return `<span class="idt-am" style="background:${c.cbg || c.bg};color:${c.cink || c.ink}"><b style="font-family:${f.t};font-weight:${f.tw};font-style:${f.it ? 'italic' : 'normal'}">Aa</b><i>${[c.bg, c.ac, c.ac2].filter(Boolean).map(x => `<span style="background:${x}"></span>`).join('')}</i></span>` };
  const fontes = [idt.f?.d || idt.f?.t, idt.f?.s, idt.f?.b].filter(Boolean);
  const cols = [['editorial', 'Editorial', `${COLS.editorial.TPL.length} modelos com foto, colagem e papel`], ['escritorio', 'Escritórios', `${COLS.escritorio.IDT.length} variações sóbrias, com foto`], ...XS().map(c => [c, NOME_COL[c], `${COLS[c].IDT.length} estilos · ${COLS[c].TPL.length} modelos`]), ['classica', 'Clássica', `${COLS.classica.IDT.length} identidades tipográficas`]];
  return cab('Marca', 'Modelos', 'Artes prontas na sua identidade. Edite o texto direto no slide, ajuste cores e fotos e baixe em PNG de 1080 px.', `<a class="btn sec" href="#tendencias">${I('flame')}O que está engajando</a>`) +
  `<section class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>${meus.length ? 'Seus estilos' : 'Escolha os seus estilos de arte'}</h2><span class="rot">${meus.length ? 'Toque para abrir' : 'Até 2 estilos'}</span></div><div class="acoes"><button class="btn sec sm" data-acao="trocaestilos">${I('palette')}${meus.length ? 'Trocar' : 'Escolher'}</button><button class="btn ghost sm" data-acao="vertodos" aria-expanded="${verTodos || !meus.length}">${I('grid')}${verTodos ? 'Esconder as coleções' : 'Todas as coleções'}</button></div></div>
    ${meus.length ? `<div class="meus">${meus.map(e => { const k = chE(e), on = ativo(e); return `<button class="meu ${on ? 'on' : ''}" ${e.serie ? `data-abreserie="${e.serie}"` : `data-meuestilo="${k}"`} aria-pressed="${on}"><span class="th">${e.serie ? COLS.editorial.slides(e.serie, { idt:comCores(idtCol('editorial'), estDe(e.serie).cores, 'editorial'), d:m.col === 'editorial' ? dadosMod(e.serie) : clone(COLS.editorial.PACKS[e.serie]), handle:handle(), nome:C.perfil.nome, fotos:fotosEf() })[0] : thumbEstilo(e.col, e.i)}</span><span><strong>${E(nomeEst(e))}</strong><small>${E(e.serie ? e.t.desc : e.i.desc || '')}</small><em>${e.serie ? `Série editorial · cores ${E(idtCol('editorial').nome)}` : `Coleção ${NOME_COL[e.col]}${on ? ' · aberta abaixo' : ''}`}</em></span></button>` }).join('')}</div>${foraDosMeus ? `<p class="muted small" style="margin-top:10px">Você está vendo <b>${E(idt.nome)}</b>, que não está entre os seus estilos.</p>` : ''}` : '<p class="muted small">Os estilos escolhidos aparecem aqui, prontos para usar. Enquanto isso, explore as coleções abaixo.</p>'}${fotosBox}</section>` +
  (verTodos || !meus.length ? `<div class="col-sw" role="group" aria-label="Coleção">${cols.map(([k, n, d]) => `<button data-col="${k}" aria-pressed="${m.col === k}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>` +
  `<section class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>Identidade</h2><span class="rot">Recomendada para ${E(AREA[C.perfil.principal].nome)}: ${E(rec.nome)}</span></div></div>
    <div class="idts">${MC().IDT.map(i => `<button class="idt ${i.id === idt.id ? 'on' : ''}" data-idt="${i.id}" aria-pressed="${i.id === idt.id}">${am(i)}<strong>${E(i.nome)}</strong><small>${E(i.desc || '')}</small>${i.id === rec.id ? '<span class="rec">Recomendada</span>' : ''}</button>`).join('')}</div>
    <div class="idt-info"><span class="muted">Combina com: ${(idt.ideal || []).map(a => `${dot(a)} ${E(AREA[a]?.nome || a)}`).join(' · ') || 'todas as áreas'}</span>${fontes.length ? `<span class="muted small">Fontes: ${fontes.map(f => E(f.split(',')[0].replace(/'/g, ''))).filter((x, i, l) => l.indexOf(x) === i).join(' + ')}</span>` : ''}</div></section>` : '') +
  `<section class="card"><div class="tabs" role="tablist">${GRUPOS.filter(([k]) => MC().TPL.some(t => t.grupo === k)).map(([k, n, ic]) => `<button data-mtab="${k}" role="tab" aria-selected="${abaMod === k}">${I(ic)}${n} <span>${MC().TPL.filter(t => t.grupo === k).length}</span></button>`).join('')}</div>
    ${lista.length ? `<div class="mods">${lista.map(t => { const sl = slidesDe(t.id, idt), tp = tipoTh(sl[0]);
      const th = ehX(m.col) && tp !== 'quad' && tp !== 'story' && sl.length > 1 ? `<span class="par"><span class="th">${sl[0]}</span><span class="th">${sl[1]}</span></span>` : tp === 'quad' ? `<span class="dests">${sl.slice(0, 6).map(h => `<span class="th quad">${h}</span>`).join('')}</span>` : `<span class="th ${tp}">${sl[0]}</span>`;
      return `<button class="mod" data-mod="${t.id}">${th}<span class="mod-n">${minhasS.includes(t.id) && m.col === 'editorial' ? '<span class="st st-seu">Seu estilo</span>' : ''}<strong>${E(t.nome)}</strong><span class="rot">${sl.length} ${sl.length > 1 ? 'telas' : 'tela'}</span></span><small>${E(t.desc || '')}</small></button>` }).join('')}</div>` : '<p class="col-vazia">Nenhum modelo neste grupo.</p>'}</section>`;
}
function abrirMod(tid) { ed = { tid, foco:document.activeElement }; let el = $('#ed'); if (!el) { el = document.createElement('div'); el.id = 'ed'; document.body.append(el) } document.body.classList.add('travado'); $('#app').inert = true; desenhaEd(); $('.ed-x')?.focus() }
const CAMPOS_COR = { editorial:[['cl', 'Fundo claro'], ['es', 'Cor de apoio'], ['ac', 'Destaque'], ['ac2', 'Destaque 2']], escritorio:[['bg', 'Fundo'], ['cbg', 'Fundo da capa'], ['ac', 'Destaque'], ['ac2', 'Destaque 2']], classica:[['bg', 'Fundo'], ['cbg', 'Fundo da capa'], ['ac', 'Destaque'], ['ac2', 'Destaque 2']] };
const camposCor = (col, idt) => (ehX(col) ? (COLS[col].CAMPOS_COR || CAMPOS_COR.escritorio) : CAMPOS_COR[col]).filter(([k]) => idt.c?.[k] !== undefined);
// Painel de ajustes do editor: variação da capa, paletas prontas e cores, elementos, destaque, fontes, texto, foto e acabamento.
const EL_NOME = { tag:'Etiqueta da área', sub:'Subtítulo', marca:'Nome e @', foto:'Foto', pag:'Página e seta', deco:'Enfeites', selo:'Selo' };
const EL_NATIVO = { escritorio:['tag', 'sub', 'marca', 'pag', 'deco', 'selo'], classica:['tag', 'sub', 'marca', 'pag', 'deco', 'selo'], atelie:['tag', 'sub', 'marca', 'pag'], editorial:['tag', 'sub', 'marca', 'pag', 'deco', 'selo'] };
function miniVar(col, tid, idt, st, d, v) {
  if (v.ed) { const pk = clone(d); pk.s = [v.id === pk.s[0].v ? pk.s[0] : COLS.editorial.capaComo(pk.s[0], v.id, { area:pk.area, nome:C.perfil.nome })]; return COLS.editorial.slides(tid, { idt, d:pk, handle:handle(), nome:C.perfil.nome, fotos:fotosEf() })[0].replace(/ data-foto="[^"]*"/g, '') }
  if (v.x) return MC().slides(tid, { idt, d, handle:handle(), nome:C.perfil.nome, fotos:fotosEf(), v:v.id })[0].replace(/ data-foto="[^"]*"/g, '');
  const sl = MC().slides(tid, { idt, d, handle:handle(), nome:C.perfil.nome, fotos:fotosEf() }).slice(0, 1);
  return (v.id === 'nativa' ? sl[0] : capaVar(col, v.id, idt, { ...st, v:v.id }, dadosCapa(col, idt, d), { story:sl[0].includes(' story '), n:2 })).replace(/ data-foto="[^"]*"/g, '');
}
function painelAj() {
  const col = mstate().col, idt = idtAtual(), st = estDe(ed.tid), ie = idtEf(col, idt, st), d = dadosMod(ed.tid), cor = ie.c, comFoto = col !== 'classica', FE = fotosEf();
  const lv = variacoesDe(col, ed.tid, d), va = vAtual(col, st, d, idt), comum = VA && !capasX(col) && va !== 'nativa' && !!VA.VID[va] && !(col === 'editorial' && d.s?.[0]?.t === 'capa'), el = st.el || {};
  const rg = (k, rot, min, max, passo, v, suf) => `<label class="ed-rg"><span>${rot}<b data-v="${k}">${Math.round(v * (suf === '%' && max <= 3 ? 100 : 1))}${suf}</b></span><input type="range" min="${min}" max="${max}" step="${passo}" value="${v}" data-est="${k}"></label>`;
  const chip = (attr, val, rot, on, extra = '') => `<button type="button" class="ed-chip ${on ? 'on' : ''}" data-${attr}="${val}" aria-pressed="${on}" ${extra}>${rot}</button>`;
  const els = comum ? ['tag', 'sub', 'marca', ...(VA.VID[va].foto === 'opc' && comFoto ? ['foto'] : []), 'pag', 'deco', 'selo'] : EL_NATIVO[col] || (ehX(col) && (COLS[col].EL || EL_NATIVO.atelie)) || [];
  const ligado = k => k === 'selo' && comum ? (el.selo ?? !!VA.VID[va].selo) : k === 'foto' ? (el.foto ?? comFoto) : el[k] !== false;
  const fontes = fontesColDe(col); fontes.forEach(fontesAlt); fontesAlt('caveat');
  const alinha = comum || col === 'classica', al = st.al || (comum && VA.VID[va].al) || 'e';
  const sec = (tit, corpo, extra = '') => `<section class="ed-g ${extra}"><h3>${tit}</h3>${corpo}</section>`;
  return (lv.length ? sec('Variação da capa', `<div class="ed-vars">${lv.map(v => { const h = miniVar(col, ed.tid, ie, st, d, v), on = v.id === va; return `<button type="button" class="ed-v ${on ? 'on' : ''}" data-edv="${v.id}" aria-pressed="${on}" aria-label="Variação ${E(v.nome)}"><span class="ed-vth ${h.includes(' story ') ? 'st' : ''}">${h}</span><small>${E(v.nome)}</small></button>` }).join('')}</div>`) : '') +
    sec('Paleta', `<div class="ed-pals">${(VA?.PALETAS || []).map(([id, nome]) => { const on = (st.paleta || 'id') === id && !Object.keys(st.cores || {}).length; return `<button type="button" class="ed-pal ${on ? 'on' : ''}" data-edpal="${id}" aria-pressed="${on}"><span>${VA.amostra(idt, col, id).map(x => `<i style="background:${x}"></i>`).join('')}</span><small>${E(nome)}</small></button>` }).join('')}</div>
      <details class="ed-mais" ${Object.keys(st.cores || {}).length ? 'open' : ''}><summary>Cores personalizadas</summary><div class="ed-cores">${camposCor(col, idt).map(([k, r]) => `<label title="${r}"><input type="color" value="${/^#[0-9a-f]{6}$/i.test(cor[k] || '') ? cor[k] : '#888888'}" data-cor-ed="${k}"><span>${r}</span></label>`).join('')}${Object.keys(st.cores || {}).length ? '<button class="link" data-edcores>Voltar às cores da paleta</button>' : ''}</div></details>`) +
    (els.length ? sec('Elementos', `<div class="ed-els">${els.map(k => `<label class="ed-sw"><input type="checkbox" data-edel="${k}" ${ligado(k) ? 'checked' : ''}><span class="ed-sw-i"></span>${EL_NOME[k]}</label>`).join('')}</div>`) : '') +
    sec('Destaque do título', `<div class="ed-chips">${chip('eddq', '', 'Da identidade', !st.dq)}${dqDe(col).map(x => chip('eddq', x, `<span class="dq-am dq-${x}">${VA.DQ_NOME[x]}</span>`, st.dq === x)).join('')}</div><p class="ed-nota">Vale para as palavras entre *asteriscos*.</p>`) +
    sec('Fontes', `<div class="ed-fontes">${chip('edfonte', '', `<b style="font-family:${idt.f.t || idt.f.d}">Aa</b><small>Da identidade</small>`, !st.fonte)}${fontes.map(id => { const F = VA.FONTES[id]; return chip('edfonte', id, `<b style="font-family:${F.t || F.d};font-weight:${F.tw || F.dw};text-transform:${F.tt || F.dt || 'none'}">Aa</b><small>${E(F.nome)}</small>`, st.fonte === id) }).join('')}</div>`) +
    sec('Texto', `${rg('tk', 'Tamanho do título ', .7, 1.4, .05, st.tk, '%')}${alinha ? `<div class="ed-seg" role="group" aria-label="Alinhamento">${[['e', 'À esquerda'], ['c', 'Centralizado']].map(([k, r]) => chip('edal', k, r, al === k)).join('')}</div>` : ''}`) +
    (comFoto ? sec('Foto', `${rg('fz', 'Zoom ', 1, 2.5, .05, st.fz, '%')}${rg('fx', 'Horizontal ', 0, 100, 1, st.fx, '%')}${rg('fy', 'Vertical ', 0, 100, 1, st.fy, '%')}<div class="ed-fotos">${['f1', 'f2', 'f3'].map((k, i) => `<label style="background-image:url(${FE[k] || ''})" title="Trocar a foto ${i + 1}"><span>${i + 1}</span><input type="file" accept="image/*" data-upfoto="${k}" class="sr" aria-label="Trocar a foto ${i + 1}"></label>`).join('')}</div>`) : '') +
    sec('Acabamento', `<label class="ed-sw"><input type="checkbox" data-est="grao" ${st.grao ? 'checked' : ''}><span class="ed-sw-i"></span>Textura de papel</label>`);
}
const escalaVth = () => $$('.ed-vth').forEach(b => { if (b.clientWidth && b.firstElementChild) b.firstElementChild.style.transform = `scale(${b.clientWidth / 540})` });
function redesenhaAj() { const a = $('.ed-aj-c'), sc = $('.ed-aj'); if (!a || !ed) return; const y = sc?.scrollTop || 0, foco = document.activeElement?.closest?.('.ed-aj-c') ? seletorDe(document.activeElement) : null; a.innerHTML = painelAj(); escalaVth(); if (sc) sc.scrollTop = y; ajustaTextos(a); desenhaSlides(); if (foco) $(foco)?.focus({ preventScroll:true }) }
// Cliques do painel (variação, paleta, destaque, fonte, alinhamento) e do visualizador (trocar visual).
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-edv], [data-edpal], [data-eddq], [data-edfonte], [data-edal], [data-vtroca], [data-vcores], [data-vauto]'); if (!b) return; const d = b.dataset;
  if (ed && d.edv !== undefined) { const col = mstate().col, dd = dadosMod(ed.tid);
    if (col === 'editorial' && dd.s?.[0]?.t === 'capa') { const m = materializa(ed.tid); m.s[0] = COLS.editorial.capaComo(m.s[0], d.edv, { area:m.area, nome:C.perfil.nome }); salvar() } else setEst('v', d.edv);
    return redesenhaAj() }
  if (ed && d.edpal !== undefined) { const m = mstate(); (m.estilo ||= {})[ed.tid] = { ...estDe(ed.tid), paleta:d.edpal === 'id' ? '' : d.edpal, cores:{} }; salvar(); return redesenhaAj() }
  if (ed && d.eddq !== undefined) { setEst('dq', d.eddq); return redesenhaAj() }
  if (ed && d.edfonte !== undefined) { setEst('fonte', d.edfonte); return redesenhaAj() }
  if (ed && d.edal !== undefined) { setEst('al', d.edal); return redesenhaAj() }
  const p = vw && C.posts.find(x => x.id === vw.id); if (!p) return; const es = escolhaArte(p); if (!es) return;
  if (d.vtroca !== undefined) { const L = es.lista; p.arte = { ...(p.arte || {}), v:L[(L.indexOf(es.v) + 1) % L.length] } }
  if (d.vcores !== undefined) { const ids = ['', ...VA.PALETAS.slice(1).map(x => x[0])], at = ids.indexOf(es.paleta || ''); p.arte = { ...(p.arte || {}), paleta:ids[(at + 1) % ids.length] } }
  if (d.vauto !== undefined) delete p.arte;
  const kf = ['vtroca', 'vcores', 'vauto'].find(k => d[k] !== undefined); salvar(); desenhaVw(); ($(`[data-${kf === 'vauto' ? 'vtroca' : kf}]`))?.focus();
});
window.addEventListener('resize', () => { if (ed) escalaVth() });
document.addEventListener('change', e => { const t = e.target; if (!ed || t.dataset?.edel === undefined) return; const st = estDe(ed.tid); setEst('el', { ...(st.el || {}), [t.dataset.edel]:t.checked }); redesenhaAj() });
function desenhaEd() {
  const el = $('#ed'); if (!el || !ed) return; const col = mstate().col, t = MC().TPL.find(x => x.id === ed.tid), idt = idtAtual(), edS = col === 'editorial';
  const prox = C.posts.filter(p => p.status !== 'publicado').slice(0, 40), n = dadosMod(ed.tid).s?.length || slidesDe(ed.tid, idt).length, aberto = el.querySelector('.ed')?.classList.contains('aj-aberto');
  el.innerHTML = `<div class="ed ${aberto ? 'aj-aberto' : ''}" role="dialog" aria-modal="true" aria-label="Editor do modelo ${E(t.nome)}"><div class="ed-h"><button class="ed-x" data-edx aria-label="Fechar o editor">${I('close')}</button><h2>${E(t.nome)}<small>${E(t.desc || '')}</small></h2>
    <select id="ed-idt" aria-label="Identidade">${MC().IDT.map(i => `<option value="${i.id}" ${i.id === idt.id ? 'selected' : ''}>${E(i.nome)}</option>`).join('')}</select>
    ${prox.length ? `<select id="ed-post" aria-label="Preencher com uma peça do cronograma"><option value="">Preencher com uma peça…</option>${prox.map(p => `<option value="${p.id}">${fmt(p.data)} · ${E(p.titulo.slice(0, 60))}</option>`).join('')}</select>` : ''}
    <button class="btn sec ed-mob-aj" data-edaj aria-expanded="${!!aberto}">${I('sliders')}Ajustes</button><button class="btn ghost" data-edreset>${I('refresh')}Restaurar</button><button class="btn" data-edbaixa>${I('download')}<span id="ed-bx">${n > 1 ? 'Baixar tudo (.zip)' : 'Baixar PNG'}</span></button></div>
    <aside class="ed-aj" aria-label="Ajustes"><div class="ed-aj-h"><b>Ajustes</b><button class="btn ghost sq sm" data-edaj aria-label="Fechar os ajustes">${I('close')}</button></div>
      <div class="ed-aj-c">${painelAj()}</div>
    </aside>
    <div class="ed-palco"><p class="ed-dica">${I('pen')}<span>Clique no texto para editar. <b>*asteriscos*</b> destacam${edS ? ', <b>_sublinhados_</b> põem em negrito. Toque na foto para trocar' : ''}.</span><span id="ed-aviso"></span><input type="file" id="ed-foto" accept="image/*" data-upfoto="f1" hidden></p>
    <div class="ed-sl"></div></div></div>`;
  desenhaSlides(); const aj = $('.ed-aj-c'); escalaVth(); if (aj) requestAnimationFrame(() => { escalaVth(); ajustaTextos(aj) });
}
function desenhaSlides(manterScroll = true) {
  const box = $('.ed-sl'); if (!box || !ed) return; const sx = manterScroll ? box.scrollLeft : 0, sl = slidesDe(ed.tid, idtAtual(), true), ops = mstate().col === 'editorial' && dadosMod(ed.tid).s;
  box.innerHTML = sl.map((h, i) => `<div class="ed-it"><span class="th ${tipoTh(h)}" data-sli="${i}">${h}</span><footer><span>${String(i + 1).padStart(2, '0')} / ${String(sl.length).padStart(2, '0')}</span><span class="ed-ops">${ops ? `<button data-sop="tom" data-i="${i}" title="Trocar o fundo (claro, apoio, destaque)" aria-label="Trocar o fundo do slide ${i + 1}">${I('tom')}</button><button data-sop="dup" data-i="${i}" title="Duplicar" aria-label="Duplicar o slide ${i + 1}">${I('copy')}</button>${i ? `<button data-sop="esq" data-i="${i}" title="Mover para a esquerda" aria-label="Mover o slide ${i + 1} para a esquerda">${I('left')}</button>` : ''}${i < sl.length - 1 ? `<button data-sop="dir" data-i="${i}" title="Mover para a direita" aria-label="Mover o slide ${i + 1} para a direita">${I('right')}</button>` : ''}${sl.length > 1 ? `<button data-sop="del" data-i="${i}" title="Apagar" aria-label="Apagar o slide ${i + 1}">${I('trash')}</button>` : ''}` : ''}<button data-edpng="${i}" aria-label="Baixar o slide ${i + 1} em PNG">${I('download')}PNG</button></span></footer></div>`).join('');
  ajustaTextos(box); box.scrollLeft = sx; const bx = $('#ed-bx'); if (bx) bx.textContent = sl.length > 1 ? 'Baixar tudo (.zip)' : 'Baixar PNG';
  const longos = [...box.querySelectorAll('.mx[data-longo]')].map(s => +s.closest('[data-sli]').dataset.sli + 1), av = $('#ed-aviso');
  if (av) av.innerHTML = longos.length ? `<span class="ed-aviso">${I('flag')}Título longo ${longos.length === 1 ? 'no slide' : 'nos slides'} ${longos.join(', ')}: encurte para caber</span>` : '';
}
function opSlide(op, i) {
  const d = materializa(ed.tid), s = d.s, TOM = ['cl', 'es', 'ac'];
  if (op === 'tom') s[i].tom = TOM[(TOM.indexOf(s[i].tom || 'cl') + 1) % 3];
  if (op === 'dup') s.splice(i + 1, 0, JSON.parse(JSON.stringify(s[i])));
  if (op === 'esq' && i) [s[i - 1], s[i]] = [s[i], s[i - 1]];
  if (op === 'dir' && i < s.length - 1) [s[i + 1], s[i]] = [s[i], s[i + 1]];
  if (op === 'del' && s.length > 1) s.splice(i, 1);
  salvar(); desenhaSlides(); if (op === 'dup') toast('Slide duplicado. Edite o texto da cópia.', 'copy');
}
function setEst(k, v) { const m = mstate(); (m.estilo ||= {})[ed.tid] = { ...estDe(ed.tid), [k]:v }; salvar() }
// Reduz a foto para no máximo 1080 px (JPEG) antes de salvar no navegador.
function fotoDe(f) { return new Promise((ok, erro) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1080 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); ok(cv.toDataURL('image/jpeg', .8)) }; im.onerror = erro; im.src = r.result }; r.onerror = erro; r.readAsDataURL(f) }) }
function fecharEd() { const f = ed?.foco; ed = null; $('#ed')?.remove(); $('#app').inert = false; document.body.classList.remove('travado'); render(false); setTimeout(() => (f && document.contains(f) ? f : $('[data-mod]'))?.focus?.(), 0) }
// Diminui o título quando o texto passa do tamanho do slide.
function ajustaTextos(raiz) { XS().forEach(c => { const p = prefX(c); if (COLS[c].ajusta && p && (raiz.matches?.('.mx.' + p) || raiz.querySelector?.('.mx.' + p))) { try { COLS[c].ajusta(raiz) } catch {} } }); if (VA && raiz.querySelector?.('.mx.vc')) { try { VA.ajusta(raiz) } catch {} } raiz.querySelectorAll('.mx:not(.vc)' + XS().map(c => `:not(.${prefX(c)})`).join('')).forEach(sl => {
  const tk = parseFloat(sl.style.getPropertyValue('--tk')) || 1; if (tk !== 1) sl.querySelectorAll('.mx-t').forEach(t => t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * tk + 'px');
  const ehOf = sl.classList.contains('of'), largo = () => [...sl.querySelectorAll('.mx-t')].find(t => t.scrollWidth > t.clientWidth + (ehOf ? Math.max(14, t.clientWidth * .07) : 1));
  for (let n = 0, l; n < 18 && (l = largo()); n++) l.style.fontSize = parseFloat(getComputedStyle(l).fontSize) * .92 + 'px';
  if (sl.classList.contains('of')) sl.querySelectorAll('.of-t, .of-mt').forEach(t => { const mh = parseFloat(getComputedStyle(t).maxHeight) || 9e9; for (let n = 0; n < 16 && t.clientHeight >= mh - 1 && t.scrollHeight > t.clientHeight + 6; n++) t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * .93 + 'px' });
  for (let n = 0; n < 10 && !sl.classList.contains('of') && sl.scrollHeight > sl.clientHeight + 1; n++) sl.querySelectorAll('.mx-t, .mx-p, .mx-tw-t').forEach(t => t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * .93 + 'px');
  // Editorial: título que passa da borda de baixo (ou de cima) do slide também encolhe; se não couber, marca o slide.
  if (sl.classList.contains('ex')) { const fora = () => { const r = sl.getBoundingClientRect(), m = r.height * .004; return [...sl.querySelectorAll('.mx-t')].find(t => { const q = t.getBoundingClientRect(); return q.height && (q.bottom > r.bottom + m || q.top < r.top - m) }) };
    let n = 0, l; for (; n < 14 && (l = fora()); n++) l.style.fontSize = parseFloat(getComputedStyle(l).fontSize) * .93 + 'px';
    // Título que passa por baixo da foto recortada (arco, círculo, polaroide) também encolhe; foto de fundo (mais de 55% do slide) não conta.
    const r0 = sl.getBoundingClientRect(), fts = [...sl.querySelectorAll('.ex-foto')].map(f => f.getBoundingClientRect()).filter(q => q.width * q.height < r0.width * r0.height * .55 && q.width > 4);
    const bate = () => [...sl.querySelectorAll('.mx-t')].find(t => [...t.getClientRects()].some(q => fts.some(f => q.right > f.left + 4 && q.left < f.right - 4 && q.bottom > f.top + 4 && q.top < f.bottom - 4)));
    sl.querySelectorAll('.mx-t').forEach(t => { const mh = parseFloat(getComputedStyle(t).maxHeight); if (mh > 0) for (let k = 0; k < 16; k++) { const fs = parseFloat(getComputedStyle(t).fontSize); if (fs < 26 || t.scrollHeight <= t.clientHeight + fs * .35) break; t.style.fontSize = fs * .92 + 'px' } });
    sl.querySelectorAll('.ex-dcab').forEach(c => { for (let k = 0; k < 16 && c.scrollHeight > c.clientHeight + 2; k++) c.querySelectorAll('.mx-t').forEach(t => t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * .92 + 'px') });
    for (let k = 0; fts.length && k < 16 && (l = bate()); k++) { const fs = parseFloat(getComputedStyle(l).fontSize); if (fs < 14) break; l.style.fontSize = fs * .92 + 'px' }
    if (fora()) sl.dataset.longo = 1; else delete sl.dataset.longo } }) }
function carregaScript(src, global) { return window[global] ? Promise.resolve() : new Promise((ok, erro) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = erro; document.head.append(s) }) }
async function pngsDe(idxs) {
  await carregaScript('https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js', 'htmlToImage');
  const off = document.createElement('div'); off.className = 'ed-off'; off.innerHTML = slidesDe(ed.tid, idtAtual()).filter((_, i) => idxs.includes(i)).join(''); document.body.append(off); ajustaTextos(off);
  await document.fonts.ready; const out = [];
  try { const st = estDe(ed.tid), fontCSS = await cssFontes(idtEf(mstate().col, idtAtual(), st), [st.fonte, ['manuscrita', 'caneta'].includes(st.dq) ? 'caveat' : ''].filter(Boolean));
    for (const n of off.children) out.push(await htmlToImage.toBlob(n, { pixelRatio:2, width:n.offsetWidth, height:n.offsetHeight, ...(fontCSS ? { fontEmbedCSS:fontCSS } : { skipFonts:true }), cacheBust:false })) }
  finally { off.remove() }
  return out;
}
// Embute só as fontes da identidade (subconjunto latino) para o PNG sair com a tipografia certa.
const cacheF = {};
async function cssFontes(idt, extras = []) {
  const ck = mstate().col + ':' + idt.id + ':' + extras.join(','); if (cacheF[ck]) return cacheF[ck];
  const fams = [idt.f.t, idt.f.d, idt.f.s, idt.f.b, idt.f.n, idt.motivo === 'tech' ? "'IBM Plex Mono'" : '', extras.includes('caveat') ? "'Caveat'" : ''].filter(Boolean).map(f => f.split(',')[0].replace(/'/g, '').trim());
  try { const urls = [MC().FONTES_URL, ...extras.map(x => x === 'caveat' ? 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap' : VA?.fonteURL(x)).filter(Boolean)], css = (await Promise.all(urls.map(async u => (await fetch(u)).text()))).join('\n'), out = [];
    for (const m of css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]+\})/g)) { if (m[1] !== 'latin') continue; const bloco = m[2], fam = (bloco.match(/font-family:\s*'([^']+)'/) || [])[1]; if (!fams.includes(fam)) continue;
      const url = (bloco.match(/url\(([^)]+)\)/) || [])[1]; if (!url) continue;
      const b = await (await fetch(url)).blob(), d = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b) });
      out.push(bloco.replace(url, d)) }
    return cacheF[ck] = out.join('\n') } catch { return '' }
}
// No Artifact do claude.ai o download passa pela capacidade "downloads"; fora dele, link comum.
async function baixaBlob(b, nome) {
  const dl = window.claude?.use ? await Promise.race([window.claude.use('downloads'), new Promise(r => setTimeout(() => r(null), 1500))]).catch(() => null) : null;
  if (dl) { try { await dl.save({ filename:nome, data:b }) } catch (er) { if (er?.code !== 'declined') toast('O download não foi liberado nesta visualização.', 'close') } return }
  baixaLink(b, nome) }
function baixaLink(b, nome) { const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = nome; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000) }
async function exporta(i) {
  const t = MC().TPL.find(x => x.id === ed.tid), nome = `${t.nome}-${idtAtual().nome}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w]+/g, '-').replace(/^-|-$/g, ''), n = slidesDe(ed.tid, idtAtual()).length;
  toast('Gerando as imagens…', 'download');
  try {
    if (i !== undefined || n === 1) { const [b] = await pngsDe([i ?? 0]); await baixaBlob(b, `${nome}-${String((i ?? 0) + 1).padStart(2, '0')}.png`) }
    else { await carregaScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js', 'JSZip'); const bs = await pngsDe([...Array(n).keys()]), z = new JSZip();
      bs.forEach((b, k) => z.file(`${String(k + 1).padStart(2, '0')}.png`, b)); await baixaBlob(await z.generateAsync({ type:'blob' }), `${nome}.zip`) }
    C.flags.modelo = true; salvar(); toast('Pronto! Imagens em 1080 px.', 'check');
  } catch (er) { console.error(er); toast('Não foi possível gerar as imagens neste navegador.', 'close') }
}

/* ---------- tendências ---------- */
let fVir = 'todos', areaVir = '';
const PLURAL_SINAL = { 'Salvamento':'Mais salvamentos', 'Compartilhamento':'Mais compartilhamentos', 'Comentário':'Mais comentários', 'Alcance':'Mais alcance', 'Conexão':'Mais conexão' };
function tendencias() {
  const pf = C.perfil, a = AREA[pf.principal], av = areaVir && pf.areas.includes(areaVir) ? areaVir : pf.principal, sinais = ['todos', ...new Set(TD.VIRAIS.map(v => v.sinal))];
  const lista = TD.VIRAIS.map((v, i) => ({ v, i })).filter(({ v }) => fVir === 'todos' || v.sinal === fVir), usadas = new Set(C.posts.map(p => p.ideia));
  return cab('Criação', 'Tendências', 'O que mais aparece, engaja e circula nos perfis de advocacia, em formatos prontos para o seu cronograma.') +
  `<section class="card tend-hero" style="margin-bottom:16px"><div class="hero-l"><div><span class="rot">O que a análise mostrou</span><h2 style="margin-top:8px">Conteúdo útil, dito em poucas palavras, do jeito que as pessoas falam.</h2><p>${E(TD.ANALISE.resumo)}</p></div>${boneco('ideia', 'vivo')}</div></section>
  <section class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>8 padrões dos posts que mais circulam</h2></div></div><div class="achados">${TD.ANALISE.achados.map((x, i) => `<div class="achado"><b>${E(x.t)}</b><span>${E(x.d)}</span></div>`).join('')}</div></section>
  <section class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>Escolha o formato pelo resultado que você quer</h2><span class="rot">Toque para filtrar os formatos abaixo</span></div></div><div class="sinais">${TD.ANALISE.sinais.map(x => `<button class="sinal" data-fvir="${E(x.k)}" data-rola="1" aria-pressed="${fVir === x.k}"><b>${E(PLURAL_SINAL[x.k] || 'Mais ' + x.k.toLowerCase())}</b><span>${E(x.d)}</span></button>`).join('')}</div></section>
  <section class="card" style="margin-bottom:16px" id="virais"><div class="card-h"><div><h2>${TD.VIRAIS.length} formatos que viralizam</h2><span class="rot">Exemplos com temas de ${E(a.nome)}</span></div></div>
    <div class="chips" style="margin-bottom:16px">${sinais.map(k => `<button class="chip" data-fvir="${E(k)}" aria-pressed="${fVir === k}">${k === 'todos' ? 'Todos' : E(k)}</button>`).join('')}</div>
    <div class="virais">${lista.map(({ v, i }) => { const ti = i % a.temas.length, id = `v:${i}:${a.id}:${ti}`, x = ideia(id);
      return `<article class="viral"><span class="lp-meta">${chipF(v.f)}<span class="sinal-chip">${E(v.sinal)}</span></span><h3>${E(v.nome)}</h3><div class="vex">${E(x.titulo)}</div><p>${E(v.porque)}</p>
        <div class="acoes"><button class="btn sm sec" data-addideia="${id}">${I('plus')}${usadas.has(id) ? 'De novo' : 'Cronograma'}</button><button class="btn sm ghost" data-verideia="${id}">Estrutura</button></div></article>` }).join('')}</div></section>
  <section class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>Ideias com potencial por área</h2><span class="rot">Também estão no <a href="#ideias" class="link" style="min-height:0">Banco de ideias</a></span></div></div>
    <div class="chips" style="margin-bottom:14px">${pf.areas.map(z => `<button class="chip" data-varea="${z}" aria-pressed="${z === av}">${dot(z)}${E(AREA[z].nome)}</button>`).join('')}</div>
    <div class="av-lista">${(TD.AREA_VIRAIS[av] || []).map((z, i) => { const id = `va:${av}:${i}`; return `<div class="av-it"><b>${E(z[0])}</b>${chipF(z[1])}<small class="muted">${P.PILARES[z[2]].nome}</small><span class="acoes"><button class="btn sm sec" data-addideia="${id}" aria-label="Pôr no cronograma: ${E(z[0])}">${I('plus')}</button><button class="btn sm ghost" data-verideia="${id}">Roteiro</button></span></div>` }).join('')}</div></section>
  <section class="card"><div class="card-h"><div><h2>Ritmo que faz crescer</h2></div></div><ul class="ritmo">${TD.ANALISE.ritmo.map(x => `<li>${I('check')}<span>${E(x)}</span></li>`).join('')}</ul></section>`;
}
const usoBytes = () => { try { let t = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); t += (k.length + (localStorage.getItem(k) || '').length) * 2 } return t } catch { return 0 } };
function ajustes() {
  const pf = C.perfil, uso = usoBytes(), lim = 5 * 1024 * 1024, mb = v => (v / 1048576).toFixed(1).replace('.', ',');
  return cab('Marca', 'Ajustes', 'Os dados ficam salvos neste navegador. Exporte uma cópia para usar em outro aparelho.') +
  `<div class="g12"><div class="coluna c7"><section class="card"><div class="card-h"><div><h2>Plano de ${E(pf.marca || pf.nome)}</h2><span class="rot">Respostas do cadastro</span></div></div><dl class="dl"><dt>Nome</dt><dd>${E(pf.nome)}${pf.oab ? ` · ${E(pf.oab)}` : ''}</dd><dt>Áreas</dt><dd>${pf.areas.map(a => AREA[a].nome + (a === pf.principal ? ' (principal)' : '')).join(', ')}</dd><dt>Ritmo</dt><dd>${(pf.dias || []).length || pf.freq} por semana (${(pf.dias || DIAS_FREQ[pf.freq] || []).slice().sort((x, y) => (x + 6) % 7 - (y + 6) % 7).map(d => DIAS[d].toLowerCase()).join(', ')}) · vídeo: ${{ sim:'sim', asvezes:'às vezes', nao:'não' }[pf.video]}</dd><dt>Início</dt><dd>${fmt(pf.inicio, { day:'2-digit', month:'long', year:'numeric' })}</dd></dl>
      <div class="acoes"><button class="btn" data-acao="editar">${I('pen')}Editar respostas e refazer o plano</button></div><p class="muted small" style="margin-top:10px">As peças que já saíram de “Ideia” podem ser mantidas. Depois de refazer, dá para desfazer.</p></section>
    <section class="card"><div class="card-h"><div><h2>Backup e agenda</h2><span class="rot">Cópia de segurança de todas as contas</span></div></div><div class="acoes"><button class="btn sec" data-acao="exportar">${I('download')}Exportar (.json)</button><label class="btn sec">${I('upload')}Importar<input type="file" id="imp" accept="application/json,.json" class="sr"></label><button class="btn sec" data-acao="ics">${I('cal')}Agenda (.ics)</button></div><p class="muted small" style="margin-top:10px">O arquivo .ics abre no Google Agenda, no Outlook e no celular. Ao importar, os dados atuais ficam guardados como cópia antes da troca.</p></section>
    <section class="card perigo"><div class="card-h"><div><h2>Recomeçar do zero</h2><span class="rot">Apaga todas as contas, planos e números deste navegador</span></div></div><div id="zerar"><button class="btn perigo-l" data-acao="zerar1">${I('trash')}Apagar tudo</button></div></section></div>
    <div class="coluna c5"><section class="card"><div class="card-h"><div><h2>Aparência</h2></div></div><div class="seg" role="group" aria-label="Tema">${[['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Escuro']].map(([k, l]) => `<button data-tema="${k}" aria-pressed="${(S.tema || 'auto') === k}">${l}</button>`).join('')}</div></section>
    <section class="card"><div class="card-h"><div><h2>Modo de uso</h2></div></div><p class="muted small">${soProduzir() ? 'Modo <b>produzir e organizar</b>: as telas de números ficam escondidas.' : 'Modo <b>completo</b>, com Insights e Analytics.'}</p><div class="acoes" style="margin-top:12px">${soProduzir() ? `<button class="btn sec" data-acao="modocompleto">${I('chart')}Mostrar os números</button>` : `<button class="btn sec" data-acao="modoproduzir">${I('pen')}Usar só para produzir</button>`}</div></section>
    <section class="card"><div class="card-h"><div><h2>Espaço no navegador</h2><span class="rot">${mb(uso)} MB de cerca de 5 MB</span></div></div><i class="barra grossa"><b style="width:${Math.min(100, uso / lim * 100)}%"></b></i><p class="muted small" style="margin-top:10px">${uso > lim * .8 ? 'Quase cheio. Remova fotos em Modelos ou exporte um backup.' : 'As fotos dos modelos são o que mais ocupa espaço.'}</p></section>
    <section class="card"><div class="card-h"><div><h2>Sua conta</h2></div></div><p class="muted small">Conectado como <b>${E(EMAIL)}</b>, o e-mail da PratFlix.</p><div class="acoes" style="margin-top:12px"><button class="btn sec" data-acao="sair">${I('logout')}Sair</button><button class="btn ghost" data-acao="ajuda">${I('help')}Ajuda</button></div></section></div></div>`;
}

/* ---------- camadas (janelas, visualizador): foco preso e devolvido ---------- */
let focoAntes = null;
const seletorDe = el => { if (!el?.attributes) return null; for (const a of el.attributes) if (a.name.startsWith('data-') && a.name !== 'data-fit') return `[${a.name}="${CSS.escape(a.value)}"]`; return el.id ? '#' + CSS.escape(el.id) : null };
function abreCamada() { if (!focoAntes) focoAntes = seletorDe(document.activeElement); $('#app').inert = true; document.body.classList.add('travado'); document.body.classList.remove('menu-aberto') }
function fechaCamada() { $('#app').inert = false; document.body.classList.remove('travado'); const s = focoAntes; focoAntes = null; if (s) setTimeout(() => { const el = $(s); if (el && el.offsetParent !== null) el.focus({ preventScroll:true }) }, 0) }
const focaveis = r => [...r.querySelectorAll('a[href], button:not([disabled]), input:not([type=hidden]):not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]')].filter(el => el.offsetParent !== null || el === document.activeElement);

/* ---------- visualizador de peça ---------- */
let vw = null;
const rotDe = p => p.roteiro || roteiro(p), legDe = p => p.legenda || legenda(p);
const CHECK_PUB = () => [...P.ETICA_CHECK, 'Capa ou gancho conferidos na tela do celular.', 'Legenda revisada, com as hashtags.', 'Texto longe das bordas (zona segura do vídeo).'];
function proximaVaga(apos) {
  const dias = C.perfil.dias?.length ? C.perfil.dias : DIAS_FREQ[C.perfil.freq] || DIAS_FREQ[3], oc = new Set(C.posts.map(p => p.data)); let d = somaDias(dataDe(apos > iso(hoje()) ? apos : iso(hoje())), 1);
  for (let i = 0; i < 180; i++, d = somaDias(d, 1)) if (dias.includes(d.getDay()) && !oc.has(iso(d))) return iso(d);
  return iso(somaDias(dataDe(apos), 1));
}
function abrirPost(id, modo = 'ver') {
  const p = C.posts.find(x => x.id === id); if (!p) return;
  // Roteiro e legenda vazios = texto do modelo (assim, trocar o formato troca o roteiro). Texto igual ao modelo não é guardado.
  if (p.roteiro && p.roteiro === roteiro(p)) p.roteiro = ''; if (p.legenda && p.legenda === legenda(p)) p.legenda = ''; p.versoes ||= []; p.check ||= [];
  if (!vw && !$('#modal').innerHTML) abreCamada();
  vw = { id, slide:0, modo, orig:p.roteiro, base:rotDe(p) }; desenhaVw(); $('.vw-x')?.focus();
}
function desenhaVw() {
  const p = C.posts.find(x => x.id === vw.id); if (!p) return; const { out, notas } = telas(p), pal = paleta(), vert = p.formato.startsWith('reels') || p.formato === 'stories';
  vw.slide = Math.max(0, Math.min(vw.slide, out.length - 1)); const s = out[vw.slide], ultimo = vw.slide === out.length - 1;
  const alerta = checagem(legDe(p) + '\n' + rotDe(p)), st = STI[p.status], chk = CHECK_PUB(), feitos = p.check.filter(i => i < chk.length).length;
  const artes = artePost(p, true), usaArte = artes && artes.length === out.length, rotVelho = p.roteiro && p.rotFmt && p.rotFmt !== p.formato;
  const slideHTML = (t, i, mini) => { if (usaArte) return `<div class="slide-arte ${mini ? 'mini' : ''}">${arteHTML(artes[i])}</div>`; const ponta = i === 0 || i === out.length - 1, princ = t.linhas.find(l => !/^\[.*\]$/.test(l)) || t.linhas[0] || '', resto = t.linhas.filter(l => l !== princ);
    return `<div class="slide ${vert ? 'vert' : ''} ${mini ? 'mini' : ''}" style="--bg:${ponta ? pal.cores[2] : pal.cores[0]};--fg:${ponta ? (lum(pal.cores[2]) > .5 ? '#141414' : '#FFF') : pal.cores[1]};--ac:${ponta ? 'currentColor' : pal.cores[2]};--ft:${fonteT()}">
      <span class="sl-rot">${E(t.rot)}</span><div class="sl-t">${i === 0 ? destaca(princ.replace(/^“|”$/g, '')) : E(princ.replace(/^“|”$/g, ''))}</div>${mini ? '' : `<div class="sl-r">${resto.map(l => `<p class="${/^\[.*\]$/.test(l) ? 'ph' : ''}">${E(l)}</p>`).join('')}</div>`}
      <span class="sl-pg">${i + 1}/${out.length}</span>${i === 0 && p.formato === 'carrossel' && !mini ? '<span class="sl-arr">Arrasta →</span>' : ''}</div>` };
  const leg = legDe(p);
  const jaVw = !!$('#modal .vw'), trocou = vw.slideAnt !== vw.slide; vw.slideAnt = vw.slide;
  $('#modal').innerHTML = `<div class="vw ${jaVw ? 'ja' : ''}" role="dialog" aria-modal="true" aria-labelledby="vw-tit-l">
    <div class="vw-palco"><div class="vw-top"><div class="seg" role="group" aria-label="Modo">${[['ver', 'Visualizar', 'eye'], ['editar', 'Editar roteiro', 'pen']].map(([k, l, ic]) => `<button data-vmodo="${k}" aria-pressed="${vw.modo === k}">${I(ic)}${l}</button>`).join('')}</div><span class="rot">${vw.modo === 'ver' ? `Tela ${vw.slide + 1} de ${out.length}` : p.roteiro ? 'Roteiro personalizado' : 'Roteiro do modelo'}</span>${usaArte && vw.modo === 'ver' ? `<div class="vw-visual" role="group" aria-label="Visual da peça"><button class="btn sm sec" data-vtroca title="Percorre as composições de capa desta peça">${I('spark')}Trocar visual</button><button class="btn sm ghost" data-vcores title="Percorre as paletas prontas">${I('palette')}Cores</button>${p.arte ? `<button class="btn sm ghost" data-vauto title="Volta à escolha automática do cronograma">${I('refresh')}Automático</button>` : ''}</div>` : ''}</div>
      ${vw.modo === 'editar' ? `<div class="vw-edit"><label class="sr" for="vw-rot">Roteiro</label><textarea id="vw-rot">${E(rotDe(p))}</textarea><div class="acoes"><button class="btn sm sec" data-copyel="vw-rot">${I('copy')}Copiar roteiro</button>${p.roteiro ? `<button class="btn sm ghost" data-regen>${I('refresh')}Voltar ao roteiro do modelo</button>` : ''}<span class="muted small">Linhas em branco separam as telas.</span></div></div>` :
      `<div class="vw-slide ${trocou ? 'troca' : ''}"><button class="vw-arr" data-sl="-1" aria-label="Tela anterior" ${vw.slide ? '' : 'disabled'}>${I('left')}</button>${slideHTML(s, vw.slide)}<button class="vw-arr" data-sl="1" aria-label="Próxima tela" ${ultimo ? 'disabled' : ''}>${I('right')}</button></div>
      <div class="vw-thumbs" role="group" aria-label="Telas">${out.map((t, i) => `<button class="vw-th ${i === vw.slide ? 'on' : ''} ${vert ? 'vert' : ''}" data-slg="${i}" aria-label="Tela ${i + 1}" ${i === vw.slide ? 'aria-current="true"' : ''}>${slideHTML(t, i, true)}</button>`).join('')}</div>`}</div>
    <aside class="vw-painel"><div class="vw-p-top"><span class="rot">${chipF(p.formato)}<span>Semana ${p.semana + 1}</span></span><button class="vw-x" data-vfechar aria-label="Fechar a peça">${I('close')}</button></div>
      <div class="vw-corpo"><span class="sr" id="vw-tit-l">Peça: ${E(p.titulo)}</span><label class="sr" for="vw-tit">Título</label><textarea class="vw-tit" id="vw-tit" rows="2">${E(p.titulo)}</textarea>
      <p class="vw-meta">${dot(p.area)} ${E(AREA[p.area]?.nome)} · ${P.PILARES[p.pilar]?.nome}${p.versoes.length ? ` · ${p.versoes.length + 1} versões do roteiro` : ''}</p>
      <div class="etapas" role="group" aria-label="Etapa">${STATUS.map((x, i) => `<button style="--s:var(--s-${x.id})" class="${i < st ? 'feito' : i === st ? 'on' : ''}" data-setst="${x.id}" aria-pressed="${i === st}" aria-label="${x.nome}" title="${x.nome}"></button>`).join('')}</div>
      <div class="etapa-l">${stTag(p.status)}<span>${st < 5 ? `Próximo: ${proximoPasso(p).toLowerCase()}` : 'Publicada'}</span></div>
      ${rotVelho ? `<div class="nota aviso vw-aviso">${I('flag')}<span>O roteiro personalizado foi escrito para ${E(P.FORMATOS[p.rotFmt]?.nome.toLowerCase() || p.rotFmt)}. <button class="link" data-regen>Refazer para ${E(P.FORMATOS[p.formato].nome.toLowerCase())}</button></span></div>` : ''}
      <div class="vw-sec"><span class="sec-t">Data e formato</span><div class="vw-data"><label class="sr" for="vw-data">Data</label><input type="date" id="vw-data" value="${p.data}"><label class="sr" for="vw-fmt">Formato</label><select id="vw-fmt">${Object.entries(P.FORMATOS).map(([k, f]) => `<option value="${k}" ${k === p.formato ? 'selected' : ''}>${f.nome}</option>`).join('')}</select></div>
        <div class="vw-mover"><button class="btn sm sec" data-vmover="1">+1 dia</button><button class="btn sm sec" data-vmover="7">+1 semana</button><button class="btn sm sec" data-vmover="vaga">Próximo dia livre</button></div></div>
      <div class="vw-sec check-pub"><span class="sec-t">Antes de publicar <small>${feitos}/${chk.length}</small></span><i class="barra"><b style="width:${feitos / chk.length * 100}%"></b></i><ul class="tarefas">${chk.map((t, i) => `<li><label><input type="checkbox" data-pchk="${i}" ${p.check.includes(i) ? 'checked' : ''}><span class="box-ck">${I('check')}</span><span>${E(t)}</span></label></li>`).join('')}</ul></div>
      <div class="vw-sec"><span class="sec-t">Legenda ${p.legenda ? '<small>personalizada</small>' : '<small>do modelo</small>'}</span><label class="sr" for="vw-leg">Legenda</label><textarea id="vw-leg" rows="7">${E(leg)}</textarea><div class="leg-f"><small class="muted">${leg.length} caracteres · ${(leg.match(/#/g) || []).length} hashtags</small><button class="btn sm ghost" data-copyel="vw-leg">${I('copy')}Copiar</button></div>
        <div class="eres" id="vw-et">${alertaHTML(alerta)}</div></div>
      ${p.status === 'publicado' ? `<div class="vw-sec"><span class="sec-t">Números da peça</span><div class="vw-nums">${[['alcance', 'Alcance'], ['curtidas', 'Curtidas'], ['salvos', 'Salvos'], ['compart', 'Compart.']].map(([k, l]) => `<label>${l}<input type="number" min="0" inputmode="numeric" data-num="${k}" value="${p.num?.[k] ?? ''}"></label>`).join('')}</div></div>` : ''}
      ${notas.length ? `<details class="vw-sec dt"><summary><span class="sec-t">Dicas de produção</span></summary>${notas.map(n => `<p class="small"><b>${E(n.h)}</b><br>${n.r.map(E).join('<br>')}</p>`).join('')}</details>` : ''}
      ${p.versoes.length ? `<details class="vw-sec dt"><summary><span class="sec-t">Versões do roteiro <small>${p.versoes.length}</small></span></summary>${p.versoes.slice().reverse().map((v, i) => `<div class="versao"><span>${I('history')}${fmt(v.data.slice(0, 10), { day:'2-digit', month:'short' })} ${v.data.slice(11, 16)}</span><button class="btn sm ghost" data-restaura="${p.versoes.length - 1 - i}">Restaurar</button></div>`).join('')}</details>` : ''}
      <details class="vw-sec dt" ${p.notas ? 'open' : ''}><summary><span class="sec-t">Anotações</span></summary><label class="sr" for="vw-not">Anotações</label><textarea id="vw-not" rows="4" placeholder="Fontes, links, ideias de imagem.">${E(p.notas)}</textarea></details>
      <div class="mini-acoes"><button class="btn sm ghost" data-duppost>${I('dup')}Duplicar</button><button class="btn sm ghost" data-copy="${E(rotDe(p))}">${I('copy')}Copiar roteiro</button><button class="btn sm perigo-l" data-delpost>${I('trash')}Apagar</button></div></div>
      <div class="vw-acoes">${st < 5 ? `<button class="btn" data-avanca>${I(st === 3 ? 'cal' : 'check')}${st === 3 ? 'Marcar como programada' : `Avançar para ${STATUS[st + 1].nome}`} <em>+${PTS[STATUS[st + 1].id] - PTS[p.status]} XP</em></button>` : `<span class="st st-publicado">${I('check')}Publicada em ${fmt(p.data)}</span>`}</div></aside></div>`;
}
const alertaHTML = r => r.length ? r.map(x => `<div class="eitem ${x.nivel}">${I(x.nivel === 'proibido' ? 'close' : 'flag')}<span>${E(x.msg)}</span></div>`).join('') : `<div class="eitem ok">${I('shield')}<span>Nenhum alerta de ética.</span></div>`;
function lerVw() {
  const p = C.posts.find(x => x.id === vw?.id); if (!p) return; const g = k => $('#vw-' + k)?.value;
  if (g('tit') !== undefined) p.titulo = g('tit').replace(/\s*\n\s*/g, ' ').trim() || p.titulo; if (g('not') !== undefined) p.notas = g('not');
  if (g('data')) { p.data = g('data'); p.semana = semanaDe(p.data) } if (g('fmt')) p.formato = g('fmt');
  const lv = g('leg'); if (lv !== undefined) p.legenda = lv.trim() === legenda(p).trim() ? '' : lv;
  const rv = g('rot'); if (rv !== undefined) { p.roteiro = rv.trim() === roteiro(p).trim() ? '' : rv; if (p.roteiro) p.rotFmt ||= p.formato; else delete p.rotFmt }
  $$('[data-num]').forEach(i => { p.num ||= {}; p.num[i.dataset.num] = i.value === '' ? 0 : +i.value });
  salvar();
}
function fecharVw(semRender = false) {
  if (!vw) return; lerVw(); const p = C.posts.find(x => x.id === vw.id);
  if (p && rotDe(p) !== vw.base && vw.base) { p.versoes.push({ data:new Date().toISOString(), roteiro:vw.base }); p.versoes = p.versoes.slice(-8) }
  vw = null; $('#modal').innerHTML = ''; C.posts.sort((a, b) => a.data.localeCompare(b.data)); salvar(); if (!semRender) render(false); fechaCamada();
}
function apagaPost(id) {
  const i = C.posts.findIndex(x => x.id === id); if (i < 0) return; const [p] = C.posts.splice(i, 1);
  vw = null; $('#modal').innerHTML = ''; salvar(); render(false); fechaCamada();
  toast('Peça apagada.', 'trash', { rot:'Desfazer', fn:() => { C.posts.push(p); C.posts.sort((a, b) => a.data.localeCompare(b.data)); salvar(); render(false); toast('Peça de volta ao cronograma.', 'undo') } });
}
function duplicaPost(id) {
  lerVw(); const p = C.posts.find(x => x.id === id); if (!p) return;
  const c = { ...clone(p), id:'p' + uid(), status:'ideia', num:null, check:[], versoes:[], data:proximaVaga(p.data) }; c.semana = semanaDe(c.data);
  C.posts.push(c); C.posts.sort((a, b) => a.data.localeCompare(b.data)); salvar(); desenhaVw();
  toast(`Cópia criada em ${fmt2(c.data)}.`, 'dup', { rot:'Abrir a cópia', fn:() => { lerVw(); vw.id = c.id; vw.slide = 0; vw.orig = c.roteiro; vw.base = rotDe(c); desenhaVw() } });
}
function remarca(p, data, msg = true) {
  const antes = p.data; p.data = data; p.semana = semanaDe(data); C.posts.sort((a, b) => a.data.localeCompare(b.data)); salvar();
  if (msg) toast(`Remarcada para ${fmt2(data)}.`, 'cal', { rot:'Desfazer', fn:() => { p.data = antes; p.semana = semanaDe(antes); C.posts.sort((a, b) => a.data.localeCompare(b.data)); salvar(); vw ? desenhaVw() : render(false) } });
}
/* ---------- janelas ---------- */
function modal(html, cls = '') {
  const aberto = !!$('#modal').innerHTML, sel = aberto ? seletorDe(document.activeElement) : null; if (!aberto) abreCamada();
  $('#modal').innerHTML = `<div class="ov ${aberto ? 'ja' : ''}" data-ov><div class="mbox ${cls}" role="dialog" aria-modal="true" aria-labelledby="m-tit"><button class="vw-x mbox-x" data-mfechar aria-label="Fechar">${I('close')}</button>${html}</div></div>`;
  const alvo = (sel && $('#modal ' + sel)) || $('#modal [autofocus]') || $('#modal .mbox-x'); alvo?.focus({ preventScroll:true });
}
function fecharModal(semRender = false) { cmd = null; $('#modal').innerHTML = ''; if (!semRender) render(false); fechaCamada() }
function addIdeia(id, data, fm, avisa = true) {
  const x = ideia(id); let d = data;
  if (!d) d = proximaVaga(iso(hoje()));
  let formato = fm || x.formato; if (formato === 'reels' && C.perfil.video === 'nao') formato = 'reels-texto';
  const p = novoPost({ data:d, semana:semanaDe(d), formato, pilar:x.pilar, area:x.area, ideia:id, titulo:x.titulo });
  C.posts.push(p); C.posts.sort((a, b) => a.data.localeCompare(b.data)); salvar();
  if (avisa) toast(`No cronograma em ${fmt2(d)}.`, 'cal', { rot:'Abrir', fn:() => abrirPost(p.id) }); return p;
}
function mostrarEtica(txt, alvo) {
  const r = checagem(txt), el = $(alvo); if (!el) return; if (txt.trim() && !C.flags.etica) { C.flags.etica = true; salvar() }
  el.innerHTML = !txt.trim() ? '' : r.length ? r.map(x => `<div class="eitem ${x.nivel}">${I(x.nivel === 'proibido' ? 'close' : 'flag')}<div><b>${x.nivel === 'proibido' ? 'Revise antes de publicar' : 'Atenção'}</b><span>${E(x.msg)}</span><small>Trecho: “${E((txt.match(x.re) || [''])[0])}”</small></div></div>`).join('') : `<div class="eitem ok">${I('check')}<div><b>Nenhum alerta encontrado</b><span>Confira também o checklist antes de publicar.</span></div></div>`;
}
const CAMPOS_MET = [['seguidores', 'Seguidores'], ['alcance', 'Alcance da semana'], ['salvos', 'Salvamentos'], ['compart', 'Compartilhamentos'], ['visitas', 'Visitas ao perfil'], ['mensagens', 'Mensagens recebidas']];
function regMet(pre = {}, nota = '') {
  modal(`<span class="eyebrow">Analytics</span><h2 class="m-t" id="m-tit">Registrar semana</h2><p class="muted">Copie os números de Insights do Instagram, sempre no mesmo dia da semana.</p>
    <form id="fmet" class="fmet"><label class="campo">Último dia da semana<input type="date" name="data" value="${pre.data || iso(hoje())}" required></label>${CAMPOS_MET.map(([k, l]) => `<label class="campo">${l}<input type="number" min="0" name="${k}" inputmode="numeric" value="${pre[k] ?? ''}" required></label>`).join('')}${nota ? `<div class="nota">${I('spark')}<span>${nota}</span></div>` : ''}<div class="acoes"><button class="btn">${I('check')}Salvar semana <em>+30 XP</em></button></div></form>`);
  $('#fmet input[name="seguidores"]')?.focus();
}
// Lê a resposta colada da IA: aceita AAAA-MM-DD ou DD/MM/AAAA, “5,2 mil”, “1.234” e nomes parecidos.
const SIN_MET = { seguidores:['seguidores', 'seguidor', 'followers'], alcance:['alcance', 'contas alcancadas', 'alcancadas', 'reach'], salvos:['salvos', 'salvamentos', 'salvou'], compart:['compart', 'compartilhamentos', 'compartilhados', 'shares'], visitas:['visitas', 'visitas ao perfil', 'visitas perfil'], mensagens:['mensagens', 'conversas', 'conversas iniciadas', 'dms'] };
function lerColado(txt) {
  const n0 = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), r = {};
  const numero = v => { let s = n0(v).trim(), mil = /\bmil\b|k$/.test(s); s = s.replace(/mil|k/g, '').trim(); if (/,\d{1,2}$/.test(s) || (mil && /[.,]\d+$/.test(s))) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/[.,]/g, ''); const x = parseFloat(s) || 0; return Math.round(mil ? x * 1000 : x) };
  txt.split(/\n/).forEach(l => { const m = n0(l).match(/^\s*[-*•]?\s*([a-z ]+?)\s*[:=–-]\s*(.+)$/); if (!m) return; const k = Object.keys(SIN_MET).find(z => SIN_MET[z].includes(m[1].trim())); if (k) r[k] = numero(m[2]); else if (m[1].trim() === 'data') r.data = m[2].trim() });
  let data = r.data || txt; const a = data.match(/(\d{4})-(\d{2})-(\d{2})/), b = data.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  r.data = a ? a[0] : b ? `${b[3].length === 2 ? '20' + b[3] : b[3]}-${b[2].padStart(2, '0')}-${b[1].padStart(2, '0')}` : iso(hoje());
  return r;
}

/* ---------- busca (Ctrl K) ---------- */
let cmd = null;
const n0 = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function abrirBusca() {
  if (vw) fecharVw(true); else if ($('#modal').innerHTML) fecharModal(true);
  abreCamada(); cmd = { q:'', i:0 };
  $('#modal').innerHTML = `<div class="ov cmd-ov" data-ov><div class="cmd" role="dialog" aria-modal="true" aria-label="Buscar"><div class="cmd-in">${I('search')}<input id="cmd-q" placeholder="Buscar telas, peças, ideias e ações" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="cmd-l" aria-autocomplete="list"></div><div class="cmd-l" id="cmd-l" role="listbox" aria-label="Resultados"></div><div class="cmd-pe"><span><kbd>↑</kbd> <kbd>↓</kbd> escolher</span><span><kbd>Enter</kbd> abrir</span><span><kbd>Esc</kbd> fechar</span></div></div></div>`;
  desenhaCmd(); $('#cmd-q').focus();
}
function itensCmd() {
  const q = n0(cmd.q.trim()), tem = s => !q || n0(s).includes(q), out = [];
  const acoes = [['Nova peça', 'plus', () => { const p = addIdeia(`${C.perfil.principal}:${Math.floor(Math.random() * 10)}:pergunta`, proximaVaga(iso(hoje())), 'carrossel', false); render(false); abrirPost(p.id) }],
    ...(soProduzir() ? [] : [['Registrar semana de números', 'chart', () => regMet()]]), ['Escolher o estilo das artes', 'palette', () => modalEstilos()], [temaEscuro() ? 'Usar tema claro' : 'Usar tema escuro', temaEscuro() ? 'sun' : 'moon', () => { S.tema = temaEscuro() ? 'light' : 'dark'; salvar(); render(false) }],
    ['Trocar de conta', 'users', () => modalContas()], ['Exportar backup', 'download', () => baixar(`libs-production-${iso(hoje())}.json`, JSON.stringify(S, null, 2), 'application/json')], ['Ajuda e atalhos', 'help', () => ajuda()]];
  NAV().filter(n => n.id && tem(n.nome)).forEach(n => out.push({ g:'Telas', ic:n.ic, t:n.nome, fn:() => { location.hash = n.id } }));
  acoes.filter(([t]) => tem(t)).forEach(([t, ic, fn]) => out.push({ g:'Ações', ic, t, fn }));
  const ps = q ? C.posts.filter(p => n0(p.titulo).includes(q)).slice(0, 8) : C.posts.filter(p => p.status !== 'publicado' && p.data >= iso(hoje())).slice(0, 5);
  ps.forEach(p => out.push({ g:q ? 'Peças' : 'Próximas peças', ic:'layers', t:p.titulo, sub:fmt(p.data), fn:() => abrirPost(p.id) }));
  if (q.length >= 3) todasIdeias(C.perfil.areas).map(ideia).filter(x => n0(x.titulo).includes(q)).slice(0, 5).forEach(x => out.push({ g:'Ideias', ic:'bulb', t:x.titulo, sub:P.FORMATOS[x.formato]?.curto, fn:() => { addIdeia(x.id); render(false) } }));
  return out;
}
function desenhaCmd() {
  const l = itensCmd(), box = $('#cmd-l'); if (!box) return; cmd.l = l; cmd.i = Math.max(0, Math.min(cmd.i, l.length - 1)); let g = '';
  box.innerHTML = l.length ? l.map((x, i) => `${x.g !== g ? `<div class="cmd-g" role="presentation">${g = x.g}</div>` : ''}<button type="button" class="cmd-it ${i === cmd.i ? 'on' : ''}" role="option" id="cmd-${i}" aria-selected="${i === cmd.i}" data-cmd="${i}">${I(x.ic)}<span>${E(x.t)}</span>${x.sub ? `<small>${E(x.sub)}</small>` : ''}</button>`).join('') : `<p class="cmd-vazio">Nada encontrado para “${E(cmd.q)}”.</p>`;
  $('#cmd-q')?.setAttribute('aria-activedescendant', l.length ? 'cmd-' + cmd.i : ''); $('#cmd-' + cmd.i)?.scrollIntoView({ block:'nearest' });
}
function execCmd(i) { const x = cmd?.l?.[i]; if (!x) return; fecharModal(true); render(false); x.fn() }
/* ---------- ajuda e contas ---------- */
function ajuda() {
  const K = MAC ? '⌘' : 'Ctrl';
  const bAj = boneco('professor_livro', 'vivo');
  modal(`<div class="${bAj ? 'm-cab' : ''}">${bAj}<div><span class="eyebrow">Central de ajuda</span><h2 class="m-t" id="m-tit">Como usar a Libs Production</h2><p class="muted">Respostas curtas para as dúvidas mais comuns.</p></div></div>
    <div class="ajuda">${[['Por onde começo?', '<p>Siga os primeiros passos do Início: escolha o estilo das artes, copie uma bio e abra a primeira peça. A missão do dia mostra a próxima tarefa.</p>'],
      ['Como mudo a data de uma peça?', '<p>No computador, arraste a peça no Cronograma. No celular, use a visão <b>Lista</b> e troque a data direto, ou abra a peça e toque em “+1 dia”, “+1 semana” ou “Próximo dia livre”.</p>'],
      ['Apaguei sem querer. E agora?', '<p>Depois de apagar uma peça ou uma semana de números, aparece “Desfazer” no aviso do rodapé por alguns segundos. Ao refazer o plano, também dá para desfazer.</p>'],
      ['Como as artes ficam com a cara da minha marca?', '<p>Em Identidade, escolha a cor e o estilo das artes. As capas do cronograma passam a usar esse estilo. Em Modelos, ajuste cores, fotos e textos e baixe em PNG.</p>'],
      ['Onde ficam os meus dados?', '<p>Neste navegador, ligados ao seu e-mail da PratFlix. Para usar em outro aparelho, exporte um backup em Ajustes e importe lá.</p>'],
      ['Como sei se o post respeita a ética da OAB?', '<p>A legenda de cada peça passa pelo verificador automático, e a tela Ética confere qualquer texto. O checklist “Antes de publicar” lembra os pontos do Provimento 205/2021. O verificador ajuda, mas não substitui a sua leitura das normas.</p>'],
      ['Como registro os números?', '<p>Em Analytics, toque em “Registrar semana” e copie os 6 números de Insights do Instagram. Os números de cada peça ficam no painel da peça, depois de publicada.</p>']].map(([q, r], i) => `<details ${i ? '' : 'open'}><summary>${q}</summary><div>${r}</div></details>`).join('')}</div>
    <h3 style="margin:22px 0 4px;font-size:var(--t-sm)">Atalhos do teclado</h3><div class="atalhos"><span><kbd>${K}</kbd> <kbd>K</kbd></span><span>Buscar telas, peças e ações</span><span><kbd>?</kbd></span><span>Abrir esta ajuda</span><span><kbd>←</kbd> <kbd>→</kbd></span><span>Passar as telas da peça aberta</span><span><kbd>Esc</kbd></span><span>Fechar janelas e painéis</span></div>`);
}
function modalContas() {
  const l = S.contas.filter(c => c.perfil);
  modal(`<span class="eyebrow">Contas</span><h2 class="m-t" id="m-tit">Trocar de conta</h2><div class="contas-l">${l.map(c => `<button class="${c.id === C.id ? 'on' : ''}" data-conta="${c.id}" ${c.id === C.id ? 'aria-current="true"' : ''}>${av(c)}<span><strong>${E(c.perfil.marca || c.perfil.nome)}</strong><small>${E(c.perfil.arroba || 'sem @')} · ${c.posts.length} peças</small></span>${c.id === C.id ? `<span class="on-dot on">Aberta</span>` : I('right')}</button>`).join('')}</div>
    <div class="acoes" style="margin-top:16px"><button class="btn sec" data-acao="novaconta">${I('plus')}Adicionar conta</button><a class="btn ghost" href="#contas">Gerenciar contas</a></div>`);
}

/* ---------- arquivos ---------- */
function baixar(nome, txt, tipo) { const b = new Blob([txt], { type:tipo }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nome; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 500) }
// Agenda .ics: DTSTAMP em UTC e linhas dobradas em 75 bytes (RFC 5545).
function ics() {
  const esc = s => String(s).replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g, '\\n'), agora = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), enc = new TextEncoder();
  const dobra = l => { if (enc.encode(l).length <= 75) return l; const partes = []; let cur = ''; for (const ch of l) { if (enc.encode(cur + ch).length > (partes.length ? 74 : 75)) { partes.push(cur); cur = ch } else cur += ch } partes.push(cur); return partes.join('\r\n ') };
  const l = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Libs Production PratFlix//PT', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${esc('Libs Production · ' + marcaNome())}`];
  C.posts.forEach(p => { const d = p.data.replace(/-/g, ''), f = iso(somaDias(dataDe(p.data), 1)).replace(/-/g, ''); l.push('BEGIN:VEVENT', `UID:${p.id}@libs-production`, `DTSTAMP:${agora}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${f}`, `SUMMARY:${esc(`[${P.FORMATOS[p.formato].curto}] ${p.titulo}`)}`, `DESCRIPTION:${esc(`${STATUS[STI[p.status]].nome} · ${AREA[p.area]?.nome || ''}`)}`, 'END:VEVENT') });
  l.push('END:VCALENDAR'); return l.map(dobra).join('\r\n') + '\r\n';
}
// Importação: confere o arquivo numa cópia e guarda os dados atuais antes de trocar.
let impPend = null;
function validaImport(txt) {
  let s; try { s = JSON.parse(txt) } catch { return null }
  let l = s?.v === 2 && Array.isArray(s.contas) ? s.contas : s?.perfil ? [s] : null; if (!l) return null;
  l = l.filter(c => c && typeof c === 'object' && c.perfil && typeof c.perfil === 'object').map(c => { const o = completaConta({ ...c, id:typeof c.id === 'string' ? c.id : uid() }); delete o.v;
    o.perfil.areas = (Array.isArray(o.perfil.areas) ? o.perfil.areas : []).filter(a => AREA[a]); if (!o.perfil.areas.includes(o.perfil.principal)) o.perfil.principal = o.perfil.areas[0];
    o.perfil.nome = String(o.perfil.nome || 'Sem nome'); if (!/^\d{4}-\d{2}-\d{2}$/.test(o.perfil.inicio || '')) o.perfil.inicio = iso(segunda(hoje()));
    o.posts = o.posts.filter(p => p && typeof p.id === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(p.data) && P.FORMATOS[p.formato] && STI[p.status] !== undefined).map(p => ({ ...p, titulo:String(p.titulo || 'Sem título') }));
    o.metricas = o.metricas.filter(m => m && /^\d{4}-\d{2}-\d{2}$/.test(m.data)); return o }).filter(c => c.perfil.areas.length);
  return l.length ? { contas:l, tema:s.tema } : null;
}

/* ---------- roteamento ---------- */
const PAGS = { inicio, cronograma, carrosseis:() => pecas('carrosseis'), reels:() => pecas('reels'), outros:() => pecas('outros'), producao, ideias, roteiros, insights, publicados, analytics, conquistas, contas, identidade, estudio, etica, modelos, tendencias, ajustes };
const TIT = { inicio:'Início', cronograma:'Cronograma', carrosseis:'Carrosséis', reels:'Reels', outros:'Posts e stories', producao:'Produção', ideias:'Banco de ideias', roteiros:'Roteiros', insights:'Insights', publicados:'Publicados', analytics:'Analytics', conquistas:'Conquistas', contas:'Contas', identidade:'Identidade', estudio:'Estúdio', etica:'Ética', modelos:'Modelos', tendencias:'Tendências', ajustes:'Ajustes' };
function aplicaTema() { const t = S.tema || 'auto'; if (t === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = t }
function telaEntrar(msg = '') {
  aplicaCor(CORES[0]);
  $('#app').innerHTML = `<div class="entrar-lado"><div class="entrar-arte"><span class="entrar-grade" aria-hidden="true"></span><span class="wordmark">libs <i>production</i><small>PratFlix</small></span><div class="entrar-meio"><div><blockquote>Conteúdo jurídico com constância, método e ética.</blockquote><span class="rot">Cronograma de 6 meses, 1.000 ideias e artes na sua identidade</span></div>${boneco('bem_vindo', 'pula')}</div></div>
    <div class="entrar-form"><div class="intro"><span class="eyebrow">Entrar</span><h1>Entre com o seu e‑mail da PratFlix</h1><p>É ele que guarda o seu cronograma, as suas ideias e os seus modelos neste navegador.</p>
    <form id="fentrar" class="entrar-f" novalidate><label class="sr" for="w-email">E-mail da PratFlix</label><input id="w-email" type="email" inputmode="email" autocomplete="email" placeholder="seuemail@exemplo.com" required aria-describedby="entrar-msg"><button class="btn lg" type="submit">Entrar ${I('arrow')}</button></form>
    <p class="entrar-msg" id="entrar-msg" role="alert">${E(msg)}</p><small class="entrar-ps">A Libs Production faz parte da plataforma PratFlix, para alunos.</small></div></div></div>`;
  setTimeout(() => $('#w-email')?.focus(), 50);
}
async function entrar(email) {
  email = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return telaEntrar('Confira o e-mail: parece incompleto.');
  // No servidor, window.PAUTA_AUTH.verificar(email) confere se o e-mail é de um aluno da PratFlix (true/false).
  if (window.PAUTA_AUTH?.verificar) { try { if (!(await window.PAUTA_AUTH.verificar(email))) return telaEntrar('Não encontramos esse e-mail na PratFlix. Use o e-mail da sua conta de aluno.') } catch { return telaEntrar('Não foi possível conferir agora. Tente de novo em instantes.') } }
  EMAIL = email; try { localStorage.setItem(EMK, email) } catch {}
  S = carregar(); C = S.contas.find(c => c.id === S.atual) || S.contas[0]; salvar(); $('#app').innerHTML = ''; render();
}
function render(topo = true) {
  aplicaTema();
  if (!EMAIL) return telaEntrar();
  if (!C.perfil) { if (!$('.wiz')) onboarding(S.contas.some(c => c.perfil) ? 'conta' : 'novo'); return }
  aplicaCor(); document.body.classList.toggle('modo-produzir', soProduzir()); let h = location.hash.slice(1);
  if (soProduzir() && (h === 'insights' || h === 'analytics')) { h = 'inicio'; history.replaceState(null, '', '#inicio') }
  rota = PAGS[h] ? h : 'inicio';
  const y = window.scrollY; shell(PAGS[rota]()); document.title = `${TIT[rota]} · Libs Production`; window.scrollTo(0, topo ? 0 : y);
  document.body.classList.remove('menu-aberto'); verificaGanhos(); movimento();
}
/* ---------- movimento (só CSS + um pouco de JS; tudo desligado em prefers-reduced-motion) ---------- */
const semMov = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let rotaAnim = null, ioEntra = null;
const indPos = {};
// Indicador que desliza até o item ativo (barra lateral, botões segmentados e abas).
function indicador(key, cont, ativo, animar) {
  if (!cont || !ativo || !ativo.offsetWidth) return;
  let ind = cont.querySelector(':scope > .ind'); if (!ind) { ind = document.createElement('span'); ind.className = 'ind'; ind.setAttribute('aria-hidden', 'true'); cont.prepend(ind) }
  cont.classList.add('com-ind');
  const aba = cont.classList.contains('tabs'), alvo = { x:ativo.offsetLeft, y:aba ? ativo.offsetTop + ativo.offsetHeight - 3 : ativo.offsetTop, w:ativo.offsetWidth, h:ativo.offsetHeight };
  const pos = q => { ind.style.transform = `translate(${q.x}px, ${q.y}px)`; ind.style.width = q.w + 'px'; if (!aba) ind.style.height = q.h + 'px' };
  const ant = indPos[key];
  if (animar && ant && !semMov()) { ind.style.transition = 'none'; pos(ant); void ind.offsetWidth; ind.style.transition = ''; pos(alvo) } else { ind.style.transition = 'none'; pos(alvo); void ind.offsetWidth; ind.style.transition = '' }
  indPos[key] = alvo;
}
function deslizantes(animar = true) {
  const nav = $('.side-nav'); indicador('nav', nav, nav?.querySelector('.nav.on'), animar);
  $$('#conteudo .seg:not(.dens)').forEach((s, i) => indicador(`${rota}.seg${i}`, s, s.querySelector('[aria-pressed="true"]'), animar));
  $$('#conteudo .tabs').forEach((s, i) => indicador(`${rota}.tab${i}`, s, s.querySelector('[aria-selected="true"]'), animar));
}
window.addEventListener('resize', () => deslizantes(false));
document.fonts?.ready?.then(() => deslizantes(false));
// Entrada em cascata dos blocos da página e números que contam até o valor.
const GRADES = '.g2, .g3, .g4, .g12, .grade, .ideias, .kanban, .agenda, .fases, .badges, .mods, .meus, .virais, .achados, .estr, .glist, .idts';
function entrada() {
  const pg = $('#conteudo'); if (!pg) return; pg.classList.add('entra');
  ioEntra?.disconnect();
  ioEntra = new IntersectionObserver(es => { let k = 0; es.forEach(en => { if (!en.isIntersecting) return; const el = en.target; ioEntra.unobserve(el); el.style.setProperty('--i', Math.min(k++, 10)); el.classList.add('v'); setTimeout(() => { el.classList.remove('st-a', 'v'); el.style.removeProperty('--i') }, 2600) }) }, { rootMargin:'0px 0px -6% 0px' });
  const els = []; [...pg.children].forEach(c => { if (c.matches(GRADES)) els.push(...c.children); else els.push(c) });
  els.forEach(el => { el.classList.add('st-a'); ioEntra.observe(el) });
  setTimeout(() => $$('#conteudo .st-a:not(.v)').forEach(el => el.classList.remove('st-a')), 4000);
  $$('#conteudo [data-cnt]').forEach(el => { const fim = +el.dataset.cnt; if (!isFinite(fim) || Math.abs(fim) < 2) return; const t0 = performance.now() + 250, dur = 1100; el.textContent = num(0);
    (function f(t) { const k = Math.min(1, Math.max(0, (t - t0) / dur)), e = 1 - (1 - k) ** 3; el.textContent = num(Math.round(fim * e)); if (k < 1) requestAnimationFrame(f) })(performance.now()) });
}
function movimento() {
  const nova = rota !== rotaAnim; rotaAnim = rota;
  deslizantes(true);
  if (nova && !semMov()) entrada();
  marcaArtes();
}
// Brilho de carregamento nas artes: some quando a arte já foi escalada ao cartão.
function marcaArtes() {
  requestAnimationFrame(() => requestAnimationFrame(() => $$('.arte:not(.pronta)').forEach(a => { if (a.firstElementChild?.style.transform) a.classList.add('pronta') })));
}
new MutationObserver(() => marcaArtes()).observe($('#modal'), { childList:true });
document.fonts?.addEventListener?.('loadingdone', () => marcaArtes());
// Inclinação 3D das capas sob o mouse.
let tiltEl = null;
const soltaTilt = () => { if (!tiltEl) return; tiltEl.classList.remove('inclina'); tiltEl.style.removeProperty('--rx'); tiltEl.style.removeProperty('--ry'); tiltEl = null };
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || semMov()) return;
  const card = e.target.closest?.('.gcard, .pc-item, .foco-capa, .mod, .est'), alvo = card?.querySelector('.capa, .par, .th');
  if (alvo !== tiltEl) soltaTilt(); if (!alvo) return;
  const r = alvo.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
  alvo.classList.add('inclina'); alvo.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`); alvo.style.setProperty('--ry', `${(px * 11).toFixed(2)}deg`); tiltEl = alvo;
}, { passive:true });
document.addEventListener('mouseleave', soltaTilt); window.addEventListener('scroll', soltaTilt, { passive:true });
window.addEventListener('hashchange', () => { if (ed) { ed = null; $('#ed')?.remove(); fechaCamada() } if (vw) fecharVw(true); else if ($('#modal').innerHTML) fecharModal(true); render(); $('#conteudo')?.focus({ preventScroll:true }) });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if ((S.tema || 'auto') === 'auto' && $('.side')) render(false) });

/* ---------- eventos ---------- */
const abreMenu = on => { document.body.classList.toggle('menu-aberto', on); $$('[data-acao="menu"]').forEach(b => b.setAttribute('aria-expanded', on)); if (on) setTimeout(() => $('.side .nav.on, .side .nav')?.focus(), 30) };
document.addEventListener('click', e => { const f = ed && e.target.closest('.ed .ex [data-foto], .ed .of [data-foto], .ed [data-foto]'); if (f) { const inp = $('#ed-foto'); inp.dataset.upfoto = f.dataset.foto; inp.click() } });
document.addEventListener('click', e => {
  const t = e.target.closest('[data-principal], button, a, label, [data-ov]'); if (!t) return; const d = t.dataset;
  if (d.ov !== undefined) { if (e.target === t) fecharModal(); return }
  if (d.mfechar !== undefined) return fecharModal();
  if (d.toastacao !== undefined) { const fn = toastAcao; toastAcao = null; $('#toast').classList.remove('on'); fn?.(); return }
  if (d.pular !== undefined) { e.preventDefault(); $('#conteudo')?.focus(); return }
  if (d.cmd !== undefined) return execCmd(+d.cmd);
  // cadastro
  if (d.op) { lerWiz(); const k = d.op, v = d.v; if (d.multi) { const l = wiz.d[k] || []; wiz.d[k] = l.includes(v) ? l.filter(x => x !== v) : [...l, v]; if (!wiz.d[k].length) wiz.d[k] = [v] } else wiz.d[k] = v; desenhaWiz(); $(`[data-op="${k}"][data-v="${v}"]`)?.focus(); return }
  if (d.principal) { e.stopPropagation(); lerWiz(); wiz.d.principal = d.principal; desenhaWiz(); $(`[data-area="${d.principal}"]`)?.focus(); return }
  if (d.area) { lerWiz(); const l = wiz.d.areas; if (l.includes(d.area)) { wiz.d.areas = l.filter(x => x !== d.area); if (wiz.d.principal === d.area) wiz.d.principal = wiz.d.areas[0] || '' } else if (l.length < 4) { l.push(d.area); if (!wiz.d.principal) wiz.d.principal = d.area } else toast('Escolha até 4 áreas.', 'close'); desenhaWiz(); $(`[data-area="${d.area}"]`)?.focus(); return }
  if (d.cor) { lerWiz(); wiz.d.cor = d.cor; desenhaWiz(); $(`[data-cor="${d.cor}"]`)?.focus(); return }
  if (d.freq) { lerWiz(); wiz.d.freq = +d.freq; wiz.d.dias = DIAS_FREQ[+d.freq].slice(); desenhaWiz(); $(`[data-freq="${d.freq}"]`)?.focus(); return }
  if (d.dia) { lerWiz(); let l = diasDe(wiz.d).slice(); const n = +d.dia; if (l.includes(n) && l.length === 1) { toast('Deixe pelo menos um dia na semana.', 'close'); return } l = l.includes(n) ? l.filter(x => x !== n) : [...l, n]; wiz.d.dias = l; wiz.d.freq = l.length; desenhaWiz(); $(`[data-dia="${n}"]`)?.focus(); return }
  if (d.wiz) { lerWiz(); if (+d.wiz > 0 && wiz.passo === 5) return concluirWiz(); if (wiz.passo === -1) { wiz.vistoIntro = true; wiz.passo = 0 } else wiz.passo = Math.max(0, Math.min(5, wiz.passo + +d.wiz)); desenhaWiz(); window.scrollTo(0, 0); ($('.wiz-l input') || $('.wiz-l h2'))?.focus?.(); return }
  if (d.acao === 'abrirpauta') { location.hash = 'inicio'; render(); return }
  if (d.acao === 'cancelawiz') { wiz = { passo:0, d:{}, vistoIntro:true }; render(); return }
  if (d.acao === 'menu') { abreMenu(!document.body.classList.contains('menu-aberto')); return }
  if (d.acao === 'fechamenu') { abreMenu(false); return }
  if (d.acao === 'busca') return abrirBusca();
  if (d.acao === 'ajuda') { if (vw) fecharVw(true); return ajuda() }
  if (d.acao === 'contas') return modalContas();
  if (d.acao === 'estilos') return modalEstilos();
  if (d.acao === 'editarperfil' || d.acao === 'editar') { if ($('#modal').innerHTML) fecharModal(true); wiz = { passo:0, d:{}, vistoIntro:true }; onboarding('editar'); return }
  if (d.acao === 'tematroca') { S.tema = temaEscuro() ? 'light' : 'dark'; salvar(); render(false); $('[data-acao="tematroca"]')?.focus(); return }
  // peça aberta
  if (d.vfechar !== undefined) return fecharVw();
  if (d.vmodo) { lerVw(); vw.modo = d.vmodo; desenhaVw(); $(`[data-vmodo="${d.vmodo}"]`)?.focus(); return }
  if (d.sl) { vw.slide += +d.sl; desenhaVw(); $(`[data-sl="${d.sl}"]:not([disabled])`)?.focus() || $('[data-sl]:not([disabled])')?.focus(); return }
  if (d.slg) { vw.slide = +d.slg; desenhaVw(); $(`[data-slg="${d.slg}"]`)?.focus(); return }
  if (d.setst) { lerVw(); C.posts.find(x => x.id === vw.id).status = d.setst; salvar(); desenhaVw(); $(`[data-setst="${d.setst}"]`)?.focus(); verificaGanhos(); return }
  if (d.avanca !== undefined) { lerVw(); const p = C.posts.find(x => x.id === vw.id), i = Math.min(5, STI[p.status] + 1), falta = CHECK_PUB().length - p.check.filter(x => x < CHECK_PUB().length).length; p.status = STATUS[i].id; salvar();
    toast(i >= 4 && falta ? `${STATUS[i].nome}. Faltam ${falta} ${falta === 1 ? 'item' : 'itens'} do checklist antes de publicar.` : `${STATUS[i].nome}! +${PTS[p.status] - PTS[STATUS[i - 1].id]} XP`, i >= 4 && falta ? 'flag' : 'bolt'); if (i === 5) confete(); desenhaVw(); $('[data-avanca]')?.focus(); verificaGanhos(); return }
  if (d.vmover) { lerVw(); const p = C.posts.find(x => x.id === vw.id); remarca(p, d.vmover === 'vaga' ? proximaVaga(p.data) : iso(somaDias(dataDe(p.data), +d.vmover))); desenhaVw(); $(`[data-vmover="${d.vmover}"]`)?.focus(); return }
  if (d.regen !== undefined) { lerVw(); const p = C.posts.find(x => x.id === vw.id); if (p.roteiro) { p.versoes.push({ data:new Date().toISOString(), roteiro:p.roteiro }); p.versoes = p.versoes.slice(-8) } p.roteiro = ''; delete p.rotFmt; vw.base = rotDe(p); salvar(); desenhaVw(); toast('Roteiro do modelo de volta. O anterior ficou em Versões.', 'refresh'); return }
  if (d.restaura) { lerVw(); const p = C.posts.find(x => x.id === vw.id), v = p.versoes[+d.restaura]; p.versoes.push({ data:new Date().toISOString(), roteiro:rotDe(p) }); p.roteiro = v.roteiro === roteiro(p) ? '' : v.roteiro; if (p.roteiro) p.rotFmt = p.formato; vw.base = rotDe(p); salvar(); desenhaVw(); toast('Versão restaurada.', 'history'); return }
  if (d.delpost !== undefined) return apagaPost(vw.id);
  if (d.duppost !== undefined) return duplicaPost(vw.id);
  if (d.copyel) return copiar($('#' + d.copyel).value);
  if (d.copy) return copiar(d.copy);
  if (d.copybio) { C.flags.bio = true; salvar(); copiar(d.copybio, 'Bio copiada.'); return }
  // estilos e modelos
  if (d.estilo) { if (d.modo === 'wz') { lerWiz(); wiz.d.estilos = wiz.d.estAuto && !wiz.d.estilos.includes(d.estilo) ? [d.estilo] : alternaEstilo(wiz.d.estilos || [], d.estilo); wiz.d.estAuto = false; wiz.d.estMexeu = true; const y = scrollY; desenhaWiz(); scrollTo(0, y); $(`[data-estilo="${d.estilo}"]`)?.focus({ preventScroll:true }); return }
    C.perfil.estilos = alternaEstilo(C.perfil.estilos || [], d.estilo); if (C.perfil.estilos.length) { aplicaEstilo(C.perfil.estilos.includes(d.estilo) ? d.estilo : C.perfil.estilos[0]); C.flags.identidade = true } salvar(); return modalEstilos() }
  if (d.festilo) { filtroEst = d.festilo; if (d.modo === 'wz') { lerWiz(); desenhaWiz(); $(`[data-festilo="${d.festilo}"]`)?.focus() } else modalEstilos(); return }
  if (d.abreserie) { aplicaEstilo('serie:' + d.abreserie); salvar(); render(false); return abrirMod(d.abreserie) }
  if (d.meuestilo) { aplicaEstilo(d.meuestilo); if (!MC().TPL.some(t => t.grupo === abaMod)) abaMod = 'carrossel'; salvar(); render(false); return }
  if (d.acao === 'trocaestilos') { filtroEst = mstate().col; return modalEstilos() }
  if (d.acao === 'vertodos') { verTodos = !verTodos; render(false); return }
  if (d.col) { mstate().col = d.col; if (!MC().TPL.some(t => t.grupo === abaMod)) abaMod = MC().TPL[0].grupo; salvar(); render(false); $(`[data-col="${d.col}"]`)?.focus(); return }
  if (d.delfoto) { const antes = { ...mstate().fotos }; if (d.delfoto === 'todas') mstate().fotos = {}; else delete mstate().fotos[d.delfoto]; salvar(); render(false); toast('Fotos removidas.', 'trash', { rot:'Desfazer', fn:() => { mstate().fotos = antes; salvar(); render(false) } }); return }
  if (d.idt) { mstate().idt[mstate().col] = d.idt; C.flags.idtmod = true; salvar(); render(false); $(`[data-idt="${d.idt}"]`)?.focus(); return }
  if (d.mtab) { abaMod = d.mtab; render(false); $(`[data-mtab="${d.mtab}"]`)?.focus(); return }
  if (d.mod) return abrirMod(d.mod);
  if (d.edx !== undefined) return fecharEd();
  if (d.edaj !== undefined) { const el = $('.ed'); el.classList.toggle('aj-aberto'); $$('[data-edaj]').forEach(b => b.setAttribute('aria-expanded', el.classList.contains('aj-aberto'))); return }
  if (d.edbaixa !== undefined) return exporta();
  if (d.edpng !== undefined) return exporta(+d.edpng);
  if (d.edreset !== undefined) { const m = mstate(), guard = { txt:m.txt[ed.tid], dados:m.dados?.[ed.tid], estilo:m.estilo?.[ed.tid] }, tid = ed.tid; delete m.txt[tid]; if (m.dados) delete m.dados[tid]; if (m.estilo) delete m.estilo[tid]; salvar(); desenhaEd();
    toast('Modelo restaurado ao original.', 'refresh', { rot:'Desfazer', fn:() => { if (guard.txt) m.txt[tid] = guard.txt; if (guard.dados) (m.dados ||= {})[tid] = guard.dados; if (guard.estilo) (m.estilo ||= {})[tid] = guard.estilo; salvar(); if (ed) desenhaEd() } }); return }
  if (d.sop) return opSlide(d.sop, +d.i);
  if (d.edcores !== undefined) { setEst('cores', {}); desenhaEd(); return }
  if (d.fvir) { fVir = d.fvir; render(false); if (d.rola) document.getElementById('virais')?.scrollIntoView({ behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start' }); return }
  if (d.varea) { areaVir = d.varea; render(false); $(`[data-varea="${d.varea}"]`)?.focus(); return }
  // app
  if (d.post) { if ($('#modal').innerHTML && !vw) fecharModal(true); abrirPost(d.post); return }
  if (d.conta) { if (vw) fecharVw(true); if ($('#modal').innerHTML) fecharModal(true); C = S.contas.find(c => c.id === d.conta); S.atual = C.id; salvar(); location.hash = 'inicio'; render(); toast(`Conta aberta: ${C.perfil.marca || C.perfil.nome}`, 'users'); return }
  if (d.acao === 'novaconta') { if ($('#modal').innerHTML) fecharModal(true); wiz = { passo:0, d:{}, vistoIntro:true }; onboarding('conta'); return }
  if (d.corconta) { const c = S.contas.find(x => x.id === d.corconta); c.cor = d.k; if (c === C) C.flags.identidade = true; salvar(); render(false); $(`[data-corconta="${d.corconta}"][data-k="${d.k}"]`)?.focus(); return }
  if (d.delconta) { const c = S.contas.find(x => x.id === d.delconta);
    return modal(`<span class="eyebrow">Contas</span><h2 class="m-t" id="m-tit">Remover ${E(c.perfil.marca || c.perfil.nome)}?</h2><p class="muted">O plano, as peças e os números desta conta saem deste navegador. Dá para desfazer logo depois.</p><div class="acoes fim"><button class="btn ghost" data-mfechar>Cancelar</button><button class="btn perigo" data-delconta2="${c.id}">${I('trash')}Remover conta</button></div>`) }
  if (d.delconta2) { const i = S.contas.findIndex(c => c.id === d.delconta2), [c] = S.contas.splice(i, 1), eraAtual = C.id === c.id; if (eraAtual) { C = S.contas.find(x => x.perfil) || S.contas[0]; S.atual = C.id } salvar(); fecharModal();
    toast('Conta removida.', 'trash', { rot:'Desfazer', fn:() => { S.contas.splice(i, 0, c); if (eraAtual) { C = c; S.atual = c.id } salvar(); render(false) } }); return }
  if (d.mover) { const p = C.posts.find(x => x.id === d.mover), i = Math.max(0, Math.min(5, STI[p.status] + +d.d)); p.status = STATUS[i].id; salvar(); if (+d.d > 0) toast(`${STATUS[i].nome}! +${PTS[STATUS[i].id] - PTS[STATUS[i - 1].id]} XP`, 'bolt'); if (i === 5 && +d.d > 0) confete(); if (innerWidth < 1024 && rota === 'producao') etapaMob = p.status; render(false); return }
  if (d.etapa) { etapaMob = d.etapa; render(false); $(`[data-etapa="${d.etapa}"]`)?.focus(); return }
  if (d.missao) { const k = iso(hoje()), l = C.missoes[k] || []; C.missoes[k] = l.includes(d.missao) ? l.filter(x => x !== d.missao) : [...l, d.missao]; const ms = missoesHoje().find(z => z.k === d.missao); if (ms?.tarefa && C.missoes[k].includes(d.missao)) C.tarefas[ms.tarefa] = true; salvar(); if (C.missoes[k].includes(d.missao)) toast('Missão cumprida! +10 XP', 'target'); render(false); $(`[data-missao="${d.missao}"]`)?.focus(); return }
  if (d.addideia) { addIdeia(d.addideia); if ($('#modal').innerHTML) fecharModal(); else render(false); return }
  if (d.verideia) { const x = ideia(d.verideia), fake = novoPost({ ideia:d.verideia, area:x.area, formato:x.formato === 'reels' && C.perfil.video === 'nao' ? 'reels-texto' : x.formato, titulo:x.titulo, pilar:x.pilar });
    return modal(`<span class="lp-meta">${chipF(fake.formato)}${dot(x.area)}<small>${E(AREA[x.area].nome)} · ${P.PILARES[x.pilar].nome}</small></span><h2 class="m-t" id="m-tit">${E(x.titulo)}</h2><pre class="pre">${E(roteiro(fake))}</pre><div class="acoes"><button class="btn" data-addideia="${d.verideia}">${I('plus')}Pôr no cronograma</button><button class="btn sec" data-copy="${E(roteiro(fake))}">${I('copy')}Copiar</button></div>`) }
  if (d.fav) { const l = C.favoritas; C.favoritas = l.includes(d.fav) ? l.filter(x => x !== d.fav) : [...l, d.fav]; salvar(); render(false); $(`[data-fav="${d.fav}"]`)?.focus(); return }
  if (d.fid) { fId[d.fid] = d.v; limIdeias = 60; render(false); $(`[data-fid="${d.fid}"][data-v="${d.v}"]`)?.focus(); return }
  if (d.favf !== undefined) { fId.fav = !fId.fav; limIdeias = 60; render(false); $('[data-favf]')?.focus(); return }
  if (d.maisideias !== undefined) { limIdeias += 60; render(false); return }
  if (d.limpaideias !== undefined) { fId = { area:'todas', formato:'todos', pilar:'todos', q:'', fav:false }; limIdeias = 60; render(false); return }
  if (d.limpabusca !== undefined) { filtroP.q = ''; render(false); return }
  if (d.mes) { const n = +d.mes; mesCal = n ? new Date(mesCal.getFullYear(), mesCal.getMonth() + n, 1) : new Date(hoje().getFullYear(), hoje().getMonth(), 1); render(false); $(`[data-mes="${d.mes}"]`)?.focus(); return }
  if (d.semc) { const n = +d.semc; semCal = n ? somaDias(semCal, n * 7) : segunda(hoje()); render(false); $(`[data-semc="${d.semc}"]`)?.focus(); return }
  if (d.vcron) { vistaCron = d.vcron; listaN = 6; render(false); $(`[data-vcron="${d.vcron}"]`)?.focus(); return }
  if (d.listamais !== undefined) { listaN += 6; render(false); return }
  if (d.irfase) { e.preventDefault(); $('#fase-' + d.irfase)?.scrollIntoView({ behavior:'smooth', block:'start' }); return }
  if (d.novo) { const f = d.fmt || 'carrossel', ar = C.perfil.principal, mo = { carrossel:'pergunta', reels:'mito', post:'quando' }[f] || 'pergunta'; const p = addIdeia(`${ar}:${Math.floor(Math.random() * 10)}:${mo}`, d.novo, f, false); render(false); abrirPost(p.id); return }
  if (d.fst) { filtroP.st = d.fst; render(false); $(`[data-fst="${d.fst}"]`)?.focus(); return }
  if (d.dens) { filtroP.dens = +d.dens; render(false); return }
  if (d.prodf) { window.__pf = d.prodf; etapaMob = null; render(false); $(`[data-prodf="${d.prodf}"]`)?.focus(); return }
  if (d.ord) { window.__ord = d.ord; render(false); $(`[data-ord="${d.ord}"]`)?.focus(); return }
  if (d.per) { perA = +d.per; render(false); $(`[data-per="${d.per}"]`)?.focus(); return }
  if (d.abarot) { abaRot = d.abarot; render(false); $(`[data-abarot="${d.abarot}"]`)?.focus(); return }
  if (d.estr) { const fake = novoPost({ ideia:`${C.perfil.principal}:0:${{ carrossel:'passo', reels:'mito', 'reels-texto':'mito', post:'quando', stories:'caixa', live:'live', youtube:'longo' }[d.estr]}`, area:C.perfil.principal, formato:d.estr, titulo:'', pilar:'educar' });
    return modal(`<span class="eyebrow">Estrutura</span><h2 class="m-t" id="m-tit">${P.FORMATOS[d.estr].nome}</h2><p class="muted">${P.FORMATOS[d.estr].dur}</p><pre class="pre">${E(roteiro(fake))}</pre>`) }
  if (d.abaest) { abaEst = d.abaest; render(false); $(`[data-abaest="${d.abaest}"]`)?.focus(); return }
  if (d.delmet) { const r = C.metricas.find(m => m.data === d.delmet); C.metricas = C.metricas.filter(m => m !== r); salvar(); render(false); toast(`Semana de ${fmt(r.data)} apagada.`, 'trash', { rot:'Desfazer', fn:() => { C.metricas.push(r); salvar(); render(false) } }); return }
  if (d.tema) { S.tema = d.tema; salvar(); render(false); $(`[data-tema="${d.tema}"]`)?.focus(); return }
  if (d.acao === 'regmet') return regMet();
  if (d.acao === 'leitura') { render(false); toast('Leitura refeita com os dados mais recentes.', 'spark'); return }
  if (d.acao === 'exportar') return baixar(`libs-production-${iso(hoje())}.json`, JSON.stringify(S, null, 2), 'application/json');
  if (d.acao === 'ics') return baixar('libs-production-agenda.ics', ics(), 'text/calendar');
  if (d.acao === 'modoproduzir') { C.perfil.modo = 'produzir'; salvar(); location.hash = 'inicio'; render(); toast('Modo produzir: as telas de números ficaram escondidas. Dá para voltar em Ajustes.', 'pen'); return }
  if (d.acao === 'modocompleto') { C.perfil.modo = 'completo'; salvar(); render(false); toast('Insights e Analytics de volta ao menu.', 'chart'); return }
  if (d.acao === 'colarmet') return modal(`<span class="eyebrow">Analytics</span><h2 class="m-t" id="m-tit">Colar a resposta da IA</h2><p class="muted">Cole as linhas que a IA devolveu. Você confere os números antes de salvar.</p><label class="sr" for="colamet">Resposta da IA</label><textarea id="colamet" rows="9" placeholder="data: 08/11/2026&#10;seguidores: 548&#10;alcance: 5,2 mil&#10;…"></textarea><div class="acoes" style="margin-top:14px"><button class="btn" data-acao="lercolado">${I('check')}Conferir os números</button></div>`);
  if (d.acao === 'lercolado') { const r = lerColado($('#colamet').value), achou = CAMPOS_MET.filter(([k]) => r[k] !== undefined).length;
    if (!achou) return toast('Não encontrei os números. Confira o texto colado.', 'close');
    return regMet(r, `${achou} de 6 números encontrados na resposta. Confira e complete antes de salvar.`) }
  if (d.acao === 'impsub' || d.acao === 'impjunta') { if (!impPend) return; try { localStorage.setItem(chave() + ':antes-import', JSON.stringify(S)) } catch {}
    if (d.acao === 'impsub') { S = { v:2, rev:revGuardada(), contas:impPend.contas, atual:impPend.contas[0].id, tema:impPend.tema || S.tema } } else { const ids = new Set(S.contas.map(c => c.id)); impPend.contas.forEach(c => { if (ids.has(c.id)) c.id = uid(); S.contas.push(c) }); S.contas = S.contas.filter(c => c.perfil || S.contas.length === 1) }
    C = S.contas.find(c => c.id === S.atual && c.perfil) || S.contas.find(c => c.perfil) || S.contas[0]; S.atual = C.id; S.rev = revGuardada(); impPend = null; salvar(); fecharModal(true); render(); toast('Dados importados. A versão anterior ficou guardada como cópia.', 'upload'); return }
  if (d.acao === 'sair') { if ($('#modal').innerHTML) fecharModal(true); EMAIL = ''; try { localStorage.removeItem(EMK) } catch {} history.replaceState(null, '', location.pathname); render(); return }
  if (d.acao === 'zerar1') { $('#zerar').innerHTML = `<p class="small"><b>Apagar tudo deste navegador?</b> Contas, planos e números somem. Exporte um backup antes, se quiser guardar.</p><div class="acoes" style="margin-top:10px"><button class="btn perigo" data-acao="zerar2">${I('trash')}Sim, apagar tudo</button><button class="btn ghost" data-acao="cancelar">Cancelar</button></div>`; $('[data-acao="zerar2"]')?.focus(); return }
  if (d.acao === 'cancelar') return render(false);
  if (d.acao === 'zerar2') { try { localStorage.removeItem(chave()); localStorage.setItem(KEYMIG, '1') } catch {} S = carregar(); C = S.contas[0]; wiz = { passo:0, d:{} }; history.replaceState(null, '', location.pathname); onboarding('novo'); return }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.tarefa) { C.tarefas[t.dataset.tarefa] = t.checked; salvar(); if (t.checked) toast('Tarefa concluída! +15 XP', 'target'); render(false); $(`[data-tarefa="${t.dataset.tarefa}"]`)?.focus(); return }
  if (t.dataset.pchk && vw) { const p = C.posts.find(x => x.id === vw.id), i = +t.dataset.pchk; p.check = t.checked ? [...new Set([...p.check, i])] : p.check.filter(x => x !== i); salvar(); const n = p.check.filter(x => x < CHECK_PUB().length).length, c = $('.check-pub'); if (c) { c.querySelector('.sec-t small').textContent = `${n}/${CHECK_PUB().length}`; c.querySelector('.barra b').style.width = n / CHECK_PUB().length * 100 + '%' } return }
  if (t.dataset.num && vw) { lerVw(); return }
  if (t.dataset.mudadata) { const p = C.posts.find(x => x.id === t.dataset.mudadata); if (p && t.value) { remarca(p, t.value); render(false) } return }
  if (t.id === 'vw-data' || t.id === 'vw-fmt') { const p = C.posts.find(x => x.id === vw.id), antes = p.data; lerVw(); if (t.id === 'vw-data' && t.value && t.value !== antes) { p.data = antes; remarca(p, t.value) } desenhaVw(); $('#' + t.id)?.focus(); return }
  if (t.id === 'gt') { temaG = t.value; render(false); $('#gt')?.focus(); return }
  if (t.dataset.upfoto) { const f = t.files[0], k = t.dataset.upfoto; if (f) fotoDe(f).then(u => { const F = mstate().fotos, antes = F[k]; F[k] = u; if (salvar()) toast('Foto aplicada nos modelos.', 'cam'); else { if (antes) F[k] = antes; else delete F[k] } ed ? desenhaEd() : render(false) }).catch(() => toast('Não foi possível ler esta imagem.', 'close')); return }
  if (ed && t.dataset?.est === 'grao') { setEst('grao', t.checked); desenhaSlides(); return }
  if (ed && t.dataset?.corEd) { desenhaEd(); return }
  if (t.id === 'ed-idt') { mstate().idt[mstate().col] = t.value; salvar(); desenhaEd(); $('#ed-idt')?.focus(); return }
  if (t.id === 'ed-post') { const p = C.posts.find(x => x.id === t.value); if (!p) return; const o = mstate().txt[ed.tid] ||= {}, ar = AREA[p.area]?.nome || ''; if (mstate().dados?.[ed.tid]?.s) { mstate().dados[ed.tid].s[0].titulo = p.titulo; mstate().dados[ed.tid].area = ar } else if (mstate().col === 'editorial') { o['s.0.titulo'] = p.titulo; o.area = ar } else { o.titulo = p.titulo; o.tag = ar; o.area = ar } salvar(); desenhaEd(); toast('Título e área da peça aplicados. Ajuste o resto no slide.', 'pen'); return }
  if (t.id === 'w-manter') { wiz.d.manter = t.checked; return }
  if (t.id === 'w-corlivre') { lerWiz(); wiz.d.cor = t.value; desenhaWiz(); return }
  if (t.id === 'corlivre') { C.cor = t.value; C.flags.identidade = true; salvar(); render(false); return }
  if (t.id === 'imp') { const f = t.files[0]; if (!f) return; f.text().then(txt => { const r = validaImport(txt); t.value = ''; if (!r) return toast('Arquivo inválido. Use um arquivo exportado pela Libs Production.', 'close', null, 5000); impPend = r; const np = r.contas.reduce((s, c) => s + c.posts.length, 0);
    modal(`<span class="eyebrow">Importar</span><h2 class="m-t" id="m-tit">Importar ${r.contas.length} ${r.contas.length === 1 ? 'conta' : 'contas'}?</h2><p class="muted">O arquivo tem ${r.contas.map(c => E(c.perfil.marca || c.perfil.nome)).join(', ')}, com ${np} peças no total. Os dados atuais ficam guardados como cópia antes da troca.</p><div class="acoes fim" style="margin-top:20px"><button class="btn ghost" data-mfechar>Cancelar</button><button class="btn sec" data-acao="impjunta">Juntar às contas atuais</button><button class="btn" data-acao="impsub">Substituir tudo</button></div>`) }) }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (ed && t.dataset?.k) { const v = t.innerText.replace(/\n{3,}/g, '\n\n').replace(/\n$/, ''), m = mstate(); if (m.dados?.[ed.tid]) setK(m.dados[ed.tid], t.dataset.k, v); else (m.txt[ed.tid] ||= {})[t.dataset.k] = v; salvar(); return }
  if (ed && t.dataset?.est && t.type === 'range') { setEst(t.dataset.est, +t.value); const b = $(`[data-v="${t.dataset.est}"]`); if (b) b.textContent = (t.max <= 3 ? Math.round(t.value * 100) : t.value) + '%'; clearTimeout(t.__t); t.__t = setTimeout(desenhaSlides, 60); return }
  if (ed && t.dataset?.corEd) { const st = estDe(ed.tid); setEst('cores', { ...st.cores, [t.dataset.corEd]:t.value }); clearTimeout(t.__t); t.__t = setTimeout(desenhaSlides, 80); return }
  if (t.id === 'cmd-q') { cmd.q = t.value; cmd.i = 0; desenhaCmd(); return }
  if (t.id === 'fq' || t.id === 'fpq') { if (t.id === 'fq') { fId.q = t.value; limIdeias = 60 } else filtroP.q = t.value; clearTimeout(t.__t); const id = t.id; t.__t = setTimeout(() => { const pos = t.selectionStart; render(false); const n = $('#' + id); n.focus(); n.setSelectionRange(pos, pos) }, 250); return }
  if (t.id === 'etx') return mostrarEtica(t.value, '#eres');
  if (t.id === 'w-nome' || t.id === 'w-marca') { lerWiz(); const b = $('[data-wiz="1"]'); if (t.id === 'w-nome' && b) b.disabled = t.value.trim().length < 2; const r = $('.wiz-r'); if (r) r.innerHTML = previa(); const lg = $('.w-logo'); if (lg) lg.textContent = (wiz.d.marca || wiz.d.nome || 'L')[0].toUpperCase(); return }
  if (t.id === 'vw-leg') { const p = C.posts.find(x => x.id === vw.id); $('#vw-et').innerHTML = alertaHTML(checagem(t.value + '\n' + rotDe(p))); $('.leg-f small').textContent = `${t.value.length} caracteres · ${(t.value.match(/#/g) || []).length} hashtags`; clearTimeout(t.__t); t.__t = setTimeout(lerVw, 400) }
});
document.addEventListener('focusin', e => { const t = e.target; if (ed && t.dataset?.k && !t.dataset.cru) { const v = t.dataset.k.split('.').reduce((o, z) => o?.[z], dadosMod(ed.tid)); t.dataset.cru = '1'; t.textContent = String(v ?? ''); const r = document.createRange(); r.selectNodeContents(t); r.collapse(false); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r) } });
document.addEventListener('focusout', e => { if (ed && e.target.dataset?.k && !e.relatedTarget?.dataset?.k) setTimeout(() => { if (ed && !document.activeElement?.dataset?.k) desenhaSlides() }, 0) });
document.addEventListener('submit', e => {
  if (e.target.id === 'fentrar') { e.preventDefault(); return entrar($('#w-email').value) }
  if (e.target.id !== 'fmet') return; e.preventDefault(); const r = Object.fromEntries(new FormData(e.target).entries());
  CAMPOS_MET.forEach(([k]) => r[k] = +r[k] || 0);
  const antes = C.metricas.find(m => m.data === r.data); C.metricas = C.metricas.filter(m => m.data !== r.data).concat(r); if (!salvar()) { C.metricas = C.metricas.filter(m => m !== r); if (antes) C.metricas.push(antes); return } fecharModal(); toast(antes ? 'Semana atualizada.' : 'Semana registrada! +30 XP', 'chart');
});
document.addEventListener('keydown', e => {
  const tag = document.activeElement?.tagName, digitando = /INPUT|TEXTAREA|SELECT/.test(tag) || document.activeElement?.isContentEditable;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && EMAIL && C.perfil && !$('.wiz')) { e.preventDefault(); if (cmd) fecharModal(); else abrirBusca(); return }
  if (cmd && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); cmd.i = (cmd.i + (e.key === 'ArrowDown' ? 1 : -1) + cmd.l.length) % Math.max(1, cmd.l.length); desenhaCmd(); return }
  if (cmd && e.key === 'Enter' && document.activeElement?.id === 'cmd-q') { e.preventDefault(); return execCmd(cmd.i) }
  if (e.key === 'Escape') { if (ed) { if ($('.ed.aj-aberto')) { $('.ed').classList.remove('aj-aberto'); return } return fecharEd() } if (vw) return fecharVw(); if ($('#modal').innerHTML) return fecharModal(); if (document.body.classList.contains('menu-aberto')) { abreMenu(false); $('.topbar [data-acao="menu"]')?.focus(); return } }
  if (e.key === '?' && !digitando && EMAIL && C.perfil && !$('.wiz') && !ed) { e.preventDefault(); if (vw) fecharVw(true); if (!$('#modal').innerHTML) ajuda(); return }
  if (vw && vw.modo === 'ver' && !digitando) { if (e.key === 'ArrowRight') { vw.slide++; desenhaVw() } if (e.key === 'ArrowLeft' && vw.slide) { vw.slide--; desenhaVw() } }
  // Foco preso dentro da janela aberta (editor, peça, janela, menu no celular).
  if (e.key === 'Tab') { const r = ed ? $('#ed .ed') : $('#modal .vw, #modal .mbox, #modal .cmd') || (document.body.classList.contains('menu-aberto') ? $('#side') : null); if (!r) return;
    const f = focaveis(r); if (!f.length) return; const i = f.indexOf(document.activeElement);
    if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus() } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus() } }
});
document.addEventListener('dragstart', e => { const c = e.target.closest?.('[data-drag]'); if (c) { e.dataTransfer.setData('text/plain', c.dataset.drag); e.dataTransfer.effectAllowed = 'move'; c.classList.add('arrastando') } });
document.addEventListener('dragend', e => { e.target.classList?.remove('arrastando'); $$('.alvo').forEach(z => z.classList.remove('alvo')) });
document.addEventListener('dragover', e => { const z = e.target.closest?.('[data-drop],[data-dropst]'); if (z) { e.preventDefault(); z.classList.add('alvo') } });
document.addEventListener('dragleave', e => { const z = e.target.closest?.('[data-drop],[data-dropst]'); if (z && !z.contains(e.relatedTarget)) z.classList.remove('alvo') });
document.addEventListener('drop', e => {
  const z = e.target.closest?.('[data-drop],[data-dropst]'); if (!z) return; e.preventDefault(); const p = C.posts.find(x => x.id === e.dataTransfer.getData('text/plain')); if (!p) return;
  if (z.dataset.drop) { if (z.dataset.drop !== p.data) remarca(p, z.dataset.drop) }
  else { const antes = p.status; p.status = z.dataset.dropst; salvar(); if (antes !== p.status) { toast(`${STATUS[STI[p.status]].nome}!`, 'bolt', { rot:'Desfazer', fn:() => { p.status = antes; salvar(); render(false) } }); if (p.status === 'publicado') confete() } }
  render(false);
});

render();
})();
