#!/usr/bin/env python3
"""Boneco do policial: da malha do gerador de IA (GLB com textura) ao 3MF de 4 cores, uma parte por cor.

    python3 boneco.py entrada/boneco.glb [--malha entrada/soldado.3mf] [--cabeca entrada/cabeca.glb]
                      [--altura 230] [--frente auto|graus] [--sem-luvas] [--botas auto|mm] [--cabeca-cinza]
                      [--sem-tarja] [--tarja-z mm] [--tarja-largura 30] [--tarja-raio amarelo|cinza]
                      [--bracal amarelo|cinza|nao] [--bracal-giro 32] [--corte-sola mm] [--limiar 0.33] [--voxel 0.35]
                      [--cabeca-inclina graus] [--cabeca-vira graus] [--cabeca-rola graus] [--cabeca-escala 1]
                      [--cabeca-desloca x,y,z] [--so-cabeca] [--faces 1800000] [--nome boneco]

1. conserta e fecha a malha, põe na altura e aplaina a sola (script da skill bonecos-3d-impressao) e devolve à
   malha consertada a superfície da entrada (a reconstrução por voxels deixa degraus, que sairiam na impressão como
   curvas de nível). Com --malha, a forma vem de outro arquivo do mesmo boneco, mais detalhado e sem cor (3MF, STL,
   OBJ ou GLB): ele é simplificado até --faces triângulos, a entrada com textura é encaixada por cima dele (escala,
   giro e deslocamento, depois um ajuste fino por regiões) e só empresta as cores;
2. com --cabeca, troca a cabeça do boneco pela de outro modelo do gerador, feito só da cabeça a partir de uma foto
   de rosto (cabeca.py): tira a cabeça antiga, põe a nova do mesmo tamanho e no mesmo lugar, com um toco de pescoço
   por dentro da gola, e pinta pele e preto (cabelo, sobrancelhas, olhos e bigode; as zonas do rosto ficam em
   entrada/rosto.json). --so-cabeca para aí e grava só a parte de cima, para acertar a cabeça sem esperar o resto;
3. fura as solas para os pinos da base (furo com teto em cone, imprime sem suporte);
4. passa as cores da textura para a malha final e reduz a 4 filamentos: 1 preto, 2 amarelo, 3 cinza, 4 pele;
5. limpa manchas menores do que o bico faz e aplica as regras que poupam trocas de filamento (botas inteiras
   pretas, mãos de luva preta: a pele fica só na cabeça, e a cabeça fica sem os filetes cinza que a textura deixa
   no contorno do cabelo);
6. põe nas costas do colete a tarja do RAIO (placa preta, "RAIO" e filete cinza, raio amarelo sobre o "A"), como
   no colete de verdade, e no braço esquerdo o braçal do RAIO: painel de couro preto na parte de cima do braço,
   com o escudo do raio e "RAIO" em relevo amarelo, na escala real (o braço é achado na própria malha);
7. transforma a pintura em sólidos, um por cor, e grava saida/boneco.3mf (uma parte por filamento), os STL de cada
   cor, saida/boneco.stl (uma cor só), saida/boneco.json (medidas, alertas e trocas de cor por camada, em 0,16 a 0,28 mm),
   saida/boneco-local.npz (para a prévia e a montagem) e entrada/encaixe.json (pinos, lidos pelo base.py).

Os passos demorados (encaixe da --malha, conserto) ficam guardados em saida/ e só são refeitos se a entrada mudar.

Eixos: x para a direita de quem olha de frente, y para trás (o boneco olha para -y), z para cima. A origem fica no
chão, no meio entre as duas solas.
"""
import argparse
import json
from pathlib import Path

import manifold3d as m3
import numpy as np
from shapely import affinity
from shapely.geometry import Polygon, box
from scipy.spatial import cKDTree
from shapely.ops import unary_union

from cabeca import trocar_cabeca
from comum import FILAMENTOS, secao
from malhas import (AMARELO, CINZA, PELE, PRETO, SAIDA, apoios, arquivo, assentar, carregar_colorido, carregar_malha,
                    classificar, componentes, de_manifold, encaixar, furo, girar_xy, gravar_peca, guardado, limpar,
                    para_manifold, passar_cores, preparar, separar_cores, suavizar, trocas_por_camada, vizinhanca)

AQUI = Path(__file__).parent
PINO_D, PINO_H, FOLGA_FURO = 6.0, 10.0, 0.5
# até onde cada cor entra na peça (mm): a pele ocupa a cabeça inteira, para o preto de dentro não escurecer o rosto
FUNDURA = {AMARELO: 2.4, CINZA: 2.0, PELE: None}
CABECA_SEM_CINZA = 3.0          # mm acima do pé do pescoço (num boneco de 230 mm) a partir de onde o cinza é só brilho da textura


# ---------------------------------------------------------------- regras de cor do boneco
def absorver(lab, adj, w_adj, marca):
    """As faces marcadas viram a cor que mais as cerca, de fora para dentro da mancha."""
    lab, falta = lab.copy(), marca.copy()
    while falta.any():
        votos = np.zeros((len(lab), 5))
        for a, b in ((adj[:, 0], adj[:, 1]), (adj[:, 1], adj[:, 0])):
            ok = falta[a] & ~falta[b]
            np.add.at(votos, (a[ok], lab[b[ok]]), w_adj[ok])
        pega = falta & (votos.max(1) > 0)
        if not pega.any():
            break
        lab[pega] = votos[pega].argmax(1)
        falta &= ~pega
    return lab


def regras(lab, m, adj, w_adj, luvas, botas, cabeca_cinza=False):
    """Regras que poupam trocas: pele só na cabeça (luvas pretas), cabeça sem cinza e botas inteiras pretas."""
    zc = m.triangles_center[:, 2]
    area = m.area_faces
    info = {}
    z_rosto = None
    if (lab == PELE).any():
        nc, comp = componentes(lab, adj)
        pele = lab == PELE
        area_c = np.bincount(comp[pele], weights=area[pele], minlength=nc)
        rosto = int(area_c.argmax())
        z_rosto = float(zc[comp == rosto].min())
        if luvas:
            zmed = np.bincount(comp[pele], weights=(zc * area)[pele], minlength=nc) / np.maximum(area_c, 1e-9)
            fora = pele & (zmed[comp] < z_rosto - 2.0)
            info["luvas"] = dict(pele_ate_mm=round(z_rosto, 1), area_trocada_mm2=round(float(area[fora].sum()), 1))
            lab = np.where(fora, PRETO, lab)
        # o brilho do contorno do cabelo e a sombra sob o queixo saem cinza na leitura da textura: são filetes que
        # pedem uma troca de filamento por camada da cabeça inteira. Acima dos ombros (um pouco acima de onde o
        # pescoço sai da gola) o cinza vira a cor que o cerca, a não ser que seja muito (boné ou capacete cinza)
        z_cab = z_rosto + CABECA_SEM_CINZA * float(zc.max()) / 230.0
        sobra = (lab == CINZA) & (zc > z_cab)
        if not cabeca_cinza and sobra.any() and area[sobra].sum() < 0.25 * area_c[rosto]:
            info["cabeca_sem_cinza"] = dict(acima_de_mm=round(z_cab, 1), area_trocada_mm2=round(float(area[sobra].sum()), 1))
            lab = absorver(lab, adj, w_adj, sobra)
    if botas == "auto":
        h = float(zc.max())
        faixas = np.arange(0, h * 0.4, 1.0)
        k = np.clip(np.digitize(zc, faixas) - 1, 0, len(faixas) - 1)
        tot = np.bincount(k, weights=area, minlength=len(faixas))
        claro = np.bincount(k[lab != PRETO], weights=area[lab != PRETO], minlength=len(faixas))
        fr = claro / np.maximum(tot, 1e-9)
        sobe = np.nonzero((fr > 0.10) & (np.r_[fr[1:], 0] > 0.10))[0]
        z_botas = float(max(faixas[sobe[0]] - 1.0, 0.0)) if len(sobe) else 0.0
    else:
        z_botas = float(botas)
    info["botas_pretas_ate_mm"] = round(z_botas, 1)
    lab = np.where(zc < z_botas, PRETO, lab)
    return lab, info, z_rosto


# ---------------------------------------------------------------- tarja do RAIO nas costas do colete
def desenho_tarja(largura):
    """Tarja em 2D (mm; x no sentido da leitura, y para cima, centro na origem): placa, cinza (letras + filete) e raio."""
    from matplotlib.font_manager import FontProperties
    from matplotlib.textpath import TextPath
    prop = FontProperties(fname=str(AQUI / "fontes" / "Montserrat-800.ttf"))
    alt = round(largura * 0.44, 1)
    placa = box(-largura / 2, -alt / 2, largura / 2, alt / 2)
    filete = placa.buffer(-0.6, join_style=2).difference(placa.buffer(-1.4, join_style=2))
    cap = alt * 0.46                                             # altura das maiúsculas
    tam = cap * 10 / TextPath((0, 0), "H", size=10, prop=prop).get_extents().height

    def texto(t):
        geo = Polygon()
        for anel in TextPath((0, 0), t, size=tam, prop=prop).to_polygons():
            if len(anel) >= 4:
                geo = geo.symmetric_difference(Polygon(anel).buffer(0))
        return geo

    letras = texto("RAIO")
    xa0, xa1 = texto("R").bounds[2], texto("RA").bounds[2]        # o "A" fica entre o fim do "R" e o fim do "RA"
    x0, _, x1, _ = letras.bounds
    letras = affinity.translate(letras, -(x0 + x1) / 2, -cap / 2)
    letras = affinity.affine_transform(letras, [1, 0.21, 0, 1, 0, 0])          # itálico: deita 12° para a direita
    xa = (xa0 + xa1) / 2 - (x0 + x1) / 2 + 0.12 * cap
    raio = Polygon([(0.10, 1.0), (0.58, 1.0), (0.20, 0.13), (0.50, 0.13), (-0.36, -1.0), (-0.06, -0.12), (-0.42, -0.12)])
    raio = affinity.translate(affinity.scale(raio, 0.62 * cap, 0.80 * cap, origin=(0, 0)), xa, 0)
    cinza = unary_union([letras.difference(raio.buffer(0.45)), filete.difference(raio.buffer(0.45))])
    return placa, cinza, raio, dict(largura_mm=largura, altura_mm=alt, letra_mm=round(cap, 1), raio_mm=round(1.6 * cap, 1))


def tarja_costas(m, z_centro, largura, saliencia=0.5, fundura=1.3):
    """Sólidos da tarja dobrados sobre as costas: a placa (preta, `saliencia` mm para fora do colete), o cinza e o
    raio (embutidos na placa, rentes à face dela)."""
    from scipy import ndimage as ndi
    from scipy.interpolate import RegularGridInterpolator
    placa, cinza, raio, info = desenho_tarja(largura)
    alt = info["altura_mm"]
    # relevo das costas (maior y em cada célula x,z), alisado, para a tarja acompanhar a curva do colete
    passo = 1.0
    v = m.vertices
    faixa = (np.abs(v[:, 2] - z_centro) < alt / 2 + 6) & (v[:, 1] > np.median(v[:, 1]))
    xc = float(np.median(v[faixa, 0]))
    xc = float(np.median(v[faixa & (np.abs(v[:, 0] - xc) < largura * 0.9), 0]))
    gx = np.arange(xc - largura / 2 - 6, xc + largura / 2 + 6 + passo, passo)
    gz = np.arange(z_centro - alt / 2 - 6, z_centro + alt / 2 + 6 + passo, passo)
    campo = np.full((len(gx), len(gz)), -np.inf)
    dentro = faixa & (v[:, 0] > gx[0]) & (v[:, 0] < gx[-1]) & (v[:, 2] > gz[0]) & (v[:, 2] < gz[-1])
    i = np.clip(np.rint((v[dentro, 0] - gx[0]) / passo).astype(int), 0, len(gx) - 1)
    k = np.clip(np.rint((v[dentro, 2] - gz[0]) / passo).astype(int), 0, len(gz) - 1)
    np.maximum.at(campo, (i, k), v[dentro, 1])
    vazio = ~np.isfinite(campo)
    assert vazio.mean() < 0.35, "as costas não cobrem a área da tarja"
    idx = ndi.distance_transform_edt(vazio, return_distances=False, return_indices=True)
    campo = ndi.gaussian_filter(ndi.maximum_filter(campo[tuple(idx)], 3), 2.0)
    costas = RegularGridInterpolator((gx, gz), campo, bounds_error=False, fill_value=None)

    def dobrar(geo, w0, w1):
        plano = m3.Manifold.extrude(secao(geo), w1 - w0).refine_to_length(0.5)

        def f(p):                    # (u, v, w) -> x = xc - u (lê certo por trás), z = z_centro + v, y = costas + w
            p = np.asarray(p, float)
            x, z = xc - p[:, 0], z_centro + p[:, 1]
            return np.c_[x, costas(np.c_[x, z]) + w0 + p[:, 2], z]

        return plano.warp_batch(f)

    info.update(z_centro_mm=round(z_centro, 1), x_centro_mm=round(xc, 1), saliencia_mm=saliencia)
    return (dobrar(placa, -2.5, saliencia), dobrar(cinza, saliencia - fundura, saliencia + 0.3),
            dobrar(raio, saliencia - fundura - 0.2, saliencia + 0.3), info)


# ---------------------------------------------------------------- braçal do RAIO no braço esquerdo
def _texto(prop, t, tam):
    from matplotlib.textpath import TextPath
    geo = Polygon()
    for anel in TextPath((0, 0), t, size=tam, prop=prop).to_polygons():
        if len(anel) >= 4:
            geo = geo.symmetric_difference(Polygon(anel).buffer(0))
    return geo


def desenho_bracal(alt_escudo, alt_letra, largura):
    """Emblema do braçal em 2D (mm, y para cima, cada desenho com o meio na origem): o escudo (aro e raio do logo,
    engrossados para o bico de 0,4 mm; as letras de dentro do escudo ficariam com 0,5 mm e saem) e "RAIO"."""
    from matplotlib.font_manager import FontProperties
    from matplotlib.textpath import TextPath
    from shapely.geometry import LineString
    arq = AQUI / "entrada" / "pecas.json"
    if arq.exists():
        pecas = json.loads(arq.read_text())["pecas"]
        aro = Polygon(next(q for q in pecas if q["tipo"] == "aro")["externo"]).buffer(0)
        x0, y0, x1, y1 = aro.bounds
        cima = unary_union([Polygon(q["externo"]).buffer(0) for q in pecas if q["tipo"] == "raio"])
        # a ponta de baixo do raio vem no vetor como "letra": é a peça que desce bem abaixo das letras
        baixo = unary_union([Polygon(q["externo"]).buffer(0) for q in pecas
                             if q["tipo"] == "letra" and q["caixa"][1] + q["caixa"][3] > y0 + 0.78 * (y1 - y0)])
        k = alt_escudo / (y1 - y0)
        ponta = min(cima.exterior.coords, key=lambda c: -c[1])                  # bico de baixo do pedaço de cima
        emenda = LineString([(ponta[0], ponta[1] - 12), (baixo.centroid.x + 6, baixo.bounds[1] + 8)]).buffer(0.55 / k)
        raio = unary_union([cima, baixo, emenda])
        leva = lambda g: affinity.scale(affinity.translate(g, -(x0 + x1) / 2, -(y0 + y1) / 2), k, -k, origin=(0, 0))
        aro, raio = leva(aro), leva(raio)
    else:                                                                       # sem o logo: escudo e raio genéricos
        h = alt_escudo / 2
        aro = Polygon([(-0.78 * h, h), (0.78 * h, h), (0.78 * h, 0.0), (0.0, -h), (-0.78 * h, 0.0)]).buffer(-0.12 * h).buffer(0.12 * h)
        raio = affinity.scale(Polygon([(0.10, 1.0), (0.58, 1.0), (0.20, 0.13), (0.50, 0.13), (-0.36, -1.0), (-0.06, -0.12), (-0.42, -0.12)]),
                              0.55 * h, 0.62 * h, origin=(0, 0))
    filete = aro.difference(aro.buffer(-FILETE_ESCUDO))
    raio = raio.buffer(0.10).intersection(aro.buffer(-FILETE_ESCUDO - 0.55))
    prop = FontProperties(fname=str(AQUI / "fontes" / "Montserrat-800.ttf"))
    tam = alt_letra * 10 / TextPath((0, 0), "H", size=10, prop=prop).get_extents().height
    letras = _texto(prop, "RAIO", tam)
    x0, y0, x1, y1 = letras.bounds
    if x1 - x0 > largura:                                                       # não cabe na frente do braço: encolhe
        letras = affinity.scale(letras, largura / (x1 - x0), largura / (x1 - x0), origin=(x0, y0))
        x0, y0, x1, y1 = letras.bounds
    letras = affinity.translate(letras, -(x0 + x1) / 2, -(y0 + y1) / 2)
    return unary_union([filete, raio]), letras, dict(escudo_mm=[round(aro.bounds[2] - aro.bounds[0], 1), round(alt_escudo, 1)],
                                                     letra_mm=round(y1 - y0, 1), nome_mm=round(x1 - x0, 1))


# medidas ao longo do braço (mm, num boneco de 230 mm), contadas para baixo a partir da altura do ombro. É a escala
# real do braçal no boneco: escudo com uns 9 cm de altura numa pessoa de 1,75 m
BRACAL = dict(z_ombro=175.5, topo=-1.2, pe=23.0, meia_largura=8.7, escudo=(1.6, 13.2), faixa=(16.2, 21.5))
FILETE_ESCUDO = 0.85            # largura do aro do escudo: duas passadas do bico de 0,4 mm


def ancora_bracal(m, altura, giro=32.0):
    """Acha o braço esquerdo (x positivo) na malha pronta: ajusta um cilindro à face de fora do braço, entre o ombro
    e o cotovelo, e devolve onde o braçal assenta: ponto do eixo na altura do ombro (a), eixo (para o cotovelo), as
    direções e1 (para fora do braço, girada `giro` graus para a frente) e e2, o raio médio e o raio da face de fora
    do braçal ao longo do braço (r0 + r1 * distância ao ombro), que passa rente por cima da manga."""
    k = altura / 230.0
    b = {c: (tuple(x * k for x in v) if isinstance(v, tuple) else v * k) for c, v in BRACAL.items()}
    c, n, area = m.triangles_center, m.face_normals, m.area_faces
    faixa = (c[:, 2] > 146 * k) & (c[:, 2] < 173 * k)
    sel = faixa & (c[:, 0] > 31 * k) & (n[:, 0] > 0.1)
    assert area[sel].sum() > 250 * k * k, "não achei o braço esquerdo para o braçal (use --bracal nao)"
    for _ in range(3):
        w = area[sel]
        _, vec = np.linalg.eigh((n[sel] * w[:, None]).T @ n[sel])
        e = vec[:, 0] * (-1.0 if vec[2, 0] > 0 else 1.0)            # a direção mais perpendicular às normais, para baixo
        b1 = np.cross(e, [0.0, 1.0, 0.0])
        b1 /= np.linalg.norm(b1)
        b2 = np.cross(e, b1)
        x, y, rw = c[sel] @ b1, c[sel] @ b2, np.sqrt(w)
        sol = np.linalg.lstsq(np.c_[x, y, np.ones(len(x))] * rw[:, None], -(x * x + y * y) * rw, rcond=None)[0]
        centro = -sol[0] / 2 * b1 - sol[1] / 2 * b2
        raio = float(np.sqrt(max(sol[0] ** 2 / 4 + sol[1] ** 2 / 4 - sol[2], 1e-6)))
        d = c - centro
        d -= np.outer(d @ e, e)
        sel = faixa & (np.abs(np.linalg.norm(d, axis=1) - raio) < 2.5 * k) & (d[:, 0] > -0.2 * raio)
    assert 6.5 * k < raio < 15 * k and e[2] < -0.7, f"ajuste do braço esquerdo estranho (raio {raio:.1f} mm): use --bracal nao"
    a0 = centro + ((b["z_ombro"] - centro[2]) / e[2]) * e
    g = np.radians(giro)
    e1 = np.array([np.cos(g), -np.sin(g), 0.0])
    e1 -= (e1 @ e) * e
    e1 /= np.linalg.norm(e1)
    e2 = np.cross(e, e1)
    # raio da manga dentro do setor do braçal, trecho a trecho: a face do braçal é a reta que passa por cima dela
    d = c - a0
    a, p1, p2 = d @ e, d @ e1, d @ e2
    rho = np.hypot(p1, p2)
    setor = ((a > b["topo"]) & (a < b["pe"]) & (np.abs(raio * np.arctan2(p2, p1)) < b["meia_largura"]) & (p1 > 0)
             & (rho > raio - 5 * k) & (rho < raio + 6 * k))
    cortes = np.linspace(b["topo"], b["pe"], 12)
    meios, altos = [], []
    for a_lo, a_hi in zip(cortes[:-1], cortes[1:]):
        r = rho[setor & (a >= a_lo) & (a < a_hi)]
        if len(r) > 20:
            meios.append((a_lo + a_hi) / 2)
            altos.append(np.percentile(r, 92))
    assert len(meios) >= 5, "o braço esquerdo não cobre a área do braçal (use --bracal nao)"
    r1, r0 = np.polyfit(meios, altos, 1)
    r0 += min(float(np.max(np.asarray(altos) - (r0 + r1 * np.asarray(meios)))), 1.5 * k) + 0.35
    b.update(a=a0, eixo=e, e1=e1, e2=e2, raio=raio, r0=float(r0), r1=float(r1))
    return b


def _no_bracal(p, b):
    """Coordenadas de pontos no braçal: distância ao ombro ao longo do braço, arco em volta dele e raio."""
    d = np.asarray(p, float) - b["a"]
    p1, p2 = d @ b["e1"], d @ b["e2"]
    return d @ b["eixo"], b["raio"] * np.arctan2(p2, p1), np.hypot(p1, p2), p1


def solidos_bracal(b, saliencia=0.35, fundura=1.1, espessura=4.0):
    """O braçal enrolado no braço: o painel de couro (preto), o vinco entre o escudo e a faixa do nome (para tirar) e o
    emblema (escudo com o raio e "RAIO"), que sai `saliencia` mm do couro e entra `fundura` mm nele."""
    def enrolar(geo, meio, w0, w1, malha_mm):
        plano = m3.Manifold.extrude(secao(geo), w1 - w0).refine_to_length(malha_mm)

        def f(p):                    # (u, v, w): u no sentido da leitura de quem olha de fora, v para o ombro, w para fora
            p = np.asarray(p, float)
            phi, a = -p[:, 0] / b["raio"], meio - p[:, 1]
            rho = b["r0"] + b["r1"] * a + w0 + p[:, 2]
            return b["a"] + a[:, None] * b["eixo"] + rho[:, None] * (np.cos(phi)[:, None] * b["e1"] + np.sin(phi)[:, None] * b["e2"])
        s = plano.warp_batch(f)
        assert s.status() == m3.Error.NoError and s.volume() > 0, "peça do braçal não fechou"
        return s

    ml, topo, pe = b["meia_largura"], b["topo"], b["pe"]
    couro = box(-ml, -(pe - topo) / 2, ml, (pe - topo) / 2).buffer(-1.6).buffer(1.6)
    painel = enrolar(couro, (topo + pe) / 2, -espessura, 0.0, 0.6)
    vinco = enrolar(box(-ml + 1.3, -0.35, ml - 1.3, 0.35), (b["escudo"][1] + b["faixa"][0]) / 2, -0.4, 0.6, 0.5)
    escudo, letras, info = desenho_bracal(b["escudo"][1] - b["escudo"][0], 0.74 * (b["faixa"][1] - b["faixa"][0]), 2 * ml - 3.4)
    emblema = enrolar(escudo, sum(b["escudo"]) / 2, -fundura, saliencia, 0.4) + enrolar(letras, sum(b["faixa"]) / 2, -fundura, saliencia, 0.4)
    info.update(saliencia_mm=saliencia, raio_do_braco_mm=round(b["raio"], 1), raio_do_painel_mm=[round(b["r0"] + b["r1"] * x, 1) for x in (topo, pe)],
                ombro_mm=[round(float(x), 1) for x in b["a"]], eixo=[round(float(x), 3) for x in b["eixo"]],
                emblema_mm3=round(emblema.volume(), 1))
    return painel, vinco, emblema, info


def pintar_bracal(pts, b):
    """Faces que ficam no braçal (viram pretas: o couro; o emblema entra por cima, como sólido)."""
    a, u, rho, p1 = _no_bracal(pts, b)
    face = b["r0"] + b["r1"] * a
    return ((a > b["topo"] - 0.3) & (a < b["pe"] + 0.3) & (np.abs(u) < b["meia_largura"] + 0.3) & (p1 > 0)
            & (rho > face - 3.0) & (rho < face + 1.5))


# ---------------------------------------------------------------- principal
def pintar(corpo, v0, f0, lab0, luvas, botas, cabeca_cinza):
    """Cores da malha de origem (v0, f0, lab0) passadas para a malha pronta, limpas e com as regras do boneco.
    Devolve (cor de cada face, resumo das regras, altura onde começa o rosto)."""
    adj, w_adj = vizinhanca(corpo)
    lab = passar_cores(v0, f0, lab0, corpo)
    lab = limpar(suavizar(lab, adj, w_adj), adj, w_adj, corpo.area_faces)
    lab, info, z_rosto = regras(lab, corpo, adj, w_adj, luvas, botas, cabeca_cinza)
    rosto = (corpo.triangles_center[:, 2] > z_rosto).astype(float) if z_rosto else None
    return limpar(lab, adj, w_adj, corpo.area_faces, fino=rosto), info, z_rosto


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrada")
    ap.add_argument("--altura", type=float, default=230.0)
    ap.add_argument("--frente", default="auto", help="auto ou graus (0, 90, 180, 270): gira o boneco para olhar para a ponta do escudo")
    ap.add_argument("--sem-luvas", action="store_true", help="mantém a pele das mãos (mais trocas de filamento)")
    ap.add_argument("--botas", default="auto", help="altura em mm até onde tudo é preto (auto mede sozinho)")
    ap.add_argument("--cabeca-cinza", action="store_true", help="mantém o cinza da cabeça (boné ou capacete cinza; mais trocas)")
    ap.add_argument("--sem-tarja", action="store_true", help="não põe a tarja do RAIO nas costas")
    ap.add_argument("--tarja-z", type=float, default=0.0, help="altura do meio da tarja em mm (0 = 72%% da altura)")
    ap.add_argument("--tarja-largura", type=float, default=30.0)
    ap.add_argument("--tarja-raio", default="amarelo", choices=["amarelo", "cinza"], help="cinza poupa as trocas do amarelo")
    ap.add_argument("--bracal", default="amarelo", choices=["amarelo", "cinza", "nao"],
                    help="cor do emblema do braçal do braço esquerdo (cinza poupa as trocas do amarelo; nao = sem braçal)")
    ap.add_argument("--bracal-giro", type=float, default=32.0, help="graus que o braçal gira para a frente, a partir do lado do braço")
    ap.add_argument("--corte-sola", type=float, default=0.0, help="mm a mais cortados da sola (sola arredondada apoia pouco)")
    ap.add_argument("--limiar", type=float, default=0.0, help="luminância que separa preto de cinza (0 = automático)")
    ap.add_argument("--voxel", type=float, default=0.35, help="resolução da reconstrução se a malha vier aberta")
    ap.add_argument("--passo", type=float, default=0.3, help="grade (mm) que separa as cores em sólidos")
    ap.add_argument("--malha", help="forma mais detalhada do mesmo boneco, sem cor (3MF, STL, OBJ ou GLB): a peça sai "
                                    "dela e as cores vêm da entrada, encaixada por cima")
    ap.add_argument("--faces", type=int, default=1_800_000, help="triângulos da --malha depois de simplificada")
    ap.add_argument("--nome", default="boneco", help="nome dos arquivos de saída (para guardar uma variação ao lado)")
    ap.add_argument("--cabeca", help="GLB com textura só da cabeça (de uma foto de rosto): entra no lugar da cabeça do boneco")
    ap.add_argument("--rosto", default=str(AQUI / "entrada" / "rosto.json"),
                    help="zonas escuras do rosto da --cabeca (sobrancelhas, olhos, bigode) e a inclinação em que foram marcadas")
    ap.add_argument("--cabeca-inclina", type=float, default=None, help="graus que abaixam o queixo da cabeça nova (padrão: a do --rosto)")
    ap.add_argument("--cabeca-vira", type=float, default=0.0, help="graus que viram a cabeça nova para o lado")
    ap.add_argument("--cabeca-rola", type=float, default=0.0, help="graus que deitam a cabeça nova para o ombro")
    ap.add_argument("--cabeca-escala", type=float, default=1.0, help="tamanho da cabeça nova (1 = largura da cabeça do boneco)")
    ap.add_argument("--cabeca-desloca", default="0,0,0", help="x,y,z em mm para acertar a cabeça nova no lugar")
    ap.add_argument("--so-cabeca", action="store_true", help="para depois de trocar a cabeça e grava só saida/<nome>-cabeca.npz (ensaio rápido)")
    a = ap.parse_args()
    SAIDA.mkdir(exist_ok=True)

    v0, f0, rgb0, tem_cor = carregar_colorido(a.entrada)
    lab0, corte = classificar(rgb0, corte=a.limiar or None) if tem_cor else (np.full(len(f0), PRETO), None)

    # frente para -y: a pele do rosto aponta para a frente
    giro = 0.0
    if a.frente == "auto":
        t0 = v0[f0]
        pele0 = (lab0 == PELE) & (t0[:, :, 2].mean(1) > v0[:, 2].max() - 0.16 * np.ptp(v0[:, 2]))     # a pele da cabeça
        if pele0.sum() > 50:                            # o gerador pode entregar o boneco virado para qualquer lado
            n0 = np.cross(t0[pele0][:, 1] - t0[pele0][:, 0], t0[pele0][:, 2] - t0[pele0][:, 0]).sum(0)
            giro = float(np.round(((-90.0 - np.degrees(np.arctan2(n0[1], n0[0]))) % 360.0) / 90.0) * 90.0 % 360.0)
    else:
        giro = float(a.frente)
    if giro:
        v0 = girar_xy(v0, giro)

    # forma de outro arquivo (mais detalhada, sem cor): a entrada com textura é encaixada nela e só empresta as cores
    forma_v, forma_f, info_forma = v0, f0, None
    if a.malha:
        assert tem_cor, "--malha só faz sentido com uma entrada com textura: as cores vêm dela"
        v0 = (v0 - np.r_[(v0.min(0) + v0.max(0))[:2] / 2, v0[:, 2].min()]) * (a.altura / float(np.ptp(v0[:, 2])))     # em mm

        def encaixe():
            vg, fg = carregar_malha(a.malha, a.faces)
            s, r, t, _ = encaixar(vg, v0)
            vg = s * vg @ r.T + t
            v1 = assentar(v0, vg)
            arv = cKDTree(vg)
            am = np.random.default_rng(1).choice(len(v0), min(len(v0), 60_000), replace=False)
            d0, d1 = arv.query(v0[am], workers=-1)[0], arv.query(v1[am], workers=-1)[0]
            return dict(vg=vg, fg=fg, v1=v1, medidas=np.array([np.median(d0), np.percentile(d0, 95), np.median(d1), np.percentile(d1, 95)]))

        g = guardado("boneco-forma", [arquivo(a.entrada), arquivo(a.malha), a.faces, giro, a.altura, 1], encaixe)
        forma_v, forma_f, v0 = g["vg"], g["fg"], g["v1"]
        d = [round(float(x), 2) for x in g["medidas"]]
        info_forma = dict(malha=Path(a.malha).name, faces=int(len(forma_f)),
                          distancia_das_cores_mm=dict(encaixada=dict(mediana=d[0], p95=d[1]), assentada=dict(mediana=d[2], p95=d[3])))

    m, rel, (k, desl) = preparar(forma_v, forma_f, a.altura + a.corte_sola, SAIDA / "boneco-prep", a.voxel)
    v0 = v0 * k + desl
    if a.corte_sola > 0:                                # sola arredondada: corta mais um pouco para apoiar numa área maior
        m = de_manifold(para_manifold(m).trim_by_plane((0.0, 0.0, 1.0), a.corte_sola).translate((0, 0, -a.corte_sola)))
        v0[:, 2] -= a.corte_sola
    k = a.altura / float(m.bounds[1][2])                # a skill tira 0,8 mm da sola: volta à altura pedida
    m.apply_scale(k)
    v0 *= k

    # origem no meio entre as duas botas
    solas, pinos, contato = apoios(m, PINO_D, PINO_H)
    meio = np.mean([[q.centroid.x, q.centroid.y] for q in solas[:2]], 0)
    m.apply_translation([-meio[0], -meio[1], 0])
    v0[:, :2] -= meio
    solas, pinos, contato = apoios(m, PINO_D, PINO_H)

    solido = para_manifold(m)
    assert solido.status() == m3.Error.NoError, "malha pronta não é um sólido válido"
    info_cabeca = None
    if a.cabeca:                                        # cabeça de outro modelo (rosto da foto) no lugar da que veio
        assert tem_cor, "--cabeca precisa de uma entrada com textura: é pela cor que a cabeça do boneco é achada"
        solido, v0, f0, lab0, info_cabeca = trocar_cabeca(
            solido, v0, f0, lab0, a.cabeca, a.altura, rosto=a.rosto, inclina=a.cabeca_inclina, escala=a.cabeca_escala,
            desloca=[float(x) for x in a.cabeca_desloca.split(",")], vira=a.cabeca_vira, rola=a.cabeca_rola, passo=a.passo)
        if a.so_cabeca:
            topo = de_manifold(solido.trim_by_plane((0.0, 0.0, 1.0), 0.72 * a.altura))
            lab, _, _ = pintar(topo, v0, f0, lab0, not a.sem_luvas, "0", a.cabeca_cinza)
            np.savez_compressed(SAIDA / f"{a.nome}-cabeca.npz", v=topo.vertices, f=topo.faces, fil=lab)
            print(json.dumps(info_cabeca, ensure_ascii=False, indent=1))
            return
    for x, y, d, h, _ in pinos:
        solido -= furo(x, y, d, h, FOLGA_FURO)

    embutidos, info_tarja, placa, bracal, info_bracal = {}, None, None, None, None
    if a.bracal != "nao":                               # braçal do RAIO no braço esquerdo
        bracal = ancora_bracal(m, a.altura, a.bracal_giro)
        painel, vinco, emblema, info_bracal = solidos_bracal(bracal)
        solido = solido + painel - vinco + emblema
        embutidos[AMARELO if a.bracal == "amarelo" else CINZA] = emblema
    if not a.sem_tarja:
        zc = a.tarja_z or 0.72 * a.altura
        placa, t_cinza, t_raio, info_tarja = tarja_costas(m, zc, a.tarja_largura)
        solido += placa
        cor_raio = AMARELO if a.tarja_raio == "amarelo" else CINZA
        embutidos[cor_raio] = embutidos.get(cor_raio, m3.Manifold()) + (solido ^ t_raio)
        embutidos[CINZA] = embutidos.get(CINZA, m3.Manifold()) + (solido ^ t_cinza)
        assert embutidos[CINZA].volume() > 5, "a tarja não pegou nas costas"
    corpo = de_manifold(solido)                         # uma cor só: furado e com a placa da tarja

    # cores na superfície
    cz = corpo.triangles_center
    if tem_cor:
        lab, info_regras, z_rosto = pintar(corpo, v0, f0, lab0, not a.sem_luvas, a.botas, a.cabeca_cinza)
    else:
        lab, info_regras = np.full(len(corpo.faces), PRETO), {"aviso": "malha sem textura: tudo preto, falta pintar"}
    for x, y, d, h, _ in pinos:                         # dentro dos furos é sempre preto
        lab[(np.hypot(cz[:, 0] - x, cz[:, 1] - y) < (d + FOLGA_FURO) / 2 + 0.15) & (cz[:, 2] < h + d)] = PRETO
    if bracal is not None:                              # o couro do braçal é preto
        lab[pintar_bracal(cz, bracal)] = PRETO
    if placa is not None:                               # a placa da tarja é preta
        cx = np.array(placa.bounding_box())
        lab[np.all((cz > cx[:3] - 0.3) & (cz < cx[3:] + 0.3), axis=1) & (corpo.face_normals[:, 1] > 0.2)] = PRETO

    # pintura -> sólidos, um por cor, e os arquivos
    # a pele é maciça (cabeça inteira) e, sem piso, desceria em cone por dentro da gola, pedindo troca em camadas
    # onde nenhuma pele aparece: ela começa logo abaixo de onde o pescoço sai da gola
    pisos = {PELE: z_rosto - 0.6} if tem_cor and z_rosto and not a.sem_luvas else None
    partes = separar_cores(solido, corpo, lab, FUNDURA, a.passo, embutidos, pisos)
    gravar_peca(a.nome, "Boneco", partes, corpo)
    enc_arq = AQUI / "entrada" / "encaixe.json"
    enc = json.loads(enc_arq.read_text()) if enc_arq.exists() else {}
    enc["boneco"] = dict(solas=[[[round(x, 2), round(y, 2)] for x, y in q.simplify(0.15).exterior.coords[:-1]] for q in solas],
                         pinos=[[round(c, 2) for c in q[:4]] for q in pinos])
    enc_arq.write_text(json.dumps(enc))
    area = corpo.area_faces
    caixa = corpo.bounds[1] - corpo.bounds[0]
    info = dict(entrada=str(a.entrada), forma=info_forma, altura_mm=round(float(caixa[2]), 1), caixa_mm=[round(float(c), 1) for c in caixa],
                faces=int(len(corpo.faces)), volume_cm3=round(solido.volume() / 1000, 1),
                giro_frente=giro, limiar_cinza=corte, textura=tem_cor,
                area_pintada_cm2={FILAMENTOS[c - 1]: round(float(area[lab == c].sum()) / 100, 1) for c in (1, 2, 3, 4)},
                volume_por_cor_cm3={FILAMENTOS[c - 1]: round(p.volume() / 1000, 1) for c, p in sorted(partes.items())},
                regras=info_regras, cabeca=info_cabeca, tarja=info_tarja, bracal=info_bracal,
                pinos=[dict(x=round(p[0], 1), y=round(p[1], 1), diametro=p[2], altura=p[3], raio_livre=p[4]) for p in pinos],
                furo=dict(folga_no_diametro=FOLGA_FURO, fundura=PINO_H + 0.8), apoio_das_solas_mm2=contato,
                trocas=trocas_por_camada(partes),
                trocas_noutras_camadas={str(c): trocas_por_camada(partes, c)["trocas"] for c in (0.16, 0.24, 0.28)}, preparo=rel)
    (SAIDA / f"{a.nome}.json").write_text(json.dumps(info, indent=1, ensure_ascii=False))
    print(json.dumps({c: info[c] for c in ("forma", "altura_mm", "caixa_mm", "faces", "volume_cm3", "giro_frente", "limiar_cinza",
                                           "area_pintada_cm2", "volume_por_cor_cm3", "regras", "cabeca", "tarja", "bracal", "pinos",
                                           "apoio_das_solas_mm2", "trocas", "trocas_noutras_camadas")}, ensure_ascii=False, indent=1))
    print("alertas do preparo:", rel.get("alertas"))


if __name__ == "__main__":
    main()
