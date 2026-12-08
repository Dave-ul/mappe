"""Verifica con sympy e numeri le formule e gli esempi della spiegazione sui diagrammi di Bode (libro moduli I e L,
dispensa Borghi, quaderno 29/9, 1/10, 29/10). Le f.d.t. del quaderno, scritte con fattori (a + s), si confrontano
con la forma di Bode usata nei grafici (disegna.py).
Uso: venv/bin/python -I sistemi-bode/verifica.py (dalla radice del repo)"""
import math
import pathlib
import sys

import sympy as sp

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import disegna as D  # noqa: E402
from bode import Fdt  # noqa: E402

controlli = []
s = sp.symbols("s")
t = sp.symbols("t", real=True)
w, R, C, T, A, fi = sp.symbols("omega R C T A phi", positive=True)
j = sp.I


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def vicino(a, b, tol=0.01):
    return abs(float(a) - float(b)) <= tol


def db(x):
    return 20 * math.log10(abs(x))


def gradi(x):
    return math.degrees(x)


# ---------------- I1 sinusoide ----------------
ok("I1 es.1 T1 = 1 s -> f1 = 1 Hz", 1 / 1 == 1)
ok("I1 es.1 T2 = 0,5 s -> f2 = 2 Hz", 1 / 0.5 == 2)
f = sp.symbols("f", positive=True)
ok("I1 periodo di A sen(2πft + φ) = 1/f",
   sp.simplify(A * sp.sin(2 * sp.pi * f * (t + 1 / f) + fi) - A * sp.sin(2 * sp.pi * f * t + fi)) == 0)
ok("I1 ω = 2πf <-> f = ω/2π", sp.solve(sp.Eq(w, 2 * sp.pi * f), f)[0] == w / (2 * sp.pi))

# ---------------- I2 vettori ----------------
mod, ph = sp.symbols("M varphi", positive=True)
V = mod * (sp.cos(ph) + j * sp.sin(ph))
ok("I2 Re = |V| cos φ, Im = |V| sen φ", sp.re(sp.expand(V)) == mod * sp.cos(ph))
ok("I2 |V| = √(Re² + Im²)", sp.simplify(sp.sqrt((mod * sp.cos(ph)) ** 2 + (mod * sp.sin(ph)) ** 2) - mod) == 0)
v1, v2 = 10 * sp.exp(j * sp.pi / 4), 10 * sp.exp(j * sp.pi / 6)
somma = complex(sp.N(v1 + v2))
ok("I2 es.2 Re1 = Im1 = 7,07", vicino(sp.N(sp.re(v1)), 7.07) and vicino(sp.N(sp.im(v1)), 7.07))
ok("I2 es.2 Re2 = 8,66, Im2 = 5", vicino(sp.N(sp.re(v2)), 8.66) and vicino(sp.N(sp.im(v2)), 5))
ok("I2 es.2 Re = 15,73, Im = 12,07", vicino(somma.real, 15.73) and vicino(somma.imag, 12.07))
ok("I2 es.2 quadrati 247,43 + 145,68", vicino(15.73 ** 2, 247.43) and vicino(12.07 ** 2, 145.68, 0.02))
ok("I2 es.2 |V| = 19,83", vicino(abs(somma), 19.83))
ok("I2 es.2 arctg(12,07/15,73) = arctg 0,767 = 0,654 rad",
   vicino(12.07 / 15.73, 0.767, 0.001) and vicino(math.atan(0.767), 0.654, 0.001))
ok("I2 es.2 v = 19,83 sen(2t + 0,654) è la somma nel tempo",
   all(vicino(10 * math.sin(2 * x + math.pi / 4) + 10 * math.sin(2 * x + math.pi / 6),
              19.83 * math.sin(2 * x + 0.654), 0.02) for x in (0, 0.3, 1, 2.5)))
m1, m2, p1, p2 = sp.symbols("M_1 M_2 varphi_1 varphi_2", positive=True)
ok("I2 prodotto: moduli moltiplicati, fasi sommate",
   sp.simplify(m1 * sp.exp(j * p1) * m2 * sp.exp(j * p2) - m1 * m2 * sp.exp(j * (p1 + p2))) == 0)
ok("I2 rapporto: moduli divisi, fasi sottratte",
   sp.simplify(m1 * sp.exp(j * p1) / (m2 * sp.exp(j * p2)) - m1 / m2 * sp.exp(j * (p1 - p2))) == 0)
ok("I2 es.3 formula di addizione (dimostrazione del prodotto)",
   sp.simplify(sp.expand_complex((sp.cos(p1) + j * sp.sin(p1)) * (sp.cos(p2) + j * sp.sin(p2)))
               - sp.expand_trig(sp.cos(p1 + p2) + j * sp.sin(p1 + p2))) == 0)

# ---------------- Borghi: frequenza complessa ----------------
a = sp.symbols("a", real=True)
ok("Borghi e^(jφ) ha modulo 1", sp.simplify(sp.Abs(sp.exp(j * ph))) == 1)
ok("Borghi e^(st) = e^(at) e^(jωt)", sp.simplify(sp.exp((a + j * w) * t) - sp.exp(a * t) * sp.exp(j * w * t)) == 0)
ok("Borghi parte immaginaria di C e^(jωt) = C sen ωt", sp.simplify(sp.im(mod * sp.exp(j * w * t)) - mod * sp.sin(w * t)) == 0)
ok("Borghi ω' = −ω dà la sinusoide in opposizione di fase",
   sp.simplify(sp.im(sp.exp(-j * w * t)) + sp.sin(w * t)) == 0)
ok("Borghi ωT = 2π -> ω = 2π/T = 2πf", sp.solve(sp.Eq(w * T, 2 * sp.pi), w)[0] == 2 * sp.pi / T)

# ---------------- I3 f.d.t. del circuito RC ----------------
G_rc = (1 / (j * w * C)) / (R + 1 / (j * w * C))
ok("I3 partitore RC: G = 1/(1 + jωRC)", sp.simplify(G_rc - 1 / (1 + j * w * R * C)) == 0)
g = 1 / (1 + 1j * 2 * 0.5e-3 * 1e3)
ok("I3 es.1 ωRC = 2·0,5 mF·1 kΩ = 1, G(j2) = 1/(1 + j1)", vicino(2 * 0.5e-3 * 1e3, 1))
ok("I3 es.1 |G| = 0,707, ∠G = −45°", vicino(abs(g), 0.707, 0.001) and vicino(gradi(math.atan2(g.imag, g.real)), -45))
ok("I3 es.1 VU = 7,07 V a −45° -> vU = 7,07 sen(2t − π/4)", vicino(10 * abs(g), 7.07))

# ---------------- L1 modulo ----------------
ok("L1 20 log 10 = 20 dB", db(10) == 20)
ok("L1 K = 100 -> 40 dB", db(100) == 40)
ok("L1 log del prodotto = somma dei log", vicino(db(3 * 7), db(3) + db(7), 1e-9))
ok("L1 log(1/m) = −log m", vicino(db(1 / 7), -db(7), 1e-9))
ok("L1 jω: 0 dB a ω=1, 20 a 10, 40 a 100, −20 a 0,1, −40 a 0,01",
   [round(db(x)) for x in (1, 10, 100, 0.1, 0.01)] == [0, 20, 40, -20, -40])
T1 = 0.1
z1 = Fdt(1, zeri=[1 / T1])
ok("L1 1+jωT con T=0,1: a 1/T 20log√2 = 3 dB", vicino(z1.db(10), 3.01))
ok("L1 1+jωT: a 10/T ≈ 20, a 100/T ≈ 40", vicino(z1.db(100), 20, 0.05) and vicino(z1.db(1000), 40, 0.01))
ok("L1 1+jωT: a 0,1/T e 0,01/T ≈ 0", vicino(z1.db(1), 0, 0.05) and vicino(z1.db(0.1), 0, 0.01))
ok("L1 errore massimo dell'asintotico alla pulsazione d'angolo",
   max(abs(z1.db(10 ** (k / 50)) - z1.db_asintotico(10 ** (k / 50))) for k in range(-100, 200)) == abs(z1.db(10) - 0))

# esempi del libro: la forma (1 + jωT) del libro coincide con Fdt e i punti dei grafici sono quelli detti
jw = j * w


def uguali(espr, fdt, punti=(0.013, 0.37, 2.9, 41, 777)):
    return all(abs(complex(sp.N(espr.subs(w, x))) - fdt.reale(x)) < 1e-9 * max(1, abs(fdt.reale(x))) for x in punti)


ok("L1 es.1 G = 100(1+jω10⁻¹)/(1+jω): z = 10, p = 1",
   uguali(100 * (1 + jw / 10) / (1 + jw), D.LIBRO_ES1))
e1 = D.LIBRO_ES1.db_asintotico
ok("L1 es.1 40 dB, −20 dB/dec da 1, 20 dB da 10", vicino(e1(0.1), 40) and vicino(e1(10), 20) and vicino(e1(1000), 20)
   and vicino(e1(3) - e1(1), -20 * math.log10(3)))
ok("L1 es.2 G = 10(1+jω)/((1+jω10⁻¹)²(1+jω10⁻²))",
   uguali(10 * (1 + jw) / ((1 + jw / 10) ** 2 * (1 + jw / 100)), D.LIBRO_ES2))
e2 = D.LIBRO_ES2.db_asintotico
ok("L1 es.2 20 dB, +20 fino a 40 dB a 10, −20 fino a 20 dB a 100, poi −40",
   vicino(e2(0.1), 20) and vicino(e2(10), 40) and vicino(e2(100), 20) and vicino(e2(1000), -20))
ok("L1 es.3 G = 10(1+jω)(1+jω10⁻¹)/(jω(1+jω10))",
   uguali(10 * (1 + jw) * (1 + jw / 10) / (jw * (1 + 10 * jw)), D.LIBRO_ES3_DB))
e3 = D.LIBRO_ES3_DB.db_asintotico
ok("L1 es.3 60 dB a 0,01, 40 a 0,1, 0 a 1, −20 a 10 e poi orizzontale",
   [round(e3(x)) for x in (0.01, 0.1, 1, 10, 100)] == [60, 40, 0, -20, -20])
ok("L1 es.3 la retta −20 dB/dec passa per 20 dB a ω = 1", vicino(db(10), 20))
ok("L1 es.4 G = 5jω(1+25jω)(1+0,5jω)/(1+100jω)",
   uguali(5 * jw * (1 + 25 * jw) * (1 + sp.Rational(1, 2) * jw) / (1 + 100 * jw), D.LIBRO_ES4_DB))
e4 = D.LIBRO_ES4_DB.db_asintotico
ok("L1 es.4 K = 5 -> 14 dB; z1 = 0,04, z2 = 2, p = 0,01", vicino(db(5), 13.98) and 1 / 25 == 0.04 and 1 / 0.5 == 2)
ok("L1 es.4 −26 dB tra 0,01 e 0,04, poi +20 fino a 8 dB a 2, poi +40",
   vicino(e4(0.01), 13.98 - 40) and vicino(e4(0.04), 13.98 - 40) and vicino(e4(2), 7.96, 0.02)
   and vicino(e4(20) - e4(2), 40))

# ---------------- L2 fase ----------------
ok("L2 ∠(1+jωT): 45° a 1/T", vicino(z1.fase(10), 45))
ok("L2 ∠(1+jωT): 84,3° a 10/T e 5,7° a 0,1/T (il libro scrive ≈ 90° e ≈ 0°)",
   vicino(z1.fase(100), 84.29) and vicino(z1.fase(1), 5.71))
ok("L2 ∠(1+jωT): ≈ 90° a 100/T", vicino(z1.fase(1000), 89.43))
ok("L2 asintotico 0, poi 45°/dec, poi 90°", z1.fase_asintotica(1) == 0 and z1.fase_asintotica(10) == 45
   and z1.fase_asintotica(100) == 90)
f1 = D.LIBRO_ES1.fase_asintotica
ok("L2 es.1-2: 0, −45° a 1, orizzontale fino a 10, 0 a 100",
   [round(f1(x)) for x in (0.1, 1, 10, 100)] == [0, -45, -45, 0])
f3 = D.LIBRO_ES3_FASE.fase_asintotica
ok("L2 es.3 G = jω/((1+jω10⁻¹)(1+jω10⁻²))", uguali(jw / ((1 + jw / 10) * (1 + jw / 100)), D.LIBRO_ES3_FASE))
ok("L2 es.3 +90 fino a 1, 45 a 10, −45 a 100, −90 da 1000",
   [round(f3(x)) for x in (0.1, 1, 10, 100, 1000, 10000)] == [90, 90, 45, -45, -90, -90])
ok("L2 es.4 τ1 = 100 -> p = 0,01; τ2 = 3,33 -> p = 0,3", vicino(1 / 3.33, 0.3))
f4 = D.LIBRO_ES4_FASE.fase_asintotica
ok("L2 es.4 0 fino a 0,001, −45°/dec, −90°/dec da 0,03, −45°/dec da 0,1, −180 da 3",
   f4(0.001) == 0 and vicino(f4(0.01) - f4(0.001), -45) and vicino(f4(0.1) - f4(0.03), -90 * math.log10(0.1 / 0.03))
   and vicino(f4(1) - f4(0.1), -45) and vicino(f4(3), -180) and vicino(f4(30), -180))
ok("L2 zero nullo +90°, polo nullo −90°", Fdt(1, n0=1).fase(5) == 90 and Fdt(1, n0=-1).fase(5) == -90)
ok("L2 es.5 T = 0,001 -> z = 1000; τ = 0,1 -> p = 10", 1 / 0.001 == 1000 and 1 / 0.1 == 10)
f5 = D.LIBRO_ES5
ok("L2 es.5 modulo 0 dB, −20 da 10, −40 dB da 1000", vicino(f5.db_asintotico(1), 0)
   and vicino(f5.db_asintotico(1000), -40) and vicino(f5.db_asintotico(1e5), -40))
ok("L2 es.5 fase a V: −90 a 100, 0 da 10000", vicino(f5.fase_asintotica(100), -90)
   and vicino(f5.fase_asintotica(1e4), 0) and vicino(f5.fase_asintotica(1), 0))
ok("L2 es.6 super-approssimato: −90 tra 10 e 1000", f5.fase_super(50) == -90 and f5.fase_super(5) == 0
   and f5.fase_super(5000) == 0)

# secondo ordine
xi = sp.symbols("xi", positive=True)
g2 = 1 / (1 + 2 * xi * j * w - w ** 2)
ok("L2 secondo ordine: a ωn = 1 |G| = 1/(2ξ)", sp.simplify(sp.Abs(g2.subs(w, 1)) - 1 / (2 * xi)) == 0)
ok("L2 secondo ordine: fase −90° a ωn", Fdt(1, secondo=(1, 0.3)).fase(1) == -90)
ok("L2 secondo ordine: picchi più alti al calare di ξ",
   max(Fdt(1, secondo=(1, 0.05)).db(10 ** (k / 400)) for k in range(-400, 400))
   > max(Fdt(1, secondo=(1, 0.3)).db(10 ** (k / 400)) for k in range(-400, 400)) > 0)
ok("L2 secondo ordine con ξ = 1: nessun picco", max(Fdt(1, secondo=(1, 1)).db(10 ** (k / 100)) for k in range(-200, 200)) <= 0)
ok("L2 secondo ordine: fase da 0 a −180, a −180 una decade dopo ωn (approssimato)",
   Fdt(1, secondo=(1, 1)).fase_asintotica(0.1) == 0 and Fdt(1, secondo=(1, 1)).fase_asintotica(10) == -180
   and vicino(Fdt(1, secondo=(1, 1)).fase(1000), -180, 0.2))

# ---------------- quaderno ----------------
G_qrc = 1 / (1 + j * w * R * C)
ok("29/9 |G| = 1/√(1 + ω²R²C²)", sp.simplify(sp.Abs(G_qrc) - 1 / sp.sqrt(1 + w ** 2 * R ** 2 * C ** 2)) == 0)
ok("29/9 dB = −10 log(1 + ω²R²C²)",
   vicino(db(1 / abs(1 + 3j)), -10 * math.log10(1 + 9), 1e-9))
ok("29/9 G = 100(10+s)/((1+s)(100+s)) -> K = 10 (20 dB), z = 10, p = 1 e 100",
   uguali((100 * (10 + s) / ((1 + s) * (100 + s))).subs(s, jw), D.Q_29_9))
q = D.Q_29_9.db_asintotico
ok("29/9 20 dB, −20 da 1, 0 dB da 10, −20 da 100",
   [round(q(x)) for x in (0.1, 1, 10, 100, 1000)] == [20, 20, 0, 0, -20])
ok("1/10 a) 100/(10+s)²: K = 1, polo doppio 10", uguali((100 / (10 + s) ** 2).subs(s, jw), D.Q_1_10["a"]))
ok("1/10 a) 0 dB poi −40 dB/dec", vicino(D.Q_1_10["a"].db_asintotico(100), -40))
ok("1/10 b) 100(10+s)/(s(100+s)): K = 10, z = 10, p = 0 e 100",
   uguali((100 * (10 + s) / (s * (100 + s))).subs(s, jw), D.Q_1_10["b"]))
qb = D.Q_1_10["b"].db_asintotico
ok("1/10 b) 20 dB a 1, 0 dB tra 10 e 100, poi −20", [round(qb(x)) for x in (1, 10, 100, 1000)] == [20, 0, 0, -20])
ok("1/10 c) 1000 s(10+s)/((1+s)(100+s)): K = 100 (40 dB)",
   uguali((1000 * s * (10 + s) / ((1 + s) * (100 + s))).subs(s, jw), D.Q_1_10["c1"]))
qc = D.Q_1_10["c1"].db_asintotico
ok("1/10 c) con s: 40 dB a 1, piatto fino a 10, 60 dB a 100, poi piatto",
   [round(qc(x)) for x in (1, 10, 100, 1000)] == [40, 40, 60, 60])
ok("1/10 c) con s²: pendenze +40, +20, +40, +20",
   uguali((1000 * s ** 2 * (10 + s) / ((1 + s) * (100 + s))).subs(s, jw), D.Q_1_10["c2"])
   and [round(D.Q_1_10["c2"].db_asintotico(x)) for x in (0.1, 1, 10, 100, 1000)] == [0, 40, 60, 100, 120])
ok("1/10 d) 100(1+s)/(s²+6s+25): ωn = 5, ξ = 0,6, K = 4 (12 dB)",
   uguali((100 * (1 + s) / (s ** 2 + 6 * s + 25)).subs(s, jw), D.Q_1_10["d"]) and vicino(db(4), 12.04))
qd = D.Q_1_10["d"].db_asintotico
ok("1/10 d) 12 dB, +20 da 1 fino a 26 dB a 5, poi −20", vicino(qd(5), 12.04 + 20 * math.log10(5))
   and vicino(qd(50) - qd(5), -20))
ok("1/10 e) 10(10+s)/(s²(1+s)(100+s)): K = 1, z = 10, p = 0 doppio, 1, 100",
   uguali((10 * (10 + s) / (s ** 2 * (1 + s) * (100 + s))).subs(s, jw), D.Q_1_10["e"]))
qe = D.Q_1_10["e"].db_asintotico
ok("1/10 e) pendenze −40, −60, −40, −60",
   [round((qe(b) - qe(a_)) / math.log10(b / a_)) for a_, b in ((0.1, 0.5), (2, 5), (20, 50), (200, 500))]
   == [-40, -60, -40, -60])
ok("29/10 ∠G = −arctg(ωRC): −45° a 1/RC, → −90° e → 0°",
   vicino(D.Q_29_10_RC.fase(1), -45) and vicino(D.Q_29_10_RC.fase(1e4), -90, 0.01)
   and vicino(D.Q_29_10_RC.fase(1e-4), 0, 0.01))
ok("29/10 A) 100(s+1)/(s(s+10)): K = 10, z = 1, p = 0 e 10",
   uguali((100 * (s + 1) / (s * (s + 10))).subs(s, jw), D.Q_29_10_A))
qa = D.Q_29_10_A
ok("29/10 A) modulo 20 dB a 1, piatto fino a 10, poi −20", [round(qa.db_asintotico(x)) for x in (0.1, 1, 10, 100)]
   == [40, 20, 20, 0])
ok("29/10 A) fase −90, +45°/dec da 0,1, −45 tra 1 e 10, torna a −90 a 100",
   [round(qa.fase_asintotica(x)) for x in (0.01, 0.1, 1, 10, 100)] == [-90, -90, -45, -45, -90])
ok("29/10 B) s(100+s)/((1+s)(1000+s)): K = 0,1 (−20 dB), z = 0 e 100, p = 1 e 1000",
   uguali((s * (100 + s) / ((1 + s) * (1000 + s))).subs(s, jw), D.Q_29_10_B))
qb2 = D.Q_29_10_B
ok("29/10 B) modulo −20 dB a 1, piatto fino a 100, 0 dB da 1000",
   [round(qb2.db_asintotico(x)) for x in (0.1, 1, 100, 1000, 1e4)] == [-40, -20, -20, 0, 0])
ok("29/10 B) fase +90, 0 a 10, +45 tra 100 e 1000, 0 da 10000",
   [round(qb2.fase_asintotica(x)) for x in (0.1, 10, 100, 1000, 1e4)] == [90, 0, 45, 45, 0])

falliti = [n for n, c in controlli if not c]
for n in falliti:
    print("FALLITO:", n)
print(f"{len(controlli) - len(falliti)}/{len(controlli)}")
sys.exit(1 if falliti else 0)
