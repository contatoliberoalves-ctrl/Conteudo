---
name: molde-concurso-mapa
description: Gera carrosséis infinitos de 3 páginas no molde "Mapa do Edital · infinito" do @concursocomlibero (mapa mental de revisão de um tema do edital, painel único 3240×1350 cortado em 3 slides ligados: título, em uma frase, avatar, o que a banca quer, linha do tempo, requisitos, atributos, tabela, pegadinha e passo mental). Use quando pedirem mapa mental, "mapa do edital", revisão visual ou um mapa em PDF virar carrossel infinito para o Concurso com Líbero.
---

# Molde: Mapa do Edital · infinito

Pasta: `moldes/concurso-mapa/`. O visual está em `template.mjs` (não altere para gerar posts); só se edita `dados.json`.

1. Leia `moldes/concurso-mapa/README.md` e o post `atos-administrativos` em `dados.json`.
2. Acrescente um objeto com os blocos das 3 páginas. Se o usuário mandou o mapa (PDF), copie o texto dele literalmente (só corrija digitação); cite artigos e súmulas com exatidão e ponha a base legal em `fonte`.
3. Fotos: o avatar fica em `fotos/libero-apontando.png` (fora do git, repositório público). Numa sessão nova, extraia do PDF do mapa com `pdfimages -png` (o PNG vem com a máscara em separado: junte com Pillow) ou peça ao usuário.
4. Gere: `cd moldes/concurso-mapa && CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>`. Precisa terminar com ✓; se avisar que não cabe, encurte o bloco. Confira o `painel.png` e as 3 páginas, principalmente as divisas.
5. Atualize a galeria do Líbero (seção "Galeria" do `CLAUDE.md`) e faça commit de `dados.json`.
