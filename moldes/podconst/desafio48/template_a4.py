# Template A4 editável (DOCX) do "Desafio Reta Final OAB 48" + PDF demonstrativo (LibreOffice).
# Uso: python3 template_a4.py   (depois de node gen.mjs, que gera as insígnias)
# Todo texto entre colchetes é provisório: não há regra jurídica no modelo.
import subprocess
from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_TAB_ALIGNMENT, WD_TAB_LEADER
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

NAVY, AZUL, VERDE, BRANCO = '101F43', '006CFF', 'B5EFB3', 'FFFFFF'
AZUL_CLARO, VERDE_CLARO, CINZA = 'E6F0FF', 'EEFBEE', 'F3F5FA'
LOGO = 'marca/podconst-crop.png'
INS = 'saida/png/insignia-{}-{}.png'
FONTE = 'Poppins'

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
for m in ('left_margin', 'right_margin'):
    setattr(sec, m, Cm(1.9))
sec.top_margin, sec.bottom_margin = Cm(1.6), Cm(1.6)
sec.header_distance = sec.footer_distance = Cm(0.8)

# estilos
def estilo(nome, tam, cor=NAVY, negrito=False, antes=0, depois=6, base='Normal'):
    st = doc.styles[nome] if nome in [s.name for s in doc.styles] else doc.styles.add_style(nome, 1)
    if nome != 'Normal':
        st.base_style = doc.styles[base]
    st.font.name = FONTE
    rf = st.element.rPr.rFonts
    for k in ('w:asciiTheme', 'w:hAnsiTheme', 'w:eastAsiaTheme', 'w:cstheme'):
        if rf.get(qn(k)) is not None: del rf.attrib[qn(k)]
    st.element.rPr.rFonts.set(qn('w:eastAsia'), FONTE)
    st.font.size = Pt(tam)
    st.font.bold = negrito
    st.font.color.rgb = RGBColor.from_string(cor)
    st.paragraph_format.space_before = Pt(antes)
    st.paragraph_format.space_after = Pt(depois)
    st.paragraph_format.line_spacing = 1.25
    return st

estilo('Normal', 10.5, '1E2A4A')
estilo('Heading 1', 22, NAVY, True, 4, 8)
estilo('Heading 2', 14, AZUL, True, 12, 6)
estilo('Rótulo', 8.5, AZUL, True, 0, 2)
estilo('Provisório', 10.5, '6B7590')
doc.styles['Provisório'].font.italic = True


def sombra(cel, cor):
    tcPr = cel._tc.get_or_add_tcPr()
    sh = OxmlElement('w:shd')
    sh.set(qn('w:val'), 'clear'); sh.set(qn('w:color'), 'auto'); sh.set(qn('w:fill'), cor)
    tcPr.append(sh)


def bordas(cel, cor=None, esquerda=None, larg=4):
    tcPr = cel._tc.get_or_add_tcPr()
    b = OxmlElement('w:tcBorders')
    for lado in ('top', 'left', 'bottom', 'right'):
        e = OxmlElement(f'w:{lado}')
        if lado == 'left' and esquerda:
            e.set(qn('w:val'), 'single'); e.set(qn('w:sz'), '36'); e.set(qn('w:color'), esquerda)
        elif cor:
            e.set(qn('w:val'), 'single'); e.set(qn('w:sz'), str(larg)); e.set(qn('w:color'), cor)
        else:
            e.set(qn('w:val'), 'nil')
        b.append(e)
    tcPr.append(b)


def margens(cel, cm=0.35):
    tcPr = cel._tc.get_or_add_tcPr()
    m = OxmlElement('w:tcMar')
    for lado in ('top', 'left', 'bottom', 'right'):
        e = OxmlElement(f'w:{lado}'); e.set(qn('w:w'), str(int(cm * 567))); e.set(qn('w:type'), 'dxa'); m.append(e)
    tcPr.append(m)


def largura(t, cms):
    tbl = t._tbl
    tblPr = tbl.tblPr
    w = OxmlElement('w:tblW'); w.set(qn('w:w'), str(int(sum(cms) * 567))); w.set(qn('w:type'), 'dxa')
    for e in tblPr.findall(qn('w:tblW')): tblPr.remove(e)
    tblPr.append(w)
    lay = OxmlElement('w:tblLayout'); lay.set(qn('w:type'), 'fixed'); tblPr.append(lay)
    grid = tbl.tblGrid
    for i, gc in enumerate(grid.findall(qn('w:gridCol'))): gc.set(qn('w:w'), str(int(cms[i] * 567)))
    for row in t.rows:
        for i, c in enumerate(row.cells): c.width = Cm(cms[i])
    return t


def run(p, txt, tam=None, cor=None, negrito=None, italico=None):
    r = p.add_run(txt)
    r.font.name = FONTE
    if tam: r.font.size = Pt(tam)
    if cor: r.font.color.rgb = RGBColor.from_string(cor)
    if negrito is not None: r.bold = negrito
    if italico is not None: r.italic = italico
    return r


def celula_unica(fundo, borda=None, esquerda=None, larg=None):
    t = doc.add_table(rows=1, cols=1)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    largura(t, [17.2])
    c = t.cell(0, 0)
    sombra(c, fundo); bordas(c, borda, esquerda); margens(c)
    c.paragraphs[0].paragraph_format.space_after = Pt(2)
    return t, c


def caixa(tipo, texto):
    cfg = {'REGRA': (AZUL_CLARO, AZUL, AZUL), 'PEGADINHA': ('FFF4E5', 'E8890C', 'B25E00'), 'EXEMPLO': (VERDE_CLARO, '3FAF54', '1F7A33')}
    fundo, barra, cor = cfg[tipo]
    _, c = celula_unica(fundo, esquerda=barra)
    p = c.paragraphs[0]; run(p, tipo, 8.5, cor, True)
    p2 = c.add_paragraph(); run(p2, texto, 10.5, '1E2A4A', False, True)
    p2.paragraph_format.space_after = Pt(2)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)


def anotacoes(linhas=5):
    t = doc.add_table(rows=linhas + 1, cols=1)
    largura(t, [17.2])
    for i, row in enumerate(t.rows):
        c = row.cells[0]
        tcPr = c._tc.get_or_add_tcPr(); bd = OxmlElement('w:tcBorders')
        for lado in ('top', 'left', 'bottom', 'right'):
            e = OxmlElement(f'w:{lado}')
            if lado == 'bottom' and i > 0:
                e.set(qn('w:val'), 'single'); e.set(qn('w:sz'), '6'); e.set(qn('w:color'), 'C9D2E6')
            else:
                e.set(qn('w:val'), 'nil')
            bd.append(e)
        tcPr.append(bd)
        if i == 0:
            sombra(c, CINZA); margens(c, 0.25); run(c.paragraphs[0], 'ANOTAÇÕES', 8.5, AZUL, True)
        else:
            row.height = Cm(0.85)


def prov(txt):
    return doc.add_paragraph(f'[CONTEÚDO PROVISÓRIO] {txt}', style='Provisório')


def faixa_pagina(rotulo, titulo, extra='Dia [00] de [14]'):
    t = doc.add_table(rows=1, cols=2)
    a, b = t.cell(0, 0), t.cell(0, 1)
    for c in (a, b): sombra(c, NAVY); bordas(c); margens(c, 0.4)
    largura(t, [12.2, 5.0])
    p = a.paragraphs[0]; run(p, rotulo.upper(), 8.5, VERDE, True)
    p2 = a.add_paragraph(); run(p2, titulo, 18, BRANCO, True); p2.paragraph_format.space_after = Pt(0)
    q = b.paragraphs[0]; q.alignment = WD_ALIGN_PARAGRAPH.RIGHT; run(q, extra, 9.5, VERDE, True)
    q2 = b.add_paragraph(); q2.alignment = WD_ALIGN_PARAGRAPH.RIGHT; run(q2, '●●●●●○○○○', 11, VERDE)
    doc.add_paragraph().paragraph_format.space_after = Pt(4)


def quebra():
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)


# cabeçalho e rodapé (a capa não leva)
sec.different_first_page_header_footer = True
hp = sec.header.paragraphs[0]
hp.add_run().add_picture(LOGO, height=Cm(0.9))
run(hp, '\t\tDesafio Reta Final · OAB 48', 8.5, '6B7590', True)
hp.paragraph_format.tab_stops.add_tab_stop(Cm(17.2), WD_TAB_ALIGNMENT.RIGHT)
fp = sec.footer.paragraphs[0]
run(fp, 'Podconst · Natália Valença e Líbero Filho', 8, '6B7590')
run(fp, '\t\tpágina ', 8, '6B7590')
fld = OxmlElement('w:fldSimple'); fld.set(qn('w:instr'), 'PAGE')
r = OxmlElement('w:r'); rpr = OxmlElement('w:rPr'); sz = OxmlElement('w:sz'); sz.set(qn('w:val'), '16'); rpr.append(sz); r.append(rpr)
tx = OxmlElement('w:t'); tx.text = '1'; r.append(tx); fld.append(r); fp._p.append(fld)
fp.paragraph_format.tab_stops.add_tab_stop(Cm(17.2), WD_TAB_ALIGNMENT.RIGHT)

# ---------- 1. CAPA ----------
t, c = celula_unica(NAVY)
c.width = Cm(17.2)
p = c.paragraphs[0]; p.add_run().add_picture(LOGO, height=Cm(2.6)); p.paragraph_format.space_after = Pt(30)
p = c.add_paragraph(); run(p, 'DESAFIO RETA FINAL · OAB 48', 10, VERDE, True)
p = c.add_paragraph(); run(p, '[Título do material]', 34, BRANCO, True); p.paragraph_format.space_after = Pt(4); p.paragraph_format.line_spacing = 1.05
p = c.add_paragraph(); run(p, 'Constitucional no centro da sua revisão', 13, 'C9D6F5'); p.paragraph_format.space_after = Pt(40)
p = c.add_paragraph(); run(p, 'MÓDULO [00]   ·   DIA [00] DE [14 OU 7]', 10, VERDE, True); p.paragraph_format.space_after = Pt(14)
doc.add_paragraph().paragraph_format.space_after = Pt(10)

t2 = doc.add_table(rows=2, cols=3); largura(t2, [6.2, 6.0, 5.0])
dados = [('MATERIAL', '[Dicas · Resumo · Mapas · Questões · Apoio]'), ('PROFESSORES', 'Natália Valença e Líbero Filho'), ('MODO', '[14 dias ou 7 dias]')]
for i, (k, v) in enumerate(dados):
    cc = t2.cell(0, i); sombra(cc, CINZA); bordas(cc); margens(cc, 0.3)
    run(cc.paragraphs[0], k, 8, AZUL, True)
    q = cc.add_paragraph(); run(q, v, 10, NAVY, True)
    cc2 = t2.cell(1, i); bordas(cc2)
doc.add_paragraph()
p = doc.add_paragraph(); run(p, 'COMO USAR ESTE MATERIAL', 8.5, AZUL, True)
for i, s in enumerate(['Leia a parte de conteúdo e as caixas Regra, Pegadinha e Exemplo.', 'Resolva as questões antes de olhar o gabarito.', 'Confira o gabarito comentado e anote o que errou.', 'Feche com a revisão em dicas e marque o checklist.'], 1):
    q = doc.add_paragraph(); run(q, f'{i:02d}  ', 11, AZUL, True); run(q, s, 10.5)
    q.paragraph_format.space_after = Pt(3)
doc.add_paragraph()
p = doc.add_paragraph(); run(p, 'Modelo com conteúdo provisório. Substitua todo texto entre colchetes.', 8.5, '6B7590', italico=True)
quebra()

# ---------- 2. CONTEÚDO ----------
faixa_pagina('Conteúdo', '[Tema da aula]')
doc.add_paragraph('[Subtítulo do tópico 1]', style='Heading 2')
prov('Escreva aqui a explicação do tópico, em parágrafos curtos. Use frases diretas e destaque em negrito só as palavras-chave.')
prov('Segundo parágrafo do tópico, se precisar.')
caixa('REGRA', '[Escreva aqui a regra, com a fonte (artigo, súmula ou tese) conferida.]')
caixa('PEGADINHA', '[Descreva aqui como a banca costuma confundir este ponto.]')
caixa('EXEMPLO', '[Coloque aqui um caso curto que mostre a regra aplicada.]')
doc.add_paragraph('[Subtítulo do tópico 2]', style='Heading 2')
prov('Explicação do segundo tópico.')
anotacoes(5)
quebra()

# ---------- 3. QUESTÕES ----------
faixa_pagina('Questões', 'Hora do treino')
for n in (1, 2, 3):
    t, c = celula_unica(BRANCO, borda='C9D2E6')
    p = c.paragraphs[0]; run(p, f'QUESTÃO {n:02d}', 8.5, AZUL, True); run(p, '   [Fonte: banca, exame e ano]', 8.5, '6B7590')
    q = c.add_paragraph(); run(q, '[CONTEÚDO PROVISÓRIO] Enunciado da questão.', 10.5, '6B7590', italico=True)
    for L in 'ABCDE':
        a = c.add_paragraph(); a.paragraph_format.space_after = Pt(1)
        run(a, f'☐  {L})  ', 10.5, NAVY, True); run(a, f'[Alternativa {L}]', 10.5, '6B7590', italico=True)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)
p = doc.add_paragraph(); run(p, 'Marcou as três? ', 10, NAVY, True); run(p, 'Só então vire a página do gabarito.', 10)
quebra()

# ---------- 4. GABARITO COMENTADO ----------
faixa_pagina('Gabarito comentado', 'Confira e aprenda com o erro')
t = doc.add_table(rows=4, cols=3); largura(t, [5.0, 5.0, 7.2])
cab = ['Questão', 'Gabarito', 'Acertei?']
for i, h in enumerate(cab):
    cc = t.cell(0, i); sombra(cc, NAVY); bordas(cc); margens(cc, 0.25); run(cc.paragraphs[0], h, 9.5, BRANCO, True)
for r_ in range(1, 4):
    vals = [f'{r_:02d}', '[ ]', '☐ sim   ☐ não']
    for i, v in enumerate(vals):
        cc = t.cell(r_, i); sombra(cc, CINZA if r_ % 2 else BRANCO); bordas(cc); margens(cc, 0.25); run(cc.paragraphs[0], v, 10, NAVY, i == 0)
doc.add_paragraph()
for n in (1, 2, 3):
    _, c = celula_unica(AZUL_CLARO if n % 2 else BRANCO, borda='C9D2E6')
    p = c.paragraphs[0]; run(p, f'QUESTÃO {n:02d} · GABARITO [ ]', 8.5, AZUL, True)
    q = c.add_paragraph(); run(q, '[CONTEÚDO PROVISÓRIO] Por que a alternativa correta está certa, com a fonte conferida.', 10.5, '6B7590', italico=True)
    q = c.add_paragraph(); run(q, 'Por que as outras erram: ', 10, NAVY, True); run(q, '[comentário provisório]', 10.5, '6B7590', italico=True)
    sp = doc.add_paragraph(); sp.paragraph_format.space_after = Pt(0); run(sp, ' ', 5)
t = doc.add_table(rows=1, cols=2)
a, b = t.cell(0, 0), t.cell(0, 1)
for c in (a, b): sombra(c, VERDE_CLARO); bordas(c); margens(c, 0.3)
largura(t, [3.4, 13.8])
a.paragraphs[0].add_run().add_picture(INS.format('primeira-resposta', 'colorida'), width=Cm(2.6))
p = b.paragraphs[0]; run(p, 'INSÍGNIA DESBLOQUEADA', 8.5, '1F7A33', True)
q = b.add_paragraph(); run(q, 'Primeira resposta', 15, NAVY, True)
q = b.add_paragraph(); run(q, 'Você resolveu a primeira rodada de questões do desafio. [Texto provisório]', 10)
quebra()

# ---------- 5. REVISÃO EM DICAS ----------
faixa_pagina('Revisão em dicas', 'Para levar para a prova')
t = doc.add_table(rows=3, cols=2); largura(t, [8.6, 8.6])
for i in range(6):
    cc = t.cell(i // 2, i % 2); sombra(cc, CINZA if (i // 2 + i % 2) % 2 == 0 else AZUL_CLARO); bordas(cc, BRANCO, larg=24); margens(cc, 0.35)
    p = cc.paragraphs[0]; run(p, f'{i + 1:02d}', 18, AZUL, True); p.paragraph_format.space_after = Pt(0)
    q = cc.add_paragraph(); run(q, 'DICA', 8, AZUL, True)
    q = cc.add_paragraph(); run(q, '[CONTEÚDO PROVISÓRIO] Dica curta, em uma ou duas linhas.', 10, '6B7590', italico=True)
doc.add_paragraph()
p = doc.add_paragraph(); run(p, 'CHECKLIST DO DIA', 8.5, AZUL, True)
for s in ['Li o conteúdo e as caixas', 'Resolvi as questões', 'Conferi o gabarito comentado', 'Revisei as dicas', 'Anotei o que preciso rever']:
    q = doc.add_paragraph(); run(q, '☐  ', 12, AZUL, True); run(q, s, 10.5); q.paragraph_format.space_after = Pt(2)
anotacoes(2)
fim = doc.add_paragraph(); fim.paragraph_format.space_after = Pt(0); fim.paragraph_format.line_spacing = Pt(2); run(fim, ' ', 1)

doc.save('saida/template-a4-desafio-reta-final.docx')
subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', 'saida', 'saida/template-a4-desafio-reta-final.docx'], check=True, capture_output=True)
print('ok')
