# Molde: PodConst

Kit do autor em `kit/` (`Moldes PodConst.dc.html` + `support.js` + `image-slot.js`), mantido como veio. Cada tela é um `<div data-screen-label="1a-01">` de 1080×1350.

- 1a Dados e argumentos · 1b Lista numerada · 1c Storytelling · 1d Método e prova social (10 páginas cada)
- 1e Aviso / urgência · 1f Anúncio / isca (tela única)

Identidade: azul #0a3aa6 → #0a2a7c, navy #0b2a78, magenta #e224d6, amarelo #f7f400; Bebas Neue (títulos), Space Grotesk (texto), Unbounded 900 (logo).

## dados.json

| campo | |
|---|---|
| `id` | pasta de saída |
| `grupo` | telas do kit: `"1a"` pega 1a-01…1a-10; `"1e"` pega a tela única |
| `titulo`, `tema` | nome e descrição (galeria) |
| `fotos` | opcional: `{ "<id do image-slot>": "arquivo em fotos/" }` (fotos ficam fora do git) |

Gerar: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Saída em `saida/<id>/1.png…`.

Para um post com conteúdo próprio: copie as telas do grupo no HTML do kit com um prefixo novo (ex.: `2a-01…`), troque os textos e aponte o `grupo` para ele.

`kit/sapo.png`: sapo 3D do Fluent Emoji (Microsoft, licença MIT), usado na tela 2d (#Sapoconst).

## Grupos escritos em código (`posts.mjs`)

Os grupos 3a–3f não estão no kit: são gerados por `posts.mjs`, com os mesmos elementos (fundos azul, magenta, amarelo, navy e branco alternados; @ em etiquetas na capa e em linhas nas páginas; logo PODCONST).

- 3a Storytelling com foto · 3b Storytelling sem foto (a prova em 5 horas, barra de progresso)
- 3c Método e prova social com foto · 3d Método e prova social sem foto (questão discursiva)
- 3e Tela única sem foto (certo ou errado) · 3f Tela única com foto (checklist da véspera)

Fotos: `"fotos": {"capa": "...", "recorte": "PNG sem fundo", "libero": "...", "natalia": "..."}`. Sem o arquivo, a moldura mostra a inicial e o @ no lugar. Prova social só com dado real (print, número oficial): nunca invente depoimento.

## Elementos e apresentação

- `elementos/`: objetos 3D do Fluent Emoji (Microsoft, licença MIT) para espaços sem foto (microfone, relógio, troféu, livros, fone, check). O `render.mjs` procura cada arquivo do campo `fotos` em `fotos/` e depois em `elementos/`.
- Os espaços de foto dos carrosséis do kit (1a–1f) já apontam para fotos do Líbero (`fotos/`, fora do git; recortes com `../carrossel-libero/recortar_pessoa.py`). Quando chegarem fotos da Natália ou da dupla, troque no `dados.json`; nos grupos 3a/3c, o campo `natalia` preenche a polaroide dela (sem foto, aparece o fone 3D).
- `node apresentacao.mjs` gera `saida/apresentacao-podconst.pdf` (16:9): identidade (paleta, tipografia, elementos, regras) e uma página por post. Antes, gere as miniaturas em `build/pdf/` (uma JPG por slide + `lista.json`).
- 2f–2h (pedido de anulação da 3B, repescagem e capa do grupo) vieram de outra sessão; os grupos foram renomeados para não colidir com 2c–2e.

## Quiz de stories e linha calma

- `quiz.mjs`: 15 quizzes de stories 1080×1920 (grupos `qz01`…`qz15`, posts `quiz-01`…). Story 1: pergunta com espaço vazio para a enquete SIM/NÃO do Instagram; story 2: resposta, fundamento legal e espaço para a enquete "Você acertou?". Navy, azul e gelo; magenta só em detalhe. Para um quiz novo, acrescente uma linha em `QUIZ` e um post no fim do `dados.json`.
- `calmo.mjs`: linha menos chamativa (grupos 4a–4c), fundo claro, padrão geométrico do material original só em faixa e logo oficial em PNG.
- `marca/` (fora do git): logos oficiais (`1-POD.png`… azul, amarelo, magenta), arco, microfone e fundos do material original do PodConst. Pasta no Drive: https://drive.google.com/drive/folders/1RjDRrXqPgO8t_2Z5cEivm13LmWWojs8- . Sem eles, entra o logo em CSS.
- Fotos da dupla (`fotos/dupla_-0039.jpg`…, fora do git): https://drive.google.com/drive/folders/1vNqvGj4w3AnHqYDSQCCFAzmaPrHdNV8X . As de mais de ~5 MB não descem pela ferramenta do Drive. `_-0305` e `_-0525` têm os óculos de meme: só para posts de humor.

## Capas de vídeo do YouTube (`capas-youtube.mjs`)

`node capas-youtube.mjs [id]` gera `saida/youtube/<id>.png` e `.jpg` (1280×720) com a dupla recortada (`fotos/rec-dupla-0039.png`, fora do git: baixe `_-0039.jpg` da pasta das fotos da dupla no Drive, reduza para 1400 px de altura e rode `python3 ../carrossel-libero/recortar_pessoa.py`; o rembg apaga um pedaço da manga da Natália, então confira o recorte). Cada capa é um item de `CAPAS` no próprio script: fundo (azul, magenta, navy), título em Bebas Neue com tarja amarela ou magenta e o logo PODCONST.

## Campanha do site e do Desafio Esquenta (`kit-site.mjs`, `campanha.mjs`, `reels.mjs`)
Identidade do site/app do Podconst, não a dos posts do podcast: Poppins, navy `#061529`, azul `#086cf6`, menta `#06e8ce`, fundo `#f4f7fb`, cartões arredondados, destaque do título em menta (fundo escuro) ou azul (fundo claro). Tudo em `kit-site.mjs` (cores, fundos `site`/`claro`/`azul`, janela de navegador, celular, figurinhas, depoimentos reais).
- `campanha.mjs`, grupos 6a–6f: criativos de tela única (site no ar, tudo num site só, aprovados, Desafio grátis, +30 XP, não encare sozinho). 6g–6i: carrosséis de 7 páginas (o site por dentro; Desafio em 4 passos; por dentro do Desafio). Posts `camp-*` no `dados.json`.
- `reels.mjs`: 5 reels 1080×1920, sem narração (só trilha e texto na tela): site no ar, tour do site no computador, do site para dentro do desafio, "vai encarar sozinho?" e Desafio em 4 passos. Todos terminam no CTA "Comenta DESAFIO" (função `CTA`). Trilhas do ElevenLabs Music em `saida/reels/musica/` (`d-app.mp3`, `a-lancamento.mp3`, `c-historia.mp3`). Gera `saida/reels/<id>.mp4` e `<id>-capa.jpg`.
- Gerar: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node reels.mjs [id]` (cerca de 1 min por reel). `PREVIA=1` tira só uma foto do fim de cada cena (`saida/reels/previa/`), em segundos.
- Prints (fora do git, em `fotos/`): `pc-*.jpg` são telas do site/app no computador (1440×900 @2x, reduzidas a 1920 px de largura) e `cel-*.jpg` no celular (iPhone 13 @3x, 1170 px). `win()` e `fone()` mostram o print sem distorcer: a moldura do celular sai da proporção do print e a rolagem para no fim da imagem. Para refazer, suba a plataforma localmente, crie uma conta de teste e capture com Playwright nas mesmas medidas, de tema claro.
