---
name: preco-3d
description: Calcula o preço de venda de uma peça impressa em 3D a partir do link do modelo (MakerWorld, Printables, MakerOnline), de um anúncio de loja, de um arquivo fatiado ou do peso e do tempo, e guarda a peça no aplicativo "Preço da peça 3D" do usuário. Use quando o usuário mandar o link de um modelo ou produto 3D, pedir "quanto cobrar", "calcula o preço dessa peça" ou quiser mudar o aplicativo.
---

# Preço da peça 3D

Aplicativo: https://claude.ai/artifact/UYx6BqnwCPitoEz6QSndMh (slug `df1cc031-9bed-4f84-b800-f287e585b178`), código em `aplicativos/preco-3d/`. O dono usa uma **Anycubic Kobra X com PETG**. A página não abre outros sites: quem lê o link colado nela é o conector **Leitor 3d** (função `preco-3d` no Supabase do dono, veja "O conector"). Link mandado na conversa segue os passos abaixo: o Claude calcula e grava a peça no banco da página, onde ela aparece na hora.

## Chegou um link

1. Leia os custos do dono: `db_get` (servidor claude-artifacts) com o slug e `path: config/geral`. Se existir, grave o `data` num JSON no scratchpad; se não existir, ele ainda não mudou nada e valem os valores de partida.
2. Calcule:
   ```bash
   node aplicativos/preco-3d/link.mjs "LINK" --nome "Nome em português" --config config.json --doc peca.json --perfis
   ```
   Sem `config/geral`, tire o `--config`. O nome vem do site em inglês ou chinês: passe um nome curto em português.
3. Confira o perfil escolhido. A ordem é: o perfil do próprio link, um feito para a impressora do dono, o padrão do autor ou o mais usado. Se o modelo tiver tamanhos ou versões muito diferentes (veja o `--perfis`), diga qual foi usado e o preço das outras.
4. Grave no aplicativo: `db_write`, `op: set`, `path: pecas/<id>` (id novo, só letras, números e hífen), `data` = conteúdo de `peca.json`. O documento já vem com `novo: true`, que faz a página abrir a peça sozinha ou avisar que ela chegou.
5. Responda curto: preço, custo e lucro, peso e tempo usados (e que foram ajustados de PLA para PETG, se foram) e o link do aplicativo. Se `Atenção` apareceu na saída, diga que parte do peso é estimativa. Se o dono ainda não trocou os valores médios, lembre que o preço sai de médias.

## Site sem peso e tempo

- **Thingiverse, Cults3D, Creality Cloud e outros**: não informam. Procure o mesmo modelo no MakerWorld, no Printables ou no MakerOnline (WebSearch com o nome) e use o link de lá, dizendo que fez isso. Se não achar, peça o arquivo ou o peso e o tempo do fatiador.
- **Anúncio de loja (Shopee, Mercado Livre, Elo7…)**: procure o modelo original pelo nome ou pela foto. Sem ele, dê uma faixa pelo tamanho do anúncio, dizendo que é estimativa, e não grave como se fosse medido (`estimado: true` na peça).
- Página que responde 403 ou pede login: não contorne o bloqueio.
- **Arquivo `.3mf`, `.gcode` ou `.stl` mandado na conversa**: a leitura está em `leitor.js` (`Leitor3D.lerArquivo(blob, nome)`, funciona no Node com `openAsBlob`). Sem fatiar, `Preco3D.estimar` dá só uma estimativa.

## A conta

Por impressão: filamento (g × R$/kg) + energia (h × W × tarifa) + desgaste (h × (preço da impressora ÷ vida útil + manutenção)) + perdas (% sobre os três) + trabalho (min × R$/h), dividido pelas peças da impressão, mais os extras de cada peça. Sobre o custo entra o lucro; o preço final é o menor que deixa esse valor depois da taxa do canal (com as faixas da Shopee e do Mercado Livre), arredondado para cima. Tudo em `calculo.js`, que a página e o `link.mjs` usam igual.

O site costuma mostrar PLA em impressora Bambu. A conversão para PETG soma 2% no peso (densidade) e `petgTempo` no tempo (20% de partida, o dono ajusta em "Meus custos").

## O conector

`funcao.ts` é um servidor MCP com uma ferramenta só de leitura, `ler_modelo_3d({ link })`: abre o site do modelo e devolve os perfis de impressão. Não usa banco nem guarda nada; a escolha do perfil e o preço são feitos na página, com os custos do dono (`Preco3D.montar`).

- Fica no projeto do Supabase onde roda o `promo-bot`, com `verify_jwt: false`: quem protege é a chave no fim do endereço. No código vai só o SHA-256 dela. Endereço, chave e ref do projeto nunca vão para o repositório; quem tem o endereço é o dono, no conector dele em claude.ai/customize/connectors.
- O nome do conector tem de ser exatamente `Leitor 3d` (d minúsculo, como o dono cadastrou): a página o chama por esse nome (`CONECTOR` em `tela.js`) e ele está na declaração `mcp` do artefato (`declare_capabilities`, sempre junto com `db`).
- Mudou `funcao.ts`, `sites.mjs` ou `links.js`? Publique de novo com `deploy_edge_function` (nome `preco-3d`, entrada `funcao.ts`, os três arquivos). Chave nova: gere outra, troque o `CHAVE` pelo SHA-256 dela, publique e passe o endereço novo ao dono.
- Teste local: copie os três arquivos para uma pasta e rode `deno run --allow-net --allow-env funcao.ts`.
- O MakerOnline às vezes trava ou dá 503; a função tenta três vezes. Site que passar a recusar (403) não se contorna: o link vai pela conversa ou os números são digitados.

## Mudar o aplicativo

- `index.html` (página e estilo), `tela.js` (telas e banco), `calculo.js` (a conta, a escolha do perfil e os valores de partida, em `PADRAO`), `links.js` (reconhece o link) e `leitor.js` (arquivos) vão para o artefato; `sites.mjs` lê os sites e serve ao conector e ao `link.mjs`, que roda aqui.
- Publique sempre no mesmo artefato: `list_files` e depois `publish_files` com o `slug` e a `base_version`, mandando só os arquivos que mudaram. O banco (`config/geral` e `pecas/<id>`) não se perde. Nunca apague nem sobrescreva `config/geral`: são os números do dono.
- Preços de peças, nomes de clientes e custos do dono ficam no banco da página, nunca no repositório, que é público.
