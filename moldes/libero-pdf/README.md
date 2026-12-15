# Libero PDF (@liberofilho) · PDF A4

Material em PDF A4 retrato na identidade do Carrossel Libero (base: `../libero-comum/identidade.mjs`). Primeiro material: **todas as teses já cobradas na 2ª fase de Constitucional, por matéria** (`teses-por-materia`).

Gerar: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Saída em `saida/<id>/`: `<id>.pdf` (o PDF de verdade, com texto selecionável e links no sumário), `1.png … N.png` (páginas a 1080 px de largura, para a galeria) e `painel.png`.

## Páginas
1. **Capa** (azul, anel vermelho): `capa.rotulo`, `capa.titulo` (linhas; `[[palavra]]` ganha caixa navy), `capa.sub`, `capa.ts` (px do título). Os números (teses, exames, peças, matérias) são contados sozinhos.
2. **Raio-X**: barras com quantas teses há em cada matéria (a maior em vermelho). Serve de sumário: o número da página e o link são preenchidos depois da paginação. Embaixo, "como ler" e a `fonte`.
3. **Conteúdo** (papel): cada matéria abre com uma faixa azul (número vazado, nome, `descricao`, contagem). Depois vêm os grupos de exame + peça, do exame mais recente ao mais antigo. A paginação é feita no navegador: um grupo que não cabe vai inteiro para a página seguinte, e a faixa da matéria nunca fica sozinha no pé da página.
4. **Índice por exame**: exame, peça e quantas teses dele há no PDF.

## dados.json
Lista de materiais: `{ id, titulo, capa, fonte, materias: [{id, nome, descricao}], teses: [{exame (número), peca, materia (id), tese, artigo}] }`.

Regras do conteúdo das teses:
- Fonte: tabelas "Principais Teses" do Livro de Prática Constitucional (Drive do autor) e padrões de resposta da FGV para os exames 32 a 46 (os mesmos dos carrosséis `teses-*` do Carrossel Libero). Não invente tese nem artigo; `artigo` vazio quando a fonte não traz.
- Exames conferidos um a um nos padrões de resposta da FGV (1 a 46, no Drive do autor e em oab.fgv.br). As tabelas do Livro estão com o número errado em vários exames; os certos são: Ação Popular 6, 18, 25, 28, 31, 37 e 44; MS 15, 23 e 29 (não 14, 22 e 28); MS coletivo 24 e 39; MI coletivo 22 e 38; ACP 21; o exame 5 aceitou procedimento comum ou MS.
- Reaplicação: a do XXV em Porto Alegre foi ADPF (lei municipal contra imigrantes) e entra como `"peca": "ADPF (reaplicação)"`. A do XX em Porto Velho foi MS (vaga em creche) e não entrou.
- Cada tese vai para a matéria em que se apoia (competência → Organização do Estado; art. 37 → Administração; art. 5º → Direitos individuais; cabimento, controle difuso e omissão → Controle e processo).

## Simulado autoral (`tipo: "simulado"`)
Prova da 2ª fase no modelo da FGV, em dois PDFs: `parte: "prova"` (capa com @liberofilho, instruções, peça, 2 folhas de rascunho numeradas, uma página por questão com itens A/B e linhas, CTA "me segue, gabarito em breve") e `parte: "gabarito"` (capa escura, gabarito comentado e distribuição dos pontos, paginados sozinhos, e CTA). As duas entradas do `dados.json` apontam para o mesmo `conteudo`: `simulados/<conteudo>.json` com `capa`, `capaGabarito`, `instrucoes`, `aviso`, `peca {inspirado, enunciado[], obs, gabarito[], pontos[]}`, `questoes[{tema, enunciado[], itens[{letra, texto, valor}], gabarito[], pontos[]}]`, `cta`, `ctaGabarito`. Em `pontos`, `{grupo}` abre um grupo da tabela e `{item, valor}` é uma linha (valores como na FGV: "0,00/0,10/0,20"). Visual em `simulado.mjs`.

## Dicas de revisão (`tipo: "dicas"`)
Caderno de dicas por disciplina (primeiro: `enam-dicas-dh-humanistica`, ENAM 2026.1, Direitos Humanos e Formação Humanística). Visual em `dicas.mjs`: capa azul (`capa.rotulo`, `capa.titulo`, `capa.sub`, `capa.autor`; os números são contados sozinhos), mapa das dicas com página e link, faixa azul abrindo cada disciplina (sempre em página nova), um cartão por dica e CTA (`cta.titulo`, `cta.texto`). Campos: `cabecalho` (topo das páginas), `fonte`, `disciplinas: [{id, nome, descricao, dicas: [{n, tema, dica, explicacao, fonte, enam}]}]`. O texto das dicas vem do caderno do autor; `tema` é o rótulo curto do mapa. Com muitas dicas (ex.: 39), use `mapaColunas: true`: o mapa vira 2 colunas de jornal mais compactas e uma disciplina pode continuar na coluna seguinte.

## Resumo didático (`tipo: "resumo"`)
Resumo de uma matéria na identidade do Carrossel Libero com os elementos didáticos do Concurso PDF (primeiros: `resumo-tributario-oab` e `resumo-administrativo-oab`, 1ª fase da OAB). Visual em `resumo.mjs`: capa azul (`capa.rotulo`, `capa.titulo` com `[[caixa]]`, `capa.ts`, `capa.sub`, `capa.autor`, `capa.selos` opcional; os números de temas, tabelas, pegadinhas e questões são contados sozinhos, ou `capa.numeros: [[n, rótulo]]`), mapa do resumo (`mapaTitulo`, `mapaTexto`, `comoLer`; cada tema e cada subtítulo com página e link), faixa azul abrindo cada tema **sempre em página nova** e CTA (`cta.titulo`, `cta.texto`, `cta.passos[]`, `cta.botao`). Topo das páginas: `cabecalho` + nome do tema.

Campos: `temas: [{id, nome, ts (px do nome na faixa), descricao, rotulo (incidência qualitativa: "cai muito", "clássico da FGV"; nunca número inventado), base (chip com a legislação), blocos: [...]}]`. Cada bloco tem `t`:
- `sub` {titulo, texto?}: subtítulo numerado (1.1, 1.2…), entra no mapa e nunca fica sozinho no pé da página.
- `texto` {titulo?, texto (string ou lista de parágrafos)}.
- `tabela` {titulo?, colunas[], linhas[[…]], larguras[] (proporções), px?, nota?}: a 1ª coluna sai em azul; se não couber, é dividida entre linhas e continua na página seguinte com o cabeçalho repetido.
- `cai` {rotulo? (padrão "Cai muito"), titulo, texto?, itens?[]}: quadro vermelho de incidência.
- `macete` {sigla, titulo?, itens[[letra, significado]], colunas?, ts?, min?, texto?}: quadro escuro com a sigla gigante.
- `pegadinha` {titulo?, errado, certo, texto?}: "a alternativa diz" (riscado) x "o certo é".
- `etapas` {titulo?, etapas[{nome, texto}], horizontal?}: fluxo numerado (vertical ou em linha).
- `artigo` {fonte, literal (string ou lista), traducao}: lei seca **literal** (copie da fonte oficial) + tradução.
- `versus` {titulo?, a {titulo, itens[]}, b {titulo, itens[]}}: comparativo em duas colunas com o X vermelho.
- `analogia` {rotulo? (padrão "Na vida real"; lista = linhas), texto}.
- `lista` {titulo?, itens[], colunas (1 ou 2)}: checklist.
- `novidade` {titulo, fonte?, texto?, itens?[]}: mudança legislativa recente.
- `questao` {tema, enunciado, alternativas[4], gabarito (A–D), comentario}: questão autoral estilo FGV com gabarito comentado (numerada sozinha).
- `duas` {blocos[2], larguras?}: dois blocos lado a lado.

Texto: `**negrito**` e `[[caixa]]`. A paginação é no navegador (como nos outros tipos) e o render avisa se um bloco for maior que a página. Os dois resumos da OAB têm 22 páginas; para mexer no conteúdo sem estourar páginas, confira os vãos no pé das páginas antes de acrescentar blocos.
