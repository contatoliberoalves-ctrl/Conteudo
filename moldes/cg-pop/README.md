# Constitucional Pop (@constitucionalgabaritado)

Direito Constitucional explicado com humor a partir de uma série, um filme ou uma notícia (geralmente de fofoca): pega algo da obra ou do fato e mostra o artigo da CF/88 que explica.

Base comum em `../cg-comum/base.mjs` (identidade única do perfil, ver `../cg-comum/identidade.mjs`). Gerado por `../libero-comum/render-base.mjs`: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Saída em `saida/<id>/`.

Em todo slide: `tipo`, `tema` (`verde`, `base` ou `gelo`; nunca 3 iguais seguidos), `titulo` (linhas; `**negrito**`, `{{verde}}`; `ts` = px), `artigo`. Sem rótulos genéricos (kicker, "Na série", "Tá na lei"…) e capa enxuta: sem subtítulo, só título, obra/episódio e a barra.

Visual "infinito": um trilho corre no pé de todas as telas e, em cada divisa, uma figurinha (emoji num círculo) fica metade numa tela e metade na seguinte. `ligacoes` (no post) = lista de emojis das divisas, ligados ao tema. Em cada tela (menos a capa): `emoji` (figurinha grande no canto de cima; `emojiCor`, `emojiGiro`, `emojiTam`) ou `foto` (polaroide no canto, com `legendaFoto`, `fotoPos`, `fotoGiro`; foto livre em `../cg-comum/temas/`).

## Capa (`tipo: capa`)
Dois estilos que se revezam entre posts. Com `foto` (preferível, chama mais atenção) a capa vira foto em tela cheia com o título da metade para baixo: use foto livre do Wikimedia Commons ligada à obra ou à notícia (réplica do trono numa exposição, o prédio real, a plataforma 9¾, foto da Agência Senado), salva em `../cg-comum/temas/` com crédito em `CREDITOS.md`, no campo `credito` (vai na lateral da capa) e na legenda; nunca still/pôster oficial da obra. Escolha a imagem mais icônica e reconhecível (o elenco no tapete vermelho da obra, o figurino famoso, o cenário símbolo), não um prédio genérico. Campos de foto: `foto` (`temas/<arquivo>.jpg`), `fotoPos`, `credito`, `brilho` e `saturacao` (só streaming; ex. 1.5 para foto escura); na fofoca, `fotoAlt` (altura da foto, padrão 640). Sem `foto`, a capa é tipográfica:
- `streaming`: tela de plataforma de vídeo ("CONSTITUCIONALFLIX"). Campos: `selo`, `titulo` (a última linha sai em limonada), `subtitulo` (`{{marca-texto}}`), `obra`, `episodio`, `classificacao`, `progresso` (0–100), `botao2`, `tt`, `alt`.
- `fofoca`: tabloide com faixa URGENTE. Campos: `selo` (padrão "Plantão da fofoca"), `data`, `titulo` (linhas; `{{marca-texto}}`), `fonte` (rótulo do print), `subtitulo` (texto do print), `rodape`, `tt`, `tp`.

## Slides próprios
- `cena`: o que acontece na obra ou na notícia, como legenda. `onde` (rótulo), `cena` (parágrafos), `virada` (a frase que leva pro Direito).
- `paralelo`: na tela x na CF. `esquerda`, `direita` (rótulos), `pares` ([tela, CF]).
- `ficha`: personagem ou famoso visto como cargo/instituto. `nome`, `papel`, `campos` ([rótulo, valor]).
- `veredito`: "seria constitucional?" com carimbo. `resposta` (SIM/NÃO), `texto`.

Comuns: `texto`, `lei` (citacao literal, fonte, traducao), `lista` (itens, numerada), `pegadinha`, `cta`.

Regras de conteúdo: a referência tem de ser real (série, filme ou notícia com fonte na legenda); o Direito tem de estar certo e com artigo; humor leve, sem expor pessoas além do que a notícia já publicou.
