"""Disegna in img/ le figure della spiegazione dell'esercizio LM35 + non invertente (simulazione del 10/12/2026):
catena a blocchi, circuito completo e grafico Vout(T) calcolato. Riusa i simboli di laboratorio/disegna_circuiti.py.
Uso: python3 -I lab-lm35/disegna.py"""
import importlib.util
import pathlib

QUI = pathlib.Path(__file__).parent
CARTELLA = QUI / "img"
_spec = importlib.util.spec_from_file_location("dc", QUI.parent / "laboratorio" / "disegna_circuiti.py")
dc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dc)

BLU = "#1d4ed8"
K_LM35 = 0.010            # V/°C
T_MAX = 70                # °C
V_OUT_MAX = 5.0           # V
G_IDEALE = V_OUT_MAX / (K_LM35 * T_MAX)
G_E12 = 1 + 33 / 5.6      # Ri = 5,6 kΩ, Rf = 33 kΩ
V_SAT = 13.8              # V con ±15 V


def blocco(x, y, w, h, testo):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" stroke="#000" stroke-width="2"/>'
            f'<text x="{x + w / 2}" y="{y + h / 2 + 5}" text-anchor="middle" font-style="normal">{testo}</text>\n')


def freccia(x1, x2, y, sopra, sotto):
    return (f'<path d="M{x1} {y} H{x2 - 8}" stroke="#000" stroke-width="2"/>'
            f'<path d="M{x2 - 10} {y - 5} L{x2} {y} L{x2 - 10} {y + 5} Z" fill="#000"/>'
            f'<text x="{(x1 + x2) / 2}" y="{y - 8}" text-anchor="middle" font-style="normal" font-size="13">{sopra}</text>'
            f'<text x="{(x1 + x2) / 2}" y="{y + 20}" text-anchor="middle" font-style="normal" font-size="13">{sotto}</text>\n')


def catena():
    corpo = (freccia(5, 95, 45, "0 °C", "70 °C") + blocco(95, 25, 80, 40, "LM35")
             + freccia(175, 285, 45, "0 V", "700 mV") + blocco(285, 25, 140, 40, "non invertente")
             + f'<text x="355" y="85" text-anchor="middle" font-size="13" font-style="normal" fill="{BLU}">G = 7,14</text>'
             + freccia(425, 525, 45, "0 V", "5 V") + blocco(525, 25, 70, 40, "ADC"))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 95" font-family="sans-serif" font-size="15">\n'
            + corpo + "</svg>\n")


def circuito():
    x, y = 230, 110
    meno, piu, tip = y - dc.DISTANZA_INGRESSI, y + dc.DISTANZA_INGRESSI, x + dc.LARGO_OPAMP
    linee = [
        dc.opamp(x, y),
        f'<rect x="20" y="{piu - 25}" width="70" height="50"/>\n',
        dc.filo((90, piu), (x, piu)),
        dc.filo((55, piu - 25), (55, piu - 45)),
        dc.filo((55, piu + 25), (55, piu + 40)), dc.massa(55, piu + 40),
        dc.res_h(120, x, meno), dc.filo((120, meno), (120, meno + 12)), dc.massa(120, meno + 12),
        dc.retroazione(205, meno, 340, y, 40), dc.filo((tip, y), (380, y)),
        dc.filo((x + 35, y - 23), (x + 35, y - 45)), dc.filo((x + 35, y + 23), (x + 35, y + 45)),
    ]
    testi = [
        dc.scritte_opamp(x, y),
        '<text x="55" y="' + str(piu + 5) + '" text-anchor="middle" font-style="normal">LM35</text>\n',
        dc.nome(40, piu - 50, "+V", "S"), dc.nome(98, piu - 8, "V", "in"),
        dc.nome(150, meno - 12, "R", "i"), dc.nome(265, 30, "R", "f"),
        dc.nome(352, y - 8, "V", "out"), dc.punto(340, y), dc.punto(205, meno),
        f'<text x="{x + 42}" y="{y - 40}" font-style="normal" font-size="13">+15 V</text>\n',
        f'<text x="{x + 42}" y="{y + 50}" font-style="normal" font-size="13">−15 V</text>\n',
        f'<text x="{x + 5}" y="{y + 70}" font-style="normal" font-size="13">µA741</text>\n',
    ]
    return dc.svg(400, 200, linee, testi)


def grafico():
    sx, dx, alto, basso = 55, 470, 20, 250       # area del grafico in px
    t_fine, v_fine = 80, 6

    def px(t, v):
        return sx + (dx - sx) * t / t_fine, basso - (basso - alto) * v / v_fine

    def retta(g, stile):
        x1, y1 = px(0, 0)
        x2, y2 = px(t_fine, K_LM35 * t_fine * g)
        return f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" {stile}/>\n'

    parti = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 290" font-family="sans-serif" font-size="12">\n']
    for t in range(0, t_fine + 1, 10):
        x, _ = px(t, 0)
        parti.append(f'<path d="M{x:.1f} {alto} V{basso}" stroke="#ddd"/><text x="{x:.1f}" y="{basso + 16}" text-anchor="middle">{t}</text>\n')
    for v in range(0, v_fine + 1):
        _, y = px(0, v)
        parti.append(f'<path d="M{sx} {y:.1f} H{dx}" stroke="#ddd"/><text x="{sx - 8}" y="{y + 4:.1f}" text-anchor="end">{v}</text>\n')
    parti.append(f'<path d="M{sx} {alto} V{basso} H{dx}" stroke="#000" stroke-width="1.5" fill="none"/>\n')
    parti.append(retta(G_IDEALE, f'stroke="{BLU}" stroke-width="2.5"'))
    parti.append(retta(G_E12, 'stroke="#000" stroke-width="1.5" stroke-dasharray="6 4"'))
    x70, y5 = px(T_MAX, V_OUT_MAX)
    parti.append(f'<circle cx="{x70:.1f}" cy="{y5:.1f}" r="4" fill="{BLU}"/>'
                 f'<text x="{x70 - 8:.1f}" y="{y5 - 10:.1f}" text-anchor="end" fill="{BLU}">70 °C → 5 V</text>\n')
    parti.append(f'<text x="{(sx + dx) / 2}" y="{basso + 34}" text-anchor="middle">T (°C)</text>'
                 f'<text x="14" y="{(alto + basso) / 2}" transform="rotate(-90 14 {(alto + basso) / 2})" text-anchor="middle">V_out (V)</text>\n')
    parti.append(f'<path d="M{sx + 15} {alto + 12} h25" stroke="{BLU}" stroke-width="2.5"/><text x="{sx + 45}" y="{alto + 16}">G = 7,14 (Rf = 61,4 kΩ)</text>'
                 f'<path d="M{sx + 15} {alto + 30} h25" stroke="#000" stroke-dasharray="6 4"/><text x="{sx + 45}" y="{alto + 34}">G = 6,89 (E12: 5,6 kΩ e 33 kΩ)</text>\n')
    parti.append("</svg>\n")
    return "".join(parti)


if __name__ == "__main__":
    CARTELLA.mkdir(exist_ok=True)
    for nome_file, testo in (("catena", catena()), ("circuito", circuito()), ("grafico", grafico())):
        (CARTELLA / f"{nome_file}.svg").write_text(testo)
        print(nome_file)
