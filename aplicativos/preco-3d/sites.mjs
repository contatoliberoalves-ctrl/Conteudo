/* Lê peso e tempo de impressão direto do site do modelo (MakerWorld, Printables e MakerOnline).
   Roda fora da página, que não pode abrir outros sites: no conector (funcao.ts) e no link.mjs.
   `buscar(url, corpo?)` devolve o texto da resposta; com `corpo`, faz um POST em JSON.
   Tudo o que vem dos sites é dado de terceiros: nada aqui é executado. */
import "./links.js";

const { reconhecer, duracao } = globalThis.Leitor3D;
const erro = (codigo, msg) => Object.assign(new Error(msg), { codigo });
const soma = (l, f) => l.reduce((s, x) => s + f(x), 0);

// As fotos vêm só destes servidores; os três sabem entregar uma versão reduzida.
const FOTOS = ["makerworld.bblmw.com", "media.printables.com", "cdn-acop.makeronline.com"];
export const daFoto = u => { try { const x = new URL(u); return x.protocol === "https:" && !x.port && !x.username && FOTOS.includes(x.hostname); } catch { return false; } };
const menor = (u, w = 960) => u && `${String(u).split("?")[0]}?x-oss-process=image/resize,w_${w}/quality,q_80/format,webp`;

// Mesmo material e mesma cor em mesas diferentes contam como um filamento só.
function juntar(mesas) {
  const m = new Map();
  for (const f of mesas.flatMap(q => q.filamentos)) { const k = f.tipo + "/" + f.cor, a = m.get(k) || { ...f, gramas: 0 }; a.gramas += f.gramas; m.set(k, a); }
  return [...m.values()];
}
const pesa = q => soma(q.filamentos, f => f.gramas);

/* ---------- MakerWorld ---------- */
// O site arredonda as gramas para cima. Os metros de fio (perto de 3 g cada) devolvem a casa decimal, que faz falta em peça pequena.
const gramasMw = f => { const g = +f.usedG || 0, m = +f.usedM || 0; return m > 0 ? Math.min(g, Math.max(g - 1, m * 3)) : g; };
// Paredes, preenchimento (%) e camada (mm) do perfil: vêm nos ajustes do projeto ou, se faltarem, no nome padrão ("0.2mm layer, 2 walls, 15% infill").
function ajustesMw(p, nome) {
  const n = v => parseFloat(v) || 0, [, h, w, i] = /([\d.]+)\s*mm layer(?:, (\d+) walls?)?(?:, (\d+)% infill)?/i.exec(nome) || [];
  return { camada: n(p?.layerHeight) || n(h), paredes: n(p?.wallLoops) || n(w), preenchimento: n(p?.sparseInfillDensity) || n(i) };
}
const filMw = l => (l || []).map(f => ({ tipo: f.type || "", cor: f.color || "", gramas: gramasMw(f) }));

async function makerworld(l, buscar) {
  const d = JSON.parse(await buscar(`https://makerworld.com/api/v1/design-service/design/${l.id}`));
  const perfis = (d.instances || []).map(x => {
    const mi = x.extention?.modelInfo || {}, c = mi.compatibility || {};
    const partes = (mi.plates || []).map(q => ({ nome: q.name || "", segundos: +q.prediction || 0, filamentos: filMw(q.filaments), foto: menor(q.thumbnail?.url, 240) })), certas = partes.length > 0 && partes.every(q => q.segundos > 0 && pesa(q) > 0);
    const filamentos = certas ? juntar(partes) : filMw(x.instanceFilaments);
    return {
      ids: [String(x.id), String(x.profileId)], nome: x.title || "", impressoras: [c.devProductName || ""], bico: +c.nozzleDiameter || 0.4,
      gramas: pesa({ filamentos }) || +x.weight || 0, segundos: +x.prediction || 0, mesas: partes.length || 1, partes: certas ? partes : [], usos: +x.printCount || 0,
      padrao: x.id === d.defaultInstanceId || !!x.isDefault, filamentos, ...ajustesMw(mi.projectSettings, x.title || ""),
    };
  });
  return { titulo: d.title, foto: menor(d.coverUrl), perfis };
}

/* ---------- Printables ---------- */
async function printables(l, buscar) {
  const query = "query P($id: ID!) { print(id: $id) { name image { filePath } gcodes { id name printer { name } material { name } weight printDuration layerHeight nozzleDiameter } } }";
  const r = JSON.parse(await buscar("https://api.printables.com/graphql/", { query, variables: { id: l.id } }));
  const p = r.data?.print;
  if (!p) throw erro("nao-achei", "O Printables não encontrou esse modelo.");
  const perfis = (p.gcodes || []).map(x => ({
    ids: [String(x.id)], nome: x.name || "", impressoras: [x.printer?.name || ""], bico: +x.nozzleDiameter || 0.4, camada: +x.layerHeight || 0,
    gramas: +x.weight || 0, segundos: Math.round((+x.printDuration || 0) * 3600), mesas: 1, usos: 0, padrao: false,
    filamentos: [{ tipo: x.material?.name || "PLA", cor: "", gramas: +x.weight || 0 }],
  }));
  const f = /^(.*\/)([^/]+)\.(\w+)$/.exec(p.image?.filePath || "");
  return { titulo: p.name, foto: f && encodeURI(`https://media.printables.com/${f[1]}thumbs/inside/1280x960/${f[3].toLowerCase()}/${f[2]}.webp`), perfis };
}

/* ---------- MakerOnline (Anycubic) ---------- */
async function makeronline(l, buscar) {
  const m = estadoNuxt(await buscar(l.url.split("#")[0]))?.data?.[0]?.modelDetailData;
  if (!m) throw erro("nao-achei", "O MakerOnline não mostrou os dados desse modelo.");
  const perfis = (m.print_profiles || []).map(x => {
    const mats = q => (Array.isArray(q) ? q : []).filter(Boolean).map(f => ({ tipo: f.material_type || "PLA", cor: f.paint_color || "", gramas: +f.filament_used_g || 0 }));
    const partes = (x.files || []).filter(Boolean).map(f => ({ nome: f.name || "", segundos: duracao(f.print_time || ""), filamentos: mats(f.materials) })), tempo = l => Math.max(1, soma(l, q => q.segundos));
    let filamentos = mats(x.materials_label);
    // algumas mesas vêm sem o peso: completa pelo ritmo (gramas por hora) das outras e avisa
    const com = partes.filter(q => pesa(q) > 0), sem = partes.filter(q => q.segundos > 0 && !pesa(q)), incompleto = com.length > 0 && sem.length > 0;
    const base = com.length ? juntar(com) : filamentos, horas = tempo(com.length ? com : partes);
    for (const q of sem) q.filamentos = base.map(f => ({ ...f, gramas: (f.gramas * q.segundos) / horas }));
    if (incompleto) filamentos = juntar(partes);
    return {
      ids: [String(x.id)], nome: x.title || "", impressoras: String(x.printer_label || "").split(/[、,]/).map(s => s.trim()), bico: +x.nozzle || 0.4,
      gramas: soma(filamentos, f => f.gramas), segundos: soma(partes, q => q.segundos) || duracao(x.print_time_label || ""), mesas: +x.plate_count || partes.length || 1, partes: partes.every(q => pesa(q) > 0) ? partes : [],
      usos: +x.down_num || 0, padrao: false, filamentos, incompleto,
    };
  });
  const capa = (m.images || []).filter(x => x?.url);
  return { titulo: m.title, foto: menor((capa.find(x => x.is_main) || capa[0])?.url), perfis };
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

/* ---------- link → perfis ---------- */
const curto = (t, n) => String(t ?? "").replace(/\s+/g, " ").trim().slice(0, n);

const cents = v => Math.round(v * 100) / 100, fios = l => l.slice(0, 16).map(f => ({ tipo: curto(f.tipo, 24), cor: curto(f.cor, 16), gramas: cents(f.gramas) }));

// link → { titulo, site, link, perfil, foto, perfis }; `perfil` é o que o link pede e `foto`, o endereço da capa (ou null). A escolha e o preço ficam em calculo.js.
// Perfil com mais de uma mesa traz também `partes`, o peso e o tempo de cada uma; a foto delas vem só no primeiro, que é o usado quase sempre.
export async function lerSite(texto, buscar) {
  const l = reconhecer(texto);
  if (!l) throw erro("sem-link", "Não achei um link nesse texto.");
  if (l.semModelo) throw erro("sem-link", `Esse link do ${l.nome} não é da página de um modelo.`);
  if (!l.le) throw erro("sem-dados", `O ${l.nome} não informa peso e tempo de impressão.`);
  const m = await { makerworld, printables, makeronline }[l.site](l, buscar), pedido = x => !!l.perfil && x.ids.includes(l.perfil);
  const perfis = m.perfis.filter(x => x.gramas > 0 && x.segundos > 0).sort((a, b) => pedido(b) - pedido(a) || b.padrao - a.padrao || b.usos - a.usos).slice(0, 80)
    .map(x => ({ ...x, nome: curto(x.nome, 100), impressoras: x.impressoras.slice(0, 12).map(i => curto(i, 40)), gramas: cents(x.gramas), filamentos: fios(x.filamentos), partes: x.partes?.length > 1 ? x.partes.slice(0, 24).map(q => ({ nome: curto(q.nome, 40), segundos: q.segundos, filamentos: fios(q.filamentos), foto: null, daMesa: q.foto })) : undefined }));
  for (const [i, x] of perfis.entries()) for (const q of x.partes || []) { if (!i && daFoto(q.daMesa)) q.foto = q.daMesa; delete q.daMesa; }
  if (!perfis.length) throw erro("sem-dados", "Esse modelo não tem perfil de impressão com peso e tempo.");
  return { titulo: curto(m.titulo, 120), site: l.nome, link: l.url, perfil: l.perfil || null, foto: daFoto(m.foto) ? m.foto : null, perfis };
}
