# Redesenho da Libs Production

O que mudou na plataforma (`moldes/pratflix/pauta`) depois da auditoria de `bugs.md`: um design system novo, a casca refeita, todas as telas redesenhadas, 53 dos 55 bugs resolvidos e recursos que faltavam. Os dados salvos continuam compatíveis: mesma chave `pauta.v2:<e-mail>`, e o que faltar numa conta antiga é completado ao abrir (`completaConta`).

## Design system
- **Tipografia:** Geist na interface, Instrument Serif nos títulos de página e números grandes, Geist Mono em rótulos curtos (datas, contagens, etapas). Uma folha de fontes só; as fontes das coleções de arte carregam quando a coleção é aberta (`fontesCol`). Antes eram cerca de 80 famílias na abertura.
- **Cores:** tema claro "papel quente" e tema escuro, com tokens (`--bg`, `--surface`, `--ink`, `--muted`, `--line`…) e uma cor por etapa (`--s-ideia` … `--s-publicado`), usada em pílulas, no calendário e no kanban. A cor da marca (`--brand`, padrão #E0457B, trocável em Identidade) só aparece em ações principais, seleção e progresso. A cor do texto sobre a marca (`--on-brand`) é calculada pelo contraste.
- **Forma:** raios pequenos, bordas finas, sombra só em camadas flutuantes (busca, modais, toast). Nada de degradês, brilho ou emoji na interface.
- **Acessibilidade:** foco visível em tudo, link "Pular para o conteúdo", modais e painéis com foco preso (Tab), fundo `inert` e foco devolvido ao fechar. Alvos de 44 px em telas de toque (`--alvo`), `prefers-reduced-motion` respeitado e rótulos para leitor de tela nos botões de ícone.
- **Responsivo:** pontos de quebra em 1279, 1023, 760 e 400 px. Testado de 360 a 1920 px sem rolagem lateral.

## Casca
- **Computador:** barra lateral de 252 px com a marca, o seletor de conta, a busca (Ctrl K / ⌘ K), a navegação em grupos (Criação, Desempenho, Marca), o nível atual e, no rodapé, Ajuda, tema claro/escuro e Sair. A barra rola por dentro (B-028).
- **Celular e tablet (< 1024 px):** barra superior (menu, busca, conta) e barra inferior com Início, Cronograma, Produção, Ideias e Mais. O menu abre por cima com fundo escuro e fecha ao tocar fora ou com Esc (B-027).
- **Busca (Ctrl K):** telas, ações (nova peça, registrar semana, exportar…), peças e ideias, navegável com ↑ ↓ Enter.
- **Ajuda (tecla ?):** perguntas frequentes curtas e a lista de atalhos.
- **Toast com ação:** apagar, remarcar, refazer o plano e remover fotos ou números mostram "Desfazer".

## Telas
- **Entrada e cadastro:** tela dividida com a proposta em 3 linhas; cadastro em 6 passos com barra de progresso. O passo 1 pergunta como a pessoa quer ser chamada (advogada, advogado, estudante) e o número da OAB (B-036). O passo dos dias exige pelo menos um dia, e a frequência é o número de dias escolhidos (B-010). O início sugere a próxima segunda (B-009). O último passo é a escolha do estilo das artes, com as séries sem foto primeiro.
- **Início:** primeiros passos em linha (sem selo por cima do título, B-014), próxima peça com capa e o botão do próximo passo, a semana com a etapa de cada peça (B-038), missões de hoje, nível, próximas capas, números com estados vazios (B-053), tarefas com links para as telas certas e os 7 stories da semana, com domingo (B-045).
- **Cronograma:** quatro vistas: Mês, Semana, Lista e 6 meses. No celular abre na Lista (B-030). A Lista e a peça aberta trocam a data sem arrastar. O calendário pinta cada peça pela etapa e mostra duas linhas de título (B-037).
- **Carrosséis, Reels, Posts e stories:** filtros com contagem numa linha que rola (B-032), busca com "Limpar a busca" e quatro densidades de grade.
- **Produção:** seis colunas que cabem em 1440 px (B-018) e, no celular, abas por etapa. Setas em cada cartão e arrastar para mudar de etapa.
- **Banco de ideias:** "Mostrando X de Y" e "Mostrar mais 60" (B-015), filtros por área, formato e pilar, e favoritas.
- **Roteiros, Tendências, Estúdio e Ética:** mesma linguagem visual. Em Tendências, os sinais rolam até a lista filtrada (B-051) e o plural está certo (B-020). O verificador de ética não acusa mais "promoção" fora de contexto comercial (B-025).
- **Insights e Analytics:** bloco escuro de leitura, números com comparação só quando há período anterior e gráfico de alcance e visitas. "Colar resposta da IA" abre o formulário já preenchido para conferir antes de salvar (B-026). Tabelas rolam dentro do cartão (B-013). No modo "só produzir" as duas telas somem do menu e do endereço (B-033).
- **Identidade:** cor da marca e estilo das artes (paleta e fonte, que não faziam nada, saíram: B-007), prévia das capas sem vazar do cartão (B-006), bios prontas com o tratamento e a OAB (B-036) e destaques com ícones (B-035).
- **Modelos e editor:** seus estilos no topo, as quatro coleções (Editorial, Escritórios, Ateliê, Clássica) em abas. O editor tem os ajustes numa coluna de 304 px (B-042) e, no celular, numa gaveta que abre por baixo (B-012). Um aviso aponta os slides com título longo, e os títulos são reduzidos até caber (B-011, B-017, B-041). "Cor de apoio" não pinta mais a etiqueta nem a foto (B-043). O nome do arquivo baixado sai sem acentos quebrados (B-023).
- **Peça aberta (visualizador):** arte inteira no celular (B-005). Painel com as etapas, data e formato, atalhos "+1 dia", "+1 semana" e "Próximo dia livre", **checklist de publicação** (ética, capa no celular, legenda, zona segura) com aviso ao avançar com itens pendentes, duplicar e apagar com desfazer (B-050). Roteiro e legenda só são gravados quando a pessoa edita; trocar o formato com roteiro próprio oferece "Refazer para…" (B-008).
- **Contas e Ajustes:** cartões de conta com números e cores; remover conta pede confirmação. Ajustes mostra o uso do espaço do navegador (B-004), a importação pede confirmação (substituir ou juntar) e guarda uma cópia antes (B-002). "Apagar tudo" tem botão vermelho e confirmação.

## Recursos novos
Desfazer ao apagar, remarcar, refazer o plano e remover fotos ou números; duplicar peça; trocar a data sem arrastar (lista, semana e peça aberta); vistas Lista e Semana do cronograma; checklist de publicação; central de ajuda com atalhos; busca Ctrl K; tema escuro; sincronização entre abas.

## Bugs
**Resolvidos (53 de 55):** B-001 a B-039, B-041 a B-053 e B-055.

Destaques dos críticos:
- **B-001:** "Manter as peças" é lido do cadastro, e refazer o plano tem desfazer.
- **B-002:** a importação é validada; um arquivo vazio ou incompleto é recusado sem tocar nos dados, e fica uma cópia em `<chave>:antes-import`.
- **B-003:** cada gravação leva um número de versão (`rev`). Se outra aba salvou antes, esta recarrega em vez de sobrescrever; o evento `storage` mantém as abas em dia.
- **B-004:** sem espaço, a mudança é desfeita e um aviso diz o que fazer.
- **B-034:** a migração da v1 acontece uma vez só, para o primeiro e-mail.
- **B-047:** o .ics tem DTSTAMP em UTC, DTEND e linhas dobradas em 75 bytes.
- **B-055:** o observador de DOM olha só `#app` e `#modal`.

**Pendentes (2):**
- **B-040** (palavras gigantes de fundo no Zine e em Escritórios): o corte é parte da arte dessas coleções. Mudar exige redesenhar o slide e conferir as 14 e 30 variações; ficou para uma rodada só de artes.
- **B-054** (slides internos da Clássica com muito espaço vazio): pede redistribuir o texto nos modelos c5, c8, c9 e c10, sem risco de quebrar as outras identidades. Também ficou para a rodada de artes.

Observação: em fotos muito altas (stories), o aviso "sua foto" agora sobe para não disputar espaço com o título, mas o relógio falso de alguns stories ainda encosta nele.

## Gancho do Ateliê
A coleção Ateliê vem de outro trabalho e mora só em `src/atelie.js` e `src/atelie.css`. A integração é opcional e protegida:
- `montar.py` inclui os dois arquivos se existirem (`PAUTA_SEM=atelie` monta sem eles).
- `app.js` cria `COLS.atelie` só se `window.ATELIE` tiver `IDT` e `TPL`. A coleção vira uma aba em Modelos e no seletor de estilos, e a chave do estilo escolhido é `atelie:<id>`.
- As capas do cronograma usam `ATELIE.dePeca(tid, info)` se existir; senão, o pacote de exemplo do modelo com o título da peça. Os títulos passam por `ATELIE.ajusta`, e as cores do editor usam `ATELIE.comCores` se existir, ou os campos `bg/sf/ink/mu/ac/ac2/on/cbg/cink`.

## Como testar
1. `python3 montar.py` e abra `dist/pauta.html`.
2. Entre com um e-mail qualquer e faça o cadastro (teste "Voltar", pular dias, estudante sem OAB).
3. Confira Início, Cronograma (as 4 vistas; troque uma data na Lista), Produção (arraste e use as setas), Banco de ideias ("Mostrar mais"), Modelos (abra o editor, baixe um PNG) e Identidade (troque a cor e o estilo).
4. Abra uma peça: avance etapas, marque o checklist, duplique, apague e desfaça.
5. Ctrl K, tecla ?, Esc em cada camada; navegue só com o teclado.
6. Abra duas abas, mude algo numa e veja a outra atualizar.
7. Repita em 390 px e no tema escuro (Ajustes › Aparência).

O teste automático usado aqui (Playwright) fez o cadastro completo, percorreu as 19 telas em 360, 390, 1440 e 1920 px, nos temas claro e escuro, sem erro de console e sem rolagem lateral. Também cobriu desfazer, duplicar, troca de data, importação (recusada e aceita), sincronização entre abas, navegador sem espaço e migração da v1.
