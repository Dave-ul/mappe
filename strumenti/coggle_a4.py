"""Adatta i PDF esportati da Coggle ("Scarica PDF") a un foglio A4 orizzontale da stampare.

Taglia i bordi bianchi (la scritta "coggle - made for free" in alto a sinistra non conta per il ritaglio),
poi mette la mappa al centro dell'A4 con margini fissi, in vettoriale.
Uso: venv/bin/python -I strumenti/coggle_a4.py <uscita.pdf> <coggle1.pdf> [<coggle2.pdf> ...]
Ogni ingresso diventa una pagina dell'uscita.
"""
import sys
from pathlib import Path

import pymupdf

A4_ORIZZ = pymupdf.paper_rect("a4-l")
MARGINE_PT = 20          # circa 7 mm, dentro l'area stampabile delle stampanti comuni
DPI_RICERCA = 40         # risoluzione bassa: serve solo a trovare dove c'è inchiostro
SOGLIA_BIANCO = 245      # pixel più chiari di così contano come carta
LOGO_PT = (170, 60)      # riquadro in alto a sinistra con il marchio Coggle, escluso dal ritaglio
BORDO_PT = 8             # aria intorno al disegno ritagliato


def area_disegno(pagina):
    """Rettangolo (in punti) che contiene tutto ciò che non è bianco, logo escluso."""
    pix = pagina.get_pixmap(dpi=DPI_RICERCA, colorspace=pymupdf.csGRAY)
    scala = 72 / DPI_RICERCA
    xs, ys = [], []
    for y in range(pix.height):
        riga = pix.samples[y * pix.stride: y * pix.stride + pix.width]
        for x, v in enumerate(riga):
            if v < SOGLIA_BIANCO and not (x * scala < LOGO_PT[0] and y * scala < LOGO_PT[1]):
                xs.append(x)
                ys.append(y)
    if not xs:
        raise ValueError(f"pagina vuota: {pagina.parent.name}")
    r = pymupdf.Rect(min(xs) * scala, min(ys) * scala, (max(xs) + 1) * scala, (max(ys) + 1) * scala)
    return (r + (-BORDO_PT, -BORDO_PT, BORDO_PT, BORDO_PT)) & pagina.rect


def main():
    if len(sys.argv) < 3:
        sys.exit("uso: coggle_a4.py <uscita.pdf> <coggle1.pdf> [...]")
    uscita, ingressi = Path(sys.argv[1]), [Path(p) for p in sys.argv[2:]]
    out = pymupdf.open()
    utile = A4_ORIZZ + (MARGINE_PT, MARGINE_PT, -MARGINE_PT, -MARGINE_PT)
    for p in ingressi:
        src = pymupdf.open(p)
        if src.page_count != 1:
            raise ValueError(f"{p.name}: atteso 1 pagina, trovate {src.page_count}")
        clip = area_disegno(src[0])
        pag = out.new_page(width=A4_ORIZZ.width, height=A4_ORIZZ.height)
        pag.show_pdf_page(utile, src, 0, clip=clip, keep_proportion=True)
        scala = min(utile.width / clip.width, utile.height / clip.height)
        print(f"{p.name}: ritaglio {clip.width:.0f}x{clip.height:.0f} pt, scala {scala:.2f}")
    out.save(uscita, garbage=3, deflate=True)
    print("scritto", uscita)


if __name__ == "__main__":
    main()
