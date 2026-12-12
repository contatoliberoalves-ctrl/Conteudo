# Revisão Gabaritada (1ª fase OAB) · PDF A4

Remake dos materiais "Revisão Gabaritada" do Canva do Líbero (série "<MATÉRIA> - Revisão Gabaritada (Parte II)", jun/2023), ampliados e mais didáticos. Identidade: Carrossel Libero (Big Shoulders + Schibsted Grotesk, granulado, anéis, faixa com número vazado) nas cores da plataforma Mentoria com Líbero (verde-petróleo `#0C3842`, `#0C716F`, menta `#7FD8C6`, papel `#F3F8F7`). Os materiais da Ética Gabaritada **não** entram aqui.

Gerar: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Saída: `saida/<id>/<arquivo>.pdf`, `1.png … N.png` e `painel.png`. A foto da capa (`fotos/libero-capa.png`, recorte-0547) fica fora do git.

`dados.json`: lista `{id, conteudo}`; o conteúdo de cada matéria fica em `conteudo/<id>.json`:
`{id, nome, arquivo, capa: {pre, titulo[], ts, sub, chips[], foto}, aviso, fim, blocos: [...]}`.

Páginas fixas: capa, "como usar + sumário" (páginas preenchidas sozinhas) e fechamento. O resto corre pelas páginas: blocos que não cabem vão para a próxima; tabelas e linhas do tempo se dividem por linha ("continuação"); títulos e faixas não ficam sozinhos no pé.

Blocos (`tipo`): `secao` {n, titulo, sub} · `titulo` {texto} · `texto` {titulo, texto[]} · `dica` {itens[]} (numeradas no material inteiro) · `jacaiu` {titulo, texto[]} · `pegadinha` {rotulo, texto[]} · `lei` {ref, texto (literal), traducao} · `mnemonico` {titulo, itens: [[letra, palavra, explicação]]} · `tabela` {titulo, cab[], linhas[][], larguras[], nota} · `comparar` {titulo, lados: [{nome, sub, itens[]}]} · `linha` {titulo, fases: [{nome, passos[]}]} · `cartoes` {colunas, itens: [{titulo, texto, ref}]} · `resumo` {titulo, itens[]} · `questao` {fonte, enunciado[], opcoes[], gabarito, comentario}.
Marcação: `**negrito**`, `[[marca-texto]]`, `{{vermelho}}`.

Regras: não invente jurisprudência, súmula nem estatística; questões autorais levam `"fonte": "Questão autoral no estilo FGV"`. Sem travessões.
