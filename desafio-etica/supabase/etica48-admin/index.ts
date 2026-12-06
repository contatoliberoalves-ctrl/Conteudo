// Função de administração do Desafio Ética Gabaritada (OAB 48).
// Só aceita chamadas de quem é admin em `profiles` (role='admin' e ativo).
// "Remover" tira o acesso a este desafio; a conta de login continua (ela pode servir a outras plataformas).
import { createClient } from "jsr:@supabase/supabase-js@2";

const IMPORT_TOKEN = ""; // preenchido só durante uma importação de conteúdo, depois volta a ficar vazio

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

const ALFA = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function senha() {
  const b = new Uint8Array(10);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => ALFA[x % ALFA.length]).join("");
}
const limpa = (s: unknown) => String(s ?? "").trim();
const mail = (s: unknown) => limpa(s).toLowerCase();
const emailOk = (e: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Método não permitido" }, 405);
  const url = Deno.env.get("SUPABASE_URL")!;
  const adm = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  let body: any = {};
  try { body = await req.json(); } catch { return json({ error: "Corpo inválido" }, 400); }

  // importação de conteúdo com token de uso único
  if (body.action === "importar") {
    if (!IMPORT_TOKEN || body.token !== IMPORT_TOKEN) return json({ error: "Não autorizado" }, 401);
    const { error } = await adm.from("etica48_conteudo").upsert({ chave: "v1", dados: body.dados, atualizado_em: new Date().toISOString() });
    return error ? json({ error: error.message }, 400) : json({ ok: true });
  }

  try {
    const user = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") || "" } },
      auth: { persistSession: false },
    });
    const { data: au } = await user.auth.getUser();
    if (!au?.user) return json({ error: "Sessão expirada. Entre de novo." }, 401);
    const { data: prof } = await adm.from("profiles").select("role,is_active").eq("id", au.user.id).maybeSingle();
    if (!prof || prof.role !== "admin" || !prof.is_active) return json({ error: "Acesso de administrador necessário" }, 403);

    const a = body.action;

    if (a === "listar") {
      const [al, es, lg, cf] = await Promise.all([
        adm.from("etica48_alunos").select("*").order("criado_em", { ascending: false }),
        adm.from("etica48_estado").select("user_id,resumo,estado,atualizado_em"),
        adm.rpc("etica48_logins"),
        adm.from("etica48_config").select("valor").eq("chave", "geral").maybeSingle(),
      ]);
      if (al.error) throw al.error;
      return json({ alunos: al.data, estados: es.data || [], logins: lg.data || [], config: cf.data?.valor || {} });
    }

    if (a === "criar") {
      const lista = Array.isArray(body.alunos) ? body.alunos.slice(0, 500) : [];
      const out = [];
      for (const x of lista) {
        const email = mail(x.email), nome = limpa(x.nome);
        if (!emailOk(email)) { out.push({ email, erro: "E-mail inválido" }); continue; }
        let id: string | null = null, nova: string | null = null, existente = false;
        const { data: achou } = await adm.rpc("etica48_user_por_email", { e: email });
        if (achou) { id = achou as string; existente = true; }
        else {
          nova = limpa(x.senha) || senha();
          if (nova.length < 6) { out.push({ email, erro: "Senha com menos de 6 caracteres" }); continue; }
          const { data: cu, error } = await adm.auth.admin.createUser({ email, password: nova, email_confirm: true, user_metadata: { name: nome } });
          if (error || !cu.user) { out.push({ email, erro: error?.message || "Falha ao criar" }); continue; }
          id = cu.user.id;
        }
        const prefs: Record<string, unknown> = {};
        if ([7, 14].includes(Number(x.rota))) prefs.rota = Number(x.rota);
        const { data: ja } = await adm.from("etica48_alunos").select("prefs").eq("user_id", id).maybeSingle();
        const { error: e2 } = await adm.from("etica48_alunos").upsert({
          user_id: id, email, nome: nome || email.split("@")[0], telefone: limpa(x.telefone),
          ativo: true, bonus: !!x.bonus, prefs: { ...(ja?.prefs || {}), ...prefs },
          acesso_enviado_em: nova ? new Date().toISOString() : null,
        });
        if (e2) { out.push({ email, erro: e2.message }); continue; }
        out.push({ email, nome, user_id: id, existente, senha: nova });
      }
      return json({ ok: true, resultado: out });
    }

    const id = limpa(body.user_id);
    if (!id && a !== "config") return json({ error: "Aluno não informado" }, 400);

    if (a === "editar") {
      const up: Record<string, unknown> = {};
      for (const k of ["nome", "telefone"]) if (body[k] !== undefined) up[k] = limpa(body[k]);
      for (const k of ["ativo", "bonus"]) if (body[k] !== undefined) up[k] = !!body[k];
      if (body.email !== undefined) {
        const email = mail(body.email);
        if (!emailOk(email)) return json({ error: "E-mail inválido" }, 400);
        const { error } = await adm.auth.admin.updateUserById(id, { email, email_confirm: true });
        if (error) return json({ error: error.message }, 400);
        up.email = email;
      }
      if (body.rota !== undefined) {
        const { data: ja } = await adm.from("etica48_alunos").select("prefs").eq("user_id", id).maybeSingle();
        up.prefs = { ...(ja?.prefs || {}), rota: Number(body.rota) === 7 ? 7 : 14 };
      }
      const { error } = await adm.from("etica48_alunos").update(up).eq("user_id", id);
      return error ? json({ error: error.message }, 400) : json({ ok: true });
    }

    if (a === "reenviar") {
      const nova = limpa(body.senha) || senha();
      if (nova.length < 6) return json({ error: "Senha com menos de 6 caracteres" }, 400);
      const { error } = await adm.auth.admin.updateUserById(id, { password: nova });
      if (error) return json({ error: error.message }, 400);
      await adm.from("etica48_alunos").update({ acesso_enviado_em: new Date().toISOString(), ativo: true }).eq("user_id", id);
      return json({ ok: true, senha: nova });
    }

    if (a === "remover") {
      if (id === au.user.id) return json({ error: "Você não pode remover a si mesmo." }, 400);
      await adm.from("etica48_estado").delete().eq("user_id", id);
      const { error } = await adm.from("etica48_alunos").delete().eq("user_id", id);
      return error ? json({ error: error.message }, 400) : json({ ok: true });
    }

    if (a === "zerar") {
      const { error } = await adm.from("etica48_estado").delete().eq("user_id", id);
      return error ? json({ error: error.message }, 400) : json({ ok: true });
    }

    if (a === "config") {
      const v = body.valor || {};
      const valor = {
        aviso: limpa(v.aviso).slice(0, 600), video_url: limpa(v.video_url), bonus_checkout: limpa(v.bonus_checkout),
        suporte_whatsapp: limpa(v.suporte_whatsapp).replace(/\D/g, ""), app_url: limpa(v.app_url),
      };
      const { error } = await adm.from("etica48_config").upsert({ chave: "geral", valor, atualizado_em: new Date().toISOString() });
      return error ? json({ error: error.message }, 400) : json({ ok: true, valor });
    }

    return json({ error: "Ação inválida" }, 400);
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Erro interno" }, 500);
  }
});
