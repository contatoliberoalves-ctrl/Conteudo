import cv2, numpy as np, random, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
random.seed(7)
W,H=1080,1350; F=150; D=int(.30*F); E=int(.20*F)
def rd_(p):
    i=cv2.imread(p,cv2.IMREAD_UNCHANGED); return cv2.cvtColor(i,cv2.COLOR_BGRA2RGBA if i.shape[2]==4 else cv2.COLOR_BGR2RGB)
tex={n:{k:rd_(f'{n}-{k}.png') for k in ['front','side','roof']} for n in ['carr','coroa']}
def put(canvas,img,quad,shade=1.0):
    h,w=img.shape[:2]
    if img.shape[2]==3: img=np.dstack([img,np.full((h,w),255,np.uint8)])
    Hm=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),np.float32(quad))
    o=cv2.warpPerspective(img,Hm,(W,H),flags=cv2.INTER_AREA)
    a=o[:,:,3:4].astype(np.float32)/255; rgb=o[:,:,:3].astype(np.float32)*shade
    canvas[:,:,:3]=canvas[:,:,:3]*(1-a)+rgb*a; canvas[:,:,3:4]=np.maximum(canvas[:,:,3:4],a*255)
def shade_front(img):
    h,w=img.shape[:2]; g=np.linspace(1.04,.86,h)[:,None,None]; x=np.linspace(1.03,.95,w)[None,:,None]
    out=img.astype(np.float32); out[:,:,:3]*=g*x; return np.clip(out,0,255).astype(np.uint8)
def caixa(cv,n,x,y,topo=False,roof=True):
    j=random.uniform(-2,2); x+=j; y+=random.uniform(-1,1)
    t=tex[n]
    # lateral
    put(cv,t['side'],[(x+F,y),(x+F+D,y-E),(x+F+D,y+F-E),(x+F,y+F)],.66)
    if topo:
        top=np.full((40,40,3),(236,232,226) if n=='coroa' else (240,228,222),np.uint8)
        put(cv,top,[(x+D,y-E),(x+F+D,y-E),(x+F,y),(x,y)],.92)
        if roof:
            r=t['roof']; rh=int(r.shape[0]/600*F)
            put(cv,r,[(x+D*.5,y-rh-E*.5),(x+F+D*.5,y-rh-E*.5),(x+F,y+2),(x,y+2)],1.0)
    put(cv,shade_front(t['front']),[(x,y),(x+F,y),(x+F,y+F),(x,y+F)],1.0)
    # aresta
    cv[int(y):int(y+F),int(x+F)-1:int(x+F)+1,:3]*=.55
def ellipse_shadow(img,cx,cy,rx,ry,op=150):
    sh=Image.new('L',(W,H),0); ImageDraw.Draw(sh).ellipse((cx-rx,cy-ry,cx+rx,cy+ry),fill=op); sh=sh.filter(ImageFilter.GaussianBlur(22))
    black=Image.new('RGBA',(W,H),(0,0,0,255)); img.paste(black,(0,0),sh)
def fundo(chao):
    bg=Image.open('/home/user/Conteudo/identidades/gran-doces/fotos-natal/ensaio/092.jpg').convert('RGB')
    bg=bg.crop((0,0,2000,700)).resize((W,int(W*700/2000)*2)).filter(ImageFilter.GaussianBlur(10))
    img=Image.new('RGBA',(W,H)); img.paste(bg.resize((W,chao)),(0,0))
    # parede/porta: escurece nas bordas
    v=Image.new('L',(W,chao)); dv=ImageDraw.Draw(v)
    for i in range(W): dv.line([(i,0),(i,chao)],fill=int(110*abs(i-W/2)/(W/2)))
    img.paste(Image.new('RGBA',(W,chao),(25,5,8,255)),(0,0),v)
    # calçada de concreto com placas em perspectiva
    n=np.random.default_rng(3).normal(150,9,(H-chao,W)).astype(np.float32)
    n=cv2.GaussianBlur(n,(0,0),1.2); grad=np.linspace(.78,1.05,H-chao)[:,None]
    fl=np.dstack([n*grad*1.0,n*grad*.96,n*grad*.9]).clip(0,255).astype(np.uint8)
    fi=Image.fromarray(fl); d=ImageDraw.Draw(fi); hh=H-chao
    for k in range(-8,9): d.line([(W/2+k*60,0),(W/2+k*260,hh)],fill=(110,105,98),width=2)
    for yy in [40,110,210]: d.line([(0,yy),(W,yy)],fill=(110,105,98),width=2)
    img.paste(fi,(0,chao)); ImageDraw.Draw(img).rectangle((0,chao-6,W,chao),fill=(60,45,40))
    return img
def placa(img,x,y):
    pl=Image.new('RGBA',(230,190),(0,0,0,0)); d=ImageDraw.Draw(pl)
    d.rounded_rectangle((0,0,229,189),14,fill=(29,5,8),outline=(232,201,143),width=6)
    f1=ImageFont.truetype(FONT_B,34); f2=ImageFont.truetype(FONT,20)
    for t,f,yy,c in [('Panetone',f2,22,(250,243,234)),('artesanal',f1,50,(232,201,143)),('Encomende já',f2,100,(250,243,234)),('(87) 99975-0430',f2,135,(250,243,234))]:
        w=d.textlength(t,font=f); d.text(((230-w)/2,yy),t,font=f,fill=c)
    pl=pl.rotate(3,expand=True,resample=Image.BICUBIC)
    sh=Image.new('RGBA',pl.size,(0,0,0,0)); sh.paste((0,0,0,120),(0,0),pl); img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)),(x+8,y+10)); img.alpha_composite(pl,(x,y))
import glob
FONT=(glob.glob('/usr/share/fonts/**/DejaVuSans.ttf',recursive=True)+[None])[0]
FONT_B=(glob.glob('/usr/share/fonts/**/DejaVuSerif-Bold.ttf',recursive=True)+[FONT])[0]
def finalizar(img,cv,nome):
    fig=Image.fromarray(cv.clip(0,255).astype(np.uint8),'RGBA'); img.alpha_composite(fig); return img
