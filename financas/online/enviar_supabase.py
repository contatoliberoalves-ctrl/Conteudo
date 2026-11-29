#!/usr/bin/env python3
"""Grava no Supabase o que o sync_pluggy.py gerou (versão online do painel).

Uso:  python3 enviar_supabase.py <pasta de saída do sync_pluggy.py>
Variáveis de ambiente (nunca no git nem no chat):
  SUPABASE_URL                 ex.: https://xxxx.supabase.co
  SUPABASE_SERVICE_ROLE_KEY    chave service_role (Project Settings → API); só para este script
"""
import json, os, pathlib, sys
import requests

url, chave = os.environ.get('SUPABASE_URL', '').rstrip('/'), os.environ.get('SUPABASE_SERVICE_ROLE_KEY', '')
if not url or not chave or len(sys.argv) != 2:
    sys.exit('Uso: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... python3 enviar_supabase.py <pasta>')
pasta = pathlib.Path(sys.argv[1])
linhas = [{'col': 'of_inbox', 'id': p.stem, 'data': json.loads(p.read_text(encoding='utf-8'))}
          for p in sorted((pasta / 'of_inbox').glob('*.json'))]
if (pasta / 'openfinance.json').exists():
    linhas.append({'col': 'config', 'id': 'openfinance', 'data': json.loads((pasta / 'openfinance.json').read_text(encoding='utf-8'))})
if not linhas:
    sys.exit(f'Nada para enviar em {pasta}.')
r = requests.post(f'{url}/rest/v1/docs', json=linhas, timeout=60, headers={
    'apikey': chave, 'Authorization': f'Bearer {chave}', 'Content-Type': 'application/json',
    'Prefer': 'resolution=merge-duplicates,return=minimal'})
if r.status_code >= 300:
    sys.exit(f'O Supabase recusou (HTTP {r.status_code}): {r.text[:300]}')
print(f'{len(linhas)} documento(s) gravado(s): ' + ', '.join(f"{l['col']}/{l['id']}" for l in linhas))
