"""Monta a pasta do Vereda para a Netlify. Uso: python3 scripts/netlify.py /pasta/nova"""
import shutil, sys
from pathlib import Path
R, D = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
if D.exists(): sys.exit('A pasta já existe: escolha uma nova.')
FORA = ('scripts', 'conteudo', 'supabase', 'README.md', 'vercel.json')
n = 0
for p in sorted(R.rglob('*')):
    r = p.relative_to(R)
    if p.is_dir() or r.parts[0] in FORA or p.name.startswith('.') or '__pycache__' in r.parts: continue
    (D / r).parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(p, D / r); n += 1
(D / '_headers').write_text('''/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
/manifest.webmanifest
  Content-Type: application/manifest+json
/fotos/*
  Cache-Control: public, max-age=604800
/vendor/*
  Cache-Control: public, max-age=604800
''')
(D / 'netlify.toml').write_text('[build]\n  publish = "."\n  command = ""\n')
print(n, 'arquivos')
