# Produção · Só entra quem já entrou

Situação em 30/12/2026: vozes de teste e cartela prontas; imagens e vídeo esperam o conector completo do Higgsfield (o ligado é só leitura). Saldo lido: 1.010 créditos, plano Plus. Nada gasto. Teto do episódio: 150.

## Modelos (lista lida no conector; custo a cotar antes de gerar)
- Folha de personagem: Seedream 5.5. Quadros: GPT Image 2.6. Os dois aceitam uso ilimitado, conforme o plano.
- Vídeo: Seedance 2.6 em 720p, quadro aprovado como `start_image` e a fala como `audio_references`. Se a boca não casar com a voz: Sync Lipsync 3 no mesmo clipe, antes de gerar de novo.
- Ensaio barato: rascunho 480p do Seedance 2.5, se a cotação compensar.

## Descrições fixas (copiar palavra por palavra)
- **STYLE:** 2D hand-painted anime film still, watercolor and gouache background, thin clean ink lines, soft cel shading, warm natural light, simple expressive faces, natural human proportions
- **LIBERO:** STYLE; adult Brazilian man, medium brown skin, very short dark buzz cut, oval face, pronounced eyebrows, round black glasses; charcoal grey blazer, black crew-neck t-shirt, dark trousers, white sneakers
- **DOUTOR:** STYLE; fictional man about 60, light olive skin, slicked-back grey hair, thick grey moustache, no glasses, heavy eyelids; navy suit, white shirt, burgundy tie
- **CENÁRIO:** small Brazilian police station front desk, worn pale-green wall, wooden counter, one closed grey metal door behind, warm afternoon light from a window on the left, no signs

Final de todo prompt de imagem: `vertical 9:16, no text, no letters, no logos, no badges`.

## Quadros iniciais
1. DOUTOR sentado atrás do balcão, olhar entediado para a direita, folha em branco e caneta diante dele. Serve às falas 0, 2 e 4.
2. LIBERO de pé, plano médio, olhar para a esquerda, sobrancelha erguida, boca fechada, **sem sorriso**. Serve às falas 1 e 3.
3. Inserto: folha em branco com linha vazia em primeiro plano, porta cinza desfocada ao fundo.
4. DOUTOR no vão da porta entreaberta, mão no batente.
5. LIBERO, mesmo enquadramento do 2, sério e calmo.
6. DOUTOR sozinho, de costas para o balcão, diante da porta fechada, dedo erguido, folha na outra mão.

## Vozes
Cena inteira em `text-to-dialogue` (v3). Três duplas da biblioteca do ElevenLabs em teste (Líbero / Doutor): 1 Guilherme / Nassif; 2 Gabriel Casual / Dr. Horwards; 3 Zel / Antonio de Jesus. Duração de 21 a 28 s, sem a pausa da cartela. Texto usado:

Doutor: Sem a assinatura do preso, o senhor não entra. / Líbero: Tá. E ele assina onde? / Doutor: Ué... lá dentro. / Líbero: E eu entro como? / Doutor: Com a procura... é. / Líbero: Pra falar com ele, doutor, nem precisa disso. / Doutor: Tá bom. Mas eu fico junto. / Líbero: Não fica, não. A conversa é reservada. / Doutor: Ei! Essa sala é minha! / Líbero: Nem com procuração, doutor.

## Teste 1 (vídeo, 30/12/2026)
Primeira metade da cena, 15 s, 768×1344, feita no Canva (`create-video`, guia `generic`, motor `h3max`, estilo `anime`), sem Higgsfield nem ElevenLabs: a fala nasce junto com o desenho. O Líbero reprovou as vozes do ElevenLabs duas vezes; este é o caminho preferido até ele dizer o contrário.
- Referência do Líbero: `Professor_anime.png` enviado ao Canva, papel `presenter`. O delegado só pode ir descrito em palavras (repetir a descrição em todo plano); uma imagem do cenário é permitida.
- Conferido: rosto e roupa iguais nos cinco planos, transcrição igual ao roteiro, uma voz por personagem. O blazer ficou azul-marinho, como no desenho.
- Limite do motor: 15 s, cinco planos, última fala 3 s antes do fim. A segunda metade é outro pedido; o delegado e a sala precisam bater com este.

## Episódio completo, versão 1 (30/12/2026)
`saida/episodio-01.mp4`, 44,6 s, 1080×1920. Quatro pedidos no Canva (h3max, estilo anime): teste-1, teste-2, teste-3 e teste-3b (dois planos da porta refeitos). O Líbero aprovou o design; a história e as vozes esperam a opinião dele.
- O delegado foi mantido enviando um quadro do teste-1 como referência (`presenter_2`).
- Atrás da porta o gerador pôs céu aberto duas vezes; no último plano o fundo foi trocado por código (`scripts/trocar_fundo_porta.py`). Num plano fechado de porta, descrever também o fundo não bastou.
- Legendas e folha da regra em `scripts/legendas_e_folha.js`; montagem em `scripts/montar.py` (roda dentro de `saida/`, com a pasta das imagens e a pasta do `espia.mkv` como argumentos). Trilha instrumental gerada no ElevenLabs; vozes, no Canva.
- Falas finais: "Pra falar com o meu cliente, eu nem preciso de procuração." / "E ela serve pra quê, então?" / "Pra ver investigação em sigilo. Aí precisa." / folha da regra / "Tá. Mas eu fico junto." / "Fica não, doutor. A conversa é reservada." / "Ei! Essa sala é minha!" / "Nem com procuração, doutor."
- Passou do limite de 40 s da bíblia em 4,6 s. Primeiro lugar para cortar: a folha (3,6 s) e o silêncio final.

## Versão 2, com mais ação (30/12/2026)
`saida/episodio-01-v2.mp4`, 38,5 s. O Líbero pediu mais ação e um vídeo mais atrativo.
- Abertura nova no Canva (`acao-1`): ele entra correndo com papéis voando, o delegado bate a folha no balcão, aponta a porta. Pose grande, câmera em movimento e um gesto por plano funcionaram de primeira.
- O resto da versão 1 foi remontado em `scripts/montar_v2.py`: cortes curtos, zoom, tremor nas batidas, efeitos de som, trilha de perseguição que para no "Com a procura..." e folha da regra em dois tempos. Gancho escrito no começo.
- O Canva pausou o uso de IA antes das outras duas cenas. Faltam: (2) ele pega a folha no ar, bate no balcão e mostra a pasta amarrada; (3) os dois correm até a porta, ele entra e fecha, o delegado freia na porta.
- No ElevenLabs, o separador de voz exige pelo menos 4,6 s de áudio.
