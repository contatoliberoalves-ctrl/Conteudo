"""Constantes e utilitários do pipeline de dados da Vereda.
FONTES: pasta com os arquivos baixados por baixar.sh (fora do git)."""
import json, os, pathlib
RAIZ = pathlib.Path(__file__).resolve().parent.parent
DADOS = RAIZ / 'dados'
FONTES = pathlib.Path(os.environ.get('VEREDA_FONTES', RAIZ / 'fontes'))
USFM = ('GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN '
        'HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI '
        '2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV').split()
OSIS = ('Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer '
        'Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal '
        'Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev').split()
IDS = [u.lower() for u in USFM]
VERSOES = {'blj': 'por_blj', 'bpm': 'por_bsl', 'nbv': 'por_onbv', 'blt': 'por_blt', 'tft': 'por_tft'}

def grava(cam, linhas):
    """Um array JSON com um registro por linha."""
    p = DADOS / cam; p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text('[\n' + ',\n'.join(json.dumps(l, ensure_ascii=False, separators=(',', ':')) for l in linhas) + '\n]\n', 'utf-8')
