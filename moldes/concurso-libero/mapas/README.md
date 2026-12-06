# Mapas mentais (Concurso com Líbero)

Ficha de revisão visual em A4 deitada, uma por tema do edital. Cada pack (concurso) fica em `kits/<id>/mapas/` (fora do git: material pago):

```
kits/<id>/mapas/pack.json            nome do pack e campos padrão (serie, concurso)
kits/<id>/mapas/NN-materia/NN-tema.json   um mapa
kits/<id>/mapas/saida/                png/ (300 dpi), pdf/ (um por mapa), relatorio.json
```

Gerar: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node mapas/mapa.mjs kits/<id>/mapas [filtro]` (rode de `moldes/concurso-libero/`). `ESCALA=1` gera PNG rápido para conferir (1754×1240); o padrão (2) é 300 dpi. O terminal marca com ⚠ o mapa em que algum texto não coube mesmo depois de encolher: encurte esse texto.

Bonecos do autor ficam em `mapas/bonecos/` (fora do git; vêm do zip "Libero_Filho_40_Personagens_Compacto" no Drive). Ao extrair, reduza para 720 px de altura e 256 cores (PIL `quantize(256, method=FASTOCTREE)`), senão os PDFs passam do limite de 7,5 MB do conector do Drive. Ícones 3D em `mapas/ic/` (Fluent Emoji, licença MIT).

## Formato do mapa (.json)

Marcação nos textos: `**azul**` (termo-chave), `!!vermelho!!` (não, nunca, exceção, prazo de pegadinha), `==marca-texto==` (o que mais cai), `__verde__` (resposta certa / instituto que salva), `\n` quebra linha. No `subtitulo` (faixa escura): `**menta**`, `!!amarelo!!`, `~~rosa~~`.

| campo | o que é | limite |
|---|---|---|
| `materia` | etiqueta do canto (ex.: "Direito Penal") | 26 car. |
| `tema` | título; `|` separa a parte em petróleo da parte em verde: `"Peculato|e suas espécies"` | ideal ≤ 30 car.; até 60 vira 2 linhas |
| `subtitulo` | a frase da faixa escura | ≤ 55 car. |
| `decor` | 3 ícones de enfeite do topo (2 à esquerda do título, 1 lápis embaixo) | nomes de `ic/` |
| `bonecos` | `{ "topo": "...", "quiz": "..." }`; `quiz: false` tira o boneco do "Como cai" | nomes abaixo |
| `frase` | caixa "Em uma frase": conceito em 1 ou 2 frases | ≤ 300 car. |
| `diagrama` | ilustração central, um dos 4 tipos abaixo, com `titulo` opcional (manuscrito, ≤ 30 car.) | |
| `banca` | post-it "O que a banca quer": o que a Vunesp cobra e como engana | ≤ 250 car. |
| `caixas` | 3 caixas (ou 4, se não houver `tabela`): `{titulo, icone, cor, sigla?, intro?, itens:[{ic, t}], nota?}` | título ≤ 18; 3 a 5 itens de ≤ 85 car.; caixa inteira ≤ 380 car. |
| `tabela` | 4ª caixa comparativa: `{titulo, icone, cab:[A, B], cores:[cor A, cor B], linhas:[[rótulo, A, B]]}` | 3 a 5 linhas; rótulo ≤ 10, células ≤ 40 |
| `formula` | 1 ou 2 faixas de memorização; `formulaSep` entre elas (`≠`, `+`, `→`, `·`) | soma ≤ 90 car. |
| `comoCai` | `{enunciado, gabarito: "CERTO"\|"ERRADO", explicacao}`: afirmativa no estilo Vunesp | enunciado ≤ 120; explicação ≤ 90 |
| `exemplo` | "Exemplo do Líbero": caso inventado, concreto, com nomes e números | ≤ 230 car. |
| `pegadinha` | "Cuidado: pegadinha" | ≤ 220 car. |
| `passos` | "Passo mental": 4 perguntas para resolver a questão | 4 × ≤ 42 car. |
| `fixar` | "Para fixar": 3 caixinhas de marcar | 3 × ≤ 30 car. |
| `fonte` | base legal no rodapé | ≤ 90 car. |

Cores (`cor`): `verde`, `azul`, `teal`, `roxo`, `vermelho`, `laranja`, `ink`. Varie as cores das 3 caixas.

### Diagramas (área de 720×262)
- `fluxo` (etapas em sequência, 3 a 5): `{tipo:"fluxo", titulo?, etapas:[{t, ic, d, cor?}], rodape?}`. `t` ≤ 20 car.; `d` ≤ 60 car. (≤ 45 com 5 etapas e rodapé).
- `versus` (dois lados): `{tipo:"versus", titulo?, a:{t, ic, cor, d:[...]}, b:{...}, centro:"×", rodape?}`. 3 ou 4 tópicos por lado, ≤ 40 car. cada.
- `linha` (linha do tempo, prazos, ordem): `{tipo:"linha", titulo?, marcos:[{t, d, ic?, cor?}], rodape?}`. 3 a 6 marcos; `t` ≤ 14, `d` ≤ 38.
- `arvore` (um conceito e seus ramos, classificação): `{tipo:"arvore", titulo?, centro:{t, ic}, ramos:[{t, d, cor?}]}`. 4 a 6 ramos; `t` ≤ 22, `d` ≤ 55; `centro.t` ≤ 14.

### Ícones (`ic/`)
abaco abas alfinete algemas alvo alvo2 ampulheta ampulheta2 aperto assinatura aviso balanca balanca2 balao balao2 bebe bomba brilho cadeado cadeirante caderno calendario camera carta cartao casa celular cerebro cerebro2 chave chave_antiga check cofre computador coroa correio corrente cronometro dado dedo desbloqueado dinheiro dinheiro2 divisorias documento elo engrenagem engrenagem2 entrada envelope escrevendo escudo estrela etiqueta exclamacao fala fechadura ferramentas fichario fogo foguete fone formatura globo grafico grafico2 grafico_desce grafico_sobe idoso ima interrogacao janela joinha juiz juiz2 lampada lapide lapis link livro livro_aberto livro_azul livro_verde livros lupa lupa2 mais mao mapa marcador martelo medalha memo microfone mouse notebook numeros nuvem ok olho pacote pagina pare pasta pasta_aberta pensamento pergaminho pergunta pessoa pessoas placa policial ponte prancheta predio proibido quebra quebra_cabeca raio regua relogio repetir revogar robo saida semaforo servidor seta_baixo sino sirene tacha teclado tesoura tesoura2 trofeu video x

(`check` = caixinha verde; `x` = xis vermelho; `proibido` = sinal de proibido; `juiz` = juíza com martelo; `juiz2` = juiz; `martelo` = martelo de obra; `revogar` = setas de repetir azul.)

### Bonecos do autor (`bonecos`)
professor_livro comemorando apontando_direita apontando_esquerda apontando_acima apontando_abaixo atencao duvida ideia pensando certo errado pegadinha importante revisao estudando cafe cansado anotando notebook mapa_mental quiz cronometro meta oab etica constitucional concurso aprovado podio cartorio carimbo certidao registro assinatura documentos podcast bem_vindo segredo memorizacao

No `topo` o boneco fica à direita do título: prefira os que apontam para a esquerda ou seguram algo (apontando_esquerda, professor_livro, ideia, atencao, importante, memorizacao, segredo, carimbo, cronometro, documentos, anotando, quiz, constitucional, duvida). Varie de um mapa para o outro. No `quiz`, o padrão é `certo` ou `errado` conforme o gabarito; troque às vezes por `pegadinha`, `duvida`, `pensando`, `segredo`, `atencao` ou `false`.

## Regras de conteúdo
- Um mapa = um tema que cabe numa página. Tema grande vira dois mapas (I e II).
- Tudo com base legal atual (dez/2026): confira artigo, prazo e número na lei (planalto.gov.br, al.sp.gov.br, tjsp.jus.br). Nada inventado; na dúvida, deixe de fora.
- "Como cai na questão" no estilo Vunesp (afirmativa de alternativa), escrita por nós, nunca copiada da prova. Alterne CERTO e ERRADO.
- "Exemplo do Líbero": caso concreto inventado, curto, com personagens (servidor Caio, escrevente Bia, juiz Dr. Paulo…).
- Sem travessão de pausa (—) nos textos; use dois-pontos, vírgula ou ponto.
