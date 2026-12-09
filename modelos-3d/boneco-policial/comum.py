"""Funções comuns do boneco do policial: sólidos (manifold3d), 3MF com uma parte por filamento e STL."""
import zipfile

import manifold3d as m3
import numpy as np
from shapely.geometry.polygon import orient

MESA = 260.0                     # Anycubic Kobra X: 260 x 260 x 260 mm
CORES = {"preto": (24, 24, 26), "amarelo": (245, 192, 0), "cinza": (138, 141, 146), "pele": (224, 172, 135)}
# ordem dos filamentos, igual na base e no boneco: carregue os quatro uma vez só
FILAMENTOS = ["preto", "amarelo", "cinza", "pele"]


def secao(geom):
    """Polígono(s) do shapely -> CrossSection do manifold."""
    aneis = []
    for g in getattr(geom, "geoms", [geom]):
        if g.is_empty:
            continue
        g = orient(g, 1.0)
        aneis.append(np.asarray(g.exterior.coords)[:-1])
        aneis += [np.asarray(r.coords)[:-1] for r in g.interiors]
    return m3.CrossSection(aneis, m3.FillRule.EvenOdd)


def prisma(geom, z0, z1):
    return m3.Manifold.extrude(secao(geom), z1 - z0).translate((0, 0, z0))


def cilindro(x, y, z0, z1, raio, chanfro=0.0, seg=64):
    """Cilindro em pé; com chanfro, a ponta de cima afina (entra fácil no furo)."""
    c = m3.Manifold.cylinder(z1 - z0 - chanfro, raio, raio, seg)
    if chanfro > 0:
        c += m3.Manifold.cylinder(chanfro, raio, raio - chanfro, seg).translate((0, 0, z1 - z0 - chanfro))
    return c.translate((x, y, z0))


def malha(solido):
    m = solido.to_mesh()
    return np.asarray(m.vert_properties, float)[:, :3], np.asarray(m.tri_verts, int)


def girar_z(v, graus, centro=(0.0, 0.0)):
    a = np.radians(graus)
    c, s = np.cos(a), np.sin(a)
    p = np.asarray(v, float).copy()
    x, y = p[:, 0] - centro[0], p[:, 1] - centro[1]
    p[:, 0], p[:, 1] = c * x - s * y + centro[0], s * x + c * y + centro[1]
    return p


_TIPOS = ('<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n'
          ' <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n'
          ' <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>\n</Types>\n')
_REL = ('<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n'
        ' <Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>\n</Relationships>\n')


def _zip(caminho, modelo, cfg):
    with zipfile.ZipFile(caminho, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        z.writestr("[Content_Types].xml", _TIPOS)
        z.writestr("_rels/.rels", _REL)
        z.writestr("3D/3dmodel.model", modelo)
        z.writestr("Metadata/model_settings.config", cfg)


def gravar_3mf(caminho, partes, nome, centro=(MESA / 2, MESA / 2)):
    """Um objeto com uma ou mais partes. Cada parte: dict(nome, filamento, v, f); `filamento` (1..4) é a cor da
    parte. O arquivo se apresenta como projeto do Bambu Studio para os fatiadores da família (Orca, Anycubic Slicer
    Next) já abrirem cada parte no seu filamento; não leva configuração de impressora."""
    n = len(partes) + 1
    x = ['<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="pt-BR" '
         'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" '
         'xmlns:BambuStudio="http://schemas.bambulab.com/package/2021">\n'
         f' <metadata name="Application">BambuStudio-01.07.00.65</metadata>\n <metadata name="BambuStudio:3mfVersion">1</metadata>\n'
         f' <metadata name="Title">{nome}</metadata>\n <resources>\n  <basematerials id="{n + 1}">\n']
    x += ['   <base name="%s" displaycolor="#%02X%02X%02XFF"/>\n' % (f, *CORES[f]) for f in FILAMENTOS]
    x.append("  </basematerials>\n")
    for i, p in enumerate(partes, 1):
        fil = int(p["filamento"])
        x.append(f'  <object id="{i}" name="{p["nome"]}" type="model" pid="{n + 1}" pindex="{fil - 1}">\n   <mesh>\n    <vertices>\n')
        x.append("".join('     <vertex x="%.4f" y="%.4f" z="%.4f"/>\n' % tuple(q) for q in p["v"]))
        x.append("    </vertices>\n    <triangles>\n")
        x.append("".join('     <triangle v1="%d" v2="%d" v3="%d"/>\n' % tuple(t) for t in p["f"]))
        x.append("    </triangles>\n   </mesh>\n  </object>\n")
    x.append(f'  <object id="{n}" name="{nome}" type="model">\n   <components>\n')
    x += [f'    <component objectid="{i}"/>\n' for i in range(1, n)]
    x.append(f'   </components>\n  </object>\n </resources>\n <build>\n  <item objectid="{n}" '
             f'transform="1 0 0 0 1 0 0 0 1 {centro[0]:.3f} {centro[1]:.3f} 0" printable="1"/>\n </build>\n</model>\n')
    cfg = ['<?xml version="1.0" encoding="UTF-8"?>\n<config>\n', f'  <object id="{n}">\n',
           f'    <metadata key="name" value="{nome}"/>\n    <metadata key="extruder" value="{int(partes[0]["filamento"])}"/>\n']
    for i, p in enumerate(partes, 1):
        cfg.append(f'    <part id="{i}" subtype="normal_part">\n      <metadata key="name" value="{p["nome"]}"/>\n'
                   '      <metadata key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>\n'
                   f'      <metadata key="extruder" value="{int(p["filamento"])}"/>\n    </part>\n')
    cfg.append("  </object>\n</config>\n")
    _zip(caminho, "".join(x), "".join(cfg))


def gravar_stl(caminho, v, f):
    v = np.asarray(v, np.float32)
    t = v[np.asarray(f)]
    n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
    reg = np.zeros(len(t), dtype=[("n", "<f4", 3), ("v", "<f4", (3, 3)), ("a", "<u2")])
    reg["n"], reg["v"] = n, t
    with open(caminho, "wb") as arq:
        arq.write(b"boneco-policial".ljust(80, b" "))
        arq.write(np.uint32(len(t)).tobytes())
        arq.write(reg.tobytes())
