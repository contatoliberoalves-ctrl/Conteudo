# Gera dados/cronograma.json (cronograma padrão da Missão Aprovação) e supabase/002_seed.sql.
# Os artigos são uma sugestão inicial por matéria: troque no painel pelos dispositivos das questões escolhidas.
import json
from datetime import date, timedelta
from pathlib import Path

ART = {
 'Ética': [('EAOAB (Lei 8.906/94)', 'arts. 1º a 5º', 'atividade privativa e mandato'),
           ('EAOAB', 'art. 7º', 'direitos do advogado'),
           ('EAOAB', 'arts. 22 a 26', 'honorários'),
           ('EAOAB', 'arts. 27 a 30', 'incompatibilidades e impedimentos'),
           ('EAOAB', 'arts. 34 a 43', 'infrações e sanções disciplinares'),
           ('Código de Ética e Disciplina', 'arts. 35 a 38', 'sigilo profissional')],
 'Constitucional': [('CF/88', 'art. 5º', 'direitos fundamentais e remédios'),
           ('CF/88', 'arts. 12 a 14', 'nacionalidade e direitos políticos'),
           ('CF/88', 'art. 58, § 3º', 'CPI'),
           ('CF/88', 'art. 60', 'emendas e cláusulas pétreas'),
           ('CF/88', 'arts. 102 e 103', 'STF e controle concentrado')],
 'Civil': [('Código Civil', 'arts. 3º e 4º', 'incapacidades'),
           ('Código Civil', 'arts. 186, 187 e 927', 'responsabilidade civil'),
           ('Código Civil', 'arts. 205 e 206', 'prescrição'),
           ('Código Civil', 'art. 1.829', 'ordem de vocação hereditária')],
 'Processo Civil': [('CPC', 'art. 300', 'tutela de urgência'),
           ('CPC', 'art. 319', 'requisitos da petição inicial'),
           ('CPC', 'arts. 1.009 e 1.015', 'apelação e agravo de instrumento'),
           ('CPC', 'art. 523', 'cumprimento de sentença')],
 'Penal': [('Código Penal', 'arts. 13 a 25', 'crime, tentativa e excludentes'),
           ('Código Penal', 'arts. 59 e 68', 'dosimetria'),
           ('Código Penal', 'arts. 107 e 109', 'extinção da punibilidade e prescrição')],
 'Processo Penal': [('CPP', 'arts. 302 e 310', 'flagrante e audiência de custódia'),
           ('CPP', 'arts. 312 e 313', 'prisão preventiva'),
           ('CPP', 'arts. 396 e 397', 'resposta à acusação e absolvição sumária'),
           ('CPP', 'arts. 581 e 593', 'RESE e apelação')],
 'Trabalho': [('CLT', 'arts. 2º e 3º', 'empregador e empregado'),
           ('CLT', 'arts. 58 e 59', 'jornada e horas extras'),
           ('CLT', 'arts. 482 e 483', 'justa causa e rescisão indireta'),
           ('CLT', 'art. 611-A', 'negociado sobre o legislado')],
 'Processo do Trabalho': [('CLT', 'arts. 840 e 844', 'reclamação e ausência às audiências'),
           ('CLT', 'art. 791-A', 'honorários de sucumbência'),
           ('CLT', 'arts. 895 e 896', 'recurso ordinário e de revista'),
           ('CLT', 'art. 899', 'depósito recursal')],
 'Administrativo': [('CF/88', 'art. 37', 'princípios, concurso e responsabilidade do Estado (§ 6º)'),
           ('Lei 9.784/99', 'arts. 53 e 54', 'autotutela e prazo de anulação'),
           ('Lei 14.133/21', 'arts. 28 e 75', 'modalidades e dispensa de licitação'),
           ('Lei 8.429/92', 'arts. 9º a 11', 'atos de improbidade')],
 'Tributário': [('CF/88', 'art. 150', 'limitações ao poder de tributar'),
           ('CTN', 'art. 3º', 'conceito de tributo'),
           ('CTN', 'arts. 151 e 156', 'suspensão e extinção do crédito'),
           ('CTN', 'arts. 173 e 174', 'decadência e prescrição')],
 'Empresarial': [('Código Civil', 'arts. 966 e 967', 'empresário'),
           ('Código Civil', 'arts. 1.052 a 1.087', 'sociedade limitada'),
           ('Lei 11.101/05', 'arts. 48 e 83', 'recuperação judicial e ordem dos créditos')],
 'CDC': [('CDC', 'arts. 2º e 3º', 'consumidor e fornecedor'),
         ('CDC', 'arts. 12, 14 e 18', 'fato e vício do produto e do serviço'),
         ('CDC', 'arts. 26, 27 e 49', 'prazos e direito de arrependimento')],
 'ECA': [('ECA', 'arts. 101 e 112', 'medidas de proteção e socioeducativas'),
         ('ECA', 'art. 122', 'hipóteses de internação')],
 'Direitos Humanos': [('CF/88', 'art. 5º, §§ 2º e 3º', 'tratados de direitos humanos')],
 'Ambiental': [('CF/88', 'art. 225', 'meio ambiente'),
               ('Lei 6.938/81', 'art. 14, § 1º', 'responsabilidade objetiva')],
 'Internacional': [('LINDB', 'arts. 7º a 17', 'conflito de leis no espaço')],
 'Eleitoral': [('Lei 9.504/97', 'art. 41-A', 'captação ilícita de sufrágio'),
           ('LC 64/90', 'art. 1º', 'inelegibilidades')],
 'Financeiro': [('CF/88', 'arts. 165 a 169', 'leis orçamentárias'),
           ('LC 101/00 (LRF)', 'arts. 18 a 23', 'despesa com pessoal')],
 'Previdenciário': [('Lei 8.213/91', 'arts. 25 e 26', 'carência'),
           ('Lei 8.213/91', 'art. 18', 'benefícios do RGPS')],
}

def arts(*ms, n=None):
    out = []
    for m in ms:
        for lei, disp, nota in ART.get(m, [])[:n]:
            out.append({'lei': lei, 'dispositivo': disp, 'nota': nota, 'materia': m})
    return out

D = []
def dia(d, fase, tipo, titulo, foco, materias, boneco, artigos=None):
    D.append({'data': d.isoformat(), 'fase': fase, 'tipo': tipo, 'titulo': titulo, 'foco': foco,
              'materias': materias, 'link': '', 'questoes': [], 'artigos': artigos if artigos is not None else arts(*materias),
              'materiais': [], 'boneco': boneco, 'publicado': True})

d0 = date(2026, 12, 14)
def dt(i): return d0 + timedelta(days=i)
B = 'Bateria'
dia(dt(0), 1, 'bateria', 'Ética I', 'Primeiro dia: 20 questões de Ética e até 10 extras. Resolva, corrija e volte ao Estatuto.', ['Ética'], 'bem_vindo')
dia(dt(1), 1, 'bateria', 'Constitucional I', '20 questões de Constitucional dos exames mais recentes da FGV. Corrija e volte à Constituição.', ['Constitucional'], 'constitucional')
dia(dt(2), 1, 'bateria', 'Ética II', 'Mais uma rodada de Ética, com questões diferentes das de segunda. A matéria que mais pesa na prova.', ['Ética'], 'etica')
dia(dt(3), 1, 'bateria', 'Constitucional II', 'Segunda rodada de Constitucional, com questões de outros exames.', ['Constitucional'], 'professor_livro')
dia(dt(4), 1, 'bateria', 'Bloco misto I', 'Primeiro bloco misto: as matérias de maior peso juntas, no ritmo da prova.', ['Civil', 'Penal', 'Trabalho', 'Administrativo'], 'mapa_mental', arts('Civil', 'Penal', 'Trabalho', 'Administrativo', n=1))
dia(dt(5), 1, 'revisao', 'Revisão de erros I', 'Refaça as questões que você errou na semana e releia os artigos marcados. Dia leve, véspera do simulado.', ['Ética', 'Constitucional'], 'revisao', [])
dia(dt(6), 1, 'simulado', '1º simulado · diagnóstico', 'Prova oficial do 38º Exame (FGV): 80 questões em 5 horas, como na prova. A atividade do dia é o simulado. Passe as respostas para a folha e veja o relatório.', [], 'cronometro', [])
dia(dt(7), 2, 'bateria', 'Penal + Processo Penal', 'Semana das mentorias individuais. Bateria de Penal e Processo Penal.', ['Penal', 'Processo Penal'], 'importante', arts('Penal', 'Processo Penal', n=2))
dia(dt(8), 2, 'bateria', 'Civil', 'Questões de Civil dos últimos exames: contratos, família, sucessões, responsabilidade civil e direitos reais.', ['Civil'], 'anotando')
dia(dt(9), 2, 'bateria', 'Processo Civil', 'Questões de Processo Civil dos últimos exames: tutelas, procedimentos, recursos e execução.', ['Processo Civil'], 'estudando')
dia(dt(10), 2, 'opcional', 'Revisão curta (opcional)', 'Véspera de Natal: 10 questões que você errou, se quiser. Descansar também faz parte do plano.', [], 'cafe', [])
dia(dt(11), 2, 'opcional', 'Natal (opcional)', 'Releitura rápida dos artigos que mais apareceram nos seus erros. Só se der vontade.', [], 'comemorando', [])
dia(dt(12), 2, 'bateria', 'Trabalho + Processo do Trabalho', 'Contrato, jornada, rescisão, reclamação e recursos trabalhistas.', ['Trabalho', 'Processo do Trabalho'], 'notebook', arts('Trabalho', 'Processo do Trabalho', n=2))
dia(dt(13), 2, 'simulado', '2º simulado · evolução', 'Prova oficial do 42º Exame (FGV), 80 questões. Compare com o 1º e confira se as três prioridades da mentoria andaram.', [], 'meta', [])
dia(dt(14), 3, 'bateria', 'Administrativo + Tributário', 'Alternando matérias: Administração Pública e crédito tributário.', ['Administrativo', 'Tributário'], 'ideia', arts('Administrativo', 'Tributário', n=2))
dia(dt(15), 3, 'bateria', 'Empresarial + CDC + ECA', 'Empresário, sociedades, falência, consumidor e criança e adolescente.', ['Empresarial', 'CDC', 'ECA'], 'documentos', arts('Empresarial', 'CDC', 'ECA', n=2))
dia(dt(16), 3, 'bateria', 'Matérias de 2 questões', 'Direitos Humanos, Eleitoral, Internacional, Financeiro, Ambiental, Previdenciário e Filosofia: 14 pontos da prova que muita gente deixa na mesa.', ['Direitos Humanos', 'Eleitoral', 'Internacional', 'Financeiro', 'Ambiental', 'Previdenciário', 'Filosofia'], 'segredo')
dia(dt(17), 3, 'revisao', 'Refazer erros recorrentes', 'Último dia do ano: refaça os erros que mais se repetem e feche o caderno de 2026.', [], 'pegadinha', [])
dia(dt(18), 3, 'opcional', 'Ano-novo (opcional)', 'Descanso. Se quiser, releia só os artigos marcados como mais errados.', [], 'cafe', [])
dia(dt(19), 3, 'bateria', 'Bloco misto II', 'Bloco misto com todas as matérias, na proporção da prova.', ['Ética', 'Constitucional', 'Civil', 'Processo Civil', 'Penal', 'Trabalho'], 'quiz', arts('Ética', 'Constitucional', 'Processo Civil', n=1))
dia(dt(20), 3, 'simulado', '3º simulado · ensaio da prova', 'Prova oficial do 45º Exame (FGV): 80 questões com horário, intervalo e marcação de gabarito como no dia da prova.', [], 'oab', [])
dia(dt(21), 4, 'revisao', 'Revisão final · Ética', 'Revisão a partir dos seus simulados: erros de Ética e os artigos que mais caíram.', ['Ética'], 'revisao')
dia(dt(22), 4, 'revisao', 'Revisão final · Constitucional e Administrativo', 'Erros dos simulados e releitura dos artigos-chave.', ['Constitucional', 'Administrativo'], 'memorizacao', arts('Constitucional', 'Administrativo', n=3))
dia(dt(23), 4, 'revisao', 'Revisão final · Civil e Processo Civil', 'Erros dos simulados e releitura dos artigos-chave.', ['Civil', 'Processo Civil'], 'anotando', arts('Civil', 'Processo Civil', n=3))
dia(dt(24), 4, 'revisao', 'Revisão final · Penal e Processo Penal', 'Erros dos simulados e releitura dos artigos-chave.', ['Penal', 'Processo Penal'], 'atencao', arts('Penal', 'Processo Penal', n=3))
dia(dt(25), 4, 'revisao', 'Revisão final · Trabalho, Empresarial e Tributário', 'Erros dos simulados e estratégia de prova: ordem de resolução e tempo.', ['Trabalho', 'Processo do Trabalho', 'Empresarial', 'Tributário'], 'pensando', arts('Trabalho', 'Processo do Trabalho', 'Empresarial', 'Tributário', n=2))
dia(dt(26), 4, 'vespera', 'Véspera · checklist da prova', 'Revisão curta, documentos separados, local conferido e cama cedo.', [], 'aprovado', [])

CONFIG = {
 'nome': 'Missão Aprovação',
 'subtitulo': 'Reta Final com Líbero',
 'prova': '2027-01-10',
 'ranking': False,
 'whatsapp': {'numero': '', 'horarios': 'Segunda a sexta, 9h às 18h. Sábado, 9h às 12h.'},
 'oferta': {'preco': 300, 'parcelas': 'até 12x no cartão, com juros da plataforma', 'checkout': '', 'vagas': 20},
 'encontro': {'minutos': 25, 'periodo': '21 a 23/12'},
 'materiais': [],
 'checklist': ['Documento oficial com foto (original)', 'Caneta esferográfica de tinta preta, em material transparente',
               'Conferir o local de prova no dia anterior', 'Chegar com folga antes do fechamento dos portões',
               'Lanche e água em embalagem transparente', 'Dormir cedo: a revisão de hoje é curta'],
}

aqui = Path(__file__).resolve().parent
import questoes_oab
SIMULADOS = questoes_oab.distribuir(D)
(aqui / 'cronograma.json').write_text(json.dumps({'config': CONFIG, 'dias': D, 'simulados': SIMULADOS}, ensure_ascii=False, indent=1), 'utf8')
def q(s): return "'" + s.replace("'", "''") + "'"
sql = ['-- Cronograma padrão (gerado por dados/gerar_cronograma.py). Não sobrescreve dias já editados.']
sql.append(f"insert into public.missao_config(id, dados) values (1, {q(json.dumps(CONFIG, ensure_ascii=False))}::jsonb) on conflict (id) do nothing;")
for x in D:
    mats = 'array[' + ','.join(q(m) for m in x['materias']) + ']::text[]' if x['materias'] else "'{}'::text[]"
    sql.append(f"insert into public.missao_dias(data, fase, tipo, titulo, foco, materias, artigos, boneco) values ({q(x['data'])}, {x['fase']}, {q(x['tipo'])}, {q(x['titulo'])}, {q(x['foco'])}, {mats}, {q(json.dumps(x['artigos'], ensure_ascii=False))}::jsonb, {q(x['boneco'])}) on conflict (data) do nothing;")
(aqui.parent / 'supabase' / '002_seed.sql').write_text('\n'.join(sql) + '\n', 'utf8')
print(len(D), 'dias')
