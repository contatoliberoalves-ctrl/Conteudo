#!/usr/bin/env python3
"""Tampa da tag NFC do "Chaveiro Multifuncional 4 em 1" (MakerWorld, MKL_Designer) com um emblema embutido em cores.

  python3 personalizar.py             # coroa virada para a argola (emblema de pé com o chaveiro pendurado)
  python3 personalizar.py --deitado   # emblema de pé com o chaveiro deitado

Entrada (fora do git): entrada/suporte_cell.3mf (o projeto original; a tampa é o "Corpo16.stl", do prato
"Tag NFC e Logo") e entrada/logo.webp (PNG ou WebP de fundo transparente: o que for amarelo vira o detalhe e o
resto do desenho vira o emblema).

Saída em saida/ (fora do git): tampa-nfc-logo.3mf, com uma parte por cor (filamentos 1 tampa, 2 emblema,
3 detalhe), e previa.png.

O emblema fica embutido e rente à face de cima (a que aparece no chaveiro). O detalhe amarelo ocupa só as camadas
de cima e tem o emblema (branco) por baixo, para não escurecer sobre a tampa escura. Traços mais finos que
LARGURA_MIN são engrossados até ela. A cavidade da tag e o entalhe do canto não mudam.
Dependências: numpy scipy scikit-image pillow trimesh manifold3d.
"""
import argparse
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
from skimage import measure

AQUI = Path(__file__).resolve().parent
ENTRADA, SAIDA = AQUI / "entrada", AQUI / "saida"
NS = "{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}"
ARQ_TAMPA, ID_TAMPA = "3D/Objects/object_3.model", 1
# corpo do chaveiro (só para a prévia): (id, deslocamento no objeto); o rebaixo da tampa fica centrado em REBAIXO
ARQ_CORPO, PECAS_CORPO, REBAIXO, ARGOLA = "3D/Objects/object_4.model", {3: (0, 0), 4: (-19.4167, 0)}, (12.42, 0.0), (33.2, -16.0)

MARGEM = 1.6          # mm livres entre o desenho e a borda da tampa
PROFUNDIDADE = 0.83   # mm de cor: 4 camadas de 0,2 (a divisa cai entre duas camadas, nunca no meio de uma)
PROF_DETALHE = 0.43   # mm do detalhe amarelo: as 2 camadas de cima
LARGURA_MIN = 0.45    # mm: traço mais fino que isso o bico de 0,4 não faz direito
TOLERANCIA = 0.008    # mm de desvio ao simplificar os contornos
CORES = {"tampa": (24, 26, 38), "emblema": (250, 250, 250), "detalhe": (255, 214, 0)}


def ler_malhas(projeto, arquivo):
    with zipfile.ZipFile(projeto) as z:
        raiz = ET.fromstring(z.read(arquivo))
    saida = {}
    for obj in raiz.iter(NS + "object"):
        m = obj.find(NS + "mesh")
        if m is not None:
            v = np.array([[float(a.get(k)) for k in "xyz"] for a in m.find(NS + "vertices")])
            f = np.array([[int(a.get(k)) for k in ("v1", "v2", "v3")] for a in m.find(NS + "triangles")])
            saida[int(obj.get("id"))] = (v, f)
    return saida


def _grandes(m, area):
    r, _ = ndi.label(m)
    return m & (np.bincount(r.ravel())[r] >= area)


def ler_logo(caminho, borda=40):
    """Máscaras (emblema, detalhe amarelo) recortadas no desenho, com uma borda livre em volta."""
    im = np.asarray(Image.open(caminho).convert("RGBA")).astype(np.float32) / 255
    cheio = im[..., 3] > 0.5
    amarelo = cheio & (im[..., 2] < 0.55) & (im[..., 0] > 0.6)
    emblema = cheio & ~amarelo
    emblema, amarelo = (~_grandes(~_grandes(m, 40), 40) for m in (emblema, amarelo))  # sem ciscos nem furinhos
    ys, xs = np.nonzero(emblema | amarelo)
    corte = (slice(ys.min(), ys.max() + 1), slice(xs.min(), xs.max() + 1))
    return tuple(np.pad(m[corte], borda) for m in (emblema, amarelo))


def engrossar(m, r):
    """Leva os traços com menos de 2r px de largura até essa largura; os grossos ficam como estão."""
    d = ndi.distance_transform_edt(m) - 0.5
    h = np.where(m, d, 0)
    for _ in range(int(np.ceil(r))):  # meia largura do traço: o maior d por perto, sem atravessar os vãos
        h = np.where(m, ndi.maximum_filter(h, size=3), 0)
    raio = np.where(m & (h < r), r - h + d, 0)  # disco que cada ponto do traço fino precisa ter
    saida = m.copy()
    for k in range(1, int(np.ceil(r)) + 1):
        nucleo = raio >= k
        if nucleo.any():
            saida |= ndi.distance_transform_edt(~nucleo) <= k
    return saida


def _area(p):
    return 0.5 * float(np.dot(p[:, 0], np.roll(p[:, 1], -1)) - np.dot(p[:, 1], np.roll(p[:, 0], -1)))


def contornos(m, escala, giro):
    """Polígonos em mm (x para a direita, y para cima, centro do desenho na origem), já girados."""
    campo = ndi.gaussian_filter(m.astype(np.float32), 1.2)
    alt, larg = m.shape
    saida = []
    for c in measure.find_contours(campo, 0.5):
        p = np.column_stack([(c[:, 1] - (larg - 1) / 2) * escala, ((alt - 1) / 2 - c[:, 0]) * escala])
        p = measure.approximate_polygon(p, TOLERANCIA)[:-1]
        if len(p) >= 3 and abs(_area(p)) > 0.01:
            saida.append(p @ giro.T)
    return saida


def gravar_3mf(caminho, partes, nome):
    """Um objeto com uma parte por cor, tudo num arquivo só, e o filamento de cada parte (1, 2, 3...) em
    Metadata/model_settings.config (Bambu Studio / Orca / Anycubic Slicer Next). Sem configuração de impressora."""
    n = len(partes) + 1
    x = ['<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="pt-BR" '
         'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">\n',
         f' <metadata name="Title">{nome}</metadata>\n <resources>\n  <basematerials id="{n + 1}">\n']
    x += ['   <base name="%s" displaycolor="#%02X%02X%02XFF"/>\n' % (pnome, *cor) for pnome, cor, _, _ in partes]
    x.append("  </basematerials>\n")
    for i, (pnome, _, v, f) in enumerate(partes, 1):
        x.append(f'  <object id="{i}" name="{pnome}" type="model" pid="{n + 1}" pindex="{i - 1}">\n   <mesh>\n    <vertices>\n')
        x.append("".join('     <vertex x="%.5f" y="%.5f" z="%.5f"/>\n' % tuple(p) for p in v))
        x.append("    </vertices>\n    <triangles>\n")
        x.append("".join('     <triangle v1="%d" v2="%d" v3="%d"/>\n' % tuple(t) for t in f))
        x.append("    </triangles>\n   </mesh>\n  </object>\n")
    x.append(f'  <object id="{n}" name="{nome}" type="model">\n   <components>\n')
    x += [f'    <component objectid="{i}"/>\n' for i in range(1, n)]
    x.append(f'   </components>\n  </object>\n </resources>\n <build>\n  <item objectid="{n}" transform="1 0 0 0 1 0 0 0 1 128 128 0"/>\n </build>\n</model>\n')
    cfg = ['<?xml version="1.0" encoding="UTF-8"?>\n<config>\n', f'  <object id="{n}">\n',
           f'    <metadata key="name" value="{nome}"/>\n    <metadata key="extruder" value="1"/>\n']
    for i, (pnome, _, _, _) in enumerate(partes, 1):
        cfg.append(f'    <part id="{i}" subtype="normal_part">\n      <metadata key="name" value="{pnome}"/>\n'
                   '      <metadata key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>\n'
                   f'      <metadata key="extruder" value="{i}"/>\n    </part>\n')
    cfg.append("  </object>\n</config>\n")
    tipos = ('<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n'
             ' <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n'
             ' <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>\n</Types>\n')
    rel = ('<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n'
           ' <Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>\n</Relationships>\n')
    with zipfile.ZipFile(caminho, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        z.writestr("[Content_Types].xml", tipos)
        z.writestr("_rels/.rels", rel)
        z.writestr("3D/3dmodel.model", "".join(x))
        z.writestr("Metadata/model_settings.config", "".join(cfg))


def _fonte(tam):
    for f in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"):
        if Path(f).exists():
            return ImageFont.truetype(f, tam)
    return ImageFont.load_default()


def previa(caminho, projeto, secoes, meio, em_pe):
    """Esquerda: a tampa no chaveiro, visto de cima; direita: a tampa ampliada. Com --deitado o chaveiro fica deitado."""
    aa = 2  # desenha no dobro e reduz (bordas lisas)
    # vista de cima; no modo em pé a figura gira +90° para a argola ficar em cima
    tela = (lambda p: np.column_stack([-p[:, 1], -p[:, 0]])) if em_pe else (lambda p: np.column_stack([p[:, 0], -p[:, 1]]))

    def mascara(pols, k, centro, tam):
        m = np.zeros(tam[::-1], bool)
        for p in pols:
            q = tela(np.asarray(p, float)) * k * aa + centro
            im = Image.new("1", tam)
            ImageDraw.Draw(im).polygon([tuple(a) for a in q], fill=1)
            m ^= np.asarray(im)
        return m

    def pintar(img, m, cor):
        img[m] = cor

    def painel(k, larg, alt, com_corpo):
        tam = (larg * aa, alt * aa)
        centro = np.array(tam) / 2
        img = np.full((tam[1], tam[0], 3), (236, 238, 242), np.uint8)
        desloc = np.array(REBAIXO) - meio
        if com_corpo:
            im = Image.new("1", tam)
            d = ImageDraw.Draw(im)
            corpo = ler_malhas(projeto, ARQ_CORPO)
            centro = centro - tela(np.array([[5.0, -4.0]]))[0] * k * aa  # abre espaço para a argola
            for i, (dx, dy) in PECAS_CORPO.items():
                v, f = corpo[i]
                q = tela(v[:, :2] + (dx, dy)) * k * aa + centro
                for t in f:
                    d.polygon([tuple(q[j]) for j in t], fill=1)
            pintar(img, np.asarray(im), (58, 61, 72))
            ax, ay = (tela(np.array([ARGOLA]) + (5.7, -5.7)) * k * aa + centro)[0]
            pil = Image.fromarray(img)
            r = 8 * k * aa
            ImageDraw.Draw(pil).ellipse([ax - r, ay - r, ax + r, ay + r], outline=(150, 154, 166), width=int(1.3 * k * aa))
            img = np.asarray(pil).copy()
        else:
            desloc = -meio
        for nome in ("tampa", "emblema", "detalhe"):
            pols = [np.asarray(p) + desloc for p in secoes[nome]]
            pintar(img, mascara(pols, k, centro, tam), CORES[nome])
        return Image.fromarray(img).resize((larg, alt), Image.LANCZOS)

    a = painel(10, 520, 900, True) if em_pe else painel(10, 900, 520, True)
    b = painel(26, 900, 900, False)
    folha = Image.new("RGB", (a.width + b.width + 60, max(a.height, b.height) + 170), (236, 238, 242))
    folha.paste(a, (20, 90))
    folha.paste(b, (a.width + 40, 90))
    d = ImageDraw.Draw(folha)
    d.text((20, 26), "No chaveiro", font=_fonte(34), fill=(40, 42, 54))
    d.text((a.width + 40, 26), "Tampa ampliada", font=_fonte(34), fill=(40, 42, 54))
    x0, y0 = a.width + 40 + 22, folha.height - 40
    d.line([x0, y0, x0 + 260, y0], fill=(40, 42, 54), width=5)
    d.text((x0 + 275, y0 - 16), "10 mm", font=_fonte(26), fill=(40, 42, 54))
    folha.save(caminho)


def main():
    import manifold3d as m3
    import trimesh

    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--deitado", action="store_true", help="emblema de pé com o chaveiro deitado (padrão: coroa para a argola)")
    ap.add_argument("--projeto", default=ENTRADA / "suporte_cell.3mf", type=Path)
    ap.add_argument("--logo", default=ENTRADA / "logo.webp", type=Path)
    op = ap.parse_args()
    for arq in (op.projeto, op.logo):
        if not arq.exists():
            sys.exit(f"Falta {arq} (fica fora do git: peça ao usuário).")
    SAIDA.mkdir(exist_ok=True)

    v, f = ler_malhas(op.projeto, ARQ_TAMPA)[ID_TAMPA]
    topo = v[:, 2].max()
    face = v[np.isclose(v[:, 2], topo, atol=1e-4)]
    meio, tam = (face.max(0) + face.min(0))[:2] / 2, (face.max(0) - face.min(0))[:2]

    emblema, detalhe = ler_logo(op.logo)
    alt, larg = (n - 80 for n in emblema.shape)  # sem a borda
    if op.deitado:
        giro, escala = np.eye(2), min((tam[0] - 2 * MARGEM) / larg, (tam[1] - 2 * MARGEM) / alt)
    else:  # cima do desenho -> +x da tampa, que é o lado da argola
        giro, escala = np.array([[0.0, 1.0], [-1.0, 0.0]]), min((tam[0] - 2 * MARGEM) / alt, (tam[1] - 2 * MARGEM) / larg)
    r = LARGURA_MIN / escala / 2
    emblema2 = engrossar(emblema, r)
    detalhe2 = engrossar(detalhe, r) & ~emblema
    emblema2 &= ~detalhe2
    print(f"escala {escala * 1000:.2f} µm/px, desenho {larg * escala:.1f} × {alt * escala:.1f} mm, largura mínima {2 * r:.1f} px; "
          f"engrossar somou {100 * (emblema2.sum() / emblema.sum() - 1):.1f}% ao emblema e {100 * (detalhe2.sum() / detalhe.sum() - 1):.1f}% ao detalhe")

    secao = lambda pols: m3.CrossSection([np.asarray(p, np.float64) + meio for p in pols], m3.FillRule.EvenOdd)
    prisma = lambda s, z0, z1: s.extrude(z1 - z0).translate((0.0, 0.0, z0))
    s_det = secao(contornos(detalhe2, escala, giro))
    s_tudo = secao(contornos(emblema2 | detalhe2, escala, giro))
    s_emb = s_tudo - s_det
    z0, zd = topo - PROFUNDIDADE, topo - PROF_DETALHE
    malha = m3.Mesh(vert_properties=v.astype(np.float32), tri_verts=f.astype(np.uint32))
    malha.merge()
    original = m3.Manifold(malha)
    if original.status() != m3.Error.NoError:
        sys.exit(f"A malha da tampa não fechou: {original.status()}")
    solidos = {
        "tampa": original - prisma(s_tudo, z0, topo + 1),
        "emblema": prisma(s_tudo, z0, zd) + prisma(s_emb, zd, topo),
        "detalhe": prisma(s_det, zd, topo),
    }
    lim = s_tudo.bounds()
    folga = min(lim[0] - face.min(0)[0], lim[1] - face.min(0)[1], face.max(0)[0] - lim[2], face.max(0)[1] - lim[3])
    print(f"folga até a borda {folga:.2f} mm; volumes mm³: original {original.volume():.2f}, "
          + ", ".join(f"{k} {s.volume():.2f}" for k, s in solidos.items())
          + f"; soma {sum(s.volume() for s in solidos.values()):.2f}")
    nomes = list(solidos)
    for i, a in enumerate(nomes):
        for b in nomes[i + 1:]:
            print(f"  sobreposição {a} × {b}: {(solidos[a] ^ solidos[b]).volume():.5f} mm³")

    partes = []
    base = v[:, 2].min()
    for i, (nome, s) in enumerate(solidos.items(), 1):
        m = s.to_mesh()
        pv, pf = np.asarray(m.vert_properties)[:, :3].astype(float), np.asarray(m.tri_verts)
        t = trimesh.Trimesh(pv, pf, process=False)
        print(f"  {i}-{nome}: {len(pf)} faces, fechada {t.is_watertight}, corpos {t.body_count}, z {pv[:, 2].min() - base:.2f}..{pv[:, 2].max() - base:.2f}")
        assert t.is_watertight and t.is_winding_consistent and t.volume > 0, nome
        partes.append((f"{i}-{nome}", CORES[nome], pv - (meio[0], meio[1], base), pf))
    gravar_3mf(SAIDA / "tampa-nfc-logo.3mf", partes, "Tampa NFC com logo")

    cantos = np.array([face.min(0)[:2], [face.max(0)[0], face.min(0)[1]], face.max(0)[:2], [face.min(0)[0], face.max(0)[1]]])
    previa(SAIDA / "previa.png", op.projeto,
           {"tampa": [cantos], "emblema": s_emb.to_polygons(), "detalhe": s_det.to_polygons()}, meio, not op.deitado)
    print("gravado em", SAIDA)


if __name__ == "__main__":
    main()
