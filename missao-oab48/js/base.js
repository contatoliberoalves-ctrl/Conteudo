// Base comum: Supabase, símbolo, imagens (bonecos e fotos), datas, XP, patentes, conquistas e a ordem da prova.
export const SUPABASE_URL = 'https://loqepvclohxogkvvnggs.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_3sOdvpo5HsZzQWEj92fPtQ_jSvjZatz';
export const BUCKET = `${SUPABASE_URL}/storage/v1/object/public/missao/`;

// símbolo do produto: o M de Missão terminando num visto de aprovação
export function simbolo(t = 40) {
  return `<svg class="simbolo" width="${t}" height="${t}" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="sg${t}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#06112B"/><stop offset="1" stop-color="#1E4FB0"/></linearGradient></defs><rect width="48" height="48" rx="11" fill="url(#sg${t})"/><path d="M13 36V16l10.5 12L37 11" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="miter"/></svg>`;
}
export function marca(href = 'index.html', extra = '') {
  return `<a class="marca" href="${href}">${simbolo(40)}<span><b>Missão Aprovação${extra}</b><small>Com Líbero Filho</small></span></a>`;
}

let _sb = null;
export function sb() {
  if (!_sb && window.supabase) _sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true } });
  return _sb;
}

// Modo demonstração: ?demo, ou quando o Supabase não responde (prévia no claude.ai). Dados no navegador.
export async function online() {
  if (new URLSearchParams(location.search).has('demo')) return false;
  if (!window.supabase) return false;
  try {
    const c = new AbortController(); const t = setTimeout(() => c.abort(), 4000);
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/missao_publico`, { method: 'POST', signal: c.signal,
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' }, body: '{}' });
    clearTimeout(t); return r.ok;
  } catch { return false; }
}

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- imagens com fallback: local (img/) -> bucket -> desenho ----------
export function img(caminho, alt = '', cls = '') {
  const local = `img/${caminho}`, nuvem = BUCKET + caminho;
  return `<img src="${esc(local)}" data-f="${esc(nuvem)}" alt="${esc(alt)}" class="${esc(cls)}" loading="lazy" decoding="async">`;
}
export function boneco(nome, cls = '') {
  if (!nome) nome = 'professor_livro';
  return `<div class="boneco ${esc(cls)}">${img(`bonecos/${nome}.webp`, '', '')}</div>`;
}
addEventListener('error', e => {
  const el = e.target;
  if (!(el instanceof HTMLImageElement)) return;
  const f = el.dataset.f;
  if (f) { el.dataset.f = ''; el.src = f; }
  else if (!el.dataset.ph) { el.dataset.ph = 1; el.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='; }
}, true);

// ---------- datas (sempre local) ----------
export function hojeISO() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
export function dataLocal(iso) { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); }
const SEM = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
export function fmtDia(iso) { const d = dataLocal(iso); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`; }
export function fmtSem(iso) { return SEM[dataLocal(iso).getDay()]; }
export function diasEntre(a, b) { return Math.round((dataLocal(b) - dataLocal(a)) / 864e5); }
export function fmtHora(ts) { const d = new Date(ts); return d.toLocaleString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); }
export const brl = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// ---------- jogo ----------
export const XP = { principal: 100, extra: 5, corrigido: 20, artigos: 30, simulado: 300, mentoria: 150 };
export function xpDia(p) {
  if (!p) return 0;
  return (p.principal ? XP.principal : 0) + Math.min(p.extras || 0, 10) * XP.extra + (p.corrigido ? XP.corrigido : 0) + (p.artigos_lidos ? XP.artigos : 0);
}
export const PATENTES = [
  { xp: 0, nome: 'Calouro' }, { xp: 400, nome: 'Estagiário' }, { xp: 1000, nome: 'Bacharel' },
  { xp: 1800, nome: 'Examinando' }, { xp: 2800, nome: 'Aprovado na 1ª fase' }, { xp: 4000, nome: 'Advogado' }];
export function patente(xp) {
  let i = 0; while (i + 1 < PATENTES.length && xp >= PATENTES[i + 1].xp) i++;
  const atual = PATENTES[i], prox = PATENTES[i + 1];
  return { ...atual, nivel: i + 1, prox, pct: prox ? Math.round((xp - atual.xp) / (prox.xp - atual.xp) * 100) : 100 };
}
export const FASES = [
  { n: 1, nome: 'Diagnóstico', periodo: '14 a 20/12', txt: 'Ética e Constitucional, bloco misto e o 1º simulado em 20/12.' },
  { n: 2, nome: 'Ajuste', periodo: '21 a 27/12', txt: 'Mentorias individuais, prioridades ajustadas e o 2º simulado em 27/12. 24 e 25/12 com revisão curta opcional.' },
  { n: 3, nome: 'Consolidação', periodo: '28/12 a 3/1', txt: 'Matérias alternadas, erros que mais se repetem e o 3º simulado em 3/1.' },
  { n: 4, nome: 'Reta final', periodo: '4 a 9/1', txt: 'Revisão a partir dos simulados e dos artigos que mais geraram erros. Na véspera, revisão curta e checklist.' }];
export const TIPOS = { bateria: 'Bateria', simulado: 'Simulado', revisao: 'Revisão', opcional: 'Opcional', vespera: 'Véspera' };

// sequência de dias cumpridos (bateria principal ou revisão marcada), até hoje, ignorando dias opcionais
export function sequencia(dias, prog, hoje) {
  let s = 0;
  const passados = dias.filter(d => d.data <= hoje && d.tipo !== 'opcional').reverse();
  for (const d of passados) {
    const p = prog[d.data];
    const feito = p && (p.principal || p.corrigido || p.artigos_lidos);
    if (feito) s++; else if (d.data === hoje) continue; else break;
  }
  return s;
}

export function conquistas(dias, prog, sims, mentoria) {
  const ps = Object.values(prog);
  const n = f => ps.filter(f).length;
  const errosRefeitos = ps.reduce((a, p) => a + (p.refeitos || []).length, 0);
  const s = sequencia(dias, prog, hojeISO());
  return [
    { id: 'peticao', nome: 'Primeira petição', txt: 'Primeiro bloco principal concluído', ok: n(p => p.principal) >= 1, ic: 'pena' },
    { id: 'vade', nome: 'Vade Mecum aberto', txt: 'Artigos lidos em 5 dias', ok: n(p => p.artigos_lidos) >= 5, ic: 'livro' },
    { id: 'extra', nome: 'Hora extra', txt: 'As 10 extras feitas em 5 dias', ok: n(p => (p.extras || 0) >= 10) >= 5, ic: 'relogio' },
    { id: 'prazo', nome: 'Prazo em dia', txt: '7 dias seguidos cumprindo o plano', ok: s >= 7, ic: 'calendario' },
    { id: 'sim1', nome: 'Primeira audiência', txt: '1º simulado corrigido', ok: sims[1] != null, ic: 'martelo' },
    { id: 'mentoria', nome: 'Parecer do mentor', txt: 'Mentoria individual realizada', ok: !!mentoria, ic: 'conversa' },
    { id: 'recurso', nome: 'Recurso provido', txt: '2º simulado acima do 1º', ok: !!(sims[1] != null && sims[2] != null && sims[2] > sims[1]), ic: 'sobe' },
    { id: 'revisao', nome: 'Revisão criminal', txt: '20 questões erradas refeitas', ok: errosRefeitos >= 20, ic: 'lupa' },
    { id: 'pauta', nome: 'Pauta cumprida', txt: 'Os 3 simulados feitos', ok: !!(sims[1] != null && sims[2] != null && sims[3] != null), ic: 'balanca' },
    { id: 'corte', nome: 'Nota de corte', txt: '40 acertos ou mais em um simulado', ok: Object.values(sims).some(v => v >= 40), ic: 'escudo' }];
}
const IC = {
  pena: '<path d="M20 4c-6 0-12 5-13 13l-2 3"/><path d="M20 4c0 7-5 12-12 13"/><path d="M9 15l4-4"/>',
  livro: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
  relogio: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  martelo: '<path d="M14 4l6 6M11 7l6 6M12.5 5.5l-6 6M4 20l7-7"/><path d="M3 21h9"/>',
  conversa: '<path d="M4 5h12v9H9l-4 3v-3H4z"/><path d="M16 9h4v8h-1v3l-3-3h-5v-3"/>',
  sobe: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  lupa: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',
  balanca: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 7h6zM19 7l-3 7h6z"/>',
  escudo: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8 12l3 3 5-6"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  zap: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9c0 3 3 6 6 6l1.5-1.5-2-1-1 1c-1 0-2.5-1.5-2.5-2.5l1-1-1-2z"/>'};
export function icone(n, t = 24) { return `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`; }

export async function padrao() {
  const r = await fetch('dados/cronograma.json'); return r.json();
}
let tAviso;
export function aviso(msg) {
  let el = document.querySelector('.aviso');
  if (!el) { el = document.createElement('div'); el.className = 'aviso'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = msg; el.classList.remove('oculto');
  clearTimeout(tAviso); tAviso = setTimeout(() => el.classList.add('oculto'), 3200);
}
export function waLink(numero, texto = '') {
  const n = String(numero || '').replace(/\D/g, '');
  return n ? `https://wa.me/${n.length <= 11 ? '55' + n : n}${texto ? '?text=' + encodeURIComponent(texto) : ''}` : '';
}


// ordem das 80 questões na prova objetiva da OAB (editável em Configurações)
export const ORDEM_OAB = [['Ética', 8], ['Filosofia', 2], ['Constitucional', 6], ['Direitos Humanos', 2], ['Eleitoral', 2], ['Internacional', 2],
  ['Financeiro', 2], ['Tributário', 4], ['Administrativo', 5], ['Ambiental', 2], ['Civil', 6], ['ECA', 2], ['Consumidor', 2], ['Empresarial', 4],
  ['Processo Civil', 7], ['Penal', 6], ['Processo Penal', 6], ['Previdenciário', 2], ['Trabalho', 5], ['Processo do Trabalho', 5]];
// matéria de cada questão (1 a 80), a partir da ordem
export function materiasDaProva(ordem = ORDEM_OAB) {
  const out = [];
  for (const [m, q] of ordem) { for (let i = 0; i < q; i++) out.push(m); }
  return out;
}
// relatório de um simulado: respostas (80 letras) x gabarito (80 letras, * = anulada)
export function corrigir(respostas, gabarito, ordem = ORDEM_OAB) {
  const mats = materiasDaProva(ordem), por = {}, erros = [];
  let acertos = 0, branco = 0;
  for (let i = 0; i < 80; i++) {
    const m = mats[i] || 'Outras', r = respostas[i] || '', g = gabarito[i] || '';
    por[m] ||= { total: 0, acertos: 0 }; por[m].total++;
    const ok = g === '*' || (r && r === g);
    if (ok) { acertos++; por[m].acertos++; } else { if (!r) branco++; erros.push({ n: i + 1, materia: m, marcou: r, certa: g }); }
  }
  // onde focar: mais pontos perdidos primeiro; empate, a pior proporção
  const foco = Object.entries(por).map(([m, v]) => ({ materia: m, ...v, perdidos: v.total - v.acertos, pct: Math.round(v.acertos / v.total * 100) }))
    .filter(x => x.perdidos > 0).sort((a, b) => b.perdidos - a.perdidos || a.pct - b.pct);
  return { acertos, branco, erros, por, foco };
}
