#!/usr/bin/env python3
"""Prepara as fotos da Eduarda para os posts (fotos/ fica fora do git).
Para cada foto aprovada em FOTOS, acha o rosto (OpenCV) e grava recortes 4:5 com o rosto no terço de cima:
  fotos/retrato-<nome>.jpg  (busto: rosto grande)    fotos/cena-<nome>.jpg  (meio corpo, mostra o lugar)
Fotos de estúdio (fundo roxo) ganham também a versão em duotom vinho → rosa (…-duo.jpg), que casa com a paleta.
Fotos fora de FOTOS não entram em post: tortas, caretas, de costas ou silhueta. pip install opencv-python-headless"""
import pathlib, sys, json
import cv2, numpy as np
from PIL import Image, ImageOps

R = pathlib.Path(__file__).parent / 'fotos'
# nome: (estúdio?, uso)  uso: 'aula' = posts de aula/OAB; 'vida' = bastidores e vida pessoal
FOTOS = {'microfone': (False, 'aula'), 'espelho-blazer': (False, 'vida'), 'elevador': (False, 'vida'), 'vestido-rosa': (False, 'vida'), 'palestra': (False, 'aula'), 'blazer': (False, 'aula'), 'rindo': (True, 'aula'), 'gesticulando': (True, 'aula'), 'joinha': (True, 'aula'), 'duvida': (True, 'aula'), 'explicando': (True, 'aula'), 'trevi': (False, 'vida'), 'coliseu': (False, 'vida'), 'toscana': (False, 'vida'), 'guarda-chuva': (False, 'vida'),
         'casamento-amigos': (False, 'vida'), 'brinde': (False, 'vida'), 'noiva': (False, 'vida')}
casc = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
casc2 = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_profileface.xml')

def rosto(im):
    g = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2GRAY)
    m = min(im.size) // 14
    fs = list(casc.detectMultiScale(g, 1.08, 6, minSize=(m, m))) or list(casc2.detectMultiScale(g, 1.08, 5, minSize=(m, m)))
    if not fs: return None
    return max(fs, key=lambda f: f[2] * f[3])

def corta(im, f, alt_rosto):
    W, H = im.size; x, y, w, h = f
    ch = min(H, h / alt_rosto); cw = ch * 4 / 5
    if cw > W: cw = W; ch = cw * 5 / 4
    cx = x + w / 2; top = y + h / 2 - ch * 0.33
    left = min(max(cx - cw / 2, 0), W - cw); top = min(max(top, 0), H - ch)
    return im.crop((int(left), int(top), int(left + cw), int(top + ch))).resize((1080, 1350), Image.LANCZOS)

def duotom(im):
    g = np.array(ImageOps.autocontrast(im.convert('L'), cutoff=1)).astype(float) / 255
    stops = [(0, (58, 14, 34)), (.35, (150, 38, 88)), (.65, (246, 140, 190)), (1, (255, 242, 248))]
    out = np.zeros(g.shape + (3,))
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        m = (g >= a) & (g <= b); t = ((g - a) / (b - a))[m][:, None]
        out[m] = np.array(ca) * (1 - t) + np.array(cb) * t
    return Image.fromarray(out.astype('uint8'))

# rosto marcado à mão (centro x, centro y, altura do rosto; frações da foto) quando o detector erra ou não acha
MANUAL = {'microfone': (.30, .36, .14), 'vestido-rosa': (.34, .39, .08), 'joinha': (.45, .45, .06), 'duvida': (.45, .42, .06), 'gesticulando': (.47, .44, .055), 'trevi': (.245, .45, .045), 'explicando': (.40, .41, .06), 'guarda-chuva': (.41, .40, .04), 'noiva': (.49, .27, .07)}
info = json.loads((R / 'retratos.json').read_text()) if (R / 'retratos.json').exists() and sys.argv[1:] else {}
for nome in sys.argv[1:] or FOTOS:
    est, uso = FOTOS[nome]
    im = ImageOps.exif_transpose(Image.open(R / f'eduarda-{nome}.jpg')).convert('RGB')
    f = rosto(im)
    if nome in MANUAL:
        W, H = im.size; cx, cy, fh = MANUAL[nome]; h = fh * H; f = (cx * W - h / 2, cy * H - h / 2, h, h)
    if f is None: print('sem rosto:', nome); continue
    for tipo, alt in (('retrato', .13), ('cena', .08)):
        c = corta(im, f, alt); c.save(R / f'{tipo}-{nome}.jpg', quality=90)
    W, H = im.size; x, y, w, h = f
    info[nome] = {'estudio': est, 'uso': uso, 'rosto': [round((x + w / 2) / W, 3), round((y + h / 2) / H, 3), round(h / H, 3)], 'dim': [W, H]}
    print(nome, 'ok')
(R / 'retratos.json').write_text(json.dumps(info, ensure_ascii=False, indent=1))
