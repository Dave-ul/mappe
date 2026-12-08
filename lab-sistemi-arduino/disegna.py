"""Disegna in img/ le figure SVG della spiegazione del laboratorio di Sistemi (Arduino): tempi dell'HC-SR04,
display a 7 segmenti e cifre (calcolate dai codici dello sketch), partitore del fotoresistore, pulsante.
Uso: python3 -I lab-sistemi-arduino/disegna.py (dalla radice del repo)"""
import pathlib
import re

QUI = pathlib.Path(__file__).parent
CARTELLA = QUI / "img"
BLU = "#1f5fa8"
ROSSO = "#b03030"
GRIGIO = "#999"
TESTA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="serif" font-size="13">\n'
SEGMENTI = "abcdefg"


def salva(nome, testo):
    CARTELLA.mkdir(exist_ok=True)
    (CARTELLA / f"{nome}.svg").write_text(testo + "</svg>\n")


def linea(punti, colore="#000", spessore=1.6, extra=""):
    d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in punti)
    return f'<path d="{d}" stroke="{colore}" stroke-width="{spessore}" fill="none" {extra}/>\n'


def testo(x, y, t, ancora="middle", colore="#000", corpo=12, stile="normal"):
    return (f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{ancora}" fill="{colore}" font-size="{corpo}" '
            f'font-style="{stile}">{t}</text>\n')


def codici_cifre():
    """Legge l'array CIFRE dallo sketch del display, così figura e programma non possono divergere."""
    ino = (QUI / "sketch/display7_pulsante_led/display7_pulsante_led.ino").read_text()
    return [int(b, 2) for b in re.findall(r"0b([01]{7})", ino)]


def tempi():
    """Trigger da 10 us, 8 impulsi a 40 kHz emessi dal sensore, impulso di eco lungo quanto il tempo di volo."""
    w, h = 600, 210
    s = TESTA.format(w=w, h=h)
    righe = [("Trigger (D8)", 40), ("Ultrasuoni", 105), ("Echo (D9)", 170)]
    for nome, y in righe:
        s += testo(8, y - 8, nome, "start", corpo=12)
    s += linea([(100, 40), (130, 40), (130, 15), (160, 15), (160, 40), (540, 40)], BLU, 2)
    s += testo(145, 10, "≥ 10 µs", corpo=11)
    for k in range(8):
        x = 175 + k * 9
        s += linea([(x, 105), (x, 82), (x + 4.5, 82), (x + 4.5, 105)], GRIGIO, 1.3)
    s += linea([(100, 105), (175, 105)], GRIGIO, 1.3) + linea([(247, 105), (540, 105)], GRIGIO, 1.3)
    s += testo(211, 75, "8 impulsi a 40 kHz", corpo=11)
    s += linea([(100, 170), (250, 170), (250, 140), (450, 140), (450, 170), (540, 170)], ROSSO, 2)
    s += linea([(250, 186), (450, 186)], "#000", 1, 'marker-start="url(#f)" marker-end="url(#f)"')
    s += testo(350, 202, "durata = tempo di volo (andata e ritorno): 150 µs…25 ms; 38 ms senza ostacolo", corpo=11)
    s = s.replace(">\n", '><defs><marker id="f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" '
                  'markerHeight="7" orient="auto-start-reverse" markerUnits="userSpaceOnUse">'
                  '<path d="M0 0 L10 5 L0 10z"/></marker></defs>\n', 1)
    salva("tempi", s)


def _segmento(nome, x0, y0, L, acceso, spessore=9):
    """Posizione dei segmenti come sul display: a in alto, poi in senso orario, g al centro."""
    pos = {"a": ((x0, y0), (x0 + L, y0)), "b": ((x0 + L, y0), (x0 + L, y0 + L)),
           "c": ((x0 + L, y0 + L), (x0 + L, y0 + 2 * L)), "d": ((x0, y0 + 2 * L), (x0 + L, y0 + 2 * L)),
           "e": ((x0, y0 + L), (x0, y0 + 2 * L)), "f": ((x0, y0), (x0, y0 + L)),
           "g": ((x0, y0 + L), (x0 + L, y0 + L))}
    (xa, ya), (xb, yb) = pos[nome]
    m = spessore * 0.7
    if ya == yb:
        xa, xb = xa + m, xb - m
    else:
        ya, yb = ya + m, yb - m
    colore = ROSSO if acceso else "#eee"
    return (f'<path d="M{xa:.1f} {ya:.1f} L{xb:.1f} {yb:.1f}" stroke="{colore}" stroke-width="{spessore}" '
            f'stroke-linecap="round"/>\n')


def display():
    """Display con i nomi dei segmenti, punto decimale e i due tipi (catodo comune e anodo comune)."""
    w, h = 470, 200
    s = TESTA.format(w=w, h=h)
    x0, y0, L = 40, 25, 70
    for nome in SEGMENTI:
        s += _segmento(nome, x0, y0, L, True, 12)
    etich = {"a": (x0 + L / 2, y0 - 10), "b": (x0 + L + 14, y0 + L / 2), "c": (x0 + L + 14, y0 + 1.5 * L),
             "d": (x0 + L / 2, y0 + 2 * L + 22), "e": (x0 - 14, y0 + 1.5 * L), "f": (x0 - 14, y0 + L / 2),
             "g": (x0 + L / 2, y0 + L - 10)}
    for n, (x, y) in etich.items():
        s += testo(x, y + 4, n, corpo=14, stile="italic")
    s += f'<circle cx="{x0 + L + 16}" cy="{y0 + 2 * L + 4}" r="5" fill="{ROSSO}"/>' + testo(x0 + L + 30, y0 + 2 * L + 8, "dp", corpo=12)
    # catodo comune: LED con i catodi insieme a massa
    def diodi(xb, titolo, catodo):
        out = testo(xb + 80, 20, titolo, corpo=12)
        for k in range(4):
            x = xb + 20 + k * 40
            out += linea([(x, 40), (x, 70)])
            if catodo:   # anodo in alto, triangolo verso il basso
                out += f'<path d="M{x - 8} 70 L{x + 8} 70 L{x} 84 Z" fill="none" stroke="#000" stroke-width="1.6"/>'
                out += linea([(x - 8, 84), (x + 8, 84)])
            else:        # anodo in basso, triangolo verso l'alto
                out += f'<path d="M{x - 8} 84 L{x + 8} 84 L{x} 70 Z" fill="none" stroke="#000" stroke-width="1.6"/>'
                out += linea([(x - 8, 70), (x + 8, 70)])
            out += linea([(x, 84), (x, 110)]) + testo(x, 36, "abcd"[k] if k < 3 else "…", corpo=11, stile="italic")
        out += linea([(xb + 20, 110), (xb + 140, 110)]) + linea([(xb + 80, 110), (xb + 80, 130)])
        out += testo(xb + 80, 146, "comune → GND" if catodo else "comune → 5 V", corpo=11)
        out += testo(xb + 80, 166, "segmento acceso = HIGH" if catodo else "segmento acceso = LOW", corpo=11,
                     colore=BLU)
        out += testo(xb + 80, 184, "(una R da 220 Ω per segmento)", corpo=10)
        return out
    s += diodi(160, "catodo comune", True) + diodi(310, "anodo comune", False)
    salva("display", s)


def cifre():
    codici = codici_cifre()
    L, passo = 26, 44
    s = TESTA.format(w=10 * passo + 10, h=95)
    for n, cod in enumerate(codici):
        x0 = 14 + n * passo
        for i, nome in enumerate(SEGMENTI):
            s += _segmento(nome, x0, 10, L, (cod >> i) & 1, 5)
        s += testo(x0 + L / 2, 88, f"{n}", corpo=11, colore=GRIGIO)
    salva("cifre", s)


def resistenza_v(x, y1, y2, nome, lato="end"):
    a = (y1 + y2 - 30) / 2
    zig = " ".join(f"l{d} 5" for d in (6, -12, 12, -12, 12, -6))
    out = linea([(x, y1), (x, a)]) + f'<path d="M{x} {a} {zig}" stroke="#000" stroke-width="1.6" fill="none"/>'
    out += linea([(x, a + 30), (x, y2)])
    return out + testo(x - 12 if lato == "end" else x + 12, (y1 + y2) / 2 + 4, nome, lato, corpo=12)


def massa(x, y):
    return linea([(x - 10, y), (x + 10, y)]) + linea([(x - 6, y + 5), (x + 6, y + 5)]) + linea([(x - 2, y + 10), (x + 2, y + 10)])


def ldr():
    """Partitore: LDR verso 5 V, 10 kΩ verso massa, punto centrale su A0."""
    w, h = 300, 220
    s = TESTA.format(w=w, h=h)
    x = 90
    s += testo(x, 18, "+5 V", corpo=12) + linea([(x, 24), (x, 40)])
    a = 60
    s += linea([(x, 40), (x, a)]) + f'<rect x="{x - 9}" y="{a}" width="18" height="40" fill="none" stroke="#000" stroke-width="1.6"/>'
    s += linea([(x - 30, a - 5), (x - 14, a + 10)], "#d08a00", 1.5) + linea([(x - 34, a + 8), (x - 18, a + 23)], "#d08a00", 1.5)
    s += testo(x + 14, a + 24, "LDR", "start", corpo=12)
    s += linea([(x, a + 40), (x, 120)]) + f'<circle cx="{x}" cy="120" r="3"/>'
    s += linea([(x, 120), (200, 120)]) + testo(206, 124, "A0", "start", corpo=12)
    s += resistenza_v(x, 120, 185, "10 kΩ") + massa(x, 185)
    s += testo(150, 212, "più luce → LDR più piccola → tensione su A0 più alta", corpo=11, colore=BLU)
    salva("ldr", s)


def pulsante():
    """Due modi di collegare il pulsante: pull-down esterno e INPUT_PULLUP interno."""
    w, h = 470, 210
    s = TESTA.format(w=w, h=h)

    def tasto(x, y):
        return (f'<circle cx="{x}" cy="{y}" r="2.5"/><circle cx="{x}" cy="{y + 26}" r="2.5"/>'
                + linea([(x - 3, y + 3), (x - 14, y + 22)]) + linea([(x - 16, y + 13), (x - 22, y + 13)]))
    # pull-down esterno
    x = 90
    s += testo(x, 16, "pull-down esterno", corpo=12) + testo(x, 34, "+5 V", corpo=11) + linea([(x, 38), (x, 55)])
    s += tasto(x, 55) + linea([(x, 81), (x, 105)]) + f'<circle cx="{x}" cy="105" r="3"/>'
    s += linea([(x, 105), (150, 105)]) + testo(155, 109, "pin (INPUT)", "start", corpo=11)
    s += resistenza_v(x, 105, 165, "10 kΩ") + massa(x, 165)
    s += testo(x + 30, 200, "premuto = HIGH, rilasciato = LOW", corpo=11, colore=BLU)
    # pull-up interno
    x = 340
    s += testo(x, 16, "INPUT_PULLUP (R interna)", corpo=12) + testo(x, 34, "+5 V", corpo=11) + linea([(x, 38), (x, 50)])
    s += f'<rect x="{x - 36}" y="45" width="72" height="80" fill="none" stroke="{GRIGIO}" stroke-dasharray="4 3"/>'
    s += testo(x + 40, 60, "dentro Arduino", "start", GRIGIO, 10)
    s += resistenza_v(x, 50, 110, "20-50 kΩ") + f'<circle cx="{x}" cy="110" r="3"/>'
    s += linea([(x, 110), (x + 60, 110)]) + testo(x + 64, 114, "pin", "start", corpo=11)
    s += linea([(x, 110), (x, 135)]) + tasto(x, 135) + linea([(x, 161), (x, 170)]) + massa(x, 170)
    s += testo(x, 200, "premuto = LOW, rilasciato = HIGH", corpo=11, colore=BLU)
    salva("pulsante", s)


if __name__ == "__main__":
    tempi()
    display()
    cifre()
    ldr()
    pulsante()
    print(len(list(CARTELLA.glob("*.svg"))), "figure in", CARTELLA)
