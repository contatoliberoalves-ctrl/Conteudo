# Auditoria de QA · Libs Production (moldes/pratflix/pauta)

Data: 01/01/2027 · Versão testada: `dist/pauta.html` (sem fotos pessoais), gerada com `python3 montar.py`.
Como testei: Chromium (Playwright) em 1440×900, 1024×768, 768×1024, 390×844 e 360×740, tema claro e escuro (190 capturas de tela, uma por tela × tamanho × tema), fluxos completos automatizados (cadastro, visualizador, editor, métricas, contas, backup, importação, duas abas, armazenamento cheio, arrastar), folhas de contato de **todos os modelos das 3 coleções** (Editorial 14 identidades × 14 modelos, Escritórios 30 × 5, Clássica 15 × 33) com detecção automática de texto fora do slide, e leitura do código de `src/`.

Não houve nenhum `pageerror` nem `console.error` em nenhuma tela, tamanho ou tema. Os problemas são de lógica, perda de dados, layout e acabamento.

## Resumo

| Gravidade | Quantidade |
|---|---|
| Crítico | 4 |
| Alto | 15 |
| Médio | 22 |
| Baixo | 14 |
| **Total** | **55** |

Capturas em `auditoria/capturas/` (todas da versão sem fotos).

---

## Críticos

### B-001 · crítico · "Manter as peças" ao refazer o plano não mantém nada: todo o progresso é apagado
- **Onde:** Ajustes › Editar respostas e refazer o plano · `src/app.js:378` e `src/app.js:395`
- **O que acontece:** a caixa "Manter as peças que já saíram de Ideia e refazer só o restante" fica no passo 5 (`p === 4`), mas `concluirWiz()` só lê `$('#w-manter')?.checked` ao clicar em "Salvar" no passo 6, quando a caixa já não existe no DOM. `manter` sai sempre `[]` e o plano inteiro é refeito: roteiros escritos, status, números, versões e legendas somem.
- **Como reproduzir:** avance uma peça para Roteiro › Ajustes › Editar respostas › avance até o fim (a caixa vem marcada) › Salvar. Resultado no teste: 0 peças fora de "Ideia" (antes: 1).
- **Correção sugerida:** guardar a escolha em `wiz.d.manter` no evento `change` da caixa (ou ler a caixa em `lerWiz()`) e usar `wiz.d.manter` em `concluirWiz()`. Pedir confirmação antes de refazer o plano.

### B-002 · crítico · Importar um JSON válido mas incompleto apaga todos os dados e ainda diz "Arquivo inválido"
- **Onde:** Ajustes › Importar dados · `src/app.js:1076`
- **O que acontece:** `if (s.v === 2 && s.contas) S = s` troca o estado antes de validar. Com `{"v":2,"contas":[]}` (ou contas sem `posts`/`metricas`), `C` fica `undefined`, `salvar()` grava o estado vazio e o `render()` quebra. O `catch` mostra "Arquivo inválido", mas os dados já foram apagados: ao recarregar, a pessoa volta para "Sua Libs Production chegou".
- **Evidência:** `capturas/B-import-contas-vazias-apagou-tudo.png`
- **Como reproduzir:** importe um arquivo com `{"v":2,"contas":[]}` e recarregue a página.
- **Correção sugerida:** validar numa cópia (`contas.length > 0`, cada conta com `id`, `posts[]`, `metricas[]`, `tarefas{}`; completar com `contaNova()`), só então trocar `S`. Salvar um backup automático (`pauta.v2:<email>:antes-import`) e pedir confirmação ("Isso substitui todas as contas deste navegador").

### B-003 · crítico · Duas abas abertas: a última que salvar apaga o que a outra fez
- **Onde:** `src/app.js:52` (`salvar`) e ausência de ouvinte `storage`
- **O que acontece:** cada aba guarda o estado inteiro na memória e grava tudo em `localStorage`. No teste, favoritei 1 ideia na aba A e outra na aba B: ficou só 1 favorita (a da aba B). O mesmo vale para roteiros, métricas e peças.
- **Como reproduzir:** abra a plataforma em duas abas, faça uma alteração em cada uma, recarregue.
- **Correção sugerida:** `window.addEventListener('storage', e => { if (e.key === chave()) { S = carregar(); C = ...; render(false) } })` e, antes de salvar, comparar um carimbo `S.rev` para não sobrescrever uma versão mais nova (ou avisar "Esta conta foi alterada em outra aba").

### B-004 · crítico · Com o navegador sem espaço, a foto é "aplicada" mas não é salva e some ao recarregar
- **Onde:** troca de fotos em Modelos e no editor · `src/app.js:52` e `src/app.js:1069`
- **O que acontece:** `salvar()` já engole o erro de cota e mostra um aviso; logo depois o código faz `toast('Foto aplicada nos modelos.')`, que apaga o aviso. O `try/catch` da linha 1069 nunca pega nada. Cada foto ocupa cerca de 470 KB (3 fotos = 1,4 MB de estado); com o armazenamento cheio, a pessoa vê "Foto aplicada" e perde tudo o que fez desde então (o estado inteiro deixa de ser salvo).
- **Como reproduzir:** encha o `localStorage` (ou envie várias fotos grandes) e troque uma foto: aparece "Foto aplicada nos modelos.". Recarregue: a foto e as outras mudanças sumiram.
- **Correção sugerida:** `salvar()` deve devolver `true/false`; só mostrar "Foto aplicada" quando `true`, e desfazer a foto da memória quando `false`. Guardar as fotos em IndexedDB (fora do JSON principal), reduzir para 1080 px com qualidade 0,8 e mostrar o espaço usado em Ajustes.

---

## Altos

### B-005 · alto · Visualizador de peça no celular corta a arte (só aparece metade do slide)
- **Onde:** visualizador (modal), 390 e 360 px · `src/estudio.css:304-306`
- **O que acontece:** `.slide-arte` tem `height:min(66vh, 680px)` e `aspect-ratio:4/5`. No celular a largura necessária (≈445 px) não cabe, o flex encolhe a largura, mantém a altura, e a arte escalada pela largura é cortada à direita: "pensão ali…", "@ANASOUZA", "PASSO A PASS". Os chips de status também ficam cortados no pé da tela.
- **Evidência:** `capturas/B-visualizador-390-arte-cortada.png`
- **Correção sugerida:** no celular, `width:100%; height:auto; max-height:66vh` e deixar o `aspect-ratio` mandar; ou calcular `height:min(66vh, calc((100vw - 120px) * 1.25))`.

### B-006 · alto · Identidade: a "Prévia das capas" vaza do cartão, cria rolagem lateral e cobre "Destaques sugeridos"
- **Onde:** `#identidade` em 1440 (scrollWidth 1452), 1024 (1076) e 768 (848) · `src/style.css:213`
- **O que acontece:** `.prev-grade { grid-template-columns:1fr 1fr }` usa `minmax(auto, 1fr)`; a arte (540 px de base) impõe largura mínima, as capas saem do cartão, passam da borda da tela e ficam por cima do título do cartão "Destaques sugeridos".
- **Evidência:** `capturas/B-identidade-previa-vaza.png`
- **Correção sugerida:** `grid-template-columns:repeat(2, minmax(0, 1fr))` e `min-width:0` nas capas; limitar a altura das capas verticais.

### B-007 · alto · Paleta e fonte escolhidas em Identidade não mudam nada nas capas
- **Onde:** Identidade › Paleta das capas / Fontes dos títulos · `src/app.js:295-297`, `669-671`; cadastro passo 6 (`src/app.js:382`)
- **O que acontece:** `capa()` usa a arte do estilo escolhido sempre que existe um (`artePost`), e o cadastro obriga a escolher pelo menos 1 estilo. Logo a paleta e a fonte só afetam o fallback, que quase nunca aparece. No teste, o HTML da prévia ficou idêntico depois de trocar paleta e fonte. A tela diz "Tudo o que você cria na Libs Production usa estas escolhas" e a missão "Identidade visual" dá +25 XP por uma escolha sem efeito.
- **Como reproduzir:** Identidade › clique em "Grafite e areia" e "Fraunces + Inter": a prévia não muda.
- **Correção sugerida:** decidir uma fonte de verdade: ou a paleta/fonte alimentam as cores da identidade do estilo (via `comCores`/`estilo[tid].cores`) ou a seção sai de Identidade e vira "Cores dos modelos" no editor. Enquanto não houver efeito, esconder a seção.

### B-008 · alto · Trocar o formato (ou o título) da peça não atualiza o roteiro: prévia com telas de proporções misturadas
- **Onde:** visualizador › Programar › Formato · `src/app.js:866` e `src/app.js:900`
- **O que acontece:** ao abrir a peça, o roteiro gerado é gravado em `p.roteiro`. Mudar o formato de Carrossel para Reels deixa o roteiro "CARROSSEL · 7 a 10 slides": a prévia mostra capa 9:16 de reels e 7 slides 4:5 de carrossel. O título editado também não entra no roteiro (a capa da arte usa o título novo, as telas seguintes seguem com o antigo).
- **Evidência:** `capturas/B-formato-trocado-roteiro-antigo.png`
- **Correção sugerida:** só gravar `p.roteiro` quando a pessoa editar; enquanto `p.roteiro` for igual ao gerado, regenerar ao trocar formato/título. Se já houver texto editado, perguntar "Refazer o roteiro para Reels?".

### B-009 · alto · O plano começa na semana que já passou: a pessoa entra com peças atrasadas no primeiro dia
- **Onde:** cadastro › passo 4 "Começar na semana de" · `src/app.js:343`
- **O que acontece:** o padrão é `segunda(somaDias(hoje(), 1))`, a segunda-feira da semana atual (e não da próxima), salvo aos domingos. Cadastrando numa sexta (01/01/2027), o início ficou 28/12/2026; as peças de 28 e 30/12 já nascem atrasadas ("Atrasadas: 2" em Insights) e a semana 1 nunca pode ser "completa".
- **Como reproduzir:** cadastre numa quinta, sexta ou sábado e veja Insights › Atrasadas.
- **Correção sugerida:** `segunda(somaDias(hoje(), 7))` quando hoje não for segunda (ou a próxima segunda sempre), e não gerar peças em datas anteriores a hoje.

### B-010 · alto · Os dias da semana escolhidos no cadastro são descartados sem aviso
- **Onde:** cadastro passo 4 › Dias · `src/app.js:392`
- **O que acontece:** `if ((d.dias || []).length !== d.freq) d.dias = []`. Com 3×/semana, se a pessoa marca também o sábado (4 dias acesos na tela), o plano sai só em seg/qua/sex. Além disso, ao desmarcar todos os dias a tela volta a mostrar os dias padrão acesos.
- **Como reproduzir:** passo 4 › 3× › marque Sáb › conclua. `perfil.dias = []`, dias usados = 1, 3, 5.
- **Correção sugerida:** ajustar `freq = dias.length` quando a pessoa mexe nos dias (ou travar a seleção no número da frequência com aviso "escolha 3 dias"); nunca descartar sem dizer.

### B-011 · alto · Título longo estoura o slide no editor e no PNG baixado
- **Onde:** editor de modelos e exportação · `src/app.js:785-790` (`ajustaTextos`), `src/app.js:1073` (Preencher com uma peça)
- **O que acontece:** `ajustaTextos` só reduz quando o título passa da largura; na coleção Editorial (`.ex`) a altura não é checada. "Preencher com uma peça" com "Até quando o filho tem direito a pensão?" gera um título gigante que passa por trás da foto e sai pelo pé do slide; o PNG de 1080 px sai assim.
- **Evidência:** `capturas/B-editor-titulo-longo.png`, `capturas/B-png-exportado-titulo-estoura.png`
- **Correção sugerida:** no Editorial, reduzir também enquanto `t.scrollHeight > alturaMáxima` (ou enquanto o título invadir a área da foto); definir `max-height`/`line-clamp` por modelo; avisar no editor "Título longo: encurte para até 6 palavras".

### B-012 · alto · Editor de modelos no celular: os controles ocupam a tela e parte deles some
- **Onde:** editor (390×844) · `src/modelos.css:176`, bloco `.ed-aj`
- **O que acontece:** cabeçalho com 5 botões empilhados, o X numa linha sozinho, cores e controles ocupando a primeira tela inteira; na seção Foto só aparece "Horizontal" (Zoom e Vertical ficam cortados); os slides só começam abaixo da dobra.
- **Evidência:** `capturas/B-editor-390-controles.png`
- **Correção sugerida:** no celular, slides primeiro e controles numa gaveta inferior recolhível ("Ajustes ▴"), X fixo no canto superior direito, selects lado a lado.

### B-013 · alto · Insights e Analytics no celular: botão vaza do cartão e cria rolagem lateral
- **Onde:** cartão "Como alimentar os números", 390 e 360 px (scrollWidth 445) · `src/app.js:599`
- **O que acontece:** o botão "Usar só para produzir e organizar" fica ao lado do título no `.card-h` e sai 55 px para fora da tela; o sobretítulo quebra em 3 linhas ("COMO / ALIMENTAR / OS NÚMEROS").
- **Evidência:** `capturas/B-insights-390-botao-vaza.png`
- **Correção sugerida:** `.conectar .card-h { flex-wrap:wrap }` e botão em largura total abaixo do título em telas < 640 px.

### B-014 · alto · "Primeiros passos": o selo "+25 XP" fica por cima dos títulos
- **Onde:** Início, cartão Primeiros passos (1440 e 1024, claro e escuro)
- **O que acontece:** "+25 XP" está posicionado no canto e sobrepõe "Identidade visual", "Primeiro roteiro" e "Primeiros números". É a primeira coisa que a pessoa vê depois do cadastro.
- **Evidência:** `capturas/B-passos-xp-sobreposto.png`
- **Correção sugerida:** colocar o selo em linha própria abaixo da descrição ou reservar `padding-right` no cartão; em 5 colunas estreitas, usar 3 + 2 ou rolagem horizontal.

### B-015 · alto · Banco de ideias mostra só 120 de 450 ideias, sem "ver mais"
- **Onde:** `#ideias` · `src/app.js:539-540`
- **O que acontece:** o contador diz "450 ideias", mas `lista.slice(0, 120)` corta o resto sem aviso nem paginação. As ideias 121–450 só aparecem se a pessoa filtrar.
- **Correção sugerida:** botão "Mostrar mais 60" ou rolagem infinita e texto "Mostrando 120 de 450".

### B-016 · alto · Modais e editor não recebem o foco e não prendem o Tab
- **Onde:** visualizador (`src/app.js:878`), modais (`src/app.js:909`), editor (`src/app.js:745`)
- **O que acontece:** ao abrir, o foco fica no `body` (visualizador) ou no botão de trás (editor). Depois de 60 Tabs no visualizador o foco estava em "Hoje", na página de trás. Ao fechar, o foco não volta para quem abriu. Esc funciona.
- **Correção sugerida:** focar o primeiro controle ao abrir, prender o Tab dentro do diálogo (ou usar `<dialog>` com `showModal()`), marcar o fundo com `inert` e devolver o foco ao elemento que abriu. Trocar `aria-label="Detalhes"` genérico pelo título do modal.

### B-017 · alto · Miniaturas das artes com títulos cortados e partidos no meio
- **Onde:** Início › Próximas peças, Produção, Cronograma, Identidade, grade de Modelos · `src/app.js:252` (`capaSerie`, variação `foto`), `src/app.js:741` (grade de Modelos sem `ajustaTextos`)
- **O que acontece:** a capa "foto" separa o título em "pílula" (primeiras palavras) e "título" (1 ou 2 últimas palavras): "Quando buscar orientação jurídica sobre pensão alimentícia" vira "pensão alimentíci" cortado na borda; "Até quando o filho tem direito a pensão?" vira "a pensão?". Na grade de Modelos as miniaturas não passam por `ajustaTextos` (só o editor e o assistente passam), então títulos que no editor cabem aparecem estourados.
- **Evidência:** `capturas/B-proximas-pecas-titulo-cortado.png`
- **Correção sugerida:** chamar `ajustaTextos` também nas `.th` da grade e nas capas (`escalaArtes` já percorre as `.arte`); na variação `foto`, usar `partesTit` (corte por dois-pontos ou ~40% das palavras) em vez das 1–2 últimas palavras e limitar o título a 2 linhas com redução de fonte.

### B-018 · alto · Produção (kanban): "Programado" e "Publicado" ficam fora da tela em 1440 px
- **Onde:** `#producao`
- **O que acontece:** 6 colunas, só 4 visíveis em 1440×900; a rolagem horizontal não tem indicação. Como o objetivo do quadro é chegar em "Publicado", a coluna final escondida confunde.
- **Evidência:** `capturas/B-kanban-colunas-escondidas.png`
- **Correção sugerida:** colunas de `minmax(200px, 1fr)` para caber as 6 em ≥1280 px, sombra/seta de rolagem nas bordas e, no celular, abas por etapa.

### B-019 · alto · Capas verticais (reels/stories): textos sobrepostos e selo em cima do relógio falso
- **Onde:** Reels, Posts e stories, visualizador, Cronograma (série Editorial `es3`)
- **O que acontece:** o pré-título em branco pequeno ("Por que escolhi", "Um dia na minha", "TITULO NOVO EDITADO") cai em cima do título manuscrito grande; o chip "IDEIA" fica por cima do relógio "08:47"; toda capa de reels tem o mesmo "08:47" e a mesma silhueta, o que deixa a grade repetitiva.
- **Evidência:** `capturas/B-reels-390-sobreposicao.png`
- **Correção sugerida:** reservar espaço entre pré-título e título (margem fixa ou pré-título acima em fundo sólido), mover o chip de status para o canto inferior, variar ou retirar o relógio.

---

## Médios

### B-020 · médio · Português errado em Tendências: "Mais conexãos", "Mais alcances"
- **Onde:** Tendências › "Escolha o formato pelo resultado" · `src/app.js:838`
- **O que acontece:** o texto é montado com `Mais ${k.toLowerCase()}s`.
- **Correção sugerida:** plural no dado (`{ k:'Conexão', plural:'Mais conexão' }`) ou rótulos fixos: "Mais salvamentos", "Mais compartilhamentos", "Mais comentários", "Mais alcance", "Mais conexão".

### B-021 · médio · Aspas duplicadas no gancho dos reels: "““Quem é demitido… Será?”"
- **Onde:** roteiro de reels com modelo "mito" · `src/app.js:154` + `src/conteudo.js:28`
- **O que acontece:** o gancho já vem com aspas (`“${x.m}” Será?`) e o roteiro põe outras aspas em volta.
- **Correção sugerida:** tirar as aspas do gancho antes de envolver (`gancho.replace(/^“|”$/g, '')`) ou não envolver quando já começa com “.

### B-022 · médio · Datas com maiúscula errada: "Qua, 06 De Jan · Semana 2"
- **Onde:** grades de peças, Produção, listas · `src/style.css:170`, `208`, `259` (`text-transform:capitalize`)
- **Correção sugerida:** remover `capitalize` e formatar no JS só a primeira letra ("Qua, 06 de jan · semana 2").

### B-023 · médio · Nome do arquivo baixado sai quebrado: "apresentac-a-o-vinho-ce-u.zip"
- **Onde:** exportação do editor · `src/app.js:820`
- **O que acontece:** `normalize('NFD').replace(/[^\w]+/g, '-')` troca os acentos soltos por hífen.
- **Correção sugerida:** `normalize('NFD').replace(/[\u0300-\u036f]/g, '')` antes de trocar o resto por hífen (→ "apresentacao-vinho-ceu.zip").

### B-024 · médio · Tarefas do cronograma citam abas que não existem
- **Onde:** Início › Tarefas da semana / Cronograma · `src/conteudo.js:109-112`
- **O que acontece:** "Escreva a bio no gerador da aba Perfil", "Escolha a paleta… na aba Perfil › Identidade", "anote… na aba Métricas" (as abas se chamam Identidade e Analytics). "Escolha 3 pilares de conteúdo" não tem onde ser feito.
- **Correção sugerida:** atualizar os textos para os nomes atuais, com link para a tela (`#identidade`, `#analytics`); criar a escolha de pilares ou trocar a tarefa.

### B-025 · médio · Uma ideia da própria plataforma dispara "Revise antes de publicar" no verificador de ética
- **Onde:** `src/tendencias.js:69` ("Golpe da semana: o site falso de promoção") × `src/conteudo.js:217` (regex `promo[cç][aã]o`)
- **O que acontece:** a palavra "promoção" (do golpe) é lida como divulgação de preço do escritório: a plataforma sugere e depois proíbe a mesma peça.
- **Correção sugerida:** restringir a regra a contexto de serviço ("promoção de/na consulta", "honorários em promoção") ou trocar o título da ideia por "o site falso de ofertas".

### B-026 · médio · "Colar a resposta da IA" grava dados errados sem mostrar antes
- **Onde:** Analytics › Colar a resposta · `src/app.js:1053-1057`
- **O que acontece:** "Data: 08/11/2026" é ignorada e a semana é gravada com a data de hoje; "Alcance: 5,2 mil" vira 5,2; "Visitas ao perfil: 30" é ignorado (o regex só aceita uma palavra antes dos dois-pontos). Tudo é salvo direto, com "+30 XP".
- **Correção sugerida:** aceitar dd/mm/aaaa e "mil", mapear sinônimos ("visitas ao perfil", "compartilhamentos", "contas alcançadas") e abrir o formulário "Registrar semana" já preenchido para a pessoa conferir antes de salvar.

### B-027 · médio · Menu do celular sem fundo escuro e não fecha tocando fora
- **Onde:** botão "Mais" da barra inferior · `src/style.css:477-478`
- **O que acontece:** a gaveta cobre 70% da tela, o conteúdo atrás continua visível e clicável, e tocar fora não fecha (no teste `menu-aberto` continuou ativo). Esc também não fecha.
- **Evidência:** `capturas/B-menu-mobile-sem-fundo.png`
- **Correção sugerida:** camada `::before` escura em `body.menu-aberto` que fecha ao toque, Esc fecha, foco vai para o primeiro link.

### B-028 · médio · Barra lateral esconde metade do menu em telas de até 900 px de altura
- **Onde:** barra lateral · `src/style.css:77` (`overflow-y:auto; scrollbar-width:none`)
- **O que acontece:** em 1440×900 e 1024×768 o menu é cortado em "Estúdio"; Ética, Modelos, Contas, Ajustes, o cartão de nível e "Sair" só aparecem rolando a barra, que não tem barra de rolagem nem sombra indicando que há mais.
- **Correção sugerida:** compactar (itens de 36 px, separadores menores), mostrar sombra de rolagem no pé, ou mover nível/conta para um rodapé fixo.

### B-029 · médio · Foco de teclado invisível na barra lateral
- **Onde:** `src/style.css:24`
- **O que acontece:** o contorno de foco usa `var(--brand)`, a mesma cor do fundo da barra lateral.
- **Correção sugerida:** `.side :focus-visible { outline-color:#fff }`.

### B-030 · médio · Calendário no celular: sem títulos, sem datas comemorativas e sem como criar peça no dia
- **Onde:** Cronograma, 390/360 px · `src/style.css:233`, `487`
- **O que acontece:** `.cp-t` e `.cal-data` ficam escondidos (só miniaturas de 42 px); o "+" de cada dia tem `opacity:0` e só aparece no hover, que não existe no toque. Arrastar também não funciona no toque (HTML5 drag and drop).
- **Correção sugerida:** no celular, vista em lista por semana ou agenda; "+" sempre visível; mover peça pelo campo de data do visualizador (já existe) com dica na tela.

### B-031 · médio · Alvos de toque menores que 44 px no celular
- **Onde:** 390/360 px: Banco de ideias (379 controles), Tendências (80), Cronograma (53), Roteiros (20), Identidade (18), Início (10)
- **O que acontece:** chips e segmentados com 40 px, `.btn.sm` com 38 px, cores em Contas com 20×20, cores em Identidade com 34×34, marcar missão com 34×34, links "Cronograma ›" com 23 px de altura, "+" do calendário com 26×26.
- **Correção sugerida:** `min-height:44px` em `.chip`, `.seg button`, `.btn.sm` no celular; cores de 40 px com 8 px de espaço.

### B-032 · médio · Filtros quebram em 2 linhas e há rolagem lateral nas grades de peças no celular
- **Onde:** Reels, Carrosséis, Posts e stories (390 px): segmentado "Todas · Ideias · Em produção · Programadas · Publicadas" ocupa 2 linhas; também causa 1–9 px de rolagem lateral em Carrosséis/Reels a 360 e 390 px (cartões com `gc-info` passando da borda).
- **Correção sugerida:** segmentado com rolagem horizontal (`overflow-x:auto; flex-wrap:nowrap`) e `min-width:0` nos cartões da grade.

### B-033 · médio · Modo "só produzir" ainda abre Insights e Analytics pelo endereço
- **Onde:** `src/app.js:955`
- **O que acontece:** o menu esconde as telas, mas `#analytics` e `#insights` abrem normalmente.
- **Correção sugerida:** em `render`, se `modo === 'produzir'` e a rota for de números, redirecionar para `#inicio` (ou mostrar "Ative os números em Ajustes").

### B-034 · médio · Dados antigos (v1) são copiados para qualquer e-mail que entrar no navegador
- **Onde:** `src/app.js:48`
- **O que acontece:** se não há dados v2 para o e-mail, `carregar()` importa `pauta.v1` sem marcar como migrado. Cada e-mail novo no mesmo computador recebe o plano de quem usou a versão antiga.
- **Correção sugerida:** migrar uma vez e apagar (ou renomear) `pauta.v1` depois de migrar; perguntar "Encontramos dados de uma versão anterior. Usar nesta conta?".

### B-035 · médio · "Destaques sugeridos" com siglas de 2 letras e repetidas
- **Onde:** Identidade › Destaques sugeridos · `src/app.js:673`
- **O que acontece:** círculos "SO", "PE", "GU", "CO", "VI", "DÚ", "CO" (Compras e Conteúdos com a mesma sigla). Parece gerado automaticamente e não serve como capa de destaque.
- **Correção sugerida:** usar ícones de linha (já existem em `IP`) na cor da marca, com o nome abaixo; ou ligar ao modelo `s3` (Destaques) da coleção.

### B-036 · médio · Bios com "Advogado(a)" e "OAB/UF 000000"
- **Onde:** Identidade › Bio pronta · `src/app.js:660-662`
- **O que acontece:** o texto pronto tem marcação de gênero genérica e número de OAB falso; a pessoa precisa editar antes de copiar, e a contagem "128 caracteres" não considera a troca.
- **Correção sugerida:** perguntar no cadastro (passo 1) "Advogado/Advogada/Estudante" e o número da OAB; usar nas bios, nos roteiros ("Prazer, …") e nas artes.

### B-037 · médio · Calendário desktop: status quase invisível e títulos cortados em 12 letras
- **Onde:** Cronograma (1440) · `src/style.css:228-229`
- **O que acontece:** todo cartão é azul-marinho e o status aparece só num filete de 3 px à esquerda; a legenda mostra "Ideia" em cinza, mas o cartão de ideia é marinho. Com 150 px de coluna, o título mostra "Quem sou e…", "Posso desistir…". Dias de fora do mês mostram o "+" sempre visível; os do mês, só no hover.
- **Correção sugerida:** cartão com fundo claro na cor do status (como os chips), título em até 2 linhas, "+" com o mesmo comportamento em todos os dias.

### B-038 · médio · "Sua semana" no Início: coluna estreita com títulos em 6 linhas
- **Onde:** Início, cartão Sua semana (1440 e celular)
- **O que acontece:** o anel ocupa metade do cartão vazio e a lista fica com 160 px: "Quando buscar orientação jurídica sobre pensão alimentícia" quebra em 6 linhas.
- **Correção sugerida:** anel menor em cima e lista em largura total, com título em 2 linhas e reticências.

### B-039 · médio · Início no celular: cabeçalhos de cartão quebram feio
- **Onde:** Início, 390 px
- **O que acontece:** "Tarefas da semana / 1" (o número vai sozinho para a linha de baixo) e "0/4 · +15 XP / cada"; missões com 4 linhas de texto espremidas entre a caixa e o "+10".
- **Correção sugerida:** `.card-h` em coluna no celular, contador abaixo do título; `white-space:nowrap` em "semana 1".

### B-040 · médio · Palavras gigantes de fundo saindo do slide em vários modelos
- **Onde:** Editorial `ea5` (Zine), capa, nas 14 identidades ("exagerando" de -52 a 592 px num slide de 540); Escritórios "Palavra Gigante" e "Azul Manchete", capa de o1–o4 ("ADVOCACIA", "DIREITO" 10–20 px para fora)
- **O que acontece:** no Zine, a palavra de fundo é cortada dos dois lados e passa por trás da foto e da estrela, parecendo erro; nos Escritórios o corte é pequeno e parece descuido.
- **Evidência:** `capturas/B-zine-texto-fora.png`
- **Correção sugerida:** se o sangramento é intencional, deixá-lo claro (palavra inteira sangrando só de um lado, opacidade menor); senão, reduzir com `ajustaTextos` como o título.

### B-041 · médio · Slide 4 da série Apresentação: título encosta na foto redonda
- **Onde:** Editorial `ea1`, slide 4 ("Por que eu escolhi esta área?") em todas as identidades (ver `capturas/B-editor-titulo-longo.png`, 4º slide)
- **O que acontece:** a última linha do título fica por trás do círculo da foto e da etiqueta "É AQUI".
- **Correção sugerida:** reservar a área da foto (grid com título em cima e foto embaixo) ou limitar o título a 2 linhas.

---

## Baixos

### B-042 · baixo · Editor no computador: controles ocupam 330 px e os slides ficam com 270 px de altura
- **Onde:** editor, 1440×900 (`capturas/B-editor-titulo-longo.png`)
- **Correção sugerida:** controles numa coluna lateral de 300 px e slides maiores (`--s:.9`), ou controles recolhíveis.

### B-043 · baixo · Editor: a cor "Fundo escuro" pinta também a etiqueta do título e a silhueta da foto
- **Onde:** Editorial, campo Cores (ao pôr amarelo em "Fundo escuro", a pílula da capa e a silhueta ficaram amarelas)
- **Correção sugerida:** renomear para o que a cor realmente muda ("Cor de apoio") ou separar as variáveis.

### B-044 · baixo · O número ao lado de "Modelos" no menu ignora a coleção Escritórios
- **Onde:** `src/app.js:315` (`editorial.TPL.length + classica.TPL.length` = 47)
- **Correção sugerida:** somar `escritorio.TPL.length` ou tirar o número (não é pendência, então não precisa de contador).

### B-045 · baixo · "Stories da semana" no Início não tem domingo
- **Onde:** `src/app.js:478` (`STORIES_SEMANA.slice(0, 6)`)
- **O que acontece:** aos domingos nada fica destacado como "hoje", embora a missão do dia use a ideia de domingo.
- **Correção sugerida:** mostrar os 7 dias (grade de 7 ou rolagem).

### B-046 · baixo · Quem escolhe o domingo como dia recebe a apresentação e as datas comemorativas no fim da semana
- **Onde:** `src/app.js:107` (`.slice().sort()` coloca 0 = domingo como primeiro dia, `k === 0`)
- **Correção sugerida:** ordenar por `(d + 6) % 7` (segunda primeiro).

### B-047 · baixo · Arquivo .ics fora do padrão
- **Onde:** `src/app.js:929-930`
- **O que acontece:** `DTSTAMP` usa a data do post às 09:00 sem fuso (deve ser o momento da exportação em UTC com `Z`); linhas longas não são dobradas em 75 bytes (RFC 5545). Alguns calendários recusam ou duplicam os eventos.
- **Correção sugerida:** `DTSTAMP:<agora em UTC>Z` e dobrar linhas longas.

### B-048 · baixo · Trocar de tela com a peça aberta desenha a página duas vezes
- **Onde:** `src/app.js:959` (`fecharVw()` já chama `render(false)` e depois vem `render()`)
- **Correção sugerida:** em `fecharVw`, aceitar um parâmetro para não renderizar quando chamado pelo `hashchange`.

### B-049 · baixo · Tela de entrada: "Ainda não é aluno da PratFlix?" sem link
- **Onde:** `src/app.js:940`
- **Correção sugerida:** link para a página de matrícula da PratFlix ou remover a frase.

### B-050 · baixo · Apagar peça: confirmação discreta e sem desfazer
- **Onde:** `src/app.js:987`
- **O que acontece:** o botão de lixeira vira o texto "Apagar?" sem ícone nem cor de perigo; o segundo clique apaga sem volta. O `aria-label` continua "Apagar peça".
- **Correção sugerida:** botão vermelho "Confirmar exclusão" e toast com "Desfazer" por 5 s.

### B-051 · baixo · Tendências: clicar num cartão de "resultado" filtra uma lista que está 1000 px abaixo
- **Onde:** `src/app.js:838` e `1010`
- **O que acontece:** o filtro é aplicado, mas a página não rola até a lista; parece que o clique não fez nada.
- **Correção sugerida:** rolar até `.virais` depois de filtrar e marcar o cartão escolhido.

### B-052 · baixo · Silhueta cinza em todas as capas da versão sem fotos
- **Onde:** capas e modelos da `dist/pauta.html`
- **O que acontece:** a mesma silhueta genérica aparece em todas as artes (Início, Reels, Modelos); passa impressão de produto inacabado para quem ainda não subiu fotos.
- **Correção sugerida:** enquanto não houver foto, usar uma composição tipográfica ou textura da identidade no lugar da foto, com um botão discreto "Pôr sua foto".

### B-053 · baixo · Cartões de números vazios com traços gigantes e barras fantasmas
- **Onde:** Início (Seguidores, Alcance), Contas
- **O que acontece:** "—" enorme no lugar do número, 8 barras vazias e "ALCANCE POR SEMANA · 8 SEMANAS" sem nenhuma semana registrada; cara de protótipo.
- **Correção sugerida:** estado vazio próprio: ícone, uma frase ("Registre sua primeira semana para ver a evolução") e o botão.

### B-054 · baixo · Clássica: slides internos quase vazios
- **Onde:** coleção Clássica, vários modelos (c5, c8, c9, c10): texto pequeno no topo e 60% do slide vazio
- **Correção sugerida:** subir o corpo de texto para 22–26 px (na base 540) e distribuir verticalmente.

### B-055 · baixo · Peso de abertura: 80 famílias/estilos de fonte do Google e observador de DOM global
- **Onde:** `src/index.html:10-13` (4 folhas, 49 famílias, 80 entradas), `src/app.js:292`
- **O que acontece:** todas as fontes de todas as identidades são pedidas na abertura (HTML de 512 KB), mesmo quem usa um estilo só. O `MutationObserver` no documento inteiro recalcula a escala de todas as `.arte` a cada mudança. Abrir Modelos levou cerca de 1,5 s.
- **Correção sugerida:** carregar só as fontes da interface no início e as da identidade sob demanda (`FONTES_URL` já existe por coleção); observar só `.page` e `#modal`.

---

## Verificado e sem problema
- Nenhum erro de JavaScript em 19 telas × 5 tamanhos × 2 temas, nem nos fluxos.
- E-mail com maiúsculas entra na mesma conta (é convertido para minúsculas).
- Limite de 4 áreas com aviso; nome com menos de 2 letras bloqueia "Continuar".
- Nenhum título do plano repetido em 78 peças; sem `{t}` ou `[ ]` soltos nos títulos.
- Arrastar no calendário e no kanban funciona no computador; Esc fecha visualizador, modal e editor.
- Exportação PNG e ZIP funcionam (PNG de 1080×1350 em cerca de 0,5 s).
- Tema escuro sem texto ilegível nas telas principais.
