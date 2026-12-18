import re, html
def r(s):
    s=html.escape(s)
    return re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s)
T=[
("Direito Constitucional",[
 ("Lei estadual e radiodifusão","O Estado Alfa editou lei que fixa regras para a concessão de rádios comunitárias em seu território, alegando a necessidade de proteger a cultura local.","A lei estadual é compatível com a Constituição? Justifique.",
  "Não. A lei estadual é inconstitucional, pois compete privativamente à União legislar sobre radiodifusão, de modo que o Estado não pode disciplinar a matéria, nos termos do art. 22, IV, da CRFB/88.","Competência, radiodifusão, União, legislar"),
 ("Lei municipal no STF","A Câmara do Município Beta aprovou lei que impõe o espanhol como idioma dos órgãos públicos municipais. Um partido político com representação no Congresso quer levar a lei diretamente ao STF.","Qual é a medida cabível para o controle concentrado no STF? Justifique.",
  "A medida cabível é a arguição de descumprimento de preceito fundamental, pois se pretende submeter lei municipal ao controle concentrado perante o STF, o que não é possível por ADI, nos termos do art. 102, § 1º, da CRFB/88 e do art. 1º, parágrafo único, I, da Lei 9.882/1999.","Controle de constitucionalidade, ADPF, lei municipal"),
]),
("Direito Administrativo",[
 ("Nomeação sem concurso","O Prefeito do Município Gama nomeou o sobrinho de um vereador para o cargo efetivo de analista, sem concurso público, sob o argumento de urgência na prestação do serviço.","A nomeação é válida? Justifique.",
  "Não. A nomeação é nula, pois a investidura em cargo efetivo depende de aprovação prévia em concurso público, e sua inobservância implica a nulidade do ato, nos termos do art. 37, II e § 2º, da CRFB/88.","Concurso público, cargo efetivo, investidura"),
 ("Ambulância estadual","Uma ambulância do Estado Delta, conduzida por servidor em serviço, colidiu com o carro de Joana, que sofreu danos materiais. O Estado alega que Joana precisa provar a culpa do motorista.","Joana precisa provar a culpa do servidor para ser indenizada? Justifique.",
  "Não. A responsabilidade do Estado pelos danos que seus agentes causam a terceiros é objetiva, bastando a prova do dano e do nexo causal com a atuação do agente, assegurado o direito de regresso contra o servidor em caso de dolo ou culpa, nos termos do art. 37, § 6º, da CRFB/88.","Responsabilidade civil do Estado, objetiva"),
]),
("Direito Civil",[
 ("Contrato do menor","Pedro, com 14 anos, sozinho e sem estar representado pelos pais, assinou contrato de compra de uma moto com uma loja.","O contrato é válido? Justifique.",
  "Não. O contrato é nulo, pois foi celebrado por absolutamente incapaz, menor de 16 anos, sem a devida representação, nos termos dos arts. 3º e 166, I, do Código Civil.","Incapacidade, nulidade, negócio jurídico"),
 ("Prazo da reparação","Carla teve o carro danificado por um vizinho e quer ajuizar ação de indenização. Ela pergunta quanto tempo tem para cobrar a reparação.","Qual é o prazo prescricional da pretensão de Carla? Justifique.",
  "O prazo é de três anos, pois se trata de pretensão de reparação civil, que prescreve nesse prazo, nos termos do art. 206, § 3º, V, do Código Civil.","Prescrição, reparação civil, prazos"),
]),
("Direito Penal",[
 ("A faca no bar","Durante uma discussão, Lucas sacou uma faca e avançou contra Rafael, que o empurrou com força para se defender. Lucas caiu e sofreu lesões leves.","Rafael praticou crime? Justifique.",
  "Não. Rafael agiu em legítima defesa, pois repeliu injusta agressão atual usando moderadamente os meios necessários, o que exclui a ilicitude do fato, nos termos dos arts. 23, II, e 25 do Código Penal.","Excludentes de ilicitude, legítima defesa"),
 ("Desistiu no meio","Marta começou a envenenar a comida do marido, mas, antes de servir o prato, desistiu por vontade própria e jogou a comida fora. O marido nada sofreu.","Marta responde por tentativa de homicídio? Justifique.",
  "Não. Houve desistência voluntária, pois Marta, por vontade própria, deixou de prosseguir na execução, razão pela qual só responde pelos atos já praticados, nos termos do art. 15 do Código Penal.","Desistência voluntária, tentativa, iter criminis"),
]),
("Direito do Trabalho",[
 ("Gestante dispensada","Ana foi dispensada sem justa causa e, dias depois, descobriu que estava grávida desde antes da dispensa. A empresa diz que não sabia da gravidez.","Ana tem direito à garantia de emprego? Justifique.",
  "Sim. A empregada gestante tem garantia de emprego desde a confirmação da gravidez até cinco meses após o parto, sendo vedada sua dispensa arbitrária ou sem justa causa, nos termos do art. 10, II, “b”, do ADCT.","Estabilidade, gestante, ADCT"),
 ("Hora extra com 20%","A empresa Ômega paga as horas extras de seus empregados com adicional de 20% sobre o valor da hora normal, por previsão no regulamento interno.","O pagamento está correto? Justifique.",
  "Não. A remuneração do serviço extraordinário deve ser, no mínimo, 50% superior à da hora normal, razão pela qual o adicional de 20% é ilícito, nos termos do art. 7º, XVI, da CRFB/88 e do art. 59, § 1º, da CLT.","Jornada, horas extras, adicional"),
]),
("Direito Tributário",[
 ("Taxa cobrada no mesmo ano","Lei do Município Sigma, publicada em agosto, instituiu nova taxa e determinou sua cobrança a partir de setembro do mesmo ano.","A cobrança é válida? Justifique.",
  "Não. A cobrança viola o princípio da anterioridade, pois o tributo não pode ser cobrado no mesmo exercício financeiro da publicação da lei que o instituiu nem antes de noventa dias dessa publicação, nos termos do art. 150, III, “b” e “c”, da CRFB/88.","Limitações ao poder de tributar, anterioridade"),
 ("IPTU do templo","O Município Teta lançou IPTU sobre o imóvel onde funciona uma igreja e são celebrados os cultos.","O IPTU pode ser cobrado? Justifique.",
  "Não. O imóvel é imune, pois é vedado aos Municípios instituir impostos sobre templos de qualquer culto, imunidade que alcança o patrimônio relacionado às finalidades essenciais da entidade, nos termos do art. 150, VI, “b”, e § 4º, da CRFB/88.","Imunidade, templos, impostos"),
]),
("Direito Empresarial",[
 ("Sócio da limitada","A Beta Ltda., com capital social totalmente integralizado, não pagou uma dívida. O credor quer penhorar a casa de um dos sócios.","O sócio responde com seu patrimônio pessoal? Justifique.",
  "Não. Na sociedade limitada, a responsabilidade de cada sócio é restrita ao valor de suas quotas e, estando o capital integralizado, o patrimônio pessoal do sócio não responde pela dívida da sociedade, nos termos do art. 1.052 do Código Civil.","Sociedade limitada, responsabilidade dos sócios"),
 ("Prazo do cheque","João recebeu um cheque emitido na mesma praça em que deve ser pago e quer saber em quanto tempo precisa apresentá-lo ao banco.","Qual é o prazo de apresentação do cheque? Justifique.",
  "O prazo é de 30 dias, contados da data de emissão, pois o cheque foi emitido no lugar onde deve ser pago, sendo de 60 dias quando emitido em outra praça, nos termos do art. 33 da Lei 7.357/1985.","Cheque, apresentação, títulos de crédito"),
]),
]
css="""@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:"Schibsted Grotesk",sans-serif;color:#14213A;font-size:10.5pt;line-height:1.5}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:20mm 18mm 22mm;background:#fff}
.pg:before{content:"";position:absolute;left:0;right:0;top:0;height:5mm;background:#0B4FD8}.pg:after{content:"";position:absolute;left:0;width:40mm;top:0;height:5mm;background:#FF2D55}
.rod{position:absolute;left:18mm;right:18mm;bottom:9mm;display:flex;justify-content:space-between;font-size:7.5pt;color:#5B6478;letter-spacing:.06em}
.rod b{color:#0B4FD8;letter-spacing:.14em}
.capa{background:linear-gradient(170deg,#0B4FD8,#0839A8);color:#fff;padding:30mm 20mm}
.capa:before{display:none}.capa .rod{color:#8FB0FF}.capa .rod b{color:#fff}
.arco{position:absolute;right:-45mm;top:-45mm;width:110mm;height:110mm;border:18mm solid #FF2D55;border-radius:50%}
.arco.b{right:auto;left:-60mm;top:215mm;width:95mm;height:95mm;border-width:14mm}
.kick{font-size:8.5pt;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#0B4FD8}
.capa .kick{color:#8FB0FF}
h1{font-family:"Big Shoulders Display";font-weight:900;text-transform:uppercase;font-size:58pt;line-height:.92;margin:6mm 0 6mm}h1 span{color:#8FB0FF}
h2{font-family:"Big Shoulders Display";font-weight:900;text-transform:uppercase;font-size:30pt;line-height:.95;margin:2mm 0 5mm;color:#0B4FD8}h2 span{background:#0B4FD8;color:#fff;padding:0 2mm}
h3{font-size:12.5pt;margin:0 0 2mm;font-weight:700}
p{margin:0 0 3mm}
.pil{display:inline-block;border:1px solid rgba(255,255,255,.5);border-radius:99px;padding:2mm 5mm;font-size:9pt;font-weight:600;margin-top:4mm}
.grid{display:grid;gap:4mm}.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:1fr 1fr 1fr}
.card{border:1px solid #DCE1EA;border-radius:3mm;padding:4mm 4.5mm;background:#fff}
.card.lav{background:#EAF0FF;border-color:#EAF0FF}
.n{display:inline-flex;width:7mm;height:7mm;border-radius:1.5mm;background:linear-gradient(135deg,#0B4FD8,#0839A8);color:#fff;font-size:8pt;font-weight:700;align-items:center;justify-content:center;margin-bottom:2mm}
.mini{font-size:9pt;color:#3A4560}
.molde{background:#EAF0FF;border-left:2mm solid #0B4FD8;padding:4mm 5mm;border-radius:0 3mm 3mm 0;font-weight:600;margin:3mm 0 4mm}
table{width:100%;border-collapse:collapse;font-size:9pt;margin:2mm 0 4mm}th{background:linear-gradient(90deg,#0B4FD8,#0839A8);color:#fff;text-align:left;padding:2mm 3mm;font-size:7.5pt;letter-spacing:.1em;text-transform:uppercase}
td{padding:2mm 3mm;border-bottom:1px solid #E4E8F0;vertical-align:top}td:first-child{font-weight:600;width:35%}
ul{margin:0;padding-left:5mm}li{margin-bottom:1mm}
.treino{border:1.2px solid #0B4FD8;border-radius:3mm;padding:4.5mm 5mm;margin-bottom:5mm}
.treino .tt{display:flex;justify-content:space-between;align-items:baseline}
.etq{font-size:7.5pt;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#0B4FD8}
.perg{font-weight:700;color:#0B4FD8;margin:2mm 0 3mm}
.cx{border:1px dashed #9DB4F0;border-radius:2mm;padding:2mm 3mm;min-height:13mm;margin-bottom:2mm;font-size:8pt;color:#5B6478;font-weight:600}
.linhas{height:20mm;background:repeating-linear-gradient(#fff 0 6.6mm,#CFD8EA 6.6mm 6.9mm);margin-top:1mm}
.dica{font-size:8pt;color:#5B6478;margin-top:1mm}
.box{border-radius:2.5mm;padding:3mm 4mm;margin:2.5mm 0;font-size:9pt}.box b.t{display:inline-block;font-size:7.5pt;letter-spacing:.14em;text-transform:uppercase;margin-right:2mm;padding:.6mm 2mm;border-radius:1mm}.box.peg{background:#FFE9EE}.box.peg b.t{background:#FF2D55;color:#fff}.box.cai{background:#FFF6D6}.box.cai b.t{background:#FFD23F;color:#14213A}.box.mis{background:#EAF0FF}.box.mis b.t{background:#14213A;color:#fff}
.gab{border-bottom:1px solid #E4E8F0;padding:2.6mm 0}.gab b.m{color:#0B4FD8}
"""
def pg(body,cls=''):
    return f'<section class="pg {cls}">{body}<div class="rod"><span>Como argumentar na 2ª fase da OAB · FTC Petrolina</span><b>@LIBEROFILHO</b></div></section>'
P=[]
P.append(pg('<div class="arco"></div><div class="arco b"></div><div style="position:relative;margin-top:40mm"><div class="kick">Material de apoio · aula presencial FTC Petrolina</div><h1>Como <span>argumentar</span><br>na 2ª fase<br>da OAB</h1><p style="font-size:13pt;max-width:120mm;color:#E4ECFF">Interpretar a questão, achar a resposta no Vade e escrever com o modelo coringa. Com treinos para todas as matérias e gabarito.</p><div class="pil">Prof. Líbero Filho · @liberofilho</div></div>','capa'))
P.append(pg('''<div class="kick">O método em uma página</div><h2>Ler, achar e <span>escrever</span></h2>
<p>A 2ª fase não reprova por falta de conteúdo. Reprova por <b>erro de interpretação</b> e por <b>resposta que não entrega o que foi pedido</b>. O método tem três etapas e vale para qualquer matéria: muda só o Vade.</p>
<div class="grid g3" style="margin:6mm 0">
<div class="card lav"><div class="n">1</div><h3>Interpretar</h3><p class="mini">Descobrir o problema jurídico escondido na narrativa: quem, o quê, por quê, quando e onde.</p></div>
<div class="card lav"><div class="n">2</div><h3>Achar no Vade</h3><p class="mini">Ir ao índice com intenção, em três tentativas, e ler o artigo inteiro e os vizinhos.</p></div>
<div class="card lav"><div class="n">3</div><h3>Escrever com o coringa</h3><p class="mini">Conclusão direta, motivo jurídico e fundamento, nessa ordem.</p></div></div>
<h3>Como usar este material</h3><ul><li>Releia o resumo de cada etapa (páginas 3 a 5) antes de treinar.</li><li>Nos treinos, preencha primeiro as três caixas: <b>resposta direta</b>, <b>motivo</b> e <b>fundamento</b>.</li><li>Depois escreva a resposta completa nas linhas, juntando as três peças numa frase só.</li><li>Use o Vade para achar o fundamento. A caixa “Pistas para o índice” ajuda na busca.</li><li>Só então confira o gabarito, no fim do material.</li></ul>
<div class="molde" style="margin-top:6mm">“Sim/Não. Isso ocorre porque [explicação jurídica aplicada ao caso], razão pela qual [consequência jurídica], conforme [fundamento].”</div>'''))
P.append(pg('''<div class="kick">Etapa 1</div><h2>Como <span>interpretar</span></h2>
<div class="grid g2"><div class="card"><h3>Os 4 pilares do enunciado</h3><ul class="mini"><li><b>Quem:</b> os atores.</li><li><b>O quê:</b> o ato (lei, decisão, contrato, conduta, omissão).</li><li><b>Por quê:</b> o conflito jurídico.</li><li><b>Quando e onde:</b> prazos, datas, local, linha do tempo.</li></ul></div>
<div class="card"><h3>Duas leituras</h3><p class="mini"><b>1ª leitura:</b> entender o cenário, sem responder ainda.<br><b>2ª leitura:</b> com a pergunta na cabeça, procurando os problemas jurídicos e as palavras-chave.</p></div>
<div class="card"><h3>Sempre grife</h3><p class="mini">O <b>ato</b>, a <b>autoridade ou agente</b>, o <b>direito afetado</b> e o <b>verbo</b> (editou, negou, omitiu, demitiu, cobrou).</p></div>
<div class="card"><h3>Filtro técnico</h3><p class="mini">A banca coloca história irrelevante, justificativa bonita e contexto emocional. Separe o que muda a solução do que é enfeite.</p></div></div>
<h3 style="margin-top:5mm">Diagnóstico em 3 perguntas</h3><p>O que foi feito? Por que isso parece errado? Qual norma resolveria? <b>O problema é o conflito, não o tema.</b></p>
<table><tr><th>Quando aparece</th><th>Pense em</th></tr><tr><td>“foi dispensado(a)…”</td><td>Trabalho: estabilidade, justa causa, verbas</td></tr><tr><td>“desistiu / se arrependeu…”</td><td>Penal: desistência voluntária, arrependimento eficaz</td></tr><tr><td>“publicada em… cobrada a partir de…”</td><td>Tributário: anterioridade</td></tr><tr><td>“lei disciplinando…”</td><td>Competência</td></tr><tr><td>“foi negado…”</td><td>Direito violado</td></tr><tr><td>“não existe lei…”</td><td>Omissão</td></tr><tr><td>“foi aprovado por…”</td><td>Processo legislativo e quórum</td></tr><tr><td>“a autoridade determinou…”</td><td>Abuso de poder ou ilegalidade</td></tr><tr><td>Números e datas no enunciado</td><td>Quórum, prazo, prescrição, idade: a banca não põe número por acaso</td></tr></table>
<div class="box cai"><b class="t">Como cai</b>Na OAB 39, os números “70 presentes, 36 a favor” eram a pista: lei complementar exige maioria absoluta, 41 dos 81 senadores (CF, art. 69).</div>'''))
P.append(pg('''<div class="kick">Etapa 2</div><h2>Como achar a resposta <span>no Vade</span></h2>
<p>Você nunca abre o índice “pra ver se acha algo”. Abre buscando a resposta a partir do que <b>já interpretou</b>.</p>
<div class="grid g3" style="margin:4mm 0 6mm"><div class="card lav"><h3>Conheço e sei</h3><p class="mini">Vá direto ao artigo e confirme a redação.</p></div><div class="card lav"><h3>Conheço, mas não sei</h3><p class="mini">Use as palavras-chave do problema.</p></div><div class="card lav"><h3>Não conheço nada</h3><p class="mini">Comece pelo tema geral e afunile.</p></div></div>
<h3>O passo a passo no índice</h3>
<table><tr><th>Passo</th><th>O que fazer</th></tr><tr><td>Extrair a palavra-chave</td><td>Busque o conceito, não a frase. “Lei estadual sobre radiodifusão” vira radiodifusão, competência, comunicação social.</td></tr><tr><td>1ª tentativa: busca direta</td><td>O termo específico: “mandado de injunção”, “legítima defesa”, “prescrição”.</td></tr><tr><td>2ª tentativa: busca inteligente</td><td>Palavras relacionadas. Não achou “CPI”? Tente comissões, Poder Legislativo, fiscalização.</td></tr><tr><td>3ª tentativa: tema geral</td><td>Suba para o assunto: Direitos Fundamentais, Organização do Estado, Contratos, Crimes contra a pessoa…</td></tr></table>
<h3>Olhe ao redor</h3><p>Achou o artigo? Leia inteiro, com incisos e parágrafos, e olhe os vizinhos: a resposta costuma estar ao lado. Pense também na <b>lei específica</b> do tema (Lei do MS, CLT, CTN, Lei do Cheque…).</p>
<div class="box peg"><b class="t">Pegadinha</b>Achar o artigo e parar no caput. A resposta costuma estar num inciso, num parágrafo ou no artigo vizinho.</div><div class="card" style="margin-top:4mm"><h3>Checklist do Vade</h3><p class="mini">Extraí as palavras-chave certas? Busquei de forma estratégica (específica, parecida, temática)? Li o artigo completo? Pensei na lei específica? Olhei os artigos ao redor? Isso responde à pergunta que me foi feita?</p></div>'''))
P.append(pg('''<div class="kick">Etapa 3</div><h2>O modelo <span>coringa</span></h2>
<p>A resposta esperada pela FGV quase sempre tem três partes: <b>conclusão direta</b>, <b>motivo jurídico</b> e <b>fundamento</b>. Não responda o tema: responda a pergunta.</p>
<div class="molde">“Sim/Não. Isso ocorre porque [explicação jurídica aplicada ao caso], razão pela qual [consequência jurídica], conforme [fundamento].”</div>
<div class="grid g2"><div class="card"><div class="n">A</div><h3>Comece respondendo</h3><p class="mini">A 1ª frase responde o item: “Não, a lei é inconstitucional.” “Sim, houve legítima defesa.”</p></div>
<div class="card"><div class="n">B</div><h3>Explique o motivo</h3><p class="mini">Fato do enunciado → regra jurídica → conclusão. Curto e exato.</p></div>
<div class="card"><div class="n">C</div><h3>Contextualize se ajudar</h3><p class="mini">Só para aparência de legalidade, exceção ou conflito de regras. Nunca introdução genérica.</p></div>
<div class="card"><div class="n">D</div><h3>Fundamente</h3><p class="mini">Artigo com inciso, alínea ou parágrafo, e a lei específica. O artigo confirma, não substitui o raciocínio.</p></div></div>
<h3 style="margin-top:5mm">Resposta fraca x resposta coringa</h3><div class="grid g2"><div class="card lav"><h3>Perde ponto</h3><p class="mini">“Não, conforme o art. 29, XIII, da Constituição.” Tem conclusão e artigo, falta o motivo.</p></div><div class="card lav"><h3>Pontua inteira</h3><p class="mini">“Não. A Câmara não pode deixar de prever a iniciativa popular, porque a Constituição determina que a Lei Orgânica contemple essa participação, nos termos do art. 29, XIII, da CRFB/88.”</p></div></div>'''))
P.append(pg('''<div class="kick">Etapa 3 · continuação</div><h2>Um molde para cada <span>pergunta</span></h2>
<table><tr><th>Pergunta</th><th>Molde</th></tr><tr><td>Qual a medida cabível?</td><td>“A medida cabível é [nome], pois [motivo do cabimento], nos termos do [fundamento].”</td></tr><tr><td>É válido / constitucional?</td><td>“Não. A medida é inválida, pois [ato] viola [regra], conforme [fundamento].”</td></tr><tr><td>Há legitimidade?</td><td>“Não. [Parte] não possui legitimidade, porque [razão], conforme [fundamento].”</td></tr><tr><td>Qual o prazo?</td><td>“O prazo é de [tempo], contado de [marco], nos termos do [fundamento].”</td></tr><tr><td>Tem direito?</td><td>“Sim. [Parte] tem direito a [x], pois [requisito presente no caso], conforme [fundamento].”</td></tr></table>
<h3>Checklist do coringa</h3><ul><li>A 1ª frase <b>responde</b> o que o item perguntou?</li><li>Expliquei o motivo com o <b>fato do enunciado</b>?</li><li>Citei o <b>artigo</b> (inciso, alínea, §) e a <b>lei</b> específica?</li><li>Usei o <b>nome exato</b> do instituto ou da medida?</li><li>Cabe em <b>poucas linhas</b>, sem introdução genérica?</li></ul>'''))
def treino(k,t):
    tit,enun,perg,gab,pista=t
    return f'''<div class="treino"><div class="tt"><span class="etq">Treino {k}</span><span class="etq" style="color:#5B6478">{r(tit)}</span></div><p style="margin:2mm 0 1mm">{r(enun)}</p><div class="perg">{r(perg)}</div>
<div class="grid g3" style="gap:2mm"><div class="cx">Resposta direta</div><div class="cx">Motivo</div><div class="cx">Fundamento</div></div><div class="etq" style="font-size:7pt;margin-top:1mm">Resposta completa</div><div class="linhas"></div><div class="dica">Pistas para o índice: {r(pista)}</div></div>'''
PEG={"Direito Constitucional":"Lei municipal não é objeto de ADI no STF: o caminho é a ADPF.",
"Direito Administrativo":"Responsabilidade objetiva do Estado não exige prova de culpa do agente; a culpa só importa no regresso.",
"Direito Civil":"Absolutamente incapaz (menor de 16) gera nulidade; relativamente incapaz (16 a 18) gera anulabilidade.",
"Direito Penal":"Desistência voluntária não é tentativa: o agente responde só pelos atos já praticados.",
"Direito do Trabalho":"A garantia da gestante não depende de a empresa saber da gravidez.",
"Direito Tributário":"Anterioridade anual e noventena são regras distintas: confira as duas e as exceções do art. 150, § 1º.",
"Direito Empresarial":"Na limitada, os sócios respondem solidariamente pela integralização do capital: com o capital integralizado, o patrimônio pessoal fica protegido."}
k=0; G=[]
P.append(pg('''<div class="kick">Treinos de modelo</div><h2>Agora é com <span>você</span></h2><p>A seguir, dois treinos por matéria: Constitucional, Administrativo, Civil, Penal, Trabalho, Tributário e Empresarial. Os casos são autorais, curtos e feitos para treinar a <b>estrutura</b> da resposta. Faça os da sua matéria primeiro e depois arrisque os outros: o método é o mesmo.</p>
<div class="grid g3" style="margin:6mm 0"><div class="card lav"><div class="n">1</div><h3>Interprete</h3><p class="mini">Grife o ato, quem praticou, o direito afetado e o verbo.</p></div><div class="card lav"><div class="n">2</div><h3>Busque</h3><p class="mini">Ache o fundamento no Vade em até 3 tentativas.</p></div><div class="card lav"><div class="n">3</div><h3>Escreva</h3><p class="mini">Preencha as caixas e junte tudo na resposta completa.</p></div></div>
<table><tr><th>Matéria</th><th>Treinos</th></tr>'''+''.join(f'<tr><td>{m}</td><td>{" · ".join(x[0] for x in ts)}</td></tr>' for m,ts in T)+'</table>'))
for m,ts in T:
    body=f'<div class="kick">Treinos de modelo</div><h2>{m}</h2><div class="box peg"><b class="t">Pegadinha da matéria</b>{r(PEG[m])}</div>'
    for t in ts:
        k+=1; body+=treino(k,t); G.append((k,m,t))
    P.append(pg(body))
gp=[G[:7],G[7:]]
for i,g in enumerate(gp):
    body=f'<div class="kick">Gabarito {i+1}/2</div><h2>Respostas <span>coringa</span></h2>'+''.join(f'<div class="gab"><b class="m">Treino {k} · {m}</b> · {r(t[0])}<br>{r(t[3])}</div>' for k,m,t in g)
    if i==1: body+='<div class="molde" style="margin-top:6mm">Conferiu? Marque o que faltou na sua resposta: a conclusão, o motivo ou o fundamento. É ali que está o ponto que você perde na prova.</div>'
    P.append(pg(body))
open('apoio.html','w').write(f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Schibsted+Grotesk:wght@500;600;700;800&display=swap" rel="stylesheet"><style>{css}</style></head><body>{"".join(P)}</body></html>')
print(len(P),'páginas')
