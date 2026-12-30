import subprocess,sys
M,E=sys.argv[1:3]
# (arquivo, ini, fim, [(legenda, ini, fim) no tempo do arquivo], arquivo de audio, desloc)
C=[('teste-1.mp4',.85,14.0,[(0,1.2,4.1),(1,4.4,5.9),(2,6.6,8.4),(3,8.7,10.3),(4,11.7,13.3)]),
('teste-2.mp4',.05,3.04,[(5,.15,3.04)]),('teste-2.mp4',3.75,6.54,[(6,4.4,6.4)]),('teste-2.mp4',6.54,10.0,[(7,6.7,9.95)]),
('CARD',0,3.6,[]),
('teste-2.mp4',11.4,15.05,[(8,12.25,13.2),(9,13.75,15.05)]),
('teste-3b.mp4',.12,4.1,[(10,.25,3.2)]),('teste-3.mp4',3.75,7.17,[(11,4.6,6.9)]),
('ESPIA',.3,3.6,[(12,.55,2.4)]),('teste-3.mp4',9.8,14.05,[])]
inp=[];f=[];n=0;t=0;caps=[];marks=[]
def add(*a):
    global n; inp.extend(a); n+=1; return n-1
sc='scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,fps=30,format=yuv420p'
for i,(s,a,b,L) in enumerate(C):
    d=round(b-a,3);marks.append((s,round(t,2)))
    if s=='CARD':
        k=add('-loop','1','-t',str(d),'-i',M+'/folha.png'); f.append(f'[{k}:v]scale=1166:2074,crop=1080:1920:43:77-20*t/{d},setsar=1,fps=30,format=yuv420p[v{i}]')
        f.append(f'anullsrc=r=48000:cl=stereo,atrim=0:{d}[a{i}]')
    else:
        v=add('-ss',str(a),'-t',str(d),'-i',(E+'/espia.mkv') if s=='ESPIA' else s)
        au=v if s!='ESPIA' else add('-ss',str(5.9+a),'-t',str(d),'-i','teste-3b.mp4')
        f.append(f'[{v}:v]{sc}[v{i}]')
        f.append(f'[{au}:a]aresample=48000,aformat=channel_layouts=stereo,volume=6dB,apad,atrim=0:{d},asetpts=N/SR/TB,afade=t=in:d=0.03,afade=t=out:st={d-.06}:d=0.06[a{i}]')
    caps+=[(l,t+x-a,t+y-a) for l,x,y in L]; t+=d
f.append(''.join(f'[v{i}][a{i}]' for i in range(len(C)))+f'concat=n={len(C)}:v=1:a=1[V][A]')
p='V'
for l,x,y in caps:
    k=add('-i',f'{M}/l{l}.png'); f.append(f"[{p}][{k}:v]overlay=enable='between(t,{x:.2f},{y:.2f})'[o{l}]"); p=f'o{l}'
ini=C[0][2]-C[0][1]
m=add('-i','trilha.mp3')
f.append(f'[{m}:a]aresample=48000,volume=-17dB,atrim=0:{t-ini:.2f},afade=t=in:d=0.6,afade=t=out:st={t-ini-1.6:.2f}:d=1.6,adelay={int(ini*1000)}:all=1[T]')
f.append('[A][T]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[Z]')
print('dur',round(t,2),marks)
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(f),'-map',f'[{p}]','-map','[Z]','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',f'{t:.2f}','episodio-01.mp4'],check=True)
