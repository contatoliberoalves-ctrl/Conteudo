#!/usr/bin/env python3
"""Monta a atualização do perfil ENAC em dados na "Central dos Perfis" (https://claude.ai/artifact/DWDeXxPy2z3vNCFcw7oX9h).

A Central é uma página só com todos os perfis; os itens de cada perfil ficam em `const ITENS = {...}` e os
arquivos em t/ (miniatura .webp), c/ (capa .jpg em tamanho cheio) e v/ (.mp4). Este script troca só a lista
do ENAC em dados e prepara os arquivos dele.

Uso:
  1. Leia a Central com o Artifact (action "read") e passe o HTML salvo:  python3 central.py <html salvo> <pasta de saída>
  2. Publique <pasta>/index.html na mesma url, com root = <pasta> e os arquivos em lotes de até 64 MB
     (o script imprime os lotes em <pasta>/lotes.json). Não passe capabilities: as da página são mantidas.
Precisa dos vídeos em saida/videos/, das capas em saida/capa-video-*/ e das capas da série atual em build/
(capas-broll.mjs, que recebe uma lista JSON com bg, out e titulo). Legendas: legendas.md (títulos com o id entre crases).
"""
import json, os, re, shutil, subprocess, sys
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
SRC, S = sys.argv[1], sys.argv[2]
os.chdir(AQUI)
for d in ('t', 'c', 'v'):
    os.makedirs(f'{S}/{d}', exist_ok=True)

md = open('legendas.md', encoding='utf8').read()
LEG = {m.group(1): m.group(2).strip() for m in re.finditer(r'^## .*?\(`([^`]+)`\)\s*\n(.*?)(?=^## |^# |\Z)', md, re.S | re.M)}
H = '#concursodecartorio #cartorio #enac #enac2026 #direitonotarial #direitoregistral #concursopublico #enacemdados'
LEG.update({
    'flash-60-uma-materia': '60 das 100 questões do ENAC são de uma matéria só: Notarial e Registral.\n\nVocê está estudando essa matéria o suficiente? Comenta quantas horas por semana.\n\nFonte: edital e caderno do ENAC 2026.2.\n\n' + H,
    'flash-26-mil-palavras': 'A prova do ENAC 2026.2 teve quase 26 mil palavras para ler em 5 horas. Dá 3 minutos por questão.\n\nDeu tempo de ler tudo? Comenta.\n\nContagem feita no caderno Tipo 3.\n\n' + H,
    'flash-joao-37-vezes': 'O nome João apareceu 37 vezes em 14 questões do ENAC 2026.2.\n\nMarca aqui o João da sua turma.\n\nContagem feita no caderno Tipo 3.\n\n' + H + ' #memesjuridicos',
    'print-joao-na-prova': 'Alguém avisa a FGV que existem outros nomes. João apareceu 37 vezes em 14 questões do ENAC 2026.2: casou na Itália, se divorciou, perdeu o carro duas vezes, virou tabelião e morreu duas vezes.\n\nMarca aqui o João da sua turma.\n\n' + H + ' #fgv #memesjuridicos',
    'print-questao-523-palavras': 'A FGV chamou isso de UMA questão: 523 palavras, sobre o Marco Civil da Internet (Tipo 3: Q66). Foi a maior do ENAC 2026.2.\n\nVocê leu até o fim ou foi direto para as alternativas? Comenta.\n\n' + H + ' #fgv',
    'print-cnj-nova-regra': 'O CNJ mudou a regra dos concursos de cartório:\n\n▪ Acabou o sorteio das vagas reservadas\n▪ Banca especializada passa a ser obrigatória\n▪ A Corregedoria Nacional acompanha todas as etapas\n\nMudou pra melhor? Comenta.\n\nFonte: Agência CNJ de Notícias.\n\n' + H + ' #cnj',
})

itens = []


def thumb(src, nome):
    im = Image.open(src).convert('RGB')
    im.save(f'{S}/c/enac-{nome}.jpg', quality=90)
    im.resize((360, round(im.height * 360 / im.width)), Image.LANCZOS).save(f'{S}/t/enac-{nome}.webp', quality=80)


def video(g, tipo, titulo, vid, capa, nome):
    thumb(capa, nome)
    shutil.copy(f'saida/videos/{vid}.mp4', f'{S}/v/{vid}.mp4')
    itens.append({'g': g, 'tipo': tipo, 'titulo': titulo, 'img': {'src': f't/enac-{nome}.webp'}, 'ar': '9/16',
                  'vid': f'v/{vid}.mp4', 'capa': f'c/enac-{nome}.jpg', 'leg': LEG[vid]})


# 1) série atual, para quem estuda para concurso de cartório (videos-broll.mjs)
for vid, tit in [('pegadinhas-de-cartorio', '3 pegadinhas que derrubam quem estuda pra cartório'),
                 ('prova-oral-nao-elimina', 'A prova oral não elimina mais'),
                 ('por-onde-comecar-cartorio', 'Vai começar a estudar pra cartório?')]:
    video('Concurso de cartório', 'Vídeo', tit, vid, f'build/capa-{vid}.jpg', 'capa-' + vid)

# 2) vídeos 1 a 14 (videos.mjs)
V = [('1-raio-x', 'enac-2026-2-raio-x', 'Raio-x da prova'), ('2-divergencias', 'enac-2026-2-divergencias', 'Onde os gabaritos não batem'),
     ('3-notarial', 'enac-2026-2-notarial', 'Dentro das 60'), ('4-civil', 'enac-2026-2-civil-heranca', 'Metade de Civil foi herança'),
     ('5-constitucional', 'enac-2026-2-constitucional', 'Constitucional com cara de cartório'), ('6-protesto', 'enac-2026-2-protesto', 'Protesto caiu 8 vezes'),
     ('7-anulacao-extrato', 'enac-2026-2-anulacao-extrato', 'Uma palavra pode anular esta questão'), ('8-tamanho', 'enac-2026-2-tamanho', 'Você leu um livro em 5 horas'),
     ('9-marco-civil', 'enac-2026-2-marco-civil', 'A questão de 523 palavras, em 30 segundos'), ('10-registro-de-imoveis', 'enac-2026-2-registro-de-imoveis', 'Tudo o que caiu em Registro de Imóveis'),
     ('11-pular-fase', 'enac-pular-primeira-fase', 'Passou no ENAC? Pule a 1ª fase'), ('12-previstos', 'cartorio-concursos-previstos', '6 concursos de cartório pra sair'),
     ('13-parados', 'cartorio-concursos-parados', '656 cartórios em concursos parados'), ('14-vao-mudar', 'cartorio-concursos-vao-mudar', 'Os concursos de cartório vão MUDAR')]
for i, (c, vid, tit) in enumerate(V, 1):
    video('Vídeos', f'Vídeo {i}', tit, vid, f'saida/capa-video-{c}/1.png', 'capa-video-' + c)

# 3) curtos (print e número): a capa é um quadro do próprio vídeo
P = [('print-q35-cursos-x-fgv', 'Os 3 gabaritos extraoficiais marcaram A. A FGV marcou B'), ('print-q82-tres-respostas', '3 cursos, 3 respostas'),
     ('print-apenas-na-alternativa', 'Viu "apenas" na alternativa? Desconfia'), ('print-letra-que-mais-saiu', 'A letra que mais saiu no ENAC'),
     ('print-datas-do-enac', 'Fez o ENAC? Anota essas 3 datas'), ('print-joao-na-prova', 'Alguém avisa a FGV que existem outros nomes'),
     ('print-questao-523-palavras', 'A FGV chamou isso de UMA questão'), ('print-cnj-nova-regra', 'O CNJ mudou a regra do concurso de cartório'),
     ('flash-60-uma-materia', '60 das 100 questões são de UMA matéria'), ('flash-26-mil-palavras', '26 mil palavras em 5 horas'),
     ('flash-joao-37-vezes', 'O nome João apareceu 37 vezes')]
os.makedirs('build', exist_ok=True)
for vid, tit in P:
    f = f'build/f0-{vid}.jpg'
    fim = vid.startswith('flash') or vid in ('print-apenas-na-alternativa', 'print-joao-na-prova')  # nesses, o quadro bom é o último
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', *(['-sseof', '-0.4'] if fim else []), '-i', f'saida/videos/{vid}.mp4', '-frames:v', '1', '-q:v', '2', f])
    video('Curtos', 'Curto', tit, vid, f, 'capa-' + vid)

# 4) posts de tela única
for pid, tit in [('post-nota', 'Qual foi a sua nota?'), ('post-recurso', 'Qual questão você quer ver anulada?'), ('post-materia', 'Qual matéria te derrubou?'),
                 ('post-26-mil-palavras', 'Você leu 26 mil palavras em 5 horas'), ('meme-joao', 'Quem tá mais cansado: eu ou o João')]:
    thumb(f'saida/{pid}/1.png', pid)
    itens.append({'g': 'Posts', 'tipo': 'Post', 'titulo': tit, 'img': {'src': f't/enac-{pid}.webp'}, 'ar': '4/5', 'capa': f'c/enac-{pid}.jpg', 'leg': LEG[pid]})

# página: tira o esqueleto que a publicação acrescenta e troca os dados do perfil
s = open(SRC, encoding='utf8').read()
s = s[s.index('<title>'):s.rindex('</body>')].rstrip() + '\n'
i = s.index('const ITENS = '); j = s.index('\n', i)
d = json.loads(s[i + 14:j].rstrip().rstrip(';'))
d['enac-dados'] = itens
s = s[:i] + 'const ITENS = ' + json.dumps(d, ensure_ascii=False).replace('</', '<\\/') + ';' + s[j:]
TROCAS = [
    ("desc:'Jornalismo de dados sobre o Exame Nacional dos Cartórios: gráficos animados, a grade de 100 quadrados (um por questão) e posts de pergunta para quem fez a prova.',",
     "desc:'Para quem estuda para concurso de cartório e ENAC: pegadinhas de prova, o que mudou nos concursos, por onde começar e a prova do ENAC em números.',"),
    ("nums:{videos:10, posts:5, legendas:15},", f"nums:{{videos:{sum(1 for x in itens if 'vid' in x)}, posts:5, legendas:{len(itens)}}},"),
    ("idv:'Cantos retos, grade de 100 quadrados, narração com a voz \"Paulo Radames\".',",
     "idv:'Série atual: imagem filmada, um corte por frase, legenda grande sincronizada e passos numerados; tinta, osso e lima. Narração com a voz \"Paulo Radames\" (não a do Líbero).',"),
    ("'legendas.md com as 15 peças'", "'legendas.md com todas as peças'"),
    ("notaVideos:'Os vídeos e capas saem do molde (videos.mjs e render.mjs) e ainda não estão no Drive. Para baixar, peça para gerar e enviar a pasta.',",
     "notaVideos:'Cada peça tem Baixar MP4, Baixar capa e Copiar legenda. A série \"Concurso de cartório\" é a linha atual; os vídeos 1 a 14 e os curtos são as levas anteriores.',"),
]
for a, b in TROCAS:
    if a in s:
        s = s.replace(a, b, 1)
    else:
        print('! trecho não encontrado (a página já foi atualizada?):', a[:50], file=sys.stderr)
open(f'{S}/index.html', 'w', encoding='utf8').write(s)

arqs = sorted(os.path.relpath(os.path.join(r, f), S) for r, _, fs in os.walk(S) for f in fs if f not in ('index.html', 'lotes.json'))
lotes, atual, peso = [], [], 0
for x in arqs:
    t = os.path.getsize(f'{S}/{x}')
    if atual and peso + t > 55e6:
        lotes.append(atual); atual, peso = [], 0
    atual.append({'path': x}); peso += t
lotes.append(atual)
json.dump(lotes, open(f'{S}/lotes.json', 'w'))
print(len(itens), 'itens,', len(arqs), 'arquivos em', len(lotes), 'lotes:', [len(l) for l in lotes])
