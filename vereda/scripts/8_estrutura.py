"""Títulos de assunto, partes de cada livro e parágrafos -> dados/titulos.json, dados/esquema.json, dados/paragrafos.json.
Textos escritos à mão em conteudo/*.txt. Parágrafos: seguem a Nova Bíblia Viva, com pelo menos 3 versículos cada."""
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
L = json.load(open(R / 'dados/livros.json')); ids = [x[0] for x in L]
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
def linhas(*fs):
    for f in fs:
        for l in open(R / 'conteudo' / f):
            if l.strip(): b, r = l.strip().split(': ', 1); yield b, r.split('; ')
tit, esq, par = {}, {}, {}
cap = {b: [len(c['v']) for c in json.load(open(R / f'dados/biblia/blj/{b}.json'))] for b in ids}
for b, xs in linhas('titulos-at.txt', 'titulos-nt.txt'):
    T = {}
    for x in xs:
        m = re.match(r'(\d+)(?:\.(\d+))? (.+)', x); c, v = int(m[1]), int(m[2] or 1)
        assert c <= len(cap[b]) and v <= cap[b][c - 1], (b, x)
        T.setdefault(c, []).append([v, m[3]])
    tit[b] = [T.get(c, []) for c in range(1, len(cap[b]) + 1)]
    falta = [c for c, t in enumerate(tit[b], 1) if not t]
    if falta: print('sem título', b, falta)
for b, xs in linhas('esquema.txt'):
    E = [[int(m[1]), int(m[2]), m[3]] for m in (re.match(r'(\d+)-(\d+) (.+)', x) for x in xs)]
    assert E[0][0] == 1 and E[-1][1] == len(cap[b]) and all(a[1] + 1 == z[0] for a, z in zip(E, E[1:])), (b, E)
    esq[b] = E
for b in ids:
    par[b] = []
    for c, k in enumerate(json.load(open(R / f'dados/biblia/nbv/{b}.json'))):
        t = {v for v, _ in tit[b][c]}; P = []; u = 1
        for v, x in enumerate(k['v'], 1):
            if v in t: u = v
            elif x.startswith('¶') and v - u >= 3 and not any(0 < q - v < 2 for q in t): P.append(v); u = v
        par[b].append(P)
assert set(tit) == set(esq) == set(ids)
for n, o in (('titulos', tit), ('esquema', esq), ('paragrafos', par)):
    (R / f'dados/{n}.json').write_text('{\n' + ',\n'.join(f'"{b}":{J(o[b])}' for b in ids) + '\n}\n'); print(n, sum(len(x) for b in o.values() for x in b) if n != 'esquema' else sum(map(len, o.values())))
