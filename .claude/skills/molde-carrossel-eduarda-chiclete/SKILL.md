---
name: molde-carrossel-eduarda-chiclete
description: Gera carrosséis e posts de tela única da Eduarda Caraciolo (Advogada · Direito Civil e ECA, professora de Civil para a OAB) na identidade atual dela, a mesma do site: rosa chiclete, vinho-amora e creme, papel quadriculado, títulos Inter Tight bem apertados, asterisco gordo, selo-estrela, molduras de seleção com alças e cards com sombra sólida. É o molde padrão de TODO post novo da Eduarda desde dez/2026 (os moldes Eduarda, Pop, Diva, Moderno e Post Eduarda são arquivo). Use sempre que pedirem post, carrossel, mito ou verdade, casos, gabarito ou frase da Eduarda.
---

# Molde: Carrossel Eduarda Chiclete

Pasta: `moldes/carrossel-eduarda-chiclete/`. O visual está em `template.mjs`; para gerar posts só se edita `dados.json`. Campos de cada tipo de slide: `README.md` da pasta.

## Regras da marca
- **Siga as referências.** Antes de criar ou mudar um post, leia `moldes/carrossel-eduarda-chiclete/REFERENCIAS.md` (regras e as 20 telas; as imagens ficam em `referencias/`, fora do git). Mudar só se for para melhor. Depois de gerar, rode a revisão (agente `revisor-eduarda`, em `.claude/agents/`) e aplique o que ele apontar antes de mostrar.
- **Fotos dela (prioridade).** Só as aprovadas em `retratos.py` (lista `FOTOS`): de estúdio `gesticulando` e `explicando` (posts de aula/OAB), e as de vida `trevi`, `coliseu`, `toscana`, `guarda-chuva`, `casamento-amigos`, `brinde`, `noiva` (bastidores e vida pessoal, nunca em post técnico). Ficam fora: `apontando`, `duvida`, `joinha`, `surpresa`, `escrevendo` (tortas ou careta) e `sorrindo` (letreiro do estúdio rouba a cena); `casal-por-do-sol` só em contexto pessoal muito específico. Rode `python3 retratos.py` (precisa de `opencv-python-headless<5`): ele acha o rosto e grava `fotos/retrato-*.jpg` em 4:5, com duotom vinho → rosa nas de estúdio. No slide, a foto entra **reta**, numa moldura branca com sombra sólida e alças (referência 3), título em cima e texto numa moldura ao lado. Nada de recorte de fundo, selo-estrela atrás, foto torta ou faixa de ponta a ponta. Foto só onde tem sentido: a maioria das capas é tipográfica, como nas referências. Cenas de filme entram na janela de programa (`janela: "nome_do_arquivo"`).
- **Texto sem cara de IA.** Nada de "Não X. Y.", "não é X, é Y", "truque", "fórmula", "segredo", "nunca mais", "sem juridiquês", "sem medo", "coisas que só tem aqui". Frases curtas, diretas, no tom dela falando com a aluna.
- Sem emoji: o molde tira emojis dos textos.
- Só as cores do molde (rosa chiclete, rosa forte, vinho-amora, creme, blush, tinta) e as fontes dele (Inter Tight, Space Mono, Caveat só na `*cursiva*`). Não traga cor nem fonte nova.
- Alterne os fundos para dar ritmo no feed: capa `rosa` (ou `creme`/`vinho` com foto), miolo alternando `creme`, `rosa`, `blush` e `vinho`, CTA `vinho`. Evite dois slides seguidos com o mesmo fundo forte.
- Título curto e grande, com 1 ou 2 palavras em `{destaque}`. O asterisco `(*)` entre palavras do título é um enfeite da marca: no máximo um por slide, e só na capa ou em frase de efeito.
- **Use as fotos.** O feed dela vive de imagem: capas com foto dela, de filme ou de viagem em `fotoCheia`; cenas de filme em `filme`; viagens e pessoas em `tira` e `trio`. Lista das fotos em `fotos/LEIA.md`.
- **Nada de texto em cima do rosto.** Foto dela vai sempre num quadro próprio (`fotoCheia`, `filme`, `tira`, `trio`, `foto`, `cta` com `foto`); o texto fica no painel ao lado ou embaixo. Nas capas, só fotos em que ela aparece sozinha.
- **Textos jurídicos**: artigos, prazos, valores e gabaritos exatamente como no material de origem. Não invente datas, preços nem números. Se o assunto depende de prazo do Exame (inscrição, repescagem), confira se a data já passou e avise o usuário.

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
