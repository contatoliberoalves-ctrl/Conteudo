# Modelos de site para advocacia

20 modelos de site de uma página para escritórios de advocacia, cada um num HTML autossuficiente em `modelos/` (CSS e JS inline, sem build). `index.html` é o catálogo: lista os modelos e mostra cada um ao vivo, em tamanho de computador ou celular.

Catálogo (privado): https://claude.ai/artifact/JXQCjLsKNtyuYEZNL4BcRc. Para atualizar, publique `index.html`, `modelos/*.html` e `fotos/*.webp` nesse mesmo link.

- 01 a 10 derivam das identidades da casa (Constitucional, Líbero Filho, REURB, Eduarda, PratFlix, ARPEN, ANOREG, Cartório, Ética, Do Edital à Prova).
- 11 a 20 trazem inspirações de fora (suíço, revista, minimalismo japonês, art déco, neo-brutalismo, lawtech, bento, scrollytelling, tipografia cinética, rolagem horizontal).
- `BRIEFING.md`: regras comuns (técnica, fotos, conteúdo conforme o Provimento 205/2021 da OAB, motion).
- `tools/checar.mjs`: abre um modelo no Chromium em 1440 e 390 px, acusa erro de console e rolagem horizontal e grava prints em `prints/`.

## Fotos
`fotos/` fica fora do git (repositório público). São 8 retratos do autor reduzidos para 1100×1650 em webp (`sorriso`, `serio`, `tijolo`, `notebook`, `livro`, `quadro`, `microfone`, `estudio`) e 3 recortes sem fundo (`rec-sorriso`, `rec-serio`, `rec-tijolo`, feitos com `moldes/carrossel-libero/recortar_pessoa.py`). Originais no Drive do autor: `_-0557`, `_-0547`, `_-0561`, `_-1534`, `DSC08920`, `DSC08888`, `DSC08680`, `CONSTITUCIONAL-27`.

## Para usar num projeto real
Copie o HTML do modelo, troque nome do escritório, OAB, contatos, textos e fotos. Todos os dados são fictícios e o rodapé avisa "Modelo de demonstração".
