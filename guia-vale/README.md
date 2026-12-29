# PetroJua · Petrolina, Juazeiro e o Vale num lugar só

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

## Catálogo de produtos e preços

Cada ficha tem a aba de catálogo (o nome muda por categoria: Cardápio, Produtos, Serviços e preços…, em `CATALOGO_ROTULOS` no `js/config.js`). Os dados ficam em `dados/catalogos.json`:

```json
{ "catalogos": { "<id do lugar em lugares.json>": {
    "atualizado": "2026-12", "pedido": true,
    "secoes": [ { "nome": "Pratos", "itens": [
      { "id": "p1", "nome": "…", "desc": "…", "preco": 98, "de": 110, "unidade": "porção",
        "aPartir": false, "destaque": "Da casa", "esgotado": false, "foto": "fotos/…webp" } ] } ] } } }
```

`preco: null` vira "Sob consulta"; `pedido: false` mostra só a lista, sem montar pedido. O pedido montado abre o WhatsApp do lugar (`zap`) com a mensagem pronta. Só entra catálogo enviado pelo próprio negócio: nada de produto ou preço inventado. Lugar sem catálogo mostra o convite e o botão de pedir o catálogo pelo WhatsApp. A chave `demo` é um lugar fictício (`#/l/exemplo`), fora das listas e da busca, só para mostrar o formato.

Foto do próprio negócio: campo `foto` no lugar (em `lugares.json`) troca a arte colorida da capa.

## Fotos da região

`fotos/*.webp` vêm do Wikimedia Commons (CC BY 2.0); autores e origem em `fotos/CREDITOS.md` e na tela Sobre (lista `FOTOS` do `js/config.js`).

## Contas (usuário e comerciante)

- `js/conta.js` fala com o Supabase (projeto e chave pública em `js/config.js`); a biblioteca (`vendor/supabase.js`) só é baixada quando alguém abre a conta ou já tem sessão.
- Tabelas, todas com RLS (cada pessoa só vê o que é dela): `petrojua_perfis` (nome, tipo `usuario` ou `comerciante`), `petrojua_salvos`, `petrojua_negocios` (cadastro ou atualização enviada pelo comerciante, em `dados`; `status` `pendente` → `aprovado`/`recusado`) e `petrojua_interesses` (serviço pedido).
- O que o comerciante envia **não vai ao ar sozinho**: a equipe lê `petrojua_negocios` no painel do Supabase, confere, passa para `dados/` e muda o `status`.
- Telas: `#/conta`, `#/negocio` (`?lugar=<id>` para atualizar uma ficha existente), `#/para-negocios` (serviços; a lista fica em `SERVICOS`, no `config.js`).
- O cadastro pede confirmação por e-mail. Para o link voltar ao PetroJua, o endereço do site precisa estar em Authentication → URL Configuration → Redirect URLs do projeto.

## Pesquisa vinda do Drive

Os lotes da pasta do Drive entram como `dados/pesquisa-*.json` (lugares, aceita o formato curto `cat/sub/end/tel/zap/ig/hor/desc`) e `dados/catalogo-*.json` (preços publicados pelo próprio negócio, com `fonte` e `visto_em`, chave = nome do lugar). Depois: `node scripts/montar-dados.mjs`.
