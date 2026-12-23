from compose import *
M=W//2; BASE=1080; CHAO=990
def card(img,tit,sub,itens):
    c=Image.new('RGBA',(1000,170),(0,0,0,0)); d=ImageDraw.Draw(c)
    d.rounded_rectangle((0,0,999,169),22,fill=(250,243,234))
    d.text((30,26),tit,font=ImageFont.truetype(FONT_B,38),fill=(142,27,43))
    d.text((30,82),sub,font=ImageFont.truetype(FONT,20),fill=(70,50,45))
    f=ImageFont.truetype(FONT,19)
    for i,t in enumerate(itens): d.text((520,24+i*36),t,font=f,fill=(58,42,37))
    sh=Image.new('RGBA',c.size,(0,0,0,0)); sh.paste((0,0,0,140),(0,0),c)
    img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)),(46,1172)); img.alpha_composite(c,(40,1160))
def ry(r): return BASE-(r+1)*F
# ---------- Papai Noel ----------
img=fundo(CHAO); cv=np.zeros((H,W,4),np.float32)
ellipse_shadow(img,M+30,BASE+8,330,38)
L=[('coroa',M-F/2,4,True,False)]
L+= [('coroa',M-2.5*F-4,3,True,True)]+[('carr',M-1.5*F+i*F,3,True,i==1 and False) for i in range(3)]+[('coroa',M+1.5*F+4,3,True,True)]
L+= [('carr',M-1.5*F+i*F,2,False,False) for i in range(3)]
L+= [('carr',M-F-6,1,False,False),('carr',M+6,1,False,False),('carr',M-F-6,0,False,False),('carr',M+6,0,False,False)]
for n,x,r,topo,roof in L: caixa(cv,n,x,ry(r),topo,roof)
img=finalizar(img,cv,'noel'); d=ImageDraw.Draw(img)
# botas de EVA
for x in [M-F-6,M+6]: d.rounded_rectangle((x-4,BASE-58,x+F+D-6,BASE+4),14,fill=(22,18,18))
# cinto + fivela
y0=ry(2)+F-62; d.rectangle((M-1.5*F-3,y0,M+1.5*F+2,y0+50),fill=(20,17,17)); d.polygon([(M+1.5*F+2,y0),(M+1.5*F+D,y0-E),(M+1.5*F+D,y0+50-E),(M+1.5*F+2,y0+50)],fill=(12,10,10))
d.rectangle((M-40,y0-10,M+40,y0+60),outline=(214,178,104),width=11)
# rosto de cartolina
hx,hy=M,ry(4)+F*.42; r=F*.36
face=Image.new('RGBA',(W,H),(0,0,0,0)); fd=ImageDraw.Draw(face)
fd.ellipse((hx-r,hy-r,hx+r,hy+r),fill=(244,200,170))
fd.ellipse((hx-24,hy-14,hx-10,hy),fill=(25,20,20)); fd.ellipse((hx+10,hy-14,hx+24,hy),fill=(25,20,20))
fd.ellipse((hx-9,hy+2,hx+9,hy+20),fill=(222,120,105))
# barba de algodão (bolinhas)
import random as rd; rd.seed(2)
for i in range(70):
    a=rd.uniform(0,1); bx=hx+rd.uniform(-F*.52,F*.52)*(1-.35*a); by=hy+18+a*F*.62; rr=rd.uniform(14,24)
    fd.ellipse((bx-rr,by-rr,bx+rr,by+rr),fill=(rd.randint(236,252),)*3+(255,))
fd.ellipse((hx-50,hy+6,hx-4,hy+28),fill=(250,250,250)); fd.ellipse((hx+4,hy+6,hx+50,hy+28),fill=(250,250,250))
sh=Image.new('RGBA',(W,H),(0,0,0,0)); sh.paste((0,0,0,110),(0,0),face); img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)),(4,6)); img.alpha_composite(face)
# gorro de feltro
t=ry(4)-E; gor=Image.new('RGBA',(W,H),(0,0,0,0)); gd=ImageDraw.Draw(gor)
gd.polygon([(M-F/2-14,t+18),(M+F/2+D+8,t+18),(M+F*.62,t-190),(M+F*.95,t-150)],fill=(165,24,38))
gd.polygon([(M+F*.1,t+18),(M+F/2+D+8,t+18),(M+F*.62,t-190)],fill=(132,18,30))
gd.rounded_rectangle((M-F/2-22,t-8,M+F/2+D+16,t+40),22,fill=(246,246,246))
gd.ellipse((M+F*.95-28,t-178,M+F*.95+28,t-122),fill=(248,248,248))
sh=Image.new('RGBA',(W,H),(0,0,0,0)); sh.paste((0,0,0,120),(0,0),gor); img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)),(6,8)); img.alpha_composite(gor)
placa(img,60,640)
card(img,'Papai Noel de caixas','13 caixas de 500 g · cerca de 1,1 m',['Pernas 2+2 · corpo 3×2 · braços 2 · cabeça 1','Carrossel no corpo e pernas, Coroa nos braços','e na cabeça · EVA preto, feltro, algodão'])
img.convert('RGB').save('/home/user/Conteudo/identidades/gran-doces/saida/boneco-papai-noel.png')
# ---------- Árvore ----------
img=fundo(CHAO); cv=np.zeros((H,W,4),np.float32)
ellipse_shadow(img,M+30,BASE+8,360,38)
rows=[4,3,2,1]; order=[]
for r,n in reversed(list(enumerate(rows))):
    for i in range(n):
        x=M+(i-(n-1)/2)*F-F/2; nome='carr' if (i+r)%2==0 else 'coroa'
        order.append((nome,x,r,True,r==3))
for n,x,r,topo,roof in order: caixa(cv,n,x,ry(r),topo,roof)
img=finalizar(img,cv,'arvore')
lz=Image.new('RGBA',(W,H),(0,0,0,0)); ld=ImageDraw.Draw(lz)
for r,n in enumerate(rows):
    y=ry(r)+12; x0=M-n*F/2-6; x1=M+n*F/2+D
    pts=[(x0+(x1-x0)*k/40,y+28*np.sin(np.pi*k/40)) for k in range(41)]
    ld.line(pts,fill=(30,60,30),width=3)
    for k in range(2,40,4):
        px,py=pts[k]; ld.ellipse((px-7,py-3,px+7,py+11),fill=(255,214,110))
glow=lz.filter(ImageFilter.GaussianBlur(10)); img.alpha_composite(glow); img.alpha_composite(glow); img.alpha_composite(lz)
# estrela de papel dourado
sy=ry(3)-int(260/600*F)-80; import math
st=[(M+18+ (70 if k%2==0 else 30)*math.sin(k*math.pi/5), sy+ -(70 if k%2==0 else 30)*math.cos(k*math.pi/5)) for k in range(10)]
s=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(s).polygon(st,fill=(214,170,70)); img.alpha_composite(s.filter(ImageFilter.GaussianBlur(14))); img.alpha_composite(s)
placa(img,60,640)
card(img,'Árvore de caixas','10 caixas de 500 g · cerca de 80 cm',['Fileiras de 4, 3, 2 e 1, alternando','Carrossel e Coroa · pisca-pisca de pilha','e estrela de papel dourado no topo'])
img.convert('RGB').save('/home/user/Conteudo/identidades/gran-doces/saida/boneco-arvore.png')
