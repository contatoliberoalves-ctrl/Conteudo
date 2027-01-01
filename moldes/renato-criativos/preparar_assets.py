# Recria fotos/ (fora do git: o repositório é público) a partir do pacote da plataforma Ponto do Verbum:
# fotos do Pastor Renato, capas dos três cursos e recortes das telas da área do aluno (capturas de celular,
# 1170 px de largura). Também prepara o símbolo em moldes/renato-comum/assets/simbolo.png, se faltar.
# Uso: python3 -I preparar_assets.py <pasta 03_Codigo_Fonte> [<pasta com as capturas de tela>]
import shutil, sys
from pathlib import Path
from PIL import Image

aqui = Path(__file__).resolve().parent
pub = Path(sys.argv[1]) / 'public'
fotos = aqui / 'fotos'
fotos.mkdir(exist_ok=True)
for nome, origem in {'pregando.webp': 'renato-pregando.webp', 'retrato.webp': 'renato-retrato.webp',
                     'capa-interpretacao.webp': 'courses/interpretacao/aula-00.webp',
                     'capa-sermoes.webp': 'courses/sermoes/aula-00.webp',
                     'capa-vida-intelectual.webp': 'courses/vida-intelectual/aula-00.webp'}.items():
    shutil.copyfile(pub / origem, fotos / nome)
    print('✓', nome)
simbolo = aqui.parent / 'renato-comum' / 'assets' / 'simbolo.png'
if not simbolo.exists():
    simbolo.parent.mkdir(exist_ok=True)
    m = Image.open(pub / 'verbum-simbolo-mask.png').convert('RGBA')
    m.crop(m.getchannel('A').getbbox()).save(simbolo)
    print('✓ símbolo')
if len(sys.argv) > 2:
    telas = Path(sys.argv[2])
    # nome final: (captura, topo, altura) em px da captura (3x)
    for nome, (origem, y, h) in {'tela-grifos.jpg': ('l-grifo.png', 390, 1960), 'tela-leitura.jpg': ('l-hero.png', 400, 1960),
                                 'tela-curso.jpg': ('c-curso-full.png', 1500, 1960), 'tela-aulas.jpg': ('c-curso-full.png', 2740, 1960)}.items():
        im = Image.open(telas / origem).convert('RGB')
        im.crop((0, y, im.width, y + h)).save(fotos / nome, quality=90)
        print('✓', nome)
