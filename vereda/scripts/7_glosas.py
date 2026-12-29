"""Título em português de cada verbete. A tradução automática erra termos curtos ("basileia" virava "Reino Unido"), então
nomes próprios, substantivos e adjetivos usam a palavra mais comum na Bíblia Livre; verbos ficam com o infinitivo traduzido."""
import json, glob, re, collections
FIXO = {'G3588': 'o, a', 'G2532': 'e, também', 'G0846': 'ele, ela; mesmo', 'G3778': 'este, esta', 'G1722': 'em, dentro de', 'G1161': 'mas, e', 'G1519': 'para, para dentro de', 'G3756': 'não', 'G3739': 'que, o qual', 'G3754': 'que, porque', 'G4314': 'para, junto de', 'G1223': 'por meio de, por causa de', 'G1063': 'pois, porque', 'G3361': 'não', 'G1537': 'de, de dentro de', 'G1909': 'sobre, em', 'G2443': 'para que', 'G5613': 'como', 'G0575': 'de, a partir de', 'G2596': 'segundo, contra', 'G3326': 'com, depois de', 'G1473': 'eu', 'G4771': 'tu', 'G1487': 'se', 'G4012': 'a respeito de', 'G5259': 'por, debaixo de', 'G0235': 'mas', 'G3767': 'portanto', 'G3956': 'todo, tudo', 'G5101': 'quem, que', 'G5100': 'alguém, algum', 'G5228': 'em favor de, acima de', 'G3844': 'junto de, da parte de', 'G1510': 'ser, estar', 'G1096': 'tornar-se, acontecer', 'G2192': 'ter',
        'G1437': 'se, caso', 'G2228': 'ou', 'G1438': 'si mesmo', 'G1565': 'aquele', 'G5119': 'então', 'G3752': 'quando', 'G2193': 'até', 'G5620': 'de modo que', 'G0302': 'partícula de condição', 'G3303': 'de fato', 'G5037': 'e também', 'G3779': 'assim', 'G2531': 'assim como',
        'H0853': 'marca o objeto direto', 'H0413': 'para, a', 'H5921': 'sobre, contra', 'H3808': 'não', 'H3588': 'porque, que', 'H0834': 'que, o qual', 'H3605': 'todo', 'H1961': 'ser, acontecer', 'H4480': 'de, desde', 'H0408': 'não', 'H5704': 'até', 'H0518': 'se', 'H0854': 'com', 'H5973': 'com', 'H1931': 'ele, ela', 'H2088': 'este', 'H0589': 'eu', 'H0595': 'eu', 'H0859': 'tu, vós', 'H1571': 'também', 'H8033': 'ali', 'H2009': 'eis que', 'H3651': 'assim, por isso', 'H6258': 'agora', 'H4100': 'que, o quê', 'H4310': 'quem', 'H0428': 'estes', 'H2063': 'esta', 'H0369': 'não há', 'H3426': 'há, existe', 'H5750': 'ainda, de novo', 'H0227': 'então', 'H0176': 'ou', 'H0310': 'depois de', 'H6440': 'face, presença', 'H3068': 'SENHOR, o nome de Deus', 'H0430': 'Deus, deuses', 'H7225': 'princípio, primícias', 'H1254': 'criar', 'H0559': 'dizer', 'H0996': 'entre', 'H8478': 'debaixo de, em lugar de',
        'H0935': 'vir, entrar', 'H5414': 'dar', 'H1980': 'andar, ir', 'H3318': 'sair', 'H7725': 'voltar', 'H3947': 'tomar, pegar', 'H5927': 'subir', 'H7971': 'enviar', 'H7121': 'chamar, clamar', 'H5375': 'levantar, carregar', 'H6965': 'levantar-se', 'H5975': 'ficar de pé', 'H3205': 'dar à luz, gerar', 'H6680': 'ordenar', 'H5307': 'cair', 'H3772': 'cortar, eliminar', 'H7126': 'aproximar-se, oferecer', 'H6485': 'visitar, contar', 'H8085': 'ouvir, obedecer', 'H6213': 'fazer', 'H7760': 'pôr, colocar', 'H8104': 'guardar', 'H6030': 'responder', 'H3427': 'habitar, sentar-se', 'H7200': 'ver', 'H3045': 'conhecer, saber', 'H5002': 'declaração, "diz"', 'H2388': 'ser forte, fortalecer', 'H5493': 'desviar, remover', 'H2398': 'pecar', 'H7965': 'paz, bem-estar', 'G4160': 'fazer', 'G1492': 'saber, ver', 'G2064': 'vir, ir', 'G2316': 'Deus', 'G5547': 'Cristo, Ungido', 'G1520': 'um', 'H0259': 'um, primeiro', 'G2962': 'senhor, Senhor', 'H0136': 'Senhor', 'H3069': 'SENHOR', 'G3165': 'me, mim', 'H4994': 'por favor', 'H1992': 'eles', 'H3541': 'assim', 'H4616': 'para que, por causa de', 'G4098': 'cair', 'G2983': 'receber, tomar', 'G1453': 'despertar, ressuscitar', 'G4100': 'crer, confiar', 'G0025': 'amar', 'G5368': 'amar, gostar', 'G3340': 'arrepender-se', 'H7716': 'cordeiro', 'H7307': 'espírito, vento, sopro', 'G4151': 'espírito, vento', 'H2617': 'bondade, amor leal', 'H5315': 'alma, vida, ser', 'H1696': 'falar', 'H4191': 'morrer', 'G1325': 'dar', 'G3004': 'dizer', 'G2036': 'dizer', 'G6063': 'saber', 'H0539': 'crer, ser firme', 'H7650': 'jurar', 'H3372': 'temer', 'G1831': 'sair', 'G1525': 'entrar', 'G0565': 'ir embora', 'G2476': 'ficar de pé', 'G0611': 'responder', 'G4198': 'ir, seguir', 'H1288': 'abençoar', 'G2127': 'abençoar', 'G0649': 'enviar', 'G4982': 'salvar, curar', 'G0863': 'deixar, perdoar', 'H3467': 'salvar', 'H1350': 'resgatar', 'H7462': 'pastorear', 'H7911': 'esquecer', 'H2142': 'lembrar', 'H8130': 'odiar', 'H0157': 'amar', 'H7503': 'afrouxar, desistir', 'H6942': 'consagrar', 'H7819': 'imolar', 'H1984': 'louvar', 'H0497': 'Eleade', 'G2041': 'obra', 'G0040': 'santo', 'G1391': 'glória', 'G0225': 'verdade', 'H9031': 'teu, te', 'H9032': 'tua, te', 'H9033': 'dele, o', 'H9034': 'dela, a', 'H9036': 'vosso, vos'}
nome = lambda c: c.startswith('N:')
FUNC = re.compile(r'^[GHA]:(?!N\b|A\b|V\b)')
limpa = lambda s: re.sub(r'\s*[.!?:]+$', '', s).strip()
R = {}; cont = collections.Counter()
for f in glob.glob('dados/lexico/*.json'):
    L = json.load(open(f))
    for e in L:
        c, g, r = e['c'], limpa(e['g']), [w for w, _ in e['r']]; tot = sum(q for _, q in e['r'])
        if e['k'] in FIXO: g = FIXO[e['k']]; q = 'fixo'
        elif nome(c) and r: g = '-'.join(p.capitalize() for p in r[0].split('-')); q = 'nome'
        elif ':V' in c and re.search(r'(ar|er|ir|or|se)$', g.split(',')[0].split('/')[0].strip()): g = re.split(r'\s*[:/(]', g)[0]; g = g[0].lower() + g[1:]; q = 'verbo'
        elif FUNC.search(c): g = g[:1].lower() + g[1:]; q = 'função'
        elif r and e['r'][0][1] >= 1:
            base = [r[0]]
            for w, n in e['r'][1:3]:
                if n >= .2 * e['r'][0][1] and not any(w[:4] == b[:4] for b in base): base.append(w)
            g = ', '.join(base); q = 'texto'
        else: g = g[:1].lower() + g[1:] if not nome(c) else g; q = 'traduzido'
        g = ' '.join(w for i, w in enumerate(g.split()) if i == 0 or w != g.split()[i - 1]); e['g'] = g; R[e['k']] = g; cont[q] += 1
        if nome(c) and len(e['s']) == 1: e['s'] = [g]
    open(f, 'w').write('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False, separators=(',', ':')) for e in L) + '\n]\n')
I = json.load(open('dados/lexico-indice.json'))
for x in I: x[3] = R[x[0]]
open('dados/lexico-indice.json', 'w').write('[\n' + ',\n'.join(json.dumps(e, ensure_ascii=False, separators=(',', ':')) for e in I) + '\n]\n')
print(cont)
