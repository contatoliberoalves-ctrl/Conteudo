# Aula Explicada

Plataforma que explica as aulas do Líbero slide a slide, para ele estudar antes de gravar e ver depois o que faltou explicar. Página publicada como artifact (HTML, CSS e JS sem build).

- `index.html`, `app.css`, `app.js`: a página.
- `aulas/` e `img/`: conteúdo das aulas prontas. **Fora do git** (o repositório é público); vivem na página publicada. `aulas/indice.json` lista as aulas; `aulas/<id>.json` = `{slides:[{n, texto, parte, titulo, resumo, integral[], exemplo, citado[{t,x}], fala, prova, conferir[], visual{tipo,titulo,itens[{t,x}]}}]}`; `img/<id>/<n>.webp` = imagem do slide.
- Aulas enviadas pela própria página (PDF, PPTX ou link do Drive) ficam no banco dela: `aulas/<id>` e `aulas/<id>/slides/<nnn>` (explicação no campo `exp`). Progresso e anotações: `data/users/<uid>/progresso`.

Capacidades declaradas: `db`, `user`, `assets`, `sample` (com imagens), `tts`, `dictation`, `downloads` e `mcp` (Google Drive: `get_file_metadata`, `download_file_content`).

## Regras do conteúdo
Resumo e integral só desenvolvem o que o slide afirma. Todo acréscimo vai em `exemplo`, `citado`, `prova` ou `conferir` (ponto desatualizado ou duvidoso, com a fonte). `visual.tipo`: comparar, fluxo, mapa, niveis ou linha.

## Incluir uma aula pronta pelo repositório
Baixe o PPTX, extraia o texto por slide, converta em PDF (LibreOffice) e gere os `.webp` de 1280 px. Leia da página publicada o `aulas/indice.json` atual, acrescente a aula e publique só os arquivos novos, em modo patch, no mesmo artifact.

## Narração
`narrar.py` grava a explicação integral no ElevenLabs (`audio/<id>/<n>.mp3`, fora do git) com a voz do narrador escolhido. Pula o que já existe, não lê títulos e usa o modelo mais barato, porque o dono quer gastar o mínimo de créditos: pergunte antes de gravar aula nova. Depois converta para 40 kbps mono, publique e ponha `"audio": true` na aula em `aulas/indice.json`. Resumida e aulas sem áudio usam a voz do Claude ou do aparelho.
