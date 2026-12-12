---
name: molde-revisao-gabaritada
description: Gera os materiais de revisão da 1ª fase da OAB "Revisão Gabaritada" (PDF A4, uma matéria por PDF) na identidade do @liberofilho com as cores da plataforma Mentoria com Líbero (verde-petróleo e menta): capa com foto, sumário, capítulos, linha do tempo, tabelas, dicas numeradas, Já caiu, pegadinhas, mnemônicos, revisão relâmpago e questões comentadas. Use quando pedirem Revisão Gabaritada, material de revisão da 1ª fase ou remake desses PDFs do Canva.
---

# Molde: Revisão Gabaritada

Pasta: `moldes/revisao-gabaritada/`. Leia o `README.md` (blocos e regras).

1. Fonte: os designs "<MATÉRIA> - Revisão Gabaritada (Parte II)" do Canva do Líbero (busque "revisão gabaritada"; ignore os da Ética Gabaritada). Leia o texto com `read-design`.
2. Reescreva em `conteudo/<id>.json`: capítulos (`secao`) com explicação curta, tabela/comparação/linha do tempo, as dicas do original revisadas e atualizadas (artigos e súmulas conferidos), `jacaiu` com o que o original marcava como "Já caiu", `pegadinha`, `resumo` e 1 `questao` autoral por capítulo. Acrescente em `dados.json`.
3. Gere (`CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>`) e confira a capa (texto nunca sobre o rosto) e algumas páginas.
4. Atualize a galeria e faça commit (sem `fotos/`, sem `node_modules`).
