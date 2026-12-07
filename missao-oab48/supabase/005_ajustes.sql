-- Missão Aprovação · ajustes de entrega
-- índice para a chave estrangeira do progresso (aviso de desempenho do Supabase)
create index if not exists missao_progresso_data_idx on public.missao_progresso (data);
-- limpa o aluno de teste usado na verificação das funções (se ainda existir) e as tentativas de login registradas
delete from public.missao_alunos where email = 'teste.tmp@exemplo.com';
delete from public.missao_tentativas;
-- função temporária usada para carregar as questões oficiais (006) pelo REST; já cumpriu o papel
drop function if exists public.tmp_seed_q_7f3k9(jsonb);
