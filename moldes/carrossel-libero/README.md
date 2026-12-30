# Carrossel Libero (@liberofilho)

Carrossel do perfil pessoal do autor. Os slides têm 1080×1350 e usam os fundos `blue`, `light` e `dark`, com textura granulada. Títulos em Big Shoulders Display 900, em caixa alta; texto em Schibsted Grotesk. O tom é didático e bem-humorado, com analogias ("praga/dedetizador", "soneca/despertador") e falando direto com "você".

- `template.mjs`: visual. Não mexa para gerar posts.
- `render.mjs`: gera `saida/<id>/1.png … N.png` e `painel.png`. Diminui título e corpo até caberem e avisa quando o texto passa da área, encosta na foto, nos anéis ou no rodapé, ou quando há 3 fundos iguais seguidos.
- `dados.json`: um objeto por carrossel (`id`, `titulo`, `tema`, `slides`, e opcionais `pontes` e `inspiracao`, o post antigo que serviu de base).
- `fotos/`: fotos do molde, fora do git. Sem a foto aqui, o render procura em `../carrossel-explicativo/fotos/`.

Gerar: `node render.mjs [id]`. No ambiente em nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`.

## Slides

Todos têm `tipo` e `tema` (`blue`, `light` ou `dark`; nunca 3 iguais seguidos). Todos aceitam os opcionais `kicker`, `aneis` (anéis vermelhos nos cantos: `true`, ou `"baixo"` para o anel da esquerda mais embaixo), `fundoTexto` (tema repetido ao fundo) e `ts` (tamanho fixo do título). Nos textos, `**negrito**` sai em 800 (use em 1 a 3 trechos por slide). Nos títulos, `[[palavra]]` coloca a palavra numa caixa sólida.

| tipo | campos |
|---|---|
| `capa` | `pre` (pergunta ou pré-título), `titulo` (linhas), `foto` (opcional: foto do autor em tela cheia, com degradê e texto embaixo), `imagem` (opcional: foto de banco em `imagens/`, em tela cheia com véu azul e o título por cima; com `"imagemModo": "cartao"`, vira um cartão com moldura branca no alto), `imagemPos` (enquadramento, ex.: `"center top"`), `texto` (subtítulo opcional). Sem `foto` nem `imagem`, a capa é só tipográfica. |
| `teses` | `exame` (ficha, ex.: "OAB 43"), `kicker`, `titulo` (opcional), `caso` (o caso em uma frase), `itens` (`{tese, artigo}` ou texto), `corpo` (px) |
| `texto` | `titulo`, `texto` (parágrafos), `palavra` (palavra-chave vertical na borda; lista = 2 colunas), `palavraLado` (`"esquerda"` ou `"direita"`), `corpo` (px) |
| `impacto` | `titulo` (frase no bloco sólido), `sub` (subtítulo de 60px) |
| `lei` | `titulo`, `citacao` (texto da lei, **literal**), `traducao` |
| `lista` | `titulo`, `itens`, `riscado` (itens riscados em vermelho, ex.: "Troque:"), `marcador` (`"num"`, `"romano"` ou `"letra"`), `inicio` (continua a contagem: `1` começa em 02/II/b) |
| `frases` | `titulo`, `frases` (cada uma numa etiqueta, entre aspas) |
| `enunciado` | `kicker` (ex.: "Caso 01 · Enunciado (1/2)"), `texto` (parágrafos do caso, numa folha branca com borda azul), `corpo` (px; 36 cabe ~700 caracteres) |
| `questao` | `kicker` ("Pergunta 1 de 5"), `titulo` (o tema: Endereçamento, Partes, Teses, Pedidos), `pergunta`, `opcoes` (A–D), `corpo`, `carimbo` (linhas de um carimbo vermelho no canto, ex.: "Gabarito em recurso"; `carimboY`, `tcarimbo`) |
| `gabarito` | `kicker`, `titulo`, `itens: [{tema, letra, texto, artigo}]` (uma linha por pergunta, com a letra certa) |
| `retratos` | `titulo`, `pessoas` (`[{foto, nome, nota, fotoPos}]`, 2 a 4 fotos redondas do rosto em `fotos/`), `texto`, `corpo`, `fonte` (crédito pequeno no pé). Para mostrar quem ocupa um cargo |
| `grafico` | `horizontal` (barras deitadas com o nome inteiro; `colRotulo`), `titulo`, `kicker`, `itens` (`[{rotulo, valor, texto, destaque}]`: gráfico de colunas, `valor` em %, a destacada em vermelho), `texto` (abaixo do gráfico), `gh` (altura), `corpo` |
| `balao` | `titulo` (opcional), `texto` (card de mensagem com três bolinhas) |
| `mudanca` | mudança de gabarito ou de lei: `chip` (ex.: "Peça", "Questão 1-B"), `kicker`, `titulo`, `de` (texto riscado em vermelho; com `~~...~~`, risca só esses trechos; sem `de`, só o definitivo), `para`, `rotulos` (padrão `["Preliminar", "Definitivo"]`), `texto`, `tc` (px do cartão), `corpo` |
| `comparar` | duas colunas com "VS": `lados` [{nome, sub}], `linhas` [{rotulo, a, b}], `corpo` |
| `acoes` | 2×2 blocos com sigla gigante: `itens` [{sigla, quando, ref, cor: azul/navy/vermelho}] |
| `grupos` | número gigante com ícone (pessoa, mesa, entidade): `itens` [{numero, rotulo, icone, itens, especial[]}], `legenda` [azul, vermelho] |
| `fluxo` | fluxograma de decisão: `itens` [{pergunta, resposta, cor}] (SIM → resposta, NÃO desce) |
| `acerto` | erro x acerto: `itens` [{errado, certo}] |
| `mapa` | linha do tempo em linha de metrô que atravessa **2 slides seguidos** (`parte`: 1 e 2): `kicker`, `titulo`, `linhaY`, `cw` (largura dos cartões, padrão 300), `corpo`. As estações ficam no carrossel, em `mapa: {etapas: [{data, quem, texto, lado: pro/contra/neutro}], pro, contra}` (azul, vermelho ou cinza; a legenda sai na parte 1); metade em cada parte, cartões alternando acima e abaixo; a última ganha "Você está aqui". Para "vai e vem" de decisões |
| `cta` | `titulo`, `texto`, `botao` (ex.: "Comente #DICA", "Seguir @liberofilho"), `foto` (opcional: polaroide à direita; `fotoFit: "contain"` para foto de produto, como o livro), `print` (opcional: print de tela em `fotos/`, ex.: o botão "Assinar" do perfil) e `destaque` (`[x, y, largura, altura]` em % do print: anel vermelho em volta do ponto) e `centro` (`true`: título, texto e botão centralizados, sem foto), `qr` (QR code em `assets/`, numa polaroide à direita, com `link` escrito embaixo e "Aponte a câmera"; `qrY`). O QR dos recursos do Método VDE é `assets/qr-recursos-vde.png` |

## Estilos de capa

**Preferências do autor (dez/2026):** não usar a capa `manchete` (jornal "O Libero"), de que ele não gosta; não repetir `carimbo` (já virou genérica). Capa com foto: a foto tem que ser do tema (ex.: PRF numa notícia de segurança), não um prédio genérico. Prefira criar um elemento visual do assunto.

Para cada tipo de post ter cara própria, a `capa` aceita `"estilo"` (sem estilo, é a capa de sempre: tipográfica ou com foto/imagem):

| estilo | para | campos |
|---|---|---|
| `teses` | série "Teses que caíram na <peça>" | `rotulo` ("Teses que caíram na"/"no"), `titulo` (sigla ou nome da peça), `nome` (linha de baixo), `exames` (fichas "OAB 43"…; o carimbo JÁ CAIU conta quantas) |
| `numero` | listas ("3 erros…") | `numero` (vazado gigante), `kicker`, `titulo`, `texto`, `tn` (px do número) |
| `versus` | comparações | `lados` (2 textos; aceita `[[caixa]]`), `kicker`, `texto` |
| `pergunta` | quiz, verdadeiro ou falso | `kicker`, `titulo`, `texto`, `opcoes` (botões, ex.: `["Sim", "Não"]`) |
| `mira` | "nunca mais erre X": uma palavra no centro de um alvo vermelho | `pre` (etiqueta branca no alto), `titulo` (1 palavra, gigante na cruz da mira), `opcoes` (até 4 etiquetas em volta do alvo), `texto` (opcional, no pé), `miraY`, `ts`, `tp`. Pouco texto: nada além disso |
| `semana` | notícia de escala/jornada: a semana em quadrinhos (D S T Q Q S S), linha antiga riscada e a nova | `kicker`, `titulo` (curto, `[[destaque]]`), `linhas` (até 3: `rotulo`, `folgas` = índices 0–6 dos dias de folga, `riscar`), `carimbo` (opcional, carimbo vermelho no canto, 1–2 linhas), `texto` (opcional) |
| `agenda` | programação do dia (lives, aulas) | `kicker`, `titulo` (ex.: `[[Hoje]]`; `ts` px), `aulas` (`[{hora, titulo, etiqueta, cor}]`: horário num bloco branco, título e etiqueta vermelha, ou navy com `cor: "navy"`; `ti` = px dos títulos), `texto` (ex.: "Passe para o lado…") |
| `bolao` | brincadeira de cartela (tela única) | `pre`, `titulo`, `itens` (9 × `{texto, pontos}`), `texto` (pergunta do pé), `ts`, `tc` (px do texto dos quadrados) |
| `alerta` | aviso oficial, comunicado, cancelamento | `pre` (etiqueta branca), `titulo` (`[[caixa]]` vermelha), `texto`, `fita` (texto das fitas de atenção), `ts`. Fundo navy com fitas listradas e triângulo de alerta |
| `urna` | aviso de eleição (local de votação, título, prazo do TSE) | `pre`, `titulo` (`[[caixa]]` vermelha), `ts`, `tela` (linhas na tela da urna; a 1ª é o cabeçalho, aceita `~~riscado~~` e `[[destaque]]`), `texto` (frase abaixo da urna), `urnaY`. Fundo azul com a urna eletrônica desenhada e um pino de mapa |
| `posse` | mudança de data de posse, mandato ou eleição (elemento político) | `pre`, `titulo` (`[[caixa]]` vermelha), `ts`, `antes` e `depois` (`{dia, mes, ano}`: duas folhinhas de calendário, a antiga riscada), `calY`, `texto` (opcional, no pé). Fundo azul com a faixa presidencial verde e amarela atravessando e o medalhão no meio |
| `distrital` | reforma eleitoral, voto distrital, sistema de votação | `pre`, `titulo` (`[[caixa]]` vermelha), `ts`, `votos` (2 × `{rotulo, texto}`: cartões numerados 1 e 2), `mapaY` (topo da colmeia de distritos), `cartoesY`, `distrito` ([linha, coluna] do hexágono vermelho com o pino "seu distrito"), `texto`; com `foto` (recorte PNG em `fotos/`, `fotoH`, `fotoX`), a pessoa entra à direita e os cartões empilham à esquerda |
| `mesa` | eleição da Mesa, presidência da Câmara/Senado, reeleição (fundo navy) | `pre` (pílula vermelha), `titulo` (`[[caixa]]` azul), `ts`, `foto` (foto oficial em `fotos/`, entra num círculo com anel vermelho no lugar da presidência), `fotoPos`, `cadeiras` (padrão 81, o Senado), `linha` (`[{periodo, nome, marca: ok/x/?}]`: cartões da linha do tempo no pé; o `?` sai em branco com borda amarela) |
| `encerrada` | urna fechada, votação encerrada (tela única, fundo navy) | `pre`, `titulo` (`[[caixa]]` vermelha), `ts`, `tela` (texto da tela desligada, padrão "FIM"), `lacre` (fita vermelha), `estadosRotulo`, `estados` (siglas em etiquetas), `texto`, `urnaY`. Urna desligada com fita de lacre e cadeado |
| `situacoes` | "como fica": regra ou decisão em 2–3 casos (tela única) | `pre`, `titulo`, `ts`, `itens` (`[{icone: cadeado/relogio/check/x, cor: vermelho/verde/azul, rotulo, titulo, texto}]`: cartões brancos com borda colorida), `tc` (px do título dos cartões), `cardsY`, `texto` (nota no pé) |
| `eleito` | resultado de eleição, "presidente eleito" (tela única, fundo branco) | `pre`, `rotulo`, `tr`, `nome` (linhas em caixas azuis), `ts`, `foto` (recorte PNG), `fotoH`, `fotoProp` (largura/altura do recorte), `fotoCx`, `discoY`, `texto`, `textoW`, `credito`. Círculo azul com anel vermelho do tamanho da foto; a cabeça sai por cima |
| `convite` | convite, aula gratuita, grupo, parceria (tela única) | `alerta` (selo vermelho), `titulo`, `ts`, `cartao` {`titulo`, `texto`}, `selo` (canhoto do ingresso), `logo` (arquivo em `fotos/`), `parceria`, `cta` {`texto`, `tag`}, `cartaoY`; com `foto` (recorte PNG), a pessoa entra à direita (`fotoX`, `fotoH`). Ingresso branco com picote sobre o azul e comentário com a hashtag |
| `cartaz` | convite em fundo escuro (tema `dark`, combina com `aneis`) | `pre` (pílula vermelha), `titulo` (`[[...]]` sai em azul-claro), `ts`, `faixa` (assunto em faixa azul), `texto`, `vazado` (palavra vazada ao fundo), `logo` (versão branca, no alto com "@liberofilho ×"), `cta` {`texto`, `tag`}, `ctaY`, `foto` (recorte com borda esquerda esfumada), `fotoX`, `fotoH` |
| `bilhete` | convite em fundo claro (tema `light`) | `alerta`, `titulo`, `ts`, `texto`, `carimbo` (2 linhas do carimbo redondo), `carimboY`, `logo`, `parceria`, `cta` {`texto`, `tag`, `usuario`}, `ctaY`. Papel quadriculado, bilhete preso com fitas e comentário do Insta com a hashtag |
| `frase` | frase motivacional (tela única) | `kicker`, `titulo` (`{{palavra}}` sai se preenchendo, de contorno a cheia; `[[caixa]]` em vermelho), `ts`, `tituloY`, `assinatura`. Fundo de amanhecer (navy → azul) com sol vermelho e anéis nascendo no pé, aspas vazadas |
| `ruido` | frases negativas repetidas e apagadas ao fundo, com uma frase de esperança no meio (tela única) | `ruido` (frases do fundo), `titulo` (`[[...]]` em azul-claro), `ref` (etiqueta azul, ex.: "Jesus · Marcos 5:36"), `ts`, `tr` |
| `carimbo` | tema que "derruba" algo (controle, nulidade, revogação): papel, uma lei no Diário Oficial inclinada com carimbo vermelho | `pre`, `titulo` (`[[caixa]]` azul), `ts`, `lei`, `carimbo`, `chips`, `folhaY` |
| `teclas` | frase motivacional em 9 teclas de teclado mecânico, grade 3×3 sobre papel granulado (tela única) | `fundo` (`off`, `navy` ou `azul`), `teclas` (9 × `{t, cor}`; cores `azul`, `off`, `navy`, `vidro`, `vermelho`), `tt` (px máximo da palavra) |
| `suave` | frase emocional, mais leve, na identidade do perfil (tela única) | `variante`: `off` (off-white, anel vermelho fino no canto), `claro` (azul bem claro, `vazado` gigante ao fundo), `azul` (degradê azul → azul-claro com granulado `assets/grao.png`, `grao` = opacidade; frase branca centralizada), `vertical` (off-white, `vertical` = palavra vertical clarinha na borda, frase à direita e anel vermelho no pé; `tv`). `titulo` com `[[palavra]]` em destaque, `kicker`, `ts`. Big Shoulders, navy/azul e vermelho só no detalhe |
| `gabarito` | mudança de gabarito, retificação, errata | `pre`, `titulo` (`[[caixa]]` vermelha), `ts`, `texto`, `folha` {`titulo`, `materia`, `antes`}, `linhas` (`[{rotulo, texto, ok}]`: `~~riscado~~` em cinza com traço vermelho, `{{novo}}` em vermelho, `ok` põe o visto), `tl` (px das linhas), `carimbo` (padrão "Definitivo"), `carimboY`, `carimboX`, `tc`, `folhaY`. Folha do padrão de resposta corrigida à caneta, carimbo "Preliminar" riscado e "Definitivo" por cima |
| `distintivo` | segurança pública, polícia, crime organizado | `pre`, `titulo` (`[[caixa]]` vermelha), `ts`, `escudo` (linhas no escudo, ex.: `["EC", "142"]`), `escudoSub`, `fita` (texto da fita de isolamento), `chips`, `escudoY`. Fundo navy com o clarão vermelho e azul do giroflex, escudo azul com a sirene 3D e fita listrada |
| `formulario` | pedido, reclamação ou requerimento online (Ouvidoria, protocolo) | `pre`, `titulo` (`[[caixa]]` vermelha), `ts`, `url`, `janela` (título do formulário), `campos` (`[{rotulo, valor}]`: caixas de seleção preenchidas), `botao`, `carimbo` (linhas do carimbo vermelho, ex.: prazo), `carimboX`, `carimboY`, `formY`. Janela de navegador branca com o cursor no botão "Enviar" |
| `material` | material grátis / PDF para comentar e receber (tela única) | `pre` (pílula vermelha), `titulo` (`[[caixa]]` vermelha), `ts`, `paginas` (imagens em `imagens/`, a 1ª é a capa da frente; as outras abrem em leque atrás), `leqY`, `selo` (linhas do selo amarelo), `seloX`, `comentario` {`texto`, `tag`} (caixa de comentário do Insta com a hashtag), `comY`, `tt` |
| `vaivem` | decisão que vai e volta (diplomado/suspenso, liminar derrubada) | `imagem` (em `imagens/`) ou `foto`, `imagemPos`, `fotoH` (foto só no alto, em px, fundindo no navy; sem ele, tela cheia), `carimbos` (`[{texto, cor: azul/vermelho/navy}]`, presos por setas de ida e volta no alto à esquerda; `carimboY`, `tc`), `pre` (etiqueta vermelha), `titulo` (`[[caixa]]` vermelha), `ts` |
| `contagem` | "o que mais cai", temas recorrentes: folha de apuração presa com fita, um tema por linha com risquinhos de contagem à mão e a nota `n/total` circulada | `linhas` (até 6: `{tema, n}`), `total` (padrão 10), `rotulo`, `cabecalho`, `periodo` (canto, à mão), `oculto` (`true`: temas viram tarjas pretas e as notas "?", para não entregar o resultado na capa), `nota` (à mão, amarela), `pre`, `titulo` (`[[caixa]]` navy), `ts`, `texto`, `folhaY`, `tl`, `colTema` |
| `manchete` | dados, notícias, rankings | `edicao`, `secao` (cabeçalho do jornal "O Libero"), `kicker`, `titulo`, `texto` (linha fina) |
| `cantos` | comparação sobre uma foto em tela cheia (montagem de IA) | `imagem` ou `foto`, `cima` (linhas no alto à esquerda), `pre` (etiqueta branca logo abaixo), `selo` (bola vermelha, ex.: "x"; `seloPos` [x, y]), `baixo` (linhas embaixo à esquerda), `tc`/`tb` (px), `base` (distância do rodapé). Deixe o rosto livre à direita |
| `ringue` | treta entre duas pessoas e um terceiro no meio (eleições, disputas) | `pre` (etiqueta), `titulo` (curto, no alto), `esquerda`/`direita` (`{img, h, x, y}`: recortes PNG sem fundo em `fotos/`, `h` = altura em px), `centro` (`{img, x, y, tam}`: círculo PB), `carimbo` (texto vermelho sob o círculo). Para recortar: `rembg` (sessão `u2net_human_seg`) |
| `apuracao` | eleições e resultados (placar de TV) | `pre` (com bolinha vermelha "ao vivo"), `titulo`, `meta` (% da marca vermelha nas barras, padrão 50), `metaTexto`, `max` (% da barra cheia, padrão 60), `candidatos` (`[{foto, nome, partido, pct, anulado, carimbo, carimboX}]`: fotos quadradas do rosto em `fotos/`), `placarY` |
| `trunfo` | cargos e poderes ("o que o presidente pode"), em cartas de jogo de super-herói | `pre`, `titulo`, `texto` (linha abaixo do título), `cartas` (`[{nome, foto, numero, fotoPos}]`: 1 no centro ou 2 inclinadas; sem `foto` sai a silhueta com "?"; fotos verticais do rosto em `fotos/`), `atributos` (`[[rótulo, valor]]`, 4 linhas; valor 0 em vermelho), `cartaRotulo` (padrão "PRESIDENTE"), `cartasY`, `ts` |
| `autoral` | "Qual é a peça?" com caso autoral e um personagem/famoso na capa | `tema` (`blue` azul ou `dark` escuro), `kicker` ("Qual é a peça?", em itálico entre dois fios), `titulo` ("Autoral"; fica atrás da cabeça), `ts` (~280), `tituloY`, `recorte` (`{img, h, x}`: PNG sem fundo em `fotos/`, feito com `python3 recortar_pessoa.py <foto> fotos/<nome>.png [x1 y1 x2 y2]`), `nome` (ficha "Personagem do caso", opcional; `nomeRotulo` troca o rótulo), `selo` (etiqueta vermelha opcional), `rodape` (linha no pé, opcional). Depois da capa: `enunciado` em 1 ou 2 slides (o último com `rodape: "Qual é a peça?"`) e `cta` centralizado |
| `queda` | dado que despencou ou ranking (reprovação, temas por matéria); `horizontal: true` põe as barras deitadas com o nome inteiro à esquerda (`colRotulo`, `alturaBarra`, `gapBarras`) | `selo` (bloco vermelho, ex.: "OAB 47") + `pre` (tira navy ao lado, inclinada), `titulo` (`[[caixa]]` vermelha), `ts`, `numero` (gigante), `tn`, `rotulo`, `barras` (`[{rotulo, valor, texto, destaque}]`: colunas no pé, a destacada em vermelho), `graficoY`, `graficoH` |
| `memepreso` | projeto de lei ou polêmica sobre internet, humor e redes ("meme pode dar cadeia?") | `pre` (pílula), `titulo` (`[[caixa]]` vermelha), `ts`, `post` {`usuario`, `img` (objeto 3D em `assets/`, ex.: `clown_face.png`), `cima`/`baixo` (legenda de meme em Impact), `fundo`, `curtidas`, `legenda`, `h`, `tm`, `tamImg`}, `carimbo` (linhas do carimbo vermelho), `carimboX`, `carimboY`, `cartaoY`, `grades` (x das barras da cela). Post do Insta atrás das grades |
| `noticia` | notícia (post de 1 slide ou capa de carrossel) | `foto` (print/foto da notícia em `fotos/`), `fotoPos`, `fotoH` (altura da foto, padrão 760), `etiqueta` (padrão "Notícia urgente"), `titulo` (manchete; `[[nome]]` em caixa vermelha), `texto` (linha fina), `fonte`, `ts` |
| `meme` | meme de tela única: fundo escuro, legenda em texto corrido em cima e a foto inteira embaixo | `foto` (em `fotos/`), `titulo` (a legenda), `ts` (px, padrão 56) |
| `urgente` | plantão de TV: foto em tela cheia, selo "Urgente" e tarja de manchete | `foto`, `fotoPos`, `selo`, `rotulo` (padrão "Plantão Constitucional"), `titulo` (`[[nome]]` em caixa azul), `letreiro` (texto do pé), `hora`, `ts` |
| `produto` | divulgar livro/material (ex.: Vadão Constitucional) | `pre`, `titulo`, `ts`, `largura` (px da coluna do título), `texto`, `produto` (`{img, h, x, y, rot}`: PNG sem fundo em `fotos/`), `selo` (bola vermelha, lista de linhas; `seloX`, `seloY`), `hashtag` (balão "Comente #X" no pé), `semArraste` (post de 1 slide) |
| `plenario` | composição de tribunal (TSE, STF…) | `pre`, `titulo`, `ts`, `assentos` (`[{foto, grupo}]`: fotos quadradas do rosto em `fotos/`, dispostas num arco como cadeiras), `grupos` (`{nome: cor}`; cores `vermelho`, `branco`, `claro`, `navy`; vira a legenda), `numero` (vazado no meio do arco) e `numeroTexto`, `raio`, `arcoY`, `diam` |
| `treino` | série "Vamos treinar estrutura de peças?" | `kicker`, `titulo` (use `[[caixa]]`), `etapas` (itens da folha com caixinha para marcar), `caso` (carimbo vermelho), `folha`/`folhaDir` (cabeçalho da folha), `folhaY`, `folhaH`, `ts` |

Os posts da série de teses têm `"serie": "teses"` e usam a tabela "Principais Teses" do Livro de Prática Constitucional, conferida com os gabaritos da FGV (exames 32 a 46).

## Fotos de banco de imagens

`imagens/` guarda fotos de domínio público (CC0 ou Public Domain Mark), com os créditos em `imagens/CREDITOS.md`. Elas podem ir para o git porque não são fotos pessoais. Para buscar: `python3 buscar_imagens.py "termo em inglês" [n] [fonte]` gera uma prancha em `build/busca/` para escolher. A melhor fonte é `rawpixel` (fotos profissionais e gravuras antigas, verticais), e o script já baixa a versão sem marca d'água. Prepare a escolhida em 1080×1350 com `python3 buscar_imagens.py --preparar build/busca/<arquivo>.jpg imagens/<nome>.jpg`.

## Imagens de IA

`imagens/ia-*` são imagens geradas por IA (ChatGPT/Gemini pelo autor, ou `gerar_imagens_ia.py` com FLUX e `HF_TOKEN`). Elas **não vão para o git** (`.gitignore`): algumas trazem o rosto do autor, como o busto grego. Os originais ficam com o autor. Numa sessão nova, peça as imagens e salve-as em `imagens/` com o nome do `dados.json`. Os prompts ficam no campo `promptIA` de cada slide.

## Objetos 3D

`assets/` tem objetos 3D com fundo transparente (Fluent Emoji da Microsoft, licença MIT em `assets/LICENSE-fluentui-emoji.txt`; ampliados para 512px). Para baixar mais: `https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/<Nome>/3D/<nome>_3d.png` (nome do emoji em inglês, ex.: `Alarm clock` / `alarm_clock_3d.png`).
- No slide: `"objeto": {"img": "robot.png", "onde": "canto" | "lado" | "baixo", "lado": "direita" | "esquerda", "tam": 400, "rot": -8}` (ou `x`/`y` livres).
- No carrossel: `"pontes": [{"img": "chicken.png", "entre": 2, "y": 860, "tam": 340, "rot": -6}]`. O objeto fica metade no slide 2 e metade no 3, ligando os dois.
- A área de texto encolhe sozinha para não encostar nos objetos. Use 1 ou 2 pontes por carrossel, alternando em cima e embaixo.

A capa não tem rodapé. Os demais slides mostram só "@liberofilho", sem contador de páginas (pedido do autor).

## Visuais alternativos (`visual`)

Um carrossel com `"visual": "dossie" | "duelo" | "requisitos"` usa outra diagramação, na mesma identidade, desenhada em `visuais/<visual>.mjs` e gerada pelo `../libero-comum/render-base.mjs` (objetos 3D em `../libero-comum/assets/`). Os campos de cada um estão nos READMEs dos moldes de aula `../libero-dossie/`, `../libero-duelo/` e `../libero-requisitos/` (mesmos tipos de slide, em 1920×1080):
- `dossie`: processo arquivado (capa com folha, carimbo e clipe; `linha`, `ficha`, `carimbo`, `cta`). Para "teses que caíram".
- `duelo`: tela dividida com VS (`capa`, `round`, `placar`, `macete`, `cta`; o carrossel tem `nomes`). Para comparações.
- `requisitos`: ficha de candidatura (`capa`, `lei`, `requisito`, `virada`, `checklist`, `cta`). Para "fulano poderia ser X?".

## Série "Vamos treinar estrutura de peças?"

Posts com `"serie": "treino"`: capa `estilo: treino`, enunciado em 2 slides `enunciado`, 5 `questao` (peça, endereçamento, partes/legitimidade, teses, pedidos), `gabarito` e `cta` centralizado. Fonte dos casos: caderno "Mentoria VDE · Treino de peças" (20 casos com gabarito; peça o PDF ao autor). Varie a letra certa entre as perguntas e use alternativas erradas plausíveis (habeas data x MS, ADI x ADPF…).
