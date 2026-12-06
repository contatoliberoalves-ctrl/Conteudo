# Fábrica de sites · alunos da PratFlix

Bônus da PratFlix: cada aluno (advogado, muitas vezes recém-inscrito na OAB) recebe um site profissional. Meta: parecer feito por um estúdio sob medida, nunca por template ou por IA, e nenhum site igual ao outro. A skill `fabrica-de-sites` conduz o processo; este arquivo guarda as regras. A cada site entregue, acrescente em "Lições" o que foi corrigido à mão.

Base: playbook "Sites e landing pages com Claude Code" (pesquisa no X, dez/2026) + `regras-oab.md` (Provimento 205/2021) + pesquisa de sites de advocacia 2026 + o que já fizemos no `site/` do Líbero e nos prompts de site do Pastor Renato.

## Pastas
```
sites-alunos/
├── README.md              ← este manual
├── regras-oab.md          ← o que pode e não pode no site de advogado (bloqueia entrega)
├── _template-briefing.md
├── registro.json          ← direção visual de cada site entregue (evita repetição)
├── _referencias/          ← seções que ficaram boas, para servir de exemplo
├── ferramentas/prints.mjs ← prints 375/1440 + checagem automática
└── clientes/<slug>/
    ├── briefing.md
    ├── pesquisa/analise.md
    ├── copy.md
    ├── direcao.md         ← direção escolhida e o "sorteio" (hero, nav, rodapé…)
    ├── opcoes/            ← a.html, b.html, c.html (só a dobra + 2 seções)
    ├── site/              ← build final (estático, vai para a hospedagem)
    └── revisao/           ← prints e relatórios (fora do git)
```
O repositório é público: fotos dos alunos nunca vão para o git (`.gitignore` já cuida de `fotos/` e `revisao/`). Originais ficam no Drive; o build copia para `site/fotos/` localmente.

## Processo (6 etapas, sempre nesta ordem)
1. **Briefing.** Compara com `_template-briefing.md`, pergunta o que falta. OAB/UF + número, área principal, cidade, WhatsApp e foto real são indispensáveis.
2. **Pesquisa.** 3 a 5 advogados da mesma área e cidade + o Instagram do aluno (tom real dele). Anote promessa, seções, CTA, visual; depois (1) o que todos fazem, (2) o que ninguém faz. Também: o que os concorrentes fazem que **viola a OAB** (não copiar).
3. **Copy.** Texto antes de layout, bloco a bloco, passado por `regras-oab.md`. PARA e pede aprovação.
4. **Opções.** 3 direções visuais realmente diferentes (catálogo abaixo), só a dobra e 2 seções de cada, com a copy aprovada. Prints lado a lado. PARA e pede a escolha.
5. **Build.** A direção escolhida, com a skill `design-taste-frontend` (taste-skill) e o design system de `ui-ux-pro-max`, seguindo as regras abaixo.
6. **Revisão.** Subagente `revisor-de-sites` (não viu o site nascer). Corrige grave e médio, chama de novo, até uma rodada sem grave. Só então entrega.

Atalho: aluno com pressa e briefing completo pode pular a etapa 4 escolhendo a direção pelo catálogo, mas a 6 nunca é pulada.

## Estrutura do site
- **Uma página** para quem tem 1 ou 2 áreas; **várias páginas** (Início, uma por área, Sobre, Conteúdo, Contato) a partir de 2 áreas fortes. A página por área é o que aparece em "advogado de X em [cidade]".
- **Início:** (1) nome, OAB, área, cidade, foto real e o CTA; (2) áreas/serviços concretos, com link; (3) como funciona o atendimento (presencial/online, o que levar), 3 a 4 passos; (4) sobre, curto; (5) perguntas frequentes (as do WhatsApp dele); (6) contato, mapa, horário.
- **Página de área:** que problema resolve, para quem, documentos comuns, perguntas da área, CTA.
- **Sobre:** formação, inscrição, cidade, por que escolheu a área, retrato grande.
- **CTA principal: WhatsApp** (`https://wa.me/55DDDNUMERO?text=` com mensagem neutra, ex.: "Olá, vim pelo site e gostaria de falar sobre [área]"). Secundário: formulário de 3 campos ou agenda online. Mesmo CTA na dobra, no meio e no fim; botão flutuante no celular que não cubra foco nem texto.
- Sem: depoimentos, números de casos/clientes, preço, "consulta grátis", "especialista" sem título, urgência. Ver `regras-oab.md`.

## Catálogo de direções visuais
Toda direção tem: no máximo 2 famílias de fonte, uma cor de acento, fotos reais do aluno. As paletas são ponto de partida; ajuste ao aluno (logo existente, cidade, área).

| # | Direção | Combina com | Paleta | Fontes (título + texto) |
|---|---|---|---|---|
| 1 | Editorial de revista | família, sucessões, cível | papel `#F4F1EA`, tinta `#1B1B1B`, terracota `#B4532A` | Newsreader + Public Sans |
| 2 | Suíço tipográfico | empresarial, tributário, digital | branco, `#111111`, vermelho sinal `#D7261E` | Schibsted Grotesk (só ela) |
| 3 | Papel e tinta (documento, protocolo) | imobiliário, contratos, notarial | creme `#EFE9DD`, grafite `#2A2A2A`, azul carimbo `#2747A6` | Libre Caslon Text + Hanken Grotesk |
| 4 | Sóbrio clássico renovado | criminal, tribunal do júri | pedra `#E6E4DF`, verde-garrafa `#1F3D33`, latão `#9C7A3C` só em fios | Spectral + Instrument Sans |
| 5 | Regional / sol do sertão | previdenciário, rural, trabalhista no interior | areia `#EADBC4`, barro `#8A3B1F`, céu `#3E6D8E` | Bricolage Grotesque + Atkinson Hyperlegible Next |
| 6 | Clínica serena | família, ECA, saúde, previdenciário | off-white `#F7F6F2`, sálvia `#6F8A73`, ameixa `#5B3045` | Literata + Figtree |
| 7 | Noturno sóbrio | criminal, digital, empresarial jovem | carvão `#16181B`, osso `#E9E4DA`, âmbar `#E0A040` | Gloock + Geist |
| 8 | Brutalista gentil | consumidor, digital, público jovem | `#FAFAF7`, `#0E0E0E`, marca-texto `#F2E33D` | Archivo (larguras condensadas) + IBM Plex Sans |

Novas direções são bem-vindas: entram aqui depois de usadas.

### Sorteio contra repetição
Além da direção, cada site "sorteia" e anota em `direcao.md` e `registro.json`:
- **Hero:** retrato à esquerda com texto à direita · foto sangrando a tela com texto em área calma (nunca sobre o rosto) · só tipografia com o nome gigante · retrato recortado sobre bloco de cor · faixa editorial com foto em coluna estreita.
- **Navegação:** barra simples · nome centralizado · menu em gaveta · lateral fixa (desktop).
- **Áreas:** lista editorial numerada só se houver ordem real · linhas com fio · blocos assimétricos · índice com âncoras · acordeão.
- **Rodapé:** colunas · declaração (frase grande + contato) · cartão de visita (endereço set grande, mapa).
- **Botão:** sólido retangular · sublinhado com seta · bloco cheio de largura · contorno (nunca pílula + bege).
- **Tom:** próximo (você, frases curtas) · técnico-sóbrio · acolhedor.

Regras: a direção não pode repetir a de nenhum dos **3 últimos** sites do `registro.json`; o **par de fontes** não repete nenhum site já entregue da mesma cidade; o **hero** não repete os 2 últimos. Use a taste-skill no build: ela tem o próprio sorteio (`start.mjs`) e um histórico, então rode-a sempre a partir de `sites-alunos/`.

## Anti cara de IA
Proibido (lista da Impeccable, da taste-skill e da pesquisa, aplicada a advocacia):
- **Clichês jurídicos:** balança, martelo, colunas gregas, Têmis, estante de livros, aperto de mão, terno apontando para notebook, azul-marinho + dourado genérico, Trajan/Cinzel, slider no topo, "Excelência, ética e compromisso", "Soluções jurídicas personalizadas".
- **Tipografia:** Inter, Roboto, Arial, fonte do sistema, Impact ou Arial Black no título; rótulo pequeno em caixa alta acima de todo título (eyebrow); palavra em serifa itálica destacada no meio do título; monoespaçada de enfeite; títulos vagos ("Transforme sua…", "Seu direito, nossa missão").
- **Cor:** texto em degradê, degradê roxo/azul/violeta, preto puro `#000`, halo/brilho, a combinação bege + serifa fina + botão pílula, avatar de iniciais em degradê, mais de um acento.
- **Layout:** fileira de 3 cards iguais (ícone + título + texto) como estrutura da página; quadradinho arredondado com ícone em cima de cada título; cards dentro de cards; borda colorida num lado só; números grandes com rótulo ("+500 clientes", também proibido pela OAB); seções 01/02/03 sem motivo; borda fina + sombra difusa; raios de canto diferentes; vidro/blur; toda seção com o mesmo ritmo e mesmo peso.
- **Ícones:** emoji ou glifo Unicode como ícone; pacote de ícones genéricos em toda seção.
- **Movimento:** tudo surgindo com fade ao rolar, a mesma animação em todas as seções, parallax em texto, hover com pulinho, mola com overshoot, ponto pulsante, carrossel, modal sem motivo, cursor customizado.
- **Texto:** "eleve", "transforme", "potencialize", "soluções completas", "atendimento humanizado e personalizado", travessão de enfeite, nomes inventados, dados inventados.

Faça:
- Uma ideia por seção, uma seção por tela, 60 a 80 palavras por tela, linhas de 65 a 75 caracteres.
- Frases concretas, com a cidade e o problema real ("Benefício negado pelo INSS em Juazeiro? Veja o que dá para fazer").
- Fotos reais do aluno (nunca texto sobre o rosto) e da cidade/escritório; banco de imagem só como provisório marcado.
- Um único momento de movimento bem pensado (a entrada do hero); o resto parado e com hover discreto.
- Ritmo variado: alternar seções largas e estreitas, claras e escuras, com e sem foto. Mais espaço acima dos títulos que abaixo.
- Um detalhe de assinatura por site (fio, carimbo, número da OAB como elemento gráfico, mapa desenhado da cidade, tipografia do nome), tirado do briefing, não de enfeite.

## Técnica
- **HTML/CSS estático**, JS mínimo, mobile first. Variáveis CSS em `:root` (cores, fontes, espaços, raio). Um arquivo `site/index.html` + páginas + `site/assets/`.
- **Fontes** hospedadas no site (woff2, subset latin + latin-ext), `font-display: swap`, `preload` só a do título, fallback com `size-adjust`. Máximo 2 famílias, 3–4 arquivos.
- **Imagens** AVIF/WebP em `<picture>` com `srcset`, `width`/`height`; hero com `fetchpriority="high"` e sem lazy; resto `loading="lazy"`.
- **Metas:** CWV no p75: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1; Lighthouse ≥ 90 em performance e acessibilidade.
- **SEO local:** `<title>` "Advogada previdenciária em Petrolina/PE | Nome" (≤ 60 caracteres); description 140–160 com área e cidade; 1 `h1` por página; URLs `/previdenciario-petrolina`; páginas de cidade só com texto local real (fórum, vara, agência do INSS), nunca cópia trocando o nome. NAP (nome, endereço, telefone) idêntico no site, Google Business Profile, Instagram e diretórios.
- **JSON-LD:** `LegalService` (escritório) + `Person` (advogado, com OAB no `jobTitle`, ligado por `worksFor`), `BreadcrumbList` nas internas; `FAQPage` organiza, mas não gera mais estrela no Google. Não use `Attorney` (obsoleto).
- **Compartilhamento:** og:title, og:description, og:image 1200×630 (gere no estilo do site), favicon, `lang="pt-BR"`.
- **Acessibilidade (WCAG 2.2 AA):** contraste 4,5:1 (3:1 texto grande e foco), `:focus-visible` com a cor da paleta e não coberto pelo cabeçalho fixo/botão do WhatsApp/banner de cookies, alvos ≥ 24 px (ideal 44), labels visíveis, `alt` descritivo na foto do aluno e vazio nas decorativas, `aria-label` no botão do WhatsApp, `prefers-reduced-motion`.
- **LGPD:** página de política de privacidade; pixel e analytics só após consentimento (recusar do mesmo tamanho que aceitar); formulário só com nome, contato e assunto.
- **Hospedagem:** Cloudflare Pages (gratuito, uso comercial ok, SSL e domínio próprio). Netlify free (créditos) serve para site pequeno. Não usar Vercel Hobby (proíbe uso comercial) nem GitHub Pages para cliente.
- **Domínio:** `.adv.br` é só para pessoa física (CPF); sociedade usa `.com.br`. **O aluno registra no próprio CPF** no Registro.br (~R$ 40/ano) e aponta o DNS; nunca registrar em nosso nome. Confirmar regras no registro.br no primeiro caso.
- **Prévia para o aluno:** publicar `site/` como Artifact privado (prévia), e a versão final na hospedagem dele.

## Checklist de entrega (o revisor confere)
**OAB**
- [ ] Nome + OAB/UF nº no rodapé de todas as páginas e no "sobre"
- [ ] Nada de preço, gratuidade, resultado, cliente, depoimento, "especialista" sem título, superlativo, urgência
- [ ] Nenhum símbolo oficial da OAB; nenhum clichê de captação nos CTAs
**Conversão**
- [ ] Só com a primeira tela: quem é, o que resolve, para quem, onde e como chamar
- [ ] CTA (WhatsApp) na dobra, no meio e no fim; link testado e com mensagem
- [ ] As dúvidas do briefing respondidas no FAQ
**Design**
- [ ] Passa na lista "Anti cara de IA"; não repete direção/fontes/hero do `registro.json`
- [ ] No máximo 2 fontes e 1 acento; prints em 375 e 1440 revisados
- [ ] Nenhum texto cortado, sobreposto, com contraste ruim ou sobre o rosto
**Técnica**
- [ ] `prints.mjs` sem achados graves; Lighthouse ≥ 90 (performance e acessibilidade)
- [ ] title, description, og:image, favicon, JSON-LD, sitemap.xml, robots.txt
- [ ] Política de privacidade e consentimento antes de qualquer pixel
- [ ] HTTPS e domínio do aluno apontado

## Lições
(A cada site entregue, uma linha: o que foi corrigido à mão e vira regra.)
- 06/12/2026 (Elcimária): 1ª rodada saiu "blog antigo" (estática, sem foto). 2ª rodada (movimento + fotos de banco) ainda saiu "cara de IA". Regras daqui pra frente: **não fazer vídeo** de apresentação (mostrar pela prévia publicada); **nada de foto de banco genérica** (arcos, névoa, livro, pessoa de costas): só fotos reais do aluno, do escritório e da cidade dele; não começar a desenhar sem as referências de sites que o usuário aprova e sem as fotos do aluno; fugir dos clichês de site de IA de 2025–26 (nome gigante no topo, texto que acende palavra por palavra, "Vamos conversar?", seda/gradiente animado, cartões que se empilham).
- 06/12/2026, Elcimária, rodada 3: o padrão do usuário ficou definido (ver `_referencias/README.md`, "Escolhas do usuário"): retrato profissional grande como peça central, dourado/rosé, serifa fina, movimento vivo (foto que cresce na rolagem, faixa que reage à rolagem, cartões em carrossel arrastável, texto que sai do desfoque, botão flutuante de vidro). Sem foto do aluno, usar provisoriamente o ensaio do Líbero (Drive, "Fotos Ensaio Cadu") para mostrar o desenho. Movimento compartilhado em `clientes/elcimaria-brito/opcoes/vivo.js`.
- Cormorant (todas as variantes) desenha o circunflexo solto e alto ("você", "audiência"): em português, prefira Newsreader, EB Garamond, Playfair ou Bodoni Moda.
- `<figure>` tem margem padrão de 40px nas laterais: zere (`figure{margin:0}`) antes de posicionar fotos.
- 06/12/2026, Elcimária, rodada 4: "ainda com cara de IA, partes quebradas, site pequeno". Quebrados: cabeçalho com mix-blend passando por cima do conteúdo (use fundo sólido ao rolar), texto com desfoque palavra a palavra que fica borrado se a rolagem para no meio (use linhas que sobem e terminam nítidas), nome gigante saindo da tela, botão flutuante cobrindo texto no celular (só o ícone no celular, some no contato). Vícios de IA cortados: rótulos em caixa-alta espaçada, brilho que segue o mouse nos cartões, cartões todos iguais, setas redondas, losangos, ponto final dourado. Site curto demais: o completo tem topo, faixa, citação, "Em que situação você está?" (lista que abre com o que fazer em cada caso), como funciona em etapas, sobre com ficha, dúvidas, contato e rodapé. Conteúdo útil de verdade é o que mais tira a cara de IA.
- 06/12/2026, Elcimária, rodada 5: "a fonte não gostei, tire o que tem cara de IA, mais dinâmico". Newsreader + Jost leu como template; trocamos por Libre Caslon Display + Hanken Grotesk (acentos firmes em português). Paleta com quase-preto + dourado é clichê: usar as cores da marca do aluno em campos chapados (aqui rosé queimado, papel rosado e vinho; dourado só em fios). Cortados: palavra colorida em itálico no título, linha-rótulo acima do H1, etapas em círculos numerados com linha vertical, botão com brilho dourado varrendo, barras "/" na faixa. Movimento que funcionou: cortina com o monograma se desenhando (com trava de segurança de 3 s), etapas que correm de lado com a seção presa (só desktop; no celular viram pilha), cartão com o primeiro passo seguindo o mouse na lista de situações, faixa que inclina com a velocidade, fotos que abrem como cortina, letras do título final em onda, abrir e fechar com altura animada. Na rolagem lateral, guarde o tween numa variável para o `containerAnimation` (pegar `ScrollTrigger.getAll().at(-1)` aponta para o gatilho errado e os números somem).
- 06/12/2026, Elcimária, rodada 6: "não tô curtindo, escolhe 3 dos sites que mandei e reproduz com as cores dela". Quando o desenho próprio não agrada, partir direto do layout de referências que o usuário já aprovou (aqui B07 Brenda Prinsk, B08 Pedro Bertogna e B16 Elisa Beylouni, do Behance) e só trocar cores, fotos e texto. Retrato recortado (sem fundo) sai bem com `rembg` (modelo `u2net_human_seg`), salvo em `site/fotos/recorte-*.webp` (fora do git). Formulário em site estático: monta a mensagem e abre o WhatsApp, sem guardar nada. Trocas obrigatórias da OAB nas cópias: "consulta gratuita" → "primeiro contato"; "especialista" → "atuação exclusiva"; notas do Google e depoimentos saem.
- 06/12/2026, Elcimária, versão Elisa (B16) escolhida, rodada 2: o que converte é conteúdo prático. Dúvidas viraram "O que está acontecendo com você?": 6 problemas reais em cartões que abrem com primeiros passos, "como eu ajudo" e botão que já manda a situação no WhatsApp. Quiz de entrada (3 perguntas: situação, quando, para quem) mostra o primeiro passo, avisa quando o prazo é curto e monta a mensagem; aparece uma vez por sessão e tem "Só quero conhecer o site". Áreas viraram abas (quando se aplica + o que eu faço + botão). Cortados por cara de IA: bolas de luz atrás do retrato (trocadas por luz de estúdio difusa), nome em itálico branco sobre a foto, laço dourado, etiquetas-pílula acima dos títulos, faixa corrida repetindo o nome (agora lista as situações). Serifa estreita só em tamanho grande; texto corrido em 17px. Ícone do WhatsApp em SVG precisa de `fill-rule="evenodd"`, senão o telefone some e vira um borrão.
- 06/12/2026, Elcimária: o "EB" em itálico solto com barrinha ficou feio. Cliente sem logo ganha um símbolo próprio desenhado em SVG (aqui o E espelhado e o B dividindo a mesma haste, em `clientes/elcimaria-brito/marca/`), usado no menu, no quiz, no rodapé e no ícone da aba. "Como funciona" ficou didático com um celular ao lado que muda conforme a etapa (mensagem, consulta marcada, videochamada, atualização), marcado como "exemplo ilustrativo", mais a lista "para a consulta, tenha em mãos". Rodapé completo: assinatura grande, frase, 4 colunas (navegação, atendimento, contato, inscrição), aviso da OAB e "voltar ao topo". O botão flutuante some quando cobre outro botão.
