---
name: molde-etica-mapas
description: Gera mapas mentais de Ética da OAB em PDF A4 horizontal no molde "Mapas de Ética", do @eticagabaritadanaoba, na identidade da plataforma Desafio Ética Gabaritada (vinho e rosa, Sora/Inter/Caveat, bonecos do Líbero, ícones 3D): título gigante com faixa, em uma frase, diagrama, o que a banca quer, 4 caixas, memorização, questão certo/errado, exemplo, pegadinha, passo mental e checklist. Use quando pedirem mapa mental, resumo visual ou revisão de Ética/Estatuto da OAB.
---

# Molde: Mapas de Ética

Pasta: `moldes/etica-mapas/`. Campos e limites no `README.md`; modelo completo em `exemplo.json`.

1. Um mapa = um tema que cabe numa página. Se não couber, divida em I e II.
2. Nada inventado: artigo, prazo, quórum e exceção conferidos no EOAB (Lei 8.906/94, com a Lei 14.365/2022),
   no CED de 2015, no Regulamento Geral e no Provimento 205/2021. Na dúvida, deixe de fora.
3. A afirmativa de "Como cai na questão" é escrita por você, no estilo FGV, nunca copiada de prova. Alterne
   certo e errado e varie o tipo de diagrama entre os mapas.
4. Sem travessão de pausa; sem emojis no texto; tom de professor direto.
5. Se `fotos/bonecos/` não existir, copie de `desafio-etica/fotos/bonecos/` (ou peça o zip do Drive).
6. Gere com `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>`; precisa
   sair ✓. Com `!`, encurte o texto apontado. Confira o PNG e envie o PDF.
7. Galeria principal (seção "Galeria" do `CLAUDE.md`).
