/* Leitor de links: o conector "Leitor 3d", que a página chama para ler o site do modelo.
   É um servidor MCP com uma ferramenta só de leitura, publicado no Supabase como a função `preco-3d`
   (junto com sites.mjs e links.js). Não usa banco nem guarda nada, e só abre os três sites da lista.
   O endereço termina com uma chave, que só o dono tem: aqui fica o SHA-256 dela. */
import { createMcpHandler, McpServer } from "npm:@modelcontextprotocol/server@2.6.0";
import { z } from "npm:zod@4.6.7";
import { Buffer } from "node:buffer";
import { daFoto, lerSite } from "./sites.mjs";

const CHAVE = "ce3a7ae9b567bcdca1533b9c1b4b4165cdc26423dc272a2652aab9aeee47fb75";
const SITES = new Set(["makerworld.com", "api.printables.com", "www.makeronline.com", "makeronline.com"]);
const LIMITE = 15_000_000; // bytes por resposta
const falha = (codigo: string, msg: string) => Object.assign(new Error(msg), { codigo });

async function abrir(u: URL, corpo: unknown, ms: number) {
  const r = await fetch(u, {
    method: corpo ? "POST" : "GET", redirect: "manual", signal: AbortSignal.timeout(ms), body: corpo ? JSON.stringify(corpo) : undefined,
    headers: { "User-Agent": "Mozilla/5.0 (compatible; curl)", Accept: "application/json, text/html", ...(corpo ? { "Content-Type": "application/json" } : {}) },
  });
  const para = r.status >= 300 && r.status < 400 ? r.headers.get("location") : null, partes: Uint8Array[] = [];
  if (!r.ok) { await r.body?.cancel(); return { status: r.status, para, texto: "" }; }
  let n = 0;
  for await (const p of r.body ?? []) { if ((n += p.length) > LIMITE) throw falha("rede", "A página do modelo é grande demais."); partes.push(p); }
  return { status: r.status, para, texto: await new Blob(partes as BlobPart[]).text() };
}

// O MakerOnline às vezes trava ou dá erro 503 e responde bem na tentativa seguinte.
async function buscar(endereco: string, corpo?: unknown): Promise<string> {
  const espera = [6_000, 10_000, 20_000];
  let u = new URL(endereco), voltas = 0, motivo = falha("rede", "O site do modelo não respondeu.");
  while (espera.length) {
    if (u.protocol !== "https:" || u.port || u.username || !SITES.has(u.hostname)) throw falha("rede", "Esse link leva para um site que eu não leio.");
    let r;
    try { r = await abrir(u, corpo, espera[0]); } catch (e) { if ((e as { codigo?: string }).codigo) throw e; espera.shift(); continue; }
    if (r.para) { if (++voltas > 4) throw falha("rede", "O link ficou redirecionando sem parar."); u = new URL(r.para, u); continue; }
    if (r.status === 404) throw falha("nao-achei", "O site não encontrou esse modelo. Confira o link.");
    if (r.status >= 500) { motivo = falha("rede", `O site do modelo está com problema agora (erro ${r.status}).`); espera.shift(); await new Promise(f => setTimeout(f, 800)); continue; }
    if (r.status !== 200) throw falha("rede", `O site do modelo não deixou ler agora (erro ${r.status}).`);
    return r.texto;
  }
  throw motivo;
}

// A página não abre imagem de outro site: a foto vai dentro da resposta. Sem ela, o resto vale do mesmo jeito.
async function fotoDados(endereco: string | null) {
  if (!endereco || !daFoto(endereco)) return null;
  try {
    const r = await fetch(endereco, { redirect: "error", signal: AbortSignal.timeout(6_000), headers: { "User-Agent": "Mozilla/5.0 (compatible; curl)" } });
    const tipo = /^image\/(?:webp|jpeg|png)$/.exec((r.headers.get("content-type") ?? "").split(";")[0])?.[0], partes: Uint8Array[] = [];
    if (!r.ok || !tipo) { await r.body?.cancel(); return null; }
    let n = 0;
    for await (const p of r.body ?? []) { if ((n += p.length) > 400_000) return null; partes.push(p); }
    return `data:${tipo};base64,${Buffer.concat(partes).toString("base64")}`;
  } catch { return null; }
}

const mcp = createMcpHandler(() => {
  const s = new McpServer({ name: "leitor-3d", version: "1.1.0" });
  s.registerTool("ler_modelo_3d", {
    title: "Ler modelo 3D",
    description: "Lê o peso, o tempo de impressão e os filamentos de cada perfil de um modelo 3D, a partir do link do MakerWorld, do Printables ou do MakerOnline.",
    inputSchema: z.object({ link: z.string().max(2000).describe("Endereço da página do modelo") }),
    annotations: { readOnlyHint: true, openWorldHint: true },
  }, async ({ link }) => {
    try {
      // A página pede a foto pondo #com-foto no fim do link: a ferramenta segue igual à que o dono autorizou, e na conversa a resposta fica curta.
      const lido = await lerSite(link.replace(/#com-foto$/, ""), buscar), partes: { foto: string | null }[] = lido.perfis[0].partes ?? [], com = link.endsWith("#com-foto");
      const [dados, ...mesas] = com ? await Promise.all([fotoDados(lido.foto), ...partes.slice(0, 8).map(q => fotoDados(q.foto))]) : [null];
      if (dados) Object.assign(lido, { fotoDados: dados });
      partes.forEach((q, i) => (q.foto = mesas[i] ?? null));
      return { content: [{ type: "text", text: JSON.stringify(lido) }], structuredContent: lido };
    } catch (e) {
      const { codigo = "formato", message } = e as Error & { codigo?: string }, mensagem = codigo === "formato" ? "O site do modelo mudou e eu não consegui ler." : message;
      if (codigo === "formato") console.error(message);
      return { isError: true, content: [{ type: "text", text: mensagem }], structuredContent: { codigo, mensagem } };
    }
  });
  return s;
});

async function daChave(req: Request) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(new URL(req.url).pathname.split("/").pop()));
  return Array.from(new Uint8Array(h), b => b.toString(16).padStart(2, "0")).join("") === CHAVE;
}
Deno.serve(async req => ((await daChave(req)) ? mcp.fetch(req) : new Response("Não encontrado.", { status: 404 })));
