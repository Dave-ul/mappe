"""Disegna in img/ gli schemi e i grafici SVG della spiegazione su integratore, derivatore, comparatori e trigger di
Schmitt, con i nomi dei componenti del libro (Mirandola vol. 2). I grafici sono calcolati, non disegnati a occhio.
Uso: python3 -I integratore-schmitt/disegna.py"""
import math
import pathlib

CARTELLA = pathlib.Path(__file__).parent / "img"
TESTA = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="serif" font-size="15" '
         'font-style="italic">\n<g fill="none" stroke="#000" stroke-width="2">\n')
LARGO_OPAMP, MEZZA_ALTEZZA, DISTANZA_INGRESSI = 70, 40, 20
LUNGO_R = 30
BLU = "#1f5fa8"
ROSSO = "#b03030"


# ---------- mattoni dei circuiti ----------
def filo(*punti):
    return '<path d="M' + " L".join(f"{x:.1f} {y:.1f}" for x, y in punti) + '"/>\n'


def res_h(x1, x2, y):
    a = (x1 + x2 - LUNGO_R) / 2
    zig = " ".join(f"l5 {d}" for d in (-6, 12, -12, 12, -12, 6))
    return filo((x1, y), (a, y)) + f'<path d="M{a} {y} {zig}"/>\n' + filo((a + LUNGO_R, y), (x2, y))


def res_v(x, y1, y2):
    a = (y1 + y2 - LUNGO_R) / 2
    zig = " ".join(f"l{d} 5" for d in (6, -12, 12, -12, 12, -6))
    return filo((x, y1), (x, a)) + f'<path d="M{x} {a} {zig}"/>\n' + filo((x, a + LUNGO_R), (x, y2))


def cond_h(x1, x2, y):
    m = (x1 + x2) / 2
    return (filo((x1, y), (m - 4, y)) + filo((m + 4, y), (x2, y)) +
            f'<path d="M{m - 4} {y - 11} V{y + 11} M{m + 4} {y - 11} V{y + 11}" stroke-width="2.5"/>\n')


LATO_DIODO = 14


def diodo_h(xc, y, verso, zener=False):
    """Diodo orizzontale centrato in xc; verso = +1 se la corrente diretta va da sinistra a destra."""
    m = LATO_DIODO / 2
    base, punta = xc - verso * m, xc + verso * m
    s = f'<path d="M{base} {y - m} L{punta} {y} L{base} {y + m} Z" fill="#000"/>\n'
    if zener:
        return s + f'<path d="M{punta - verso * 4} {y - m - 3} L{punta} {y - m} V{y + m} L{punta + verso * 4} {y + m + 3}"/>\n'
    return s + f'<path d="M{punta} {y - m} V{y + m}"/>\n'


def massa(x, y):
    return f'<path d="M{x - 10} {y} H{x + 10} M{x - 6} {y + 5} H{x + 6} M{x - 2} {y + 10} H{x + 2}"/>\n'


def opamp(x, y, segni=("−", "+")):
    corpo = f'<path d="M{x} {y - MEZZA_ALTEZZA} V{y + MEZZA_ALTEZZA} L{x + LARGO_OPAMP} {y} Z"/>\n'
    return corpo, (f'<text x="{x + 6}" y="{y - DISTANZA_INGRESSI + 5}" font-style="normal">{segni[0]}</text>'
                   f'<text x="{x + 5}" y="{y + DISTANZA_INGRESSI + 5}" font-style="normal">{segni[1]}</text>\n')


def nome(x, y, base, pedice="", colore="#000"):
    sub = f'<tspan font-size="11" dy="4">{pedice}</tspan>' if pedice else ""
    return f'<text x="{x}" y="{y}" fill="{colore}">{base}{sub}</text>\n'


def punto(x, y):
    return f'<circle cx="{x}" cy="{y}" r="3" fill="#000"/>\n'


def svg(w, h, linee, testi):
    return TESTA.format(w=w, h=h) + "".join(linee) + "</g>\n" + "".join(testi) + "</svg>\n"


X, Y = 150, 95
MENO, PIU, PUNTA = Y - DISTANZA_INGRESSI, Y + DISTANZA_INGRESSI, X + LARGO_OPAMP


def base_invertente(ingresso, retro, larghezza=300):
    """Invertente con ingresso e retroazione dati come liste di (linee, testi); + a massa."""
    corpo, segni = opamp(X, Y)
    linee = [corpo, filo((PUNTA, Y), (larghezza - 10, Y)), filo((X, PIU), (130, PIU), (130, 135)), massa(130, 135),
             filo((130, MENO), (X, MENO))]
    testi = [segni, punto(130, MENO), punto(250, Y), nome(larghezza - 30, Y - 8, "v", "o"), nome(2, MENO - 8, "v", "i")]
    for l, t in (ingresso, retro):
        linee += l
        testi += t
    return linee, testi


def retro_alto(elemento, y_alto=35):
    return [filo((130, MENO), (130, y_alto)), elemento(130, 250, y_alto), filo((250, y_alto), (250, Y))]


def circuiti():
    l, t = base_invertente(([res_h(15, 130, MENO)], [nome(65, MENO - 12, "R")]),
                           (retro_alto(cond_h), [nome(185, 20, "C")]))
    yield "integratore", svg(300, 160, l, t)
    retro = [filo((130, MENO), (130, 22)), res_h(130, 250, 22), filo((250, 22), (250, Y)), cond_h(130, 250, 52)]
    l, t = base_invertente(([res_h(15, 130, MENO)], [nome(65, MENO - 12, "R")]),
                           (retro, [nome(182, 11, "R", "P"), nome(185, 37, "C")]))
    yield "integratore_limitato", svg(300, 160, l, t)
    l, t = base_invertente(([cond_h(15, 130, MENO)], [nome(68, MENO - 16, "C")]),
                           (retro_alto(res_h), [nome(185, 20, "R")]))
    yield "derivatore", svg(300, 160, l, t)
    l, t = base_invertente(([res_h(15, 75, MENO), cond_h(75, 130, MENO)], [nome(35, MENO - 12, "R", "S"),
                                                                           nome(96, MENO - 16, "C")]),
                           (retro_alto(res_h), [nome(185, 20, "R")]))
    yield "derivatore_limitato", svg(300, 160, l, t)

    # Comparatore a singola soglia: vi sul +, VREF sul -
    corpo, segni = opamp(X, Y)
    yield "comparatore", svg(300, 160, [corpo, filo((20, PIU), (X, PIU)), filo((20, MENO), (X, MENO)),
                                        filo((PUNTA, Y), (290, Y))],
                             [segni, nome(2, PIU - 8, "v", "i"), nome(2, MENO - 8, "V", "REF"), nome(262, Y - 8, "v", "o")])

    # Schmitt invertenti: vi sul -, partitore R2 (uscita -> +) e R1 (+ -> massa o VR)
    def schmitt_inv(con_vr):
        corpo, segni = opamp(X, Y)
        linee = [corpo, filo((15, MENO), (X, MENO)), filo((PUNTA, Y), (290, Y)), filo((X, PIU), (110, PIU)),
                 filo((110, PIU), (110, 150)), res_h(110, 250, 150), filo((250, 150), (250, Y)),
                 res_h(15, 110, PIU) if con_vr else res_v(110, PIU, PIU)]
        testi = [segni, nome(2, MENO - 8, "v", "i"), nome(262, Y - 8, "v", "o"), punto(250, Y), punto(110, PIU),
                 nome(172, 140, "R", "2")]
        if con_vr:
            testi += [nome(2, PIU - 8, "V", "R"), nome(50, PIU - 12, "R", "1")]
        else:
            linee = linee[:-1] + [res_v(80, PIU, 175), filo((80, PIU), (110, PIU)), massa(80, 175)]
            testi += [nome(88, 165, "R", "1")]
        return svg(300, 195, linee, testi)
    yield "schmitt_inv", schmitt_inv(False)
    yield "schmitt_inv_vr", schmitt_inv(True)

    # Schmitt non invertenti: vi -> R1 -> +, R2 da + all'uscita, - a massa o a VR
    def schmitt_noninv(con_vr):
        corpo, segni = opamp(X, Y)
        linee = [corpo, res_h(15, 110, PIU), filo((110, PIU), (X, PIU)), filo((110, PIU), (110, 150)),
                 res_h(110, 250, 150), filo((250, 150), (250, Y)), filo((PUNTA, Y), (290, Y))]
        testi = [segni, nome(2, PIU - 8, "v", "i"), nome(50, PIU - 12, "R", "1"), nome(172, 140, "R", "2"),
                 nome(262, Y - 8, "v", "o"), punto(250, Y), punto(110, PIU)]
        if con_vr:
            linee.append(filo((15, MENO), (X, MENO)))
            testi.append(nome(2, MENO - 8, "V", "R"))
        else:
            linee += [filo((X, MENO), (125, MENO), (125, 40)),
                      '<path d="M115 40 H135 M119 35 H131 M123 30 H127"/>\n']
        return svg(300, 175, linee, testi)
    yield "schmitt_noninv", schmitt_noninv(False)
    yield "schmitt_noninv_vr", schmitt_noninv(True)

    # Limitatori (fig. 46A e 47A): invertente con R2 e, in parallelo, Zener + diodo opposti (o due Zener opposti)
    def limitatore(due_soglie):
        y_r, y_d, alzo = 5, 38, 18
        retro = [filo((130, MENO), (130, y_r)), res_h(130, 250, y_r), filo((250, y_r), (250, Y)),
                 filo((130, y_d), (172, y_d)), filo((186, y_d), (194, y_d)), filo((208, y_d), (250, y_d)),
                 diodo_h(179, y_d, +1, zener=True), diodo_h(201, y_d, -1, zener=due_soglie)]
        nomi = [nome(182, -5, "R", "2"), punto(130, y_d), punto(250, y_d)]
        if due_soglie:
            nomi += [nome(160, y_d - 12, "V", "Z1"), nome(197, y_d - 12, "V", "Z2")]
        else:
            nomi += [nome(162, y_d - 12, "V", "Z"), nome(199, y_d - 12, "V", "F")]
        l, t = base_invertente(([res_h(15, 130, MENO)], [nome(60, MENO - 12, "R", "1")]), (retro, nomi))
        testo = svg(300, 160 + alzo, l, t)
        inizio = testo.index(">") + 1
        return testo[:inizio] + f'<g transform="translate(0 {alzo})">' + testo[inizio:-len("</svg>\n")] + "</g></svg>\n"
    yield "limitatore_1", limitatore(False)
    yield "limitatore_2", limitatore(True)


# ---------- grafici ----------
class Grafico:
    """Assi cartesiani in un riquadro; converte coordinate del grafico in pixel."""

    def __init__(self, w, h, xmin, xmax, ymin, ymax, margine=(36, 14, 14, 24)):
        self.w, self.h = w, h
        self.sx, self.dx, self.alto, self.basso = margine
        self.xmin, self.xmax, self.ymin, self.ymax = xmin, xmax, ymin, ymax
        self.pezzi = []

    def px(self, x, y):
        X0 = self.sx + (x - self.xmin) / (self.xmax - self.xmin) * (self.w - self.sx - self.dx)
        Y0 = self.alto + (self.ymax - y) / (self.ymax - self.ymin) * (self.h - self.alto - self.basso)
        return X0, Y0

    def assi(self, nome_x, nome_y, x0=0, y0=0):
        a, b = self.px(self.xmin, y0), self.px(self.xmax, y0)
        c, d = self.px(x0, self.ymin), self.px(x0, self.ymax)
        self.pezzi.append(f'<path d="M{a[0]:.1f} {a[1]:.1f} H{b[0] + 6:.1f} M{c[0]:.1f} {c[1]:.1f} V{d[1] - 6:.1f}" '
                          f'stroke="#000" stroke-width="1.3" fill="none" marker-end="url(#f)"/>')
        self.testo(b[0] - 4, a[1] + 16, nome_x, ancora="end")
        self.testo(c[0] + 6, d[1] + 4, nome_y)

    def linea(self, punti, colore="#000", spessore=2, tratteggio=None, freccia=False):
        if freccia and len(punti) == 2:
            (x0, y0), (x1, y1) = punti
            punti = [(x0, y0), ((x0 + x1) / 2, (y0 + y1) / 2), (x1, y1)]
        p = [self.px(x, y) for x, y in punti]
        d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in p)
        extra = f' stroke-dasharray="{tratteggio}"' if tratteggio else ""
        extra += ' marker-mid="url(#m)"' if freccia else ""
        self.pezzi.append(f'<path d="{d}" stroke="{colore}" stroke-width="{spessore}" fill="none"{extra}/>')

    def guida(self, punti):
        self.linea(punti, colore="#777", spessore=1, tratteggio="4 3")

    def testo(self, x, y, s, ancora="start", colore="#000", grande=13):
        self.pezzi.append(f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{ancora}" fill="{colore}" '
                          f'font-size="{grande}">{s}</text>')

    def scritta(self, x, y, s, **k):
        X0, Y0 = self.px(x, y)
        self.testo(X0, Y0, s, **k)

    def svg(self):
        defs = ('<defs><marker id="f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
                'orient="auto"><path d="M0 0 L10 5 L0 10 z"/></marker>'
                '<marker id="m" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" '
                'orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#333"/></marker></defs>')
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" font-family="serif" '
                f'font-style="italic">{defs}' + "".join(self.pezzi) + "</svg>\n")


def sub(base, pedice):
    return f'{base}<tspan font-size="9" dy="3">{pedice}</tspan><tspan dy="-3"> </tspan>'


def sup_sub(base, sopra, sotto):
    return (f'{base}<tspan font-size="9" dy="-6">{sopra}</tspan>'
            f'<tspan font-size="9" dx="-6" dy="9">{sotto}</tspan><tspan dy="-3"> </tspan>')


def bode(nome_file, tipo):
    """Diagrammi asintotici di modulo e fase, ascissa in decadi attorno al taglio (log10 f/ft da -2 a 2)."""
    g = Grafico(330, 300, -2.3, 2.3, -1, 1)
    # modulo: due righe di quota, in alto il modulo (y da 0.2 a 1), in basso la fase (y da -1 a -0.2)
    def ym(db):   # db relativi alla quota del limitato, tra -40 e +40
        return 0.6 + db / 100
    def yf(gradi):  # |gradi| 180 o 90: l'estremo lontano da 90 sta in alto nel riquadro della fase
        return -0.35 - (180 - abs(gradi)) / 90 * 0.45 if tipo == "integratore" else -0.35 - (abs(gradi) - 90) / 90 * 0.45
    for xx in (-2.3,):
        g.linea([(xx, 0.15), (xx, 1)], spessore=1.3)
        g.linea([(xx, -1), (xx, -0.15)], spessore=1.3)
    if tipo == "integratore":
        g.linea([(-2.3, ym(46)), (2.3, ym(-46))], colore="#000")             # non limitato -20 dB/dec
        g.linea([(-2.3, ym(0)), (0, ym(0)), (2.3, ym(-46))], colore=BLU, spessore=3, tratteggio="7 4")
        g.linea([(-2.3, yf(90)), (2.3, yf(90))], colore="#000")
        g.linea([(-2.3, yf(180)), (-1, yf(180)), (1, yf(90)), (2.3, yf(90))], colore=BLU, spessore=3, tratteggio="7 4")
        g.scritta(-2.2, ym(0) + 0.05, "20 log R<tspan font-size='9' dy='3'>P</tspan><tspan dy='-3'>/R</tspan>", grande=11)
        g.scritta(-1.0, ym(30) + 0.03, "non limitato", grande=11)
        g.scritta(0.9, ym(0) + 0.05, "limitato", colore=BLU, grande=11)
        g.scritta(-2.2, yf(180) + 0.05, "+180°", grande=11)
        g.scritta(1.3, yf(90) + 0.05, "+90°", grande=11)
        g.scritta(0.1, yf(135) + 0.08, "limitato", colore=BLU, grande=11)
        titolo = "integratore: −20 dB/dec, fase da +180° a +90°"
    else:
        g.linea([(-2.3, ym(-46)), (2.3, ym(46))], colore="#000")
        g.linea([(-2.3, ym(-46)), (0, ym(0)), (2.3, ym(0))], colore=BLU, spessore=3, tratteggio="7 4")
        g.linea([(-2.3, yf(-90)), (2.3, yf(-90))], colore="#000")
        g.linea([(-2.3, yf(-90)), (-1, yf(-90)), (1, yf(-180)), (2.3, yf(-180))], colore=BLU, spessore=3, tratteggio="7 4")
        g.scritta(1.0, ym(0) - 0.14, "20 log R/R<tspan font-size='9' dy='3'>S</tspan>", grande=11)
        g.scritta(-1.9, ym(30) + 0.03, "non limitato", grande=11)
        g.scritta(0.9, ym(0) + 0.05, "limitato", colore=BLU, grande=11)
        g.scritta(-2.2, yf(-90) + 0.05, "−90°", grande=11)
        g.scritta(1.3, yf(-180) + 0.05, "−180°", grande=11)
        g.scritta(0.1, yf(-135) + 0.08, "limitato", colore=BLU, grande=11)
        titolo = "derivatore: +20 dB/dec, fase da −90° a −180°"
    for xx, et in ((-1, "0,1 f<tspan font-size='9' dy='3'>t</tspan>"), (0, "f<tspan font-size='9' dy='3'>t</tspan>"),
                   (1, "10 f<tspan font-size='9' dy='3'>t</tspan>")):
        g.guida([(xx, -1), (xx, 1)])
        g.scritta(xx, -0.93, et, ancora="middle", grande=11)
    g.testo(40, 14, "|G| (dB)", grande=12)
    g.testo(40, 166, "fase", grande=12)
    g.testo(320, 150, "f (log)", ancora="end", grande=12)
    g.testo(320, 296, "f (log)", ancora="end", grande=12)
    g.testo(165, 296 - 0, "", ancora="middle")
    return nome_file, g.svg(), titolo


def onde_esempio11():
    g = Grafico(330, 170, 0, 200, -1.3, 1.3)
    g.assi("t (µs)", "v (V)")
    quadra, tri = [], []
    for k in range(0, 4):
        a, b = k * 50, k * 50 + 50
        livello = 1 if k % 2 == 0 else -1
        quadra += [(a, livello), (b, livello)]
    g.linea(quadra, colore="#000")
    # uscita: triangolare invertita centrata a zero, picco 0,44
    punti = []
    for k in range(0, 5):
        punti.append((k * 50, 0.44 if k % 2 == 0 else -0.44))
    g.linea(punti, colore=BLU, spessore=2.5)
    for v, et in ((1, "+1"), (-1, "−1"), (0.44, "+0,44"), (-0.44, "−0,44")):
        g.guida([(0, v), (200, v)])
        g.scritta(-3, v - 0.05, et, ancora="end", grande=11)
    g.scritta(105, 1.08, sub("v", "i") + " quadra 10 kHz", grande=11)
    g.scritta(118, 0.6, sub("v", "o"), colore=BLU, grande=12)
    return "esempio11", g.svg()


def onde_esempio12():
    g = Grafico(330, 170, 0, 40, -2.4, 2.4)
    g.assi("t (ms)", "")
    tri = [(k * 10, 2 if k % 2 else -2) for k in range(0, 5)]
    g.linea(tri, colore="#000")
    quad = []
    for k in range(0, 4):
        livello = -1.4 if k % 2 == 0 else 1.4  # salita -> -28 mV, discesa -> +28 mV (scala diversa)
        quad += [(k * 10, livello), (k * 10 + 10, livello)]
    g.linea(quad, colore=BLU, spessore=2.5)
    g.scritta(-0.5, 2 - 0.1, "+2 V", ancora="end", grande=11)
    g.scritta(-0.5, -2 - 0.1, "−2 V", ancora="end", grande=11)
    g.scritta(16, 1.55, "+28 mV", colore=BLU, grande=11)
    g.scritta(26, -1.3, "−28 mV", colore=BLU, grande=11)
    g.scritta(3, 2.15, sub("v", "i") + " (scala in V)", grande=11)
    g.scritta(1, -2.3, sub("v", "o") + " (scala in mV)", colore=BLU, grande=11)
    return "esempio12", g.svg()


def segnali_prova():
    """Fig. 31: triangolare -> quadra -> impulsi (derivando), al contrario integrando; sinusoide <-> cosinusoide."""
    g = Grafico(440, 300, -1.5, 4, -3.4, 3.4, margine=(6, 8, 10, 10))
    def tri(x):
        u = x % 2
        return -0.7 + 1.4 * u if u < 1 else 0.7 - 1.4 * (u - 1)
    quadra = lambda x: 0.6 if (x % 2) < 1 else -0.6
    for centro, f in ((2.4, tri), (0.0, quadra)):
        g.linea([(0, centro), (4, centro)], colore="#aaa", spessore=1)
        g.linea([(x / 50, centro + f(x / 50)) for x in range(0, 201)])
    g.linea([(0, -2.4), (4, -2.4)], colore="#aaa", spessore=1)
    for k in range(0, 5):
        su = 1 if k % 2 == 0 else -1
        g.linea([(k, -2.4), (k, -2.4 + su * 0.9), (k + 0.05, -2.4)])
    for y, nome_onda in ((2.3, "triangolare"), (-0.1, "quadra"), (-2.5, "impulsi")):
        g.scritta(-1.45, y, nome_onda, grande=12)
    for y0, y1 in ((1.55, 0.75), (-0.7, -1.35)):
        g.linea([(1.5, y0), (1.5, y1)], colore=BLU, spessore=2.5, freccia=True)
        g.scritta(1.58, (y0 + y1) / 2 - 0.1, "derivata", colore=BLU, grande=11)
        g.linea([(2.9, y1), (2.9, y0)], colore=ROSSO, spessore=2.5, freccia=True)
        g.scritta(2.98, (y0 + y1) / 2 - 0.1, "integrale", colore=ROSSO, grande=11)
    return "segnali_prova", g.svg()


def caratteristica(nome_file, salita, discesa, livelli=(1, -1), etichette=None, vmax=3.0, invertente=True,
                   scritte_soglie=("V<tspan font-size='9' dy='4'>T</tspan><tspan font-size='10' dy='-10'>+</tspan>",
                                   "V<tspan font-size='9' dy='4'>T</tspan><tspan font-size='10' dy='-10'>−</tspan>")):
    """Ciclo di isteresi: invertente = uscita alta a sinistra; salita/discesa = soglie VT+ e VT-."""
    alto, basso = livelli
    g = Grafico(300, 220, -vmax, vmax, -1.35, 1.75)
    g.assi(sub("v", "i"), sub("v", "o"))
    if invertente:
        g.linea([(-vmax, alto), (salita, alto), (salita, basso), (vmax, basso)], colore=BLU, spessore=2.5)
        g.linea([(vmax, basso), (discesa, basso), (discesa, alto), (-vmax, alto)], colore=BLU, spessore=2.5)
        g.linea([(salita, 0.4), (salita, -0.2)], colore=BLU, spessore=0.1, freccia=True)
        g.linea([(discesa, -0.4), (discesa, 0.2)], colore=BLU, spessore=0.1, freccia=True)
    else:
        g.linea([(-vmax, basso), (salita, basso), (salita, alto), (vmax, alto)], colore=BLU, spessore=2.5)
        g.linea([(vmax, alto), (discesa, alto), (discesa, basso), (-vmax, basso)], colore=BLU, spessore=2.5)
        g.linea([(salita, -0.4), (salita, 0.2)], colore=BLU, spessore=0.1, freccia=True)
        g.linea([(discesa, 0.4), (discesa, -0.2)], colore=BLU, spessore=0.1, freccia=True)
    d = vmax * 0.06
    g.scritta(salita + d, -0.2, scritte_soglie[0], ancora="start", grande=12)
    g.scritta(discesa - d, 0.1, scritte_soglie[1], ancora="end", grande=12)
    a = (etichette or ("+V<tspan font-size='9' dy='3'>sat</tspan>", "−V<tspan font-size='9' dy='3'>sat</tspan>"))
    g.scritta(0.1, alto + 0.08, a[0], grande=12)
    g.scritta(0.1, basso - 0.18, a[1], grande=12)
    # freccia dell'isteresi
    y_h = 1.3
    g.linea([(discesa, y_h), (salita, y_h)], colore="#555", spessore=1.2)
    for xx in (discesa, salita):
        g.linea([(xx, y_h - 0.08), (xx, y_h + 0.08)], colore="#555", spessore=1.2)
    g.scritta(max(salita, discesa) + 0.12, y_h - 0.05, sub("V", "H"), grande=12)
    return nome_file, g.svg()


def comparatore_caratteristica():
    g = Grafico(260, 170, -3, 3, -1.35, 1.35)
    g.assi(sub("v", "d") + " = v₊ − v₋", sub("v", "o"))
    g.linea([(-3, -1), (0, -1), (0, 1), (3, 1)], colore=BLU, spessore=2.5)
    g.scritta(1.6, 1.12, "+V<tspan font-size='9' dy='3'>sat</tspan>", grande=12)
    g.scritta(-2.9, -0.82, "−V<tspan font-size='9' dy='3'>sat</tspan>", grande=12)
    return "comparatore_car", g.svg()


def finestra():
    g = Grafico(280, 170, 0, 6, -0.6, 6.4)
    g.assi(sub("v", "i") + " (V)", sub("v", "o") + " (V)")
    g.linea([(0, 0.2), (2, 0.2), (2, 5), (4, 5), (4, 0.2), (6, 0.2)], colore=BLU, spessore=2.5)
    g.scritta(2, -0.55, sub("V", "TL"), ancora="middle", grande=12)
    g.scritta(4, -0.55, sub("V", "TH"), ancora="middle", grande=12)
    g.scritta(-0.1, 5 - 0.2, "5", ancora="end", grande=12)
    g.scritta(4.3, 0.55, sub("V", "CEsat") + " ≈ 0,2 V", grande=11)
    return "finestra", g.svg()


def disturbo():
    """Fig. 38B e 39B: stesso ingresso rumoroso; comparatore a una soglia contro trigger di Schmitt."""
    g = Grafico(330, 250, 0, 10, -3.2, 3.2)
    ingresso = [(t / 20, 1.4 + 0.9 * math.sin(t / 20 * 0.55 - 1.2) + 0.28 * math.sin(t / 20 * 9.1)
                 + 0.17 * math.sin(t / 20 * 15.3)) for t in range(0, 201)]
    g.linea([(x, y) for x, y in ingresso], colore="#000")
    soglia, alta, bassa = 1.6, 2.0, 1.2
    g.guida([(0, soglia), (10, soglia)])
    g.scritta(10, soglia + 0.08, sub("V", "REF"), ancora="end", grande=11)
    # comparatore a una soglia
    out1, out2, stato = [], [], False
    for x, y in ingresso:
        alto = y > soglia
        out1.append((x, -0.9 + (0.6 if alto else 0)))
        if not stato and y > alta:
            stato = True
        elif stato and y < bassa:
            stato = False
        out2.append((x, -2.6 + (0.6 if stato else 0)))
    def a_gradini(p):
        r = [p[0]]
        for (x0, y0), (x1, y1) in zip(p, p[1:]):
            if y1 != y0:
                r.append((x1, y0))
            r.append((x1, y1))
        return r
    g.linea(a_gradini(out1), colore=ROSSO, spessore=2)
    g.linea(a_gradini(out2), colore=BLU, spessore=2.5)
    g.guida([(0, alta), (10, alta)])
    g.guida([(0, bassa), (10, bassa)])
    g.scritta(0.1, 3.0, "ingresso con disturbo", grande=11)
    g.scritta(0.1, -0.15, "comparatore a una soglia: commutazioni multiple", colore=ROSSO, grande=11)
    g.scritta(0.1, -1.85, "trigger di Schmitt (soglie tratteggiate): una sola", colore=BLU, grande=11)
    return "disturbo", g.svg()


def onde_limitatore(due_soglie):
    """Fig. 46B e 47B: ingresso sinusoidale e uscita invertita (R2 = R1) tagliata a VZ + VF."""
    g = Grafico(300, 150, 0, 2 * math.pi * 1.5, -1.45, 1.45, margine=(14, 14, 14, 20))
    g.assi("t", "v")
    passi = range(0, 301)
    xs = [k / 300 * 3 * math.pi for k in passi]
    taglio_su, taglio_giu = 0.6, (-0.6 if due_soglie else -10)
    g.linea([(x, math.sin(x)) for x in xs], colore="#000", spessore=1.3)
    g.linea([(x, min(taglio_su, max(taglio_giu, -math.sin(x)))) for x in xs], colore=BLU, spessore=2.5)
    g.scritta(0.3, 1.12, sub("v", "i"), grande=12)
    if due_soglie:
        g.scritta(4.7, 0.75, sub("V", "Z1") + "+" + sub("V", "F"), ancora="middle", colore=BLU, grande=11)
        g.scritta(9.4, -0.95, "−(" + sub("V", "Z2") + "+" + sub("V", "F") + ")", ancora="end", colore=BLU, grande=11)
    else:
        g.scritta(4.7, 0.75, sub("V", "Z") + "+" + sub("V", "F"), ancora="middle", colore=BLU, grande=11)
    g.scritta(2.2, -1.25, sub("v", "o"), colore=BLU, grande=12)
    return ("onde_limitatore_2" if due_soglie else "onde_limitatore_1"), g.svg()


def grafici():
    yield onde_limitatore(False)
    yield onde_limitatore(True)
    for nome_file, testo, _ in (bode("bode_integratore", "integratore"), bode("bode_derivatore", "derivatore")):
        yield nome_file, testo
    yield onde_esempio11()
    yield onde_esempio12()
    yield segnali_prova()
    yield comparatore_caratteristica()
    yield finestra()
    yield disturbo()
    yield caratteristica("car_inv", 1.2, -1.2)
    yield caratteristica("car_noninv", 1.2, -1.2, invertente=False)
    # esempio 15: soglie 1,45 e 3,15 V, VTM 2,3 V, +-12 V
    yield caratteristica("car_es15", 3.15, 1.45, vmax=5.5, etichette=("+12 V", "−12 V"),
                         scritte_soglie=("3,15", "1,45"))
    # esempio 16: non invertente, soglie 3 +- 0,15 V; disegnato con l'isteresi ingrandita per leggerla
    yield caratteristica("car_es16", 3.6, 2.4, vmax=5.5, etichette=("+15 V", "−15 V"), invertente=False,
                         scritte_soglie=("3,15", "2,85"))


if __name__ == "__main__":
    CARTELLA.mkdir(exist_ok=True)
    for file, testo in list(circuiti()) + list(grafici()):
        (CARTELLA / f"{file}.svg").write_text(testo)
        print(file)
