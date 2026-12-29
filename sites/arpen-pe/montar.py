# Monta o site da ARPEN-PE a partir de src/: gera index.html (site completo, pronto para hospedar junto
# com a pasta img/) e previa.html (prévia no claude.ai, sem doctype/html/head/body; fica fora do git).
# Gera também sw.js (serviço do aplicativo, a partir de src/sw.js) com a lista de arquivos a guardar e a versão da montagem.
# Uso: python3 sites/arpen-pe/montar.py
import hashlib, json, os
from pathlib import Path

AQUI = Path(__file__).resolve().parent
SRC = AQUI / 'src'
TITULO = 'ARPEN Pernambuco'
DESCRICAO = 'Informação, cidadania e formação para o registro civil de Pernambuco.'
# Endereço público do site (ex.: https://www.arpenpe.org.br/), usado na prévia de link (WhatsApp, redes). Sem ele, a imagem da prévia
# fica com caminho relativo, que a maioria das redes não lê: informe com ARPEN_SITE=https://... python3 montar.py
ENDERECO = os.environ.get('ARPEN_SITE', '').strip()
if ENDERECO and not ENDERECO.endswith('/'):
    ENDERECO += '/'
PREVIA_LINK = (f'<meta property="og:type" content="website">\n<meta property="og:locale" content="pt_BR">\n<meta property="og:site_name" content="{TITULO}">\n'
               f'<meta property="og:title" content="{TITULO}">\n<meta property="og:description" content="{DESCRICAO}">\n'
               f'<meta property="og:image" content="{ENDERECO}img/capa-og.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
               '<meta name="twitter:card" content="summary_large_image">\n'
               + (f'<meta property="og:url" content="{ENDERECO}">\n<link rel="canonical" href="{ENDERECO}">\n' if ENDERECO else ''))
FONTES = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
          '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600'
          '&family=Instrument+Sans:wght@400..700&display=swap">')
ORDEM = ['base.js', 'dados.js', 'publico.js', 'membros.js', 'painel.js', 'rota.js', 'app.js']

css = (SRC / 'site.css').read_text()
corpo = (SRC / 'corpo.html').read_text()
js = '\n'.join((SRC / n).read_text() for n in ORDEM)
assert '</script' not in js.lower()

miolo = f'{FONTES}\n<style>\n{css}</style>\n{corpo}'
(AQUI / 'index.html').write_text(
    '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    f'<title>{TITULO}</title>\n'
    f'<meta name="description" content="{DESCRICAO}">\n{PREVIA_LINK}'
    '<meta name="theme-color" content="#006B4F">\n'
    '<link rel="manifest" href="manifest.webmanifest">\n'
    '<link rel="icon" type="image/png" sizes="32x32" href="icones/icone-32.png">\n'
    '<link rel="apple-touch-icon" href="icones/icone-apple-180.png">\n'
    '<meta name="mobile-web-app-capable" content="yes">\n'
    '<meta name="apple-mobile-web-app-capable" content="yes">\n'
    '<meta name="apple-mobile-web-app-title" content="ARPEN PE">\n'
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'
    f'</head>\n<body>\n{miolo}<script>\n{js}</script>\n</body>\n</html>\n')
(AQUI / 'previa.html').write_text(
    f'<title>{TITULO}</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n{miolo}'
    f'<script>window.ARPEN_PREVIA = true;</script>\n<script>\n{js}</script>\n')
# Serviço do aplicativo: guarda a página, o manifesto, os ícones e as imagens (vídeos ficam de fora).
guardar = ['./', 'index.html', 'manifest.webmanifest'] + sorted(
    f'{pasta}/{a.name}' for pasta in ('icones', 'img') for a in (AQUI / pasta).iterdir()
    if a.suffix.lower() in ('.png', '.webp', '.svg', '.jpg', '.jpeg') and a.name != 'capa-og.jpg')  # a imagem de prévia de link só interessa às redes
marca = hashlib.sha1()
for nome in guardar[1:]:
    marca.update((AQUI / nome).read_bytes())
(AQUI / 'sw.js').write_text((SRC / 'sw.js').read_text().replace('__VERSAO__', marca.hexdigest()[:10]).replace('__ARQUIVOS__', json.dumps(guardar)))
print('index.html e previa.html gerados:', round((AQUI / 'index.html').stat().st_size / 1024), 'KB')
