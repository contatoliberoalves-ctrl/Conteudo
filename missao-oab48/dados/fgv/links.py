import re, sys, urllib.request, urllib.parse, http.cookiejar, html
# uso: python3 fgv.py <key> -> lista os links de documentos da página do exame (seccional PE)
key = sys.argv[1]
cj = http.cookiejar.CookieJar()
op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj), urllib.request.ProxyHandler())
url = f'https://oab.fgv.br/home.aspx?key={key}'
s = op.open(url, timeout=40).read().decode('utf-8', 'ignore')
form = {m.group(1): html.unescape(m.group(2)) for m in re.finditer(r'<input type="hidden" name="([^"]+)" id="[^"]*" value="([^"]*)"', s)}
opts = re.findall(r'<option value="(\d+)">\s*([^<]+)', s)
sec = next((v for v, n in opts if 'PE' in n), opts[0][0] if opts else None)
form['ctl00$ContentPlaceHolder1$listSeccional'] = sec
form['__EVENTTARGET'] = 'ctl00$ContentPlaceHolder1$listSeccional'
form['__EVENTARGUMENT'] = ''
r = op.open(urllib.request.Request(url, data=urllib.parse.urlencode(form).encode(), headers={'Content-Type': 'application/x-www-form-urlencoded'}), timeout=40).read().decode('utf-8', 'ignore')
open(f'k{key}_pe.html', 'w').write(r)
for m in re.finditer(r'<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', r, re.S):
    h, t = m.group(1), re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', m.group(2))).strip()
    if 'css' in h or 'fonts.google' in h: continue
    print(t[:90], '|', h[:160])
