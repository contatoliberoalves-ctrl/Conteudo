# VDE Concursos · base dos três moldes de aula

`gerar.py` monta o **PowerPoint editável** (texto, formas e tabelas nativas) e os PNGs de `vde-moldura`, `vde-faixa` e `vde-trilha`. O mesmo conteúdo serve nos três: só muda o `estilo` no `molde.json`.

**Identidade (não fugir dela):** a dos slides do VDE Concursos. Degradê roxo `#5A009F` → `#936CDA`, Inter, símbolo lilás `#B7ADFD`, caixas lilás arredondadas, azul `#7CCBFA` no cabeçalho de tabela, amarelo `#FFCC00` nos ramos e alertas. O autor recusou uma versão sóbria, de blocos retos e serifa: quer didático e com a cara do VDE. Fundo branco nas páginas; cor cheia só na capa e no fim (a moldura é a borda da casa).

- Gerar: `python3 moldes/vde-comum/gerar.py moldes/vde-trilha [id]` → `saida/<id>/<id>.pptx`, `.pdf` e `1.png`… Precisa de `python-pptx`, LibreOffice, `pdftoppm` e da Inter de `fontes/` instalada (`cp moldes/vde-comum/fontes/*.ttf ~/.fonts/ && fc-cache -f`).
- Logo: `assets/` fica fora do git; recrie com `logo.py` a partir de uma aula em PPTX do Drive do autor. Ícones: Phosphor (MIT), em `icones/`.
- `dados.json` (conteúdo das aulas) fica fora do git; sem ele, usa `exemplo.json`.

## Conteúdo
Aula: `id`, `titulo`, `tema`, `partes` (nomes curtos, até 5: viram o roteiro da capa e o progresso) e `slides`. Tipos: `capa` e `fim` (`titulo`, `texto`), `secao` (`numero`, `titulo`, `texto`) e, sem `tipo`, a página: `parte` (número), `icone`, `titulo` e `blocos`. `**negrito**` vira destaque roxo.

Blocos: `topicos` (`itens`); `caixa` (`rotulo`, `texto`, `cor`, e `icone` se quiser trocar); `cards` (`itens`: texto ou `{t, icone}`); `comparar` (2 `lados` com `titulo` e `itens`); `fluxo` (`itens` com `t`, `x`, até 4); `arvore` (`raiz` e `itens` com `t`, `x`, `icone`, até 4); `tabela` (`colunas`, `linhas`, `larguras`); `quiz` (`enunciado`; repita o slide com `gabarito`: `certo` ou `errado`).

Cor da caixa, sempre com o mesmo sentido: `conceito` lilás, `lei` contorno com balança, `exemplo` azul, `atencao` amarelo, `prova` degradê (o que mais importa).

Até 3 blocos por página. O texto muda de tamanho para caber; se aparecer "AVISO: não coube", divida o slide.
