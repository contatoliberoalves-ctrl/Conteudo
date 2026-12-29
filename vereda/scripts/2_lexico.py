"""Léxico: dados/lexico/<balde>.json, dados/lexico-indice.json e glosa em português de cada palavra em dados/original/."""
import pickle, re, collections, html, os
import ctranslate2, sentencepiece
from comum import *
textos, orig, alin, tradu = pickle.load(open(FONTES / 'base.pkl', 'rb'))
PARADAS = set('a o e de da do das dos que em no na nos nas um uma os as para com por se ao à aos às ele ela eles elas seu sua seus suas lhe lhes eu tu nós vós me te vos nos não é foi era são também mais como quando pois porque mas pelo pela pelos pelas teu tua meu minha isto este esta isso todo todos toda todas ti mim'.split())
usados = collections.Counter(t[2] for l in orig.values() for vs in l.values() for t in vs if t[2])
ent = {}
for arq in ('TBESG', 'TBESH'):
    for l in open(next((FONTES / 'step/Lexicons').glob(arq + '*')), encoding='utf-8-sig'):
        f = l.rstrip('\n').split('\t')
        m = re.match(r'^([GH]\d+)[A-Za-z]?$', f[0]) if len(f) >= 8 else None
        if not m: continue
        k = m[1]
        if k not in usados or (k in ent): continue
        d = f[7]
        if k[0] == 'G':
            d = re.sub(r'<re>.*?</re>', '', d); s = [re.sub(r'<[^>]+>', '', x).strip(' ,;:.') for x in re.findall(r'<b>(.*?)</b>', d)]
            s = [x for x in s if re.search(r'[a-z]{3}', x) and not re.search(r'[α-ωἀ-ῼ]', x)]
        else:
            s = [re.sub(r'<[^>]+>', '', x).strip() for x in re.split(r'<br\s*/?>', d, flags=re.I)]
            s = [x for x in s if re.match(r'^\d', x)] or [x.strip(': ') for x in s[:1]]
            s = [x for x in s if not re.search(r'[\u0590-\u05ff]', x)]
        ent[k] = dict(lema=f[3], tr=f[4], cl=f[5], g=re.sub(r'^.*?: ?', '', f[6]) if k[0] == 'H' and ': ' in f[6] and len(f[6].split(': ')[1]) > 2 else f[6], s=[html.unescape(x)[:220] for x in s[:14]])
print(len(ent), 'verbetes;', len(set(usados) - set(ent)), 'sem verbete')
nome = lambda e: bool(re.search(r':N-?-?[A-Z]*-?[PLT]\b|:N.*-(P|L|T|PG|LG)', e['cl']))
# tradução automática (só termos únicos)
d = next(p for p in (FONTES / 'argos').iterdir() if p.is_dir())
sp = sentencepiece.SentencePieceProcessor(str(d / 'sentencepiece.model')); mt = ctranslate2.Translator(str(d / 'model'), inter_threads=4, intra_threads=1)
rot = re.compile(r'^((?:\d+\w*\)|\d+\w*\.)\s*)?(\((?:Qal|Niphal|Piel|Pual|Hiphil|Hophal|Hithpael|Hithpolel|Polel|Pilpel|Peal|Pael|Aphel|Haphel|Ithpeel|Ithpaal|BDB|TWOT|CLBL)[^)]*\)\s*)?(.*)$')
fr = set()
for e in ent.values():
    fr.add(e['g'])
    for x in e['s']: fr.add(rot.match(x)[3])
fr = [x for x in fr if x]
print(len(fr), 'frases', flush=True)
res = mt.translate_batch([sp.encode(x, out_type=str) for x in fr], beam_size=2, max_batch_size=4096, batch_type='tokens')
T = {}
for x, r in zip(fr, res):
    y = sp.decode(r.hypotheses[0]).strip()
    if x.startswith('to '): y = re.sub(r'^(para|a) (se )?', lambda m: m[2] or '', y)
    T[x] = y[:260] if len(y) < 4 * len(x) + 30 else x
def trad(x):
    m = rot.match(x); return ((m[1] or '') + (m[2] or '') + T.get(m[3], m[3])).strip()
# ocorrências
ind = {}; n = 0; base = []
for i, liv in enumerate(IDS): pass
ocor = collections.defaultdict(list)
for i, liv in enumerate(IDS):
    for (c, v), toks in sorted(orig[liv].items()):
        for s in {t[2] for t in toks if t[2]}: ocor[s].append(i * 1000000 + c * 1000 + v)
bald = collections.defaultdict(list); indice = []
for k, e in sorted(ent.items()):
    r = [(w, q) for w, q in tradu[k].most_common(40)]
    lim = [(w, q) for w, q in r if w not in PARADAS] or r
    tot = sum(q for _, q in r) or 1
    lim = [(w, q) for w, q in lim if q >= max(1, lim[0][1] * .04)][:8]
    g = T.get(e['g'], e['g'])
    oc = ocor[k]; dd = [oc[0]] + [b - a for a, b in zip(oc, oc[1:])] if oc else []
    bald[k[0] + str(int(k[1:]) // 500)].append({'k': k, 'l': e['lema'], 't': e['tr'], 'c': e['cl'], 'g': g.rstrip('.'), 's': [trad(x).rstrip('.') for x in e['s']], 'r': lim, 'n': usados[k], 'o': dd[:600], 'q': len(oc)})
    indice.append([k, e['lema'], e['tr'], g, [w for w, _ in lim[:4]], usados[k]])
for b, L in bald.items(): grava(f'lexico/{b}.json', L)
grava('lexico-indice.json', indice)
# original com glosa: palavra(s) da Bíblia Livre ligadas à palavra; senão, a tradução mais comum
import regex
PAL = regex.compile(r"[\p{L}\p{N}\p{M}]+(?:[-’'][\p{L}\p{N}\p{M}]+)*")
for liv in IDS:
    caps = {}
    for (c, v), toks in sorted(orig[liv].items()):
        gl = [[] for _ in toks]; tx = textos['blj', liv, c].get(v, '')
        for p, i in zip(PAL.findall(tx), alin.get(('blj', liv, c, v), [])):
            if i >= 0: gl[i].append(p)
        out = []
        for t, g in zip(toks, gl):
            g = ' '.join(g)
            x = [t[0].replace('¶', ''), t[1], t[2], t[3], g]
            if t[4]: x.append(t[4])
            out.append(x)
        caps.setdefault(c, {})[v] = out
    grava(f'original/{liv}.json', [[caps[c].get(v, []) for v in range(1, max(caps[c]) + 1)] for c in sorted(caps)])
