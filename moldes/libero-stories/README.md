# Libero Stories (@liberofilho) · 1080×1920

Tipo `simples` (tons claros, só "Desafio", título e "Link do grupo pra participar:", espaço livre embaixo; estilos `papel`, `linho`, `libero`). Tipo `link`: stories com espaço livre para o adesivo de link do Instagram (retângulo de 760×190 entre 1290 e 1480 px de altura, com moldura tracejada opcional: `"guia": false` tira).

Gerar: `ln -sfn /opt/node-tools/node_modules node_modules && CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`.

`dados.json`: `{id, titulo, legenda, slides: [...]}`; cada story (`tipo: "link"`):
- `estilo`: `libero` (identidade do Carrossel Libero), `pergaminho` (bíblico: papel envelhecido, sépia e dourado, Cormorant Garamond) ou `lampada` (bíblico: noite com a luz de uma lamparina, Salmo 119.105).
- `kicker`, `titulo` (linhas; `[[...]]` destaca: caixa navy no libero, itálico dourado nos bíblicos), `ts`, `texto`, `stats` (`[[número, rótulo]]`), `meses` + `mesAtual` (0 a 11), `chamada`, `versiculo` + `ref` (Almeida Revista e Atualizada), `guia`.
