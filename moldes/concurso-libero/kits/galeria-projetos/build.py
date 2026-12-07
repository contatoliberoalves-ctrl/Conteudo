import json,re,os,glob
from PIL import Image
K='/home/user/Conteudo/moldes/concurso-libero'
OUT=os.path.dirname(os.path.abspath(__file__))
cat=json.load(open(OUT+'/../painel/produtos.json'))
prod={p['id']:p for p in json.load(open(K+'/kits/produtos.json'))}
readme=open(K+'/kits/README.md').read()
TAGS={'unificado-ma':'#concursounificadomaranhao #concursoma #fcc','pc-pe':'#pcpe #policiacivilpe #cebraspe #concursopolicial','pp-pe':'#policiapenalpe #ppe #cebraspe #concursopolicial',
 'tj-pb':'#tjpb #analistajudiciario #fgv #tribunais','tj-sp':'#tjsp #escrevente #vunesp #tribunais','seduc-sp':'#seducsp #concursoprofessor #fgv #educacao'}
CARGO={'unificado-ma':'Concurso Unificado do Maranhão · FCC','pc-pe':'Agente e Escrivão · Cebraspe','pp-pe':'Policial Penal · Cebraspe','tj-pb':'Analista Judiciário · FGV','tj-sp':'Escrevente, 2ª a 10ª RAJ · Vunesp','seduc-sp':'Professor PEFM · FGV'}
DATAS={'tj-sp':[['2026-12-10','Fim das inscrições']],'seduc-sp':[['2027-02-15','Fim das inscrições'],['2027-03-19','Começa o envio do vídeo de aula'],['2027-04-02','Fim do envio do vídeo']],
 'rd-tjrs':[['2026-12-06','Prova de remoção']]}
def limpa(s,preco):
  s=s.replace('{{PRECO}}','R$ '+preco).replace('[[','').replace(']]','').replace('**','')
  return re.sub(r'[ \t]+',' ',s).strip()
def textos(x):
  out=[]
  def walk(v):
    if isinstance(v,str): out.append(v)
    elif isinstance(v,list): [walk(i) for i in v]
    elif isinstance(v,dict):
      for k in ('t','titulo','texto','d','rot','frase','msg','q'):
        if k in v: walk(v[k])
  for k in ('pre','titulo','sub','texto','blocos','pergunta','opcoes','itens','linhas','frase','pe','figurinha','cta'):
    if k in x: walk(x[k])
  return out
def legenda(x,kit,preco,nome):
  t=[limpa(s,preco) for s in textos(x)]
  t=[s for s in t if s and not s.lower().startswith(('kit completo','link na bio'))]
  gancho=t[0].replace('\n',' ') if t else nome
  if isinstance(x.get('n'),str) and x['n'] not in gancho: gancho=limpa(x['n'],preco)+' '+gancho
  corpo='\n'.join(dict.fromkeys(s for s in t[1:6]))
  leg=gancho+('\n\n'+corpo if corpo else '')+f'\n\nO kit {nome} reúne 8 PDFs com o edital analisado, o que a banca mais cobra, estratégia e cronogramas, por R$ {preco}.\n\nLink na bio.\n\n'+TAGS.get(kit,'')+' #concursocomlibero'
  return leg
def thumb(src,dst,w):
  os.makedirs(os.path.dirname(dst),exist_ok=True)
  im=Image.open(src).convert('RGB');im.thumbnail((w,w*2));im.save(dst,'WEBP',quality=72)
P=[]
for c in cat:
  if not (c['id'].startswith('dep-') or c['id'].startswith('rd-')): continue
  kid=c['id'][4:] if c['id'].startswith('dep-') else c['id'][3:] if False else c['id']
  dep=c['id'].startswith('dep-')
  if dep: kid=c['id'][4:]
  p={'id':kid,'grupo':'Do Edital à Prova' if dep else c.get('linha','Revisão em Dicas'),'nome':c['nome'],'publico':c.get('publico',''),'banca':c.get('banca',''),
     'prova':c.get('prova',''),'preco':c.get('preco',''),'status':c.get('status',''),'conteudo':c.get('conteudo',''),'identidade':c.get('identidade',''),'cores':c.get('cores',[]),
     'site':c.get('site',''),'drive':c.get('drive',''),'checkout':c.get('checkout',''),'pendencias':c.get('pendencias',''),'extras':c.get('extras',[]),'datas':DATAS.get(kid,[]),'pecas':[],'criativos':[],'capa':''}
  if dep:
    m=re.search(r'^- `'+re.escape(kid)+r'`: (.*)$',readme,re.M)
    if m:
      t=re.sub(r'\s*Site: https://\S+','',m.group(1)).replace('`','')
      fr=[f.strip() for f in re.split(r'(?<=[.)])\s+(?=[A-Z])',t)]
      fr=[f for f in fr if not re.search(r'Playwright|curl|fetch|documento\.|conhecimento\.fgv|vunesp\.com|bloqueia|pedem',f)]
      fr=[re.sub(r'\s*\((páginas|`)[^)]*\)','',f) for f in fr]
      p['base']=' '.join(f for f in fr if f.startswith('Corpus'))
      p['sobre']=' '.join(f for f in fr if not f.startswith(('Corpus','8 PDFs')))
    pg=re.search(r'8 PDFs \((\d+) páginas\)',c.get('conteudo',''));p['paginas']=int(pg.group(1)) if pg else None
    pr=prod[kid];p['sigla']=pr['sigla'];p['cargo']=CARGO[kid]
    p['pecas']=[n for _,n in pr['pecas']]
    feeds=[f for f in sorted(glob.glob(f'{K}/saida/kit-{kid}/criativos/*.png')) if Image.open(f).size[1]==1350][:3]
    W,H=1040,585;bg=Image.new('RGB',(W,H),c['cores'][0]);cw=300;ch=375;gap=22;x0=(W-3*cw-2*gap)//2
    for j,f in enumerate(feeds):
      im=Image.open(f).convert('RGB').resize((cw,ch));y=(H-ch)//2+(-18 if j==1 else 14)
      sh=Image.new('RGB',(cw,ch),(0,0,0));bg.paste(Image.blend(bg.crop((x0+j*(cw+gap)+8,y+10,x0+j*(cw+gap)+8+cw,y+10+ch)),sh,.35),(x0+j*(cw+gap)+8,y+10))
      bg.paste(im,(x0+j*(cw+gap),y))
    os.makedirs(f'{OUT}/img/{kid}',exist_ok=True);bg.save(f'{OUT}/img/{kid}/capa.webp','WEBP',quality=78);p['capa']=f'img/{kid}/capa.webp'
    cj=json.load(open(f'{K}/kits/criativos/{kid}.json'));cj=cj if isinstance(cj,list) else cj['criativos']
    files=sorted(glob.glob(f'{K}/saida/kit-{kid}/criativos/*.png'))
    byname={re.sub(r'^\d+-','',os.path.basename(f))[:-4]:f for f in files}
    for i,x in enumerate(cj):
      f=byname.get(x['nome'])
      if not f: print('falta',kid,x['nome']);continue
      d=f'img/{kid}/c{i+1:02d}.webp';thumb(f,f'{OUT}/{d}',480)
      p['criativos'].append({'n':i+1,'nome':x['nome'],'formato':x['formato'],'img':d,'legenda':legenda(x,kid,pr['preco'],'Do Edital à Prova · '+pr['sigla'])})
  else:
    p['sigla']=c['nome'].split('· ')[-1];p['cargo']=c.get('publico','');p['sobre']=c.get('conteudo','')
  P.append(p)
json.dump(P,open(OUT+'/dados.json','w'),ensure_ascii=False)
print(len(P),sum(len(p['criativos']) for p in P),[ (p['id'],len(p['criativos'])) for p in P])
