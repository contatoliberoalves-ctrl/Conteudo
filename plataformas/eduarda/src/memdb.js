// ---------- banco local (fora do Claude) ----------
// Quando a página abre fora do artifact (arquivo do zip, outro servidor), não existe window.claude.
// Este banco tem a mesma interface do banco do artifact e guarda tudo no localStorage deste aparelho,
// para a área do aluno e o painel funcionarem igual. No ar (no Claude), quem vale é o banco do artifact.
const MEMDB = (() => {
  const K = 'ec-memdb'; let dados = {}; try { dados = JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch { dados = {}; }
  const ouv = {}, copia = v => JSON.parse(JSON.stringify(v));
  const grava = () => { try { localStorage.setItem(K, JSON.stringify(dados)); } catch {} };
  const snap = n => ({ docs: Object.entries(dados[n] || {}).map(([id, v]) => ({ id, data: () => copia(v) })) });
  const avisa = n => { grava(); (ouv[n] || []).forEach(f => setTimeout(() => f(snap(n)), 0)); };
  const col = n => ({
    doc: id => ({
      get: async () => { const v = dados[n]?.[id]; return { exists: !!v, id, data: () => (v ? copia(v) : undefined) }; },
      set: async v => { (dados[n] = dados[n] || {})[id] = copia(v); avisa(n); },
      update: async v => { if (!dados[n]?.[id]) throw new Error('Registro não encontrado.'); Object.assign(dados[n][id], copia(v)); avisa(n); },
      delete: async () => { if (dados[n]) delete dados[n][id]; avisa(n); },
    }),
    add: async v => { const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7); (dados[n] = dados[n] || {})[id] = copia(v); avisa(n); return { id }; },
    onSnapshot: (f) => { (ouv[n] = ouv[n] || []).push(f); setTimeout(() => f(snap(n)), 0); return () => { ouv[n] = (ouv[n] || []).filter(x => x !== f); }; },
  });
  return { local: true, collection: col, semear: (n, docs) => { dados[n] = { ...(dados[n] || {}), ...copia(docs) }; avisa(n); },
    apagarExemplos: n => { Object.keys(dados[n] || {}).forEach(id => { if (dados[n][id]?.origem === 'exemplo') delete dados[n][id]; }); avisa(n); } };
})();
const USER_LOCAL = {
  local: true,
  id: async () => { let i = store.get('ec-uid', ''); if (!i) { i = 'aparelho-' + Math.random().toString(36).slice(2, 10); store.set('ec-uid', i); } return i; },
  can: async () => true,
  canEdit: async () => !!store.get('ec-adm-local', false),
};

// alunos de exemplo para o painel local (fictícios, marcados com origem "exemplo")
function semearExemplos() {
  const nomes = ['Ana Beatriz Lima', 'Bruno Carvalho', 'Camila Rocha', 'Daniela Moura', 'Eduardo Pires', 'Fernanda Alves', 'Gabriela Nunes', 'Helena Duarte',
    'Isabela Freitas', 'João Pedro Santos', 'Larissa Melo', 'Marina Costa', 'Natália Ribeiro', 'Paula Teixeira', 'Rafaela Gomes', 'Sofia Barros'];
  const ufs = ['PE', 'PE', 'PE', 'SP', 'RJ', 'BA', 'PB', 'CE', 'MG', 'PE', 'RN', 'AL', 'PE', 'DF', 'SP', 'PE'];
  const fases = ['2', '2', 'rep', '1', '2', 'rep', '2', '1', 'org', '2', 'rep', '2', '1', '2', 'rep', '2'];
  let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const itens = todasQ(), docs = {};
  nomes.forEach((nome, k) => {
    const resp = {}, dias = [], n = Math.floor(rnd() * itens.length * 0.8) + 3, agora = Date.now();
    [...itens].sort(() => rnd() - 0.5).slice(0, n).forEach(q => { const t = agora - Math.floor(rnd() * 20) * 864e5; resp[q.id] = { e: 0, ok: rnd() < 0.68, t }; dias.push(isoDe(new Date(t))); });
    const xp = Object.values(resp).reduce((a, r) => a + (r.ok ? XP_ACERTO : XP_ERRO), 0) + Math.floor(rnd() * 6) * XP_DESAFIO;
    docs['exemplo-' + (k + 1)] = { nome, estado: ufs[k], fase: fases[k], materia: 'Direito Civil', whats: `(81) 9${String(8000 + k * 137).padStart(4, '0')}-${String(1000 + k * 71).slice(-4)}`,
      email: nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '.') + '@exemplo.com', criado: agora - Math.floor(rnd() * 40) * 864e5,
      ultimo: agora - Math.floor(rnd() * 9) * 864e5, xp, resp, dias: [...new Set(dias)], desafios: {}, missoes: {}, relampago: Math.floor(rnd() * 14), maiorCombo: Math.floor(rnd() * 9), origem: 'exemplo' };
  });
  MEMDB.semear('alunos', docs);
}
