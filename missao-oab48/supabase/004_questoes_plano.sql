-- Missão Aprovação · v3
-- 1. Página de questões: as letras que o aluno marcou em cada bateria (correção automática).
-- 2. Plano do aluno: tempo por dia, questões por dia, dias de folga e data de cada simulado (o aluno ajusta o cronograma).
-- 3. Limite de tentativas no login por código (10 erros em 15 minutos por e-mail bloqueiam por 15 minutos).
--    As funções do aluno deixam de lançar erro quando o acesso não confere: devolvem {"erro": "..."}
--    (um raise desfaria o registro da tentativa).

alter table public.missao_progresso add column if not exists respostas jsonb not null default '{}';  -- {"0":"A","5":"C"} índice da questão -> letra
alter table public.missao_alunos add column if not exists plano jsonb not null default '{}';
-- plano: {"minutos": 120, "questoes": 20, "folgas": [0], "simulados": {"1": "2026-12-21"}}

create table if not exists public.missao_tentativas (
  id bigint generated always as identity primary key,
  email text not null,
  em timestamptz not null default now()
);
create index if not exists missao_tentativas_email_em on public.missao_tentativas (email, em desc);
alter table public.missao_tentativas enable row level security;  -- sem políticas: só as funções security definer mexem

-- confere e-mail + código com limite de tentativas; devolve o aluno, ou id nulo
create or replace function public.missao_auth(p_email text, p_codigo text) returns public.missao_alunos
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos; e text := lower(trim(coalesce(p_email, '')));
begin
  if (select count(*) from public.missao_tentativas where email = e and em > now() - interval '15 minutes') >= 10 then
    return a;
  end if;
  a := public.missao_aluno(p_email, p_codigo);
  if a.id is null then
    insert into public.missao_tentativas(email) values (e);
    delete from public.missao_tentativas where em < now() - interval '1 day';
  end if;
  return a;
end $$;
revoke all on function public.missao_auth(text,text) from public, anon, authenticated;

create or replace function public.missao_auth_erro(p_email text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('erro', case when (select count(*) from public.missao_tentativas
    where email = lower(trim(coalesce(p_email, ''))) and em > now() - interval '15 minutes') >= 10 then 'bloqueado' else 'acesso_invalido' end);
$$;
revoke all on function public.missao_auth_erro(text) from public, anon, authenticated;

create or replace function public.missao_painel(p_email text, p_codigo text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos; r jsonb;
begin
  a := public.missao_auth(p_email, p_codigo);
  if a.id is null then return public.missao_auth_erro(p_email); end if;
  update public.missao_alunos set ultimo_acesso = now() where id = a.id;
  select jsonb_build_object(
    'aluno', jsonb_build_object('id', a.id, 'nome', a.nome, 'email', a.email, 'prioridades', a.prioridades, 'plano', a.plano,
        'mentoria_em', a.mentoria_em, 'mentoria_link', a.mentoria_link, 'mentoria_feita', a.mentoria_feita),
    'config', (select dados from public.missao_config where id = 1),
    'dias', coalesce((select jsonb_agg(to_jsonb(d) order by d.data) from public.missao_dias d where d.publicado), '[]'),
    'progresso', coalesce((select jsonb_agg(to_jsonb(p) - 'aluno_id') from public.missao_progresso p where p.aluno_id = a.id), '[]'),
    'simulados', coalesce((select jsonb_agg(jsonb_build_object('numero', s.numero, 'acertos', s.acertos, 'por_materia', s.por_materia, 'respostas', s.respostas))
        from public.missao_simulados s where s.aluno_id = a.id), '[]'),
    'gabaritos', coalesce((select jsonb_agg(jsonb_build_object('numero', g.numero, 'link', g.link, 'liberado', g.liberado,
        'gabarito', case when g.liberado then g.gabarito else '' end) order by g.numero) from public.missao_gabaritos g), '[]'),
    'ranking', case when coalesce((select (dados->>'ranking')::boolean from public.missao_config where id = 1), false) then
        coalesce((select jsonb_agg(to_jsonb(x) order by x.xp desc) from (
          select split_part(al.nome, ' ', 1) as nome, al.id = a.id as eu,
            (select coalesce(sum((case when p.principal then 100 else 0 end) + least(p.extras,10)*5 + (case when p.artigos_lidos then 30 else 0 end) + (case when p.corrigido then 20 else 0 end)),0) from public.missao_progresso p where p.aluno_id = al.id)
            + (select count(*)*300 from public.missao_simulados s where s.aluno_id = al.id)
            + (case when al.mentoria_feita then 150 else 0 end) as xp
          from public.missao_alunos al where al.ativo) x), '[]')
      else null end
  ) into r;
  return r;
end $$;

drop function if exists public.missao_salvar(text,text,date,jsonb);
create function public.missao_salvar(p_email text, p_codigo text, p_data date, p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos;
begin
  a := public.missao_auth(p_email, p_codigo);
  if a.id is null then return public.missao_auth_erro(p_email); end if;
  insert into public.missao_progresso as m (aluno_id, data, principal, extras, corrigido, artigos_lidos, erros, refeitos, respostas, atualizado_em)
  values (a.id, p_data, coalesce((p->>'principal')::boolean,false), least(greatest(coalesce((p->>'extras')::int,0),0),10),
          coalesce((p->>'corrigido')::boolean,false), coalesce((p->>'artigos_lidos')::boolean,false),
          coalesce(p->'erros','[]'), coalesce(p->'refeitos','[]'),
          case when jsonb_typeof(p->'respostas') = 'object' then p->'respostas' else '{}' end, now())
  on conflict (aluno_id, data) do update set
    principal = excluded.principal, extras = excluded.extras, corrigido = excluded.corrigido, artigos_lidos = excluded.artigos_lidos,
    erros = excluded.erros, refeitos = excluded.refeitos, respostas = excluded.respostas, atualizado_em = now();
  return '{"ok": true}';
end $$;

drop function if exists public.missao_simulado(text,text,int,int,jsonb,jsonb);
create function public.missao_simulado(p_email text, p_codigo text, p_numero int, p_acertos int, p_por_materia jsonb, p_respostas jsonb default '[]')
returns jsonb language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos;
begin
  a := public.missao_auth(p_email, p_codigo);
  if a.id is null then return public.missao_auth_erro(p_email); end if;
  insert into public.missao_simulados(aluno_id, numero, acertos, por_materia, respostas)
  values (a.id, p_numero, least(greatest(p_acertos,0),80), coalesce(p_por_materia,'{}'), coalesce(p_respostas,'[]'))
  on conflict (aluno_id, numero) do update set acertos = excluded.acertos, por_materia = excluded.por_materia, respostas = excluded.respostas, feito_em = now();
  return '{"ok": true}';
end $$;

-- o aluno ajusta o próprio plano (só os campos conhecidos, com limites)
create or replace function public.missao_plano(p_email text, p_codigo text, p_plano jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos; pl jsonb;
begin
  a := public.missao_auth(p_email, p_codigo);
  if a.id is null then return public.missao_auth_erro(p_email); end if;
  pl := jsonb_strip_nulls(jsonb_build_object(
    'minutos', least(greatest(coalesce((p_plano->>'minutos')::int, 120), 30), 600),
    'questoes', least(greatest(coalesce((p_plano->>'questoes')::int, 20), 5), 30),
    'folgas', case when jsonb_typeof(p_plano->'folgas') = 'array' then p_plano->'folgas' else '[]' end,
    'simulados', case when jsonb_typeof(p_plano->'simulados') = 'object' then p_plano->'simulados' else '{}' end));
  update public.missao_alunos set plano = pl where id = a.id;
  return jsonb_build_object('ok', true, 'plano', pl);
end $$;

revoke all on function public.missao_painel(text,text), public.missao_salvar(text,text,date,jsonb),
  public.missao_simulado(text,text,int,int,jsonb,jsonb), public.missao_plano(text,text,jsonb) from public;
grant execute on function public.missao_painel(text,text), public.missao_salvar(text,text,date,jsonb),
  public.missao_simulado(text,text,int,int,jsonb,jsonb), public.missao_plano(text,text,jsonb) to anon, authenticated;
