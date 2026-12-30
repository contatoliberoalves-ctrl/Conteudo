#!/usr/bin/env node
/* Preço a partir do link de um modelo 3D.
     node aplicativos/preco-3d/link.mjs LINK [--nome "Vaso espiral"] [--mesas 1,3] [--config config.json] [--doc saida.json] [--foto capa.webp] [--perfis]
   --mesas   quais mesas do projeto entram na peça (sem isto, todas)
   --config  documento `config/geral` do aplicativo (os custos do dono); sem ele, valem os valores de partida
   --doc     grava a peça pronta para a coleção `pecas` do aplicativo
   --foto    baixa a foto de capa (suba com upload_asset e ponha o id no campo `foto` da peça)
   --perfis  lista os perfis de impressão que o site oferece (para escolher outro, use o link com #profileId-…) */
import { execFile } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { promisify } from "node:util";
import "./calculo.js";
import { lerSite } from "./sites.mjs";

const rodar = promisify(execFile), { calcular, medir, montar, moeda, tempo, numero } = globalThis.Preco3D;
const args = process.argv.slice(2), valor = n => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const nome = valor("--nome"), config = valor("--config"), doc = valor("--doc"), foto = valor("--foto"), usar = valor("--mesas"), listar = args.includes("--perfis"), link = args.find(a => !a.startsWith("--"));
if (!link) { console.error("Uso: node aplicativos/preco-3d/link.mjs LINK [--nome …] [--mesas …] [--config …] [--doc …] [--foto …] [--perfis]"); process.exit(2); }

// curl em vez de fetch: respeita o proxy e os certificados do ambiente
async function buscar(url, corpo) {
  const a = ["-sS", "--fail", "--location", "--max-time", "15", "--retry", "2", "--max-filesize", "30000000", "-A", "Mozilla/5.0 (compatible; curl)"];
  if (corpo) a.push("-H", "Content-Type: application/json", "--data-binary", JSON.stringify(corpo));
  try { return (await rodar("curl", [...a, "--", url], { maxBuffer: 64e6 })).stdout; }
  catch (e) { throw Object.assign(new Error(`O site não respondeu (${String(e.stderr || e.message).trim().slice(0, 160)}).`), { codigo: "rede" }); }
}

try {
  const cfg = config ? JSON.parse(readFileSync(config, "utf8")) : null, r = await lerSite(link, buscar), { peca: p, perfil: f } = montar(r, cfg, nome), g = l => l.reduce((s, x) => s + x.gramas, 0);
  if (usar && p.mesas) {
    const quais = usar.split(",").map(Number);
    if (!quais.every(n => p.mesas[n - 1])) throw new Error(`Esse perfil tem ${p.mesas.length} mesas; escolha entre 1 e ${p.mesas.length}.`);
    p.mesas.forEach((m, i) => (m.usar = quais.includes(i + 1))); Object.assign(p, medir(p.mesas, p.ajustes, cfg));
  }
  const q = calcular(p, cfg);
  console.log(`${p.nome} (${r.site})`);
  console.log(`Perfil: ${p.perfil} — ${f.motivo}; ${f.mesas} mesa(s), ${f.filamentos.length} cor(es)`);
  if (p.mesas) console.log(`Mesas ${usar ? "usadas: " + usar : "(todas entram; para escolher, --mesas 1 ou --mesas 1,3)"}\n` + p.mesas.map((m, i) => `  ${m.usar ? "x" : " "} ${i + 1} ${m.nome || ""} ${numero(g(m.filamentos), 1)} g, ${tempo(m.segundos / 3600)}`).join("\n"));
  console.log(`No site: ${numero(p.original.gramas, 1)} g de ${p.original.tipo}, ${tempo(p.original.segundos / 3600)}`);
  if (p.ajustes.paredes) console.log(`  com ${p.ajustes.paredes} paredes, ${p.ajustes.preenchimento}% de preenchimento e camada de ${numero(p.ajustes.camada)} mm`);
  console.log(`Para a impressora do dono em ${p.filamentos[0].tipo}, com 2 paredes e 15%: ${numero(g(p.filamentos), 1)} g, ${tempo(q.horas)}`);
  if (p.estimado) console.log(`Atenção: é uma estimativa (o peso costuma errar uns 5% e o tempo, uns 20%)${f.incompleto ? "; além disso, o site não deu o peso de todas as mesas" : ""}. O número certo sai do fatiador.`);
  console.log(`PREÇO ${moeda(q.preco)} (${q.canal.nome}) — custo ${moeda(q.custo)}, lucro ${moeda(q.lucro)}, mínimo ${moeda(q.minimo)}`);
  const n = { material: "filamento", impressora: "energia e desgaste", trabalho: "trabalho", perdas: "perdas", extras: "extras", taxa: "taxa" };
  console.log("  " + Object.entries(n).filter(([k]) => q.partes[k] > 0.004).map(([k, t]) => `${t} ${moeda(q.partes[k])}`).join(" · "));
  if (listar) for (const x of r.perfis.slice(0, 15)) console.log(`  - ${x.ids[0]} | ${x.nome.slice(0, 60)} | ${x.impressoras[0]} | bico ${x.bico} | ${numero(x.gramas, 1)} g | ${tempo(x.segundos / 3600)} | ${x.filamentos.map(y => y.tipo).join("+")}`);
  if (doc) {
    const agora = new Date().toISOString(), c = v => Math.round(v * 100) / 100;
    writeFileSync(doc, JSON.stringify({ ...p, novo: true, criado: agora, atualizado: agora, resultado: { preco: q.preco, custo: c(q.custo), lucro: c(q.lucro) } }, null, 1)); console.log("Documento da peça em " + doc);
  }
  if (foto) try {
    if (!r.foto) throw 0;
    await rodar("curl", ["-sS", "--fail", "--max-time", "15", "--max-filesize", "3000000", "-A", "Mozilla/5.0 (compatible; curl)", "-o", foto, "--", r.foto]); console.log("Foto em " + foto);
  } catch { console.log("O site não entregou a foto."); }
} catch (e) { console.error(`Não deu: ${e.message}`); process.exit(1); }
