---
name: molde-concurso-nativo
description: Gera posts no molde "Concurso Nativo" do @concursocomlibero (foto do autor em tela cheia com texto nativo do Instagram nos estilos máquina de escrever e forte, nas cores do perfil, e figurinhas dos stories: enquete, quiz, caixa de perguntas, link e menção). Use quando pedirem post "nativo", "estilo stories", com enquete ou quiz para o @concursocomlibero / Concurso com Líbero.
---

# Molde: Concurso Nativo (@concursocomlibero)

Pasta: `moldes/concurso-nativo/`. O visual está em `template.mjs`; para criar, só se edita `dados.json`. Leia o `README.md`.

1. Estrutura sugerida: capa (`texto` forte + `enquete`) → regra (`texto` máquina com o artigo) → exceções/lista → `quiz` e o mesmo quiz com `revelar` → pegadinha (forte vermelho) → fecho com `pergunta` e `mencao`. Post único: `quiz` com `link` do gabarito.
2. Fotos do autor (fora do git): olhe cada uma e deixe rosto livre (ajuste `y` e `fotoPos`). Não repita fotos de outros posts recentes.
3. Conteúdo jurídico exato (artigo e inciso); texto do usuário literal. Sem travessões e sem emoticons no texto do perfil.
4. Gere: `cd moldes/concurso-nativo && CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>` (✓), confira os PNGs, atualize a galeria (seção "Galeria" do `CLAUDE.md`) e faça commit.

## Estilo nativo atual (pedido do autor em 29/11/2026, vale a partir de agora)
Referência: `moldes/concurso-nativo/avulsos/titular-cartorio/` (pagina.html + render.cjs).
- Texto em máquina de escrever (Courier Prime) dentro de caixas chapadas, sem cantos arredondados, como o texto nativo dos stories.
- Só estas cores (fundo / texto) do teste do autor: navy #1B1F5E / lavanda #DCD6F7; preto / branco; creme #F3F0EA / dourado #9C8655 (só em título); branco / preto; azul #1B3F9E / azul-claro #DCE8FF; verde #2D4F23 / creme #E8EDD8; menta #E3EDDF / verde #2D4F23; lavanda #E4E2F6 / navy #1B1F5E; petróleo #1F5257 / água #A8F0E8.
- Nunca texto sobre o rosto do autor. O texto tem que ficar harmônico na foto.
- Páginas depois da capa: um título numa caixa e, com um respiro, o texto noutra caixa. Tamanho médio (título ~60px, texto ~42px em 1080×1350).
- Sem emojis e sem linguagem com cara de IA. Capa: a foto que o autor mandar, como veio.
- Fundo das páginas internas: foto do autor desfocada, variando enquadramento e lado; nunca uma foto que já tenha texto gravado.
