# Carrossel Eduarda Chiclete

Identidade visual atual da Eduarda Caraciolo (Advogada · Direito Civil e ECA), a mesma do site dela
(`plataformas/eduarda/`). Desde dez/2026, **todo post novo dela sai neste molde**. Os moldes antigos
(Carrossel Eduarda, Pop, Diva, Moderno e Post Eduarda) ficam só como arquivo.

- **Cores** (fixas): rosa chiclete `#FF8AC6`, rosa forte `#E9529A`, vinho-amora `#6B1236`, creme `#F8EDE6`, blush `#FFD3E7`, tinta `#2B0D1A`.
- **Fontes**: Inter Tight 800 nos títulos (bem apertada), Inter Tight no texto, Space Mono no microtexto e nos rótulos, Caveat só para `*cursiva*`.
- **Elementos**: papel quadriculado com granulado, asterisco gordo, selo-estrela no cabeçalho, moldura de seleção com alças nos cantos, cards com sombra sólida, barras do Instagram, microtexto repetido.
- **Cabeçalho e rodapé** em todos os slides: "Eduarda Caraciolo · Advogada", selo-estrela (texto do campo `selo`, padrão "OAB"), "Direito Civil para a OAB"; @eduardacaraciolo, "arrasta" e a página.

```
CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node render.mjs [id]
```
Saída: `saida/<id>/1.png … N.png` e `painel.png`. O render diminui o título (até 70%) e o texto (até 24px) se não couber e avisa se ainda estourar ou se faltar foto.

`converter.py` converteu os posts dos moldes antigos (textos copiados como estão). Ele só acrescenta posts que ainda não estão no `dados.json`; ajustes feitos à mão não são sobrescritos.

## Fotos
Nomes das fotos baixadas do Drive e de onde vêm: `fotos/LEIA.md`.
Fotos da Eduarda ficam fora do git (repositório público). O render procura em `fotos/` e `imagens/` deste molde e dos outros moldes dela. Nomes e originais no Drive: `../carrossel-eduarda-pop/fotos/LEIA.md`. Nada de texto em cima do rosto: a foto fica sempre num quadro próprio, com o texto ao lado ou embaixo.

## dados.json
Lista de posts: `id`, `titulo` (nome na galeria), `selo` (opcional, texto da estrela do cabeçalho), `semCargo` (tira "Advogada · Civil e ECA" do cabeçalho), `semArea` (tira "Direito Civil para a OAB"), `semSalva` (tira o "salva este post" do último slide), `origem` (post antigo de onde veio) e `slides`.

Todo slide aceita `fundo`: `creme`, `blush`, `rosa` ou `vinho` (padrão: capa rosa, CTA vinho, o resto creme) e `ts` (tamanho do título).

Marcação: `**negrito**`, `{destaque}` (na cor de destaque do fundo: rosa no creme e no vinho, vinho no rosa), `*cursiva*` (Caveat), `__sublinhado__`, `(*)` asterisco, `\n` quebra.

| tipo | campos |
|---|---|
| `capa` | `kicker` (moldura de seleção), `titulo`, `texto`, `itens` (lista com asterisco), `botao`; com `foto` (+ `fotoPos`, `duotom`, `selo2` = estrela na quina da foto) a foto vai num quadro à direita, embaixo |
| `texto` | `kicker`, `titulo`, `texto` ou `paragrafos`, `nota` (moldura de seleção; `notaCheia: true` = vinho) |
| `lista` | `kicker`, `titulo`, `texto`, `itens`, `nota` |
| `cards` | `kicker`, `titulo`, `a` (card rosa), `b` (card vinho), `texto` |
| `passos` | `kicker`, `titulo`, `texto`, `itens` (2 a 5, em zigue-zague numerado), `nota` |
| `item` | `numero` (na estrela), `kicker`, `titulo`, `fala` (balão da aluna), `texto`, `tags`, `dica` (+ `rotulo`) — serve para mito ou verdade, motivos, erros |
| `caso` | `numero`, `area`, `texto` (enunciado numa folha), `tc`, `pergunta` (padrão "Qual a medida judicial cabível?") |
| `gabarito` | `kicker`, `titulo`, `itens` (numerados a partir de `inicio` + 1), `texto` |
| `pergunta` | `kicker`, `titulo`, `quem`, `fala` (mensagem branca), `resposta` (mensagem da Eduarda), `nota` (`["5,40", "7,00"]`), `texto` |
| `dado` | `kicker`, `numero` (gigante; `tn` = tamanho), `titulo`, `texto`, `fonte` |
| `foto` | `titulo`, `foto`, `fotoPos`, `duotom`, `contain`, `fotoLargo` (quadro paisagem, para print de página), `legenda` (moldura vinho embaixo da foto) |
| `compara` | `kicker`, `titulo`, `a` e `b` (`{titulo, itens}`), `texto` |
| `destaque` | `titulo`, `texto` (asterisco grande em cima; bom para frase solta e pergunta final) |
| `fotoCheia` | foto de ponta a ponta abaixo do cabeçalho (`foto`, `fotoPos`, `duotom`, `fotoAltura`, padrão 700; `fotoEmbaixo: true` inverte), `legendaFoto` (etiqueta no canto da foto), `selo2`; texto num painel liso: `kicker`, `titulo`, `texto`. Capa com foto dela, de filme ou de viagem |
| `filme` | cena de filme (ou foto) num quadro branco inclinado com fita: `kicker`, `titulo`, `foto`, `fotoPos`, `legendaFoto` (nome do filme, em cursiva), `texto`, `nota` (moldura vinho embaixo) |
| `tira` | tira de cabine de fotos à direita, 2 ou 3 fotos: `fotos` = `[{foto, rotulo, fotoPos}]`; à esquerda `kicker`, `titulo`, `texto` numa nuvem (`nuvem: false` tira). Viagens, pessoas, bastidores |
| `trio` | três fotos lado a lado com alças de seleção: `fotos` = `[{foto, rotulo, fotoPos}]`, `duotom`; `kicker` e `titulo` em cima, `texto` embaixo |
| `mapa` | mapa mental: `kicker`, `titulo`, `centro` (texto no asterisco central), `ramos` (4 a 6 `{titulo, itens}`, 1 a 3 linhas curtas cada), `alturaMapa` (padrão 800) |
| `cta` | `kicker`, `titulo`, `texto`, `botao`, `foto` (quadro à direita) |
