"""Monta o .zip do Vereda para hospedagem própria com cPanel (HostGator e parecidas): é só extrair na pasta do domínio ou subdomínio.
Uso: python3 scripts/hospedagem.py /pasta/vereda.zip"""
import sys, zipfile
from pathlib import Path
R = Path(__file__).resolve().parent.parent
HT = '''Options -Indexes
DirectoryIndex index.html
AddType text/javascript .js
AddType image/webp .webp
AddType image/svg+xml .svg
AddDefaultCharset utf-8
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !=https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=302,L]
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml
</IfModule>
<IfModule mod_headers.c>
Header set X-Content-Type-Options nosniff
Header set X-Frame-Options DENY
Header set Referrer-Policy strict-origin-when-cross-origin
Header set Cache-Control "no-cache"
<FilesMatch "\\.(webp|jpg|png|woff2)$">
Header set Cache-Control "public, max-age=604800"
</FilesMatch>
</IfModule>
'''
n = 0
with zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for p in sorted(R.rglob('*')):
        r = p.relative_to(R).as_posix()
        if p.is_dir() or r.split('/')[0] in ('scripts', 'conteudo', 'supabase', 'README.md', 'vercel.json') or p.name.startswith('.') or '__pycache__' in r: continue
        z.write(p, r); n += 1
    z.writestr('.htaccess', HT)
print(n, 'arquivos')
