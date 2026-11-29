# Macete (@constitucionalgabaritado)

Uma sigla ou regra para decorar, com um slide por pedaço.

Base comum em `../cg-comum/base.mjs` (cores e fontes do @constitucionalgabaritado, ver `../cg-comum/identidade.mjs`). Gerado por `../libero-comum/render-base.mjs`: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Saída em `saida/<id>/`.

Em todo slide: `tipo`, `tema` (`verde`, `base` ou `gelo`; nunca 3 iguais seguidos), `kicker`, `titulo` (linhas; `**negrito**`, `{{verde}}`, `[[caixa]]`; `ts` = px).

Slides comuns (cg-comum): `texto` (texto, artigo) · `destaque` (`grande`: número ou palavra gigante, titulo, texto, artigo) · `lei` (citacao literal, fonte, traducao) · `lista` (itens, `numerada`) · `pegadinha` (`selo`, texto, artigo) · `cta` (texto, botao).

Fotos do autor (fora do git): `fotos/` do molde, `../carrossel-libero/fotos` ou `../carrossel-explicativo/fotos`.

## Tipos próprios
- `capa`: sem foto, em três estilos que se revezam (`estilo`; **nunca o mesmo do macete anterior**, para quem passa rápido no feed não achar que é o mesmo post): `tabela` (cada pedaço vira um elemento da tabela periódica, com o inciso e o nome), `estante` (cada pedaço é a lombada de um livro) e `postit` (o texto do artigo ao fundo e a sigla num post-it). Campos: `titulo` (2 linhas), `pedacos`, `nomes` (um por pedaço, curto), `sigla`, `artigo`, `lei` (texto literal do artigo, para o postit), `tsigla`/`tt` (px).
- `letra`: `letra` (o pedaço, vazado e gigante no canto), `palavra` (com `{{pedaço}}` em verde), `texto`, `artigo`.
- `resumo`: `sigla` e `itens` ([pedaço, palavra]), `artigo`.

Visual (nov/2026): fundos lisos (sem colmeia), sem tracinho sob os títulos, artigo como linha de texto, pegadinha com fio lateral (sem caixa tracejada) e resumo como régua: cada pedaço grande à esquerda, a palavra à direita, filetes finos entre as linhas e o primeiro pedaço no marca-texto limonada.
