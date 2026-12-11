---
name: molde-dark-constitucional
description: Roteiriza e gera Reels/Shorts 9:16 (1080×1920, MP4 com legenda, trilha e efeitos, voz opcional do ElevenLabs) no molde "Dark Constitucional", do perfil dark de Direito Constitucional do Líbero (história, curiosidades, polêmicas e julgamentos contados como mistério, identidade "arquivo à noite"). Use quando pedirem vídeo, reel, short ou roteiro do perfil dark / Arquivo Constitucional, ou "faz o vídeo da pauta N".
---

# Dark Constitucional: do tema ao MP4

Perfil sem rosto. Promessa: **"a história do Brasil que só a Constituição explica"**. Cada vídeo é um mistério de 40 a 65 s que termina na regra jurídica. Plano editorial completo (42 pautas do dossiê reescritas, 22 novas, formatos, calendário): https://claude.ai/artifact/EshZgJrAYR72ZZRbXTR798. O dossiê original (`Dossie_Constitucional_42_Pautas.docx`) fica com o usuário, fora do git: peça quando precisar dos fatos de uma pauta.

O molde fica em `moldes/dark-constitucional/` (Remotion). Os roteiros são `roteiros/<nº>-<slug>.json`.

## Fluxo de um vídeo

1. **Fatos.** Junte data, número, artigo e decisão da pauta numa lista com fonte (dossiê, Planalto, STF, Senado, Câmara, TSE). Nada aparece na tela ou na fala sem fonte. Leia `referencias/checagem.md`.
2. **Roteiro.** Escreva primeiro a última frase (a que volta para o gancho) e o gancho; depois o meio com "mas" e "então". Leia `referencias/ganchos.md`, `referencias/historia.md` e `referencias/texto-ptbr.md`. Orçamento: ~2,5 palavras por segundo de fala, 110 a 160 palavras no total.
3. **Mostre o roteiro ao usuário antes de gerar voz** (a voz custa crédito). Formato: tabela cena · tela · fala.
4. **Voz** (se houver chave): `node scripts/voz.mjs <id>` (veja "Voz").
5. **Gerar:** `node render.mjs <id>` (ou `--rapido` para só os quadros de conferência, sem MP4; `--sem-voz` ignora a voz gravada).
6. **Conferir** os quadros `saida/<id>/<n>.png` (um por cena) e pelo menos 2 quadros do meio de cenas animadas (`ffmpeg -v error -ss <seg> -i saida/<id>/video.mp4 -frames:v 1 x.png`). Texto cortado, legenda tapando gráfico ou número errado: corrija e gere de novo.
7. **Entregar:** envie `saida/<id>/video.mp4` ao usuário (SendUserFile) com o texto de `saida/<id>/legenda.txt` pronto para colar.
8. **Videoteca:** `python3 scripts/videoteca.py` comprime os vídeos novos e refaz `saida/videoteca/index.html`. Publique no mesmo link, a Videoteca do Arquivo (https://claude.ai/artifact/XhMebCsd4HmZKEfbChn8kv), com `root: saida/videoteca`, o `index.html` e os lotes de `files` que o script imprime (um publish por lote; os arquivos já publicados continuam lá). Ali o usuário assiste, baixa o MP4 e a capa e copia a legenda. A versão YouTube: `node render.mjs --yt <ids>` gera `youtube.mp4` (1920×1080) e `youtube-capa.jpg` (1280×720); `python3 scripts/videoteca.py --yt` monta `saida/videoteca-yt/`, publicada como Arquivo no YouTube (https://claude.ai/artifact/2ddicK7jGz2Mwp5M5ThEFQ).

Comando no ambiente em nuvem: o `render.mjs` acha sozinho o `headless_shell` em `/opt/pw-browsers`. Um vídeo de 60 s leva uns 3 a 4 minutos (4 núcleos): rode em segundo plano. Não use `gl: "swangle"`, que deixa 5× mais lento.

## O roteiro (`roteiros/<id>.json`)

```json
{
  "pauta": 15, "serie": "Na urna", "titulo": "298 a 65. E perdeu.",
  "cenas": [ { "tipo": "gancho", "texto": "298 a 65.\nE **perdeu.**", "fala": "Duzentos e noventa e oito a favor…" } ],
  "legenda": "texto do post", "fontes": ["STF · ADI 939"], "hashtags": ["direitoconstitucional"],
  "voz": false
}
```

- `fala` é o que a voz diz e vira a legenda queimada. Sem voz, a legenda sozinha conta a história (por isso escreva a fala completa mesmo assim). Escreva números como se fala ("trezentos e vinte", "oitenta e quatro") para a voz não errar.
- `texto` e demais campos aparecem na tela. `\n` quebra linha; `**trecho**` pinta de vermelho lacre. **Um trecho vermelho por cena, no máximo.**
- `seg` (opcional) força a duração mínima da cena sem voz. Sem `seg`, a duração sai do tamanho da fala.
- `"voz": false` no roteiro gera sem voz mesmo com áudio gravado.

### Tipos de cena (os formatos do plano)

| tipo | campos | uso |
|---|---|---|
| `gancho` | `texto` (até 3 linhas curtas), `selo?` (carimbo, ex. ano), `imagem?` = `{arquivo, credito, foco?, zoom?}` | sempre a 1ª cena. **Com `imagem` vira a capa**: foto em tela cheia (sépia, zoom lento), título condensado em caixa alta e o trecho `**…**` numa tarja vermelha. `foco` é o `object-position` (para foto deitada, só o X muda o corte; com `zoom` > 1 a imagem amplia a partir do `foco` e o Y também passa a valer) |
| `frase` | `texto`, `data?` (rótulo acima), `nota?` (texto menor abaixo) | contexto, virada, conclusão |
| `placar` | `a`, `b`, `rotuloA`, `rotuloB`, `titulo?`, `linha?` (corte), `rotuloLinha?`, `linhaEm?`, `carimbo?` | "Placar": número que parece decidido e a linha que muda tudo |
| `cedula` | `titulo?`, `pergunta`, `opcoes` (2–3), `vencedor?`, `resultados?`, `revelaEm?`, `contagem?` (false tira o 3-2-1) | "Cédula": o público vota antes do resultado |
| `documentos` | `a` e `b` = `{cabecalho, texto}`, `ponte?` (rótulo entre as folhas), `segundoEm?` | "Dois documentos": texto datilografado, `**trecho**` vira marca-texto |
| `cartas` | `cartas: [{titulo, sub?, marcada?}]` (2–4), `dono?` (carimbo), `marcaEm?` | "Cartas na mesa": quem fica com qual poder |
| `pausa` | `texto` (a pergunta), `rotulo?` | "Porta congelada": para tudo antes da decisão |
| `linha` | `marcos: [{data, texto}]` (2–4), `virada?` (índice em vermelho) | "Linha do tempo" |
| `pergunta` | `texto`, `rotulo?` ("Comenta"), `loop?` (false desliga) | sempre a última; no fim volta ao gancho para o vídeo rodar em loop |

**Momentos** (`linhaEm`, `revelaEm`, `segundoEm`, `marcaEm`): prefira a **palavra da fala** em que o evento acontece (`"linhaEm": "trezentos"`): a animação cai na palavra, com voz ou sem. Número = segundos desde o início da cena. Sem nada: a cédula faz o 3-2-1 depois da última palavra e então revela (a cena ganha 4,6 s; com `"contagem": false`, revela logo e ganha 2,2 s); os outros usam uma fração da cena.

Limites que cabem: gancho até ~14 caracteres por linha para ficar enorme (passa disso, a fonte diminui). Na capa com foto, quebre o título em 3 ou 4 linhas de até ~18 caracteres, sem separar palavras que andam juntas ("quem não"); `documentos` até ~170 caracteres por folha; `linha` até 4 marcos com texto de 1–2 linhas; cartas `titulo` até ~12 caracteres.

## Formato curto (padrão a partir de dez. 2026)

Pedido do dono para viralizar mais: `"ritmo": "curto"` no roteiro. Reel de **30 a 40 s** (soma das `fala` entre 370 e 450 caracteres), 7 ou 8 cenas, **uma frase curta por cena** (a cena dura 2–3 s; com `ritmo` curto os mínimos caem: frase e pausa 2,2 s, foto 2,6 s, placar 5 s). Regras:
- Abra no fato mais chocante, sem data nem contexto ("Seis dias antes da eleição, a Justiça tirou Silvio Santos da corrida"). O contexto vem na 2ª cena.
- Algo muda na tela a cada 2–3 s: alterne frase, pausa, placar e uma cena `foto` com a mesma foto da capa (ou outra) perto do fim.
- Evite `documentos` e `linha` (pedem 5 s ou mais de leitura).
- Fim: pergunta curta com resposta em uma palavra ("Sim ou não?").

## Vídeos longos do YouTube (até 4 min)

Cada tema tem uma versão longa em `roteiros/<id>-longo.json` (`"longo": true`, fora do `dados.json`): mesmo gancho com foto, 4 ou 5 capítulos (`{"tipo":"capitulo","numero":N,"titulo":"...","fala":"Capítulo N. Título."}`), cenas `foto` (`imagem`, `data?`, `texto`, `afasta?`) e a `pergunta` com pedido de inscrição no fim. O dono pediu **no máximo 4 minutos**: a soma das `fala` fica entre 2.700 e 3.000 caracteres (dá ~3min20–3min35; o piloto das Diretas, com 3.622, deu 4min20).

Gere com `node scripts/voz.mjs <id>-longo` e `node render.mjs <id>-longo --yt` → `saida/<id>-longo/youtube.mp4` (1920×1080, -14 LUFS), `youtube-capa.jpg` e `youtube-descricao.txt` com os capítulos (0:00 Abertura…). ~6–10 min por vídeo; rode **um render por vez** (dois processos no mesmo id corrompem o MP4).

## Capa e imagens

Todo vídeo novo leva capa com foto (`imagem` no gancho). O `render.mjs` grava `saida/<id>/capa.jpg` (o gancho montado), para escolher como capa no Instagram e no TikTok. O título fica entre y 760 e 1250, dentro do corte 3:4 da grade do Instagram.

- Use foto real de arquivo: retrato de época, foto histórica, prédio, documento. Nada de imagem inventada que pareça registro real.
- Só domínio público, CC0, CC BY ou CC BY-SA, com o crédito em `credito` (aparece no rodapé da capa). Pessoa viva identificável só se for figura pública (político, artista, atleta) em foto feita em evento público ou oficial.
- **Histórias com famosos** (pedido do dono): o caso gira em torno de uma pessoa conhecida (Xuxa x Google, Lei Carolina Dieckmann, Tiririca e o ditado, Cunha afastado…) e a foto dela vai na capa. Narre só o que está em decisão ou registro oficial, com tom neutro, e dê a política os dois lados com a mesma régua. Fotos: Wikimedia Commons (Agência Brasil, Agência Senado, Câmara, Planalto, quase tudo CC BY). Ache pelo Openverse (inclui o Commons) e baixe pela miniatura padrão (`upload.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<arquivo>/1280px-<arquivo>`, tamanhos 960, 1280, 1920 ou 3840), com intervalo de 10–15 s; o arquivo original costuma vir bloqueado. Rosto na metade de cima: o título ocupa de 40% a 65% da altura, então recorte a foto deitada para o rosto ficar no alto.
- Onde achar: Openverse (`api.openverse.org/v1/images/?q=...&license_type=commercial,modification`, filtre `&source=flickr` quando o Wikimedia bloquear o IP), Arquivo Nacional e Senado Federal no Flickr, Agência Brasil. O Wikimedia (API e arquivos) costuma responder 429 neste ambiente; o Flickr também bloqueia depois de muitos downloads seguidos, então baixe pouco e espaçado.
- Guarde em `public/imagens/<nome>.jpg` (até 1400 px) e confira o corte em `--rapido` antes de gerar.

## Voz (ElevenLabs)

`node scripts/voz.mjs <id> [--custo] [--refazer]` gera `public/voz/<id>/<n>.mp3` e o alinhamento por caractere (fora do git), uma cena por chamada, com cache: só regrava cena cuja fala mudou. `--custo` só conta os caracteres. `node scripts/voz.mjs --vozes` lista as vozes da conta.

- A chave vai como segredo de rede para `api.elevenlabs.io` (peça com `request_credential`; nunca no chat). O script manda `xi-api-key` com a variável `ELEVENLABS_API_KEY` ou um valor de mentira, que o proxy troca pela chave.
- Voz e modelo ficam em `config.json` (`voz.vozId`, `voz.modelo`): hoje Victor Power (pt-BR) com `eleven_multilingual_v2`, velocidade 1,12; o plano é o Creator (131 mil caracteres/mês, ~800 por vídeo). `eleven_flash_v2_5` custa 0,5 crédito por caractere; `eleven_multilingual_v2`, 1. Um Reel de 60 s tem ~900 caracteres.
- Só grave depois do roteiro aprovado.

## Identidade

Manual publicado: Identidade do Arquivo (https://claude.ai/artifact/MNfeYnASzjD9MPnULoHuTz). Nome, @, bios e destaques ficam em `identidade/identidade.json`. `node identidade/identidade.mjs` gera em `saida/identidade/` a foto de perfil (carimbo de lacre com §, escura e clara), as capas dos 6 destaques (uma por série) e a prévia do perfil com as capas mais novas; `python3 identidade/manual.py` refaz a página. Publique no mesmo link com `root: saida/identidade` e as imagens em `img/…`.

A capa (`capa.jpg`) sai sem a legenda queimada (prop `capa` do Reel); `node render.mjs --capas <ids>` refaz só as capas.


"Arquivo à noite" (`src/theme.ts`): fundo quase preto com pautas de papel e grão, papel envelhecido nos documentos e cédulas, **um** vermelho lacre (carimbos, linha de corte, palavra-chave), Old Standard TT nos títulos, IBM Plex Sans Condensed na legenda, IBM Plex Mono em rótulos. Marca no topo vem de `config.json` (`marca`) ou do campo `marca` do roteiro. Trilha e efeitos são sintetizados por `scripts/sons.mjs` (o `render.mjs` cria na primeira vez).

Nada de foto de pessoa com direito autoral. O perfil não se identifica com o Líbero.

## Galeria

O molde fica na galeria principal (https://claude.ai/artifact/JSzYWuCwSijXjH6GcfzvGq; saiu da Galeria do Líbero, que estava no limite de arquivos). Cada vídeo vira 3 quadros (`saida/<id>/1.png` a `3.png`: a capa e duas cenas gráficas) e um único arquivo na galeria; o MP4 e o `capa.jpg` vão ao usuário por arquivo.
