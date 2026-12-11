"""Cabeça nova para o boneco: troca a cabeça que veio no corpo pela de outro modelo do gerador de imagem→3D, feito só
da cabeça (GLB com textura, de uma foto de rosto), para o rosto ficar parecido com a pessoa.

1. `carregar_cabeca` / `pintar_cabeca`: a malha da cabeça em pé, olhando para -y, e a cor de cada face (pele ou
   preto: cabelo, sobrancelhas, olhos, bigode), lida da textura;
2. `cabeca_do_corpo`: onde está a cabeça antiga no corpo pronto (rosto, cabelo e orelhas) e a boca da gola;
3. `trocar_cabeca`: tira a cabeça antiga, põe a nova no mesmo lugar e do mesmo tamanho, com um toco de pescoço que
   desce por dentro da gola, e devolve o sólido unido e as faces de origem das cores (corpo sem a cabeça antiga +
   cabeça nova), para a pintura seguir como no resto do boneco.

Eixos: x para a direita de quem olha de frente, y para trás (o boneco olha para -y), z para cima.
"""
import json
from pathlib import Path

import manifold3d as m3
import numpy as np
import shapely
import trimesh
from scipy import ndimage as ndi
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import breadth_first_order, maximum_flow
from scipy.spatial import cKDTree
from shapely.geometry import LineString, Polygon
from shapely.ops import polygonize, unary_union

from comum import secao
from malhas import (AMARELO, CINZA, PELE, PRETO, amostras, carregar_colorido, componentes, de_manifold, girar_xy, limpar,
                    para_manifold, passar_cores, suavizar, vizinhanca, volumes_por_cor)

# pele x escuro na textura da cabeça (CIELAB): a pele é avermelhada (a* alto) mesmo na sombra; cabelo raspado, barba,
# sobrancelha, fone e gola são neutros ou azulados. Abaixo de L_ESCURO é sombra funda ou pelo: escuro
A_PELE, L_ESCURO = 6.0, 24.0
# manchas da pintura da cabeça menores que isto (mm², na escala do boneco) somem; dentro das zonas do rosto, 1/4 disso
MANCHA = {PRETO: 5.0, AMARELO: 0.0, CINZA: 0.0, PELE: 6.0}


def claro_e_vermelho(rgb):
    """Cor (0..1) de cada face -> luminosidade L e a* do CIELAB."""
    from skimage.color import rgb2lab
    lab = rgb2lab(np.clip(rgb, 0, 1).reshape(-1, 1, 3)).reshape(-1, 3)
    return lab[:, 0], lab[:, 1]


def girar_x(v, graus):
    """Gira em torno do eixo x: positivo abaixa o queixo de quem olha para -y."""
    a = np.radians(graus)
    c, s = np.cos(a), np.sin(a)
    return np.c_[v[:, 0], c * v[:, 1] - s * v[:, 2], s * v[:, 1] + c * v[:, 2]]


def girar_y(v, graus):
    """Gira em torno do eixo y: positivo deita a cabeça para o ombro de x positivo."""
    a = np.radians(graus)
    c, s = np.cos(a), np.sin(a)
    return np.c_[c * v[:, 0] + s * v[:, 2], v[:, 1], -s * v[:, 0] + c * v[:, 2]]


def carregar_cabeca(caminho, giro="auto", inclina=0.0):
    """Malha da cabeça (a maior peça do arquivo, vértices das costuras da textura já unidos), em pé e olhando para
    -y. `giro`: auto (múltiplo de 90° que põe a pele para a frente) ou graus; `inclina`: graus que abaixam o queixo
    (foto tirada de baixo dá cabeça empinada). Devolve (trimesh, cor por face)."""
    v, f, rgb, _ = carregar_colorido(caminho)
    m = trimesh.Trimesh(v, f, process=True)
    assert len(m.faces) == len(rgb), "o conserto mexeu nas faces: a cor de cada face se perdeu"
    rot = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(m.faces))
    maior = rot == np.bincount(rot).argmax()
    if not maior.all():                                 # migalhas soltas do gerador
        m.update_faces(maior)
        m.remove_unreferenced_vertices()
        rgb = rgb[maior]
    v = np.asarray(m.vertices, float)
    if giro == "auto":
        lum, verm = claro_e_vermelho(rgb)
        pele = (verm > A_PELE) & (lum > L_ESCURO)
        n = (m.face_normals[pele] * m.area_faces[pele, None]).sum(0)
        giro = float(np.round(((-90.0 - np.degrees(np.arctan2(n[1], n[0]))) % 360.0) / 90.0) * 90.0 % 360.0)
    if float(giro):
        v = girar_xy(v, float(giro))
    if inclina:
        v = girar_x(v, inclina)
    return trimesh.Trimesh(v, m.faces, process=False), rgb


def pintar_cabeca(m, rgb, zonas=(), mm=38.0, frente=0.35):
    """Cor de cada face da cabeça: PELE ou PRETO. A regra geral é a da cor (pele avermelhada); a luz da foto fica
    assada na textura e engana essa regra nos detalhes do rosto, então cada zona de `zonas` (sobrancelha, olho,
    bigode: {"contorno": [[x, z], ...] na vista de frente, "queda": quanto mais escuro que a pele da zona})
    decide por contraste local. `mm` = milímetros por unidade da malha, para o tamanho das manchas que somem.
    Devolve (cores, faces dentro de alguma zona)."""
    lum, verm = claro_e_vermelho(rgb)
    rot = np.where((verm > A_PELE) & (lum > L_ESCURO), PELE, PRETO)
    c, n, area = m.triangles_center, m.face_normals, m.area_faces
    y0, y1 = m.bounds[0][1], m.bounds[1][1]
    na_frente = (n[:, 1] < -0.1) & (c[:, 1] < y0 + frente * (y1 - y0))
    na_zona = np.zeros(len(rot), bool)
    for z in zonas:
        dentro = na_frente & shapely.contains_xy(Polygon(z["contorno"]), c[:, 0], c[:, 2])
        if dentro.sum() < 20:
            continue
        ordem = np.argsort(lum[dentro])
        acum = np.cumsum(area[dentro][ordem])
        pele_da_zona = lum[dentro][ordem][np.searchsorted(acum, 0.85 * acum[-1])]
        rot[dentro] = np.where(lum[dentro] < pele_da_zona - float(z["queda"]), PRETO, PELE)
        na_zona |= dentro
    adj, w = vizinhanca(m)
    rot = suavizar(rot, adj, w, voltas=2)
    rot = limpar(rot, adj, w, area * mm * mm, minimos=MANCHA, fino=na_zona.astype(float))
    return rot, na_zona


def _plano(pontos, pesos):
    """Plano que melhor passa pelos pontos: (centro, normal para cima)."""
    cen = (pontos * pesos[:, None]).sum(0) / pesos.sum()
    _, _, vt = np.linalg.svd((pontos - cen) * np.sqrt(pesos)[:, None], full_matrices=False)
    return cen, vt[2] * (1.0 if vt[2][2] > 0 else -1.0)


def _divisa(m, adj, marca):
    """Arestas entre as faces marcadas e as outras: (pontos médios, comprimentos, as duas pontas de cada aresta)."""
    par = marca[adj[:, 0]] != marca[adj[:, 1]]
    e = m.vertices[m.face_adjacency_edges[par]]
    return e.mean(1), np.linalg.norm(e[:, 0] - e[:, 1], axis=1), e


def gola_propria(m, rot, adj):
    """A gola que vem no modelo da cabeça (o escuro de baixo, que não é o cabelo): faces dela, ou nenhuma."""
    c, area = m.triangles_center, m.area_faces
    nc, comp = componentes(rot, adj)
    area_c = np.bincount(comp, weights=area, minlength=nc)
    topo_c = np.full(nc, -np.inf)
    np.maximum.at(topo_c, comp, c[:, 2])
    escuro_c = np.zeros(nc, bool)
    escuro_c[comp] = rot == PRETO
    z0, z1 = m.bounds[0][2], m.bounds[1][2]
    serve = escuro_c & (topo_c < z0 + 0.45 * (z1 - z0)) & (area_c > 0.02 * area.sum())
    serve[comp[c[:, 2].argmax()]] = False
    return serve[comp]


def lado_da_fonte(n, a, b, cap, fonte, sumidouro):
    """Corte mínimo no grafo das faces (arestas a-b com capacidade inteira `cap`): as faces do lado da fonte."""
    s, t, grande = n, n + 1, 2 ** 28
    lin = np.r_[a, b, np.full(len(fonte), s), sumidouro]
    col = np.r_[b, a, fonte, np.full(len(sumidouro), t)]
    val = np.r_[cap, cap, np.full(len(fonte), grande), np.full(len(sumidouro), grande)].astype(np.int32)
    g = csr_matrix((val, (lin, col)), shape=(n + 2, n + 2))
    sobra = (g - maximum_flow(g, s, t).flow).tocsr()
    sobra.data[sobra.data < 0] = 0
    sobra.eliminate_zeros()
    lado = np.zeros(n + 2, bool)
    lado[breadth_first_order(sobra, s, directed=True, return_predecessors=False)] = True
    return lado[:n]


def cabeca_do_corpo(solido, v0, f0, lab0, altura, passo=0.3):
    """Acha a cabeça no corpo pronto e a boca da gola de onde ela sai. Trabalha num recorte fechado do sólido em
    volta da cabeça. Devolve um dicionário: `mt` (malha do recorte), `cab` (faces da cabeça), o plano da boca da
    gola (`centro`, `normal`, `residuo`), `boca` (contorno da boca visto de cima), `remover` (sólido a tirar: a cabeça
    e um poço raso dentro da gola), a `caixa` do recorte e as medidas da cabeça antiga."""
    k = altura / 230.0
    caixa_s = np.array(solido.bounding_box())
    topo = float(caixa_s[5])
    alto = de_manifold(solido.trim_by_plane((0.0, 0.0, 1.0), topo - 12.0 * k))
    cx, cy = alto.vertices[:, 0].mean(), alto.vertices[:, 1].mean()             # meio da calota do cabelo
    lo = np.array([cx - 34 * k, cy - 34 * k, topo - 62 * k])
    hi = np.array([cx + 34 * k, cy + 34 * k, topo + 1.0])
    recorte = solido
    for eixo in range(3):
        nrm = np.eye(3)[eixo]
        recorte = recorte.trim_by_plane(tuple(nrm), float(lo[eixo]))
        if eixo < 2:
            recorte = recorte.trim_by_plane(tuple(-nrm), float(-hi[eixo]))
    mt = de_manifold(recorte)
    c, area = mt.triangles_center, mt.area_faces
    perto = np.all((v0[f0].mean(1) > lo - 4 * k) & (v0[f0].mean(1) < hi + 4 * k), axis=1)
    lab = passar_cores(v0, f0[perto], lab0[perto], mt)
    adj, w = vizinhanca(mt)
    lab = limpar(suavizar(lab, adj, w), adj, w, area)
    nc, comp = componentes(lab, adj)
    pele_c = np.bincount(comp, weights=area * (lab == PELE), minlength=nc)
    rosto = comp == pele_c.argmax()
    assert pele_c.max() > 300 * k * k, "não achei o rosto do boneco para trocar a cabeça"
    # a cabeça é o lado de cima do corte mais curto entre o rosto + o cocuruto e a borda do recorte; o corte prefere
    # passar pelas divisas de cor (pescoço x gola) e pelos vincos fundos
    borda = (np.abs(c[:, :2] - lo[:2]).min(1) < 1.5 * k) | (np.abs(c[:, :2] - hi[:2]).min(1) < 1.5 * k) | (c[:, 2] < lo[2] + 1.5 * k)
    fonte = (rosto | (c[:, 2] > topo - 4 * k)) & ~borda
    fator = np.where(lab[adj[:, 0]] != lab[adj[:, 1]], 0.15, 1.0) * np.where(~mt.face_adjacency_convex & (mt.face_adjacency_angles > 0.5), 0.6, 1.0)
    cab = lado_da_fonte(len(lab), adj[:, 0], adj[:, 1], np.maximum(np.rint(500 * w * fator), 1), np.nonzero(fonte)[0], np.nonzero(borda)[0])
    assert area[cab].sum() < 6 * pele_c.max() and c[cab, 2].min() > lo[2] + 6 * k, "a cabeça do boneco não se separou do corpo"
    # boca da gola: a linha onde a cabeça encontra o corpo
    pm, le, e = _divisa(mt, adj, cab)
    cen, nrm = _plano(pm, le)
    res = (pm - cen) @ nrm
    aneis = list(polygonize(unary_union([LineString(q[:, :2]) for q in e])))
    assert aneis, "a boca da gola não fechou"
    boca = max(aneis, key=lambda q: q.area)
    boca = Polygon(boca.exterior).buffer(-0.5 * k).simplify(0.05)
    boca = max(getattr(boca, "geoms", [boca]), key=lambda q: q.area)
    d_lo, d_hi = float(cen @ nrm + res.min() - 0.5 * k), float(cen @ nrm + res.max() + 1.0 * k)
    vol = volumes_por_cor(mt, np.where(cab, AMARELO, PRETO), {AMARELO: None}, passo)[AMARELO]
    poco = (m3.Manifold.extrude(secao(boca), float(hi[2] - lo[2])).translate((0.0, 0.0, float(lo[2])))
            .trim_by_plane(tuple(nrm), d_lo).trim_by_plane(tuple(-nrm), -d_hi))
    vc = mt.vertices[np.unique(mt.faces[cab])]
    medidas = dict(largura=float(np.ptp(vc[:, 0])), fundura=float(np.ptp(vc[:, 1])), topo=float(vc[:, 2].max()),
                   x=float((vc[:, 0].min() + vc[:, 0].max()) / 2), y=float((vc[:, 1].min() + vc[:, 1].max()) / 2),
                   base=float(vc[:, 2].min()))
    return dict(mt=mt, cab=cab, lab=lab, centro=cen, normal=nrm, residuo=(float(res.min()), float(res.max())), boca=boca,
                d_lo=d_lo, remover=vol.trim_by_plane(tuple(nrm), d_lo) + poco, caixa=(lo, hi), **medidas)


def _toco(alto, boca, normal, d_fundo, k, celula=0.2):
    """Toco de pescoço: o volume que fica debaixo da cabeça nova, da face de baixo dela até o fundo do poço da gola,
    só dentro da boca da gola (o pescoço nunca transborda por cima dela). Sai de um campo contínuo (contorno, face de
    cima e fundo alisados), para a parede não ficar em degraus. Devolve (Manifold, vértices, faces) ou None."""
    from skimage.measure import marching_cubes
    g = celula * k
    x0, y0, x1, y1 = boca.bounds
    gx, gy = np.arange(x0 - 4 * g, x1 + 5 * g, g), np.arange(y0 - 4 * g, y1 + 5 * g, g)
    ma = de_manifold(alto)
    c = ma.triangles_center
    perto = (c[:, 0] > gx[0]) & (c[:, 0] < gx[-1]) & (c[:, 1] > gy[0]) & (c[:, 1] < gy[-1])
    if perto.sum() < 10:
        return None
    pts, _ = amostras(trimesh.Trimesh(ma.vertices, ma.faces[perto], process=False), np.zeros(int(perto.sum()), int), 0.6 * g)
    i, j = np.rint((pts[:, 0] - gx[0]) / g).astype(int), np.rint((pts[:, 1] - gy[0]) / g).astype(int)
    ok = (i >= 0) & (i < len(gx)) & (j >= 0) & (j < len(gy))
    baixo = np.full((len(gx), len(gy)), np.inf)
    np.minimum.at(baixo, (i[ok], j[ok]), pts[ok, 2])                # a face de baixo da cabeça, coluna a coluna
    tem = np.isfinite(baixo)
    xx, yy = np.meshgrid(gx, gy, indexing="ij")
    fundo = (d_fundo - normal[0] * xx - normal[1] * yy) / normal[2]
    dentro = ndi.binary_opening(shapely.contains_xy(boca, xx, yy) & tem & (baixo + 0.5 * k > fundo + 2 * g))
    marca, n = ndi.label(dentro)
    if n == 0:
        return None
    tam = ndi.sum(dentro, marca, np.arange(1, n + 1))
    dentro = np.isin(marca, 1 + np.nonzero(tam >= max(25.0, 0.05 * tam.max()))[0])
    topo = baixo[tuple(ndi.distance_transform_edt(~tem, return_distances=False, return_indices=True))]
    topo = ndi.gaussian_filter(ndi.maximum_filter(topo, 3), 1.2) + 0.5 * k          # entra um pouco na cabeça: a união fecha
    borda = ndi.gaussian_filter((ndi.distance_transform_edt(dentro) - ndi.distance_transform_edt(~dentro)) * g, 3.0)
    gz = np.arange(fundo[dentro].min() - 3 * g, topo[dentro].max() + 3 * g, g)
    campo = np.minimum(np.minimum(borda[:, :, None], topo[:, :, None] - gz[None, None, :]), gz[None, None, :] - fundo[:, :, None])
    campo[[0, -1], :, :] = campo[:, [0, -1], :] = campo[:, :, [0, -1]] = -1.0
    v, f, _, _ = marching_cubes(campo.astype(np.float32), 0.0, spacing=(g, g, g))
    v = v + np.array([gx[0], gy[0], gz[0]])
    for faces in (f[:, ::-1], f):                                   # o sentido das faces depende da versão do skimage
        s = m3.Manifold(m3.Mesh(vert_properties=v.astype(np.float32), tri_verts=np.ascontiguousarray(faces).astype(np.uint32)))
        if s.status() == m3.Error.NoError and s.volume() > 0:
            return s, v, np.ascontiguousarray(faces)
    raise AssertionError("o toco do pescoço não fechou")


def trocar_cabeca(solido, v0, f0, lab0, caminho, altura, rosto=None, inclina=None, escala=1.0, desloca=(0.0, 0.0, 0.0),
                  vira=0.0, rola=0.0, passo=0.3):
    """Troca a cabeça do `solido` (Manifold do boneco pronto, em mm) pela do GLB `caminho`. `rosto` = JSON com as
    zonas escuras do rosto e a inclinação em que elas foram marcadas; `inclina` (graus que abaixam o queixo; padrão:
    a do JSON), `vira` (para o lado) e `rola` giram a cabeça nova; `escala` multiplica o tamanho (1 = a largura da
    cabeça antiga, de orelha a orelha); `desloca` = (x, y, z) em mm. Devolve (sólido novo, vértices, faces e cores
    de origem da pintura, resumo)."""
    k = altura / 230.0
    velha = cabeca_do_corpo(solido, v0, f0, lab0, altura, passo)
    cfg = json.loads(Path(rosto).read_text()) if rosto and Path(rosto).exists() else {}
    inc0 = float(cfg.get("inclina", 0.0))
    m, rgb = carregar_cabeca(caminho, inclina=inc0)
    mm = velha["largura"] / (0.85 * float(np.ptp(m.vertices[:, 0])))            # escala aproximada, para a limpeza
    rot, _ = pintar_cabeca(m, rgb, cfg.get("escuros", ()), mm)
    adj, _ = vizinhanca(m)
    gola = gola_propria(m, rot, adj)
    v = np.asarray(m.vertices, float)
    if inclina is not None and float(inclina) != inc0:
        v = girar_x(v, float(inclina) - inc0)
    if vira:
        v = girar_xy(v, vira)
    if rola:
        v = girar_y(v, rola)
    mc = trimesh.Trimesh(v, m.faces, process=False)
    # o modelo da cabeça traz a própria gola: sai tudo que fica abaixo do plano da linha dela e, acima dele, o volume
    # da gola (a pele do pescoço fica inteira até a linha); a gola do boneco fica no lugar
    if gola.any():
        pm, le, _ = _divisa(mc, adj, gola)
        cen_g, nrm = _plano(pm, le)
        d_gola = float(((pm - cen_g) @ nrm).min() + cen_g @ nrm - 0.01 * np.ptp(v[:, 2]))
    else:
        nrm, d_gola = np.array([0.0, 0.0, 1.0]), float(v[:, 2].min() - 1.0)
    fica = (mc.triangles_center @ nrm > d_gola) & ~gola
    va = v[np.unique(m.faces[fica])]
    s = velha["largura"] / float(np.ptp(va[:, 0])) * escala
    t = np.array([velha["x"] - s * (va[:, 0].min() + va[:, 0].max()) / 2, velha["y"] - s * (va[:, 1].min() + va[:, 1].max()) / 2,
                  velha["topo"] - s * va[:, 2].max()]) + np.asarray(desloca, float) * k
    vm = s * v + t
    mm_ = trimesh.Trimesh(vm, m.faces, process=False)
    solida = para_manifold(mm_)
    assert solida.status() == m3.Error.NoError and solida.volume() > 0, "a malha da cabeça nova não é um sólido fechado"
    alto = solida.trim_by_plane(tuple(nrm), float(s * d_gola + nrm @ t))
    if gola.any():
        alto -= volumes_por_cor(mm_, np.where(gola, AMARELO, PRETO), {AMARELO: None}, passo)[AMARELO]
        alto = max(alto.decompose(), key=lambda q: q.volume())
    toco = _toco(alto, velha["boca"].buffer(0.7 * k), velha["normal"], velha["d_lo"] - 3.0 * k, k)
    nova = alto + toco[0] if toco else alto
    novo = (solido - velha["remover"]) + nova
    pedacos = sorted(novo.decompose(), key=lambda q: -q.volume())
    assert len(pedacos) == 1 or pedacos[1].volume() < 0.02 * nova.volume(), "a cabeça nova não encostou no corpo: ajuste --cabeca-desloca"
    novo = pedacos[0]
    # origem das cores: o corpo sem a cabeça antiga, a cabeça nova e o toco (pele)
    c0 = v0[f0].mean(1)
    lo, hi = velha["caixa"]
    perto = np.nonzero(np.all((c0 > lo) & (c0 < hi), axis=1))[0]
    _, i = cKDTree(velha["mt"].triangles_center).query(c0[perto], workers=-1)
    serve = np.ones(len(f0), bool)
    serve[perto[velha["cab"][i]]] = False
    vs, fs, ls = [v0, vm], [f0[serve], m.faces[fica] + len(v0)], [lab0[serve], rot[fica]]
    if toco:
        vs.append(toco[1]), fs.append(toco[2] + len(v0) + len(vm)), ls.append(np.full(len(toco[2]), PELE))
    ca = np.array(alto.bounding_box())
    resumo = dict(arquivo=Path(caminho).name, mm_por_unidade=round(float(s), 2), inclina=inc0 if inclina is None else float(inclina),
                  vira=vira, rola=rola, zonas_do_rosto=[z.get("nome", "") for z in cfg.get("escuros", ())],
                  cabeca_antiga_mm=dict(largura=round(velha["largura"], 1), fundura=round(velha["fundura"], 1),
                                        altura=round(velha["topo"] - velha["base"], 1)),
                  cabeca_nova_mm=[round(float(x), 1) for x in ca[3:] - ca[:3]],
                  boca_da_gola=dict(centro=[round(float(x), 1) for x in velha["centro"]], largura_mm=[round(float(x), 1) for x in np.subtract(velha["boca"].bounds[2:], velha["boca"].bounds[:2])],
                                    inclinacao_graus=round(float(np.degrees(np.arccos(velha["normal"][2]))), 1),
                                    residuo_mm=[round(x, 1) for x in velha["residuo"]]),
                  gola_do_modelo_da_cabeca=dict(achada=bool(gola.any()), inclinacao_graus=round(float(np.degrees(np.arccos(nrm[2]))), 1)),
                  toco_mm3=round(toco[0].volume(), 1) if toco else 0.0,
                  volume_mm3=dict(antes=round(solido.volume(), 1), depois=round(novo.volume(), 1)))
    return novo, np.vstack(vs), np.vstack(fs), np.concatenate(ls), resumo
