# Lições da It's Up to You (uma por arquivo)

Cada `licao-NN.json` é um material completo (um objeto, não uma lista), com `"id": "licao-NN"`, `"numero": NN`, `"titulo"`, `"legenda"`, `"rotulo"`, `"etapas"` e `"paginas"`. O `render.mjs` junta estes arquivos ao `dados.json`. **O modelo a seguir é o `licao-17.json`**: mesma estrutura de 10 páginas, mesmos tipos de bloco, mesmos campos.

Gerar e conferir (rode de dentro de `moldes/uptoyou/`):

```bash
CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs licao-NN
python3 folha.py licao-NN 1,2,3,4,5 /caminho/de/saida.jpg 420
```

O `render.mjs` avisa `página N: conteúdo passa X px do rodapé` (corrija baixando `gap`/`alt`, tirando um item ou enxugando texto) e `sem ilustração 3D` (troque o emoji por outro que exista). O `folha.py` monta as páginas lado a lado numa imagem para olhar.

## De onde vem o conteúdo
A base é a lição escaneada (PDF no Drive). Ela é de um livro didático de terceiros e o repositório é público, então:
- **aproveite**: número e título da lição, o vocabulário (palavras e traduções), os verbos, as expressões e o ponto de gramática;
- **escreva de novo**: diálogos, frases de treino, perguntas de conversa e exercícios (com personagens e situações suas); não copie frases inteiras do livro nem use os nomes das seções dele.
O OCR do escaneado vem com erros: corrija o inglês pelo sentido. Use só estruturas que o aluno já viu até aquela lição (o nível sobe com o número).

## Estrutura (10 páginas, 100 XP)
1. `capa` com `"estilo": "ilustra"`, `numero` ("05"), `livro`: "It's Up to You", `titulo` (use `<br>` para quebrar em 2 linhas curtas), `sub` (1 frase em inglês com o que se aprende) e `figuras`: 8 emojis do tema.
2. **Word Bank** (etapa 1, índigo, 15 XP): `checkin`, `objetivos` (4), `figuras` (9 itens `{"f": "il:<emoji>", "en", "pt"}`, `alt` 104), `glossario` (até 12 palavras sem figura).
3. **Speak Out** (etapa 2, coral, 15 XP): `foto` (faixa ilustrada com `legenda` e `selo`, `"pos": "direita"`), `expressoes` (3), `verbos` (até 4, com passado se a lição já usa passado; senão omita o bloco ou use a 3ª pessoa), `drill` (10 pares pergunta/resposta).
4. **Story Time** (etapa 3, menta, 15 XP): `foto` grande (alt 196) + `dialogo` (7 falas) + `exercicio` de compreensão (4 perguntas) + `linhas` ("Your turn").
5. **Role play** (etapa 3, menta, 10 XP; título conforme a situação): `lado` (painel ilustrado + `dialogo` de 6 falas com trechos em `[[marca-texto]]`), `olhe` com 4 colunas e `frases` (as opções em figura), `troca`, `dica`.
6. **Chat Time** (etapa 4, coral, 15 XP): `olhe` (3 cenas com pergunta), `conversa` (12 perguntas), `dica`, `linhas`.
7. **Grammar Lab** (etapa 5, índigo, 15 XP): `gramatica` (2 ou 3 colunas), `olhe` com `frases` (a gramática em figuras; as frases têm de ser verdade para o que aparece), `fluxo`, `alerta` (`errado`/`certo`), `exercicio` rápido.
8. **Practice Zone** (etapa 6, menta, 15 XP): 3 `exercicio` (A, B, C).
9. **Boss Challenge** (tinta, `selo: "★"`; XP como no modelo): `chefao`, `eucan`, `placar`, `dica`.
10. **Answer key** (`selo: "✓"`): `gabarito` de todos os exercícios da lição + `{"tipo": "creditos"}` no fim.

A soma de XP das etapas + Boss tem de bater com o `placar`. Copie do modelo os campos de cada página (`etapa`, `cor`, `rotulo`, `titulo`, `sub`, `xp`, `gap`).

## Figuras
Qualquer emoji vira ilustração 3D sozinho (Fluent Emoji). Em cartões e cenas use `il:` + emoji: `"f": "il:🦞"`, e cenas com várias figuras e cor de fundo: `"il:🦞,🍟,🥤@coral"` (a 1ª sai maior; cores: `lilas`, `coral`, `menta`, `sol`, `indigo`). Use um emoji só por figura (sem variações de tom de pele nem sequências raras). Se o render avisar `sem ilustração 3D`, troque. Palavra abstrata sem emoji bom: ponha no `glossario`, não nas `figuras`.

## Marcação e texto
`**negrito**`, `[[marca-texto]]`, `{{coral}}`, `____` (lacuna). Inglês nas instruções principais; português menor em `pt`/`sub`. Sem travessões no meio da frase. `legenda`: 1 parágrafo em português sobre a lição + linha em branco + até 5 hashtags, sem emojis.

Confira o gabarito item por item e o inglês de cada frase antes de terminar.
