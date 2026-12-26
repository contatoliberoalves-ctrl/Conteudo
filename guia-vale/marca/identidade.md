# Identidade · guia do Vale (nome: PetroJua)

## Conceito
O sol no vão da ponte. As duas torres do vão móvel da Ponte Presidente Dutra são as duas cidades;
o sol fica exatamente entre elas, em cima do rio. Quem mora em Petrolina ou Juazeiro vê esse desenho todo fim de tarde na orla.

## De onde vem cada forma
Conferido em foto (Wikimedia Commons, "Ponte Presidente Dutra e Orla I"): a ponte **não** tem arco nem treliça. É de concreto protendido, tabuleiro reto, vigas de altura variável e duas torres em pórtico no vão levadiço.

| Forma | Por quê |
|---|---|
| Duas torres em pórtico (80×240, pernas 28, viga 36) | É o que só essa ponte tem. Duas torres iguais = duas cidades, sem hierarquia entre PE e BA. |
| Disco do sol (r 72) no eixo do vão | O pedido do dono (sol junto com a ponte) e o cartão-postal real: pôr do sol na orla. Também funciona como "ponto no mapa" entre as margens. |
| Tabuleiro reto, cortado seco nas pontas | A ponte continua para os dois lados; o corte seco evita cara de ilustração. |
| Mísulas (curvas por baixo) e dois pilares | A viga de altura variável é o segundo traço reconhecível da ponte e dá a única curva do desenho além do sol. |
| Barra do rio | O Velho Chico. É o primeiro detalhe a sair quando o tamanho aperta. |

Construção: grade de 4 unidades em quadro de 512, só retas, um círculo e três curvas quadráticas. Sem degradê, sem contorno, sem efeito.

## Paleta (alinhada à interface "Travessia")
| Papel | Claro | Escuro |
|---|---|---|
| Fundo | `#FFFFFF` | `#0C1211` |
| Superfície | `#F4F6F5` | `#151D1B` |
| Tinta (texto) | `#101614` (18,3:1) | `#F2F5F3` (17,2:1) |
| Texto secundário | `#5A6460` (6,1:1) | `#9AA7A2` (7,6:1) |
| **Rio** · marca e ação | `#0B6B58` (6,5:1; branco em cima 6,5:1) | `#45C4A4` (8,7:1; texto do botão em `#0C1211`) |
| **Sol** · apoio | `#F5A800` | `#FFC02E` (11,6:1) |
| Urucum · alerta, selo, destaque raro | `#C4401C` (5,1:1) | `#E8663F` (5,8:1) |

Contraste medido contra o fundo do tema; tudo acima passa AA para texto normal.
**Atenção:** o Sol `#F5A800` no branco dá 2,0:1. No tema claro ele é só gráfico (símbolo, estrela, marcador). Nunca texto nem ícone fino; texto sobre fundo Sol é sempre Tinta `#101614` (9,1:1).
O símbolo usa 2 cores (Rio + Sol). O ícone do app usa 3 (fundo Rio, ponte branca, Sol).

## Tipografia (Google Fonts)
- **Archivo** (variável, eixos `wdth` e `wght`): títulos e nome em largura 68–75 e peso 700–800, entrelinha 0,95–1,05, tracking −0,01em. Texto corrido e interface em largura 100, pesos 400/500/600. O condensado pesado lembra placa de estrada e letreiro de fachada, que é o assunto do guia.
- **Spline Sans Mono** 400/500: dados curtos (distância, horário, telefone, preço, contagem, etiquetas). Nunca parágrafos.
- Lockup: Archivo 800, `font-stretch: 70%`, tracking −1 em corpo 112.
- Carregar: `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Spline+Sans+Mono:wght@400;500&display=swap`

## Nome
0. **PetroJua**: nome escolhido pelo dono, em uso no app e no lockup ("Petro" na tinta, "Jua" no verde do rio).
1. **Atravessa** (nome de trabalho anterior): verbo, convite, e é o que todo mundo faz ali todo dia.
2. **Tem no Vale**: é a resposta da busca ("onde tem?" "tem no Vale").
3. **Beira**: beira do rio, curto, bom de ícone.

Não achei guia local com esses nomes numa busca rápida; falta conferir INPI, domínio e @ do Instagram. O símbolo não depende do nome: no `lockup.svg` o nome é texto vivo.

## Uso do símbolo
- **Arquivos:** `simbolo.svg` (claro), `simbolo-escuro.svg`, `simbolo-mono.svg` (`currentColor`), `favicon.svg` (troca de cor sozinho no tema escuro), `icone-app.svg`, `lockup.svg`, `lockup-escuro.svg`.
- **Respiro:** uma largura de torre (≈16% da largura do símbolo) livre em toda a volta.
- **Tamanho mínimo:** símbolo completo a partir de 32 px. De 16 a 31 px use o `favicon.svg` (torres cheias, sem rio). Lockup: 96 px de largura no mínimo.
- **Ícone do app:** fundo Rio cheio, símbolo a 66% (dentro do círculo seguro de 80%). `icone-192/512.png` têm canto arredondado próprio; `icone-maskable-512.png` e `apple-touch-icon-180.png` são de fundo cheio.
- **Uma cor:** Tinta, branco ou Rio. Em uma cor, o sol tem a mesma cor da ponte.
- **Não fazer:** degradê, sombra ou contorno; girar ou inclinar; sol fora do vão ou de outro tamanho; uma torre só; arco ou treliça "para ficar mais ponte"; ponte em Sol ou Urucum; símbolo colorido sobre foto (use a versão de uma cor); nome colado sem o respiro.
- **Movimento (sugestão):** o sol sobe do tabuleiro até o lugar em 400 ms com desaceleração; as torres não se mexem.

## Conceitos descartados
- **A1 · Sol grande atrás das torres:** as torres fatiavam o sol em blocos e ele deixava de parecer sol; peças demais no pequeno.
- **A2 · Torres vazadas no sol:** silhueta forte, mas lia como prédio, cúpula ou capacete; as torres ficavam atarracadas e viravam portas.
- **B · Mandacaru na ponte:** virou o cacto de banco de ícones (saguaro) em cima de uma ponte; duas ideias empilhadas, nenhuma nossa.
- **C · Portal único:** o melhor em 16 px, mas uma torre só não é a ponte: parecia cartola, porta ou a letra pi.
- **D · Selo sol + rio + cacto:** simpático e completo, só que é o selo "pôr do sol retrô" que todo mundo já viu; borra abaixo de 32 px.
- **E · Margens (vista de cima):** lia como um S de fintech ou placa de proibido; ninguém veria o Vale ali.

O mandacaru ficou fora do símbolo de propósito. Pode entrar depois como ilustração de apoio (estado vazio, selo de categoria), desenhado com costelas e vários braços, que é o que o separa do cacto genérico.

## Fraquezas conhecidas
- Sem contexto, torres + tabuleiro podem lembrar uma ponte levadiça qualquer (ou uma trave); o reconhecimento depende de o público ser local.
- A 16 px as aberturas das torres somem (por isso o favicon simplificado).
- Sol âmbar sobre fundo branco tem contraste baixo: em impressão clara ou foto, usar a versão de uma cor.
