"""Gera a locução de cada cena (edge-tts) com o tempo de cada palavra.
Saída: build/<id>/cena-<n>.wav e build/<id>/tempos.json
No ambiente em nuvem, o certificado do proxy precisa estar no certifi (veja README)."""
import asyncio, json, os, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
ROT = json.load(open(os.path.join(AQUI, 'roteiros.json')))
TROCA = {'Dúces': 'Dooces', 'Kínder': 'Kinder', 'nutéla': 'Nutella'}


async def cena(texto, voz, rate, pitch, mp3):
    import edge_tts
    c = edge_tts.Communicate(texto, voz, rate=rate, pitch=pitch, boundary='WordBoundary')
    palavras, audio = [], bytearray()
    async for ch in c.stream():
        if ch['type'] == 'audio':
            audio += ch['data']
        elif ch['type'] == 'WordBoundary':
            t = ch['text']
            for a, b in TROCA.items():
                t = t.replace(a, b)
            palavras.append({'t': t, 'ini': ch['offset'] / 1e7, 'dur': ch['duration'] / 1e7})
    open(mp3, 'wb').write(audio)
    return palavras


def dur(wav):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).decode())


async def main(so):
    for v in ROT:
        if so and v['id'] not in so:
            continue
        d = os.path.join(AQUI, 'build', v['id'])
        os.makedirs(d, exist_ok=True)
        out = []
        for i, c in enumerate(v['cenas']):
            mp3 = os.path.join(d, f'cena-{i}.mp3')
            wav = os.path.join(d, f'cena-{i}.wav')
            pal = await cena(c['fala'], v['voz'], v['rate'], v['pitch'], mp3)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ar', '48000', '-ac', '1', wav], check=True)
            out.append({'palavras': pal, 'dur': dur(wav)})
            print(v['id'], i, round(out[-1]['dur'], 2), 's')
        json.dump(out, open(os.path.join(d, 'tempos.json'), 'w'), ensure_ascii=False, indent=1)


asyncio.run(main(sys.argv[1:]))
