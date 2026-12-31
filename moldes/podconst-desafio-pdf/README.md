# PodConst · Desafio Reta Final OAB 48 · PDF A4

Materiais do desafio (Natália Valença e Líbero Filho): **dicas, resumo de reta final, mapas mentais, questões comentadas e apoio das aulas**. Capa no visual das capas do kit (`moldes/podconst/desafio48/`), miolo com a didática dos materiais de concurso do Líbero (motor de paginação da Revisão Gabaritada). Identidade: Poppins; azul-marinho `#101F43`, azul `#006CFF`, branco e verde `#B5EFB3` (com tons de apoio: `#EAF2FF`, `#EEFBEE`, laranja só na Pegadinha).

Gerar: `node render.mjs [id]` (nuvem: `ln -sfn /opt/node-tools/node_modules node_modules && CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Saída: `saida/<id>/<arquivo>.pdf`, `1.png … N.png` e `painel.png`. O script termina com ✓; com `!`, algum bloco é maior que uma página: divida-o.

Arquivos: a logo vai em `marca/podconst-crop.png` (fora do git, ver `marca/LEIA.md`); as insígnias do kit ficam em `assets/`.

`dados.json`: lista `{id, conteudo}`; cada material em `conteudo/<id>.json`:
`{id, nome, arquivo, capa: {tema, fase, fases, modulo, pre, titulo[], ts, sub, chips[], estilo}, missao, comoUsar, aviso, fim, proxima, blocos: [...]}`.
- `capa.tema`: `dicas`, `resumo`, `mapas`, `questoes`, `apoio` (só informativo; a capa não tem ícone).
- `capa.fase` / `fases`: selo "fase X de 5" no pé da capa e "fase n de total" em cada capítulo (`capa.trilha: false` tira o selo). Fase ímpar sai com capa azul-marinho, par com capa branca (ou force `estilo: "escuro" | "claro"`).
- `capa.titulo`: 1 a 3 linhas; a última sai em verde (em azul na capa clara). Diminui sozinho se não couber.
- `missao`: frase da página "Sua missão neste material". `comoUsar`: troca os 4 passos (`[[titulo, texto], ...]`). `proxima`: texto do botão "Próxima fase" no fim.

**Versão livre** (`"modo": "livre"`), para outros PDFs: capa sem módulo, sem fase e sem selo de progresso; capítulos viram "Parte 01" sem trilha; sumário em vez de "Mapa das fases"; fim sem "Próxima fase" (o botão, se houver `proxima`, diz "A seguir"). `"selo"` troca o texto "Desafio Reta Final · OAB 48" da capa, do cabeçalho e do fim. Exemplo: `conteudo/remedios-livre.json`.

A capa não tem símbolo: é tipográfica (título do meio para baixo, última linha em verde), sobre azul-marinho com grade e brilho azul.

Páginas fixas: capa, "Sua missão + Mapa das fases" (sumário com páginas preenchidas sozinhas) e fim ("Missão cumprida"). O resto corre pelas páginas: blocos que não cabem vão para a próxima; tabelas, linhas e revisões se dividem por linha ("continuação"); títulos e fases não ficam sozinhos no pé.

Blocos (`tipo`):
- `secao` {n, titulo, sub}: abre uma fase (faixa azul-marinho, número no círculo azul, "fase n de total"; na versão livre, "Parte n" sem contagem).
- `titulo` {texto} · `texto` {titulo, texto[]}
- `dica` {itens[]}: numeradas no material inteiro.
- `regra` {texto[], ref} · `pegadinha` {texto[], rotulo} · `exemplo` {texto[], rotulo}
- `lei` {ref, texto (literal), traducao}
- `radar` {titulo, texto[]}: "como o tema costuma aparecer" (sem citar prova). `jacaiu` {titulo, texto[]}: só com o exame conferido.
- `mnemonico` {titulo, itens: [[letra, palavra, explicação]]}
- `tabela` {titulo, cab[], linhas[][], larguras[], nota} · `comparar` {titulo, lados: [{nome, sub, itens[]}]} · `linha` {titulo, fases: [{nome, passos[]}]} · `cartoes` {colunas, itens: [{titulo, texto, ref}]}
- `resumo` {titulo, itens[]} · `questao` {fonte, enunciado[], opcoes[], gabarito, comentario}
- `checkpoint` {titulo, itens[]} · `insignia` {id: primeira-resposta | pegou-o-ritmo | radar-constitucional | missao-cumprida, nome, texto} · `anotacoes` {titulo, linhas}

Marcação: `**negrito**`, `[[marca-texto verde]]`, `{{vermelho}}`, `_itálico_`.

Regras: não invente jurisprudência, súmula, estatística nem "já caiu"; lei seca copiada do texto oficial; questões autorais com `"fonte": "Questão autoral no estilo FGV"`. Sem travessões. O prompt completo para replicar está em `PROMPT.md`.
