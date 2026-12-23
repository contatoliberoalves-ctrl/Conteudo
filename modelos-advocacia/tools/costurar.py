"""Costura os quadros de capturar.mjs numa imagem do site inteiro e, se pedido, corta ladrilhos para revisão.
Uso: python3 costurar.py <pasta caps> <nome> <ladrilhos 0|1>"""
import json, os, sys
from PIL import Image

caps, nome, lad = sys.argv[1], sys.argv[2], sys.argv[3] == '1'
for tag in ('d', 'm'):
    meta = json.load(open(os.path.join(caps, f'_q-{nome}-{tag}.json')))
    dsf, H = meta['dsf'], meta['H']
    ims = [(Image.open(q['f']).convert('RGB'), q['y']) for q in meta['quadros']]
    W = ims[0][0].width
    full = Image.new('RGB', (W, round(H * dsf)), 'white')
    for im, y in ims:
        full.paste(im, (0, round(y * dsf)))
    full.save(os.path.join(caps, f'{nome}-{tag}-full.png'))
    for q in meta['quadros']:
        os.remove(q['f'])
    os.remove(os.path.join(caps, f'_q-{nome}-{tag}.json'))
    if lad:
        # ladrilhos para olhar: computador 1440x1200 css (reduzido a 1200 px de largura); celular 3 telas lado a lado
        if tag == 'd':
            passo = round(1200 * dsf)
            for i, y in enumerate(range(0, full.height, passo), 1):
                t = full.crop((0, y, W, min(full.height, y + passo)))
                t = t.resize((1200, round(t.height * 1200 / W)), Image.LANCZOS)
                t.save(os.path.join(caps, f'{nome}-d-t{i:02d}.jpg'), quality=88)
        else:
            passo = round(1100 * dsf); cols = 4
            partes = [full.crop((0, y, W, min(full.height, y + passo))) for y in range(0, full.height, passo)]
            for i in range(0, len(partes), cols):
                g = partes[i:i + cols]
                folha = Image.new('RGB', (cols * (W // 2 + 16), passo // 2), (120, 120, 120))
                for j, t in enumerate(g):
                    folha.paste(t.resize((W // 2, t.height // 2), Image.LANCZOS), (j * (W // 2 + 16), 0))
                folha.save(os.path.join(caps, f'{nome}-m-t{i // cols + 1:02d}.jpg'), quality=88)
    print(f'   {nome}-{tag}-full.png {full.width}x{full.height}')
