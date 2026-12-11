"""Da malha do gerador de IA (GLB com textura) à peça de impressão em cores: funções comuns ao boneco e à moto.

1. `carregar_colorido`: malha + cor de cada face (textura, cor de vértice ou material), já com z para cima;
2. `preparar`: conserto, escala e apoio plano pelo script da skill bonecos-3d-impressao; `devolver_detalhe` põe de
   volta na malha consertada a superfície da entrada (a reconstrução por voxels deixa degraus);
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


def ler_3mf(caminho):
    """Vértices e faces de um 3MF de um objeto só (leitura direta do XML: dá conta de milhões de triângulos)."""
    import zipfile
    with zipfile.ZipFile(caminho) as z:
        nome = next(n for n in z.namelist() if n.lower().endswith(".model"))
        linhas = z.read(nome).split(b"\n")
    lv = [l for l in linhas if b"<vertex " in l]
    lf = [l for l in linhas if b"<triangle " in l]
    cab = b" ".join(l for l in linhas[:2000] if b"<vertex " not in l)
    assert lv and lf and cab.count(b"<object ") == 1 and lv[0].index(b"x=") < lv[0].index(b"y=") < lv[0].index(b"z="), \
        "3MF fora do formato simples (um objeto, um vértice por linha): abra e exporte de novo"
    v = np.loadtxt((l.decode() for l in lv), delimiter='"', usecols=(1, 3, 5), dtype=float, ndmin=2)
    f = np.loadtxt((l.decode() for l in lf), delimiter='"', usecols=(1, 3, 5), dtype=np.int64, ndmin=2)
    return v, f


def carregar_malha(caminho, faces=1_800_000):
    """Só a forma de um arquivo sem cor (3MF, STL, OBJ, GLB), com z para cima: a maior peça, simplificada até
    `faces` triângulos (o que passa disso é mais fino do que o bico imprime e só pesa no fatiador)."""
    if str(caminho).lower().endswith(".3mf"):
        v, f = ler_3mf(caminho)
    else:
        v, f, _, _ = carregar_colorido(caminho)
    if len(f) > faces:
        import fast_simplification
        v, f = fast_simplification.simplify(np.asarray(v, np.float32), np.asarray(f, np.int32), target_count=int(faces), agg=5)
    m = trimesh.Trimesh(np.asarray(v, float), np.asarray(f, np.int64), process=True)
    rot = trimesh.graph.connected_component_labels(m.face_adjacency, node_count=len(m.faces))
    maior = rot == np.bincount(rot).argmax()
    if not maior.all():                                 # lascas que a simplificação solta
        m.update_faces(maior)
        m.remove_unreferenced_vertices()
    return np.asarray(m.vertices, float), np.asarray(m.faces, np.int64)


# ---------------------------------------------------------------- encaixe de uma malha na outra (mesma peça)
def _semelhanca(p, q, escala=True):
    """(s, R, t) que melhor leva os pontos p aos pontos q: q ~ s * R p + t (Umeyama)."""
    mp, mq = p.mean(0), q.mean(0)
    u, sg, vt = np.linalg.svd((p - mp).T @ (q - mq))
    d = np.diag([1.0, 1.0, np.sign(np.linalg.det(vt.T @ u.T))])
    r = vt.T @ d @ u.T
    s = float(np.trace(np.diag(sg) @ d) / ((p - mp) ** 2).sum()) if escala else 1.0
    return s, r, mq - s * r @ mp


def encaixar(v_de, v_para, voltas=90, semente=0):
    """Leva a malha `v_de` para cima da `v_para` (a mesma peça em duas versões, as duas em pé, `v_para` em mm):
    escala, giro e deslocamento por pares de pontos mais próximos, a partir do melhor dos quatro giros de 90° em
    torno de z. Devolve (s, R, t), com v_para ~ s * v_de @ R.T + t, e a distância mediana que sobrou."""
    rng = np.random.default_rng(semente)
    alvo = v_para[rng.choice(len(v_para), min(len(v_para), 400_000), replace=False)]
    arv = cKDTree(alvo)
    am = v_de[rng.choice(len(v_de), min(len(v_de), 30_000), replace=False)]

    def inicio(giro):
        a = np.radians(giro)
        r = np.array([[np.cos(a), -np.sin(a), 0.0], [np.sin(a), np.cos(a), 0.0], [0.0, 0.0, 1.0]])
        s = float(np.ptp(v_para[:, 2]) / np.ptp(v_de[:, 2]))
        p = s * v_de @ r.T
        t = np.r_[(v_para.min(0) + v_para.max(0))[:2] / 2, v_para[:, 2].min()] - np.r_[(p.min(0) + p.max(0))[:2] / 2, p[:, 2].min()]
        return s, r, t

    def rodar(s, r, t, n):
        med = np.inf
        for _ in range(n):
            p = s * am @ r.T + t
            d, i = arv.query(p, workers=-1)
            perto = d < np.percentile(d, 80)
            s2, r2, t2 = _semelhanca(p[perto], alvo[i[perto]])
            s, r, t = s2 * s, r2 @ r, s2 * r2 @ t + t2
            if abs(med - np.median(d)) < 1e-4:
                break
            med = float(np.median(d))
        return s, r, t, med

    melhor = min((rodar(*inicio(g), 12) for g in (0.0, 90.0, 180.0, 270.0)), key=lambda q: q[3])
    return rodar(*melhor[:3], voltas)


def assentar(v, alvo, passos=(24.0, 10.0), voltas=12, semente=0):
    """Ajuste fino por regiões de uma malha já encaixada (medidas em mm): cada nó de uma grade encaixa (giro e
    deslocamento) os pontos de `v` à sua volta na malha `alvo`, e cada ponto segue a média dos nós vizinhos. Serve
    para as partes que mudam um pouco de lugar entre duas versões da mesma peça (braço, arma, bolsos). Devolve `v`
    assentada."""
    rng = np.random.default_rng(semente)
    alvo = alvo[rng.choice(len(alvo), min(len(alvo), 600_000), replace=False)]
    arv = cKDTree(alvo)
    v = np.asarray(v, float).copy()
    for passo in passos:
        am = v[rng.choice(len(v), min(len(v), 300_000), replace=False)]
        arv_am = cKDTree(am)
        cel = np.floor(am / passo).astype(np.int64)
        _, inv, cont = np.unique(cel, axis=0, return_inverse=True, return_counts=True)
        inv = inv.ravel()
        nos = np.stack([np.bincount(inv, weights=am[:, k]) / cont for k in range(3)], 1)[cont >= 40]
        rs, ts = np.tile(np.eye(3), (len(nos), 1, 1)), np.zeros((len(nos), 3))
        for j, viz in enumerate(arv_am.query_ball_point(nos, 1.15 * passo)):
            p0 = am[viz]
            if len(p0) < 80:
                continue
            r, t = np.eye(3), np.zeros(3)
            for _ in range(voltas):
                p = p0 @ r.T + t
                d, i = arv.query(p)
                perto = d < np.percentile(d, 75)
                _, r2, t2 = _semelhanca(p[perto], alvo[i[perto]], escala=False)
                r, t = r2 @ r, r2 @ t + t2
            if np.linalg.norm(nos[j] @ r.T + t - nos[j]) < 0.5 * passo:     # encaixe que foge para longe não vale
                rs[j], ts[j] = r, t
        arv_nos = cKDTree(nos)
        for a in range(0, len(v), 200_000):             # em lotes, para não estourar a memória
            p = v[a:a + 200_000]
            d, i = arv_nos.query(p, k=min(8, len(nos)), workers=-1)
            w = np.exp(-0.5 * (d / (0.6 * passo)) ** 2) + 1e-12
            novo = np.einsum("nkij,nj->nki", rs[i], p) + ts[i]
            v[a:a + 200_000] = (novo * w[:, :, None]).sum(1) / w.sum(1, keepdims=True)
    return v


def arquivo(caminho):
    """Identidade de um arquivo de entrada (nome, tamanho e data), para as chaves do que fica guardado."""
    e = Path(caminho).stat()
    return [Path(caminho).name, e.st_size, e.st_mtime_ns]


def guardado(nome, chave, calcular):
    """Resultado de um passo demorado (dicionário de arrays), guardado em saida/cache/<nome>.npz enquanto a `chave`
    (o que entra na conta) não muda."""
    arq = SAIDA / "cache" / f"{nome}.npz"
    chave = json.dumps(chave, sort_keys=True, default=str)
    if arq.exists():
        with np.load(arq) as z:
            if str(z["chave"]) == chave:
                return {k: z[k] for k in z.files if k != "chave"}
    r = calcular()
    arq.parent.mkdir(parents=True, exist_ok=True)
    np.savez(arq, chave=np.array(chave), **r)
    return r


def normais_de_vertice(v, f):
    """Normal de cada vértice: soma das normais das faces vizinhas, pesadas pela área."""
    nf = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    n = np.zeros_like(v)
    for j in range(3):
        for c in range(3):
            n[:, c] += np.bincount(f[:, j], nf[:, c], len(v))
    return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-30)


def devolver_detalhe(m, v, f, k, desl, passo, voltas=3):
    """A reconstrução por voxels fecha a malha, mas troca a superfície por degraus de até meio voxel (curvas de nível
    que aparecem na peça impressa) e arredonda os cantos. Aqui cada vértice da malha pronta volta para a superfície de
    entrada: anda pela própria normal até o plano do ponto mais próximo dela (sem escorregar de lado, os triângulos
    continuam do mesmo tamanho). Fica como está quem está a mais de 1,7 voxel da entrada (buraco fechado, fresta
    soldada), quem cairia numa casca virada para o outro lado, a face plana do apoio e todo triângulo que viraria.
    Devolve os vértices novos, a transformação exata (escala, deslocamento) da entrada para a pronta e as medidas."""
    import igl
    p0 = np.asarray(m.vertices, float)
    fm = np.asarray(m.faces, np.int64)
    V = np.ascontiguousarray(v, float)
    F = np.ascontiguousarray(f, np.int64)
    nF = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
    nF /= np.linalg.norm(nF, axis=1, keepdims=True) + 1e-30
    chao = float(p0[:, 2].min())

    # a skill muda a escala e centra pela caixa, que a reconstrução mexe: casa de novo, ponto a ponto (sem giro)
    am = np.random.default_rng(0).choice(len(p0), min(len(p0), 250_000), replace=False)
    am = am[p0[am, 2] > chao + 3 * passo]
    for _ in range(5):
        d2, _, c = igl.point_mesh_squared_distance((p0[am] - desl) / k, V, F)
        ok = np.sqrt(d2) * k < passo
        cm, pm = c[ok].mean(0), p0[am][ok].mean(0)
        k = float(((c[ok] - cm) * (p0[am][ok] - pm)).sum() / ((c[ok] - cm) ** 2).sum())
        desl = pm - k * cm
    Vp = V * k + desl

    def distancia(p):
        d2, fi, c = igl.point_mesh_squared_distance(p, Vp, F)
        return np.sqrt(d2), fi, c

    lim0, lim1 = 1.0 * passo, 1.7 * passo
    solto = p0[:, 2] > chao + 1e-3                      # a face do apoio fica plana
    p = p0.copy()
    antes = None
    for _ in range(voltas):
        n = normais_de_vertice(p, fm)
        d, fi, c = distancia(p)
        if antes is None:
            antes = d
        w = np.clip((lim1 - d) / (lim1 - lim0), 0.0, 1.0) * solto
        w[(nF[fi] * n).sum(1) < 0.0] = 0.0              # o ponto mais próximo é de uma casca virada para o outro lado
        p += n * (w * ((c - p) * n).sum(1))[:, None]
        p[:, 2] = np.maximum(p[:, 2], chao)

    def normal_e_area(q):
        x = np.cross(q[fm[:, 1]] - q[fm[:, 0]], q[fm[:, 2]] - q[fm[:, 0]])
        a = np.linalg.norm(x, axis=1)
        return x / (a[:, None] + 1e-30), a / 2

    n0, a0 = normal_e_area(p0)
    voltou = np.zeros(len(p), bool)
    for _ in range(6):                                  # triângulo que virou ou sumiu: os vértices dele voltam
        n1, a1 = normal_e_area(p)
        ruim = ((n0 * n1).sum(1) < 0.2) | (a1 < 0.05 * a0)
        if not ruim.any():
            break
        q = np.unique(fm[ruim])
        voltou[q] = True
        p[q] = p0[q]
    depois = distancia(p)[0]
    anda = np.linalg.norm(p - p0, axis=1)
    info = dict(passo_mm=passo,
                distancia_da_entrada_mm=dict(antes=dict(mediana=round(float(np.median(antes)), 3), p99=round(float(np.percentile(antes, 99)), 3)),
                                            depois=dict(mediana=round(float(np.median(depois)), 3), p99=round(float(np.percentile(depois, 99)), 3))),
                andou_mm=dict(mediana=round(float(np.median(anda)), 3), p99=round(float(np.percentile(anda, 99)), 3), maximo=round(float(anda.max()), 3)),
                vertices_parados_pct=round(100.0 * float(np.mean(anda < 1e-6)), 2), vertices_que_voltaram=int(voltou.sum()))
    return p, (k, desl), info


def preparar(v, f, altura, pasta, voxel=0.35, fino=True):
    """Conserto, escala e apoio plano pelo script da skill. Recebe a malha já em pé (z para cima) e devolve a malha
    pronta, o relatório da skill e a transformação (escala e deslocamento) que leva a malha de entrada à pronta.
    Quando a skill reconstrói a malha por voxels, `devolver_detalhe` tira os degraus que ela deixa (`fino=False` não).
    Com a mesma malha de entrada, reaproveita o que já está na pasta."""
    import hashlib
    pasta = Path(pasta)
    pasta.mkdir(parents=True, exist_ok=True)
    ext = v.max(0) - v.min(0)
    assert ext[2] >= ext[1] * 0.87, "gire a malha antes: o script da skill deitaria uma peça mais funda que alta"
    chave = (hashlib.sha1(np.ascontiguousarray(v, float).tobytes() + np.ascontiguousarray(f, np.int64).tobytes()).hexdigest()
             + f"|{altura}|{voxel}|{CAMADA}|{SKILL.stat().st_mtime_ns}")
    marca = pasta / "chave.json"
    feito = json.loads(marca.read_text()) if marca.exists() else {}
    if feito.get("chave") != chave or not (pasta / "boneco.stl").exists() or not (pasta / "relatorio.json").exists():
        bruto = trimesh.Trimesh(v, f, process=True)
        entrada = pasta / "entrada.stl"
        bruto.export(entrada)
        cmd = [sys.executable, "-I", str(SKILL), str(entrada), "--altura", str(altura), "--camada", str(CAMADA), "--saida", str(pasta)]
        if not bruto.is_watertight or len(bruto.split(only_watertight=False)) > 1:
            cmd += ["--voxel", str(voxel)]         # malha aberta ou em pedaços: reconstrói fechada, mais fino que o padrão
        marca.unlink(missing_ok=True)
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            sys.exit("preparar_boneco.py falhou:\n" + r.stdout[-1500:] + r.stderr[-1500:])
        feito = dict(chave=chave, voxel="--voxel" in cmd)
        marca.write_text(json.dumps(feito))
    rel = json.loads((pasta / "relatorio.json").read_text())
    rel["reconstruida_voxel"] = feito["voxel"]
    m = trimesh.load(pasta / "boneco.stl", force="mesh", process=True)
    # a pronta tem a mesma forma da entrada (só perdeu a fatia do apoio): casa as caixas em x, y e o topo em z
    k = float(np.mean(m.extents[:2] / ext[:2]))
    desl = np.r_[m.bounds.mean(0)[:2], m.bounds[1][2]] - np.r_[(v.min(0) + v.max(0))[:2] / 2, v[:, 2].max()] * k
    if feito["voxel"] and fino:                         # a reconstrução deixa degraus: devolve a superfície da entrada
        guarda = pasta / "fina.npz"
        z = np.load(guarda, allow_pickle=False) if guarda.exists() else None
        if z is None or str(z["chave"]) != chave + "|fina1" or len(z["v"]) != len(m.vertices):
            p, (k, desl), info = devolver_detalhe(m, v, f, k, desl, voxel)
            np.savez(guarda, chave=chave + "|fina1", v=p, k=k, desl=desl, info=json.dumps(info))
            z = np.load(guarda, allow_pickle=False)
        m = trimesh.Trimesh(z["v"], m.faces, process=False)
        k, desl = float(z["k"]), z["desl"]
        rel["detalhe_devolvido"] = json.loads(str(z["info"]))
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
