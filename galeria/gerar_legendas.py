# Uso: python3 galeria/gerar_legendas.py [--aplicar] [molde ...]  (sem --aplicar só mostra as legendas dos moldes indicados).
# Gera legendas (sem emojis, até 5 hashtags) para posts de feed sem "legenda", a partir do conteúdo do post.
import json, re, sys
from pathlib import Path
R = Path('/home/user/Conteudo/moldes')
def limpa(s):
    if isinstance(s, list): s = ' '.join(limpa(x) for x in s)
    s = str(s or '').replace('-\n', '-')
    s = re.sub(r'\[\[|\]\]|\{\{|\}\}|==|\*\*|~~', '', s)
    s = re.sub(r'(?<!\w)\*([^*]+)\*', r'\1', s)
    s = s.replace('{', '').replace('}', '').replace('\n', ' ')
    s = re.sub(r'[\U0001F000-\U0001FFFF☀-➿️]', '', s)
    return re.sub(r'\s+', ' ', s).strip()
def frase(s):
    s = limpa(s)
    return s if not s or s[-1] in '.?!:' else s + '.'
EMO = lambda s: s
TAGS = {
 '@constitucionalgabaritado': '#direitoconstitucional #oab #segundafase #examedeordem #constitucionalgabaritado',
 '@liberofilho': '#oab #direitoconstitucional #examedeordem #concursos #liberofilho',
 '@concursocomlibero': '#concursopublico #concurseiros #concursos #estudos #concursocomlibero',
 '@eticagabaritadanaoba': '#eticaoab #oab #primeirafase #examedeordem #estatutodaoab',
 'Eduarda': '#direitocivil #oab #segundafase #examedeordem #advocacia',
 'Argumenta': '#provadiscursiva #discursivas #concursos #oab #argumentacao',
 'Cartório': '#cartorio #registrocivil #curralqueimado #petrolina #pernambuco',
 'Renato': '#interpretacaobiblica #biblia #estudobiblico #teologia #palavradedeus',
}
CTA = {
 '@constitucionalgabaritado': 'Salva pra revisar e manda pra quem tá estudando com você.',
 '@liberofilho': 'Salva esse post e me conta nos comentários o que você achou.',
 '@concursocomlibero': 'Salva pra revisar e marca quem vai prestar com você.',
 '@eticagabaritadanaoba': 'Salva pra revisar antes da prova e manda pra quem tá estudando Ética.',
 'Eduarda': 'Salva pra revisar e manda pra quem vai fazer Civil.',
 'Argumenta': 'Salva e treina a sua próxima resposta com esse método.',
 'Cartório': 'Ficou com dúvida? Chama o cartório no direct ou no WhatsApp.',
 'Renato': 'Salva e compartilha com quem quer estudar a Bíblia com método.',
}
def perfil(m):
    p = json.load(open(R / m / 'molde.json')).get('perfil', '')
    for k in TAGS:
        if k.split('@')[-1].lower() in p.lower() or k.lower() in p.lower(): return k
    if 'cart' in m: return 'Cartório'
    return '@liberofilho'
TIT = ('titulo', 'title', 'manchete', 'chamada', 'frase', 'pergunta', 'name')
def capa_txt(p, sl):
    for k in ('destaque',):
        if p.get(k): return limpa([p.get('apoio', ''), p[k]])
    s0 = sl[0] if sl else {}
    if s0.get('numero') and s0.get('titulo'): return limpa(s0['numero']) + ' ' + limpa(s0['titulo']).lower()
    for k in ('titulo', 'title', 'manchete', 'chamada', 'frase', 'cima'):
        if s0.get(k): return limpa(s0[k]) + (' ' + limpa(s0['baixo']) if k == 'cima' and s0.get('baixo') else '')
    if s0.get('blocos'): return limpa(' '.join(b['texto'] for b in s0['blocos']))
    if s0.get('elementos'): return limpa(' '.join(e.get('texto', '') for e in s0['elementos'] if e.get('texto')))
    for k in ('manchete', 'chamada', 'frase', 'linhas'):
        if p.get(k): return limpa(p[k])
    return limpa(p.get('titulo') or p.get('name') or '')
def topicos(sl):
    out = []
    for s in sl[1:]:
        t = s.get('tipo') or s.get('type') or ''
        if t in ('cta', 'capa', 'cover'): continue
        h = s.get('titulo') or s.get('title') or s.get('kicker')
        if not h and s.get('blocos'): h = s['blocos'][0]['texto']
        if not h and s.get('elementos'): h = next((e.get('texto') for e in s['elementos'] if e.get('texto')), '')
        h = limpa(h).rstrip(':')
        if h and len(h) < 70 and h not in out and not re.match(r'^(Dica de ouro|Ficou alguma)', h): out.append(h)
    return out[:7]
TXT = ('texto', 'text', 'sub', 'traducao', 'resumo', 'caso', 'legenda')
def primeiro_texto(sl, pular=1):
    for s in sl[pular:]:
        if (s.get('tipo') or s.get('type')) in ('cta',): continue
        for k in TXT:
            v = s.get(k)
            if isinstance(v, list): v = v[0] if v and isinstance(v[0], str) else None
            if isinstance(v, str) and len(limpa(v)) > 40 and not re.search(r'^\(|Assinale|alternativa|^[a-e]\)', limpa(v)): return corta(limpa(v))
        if s.get('blocos') and len(s['blocos']) > 1: return corta(limpa(s['blocos'][1]['texto']))
    return ''
def corta(t, n=260):
    if len(t) <= n: return frase(t)
    m = [x.end() for x in re.finditer(r'[.!?](\s|$)', t[:n])]
    return t[:m[-1]].strip() if m else frase(t[:n].rsplit(' ', 1)[0])
def lista_ok(tp):
    tp = [t for t in tp if len(t) >= 10]
    return 'No carrossel:\n' + '\n'.join(tp) if len(tp) >= 3 else ''
def generico(m, p):
    k = perfil(m); sl = p.get('slides') or p.get('telas') or []
    cap = capa_txt(p, sl); tp = topicos(sl)
    if m == 'post-libero': cap = limpa(p.get('linhas') or p.get('titulo'))
    tit = re.sub(r'\s*\(?(pdf|apostila)\)?|:?\s*comente.*$', '', limpa(str(p.get('titulo', '')).split(' · ')[0]), flags=re.I).strip()
    if tit and (len(cap) < 25 or cap.lower().rstrip('?.!') in tit.lower()): cap = tit
    partes = [frase(cap)]
    corpo = primeiro_texto(sl) if len(sl) > 1 else ''
    if not corpo:
        for kk in ('sub', 'texto'):
            if p.get(kk): corpo = corta(limpa(p[kk])); break
    partes += [corpo, lista_ok(tp) if len(sl) > 2 else '']
    cta = CTA[k]
    bot = next((x.get('botao') or (('Comenta ' + x['comenta'] + ' ' + x.get('comentaTexto', '')) if x.get('comenta') else '') for x in sl[::-1] if x.get('botao') or x.get('comenta')), '')
    if p.get('hashtag'): cta = f"Comenta {p['hashtag']} que eu te mando."
    elif p.get('comenta'): cta = frase(f"Comenta {p['comenta']} {p.get('comentaTexto', '')}")
    elif bot: cta = frase(limpa(bot))
    partes += [cta, TAGS[k]]
    return '\n\n'.join(x for x in partes if x)
def explicativo(p):
    cap = limpa([p.get('apoio', ''), p.get('destaque', '')])
    tp = topicos([{}] + p['slides'])
    corpo = primeiro_texto(p['slides'], 0)
    dica = next((limpa(x['texto']) for x in p['slides'] if x.get('_tipo') == 'dica'), '')
    corpo = '\n\n'.join(x for x in [corpo, lista_ok(tp), ('Dica de ouro: ' + corta(dica, 240)) if dica else ''] if x)
    n = p.get('noticia')
    ini = frase(cap) + (f"\n\nNotícia de {n['data']} ({n['veiculo']}), explicada pra sua prova." if n else '')
    return '\n\n'.join(x for x in [ini, corpo, 'Salva pra revisar e manda pra quem tá estudando com você.', '#direitoconstitucional #oab #concursos #stf #constitucionalgabaritado'] if x)
def infinito(p):
    s0 = p['slides'][0]
    tp = topicos(p['slides'])
    return '\n\n'.join(x for x in [frase(s0.get('title')) + (' ' + frase(s0['sub']) if s0.get('sub') else ''),
        primeiro_texto(p['slides']), lista_ok(tp), 'Salva pra revisar e manda pra quem tá estudando com você.',
        '#direitoconstitucional #oab #concursos #examedeordem #constitucionalgabaritado'] if x)
def macete(p):
    c = p['slides'][0]; sig = c.get('sigla', ''); nomes = c.get('nomes', []); ped = c.get('pedacos', [])
    linhas = '\n'.join(f'{a} = {b}' for a, b in zip(ped, nomes))
    return '\n\n'.join(x for x in [f"Macete {sig}: {limpa(c.get('titulo'))}.", linhas, (limpa(c['artigo']) + ('' if 'CF' in c['artigo'] else ', CF/88') + '.') if c.get('artigo') else '',
        'Salva pra revisar e testa: consegue falar todos sem olhar?', '#direitoconstitucional #macete #oab #concursos #constitucionalgabaritado'] if x)
def plantao(p):
    linhas = ''
    if p.get('etapas'):
        linhas = '\n'.join(f"{i}. {e['nome']}{' (' + e['quorum'] + ')' if e.get('quorum') else ''}: {limpa(e['resumo'])}" for i, e in enumerate(p['etapas'], 1))
    else:
        tp = topicos(p['slides']); linhas = '\n\n'.join(x for x in [primeiro_texto(p['slides']), lista_ok(tp)] if x)
    return '\n\n'.join(x for x in [frase(p['titulo']), linhas, 'Salva pra revisar e manda pra quem tá estudando com você.',
        '#direitoconstitucional #oab #concursos #congressonacional #constitucionalgabaritado'] if x)
def estrutura(p):
    peca = limpa(p['titulo'])
    tp = '\n'.join(f'{i}. {limpa(t)}' for i, t in enumerate(p.get('topicos', []), 1))
    return '\n\n'.join(x for x in [f'Estrutura de {peca} para a 2ª fase da OAB.', f"Endereçamento: {limpa(p.get('enderecamento'))}.", 'Tópicos:\n' + tp,
        'Salva pra consultar quando for treinar e manda pra quem vai fazer Constitucional.', '#oab #segundafase #direitoconstitucional #pecaprocessual #examedeordem'] if x)
def treino(p):
    ch = frase(p.get('chamada', ''))
    tipo = 'Caso autoral' if p.get('tipo') == 'autoral' else 'Enunciado de prova da OAB'
    return '\n\n'.join(x for x in [f'Qual é a peça? {ch}', f'{tipo}. Lê o caso com calma, arrasta até o fim e responde nos comentários qual peça você faria.',
        'Salva pra treinar de novo depois.', '#oab #segundafase #direitoconstitucional #qualeapeca #examedeordem'] if x)
ESP = {'carrossel-explicativo': explicativo, 'carrossel-infinito': infinito, 'cg-macete': macete, 'cg-plantao': plantao,
       'estrutura-de-pecas': estrutura, 'treino-de-pecas': treino}
MAO = {'iphones-do-senado', 'ultimo-dia-repescagem-oab48', 'quanto-ganha-deputado-federal', 'etica-temas-1fase', 'teclas-oab-treino', 'teclas-oab-sorte', 'teclas-oab-vermelhinha', 'nao-temas-cre-somente', 'controle-nunca-mais-erre'}
MOLDES = list(ESP) + ['carrossel-libero', 'post-libero', 'carrossel-nativo', 'concurso-libero', 'concurso-nativo', 'concursocomlibero',
  'carrossel-etica', 'carrossel-eduarda-pop', 'carrossel-eduarda-diva', 'carrossel-eduarda', 'post-eduarda', 'argumenta-libero',
  'cartorio-pauta', 'cartorio-amigo-carrossel', 'cartorio-amigo-post', 'cartorio-carrossel', 'cartorio-post', 'renato-carrossel']
if __name__ == '__main__':
    aplicar = '--aplicar' in sys.argv; amostra = [a for a in sys.argv[1:] if not a.startswith('--')]
    for m in MOLDES:
        f = R / m / 'dados.json'; d = json.load(open(f)); n = 0
        for p in d:
            if p.get('legenda') and p['id'] in MAO: continue
            leg = (ESP.get(m) or (lambda p: generico(m, p)))(p)
            leg = leg[0].upper() + leg[1:]
            partes = leg.rsplit('\n\n', 1)
            extra = len(re.findall(r'#\w', partes[0]))
            if extra: partes[1] = ' '.join(partes[1].split()[:5 - extra]); leg = '\n\n'.join(partes)
            leg = leg.strip()
            leg = re.sub(r'\n{3,}', '\n\n', leg).replace(' — ', ', ').replace('—', ',')
            if m in amostra: print(f'--- {m}/{p["id"]}\n{leg}\n')
            if aplicar: p['legenda'] = leg; n += 1
        if aplicar and n:
            json.dump(d, open(f, 'w'), ensure_ascii=False, indent=2); open(f, 'a').write('\n'); print(m, n)
