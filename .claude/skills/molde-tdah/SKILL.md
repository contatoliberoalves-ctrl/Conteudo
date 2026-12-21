---
name: molde-tdah
description: Gera carrosséis de Instagram (1080×1350) no molde "TDAH · Carrossel", do projeto TDAH com Líbero e das linhas TDAH na OAB e TDAH nos estudos (marinho, amarelo, símbolo oficial do cérebro com a espiral que vira seta, Red Hat Display). Use quando pedirem posts ou carrosséis sobre TDAH, estudo com TDAH, TDAH na OAB ou para esses perfis.
---

# Molde: TDAH · Carrossel

Pasta: `moldes/tdah-carrossel/`. A identidade (cores, fontes, símbolo, assinatura) está em `moldes/tdah-comum/identidade.mjs` e o símbolo oficial vetorizado em `moldes/tdah-comum/simbolo.mjs`. Para gerar posts só se edita o `dados.json`.

## Passo a passo

1. Leia `moldes/tdah-carrossel/README.md` e um post do `dados.json` como exemplo.
2. Acrescente o post no fim do `dados.json`: `id` (kebab-case, sem acento), `marca` (`libero`, `oab` ou `estudos`), `titulo`, `legenda` (sem emojis, até 5 hashtags no fim) e `slides`.
3. Slides: comece com `capa`, termine com `cta`. No meio, `texto`, `lista` e no máximo um `foco` (frase curta para guardar).
   - `[[trecho]]` risca o trecho com marca-texto (um por título) e `**trecho**` deixa em negrito.
   - Limites que cabem: título da capa até ~35 caracteres; título de página até ~40; `texto` com 2 parágrafos curtos; `lista` com 3 a 4 itens de até ~70 caracteres; `foco` até ~30 caracteres.
   - `fundo` é opcional em cada slide: `indigo`, `cor` (a cor da linha) ou `nevoa`. Sem ele, o molde alterna sozinho.
4. Gere: `cd moldes/tdah-carrossel && CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>`. O render avisa com `!` quando um texto passa da área; encurte e gere de novo.
5. Confira `saida/<id>/painel.png`, atualize a galeria (seção "Galeria" do `CLAUDE.md`), commit e push.

## Conteúdo

O tema é saúde e estudo: fale de rotina, método e organização, sem prometer cura, diagnóstico ou resultado, e sem inventar estatísticas. Dica prática vale mais que frase de efeito.

## Identidade

Marinho `#1C1C4C`, amarelo `#FDCB1F` (seta e destaque), coral `#FF5C4D` (TDAH na OAB), turquesa `#12B3A6` (TDAH nos estudos) e névoa `#F1F3F9`. Títulos em Red Hat Display Black, textos em Red Hat Text. O símbolo é sempre o oficial: cérebro marinho (ou branco no fundo escuro) com a seta amarela; sobre amarelo, coral ou turquesa a seta fica branca. A espiral-seta sozinha serve de grafismo de fundo. Molde novo do projeto: importe de `moldes/tdah-comum/`.
