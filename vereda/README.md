# Vereda (nome provisório)

Bíblia de estudo no navegador: cinco versões em português, palavras ligadas ao hebraico e ao grego, notas, grifos, esboços e um mapa 3D dos lugares do texto. Fundo branco, com modo escuro.

Site estático, sem compilação. Para abrir: `cd vereda && python3 -m http.server 8123`. Para hospedar, basta copiar a pasta (sem `scripts/` e `conteudo/`) para qualquer hospedagem com HTTPS; ali o `sw.js` guarda o que já foi aberto para ler sem internet.

## Pastas
- `js/`: `app.js` (rotas, busca, tema, fontes, menu Mais do celular), `passeio.js` (boas-vindas na primeira entrada e passeio guiado), `devocional.js` (mensagem do dia, anotação, comentários), `inicio.js` (início, página de cada livro, trilhas), `epocas.js` (as nove épocas, fotos de lugar e o painel de fotos), `ir.js` ("Ir para"), `leitor.js`, `mapa.js`, `historia.js`, `palavra.js` + `vocab.js` (dicionário e coleções), `estudos.js` (visão geral, esboços em lista e quadro, anotações, editor), `voz.js` (leitura em voz alta), `guia.js` (estudo guiado), `planos.js` (planos de leitura), `memoria.js` (memorização com revisão espaçada), `conta.js` (cadastro, login, perfil, avisos), `admin.js` (administração), `arte.js` (gravuras), `cena.js`/`obras.js`/`obras2.js`/`obras3.js` (3D, 15 construções), `pecas.js`, `estado.js` (dados do usuário). `caminho.js` (panorama ilustrado da versão anterior) não é mais usado.
- **No ar**: https://vereda.liberofilho.com, na Netlify (o CNAME fica no DNS da HostGator; projeto `vereda-biblia-77ek`, id `bcd1704d-9b5b-4924-b37b-83703fadabf4`). Para atualizar: `python3 scripts/netlify.py /pasta/nova`, peça `deploy-site` ao conector da Netlify com esse id e rode, dentro da pasta, o comando que ele devolver.
- `scripts/hospedagem.py`: monta o .zip para hospedagem com cPanel (HostGator), já com o `.htaccess`.
- `supabase/001_contas.sql`: tabelas, regras de acesso e funções das contas. `002_devocional.sql`: mensagens escritas pela administração e comentários com aprovação. `003_painel.sql`: aluno em várias turmas, prazo de acesso, funções na equipe (administração, conteúdo, acompanhamento), capas enviadas (pasta `vereda-capas`), avisos com imagem e encontro, novos ajustes.
- `css/app.css`: tudo num arquivo só (base e leitor; mapa, história, palavras e estudos; o aplicativo no fim, que manda no visual).
- `dados/`: texto, original, léxico, referências, lugares e relevo são gerados. **Escritos à mão:** `livros.json`, `notas.json`, `jornadas.json`, `destaques.json`, `trilhas.json`. Gerados com o texto escrito dentro do próprio script: `jornadas.json`, `dossies.json` e `povos.json` (`10_amplia.py`), `historia.json` (`11_historia.py`), `devocionais.json` (`12_devocional.py`).
- `conteudo/`: títulos de cada assunto e partes de cada livro, escritos à mão. `scripts/8_estrutura.py` gera deles `titulos.json`, `esquema.json` e `paragrafos.json`.
- `scripts/`: refaz os dados, em ordem: `baixar.sh`, `1_` a `7_` (com `VEREDA_FONTES=/pasta/das/fontes`). O `7_glosas.py` roda sempre depois do `2_lexico.py`.

## Identidade
Fundo branco, tinta quase preta e um azul só (`#1d3f7a`); quem traz cor são as fotografias dos lugares bíblicos. Símbolo: Bíblia aberta com um caminho na dobra (`marca/icone.svg`). Letras: Hanken Grotesk (títulos e interface), Literata (leitura), Noto Serif Hebrew. Nada de panorama ilustrado, cor por seção ou cantos irregulares: o usuário achou infantil. Gráficos numa cor só, com tabela equivalente. O movimento desliga com `prefers-reduced-motion`. O fundo é sempre branco; o escuro só entra quando a pessoa escolhe no botão (`data-tema=escuro`), nunca pelo tema do sistema. O artifact aceita 511 arquivos: `scripts/pacote.py` monta essa pasta e junta os JSON pequenos (499 no total hoje).

## Dados do usuário
Três situações, a mesma interface (`estado.js`):
- **Hospedagem própria, sem conta:** ficam no `localStorage` do navegador.
- **Hospedagem própria, com conta:** vão para o Supabase (`vereda_itens`), com fila para quando faltar internet.
- **Página do Claude (artifact):** sincronizam em `data/users/<id>`. Ali o navegador bloqueia o Supabase, então login e administração aparecem como prévia, com pessoas inventadas.

## Leitura em voz alta
Na página do Claude usa a capacidade `tts` (quatro vozes naturais). Fora dela só há as vozes do aparelho, ordenadas da melhor para a pior; a qualidade depende do navegador. Para ter voz natural na hospedagem própria é preciso gerar os áudios antes ou contratar um serviço de voz.

## Contas e administração
Projeto Supabase compartilhado com outras plataformas do dono; tudo daqui começa com `vereda_`. A chave em `conta.js` é a pública. Quem administra está em `vereda_admins` (por e-mail; não gravar e-mail no repositório). O login é a base comum do projeto: um gatilho antigo também lista cada cadastro novo como aluno em outra plataforma.
- Cada pessoa só lê os próprios itens. A administração vê contagens (capítulos, dias, grifos), nunca o texto das notas.
- `#admin`: visão geral (números, pendências, gráficos), alunos (adicionar, turmas, prazo, bloquear, remover, em lote; os convidados ficam aqui dentro), turmas com capa e página própria, devocional (calendário, mensagens e capas próprias), comentários, avisos (tipo, turmas, encontro, imagem, quem viu), relatórios, equipe por função e ajustes (cadastro, aplicativo, acompanhamento, registro). Arquivos: `js/admin.js` (visão geral, equipe, ajustes), `js/adm-pessoas.js`, `js/adm-conteudo.js`, `js/adm-dados.js` (dados e prévia); gráficos em `js/graf.js`. O aluno vê o próprio resumo em `#conta` (`js/painel.js`).

## Devocional
São 31 mensagens prontas que se revezam por dia. Uma mensagem escrita pela administração para uma data ganha da pronta. A anotação é particular. O comentário só aparece para os outros depois de aprovado; só quem tem conta lê e escreve comentários.

## Publicar com login
1. Criar um projeto na Vercel com a pasta `vereda/` (o `vercel.json` e o `.vercelignore` já estão prontos) ou copiar a pasta para outra hospedagem com HTTPS.
2. No Supabase, em Authentication, URL Configuration, Redirect URLs, acrescentar o endereço do site com `/**` no fim. Sem isso o link de confirmação leva para o site de outra plataforma.
3. Entrar com o e-mail de administrador; o item Admin aparece no menu.

## Limites conhecidos
- Almeida Revista e Atualizada, NVI, NVT e NAA pedem licença da editora; por isso não estão aqui.
- A ligação entre palavra em português e original é estatística (pode errar). Os sentidos do dicionário foram traduzidos por máquina.
- As notas históricas precisam da revisão de um especialista antes de uso comercial.
- A imagem de satélite é de 2016: mostra cidades, lavouras e lagos artificiais modernos.

## Fontes e licenças
A lista completa, com links, está na página `#fontes`. Créditos das fotos em `dados/creditos.json`.
