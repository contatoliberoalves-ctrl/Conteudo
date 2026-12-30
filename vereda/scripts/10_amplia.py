"""Jornadas, lugares contados por inteiro e povos acrescentados na versão 6. Confere referências e coordenadas antes de gravar.
Uso, na pasta vereda/: python3 scripts/10_amplia.py"""
import json, re
L = lambda f: json.load(open(f'dados/{f}.json')); G = lambda f, d: json.dump(d, open(f'dados/{f}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
BIB = {}
def ref(r):
    l, c, *v = r.split('-'); B = BIB.setdefault(l, L(f'biblia/blj/{l}')); assert len(B) >= int(c), r
    if v: assert len(B[int(c) - 1]['v']) >= int(v[0]), r
    return r
S, M = 'santa', 'mundo'
NOVAS = [
 ('jaco', 'Jacó, a fuga e a volta', 'Vinte anos longe de casa e uma noite de luta', M, '#ffd166', 'c. 1900 a 1700 a.C.', [
  (34.79, 31.245, 'Berseba', 'gen-28-10', 'Jacó enganou o pai e o irmão. A mãe o manda embora por uns dias, que viram vinte anos.'),
  (35.22, 31.93, 'Betel', 'gen-28-12', 'Dorme com uma pedra de travesseiro e sonha com uma escada entre a terra e o céu.'),
  (39.03, 36.86, 'Harã', 'gen-29-18', 'Trabalha sete anos por Raquel, recebe Lia e trabalha mais sete. O enganador é enganado.'),
  (35.75, 32.35, 'Gileade', 'gen-31-49', 'Labão o alcança. Os dois juntam pedras e prometem não passar dali para fazer mal um ao outro.'),
  (35.69, 32.19, 'Peniel', 'gen-32-28', 'Na véspera de rever Esaú, luta com um desconhecido até o amanhecer. Sai mancando, com nome novo.'),
  (35.62, 32.20, 'Sucote', 'gen-33-4', 'Esaú corre, abraça o irmão, e os dois choram. Depois Jacó constrói aqui abrigos para o gado.'),
  (35.28, 32.21, 'Siquém', 'gen-33-19', 'Compra um pedaço de terra e monta a tenda. É ali que João situa o poço de Jacó.'),
  (35.20, 31.70, 'Caminho de Efrata', 'gen-35-19', 'Raquel morre no parto de Benjamim e é enterrada na beira da estrada, perto de Belém.'),
  (35.10, 31.53, 'Hebrom', 'gen-35-27', 'Chega a tempo de ver o pai vivo. Os dois irmãos enterram Isaque juntos.')]),
 ('debora', 'Débora e a batalha do Quisom', 'Uma juíza, um general com medo e um rio que transborda', S, '#ffe08a', 'c. 1150 a.C.', [
  (35.25, 31.90, 'A palmeira de Débora', 'jdg-4-5', 'Entre Ramá e Betel, Débora julga o povo debaixo de uma palmeira.'),
  (35.55, 32.71, 'Quedes', 'jdg-4-8', 'Baraque só aceita lutar se ela for junto. Débora vai.'),
  (35.39, 32.69, 'Monte Tabor', 'jdg-4-14', 'Dez mil homens a pé, no alto, olham novecentos carros de ferro na planície.'),
  (35.22, 32.63, 'Ribeiro de Quisom', 'jdg-5-21', 'A chuva transforma a planície em lama. Os carros, que eram a vantagem, viram armadilha.'),
  (35.52, 32.70, 'Tenda de Jael', 'jdg-4-21', 'Sísera foge a pé e pede abrigo. A vitória termina nas mãos de outra mulher.')]),
 ('gideao', 'Gideão e os trezentos', 'Um exército que Deus foi diminuindo', S, '#ffe08a', 'c. 1130 a.C.', [
  (35.28, 32.60, 'Ofra', 'jdg-6-12', 'Um anjo chama de valente um homem que batia trigo escondido dentro de um lagar.'),
  (35.36, 32.55, 'Fonte de Harode', 'jdg-7-6', 'De trinta e dois mil, ficam trezentos: os que beberam levando a água à boca com a mão.'),
  (35.36, 32.62, 'Vale de Jezreel', 'jdg-7-20', 'De noite, trombetas, tochas e jarros quebrados. O acampamento de Midiã entra em pânico.'),
  (35.50, 32.33, 'Vaus do Jordão', 'jdg-7-24', 'Efraim fecha as passagens do rio.'),
  (35.62, 32.20, 'Sucote', 'jdg-8-5', 'Gideão pede pão para a tropa cansada. A cidade nega, com medo de apostar do lado errado.'),
  (35.93, 32.05, 'Jogbeá', 'jdg-8-11', 'O último ataque, na rota dos nômades. Depois querem fazê-lo rei, e ele recusa.')]),
 ('sansao', 'Sansão na terra dos filisteus', 'Força demais e juízo de menos', S, '#ffe08a', 'c. 1100 a.C.', [
  (34.987, 31.774, 'Zorá', 'jdg-13-2', 'Uma mulher sem filhos recebe a notícia de um menino separado para Deus desde o ventre.'),
  (34.91, 31.785, 'Timna', 'jdg-14-5', 'No caminho para o casamento, mata um leão. Do leão sai a adivinha que acaba em briga.'),
  (34.545, 31.665, 'Ascalom', 'jdg-14-19', 'Perde a aposta e paga com roupas tomadas de trinta homens.'),
  (35.05, 31.75, 'Leí', 'jdg-15-15', 'Os próprios judeus o entregam amarrado. Ele solta as cordas e luta com uma queixada de jumento.'),
  (34.46, 31.503, 'Gaza', 'jdg-16-3', 'Sai de madrugada levando nas costas as portas da cidade.'),
  (34.95, 31.76, 'Vale de Soreque', 'jdg-16-4', 'Dalila pergunta três vezes o segredo. Na quarta, ele conta.'),
  (34.47, 31.51, 'Templo de Dagom', 'jdg-16-28', 'Cego e preso, faz a oração mais curta e mais séria da vida.')]),
 ('arca', 'A arca da aliança pela estrada', 'Perdida numa guerra, devolvida num carro de bois', S, '#ffd166', 'c. 1050 a 1000 a.C.', [
  (35.289, 32.056, 'Siló', '1sa-4-4', 'Os filhos de Eli levam a arca para a batalha, como quem leva um amuleto.'),
  (34.95, 32.10, 'Ebenézer', '1sa-4-10', 'A derrota é dupla: perdem a guerra e a arca.'),
  (34.66, 31.755, 'Asdode', '1sa-5-3', 'Posta ao lado de Dagom, a arca amanhece com o ídolo caído no chão diante dela.'),
  (34.847, 31.70, 'Gate', '1sa-5-8', 'Uma praga faz as cidades empurrarem a arca umas para as outras.'),
  (34.85, 31.777, 'Ecrom', '1sa-6-2', 'Depois de sete meses, os filisteus só querem se livrar dela.'),
  (34.975, 31.75, 'Bete-Semes', '1sa-6-12', 'Duas vacas sem condutor puxam o carro direto para a fronteira de Israel.'),
  (35.10, 31.81, 'Quiriate-Jearim', '1sa-7-2', 'Fica vinte anos na casa de Abinadabe.'),
  (35.235, 31.774, 'Jerusalém', '2sa-6-14', 'Davi a traz para a capital dançando na frente do povo.')]),
 ('salomao', 'O mundo de Salomão', 'Cedro, ouro, cavalos e uma rainha com perguntas', M, '#7ad3ff', 'c. 970 a 930 a.C.', [
  (35.235, 31.778, 'Jerusalém', '1ki-3-9', 'Pede um coração que saiba ouvir. Recebe sabedoria e, de quebra, riqueza.'),
  (35.196, 33.27, 'Tiro', '1ki-5-10', 'O rei Hirão manda cedro e carpinteiros. Salomão paga com trigo e azeite.'),
  (35.72, 33.95, 'Líbano', '1ki-5-9', 'Os troncos descem a serra e viajam pelo mar em jangadas até Jope.'),
  (35.18, 32.585, 'Megido', '1ki-9-15', 'Uma das cidades fortificadas para carros de guerra, junto com Hazor e Gezer.'),
  (34.98, 29.55, 'Eziom-Geber', '1ki-9-26', 'O porto no mar Vermelho, de onde saíam navios em busca de ouro.'),
  (38.0, 26.6, 'Estrada do incenso', '1ki-10-1', 'A rainha de Sabá sobe a Arábia com camelos, especiarias e perguntas difíceis. O reino dela ficava ainda mais ao sul.'),
  (35.24, 31.77, 'O reino rachado', '1ki-11-11', 'Impostos, trabalho forçado e outros deuses. O preço vem na geração seguinte.')]),
 ('jonas', 'Jonas na direção contrária', 'O profeta que não queria ser ouvido', M, '#5ee0d0', 'c. 760 a.C.', [
  (35.32, 32.74, 'Gate-Hefer', '2ki-14-25', 'A terra de Jonas, bem perto de onde ficaria Nazaré.'),
  (34.75, 32.05, 'Jope', 'jon-1-3', 'Compra passagem para Társis, no outro lado do mundo conhecido.'),
  (31.5, 33.4, 'A tempestade', 'jon-1-12', 'Os marinheiros estrangeiros oram mais que o profeta. Ele pede para ser jogado ao mar.'),
  (35.3, 33.8, 'De volta à praia', 'jon-2-10', 'O texto não diz onde. Três dias depois, o chamado se repete, com as mesmas palavras.'),
  (43.153, 36.36, 'Nínive', 'jon-3-4', 'O sermão é curto, e a cidade inteira muda. Quem fica com raiva é Jonas.')]),
 ('senaqueribe', 'Senaqueribe contra Judá', 'A guerra contada dos dois lados', M, '#c9a6ff', '701 a.C.', [
  (43.153, 36.36, 'Nínive', '2ki-18-13', 'O rei assírio sai para punir quem parou de pagar tributo.'),
  (35.37, 33.56, 'Sidom', '2ki-18-13', 'As cidades da costa caem primeiro, segundo o prisma de argila do próprio rei.'),
  (34.75, 32.05, 'Jope', '2ki-18-13', 'O exército desce pela planície, por onde os carros passam.'),
  (34.849, 31.565, 'Laquis', '2ki-18-14', 'A segunda cidade de Judá é tomada com uma rampa que existe até hoje. O cerco virou relevo no palácio.'),
  (34.87, 31.63, 'Libna', '2ki-19-8', 'Daqui parte a carta que Ezequias abre diante de Deus.'),
  (35.235, 31.774, 'Jerusalém', '2ki-19-35', 'O rei assírio escreve que prendeu Ezequias como um pássaro na gaiola. Não escreve que tomou a cidade.'),
  (43.13, 36.35, 'O fim', '2ki-19-37', 'Anos depois, é morto pelos próprios filhos.')]),
 ('nascimento', 'O caminho até o Natal', 'Um censo, uma fuga e uma aldeia sem importância', S, '#ffe08a', 'c. 6 a 4 a.C.', [
  (35.297, 32.70, 'Nazaré', 'luk-1-26', 'Uma aldeia de poucas centenas de pessoas, nunca citada no Antigo Testamento.'),
  (35.163, 31.767, 'Região montanhosa', 'luk-1-39', 'Maria visita Isabel. A tradição aponta En-Kerem, perto de Jerusalém.'),
  (35.207, 31.704, 'Belém', 'luk-2-7', 'A sala dos hóspedes estava cheia. O menino é deitado numa manjedoura.'),
  (35.24, 31.70, 'Campo dos pastores', 'luk-2-8', 'Os primeiros a saber trabalhavam no turno da noite.'),
  (35.235, 31.778, 'Templo', 'luk-2-24', 'Levam duas pombas, a oferta de quem não podia pagar um cordeiro.'),
  (34.46, 31.50, 'Estrada do Egito', 'mat-2-14', 'Fogem de noite pela rota da costa. A família vira refugiada.'),
  (35.30, 32.705, 'Nazaré, de novo', 'mat-2-23', 'Herodes morre, e eles voltam. Jesus cresce aqui.')]),
 ('lago', 'Em volta do lago', 'Quase tudo aconteceu a uma manhã de caminhada', S, '#ffe08a', 'c. 28 a 30 d.C.', [
  (35.575, 32.881, 'Cafarnaum', 'mrk-2-1', 'A casa de Pedro vira a base de Jesus. Ali abriram um buraco no teto por um amigo.'),
  (35.549, 32.873, 'Tabga', 'jhn-21-9', 'Lugar tradicional do café da manhã na praia, com peixe na brasa.'),
  (35.556, 32.881, 'Monte das Bem-aventuranças', 'mat-5-1', 'A encosta forma um anfiteatro natural de frente para a água.'),
  (35.515, 32.825, 'Magdala', 'luk-8-2', 'Cidade de Maria Madalena e do peixe salgado. A sinagoga foi achada em 2009.'),
  (35.564, 32.911, 'Corazim', 'mat-11-21', 'Viu muito e mudou pouco. Jesus lamenta por ela.'),
  (35.63, 32.91, 'Betsaida', 'mrk-8-23', 'Terra de Pedro, André e Filipe. Um cego vê primeiro pessoas que parecem árvores.'),
  (35.65, 32.826, 'Margem leste', 'mrk-5-1', 'Terra de gregos e de porcos. Um homem atormentado volta para casa vestido e em paz.'),
  (35.345, 32.746, 'Caná', 'jhn-2-1', 'Na serra, a festa em que o vinho acabou.'),
  (35.35, 32.63, 'Naim', 'luk-7-12', 'Na porta da cidade, um enterro encontra Jesus.')]),
 ('ultima', 'A última viagem a Jerusalém', 'Do Jordão até a mesa de Emaús', S, '#ffb37a', 'c. 30 d.C.', [
  (35.46, 32.50, 'Entre a Galileia e Samaria', 'luk-17-11', 'Dez leprosos são curados. Um volta para agradecer, e era samaritano.'),
  (35.58, 32.0, 'Além do Jordão', 'mrk-10-1', 'Crianças, um jovem rico e perguntas sobre casamento.'),
  (35.444, 31.871, 'Jericó', 'luk-19-5', 'Zaqueu sobe numa árvore, e Bartimeu grita até ser ouvido.'),
  (35.36, 31.82, 'Subida de Adumim', 'luk-10-30', 'Mil metros de subida no deserto. É a estrada da história do bom samaritano.'),
  (35.262, 31.771, 'Betânia', 'jhn-12-3', 'Seis dias antes da Páscoa, Maria derrama o perfume.'),
  (35.245, 31.778, 'Monte das Oliveiras', 'luk-19-41', 'A cidade aparece de repente. Ele olha para ela e chora.'),
  (35.23, 31.777, 'Jerusalém', 'luk-22-14', 'Templo, mesa, jardim, julgamento, cruz e jardim outra vez.'),
  (34.99, 31.84, 'Emaús', 'luk-24-31', 'Dois discípulos só o reconhecem quando ele parte o pão.')]),
 ('saulo', 'Os anos escondidos de Paulo', 'Do estudante brilhante ao chamado de Antioquia', M, '#8ff0c0', 'c. 5 a 46 d.C.', [
  (34.895, 36.917, 'Tarso', 'act-22-3', 'Nasce numa cidade universitária, cidadão romano e filho de fariseus.'),
  (35.235, 31.778, 'Jerusalém', 'act-7-58', 'Aluno de Gamaliel, guarda as capas de quem apedreja Estêvão.'),
  (36.306, 33.511, 'Damasco', 'act-9-3', 'No caminho, uma luz e uma pergunta. Entra na cidade cego, guiado pela mão.'),
  (36.5, 32.0, 'Arábia', 'gal-1-17', 'O próprio Paulo conta que foi para a Arábia. Ninguém sabe o que fez lá.'),
  (36.31, 33.52, 'Descido num cesto', 'act-9-25', 'Foge de Damasco de noite, por cima do muro.'),
  (35.24, 31.77, 'Quinze dias com Pedro', 'gal-1-18', 'Todos têm medo dele. Barnabé acredita.'),
  (34.9, 36.92, 'Tarso, outra vez', 'act-9-30', 'Cerca de dez anos de silêncio na sua cidade.'),
  (36.16, 36.2, 'Antioquia', 'act-11-26', 'Barnabé vai buscá-lo. Ali os discípulos recebem o nome de cristãos.')]),
 ('paulo-3', 'Paulo: terceira viagem', 'Três anos em Éfeso e uma despedida na praia', M, '#5ee0d0', 'c. 53 a 57 d.C.', [
  (36.16, 36.2, 'Antioquia', 'act-18-23', 'Parte por terra e revê as igrejas da Galácia.'),
  (27.341, 37.939, 'Éfeso', 'act-19-10', 'Fica cerca de três anos. O comércio de imagens de Ártemis sente a diferença.'),
  (24.286, 41.013, 'Macedônia', 'act-20-1', 'Visita os amigos de Filipos e escreve aos coríntios.'),
  (22.879, 37.906, 'Corinto', 'act-20-3', 'Três meses de inverno. Daqui deve ter saído a carta aos Romanos.'),
  (26.16, 39.76, 'Trôade', 'act-20-9', 'O sermão vai até a meia-noite, e Êutico cai da janela.'),
  (27.278, 37.53, 'Mileto', 'act-20-37', 'Despede-se dos líderes de Éfeso. Todos choram e o acompanham até o navio.'),
  (29.32, 36.26, 'Pátara', 'act-21-1', 'Troca de navio para cruzar o mar aberto.'),
  (35.196, 33.27, 'Tiro', 'act-21-5', 'Famílias inteiras oram de joelhos na praia.'),
  (35.235, 31.778, 'Jerusalém', 'act-21-30', 'Sabia que seria preso, e foi.')]),
 ('sete', 'As sete igrejas do Apocalipse', 'A rota do carteiro que levou o livro', M, '#c9a6ff', 'c. 95 d.C.', [
  (26.55, 37.31, 'Patmos', 'rev-1-9', 'João, exilado na ilha, recebe a ordem de escrever.'),
  (27.341, 37.939, 'Éfeso', 'rev-2-4', 'Trabalhou muito e deixou esfriar o primeiro amor.'),
  (27.14, 38.42, 'Esmirna', 'rev-2-10', 'Pobre e perseguida. Uma das duas que não recebem crítica.'),
  (27.18, 39.13, 'Pérgamo', 'rev-2-13', 'Cidade do culto ao imperador e de um altar enorme a Zeus.'),
  (27.84, 38.92, 'Tiatira', 'rev-2-20', 'Terra de tintureiros, como Lídia. O problema vinha de dentro.'),
  (28.04, 38.49, 'Sardes', 'rev-3-1', 'Tinha fama de viva. A cidade já fora tomada duas vezes por descuido da guarda.'),
  (28.52, 38.35, 'Filadélfia', 'rev-3-8', 'Pouca força e uma porta aberta que ninguém fecha.'),
  (29.11, 37.84, 'Laodiceia', 'rev-3-16', 'A água chegava morna pelo aqueduto. Todos entenderam a comparação.')]),
]
ORDEM = 'abraao jaco jose exodo josue debora gideao sansao rute arca davi salomao elias jonas senaqueribe exilio nascimento lago jesus ultima filipe saulo paulo1 paulo2 paulo-3 paulo3 sete'.split()
J = {j['id']: j for j in L('jornadas')}
for i, n, d, r, cor, q, p in NOVAS:
    for x in p: ref(x[3]); assert (33.95 < x[0] < 36.55 and 30.75 < x[1] < 33.7) if r == S else (9.5 < x[0] < 50.5 and 24.5 < x[1] < 44.5), (i, x[2])
    J[i] = dict(id=i, n=n, d=d, r=r, cor=cor, q=q, p=[list(x) for x in p])
assert sorted(J) == sorted(ORDEM), set(J) ^ set(ORDEM); G('jornadas', [J[k] for k in ORDEM])

# ---------- lugares contados por inteiro: foto, sentido do nome, resumo, hoje, acontecimentos
LUG = {
 'a98e4d7': ('', 'Ligado à pesca', 'Porto fenício mais antigo que Tiro, famoso pelos navegantes e pelo vidro. Jezabel era filha do seu rei.', 'Saída, no Líbano, ainda é porto de pesca.', [('Elias se hospeda na região, em Sarepta', '1ki-17-9'), ('Uma mãe estrangeira insiste com Jesus', 'mrk-7-26'), ('Paulo visita amigos a caminho de Roma', 'act-27-3')]),
 'a7e13e1': ('', 'O montão de ruínas', 'Pequena, e por isso subestimada. A primeira derrota de Israel em Canaã foi aqui.', 'O sítio de et-Tell é o candidato mais aceito, mas as datas ainda dão debate.', [('Abraão arma a tenda ali perto', 'gen-12-8'), ('Derrota depois do erro de Acã', 'jos-7-4'), ('Tomada com uma emboscada', 'jos-8-19')]),
 'a736f6c': ('', 'Torre de vigia', 'Lugar de assembleia, onde o povo se reunia para decidir e recomeçar.', 'Provável Tell en-Nasbeh, ao norte de Jerusalém, com muralha preservada.', [('Samuel reúne o povo para orar', '1sa-7-5'), ('Saul é apresentado como rei', '1sa-10-17'), ('Vira sede do governo depois da queda de Jerusalém', '2ki-25-23')]),
 'ac24f5f': ('g-saul', 'Colina', 'Cidade de Saul e primeira capital de Israel, com um passado violento no livro de Juízes.', 'O monte Tell el-Ful fica no norte de Jerusalém.', [('O crime que quase acaba com uma tribo', 'jdg-19-14'), ('Saul volta para casa como rei', '1sa-10-26'), ('Rispa vigia os corpos dos filhos', '2sa-21-10')]),
 'a6d57ed': ('', 'Lugar alto', 'Terra de Samuel, na serra ao norte de Jerusalém. Raquel é lembrada chorando aqui.', 'A vila de er-Ram guarda o nome antigo.', [('Débora julga entre Ramá e Betel', 'jdg-4-5'), ('Ana volta para casa e tem Samuel', '1sa-1-19'), ('Uma voz se ouve em Ramá', 'jer-31-15')]),
 'a9bba61': ('', 'Cidade dos bosques', 'Aldeia da serra que guardou a arca da aliança por vinte anos.', 'Fica junto de Abu Ghosh, a oeste de Jerusalém. Há escavações recentes.', [('Entra no acordo dos gibeonitas', 'jos-9-17'), ('Recebe a arca devolvida', '1sa-7-1'), ('Davi vem buscá-la', '2sa-6-2')]),
 'a3b5b53': ('', 'Casa do sol', 'Cidade de fronteira entre Judá e os filisteus, no vale de Soreque.', 'As ruínas ficam ao lado da cidade israelense de mesmo nome.', [('Duas vacas trazem a arca', '1sa-6-12'), ('Israel e Judá lutam entre si', '2ki-14-11')]),
 'aed6538': ('', 'Porção', 'Cidade cananeia na estrada entre o porto e a serra. Um faraó a deu de presente de casamento à filha.', 'Tel Gezer tem porta de seis câmaras e uma fileira de pedras em pé.', [('Os cananeus continuam morando ali', 'jos-16-10'), ('Presente do faraó à mulher de Salomão', '1ki-9-16'), ('Salomão a fortifica', '1ki-9-17')]),
 'a6f33c5': ('', 'Cercado', 'A maior cidade cananeia do norte, chamada de cabeça de todos aqueles reinos.', 'Patrimônio mundial, com palácio queimado e portas da época dos reis.', [('Josué a queima', 'jos-11-10'), ('Jabim, rei de Canaã, reina ali', 'jdg-4-2'), ('Tomada pela Assíria', '2ki-15-29')]),
 'a2a8df0': ('', 'Casa do descanso', 'Guardava a entrada do vale de Jezreel. Virou Citópolis, a maior cidade da Decápole.', 'Ruas com colunas e um teatro romano, ao pé do monte antigo.', [('Os carros de ferro assustam Israel', 'jos-17-16'), ('O corpo de Saul é pendurado no muro', '1sa-31-10'), ('Homens de Jabes o resgatam', '1sa-31-12')]),
 'ac86af5': ('', 'Talvez lugar de descanso', 'Aldeia de uma mulher que fez um quarto para o profeta.', 'A vila de Sulam, na encosta do monte Moré.', [('Os filisteus acampam', '1sa-28-4'), ('Um quarto para Eliseu', '2ki-4-10'), ('O filho da sunamita vive de novo', '2ki-4-35')]),
 'a2e3aa0': ('', 'Lugar de fincar tendas', 'Beira do deserto de Judá, terra de pastores. Dali saiu Amós para falar aos ricos do norte.', 'Khirbet Tequa, ao sul de Belém.', [('A mulher sábia fala com Davi', '2sa-14-2'), ('Amós é chamado do rebanho', 'amo-1-1'), ('Josafá sai para a batalha cantando', '2ch-20-20')]),
 'ab34789': ('', 'Ligado à deusa Anate', 'Aldeia de sacerdotes, a uma hora de Jerusalém, onde Jeremias nasceu e onde quiseram matá-lo.', 'O nome sobrevive na vila de Anata.', [('Salomão exila Abiatar', '1ki-2-26'), ('Jeremias nasce e é chamado', 'jer-1-1'), ('Compra um campo durante o cerco', 'jer-32-9')]),
 'a0ed7ff': ('', 'Sentido incerto', 'Cidade que os filisteus deram a Davi quando ele fugia de Saul.', 'Há mais de um candidato no sul de Israel, e o lugar exato segue em debate.', [('Aquis dá a cidade a Davi', '1sa-27-6'), ('Encontram tudo queimado', '1sa-30-1'), ('Davi divide o que recuperou', '1sa-30-24')]),
 'ac87d4c': ('', 'Talvez ligado a pesar', 'Porto filisteu no Mediterrâneo, uma das cinco cidades da liga.', 'Parque nacional à beira-mar, com porta de tijolo de quase quatro mil anos.', [('Sansão busca trinta roupas', 'jdg-14-19'), ('Não contem nas ruas de Ascalom', '2sa-1-20')]),
 'a30c937': ('', 'Talvez fortaleza', 'Cidade filisteia do templo de Dagom, e depois Azoto, no caminho de Filipe.', 'Tel Ashdod fica ao sul do porto moderno.', [('Dagom cai diante da arca', '1sa-5-3'), ('Sargão da Assíria a conquista', 'isa-20-1'), ('Filipe aparece em Azoto', 'act-8-40')]),
 'a3fc47a': ('', 'Talvez arrancar pela raiz', 'A cidade filisteia mais ao norte, grande produtora de azeite.', 'Tel Miqne, onde uma inscrição com o nome da cidade foi achada em 1996.', [('Manda a arca embora', '1sa-5-10'), ('A fuga depois da queda de Golias', '1sa-17-52'), ('Acazias consulta o deus errado', '2ki-1-2')]),
 'a6d9af3': ('g-raquel', 'Caminho de caravanas', 'Cidade das rotas do norte da Mesopotâmia, onde a família de Abraão ficou.', 'No sul da Turquia, com casas em forma de colmeia e ruínas medievais.', [('Tera morre ali', 'gen-11-32'), ('Abrão parte aos setenta e cinco anos', 'gen-12-4'), ('Jacó encontra Raquel no poço', 'gen-29-10')]),
 'a012705': ('g-moises', 'O rio, em egípcio', 'A vida do Egito dependia da cheia dele. Por isso a primeira praga o atinge.', 'O maior rio da África, hoje controlado pela barragem de Assuã.', [('O cesto entre os juncos', 'exo-2-3'), ('As águas viram sangue', 'exo-7-20'), ('As sete vacas do sonho', 'gen-41-1')]),
 'a62dec4': ('', 'O que dá fartura', 'Um dos rios do Éden e a fronteira do mundo de Israel. Dizia-se apenas o rio.', 'Nasce na Turquia e cruza a Síria e o Iraque.', [('Um dos quatro rios do jardim', 'gen-2-14'), ('Limite da promessa a Abraão', 'gen-15-18'), ('Junto aos canais da Babilônia', 'psa-137-1'), ('A batalha que mudou o império', 'jer-46-2')]),
 'a2e7601': ('', 'Ligada ao cobre', 'Ilha de Barnabé e primeira parada da primeira viagem missionária.', 'Pafos conserva mosaicos e a base da casa do governador.', [('Barnabé vende um campo', 'act-4-36'), ('O governador Sérgio Paulo crê', 'act-13-12'), ('Barnabé volta com Marcos', 'act-15-39')]),
 'a26aa94': ('', 'Kríti, em grego', 'Ilha no meio da rota dos navios de trigo. Tito ficou para organizar as igrejas.', 'Bons Portos ainda é uma baía com esse nome.', [('Há cretenses no Pentecostes', 'act-2-11'), ('O aviso que ninguém ouviu', 'act-27-10'), ('A tarefa de Tito', 'tit-1-5')]),
 'a3d18b2': ('', 'Mar de juncos, em hebraico', 'O caminho aberto na fuga do Egito. O hebraico diz mar de juncos, e a passagem exata é discutida.', 'Os lagos entre Suez e o Mediterrâneo são os candidatos mais citados.', [('O mar se abre', 'exo-14-21'), ('O cântico de Miriã', 'exo-15-20'), ('Os navios de Salomão', '1ki-9-26')]),
 'a37c8e6': ('', 'Vale do filho de Hinom', 'Limite sul de Jerusalém. O lugar dos sacrifícios de crianças virou a imagem do juízo, a Geena.', 'Hoje é um parque verde ao pé do monte Sião.', [('Limite entre Judá e Benjamim', 'jos-15-8'), ('Josias acaba com o altar', '2ki-23-10'), ('Jeremias quebra o vaso', 'jer-19-2'), ('Jesus usa o nome', 'mrk-9-43')]),
}
X = {x[0]: x for x in L('lugares')}; D = L('dossies')
for k, (f, n, r, h, e) in LUG.items():
    assert k in X, k; [ref(q) for _, q in e]; D[k] = dict(f=f, n=n, r=r, h=h, e=[list(x) for x in e])
G('dossies', D)

# ---------- povos: nome, resumo curto, quando, região do mapa, cor, foto, texto, o que deixaram, cidades, passagens
POVOS = [
 ('egito', 'Egípcios', 'O vizinho rico do sul', 'Todo o período bíblico', M, '#d9a441', 'g-moises', 'Império do Nilo, com escrita, exércitos e celeiros. Para Israel foi abrigo na fome, casa da escravidão e aliado tentador na hora do aperto.', 'A estela de Merneptá, de cerca de 1208 a.C., traz a menção mais antiga a Israel fora da Bíblia.', [(31.25, 29.85, 'Mênfis'), (31.83, 30.80, 'Gósen'), (32.64, 25.70, 'Tebas')], [('José governa', 'gen-41-41'), ('A noite da saída', 'exo-12-31'), ('Um aliado de cana rachada', 'isa-36-6'), ('Refúgio de Jesus', 'mat-2-14')]),
 ('cananeus', 'Cananeus', 'Os donos das cidades muradas', 'até c. 1100 a.C.', S, '#c08a5a', '', 'Vários povos em cidades-estado, cada uma com o seu rei. Cultuavam El, Baal e Astarote, ligados à chuva e à colheita. A língua era prima do hebraico.', 'Os primeiros alfabetos nasceram nesse mundo, e deles vieram o hebraico, o grego e o nosso.', [(35.57, 33.017, 'Hazor'), (35.18, 32.585, 'Megido'), (35.444, 31.871, 'Jericó'), (34.92, 31.86, 'Gezer')], [('A promessa da terra', 'gen-15-18'), ('Raabe escolhe um lado', 'jos-2-11'), ('Elias e os profetas de Baal', '1ki-18-21')]),
 ('filisteus', 'Filisteus', 'Cinco cidades na costa', 'c. 1180 a 604 a.C.', S, '#b5563c', 'ela', 'Vieram do mar, da região do Egeu, e trouxeram cerâmica pintada e domínio do ferro. A liga tinha cinco cidades, cada uma com um príncipe.', 'O nome Palestina vem deles.', [(34.46, 31.503, 'Gaza'), (34.545, 31.665, 'Ascalom'), (34.66, 31.755, 'Asdode'), (34.85, 31.777, 'Ecrom'), (34.847, 31.70, 'Gate')], [('Sansão em Gaza', 'jdg-16-21'), ('A arca capturada', '1sa-4-11'), ('Davi e Golias', '1sa-17-4'), ('O monopólio do ferro', '1sa-13-19')]),
 ('arameus', 'Arameus', 'Parentes, rivais e donos da língua', 'c. 1100 a 732 a.C.', S, '#5b7fb0', 'damasco', 'O reino de Damasco disputou com Israel por mais de um século. A Bíblia lembra que os antepassados eram arameus errantes.', 'A língua deles virou a do comércio. Partes de Daniel e Esdras e as falas de Jesus em casa são em aramaico.', [(36.306, 33.511, 'Damasco'), (36.15, 33.6, 'Rio Abana')], [('Um arameu errante era meu pai', 'deu-26-5'), ('Naamã mergulha no Jordão', '2ki-5-14'), ('Damasco cai diante da Assíria', '2ki-16-9')]),
 ('fenicios', 'Fenícios', 'Navegantes de cedro e púrpura', 'c. 1200 a 332 a.C.', S, '#7a5ba6', '', 'Moravam na faixa entre a serra do Líbano e o mar. Vendiam cedro, vidro e tecido tingido com caramujo, e fundaram colônias até a Espanha.', 'Foram eles que espalharam o alfabeto pelo Mediterrâneo.', [(35.196, 33.27, 'Tiro'), (35.37, 33.56, 'Sidom'), (35.29, 33.45, 'Sarepta')], [('Hirão ajuda Salomão', '1ki-5-1'), ('Jezabel, filha do rei de Sidom', '1ki-16-31'), ('O navio de Ezequiel', 'ezk-27-3'), ('A fé da mãe cananeia', 'mat-15-28')]),
 ('moabe', 'Moabitas', 'Do outro lado do mar Morto', 'c. 1300 a 580 a.C.', S, '#a0703c', 'nebo', 'O planalto que se vê de Belém, do outro lado do mar Morto. Foram inimigos muitas vezes, e a bisavó de Davi veio de lá.', 'Na estela de Mesa, o rei moabita conta a mesma guerra de 2 Reis 3, do lado dele.', [(35.78, 31.50, 'Dibom'), (35.70, 31.18, 'Quir'), (35.75, 31.77, 'Monte Nebo')], [('Balaque chama Balaão', 'num-22-5'), ('Rute, a moabita', 'rut-1-16'), ('A revolta de Mesa', '2ki-3-4')]),
 ('amom', 'Amonitas', 'A capital que virou Amã', 'c. 1200 a 580 a.C.', S, '#8a8a3c', '', 'Viviam nas nascentes do Jaboque. O nome da capital, Rabá, sobrevive em Amã, na Jordânia.', 'Estátuas de reis amonitas, raras na região, foram achadas na cidadela de Amã.', [(35.93, 31.95, 'Rabá')], [('Jefté e a promessa precipitada', 'jdg-11-30'), ('Urias morre no cerco', '2sa-11-15'), ('Tobias zomba do muro', 'neh-4-3')]),
 ('edom', 'Edomitas', 'Os filhos de Esaú', 'c. 1300 a.C. a 70 d.C.', 'sinai', '#b04a3a', '', 'Moravam nas montanhas vermelhas ao sul do mar Morto. Empurrados para o oeste, viraram os idumeus. Herodes era de família idumeia.', 'As minas de cobre de Feinã mostram que havia atividade organizada por ali desde cedo.', [(35.60, 30.75, 'Bozra'), (35.44, 30.33, 'Região de Sela'), (34.98, 29.55, 'Eziom-Geber')], [('Esaú é Edom', 'gen-36-1'), ('Negam passagem a Moisés', 'num-20-18'), ('O livro de Obadias', 'oba-1-1')]),
 ('midia', 'Midianitas', 'Tendas, camelos e um sogro sábio', 'c. 1500 a 1100 a.C.', 'sinai', '#c78a3a', '', 'Nômades do noroeste da Arábia, descendentes de Abraão e Quetura. Foram família de Moisés e, mais tarde, saqueadores no tempo de Gideão.', 'A cerâmica pintada deles aparece nas minas de Timna.', [(35.01, 28.49, 'Midiã')], [('Vendem José', 'gen-37-28'), ('Moisés se casa com Zípora', 'exo-2-21'), ('Jetro ensina a dividir o trabalho', 'exo-18-17'), ('Gideão e os trezentos', 'jdg-7-7')]),
 ('hititas', 'Hititas', 'O império esquecido', 'c. 1650 a 1180 a.C.', M, '#6b8f5a', '', 'Grande potência da Anatólia. Até o século XIX, quase só se sabia deles pela Bíblia. Os que aparecem em Canaã podem ser grupos menores, com nome parecido.', 'O arquivo de Hattusa tem milhares de tabuinhas, com tratados que ajudam a entender a forma de Deuteronômio.', [(34.615, 40.02, 'Hattusa'), (38.02, 36.83, 'Carquemis')], [('Abraão compra a caverna', 'gen-23-10'), ('Urias, o hitita', '2sa-11-3'), ('Os carros vendidos por Salomão', '1ki-10-29')]),
 ('assiria', 'Assírios', 'A máquina de guerra', 'c. 900 a 609 a.C.', M, '#8e1b26', 'laquis', 'Primeiro império a dominar todo o Oriente. Trocava populações de lugar para evitar revoltas, e assim o reino do norte desapareceu.', 'Os relevos do palácio de Nínive mostram, cena por cena, o cerco de Laquis.', [(43.153, 36.36, 'Nínive'), (43.26, 35.46, 'Assur'), (43.33, 36.10, 'Calá')], [('A queda de Samaria', '2ki-17-6'), ('O cerco de Jerusalém', '2ki-18-17'), ('Jonas prega em Nínive', 'jon-3-5'), ('Naum anuncia o fim', 'nam-3-7')]),
 ('babilonia', 'Babilônios', 'Muralhas azuis e o exílio', '626 a 539 a.C.', M, '#2a5291', 'ishtar', 'Nabucodonosor fez da cidade a maior do mundo. Queimou Jerusalém e levou a elite de Judá, que ali aprendeu a ser povo sem templo.', 'Tabuinhas registram a ração de azeite dada ao rei Joaquim, preso na corte.', [(44.42, 32.54, 'Babilônia'), (46.10, 30.963, 'Ur'), (45.23, 32.13, 'Nipur, região do rio Quebar')], [('Daniel na corte', 'dan-1-6'), ('Jerusalém é queimada', '2ki-25-9'), ('Carta aos exilados', 'jer-29-5'), ('Ezequiel junto ao Quebar', 'ezk-1-1')]),
 ('persia', 'Persas', 'O império que deixou voltar', '539 a 332 a.C.', M, '#6d6353', 'persepolis', 'Governavam da Índia à Etiópia com estradas, correio e tolerância religiosa. Ciro permitiu a volta e devolveu os utensílios do templo.', 'O cilindro de Ciro descreve a mesma política com outros povos.', [(48.26, 32.19, 'Susã'), (48.52, 34.80, 'Ecbátana')], [('O decreto de Ciro', 'ezr-1-2'), ('Ester diante do rei', 'est-5-2'), ('Neemias, copeiro do rei', 'neh-2-1')]),
 ('gregos', 'Gregos', 'A língua do Novo Testamento', '332 a 63 a.C.', M, '#3c7f8f', 'areopago', 'Alexandre levou a língua e o modo de vida gregos até a Índia. Depois dele, dois reinos disputaram a Judeia, e um rei profanou o templo, o que deu início à revolta dos macabeus.', 'A Bíblia hebraica foi traduzida para o grego em Alexandria. É essa versão que muitos autores do Novo Testamento citam.', [(23.73, 37.97, 'Atenas'), (29.91, 31.20, 'Alexandria'), (22.94, 40.64, 'Tessalônica')], [('O bode de Daniel', 'dan-8-21'), ('Gregos querem ver Jesus', 'jhn-12-20'), ('Paulo no Areópago', 'act-17-22')]),
 ('romanos', 'Romanos', 'Estradas, impostos e cruzes', '63 a.C. em diante', M, '#7a3a55', 'roma', 'Pompeu entrou em Jerusalém em 63 a.C. Roma governava por reis aliados, como Herodes, ou por governadores, como Pilatos. As estradas e a paz armada facilitaram as viagens de Paulo.', 'Uma pedra achada em Cesareia traz o nome e o cargo de Pôncio Pilatos.', [(12.50, 41.89, 'Roma'), (34.892, 32.50, 'Cesareia'), (22.879, 37.906, 'Corinto')], [('O decreto de César Augusto', 'luk-2-1'), ('O centurião de Cafarnaum', 'mat-8-8'), ('Pilatos lava as mãos', 'mat-27-24'), ('Paulo apela a César', 'act-25-11')]),
 ('samaritanos', 'Samaritanos', 'Vizinhos que não se falavam', 'séc. VIII a.C. até hoje', S, '#54507e', 'samaria', 'Adoravam o mesmo Deus, seguiam os cinco livros de Moisés e tinham o seu templo no monte Gerizim. Judeus e samaritanos se evitavam, e é por isso que as histórias de Jesus com eles incomodavam.', 'Existem ainda cerca de oitocentos samaritanos, que celebram a Páscoa no Gerizim.', [(35.273, 32.20, 'Monte Gerizim'), (35.19, 32.276, 'Samaria'), (35.285, 32.21, 'Sicar')], [('Gente de vários lugares na terra', '2ki-17-24'), ('A conversa no poço', 'jhn-4-9'), ('O bom samaritano', 'luk-10-33'), ('Filipe em Samaria', 'act-8-5')]),
]
P = []
for i, n, d, q, r, cor, f, x, dx, C, R in POVOS:
    LIM = {S: (33.95, 30.75, 36.55, 33.7), 'sinai': (29.9, 27.7, 36.5, 32.35), M: (9.5, 24.5, 50.5, 44.5)}[r]
    for c in C: assert LIM[0] < c[0] < LIM[2] and LIM[1] < c[1] < LIM[3], c
    [ref(a[1]) for a in R]; P.append(dict(id=i, n=n, d=d, q=q, r=r, cor=cor, f=f, x=x, dx=dx, c=[list(c) for c in C], e=[list(a) for a in R]))
G('povos', P)
print(len(J), 'jornadas', len(D), 'lugares', len(P), 'povos')
