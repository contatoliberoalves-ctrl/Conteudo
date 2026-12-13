---
name: molde-enac-dados
description: Gera vídeos (reels 1080×1920 com gráficos animados, narração e trilha), capas de vídeo e posts de pergunta (1080×1350) do perfil ENAC em dados (@enacemdados), que conta o Exame Nacional dos Cartórios em números, na identidade tinta/osso/lima com a grade de 100 quadrados. Use quando pedirem vídeo, reels, capa, post, legenda ou "dados" do ENAC em dados, ou estatística de uma prova do ENAC (distribuição por matéria, divergência de gabaritos, recursos, nota de corte).
---

# ENAC em dados

Pasta: `moldes/enac-dados/` (campos e layouts no `README.md` de lá; identidade em `identidade.mjs`).

## Regras do perfil

- Toda peça parte de um número conferido. Conte no material que o usuário mandou (gabarito, edital, resultado); não estime. Classificação feita por nós (ex.: especialidade de cada questão) vai avisada na legenda.
- A fonte do dado fica no rodapé ("Fonte: gabaritos extraoficiais"). Não cite o nome de cursos de terceiros nas peças.
- Gabarito extraoficial é provisório: diga isso na legenda e não trate nota como definitiva.
- Lima é o dado, coral só para dúvida, divergência e recurso. Um número grande por tela. Sem emoji e sem pílulas.
- A narração usa um locutor da biblioteca da ElevenLabs (padrão "Paulo Radames"). Não use a voz clonada do Líbero neste perfil: ele pediu assim.
- Posts de tela única usam o layout `direto`: uma frase gigante, no máximo um número e uma linha de chamada, alternando o fundo (tinta, lima, osso). Sem etiqueta, subtítulo, cartões ou lista longa: o Líbero achou a versão cheia de texto "com cara de IA". O detalhe vai na legenda.
- Vídeos e capas seguidos não usam o mesmo tema: alterne `noite`, `papel` e `lima` (campo `tema`), porque o Líbero achou que pareciam o mesmo vídeo.
- Toda peça termina numa pergunta para quem fez a prova comentar.
- A numeração das questões muda conforme o tipo de prova (as letras não): cite o tema e o número em cada tipo.

## O que a pesquisa de referências mostrou (dez/2026)

Os vídeos de 30 a 40 s com locutor e estatística tiveram mediana de 17 views. No nicho funcionam: fato quente com reação no dia, notícia em print, história de aprovação, bastidor real de cartório e humor curto com música em alta; quase sempre em collab e com frase legível no primeiro quadro. Sem rosto só rende com 5 a 10 s. Por isso:
- Vídeo novo sem rosto usa a cena `flash` (um dado, 8 s, sem `fala`, gancho no primeiro quadro); a música em alta é posta no app do Instagram.
- Mesmo o `flash` foi reprovado pelo Líbero ("são os mesmos vídeos"): tela só de tipografia, em qualquer duração, parece igual. O padrão passou a ser material real na tela com legenda no estilo nativo do Instagram: cenas `rolagem` (print da questão), `cortes` (recortes da prova com marca-texto e contador) e `noticia` (print de notícia com tarja), em vídeos com `cru: 'claro'|'escuro'`. As imagens ficam em `prints/` (fora do git; `prints/shot.mjs` tira o print de uma página).
- Áudio: o Líbero quer narração nos vídeos (reclamou quando saíram só com a trilha sintetizada: "um som estranho, cadê os áudios?"). Todo vídeo leva `fala` com o locutor; nos vídeos `cru` a trilha sintetizada não entra, fica só a voz.
- **Formato atual (dez/2026): série "Cartório explica", em `videos-broll.mjs`.** O Líbero reprovou também os vídeos de print ("muito foco no ENAC", "ganchos nada atrativos", "nada didáticos ou dinâmicos", "você continua replicando o mesmo"). Agora: tema de cartório útil para qualquer pessoa (não estatística de prova), gancho de mito ou surpresa na primeira frase, imagem filmada ao fundo com um corte por frase (clipes da Mixkit em `broll/`, fora do git; confira o quadro de cada clipe antes de usar, porque o nome do clipe engana), legenda grande palavra por palavra sincronizada com a narração, passos numerados, base legal no rodapé e fecho com "manda pra quem…". Frases curtas, 20 a 28 s. Os motores antigos (`videos.mjs`) ficam só para quando ele pedir.
- **Público: quem estuda para concurso de cartório, nunca o cidadão.** Os três primeiros da série (mudar de nome, cartório não é herança, imóvel só com contrato) foram reprovados: "ficaram com cara de post institucional de cartório". Tema certo: pegadinha de prova, o que mudou no concurso, por onde começar, como estudar, o que a banca cobra. Fale com "você que estuda", use imagem de estudo (não de atendimento) e não fique só no ENAC: concurso de cartório em geral.
- O dado entra como argumento de um fato, polêmica ou piada do momento, nunca como "estatística #3".
- Capa e gancho são uma frase, não título de seção.
- Os formatos longos com narração (`numero`, `temas`, `barras`…) ficam para quando o Líbero pedir.

- Print de questão: `python3 recortar_questao.py prints/<caderno oficial>.pdf <nº> [--letras A=coral,B=lima] [--marca REGEX --so-alt]` recorta a coluna da questão do caderno da FGV (baixe o caderno e o gabarito na página do exame em conhecimento.fgv.br e guarde em `prints/`). Prefira o caderno oficial ao PDF de curso, que traz a marca do curso.

## Como gerar

1. Telas: edite `dados.json` (post novo no fim) e rode `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`. Confira o PNG.
2. Vídeos: acrescente o vídeo em `VIDEOS` no `videos.mjs` (5 cenas, 35 a 45 s; números por extenso no campo `fala`). Confira antes com `PREVIEW=3,10,20 node videos.mjs <id>` (não gasta narração) e só então gere. `pip install numpy scipy` se faltar. Entregue o `.mp4` e o `-sem-voz.mp4` com SendUserFile, pois `saida/` fica fora do git.
3. Legenda e hashtags de cada peça em `legendas.md`.
4. Atualize a galeria (seção "Galeria" do `CLAUDE.md`).

## Central dos Perfis

O Líbero acompanha tudo na **Central dos Perfis** (https://claude.ai/artifact/DWDeXxPy2z3vNCFcw7oX9h), uma página com todos os perfis; cada peça tem Baixar MP4, Baixar capa e Copiar legenda. Toda peça nova do ENAC em dados entra lá, com capa e legenda:

1. Legenda no `legendas.md` (título `## … (\`id\`)`) e capa (as dos vídeos de `videos-broll.mjs` saem do `capas-broll.mjs`).
2. Leia a Central (Artifact `read`) e rode `python3 central.py <html salvo> <pasta>`; acrescente o vídeo novo nas listas do script.
3. Publique `<pasta>/index.html` na mesma `url`, com `root` = `<pasta>` e os arquivos de `lotes.json`, um lote por publicação, sem `capabilities`.
- A página inteira tem limite de 256 MB e outros perfis ocupam a maior parte: vídeo acima de 3,5 MB vai comprimido (`ffmpeg -crf 25 -preset slow`, áudio copiado).
- Outras sessões também publicam nela: se a publicação for recusada por versão mais nova, rode o `central.py` de novo em cima do HTML que a recusa salvou.
