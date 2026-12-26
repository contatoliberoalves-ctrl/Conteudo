# Atravessa · o guia das duas margens

Guia de comércio, serviços e profissionais de Petrolina, Juazeiro e do Vale do São Francisco.
Site estático e instalável (PWA): abre no navegador, instala no celular, no Windows e no Mac, e funciona sem internet depois da primeira visita.

## Rodar

```bash
python3 -m http.server 8765
```

Abra `http://localhost:8765/`. Não tem etapa de build.

## Pastas

- `index.html`, `css/app.css`, `js/app.js`: o app (documento único, rotas por `#/`).
- `js/config.js`: nome, categorias, coleções "por situação" e o WhatsApp do guia (`CONTATO_ZAP`; enquanto for `null`, os botões de corrigir/anunciar ficam escondidos).
- `js/pictos.js`: pictogramas próprios (grade de 24, traço de 2).
- `dados/pesquisa-*.json`: fichas levantadas na web, cada uma com as fontes. `dados/lugares.json` é o arquivo que o app carrega, gerado por `node scripts/montar-dados.mjs`.
- `marca/`: símbolo, ícones do app e `identidade.md`.
- `referencias/`: pesquisa de produto e de interface que orientou o projeto.
- `sw.js`: cache para uso sem internet. Troque `VERSAO` a cada publicação.

## Incluir ou corrigir um lugar

Edite (ou crie) um `dados/pesquisa-*.json` no formato dos existentes e rode `node scripts/montar-dados.mjs`.
Telefone, endereço e Instagram só entram quando vistos numa fonte pública do próprio negócio.
