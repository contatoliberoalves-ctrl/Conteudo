#!/usr/bin/env python3
"""Gera site/index.html (versão para hospedar fora do Claude) a partir de financas/index.html.

A página original roda como Artifact do Claude; aqui ela ganha o esqueleto HTML completo, carrega
o cliente do Supabase, o config.js e o plataforma.js (que imitam o banco, os anexos e os
downloads do Claude) e um botão "Sair". Rode de novo sempre que financas/index.html mudar.
"""
import pathlib, re, sys

AQUI = pathlib.Path(__file__).resolve().parent
ORIGEM = AQUI.parent / 'index.html'
DESTINO = AQUI / 'site' / 'index.html'
SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'

s = ORIGEM.read_text(encoding='utf-8')


def troca(velho, novo, obrigatorio=True):
    global s
    n = s.count(velho)
    if obrigatorio and n != 1:
        sys.exit(f'montar.py: esperava 1 ocorrência de {velho[:60]!r}, achei {n}. Ajuste o script.')
    s = s.replace(velho, novo)


titulo = re.search(r'<title>.*?</title>', s).group(0)
troca(titulo + '\n', '')
troca('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
# anexos: o Claude serve em /_blob/<id>; aqui viram "#anexo:<id>", resolvidos pelo plataforma.js
troca("const blob=x=>'/_blob/'+encodeURIComponent(x.id);", "const blob=x=>'#anexo:'+encodeURIComponent(x.id);")
troca('Abra o painel pelo claude.ai, com a sua conta, para carregar e gravar os lançamentos.',
      'Confira a internet e recarregue a página. Se continuar, confira o config.js.')
# botão Sair embaixo da escolha de tema (menu lateral e menu "Mais" do celular)
m = re.search(r"const temas=fecha=>`(.*?)`;\n", s)
if not m:
    sys.exit('montar.py: não achei a função temas.')
troca(m.group(0), "const temas=fecha=>`" + m.group(1) + "<button class=\"btn sm\" data-sair=\"1\" style=\"margin-top:8px\">Sair</button>`;\n")
troca('<script>', f'<script src="{SUPABASE_JS}"></script>\n<script src="config.js"></script>\n<script src="plataforma.js"></script>\n<script>')

cabeca = f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#FFFFFF">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Finanças">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icone-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
{titulo}
<style>:root{{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}}body{{margin:0;font:14px system-ui,-apple-system,sans-serif}}img{{max-width:100%}}[hidden]{{display:none!important}}</style>
</head>
<body>
'''
registro = "<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>\n"
DESTINO.write_text(cabeca + s.strip() + '\n' + registro + '</body>\n</html>\n', encoding='utf-8')
print(f'gerado {DESTINO.relative_to(AQUI)} ({DESTINO.stat().st_size // 1024} KB)')
