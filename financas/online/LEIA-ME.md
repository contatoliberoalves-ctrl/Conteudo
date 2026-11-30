# Casa & Cartórios online

Versão do painel para rodar num site seu, com banco de dados próprio (Supabase) e login.
O painel começa vazio; os nomes do casal e dos cartórios entram pelo `dados-iniciais.sql`.

## O que tem no pacote

| Arquivo | Para que serve |
|---|---|
| `site/index.html` | O painel (gerado a partir de `financas/index.html` pelo `montar.py`) |
| `site/plataforma.js` | Liga o painel ao Supabase: login, banco em tempo real, anexos e downloads |
| `site/config.exemplo.js` | Modelo do `config.js` com o endereço e a chave pública do Supabase |
| `site/manifest.webmanifest`, `site/sw.js`, ícones | Deixam o site instalável como aplicativo no celular |
| `supabase.sql` | Cria a tabela, as regras de acesso, o tempo real e o bucket de anexos |
| `dados-iniciais.sql` | Quem pode entrar e os seus nomes (arquivo pessoal, fica fora do git) |
| `sync_pluggy.py` + `enviar_supabase.py` | Baixam os lançamentos do Open Finance e gravam no banco |

## Passo a passo

1. **Supabase:** crie um projeto em supabase.com (plano gratuito). O plano gratuito aceita 2 projetos ativos.
2. **Banco:** em SQL Editor → New query, rode o `supabase.sql` inteiro. Depois rode o `dados-iniciais.sql`, com o e-mail da Ana Cecília no lugar do exemplo.
3. **Usuários:** em Authentication → Users → Add user → Create new user, crie um usuário para cada e-mail da lista, com senha e "Auto Confirm User" marcado. Em Authentication → Sign In / Providers, desligue "Allow new users to sign up".
4. **Chaves:** em Project Settings → API, copie a Project URL e a chave **anon public**. Copie `site/config.exemplo.js` para `site/config.js` e cole as duas. A chave `service_role` nunca vai para o site.
5. **Publicar:** hospede a pasta `site/` em qualquer hospedagem de site estático com HTTPS (Netlify, Vercel, Cloudflare Pages ou GitHub Pages). No Netlify, basta arrastar a pasta em app.netlify.com/drop.
6. **Entrar:** abra o endereço do site e entre com o e-mail e a senha do passo 3.

## Aplicativo no celular

- **Sem loja:** abra o site no Chrome do Android e toque em "Instalar app" (ou menu ⋮ → "Adicionar à tela inicial"). No iPhone, no Safari: Compartilhar → "Adicionar à Tela de Início". Abre em tela cheia, com ícone próprio, e se atualiza sozinho quando o site muda.
- **Arquivo APK:** com o site já no ar, cole o endereço em pwabuilder.com, escolha Android e baixe o pacote. Ele é um atalho para o site, então continua precisando de internet para os dados.

## Open Finance (opcional)

Numa máquina ou sessão com as variáveis `PLUGGY_CLIENT_ID`, `PLUGGY_CLIENT_SECRET`, `PLUGGY_ITEM_IDS`, `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`:

```bash
python3 sync_pluggy.py --saida /tmp/of --dias 90
```

```bash
python3 enviar_supabase.py /tmp/of
```

Depois, no painel, em Conexões, vincule cada conta do banco a um painel e classifique os lançamentos.

## Atualizar o painel

Quando `financas/index.html` mudar, rode `python3 financas/online/montar.py` e publique a pasta `site/` de novo. O `config.js` e os dados no Supabase continuam como estão.

## Prompt para outra IA fazer a instalação

> Quero colocar online o painel financeiro "Casa & Cartórios". Os arquivos estão neste pacote; leia o LEIA-ME.md antes de começar. Ele é um site estático (pasta `site/`) que usa o Supabase como banco, com login por e-mail e senha.
>
> 1. Crie um projeto no Supabase (plano gratuito, região São Paulo se houver). Rode `supabase.sql` e depois `dados-iniciais.sql` no SQL Editor, nessa ordem.
> 2. Em Authentication, crie os usuários dos e-mails que estão em `dados-iniciais.sql` (com "Auto Confirm User"), me peça as senhas que eu quero usar e desligue o cadastro público ("Allow new users to sign up").
> 3. Crie `site/config.js` a partir de `site/config.exemplo.js` com a Project URL e a chave anon public. Nunca use a chave service_role no site.
> 4. Publique a pasta `site/` inteira (com `manifest.webmanifest`, `sw.js` e os ícones) numa hospedagem estática com HTTPS (Netlify, Vercel ou Cloudflare Pages) e me passe o endereço.
> 5. Teste: entre com o meu e-mail, faça um lançamento de R$ 1,00, recarregue a página e confira que ele continua lá. Depois apague esse lançamento.
>
> Não altere `site/index.html` nem `site/plataforma.js`. Não publique `dados-iniciais.sql` nem nenhuma chave em repositório público.
