"""Prepara a pasta da página do Claude, que aceita no máximo 511 arquivos.
Uso: python3 scripts/pacote.py /pasta/de/saida
Deixa de fora o que só serve à hospedagem própria e junta os JSON pequenos de dados/ em um só (dados/pacote.json), que o base.js consulta primeiro."""
import json, re, shutil, sys
from pathlib import Path
R, S = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
FORA = {'README.md', 'sw.js', 'vercel.json', '.vercelignore', 'js/caminho.js', 'fotos/amarna.webp', 'marca/icone.svg'}
JUNTA = {p.name: 'pacote' for p in (R / 'dados').glob('*.json') if p.stat().st_size < 60_000}
JUNTA |= {p.relative_to(R / 'dados').as_posix(): 'curtos' for l in ('oba', 'phm', '2jn', '3jn', 'jud') for p in (R / 'dados/biblia').glob(f'*/{l}.json')} # livros de um capítulo
n = 0
for p in sorted(R.rglob('*')):
    r = p.relative_to(R).as_posix()
    if p.is_dir() or r in FORA or r.removeprefix('dados/') in JUNTA or r.split('/')[0] in ('scripts', 'conteudo', 'supabase'): continue
    d = S / r; d.parent.mkdir(parents=True, exist_ok=True); n += 1
    if r == 'js/base.js':
        d.write_text(p.read_text().replace('const cache = new Map();', 'const cache = new Map(), JUNTOS = ' + json.dumps(JUNTA) + ", pac = {};\nconst junto = cam => (pac[JUNTOS[cam]] ??= fetch('dados/' + JUNTOS[cam] + '.json').then(r => { if (!r.ok) throw Error(cam); return r.json(); }).catch(e => { delete pac[JUNTOS[cam]]; throw e; })).then(P => P[cam]);")
             .replace("if (!cache.has(cam)) cache.set(cam, ", "if (!cache.has(cam)) cache.set(cam, JUNTOS[cam] ? junto(cam).catch(e => { cache.delete(cam); throw e; }) : "))
    elif r == 'index.html': d.write_text(re.sub(r'<link rel="icon"[^>]*>\n?', '', p.read_text()))
    else: shutil.copyfile(p, d)
for a in ('pacote', 'curtos'):
    (S / f'dados/{a}.json').write_text(json.dumps({k: json.loads((R / 'dados' / k).read_text()) for k in sorted(JUNTA) if JUNTA[k] == a}, ensure_ascii=False, separators=(',', ':'))); n += 1
print(n, 'arquivos'); assert n <= 511
