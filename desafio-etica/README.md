# Desafio Ética Gabaritada · OAB 48

Plataforma do desafio (@eticagabaritadanaoba, Prof. Líbero Filho) em página única (`index.html`). Visual: fundo branco, vinho e rosa, Sora + Inter, símbolo "E" com a bolinha de gabarito; marca "Ética Gabaritada · Com Líbero". Os bonequinhos do Líbero (cartoon) aparecem no guia, nas páginas e nas respostas; a foto real só no login.

## Telas
- **Entrada**: login com e-mail e senha.
- **Primeiro acesso**: nome e foto, cronograma e guia "Como usar", com o Prof. Líbero recortado. O guia também abre pelo menu.
- **Hoje**: anéis da meta, missões, dica do Prof. Líbero, artigo mais cobrado, sequência e o aviso do admin.
- **Cronograma**:
  - cartão "Seu plano" com dias fechados, % da rota, média de minutos e dias restantes;
  - configuração em três colunas: duração (7 ou 14 dias), o que estudar (completo ou foco) e tempo por dia;
  - meta de hoje e linha do tempo dos dias agrupada por semana;
  - tabela com o conteúdo de cada dia.
- **Leitura**: o dia e a incidência geral.
- **Questões**:
  - o dia ou a rota inteira;
  - filtros: não respondidas, erradas, certas, marcadas e assunto;
  - sortear, refazer e atalhos de teclado.
- **Dicas**: 10 capas diferentes por dia e filtros.
- **Mapas mentais**: 30 mapas escritos à mão (`mapas.json`, também na chave `mapas` do conteúdo). Cada mapa tem ramos, base legal e pegadinha. A biblioteca traz os mapas do dia em destaque e os agrupa por bloco. Cada mapa abre em `#mapa/<id>`, com "Testar memória", "Marcar como revisado" (+15 XP), anterior e próximo e "Apontar erro". A ligação de cada mapa a um dia fica em `MD` no código, para as rotas de 14 e de 7 dias, e entra na meta do dia.
- **Desempenho**.
- **Aulas bônus**: 12 aulas do YouTube (temáticas, Desafio OAB 45 e Maratona), lista `AULAS` no código ou `aulas` na configuração. Cada aula abre num player com comentários e vale XP ao marcar como assistida. A "Revisão final ao vivo" só abre para quem comprou o adicional.
- **Comentários e erros**: o aluno comenta questões (depois de responder) e aulas, e aponta erros em questões, dicas e aulas. Tudo fica na tabela `etica48_comentarios`; comentário só aparece para a turma depois de aprovado na aba Administração → Comentários, onde o professor também responde e marca erros como corrigidos.
- **Administração**, só para admin:
  - visão geral da turma;
  - alunos: busca, filtros, ficha do aluno, editar, reenviar acesso, zerar, remover, ações em massa e exportar CSV;
  - cadastro individual ou em lista;
  - configurações: aviso, link da aula, checkout, WhatsApp de suporte e endereço.

## Modos
- **Online** (APK e site): usa o Supabase do projeto `loqepvclohxogkvvnggs`.
  - Tabelas `etica48_alunos`, `etica48_estado`, `etica48_conteudo` e `etica48_config`, com RLS.
  - Função `etica48-admin`, cujo código está em `supabase/etica48-admin/index.ts`.
  - O conteúdo pago fica no banco (`etica48_conteudo`, chave `v1`) e só é entregue a aluno ativo. Ele fica em cache para uso offline.
  - O progresso sincroniza por aluno.
- **Demonstração** (Artifact https://claude.ai/artifact/Cqx6dzFdZLqqog84DziQMy): o Artifact não acessa o Supabase. Usa o `data.json` publicado ao lado, guarda o progresso no navegador. O admin aparece vazio, porque os alunos só existem no servidor.

"Remover" tira o aluno só deste desafio. A conta de login é a mesma das outras plataformas do Líbero, por isso "Reenviar acesso" troca a senha de todas.

## APK (Android)
`apk/build.sh` gera `apk/build/EticaGabaritada.apk`:
- é um WebView com `index.html` e as fotos embutidos;
- abre a escolha de foto e envia links externos (WhatsApp, YouTube) para os apps.

A chave de assinatura (`apk/etica48.keystore`) fica fora do git. Guarde-a: atualizações do app precisam da mesma chave.

## Fora do git (repositório público)
- `data.json`: questões, leituras, dicas, ranking e mapas.
- `mapas.json`: os 30 mapas mentais. Para atualizar o banco, junte o arquivo ao `dados` da linha `v1` de `etica48_conteudo`, na chave `mapas`.
- Para recriar o `data.json` (sem os mapas) a partir do zip da plataforma antiga:

      python3 -I extrair_dados.py caminho/para/codigo/index.html

- `fotos/`: recortes do Líbero, que estão no Drive (`libero.png` e `libero-mk-cut.png`), e `fotos/bonecos/` (18 bonequinhos do zip "Libero_Filho_40_Personagens", recortados e em WebP de 520 px de altura).
