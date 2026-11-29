---
name: molde-dorama
description: Gera posts do @cristaodorameiro (doramas com olhar cristão) na identidade Cristão Dorameiro (turquesa, laranja, branco e petróleo do Canva do perfil, detalhes da bandeira coreana; Fraunces + Plus Jakarta Sans): carrossel 1080×1350 (dorama-carrossel), tela única (dorama-post) e nativo 3:4 com texto e figurinhas do Insta (dorama-nativo), nos formatos indicação, nota, meme, curiosidade e reflexão. Use quando pedirem post, carrossel ou story do "Cristão Dorameiro", "cristaodorameiro", ou indicar/dar nota a um dorama nesse perfil.
---

# Moldes do @cristaodorameiro

Identidade em `moldes/dorama-comum/` (leia o README de lá). Três moldes, cada um com README dos campos:

| molde | quando usar |
|---|---|
| `dorama-carrossel` | conteúdo com várias partes: indicação completa (capa cartaz → ficha → do que se trata → motivos → versículo → cta), nota (capa nota → boletim → o que ganhou/pesa → cta), memes de clichês, curiosidades numeradas, reflexão |
| `dorama-post` | uma imagem só: `indicacao`, `nota`, `meme`, `curiosidade`, `reflexao` e, com o pôster de fundo, `memeposter` (meme clássico), `pergunta` (quiz), `versus` (esse ou esse) e `reflexaofoto`. Varie os layouts numa leva de posts: o usuário reclamou quando saíram todos parecidos |
| `dorama-nativo` | post com cara de feito no app (foto/cena + texto nativo + slider de nota, enquete, caixa de perguntas) |

## Capas com foto do dorama
No carrossel, a capa aceita a foto de uma cena de fundo: `estilo` `foto`, `cinema`, `moldura`, `vidro` ou `fotonota` (veja o README do molde). As fotos ficam em `moldes/dorama-comum/fotos/<dorama>/` (fora do git), vindas da pasta "Fotos dos doramas" do Drive do usuário (veja o README de `dorama-comum`). Dorama novo: peça as cenas ao usuário (ele tem um prompt para a IA buscar e pôr no Drive). Use `credito` com a emissora ("Imagem: tvN"). Antes de escrever, olhe `dorama-comum/acervo.json` (o que ele já assistiu e os formatos que já usa). Confira o enquadramento (`fotoPos`) para o rosto não ficar atrás do título.

## Voz do perfil (tirada dos posts antigos do Canva)
- Conversa com o seguidor como amigo: "Gente,", "kkkk", "pasmem", "maratonar", "shippar", "enredo", "protagonista". Confissão em primeira pessoa ("inclusive eu", "confesso que…", "eu fiquei foi pensativo").
- Formatos que ele já usa e funcionam: **#Indicação**; reflexão **"sob a óptica de [dorama]"** (história → o que me pegou → paralelo bíblico, às vezes com um personagem da Bíblia como Elias, Davi ou Moisés → versículo); **Ensinos bíblicos em [dorama]** (3 ensinos, cada um com o versículo no fim, em itálico); **o que [dorama] nos ensina a NÃO fazer**; **listas de 3** ("3 doramas pra…", OSTs, filmes, lugares de Seul); **#Acompanhando**; memes de dorameiro; fechamento "e você…?".
- Equilíbrio: não demoniza dorama, mas aponta com franqueza o que destoa da fé. Avisa spoiler no título.
- Só fale como quem assistiu de doramas que estão no `acervo.json` (lista `doramas`); os do `banco_de_fotos` que não estão lá servem para indicação geral ou lista de lançamentos, não para "terminei".

## Tom e conteúdo
- **Nada com cara de template ou de IA** (pedido do usuário): sem traço antes do rótulo, sem número de página ("EP. 02 / 06"), sem emoji decorativo (💡, ✨, 💬), sem cartões de "salva / compartilha / segue" e sem blocos de enchimento como "antes de dar o play". Cada slide com uma ideia só; na dúvida, corte texto. Fechamento no jeito do perfil: "Então curte, comenta e compartilha com os amigos." + uma pergunta.
- Fundos lisos levam os trigramas da bandeira esmaecidos nos cantos (`enfeite`), como no Canva antigo do perfil.
- Português leve, de amiga dorameira, mas com fé: cada indicação/nota liga o dorama a um valor bíblico, sem forçar.
- Nota: até 4–5 critérios e a nota final. O que pesa para a família vai num slide de texto, não em etiquetas (`alertas` só se o usuário pedir).
- Reflexão: um versículo (ARA/ARC, referência certa) + a ponte com uma cena do dorama + aplicação prática.
- **Fatos e curiosidades**: só o que você tem certeza (ano, nº de episódios, onde assistir, elenco). Na dúvida, deixe de fora ou pergunte. Cite a fonte em números de audiência.
- Hangul do título: confira a grafia; se não souber, omita o campo.

## Limites que cabem
- Títulos: até ~45 caracteres na capa (`ts` para diminuir); destaque 1–3 palavras em `*itálico*`.
- Lista: até 4 itens de ~90 caracteres. Boletim: até 6 critérios + até 4 alertas. Ficha: 4 itens.
- O render avisa "texto passa da área" (carrossel e post): encurte ou baixe `ts`/`corpo`.

## Gerar e conferir
```bash
cd moldes/dorama-carrossel && CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>
```
(Mesma coisa em `dorama-post` e `dorama-nativo`.) Abra os PNGs e confira. Post novo vai no fim do `dados.json`. Fotos (cenas, cartazes, fotos do autor) ficam em `moldes/dorama-comum/fotos/`, fora do git: sem elas, cartaz e cena saem tipográficos. Depois, atualize a galeria principal (seção "Cristão Dorameiro") como diz o `CLAUDE.md`.
