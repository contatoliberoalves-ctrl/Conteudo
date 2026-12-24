#!/usr/bin/env python3
"""Recorta a Eduarda do fundo (modelo BiRefNet-portrait do rembg) para os layouts com ela inteira na tela,
como nas referências "Seja bem-vinda" e "Eu sou a Dani". Grava fotos/pessoa-<nome>.png (fora do git), cortado rente.
Só as fotos de PESSOAS: recorte limpo, sem garrafa ou buraco. Roda uma foto por processo (o modelo usa ~4 GB):
  for n in gesticulando joinha duvida noiva trevi toscana guarda-chuva; do python3 pessoas.py $n; done
pip install rembg onnxruntime"""
import sys, pathlib
from PIL import Image, ImageOps
from rembg import remove, new_session
PESSOAS = ['blazer', 'rindo', 'gesticulando', 'joinha', 'duvida', 'noiva', 'trevi', 'toscana', 'guarda-chuva']
R = pathlib.Path(__file__).parent / 'fotos'
s = new_session('birefnet-portrait')
for n in sys.argv[1:] or PESSOAS:
    im = ImageOps.exif_transpose(Image.open(R / f'eduarda-{n}.jpg')).convert('RGB'); im.thumbnail((2000, 2000))
    out = remove(im, session=s); out = out.crop(out.getchannel('A').getbbox())
    out.save(R / f'pessoa-{n}.png'); print(n, out.size)
