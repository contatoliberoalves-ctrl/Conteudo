"""Lugares bíblicos (OpenBible Geocoding, CC BY) com nome em português tirado da própria Bíblia Livre."""
import pickle, collections, difflib, unicodedata, re, regex, json
from comum import *
textos, orig, alin, tradu = pickle.load(open(FONTES / 'base.pkl', 'rb'))
ix = {o: i for i, o in enumerate(OSIS)}
sem = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalpha())
norm = lambda s: re.sub(r'(.)\1', r'\1', sem(s).replace('ph', 'f').replace('th', 't').replace('sh', 's').replace('ch', 'qu').replace('k', 'c').replace('z', 's').replace('y', 'i').replace('j', 'i').replace('h', ''))
CAP = regex.compile(r"\p{Lu}[\p{L}]+(?:[- ](?:de |do |da )?\p{Lu}[\p{L}]+)*")
glob = collections.Counter(w for (v, l, c), vs in textos.items() if v == 'blj' for t in vs.values() for w in set(CAP.findall(t)))
FIXO = {'Red Sea': 'Mar Vermelho', 'Salt Sea': 'Mar Morto', 'Dead Sea': 'Mar Morto', 'Great Sea': 'Mar Mediterrâneo', 'Sea of Galilee': 'Mar da Galileia', 'Mount Sinai': 'Monte Sinai', 'Mount of Olives': 'Monte das Oliveiras', 'Jordan River': 'Rio Jordão', 'Jordan': 'Rio Jordão', 'Jerusalem': 'Jerusalém', 'Garden of Eden': 'Éden', 'Nile': 'Nilo', 'Euphrates': 'Eufrates', 'Ur': 'Ur dos Caldeus', 'Egypt': 'Egito', 'Shechem': 'Siquém', 'Jericho': 'Jericó', 'Bethlehem': 'Belém', 'Mount Carmel': 'Monte Carmelo', 'Mount Tabor': 'Monte Tabor', 'Mount Nebo': 'Monte Nebo', 'Mount Hermon': 'Monte Hermom', 'Mount Zion': 'Monte Sião', 'Zion': 'Sião', 'Haran': 'Harã', 'Greece': 'Grécia', 'Crete': 'Creta', 'Cyprus': 'Chipre', 'Israel': 'Israel', 'Rome': 'Roma', 'Assyria': 'Assíria', 'Babylon': 'Babilônia', 'Philistia': 'Filístia', 'Philippi': 'Filipos', 'Corinth': 'Corinto', 'Ephesus': 'Éfeso', 'Athens': 'Atenas', 'Tarsus': 'Tarso', 'Tyre': 'Tiro', 'Sidon': 'Sidom', 'Damascus': 'Damasco', 'Dan': 'Dã', 'Edom': 'Edom', 'Moab': 'Moabe', 'Ammon': 'Amom', 'Cush': 'Cuxe', 'Media': 'Média', 'Asia': 'Ásia', 'Spain': 'Espanha', 'Judah': 'Judá', 'Mount Moriah': 'Monte Moriá', 'Moriah': 'Moriá', 'Siloam': 'Siloé', 'Golgotha': 'Gólgota', 'Gethsemane': 'Getsêmani', 'Kidron': 'Cedrom', 'Upper Egypt': 'Alto Egito', 'Sea of the Arabah': 'Mar Morto', 'Mount Gerizim': 'Monte Gerizim', 'Mount Ebal': 'Monte Ebal', 'Mount Horeb': 'Monte Horebe', 'Horeb': 'Horebe', 'City of David': 'Cidade de Davi', 'Negeb': 'Neguebe', 'Tigris': 'Tigre', 'Patmos': 'Patmos', 'Malta': 'Malta', 'Sodom': 'Sodoma', 'Hebron': 'Hebrom', 'Samaria': 'Samaria', 'Ai': 'Ai', 'On': 'Om (Heliópolis)', 'Arabia': 'Arábia', 'Lebanon': 'Líbano'}
FIXO.update({'Most Holy Place': 'Santo dos Santos', 'Holy Place': 'Lugar Santo', 'Shephelah': 'Sefelá', 'Beyond the River': 'Além do Rio', 'Jordan Valley': 'Vale do Jordão', 'Ethiopia': 'Etiópia', 'House of the Forest of Lebanon': 'Casa do Bosque do Líbano', 'Corner Gate': 'Porta da Esquina', 'Valley of Salt': 'Vale do Sal', 'Water Gate': 'Porta das Águas', 'Dung Gate': 'Porta do Esterco', 'East Gate': 'Porta Oriental', 'Fish Gate': 'Porta do Peixe', 'Horesh': 'Horesa', 'Sheep Gate': 'Porta das Ovelhas', 'Way of the Red Sea': 'Caminho do Mar Vermelho', 'City of Palms': 'Cidade das Palmeiras', 'Horse Gate': 'Porta dos Cavalos', 'Upper Pool': 'Tanque Superior', 'Lower Pool': 'Tanque Inferior', 'Old Pool': 'Tanque Velho', 'Washer’s Field': 'Campo do Lavandeiro', 'Zaphon': 'Zafom', 'Beautiful Gate': 'Porta Formosa', 'Beth-eked': 'Bete-Equede', 'Gate of Yeshanah': 'Porta Velha', 'King’s Highway': 'Estrada Real', 'King’s Valley': 'Vale do Rei', 'New Gate': 'Porta Nova', 'Tower of the Hundred': 'Torre dos Cem', 'Valley of Hamon-gog': 'Vale de Hamom-Gogue', 'Adramyttium': 'Adramítio', 'Brook of the Willows': 'Ribeiro dos Salgueiros', 'City of Salt': 'Cidade do Sal', 'Diviners’ Oak': 'Carvalho dos Adivinhos', 'North Gate': 'Porta do Norte', 'South Gate': 'Porta do Sul', 'West Gate': 'Porta do Oeste', 'Potsherd Gate': 'Porta dos Cacos', 'Rock of Escape': 'Rocha da Separação', 'Syrtis': 'Sirte', 'Valley of Decision': 'Vale da Decisão', 'Valley of Shittim': 'Vale de Sitim', 'Way of Holiness': 'Caminho Santo', 'Wildgoats’ Rocks': 'Rochas das Cabras Monteses', 'Fair Havens': 'Bons Portos', 'Second Quarter': 'Segundo Bairro', 'Chaldea': 'Caldeia', 'Gath': 'Gate', 'Suph': 'Sufe', 'Beeroth Bene-jaakan': 'Beerote-Bene-Jaacã', 'Straight Street': 'Rua Direita', 'Naamah': 'Naamá', 'Sea of Tiberias': 'Mar da Galileia'})
FORA = {'South', 'North', 'East', 'West'}
TIPO = {'settlement': 'cidade', 'region': 'região', 'river': 'rio', 'mountain': 'monte', 'valley': 'vale', 'body of water': 'águas', 'people group': 'povo', 'mountain range': 'serra', 'wadi': 'uádi', 'island': 'ilha', 'spring': 'fonte', 'natural area': 'área natural', 'mountain ridge': 'serra', 'well': 'poço', 'pool': 'tanque', 'gate': 'porta', 'campsite': 'acampamento', 'district in settlement': 'bairro', 'structure': 'construção', 'road': 'estrada', 'field': 'campo', 'hill': 'colina', 'rock': 'rocha', 'altar': 'altar', 'garden': 'jardim', 'tree': 'árvore', 'fortification': 'fortaleza', 'special': 'lugar', 'hall': 'salão', 'ford': 'vau', 'cliff': 'penhasco', 'promontory': 'cabo', 'room': 'sala', 'canal': 'canal', 'mountain pass': 'desfiladeiro', 'stone heap': 'monte de pedras', 'forest': 'floresta'}
out = []; semnome = 0
for l in open(FONTES / 'ancient.jsonl'):
    a = json.loads(l); en = re.sub(r' \d+$', '', a['friendly_id'])
    vs = sorted({ix[o] * 1000000 + int(c) * 1000 + int(v) for o, c, v in (x['osis'].split('.')[:3] for x in a.get('verses', []) if x['osis'].count('.') >= 2 and x['osis'].split('.')[0] in ix)})
    ids = [r for i in a.get('identifications', []) for r in (i.get('resolutions') or [])]
    r = next((r for r in ids if r.get('lonlat')), None)
    if not r or not vs or en in FORA: continue
    lon, lat = map(float, r['lonlat'].split(',')); 
    c = collections.Counter()
    for v in vs:
        for w in set(CAP.findall(textos['blj', IDS[v // 1000000], v // 1000 % 1000].get(v % 1000, ''))):
            for p in {w, *re.split(r'[ -]', w)}: c[p] += 1
    miolo = re.sub(r'^(Mount|Valley of|Sea of|Brook|Wilderness of|Waters of|Plain of|Pool of|Tower of|Gate of|Land of|City of|River|Field of|Hill of|Forest of|Ford of|Ascent of|Oak of|Spring of) (the )?', '', en)
    best, bs = None, 0
    for w, q in c.items():
        if len(w) < 2: continue
        s = difflib.SequenceMatcher(None, norm(miolo), norm(w)).ratio() * .8 + .2 * q / len(vs)
        if s > bs: best, bs = w, s
    nome = FIXO.get(en) or (best if bs > .62 else None)
    if nome and not FIXO.get(en):
        for i, p in {'Mount': 'Monte', 'Valley of': 'Vale de', 'Brook': 'Ribeiro de', 'Wilderness of': 'Deserto de', 'Waters of': 'Águas de', 'Plain of': 'Planície de', 'Tower of': 'Torre de'}.items():
            if en.startswith(i) and not nome.startswith(p.split()[0]): nome = f'{p} {nome}'
    if not nome: semnome += 1; nome = en
    sc = (r.get('score') or {}).get('time_total') or a['identifications'][0].get('score', {}).get('time_total', 0)
    out.append([a['id'], nome, en, round(lon, 4), round(lat, 4), TIPO.get(a['types'][0], a['types'][0]), 3 if sc >= 700 else 2 if sc >= 350 else 1, vs])
out.sort(key=lambda x: -len(x[7]))
grava('lugares.json', out)
print(len(out), 'lugares;', semnome, 'sem nome em português'); print([(x[1], x[2], x[6]) for x in out[:70]]); import random; random.seed(2); print([(x[1], x[2], x[6]) for x in random.sample(out, 50)])
print(collections.Counter(x[5] for x in out).most_common(40), collections.Counter(x[6] for x in out))
