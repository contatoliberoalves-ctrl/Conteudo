#!/usr/bin/env python3
"""Gera src/jogos.json com o material dos jogos da área do aluno, copiado (sem reescrever) dos posts já
publicados da Eduarda em moldes/carrossel-eduarda-pop/dados.json:
- pecas: os 15 casos autorais ("Qual a medida judicial cabível?") com a peça e o fundamento do gabarito;
- mitos: as frases de "Adoção: mito ou verdade?" com a resposta e o artigo do ECA.
As 8 afirmações do teste da página inicial (QS em src/paginas.js) entram nos jogos de mito/verdade direto pelo JS.
Uso: python3 jogos.py"""
import json, re, pathlib
R = pathlib.Path(__file__).parent
POP = json.loads((R.parent.parent / 'moldes/carrossel-eduarda-pop/dados.json').read_text())
post = {p['id']: p for p in POP}
limpa = lambda s: re.sub(r'==|\{|\}', '', s)

casos = [s for s in post['15-casos-autorais-civil']['slides'] if s['tipo'] == 'caso']
gab = [x for s in post['gabarito-15-casos-autorais']['slides'] if s['tipo'] == 'gabarito' for x in s['itens']]
assert len(casos) == len(gab) == 15
pecas = []
for c, g in zip(sorted(casos, key=lambda s: s['numero']), gab):
    nome, fund = g.split('\n', 1)
    pecas.append({'n': c['numero'], 'caso': c['texto'], 'pergunta': c.get('pergunta') or 'Qual a medida judicial cabível?',
                  'peca': nome.strip('*'), 'fund': fund})

mitos = []
for s in post['adocao-mito-verdade-capa-foto']['slides']:
    if s['tipo'] == 'texto' and s.get('kicker', '').startswith('“'):
        mitos.append({'tema': 'ECA · Adoção', 'frase': s['kicker'].strip('“”'), 'r': 'Verdade' in s['titulo'], 'c': s['caixa']})
assert len(mitos) == 5

(R / 'src/jogos.json').write_text(json.dumps({'pecas': pecas, 'mitos': mitos}, ensure_ascii=False, indent=1) + '\n')
print(len(pecas), 'casos,', len(mitos), 'mitos')
