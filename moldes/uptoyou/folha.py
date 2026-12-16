import sys
from PIL import Image
doc, pags, out = sys.argv[1], sys.argv[2].split(','), sys.argv[3]
w = int(sys.argv[4]) if len(sys.argv) > 4 else 620
ims = [Image.open(f'saida/{doc}/{p}.png').convert('RGB') for p in pags]
h = int(ims[0].height * w / ims[0].width)
s = Image.new('RGB', (w * len(ims) + 8 * (len(ims) - 1), h), '#888')
for i, im in enumerate(ims): s.paste(im.resize((w, h), Image.LANCZOS), (i * (w + 8), 0))
s.save(out, quality=88)
