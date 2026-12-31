# Episódio 6: O último carimbo (estado de sítio)
Feito em 30/12/2026 no Canva (`create-video`, 768p, anime, 3 cenas de 15 s) e montado em 1080×1920, 50,2 s. Mídia em `saida/`, fora do git.

## História
Um presidente fictício liga um carimbo gigante para decretar estado de sítio sozinho. O Líbero corre pelos telhados, trava a máquina com o livro, explica a regra e ainda salva o presidente quando a máquina cai. No amanhecer, ele aprende a pedir.

## Falas
- Presidente: Hoje eu decreto estado de sítio!
- Líbero: Espera! O Congresso autorizou?
- Presidente: Eu decreto e aviso depois!
- Líbero: Decretar antes é estado de defesa. No sítio, pede primeiro!
- Presidente: E se eu fechar o Congresso?
- Líbero: Esse fica aberto até o fim.
- Presidente: E como é que eu faço?
- Líbero: Pede ao Congresso. E explica o motivo.

## Regra (CF)
Defesa: decreta e submete ao Congresso em 24 horas (art. 136, § 4º). Sítio: autorização prévia, com os motivos, por maioria absoluta (art. 137 e parágrafo único). O Congresso funciona nos dois (art. 136, § 6º, e art. 138, § 3º).

## Como refazer
Em `saida/`, com `c1.mp4`, `c2.mp4`, `c3.mp4`, `trilha.mp3`, `impacto.mp3` e `luzes.mp3`: `node ../scripts/legendas.js <pasta>` e `python3 ../scripts/montar.py <pasta> <pasta com whoosh.mp3>`. Cortes em `scripts/cortes.json`.

## Aprendizados
- O Canva libera cerca de um vídeo por vez e, depois, pausa; a mensagem de erro diz a hora da volta.
- Continuidade: um quadro do vilão e um do cenário da cena 1, enviados como referência, seguraram as cenas 2 e 3. Mesmo assim o cabelo do presidente mudou um pouco na cena 3.
- Texto da abertura embaixo: em cima, cobria o rosto no salto.

## Legenda
O presidente pode decretar estado de sítio e só depois avisar o Congresso? Não.

Estado de defesa: decreta e envia ao Congresso em 24 horas (CF, art. 136, § 4º).
Estado de sítio: pede autorização antes, e o Congresso decide por maioria absoluta (art. 137).
E o Congresso continua funcionando até o fim das medidas (art. 138, § 3º).

Salva para revisar antes da prova.

#direitoconstitucional #estadodesitio #estadodedefesa #oab #constitucionalgabaritado

## Versão 2 (31/12/2026)
`saida/episodio-06-v2.mp4`, 52,8 s; as três cenas foram refeitas a pedido do Líbero. A versão 1 está em `saida/v1/`.
- O livro virou a CF: capa desenhada em HTML (verde, "CF" grande, losango) e enviada como referência de produto. Texto curto e grande saiu legível nas três cenas.
- Presidente inventado, de cabelo preto cacheado, sem barba e com a faixa verde e amarela. Uma imagem de corpo inteiro como referência segurou o rosto nas três cenas.
- `@liberofilho` no vídeo todo, abaixo das legendas (em cima, passava sobre o rosto no salto).
- Tela final: "Que outro conteúdo você quer explicado assim? Siga @liberofilho pra mais".
- Trilha nova: `saida/trilha-v2.mp3`.
