#!/usr/bin/env python3
"""Folha de vistas da peça montada (base + boneco + moto) a partir dos modelos 3D de verdade.

    python3 previa.py sem-moto      # ou com-moto; grava saida/vistas-<versão>.jpg

Usa o Chromium do Playwright (vistas.js / vistas.html). No ambiente em nuvem:
    CHROMIUM_PATH=/opt/pw-browsers/chromium (não precisa) e o proxy de HTTPS_PROXY para baixar o three.js.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import trimesh
from PIL import Image, ImageDraw, ImageFont

from comum import CORES, FILAMENTOS

AQUI = Path(__file__).parent
SAIDA = AQUI / "saida"
FUNDO = (236, 238, 242)


def malha_cor(nome, v, f, cor):
    m = trimesh.Trimesh(np.asarray(v, float), np.asarray(f, int), process=False)
    m.visual = trimesh.visual.TextureVisuals(material=trimesh.visual.material.PBRMaterial(
        baseColorFactor=[*CORES[cor], 255], metallicFactor=0.0, roughnessFactor=0.6, name=cor))
    m.metadata["name"] = nome
    return nome, m


def cena_glb(versao, caminho, so_base=False):
    cena = trimesh.Scene()
    b = np.load(SAIDA / f"base-{versao}.npz")
    for nome, m in (malha_cor("base_preto", b["vp"], b["fp"], "preto"), malha_cor("base_amarelo", b["va"], b["fa"], "amarelo")):
        cena.add_geometry(m, node_name=nome, geom_name=nome)
    for peca in ([] if so_base else ["boneco", "moto"]):
        arq = SAIDA / f"{peca}-montado-{versao}.npz"       # vértices já na posição da montagem + filamento por face
        if not arq.exists():
            continue
        d = np.load(arq)
        for k, cor in enumerate(FILAMENTOS, 1):
            faces = d["f"][d["fil"] == k]
            if len(faces):
                nome, m = malha_cor(f"{peca}_{cor}", d["v"], faces, cor)
                m.remove_unreferenced_vertices()
                cena.add_geometry(m, node_name=nome, geom_name=nome)
    cena.export(caminho)


def fonte(tam, negrito=True):
    for f in ([AQUI / "fontes" / "Montserrat-800.ttf"] if negrito else []) + [
            Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"), Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")]:
        if Path(f).exists():
            return ImageFont.truetype(str(f), tam)
    return ImageFont.load_default()


def folha(versao, vistas, colunas, titulo, saida, so_base=False, opcoes=None):
    pasta = SAIDA / "vistas" / versao
    pasta.mkdir(parents=True, exist_ok=True)
    glb = pasta / "cena.glb"
    cena_glb(versao, glb, so_base)
    cfg = pasta / "vistas.json"
    cfg.write_text(json.dumps({"opcoes": opcoes or {}, "superamostra": 2, "vistas": vistas}))
    r = subprocess.run(["node", str(AQUI / "vistas.js"), str(glb), str(pasta), str(cfg)], capture_output=True, text=True)
    print(r.stdout.strip()[-400:], r.stderr.strip()[-400:])
    assert r.returncode == 0 and "[erro]" not in r.stdout
    lw, tit, vao = vistas[0]["largura"], 54, 3
    linhas = [vistas[i:i + colunas] for i in range(0, len(vistas), colunas)]
    alturas = [max(v["altura"] for v in l) for l in linhas]             # cada linha da folha tem a altura da sua vista maior
    img = Image.new("RGB", (colunas * lw + (colunas + 1) * vao, 70 + sum(h + tit + vao for h in alturas) + vao), (255, 255, 255))
    d = ImageDraw.Draw(img)
    d.text((18, 16), titulo, font=fonte(30), fill=(20, 20, 24))
    y = 70
    for linha, lh in zip(linhas, alturas):
        for j, v in enumerate(linha):
            x = vao + j * (lw + vao)
            d.rectangle([x, y, x + lw - 1, y + tit + lh - 1], fill=FUNDO)
            im = Image.open(pasta / f"{v['nome']}.png").convert("RGBA").resize((lw, v["altura"]), Image.LANCZOS)
            img.paste(im, (x, y + tit), im)
            d.text((x + 16, y + 14), v.get("titulo", v["nome"]), font=fonte(22), fill=(40, 40, 46))
        y += lh + tit + vao
    img.save(saida, quality=92)
    return saida


if __name__ == "__main__":
    versao = sys.argv[1] if len(sys.argv) > 1 else "sem-moto"
    so_base = "--base" in sys.argv
    if so_base:
        info = json.loads((SAIDA / f"base-{versao}.json").read_text())

        def perto(peca, folga, alt):
            """Caixa (nos eixos da cena: x, z da peça, -y da peça) em volta dos rebaixos de uma peça."""
            pts = np.vstack([r["contorno"] for r in info["rebaixos"] if r["peca"] == peca])
            (x0, y0), (x1, y1) = pts.min(0) - folga, pts.max(0) + folga
            return [[float(x0), 12.0, float(-y1)], [float(x1), 14.0 + alt, float(-y0)]]

        vistas = [dict(nome="cima", titulo="De cima", az=0, el=90, largura=760, altura=900, fov=16),
                  dict(nome="frente34", titulo="Frente (3/4)", az=-28, el=32, largura=760, altura=900, fov=16),
                  dict(nome="encaixe", titulo="Encaixe do boneco: rebaixo de cada bota + pino", az=-24, el=42,
                       largura=760, altura=520, fov=14, margem=0.92, caixa=perto("boneco", 14, 12))]
        if any(r["peca"] == "moto" for r in info["rebaixos"]):
            vistas.append(dict(nome="encaixe-moto", titulo="Encaixe da moto: rebaixo de cada pneu + pino", az=-24, el=42,
                               largura=760, altura=520, fov=14, margem=0.92, caixa=perto("moto", 12, 8)))
        else:
            vistas.append(dict(nome="tras", titulo="De trás", az=180, el=24, largura=760, altura=520, fov=14, margem=0.95))
        vistas += [dict(nome="lado", titulo="De lado: placa preta com a mesma altura em toda a volta", az=90, el=3,
                        largura=760, altura=300, fov=10, margem=0.95),
                   dict(nome="frente", titulo="De frente", az=0, el=3, largura=760, altura=300, fov=10, margem=0.95),
                   dict(nome="texto-esq", titulo="Parede da frente: nome", az=-38, el=16, largura=760, altura=450, fov=14, margem=0.95),
                   dict(nome="texto-dir", titulo="Parede da frente: turma e ano", az=38, el=16, largura=760, altura=450, fov=14, margem=0.95)]
        print(folha(versao, vistas, 2, f"Base {versao.replace('-', ' ')}: placa preta de 14 mm, logo em relevo de 4 mm, rebaixos e pinos de encaixe",
                    SAIDA / f"vistas-base-{versao}.jpg", so_base=True))
    else:
        nomes = [("frente", "Frente", 0, 6), ("f34e", "3/4 esquerda", -35, 12), ("f34d", "3/4 direita", 35, 12),
                 ("lado-e", "Lado esquerdo", -90, 6), ("costas", "Costas", 180, 6), ("lado-d", "Lado direito", 90, 6),
                 ("c34e", "Costas 3/4", 145, 12), ("cima", "De cima", 0, 90)]
        vistas = [dict(nome=n, titulo=t, az=a, el=e, largura=640, altura=800) for n, t, a, e in nomes]
        print(folha(versao, vistas, 4, f"Boneco do policial, versão {versao.replace('-', ' ')}: modelo 3D final",
                    SAIDA / f"vistas-{versao}.jpg"))
