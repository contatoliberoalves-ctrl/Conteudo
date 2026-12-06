# Concurso com Líbero · Plataforma (@concursocomlibero)

Posts 1080×1350 da plataforma Concurso com Líbero. Identidade: cores da plataforma em fundos fixos (verde `#0BA457` → `#078A4A` em degradê leve, petróleo `#04312C`/`#062A26`, papel `#F3F7F5`; o degradê cheio com ciano fica só nas capas de curso e na plataforma), símbolo "L com visto" + "Concurso com Líbero" (Sora), menta `#B9FFF1`. Do insta pessoal (Carrossel Libero) vêm os títulos em Big Shoulders Display caixa alta, `[[palavra]]` em caixa (petróleo no verde, verde no claro), o granulado e o rodapé só com o @. Sem anel, sem número de página e sem "arrasta"; cada página leva só um sinal da marca (logo no topo na capa, no CTA e na tela única; @ no rodapé no miolo). Textos em Inter. Visual em `template.mjs`.

Gerar: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`, com `node_modules` disponível). Saída: `saida/<id>/1.png…` e `painel.png`. O render avisa quando o conteúdo passa da página ou, no estilo ficha, do cartão.

## dados.json
- **Carrossel:** `{ id, titulo, estilo, slides: [...] }`, `estilo` = `alternado` (páginas alternando verde e branco, como o azul e o off-white do Carrossel Libero), `claro` (capa e fim verdes, miolo em papel claro com faixa lateral verde) ou `ficha` (miolo como ficha branca do edital, com aba `aba` e carimbo "conferido no edital", sobre fundo petróleo com grade).
- **Tela única:** `{ id, titulo, tipo: "post", selo, manchete[], sub, numeros: [{n, rot, px}], comenta, comentaTexto }`.

Slides (`tipo`): `capa` {pre, titulo[], sub, alerta, ts} (título centralizado; `alerta` = prazo com relógio, para urgência; capa verde no alternado, papel no claro e petróleo na ficha); `numeros` {kicker, titulo[], itens: [{n, rot, px}], fonte}; `comparativo` {kicker, titulo[], colunas: [a, b], linhas: [[critério, a, b]]}; `datas` {kicker, titulo[], itens: [{data, t, destaque}]}; `lista` {kicker, titulo[], itens: [{t, d}]}; `blocos` {kicker, titulo[], itens: [{n, nome, elim, d}]} (blocos de prova); `texto` {kicker, titulo[], paragrafos[], destaque}; `cta` {titulo[], texto, comenta, botao}. `**negrito**` e `[[caixa]]` valem nos textos; `fonte` (rodapé pequeno) em qualquer slide de conteúdo.

Dados de edital: pesquise e confira em mais de uma fonte; cite os editais (número, banca, data de publicação) num slide.

Capa objetiva: só o título que o usuário pediu (e o subtítulo dele); nada de chips, selos ou números na capa. Títulos do miolo diretos ("Vagas e salários", "Datas do concurso"), sem kicker nem frases de efeito genéricas.
O conteúdo de cada página (e da tela única) se ajusta sozinho ao espaço: cresce até ocupar ~92% da altura (no máximo 1,3x) e fica centralizado; o render avisa se não couber.
- **Capa de grupo:** `{ id, titulo, tipo: "grupo", bandeira: "sp" | "pe", manchete[], rotulo (padrão "Grupo de estudos"), ts }`, 1080×1080 com tudo no círculo central (recorte do WhatsApp).

## Capas com elemento gráfico (`visual` na capa)
Para chamar atenção no feed, a capa aceita `visual` (mantém o logo no topo e o fundo do estilo):
- `numero`: número gigante vazado (`numero`, `tn`), etiqueta (`numeroSub`) e título embaixo. Ex.: "60% da prova do ENAC é uma matéria só".
- `trio`: título e três fichas brancas inclinadas (`fichas: [{sigla, nome}]`). Ex.: ENAC × ENAM × ENAP.
- `versus`: título e duas metades (branca e petróleo) com o selo VS (`lados: [linhas, linhas]`).
- `contagem`: folhinha de calendário com os dias que faltam (`dias`, `diasRotulo`, `data`) e título embaixo.
- `pilha`: título e até 4 normas novas como folhas espalhadas com a faixa "NOVIDADE" (`folhas: [{sigla, nome}]`) e selo amarelo redondo (`selo`: linhas; `seloY`, `seloR`). Ex.: "Novidades que podem cair no ENAC".
- `curva`: título e o gráfico da curva do esquecimento com as revisões (`rotulos`: 3 marcas do eixo).
- `mapas`: título e três folhas de mapa mental em leque (`folhas`: 3 nomes de matéria) com o selo amarelo (`selo`, `seloY`, `seloR`, `seloPx`). Ex.: "Mapas mentais do TJ SP".

## Mapa mental de uma página (slide `tipo: "mapa"`)
Série de mapas mentais explicados (estilo "mapas da aprovação", autoral), um assunto por página: fundo papel com grade, `kicker` ("Mapa 03 · Bloco II"), `titulo` (com `[[caixa]]`; `ts`), `numero` vazado à direita, nó central (`centro`: linhas, `cs` = px; `centroSub`), até 6 `ramos` `{t, tag, d, cor}` em duas colunas ligados ao centro por curvas (cabeçalho colorido com a incidência ou o artigo em `tag`, explicação curta em `d`, até ~25 palavras), `pegadinha` numa barra escura embaixo (`pegadinhaRot` troca o rótulo) e `fonte` pequena à direita do @. Cada ramo tem que estar na lei ou no edital; percentuais com a fonte. Ex.: `tjsp-mapas-mentais`.

## Tela única de material grátis (`tipo: "post"`, `visual: "pdf"`)
Fundo petróleo com grade, manchete (`manchete`, `ts`, `selo`, `sub`), capa do PDF desenhada à direita (`pdf: {titulo[], sub, itens[]}`, `pdfY`) com o selo "PDF grátis" e a caixa de comentário com a palavra (`comenta`, `comentaTexto`, padrão "e receba o PDF").

## Quiz rápido de uma página (`tipo: "post"`, `visual: "quiz"`)
Fundo petróleo com grade, selo "Quiz rápido" (`selo`), `assunto` numa pílula, `pergunta` (linhas, `[[palavra]]` em caixa verde; `ts`), `contexto` opcional, `opcoes` (2 a 4, viram A–D em cartões brancos; `to` = px do texto), barra "Comenta a letra" (`rodape`, padrão "gabarito nos comentários") e `fonte` em letra pequena. O `gabarito` fica só no dados.json, para a legenda ou o comentário fixado. Só pergunte o que está na lei ou no edital.

## Capas `chat`, `resultado` e `grifo`
- `grifo`: folha de PDF toda pintada de marca-texto, o marca-texto e o carimbo vermelho (`carimbo`). Ex.: `grifou-o-pdf-todo`. Na `contagem`, `tdias` muda o tamanho do número (para textos como "1·7·30").
- `chat`: conversa com IA (pergunta à direita, resposta com o trecho `errado` riscado e o selo `selo`). Ex.: `ia-inventou-artigo`.
- `resultado`: lista de aprovados com um nome em destaque (`destaque`), `cabecalho` e o `carimbo`. Ex.: `passou-quando-te-chamam`.
Varie a capa de um post para o outro (visual e estilo), para o leitor ver que é um post novo.

## Mapas mentais para o Instagram (estilo dos produtos)
Os mapas de post usam a ficha de revisão dos produtos (`mapas/mapa.mjs`, A4 deitada, 1754×1240): os .json ficam em `mapas/insta/<NN-materia>/<NN-tema>.json` (no git, porque são públicos). Gerar: `ESCALA=1 node mapas/mapa.mjs mapas/insta`. No Instagram todo mapa sai em **3 telas ligadas** (carrossel infinito): `node mapas/infinito.mjs mapas/insta/<NN-materia>/<NN-tema>.json saida/<post>` gera `1.png`, `2.png`, `3.png` (1080×1350) e `painel.png`, com o mesmo .json da ficha A4. Tela 1: título, em uma frase e o que a banca quer; tela 2: diagrama, caixas 1 e 2, fórmula e para fixar; tela 3: caixa 3, tabela, como cai, exemplo, pegadinha e passo mental. Título da tabela curto (até ~18 letras).
