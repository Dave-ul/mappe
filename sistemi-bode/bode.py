"""Calcolo dei diagrammi di Bode (asintotici con le regole del libro e reali) e disegno in SVG.
Una f.d.t. si descrive in forma di Bode: G(jw) = K (jw)^n0 prod(1 + jw/z) / prod(1 + jw/p) [/ (1 + 2 xi jw/wn - w^2/wn^2)].
Usato da disegna.py e da verifica.py."""
import cmath
import math
from dataclasses import dataclass, field

BLU = "#1f5fa8"
ROSSO = "#b03030"
GRIGIO = "#999"


@dataclass
class Fdt:
    K: float
    zeri: list = field(default_factory=list)      # pulsazioni degli zeri (rad/s), ripetute se multipli
    poli: list = field(default_factory=list)
    n0: int = 0                                     # +g = zeri nulli (jw)^g, -g = poli nulli
    secondo: tuple = None                           # (wn, xi) di un polo doppio complesso

    def reale(self, w):
        g = self.K * (1j * w) ** self.n0
        for z in self.zeri:
            g *= 1 + 1j * w / z
        for p in self.poli:
            g /= 1 + 1j * w / p
        if self.secondo:
            wn, xi = self.secondo
            g /= 1 + 2j * xi * w / wn - (w / wn) ** 2
        return g

    def db(self, w):
        return 20 * math.log10(abs(self.reale(w)))

    def fase(self, w):
        """Fase reale in gradi, resa continua sommando i contributi (niente salti di 360)."""
        f = (180 if self.K < 0 else 0) + 90 * self.n0
        f += sum(math.degrees(math.atan(w / z)) for z in self.zeri)
        f -= sum(math.degrees(math.atan(w / p)) for p in self.poli)
        if self.secondo:
            wn, xi = self.secondo
            f -= math.degrees(cmath.phase(1 + 2j * xi * w / wn - (w / wn) ** 2)) % 360
        return f

    def db_asintotico(self, w):
        v = 20 * math.log10(abs(self.K)) + 20 * self.n0 * math.log10(w)
        v += sum(max(0.0, 20 * math.log10(w / z)) for z in self.zeri)
        v -= sum(max(0.0, 20 * math.log10(w / p)) for p in self.poli)
        if self.secondo:
            v -= max(0.0, 40 * math.log10(w / self.secondo[0]))
        return v

    def fase_asintotica(self, w):
        """Regola del libro: 0 fino a una decade prima, 45 gradi/dec, 90 una decade dopo."""
        def contributo(r, gradi=90):
            x = math.log10(w / r)
            return 0 if x <= -1 else gradi if x >= 1 else gradi * (x + 1) / 2
        f = (180 if self.K < 0 else 0) + 90 * self.n0
        f += sum(contributo(z) for z in self.zeri) - sum(contributo(p) for p in self.poli)
        if self.secondo:
            f -= contributo(self.secondo[0], 180)
        return f

    def fase_super(self, w):
        """Diagramma super-approssimato: salto di +-90 gradi esattamente alla pulsazione d'angolo."""
        f = (180 if self.K < 0 else 0) + 90 * self.n0
        f += 90 * sum(w >= z for z in self.zeri) - 90 * sum(w >= p for p in self.poli)
        if self.secondo:
            f -= 180 * (w >= self.secondo[0])
        return f

    def angoli(self):
        r = sorted(set(self.zeri) | set(self.poli) | ({self.secondo[0]} if self.secondo else set()))
        return r


def _x(w, d0, d1, x0, x1):
    return x0 + (math.log10(w) - d0) / (d1 - d0) * (x1 - x0)


def _y(v, vmin, vmax, y0, y1):
    return y1 - (v - vmin) / (vmax - vmin) * (y1 - y0)


def grafico(fdt, tipo, d0, d1, vmin, vmax, passo, titolo="", reale=True, larghezza=330, altezza=190,
            extra=None, unita=None, funzione=None):
    """SVG del modulo (tipo 'db') o della fase (tipo 'fase') tra le decadi 10^d0 e 10^d1."""
    X0, X1, Y0, Y1 = 46, larghezza - 12, 16, altezza - 26
    pezzi = []
    # griglia logaritmica
    for d in range(d0, d1):
        for k in range(1, 10):
            w = k * 10 ** d
            x = _x(w, d0, d1, X0, X1)
            col, sp = ("#bbb", 1) if k == 1 else ("#e2e2e2", 0.7)
            pezzi.append(f'<path d="M{x:.1f} {Y0} V{Y1}" stroke="{col}" stroke-width="{sp}"/>')
    pezzi.append(f'<path d="M{X1:.1f} {Y0} V{Y1}" stroke="#bbb" stroke-width="1"/>')
    v = vmin
    while v <= vmax + 1e-9:
        y = _y(v, vmin, vmax, Y0, Y1)
        col = "#555" if abs(v) < 1e-9 else "#d5d5d5"
        pezzi.append(f'<path d="M{X0} {y:.1f} H{X1}" stroke="{col}" stroke-width="{1.2 if abs(v) < 1e-9 else 0.7}"/>')
        etichetta = f"{v:g}".replace("-", "−") + ("°" if tipo == "fase" else "")
        pezzi.append(f'<text x="{X0 - 4}" y="{y + 4:.1f}" font-size="10" text-anchor="end">{etichetta}</text>')
        v += passo
    for d in range(d0, d1 + 1):
        x = _x(10 ** d, d0, d1, X0, X1)
        pezzi.append(f'<text x="{x:.1f}" y="{Y1 + 13}" font-size="10" text-anchor="middle">10'
                     f'<tspan font-size="7" dy="-4">{str(d).replace("-", "−")}</tspan></text>')
    pezzi.append(f'<text x="{X1}" y="{altezza - 2}" font-size="10" text-anchor="end" font-style="italic">ω (rad/s)</text>')
    nome_y = unita or ("|G| (dB)" if tipo == "db" else "∠G")
    pezzi.append(f'<text x="{X0 + 3}" y="{Y0 - 4}" font-size="10" font-style="italic">{nome_y}</text>')
    f_as = funzione or (fdt.db_asintotico if tipo == "db" else fdt.fase_asintotica)
    f_re = fdt.db if tipo == "db" else fdt.fase

    def traccia(f, colore, spessore, trat=""):
        punti = []
        n = 400
        for i in range(n + 1):
            w = 10 ** (d0 + (d1 - d0) * i / n)
            val = min(max(f(w), vmin - (vmax - vmin)), vmax + (vmax - vmin))
            punti.append((_x(w, d0, d1, X0, X1), _y(val, vmin, vmax, Y0, Y1)))
        d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in punti)
        t = f' stroke-dasharray="{trat}"' if trat else ""
        pezzi.append(f'<path d="{d}" stroke="{colore}" stroke-width="{spessore}" fill="none"{t}/>')
    clip = f'<clipPath id="c{id(fdt)}{tipo}"><rect x="{X0}" y="{Y0 - 2}" width="{X1 - X0}" height="{Y1 - Y0 + 4}"/></clipPath>'
    inizio = len(pezzi)
    for extra_f, colore in (extra or []):
        traccia(extra_f, colore, 1.2)
    if reale:
        traccia(f_re, ROSSO, 1.3, "4 3")
    traccia(f_as, BLU, 2.4)
    corpo = pezzi[inizio:]
    del pezzi[inizio:]
    pezzi.append(f'<g clip-path="url(#c{id(fdt)}{tipo})">' + "".join(corpo) + "</g>")
    # zeri (cerchietti) e poli (crocette) sull'asse 0
    y0 = _y(0, vmin, vmax, Y0, Y1) if vmin <= 0 <= vmax else Y1
    for z in sorted(set(fdt.zeri)):
        x = _x(z, d0, d1, X0, X1)
        pezzi.append(f'<circle cx="{x:.1f}" cy="{y0:.1f}" r="4" fill="white" stroke="{ROSSO}" stroke-width="1.5"/>')
    for p in sorted(set(fdt.poli) | ({fdt.secondo[0]} if fdt.secondo else set())):
        x = _x(p, d0, d1, X0, X1)
        pezzi.append(f'<path d="M{x - 4:.1f} {y0 - 4:.1f} l8 8 m0 -8 l-8 8" stroke="{ROSSO}" stroke-width="1.6"/>')
    if titolo:
        pezzi.append(f'<text x="{(X0 + X1) / 2}" y="{altezza - 2}" font-size="10" text-anchor="middle">{titolo}</text>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {larghezza} {altezza}" font-family="serif">'
            f"<defs>{clip}</defs>" + "".join(pezzi) + "</svg>\n")
