# VDE Concursos · base dos três moldes de aula

`gerar.py` monta o **PowerPoint editável** (texto, formas e tabelas nativas) e os PNGs de `vde-diretriz`, `vde-parecer` e `vde-impacto`. O mesmo conteúdo serve nos três: só muda o `estilo` no `molde.json`.

- Fundo **branco** em todas as páginas; cor cheia só em `capa` e `fim`.
- Roxo `#52008F` (o do VDE Concursos) e lilás; amarelo `#FFCC00` só no alerta e na capa do Impacto.
- Gerar: `python3 moldes/vde-comum/gerar.py moldes/vde-parecer [id]` → `saida/<id>/<id>.pptx`, `.pdf` e `1.png`… Precisa de `python-pptx`, LibreOffice, `pdftoppm` e das fontes de `fontes/` instaladas (`cp moldes/vde-comum/fontes/*.ttf ~/.fonts/ && fc-cache -f`). São fontes do Google (licença OFL): abrem certas no Google Slides.
- Logo: `assets/` fica fora do git; recrie com `logo.py` a partir de uma aula em PPTX do Drive do autor.
- `dados.json` (conteúdo das aulas) fica fora do git; sem ele, usa `exemplo.json`, que mostra todos os blocos.

## Conteúdo
Aula: `id`, `titulo`, `tema`, `slides`. Tipos: `capa` e `fim` (`titulo`, `texto`), `secao` (`numero`, `titulo`, `texto`) e, sem `tipo`, a página: `parte` (nome da seção), `titulo` e `blocos`. `**negrito**` vira destaque roxo.

Blocos: `topicos` (`itens`), `caixa` (`rotulo`, `texto`, `forte: true` para alerta), `cards` (`itens` curtos), `comparar` (2 `lados` com `titulo` e `itens`), `fluxo` (`itens` com `t` e `x`, até 4), `arvore` (`raiz` e `itens` com `t` e `x`, até 4), `tabela` (`colunas`, `linhas`, `larguras`).

Até 3 blocos por página. O texto muda de tamanho para caber; se aparecer "AVISO: não coube", divida o slide.
