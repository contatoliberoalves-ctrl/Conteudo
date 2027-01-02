# python3 add.py : acrescenta cortes (JSON no stdin) ao fim de cortes.json
import json,sys
c=json.load(open('cortes.json'))+json.load(sys.stdin)
open('cortes.json','w').write('['+',\n'.join(json.dumps(x) for x in c)+']\n')
