"""Schemi SVG (circuiti, serbatoi, schema a blocchi) della spiegazione di Laplace e f.d.t., rifatti dalle figure del libro.

Uso: python3 -I sistemi-laplace/circuiti.py   → scrive sistemi-laplace/img/c_*.svg
Solo libreria standard; stessi tratti di laboratorio/disegna_circuiti.py (nero, corsivo per le grandezze).
"""
import pathlib

IMG = pathlib.Path(__file__).resolve().parent / "img"
LUNGO = 30          # lunghezza di resistenze, induttanze e piastre
PIASTRA = 22        # larghezza delle piastre del condensatore
BLU = "#1f5fbf"
MARGINE = 40       # spazio a sinistra per le etichette dei generatori


def filo(*punti):
    return '<path d="M' + " L".join(f"{x} {y}" for x, y in punti) + '"/>\n'


def res_h(x1, x2, y):
    a = (x1 + x2 - LUNGO) / 2
    zig = " ".join(f"l5 {d}" for d in (-6, 12, -12, 12, -12, 6))
    return filo((x1, y), (a, y)) + f'<path d="M{a} {y} {zig}"/>\n' + filo((a + LUNGO, y), (x2, y))


def res_v(x, y1, y2):
    a = (y1 + y2 - LUNGO) / 2
    zig = " ".join(f"l{d} 5" for d in (6, -12, 12, -12, 12, -6))
    return filo((x, y1), (x, a)) + f'<path d="M{x} {a} {zig}"/>\n' + filo((x, a + LUNGO), (x, y2))


def ind_v(x, y1, y2):
    a = (y1 + y2 - LUNGO) / 2
    archi = "".join(f"a5 5 0 0 1 0 10 " for _ in range(3))
    return filo((x, y1), (x, a)) + f'<path d="M{x} {a} {archi}"/>\n' + filo((x, a + LUNGO), (x, y2))


def ind_h(x1, x2, y):
    a = (x1 + x2 - LUNGO) / 2
    archi = "".join(f"a5 5 0 0 1 10 0 " for _ in range(3))
    return filo((x1, y), (a, y)) + f'<path d="M{a} {y} {archi}"/>\n' + filo((a + LUNGO, y), (x2, y))


def cond_v(x, y1, y2):
    m = (y1 + y2) / 2
    return (filo((x, y1), (x, m - 4)) + filo((x - PIASTRA / 2, m - 4), (x + PIASTRA / 2, m - 4))
            + filo((x - PIASTRA / 2, m + 4), (x + PIASTRA / 2, m + 4)) + filo((x, m + 4), (x, y2)))


def gen(x, y1, y2):
    """Generatore di gradino: cerchio con dentro il simbolo dello scalino."""
    m = (y1 + y2) / 2
    return (filo((x, y1), (x, m - 16)) + f'<circle cx="{x}" cy="{m}" r="16"/>\n'
            + f'<path d="M{x - 8} {m + 6} H{x - 2} V{m - 6} H{x + 8}"/>\n' + filo((x, m + 16), (x, y2)))


def testo(x, y, scritta, ancora="middle"):
    return f'<text x="{x}" y="{y}" text-anchor="{ancora}" stroke="none" fill="#000">{scritta}</text>\n'


def freccia_v(x, y_basso, y_alto, nome):
    """Freccia della tensione (dal basso verso l'alto) con il nome a destra."""
    return (filo((x, y_basso), (x, y_alto)) + f'<path d="M{x - 4} {y_alto + 8} L{x} {y_alto} L{x + 4} {y_alto + 8}"/>\n'
            + testo(x + 6, (y_basso + y_alto) / 2 + 5, nome, "start"))


def salva(nome, larg, alt, corpo):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {larg + MARGINE} {alt}" font-family="serif" font-size="15" '
           f'font-style="italic">\n<rect width="100%" height="100%" fill="#fff"/>\n'
           f'<g fill="none" stroke="#000" stroke-width="2" transform="translate({MARGINE} 0)">\n{corpo}</g>\n</svg>\n')
    (IMG / nome).write_text(svg)
    print("scritto", IMG / nome)


def rc():
    """Circuito RC del libro (H1): E(s), R in serie, condensatore 1/sC, uscita V_C(s)."""
    c = gen(30, 30, 130) + res_h(30, 150, 30) + cond_v(150, 30, 130) + filo((30, 130), (150, 130))
    c += testo(90, 20, "R") + testo(14, 85, "E(s)", "end") + testo(166, 85, "1/sC", "start")
    c += freccia_v(215, 120, 40, "V<tspan baseline-shift='sub' font-size='11'>C</tspan>(s)")
    salva("c_rc.svg", 275, 145, c)


def es1_libro():
    """Esempio 1 di H1: R in serie, poi sL parallelo a R; uscita la corrente I_R."""
    c = filo((20, 30), (20, 130)) + res_h(20, 120, 30) + filo((120, 30), (200, 30))
    c += ind_v(140, 30, 130) + res_v(200, 30, 130) + filo((20, 130), (200, 130))
    c += testo(70, 20, "R") + testo(126, 85, "sL", "end") + testo(214, 85, "R", "start")
    c += freccia_v(250, 120, 40, "V<tspan baseline-shift='sub' font-size='11'>R</tspan>(s)") + testo(14, 85, "V<tspan baseline-shift='sub' font-size='11'>i</tspan>(s)", "end")
    c += f'<path d="M{208} 110 l0 14 M204 118 l4 6 l4 -6" stroke="{BLU}"/>\n' + testo(214, 145, "I<tspan baseline-shift='sub' font-size='11'>R</tspan>", "start")
    salva("c_es1_libro.svg", 320, 155, c)


def es1_esercizi():
    """Esercizio 1 di H1: R1 in serie, uscita V_u ai capi della serie R2 + C verso massa."""
    c = filo((20, 30), (20, 170)) + res_h(20, 130, 30) + res_v(130, 30, 100) + cond_v(130, 100, 170) + filo((20, 170), (130, 170))
    c += testo(75, 20, "R₁") + testo(146, 70, "R₂", "start") + testo(146, 140, "C", "start")
    c += testo(14, 105, "V<tspan baseline-shift='sub' font-size='11'>i</tspan>(s)", "end") + freccia_v(195, 160, 40, "V<tspan baseline-shift='sub' font-size='11'>u</tspan>(s)")
    salva("c_es1_esercizi.svg", 270, 185, c)


def es2_esercizi():
    """Esercizio 2 di H1: L parallelo R1 in serie, uscita su R2 (L = R1 = R2 = 1)."""
    c = filo((20, 60), (20, 160)) + filo((20, 60), (60, 60)) + filo((60, 30), (60, 90))
    c += ind_h(60, 160, 30) + res_h(60, 160, 90) + filo((160, 30), (160, 90)) + filo((160, 60), (210, 60))
    c += res_v(210, 60, 160) + filo((20, 160), (210, 160))
    c += testo(110, 18, "L = 1") + testo(110, 115, "R₁ = 1") + testo(224, 115, "R₂ = 1", "start")
    c += testo(14, 115, "V<tspan baseline-shift='sub' font-size='11'>i</tspan>(s)", "end") + freccia_v(290, 150, 70, "V<tspan baseline-shift='sub' font-size='11'>u</tspan>(s)")
    salva("c_es2_esercizi.svg", 360, 175, c)


def tre_resistori():
    """Scheda 2 di H1: E, R1 in serie, R2 verso massa, R3 in serie, C verso massa; uscita V_C."""
    c = gen(30, 30, 140) + res_h(30, 130, 30) + res_v(130, 30, 140) + res_h(130, 230, 30) + cond_v(230, 30, 140)
    c += filo((30, 140), (230, 140)) + testo(80, 20, "R₁") + testo(180, 20, "R₃") + testo(116, 90, "R₂", "end")
    c += testo(246, 90, "C", "start") + testo(12, 90, "E", "end") + freccia_v(285, 130, 40, "V<tspan baseline-shift='sub' font-size='11'>C</tspan>(s)")
    salva("c_tre_resistori.svg", 350, 155, c)


def rl():
    """Scheda 6 di H1: E, R in serie, induttore sL verso massa; uscita V_L."""
    c = gen(30, 30, 130) + res_h(30, 150, 30) + ind_v(150, 30, 130) + filo((30, 130), (150, 130))
    c += testo(90, 20, "R") + testo(12, 85, "E", "end") + testo(136, 85, "sL", "end")
    c += freccia_v(200, 120, 40, "V<tspan baseline-shift='sub' font-size='11'>L</tspan>(s)")
    salva("c_rl.svg", 260, 145, c)


def acqua(x, y_fondo, larg, h):
    return f'<rect x="{x}" y="{y_fondo - h}" width="{larg}" height="{h}" fill="#cfe0f5" stroke="none"/>\n'


def serbatoi():
    """Sistema idraulico semplice: serbatoio generatore (h_i costante) collegato in basso al serbatoio utilizzatore."""
    c = acqua(30, 150, 80, 100) + acqua(170, 150, 100, 60)
    c += filo((30, 30), (30, 150), (110, 150), (110, 30)) + filo((170, 30), (170, 150), (270, 150), (270, 30))
    c += filo((110, 140), (170, 140)) + filo((110, 148), (170, 148))
    c += testo(140, 133, "q<tspan baseline-shift='sub' font-size='11'>i</tspan>") + testo(70, 170, "generatore") + testo(220, 170, "utilizzatore")
    c += freccia_v(20, 150, 50, "") + testo(12, 100, "h<tspan baseline-shift='sub' font-size='11'>i</tspan>", "end")
    c += freccia_v(285, 150, 90, "h<tspan baseline-shift='sub' font-size='11'>u</tspan>")
    salva("c_serbatoi.svg", 320, 180, c)


def pompa():
    """Serbatoio alimentato da una pompa a portata costante q_i."""
    c = acqua(60, 150, 120, 70) + filo((60, 40), (60, 150), (180, 150), (180, 40))
    c += filo((10, 50), (90, 50)) + f'<path d="M80 44 L92 50 L80 56"/>\n' + testo(30, 40, "q<tspan baseline-shift='sub' font-size='11'>i</tspan>")
    c += freccia_v(200, 150, 80, "h")
    salva("c_pompa.svg", 240, 165, c)


def svuotamento():
    """Serbatoio che si svuota da h(0) = h_0 attraverso una resistenza idraulica (uscita q_u in basso)."""
    c = acqua(40, 150, 120, 90) + filo((40, 40), (40, 150), (160, 150), (160, 140), (220, 140)) + filo((160, 40), (160, 130), (220, 130))
    c += f'<path d="M208 129 L220 135 L208 141"/>\n' + testo(195, 125, "q<tspan baseline-shift='sub' font-size='11'>u</tspan>")
    c += freccia_v(60, 150, 70, "h<tspan baseline-shift='sub' font-size='11'>u</tspan>")
    salva("c_svuotamento.svg", 240, 165, c)


def blocco(x, y, larg, scritta):
    return f'<rect x="{x}" y="{y - 18}" width="{larg}" height="36" rx="3"/>\n' + testo(x + larg / 2, y + 5, scritta)


def freccia_h(x1, x2, y):
    return filo((x1, y), (x2, y)) + f'<path d="M{x2 - 8} {y - 4} L{x2} {y} L{x2 - 8} {y + 4}"/>\n'


def xcos_rc():
    """Scheda 1 di G1: l'equazione dv/dt = -v + 1 come schema a blocchi (ingresso 1, sommatore, integratore, retroazione -1)."""
    y = 50
    c = blocco(10, y, 40, "1") + freccia_h(50, 90, y) + f'<circle cx="105" cy="{y}" r="15"/>\n' + testo(105, y + 5, "Σ")
    c += freccia_h(120, 160, y) + blocco(160, y, 50, "∫") + freccia_h(210, 290, y) + testo(295, y + 5, "v<tspan baseline-shift='sub' font-size='11'>C</tspan>(t)", "start")
    c += filo((250, y), (250, 120), (170, 120)) + blocco(120, 120, 50, "−1") + filo((120, 120), (105, 120)) + filo((105, 120), (105, y + 15))
    c += f'<path d="M101 {y + 23} L105 {y + 15} L109 {y + 23}"/>\n' + testo(140, y - 26, "dv/dt")
    salva("c_xcos_rc.svg", 360, 150, c)


if __name__ == "__main__":
    IMG.mkdir(exist_ok=True)
    for disegna in (rc, es1_libro, es1_esercizi, es2_esercizi, tre_resistori, rl, serbatoi, pompa, svuotamento, xcos_rc):
        disegna()
