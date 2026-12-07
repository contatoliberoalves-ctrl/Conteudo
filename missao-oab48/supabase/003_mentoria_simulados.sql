-- Missão Aprovação · v2
-- 1. Mentoria individual marcada pelo administrador (data, hora e link no cadastro do aluno), no lugar dos horários livres.
-- 2. Simulados com gabarito oficial (na ordem da prova da OAB), folha de respostas do aluno e relatório.

alter table public.missao_alunos
  add column if not exists mentoria_em timestamptz,
  add column if not exists mentoria_link text not null default '',
  add column if not exists mentoria_feita boolean not null default false;

alter table public.missao_simulados add column if not exists respostas jsonb not null default '[]';  -- 80 letras ('' = em branco)

-- gabarito de cada simulado: 80 letras A-D (* = anulada, vale para todos). O aluno só recebe o gabarito quando liberado.
create table if not exists public.missao_gabaritos (
  numero int primary key check (numero between 1 and 3),
  link text not null default '',          -- onde baixar o caderno do simulado
  gabarito text not null default '',
  liberado boolean not null default false,
  atualizado_em timestamptz not null default now()
);
alter table public.missao_gabaritos enable row level security;
drop policy if exists missao_gabaritos_adm on public.missao_gabaritos;
create policy missao_gabaritos_adm on public.missao_gabaritos for all to authenticated using (public.missao_is_admin()) with check (public.missao_is_admin());
insert into public.missao_gabaritos(numero) values (1),(2),(3) on conflict do nothing;

-- horários livres saem de cena
drop function if exists public.missao_agendar(text,text,uuid);
drop table if exists public.missao_horarios;

create or replace function public.missao_painel(p_email text, p_codigo text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos; r jsonb;
begin
  a := public.missao_aluno(p_email, p_codigo);
  if a.id is null then raise exception 'acesso_invalido'; end if;
  update public.missao_alunos set ultimo_acesso = now() where id = a.id;
  select jsonb_build_object(
    'aluno', jsonb_build_object('id', a.id, 'nome', a.nome, 'email', a.email, 'prioridades', a.prioridades,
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

drop function if exists public.missao_simulado(text,text,int,int,jsonb);
create or replace function public.missao_simulado(p_email text, p_codigo text, p_numero int, p_acertos int, p_por_materia jsonb, p_respostas jsonb default '[]')
returns void language plpgsql security definer set search_path = public as $$
declare a public.missao_alunos;
begin
  a := public.missao_aluno(p_email, p_codigo);
  if a.id is null then raise exception 'acesso_invalido'; end if;
  insert into public.missao_simulados(aluno_id, numero, acertos, por_materia, respostas)
  values (a.id, p_numero, p_acertos, coalesce(p_por_materia,'{}'), coalesce(p_respostas,'[]'))
  on conflict (aluno_id, numero) do update set acertos = excluded.acertos, por_materia = excluded.por_materia, respostas = excluded.respostas, feito_em = now();
end $$;
revoke all on function public.missao_simulado(text,text,int,int,jsonb,jsonb) from public;
grant execute on function public.missao_simulado(text,text,int,int,jsonb,jsonb) to anon, authenticated;
