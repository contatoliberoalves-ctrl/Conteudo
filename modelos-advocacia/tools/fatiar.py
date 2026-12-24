"""Corta a imagem do site inteiro em colunas equilibradas para a página, sempre numa faixa lisa (sem cortar texto ou foto).
Uso: python3 fatiar.py <caps> <nome> <d|m> <altura máx em px css> <máx de colunas> <colunas por página> -> JSON {fatias:[{arq,h,fim}], total}"""
import json, math, os, sys
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
caps, nome, tag, maxcss, maxcols, porpag = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])
full = Image.open(os.path.join(caps, f'{nome}-{tag}-full.png')).convert('RGB')
W, H = full.size
dsf = W / (1440 if tag == 'd' else 390)
maxpx = int(maxcss * dsf)
a = np.asarray(full.convert('L'), dtype=np.int16)
rgb = np.asarray(full, dtype=np.int16)
bordas_px = (np.abs(np.diff(rgb, axis=1)).max(axis=2) > 4).sum(axis=1)   # quantos "degraus" de cor há em cada linha (pega também bordas bem claras de cartões)
troca = np.abs(np.diff(a.mean(axis=1)))                        # mudança de fundo entre linhas
n = min(maxcols, max(1, math.ceil(H / (maxpx * .9))))
if tag == 'd' and n > 1 and n % porpag: n = min(maxcols, n + porpag - n % porpag)   # no computador, páginas cheias
minrun = int(16 * dsf)
def cortar(n):
    cortes, y = [], 0
    for k in range(n - 1):
        resto = n - k
        alvo = y + (H - y) / resto
        melhor = None
        for folga in (.36,):   # janela larga: vale mais cortar num respiro grande entre seções do que colunas idênticas
            lo, hi = int(max(y + maxpx * .35, alvo - maxpx * folga)), int(min(y + maxpx, alvo + maxpx * folga, H - 1))
            if hi - lo < 4: continue
            e = bordas_px[lo:hi]
            lisas = e <= int(e.min()) + 1   # lisa em relação à linha mais lisa da janela: o miolo de um cartão com borda não conta
            runs, i = [], 0
            while i < len(lisas):
                if lisas[i]:
                    j = i
                    while j < len(lisas) and lisas[j]: j += 1
                    runs.append([i, j, i, j])           # início, fim, e o maior trecho liso dentro dele
                    i = j
                else: i += 1
            juntas = []                                  # um fio fino (divisor) no meio de um respiro não o parte em dois
            for r in runs:
                if juntas and r[0] - juntas[-1][1] <= 3 * dsf:
                    ant = juntas[-1]
                    if r[1] - r[0] > ant[3] - ant[2]: ant[2], ant[3] = r[0], r[1]
                    ant[1] = r[1]
                else: juntas.append(r)
            best = -1e9
            for i0, j0, a0, b0 in juntas:
                tam = j0 - i0
                if tam < minrun or b0 - a0 < minrun * .6: continue
                seg = troca[lo + a0:lo + b0 - 1]
                muda = len(seg) and seg.max() > 2
                pos = lo + a0 + (int(np.argmax(seg)) + 1 if muda else (b0 - a0) // 2)
                nota = min(tam / dsf, 150) * 1.5 + (60 if muda else 0) - abs(pos - alvo) / maxpx * 260
                if nota > best: best, melhor = nota, pos
            if melhor is not None: break
        if melhor is None:   # sem faixa lisa larga perto do alvo: a linha mais lisa de toda a janela permitida
            lo, hi = int(y + maxpx * .3), int(min(y + maxpx, H - 1))
            e = bordas_px[lo:hi].astype(float)
            k5 = np.convolve(e, np.ones(7) / 7, mode='same')
            custo = k5 + np.abs(np.arange(lo, hi) - alvo) / maxpx * 6
            melhor = lo + int(np.argmin(custo[4:-4])) + 4
        y = melhor
        cortes.append(y)
    return cortes

while True:   # o menor número de colunas em que tudo cabe sem estourar a altura
    cortes = cortar(n)
    y = cortes[-1] if cortes else 0
    if H - y <= maxpx or n >= maxcols + 4: break
    n += 1
fim = H if H - y <= maxpx else y + maxpx
bordas = [0] + cortes + [fim]
# um resto pequeno no fim (só o rodapé, por exemplo) volta para a coluna anterior quando cabe nela
while len(bordas) > 2 and bordas[-1] - bordas[-2] < maxpx * .22 and bordas[-1] - bordas[-3] <= maxpx:
    del bordas[-2]
saida = []
for k in range(len(bordas) - 1):
    t = full.crop((0, bordas[k], W, bordas[k + 1]))
    arq = f'{nome}-{tag}-s{k + 1:02d}.jpg'
    t.save(os.path.join(caps, arq), quality=90)
    saida.append(dict(arq=arq, h=round(t.height / dsf), fim=round(bordas[k + 1] / dsf)))
print(json.dumps(dict(fatias=saida, total=round(H / dsf))))
