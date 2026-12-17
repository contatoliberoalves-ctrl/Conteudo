#!/usr/bin/env python3
"""Monta plataformas/eduarda/index.html a partir de src/ (CSS e JS inline, dados em JSON)."""
import json, pathlib, re
R = pathlib.Path(__file__).parent; S = R / 'src'
def js(n):
    t = (S / n).read_text()
    return re.sub(r"^if \(typeof module.*$", '', t, flags=re.M)
def dado(nome, arq):
    return f"const {nome} = " + json.dumps(json.loads((S / arq).read_text()), ensure_ascii=False).replace('<', '\\u003c') + ';'
desc = ("Site da Eduarda Caraciolo, advogada e professora de Direito Civil para a OAB, em tons de rosa, rosa queimado, rosé e vinho, "
        "títulos em Sora e nome em Gilda Display. Páginas da 1ª e 2ª fase, repescagem, estatísticas da OAB, artigos em galeria, "
        "materiais gratuitos em PDF, o que eu indico, depoimentos, perguntas de boas-vindas, área do aluno gamificada com desafios, "
        "gráficos e selos, e painel administrador com alunos, filtros, exportação, conteúdo e agenda.")
html = f"""<title>Eduarda Caraciolo</title>
<meta name="claude:search" content="{desc}">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,400;1,500&family=Gilda+Display&family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
{(S/'base.css').read_text()}
{(S/'novo.css').read_text()}
</style>
<header class="top" id="topo"><div class="wrap"><a class="brand" href="#/" id="marca"></a><nav class="nav" id="nav"></nav></div></header>
<main id="app"></main>
<script>
{{
{js('simbolos.js')}
{dado('QUESTOES', 'questoes.json')}
{dado('ARTIGOS', 'artigos.json')}
{dado('FATOS', 'fatos.json')}
{dado('PDFS', 'pdfs.json')}
{js('base.js')}
{js('nav.js')}
{js('paginas.js')}
{js('aluno.js')}
{js('admin.js')}
{js('main.js')}
}}
</script>
"""
(R / 'index.html').write_text(html)
print('index.html', len(html) // 1024, 'KB')
