# Monta uma landing page a partir de paginas/<id>.json + temas.json + base.html.
# Saída: saida/<id>/index.html (+ assets/autor.webp se a página usar a foto do autor; a foto fica fora do git,
# em moldes/concurso-libero/kits/site/assets/autor.webp).
# Uso: python3 montar.py <id> [--checkout chave=URL ...] [--pixel ID]
# Texto: **negrito** vira <b>; [[palavra]] vira destaque (<em>, em degradê nos títulos); ==trecho== vira marca-texto.
import argparse, html, json, re, shutil
from pathlib import Path

AQUI = Path(__file__).resolve().parent
FOTO = AQUI.parent / 'concurso-libero' / 'kits' / 'site' / 'assets' / 'autor.webp'

ap = argparse.ArgumentParser()
ap.add_argument('id'); ap.add_argument('--checkout', action='append', default=[]); ap.add_argument('--pixel', default='')
a = ap.parse_args()
P = json.loads((AQUI / 'paginas' / f'{a.id}.json').read_text('utf8'))
T = json.loads((AQUI / 'temas.json').read_text('utf8'))[P['tema']]
for c in a.checkout:
    k, u = c.split('=', 1); next(o for o in P['ofertas']['lista'] if o['chave'] == k)['checkout'] = u

def t(s):  # texto com marcações -> HTML seguro
    s = html.escape(s or '', quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'\[\[(.+?)\]\]', r'<em>\1</em>', s)
    return re.sub(r'==(.+?)==', r'<mark>\1</mark>', s)
q = lambda s: html.escape(s or '', quote=True)
CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3L15 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
SETA = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
principal = P['ofertas'].get('principal') or P['ofertas']['lista'][0]['chave']
of0 = next(o for o in P['ofertas']['lista'] if o['chave'] == principal)
btn = lambda txt, chave=None, cls='btn': f'<a class="{cls}" data-checkout="{q(chave or principal)}" href="#oferta">{t(txt)} {SETA}</a>'
rv = lambda i=0: f' data-rv style="--i:{i}"'
cab = lambda d, centro=False: (f'<div class="cab{" centro" if centro else ""}"{rv()}>' + (f'<p class="rot">{t(d["rot"])}</p>' if d.get('rot') else '')
                               + f'<h2>{t(d["titulo"])}</h2>' + (f'<p class="lead"{" style=\"margin-inline:auto\"" if centro else ""}>{t(d["lead"])}</p>' if d.get('lead') else '') + '</div>')
S = []
m = P['marca']
S.append(f'<header class="topo"><div class="in"><a class="marca" href="#inicio"><i>{q(m["letra"])}</i><span><small>{t(m["sub"])}</small>{t(m["nome"])}</span></a>{btn(P["hero"].get("cta_topo", "Garantir acesso"))}</div></header>')

h = P['hero']
if h.get('imagens'):  # material de verdade: capa do pack na frente, páginas reais atrás (a última da lista fica na frente)
    capas = ''.join(f'<img class="capa pag c{i}" src="assets/{q(Path(x).stem)}.webp" alt="" width="1400" height="990"{" fetchpriority=\"high\"" if i == 2 else ""}>' for i, x in enumerate(h['imagens'][:3]))
else:
    capas = ''.join(f'<div class="capa c{i}"><small>{t(c["rot"])}</small><strong>{t(c["titulo"])}</strong><span><em style="font-style:normal">{t(c.get("rodape", ""))}</em><em style="font-style:normal">{t(c.get("num", ""))}</em></span></div>' for i, c in enumerate(h['capas'][:3]))
etq = f'<div class="etiqueta"><b data-n="{h["etiqueta"]["n"]}">{h["etiqueta"]["n"]}</b>{t(h["etiqueta"]["texto"])}</div>' if h.get('etiqueta') else ''
preco_mini = f'<p class="preco-mini">' + (f'de <s>R$ {t(of0["de"])}</s> por' if of0.get('de') else t(h.get('preco_rot', 'pagamento único'))) + f'<b>R$ {t(of0["preco"])}</b></p>'
S.append(f'''<section class="hero banda" id="inicio"><div class="in">
<div><span class="selo"{rv(0)}><b></b>{t(h["selo"])}</span><h1{rv(1)}>{t(h["titulo"])}</h1><p class="lead"{rv(2)}>{t(h["lead"])}</p>
<div class="acoes"{rv(3)}>{btn(h["cta"])}{preco_mini}</div>
<ul class="confia"{rv(4)}>{"".join(f"<li>{CHECK}{t(x)}</li>" for x in h.get("confia", []))}</ul>
{'<p class="conta" id="conta" hidden><b>–</b><span></span></p>' if P.get('prova') else ''}</div>
<div class="pilha{" fotos" if h.get("imagens") else ""}" aria-hidden="true">{capas}{etq}</div>
</div></section>''')

if P.get('faixa'):
    itens = ''.join(f'<span>{t(x)}</span>' for x in P['faixa'])
    S.append(f'<div class="faixa" aria-hidden="true"><div class="trilho" style="--dur:{max(24, len(P["faixa"]) * 4)}s">{itens}{itens}</div></div>')

if P.get('dor'):
    d = P['dor']
    S.append(f'<section class="banda"><div class="in">{cab(d, True)}<div class="dores">' + ''.join(
        f'<div class="dor"{rv(i)}><b>{i + 1}</b><h3>{t(x["t"])}</h3><p>{t(x["p"])}</p></div>' for i, x in enumerate(d['itens'])) +
        f'</div><p class="virada"{rv()}>{t(d["virada"])}</p></div></section>')

if P.get('conteudo'):
    d = P['conteudo']
    nums = ''.join(f'<div><b data-n="{x["n"]}">{x["n"]}</b><span>{t(x["t"])}</span></div>' if str(x['n']).isdigit() else f'<div><b>{t(str(x["n"]))}</b><span>{t(x["t"])}</span></div>' for x in d.get('numeros', []))
    S.append(f'<section class="banda branca" id="conteudo"><div class="in">{cab(d)}' + (f'<div class="numeros"{rv()}>{nums}</div>' if nums else '') +
             (f'<div class="itens">' + ''.join(f'<div class="item"{rv(i % 3)}><i>{q(x.get("i") or str(i + 1).zfill(2))}</i><div><h3>{t(x["t"])}</h3><p>{t(x["p"])}</p></div></div>' for i, x in enumerate(d.get('itens', []))) + '</div>' if d.get('itens') else '') +
             (f'<div class="chips"{rv()}>' + ''.join(f'<span>{t(x)}</span>' for x in d['chips']) + '</div>' if d.get('chips') else '') + '</div></section>')

if P.get('dentro'):
    d = P['dentro']; f = d.get('folha')
    if d.get('imagens'):
        figs = ''.join(f'<img class="s{i}" src="assets/{q(Path(x).stem)}.webp" alt="{q(d.get("alt", "Página do material"))}" loading="lazy" width="1600" height="1131">' for i, x in enumerate(d['imagens'][:3]))
        S.append(f'''<section class="banda escura"><div class="in">{cab(d)}<div class="dentro"><figure class="shots"{rv()}>{figs}</figure>
<ol class="partes">{"".join(f'<li{rv(i)}><div><h3>{t(x["t"])}</h3><p>{t(x["p"])}</p></div></li>' for i, x in enumerate(d["partes"]))}</ol></div></div></section>''')
    else:
        blocos = ''.join(f'<div class="bloco {q(b.get("tipo", ""))}"><b>{t(b["rot"])}</b><div>{t(b["texto"])}</div></div>' for b in f['blocos'])
        S.append(f'''<section class="banda escura"><div class="in">{cab(d)}<div class="dentro">
<div class="folha"{rv()}><div class="fh"><span>{t(f["cab"])}</span><span>{t(f.get("pag", ""))}</span></div><h4>{t(f["titulo"])}</h4>{blocos}</div>
<ol class="partes">{"".join(f'<li{rv(i)}><div><h3>{t(x["t"])}</h3><p>{t(x["p"])}</p></div></li>' for i, x in enumerate(d["partes"]))}</ol>
</div></div></section>''')

if P.get('passos'):
    d = P['passos']
    S.append(f'<section class="banda"><div class="in">{cab(d)}<div class="passos" style="--n:{min(4, len(d["itens"]))}">' + ''.join(
        f'<div class="passo"{rv(i)}><b>{str(i + 1).zfill(2)}</b><h3>{t(x["t"])}</h3><p>{t(x["p"])}</p></div>' for i, x in enumerate(d['itens'])) + '</div></div></section>')

if P.get('quem'):
    d = P['quem']
    lis = lambda xs: ''.join(f'<li>{t(x)}</li>' for x in xs)
    S.append(f'<section class="banda branca"><div class="in">{cab(d, True)}<div class="quem"><div class="sim"{rv(0)}><h3>{t(d.get("sim_t", "É para você se…"))}</h3><ul>{lis(d["sim"])}</ul></div>'
             f'<div class="nao"{rv(1)}><h3>{t(d.get("nao_t", "Não é para você se…"))}</h3><ul>{lis(d["nao"])}</ul></div></div></div></section>')

d = P['ofertas']; n = len(d['lista'])
cards = ''
for i, o in enumerate(d['lista']):
    cards += (f'<div class="oferta{" destaque" if o.get("destaque") else ""}"{rv(i)}>' + (f'<span class="tag">{t(o["tag"])}</span>' if o.get('tag') else '') +
              f'<h3>{t(o["nome"])}</h3><p class="sub">{t(o.get("sub", ""))}</p>' + (f'<p class="valor-de" style="margin:18px 0 0">de <s>R$ {t(o["de"])}</s> por</p>' if o.get('de') else '') +
              f'<p class="valor"{" style=\"margin-top:4px\"" if o.get("de") else ""}><small>R$</small>{t(o["preco"])}</p><p class="valor-de">{t(o.get("pagto", "pagamento único · acesso imediato"))}</p>'
              f'<ul>{"".join(f"<li>{t(x)}</li>" for x in o["itens"])}</ul>{btn(o.get("cta", "Quero agora"), o["chave"])}'
              f'<p class="seg">{CHECK}Compra segura pela Kiwify</p></div>')
g = P.get('garantia', {'titulo': '7 dias de garantia', 'texto': 'Se não for o que você esperava, peça o reembolso pela própria Kiwify em até 7 dias. Sem perguntas.'})
SELO = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 5" opacity=".6"/><circle cx="50" cy="50" r="36" fill="currentColor" opacity=".14"/><text x="50" y="52" text-anchor="middle" font-size="30" font-weight="900" fill="currentColor" font-family="sans-serif">7</text><text x="50" y="68" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="2" fill="currentColor" font-family="sans-serif">DIAS</text></svg>'
S.append(f'''<section class="banda escura" id="oferta"><div class="in">{cab(d, True)}<div class="ofertas" style="--n:{n};--larg:{560 if n == 1 else 400}px">{cards}</div>
<div class="garantia"{rv()}><span style="color:var(--acento-claro)">{SELO}</span><div><h3>{t(g["titulo"])}</h3><p>{t(g["texto"])}</p></div></div></div></section>''')

if P.get('autor'):
    d = P['autor']
    foto = '<img src="assets/autor.webp" alt="" loading="lazy">' if d.get('foto') and FOTO.exists() else f'<span>{q(d.get("iniciais", d["nome"][:1]))}</span>'
    S.append(f'<section class="banda"><div class="in"><div class="autor"><div class="foto"{rv()}>{foto}</div><div{rv(1)}><p class="rot">{t(d.get("rot", "Quem fez"))}</p><h2>{t(d["nome"])}</h2>' +
             ''.join(f'<p>{t(x)}</p>' for x in d['texto']) + '</div></div></div></section>')

if P.get('faq'):
    S.append(f'<section class="banda branca"><div class="in">{cab({"rot": "Dúvidas", "titulo": "Perguntas [[frequentes]]"}, True)}<div class="faq">' +
             ''.join(f'<details{rv()}><summary>{t(x["q"])}</summary><p>{t(x["a"])}</p></details>' for x in P['faq']) + '</div></div></section>')

d = P['final']
S.append(f'<section class="banda escura final"><div class="in"><h2{rv()}>{t(d["titulo"])}</h2><p class="lead" style="margin-inline:auto"{rv(1)}>{t(d["lead"])}</p><div class="acoes"{rv(2)}>{btn(d["cta"])}</div></div></section>')
S.append(f'<footer class="rodape"><div class="in">{t(P.get("rodape", ""))}</div></footer>')
S.append(f'<div class="fixa" id="fixa"><div class="in"><span><b>R$ {t(of0["preco"])}</b><span class="x"> · {t(P.get("fixa", of0["nome"]))}</span></span>{btn(P["hero"].get("cta_fixa", "Quero agora"))}</div></div>')

valor = lambda p: float(p.replace('.', '').replace(',', '.'))
cfg = {'pixel': a.pixel, 'nome': of0['nome'], 'valor': valor(of0['preco']), 'prova': P.get('prova', ''), 'principal': principal,
       'ofertas': {o['chave']: {'nome': o['nome'], 'valor': valor(o['preco']), 'checkout': o.get('checkout', '')} for o in d_ofertas} if (d_ofertas := P['ofertas']['lista']) else {}}
vars_ = '\n'.join(f'  --{k}:{v};' for k, v in T['vars'].items())
out = (AQUI / 'base.html').read_text('utf8')
for k, v in {'TITULO': q(P['titulo_pagina']), 'DESCRICAO': q(P['descricao']), 'COR_FUNDO': T['vars']['fundo'], 'FONTES': T['fontes'], 'VARS': vars_,
             'CORPO': '\n'.join(S), 'CLASSES': ' '.join(q(c) for c in P.get('estilo', [])), 'CFG': json.dumps(cfg, ensure_ascii=False).replace('<', '\\u003c')}.items():
    out = out.replace('{{' + k + '}}', v)
assert '{{' not in out
dest = AQUI / 'saida' / a.id
if dest.exists(): shutil.rmtree(dest)
dest.mkdir(parents=True)
(dest / 'index.html').write_text(out, 'utf8')
(dest / 'assets').mkdir()
if P.get('autor', {}).get('foto') and FOTO.exists(): shutil.copy(FOTO, dest / 'assets' / 'autor.webp')
for x in P.get('hero', {}).get('imagens', [])[:3] + P.get('dentro', {}).get('imagens', [])[:3]:  # páginas reais do material (caminho a partir da raiz do repositório)
    from PIL import Image
    im = Image.open(AQUI.parent.parent / x).convert('RGB'); im.thumbnail((1600, 1600)); im.save(dest / 'assets' / (Path(x).stem + '.webp'), quality=80)
if not any((dest / 'assets').iterdir()): (dest / 'assets').rmdir()
print('ok', dest / 'index.html', len(out) // 1024, 'kB', '· checkouts:', {k: bool(v['checkout']) for k, v in cfg['ofertas'].items()})
