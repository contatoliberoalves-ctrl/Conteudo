// Base comum: Supabase, imagens (bonecos e fotos), datas, XP, patentes e conquistas.
export const SUPABASE_URL = 'https://loqepvclohxogkvvnggs.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_3sOdvpo5HsZzQWEj92fPtQ_jSvjZatz';
export const BUCKET = `${SUPABASE_URL}/storage/v1/object/public/missao/`;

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
const PH = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B74E0"/><stop offset="1" stop-color="#0B1E4B"/></linearGradient><linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#7FD3FF" stop-opacity=".9"/><stop offset="1" stop-color="#3B74E0" stop-opacity=".6"/></linearGradient></defs><path d="M30 260c0-62 30-96 70-96s70 34 70 96z" fill="url(#g)"/><path d="M84 168l16 30 16-30" fill="#fff" opacity=".9"/><path d="M96 176h8l4 60h-16z" fill="#1E4FB0"/><circle cx="100" cy="96" r="52" fill="url(#g)"/><rect x="62" y="84" width="76" height="26" rx="13" fill="url(#v)"/><circle cx="100" cy="96" r="60" fill="none" stroke="#7FD3FF" stroke-opacity=".35" stroke-dasharray="4 7"/></svg>`);
export function img(caminho, alt = '', cls = '') {
  const local = `img/${caminho}`, nuvem = BUCKET + caminho;
  return `<img src="${esc(local)}" data-f="${esc(nuvem)}" alt="${esc(alt)}" class="${esc(cls)}" loading="lazy" decoding="async">`;
}
export function boneco(nome, cls = '') {
  if (!nome) nome = 'professor_livro';
  return `<div class="boneco ${esc(cls)}"><span class="orb"></span>${img(`bonecos/${nome}.webp`, '', '')}</div>`;
}
addEventListener('error', e => {
  const el = e.target;
  if (!(el instanceof HTMLImageElement)) return;
  const f = el.dataset.f;
  if (f) { el.dataset.f = ''; el.src = f; }
  else if (!el.dataset.ph) { el.dataset.ph = 1; el.src = el.closest('.boneco') ? PH : 'data:image/gif;base64,R0lGODlhAQABAAAAACw='; }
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
export const XP = { principal: 100, extra: 5, corrigido: 20, artigos: 30, simulado: 300, encontro: 150 };
export function xpDia(p) {
  if (!p) return 0;
  return (p.principal ? XP.principal : 0) + Math.min(p.extras || 0, 10) * XP.extra + (p.corrigido ? XP.corrigido : 0) + (p.artigos_lidos ? XP.artigos : 0);
}
export const PATENTES = [
  { xp: 0, nome: 'Recruta' }, { xp: 400, nome: 'Cadete' }, { xp: 1000, nome: 'Piloto' },
  { xp: 1800, nome: 'Navegador' }, { xp: 2800, nome: 'Comandante' }, { xp: 4000, nome: 'Lenda da Ordem' }];
export function patente(xp) {
  let i = 0; while (i + 1 < PATENTES.length && xp >= PATENTES[i + 1].xp) i++;
  const atual = PATENTES[i], prox = PATENTES[i + 1];
  return { ...atual, nivel: i + 1, prox, pct: prox ? Math.round((xp - atual.xp) / (prox.xp - atual.xp) * 100) : 100 };
}
export const FASES = [
  { n: 1, nome: 'Decolagem', periodo: '14 a 20/12', txt: 'Ética e Constitucional, bloco misto e o 1º simulado em 20/12.' },
  { n: 2, nome: 'Ajuste de rota', periodo: '21 a 27/12', txt: 'Encontros individuais, prioridades ajustadas e o 2º simulado em 27/12. 24 e 25/12 com revisão curta opcional.' },
  { n: 3, nome: 'Órbita', periodo: '28/12 a 3/1', txt: 'Matérias alternadas, erros que mais se repetem e o 3º simulado em 3/1.' },
  { n: 4, nome: 'Aproximação final', periodo: '4 a 9/1', txt: 'Revisão a partir dos simulados e dos artigos que mais geraram erros. Na véspera, revisão curta e checklist.' }];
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

export function conquistas(dias, prog, sims, encontro) {
  const ps = Object.values(prog);
  const n = f => ps.filter(f).length;
  const errosRefeitos = ps.reduce((a, p) => a + (p.refeitos || []).length, 0);
  const s = sequencia(dias, prog, hojeISO());
  return [
    { id: 'ignicao', nome: 'Ignição', txt: 'Primeira bateria principal concluída', ok: n(p => p.principal) >= 1, ic: 'foguete' },
    { id: 'leitor', nome: 'Leitor de lei', txt: 'Artigos lidos em 5 dias', ok: n(p => p.artigos_lidos) >= 5, ic: 'livro' },
    { id: 'extra', nome: 'Combustível extra', txt: 'As 10 extras feitas em 5 dias', ok: n(p => (p.extras || 0) >= 10) >= 5, ic: 'raio' },
    { id: 'seq7', nome: 'Órbita estável', txt: '7 dias seguidos cumprindo a missão', ok: s >= 7, ic: 'chama' },
    { id: 'sim1', nome: 'Diagnóstico', txt: '1º simulado lançado', ok: !!sims[1], ic: 'radar' },
    { id: 'encontro', nome: 'Rota ajustada', txt: 'Encontro individual realizado', ok: !!encontro, ic: 'alvo' },
    { id: 'evolucao', nome: 'Evolução', txt: '2º simulado acima do 1º', ok: !!(sims[1] && sims[2] && sims[2] > sims[1]), ic: 'sobe' },
    { id: 'caca', nome: 'Caçador de erros', txt: '20 questões erradas refeitas', ok: errosRefeitos >= 20, ic: 'mira' },
    { id: 'ensaio', nome: 'Ensaio geral', txt: 'Os 3 simulados feitos', ok: !!(sims[1] && sims[2] && sims[3]), ic: 'estrela' },
    { id: 'aprovacao', nome: 'Linha da aprovação', txt: '40 acertos ou mais em um simulado', ok: Object.values(sims).some(v => v >= 40), ic: 'escudo' }];
}
const IC = {
  foguete: '<path d="M12 2c3 2 5 6 5 10l-2 4H9l-2-4c0-4 2-8 5-10z"/><circle cx="12" cy="9" r="2"/><path d="M9 16l-2 4 3-1M15 16l2 4-3-1"/>',
  livro: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
  raio: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
  chama: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 9 0 4 3 7 7 7z"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
  sobe: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  mira: '<circle cx="12" cy="12" r="8"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',
  estrela: '<path d="M12 2l3 7 7 .6-5.3 4.6L18 22l-6-3.7L6 22l1.3-7.8L2 9.6 9 9z"/>',
  escudo: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8 12l3 3 5-6"/>'};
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
