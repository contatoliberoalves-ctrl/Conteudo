#!/usr/bin/env python3
"""Moto do boneco do policial: da malha do gerador de IA (GLB com textura) ao 3MF em cores, uma parte por cor.

    python3 moto.py entrada/moto.glb [--comprimento 195] [--frente auto|manter|virar] [--corte-sola 1.5]
                    [--pneus 5] [--sem-cinza] [--sem-amarelo] [--limiar 0.33] [--voxel 0.3]

1. deita o comprimento da moto no eixo x, com a roda da frente em +x;
2. conserta e fecha a malha, põe no comprimento pedido e aplaina o apoio dos pneus (script da skill
   bonecos-3d-impressao; o corte a mais dá aos pneus uma área de apoio de verdade);
3. fura os dois pneus para os pinos da base;
4. passa as cores da textura e reduz a 3 filamentos (1 preto, 2 amarelo, 3 cinza; a moto não usa o 4);
5. grava saida/moto.3mf (uma parte por filamento), os STL de cada cor, saida/moto.stl (uma cor só),
   saida/moto.json, saida/moto-local.npz e, em entrada/encaixe.json, o contorno dos apoios e os pinos (lidos pelo
   base.py).

Eixos da peça: x para a roda da frente, z para cima; a origem fica no chão, no meio entre os dois pneus.
"""
import argparse
import json
from pathlib import Path

import manifold3d as m3
import numpy as np

from comum import FILAMENTOS
from malhas import (AMARELO, CINZA, PRETO, SAIDA, apoios, carregar_colorido, classificar, de_manifold, furo, girar_xy,
                    gravar_peca, limpar, para_manifold, passar_cores, preparar, separar_cores, suavizar, trocas_por_camada,
                    vizinhanca)

AQUI = Path(__file__).parent
PINO_D, PINO_H, FOLGA_FURO = 4.0, 6.0, 0.5
FUNDURA = {AMARELO: 1.6, CINZA: 1.6}           # mm que cada cor entra na peça (as carenagens são finas)


def deitar_em_x(v):
    """Gira em planta para o comprimento (a direção em que a moto é mais comprida) ficar no eixo x."""
    xy = v[:, :2] - v[:, :2].mean(0)
    w, vec = np.linalg.eigh(np.cov(xy.T))
    eixo = vec[:, int(np.argmax(w))]
    return girar_xy(v, -np.degrees(np.arctan2(eixo[1], eixo[0])))


def frente_em_mais_x(v):
    """A frente de uma moto é a ponta mais alta (para-brisa, guidão, espelhos). True se já está em +x."""
    z0, z1 = v[:, 2].min(), v[:, 2].max()
    topo = v[v[:, 2] > z1 - 0.08 * (z1 - z0)]
    meio = (v[:, 0].min() + v[:, 0].max()) / 2
    return float(np.median(topo[:, 0])) >= meio


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrada")
    ap.add_argument("--comprimento", type=float, default=195.0)
    ap.add_argument("--frente", default="auto", choices=["auto", "manter", "virar"],
                    help="auto acha a frente pelo ponto mais alto; se errar, use manter ou virar")
    ap.add_argument("--corte-sola", type=float, default=1.5, help="mm a mais cortados dos pneus, para apoiarem numa área maior")
    ap.add_argument("--pneus", type=float, default=5.0, help="até essa altura (mm) tudo é preto: a banda dos pneus")
    ap.add_argument("--sem-cinza", action="store_true", help="o cinza vira preto (moto preta com detalhes amarelos)")
    ap.add_argument("--sem-amarelo", action="store_true", help="o amarelo vira cinza (poupa as trocas do amarelo)")
    ap.add_argument("--limiar", type=float, default=0.0, help="luminância que separa preto de cinza (0 = automático)")
    ap.add_argument("--voxel", type=float, default=0.3, help="resolução da reconstrução se a malha vier aberta")
    ap.add_argument("--passo", type=float, default=0.3, help="grade (mm) que separa as cores em sólidos")
    a = ap.parse_args()
    SAIDA.mkdir(exist_ok=True)

    v0, f0, rgb0, tem_cor = carregar_colorido(a.entrada)
    lab0, corte = classificar(rgb0, pele=False, corte=a.limiar or None) if tem_cor else (np.full(len(f0), PRETO), None)
    v0 = deitar_em_x(v0)
    virou = (not frente_em_mais_x(v0)) if a.frente == "auto" else a.frente == "virar"
    if virou:
        v0 = girar_xy(v0, 180.0)

    ext = v0.max(0) - v0.min(0)
    alt = a.comprimento * ext[2] / ext[0]
    m, rel, (k, desl) = preparar(v0, f0, alt + a.corte_sola, SAIDA / "moto-prep", a.voxel)
    v0 = v0 * k + desl
    if a.corte_sola > 0:
        m = de_manifold(para_manifold(m).trim_by_plane((0.0, 0.0, 1.0), a.corte_sola).translate((0, 0, -a.corte_sola)))
        v0[:, 2] -= a.corte_sola
    k = a.comprimento / float(m.extents[0])
    m.apply_scale(k)
    v0 *= k

    # origem no meio entre os dois pneus e a linha deles no eixo x (traseiro em -x, dianteiro em +x)
    for _ in range(2):
        chao, pinos, contato = apoios(m, PINO_D, PINO_H)
        tras, diant = (np.array([q.centroid.x, q.centroid.y]) for q in chao[:2])
        meio, ang = (tras + diant) / 2, -np.degrees(np.arctan2(*(diant - tras)[::-1]))
        m.apply_translation([-meio[0], -meio[1], 0])
        v0[:, :2] -= meio
        m.vertices = girar_xy(np.asarray(m.vertices), ang)
        v0 = girar_xy(v0, ang)
    chao, pinos, contato = apoios(m, PINO_D, PINO_H)

    solido = para_manifold(m)
    assert solido.status() == m3.Error.NoError, "malha pronta não é um sólido válido"
    for x, y, d, h, _ in pinos:
        solido -= furo(x, y, d, h, FOLGA_FURO)
    corpo = de_manifold(solido)

    adj, w_adj = vizinhanca(corpo)
    cz = corpo.triangles_center
    if tem_cor:
        lab = passar_cores(v0, f0, lab0, corpo)
        lab = limpar(suavizar(lab, adj, w_adj), adj, w_adj, corpo.area_faces)
        if a.sem_cinza:
            lab[lab == CINZA] = PRETO
        if a.sem_amarelo:
            lab[lab == AMARELO] = CINZA
        lab[cz[:, 2] < a.pneus] = PRETO
        lab = limpar(lab, adj, w_adj, corpo.area_faces)
    else:
        lab = np.full(len(corpo.faces), PRETO)
    for x, y, d, h, _ in pinos:                         # dentro dos furos é sempre preto
        lab[(np.hypot(cz[:, 0] - x, cz[:, 1] - y) < (d + FOLGA_FURO) / 2 + 0.15) & (cz[:, 2] < h + d)] = PRETO

    partes = separar_cores(solido, corpo, lab, FUNDURA, a.passo)
    gravar_peca("moto", "Moto", partes, corpo)
    enc_arq = AQUI / "entrada" / "encaixe.json"
    enc = json.loads(enc_arq.read_text()) if enc_arq.exists() else {}
    enc["moto"] = dict(apoios=[[[round(x, 2), round(y, 2)] for x, y in q.simplify(0.15).exterior.coords[:-1]] for q in chao],
                       pinos=[[round(c, 2) for c in q[:4]] for q in pinos])
    enc_arq.write_text(json.dumps(enc))
    area = corpo.area_faces
    caixa = corpo.bounds[1] - corpo.bounds[0]
    info = dict(entrada=str(a.entrada), comprimento_mm=round(float(caixa[0]), 1), caixa_mm=[round(float(c), 1) for c in caixa],
                faces=int(len(corpo.faces)), volume_cm3=round(solido.volume() / 1000, 1), frente_virada=bool(virou),
                limiar_cinza=corte, textura=tem_cor,
                area_pintada_cm2={FILAMENTOS[c - 1]: round(float(area[lab == c].sum()) / 100, 1) for c in (1, 2, 3)},
                volume_por_cor_cm3={FILAMENTOS[c - 1]: round(q.volume() / 1000, 1) for c, q in sorted(partes.items())},
                entre_eixos_mm=round(float(pinos[1][0] - pinos[0][0]), 1), apoios=len(chao),
                pinos=[dict(x=round(q[0], 1), y=round(q[1], 1), diametro=q[2], altura=q[3], raio_livre=q[4]) for q in pinos],
                furo=dict(folga_no_diametro=FOLGA_FURO, fundura=PINO_H + 0.8), apoio_dos_pneus_mm2=contato,
                trocas=trocas_por_camada(partes), preparo=rel)
    (SAIDA / "moto.json").write_text(json.dumps(info, indent=1, ensure_ascii=False))
    print(json.dumps({c: info[c] for c in info if c != "preparo"}, ensure_ascii=False, indent=1))
    print("alertas do preparo:", rel.get("alertas"))


if __name__ == "__main__":
    main()
