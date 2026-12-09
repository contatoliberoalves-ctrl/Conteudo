#!/usr/bin/env python3
"""Monta o boneco (e a moto) na base, confere o encaixe e grava as peças na posição da montagem, para a prévia.

    python3 montar.py                 # as duas versões
    python3 montar.py com-moto        # só uma

Antes: boneco.py (e moto.py) e, depois deles, base.py (os rebaixos e os pinos da base saem das malhas medidas).
Confere: pino no eixo do furo, nenhuma peça atravessando a base ou a outra peça, a folga entre o boneco e a moto e
quanto cada peça passa da beira da placa. Grava saida/<peça>-montado-<versão>.npz e saida/montagem-<versão>.json.
"""
import json
import sys
from pathlib import Path

import manifold3d as m3
import numpy as np
from scipy.spatial import cKDTree
from shapely.geometry import MultiPoint, Polygon

from base import ALT_PLACA, VERSOES, espelhar, ler_json
from comum import girar_z

AQUI = Path(__file__).parent
SAIDA = AQUI / "saida"


def solido(v, f):
    s = m3.Manifold(m3.Mesh(vert_properties=np.asarray(v, np.float32), tri_verts=np.asarray(f, np.uint32)))
    assert s.status() == m3.Error.NoError, "malha não é um sólido fechado"
    return s


def montar(versao):
    cfg = VERSOES[versao]
    base = np.load(SAIDA / f"base-{versao}.npz")
    info_base = json.loads((SAIDA / f"base-{versao}.json").read_text())
    preto, amarelo = solido(base["vp"], base["fp"]), solido(base["va"], base["fa"])
    placa = Polygon(espelhar(ler_json("pecas.json", None)["placa"]))
    rel = dict(versao=versao, pecas={})
    postas = {}

    def por(peca, pos, ang=0.0):
        d = np.load(SAIDA / f"{peca}-local.npz")
        info = json.loads((SAIDA / f"{peca}.json").read_text())
        lugar = lambda v: girar_z(v, ang) + (pos[0], pos[1], ALT_PLACA)
        v, vi = lugar(d["v"]), lugar(d["vi"])
        np.savez_compressed(SAIDA / f"{peca}-montado-{versao}.npz", v=v, f=d["f"], fil=d["fil"])
        s = solido(vi, d["fi"])
        # pinos da base x furos da peça: têm de estar no mesmo eixo (a base foi gerada com o encaixe desta malha?)
        na_base = np.array([[q["x"], q["y"], q["d"], q["h"]] for q in info_base["pinos"] if q["peca"] == peca])
        furos = lugar(np.array([[q[0], q[1], 0.0] for q in ler_json("encaixe.json", {})[peca]["pinos"]]))[:, :2]
        assert len(na_base) == len(furos), f"a base tem {len(na_base)} pinos para {peca} e a peça tem {len(furos)} furos: rode base.py"
        desvio = float(np.abs(cKDTree(na_base[:, :2]).query(furos)[0]).max())
        assert desvio < 0.03, f"pinos da base fora do eixo dos furos de {peca} ({desvio:.2f} mm): rode base.py de novo"
        atravessa = dict(placa_mm3=round((s ^ preto).volume(), 2), relevo_e_pinos_mm3=round((s ^ amarelo).volume(), 2))
        assert max(atravessa.values()) < 2.0, f"{peca} atravessa a base: {atravessa}"
        sombra = MultiPoint(vi[::7, :2]).convex_hull
        rel["pecas"][peca] = dict(altura_mm=round(float(vi[:, 2].max() - ALT_PLACA), 1), topo_mm=round(float(vi[:, 2].max()), 1),
                                  pinos=[dict(d=q[2], h=q[3], furo_d=round(q[2] + info["furo"]["folga_no_diametro"], 2),
                                              furo_fundo=info["furo"]["fundura"]) for q in na_base.tolist()],
                                  atravessa_a_base=atravessa,
                                  passa_da_beira_da_placa_mm=round(float(sombra.hausdorff_distance(sombra.intersection(placa))), 1))
        postas[peca] = (s, vi)

    por("boneco", (cfg["boneco"][0], -cfg["boneco"][1]))
    if cfg["moto"]:
        por("moto", (cfg["moto"]["centro"][0], -cfg["moto"]["centro"][1]), -cfg["moto"]["rumo"])
        (sb, vb), (sm, vm) = postas["boneco"], postas["moto"]
        cruza = (sb ^ sm).volume()
        folga = float(cKDTree(vb[::3]).query(vm[::3])[0].min())
        rel["boneco_x_moto"] = dict(cruzam_mm3=round(cruza, 2), folga_mm=round(folga, 1))
        assert cruza < 1.0, f"o boneco e a moto se atravessam ({cruza:.0f} mm³): afaste a moto em VERSOES (base.py)"
    else:
        (SAIDA / f"moto-montado-{versao}.npz").unlink(missing_ok=True)
    rel["altura_total_mm"] = max(p["topo_mm"] for p in rel["pecas"].values())
    (SAIDA / f"montagem-{versao}.json").write_text(json.dumps(rel, indent=1, ensure_ascii=False))
    return rel


if __name__ == "__main__":
    for versao in ([a for a in sys.argv[1:] if not a.startswith("--")] or list(VERSOES)):
        print(json.dumps(montar(versao), ensure_ascii=False))
