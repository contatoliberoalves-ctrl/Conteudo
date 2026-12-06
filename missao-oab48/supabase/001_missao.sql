-- Missão Aprovação OAB 48 · Reta Final com Líbero. Tudo com prefixo missao_.
-- Aluno entra com e-mail + código de acesso (sem e-mail de login); tudo do aluno passa por funções security definer.
-- Administrador entra com a conta do Supabase Auth (link por e-mail) e precisa estar em missao_admins.

create table if not exists public.missao_admins (email text primary key);
insert into public.missao_admins(email) values ('contatoliberoalves@gmail.com') on conflict do nothing;

create or replace function public.missao_is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.missao_admins where email = lower(coalesce(auth.jwt()->>'email','')));
$$;

create table if not exists public.missao_config (
  id int primary key default 1 check (id = 1),
  dados jsonb not null default '{}',
  atualizado_em timestamptz not null default now()
);

create table if not exists public.missao_dias (
  data date primary key,
  fase int not null default 1,                 -- 1..4 (períodos do cronograma)
  tipo text not null default 'bateria',        -- bateria | simulado | revisao | opcional | vespera
  titulo text not null default '',
  foco text not null default '',
  materias text[] not null default '{}',
  link text not null default '',               -- onde resolver a bateria/simulado (PDF, caderno)
  questoes jsonb not null default '[]',        -- [{exame, numero, materia, gabarito, dispositivo, extra}]
  artigos jsonb not null default '[]',         -- [{lei, dispositivo, nota}]
  materiais jsonb not null default '[]',       -- [{titulo, link}]
  boneco text not null default '',
  publicado boolean not null default true
);

create table if not exists public.missao_alunos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text not null unique,
  whatsapp text not null default '',
  codigo text not null unique,
  ativo boolean not null default true,
  notas text not null default '',
  prioridades jsonb not null default '[]',     -- as 3 prioridades definidas no encontro
  criado_em timestamptz not null default now(),
  ultimo_acesso timestamptz
);

create table if not exists public.missao_progresso (
  aluno_id uuid not null references public.missao_alunos(id) on delete cascade,
  data date not null references public.missao_dias(data) on delete cascade,
  principal boolean not null default false,
  extras int not null default 0,
  corrigido boolean not null default false,
  artigos_lidos boolean not null default false,
  erros jsonb not null default '[]',           -- índices das questões erradas
  refeitos jsonb not null default '[]',        -- índices já refeitos
  atualizado_em timestamptz not null default now(),
  primary key (aluno_id, data)
);

create table if not exists public.missao_simulados (
  aluno_id uuid not null references public.missao_alunos(id) on delete cascade,
  numero int not null check (numero between 1 and 3),
  acertos int not null check (acertos between 0 and 80),
  por_materia jsonb not null default '{}',
  feito_em timestamptz not null default now(),
  primary key (aluno_id, numero)
);

create table if not exists public.missao_horarios (
  id uuid primary key default gen_random_uuid(),
  inicio timestamptz not null unique,
  minutos int not null default 25,
  aluno_id uuid references public.missao_alunos(id) on delete set null,
  link text not null default '',
  status text not null default 'livre'         -- livre | marcado | feito | faltou
);

alter table public.missao_admins enable row level security;
alter table public.missao_config enable row level security;
alter table public.missao_dias enable row level security;
alter table public.missao_alunos enable row level security;
alter table public.missao_progresso enable row level security;
alter table public.missao_simulados enable row level security;
alter table public.missao_horarios enable row level security;

drop policy if exists missao_admins_adm on public.missao_admins;
create policy missao_admins_adm on public.missao_admins for select to authenticated using (public.missao_is_admin());
do $$ declare t text; begin
  foreach t in array array['missao_config','missao_dias','missao_alunos','missao_progresso','missao_simulados','missao_horarios'] loop
    execute format('drop policy if exists %I on public.%I', t||'_adm', t);
    execute format('create policy %I on public.%I for all to authenticated using (public.missao_is_admin()) with check (public.missao_is_admin())', t||'_adm', t);
  end loop;
end $$;

-- ---------- funções do aluno ----------
create or replace function public.missao_aluno(p_email text, p_codigo text) returns public.missao_alunos
language sql stable security definer set search_path = public as $$
  select * from public.missao_alunos
  where email = lower(trim(p_email)) and upper(codigo) = upper(trim(p_codigo)) and ativo;
$$;
revoke all on function public.missao_aluno(text,text) from public, anon, authenticated;

create or replace function public.missao_painel(p_email text, p_codigo text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos; r jsonb;
begin
  a := public.missao_aluno(p_email, p_codigo);
  if a.id is null then raise exception 'acesso_invalido'; end if;
  update public.missao_alunos set ultimo_acesso = now() where id = a.id;
  select jsonb_build_object(
    'aluno', jsonb_build_object('id', a.id, 'nome', a.nome, 'email', a.email, 'prioridades', a.prioridades),
    'config', (select dados from public.missao_config where id = 1),
    'dias', coalesce((select jsonb_agg(to_jsonb(d) order by d.data) from public.missao_dias d where d.publicado), '[]'),
    'progresso', coalesce((select jsonb_agg(to_jsonb(p) - 'aluno_id') from public.missao_progresso p where p.aluno_id = a.id), '[]'),
    'simulados', coalesce((select jsonb_agg(jsonb_build_object('numero', s.numero, 'acertos', s.acertos, 'por_materia', s.por_materia)) from public.missao_simulados s where s.aluno_id = a.id), '[]'),
    'horarios', coalesce((select jsonb_agg(jsonb_build_object('id', h.id, 'inicio', h.inicio, 'minutos', h.minutos,
        'meu', h.aluno_id = a.id, 'livre', h.aluno_id is null and h.status = 'livre',
        'link', case when h.aluno_id = a.id then h.link else '' end, 'status', case when h.aluno_id = a.id then h.status else '' end) order by h.inicio)
        from public.missao_horarios h), '[]'),
    'ranking', case when coalesce((select (dados->>'ranking')::boolean from public.missao_config where id = 1), false) then
        coalesce((select jsonb_agg(to_jsonb(x) order by x.xp desc) from (
          select split_part(al.nome, ' ', 1) as nome, al.id = a.id as eu,
            (select coalesce(sum((case when p.principal then 100 else 0 end) + least(p.extras,10)*5 + (case when p.artigos_lidos then 30 else 0 end) + (case when p.corrigido then 20 else 0 end)),0) from public.missao_progresso p where p.aluno_id = al.id)
            + (select count(*)*300 from public.missao_simulados s where s.aluno_id = al.id) as xp
          from public.missao_alunos al where al.ativo) x), '[]')
      else null end
  ) into r;
  return r;
end $$;

create or replace function public.missao_salvar(p_email text, p_codigo text, p_data date, p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos;
begin
  a := public.missao_aluno(p_email, p_codigo);
  if a.id is null then raise exception 'acesso_invalido'; end if;
  insert into public.missao_progresso as m (aluno_id, data, principal, extras, corrigido, artigos_lidos, erros, refeitos, atualizado_em)
  values (a.id, p_data, coalesce((p->>'principal')::boolean,false), least(greatest(coalesce((p->>'extras')::int,0),0),10),
          coalesce((p->>'corrigido')::boolean,false), coalesce((p->>'artigos_lidos')::boolean,false),
          coalesce(p->'erros','[]'), coalesce(p->'refeitos','[]'), now())
  on conflict (aluno_id, data) do update set
    principal = excluded.principal, extras = excluded.extras, corrigido = excluded.corrigido,
    artigos_lidos = excluded.artigos_lidos, erros = excluded.erros, refeitos = excluded.refeitos, atualizado_em = now();
end $$;

create or replace function public.missao_simulado(p_email text, p_codigo text, p_numero int, p_acertos int, p_por_materia jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos;
begin
  a := public.missao_aluno(p_email, p_codigo);
  if a.id is null then raise exception 'acesso_invalido'; end if;
  insert into public.missao_simulados(aluno_id, numero, acertos, por_materia) values (a.id, p_numero, p_acertos, coalesce(p_por_materia,'{}'))
  on conflict (aluno_id, numero) do update set acertos = excluded.acertos, por_materia = excluded.por_materia, feito_em = now();
end $$;

create or replace function public.missao_agendar(p_email text, p_codigo text, p_horario uuid) returns void
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos; ok int;
begin
  a := public.missao_aluno(p_email, p_codigo);
  if a.id is null then raise exception 'acesso_invalido'; end if;
  if p_horario is null then
    update public.missao_horarios set aluno_id = null, status = 'livre' where aluno_id = a.id and status = 'marcado';
    return;
  end if;
  update public.missao_horarios set aluno_id = null, status = 'livre' where aluno_id = a.id and status = 'marcado' and id <> p_horario;
  update public.missao_horarios set aluno_id = a.id, status = 'marcado'
   where id = p_horario and aluno_id is null and status = 'livre' and inicio > now();
  get diagnostics ok = row_count;
  if ok = 0 then raise exception 'horario_ocupado'; end if;
end $$;

-- página de vendas: só a oferta e as vagas restantes
create or replace function public.missao_publico() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'oferta', (select dados->'oferta' from public.missao_config where id = 1),
    'prova', (select dados->>'prova' from public.missao_config where id = 1),
    'vagas', (select (dados->'oferta'->>'vagas')::int from public.missao_config where id = 1),
    'matriculados', (select count(*) from public.missao_alunos where ativo)
  );
$$;

revoke all on function public.missao_painel(text,text), public.missao_salvar(text,text,date,jsonb),
  public.missao_simulado(text,text,int,int,jsonb), public.missao_agendar(text,text,uuid), public.missao_publico() from public;
grant execute on function public.missao_painel(text,text), public.missao_salvar(text,text,date,jsonb),
  public.missao_simulado(text,text,int,int,jsonb), public.missao_agendar(text,text,uuid), public.missao_publico() to anon, authenticated;
grant execute on function public.missao_is_admin() to authenticated;

-- imagens (bonecos e fotos): bucket público, só o administrador envia
insert into storage.buckets (id, name, public) values ('missao', 'missao', true) on conflict (id) do nothing;
drop policy if exists missao_storage_adm on storage.objects;
create policy missao_storage_adm on storage.objects for all to authenticated
  using (bucket_id = 'missao' and public.missao_is_admin()) with check (bucket_id = 'missao' and public.missao_is_admin());
