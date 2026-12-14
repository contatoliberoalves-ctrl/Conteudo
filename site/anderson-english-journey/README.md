# English Journey · Teacher Anderson

Plataforma de inglês refeita do zero (aluno e professor), publicada em https://claude.ai/artifact/1kfuxknfAqDoNpwQUdihof
(publique `index.html` com `root: site/anderson-english-journey` e `files` = `anderson.webp` e todos os `img/*.webp`).

- A jornada vai do Rio de Janeiro aos Estados Unidos: New York (unidade 1), San Francisco (unidade 2) e Boston (unidade 3). O mapa da rota, o cartaz de cada cidade e o mapa de ruas com as paradas são ilustrações próprias, desenhadas por código em `arte/` e gravadas em `img/*.webp`. Nada vem de banco de imagens.
- Para refazer as ilustrações: `node arte/gerar.mjs [rio nyc sf boston rota mapa-nyc mapa-sf mapa-boston]` (no ambiente em nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node arte/gerar.mjs`). Precisa de Playwright e Pillow. `node arte/gerar.mjs folha` gera só uma folha de conferência dos glifos.
- Os glifos dos lugares (`<symbol id="g-...">` no `index.html`) servem aos carimbos do passaporte e aos medalhões do mapa da rota; o `arte/gerar.mjs` lê esses símbolos do próprio `index.html`.
- As paradas ficam em `UNIDADES[].paradas` com `x` (a partir do centro) e `y` em pixels do mapa do destino (`img/mapa-*.webp`, 860 px de largura). Mudou a posição ou o número de paradas, confira o mapa e, se preciso, a altura (`mapaH`, igual à do desenho em `arte/locais.mjs`).
- A foto do professor (`anderson.webp`) fica fora do git; recorte da foto que veio embutida na prévia original.
- Tudo num arquivo só: dados (unidades, lições, leituras, diálogos, trilhas, baralhos, semana, carimbos) no topo do `<script>`, estado salvo no navegador (`localStorage`, chave `ej-v4`).
- Áudio pela voz do navegador em três velocidades (lento, normal, rápido); leituras destacam a palavra lida. Sem voz em inglês no aparelho, o diálogo e o destaque seguem pelo tempo de leitura.
- Tipos de exercício: escolha, monte a frase, pares, ouça e escreva, ouça e escolha, complete a lacuna, encontre o erro, leitura com tradução por toque e diálogo.

## Contas, aulas e app instalável
- **Contas de aluno:** ficam neste aparelho (`localStorage`: `ej-contas` com a lista e `ej-v5-<id>` com o estado de cada uma; a conta de demonstração usa `ej-v5`). Sem senha e sem nuvem por enquanto.
- **Teste de nivelamento:** `NIV_Q` no `index.html`; define nível, objetivo e meta diária da conta.
- **Aulas ao vivo:** o professor publica título, data, link e gravações em "Aulas" (`ej-aulas`); o aluno entra pelo link e a presença fica registrada na conta.
- **App instalável e offline:** `python3 montar.py` gera `dist/` (fora do git) com `<head>`, `manifest.webmanifest`, `sw.js` e ícones, para hospedar em qualquer servidor estático com https. No Artifact do claude.ai isso não funciona (sem service worker). Ao publicar versão nova, troque `VERSAO` no `sw.js`.

## Versão 7: cursos, níveis, PDF, comentários e área do professor

- **Cursos** (aba nova do aluno): Inglês com a Bíblia e missões, para viagens, para jogos e para negócios. Cada curso tem módulos e aulas; a aula abre com objetivo, vocabulário e frases com áudio, exercícios, PDF e comentários. Os versículos usam a King James (domínio público). O conteúdo novo deve ser revisado pelo professor.
- **Níveis**: A0 a C1, escolhidos pelo aluno (ou pelo teste, ou pelo professor na ficha). Os conteúdos do nível ficam marcados.
- **Como você aprende aqui**: ciclo Aprender → Praticar → Revisar → Usar na tela Hoje, com as tarefas passadas pelo professor.
- **Missões**: marcos de longo prazo e três campanhas novas.
- **Progresso**: período de 7/14/30 dias, XP por dia com meta, evolução do acerto, radar por área, lições por tipo, calendário de estudo, últimas lições, andamento dos cursos e relatório em PDF.
- **Comentários**: o aluno comenta a aula; só aparece para todos depois de aprovado pelo professor (que pode responder, ocultar ou excluir).
- **PDF**: jsPDF (cdnjs). No claude.ai o download usa a capacidade `downloads` (publicar com `capabilities: {downloads: true}`); hospedado fora, usa download comum.
- **Professor**: Visão geral (números da turma e prioridades), Alunos (busca, filtro, ficha completa com nível, meta, tarefas, anotações, gráficos, relatório, zerar progresso), Conteúdo (ocultar curso, estatística por aula, link de material, PDF), Comentários, Relatórios (comparativo, CSV e PDF da turma).
- Dados: tudo em `localStorage` deste aparelho (`ej-contas`, `ej-v5*`, `ej-cfg`, `ej-coment`, `ej-aulas`). Lucas e Camila são contas de exemplo com histórico gerado.

## Versão 8: visual novo, calendário, financeiro e curso de espanhol
- **Missões**: bilhetes com anel animado, botão "Ir" para a atividade certa e baú na esteira; roteiro da semana no mesmo formato.
- **Treino**: sala com o treino indicado para o aluno, quatro placas (Fundamentos, Trilhas, Cartões, Ouvir e ler) e fichas tipográficas por fundamento.
- **Semana**: datas reais, alternância Semana / Mês, calendário do mês com navegação e folha do dia (números, plano e o que foi estudado).
- **Progresso**: abas Visão geral, Habilidades, Vocabulário, Histórico e Passaporte; comparação com o período anterior, "três leituras rápidas" e legenda "como ler" em cada gráfico.
- **Professor**: painel com indicadores, prioridades, recado da semana (aparece no Hoje dos alunos), mapa de atividade da turma, cadastro de aluno, ficha em abas e **Financeiro** (plano, vencimento, pago/aberto, CSV). O controle financeiro é manual: o app não cobra nem recebe.
- **Curso de espanhol** ("Viaje en Español"): o aluno escolhe o idioma na barra lateral, na folha de contas ou no chip do Hoje. Jornada própria (Rio → Buenos Aires → Cusco → Ciudad de México), lições, fundamentos, textos, diálogos, cartões e cursos; o progresso de cada idioma é guardado separado (`ej-v5…` e `ej-v5…-es`). Comentários, configurações e alunos são comuns aos dois.
- Arte nova em `arte/` (`bue`, `cusco`, `mex`, `rota-es`, `locais-es`) e `img/`.
- O conteúdo em espanhol e as ilustrações foram escritos aqui e devem ser revisados pelo professor.
