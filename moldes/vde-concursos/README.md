# VDE Concursos · slides de aula 1920×1080

Aulas do Método VDE · Concursos (Prof. Líbero Filho). Páginas internas **brancas**, dentro da moldura de sempre do VDE Concursos (`assets/moldura.png`: borda em degradê roxo, cartão branco arredondado e símbolo no canto); só `capa` e `fim` em cor. Tom diretivo: cada slide pode ter uma frase `naProva`. Por pedido da coordenação, as páginas internas não têm etiqueta de comando, número de página, trilha, barra lateral, traços nem nome do professor (ele aparece só nas capas).

Gerar: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Usa `../libero-comum/render-base.mjs` (o corpo encolhe até caber; o render avisa se não couber). Precisa do `playwright` (`npm install`).

## Aula (`dados.json` é uma lista)
`id`, `titulo`, `estilo` (`edital`, `painel` ou `caderno`), `disciplina`, `aula` (aparece na trilha do painel), `professor`, `slides`.

## Estilos
- `edital`: título grande, setas nos itens, faixa "Na prova" escura. Capa em degradê com anéis.
- `painel`: título, bolinhas nos itens, cartões lavanda. Capa em degradê com grade.
- `caderno`: seção pequena acima do título roxo, itens numerados 01/02, caixas com filete no topo, "Na prova" amarela clara. Capa em degradê com faixa amarela.

## Campos comuns
`secao` (aparece só no caderno), `comando` (não aparece mais; pode ficar no JSON), `titulo` (linhas), `naProva` (faixa no pé do slide). Texto: `**negrito**` (roxo) e `[[marca-texto]]` (amarelo).

## Tipos
- `capa` / `fim`: `kicker`, `titulo`, `texto`, `aulaNum`.
- `topicos`: `itens` + `caixa` opcional `{rotulo, texto, tipo: conceito|atencao|exemplo}`.
- `conceito`: `definicao` (frase grande), `itens`, `exemplo`.
- `comparacao`: `colunas` [{titulo, itens}, {titulo, itens}], `sinal` (× ou ≠), `atencao`.
- `fluxo`: `etapas` [{nome, texto}], `itens`.
- `tabela`: `linhas` (a 1ª é o cabeçalho), `atencao`.

Logo: `assets/logo-branco.png` e `assets/logo-roxo.png` (recortados do fundo da apresentação original do VDE Concursos).
