# TDAH · Carrossel

Carrossel 1080×1350 do projeto TDAH com Líbero. Identidade em `../tdah-comum/`.

## dados.json

Lista de posts. Cada post:

| campo | o que é |
|---|---|
| `id` | nome da pasta em `saida/` (kebab-case, sem acento) |
| `marca` | `libero` (TDAH com Líbero), `oab` (TDAH na OAB) ou `estudos` (TDAH nos estudos) |
| `titulo` | nome do post na galeria |
| `legenda` | texto pronto para o Instagram |
| `slides` | lista de slides, na ordem |

Cada slide tem `tipo` e, conforme o tipo:

| tipo | campos |
|---|---|
| `capa` | `kicker`, `titulo`, `texto`, `rodape` (padrão "Arraste para o lado") |
| `texto` | `kicker`, `titulo`, `texto` (um parágrafo ou lista de parágrafos), `corpo` (tamanho da letra) |
| `lista` | `kicker`, `titulo`, `itens`, `corpo` |
| `foco` | `kicker`, `titulo`, `texto` (frase curta com o quadro de foco em cima) |
| `cta` | `kicker`, `titulo`, `texto`, `botao` (fecha com o logo) |

Em qualquer slide: `fundo` (`indigo`, `cor`, `nevoa`) e `ts` (tamanho do título em px). `[[trecho]]` risca com marca-texto e `**trecho**` deixa em negrito.

## Gerar

```bash
CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id ...]
```

Saída em `saida/<id>/1.png, 2.png, …` e `painel.png`. O Playwright vem de `../treino-de-pecas/node_modules` (rode `npm install` lá na primeira vez).
