"""Slides de aula do VDE Concursos em PPTX editável (e PNG), em três estilos: diretriz, parecer e impacto.
Uso: python3 gerar.py <pasta-do-molde> [id]   (cada molde chama pelo seu gerar.sh)
O estilo vem de "estilo" no molde.json. Medidas em px de 1920×1080; o texto encolhe ou cresce até preencher bem a página."""
import json, os, re, subprocess, sys, glob, shutil
from functools import lru_cache
from PIL import Image, ImageFont
from pptx import Presentation
from pptx.util import Emu, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE, MSO_CONNECTOR
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.oxml.ns import qn
from lxml import etree
AQUI = os.path.dirname(os.path.abspath(__file__)); W, H = 1920, 1080; px = lambda v: Emu(int(round(v * 6350)))
ROXO, NOITE, LILAS, CLARO, TINTA, CINZA, LINHA, AMA, BRANCO = '52008F', '2B0050', 'B9A7FF', 'F3EFFC', '1F1430', '655A75', 'CFC4E2', 'FFCC00', 'FFFFFF'
FONTES = {'Figtree': 'Figtree', 'Source Serif 4': 'SourceSerif4', 'Source Sans 3': 'SourceSans3', 'Archivo': 'Archivo', 'Archivo Black': 'ArchivoBlack'}

@lru_cache(None)
def fonte(nome, neg, tam): return ImageFont.truetype(f'{AQUI}/fontes/{FONTES[nome]}-{700 if neg and nome != "Archivo Black" else 400}.ttf', max(8, round(tam)))
def trechos(t, neg=False):
    return [(x, neg or i % 2 == 1) for i, x in enumerate(str(t).split('**')) if x]
def linhas(t, w, tam, f, neg=False):
    n = 1; x = 0; esp = fonte(f, neg, tam).getlength(' ')
    for tr, b in trechos(t, neg):
        ft = fonte(f, b, tam)
        for m in re.finditer(r'\s*\S+', tr):
            p = m[0].strip(); lp = ft.getlength(p) * 1.015; e = esp if m[0][0].isspace() and x else 0
            if x and x + e + lp > w: n += 1; x = lp
            else: x += e + lp
    return n

def maior(t, tam, f, neg=False):
    """Largura da maior palavra, para nenhuma ser partida no meio."""
    return max(fonte(f, neg, tam).getlength(p) for p in str(t).replace('**', '').split()) * 1.06 + 6

class Tela:
    """Desenha no slide; com medir=True só calcula alturas."""
    def __init__(s, slide): s.sl = slide; s.medir = False
    def ret(s, x, y, w, h, cor=None, borda=None, esp=2, forma=MSO_SHAPE.RECTANGLE):
        if s.medir: return
        r = s.sl.shapes.add_shape(forma, px(x), px(y), px(w), px(h)); r._element.remove(r._element.find(qn('p:style')))
        if cor: r.fill.solid(); r.fill.fore_color.rgb = RGBColor.from_string(cor)
        else: r.fill.background()
        if borda: r.line.color.rgb = RGBColor.from_string(borda); r.line.width = Pt(esp / 2)
        else: r.line.fill.background()
        return r
    def reta(s, x1, y1, x2, y2, cor=LINHA, esp=2, seta=False):
        if s.medir: return
        c = s.sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, px(x1), px(y1), px(x2), px(y2)); c._element.remove(c._element.find(qn('p:style'))); c.line.color.rgb = RGBColor.from_string(cor); c.line.width = Pt(esp / 2)
        if seta: etree.SubElement(c.line._get_or_add_ln(), qn('a:tailEnd'), type='triangle')
    def img(s, nome, x, y, w=None, h=None):
        if not s.medir: s.sl.shapes.add_picture(f'{AQUI}/assets/{nome}.png', px(x), px(y), px(w) if w else None, px(h) if h else None)
    def txt(s, t, x, y, w, tam, f, cor=TINTA, neg=False, al='e', lh=1.28, realce=None, h=None):
        """Texto quebrado na largura w; devolve a altura. Com h, centraliza na vertical dessa altura."""
        alt = linhas(t, w, tam, f, neg) * tam * lh
        if s.medir: return alt
        b = s.sl.shapes.add_textbox(px(x), px(y), px(w + 14), px(h or alt)); tf = b.text_frame; tf.word_wrap = True
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0; tf.vertical_anchor = MSO_ANCHOR.MIDDLE if h else MSO_ANCHOR.TOP
        s.par(tf.paragraphs[0], t, tam, f, cor, neg, al, lh, realce); return alt
    def par(s, p, t, tam, f, cor, neg=False, al='e', lh=1.28, realce=None):
        p.alignment = {'e': PP_ALIGN.LEFT, 'c': PP_ALIGN.CENTER, 'd': PP_ALIGN.RIGHT}[al]; p.line_spacing = Pt(round(tam * lh / 2, 1))
        for tr, b in trechos(t, neg):
            r = p.add_run(); r.text = tr; r.font.size = Pt(round(tam / 2, 1)); r.font.name = f; r.font.bold = b and f != 'Archivo Black'
            r.font.color.rgb = RGBColor.from_string(realce if realce and b and not neg else cor)

class Estilo:
    corpo = 'Figtree'; tit = 'Figtree'; base = 40; ent = 34; negtit = True
    def __init__(s, aula): s.aula = aula
    def mede(s, t, blocos, w, k):
        t.medir = True; a = [getattr(s, 'b_' + b['tipo'])(t, b, 0, 0, w, k) for b in blocos]; t.medir = False; return a
    def compor(s, t, blocos, x, y, w, h):
        for k in [1.2 - i * .04 for i in range(17)]:
            hs = s.mede(t, blocos, w, k); gap = s.ent * max(k, .8); tot = sum(hs) + gap * (len(hs) - 1)
            if tot <= h: break
        else: print('  AVISO: não coube:', s.atual)
        gap += min((h - tot) / max(len(hs), 1), 34) if len(hs) > 1 else 0
        for b, a in zip(blocos, hs): getattr(s, 'b_' + b['tipo'])(t, b, x, y, w, k); y += a + gap
    # tabela nativa do PowerPoint, comum aos estilos; cada um passa as cores
    def tabela(s, t, b, x, y, w, k, cab, cabtxt, col1, fcab, pad=18, topo=None, regra=LINHA, tcol1=ROXO):
        T = s.base * .84 * k; L = [b['colunas']] + b['linhas']; n = len(L[0]); pr = b.get('larguras') or ([1] + [1.45] * (n - 1)); ws = [w * p / sum(pr) for p in pr]
        mins = [max(maior(l[j], T, fcab if i == 0 else s.corpo, i == 0 or j == 0) for i, l in enumerate(L)) + 2 * pad + 6 for j in range(n)]
        falta = sum(max(0, m - v) for m, v in zip(mins, ws)); sobra = sum(max(0, v - m) for m, v in zip(mins, ws))
        if falta and sobra >= falta: ws = [m if v < m else v - (v - m) * falta / sobra for m, v in zip(mins, ws)]
        hs = [max(linhas(c, ws[j] - 2 * pad - 6, T, fcab if i == 0 else s.corpo, i == 0 or j == 0) for j, c in enumerate(l)) * T * 1.24 + 2 * pad * k for i, l in enumerate(L)]
        if t.medir: return sum(hs)
        g = t.sl.shapes.add_table(len(L), n, px(x), px(y), px(w), px(sum(hs))); tb = g.table; tp = tb._tbl.tblPr
        for a in ('firstRow', 'bandRow'): tp.set(a, '0')
        for e in tp.findall(qn('a:tableStyleId')): e.text = '{2D5ABB26-0587-4C30-8999-92F81FD0307C}'
        for j in range(n): tb.columns[j].width = px(ws[j])
        for i, l in enumerate(L):
            tb.rows[i].height = px(hs[i])
            for j, c in enumerate(l):
                ce = tb.cell(i, j); ce.margin_left = px(pad if cab or col1 or j else 0); ce.margin_right = px(pad); ce.margin_top = ce.margin_bottom = px(pad * k * .5); ce.vertical_anchor = MSO_ANCHOR.MIDDLE
                t.par(ce.text_frame.paragraphs[0], c, T, fcab if i == 0 else s.corpo, cabtxt if i == 0 else (tcol1 if j == 0 else TINTA), i == 0 or j == 0, lh=1.24)
                cor = cab if i == 0 else col1 if j == 0 else None
                pr_ = ce._tc.get_or_add_tcPr()
                for lado in ('L', 'R', 'T', 'B'):
                    ln = etree.SubElement(pr_, qn('a:ln' + lado)); esp, cr = (0, None)
                    if lado == 'B': esp, cr = (3, topo) if i == 0 and topo else (1, regra)
                    ln.set('w', str(int(esp * 12700)))
                    if cr: etree.SubElement(etree.SubElement(ln, qn('a:solidFill')), qn('a:srgbClr'), val=cr)
                    else: etree.SubElement(ln, qn('a:noFill'))
                if cor: etree.SubElement(etree.SubElement(pr_, qn('a:solidFill')), qn('a:srgbClr'), val=cor)
                else: etree.SubElement(pr_, qn('a:noFill'))
        return sum(hs)
    def grade(s, itens, w, T, folga):
        n = len(itens); m = max(maior(i, T, s.tit, True) for i in itens) + folga
        return next((c for c in {1: [1], 2: [2], 3: [3], 4: [4, 2], 5: [5, 3], 6: [3, 2]}.get(n, [4, 3, 2]) if w / c >= m), 2 if n > 1 else 1)
    def arvore(s, t, b, x, y, w, k, caixa):
        """Raiz e ramos com texto; caixa(texto, x, y, w, h, raiz) desenha cada nó."""
        n = len(b['itens']); g = 28; cw = (w - g * (n - 1)) / n; T = s.base * .84 * k; ha = 84 * k; hp = max(linhas(i['x'], cw - 8, T, s.corpo) for i in b['itens']) * T * 1.28; tot = ha + 64 * k + ha + 20 * k + hp
        if t.medir: return tot
        rw = min(w * .5, 620); y1 = y + ha; ym = y1 + 32 * k; y2 = y1 + 64 * k; cx = x + w / 2; t.reta(cx, y1, cx, ym, ROXO, 3); t.reta(x + cw / 2, ym, x + w - cw / 2, ym, ROXO, 3); caixa(b['raiz'], cx - rw / 2, y, rw, ha, True)
        for i, it in enumerate(b['itens']): cx = x + i * (cw + g); t.reta(cx + cw / 2, ym, cx + cw / 2, y2, ROXO, 3); caixa(it['t'], cx, y2, cw, ha, False); t.txt(it['x'], cx, y2 + ha + 20 * k, cw, T, s.corpo, realce=ROXO)
        return tot
    def marca(s, t, x, y, h, letra='branco', simb='lilas'):
        t.img('simbolo-' + simb, x, y, h=h); t.img('letreiro-' + letra, x + h * .98, y, h=h * .92); t.txt('Concursos', x + h * .98, y + h * 1.06, 500, h * .3, s.corpo, BRANCO if letra == 'branco' else ROXO, True)

class Diretriz(Estilo):
    """Título fixo numa coluna à esquerda, conteúdo à direita. Suíço, sem caixas arredondadas."""
    corpo = tit = 'Figtree'
    def pagina(s, t, d, n):
        t.ret(0, 0, 14, H, ROXO); t.txt(d.get('parte', ''), 84, 78, 440, 26, s.corpo, CINZA, True)
        for T in (68, 62, 56, 50, 44):
            if max(linhas(p, 440, T, s.tit, True) for p in d['titulo'].split()) == 1 and linhas(d['titulo'], 440, T, s.tit, True) <= 6: break
        t.txt(d['titulo'], 84, 134, 440, T, s.tit, ROXO, True, lh=1.08)
        t.img('simbolo-roxo', 84, 950, h=62); t.txt(str(n), 164, 950, 200, 28, s.corpo, CINZA, True, h=62)
        t.reta(580, 84, 580, 1010, LINHA); s.compor(t, d['blocos'], 640, 84, 1190, 926)
    def capa(s, t, d):
        t.ret(0, 0, W, H, ROXO); t.img('simbolo-fundo', 1010, -120, w=1130); t.reta(84, 150, 84, 930, LILAS, 4)
        t.txt(d['titulo'], 150, 150, 1180, 124 if len(d['titulo']) < 34 else 98, s.tit, BRANCO, True, lh=1.04)
        t.txt(d.get('texto', ''), 150, 860, 900, 40, s.corpo, BRANCO, True, lh=1.7); s.marca(t, 1440, 800, 118)
    def secao(s, t, d):
        t.ret(0, 0, 14, H, ROXO); t.txt(d['numero'], 84, 84, 440, 300, s.tit, ROXO, True, lh=.9); t.reta(580, 84, 580, 1010, LINHA)
        a = t.txt(d['titulo'], 640, 96, 1190, 104, s.tit, TINTA, True, lh=1.05); t.txt(d.get('texto', ''), 640, 110 + a + 40, 1000, 44, s.corpo, CINZA); t.img('simbolo-roxo', 84, 950, h=62)
    def b_topicos(s, t, b, x, y, w, k):
        T = s.base * k; y0 = y
        for i, l in enumerate(b['itens']):
            if i: t.reta(x, y, x + w, y, LINHA); y += 24 * k
            y += t.txt(l, x, y, w, T, s.corpo, realce=ROXO) + 24 * k
        return y - y0 - 24 * k
    def b_caixa(s, t, b, x, y, w, k):
        T = s.base * k; p = 32 * k; lw = 250; forte = b.get('forte'); a = max(linhas(b['texto'], w - lw - 2 * p, T, s.corpo) * T * 1.28, linhas(b['rotulo'], lw - 40, T * .78, s.corpo, True) * T * .78 * 1.28) + 2 * p
        t.ret(x, y, w, a, ROXO if forte else CLARO); t.txt(b['rotulo'], x + p, y + p + T * .1, lw - 40, T * .78, s.corpo, AMA if forte else ROXO, True); t.txt(b['texto'], x + lw + p, y + p, w - lw - 2 * p, T, s.corpo, BRANCO if forte else TINTA, realce=BRANCO if forte else ROXO); return a
    def b_cards(s, t, b, x, y, w, k):
        T = s.base * k; c = 2 if len(b['itens']) != 3 else 3; g = 40; cw = (w - g * (c - 1)) / c; L = [b['itens'][i:i + c] for i in range(0, len(b['itens']), c)]; y0 = y
        for l in L:
            h = max(linhas(i, cw, T, s.corpo, True) for i in l) * T * 1.28 + 36 * k
            for j, i in enumerate(l): t.reta(x + j * (cw + g), y, x + j * (cw + g) + cw, y, ROXO, 5); t.txt(i, x + j * (cw + g), y + 16 * k, cw, T, s.corpo, TINTA, True)
            y += h + 14 * k
        return y - y0 - 14 * k
    def b_comparar(s, t, b, x, y, w, k):
        T = s.base * k; cw = (w - 80) / 2; hs = []
        for j, l in enumerate(b['lados']):
            X = x + j * (cw + 80); Y = y; Y += t.txt(l['titulo'], X, Y, cw, T * 1.25, s.tit, ROXO if j else CINZA, True) + 14 * k; t.reta(X, Y, X + cw, Y, ROXO if j else CINZA, 5); Y += 24 * k
            for i in l['itens']: Y += t.txt(i, X, Y, cw, T, s.corpo, realce=ROXO) + 20 * k
            hs.append(Y - y - 20 * k)
        return max(hs)
    def b_fluxo(s, t, b, x, y, w, k):
        T = s.base * .9 * k; n = len(b['itens']); g = 36; cw = (w - g * (n - 1)) / n; R = 64 * k; hs = []
        t.reta(x + R / 2, y + R / 2, x + (n - 1) * (cw + g) + R / 2, y + R / 2, ROXO, 4)
        for j, i in enumerate(b['itens']):
            X = x + j * (cw + g); t.ret(X, y, R, R, ROXO, forma=MSO_SHAPE.OVAL); t.txt(str(j + 1), X - 7, y, R, T * .85, s.tit, BRANCO, True, 'c', h=R); Y = y + R + 20 * k
            Y += t.txt(i['t'], X, Y, cw, T * 1.12, s.tit, ROXO, True) + 6 * k; Y += t.txt(i['x'], X, Y, cw, T, s.corpo); hs.append(Y - y)
        return max(hs)
    def b_tabela(s, t, b, x, y, w, k): return s.tabela(t, b, x, y, w, k, ROXO, BRANCO, None, s.tit)
    def b_arvore(s, t, b, x, y, w, k):
        def cx(tx, X, Y, L, A, raiz): t.ret(X, Y, L, A, ROXO if raiz else BRANCO, ROXO, 4); t.txt(tx, X + 5, Y, L - 24, s.base * .88 * k, s.tit, BRANCO if raiz else ROXO, True, 'c', h=A)
        return s.arvore(t, b, x, y, w, k, cx)

class Parecer(Estilo):
    """Editorial e jurídico: título em serifa no topo, fios finos, muito respiro."""
    corpo = 'Source Sans 3'; tit = 'Source Serif 4'; base = 43
    def pagina(s, t, d, n):
        T = 76 if linhas(d['titulo'], 1560, 76, s.tit, True) == 1 else 62; t.txt(d['titulo'], 110, 70, 1560, T, s.tit, ROXO, True, h=100, lh=1.1); t.img('simbolo-roxo', 1732, 76, h=86); t.reta(110, 196, 1810, 196, ROXO, 5)
        t.txt(d.get('parte', ''), 110, 1006, 1200, 26, s.corpo, CINZA); t.txt(str(n), 1596, 1006, 200, 26, s.corpo, CINZA, True, 'd'); s.compor(t, d['blocos'], 110, 246, 1700, 726)
    def capa(s, t, d):
        t.ret(0, 0, W, H, NOITE); t.ret(0, 0, 640, H, ROXO); t.img('simbolo-lilas', 150, 330, w=340)
        T = 112 if len(d['titulo']) < 34 else 90; a = linhas(d['titulo'], 1040, T, s.tit, True) * T * 1.1; y = 470 - a / 2; t.txt(d['titulo'], 760, y, 1040, T, s.tit, BRANCO, True, lh=1.1); t.reta(760, y + a + 50, 1800, y + a + 50, LILAS, 3)
        t.txt(d.get('texto', ''), 760, y + a + 80, 1000, 42, s.corpo, BRANCO); t.img('letreiro-branco', 760, 890, h=100); t.txt('Concursos', 946, 906, 400, 40, s.corpo, LILAS, True, h=96)
    def secao(s, t, d):
        t.reta(110, 196, 1810, 196, ROXO, 5); t.txt(f"Parte {d['numero']}", 110, 100, 900, 44, s.corpo, CINZA, True, h=80); t.img('simbolo-roxo', 1732, 76, h=86)
        a = linhas(d['titulo'], 1600, 140, s.tit, True) * 140 * 1.1; t.txt(d['titulo'], 110, 400, 1600, 140, s.tit, ROXO, True, lh=1.1); t.txt(d.get('texto', ''), 110, 400 + a + 40, 1300, 48, s.corpo, TINTA)
    def b_topicos(s, t, b, x, y, w, k):
        T = s.base * k; y0 = y
        for l in b['itens']: t.ret(x, y + T * .52, 16 * k, 16 * k, ROXO); y += t.txt(l, x + 48, y, w - 48, T, s.corpo, realce=ROXO) + 22 * k
        return y - y0 - 22 * k
    def b_caixa(s, t, b, x, y, w, k):
        T = s.base * k; p = 26 * k; t.reta(x, y, x + w, y, ROXO if b.get('forte') else LINHA, 4 if b.get('forte') else 2); y0 = y; y += p; y += t.txt(b['rotulo'], x, y, w, T * .84, s.corpo, ROXO, True) + 6 * k
        y += t.txt(b['texto'], x, y, w, T * 1.08, s.tit, TINTA, realce=ROXO, lh=1.3) + p; t.reta(x, y, x + w, y, ROXO if b.get('forte') else LINHA, 4 if b.get('forte') else 2); return y - y0
    def b_cards(s, t, b, x, y, w, k):
        T = s.base * k; c = s.grade(b['itens'], w, T, 56); cw = w / c; y0 = y; L = [b['itens'][i:i + c] for i in range(0, len(b['itens']), c)]
        for l in L:
            h = max(linhas(i, cw - 56, T, s.tit, True) for i in l) * T * 1.25 + 12 * k
            for j, i in enumerate(l): t.reta(x + j * cw, y, x + j * cw, y + h, ROXO, 4); t.txt(i, x + j * cw + 26, y, cw - 56, T, s.tit, TINTA, True, lh=1.25, h=h)
            y += h + 28 * k
        return y - y0 - 28 * k
    def b_comparar(s, t, b, x, y, w, k):
        T = s.base * k; cw = (w - 120) / 2; hs = []
        for j, l in enumerate(b['lados']):
            X = x + j * (cw + 120); Y = y + t.txt(l['titulo'], X, y, cw, T * 1.45, s.tit, ROXO if j else CINZA, True) + 18 * k
            for i in l['itens']: Y += t.txt(i, X, Y, cw, T, s.corpo, realce=ROXO) + 16 * k
            hs.append(Y - y - 16 * k)
        t.reta(x + w / 2, y + 8, x + w / 2, y + max(hs), ROXO, 3); return max(hs)
    def b_fluxo(s, t, b, x, y, w, k):
        T = s.base * k; n = len(b['itens']); g = 50; cw = (w - g * (n - 1)) / n; hs = []
        for j, i in enumerate(b['itens']):
            X = x + j * (cw + g); N = T * 2.2; Y = y + t.txt(str(j + 1), X, y, 120, N, s.tit, ROXO, True, lh=1)
            if j < n - 1: t.reta(X + N * .8, y + N * .56, X + cw + g - 14, y + N * .56, LINHA, 4, True)
            Y += 8 * k; Y += t.txt(i['t'], X, Y, cw, T * 1.12, s.tit, TINTA, True) + 4 * k; Y += t.txt(i['x'], X, Y, cw, T * .92, s.corpo, CINZA); hs.append(Y - y)
        return max(hs)
    def b_tabela(s, t, b, x, y, w, k): return s.tabela(t, b, x, y, w, k, None, CINZA, None, s.corpo, 22, ROXO)
    def b_arvore(s, t, b, x, y, w, k):
        def cx(tx, X, Y, L, A, raiz):
            if raiz: t.ret(X, Y, L, A, ROXO)
            else: t.ret(X, Y, L, A, CLARO)
            t.txt(tx, X + 5, Y, L - 24, s.base * k, s.tit, BRANCO if raiz else ROXO, True, 'c', h=A)
        return s.arvore(t, b, x, y, w, k, cx)

class Impacto(Estilo):
    """Direto e forte: títulos pesados, blocos cheios de roxo e amarelo só para o alerta."""
    corpo = 'Archivo'; tit = 'Archivo Black'; base = 41; ent = 30
    def pagina(s, t, d, n):
        T = next((q for q in (78, 70, 62, 54) if linhas(d['titulo'], 1570, q, s.tit) == 1), 54); t.txt(d['titulo'], 80, 56, 1570, T, s.tit, ROXO, h=130, lh=1.05); t.ret(1720, 0, 120, 160, ROXO); t.img('simbolo-lilas', 1746, 66, w=68)
        t.txt(d.get('parte', ''), 80, 1012, 1200, 25, s.corpo, CINZA, True); t.txt(str(n), 1626, 1012, 200, 25, s.corpo, ROXO, True, 'd'); s.compor(t, d['blocos'], 80, 216, 1760, 766)
    def capa(s, t, d):
        t.ret(0, 0, W, H, ROXO); t.img('simbolo-fundo2', 1080, 130, w=980); T = 128 if len(d['titulo']) < 34 else 100; a = linhas(d['titulo'], 1450, T, s.tit) * T * 1.02; t.txt(d['titulo'], 80, 800 - a, 1450, T, s.tit, BRANCO, lh=1.02)
        t.ret(0, 880, W, 200, AMA); t.txt(d.get('texto', ''), 80, 880, 1100, 52, s.tit, NOITE, h=200); t.img('letreiro-roxo', 1420, 924, h=108); t.txt('Concursos', 1620, 942, 260, 40, s.corpo, ROXO, True, h=104); t.img('simbolo-lilas', 80, 80, h=150)
    def secao(s, t, d):
        t.ret(80, 216, 420, 640, ROXO); t.txt(d['numero'], 80, 216, 406, 330, s.tit, BRANCO, al='c', h=640, lh=1); T = 120 if max(linhas(p, 1240, 120, s.tit) for p in d['titulo'].split()) == 1 else 100
        a = linhas(d['titulo'], 1240, T, s.tit) * T * 1.04; t.txt(d['titulo'], 580, 216, 1240, T, s.tit, ROXO, lh=1.04); t.txt(d.get('texto', ''), 580, 216 + a + 36, 1200, 46, s.corpo, TINTA); t.ret(1720, 0, 120, 160, ROXO); t.img('simbolo-lilas', 1746, 66, w=68)
    def b_topicos(s, t, b, x, y, w, k):
        T = s.base * k; y0 = y
        for l in b['itens']: a = t.txt(l, x + 44, y, w - 44, T, s.corpo, realce=ROXO); t.ret(x, y + 5, 12, a - 8, ROXO); y += a + 26 * k
        return y - y0 - 26 * k
    def b_caixa(s, t, b, x, y, w, k):
        T = s.base * k; p = 34 * k; forte = b.get('forte'); a = 2 * p + T * 1.35 + 6 * k + linhas(b['texto'], w - 2 * p - 10, T, s.corpo) * T * 1.28; t.ret(x, y, w, a, ROXO if forte else CLARO)
        t.txt(b['rotulo'], x + p, y + p, w - 2 * p, T, s.tit, AMA if forte else ROXO, lh=1.35); t.txt(b['texto'], x + p, y + p + T * 1.35 + 6 * k, w - 2 * p - 10, T, s.corpo, BRANCO if forte else TINTA, realce=BRANCO if forte else ROXO); return a
    def b_cards(s, t, b, x, y, w, k):
        T = s.base * .9 * k; c = s.grade(b['itens'], w, T, 70); g = 18
        cw = (w - g * (c - 1)) / c; L = [b['itens'][i:i + c] for i in range(0, len(b['itens']), c)]; h = max(linhas(i, cw - 48, T, s.tit) for i in b['itens']) * T * 1.2 + 60 * k
        for r, l in enumerate(L):
            for j, i in enumerate(l): t.ret(x + j * (cw + g), y + r * (h + g), cw, h, ROXO); t.txt(i, x + j * (cw + g) + 24, y + r * (h + g), cw - 48, T, s.tit, BRANCO, lh=1.2, h=h)
        return len(L) * (h + g) - g
    def b_comparar(s, t, b, x, y, w, k):
        T = s.base * k; g = 24; cw = (w - g) / 2; p = 36 * k; hs = []
        def lado(j, l):
            X = x + j * (cw + g) + p; Y = y + p; f = BRANCO if j else TINTA; Y += t.txt(l['titulo'], X, Y, cw - 2 * p, T * 1.2, s.tit, BRANCO if j else ROXO) + 18 * k
            for i in l['itens']: Y += t.txt(i, X, Y, cw - 2 * p, T, s.corpo, f, realce=f) + 16 * k
            return Y - y - 16 * k + p
        m = t.medir; t.medir = True; a = max(lado(j, l) for j, l in enumerate(b['lados'])); t.medir = m
        t.ret(x, y, cw, a, CLARO); t.ret(x + cw + g, y, cw, a, ROXO)
        if not m: [lado(j, l) for j, l in enumerate(b['lados'])]
        return a
    def b_fluxo(s, t, b, x, y, w, k):
        T = s.base * k; n = len(b['itens']); cw = w / n; h = 120 * k; hs = []
        for j, i in enumerate(b['itens']):
            X = x + j * cw; r = t.ret(X, y, cw + (26 if j < n - 1 else 0), h, [ROXO, '6D1FAE', '8640C4', '9C5BD6'][j % 4], forma=MSO_SHAPE.PENTAGON if j == 0 else MSO_SHAPE.CHEVRON)
            if r: r.adjustments[0] = .3
            t.txt(i['t'], X + (30 if j == 0 else 62), y, cw - 80, T * 1.05, s.tit, BRANCO, h=h); hs.append(t.txt(i['x'], X + (0 if j == 0 else 30), y + h + 20 * k, cw - 60, T * .95, s.corpo))
        return h + 20 * k + max(hs)
    def b_tabela(s, t, b, x, y, w, k): return s.tabela(t, b, x, y, w, k, ROXO, BRANCO, CLARO, s.corpo, 24, regra=BRANCO)
    def b_arvore(s, t, b, x, y, w, k):
        def cx(tx, X, Y, L, A, raiz): t.ret(X, Y, L, A, ROXO if raiz else CLARO); t.txt(tx, X + 5, Y, L - 24, s.base * .92 * k, s.tit, BRANCO if raiz else ROXO, al='c', h=A)
        return s.arvore(t, b, x, y, w, k, cx)

def gera(pasta, filtro=None):
    est = {'diretriz': Diretriz, 'parecer': Parecer, 'impacto': Impacto}[json.load(open(f'{pasta}/molde.json'))['estilo']]
    dados = f'{pasta}/dados.json' if os.path.exists(f'{pasta}/dados.json') else f'{AQUI}/exemplo.json'
    for aula in json.load(open(dados)):
        if filtro and aula['id'] != filtro: continue
        pr = Presentation(); pr.slide_width, pr.slide_height = px(W), px(H); e = est(aula); print(est.__name__, aula['id'], len(aula['slides']), 'slides')
        for n, d in enumerate(aula['slides'], 1):
            sl = pr.slides.add_slide(pr.slide_layouts[6]); sl.background.fill.solid(); sl.background.fill.fore_color.rgb = RGBColor.from_string(BRANCO); t = Tela(sl); e.atual = f'slide {n}'
            tipo = d.get('tipo', 'pagina')
            if tipo == 'pagina': e.pagina(t, d, n)
            else: getattr(e, 'capa' if tipo == 'fim' else tipo)(t, d)
        out = f"{pasta}/saida/{aula['id']}"; shutil.rmtree(out, ignore_errors=True); os.makedirs(out); f = f"{out}/{aula['id']}.pptx"; pr.save(f)
        subprocess.run(['soffice', f'-env:UserInstallation=file:///tmp/lo-{est.__name__}', '--headless', '--convert-to', 'pdf', '--outdir', out, f], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        subprocess.run(['pdftoppm', '-png', '-scale-to-x', '1920', '-scale-to-y', '1080', f[:-4] + 'pdf', f'{out}/s'], check=True)
        for p in glob.glob(f'{out}/s-*.png'): os.replace(p, f"{out}/{int(re.search(r'-(\d+)\.png', p)[1])}.png")
if __name__ == '__main__': gera(os.path.abspath(sys.argv[1]), sys.argv[2] if len(sys.argv) > 2 else None)
