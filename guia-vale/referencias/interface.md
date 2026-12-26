# Guia do Vale: referência de interface e motion

Pesquisa feita em 26/12/2026. Escopo: web app instalável (PWA), celular primeiro, HTML/CSS/JS puro.

Como ler: cada afirmação vem marcada.

- **[web]** verificado nesta pesquisa, com URL.
- **[web, conflito]** as fontes discordam; confirmar antes de depender.
- **[opinião]** julgamento meu ou conhecimento prévio não reconferido agora.

## 0. Três achados que mudam decisões

1. **A ponte quase não é treliça.** [web, conflito] A Wikipédia descreve a Ponte Presidente Dutra como a segunda ponte de concreto protendido do Brasil, 801 m, concebida por Eugène Freyssinet, construída nos anos 1950 (licitação em maio de 1949). O Structurae a classifica como ponte levadiça vertical com viga de altura variável e dá 1947-1949. O que se vê de longe, portanto, é uma sequência de vigas de concreto com mísulas (arcos rebaixados) e o vão móvel central com suas torres. Qualquer desenho de "treliça" deve se limitar ao vão móvel, e convém conferir numa foto antes de fechar o símbolo. Apelido local: "Ponte Picolé". Fontes: https://pt.wikipedia.org/wiki/Ponte_Presidente_Dutra_(rio_São_Francisco) , https://structurae.net/en/media/461974-ponte-presidente-dutra-juzeiro-e-petrolina , https://www.folhape.com.br/colunistas/blogdafolha/ao-lado-da-governadora-raquel-lyra-renan-filho-vistoria-obras-em-petrolina-e-juazeiro/48815/
2. **View Transitions no mesmo documento já é Baseline; entre documentos, não.** [web] `document.startViewTransition()` e `view-transition-name` entraram no Firefox 144 e viraram Baseline em outubro de 2025. A versão entre páginas (MPA) segue parcial no Firefox. Consequência: o app deve ser de documento único (roteamento por History API), não várias páginas HTML. Fontes: https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available , https://caniuse.com/cross-document-view-transitions
3. **Animação ligada à rolagem em CSS fechou o ciclo em 2026.** [web] Chrome/Edge 115, Safari 26 e Firefox 159 (outubro de 2026). Dá para usar, mas atrás de `@supports (animation-timeline: scroll())`, porque muita gente no Vale usa celular com navegador desatualizado. Fontes: https://web.dev/blog/web-platform-10-2026 , https://infoq.com/news/2026/12/firefox-159-scroll-animations

## 1. Referências

O que estudar em cada uma, e em que tela nossa cai. Nada disso é para copiar.

| # | Referência | Padrão que vale estudar | Tela nossa | Marca |
|---|---|---|---|---|
| 1 | Airbnb (redesenho 2025) | Barra de categorias com pictograma próprio e microanimação ao selecionar; ícone como identidade, não como enfeite. Cuidado: a crítica apontou sombras e elevações inconsistentes. | Início, filtros | [web] https://www.itsnicethat.com/articles/airbnb-app-redesign-140525 , https://www.bloomberg.com/news/articles/2025-06-13/apple-airbnb-ditch-flat-app-icons-for-new-3d-ui-design |
| 2 | Resy | O app abre direto na busca; sinais claros e retorno imediato a cada toque. | Início (busca como primeira ação) | [web] https://ixd.prattsi.org/2026/02/design-critique-resy-mobile-app/ |
| 3 | The Infatuation | Voz editorial com opinião; coleções com título de gente ("onde comer depois da meia-noite"); mascote animado no carregamento. | Coleções, estados vazios | [web] https://www.mobelux.com/projects/the-infatuation , https://www.designrush.com/best-designs/apps/the-infatuation |
| 4 | Apple Maps Guides | Guia curado como objeto salvo e compartilhável; ficha do lugar em folha (sheet) sobre o contexto. | Coleções, ficha | [web] https://www.apple.com/maps/ , https://developer.apple.com/design/human-interface-guidelines/maps |
| 5 | Monocle Travel Guides | Capa só tipográfica: nome da cidade repetido sobre cor chapada, tipo e cor escolhidos para a cidade. Prova de que dá para ter presença sem foto. | Capas de coleção, placa do lugar | [web] https://www.publishersweekly.com/pw/print/20180813/77735-brand-extensions-travel-publishing-2018-2019.html , https://monocle.com/travel-guides/ |
| 6 | Abridores de Letras de Pernambuco (Fátima Finizola, UFPE) | Repertório real do letreiro pintado; a tese mapeou seis cidades, Petrolina entre elas. Fonte primária para qualquer coisa "de placa". | Placa do lugar, ilustrações | [web] https://repositorio.ufpe.br/handle/123456789/17371 , https://www.itaucultural.org.br/sites/cidadegrafica/abridores-de-letras-eng.html |
| 7 | Linear | Rigor: densidade alta sem aperto, atalhos de teclado, resposta instantânea, quase nenhuma decoração. | Lista no desktop, busca | [opinião] |
| 8 | Amie | Um detalhe alegre por tela, nunca dois; som e movimento curtos em ações de conclusão. | Favoritar, salvar em coleção | [opinião] |
| 9 | Arc | Personalidade nos cantos (textos de estado vazio, cor escolhida pelo usuário), não na estrutura. | Estados vazios, tema | [opinião] |
| 10 | Citymapper | Texto com humor seco e pictogramas de transporte como sistema; decisão em um olhar ("abre em 12 min"). | Linha de status da ficha | [opinião] |
| 11 | Atlas Obscura | Ficha com bloco "saiba antes de ir" separado da descrição. | Ficha do lugar | [opinião]; site descreve cerca de 22 mil lugares: https://www.atlasobscura.com |
| 12 | Diagrama do metrô de Londres (Harry Beck) e croquis de "como chegar" | Mapa esquemático: posição relativa importa mais que escala. Base do nosso croqui de margem. | Ficha, lista | [opinião] |
| 13 | Sinalização rodoviária e placa de rua | Hierarquia em dois níveis, caixa alta condensada, pictograma em grade, cor com função. | Sistema inteiro | [opinião] |
| 14 | Lista telefônica e almanaque | Densidade honesta: muita informação por página, ordem alfabética, índice por letra na lateral. | Lista A-Z, profissionais | [opinião] |

Antirreferência: Google Maps e os guias locais genéricos de WordPress. O primeiro vence em dado; o segundo em nada. Não disputar dado, disputar curadoria, rapidez e cara de lugar. Não pesquisei concorrentes locais do Vale nesta rodada.

## 2. O que denuncia "cara de IA / template" e a saída

[web] Os sinais abaixo aparecem de forma consistente em textos de 2025-2026; são textos de opinião, não estudos. Um deles traz o aviso mais útil: a reação ao roxo já gerou um novo padrão (fundo creme, serifa "editorial"), que também virou sinal. Fontes: https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design , https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c , https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p , https://www.gigazine.net/gsc_news/en/20260423-design-slop , https://uxdesign.cc/ai-design-isnt-ugly-it-s-fluent-and-that-s-the-problem-131b2f4eb78c

| Clichê | Alternativa [opinião] |
|---|---|
| Degradê roxo, índigo ou azul-violeta | Cor chapada com função: verde do rio para ação, amarelo do sol para destaque |
| Fundo creme com serifa elegante (o "anti-IA" que virou IA) | Branco de verdade e uma grotesca com eixo de largura |
| Inter, Poppins ou Roboto em tudo | Duas famílias com papel definido, uma delas mono para dado |
| Cartão de vidro, `backdrop-filter`, brilho | Superfície opaca, fio de 1 px; também é mais leve em celular fraco |
| Sombra difusa em todo cartão | Nenhuma sombra na lista; uma só elevação, na folha da ficha |
| Cantos de 16-24 px em tudo e pílulas | Raio de 4 px no sistema; círculo só em avatar e no seletor de margem |
| Emoji como ícone de categoria | Pictogramas próprios, desenhados numa grade só |
| Ícones Lucide/Feather sem ajuste | Mesma resposta: conjunto próprio de 16 a 20 pictogramas |
| Herói centrado: selo em pílula, título de duas linhas, dois botões | Abrir na busca e no conteúdo; sem herói |
| Três colunas de vantagens com ícone | Em "Anuncie", um exemplo real de ficha preenchida e o preço |
| Cartão com faixa colorida na borda esquerda | Cor dentro da placa do lugar, com pictograma |
| Texto em degradê, números gigantes de estatística | Número só quando é dado útil (lugares abertos agora) |
| Tudo surge com fade ao rolar | Entrada só na primeira dobra; o resto já está lá |
| Rótulo em caixa alta espaçada acima de cada título | Título direto; caixa alta só no nome do lugar na placa |
| Texto de marketing ("Descubra o melhor do Vale") | Frase de gente: "Tá procurando o quê?" |
| Modo escuro em preto puro com neon | Escuro esverdeado, cor de rio à noite, acentos dessaturados |
| Esqueleto com brilho correndo | Nada abaixo de 200 ms; depois, linhas estáticas |
| Confete, partículas, bolhas flutuando | Um movimento com sentido por ação |

Regra de bolso: se uma decisão puder ser trocada por outra sem ninguém notar, ela é padrão de fábrica. Cada escolha precisa de um porquê local.

## 3. Conceito visual: três direções

Tudo nesta seção é [opinião]. As famílias foram conferidas no Google Fonts [web] (resposta 200 da API css2 para cada uma, com os eixos citados).

### Direção A. Travessia (recomendada)

**Ideia:** o guia é a ponte; tudo se organiza pelas duas margens, Petrolina-PE de um lado e Juazeiro-BA do outro, com o rigor de uma placa de sinalização.

- **Tipografia:** Archivo (variável, largura 62-125, peso 100-900). Títulos e nome do lugar em largura 68-75 e peso 700-800; interface e texto em largura 100, pesos 400 e 600. Spline Sans Mono (400 e 500) para dado: telefone, horário, distância, bairro.
- **Paleta clara:** fundo `#FFFFFF`, superfície `#F4F6F5`, fio `#DCE2DF`, tinta `#101614`, texto secundário `#5A6662`, rio (ação) `#0B6B58`, sol (destaque, sempre com texto escuro por cima) `#F5A800`, urucum (fechado, alerta) `#C4401C`.
- **Paleta escura:** fundo `#0C1211`, superfície `#141C1A`, superfície alta `#1C2624`, fio `#26312E`, texto `#E9EEEB`, secundário `#9BA8A3`, rio `#45C4A4`, sol `#FFC02E`, urucum `#FF7A52`.
- **Contraste:** calculei rio, urucum e secundário sobre branco: cerca de 6,4:1, 5,1:1 e 6,0:1. Passam em AA para texto.
- **Cartão:** linha de lista, não cartão solto. Raio 4 px, sem sombra, fio de 1 px entre linhas. À esquerda a placa do lugar (56 px no celular); ao centro o nome condensado e uma linha mono (bairro · distância · aberto até 22h); à direita o selo da margem (PE ou BA).
- **Ícones:** pictogramas próprios em grade de 24 px, traço de 2 px, terminais retos, cantos vivos, um peso só. Lógica de placa: figura dentro de quadro.
- **Gesto de assinatura:** o seletor de margem. No topo, um desenho mínimo da ponte: PETROLINA, o vão, JUAZEIRO. Tocar numa margem faz o indicador correr pelo tabuleiro e a lista atravessar na horizontal; tocar no vão mostra as duas margens. Segunda assinatura: a ficha sobe entre dois trilhos, como o vão levadiço. Nenhum outro guia tem duas cidades de dois estados separadas por um rio; aqui o gesto é a própria arquitetura da informação.

### Direção B. Letreiro

**Ideia:** cada comércio ganha uma placa pintada à mão, gerada a partir do nome, como nas fachadas e feiras da região.

- **Tipografia:** Bungee (400, mais Bungee Shade e Bungee Inline para camadas; foi desenhada para sinalização urbana, só tem caixa alta) e Familjen Grotesk (400-700) para o texto.
- **Paleta clara:** cal `#FFFFFF`, tinta `#1B1A17`, anil `#1F4FBF`, zarcão `#D8341F`, ouro `#F7B500`, verde-bandeira `#0F7A4A`.
- **Paleta escura:** fundo `#14130F`, superfície `#1E1C17`, texto `#F2EEE4`, anil `#7FA4FF`, zarcão `#FF6A52`, ouro `#FFC83A`.
- **Cartão:** placa de cantos retos com filete duplo interno; sombra projetada na letra, não na caixa.
- **Ícones:** repertório do letreiro: mão apontando, seta, estrela, desenhados como pincel chato.
- **Assinatura:** a placa gerada (seis esquemas de cor escolhidos pelo nome) e a pincelada que pinta o favorito.
- **Risco:** vira caricatura com facilidade, cansa em lista longa e briga com o pedido de "clean".

### Direção C. Safra

**Ideia:** o guia como caixa de exportação: etiqueta, carimbo de calibre e o selo oval que vai colado na manga.

- **Tipografia:** Fraunces (variável, tamanho óptico, pesos 400-700, eixo WONK nos títulos) e DM Mono (400, 500).
- **Paleta clara:** fundo `#FFFFFF`, etiqueta `#F6F4EE`, tinta `#1A1712`, folha `#2E6B2A`, manga `#F29A1F`, bordô `#7A1F3D`.
- **Paleta escura:** fundo `#12110E`, superfície `#1C1A16`, texto `#EFEADF`, folha `#7CC46F`, manga `#FFB347`, bordô `#E0708F`.
- **Cartão:** etiqueta com um canto chanfrado; categoria em selo oval; dados em carimbo.
- **Ícones:** carimbos de uma cor, leve irregularidade de tinta.
- **Assinatura:** favoritar é colar o selo oval, que entra girando uns 8 graus; coleções são caixas empilhadas.
- **Risco:** serifa mais papel é justamente o novo padrão de quem foge do roxo. Fala do agronegócio, não do comércio de rua.
- **Base real:** [web] o Vale tem Indicação de Procedência para vinhos (INPI, 2022) e para uva de mesa e manga, e responde pela grande maioria da manga e da uva exportadas pelo Brasil. https://www.gov.br/inpi/pt-br/servicos/indicacoes-geograficas/arquivos/fichas-tecnicas-de-indicacoes-geograficas/ValedoSoFrancisco.pdf

### Recomendação: A, Travessia

1. A assinatura é estrutural. O seletor de margem resolve a primeira pergunta do usuário (de que lado do rio?) e não pode ser copiado por um guia de outra cidade.
2. É a mais limpa e a mais leve: duas famílias variáveis, cor chapada, zero textura, zero sombra.
3. Funciona sem foto (ver 4.3) e aguenta crescer para profissionais liberais sem trocar de roupa.
4. Envelhece devagar. Letreiro e Safra dependem de um gosto do momento.

Da B, aproveitar uma coisa só: a placa gerada por lugar, refeita na linguagem da A. Evitei de propósito Big Shoulders e Bricolage Grotesque, que já vestem outras marcas deste repositório. A paleta precisa ser acertada com quem desenhar o símbolo.

## 4. Arquitetura de telas

Seção toda [opinião].

### 4.1 Navegação

- **Celular:** barra inferior com quatro itens: Início, Buscar, Coleções, Salvos. "Sobre" e "Anuncie" ficam no cabeçalho. Barra com `padding-bottom: env(safe-area-inset-bottom)`.
- **Busca sempre à mão, mas no topo.** Campo fixo no alto, que encolhe ao rolar. Campo fixo embaixo com teclado do iOS é fonte clássica de defeito; "sem bugs" pesa mais que alcance do polegar. O item Buscar da barra foca o campo.
- **Seletor de margem** logo abaixo da busca, presente em Início, Buscar e Coleções. A escolha fica salva.
- **Desktop (a partir de 1100 px):** três painéis. Trilho à esquerda com navegação e categorias; coluna de lista (420-480 px); ficha à direita, sem perder a lista. Tecla `/` foca a busca, setas andam na lista, `Esc` fecha a ficha. Entre 700 e 1100 px: dois painéis.

### 4.2 Telas

| Tela | Celular | Desktop | Vazio e carregando |
|---|---|---|---|
| **Início** | Busca, seletor de margem, grade de categorias (pictograma e nome, 4 por linha), "Aberto agora" com contagem real, duas ou três coleções, "Novos no guia". Sem herói. | Mesmo conteúdo na coluna central; painel direito mostra a coleção em destaque. | Primeira visita offline: "Sem internet. Abra uma vez conectado e o guia fica guardado." |
| **Busca e filtros** | Resultado a cada tecla. Fichas de filtro em linha rolável: margem, categoria, aberto agora, bairro, tem WhatsApp. "Mais filtros" abre folha. Contagem ao vivo ("38 lugares"). | Filtros como coluna fixa no trilho. | Zero resultado: mostra o termo, sugere tirar um filtro (com botão), oferece "Avise a gente que falta esse lugar". |
| **Lista ou grade** | Lista por padrão (mais dado por tela, melhor sem foto). Grade de placas só em coleções. Ordenar: perto, A-Z, aberto. Índice de letras na lateral no modo A-Z. | Lista densa; passar o mouse não muda nada essencial. | Linhas com `content-visibility: auto`; sem esqueleto se os dados já estão em cache. |
| **Ficha do lugar** | Folha que sobe: placa grande, nome, linha de status, botões de contato em fila (WhatsApp, ligar, Instagram, rota), "O que tem", "Saiba antes de ir", horários, croqui de margem, endereço copiável, "Corrigir informação". Contato fixo no rodapé ao rolar. | Painel direito; endereço próprio (URL) para compartilhar. | Campo sem dado some; nada de "não informado" repetido. Sem horário: "Horário não confirmado. Vale ligar antes." |
| **Coleções** | Capas tipográficas (título grande sobre cor chapada), texto curto com opinião, lista dentro. | Grade de capas de três colunas. | Em preparo: não mostrar. |
| **Salvos** | Lista salva no aparelho (sem conta); agrupar por categoria; compartilhar como texto no WhatsApp. | Igual. | "Nada salvo ainda. Toque no marcador de qualquer lugar." com o pictograma do marcador. |
| **Sobre / Anuncie** | Quem faz, como os dados são levantados, como corrigir. Anuncie: uma ficha de exemplo completa, o que muda no destaque, preço, botão de WhatsApp. | Texto em coluna de 60-70 caracteres. | Não se aplica. |

### 4.3 Sem fotos dos estabelecimentos

Não usar foto do Instagram ou do Google de terceiros. Alternativas, da melhor para a mais simples:

1. **Placa do lugar.** Quadro com cor da categoria, pictograma e o nome (ou iniciais) em Archivo condensada. Um padrão geométrico discreto, tirado das mísulas da ponte e da grade de irrigação, varia de forma determinística pelo nome, então dois lugares nunca saem iguais e o mesmo lugar sai sempre igual. É SVG gerado no aparelho: pesa quase nada e fica nítida em qualquer tela.
2. **Croqui de margem.** No lugar do mapa pesado: o rio como faixa, a ponte como traço, um ponto na margem certa e a distância até a ponte ("2,4 km da ponte, lado Petrolina"). É como a gente explica caminho ali. Gera-se das coordenadas, funciona offline. Botão "Abrir rota" leva ao Google Maps ou Waze.
3. **Capa de coleção tipográfica**, na linha das capas da Monocle.
4. **Fotos próprias depois:** enviadas pelo dono com aceite de uso, ou feitas pela equipe. A placa continua como reserva, então o layout não quebra quando faltar foto.
5. **Imagens da cidade** (ponte, orla, rio) só de acervo livre com crédito, como o repositório já faz com o Wikimedia Commons.

Mapa interativo: carregar só quando o usuário pedir. Nunca na primeira tela.

## 5. Motion

Valores são [opinião] calibrada. As curvas de entrada e de saída coincidem com as que fontes secundárias atribuem ao Material 3 [web, conflito: não achei a tabela oficial]: https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md

### 5.1 Fichas (tokens)

```css
:root{
  --dur-toque: 90ms;     /* pressionar */
  --dur-rapida: 160ms;   /* fichas de filtro, alternadores, saída de elementos pequenos */
  --dur-media: 240ms;    /* entrada de elementos, saída de folha */
  --dur-tela: 320ms;     /* lista para ficha, entrada de folha, troca de margem */
  --dur-tema: 420ms;     /* troca de tema; teto absoluto do sistema */
  --ease-entra: cubic-bezier(0.2, 0, 0, 1);
  --ease-sai: cubic-bezier(0.3, 0, 0.8, 0.15);
  --ease-mola: cubic-bezier(0.34, 1.4, 0.64, 1);  /* só no favorito */
}
```

Saída sempre mais curta que entrada. Nada passa de 420 ms. Nada fica em laço.

### 5.2 O que anima

| Momento | Especificação |
|---|---|
| **Toque** | `:active` com `transform: scale(.97)` em 90 ms; solta em 160 ms. Sem onda (ripple). `touch-action: manipulation`. |
| **Lista para ficha** | `document.startViewTransition()`. No clique, dar `view-transition-name` só à placa e ao nome da linha tocada; remover quando `finished` resolver. Grupo compartilhado: 320 ms, `--ease-entra`. Resto da tela: troca de opacidade em 160 ms. Voltar: o inverso em 240 ms. Sem suporte: troca instantânea. |
| **Folha da ficha (celular)** | Sobe com `translateY`, 320 ms; desce em 240 ms com `--ease-sai`. Fundo escurece só por opacidade. Arrastar para fechar acompanha o dedo. |
| **Seletor de margem** | Indicador corre pelo tabuleiro (`translateX`, 320 ms). Lista: sai 24 px para o lado da margem antiga com opacidade (160 ms), entra do lado novo (240 ms). |
| **Filtros** | Ficha muda de cor em 160 ms. A lista não reordena item por item: opacidade 1 → 0 → 1 em 160 ms, e só os oito primeiros entram com `translateY(8px)` escalonados a 20 ms. A contagem troca sem animar o número. |
| **Favorito** | Marcador: `scale` .85 → 1.12 → 1 em 280 ms com `--ease-mola`, preenchimento junto. Desmarcar: 160 ms, sem mola. Vibração curta onde existir (não existe no iOS). |
| **Tema claro/escuro** | View transition na raiz com cortina reta: o escuro desce do alto como o sol se pondo; o claro sobe de baixo. `clip-path: inset()` no `::view-transition-new(root)`, 420 ms, `--ease-entra`. Fuja do círculo que abre do botão: virou padrão. Durante a troca, desligar `transition` de cor nos elementos. Se engasgar em aparelho fraco, cair para opacidade em 200 ms. |
| **Entrada da página** | Corpo e cabeçalho sem animação. Só na primeira abertura da sessão: até seis itens da primeira dobra, 240 ms, passo de 30 ms. Navegação seguinte: nada. |
| **Rolagem** | Cabeçalho encolhe por `transform` ligado à rolagem, atrás de `@supports (animation-timeline: scroll())`. Sem suporte, fica fixo no tamanho menor. |
| **Aviso (toast)** | Entra de baixo, 240 ms; sai em 160 ms; some em 4 s; com "Desfazer" ao remover salvo. |

### 5.3 O que nunca anima

Largura, altura, `top`, `left`, margem; `box-shadow`; `filter` e `backdrop-filter`; eixos de fonte variável durante a rolagem; degradês em área grande; números contando; paralaxe; qualquer coisa em laço; seções surgindo ao rolar; o texto que a pessoa está lendo.

### 5.4 `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}
  ::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}
}
```

Troca de tela e de tema vira corte seco ou opacidade de 120 ms; sem escalonamento, sem cortina, sem mola. [web] O navegador só respeita a preferência sozinho na transição padrão; animação personalizada em `::view-transition-*` precisa da regra acima. https://dev.to/raxxostudios/view-transitions-api-5-patterns-i-use-across-raxxo-sites-in-2026-3ki6

### 5.5 Regras para 60 quadros em celular fraco

1. Animar só `transform` e `opacity`.
2. No máximo oito elementos animando juntos.
3. `will-change` só durante a animação; tirar depois.
4. Poucos `view-transition-name` por vez (dois, no clique). Centenas de nomes custam memória.
5. `content-visibility: auto` com `contain-intrinsic-size` nas linhas da lista. [web] Baseline desde setembro de 2025, com o Safari 26. https://web.dev/blog/css-content-visibility-baseline
6. Sem `backdrop-filter` e sem sombra grande.
7. `IntersectionObserver` em vez de ouvir `scroll`; ouvintes passivos.
8. Lista com mais de 300 itens: renderizar em lotes de 40.
9. Testar em Android de entrada com CPU limitada a 4x no DevTools. Animação que cair de 50 quadros sai.

## 6. Desempenho e robustez de PWA

### 6.1 Manifesto e ícones

- `id`, `name`, `short_name` (até 12 letras), `start_url`, `scope`, `lang: "pt-BR"`, `display: "standalone"`, `background_color`, `theme_color`, `categories`, `shortcuts` (Buscar, Salvos). [opinião]
- Ícones PNG 192 e 512 com `purpose: "any"`, e um 512 separado com `purpose: "maskable"`, desenho dentro do círculo central de 80%. Não usar `"any maskable"` no mesmo arquivo. [opinião]
- `apple-touch-icon` de 180 px, fundo opaco. SVG como favicon. [opinião]
- `screenshots` com `form_factor` `narrow` e `wide` para a tela de instalação mais rica do Chrome. [opinião; não reconferi]

### 6.2 Instalação: as diferenças reais

| Plataforma | Como é | Marca |
|---|---|---|
| Android, Chrome | Dispara `beforeinstallprompt`; guardar o evento e oferecer botão próprio "Instalar" depois da segunda visita. | [opinião] https://web.dev/learn/pwa/installation |
| iPhone e iPad | Não existe `beforeinstallprompt`. Só manual: Compartilhar, Adicionar à Tela de Início; um relato fala em cinco toques no iOS 26. No iOS 26, site adicionado abre como app por padrão. Mostrar instrução ilustrada própria. | [web] https://developer.apple.com/forums/thread/807603 , https://bugs.webkit.org/show_bug.cgi?id=193959 , https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide |
| Windows, Edge e Chrome | Ícone de instalar na barra de endereço; vira app com janela e atalho. | [web] https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_Installable |
| Windows, Firefox | Desde a versão 143 fixa sites na barra de tarefas como app. Não cobre a especificação inteira e não vale para o Firefox da Microsoft Store. | [web] https://www.firefox.com/en-US/firefox/143.0/releasenotes , https://www.omgubuntu.co.uk/2025/09/firefox-143-release-key-changes |
| macOS, Safari | Arquivo, Adicionar ao Dock, desde o Sonoma; funciona com ou sem manifesto. | [web] https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_Installable |
| macOS, Chrome e Edge | Igual ao Windows. | [web] idem |

Detectar `display-mode: standalone` para esconder o convite em quem já instalou. Nunca pedir instalação na primeira tela.

### 6.3 Service worker

- Cache com nome versionado (`guia-v12`); apagar os antigos no `activate`.
- Casca (HTML, CSS, JS, fontes, ícones): cache primeiro, pré-carregada.
- Dados (JSON dos lugares): mostrar o cache e atualizar em segundo plano; arquivo com versão.
- Navegação sem rede: devolver a casca; sem casca, página offline própria.
- Versão nova: não trocar no meio do uso. Avisar "Atualização pronta" com botão, e só então `skipWaiting` e recarregar.
- Não guardar o próprio `sw.js` em cache; servir com `Cache-Control: no-cache`.
- Fontes: baixar do Google Fonts e servir do próprio domínio, em WOFF2, subconjunto latino. Assim entram no cache offline sem resposta opaca. `font-display: swap` e fonte reserva com `size-adjust` para o texto não pular.

Tudo [opinião].

### 6.4 Tema, barra do sistema e áreas seguras

- Guardar o tema em `localStorage` e aplicar com script curto no `<head>`, antes do CSS, para não piscar. `color-scheme: light dark` no CSS.
- `theme-color`: como há botão de tema, as duas metas com `media` não bastam, porque seguem o sistema e não o botão. Manter uma meta só e trocar o valor por JS. [opinião]
- [web, conflito] No iOS 26 há relatos de que o Safari ignora `theme-color` e pinta a barra pela cor de fundo do `html`/`body` ou de um elemento fixo no topo; o caniuse ainda lista suporte. Definir o fundo do `html` por tema e testar em aparelho real. https://developer.apple.com/forums/thread/801239 , https://bugs.webkit.org/show_bug.cgi?id=301756 , https://benfrain.com/ios26-safari-theme-color-tab-tinting-with-fixed-position-elements/
- `viewport-fit=cover`, `env(safe-area-inset-*)` na barra inferior e no cabeçalho, alturas em `dvh`. [opinião]

### 6.5 Busca local sem acento

```js
const limpa = s => s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
```

- Índice pré-calculado no carregamento: nome, categoria, bairro, palavras-chave, já limpos.
- Vários termos: todos precisam aparecer; começo de palavra vale mais.
- Dicionário de sinônimos locais: farmácia e drogaria, borracharia e pneu, açaí, "petro", "jua".
- Resultado a cada tecla; alguns milhares de itens cabem em um quadro. Acima disso, Web Worker.
- Sem resultado exato, tolerar uma letra errada.
- Campo com `type="search"`, `enterkeyhint="search"`, `autocapitalize="off"`.

Tudo [opinião].

### 6.6 Acessibilidade

- Contraste mínimo 4,5:1 para texto nos dois temas; amarelo nunca como cor de texto.
- Área de toque de 48 px; foco visível com contorno de 2 px na cor do rio.
- Marcos semânticos, `lang="pt-BR"`, link "pular para o conteúdo".
- Contagem de resultados em `aria-live="polite"`.
- Links `tel:` e `wa.me` com rótulo completo ("Ligar para Padaria X").
- Tamanhos em `rem`; aguentar zoom de texto de 200% sem cortar.
- Nada disponível só ao passar o mouse; respeitar `forced-colors`.
- Folha da ficha: foco preso dentro, `Esc` fecha, foco volta à linha de origem.

Tudo [opinião].

### 6.7 Metas

Primeira carga abaixo de 100 KB comprimidos sem as fontes; primeira tela útil em até 2 s num 4G ruim; resposta ao toque abaixo de 100 ms; segunda abertura instantânea e offline. [opinião]

## 7. Pendências

- Conferir em foto a forma real da ponte (ver achado 1) antes de desenhar o seletor de margem e o símbolo.
- Acertar a paleta com a identidade visual.
- Levantar concorrentes locais; não foram pesquisados.
- Testar em aparelho real: cortina de tema, barra do iOS 26, instalação no Firefox do Windows.
- Carrancas e o Vaporzinho ficaram fora das três direções; servem para ilustração e estados vazios. [web] Carrancas surgem por volta de 1870-1880 nas barcas do médio São Francisco; o vapor Saldanha Marinho está na orla de Juazeiro. https://en.wikipedia.org/wiki/Carranca , https://www.bnews.com.br/noticias/policia/11577-abandonada-primeira-embarcacao-do-rio-sao-franscisco.html
