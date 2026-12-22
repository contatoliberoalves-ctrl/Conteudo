#!/usr/bin/env python3
"""Monta plataformas/eduarda/index.html a partir de src/ (CSS e JS inline, dados em JSON)."""
import json, pathlib, re
R = pathlib.Path(__file__).parent; S = R / 'src'
def js(n):
    t = (S / n).read_text()
    return re.sub(r"^if \(typeof module.*$", '', t, flags=re.M)
def dado(nome, arq):
    return f"const {nome} = " + json.dumps(json.loads((S / arq).read_text()), ensure_ascii=False).replace('<', '\\u003c') + ';'
desc = ("Site da Eduarda Caraciolo, advogada e professora de Direito Civil para a OAB, em rosa chiclete, vinho-amora e creme com papel quadriculado, "
        "títulos em Inter Tight, asterisco, selo-estrela e molduras de seleção. Páginas da 1ª e 2ª fase, repescagem, estatísticas da OAB, artigos em galeria, "
        "materiais gratuitos em PDF, o que eu indico, depoimentos, perguntas de boas-vindas, área de membros com área do aluno gamificada (missão do dia, relâmpago de mito ou verdade, qual é a peça, trilha do Código, caderno de erros, combo, selos), "
        "gráficos e selos, e painel administrador com alunos, filtros, exportação, conteúdo e agenda.")
html = f"""<title>Eduarda Caraciolo</title>
<meta name="claude:search" content="{desc}">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,500&family=Space+Mono:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;1,400;1,500&family=Gilda+Display&display=swap" rel="stylesheet">
<style>
{(S/'base.css').read_text()}
{(S/'novo.css').read_text()}
{(S/'id.css').read_text()}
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
{dado('JOGOS', 'jogos.json')}
{js('base.js')}
{js('memdb.js')}
{js('nav.js')}
{js('paginas.js')}
{js('jogos.js')}
{js('aluno.js')}
{js('admin.js')}
{js('main.js')}
}}
</script>
"""
(R / 'index.html').write_text(html)
print('index.html', len(html) // 1024, 'KB')
# versão só da área de membros (aluno + painel), para abrir fora do Claude
m = html.replace('<title>Eduarda Caraciolo</title>', '<title>Área de membros · Eduarda Caraciolo</title>').replace('<script>\n{', '<script>\nconst MODO_MEMBROS = true;\n{', 1)
(R / 'membros.html').write_text(m)
print('membros.html', len(m) // 1024, 'KB')
