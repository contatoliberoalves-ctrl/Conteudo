# Dorama · Tela única (@cristaodorameiro)

`CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]` → `saida/<id>/1.png`.

`dados.json`: lista de posts com `id`, `titulo` (nome na galeria), `layout`, `fundo` (opcional), `rodape` (chamada final) e:

| layout | campos |
|---|---|
| `indicacao` | `kicker`, `titulo`, `dorama` (`titulo`, `hangul`, `ano`, `eps`, `onde`, `genero`, `cena`/`foto`), `estrelas` (0–5), `motivos` (3) |
| `nota` | `kicker`, `titulo`, `nota`, `dorama`, `criterios` [[nome, nota]] (6), `alertas` |
| `meme` | `kicker`, `titulo`, `legenda`, `legendaKr`, `emoji`, `cena`/`foto`, `episodio` |
| `curiosidade` | `emoji`, `hangul` (fundo), `titulo`, `texto`, `fonte` |
| `reflexao` | `kicker`, `versiculo`, `ref`, `texto`, `dorama` (miniatura do cartaz) |
| `chamada` | chamada para comentar, sem foto: `kicker`, `titulo` (pergunta), `sub` (2ª pergunta, em itálico), `hangul` (fundo, padrão 드라마), `comentario` (texto do campo de comentário), `rodape`; use `fundo: "turquesa"` |

### Layouts com o pôster/cena de fundo (`foto`, `fotoPos`, `credito`)
| layout | campos |
|---|---|
| `memeposter` | `topo`, `base` (texto de meme em cima e embaixo; `tamTopo`, `tamBase`). Só com cena, nunca com pôster que já tem o título |
| `tweet` | `texto` (gancho de 1 ou 2 linhas; `\n` quebra), `tam`, `foto` (cena), `legenda` (fala na cena), `legendaTam` |
| `tweet2` | `texto` (opcional, vai em cima), `quadros` (2 × `{ fala, foto, fotoPos, tam }`), `alturaFala` |
| `grade` | `titulo`, `posters` (12 × `{ foto, fotoPos }`), `rodape` |
| `pergunta` | `kicker` (padrão "Pergunta do dia"), `pergunta`, `opcoes` (2–3), `rodape` |
| `versus` | `titulo` (a pergunta), `esquerda` e `direita` (`foto`, `fotoPos`, `titulo`), `rodape` |
| `reflexaofoto` | `kicker`, `titulo`, `texto`, `versiculo`, `ref`, `rodape` |
