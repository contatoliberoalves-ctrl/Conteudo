-- Missão Aprovação · ajustes de entrega
-- índice para a chave estrangeira do progresso (aviso de desempenho do Supabase)
create index if not exists missao_progresso_data_idx on public.missao_progresso (data);
-- limpa o aluno de teste usado na verificação das funções (se ainda existir) e as tentativas de login registradas
delete from public.missao_alunos where email = 'teste.tmp@exemplo.com';
delete from public.missao_tentativas;
