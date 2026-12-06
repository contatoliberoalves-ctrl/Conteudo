"""Extrai o conteúdo (questões, leituras, dicas, ranking) do index.html da plataforma antiga.

Uso: python3 -I extrair_dados.py caminho/para/codigo/index.html
Gera data.json ao lado deste script (fora do git: conteúdo pago do desafio).
"""
import json, sys, pathlib

src = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
ini = src.index("window.ETICA_DATA = ") + len("window.ETICA_DATA = ")
fim = src.index("</script>", ini)
dados = json.loads(src[ini:fim].strip().rstrip(";"))
saida = pathlib.Path(__file__).with_name("data.json")
saida.write_text(json.dumps(dados, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok:", saida, saida.stat().st_size, "bytes")
