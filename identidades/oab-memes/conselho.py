"""Meme "Nunca fiz X… mas posso te dar um conselho? / Não" (formato que viralizou com empresários),
adaptado para a OAB com as fotos do Líbero. Foto em tela cheia 1080×1350, frase em Poppins Bold branca
com contorno preto e o "Não" perto da pessoa.
Fotos: moldes/carrossel-nativo/fotos/ (fora do git). Fonte: Poppins Bold (Google Fonts), em FONTE.
Uso: python3 conselho.py → saida/conselho/01.png …"""
import os
from PIL import Image, ImageOps, ImageDraw, ImageFont

RAIZ = os.path.dirname(os.path.abspath(__file__))
FOT = os.path.join(RAIZ, '../../moldes/carrossel-nativo/fotos')
FONTE = os.environ.get('POPPINS_BOLD', '/tmp/claude-0/pan3/fonts/Poppins_wght_700.ttf')
OUT = os.path.join(RAIZ, 'saida/conselho')
W, H = 1080, 1350

# foto, topo do recorte (0 = topo da foto, 1 = base), zoom, frase, posição do "Não" (x, y)
MEMES = [
    ('libero-mesa.jpg', 0.0, 1.0, 'Nunca fiz uma peça na vida… mas posso te dar um conselho sobre a 2ª fase?', (760, 1020)),
    ('libero-tv-aula.jpg', 0.35, 1.0, 'Nunca dei uma aula pra OAB… mas posso te dar um conselho de como estudar?', (540, 1060)),
    ('libero-notebook.jpg', 0.0, 1.0, 'Nunca passei na OAB… mas posso te dar um conselho?', (540, 930)),
    ('libero-paleto.jpg', 0.0, 1.0, 'Nunca li um enunciado da FGV até o fim… mas posso te dar um conselho?', (540, 1120)),
    ('libero-bracos.jpg', 0.0, 1.0, 'Nunca abri um Vade Mecum… mas posso te dar um conselho?', (790, 900)),
    ('libero-bracos2.jpg', 0.0, 1.0, 'Nunca fiz um simulado… mas posso te dar um conselho?', (540, 1000)),
]

def recorte(nome, topo, zoom):
    im = ImageOps.exif_transpose(Image.open(os.path.join(FOT, nome))).convert('RGB')
    k = max(W/im.width, H/im.height)*zoom
    im = im.resize((round(im.width*k), round(im.height*k)), Image.LANCZOS)
    x0 = (im.width-W)//2; y0 = round((im.height-H)*topo)
    return im.crop((x0, y0, x0+W, y0+H))

def quebra(d, texto, fonte, largura):
    linhas, atual = [], ''
    for p in texto.split():
        t = (atual+' '+p).strip()
        if d.textlength(t, font=fonte) <= largura: atual = t
        else: linhas.append(atual); atual = p
    return linhas+[atual]

def escreve(d, xc, y, linhas, fonte, passo):
    for i, l in enumerate(linhas):
        d.text((xc, y+i*passo), l, font=fonte, fill='white', anchor='ma', stroke_width=5, stroke_fill='black')

os.makedirs(OUT, exist_ok=True)
for n, (foto, topo, zoom, frase, nao) in enumerate(MEMES, 1):
    im = recorte(foto, topo, zoom); d = ImageDraw.Draw(im)
    f = ImageFont.truetype(FONTE, 58)
    linhas = quebra(d, frase, f, 960)
    escreve(d, W//2, 80 if len(linhas) < 3 else 100, linhas, f, 66)
    escreve(d, nao[0], nao[1], ['Não'], f, 70)
    im.save(os.path.join(OUT, f'{n:02d}.png'))
    print('✓', n, len(linhas), 'linhas')
