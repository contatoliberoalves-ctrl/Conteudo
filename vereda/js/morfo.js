// Explica em português os códigos de morfologia do STEPBible.
const G = { P: { N: 'substantivo', A: 'adjetivo', T: 'artigo', V: 'verbo', P: 'pronome pessoal', R: 'pronome relativo', C: 'pronome recíproco', D: 'pronome demonstrativo', K: 'pronome correlativo', I: 'pronome interrogativo', X: 'pronome indefinido', Q: 'pronome', F: 'pronome reflexivo', S: 'pronome possessivo', ADV: 'advérbio', CONJ: 'conjunção', COND: 'condicional', PRT: 'partícula', PREP: 'preposição', INJ: 'interjeição', ARAM: 'palavra aramaica', HEB: 'palavra hebraica' },
  t: { P: 'presente', I: 'imperfeito', F: 'futuro', A: 'aoristo', R: 'perfeito', L: 'mais-que-perfeito' }, v: { A: 'voz ativa', M: 'voz média', P: 'voz passiva', E: 'média ou passiva', D: 'voz média', O: 'voz passiva', N: 'média ou passiva' }, m: { I: 'indicativo', S: 'subjuntivo', O: 'optativo', M: 'imperativo', N: 'infinitivo', P: 'particípio' },
  c: { N: 'nominativo', G: 'genitivo', D: 'dativo', A: 'acusativo', V: 'vocativo' }, n: { S: 'singular', P: 'plural' }, g: { M: 'masculino', F: 'feminino', N: 'neutro' } };
const H = { N: { c: 'substantivo', p: 'nome próprio', g: 'gentílico' }, A: { a: 'adjetivo', c: 'numeral', g: 'gentílico', o: 'ordinal' }, P: { d: 'demonstrativo', f: 'pronome', i: 'interrogativo', p: 'pronome pessoal', r: 'relativo' }, T: { a: 'advérbio', d: 'artigo', e: 'exortação', i: 'interrogativa', j: 'interjeição', m: 'demonstrativa', n: 'negação', o: 'marca do objeto direto', p: 'partícula', r: 'relativa' },
  st: { q: 'qal', N: 'nifal', p: 'piel', P: 'pual', h: 'hifil', H: 'hofal', t: 'hitpael', o: 'polel', O: 'polal', r: 'hitpolel', Q: 'qal passivo', l: 'pilpel', D: 'nitpael', a: 'afel', v: 'hishtafel', M: 'hitpaal' }, as: { p: 'perfeito', q: 'perfeito consecutivo', i: 'imperfeito', w: 'imperfeito consecutivo', h: 'coortativo', j: 'jussivo', v: 'imperativo', r: 'particípio ativo', s: 'particípio passivo', a: 'infinitivo absoluto', c: 'infinitivo construto' },
  g: { m: 'masculino', f: 'feminino', b: 'dois gêneros', c: 'comum' }, n: { s: 'singular', p: 'plural', d: 'dual' }, e: { a: 'absoluto', c: 'construto', d: 'determinado' } };
export const SENTIDO_VERBO = { qal: 'ação simples', nifal: 'passiva ou reflexiva', piel: 'intensiva ou que produz um estado', pual: 'passiva do piel', hifil: 'causa a ação', hofal: 'passiva do hifil', hitpael: 'ação sobre si mesmo', aoristo: 'ação vista como um todo', imperfeito: 'ação em andamento ou ainda não concluída', perfeito: 'ação concluída', presente: 'ação em curso' };
const junta = a => a.filter(Boolean).join(', ');
export function morfo(k, cod) {
  if (!cod) return '';
  if (k[0] === 'G') {
    const [p, a = '', b = ''] = cod.split('-');
    if (p === 'V') { const t = a.replace(/^2/, ''); return junta(['verbo', G.t[t[0]], G.v[t[1]], G.m[t[2]], ...(t[2] === 'P' ? [G.c[b[0]], G.n[b[1]], G.g[b[2]]] : [b[0] && b[0] + 'ª pessoa', G.n[b[1]]])]); }
    const q = /^[123]/.test(a) ? a.slice(1) : a, base = G.P[p]; if (!base) return ''; if (p.length > 2) return base;
    return junta([base, /^[123]/.test(a) && a[0] + 'ª pessoa', G.c[q[0]], G.n[q[1]], G.g[q[2]]]);
  }
  const s = cod.replace(/^[HA]/, '').split('/'), pr = [];
  let nuc = s.find(x => /^[NVAPT]/.test(x) && !/^Td/.test(x)) || s[0];
  for (const x of s) if (x !== nuc) { if (/^R/.test(x)) pr.push('com preposição'); else if (/^Td/.test(x)) pr.push('com artigo'); else if (/^[Cc]/.test(x)) pr.push('com "e"'); else if (/^S/.test(x)) pr.push('com pronome no fim'); }
  const c = nuc[0]; let r = '';
  if (c === 'V') { const pt = /[rs]/.test(nuc[2]); r = junta(['verbo', H.st[nuc[1]], H.as[nuc[2]], ...(pt ? [H.g[nuc[3]], H.n[nuc[4]]] : [/[123]/.test(nuc[3]) && nuc[3] + 'ª pessoa', H.g[nuc[4]], H.n[nuc[5]]])]); }
  else if (c === 'N' || c === 'A') r = junta([H[c][nuc[1]] || 'nome', nuc[1] !== 'p' && H.g[nuc[2]], nuc[1] !== 'p' && H.n[nuc[3]]]);
  else if (H[c]) r = H[c][nuc[1]] || ''; else r = { R: 'preposição', C: 'conjunção', D: 'advérbio' }[c] || '';
  return junta([r, ...pr]);
}
