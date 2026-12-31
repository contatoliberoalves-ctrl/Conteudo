# Prompt completo: materiais em PDF do Desafio Reta Final OAB 48 (Podconst)

Copie tudo a partir de "PROMPT" e troque só o bloco **DADOS DO MATERIAL** no fim. Funciona em qualquer conversa com o Claude: se ele tiver este repositório (Claude Code), segue a seção "Se você estiver no repositório"; se não tiver, recria o visual do zero em HTML + CSS e exporta em PDF A4 com a especificação abaixo.

---

PROMPT

Você vai criar um material didático em **PDF A4 retrato** para o **Desafio Reta Final OAB 48**, do **Podconst**, podcast de Direito Constitucional de **Natália Valença e Líbero Filho**. O material faz parte de uma série de 5 tipos: **Dicas de Constitucional, Resumo de reta final, Mapas mentais, Questões comentadas e Apoio das aulas**. O aluno estuda pelo celular e pelo PDF impresso, então a leitura precisa ser excelente nos dois.

## 1. Objetivo e tom

- Material de revisão de **reta final da 1ª fase da OAB**, com Direito Constitucional como eixo.
- Didático como os bons materiais de concurso: frases curtas, um assunto por bloco, lei seca **traduzida**, tabelas para comparar, pegadinhas destacadas, dicas numeradas para reler na véspera, e treino com gabarito comentado.
- Gamificado sem ficar infantil: o material é dividido em **fases** (ou partes, na versão livre), com checkpoints para marcar e uma **insígnia desbloqueada** no fim. Nada de mascote, emoji, balão de quadrinho ou excesso de cor.
- Tom: direto, próximo, de professor que conversa com o aluno ("você"). Sem enrolação, sem frases genéricas de IA ("neste material você vai mergulhar..."), sem travessões (use vírgula, dois-pontos ou ponto).

## 2. Regras de conteúdo (obrigatórias)

1. **Nunca invente** regra jurídica, artigo, súmula, tese, julgado, estatística ou "isso caiu no exame X". Se não tiver certeza, deixe de fora ou marque como "[conferir]".
2. **Lei seca** sempre copiada do texto oficial (planalto.gov.br), com a referência exata (ex.: "CF, art. 5º, LXIX"), seguida de uma tradução em linguagem simples.
3. Toda regra, pegadinha e dica que dependa de norma leva a **fonte** (artigo, lei ou súmula).
4. Questões: se forem de prova real, cite banca, exame e ano e copie o enunciado como veio. Se forem criadas, identifique como **"Questão autoral no estilo FGV"**. Sempre 5 alternativas (A a E), uma correta, gabarito e comentário que explique o certo **e** por que as outras erram, com fonte.
5. O quadro "Já caiu na OAB" só entra com o exame conferido. Sem isso, use o quadro **"Radar da prova"** ("como o tema costuma aparecer"), sem citar exame.
6. Se o usuário mandar material-base (aula, resumo, transcrição), use o conteúdo dele e não acrescente teses que não estejam lá ou na lei.
7. Termine o aviso da página 2 com: "Confira sempre o texto atualizado da Constituição e das leis citadas."

## 3. Identidade visual

**Fonte única: Poppins** (Google Fonts), pesos 400, 500, 600, 700 e 800, itálico 400/500 para lei seca.

**Cores principais (não troque):**
| Nome | Hex | Uso |
|---|---|---|
| Azul-marinho | `#101F43` | fundos da capa, do fim, faixas de fase, cabeçalho de tabela e de questão, títulos |
| Azul | `#006CFF` | números, ícones, rótulos, bordas de dica e de cartão, links |
| Branco | `#FFFFFF` | fundo predominante do miolo |
| Verde | `#B5EFB3` | destaques sobre o azul-marinho (última linha do título, selo da fase, checks), marca-texto |

**Cores de apoio:** texto `#14213D`, cinza `#5D6B85`, linhas `#DCE3F0`, papel `#F5F8FD`, azul-claro `#EAF2FF`, verde-claro `#EEFBEE`, verde de texto `#1F7A3A` (rótulos sobre verde-claro, porque o `#B5EFB3` não tem contraste sobre branco), laranja `#E8890C` / `#FFF4E3` / `#A55F00` **só** na caixa Pegadinha, vermelho `#E5484D` só para destacar uma palavra proibitiva.

**Texturas e formas:** grade fina branca a 5% sobre o azul-marinho (quadros de 38 px); pontos azuis a 13% sobre a capa clara; dois brilhos radiais azuis suaves na capa; cantos arredondados de 10 a 16 px; pílulas só em chips e na numeração da página. Sem sombras pesadas, sem degradês fora do bloco Revisão relâmpago (azul para azul-marinho).

**Ícones de traço** (estilo linha, 3,5 px num quadro de 48): lâmpada (dicas), raio (resumo), nós ligados (mapas), prancheta com check (questões), tela com play (apoio), radar, alerta triangular, balança (regra e lei), balão (exemplo), lápis (anotações), check.

## 4. Estrutura do PDF

Página A4 = 794 × 1123 px a 96 dpi; margens laterais de 54 px. Corpo do texto 11,6 px com entrelinha 1,58 (nunca apertado).

### Página 1: capa (tipográfica, sem símbolo)
- Fundo azul-marinho com grade fina e dois brilhos azuis suaves (um no alto à direita, outro embaixo à esquerda). Capa branca com pontos azuis só se pedirem.
- Topo: logo Podconst à esquerda (132 px de largura), "DESAFIO RETA FINAL · OAB 48" à direita (caixa alta, 10,5 px, espaçamento largo).
- **Sem emblema, ícone grande ou ilustração.** A metade de cima fica só com o fundo.
- Do meio para baixo (começa em cerca de 46% da altura): rótulo verde em caixa alta (ex.: "MÓDULO 01 · DICAS DE CONSTITUCIONAL"); título em Poppins 800, cerca de 78 px, 1 a 3 linhas, **última linha em verde**; subtítulo de uma ou duas linhas; 2 a 4 chips.
- Rodapé: à esquerda, selo verde "FASE 1 DE 5" (só na versão do desafio); à direita "Natália Valença e Líbero Filho" e "Constitucional no centro da sua revisão".

### Versão livre (para outros PDFs)
- Sem número de módulo, sem fases, sem selo de progresso e sem trilha.
- Rótulo da capa só com o tipo ou a matéria (ex.: "DICAS DE CONSTITUCIONAL"); capítulos como "PARTE 01"; "Sumário" no lugar de "Mapa das fases"; checkpoints chamados só de "Checkpoint"; fim sem "Próxima fase".
- O texto "Desafio Reta Final · OAB 48" pode ser trocado por outro selo (nome da série ou do curso).

### Página 2: "Sua missão neste material"
- Rótulo "ANTES DE COMEÇAR" em azul; título "Sua missão neste **material**" com a última palavra num marca-texto verde.
- Uma frase de missão (o que o aluno vai conseguir fazer ao terminar).
- 4 cartões em grade 2×2 com número em círculo azul: Leia a fase · Marque as dicas · Fuja das pegadinhas · Teste-se e marque o checkpoint.
- **Mapa das fases** (sumário): cada fase com uma bolinha de contorno azul ligada à próxima por pontilhado, "FASE 01", nome, pontilhado e número da página; a última bolinha é verde.
- Aviso em caixa cinza-azulada com barra azul.

### Páginas de miolo
- Cabeçalho: "**PODCONST** · Desafio Reta Final OAB 48" à esquerda (cinza, com Podconst em azul-marinho), nome do material à direita em azul, linha fina abaixo.
- Rodapé: "Natália Valença e Líbero Filho · Material de uso individual. Repasse proibido." e o número da página numa pílula azul-marinho com o número em verde.
- O conteúdo corre de página em página: bloco que não cabe vai para a próxima; tabelas e listas longas se dividem por linha com "(continuação)"; título de fase nunca fica sozinho no pé da página.

### Última página: "Missão cumprida"
- Azul-marinho com grade, insígnia "Missão cumprida" (versão sem texto) grande no alto, rótulo "FIM DO MATERIAL", título "Missão / **cumprida**" (segunda linha verde), parágrafo de fechamento, botão verde "PRÓXIMA FASE · Módulo 02 · Resumo de reta final", logo e nomes no rodapé.

## 5. Blocos didáticos (o que usar e como fica)

| Bloco | Quando usar | Visual |
|---|---|---|
| **Fase** (ou **Parte**, na versão livre) | Abre cada capítulo (3 a 6 por material) | Faixa azul-marinho com grade, número num círculo azul com anel verde, título branco 24 px, subtítulo e, só na versão do desafio, "FASE n DE total" |
| **Título** | Subtópico dentro da fase | Poppins 800 17 px azul-marinho com quadradinho azul e sombra verde |
| **Texto** | Explicação curta (2 a 4 linhas por parágrafo) | Corpo normal, título opcional em 12,5 px |
| **Lei seca** | Todo dispositivo central | Fundo papel, rótulo azul com a referência, citação em itálico com barra verde, "**Traduzindo:**" abaixo |
| **Regra** | A regra que precisa ser decorada | Fundo azul-claro, barra azul à esquerda, rótulo "REGRA" e a fonte à direita |
| **Pegadinha** | Onde a banca confunde | Fundo laranja-claro, barra laranja, ícone de alerta |
| **Exemplo** | Caso curto aplicando a regra | Fundo verde-claro, barra verde, rótulo em verde-escuro |
| **Dica numerada** | Frase de ouro para a véspera | Cartão branco com borda azul à esquerda, "DICA 01" com lâmpada; numeração contínua no material todo |
| **Radar da prova** | Como o tema costuma ser cobrado | Borda tracejada azul, carimbo com ícone de radar à esquerda |
| **Tabela** | Comparar 3+ itens | Título em faixa azul-clara, cabeçalho azul-marinho, linhas zebradas, 1ª coluna em negrito |
| **Comparativo** | Dois lados (A x B) | Duas colunas, círculo azul com "x" no meio |
| **Linha de decisão** | "Qual usar?" ou passo a passo | Coluna azul-marinho com a pergunta em verde e passos em pílulas numeradas |
| **Cartões** | 2 ou 3 fatos soltos (prazo, custas, efeitos) | Cartões brancos com topo azul e a fonte em rodapé azul |
| **Mnemônico** | Sigla ou truque de memória real e útil | Bloco azul-marinho, letras em quadrados verdes |
| **Revisão relâmpago** | Fim do material (5 a 8 frases) | Degradê azul para azul-marinho, checks verdes |
| **Questão** | Treino | Borda azul-marinho, faixa "TESTE-SE · QUESTÃO 01 · fonte", alternativas em círculos azuis, gabarito comentado em faixa verde-clara |
| **Checkpoint** | Fim de cada fase e fim do material | Caixa com borda azul-marinho, lista em 2 colunas com quadradinhos para marcar |
| **Insígnia** | Depois do checkpoint final | Faixa verde-clara com a insígnia colorida, "INSÍGNIA DESBLOQUEADA", nome e uma frase |
| **Anotações** | Último bloco | Caixa papel com 5 a 6 linhas pautadas |

Marcação dentro dos textos: **negrito** para palavras-chave (no máximo 2 por frase), marca-texto verde para a ideia que o aluno deve guardar, vermelho só para "não", "nunca", "vedado" quando for a pegadinha.

## 6. Receita por tipo de material

- **Dicas de Constitucional** (tema lâmpada): 4 a 6 fases; em cada uma, lei seca traduzida, 1 regra, 1 pegadinha, 1 exemplo, 1 ou 2 dicas e checkpoint; no fim revisão relâmpago, 3 questões, checkpoint final, insígnia "Radar Constitucional".
- **Resumo de reta final** (tema raio): mais tabelas e cartões, menos texto corrido; uma fase por grande tema; revisão relâmpago longa; insígnia "Pegou o ritmo".
- **Mapas mentais** (tema nós): cada fase é um tema com tabela, linha de decisão e cartões como "galhos"; texto mínimo; checkpoint por fase.
- **Questões comentadas** (tema checklist): fases por assunto, 3 a 6 questões por fase, cada comentário com fonte; uma pegadinha resumindo o erro mais comum de cada fase; insígnia "Primeira resposta" após a primeira fase e "Missão cumprida" no fim.
- **Apoio das aulas** (tema play): uma fase por aula, com "o que a aula cobre", lei seca, caixas e espaço de anotações maior; checkpoint por aula.

Fase da capa: Dicas = 1, Resumo = 2, Mapas = 3, Questões = 4, Apoio = 5 (o selo da capa mostra "fase X de 5"; na versão livre não há fase).

## 7. Qualidade antes de entregar

- Releia cada artigo e súmula contra o texto oficial; corrija o que não bater.
- Confira o gabarito de cada questão e se só uma alternativa está certa.
- Nada de página quase vazia no meio do material, título órfão no pé, tabela cortada sem "(continuação)" ou texto saindo da caixa.
- Contraste: verde `#B5EFB3` só sobre azul-marinho ou como fundo de marca-texto; nunca texto verde sobre branco.
- Entregue o **PDF** e as páginas em **PNG separadas** (sem zip).

## 8. Se você estiver no repositório (Claude Code)

O molde já existe em `moldes/podconst-desafio-pdf/`. Não reescreva o visual: crie `conteudo/<id>.json` no formato do `conteudo/remedios.json` (campos no `README.md`), acrescente `{"id": "<id>", "conteudo": "<id>"}` ao `dados.json` e gere:

```
cd moldes/podconst-desafio-pdf
ln -sfn /opt/node-tools/node_modules node_modules
CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs <id>
```

Tem que sair ✓. Depois: conferir os PNGs, enviar o PDF, `python3 galeria/atualizar.py podconst-desafio-pdf <id>` para a Galeria do Líbero, remover o symlink `node_modules` e fazer commit.

## 9. Se você NÃO estiver no repositório

Crie um único arquivo HTML com uma `<section>` de 794 × 1123 px por página, `@page { size: A4; margin: 0 }`, Poppins do Google Fonts e a especificação acima; exporte em PDF A4 com fundos impressos (Chrome: Imprimir, margens Nenhuma, Gráficos de fundo ligado). Desenhe os ícones pequenos em SVG. Se não tiver a logo, escreva "PODCONST" em Poppins 800 azul `#006CFF` no lugar e avise.

## DADOS DO MATERIAL (troque aqui)

- Versão: [desafio (com módulo e fases) | livre (sem módulo, sem fases)]
- Selo (só na livre, opcional): [ex.: Revisão OAB 48]
- Tipo: [Dicas de Constitucional | Resumo de reta final | Mapas mentais | Questões comentadas | Apoio das aulas]
- Módulo (só na versão desafio): [01 a 05]
- Tema: [ex.: Remédios constitucionais]
- Título da capa (1 a 3 linhas): [ex.: Remédios / constitucionais]
- Subtítulo da capa: [uma frase]
- Fases (3 a 6): [ex.: 1. O mapa dos remédios; 2. Habeas corpus; 3. Mandado de segurança; ...]
- Material-base: [cole aqui o texto, a transcrição ou o link; se não houver, use só CF, leis e súmulas conferidas]
- Questões: [N autorais no estilo FGV | questões reais com banca, exame e ano]
- Próximo material (botão do fim): [ex.: Módulo 02 · Resumo de reta final]
