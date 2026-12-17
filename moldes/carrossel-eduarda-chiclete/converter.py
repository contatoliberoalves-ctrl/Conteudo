#!/usr/bin/env python3
"""Converte os posts dos moldes antigos da Eduarda (Pop, Diva, Carrossel Eduarda e Post Eduarda) para o
Carrossel Eduarda Chiclete. Os textos são copiados como estão; só muda a marcação (==x== e *x* viram {x})
e o tipo de slide. Posts já presentes em dados.json (mesmo id) são mantidos como estão (ajuste manual vence).
Uso: python3 converter.py   (reescreve dados.json, acrescentando os que faltam)"""
import json, re, pathlib
R = pathlib.Path(__file__).parent
M = R.parent

def mk(s):
    if s is None: return None
    if isinstance(s, list): return '\n'.join(mk(x) for x in s)
    s = re.sub(r'==(.+?)==', r'{\1}', s)
    s = re.sub(r'(?<!\*)\*(?!\*)([^*]+?)(?<!\*)\*(?!\*)', r'{\1}', s)
    s = s.replace('✦', '(*)')
    return s

def limpa(d): return {k: v for k, v in d.items() if v not in (None, '', [], {})}

CICLO = ['creme', 'rosa', 'creme', 'vinho', 'blush', 'creme', 'rosa', 'vinho']

def conv_pop(s, i, n_item):
    t = s['tipo']; K = mk(s.get('kicker'))
    if t.startswith('capa'):
        tit = s.get('titulo')
        if t == 'capaDiario':
            tit = mk(s.get('pre')) + '\n{' + ' '.join(s['titulo']) + '}'
        if t == 'capaD':
            K = K or mk(s.get('selo'))
            if s.get('variante') == 'vs': tit = f"{mk(s.get('a'))} {{ou}} {mk(s.get('b'))}"
            elif s.get('variante') == 'numero': tit = f"{s.get('numero')} {mk(s.get('titulo'))}"
        foto = s.get('foto')
        if foto and foto.endswith('-recorte.png'): foto = foto.replace('-recorte.png', '.jpg')
        return limpa({'tipo': 'capa', 'fundo': 'creme' if foto else 'rosa', 'foto': foto, 'kicker': K, 'titulo': mk(tit),
                      'texto': mk(s.get('texto')), 'itens': [mk(x) for x in s.get('itens', [])] or None})
    if t == 'texto':
        corpo = mk(s.get('caixa') or s.get('texto'))
        d = {'tipo': 'texto', 'kicker': K, 'titulo': mk(s.get('titulo'))}
        if s.get('destaque'): d['nota'] = corpo; d['notaCheia'] = True
        else: d['texto'] = corpo
        return limpa(d)
    if t == 'lista':
        it = [mk(x) for x in s.get('itens', [])]
        if s.get('contagem'): it = [f"{x} · {{{c}}}" for x, c in zip(it, s['contagem'])]
        return limpa({'tipo': 'lista', 'kicker': K, 'titulo': mk(s.get('titulo')), 'texto': mk(s.get('subtitulo')), 'itens': it})
    if t == 'item':
        return limpa({'tipo': 'item', 'numero': n_item, 'fala': mk(s.get('fala')), 'titulo': mk(s.get('titulo')), 'texto': mk(s.get('texto')), 'tags': s.get('tags')})
    if t == 'caso':
        return limpa({'tipo': 'caso', 'numero': s['numero'], 'texto': mk(s['texto']), 'pergunta': s.get('pergunta')})
    if t == 'gabarito':
        ini = int(s['contagem'][0]) - 1 if s.get('contagem') else 0
        return limpa({'tipo': 'gabarito', 'kicker': K, 'titulo': mk(s.get('titulo')), 'itens': [mk(x) for x in s['itens']], 'inicio': ini})
    if t == 'oab':
        return limpa({'tipo': 'gabarito', 'kicker': 'já caiu na OAB', 'titulo': mk(s.get('titulo')),
                      'itens': [f"**{x['exame']} Exame:** {mk(x['texto'])}" for x in s['itens']], 'texto': mk(s.get('texto'))})
    if t == 'dm':
        m = s['msgs']
        return limpa({'tipo': 'pergunta', 'kicker': K, 'titulo': mk(s.get('titulo')), 'fala': mk(m[0]), 'resposta': mk(m[1]) if len(m) > 1 else None, 'nota': s.get('nota')})
    if t == 'cta':
        return limpa({'tipo': 'cta', 'kicker': K, 'titulo': mk(s.get('titulo')), 'texto': mk(' '.join(x for x in [s.get('sub'), s.get('texto')] if x)),
                      'botao': mk(s.get('botao')), 'foto': s.get('foto')})
    if t == 'legenda':
        em = ' ' + ' '.join(s['emojis']) if s.get('emojis') else ''
        return limpa({'tipo': 'foto', 'foto': s['foto'], 'fotoPos': s.get('fotoPos'), 'legenda': mk(s['texto']) + em})
    if t == 'pergunta':
        return limpa({'tipo': 'destaque', 'fundo': 'rosa', 'titulo': mk(s['titulo']), 'texto': mk(s.get('texto'))})
    if t == 'compara':
        a, b = s['colunas']
        return limpa({'tipo': 'compara', 'kicker': K, 'titulo': mk(s['titulo']), 'a': {'titulo': mk(a['titulo']), 'itens': [mk(x) for x in a['itens']]}, 'b': {'titulo': mk(b['titulo']), 'itens': [mk(x) for x in b['itens']]}})
    if t == 'destaque':
        return limpa({'tipo': 'destaque', 'titulo': mk(s['titulo']), 'texto': mk(s.get('texto'))})
    if t == 'dica':
        return limpa({'tipo': 'texto', 'titulo': mk(s.get('titulo')), 'texto': mk(' '.join(x for x in [s.get('sub'), s.get('texto')] if x))})
    raise ValueError(t)

def conv_diva(s, i):
    t = s['tipo']; K = mk(s.get('kicker'))
    if t in ('capaDiva', 'capaLimpa', 'capaLista'):
        return limpa({'tipo': 'capa', 'fundo': 'creme' if s.get('foto') else 'rosa', 'foto': s.get('foto'), 'fotoPos': s.get('fotoPos'), 'kicker': K,
                      'titulo': mk(s['titulo']), 'itens': [mk(x) for x in s.get('itens', [])] or None, 'texto': mk(s.get('texto'))})
    if t == 'texto': return limpa({'tipo': 'texto', 'kicker': K, 'titulo': mk(s['titulo']), 'texto': mk(s.get('caixa'))})
    if t == 'dado': return limpa({'tipo': 'dado', 'kicker': K, 'numero': s['numero'], 'titulo': mk(s['titulo']), 'texto': mk(s.get('caixa'))})
    if t == 'lista':
        it = [mk(x) for x in s['itens']]
        if s.get('contagem'): it = [f"{x} · {{{c}}}" for x, c in zip(it, s['contagem'])]
        return limpa({'tipo': 'lista', 'titulo': mk(s['titulo']), 'itens': it})
    if t == 'cta': return limpa({'tipo': 'cta', 'titulo': mk(s['titulo']), 'texto': mk(s.get('texto')), 'botao': mk(s.get('botao'))})
    raise ValueError(t)

def fundos(slides):
    k = 0
    for s in slides:
        if 'fundo' in s: continue
        if s['tipo'] == 'cta': s['fundo'] = 'vinho'; continue
        s['fundo'] = CICLO[k % len(CICLO)]; k += 1
    return slides

def main():
    atual = json.loads((R / 'dados.json').read_text()) if (R / 'dados.json').exists() else []
    ids = {p['id'] for p in atual}
    novos = []
    for p in json.loads((M / 'carrossel-eduarda-pop/dados.json').read_text()):
        if p['id'] in ids or p['id'].replace('-blocos', '') in ids: continue
        n = 0; sl = []
        for i, s in enumerate(p['slides']):
            if s['tipo'] == 'item': n += 1
            sl.append(conv_pop(s, i, n))
        novos.append({'id': p['id'], 'titulo': p['titulo'], 'origem': f"carrossel-eduarda-pop/{p['id']}", 'slides': fundos(sl)})
    for p in json.loads((M / 'carrossel-eduarda-diva/dados.json').read_text()):
        if p['id'] in ids: continue
        novos.append({'id': p['id'], 'titulo': p['titulo'], 'origem': f"carrossel-eduarda-diva/{p['id']}", 'slides': fundos([conv_diva(s, i) for i, s in enumerate(p['slides'])])})
    (R / 'dados.json').write_text(json.dumps(atual + novos, ensure_ascii=False, indent=1) + '\n')
    print(len(atual), 'mantidos,', len(novos), 'convertidos')

if __name__ == '__main__': main()
