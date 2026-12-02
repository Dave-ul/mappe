# Stampa le pagine OCR del libro togliendo esercizi, testi francesi, "Oltre nel tempo" e intestazioni.
import re, sys
from pathlib import Path
D = Path(sys.argv[1]); a, b = int(sys.argv[2]), int(sys.argv[3])
FR = re.compile(r"\b(les|des|est|qui|que|du|une|dans|avec|pour|sur|ses|leur|aux|mon|ton|vous|nous)\b", re.I)
SALTA_INIZIO = re.compile(r"(sercizi|per parlare di letteratura|comprendere e analizzare|laboratorio digitale|perché ci ri|perch[eé] ci riguard|QUADERNO DI|DILESSICO|Allénati|In lingua originale|IN LINGUA ORIGINALE)", re.I)
RIPRENDI = re.compile(r"^(INTERPRETAZIONI|ANALISI DEL TESTO|.{0,3}NAL\|?S\|? DEL TESTO|PER ORIENTARSI|Oltre nel tempo)", re.I)
TESTA = re.compile(r"(CAPITOLO \d+ .*\d+\s*$|La seconda metà dell|Il Decadentismo \d|^\d+ Il Decadentismo|Giovanni Pascoli \d+$|Gabriele d.Annunzio \d+$)")
for p in range(a, b + 1):
    f = D / f"p{p}.txt"
    if not f.exists(): print(f"=== p{p} MANCA"); continue
    print(f"=== p{p}")
    salta = False; oltre = 0
    for r in f.read_text().splitlines():
        s = r.strip()
        if len(s) <= 3 or TESTA.search(s): continue
        if RIPRENDI.search(s): salta = False
        if s.startswith("Oltre nel tempo"): oltre = 3
        if SALTA_INIZIO.search(s): salta = True
        if salta: continue
        if oltre:
            oltre -= 1
            if oltre == 0: salta = True
        if len(FR.findall(s)) >= 3: continue
        print(s[:250])
