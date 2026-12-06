# Desafio Ética Gabaritada · OAB 48

Nova plataforma do desafio (@eticagabaritadanaoba), em página única: fundo branco, tons vinho e rosa da identidade antiga, Sora + Inter, com animações (esfera do dia, trilha sinuosa, cartões que viram, modo foco com cronômetro).

- Publicada em: https://claude.ai/artifact/Cqx6dzFdZLqqog84DziQMy (arquivos `index.html` + `data.json`).
- Telas: Entrada, Hoje (missões do dia, anel de progresso e trilha), Cronograma, Desafio de leitura (com relatório de incidência), Questões, Dicas rápidas, Mapa mental do dia, Aula bônus, Desempenho (XP, níveis, acertos por assunto, conquistas) e Conteúdo.
- Rotas: 14 dias (27/12/2026 a 09/01/2027) e 7 dias (03/01 a 09/01/2027).
- Progresso salvo no navegador (versão de apresentação). Para produção, ligar ao Supabase da plataforma antiga (`profiles`, `student_progress`, `question_answers`, `reading_progress`, `tip_progress`).

`data.json` (questões, leituras, dicas e ranking) fica fora do git: o repositório é público. Para recriá-lo a partir do zip da plataforma antiga:

    python3 -I extrair_dados.py caminho/para/codigo/index.html
