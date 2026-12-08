"""Disegna in img/ le figure SVG della spiegazione sui diagrammi di Bode (Sistemi Automatici): sinusoide, vettori,
frequenza complessa, circuito RC e tutti i diagrammi del libro (moduli I e L) e del quaderno, calcolati con bode.py.
Uso: python3 -I sistemi-bode/disegna.py (dalla radice del repo)"""
import math
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from bode import BLU, ROSSO, Fdt, grafico  # noqa: E402

CARTELLA = pathlib.Path(__file__).parent / "img"
GRIGIO = "#8a8a8a"
VERDE = "#2e7d32"
TESTA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="serif" font-size="13">\n'
FRECCIA = ('<defs><marker id="f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
           'orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10z" fill="#000"/></marker>'
           '<marker id="fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" '
           f'markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10z" fill="{BLU}"/></marker>'
           '<marker id="fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto" '
           f'markerUnits="userSpaceOnUse"><path d="M0 0 L10 5 L0 10z" fill="{ROSSO}"/></marker></defs>\n')


def salva(nome, testo):
    CARTELLA.mkdir(exist_ok=True)
    (CARTELLA / f"{nome}.svg").write_text(testo)


def linea(punti, colore="#000", spessore=1.5, extra=""):
    d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in punti)
    return f'<path d="{d}" stroke="{colore}" stroke-width="{spessore}" fill="none" {extra}/>\n'


def testo(x, y, t, ancora="middle", colore="#000", stile="italic", corpo=13):
    return (f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{ancora}" fill="{colore}" font-style="{stile}" '
            f'font-size="{corpo}">{t}</text>\n')


def freccia(x1, y1, x2, y2, colore="#000", spessore=1.3, punta="f", doppia=False):
    inizio = f' marker-start="url(#{punta})"' if doppia else ""
    return (f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" stroke="{colore}" stroke-width="{spessore}"'
            f'{inizio} marker-end="url(#{punta})"/>\n')


# ---------- modulo I: sinusoide, vettori ----------
def sinusoide():
    """Punto P che ruota sulla circonferenza e la sinusoide che ne nasce (con ampiezza, periodo e fase)."""
    w, h = 560, 200
    cx, cy, r = 80, 100, 60
    fi = math.radians(40)
    s = TESTA.format(w=w, h=h) + FRECCIA
    s += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{GRIGIO}" stroke-width="1.2"/>\n'
    s += freccia(cx - r - 10, cy, cx + r + 15, cy) + freccia(cx, cy + r + 10, cx, cy - r - 15)
    px, py = cx + r * math.cos(fi), cy - r * math.sin(fi)
    s += linea([(cx, cy), (px, py)], BLU, 2) + f'<circle cx="{px:.1f}" cy="{py:.1f}" r="4" fill="{BLU}"/>\n'
    s += testo(px + 9, py - 4, "P", "start") + testo(cx + 26, cy - 6, "φ", corpo=12)
    s += f'<path d="M{cx + 18} {cy} A18 18 0 0 0 {cx + 18 * math.cos(fi):.1f} {cy - 18 * math.sin(fi):.1f}" ' \
         f'stroke="#000" fill="none"/>\n'
    s += linea([(px, py), (200, py)], GRIGIO, 1, 'stroke-dasharray="3 3"')
    # sinusoide: t da 0 a 1,6 T, asse dei tempi da x0
    x0, xt = 200, 200   # 200 px = un periodo
    s += freccia(x0 - 5, cy, w - 10, cy) + freccia(x0, cy + r + 15, x0, cy - r - 25)
    s += testo(w - 12, cy + 16, "t", "end") + testo(x0 + 8, cy - r - 14, "v(t)", "start")
    pts = [(x0 + i, cy - r * math.sin(2 * math.pi * i / xt + fi)) for i in range(0, 341)]
    s += linea(pts, ROSSO, 2.2)
    # ampiezza al primo picco
    tp = (math.pi / 2 - fi) / (2 * math.pi) * xt
    s += linea([(x0 + tp, cy), (x0 + tp, cy - r)], "#000", 1, 'stroke-dasharray="2 2"')
    s += freccia(x0 + tp - 8, cy, x0 + tp - 8, cy - r, doppia=True) + testo(x0 + tp - 13, cy - r / 2 + 4, "A", "end")
    # periodo tra due picchi
    s += freccia(x0 + tp, cy - r - 8, x0 + tp + xt, cy - r - 8, doppia=True) + testo(x0 + tp + xt / 2, cy - r - 13, "T")
    s += linea([(x0 + tp + xt, cy - r - 12), (x0 + tp + xt, cy)], "#000", 1, 'stroke-dasharray="2 2"')
    # fase: a t = 0 la sinusoide parte già da A sen φ; lo spostamento in tempo è φ/ω
    s += f'<circle cx="{x0}" cy="{cy - r * math.sin(fi):.1f}" r="3.5" fill="{ROSSO}"/>\n'
    t0 = -fi / (2 * math.pi) * xt
    s += freccia(x0 + t0, cy + 26, x0, cy + 26, doppia=True) + testo(x0 + t0 / 2, cy + 44, "φ/ω")
    s += linea([(x0 + t0, cy + 30), (x0 + t0, cy)], "#000", 1, 'stroke-dasharray="2 2"')
    s += testo(x0 - 6, cy - r * math.sin(fi) + 4, "A sen φ", "end", corpo=11)
    salva("sinusoide", s + "</svg>\n")


def periodi():
    """Esempio 1 del modulo I1: T1 = 1 s (f1 = 1 Hz) e T2 = 0,5 s (f2 = 2 Hz)."""
    w, h = 520, 150
    x0, y0, a, px_s = 40, 75, 45, 220
    s = TESTA.format(w=w, h=h) + FRECCIA
    s += freccia(x0 - 5, y0, w - 10, y0) + freccia(x0, y0 + a + 10, x0, y0 - a - 15)
    for k in (1, 2):
        x = x0 + k * px_s
        s += linea([(x, y0 - 4), (x, y0 + 4)]) + testo(x, y0 + 18, f"{k} s", stile="normal", corpo=11)
    s += testo(w - 12, y0 + 18, "t", "end")
    s += linea([(x0 + i, y0 - a * math.sin(2 * math.pi * i / px_s)) for i in range(0, 2 * px_s + 1)], BLU, 2)
    s += linea([(x0 + i, y0 - a * math.sin(2 * math.pi * i / (px_s / 2))) for i in range(0, 2 * px_s + 1)], ROSSO,
               1.6, 'stroke-dasharray="5 3"')
    s += testo(x0 + 2 * px_s + 10, y0 - a + 4, "v₁: T₁ = 1 s, f₁ = 1 Hz", "start", BLU, corpo=11)
    s += testo(x0 + 2 * px_s + 10, y0 - a + 20, "v₂: T₂ = 0,5 s, f₂ = 2 Hz", "start", ROSSO, corpo=11)
    salva("periodi", s + "</svg>\n")


def gauss():
    """Vettore V nel piano di Gauss: parte reale, parte immaginaria, modulo e fase."""
    w, h = 300, 230
    ox, oy, sc = 50, 190, 24
    re, im = 8, 6
    s = TESTA.format(w=w, h=h) + FRECCIA
    s += freccia(ox - 20, oy, w - 15, oy) + freccia(ox, oy + 15, ox, 15)
    s += testo(w - 15, oy - 6, "Re", "end", stile="normal") + testo(ox - 6, 22, "Im", "end", stile="normal")
    vx, vy = ox + re * sc, oy - im * sc
    s += freccia(ox, oy, vx, vy, BLU, 2.4, "fb") + testo(vx + 4, vy - 6, "V", "start", BLU, "normal", 15)
    s += linea([(vx, vy), (vx, oy)], GRIGIO, 1, 'stroke-dasharray="4 3"')
    s += linea([(vx, vy), (ox, vy)], GRIGIO, 1, 'stroke-dasharray="4 3"')
    s += testo(vx, oy + 17, "Re(V) = |V| cos φ", corpo=11) + testo(ox - 5, vy + 4, "Im(V)", "end", corpo=11)
    s += testo(ox + re * sc / 2 - 14, oy - im * sc / 2 - 8, "|V|", "end", BLU)
    s += f'<path d="M{ox + 40} {oy} A40 40 0 0 0 {ox + 40 * 0.8:.1f} {oy - 40 * 0.6:.1f}" stroke="#000" fill="none"/>\n'
    s += testo(ox + 50, oy - 10, "φ = ∠V", "start", corpo=12)
    salva("gauss", s + "</svg>\n")


def somma():
    """Esempio 2 del modulo I2: v1 = 10 sen(2t + π/4) e v2 = 10 sen(2t + π/6) sommati come vettori."""
    w, h = 330, 230
    ox, oy, sc = 40, 200, 11
    v1 = (10 * math.cos(math.pi / 4), 10 * math.sin(math.pi / 4))
    v2 = (10 * math.cos(math.pi / 6), 10 * math.sin(math.pi / 6))
    v = (v1[0] + v2[0], v1[1] + v2[1])

    def P(x, y):
        return ox + x * sc, oy - y * sc
    s = TESTA.format(w=w, h=h) + FRECCIA
    s += freccia(ox - 15, oy, w - 10, oy) + freccia(ox, oy + 10, ox, 12)
    s += linea([P(*v1), P(*v)], GRIGIO, 1, 'stroke-dasharray="4 3"') + linea([P(*v2), P(*v)], GRIGIO, 1,
                                                                             'stroke-dasharray="4 3"')
    s += freccia(*P(0, 0), *P(*v1), BLU, 2, "fb") + freccia(*P(0, 0), *P(*v2), BLU, 2, "fb")
    s += freccia(*P(0, 0), *P(*v), ROSSO, 2.4, "fr")
    x, y = P(*v1)
    s += testo(x - 4, y - 6, "V₁ (7,07; 7,07)", "end", BLU, corpo=11)
    x, y = P(*v2)
    s += testo(x + 6, y + 12, "V₂ (8,66; 5)", "start", BLU, corpo=11)
    x, y = P(*v)
    s += testo(x - 4, y - 8, "V = V₁ + V₂ (15,73; 12,07)", "end", ROSSO, corpo=11)
    s += testo(w - 8, oy - 10, "|V| = 19,83   ∠V = 0,654 rad", "end", ROSSO, "normal", 11)
    salva("somma", s + "</svg>\n")


def frequenza_complessa():
    """Dispensa Borghi: segnale e^(st) per le varie posizioni di s = a + jω (parte reale del segnale)."""
    casi = [("s = jω", 0, 1, "sinusoide pura"), ("s = −jω", 0, -1, "in opposizione di fase"),
            ("s = a + jω, a > 0", 0.25, 1, "sinusoide divergente"), ("s = −a + jω", -0.25, 1, "sinusoide smorzata"),
            ("s = a (reale > 0)", 0.35, 0, "esponenziale crescente"), ("s = −a", -0.45, 0, "esponenziale decrescente"),
            ("s = 0", 0, 0, "costante")]
    lw, lh, col = 180, 110, 3
    w, h = lw * col, lh * 3 + 5
    s = TESTA.format(w=w, h=h) + FRECCIA
    for i, (nome, a, om, descr) in enumerate(casi):
        bx, by = (i % col) * lw, (i // col) * lh
        ox, oy = bx + 12, by + 55
        s += linea([(ox, oy), (bx + lw - 10, oy)], "#999", 1) + linea([(ox, by + 18), (ox, by + 92)], "#999", 1)
        punti = []
        for k in range(0, 151):
            t = k / 150 * 4 * math.pi
            v = math.exp(a * t) * (math.sin(om * t) if om else 1)
            if a > 0 and om == 0:
                v = math.exp(a * t) / math.exp(a * 4 * math.pi)
            elif a < 0 and om == 0:
                v = math.exp(a * t)
            elif a > 0:
                v /= math.exp(a * 4 * math.pi) ** 0.9
            punti.append((ox + k, oy - 34 * max(min(v, 1.1), -1.1)))
        s += linea(punti, ROSSO if a > 0 else BLU, 1.8)
        s += testo(bx + lw / 2, by + 13, nome, corpo=11) + testo(bx + lw / 2, by + 104, descr, stile="normal",
                                                                  corpo=11)
    salva("frequenza_complessa", s + "</svg>\n")


def rc():
    """Circuito RC (partitore) del modulo I3 e del quaderno del 29/9: vi su R e C, vu ai capi di C."""
    w, h = 300, 140
    s = TESTA.format(w=w, h=h) + '<g fill="none" stroke="#000" stroke-width="2">\n'
    y1, y2 = 30, 115
    s += f'<path d="M40 {y1} H100"/><path d="M100 {y1} l5 -6 l5 12 l5 -12 l5 12 l5 -12 l5 6"/>'
    s += f'<path d="M130 {y1} H230"/><path d="M180 {y1} V66 M180 79 V{y2}"/>'
    s += '<path d="M166 66 H194 M166 79 H194" stroke-width="2.6"/>'
    s += f'<path d="M40 {y2} H230"/><circle cx="40" cy="{y1}" r="3"/><circle cx="40" cy="{y2}" r="3"/>'
    s += f'<circle cx="230" cy="{y1}" r="3"/><circle cx="230" cy="{y2}" r="3"/></g>\n'
    s += testo(115, y1 - 12, "R") + testo(205, 77, "C", "start")
    s += testo(30, 78, "vᵢ", "end", corpo=15) + testo(242, 78, 'v<tspan font-size="10" dy="4">U</tspan>', "start", corpo=15)
    s += testo(30, 62, "+", "end", stile="normal") + testo(242, 62, "+", "start", stile="normal")
    salva("rc", s + "</svg>\n")


# ---------- diagrammi di Bode ----------
def contributi(fdt, tipo):
    """Diagrammi asintotici dei termini elementari, in grigio, per vedere come si sommano."""
    termini = []
    if abs(fdt.K) != 1 and tipo == "db":
        termini.append(Fdt(fdt.K))
    if fdt.n0:
        termini.append(Fdt(1, n0=fdt.n0))
    termini += [Fdt(1, zeri=[z]) for z in sorted(set(fdt.zeri))]
    termini += [Fdt(1, poli=[p] * fdt.poli.count(p)) for p in sorted(set(fdt.poli))]
    f = "db_asintotico" if tipo == "db" else "fase_asintotica"
    return [(getattr(t, f), GRIGIO) for t in termini]


def bode(nome, fdt, tipo, d0, d1, vmin, vmax, passo, grigi=False, **kw):
    extra = kw.pop("extra", []) + (contributi(fdt, tipo) if grigi else [])
    salva(nome, grafico(fdt, tipo, d0, d1, vmin, vmax, passo, extra=extra, **kw))


def elementari():
    bode("el_K", Fdt(100), "db", -2, 2, -20, 60, 20, reale=False)
    bode("el_jw_db", Fdt(1, n0=1), "db", -2, 2, -40, 40, 20, reale=False)
    bode("el_jw_fase", Fdt(1, n0=1), "fase", -2, 2, -90, 180, 45, reale=False)
    bode("el_zero_db", Fdt(1, zeri=[10]), "db", -1, 3, -10, 40, 10)
    bode("el_zero_fase", Fdt(1, zeri=[10]), "fase", -1, 3, -45, 135, 45)
    bode("el_polo_db", Fdt(1, poli=[10]), "db", -1, 3, -40, 10, 10)
    bode("el_polo_fase", Fdt(1, poli=[10]), "fase", -1, 3, -135, 45, 45)
    bode("nullo_zero", Fdt(10, n0=1), "db", -2, 2, -40, 60, 20, reale=False,
         extra=[(Fdt(1, n0=1).db_asintotico, GRIGIO)])
    bode("nullo_polo", Fdt(10, n0=-1), "db", -2, 2, -40, 60, 20, reale=False,
         extra=[(Fdt(1, n0=-1).db_asintotico, GRIGIO)])


# Funzioni di trasferimento del libro (modulo L) e del quaderno, in forma di Bode
LIBRO_ES1 = Fdt(100, zeri=[10], poli=[1])
LIBRO_ES2 = Fdt(10, zeri=[1], poli=[10, 10, 100])
LIBRO_ES3_DB = Fdt(10, zeri=[1, 10], poli=[0.1], n0=-1)
LIBRO_ES4_DB = Fdt(5, zeri=[0.04, 2], poli=[0.01], n0=1)
LIBRO_ES3_FASE = Fdt(1, poli=[10, 100], n0=1)
LIBRO_ES4_FASE = Fdt(1, poli=[0.01, 0.3])
LIBRO_ES5 = Fdt(1, zeri=[1000], poli=[10])
Q_29_9 = Fdt(10, zeri=[10], poli=[1, 100])
Q_1_10 = {"a": Fdt(1, poli=[10, 10]), "b": Fdt(10, zeri=[10], poli=[100], n0=-1),
          "c1": Fdt(100, zeri=[10], poli=[1, 100], n0=1), "c2": Fdt(100, zeri=[10], poli=[1, 100], n0=2),
          "d": Fdt(4, zeri=[1], secondo=(5, 0.6)), "e": Fdt(1, zeri=[10], poli=[1, 100], n0=-2)}
Q_29_10_RC = Fdt(1, poli=[1])
Q_29_10_A = Fdt(10, zeri=[1], poli=[10], n0=-1)
Q_29_10_B = Fdt(0.1, zeri=[100], poli=[1, 1000], n0=1)


def esempi_libro():
    bode("es1_db", LIBRO_ES1, "db", -1, 3, -40, 60, 20, grigi=True)
    bode("es1_fase", LIBRO_ES1, "fase", -1, 3, -90, 90, 45, grigi=True)
    bode("es2_db", LIBRO_ES2, "db", -1, 3, -20, 60, 20, grigi=True)
    bode("es3_db", LIBRO_ES3_DB, "db", -2, 2, -40, 80, 20, grigi=True)
    bode("es4_db", LIBRO_ES4_DB, "db", -3, 1, -80, 40, 20, grigi=True)
    bode("es3_fase", LIBRO_ES3_FASE, "fase", -1, 4, -180, 135, 45, grigi=True, altezza=230)
    bode("es4_fase", LIBRO_ES4_FASE, "fase", -4, 1, -180, 45, 45, grigi=True, altezza=210)
    bode("es5_db", LIBRO_ES5, "db", -2, 5, -50, 10, 10)
    bode("es5_fase", LIBRO_ES5, "fase", -2, 5, -105, 15, 15)
    bode("es6_fase", LIBRO_ES5, "fase", -2, 5, -105, 15, 15, funzione=LIBRO_ES5.fase_super)


def esercizi_quaderno():
    bode("q29_9_rc", Fdt(1, poli=[1]), "db", -2, 2, -40, 10, 10, unita="|G| (dB), τ = RC = 1 s")
    bode("q29_9_db", Q_29_9, "db", -1, 3, -20, 40, 10, grigi=True)
    bode("q1_10_a", Q_1_10["a"], "db", -1, 3, -80, 20, 20)
    bode("q1_10_b", Q_1_10["b"], "db", -1, 3, -40, 40, 20)
    bode("q1_10_c", Q_1_10["c1"], "db", -1, 3, 0, 120, 20, altezza=220,
         extra=[(Q_1_10["c2"].db_asintotico, VERDE)])
    bode("q1_10_d", Q_1_10["d"], "db", -1, 3, -40, 40, 20)
    bode("q1_10_d_fase", Q_1_10["d"], "fase", -1, 3, -135, 90, 45)
    bode("q1_10_e", Q_1_10["e"], "db", -1, 3, -160, 40, 40)
    bode("q29_10_rc", Q_29_10_RC, "fase", -2, 2, -90, 0, 15, unita="∠G, τ = RC = 1 s")
    bode("q29_10_a_db", Q_29_10_A, "db", -2, 3, -40, 60, 20, grigi=True)
    bode("q29_10_a_fase", Q_29_10_A, "fase", -2, 3, -180, 90, 45, grigi=True)
    bode("q29_10_b_db", Q_29_10_B, "db", -2, 5, -60, 20, 20, grigi=True, larghezza=360)
    bode("q29_10_b_fase", Q_29_10_B, "fase", -2, 5, -90, 135, 45, grigi=True, larghezza=360)


def secondo_ordine():
    """Polo doppio con ωn = 1 per diversi ξ (come nel libro) e la fase approssimata."""
    xi = [1, 0.5, 0.3, 0.15, 0.05]
    base = Fdt(1, secondo=(1, 1))
    curve_db = [(Fdt(1, secondo=(1, x)).db, ROSSO) for x in xi]
    curve_fase = [(Fdt(1, secondo=(1, x)).fase, ROSSO) for x in xi]
    bode("secondo_db", base, "db", -1, 1, -50, 30, 10, reale=False, extra=curve_db)
    bode("secondo_fase", base, "fase", -2, 2, -225, 45, 45, reale=False, extra=curve_fase)


if __name__ == "__main__":
    sinusoide()
    periodi()
    gauss()
    somma()
    frequenza_complessa()
    rc()
    elementari()
    esempi_libro()
    esercizi_quaderno()
    secondo_ordine()
    print(len(list(CARTELLA.glob("*.svg"))), "figure in", CARTELLA)
