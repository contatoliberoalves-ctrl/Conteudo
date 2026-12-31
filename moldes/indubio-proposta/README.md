# Indubio Proposta

Propostas comerciais da Indubio Pro Marketing em A4 retrato (PDF + PNG 2×). `node render.mjs [id]` gera
`build/thumbs/<thumb>.png` (1280×720) e `saida/<id>/<id>.pdf`, `saida/<id>/<n>.png`, `painel.png`.

## dados.json (uma proposta por objeto)
| campo | o que é |
|---|---|
| `id`, `por`, `para` | identificação; `para` também vai no rodapé |
| `etiquetas` | pílulas no pé da capa |
| `escopoTexto`, `escopo[]` | blocos `{titulo, sub, itens:[{q, t}]}` (q = quantidade grande; `+` para extra); blocos alternam branco e preto |
| `numeros[]` | faixa dourada `{n, t}` abaixo do escopo (opcional; só se couber) |
| `unitarios[]` | `{t, valor, d}` cartões de preço unitário |
| `planosTitulo`, `planos[]` | `{nome, d, por, de?, destaque?, selo?}`; com `de` mostra o riscado e a economia |
| `extras[]` | `{nome, d, valor}` linha tracejada abaixo dos planos |
| `bonus` | faixa "Bônus" |
| `paginasThumbs[]` | `{titulo, texto?, thumbs:[ids], cheio?}`; sem `cheio`: 1 grande + 2 em par; com `cheio`: todas grandes (até 2) |
| `fimTitulo`, `fimTexto` | encerramento |

`[[texto]]` sai em dourado. Valores em número (`brl` formata).

## thumbs.json
Miniaturas de YouTube em `thumbs.mjs` (fundo `escuro` ou papel, título Anton com `[[palavra]]` em vermelho, `kicker`, `sub`, `px`; à direita o `objeto`: `zera`, `gabaritar`, `identificacao`, `adi`, `ms`, `pontuacao`).
`foto` = recorte PNG sem fundo em `fotos/` (fora do git; recorte com rembg `u2net_human_seg`).

## Proposta de serviço com páginas livres (`paginas`)
Com `paginas: [{tipo, ...}]` a proposta vira capa + essas páginas + encerramento (sem escopo/investimento/thumbs). Capa e rodapé: `capaPre`, `capaTitulo` (linhas; `[[palavra]]` em dourado degradê), `capaTs`, `rodapeTexto`, `servico` (linha do encerramento). Tipos:
- `sobre`: `rotulo`, `titulo`, `texto[]`, `cartoes[{t, d}]` (4 cartões numerados).
- `servicos`: `titulo`, `blocos[{t, planos, d, momentos[]}]`.
- `planos`: `titulo`, `texto`, `itens[{t, planos:[índices dos planos que incluem]}]`, `nota`; usa `planos[]` da proposta (`nome, d, por, destaque, selo`).
- `portfolio`: `titulo`, `texto`, `imagens[{src, legenda, pos}]` (a 1ª grande), `h1`, `h2`, `grade`, `tags[]`. `src` relativo a `build/` (ex.: `../../anoreg-conecta/saida/...`; essas imagens ficam fora do git).
- `passos`: `titulo`, `passos[{t, d}]`, `definir[]` (caixa "A definir juntos").
`**negrito**` também funciona nos textos.
- `marca: {nome, sub}` troca o logo da Indubio pelo nome (propostas sem a marca da agência) e tira o ícone de play. Tipo de página `plano`: um plano por página (`num`, `titulo`, `texto`, `valor`, `itens[]`, `bonus[]`, `selo`, `escuro`). No `planos`, um item com `valores` [texto por plano] mostra texto no lugar do ✓.

## Contratos (`contrato.mjs`)
Contrato de prestação de serviço na identidade da Indubio (capa preta com o logo, cartões das partes, cláusulas numeradas, tabela de entregas, faixa dourada do preço, assinaturas), A4 com paginação automática e rodapé "Página X de Y".
`node contrato.mjs <id>` lê `contratos/<id>.json` e gera `saida/contratos/<id>.pdf`. A pasta `contratos/` fica **fora do git** (CPF, CNPJ, endereço, e-mail). Campos: `plano`, `titulo` (linhas, `[[...]]` em dourado), `rodape`, `partes[{rotulo, nome, texto, nota}]`, `clausulas[{n, t, preco?{por, de, sub}, itens:[[num, texto] | ["tabela", linhas]]}]`, `local`, `assinaturas[{nome, linhas? | sub?}]`. O texto do contrato entra como veio; só muda a diagramação.
