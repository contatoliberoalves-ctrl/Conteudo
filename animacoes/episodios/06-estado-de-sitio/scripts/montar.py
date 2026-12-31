# python3 montar.py <pasta com legendas PNG> <pasta de efeitos>   (rodar dentro de saida/)
import subprocess,sys
from concurrent.futures import ThreadPoolExecutor
M,X=sys.argv[1:3]
# arquivo, ini, fim, velocidade, tremor (s no trecho, ou None), legendas (png, ini, fim no arquivo)
C=__import__('json').load(open('../scripts/cortes.json'))
def seg(i):
    s,a,b,v,q,L=C[i];n=round((b-a)/v*30);d=n/30;T='(on/30)'
    sh=f'if(gte({T},{q}),exp(-6*({T}-{q}))*sin(75*({T}-{q})),0)' if q is not None else '0'
    z='1.07' if q is not None else f'1.0+0.04*{T}/{d}'
    vf=f"setpts=(PTS-STARTPTS)/{v},fps=30,scale=2160:3840:force_original_aspect_ratio=increase:flags=bicubic,crop=2160:3840,setsar=1,zoompan=z='{z}':x='iw/2-iw/zoom/2+55*({sh})':y='(ih-ih/zoom)*0.4+60*({sh})':d=1:s=1080x1920:fps=30,format=yuv420p,tpad=stop_mode=clone:stop_duration=1"
    af=f'volume=4dB,aresample=48000,aformat=channel_layouts=stereo,atempo={max(v,.5)},apad,atrim=0:{d},afade=t=in:d=0.02,afade=t=out:st={d-.05}:d=0.05'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(b-a),'-i',s,'-filter_complex',f'[0:v]{vf}[v];[0:a]{af}[a]','-map','[v]','-map','[a]','-frames:v',str(n),'-t',str(d),'-c:v','libx264','-preset','ultrafast','-crf','12','-c:a','pcm_s16le',f'{M}/s{i}.mkv'],check=True)
    return d
with ThreadPoolExecutor(3) as e: D=list(e.map(seg,range(len(C))))
st=[sum(D[:i]) for i in range(len(D))];tot=sum(D);inp=[];k=0
def add(p):
    global k;inp.extend(['-i',p]);k+=1;return k-1
for i in range(len(C)): add(f'{M}/s{i}.mkv')
f=[''.join(f'[{i}:v][{i}:a]' for i in range(len(C)))+f'concat=n={len(C)}:v=1:a=1[V][A]'];p='V'
fx=[]
for i,c in enumerate(C):
    if c[4] is not None: fx.append(('impacto.mp3',st[i]+c[4],-5))
    for l,x,y in c[5]:
        n=add(f'{M}/{l}.png');f.append(f"[{p}][{n}:v]overlay=enable='between(t,{st[i]+(x-c[1])/c[3]:.3f},{st[i]+(y-c[1])/c[3]-.01:.3f})'[o{n}]");p=f'o{n}'
        if l[0]=='r' or l=='cta': fx.append((X+'/whoosh.mp3',st[i]+(x-c[1])/c[3]-.1,-12))
        if l=='l6': fx.append(('luzes.mp3',st[i]+(y-c[1])/c[3]-1.2,-8))
n=add(f'{M}/marca.png');cta=[st[i] for i,c in enumerate(C) if any(l[0]=='cta' for l in c[5])]
f.append(f"[{p}][{n}:v]overlay=enable='lt(t,{cta[0] if cta else tot})'[mk]");p='mk'
m=[]
for j,(n,t,g) in enumerate(fx):
    q=add(n);f.append(f'[{q}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g}dB,adelay={int(max(t,0)*1000)}:all=1[x{j}]');m.append(f'[x{j}]')
q=add('trilha-v2.mp3')
f.append(f'[{q}:a]aresample=48000,aformat=channel_layouts=stereo,volume=-9dB,apad,atrim=0:{tot},afade=t=out:st={tot-1.5}:d=1.5[T0];[A]asplit[A1][K];[T0][K]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=350[T]')
f.append('[A1][T]'+''.join(m)+f'amix=inputs={len(m)+2}:duration=first:normalize=0,loudnorm=I=-14.5:TP=-1.5:LRA=11,aresample=48000[Z]')
print('dur',round(tot,2),[round(x,2) for x in st])
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(f),'-map',f'[{p}]','-map','[Z]','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','4.5M','-bufsize','9M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(tot),'episodio-06-v2.mp4'],check=True)
