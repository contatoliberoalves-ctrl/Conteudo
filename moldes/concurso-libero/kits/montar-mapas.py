# Monta a página de venda dos "Mapas do Edital" de um concurso: preenche kits/site/mapas.html em
# build/site/mapas-<id>/index.html e gera as amostras (webp) a partir dos PNGs dos mapas (kits/<id>/mapas/saida/png,
# fora do git). Os dados do concurso vêm de CONCURSOS abaixo; o número de mapas e as matérias vêm dos JSON dos mapas.
# Uso: python3 kits/montar-mapas.py <id> [--checkout URL] [--pixel ID] [--preco 29,90]
import argparse, glob, html, json, shutil
from pathlib import Path
from PIL import Image

KITS = Path(__file__).resolve().parent; RAIZ = KITS.parent

CONCURSOS = {
    'tj-sp': dict(sigla='TJSP Escrevente', concurso='Escrevente Técnico Judiciário do TJSP', banca='Vunesp',
                  kit='https://liberofilho.com/tjsp/', rodape='Mapas do edital nº 02/2026 do TJSP (Escrevente Técnico Judiciário, 2ª a 10ª RAJ).'),
    'seduc-sp': dict(sigla='SEDUC-SP Professor', concurso='Professor de Ensino Fundamental e Médio da SEDUC-SP', banca='FGV',
                     kit='https://claude.ai/artifact/FchXfDp7pQoWmvQvWijJME', rodape='Mapas da parte comum e das disciplinas do edital da SEDUC-SP.',
                     cobertura='Cobre a parte comum (gestão de sala e a bibliografia de Lemov) e as disciplinas Anos Iniciais, Educação Especial, Língua Portuguesa, Matemática e História. As demais disciplinas específicas não estão incluídas.'),
    'tj-pb': dict(sigla='TJPB Analista', concurso='Analista Judiciário – Área Judiciária do TJPB', banca='FGV',
                  kit='https://claude.ai/artifact/MzVVxKF55ffCmH3fkWxXGZ', rodape='Mapas do edital do TJPB (Analista Judiciário – Área Judiciária).'),
    'pp-pe': dict(sigla='Polícia Penal PE', concurso='Policial Penal de Pernambuco', banca='Cebraspe',
                  kit='https://claude.ai/artifact/D4uhVquiUrLtvrjioiiR4u', rodape='Mapas do edital da Polícia Penal de Pernambuco (SEAP).'),
    'pc-pe': dict(sigla='PC PE', concurso='Agente e Escrivão da Polícia Civil de Pernambuco', banca='Cebraspe',
                  kit='https://claude.ai/artifact/FHo5eVVRjGcgLhhzufRk4h', rodape='Mapas do edital da Polícia Civil de Pernambuco (Agente e Escrivão).'),
    'unificado-ma': dict(sigla='Unificado MA', concurso='Concurso Unificado do Maranhão', banca='FCC',
                         kit='https://liberofilho.com/unificadoma/', rodape='Mapas dos conhecimentos gerais do Concurso Unificado do Maranhão.',
                         cobertura='Cobre os conhecimentos gerais comuns aos cargos: Língua Portuguesa, Matemática e Raciocínio Lógico, Informática, Geografia e História do Maranhão. Os conhecimentos específicos de cada cargo não estão incluídos.'),
}

ap = argparse.ArgumentParser()
ap.add_argument('id'); ap.add_argument('--checkout', default=''); ap.add_argument('--pixel', default=''); ap.add_argument('--preco', default='29,90')
a = ap.parse_args()
c = CONCURSOS[a.id]
pasta = KITS / a.id / 'mapas'; png = pasta / 'saida' / 'png'
dest = RAIZ / 'build' / 'site' / f'mapas-{a.id}'
if dest.exists(): shutil.rmtree(dest)
(dest / 'assets').mkdir(parents=True)
e = html.escape

# Matérias e mapas, na ordem do edital.
materias = []
for d in sorted(p for p in pasta.iterdir() if p.is_dir() and p.name[:2].isdigit()):
    js = sorted(d.glob('*.json'))
    if not js: continue
    mapas = [(f'{d.name}__{j.stem}', json.loads(j.read_text('utf8'))) for j in js]
    materias.append((mapas[0][1]['materia'], mapas))
total = sum(len(m) for _, m in materias)

def tema(m):  # "Direitos fundamentais|características" -> "Direitos fundamentais: características"
    t = m['tema'].split('|'); return t[0] + (f': {t[1]}' if len(t) > 1 and t[1] else '')

def salva(mid, nome, larg):
    im = Image.open(png / f'{mid}.png').convert('RGB'); im.thumbnail((larg, larg))
    im.save(dest / 'assets' / f'{nome}.webp', quality=78, method=6)
    return f'assets/{nome}.webp'

# Amostras: o mapa do meio de cada uma das matérias maiores.
maiores = sorted(materias, key=lambda x: -len(x[1]))
escolha = [(nome, ms[len(ms) // 2]) for nome, ms in maiores[:7]]
while len(escolha) < 7: escolha.append((maiores[0][0], maiores[0][1][len(escolha) % len(maiores[0][1])]))
leque = ''.join(f'<img src="{salva(mid, f"leque-{i}", 900)}" alt="">' for i, (_, (mid, _m)) in enumerate(escolha[:3]))
mid0, m0 = escolha[0][1]
salva(mid0, 'dentro-zoom', 2000)
pinos = [(3, 25), (74, 28), (28, 47), (3.5, 79), (77, 79)]
dentro = (f'<img src="{salva(mid0, "dentro", 1300)}" alt="Mapa de {e(m0["materia"])}: {e(tema(m0))}" data-zoom="assets/dentro-zoom.webp" '
          f'data-alt="Mapa de {e(m0["materia"])}">' + ''.join(f'<span class="pino" style="left:{x}%;top:{y}%" aria-hidden="true">{i + 1}</span>' for i, (x, y) in enumerate(pinos)))
gal = []
for i, (mat, (mid, m)) in enumerate(escolha[1:7]):
    s = salva(mid, f'a{i}', 760); z = salva(mid, f'a{i}-zoom', 2000)
    gal.append(f'<button type="button" data-zoom="{z}" data-alt="{e(tema(m))}" aria-label="Ampliar o mapa {e(tema(m))}"><img src="{s}" alt="" loading="lazy"><small><b>{e(mat)}</b>{e(tema(m))}</small></button>')
maior = max(len(ms) for _, ms in materias)
barras = ''.join(f'<li><span class="nome"><i style="--w:{len(ms) / maior * 100:.1f}%"></i><span>{e(nome)}</span></span><b>{len(ms)}</b></li>' for nome, ms in materias)

autor = KITS / 'site' / 'assets' / 'autor.webp'
if autor.exists(): shutil.copy(autor, dest / 'assets' / 'autor.webp')
else: print('! falta kits/site/assets/autor.webp (foto do autor, fora do git)')

valor = a.preco.replace('.', '').replace(',', '.')
trocas = {
    'SIGLA': e(c['sigla']), 'CONCURSO': e(c['concurso']), 'BANCA': e(c['banca']), 'TOTAL': str(total),
    'MATERIAS_N': str(len(materias)), 'PRECO': e(a.preco), 'VALOR': valor, 'CHECKOUT': a.checkout, 'PIXEL': a.pixel,
    'KIT_URL': c['kit'], 'RODAPE': e(c['rodape']), 'LEQUE': leque, 'DENTRO': dentro, 'GALERIA': ''.join(gal), 'BARRAS': barras,
    # Pack que não cobre o edital todo (tem 'cobertura' própria): o título e a descrição não dizem "edital inteiro".
    'H1_FIM': 'do edital <em>tema por tema</em>' if c.get('cobertura') else 'do edital <em>inteiro</em>',
    'H2_MAT': 'As matérias do pack, <em>tema por tema</em>' if c.get('cobertura') else 'Todas as matérias, <em>tema por tema</em>',
    'DESC_DE': 'do edital' if c.get('cobertura') else 'de todo o edital',
    'COBERTURA': e(c.get('cobertura', f'Sim. São {total} mapas cobrindo as {len(materias)} matérias do edital, na ordem em que aparecem nele.')),
}
t = (KITS / 'site' / 'mapas.html').read_text('utf8')
for k, v in trocas.items(): t = t.replace('{{' + k + '}}', v)
assert '{{' not in t, [x for x in t.split('{{')[1:]][:3]
(dest / 'index.html').write_text(t, 'utf8')
print('ok', dest, total, 'mapas', len(materias), 'matérias ·', sum(f.stat().st_size for f in (dest / 'assets').iterdir()) // 1024, 'kB de imagens')
