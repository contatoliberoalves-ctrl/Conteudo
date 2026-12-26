// Junta os arquivos de pesquisa (dados/pesquisa-*.json) em dados/lugares.json,
// o arquivo que o app carrega. Valida, normaliza e tira o que o app não usa.
// Uso: node scripts/montar-dados.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const pasta = join(raiz, 'dados');

const CATEGORIAS = [
  'comer-beber', 'turismo-hospedagem', 'compras', 'beleza-bem-estar',
  'imoveis', 'saude', 'educacao', 'servicos', 'profissionais',
];

const limpa = (v) => {
  if (v === undefined || v === null) return null;
  const s = String(v).trim();
  return s === '' || s.toLowerCase() === 'null' ? null : s;
};
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const avisos = [];
const vistos = new Map();
const lugares = [];

const correcoes = JSON.parse(readFileSync(join(pasta, 'correcoes.json'), 'utf8'));
const usadas = new Set();

for (const arq of readdirSync(pasta).filter((f) => /^pesquisa-.*\.json$/.test(f)).sort()) {
  const lista = JSON.parse(readFileSync(join(pasta, arq), 'utf8'));
  for (let bruto of lista) {
    if (bruto.id in correcoes.remover) { usadas.add(bruto.id); continue; }
    if (correcoes.ajustar[bruto.id]) { usadas.add(bruto.id); bruto = { ...bruto, ...correcoes.ajustar[bruto.id] }; }
    const nome = limpa(bruto.nome);
    if (!nome) { avisos.push(`${arq}: item sem nome`); continue; }
    if (!CATEGORIAS.includes(bruto.categoria)) { avisos.push(`${arq}: ${nome}: categoria "${bruto.categoria}"`); continue; }
    if (!Array.isArray(bruto.fontes) || bruto.fontes.length === 0) { avisos.push(`${arq}: ${nome}: sem fonte, fora`); continue; }

    const cidade = limpa(bruto.cidade) || 'Petrolina';
    const chave = slug(nome) + '|' + slug(cidade);
    if (vistos.has(chave)) { avisos.push(`${arq}: ${nome} repetido (${vistos.get(chave)})`); continue; }
    vistos.set(chave, arq);

    let id = slug(limpa(bruto.id) || nome);
    while (lugares.some((l) => l.id === id)) id += '-' + slug(cidade);

    let whatsapp = limpa(bruto.whatsapp);
    if (whatsapp) {
      whatsapp = whatsapp.replace(/\D/g, '');
      if (!whatsapp.startsWith('55')) whatsapp = '55' + whatsapp;
      if (whatsapp.length < 12 || whatsapp.length > 13) { avisos.push(`${nome}: whatsapp estranho (${bruto.whatsapp}), removido`); whatsapp = null; }
    }
    let instagram = limpa(bruto.instagram);
    if (instagram) {
      instagram = instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace(/^@/, '').replace(/\/.*$/, '');
      if (!/^[A-Za-z0-9._]{2,30}$/.test(instagram)) { avisos.push(`${nome}: instagram estranho (${bruto.instagram}), removido`); instagram = null; }
    }
    let site = limpa(bruto.site);
    if (site && !/^https?:\/\//.test(site)) site = 'https://' + site;

    lugares.push({
      id, nome,
      cat: bruto.categoria,
      sub: limpa(bruto.subcategoria),
      cidade, uf: limpa(bruto.uf) || (cidade === 'Petrolina' ? 'PE' : null),
      bairro: limpa(bruto.bairro),
      end: limpa(bruto.endereco),
      tel: limpa(bruto.telefone),
      zap: whatsapp, ig: instagram, site,
      hor: limpa(bruto.horario),
      preco: limpa(bruto.preco),
      desc: limpa(bruto.descricao),
      tags: (bruto.tags || []).map(limpa).filter(Boolean).slice(0, 6),
      conf: bruto.confianca === 'alta' ? 1 : 0,
    });
  }
}

for (const id of [...Object.keys(correcoes.remover), ...Object.keys(correcoes.ajustar)]) if (!usadas.has(id)) avisos.push(`correcoes.json: id "${id}" não existe na pesquisa`);

lugares.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
writeFileSync(join(pasta, 'lugares.json'), JSON.stringify(lugares));

const conta = (f) => Object.entries(lugares.reduce((m, l) => ((m[f(l)] = (m[f(l)] || 0) + 1), m), {}))
  .map(([k, v]) => `${k} ${v}`).join(' · ');
console.log(`${lugares.length} lugares → dados/lugares.json`);
console.log('categorias:', conta((l) => l.cat));
console.log('cidades:', conta((l) => l.cidade));
if (avisos.length) console.log('\navisos:\n- ' + avisos.join('\n- '));
