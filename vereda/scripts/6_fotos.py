"""Converte as fotos baixadas (pasta FONTES/../fotos) para WebP e grava dados/creditos.json."""
import json
from PIL import Image
from comum import *
P = FONTES.parent; (RAIZ / 'fotos').mkdir(exist_ok=True); C = []
for f in ('creditos.json', 'creditos3.json'):
    if (P / f).exists(): C += json.load(open(P / f))
ok = []
for k, a, l, d in C:
    try: im = Image.open(P / f'fotos/{k}.jpg').convert('RGB')
    except Exception: continue
    im.thumbnail((960, 960), Image.LANCZOS); im.save(RAIZ / f'fotos/{k}.webp', quality=78); ok.append([k, a or 'autor no link', l, d])
grava('creditos.json', ok); print(len(ok), 'fotos')
