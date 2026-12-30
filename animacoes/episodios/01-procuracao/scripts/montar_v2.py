import subprocess,sys
from concurrent.futures import ThreadPoolExecutor
S=sys.argv[1];M=S+'/m';N=S+'/n';X=S+'/fx'
# arquivo, ini, fim, velocidade, camera(p=soco,i=aproxima,t=tremor,n=nada), instante do tremor, legendas
C=[('acao-1.mp4',0,2.1,1,'t',1.35,[('gancho',.25,2.1)]),
('acao-1.mp4',2.95,6.45,1,'t',.35,[(0,3.05,6.45)]),
('acao-1.mp4',7.15,8.7,1,'p',0,[(1,7.4,8.7)]),
('acao-1.mp4',8.92,11.0,1,'n',0,[(2,9.2,11.0)]),
('acao-1.mp4',12.7,14.85,1,'n',0,[(3,13.6,14.85)]),
('VOZ',11.3,13.85,1,'i',0,[(4,11.75,13.4)]),
('teste-2.mp4',.1,3.04,1,'p',0,[(5,.15,3.04)]),
('teste-2.mp4',4.35,6.2,1,'i',0,[(6,4.4,6.2)]),
('teste-2.mp4',6.7,9.8,1,'p',0,[(7,6.75,9.8)]),
('f1',0,1.3,1,'t',0,[]),('f2',0,2.0,1,'t',0,[]),
('teste-2.mp4',12.2,12.85,1,'p',0,[(8,12.2,12.85)]),
('teste-2.mp4',13.7,15.0,1,'i',0,[(9,13.75,15.0)]),
('teste-3b.mp4',.2,3.05,1,'p',0,[(10,.25,3.05)]),
('teste-3b.mp4',3.05,4.4,1.7,'t',.62,[]),
('teste-3.mp4',4.1,6.95,1,'t',0,[(11,4.6,6.95)]),
('espia',.45,2.25,1,'p',0,[(12,.55,2.25)]),
('espia',2.25,3.75,1.9,'t',.7,[]),
('teste-3.mp4',10,13.4,1.45,'i',0,[])]
def seg(i):
    s,a,b,v,cam,q,L=C[i];n=round((b-a)/v*30);d=n/30
    T='(on/30)'
    z={'n':'1.03','p':f'1.03+0.10*min(1,{T}/0.13)','i':f'1.03+0.14*{T}/{d}','t':'1.06'}[cam]
    sh=f'if(gte({T},{q}),exp(-7*({T}-{q}))*sin(75*({T}-{q})),0)' if cam=='t' else '0'
    zp=f"scale=2160:3840:force_original_aspect_ratio=increase:flags=bicubic,crop=2160:3840,setsar=1,zoompan=z='{z}':x='iw/2-iw/zoom/2+44*({sh})':y='(ih-ih/zoom)*0.35+50*({sh})':d=1:s=1080x1920:fps=30,format=yuv420p"
    c=['ffmpeg','-v','error','-y']
    if s in('f1','f2'):
        c+=['-loop','1','-framerate','30','-t',str(d+.2),'-i',f'{N}/{s}.png','-f','lavfi','-t',str(d),'-i','anullsrc=r=48000:cl=stereo'];af='anull'
    else:
        vid={'VOZ':'teste-1.mp4','espia':S+'/espia.mkv'}.get(s,s);au={'VOZ':N+'/voz.wav','espia':'teste-3b.mp4'}.get(s,s)
        ao=a-11.3 if s=='VOZ' else a+5.9 if s=='espia' else a
        c+=['-ss',str(a),'-t',str(b-a),'-i',vid,'-ss',str(ao),'-t',str(b-a),'-i',au];af=f'atempo={v},volume=6dB'
    c+=['-filter_complex',f'[0:v]setpts=(PTS-STARTPTS)/{v},fps=30,{zp},tpad=stop_mode=clone:stop_duration=1[v];[1:a]{af},aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{d},afade=t=in:d=0.02,afade=t=out:st={d-.04}:d=0.04[a]','-map','[v]','-map','[a]','-frames:v',str(n),'-t',str(d),'-c:v','libx264','-preset','ultrafast','-crf','12','-c:a','pcm_s16le',f'{N}/s{i}.mkv']
    subprocess.run(c,check=True);return d
with ThreadPoolExecutor(3) as e: D=list(e.map(seg,range(len(C))))
st=[sum(D[:i]) for i in range(len(D))];tot=sum(D)
inp=[];f=[];k=0
def add(*a):
    global k;inp.extend(a);k+=1;return k-1
for i in range(len(C)): add('-i',f'{N}/s{i}.mkv')
f.append(''.join(f'[{i}:v][{i}:a]' for i in range(len(C)))+f'concat=n={len(C)}:v=1:a=1[V][A]');p='V'
for i,c in enumerate(C):
    for l,x,y in c[6]:
        n=add('-i',f'{N}/gancho.png' if l=='gancho' else f'{M}/l{l}.png');o=f'o{n}'
        f.append(f"[{p}][{n}:v]overlay=enable='between(t,{st[i]+(x-c[1])/c[3]:.3f},{st[i]+(y-c[1])/c[3]-.01:.3f})'[{o}]");p=o
F=[('impacto',st[1]+.35,-4),('whoosh',st[2]-.1,-9),('whoosh',st[4]-.1,-10),('risco',st[5]+1.75,-7),('whoosh',st[6]-.1,-9),('papel',st[9],2),('impacto',st[9],-6),('papel',st[10],2),('impacto',st[10],-6),('porta',st[14]+.55,-3),('porta',st[17]+.6,-3)]
m=[]
for j,(n,t,g) in enumerate(F):
    q=add('-i',f'{X}/{n}.mp3');f.append(f'[{q}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g}dB,adelay={int(max(t,0)*1000)}:all=1[x{j}]');m.append(f'[x{j}]')
q=add('-i',X+'/trilha2.mp3');par=st[5]+1.75;vol=st[6]
f.append(f"[{q}:a]aresample=48000,aformat=channel_layouts=stereo,volume=-15dB,volume='if(between(t,{par},{vol}),0,1)':eval=frame,atrim=0:{tot},afade=t=out:st={tot-1}:d=1[T]")
f.append('[A][T]'+''.join(m)+f'amix=inputs={len(m)+2}:duration=first:normalize=0,loudnorm=I=-14.5:TP=-1.5:LRA=11,aresample=48000[Z]')
print('dur',round(tot,2),[round(x,2) for x in st])
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(f),'-map',f'[{p}]','-map','[Z]','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(tot),'episodio-01-v2.mp4'],check=True)
