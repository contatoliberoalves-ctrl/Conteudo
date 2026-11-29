# Plantão Constitucional (@constitucionalgabaritado)

Direito Constitucional no noticiário (quem escolhe o Presidente do Senado, quem assume, CPI, MP, impeachment…).

Base comum em `../cg-comum/base.mjs` (cores e fontes do @constitucionalgabaritado: base `#1c1f1e`, verde `#3b4c49`, verde-claro `#9be0a3`, gelo `#f6f7f6`; Bebas Neue + Poppins; fundo de colmeia; textura). Gerado por `../libero-comum/render-base.mjs`: `node render.mjs [id]` (nuvem: `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]`). Saída em `saida/<id>/`.

Em todo slide: `tipo`, `tema` (`verde`, `base` ou `gelo`; nunca 3 iguais seguidos), `kicker`, `titulo` (linhas; `**negrito**`, `{{verde}}`, `[[caixa]]`; `ts` = px).

Slides comuns (cg-comum): `texto` (texto, artigo) · `destaque` (`grande`: número ou palavra gigante, titulo, texto, artigo) · `lei` (citacao literal, fonte, traducao) · `lista` (itens, `numerada`) · `pegadinha` (`selo`, texto, artigo) · `cta` (texto, botao).

Fotos do autor (fora do git): `fotos/` do molde, `../carrossel-libero/fotos` ou `../carrossel-explicativo/fotos`.

## Passo a passo (ritos em etapas)
Posts de rito (PEC, impeachment, veto…) têm `etapas` no carrossel: `[{nome, quorum, resumo}]`. A `capa` sem `fotos`, `fundo` e `icone` vira a capa de passo a passo: selo "PLANTÃO · PASSO A PASSO", título em faixa, `pergunta` e a trilha das etapas com o quórum em etiqueta (sem foto). Slides: `etapa` (`etapa`: nº, `quorum`, `quorumTexto`, texto, artigo; trilha vertical com a etapa acesa) e `trilha` (o rito inteiro com resumo e quórum).

## Tipos próprios
- `capa`: `selo` (padrão "PLANTÃO CONSTITUCIONAL"), `titulo` (cada linha numa faixa verde), `pergunta` (pílula), `fotos` (1 ou 2 recortes PNG sem fundo das autoridades, em `fotos/`: saem em preto e branco; `alturaFotos`) ou `icone` (`congresso`, `stf`, `planalto`, `cpi`, `relogio`, `escudo`, `sirene`, `passaporte`) quando não houver foto; `fundo` (imagem em `fotos/`, ex.: arte de IA, com `fundoPos`) vira o fundo da capa, escurecido e puxado para o verde. Prompts prontos em `PROMPTS-CAPAS.md`.
- `linha`: passos ligados por uma linha (`itens`: [{`titulo`, `texto`, `artigo`, `n`}], `atual` acende um passo).
- `versus`: comparação em duas colunas (`lados`: [a, b]; `linhas`: [[critério, a, b]]).

Fundos de capa (nov/2026): use `"fundo": "temas/<arquivo>.jpg"` (fotos do tema em `../cg-comum/temas/`, créditos em `CREDITOS.md`) e `fundoPos` para o enquadramento. A foto entra sem véu colorido; só um escurecimento neutro atrás do título (mais forte nas capas de passo a passo, por causa da trilha).
