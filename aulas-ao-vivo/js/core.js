import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

export const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, storageKey: 'arena-vde-auth' },
  realtime: { params: { eventsPerSecond: 20 } },
});

// ---------- utilidades ----------
export const semAcento = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const embaralhar = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const LETRAS = 'ABCDEFGHIJ';
export const iniciais = (nome) => String(nome || '?').trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
export function corDoNome(nome) {
  const cores = ['#1D6FF2', '#6D3FF5', '#9B30E8', '#0EA5A4', '#E8590C', '#D6336C', '#2F9E44', '#3B5BDB'];
  let h = 0; for (const c of String(nome)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return cores[h % cores.length];
}
export const fmt = (n) => Number(n || 0).toLocaleString('pt-BR');
export function gerarCodigo() {
  const al = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 5 }, () => al[Math.floor(Math.random() * al.length)]).join('');
}
export function mensagemErro(e) {
  const m = String(e?.message || e || '');
  const mapa = {
    sala_nao_encontrada: 'Não encontrei essa sala. Confira o código.',
    sala_encerrada: 'Essa aula já foi encerrada.',
    nome_invalido: 'Digite seu nome.',
    email_invalido: 'Digite um e-mail válido.',
    email_nao_cadastrado: 'Esse e-mail não está na lista de alunos do VDE. Use o e-mail do seu cadastro na plataforma.',
    participante_invalido: 'Sua entrada expirou. Entre de novo.',
    pergunta_fechada: 'A pergunta já foi fechada.',
    tempo_esgotado: 'O tempo acabou antes do envio.',
    sem_permissao: 'Sua conta não tem acesso ao painel.',
    'Invalid login credentials': 'E-mail ou senha incorretos.',
  };
  for (const k in mapa) if (m.includes(k)) return mapa[k];
  return m || 'Algo deu errado. Tente de novo.';
}

// relógio do servidor (para o cronômetro bater em todas as telas)
let desvio = 0;
export const agoraServidor = () => Date.now() + desvio;
export function ajustarRelogio(isoServidor) { if (isoServidor) desvio = new Date(isoServidor).getTime() - Date.now(); }
export async function sincronizarRelogio() {
  const t0 = Date.now(); const { data } = await sb.rpc('aovivo_agora');
  if (data) desvio = new Date(data).getTime() - (t0 + Date.now()) / 2;
}

// ---------- tipos de desafio ----------
export const TIPOS = {
  ce: { nome: 'Certo ou errado', curto: 'C/E', icone: 'balanca' },
  multipla: { nome: 'Múltipla escolha', curto: 'Escolha', icone: 'alvo' },
  multi: { nome: 'Marque todas as corretas', curto: 'Marque', icone: 'check' },
  ordenar: { nome: 'Coloque em ordem', curto: 'Ordem', icone: 'escada' },
  artigo: { nome: 'Caça ao artigo', curto: 'Artigo', icone: 'livro' },
  texto: { nome: 'Resposta curta', curto: 'Escrita', icone: 'caneta' },
  etapas: { nome: 'Desafio em etapas', curto: 'Etapas', icone: 'trilha' },
  grifar: { nome: 'Grife o enunciado', curto: 'Grifar', icone: 'caneta' },
};
export const SUBTIPOS = ['multipla', 'multi', 'ce', 'artigo', 'texto', 'ordenar', 'grifar'];
export const TIPOS_SOLTOS = ['ce', 'multipla', 'multi', 'ordenar', 'artigo', 'texto', 'etapas'];

// ---------- níveis de profundidade (escolhidos ao abrir a sala) ----------
export const NIVEIS = {
  peca: { 1: ['Simples', 'Só dizer qual é a peça.'], 2: ['Mediana', 'Identificar a peça e selecionar o que entra na estrutura.'], 3: ['Completa', 'Identificar, achar a lei no índice e construir a estrutura.'] },
  questao: { 1: ['Simplificada', 'Ler e responder.'], 3: ['Completa', 'Grifar o enunciado, achar o fundamento no índice e construir a resposta.'] },
};
export const nomeNivel = (n) => ({ 1: 'simples', 2: 'mediana', 3: 'completa' }[n] || '');
const noNivel = (e, nivel) => (e.n || 1) <= nivel && nivel <= (e.x || 3);
export function niveisDe(perguntas) {   // níveis que mudam alguma coisa nesta lista de perguntas
  const s = new Set();
  for (const q of perguntas || []) for (const e of (q.conteudo || q.r || {}).etapas || []) { if ((e.n || 1) > 1) s.add(e.n); if (e.x && e.x < 3) s.add(e.x); }
  if (!s.size) return null;
  const temQuestao = (perguntas || []).some((q) => ((q.conteudo || q.r || {}).etapas || []).some((e) => e.tipo === 'grifar'));
  const temPeca = (perguntas || []).some((q) => ((q.conteudo || q.r || {}).etapas || []).some((e) => e.n === 2 && e.tipo === 'multi'));
  return { niveis: temPeca || s.has(2) && !temQuestao ? [1, 2, 3] : [1, 3], familia: temPeca ? 'peca' : 'questao' };
}
// pergunta como ela fica no nível da sala: some com as etapas dos outros níveis; se sobrar uma só, vira pergunta simples
export function aplicarNivel(q, nivel) {
  if (!q || q.tipo !== 'etapas' || !nivel) return q;
  const c = q.conteudo || {}, g = q.gabarito;
  const et = c.etapas || [];
  let idx = et.map((e, i) => (noNivel(e, nivel) ? i : -1)).filter((i) => i >= 0);
  if (idx.length === et.length) return q;
  if (!idx.length) idx = et.map((_, i) => i);
  if (idx.length === 1 && et[idx[0]].tipo !== 'grifar' && et[idx[0]].tipo !== 'ce') {
    const e = et[idx[0]], ge = g ? (g.etapas || [])[idx[0]] : null;
    const pergunta = e.enunciado || (e.tipo === 'multipla' ? e.titulo : '');
    return { ...q, tipo: e.tipo, conteudo: { ...e, enunciado: [c.enunciado, pergunta].filter(Boolean).join('\n\n') }, gabarito: ge || null };
  }
  return { ...q, conteudo: { ...c, etapas: idx.map((i) => et[i]) }, gabarito: g ? { ...g, etapas: idx.map((i) => (g.etapas || [])[i]) } : g };
}

export const MODOS = {
  quiz: { nome: 'Quiz relâmpago', desc: 'Certo ou errado em sequência, com tempo curto e bônus por velocidade.' },
  raciocinio: { nome: 'Construção do raciocínio', desc: 'O aluno monta a resposta da questão em etapas: instituto, fundamento e conclusão.' },
  peca: { nome: 'Identificação e estruturação da peça', desc: 'Qual é a peça, competência, partes, fundamentos, estrutura e pedidos.' },
  artigo: { nome: 'Caça ao artigo', desc: 'O aluno acha o dispositivo usando o Índice Remissivo.' },
  misto: { nome: 'Aula mista', desc: 'Combine os tipos que quiser.' },
};

// Rascunho (o que o professor edita) <-> conteúdo público + gabarito secreto
export function dividir(tipo, r) {
  r = r || {};
  switch (tipo) {
    case 'ce': return { c: { afirmacao: r.afirmacao || '' }, g: { certo: !!r.certo, comentario: r.comentario || '' } };
    case 'multipla': return { c: { enunciado: r.enunciado || '', alternativas: r.alternativas || [] }, g: { correta: r.correta ?? 0, comentario: r.comentario || '' } };
    case 'multi': return { c: { enunciado: r.enunciado || '', opcoes: r.opcoes || [] }, g: { corretas: r.corretas || [], comentario: r.comentario || '' } };
    case 'ordenar': return { c: { enunciado: r.enunciado || '', itens: embaralharDiferente(r.itens || []) }, g: { ordem: r.itens || [], comentario: r.comentario || '' } };
    case 'artigo': return { c: { enunciado: r.enunciado || '', dica: r.dica || '' }, g: { aceitas: r.aceitas || [], resposta: r.resposta || '', comentario: r.comentario || '' } };
    case 'texto': return { c: { enunciado: r.enunciado || '', ...(r.blocos ? { blocos: true } : {}) }, g: { palavras: r.palavras || [], artigos: (r.artigos || []).filter((x) => String(x).trim()), modelo: r.modelo || '', comentario: r.comentario || '' } };
    case 'grifar': return { c: { enunciado: r.enunciado || '', texto: r.texto || '' }, g: { trechos: (r.trechos || []).filter((x) => String(x).trim()), comentario: r.comentario || '' } };
    case 'etapas': {
      const partes = (r.etapas || []).map((e) => ({ e, d: dividir(e.tipo, e.tipo === 'grifar' && !String(e.texto || '').trim() ? { ...e, texto: r.enunciado || '' } : e) }));
      const nx = (e) => ({ ...(e.n > 1 ? { n: Number(e.n) } : {}), ...(e.x && e.x < 3 ? { x: Number(e.x) } : {}) });
      return {
        c: { enunciado: r.enunciado || '', etapas: partes.map(({ e, d }) => ({ titulo: e.titulo || '', tipo: e.tipo, ...nx(e), ...d.c })) },
        g: { etapas: partes.map(({ d }) => d.g), comentario: r.comentario || '' },
      };
    }
  }
  return { c: {}, g: {} };
}
function embaralharDiferente(itens) {
  if (itens.length < 2) return [...itens];
  for (let k = 0; k < 8; k++) { const e = embaralhar(itens); if (e.some((x, i) => x !== itens[i])) return e; }
  return [...itens].reverse();
}
export function juntar(tipo, c, g) {
  c = c || {}; g = g || {};
  switch (tipo) {
    case 'ce': return { afirmacao: c.afirmacao, certo: g.certo, comentario: g.comentario };
    case 'multipla': return { enunciado: c.enunciado, alternativas: c.alternativas || [], correta: g.correta, comentario: g.comentario };
    case 'multi': return { enunciado: c.enunciado, opcoes: c.opcoes || [], corretas: g.corretas || [], comentario: g.comentario };
    case 'ordenar': return { enunciado: c.enunciado, itens: g.ordem || c.itens || [], comentario: g.comentario };
    case 'artigo': return { enunciado: c.enunciado, dica: c.dica, aceitas: g.aceitas || [], resposta: g.resposta, comentario: g.comentario };
    case 'texto': return { enunciado: c.enunciado, blocos: !!c.blocos, palavras: g.palavras || [], artigos: g.artigos || [], modelo: g.modelo, comentario: g.comentario };
    case 'grifar': return { enunciado: c.enunciado, texto: c.texto, trechos: g.trechos || [], comentario: g.comentario };
    case 'etapas': return {
      enunciado: c.enunciado, comentario: g.comentario,
      etapas: (c.etapas || []).map((e, i) => ({ titulo: e.titulo, tipo: e.tipo, n: e.n || 1, x: e.x || 3, ...juntar(e.tipo, e, (g.etapas || [])[i]), ...(e.tipo === 'grifar' && e.texto === c.enunciado ? { texto: '' } : {}) })),
    };
  }
  return {};
}

// ---------- correção automática ----------
const ROMANOS = /^(?=[ivxlc]+$)c{0,3}(xc|xl|l?x{0,3})(ix|iv|v?i{0,3})$/;
export function tokensArtigo(s) {
  let t = semAcento(s).replace(/[ºª°]/g, '').replace(/\bn\.?\s*o\b/g, ' ').replace(/(\d)\.(\d{3})\b/g, '$1$2');
  t = t.replace(/paragrafo\s+unico|par\.?\s*un(ico)?\.?|p\.\s*u\./g, ' pu ');
  t = t.replace(/§+\s*(\d+)/g, ' p$1 ').replace(/paragrafo\s+(\d+)/g, ' p$1 ');
  t = t.replace(/alinea\s+["'“]?([a-z])\b/g, ' al$1 ');
  t = t.replace(/inciso\s+/g, ' ').replace(/art(igo)?s?\.?\s*/g, ' ');
  const out = [];
  for (const w of t.split(/[^a-z0-9-]+/)) {
    if (!w) continue;
    if (/^\d+(-[a-z])?$/.test(w) || /^p\d+$/.test(w) || w === 'pu' || /^al[a-z]$/.test(w)) out.push(w);
    else if (ROMANOS.test(w)) out.push(w);
  }
  return out;
}
function contemEmOrdem(alvo, tokens) { let i = 0; for (const t of tokens) if (t === alvo[i]) i++; return i >= alvo.length; }
export function corrigirArtigo(aceitas, texto) {
  const st = tokensArtigo(texto); if (!st.length) return 0;
  let melhor = 0;
  for (const a of aceitas || []) {
    const at = tokensArtigo(a); if (!at.length) continue;
    if (contemEmOrdem(at, st)) return 1;
    if (st.includes(at[0])) melhor = Math.max(melhor, at.length > 1 ? 0.5 : 0);
  }
  return melhor;
}
export function corrigirTexto(palavras, texto) {
  const st = ' ' + semAcento(texto).replace(/\s+%/g, '%').replace(/[^a-z0-9%§ ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
  const grupos = (palavras || []).filter((p) => String(p).trim());
  if (!grupos.length) return String(texto || '').trim() ? 1 : 0;
  let ok = 0;
  for (const g of grupos) {
    const alts = String(g).split('|').map((x) => semAcento(x).replace(/[^a-z0-9%§ ]+/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
    if (alts.some((a) => st.includes(a.length <= 3 ? ` ${a} ` : a))) ok++;
  }
  return ok / grupos.length;
}
// ---------- grifo ----------
const limpa = (w) => semAcento(w).replace(/[^a-z0-9]/g, '');
export const palavrasGrifo = (texto) => String(texto || '').split(/\s+/).filter(Boolean);
export function paragrafosGrifo(texto) {   // [[{i, w}]] com índice global da palavra
  let i = 0;
  return String(texto || '').split(/\n+/).map((p) => p.split(/\s+/).filter(Boolean).map((w) => ({ i: i++, w }))).filter((p) => p.length);
}
export function indicesTrechos(texto, trechos) {   // para cada trecho-chave, as ocorrências (listas de índices)
  const ws = palavrasGrifo(texto).map(limpa);
  return (trechos || []).map((t) => {
    const alvo = palavrasGrifo(t).map(limpa).filter(Boolean); const oc = [];
    if (!alvo.length) return oc;
    for (let i = 0; i + alvo.length <= ws.length; i++) if (alvo.every((a, k) => ws[i + k] === a)) oc.push(alvo.map((_, k) => i + k));
    return oc;
  });
}
export function acertosGrifo(c, g, v) {   // por trecho-chave: o aluno grifou (pelo menos metade)?
  const m = new Set(v?.m || []);
  return indicesTrechos(c.texto, g.trechos).map((oc) => oc.some((ids) => ids.filter((i) => m.has(i)).length >= Math.max(1, Math.ceil(ids.length / 2))));
}
export function corrigirGrifo(c, g, v) {
  const m = v?.m || []; if (!m.length) return 0;
  const ac = acertosGrifo(c, g, v); if (!ac.length) return 1;
  const total = palavrasGrifo(c.texto).length;
  const chave = new Set(indicesTrechos(c.texto, g.trechos).flat(2)).size;
  let f = ac.filter(Boolean).length / ac.length;
  if (m.length > Math.max(chave * 3, 14) && m.length > total * 0.4) f *= 0.5;   // grifou quase tudo
  return f;
}
// proximidade com o padrão de resposta (termos em comum); orienta, não é nota jurídica
const COMUNS = new Set('para como pela pelo pois conforme termos constituicao federal crfb artigo inciso assim sobre deve pode essa esse seus suas entre sendo caso podendo portanto assim tambem quando sera forma qualquer mesmo outro outra pelos pelas tendo vista desde ainda apenas cada onde quais qual todo toda todos todas sido esta este isso aquele aquela trata nesse nessa disso'.split(' '));
export function proximidade(modelo, texto) {
  const termos = [...new Set(semAcento(modelo).match(/[a-z0-9]+/g) || [])].filter((w) => w.length > 4 && !COMUNS.has(w));
  if (!termos.length) return null;
  const tem = new Set(semAcento(texto).match(/[a-z0-9]+/g) || []);
  return termos.filter((w) => tem.has(w)).length / termos.length;
}
export function partesTexto(g, texto) {   // [{rot, f}] componentes da nota de uma resposta escrita
  const partes = []; g = g || {};
  const pal = (g.palavras || []).filter((p) => String(p).trim());
  const arts = (g.artigos || []).filter((p) => String(p).trim());
  if (pal.length) partes.push({ rot: 'Palavras-chave', f: corrigirTexto(pal, texto) });
  else if (String(g.modelo || '').trim()) { const p = proximidade(g.modelo, texto); if (p != null) partes.push({ rot: 'Termos do padrão de resposta', f: Math.min(1, p / 0.35) }); }
  if (arts.length) { const soma = arts.reduce((s, a) => s + corrigirArtigo(String(a).split('|'), texto), 0); partes.push({ rot: 'Fundamento legal', f: Math.min(1, soma / Math.min(arts.length, 2)) }); }
  return partes;
}
export const semNota = (tipo, g) => (tipo === 'grifar' && !((g || {}).trechos || []).length) || (tipo === 'texto' && !partesTexto({ ...g, modelo: g?.modelo }, 'x').length);

export function corrigir(tipo, c, g, v) {
  if (v == null) return 0;
  c = c || {}; g = g || {};
  switch (tipo) {
    case 'ce': return v.v === !!g.certo ? 1 : 0;
    case 'multipla': return v.i === g.correta ? 1 : 0;
    case 'multi': {
      const cor = new Set(g.corretas || []); const sel = new Set(v.sel || []);
      if (!cor.size) return sel.size ? 0 : 1;
      let a = 0, e = 0; sel.forEach((i) => (cor.has(i) ? a++ : e++));
      return Math.max(0, (a - e) / cor.size);
    }
    case 'ordenar': {
      const ord = g.ordem || []; const r = v.ordem || [];
      if (!ord.length) return 0;
      return ord.filter((x, i) => r[i] === x).length / ord.length;
    }
    case 'artigo': return corrigirArtigo(g.aceitas, v.t);
    case 'texto': {
      if (!String(v.t || '').trim()) return 0;
      const ps = partesTexto(g, v.t); if (!ps.length) return 1;
      return ps.reduce((s, x) => s + x.f, 0) / ps.length;
    }
    case 'grifar': return corrigirGrifo(c, g, v);
    case 'etapas': {
      const et = c.etapas || []; if (!et.length) return 0;
      const notas = et.map((e, i) => corrigir(e.tipo, e, (g.etapas || [])[i], (v.etapas || [])[i]));
      const valem = notas.filter((_, i) => !semNota(et[i].tipo, (g.etapas || [])[i]));   // etapas sem gabarito não entram na média
      const base = valem.length ? valem : notas;
      return base.reduce((s, x) => s + x, 0) / base.length;
    }
  }
  return 0;
}
export function notasEtapas(c, g, v) {
  return (c.etapas || []).map((e, i) => corrigir(e.tipo, e, (g.etapas || [])[i], (v?.etapas || [])[i]));
}
// pontos: proporcional ao acerto + até 25% de bônus de velocidade quando acerta tudo
export function calcularPontos(fracao, ms, tempo, base) {
  base = base || 1000;
  let p = Math.round(base * fracao);
  if (fracao >= 1 && tempo > 0) p += Math.round(base * 0.25 * Math.max(0, 1 - ms / (tempo * 1000)));
  return p;
}
export const tempoDe = (sala, q) => (sala?.tempo_fixo != null ? sala.tempo_fixo : q?.tempo) || 0;
export const fmtTempo = (s) => { s = Math.max(0, Math.ceil(s)); return s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : `${s}`; };
export function respostaPronta(tipo, c, v) {
  if (!v) return false;
  switch (tipo) {
    case 'ce': return typeof v.v === 'boolean';
    case 'multipla': return Number.isInteger(v.i);
    case 'multi': return (v.sel || []).length > 0;
    case 'ordenar': return (v.ordem || []).length > 0;
    case 'artigo': case 'texto': return String(v.t || '').trim().length > 0;
    case 'grifar': return (v.m || []).length > 0;
    case 'etapas': return (c.etapas || []).every((e, i) => respostaPronta(e.tipo, e, (v.etapas || [])[i]));
  }
  return false;
}
export function valorInicial(tipo, c) {
  if (tipo === 'ordenar') return { ordem: [...(c.itens || [])] };
  if (tipo === 'etapas') return { etapas: (c.etapas || []).map((e) => valorInicial(e.tipo, e)) };
  return null;
}
// texto da resposta certa, para mostrar
export function textoGabarito(tipo, c, g) {
  c = c || {}; g = g || {};
  switch (tipo) {
    case 'ce': return g.certo ? 'CERTO' : 'ERRADO';
    case 'multipla': return `${LETRAS[g.correta] || '?'}) ${(c.alternativas || [])[g.correta] ?? ''}`;
    case 'multi': return (g.corretas || []).map((i) => (c.opcoes || [])[i]).join(' · ');
    case 'ordenar': return (g.ordem || []).map((x, i) => `${i + 1}. ${x}`).join('  ');
    case 'artigo': return g.resposta || (g.aceitas || [])[0] || '';
    case 'texto': return g.modelo || (g.palavras || []).join(', ');
    case 'grifar': return (g.trechos || []).length ? (g.trechos || []).map((t) => `“${t}”`).join(' · ') : 'Compare os seus grifos com os do professor.';
  }
  return '';
}

// ---------- índice remissivo ----------
let _indice;
export async function carregarIndice() {
  if (!_indice) _indice = fetch(new URL('../dados/indice.json', import.meta.url)).then((r) => r.json()).then((l) => l.map((e) => ({ ...e, k: semAcento(`${e.t} ${e.a} ${e.d || ''}`) })));
  return _indice;
}
export function buscarIndice(lista, q, limite = 60) {
  const termos = semAcento(q).split(/\s+/).filter(Boolean);
  if (!termos.length) return [];
  const res = [];
  for (const e of lista) {
    if (termos.every((t) => e.k.includes(t))) {
      const nome = semAcento(e.t);
      const score = (nome.startsWith(termos[0]) ? 0 : nome.includes(termos[0]) ? 1 : 2) + (e.cf ? 0 : 0.5);
      res.push([score, e]);
    }
  }
  return res.sort((a, b) => a[0] - b[0] || a[1].t.localeCompare(b[1].t)).slice(0, limite).map((x) => x[1]);
}
export function linkPlanalto(arts) {
  return 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
}
