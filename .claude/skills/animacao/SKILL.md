---
name: animacao
description: Cria animações e novelinhas curtas do Líbero (desenho 2D estilo anime pintado à mão, Direito Constitucional, Ética e OAB) com a equipe de seis agentes, da pauta ao vídeo no Higgsfield. Use quando pedirem animação, novelinha, desenho, episódio, roteiro de vídeo com os bonecos ou releitura de cena de filme.
---

# Animação

Leia `animacoes/README.md` (portões e orçamento) e `animacoes/biblia.md` (elenco e tom). Você é o editor: decide, consolida e fala com o Líbero. Os agentes ficam em `.claude/agents/animacao-*.md`; se o tipo não estiver disponível na sessão, use `general-purpose` mandando ler o arquivo do agente.

1. **Pauta:** `animacao-professor`. Várias de uma vez sai mais barato.
2. **Roteiro:** `animacao-roteirista`, em lote.
3. **Crítica:** `animacao-critico-direito` e `animacao-critico-cara-de-ia` em paralelo, sem um ver o outro e sem a sua opinião. Confira cada "mata" antes de aceitar. Corrija só o que foi apontado; se uma fala jurídica mudar, o crítico de direito relê. No máximo duas voltas; depois disso, descarte a pauta.
4. Grave `roteiro.md` e `criticas-lote-N.md`. Mostre ao Líbero falas, capa e custo cotado, e peça **um** ok para o episódio.
5. **Produção:** `animacao-diretor`, com o `animacao-fiscal` nos portões de quadro, animatic e final.
6. Entregue vídeo, capa e legenda. Mídia no Drive, texto no git.

Economia do lado do Claude: agente só para o que precisa de olhar separado, lote em vez de um por um, e nada de reler o que já está no episódio.

Bonecos: pasta `animacoes/midia/` (fora do git). Numa sessão nova, baixe do Drive do dono `Bonecos_Libero.zip` (traz o `Professor_anime.png`: a referência do rosto do Líbero; Beto e o Doutor têm rosto próprio, ver a bíblia).

Higgsfield: conector "Higgsfield AI" em claude.ai. Sem ele conectado, faça tudo até o passo 4. Consulte saldo, modelos e custo pela ferramenta.
