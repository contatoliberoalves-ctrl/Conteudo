-- Vereda: aluno em várias turmas, acesso com prazo, papéis na equipe, capas enviadas, avisos com mais dados e novos ajustes.
-- Rodar depois do 002. Tabelas só ganham colunas; funções que mudaram de parâmetros são trocadas.

-- ---------- colunas novas
alter table public.vereda_perfis add column acesso_ate date;                    -- último dia de acesso; vazio, sem prazo
alter table public.vereda_turmas add column capa text check (capa ~ '^[a-z0-9-]{1,40}$'), add column encontro text not null default '' check (length(encontro) <= 80),
  add column local text not null default '' check (length(local) <= 120), add column link text check (link ~ '^https://' and length(link) <= 300), add column responsavel text not null default '' check (length(responsavel) <= 80);
create table public.vereda_matriculas (                                         -- vereda_perfis.turma_id continua sendo a turma principal
  user_id uuid not null references public.vereda_perfis(id) on delete cascade, turma_id uuid not null references public.vereda_turmas(id) on delete cascade,
  desde timestamptz not null default now(), primary key (user_id, turma_id));
create index vereda_matriculas_turma on public.vereda_matriculas(turma_id);
insert into public.vereda_matriculas(user_id, turma_id) select id, turma_id from public.vereda_perfis where turma_id is not null;

alter table public.vereda_convites add column turmas uuid[] not null default '{}', add column acesso_ate date, add column barrado boolean not null default false; -- barrado: não pode se cadastrar de novo
update public.vereda_convites set turmas = array[turma_id] where turma_id is not null;

alter table public.vereda_avisos add column turmas uuid[] not null default '{}',  -- vazio, todos
  add column tipo text not null default 'recado' check (tipo in ('recado','encontro','leitura','urgente')), add column imagem text check (imagem ~ '^[a-z0-9-]{1,40}$'),
  add column botao text not null default '' check (length(botao) <= 40), add column fixo boolean not null default false, add column evento_em timestamptz, add column local text not null default '' check (length(local) <= 120);
update public.vereda_avisos set turmas = array[turma_id] where turma_id is not null;
alter table public.vereda_avisos_lidos add column fechou timestamptz, add column clicou timestamptz; -- quando = viu pela primeira vez
update public.vereda_avisos_lidos set fechou = quando;

alter table public.vereda_admins add column nome text not null default '' check (length(nome) <= 80), add column papel text not null default 'admin' check (papel in ('admin','conteudo','acompanha')), add column visto timestamptz;

alter table public.vereda_config add column plano_sugerido text check (plano_sugerido ~ '^[a-z0-9]{1,20}$'), add column dias_parado int not null default 14 check (dias_parado between 3 and 120),
  add column comentarios_por_dia int not null default 10 check (comentarios_por_dia between 1 and 50), add column acesso_dias int check (acesso_dias between 1 and 3650),
  add column turma_padrao uuid references public.vereda_turmas(id) on delete set null, add column oculta text[] not null default '{}' check (oculta <@ array['devocional','mapa','historia','palavras','estudos']);

create table public.vereda_capas (id text primary key check (id ~ '^u-[a-z0-9]{6,20}$'), nome text not null default '' check (length(nome) <= 80), criado timestamptz not null default now(), por text);
create table public.vereda_trocas (dev text primary key check (dev ~ '^[a-z0-9-]{1,40}$'), capa text not null check (capa ~ '^[a-z0-9-]{1,40}$')); -- capa trocada nas mensagens que já vêm no app

-- ---------- quem pode o quê: admin faz tudo; conteudo cuida de devocional, comentários, avisos e capas; acompanha vê alunos e turmas
create or replace function public.vereda_is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.vereda_admins a join auth.users u on lower(u.email) = a.email where u.id = (select auth.uid()) and u.email_confirmed_at is not null and a.papel = 'admin') $$;
create function public.vereda_pode(p_area text) returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.vereda_admins a join auth.users u on lower(u.email) = a.email where u.id = (select auth.uid()) and u.email_confirmed_at is not null
    and (a.papel = 'admin' or p_area = 'painel' or (p_area = 'conteudo' and a.papel = 'conteudo') or (p_area = 'pessoas' and a.papel = 'acompanha'))) $$;
create function public.vereda_adm_area(p_area text) returns text language plpgsql stable security definer set search_path = '' as $$
begin if not public.vereda_pode(p_area) then raise exception 'sem_permissao'; end if; return (select lower(email) from auth.users where id = auth.uid()); end $$;
create function public.vereda_hoje() returns date language sql stable set search_path = '' as $$ select (now() at time zone 'America/Recife')::date $$;
create or replace function public.vereda_ativo() returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.vereda_perfis where id = (select auth.uid()) and status = 'ativo' and (acesso_ate is null or acesso_ate >= public.vereda_hoje())) $$;
create function public.vereda_minhas_turmas() returns uuid[] language sql stable security definer set search_path = '' as $$
  select coalesce(array_agg(turma_id), '{}') from public.vereda_matriculas where user_id = (select auth.uid()) $$;
-- a turma principal acompanha as matrículas
create function public.vereda_acerta_turma(p_ids uuid[]) returns void language sql security definer set search_path = '' as $$
  update public.vereda_perfis p set turma_id = (select m.turma_id from public.vereda_matriculas m where m.user_id = p.id order by (m.turma_id = p.turma_id) desc nulls last, m.desde desc limit 1) where p.id = any(p_ids) $$;

alter table public.vereda_matriculas enable row level security;
alter table public.vereda_capas enable row level security;
alter table public.vereda_trocas enable row level security;
revoke all on public.vereda_matriculas, public.vereda_capas, public.vereda_trocas from public, anon, authenticated;
grant select on public.vereda_matriculas, public.vereda_capas, public.vereda_trocas to authenticated;
grant select on public.vereda_trocas to anon;
create policy vereda_matriculas_ver on public.vereda_matriculas for select to authenticated using (user_id = (select auth.uid()) or (select public.vereda_pode('pessoas')));
create policy vereda_capas_ver on public.vereda_capas for select to authenticated using ((select public.vereda_pode('painel')));
create policy vereda_trocas_ver on public.vereda_trocas for select to anon, authenticated using (true);

alter policy vereda_turmas_ver on public.vereda_turmas using (id = any((select public.vereda_minhas_turmas())::uuid[]) or (select public.vereda_pode('painel')));
alter policy vereda_perfis_ver on public.vereda_perfis using (id = (select auth.uid()) or (select public.vereda_pode('pessoas')));
alter policy vereda_dias_ver on public.vereda_dias using (user_id = (select auth.uid()) or (select public.vereda_pode('pessoas')));
alter policy vereda_internas_ver on public.vereda_internas using ((select public.vereda_pode('pessoas')));
alter policy vereda_avisos_ver on public.vereda_avisos using ((select public.vereda_pode('painel')) or (ativo and inicio <= now() and (fim is null or fim > now()) and (select public.vereda_ativo()) and (turmas = '{}' or turmas && (select public.vereda_minhas_turmas())::uuid[])));
alter policy vereda_avisos_lidos_ver on public.vereda_avisos_lidos using (user_id = (select auth.uid()) or (select public.vereda_pode('painel')));
alter policy vereda_devocionais_ver on public.vereda_devocionais using ((ativo and dia <= public.vereda_hoje()) or (select public.vereda_pode('conteudo')));
alter policy vereda_comentarios_ver on public.vereda_comentarios using ((select public.vereda_pode('conteudo')));

-- ---------- imagens das capas: pasta pública para ler, só a equipe de conteúdo grava
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types) values ('vereda-capas', 'vereda-capas', true, 1500000, array['image/webp','image/jpeg']);
create policy vereda_capas_objeto_ver on storage.objects for select to authenticated using (bucket_id = 'vereda-capas' and (select public.vereda_pode('conteudo')));
create policy vereda_capas_objeto_por on storage.objects for insert to authenticated with check (bucket_id = 'vereda-capas' and name ~ '^u-[a-z0-9]{6,20}$' and (select public.vereda_pode('conteudo')));
create policy vereda_capas_objeto_tirar on storage.objects for delete to authenticated using (bucket_id = 'vereda-capas' and (select public.vereda_pode('conteudo')) and not exists (select 1 from public.vereda_capas c where c.id = name));

-- ---------- o leitor
create function public.vereda_publico() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('cadastro_aberto', cadastro_aberto, 'comentarios_abertos', comentarios_abertos, 'boas_vindas', boas_vindas, 'contato', contato, 'plano_sugerido', plano_sugerido, 'oculta', oculta, 'dias_parado', dias_parado) from public.vereda_config where id = 1 $$;

create or replace function public.vereda_entrar(p_nome text default null, p_codigo text default null, p_aceite boolean default false) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare u auth.users; p public.vereda_perfis; c public.vereda_config; tu uuid; cv public.vereda_convites; pap text; h date := public.vereda_hoje(); st text;
begin
  select * into u from auth.users where id = auth.uid();
  if u.id is null or u.email_confirmed_at is null then raise exception 'sem_sessao'; end if;
  select papel into pap from public.vereda_admins where email = lower(u.email);
  select * into p from public.vereda_perfis where id = u.id;
  if coalesce(trim(p_codigo),'') <> '' then
    select id into tu from public.vereda_turmas where codigo = upper(trim(p_codigo)) and ativa;
    if tu is null then raise exception 'codigo_invalido'; end if;
  end if;
  if p.id is null then
    select * into c from public.vereda_config where id = 1;
    select * into cv from public.vereda_convites where email = lower(u.email);
    if cv.barrado and pap is null then raise exception 'cadastro_barrado'; end if;
    if not (c.cadastro_aberto or pap is not null or tu is not null or cv.email is not null) then raise exception 'cadastro_fechado'; end if;
    if not p_aceite then raise exception 'falta_aceite'; end if;
    insert into public.vereda_perfis(id, nome, email, acesso_ate) values (u.id, left(coalesce(nullif(trim(p_nome),''), cv.nome, split_part(u.email,'@',1)), 80), lower(u.email),
      case when pap is not null then null else coalesce(cv.acesso_ate, h + c.acesso_dias) end) returning * into p;
    insert into public.vereda_matriculas(user_id, turma_id) select u.id, t.id from public.vereda_turmas t where t.id = tu or t.id = any(cv.turmas) or (tu is null and coalesce(cv.turmas,'{}') = '{}' and t.id = c.turma_padrao and t.ativa);
    if tu is not null then update public.vereda_perfis set turma_id = tu where id = u.id; end if;
    update public.vereda_convites set usado = now() where email = lower(u.email);
  else
    update public.vereda_perfis set visto = now(), email = lower(u.email) where id = u.id;
    if tu is not null and p.status = 'ativo' and (p.acesso_ate is null or p.acesso_ate >= h) then
      insert into public.vereda_matriculas(user_id, turma_id) values (u.id, tu) on conflict do nothing; update public.vereda_perfis set turma_id = tu where id = u.id; end if;
  end if;
  perform public.vereda_acerta_turma(array[u.id]);
  select * into p from public.vereda_perfis where id = u.id;
  st := case when p.status = 'ativo' and p.acesso_ate < h then 'vencido' else p.status end;
  if pap is not null then update public.vereda_admins set visto = now(), nome = case when nome = '' then p.nome else nome end where email = lower(u.email); end if;
  if st = 'ativo' then insert into public.vereda_dias(user_id, dia) values (u.id, h) on conflict do nothing; end if;
  return to_jsonb(p) || jsonb_build_object('status', st, 'admin', pap is not null, 'papel', pap,
    'turma', (select jsonb_build_object('nome', nome, 'plano', plano, 'inicio', inicio) from public.vereda_turmas where id = p.turma_id),
    'turmas', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'nome', t.nome, 'descricao', t.descricao, 'plano', t.plano, 'inicio', t.inicio, 'capa', t.capa, 'encontro', t.encontro, 'local', t.local, 'link', t.link, 'responsavel', t.responsavel) order by m.desde)
      from public.vereda_matriculas m join public.vereda_turmas t on t.id = m.turma_id where m.user_id = u.id and st = 'ativo'), '[]'));
end $$;

create function public.vereda_sair_da_turma(p_turma uuid) returns void language plpgsql security definer set search_path = '' as $$
begin if not public.vereda_ativo() then raise exception 'sem_permissao'; end if;
  delete from public.vereda_matriculas where user_id = auth.uid() and turma_id = p_turma; perform public.vereda_acerta_turma(array[auth.uid()]); end $$;

-- quem está bloqueado ou vencido pode apagar os dados, mas não volta sozinho com o mesmo e-mail
create or replace function public.vereda_apagar_meus_dados() returns void language plpgsql security definer set search_path = '' as $$
begin
  insert into public.vereda_convites(email, barrado) select email, true from public.vereda_perfis where id = auth.uid() and not public.vereda_ativo() on conflict (email) do update set barrado = true, turmas = '{}', turma_id = null, usado = null;
  delete from public.vereda_perfis where id = auth.uid();
end $$;

drop function public.vereda_li_aviso(uuid);
create function public.vereda_aviso(p_id uuid, p_que text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.vereda_avisos where id = p_id and ativo and inicio <= now() and (turmas = '{}' or turmas && public.vereda_minhas_turmas())) or not public.vereda_ativo() then return; end if;
  insert into public.vereda_avisos_lidos as l (user_id, aviso_id, fechou, clicou) values (auth.uid(), p_id, case when p_que = 'fechou' then now() end, case when p_que = 'clicou' then now() end)
  on conflict (user_id, aviso_id) do update set fechou = coalesce(l.fechou, excluded.fechou), clicou = coalesce(l.clicou, excluded.clicou);
end $$;

create or replace function public.vereda_comentar(p_dev text, p_texto text) returns uuid language plpgsql security definer set search_path = '' as $$
declare r uuid; t text := trim(coalesce(p_texto,'')); c public.vereda_config;
begin
  if not public.vereda_ativo() then raise exception 'sem_permissao'; end if;
  select * into c from public.vereda_config where id = 1;
  if not c.comentarios_abertos then raise exception 'comentarios_fechados'; end if;
  if length(t) < 2 then raise exception 'comentario_vazio'; end if;
  if length(t) > 1000 then raise exception 'comentario_longo'; end if;
  perform pg_advisory_xact_lock(hashtext('vereda_comentar' || auth.uid()::text));
  if (select count(*) from public.vereda_comentarios where user_id = auth.uid() and criado > now() - interval '1 day') >= c.comentarios_por_dia then raise exception 'muitos_comentarios'; end if;
  insert into public.vereda_comentarios(user_id, nome, dev, texto) select id, left(split_part(trim(nome), ' ', 1), 40), p_dev, t from public.vereda_perfis where id = auth.uid() returning id into r;
  return r;
end $$;

-- ---------- a administração: números
create or replace function public.vereda_adm_resumo(p_dias int default 30) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare h date := public.vereda_hoje(); n int := greatest(7, least(p_dias, 365)); par int := (select dias_parado from public.vereda_config where id = 1); gente boolean;
begin perform public.vereda_adm_area('painel'); gente := public.vereda_pode('pessoas');
  return jsonb_build_object(
   'alunos', (select count(*) from public.vereda_perfis), 'bloqueados', (select count(*) from public.vereda_perfis where status <> 'ativo'),
   'vencidos', (select count(*) from public.vereda_perfis where status = 'ativo' and acesso_ate < h), 'vencendo', (select count(*) from public.vereda_perfis where status = 'ativo' and acesso_ate between h and h + 7),
   'novos', (select count(*) from public.vereda_perfis where criado > now() - make_interval(days => n)),
   'novos_antes', (select count(*) from public.vereda_perfis where criado <= now() - make_interval(days => n) and criado > now() - make_interval(days => 2*n)),
   'ativos', (select count(distinct user_id) from public.vereda_dias where dia > h - n), 'ativos_antes', (select count(distinct user_id) from public.vereda_dias where dia <= h - n and dia > h - 2*n),
   'ativos7', (select count(distinct user_id) from public.vereda_dias where dia > h - 7), 'hoje', (select count(*) from public.vereda_dias where dia = h),
   'leituras', (select coalesce(sum(leituras),0) from public.vereda_dias where dia > h - n), 'leituras_antes', (select coalesce(sum(leituras),0) from public.vereda_dias where dia <= h - n and dia > h - 2*n),
   'parados', (select count(*) from public.vereda_perfis where status = 'ativo' and (acesso_ate is null or acesso_ate >= h) and visto < now() - make_interval(days => par)),
   'sem_leitura', (select count(*) from public.vereda_perfis p where status = 'ativo' and not exists(select 1 from public.vereda_itens i where i.user_id = p.id and i.t = 'l' and not i.dados ? 'del')),
   'com_plano', (select count(distinct user_id) from public.vereda_itens where t = 'r' and not dados ? 'del'),
   'sem_turma', (select count(*) from public.vereda_perfis where status = 'ativo' and turma_id is null),
   'comentarios', (select count(*) from public.vereda_comentarios where estado = 'pendente'),
   'devocional', (select count(*) from public.vereda_itens i cross join lateral jsonb_array_elements_text(case when jsonb_typeof(i.dados->'ok') = 'array' then i.dados->'ok' else '[]' end) o where i.t = 'dv' and o ~ '^\d{4}-\d\d-\d\d$' and o > to_char(h - n, 'YYYY-MM-DD')),
   'tipos', (select coalesce(jsonb_object_agg(t, c), '{}') from (select t, count(*) c from public.vereda_itens where not dados ? 'del' group by t) x),
   'serie', (select jsonb_agg(jsonb_build_object('d', g::date, 'a', coalesce(a,0), 'l', coalesce(l,0), 'n', coalesce(nn,0), 'm', coalesce(mi,0)) order by g) from generate_series(h - n + 1, h, interval '1 day') g
      left join (select dia, count(*) a, sum(leituras) l, sum(minutos) mi from public.vereda_dias where dia > h - n group by dia) q on q.dia = g::date
      left join (select (criado at time zone 'America/Recife')::date d, count(*) nn from public.vereda_perfis group by 1) w on w.d = g::date),
   'turmas', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'nome', t.nome, 'n', x.n, 'ativos', x.a, 'caps', x.c) order by x.a::numeric / greatest(x.n,1) desc), '[]') from public.vereda_turmas t cross join lateral (select count(*) n, count(*) filter (where d.k is not null) a, coalesce(sum(d.c),0) c
      from public.vereda_matriculas m left join (select user_id, 1 k, sum(leituras) c from public.vereda_dias where dia > h - n group by 1) d on d.user_id = m.user_id where m.turma_id = t.id) x where t.ativa),
   'novatos', case when gente then (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'nome', nome, 'criado', criado) order by criado desc), '[]') from (select id, nome, criado from public.vereda_perfis order by criado desc limit 6) z) else '[]' end,
   'livros', (select coalesce(jsonb_agg(jsonb_build_object('l', l, 'p', p, 'c', c) order by c desc), '[]') from (select dados->>'l' l, count(*) p, sum(jsonb_array_length(dados->'caps')) c from public.vereda_itens where t = 'l' and jsonb_typeof(dados->'caps') = 'array' group by 1 order by 3 desc limit 10) x)); end $$;

-- ---------- a administração: alunos
drop function public.vereda_adm_alunos();
create function public.vereda_adm_alunos() returns table(id uuid, nome text, email text, telefone text, cidade text, igreja text, turma_id uuid, turmas uuid[], status text, acesso_ate date, criado timestamptz, visto timestamptz, caps bigint, livros bigint, grifos bigint, notas bigint, esbocos bigint, devs bigint, dias30 bigint, min30 bigint)
language plpgsql stable security definer set search_path = '' as $$
begin perform public.vereda_adm_area('pessoas');
  return query select p.id, p.nome, p.email, p.telefone, p.cidade, p.igreja, p.turma_id, coalesce(m.t, '{}'), case when p.status = 'ativo' and p.acesso_ate < public.vereda_hoje() then 'vencido' else p.status end, p.acesso_ate, p.criado, p.visto,
    coalesce(i.caps,0), coalesce(i.livros,0), coalesce(i.grifos,0), coalesce(i.notas,0), coalesce(i.esbocos,0), coalesce(i.devs,0), coalesce(d.n,0), coalesce(d.mi,0)
  from public.vereda_perfis p
  left join (select y.user_id, array_agg(y.turma_id order by y.desde) t from public.vereda_matriculas y group by 1) m on m.user_id = p.id
  left join (select x.user_id, sum(case when x.t='l' and jsonb_typeof(x.dados->'caps')='array' then jsonb_array_length(x.dados->'caps') else 0 end)::bigint caps, count(*) filter (where x.t='l')::bigint livros, count(*) filter (where x.t='m')::bigint grifos, count(*) filter (where x.t='n')::bigint notas, count(*) filter (where x.t in ('e','g'))::bigint esbocos,
     sum(case when x.t='dv' and jsonb_typeof(x.dados->'ok')='array' then jsonb_array_length(x.dados->'ok') else 0 end)::bigint devs from public.vereda_itens x where not x.dados ? 'del' group by 1) i on i.user_id = p.id
  left join (select y.user_id, count(*)::bigint n, sum(y.minutos)::bigint mi from public.vereda_dias y where y.dia > public.vereda_hoje() - 30 group by 1) d on d.user_id = p.id order by p.criado desc; end $$;

create or replace function public.vereda_adm_aluno(p_id uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin perform public.vereda_adm_area('pessoas');
  return jsonb_build_object('interna', (select texto from public.vereda_internas where user_id = p_id),
   'dias', (select coalesce(jsonb_agg(jsonb_build_object('d', dia, 'l', leituras, 'm', marcas, 't', minutos) order by dia), '[]') from public.vereda_dias where user_id = p_id and dia > current_date - 120),
   'livros', (select coalesce(jsonb_object_agg(dados->>'l', dados->'caps'), '{}') from public.vereda_itens where user_id = p_id and t = 'l' and dados->>'l' is not null and not dados ? 'del'),
   'comentarios', (select count(*) from public.vereda_comentarios where user_id = p_id),
   'planos', (select coalesce(jsonb_agg(jsonb_build_object('id', dados->>'pl', 'ini', dados->>'ini', 'feitos', case when jsonb_typeof(dados->'ok')='array' then jsonb_array_length(dados->'ok') else 0 end)), '[]') from public.vereda_itens where user_id = p_id and t = 'r' and not dados ? 'del')); end $$;

create or replace function public.vereda_adm_muda_alunos(p_ids uuid[], p_acao text, p_valor text default null) returns int language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area(case when p_acao = 'interna' then 'pessoas' else 'tudo' end); n int; nomes text; tt uuid[]; ids uuid[];
begin
  select array_agg(id) into ids from public.vereda_perfis where id = any(p_ids) and not (id = auth.uid() and p_acao in ('bloquear','apagar','acesso'));
  n := coalesce(array_length(ids, 1), 0); if n = 0 then return 0; end if;
  select string_agg(nome, ', ') into nomes from (select nome from public.vereda_perfis where id = any(ids) limit 5) x;
  if p_acao in ('turmas','turma_mais','turma_menos') then select coalesce(array_agg(id), '{}') into tt from public.vereda_turmas where id::text = any(string_to_array(coalesce(p_valor,''), ',')); end if;
  if p_acao = 'bloquear' then update public.vereda_perfis set status = 'bloqueado' where id = any(ids);
  elsif p_acao = 'liberar' then update public.vereda_perfis set status = 'ativo', acesso_ate = case when acesso_ate < public.vereda_hoje() then null else acesso_ate end where id = any(ids);
  elsif p_acao = 'acesso' then update public.vereda_perfis set acesso_ate = nullif(p_valor,'')::date where id = any(ids);
  elsif p_acao in ('turmas','turma_menos') then
    delete from public.vereda_matriculas where user_id = any(ids) and case when p_acao = 'turmas' then not turma_id = any(tt) else turma_id = any(tt) end;
    if p_acao = 'turmas' then insert into public.vereda_matriculas(user_id, turma_id) select a, b from unnest(ids) a cross join unnest(tt) b on conflict do nothing; end if;
    perform public.vereda_acerta_turma(ids);
  elsif p_acao = 'turma_mais' then insert into public.vereda_matriculas(user_id, turma_id) select a, b from unnest(ids) a cross join unnest(tt) b on conflict do nothing; perform public.vereda_acerta_turma(ids);
  elsif p_acao = 'interna' then insert into public.vereda_internas(user_id, texto) select ids[1], left(coalesce(p_valor,''),4000) on conflict (user_id) do update set texto = excluded.texto, upd = now();
  elsif p_acao = 'apagar' then
    if p_valor = 'barrar' then insert into public.vereda_convites(email, nome, barrado) select email, nome, true from public.vereda_perfis where id = any(ids) on conflict (email) do update set barrado = true, turmas = '{}', turma_id = null, usado = null;
    else delete from public.vereda_convites where email in (select email from public.vereda_perfis where id = any(ids)); end if;
    delete from public.vereda_perfis where id = any(ids);
  else raise exception 'acao_invalida'; end if;
  insert into public.vereda_log(quem, acao, alvo, detalhe) values (q, 'aluno: ' || p_acao, coalesce(nomes,''), n || case when n = 1 then ' pessoa' else ' pessoas' end ||
    case when p_acao = 'acesso' then case when coalesce(p_valor,'') = '' then ', sem prazo' else ', até ' || to_char(p_valor::date, 'DD/MM/YYYY') end when p_acao in ('turmas','turma_mais','turma_menos') then coalesce(', ' || (select string_agg(nome, ', ') from public.vereda_turmas where id = any(tt)), '') else '' end);
  return n; end $$;

create function public.vereda_adm_cadastro(p_id uuid, p jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('tudo'); begin
  if length(trim(coalesce(p->>'nome',''))) < 2 then raise exception 'nome_curto'; end if;
  update public.vereda_perfis set nome = left(trim(p->>'nome'),80), telefone = left(nullif(trim(p->>'telefone'),''),30), cidade = left(nullif(trim(p->>'cidade'),''),80), igreja = left(nullif(trim(p->>'igreja'),''),80) where id = p_id;
  insert into public.vereda_log(quem, acao, alvo) values (q, 'aluno: cadastro', left(trim(p->>'nome'),80)); end $$;

-- inclui e-mails na lista. Quem já tem conta entra direto nas turmas.
drop function public.vereda_adm_convidar(jsonb, uuid);
create function public.vereda_adm_convidar(p_lista jsonb, p_turmas text default '', p_acesso date default null) returns jsonb language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('tudo'); n int; j int; tt uuid[]; ids uuid[];
begin
  if jsonb_typeof(p_lista) <> 'array' or jsonb_array_length(p_lista) > 2000 then raise exception 'lote_grande'; end if;
  select coalesce(array_agg(id), '{}') into tt from public.vereda_turmas where id::text = any(string_to_array(coalesce(p_turmas,''), ','));
  select array_agg(id) into ids from public.vereda_perfis where email in (select lower(trim(x->>'email')) from jsonb_array_elements(p_lista) x); j := coalesce(array_length(ids,1),0);
  if j > 0 then
    insert into public.vereda_matriculas(user_id, turma_id) select a, b from unnest(ids) a cross join unnest(tt) b on conflict do nothing; perform public.vereda_acerta_turma(ids);
    if p_acesso is not null then update public.vereda_perfis set acesso_ate = p_acesso where id = any(ids) and id <> auth.uid(); end if;
  end if;
  insert into public.vereda_convites(email, nome, turmas, acesso_ate) select distinct on (lower(trim(x->>'email'))) lower(trim(x->>'email')), left(nullif(trim(x->>'nome'),''),80), tt, p_acesso from jsonb_array_elements(p_lista) x
    where x->>'email' ~ '^\s*[^@\s]+@[^@\s]+\.[^@\s]+\s*$' and not exists (select 1 from public.vereda_perfis f where f.email = lower(trim(x->>'email')))
  on conflict (email) do update set nome = coalesce(excluded.nome, public.vereda_convites.nome), turmas = case when excluded.turmas = '{}' then public.vereda_convites.turmas else excluded.turmas end, acesso_ate = excluded.acesso_ate, barrado = false, usado = null;
  get diagnostics n = row_count;
  insert into public.vereda_log(quem, acao, detalhe) values (q, 'convite: incluir', n || case when n = 1 then ' e-mail' else ' e-mails' end || case when j > 0 then ', ' || j || ' já com conta' else '' end); return jsonb_build_object('novos', n, 'ja', j); end $$;

-- ---------- a administração: turmas
create or replace function public.vereda_adm_turma(p jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('tudo'); r uuid := nullif(p->>'id','')::uuid; cod text := upper(regexp_replace(coalesce(p->>'codigo',''),'[^A-Za-z0-9]','','g')); ids uuid[];
begin
  if (p->>'apagar')::boolean then
    select array_agg(user_id) into ids from public.vereda_matriculas where turma_id = r;
    delete from public.vereda_avisos where turmas = array[r]; update public.vereda_avisos set turmas = array_remove(turmas, r), turma_id = null where r = any(turmas);
    update public.vereda_convites set turmas = array_remove(turmas, r) where r = any(turmas);
    delete from public.vereda_turmas where id = r; if ids is not null then perform public.vereda_acerta_turma(ids); end if;
  else
    if cod = '' then cod := upper(substr(replace(gen_random_uuid()::text,'-',''),1,6)); end if;
    if exists (select 1 from public.vereda_turmas where codigo = cod and id is distinct from r) then raise exception 'codigo_repetido'; end if;
    if r is null then insert into public.vereda_turmas(nome, codigo) values (trim(p->>'nome'), cod) returning id into r; end if;
    update public.vereda_turmas set nome = trim(p->>'nome'), descricao = left(coalesce(p->>'descricao',''),300), codigo = cod, plano = nullif(p->>'plano',''), inicio = nullif(p->>'inicio','')::date, ativa = coalesce((p->>'ativa')::boolean, true),
      capa = nullif(p->>'capa',''), encontro = trim(coalesce(p->>'encontro','')), local = trim(coalesce(p->>'local','')), link = nullif(trim(p->>'link'),''), responsavel = trim(coalesce(p->>'responsavel','')) where id = r;
  end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when (p->>'apagar')::boolean then 'turma: apagar' when nullif(p->>'id','') is null then 'turma: criar' else 'turma: mudar' end, coalesce(p->>'nome',''));
  return r; end $$;

create function public.vereda_adm_turma_ver(p_id uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare h date := public.vereda_hoje(); pl text := (select plano from public.vereda_turmas where id = p_id);
begin perform public.vereda_adm_area('pessoas');
  return jsonb_build_object(
   'serie', (select jsonb_agg(jsonb_build_object('d', g::date, 'a', coalesce(a,0), 'l', coalesce(l,0)) order by g) from generate_series(h - 29, h, interval '1 day') g
     left join (select d.dia, count(*) a, sum(d.leituras) l from public.vereda_dias d join public.vereda_matriculas m on m.user_id = d.user_id and m.turma_id = p_id where d.dia > h - 30 group by 1) q on q.dia = g::date),
   'livros', (select coalesce(jsonb_agg(jsonb_build_object('l', l, 'c', c) order by c desc), '[]') from (select i.dados->>'l' l, sum(jsonb_array_length(i.dados->'caps')) c from public.vereda_itens i join public.vereda_matriculas m on m.user_id = i.user_id and m.turma_id = p_id where i.t = 'l' and jsonb_typeof(i.dados->'caps') = 'array' group by 1 order by 2 desc limit 6) x),
   'planos', (select coalesce(jsonb_object_agg(i.user_id, case when jsonb_typeof(i.dados->'ok')='array' then jsonb_array_length(i.dados->'ok') else 0 end), '{}') from public.vereda_itens i join public.vereda_matriculas m on m.user_id = i.user_id and m.turma_id = p_id where i.t = 'r' and i.id = 'pl-' || pl and not i.dados ? 'del')); end $$;

-- ---------- a administração: avisos
create or replace function public.vereda_adm_aviso(p jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('conteudo'); r uuid := nullif(p->>'id','')::uuid; tt uuid[]; novo boolean := nullif(p->>'id','') is null;
begin
  if (p->>'apagar')::boolean then delete from public.vereda_avisos where id = r;
  else
    select coalesce(array_agg(id), '{}') into tt from public.vereda_turmas where id::text in (select jsonb_array_elements_text(coalesce(p->'turmas','[]')));
    if tt = '{}' and jsonb_array_length(coalesce(p->'turmas','[]')) > 0 then raise exception 'turma_sumiu'; end if; -- nunca vira aviso para todos sem querer
    if novo then insert into public.vereda_avisos(titulo) values (trim(p->>'titulo')) returning id into r; end if;
    update public.vereda_avisos set titulo = trim(p->>'titulo'), texto = coalesce(p->>'texto',''), link = nullif(trim(p->>'link'),''), turma_id = null, turmas = tt, tipo = coalesce(nullif(p->>'tipo',''),'recado'), imagem = nullif(p->>'imagem',''), botao = trim(coalesce(p->>'botao','')),
      fixo = coalesce((p->>'fixo')::boolean, false), evento_em = nullif(p->>'evento_em','')::timestamptz, local = trim(coalesce(p->>'local','')), inicio = coalesce(nullif(p->>'inicio','')::timestamptz, inicio), fim = nullif(p->>'fim','')::timestamptz, ativo = coalesce((p->>'ativo')::boolean, true) where id = r;
  end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when (p->>'apagar')::boolean then 'aviso: apagar' when novo then 'aviso: criar' else 'aviso: mudar' end, coalesce(p->>'titulo',''));
  return r; end $$;
create function public.vereda_adm_avisos() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin perform public.vereda_adm_area('conteudo');
  return coalesce((select jsonb_agg(to_jsonb(a) || jsonb_build_object('viram', l.v, 'fecharam', l.f, 'clicaram', l.c, 'alvo', (select count(*) from public.vereda_perfis p where p.status = 'ativo' and (a.turmas = '{}' or exists (select 1 from public.vereda_matriculas m where m.user_id = p.id and m.turma_id = any(a.turmas))))) order by a.criado desc)
    from (select * from public.vereda_avisos order by criado desc limit 200) a cross join lateral (select count(*) v, count(fechou) f, count(clicou) c from public.vereda_avisos_lidos where aviso_id = a.id) l), '[]'); end $$;
create function public.vereda_adm_aviso_quem(p_id uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin perform public.vereda_adm_area('pessoas');
  return coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'nome', p.nome, 'viu', l.quando, 'fechou', l.fechou, 'clicou', l.clicou) order by l.quando desc nulls last, p.nome) from public.vereda_avisos a join public.vereda_perfis p on p.status = 'ativo' and (a.turmas = '{}' or exists (select 1 from public.vereda_matriculas m where m.user_id = p.id and m.turma_id = any(a.turmas)))
    left join public.vereda_avisos_lidos l on l.aviso_id = a.id and l.user_id = p.id where a.id = p_id), '[]'); end $$;

-- ---------- a administração: devocional, capas e comentários
create or replace function public.vereda_adm_devocional(p jsonb) returns uuid language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('conteudo'); r uuid := nullif(p->>'id','')::uuid; novo boolean := nullif(p->>'id','') is null;
begin
  if (p->>'apagar')::boolean then delete from public.vereda_devocionais where id = r;
  else
    if exists (select 1 from public.vereda_devocionais where dia = (p->>'dia')::date and id is distinct from r) then raise exception 'dia_ocupado'; end if;
    if p->>'capa' like 'u-%' and not exists (select 1 from public.vereda_capas where id = p->>'capa') then raise exception 'capa_sumiu'; end if;
    if r is null then insert into public.vereda_devocionais(dia, titulo, ref, capa, texto, pergunta, oracao, ativo)
      values ((p->>'dia')::date, trim(p->>'titulo'), p->>'ref', p->>'capa', trim(p->>'texto'), trim(coalesce(p->>'pergunta','')), trim(coalesce(p->>'oracao','')), coalesce((p->>'ativo')::boolean, true)) returning id into r;
    else update public.vereda_devocionais set dia = (p->>'dia')::date, titulo = trim(p->>'titulo'), ref = p->>'ref', capa = p->>'capa', texto = trim(p->>'texto'), pergunta = trim(coalesce(p->>'pergunta','')), oracao = trim(coalesce(p->>'oracao','')), ativo = coalesce((p->>'ativo')::boolean, ativo) where id = r; end if;
  end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when (p->>'apagar')::boolean then 'devocional: apagar' when novo then 'devocional: criar' else 'devocional: mudar' end, coalesce(p->>'titulo','')); return r;
end $$;
create function public.vereda_adm_capa(p_id text, p_nome text default '', p_apagar boolean default false) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('conteudo'); begin
  if p_apagar then
    if exists (select 1 from public.vereda_devocionais where capa = p_id) or exists (select 1 from public.vereda_trocas where capa = p_id) or exists (select 1 from public.vereda_turmas where capa = p_id) or exists (select 1 from public.vereda_avisos where imagem = p_id) then raise exception 'capa_em_uso'; end if;
    delete from public.vereda_capas where id = p_id;
  else
    if not exists (select 1 from storage.objects where bucket_id = 'vereda-capas' and name = p_id) then raise exception 'capa_sumiu'; end if;
    insert into public.vereda_capas(id, nome, por) values (p_id, left(coalesce(p_nome,''),80), q) on conflict (id) do update set nome = excluded.nome;
  end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when p_apagar then 'capa: apagar' else 'capa: incluir' end, coalesce(p_nome,'')); end $$;
create function public.vereda_adm_troca_capa(p_dev text, p_capa text default null) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('conteudo'); begin
  if p_capa like 'u-%' and not exists (select 1 from public.vereda_capas where id = p_capa) then raise exception 'capa_sumiu'; end if;
  if nullif(p_capa,'') is null then delete from public.vereda_trocas where dev = p_dev; else insert into public.vereda_trocas(dev, capa) values (p_dev, p_capa) on conflict (dev) do update set capa = excluded.capa; end if;
  insert into public.vereda_log(quem, acao, alvo) values (q, case when nullif(p_capa,'') is null then 'capa: voltar' else 'capa: trocar' end, p_dev); end $$;

create or replace function public.vereda_adm_comentarios(p_estado text default 'pendente') returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin perform public.vereda_adm_area('conteudo');
  return jsonb_build_object('n', (select jsonb_object_agg(e, (select count(*) from public.vereda_comentarios where estado = e)) from unnest(array['pendente','aprovado','recusado']) e),
    'top', coalesce((select jsonb_agg(jsonb_build_object('dev', dev, 'n', c) order by c desc) from (select dev, count(*) c from public.vereda_comentarios where estado = 'aprovado' group by dev order by 2 desc limit 5) z), '[]'),
    'l', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'aluno', c.user_id, 'nome', p.nome, 'dev', c.dev, 'texto', c.texto, 'estado', c.estado, 'criado', c.criado, 'por', c.por, 'quando', c.quando) order by c.criado desc)
      from (select * from public.vereda_comentarios where estado = p_estado order by criado desc limit 300) c join public.vereda_perfis p on p.id = c.user_id), '[]'));
end $$;
create or replace function public.vereda_adm_modera(p_ids uuid[], p_estado text) returns int language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('conteudo'); n int;
begin
  if p_estado = 'apagar' then delete from public.vereda_comentarios where id = any(p_ids);
  elsif p_estado in ('aprovado','recusado','pendente') then update public.vereda_comentarios set estado = p_estado, por = q, quando = now() where id = any(p_ids);
  else raise exception 'acao_invalida'; end if;
  get diagnostics n = row_count;
  insert into public.vereda_log(quem, acao, detalhe) values (q, 'comentário: ' || p_estado, n || case when n = 1 then ' comentário' else ' comentários' end); return n;
end $$;

-- ---------- a administração: ajustes e equipe
create or replace function public.vereda_adm_config(p jsonb) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('tudo'); begin
  update public.vereda_config set cadastro_aberto = coalesce((p->>'cadastro_aberto')::boolean, cadastro_aberto), comentarios_abertos = coalesce((p->>'comentarios_abertos')::boolean, comentarios_abertos),
    boas_vindas = left(coalesce(p->>'boas_vindas', boas_vindas),300), contato = left(coalesce(p->>'contato', contato),200),
    plano_sugerido = case when p ? 'plano_sugerido' then nullif(p->>'plano_sugerido','') else plano_sugerido end, dias_parado = coalesce((p->>'dias_parado')::int, dias_parado), comentarios_por_dia = coalesce((p->>'comentarios_por_dia')::int, comentarios_por_dia),
    acesso_dias = case when p ? 'acesso_dias' then nullif(p->>'acesso_dias','')::int else acesso_dias end, turma_padrao = case when p ? 'turma_padrao' then nullif(p->>'turma_padrao','')::uuid else turma_padrao end,
    oculta = case when p ? 'oculta' then coalesce((select array_agg(x) from jsonb_array_elements_text(p->'oculta') x), '{}') else oculta end where id = 1;
  insert into public.vereda_log(quem, acao) values (q, 'ajustes: mudar'); end $$;

drop function public.vereda_adm_equipe(text, boolean);
create function public.vereda_adm_equipe(p_email text, p_papel text default 'admin', p_nome text default '', p_tirar boolean default false) returns void language plpgsql security definer set search_path = '' as $$
declare q text := public.vereda_adm_area('tudo'); e text := lower(trim(p_email)); tinha boolean; begin
  if e !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'email_invalido'; end if;
  if e = q and (p_tirar or p_papel <> 'admin') then raise exception 'voce_mesmo'; end if;
  tinha := exists (select 1 from public.vereda_admins where email = e);
  if p_tirar then delete from public.vereda_admins where email = e;
  else insert into public.vereda_admins(email, papel, nome) values (e, p_papel, left(trim(coalesce(p_nome,'')),80)) on conflict (email) do update set papel = excluded.papel, nome = excluded.nome; end if;
  insert into public.vereda_log(quem, acao, alvo, detalhe) values (q, case when p_tirar then 'equipe: tirar' when tinha then 'equipe: mudar' else 'equipe: incluir' end, e, case when p_tirar then '' else p_papel end); end $$;

-- ---------- quem chama o quê
do $$ declare f record; begin for f in select p.oid::regprocedure s, p.proname nm from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like 'vereda\_%' loop
  execute format('revoke all on function %s from public, anon, authenticated', f.s);
  if f.nm <> 'vereda_acerta_turma' then execute format('grant execute on function %s to authenticated', f.s); end if;
  if f.nm in ('vereda_publico','vereda_hoje') then execute format('grant execute on function %s to anon', f.s); end if; end loop; end $$;
