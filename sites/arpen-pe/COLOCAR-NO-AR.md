# Como colocar o portal da ARPEN-PE no ar

Guia para quem (pessoa ou IA) vai transformar esta versão em um site publicado, com login de verdade. Leia inteiro antes de mexer.

## 1. O que você recebeu

Um site de página única, em HTML, CSS e JavaScript puros. Não tem dependências, `npm` nem etapa de compilação além de um script Python que junta os arquivos.

```
index.html            site completo (gerado; CSS e JS embutidos)
sw.js                 serviço do aplicativo (gerado; cache offline)
manifest.webmanifest  dados do aplicativo instalável
icones/               ícones do aplicativo
img/                  ilustrações, capa genérica e o vídeo de demonstração
src/                  código-fonte (edite aqui)
  site.css            todo o visual
  corpo.html          topo, rodapé, janela e aviso
  base.js             utilidades, ícones, Banco e Eu (camada de dados)
  dados.js            conteúdo inicial e textos fixos do espaço do cidadão
  publico.js          capa, cidadão, notícias, orientações, materiais, entrar
  membros.js          área do aluno, sala de aula e reprodutor
  painel.js           painel da equipe
  rota.js             rotas por # e todos os eventos
  app.js              instalar, aviso de rede, registro do sw.js
  sw.js               modelo do serviço (o montar.py preenche versão e arquivos)
montar.py             gera index.html, previa.html e sw.js
```

Depois de alterar qualquer coisa em `src/`:

```bash
python3 montar.py
```

Para ver no computador (precisa de servidor, o aplicativo não liga em `file://`):

```bash
python3 -m http.server 8080
```

O `http.server` do Python não aceita pedidos em pedaços (Range), então o avanço do vídeo de demonstração não funciona nele. Qualquer hospedagem real aceita.

## 2. O que já funciona

- Portal público: capa, espaço do cidadão (guias, dúvidas, desafio), notícias, orientações, materiais.
- Área do aluno: cursos, sala de aula com reprodutor próprio (arquivo de vídeo ou YouTube), índice clicável, anotações com tempo, retomada, conclusão, próxima aula, encontros (com arquivo de calendário), materiais e avisos.
- Painel da equipe: cursos, módulos e aulas (gaveta de edição, colar várias aulas, arrastar para ordenar, publicar, desfazer), encontros, avisos, materiais, notícias, orientações, participantes, cópia de segurança em JSON.
- Aplicativo: instalável no celular e no computador, abre sem internet (menos os vídeos), avisa quando há versão nova.

## 3. O que é de demonstração e precisa mudar antes do lançamento

Este é o ponto central. Hoje **não existe servidor**:

1. **Login**: a tela "Como você quer entrar?" só grava `perfil: 'aluno'` ou `'equipe'` no navegador. Qualquer pessoa entra como equipe.
2. **Conteúdo**: tudo o que a equipe cadastra fica no `localStorage` do navegador dela (`arpen-pe-conteudo-v1`). Ninguém mais vê. O que os visitantes veem é o conteúdo inicial de `src/dados.js`.
3. **Progresso e anotações do aluno**: ficam no navegador (`arpen-pe-eu-v1`). Trocar de aparelho perde tudo, e um computador compartilhado mistura as pessoas.
4. **Privacidade**: rascunhos, materiais marcados "Alunos" e os e-mails dos participantes vivem no mesmo pacote. Com servidor, isso tem de ser separado por permissão (seção 5).

Enquanto isso não for trocado, o site serve para apresentar a proposta, não para uso real.

## 4. Onde ligar o servidor

Todo o site lê e grava por dois objetos em `src/base.js`:

- `Banco`: conteúdo do portal. `Banco.dados` é um objeto em memória; `Banco.ler()` carrega, `Banco.gravar()` salva tudo.
- `Eu`: dados de quem está usando. `Eu.d` em memória; `Eu.ler()` e `Eu.gravar()`.

O resto do código só usa `Banco.dados`, `Eu.d` e essas quatro funções, e é **síncrono**. O caminho de menor risco:

1. Na partida (fim de `src/rota.js`: `Banco.ler(); Eu.ler(); Rota.pintar();`), mostrar uma tela de carregamento, buscar os dados no servidor, preencher `Banco.dados` e `Eu.d` e só então chamar `Rota.pintar()`. As telas continuam síncronas.
2. Trocar `Banco.gravar()` por gravação **por item** (o curso, a aula ou o aviso que mudou), não o pacote inteiro. Gravar tudo de uma vez faz duas pessoas da equipe apagarem o trabalho uma da outra. Os pontos que chamam `Banco.gravar()` ficam em `painel.js` (`salvarAdm`, `comDesfazer`, `salvarAula`, `salvarRegistro`) e na importação em `rota.js`.
3. Trocar `Eu.gravar()` por gravação do progresso e das anotações da pessoa logada. Ele é chamado com frequência durante o vídeo: agrupe (por exemplo, a cada 15 s e ao sair da página).
4. Manter o `localStorage` como cópia local para abrir rápido e funcionar sem internet, sincronizando quando a rede voltar.
5. Trocar a tela `paginaEntrar()` (`publico.js`) e o clique `[data-entrar]` (`rota.js`) pelo login real. O perfil (`Eu.d.perfil`: `'aluno'` ou `'equipe'`) passa a vir do servidor, nunca do navegador.
6. A checagem de permissão do front (`precisa()` em `Rota.tela`) é só conforto de navegação. A proteção de verdade tem de estar no servidor.

## 5. Sugestão de servidor: Supabase

Qualquer backend serve. O Supabase resolve login, banco e permissões sem servidor próprio, e o site continua estático.

### Formato dos dados (como o front espera)

```
curso        { id, titulo, cat, desc, capa, status, modulos: [modulo] }
modulo       { id, titulo, aulas: [aula] }
aula         { id, titulo, desc, video, dur, indice: [{t, titulo}], anexos: [{titulo, url}], status }
video        { tipo: 'youtube', id, inicio? }  ou  { tipo: 'arquivo', url }
noticia      { id, tipo, titulo, resumo, data, corpo, link?, status }
orientacao   { id, tipo, titulo, resumo, corpo, link?, status }
material     { id, titulo, tipo, publico: 'Público' | 'Alunos', link, status }
aviso        { id, titulo, corpo, data, status }
encontro     { id, titulo, data, hora, link, corpo, status }
participante { id, nome, email, serventia, perfil }
Eu.d         { perfil, nome, progresso: { [aulaId]: { t, d, feita, visto, manual } }, notas: { [aulaId]: [{ id, t, texto }] },
               concluidos: { [cursoId]: 'AAAA-MM-DD' }, lidos: [avisoId], guias: [], desafio, desafioFeito, ultima, velocidade, volume }
```

No progresso, `t` é a posição em que a pessoa parou, `d` a duração, `visto` os segundos de fato assistidos (a aula conclui sozinha com 80%) e `manual` indica que a pessoa desmarcou a conclusão à mão. `concluidos` guarda o dia em que o curso foi terminado e alimenta o comprovante.

Tudo o que entra no site passa por `normalizar()` (`src/base.js`): descarta campos desconhecidos, troca ids fora de `[\w-]{1,40}`, aceita só links http(s) ou relativos. O que o servidor devolver deve passar por ela também.

A chave `arpen-pe-copia-v1` só serve ao lembrete de cópia de segurança do painel e pode sair quando o banco tiver backup. Entre abas o site se atualiza pelo evento `storage`; com servidor, troque por releitura ou aviso de conflito.

`status` é `'publicado'` ou `'rascunho'`. `data` é `AAAA-MM-DD`, `hora` é `HH:MM` no horário de Brasília. `t` e `dur` em segundos. Confira em `src/dados.js` e na função `normalizar` de `src/base.js` se algum campo foi acrescentado depois deste guia.

### Tabelas

```sql
create table perfis (
  id uuid primary key references auth.users on delete cascade,
  nome text not null,
  email text not null,
  serventia text,
  papel text not null default 'aluno' check (papel in ('aluno', 'equipe')),
  ativo boolean not null default true
);

create table cursos (
  id text primary key, titulo text not null, cat text, descricao text, capa text,
  status text not null default 'rascunho', ordem int not null default 0
);
create table modulos (
  id text primary key, curso_id text not null references cursos on delete cascade,
  titulo text not null, ordem int not null default 0
);
create table aulas (
  id text primary key, modulo_id text not null references modulos on delete cascade,
  titulo text not null, descricao text, video jsonb, dur int default 0,
  indice jsonb not null default '[]', anexos jsonb not null default '[]',
  status text not null default 'rascunho', ordem int not null default 0
);

-- notícias, orientações, materiais, avisos e encontros têm o mesmo desenho
create table publicacoes (
  id text primary key,
  colecao text not null check (colecao in ('noticias', 'orientacoes', 'materiais', 'avisos', 'encontros')),
  dados jsonb not null,                      -- os campos do item, como no front
  publico boolean not null default true,     -- false: só para quem está logado
  status text not null default 'rascunho',
  atualizado timestamptz not null default now()
);

create table progresso (
  usuario uuid references auth.users on delete cascade, aula_id text references aulas on delete cascade,
  t int not null default 0, d int not null default 0, feita boolean not null default false,
  atualizado timestamptz not null default now(), primary key (usuario, aula_id)
);
create table anotacoes (
  id text primary key, usuario uuid not null references auth.users on delete cascade,
  aula_id text not null references aulas on delete cascade, t int not null, texto text not null
);
create table avisos_lidos (
  usuario uuid references auth.users on delete cascade, aviso_id text, primary key (usuario, aviso_id)
);
```

### Permissões (RLS, obrigatório em todas as tabelas)

```sql
create function eh_equipe() returns boolean language sql stable security definer as
  $$ select exists (select 1 from perfis where id = auth.uid() and papel = 'equipe' and ativo) $$;

-- cursos, módulos e aulas: aluno logado lê só o publicado; equipe faz tudo
alter table cursos enable row level security;
create policy ler on cursos for select using (eh_equipe() or (auth.uid() is not null and status = 'publicado'));
create policy editar on cursos for all using (eh_equipe()) with check (eh_equipe());
-- repita em modulos e aulas (a aula só aparece se a aula e o curso estiverem publicados)

-- publicações: visitante lê o que é público e publicado; aluno lê também o que não é público
alter table publicacoes enable row level security;
create policy ler on publicacoes for select using (
  eh_equipe() or (status = 'publicado' and (publico or auth.uid() is not null)));
create policy editar on publicacoes for all using (eh_equipe()) with check (eh_equipe());

-- progresso, anotações e lidos: cada um só o seu
alter table progresso enable row level security;
create policy meu on progresso for all using (usuario = auth.uid()) with check (usuario = auth.uid());
-- repita em anotacoes e avisos_lidos

-- perfis: cada um lê o seu; só a equipe lista e altera (ninguém muda o próprio papel)
alter table perfis enable row level security;
create policy ler on perfis for select using (id = auth.uid() or eh_equipe());
create policy editar on perfis for all using (eh_equipe()) with check (eh_equipe());
```

Avisos e encontros devem entrar com `publico = false`. Materiais com "Quem vê: Alunos" também.

### Login

- E-mail com link mágico ou e-mail e senha. Para este público, link mágico costuma dar menos suporte.
- Cadastro fechado: a equipe cadastra os participantes no painel (já existe a tela "Participantes", com colar em lote). Ao salvar um participante, criar o convite por uma função de servidor (a chave de administrador do Supabase nunca pode ir para o navegador).
- Desligar o cadastro aberto no Supabase.
- O primeiro usuário da equipe é criado à mão no painel do Supabase.

### No front

Carregar o cliente do Supabase por `<script>` (CDN, com `integrity`) ou copiar o arquivo para a pasta, para manter o site sem compilação. No navegador vai só a chave pública (`anon`).

## 6. Vídeos das aulas

- **YouTube** (recomendado para começar): vídeo "não listado", colar o link na aula. O índice é colado no formato `00:00 Assunto`.
- **Arquivo**: link direto para `.mp4`/`.webm` em um serviço que aceite pedidos em pedaços (Range): Bunny, Cloudflare R2/Stream, Supabase Storage. Não coloque aulas dentro da pasta do site.
- Link do Google Drive ou Vimeo não toca no reprodutor.
- "Não listado" não é proteção: quem tiver o link assiste. Se o conteúdo for restrito, use um serviço com link assinado.

## 7. Hospedagem

Qualquer hospedagem estática com HTTPS: Vercel, Netlify, Cloudflare Pages, GitHub Pages ou a hospedagem da própria ARPEN. Envie `index.html`, `sw.js`, `manifest.webmanifest`, `icones/` e `img/` (a pasta `src/`, o `montar.py` e este guia não precisam ir).

- Gere o site com o endereço público para a prévia de link (WhatsApp, redes) sair com imagem: `ARPEN_SITE=https://endereco-do-site/ python3 montar.py`.
- **HTTPS é obrigatório** para o aplicativo instalável e o modo sem internet.
- `sw.js` e `index.html` devem ser servidos **sem cache longo** (`Cache-Control: no-cache`), senão as atualizações demoram a chegar.
- Todos os caminhos são relativos: funciona na raiz do domínio ou em uma subpasta.
- As rotas usam `#` (`/#noticias`), então não é preciso configurar redirecionamento.
- Loja de aplicativos (Play Store, App Store) não é necessária: o aluno instala pelo navegador. Se a ARPEN quiser estar nas lojas, empacotar depois com Capacitor ou PWABuilder.

## 8. Pendências que dependem da ARPEN

- Conteúdo real: títulos, descrições, vídeos e índices das aulas da "Capacitação Provimento 222" (hoje são 8 aulas em rascunho, sem vídeo).
- Notícias e orientações reais (as atuais são de arquivo ou marcadas "MODELO EDITORIAL").
- Logo oficial (a marca atual é um desenho provisório), dados de contato, endereço, redes sociais.
- Política de privacidade e termo de uso (LGPD), com o encarregado de dados. Com login, o site passa a tratar nome, e-mail e serventia.
- Créditos e licenças das ilustrações em `img/`.
- Domínio.
- Páginas que não foram criadas por falta de informação: contato e ouvidoria, localizar cartório (lista por município).
- Decidir se as fontes (hoje do Google Fonts) passam a ser servidas do próprio site, por causa da LGPD.

## 8.1 O que não foi testado em aparelho real

Os testes foram feitos só no Chromium, em tamanhos de computador, tablet e celular. Ficaram sem teste real: aulas do YouTube (bloqueado no ambiente de desenvolvimento), tela cheia no iPhone, Safari e Firefox, impressão em papel e a instalação do aplicativo em aparelhos.

## 9. Lista de conferência antes de lançar

- [ ] Login real funcionando; entrar como equipe sem permissão é impossível, também chamando a API direto.
- [ ] RLS ligado em todas as tabelas; teste com um usuário aluno e sem login: rascunhos, e-mails e materiais de alunos não aparecem.
- [ ] Conteúdo cadastrado por uma pessoa da equipe aparece para outra pessoa, em outro aparelho.
- [ ] Progresso e anotações acompanham a pessoa em outro aparelho.
- [ ] Duas pessoas da equipe editando ao mesmo tempo não perdem dados.
- [ ] Aulas do YouTube tocam, avançam pelo índice e entram em tela cheia em iPhone (Safari) e Android (Chrome) reais. Isso não pôde ser testado no ambiente em que o site foi feito.
- [ ] Instalar o aplicativo no Android e no iPhone; abrir sem internet; publicar uma versão nova e ver o aviso "Há uma versão nova".
- [ ] Remover o curso "Conheça a área do aluno" e o aviso de demonstração, se a ARPEN não quiser mantê-los.
- [ ] Tela de entrar sem o texto de demonstração.
- [ ] Política de privacidade publicada e ligada no rodapé.
- [ ] Cópia de segurança automática do banco.
