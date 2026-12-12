"""Monta os reels: plano de tempo, fundos (ffmpeg), locução e trilha.
Depois chama overlay.mjs, que desenha os grafismos e gera saida/<id>.mp4.
Uso: python3 montar.py [id ...]   (rode tts.py antes)
Fotos e vídeo de origem: pasta src/ (fora do git) ou REELS_SRC."""
import json, os, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SRC = os.environ.get('REELS_SRC', os.path.join(AQUI, 'src'))
ROT = json.load(open(os.path.join(AQUI, 'roteiros.json')))
FPS, W, H = 30, 1080, 1920
GAP, CAUDA = 0.18, 1.6


def sh(*a):
    subprocess.run(a, check=True)


def fundo(bg, dur, out):
    n = round(dur * FPS)
    if bg[0] == 'video':
        # leve aproximação contínua sobre o vídeo
        vf = (f"scale={W}:{H},scale=w='{W}*(1.04+0.06*t/{dur})':h=-2:eval=frame,"
              f"crop={W}:{H},fps={FPS},eq=contrast=1.06:saturation=1.12")
        sh('ffmpeg', '-v', 'error', '-y', '-stream_loop', '-1', '-ss', str(bg[1]), '-i', f'{SRC}/video.mp4',
           '-t', f'{dur:.3f}', '-vf', vf, '-frames:v', str(n), '-an', '-c:v', 'libx264', '-preset', 'veryfast',
           '-crf', '14', '-pix_fmt', 'yuv420p', out)
    else:
        img = f'{SRC}/img/{bg[1]}.webp'
        vf = (f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},"
              f"zoompan=z='1+0.12*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS},"
              f"eq=contrast=1.05:saturation=1.1")
        sh('ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', img, '-vf', vf, '-frames:v', str(n),
           '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', out)


def main(so):
    for v in ROT:
        if so and v['id'] not in so:
            continue
        d = os.path.join(AQUI, 'build', v['id'])
        tempos = json.load(open(os.path.join(d, 'tempos.json')))
        t, cenas, lista, sons = 0.0, [], [], []
        for i, (c, tp) in enumerate(zip(v['cenas'], tempos)):
            dur = tp['dur'] + GAP + (CAUDA if i == len(tempos) - 1 else 0)
            dur = round(dur * FPS) / FPS
            cenas.append({**c, 'ini': t, 'dur': dur,
                          'palavras': [{**p, 'ini': p['ini'] + t} for p in tp['palavras']]})
            mp4 = os.path.join(d, f'fundo-{i}.mp4')
            fundo(c['bg'], dur, mp4)
            lista.append(f"file '{mp4}'")
            sons.append((os.path.join(d, f'cena-{i}.wav'), t))
            t += dur
        total = t
        open(os.path.join(d, 'lista.txt'), 'w').write('\n'.join(lista))
        sh('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', os.path.join(d, 'lista.txt'),
           '-c', 'copy', os.path.join(d, 'fundo.mp4'))
        # locução: cada cena no seu tempo
        ins, fil = [], []
        for k, (wav, t0) in enumerate(sons):
            ins += ['-i', wav]
            fil.append(f'[{k}]adelay={int(t0*1000)}:all=1[a{k}]')
        fil.append(''.join(f'[a{k}]' for k in range(len(sons))) + f'amix=inputs={len(sons)}:normalize=0,apad,atrim=0:{total:.3f}[o]')
        sh('ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fil), '-map', '[o]', '-ar', '48000',
           os.path.join(d, 'voz.wav'))
        sh('python3', os.path.join(AQUI, 'musica.py'), f'{total:.3f}', os.path.join(d, 'musica.wav'))
        # mix: trilha abaixa quando a voz fala
        sh('ffmpeg', '-v', 'error', '-y', '-i', os.path.join(d, 'voz.wav'), '-i', os.path.join(d, 'musica.wav'),
           '-filter_complex',
           '[0]asplit[v1][v2];[1]volume=0.33[m];[m][v2]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[md];'
           '[v1]volume=1.25,acompressor=threshold=0.25:ratio=3[vv];[vv][md]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]',
           '-map', '[o]', '-ac', '2', '-ar', '48000', os.path.join(d, 'audio.wav'))
        json.dump({'id': v['id'], 'total': total, 'fps': FPS, 'cenas': cenas}, open(os.path.join(d, 'plano.json'), 'w'),
                  ensure_ascii=False, indent=1)
        print(v['id'], f'{total:.2f}s')


main(sys.argv[1:])
