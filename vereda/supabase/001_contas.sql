-- Vereda: contas, dados do leitor e administração. Tudo com prefixo vereda_, porque o projeto é dividido com outras plataformas.
-- Quem administra entra na tabela vereda_admins (e-mail da conta), por SQL, fora deste arquivo.

create table public.vereda_admins (email text primary key, criado timestamptz not null default now());

create table public.vereda_turmas (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (length(nome) between 1 and 80),
  descricao text not null default '',
  codigo text not null unique check (codigo ~ '^[A-Z0-9]{4,12}$'),
  plano text,                                    -- id de um plano de leitura do app
  inicio date,
  ativa boolean not null default true,
  criado timestamptz not null default now());

create table public.vereda_perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null, email text not null,
  telefone text, cidade text, igreja text,
  turma_id uuid references public.vereda_turmas(id) on delete set null,
  status text not null default 'ativo' check (status in ('ativo','bloqueado')),
  aceite timestamptz not null default now(),
  criado timestamptz not null default now(),
  visto timestamptz not null default now());
create index vereda_perfis_turma on public.vereda_perfis(turma_id);

create table public.vereda_itens (              -- grifos, notas, esboços, leitura: mesmos objetos do app
  user_id uuid not null references public.vereda_perfis(id) on delete cascade,
  id text not null check (length(id) <= 64),
  t text not null check (length(t) <= 4),
  dados jsonb not null,
  upd bigint not null,
  srv timestamptz not null default clock_timestamp(),
  primary key (user_id, id));
create index vereda_itens_srv on public.vereda_itens(user_id, srv);

create table public.vereda_dias (               -- atividade por dia, sem o conteúdo
  user_id uuid not null references public.vereda_perfis(id) on delete cascade,
  dia date not null, leituras int not null default 0, marcas int not null default 0, minutos int not null default 0,
  primary key (user_id, dia));
create index vereda_dias_dia on public.vereda_dias(dia);

create table public.vereda_convites (           -- e-mails liberados quando o cadastro está fechado
  email text primary key, nome text, turma_id uuid references public.vereda_turmas(id) on delete set null,
  criado timestamptz not null default now(), usado timestamptz);

create table public.vereda_avisos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null check (length(titulo) between 1 and 120), texto text not null default '' check (length(texto) <= 2000),
  link text check (link is null or link ~ '^(#|https://)'),
  turma_id uuid references public.vereda_turmas(id) on delete cascade,
  inicio timestamptz not null default now(), fim timestamptz, ativo boolean not null default true,
  criado timestamptz not null default now());
create table public.vereda_avisos_lidos (
  user_id uuid not null references public.vereda_perfis(id) on delete cascade,
  aviso_id uuid not null references public.vereda_avisos(id) on delete cascade,
  quando timestamptz not null default now(), primary key (user_id, aviso_id));

create table public.vereda_internas (           -- anotação do administrador sobre o aluno; o aluno não lê
  user_id uuid primary key references public.vereda_perfis(id) on delete cascade, texto text not null default '', upd timestamptz not null default now());

create table public.vereda_config (
  id int primary key default 1 check (id = 1),
  cadastro_aberto boolean not null default true,
  boas_vindas text not null default 'Escolha uma passagem e comece.', contato text not null default '');
insert into public.vereda_config(id) values (1);

create table public.vereda_log (
  id bigint generated always as identity primary key, quando timestamptz not null default now(),
  quem text not null, acao text not null, alvo text not null default '', detalhe text not null default '');

-- ---------- quem é quem
create function public.vereda_is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.vereda_admins a join auth.users u on lower(u.email) = a.email
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null) $$;
create function public.vereda_ativo() returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.vereda_perfis where id = (select auth.uid()) and status = 'ativo') $$;
create function public.vereda_minha_turma() returns uuid language sql stable security definer set search_path = '' as $$
  select turma_id from public.vereda_perfis where id = (select auth.uid()) $$;

-- ---------- regras por linha: sem política, ninguém passa
alter table public.vereda_admins enable row level security;
alter table public.vereda_turmas enable row level security;
alter table public.vereda_perfis enable row level security;
alter table public.vereda_itens enable row level security;
alter table public.vereda_dias enable row level security;
alter table public.vereda_convites enable row level security;
alter table public.vereda_avisos enable row level security;
alter table public.vereda_avisos_lidos enable row level security;
alter table public.vereda_internas enable row level security;
alter table public.vereda_config enable row level security;
alter table public.vereda_log enable row level security;
revoke all on public.vereda_admins, public.vereda_turmas, public.vereda_perfis, public.vereda_itens, public.vereda_dias, public.vereda_convites, public.vereda_avisos, public.vereda_avisos_lidos, public.vereda_internas, public.vereda_config, public.vereda_log from anon, authenticated;
grant select on public.vereda_turmas, public.vereda_perfis, public.vereda_itens, public.vereda_dias, public.vereda_convites, public.vereda_avisos, public.vereda_avisos_lidos, public.vereda_internas, public.vereda_config, public.vereda_log, public.vereda_admins to authenticated;

create policy vereda_admins_ver on public.vereda_admins for select to authenticated using ((select public.vereda_is_admin()));
create policy vereda_turmas_ver on public.vereda_turmas for select to authenticated using (id = (select public.vereda_minha_turma()) or (select public.vereda_is_admin()));
create policy vereda_perfis_ver on public.vereda_perfis for select to authenticated using (id = (select auth.uid()) or (select public.vereda_is_admin()));
create policy vereda_itens_ver on public.vereda_itens for select to authenticated using (user_id = (select auth.uid()) and (select public.vereda_ativo())); -- nem o administrador lê
create policy vereda_dias_ver on public.vereda_dias for select to authenticated using (user_id = (select auth.uid()) or (select public.vereda_is_admin()));
create policy vereda_convites_ver on public.vereda_convites for select to authenticated using ((select public.vereda_is_admin()));
create policy vereda_avisos_ver on public.vereda_avisos for select to authenticated using ((select public.vereda_is_admin()) or (ativo and inicio <= now() and (fim is null or fim > now()) and (select public.vereda_ativo()) and (turma_id is null or turma_id = (select public.vereda_minha_turma()))));
create policy vereda_avisos_lidos_ver on public.vereda_avisos_lidos for select to authenticated using (user_id = (select auth.uid()) or (select public.vereda_is_admin()));
create policy vereda_internas_ver on public.vereda_internas for select to authenticated using ((select public.vereda_is_admin()));
create policy vereda_config_ver on public.vereda_config for select to authenticated using (true);
create policy vereda_log_ver on public.vereda_log for select to authenticated using ((select public.vereda_is_admin()));

-- ---------- o leitor
-- abre a conta na Vereda (a conta de e-mail e senha pode já existir por outra plataforma do projeto)
create function public.vereda_entrar(p_nome text default null, p_codigo text default null, p_aceite boolean default false) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u auth.users; p public.vereda_perfis; c public.vereda_config; tu uuid; cv public.vereda_convites; adm boolean;
begin
  select * into u from auth.users where id = auth.uid();
  if u.id is null or u.email_confirmed_at is null then raise exception 'sem_sessao'; end if;
  adm := public.vereda_is_admin();
  select * into p from public.vereda_perfis where id = u.id;
  if coalesce(trim(p_codigo),'') <> '' then
    select id into tu from public.vereda_turmas where codigo = upper(trim(p_codigo)) and ativa;
    if tu is null then raise exception 'codigo_invalido'; end if;
  end if;
  if p.id is null then
    select * into c from public.vereda_config where id = 1;
    select * into cv from public.vereda_convites where email = lower(u.email);
    if not (c.cadastro_aberto or adm or tu is not null or cv.email is not null) then raise exception 'cadastro_fechado'; end if;
    if not p_aceite then raise exception 'falta_aceite'; end if;
    insert into public.vereda_perfis(id, nome, email, turma_id) values (u.id,
      left(coalesce(nullif(trim(p_nome),''), cv.nome, split_part(u.email,'@',1)), 80), lower(u.email), coalesce(tu, cv.turma_id)) returning * into p;
    update public.vereda_convites set usado = now() where email = lower(u.email);
  else
    update public.vereda_perfis set visto = now(), email = lower(u.email), turma_id = coalesce(tu, turma_id) where id = u.id returning * into p;
  end if;
  if p.status = 'ativo' then insert into public.vereda_dias(user_id, dia) values (u.id, (now() at time zone 'America/Recife')::date) on conflict do nothing; end if;
  return to_jsonb(p) || jsonb_build_object('admin', adm, 'turma', (select jsonb_build_object('nome', nome, 'plano', plano, 'inicio', inicio) from public.vereda_turmas where id = p.turma_id));
end $$;

create function public.vereda_meu_perfil(p_nome text, p_telefone text, p_cidade text, p_igreja text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.vereda_ativo() then raise exception 'sem_permissao'; end if;
  if length(trim(coalesce(p_nome,''))) < 2 then raise exception 'nome_curto'; end if;
  update public.vereda_perfis set nome = left(trim(p_nome),80), telefone = left(nullif(trim(p_telefone),''),30), cidade = left(nullif(trim(p_cidade),''),80), igreja = left(nullif(trim(p_igreja),''),80) where id = auth.uid();
end $$;

-- grava um lote; fica a versão mais nova de cada item
create function public.vereda_salvar(p_itens jsonb, p_leituras int default 0, p_marcas int default 0, p_minutos int default 0) returns timestamptz
language plpgsql security definer set search_path = '' as $$
declare eu uuid := auth.uid();
begin
  if not public.vereda_ativo() then raise exception 'sem_permissao'; end if;
  if jsonb_typeof(p_itens) <> 'array' or jsonb_array_length(p_itens) > 200 or pg_column_size(p_itens) > 2000000 then raise exception 'lote_grande'; end if;
  if (select count(*) from public.vereda_itens where user_id = eu) > 20000 then raise exception 'limite'; end if;
  insert into public.vereda_itens(user_id, id, t, dados, upd)
    select distinct on (x->>'id') eu, x->>'id', x->>'t', x, least((x->>'upd')::bigint, (extract(epoch from now())*1000)::bigint + 60000) from jsonb_array_elements(p_itens) x
    where x->>'id' is not null and x->>'t' is not null and x->>'upd' ~ '^\d{1,15}$' order by x->>'id', (x->>'upd')::bigint desc
  on conflict (user_id, id) do update set t = excluded.t, dados = excluded.dados, upd = excluded.upd, srv = clock_timestamp() where excluded.upd > public.vereda_itens.upd;
  insert into public.vereda_dias as d (user_id, dia, leituras, marcas, minutos) values (eu, (now() at time zone 'America/Recife')::date, greatest(0, least(p_leituras,50)), greatest(0, least(p_marcas,200)), greatest(0, least(p_minutos,60)))
  on conflict (user_id, dia) do update set leituras = least(d.leituras + excluded.leituras, 1189), marcas = least(d.marcas + excluded.marcas, 5000), minutos = least(d.minutos + excluded.minutos, 1440);
  update public.vereda_perfis set visto = now() where id = eu;
  return clock_timestamp();
end $$;

create function public.vereda_li_aviso(p_id uuid) returns void language sql security definer set search_path = '' as $$
  insert into public.vereda_avisos_lidos(user_id, aviso_id) select (select auth.uid()), p_id where public.vereda_ativo() and exists(select 1 from public.vereda_avisos where id = p_id) on conflict do nothing $$;

-- apaga tudo o que a Vereda guarda da pessoa (a conta de acesso continua, porque pode servir a outra plataforma)
create function public.vereda_apagar_meus_dados() returns void language sql security definer set search_path = '' as $$
  delete from public.vereda_perfis where id = (select auth.uid()) $$;

-- ---------- a administração
create function public.vereda_adm_exige() returns text language plpgsql stable security definer set search_path = '' as $$
begin if not public.vereda_is_admin() then raise exception 'sem_permissao'; end if;
  return (select lower(email) from auth.users where id = auth.uid()); end $$;

create function public.vereda_adm_resumo(p_dias int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare h date := (now() at time zone 'America/Recife')::date; n int := greatest(7, least(p_dias, 365));
begin perform public.vereda_adm_exige();
  return jsonb_build_object(
   'alunos', (select count(*) from public.vereda_perfis), 'bloqueados', (select count(*) from public.vereda_perfis where status <> 'ativo'),
   'novos', (select count(*) from public.vereda_perfis where criado > now() - make_interval(days => n)),
   'novos_antes', (select count(*) from public.vereda_perfis where criado <= now() - make_interval(days => n) and criado > now() - make_interval(days => 2*n)),
   'ativos', (select count(distinct user_id) from public.vereda_dias where dia > h - n), 'ativos_antes', (select count(distinct user_id) from public.vereda_dias where dia <= h - n and dia > h - 2*n),
   'hoje', (select count(*) from public.vereda_dias where dia = h),
   'leituras', (select coalesce(sum(leituras),0) from public.vereda_dias where dia > h - n), 'leituras_antes', (select coalesce(sum(leituras),0) from public.vereda_dias where dia <= h - n and dia > h - 2*n),
   'parados', (select count(*) from public.vereda_perfis where status = 'ativo' and visto < now() - interval '14 days'),
   'sem_leitura', (select count(*) from public.vereda_perfis p where status = 'ativo' and not exists(select 1 from public.vereda_itens i where i.user_id = p.id and i.t = 'l')),
   'tipos', (select coalesce(jsonb_object_agg(t, c), '{}') from (select t, count(*) c from public.vereda_itens where not dados ? 'del' group by t) x),
   'serie', (select jsonb_agg(jsonb_build_object('d', g::date, 'a', coalesce(a,0), 'l', coalesce(l,0), 'n', coalesce(nn,0)) order by g) from generate_series(h - n + 1, h, interval '1 day') g
      left join (select dia, count(*) a, sum(leituras) l from public.vereda_dias where dia > h - n group by dia) q on q.dia = g::date
      left join (select (criado at time zone 'America/Recife')::date d, count(*) nn from public.vereda_perfis group by 1) w on w.d = g::date),
   'livros', (select coalesce(jsonb_agg(jsonb_build_object('l', l, 'p', p, 'c', c) order by c desc), '[]') from (select dados->>'l' l, count(*) p, sum(jsonb_array_length(dados->'caps')) c from public.vereda_itens where t = 'l' and jsonb_typeof(dados->'caps') = 'array' group by 1 order by 3 desc limit 10) x)); end $$;

create function public.vereda_adm_alunos() returns table(id uuid, nome text, email text, telefone text, cidade text, igreja text, turma_id uuid, status text, criado timestamptz, visto timestamptz, caps bigint, livros bigint, grifos bigint, notas bigint, esbocos bigint, dias30 bigint)
language plpgsql stable security definer set search_path = '' as $$
begin perform public.vereda_adm_exige();
  return query select p.id, p.nome, p.email, p.telefone, p.cidade, p.igreja, p.turma_id, p.status, p.criado, p.visto, coalesce(i.caps,0), coalesce(i.livros,0), coalesce(i.grifos,0), coalesce(i.notas,0), coalesce(i.esbocos,0), coalesce(d.n,0)
  from public.vereda_perfis p
  left join (select x.user_id, sum(case when x.t='l' and jsonb_typeof(x.dados->'caps')='array' then jsonb_array_length(x.dados->'caps') else 0 end)::bigint caps, count(*) filter (where x.t='l')::bigint livros, count(*) filter (where x.t='m')::bigint grifos, count(*) filter (where x.t='n')::bigint notas, count(*) filter (where x.t in ('e','g'))::bigint esbocos from public.vereda_itens x where not x.dados ? 'del' group by 1) i on i.user_id = p.id
  left join (select y.user_id, count(*)::bigint n from public.vereda_dias y where y.dia > current_date - 30 group by 1) d on d.user_id = p.id order by p.criado desc; end $$;

create function public.vereda_adm_aluno(p_id uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin perform public.vereda_adm_exige();
  return jsonb_build_object('interna', (select texto from public.vereda_internas where user_id = p_id),
   'dias', (select coalesce(jsonb_agg(jsonb_build_object('d', dia, 'l', leituras, 'm', marcas, 't', minutos) order by dia), '[]') from public.vereda_dias where user_id = p_id and dia > current_date - 120),
   'livros', (select coalesce(jsonb_object_agg(dados->>'l', dados->'caps'), '{}') from public.vereda_itens where user_id = p_id and t = 'l' and dados->>'l' is not null and not dados ? 'del'),
   'planos', (select coalesce(jsonb_agg(jsonb_build_object('id', dados->>'pl', 'ini', dados->>'ini', 'feitos', case when jsonb_typeof(dados->'ok')='array' then jsonb_array_length(dados->'ok') else 0 end)), '[]') from public.vereda_itens where user_id = p_id and t = 'r' and not dados ? 'del')); end $$;

create function public.vereda_adm_muda_alunos(p_ids uuid[], p_acao text, p_valor text default null) returns int language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); n int; nomes text;
begin
  select string_agg(nome, ', ') into nomes from (select nome from public.vereda_perfis where id = any(p_ids) limit 5) x;
  if p_acao = 'bloquear' then update public.vereda_perfis set status = 'bloqueado' where id = any(p_ids) and id <> auth.uid();
  elsif p_acao = 'liberar' then update public.vereda_perfis set status = 'ativo' where id = any(p_ids);
  elsif p_acao = 'turma' then update public.vereda_perfis set turma_id = nullif(p_valor,'')::uuid where id = any(p_ids);
  elsif p_acao = 'interna' then insert into public.vereda_internas(user_id, texto) select p_ids[1], left(coalesce(p_valor,''),4000) on conflict (user_id) do update set texto = excluded.texto, upd = now();
  elsif p_acao = 'apagar' then delete from public.vereda_perfis where id = any(p_ids) and id <> auth.uid();
  else raise exception 'acao_invalida'; end if;
  get diagnostics n = row_count;
  insert into public.vereda_log(quem, acao, alvo, detalhe) values (q, 'aluno: ' || p_acao, coalesce(nomes,''), n || case when n = 1 then ' pessoa' else ' pessoas' end);
  return n; end $$;

create function public.vereda_adm_turma(p jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); r uuid := nullif(p->>'id','')::uuid; cod text := upper(regexp_replace(coalesce(p->>'codigo',''),'[^A-Za-z0-9]','','g'));
begin
  if cod = '' then cod := upper(substr(replace(gen_random_uuid()::text,'-',''),1,6)); end if;
  if (p->>'apagar')::boolean then delete from public.vereda_turmas where id = r;
  elsif r is null then insert into public.vereda_turmas(nome, descricao, codigo, plano, inicio) values (trim(p->>'nome'), coalesce(p->>'descricao',''), cod, nullif(p->>'plano',''), nullif(p->>'inicio','')::date) returning id into r;
  else update public.vereda_turmas set nome = trim(p->>'nome'), descricao = coalesce(p->>'descricao',''), codigo = cod, plano = nullif(p->>'plano',''), inicio = nullif(p->>'inicio','')::date, ativa = coalesce((p->>'ativa')::boolean, true) where id = r; end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when (p->>'apagar')::boolean then 'turma: apagar' when p->>'id' is null then 'turma: criar' else 'turma: mudar' end, coalesce(p->>'nome',''));
  return r; end $$;

create function public.vereda_adm_aviso(p jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); r uuid := nullif(p->>'id','')::uuid;
begin
  if (p->>'apagar')::boolean then delete from public.vereda_avisos where id = r;
  elsif r is null then insert into public.vereda_avisos(titulo, texto, link, turma_id, inicio, fim) values (trim(p->>'titulo'), coalesce(p->>'texto',''), nullif(p->>'link',''), nullif(p->>'turma_id','')::uuid, coalesce(nullif(p->>'inicio','')::timestamptz, now()), nullif(p->>'fim','')::timestamptz) returning id into r;
  else update public.vereda_avisos set titulo = trim(p->>'titulo'), texto = coalesce(p->>'texto',''), link = nullif(p->>'link',''), turma_id = nullif(p->>'turma_id','')::uuid, inicio = coalesce(nullif(p->>'inicio','')::timestamptz, inicio), fim = nullif(p->>'fim','')::timestamptz, ativo = coalesce((p->>'ativo')::boolean, ativo) where id = r; end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when (p->>'apagar')::boolean then 'aviso: apagar' when p->>'id' is null then 'aviso: criar' else 'aviso: mudar' end, coalesce(p->>'titulo',''));
  return r; end $$;

create function public.vereda_adm_convidar(p_lista jsonb, p_turma uuid default null) returns int language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); n int;
begin
  if jsonb_array_length(p_lista) > 2000 then raise exception 'lote_grande'; end if;
  insert into public.vereda_convites(email, nome, turma_id) select distinct on (lower(trim(x->>'email'))) lower(trim(x->>'email')), left(nullif(trim(x->>'nome'),''),80), p_turma from jsonb_array_elements(p_lista) x where x->>'email' ~ '^\s*[^@\s]+@[^@\s]+\.[^@\s]+\s*$'
  on conflict (email) do update set nome = coalesce(excluded.nome, public.vereda_convites.nome), turma_id = coalesce(excluded.turma_id, public.vereda_convites.turma_id);
  get diagnostics n = row_count;
  insert into public.vereda_log(quem, acao, detalhe) values (q, 'convite: incluir', n || ' e-mails'); return n; end $$;
create function public.vereda_adm_desconvidar(p_email text) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); begin delete from public.vereda_convites where email = p_email; insert into public.vereda_log(quem, acao, alvo) values (q, 'convite: tirar', p_email); end $$;

create function public.vereda_adm_config(p jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); begin
  update public.vereda_config set cadastro_aberto = coalesce((p->>'cadastro_aberto')::boolean, cadastro_aberto), boas_vindas = left(coalesce(p->>'boas_vindas', boas_vindas),300), contato = left(coalesce(p->>'contato', contato),200) where id = 1;
  insert into public.vereda_log(quem, acao) values (q, 'ajustes: mudar'); end $$;
create function public.vereda_adm_equipe(p_email text, p_tirar boolean default false) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_exige(); e text := lower(trim(p_email)); begin
  if e !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'email_invalido'; end if;
  if p_tirar then if e = q then raise exception 'voce_mesmo'; end if; delete from public.vereda_admins where email = e; else insert into public.vereda_admins(email) values (e) on conflict do nothing; end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when p_tirar then 'equipe: tirar' else 'equipe: incluir' end, e); end $$;

-- funções só para quem tem sessão
do $$ declare f record; begin for f in select p.oid::regprocedure s from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like 'vereda\_%' loop
  execute format('revoke all on function %s from public, anon', f.s); execute format('grant execute on function %s to authenticated', f.s); end loop; end $$;
