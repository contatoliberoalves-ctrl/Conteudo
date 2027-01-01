# Libs Production · estúdio de conteúdo jurídico (PratFlix)

Plataforma de produção de conteúdo para advogadas, advogados e estudantes: cronograma de 6 meses, várias contas (marcas), visualizador de peças com checklist de publicação, modelos de arte editáveis, Insights, Analytics e gamificação (XP, níveis, missões e conquistas). É um app de página única, sem servidor e sem frameworks. Os dados ficam no navegador (localStorage, chave `pauta.v2:<e-mail>`), podem ser exportados e importados em JSON, e o calendário sai em .ics.

## Arquivos
- `src/index.html`: a casca da página (uma única folha de fontes: Geist, Geist Mono e Instrument Serif; as fontes das coleções de arte carregam só quando a coleção é aberta).
- `src/style.css`: o design system (tokens de cor, tipo e espaço, tema claro e escuro) e todas as telas.
- `src/app.js`: estado e armazenamento, gerador do plano, roteiros e legendas, as telas, o editor de modelos, o visualizador de peças, a busca (Ctrl K), a ajuda e os atalhos.
- `src/areas.js`: 16 áreas de atuação, com 10 temas cada (tema, dúvida comum e mito). **Temas novos entram aqui.**
- `src/conteudo.js`: formatos, pilares, modelos de ideia, datas, fases e semanas com tarefas, ganchos, CTAs, guias do Estúdio e regras de ética (Provimento 205/2021).
- `src/tendencias.js`: a análise de perfis e os formatos que mais circulam.
- Coleções de arte (slides de 540 px, exportados em 1080 px): `modelos.js/.css` (Clássica), `estudio.js/.css` (Séries editoriais), `escritorio.js/.css` (Escritórios) e, se existir, `atelie.js/.css` (Ateliê, opcional: o app funciona sem ela).

## Montar
`python3 montar.py` gera `dist/pauta.html` (arquivo único para o servidor, ex.: `/pratflix/pauta/index.html`) e `dist/artifact.html` (prévia). `PAUTA_SEM=atelie python3 montar.py` monta sem a coleção Ateliê.

## Testar
Abra `dist/pauta.html` no navegador, entre com qualquer e-mail e faça o cadastro. O que mudou no redesenho, os bugs resolvidos e o roteiro de teste estão em `auditoria/redesenho.md`. Os bugs da auditoria estão em `auditoria/bugs.md`.

Próximas etapas previstas: login com a conta da PratFlix (o gancho `window.PAUTA_AUTH.verificar(email)` já existe) e salvamento na nuvem.
