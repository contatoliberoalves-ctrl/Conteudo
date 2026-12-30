---
name: preco-3d
description: Calcula o preço de venda de uma peça impressa em 3D a partir do link do modelo (MakerWorld, Printables, MakerOnline), de um anúncio de loja, do print do fatiador, de um arquivo 3D ou do peso e do tempo, e guarda a peça no aplicativo "3d Gran" do usuário, que também faz orçamento com foto, cobrança por Pix ou cartão e o financeiro do mês. Use quando o usuário mandar o link de um modelo ou produto 3D, pedir "quanto cobrar", "calcula o preço dessa peça", perguntar das vendas e gastos da impressão 3D ou quiser mudar o aplicativo.
---

# 3d Gran: o preço da peça impressa em 3D

Aplicativo: https://claude.ai/artifact/UYx6BqnwCPitoEz6QSndMh (slug `df1cc031-9bed-4f84-b800-f287e585b178`), código em `aplicativos/preco-3d/`. O dono usa uma **Anycubic Kobra X com PETG**. A página não abre outros sites: quem lê o link colado nela é o conector **Leitor 3d** (função `preco-3d` no Supabase do dono, veja "O conector"). Link mandado na conversa segue os passos abaixo: o Claude calcula e grava a peça no banco da página, onde ela aparece na hora.

## Chegou um link

1. Leia os custos do dono: `db_get` (servidor claude-artifacts) com o slug e `path: config/geral`. Se existir, grave o `data` num JSON no scratchpad; se não existir, ele ainda não mudou nada e valem os valores de partida.
2. Calcule:
   ```bash
   node aplicativos/preco-3d/link.mjs "LINK" --nome "Nome em português" --config config.json --doc peca.json --foto capa.webp --perfis
   ```
   Sem `config/geral`, tire o `--config`. Projeto com várias mesas soma todas: se elas forem peças diferentes, use `--mesas 1` (ou `1,3`) e diga quais entraram; na página, o dono troca tocando nas mesas. O nome vem do site em inglês ou chinês: passe um nome curto em português.
3. Confira o perfil escolhido. A ordem é: o perfil do próprio link, um feito para a impressora do dono, o padrão do autor ou o mais usado. Se o modelo tiver tamanhos ou versões muito diferentes (veja o `--perfis`), diga qual foi usado e o preço das outras.
4. Veja o preço das parecidas: com o WebSearch, ache até 8 peças parecidas à venda no Brasil (mesma função e mesmo tema, de preferência impressas em 3D; "elo7" na busca ajuda) e ponha em `peca.json`: `"parecidos": {"termo": "vaso decorativo", "quando": "<data ISO>", "itens": [{"nome", "preco", "loja", "detalhe", "impressa", "url"}]}`. Só entra preço visto no resultado da busca, com o endereço da página dele.
5. Grave no aplicativo: suba a `capa.webp` com `upload_asset` e ponha o `opaque_id` dela no campo `foto` do `peca.json`; depois `db_write`, `op: set`, `path: pecas/<id>` (id novo, só letras, números e hífen), `data` = conteúdo de `peca.json`. O documento já vem com `novo: true`, que faz a página abrir a peça sozinha ou avisar que ela chegou.
6. Responda curto: preço, custo e lucro, a faixa de preço das parecidas, peso e tempo usados e o link do aplicativo. Se `Atenção` apareceu na saída, diga que o peso e o tempo são estimados e que o número certo sai do fatiador dele (o print serve). Se o dono ainda não trocou os valores médios, lembre que o preço sai de médias.

## Site sem peso e tempo

- **Thingiverse, Cults3D, Creality Cloud e outros**: não informam. Procure o mesmo modelo no MakerWorld, no Printables ou no MakerOnline (WebSearch com o nome) e use o link de lá, dizendo que fez isso. Se não achar, peça o arquivo ou o peso e o tempo do fatiador.
- **Anúncio de loja (Shopee, Mercado Livre, Elo7…)**: procure o modelo original pelo nome ou pela foto. Sem ele, dê uma faixa pelo tamanho do anúncio, dizendo que é estimativa, e não grave como se fosse medido (`estimado: true` na peça).
- Página que responde 403 ou pede login: não contorne o bloqueio.
- **Print do fatiador mandado na conversa**: leia você mesmo o peso (g), os metros e o tempo total. É o número certo, sem conversão nenhuma: vale mais que o link e que o arquivo. Na página, o botão "Print do fatiador" faz o mesmo e, no 3d Gran instalado no computador, "Puxar do fatiador" nem precisa de print.
- **Arquivo `.3mf`, `.gcode` ou `.stl` mandado na conversa**: a leitura está em `leitor.js` (`Leitor3D.lerArquivo(blob, nome, impressora)`, funciona no Node com `openAsBlob`). Fatiado para a impressora do dono, vem `fonte: "fatiado"`, com peso e tempo prontos. Sem fatiar, ou fatiado para outra, vem `fonte: "malha"`: `Fatia3D.estimar(mesa.itens)`, em `fatia.js`, corta o modelo em camadas e dá o volume de plástico e o tempo.

## A conta

Por impressão: filamento (g × R$/kg) + energia (h × W × tarifa) + desgaste (h × (preço da impressora ÷ vida útil + manutenção)) + perdas (% sobre os três) + trabalho (min × R$/h), dividido pelas peças da impressão, mais os extras de cada peça. Sobre o custo entra o lucro; o preço final é o menor que deixa esse valor depois da taxa do canal (com as faixas da Shopee e do Mercado Livre), arredondado para cima, sempre em reais inteiros (o dono não quer preço quebrado): de 1 em 1 até R$ 20, de 5 em 5 até R$ 200 e de 10 em 10 daí em diante, ou real a real (`MODOS`). Tudo em `calculo.js`, que a página e o `link.mjs` usam igual.

O peso e o tempo do site são do autor: outra impressora, outro material e, muitas vezes, mais paredes e mais preenchimento. O dono imprime no perfil padrão da Kobra X (0,2 mm, 2 paredes, 15% em grade, 4 camadas em cima e 3 embaixo, PETG de 1,23 g/cm³). Por isso o número é sempre convertido ou calculado:

| De onde vem | Como | Erro medido |
|---|---|---|
| Print do fatiador ou "Puxar do fatiador" | lido como está | nenhum |
| Arquivo com o modelo | `Fatia3D.estimar`, camada por camada | peso 1 a 4%, tempo perto de 15% |
| Link | `converter`, em `calculo.js`, com as paredes, o preenchimento e a camada do perfil | peso 2 a 10% (em miniatura de 4 g, quase 1 g), tempo perto de 20% |

As fórmulas foram ajustadas em mais de 200 fatiamentos de 30 formas e conferidas em três peças que o dono fatiou. O tempo erra mais porque depende da velocidade de cada filamento no fatiador dele (de 8 a 12 mm³/s); a conta usa 10. Peça com número estimado leva `estimado: true`, e a página avisa e pede o print. Não troque essas fórmulas por uma porcentagem única: foi o erro da primeira versão.

## O conector

`funcao.ts` é um servidor MCP com uma ferramenta só de leitura, `ler_modelo_3d({ link })`: abre o site do modelo e devolve os perfis de impressão e o endereço da capa. Com `#com-foto` no fim do link, que é como a página chama, a capa reduzida vem junto em `fotoDados` (a página não abre imagem de outro site); na conversa, deixe sem, para a resposta ficar curta. Não usa banco nem guarda nada; a escolha do perfil e o preço são feitos na página, com os custos do dono (`Preco3D.montar`).

- Fica no projeto do Supabase onde roda o `promo-bot`, com `verify_jwt: false`: quem protege é a chave no fim do endereço. No código vai só o SHA-256 dela. Endereço, chave e ref do projeto nunca vão para o repositório; quem tem o endereço é o dono, no conector dele em claude.ai/customize/connectors.
- O nome do conector tem de ser exatamente `Leitor 3d` (d minúsculo, como o dono cadastrou): a página o chama por esse nome (`CONECTOR` em `tela.js`) e ele está na declaração do artefato.
- Mudou `funcao.ts`, `sites.mjs` ou `links.js`? Publique de novo com `deploy_edge_function` (nome `preco-3d`, entrada `funcao.ts`, os três arquivos). Chave nova: gere outra, troque o `CHAVE` pelo SHA-256 dela, publique e passe o endereço novo ao dono.
- Teste local: copie os três arquivos para uma pasta e rode `deno run --allow-net --allow-env funcao.ts`.
- O MakerOnline às vezes trava ou dá 503; a função tenta três vezes. Site que passar a recusar (403) não se contorna: o link vai pela conversa ou os números são digitados.

## Peças parecidas à venda

A página pergunta ao Claude de quem está usando (`sample` com `webSearch`), só quando a pessoa toca em "Ver preços", e isso gasta o limite do plano dela. A pergunta está em `pergunta`, no `tela.js`; `entender` descarta o anúncio sem preço ou de um site que não está nas fontes da pesquisa. Onde a pesquisa não existe, o botão some e ficam os atalhos das lojas. Mudou a pergunta? Teste antes com uma peça de verdade: a primeira versão trazia luminária qualquer no lugar de água-viva.

Depois de ler um link, a busca começa sozinha. O preço sugerido (`Preco3D.sugerir`) é a média entre o preço das parecidas e o da conta do dono (gastos mais a margem dele), arredondada e nunca abaixo do custo. No lado das parecidas entram só as impressas em 3D, quando há três ou mais, sem as de preço muito fora (2,5 vezes o do meio). "Usar este preço" acerta a margem para dar nele; `base` guarda a margem de antes, para a sugestão não andar atrás do próprio preço.

## Print do fatiador

`lerPrint`, em `tela.js`, manda a imagem ao Claude de quem está usando (`sample` com `images`), que devolve peso, metros, tempo e o recorte da peça; `Preco3D.doPrint` confere (gramas contra metros) e monta os números. Entra pelo botão, colando (Ctrl+V) ou soltando a imagem, com link ou sem. Se a peça aberta tem número estimado, o print corrige essa peça; se não, começa outra. O recorte vira a foto quando a peça não tem uma. O botão ao lado do tempo sempre corrige a peça aberta. Só roda no toque da pessoa e gasta o limite do plano dela.

## Puxar do fatiador

O dono usa o Anycubic Slicer Next no Windows, e daqui não dá para chegar no computador dele. Quem lê o fatiador é a própria página, instalada como programa pelo aplicativo do Claude para computador ("Instalar" na página, ou "Install as app" no menu do artefato): só ali `claude.use("desktop")` traz `fs`. No navegador e no celular o botão não aparece.

- Ao fatiar, o Anycubic grava cada mesa em `<temporários>/anycubicslicer_model/<mês_dia_semana>/<hora#processo#id>/Metadata/.<processo>.<n>.gcode` e, ao lado, um `.gcode.metadata` de uns 40 KB com peso, tempo, nome do projeto, nomes das peças e foto. O OrcaSlicer e o Bambu Studio usam a mesma árvore (`orcaslicer_model`, `bamboo_model`), só com o `.gcode`. A pasta some quando o programa fecha, e pode sobrar se ele travar.
- `Fatiador3D.ultimo`, em `fatiador.js`, pega o projeto do `.gcode` mais novo, com todas as mesas. Só lista e lê; nunca grava nem roda programa. `puxar`, em `tela.js`, põe na peça aberta se ela tem estimativa ou é o mesmo projeto; senão, começa outra (`entregar`, o mesmo caminho do print).
- A página pede `full-access` na etiqueta `claude-artifacts-manifest` do `index.html`. O aviso do Claude é amplo (fala em rodar programas e mudar arquivos) e volta a cada versão publicada: não publique à toa. Com esse acesso, nada que venha de fora pode virar HTML na página (sem `innerHTML`).
- Conferido com o Anycubic Slicer Next 2.0.0.7 oficial para Linux, com uma e com várias mesas. No Windows ainda não foi testado. Se o dono disser que não achou nada, pergunte a versão do fatiador e se a peça estava fatiada com o programa aberto.

## Orçamento, cobrança e financeiro

A conta está em `financeiro.js` (Pix, QR Code, link do cartão e o resumo do mês, sem tela, roda no Node) e as telas em `tela-dinheiro.js`.

- **Orçamento e cobrança em imagem** (`pintar`): foto, nome, preço e logo em 1080 px de largura; na cobrança, também o QR Code. O orçamento tem quantidade: com 2 ou mais, mostra "3 × Nome", o preço de cada uma e o total. O dono pode mudar ali o valor da peça (`cada`) ou fechar o total (`fechado`), só naquele orçamento; a peça salva não muda, e total que não divide certo sai sem o valor de cada uma. O link do WhatsApp só leva texto; por isso a página copia a imagem ao abrir o WhatsApp, e há os botões de baixar (`downloads`) e copiar.
- **Pix**: `Financeiro3D.pix` monta o "copia e cola" (BR Code estático, com o valor). O banco não avisa a página: o dono toca em "Já recebi".
- **Cartão**: usa o link do dono. Só o da InfinitePay (`pay.infinitepay.io/<nome>`) leva o valor no endereço; nos outros, o cliente digita. A taxa é a do canal "Cartão", em "Meus custos".
- **O mês** (`resumir`): vale o dia em que a venda foi paga. Por padrão, filamento, energia, impressora e embalagem saem do cálculo de cada peça vendida, e a compra anotada desses tipos não soma de novo; o dono pode trocar para contar só o que anota. O trabalho dele não é gasto.
- Com o QR Code na tela, custo e lucro ficam escondidos: o cliente pode estar olhando.
- **Banco**: `config/pagamento` (`chave`, `nome`, `cidade`, `link`, `contar`), `vendas/<id>` (`dia`, `cliente`, `itens`, `valor`, `canal`, `taxa`, `custos`, `pago`: dia ou `null`) e `gastos/<id>` (`dia`, `tipo`, `nome`, `valor`). A chave Pix e o link do cartão ficam só ali: nunca no código, no repositório, em commit ou em busca.
- Mudou o QR Code ou o Pix? Confira com um leitor de fora (`jsqr`) e com o exemplo do manual do Banco Central.

## Mudar o aplicativo

- A declaração do artefato (`declare_capabilities`) vai sempre inteira: `{"db": {}, "assets": {}, "downloads": true, "sample": {"webSearch": true, "images": true}, "mcp": {"servers": [{"server": "Leitor 3d", "tools": ["ler_modelo_3d"]}]}, "desktop": {}}`.
- A foto da peça fica nos arquivos da página (`assets`) e o campo `foto` guarda só o id. A logo do dono (`logo-grafite.svg` e `logo-laranja.svg`, uma cor em cada, usadas como máscara) não vai para o git: a cópia está no artefato e continua lá quando a publicação não cita os dois arquivos. As cores do aplicativo saem dela.
- `index.html` (página e estilo), `tela.js` (início, calcular, peças, custos e banco), `tela-dinheiro.js` e `financeiro.js` (acima), `calculo.js` (a conta, a escolha do perfil e os valores de partida, em `PADRAO`), `links.js` (reconhece o link), `leitor.js` (arquivos), `fatia.js` (o modelo em camadas) e `fatiador.js` (o último fatiamento, no app instalado) vão para o artefato; `sites.mjs` lê os sites e serve ao conector e ao `link.mjs`, que roda aqui.
- Publique sempre no mesmo artefato: `list_files` e depois `publish_files` com o `slug` e a `base_version`, mandando só os arquivos que mudaram. O banco não se perde. Nunca apague nem sobrescreva `config/geral` e `config/pagamento`: são os números e os dados do dono.
- Preços de peças, vendas, nomes de clientes e custos do dono ficam no banco da página, nunca no repositório, que é público.
