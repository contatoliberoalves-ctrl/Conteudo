import cv2, numpy as np
I='/tmp/claude-0/-home-user-Conteudo/5f3af4cc-823d-5768-9c13-c627121530d0/images/'
S=600
def load(n, crop):
    im=cv2.imread(I+n+'.jpg'); x0,y0=crop; im=im[y0:,x0:]
    return cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC)
def rect(im,q,w=S,h=S,top=0):
    src=np.float32(q); dst=np.float32([[0,top],[w,top],[w,top+h],[0,top+h]])
    H=cv2.getPerspectiveTransform(src,dst)
    return cv2.warpPerspective(im,H,(w,h+top),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE),H
def roof(im,H,poly,top):
    p=cv2.perspectiveTransform(np.float32([poly]),H)[0]
    full=cv2.warpPerspective(im,H,(S,S+top),flags=cv2.INTER_CUBIC)
    m=np.zeros((S+top,S),np.uint8); cv2.fillPoly(m,[p.astype(np.int32)],255); m=cv2.GaussianBlur(m,(3,3),0)
    return np.dstack([full,m])[:top+4]
# Carrossel (grid14: crop origin 200,160, 2x)
c=load('14',(200,160))
m=np.zeros(c.shape[:2],np.uint8); m[45:140,195:530]=255; c=cv2.inpaint(c,m,9,cv2.INPAINT_TELEA)
q=[(78,350),(842,340),(842,1145),(78,1062)]
f,H=rect(c,q)
# panetone cobre o canto inferior esquerdo: espelha o lado direito ali
x1=int(.30*S); y1=int(.52*S)
f[y1:,:x1]=cv2.flip(f,1)[y1:,:x1]
cv2.imwrite('carr-front.png',f)
R=260
_,H2=rect(c,q,top=R)
r=roof(c,H2,[(78,352),(92,300),(150,250),(260,140),(380,70),(440,46),(520,58),(600,88),(700,150),(842,240),(842,342)],R)
cv2.imwrite('carr-roof.png',r)
s,_=rect(c,[(842,342),(962,255),(955,1020),(842,1145)])
cv2.imwrite('carr-side.png',s)
# Coroa (grid15: crop origin 20,480, 2x)
k=load('15',(20,480))
q=[(285,305),(985,400),(990,1095),(290,1185)]
f,_=rect(k,q); cv2.imwrite('coroa-front.png',f)
_,H2=rect(k,q,top=R)
r=roof(k,H2,[(285,306),(300,200),(420,95),(600,68),(660,100),(800,220),(985,400)],R)
cv2.imwrite('coroa-roof.png',r)
s,_=rect(k,[(40,250),(285,305),(290,1185),(50,915)]); cv2.imwrite('coroa-side.png',s)
