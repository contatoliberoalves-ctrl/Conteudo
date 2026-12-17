# Fotos do cardápio do iFood (Gran Dooces): JPG quadrado 1200×1200 a partir das fotos reais do ensaio.
# Recorte quadrado das fotos reais (panetone inteiro ou o recheio da fatia). inteiro() faz o recorte sobre fundo creme.
# Uso: python3 ifood_fotos.py → saida/ifood/fotos/ (fotos-natal/ fica fora do git)
import os, sys
from PIL import Image, ImageFilter, ImageEnhance
R = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(R, 'fotos-natal'); OUT = os.path.join(R, 'saida/ifood/fotos')
os.makedirs(OUT, exist_ok=True)
CREME = (250, 243, 234)
S = 1200

def inteiro(src, nome, alt=.70):
    from rembg import remove, new_session
    im = Image.open(os.path.join(F, src)).convert('RGB')
    cut = remove(im, session=new_session('isnet-general-use'))
    bb = cut.getbbox(); cut = cut.crop(bb)
    a = cut.split()[3].point(lambda v: 255 if v > 140 else (0 if v < 40 else v))
    cut.putalpha(a)
    h = int(S * alt); w = int(cut.width * h / cut.height)
    if w > S * .8: w = int(S * .8); h = int(cut.height * w / cut.width)
    cut = cut.resize((w, h), Image.LANCZOS)
    bg = Image.new('RGB', (S, S), CREME)
    # luz lateral suave: degradê leve da esquerda para a direita
    g = Image.linear_gradient('L').rotate(90).resize((S, S)).point(lambda v: int(v * .10))
    bg = Image.composite(Image.new('RGB', (S, S), (233, 222, 208)), bg, g)
    x = (S - w) // 2; y = int(S * .53 - h / 2)
    sh = Image.new('L', (S, S), 0); el = Image.new('L', (int(w * 1.05), int(h * .12)), 0)
    from PIL import ImageDraw
    ImageDraw.Draw(el).ellipse([0, 0, el.width - 1, el.height - 1], fill=120)
    sh.paste(el, (x + int(w * .02), y + h - int(el.height * .55)))
    sh = sh.filter(ImageFilter.GaussianBlur(28))
    bg = Image.composite(Image.new('RGB', (S, S), (120, 95, 80)), bg, sh)
    bg.paste(cut, (x, y), cut)
    bg.save(os.path.join(OUT, nome + '.jpg'), quality=92)

def fatia(src, nome, box):
    im = Image.open(os.path.join(F, src)).convert('RGB').crop(box).resize((S, S), Image.LANCZOS)
    im = ImageEnhance.Brightness(im).enhance(1.06); im = ImageEnhance.Color(im).enhance(.95)
    im.save(os.path.join(OUT, nome + '.jpg'), quality=92)

if 'fatias' in sys.argv or len(sys.argv) == 1:
    fatia('ensaio/113.jpg', 'fatia-chocolate-nobre', (60, 560, 1336, 1836))
    fatia('ensaio/117.jpg', 'fatia-pistache', (0, 620, 1180, 1800))
if 'inteiros' in sys.argv or len(sys.argv) == 1:
    # O recorte sobre fundo creme (inteiro) ficou artificial: o pé dos panetones some no tecido do ensaio.
    # Por isso o cardápio usa o recorte quadrado da foto real; o fundo creme fica para a próxima sessão de fotos.
    fatia('ensaio/033.jpg', 'panetone-650g-chocotone', (60, 520, 1278, 1738))
    fatia('ensaio/026.jpg', 'panetone-650g-dubai', (186, 540, 1336, 1690))
    fatia('ensaio/011.jpg', 'panetone-650g-pistache', (250, 730, 1250, 1730))
