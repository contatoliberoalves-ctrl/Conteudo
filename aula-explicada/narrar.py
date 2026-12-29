"""Narração da explicação integral (ElevenLabs). Uso: python3 narrar.py [--texto] [aula ...]
Grava audio/<aula>/<n>.mp3 (fora do git) e pula o que já existe. --texto só mostra o texto falado."""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from num2words import num2words
AQUI = os.path.dirname(os.path.abspath(__file__)); VOZ = 'Qrdut83w0Cr152Yb4Xn3'
ROM = {'I':1,'II':2,'III':3,'IV':4,'V':5,'VI':6,'VII':7,'VIII':8,'IX':9,'X':10,'XI':11,'XII':12}
SIGLAS = {'CIDH':'cê i dê agá','CADH':'cê á dê agá','OEA':'ó é á','LBI':'éle bê i','CDPD':'cê dê pê dê','DIPr':'dipri','ADCT':'á dê cê tê','ADPF':'á dê pê éfe','ADO':'á dê ó','ADC':'á dê cê','ADI':'á dê i','ADIs':'á dê is','AGU':'á gê ú','OIT':'ó i tê','DRCI':'dê erre cê i','RISTJ':'Regimento Interno do STJ','MJSP':'Ministério da Justiça','CF':'Constituição Federal','ECA':'éca','PM':'pê eme','MP':'Ministério Público','DH':'direitos humanos','RG':'repercussão geral','EC':'Emenda Constitucional','DF':'Distrito Federal','MI':'mandado de injunção','LGBTQIAP+':'éle gê bê tê quê i á pê mais','TAC':'táqui','IDH':'i dê agá','REsp':'recurso especial','SP':'São Paulo','SUS':'sús','RJ':'Rio de Janeiro','PA':'Pará','PR':'Paraná','RO':'Rondônia'}
n = lambda s, **k: num2words(int(s), lang='pt_BR', **k).replace(',', '')
def fala(t):
    t = t.replace('**', '').replace('“', '').replace('”', '').replace('"', '').replace('\u00a0', ' ')
    t = re.sub(r'\b[Aa]rts\.', 'artigos', t); t = re.sub(r'\b[Aa]rt\.', 'artigo', t); t = re.sub(r'\b[Ii]nc\.', 'inciso', t)
    t = t.replace('e/ou', 'ou').replace(' + ', ' e ').replace('§§', 'parágrafos').replace('§', 'parágrafo'); t = re.sub(r'\bn[º°]s?\s*', 'número ', t); t = t.replace('c/c', 'combinado com').replace('Min.', 'Ministro').replace('Rel.', 'Relator')
    t = re.sub(r'\b(\d{1,2})/(\d{1,2})/(\d{4})\b', lambda m: f"{n(m[1])} de {['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][int(m[2])-1]} de {n(m[3])}", t)
    t = re.sub(r'\b(\d{1,3})/(\d{2})\b', lambda m: f"{n(m[1])} de {n(('19' if int(m[2]) > 50 else '20') + m[2])}", t)
    t = re.sub(r'(?<=[\dC])/(?=\d{4}\b)', ' de ', t)
    t = re.sub(r'\b((?:[Ii]ncisos?|no|artigo \d+[º°]?,?|e|,) )([IVX]+)\b', lambda m: m[1] + (n(ROM[m[2]]) if m[2] in ROM else m[2]), t)
    t = re.sub(r'(\d+)[º°]', lambda m: n(m[1], to='ordinal'), t); t = re.sub(r'(\d+)ª', lambda m: re.sub(r'o\b', 'a', n(m[1], to='ordinal')), t)
    t = re.sub(r'(\d+),(\d+)\s*%', lambda m: f'{n(m[1])} vírgula {n(m[2])} por cento', t).replace('%', ' por cento')
    t = re.sub(r'\d{1,3}(?:\.\d{3})+', lambda m: n(m[0].replace('.', '')), t); t = re.sub(r'\d+', lambda m: n(m[0]), t)
    for k in sorted(SIGLAS, key=len, reverse=True): t = re.sub(r'(?<![\w])' + re.escape(k) + r'(?![\w])', SIGLAS[k], t)
    return re.sub(r'\s*/\s*', ' ou ', t).replace('≠', 'diferente de')
def grava(j):
    d, s = j; f = f'{AQUI}/audio/{d}/{s["n"]}.mp3'
    if os.path.exists(f): return 0
    txt = '\n\n'.join(s['integral'])  # sem o título: ele já está na tela e gastaria créditos
    for _ in range(4):
        r = subprocess.run(['curl', '-s', '--max-time', '100', '-o', f + '.tmp', '-w', '%{http_code}', f'https://api.elevenlabs.io/v1/text-to-speech/{VOZ}?output_format=mp3_44100_64', '-H', 'xi-api-key: x', '-H', 'content-type: application/json', '-d', json.dumps({'text': fala(txt), 'model_id': 'eleven_flash_v2_5', 'language_code': 'pt'})], capture_output=True, text=True)
        if r.stdout == '200': os.replace(f + '.tmp', f); return 1
        if r.stdout != '429': break
        import time; time.sleep(6)
    print('ERRO', d, s['n'], r.stdout, open(f + '.tmp', errors='ignore').read()[:200]); return 0
if __name__ == '__main__':
    so = '--texto' in sys.argv; aulas = [a for a in sys.argv[1:] if a[0] != '-'] or [a['id'] for a in json.load(open(f'{AQUI}/aulas/indice.json'))]
    J = [(d, s) for d in aulas for s in json.load(open(f'{AQUI}/aulas/{d}.json'))['slides']]
    if so: print('\n'.join(f'[{d} {s["n"]}] ' + fala(' '.join(s['integral'])) for d, s in J))
    else:
        for d in aulas: os.makedirs(f'{AQUI}/audio/{d}', exist_ok=True)
        with ThreadPoolExecutor(4) as p: print('gravados', sum(p.map(grava, J)))
