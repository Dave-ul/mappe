"""Copie per la mappa dei grafici di grafici.py, solo nero e blu (regola delle mappe): curva blu, asintoti e
tangenti neri tratteggiati, guide grigie nere. Uso: python -I sistemi-laplace/img_mappa.py"""
from pathlib import Path

BLU, NERO = "#1d4ed8", "#111"
CARTELLA = Path(__file__).with_name("img")
SOSTITUZIONI = [("#1f5fbf", BLU), ("#c0392b", NERO), ("#888", NERO)]

for nome in ("gradino_rc", "rampa_rc", "svuotamento"):
    testo = (CARTELLA / f"{nome}.svg").read_text(encoding="utf-8")
    for vecchio, nuovo in SOSTITUZIONI:
        if vecchio not in testo:
            raise SystemExit(f"{nome}.svg: manca {vecchio}")
        testo = testo.replace(vecchio, nuovo)
    (CARTELLA / f"mappa_{nome}.svg").write_text(testo, encoding="utf-8")
    print("scritto", f"mappa_{nome}.svg")
