# Site da ARPEN Pernambuco

Portal público (capa, espaço do cidadão, notícias, orientações, materiais), área do aluno (cursos, sala de aula com reprodutor, índice clicável e anotações) e painel da equipe.

- `src/`: código-fonte (`site.css`, `corpo.html` e os scripts `base`, `dados`, `publico`, `membros`, `painel`, `rota`).
- `python3 sites/arpen-pe/montar.py` gera `index.html` (site completo; hospede junto com a pasta `img/`) e `previa.html` (prévia no claude.ai, fora do git).
- Prévia de link (WhatsApp, redes): gere com o endereço público, `ARPEN_SITE=https://endereco-do-site/ python3 montar.py`, para a imagem `img/capa-og.jpg` sair com caminho completo.
- Tudo o que é lido do navegador ou de uma cópia passa por `normalizar()` (conteúdo) e `Eu.normalizar()` (dados da pessoa), em `src/base.js`: o que o servidor devolver deve passar por elas também.
- Os dados ficam no navegador (`localStorage`). Para ligar a um servidor com login, troque `Banco.ler/gravar` e `Eu.ler/gravar` em `src/base.js`.
- Vídeo do YouTube: o painel aceita qualquer link; o índice é colado no formato `00:00 Assunto` (o mesmo da descrição do YouTube).
