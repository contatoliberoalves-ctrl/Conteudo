# Desafio Ética Gabaritada · OAB 48

Plataforma do desafio (@eticagabaritadanaoba, Prof. Líbero Filho) em página única (`index.html`). Visual: fundo branco, vinho e rosa, Sora + Inter, símbolo "E" com a bolinha de gabarito; marca "Ética Gabaritada · Com Líbero". Os bonequinhos do Líbero (cartoon) aparecem no guia, nas páginas e nas respostas; a foto real só no login.

## Telas
- **Entrada**: login com e-mail e senha.
- **Primeiro acesso**: nome e foto, cronograma e guia "Como usar", com o Prof. Líbero recortado. O guia também abre pelo menu.
- **Hoje**: anéis da meta, missões, dica do Prof. Líbero, artigo mais cobrado, sequência e o aviso do admin.
- **Cronograma**:
  - rota de 7 ou 14 dias;
  - completo ou foco em leitura, questões, dicas ou mapa;
  - tempo por dia, que define a meta de cada dia;
  - lista dos dias.
- **Leitura**: o dia e a incidência geral.
- **Questões**:
  - o dia ou a rota inteira;
  - filtros: não respondidas, erradas, certas, marcadas e assunto;
  - sortear, refazer e atalhos de teclado.
- **Dicas**: 10 capas diferentes por dia e filtros.
- **Mapa mental** e **Desempenho**.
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
- **Demonstração** (Artifact https://claude.ai/artifact/Cqx6dzFdZLqqog84DziQMy): o Artifact não acessa o Supabase. Usa o `data.json` publicado ao lado, guarda o progresso no navegador e mostra dados de exemplo no admin.

"Remover" tira o aluno só deste desafio. A conta de login é a mesma das outras plataformas do Líbero, por isso "Reenviar acesso" troca a senha de todas.

## APK (Android)
`apk/build.sh` gera `apk/build/EticaGabaritada.apk`:
- é um WebView com `index.html` e as fotos embutidos;
- abre a escolha de foto e envia links externos (WhatsApp, YouTube) para os apps.

A chave de assinatura (`apk/etica48.keystore`) fica fora do git. Guarde-a: atualizações do app precisam da mesma chave.

## Fora do git (repositório público)
- `data.json`: questões, leituras, dicas e ranking. Para recriá-lo a partir do zip da plataforma antiga:

      python3 -I extrair_dados.py caminho/para/codigo/index.html

- `fotos/`: recortes do Líbero, que estão no Drive (`libero.png` e `libero-mk-cut.png`), e `fotos/bonecos/` (18 bonequinhos do zip "Libero_Filho_40_Personagens", recortados e em WebP de 520 px de altura).
