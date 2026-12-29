---
name: molde-carrossel-eduarda-chiclete
description: Gera carrosséis e posts de tela única da Eduarda Caraciolo (Advogada · Direito Civil e ECA, professora de Civil para a OAB) na identidade atual dela, a mesma do site: rosa chiclete, vinho-amora e creme, papel quadriculado, títulos Inter Tight bem apertados, asterisco gordo, selo-estrela, molduras de seleção com alças e cards com sombra sólida. É o molde padrão de TODO post novo da Eduarda desde dez/2026 (os moldes Eduarda, Pop, Diva, Moderno e Post Eduarda são arquivo). Use sempre que pedirem post, carrossel, mito ou verdade, casos, gabarito ou frase da Eduarda.
---

# Molde: Carrossel Eduarda Chiclete

Pasta: `moldes/carrossel-eduarda-chiclete/`. O visual está em `template.mjs`; para gerar posts só se edita `dados.json`. Campos de cada tipo de slide: `README.md` da pasta.

## Regras da marca
- **Siga as referências.** Antes de criar ou mudar um post, leia `moldes/carrossel-eduarda-chiclete/REFERENCIAS.md` (regras e as 20 telas; as imagens ficam em `referencias/`, fora do git). Mudar só se for para melhor. Depois de gerar, rode a revisão (agente `revisor-eduarda`, em `.claude/agents/`) e aplique o que ele apontar antes de mostrar.
- **Fotos dela (prioridade).** Sempre na cor natural, sem filtro. Em `fotoCheia` (ou `capa`) com `foto: "eduarda-<nome>.jpg"`, escolha `estiloFoto`:
  - `pessoa`: ela recortada à direita (ou `fotoLado: "esq"`); do outro lado, num bloco só, o `kicker`, o título enorme e a caixa tracejada com o `texto` logo abaixo (nunca texto solto no topo com o título longe); blocos rosa na borda e flor rosa no pé (ref. "Seja bem-vinda"). Com `eduarda-blazer.jpg`, use `alturaPessoa: 1180, baixoPessoa: -230`.
  - `apresenta`: ela grande no centro, título branco em caixa alta sobre o corpo (nunca o rosto), caixa tracejada com o `texto` ao lado, flor rosa atrás, amostras de cor e microtexto (ref. "Eu sou a Dani"). Use em fundo `creme`.
  - `fundo`: a foto inteira ocupando a tela, degradê vinho embaixo e o texto em cima do degradê; o rosto fica no terço de cima (enquadramento automático pelo rosto). Use `fundo: "vinho"`.
  - sem `estiloFoto`: retrato 4:5 em moldura branca com alças.
  Recortes: `pessoas.py` (BiRefNet; uma foto por vez) grava `fotos/pessoa-*.png`, só para `gesticulando`, `joinha`, `duvida`, `noiva`, `trevi`, `toscana` e `guarda-chuva`. `retratos.py` lista as fotos aprovadas e guarda a posição do rosto. Ficam fora: `apontando`, `escrevendo`, `surpresa` e `explicando` em recorte (garrafa na frente), `sorrindo` (letreiro), `brinde` só em bastidores. Foto de viagem só em post pessoal; de estúdio, em post de aula.
- **Texto sem cara de IA.** Nada de "Não X. Y.", "não é X, é Y", "truque", "fórmula", "segredo", "nunca mais", "sem juridiquês", "sem medo", "coisas que só tem aqui". Frases curtas, diretas, no tom dela falando com a aluna.
- Sem emoji: o molde tira emojis dos textos.
- Só as cores do molde (rosa chiclete, rosa forte, vinho-amora, creme, blush, tinta) e as fontes dele (Inter Tight, Space Mono, Caveat só na `*cursiva*`). Não traga cor nem fonte nova.
- Alterne os fundos para dar ritmo no feed: capa `rosa` (ou `creme`/`vinho` com foto), miolo alternando `creme`, `rosa`, `blush` e `vinho`, CTA `vinho`. Evite dois slides seguidos com o mesmo fundo forte.
- Título curto e grande, com 1 ou 2 palavras em `{destaque}`. O asterisco `(*)` entre palavras do título é um enfeite da marca: no máximo um por slide, e só na capa ou em frase de efeito.
- **Use as fotos.** O feed dela vive de imagem: capas com foto dela, de filme ou de viagem em `fotoCheia`; cenas de filme em `filme`; viagens e pessoas em `tira` e `trio`. Lista das fotos em `fotos/LEIA.md`.
- **Nada de texto em cima do rosto.** Foto dela vai sempre num quadro próprio (`fotoCheia`, `filme`, `tira`, `trio`, `foto`, `cta` com `foto`); o texto fica no painel ao lado ou embaixo. Nas capas, só fotos em que ela aparece sozinha.
- **Textos jurídicos**: artigos, prazos, valores e gabaritos exatamente como no material de origem. Não invente datas, preços nem números. Se o assunto depende de prazo do Exame (inscrição, repescagem), confira se a data já passou e avise o usuário.

## Mapa mental
Tipo `mapa`: asterisco central com o tema e 4 a 6 cards ligados por linhas. Até 3 linhas curtas por card (negrito no prazo ou artigo). Bom para revisão de 1ª fase (prazos, quem responde, requisitos).

## Limites que cabem
- Capa sem foto: até ~6 linhas de título no tamanho padrão (132). Com foto: título de até ~4 linhas curtas.
- `texto`: título de 2–3 linhas + até ~60 palavras (ou use `nota` para a frase principal).
- `lista`: até 5 itens de 1–2 linhas. `gabarito`: até 8 itens de 1–2 linhas.
- `caso`: enunciado de até ~90 palavras. `pergunta`: mensagens de até ~70 palavras.
- `passos`: 2 a 5 etapas de 1–3 palavras cada.
O render encolhe título e texto se precisar e avisa ("o texto não cabe") quando nem assim cabe: aí encurte ou divida o slide.

## Gerar e conferir
```
cd moldes/carrossel-eduarda-chiclete
CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>
```
Abra os PNGs de `saida/<id>/` e confira: nada cortado, destaque legível, foto sem texto em cima. Se aparecer "falta a foto", peça as fotos ao usuário (originais no Drive, nomes em `../carrossel-eduarda-pop/fotos/LEIA.md`) e salve em `fotos/` (fora do git).

Depois atualize a galeria principal (seção "Galeria" do `CLAUDE.md`): `python3 galeria/atualizar.py carrossel-eduarda-chiclete [post ...]`.
