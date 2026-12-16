---
name: molde-uptoyou
description: Gera materiais em PDF A4 da escola de inglês It's Up to You, do teacher Anderson Menezes (tinta, índigo, coral, sol e menta; logo do balão "up"): lição gamificada em 6 etapas com XP, capas em 7 estilos e materiais de apoio (flashcards, tarefa, quiz, caça-palavras, plano de aula, passaporte, certificado, caderno). Use quando pedirem lição, apostila, capa, atividade ou material "da escola de inglês", "do Anderson" ou "Up to You".
---

# Molde: It's Up to You · Materiais

Pasta `moldes/uptoyou/` (leia o README: tipos de página e blocos). Cada material é um item do `dados.json`; novo material vai no fim. Gere com `node render.mjs <id>`.

## Lição a partir do material-base
A base são lições escaneadas numa pasta do Drive do usuário (peça o link; leia com `read_file_content`). Elas são de um livro didático de terceiros: aproveite o **tema, o vocabulário e o ponto de gramática**, mas escreva **diálogos, frases de treino, perguntas e exercícios novos** (o repositório é público) e não use os nomes das seções do livro. Só transcreva literalmente se o usuário disser que o material é de autoria dele.

Estrutura de uma lição (9 páginas, 100 XP: 15 por etapa + 25 do desafio):
1. `capa` (qualquer estilo; a da lição 17 é `bolha`).
2. **Word Bank** (índigo): `checkin`, `objetivos` (4), `figuras` (9), `glossario` (até 12), `verbos`.
3. **Speak Out** (coral): `expressoes` (3) + `drill` (16 pares) + `dica`.
4. **Story Time** (menta): `dialogo` autoral (7 falas), `exercicio` de compreensão, `dialogo` com `colunas: 2` e trechos em `[[marca-texto]]`, `troca`.
5. **Chat Time** (coral): `conversa` (12 perguntas), `dica`, `linhas`.
6. **Grammar Lab** (índigo): `gramatica` (2 ou 3 colunas), `fluxo`, `alerta` com `errado`/`certo`, `dica`, `exercicio` rápido.
7. **Practice Zone** (menta): 3 `exercicio` (A passar para o inglês, B completar, C responder dos dois jeitos), 5 XP cada.
8. **Boss Challenge** (tinta, `selo: "★"`): `chefao`, `eucan`, `placar`, `dica`.
9. **Answer key** (`selo: "✓"`): `gabarito` de tudo, inclusive do kit de apoio.

Kit de apoio da lição (outro material, `apoio-licao-NN`): `flashcards` frente e verso (mesmos 9 itens, `verso: true`), `ficha` de tarefa, `ficha` de quiz (`nota: 10`), `cacapalavras`, `plano`.

## Regras
- Inglês nas instruções principais, português em cinza logo abaixo (`pt`, `sub`). Tradução sempre menor e em cinza.
- Sol só em XP, estrelas e marca-texto. Figuras são emojis em quadradinhos coloridos; nada de foto.
- Confira o gabarito item por item e o inglês de cada frase (nível do aluno: só estruturas já vistas até a lição).
- Gere, abra os PNGs e corrija avisos de "conteúdo passa" (baixe `gap`, `alt`, enxugue texto). Página com sobra grande: aumente `gap`/`alt` ou acrescente um bloco.
- Atualize a galeria (seção "Galeria" do `CLAUDE.md`) e mande o PDF ao usuário.

## Estilos de página da lição (`tema`)
A página `licao` aceita `"tema"` (na página ou no material inteiro): `clean` (padrão), `faixa` (cabeçalho colorido), `lateral` (barra lateral com a etapa), `caderno` (papel quadriculado, título à mão), `game` (HUD escuro com level, barra e vidas) e `revista` (número vazado gigante). Para reaproveitar uma página de outro material: `{ "copia": ["<id do material>", <nº da página>], "tema": "game" }`. O material `variacoes-de-pagina` mostra as mesmas duas páginas nos 6 estilos.

## Versão ilustrada (ilustrações 3D e fotos)
O material `licao-17-ilustrada` é o exemplo. As ilustrações ficam em `ilustra/<nome>.webp` (Fluent Emoji 3D, da Microsoft, licença MIT; ver `ilustra/LEIAME.md` para acrescentar outras). Onde um bloco pede imagem, escreva `il:<nome>[,<nome>...][@cor]` (ex.: `il:lobster,fries,soda@coral`): a primeira figura sai maior, sobre um painel na cor indicada. Blocos e capas que aceitam imagem:
- capa `"estilo": "ilustra"` com `"figuras": [até 8 nomes de ilustra/]`;
- bloco `figuras` com `"f": "il:<nome>"` no item, em vez do emoji `e` (cartões de vocabulário);
- bloco `foto` (faixa: `arquivo`, `alt`, `legenda`, `selo`; `"pos": "direita"` joga as figuras para a direita, livrando a legenda);
- bloco `lado` (imagem ao lado de outro bloco: `foto`, `largura`, `legenda`, `inverte`, `bloco`);
- bloco `olhe` (imagens com pergunta e linhas, ou com `frases` prontas: `itens: [{f, q, linhas, frases}]`, `colunas`, `alt`).
Os mesmos campos aceitam foto: salve em `fotos/<nome>.jpg` (só licença livre, nunca foto pessoal; autor e licença em `fotos/creditos.json`), use o nome sem `il:`, a capa `"estilo": "foto"` e o bloco `creditos` na última página (obrigatório nas CC BY).

## Série de lições (`licoes/`) e níveis
As lições da sequência de aulas ficam uma por arquivo em `licoes/licao-NN.json` (um objeto com `id`, `numero`, `titulo`, `legenda`, `rotulo`, `etapas`, `paginas`); o formato e as regras estão em `licoes/LEIAME.md` e o modelo é a `licao-17.json` (10 páginas, ilustrada). Lição nova: crie o arquivo e rode `node render.mjs licao-NN`.
`licoes/niveis.json` divide as lições em níveis (`[{id, nome, sub, cor, de, ate}]` ou `licoes: [1, 2, …]`). A divisão atual (Level 1: 1 a 10, Level 2: 11 a 20, Level 3: 21 a 30) foi confirmada pelo usuário. A partir dela o `render.mjs`:
- põe o nome do nível na capa de cada lição;
- gera um `programa-<id do nível>` (página `programa`: a sequência de aulas com número, título, o que se aprende e figuras);
- copia os PDFs para `saida/_colecao/<NN Nível>/Lesson NN - Título.pdf` (e `00 - Programme.pdf`), prontos para entregar.
Qualquer emoji do material vira ilustração 3D sozinho (o template procura pelo código unicode em `ilustra/` e, se faltar, em `ilustra/todos/`, o conjunto inteiro do `@lobehub/fluent-emoji-3d`, fora do git: recrie com `npm pack @lobehub/fluent-emoji-3d` e extraia `assets/*.webp` ali). Falta a lição 25 (não veio nos escaneados).
