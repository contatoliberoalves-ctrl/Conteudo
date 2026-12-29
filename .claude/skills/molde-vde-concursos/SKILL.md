---
name: molde-vde-concursos
description: Gera slides de AULA (16:9, 1920×1080) no molde "VDE Concursos" (Método VDE · Concursos, Prof. Líbero Filho), em 3 estilos diretivos e profissionais com páginas internas brancas e só capa/fechamento em roxo: edital, painel e caderno. Use quando pedirem slides, aula ou apresentação do VDE Concursos, ou para refazer uma apresentação antiga do VDE Concursos.
---

# Molde: VDE Concursos

Pasta: `moldes/vde-concursos/`. Campos e tipos no `README.md`.

1. Acrescente uma aula em `dados.json` com o `estilo` pedido (sem pedido, pergunte ou use `edital`).
2. Conteúdo do usuário como veio (só corrija digitação); leis e artigos exatamente como no material. Cada slide interno: `secao`, `comando` e, quando houver uma regra que a banca cobra, `naProva`. Não invente regra nem jurisprudência.
3. Escolha o tipo pelo conteúdo: lista → `topicos` (+ `caixa`), definição → `conceito`, A × B → `comparacao`, etapas → `fluxo`, quadro → `tabela`.
4. Gere: `cd moldes/vde-concursos && npm install` (1ª vez) e `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>`. Precisa terminar com ✓; se avisar que não cabe, divida o slide.
5. Confira os PNGs de `saida/<id>/`, atualize a galeria (seção "Galeria" do `CLAUDE.md`) e faça commit.
