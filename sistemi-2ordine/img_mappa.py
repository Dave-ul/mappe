"""Copie per la mappa dei grafici della spiegazione, solo nero e blu (regola delle mappe): la curva in evidenza
diventa blu, le altre curve colorate nere tratteggiate. Uso: python -I sistemi-2ordine/img_mappa.py"""
from pathlib import Path

BLU = "#1d4ed8"
CARTELLA = Path(__file__).with_name("img")
COPIE = {
    # file della spiegazione -> (file per la mappa, sostituzioni)
    "risposte.svg": ("mappa_risposte.svg", [('stroke="#c00"', f'stroke="{BLU}"'), ('fill="#c00"', f'fill="{BLU}"')]),
    "impulso.svg": ("mappa_impulso.svg", [
        ('stroke="#c00"', f'stroke="{BLU}"'), ('fill="#c00"', f'fill="{BLU}"'),
        ('stroke="#1f5fbf"', 'stroke="#111" stroke-dasharray="5 3"'), ('fill="#1f5fbf"', 'fill="#111"'),
    ]),
}

for sorgente, (destinazione, sostituzioni) in COPIE.items():
    testo = (CARTELLA / sorgente).read_text(encoding="utf-8")
    for vecchio, nuovo in sostituzioni:
        if vecchio not in testo:
            raise SystemExit(f"{sorgente}: manca {vecchio}")
        testo = testo.replace(vecchio, nuovo)
    (CARTELLA / destinazione).write_text(testo, encoding="utf-8")
    print("scritto", destinazione)
