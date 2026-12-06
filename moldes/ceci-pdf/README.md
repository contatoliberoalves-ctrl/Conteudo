# Estuda Ceci · Resumo gamificado (PDF A4)

Gerar: `node guia.mjs <id>` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node guia.mjs <id>`; precisa de `mkdir -p build`). Lê `guias/<id>.json` e grava `saida/<id>/<id>.pdf` e `1.png … N.png`. O script avisa se algum conteúdo passa do pé da página.

Mesma estrutura do `libero-pdf/guia.mjs` (cada item de `paginas` é uma página), com a identidade de `identidade.mjs` (rosa, ameixa, dourado só no XP; Fredoka + Nunito) e uma camada de jogo.

## Páginas
- Capa (`tipo: "capa"`): `rotulo`, `pre`, `titulo` (linhas), `ts`, `sub`, `fases` (o mapa da jornada; a última vira o chefão com coroa), `mapaY`, `numeros` [{numero, texto}].
- Página comum: `fase` (número no selo), `selo` (padrão "FASE"; ex.: "MISSÃO", "START", "FINAL"), `rotulo`, `titulo`, `progresso` (% da barra), `xp`, `rodape`, `gap`, `blocos`. `escura: true` = página ameixa sem faixa (gabarito).

## Blocos
Do Libero PDF: `texto`, `cartoes`, `linha`, `barras`, `tabela`, `lista`, `destaque`, `numeros`, `ficha`, `piramide`, `versus`, `acoes` (`r1`/`r2` trocam os rótulos "Quando usar"/"Objeto"), `grupos`, `etapas`, `fluxo`.

De jogo:
| bloco | campos |
|---|---|
| `missao` | cabeçalho de exercícios: `rotulo`, `titulo`, `texto`, `xp` |
| `quiz` | `inicio` (nº da 1ª), `questoes` [{enunciado, opcoes, colunas}] |
| `vf` | `inicio`, `itens` |
| `lacuna` | `inicio`, `banco` (palavras), `itens` (com `____`) |
| `ligue` | `esquerda` (numerados), `direita` (com parênteses) |
| `powerup` / `armadilha` | `titulo`, `texto` (macete / pegadinha de prova) |
| `chefao` | caso final: `titulo`, `texto`, `perguntas`, `xp` |
| `conquistas` | checklist de conquistas |

Marcação: `**negrito**`, `[[caixa rosa]]`, `{{destaque}}`. Conteúdo de saúde: só o que estiver em fonte confiável (INCA, OMS, Anvisa, NR, diretrizes); cite as fontes na última página.
