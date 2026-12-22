import re, html
def r(s): return re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',html.escape(s))
css="""@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:"Schibsted Grotesk",sans-serif;color:#14213A;font-size:10.5pt;line-height:1.5}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:22mm 18mm 22mm;background:#fff}
.pg:before{content:"";position:absolute;left:0;right:0;top:0;height:5mm;background:#0B4FD8}.pg:after{content:"";position:absolute;left:0;width:40mm;top:0;height:5mm;background:#FF2D55}
.rod{position:absolute;left:18mm;right:18mm;bottom:9mm;display:flex;justify-content:space-between;font-size:7.5pt;color:#5B6478;letter-spacing:.06em}.rod b{color:#0B4FD8;letter-spacing:.14em}
.capa{background:linear-gradient(170deg,#0B4FD8,#0839A8);color:#fff;padding:0}.capa:before,.capa:after{display:none}.capa .rod{color:#8FB0FF}.capa .rod b{color:#fff}
.T{font-family:"Big Shoulders Display";font-weight:900;text-transform:uppercase}
.kick{font-size:8.5pt;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#FF2D55}
h2{font-family:"Big Shoulders Display";font-weight:900;text-transform:uppercase;font-size:32pt;line-height:.95;margin:2mm 0 5mm;color:#0B4FD8}h2 span{background:#0B4FD8;color:#fff;padding:0 2mm}
h3{font-size:12pt;margin:0 0 2mm;font-weight:800}p{margin:0 0 3mm}
.grid{display:grid;gap:4mm}.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:1fr 1fr 1fr}
.card{border:1px solid #DCE1EA;border-radius:3mm;padding:4mm 4.5mm}.lav{background:#EAF0FF;border-color:#EAF0FF}
.n{display:inline-flex;width:8mm;height:8mm;border-radius:50%;background:#0B4FD8;color:#fff;font-weight:800;font-size:9pt;align-items:center;justify-content:center;margin-bottom:2mm}
.mini{font-size:9.2pt;color:#3A4560}
.lei{border-left:2mm solid #0B4FD8;background:#EAF0FF;padding:4mm 5mm;border-radius:0 3mm 3mm 0;font-weight:600;margin:3mm 0 4mm}
table{width:100%;border-collapse:collapse;font-size:9.4pt;margin:2mm 0 4mm}th{background:#14213A;color:#fff;text-align:left;padding:2.2mm 3mm;font-size:7.8pt;letter-spacing:.1em;text-transform:uppercase}
td{padding:2.4mm 3mm;border-bottom:1px solid #E4E8F0;vertical-align:top}
.box{border-radius:2.5mm;padding:3mm 4mm;margin:3mm 0;font-size:9.4pt}.box b.t{display:inline-block;font-size:7.5pt;letter-spacing:.14em;text-transform:uppercase;margin-right:2mm;padding:.6mm 2mm;border-radius:1mm}
.peg{background:#FFE9EE}.peg b.t{background:#FF2D55;color:#fff}.cai{background:#FFF6D6}.cai b.t{background:#FFD23F;color:#14213A}.mac{background:#EAF0FF}.mac b.t{background:#14213A;color:#fff}
.trilha{display:flex;flex-direction:column;gap:0;margin:4mm 0}
.est{display:grid;grid-template-columns:14mm 1fr;gap:4mm;position:relative;padding-bottom:5mm}
.est:before{content:"";position:absolute;left:6.5mm;top:10mm;bottom:0;width:1.2mm;background:#CFD8EA}.est:last-child:before{display:none}
.est .b{width:13mm;height:13mm;border-radius:50%;background:#0B4FD8;color:#fff;display:flex;align-items:center;justify-content:center;font-family:"Big Shoulders Display";font-weight:900;font-size:18pt;border:1mm solid #fff;box-shadow:0 0 0 .5mm #0B4FD8;position:relative;z-index:1}
.q{border:1px solid #DCE1EA;border-radius:3mm;padding:3.5mm 4.5mm;margin-bottom:3mm}.q .ce{float:right;font-weight:800;color:#5B6478;font-size:9pt;letter-spacing:.1em}
.gab{border-bottom:1px solid #E4E8F0;padding:2.4mm 0;font-size:9.6pt}
.check li{list-style:none;margin:0 0 2.2mm;padding-left:8mm;position:relative}.check li:before{content:"";position:absolute;left:0;top:.6mm;width:4.5mm;height:4.5mm;border:1.5px solid #0B4FD8;border-radius:1mm}
.check{padding:0;margin:0}
"""
def pg(b,cls=''): return f'<section class="pg {cls}">{b}<div class="rod"><span>CPI sem mistério · material de apoio</span><b>@LIBEROFILHO</b></div></section>'
P=[]
P.append(pg('''<div style="position:absolute;right:-45mm;top:-45mm;width:110mm;height:110mm;border:18mm solid #FF2D55;border-radius:50%"></div>
<div style="position:absolute;left:-55mm;top:215mm;width:95mm;height:95mm;border:14mm solid #FF2D55;border-radius:50%"></div>
<div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.14) 1.2px,transparent 1.6px);background-size:7mm 7mm"></div>
<div style="position:relative;padding:62mm 20mm 0">
<div style="display:inline-block;background:#121A27;color:#fff;font-weight:800;font-size:9pt;letter-spacing:.16em;text-transform:uppercase;padding:2mm 4mm">Direito Constitucional · material de apoio</div>
<div class="T" style="font-size:150pt;line-height:.85;margin-top:4mm">CPI</div>
<div class="T" style="font-size:34pt;line-height:1;margin-top:3mm">sem <span style="background:#FF2D55;padding:0 2mm">mistério</span></div>
<p style="font-size:13pt;max-width:120mm;color:#E4ECFF;margin-top:6mm">O passo a passo de uma Comissão Parlamentar de Inquérito, o que ela pode e não pode fazer, os direitos de quem depõe, as pegadinhas de prova e questões com gabarito.</p>
<div style="display:flex;gap:3mm;flex-wrap:wrap;margin-top:6mm">'''+''.join(f'<span style="border:1px solid rgba(255,255,255,.5);border-radius:99px;padding:1.5mm 4mm;font-size:9pt;font-weight:700">{x}</span>' for x in ["CF, art. 58, § 3º","Lei 1.579/1952","OAB e concursos"])+'</div></div>','capa'))
P.append(pg('''<div class="kick">01 · O que é</div><h2>Uma comissão que <span>investiga</span></h2>
<p>A CPI é uma comissão temporária do Poder Legislativo criada para <b>investigar um fato determinado</b>. Ela é uma das ferramentas da <b>função fiscalizadora</b> do Legislativo: além de fazer leis, o Parlamento controla o governo e apura fatos de interesse público.</p>
<div class="lei">“As comissões parlamentares de inquérito, que terão poderes de investigação próprios das autoridades judiciais, além de outros previstos nos regimentos das respectivas Casas, serão criadas pela Câmara dos Deputados e pelo Senado Federal, em conjunto ou separadamente, mediante requerimento de um terço de seus membros, para a apuração de fato determinado e por prazo certo, sendo suas conclusões, se for o caso, encaminhadas ao Ministério Público, para que promova a responsabilidade civil ou criminal dos infratores.” <span style="font-weight:800;color:#0B4FD8">CF, art. 58, § 3º</span></div>
<h3>Lendo o artigo em 4 pedaços</h3>
<div class="grid g2">
<div class="card lav"><h3>Quem cria</h3><p class="mini">Câmara, Senado ou as duas juntas (CPMI, a comissão mista).</p></div>
<div class="card lav"><h3>Como cria</h3><p class="mini">Requerimento de <b>1/3</b> dos membros, com <b>fato determinado</b> e <b>prazo certo</b>.</p></div>
<div class="card lav"><h3>Que poderes tem</h3><p class="mini">Poderes de <b>investigação</b> próprios de juiz, mais os do regimento da Casa.</p></div>
<div class="card lav"><h3>Onde termina</h3><p class="mini">Num relatório. Se houver indícios, as conclusões vão ao <b>Ministério Público</b>.</p></div></div>
<div class="box mac"><b class="t">Macete</b>CPI = <b>1/3 + F + P</b>: um terço, fato determinado e prazo certo. Faltou um, não tem CPI.</div>
<div class="box cai"><b class="t">Lei que regulamenta</b>A Lei 1.579/1952 detalha o funcionamento: convocação de testemunhas, depoimentos, prazo e encerramento.</div>'''))
P.append(pg('''<div class="kick">02 · Os requisitos</div><h2>1/3, fato e <span>prazo</span></h2>
<table><tr><th style="width:28%">Requisito</th><th>O que significa</th><th style="width:30%">Na prova</th></tr>
<tr><td><b>Requerimento de 1/3</b></td><td>171 dos 513 deputados ou 27 dos 81 senadores. Na CPMI, 1/3 de cada Casa.</td><td>Não depende de votação em plenário nem da vontade do Presidente da Casa.</td></tr>
<tr><td><b>Fato determinado</b></td><td>Um acontecimento concreto, delimitado, de interesse público. Não serve “investigar tudo no órgão X”.</td><td>Fatos conexos que surgirem na investigação podem ser incluídos por aditamento.</td></tr>
<tr><td><b>Prazo certo</b></td><td>A CPI é temporária. Pode ser prorrogada, mas não passa da legislatura em que foi criada (Lei 1.579/1952, art. 5º, § 2º).</td><td>“CPI permanente” não existe.</td></tr></table>
<h3>Direito das minorias</h3>
<p>Preenchidos os três requisitos, a criação da CPI é <b>obrigatória</b>. A maioria ou o Presidente da Casa não podem impedir a instalação deixando de indicar membros ou engavetando o pedido. Por isso se diz que a CPI é um instrumento <b>da minoria parlamentar</b>: com 1/3 das assinaturas, a oposição consegue investigar.</p>
<div class="box peg"><b class="t">Pegadinha</b>“A criação da CPI depende de aprovação da maioria absoluta da Casa.” Errado: basta o requerimento de 1/3 com fato determinado e prazo certo.</div>
<h3>E nos Estados e Municípios?</h3>
<p>Pelo princípio da simetria, Assembleias Legislativas, a Câmara Legislativa do DF e as Câmaras Municipais também podem criar CPIs, com os mesmos requisitos, para fatos de sua esfera.</p>
<div class="box cai"><b class="t">Exemplos recentes</b>No Senado, a CPI das Bets (2024–2025) investigou casas de apostas e influenciadores. Ela mostra o caminho completo: requerimento, depoimentos, relatório e envio das conclusões.</div>'''))
est=[("Requerimento","Deputados ou senadores reúnem as assinaturas de 1/3 dos membros e apontam o fato determinado e o prazo."),
("Criação e leitura","O Presidente da Casa recebe o requerimento. Cumpridos os requisitos, a CPI é criada."),
("Composição","Os partidos indicam os membros, respeitando, tanto quanto possível, a representação proporcional dos partidos (CF, art. 58, § 1º). São escolhidos presidente e relator."),
("Plano de trabalho e investigação","A comissão aprova requerimentos: convoca testemunhas e investigados, requisita documentos, pede perícias e decide quebras de sigilo, sempre de forma fundamentada."),
("Relatório final","O relator apresenta o relatório, que a comissão discute e vota. Pode haver voto em separado de quem discordar."),
("Encaminhamentos","As conclusões vão ao Ministério Público (responsabilidade civil e criminal) e a outros órgãos, como o TCU ou a Polícia, e podem virar projetos de lei.")]
P.append(pg('<div class="kick">03 · Passo a passo</div><h2>O caminho de <span>uma CPI</span></h2><div class="trilha">'+''.join(f'<div class="est"><div class="b">{i+1}</div><div><h3>{t}</h3><p class="mini">{r(d)}</p></div></div>' for i,(t,d) in enumerate(est))+'</div><div class="box mac"><b class="t">Para lembrar</b>CPI <b>investiga</b>, o MP <b>acusa</b>, o Judiciário <b>julga</b>.</div>'))
P.append(pg('''<div class="kick">04 · Os poderes</div><h2>Pode x <span>não pode</span></h2>
<p>A CPI tem poderes <b>de investigação</b> de juiz, mas não os poderes de julgar nem as medidas protegidas pela <b>reserva de jurisdição</b>, que só um juiz pode determinar. Toda decisão que restringe direitos precisa ser <b>fundamentada</b> e aprovada pelo colegiado.</p>
<table><tr><th>A CPI pode, por decisão própria</th><th>Só o juiz pode (reserva de jurisdição)</th></tr>
<tr><td>Quebrar sigilo <b>bancário, fiscal e de dados</b> (inclusive registros de ligações)</td><td><b>Interceptação telefônica</b> (escuta das conversas)</td></tr>
<tr><td>Convocar e ouvir <b>testemunhas e investigados</b></td><td>Decretar <b>prisão</b>, salvo em flagrante</td></tr>
<tr><td>Requisitar <b>documentos</b> e informações de órgãos públicos</td><td><b>Busca e apreensão</b> em domicílio</td></tr>
<tr><td>Determinar <b>perícias</b> e diligências</td><td><b>Indisponibilidade de bens</b> e outras medidas cautelares</td></tr>
<tr><td>Ouvir autoridades e fazer <b>acareações</b></td><td>Julgar, <b>condenar</b> ou aplicar pena</td></tr></table>
<div class="box peg"><b class="t">Pegadinha</b>“Sigilo telefônico” e “interceptação telefônica” não são a mesma coisa. A CPI pode obter os <b>registros</b> (com quem e quando se falou), mas não pode <b>gravar</b> as conversas.</div>
<div class="box cai"><b class="t">Como cai</b>Questões costumam listar medidas e perguntar qual a CPI pode adotar sozinha. Procure a que não exige juiz: quebra de sigilo bancário, fiscal ou de dados.</div>
<div class="box mac"><b class="t">Macete</b>Se mexe com a <b>casa</b> (busca), a <b>liberdade</b> (prisão) ou a <b>conversa</b> (escuta), precisa de juiz.</div>'''))
P.append(pg('''<div class="kick">05 · Quem depõe</div><h2>Direitos de <span>quem depõe</span></h2>
<div class="grid g2">
<div class="card"><div class="n">1</div><h3>Silêncio</h3><p class="mini">Ninguém é obrigado a produzir prova contra si. O depoente pode ficar calado sobre o que possa incriminá-lo.</p></div>
<div class="card"><div class="n">2</div><h3>Advogado</h3><p class="mini">O depoente pode ser acompanhado por advogado, que pode orientá-lo durante o depoimento.</p></div>
<div class="card"><div class="n">3</div><h3>Respeito</h3><p class="mini">A CPI não pode constranger, humilhar ou ameaçar quem depõe.</p></div>
<div class="card"><div class="n">4</div><h3>Sigilo profissional</h3><p class="mini">Quem conhece fatos pela profissão, como o advogado, pode se recusar a revelar o que está protegido pelo sigilo.</p></div></div>
<h3 style="margin-top:6mm">Testemunha x investigado</h3>
<table><tr><th></th><th>Testemunha</th><th>Investigado</th></tr>
<tr><td><b>Comparecer</b></td><td>Deve comparecer quando convocada</td><td>Pode ser convocado; a recusa a responder é protegida pelo direito ao silêncio</td></tr>
<tr><td><b>Dizer a verdade</b></td><td>Tem o dever de dizer a verdade, sob pena de falso testemunho</td><td>Não tem o dever de se autoincriminar</td></tr>
<tr><td><b>Silêncio</b></td><td>Só sobre fatos que possam incriminá-la</td><td>Sobre tudo o que possa incriminá-lo</td></tr></table>
<div class="box peg"><b class="t">Pegadinha</b>“A testemunha pode mentir na CPI porque não está em juízo.” Errado: fazer afirmação falsa ou calar a verdade como testemunha em CPI é crime.</div>'''))
Q=[("A CPI pode ser criada por requerimento de um terço dos membros da Casa, desde que indique fato determinado e prazo certo.","C","É a literalidade do art. 58, § 3º, da CF."),
("A CPI pode determinar, por decisão própria e fundamentada, a interceptação das ligações telefônicas do investigado.","E","Interceptação telefônica está sob reserva de jurisdição: só o juiz pode determinar."),
("A CPI pode determinar, por decisão própria e fundamentada, a quebra do sigilo bancário do investigado.","C","A quebra de sigilo bancário, fiscal e de dados está entre os poderes de investigação próprios das autoridades judiciais."),
("Ao final dos trabalhos, a CPI pode aplicar multa e decretar a perda de bens dos responsáveis.","E","A CPI não julga nem pune. Envia as conclusões ao Ministério Público."),
("Cumpridos os requisitos constitucionais, a instalação da CPI não pode ser barrada pela vontade da maioria parlamentar.","C","A CPI é instrumento de proteção das minorias parlamentares."),
("Uma CPI pode ser criada para investigar, de forma genérica, todos os atos de um ministério ao longo de um governo.","E","Exige fato determinado. Investigação genérica não atende ao requisito."),
("A testemunha convocada por CPI tem o dever de dizer a verdade, mas pode se calar sobre fatos que possam incriminá-la.","C","Vale o dever de verdade da testemunha e o direito de não se autoincriminar."),
("Câmaras Municipais não podem criar CPIs, pois a Constituição só prevê comissões no Congresso Nacional.","E","Pela simetria, Estados, DF e Municípios também podem criar CPIs.")]
P.append(pg('<div class="kick">06 · Treine</div><h2>Certo ou <span>errado?</span></h2><p class="mini">Marque C ou E. O gabarito comentado está na próxima página.</p>'+''.join(f'<div class="q"><span class="ce">( ) C  ( ) E</span><b>{i+1}.</b> {r(q)}</div>' for i,(q,_,_) in enumerate(Q))))
P.append(pg('<div class="kick">Gabarito</div><h2>Confira <span>as respostas</span></h2>'+''.join(f'<div class="gab"><b style="color:{"#0B4FD8" if g=="C" else "#FF2D55"}">{i+1}. {"CERTO" if g=="C" else "ERRADO"}</b> · {r(e)}</div>' for i,(_,g,e) in enumerate(Q))+'''
<h3 style="margin-top:7mm">Checklist da CPI</h3><ul class="check"><li>Sei os 3 requisitos: 1/3, fato determinado e prazo certo.</li><li>Sei que a criação é direito da minoria.</li><li>Sei separar o que a CPI faz sozinha do que exige juiz.</li><li>Sei que ela investiga, não julga, e manda as conclusões ao MP.</li><li>Sei os direitos de quem depõe e a diferença entre testemunha e investigado.</li><li>Sei que Estados, DF e Municípios também criam CPIs.</li></ul>
<div class="box mac" style="margin-top:6mm"><b class="t">Mais conteúdo</b>Me segue no Instagram <b>@liberofilho</b> para mais Direito Constitucional explicado de um jeito simples.</div>'''))
open('cpi.html','w').write('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Schibsted+Grotesk:wght@500;600;700;800&display=swap" rel="stylesheet"><style>'+css+'</style></head><body>'+''.join(P)+'</body></html>')
print(len(P))
