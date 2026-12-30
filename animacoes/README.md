# Animações (Estúdio Líbero)

Episódios curtos, verticais, que ensinam Direito Constitucional (e às vezes Ética e dicas de OAB) por meio de cena, com os bonecos do Líbero. Geração no Higgsfield, voz no ElevenLabs, montagem em ffmpeg.

**O repositório é público.** Bonecos, fotos, vozes, imagens geradas e vídeos ficam em `animacoes/midia/` e `animacoes/episodios/*/saida/` (fora do git) e no Drive do dono. No git entram só textos.

## A equipe (`.claude/agents/`)

| Ordem | Agente | Entrega | Gasta crédito? |
|---|---|---|---|
| 1 | `animacao-professor` | pautas: o erro do aluno, a regra conferida na fonte, o fato que decide | não |
| 2 | `animacao-roteirista` | cena, falas, gancho, virada, referência de filme | não |
| 3 | `animacao-critico-direito` | reprova erro jurídico e aula que não ensina | não |
| 4 | `animacao-critico-cara-de-ia` | reprova o genérico, o sem graça e o que o vídeo não consegue filmar | não |
| 5 | `animacao-diretor` | quadros, prompts, orçamento e geração no Higgsfield | **sim, só com o ok** |
| 6 | `animacao-fiscal` | confere cada quadro antes de animar e a versão final antes de entregar | não |

Quem comanda a sequência é a skill `animacao`.

## Portões: nada avança sem passar
1. **Roteiro:** os dois críticos sem nenhum "mata" e nota 8 ou mais.
2. **Ok do Líbero:** roteiro e custo total em créditos, numa mensagem só.
3. **Quadros parados:** todos os quadros prontos e aprovados pelo fiscal. Aqui se erra à vontade.
4. **Voz e animatic:** quadros parados com as falas gravadas, no tempo certo. Se não funciona parado, não funciona animado.
5. **Vídeo:** um plano de teste primeiro (o mais difícil). Passou, vai o resto.
6. **Final:** o fiscal vê quadro a quadro e ouve a transcrição.

## Orçamento
Referência levantada em 30/12/2026 em páginas de terceiros e num guia do próprio Higgsfield; os sites divergem. **Vale sempre o custo cotado na hora pela ferramenta.**

| Item | Créditos |
|---|---|
| Kling 4.0, 5 s em 1080p | cerca de 19 |
| Seedance 2.5, 5 s em 720p | cerca de 35 |
| Wan 3.0, 5 s em 720p | cerca de 7,5 |
| Veo 3.1, 8 s em 720p | cerca de 80 |
| Imagem (Nano Banana Pro) | cerca de 2; alguns modelos de imagem são ilimitados no plano Plus |

Regras de economia:
- **Até 25 s de vídeo gerado por episódio.** Papel, cartaz, visor, artigo de lei e placar são tela feita por código ou imagem com movimento de câmera em ffmpeg: custo zero e texto sem erro.
- **Teto de 150 créditos por episódio**, já com a reserva de 30% para refazer. Passou disso, corta plano; não troca por modelo pior.
- **Duas tentativas por plano.** Na terceira, muda o plano (enquadramento mais simples, corte para objeto, fala fora de quadro).
- Créditos do plano não acumulam de um mês para o outro.

## Pasta de um episódio
`episodios/<numero>-<nome>/`: `roteiro.md` (falas e planos), `producao.md` (prompts, modelo, custo cotado e custo real), `saida/` (fora do git).
As críticas ficam em `criticas-lote-N.md`; roteiro que não passou vai para `reserva/`.
Depois de publicar, anote em `producao.md` o que funcionou: retenção nos 3 primeiros segundos, compartilhamentos e salvamentos.
