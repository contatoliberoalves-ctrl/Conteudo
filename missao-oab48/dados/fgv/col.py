import subprocess, sys, re
# uso: python3 col.py prova.pdf saida.txt -> texto em ordem de leitura (coluna esquerda, depois direita)
pdf, out = sys.argv[1], sys.argv[2]
n = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout).group(1))
partes = []
for p in range(2, n + 1):
    for x in (0, 298):
        t = subprocess.run(['pdftotext', '-raw', '-f', str(p), '-l', str(p), '-x', str(x), '-y', '0', '-W', '298', '-H', '842', pdf, '-'], capture_output=True, text=True).stdout
        partes.append(t)
open(out, 'w').write('\n'.join(partes))
