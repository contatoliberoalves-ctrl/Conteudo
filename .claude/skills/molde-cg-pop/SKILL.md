---
name: molde-cg-pop
description: Gera carrosséis no molde "Constitucional Pop" do @constitucionalgabaritado (Direito Constitucional explicado com humor a partir de uma série, um filme ou uma notícia de fofoca; capa streaming ou tabloide, cena, paralelo na tela x na CF, ficha do personagem, veredito SIM/NÃO, lei, pegadinha e CTA). Use quando pedirem post do perfil com referência de série, filme, novela, reality, famoso ou fofoca.
---

# Molde: Constitucional Pop (@constitucionalgabaritado)

Pasta: `moldes/cg-pop/`. Para gerar posts só se edita `dados.json` (post novo no fim).

1. Leia `moldes/cg-pop/README.md`.
2. Escolha a referência: série/filme (algo que acontece na obra) ou notícia (geralmente fofoca). Notícia: busque a fonte, confira a data e cite-a na legenda; nunca invente fato sobre pessoa real.
3. Ache o gancho constitucional e confira o artigo na CF/88 (texto literal no slide `lei`). Estrutura sugerida (8 a 10 slides): capa → cena → paralelo ou ficha → lista/texto com a regra → lei → veredito → pegadinha → cta.
4. Capa: sempre com `foto` livre do Wikimedia Commons ligada à obra ou à notícia (veja o README; crédito em `cg-comum/temas/CREDITOS.md`, no `credito` e na legenda), nunca still oficial. Série/filme no estilo `streaming`; notícia no `fofoca`.
5. Sem kicker nem subtítulo (a capa é só título + obra). Dê `ligacoes` (emojis das divisas) e um `emoji` ou `foto` (polaroide) por tela.
6. Temas `verde`/`base`/`gelo` sem 3 iguais seguidos. Legenda sem emojis, máx. 5 hashtags, com a fonte quando for notícia.
7. Gere: `cd moldes/cg-pop && CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>` (precisa de `node_modules` em `moldes/libero-comum`; na nuvem, `ln -s /opt/node-tools/node_modules`). Tem que terminar com ✓; confira os PNGs.
8. Atualize a galeria principal (seção "Galeria" do `CLAUDE.md`) e faça commit.
