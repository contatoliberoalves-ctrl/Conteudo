#!/usr/bin/env python3
"""Galeria do Daniel: junta as peças prontas dos projetos dele (placas, modelos 3D...) em dist/ e monta a página.

  python3 galeria-daniel/gerar.py

Antes, gere as saídas de cada projeto (veja PROJETOS: cada item diz de onde vêm as imagens e os arquivos).
Saída: dist/index.html, dist/img/*.jpg|webp (visor e capas) e dist/arquivos/*.zip (o que o botão baixa:
o download da página só aceita imagens, PDF, ZIP e poucos outros formatos, por isso 3MF e STL vão em .zip).
O script grava dist/files.json com a lista para publicar.

Publicado em https://claude.ai/artifact/GnPZ2X3AEuUFgabzdt1QeC (sempre atualize esse mesmo link): Artifact com
file_path galeria-daniel/dist/index.html, root galeria-daniel/dist, files = dist/files.json e
capabilities {downloads: true}. No máximo 64 MB e 255 arquivos por publicação; se passar, publique em lotes.
O publicador não serve .zip/.3mf/.stl: as placas viram .zip na própria página (JSZip, a partir das imagens
publicadas) e os modelos 3D vão como .zip em base64 (.txt), que a página decodifica antes de salvar.
"""
import base64
import json
import shutil
import zipfile
from pathlib import Path

from PIL import Image

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
DIST = AQUI / "dist"
PLACA = RAIZ / "artes" / "placa-formatura-abc" / "saida"
M3D = RAIZ / "modelos-3d" / "cachorro-caramelo" / "saida"


def placa(id_, nome, grupo, v, resumo):
    return {
        "id": id_, "nome": nome, "grupo": grupo, "resumo": resumo,
        "imagens": [(PLACA / f"{v}-frente-previa.png", "Frente"), (PLACA / f"{v}-verso-previa.png", "Verso")],
        "zip": [
            (PLACA / f"{v}-frente-previa.png", "frente.jpg"), (PLACA / f"{v}-verso-previa.png", "verso.jpg"),
            (PLACA / f"{v}-frente-limpo.png", "frente-editavel.png"), (PLACA / f"{v}-verso-limpo.png", "verso-editavel.png"),
        ],
        "conteudo": "Frente e verso em JPG e os dois PNGs editáveis (janela da foto transparente, sem os textos de exemplo).",
    }


def modelo(id_, nome, base, vistas, resumo):
    return {
        "id": id_, "nome": nome, "grupo": "Impressão 3D", "resumo": resumo, "capa_esquerda": True,
        "imagens": [(M3D / f"{base}.jpg", "Apresentação"), (M3D / vistas, "Seis vistas")],
        "zip": [(M3D / f"{base}-colorido.3mf", f"{base}-4-cores.3mf"), (M3D / f"{base}.stl", f"{base}-uma-cor.stl")],
        "conteudo": "3MF com uma parte por cor (filamentos 1 marrom, 2 branco, 3 preto, 4 bege) e STL para imprimir numa cor só.",
    }


PROJETOS = [
    {
        "id": "placas", "nome": "Placas de formatura", "formato": "20×15 cm · frente e verso · 300 dpi",
        "descricao": "Placa do ABC: foto do aluno, nome, série e escola na frente; foto da turma no verso. "
                     "Seis opções em dois estilos, todas prontas para a gráfica.",
        "itens": [
            placa("abc-vale-da-torre", "Vale da torre", "Realista", "r1",
                  "Cenário em 3D com a torre e a trança dourada, moldura oval creme e dourada, cubinhos ABC."),
            placa("abc-jardim-ao-entardecer", "Jardim ao entardecer", "Realista", "r2",
                  "Pôr do sol entre flores, com a torre no alto e o título roxo com contorno dourado."),
            placa("abc-noite-das-lanternas", "Noite das lanternas", "Realista", "r3",
                  "Castelo no lago e lanternas subindo no céu da noite."),
            placa("abc-lanternas", "Lanternas", "Papel recortado", "v1",
                  "Céu roxo com lanternas e castelo em camadas de papel; foto em oval."),
            placa("abc-torre-e-tranca", "A torre e a trança", "Papel recortado", "v2",
                  "Entardecer rosa com a torre e a trança descendo até a faixa do nome."),
            placa("abc-jardim-claro", "Jardim claro", "Papel recortado", "v3",
                  "Fundo claro com a trança dourada em volta da foto e a faixa roxa do nome."),
        ],
    },
    {
        "id": "modelos-3d", "nome": "Modelos 3D", "formato": "4 cores · 3MF por cor e STL",
        "descricao": "Cachorro caramelo esculpido por código para a impressora 3D: cada arquivo colorido abre com uma parte por cor, "
                     "pronta para o ACE Pro.",
        "itens": [
            modelo("cachorro-deitado", "Cachorro caramelo deitado", "cachorro-caramelo", "vistas.png",
                   "Deitado, cabeça virada para quem olha, em marrom, branco e preto."),
            modelo("cachorro-cabecao", "Boneco cabeção", "cachorro-boneco", "boneco-vistas.png",
                   "Versão boneco sentada numa base redonda, chanfrada para imprimir sem suporte."),
        ],
    },
]


def jpg(origem, destino, largura=None, recorte=None, qualidade=90):
    im = Image.open(origem).convert("RGB")
    if recorte:
        im = im.crop(recorte)
    if largura and im.width > largura:
        im = im.resize((largura, round(im.height * largura / im.width)), Image.LANCZOS)
    im.save(destino, quality=qualidade, optimize=True, progressive=True)
    return im.size


def capa(origem, destino, esquerda=False):
    im = Image.open(origem).convert("RGB")
    if esquerda:  # apresentação dos modelos: a imagem principal fica na parte esquerda (4:3)
        im = im.crop((0, 0, round(im.height * 4 / 3), im.height))
    alvo = (960, 720)
    proporcao = max(alvo[0] / im.width, alvo[1] / im.height)
    im = im.resize((round(im.width * proporcao), round(im.height * proporcao)), Image.LANCZOS)
    x, y = (im.width - alvo[0]) // 2, (im.height - alvo[1]) // 2
    im.crop((x, y, x + alvo[0], y + alvo[1])).save(destino, "WEBP", quality=82, method=6)


def main():
    shutil.rmtree(DIST, ignore_errors=True)
    (DIST / "img").mkdir(parents=True, exist_ok=True)
    (DIST / "arquivos").mkdir(parents=True, exist_ok=True)
    arquivos, faltando = [], []
    from datetime import datetime, timedelta, timezone
    hoje = datetime.now(timezone(timedelta(hours=-3))).strftime("%d/%m/%Y")
    dados = {"projetos": [], "atualizado": f"Atualizada em {hoje}"}
    for p in PROJETOS:
        proj = {k: p[k] for k in ("id", "nome", "formato", "descricao")} | {"itens": []}
        for it in p["itens"]:
            fontes = [f for f, _ in it["imagens"]] + [f for f, _ in it["zip"]]
            ausentes = [str(f.relative_to(RAIZ)) for f in fontes if not f.exists()]
            if ausentes:
                faltando.append((it["id"], ausentes))
                continue
            imgs = []
            for n, (f, legenda) in enumerate(it["imagens"], 1):
                nome = f"img/{it['id']}-{n}.jpg"
                w, h = jpg(f, DIST / nome)
                imgs.append({"src": nome, "legenda": legenda, "w": w, "h": h})
                arquivos.append(nome)
            nome_capa = f"img/{it['id']}-capa.webp"
            capa(it["imagens"][0][0], DIST / nome_capa, it.get("capa_esquerda", False))
            arquivos.append(nome_capa)
            # O publicador não serve .zip/.3mf/.stl: a página monta o .zip na hora (JSZip) a partir das imagens
            # publicadas; o que não é imagem vai num .zip codificado em base64 (.txt), que a página decodifica.
            if all(f.suffix == ".png" for f, _ in it["zip"]):
                partes, total = [], 0
                for (f, nome_no_zip) in it["zip"]:
                    if nome_no_zip.endswith(".jpg"):
                        n = 1 + [g for g, _ in it["imagens"]].index(f)
                        src = f"img/{it['id']}-{n}.jpg"
                    else:
                        src = f"arquivos/{it['id']}-{nome_no_zip}"
                        Image.open(f).save(DIST / src, optimize=True)
                        arquivos.append(src)
                    partes.append({"src": src, "nome": nome_no_zip})
                    total += (DIST / src).stat().st_size
                baixar = {"tipo": "montar", "arquivos": partes, "bytes": total}
            else:
                tmp = DIST / "tmp.zip"
                with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
                    for f, nome_no_zip in it["zip"]:
                        z.write(f, nome_no_zip)
                src = f"arquivos/{it['id']}.zip.b64.txt"
                (DIST / src).write_bytes(base64.b64encode(tmp.read_bytes()))
                baixar = {"tipo": "b64", "src": src, "bytes": tmp.stat().st_size}
                tmp.unlink()
                arquivos.append(src)
            proj["itens"].append({
                "id": it["id"], "nome": it["nome"], "grupo": it["grupo"], "resumo": it["resumo"], "conteudo": it["conteudo"],
                "capa": nome_capa, "imagens": imgs, "baixar": baixar,
            })
        if proj["itens"]:
            dados["projetos"].append(proj)
    html = (AQUI / "modelo.html").read_text(encoding="utf-8")
    js = json.dumps(dados, ensure_ascii=False).replace("<", "\\u003c")
    (DIST / "index.html").write_text(html.replace("/*DADOS*/{}", js), encoding="utf-8")
    total = sum((DIST / a).stat().st_size for a in arquivos)
    print(f"{sum(len(p['itens']) for p in dados['projetos'])} peças, {len(arquivos)} arquivos, {total / 1e6:.1f} MB")
    for id_, aus in faltando:
        print(f"  sem {id_}: falta {', '.join(aus)}")
    (DIST / "files.json").write_text(json.dumps(arquivos, indent=0), encoding="utf-8")


if __name__ == "__main__":
    main()
