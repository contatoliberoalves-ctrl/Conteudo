"""Da malha do gerador de IA (GLB com textura) à peça de impressão em cores: funções comuns ao boneco e à moto.

1. `carregar_colorido`: malha + cor de cada face (textura, cor de vértice ou material), já com z para cima;
2. `preparar`: conserto, escala e apoio plano pelo script da skill bonecos-3d-impressao;
3. `classificar` / `passar_cores` / `suavizar` / `limpar`: reduz as cores a 4 filamentos e tira manchas que o bico não faz;
4. `volumes_por_cor`: transforma a pintura da superfície em sólidos, um por cor (3MF de várias partes: abre em qualquer
   fatiador, sem depender de pintura);
5. `apoios` / `furo`: onde a peça pisa (o que tem de caber no rebaixo da base) e os furos dos pinos;
6. `separar_cores` / `gravar_peca`: uma parte sólida por filamento e os arquivos de saída;
7. `trocas_por_camada`: conta as trocas de filamento camada a camada.
"""
import json
import subprocess
import sys
from pathlib import Path

import manifold3d as m3
import numpy as np
import trimesh
from matplotlib.colors import rgb_to_hsv
from scipy import ndimage as ndi
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
from shapely.geometry import Polygon
from shapely.ops import polylabel, unary_union

from comum import FILAMENTOS, cilindro, gravar_3mf, gravar_stl, malha

AQUI = Path(__file__).parent
SAIDA = AQUI / "saida"
SKILL = AQUI.parent.parent / ".claude" / "skills" / "bonecos-3d-impressao" / "scripts" / "preparar_boneco.py"
PRETO, AMARELO, CINZA, PELE = 1, 2, 3, 4
CAMADA = 0.2
AREA_MINIMA = {PRETO: 4.0, AMARELO: 3.0, CINZA: 6.0, PELE: 6.0}     # mm²: mancha menor que isso some


# ---------------------------------------------------------------- malha de entrada e cores
def cor_das_faces(g):
    """Cor (0..1) de cada face: textura (média de 4 pontos da face), cor de vértice ou cor do material."""
    vis, n = g.visual, len(g.faces)
    mat = getattr(vis, "material", None)
    if getattr(vis, "kind", None) == "texture" and getattr(vis, "uv", None) is not None:
        img = getattr(mat, "baseColorTexture", None) or getattr(mat, "image", None)
        if img is not None:
            im = np.asarray(img.convert("RGB"), float) / 255
            alt, larg = im.shape[:2]
            uv = np.asarray(vis.uv, float)[g.faces]
            soma = np.zeros((n, 3))
            pesos = [(1 / 3, 1 / 3, 1 / 3), (0.6, 0.2, 0.2), (0.2, 0.6, 0.2), (0.2, 0.2, 0.6)]
            for w in pesos:
                p = (uv * np.array(w)[None, :, None]).sum(1)
                p = np.where((p < 0) | (p > 1), p % 1.0, p)
                x = np.clip(np.rint(p[:, 0] * (larg - 1)), 0, larg - 1).astype(int)
                y = np.clip(np.rint((1 - p[:, 1]) * (alt - 1)), 0, alt - 1).astype(int)
                soma += im[y, x]
            return soma / len(pesos)
    if getattr(vis, "kind", None) == "vertex":
        return np.asarray(vis.vertex_colors, float)[g.faces][:, :, :3].mean(1) / 255
    if getattr(vis, "kind", None) == "face":
        return np.asarray(vis.face_colors, float)[:, :3] / 255
    cor = np.asarray(getattr(mat, "main_color", [128, 128, 128, 255]), float)[:3] / 255 if mat is not None else np.full(3, 0.5)
    return np.tile(cor, (n, 1))


def carregar_colorido(caminho, cima="auto"):
    """Vértices (z para cima), faces, cor por face e se a malha tem cor de verdade. glTF vem com y para cima."""
    cena = trimesh.load(caminho, force="scene")
    vs, fs, cs, n = [], [], [], 0
    for g in cena.dump():
        if not isinstance(g, trimesh.Trimesh) or len(g.faces) == 0:
            continue
        vs.append(np.asarray(g.vertices, float))
        fs.append(np.asarray(g.faces, int) + n)
        cs.append(cor_das_faces(g))
        n += len(g.vertices)
    v, f, c = np.vstack(vs), np.vstack(fs), np.vstack(cs)
    if cima == "auto":
        ext = v.max(0) - v.min(0)
        cima = "y" if str(caminho).lower().endswith((".glb", ".gltf")) or ext[1] > ext[2] * 1.15 else "z"
    if cima == "y":
        v = np.c_[v[:, 0], -v[:, 2], v[:, 1]]
    return v, f, c, float(c.std(0).max()) > 0.02


def girar_xy(v, graus):
    a = np.radians(graus)
    c, s = np.cos(a), np.sin(a)
    return np.c_[c * v[:, 0] - s * v[:, 1], s * v[:, 0] + c * v[:, 1], v[:, 2]]


def preparar(v, f, altura, pasta, voxel=0.35):
    """Conserto, escala e apoio plano pelo script da skill. Recebe a malha já em pé (z para cima) e devolve a malha
    pronta, o relatório da skill e a transformação (escala e deslocamento) que leva a malha de entrada à pronta."""
    pasta = Path(pasta)
    pasta.mkdir(parents=True, exist_ok=True)
    ext = v.max(0) - v.min(0)
    assert ext[2] >= ext[1] * 0.87, "gire a malha antes: o script da skill deitaria uma peça mais funda que alta"
    bruto = trimesh.Trimesh(v, f, process=True)
    entrada = pasta / "entrada.stl"
    bruto.export(entrada)
    cmd = [sys.executable, "-I", str(SKILL), str(entrada), "--altura", str(altura), "--camada", str(CAMADA), "--saida", str(pasta)]
    if not bruto.is_watertight or len(bruto.split(only_watertight=False)) > 1:
        cmd += ["--voxel", str(voxel)]             # malha aberta ou em pedaços: reconstrói fechada, mais fino que o padrão
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit("preparar_boneco.py falhou:\n" + r.stdout[-1500:] + r.stderr[-1500:])
    rel = json.loads((pasta / "relatorio.json").read_text())
    rel["reconstruida_voxel"] = "--voxel" in cmd
    m = trimesh.load(pasta / "boneco.stl", force="mesh", process=True)
    # a pronta tem a mesma forma da entrada (só perdeu a fatia do apoio): casa as caixas em x, y e o topo em z
    k = float(np.mean(m.extents[:2] / ext[:2]))
    desl = np.r_[m.bounds.mean(0)[:2], m.bounds[1][2]] - np.r_[(v.min(0) + v.max(0))[:2] / 2, v[:, 2].max()] * k
    return m, rel, (k, desl)


# ---------------------------------------------------------------- cores -> filamentos
def otsu(x, lo, hi):
    h, bordas = np.histogram(x, bins=128, range=(0, 1))
    p = h / max(h.sum(), 1)
    w = np.cumsum(p)
    mu = np.cumsum(p * (bordas[:-1] + bordas[1:]) / 2)
    with np.errstate(divide="ignore", invalid="ignore"):
        var = (mu[-1] * w - mu) ** 2 / (w * (1 - w))
    return float(np.clip(bordas[1:][np.nanargmax(var)], lo, hi))


def classificar(rgb, area=None, pele=True, corte=None):
    """Cor de cada face -> filamento. Amarelo e pele pelo matiz; o resto vira preto ou cinza pela luminância."""
    hsv = rgb_to_hsv(np.clip(rgb, 0, 1))
    h, s, v = hsv[:, 0], hsv[:, 1], hsv[:, 2]
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722])
    amarelo = (h > 0.105) & (h < 0.20) & (s > 0.55) & (v > 0.55)
    e_pele = (h > 0.008) & (h < 0.125) & (s > 0.18) & (v > 0.38) & ~amarelo if pele else np.zeros(len(rgb), bool)
    resto = ~(amarelo | e_pele)
    if corte is None:
        corte = otsu(lum[resto], 0.26, 0.45) if resto.any() else 0.36
    lab = np.where(lum > corte, CINZA, PRETO)
    lab[e_pele], lab[amarelo] = PELE, AMARELO
    return lab, corte


def passar_cores(v0, f0, lab0, m):
    """Cada face da malha final recebe a cor mais votada entre as faces vizinhas da malha original."""
    t0 = v0[f0]
    n0 = np.cross(t0[:, 1] - t0[:, 0], t0[:, 2] - t0[:, 0])
    n0 /= np.maximum(np.linalg.norm(n0, axis=1, keepdims=True), 1e-12)
    d, i = cKDTree(t0.mean(1)).query(m.triangles_center, k=5, workers=-1)
    peso = (1.0 / (d + 0.05)) * np.clip((n0[i] * m.face_normals[:, None, :]).sum(2), 0.05, 1.0)
    votos = np.stack([(peso * (lab0[i] == k)).sum(1) for k in (1, 2, 3, 4)], 1)
    return votos.argmax(1) + 1


def vizinhanca(m):
    """Pares de faces vizinhas e o comprimento da aresta comum."""
    adj = np.asarray(m.face_adjacency)
    e = m.vertices[m.face_adjacency_edges]
    return adj, np.linalg.norm(e[:, 0] - e[:, 1], axis=1)


def suavizar(lab, adj, w_adj, voltas=3):
    n = len(lab)
    a = coo_matrix((np.r_[w_adj, w_adj], (np.r_[adj[:, 0], adj[:, 1]], np.r_[adj[:, 1], adj[:, 0]])), shape=(n, n)).tocsr()
    proprio = np.asarray(a.sum(1)).ravel() * 0.34
    for _ in range(voltas):
        votos = np.stack([a @ (lab == k).astype(float) + proprio * (lab == k) for k in (1, 2, 3, 4)], 1)
        lab = votos.argmax(1) + 1
    return lab


def componentes(lab, adj):
    igual = lab[adj[:, 0]] == lab[adj[:, 1]]
    n = len(lab)
    g = coo_matrix((np.ones(igual.sum()), (adj[igual, 0], adj[igual, 1])), shape=(n, n))
    return connected_components(g, directed=False)


def limpar(lab, adj, w_adj, area, minimos=AREA_MINIMA, fino=None):
    """Manchas com menos área que o mínimo da cor viram a cor que mais as cerca. `fino` marca as faces onde o mínimo
    cai para 1/4 (rosto: olhos e sobrancelhas são pequenos e têm de ficar)."""
    lab = lab.copy()
    for _ in range(8):
        nc, comp = componentes(lab, adj)
        area_c = np.bincount(comp, weights=area, minlength=nc)
        lab_c = np.zeros(nc, int)
        lab_c[comp] = lab
        minimo = np.array([0] + [minimos[k] for k in (1, 2, 3, 4)], float)[lab_c]
        if fino is not None:
            minimo = np.where(np.bincount(comp, weights=area * fino, minlength=nc) > 0.5 * area_c, minimo / 4, minimo)
        pequena = area_c < minimo
        if not pequena.any():
            break
        votos = np.zeros((nc, 5))
        dif = lab[adj[:, 0]] != lab[adj[:, 1]]
        for a, b in ((adj[dif, 0], adj[dif, 1]), (adj[dif, 1], adj[dif, 0])):
            np.add.at(votos, (comp[a], lab[b]), w_adj[dif])
        novo = votos.argmax(1)
        troca = pequena & (votos.max(1) > 0)
        if not troca.any():
            break
        lab = np.where(troca[comp], novo[comp], lab)
    return lab


# ---------------------------------------------------------------- sólidos
def para_manifold(m):
    return m3.Manifold(m3.Mesh(vert_properties=np.asarray(m.vertices, np.float32), tri_verts=np.asarray(m.faces, np.uint32)))


def de_manifold(s):
    v, f = malha(s)
    return trimesh.Trimesh(v, f, process=False)           # o manifold já entrega a malha fechada; juntar vértices estraga


def fatia(m, z):
    """Corte horizontal da malha na altura z, como polígono(s) do shapely."""
    s = m.section(plane_origin=[0, 0, z], plane_normal=[0, 0, 1])
    if s is None:
        return Polygon()
    pols = []
    for anel in s.discrete:
        if len(anel) >= 4:
            p = Polygon(np.asarray(anel)[:, :2]).buffer(0)
            if not p.is_empty:
                pols.append(p)
    geo = Polygon()
    for p in sorted(pols, key=lambda q: -q.area):
        geo = geo.symmetric_difference(p)
    return geo


def amostras(m, lab, passo):
    """Pontos da superfície com a cor da face, espaçados de no máximo `passo` (faces grandes ganham mais pontos)."""
    tri = m.triangles
    maior = np.linalg.norm(tri - np.roll(tri, 1, axis=1), axis=2).max(1)
    n = np.clip(np.ceil(maior / passo).astype(int), 1, 400)
    pts, cores = [tri.mean(1)], [lab]
    for k in np.unique(n):
        sel = n == k
        t = tri[sel]
        i, j = np.meshgrid(np.arange(k + 1), np.arange(k + 1), indexing="ij")
        ok = i + j <= k
        a, b = i[ok] / k, j[ok] / k
        w = np.stack([1 - a - b, a, b], 1)                         # (pontos, 3)
        pts.append(np.einsum("pk,fkc->fpc", w, t).reshape(-1, 3))
        cores.append(np.repeat(lab[sel], len(w)))
    return np.vstack(pts), np.concatenate(cores)


def volumes_por_cor(m, lab, fundura, passo=0.3, miolo=PRETO):
    """Transforma a pintura da superfície em sólidos: para cada cor que não é a do miolo, o volume dos pontos que
    estão mais perto dessa cor do que de qualquer outra, até `fundura[cor]` mm para dentro (None = sem limite).
    Devolve {cor: Manifold}, para cortar o sólido da peça (interseção = parte daquela cor)."""
    from skimage.measure import marching_cubes
    margem = 6
    lo = m.bounds[0] - margem * passo
    n = np.ceil((m.bounds[1] - m.bounds[0]) / passo).astype(int) + 2 * margem + 1
    pts, cores = amostras(m, lab, passo * 0.8)
    idx = np.clip(np.rint((pts - lo) / passo).astype(int), 0, n - 1)
    rot = np.zeros(n, np.uint8)
    rot[idx[:, 0], idx[:, 1], idx[:, 2]] = cores
    casca = ndi.binary_dilation(rot > 0)
    marca, _ = ndi.label(~casca)
    dentro = marca != marca[0, 0, 0]                               # tudo que o lado de fora não alcança
    del marca, casca
    dist, ind = ndi.distance_transform_edt(rot == 0, return_indices=True, sampling=passo)
    dist = dist.astype(np.float32)
    perto = rot[ind[0], ind[1], ind[2]]
    del ind, rot
    vols = {}
    for k, fundo in fundura.items():
        if k == miolo or not (lab == k).any():
            continue
        campo = (perto == k) & (dist <= 2.5 * passo)
        campo |= (perto == k) & dentro & ((dist <= fundo) if fundo else True)
        campo = ndi.gaussian_filter(campo.astype(np.float32), 0.8)
        campo[[0, -1], :, :] = campo[:, [0, -1], :] = campo[:, :, [0, -1]] = 0
        if campo.max() < 0.5:
            continue
        v, f, _, _ = marching_cubes(campo, 0.5, spacing=(passo,) * 3)
        s = m3.Manifold(m3.Mesh(vert_properties=(v + lo).astype(np.float32), tri_verts=f[:, ::-1].astype(np.uint32)))
        if s.status() != m3.Error.NoError or s.volume() <= 0:
            s = m3.Manifold(m3.Mesh(vert_properties=(v + lo).astype(np.float32), tri_verts=f.astype(np.uint32)))
        assert s.status() == m3.Error.NoError and s.volume() > 0, f"volume da cor {k} não fechou"
        vols[k] = s
    return vols


def sem_migalhas(parte, minimo=1.5):
    """Separa os pedaços soltos com menos de `minimo` mm³ (não dá para imprimir): devolve (parte limpa, migalhas)."""
    bons, migalhas = [], []
    for p in parte.decompose():
        (bons if p.volume() >= minimo else migalhas).append(p)
    junta = lambda l: m3.Manifold.compose(l) if l else m3.Manifold()
    return junta(bons), junta(migalhas)


# ---------------------------------------------------------------- encaixe: apoios e furos dos pinos
def apoios(m, pino_d, pino_h, alt=6.5, parede=1.8, folga=0.5, d_min=3.0, area_min=40.0):
    """Onde a peça pisa. Devolve (contornos, pinos, contato):
    contornos: a "sombra" dos primeiros `alt` mm de cada apoio (é o que tem de caber no rebaixo do relevo da base);
               os dois maiores vêm primeiro, da esquerda para a direita, e depois os apoios menores (sem pino);
    pinos:     nos dois maiores, [x, y, diâmetro, altura, raio livre] no ponto mais 'gordo' da coluna do apoio;
    contato:   área (mm²) que encosta no chão em cada um dos dois."""
    alturas = sorted({0.4, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, alt} | {round(float(z), 2) for z in np.linspace(1.0, pino_h + 2.5, 5)})
    cortes = {z: fatia(m, z) for z in alturas}
    sombra = unary_union([g for z, g in cortes.items() if z <= alt]).buffer(0)
    pecas = sorted([g for g in getattr(sombra, "geoms", [sombra]) if g.area > 1.0], key=lambda q: -q.area)
    assert len(pecas) >= 2 and pecas[1].area > area_min, "não achei dois apoios separados no chão"
    pecas = sorted(pecas[:2], key=lambda q: q.centroid.x) + pecas[2:]
    miolo = None
    for z in alturas:
        if 1.0 <= z <= pino_h + 2.5:
            miolo = cortes[z] if miolo is None else miolo.intersection(cortes[z])
    pinos, contato = [], []
    for q in pecas[:2]:
        contato.append(round(float(cortes[0.4].intersection(q).area), 1))
        nucleo = miolo.intersection(q.buffer(0.5))
        assert not nucleo.is_empty, "o apoio não sobe reto o bastante para um pino"
        nucleo = max(getattr(nucleo, "geoms", [nucleo]), key=lambda g: g.area)
        c = polylabel(nucleo, 0.1)
        raio = float(nucleo.exterior.distance(c))
        meio = nucleo.centroid                           # apoio comprido: vários pontos servem; fica o do meio
        if nucleo.contains(meio) and nucleo.exterior.distance(meio) >= raio - 0.3:
            c, raio = meio, float(nucleo.exterior.distance(meio))
        d = min(pino_d, round(2 * (raio - parede) - folga, 1))
        assert d >= d_min, f"apoio estreito demais para um pino (raio livre {raio:.1f} mm): aumente --corte-sola"
        pinos.append([float(c.x), float(c.y), d, pino_h, round(raio, 1)])
    return [Polygon(q.exterior) for q in pecas], pinos, contato


def furo(x, y, d, h, folga=0.5):
    """Furo do pino: folga no diâmetro, 0,8 mm a mais de fundura e teto em cone (imprime sem suporte)."""
    r = (d + folga) / 2
    return cilindro(x, y, -1.0, h + 0.8, r) + m3.Manifold.cylinder(r, r, 0.15, 48).translate((x, y, h + 0.8))


# ---------------------------------------------------------------- uma parte por filamento
def separar_cores(solido, corpo, lab, fundura, passo=0.3, embutidos=None, pisos=None):
    """Corta o sólido da peça em partes, uma por filamento: {cor: Manifold}. `corpo` é a malha do sólido com a
    pintura `lab` (cor de cada face); `embutidos` = {cor: Manifold} entra por cima da pintura (letras, emblemas);
    `pisos` = {cor: z} corta o volume da cor abaixo dessa altura (o que sobra volta para o miolo)."""
    vols = volumes_por_cor(corpo, lab, fundura, passo)
    for cor, z in (pisos or {}).items():
        if cor in vols:
            vols[cor] = vols[cor].trim_by_plane((0.0, 0.0, 1.0), float(z))
    partes, resto = {}, solido
    for cor in (PELE, AMARELO, CINZA):
        if cor in vols:
            partes[cor] = resto ^ vols[cor]
            resto -= vols[cor]
    partes[PRETO] = resto
    for cor, peca in (embutidos or {}).items():
        for outra in list(partes):
            partes[outra] -= peca
        partes[cor] = partes.get(cor, m3.Manifold()) + peca
    for cor in [c for c in partes if c != PRETO]:       # farelo de cor que não imprime volta para o preto
        partes[cor], migalhas = sem_migalhas(partes[cor])
        if not migalhas.is_empty():
            partes[PRETO] += migalhas
    partes = {c: q for c, q in partes.items() if not q.is_empty()}
    for cor, q in partes.items():
        assert q.status() == m3.Error.NoError, f"parte {FILAMENTOS[cor - 1]} inválida"
    soma = sum(q.volume() for q in partes.values())
    assert abs(soma - solido.volume()) < 0.002 * solido.volume(), "as partes não somam a peça inteira"
    return partes


def gravar_peca(prefixo, titulo, partes, corpo):
    """Grava saida/<prefixo>.3mf (uma parte por filamento), um STL por cor, o STL de uma cor só e
    saida/<prefixo>-local.npz (malha por filamento e malha inteira, nos eixos da peça)."""
    SAIDA.mkdir(exist_ok=True)
    lista, vv, ff, ll, n = [], [], [], [], 0
    for k, cor in enumerate(FILAMENTOS, 1):
        arq = SAIDA / f"{prefixo}-{cor}.stl"
        if k not in partes:
            arq.unlink(missing_ok=True)                 # cor que saiu da peça: não deixa o STL velho para trás
            continue
        v, f = malha(partes[k])
        lista.append(dict(nome=f"{titulo} {cor}", filamento=k, v=v, f=f))
        gravar_stl(arq, v, f)
        vv.append(v), ff.append(f + n), ll.append(np.full(len(f), k))
        n += len(v)
    gravar_3mf(SAIDA / f"{prefixo}.3mf", lista, titulo)
    gravar_stl(SAIDA / f"{prefixo}.stl", corpo.vertices, corpo.faces)
    np.savez_compressed(SAIDA / f"{prefixo}-local.npz", v=np.vstack(vv), f=np.vstack(ff), fil=np.concatenate(ll),
                        vi=np.asarray(corpo.vertices), fi=np.asarray(corpo.faces))


# ---------------------------------------------------------------- trocas de filamento por camada
def trocas_por_camada(partes, camada=CAMADA, area_min=0.3):
    """Conta as trocas de filamento: em cada camada, as cores presentes (corte com pelo menos `area_min` mm²) menos a
    que já estava no bico. `partes` = {filamento: Manifold}. É conta de camadas, não substitui o fatiador."""
    topo = max(float(s.bounding_box()[5]) for s in partes.values() if not s.is_empty())
    n = int(np.ceil(topo / camada))
    conj = []
    for i in range(n):
        z = (i + 0.5) * camada
        conj.append({k for k, s in partes.items() if not s.is_empty() and s.slice(z).area() >= area_min})
    trocas, ultimo, hist, por_cor = 0, None, np.zeros(5, int), np.zeros(5, int)
    for i, s in enumerate(conj):
        if not s:
            continue
        hist[len(s)] += 1
        for k in s:
            por_cor[k] += 1
        trocas += len(s) - (1 if ultimo in s else 0) - (1 if ultimo is None else 0)
        prox = conj[i + 1] if i + 1 < len(conj) else set()
        cand = [c for c in s if c in prox and (c != ultimo or len(s) == 1)] or [c for c in s if c != ultimo] or list(s)
        ultimo = cand[0]
    return dict(camada_mm=camada, camadas=n, trocas=int(trocas),
                camadas_por_numero_de_cores={str(k): int(hist[k]) for k in (1, 2, 3, 4)},
                camadas_com_cada_cor={str(k): int(por_cor[k]) for k in (1, 2, 3, 4)})
