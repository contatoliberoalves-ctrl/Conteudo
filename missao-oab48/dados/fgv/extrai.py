import subprocess, sys, re, json, os
# uso: python3 -I extrai.py <dir> -> <dir>/q<N>.json com as 80 questões (enunciado, alternativas, gabarito) de cada exame
d = sys.argv[1]
def gab(n):
    t = subprocess.run(['pdftotext', '-layout', f'{d}/g{n}.pdf', '-'], capture_output=True, text=True).stdout.splitlines()
    i = next(k for k, l in enumerate(t) if re.search(r'(TIPO|PROVA) 1\b', l) and 'Mostramos' not in l and 'Exemplo' not in l)
    g = {}
    for l in t[i+1:i+12]:
        nums = re.findall(r'\d+', l)
        if len(nums) >= 10 and not re.search(r'[A-D*]', l):
            cur = [int(x) for x in nums]
        elif re.fullmatch(r'[\sA-D*]+', l) and l.strip():
            letras = l.split()
            for q, x in zip(cur, letras): g[q] = x
        if len(g) == 80: break
    assert len(g) == 80, (n, len(g))
    return g
def limpa(s):
    s = re.sub(r'-\n\s*', '-', s)  # a FGV não separa sílabas: hífen no fim da linha é de palavra composta (representá-lo)
    s = re.sub(r'\s*\n\s*', ' ', s)
    s = re.sub(r'\s*TIPO \d+ ?– ?\w+ ?– ?P[áa]gina \d+', '', s, flags=re.I).replace('\uf020', ' ')
    s = re.sub(r'\s+\d{2}o$', '', s.strip())
    return re.sub(r'\s{2,}', ' ', s).strip()
def questoes(n):
    subprocess.run(['python3', '-I', os.path.join(os.path.dirname(__file__), 'col.py'), f'{d}/p{n}.pdf', f'{d}/c{n}.txt'])
    linhas = open(f'{d}/c{n}.txt').read().splitlines()
    lixo = re.compile(r'^(.{0,40}P[áa]gina \d+|.*EXAME D[OE] ORDEM UNIFICADO.*|\d+o EXAME.*|\d{2}o)$', re.I)
    linhas = [l for l in linhas if not lixo.match(l.replace('\uf020', '').strip())]
    pos, esp = [], 1
    for k, l in enumerate(linhas):
        if l.strip() == str(esp):
            pos.append(k); esp += 1
            if esp > 80: break
    assert len(pos) == 80, (n, len(pos))
    fim = next((k for k in range(pos[-1], len(linhas)) if re.match(r'\s*(Questionário de percepção|QUESTIONÁRIO)', linhas[k])), len(linhas))
    qs = []
    for i, p in enumerate(pos):
        bloco = '\n'.join(linhas[p+1:(pos[i+1] if i < 79 else fim)])
        partes = re.split(r'\n\(?([A-D])\)\s', '\n' + bloco)
        en = partes[0]; alts = {}
        for j in range(1, len(partes) - 1, 2): alts[partes[j]] = partes[j+1]
        qs.append({'n': i+1, 'enunciado': limpa(en), 'alternativas': [limpa(alts.get(x, '')) for x in 'ABCD']})
    return qs
for n in sys.argv[2:]:
  try:
    g = gab(n); qs = questoes(n)
  except Exception as e: print(n, "FALHOU", e); continue
  if 1:
    for q in qs: q['gabarito'] = g[q['n']]
    json.dump(qs, open(f'{d}/q{n}.json', 'w'), ensure_ascii=False, indent=0)
    ruins = [q['n'] for q in qs if not all(q['alternativas']) or len(q['enunciado']) < 40]
    print(n, 'ok', 'anuladas', [q['n'] for q in qs if q['gabarito'] == '*'], 'suspeitas', ruins)
