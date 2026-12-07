# Questões oficiais da OAB (1ª fase, FGV) nos dias de bateria e provas oficiais nos simulados.
# Fonte: cadernos de prova Tipo 1 e gabaritos definitivos publicados em https://oab.fgv.br (texto extraído por dados/fgv/).
# Chamado por gerar_cronograma.py; também gera supabase/006_questoes_oab.sql (atualiza o banco já semeado).
import json
from pathlib import Path

AQUI = Path(__file__).resolve().parent

# blocos de matéria da prova (conferidos nos Exames 38º a 47º: a ordem é a mesma em todos)
BLOCOS = [('Ética', 1, 8), ('Filosofia', 9, 10), ('Constitucional', 11, 16), ('Direitos Humanos', 17, 18), ('Eleitoral', 19, 20),
          ('Internacional', 21, 22), ('Financeiro', 23, 24), ('Tributário', 25, 29), ('Administrativo', 30, 34), ('Ambiental', 35, 36),
          ('Civil', 37, 42), ('ECA', 43, 44), ('CDC', 45, 46), ('Empresarial', 47, 50), ('Processo Civil', 51, 56), ('Penal', 57, 62),
          ('Processo Penal', 63, 68), ('Previdenciário', 69, 70), ('Trabalho', 71, 75), ('Processo do Trabalho', 76, 80)]
ORDEM = [m for m, _, _ in BLOCOS]

# exames usados nas baterias, do mais novo para o mais antigo (o primeiro dia de cada matéria recebe as mais recentes)
EXAMES = [47, 46, 44, 43, 41, 40, 39]

# quantas questões de cada matéria em cada dia (as 20 primeiras formam o bloco principal; o resto são extras)
QUOTAS = {
    '2026-12-14': [('Ética', 27)],
    '2026-12-15': [('Constitucional', 20)],
    '2026-12-16': [('Ética', 21)],
    '2026-12-17': [('Constitucional', 20)],
    '2026-12-18': [('Civil', 8), ('Penal', 8), ('Trabalho', 7), ('Administrativo', 7)],
    '2026-12-21': [('Penal', 15), ('Processo Penal', 15)],
    '2026-12-22': [('Civil', 28)],
    '2026-12-23': [('Processo Civil', 30)],
    '2026-12-26': [('Trabalho', 15), ('Processo do Trabalho', 15)],
    '2026-12-28': [('Administrativo', 15), ('Tributário', 15)],
    '2026-12-29': [('Empresarial', 14), ('CDC', 8), ('ECA', 8)],
    '2026-12-30': [('Direitos Humanos', 5), ('Eleitoral', 4), ('Internacional', 4), ('Financeiro', 4), ('Ambiental', 5),
                   ('Previdenciário', 4), ('Filosofia', 4)],
    '2027-01-02': [('Ética', 6), ('Constitucional', 2), ('Civil', 6), ('Processo Civil', 6), ('Penal', 5), ('Trabalho', 5)],
}

# simulados: provas oficiais completas (PDF da FGV) com o gabarito definitivo (* = anulada)
_G = json.loads((AQUI / 'questoes' / 'gabaritos-simulados.json').read_text('utf8'))
SIMULADOS = [
    {'numero': 1, 'exame': '38º', 'link': 'https://oab.fgv.br/arq/641/1180933_OABXXXVIII%20-%20Prova%20Tipo%201.pdf', 'gabarito': _G['38']},
    {'numero': 2, 'exame': '42º', 'link': 'https://oab.fgv.br/arq/645/402439_OAB%2042%20-%20ADVOGADO%20OAB(CNS01)%20Tipo%201.pdf', 'gabarito': _G['42']},
    {'numero': 3, 'exame': '45º', 'link': 'https://oab.fgv.br/arq/648/405589_ADVOGADO%20OAB(CNS01)%20Tipo%201.pdf', 'gabarito': _G['45']},
]


def materia(n):
    return next(m for m, a, b in BLOCOS if a <= n <= b)


def pools():
    """questões válidas (sem as anuladas) por matéria, do exame mais novo para o mais antigo"""
    out = {m: [] for m in ORDEM}
    for e in EXAMES:
        for q in json.loads((AQUI / 'questoes' / f'exame-{e}.json').read_text('utf8')):
            if q['gabarito'] == '*':
                continue
            out[materia(q['n'])].append({'exame': f'{e}º', 'numero': q['n'], 'materia': materia(q['n']), 'gabarito': q['gabarito'],
                                         'dispositivo': '', 'enunciado': q['enunciado'], 'alternativas': q['alternativas']})
    return out


def principais(cotas, n=20):
    """divide o bloco principal entre as matérias do dia, na proporção das cotas"""
    total = sum(c for _, c in cotas)
    if total <= n:
        return {m: c for m, c in cotas}
    p = {m: min(c, int(c * n / total)) for m, c in cotas}
    for m, c in sorted(cotas, key=lambda x: -(x[1] * n / total) % 1):
        if sum(p.values()) >= n:
            break
        if p[m] < c:
            p[m] += 1
    return p


def distribuir(dias):
    pool = pools()
    for d in dias:
        cotas = QUOTAS.get(d['data'])
        if not cotas:
            continue
        pegou = {}
        for m, c in cotas:
            assert len(pool[m]) >= c, f'faltam questões de {m} em {d["data"]}'
            pegou[m], pool[m] = pool[m][:c], pool[m][c:]
        p = principais(cotas)
        ordem = sorted(pegou, key=ORDEM.index)  # matérias na ordem da prova
        d['questoes'] = ([dict(q, extra=False) for m in ordem for q in pegou[m][:p[m]]]
                         + [dict(q, extra=True) for m in ordem for q in pegou[m][p[m]:]])
        d['materias'] = ordem
    sobra = {m: len(v) for m, v in pool.items() if v}
    print('questões nas baterias:', sum(len(d['questoes']) for d in dias), '· não usadas:', sobra)
    escrever_sql(dias)
    return SIMULADOS


def escrever_sql(dias):
    def q(s):
        return "'" + s.replace("'", "''") + "'"
    sql = ['-- Questões oficiais da OAB (FGV) nas baterias e provas oficiais nos simulados.',
           '-- Gerado por dados/gerar_cronograma.py (dados/questoes_oab.py). Só preenche dias ainda sem questões.']
    for d in dias:
        if d.get('questoes'):
            sql.append(f"update public.missao_dias set questoes = {q(json.dumps(d['questoes'], ensure_ascii=False))}::jsonb, "
                       f"materias = array[{','.join(q(m) for m in d['materias'])}]::text[], foco = {q(d['foco'])}, "
                       f"artigos = {q(json.dumps(d['artigos'], ensure_ascii=False))}::jsonb "
                       f"where data = {q(d['data'])} and jsonb_array_length(questoes) = 0;")
    for d in dias:
        if d['tipo'] == 'simulado':
            sql.append(f"update public.missao_dias set foco = {q(d['foco'])} where data = {q(d['data'])};")
    for s in SIMULADOS:
        sql.append(f"update public.missao_gabaritos set link = {q(s['link'])}, gabarito = {q(s['gabarito'])}, liberado = true "
                   f"where numero = {s['numero']} and coalesce(gabarito, '') = '';")
    (AQUI.parent / 'supabase' / '006_questoes_oab.sql').write_text('\n'.join(sql) + '\n', 'utf8')
