import cv2,numpy as np,subprocess,sys
src,out=sys.argv[1:3]
c=cv2.VideoCapture(src);fps=c.get(5)
c.set(cv2.CAP_PROP_POS_FRAMES,24);_,f1=c.read()
wall=f1[60:300,120:290]; print('parede',wall.reshape(-1,3).mean(0))
H,W=1344,768
top=np.array([44,72,92],float);low=np.array([30,56,50],float)
bg=np.zeros((H,W,3));bg[:470]=top;bg[470:]=low
bg*=np.linspace(.8,1.1,W)[None,:,None]
n=cv2.GaussianBlur(np.random.default_rng(3).normal(0,1,(H,W)).astype('f4'),(0,0),18);bg*=(1+.09*n/n.std())[...,None]
bg=cv2.GaussianBlur(np.clip(bg,0,255),(0,0),3)
c.set(cv2.CAP_PROP_POS_FRAMES,int(5.9*fps))
w=cv2.VideoWriter(out,cv2.VideoWriter_fourcc(*'FFV1'),fps,(W,H))
for k in range(int(3.9*fps)):
    ok,f=c.read()
    if not ok:break
    g=cv2.bilateralFilter(f,7,18,5)
    row=g[3:12].astype(int).mean(0); lum=row.mean(1); x=62;e=x
    while e<700 and lum[e]>165: e+=1
    m=np.zeros((H+2,W+2),np.uint8)
    if e-x>6:
        m[:, e+2:]=1; m[:, :51]=1; m[720:]=1
        seeds=[(x+3,6),(e-6,6)]
        for y in range(20,690,12): seeds+=[(e-5,y)]+([(54,y)] if y<600 else [])
        for sx,sy in seeds:
            if m[sy+1,sx+1]: continue
            b,gg,r=[int(v) for v in g[sy,sx]]
            sky=min(b,gg,r)>150 and sy<470
            bush=(gg>=r-4 and gg>b+18 and sy>470) or (sy>420 and min(b,gg,r)>105 and max(b,gg,r)-min(b,gg,r)<75 and sy<610)
            if sx==54 and sy>400: bush=gg>=r-2 and gg>b+14
            if sky or bush: cv2.floodFill(g.copy(),m,(sx,sy),0,(5,5,5),(5,5,5),4|cv2.FLOODFILL_MASK_ONLY|(255<<8))
    a=(m[1:-1,1:-1]==255).astype(np.uint8)
    a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((9,9)));a=cv2.dilate(a,np.ones((3,3)),iterations=2);a[:,e+2:]=0;a[:,:49]=0
    al=cv2.GaussianBlur(a.astype('f4'),(0,0),1.0)[...,None]
    w.write(np.clip(f*(1-al)+bg*al,0,255).astype(np.uint8))
w.release()
