"""Injeta no kit do PodConst o post da aula de lançamento extra da OAB 48 (grupo lo1, feed 1080×1350).
Conteúdo tirado da própria aula (moldes/metodo-vde, deck lancamento-oab48-aula: segunda, 14/12, às 20h).
Uso: python3 moldes/podconst/gerar_lancamento_oab48.py  e depois  node render.mjs aula-lancamento-oab48-post"""
import re
from pathlib import Path

KIT = Path(__file__).parent / 'kit' / 'Moldes PodConst.dc.html'
INI, FIM = '<!-- LANCAMENTO-OAB48:INICIO -->', '<!-- LANCAMENTO-OAB48:FIM -->'
PALAVRA = 'AULA'

AZUL = 'background:radial-gradient(130% 100% at 20% 0%,#0d44bd 0%,#0a3aa6 40%,#0a2a7c 100%);'
MAG = 'background:radial-gradient(120% 90% at 30% 20%,#ea2ee0 0%,#d61ccf 55%,#c515c2 100%);'
NAVY = 'background:radial-gradient(120% 90% at 80% 0%,#132a7a 0%,#0a1440 70%);'
CLARO = 'background:linear-gradient(165deg,#ffffff 0%,#f3f5f9 50%,#e2e8f2 100%);'
BB = "font-family:'Bebas Neue';"
TINTA, AMAR, ROSA = '#0b1a4a', '#f7f400', '#e224d6'


def LOGO(px, cor='#ff1ff0'):
    barras = ''.join(f'<span style="width:.05em;height:{h}em;border-radius:.03em;background:#fff;"></span>' for h in (.16, .3, .44, .3, .18))
    return (f'<div style="font-family:\'Unbounded\',sans-serif;font-weight:900;font-size:{px}px;line-height:.84;letter-spacing:-.02em;color:{cor};text-shadow:.05em .06em 0 {TINTA};display:flex;flex-direction:column;align-items:flex-start;transform:rotate(-9deg);">'
            f'<div style="display:flex;align-items:center;margin-left:.62em;"><span>P</span><span style="width:.72em;height:.72em;border-radius:50%;background:{cor};box-shadow:.05em .06em 0 {TINTA};display:flex;align-items:center;justify-content:center;gap:.045em;margin:0 .01em;">{barras}</span><span>D</span></div><div>CONST</div></div>')


def selos(top=56):
    return (f'<div style="position:absolute;top:{top}px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:6px;font-weight:700;font-size:30px;color:{TINTA};">'
            f'<div style="background:{AMAR};padding:2px 12px;margin-right:100px;">@LIBERO<span style="font-weight:400;">FILHO</span></div>'
            f'<div style="background:{ROSA};color:#fff;padding:2px 12px;margin-left:100px;">@NATALIA<span style="font-weight:400;">VALENCA</span></div></div>')


def arrobas(claro=False):
    c = TINTA if claro else '#fff'
    return (f'<div style="position:absolute;top:60px;left:78px;right:78px;display:flex;align-items:center;gap:22px;font-size:30px;color:{c};"><span><b>@libero</b>filho</span><span style="flex:1;height:2px;background:{c};"></span></div>'
            f'<div style="position:absolute;bottom:60px;left:78px;right:78px;display:flex;align-items:center;gap:22px;font-size:30px;color:{c};"><span style="flex:1;height:2px;background:{c};"></span><span><b>@natalia</b>valenca</span></div>')


def tela(label, fundo, corpo, claro=False):
    return f'<div data-screen-label="{label}" style="position:relative;flex:none;width:1080px;height:1350px;overflow:hidden;font-family:\'Space Grotesk\',sans-serif;color:{TINTA if claro else "#fff"};{fundo}">{corpo}</div>\n'


fantasma = lambda txt, cor='rgba(255,255,255,.07)', top=-80, left=-30, px=560: f'<div style="position:absolute;top:{top}px;left:{left}px;{BB}font-size:{px}px;line-height:.85;color:{cor};white-space:nowrap;">{txt}</div>'
T = lambda txt, px=140, extra='': f'<div style="{BB}font-size:{px}px;line-height:.9;{extra}">{txt}</div>'
P = lambda txt, px=38, extra='': f'<div style="font-weight:700;font-size:{px}px;line-height:1.22;{extra}">{txt}</div>'
KICK = lambda txt, cor=AMAR: f'<div style="font-weight:700;font-size:28px;letter-spacing:.3em;color:{cor};">{txt}</div>'
MARCA = lambda txt, fundo=ROSA, cor='#fff': f'<span style="background:{fundo};color:{cor};padding:0 .12em;">{txt}</span>'
bloco = lambda html, top=300, gap=30: f'<div style="position:absolute;top:{top}px;left:110px;right:110px;display:flex;flex-direction:column;gap:{gap}px;">{html}</div>'
logo_pe = lambda: f'<div style="position:absolute;bottom:70px;left:50%;margin-left:-110px;">{LOGO(46)}</div>'


def lista(itens, px=40, cor_num=AMAR, gap=26):
    out = ''.join(f'<div style="display:flex;gap:24px;align-items:center;font-weight:700;font-size:{px}px;line-height:1.18;">'
                  f'<span style="{BB}font-size:{px * 1.9:.0f}px;line-height:.8;color:{cor_num};min-width:{px * 1.5:.0f}px;">{i:02d}</span><span>{t}</span></div>'
                  for i, t in enumerate(itens, 1))
    return f'<div style="display:flex;flex-direction:column;gap:{gap}px;">{out}</div>'


def barras(itens, mx):
    linhas = ''
    for rot, v, nota, dest in itens:
        cor = ROSA if dest else '#0a3aa6'
        linhas += (f'<div style="display:grid;grid-template-columns:300px 1fr;align-items:center;gap:22px;">'
                   f'<div style="font-weight:700;font-size:34px;line-height:1.1;text-align:right;">{rot}</div>'
                   f'<div style="display:flex;align-items:center;gap:18px;"><div style="height:62px;width:{v / mx * 100:.0f}%;max-width:460px;background:{cor};border-radius:0 10px 10px 0;"></div>'
                   f'<span style="{BB}font-size:66px;line-height:1;color:{cor};">{v}x</span></div></div>'
                   + (f'<div style="margin:-14px 0 0 322px;font-size:24px;color:#5a6a8f;">{nota}</div>' if nota else ''))
    return f'<div style="display:flex;flex-direction:column;gap:26px;">{linhas}</div>'


def linha_tempo(itens):
    cores = {'MS': '#fff', 'AP': AMAR, 'CC': '#3fd0ff', '?': '#fff'}
    out = ''
    for ex, peca, fam in itens:
        c = cores[fam]
        fut = fam == '?'
        out += (f'<div style="display:flex;flex-direction:column;align-items:center;gap:16px;width:150px;">'
                f'<div style="{BB}font-size:46px;line-height:1;opacity:.8;">OAB {ex}</div>'
                f'<div style="width:118px;height:118px;border-radius:50%;background:{"transparent" if fut else c};border:{"6px dashed #fff" if fut else "0"};display:flex;align-items:center;justify-content:center;{BB}font-size:{86 if fut else 44}px;line-height:1;color:{"#fff" if fut else TINTA};">{"?" if fut else peca}</div></div>')
    return (f'<div style="position:relative;display:flex;justify-content:space-between;">'
            f'<div style="position:absolute;left:60px;right:60px;top:122px;height:6px;background:rgba(255,255,255,.35);"></div>{out}</div>')


def pill(txt):
    return f'<div style="background:{AMAR};color:{TINTA};border-radius:999px;padding:22px 44px;font-weight:700;font-size:40px;">{txt}</div>'


telas = [
    # 1. Capa
    tela('lo1-01', AZUL, fantasma('48', 'rgba(255,255,255,.07)', top=150, left=-20, px=1100) + selos() +
         f'<div style="position:absolute;left:0;right:0;top:330px;display:flex;flex-direction:column;align-items:center;text-align:center;">'
         f'<div style="display:flex;align-items:center;gap:18px;font-weight:700;font-size:28px;letter-spacing:.3em;color:{AMAR};"><span style="width:56px;height:3px;background:{AMAR};"></span><span style="margin-right:-.3em;">AULA DE LANÇAMENTO</span><span style="width:56px;height:3px;background:{AMAR};"></span></div>'
         f'<div style="background:{TINTA};font-weight:700;font-size:44px;padding:6px 18px;margin-top:40px;">Repescagem · Última chamada</div>'
         f'<div style="background:{ROSA};{BB}font-size:150px;line-height:.9;padding:18px 30px 2px;margin-top:10px;max-width:960px;">QUAL PEÇA VAI CAIR NA OAB 48?</div>'
         f'<div style="background:{AMAR};color:{TINTA};font-weight:700;font-size:44px;padding:6px 22px;margin-top:10px;">HOJE · 20H · NO YOUTUBE</div>'
         f'<div style="{BB}font-size:64px;line-height:1;letter-spacing:.04em;margin-top:34px;">DIREITO CONSTITUCIONAL</div></div>'
         + logo_pe()),
    # 2. O que você leva
    tela('lo1-02', NAVY, arrobas() + fantasma('20H', top=880, left=420, px=520) + bloco(
        KICK('HOJE, ÀS 20H') + T(f'O QUE VOCÊ<br>{MARCA("LEVA")} DA AULA', 130) +
        lista(['As peças <span style="color:#f7f400;">mais cobradas</span> pela FGV em 47 exames',
               'O padrão dos <span style="color:#f7f400;">últimos 10 exames</span>',
               'A <span style="color:#f7f400;">aposta</span>: a peça mais provável e as que não dá pra largar',
               'As <span style="color:#f7f400;">teses e os artigos</span> que mais pontuam',
               'Um <span style="color:#f7f400;">desafio</span> no fim'], px=38, gap=24), top=190, gap=34)),
    # 3. Ranking
    tela('lo1-03', CLARO, arrobas(True) + bloco(
        KICK('RANKING · 47 EXAMES', ROSA) + T(f'O QUE MAIS CAIU<br>NA {MARCA("PEÇA", AMAR, TINTA)}', 130, f'color:{TINTA};') +
        barras([('Mandado de segurança', 10, '8 individual + 2 coletivo', True), ('ADI', 9, '', False), ('Ação popular', 8, 'inclui a OAB 47', False),
                ('Recurso ordinário', 3, '', False), ('Recurso extraordinário', 3, '', False)], 10) +
        P('Fonte: padrões de resposta da FGV, 2ª fase de Constitucional, exames 1 a 47.', 24, 'font-weight:500;color:#5a6a8f;'),
        top=180, gap=40), claro=True),
    # 4. Revezamento
    tela('lo1-04', MAG, arrobas() + bloco(
        KICK('O PADRÃO RECENTE', AMAR) + T(f'A BANCA ESTÁ<br>{MARCA("REVEZANDO", TINTA)}', 140) +
        linha_tempo([('43', 'MS', 'MS'), ('44', 'AP', 'AP'), ('45', 'MS', 'MS'), ('46', 'ADPF', 'CC'), ('47', 'AP', 'AP'), ('48', '?', '?')]) +
        P('MS e ação popular vêm se alternando desde o exame 43. A ADI não cai desde o 40.', 40, 'font-weight:500;') +
        P(f'E a <span style="background:{AMAR};color:{TINTA};padding:0 .2em;">48</span>? A gente abre a aposta hoje, ao vivo.', 44),
        top=200, gap=48)),
    # 5. A prova
    tela('lo1-05', AZUL, arrobas() + fantasma('5', top=380, left=560, px=1000) + bloco(
        KICK('PRA QUEM É') + T(f'REPESCAGEM<br>DA {MARCA("OAB 48")}', 150) +
        lista(['Quem reprovou na 2ª fase da 47 vai <span style="color:#f7f400;">direto pra prova prática</span>',
               'A peça vale <span style="color:#f7f400;">5 pontos</span>: metade da nota numa peça só',
               'Mais <span style="color:#f7f400;">4 questões</span> de 1,25',
               'Saber a peça provável é <span style="color:#f7f400;">tempo de estudo bem gasto</span>'], px=40, gap=30), top=200, gap=40)),
    # 6. CTA
    tela('lo1-06', MAG, selos() + f'<div style="position:absolute;left:80px;right:80px;top:300px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:38px;">'
         f'{T("TE VEJO<br>HOJE ÀS 20H", 170)}<div style="width:116px;height:20px;background:{AMAR};"></div>'
         f'{P("Quer o link da aula no YouTube? Comenta a palavra abaixo que a gente te manda no direct.", 40, "font-weight:500;")}'
         + pill(f'Comente <span style="background:{ROSA};color:#fff;padding:0 12px;border-radius:4px;">{PALAVRA}</span>') +
         f'<div style="font-weight:700;font-size:34px;">Segunda, 14/12 · 20h · ao vivo</div></div>' + logo_pe()),
]

G = (f'<div id="lo1" style="display:flex;flex-direction:column;gap:36px;">'
     f'<div style="display:flex;align-items:center;gap:18px;color:#fff;"><span style="background:#f7f400;color:#111;font-weight:700;font-size:30px;padding:6px 16px;border-radius:6px;">lo1</span><span style="font-size:44px;font-weight:700;">Aula de lançamento OAB 48</span></div>'
     f'<div style="display:flex;gap:56px;">\n{"".join(telas)}</div></div>\n')

bloco_html = INI + '\n' + G + FIM
s = KIT.read_text()
if INI in s:
    s = re.sub(re.escape(INI) + '.*?' + re.escape(FIM), lambda m: bloco_html, s, flags=re.S)
else:
    s = s.replace('</section>\n</x-dc>', bloco_html + '\n</section>\n</x-dc>')
KIT.write_text(s)
print('ok', s.count('data-screen-label="lo1-'))
