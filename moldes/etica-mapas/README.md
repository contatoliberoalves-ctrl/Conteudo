# Mapas de Ética (@eticagabaritadanaoba)

Mapa mental de revisão de Ética da OAB, uma página A4 deitada (1754×1240 px), na identidade da plataforma
Desafio Ética Gabaritada: vinho `#4B1231`, magenta `#A23568`, rosa `#D77AA5`, rosa clarinho `#FBE6EF`, branco;
Sora (títulos e rótulos), Inter (texto), Caveat (anotação manuscrita); símbolo "E" com a bolinha rosa.
Ícones: Fluent Emoji 3D da Microsoft (licença MIT) em `assets/emoji/<chave>.webp`, com contorno branco.
Bonecos do Líbero em `fotos/bonecos/` (fora do git; copie de `desafio-etica/fotos/bonecos/`, que vêm do zip
"Libero_Filho_40_Personagens" no Drive).

Gerar: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id ...]`.
Saída: `saida/<NN>/1.png` (2×), `saida/<NN>/<NN>.pdf` e, sem id, `saida/mapas-etica.pdf` com todos.
O script avisa (`!`) quando algum texto não coube nem em 12 px.

`dados.json` (lista de mapas) fica fora do git, como o conteúdo da plataforma; `exemplo.json` traz o mapa 01
completo como modelo.

## Campos de cada mapa

- `id` ("01"…), `titulo` (para a galeria), `bloco` (um dos 5 blocos da plataforma: "Advocacia e inscrição",
  "Direitos e prerrogativas", "Sociedade, empregado e honorários", "Ética e deveres", "Infrações e OAB").
- `tema` + `tema2`: título em duas partes (a 2ª em magenta), ≤ 42 caracteres juntos. Encolhe para caber numa
  linha; se não couber, vai para duas (tema em cima, tema2 embaixo).
- `faixa`: frase ≤ 50 caracteres na faixa vinho girada; `*trecho*` sai em rosa.
- `decor`: 3 chaves de ícone soltos à esquerda do título; `boneco`: nome do arquivo em `fotos/bonecos/`
  (`apontando_direita` sai espelhado, apontando para o título).
- `frase` (Em uma frase, ≤ 210), `banca` (post-it O que a banca quer, ≤ 230).
- `diagrama`: `{tipo, titulo}` mais
  - `arvore`: `centro` (≤ 12) e `ramos` (4 ou 5 × `{t ≤ 18, d ≤ 52}`);
  - `fluxo`: `passos` (3 a 5 × `{t ≤ 20, d ≤ 60}`);
  - `versus`: `a` e `b` (`{t ≤ 20, itens: 3 a 4 × ≤ 42}`) e `selo` (× ou VS);
  - `linha`: `marcos` (3 a 5 × `{t ≤ 14, d ≤ 46}`).
- `caixas`: 4 × `{rotulo ≤ 24, ic, cor, itens: 3 a 4 × {ic, t ≤ 80}}` ou, na 4ª, `tabela: {cab, linhas}`.
  Cores: `vinho`, `framboesa`, `ameixa`, `ambar`, `verde`, `coral`.
- `memo`: `{a, sep, b}` (pílulas da faixa de memorização; sep `·`, `≠`, `+` ou `→`).
- `questao`: `{afirmativa ≤ 150, gabarito: certo|errado, explica ≤ 95}`; o boneco certo/errado entra sozinho.
- `exemplo` (≤ 200), `pegadinha` (≤ 160), `passos` (4 perguntas ≤ 48), `fixar` (3 × ≤ 34), `base` (≤ 150).

Marcação nos textos: `**termo**` (magenta negrito), `!!não!!` (vermelho), `==mais cai==` (marca-texto rosa),
`++certo++` (verde).
