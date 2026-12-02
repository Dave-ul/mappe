"""Divide ogni mappa esportata da Coggle su due fogli A4 da affiancare, con il testo più grande.

Il taglio cade vicino al centro, nella colonna con meno inchiostro, così non spezza le scritte.
I due fogli hanno la stessa scala e la stessa altezza; una striscia di sovrapposizione con una linea
tratteggiata indica dove sovrapporli (o tagliare). Per ogni mappa sceglie l'orientamento (verticale o
orizzontale) che dà il testo più grande.
Uso: venv/bin/python -I strumenti/coggle_2fogli.py <uscita.pdf> <coggle1.pdf> [<coggle2.pdf> ...]
"""
import sys
from pathlib import Path

import pymupdf

sys.path.insert(0, str(Path(__file__).resolve().parent))  # -I toglie la cartella dello script
from coggle_a4 import DPI_RICERCA, SOGLIA_BIANCO, area_disegno

MARGINE_PT = 20             # circa 7 mm
SOVRAPPOSIZIONE_PT = 12     # striscia di disegno ripetuta su entrambi i fogli (punti della mappa originale)
CERCA_TAGLIO = 0.15         # il taglio si cerca entro ±15% della larghezza attorno al centro
GRIGIO = (0.55, 0.55, 0.55)


def colonna_di_taglio(pagina, clip):
    """x (in punti) vicino al centro di clip dove passa meno inchiostro."""
    pix = pagina.get_pixmap(dpi=DPI_RICERCA, colorspace=pymupdf.csGRAY, clip=clip)
    scala = 72 / DPI_RICERCA
    centro = pix.width // 2
    raggio = int(pix.width * CERCA_TAGLIO)
    def inchiostro(x):
        return sum(pix.samples[y * pix.stride + x] < SOGLIA_BIANCO for y in range(pix.height))
    migliore = min(range(centro - raggio, centro + raggio + 1), key=lambda x: (inchiostro(x), abs(x - centro)))
    return clip.x0 + migliore * scala


def fogli(src, nome, out):
    pag = src[0]
    clip = area_disegno(pag)
    xs = colonna_di_taglio(pag, clip)
    sx = pymupdf.Rect(clip.x0, clip.y0, xs + SOVRAPPOSIZIONE_PT, clip.y1)
    dx = pymupdf.Rect(xs - SOVRAPPOSIZIONE_PT, clip.y0, clip.x1, clip.y1)
    larg = max(sx.width, dx.width)
    scelta = []
    for formato in ("a4", "a4-l"):
        foglio = pymupdf.paper_rect(formato)
        s = min((foglio.width - 2 * MARGINE_PT) / larg, (foglio.height - 2 * MARGINE_PT) / clip.height)
        scelta.append((s, foglio, formato))
    s, foglio, formato = max(scelta)
    y0 = (foglio.height - clip.height * s) / 2
    for i, parte in enumerate((sx, dx)):
        p = out.new_page(width=foglio.width, height=foglio.height)
        w = parte.width * s
        # foglio 1 allineato al bordo destro, foglio 2 al sinistro: affiancati, il disegno continua
        x0 = foglio.width - MARGINE_PT - w if i == 0 else MARGINE_PT
        p.show_pdf_page(pymupdf.Rect(x0, y0, x0 + w, y0 + clip.height * s), src, 0, clip=parte)
        xl = foglio.width - MARGINE_PT - SOVRAPPOSIZIONE_PT * s if i == 0 else MARGINE_PT + SOVRAPPOSIZIONE_PT * s
        p.draw_line((xl, MARGINE_PT / 2), (xl, foglio.height - MARGINE_PT / 2), color=GRIGIO, width=0.6, dashes="[4 3] 0")
        nota = f"{nome} · foglio {i + 1}/2 · " + ("affianca a destra il foglio 2: sovrapponi le linee tratteggiate"
                                                 if i == 0 else "affianca a sinistra il foglio 1")
        p.insert_text((MARGINE_PT, foglio.height - 7), nota, fontsize=7, color=GRIGIO)
    print(f"{nome}: {formato}, scala {s:.2f}, taglio a x={xs:.0f} su {clip.x0:.0f}-{clip.x1:.0f}")


def main():
    if len(sys.argv) < 3:
        sys.exit("uso: coggle_2fogli.py <uscita.pdf> <coggle1.pdf> [...]")
    out = pymupdf.open()
    for p in map(Path, sys.argv[2:]):
        src = pymupdf.open(p)
        if src.page_count != 1:
            raise ValueError(f"{p.name}: atteso 1 pagina, trovate {src.page_count}")
        fogli(src, p.stem.replace("_", " "), out)
    out.save(sys.argv[1], garbage=3, deflate=True)
    print("scritto", sys.argv[1])


if __name__ == "__main__":
    main()
