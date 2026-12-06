---
name: fabrica-de-sites
description: Cria sites profissionais para alunos da PratFlix (advogados) e outros clientes, em 6 etapas (briefing, pesquisa, copy, 3 opções visuais, build, revisão), dentro das regras de publicidade da OAB e sem cara de template ou de IA. Use ao começar ou continuar um site ou landing page de aluno, "site do bônus da PratFlix", ou quando mandarem o briefing/dados de um aluno para fazer o site.
---

# Fábrica de sites

Pasta `sites-alunos/`. Leia **antes de tudo** `sites-alunos/README.md` (processo, estrutura, catálogo de direções, sorteio, anti cara de IA, técnica, checklist) e `sites-alunos/regras-oab.md`.

1. **Cliente.** Slug curto (`ana-souza`). Crie `sites-alunos/clientes/<slug>/` se não existir e diga em que etapa ele está pelos arquivos presentes (`briefing.md`, `pesquisa/`, `copy.md`, `opcoes/`, `direcao.md`, `site/`, `revisao/`).
2. **Briefing.** Monte `briefing.md` a partir do `_template-briefing.md` com o que o usuário mandou (texto, áudio transcrito, Instagram do aluno). Faltando OAB/UF + número, área principal, cidade, WhatsApp ou fotos: pergunte e pare. Fotos: peça o link do Drive; recortes vão para `clientes/<slug>/fotos/` (fora do git).
3. **Pesquisa.** WebSearch/web-fetch de 3 a 5 advogados da mesma área e cidade e do Instagram do aluno. `pesquisa/analise.md`: promessa, seções, CTA, visual de cada um; o que todos fazem; o que ninguém faz; o que fazem que viola a OAB.
4. **Copy.** `copy.md` bloco a bloco (estrutura do README), frases concretas com a cidade e o problema real, CTAs da tabela de `regras-oab.md`. Confira cada frase contra `regras-oab.md` e a lista "Texto" do anti cara de IA. Mostre e **PARE para aprovação**.
5. **Opções.** Leia `registro.json`. Escolha 3 direções do catálogo que combinem com a área e não repitam as 3 últimas; para cada, sorteie hero, navegação e botão. Construa `opcoes/a.html`, `b.html`, `c.html` (dobra + 2 seções, copy real, foto real). Rode `node ferramentas/prints.mjs <slug> opcoes` (comando completo no README da ferramenta) e mostre as dobras 375 e 1440 das três (SendUserFile). **PARE para a escolha.**
6. **Build.** Grave `direcao.md` (direção, paleta, fontes, sorteio, detalhe de assinatura). Construa `site/` com a skill `design-taste-frontend` e o design system de `ui-ux-pro-max`, seguindo a seção "Técnica" do README (fontes locais, imagens AVIF/WebP, JSON-LD, metas, og:image, política de privacidade, sitemap, robots). Antes de codar, mostre em lista curta o plano de cada tela.
7. **Revisão.** Chame o subagente `revisor-de-sites` com o slug. Corrija os itens graves e médios; chame de novo até uma rodada sem grave. Veja você mesmo os prints de dobra antes de entregar.
8. **Entrega.** Publique `site/` como Artifact privado (prévia; leia o `guide` do Artifact antes da primeira publicação da sessão) e mande ao usuário: link, prints da dobra, checklist marcado, pendências (domínio, Google Business Profile, pixel). Acrescente o site em `registro.json` (`slug, cidade, area, direcao, fontes, acento, hero, nav, botao, data`) e as lições em "Lições" do README. Commit e push (sem fotos).

Comando dos prints (na raiz do repositório):
`CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node sites-alunos/ferramentas/prints.mjs <slug> [site|opcoes]`

Nunca pule as paradas das etapas 4 e 5 sem o usuário autorizar. Não invente formação, títulos, endereço nem números: o que faltar vira pergunta ou `(?)` no briefing.
