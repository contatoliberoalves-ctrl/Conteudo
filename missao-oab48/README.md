# Missão Aprovação OAB 48 · Reta Final com Líbero

Site da mentoria de reta final da 1ª fase (OAB 48): página de vendas, área do aluno gamificada e painel do administrador.
Site estático (sem build) + Supabase (projeto `loqepvclohxogkvvnggs`, tabelas `missao_*`, bucket `missao`).
Identidade: fundo branco, degradê azul profundo (#040A1C → #1A3F8F), brilho gelo #7FD3FF; Chakra Petch + Manrope; os bonecos 3D do Líbero.

| Página | Quem usa | O que faz |
|---|---|---|
| `index.html` | público | página de vendas com foto, entregas, cronograma, encontro, preço (lê preço, vagas e checkout do banco) |
| `app.html` | aluno | entra com e-mail + código; missão do dia (bloco principal, correção com gabarito, volte à lei, extras), mapa das 4 fases, caderno de erros, simulados com gráfico, encontro (marca horário), conquistas e patentes, suporte no WhatsApp |
| `admin.html` | Líbero | visão geral da turma, alunos (cadastro, código, mensagem de acesso, 3 prioridades do encontro), cronograma (questões, artigos e materiais por dia), horários dos encontros, configurações da oferta, envio dos bonecos e fotos |

Sem conexão com o Supabase (ou com `?demo` no endereço), as três páginas funcionam em modo demonstração, com os dados de `dados/cronograma.json` guardados no navegador.

## Jogo
XP: bloco principal 100, correção 20, artigos lidos 30, cada extra 5 (até 10), simulado 300. Patentes: Recruta, Cadete (400), Piloto (1000), Navegador (1800), Comandante (2800), Lenda da Ordem (4000). Sequência de dias cumpridos (dias opcionais não quebram) e 10 conquistas (`js/base.js`). Ranking por XP opcional (Configurações).

## Banco
- `supabase/001_missao.sql`: tabelas, RLS e funções. O aluno não tem conta: tudo dele passa por funções `security definer` que conferem e-mail + código (`missao_painel`, `missao_salvar`, `missao_simulado`, `missao_agendar`). A página de vendas usa `missao_publico` (oferta e vagas).
- Administrador: conta do Supabase Auth com o e-mail em `missao_admins` (entra por link no e-mail).
- `dados/gerar_cronograma.py` gera `dados/cronograma.json` (27 dias, 14/12 a 9/1, prova em 10/1) e `supabase/002_seed.sql`. No painel, "Carregar cronograma padrão" faz o mesmo sem SQL. Os artigos de cada dia são sugestão por matéria: troque pelos dispositivos das questões escolhidas.
- Questões: no painel, aba Cronograma, uma por linha `exame ; número ; matéria ; gabarito ; dispositivo ; extra`. Confira cada questão antiga com a lei atual; prejudicadas ficam fora.

## Imagens (fora do git)
- Bonecos: zip "Libero_Filho_40_Personagens" no Drive. Envie os PNGs pelo painel (aba Imagens) com os nomes da lista (`professor_livro.png`, `bem_vindo.png`…); o painel reduz para 720 px e grava `bonecos/<nome>.webp` no bucket.
- Fotos: `python3 recortar_fotos.py <DSC08879.JPG> <DSC08888.JPG>` gera `img/fotos/hero.webp` e `quadro.webp` (prévia local); no site publicado, envie as duas pela aba Imagens.
- As páginas tentam `img/…` (local), depois o bucket, depois um desenho no lugar do boneco.

## Publicar
Vercel: New Project → este repositório → Root Directory `missao-oab48` → Framework "Other", sem build. Adicione o endereço em Supabase → Authentication → URL Configuration → Redirect URLs para o link do painel funcionar.

Testar: `cd missao-oab48 && python3 -m http.server 8766` e abra http://localhost:8766/ (`?demo` para o modo demonstração).
