#!/usr/bin/env python3
"""Recorta uma questão do caderno oficial da FGV (duas colunas) para usar nos vídeos de print.

O caderno fica em prints/ (fora do git). A questão sai como uma tira vertical só com a coluna dela
(1000 px de largura, texto grande), juntando os pedaços quando ela atravessa coluna ou página.

Uso: python3 recortar_questao.py <caderno.pdf> <nº> [--marca REGEX] [--letras A=coral,B=lima] [--saida nome.jpg]
  --marca   passa marca-texto amarelo nas palavras que casam com a regex (só dentro das alternativas com --so-alt)
  --letras  pinta o "(A)", "(B)"… das alternativas indicadas (coral ou lima)
Imprime o tamanho da imagem e quantas marcas fez.
"""
import argparse, re, subprocess, sys, tempfile, glob, os
from PIL import Image, ImageDraw

COL = [(36, 292), (305, 561)]   # faixas das duas colunas, em pontos
TOPO, PE = 54, 786              # miolo da página (sem cabeçalho e rodapé)
ESC = 4                         # 288 dpi = 4 px por ponto
CORES = {'coral': (255, 92, 57), 'lima': (150, 215, 0), 'amarelo': (255, 230, 0)}

def palavras(pdf):
    html = subprocess.check_output(['pdftotext', '-bbox', pdf, '-'], stderr=subprocess.DEVNULL).decode('utf8', 'ignore')
    pags = []
    for p in re.split(r'<page ', html)[1:]:
        pags.append([(float(a), float(b), float(c), float(d), t) for a, b, c, d, t in
                     re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>', p)])
    return pags

def inicios(pags):
    """Posição do número de cada questão: {n: (página, coluna, y)}, na ordem de leitura."""
    achados, esperado = {}, 1
    for pi, ws in enumerate(pags):
        for ci, (x0, x1) in enumerate(COL):
            col = sorted((w for w in ws if x0 - 2 <= w[0] <= x0 + 16 and re.fullmatch(r'\d{1,3}', w[4])), key=lambda w: w[1])
            for w in col:
                if int(w[4]) == esperado:
                    achados[esperado] = (pi, ci, w[1]); esperado += 1
    return achados

def trechos(ini, n):
    """Pedaços (página, coluna, y0, y1) da questão n, até o começo da n+1."""
    (p, c, y) = ini[n]
    fim = ini.get(n + 1)
    out, cur = [], (p, c)
    y0 = y - 3
    while True:
        if fim and (fim[0], fim[1]) == cur:
            out.append((cur[0], cur[1], y0, fim[2] - 4)); break
        out.append((cur[0], cur[1], y0, PE))
        cur = (cur[0], 1) if cur[1] == 0 else (cur[0] + 1, 0)
        y0 = TOPO
        if not fim and len(out) > 1: break
    return [t for t in out if t[3] - t[2] > 8]

def main():
    a = argparse.ArgumentParser(); a.add_argument('pdf'); a.add_argument('n', type=int)
    a.add_argument('--marca'); a.add_argument('--so-alt', action='store_true'); a.add_argument('--letras', default=''); a.add_argument('--saida')
    o = a.parse_args()
    pags = palavras(o.pdf); ini = inicios(pags)
    if o.n not in ini: sys.exit(f'questão {o.n} não encontrada')
    letras = dict(x.split('=') for x in o.letras.split(',') if x)
    partes, marcas = [], 0
    with tempfile.TemporaryDirectory() as tmp:
        for (p, c, y0, y1) in trechos(ini, o.n):
            subprocess.check_call(['pdftoppm', '-r', str(72 * ESC), '-f', str(p + 1), '-l', str(p + 1), '-png', o.pdf, os.path.join(tmp, f'p{p}')])
            im = Image.open(glob.glob(os.path.join(tmp, f'p{p}-*.png'))[0]).convert('RGB')
            d = ImageDraw.Draw(im, 'RGBA'); x0, x1 = COL[c]
            ws = sorted((w for w in pags[p] if x0 - 2 <= w[0] <= x1 and y0 <= w[1] <= y1), key=lambda w: (round(w[1]), w[0]))
            em_alt = False
            for w in ws:
                m = re.fullmatch(r'\(([A-E])\)', w[4])
                if m:
                    em_alt = True
                    if m.group(1) in letras:
                        r, g, b = CORES[letras[m.group(1)]]
                        d.rectangle((w[0] * ESC - 8, w[1] * ESC - 6, w[2] * ESC + 8, w[3] * ESC + 6), fill=(r, g, b, 150), outline=(r, g, b, 255), width=5)
                if o.marca and re.search(o.marca, w[4], re.I) and (em_alt or not o.so_alt):
                    d.rectangle((w[0] * ESC - 5, w[1] * ESC - 3, w[2] * ESC + 5, w[3] * ESC + 3), fill=(255, 230, 0, 130), outline=(255, 170, 0, 255), width=4); marcas += 1
            partes.append(im.crop((int((x0 - 4) * ESC), int(y0 * ESC), int((x1 + 2) * ESC), int(y1 * ESC))))
    tira = Image.new('RGB', (partes[0].width, sum(x.height for x in partes)), 'white'); y = 0
    for x in partes: tira.paste(x, (0, y)); y += x.height
    # tira o branco que sobra embaixo quando a questão é a última da coluna
    caixa = Image.eval(tira.convert('L'), lambda v: 255 if v < 200 else 0).getbbox()
    if caixa: tira = tira.crop((0, 0, tira.width, min(tira.height, caixa[3] + 24)))
    tira = tira.resize((1000, round(tira.height * 1000 / tira.width)), Image.LANCZOS)
    saida = o.saida or f'q{o.n}.jpg'
    tira.save(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'prints', saida), quality=88)
    print(saida, tira.size, 'marcas:', marcas)

if __name__ == '__main__':
    main()
