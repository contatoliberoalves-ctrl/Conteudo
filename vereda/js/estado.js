// Tudo o que é do leitor: grifos, notas, favoritos, esboços, leitura, planos e preferências.
// Guarda no navegador e, quando há conta (Supabase, conta.js) ou quando aberto no Claude (db), também na nuvem.
const K = 'vereda:v1', KP = 'vereda:prefs';
const le = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
export const itens = le(K, {});
export const prefs = Object.assign({ ver: 'blj', ver2: 'nbv', modo: 'texto', tam: 19, alt: 1.75, fonte: 'serifa', larg: 40, linhas: 0, titulos: true, numeros: true, tema: '', pos: null, rec: [] }, le(KP, {}));
const ouvintes = new Set();
export const aoMudar = f => ouvintes.add(f);
export const aoLer = new Set(); // (livro, capítulo) quando alguém marca um capítulo como lido
const avisa = o => ouvintes.forEach(f => f(o));
const local = () => { try { localStorage.setItem(K, JSON.stringify(itens)); } catch { } };
export function salvaPrefs(o) { Object.assign(prefs, o); try { localStorage.setItem(KP, JSON.stringify(prefs)); } catch { } }
export const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const lista = t => Object.values(itens).filter(x => x.t === t && !x.del);
export let nuvem = false;
let grava = null, rodando = false, espera = 0; const fila = new Set(), ativ = { leituras: 0, marcas: 0, minutos: 0 };
const dia = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function anotaDia(le, ma) { const id = 'dia-' + dia(), x = itens[id] || { id, t: 'd', le: 0, ma: 0, cri: Date.now() }; itens[id] = { ...x, le: Math.max(0, x.le + le), ma: x.ma + ma, upd: Date.now() }; ativ.leituras += le; ativ.marcas += ma; envia(id, 900); }
export function salva(x, quieto) {
  const novo = !x.id || !itens[x.id] || itens[x.id].del; x.id ??= novoId(); x.cri ??= Date.now(); x.upd = Date.now(); itens[x.id] = x; if (novo && 'nmfeg'.includes(x.t)) anotaDia(0, 1); local(); envia(x.id, 700); if (!quieto) avisa(x); return x;
}
export function apaga(id) { const x = itens[id]; if (!x) return; itens[id] = { id, t: x.t, del: 1, upd: Date.now() }; local(); envia(id, 0); avisa(itens[id]); return x; }
export function restaura(x) { delete x.del; return salva({ ...x }); }
function envia(id, ms) { fila.add(id); if (!grava) return; clearTimeout(espera); espera = setTimeout(esvazia, ms); }
export async function esvazia() {
  if (rodando || !grava) return; rodando = true; let falhou = false;
  while (grava && (fila.size || ativ.minutos) && !falhou) {
    const l0 = [...fila].slice(0, 100), L = l0.filter(k => itens[k]), at = { ...ativ }; l0.forEach(k => fila.delete(k)); ativ.leituras = ativ.marcas = ativ.minutos = 0;
    try { await grava(L.map(k => JSON.parse(JSON.stringify(itens[k]))), at); } catch { L.forEach(k => fila.add(k)); for (const k in at) ativ[k] += at[k]; falhou = true; }
  }
  rodando = false; if (falhou && grava) { clearTimeout(espera); espera = setTimeout(esvazia, 30000); }
}
// recebe o que veio da nuvem; fica a versão mais nova de cada item
export function recebe(L) { let m = false; for (const x of L) if (x?.id && (!itens[x.id] || (x.upd || 0) > (itens[x.id].upd || 0))) { itens[x.id] = JSON.parse(JSON.stringify(x)); m = true; } if (m) { local(); avisa(null); } return m; }
export function ligaGravador(f, la) { grava = f; nuvem = true; Object.values(itens).forEach(x => { if ((x.upd || 0) > (la[x.id] ?? -1)) fila.add(x.id); }); esvazia(); avisa(null); }
export const pendentes = () => fila.size;
export function desligaGravador() { grava = null; nuvem = false; fila.clear(); clearTimeout(espera); }
export function limpaTudo() { for (const k in itens) delete itens[k]; try { localStorage.removeItem(K); } catch { } salvaPrefs({ pos: null, rec: [], trilha: undefined, epoca: undefined }); avisa(null); }
// minutos de uso: só com a página à vista e mexida há pouco
let mexeu = Date.now(); for (const e of ['pointerdown', 'keydown', 'scroll']) addEventListener(e, () => mexeu = Date.now(), { passive: true, capture: true });
setInterval(() => { if (grava && !document.hidden && Date.now() - mexeu < 12e4) { ativ.minutos++; if (ativ.minutos >= 3) esvazia(); } }, 6e4);
addEventListener('visibilitychange', () => { if (document.hidden) esvazia(); });
export async function ligaClaude() {
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const eu = await user.id(); if (!eu) return; const c = db.collection('data/users/' + eu);
    c.onSnapshot(s => {
      const D = s.docs.map(d => d.data()), la = {}; D.forEach(x => { if (x?.id) la[x.id] = x.upd || 0; }); recebe(D);
      if (!s.metadata?.fromCache && !nuvem) ligaGravador(async L => { for (const x of L) await c.doc(x.id).set(x); }, la);
    }, () => { });
  } catch { }
}
// leitura: um item por livro
export function lido(l, c) { return !!itens['lido-' + l]?.caps?.includes(c); }
export function marcaLido(l, c, sim) {
  const x = itens['lido-' + l] || { id: 'lido-' + l, t: 'l', l, caps: [] }, tinha = lido(l, c);
  const s = new Set(x.caps || []); sim ? s.add(c) : s.delete(c); if (!!sim !== tinha) anotaDia(sim ? 1 : -1, 0); salva({ ...x, t: 'l', l, caps: [...s].sort((a, b) => a - b), del: undefined }); if (sim) aoLer.forEach(f => f(l, c));
}
