"""Slides de aula do VDE Concursos em PPTX editável (e PNG), na identidade dos slides da casa, em três layouts: moldura, faixa e trilha.
Uso: python3 gerar.py <pasta-do-molde> [id] — o layout vem de "estilo" no molde.json. Medidas em px de 1920×1080; o texto muda de tamanho até caber."""
import glob, io, json, os, re, shutil, subprocess, sys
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
ROXO, LILAS, LAV, LAVC, TXT, CINZA, AMA, AMAC, AZUL, AZULC, BRANCO, NOITE = '5A009F', 'B7ADFD', 'D8D3FA', 'F3F1FE', '3F3F46', '6B6680', 'FFCC00', 'FFF6D1', '7CCBFA', 'E6F5FE', 'FFFFFF', '2E0057'
VERDE, VERM = '1E8E5A', 'C9354A'
DEG = [(0, '5A009F'), (45, '6412A9'), (100, '936CDA')]
# Cada tipo de caixa tem sempre a mesma cor e o mesmo ícone: (fundo, borda, fundo do ícone, cor do ícone, cor do rótulo, ícone)
CAIXAS = {'conceito': (LAVC, LAV, ROXO, BRANCO, ROXO, 'lightbulb'), 'exemplo': (AZULC, AZUL, AZUL, NOITE, NOITE, 'magnifying-glass'), 'atencao': (AMAC, AMA, AMA, NOITE, NOITE, 'warning'),
          'lei': (BRANCO, 'A79BD0', LAV, ROXO, ROXO, 'scales'), 'prova': ('deg', None, AMA, NOITE, AMA, 'target')}

@lru_cache(None)
def fonte(neg, tam): return ImageFont.truetype(f'{AQUI}/fontes/Inter-{700 if neg else 400}.ttf', max(8, round(tam)))
def trechos(t, neg=False): return [(x, neg or i % 2 == 1) for i, x in enumerate(str(t).split('**')) if x]
def linhas(t, w, tam, neg=False):
    n = 1; x = 0; esp = fonte(neg, tam).getlength(' ')
    for tr, b in trechos(t, neg):
        for m in re.finditer(r'\s*\S+', tr):
            lp = fonte(b, tam).getlength(m[0].strip()) * 1.01; e = esp if m[0][0].isspace() and x else 0
            if x and x + e + lp > w: n += 1; x = lp
            else: x += e + lp
    return n
def maior(t, tam, neg=False): return max(fonte(neg, tam).getlength(p) for p in str(t).replace('**', '').split()) * 1.05 + 4
@lru_cache(None)
def icone(nome, cor):
    a = Image.open(f'{AQUI}/icones/{nome}.png').getchannel('A'); i = Image.new('RGBA', a.size, tuple(int(cor[k:k + 2], 16) for k in (0, 2, 4)) + (0,)); i.putalpha(a); b = io.BytesIO(); i.save(b, 'PNG'); return b.getvalue()

class Tela:
    """Desenha no slide; com medir=True só calcula alturas."""
    def __init__(s, slide): s.sl = slide; s.medir = False
    def ret(s, x, y, w, h, cor=None, borda=None, esp=3, raio=0, forma=None):
        if s.medir: return
        r = s.sl.shapes.add_shape(forma or (MSO_SHAPE.ROUNDED_RECTANGLE if raio else MSO_SHAPE.RECTANGLE), px(x), px(y), px(w), px(h)); r._element.remove(r._element.find(qn('p:style')))
        if raio and not forma: r.adjustments[0] = min(.5, raio / min(w, h))
        if cor == 'deg':
            r.fill.background(); sp = r._element.spPr; g = etree.Element(qn('a:gradFill'), rotWithShape='1'); gs = etree.SubElement(g, qn('a:gsLst'))
            for p, c in DEG: etree.SubElement(etree.SubElement(gs, qn('a:gs'), pos=str(p * 1000)), qn('a:srgbClr'), val=c)
            etree.SubElement(g, qn('a:lin'), ang='1500000', scaled='0'); sp.replace(sp.find(qn('a:noFill')), g)
        elif cor: r.fill.solid(); r.fill.fore_color.rgb = RGBColor.from_string(cor)
        else: r.fill.background()
        if borda: r.line.color.rgb = RGBColor.from_string(borda); r.line.width = Pt(esp / 2)
        else: r.line.fill.background()
        return r
    def bola(s, x, y, d, cor, borda=None): return s.ret(x, y, d, d, cor, borda, forma=MSO_SHAPE.OVAL)
    def reta(s, x1, y1, x2, y2, cor, esp=3, seta=False):
        if s.medir: return
        c = s.sl.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, px(x1), px(y1), px(x2), px(y2)); c._element.remove(c._element.find(qn('p:style'))); c.line.color.rgb = RGBColor.from_string(cor); c.line.width = Pt(esp / 2)
        if seta: etree.SubElement(c.line._get_or_add_ln(), qn('a:tailEnd'), type='triangle')
    def img(s, nome, x, y, w=None, h=None):
        if not s.medir: s.sl.shapes.add_picture(f'{AQUI}/assets/{nome}.png', px(x), px(y), px(w) if w else None, px(h) if h else None)
    def ic(s, nome, x, y, d, cor):
        if not s.medir: s.sl.shapes.add_picture(io.BytesIO(icone(nome, cor)), px(x), px(y), px(d), px(d))
    def selo(s, nome, x, y, d, fundo, cor): s.bola(x, y, d, fundo); s.ic(nome, x + d * .22, y + d * .22, d * .56, cor)
    def txt(s, t, x, y, w, tam, cor=TXT, neg=False, al='e', lh=1.28, realce=None, h=None):
        """Texto quebrado na largura w; devolve a altura. Com h, centraliza na vertical dessa altura."""
        alt = linhas(t, w, tam, neg) * tam * lh
        if s.medir: return alt
        b = s.sl.shapes.add_textbox(px(x - (6 if al == 'c' else 0)), px(y), px(w + 12), px(h or alt)); tf = b.text_frame; tf.word_wrap = True
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0; tf.vertical_anchor = MSO_ANCHOR.MIDDLE if h else MSO_ANCHOR.TOP
        s.par(tf.paragraphs[0], t, tam, cor, neg, al, lh, realce); return alt
    def par(s, p, t, tam, cor, neg=False, al='e', lh=1.28, realce=None):
        p.alignment = {'e': PP_ALIGN.LEFT, 'c': PP_ALIGN.CENTER, 'd': PP_ALIGN.RIGHT}[al]; p.line_spacing = Pt(round(tam * lh / 2, 1))
        for tr, b in trechos(t, neg):
            r = p.add_run(); r.text = tr; r.font.size = Pt(round(tam / 2, 1)); r.font.name = 'Inter'; r.font.bold = b; r.font.color.rgb = RGBColor.from_string(realce if realce and b and not neg else cor)

class Base:
    base = 38; ent = 30; R = 22
    def __init__(s, aula): s.partes = aula.get('partes', [])
    def compor(s, t, blocos, x, y, w, h):
        def med(k):
            t.medir = True; a = [getattr(s, 'b_' + b['tipo'])(t, b, 0, 0, w, k) for b in blocos]; t.medir = False; return a
        for k in [1.24 - i * .03 for i in range(24)]:
            hs = med(k); gap = s.ent * max(k, .75); tot = sum(hs) + gap * (len(hs) - 1)
            if tot <= h: break
        else: print('  AVISO: não coube:', s.atual)
        if len(hs) > 1: extra = min((h - tot) / len(hs), 26); gap += extra; tot += extra * (len(hs) - 1)
        y += (h - tot) * .4
        for b, a in zip(blocos, hs): getattr(s, 'b_' + b['tipo'])(t, b, x, y, w, k); y += a + gap
    def marca(s, t, x, y, h):
        t.img('simbolo-lilas', x, y, h=h); lx = x + h * .98; lw = h * .92 * 900 / 542; t.img('letreiro-branco', lx, y + h * .02, h=h * .92)
        t.ret(lx + lw + 16, y + h * .42, h * 1.36, h * .3, LILAS, raio=99); t.txt('Concursos', lx + lw + 16, y + h * .42, h * 1.36, h * .19, NOITE, True, 'c', h=h * .3)
    # ---------- capas
    def capa(s, t, d):
        t.ret(0, 0, W, H, 'deg'); n = s.partes if d.get('tipo') == 'capa' else []; T = 116 if len(d['titulo']) < 34 else 92; tw = 1120
        a = linhas(d['titulo'], tw, T, True) * T * 1.06; y = (430 if n else 520) - a / 2 - 40; t.txt(d['titulo'], 90, y, tw, T, LILAS, True, lh=1.06); t.txt(d.get('texto', ''), 90, y + a + 34, 1000, 48, BRANCO, True); s.marca(t, 1300, 370 if n else 450, 132)
        if n: s.roteiro(t, n)
    def roteiro(s, t, n):
        t.txt('O que você vai ver nesta aula', 90, 770, 900, 32, BRANCO, True); g = 20; cw = (W - 180 - g * (len(n) - 1)) / len(n)
        for i, p in enumerate(n):
            x = 90 + i * (cw + g); t.ret(x, 836, cw, 150, BRANCO, raio=s.R); t.bola(x + 22, 881, 60, AMA); t.txt(str(i + 1), x + 22, 881, 60, 30, NOITE, True, 'c', h=60); t.txt(p, x + 100, 836, cw - 120, 29, ROXO, True, lh=1.2, h=150)
    def secao(s, t, d):
        n = int(d['numero']); s.fundo(t, n); x, y, w, h = s.area; cy = y + h * .42; t.ret(x, cy - 170, 300, 300, 'deg', raio=60); t.txt(str(n), x, cy - 170, 300, 190, BRANCO, True, 'c', h=300, lh=1)
        tw = w - 370; T = 92 if w > 1500 else 80; a = linhas(d['titulo'], tw, T, True) * T * 1.08; b = linhas(d.get('texto', ''), tw, 42) * 42 * 1.35; y0 = cy - 20 - (a + b + 24) / 2; t.txt(d['titulo'], x + 360, y0, tw, T, ROXO, True, lh=1.08); t.txt(d.get('texto', ''), x + 360, y0 + a + 24, tw, 42, TXT, lh=1.35)
    # ---------- blocos
    def b_topicos(s, t, b, x, y, w, k):
        T = s.base * k; y0 = y
        for l in b['itens']: t.bola(x, y + T * .1, T * 1.08, LAV); t.txt('➜', x, y + T * .1, T * 1.08, T * .62, ROXO, True, 'c', h=T * 1.08); y += t.txt(l, x + T * 1.6, y, w - T * 1.6, T, realce=ROXO) + 20 * k
        return y - y0 - 20 * k
    def b_caixa(s, t, b, x, y, w, k):
        f, bd, fi, ci, cr, ic = CAIXAS[b.get('cor', 'conceito')]; T = s.base * k; p = 28 * k; d = 84 * k; tw = w - d - 3 * p; T2 = T * .86; esc = f == 'deg'
        at = linhas(b['rotulo'], tw, T2, True) * T2 * 1.3 + 4 * k + linhas(b['texto'], tw, T) * T * 1.28; a = max(at, d) + 2 * p
        t.ret(x, y, w, a, f, bd, raio=s.R); t.selo(b.get('icone', ic), x + p, y + p, d, fi, ci); yt = y + p + max(0, (d - at) / 2)
        yt += t.txt(b['rotulo'], x + d + 2 * p, yt, tw, T2, cr, True, lh=1.3) + 4 * k; t.txt(b['texto'], x + d + 2 * p, yt, tw, T, BRANCO if esc else TXT, realce=BRANCO if esc else ROXO); return a
    def b_cards(s, t, b, x, y, w, k):
        """Itens curtos; cada um é texto ou {t, icone}."""
        I = [i if isinstance(i, dict) else {'t': i} for i in b['itens']]; T = s.base * .92 * k; n = len(I); g = 20; em_pe = n in (3, 5) and all(i.get('icone') for i in I); d = 78 * k; m = max(maior(i['t'], T, True) for i in I)
        while em_pe and T > s.base * .76 * k and (w - g * (n - 1)) / n < m + 40: T *= .97; m *= .97
        ops = {1: [1], 2: [2], 3: [3], 4: [4, 2], 5: [5, 3], 6: [3, 2]}.get(n, [4, 3, 2]); c = next((c for c in ops if (w - g * (c - 1)) / c >= m + (40 if em_pe else d + 70)), ops[-1]); cw = (w - g * (c - 1)) / c; tw = cw - 36 if em_pe else cw - d - 64
        h = max(linhas(i['t'], tw, T, True) for i in I) * T * 1.22; h = h + d + 66 * k if em_pe else max(h, d) + 36 * k; r = -(-n // c)
        for q, i in enumerate(I):
            X = x + q % c * (cw + g); Y = y + q // c * (h + g); t.ret(X, Y, cw, h, LAV, raio=s.R)
            sx, sy = (X + cw / 2 - d / 2, Y + 24 * k) if em_pe else (X + 22, Y + h / 2 - d / 2); t.bola(sx, sy, d, ROXO)
            if i.get('icone'): t.ic(i['icone'], sx + d * .22, sy + d * .22, d * .56, BRANCO)
            else: t.txt(str(q + 1), sx, sy, d, d * .5, BRANCO, True, 'c', h=d)
            if em_pe: t.txt(i['t'], X + 18, sy + d + 12 * k, tw, T, NOITE, True, 'c', lh=1.22)
            else: t.txt(i['t'], X + d + 42, Y, tw, T, NOITE, True, lh=1.22, h=h)
        return r * (h + g) - g
    def b_comparar(s, t, b, x, y, w, k):
        T = s.base * k; g = 70; cw = (w - g) / 2; p = 28 * k; hc = 84 * k; T2 = T * .7
        def corpo(j, l):
            X = x + j * (cw + g); Y = y + hc + p
            for i in l['itens']: t.bola(X + p, Y + T * .5, T * .3, ROXO); Y += t.txt(i, X + p + T * .8, Y, cw - 2 * p - T * .8, T, realce=ROXO) + 14 * k
            return Y - 14 * k + p - y
        m = t.medir; t.medir = True; a = max(corpo(j, l) for j, l in enumerate(b['lados'])); t.medir = m
        if m: return a
        for j, l in enumerate(b['lados']):
            X = x + j * (cw + g); f = (AZUL, ROXO)[j]; t.ret(X, y, cw, a, BRANCO, f, 4, s.R); t.ret(X, y, cw, hc, f, f, 4, forma=MSO_SHAPE.ROUND_2_SAME_RECTANGLE).adjustments[0] = min(.5, s.R / hc); t.txt(l['titulo'], X + 20, y, cw - 40, T * 1.06, (NOITE, BRANCO)[j], True, 'c', h=hc); corpo(j, l)
        v = 92; t.bola(x + w / 2 - v / 2, y + a / 2 - v / 2, v, AMA, BRANCO); t.txt(b.get('selo', 'VS'), x + w / 2 - v / 2, y + a / 2 - v / 2, v, 34, NOITE, True, 'c', h=v); return a
    def b_fluxo(s, t, b, x, y, w, k):
        T = s.base * .92 * k; n = len(b['itens']); g = 62; cw = (w - g * (n - 1)) / n; p = 24 * k; d = 80 * k; tw = cw - 2 * p
        at = [linhas(i['t'], tw, T * 1.14, True) * T * 1.14 * 1.25 for i in b['itens']]; a = d / 2 + d / 2 + 14 * k + max(at) + 8 * k + max(linhas(i['x'], tw, T) for i in b['itens']) * T * 1.28 + p
        for j, i in enumerate(b['itens']):
            X = x + j * (cw + g); t.ret(X, y + d / 2, cw, a - d / 2, LAVC, LAV, raio=s.R); t.bola(X + cw / 2 - d / 2, y, d, AMA)
            if i.get('icone'): t.ic(i['icone'], X + cw / 2 - d * .28, y + d * .22, d * .56, NOITE)
            else: t.txt(str(j + 1), X + cw / 2 - d / 2, y, d, d * .5, NOITE, True, 'c', h=d)
            t.txt(i['t'], X + p, y + d + 14 * k, tw, T * 1.14, ROXO, True, 'c', lh=1.25); t.txt(i['x'], X + p, y + d + 14 * k + max(at) + 8 * k, tw, T, al='c')
            if j < n - 1: t.reta(X + cw + 8, y + a / 2 + d / 4, X + cw + g - 8, y + a / 2 + d / 4, ROXO, 6, True)
        return a
    def b_arvore(s, t, b, x, y, w, k):
        n = len(b['itens']); g = 26; cw = (w - g * (n - 1)) / n; T = s.base * .92 * k; ha = 82 * k; p = 22 * k; v = 60 * k; hx = max(linhas(i['x'], cw - 2 * p, T) for i in b['itens']) * T * 1.28 + 2 * p; tot = ha + v + ha + hx
        if t.medir: return tot
        rw = min(w * .46, 620); cx = x + w / 2; ym = y + ha + v * .45; y2 = y + ha + v
        t.reta(cx, y + ha, cx, ym, ROXO, 4); t.reta(x + cw / 2, ym, x + w - cw / 2, ym, ROXO, 4); t.ret(cx - rw / 2, y, rw, ha, ROXO, raio=s.R); t.txt(b['raiz'], cx - rw / 2 + 16, y, rw - 32, T * 1.1, BRANCO, True, 'c', h=ha)
        for j, i in enumerate(b['itens']):
            X = x + j * (cw + g); t.reta(X + cw / 2, ym, X + cw / 2, y2 - 2, ROXO, 4, True); t.ret(X, y2, cw, ha + hx, BRANCO, AMA, 4, s.R); r = t.ret(X, y2, cw, ha, AMA, AMA, 4, forma=MSO_SHAPE.ROUND_2_SAME_RECTANGLE); r.adjustments[0] = min(.5, s.R / ha)
            ic = i.get('icone'); lw = fonte(True, T * 1.06).getlength(i['t']); d = T * 1.25 if ic else 0; X0 = X + (cw - lw - (d + 14 if ic else 0)) / 2
            if ic: t.ic(ic, X0, y2 + ha / 2 - d / 2, d, NOITE); t.txt(i['t'], X0 + d + 14, y2, lw + 20, T * 1.06, NOITE, True, h=ha)
            else: t.txt(i['t'], X + 10, y2, cw - 20, T * 1.06, NOITE, True, 'c', h=ha)
            t.txt(i['x'], X + p, y2 + ha, cw - 2 * p, T, al='c', h=hx)
        return tot
    def b_tabela(s, t, b, x, y, w, k):
        """Tabela nativa: cabeçalho azul e primeira coluna lilás, como nos slides do VDE, com respiro branco entre as linhas."""
        T = s.base * .88 * k; pad = 18; L = [b['colunas']] + b['linhas']; n = len(L[0]); pr = b.get('larguras') or ([1] + [1.45] * (n - 1)); ws = [w * p / sum(pr) for p in pr]; ng = lambda i, j: i == 0 or j == 0
        mins = [max(maior(l[j], T, ng(i, j)) for i, l in enumerate(L)) + 2 * pad + 6 for j in range(n)]; falta = sum(max(0, m - v) for m, v in zip(mins, ws)); sobra = sum(max(0, v - m) for m, v in zip(mins, ws))
        if falta and sobra >= falta: ws = [m if v < m else v - (v - m) * falta / sobra for m, v in zip(mins, ws)]
        hs = [max(linhas(c, ws[j] - 2 * pad - 8, T, ng(i, j)) for j, c in enumerate(l)) * T * 1.24 + 34 * k for i, l in enumerate(L)]
        if t.medir: return sum(hs)
        tb = t.sl.shapes.add_table(len(L), n, px(x), px(y), px(w), px(sum(hs))).table; tp = tb._tbl.tblPr
        for a in ('firstRow', 'bandRow'): tp.set(a, '0')
        for e in tp.findall(qn('a:tableStyleId')): e.text = '{2D5ABB26-0587-4C30-8999-92F81FD0307C}'
        for j in range(n): tb.columns[j].width = px(ws[j])
        for i, l in enumerate(L):
            tb.rows[i].height = px(hs[i])
            for j, c in enumerate(l):
                ce = tb.cell(i, j); ce.margin_left = ce.margin_right = px(pad); ce.margin_top = ce.margin_bottom = px(8 * k); ce.vertical_anchor = MSO_ANCHOR.MIDDLE
                t.par(ce.text_frame.paragraphs[0], c, T, NOITE if i == 0 else ROXO if j == 0 else TXT, ng(i, j), 'c' if i == 0 else 'e', lh=1.24, realce=ROXO); q = ce._tc.get_or_add_tcPr()
                for lado in 'LRTB': ln = etree.SubElement(q, qn('a:ln' + lado), w=str(int(3.5 * 12700))); etree.SubElement(etree.SubElement(ln, qn('a:solidFill')), qn('a:srgbClr'), val=BRANCO)
                etree.SubElement(etree.SubElement(q, qn('a:solidFill')), qn('a:srgbClr'), val=AZUL if i == 0 else LAV if j == 0 else LAVC)
        return sum(hs)
    def b_quiz(s, t, b, x, y, w, k):
        """Certo ou errado; com "gabarito" ("certo"/"errado") revela a resposta."""
        T = s.base * 1.08 * k; p = 40 * k; a = linhas(b['enunciado'], w - 2 * p, T) * T * 1.34 + 2 * p; hb = 104 * k; g = 24
        t.ret(x, y, w, a, LAVC, LAV, raio=s.R); t.txt(b['enunciado'], x + p, y + p, w - 2 * p, T, lh=1.34, realce=ROXO); Y = y + a + g; cw = (w - g) / 2
        for j, (n, ic, c) in enumerate((('Certo', 'check-circle', VERDE), ('Errado', 'x-circle', VERM))):
            X = x + j * (cw + g); gb = b.get('gabarito'); ok = gb == n.lower(); f, bd, ct = (c, c, BRANCO) if ok else (BRANCO, 'DAD5EA', 'A9A3BC') if gb else (BRANCO, c, c); lw = fonte(True, T).getlength(n); X0 = X + (cw - lw - 70 * k) / 2
            t.ret(X, Y, cw, hb, f, bd, 5, s.R); t.ic(ic, X0, Y + hb / 2 - 28 * k, 56 * k, ct); t.txt(n, X0 + 70 * k, Y, lw + 20, T, ct, True, h=hb)
        return a + g + hb
    def pagina(s, t, d, n):
        s.num = n; s.fundo(t, d.get('parte')); s.cabeca(t, d); s.compor(t, d['blocos'], *s.area)

class Moldura(Base):
    """A moldura em degradê da casa, com ícone no título e barra de progresso da aula embaixo."""
    area = (96, 194, 1728, 736)
    def fundo(s, t, parte):
        t.ret(0, 0, W, H, 'deg'); t.ret(28, 28, 1864, 1024, BRANCO, raio=52); t.img('simbolo-lilas', 1752, 66, h=84); n = len(s.partes)
        if n and parte:
            g = 12; cw = (1728 - g * (n - 1)) / n
            for i, p in enumerate(s.partes): X = 96 + i * (cw + g); at = i + 1 == parte; t.ret(X, 968, cw, 12, ROXO if i + 1 < parte else AMA if at else LAV, raio=6); t.txt(p, X, 990, cw, 21, ROXO if at else '8A84A0', at)
    def cabeca(s, t, d):
        t.ret(96, 68, 92, 92, 'deg', raio=24); t.ic(d.get('icone', 'book-open'), 118, 90, 48, BRANCO); T = next((q for q in (58, 52, 46, 40) if linhas(d['titulo'], 1500, q, True) == 1), 40); t.txt(d['titulo'], 214, 64, 1500, T, ROXO, True, h=100, lh=1.1)

class Faixa(Base):
    """Fundo todo branco com o título numa faixa em degradê e o nome da parte numa etiqueta amarela."""
    area = (80, 236, 1760, 740)
    def capa(s, t, d):
        t.ret(0, 0, W, H, 'deg'); t.img('simbolo-lilas', 1290, 130, h=560 if d.get('tipo') == 'capa' else 700); s.marca(t, 90, 80, 120); n = s.partes if d.get('tipo') == 'capa' else []; T = 110 if len(d['titulo']) < 34 else 88
        a = linhas(d['titulo'], 1170, T, True) * T * 1.06; y = 460 - a / 2; t.txt(d['titulo'], 90, y, 1170, T, BRANCO, True, lh=1.06); t.txt(d.get('texto', ''), 90, y + a + 26, 1000, 46, LILAS, True)
        if n: s.roteiro(t, n)
    def fundo(s, t, parte):
        t.ret(0, 0, W, H, BRANCO); n = len(s.partes)
        for i in range(n if parte else 0): at = i + 1 == parte; t.bola(80 + i * 54, 1010, 38, AMA if at else LAV if i + 1 > parte else ROXO); t.txt(str(i + 1), 80 + i * 54, 1010, 38, 20, BRANCO if i + 1 < parte else NOITE, True, 'c', h=38)
        if parte and s.partes: t.txt(s.partes[parte - 1], 80 + n * 54 + 6, 1010, 900, 24, CINZA, True, h=38)
        t.img('simbolo-roxo', 1790, 994, h=62)
    def cabeca(s, t, d):
        t.ret(40, 36, 1840, 156, 'deg', raio=40); t.selo(d.get('icone', 'book-open'), 72, 62, 104, BRANCO, ROXO); T = next((q for q in (62, 56, 50, 44, 38) if linhas(d['titulo'], 1440, q, True) == 1), 38); t.txt(d['titulo'], 208, 36, 1440, T, BRANCO, True, h=156, lh=1.1); t.img('simbolo-lilas', 1756, 66, h=96)

class Trilha(Base):
    """Fundo branco com o mapa da aula sempre à esquerda: o aluno vê em que parte está."""
    area = (470, 214, 1370, 796); base = 36
    def capa(s, t, d):
        t.ret(0, 0, W, H, 'deg'); n = s.partes if d.get('tipo') == 'capa' else []; T = 112 if len(d['titulo']) < 34 else 90; tw = 1000 if n else 1500; a = linhas(d['titulo'], tw, T, True) * T * 1.06; y = 560 - a / 2
        s.marca(t, 90, 80, 120); t.txt(d['titulo'], 90, y, tw, T, LILAS, True, lh=1.06); t.txt(d.get('texto', ''), 90, y + a + 30, 1000, 46, BRANCO, True)
        if not n: return
        t.ret(1180, 80, 660, 920, BRANCO, raio=48); t.txt('Sua trilha nesta aula', 1240, 124, 560, 38, ROXO, True); dy = min(180, 740 / len(n)); y0 = 230; t.reta(1282, y0 + 42, 1282, y0 + (len(n) - 1) * dy + 42, LAV, 8)
        for i, p in enumerate(n): t.bola(1240, y0 + i * dy, 84, AMA); t.txt(str(i + 1), 1240, y0 + i * dy, 84, 40, NOITE, True, 'c', h=84); t.txt(p, 1356, y0 + i * dy, 440, 36, TXT, True, lh=1.2, h=84)
    def fundo(s, t, parte):
        t.ret(0, 0, W, H, BRANCO); t.ret(28, 28, 372, 1024, 'deg', raio=44); t.img('simbolo-lilas', 66, 62, h=96); t.img('letreiro-branco', 164, 66, h=86); n = len(s.partes); y0 = 268; dy = min(150, 720 / max(n, 1)); t.reta(94, y0 + 28, 94, y0 + (n - 1) * dy + 28, LILAS, 4)
        for i, p in enumerate(s.partes):
            at = i + 1 == parte; Y = y0 + i * dy; f = AMA if at else LILAS if i + 1 < (parte or 0) else '6A1CB0'; t.bola(66, Y, 56, f, None if at or i + 1 < (parte or 0) else LILAS); t.txt(str(i + 1), 66, Y, 56, 27, NOITE if at or i + 1 < (parte or 0) else BRANCO, True, 'c', h=56); t.txt(p, 142, Y - 12, 240, 25, AMA if at else BRANCO, at, lh=1.18, h=80)
    def cabeca(s, t, d):
        T = next((q for q in (58, 52, 46, 42) if linhas(d['titulo'], 1230, q, True) == 1), 42); t.selo(d.get('icone', 'book-open'), 470, 62, 96, LAV, ROXO); t.txt(d['titulo'], 594, 56, 1240, T, ROXO, True, h=108, lh=1.1); t.txt(str(s.num), 1780, 1030, 90, 22, CINZA, True, 'd')

def gera(pasta, filtro=None):
    est = {'moldura': Moldura, 'faixa': Faixa, 'trilha': Trilha}[json.load(open(f'{pasta}/molde.json'))['estilo']]
    dados = f'{pasta}/dados.json' if os.path.exists(f'{pasta}/dados.json') else f'{AQUI}/exemplo.json'
    for aula in json.load(open(dados)):
        if filtro and aula['id'] != filtro: continue
        pr = Presentation(); pr.slide_width, pr.slide_height = px(W), px(H); e = est(aula); print(est.__name__, aula['id'], len(aula['slides']), 'slides')
        for n, d in enumerate(aula['slides'], 1):
            sl = pr.slides.add_slide(pr.slide_layouts[6]); t = Tela(sl); e.atual = f'slide {n}'; tipo = d.get('tipo', 'pagina')
            if tipo == 'pagina': e.pagina(t, d, n)
            else: getattr(e, 'capa' if tipo == 'fim' else tipo)(t, d)
        out = f"{pasta}/saida/{aula['id']}"; shutil.rmtree(out, ignore_errors=True); os.makedirs(out); f = f"{out}/{aula['id']}.pptx"; pr.save(f)
        subprocess.run(['soffice', f'-env:UserInstallation=file:///tmp/lo-{est.__name__}', '--headless', '--convert-to', 'pdf', '--outdir', out, f], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        subprocess.run(['pdftoppm', '-png', '-scale-to-x', '1920', '-scale-to-y', '1080', f[:-4] + 'pdf', f'{out}/s'], check=True)
        for p in glob.glob(f'{out}/s-*.png'): os.replace(p, f"{out}/{int(re.search(r'-(\d+)\.png', p)[1])}.png")
if __name__ == '__main__': gera(os.path.abspath(sys.argv[1]), sys.argv[2] if len(sys.argv) > 2 else None)
