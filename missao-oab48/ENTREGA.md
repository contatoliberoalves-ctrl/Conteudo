# Entrega: colocar a Missão Aprovação no ar

Guia para quem vai publicar o site (pessoa ou outra IA). Site estático, sem build, sem variáveis de ambiente. O banco já está no Supabase.

## O que existe
- `index.html`: página de vendas. Lê preço, vagas e link do checkout do banco (`missao_publico`).
- `app.html` + `js/app.js`: área do aluno (e-mail + código).
- `admin.html` + `js/admin.js`: painel do Líbero (login por link no e-mail, Supabase Auth).
- `js/base.js`: endereço e chave pública do Supabase, XP, patentes, ordem da prova, imagens.
- `vendor/supabase.js`: supabase-js v2 local (sem CDN).
- Supabase: projeto `loqepvclohxogkvvnggs` (https://loqepvclohxogkvvnggs.supabase.co). A chave em `js/base.js` é a publicável (pode ficar no front). Tabelas `missao_*`, bucket público `missao` (bonecos e fotos).

## Passo a passo
1. **Banco**: as migrações 001 a 004 e os dados da 006 (questões oficiais) já foram aplicados no projeto. Rode só a `supabase/005_ajustes.sql` no SQL Editor do Supabase. Ela cria um índice, apaga um aluno de teste e remove uma função temporária usada para carregar as questões. Para conferir, em Table Editor: `missao_alunos` deve ter a coluna `plano` e `missao_progresso` a coluna `respostas`.
2. **Vercel**: New Project → importar o repositório → Root Directory `missao-oab48` → Framework Preset "Other" → sem Build Command, sem Output Directory → Deploy. O `vercel.json` já liga `cleanUrls` e o cache do `vendor/`.
3. **Domínio** (opcional): Vercel → Settings → Domains.
4. **Login do admin**: Supabase → Authentication → URL Configuration:
   - Site URL = endereço final (ex.: `https://missao.seudominio.com.br`).
   - Redirect URLs: acrescente `https://SEU-ENDERECO/admin` e `https://SEU-ENDERECO/admin.html`.
   - Sem isso, o link do e-mail volta para o lugar errado.
5. **Admin**: o e-mail do administrador já está em `missao_admins`. Para outro, insira o e-mail nessa tabela.
6. **Imagens**: os 40 bonecos e as 2 fotos já estão no bucket `missao`. A pasta `img/` não vai para o git (repositório público) e não precisa ir para a Vercel: as páginas buscam no bucket primeiro.

## Conferir depois de publicar (5 minutos)
- [ ] `/` abre com a foto do Líbero apontando e o preço/vagas vindos do banco (Configurações no painel mudam isso).
- [ ] `/admin` → e-mail do admin → link chega → painel abre. Cadastrar um aluno de teste e copiar a mensagem de acesso.
- [ ] `/app` → entrar com o e-mail e o código do aluno de teste. A Missão do dia aparece.
- [ ] Missão do dia → "Começar as questões" abre `#questoes-AAAA-MM-DD-q0`. Marcar letras → "Conferir" → resultado, XP e caderno de erros. Recarregar a página: continua corrigido (veio do banco).
  - As baterias já têm questões oficiais da OAB (FGV) com enunciado, alternativas e gabarito definitivo.
- [ ] Cronograma → "Ajustar meu plano" → trocar tempo, questões e data de um simulado → salvar → recarregar: o plano continua.
- [ ] Simulados → "Baixar" abre a prova oficial da FGV (38º, 42º e 45º Exames) → cronômetro, folha, "Corrigir e gerar relatório" (gabaritos definitivos já cadastrados e liberados).
- [ ] Errar o código 10 vezes seguidas bloqueia aquele e-mail por 15 minutos (proteção contra adivinhar códigos).
- [ ] No fim: apagar o aluno de teste no painel.

## Como funciona (para manutenção)
**Login do aluno**
- Não há conta no Supabase Auth: as funções `security definer` conferem e-mail + código.
- Funções: `missao_painel`, `missao_salvar`, `missao_simulado`, `missao_plano`.
- Acesso errado devolve `{"erro": "acesso_invalido" | "bloqueado"}`, sem lançar exceção, para o registro da tentativa (`missao_tentativas`) não ser desfeito.
- O aviso "Public Can Execute SECURITY DEFINER Function" do Supabase para essas funções é esperado.

**Gravações**
- A tela muda na hora e a gravação vai para uma fila em segundo plano (`enfileirar` em `js/app.js`). Assim, cliques rápidos chegam ao banco na ordem.
- Fechar a página com gravação pendente mostra o aviso do navegador.

**Página de questões**
- Rota: `#questoes-AAAA-MM-DD-qN`.
- O rascunho das letras fica no aparelho (`localStorage`) até o aluno conferir. Depois as respostas vão para `missao_progresso.respostas` (`{"índice": "letra"}`).
- Gabarito `*` = anulada (vale para todos).
- Enunciado e alternativas são opcionais. No painel, campo "Enunciados e alternativas":
  ```
  ## 1
  texto do enunciado
  A) …
  B) …
  C) …
  D) …
  ```
  Sem eles, o aluno lê a questão no PDF do dia e marca só a letra.

**Plano do aluno**
- Guardado em `missao_alunos.plano`: `minutos`, `questoes`, `folgas` (0 = domingo) e `simulados` (`{"2": "2026-12-24"}`).
- Aplicado no navegador (`aplicarPlano`):
  - As primeiras N questões viram o bloco principal e o resto vira extra.
  - O dia escolhido para um simulado troca de lugar com o dia original.
  - Folgas não contam como atraso nem quebram a sequência.

**Modo demonstração**
- Ativa com `?demo` ou quando o Supabase não responde (prévia no claude.ai).
- A data simulada é 16/12. Os dados ficam só no navegador.

**Imagens**
- `src` aponta para o bucket; `data-f` para a cópia local (`img/`, só na prévia).
- O tratador de erro fica inline no `<head>` de cada página: pega também imagens que falham antes do JavaScript carregar.

## O que foi corrigido nesta rodada
| Problema | Correção |
|---|---|
| Em produção, a foto do topo podia não aparecer: ela tentava `img/` (fora do deploy) e o fallback para o bucket só existia depois do módulo carregar. | Bucket primeiro, fallback inline no `<head>`. |
| Cliques rápidos (marcar erros, extras) podiam chegar fora de ordem ao banco e deixar o progresso errado. | Fila de gravações. |
| Cada clique esperava o banco responder para atualizar a tela. | A tela atualiza na hora. |
| Abrir a área do aluno fazia uma chamada extra de "teste de conexão" antes de carregar. | Com acesso salvo, carrega direto. |
| Página aberta de um dia para o outro continuava no dia anterior. | Atualiza o "hoje" ao voltar para a aba. |
| Login por código sem limite de tentativas. | 10 erros em 15 minutos bloqueiam o e-mail por 15 minutos. |
| Faltavam `preconnect` para o Supabase e um índice em `missao_progresso.data`. | Os dois foram incluídos. |
| A caixa de vagas cobria o rosto na nova foto do topo. | A caixa foi para baixo. |
| Questões de exemplo nas baterias. | 356 questões oficiais da OAB (FGV) com gabarito definitivo; simulados com provas oficiais completas. |
| Ordem da prova contava 4 de Tributário e 7 de Processo Civil. | 5 e 6, como nas provas reais. |

## Limites conhecidos
- O texto das fases no cronograma ("2º simulado em 27/12") é fixo: se o aluno mudar a data do simulado, o cartão do dia muda, mas a frase da fase não.
- O rascunho das respostas antes de conferir fica no aparelho: quem troca de celular no meio do bloco perde as letras marcadas e não conferidas.
- A ordem das 80 questões (`ORDEM_OAB`) foi conferida nas provas do 38º ao 47º Exame (Tributário 5, Processo Civil 6). Se o 48º mudar, edite em Configurações.
- As questões de exames de 2023 a 2026 foram mantidas como saíram; uma ou outra pode ter sido afetada por lei nova (ex.: reforma tributária).
- A questão do dia mostra o gabarito para quem conferir: é ferramenta de estudo, não de prova.
