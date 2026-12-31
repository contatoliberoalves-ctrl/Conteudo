---
name: molde-podconst-desafio-pdf
description: Gera materiais em PDF A4 do Desafio Reta Final OAB 48 do PodConst (Natália Valença e Líbero Filho): dicas, resumo de reta final, mapas, questões comentadas e apoio das aulas, com capa no visual do kit do desafio (azul-marinho, emblema azul, selo verde do módulo, trilha da fase) e miolo didático em fases (dicas numeradas, Regra/Pegadinha/Exemplo, lei seca traduzida, tabelas, questões, checkpoint, insígnia). Use quando pedirem PDF, material, revisão ou dicas do Desafio Reta Final / Podconst.
---

# Molde: PodConst · Desafio Reta Final (PDF)

Pasta: `moldes/podconst-desafio-pdf/`. O visual está em `template.mjs` e não muda para gerar material; só se cria `conteudo/<id>.json` e uma linha no `dados.json`.

1. Leia `moldes/podconst-desafio-pdf/README.md` (campos e blocos) e `PROMPT.md` (regras de conteúdo e de didática). Use `conteudo/remedios.json` como exemplo.
2. Monte o material: capa (`tema` conforme o tipo: dicas, resumo, mapas, questoes, apoio; `fase` de 1 a 5), `missao`, 3 a 6 fases (`secao`), cada uma com lei seca traduzida, caixas Regra/Pegadinha/Exemplo, dicas numeradas e `checkpoint`; no fim `resumo`, 3 ou mais `questao`, `checkpoint` final, `insignia` e `anotacoes`.
   - Conteúdo jurídico só com fonte conferida (CF, lei, súmula). Nada de "já caiu" sem o exame. Questões autorais levam `"fonte": "Questão autoral no estilo FGV"`.
   - Se o usuário mandar o material-base, use o texto dele.
3. Logo em `marca/podconst-crop.png` (fora do git): se faltar, copie de `moldes/podconst/desafio48/marca/` ou baixe do Drive (1-POD.png) e recorte.
4. Gere: `cd moldes/podconst-desafio-pdf && ln -sfn /opt/node-tools/node_modules node_modules && CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>`. Tem que sair ✓. Confira os PNGs (capa, uma página de miolo e o fim) e envie o PDF ao usuário.
5. Atualize a Galeria do Líbero (`python3 galeria/atualizar.py podconst-desafio-pdf <id>`), remova o symlink `node_modules` e faça commit.
