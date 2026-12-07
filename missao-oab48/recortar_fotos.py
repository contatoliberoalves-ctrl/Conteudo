# Recorta as fotos do autor para a página de vendas (originais no Drive, pasta das fotos profissionais):
#   foto 1: terno azul, mãos juntas sobre a mesa, parede de tijolos -> img/fotos/hero.webp
#   foto 2: terno azul, notebook na mesa, janela com árvores        -> img/fotos/quadro.webp (seção da mentoria)
# (as duas foram enviadas pelo Líbero no chat, em 1333x2000)
# Uso: python3 recortar_fotos.py <foto1.jpg> <foto2.jpg>
# img/ fica fora do git (repositório público): no site publicado as fotos vêm do bucket "missao" do Supabase
# (envie pelo painel, aba Imagens, com os nomes fotos/hero.webp e fotos/quadro.webp).
import sys
from pathlib import Path
from PIL import Image, ImageOps

AQUI = Path(__file__).resolve().parent
(AQUI / 'img/fotos').mkdir(parents=True, exist_ok=True)
# recortes em fração da foto (esq, topo, dir, base)
CORTES = {'hero': (0.04, 0.13, 0.96, 0.84), 'quadro': (0.04, 0.14, 1.0, 0.86)}
for arq, nome in zip(sys.argv[1:3], ('hero', 'quadro')):
    im = ImageOps.exif_transpose(Image.open(arq)).convert('RGB')
    w, h = im.size
    l, t, r, b = CORTES[nome]
    im = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
    im.thumbnail((1000, 1400))
    im.save(AQUI / 'img/fotos' / f'{nome}.webp', quality=82)
    print(nome, im.size)
