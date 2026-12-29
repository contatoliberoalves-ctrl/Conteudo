/* Lê peso e tempo de impressão direto do site do modelo (MakerWorld, Printables e MakerOnline).
   Roda fora da página, que não pode abrir outros sites. `buscar(url, corpo?)` devolve o texto da resposta;
   com `corpo`, faz um POST em JSON. Tudo o que vem dos sites é dado de terceiros: nada aqui é executado. */
import "./calculo.js";
import "./leitor.js";

const { familia, converter, calcular, completar, acharFilamento } = globalThis.Preco3D;
const { reconhecer, duracao } = globalThis.Leitor3D;
const erro = (codigo, msg) => Object.assign(new Error(msg), { codigo });
const soma = (l, f) => l.reduce((s, x) => s + f(x), 0);

/* ---------- MakerWorld ---------- */
async function makerworld(l, buscar) {
  const d = JSON.parse(await buscar(`https://makerworld.com/api/v1/design-service/design/${l.id}`));
  const perfis = (d.instances || []).map(x => {
    const mi = x.extention?.modelInfo || {}, c = mi.compatibility || {};
    return {
      ids: [String(x.id), String(x.profileId)], nome: x.title || "", impressoras: [c.devProductName || ""], bico: +c.nozzleDiameter || 0.4,
      gramas: +x.weight || 0, segundos: +x.prediction || 0, mesas: (mi.plates || []).length || 1, usos: +x.printCount || 0,
      padrao: x.id === d.defaultInstanceId || !!x.isDefault, filamentos: (x.instanceFilaments || []).map(f => ({ tipo: f.type || "", gramas: +f.usedG || 0 })),
    };
  });
  return { titulo: d.title, perfis };
}

/* ---------- Printables ---------- */
async function printables(l, buscar) {
  const query = "query P($id: ID!) { print(id: $id) { name gcodes { id name printer { name } material { name } weight printDuration layerHeight nozzleDiameter } } }";
  const r = JSON.parse(await buscar("https://api.printables.com/graphql/", { query, variables: { id: l.id } }));
  const p = r.data?.print;
  if (!p) throw erro("nao-achei", "O Printables não encontrou esse modelo.");
  const perfis = (p.gcodes || []).map(x => ({
    ids: [String(x.id)], nome: x.name || "", impressoras: [x.printer?.name || ""], bico: +x.nozzleDiameter || 0.4, camada: +x.layerHeight || 0,
    gramas: +x.weight || 0, segundos: Math.round((+x.printDuration || 0) * 3600), mesas: 1, usos: 0, padrao: false,
    filamentos: [{ tipo: x.material?.name || "PLA", gramas: +x.weight || 0 }],
  }));
  return { titulo: p.name, perfis };
}

/* ---------- MakerOnline (Anycubic) ---------- */
async function makeronline(l, buscar) {
  const m = estadoNuxt(await buscar(l.url.split("#")[0]))?.data?.[0]?.modelDetailData;
  if (!m) throw erro("nao-achei", "O MakerOnline não mostrou os dados desse modelo.");
  const perfis = (m.print_profiles || []).map(x => {
    const mats = q => (Array.isArray(q) ? q : []).filter(Boolean).map(f => ({ tipo: f.material_type || "PLA", gramas: +f.filament_used_g || 0 }));
    const mesas = (x.files || []).filter(Boolean).map(f => ({ segundos: duracao(f.print_time || ""), filamentos: mats(f.materials) }));
    let filamentos = mats(x.materials_label), incompleto = false;
    // algumas mesas vêm sem o peso: completa pelo ritmo (gramas por hora) das outras e avisa
    const com = mesas.filter(q => soma(q.filamentos, f => f.gramas) > 0), sem = mesas.filter(q => q.segundos > 0 && !soma(q.filamentos, f => f.gramas));
    if (com.length && sem.length) {
      const k = 1 + soma(sem, q => q.segundos) / Math.max(1, soma(com, q => q.segundos));
      filamentos = com.flatMap(q => q.filamentos).map(f => ({ ...f, gramas: f.gramas * k })); incompleto = true;
    }
    return {
      ids: [String(x.id)], nome: x.title || "", impressoras: String(x.printer_label || "").split(/[、,]/).map(s => s.trim()), bico: +x.nozzle || 0.4,
      gramas: soma(filamentos, f => f.gramas), segundos: soma(mesas, q => q.segundos) || duracao(x.print_time_label || ""), mesas: +x.plate_count || mesas.length || 1,
      usos: +x.down_num || 0, padrao: false, filamentos, incompleto,
    };
  });
  return { titulo: m.title, perfis };
}

// Lê `window.__NUXT__=(function(a,b,…){…return {…}}(valores…))` sem executar nada: só textos, números, listas e objetos.
export function estadoNuxt(html) {
  const i = html.indexOf("window.__NUXT__=");
  if (i < 0) return null;
  const s = html.slice(i + 16, html.indexOf("</script>", i)), env = new Map(), ID = /[A-Za-z_$][\w$]*/y, NUM = /-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/iy;
  let p = 0;
  const falha = m => { throw erro("formato", `Página do MakerOnline em formato novo (${m}, posição ${p}).`); };
  const tem = t => s.startsWith(t, p) && ((p += t.length), true), come = t => tem(t) || falha("faltou " + t);
  const pega = re => { re.lastIndex = p; const m = re.exec(s); if (!m) falha("não li"); p += m[0].length; return m[0]; };
  const texto = () => { const a = p++; while (s[p] !== '"') { if (s[p] === "\\") p++; if (++p > s.length) falha("texto"); } return JSON.parse(s.slice(a, ++p)); };
  const poe = (o, k, v) => { if (o && typeof o === "object" && k !== "__proto__") o[k] = v; };
  function valor() {
    const c = s[p];
    if (c === '"') return texto();
    if (tem("[")) { const r = []; while (!tem("]")) { r.push(valor()); tem(","); } return r; }
    if (tem("{")) { const r = {}; while (!tem("}")) { const k = s[p] === '"' ? texto() : /\d/.test(s[p]) ? pega(NUM) : pega(ID); come(":"); poe(r, k, valor()); tem(","); } return r; }
    if (tem("void 0")) return undefined;
    if (tem("!0")) return true;
    if (tem("!1")) return false;
    if (/[\d.-]/.test(c)) return +pega(NUM);
    if (tem("new Date(")) { const v = valor(); come(")"); return v; }
    if (tem("Array(")) { valor(); come(")"); return []; }
    const n = pega(ID);
    return n === "null" ? null : n === "true" ? true : n === "false" ? false : env.get(n);
  }
  come("(function(");
  const par = [];
  while (!tem(")")) { par.push(pega(ID)); tem(","); }
  come("{");
  const corpo = p;
  for (let n = 1; n; ) { if (s[p] === '"') { texto(); continue; } if (s[p] === "{") n++; if (s[p] === "}") n--; if (++p > s.length) falha("corpo"); }
  come("(");
  for (const q of par) { env.set(q, valor()); tem(","); }
  p = corpo;
  while (!s.startsWith("return", p)) {
    let o = env.get(pega(ID)), k = null;
    for (;;) {
      const ponto = tem(".");
      if (!ponto && !tem("[")) break;
      if (k !== null) o = o?.[k];
      if (ponto) k = pega(ID); else { k = valor(); come("]"); }
    }
    come("=");
    poe(o, k, valor());
    tem(";");
  }
  come("return");
  while (s[p] === " ") p++;
  return valor();
}

/* ---------- escolha do perfil ---------- */
// ordem: o perfil do próprio link; a impressora do dono; o padrão do autor ou o mais usado; no Printables, o do meio
function escolher(perfis, l, cfg) {
  const bons = perfis.filter(x => x.gramas > 0 && x.segundos > 0);
  if (!bons.length) return null;
  const pedido = l.perfil && bons.find(x => x.ids.includes(l.perfil));
  if (pedido) return { ...pedido, motivo: "o perfil do link" };
  const limpo = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, ""), dono = limpo(cfg.impressora.nome), tipo = familia(acharFilamento(cfg).tipo);
  const minha = x => x.impressoras.some(i => limpo(i).length > 1 && dono.endsWith(limpo(i)));
  const do04 = bons.filter(x => x.bico === 0.4), lista = do04.length ? do04 : bons;
  const meus = lista.filter(minha).sort((a, b) => (familia(b.filamentos[0]?.tipo) === tipo) - (familia(a.filamentos[0]?.tipo) === tipo) || b.usos - a.usos);
  if (meus.length) return { ...meus[0], impressoras: [cfg.impressora.nome], motivo: "feito para a sua impressora" };
  if (l.site === "printables") {
    const c02 = lista.filter(x => x.camada === 0.2), q = (c02.length ? c02 : lista).sort((a, b) => a.segundos - b.segundos);
    return { ...q[Math.floor((q.length - 1) / 2)], motivo: `o do meio entre ${q.length} arquivos` };
  }
  const q = [...lista].sort((a, b) => b.padrao - a.padrao || b.usos - a.usos)[0];
  return { ...q, motivo: q.padrao ? "o padrão do autor" : "o mais usado" };
}

// link → { titulo, site, perfil, perfis, peca, resultado }; `peca` é o documento pronto para a coleção `pecas` do aplicativo
export async function lerLink(texto, buscar, config, nome) {
  const cfg = completar(config), l = reconhecer(texto);
  if (!l) throw erro("sem-link", "Não achei um link nesse texto.");
  if (!l.le) throw erro("sem-dados", `O ${l.nome} não informa peso e tempo de impressão.`);
  const m = await { makerworld, printables, makeronline }[l.site](l, buscar), perfil = escolher(m.perfis, l, cfg);
  if (!perfil) throw erro("sem-dados", "Esse modelo não tem perfil de impressão com peso e tempo.");
  const meu = acharFilamento(cfg), c = converter(perfil, meu.tipo, cfg), min = Math.max(1, Math.round(c.segundos / 60)), agora = new Date().toISOString();
  const peca = {
    nome: String(nome || m.titulo || "Peça sem nome").trim().slice(0, 90), link: l.url, site: l.nome,
    perfil: [perfil.nome, perfil.impressoras.find(Boolean), `bico ${String(perfil.bico).replace(".", ",")}`].filter(Boolean).join(" · ").slice(0, 160),
    filamentos: c.filamentos.map(f => ({ id: meu.id, tipo: f.tipo, gramas: f.gramas })), horas: Math.floor(min / 60), minutos: min % 60,
    porImpressao: 1, trabalho: cfg.trabalho, extras: [], original: { tipo: perfil.filamentos[0]?.tipo || "PLA", gramas: Math.round(perfil.gramas * 10) / 10, segundos: perfil.segundos },
    ajustado: c.ajustado, estimado: !!perfil.incompleto, novo: true, criado: agora, atualizado: agora,
  };
  const r = calcular(peca, cfg);
  peca.resultado = { preco: r.preco, custo: Math.round(r.custo * 100) / 100, lucro: Math.round(r.lucro * 100) / 100 };
  return { titulo: m.titulo, site: l.nome, perfil, perfis: m.perfis.filter(x => x.gramas > 0 && x.segundos > 0), peca, resultado: r };
}
