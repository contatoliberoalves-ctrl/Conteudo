"""Referências cruzadas (OpenBible, CC BY): as 8 mais votadas por versículo."""
import collections, re
from comum import *
ix = {o: i for i, o in enumerate(OSIS)}
def cod(r):
    m = re.match(r'(\w+)\.(\d+)\.(\d+)$', r); return ix[m[1]] * 1000000 + int(m[2]) * 1000 + int(m[3])
R = collections.defaultdict(list)
for l in open(FONTES / 'xref/cross_references.txt'):
    if l.startswith('From'): continue
    a, b, v = l.split('\t')[:3]
    if int(v) < 3: continue
    p = b.split('-'); fim = cod(p[1]) if len(p) > 1 else 0; ini = cod(p[0])
    R[cod(a)].append((int(v), [ini, fim % 1000] if fim and fim // 1000 == ini // 1000 else [ini]))
liv = collections.defaultdict(lambda: collections.defaultdict(dict))
for k, L in R.items():
    L.sort(key=lambda x: -x[0]); liv[k // 1000000][k // 1000 % 1000][k % 1000] = [x[1] for x in L[:8]]
INI = [0, 11, 19, 27, 43]  # um arquivo por bloco de livros (igual ao GRUPO_REF do leitor.js)
for n, a in enumerate(INI):
    b = (INI + [66])[n + 1]
    grava(f'refs-{n}.json', {IDS[i]: [{'c': c, 'r': liv[i][c]} for c in sorted(liv[i])] for i in range(a, b)})
