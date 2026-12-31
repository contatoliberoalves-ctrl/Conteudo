"""Conteúdo da aba História, Personagens. Confere referências, parentes, fotos e atalhos e grava dados/personagens.json.
Uso, na pasta vereda/: python3 scripts/13_personagens.py [pasta com as gravuras de Doré do Projeto Gutenberg 8710]
Com a pasta, refaz também fotos/retratos.webp (um só arquivo com todos os retratos)."""
import json, os, sys
L = lambda f: json.load(open(f'dados/{f}.json')); BIB = {}
def ref(r):
    l, c, v = r.split('-')[:3]; B = BIB.setdefault(l, L(f'biblia/blj/{l}')); assert int(c) <= len(B) and int(v) <= len(B[int(c) - 1]['v']), r; return r
JOR = {j['id'] for j in L('jornadas')}; TRI = {t['id'] for t in L('trilhas')}
# retratos recortados das gravuras: chapa, centro x, centro y e altura do recorte (numa miniatura com 250 de altura)
RET = dict(adao=(2,115,165,90), eva=(2,106,152,62), caim=(3,118,132,80), abel=(3,62,205,80), noe=(5,118,112,100), abraao=(11,132,150,100), lo=(8,72,155,95), hagar=(9,122,110,130), isaque=(14,62,130,95), rebeca=(13,68,110,120), jaco=(14,95,165,95), raquel=(15,80,112,120), jose=(18,100,120,85), moises=(19,82,155,150), josue=(20,100,110,120), debora=(22,85,90,115), jael=(21,80,110,125), sansao=(26,80,118,110), dalila=(26,138,105,125), noemi=(28,132,108,110), rute=(29,115,170,95), boaz=(29,70,105,95), saul=(31,115,122,115), davi=(31,45,140,100), absalao=(34,82,125,120), salomao=(36,95,108,110), jezabel=(42,72,45,90), elias=(41,120,50,90), eliseu=(41,72,175,90), jonas=(54,118,130,85), isaias=(44,115,112,120), amos=(53,78,92,125), daniel=(49,75,100,120), ezequiel=(47,78,92,125), ester=(43,138,128,125), hama=(43,28,150,80), maria=(59,120,78,80), josen=(59,85,130,110), jesus=(66,105,92,95), pedro=(96,105,100,110), judas=(85,78,70,90), madalena=(81,105,130,110), marta=(80,105,108,95), nicodemos=(90,90,72,85), samaritana=(78,62,112,125), estevao=(94,125,155,85), paulo=(99,65,95,90))

# id | nome | quem foi | época | lado: f fé, m acertos e erros, o vilão | grupos: m mulher, r rei ou governante, p profeta, d discípulo, l líder | foto, se não há retrato
# > frase   = parágrafo   + ponto forte   - tropeço   @ momento: ref texto   & parentes e ligações: id rótulo   # para onde ir: atalho texto   * versículo
T = '''
adao|Adão|O primeiro homem|origens|m|l|
> Recebeu um jardim, uma companheira e um só limite.
= O texto brinca com o nome dele: Adão vem da adamá, o solo. Ele cuida do jardim, dá nome aos animais e percebe que nenhum deles serve de par.
= Quando come do fruto, a primeira reação é se esconder, e a segunda é culpar a mulher. Mesmo assim, Deus o procura, pergunta onde está e costura roupas para os dois.
+ Trabalhava e nomeava o mundo ao lado de Deus.
- Fugiu da pergunta e jogou a culpa em outra pessoa.
@ gen-2-7 Formado do pó da terra
@ gen-2-20 Dá nome aos animais
@ gen-3-9 Deus pergunta: onde você está?
@ gen-3-21 Recebe roupas de pele
& eva Companheira; caim Filho; abel Filho
# trilha-comeco Trilha: o começo de tudo
* gen-3-9
eva|Eva|A mãe de todos os viventes|origens|m|m|
> Ouviu a serpente e perdeu o jardim. Ganhou o nome que quer dizer vida.
= Eva é chamada de ajudadora, palavra que na Bíblia quase sempre descreve o próprio Deus socorrendo alguém. Não é um papel menor.
= Ela conversa com a serpente, acrescenta detalhes à ordem que recebeu e come. Depois enterra um filho morto pelo outro e ainda tem fé para dar à luz Sete.
+ Recomeçou depois da pior perda que uma mãe conhece.
- Trocou a palavra de Deus por uma versão mais atraente.
@ gen-2-22 Criada e levada até Adão
@ gen-3-6 Come do fruto
@ gen-3-20 Recebe o nome Eva
@ gen-4-25 O nascimento de Sete
& adao Companheiro; caim Filho; abel Filho
# trilha-comeco Trilha: o começo de tudo
* gen-3-20
caim|Caim|O primeiro assassino|origens|o||
> Deus avisou que o pecado esperava à porta. Ele abriu.
= Agricultor, filho mais velho, viu a oferta do irmão ser aceita e a dele não. Deus conversa com ele antes do crime e diz que ainda dava para dominar aquela raiva.
= Caim mata Abel no campo e responde com ironia quando Deus pergunta por ele. É mandado embora, mas leva um sinal de proteção: nem o assassino podia ser morto por vingança.
- Deixou o ciúme crescer sem dizer nada a ninguém.
- Negou responsabilidade pelo irmão.
@ gen-4-7 O aviso de Deus
@ gen-4-8 Mata Abel
@ gen-4-9 Sou eu o guardador do meu irmão?
@ gen-4-15 O sinal de proteção
& abel Irmão; adao Pai; eva Mãe
* gen-4-7
abel|Abel|O pastor que ofereceu o melhor|origens|f||
> Não diz uma palavra no texto. Mesmo assim, o sangue dele fala.
= Abel cuidava de ovelhas e levou a Deus as primeiras do rebanho. Só sabemos dele o que ofereceu e como morreu.
= O nome quer dizer sopro, a mesma palavra que Eclesiastes traduz por vaidade. Uma vida curta, que Hebreus coloca no começo da lista da fé.
+ Deu o que tinha de melhor, sem que ninguém pedisse.
@ gen-4-4 A oferta aceita
@ gen-4-10 O sangue que clama da terra
@ heb-11-4 Lembrado pela fé
& caim Irmão; adao Pai; eva Mãe
* heb-11-4
noe|Noé|O construtor da arca|origens|m|l|
> Construiu um barco longe da água porque Deus mandou.
= Num tempo de violência, Noé é descrito como justo entre os da sua geração. Ele passa anos cortando madeira para uma enchente que ninguém via chegar.
= Depois do dilúvio, a primeira coisa que faz é um altar. A segunda história é menos conhecida: planta uma vinha, se embriaga e a família se divide por causa disso.
+ Obedeceu por muito tempo sem ver resultado.
- Descuidou de si quando o perigo já tinha passado.
@ gen-6-9 Justo no meio da violência
@ gen-7-7 Entra na arca
@ gen-8-20 O altar depois da água
@ gen-9-13 O arco nas nuvens
@ gen-9-21 A embriaguez
# mapa-obra-arca Entrar na arca; trilha-comeco Trilha: o começo de tudo
* gen-6-22
abraao|Abraão|O pai da promessa|patriarcas|m|l|
> Saiu de casa aos setenta e cinco anos sem saber para onde ia.
= Deixou uma cidade rica por uma promessa: terra, descendência e bênção para todos os povos. Morreu com um filho da promessa e um único terreno, o túmulo da mulher.
= Não foi um herói sem falhas. Duas vezes, por medo, disse que Sara era sua irmã. E aceitou apressar a promessa com Hagar, o que feriu a casa toda.
+ Confiou quando só tinha a palavra de Deus.
+ Hospitaleiro, intercedeu por uma cidade que não era a sua.
- Mentiu para se proteger e expôs Sara ao perigo.
@ gen-12-1 A chamada para sair
@ gen-12-13 Diz que Sara é irmã dele
@ gen-15-6 Crê, e isso conta como justiça
@ gen-18-2 Recebe três visitantes
@ gen-22-8 No monte com Isaque
& sara Esposa; isaque Filho; hagar Mãe de Ismael; lo Sobrinho
# mapa-abraao Seguir a viagem no mapa; trilha-abraao Trilha: Abraão e a promessa
* gen-15-6
sara|Sara|A que riu da promessa|patriarcas|m|m|hebrom
> Esperou vinte e cinco anos por um filho e riu quando ouviu a data.
= Sara saiu de Ur com Abraão, enfrentou estradas, fome e palácios estrangeiros. A espera pelo filho pesou mais sobre ela do que sobre qualquer outro.
= Foi dela a ideia de usar Hagar, e foi ela quem depois a maltratou. Aos noventa anos, segura Isaque no colo e diz que Deus a fez rir.
+ Acompanhou a promessa a vida inteira, mesmo cansada.
- Descontou em Hagar a dor da própria espera.
@ gen-16-2 Entrega Hagar a Abraão
@ gen-18-12 Ri atrás da tenda
@ gen-21-6 O riso vira nome
@ gen-23-19 Sepultada em Hebrom
& abraao Marido; isaque Filho; hagar Serva
# trilha-mulheres Trilha: mulheres da Bíblia; mapa-abraao Seguir a viagem no mapa
* gen-21-6
lo|Ló|O sobrinho que escolheu pela aparência|patriarcas|m||
> Olhou para a planície verde e não perguntou quem morava lá.
= Quando os pastores brigaram, Abraão deixou o sobrinho escolher primeiro. Ló ficou com a terra bem regada e foi chegando a tenda cada vez mais perto de Sodoma.
= Recebeu bem os mensageiros, mas hesitou na hora de sair e foi puxado pela mão. A mulher olhou para trás. A história dele termina numa caverna.
+ Ofereceu casa e comida a estranhos numa cidade hostil.
- Decidiu o futuro da família só pelo lucro.
@ gen-13-10 A escolha da planície
@ gen-19-1 Recebe os mensageiros
@ gen-19-16 Puxado para fora da cidade
& abraao Tio
* gen-13-10
hagar|Hagar|A estrangeira que deu nome a Deus|patriarcas|f|m|
> Escrava, grávida e sozinha no deserto, foi a primeira pessoa a dar um nome a Deus.
= Egípcia, foi entregue a Abraão sem poder opinar. Humilhada por Sara, fugiu. À beira de um poço ouviu alguém chamá-la pelo nome, coisa que ninguém da casa faz no texto.
= Ela chama Deus de Aquele que me vê. Anos depois, expulsa com o filho e sem água, ouve a mesma voz outra vez.
+ Reconheceu Deus num lugar onde ninguém o procurava.
@ gen-16-8 De onde você vem, para onde vai?
@ gen-16-13 O Deus que me vê
@ gen-21-17 Deus ouve o menino
@ gen-21-19 O poço no deserto
& abraao Pai de Ismael; sara Senhora
# trilha-mulheres Trilha: mulheres da Bíblia
* gen-16-13
isaque|Isaque|O filho da promessa|patriarcas|m||
> Carregou a lenha do próprio sacrifício e perguntou onde estava o cordeiro.
= É o mais quieto dos patriarcas. Cava de novo os poços do pai e, quando os vizinhos brigam pela água, ele se muda e cava outro.
= Repetiu o erro de Abraão ao mentir sobre a esposa. E a preferência aberta por Esaú abriu a ferida que dividiu os filhos.
+ Preferiu recomeçar a brigar por um poço.
- Escolheu um filho favorito e deixou isso claro.
@ gen-22-7 Onde está o cordeiro?
@ gen-24-67 Casa com Rebeca
@ gen-26-22 O poço chamado Reobote
@ gen-27-22 A bênção trocada
& abraao Pai; sara Mãe; rebeca Esposa; jaco Filho
* gen-26-22
rebeca|Rebeca|A que tirou água para dez camelos|patriarcas|m|m|
> Disse sim a uma viagem sem volta em uma única palavra: vou.
= No poço, deu de beber ao viajante e depois aos dez camelos dele, trabalho de horas. Partiu no dia seguinte para casar com um homem que nunca tinha visto.
= Ouviu de Deus que o mais novo seria o maior, e resolveu garantir isso com um disfarce. Ganhou a bênção para Jacó e nunca mais viu o filho.
+ Generosa e decidida.
- Usou o engano para cumprir uma promessa que não dependia dela.
@ gen-24-19 Água para os camelos
@ gen-24-58 Eu vou
@ gen-25-23 A palavra sobre os gêmeos
@ gen-27-13 Assume o plano do disfarce
& isaque Marido; jaco Filho
# trilha-mulheres Trilha: mulheres da Bíblia
* gen-24-58
jaco|Jacó|O que lutou até o amanhecer|patriarcas|m|l|
> Nasceu segurando o calcanhar do irmão e passou meia vida tentando passar na frente.
= Comprou a primogenitura com um prato de lentilhas e roubou a bênção vestido de Esaú. Fugiu, e em Harã encontrou alguém tão esperto quanto ele: o sogro.
= Na volta, com medo do irmão, passou a noite lutando com um desconhecido. Saiu mancando e com outro nome: Israel. No dia seguinte, Esaú correu para abraçá-lo.
+ Não soltou Deus enquanto não foi abençoado.
- Enganou o pai cego e repetiu com os filhos o erro da preferência.
@ gen-25-33 Compra a primogenitura
@ gen-28-12 A escada em Betel
@ gen-32-28 O nome Israel
@ gen-33-4 O abraço de Esaú
& isaque Pai; rebeca Mãe; raquel Esposa; jose Filho
# mapa-jaco Seguir a viagem no mapa
* gen-32-26
raquel|Raquel|A pastora amada de Jacó|patriarcas|m|m|
> Jacó trabalhou sete anos por ela, e lhe pareceram poucos dias.
= Chegou ao poço com as ovelhas do pai e mudou a vida de Jacó. No dia do casamento, porém, a irmã foi posta no lugar dela, e as duas passaram a disputar o mesmo marido.
= Demorou a ter filhos e sofreu com isso. Morreu no parto de Benjamim, a caminho de Belém. Jeremias a usa como imagem da mãe que chora pelos filhos do exílio.
+ Insistiu em oração até ser ouvida.
- Levou escondidos os ídolos do pai e mentiu sobre eles.
@ gen-29-10 O encontro no poço
@ gen-30-22 Deus se lembra de Raquel
@ gen-31-34 Os ídolos na sela
@ gen-35-19 Morre perto de Belém
& jaco Marido; jose Filho
# mapa-jaco Seguir a viagem no mapa
* gen-30-22
jose|José|Do poço ao palácio|patriarcas|f|r|
> Vendido pelos irmãos, preso sem culpa, governou o Egito e salvou quem o vendeu.
= Aos dezessete anos contava os sonhos sem perceber quanto irritava os irmãos. Eles o venderam por vinte peças de prata a mercadores que iam para o Egito.
= Resistiu à mulher do patrão e foi preso por isso. Anos depois, a mesma habilidade com sonhos o levou à frente do faraó. Quando os irmãos aparecem com fome, ele chora escondido antes de se revelar.
+ Fez bem feito o trabalho que tinha, na casa, na cela e no palácio.
+ Perdoou sem fingir que nada aconteceu.
@ gen-37-28 Vendido pelos irmãos
@ gen-39-9 Recusa a mulher de Potifar
@ gen-41-41 Governa o Egito
@ gen-45-4 Eu sou José, seu irmão
@ gen-50-20 O mal que virou bem
& jaco Pai; raquel Mãe
# mapa-jose Seguir a viagem no mapa
* gen-50-20
jo|Jó|O justo que perdeu tudo|patriarcas|f||nebo
> Perdeu bens, filhos e saúde, e discutiu com Deus em vez de se afastar dele.
= Rico, respeitado e íntegro, Jó vê a vida desabar em poucos dias. Os amigos sentam com ele em silêncio por uma semana, e era o melhor que podiam ter feito. Depois começam a explicar.
= Ele rejeita as respostas prontas e exige falar com Deus. Deus fala, não explica o motivo e dá razão a Jó diante dos amigos.
+ Foi honesto na dor, sem máscara religiosa.
- No calor da discussão, falou do que não entendia, e reconheceu isso.
@ job-1-21 O Senhor deu, o Senhor tirou
@ job-2-13 Sete dias de silêncio
@ job-19-25 Eu sei que o meu Redentor vive
@ job-42-5 Agora os meus olhos te veem
# trilha-dias-dificeis Trilha: para dias difíceis
* job-42-5
moises|Moisés|O libertador que não queria ir|exodo|m|lp|
> Discutiu com Deus diante de um arbusto em chamas e perdeu.
= Salvo num cesto, criado no palácio, fugitivo por matar um egípcio, pastor por quarenta anos. Quando Deus o chama, ele apresenta cinco desculpas, uma delas a dificuldade para falar.
= Tirou o povo do Egito, recebeu a lei e intercedeu por gente que reclamava dele. Num dia de raiva bateu na rocha em vez de falar com ela, e viu a terra prometida só de longe.
+ Colocou-se entre o povo e o castigo mais de uma vez.
+ Aceitou conselho do sogro e dividiu o trabalho.
- Perdeu a paciência na hora de mostrar quem Deus era.
@ exo-2-3 O cesto no Nilo
@ exo-3-11 Quem sou eu para ir?
@ exo-14-21 O mar se abre
@ exo-32-32 Intercede pelo povo
@ num-20-11 Bate na rocha
@ deu-34-4 Vê a terra de longe
& miria Irmã; arao Irmão; josue Sucessor; farao Adversário
# mapa-exodo Seguir o caminho do êxodo; trilha-exodo Trilha: do Egito ao Sinai
* exo-33-11
miria|Miriã|A profetisa do pandeiro|exodo|m|mpl|jordao
> Vigiou um cesto no rio e, anos depois, puxou o canto do outro lado do mar.
= Ainda menina, ficou olhando o cesto e teve a ideia de oferecer a própria mãe como ama. É a primeira mulher chamada de profetisa na Bíblia.
= Mais velha, falou contra Moisés por ciúme da liderança e adoeceu. O povo inteiro parou e esperou sete dias por ela.
+ Coragem e raciocínio rápido desde criança.
- Deixou a rivalidade falar contra o irmão.
@ exo-2-7 A ideia diante da princesa
@ exo-15-20 O canto depois do mar
@ num-12-2 A queixa contra Moisés
@ num-12-15 O povo espera por ela
& moises Irmão; arao Irmão
# trilha-mulheres Trilha: mulheres da Bíblia
* exo-15-21
arao|Arão|O primeiro sumo sacerdote|exodo|m|l|sinai
> Falava bem, mas tinha dificuldade para dizer não.
= Foi a voz do irmão diante do faraó e o primeiro a entrar no lugar santíssimo. Carregava no peito doze pedras com os nomes das tribos.
= Com Moisés no monte, cedeu à pressão e fundiu o bezerro de ouro. A explicação dele é uma das mais fracas da Bíblia: joguei o ouro no fogo e saiu este bezerro.
+ Sustentou os braços de Moisés na batalha.
- Liderou seguindo a multidão.
@ exo-4-14 O irmão que sabe falar
@ exo-17-12 Sustenta os braços de Moisés
@ exo-32-24 Saiu este bezerro
@ lev-9-22 A primeira bênção sobre o povo
& moises Irmão; miria Irmã
# mapa-obra-tabernaculo Entrar no tabernáculo
* exo-32-24
farao|O faraó do Êxodo|O rei que não cedia|exodo|o|r|merneptah
> Dez vezes prometeu ou recusou. Dez vezes o Egito pagou.
= A Bíblia não diz o nome dele, e isso parece proposital: o texto registra o nome das parteiras que o enganavam, mas não o do rei.
= Usou o medo como política: trabalho forçado, depois a morte dos meninos hebreus. Prometia libertar quando sofria e voltava atrás assim que a dor passava. Entre os candidatos dos historiadores está Ramessés II.
- Arrependia-se da dor, nunca do que fez.
- Tratou pessoas como tijolos.
@ exo-1-22 A ordem contra os meninos
@ exo-5-2 Quem é o Senhor?
@ exo-8-15 O alívio e a teimosia
@ exo-14-28 O exército no mar
& moises Adversário
# trilha-exodo Trilha: do Egito ao Sinai
* exo-5-2
balaao|Balaão|O profeta de aluguel|exodo|o|p|nebo
> A jumenta viu o anjo antes dele.
= Contratado pelo rei de Moabe para amaldiçoar Israel, só conseguiu abençoar. No caminho, bateu três vezes no animal que lhe salvava a vida.
= As palavras dele são belas, mas o fim é triste: aconselhou Moabe a derrubar Israel pela sedução. O Novo Testamento o cita como exemplo de quem serve a Deus por dinheiro. Um texto achado em Deir Alla, na Jordânia, fala de um vidente com o mesmo nome.
- Queria a bênção de Deus e o pagamento do rei ao mesmo tempo.
@ num-22-28 A jumenta fala
@ num-23-8 Como amaldiçoar quem Deus não amaldiçoou?
@ num-24-17 A estrela de Jacó
@ num-31-16 O conselho contra Israel
@ 2pe-2-15 O amor ao dinheiro
* num-23-8
josue|Josué|O sucessor de Moisés|juizes|f|l|
> Quatro vezes no mesmo capítulo ouve a mesma frase: seja forte e corajoso.
= Serviu Moisés por quarenta anos e foi um dos dois espiões que voltaram confiantes. Recebeu a tarefa que o mestre não terminou.
= Atravessou o Jordão, cercou Jericó e dividiu a terra. Errou ao fazer aliança com Gibeão sem consultar Deus, e cumpriu a palavra mesmo assim. As guerras do livro dele estão entre os textos mais difíceis da Bíblia.
+ Aprendeu servindo antes de liderar.
+ Manteve a palavra dada a um inimigo que o enganou.
@ num-14-9 O espião que confiou
@ jos-1-9 Seja forte e corajoso
@ jos-6-20 Os muros de Jericó
@ jos-9-14 O erro com Gibeão
@ jos-24-15 Eu e a minha casa
& moises Mestre; raabe Aliada em Jericó
# mapa-josue Seguir a campanha no mapa; mapa-obra-jerico Ver as muralhas de Jericó
* jos-24-15
raabe|Raabe|A aliada dentro de Jericó|juizes|f|m|jerico
> Um fio vermelho na janela separou a casa dela de todas as outras.
= Prostituta e estrangeira, morava no muro da cidade. Escondeu dois espiões e fez um acordo: a vida da família inteira em troca do segredo.
= Passou a viver em Israel, casou e virou trisavó de Davi, segundo a genealogia de Mateus. Hebreus e Tiago a citam como exemplo de fé.
+ Reconheceu Deus só pelo que tinha ouvido falar.
+ Pensou na família antes de pensar em si.
@ jos-2-4 Esconde os espiões
@ jos-2-11 A confissão de Raabe
@ jos-6-25 Vive no meio de Israel
@ mat-1-5 Na família de Jesus
& josue Aliado; boaz Filho
# mapa-obra-jerico Ver a janela no muro; trilha-mulheres Trilha: mulheres da Bíblia
* jos-2-11
debora|Débora|Juíza e profetisa|juizes|f|mpl|
> Julgava o povo debaixo de uma palmeira, e um general se recusou a ir à guerra sem ela.
= É a única mulher na lista dos juízes e a única, com Samuel, descrita também como profeta. As pessoas iam até ela para que resolvesse seus casos.
= Convocou Baraque contra novecentos carros de ferro. A chuva atolou os carros no vale de Jezreel. O canto que ela compôs está entre os textos mais antigos da Bíblia.
+ Falou com clareza quando os outros hesitavam.
+ Dividiu o mérito da vitória.
@ jdg-4-4 Julga debaixo da palmeira
@ jdg-4-8 Baraque só vai com ela
@ jdg-5-7 Mãe em Israel
& jael Aliada
# mapa-debora Ver a batalha no mapa; trilha-mulheres Trilha: mulheres da Bíblia
* jdg-5-7
jael|Jael|A mulher da estaca|juizes|m|m|
> Ofereceu leite, um cobertor e um fim rápido ao general fugitivo.
= Sísera, comandante dos carros de ferro, fugiu a pé e entrou na tenda dela porque a família tinha paz com o rei dele. Pediu água e recebeu leite.
= Quando dormiu, ela o matou com uma estaca da tenda. Débora a chama de bendita. O texto não esconde a violência, nem a quebra da hospitalidade, sagrada naquele mundo.
+ Agiu quando o perigo entrou na sua casa.
- Violou a hospitalidade que tinha oferecido.
@ jdg-4-18 Convida Sísera a entrar
@ jdg-4-21 A estaca
@ jdg-5-24 Bendita entre as mulheres
& debora Aliada
# mapa-debora Ver a batalha no mapa
* jdg-5-24
gideao|Gideão|O herói escondido|juizes|m|l|tabor
> O anjo o chamou de guerreiro valente. Ele estava escondido, batendo trigo num tanque de uvas.
= O menor da família mais fraca, pede sinal atrás de sinal, e Deus tem paciência. Vai à guerra com trezentos homens, tochas, jarros e trombetas.
= Recusa ser rei, mas pede ouro e faz um objeto que o povo passa a adorar. Depois dele, um filho mata setenta irmãos para tomar o poder.
+ Obedeceu mesmo com medo.
- No sucesso, criou um ídolo dentro de casa.
@ jdg-6-12 Guerreiro valente
@ jdg-6-37 O pedaço de lã
@ jdg-7-7 Trezentos bastam
@ jdg-8-27 O objeto de ouro
# mapa-gideao Ver a batalha no mapa
* jdg-6-14
sansao|Sansão|O forte que não se governava|juizes|m|l|
> Derrubava portões, mas não resistia a uma pergunta repetida.
= Separado para Deus antes de nascer, tinha força para vencer sozinho os filisteus e usou quase toda ela em vinganças pessoais.
= Contou o segredo a Dalila, perdeu a força, os olhos e a liberdade. Preso no moinho, o cabelo voltou a crescer. A última oração dele derruba o templo inimigo sobre todos, inclusive ele.
+ No fim, lembrou a quem pedir força.
- Brincou com o limite até perdê-lo.
@ jdg-13-5 Separado antes de nascer
@ jdg-14-6 O leão
@ jdg-16-17 Conta o segredo
@ jdg-16-28 A última oração
& dalila Quem o entregou
# mapa-sansao Seguir a história no mapa
* jdg-16-28
dalila|Dalila|A que perguntou quatro vezes|juizes|o|m|
> Recebeu uma fortuna em prata para descobrir um segredo.
= Os chefes filisteus ofereceram mil e cem peças de prata cada um. Ela não escondeu muito a intenção: três vezes Sansão mentiu, e três vezes os soldados apareceram.
= Venceu pelo cansaço, dizendo que ele não a amava. O texto não conta se era filisteia nem o que foi feito dela depois.
- Vendeu a confiança de quem dormia no seu colo.
@ jdg-16-5 A oferta em prata
@ jdg-16-15 Como diz que me ama?
@ jdg-16-19 O corte do cabelo
& sansao Quem ela entregou
* jdg-16-15
noemi|Noemi|A que voltou de mãos vazias|juizes|f|m|
> Pediu para ser chamada de Amarga. Terminou com um neto no colo.
= Saiu de Belém por causa da fome e perdeu o marido e os dois filhos em Moabe. Mandou as noras de volta para casa, porque não tinha nada para oferecer.
= Rute não foi. É Noemi quem conhece os costumes e orienta a nora até o casamento com Boaz. As vizinhas dizem que aquela nora vale mais que sete filhos.
+ Pensou no futuro das noras em plena dor.
+ Disse a verdade sobre o que sentia.
@ rut-1-8 Manda as noras voltarem
@ rut-1-20 Chamem-me Mara
@ rut-3-1 Orienta Rute
@ rut-4-16 O neto no colo
& rute Nora; boaz Parente
# mapa-rute Seguir a viagem no mapa
* rut-1-20
rute|Rute|A estrangeira que ficou|juizes|f|m|
> Onde você for, eu irei.
= Viúva jovem e moabita, povo malvisto em Israel, podia ter voltado para a casa dos pais. Escolheu a sogra, o povo e o Deus dela.
= Em Belém, colheu as sobras do campo para as duas comerem. Casou com Boaz e foi bisavó do rei Davi. O livro dela é lido na festa da colheita.
+ Lealdade sem garantia nenhuma.
+ Trabalho duro, à vista de todos.
@ rut-1-16 Onde você for, eu irei
@ rut-2-3 Colhe no campo de Boaz
@ rut-3-9 O pedido na eira
@ rut-4-17 Avó de Jessé, bisavó de Davi
& noemi Sogra; boaz Marido; davi Bisneto
# mapa-rute Seguir a viagem no mapa; trilha-mulheres Trilha: mulheres da Bíblia
* rut-1-16
boaz|Boaz|O dono do campo|juizes|f||
> Mandou deixar cair espigas de propósito.
= Fazendeiro de Belém, cumprimentava os empregados com uma bênção. Percebeu Rute entre os que colhiam sobras e cuidou para que ninguém a incomodasse.
= Como parente próximo, podia resgatar a terra e o nome da família de Noemi. Fez tudo na porta da cidade, diante de testemunhas, respeitando quem tinha prioridade.
+ Generoso além do que a lei exigia.
+ Fez o certo em público e pelos caminhos certos.
@ rut-2-4 A saudação aos ceifeiros
@ rut-2-16 As espigas deixadas
@ rut-4-9 O acordo na porta da cidade
& rute Esposa; noemi Parente; raabe Mãe
# mapa-rute Ver Belém no mapa
* rut-2-12
ana|Ana|A mãe que orou em silêncio|juizes|f|m|silo
> Orava tão fundo que o sacerdote achou que estivesse bêbada.
= Sem filhos e provocada pela outra esposa do marido, Ana levou a dor ao santuário de Siló. Só os lábios se mexiam.
= Teve Samuel e cumpriu o voto: levou o menino para servir no santuário. O cântico dela, sobre um Deus que levanta o pobre do pó, reaparece séculos depois na boca de Maria.
+ Levou a mágoa a Deus, e não à rival.
+ Cumpriu a promessa mais difícil.
@ 1sa-1-10 Ora com amargura
@ 1sa-1-13 Confundida com uma bêbada
@ 1sa-1-27 Por este menino eu orava
@ 1sa-2-8 Levanta o pobre do pó
& samuel Filho
# trilha-mulheres Trilha: mulheres da Bíblia
* 1sa-1-27
samuel|Samuel|O último juiz|reino|f|pl|silo
> Ouviu o próprio nome três vezes na mesma noite até entender quem chamava.
= Criado no santuário, recebeu ainda criança uma mensagem dura contra a casa do sacerdote que o criava. Julgou Israel a vida inteira, viajando de cidade em cidade.
= Ungiu os dois primeiros reis, Saul e Davi, mesmo achando que pedir um rei era um erro. No fim, perguntou em público se tinha roubado alguém. Ninguém respondeu que sim.
+ Terminou a carreira sem dever nada a ninguém.
- Como Eli, não conseguiu corrigir os próprios filhos.
@ 1sa-3-10 Fala, porque o teu servo ouve
@ 1sa-8-7 O povo pede um rei
@ 1sa-12-3 A prestação de contas
@ 1sa-16-7 Deus vê o coração
& ana Mãe; saul Rei que ungiu; davi Rei que ungiu
* 1sa-16-7
saul|Saul|O primeiro rei|reino|m|r|
> Tinha tudo para dar certo, menos paz com o sucesso dos outros.
= Alto, bonito e humilde, estava escondido entre as bagagens no dia em que foi apresentado como rei. Começou bem, salvando uma cidade cercada.
= Depois decidiu sozinho o que valia obedecer. O ciúme de Davi ocupou o resto da vida dele: lanças, perseguições, noites sem dormir. Morreu em Gilboa, com três filhos.
+ Começou com modéstia e coragem.
- Preferiu a aprovação do povo à obediência.
- Transformou um aliado em inimigo por ciúme.
@ 1sa-10-22 Escondido na bagagem
@ 1sa-15-22 Obedecer é melhor que sacrificar
@ 1sa-18-8 O canto que virou ciúme
@ 1sa-31-4 A morte em Gilboa
& davi Genro e sucessor; jonatas Filho; samuel Profeta que o ungiu
# mapa-davi Ver a fuga de Davi no mapa
* 1sa-15-22
davi|Davi|Pastor, poeta e rei|reino|m|r|
> Venceu um gigante com uma pedra e quase perdeu tudo olhando de um terraço.
= O caçula esquecido no campo foi ungido antes dos irmãos. Tocou harpa para Saul, fugiu dele por anos e duas vezes poupou a vida de quem o caçava.
= No auge, tomou Bate-Seba e mandou matar o marido dela. Quando Natã o confrontou, não se defendeu. A família pagou caro. Quase metade dos Salmos traz o nome dele.
+ Pedia perdão sem se explicar.
+ Recusou vingança quando tinha a chance.
- Usou o poder para tomar e depois para encobrir.
- Foi um pai ausente quando os filhos se destruíam.
@ 1sa-16-12 Ungido entre os irmãos
@ 1sa-17-45 Diante de Golias
@ 1sa-24-6 Poupa Saul
@ 2sa-11-2 O terraço
@ 2sa-12-13 Pequei contra o Senhor
@ psa-51-10 Cria em mim um coração puro
& saul Sogro e perseguidor; jonatas Amigo; bateseba Esposa; absalao Filho; salomao Filho
# mapa-davi Seguir a fuga no mapa; trilha-davi Trilha: a vida de Davi
* psa-51-10
golias|Golias|O gigante de Gate|reino|o||ela
> Quarenta dias de insultos terminaram com uma pedra.
= Guerreiro filisteu coberto de bronze, desafiava Israel de manhã e à tarde no vale de Elá. Propunha decidir a guerra num duelo.
= A altura varia nos manuscritos: seis côvados e um palmo no texto hebraico, quase três metros; quatro côvados e um palmo nos mais antigos, uns dois metros. Nos dois casos, bem maior que o rapaz da funda.
- Confiou na armadura e desprezou quem não tinha uma.
@ 1sa-17-4 O desafio no vale
@ 1sa-17-43 Sou por acaso um cão?
@ 1sa-17-49 A pedra
& davi Adversário
# mapa-davi Ver o vale no mapa
* 1sa-17-43
jonatas|Jônatas|O príncipe amigo|reino|f||megido
> Era o herdeiro do trono e entregou a própria capa a quem ia ocupá-lo.
= Corajoso, atacou um posto filisteu só com o escudeiro. Quando conheceu Davi, fez com ele uma aliança e lhe deu a espada e o arco.
= Defendeu o amigo diante do pai e quase levou uma lança por isso. Mesmo assim não abandonou Saul e morreu ao lado dele. Davi cuidou do filho que ele deixou.
+ Alegrou-se com o crescimento do amigo.
+ Foi leal aos dois lados sem mentir a nenhum.
@ 1sa-14-6 Deus salva com muitos ou poucos
@ 1sa-18-4 Entrega a capa e a espada
@ 1sa-20-42 A despedida
@ 2sa-9-7 Davi cuida do filho dele
& saul Pai; davi Amigo
# mapa-davi Seguir a história no mapa
* 1sa-20-42
bateseba|Bate-Seba|A rainha que garantiu o trono|reino|f|mr|jerusalem
> O rei mandou buscá-la. O texto acusa a ele, não a ela.
= Mulher de Urias, soldado leal, foi chamada ao palácio por Davi. Engravidou, perdeu o marido por ordem do rei e depois o bebê. Natã compara a história à de um homem rico que rouba a única ovelha do pobre.
= Anos depois, é ela quem age, com Natã, para que Salomão reine. Mateus a cita na genealogia de Jesus como a que foi mulher de Urias.
+ Agiu com firmeza na hora da sucessão.
@ 2sa-11-4 Levada ao palácio
@ 2sa-11-26 Chora por Urias
@ 1ki-1-17 Lembra a promessa ao rei
@ 1ki-2-19 O trono ao lado do rei
& davi Marido; salomao Filho
# trilha-davi Trilha: a vida de Davi
* 1ki-2-19
absalao|Absalão|O filho que tomou o trono|reino|o|r|
> Conquistou o povo abraçando as pessoas na porta da cidade.
= O irmão mais velho violentou Tamar, irmã de Absalão, e Davi se irritou, mas nada fez. Absalão esperou dois anos e matou o irmão.
= Perdoado pela metade, passou quatro anos dizendo ao povo que o rei não os ouvia. Deu o golpe, e Davi fugiu descalço. Morreu preso pela cabeça num carvalho. O choro do pai é um dos trechos mais tristes da Bíblia.
+ Foi o único a se importar com o que fizeram a Tamar.
- Trocou justiça por vingança, e vingança por poder.
@ 2sa-13-22 O silêncio contra o irmão
@ 2sa-15-6 Rouba o coração do povo
@ 2sa-18-9 Preso no carvalho
@ 2sa-18-33 O choro de Davi
& davi Pai; salomao Irmão
* 2sa-18-33
salomao|Salomão|O sábio que se perdeu|reino|m|r|
> Podia pedir qualquer coisa. Pediu um coração que soubesse ouvir.
= Construiu o templo, organizou o reino e ficou famoso por julgar bem. A tradição liga a ele Provérbios, Eclesiastes e o Cântico.
= O luxo custou trabalho forçado e impostos pesados. Casou por acordos políticos e abriu altares para os deuses de cada esposa. O reino se partiu assim que ele morreu.
+ Soube o que pedir quando era jovem.
- Não viveu a sabedoria que ensinava.
@ 1ki-3-9 O pedido de Salomão
@ 1ki-3-25 O julgamento das duas mães
@ 1ki-8-27 A oração do templo
@ 1ki-11-4 O coração desviado
& davi Pai; bateseba Mãe; jeroboao Oficial que se rebelou
# mapa-obra-templo Entrar no templo; trilha-sabedoria Trilha: sabedoria
* 1ki-3-9
jeroboao|Jeroboão I|O rei dos bezerros de ouro|reinos|o|r|dan
> Teve medo de perder o povo e inventou uma religião mais perto de casa.
= Trabalhador competente de Salomão, recebeu de um profeta dez pedaços de uma capa: as dez tribos do norte. Deus lhe prometeu uma dinastia se obedecesse.
= Com medo de que o povo voltasse a Jerusalém nas festas, fez dois bezerros de ouro, em Betel e em Dã. O lugar do altar de Dã foi escavado e pode ser visitado. Quase todo rei do norte é medido pelo pecado dele.
- Usou a fé do povo para proteger o próprio cargo.
@ 1ki-11-31 A capa rasgada em doze
@ 1ki-12-28 Os dois bezerros
@ 1ki-13-4 A mão que secou
& salomao Rei que serviu
# historia-reis Ver os reis no quadro
* 1ki-12-28
elias|Elias|O profeta do fogo|reinos|f|p|
> Num dia enfrentou quatrocentos e cinquenta profetas. No outro, pediu para morrer.
= Apareceu sem apresentação diante de Acabe e anunciou a seca. Foi alimentado por corvos e por uma viúva que tinha farinha para um último pão.
= Venceu no monte Carmelo e fugiu apavorado de Jezabel. Deus não o repreendeu: deu comida, sono e depois falou num sussurro. Subiu ao céu num redemoinho.
+ Falou com reis sem medir as palavras.
- Achou que era o único que restava, e havia sete mil.
@ 1ki-17-14 A farinha da viúva
@ 1ki-18-38 O fogo no Carmelo
@ 1ki-19-4 Debaixo do arbusto
@ 1ki-19-12 A voz baixa
@ 2ki-2-11 O carro de fogo
& acabe Rei que enfrentou; jezabel Perseguidora; eliseu Discípulo
# mapa-elias Seguir as viagens no mapa
* 1ki-19-12
acabe|Acabe|O rei que se deixava levar|reinos|o|r|samaria
> Deitou de cara para a parede porque um vizinho não quis vender uma vinha.
= Foi um dos reis mais fortes do norte em política e obras. Uma inscrição assíria conta dois mil carros de guerra dele, e em Samaria acharam placas de marfim da época.
= Permitiu o culto a Baal e chamava Elias de perturbador de Israel. Deixou que Jezabel mandasse matar Nabote e depois desceu para tomar posse da vinha. Quando se humilhou, Deus adiou o castigo.
- Terceirizou o mal e ficou com o lucro.
@ 1ki-16-31 O casamento com Jezabel
@ 1ki-18-17 O perturbador de Israel
@ 1ki-21-4 Emburrado pela vinha
@ 1ki-22-34 A flecha ao acaso
& jezabel Esposa; elias Profeta que o enfrentou
# historia-reis Ver os reis no quadro
* 1ki-21-20
jezabel|Jezabel|A rainha que perseguia profetas|reinos|o|mr|
> Escreveu cartas com o selo do marido e matou um homem por uma vinha.
= Princesa fenícia de Sidom, sustentava à própria mesa centenas de profetas de Baal e Aserá, e mandou matar os do Senhor.
= Montou um julgamento falso contra Nabote, com testemunhas compradas. No dia da própria morte, pintou os olhos, arrumou o cabelo e provocou Jeú da janela.
- Usou a lei para cometer um crime.
@ 1ki-18-4 A morte dos profetas
@ 1ki-19-2 A ameaça a Elias
@ 1ki-21-8 As cartas contra Nabote
@ 2ki-9-30 Na janela
& acabe Marido; elias Perseguido
# mapa-elias Ver a história no mapa
* 1ki-21-25
eliseu|Eliseu|O profeta das coisas pequenas|reinos|f|p|
> Pediu o dobro do espírito do mestre e usou o poder em azeite, pão e um machado emprestado.
= Arava com doze juntas de bois quando Elias jogou a capa sobre ele. Cozinhou os bois com a madeira do arado, deu de comer a todos e nunca mais voltou.
= Os milagres dele ajudam gente comum: uma viúva endividada, uma mãe que perdeu o filho, um general com lepra. Conhecia também a política e orientou vários reis.
+ Percebia as necessidades de quem não tinha voz.
@ 1ki-19-21 Deixa os bois e segue Elias
@ 2ki-2-9 O pedido ao mestre
@ 2ki-4-6 O azeite da viúva
@ 2ki-5-10 A receita para Naamã
@ 2ki-6-17 Abre os olhos do rapaz
& elias Mestre; naama General curado
# mapa-elias Ver a despedida no mapa
* 2ki-6-16
naama|Naamã|O general com lepra|reinos|m|l|damasco
> Quase perdeu a cura porque ela era simples demais.
= Comandante do exército sírio, ouviu falar do profeta por uma menina israelita escrava em sua casa. Chegou com cavalos, prata e roupas de festa.
= Eliseu nem saiu à porta: mandou recado para mergulhar sete vezes no Jordão. Ele se ofendeu. Foram os servos que o convenceram. Curado, levou terra de Israel para adorar em casa.
+ Ouviu a menina e os empregados.
- Esperava um tratamento à altura do cargo.
@ 2ki-5-3 A menina que falou
@ 2ki-5-11 A ofensa
@ 2ki-5-14 Sete mergulhos
@ luk-4-27 Citado por Jesus
& eliseu Profeta que o curou
* 2ki-5-13
jonas|Jonas|O profeta que fugiu|reinos|m|p|
> Fez a pregação mais bem-sucedida da Bíblia e ficou furioso com o resultado.
= Mandado a Nínive, capital do império que aterrorizava Israel, comprou passagem para o lado oposto. A tempestade, o peixe e três dias no escuro o trouxeram de volta.
= Pregou uma frase curta e a cidade inteira mudou. Jonas sentou à sombra de uma planta, com raiva de um Deus que perdoa até inimigos. O livro termina com uma pergunta sem resposta.
+ Contou uma história em que ele mesmo sai mal.
- Queria graça para si e castigo para os outros.
@ jon-1-3 A fuga
@ jon-2-2 A oração no peixe
@ jon-3-5 Nínive acredita
@ jon-4-2 Eu sabia que és bondoso
# mapa-jonas Seguir a rota no mapa
* jon-4-11
amos|Amós|O criador de gado que virou profeta|reinos|f|p|
> Avisou que não era profeta nem filho de profeta. E falou mais alto que todos.
= Vinha de Tecoa, no sul, criava gado e cuidava de figos. Foi mandado pregar no norte rico, onde se dormia em camas de marfim enquanto o pobre era vendido por um par de sandálias.
= Expulso do santuário real, não se calou. Queria que a justiça corresse como um rio.
+ Ligou o culto ao jeito de tratar os pobres.
@ amo-2-6 O pobre por um par de sandálias
@ amo-5-24 Corra a justiça como um rio
@ amo-7-14 Eu não era profeta
# historia-reis Ver os profetas no quadro
* amo-5-24
isaias|Isaías|O profeta da corte|reinos|f|p|
> Viu Deus no trono e a primeira coisa que notou foram os próprios lábios.
= Viveu em Jerusalém sob quatro reis e tinha acesso ao palácio. Aconselhou Acaz, que não ouviu, e Ezequias, que ouviu.
= O livro fala de julgamento e de consolo, de um menino que nasceria e de um servo que sofreria pelos outros. Uma cópia de mais de dois mil anos foi achada perto do mar Morto.
+ Ofereceu-se antes de saber a tarefa.
@ isa-6-8 Eis-me aqui, envia-me
@ isa-7-14 O sinal do menino
@ isa-37-6 A palavra a Ezequias
@ isa-40-31 Subirão com asas
@ isa-53-5 O servo que sofre
& ezequias Rei que o ouviu
# mapa-senaqueribe Ver o cerco no mapa
* isa-6-8
ezequias|Ezequias|O rei que abriu a carta diante de Deus|reinos|f|r|jerusalem
> Recebeu uma carta de ameaça e a estendeu no chão do templo.
= Reabriu o templo que o pai tinha fechado e mandou cavar na rocha um túnel de mais de quinhentos metros para levar água à cidade. Dá para andar nele até hoje.
= Quando Senaqueribe cercou Jerusalém, orou e a cidade não caiu. Doente, ganhou mais quinze anos. No fim, mostrou os tesouros aos babilônios por vaidade.
+ Preparou a cidade e orou. Fez as duas coisas.
- Exibiu a riqueza a quem depois a levaria.
@ 2ki-18-5 Confiou como nenhum outro rei
@ 2ki-19-14 A carta no templo
@ 2ki-20-5 Quinze anos a mais
@ 2ki-20-20 O túnel
@ isa-39-6 O aviso sobre a Babilônia
& isaias Profeta que o aconselhou; senaqueribe Rei que o cercou
# mapa-senaqueribe Ver o cerco no mapa
* 2ki-19-19
senaqueribe|Senaqueribe|O rei que cercou Jerusalém|reinos|o|r|laquis
> Mandou gravar na parede do palácio a cidade que tomou. Sobre Jerusalém, só disse que a cercou.
= Rei da Assíria, destruiu dezenas de cidades de Judá em 701 a.C. O cerco de Laquis cobria uma sala inteira do palácio dele em Nínive, e os relevos estão hoje em Londres.
= O enviado dele gritava em hebraico, para o povo todo ouvir que nenhum deus salvaria ninguém. Nos seus registros, diz que prendeu Ezequias como um pássaro na gaiola, sem dizer que tomou a cidade.
- Comparou Deus aos ídolos que já tinha queimado.
@ 2ki-18-13 A invasão de Judá
@ 2ki-18-35 Que deus livrou a sua terra?
@ 2ki-19-35 A retirada
@ 2ki-19-37 A morte em Nínive
& ezequias Rei que ele cercou
# mapa-senaqueribe Ver a campanha no mapa
* 2ki-18-35
josias|Josias|O rei que rasgou a roupa|reinos|f|r|megido
> Aos oito anos já era rei. Aos vinte e seis, descobriu um livro que mudou o país.
= Neto do pior rei de Judá, mandou reformar o templo e os pedreiros acharam o livro da lei. Ao ouvir a leitura, rasgou a roupa e consultou a profetisa Hulda.
= Fez a maior reforma da história de Judá e uma Páscoa como não se via havia séculos. Morreu cedo, em Megido, numa batalha em que não precisava entrar.
+ Deixou-se corrigir por um texto e por uma profetisa.
- Não ouviu o aviso para ficar fora da guerra.
@ 2ki-22-1 Rei aos oito anos
@ 2ki-22-11 Rasga a roupa ao ouvir a lei
@ 2ki-23-22 A Páscoa
@ 2ch-35-22 A batalha em Megido
& jeremias Profeta do seu tempo
# historia-reis Ver os reis no quadro
* 2ki-23-25
jeremias|Jeremias|O profeta que chorava|reinos|f|p|laquis
> Pregou quarenta anos e quase ninguém ouviu.
= Chamado jovem, tentou recusar pela idade. Avisou que Jerusalém cairia, foi tratado como traidor, jogado num poço de lama e viu o rei queimar o livro dele pedaço por pedaço. Ditou tudo de novo.
= Reclamou com Deus em orações que parecem brigas. No pior momento, com a cidade cercada, comprou um terreno: sinal de que ainda se plantaria ali.
+ Continuou fiel sem ver resultado.
+ Foi sincero sobre o cansaço.
@ jer-1-6 Sou jovem demais
@ jer-20-9 Fogo nos ossos
@ jer-32-15 Compra um terreno no cerco
@ jer-36-23 O rei queima o livro
@ jer-38-6 No poço de lama
& josias Rei do seu tempo; nabucodonosor Rei que tomou a cidade
# trilha-exilio Trilha: o exílio
* jer-31-33
daniel|Daniel|O exilado que abria a janela|exilio|f|pr|
> Serviu quatro reis estrangeiros sem deixar de orar virado para casa.
= Levado adolescente para a Babilônia, aprendeu a língua, ganhou outro nome e aceitou o emprego. No prato, pôs um limite.
= Interpretou sonhos que ninguém queria explicar ao rei. Já idoso, uma lei proibiu orar. Ele abriu a janela como sempre e foi parar na cova dos leões.
+ Soube em que ceder e em que não.
+ Era tão correto que só acharam contra ele a fé.
@ dan-1-8 O limite no prato
@ dan-2-28 Há um Deus que revela
@ dan-5-25 A escrita na parede
@ dan-6-10 A janela aberta
@ dan-6-22 A boca dos leões
& nabucodonosor Rei que serviu; ezequiel Profeta do mesmo exílio
# trilha-exilio Trilha: o exílio; mapa-obra-babilonia Ver a porta de Babilônia
* dan-6-10
nabucodonosor|Nabucodonosor|O senhor da Babilônia|exilio|m|r|ishtar
> Destruiu Jerusalém e terminou comendo capim.
= Transformou a Babilônia na maior cidade do seu tempo. Milhares de tijolos ainda trazem o nome dele. Em 586 a.C., queimou o templo e levou o povo.
= Construiu uma estátua de ouro e jogou no fogo quem não se curvou. Depois, no auge do orgulho, perdeu a razão e viveu entre animais. O texto diz que, ao olhar para o céu, voltou a si e reconheceu Deus.
+ No fim, admitiu que não era o centro do mundo.
- Exigia ser adorado.
@ 2ki-25-9 O templo queimado
@ dan-3-25 O quarto homem no fogo
@ dan-4-30 Não é esta a grande Babilônia?
@ dan-4-34 Levanta os olhos ao céu
& daniel Conselheiro; jeremias Profeta que o anunciou
# mapa-exilio Ver o caminho do exílio; mapa-obra-babilonia Ver a porta de Babilônia
* dan-4-34
ezequiel|Ezequiel|O profeta das visões|exilio|f|p|
> Viu um vale de ossos e respondeu: Senhor, tu é que sabes.
= Sacerdote sem templo, morava entre os exilados à beira de um canal na Babilônia. Pregava com o corpo: deitou meses de um lado só, raspou o cabelo, fez uma maquete do cerco.
= Perdeu a esposa e não pôde chorar em público. Depois da queda da cidade, a mensagem mudou para esperança: um coração novo, ossos que se levantam, água saindo do templo.
+ Falou a língua de quem tinha parado de ouvir.
@ ezk-1-1 As visões à beira do canal
@ ezk-24-18 A morte da esposa
@ ezk-36-26 Um coração novo
@ ezk-37-3 Estes ossos podem viver?
& daniel Do mesmo exílio
# mapa-exilio Ver o caminho do exílio; trilha-exilio Trilha: o exílio
* ezk-36-26
ciro|Ciro|O rei persa que libertou|volta|f|r|ciro
> Um estrangeiro que não conhecia Deus é chamado de ungido.
= Fundador do império persa, tomou a Babilônia em 539 a.C. quase sem luta e deixou os povos exilados voltarem para casa. Um cilindro de barro no Museu Britânico conta essa política com as palavras dele.
= Isaías o chama pelo nome e usa para ele a mesma palavra de Messias. Devolveu os utensílios do templo e mandou reconstruir a casa.
+ Usou o poder para devolver, e não para tomar.
@ isa-45-1 Chamado de ungido
@ ezr-1-2 O decreto
@ ezr-1-7 Devolve os utensílios
# mapa-exilio Ver a volta no mapa; trilha-exilio Trilha: o exílio
* isa-45-4
ester|Ester|A rainha que arriscou a vida|volta|f|mr|
> Entrou sem ser chamada numa sala em que isso dava pena de morte.
= Órfã judia criada pelo primo Mordecai, foi levada ao palácio persa num concurso que não escolheu. Guardou em segredo a origem.
= Quando Hamã conseguiu um decreto contra o povo dela, jejuou três dias e foi ao rei. Usou dois jantares, paciência e a hora certa. O livro não cita o nome de Deus nenhuma vez.
+ Juntou coragem e estratégia.
@ est-2-17 Escolhida rainha
@ est-4-14 Para um tempo como este
@ est-4-16 Se eu morrer, morri
@ est-7-6 Denuncia Hamã
& mordecai Primo que a criou; hama Inimigo
# trilha-mulheres Trilha: mulheres da Bíblia
* est-4-14
mordecai|Mordecai|O primo que não se curvou|volta|f|l|persepolis
> Ficou de pé quando todos se ajoelhavam.
= Trabalhava na porta do palácio e todos os dias passava para saber da prima. Descobriu um plano para matar o rei e avisou. Ninguém agradeceu.
= Recusou curvar-se a Hamã, e o ódio pessoal virou decreto contra um povo inteiro. Numa noite sem sono, o rei mandou ler os registros e lembrou da dívida.
+ Cuidou de Ester e disse a ela a verdade difícil.
@ est-2-7 Cria a prima órfã
@ est-3-2 Não se curva
@ est-6-1 A noite sem sono do rei
@ est-10-3 O segundo no reino
& ester Prima; hama Inimigo
* est-3-2
hama|Hamã|O ministro do decreto|volta|o|r|
> Preparou uma forca para um homem e acabou nela.
= Segundo no império persa, tinha dinheiro, filhos e poder. Nada disso lhe bastava enquanto um homem na porta não se levantasse para ele.
= Convenceu o rei a marcar um dia para matar todos os judeus. Achou que a homenagem do rei era para ele e teve de puxar o cavalo de Mordecai pelas ruas.
- Transformou uma ofensa pessoal em ódio a um povo.
@ est-3-6 O plano contra todos
@ est-5-13 Nada disso me satisfaz
@ est-6-6 A quem o rei quer honrar?
@ est-7-10 A própria forca
& ester Quem o denunciou; mordecai Alvo
* est-5-13
neemias|Neemias|O construtor do muro|volta|f|l|jerusalem
> Terminou em cinquenta e dois dias um muro que estava no chão havia mais de um século.
= Servia vinho ao rei da Pérsia, cargo de muita confiança. Ao saber do estado de Jerusalém, chorou, jejuou e pediu licença, material e cartas de recomendação.
= Examinou o muro de noite, dividiu a obra por famílias e trabalhou com a espada na cinta. Também mandou devolver terras tomadas dos pobres e abriu mão do salário.
+ Orava e planejava com o mesmo cuidado.
+ Não se deixou distrair pelos adversários.
@ neh-1-4 Chora pela cidade
@ neh-2-13 A inspeção noturna
@ neh-4-17 Uma mão na obra, outra na arma
@ neh-5-11 Devolvam as terras
@ neh-6-15 O muro pronto
# trilha-exilio Trilha: o exílio
* neh-6-3
maria|Maria|A mãe de Jesus|jesus|f|md|
> Fez uma pergunta prática ao anjo e depois disse sim.
= Uma jovem de Nazaré, aldeia sem importância, prometida a um carpinteiro. O sim podia lhe custar o casamento e a reputação.
= Guardava no coração o que não entendia. Procurou o filho perdido por três dias, pediu ajuda quando faltou vinho e ficou de pé junto à cruz. Depois da ressurreição, está com os discípulos em oração.
+ Aceitou sem ter todas as respostas.
+ Permaneceu quando quase todos fugiram.
@ luk-1-38 O sim ao anjo
@ luk-1-46 O cântico
@ luk-2-19 Guardava tudo no coração
@ jhn-2-5 Façam o que ele disser
@ jhn-19-25 Junto à cruz
& jesus Filho; josen Marido
# mapa-nascimento Ver a viagem no mapa; mapa-obra-manjedoura Entrar na casa em Belém
* luk-1-38
josen|José de Nazaré|O carpinteiro justo|jesus|f||
> Não fala nenhuma frase nos evangelhos. Levanta e faz.
= Quando soube da gravidez, decidiu separar-se em segredo para não expor Maria. Um sonho mudou o plano.
= Levou a família a Belém, fugiu à noite para o Egito e voltou para Nazaré. Ensinou o ofício a Jesus, conhecido como o filho do carpinteiro. Some da história antes da vida pública do filho.
+ Escolheu a misericórdia antes de entender o que acontecia.
@ mat-1-19 Justo e discreto
@ mat-1-24 Acorda e obedece
@ mat-2-14 A fuga para o Egito
@ mat-13-55 O filho do carpinteiro
& maria Esposa; jesus Filho; herodes Quem os perseguiu
# mapa-nascimento Ver a viagem no mapa
* mat-1-19
herodes|Herodes, o Grande|O rei que temia um bebê|jesus|o|r|obra-herodes
> Reformou o templo de Deus e tentou matar o Messias.
= Rei da Judeia com apoio de Roma, foi um dos grandes construtores da Antiguidade: Cesareia, Massada, Herodium e o templo ampliado que Jesus conheceu.
= Era também desconfiado a ponto de mandar matar a esposa e três filhos. Quando os magos perguntaram pelo rei dos judeus recém-nascido, fingiu querer adorá-lo e ordenou a morte dos meninos de Belém.
- Via em todo mundo uma ameaça ao trono.
@ mat-2-3 Perturbado pela notícia
@ mat-2-8 A mentira aos magos
@ mat-2-16 Os meninos de Belém
& josen Perseguido
# mapa-obra-herodes Entrar no templo de Herodes
* mat-2-16
batista|João Batista|A voz no deserto|jesus|f|p|jordao
> Quando perguntaram se era o Messias, respondeu que não. Três vezes.
= Filho de um casal idoso e parente de Jesus, vivia no deserto com roupa de pelo de camelo. Batizava no Jordão e mandava dividir a túnica, cobrar só o devido e não abusar do cargo.
= Perdeu seguidores para Jesus e achou bom. Preso por criticar o casamento de Herodes Antipas, mandou perguntar se Jesus era mesmo o esperado. Foi morto por causa de uma promessa feita numa festa.
+ Sabia que não era o centro da história.
+ Teve dúvida e levou a pergunta a quem podia responder.
@ luk-3-11 Quem tem duas túnicas
@ jhn-1-29 Eis o Cordeiro
@ jhn-3-30 Que ele cresça
@ mat-11-3 És tu o que havia de vir?
@ mrk-6-27 A morte na prisão
& jesus Parente
# mapa-jesus Ver o batismo no mapa
* jhn-3-30
jesus|Jesus|O centro da história|jesus|f|l|
> Tocava em quem ninguém tocava e comia com quem ninguém convidava.
= Cresceu em Nazaré, trabalhou com as mãos e, por volta dos trinta anos, saiu pelas aldeias da Galileia anunciando que o reino de Deus tinha chegado. Ensinava com histórias de sementes, moedas e filhos perdidos.
= Curava, perdoava e discutia com os religiosos. Lavou os pés dos amigos na véspera de morrer. Crucificado sob Pôncio Pilatos, foi visto vivo pelos discípulos no terceiro dia. Os evangelhos o apresentam como o Filho de Deus.
+ Fazia o que ensinava.
@ luk-4-18 O anúncio em Nazaré
@ mat-5-3 O sermão do monte
@ jhn-13-5 Lava os pés dos amigos
@ luk-23-34 Pai, perdoa-lhes
@ jhn-20-16 Chama Maria pelo nome
& maria Mãe; pedro Discípulo; batista Parente; judas Quem o entregou
# mapa-jesus Seguir as viagens no mapa; trilha-jesus Trilha: andar com Jesus
* jhn-14-6
pedro|Pedro|O pescador que afundou e voltou|jesus|m|dl|
> Andou sobre a água, afundou, cortou uma orelha, negou três vezes. E liderou a igreja.
= Pescador em Cafarnaum, casado, falava antes de pensar. Foi o primeiro a dizer quem Jesus era e, minutos depois, levou a bronca mais dura.
= Na noite da prisão jurou que não o conhecia. Na praia, Jesus perguntou três vezes se ele o amava e lhe confiou as ovelhas. Em Pentecostes, é ele quem se levanta para falar.
+ Voltou depois da vergonha.
- Prometeu mais do que conseguia cumprir.
- Em Antioquia, afastou-se dos não judeus por medo da opinião dos outros.
@ mat-14-29 Sobre as águas
@ mat-16-16 Tu és o Cristo
@ luk-22-61 O olhar de Jesus
@ jhn-21-17 Você me ama?
@ act-2-14 O discurso em Pentecostes
@ gal-2-11 Corrigido por Paulo
& jesus Mestre; joao Companheiro; paulo Quem o corrigiu; cornelio Quem batizou
# mapa-lago Ver o lago no mapa; mapa-obra-barco Entrar num barco da Galileia
* jhn-21-17
joao|João|O filho do trovão|jesus|m|d|patmos
> Quis mandar descer fogo sobre uma aldeia. Terminou escrevendo sobre amor.
= Pescador como o irmão Tiago, ganhou de Jesus o apelido de filho do trovão. Pediu um lugar de honra no reino e ouviu falar de servir.
= Ficou junto à cruz e recebeu Maria em casa. A tradição liga a ele o quarto evangelho, três cartas e o Apocalipse, escrito na ilha de Patmos.
+ Ficou perto até o fim.
- Queria grandeza antes de entender o caminho.
@ mrk-3-17 Filhos do trovão
@ luk-9-54 Fogo do céu
@ jhn-19-27 Recebe Maria
@ 1jn-4-8 Deus é amor
@ rev-1-9 Na ilha de Patmos
& jesus Mestre; pedro Companheiro
# mapa-sete Ver as sete igrejas no mapa
* 1jn-4-8
mateus|Mateus|O cobrador que largou a mesa|jesus|f|d|galileia
> Levantou da mesa de impostos e deu uma festa.
= Cobrava taxas para o governo, trabalho visto como traição e roubo. Jesus passou, disse duas palavras e ele deixou tudo.
= O primeiro convite que fez foi para um jantar com outros cobradores. A reclamação dos religiosos rendeu a frase sobre os que precisam de médico. A tradição atribui a ele o primeiro evangelho.
+ Apresentou logo os amigos a Jesus.
@ mat-9-9 Siga-me
@ mat-9-10 A mesa cheia
@ mat-9-12 Quem precisa de médico
@ act-1-13 Entre os que oram
& jesus Mestre
# mapa-lago Ver Cafarnaum no mapa
* mat-9-9
tome|Tomé|O que quis tocar|jesus|m|d|galileia
> Ficou conhecido pela dúvida. Pouca gente lembra da coragem.
= Quando Jesus decidiu voltar à Judeia, onde queriam matá-lo, foi Tomé quem disse: vamos também, para morrer com ele.
= Não estava na sala quando os outros viram Jesus vivo, e disse que só acreditaria tocando. Oito dias depois, a resposta dele é a declaração mais forte do evangelho: meu Senhor e meu Deus. Cristãos da Índia contam que ele chegou até lá.
+ Fazia as perguntas que os outros calavam.
- Isolou-se do grupo na hora da dor.
@ jhn-11-16 Vamos morrer com ele
@ jhn-14-5 Não sabemos para onde vais
@ jhn-20-25 Se eu não tocar
@ jhn-20-28 Meu Senhor e meu Deus
& jesus Mestre
* jhn-20-28
judas|Judas Iscariotes|O que o entregou|jesus|o|d|
> Cuidava da bolsa do grupo e vendeu o mestre por trinta moedas.
= Andou três anos com Jesus, foi enviado com os outros e sentou à mesma mesa na última noite. João conta que tirava dinheiro da bolsa.
= Combinou um beijo como sinal. Depois, tomado de remorso, devolveu a prata e disse que tinha traído sangue inocente. Os sacerdotes não quiseram saber. Pedro também falhou naquela noite; a diferença é que voltou.
- Deixou uma pequena desonestidade crescer.
- Carregou o remorso sozinho.
@ jhn-12-6 A bolsa do grupo
@ mat-26-15 Trinta moedas de prata
@ luk-22-48 O beijo
@ mat-27-4 Traí sangue inocente
& jesus Mestre; caifas Quem pagou; pedro Colega
# mapa-ultima Ver a última semana no mapa
* mat-27-4
madalena|Maria Madalena|A primeira a ver|jesus|f|md|
> Todos foram embora do jardim. Ela ficou chorando, e por isso viu.
= Vinha de Magdala, cidade de pesca à beira do lago. Jesus a libertou de sete demônios, e ela passou a sustentar o grupo com outras mulheres. A Bíblia não diz que era prostituta: essa ideia é de um sermão do século VI.
= Esteve na cruz, no enterro e no túmulo vazio. Confundiu Jesus com o jardineiro até ouvir o próprio nome. Foi a primeira a dar a notícia.
+ Ficou quando ficar não parecia ter sentido.
@ luk-8-2 Libertada e discípula
@ mrk-15-40 Perto da cruz
@ jhn-20-16 Ouve o próprio nome
@ jhn-20-18 Eu vi o Senhor
& jesus Mestre
# mapa-obra-sepulcro Entrar no jardim do sepulcro; trilha-mulheres Trilha: mulheres da Bíblia
* jhn-20-18
marta|Marta|A dona da casa de Betânia|jesus|f|md|
> Reclamou da louça e, no pior dia, fez uma das maiores declarações de fé.
= Recebia Jesus em casa com os irmãos Maria e Lázaro. Ocupada com tudo, pediu que ele mandasse a irmã ajudar, e ouviu que andava aflita com muitas coisas.
= Quando Lázaro morreu, correu ao encontro de Jesus na estrada e disse o que sentia: se estivesses aqui. Na mesma conversa, declarou que ele era o Cristo.
+ Falava com Jesus com franqueza.
- Deixou o serviço engolir a visita.
@ luk-10-41 Aflita com muitas coisas
@ jhn-11-21 Se estivesses aqui
@ jhn-11-27 Eu creio que és o Cristo
@ jhn-12-2 Servindo outra vez
& jesus Hóspede
# trilha-mulheres Trilha: mulheres da Bíblia
* jhn-11-27
nicodemos|Nicodemos|O mestre que foi de noite|jesus|m|dl|
> Chegou no escuro com perguntas e voltou de dia com trinta quilos de perfume.
= Fariseu e membro do conselho, procurou Jesus à noite, talvez para não ser visto. Ouviu que precisava nascer de novo e não entendeu.
= Aos poucos se expôs: pediu um julgamento justo diante dos colegas e, quando os discípulos tinham sumido, ajudou a enterrar o corpo com mirra e aloés dignos de um rei.
+ Teve a humildade de perguntar o básico.
- Demorou para ser visto ao lado de Jesus.
@ jhn-3-2 A visita à noite
@ jhn-3-4 Como nascer sendo velho?
@ jhn-7-51 A defesa no conselho
@ jhn-19-39 O enterro
& jesus Mestre
* jhn-3-3
samaritana|A mulher samaritana|A que esqueceu o cântaro|jesus|f|m|
> Foi buscar água ao meio-dia e voltou com uma cidade inteira.
= Tinha três motivos para não ouvir um pedido de Jesus: era mulher, samaritana e malfalada. Ele pediu água e puxou uma das conversas mais longas dos evangelhos.
= Ela pergunta sobre poço, água e lugar de culto. É a primeira pessoa a quem, em João, Jesus diz claramente que é o Messias. Largou o cântaro e foi chamar a cidade.
+ Falou da própria história sem se esconder.
@ jhn-4-7 Dê-me de beber
@ jhn-4-18 Cinco maridos
@ jhn-4-26 Sou eu, que falo com você
@ jhn-4-29 Venham ver
& jesus Quem pediu água
# trilha-jesus Trilha: andar com Jesus
* jhn-4-14
zaqueu|Zaqueu|O baixinho na árvore|jesus|m||jerico
> Subiu numa árvore para ver sem ser visto. Jesus parou embaixo.
= Chefe dos cobradores em Jericó, rico à custa dos vizinhos. Correu e trepou numa figueira, coisa que homem importante não fazia.
= Jesus se convidou para a casa dele antes de qualquer promessa. Zaqueu respondeu com números: metade dos bens aos pobres e quatro vezes o que tivesse roubado.
+ Mostrou a mudança no bolso.
- Enriqueceu cobrando além do devido.
@ luk-19-4 Na figueira
@ luk-19-5 Hoje fico na sua casa
@ luk-19-8 A devolução
@ luk-19-10 Veio buscar o perdido
& jesus Hóspede
* luk-19-8
caifas|Caifás|O sumo sacerdote que decidiu|jesus|o|r|caifas
> Achou melhor que morresse um do que correr risco com Roma.
= Sumo sacerdote por dezoito anos, tempo enorme para um cargo que Roma trocava à vontade. Sabia negociar e tinha medo de tumulto.
= Presidiu o interrogatório de Jesus, rasgou a roupa e o entregou a Pilatos. Em 1990, acharam em Jerusalém uma caixa de ossos trabalhada com o nome da família dele.
- Protegeu a instituição à custa de um inocente.
@ jhn-11-50 Melhor que morra um
@ mat-26-65 Rasga a roupa
@ act-4-6 Interroga Pedro e João
& jesus Quem condenou; pilatos Governador; judas Quem pagou
# mapa-ultima Ver a última semana no mapa
* jhn-11-50
pilatos|Pôncio Pilatos|O governador que lavou as mãos|jesus|o|r|pilatos
> Disse que não achava culpa nele. Assinou mesmo assim.
= Governou a Judeia por dez anos com mão pesada. Uma pedra achada em Cesareia em 1961 traz o nome e o cargo dele.
= Percebeu que era inveja, tentou trocar Jesus por Barrabás e recebeu um recado da esposa para não se meter. Quando ouviu que perderia a amizade de César, lavou as mãos diante do povo.
- Sabia o que era justo e teve medo do custo.
@ jhn-18-38 O que é a verdade?
@ mat-27-19 O recado da esposa
@ mat-27-24 Lava as mãos
@ jhn-19-12 A amizade de César
& jesus Quem condenou; caifas Quem o pressionou
# mapa-ultima Ver a última semana no mapa
* mat-27-24
estevao|Estêvão|O primeiro mártir|igreja|f|d|
> Morreu pedindo que não cobrassem aquilo de quem atirava as pedras.
= Um dos sete escolhidos para cuidar da comida das viúvas, serviço que parecia simples e exigia gente de confiança.
= Acusado por testemunhas falsas, contou a história de Israel inteira e disse ao conselho o que ele não queria ouvir. Entre os que assistiam estava um rapaz chamado Saulo, guardando as capas.
+ Repetiu na morte as palavras de Jesus.
@ act-6-5 Escolhido para servir
@ act-7-55 Vê o céu aberto
@ act-7-60 Não os culpes
& paulo Quem assistiu à morte
* act-7-60
ananias|Ananias e Safira|O casal da oferta pela metade|igreja|o|m|jerusalem
> Ninguém pediu tudo. Eles disseram que era tudo.
= Venderam um terreno, guardaram parte do dinheiro e apresentaram o resto como se fosse o valor inteiro. Pedro deixa claro que podiam ter ficado com ele.
= O problema foi comprar fama com uma mentira. Os dois caem mortos, um depois do outro, num dos episódios mais duros de Atos.
- Quiseram parecer generosos mais do que ser.
@ act-5-2 Guardam parte do dinheiro
@ act-5-4 Era seu, não era?
@ act-5-9 Combinaram entre si
& pedro Quem os questionou
* act-5-4
cornelio|Cornélio|O centurião que orava|igreja|f|l|aqueduto
> Um oficial romano reuniu a família para ouvir um pescador judeu.
= Comandava cem soldados em Cesareia, sede do governo romano. Orava, ajudava os pobres e respeitava o Deus de Israel sem ser judeu.
= Uma visão o mandou chamar Pedro, que ao mesmo tempo teve a sua, sobre comidas impuras. Pedro entrou na casa de um estrangeiro, coisa que não fazia, e a igreja se abriu aos outros povos.
+ Buscava a Deus com o que sabia.
@ act-10-2 Orava e ajudava
@ act-10-28 Pedro entra na casa
@ act-10-34 Deus não trata com parcialidade
@ act-10-44 O Espírito sobre todos
& pedro Quem chamou
* act-10-34
barnabe|Barnabé|O que dava crédito às pessoas|igreja|f|dl|aqueduto
> O apelido dele quer dizer filho do encorajamento.
= Vendeu um campo e deu o dinheiro. Quando todos tinham medo de Saulo, foi ele quem o levou aos apóstolos e garantiu a mudança.
= Viajou com Paulo pela Ásia Menor. Os dois brigaram feio por causa de João Marcos, que tinha desistido no meio da viagem. Barnabé quis dar outra chance, e anos depois Paulo pediu Marcos de volta.
+ Apostou em quem os outros descartavam.
@ act-4-36 Filho do encorajamento
@ act-9-27 Apresenta Saulo
@ act-11-25 Busca Saulo em Tarso
@ act-15-39 A separação por Marcos
& paulo Companheiro de viagem
# mapa-paulo1 Ver a primeira viagem no mapa
* act-11-24
paulo|Paulo|De perseguidor a apóstolo|igreja|m|dl|
> Caiu no caminho de Damasco e se levantou do outro lado.
= Fariseu culto, cidadão romano, fazia tendas para viver. Perseguia a igreja com convicção até ouvir a pergunta: por que você me persegue?
= Andou milhares de quilômetros, foi preso, açoitado e naufragou. Fundou comunidades e escreveu cartas para elas, treze com o nome dele no Novo Testamento. Tinha gênio forte e um espinho que nunca foi tirado.
+ Contava as próprias fraquezas sem vergonha.
+ Virou judeu com judeus e grego com gregos.
- Antes, usou a religião para ferir pessoas.
@ act-8-3 Persegue a igreja
@ act-9-4 A voz no caminho
@ act-16-25 Canta na prisão
@ act-17-23 No Areópago
@ 2co-12-9 A minha graça basta
@ 2ti-4-7 Combati o bom combate
& barnabe Companheiro; timoteo Discípulo; lidia Anfitriã; priscila Sócia de tendas; estevao Cuja morte viu
# mapa-paulo1 Seguir a primeira viagem; trilha-paulo Trilha: Paulo
* 2co-12-9
timoteo|Timóteo|O jovem que Paulo chamava de filho|igreja|f|dl|efeso
> Tímido, de estômago fraco, ficou com uma das igrejas mais difíceis.
= Filho de mãe judia e pai grego, aprendeu as Escrituras com a mãe Eunice e a avó Loide. Paulo o levou na segunda viagem.
= Foi mandado a lugares complicados e ficou em Éfeso para organizar a igreja. As duas cartas para ele misturam instrução e afeto, com um pedido no fim: venha logo e traga a capa.
+ Cuidava dos outros com interesse de verdade.
- Precisava ser lembrado de não ter medo.
@ act-16-1 Paulo o encontra em Listra
@ php-2-20 Ninguém se interessa como ele
@ 1ti-4-12 Ninguém despreze a sua juventude
@ 2ti-1-5 A fé da avó e da mãe
@ 2ti-4-13 Traga a capa
& paulo Mestre
# mapa-paulo2 Ver a segunda viagem no mapa
* 1ti-4-12
lidia|Lídia|A comerciante de púrpura|igreja|f|m|filipos
> A primeira igreja da Europa se reuniu na casa de uma empresária.
= Vinha de Tiatira, terra de tintureiros, e vendia tecido de púrpura, artigo de luxo. Ouviu Paulo num grupo de mulheres que orava à beira do rio, em Filipos.
= Creu, foi batizada com a família e insistiu para que os viajantes ficassem na casa dela. Quando saíram da prisão, foi para lá que voltaram.
+ Pôs casa e recursos a serviço de todos.
@ act-16-14 O coração aberto
@ act-16-15 Fiquem na minha casa
@ act-16-40 A casa depois da prisão
& paulo Hóspede
# mapa-paulo2 Ver a segunda viagem no mapa; trilha-mulheres Trilha: mulheres da Bíblia
* act-16-15
priscila|Priscila e Áquila|O casal das tendas|igreja|f|md|corinto-g
> Expulsos de Roma, abriram a oficina e a casa em três cidades.
= Judeus expulsos de Roma pelo imperador Cláudio, faziam tendas em Corinto e deram emprego e teto a Paulo.
= Em Éfeso, ouviram Apolo falar bem, mas com lacunas. Chamaram-no de lado e explicaram melhor, sem humilhar. Quase sempre o nome dela vem primeiro, o que era raro. Paulo diz que arriscaram o pescoço por ele.
+ Ensinaram em particular quem falava em público.
@ act-18-2 Tendas em Corinto
@ act-18-26 Explicam a Apolo
@ rom-16-3 Arriscaram a vida
@ 1co-16-19 A igreja na casa deles
& paulo Sócio de tendas
# mapa-paulo2 Ver a segunda viagem no mapa
* rom-16-4
lucas|Lucas|O médico que investigou|igreja|f|d|areopago
> Ouviu as testemunhas, pôs em ordem e escreveu um quarto do Novo Testamento.
= Médico, provavelmente não judeu, companheiro de Paulo. Em Atos, a narrativa passa de eles para nós quando ele embarca.
= O evangelho dele repara em quem costuma ser esquecido: mulheres, pobres, samaritanos, crianças. No fim da vida de Paulo, uma linha basta: só Lucas está comigo.
+ Pesquisou antes de escrever.
+ Ficou até o fim.
@ luk-1-3 A investigação cuidadosa
@ act-16-10 O primeiro nós
@ col-4-14 O médico amado
@ 2ti-4-11 Só Lucas está comigo
& paulo Companheiro
# mapa-paulo3 Ver a viagem a Roma no mapa
* luk-1-3
'''
EP = dict(origens='Origens', patriarcas='Patriarcas', exodo='Êxodo', juizes='Terra e juízes', reino='Reino unido', reinos='Dois reinos', exilio='Exílio', volta='A volta', jesus='Tempo de Jesus', igreja='Primeiras igrejas')
P = []
for l in T.strip().split('\n'):
    if l[0] in '>=+-@&#*' and l[1] == ' ':
        p, x = P[-1], l[2:].strip()
        if l[0] == '>': p['fr'] = x
        elif l[0] == '=': p['tx'].append(x)
        elif l[0] == '+': p['mais'].append(x)
        elif l[0] == '-': p['menos'].append(x)
        elif l[0] == '@': r, _, t = x.partition(' '); p['mo'].append([ref(r), t])
        elif l[0] == '&': p['li'] = [y.strip().split(' ', 1) for y in x.split(';')]
        elif l[0] == '#': p['ir'] = [y.strip().split(' ', 1) for y in x.split(';')]
        elif l[0] == '*': p['v'] = ref(x)
    else:
        i, n, q, e, s, g, f = l.split('|'); assert e in EP and s in 'fmo', l
        P.append(dict(id=i, n=n, q=q, e=e, s=s, g=g, f=f, fr='', tx=[], mais=[], menos=[], mo=[], li=[], ir=[], v=''))
IDS = {p['id'] for p in P}; assert len(IDS) == len(P)
OBR = 'tabernaculo arca templo herodes babel casa sinagoga barco sepulcro jerico babilonia betesda manjedoura navio teatro'.split(); R = list(RET)
for p in P:
    assert p['fr'] and len(p['tx']) == 2 and len(p['mo']) > 2 and p['v'], p['id']
    for i, _ in p['li']: assert i in IDS, (p['id'], i)
    for h, _ in p['ir']:
        a, _, b = h.partition('-'); assert (a == 'trilha' and b in TRI) or h == 'historia-reis' or (a == 'mapa' and (b in JOR or b[:5] == 'obra-' and b[5:] in OBR)), h
    if p['f']: assert os.path.exists(f"fotos/{p['f']}.webp"), p['f']
    else: p['r'] = R.index(p['id'])
    for k in ('f', 'mais', 'menos', 'li', 'ir'):
        if not p[k]: del p[k]
json.dump({'ep': EP, 'p': P}, open('dados/personagens.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(P), 'personagens,', os.path.getsize('dados/personagens.json') // 1024, 'KB,', len(R), 'retratos; sem uso:', [k for k in R if k not in IDS])
if len(sys.argv) > 1:
    from PIL import Image, ImageFilter, ImageOps
    A, B, C = 288, 360, 8; F = Image.new('L', (C * A, -(-len(R) // C) * B))
    for i, k in enumerate(R):
        n, x, y, h = RET[k]; m = Image.open(f'{sys.argv[1]}/{n:03d}.jpg').convert('L'); m = ImageOps.autocontrast(m, cutoff=(1.2, 1.5)).point(lambda v: int(255 * (v / 255) ** .8)); e = m.height / (250 if m.height > m.width * .84 else 296 * m.height / m.width); w = h * .8
        x0 = min(max(5, x - w / 2), m.width / e - w - 4); y0 = min(max(5, y - h / 2), m.height / e - h - 4)
        F.paste(ImageOps.autocontrast(m.crop([int(v * e) for v in (x0, y0, x0 + w, y0 + h)]).resize((A, B), Image.LANCZOS), cutoff=.5).filter(ImageFilter.GaussianBlur(.45)), (i % C * A, i // C * B))
    F.save('fotos/retratos.webp', quality=36, method=6); print(F.size, os.path.getsize('fotos/retratos.webp') // 1024, 'KB')
