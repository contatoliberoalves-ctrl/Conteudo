# Leva as artes da Gran Dooces (identidades/gran-doces/saida/) para a galeria: cria os "moldes" gran-dooces-*
# em moldes/ (molde.json, dados.json e saida/<post>/1.png, 2.png…), que o galeria/gerar.py e o atualizar.py leem.
# Só as versões atuais (a galeria principal tem limite de arquivos). Rode depois de gerar as artes (natal-*.mjs). Uso: python3 identidades/gran-doces/galeria.py
import json
import shutil
from pathlib import Path

from PIL import Image

raiz = Path(__file__).resolve().parent
S = raiz / 'saida'
moldes = raiz.parent.parent / 'moldes'
PERFIL = 'Gran Dooces · @grandooces'

GRUPOS = {
    'gran-dooces-insta': {
        'nome': 'Gran Dooces · Instagram',
        'descricao': 'Carrossel, stories e fotos de perfil do Natal da Gran Dooces: fotos dos panetones em tela cheia, caixa alta fina em Jost, brilho dourado e fecho em papel creme.',
        'formato': 'Carrossel 1080×1350 · Stories 1080×1920 · Perfil 1080×1080',
        'posts': [
            ('carrossel-natal-v2', 'Carrossel de Natal · 8 slides', 'carrossel-natal-v2/*.jpg'),
            ('stories-natal-v2', 'Stories de Natal · 6 artes', 'stories-natal-v2/*.jpg'),
            ('fotos-de-perfil-natal', 'Fotos de perfil de Natal · 6 opções', 'perfil-natal/*.png'),
        ],
    },
    'gran-dooces-cardapio': {
        'nome': 'Gran Dooces · Cardápio de Natal',
        'descricao': 'Cardápios digitais dos panetones de Natal para mandar no WhatsApp: estilo MA Doces (foto em arco, papel creme) e estilo Vera Mendes (formato de stories).',
        'formato': 'Cardápio 1080×1620 e 1080×1920',
        'posts': [
            ('cardapio-v2-a', 'Cardápio A (estilo MA Doces) · 650 g e recheios novos', 'cardapio-natal-v2/A-ma-doces/*.png'),
            ('cardapio-v2-b', 'Cardápio B (estilo Vera Mendes)', 'cardapio-natal-v2/B-vera-mendes/*.png'),
        ],
    },
    'gran-dooces-impressos': {
        'nome': 'Gran Dooces · Adesivos e impressos',
        'descricao': 'Kit de Natal para imprimir: selos, adesivo da torta, sabor, sacolas, lacre, tag de cordão e Biscoitos de Brownie, em folhas A4 (várias por folha ou uma arte por folha).',
        'formato': 'Folhas A4 para impressão',
        'posts': [
            ('kit-final-resumo', 'Kit final · resumo das peças', 'natal-kit-final/resumo/*.png'),
            ('kit-final-impressao', 'Kit final · várias cópias por folha', 'natal-kit-final/impressao/*.png'),
            ('kit-final-folhas', 'Kit final · uma arte por folha', 'natal-kit-final/folhas/*.png'),
        ],
    },
}

for mid, g in GRUPOS.items():
    pasta = moldes / mid
    shutil.rmtree(pasta / 'saida', ignore_errors=True)
    pasta.mkdir(parents=True, exist_ok=True)
    (pasta / '.gitignore').write_text('saida/\n')
    (pasta / 'molde.json').write_text(json.dumps({
        'nome': g['nome'], 'descricao': g['descricao'], 'formato': g['formato'], 'perfil': PERFIL,
        'projeto': 'gran', 'pedido': 'Crie uma arte da Gran Dooces sobre: '}, ensure_ascii=False, indent=2) + '\n')
    dados = []
    for pid, titulo, padrao in g['posts']:
        arqs = sorted(S.glob(padrao))
        if not arqs:
            print(f'  ! {mid}/{pid}: nada em saida/{padrao}')
            continue
        out = pasta / 'saida' / pid
        out.mkdir(parents=True)
        for i, a in enumerate(arqs, 1):
            im = Image.open(a).convert('RGB')
            if im.width > 1240:  # folhas A4 a 300 dpi: reduz para a galeria
                im = im.resize((1240, round(im.height * 1240 / im.width)), Image.LANCZOS)
            im.save(out / f'{i}.png')
        dados.append({'id': pid, 'titulo': titulo})
        print(f'✓ {mid}/{pid}: {len(arqs)}')
    (pasta / 'dados.json').write_text(json.dumps(dados, ensure_ascii=False, indent=2) + '\n')
