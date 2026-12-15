-- Gran Dooces · emissão de NFC-e pela Focus NFe, chamada pela plataforma de pedidos.
-- Rode uma vez no projeto Supabase escolhido (SQL Editor ou migração).
-- O token da Focus NUNCA entra aqui nem na página: ele fica no Vault do Supabase
-- (veja o README desta pasta, passo "Guardar o token").

create extension if not exists pg_net;
create schema if not exists gd;

-- Uma linha por nota (ref = referência única enviada à Focus).
create table if not exists gd.nfce (
  ref        text primary key,
  pedido     text not null,
  ambiente   text not null check (ambiente in ('homologacao', 'producao')),
  req_id     bigint,                 -- requisição pg_net ainda sem resposta lida
  payload    jsonb not null,
  status     text not null default 'enviando',
  resposta   jsonb,
  criado     timestamptz not null default now(),
  atualizado timestamptz not null default now()
);
alter table gd.nfce enable row level security;  -- só o dono do projeto acessa (sem políticas públicas)

create or replace function gd.focus_base(amb text) returns text
language sql immutable as $$
  select case when amb = 'producao' then 'https://api.focusnfe.com.br' else 'https://homologacao.focusnfe.com.br' end
$$;

-- Cabeçalhos com o token do Vault (segredo "focus_token_homologacao" ou "focus_token_producao").
create or replace function gd.focus_headers(amb text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare tk text;
begin
  select decrypted_secret into tk from vault.decrypted_secrets where name = 'focus_token_' || amb;
  if tk is null then raise exception 'Token da Focus (%) não está no Vault', amb; end if;
  return jsonb_build_object(
    'Content-Type', 'application/json',
    'Authorization', 'Basic ' || replace(encode(convert_to(tk || ':', 'UTF8'), 'base64'), E'\n', ''));
end $$;
revoke all on function gd.focus_headers(text) from public, anon, authenticated;

-- Envia a nota. A resposta chega em segundos; leia com gd.consultar_nfce(ref).
create or replace function gd.emitir_nfce(p_ref text, p_pedido text, p_amb text, p_payload jsonb) returns jsonb
language plpgsql as $$
declare rid bigint; atual text;
begin
  select status into atual from gd.nfce where ref = p_ref;
  if atual in ('autorizado', 'enviando', 'processando_autorizacao') then
    return gd.consultar_nfce(p_ref);   -- nunca manda a mesma nota duas vezes
  end if;
  rid := net.http_post(
    url := gd.focus_base(p_amb) || '/v2/nfce?ref=' || p_ref,
    body := p_payload,
    headers := gd.focus_headers(p_amb),
    timeout_milliseconds := 30000);
  insert into gd.nfce (ref, pedido, ambiente, req_id, payload, status)
  values (p_ref, p_pedido, p_amb, rid, p_payload, 'enviando')
  on conflict (ref) do update set req_id = rid, payload = p_payload, ambiente = p_amb,
    status = 'enviando', resposta = null, atualizado = now();
  return jsonb_build_object('ref', p_ref, 'status', 'enviando');
end $$;

-- Lê a resposta da Focus (ou pede o status de novo, se já foi lida).
create or replace function gd.consultar_nfce(p_ref text) returns jsonb
language plpgsql as $$
declare n gd.nfce; r record; corpo jsonb;
begin
  select * into n from gd.nfce where ref = p_ref;
  if not found then return jsonb_build_object('ref', p_ref, 'status', 'inexistente'); end if;
  if n.req_id is not null then
    select status_code, content, error_msg, timed_out into r from net._http_response where id = n.req_id;
    if not found then return jsonb_build_object('ref', p_ref, 'status', 'enviando'); end if;
    begin corpo := r.content::jsonb; exception when others then corpo := jsonb_build_object('mensagem', coalesce(r.error_msg, r.content)); end;
    corpo := coalesce(corpo, jsonb_build_object('mensagem', coalesce(r.error_msg, 'sem resposta da Focus')));
    update gd.nfce set req_id = null, resposta = corpo,
      status = coalesce(corpo->>'status', case when r.timed_out then 'erro_comunicacao' else 'erro' end),
      atualizado = now()
    where ref = p_ref returning * into n;
    return n.resposta || jsonb_build_object('ref', p_ref, 'status', n.status, 'http', r.status_code, 'ambiente', n.ambiente);
  end if;
  -- já lida: pergunta de novo à Focus (útil para "processando_autorizacao")
  if n.status in ('processando_autorizacao', 'erro_comunicacao') then
    update gd.nfce set req_id = net.http_get(
      url := gd.focus_base(n.ambiente) || '/v2/nfce/' || p_ref,
      headers := gd.focus_headers(n.ambiente), timeout_milliseconds := 30000), atualizado = now()
    where ref = p_ref;
    return jsonb_build_object('ref', p_ref, 'status', 'enviando');
  end if;
  return coalesce(n.resposta, '{}'::jsonb) || jsonb_build_object('ref', p_ref, 'status', n.status, 'ambiente', n.ambiente);
end $$;
