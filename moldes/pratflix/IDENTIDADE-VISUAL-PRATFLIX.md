# PratFlix · manual de identidade visual e prompts de reprodução

Versão de 1º de janeiro de 2027. Tudo aqui foi tirado das peças que já existem (posts, stories, carrossel, símbolos de grupo, fundos de live, PDFs de materiais, vídeos e casos). Os valores são os usados no código dos moldes (`moldes/pratflix/template.mjs`, `pdf.mjs`, `videos.mjs` e `materiais/gerar.py`), não aproximações.

**Como usar.** As seções 1 a 10 descrevem a identidade. A seção 11 traz os tokens em CSS para colar. A seção 12 traz os prompts prontos para ChatGPT, Claude, Gemini, Canva e geradores de imagem. A seção 13 é o checklist de conferência.

---

## 1. A ideia

A PratFlix é "a advocacia na prática". A identidade junta duas referências:

1. **Plataforma de streaming.** Catálogo escuro, cartões de título, selo "PratFlix Original", barra de progresso de episódio ("01 ━━ ── ──"), caixa de comentário como a das redes. O aluno "assiste" à advocacia.
2. **Escritório de verdade, à noite.** Corredor com divisórias de vidro e luminárias pendentes, concreto, luz quente e baixa. Papel marfim, dourado discreto e tipografia condensada de manchete.

O resultado é **sério sem ser solene**. Nada de balança, martelo, colunas gregas, estante de códigos ou azul-marinho institucional de escritório. Quem vê precisa pensar "isso é prático, é de agora e é para mim", não "isso é um escritório tradicional".

**Frase da plataforma:** APRENDA. APLIQUE. EVOLUA.
**Assinatura:** A ADVOCACIA NA PRÁTICA.

---

## 2. Logo

### Logotipo
- Palavra **pratflix** toda em minúsculas, Manrope ExtraBold (800), espaçamento entre letras **-0,05em** (bem fechado), altura de linha 1.
- Logo depois, um triângulo de "play" **▸**, a 55% do tamanho da palavra, elevado 0,25em, com 2 px de respiro.
- Embaixo, a assinatura **A ADVOCACIA NA PRÁTICA**: Manrope SemiBold (600), 24% do tamanho da palavra, espaçamento **0,42em**, opacidade 75%, a 18% do tamanho da palavra abaixo dela.
- Cor: marfim `#EDEAE3` no escuro, grafite `#121212` ou `#111` no claro.
- Tamanho da palavra: 40 a 58 px em peças de 1080 px de largura; 27 pt nas capas de PDF A4.

### Selo (ícone)
- Quadrado arredondado com a letra **p▸**.
- Raio dos cantos: **24% do lado** (190 px → 46 px; 46 px → 12 px).
- Versão escura: fundo em degradê areia, de `#E3D6B4` a `#C9B88E` a 135°, com o "p" em grafite `#121212`.
- Versão clara: fundo grafite `#121212`, com o "p" em areia `#E3D6B4`.
- Letra "p" em Manrope 800, ocupando ~79% do lado, espaçamento -0,06em, subida 12% do lado para compensar a descendente; "▸" a 42% do tamanho do "p", elevado 0,32em.
- Sombra (só em fundo escuro ou foto): `0 24px 60px rgba(0,0,0,.5)`.
- Uso: foto de grupo do WhatsApp, avatar, favicon, canto de fundo de live, fecho de PDF.

### Não pode
- Escrever "PratFlix" com P maiúsculo dentro do logo (no texto corrido, sim: "a PratFlix").
- Trocar a fonte, separar o ▸ da palavra ou usar ▶ cheio no lugar.
- Aplicar o logo em vermelho (evita a associação com outra marca de streaming).
- Contorno, sombra longa, brilho, 3D ou degradê arco-íris.

---

## 3. Cores

### Paleta principal
| Nome | Hex | RGB | Uso |
|---|---|---|---|
| Grafite | `#121212` | 18, 18, 18 | Fundo principal de todas as peças escuras (~70% da área) |
| Areia | `#E3D6B4` | 227, 214, 180 | Destaque: palavra-chave do título, botão, rótulo, barra de progresso, número grande |
| Areia escura | `#C9B88E` | 201, 184, 142 | Segunda cor do degradê areia; anéis no fundo claro |
| Ouro | `#9A7B3A` | 154, 123, 58 | Destaque no fundo claro (areia não tem contraste em papel) |
| Marfim texto | `#EDEAE3` | 237, 234, 227 | Texto no escuro (nunca branco puro em bloco de texto) |
| Cinza quente | `#8E8A82` | 142, 138, 130 | Texto secundário, @perfil discreto, "arrasta →" |
| Papel | `#F4F1EA` | 244, 241, 234 | Fundo das versões claras (posts claros, fundo de live "papel") |

### Tons de apoio (superfícies no escuro)
| Hex | Uso |
|---|---|
| `#2A271F` | Centro do brilho radial quente no canto ou no meio do fundo |
| `#1E1E1D` | Caixa de comentário |
| `#1B1B1A` / `#1C1B19` | Cartões de lista, caixa de prompt |
| `#25231F` | Cabeçalho da caixa de prompt |
| `#2C2C2A` / `#2F2F2C` / `#34342F` / `#3A3A38` | Bordas de 1 px de cartões, botões fantasma e caixas |

### Cores funcionais (pouco, só onde tem função)
| Hex | Uso |
|---|---|
| `#4E8BFF` | Palavra "Publicar" na caixa de comentário (imita a rede social) |
| `#0B4FD8` | Fundo do @liberofilho em destaque no layout tipográfico |
| `#C8372D` | Bolinha de "AO VIVO" nos selos de live |

### Sistema dos PDFs (biblioteca de materiais)
| Nome | Hex | Uso |
|---|---|---|
| Preto capa | `#151515` | Capa e blocos escuros |
| Marfim papel | `#F7F4EB` | Fundo de todas as páginas internas |
| Dourado | `#B49A5B` | Traços, anéis da capa, número vazado, rótulos na capa |
| Dourado escuro | `#8E7840` | Títulos de nível 3, "PARTE 01", links |
| Areia clara | `#EFE8D6` | Fundo de quadro de destaque |
| Linha | `#CFC6B0` | Bordas e divisórias de tabela |
| Cinza texto | `#5B564C` | Texto pequeno e legendas |
| Verde "melhor/resposta" | `#5E7A3E` / `#6D7B5A` em fundo `#EAF0E2` / `#EEF0E8` | Exemplo certo, resposta comentada |
| Terracota "ruim" | `#A5523A` em fundo `#F6E9E4` | Exemplo a evitar |

### Proporção
Escuro: **70% grafite, 20% marfim (texto), até 10% areia.** Claro: **75% papel, 20% grafite, até 5% ouro.** Se a areia passar de 10%, a peça perde a sofisticação e fica "amarela".

### Opacidades usadas
- Borda de rótulo: areia a 33% (`#E3D6B4` + `55`).
- Anéis no escuro: areia a 13–27% (`33`, `22`, `44`, `2a`).
- Texto de apoio: marfim a 75–85%.
- Granulado: 16%.

---

## 4. Tipografia

### Famílias
| Função | Fonte | Peso | Detalhes |
|---|---|---|---|
| Títulos | **Big Shoulders Display** | 900 (Black), às vezes 800 | SEMPRE em caixa alta. Espaçamento -0,005em. Entrelinha **0,86 a 0,90** (linhas coladas) |
| Logo, texto, rótulos, botões | **Manrope** | 500 (texto), 600 (apoio), 700 (rótulos), 800 (botões e ênfase) | Texto com entrelinha 1,45 |
| Rótulos espaçados | Manrope | 700 | Caixa alta, espaçamento **0,24em a 0,42em**, 17–22 px |

As duas são do Google Fonts (gratuitas):
`https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Manrope:wght@400;500;600;700;800&display=swap`

**Se a ferramenta não tiver as fontes:** títulos em Oswald Bold ou Bebas Neue (em último caso Anton); texto em Inter ou Plus Jakarta Sans. Avise que é substituição.

### Escala (peças de 1080 px de largura)
| Elemento | Feed 1080×1350 | Stories 1080×1920 | Símbolo 1080×1080 |
|---|---|---|---|
| Título | 116–150 px | 178 px | 124–132 px |
| Texto de apoio | 30–32 px | 36 px | — |
| Rótulo espaçado | 17–22 px | 17–22 px | 22 px |
| Botão | 28–30 px / 800 | 38 px / 800 | — |
| Logo (palavra) | 46–54 px | 58 px | 42–44 px |
| @perfil | 24 px / 700 | 24 px / 700 | — |

Título com **no máximo ~18 caracteres por linha** e de 2 a 4 linhas. Texto de apoio com 1 ou 2 linhas.

### PDFs A4
Título de capa 58 pt Big Shoulders; títulos de parte 30 pt; subtítulos Manrope 800 14 pt e 12 pt; texto Manrope 11,5 pt com entrelinha 1,58; tabelas 10,5 pt; rótulos 8,5 pt com espaçamento 0,2–0,3em.

### Destaque no título
Uma palavra ou trecho por título, marcado de um destes jeitos:
- **Cor areia** no escuro (padrão).
- **Caixa areia** com texto grafite, com 18 px de folga lateral (layout tipográfico).
- **Cor ouro** no claro.

Nunca sublinhado, itálico ou duas cores de destaque na mesma peça.

---

## 5. Elementos gráficos

| Elemento | Como é |
|---|---|
| **Granulado** | Ruído fractal (SVG feTurbulence, baseFrequency .85, 2 oitavas) em todo o quadro, opacidade 16%, modo overlay. Está em quase todas as peças escuras. Tira o aspecto "digital liso" |
| **Brilho radial** | Fundo grafite com um brilho quente `#2A271F` saindo de um canto (110% × 80% no canto superior direito) ou do centro |
| **Anéis concêntricos** | Dois ou três círculos de contorno de 2 px, areia a 13–27% no escuro ou areia escura no claro, parcialmente fora do quadro. Nunca preenchidos |
| **Rótulo ✦** | Texto espaçado em caixa alta, precedido de ✦, numa caixa com borda areia a 33%, raio 8 px, folga 10 × 16 px |
| **Botão areia** | Fundo areia, texto grafite Manrope 800, raio 14–22 px, folga 24 × 34 px. Costuma vir com 💬 e a hashtag em negrito |
| **Botão fantasma** | Borda `#3A3A38` de 1 px, texto marfim, mesma forma do botão areia ("→ receba o link") |
| **Caixa de comentário** | Pílula `#1E1E1D` com borda `#34342F`, avatar redondo em degradê areia, a hashtag em areia com um cursor piscando (barra marfim de 3 px) e "Publicar" em azul `#4E8BFF` à direita. É a marca registrada das chamadas "Comente #x" |
| **Barra de episódio** | "01" + traço areia de 90 × 3 px + dois traços cinza `#555` de 60 × 3 px. Diz "isto é um episódio de uma série" |
| **Selo de catálogo** | "PRATFLIX ORIGINAL" (rótulo marfim espaçado) e, no canto oposto, selo "ACESSO GRATUITO" em areia sobre grafite translúcido, borda `#444` |
| **Número vazado** | Big Shoulders 250 px só com contorno areia de 3 px (passos de tutorial) ou dourado (capa de PDF, 330 pt) |
| **Cartão numerado** | Fundo `#1B1B1A` (ou branco no claro), borda de 1 px, raio 20 px, número "01" em Big Shoulders areia (ou ouro) à esquerda, título Manrope 800 e descrição Manrope 500 |
| **Caixa de prompt** | Cabeçalho `#25231F` com "✦ PROMPT" em areia e "copie e cole ⧉" em cinza; corpo `#1C1B19`; trechos a trocar entre [colchetes] em areia |
| **Traço de fechamento** | Barra areia ou dourada de 16–18 mm × 1,4 mm (PDF) ou 110 × 6 px preta (post claro) abaixo do título |
| **Selo de data** | Duas caixas coladas: dia em areia/grafite e hora em grafite/areia, raio 16 px |
| **Faixa lateral** | Barra vertical de 26 px em degradê areia na borda esquerda (fundo de live "faixa") |
| **Palavra vazada de fundo** | "PRATFLIX" em Big Shoulders 150 px, só contorno areia a 19%, no canto inferior (fundo de live) |

**Ícones e emojis:** só ✦, ▸, →, ✓, ⧉, 💬 e 🔗. Nada de pacote de ícones coloridos.

---

## 6. Fotografia

### Foto-chave: o corredor
Corredor de escritório à noite: divisórias de vidro com caixilho preto dos dois lados, luminárias pendentes pretas com luz âmbar, parede de concreto ao fundo, piso de porcelanato refletindo a luz. Ponto de fuga central, câmera na altura dos olhos, ninguém na cena.

**Tratamento em peça:** desfoque de 2 px, brilho 55%, saturação 80%, ampliação de 5% (para esconder a borda do desfoque) e degradê por cima, de grafite a 55% no topo para grafite 100% a partir de 70–78% da altura. O texto fica sempre na parte escura de baixo.

### Foto do autor
Tratamento quente e dessaturado: **escala de cinza 55%, sépia 35%, brilho 78%, contraste 105%**, com degradê grafite por baixo (a foto some em grafite por volta de 45–50% da altura). Enquadramento do peito para cima, olhar para a câmera ou para o lado do texto.

### Outras fotos que combinam
Mesa de trabalho com notebook e papel à noite, mãos escrevendo, fórum visto de fora ao entardecer, tela de celular com mensagem, pasta de documentos. Sempre com luz baixa e quente e tons terrosos.

### Não usar
Martelo de juiz, balança, estátua da Justiça, estante de códigos, aperto de mãos de banco de imagem, pessoas sorrindo para a câmera em fundo branco, azul frio ou luz de escritório fluorescente.

---

## 7. Grade e margens

| Formato | Tamanho | Margem lateral | Topo (logo + @) | Pé |
|---|---|---|---|---|
| Feed | 1080 × 1350 | 80–90 px | 70–80 px | 70–120 px |
| Stories | 1080 × 1920 | 90 px | 150 px (área livre do app acima) | botão a 250 px do pé (sobra espaço para a figurinha de link) |
| Símbolo de grupo | 1080 × 1080 | conteúdo centralizado num círculo de 820 px | — | — |
| Fundo de live | 1920 × 1080 | 70 px | 46 px | 40 px; **centro livre** para slide e câmera |
| PDF A4 | 210 × 297 mm | 18 mm | 20 mm | 22 mm (rodapé "pratflix ▸ · título" + número da página) |

**Estrutura fixa do topo:** logo à esquerda, @liberofilho à direita, na mesma linha. **Pé de carrossel:** @liberofilho à esquerda, "arrasta →" à direita.

---

## 8. Catálogo de layouts

| Layout | Formato | Composição |
|---|---|---|
| **Herói** | Feed | Foto do corredor tratada; rótulo ✦; título grande marfim com uma palavra em areia; texto de apoio; botão areia "💬 Comente #x" + botão fantasma "→ receba o link" |
| **Original** | Feed | Cartão de catálogo com cantos de 28 px e a foto do corredor dentro; "PRATFLIX ORIGINAL" no alto, selo "ACESSO GRATUITO"; título branco embaixo, barra de episódio e benefícios "✓ Dicas · ✓ Materiais · ✓ No seu ritmo"; caixa de comentário fora do cartão |
| **Tipográfico** | Feed | Sem foto; brilho radial; título gigante (150 px) com trechos em caixa areia; caixa de comentário; pé com CTA e @ sobre azul |
| **Claro** | Feed | Papel `#F4F1EA`; anéis areia escura à direita; rótulo ouro; título grafite com trecho em ouro; traço preto; texto; faixa preta arredondada no pé com "Comente" e a hashtag em Big Shoulders areia |
| **Comenta** | Feed | Como o herói, com o título maior e a caixa de comentário no pé + "Comenta #x pra receber o link" |
| **Capa de carrossel** | Feed | Foto do corredor, rótulo, título, subtítulo e "arrasta →" em areia |
| **Lista** | Feed | Título + 3 a 5 cartões numerados; versão escura ou papel |
| **Passo** | Feed | Número vazado gigante + título, explicação e caixa de prompt |
| **Evento** | Feed | Foto, selo de data/hora, rótulo, título, texto e caixa de comentário |
| **Material** | Feed | Foto do autor tratada no alto; folha de PDF desenhada, inclinada 4°, com checklist; título; bônus de live; botão areia com a #hashtag em etiqueta grafite |
| **Stories** | 1080 × 1920 | Foto no alto, título 178 px, benefícios, botão areia centralizado no pé |
| **Símbolo** | 1080 × 1080 | Brilho radial, dois anéis, selo p▸ areia, título e logo, tudo centralizado |
| **Símbolo claro** | 1080 × 1080 | Igual, em fundo branco-papel, selo grafite com "p" areia, destaque ouro (cor do destaque pode mudar por grupo: azul, verde, vinho) |
| **Fundo de live** | 1920 × 1080 | Variantes grafite, papel e faixa; anéis nos cantos, selo e "A ADVOCACIA NA PRÁTICA" no alto, logo e @ no pé |
| **Material em PDF** | A4 | Capa preta tipográfica com número vazado dourado gigante, anéis dourados, rótulo "MATERIAL 07 · GUIA", título com a segunda linha em dourado; miolo marfim com "PARTE 01", traço dourado, tabelas de cabeçalho preto, quadros areia e blocos coloridos; rodapé numerado |
| **Vídeo** | 9:16 e 16:9 | Cenas com barra de progresso areia no alto, cartões numerados com selo areia, cartão areia de conclusão e caixa de comentário animada |

---

## 9. Texto e voz

- **Tom:** direto, prático, de colega mais experiente. Frases curtas. Exemplos e casos antes da teoria.
- **Títulos:** concretos e com benefício claro. Bom: "SUA PRIMEIRA PROPOSTA DE HONORÁRIOS". Ruim: "DESVENDANDO O UNIVERSO DOS HONORÁRIOS".
- **CTAs padrão:** "💬 Comente #X → receba o link", "Comenta #X pra receber o link", "arrasta →", "🔗 Toque no link e entre no grupo".
- **Hashtags de CTA:** curtas e em caixa alta quando são palavra-código (#ADV, #AULA), minúsculas quando são a marca (#pratflix).
- **Benefícios:** no máximo três, com ✓ e separados por ·.
- **Proibido:** promessa de resultado ("garanta clientes", "fature 10k"), números de alunos ou de materiais que não sejam reais, juridiquês, pontos de exclamação em série, emojis no título.
- **Público:** quem passou na OAB há pouco. Fale de primeiro cliente, primeira audiência, primeiro protocolo, primeira proposta.

---

## 10. Pode e não pode

| Pode | Não pode |
|---|---|
| Fundo grafite com granulado e brilho quente | Preto chapado liso ou degradê colorido |
| Uma palavra em areia por título | Três cores no título |
| Títulos colados (entrelinha 0,86) | Título com entrelinha folgada |
| Anéis finos saindo do quadro | Formas preenchidas, blobs, ondas |
| Foto escura e quente, texto na parte escura | Texto em cima da parte clara da foto |
| Margens largas (80–90 px) | Texto encostando na borda |
| Rótulo espaçado pequeno | Rótulo grande ou em negrito pesado sem espaçamento |
| Papel marfim nas versões claras | Branco puro `#FFFFFF` de fundo em peça de feed |
| Cantos arredondados em botões e cartões (8–28 px) | Título dentro de balão arredondado |

---

## 11. Tokens em CSS (copiar e colar)

```css
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Manrope:wght@400;500;600;700;800&display=swap');

:root{
  /* cores */
  --pf-grafite:#121212; --pf-areia:#E3D6B4; --pf-areia-2:#C9B88E; --pf-ouro:#9A7B3A;
  --pf-texto:#EDEAE3; --pf-mute:#8E8A82; --pf-papel:#F4F1EA;
  --pf-brilho:#2A271F; --pf-caixa:#1E1E1D; --pf-cartao:#1B1B1A; --pf-borda:#34342F;
  --pf-publicar:#4E8BFF; --pf-azul:#0B4FD8; --pf-aovivo:#C8372D;
  /* PDFs */
  --pdf-preto:#151515; --pdf-marfim:#F7F4EB; --pdf-dourado:#B49A5B; --pdf-dourado-2:#8E7840; --pdf-areia:#EFE8D6; --pdf-linha:#CFC6B0;
  /* tipografia */
  --pf-titulo:'Big Shoulders Display',Oswald,Impact,sans-serif;
  --pf-texto-f:Manrope,Inter,Helvetica,Arial,sans-serif;
}
.pf-fundo{background:radial-gradient(110% 80% at 100% 0%,var(--pf-brilho) 0%,var(--pf-grafite) 60%);color:var(--pf-texto);font-family:var(--pf-texto-f)}
.pf-grao{position:absolute;inset:0;pointer-events:none;opacity:.16;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.pf-titulo{font-family:var(--pf-titulo);font-weight:900;text-transform:uppercase;letter-spacing:-.005em;line-height:.86}
.pf-titulo em{font-style:normal;color:var(--pf-areia)}
.pf-titulo mark{background:var(--pf-areia);color:#111;padding:0 18px;display:inline-block}
.pf-rotulo{display:inline-flex;gap:12px;border:1px solid #E3D6B455;border-radius:8px;padding:10px 16px;font:700 17px var(--pf-texto-f);letter-spacing:.24em;text-transform:uppercase;color:var(--pf-areia)}
.pf-rotulo::before{content:"✦"}
.pf-botao{background:var(--pf-areia);color:#111;border-radius:14px;padding:24px 34px;font:800 30px var(--pf-texto-f)}
.pf-comentario{display:flex;align-items:center;gap:18px;background:var(--pf-caixa);border:1px solid var(--pf-borda);border-radius:999px;padding:16px 18px 16px 22px;font:600 30px var(--pf-texto-f)}
.pf-comentario .avatar{width:51px;height:51px;border-radius:50%;background:linear-gradient(135deg,var(--pf-areia),var(--pf-areia-2))}
.pf-comentario b{color:var(--pf-areia)}
.pf-comentario .publicar{margin-left:auto;font-weight:800;color:var(--pf-publicar)}
.pf-anel{position:absolute;border-radius:50%;border:2px solid #E3D6B433}
.pf-logo{font:800 48px/1 var(--pf-texto-f);letter-spacing:-.05em}
.pf-logo small{display:block;font:600 .24em var(--pf-texto-f);letter-spacing:.42em;margin-top:.75em;opacity:.75}
.pf-foto{filter:blur(2px) brightness(.55) saturate(.8);transform:scale(1.05);object-fit:cover}
.pf-foto-autor{filter:grayscale(.55) sepia(.35) brightness(.78) contrast(1.05);object-fit:cover}
```

Logo em HTML:
```html
<div class="pf-logo">pratflix<span style="font-size:.55em;vertical-align:.25em;margin-left:2px">▸</span><small>A ADVOCACIA NA PRÁTICA</small></div>
```

---

## 12. Prompts de reprodução

Cada prompt é independente: copie o bloco inteiro. Onde estiver entre [colchetes], troque pelo seu conteúdo.

### 12.1 Prompt mestre (cole primeiro em qualquer IA de texto ou código)

```
Você vai criar peças na identidade visual da PratFlix ("a advocacia na prática"), plataforma de ensino de advocacia prática do Líbero Filho (@liberofilho), para advogados recém-aprovados na OAB.

CONCEITO: mistura de plataforma de streaming (catálogo escuro, selo "PratFlix Original", barra de episódio "01 ━━ ── ──", caixa de comentário de rede social) com escritório de verdade à noite (corredor de vidro, luminárias pendentes, luz âmbar, concreto). Sério sem ser solene. Nunca use balança, martelo, estátua da Justiça, colunas, estante de códigos, azul-marinho institucional ou vermelho de streaming.

CORES (use só estas):
- Grafite #121212 (fundo, ~70% da área), com brilho radial quente #2A271F saindo de um canto
- Areia #E3D6B4 (destaque, até 10%: uma palavra do título, botão, rótulo, números)
- Areia escura #C9B88E (segunda cor do degradê areia, a 135°)
- Marfim #EDEAE3 (texto no escuro; nunca branco puro em bloco de texto)
- Cinza quente #8E8A82 (texto secundário)
- Papel #F4F1EA (fundo das versões claras) e Ouro #9A7B3A (destaque no claro)
- Superfícies: caixa #1E1E1D, cartão #1B1B1A, bordas 1px #34342F
- Só na caixa de comentário: "Publicar" em #4E8BFF

TIPOGRAFIA (Google Fonts):
- Títulos: Big Shoulders Display 900, SEMPRE CAIXA ALTA, entrelinha 0.86–0.90, espaçamento -0.005em, até ~18 caracteres por linha, 2 a 4 linhas. Destaque UMA palavra ou trecho em areia (ou numa caixa areia com texto grafite; ou em ouro no fundo claro).
- Texto: Manrope 500, entrelinha 1.45. Botões Manrope 800. Rótulos Manrope 700 em caixa alta com espaçamento 0.24–0.42em, precedidos de ✦, numa caixa com borda areia a 33% e raio 8px.

LOGO: "pratflix" minúsculo, Manrope 800, espaçamento -0.05em, seguido de ▸ menor (55%) e elevado; embaixo "A ADVOCACIA NA PRÁTICA" em Manrope 600, 24% do tamanho, espaçamento 0.42em, opacidade 75%. Selo: quadrado com cantos de 24% do lado, degradê areia, letra "p▸" grafite.

ELEMENTOS: granulado (ruído fractal SVG, opacidade 16%, overlay) em todo o fundo escuro; 2–3 anéis concêntricos finos (2px, areia a 13–27%) saindo do quadro; botão areia com texto grafite e raio 14px ("💬 Comente #X"); botão fantasma com borda #3A3A38 ("→ receba o link"); caixa de comentário em pílula #1E1E1D com avatar redondo em degradê areia, a #hashtag em areia com cursor e "Publicar" em azul; cartões numerados "01" em Big Shoulders areia. Ícones só: ✦ ▸ → ✓ ⧉ 💬 🔗.

FOTO: corredor de escritório à noite, escurecido (brilho 55%, saturação 80%, desfoque leve) com degradê até grafite total a partir de ~70% da altura; o texto fica na parte escura. Foto de pessoa: escala de cinza 55% + sépia 35% + brilho 78%.

GRADE (1080 px de largura): margens laterais 80–90px; topo com logo à esquerda e "@liberofilho" (Manrope 700, 24px) à direita a 80px do alto; em carrossel, pé com @ à esquerda e "arrasta →" à direita. Título 116–150px no feed, 178px no stories; texto 30–36px.

VOZ: direta, prática, frases curtas, sem juridiquês, sem promessa de resultado, sem números inventados. CTAs: "Comente #X → receba o link", "Comenta #X pra receber o link", "arrasta →".

Antes de entregar, confira: só cores da paleta; título em caixa alta com uma única palavra em destaque; granulado presente; margens de 80px ou mais; nada encostando na borda; texto legível sobre a foto.
```

### 12.2 Post de feed em HTML (ChatGPT, Claude, Gemini)

```
[Cole antes o prompt mestre 12.1]

Crie um post de feed do Instagram em HTML/CSS único (um arquivo), com exatamente 1080×1350 px, pronto para eu abrir no navegador e tirar print.

Layout: [escolha: HERÓI (foto do corredor escurecida, rótulo, título, texto, botão areia "💬 Comente #X" + botão fantasma "→ receba o link") | TIPOGRÁFICO (sem foto, brilho radial, título gigante de 150px com trechos em caixa areia, caixa de comentário embaixo) | CLARO (fundo papel #F4F1EA, anéis areia escura à direita, rótulo ouro, título grafite com trecho em ouro, traço preto de 110×6px, faixa preta arredondada no pé com "Comente" e a #hashtag em Big Shoulders areia)]

Conteúdo:
- Rótulo: [ex.: MATERIAL GRATUITO]
- Título (marque entre [[ ]] a palavra em destaque): [ex.: Sua primeira [[proposta]] de honorários]
- Texto de apoio (1 a 2 linhas): [...]
- Hashtag do CTA: [#PROPOSTA]
- Foto de fundo (se houver): [URL ou "use um degradê no lugar da foto"]

Carregue as fontes do Google Fonts, use posicionamento absoluto dentro de um contêiner de 1080×1350 com overflow hidden, inclua o granulado em SVG inline e não use nenhuma biblioteca.
```

### 12.3 Carrossel

```
[Cole antes o prompt mestre 12.1]

Crie um carrossel de [N, entre 5 e 8] slides de 1080×1350 px em um único HTML, com os slides um embaixo do outro (cada um num contêiner de 1080×1350).

Estrutura:
1. CAPA: foto do corredor escurecida, logo e @ no topo, rótulo ✦, título de até 4 linhas com uma palavra em areia, subtítulo de 1 linha e "arrasta →" em areia no canto inferior direito.
2 a [N-1]. CONTEÚDO: alterne entre (a) LISTA: título + 3 a 5 cartões numerados (#1B1B1A, borda 1px #2F2F2C, raio 20px, número "01" em Big Shoulders areia 52px, título Manrope 800 36px, descrição Manrope 500 29px); (b) PASSO: número vazado de 250px com contorno areia de 3px + título + explicação + caixa de prompt ("✦ PROMPT" / "copie e cole ⧉"); (c) versão papel da lista (fundo #F4F1EA, números em ouro).
   Topo de cada slide: logo pequeno à esquerda e a indicação do slide à direita em cinza. Pé: @liberofilho à esquerda e "arrasta →" à direita.
[N]. CTA: fundo tipográfico com brilho radial, título "Quer o material [[completo]]?", caixa de comentário com a hashtag e a frase "Comenta #X pra receber o link".

Tema: [...]
Pontos de cada slide: [...]
Hashtag: [#...]
```

### 12.4 Stories

```
[Cole antes o prompt mestre 12.1]

Crie um stories de 1080×1920 px em HTML. Foto do corredor escurecida ocupando os primeiros 1150 px e dissolvendo em grafite; logo e @liberofilho a 150 px do topo; bloco de texto começando em ~760 px: rótulo ✦, título de 178 px (até 3 linhas, uma palavra em areia), texto de 36 px e até três benefícios "✓ X · ✓ Y · ✓ Z". Botão areia centralizado a 250 px do pé (raio 22px, Manrope 800 38px, sombra 0 20px 50px rgba(0,0,0,.45)) com o texto "[🔗 Toque no link e entre no grupo]". Deixe livre a área de 250 px do pé para a figurinha de link.

Conteúdo: [rótulo, título, texto, benefícios, texto do botão]
```

### 12.5 Foto de grupo / avatar (símbolo)

```
[Cole antes o prompt mestre 12.1]

Crie um símbolo quadrado de 1080×1080 px em HTML para foto de grupo do WhatsApp. Fundo grafite com brilho radial #2A271F no centro (75% × 75% em 50% 42%) e granulado. Dois anéis centrais de 820 e 700 px (areia a 20% e 13%). No centro, empilhados: o selo (190 px, cantos de 46 px, degradê areia, "p▸" grafite em Manrope 800 150px), o título em Big Shoulders 132 px (2 linhas curtas, uma palavra em areia) e o logo completo embaixo. Tudo tem de caber num círculo (o WhatsApp corta em círculo).
Versão clara opcional: fundo branco-papel, anéis #C9B88E, selo grafite com "p" areia, título grafite com destaque em ouro [ou em outra cor: azul / verde / vinho].

Título: [ex.: Networking [[na advocacia]]]
```

### 12.6 Material em PDF A4

```
[Cole antes o prompt mestre 12.1]

Crie um material em PDF A4 retrato (HTML pronto para imprimir em PDF, com @page size A4 e margens de 20 mm no topo, 18 mm nas laterais e 22 mm embaixo).

CAPA (sem margem, fundo #151515): logo "pratflix ▸" marfim no canto superior esquerdo; dois anéis dourados (#B49A5B a 45%) no canto superior direito, parcialmente fora da página; o número do material gigante (330 pt, Big Shoulders, só contorno dourado) à direita; a 118 mm do topo, rótulo "MATERIAL [NN] · [TIPO]" com borda dourada; título em Big Shoulders 58 pt caixa alta, com a segunda linha em dourado; traço dourado de 18 × 1,4 mm; resumo em Manrope 12 pt; no pé, separado por linha fina, "Líbero Filho · Biblioteca de materiais da PratFlix" à esquerda e o link e a edição à direita.

MIOLO (fundo marfim #F7F4EB, texto #151515, Manrope 11,5 pt, entrelinha 1,58): cada parte abre com "PARTE 01" (Manrope 800 8,5 pt, espaçamento 0,3em, dourado escuro #8E7840), título em Big Shoulders 30 pt e um traço dourado de 16 × 1,4 mm. Tabelas com cabeçalho preto e texto marfim, linhas alternadas #FBF9F3 / #F3EEE1, bordas #CFC6B0. Quadros de destaque em areia #EFE8D6 com borda esquerda dourada; bloco "atenção" com borda preta; bloco "prática" em preto com título dourado; exemplo certo em verde claro #EAF0E2 com borda #5E7A3E; exemplo ruim em #F6E9E4 com borda #A5523A. Checklist com quadradinhos de 4 mm. Rodapé em todas as páginas: "pratflix ▸ · [título curto]" à esquerda e o número da página à direita, Helvetica 7,5 pt, #7D7158.

Tema: [...]
Partes: [...]
```

### 12.7 Slide de aula 16:9 / fundo de live

```
[Cole antes o prompt mestre 12.1]

Crie [um fundo de live | slides de aula] de 1920×1080 px em HTML.
- Fundo de live: grafite com brilho radial central, granulado, anéis no canto inferior esquerdo (760 e 560 px) e no superior direito (680 px); no alto à esquerda, o selo de 46 px e "A ADVOCACIA NA PRÁTICA" (Manrope 700 18px, espaçamento .42em, areia); no pé, logo à esquerda e @liberofilho à direita. O CENTRO FICA VAZIO (vai ter slide e câmera por cima). Variantes: papel (fundo #F4F1EA, selo grafite, texto grafite) e faixa (barra vertical de 26 px em degradê areia na borda esquerda e "PRATFLIX" vazado gigante no canto inferior direito).
- Slide de aula: mesma base; título em Big Shoulders 110–140 px alinhado à esquerda com margem de 120 px, rótulo ✦ acima, até 4 tópicos em cartões numerados; uma ideia por slide.

Conteúdo: [...]
```

### 12.8 Gerador de imagem: fotos de fundo (Midjourney, GPT-image, Higgsfield, Firefly)

Gere só a foto. Título, logo e botões entram depois, no HTML ou no Canva (gerador de imagem erra texto).

```
Photograph of an empty modern law office corridor at night, glass partition walls with thin black steel frames on both sides, black industrial pendant lamps with warm amber light, raw concrete wall at the end, polished floor reflecting the lights, one-point perspective, camera at eye level, moody low-key lighting, warm muted earthy tones, charcoal and sand palette, subtle film grain, shallow depth of field, editorial architectural photography, no people, no text, no logos --ar 4:5
```

Variações (troque a cena e mantenha o estilo):
```
Top-down photograph of a dark wooden desk at night with an open laptop, a printed contract with handwritten notes, a fountain pen and a smartphone showing a chat, warm desk lamp light from the left, charcoal and sand palette, muted earthy tones, subtle film grain, editorial photography, no readable text, no logos, no gavel, no scales of justice --ar 4:5
```
```
Photograph of a young lawyer seen from behind, walking down a dimly lit courthouse corridor holding a folder, warm amber practical lights, charcoal shadows, sand-colored highlights, cinematic low-key lighting, subtle film grain, muted colors, no text, no logos --ar 9:16
```

### 12.9 Tratamento de foto do autor (editor de imagem com IA)

```
Edit this portrait to match a dark, warm editorial look: partially desaturate (about 55% grayscale), add a light sepia warmth (about 35%), lower brightness to about 78%, raise contrast slightly (105%), keep natural skin texture, no beauty filter, no background change. Then fade the bottom half of the image smoothly into solid #121212 so text can be placed over it.
```

### 12.10 Canva (passo a passo para montar à mão)

```
Monte no Canva uma peça [1080×1350] na identidade PratFlix:
1. Fundo: retângulo #121212. Por cima, um círculo desfocado #2A271F no canto superior direito (transparência 100%, desfoque alto). Por cima de tudo, uma textura de granulado/ruído com transparência 15% (efeito "Sobrepor", se houver).
2. Se usar foto: coloque a foto do corredor, ajuste brilho -45, saturação -20, desfoque 5; por cima, um degradê de #121212 transparente (topo) a #121212 sólido (a partir de 70% da altura).
3. Topo: "pratflix▸" em Manrope ExtraBold 50, espaçamento -50; embaixo "A ADVOCACIA NA PRÁTICA" em Manrope SemiBold 12, espaçamento 420, transparência 75%. À direita, "@liberofilho" em Manrope Bold 24. Margem de 90 px.
4. Rótulo: "✦ [TEXTO]" em Manrope Bold 17, espaçamento 240, cor #E3D6B4, numa caixa sem preenchimento com borda #E3D6B4 a 35% e cantos de 8.
5. Título: Big Shoulders Display Black (ou Oswald Bold), CAIXA ALTA, 120–150, entrelinha 0,86, cor #EDEAE3; uma palavra em #E3D6B4.
6. Texto: Manrope Medium 30, entrelinha 1,45, #EDEAE3 a 80%.
7. Botão: retângulo #E3D6B4 com cantos de 14 e texto Manrope ExtraBold 30 #111 "💬 Comente #X".
8. Anéis: dois círculos sem preenchimento, borda 2 px #E3D6B4 a 20%, parcialmente fora da página.
Salve as cores #121212, #E3D6B4, #C9B88E, #9A7B3A, #EDEAE3, #8E8A82 e #F4F1EA no Kit de Marca.
```

### 12.11 Títulos e textos na voz da PratFlix

```
Escreva [N] opções de título para um post da PratFlix sobre [tema], para advogados recém-aprovados na OAB.
Regras: caixa alta; 2 a 4 linhas de até 18 caracteres cada; concreto e prático (fale de primeiro cliente, primeira audiência, primeiro protocolo, primeira proposta); indique entre [[ ]] a única palavra que vai em destaque; sem promessa de resultado, sem números inventados, sem juridiquês, sem emoji e sem exclamação. Para cada título, dê um texto de apoio de até 2 linhas e uma hashtag de CTA curta (#PALAVRA) para "Comente #X → receba o link".
```

### 12.12 Revisão de uma peça pronta

```
[Cole antes o prompt mestre 12.1]

Revise a peça anexada contra a identidade PratFlix e responda numa tabela (item | ok ou problema | como corrigir):
1. Só cores da paleta? Areia em até 10% da área?
2. Título em Big Shoulders (ou substituta declarada), caixa alta, entrelinha apertada, uma única palavra em destaque?
3. Texto em Manrope, marfim (não branco puro) no escuro?
4. Granulado e brilho quente presentes no fundo escuro?
5. Logo correto (minúsculo, ▸, assinatura espaçada) e @liberofilho no topo?
6. Margens de 80 px ou mais; nada encostando na borda; área segura do stories respeitada?
7. Texto legível sobre a foto (está na parte escura)?
8. Algum clichê proibido (balança, martelo, estátua, estante, azul institucional, vermelho)?
9. Texto: sem promessa de resultado, sem número inventado, sem juridiquês? CTA no padrão?
Termine com as três correções mais importantes, em ordem.
```

---

## 13. Checklist de conferência

- [ ] Fundo grafite `#121212` com granulado e brilho quente (ou papel `#F4F1EA` na versão clara)
- [ ] Título em Big Shoulders Display 900, caixa alta, entrelinha 0,86–0,90
- [ ] Uma única palavra ou trecho em destaque (areia no escuro, ouro no claro)
- [ ] Texto em Manrope, marfim `#EDEAE3`, apoio a 75–85%
- [ ] Logo "pratflix ▸" + assinatura espaçada no topo e @liberofilho do outro lado
- [ ] Margens de 80–90 px; nada encostando na borda
- [ ] Areia em até 10% da área
- [ ] Foto escura e quente, com o texto na parte escura
- [ ] CTA no padrão ("Comente #X → receba o link"), caixa de comentário quando for chamada
- [ ] Nenhum clichê jurídico, nenhum vermelho, nenhum azul institucional
- [ ] Texto sem promessa de resultado e sem números inventados
