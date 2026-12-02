#!/usr/bin/env python3
"""Separa o logo (entrada/logo.jpg, fora do git) em camadas vetoriais para animar: grava entrada/logo.json.

O logo tem duas tintas sobre fundo claro. Cada pixel é desmisturado em fundo + azul + dourado, as duas camadas
são ampliadas e contornadas (vetor), e as peças são separadas: os dois traços do dente (com a linha central de
cada um, para o traço "se desenhar"), as letras douradas uma a uma e a palavra manuscrita em azul.
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage import measure, morphology

AQUI = Path(__file__).resolve().parent
K = 4  # ampliação para contornar com precisão de subpixel (main() baixa para imagens grandes)


def camadas(im):
    a = np.asarray(im.convert("RGB")).astype(np.float64)
    fundo = np.median(a[:20, :20].reshape(-1, 3), 0)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    escuro = a.sum(2) < fundo.sum() - 60
    azul = np.median(a[escuro & (b > r + 25) & (r < 90)], 0)
    ouro = np.median(a[escuro & (r > b + 40) & (r > 120)], 0)
    # pixel = fundo + x·(azul - fundo) + y·(ouro - fundo): mínimos quadrados por pixel
    M = np.stack([azul - fundo, ouro - fundo], 1)
    sol = (a - fundo) @ np.linalg.pinv(M).T
    return np.clip(sol[..., 0], 0, 1), np.clip(sol[..., 1], 0, 1), [int(v) for v in azul], [int(v) for v in ouro], [int(v) for v in fundo]


def ampliar(alfa):
    im = Image.fromarray((alfa * 255).astype(np.uint8)).resize((alfa.shape[1] * K, alfa.shape[0] * K), Image.BICUBIC)
    return ndi.gaussian_filter(np.asarray(im).astype(np.float32) / 255, 1.6)


def caminho(alfa_k, mascara_k=None, area_min=40):
    """Contornos (nível 0,5) como um path SVG só (preenchimento par-ímpar), em pixels da imagem original."""
    campo = alfa_k if mascara_k is None else np.where(mascara_k, alfa_k, 0)
    d = []
    for c in measure.find_contours(np.pad(campo, 1), 0.5):
        c = c - 1
        if abs(0.5 * np.sum(c[:-1, 1] * c[1:, 0] - c[1:, 1] * c[:-1, 0])) < area_min * K * K / 16:
            continue
        c = measure.approximate_polygon(c, 0.35)
        pts = " ".join(f"{x / K:.2f} {y / K:.2f}" for y, x in c[:-1])
        d.append(f"M{pts}Z")
    return "".join(d)


def linha_central(mascara):
    """Eixo do traço: o caminho mais longo do esqueleto, como lista de pontos (x, y)."""
    esq = morphology.skeletonize(mascara)
    ys, xs = np.nonzero(esq)
    pontos = {(int(y), int(x)) for y, x in zip(ys, xs)}

    def mais_longe(inicio):
        dist, fila, pai = {inicio: 0}, [inicio], {inicio: None}
        for p in fila:
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    q = (p[0] + dy, p[1] + dx)
                    if q in pontos and q not in dist:
                        dist[q] = dist[p] + (1.4142 if dy and dx else 1.0)
                        pai[q] = p
                        fila.append(q)
        fim = max(dist, key=dist.get)
        trilha = []
        while fim is not None:
            trilha.append(fim)
            fim = pai[fim]
        return trilha

    a = mais_longe(next(iter(pontos)))[0]
    trilha = mais_longe(a)
    pts = np.array([(x, y) for y, x in trilha], float)
    for _ in range(3):  # suaviza
        pts[1:-1] = (pts[:-2] + 2 * pts[1:-1] + pts[2:]) / 4
    largura = float(ndi.distance_transform_edt(mascara).max() * 2)
    return pts[::3].round(2).tolist() + [pts[-1].round(2).tolist()], largura


def main():
    global K
    im = Image.open(AQUI / "entrada" / "logo.jpg")
    K = max(2, min(4, round(4 * 1170 / im.width)))
    azul, ouro, cor_azul, cor_ouro, cor_fundo = camadas(im)
    az_k, ou_k = ampliar(azul), ampliar(ouro)

    def pecas(alfa):
        """Peças ligadas (maiores que um grão), cada uma com a região de pixels mais próximos dela."""
        rot, n = ndi.label(alfa > 0.5)
        tam = ndi.sum(alfa > 0.5, rot, range(1, n + 1))
        for i, t in enumerate(tam, 1):
            if t < 60 * (im.width / 1170) ** 2:
                rot[rot == i] = 0
        _, (iy, ix) = ndi.distance_transform_edt(rot == 0, return_indices=True)
        perto = np.kron(rot[iy, ix], np.ones((K, K), int))
        return rot, perto, ndi.find_objects(rot)

    rot_a, perto_a, cx_a = pecas(azul)
    rot_o, perto_o, cx_o = pecas(ouro)
    caixa = lambda c: [c[1].start, c[0].start, c[1].stop, c[0].stop]
    ids = lambda cx: [i + 1 for i, c in enumerate(cx) if c is not None]
    # o dente fica acima das palavras: em cada tinta, é a peça que começa mais alto
    dente_a = min(ids(cx_a), key=lambda i: cx_a[i - 1][0].start)
    dente_o = min(ids(cx_o), key=lambda i: cx_o[i - 1][0].start)

    def traco(rot, perto, alfa_k, i):
        linha, largura = linha_central(rot == i)
        if linha[0][1] > linha[-1][1]:  # começa por cima
            linha.reverse()
        return {"d": caminho(alfa_k, perto == i), "linha": linha, "largura": round(largura, 1)}

    # letras douradas: junta pedaços da mesma letra (faixas de x que se encostam), da esquerda para a direita
    grupos = []
    for i in sorted([i for i in ids(cx_o) if i != dente_o], key=lambda i: cx_o[i - 1][1].start):
        c = caixa(cx_o[i - 1])
        if grupos and c[0] <= grupos[-1]["caixa"][2] + 1:
            g = grupos[-1]
            g["ids"].append(i)
            g["caixa"] = [min(g["caixa"][0], c[0]), min(g["caixa"][1], c[1]), max(g["caixa"][2], c[2]), max(g["caixa"][3], c[3])]
        else:
            grupos.append({"ids": [i], "caixa": c})
    letras = [{"d": caminho(ou_k, np.isin(perto_o, g["ids"])), "caixa": g["caixa"]} for g in grupos]
    escrita = [i for i in ids(cx_a) if i != dente_a]
    cxs = [caixa(cx_a[i - 1]) for i in escrita]
    news = {"d": caminho(az_k, np.isin(perto_a, escrita)), "caixa": [min(c[0] for c in cxs), min(c[1] for c in cxs), max(c[2] for c in cxs), max(c[3] for c in cxs)]}
    todas = [caixa(c) for c in cx_a + cx_o if c is not None]
    dados = {
        "w": im.width, "h": im.height, "azul": cor_azul, "ouro": cor_ouro, "fundo": cor_fundo,
        "caixa": [min(c[0] for c in todas), min(c[1] for c in todas), max(c[2] for c in todas), max(c[3] for c in todas)],
        "dente_azul": traco(rot_a, perto_a, az_k, dente_a), "dente_ouro": traco(rot_o, perto_o, ou_k, dente_o),
        "letras": letras, "news": news,
    }
    (AQUI / "entrada" / "logo.json").write_text(json.dumps(dados))
    print(f"{len(letras)} letras; caixa {dados['caixa']}; traços com {len(dados['dente_azul']['linha'])} e {len(dados['dente_ouro']['linha'])} pontos, "
          f"larguras {dados['dente_azul']['largura']} e {dados['dente_ouro']['largura']}; azul {cor_azul}, ouro {cor_ouro}, fundo {cor_fundo}")


if __name__ == "__main__":
    main()
