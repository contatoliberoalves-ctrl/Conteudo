"""Prepara a pasta da página do Claude, que aceita no máximo 511 arquivos.
Uso: python3 scripts/pacote.py /pasta/de/saida
Deixa de fora o que só serve à hospedagem própria e põe três JSON pequenos dentro do módulo que os lê."""
import re, shutil, sys
from pathlib import Path
R, S = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
FORA = {'README.md', 'sw.js', 'vercel.json', '.vercelignore', 'js/caminho.js', 'fotos/amarna.webp', 'marca/icone.svg', 'dados/gravuras.json', 'dados/linha.json', 'dados/trilhas.json'}
n = 0
for p in sorted(R.rglob('*')):
    r = p.relative_to(R).as_posix()
    if p.is_dir() or r in FORA or r.split('/')[0] in ('scripts', 'conteudo', 'supabase'): continue
    d = S / r; d.parent.mkdir(parents=True, exist_ok=True); n += 1
    if r.startswith('js/') and p.suffix == '.js' and 'vendor' not in r:
        t = p.read_text()
        for j in ('gravuras', 'linha', 'trilhas'):
            t = t.replace(f"json('{j}.json')", 'Promise.resolve(' + (R / f'dados/{j}.json').read_text().strip() + ')')
        d.write_text(t)
    elif r == 'index.html': d.write_text(re.sub(r'<link rel="icon"[^>]*>\n?', '', p.read_text()))
    else: shutil.copyfile(p, d)
print(n, 'arquivos'); assert n <= 511
