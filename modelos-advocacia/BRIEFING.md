# Modelos de site para advocacia — regras comuns

20 modelos de site de uma página (landing de escritório/advogado), cada um num arquivo próprio em `modelos/NN-slug.html`, autossuficiente (CSS e JS inline). São modelos para o dono replicar em projetos reais de advocacia: nomes de escritório, OAB e contatos são fictícios e fáceis de trocar.

## Técnica (obrigatório)
- Um HTML completo por modelo: `<!DOCTYPE html>`, `<html lang="pt-BR">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<title>`.
- Só pode carregar de fora: Google Fonts (`fonts.googleapis.com`) e, se realmente precisar, uma biblioteca de `cdnjs.cloudflare.com` com versão fixa (ex.: gsap 3.12.5). Prefira CSS + IntersectionObserver + JS puro. Nada de imagem remota: imagens só `../fotos/<nome>.webp`, SVG inline, CSS ou canvas.
- Sem `alert/confirm/prompt`, sem `window.open`. Formulário: `preventDefault()` e mensagem na própria página ("Modelo: aqui entra o envio"). Links de âncora internos (`#secao`) apenas; contatos como texto.
- Visual único (não segue tema claro/escuro do leitor): defina fundo, cores e `color-scheme` explicitamente. Tokens no `:root` no topo do `<style>`, com nomes em português (`--fundo`, `--papel`, `--tinta`, `--acento`…), e um comentário de uma linha com a ideia do layout.
- Responsivo de 360px a 1600px; nada de rolagem horizontal no corpo (exceto o modelo que é de rolagem horizontal, que vira vertical no celular). `img{max-width:100%}`. Foco de teclado visível.
- Motion: é o ponto do pedido (sites animados). Cada modelo tem UMA assinatura de movimento forte (descrita abaixo) + reveals discretos. Regras: o conteúdo é visível sem JS (estado escondido só entra com `html.js`, classe posta por script no `<head>`); o que está na primeira dobra anima ao carregar; reveals por IntersectionObserver com failsafe (`setTimeout` de 2,5s que mostra tudo); tudo dentro de `@media (prefers-reduced-motion: no-preference)`; anime só `transform`/`opacity`/`clip-path`. Curva da casa: `cubic-bezier(.2,.8,.2,1)`, atraso escalonado.
- Código limpo e legível (não minificar), 350–650 linhas por modelo. Fechar todas as tags. Comentários curtos por seção para facilitar a troca de conteúdo.

## Fotos (pasta `../fotos/`, retrato 2:3, 1100×1650, do mesmo advogado: homem jovem, óculos, terno azul)
- `sorriso.webp` — braços cruzados, sorrindo, rua ao fundo desfocada (rosto ~28% do topo, centro).
- `serio.webp` — braços cruzados, sério, rua com piso xadrez (rosto ~30%).
- `tijolo.webp` — abotoando o paletó, sorrindo, parede de tijolos (rosto ~22%).
- `notebook.webp` — sentado à mesa com notebook, sorrindo, janela com árvores (rosto ~33%).
- `livro.webp` — em pé segurando um livro roxo, fundo amarelo/roxo (rosto ~25%).
- `quadro.webp` — de perfil escrevendo num quadro branco; pessoa à direita, muito branco à esquerda (rosto ~38% do topo, 78% da largura).
- `microfone.webp` — de perfil com microfone, sala de reunião, fundo lilás (rosto ~36%, 55% da largura).
- `estudio.webp` — sentado falando, mãos no queixo, fundo roxo/azul de estúdio (rosto ~45%).
- Recortes com fundo transparente (PNG-like em webp, encostar na base do bloco): `rec-sorriso.webp` (914×1481), `rec-serio.webp` (802×1336), `rec-tijolo.webp` (913×1496). Cortados na cintura: sempre ancorados embaixo, com a base escondida pela borda do bloco.
- Regras: nunca texto por cima do rosto; sem filtro colorido sobre a pele (P&B com `grayscale` pode); use `object-fit:cover` + `object-position` certo para o rosto aparecer; `alt` descritivo; `loading="lazy"` fora da 1ª dobra. Cada modelo usa 2 a 4 fotos. As fotos de fundo roxo (`estudio`, `microfone`, `livro`) só onde a paleta aguenta ou em P&B.

## Conteúdo
- Português do Brasil, texto real (nada de lorem ipsum), frases curtas e diretas, sem travessão e sem "não é X, é Y". Sem emojis.
- Publicidade da advocacia (Provimento 205/2021 da OAB): tom sóbrio e informativo. Proibido: promessa de resultado, "o melhor", "garantido", "causa ganha", percentuais de êxito, preços/descontos, depoimentos com elogio de cliente, captação agressiva. Pode: áreas de atuação, como funciona o atendimento, perguntas frequentes informativas, artigos, equipe, endereço, "agende uma conversa".
- Dados fictícios e plausíveis: OAB/PE 00.000, telefone (87) 0000-0000, e-mail contato@exemplo.adv.br, cidade Petrolina/PE (ou a indicada). Números do tipo "12 anos de atuação" são exemplos: marque no rodapé "Modelo de demonstração. Dados fictícios."
- Seções mínimas: topo/nav, hero, áreas de atuação, sobre o advogado/escritório (com foto), como funciona o atendimento (passos), perguntas frequentes OU artigos, contato (formulário simples + endereço), rodapé com OAB. Adapte a ordem e a forma ao conceito do modelo. Um momento interativo real por modelo (abas, acordeão, seletor de área que troca um painel, linha do tempo que acende, etc.).

## Qualidade de design
- Trabalhe como diretor de arte: cada modelo tem personalidade própria e executa bem a direção dada. Hierarquia tipográfica clara, escala de tipos, `text-wrap:balance` nos títulos, texto corrido ~65 caracteres, espaçamento por `gap`.
- Evite os vícios genéricos: tudo centralizado, o mesmo cartão arredondado em todo lugar, emoji como ícone, Inter/Space Grotesk por padrão, degradê roxo-azul. Ícones: SVG inline simples de traço, ou nenhum.
- Siga à risca paleta, fontes e assinatura de cada modelo abaixo: a graça do conjunto é a diferença entre eles.

## Entrega de cada agente
Escreva só os seus arquivos em `modelos/`. Depois de escrever, valide cada um com: `cd /home/user/Conteudo/modelos-advocacia && node tools/checar.mjs modelos/NN-slug.html` (abre no Chromium a 1440 e 390 px, acusa erro de console, rolagem horizontal e gera `prints/NN-slug-desk.png` e `-mob.png`). Olhe o print de desktop de cada modelo UMA vez (Read no PNG) e corrija o que estiver visivelmente quebrado. Não rode em laço. No fim, responda com uma linha por modelo (arquivo, fontes, 1 frase do que tem) e qualquer problema que ficou.
