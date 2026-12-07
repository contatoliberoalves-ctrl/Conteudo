# Missão Aprovação · Com Líbero Filho

Site da mentoria de reta final da 1ª fase (48º Exame da OAB): página de vendas, área do aluno gamificada e painel do administrador.
Site estático (sem build) + Supabase (projeto `loqepvclohxogkvvnggs`, tabelas `missao_*`, bucket `missao`).
Identidade: fundo branco, degradê azul profundo (#040A1C → #1A3F8F), gelo #7FD3FF em detalhes; Archivo + Manrope; símbolo próprio (M de Missão terminando num visto, `simbolo()` em `js/base.js`) com "Com Líbero Filho" abaixo do nome; os 40 bonecos do Líbero.

| Página | Quem usa | O que faz |
|---|---|---|
| `index.html` | público | página de vendas com foto, entregas, cronograma, mentoria, preço (lê preço, vagas e checkout do banco) |
| `app.html` | aluno | entra com e-mail + código. Abas: Missão do dia (lista de tarefas numeradas; "Começar as questões" e cada questão da lista abrem a página de questões, `#questoes-AAAA-MM-DD-qN`, com enunciado, alternativas e correção automática; cada erro leva ao artigo), Cronograma (com "Ajustar meu plano": tempo por dia, questões no bloco principal, dias de folga e data de cada simulado), Simulados (baixar o caderno, cronômetro de 5 h, folha de respostas de 80 questões na ordem da prova, relatório por matéria com onde focar), Mentoria (dia e hora marcados pelo admin), Desempenho (erros, acerto por matéria, artigos que mais erram), Conquistas. Suporte: botão flutuante do WhatsApp |
| `admin.html` | Líbero | visão geral da turma, alunos (cadastro, código, mensagem de acesso, mentoria e 3 prioridades), cronograma (questões, artigos e materiais por dia), simulados (link do caderno, gabarito de 80 letras, liberar), mentorias (dia, hora e link de cada aluno), configurações (oferta, ordem da prova, checklist), envio dos bonecos e fotos |

Sem conexão com o Supabase (ou com `?demo` no endereço), as três páginas funcionam em modo demonstração, com os dados de `dados/cronograma.json` guardados no navegador.

## Jogo
XP: bloco principal 100, correção 20, artigos lidos 30, cada extra 5 (até 10), simulado 300, mentoria 150. Patentes: Calouro, Estagiário (400), Bacharel (1000), Examinando (1800), Aprovado na 1ª fase (2800), Advogado (4000). Sequência de dias cumpridos (dias opcionais não quebram) e 10 conquistas (`js/base.js`). Ranking por XP opcional (Configurações).

## Banco
- `supabase/001_missao.sql`: tabelas, RLS e funções. O aluno não tem conta: tudo dele passa por funções `security definer` que conferem e-mail + código (`missao_painel`, `missao_salvar`, `missao_simulado`). A página de vendas usa `missao_publico` (oferta e vagas).
- `supabase/004_questoes_plano.sql`: respostas das baterias (`missao_progresso.respostas`), plano do aluno (`missao_alunos.plano`, função `missao_plano`) e limite de tentativas no login por código (`missao_tentativas`; acesso errado devolve `{erro}`). `005_ajustes.sql`: índice e limpeza (rodar na entrega).
- `supabase/003_mentoria_simulados.sql`: mentoria no cadastro do aluno (`mentoria_em`, `mentoria_link`, `mentoria_feita`), respostas do simulado e tabela `missao_gabaritos` (o aluno só recebe o gabarito quando liberado). Saem os horários livres.
- Simulados: a ordem das 80 questões fica em Configurações (padrão em `ORDEM_OAB`, `js/base.js`); o relatório é calculado no navegador e grava acertos, acertos por matéria e as respostas.
- Administrador: conta do Supabase Auth com o e-mail em `missao_admins` (entra por link no e-mail).
- `dados/gerar_cronograma.py` gera `dados/cronograma.json` (27 dias, 14/12 a 9/1, prova em 10/1) e `supabase/002_seed.sql`. No painel, "Carregar cronograma padrão" faz o mesmo sem SQL. Os artigos de cada dia são sugestão por matéria: troque pelos dispositivos das questões escolhidas.
- Questões oficiais: as baterias já vêm com 356 questões reais da 1ª fase (FGV), dos Exames 39º, 40º, 41º, 43º, 44º, 46º e 47º, com enunciado, alternativas e gabarito definitivo; anuladas ficam fora. Os simulados são as provas oficiais completas do 38º, 42º e 45º Exames (PDF da FGV + gabarito definitivo, já liberado). Texto em `dados/questoes/`, distribuição por dia em `dados/questoes_oab.py` (`QUOTAS`), extração dos PDFs em `dados/fgv/`. O banco foi preenchido com `supabase/006_questoes_oab.sql` (só preenche dias sem questões). Questões antigas podem ter sido afetadas por mudança de lei: confira as de Tributário (reforma tributária) antes de usar fora do cronograma.
- Questões: no painel, aba Cronograma, uma por linha `exame ; número ; matéria ; gabarito ; dispositivo ; extra`; enunciados e alternativas (opcionais) no campo abaixo, em blocos `## N` + texto + `A) …` a `D) …`. Confira cada questão antiga com a lei atual; prejudicadas ficam fora.

## Imagens (fora do git)
- Bonecos: zip "Libero_Filho_40_Personagens" (versão compacta). Envie os PNGs pelo painel (aba Imagens) com os nomes da lista (`professor_livro.png`, `bem_vindo.png`…); o painel reduz para 720 px e grava `bonecos/<nome>.webp` no bucket.
- Fotos: `python3 recortar_fotos.py <foto1.jpg> <foto2.jpg>` (as duas fotos de terno azul enviadas no chat) gera `img/fotos/hero.webp` e `quadro.webp` (prévia local); no site publicado, envie as duas pela aba Imagens.
- Os 40 bonecos já estão no bucket (`bonecos/<nome>.webp`). As páginas buscam no bucket e, se falhar (prévia sem internet), em `img/…`.

## Publicar
Passo a passo completo, checklist de testes e o que foi corrigido: `ENTREGA.md`.

Vercel: New Project → este repositório → Root Directory `missao-oab48` → Framework "Other", sem build. Adicione o endereço em Supabase → Authentication → URL Configuration → Redirect URLs para o link do painel funcionar.

Testar: `cd missao-oab48 && python3 -m http.server 8766` e abra http://localhost:8766/ (`?demo` para o modo demonstração).
