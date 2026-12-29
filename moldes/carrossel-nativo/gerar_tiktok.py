# Gera os posts do PDF "100 ideias TikTok" (fotos e carrosséis) no formato do carrossel-nativo (fonte TikTok).
# Uso: python3 gerar_tiktok.py saida.json (depois junte os posts tt-* ao dados.json).
import json, textwrap, sys
def wrap(t, tam, larg=920):
    n = max(8, int(larg / (tam * 0.5)))
    return '\n'.join(textwrap.wrap(t, n))
def caixa(t, y=840, tam=62): return {"texto": wrap(t, tam), "cor": "branco", "tam": tam, "y": y}
def preta(t, y=840, tam=62): return {"texto": wrap(t, tam), "cor": "preto", "tam": tam, "y": y}
def cont(t, y=820, tam=84, **k): return {"texto": wrap(t, tam), "cor": "contorno", "tam": tam, "y": y, **k}
def lista(itens, y=560, tam=46, gap=None):
    gap = gap or int(tam * 2.05)
    return [{"texto": wrap(t, tam, 960), "cor": "branco", "tam": tam, "y": y + i * gap} for i, t in enumerate(itens)]
def S(foto, blocos, pos=None, esc=None):
    s = {"foto": foto, "blocos": blocos if isinstance(blocos, list) else [blocos]}
    if pos: s["fotoPos"] = pos
    if esc: s["escurecer"] = esc
    return s
P = []
def post(n, titulo, slides, legenda):
    P.append({"id": f"tt-{n:03d}", "titulo": f"TikTok · {n}. {titulo}", "fonte": "tiktok", "ideia": n, "legenda": legenda, "slides": slides})

OAB = "#oab48 #cartorio #direito"; CON = "#concurseiro #enac #concursopublico"; SEG = "#oab48 #oab49 #2faseoab"

# 1 e 2: selfie de terno, mesma foto, caixas brancas sobre o peito
t = ["Motivos pra fazer concurso de cartório", "Não precisa ser o melhor da sala. Precisa saber que o concurso existe.",
     "Você trabalha por conta própria, com função pública.", "Dá pra escolher a cidade, dentro das vagas e da sua classificação.",
     "A matéria de registro quase ninguém estuda na faculdade.", "Pensou em tentar? Comenta CARTÓRIO."]
post(1, t[0], [S("0561.jpg", caixa(x, 880, 70 if i == 0 else 60), "center 20%") for i, x in enumerate(t)],
     f"Ninguém me contou isso na faculdade. Qual desses motivos você não sabia? {OAB}")
t = ["Motivos pra NÃO escolher Constitucional na 2ª fase", "Se você odeia ler enunciado até o fim.", "Se você já trabalha todo dia com outra área.",
     "Se escolheu só porque o amigo escolheu.", "Se quer decorar modelo pronto sem entender o caso.", "Não se achou em nenhum? Então é a sua."]
post(2, t[0], [S("0547.jpg", caixa(x, 880, 70 if i == 0 else 60), "center 25%") for i, x in enumerate(t)],
     f"Escolher a área da 2ª fase é a primeira decisão da prova. Você se achou em algum? {OAB}")
# 3 e 4: selfie na rua, camisa azul; slide 1 contorno, slide 2 lista
post(3, "Por que eu estudaria Ética primeiro na OAB?", [
    S("libero-selfie-ceu.jpg", cont("Por que eu estudaria Ética primeiro na OAB?", 860, 86)),
    S("libero-selfie-ceu.jpg", lista(["1. É a matéria com mais questões.", "2. A base é curta: Estatuto, Código de Ética e Regulamento.",
        "3. O texto da lei aparece quase igual.", "4. Dá resultado em poucos dias.", "5. Dá confiança pro resto da prova."], 780, 44, 112))],
    f"Se eu começasse hoje, seria por aqui. Salva pra lembrar. Você começou por qual matéria? {OAB}")
post(4, "O que eu faria se a 2ª fase fosse em 28 de fevereiro (e é)", [
    S("libero-selfie-ceu.jpg", cont("O que eu faria se a 2ª fase fosse em 28 de fevereiro (e é)", 840, 82)),
    S("libero-selfie-ceu.jpg", lista(["1. Janeiro: identificar a peça.", "2. Escrever à mão toda semana.", "3. Marcar o Vade dentro da regra.",
        "4. Fazer as questões da mesma área.", "5. Última semana: só revisar erros."], 800, 46, 96))],
    f"Faltam poucas semanas e dá tempo, com ordem. Salva e me conta: você já sabe identificar a peça? {OAB}")
# 5 e 6: uma foto por slide, título com contorno em cima e explicação em caixa embaixo
fotos5 = ["libero-desconfiado.jpg", "libero-surpreso.jpg", "libero-temporas.jpg", "libero-vibrando.jpg", "libero-estudio-falando.jpg", "libero-vibrando2.jpg"]
t = ["A inscrição vai de 29/01 a 05/02.", "A 1ª fase é em 09/05, dá pra se organizar.", "Ninguém se sente pronto.", "Estudar com data marcada é outra coisa.", "e aí, já decidiu?"]
post(5, "Motivos pra fazer a OAB 49 agora",
     [S(fotos5[0], cont("Motivos pra fazer a OAB 49 agora", 840, 92), "center 30%")] +
     [S(fotos5[i + 1], [cont(f"Motivo {i + 1}", 800, 80), caixa(x, 930, 58)], "center 30%") for i, x in enumerate(t[:4])] +
     [S(fotos5[5], caixa(t[4], 900, 68), "center 30%")],
     f"Data marcada muda tudo. Vai fazer a OAB 49? Comenta EU. {OAB}")
t = ["Você passa mais tempo escolhendo a cor do que lendo.", "Resumo que ninguém relê não serve.", "Questão mostra o erro; resumo esconde.", "A prova não aceita marca-texto no lugar da resposta."]
post(6, "Motivos pra largar o resumo colorido",
     [S("libero-surpreso.jpg", cont("Motivos pra largar o resumo colorido", 840, 92), "center 30%")] +
     [S(f, [cont(f"Motivo {i + 1}", 800, 80), caixa(x, 930, 58)], "center 30%") for i, (f, x) in enumerate(zip(["libero-desconfiado.jpg", "libero-temporas.jpg", "libero-estudio-falando.jpg", "libero-vibrando2.jpg"], t))],
     f"Eu também já fiz resumo de todas as cores. Qual desses doeu mais? {OAB}")
# 7 e 8: corpo inteiro em lugar bonito; caixa no meio, depois lista de 8
post(7, "8 coisas que cabem na mala de quem estuda pra 2ª fase", [
    S("0547.jpg", caixa("8 coisas que cabem na mala de quem estuda pra 2ª fase", 860, 66)),
    S("0547.jpg", lista(["1 Vade marcado", "2 Folha pautada", "3 Caneta preta", "4 Lista dos seus erros", "5 Três enunciados", "6 Fone", "7 Fruta", "8 Zero culpa por descansar"], 560, 44, 92))],
    f"Viajar estudando dá certo com pouca coisa. O que mais você colocaria? {OAB}")
post(8, "8 frases que todo professor de Direito já ouviu", [
    S("libero-estudio-falando.jpg", caixa("8 frases que todo professor de Direito já ouviu", 860, 66)),
    S("libero-estudio-falando.jpg", lista(["1 “Cai na prova?”", "2 “Vale ponto?”", "3 “Pode de lápis?”", "4 “É só ler?”", "5 “Tem gabarito?”", "6 “Posso sair mais cedo?”", "7 “E se eu não souber?”", "8 “Professor, o senhor advoga?”"], 560, 44, 92))],
    f"Qual dessas você já perguntou? Pode confessar. {OAB}")
# 9, 10 e 11: fotos oficiais diferentes, caixa branca, termo entre aspas
ofi = ["0561.jpg", "0547.jpg", "libero-terno-tijolo.jpg", "0561.jpg", "0547.jpg", "libero-terno-tijolo.jpg"]
pos = ["center 20%", "center 25%", "center 30%", "center 45%", "center 55%", "center 40%"]
def oficial(n, tit, itens, leg):
    post(n, tit, [S(ofi[i], caixa(x, 860, 70 if i == 0 else 60), pos[i]) for i, x in enumerate([tit] + itens)], leg)
oficial(9, "Você sabia que o cartório não é “do governo”?", ["A função é pública.", "Mas quem toca é uma pessoa aprovada em concurso, por conta e risco dela.",
        "Contrata a equipe pela CLT.", "E é fiscalizada pelo Tribunal de Justiça.", "Está no art. 236 da Constituição."],
        f"Quase todo mundo acha que é repartição pública. Você sabia? {OAB}")
oficial(10, "Você sabia que titular de cartório não tem “salário”?", ["Ele recebe pelos atos que o cartório faz.", "O valor de cada ato está em tabela do estado.",
        "Antes de sobrar, saem equipe, aluguel, sistema e repasses.", "Por isso cada cartório é uma realidade."],
        f"A pergunta que eu mais recebo, respondida. Ficou alguma dúvida? {OAB}")
oficial(11, "Você sabia que o cartório não fica pra família?", ["O titular morreu ou se aposentou?", "A vaga volta pro concurso.", "Até lá, alguém responde de forma provisória.",
        "Filho só assume se passar na prova.", "Herança aqui é só o exemplo."],
        f"Cartório não passa de pai pra filho desde a Constituição de 1988. Você sabia? {OAB}")
# 14 a 18: foto única, texto branco com contorno no terço de baixo
def foto(n, f, a, b, leg, posf=None, y=920):
    post(n, a, [S(f, [cont(a, y, 78), cont(b, y + 200, 62)], posf)], leg)
foto(14, "libero-selfie-ceu.jpg", "Pais, sejam sinceros:", "de quem foi a ideia do nome do filho de vocês?", f"Conta aqui embaixo: foi o pai, a mãe ou a avó? {OAB}")
foto(15, "libero-vibrando.jpg", "Quem já fez a 2ª fase, seja sincero:", "quanto tempo você demorou pra descobrir a peça?", f"Eu conto o meu nos comentários. E você, quanto tempo levou? {OAB}", "center 30%")
foto(16, "0561.jpg", "Advogados, sejam sinceros:", "qual foi o primeiro caso que vocês pegaram?", f"Quero ler as histórias. Qual foi o seu primeiro caso? {OAB}", "center 20%")
foto(17, "libero-surpreso.jpg", "Quem trabalha em cartório não guarda segredo!", "Conta aqui a pergunta mais inusitada que já ouviu no balcão. Sem nome de ninguém.", f"Qual foi a pergunta mais inusitada que você já ouviu no balcão? {OAB}", "center 30%", 860)
foto(18, "libero-desconfiado.jpg", "Quem passou de primeira não guarda segredo!", "Conta aqui o que você fez na última semana antes da OAB.", f"O que você fez na última semana antes da OAB? {OAB}", "center 30%", 860)
# 60: livro/papel escurecido, texto branco puro
t = ["Se você vai fazer Constitucional, atenção:", "Li as 30 questões de Constitucional dos exames 43 a 47.", "Mais cobrado: Organização do Estado, 5 vezes.",
     "Com 4 cada: controle, processo legislativo e art. 5º.", "É estatística, não previsão. Salva."]
fundos = ["viagem-versalhes-teto.jpg", "viagem-versalhes-capela.jpg", "viagem-italia-patio.jpg", "viagem-paris-rua.jpg", "viagem-versalhes-tunel.jpg"]
post(60, t[0], [S(fundos[i], {"texto": wrap(x, 72 if i == 0 else 64), "cor": "contorno", "tam": 72 if i == 0 else 64, "y": 820}, esc=0.6) for i, x in enumerate(t)],
     f"Levantamento feito questão por questão. Salva pra revisar perto da prova. {SEG}")
# 73 e 74: slide 1 contorno, os outros caixa branca
def sete(n, tit, itens, fotos, leg):
    post(n, tit, [S(fotos[0], cont(tit, 860, 84), "center 30%")] + [S(f, caixa(x, 880, 62), "center 30%") for f, x in zip(fotos[1:], itens)], leg)
sete(73, "Como eu estudaria pro ENAC começando hoje", ["A verdade: a matéria de cartório quase não se vê na faculdade. O 5 é o mais importante.", "1 Edital impresso.",
     "2 Lei 8.935 e Lei 6.015 primeiro.", "3 Questões desde o 1º dia.", "4 Um caderno só de erros.", "5 Revisar toda semana, sem falta."],
     ["libero-terno-tijolo.jpg", "libero-temporas.jpg", "viagem-paris-rua.jpg", "libero-estudio-falando.jpg", "viagem-milao-arvores.jpg", "libero-desconfiado.jpg", "libero-vibrando.jpg"],
     f"Se eu fosse começar do zero pro ENAC, seria assim. Salva e me diz em qual passo você está. {CON}")
sete(74, "Como corrigir prova mudou o jeito que eu estudo", ["A verdade: eu também decorava. O 4 virou regra.", "1 Leio o espelho antes.", "2 Procuro o verbo do comando.",
     "3 Escrevo à mão.", "4 Explico em voz alta.", "5 Erro bom é erro anotado."],
     ["libero-estudio-falando.jpg", "libero-desconfiado.jpg", "libero-temporas.jpg", "viagem-italia-patio.jpg", "libero-terno-tijolo.jpg", "libero-vibrando2.jpg", "libero-surpreso.jpg"],
     f"Do outro lado da correção a gente aprende rápido. Qual desses você já faz? {CON}")
# 75 e 76: mesma foto, contorno no meio
def mesma(n, f, tit, itens, leg, posf="center 30%", y=760):
    post(n, tit, [S(f, cont(x, y, 84 if i == 0 else 76), posf) for i, x in enumerate([tit] + itens)], leg)
mesma(75, "libero-temporas.jpg", "Do zero ao primeiro simulado em 30 dias", ["Semana 1: Ética e nada mais.", "Semana 2: Constitucional e questões.",
      "Semana 3: Civil e Processo Civil pelo que mais cai.", "Semana 4: simulado, erros e descanso.", "Não é milagre. É ordem."],
      f"Salva e começa na segunda. Em qual semana você está? {CON}", "center 30%", 900)
mesma(76, "libero-desconfiado.jpg", "Estudar com 1 hora por dia: o que eu faria", ["20 min de lei.", "30 min de questões.", "10 min anotando erro.", "Sábado: revisão.", "Domingo: vida."],
      f"Uma hora bem usada rende mais do que quatro distraídas. Quanto tempo você tem por dia? {CON}", "center 30%", 940)
# 77 e 78: de lado na mesa, contorno no terço de cima
mesma(77, "libero-terno-tijolo.jpg", "Como começar a estudar pra cartório", ["1 Descubra o que faz cada tipo de cartório.", "2 Baixe o último edital do seu estado.",
      "3 Faça 10 questões sem estudar, só pra sentir.", "4 Comece por Registros e Notas.", "5 Acompanhe a data do ENAC."], f"O primeiro passo é o mais confuso, então começa por aqui. Salva. {CON}", "center 60%", 140)
mesma(78, "libero-dormindo.jpg", "Como voltar a estudar depois de reprovar", ["1 Uma semana sem culpa.", "2 Abra a prova e classifique os erros.",
      "3 Troque o que não funcionou, não troque tudo.", "4 Marque a próxima data.", "5 Conte pra alguém."], f"Reprovar não apaga o que você já estudou. Qual passo você vai dar hoje? {CON}", "center 85%", 160)
# 79: uma foto da trajetória por slide, contorno fino à esquerda
traj = ["0547.jpg", "0561.jpg", "libero-terno-tijolo.jpg", "libero-estudio-falando.jpg", "libero-temporas.jpg", "libero-vibrando.jpg"]
t = ["Dou aula e tenho cartório. O que eu diria pra quem tem pouco tempo:", "1 Defina a hora de parar.", "2 Um tema por dia.", "3 Questão no celular vale.", "4 Diga não sem explicar.", "5 Descanso entra na agenda."]
post(79, t[0], [S(f, {"texto": wrap(x, 76 if i == 0 else 70, 860), "cor": "contorno", "tam": 76 if i == 0 else 70, "y": 900, "alinhar": "esquerda"}, "center 30%") for i, (f, x) in enumerate(zip(traj, t))],
     f"Pouco tempo pede regra clara. Qual dessas você mais precisa ouvir? {CON}")
# 80 e 81: contorno no centro
mesma(80, "libero-estudio-falando.jpg", "Coisas que ninguém te conta sobre dar aula (mas eu conto)", ["1 Você estuda mais que o aluno.", "2 A pergunta simples é a mais difícil.",
      "3 Turma quieta não é turma que entendeu.", "4 A mensagem “passei” paga a semana."], f"Dar aula é isso e mais um pouco. Professores, qual vocês acrescentariam? {CON}", "center 40%", 640)
mesma(81, "libero-terno-tijolo.jpg", "Coisas que ninguém te conta sobre assumir um cartório (mas eu conto)", ["1 No primeiro dia, você é o mais novo da sala.", "2 Tem livro mais velho que a sua família.",
      "3 Todo erro tem o seu nome.", "4 As pessoas chegam no melhor e no pior dia da vida."], f"Assumir um cartório muda a rotina inteira. Quer a parte 2? {CON}", "center 40%", 640)
# 82 e 83: três caixas pretas empilhadas no alto
def tres(n, f, frases, leg, posf):
    post(n, " ".join(frases), [S(f, [preta(x, 70 + i * 112, 54) for i, x in enumerate(frases)], posf)], leg)
tres(82, "libero-estudio-falando.jpg", ["“Você já tem emprego”", "“Pra que outro concurso?”", "“Fica quieto aí”"], f"E mesmo assim eu fui. Você já ouviu alguma dessas? {CON}", "center 60%")
tres(83, "libero-dormindo.jpg", ["“OAB é impossível”", "“Só passa quem não trabalha”", "“Desiste”"], f"Arrasta. Qual frase você já ouviu antes da OAB? {CON}", "center 90%")
# 84 e 85: frase entre aspas no meio + resposta em maiúsculas
post(84, "“Mas você só estuda…”", [S("libero-temporas.jpg", cont("“Mas você só estuda…”", 900, 90), "center 30%"),
     S("libero-terno-tijolo.jpg", [cont("“Mas você só estuda…”", 740, 70), cont("EU SÓ ESTUDO POR ENQUANTO.", 880, 96)], "center 40%")],
     f"Por enquanto. Quem também ouve isso? {CON}")
post(85, "“Tem que abrir mão de muita coisa…”", [S("libero-desconfiado.jpg", cont("“Tem que abrir mão de muita coisa…”", 920, 90), "center 30%"),
     S("libero-vibrando2.jpg", [cont("“Tem que abrir mão de muita coisa…”", 900, 66), cont("ABRI.", 1060, 150)], "center 30%")],
     f"E valeu cada uma. Do que você abriu mão? {CON}")
json.dump(P, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
print(len(P), "posts")
