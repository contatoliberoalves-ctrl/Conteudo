#!/usr/bin/env python3
"""Base do boneco do policial: placa preta de uma altura só (face de cima lisa, sem degraus), com o logo amarelo em
relevo por cima (aro, raio e letras, todos na mesma altura), o nome e a turma embutidos na parede da frente e o
encaixe do boneco (e da moto, na versão com moto): um rebaixo no relevo com o formato de cada bota (e de cada pneu),
onde a peça entra e pisa na placa, e um pino no meio de cada rebaixo, que entra no furo da sola.

    python3 base.py                # as duas versões, em saida/
    python3 base.py sem-moto       # só uma

Entradas (fora do git):
  entrada/pecas.json     logo vetorizado em mm (placa + peças aro/raio/letra)
  entrada/encaixe.json   opcional: contorno das botas e dos pneus e pontos dos pinos, medidos nas malhas (boneco.py e moto.py gravam)
  entrada/textos.json    opcional: {"linhas": ["NOME", "TURMA • ANO"]}
Saídas: saida/base-<versão>.3mf (preto = filamento 1, amarelo = filamento 2, já girada 45° para caber na mesa de
260 mm), os STL de cada cor e saida/base-<versão>.json com as medidas.

Eixos: x para a direita de quem olha de frente, y para trás, z para cima. A ponta do escudo fica para a frente (-y)
e o boneco olha para ela.
"""
import json
import sys
from pathlib import Path

import manifold3d as m3
import numpy as np
from matplotlib.font_manager import FontProperties
from matplotlib.textpath import TextPath
from scipy.spatial import cKDTree
from shapely.geometry import Point, Polygon, box
from shapely.ops import unary_union

from comum import MESA, cilindro, girar_z, gravar_3mf, gravar_stl, malha, prisma, secao

AQUI = Path(__file__).parent
FONTE = AQUI / "fontes" / "Montserrat-800.ttf"

ALT_PLACA, CHANFRO = 14.0, 1.0            # placa preta: a mesma altura em toda a volta, face de cima lisa
ALT_RELEVO = 4.0                          # relevo amarelo do logo: aro, raio e letras, todos com essa altura
TXT_TAM, TXT_PROF, TXT_Z, TXT_PONTA = 8.5, 1.6, 7.0, 13.0   # texto: corpo, fundura, altura do meio, distância da ponta
PINO = dict(d=6.0, h=10.0, chanfro=1.0)          # boneco: um pino por bota
PINO_MOTO = dict(d=4.0, h=6.0, chanfro=0.8)      # moto: um pino por pneu
FOLGA = 0.4                                      # folga entre a bota (ou o pneu) e o relevo recortado em volta
CAMADA = 0.2
GIRO_MESA = 45.0                                 # o escudo (208 x 264 mm) só cabe na mesa de 260 mm na diagonal

# posição do boneco (centro entre as botas) e da moto (meio entre os dois pneus, rumo da roda dianteira), em mm do logo
VERSOES = {
    "sem-moto": dict(boneco=(0.1, 111.7), moto=None),
    "com-moto": dict(boneco=(0.1, 148.0), moto=dict(centro=(-3.0, 48.8), rumo=19.9)),
}


def _oblongo(cx, cy, larg, comp, raio):
    """Contorno arredondado (bota ou pneu de exemplo), em lista de pontos."""
    g = box(cx - larg / 2, cy - comp / 2, cx + larg / 2, cy + comp / 2).buffer(-raio).buffer(raio, 12)
    return [[round(x, 2), round(y, 2)] for x, y in g.exterior.coords[:-1]]


# Enquanto as malhas não existem: botas, pneus e pinos de exemplo (em mm, com o boneco de 230 mm). Com as malhas
# prontas, boneco.py e moto.py gravam em entrada/encaixe.json o contorno medido de verdade.
ENCAIXE_PADRAO = {
    "boneco": {"solas": [_oblongo(-27.0, -4.0, 27.0, 38.0, 9.0), _oblongo(27.0, -4.0, 27.0, 38.0, 9.0)],
               "pinos": [[-27.0, 2.0], [27.0, 2.0]]},
    "moto": {"apoios": [_oblongo(-67.0, 0.0, 34.0, 15.0, 6.0), _oblongo(67.0, 0.0, 34.0, 15.0, 6.0)],
             "pinos": [[-67.0, 0.0], [67.0, 0.0]]},
}
LINHAS_PADRAO = ["NOME DO POLICIAL", "TURMA • ANO"]


def ler_json(nome, padrao):
    arq = AQUI / "entrada" / nome
    return json.loads(arq.read_text()) if arq.exists() else padrao


def espelhar(pts):
    """Logo (y para a ponta) -> eixos da peça (y para trás)."""
    return [(x, -y) for x, y in pts]


def placa_chanfrada(pol, h, c):
    """Prisma do contorno com as quinas de baixo e de cima chanfradas (os vértices das tampas andam para dentro)."""
    anel = np.asarray(Polygon(pol).exterior.coords)[:-1]
    if Polygon(anel).exterior.is_ccw is False:
        anel = anel[::-1]
    n = len(anel)
    a, b = anel - np.roll(anel, 1, 0), np.roll(anel, -1, 0) - anel
    a /= np.linalg.norm(a, axis=1, keepdims=True)
    b /= np.linalg.norm(b, axis=1, keepdims=True)
    na, nb = np.c_[-a[:, 1], a[:, 0]], np.c_[-b[:, 1], b[:, 0]]      # normais para dentro (anel anti-horário)
    bis = na + nb
    bis /= np.linalg.norm(bis, axis=1, keepdims=True)
    meia = bis / np.clip((bis * na).sum(1), 0.35, 1.0)[:, None]      # esquadria: desloca c ao longo de cada aresta
    assert Polygon(anel + meia * c).is_valid, "chanfro da placa se cruzou"
    arvore = cKDTree(anel)
    niveis = np.array([0.0, c, h - c, h])

    def f(v):
        v = np.asarray(v, float).copy()
        k = np.rint(v[:, 2]).astype(int)
        i = arvore.query(v[:, :2])[1]
        ponta = (k == 0) | (k == 3)
        v[ponta, :2] += meia[i[ponta]] * c
        v[:, 2] = niveis[k]
        return v

    return m3.Manifold.extrude(secao(Polygon(anel)), 3.0, 2).warp_batch(f), anel


class Parede:
    """Contorno da placa por comprimento de arco, no sentido anti-horário (é o sentido da leitura para quem olha de fora)."""

    def __init__(self, anel):
        self.p = np.vstack([anel, anel[:1]])
        d = np.diff(self.p, axis=0)
        self.seg = np.linalg.norm(d, axis=1)
        self.s = np.r_[0, np.cumsum(self.seg)]
        self.per = self.s[-1]
        t = d / self.seg[:, None]
        self.nseg = np.c_[t[:, 1], -t[:, 0]]                     # normal para fora de cada trecho
        self.smeio = (self.s[:-1] + self.s[1:]) / 2
        self.ponta = self.s[np.argmin(anel[:, 1])]               # a ponta do escudo é o ponto mais à frente

    def em(self, s):
        s = np.mod(s, self.per)
        i = np.clip(np.searchsorted(self.s, s, side="right") - 1, 0, len(self.seg) - 1)
        pos = self.p[i] + (self.p[i + 1] - self.p[i]) * ((s - self.s[i]) / self.seg[i])[:, None]
        # normal interpolada entre os meios dos trechos vizinhos, para a letra dobrar sem degraus
        sm = np.r_[self.smeio[-1] - self.per, self.smeio, self.smeio[0] + self.per]
        nm = np.vstack([self.nseg[-1:], self.nseg, self.nseg[:1]])
        n = np.c_[np.interp(s, sm, nm[:, 0]), np.interp(s, sm, nm[:, 1])]
        return pos, n / np.linalg.norm(n, axis=1, keepdims=True)


def texto_plano(txt, tam):
    """Contornos do texto em mm (x ao longo da linha, y para cima), centrados na altura das maiúsculas."""
    prop = FontProperties(fname=str(FONTE))
    geo = Polygon()
    for anel in TextPath((0, 0), txt, size=tam, prop=prop).to_polygons():
        if len(anel) >= 4:
            p = Polygon(anel).buffer(0)
            geo = geo.symmetric_difference(p)
    x0, _, x1, _ = geo.bounds
    alt = TextPath((0, 0), "H", size=tam, prop=prop).get_extents().height
    from shapely import affinity
    return affinity.translate(geo, -x0, -alt / 2), x1 - x0


def texto_na_parede(parede, txt, tam, s_ini):
    """Sólido do texto dobrado na parede: de 0,5 mm para fora até TXT_PROF para dentro, começando no arco s_ini."""
    from shapely import affinity
    geo, larg = texto_plano(txt, tam)
    fora = 0.5
    # espelha em x para a extrusão (que sai para fora da parede) virar para dentro numa rotação pura
    plano = m3.Manifold.extrude(secao(affinity.scale(geo, xfact=-1, origin=(0, 0))), TXT_PROF + fora).refine_to_length(0.8)

    def f(v):
        v = np.asarray(v, float)
        pos, n = parede.em(s_ini - v[:, 0])
        w = v[:, 2] - fora                        # > 0: para dentro da placa
        return np.c_[pos - n * w[:, None], TXT_Z + v[:, 1]]

    return plano.warp_batch(f), larg


def montar(versao, pecas, encaixe, linhas):
    cfg = VERSOES[versao]
    placa_pol = Polygon(espelhar(pecas["placa"]))
    placa, anel = placa_chanfrada(placa_pol, ALT_PLACA, CHANFRO)
    parede = Parede(anel)

    # ---- encaixe: onde pisam as botas (e os pneus) e onde ficam os pinos, já na posição da versão
    def pino(q, padrao):
        return dict(d=float(q[2]) if len(q) > 2 else padrao["d"], h=float(q[3]) if len(q) > 3 else padrao["h"],
                    chanfro=padrao["chanfro"])

    bx, by = cfg["boneco"][0], -cfg["boneco"][1]
    pinos = [dict(peca="boneco", x=bx + q[0], y=by + q[1], **pino(q, PINO)) for q in encaixe["boneco"]["pinos"]]
    apoios = [("boneco", Polygon([(bx + x, by + y) for x, y in sola])) for sola in encaixe["boneco"]["solas"]]
    if cfg["moto"]:
        mx, my = cfg["moto"]["centro"][0], -cfg["moto"]["centro"][1]
        ang = -cfg["moto"]["rumo"]                       # a roda dianteira fica mais para a frente (-y)
        pos = lambda pts: [tuple(q) for q in girar_z(np.c_[np.asarray(pts, float), np.zeros(len(pts))], ang)[:, :2] + (mx, my)]
        for q, (x, y) in zip(encaixe["moto"]["pinos"], pos([q[:2] for q in encaixe["moto"]["pinos"]])):
            pinos.append(dict(peca="moto", x=x, y=y, **pino(q, PINO_MOTO)))
        apoios += [("moto", Polygon(pos(a))) for a in encaixe["moto"]["apoios"]]
    dentro = placa_pol.buffer(-CHANFRO - 2)
    for peca, pol in apoios:
        assert pol.is_valid and dentro.contains(pol), f"apoio ({peca}) fora da placa"
    rebaixo = unary_union([pol.buffer(FOLGA) for _, pol in apoios])
    for q in pinos:
        assert rebaixo.contains(Point(q["x"], q["y"]).buffer(q["d"] / 2)), "pino fora do rebaixo"

    # ---- logo em relevo, de uma altura só (as peças do logo são as manchas amarelas do original), recortado nos
    # rebaixos; o farelo de relevo que o recorte deixaria na beira do rebaixo (lasca com menos de 1,6 mm de largura,
    # que quebraria ao encaixar a bota, e ilha solta pequena) sai junto
    logo = unary_union([Polygon(espelhar(p["externo"]), [espelhar(f) for f in p["furos"]]).buffer(0) for p in pecas["pecas"]])
    relevo = logo.difference(rebaixo)
    lascas = relevo.difference(relevo.buffer(-0.8).buffer(0.8))
    beira = rebaixo.buffer(0.05)
    tirar = [g for g in getattr(lascas, "geoms", [lascas]) if not g.is_empty and g.intersects(beira)]
    tirar += [g for g in getattr(relevo, "geoms", [relevo]) if g.area < 20.0 and g.intersects(beira)]
    if tirar:
        relevo = relevo.difference(unary_union(tirar).buffer(0.01)).buffer(0)
    amarelo = prisma(relevo, ALT_PLACA, ALT_PLACA + ALT_RELEVO)

    # ---- texto embutido na parede da frente: uma linha de cada lado da ponta
    tam = TXT_TAM
    while True:
        largs = [texto_plano(t, tam)[1] for t in linhas]
        if max(largs) <= 170 or tam <= 5.5:
            break
        tam -= 0.5
    esq, larg_e = texto_na_parede(parede, linhas[0], tam, parede.ponta - TXT_PONTA - largs[0])
    dir_, larg_d = texto_na_parede(parede, linhas[1], tam, parede.ponta + TXT_PONTA)
    texto = placa ^ (esq + dir_)
    preto = placa - texto
    amarelo += texto

    # ---- pinos: um por bota e, na versão com moto, um por pneu; saem da placa, no fundo do rebaixo. Vão na cor do
    # relevo: ficam escondidos dentro da bota e assim não pedem troca de filamento
    for q in pinos:
        amarelo += cilindro(q["x"], q["y"], ALT_PLACA, ALT_PLACA + q["h"], q["d"] / 2, q["chanfro"])
    contorno = lambda g: [[round(x, 2), round(y, 2)] for x, y in g.exterior.coords]
    return preto, amarelo, dict(pinos=[{k: (round(v, 2) if isinstance(v, float) else v) for k, v in q.items()} for q in pinos],
                                rebaixos=[dict(peca=peca, contorno=contorno(pol.buffer(FOLGA)),
                                               area_mm2=round(pol.area, 1), no_relevo_mm2=round(pol.intersection(logo).area, 1))
                                          for peca, pol in apoios],
                                relevo_tirado_mm2=round(logo.area - relevo.area, 1), folga_mm=FOLGA,
                                texto=dict(tam=tam, larguras=[round(larg_e, 1), round(larg_d, 1)], linhas=len(linhas)),
                                logo=[contorno(g) for g in getattr(logo, "geoms", [logo])])


def trocas_de_cor(preto, amarelo, camada=CAMADA):
    """Trocas de filamento, contadas camada a camada: cada camada com as duas cores pede uma troca."""
    topo = max(float(malha(s)[0][:, 2].max()) for s in (preto, amarelo))
    ultimo, trocas, duas = None, 0, 0
    for i in range(int(round(topo / camada))):
        z = (i + 0.5) * camada
        cores = [k for k, s in ((1, preto), (2, amarelo)) if s.slice(z).area() > 0.05]
        if not cores:
            continue
        duas += len(cores) == 2
        trocas += len(cores) - (1 if ultimo in cores else 0) - (1 if ultimo is None else 0)
        ultimo = [k for k in cores if k != ultimo][-1] if len(cores) > 1 else cores[0]
    return dict(camada_mm=camada, trocas=int(trocas), camadas_com_duas_cores=int(duas))


def conferir(preto, amarelo):
    for nome, s in (("preto", preto), ("amarelo", amarelo)):
        assert s.status() == m3.Error.NoError and not s.is_empty(), nome
    assert (preto ^ amarelo).volume() < 0.5, "as duas cores se sobrepõem"


def gravar(versao, preto, amarelo, info):
    saida = AQUI / "saida"
    saida.mkdir(exist_ok=True)
    vp, fp = malha(preto)
    va, fa = malha(amarelo)
    cx, cy = (vp[:, 0].min() + vp[:, 0].max()) / 2, (vp[:, 1].min() + vp[:, 1].max()) / 2
    # gira na diagonal e centra na origem: é assim que a peça cabe na mesa
    rp, ra = girar_z(vp - (cx, cy, 0), GIRO_MESA), girar_z(va - (cx, cy, 0), GIRO_MESA)
    meio = (rp[:, :2].min(0) + rp[:, :2].max(0)) / 2
    rp[:, :2] -= meio
    ra[:, :2] -= meio
    caixa = rp.max(0) - rp.min(0)
    assert caixa[0] < MESA - 4 and caixa[1] < MESA - 4, f"não cabe na mesa: {caixa}"
    gravar_3mf(saida / f"base-{versao}.3mf", [dict(nome="Base preta", filamento=1, v=rp, f=fp),
                                                 dict(nome="Logo e texto amarelos", filamento=2, v=ra, f=fa)], f"Base {versao}")
    gravar_stl(saida / f"base-{versao}-preto.stl", rp, fp)
    gravar_stl(saida / f"base-{versao}-amarelo.stl", ra, fa)
    # malhas sem girar, para montar a prévia e conferir o encaixe com o boneco
    np.savez_compressed(saida / f"base-{versao}.npz", vp=vp, fp=fp, va=va, fa=fa)
    info.update(versao=versao, altura_da_placa_mm=ALT_PLACA, altura_com_pinos_mm=round(float(va[:, 2].max()), 1),
                caixa_mm=[round(float(c), 1) for c in (vp.max(0) - vp.min(0))],
                caixa_na_mesa_mm=[round(float(c), 1) for c in caixa], relevo_mm=ALT_RELEVO,
                volume_cm3=dict(preto=round(preto.volume() / 1000, 1), amarelo=round(amarelo.volume() / 1000, 1)),
                trocas_de_cor=trocas_de_cor(preto, amarelo))
    (saida / f"base-{versao}.json").write_text(json.dumps(info, indent=1, ensure_ascii=False))
    return info


def main():
    pecas = ler_json("pecas.json", None)
    encaixe = {**ENCAIXE_PADRAO, **ler_json("encaixe.json", {})}     # o que ainda não foi medido na malha fica no padrão
    linhas = ler_json("textos.json", {"linhas": LINHAS_PADRAO})["linhas"]
    for versao in (sys.argv[1:] or list(VERSOES)):
        preto, amarelo, info = montar(versao, pecas, encaixe, linhas)
        conferir(preto, amarelo)
        info = gravar(versao, preto, amarelo, info)
        print(versao, json.dumps({k: info[k] for k in ("caixa_mm", "caixa_na_mesa_mm", "volume_cm3", "trocas_de_cor")}),
              "texto", info["texto"])


if __name__ == "__main__":
    main()
