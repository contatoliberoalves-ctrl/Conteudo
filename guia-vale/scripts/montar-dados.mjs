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
const completados = [];

const correcoes = JSON.parse(readFileSync(join(pasta, 'correcoes.json'), 'utf8'));
const usadas = new Set();

for (const arq of readdirSync(pasta).filter((f) => /^pesquisa-.*\.json$/.test(f)).sort()) {
  const lista = JSON.parse(readFileSync(join(pasta, arq), 'utf8'));
  for (let bruto of lista) {
    // Aceita também o formato curto dos lotes do Drive (cat, sub, end, tel, zap, ig, hor, desc), sem id.
    const semId = !bruto.id;
    bruto = { categoria: bruto.cat, subcategoria: bruto.sub, endereco: bruto.end, telefone: bruto.tel, whatsapp: bruto.zap, instagram: bruto.ig, horario: bruto.hor, descricao: bruto.desc,
      confianca: (bruto.fontes || []).length > 1 ? 'alta' : 'media', ...bruto, id: bruto.id || slug(String(bruto.nome || '')) };
    if (bruto.id in correcoes.remover) { usadas.add(bruto.id); continue; }
    if (correcoes.ajustar[bruto.id]) { usadas.add(bruto.id); bruto = { ...bruto, ...correcoes.ajustar[bruto.id] }; }
    const nome = limpa(bruto.nome);
    if (!nome) { avisos.push(`${arq}: item sem nome`); continue; }
    if (!CATEGORIAS.includes(bruto.categoria)) { avisos.push(`${arq}: ${nome}: categoria "${bruto.categoria}"`); continue; }
    if (!Array.isArray(bruto.fontes) || bruto.fontes.length === 0) { avisos.push(`${arq}: ${nome}: sem fonte, fora`); continue; }

    // Mesmo lugar numa pesquisa posterior (mesmo id): completa o que estava vazio, sem trocar o que já havia.
    const ja = bruto.id && lugares.find((l) => l.id === slug(String(bruto.id)) && (!semId || l.cidade === (limpa(bruto.cidade) || 'Petrolina')));
    if (ja) {
      const novo = { sub: bruto.subcategoria, bairro: bruto.bairro, end: bruto.endereco, tel: bruto.telefone, ig: bruto.instagram, site: bruto.site, hor: bruto.horario, preco: bruto.preco };
      for (const [k, v] of Object.entries(novo)) if (!ja[k] && limpa(v)) ja[k] = limpa(v);
      const z = limpa(bruto.whatsapp)?.replace(/\D/g, '');
      if (!ja.zap && z && z.length >= 12 && z.length <= 13) ja.zap = z;
      if (ja.ent == null && typeof bruto.entrega === 'boolean') ja.ent = bruto.entrega;
      if (!ja.pag && Array.isArray(bruto.pagamentos) && bruto.pagamentos.length) ja.pag = bruto.pagamentos;
      ja.tags = [...new Set([...ja.tags, ...(bruto.tags || []).map(limpa).filter(Boolean)])].slice(0, 8);
      ja.conf = 1;   // apareceu em duas pesquisas independentes
      completados.push(ja.nome);
      continue;
    }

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
      ent: typeof bruto.entrega === 'boolean' ? bruto.entrega : null,
      pag: Array.isArray(bruto.pagamentos) && bruto.pagamentos.length ? bruto.pagamentos : null,
      conf: bruto.confianca === 'alta' ? 1 : 0,
    });
  }
}

for (const id of [...Object.keys(correcoes.remover), ...Object.keys(correcoes.ajustar)]) if (!usadas.has(id)) avisos.push(`correcoes.json: id "${id}" não existe na pesquisa`);

// Catálogos vindos da pesquisa (dados/catalogo-*.json, chave = nome do lugar): preço publicado pelo próprio negócio, com fonte e data.
const arqCat = join(pasta, 'catalogos.json');
const cats = JSON.parse(readFileSync(arqCat, 'utf8'));
for (const [id, c] of Object.entries(cats.catalogos)) if (c.pesquisa) delete cats.catalogos[id];
for (const arq of readdirSync(pasta).filter((f) => /^catalogo-.*\.json$/.test(f)).sort()) {
  for (const [nome, c] of Object.entries(JSON.parse(readFileSync(join(pasta, arq), 'utf8')))) {
    const l = lugares.find((x) => x.nome === nome);
    if (!l) { avisos.push(`${arq}: catálogo de "${nome}" sem lugar correspondente`); continue; }
    if (cats.catalogos[l.id]) continue;   // catálogo enviado pelo próprio negócio vale mais
    if (!/^https?:\/\//.test(c.fonte || '')) { avisos.push(`${arq}: catálogo de "${nome}" sem fonte, fora`); continue; }
    let n = 0;
    cats.catalogos[l.id] = { pesquisa: true, pedido: false, fonte: c.fonte, atualizado: c.visto_em || null,
      secoes: (c.secoes || []).map((s) => ({ nome: s.nome, itens: (s.itens || []).map((i) => ({ id: 'i' + (++n), nome: i.nome, desc: i.desc || null, preco: typeof i.preco === 'number' ? i.preco : null, de: typeof i.de === 'number' ? i.de : null, unidade: i.unidade || null })) })) };
  }
}
writeFileSync(arqCat, JSON.stringify(cats, null, 1));
console.log('catálogos:', Object.keys(cats.catalogos).length);

lugares.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
writeFileSync(join(pasta, 'lugares.json'), JSON.stringify(lugares));

const conta = (f) => Object.entries(lugares.reduce((m, l) => ((m[f(l)] = (m[f(l)] || 0) + 1), m), {}))
  .map(([k, v]) => `${k} ${v}`).join(' · ');
console.log(`${lugares.length} lugares → dados/lugares.json`);
console.log('categorias:', conta((l) => l.cat));
console.log('cidades:', conta((l) => l.cidade));
if (completados.length) console.log('completados por pesquisa nova:', completados.join(', '));
if (avisos.length) console.log('\navisos:\n- ' + avisos.join('\n- '));
