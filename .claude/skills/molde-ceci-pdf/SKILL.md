---
name: molde-ceci-pdf
description: Gera resumos em PDF A4 gamificados da Plataforma Estuda Ceci (tons de rosa, fases com XP, power-ups, armadilhas de prova, missões de exercícios, chefão final e gabarito), na estrutura dos PDFs do Líbero. Use quando pedirem resumo, apostila ou PDF "gamificado", "da Estuda Ceci" ou "da Ceci".
---

# Molde: Estuda Ceci · Resumo gamificado

Pasta `moldes/ceci-pdf/` (leia o README). Para criar, escreva `guias/<id>.json` e gere com `node guia.mjs <id>`.

1. Estrutura: capa com o mapa de fases → "Como jogar" (níveis por XP e conquistas) → para cada tema, uma página de **fase** (resumo visual: cartões, tabela, versus, etapas, fluxo, power-up e armadilha) e uma de **missão** (quiz, V ou F, lacuna, ligue) → **chefão** (caso clínico que junta tudo) → **gabarito** (página escura) com respostas, resposta esperada do chefão e fontes.
2. Numere os exercícios em sequência (`inicio`) e confira o gabarito questão por questão. 10 XP por acerto; ajuste a tabela de níveis ao total.
3. Conteúdo técnico só de fonte confiável e atual; se o material do usuário tiver erro (ex.: "hipocalcemia" com cálcio acima de 12), corrija e transforme em armadilha ou V/F.
4. Gere, abra os PNGs e corrija avisos de "conteúdo passa" (baixe `gap`, `px`, enxugue texto). Mande o PDF ao usuário.
