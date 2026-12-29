# Vereda (nome provisório)

Bíblia de estudo no navegador: cinco versões em português, palavras ligadas ao hebraico e ao grego, notas, grifos, esboços e um mapa 3D dos lugares do texto. Fundo branco, com modo escuro.

Site estático, sem compilação. Para abrir: `cd vereda && python3 -m http.server 8123`. Para hospedar, basta copiar a pasta (sem `scripts/`) para qualquer hospedagem com HTTPS; ali o `sw.js` guarda o que já foi aberto para ler sem internet.

## Pastas
- `js/`: `app.js` (rotas, início, mapa, história, busca), `leitor.js` (texto, original, paralelo, histórica), `palavra.js`, `estudos.js`, `estado.js` (dados do usuário), `cena.js` (motor 3D), `obras.js` (tabernáculo, arca, templo), `morfo.js`.
- `dados/`: texto, original, léxico, referências, lugares e relevo são gerados. **Escritos à mão:** `livros.json`, `notas.json`, `jornadas.json`, `linha.json`, `destaques.json`.
- `scripts/`: refaz os dados, em ordem: `baixar.sh`, `1_` a `7_` (com `VEREDA_FONTES=/pasta/das/fontes`). O `7_glosas.py` roda sempre depois do `2_lexico.py`.

## Dados do usuário
Ficam no `localStorage` do navegador. Quando publicado como artifact com `db` e `user`, sincronizam em `data/users/<id>`. Para ter contas em domínio próprio, troque só o `estado.js`.

## Limites conhecidos
- Almeida Revista e Atualizada, NVI, NVT e NAA pedem licença da editora; por isso não estão aqui.
- A ligação entre palavra em português e original é estatística (pode errar). Os sentidos do dicionário foram traduzidos por máquina.
- As notas históricas precisam da revisão de um especialista antes de uso comercial.
- A imagem de satélite é de 2016: mostra cidades, lavouras e lagos artificiais modernos.

## Fontes e licenças
A lista completa, com links, está na página `#fontes`. Créditos das fotos em `dados/creditos.json`.
