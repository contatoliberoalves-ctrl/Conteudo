# Recorta as fotos do autor para a página de vendas (originais no Drive, pasta das fotos profissionais):
#   DSC08879.JPG (pensativo, terno azul, fundo claro) -> img/fotos/hero.webp
#   DSC08888.JPG (escrevendo no quadro)          -> img/fotos/quadro.webp
# Uso: python3 recortar_fotos.py <DSC08879.JPG> <DSC08888.JPG>
# img/ fica fora do git (repositório público): no site publicado as fotos vêm do bucket "missao" do Supabase
# (envie pelo painel, aba Imagens, com os nomes fotos/hero.webp e fotos/quadro.webp).
import sys
from pathlib import Path
from PIL import Image, ImageOps

AQUI = Path(__file__).resolve().parent
(AQUI / 'img/fotos').mkdir(parents=True, exist_ok=True)
# recortes em fração da foto (esq, topo, dir, base)
CORTES = {'hero': (0.18, 0.24, 0.96, 0.90), 'quadro': (0.36, 0.27, 1.0, 0.86)}
for arq, nome in zip(sys.argv[1:3], ('hero', 'quadro')):
    im = ImageOps.exif_transpose(Image.open(arq)).convert('RGB')
    w, h = im.size
    l, t, r, b = CORTES[nome]
    im = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
    im.thumbnail((1000, 1400))
    im.save(AQUI / 'img/fotos' / f'{nome}.webp', quality=82)
    print(nome, im.size)
