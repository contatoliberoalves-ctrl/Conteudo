# Mapa do Edital · infinito (@concursocomlibero)

Mapa mental de revisão (a série "Mapas do Edital · Revisão visual", que também existe em PDF A4) em carrossel de **3 páginas ligadas**: tudo é desenhado num painel de 3240×1350 com fundo pontilhado contínuo e cortado em 3 slides de 1080×1350. Atravessam as divisas: o pontilhado do dedo do avatar até a linha do tempo e o lápis (1 → 2), e a seta verde da revogação (2 → 3); a linha do tempo corre pelas páginas 2 e 3.

Identidade: Concurso com Líbero (logo "L com visto" + Sora, verde `#0BA457`, petróleo `#04312C`), títulos em Barlow Condensed, texto em Nunito, "tempo →" em Caveat, ícones 3D em `assets/` e o avatar 3D do Líbero em `fotos/` (fora do git, veja `fotos/LEIA.md`).

Gerar: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Saída: `saida/<id>/1.png, 2.png, 3.png` e `painel.png` (panorama). Os textos dos blocos diminuem até caber (mínimo 20px); o render avisa se não couber.

## Páginas
1. Logo, `materia` (etiqueta), `kicker` [2], `titulo1` (petróleo) e `titulo2` (verde) no mesmo tamanho (o maior que cabe), `sub` (pílula), `frase` (bloco tracejado), avatar apontando para a página 2 e `banca` (nota).
2. Linha do tempo (`linha`: `ato`, `hoje`, `anula` {t, d} em vermelho voltando, `nota` embaixo), `requisitos` e `atributos` ({t, ic, sigla, itens: [{ic, t}]}), `faixa` [vinculados, mérito], `fixar` {t, itens} e `fonte`.
3. `linha.revoga` {t, d} e `linha.tempo`, `conserto` {t, p, itens, rodape}, `tabela` {t, cols [2], linhas [[rótulo, a, b]]}, `questao`, `exemplo`, `pegadinha` ({t, p}) e `passos` {t, itens}.

## Marcações nos textos
`**x**` negrito na cor do bloco · `==x==` verde · `!!x!!` vermelho · `^^x^^` laranja · `++x++` azul · `__x__` marca-texto verde · `\n` quebra de linha.

## Limites que cabem
- `titulo2` até ~16 letras (encolhe sozinho); `sub` numa linha (~50 caracteres).
- `frase` ~55 palavras; `banca` ~45; requisitos 5 itens e atributos 4 itens de até ~20 palavras.
- `conserto` 1 frase + 3 itens + rodapé; `tabela` 4 linhas curtas; `questao`, `exemplo` e `pegadinha` ~35 palavras; `passos` 4 perguntas curtas.

Ícones (`ic`): alerta, alvo, cadeado, caixa, calendario, cerebro, chave, check, estrela, ferramentas, interrogacao, juiz, lampada, lapis, livros, lupa, pensamento, pergaminho, pessoa, predio, proibido, raio, renovar.
