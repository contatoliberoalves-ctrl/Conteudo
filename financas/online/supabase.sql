-- Casa & Cartórios: estrutura do banco no Supabase.
-- Rode tudo de uma vez em SQL Editor → New query. Pode rodar de novo sem estragar nada.

-- Todos os dados do painel ficam numa tabela só: cada linha é um documento (coleção + id + JSON),
-- no mesmo formato que a página já usa (lanc, fixas, contas, metas, config, of_inbox).
create table if not exists public.docs (
  col        text        not null,
  id         text        not null,
  data       jsonb       not null default '{}'::jsonb,
  atualizado timestamptz not null default now(),
  primary key (col, id)
);

-- Quem pode entrar no painel: só os e-mails desta lista.
create table if not exists public.membros (
  email text primary key
);

create or replace function public.eh_membro() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.membros m
    where lower(m.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.eh_membro() from public;
grant execute on function public.eh_membro() to authenticated;

alter table public.docs    enable row level security;
alter table public.membros enable row level security;

drop policy if exists docs_membros on public.docs;
create policy docs_membros on public.docs
  for all to authenticated using (public.eh_membro()) with check (public.eh_membro());

drop policy if exists membros_proprio on public.membros;
create policy membros_proprio on public.membros
  for select to authenticated using (lower(email) = lower(auth.jwt() ->> 'email'));

-- Atualização em tempo real entre o celular e o computador (e entre o casal).
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null; end $$;

-- Anexos (boletos, notas, comprovantes): bucket privado, até 20 MB, fotos e PDF.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('anexos', 'anexos', false, 20971520,
        array['image/png','image/jpeg','image/webp','image/gif','application/pdf'])
on conflict (id) do nothing;

drop policy if exists anexos_ler    on storage.objects;
drop policy if exists anexos_enviar on storage.objects;
drop policy if exists anexos_apagar on storage.objects;
create policy anexos_ler    on storage.objects for select to authenticated using (bucket_id = 'anexos' and public.eh_membro());
create policy anexos_enviar on storage.objects for insert to authenticated with check (bucket_id = 'anexos' and public.eh_membro());
create policy anexos_apagar on storage.objects for delete to authenticated using (bucket_id = 'anexos' and public.eh_membro());
