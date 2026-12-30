-- Vereda: devocional do dia e comentários com aprovação. Rodar depois do 001. Só acrescenta; nada do que existe muda de lugar.

create table public.vereda_devocionais (        -- mensagens escritas pela administração; na data marcada entram na frente das que vêm no app
  id uuid primary key default gen_random_uuid(),
  dia date not null unique,
  titulo text not null check (length(titulo) between 1 and 120),
  ref text not null check (ref ~ '^[a-z0-9]{3}-[0-9]{1,3}-[0-9]{1,3}(-[0-9]{1,3})?$'),
  capa text not null check (capa ~ '^[a-z0-9-]{1,40}$'),
  texto text not null check (length(texto) between 1 and 6000),
  pergunta text not null default '' check (length(pergunta) <= 400), oracao text not null default '' check (length(oracao) <= 800),
  ativo boolean not null default true, criado timestamptz not null default now());

create table public.vereda_comentarios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.vereda_perfis(id) on delete cascade,
  nome text not null,                            -- só o primeiro nome, que é o que os outros veem
  dev text not null check (dev ~ '^[a-z0-9-]{1,40}$'),
  texto text not null check (length(texto) between 1 and 1000),
  estado text not null default 'pendente' check (estado in ('pendente','aprovado','recusado')),
  criado timestamptz not null default now(), por text, quando timestamptz);
create index vereda_comentarios_dev on public.vereda_comentarios(dev, estado);
create index vereda_comentarios_estado on public.vereda_comentarios(estado, criado);
create index vereda_comentarios_user on public.vereda_comentarios(user_id, criado);

alter table public.vereda_config add column comentarios_abertos boolean not null default true;

alter table public.vereda_devocionais enable row level security;
alter table public.vereda_comentarios enable row level security;
revoke all on public.vereda_devocionais, public.vereda_comentarios from public, anon, authenticated;
grant select on public.vereda_devocionais to anon, authenticated;
grant select on public.vereda_comentarios to authenticated;
-- quem não tem conta também lê o devocional, mas só o que já chegou a data
create policy vereda_devocionais_publicados on public.vereda_devocionais for select to anon using (ativo and dia <= (now() at time zone 'America/Recife')::date);
create policy vereda_devocionais_ver on public.vereda_devocionais for select to authenticated using ((ativo and dia <= (now() at time zone 'America/Recife')::date) or (select public.vereda_is_admin()));
create policy vereda_comentarios_ver on public.vereda_comentarios for select to authenticated using ((select public.vereda_is_admin())); -- o leitor lê pela função abaixo

-- ---------- o leitor: aprovados de todos e os seus, em qualquer situação
create function public.vereda_comentarios_de(p_dev text) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.vereda_ativo() then raise exception 'sem_permissao'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', id, 'nome', nome, 'texto', texto, 'estado', estado, 'criado', criado, 'meu', user_id = auth.uid()) order by criado)
    from (select * from public.vereda_comentarios where dev = p_dev and (estado = 'aprovado' or user_id = auth.uid()) order by criado desc limit 200) x), '[]');
end $$;

create function public.vereda_comentar(p_dev text, p_texto text) returns uuid language plpgsql security definer set search_path = '' as $$
declare r uuid; t text := trim(coalesce(p_texto,''));
begin
  if not public.vereda_ativo() then raise exception 'sem_permissao'; end if;
  if not (select comentarios_abertos from public.vereda_config where id = 1) then raise exception 'comentarios_fechados'; end if;
  if length(t) < 2 then raise exception 'comentario_vazio'; end if;
  if length(t) > 1000 then raise exception 'comentario_longo'; end if;
  perform pg_advisory_xact_lock(hashtext('vereda_comentar' || auth.uid()::text));
  if (select count(*) from public.vereda_comentarios where user_id = auth.uid() and criado > now() - interval '1 day') >= 10 then raise exception 'muitos_comentarios'; end if;
  insert into public.vereda_comentarios(user_id, nome, dev, texto) select id, left(split_part(trim(nome), ' ', 1), 40), p_dev, t from public.vereda_perfis where id = auth.uid() returning id into r;
  return r;
end $$;

create function public.vereda_apagar_comentario(p_id uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.vereda_ativo() then raise exception 'sem_permissao'; end if;
  delete from public.vereda_comentarios where id = p_id and user_id = auth.uid();
end $$;

-- ---------- a administração
create function public.vereda_adm_comentarios(p_estado text default 'pendente') returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin perform public.vereda_adm_exige();
  return jsonb_build_object('n', (select jsonb_object_agg(e, (select count(*) from public.vereda_comentarios where estado = e)) from unnest(array['pendente','aprovado','recusado']) e),
    'l', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'aluno', c.user_id, 'nome', p.nome, 'dev', c.dev, 'texto', c.texto, 'estado', c.estado, 'criado', c.criado, 'por', c.por) order by c.criado desc)
      from (select * from public.vereda_comentarios where estado = p_estado order by criado desc limit 300) c join public.vereda_perfis p on p.id = c.user_id), '[]'));
end $$;

create function public.vereda_adm_modera(p_ids uuid[], p_estado text) returns int language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); n int;
begin
  if p_estado = 'apagar' then delete from public.vereda_comentarios where id = any(p_ids);
  elsif p_estado in ('aprovado','recusado','pendente') then update public.vereda_comentarios set estado = p_estado, por = q, quando = now() where id = any(p_ids);
  else raise exception 'acao_invalida'; end if;
  get diagnostics n = row_count;
  insert into public.vereda_log(quem, acao, detalhe) values (q, 'comentário: ' || p_estado, n || case when n = 1 then ' comentário' else ' comentários' end); return n;
end $$;

create function public.vereda_adm_devocional(p jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); r uuid := nullif(p->>'id','')::uuid;
begin
  if (p->>'apagar')::boolean then delete from public.vereda_devocionais where id = r;
  else
    if exists (select 1 from public.vereda_devocionais where dia = (p->>'dia')::date and id is distinct from r) then raise exception 'dia_ocupado'; end if;
    if r is null then insert into public.vereda_devocionais(dia, titulo, ref, capa, texto, pergunta, oracao, ativo)
      values ((p->>'dia')::date, trim(p->>'titulo'), p->>'ref', p->>'capa', trim(p->>'texto'), trim(coalesce(p->>'pergunta','')), trim(coalesce(p->>'oracao','')), coalesce((p->>'ativo')::boolean, true)) returning id into r;
    else update public.vereda_devocionais set dia = (p->>'dia')::date, titulo = trim(p->>'titulo'), ref = p->>'ref', capa = p->>'capa', texto = trim(p->>'texto'), pergunta = trim(coalesce(p->>'pergunta','')), oracao = trim(coalesce(p->>'oracao','')), ativo = coalesce((p->>'ativo')::boolean, ativo) where id = r; end if;
  end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when (p->>'apagar')::boolean then 'devocional: apagar' when p->>'id' is null then 'devocional: criar' else 'devocional: mudar' end, coalesce(p->>'titulo','')); return r;
end $$;

create or replace function public.vereda_adm_config(p jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); begin
  update public.vereda_config set cadastro_aberto = coalesce((p->>'cadastro_aberto')::boolean, cadastro_aberto), comentarios_abertos = coalesce((p->>'comentarios_abertos')::boolean, comentarios_abertos), boas_vindas = left(coalesce(p->>'boas_vindas', boas_vindas),300), contato = left(coalesce(p->>'contato', contato),200) where id = 1;
  insert into public.vereda_log(quem, acao) values (q, 'ajustes: mudar'); end $$;

-- funções só para quem tem sessão
do $$ declare f record; begin for f in select p.oid::regprocedure s from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname in ('vereda_comentarios_de','vereda_comentar','vereda_apagar_comentario','vereda_adm_comentarios','vereda_adm_modera','vereda_adm_devocional','vereda_adm_config') loop
  execute format('revoke all on function %s from public, anon', f.s); execute format('grant execute on function %s to authenticated', f.s); end loop; end $$;
