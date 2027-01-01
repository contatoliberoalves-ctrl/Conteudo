---
name: molde-libero-stories
description: Gera stories 1080×1920 do @liberofilho com espaço para o adesivo de link do Instagram, no estilo da identidade do Carrossel Libero ou em dois temas bíblicos (pergaminho; noite com lamparina). Use quando pedirem stories com link para o insta pessoal do Líbero.
---

# Molde: Libero Stories

Pasta `moldes/libero-stories/`. Leia o `README.md`, acrescente o post no fim do `dados.json` (com `legenda`), gere com `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>` (tem que sair ✓), confira os PNGs, atualize a Galeria do Líbero (`python3 galeria/atualizar.py libero-stories <id>`) e faça commit (sem o symlink `node_modules`). Versículos com referência, na tradução indicada (padrão: Almeida Revista e Atualizada).
