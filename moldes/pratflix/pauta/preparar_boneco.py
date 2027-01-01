#!/usr/bin/env python3
"""Prepara o bonequinho do Líbero (personagens em PNG com fundo transparente) para a plataforma.
Uso: python3 preparar_boneco.py <pasta-ou-zip-dos-personagens>
Os originais ficam no Google Drive do autor (Libero_Filho_40_Personagens.zip); o resultado vai para
fotos-padrao/boneco/*.webp, fora do git, e entra só na versão com foto (dist/com-foto).
O bonequinho é da plataforma: nunca aparece nas artes dos usuários."""
import sys, zipfile, io, pathlib, re
from PIL import Image
R = pathlib.Path(__file__).parent
orig = pathlib.Path(sys.argv[1])
out = R / 'fotos-padrao' / 'boneco'; out.mkdir(parents=True, exist_ok=True)
def itens():
    if orig.suffix == '.zip':
        z = zipfile.ZipFile(orig)
        for n in z.namelist():
            if n.lower().endswith('.png'): yield pathlib.Path(n).stem, Image.open(io.BytesIO(z.read(n)))
    else:
        for f in sorted(orig.rglob('*.png')): yield f.stem, Image.open(f)
tot = 0
for nome, im in itens():
    nome = re.sub(r'^\d+_', '', nome)
    im = im.convert('RGBA'); im = im.crop(im.getbbox())
    im.thumbnail((400, 440), Image.LANCZOS)
    dst = out / f'{nome}.webp'; im.save(dst, 'WEBP', quality=80, method=6)
    tot += dst.stat().st_size
print(len(list(out.glob('*.webp'))), 'poses,', tot // 1024, 'KB')
