"""Recria assets/ (símbolo e letreiro do Método VDE, fora do git) a partir de uma aula em PPTX do VDE Concursos do Drive do autor.
Uso: python3 logo.py aula.pptx   (usa a imagem da capa, 1920×1080, com o logo à direita: ppt/media/image3.png)"""
import io, os, sys, zipfile
import numpy as np
from PIL import Image, ImageFilter
pptx = os.path.abspath(sys.argv[1]); os.chdir(os.path.dirname(os.path.abspath(__file__))); os.makedirs('assets', exist_ok=True)
S = 10; im = Image.open(io.BytesIO(zipfile.ZipFile(pptx).read('ppt/media/image3.png'))).convert('RGB').crop((1250, 455, 1600, 620))
G = np.asarray(im.getchannel('G').resize((im.width * S, im.height * S), Image.LANCZOS).filter(ImageFilter.GaussianBlur(5))).astype(float)
def sai(x0, x1, lim, cores, nome, larg):
    A = np.clip((G[:, x0:x1] - lim) / 20 + .5, 0, 1); ys, xs = np.where(A > .5); A = A[max(0, ys.min() - 6):ys.max() + 6, max(0, xs.min() - 6):xs.max() + 6]
    for suf, c in cores.items():
        a = np.zeros(A.shape + (4,), np.uint8); a[..., :3] = [int(c[i:i + 2], 16) for i in (0, 2, 4)]; a[..., 3] = (A * 255).astype(np.uint8)
        i = Image.fromarray(a); i.resize((larg, round(larg * i.height / i.width)), Image.LANCZOS).save(f'assets/{nome}-{suf}.png', optimize=True)
sai(60, 1250, 118, {'roxo': '52008F', 'lilas': 'B9A7FF', 'fundo': '64129F', 'fundo2': '4A0A78'}, 'simbolo', 1100)
sai(1290, 3440, 160, {'branco': 'FFFFFF', 'roxo': '52008F'}, 'letreiro', 900)
