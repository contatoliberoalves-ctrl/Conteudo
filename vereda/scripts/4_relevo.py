"""Relevo (AWS Terrain Tiles) e satélite (Sentinel-2 cloudless 2016, EOX, CC BY 4.0) recortados por região.
Altura em PNG: metros = R*256 + G - 1000."""
import math, io, sys, json, urllib.request, concurrent.futures as cf
import numpy as np
from scipy import ndimage
from PIL import Image, ImageEnhance
from comum import *
REG = {  # oeste, sul, leste, norte, zoom relevo, zoom satélite, largura final, largura satélite
    'santa': (33.9, 30.7, 36.6, 33.75, 9, 10, 900, 2048),
    'sinai': (29.8, 27.6, 36.6, 32.4, 8, 9, 1024, 2048),
    'mundo': (9.5, 24.5, 50.5, 44.5, 5, 6, 1400, 2048)}
SEMENTES = [(34.0, 32.5, 0), (31.5, 32.0, 0), (20, 35, 0), (34.75, 29.2, 0), (33.0, 28.8, 0), (36, 27.0, 0), (35, 43.3, 0), (50.3, 28.5, 0), (15, 43, 0), (50.3, 40.9, 1), (28.2, 40.75, 0), (25, 38.8, 0), (35.59, 32.82, 1), (35.49, 31.6, 1), (35.43, 31.12, 1)]
Image.MAX_IMAGE_PIXELS = None
def busca(u):
    for _ in range(4):
        try: return Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'python'}), timeout=30).read())).convert('RGB')
        except Exception as e: err = e
    raise err
def mosaico(url, z, O, S, L, N):
    X = lambda lon: (lon + 180) / 360 * 2 ** z * 256
    Y = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2 ** z * 256
    x0, x1, y0, y1 = X(O), X(L), Y(N), Y(S); tx = range(int(x0) // 256, int(x1) // 256 + 1); ty = range(int(y0) // 256, int(y1) // 256 + 1)
    im = Image.new('RGB', (len(tx) * 256, len(ty) * 256))
    with cf.ThreadPoolExecutor(16) as ex:
        fs = {ex.submit(busca, url.format(z=z, x=x, y=y)): (x, y) for x in tx for y in ty}
        for f in cf.as_completed(fs): x, y = fs[f]; im.paste(f.result(), ((x - tx[0]) * 256, (y - ty[0]) * 256))
    return im.crop((round(x0 - tx[0] * 256), round(y0 - ty[0] * 256), round(x1 - tx[0] * 256), round(y1 - ty[0] * 256)))
(DADOS / 'relevo').mkdir(parents=True, exist_ok=True); meta = {}
for r, (O, S, L, N, zr, zs, w, ws) in REG.items():
    a = np.asarray(mosaico('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png', zr, O, S, L, N)).astype('float32')
    h = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    H = round(w * h.shape[0] / h.shape[1])
    h = np.asarray(Image.fromarray(h, 'F').resize((w, H), Image.LANCZOS)); q = np.clip(np.round(h + 1000), 0, 65535).astype('uint32')
    agua = np.zeros((H, w), 'uint8')      # canal B: água (mar ligado às sementes; lagos pela cota)
    def px(lon, lat):
        yy = lambda la: math.asinh(math.tan(math.radians(la)))
        return int((yy(N) - yy(lat)) / (yy(N) - yy(S)) * H), int((lon - O) / (L - O) * w)
    for lon, lat, lago in SEMENTES:
        if not (O < lon < L and S < lat < N): continue
        i, j = px(lon, lat); ok = h <= 0.5 if not lago else np.abs(h - h[i, j]) < 3
        lab, _ = ndimage.label(ok)
        if lab[i, j]: agua[lab == lab[i, j]] = 128 if lago else 255; print(r, lon, lat, h[i, j], (lab == lab[i, j]).sum())
    Image.fromarray(np.dstack([q >> 8, q & 255, agua]).astype('uint8')).save(DADOS / f'relevo/{r}.png', optimize=True)
    s = mosaico('https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg', zs, O, S, L, N)
    s = ImageEnhance.Brightness(ImageEnhance.Contrast(ImageEnhance.Color(s).enhance(.55)).enhance(.92)).enhance(1.08)   # tira o excesso de amarelo e laranja
    s = s.resize((ws, round(ws * s.height / s.width)), Image.LANCZOS)
    m = Image.fromarray((agua > 0).astype('uint8') * 150).resize(s.size, Image.BILINEAR)       # azula a água, que no satélite sai quase preta
    s.paste(Image.new('RGB', s.size, (34, 104, 138)), (0, 0), m)
    s.save(DADOS / f'relevo/{r}.webp', quality=82)
    meta[r] = dict(o=O, s=S, l=L, n=N, w=w, h=H, min=float(h.min()), max=float(h.max())); print(r, meta[r], s.size, flush=True)
json.dump(meta, open(DADOS / 'relevo/regioes.json', 'w'))
