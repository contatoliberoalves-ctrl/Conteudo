// Tudo o que é do leitor: grifos, notas, favoritos, esboços, leitura e preferências.
// Guarda no navegador e, quando aberto no Claude, também numa área privada da conta (db).
const K = 'vereda:v1', KP = 'vereda:prefs';
const le = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
export const itens = le(K, {});
export const prefs = Object.assign({ ver: 'blj', ver2: 'nbv', modo: 'texto', tam: 19, alt: 1.75, fonte: 'serifa', larg: 40, linhas: 0, titulos: true, numeros: true, tema: '', pos: null, rec: [] }, le(KP, {}));
const ouvintes = new Set();
export const aoMudar = f => ouvintes.add(f);
const avisa = o => ouvintes.forEach(f => f(o));
const local = () => { try { localStorage.setItem(K, JSON.stringify(itens)); } catch { } };
export function salvaPrefs(o) { Object.assign(prefs, o); try { localStorage.setItem(KP, JSON.stringify(prefs)); } catch { } }
export const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const lista = t => Object.values(itens).filter(x => x.t === t && !x.del);
let col = null; const fila = new Map(); let rodando = false; export let nuvem = false;
export function salva(x, quieto) {
  x.id ??= novoId(); x.cri ??= Date.now(); x.upd = Date.now(); itens[x.id] = x; local(); envia(x.id, 700); if (!quieto) avisa(x); return x;
}
export function apaga(id) { const x = itens[id]; if (!x) return; itens[id] = { id, t: x.t, del: 1, upd: Date.now() }; local(); envia(id, 0); avisa(itens[id]); return x; }
export function restaura(x) { delete x.del; return salva({ ...x }); }
function envia(id, ms) { if (!col) return; clearTimeout(fila.get(id)); fila.set(id, setTimeout(() => { fila.delete(id); prontos.add(id); esvazia(); }, ms)); }
const prontos = new Set();
async function esvazia() {
  if (rodando) return; rodando = true;
  while (prontos.size) {
    const id = prontos.values().next().value; prontos.delete(id);
    try { await col.doc(id).set(JSON.parse(JSON.stringify(itens[id]))); } catch { break; }   // tenta de novo na próxima mudança ou abertura
  }
  rodando = false;
}
export async function ligaNuvem() {
  if (!self.claude?.use) return;
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return;
    const eu = await user.id(); if (!eu) return;
    const c = db.collection('data/users/' + eu);
    c.onSnapshot(s => {
      let mudou = false; const la = {};
      s.docs.forEach(d => { const x = d.data(); if (!x?.id) return; la[x.id] = x.upd || 0; if (!itens[x.id] || (x.upd || 0) > (itens[x.id].upd || 0)) { itens[x.id] = JSON.parse(JSON.stringify(x)); mudou = true; } });
      if (mudou) { local(); avisa(null); }
      if (!s.metadata?.fromCache && !nuvem) { nuvem = true; col = c; Object.values(itens).forEach(x => { if ((x.upd || 0) > (la[x.id] ?? -1)) prontos.add(x.id); }); esvazia(); avisa(null); }
    }, () => { });
  } catch { }
}
// leitura: um item por livro
export function lido(l, c) { return !!itens['lido-' + l]?.caps?.includes(c); }
export function marcaLido(l, c, sim) {
  const x = itens['lido-' + l] || { id: 'lido-' + l, t: 'l', l, caps: [] };
  const s = new Set(x.caps || []); sim ? s.add(c) : s.delete(c); salva({ ...x, t: 'l', l, caps: [...s].sort((a, b) => a - b), del: undefined });
}
