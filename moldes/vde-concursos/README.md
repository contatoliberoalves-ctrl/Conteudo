# VDE Concursos · slides de aula 1920×1080

Aulas do Método VDE · Concursos (Prof. Líbero Filho). Páginas internas **brancas**, dentro da moldura de sempre do VDE Concursos (`assets/moldura.png`: borda em degradê roxo, cartão branco arredondado e símbolo no canto); só `capa` e `fim` em cor. Tom diretivo: cada slide pode ter um `comando` e uma frase `naProva`.

Gerar: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Usa `../libero-comum/render-base.mjs` (o corpo encolhe até caber; o render avisa se não couber). Precisa do `playwright` (`npm install`).

## Aula (`dados.json` é uma lista)
`id`, `titulo`, `estilo` (`edital`, `painel` ou `caderno`), `disciplina`, `aula` (aparece na trilha do painel), `professor`, `slides`.

## Estilos
- `edital`: barra lateral em degradê roxo com o número do slide, a seção na vertical e o logo; título grande com traço amarelo. Capa em degradê com anéis.
- `painel`: cabeçalho com a trilha disciplina › aula › seção e o logo; comando à direita do título; barra de progresso e "n / total" no rodapé. Capa escura com brilho roxo e grade.
- `caderno`: número grande do tópico em lavanda, comando + seção, título roxo, linha fina; rodapé com professor e logo; caixas com filete no topo. Capa roxa com faixa amarela e número vazado (`numero`).

## Campos comuns
`secao`, `comando` (`MEMORIZE`, `NA PROVA`, `CUIDADO`, `ENTENDA`, `APLIQUE`, `COMPARE`), `titulo` (linhas), `naProva` (faixa no pé do slide). Texto: `**negrito**` (roxo) e `[[marca-texto]]` (amarelo).

## Tipos
- `capa` / `fim`: `kicker`, `titulo`, `texto`, `aulaNum`, `numero` (caderno).
- `topicos`: `itens` + `caixa` opcional `{rotulo, texto, tipo: conceito|atencao|exemplo}`.
- `conceito`: `definicao` (frase grande), `itens`, `exemplo`.
- `comparacao`: `colunas` [{titulo, itens}, {titulo, itens}], `sinal` (× ou ≠), `atencao`.
- `fluxo`: `etapas` [{nome, texto}], `itens`.
- `tabela`: `linhas` (a 1ª é o cabeçalho), `atencao`.

Logo: `assets/logo-branco.png` e `assets/logo-roxo.png` (recortados do fundo da apresentação original do VDE Concursos).
