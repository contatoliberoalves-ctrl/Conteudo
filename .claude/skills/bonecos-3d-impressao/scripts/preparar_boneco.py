#!/usr/bin/env python3
"""
Prepara um boneco (malha orgânica vinda de IA: Tripo, Meshy, Hunyuan3D, TRELLIS etc.)
para impressão 3D: conserta a malha, deixa fechada (watertight), põe na escala,
aplaina o pé, opcionalmente adiciona base com nome, checa partes finas e
saliências (overhangs), gera prévias PNG e exporta STL + 3MF.

Uso:
  python3 preparar_boneco.py entrada.glb --altura 80 --saida pasta/
  opções: --base 50 (diâmetro mm) --base-altura 4
          --bico 0.4 --camada 0.12 --voxel auto --sem-corte-pe
          --oco 2.0 (casca em mm, para resina)
Dependências: pip install trimesh manifold3d libigl scikit-image fast_simplification scipy numpy matplotlib networkx rtree
"""
import argparse, json, os, sys
import numpy as np
import trimesh

def carregar(caminho):
    m = trimesh.load(caminho, force="scene")
    if isinstance(m, trimesh.Scene):
        geoms = [g for g in m.dump() if isinstance(g, trimesh.Trimesh)]
        if not geoms:
            sys.exit("Nenhuma malha encontrada no arquivo.")
        m = trimesh.util.concatenate(geoms)
    # descarta textura/cor: impressão FDM só precisa da geometria
    return trimesh.Trimesh(vertices=m.vertices, faces=m.faces, process=True)

def orientar_em_pe(m):
    """Modelos de IA (glb) vêm com Y para cima; impressora usa Z para cima."""
    ext = m.extents
    if ext[1] > ext[2] * 1.15:  # mais alto em Y do que em Z -> gira
        m.apply_transform(trimesh.transformations.rotation_matrix(np.pi / 2, [1, 0, 0]))
    return m

def reparo_basico(m):
    m.merge_vertices()
    m.update_faces(m.nondegenerate_faces())
    m.update_faces(m.unique_faces())
    m.remove_unreferenced_vertices()
    trimesh.repair.fix_normals(m)
    trimesh.repair.fill_holes(m)
    return m

def remesh_voxel(m, pitch):
    """Força uma malha fechada, sem buracos nem auto-interseções, reconstruindo o
    volume por 'winding number' (funciona mesmo com malha furada/sobreposta).
    Perde detalhe menor que 'pitch', mas resolve o 'erro na hora de imprimir'."""
    import igl
    from skimage import measure
    lo, hi = m.bounds
    lo = lo - 2 * pitch; hi = hi + 2 * pitch
    eixos = [np.arange(lo[i], hi[i], pitch) for i in range(3)]
    G = np.stack(np.meshgrid(*eixos, indexing="ij"), -1).reshape(-1, 3)
    V = np.asarray(m.vertices, dtype=np.float64); F = np.asarray(m.faces, dtype=np.int64)
    w = np.concatenate([igl.fast_winding_number(V, F, G[i:i + 2_000_000])
                        for i in range(0, len(G), 2_000_000)])
    vol = w.reshape([len(e) for e in eixos])
    v, f, _, _ = measure.marching_cubes(vol, 0.5, spacing=(pitch,) * 3)
    out = trimesh.Trimesh(v + lo, f[:, ::-1], process=True)
    trimesh.smoothing.filter_taubin(out, iterations=8)
    out = reparo_basico(out)
    partes = out.split(only_watertight=False)
    if len(partes) > 1:  # remove "poeira" flutuante, mantém peças relevantes
        maior = max(abs(p.volume) for p in partes)
        partes = [p for p in partes if abs(p.volume) > maior * 0.002]
        out = trimesh.util.concatenate(partes)
    return out

def uniao_por_pecas(m):
    """Se cada peça já é fechada (ex.: cabeça + corpo + braços sobrepostos),
    une tudo por booleana exata — preserva 100% do detalhe."""
    import manifold3d as mf
    pecas = m.split(only_watertight=False)
    if not all(p.is_watertight for p in pecas):
        return None
    return de_manifold(mf.Manifold.batch_boolean([para_manifold(p) for p in pecas], mf.OpType.Add))

def para_manifold(m):
    import manifold3d as mf
    return mf.Manifold(mf.Mesh(vert_properties=np.asarray(m.vertices, dtype=np.float32),
                               tri_verts=np.asarray(m.faces, dtype=np.uint32)))

def de_manifold(man):
    mm = man.to_mesh()
    return trimesh.Trimesh(vertices=mm.vert_properties[:, :3], faces=mm.tri_verts, process=True)

def checar(m, bico, camada, angulo=50):
    rel = {}
    rel["fechada_watertight"] = bool(m.is_watertight)
    rel["volume_valido"] = bool(m.is_volume)
    rel["pecas_soltas"] = int(len(m.split(only_watertight=False)))
    rel["dimensoes_mm"] = [round(float(x), 1) for x in m.extents]
    rel["volume_cm3"] = round(float(abs(m.volume)) / 1000, 1) if m.is_volume else None
    # saliências: faces viradas para baixo mais inclinadas que o limite (fora o pé)
    n = m.face_normals
    zmin = m.bounds[0][2]
    centros = m.triangles_center
    baixo = (n[:, 2] < -np.cos(np.radians(angulo))) & (centros[:, 2] > zmin + 0.6)
    area = m.area_faces
    rel["area_saliente_pct"] = round(float(area[baixo].sum() / area.sum() * 100), 1)
    # espessura: raio para dentro a partir de amostras da superfície
    pts, idx = trimesh.sample.sample_surface_even(m, 1500)
    dirs = -m.face_normals[idx]
    origens = pts + dirs * 1e-3
    esp = np.full(len(pts), np.inf)
    for i in range(0, len(pts), 100):  # em lotes, para não estourar a memória
        loc, ray_i, _ = m.ray.intersects_location(origens[i:i+100], dirs[i:i+100], multiple_hits=False)
        if len(loc):
            esp[i + ray_i] = np.linalg.norm(loc - origens[i + ray_i], axis=1)
    minimo = 2 * bico  # duas linhas de parede
    finos = esp < minimo
    rel["espessura_minima_recomendada_mm"] = minimo
    rel["pontos_finos_pct"] = round(float(finos.mean() * 100), 1)
    rel["espessura_p5_mm"] = round(float(np.percentile(esp[np.isfinite(esp)], 5)), 2) if np.isfinite(esp).any() else None
    alertas = []
    if not rel["fechada_watertight"]:
        alertas.append("Malha não está fechada: o fatiador pode errar. Rode de novo com --voxel menor.")
    if rel["pecas_soltas"] > 1:
        alertas.append(f"{rel['pecas_soltas']} peças separadas (ex.: acessório solto). Una ou imprima à parte.")
    if rel["pontos_finos_pct"] > 3:
        alertas.append(f"{rel['pontos_finos_pct']}% da superfície tem menos de {minimo} mm de espessura "
                       "(dedos, cabelo, espada, orelhas). Aumente a escala, engrosse essas partes ou use bico 0.2/resina.")
    if rel["area_saliente_pct"] > 8:
        alertas.append(f"{rel['area_saliente_pct']}% da área em saliência > {angulo}°: use suporte em árvore (tree/organic).")
    altura = rel["dimensoes_mm"][2]
    if altura / camada < 300:
        alertas.append(f"Com camada {camada} mm o boneco terá só {int(altura/camada)} camadas: detalhes do rosto vão sumir. "
                       "Use camada 0.08–0.12 ou aumente a altura.")
    base_xy = m.extents[:2].min()
    if altura / max(base_xy, 1e-6) > 3.5:
        alertas.append("Boneco alto e estreito: risco de tombar/descolar. Adicione base (--base) ou brim de 5 mm.")
    rel["alertas"] = alertas
    rel["mascara_finos"] = None
    return rel, pts, finos

def previas(m, pasta, pts=None, finos=None):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from mpl_toolkits.mplot3d.art3d import Poly3DCollection
    vistas = [("frente", 10, -90), ("lado", 10, 0), ("costas", 10, 90), ("iso", 25, -60)]
    fig = plt.figure(figsize=(16, 5))
    if len(m.faces) > 30000:
        try:
            m = m.simplify_quadric_decimation(face_count=30000)
        except Exception:
            pass
    tri = m.triangles
    luz = np.clip(m.face_normals @ np.array([0.3, -0.6, 0.75]), 0.15, 1)
    cores = np.stack([luz * 0.85, luz * 0.75, luz * 0.6, np.ones_like(luz)], axis=1)
    lo, hi = m.bounds
    c = (lo + hi) / 2; r = (hi - lo).max() / 2
    for i, (nome, el, az) in enumerate(vistas):
        ax = fig.add_subplot(1, 4, i + 1, projection="3d")
        pc = Poly3DCollection(tri, facecolors=cores, linewidths=0)
        ax.add_collection3d(pc)
        if pts is not None and finos is not None and finos.any():
            p = pts[finos]
            ax.scatter(p[:, 0], p[:, 1], p[:, 2], c="red", s=2)
        ax.set_xlim(c[0]-r, c[0]+r); ax.set_ylim(c[1]-r, c[1]+r); ax.set_zlim(c[2]-r, c[2]+r)
        ax.view_init(el, az); ax.set_axis_off(); ax.set_title(nome)
    plt.suptitle("Prévia (pontos vermelhos = partes finas demais)")
    plt.tight_layout()
    caminho = os.path.join(pasta, "previa.png")
    plt.savefig(caminho, dpi=110); plt.close()
    return caminho

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrada")
    ap.add_argument("--saida", default="saida_boneco")
    ap.add_argument("--altura", type=float, default=80, help="altura final em mm")
    ap.add_argument("--bico", type=float, default=0.4)
    ap.add_argument("--camada", type=float, default=0.12)
    ap.add_argument("--voxel", default="auto", help="'auto', 'nao' ou tamanho em mm")
    ap.add_argument("--base", type=float, default=0, help="diâmetro da base redonda em mm (0 = sem base)")
    ap.add_argument("--base-altura", type=float, default=4)
    ap.add_argument("--sem-corte-pe", action="store_true")
    ap.add_argument("--oco", type=float, default=0, help="esvaziar com casca de X mm (resina)")
    a = ap.parse_args()
    os.makedirs(a.saida, exist_ok=True)

    m = orientar_em_pe(carregar(a.entrada))
    m = reparo_basico(m)
    m.apply_scale(a.altura / m.extents[2])

    problema = (not m.is_watertight) or len(m.split(only_watertight=False)) > 1
    if problema and a.voxel == "auto":
        try:
            u = uniao_por_pecas(m)
            if u is not None and u.is_watertight:
                print("Peças unidas por booleana exata."); m = u; problema = False
        except Exception as e:
            print("União exata falhou:", e)
    if a.voxel != "nao" and (problema or a.voxel not in ("auto",)):
        pitch = max(0.3, a.altura / 300) if a.voxel == "auto" else float(a.voxel)
        print(f"Reconstruindo malha fechada (resolução {pitch:.2f} mm)...", flush=True)
        m = remesh_voxel(m, pitch)
        m.apply_scale(a.altura / m.extents[2])

    # centraliza e apoia na mesa
    m.apply_translation([-m.bounds.mean(axis=0)[0], -m.bounds.mean(axis=0)[1], -m.bounds[0][2]])

    try:
        man = para_manifold(m)
        import manifold3d as mf
        if not a.sem_corte_pe:
            # corta 0.8 mm do pé para criar uma sola plana (adesão na mesa)
            corte = 0.8
            man = man.trim_by_plane([0, 0, 1], corte)
            man = man.translate([0, 0, -corte])
        if a.oco > 0:
            interno = de_manifold(man)
            interno_s = interno.copy()
            # casca simples: desloca vértices para dentro pela normal
            interno_s.vertices -= interno_s.vertex_normals * a.oco
            man = man - para_manifold(reparo_basico(interno_s))
        if a.base > 0:
            base = mf.Manifold.cylinder(a.base_altura, a.base / 2, a.base / 2, 96)
            man = man.translate([0, 0, a.base_altura - 0.3]) + base  # 0.3 mm de penetração para fundir
        m = de_manifold(man)
    except Exception as e:
        print("Aviso: etapa booleana falhou:", e)

    rel, pts, finos = checar(m, a.bico, a.camada)
    stl = os.path.join(a.saida, "boneco.stl")
    m.export(stl)
    try:
        m.export(os.path.join(a.saida, "boneco.3mf"))
    except Exception:
        pass
    rel["arquivos"] = [stl]
    rel["previa"] = previas(m, a.saida, pts, finos)
    rel.pop("mascara_finos", None)
    with open(os.path.join(a.saida, "relatorio.json"), "w") as f:
        json.dump(rel, f, ensure_ascii=False, indent=2)
    print(json.dumps(rel, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
