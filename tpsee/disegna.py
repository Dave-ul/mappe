"""Disegna in img/ le figure nuove della spiegazione di TPSEE (dal 2026-12-15): SCR (struttura e due BJT,
caratteristica, gate, tempi di innesco), TRIAC, struttura del trasduttore, effetto Hall, encoder assoluto,
spira rotante e motore/generatore. Curve e dischi sono calcolati, non disegnati a occhio.
Uso: python3 -I tpsee/disegna.py"""
import math
import pathlib

CARTELLA = pathlib.Path(__file__).parent / "img"
BLU = "#1d4ed8"
GRIGIO = "#9ca3af"
TESTA = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="serif" font-size="15" '
         'font-style="italic">\n<defs><marker id="fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" '
         'markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z"/></marker>'
         '<marker id="frb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">'
         f'<path d="M0 0 L10 5 L0 10 Z" fill="{BLU}"/></marker></defs>\n'
         '<g fill="none" stroke="#000" stroke-width="2">\n')
CODA = "</svg>\n"


def salva(nome, w, h, corpo, testo=""):
    (CARTELLA / f"{nome}.svg").write_text(TESTA.format(w=w, h=h) + corpo + "</g>\n" + testo + CODA, encoding="utf8")


def filo(*p, extra=""):
    return '<path d="M' + " L".join(f"{x:.1f} {y:.1f}" for x, y in p) + f'"{extra}/>\n'


def freccia(x1, y1, x2, y2, colore="#000"):
    m = "frb" if colore == BLU else "fr"
    return f'<path d="M{x1} {y1} L{x2} {y2}" stroke="{colore}" marker-end="url(#{m})"/>\n'


def t(x, y, s, size=None, normale=False, ancora="start", colore="#000"):
    st = f' font-size="{size}"' if size else ""
    st += ' font-style="normal"' if normale else ""
    return f'<text x="{x}" y="{y}" text-anchor="{ancora}" fill="{colore}"{st}>{s}</text>\n'


def sub(base, pedice):
    return f'{base}<tspan font-size="11" dy="4">{pedice}</tspan><tspan dy="-4"> </tspan>'


def morsetto(x, y):
    return f'<circle cx="{x}" cy="{y}" r="3" fill="#fff"/>\n'


TRATT = ('<defs><pattern id="tratt" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
         '<line x1="0" y1="0" x2="0" y2="6" stroke="#000" stroke-width="1"/></pattern></defs>\n')
TRATTEGGIO = f' stroke="{GRIGIO}" stroke-dasharray="4 4" stroke-width="1"'


def pedici(*coppie, size=None):
    """Testo con più pedici: pedici(("I", "G3"), (" &gt; ", ""), ...)."""
    s, giu = "", 0
    for base, ped in coppie:
        s += f'<tspan dy="{-giu}">{base}</tspan>' if giu else f"<tspan>{base}</tspan>"
        giu = 0
        if ped:
            s += f'<tspan font-size="11" dy="4">{ped}</tspan>'
            giu = 4
    return s


# ---------- SCR: simbolo, struttura, due BJT, circuito equivalente (fig. 18) ----------
def bjt(xbar, yc, verso, tipo, alto_emettitore):
    """BJT con barra di base verticale in xbar: collettore ed emettitore escono dal lato `verso` (+1 destra,
    -1 sinistra) e finiscono in (xbar + 20*verso, yc -/+ 22). Freccia sull'emettitore: NPN uscente, PNP entrante."""
    xe = xbar + 20 * verso
    s = filo((xbar, yc - 14), (xbar, yc + 14), extra=' stroke-width="3"')
    for segno in (-1, 1):
        emettitore = (segno == -1) == alto_emettitore
        a, b = (xbar, yc + segno * 7), (xe, yc + segno * 22)
        if not emettitore:
            s += filo(a, b)
        elif tipo == "npn":
            s += f'<path d="M{a[0]} {a[1]} L{b[0]} {b[1]}" marker-end="url(#fr)"/>\n'
        else:
            s += f'<path d="M{b[0]} {b[1]} L{a[0]} {a[1]}" marker-end="url(#fr)"/>\n'
    return s, (xe, yc - 22), (xe, yc + 22)


def scr_struttura():
    c, tx = "", ""
    # a) simbolo: anodo in alto, triangolo verso il basso, gate dal catodo verso sinistra
    x, m = 45, 110
    c += filo((x, 40), (x, m - 9)) + filo((x, m + 9), (x, 185))
    c += f'<path d="M{x - 11} {m - 9} H{x + 11} L{x} {m + 9} Z" fill="#000"/>\n' + filo((x - 11, m + 9), (x + 11, m + 9))
    c += filo((x, m + 9), (x - 15, m + 25), (x - 30, m + 25)) + morsetto(x, 40) + morsetto(x, 185) + morsetto(x - 30, m + 25)
    tx += t(x + 8, 45, "A", normale=True) + t(x + 8, 190, "K", normale=True) + t(x - 44, m + 30, "G", normale=True)
    tx += t(x, 225, "a", normale=True, size=16, ancora="middle")
    # b) quattro strati e tre giunzioni
    x0, y0, w, hh = 115, 45, 55, 35
    for i, lettera in enumerate("PNPN"):
        c += f'<rect x="{x0}" y="{y0 + i * hh}" width="{w}" height="{hh}"/>\n'
        tx += t(x0 + w / 2, y0 + i * hh + 23, lettera, normale=True, ancora="middle")
    for i in range(3):
        tx += t(x0 + w + 5, y0 + (i + 1) * hh + 5, sub("J", str(i + 1)), size=14)
    c += filo((x0 + w / 2, y0), (x0 + w / 2, y0 - 15)) + filo((x0 + w / 2, y0 + 4 * hh), (x0 + w / 2, y0 + 4 * hh + 15))
    c += filo((x0, y0 + 2.5 * hh), (x0 - 18, y0 + 2.5 * hh))
    c += morsetto(x0 + w / 2, y0 - 15) + morsetto(x0 + w / 2, y0 + 4 * hh + 15) + morsetto(x0 - 18, y0 + 2.5 * hh)
    tx += t(x0 + w / 2 + 8, y0 - 10, "A", normale=True) + t(x0 + w / 2 + 8, y0 + 4 * hh + 20, "K", normale=True)
    tx += t(x0 - 34, y0 + 2.5 * hh + 5, "G", normale=True) + t(x0 + w / 2, 225, "b", normale=True, size=16, ancora="middle")
    # c) scomposizione: T1 = P N P (in alto a destra), T2 = N P N (in basso a sinistra)
    xt1, xt2, ht = 268, 223, 32
    for i, lettera in enumerate("PNP"):
        c += f'<rect x="{xt1}" y="{40 + i * ht}" width="45" height="{ht}"/>\n'
        tx += t(xt1 + 22, 40 + i * ht + 21, lettera, normale=True, ancora="middle")
    for i, lettera in enumerate("NPN"):
        c += f'<rect x="{xt2}" y="{40 + (i + 1) * ht}" width="45" height="{ht}"/>\n'
        tx += t(xt2 + 22, 40 + (i + 1) * ht + 21, lettera, normale=True, ancora="middle")
    c += filo((xt1 + 22, 40), (xt1 + 22, 22)) + morsetto(xt1 + 22, 22)
    c += filo((xt2 + 22, 40 + 4 * ht), (xt2 + 22, 40 + 4 * ht + 18)) + morsetto(xt2 + 22, 40 + 4 * ht + 18)
    c += filo((xt2, 40 + 2.5 * ht), (xt2 - 16, 40 + 2.5 * ht)) + morsetto(xt2 - 16, 40 + 2.5 * ht)
    tx += t(xt1 + 30, 26, "A", normale=True) + t(xt2 + 30, 40 + 4 * ht + 22, "K", normale=True)
    tx += t(xt2 - 32, 40 + 2.5 * ht + 5, "G", normale=True)
    tx += t(xt1 + 50, 60, sub("T", "1")) + t(xt2 - 26, 40 + 3.5 * ht + 5, sub("T", "2"))
    tx += t(268, 225, "c", normale=True, size=16, ancora="middle")
    # d) circuito equivalente: T1 PNP in alto (emettitore verso A), T2 NPN in basso (emettitore verso K)
    s1, e1, c1 = bjt(430, 85, -1, "pnp", alto_emettitore=True)
    s2, c2, e2 = bjt(450, 160, +1, "npn", alto_emettitore=False)
    c += s1 + s2
    c += filo(e1, (e1[0], 22)) + morsetto(e1[0], 22)                 # A
    c += filo((430, 85), (c2[0], 85), c2)                            # base T1 = collettore T2
    c += filo(c1, (c1[0], 160))                                      # collettore T1 scende al nodo del gate
    c += filo((360, 160), (450, 160))                                # G e base di T2
    c += f'<circle cx="{c1[0]}" cy="160" r="2.5" fill="#000"/>\n'
    c += filo(e2, (e2[0], 225)) + morsetto(e2[0], 225) + morsetto(360, 160)
    tx += t(e1[0] + 8, 26, "A", normale=True) + t(e2[0] + 8, 229, "K", normale=True) + t(342, 165, "G", normale=True)
    tx += t(e1[0] - 30, 75, sub("T", "1")) + t(e2[0] + 6, 160, sub("T", "2"))
    tx += t(e1[0] + 6, 50, pedici(("I", "A"), (" = I", "E1")), size=13, colore=BLU)
    tx += t(436, 80, sub("I", "B1"), size=13) + t(c2[0] + 6, 120, sub("I", "C2"), size=13)
    tx += t(c1[0] + 5, 128, sub("I", "C1"), size=13) + t(370, 153, sub("I", "G"), size=13)
    tx += t(415, 177, sub("I", "B2"), size=13) + t(e2[0] + 6, 205, sub("I", "E2"), size=13)
    tx += t(440, 245, "d", normale=True, size=16, ancora="middle")
    salva("scr_struttura", 540, 255, c, tx)


# ---------- SCR: caratteristica senza e con corrente di gate (fig. 19) ----------
def assi(x0, y0, larg, alt, ex, ey):
    s = freccia(x0, y0, x0 + larg, y0) + freccia(x0, y0, x0, y0 - alt)
    return s, t(x0 + larg - 20, y0 + 18, ex, size=14) + t(x0 + 6, y0 - alt + 12, ey, size=14)


def ramo_off(x0, y0, vbo, ih):
    """Stato OFF: corrente che sale subito a un valore piccolo, resta quasi costante, poi a V_BO arriva a I_H.
    Con corrente di gate (V_BO minore) il valore piccolo è più alto, come nella fig. 19b."""
    base = 14 * (1 + (200 - vbo) / 60)
    pts = []
    for i in range(51):
        v = vbo * i / 50
        y = base * (1 - math.exp(-v / 12)) + (y0 - ih - base) * (v / vbo) ** 6
        pts.append((x0 + v, y0 - y))
    return pts


def scr_caratteristica():
    c, tx = "", ""
    for k, (ox, titolo) in enumerate([(35, "a"), (315, "b")]):
        y0 = 210
        s, ss = assi(ox, y0, 255, 190, sub("V", "AK"), sub("I", "A"))
        c += s
        tx += ss + t(ox + 120, 240, titolo, normale=True, size=16)
        ih, il = y0 - 80, y0 - 92
        c += filo((ox, ih), (ox + 235, ih), extra=TRATTEGGIO) + filo((ox, il), (ox + 235, il), extra=TRATTEGGIO)
        tx += t(ox - 22, ih + 8, sub("I", "H"), size=13) + t(ox - 22, il - 1, sub("I", "L"), size=13)
        on = [(ox + 8 + 14 * u ** 2.5, ih - (ih - (y0 - 175)) * u) for u in [i / 30 for i in range(31)]]
        c += filo(*on, extra=f' stroke="{BLU}"')
        tensioni = [205] if k == 0 else [205, 160, 110, 60]
        for j, vbo in enumerate(tensioni):
            pts = ramo_off(ox, y0, vbo, ih)
            c += filo(*pts, extra=f' stroke="{BLU}"')
            c += filo(pts[-1], (pts[-1][0], y0), extra=' stroke-dasharray="3 3" stroke-width="1"')
            if k == 1:
                nome = pedici(("I", "G"), ("=0", "")) if j == 0 else sub("I", f"G{j}")
                tx += t(pts[-1][0] - 8, il - 8, nome, size=12)
        tx += t(ox + 196, y0 + 18, sub("V", "BO"), size=14)
        if k == 0:
            tx += t(ox + 28, y0 - 160, "stato ON", normale=True, size=13, colore=BLU)
            tx += t(ox + 90, y0 - 30, "stato OFF", normale=True, size=13, colore=BLU)
    tx += t(372, 45, pedici(("I", "G3"), (" &gt; I", "G2"), (" &gt; I", "G1"), (" &gt; 0", "")), size=13)
    salva("scr_caratteristica", 590, 250, c, tx)


# ---------- SCR: caratteristica di gate e condizioni di innesco (fig. 20c) ----------
def scr_gate():
    x0, y0, c, tx = 45, 215, "", ""
    s, ss = assi(x0, y0, 345, 200, sub("I", "G"), sub("V", "G"))
    c += s
    tx += ss
    igt, vgt = x0 + 150, y0 - 95
    c += f'<rect x="{x0}" y="{vgt}" width="{igt - x0}" height="{y0 - vgt}" fill="url(#tratt)" stroke="none"/>\n'
    c += filo((x0, vgt), (igt, vgt), (igt, y0), extra=' stroke-dasharray="4 3" stroke-width="1.5"')
    for alto in (150, 55):                                # le due caratteristiche estreme del costruttore
        pts = [(x0 + i * 3, y0 - alto * (1 - math.exp(-i / 16))) for i in range(0, 101)]
        c += filo(*pts, extra=f' stroke="{BLU}"')
    pd = 210 * 115                                         # iperbole V_G·I_G = P_d (in unità del disegno)
    iperb = [(x0 + i, y0 - pd / i) for i in range(125, 341, 5)]
    c += filo(*iperb, extra=' stroke-dasharray="6 4" stroke-width="1.5"')
    tx += t(x0 - 36, vgt + 5, sub("V", "GT"), size=13) + t(igt - 8, y0 + 18, sub("I", "GT"), size=13)
    tx += t(x0 + 235, 30, pedici(("V", "G"), ("·I", "G"), (" = P", "d")), size=13)
    c += filo((x0 + 60, y0 - 30), (x0 + 30, y0 + 30), extra=' stroke-width="1"')
    c += filo((x0 + 225, y0 - 52), (x0 + 255, y0 + 30), extra=' stroke-width="1"')
    tx += t(x0 - 10, y0 + 45, "area di innesco incerto", normale=True, size=12)
    tx += t(x0 + 205, y0 + 45, "area di innesco sicuro", normale=True, size=12, colore=BLU)
    salva("scr_gate", 410, 270, TRATT + c, tx)


# ---------- SCR: capacità di giunzione (fig. 22) ----------
def scr_cj():
    c, tx = "", ""
    x0, y0, w, hh = 150, 40, 60, 38
    for i, lettera in enumerate("PNPN"):
        c += f'<rect x="{x0}" y="{y0 + i * hh}" width="{w}" height="{hh}"/>\n'
        tx += t(x0 + w / 2, y0 + i * hh + 24, lettera, normale=True, ancora="middle")
    xa = x0 + w / 2
    c += filo((xa, y0), (xa, 18), (280, 18), (280, 85)) + filo((280, 115), (280, 205), (xa, 205), (xa, y0 + 4 * hh))
    c += '<circle cx="280" cy="100" r="15"/>\n'
    tx += t(286, 80, "+", normale=True, size=13) + t(300, 105, "dV/dt", size=14)
    ygate = y0 + 2.5 * hh
    c += filo((x0, ygate), (70, ygate)) + morsetto(70, ygate)
    c += filo((x0, y0 + 1.5 * hh), (110, y0 + 1.5 * hh), (110, 102)) + filo((110, 110), (110, ygate))
    c += filo((97, 102), (123, 102)) + filo((97, 110), (123, 110))
    c += freccia(118, y0 + 1.5 * hh, 146, y0 + 1.5 * hh, BLU)
    tx += t(55, ygate + 5, "G", normale=True) + t(74, 110, sub("C", "J"), size=14)
    tx += t(118, y0 + 1.5 * hh - 8, sub("I", "CJ"), size=13, colore=BLU)
    salva("scr_cj", 360, 220, c, tx)


# ---------- SCR: grandezze durante l'innesco (fig. 21) ----------
def scr_tempi():
    x0, y0, L, H, c, tx = 100, 205, 380, 170, "", ""
    s, ss = assi(x0, y0, L + 20, H + 15, "t", "")
    c += s
    tx += ss
    s0 = 1 / (1 + math.exp(0.42 * 13))
    def ia(u):                                            # da 0 (impulso di gate a t = 0) a 1 = I_AMax
        return (1 / (1 + math.exp(-(u - 0.42) * 13)) - s0) / (1 - s0)
    us = [i / 300 for i in range(301)]
    livI, livV = 0.70 * H, 0.84 * H
    c += filo(*[(x0 + L * u, y0 - livI * ia(u)) for u in us], extra=f' stroke="{BLU}"')
    c += filo(*[(x0 + L * u, y0 - livV * (1 - ia(u))) for u in us])
    c += filo(*[(x0 + L * u, y0 - H * 3.9 * ia(u) * (1 - ia(u))) for u in us], extra=' stroke-dasharray="6 4"')
    def u_per(livello):
        return next(u for u in [i / 2000 for i in range(2001)] if ia(u) >= livello)
    u10, u90 = u_per(0.1), u_per(0.9)
    for liv, nome in [(0.1, "0,1 "), (0.9, "0,9 "), (1.0, "")]:
        y = y0 - livI * liv
        xfine = x0 + L * (u_per(liv) if liv < 1 else 1)
        c += filo((x0, y), (xfine, y), extra=' stroke-dasharray="3 3" stroke-width="1"')
        tx += t(x0 - 4, y + (0 if liv == 1 else 10 if liv == 0.9 else 5), nome + pedici(("I", "AMax")), size=12, ancora="end")
    for u in (u10, u90):
        c += filo((x0 + L * u, y0 - livI * ia(u)), (x0 + L * u, y0 + 14), extra=' stroke-dasharray="3 3" stroke-width="1"')
    c += f'<path d="M{x0} {y0 + 10} H{x0 + L * u10}" stroke-width="1" marker-end="url(#fr)"/>\n'
    c += f'<path d="M{x0 + L * u10} {y0 + 10} H{x0 + L * u90}" stroke-width="1" marker-end="url(#fr)"/>\n'
    tx += t(x0 + L * u10 / 2, y0 + 28, sub("t", "d"), size=13, ancora="middle")
    tx += t(x0 + L * (u10 + u90) / 2, y0 + 28, sub("t", "r"), size=13, ancora="middle")
    tx += t(x0 + 10, y0 - livV - 8, sub("V", "AK"), size=13) + t(x0 + L * 0.85, y0 - livI - 8, sub("I", "A"), size=13, colore=BLU)
    tx += t(x0 + L * 0.47, y0 - H * 0.98, sub("P", "d"), size=13)
    tx += t(x0 - 4, y0 + 18, "0", normale=True, size=12, ancora="end")
    salva("scr_tempi", 500, 245, c, tx)


# ---------- TRIAC: due SCR in antiparallelo e simbolo (fig. 23a, b) ----------
def scr_piccolo(x, y, giu, lato=14):
    """Triangolo pieno con barra: giu=True punta in basso. Restituisce il disegno e il punto del gate (sul catodo)."""
    m = lato / 2
    if giu:
        s = f'<path d="M{x - m} {y - m} H{x + m} L{x} {y + m} Z" fill="#000"/>' + filo((x - m, y + m), (x + m, y + m))
        return s, (x, y + m)
    s = f'<path d="M{x - m} {y + m} H{x + m} L{x} {y - m} Z" fill="#000"/>' + filo((x - m, y - m), (x + m, y - m))
    return s, (x, y - m)


def triac():
    c, tx = "", ""
    xs, xd, ya, yb = 45, 125, 50, 170
    c += filo((85, 20), (85, ya)) + filo((xs, ya), (xd, ya)) + filo((xs, ya), (xs, yb)) + filo((xd, ya), (xd, yb))
    c += filo((xs, yb), (xd, yb)) + filo((85, yb), (85, 200)) + morsetto(85, 20) + morsetto(85, 200)
    s, g1 = scr_piccolo(xs, 100, giu=True)
    c += s + filo(g1, (xs + 18, 125), (100, 125))
    s, g2 = scr_piccolo(xd, 100, giu=False)
    c += s + filo(g2, (xd - 18, 75), (100, 75), (100, 140)) + morsetto(100, 140)
    c += '<circle cx="100" cy="125" r="2.5" fill="#000"/>\n'
    tx += t(93, 22, sub("T", "2")) + t(93, 212, sub("T", "1")) + t(108, 145, "G", normale=True)
    tx += t(85, 240, "a", normale=True, size=16, ancora="middle")
    xs2 = 255
    c += filo((xs2, 20), (xs2, 92)) + filo((xs2, 128), (xs2, 200)) + filo((xs2 - 26, 92), (xs2 + 26, 92)) + filo((xs2 - 26, 128), (xs2 + 26, 128))
    c += f'<path d="M{xs2 - 24} 92 H{xs2 - 2} L{xs2 - 13} 128 Z" fill="#000"/>'
    c += f'<path d="M{xs2 + 2} 128 H{xs2 + 24} L{xs2 + 13} 92 Z" fill="#000"/>'
    c += filo((xs2 - 13, 128), (xs2 - 35, 148), (xs2 - 55, 148)) + morsetto(xs2 - 55, 148)
    c += morsetto(xs2, 20) + morsetto(xs2, 200)
    tx += t(xs2 + 8, 22, sub("T", "2")) + t(xs2 + 8, 212, sub("T", "1")) + t(xs2 - 72, 153, "G", normale=True)
    tx += t(xs2, 240, "b", normale=True, size=16, ancora="middle")
    salva("triac", 320, 250, c, tx)


# ---------- struttura di un trasduttore (fig. 1 p. 51) ----------
def trasduttore():
    c, tx = "", ""
    c += '<rect x="10" y="45" width="95" height="40"/>\n<rect x="200" y="45" width="95" height="40"/>\n'
    c += '<rect x="335" y="45" width="95" height="40"/>\n'
    c += f'<rect x="185" y="25" width="260" height="80" stroke="{BLU}" stroke-dasharray="5 3"/>\n'
    c += freccia(105, 65, 200, 65) + freccia(295, 65, 335, 65) + freccia(430, 65, 520, 65)
    tx += t(57, 70, "sistema", normale=True, ancora="middle", size=13) + t(247, 70, "sensore", normale=True, ancora="middle", size=13)
    tx += t(382, 70, "interfaccia", normale=True, ancora="middle", size=13)
    tx += t(315, 122, "trasduttore", normale=True, ancora="middle", size=13, colore=BLU)
    tx += t(152, 55, "segnale", normale=True, size=11, ancora="middle") + t(152, 85, "in ingresso", normale=True, size=11, ancora="middle")
    tx += t(477, 45, "segnale elettrico", normale=True, size=11, ancora="middle") + t(477, 85, "in uscita", normale=True, size=11, ancora="middle")
    salva("trasduttore", 540, 130, c, tx)


# ---------- effetto Hall (fig. 34a): lacune spinte verso l'alto, B entrante nel foglio ----------
def hall():
    c, tx = "", ""
    x, y, w, h, d = 100, 80, 260, 80, 34
    c += f'<path d="M{x} {y} H{x + w} V{y + h} H{x} Z"/>\n<path d="M{x} {y} L{x + d} {y - d} H{x + w + d} L{x + w} {y}"/>\n'
    c += f'<path d="M{x + w} {y + h} L{x + w + d} {y + h - d} V{y - d}"/>\n'
    for i in range(7):
        tx += t(x + 30 + i * 34, y + 20, "⊕", normale=True, ancora="middle", colore=BLU)
        tx += t(x + 30 + i * 34, y + h - 8, "⊖", normale=True, ancora="middle")
    c += filo((x, y + h / 2), (50, y + h / 2), (50, 225), (x + w + 50, 225), (x + w + 50, y + h / 2), (x + w, y + h / 2))
    c += '<circle cx="50" cy="190" r="14"/>' + freccia(50, 202, 50, 180)
    tx += t(22, 195, "I", size=15)
    c += freccia(x + 80, y + h / 2, x + 170, y + h / 2, BLU)
    tx += t(x + 120, y + h / 2 - 6, "v", size=14, colore=BLU)
    for i in range(4):                                     # B entra nel foglio (verso della profondità)
        x1 = x + 60 + i * 50
        c += freccia(x1 - 20, y + h + 40, x1 + 22, y + h - 2)
    tx += t(x + 20, y + h + 48, "B", size=15)
    c += filo((x + w / 2, y), (x + w / 2, 22), (x + w + 75, 22), (x + w + 75, y + h + 20), (x + w / 2 + 40, y + h + 20), (x + w / 2 + 40, y + h), extra=' stroke-width="1.5"')
    c += f'<circle cx="{x + w + 75}" cy="{y + 30}" r="16" fill="#fff" stroke-width="1.5"/>\n'
    tx += t(x + w + 75, y + 35, sub("V", "H"), size=12, ancora="middle")
    c += freccia(x + w + 120, y + h - 10, x + w + 120, y + 10, BLU)
    tx += t(x + w + 126, y + h / 2 + 5, sub("F", "L"), size=14, colore=BLU)
    c += filo((x - 6, y - 2), (x - 6 + d, y - 2 - d), extra=' stroke-width="1"')
    tx += t(x - 4, y - 22, "s", size=14)
    salva("hall", 520, 240, c, tx)
# ---------- encoder assoluto a 4 tracce (fig. 38): binario e Gray, MSB fuori, LSB dentro ----------
def gray(n):
    return n ^ (n >> 1)


def disco(cx, cy, codice, titolo):
    s = ""
    raggi = [100, 82, 64, 46, 28]              # traccia 0 = esterna = MSB (come il libro)
    for k in range(16):
        val = codice(k)
        a1 = -90 + k * 22.5
        a2 = a1 + 22.5
        for b in range(4):
            bit = (val >> (3 - b)) & 1
            if bit:
                ro, ri = raggi[b], raggi[b + 1]
                p = []
                for a in (a1, a2):
                    p.append((cx + ro * math.cos(math.radians(a)), cy + ro * math.sin(math.radians(a))))
                q = [(cx + ri * math.cos(math.radians(a)), cy + ri * math.sin(math.radians(a))) for a in (a2, a1)]
                s += (f'<path d="M{p[0][0]:.1f} {p[0][1]:.1f} A{ro} {ro} 0 0 1 {p[1][0]:.1f} {p[1][1]:.1f} '
                      f'L{q[0][0]:.1f} {q[0][1]:.1f} A{ri} {ri} 0 0 0 {q[1][0]:.1f} {q[1][1]:.1f} Z" fill="{BLU}" stroke="none"/>\n')
    for r in raggi:
        s += f'<circle cx="{cx}" cy="{cy}" r="{r}" stroke-width="1"/>\n'
    for k in range(16):
        a = math.radians(-90 + k * 22.5)
        s += filo((cx + 28 * math.cos(a), cy + 28 * math.sin(a)), (cx + 100 * math.cos(a), cy + 100 * math.sin(a)), extra=' stroke-width="0.6"')
    testo = t(cx, cy + 130, titolo, normale=True, ancora="middle", size=13)
    for k in (0, 4, 8, 12):
        a = math.radians(-90 + (k + 0.5) * 22.5)
        testo += t(cx + 112 * math.cos(a), cy + 112 * math.sin(a) + 5, str(k), normale=True, ancora="middle", size=11)
    return s, testo


def encoder_assoluto():
    c1, t1 = disco(130, 125, lambda k: k, "binario naturale")
    c2, t2 = disco(380, 125, gray, "codice Gray")
    tx = t1 + t2 + t(255, 290, "settore 0 in alto, senso orario · corona esterna: MSB · corona interna: LSB",
                      normale=True, ancora="middle", size=12)
    salva("encoder_assoluto", 510, 300, c1 + c2, tx)


# ---------- spira rotante e flusso concatenato (fig. 9 e formula 30) ----------
def spira_flusso():
    c, tx = "", ""
    # campo B orizzontale e spira vista di taglio inclinata di alfa
    cx, cy = 90, 100
    for i in range(5):
        c += freccia(10, 40 + i * 30, 170, 40 + i * 30, BLU)
    tx += t(150, 30, "B", size=15, colore=BLU)
    a = math.radians(35)
    c += filo((cx - 55 * math.cos(a), cy + 55 * math.sin(a)), (cx + 55 * math.cos(a), cy - 55 * math.sin(a)), extra=' stroke-width="4"')
    c += f'<circle cx="{cx}" cy="{cy}" r="60" stroke-dasharray="4 4" stroke-width="1"/>\n'
    c += f'<path d="M{cx + 30} {cy} A30 30 0 0 0 {cx + 30 * math.cos(a):.1f} {cy - 30 * math.sin(a):.1f}" stroke-width="1"/>\n'
    c += filo((cx, cy), (cx + 70, cy), extra=' stroke-dasharray="3 3" stroke-width="1"')
    tx += t(cx + 34, cy - 6, "α", size=14) + t(cx - 40, cy + 85, "spira lunga l, larga 2r", normale=True, size=11)
    # grafico Phi_C(t)
    x0, y0, L, A = 220, 100, 260, 60
    s, _ = assi(x0, y0, L + 15, 80, "t", "")
    c += s + freccia(x0, y0 + 75, x0, y0 - 80)
    pts = [(x0 + L * u, y0 - A * math.sin(2 * math.pi * 1.5 * u)) for u in [i / 200 for i in range(201)]]
    c += filo(*pts, extra=f' stroke="{BLU}"')
    c += filo((x0, y0 - A), (x0 + L, y0 - A), extra=' stroke-dasharray="3 3" stroke-width="1"')
    tx += t(x0 + 6, y0 - 84, "Φ<tspan font-size='11' dy='4'>C</tspan>", size=14) + t(x0 - 4, y0 - A + 4, "Φ<tspan font-size='10' dy='3'>CMax</tspan>", size=12, ancora="end")
    salva("spira_flusso", 500, 200, c, tx)


# ---------- motore e generatore sul piano C-omega (fig. 11b) ----------
def motore_generatore():
    c, tx = "", ""
    ox, oy, pend = 220, 150, 0.75                       # origine e pendenza delle rette (k_me·k_e/R)
    c += freccia(20, oy, 420, oy) + freccia(ox, 280, ox, 15)
    tx += t(410, oy + 20, "ω", size=15) + t(ox + 8, 28, sub("C", "me"), size=14)
    def retta(q, stile):
        return filo((40, oy - q + pend * (40 - ox)), (400, oy - q + pend * (400 - ox)), extra=stile)
    c += retta(80, f' stroke="{BLU}"') + retta(-80, f' stroke="{BLU}"') + retta(0, ' stroke-dasharray="8 3 2 3" stroke-width="1.5"')
    cres = 40
    c += filo((30, oy - cres), (410, oy - cres))
    w_star = ox + (80 - cres) / pend
    c += filo((w_star, oy - cres), (w_star, oy), extra=' stroke-dasharray="3 3" stroke-width="1"')
    tx += t(w_star - 6, oy + 18, "ω*", size=13) + t(405, oy - cres - 6, sub("C", "res"), size=13, ancora="end")
    tx += t(45, 40, "GENERATORE", normale=True, size=12) + t(45, 55, "(freno)", normale=True, size=12)
    tx += t(300, 40, "MOTORE", normale=True, size=12)
    tx += t(70, 260, "MOTORE", normale=True, size=12) + t(300, 260, "GENERATORE", normale=True, size=12)
    tx += t(345, oy - 4, pedici(("V", "g"), (" &gt; 0", "")), size=12, colore=BLU)
    tx += t(95, oy + 80 - pend * 125 - 10, pedici(("V", "g"), (" &lt; 0", "")), size=12, colore=BLU)
    tx += t(300, oy + 75, pedici(("V", "g"), (" = 0", "")), size=12)
    salva("motore_generatore", 440, 280, c, tx)


if __name__ == "__main__":
    CARTELLA.mkdir(exist_ok=True)
    for f in (scr_struttura, scr_caratteristica, scr_gate, scr_cj, scr_tempi, triac, trasduttore, hall,
              encoder_assoluto, spira_flusso, motore_generatore):
        f()
        print("ok", f.__name__)
