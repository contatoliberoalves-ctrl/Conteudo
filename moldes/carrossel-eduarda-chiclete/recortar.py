#!/usr/bin/env python3
"""Recorta o fundo das fotos da Eduarda (fotos/eduarda-*.jpg) e grava fotos/recorte-*.png (fora do git).
Usa o rembg (pip install rembg onnxruntime; o modelo u2net_human_seg é baixado na 1ª vez).
Fica só a maior mancha (a pessoa); restos de mesa ou teclado somem. O PNG sai cortado rente à pessoa."""
import sys, pathlib
import numpy as np
from PIL import Image, ImageOps, ImageFilter
from rembg import remove, new_session
from scipy import ndimage

R = pathlib.Path(__file__).parent / 'fotos'
s = new_session('u2net_human_seg')
alvo = sys.argv[1:] or sorted(p.name for p in R.glob('eduarda-*.jpg'))
for nome in alvo:
    src = R / nome; dst = R / ('recorte-' + src.stem.replace('eduarda-', '') + '.png')
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((1800, 1800))
    out = remove(im, session=s)
    a = np.array(out.getchannel('A')); m = a > 40
    lab, n = ndimage.label(m)
    if n > 1:
        tam = ndimage.sum(m, lab, range(1, n + 1)); keep = lab == (1 + int(np.argmax(tam)))
        keep = ndimage.binary_fill_holes(keep); a = np.where(keep, a, 0).astype('uint8')
    a = np.where(ndimage.binary_erosion(a > 40, iterations=3), a, 0).astype('uint8')  # tira o halo da borda
    h = np.nonzero(a.any(axis=1))[0]
    if len(h): a[h[-1] - 6:, :] = 0  # base reta
    al = Image.fromarray(a).filter(ImageFilter.GaussianBlur(0.6)); out.putalpha(al)
    out = out.crop(al.getbbox()); out.save(dst)
    print(dst.name, out.size)
