-- Treinos: nível de profundidade, número de atividades e cronômetro por sala; banco de atividades.

alter table public.aovivo_salas add column if not exists nivel int not null default 3;   -- 1 simples · 2 mediana · 3 completa
alter table public.aovivo_salas add column if not exists perguntas uuid[];               -- atividades escolhidas (null = todas da aula)
alter table public.aovivo_salas add column if not exists tempo_fixo int;                 -- segundos por atividade (null = o de cada desafio; 0 = sem limite)

-- Banco de atividades (casos de peças e questões discursivas). Só o professor lê.
create table if not exists public.aovivo_banco (
  id text primary key,
  tipo text not null,                           -- peca | questao
  materia text not null default 'Constitucional',
  titulo text not null default '',
  rotulo text not null default '',              -- peça cabível ou exame (para filtrar)
  dados jsonb not null default '{}',
  criado_em timestamptz not null default now()
);
create index if not exists aovivo_banco_tipo on public.aovivo_banco(tipo, materia);
alter table public.aovivo_banco enable row level security;
drop policy if exists aovivo_banco_adm on public.aovivo_banco;
create policy aovivo_banco_adm on public.aovivo_banco for all to authenticated using (public.aovivo_is_admin()) with check (public.aovivo_is_admin());

create or replace function public.aovivo_controlar(p_sala uuid, p_acao text, p_indice int default null)
returns json language plpgsql security definer set search_path = public as $$
declare s public.aovivo_salas; q public.aovivo_perguntas; secs int;
begin
  if not public.aovivo_is_admin() then raise exception 'sem_permissao'; end if;
  select * into s from public.aovivo_salas where id = p_sala for update;
  if not found then raise exception 'sala_nao_encontrada'; end if;
  if p_acao = 'ir' then
    if s.perguntas is not null then
      select * into q from public.aovivo_perguntas where id = s.perguntas[greatest(p_indice,0) + 1];
    else
      select * into q from public.aovivo_perguntas where aula_id = s.aula_id order by ordem, id offset greatest(p_indice,0) limit 1;
    end if;
    if not found then raise exception 'pergunta_nao_encontrada'; end if;
    update public.aovivo_salas set status = 'ativa', indice = p_indice, pergunta_id = q.id, fase = 'aguardando',
      aberta_em = null, prazo_em = null where id = p_sala;
  elsif p_acao = 'abrir' then
    select * into q from public.aovivo_perguntas where id = s.pergunta_id;
    secs := coalesce(s.tempo_fixo, q.tempo, 0);
    update public.aovivo_salas set fase = 'aberta', aberta_em = now(),
      prazo_em = case when secs > 0 then now() + make_interval(secs => secs) end where id = p_sala;
  elsif p_acao = 'mais_tempo' then   -- p_indice = segundos a somar (negativo tira); padrão 15
    update public.aovivo_salas set prazo_em = greatest(greatest(coalesce(prazo_em, now()), now()) + make_interval(secs => coalesce(p_indice, 15)), now())
    where id = p_sala and fase = 'aberta';
  elsif p_acao = 'tempo' then        -- recomeça o cronômetro com p_indice segundos (0 = sem limite)
    update public.aovivo_salas set fase = 'aberta', aberta_em = coalesce(aberta_em, now()),
      prazo_em = case when coalesce(p_indice, 0) > 0 then now() + make_interval(secs => p_indice) end
    where id = p_sala and fase in ('aberta', 'fechada');
  elsif p_acao = 'fechar' then
    update public.aovivo_salas set fase = 'fechada', prazo_em = least(coalesce(prazo_em, now()), now()) where id = p_sala and fase = 'aberta';
  elsif p_acao in ('revelada','ranking') then
    update public.aovivo_salas set fase = p_acao where id = p_sala;
  elsif p_acao = 'lobby' then
    update public.aovivo_salas set status = 'lobby', indice = -1, pergunta_id = null, fase = 'aguardando', aberta_em = null, prazo_em = null where id = p_sala;
  elsif p_acao = 'encerrar' then
    update public.aovivo_salas set status = 'encerrada', fase = 'ranking', encerrada_em = now() where id = p_sala;
  elsif p_acao = 'reabrir' then
    update public.aovivo_salas set status = 'ativa', encerrada_em = null where id = p_sala;
  else
    raise exception 'acao_invalida';
  end if;
  select * into s from public.aovivo_salas where id = p_sala;
  return row_to_json(s);
end $$;
revoke all on function public.aovivo_controlar(uuid, text, int) from public, anon;
grant execute on function public.aovivo_controlar(uuid, text, int) to authenticated;

create or replace function public.aovivo_estado(p_codigo text, p_token uuid)
returns json language plpgsql stable security definer set search_path = public as $$
declare s public.aovivo_salas; p public.aovivo_participantes; q public.aovivo_perguntas; r public.aovivo_respostas;
  revelado boolean; pos int; tot int; nresp int; top json; res json; secs json;
begin
  select * into s from public.aovivo_salas where codigo = upper(trim(p_codigo));
  if not found then raise exception 'sala_nao_encontrada'; end if;
  select * into p from public.aovivo_participantes where token = p_token and sala_id = s.id;
  if not found then raise exception 'participante_invalido'; end if;
  revelado := s.fase in ('revelada','ranking');
  select count(*) into tot from public.aovivo_participantes where sala_id = s.id;
  select 1 + count(*) into pos from public.aovivo_participantes where sala_id = s.id and pontos > p.pontos;
  if s.pergunta_id is not null then
    select * into q from public.aovivo_perguntas where id = s.pergunta_id;
    select * into r from public.aovivo_respostas where sala_id = s.id and pergunta_id = s.pergunta_id and participante_id = p.id;
    select count(*) into nresp from public.aovivo_respostas where sala_id = s.id and pergunta_id = s.pergunta_id;
  end if;
  if s.fase = 'ranking' or s.status = 'encerrada' then
    select coalesce(json_agg(t), '[]') into top from (
      select nome, pontos, acertos, seccional from public.aovivo_participantes where sala_id = s.id
      order by pontos desc, criado_em limit 10) t;
    select coalesce(json_agg(t), '[]') into secs from (
      select seccional, round(avg(pontos))::int as media, count(*) as n from public.aovivo_participantes
      where sala_id = s.id and seccional is not null group by seccional order by avg(pontos) desc limit 5) t;
  end if;
  if s.status = 'encerrada' then
    select json_build_object('respondidas', count(*), 'certas', count(*) filter (where fracao >= 1),
      'media', coalesce(sum(fracao), 0) / greatest(s.total, 1)) into res
    from public.aovivo_respostas where sala_id = s.id and participante_id = p.id;
  end if;
  return json_build_object(
    'sala', json_build_object('codigo', s.codigo, 'titulo', s.titulo, 'modo', s.modo, 'status', s.status, 'fase', s.fase,
      'indice', s.indice, 'total', s.total, 'nivel', s.nivel, 'permitir_indice', s.permitir_indice, 'vinheta', s.vinheta, 'prazo_em', s.prazo_em, 'aberta_em', s.aberta_em, 'agora', now()),
    'eu', json_build_object('nome', p.nome, 'seccional', p.seccional, 'pontos', p.pontos, 'acertos', p.acertos, 'sequencia', p.sequencia,
      'melhor_sequencia', p.melhor_sequencia, 'posicao', pos, 'participantes', tot),
    'pergunta', case when q.id is null then null else json_build_object('id', q.id, 'tipo', q.tipo, 'titulo', q.titulo,
      'conteudo', q.conteudo, 'tempo', coalesce(s.tempo_fixo, q.tempo), 'pontos', q.pontos,
      'gabarito', case when revelado then q.gabarito else null end) end,
    'minha', case when r.id is null then null else json_build_object('resposta', r.resposta,
      'fracao', case when revelado then r.fracao end, 'pontos', case when revelado then r.pontos end) end,
    'respostas', coalesce(nresp, 0),
    'ranking', top,
    'seccionais', secs,
    'resumo', res);
end $$;
