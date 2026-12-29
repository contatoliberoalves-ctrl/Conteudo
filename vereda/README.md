# Vereda (nome provisório)

Bíblia de estudo no navegador: cinco versões em português, palavras ligadas ao hebraico e ao grego, notas, grifos, esboços e um mapa 3D dos lugares do texto. Fundo branco, com modo escuro.

Site estático, sem compilação. Para abrir: `cd vereda && python3 -m http.server 8123`. Para hospedar, basta copiar a pasta (sem `scripts/` e `conteudo/`) para qualquer hospedagem com HTTPS; ali o `sw.js` guarda o que já foi aberto para ler sem internet.

## Pastas
- `js/`: `app.js` (rotas, busca, tema, fontes), `inicio.js` (folha de abertura, sumário, página de cada livro, trilhas), `leitor.js`, `mapa.js` (jornadas, lugares, construções), `historia.js` (narrativa, quadro de reis e profetas, galeria), `palavra.js` + `vocab.js` (textos das coleções), `estudos.js` (cadernos, página anotada, editor, apresentação), `guia.js` (estudo guiado), `arte.js` (gravuras e letras capitulares), `cena.js`/`obras.js`/`obras2.js` (3D), `pecas.js` (explicação de cada peça das construções), `estado.js` (dados do usuário).
- `css/`: `app.css` (base, início, leitor) e `abas.css` (mapa, história, palavras, estudos).
- `dados/`: texto, original, léxico, referências, lugares e relevo são gerados. **Escritos à mão:** `livros.json`, `notas.json`, `jornadas.json`, `linha.json`, `destaques.json`, `trilhas.json`, `dossies.json` (60 lugares, conferidos pelo `scripts/9_dossies.py`).
- `conteudo/`: títulos de cada assunto e partes de cada livro, escritos à mão. `scripts/8_estrutura.py` gera deles `titulos.json`, `esquema.json` e `paragrafos.json`.
- `scripts/`: refaz os dados, em ordem: `baixar.sh`, `1_` a `7_` (com `VEREDA_FONTES=/pasta/das/fontes`). O `7_glosas.py` roda sempre depois do `2_lexico.py`.

## Identidade
Bíblia impressa: papel branco, tinta preta, rubrica vermelha, um pouco de ouro. Letras capitulares ornamentadas (`capitular()`), filetes duplos e gravuras de Gustave Doré (1866, domínio público, Projeto Gutenberg 8710). Letras: EB Garamond (títulos e leitura), Alegreya Sans (interface), Noto Serif Hebrew. Movimento: ramo da capitular que se desenha, aproximação lenta nas gravuras, entrada ao rolar; tudo desliga com `prefers-reduced-motion`. O fundo é sempre branco; o escuro só entra quando a pessoa escolhe no botão (`data-tema=escuro`), e nunca pelo tema do sistema.

## Dados do usuário
Ficam no `localStorage` do navegador. Quando publicado como artifact com `db` e `user`, sincronizam em `data/users/<id>`. Para ter contas em domínio próprio, troque só o `estado.js`.

## Limites conhecidos
- Almeida Revista e Atualizada, NVI, NVT e NAA pedem licença da editora; por isso não estão aqui.
- A ligação entre palavra em português e original é estatística (pode errar). Os sentidos do dicionário foram traduzidos por máquina.
- As notas históricas precisam da revisão de um especialista antes de uso comercial.
- A imagem de satélite é de 2016: mostra cidades, lavouras e lagos artificiais modernos.

## Fontes e licenças
A lista completa, com links, está na página `#fontes`. Créditos das fotos em `dados/creditos.json`.
