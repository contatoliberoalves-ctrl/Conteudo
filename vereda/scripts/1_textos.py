"""Versões + original + alinhamento (eflomal) -> dados/biblia/<ver>/<livro>.json e dados/original/<livro>.json"""
import json, re, glob, collections, pickle, tempfile, os
import regex, eflomal
from comum import *
PAL = regex.compile(r"[\p{L}\p{N}\p{M}]+(?:[-’'][\p{L}\p{N}\p{M}]+)*")
textos = {}; subt = {}
def limpa(partes, par):
    s = '¶' if par else ''
    for x in partes:
        if isinstance(x, str): s += ('' if not s or s[-1] in '\n¶' else ' ') + x
        elif 'text' in x: s += ('\n' if x.get('poem') and s.strip('¶') and s[-1] != '\n' else ('' if not s or s[-1] in '\n¶' else ' ')) + x['text']
        elif 'lineBreak' in x and s and s[-1] not in '\n¶': s += '\n'
    s = re.sub(r'[ \t]+', ' ', s); s = re.sub(r' ([,.;:!?”’»)\]])', r'\1', s); s = re.sub(r'([“‘«(\[]) ', r'\1', s)
    return s.strip(' \n')
for v, arq in VERSOES.items():
    for b in json.load(open(FONTES / f'{arq}.json'))['books']:
        if b['id'] not in USFM: continue
        for c in b['chapters']:
            c = c['chapter']; par = True; vs = {}
            for x in c['content']:
                if x['type'] == 'line_break': par = True
                elif x['type'] == 'hebrew_subtitle': subt[v, b['id'].lower(), c['number']] = limpa(x['content'], False)
                elif x['type'] == 'verse':
                    t = limpa(x['content'], par and v != 'blj'); par = False
                    if t: vs[x['number']] = t
            textos[v, b['id'].lower(), c['number']] = vs
# ---------- original
orig = collections.defaultdict(lambda: collections.defaultdict(list))
mapa = {u.capitalize() if u[0].isalpha() else u[0] + u[1:].capitalize(): u.lower() for u in USFM}
for arq in glob.glob(str(FONTES / 'step/Translators Amalgamated OT+NT/TA*.txt')):
    heb = 'TAHOT' in arq
    for l in open(arq, encoding='utf-8-sig'):
        m = re.match(r'^(\w{3})\.(\d+)\.(\d+)(?:[\(\[\{][^#]*)?#(\d+)=(\S+)\t(.*)', l)
        if not m or m[1] not in mapa: continue
        liv, c, v, tipo, f = mapa[m[1]], int(m[2]), int(m[3]), m[5], m[6].rstrip('\n').split('\t')
        if heb:
            if tipo[0] in 'KX': continue
            sup = re.sub(r'\\+$', '', f[0]).replace('/', '').replace('\\', ''); tr = f[1].replace('/', '').replace('\\', '')
            st = re.search(r'\{(H\d+)', f[3]) or re.search(r'(H\d+)', f[3])
            pref = re.findall(r'(H90\d\d)', f[3].split('{')[0])
            orig[liv][c, v].append([sup, tr, st[1] if st else '', f[4], 0, pref, f[2].replace('/', '').strip()])
        else:
            ed = tipo.split('(')[0]
            if 'N' not in ed.upper() and 'K' not in ed.upper(): continue
            s = re.match(r'^(.*?)\s*\(([^)]*)\)', f[0]); st = re.match(r'(G\d+)\w*=(\S+)', f[2])
            if not s: continue
            marca = 0 if ('N' in ed.upper() and 'K' in ed.upper()) else (1 if 'K' in ed.upper() else 2)
            orig[liv][c, v].append([s[1], s[2], st[1] if st else '', st[2] if st else '', marca, [], f[1]])
print({k: sum(map(len, x.values())) for k, x in list(orig.items())[:3]}, sum(len(t) for x in orig.values() for t in x.values()))
# ---------- alinhamento
pal = lambda t: PAL.findall(t)
alin = {}; tradu = collections.defaultdict(collections.Counter); juntos = collections.defaultdict(collections.Counter)
al = eflomal.Aligner(model=3, rel_iterations=1.0) if hasattr(eflomal, 'Aligner') else None
for nome, ini, fim in (('AT', 0, 39), ('NT', 39, 66)):
    chaves, src, tgt = [], [], []
    for v in VERSOES:
        for liv in IDS[ini:fim]:
            for (vv, l2, c), vs in textos.items():
                if vv != v or l2 != liv: continue
                for n, t in vs.items():
                    o = orig[liv].get((c, n)); w = pal(t)
                    if o and w:
                        chaves.append((v, liv, c, n)); src.append([x[2] or 'X' for x in o]); tgt.append([p.lower() for p in w])
    print(nome, len(chaves), flush=True)
    d = tempfile.mkdtemp(); fw, rv = d + '/f', d + '/r'
    al.align([' '.join(s) + '\n' for s in src], [' '.join(t) + '\n' for t in tgt], links_filename_fwd=fw, links_filename_rev=rv, quiet=True)
    for k, s, t, a, b in zip(chaves, src, tgt, open(fw), open(rv)):
        A = {tuple(map(int, p.split('-'))) for p in a.split()}; B = {tuple(map(int, p.split('-'))) for p in b.split()}
        inter = A & B; r = [-1] * len(t)
        for i, j in inter: r[j] = i
        for i, j in sorted(A | B):           # cresce só ao lado de elos já firmes
            if r[j] < 0 and any((i + di, j + dj) in inter for di in (0,) for dj in (-1, 1)): r[j] = i
        alin[k] = r
        if k[0] in ('blj', 'bpm'):
            for i, j in inter: tradu[s[i]][t[j]] += 1
pickle.dump((textos, dict((k, dict(v)) for k, v in orig.items()), alin, tradu), open(FONTES / 'base.pkl', 'wb'))
# ---------- grava versões
for v in VERSOES:
    for liv in IDS:
        caps = sorted(c for (a, b, c) in textos if a == v and b == liv)
        if not caps: continue
        lin = []
        for c in caps:
            vs = textos[v, liv, c]; T = []; A = []
            for n in range(1, max(vs) + 1):
                T.append(vs.get(n, '')); a = alin.get((v, liv, c, n), [])
                A.append(','.join('' if x < 0 else str(x) for x in a))
            r = {'v': T, 'a': A}
            if (v, liv, c) in subt: r['t'] = subt[v, liv, c]
            lin.append(r)
        grava(f'biblia/{v}/{liv}.json', lin)
print('ok')
