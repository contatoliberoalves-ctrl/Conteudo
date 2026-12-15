# It's Up to You · Materiais (PDF A4)

Escola de inglês do teacher Anderson Menezes. Identidade em `identidade.mjs`: tinta `#17133A`, índigo `#4F3FF0`, coral `#FF5C4D`, sol `#FFC531` (só XP, estrelas e marca-texto), menta `#12B48B`, papel `#FBF9F4`; Outfit (títulos), DM Sans (texto), Caveat (anotações à mão); logo = balão de fala com "up" e a seta subindo + "to you".

Gerar: `node render.mjs [id ...]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs`). Lê `dados.json` e grava `saida/<id>/<id>.pdf`, `1.png … N.png` e `painel.png`. Avisa quando o conteúdo de uma página passa do rodapé.

Cada material do `dados.json`: `id`, `titulo`, `legenda`, `rotulo` (canto do cabeçalho, ex.: "Lesson 17 · Fun things"), `etapas` (nomes das etapas, para os pontinhos de progresso) e `paginas`. Cada página é fixa (794×1122) e tem um `tipo`.

Marcação nos textos: `**negrito**`, `[[marca-texto]]`, `{{coral}}`, `____` (lacuna; quanto mais sublinhados, maior) e `<br>` nos títulos de capa.

## Tipos de página
| tipo | campos |
|---|---|
| `capa` | `estilo` (`bolha`, `papel`, `nivel`, `tipo`, `adesivos`, `bilhete`, `livro`), `numero`, `titulo`, `ts` (tamanho do título), `sub`, `rotulo` (padrão "Lesson"), `livro`, `figuras` (emojis), `topicos` (papel), `etapas` (nivel), `cor` (tipo e livro: `indigo`, `coral`, `tinta`, `menta`), `de`/`para` (bilhete) |
| `licao` (padrão) | `etapa` (nº da etapa), `selo` (troca o número, ex.: "★"), `cor`, `rotulo`, `titulo`, `sub`, `xp`, `gap`, `blocos` |
| `ficha` | folha de apoio com Name/Class/Date: `cor`, `rotulo`, `titulo`, `sub`, `nota` (total do círculo Score), `gap`, `blocos` |
| `flashcards` | 9 cartas para recortar: `itens` [{e, en, pt, frase}], `verso: true` gera o verso espelhado |
| `cacapalavras` | `palavras` (até 12 letras cada), `n` (lado da grade, padrão 12), mais os campos e `blocos` da ficha |
| `passaporte` | `livro`, `licoes` (padrão 20), `premios` |
| `certificado` | `titulo`, `texto`, `aluno` |
| `plano` | plano de aula: `titulo`, `objetivos`, `materiais`, `etapas` [{min, nome, cor, texto}] |
| `caderno` | folha pautada: `titulo`, `cor` |
| `manual` | `pagina`: `logo`, `cores` ou `componentes` |
| `propostas` / `proposta` | estudo de nome e logo (`propostas.mjs`, lista `PROPOSTAS`): visão geral e uma proposta por página (`n`) |

## Blocos (páginas `licao` e `ficha`)
`texto`, `checkin` (data, hora, tempo), `objetivos`, `figuras` [{e, en, pt}], `glossario` [{en, pt}], `verbos` [{base, passado, pt}], `expressoes` [{expr, pt, exemplo}], `drill` (pares [pergunta, resposta]), `dialogo` (`falas` [{quem, texto}], `colunas: 2` para diálogo compacto), `troca` (`grupos` [{rotulo, opcoes}]), `conversa` (perguntas em cartões), `gramatica` (`itens` [{termo, pt, cor, usos, exemplos [{en, pt}]}]), `fluxo` [{se, use, cor}], `dica`, `alerta` (`errado`/`certo`), `exercicio` (`letra`, `comando`, `pt`, `xp`, `banco`, `itens`, `linhas`, `duplas` (✔/✘), `colunas`, `alt`), `quiz` (`questoes` [{enunciado, opcoes}]), `ligue` (`esquerda`, `direita`), `chefao`, `eucan`, `placar`, `gabarito` (`grupos` [{titulo, itens}]), `linhas`.

Qualquer bloco aceita `cor` para sair da cor da página.

Sombras: nada de `box-shadow` com desfoque (em peça girada vira um retângulo no PDF aberto na Pré-Visualização do Mac); use sombra sólida, sem desfoque.

## Estilos de página da lição (`tema`)
A página `licao` aceita `"tema"` (na página ou no material inteiro): `clean` (padrão), `faixa` (cabeçalho colorido), `lateral` (barra lateral com a etapa), `caderno` (papel quadriculado, título à mão), `game` (HUD escuro com level, barra e vidas) e `revista` (número vazado gigante). Para reaproveitar uma página de outro material: `{ "copia": ["<id do material>", <nº da página>], "tema": "game" }`. O material `variacoes-de-pagina` mostra as mesmas duas páginas nos 6 estilos.

## Versão com fotos
Fotos ficam em `fotos/<nome>.jpg` (só fotos de licença livre, nunca fotos pessoais; crédito em `fotos/creditos.json` e `fotos/CREDITOS.md`). Onde usar:
- capa `"estilo": "foto"` com `"foto": "<nome>"` (e `pos`, posição do recorte);
- bloco `figuras` com `"f": "<nome>"` no item, em vez do emoji `e` (cartões de foto);
- bloco `foto` (faixa: `arquivo`, `alt`, `legenda`, `selo`, `pos`);
- bloco `lado` (foto ao lado de outro bloco: `foto`, `largura`, `legenda`, `inverte`, `bloco`);
- bloco `olhe` (fotos com pergunta e linhas, ou com `frases` prontas: `itens: [{f, q, linhas, frases}]`, `colunas`, `alt`);
- bloco `creditos` na última página (lista sozinho as fotos usadas no material; obrigatório nas CC BY).
O material `licao-17-com-fotos` é o exemplo. Foto nova: baixe de fonte livre (Openverse/Flickr CC BY, CC0), salve com até 1400 px e anote autor, licença e página no `creditos.json`.
