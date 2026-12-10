// Monta o banco de atividades (casos de peças e questões da OAB) a partir do pacote do Argumenta com Líbero.
// O conteúdo NÃO fica no repositório: o arquivo gerado é importado no painel (aba Banco) ou direto no Supabase.
// Uso: node ferramentas/montar_banco.mjs <pasta export-argumenta> <saida.json> [Matéria]
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const [, , origem, saida, materia = 'Constitucional'] = process.argv;
if (!origem || !saida) { console.error('uso: node montar_banco.mjs <pasta export-argumenta> <saida.json> [Matéria]'); process.exit(1); }
const mod = (p) => import(pathToFileURL(path.resolve(origem, p)).href);
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// nome da peça no Argumenta -> chave da estrutura (js/pecas.js)
const CHAVE = {
  'Mandado de Segurança': 'mandado-de-seguranca', 'Habeas Data': 'habeas-data', 'Mandado de Injunção': 'mandado-de-injuncao', 'Ação Popular': 'acao-popular',
  'Ação Direta de Inconstitucionalidade': 'adi', 'Ação Declaratória de Constitucionalidade': 'adc', 'Ação Direta de Inconstitucionalidade por Omissão': 'adi-por-omissao',
  'Arguição de Descumprimento de Preceito Fundamental': 'adpf', 'Recurso Extraordinário': 'recurso-extraordinario', 'Reclamação Constitucional': 'reclamacao-constitucional',
  'Apelação': 'apelacao', 'Recurso Ordinário Constitucional': 'recurso-ordinario-constitucional', 'Ação Civil Pública': 'acao-civil-publica', 'Ação de Procedimento Comum': 'procedimento-comum',
};
const G1 = 'Juízo de 1º grau (Vara da Fazenda Pública)', TJ = 'Tribunal de Justiça do Estado', STJ = 'Superior Tribunal de Justiça', STF = 'Supremo Tribunal Federal', JF = 'Juízo Federal de 1º grau';
// endereçamento dos casos completos: [certa, ...erradas]
const FORO = {
  'constitucional-hd-01': [STJ, STF, JF, 'Tribunal Regional Federal'],
  'constitucional-ap-01': [G1, TJ, STJ, STF],
  'constitucional-ms-01': [G1, TJ, STJ, JF],
  'constitucional-mi-01': [STF, STJ, JF, TJ],
  'constitucional-adi-01': [STF, STJ, TJ, JF], 'constitucional-adc-01': [STF, STJ, TJ, JF], 'constitucional-ado-01': [STF, STJ, TJ, JF],
  'constitucional-adpf-01': [STF, STJ, TJ, JF], 'constitucional-rcl-01': [STF, STJ, TJ, G1],
  'constitucional-apelacao-01': ['Interposição ao Juízo da Vara da Fazenda Pública; razões ao Tribunal de Justiça', 'Direto ao Tribunal de Justiça, em petição única', 'Interposição ao Juízo da Vara; razões ao Superior Tribunal de Justiça', 'Ao Supremo Tribunal Federal'],
  'constitucional-roc-01': ['Interposição ao Presidente do Tribunal de Justiça; razões ao Superior Tribunal de Justiça', 'Interposição ao Presidente do Tribunal de Justiça; razões ao Supremo Tribunal Federal', 'Direto ao Superior Tribunal de Justiça, em petição única', 'Interposição ao juízo de 1º grau; razões ao Tribunal de Justiça'],
  'constitucional-re-01': ['Interposição ao Presidente ou Vice-Presidente do Tribunal de Justiça; razões ao Supremo Tribunal Federal', 'Interposição ao Presidente do Tribunal de Justiça; razões ao Superior Tribunal de Justiça', 'Direto ao Supremo Tribunal Federal, em petição única', 'Interposição ao juízo de 1º grau; razões ao Tribunal de Justiça'],
  'constitucional-acp-01': [G1, TJ, STJ, STF], 'constitucional-comum-01': [G1, TJ, STJ, STF],
};
const gira = (arr, k) => { const i = k % arr.length; return { alternativas: [...arr.slice(arr.length - i), ...arr.slice(0, arr.length - i)], correta: i }; };

const linhas = [];

// ---- peças: desafio de identificação (cenários curtos) ----
const ident = await mod('app/content/identification-catalog.mjs');
for (const c of ident.IDENTIFICATION_CASES.filter((x) => x.subject === materia)) {
  const cenario = c.statement.split('\n\n')[0].trim();
  linhas.push({ id: `ident-${c.id}`, tipo: 'peca', materia, titulo: cenario.length > 80 ? cenario.slice(0, 78).replace(/\s+\S*$/, '') + '…' : cenario, rotulo: c.answer,
    dados: { enunciado: `${cenario}\n\nComo advogado(a) do interessado, qual é a medida judicial cabível?`, peca: c.answer, chave: CHAVE[c.answer] || null, opcoes: c.options, base: c.legalBasis, explicacao: c.explanation, dificuldade: c.difficulty } });
}

// ---- peças: casos completos (só Constitucional) ----
if (materia === 'Constitucional') {
  const pc = await mod('app/content/piece-catalog.mjs');
  let k = 0;
  for (const p0 of pc.listConstitutionalPieces()) {
    const p = pc.getConstitutionalPiece(p0.id) || p0;
    for (const c of p.cases || []) {
      const key = pc.getConstitutionalPieceKey(c.id);
      const secoes = (key?.sections || key?.key?.sections || []).map((s) => ({ titulo: s.title, esperado: s.expected }));
      linhas.push({ id: `caso-${c.id}`, tipo: 'peca', materia, titulo: c.title, rotulo: p.name,
        dados: { enunciado: c.statement, peca: p.name, chave: CHAVE[p.name] || null, opcoes: c.options, base: (p.legalBasis || []).join('; '), explicacao: p.whenToUse, erros: p.commonMistakes || [], completo: true,
          foro: FORO[c.id] ? gira(FORO[c.id], ++k) : null, rubrica: secoes } });
    }
  }
}

// ---- questões discursivas da OAB ----
const arquivo = { Constitucional: 'oab-bank.json', Trabalho: 'oab-trabalho-bank.json', Penal: 'oab-penal-bank.json', Civil: 'oab-civil-bank.json', Administrativo: 'oab-administrativo-bank.json', 'Tributário': 'oab-tributario-bank.json' }[materia];
const LIXO = /^(Prova Prático|PROVA PRÁTICO|Prova de Direito|ORDEM DOS ADVOGADOS|.*EXAME DE ORDEM UNIFICADO|.*Exame de Ordem Unificado|“Qualquer semelhança|Padrão de Resposta|PADRÃO DE RESPOSTA|Aplicada em)/;
function fluir(txt) {   // desfaz as quebras de linha do PDF, mantendo parágrafos e itens A) B)
  const out = []; let par = '';
  const fecha = () => { if (par.trim()) out.push(par.trim().replace(/\s{2,}/g, ' ')); par = ''; };
  for (const bruta of String(txt).split('\n')) {
    const l = bruta.trim();
    if (!l) { fecha(); continue; }
    if (LIXO.test(l)) { fecha(); continue; }
    if (/^([A-D][).]|Obs\.:|Item\b)/.test(l)) fecha();
    par += (par ? ' ' : '') + l;
    if (/[.?!:]$/.test(l) && l.length < 70) fecha();
  }
  fecha();
  return out.join('\n\n');
}
function prosaDoPadrao(key) {  // corta a tabela de pontuação no fim do padrão
  const m = key.search(/\n[^\n]*(\(0,\d{2}\)|0,00\s*\/|\b0\s*\/\s*0,)/);
  let t = m > 0 ? key.slice(0, m) : key;
  const ult = t.lastIndexOf('\n\n');
  if (m > 0 && ult > t.length * 0.5) t = t.slice(0, ult);
  return fluir(t);
}
function artigos(txt) {
  const vistos = new Map();
  const re = /(?:Arts?\.?|[Aa]rtigos?)\s*(\d{1,3}(?:\.\d{3})?(?:-[A-Z])?)[º°]?((?:\s*,?\s*(?:caput|inciso\s+[IVXLC]+|[IVXLC]+\b|§\s*\d+[º°]?|parágrafo\s+único|alínea\s+[“"']?[a-z][”"']?|[“"'][a-z][”"']))*)/g;
  for (const m of txt.matchAll(re)) {
    const comp = (m[2] || '').replace(/caput/g, '').replace(/\s+/g, ' ').replace(/^[\s,]+|[\s,]+$/g, '');
    const a = `art. ${m[1]}${comp ? ', ' + comp : ''}`;
    const n = m[1];
    if (!vistos.has(n) || vistos.get(n).length < a.length) vistos.set(n, a);
  }
  return [...vistos.values()].slice(0, 6);
}
const ROM = (n) => { const r = [['XL', 40], ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]]; let s = ''; for (const [l, v] of r) while (n >= v) { s += l; n -= v; } return s; };
for (const q of JSON.parse(readFileSync(path.resolve(origem, 'app', arquivo), 'utf8'))) {
  const enunciado = fluir(q.statement), padrao = prosaDoPadrao(q.key);
  if (enunciado.length < 80 || padrao.length < 40) continue;
  const exame = q.exam <= 3 ? `2010.${q.exam}` : ROM(q.exam);
  linhas.push({ id: `oab-${slug(materia)}-${q.id}`, tipo: 'questao', materia, titulo: `${q.exam <= 3 ? 'OAB ' + exame : exame + ' Exame'} · Questão ${q.number}`, rotulo: `Exame ${String(q.exam).padStart(2, '0')}`,
    dados: { exame: q.exam, numero: q.number, enunciado, padrao, artigos: artigos(q.key) } });
}
writeFileSync(saida, JSON.stringify(linhas));
const cont = linhas.reduce((m, l) => ((m[l.tipo] = (m[l.tipo] || 0) + 1), m), {});
console.log(`${linhas.length} atividades (${JSON.stringify(cont)}) -> ${saida}`);
