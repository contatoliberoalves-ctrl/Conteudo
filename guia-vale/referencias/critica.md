# Atravessa: crítica de produto, design e engenharia

Feita em 26/12/2026 sobre o commit `905915f`. Nada foi alterado no projeto além deste arquivo.

Como ler: **[verificado]** foi reproduzido em teste (Playwright, Chromium 159 headless, larguras 320, 390, 768, 1100 e 1440, temas claro e escuro) ou conferido no código e nos dados. **[opinião]** é julgamento meu. Scripts e capturas ficaram em `/tmp/claude-0/s/649956405179/scratchpad/critica/` (pasta temporária da sessão).

Prioridades: **P0** quebra ou erro factual; **P1** prejudica a experiência; **P2** polimento.

## Resumo

A base é boa: sem erro de console nas rotas normais, sem rolagem lateral em nenhuma das cinco larguras, offline funciona, tema e margem persistem, a lista em lotes funciona, e não há tarefa longa acima de 100 ms nem com CPU 6x mais lenta. O pedido de "sem bugs", porém, não está cumprido: há seis defeitos P0, dois deles na primeira tela e um que impede fechar a ficha no desktop. O diferencial prometido (duas margens, placa, croqui) existe como ideia, mas três das peças ainda não convencem: a "ponte" lê como régua, a placa é um avatar de iniciais e o croqui mostra um ponto em posição inventada. E o texto "com o contato na mão" não bate com os dados: 19 fichas não têm contato nenhum e 108 das 179 vieram só de diretórios de terceiros, o contrário do que a tela Sobre afirma.

## 1. Bugs funcionais

### P0

1. **No desktop, o X e o Esc não fecham a ficha em Buscar, Coleção e Salvos.** [verificado] Reproduzir em 1440 px: `#/buscar`, clicar num lugar, clicar no X. A URL volta para `#/buscar`, a ficha continua aberta. O mesmo em `#/colecao/beira-rio`, `#/buscar?cat=saude` e `#/salvos`. Só fecha a partir do Início. Variações do mesmo defeito: abrir a ficha A e depois a B e clicar no X volta para a A em vez de fechar; abrir uma ficha e ir para Salvos pelo trilho, ou digitar na busca, deixa o X sem efeito algum (a URL de destino é igual à atual, então não há `hashchange`). Causa: `js/app.js:381` não fecha a ficha quando a rota é `buscar`, `colecao` ou `salvos`, e `fechaFicha` (`js/app.js:391-395`) só navega. Correção: em tela larga, `fechaFicha` chama `pintaFicha(null)` direto e troca a URL com `history.replaceState` para a rota da lista.
2. **O subtítulo do Início some na primeira abertura.** [verificado] "Comércio, serviço e profissional de Petrolina..." fica em branco, com o espaço reservado. Em 20 aberturas (10 larguras, 2 temas) apareceu em 6; é intermitente e independe da largura. Aparece ao navegar e voltar. Isolei a causa: `css/app.css:318`, a animação de entrada com preenchimento `both`. Com `backwards` no lugar, pintou em 8 de 8; sem a animação nesse elemento, 8 de 8; com o CSS atual, 1 de 8. Ressalva: medi em Chromium headless; vale confirmar num Chrome com tela, mas a correção é de uma palavra.
3. **Em 320 px os nomes das categorias quebram no meio da palavra.** [verificado] "Compra/s", "Serviço/s", "Profissi/onais", "Educaç/ão", "Passeio/s e/hosped/agem". Causa: `overflow-wrap: anywhere` em `css/app.css:119` numa grade de duas colunas. Correção: uma coluna abaixo de 360 px, ou usar o nome curto (`curto`, que já existe em `config.js`) e `overflow-wrap: normal`.
4. **O botão Ligar da UniFTC Juazeiro disca um número inválido.** [verificado] O telefone é `0800 056 6666` e o link sai `tel:+5508000566666`. Causa: `js/app.js:244-247` põe `+55` em qualquer número com 10 dígitos ou mais. Correção: não prefixar quando começa com 0800, 3003 ou 4004.
5. **A tela Sobre afirma uma origem dos dados que não é verdadeira.** [verificado] O texto (`js/app.js:209`) diz que cada ficha vem "do que o próprio negócio publica: site, Instagram, perfil no Google". Nos arquivos de pesquisa, 108 das 179 fichas não têm nenhuma fonte do próprio negócio; vêm de diretórios e guias: vapordosaofrancisco.com (39 citações), benditoguia.com.br (37), cardapio.menu (19), wanderlog.com (16), doctoralia (11). O `README.md` repete a regra. Correção: reescrever o texto para o que foi feito ("levantado em fontes públicas, entre elas guias e diretórios") ou reconferir essas 108 na fonte primária.
6. **Uma ficha da amostra diverge da própria fonte citada.** [verificado, ver seção 3] "Haus Petrolina": a fonte lista "Cervejaria Haus Bier", telefone (87) 3862-7223 e @hausbierpetrolina; a ficha traz (74) 9 9195-4472 e @hauspetrolina. Correção: conferir no Instagram do lugar e ajustar.

### P1

7. **Digitar na busca antes de os dados chegarem trava em "0 lugares".** [verificado] Com o JSON atrasado 3 s, digitar "bode" mostra "Nada para bode" e continua assim depois que os dados chegam. Causa: `rotear()` sai cedo porque o hash não mudou (`js/app.js:352`). Correção: zerar `ultimoHash` antes do `rotear()` da partida (`js/app.js:576`), ou desabilitar o campo até carregar.
8. **Enquanto carrega, a tela fica em branco.** [verificado] Só o cabeçalho e a barra; nenhum sinal de carregamento. Correção: seis linhas estáticas de marcação depois de 200 ms, como o `interface.md` previa.
9. **No celular o foco do teclado não entra na ficha e não fica preso nela.** [verificado] Com View Transitions, o foco permanece no link da lista atrás da folha: `js/app.js:372` roda antes de a ficha existir no DOM. Com Tab, depois de 6 paradas o foco sai para a barra inferior e para a lista escondida. Ao fechar pelo X, o foco vai para o `body`. O painel não tem `role="dialog"`. Correção: focar o título dentro do callback da transição, marcar `.coluna` e `.barra` como `inert` enquanto a folha está aberta e devolver o foco à linha de origem.
10. **No desktop são 358 Tabs da primeira linha até a ficha aberta, e as setas não andam na lista.** [verificado] O `interface.md` prometia setas. Correção: mover o foco para o título da ficha ao abrir por teclado, e tratar seta para cima e para baixo na lista.
11. **"Desfazer" em Salvos não devolve a linha.** [verificado] Tirar um salvo, tocar em Desfazer: o contador volta a 2, a lista continua com 1 até recarregar. Causa: `js/app.js:446` só repinta quando remove. Correção: repintar a vista Salvos também ao recolocar.
12. **Girar o tablet com a ficha aberta prende o usuário.** [verificado] Ficha aberta sobre `#/buscar` em 1440, reduzir para 390: a ficha vira tela cheia e o X não faz nada. Mesma causa do item 1.
13. **`#vista` inteiro é `aria-live="polite"`.** [verificado, `index.html:64`] O leitor de tela relê a lista toda a cada tecla. Correção: tirar dali e pôr `aria-live` só em `.conta`.
14. **Entre 1100 e cerca de 1280 px o painel da ficha fica com 304 px.** [verificado] Em 1100, "777 Sushi Bistrô" quebra em três linhas a 44 px e o bairro em três linhas. Causa: `css/app.css:273` dá até 560 px à coluna e o resto ao painel; `css/app.css:296` fixa o nome em 44 px. Correção: coluna `minmax(380px, 440px)` até 1280 px e nome da ficha com `clamp(30px, 3vw, 44px)`.
15. **Os filtros de categoria ficam cortados no desktop, sem como rolar com o mouse.** [verificado] "Serviços" aparece pela metade; Profissionais, Educação e Passeios ficam fora da tela, sem barra de rolagem (`css/app.css:165-166`). Correção: `flex-wrap: wrap` a partir de 1100 px.
16. **Nome e bairro cortados na lista em 390 px.** [verificado] "Metro Quadrado Centro de ...", "Hospital Veterinário Vet Sp...", "Bar e restaurante · Atrás d...". O selo e o marcador tomam 90 px. Correção: nome em até duas linhas (`-webkit-line-clamp: 2`) e o selo PE/BA dentro da linha de meta.
17. **Trocar de margem ou de filtro mantém a rolagem lá embaixo.** [verificado] Em `#/buscar` rolado a 3000 px, tocar em Juazeiro deixa a tela em y=2206 de uma lista nova. Correção: `scrollTo(0, 0)` em `trocaMargem`.
18. **Busca sem resultado é beco sem saída.** [verificado] Com `CONTATO_ZAP = null` (`js/config.js:6`), a tela mostra só "Nada para ...". Sem sugestão, sem "avisar que falta". O mesmo vale para "Corrigir esta ficha" e "Anuncie": não existe canal nenhum hoje.

### P2

19. `#/l/%` (URL malformada) deixa a tela em branco com `URIError` não tratado (`js/app.js:103`). [verificado] Correção: `try/catch` em `leRota` e cair no Início.
20. `localStorage` com valor inesperado em `atv:salvos` (um objeto, por exemplo) quebra o app inteiro na partida (`js/app.js:24`). [verificado] Correção: `Array.isArray` antes do `new Set`.
21. Ids salvos que deixam de existir contam no selo mas não aparecem na lista (selo "3", lista vazia). [verificado] Como o id é o nome em slug, isso acontece a cada lugar renomeado ou removido. Correção: contar só os ids presentes em `E.porId`.
22. Cada toque em filtro empilha uma entrada no histórico (dois filtros, dois "voltar"). [verificado] Correção: `replaceState` entre filtros da mesma busca.
23. A linha marcada como atual perde a marca quando a lista é repintada (`js/app.js:342` só roda ao abrir a ficha). [verificado]
24. Seletor de margem: setas para cima e para baixo, Home e End não são tratadas e rolam a página; em Salvos e Sobre o seletor aparece, anima o texto e não filtra nada. [verificado] Correção: tratar as quatro teclas e esconder o seletor nessas duas telas.
25. O aviso (toast) some mas o botão "Desfazer" continua no DOM e alcançável por Tab. [verificado] E diz "Salvo neste aparelho." mesmo quando o armazenamento falha (modo privado, cota). [verificado]
26. Abrir uma ficha pelo link e fechar empilha `#/`: o "voltar" reabre a ficha. [verificado] Correção: `location.replace`.
27. `#/xyz` mostra o Início sem corrigir a URL nem marcar a navegação. [verificado]
28. Alvos de toque abaixo de 44 px: link da categoria no topo da ficha (28 px de altura, `css/app.css:213`) e "Desfazer" do aviso (70x32). [verificado] Os demais passam, contando a área estendida por `::after`.
29. Contraste. [calculado] Passam todos os textos principais nos dois temas (secundário 5,98 claro e 7,68 escuro; verde 6,45 e 8,72). Falham: sigla PE/BA do seletor, 3,81 (11 px, `css/app.css:93`); contagem sobre a capa cor de urucum, 4,11 (`css/app.css:138`); "rio São Francisco" no croqui claro, 4,27; borda do campo de busca, 1,82:1 (o mínimo para componente é 3:1); ponto amarelo do seletor sobre branco, 2,0:1; no escuro, a placa de Profissionais contra o fundo, 1,55:1 (some).
30. No croqui, "rio São Francisco" sai cortado na borda direita ("rio São Francisc") em 390 e em 1440. [verificado, `js/app.js:235`] Correção: `text-anchor="end"` em x=308.
31. "Horário não confirmado. Vale ligar antes." aparece em fichas sem telefone (777 Sushi Bistrô). [verificado, `js/app.js:277`]
32. O bairro aparece duas vezes em "Onde fica" em 77 fichas ("R. Aprígio Duarte, 147 - Centro / Centro / Juazeiro · BA"). [verificado, `js/app.js:242`]
33. O telefone no bloco "Contato e horário" é texto, não link. [verificado]

### O que testei e passou

Todas as rotas pedidas; id inexistente (volta ao Início); voltar do navegador no celular depois de abrir e fechar ficha, com rolagem preservada; Esc no celular e no Início do desktop; busca com e sem acento, maiúsculas, vários termos, espaços, limpar o campo; histórico da busca (uma entrada só, não uma por letra); persistência de salvos, tema e margem após recarregar; três cliques rápidos no tema; lotes de 40 até 179 sem repetição; `localStorage` bloqueado; `prefers-reduced-motion`; navegador sem View Transitions; falha e JSON inválido no carregamento (mensagem e botão de tentar de novo); ausência de rolagem lateral e de erros de console.

## 2. PWA

- **Passou.** [verificado] Manifesto com todos os campos; ícones existem e têm o tamanho declarado (192, 512, 512 mascarável, 180); service worker registra e controla a página; os 13 arquivos da lista de cache existem; offline depois da primeira visita abre o Início, uma ficha por link, a busca e o Sobre, com as duas fontes; também abre com `?utm_source=...` e por `index.html`.
- **Versão nova chega uma visita atrasada e sem aviso.** [verificado numa cópia] Publiquei uma v2 sem trocar `VERSAO`: o primeiro recarregamento mostrou a antiga, o segundo a nova. Trocando `VERSAO`, igual. Não há o aviso "Atualização pronta" que o `interface.md` (6.3) previa. Para um guia de telefones, o usuário vê dado velho uma vez a mais. P1. Correção: ao detectar `lugares.json` diferente, avisar com botão "Atualizar".
- **Risco de versões misturadas.** [opinião, pelo código] Cada arquivo é renovado sozinho por trás; se a rede cair no meio, a próxima abertura pode juntar `app.js` novo com `app.css` velho. Correção: renovar em bloco num cache novo e trocar de uma vez.
- P2: na primeira visita tudo é baixado duas vezes (página e pré-cache), cerca de 170 KB a mais; o ícone SVG do manifesto está como `any` mas é de fundo cheio, diferente dos PNG `any` transparentes; `theme_color` do manifesto é verde e o da página é branco; faltam `screenshots` (tela de instalação rica do Chrome); `og:image` com caminho relativo não funciona em prévia de link; a fonte mono não tem `preload`.
- Peso: 42,7 KB comprimidos sem as fontes (meta era 100 KB); fontes 126 KB. [verificado]

## 3. Dados (179 fichas)

### Conferência na web por amostragem (10 fichas)

| Ficha | Resultado |
|---|---|
| Petrolina Palace Hotel | Endereço, telefone, WhatsApp e Instagram batem com o site próprio |
| JB Hotel | Batem com o site próprio |
| River Shopping | Endereço, telefone e horário batem com o site próprio |
| Vapor do Vinho | Batem com o site próprio |
| CV Imobiliária | Batem; o Instagram `@wwwcvimbbr` parece erro mas é o que o site usa |
| Bode do Ângelo | Endereço e telefone batem com o cardapio.menu (diretório) |
| Anne Santana Salão Terapêutico | Bate com o benditoguia (diretório); celular com DDD 74 em Petrolina |
| Homestudio Estética | Bate com o benditoguia; celular com DDD 87 em Juazeiro |
| Juá Garden Shopping | Endereço e horário batem; o site agora redireciona para juashopping.com.br e se apresenta como "Juá Shopping"; o telefone da ficha não aparece no site |
| Haus Petrolina | **Diverge** da fonte citada (nome, telefone e Instagram; ver P0 item 6) |

Oito batem com a fonte, uma tem nome e site desatualizados, uma diverge. "Bater com a fonte" não é "estar certo": em três delas a fonte é um diretório de terceiros. Não consegui confirmar o telefone da Mavel Mercedes-Benz. As outras 169 não foram conferidas.

### Inconsistências visíveis sem internet [verificado nos arquivos]

- **DDD que não bate com a cidade:** Anne Santana (Petrolina, 74), Haus Petrolina (74), Homestudio Estética (Juazeiro, 87), Mavel Mercedes-Benz (Juazeiro, 87), Israel Borges Advogados (Petrolina, 81, também no WhatsApp), Umbu Studio (Petrolina, 81, também no WhatsApp), VCA Construtora (Juazeiro, 77). Em cidade gêmea, celular do outro lado é comum; os de 81 e 77 indicam sede fora.
- **WhatsApp em número fixo (6):** Águas Palace, Bari Fiat Petrolina, Costa do Rio, Petrolina Palace (confirmado no site), PetroWork, Portal21. Podem ser WhatsApp Business em fixo; conferir os outros cinco.
- **Telefones fora do padrão:** UniFTC `0800 056 6666` (link quebrado, P0) e Oncologia D'Or `3003-6424` (sem botão Ligar).
- **19 fichas sem nenhum contato** (nem telefone, nem WhatsApp, nem Instagram, nem site): Academia Espaço Movimento, Alpha Fitness Juazeiro, Casa do Artesão de Juazeiro, China Real, Clínica de Olhos Santa Clara, Clínica Medivale, Dra. Nara Valentim, Hospital Memorial Petrolina, Hotel Orla Guest House, Laíse Novaes Cantarelli, Lifecenter, Mercado do Produtor de Juazeiro, Metro Quadrado, Paula Taise Barbosa Caldas Pires, Rodrigues Advocacia, Selfit, SkyFit, UNINASSAU, Villa Orgânica. Elas entram no sorteio de "Para conhecer hoje" (no meu teste, duas das seis da primeira tela).
- **43% das fichas (77) têm confiança "média"** e são mostradas iguais às de confiança alta. O campo `conf` está no JSON e não é usado em `app.js`. Em Beleza e bem-estar são 19 de 20.
- **Bairro da ficha diferente do bairro no endereço da fonte (5 de 37 do benditoguia):** Beladora Doceria (Cajueiro x João XXIII), Rapport Hotel (Lomanto Júnior x Centro), Juá Garden (Distrito Industrial x João XXIII), Homestudio (Centro x Alagadiço), Bella Estética (Santo Antônio x Mussambê).
- **Descrições com superlativo ou juízo:** "uma das mais conhecidas da cidade" (Alforria), "uma das casas mais conhecidas do Bodódromo" (Bode do Ângelo), "um dos maiores do país em volume" (Mercado do Produtor), "Principal shopping de Petrolina" (River), "de referência" (Dom Malan), "tradicional" (Grande Hotel de Juazeiro, Hotel do Grande Rio, Capivara, Cravo e Canela). Num guia que vai vender destaque, elogio sem fonte a quem não paga vira problema com quem paga.
- **Categorias inconsistentes:** quatro veterinárias em Saúde; dentista, nutricionistas e psicólogas em Profissionais enquanto clínicas odontológicas estão em Saúde; autopeças (Apollo) e insumos agrícolas (Central de Adubos, duas unidades) em Serviços, quando são lojas; concessionárias em Serviços.
- **Quase duplicatas:** UNIVASF Sede e Campus Juazeiro com o mesmo site e Instagram; Bari Fiat (duas), Central de Adubos (duas) e Laboratório Petri (duas) dividem site e Instagram. Aceitável como unidades, mas o Instagram deveria aparecer uma vez só ou ser o da unidade.
- **Nomes longos:** 20 passam de 35 caracteres; o maior tem 69 ("UNIVASF - Universidade Federal do Vale do São Francisco (Campus Sede)"). Não estouram o layout (verificado em 320), mas ocupam cinco linhas na ficha e são cortados na lista. Sugestão: campo de nome curto.
- **Endereços sem número:** pelo menos 15 ("Rua Cel. Amorim", "Av. Miguel Silva Souza", "Estrada da Tapera"); o botão Rota depende do nome para acertar.

### Coleções "por situação": falsos positivos reais [verificado]

- **Para depois das dez:** "Empório Barracão" entra porque "bar" casa com "**bar**racão". Gelo & Sal Steakhouse e Villarejo entram só por "cerveja".
- **Exame e consulta ("Hospitais, clínicas e laboratórios"):** quatro veterinárias (Animalia, CliniPet, Vet Spa 24h, Vet Express).
- **Beira de rio no fim da tarde ("Mesa com vista para o Velho Chico"):** oito das 19 não são mesa: Costa do Rio Hotel, Grande Hotel de Juazeiro, Hotel Orla Guest House, Nobile Suítes, Petrolina Palace, Kite Back Chalés, Vinícola Rio Sol (em Lagoa Grande) e Vapor do Vinho (entra por "ilha").
- **Rota do vinho:** Nobile Suítes Del Rio (hotel; a descrição cita o passeio).
- **Café, doce e conversa:** só 3 lugares, o mínimo; com a margem em Petrolina sobra 1 e a coleção some da lista, mas o link direto continua abrindo.
- Risco latente: "ilha" casa com "maravilha" e "pub" com "público" assim que entrar um lugar com essas palavras. Correção geral: casar por palavra inteira (`\b`) ou, melhor, marcar a coleção na própria ficha.

## 4. Design e diferencial [opinião, salvo onde indicado]

**O que está acima da média.** A tipografia condensada tem voz, o fio de 1 px e o raio de 4 px seguram a limpeza, o símbolo (torres do vão móvel com o sol) funciona de 16 a 512 px, e "Por situação" com capas tipográficas é a parte que menos parece diretório.

**O que ainda é genérico ou fraco.**

- **A primeira tela abre com uma estatística.** "179 lugares nas duas margens." é o "número gigante" que o próprio `interface.md` (seção 2) listou como clichê, e 179 é pouco para ostentar. Abaixo vem uma grade de nove categorias com contagem, que é exatamente a cara de diretório. O que tem de próprio ("Por situação", "Para conhecer hoje") está abaixo da dobra em 390 px. Proposta: título de 22 px no máximo ou nenhum, coleções logo abaixo da busca, categorias como uma linha rolável de nove pictogramas.
- **O seletor em forma de ponte lê como régua ou controle deslizante.** A linha de 2 px com tracinhos para baixo e dois colchetes de 7x10 px não diz "ponte" sem legenda; os tracinhos (os pilares) parecem graduação. É a assinatura do produto e está no tamanho de um detalhe. Proposta: usar a silhueta do próprio símbolo (as duas torres e as mísulas em arco) com 28 a 32 px de altura, e o sol correndo sobre o tabuleiro.
- **A placa é um avatar de iniciais.** Quadrado de cor com duas letras é o padrão de qualquer lista de contatos. O padrão de fundo a 20% de opacidade quase não se vê a 52 px. Dentro de uma categoria todas têm a mesma cor, e 46 das 179 dividem cor e iniciais com outra (três "RC" em restaurantes, três "HU" em hospitais, "CO" e "CO" lado a lado em Saúde) [verificado]. O `interface.md` (4.3) pedia pictograma e nome; saiu só a sigla. Proposta: pular a palavra genérica ("Restaurante", "Hospital", "Clínica", "Hotel", "Colégio") ao tirar as iniciais, variar o tom dentro da categoria pelo hash e subir o padrão para 35 a 40%.
- **O croqui inventa a posição.** O ponto é posto por `96 + (hash(id) % 5) * 12` (`js/app.js:229`): não tem relação com onde o lugar fica [verificado]. Informa só a margem, que o selo PE/BA já diz, e sugere uma distância da ponte que é falsa. A ponte desenhada como uma haste com dois traços parece uma cruz. Proposta: enquanto não houver coordenadas, tirar o ponto e pintar a margem inteira; com coordenadas, cumprir o "2,4 km da ponte".
- **A ficha não dá motivo para clicar em 19 casos** (só o botão Rota) e é rala em outros tantos. Não há preço, foto, "aberto agora" nem nada que o Google Maps não tenha. O botão de contato não fica fixo ao rolar, como o plano previa.
- **Rótulos em caixa alta espaçada** aparecem na categoria da ficha, em "TELEFONE / INSTAGRAM / HORÁRIO", em "CATEGORIAS" no trilho e nos passos do Sobre. O `interface.md` listou isso como sinal de template e prometeu "título direto".
- **Tablet (700 a 1099 px) é o celular esticado**: coluna de 680 px com barra inferior, e a ficha em tela cheia com margens enormes em 1024 [verificado]. O plano previa dois painéis.
- **Modo escuro um degrau abaixo do claro.** Fundo e texto estão bem; as capas de coleção ficam mais gritantes que no claro (turquesa, amarelo, coral e um cartão quase branco para "Rota do vinho"), contra a regra de "acentos dessaturados" do plano. A placa de Profissionais some no fundo [calculado: 1,55:1].
- **Motion.** A cortina do tema e a travessia da lista ao trocar de margem têm sentido. A entrada escalonada é a única animação decorativa e é justamente a que causa o P0 do subtítulo. Não medi engasgo [verificado: nenhuma tarefa longa acima de 100 ms com CPU 6x]. Faltam: arrastar a folha para fechar e o cabeçalho que encolhe.
- **Textos.** "Tá procurando o quê?" e "Vale ligar antes" soam de gente. O resto é neutro: "Comércio, serviço e profissional de Petrolina, Juazeiro e do Vale, com o contato na mão" é frase de divulgação, e "Tudo no guia", "Por situação" e "Para conhecer hoje" não têm sotaque. "Situações" na barra é abstrato; "Pra hoje" ou "Ocasiões" diria mais.

**Prometido no `interface.md` e não entregue** [verificado no código]: "Aberto agora" e linha de status; distância até a ponte; ordenar (perto, A-Z, aberto) e índice de letras; filtro por bairro; sinônimos locais e tolerância a uma letra errada na busca; pictograma na placa; "Saiba antes de ir"; contato fixo no rodapé da ficha; arrastar para fechar; foco preso na folha e retorno do foco; setas na lista; dois painéis no tablet; Salvos agrupados por categoria; página "Anuncie" com ficha de exemplo e preço; aviso de atualização; `screenshots` no manifesto; esconder o convite de instalar em quem já instalou; rótulo completo nos links ("Ligar para X"); alvo de 48 px; cabeçalho que encolhe.

## 5. Produto [opinião]

**Por que alguém usaria isto em vez do Google Maps ou do Instagram?** Hoje, por nada: menos lugares, menos dado por lugar, sem foto, sem avaliação, sem horário em 76% das fichas (136 de 179) e dado sem dono. A busca reforça isso: "bar" devolve três barbearias e duas concessionárias antes de qualquer bar; "advogada", "drogaria", "pizaria" e "psicologo" devolvem zero [verificado]. O que pode ser só daqui: a curadoria por ocasião, as duas margens tratadas como uma cidade só e dado conferido por gente da região.

**Ponto estrutural: o guia é invisível para o Google.** [verificado] Rotas por `#` não geram página por lugar. Ninguém vai achar o Atravessa pesquisando "telefone Bode do Ângelo", que é como diretório ganha visita, e um link de ficha colado no WhatsApp mostra a prévia genérica do site. Vale gerar uma página estática por lugar a partir do mesmo JSON.

**Cinco melhorias de maior retorno por menor esforço**

1. Ligar o `CONTATO_ZAP` e mostrar "Conferido em [data]" só nas fichas reconferidas. Abre o canal de correção, resolve o beco sem saída da busca e dá ao dado um dono. Esforço: uma linha de configuração e um campo.
2. Tirar do ar (ou marcar "a confirmar") as 19 fichas sem contato e não sortear ficha de confiança média no Início. Melhor 150 fichas boas que 179.
3. Busca por começo de palavra, com um dicionário de 30 sinônimos locais (farmácia e drogaria, advogado e advogada e advocacia, bar e boteco, "petro", "jua") e telefone pesquisável. Umas 30 linhas.
4. Coleções marcadas à mão na ficha, com uma frase de opinião por lugar ("peça o bode na brasa, chegue antes das 20h"). É o que nenhum concorrente tem e dá para fazer em uma tarde para 40 lugares.
5. Página estática por lugar, para busca no Google e prévia de link.

**Riscos**

- **LGPD e profissionais liberais.** Há pessoas físicas listadas pelo nome civil completo sem pedido delas e sem contato: "Paula Taise Barbosa Caldas Pires", "Laíse Novaes Cantarelli", "Dra. Nara Valentim", dois nutricionistas vindos do Doctoralia. Dado público continua sendo dado pessoal: precisa de finalidade, base legal e canal de remoção, e hoje não há canal. Psicologia e saúde pedem mais cuidado. Sugestão: profissional pessoa física só entra por pedido próprio; os atuais saem ou são contatados antes do lançamento; publicar uma página de privacidade com e-mail de remoção.
- **Dado desatualizado.** Já há um caso na amostra de dez (Juá Shopping mudou de nome e de site). Sem data por ficha e sem canal de correção, o guia envelhece sem ninguém saber. Telefone errado em Saúde (hospital, emergência veterinária 24h) é o pior caso.
- **Dados tirados de outros diretórios.** 108 fichas vêm de guias de terceiros. Copiar em massa a base de um concorrente pode gerar reclamação e herda os erros dele. Reconferir na fonte primária antes de divulgar.
- **Uso do nome de terceiros.** Listar o nome é normal em guia; o problema começa ao vender "destaque" ao lado de marcas que não autorizaram, ao usar logotipo, ou ao manter juízos ("uma das mais conhecidas", "principal") sem fonte. A mensagem pronta do WhatsApp, "Oi! Vi vocês no Atravessa.", também fala em nome do usuário com um negócio que nunca ouviu falar do guia.
- **Promessa de marca.** "Com o contato na mão" e "o guia das duas margens" são promessas; cada ficha sem contato e cada telefone errado as desmente.

## Método e limites

- Testes em Chromium 159 headless. Não testei Safari, iOS, Firefox nem aparelho real; instalação (`beforeinstallprompt`), barra de status do iOS e vibração não foram exercitadas.
- Contraste calculado pelas cores do CSS (fórmula WCAG 2), não medido em captura.
- Conferência na web: 10 fichas de 179.
- Rodei `node scripts/montar-dados.mjs` uma vez para ler os avisos; ele regravou `dados/lugares.json` com conteúdo idêntico (`git status` limpo depois).
