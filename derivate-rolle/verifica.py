# Controlla con sympy ogni risultato di spiegazione.js, esercizi.js e soluzioni.js (derivate, Rolle, Lagrange).
# Dalla radice del repo: venv/bin/python -I derivate-rolle/verifica.py
from sympy import (symbols, exp, log, sin, cos, sqrt, cbrt, E, Rational, diff, simplify, solve, Eq, Abs, S)

x = symbols("x", real=True)
ok = tot = 0


def controlla(nome, condizione):
    global ok, tot
    tot += 1
    ok += bool(condizione)
    if not condizione:
        print("SBAGLIATO:", nome)


DERIVATE = {  # f: derivata scritta nelle soluzioni
    "D1": (exp(x**2) / (3 * x), (2 * x**2 - 1) * exp(x**2) / (3 * x**2)),
    "D2": (cbrt(x**2 - 1) / x, -(x**2 - 3) / (3 * x**2 * cbrt((x**2 - 1) ** 2))),
    "D3": (sin(x) / log(3 / x**2), cos(x) / log(3 / x**2) + 2 * sin(x) / (x * log(3 / x**2) ** 2)),
    "D4": (2 * exp(1 / x), -2 * exp(1 / x) / x**2),
    "D5": (log(x**2) / (x**2 + 1), (2 * (x**2 + 1) / x - 2 * x * log(x**2)) / (x**2 + 1) ** 2),
    "D5b": (log(x**2) / (x**2 + 1), (2 * (x**2 + 1) - 2 * x**2 * log(x**2)) / (x * (x**2 + 1) ** 2)),
    "D6": (1 / cbrt((x**2 + 1) ** 4), -Rational(8, 3) * x / cbrt((x**2 + 1) ** 7)),
    "D7": (log(x + 3) ** 2, 2 * log(x + 3) / (x + 3)),
    "D8": ((1 - 4 * sin(x) ** 2) / cos(x), -sin(x) * (4 + 3 / cos(x) ** 2)),
    "D9": (log(1 - 2 / x), 2 / (x * (x - 2))),
    "D10": ((x - 3) * exp(x), (x - 2) * exp(x)),
    "D11": (log(1 / (x + 2)) ** 2, 2 * log(x + 2) / (x + 2)),
}
for nome, (f, d) in DERIVATE.items():
    for punto in (Rational(5, 2), Rational(7, 2), 4):  # punti dentro i domini di tutte
        controlla(f"{nome} in {punto}", abs(float((diff(f, x) - d).subs(x, punto))) < 1e-9)


def lagrange(f, a, b):
    return solve(Eq(diff(f, x), (f.subs(x, b) - f.subs(x, a)) / (b - a)), x)


# esempi del libro
controlla("libro Lagrange", lagrange(-x**2 + 6 * x - 3, 1, 4) == [Rational(5, 2)])
controlla("libro Rolle", sorted(solve(diff(x**4 - 2 * x**2, x), x)) == [-1, 0, 1])
t = symbols("t", positive=True)
controlla("auto B", [c for c in solve(Eq(diff(900 * t / (t + 10), t), 60), t)] == [5 * sqrt(6) - 10])
controlla("auto B 2,25", abs(float(5 * sqrt(6) - 10) - 2.247) < 1e-3)
controlla("auto B s(5)", (900 * t / (t + 10)).subs(t, 5) == 300)
controlla("R3 |x|", diff(Abs(x), x).subs(x, -S.Half) == -1 and diff(Abs(x), x).subs(x, S.Half) == 1)
# esercizi
controlla("R1", solve(diff(x**2 - 4 * x + 1, x), x) == [2])
controlla("R2", sorted(solve(diff(x**3 - 3 * x, x), x)) == [-1, 1] and (x**3 - 3 * x).subs(x, sqrt(3)) == 0)
controlla("L1", [c for c in lagrange(x**3, 0, 3) if c > 0] == [sqrt(3)])
controlla("L2", lagrange(log(x), 1, E) == [E - 1])
controlla("L3", lagrange(sqrt(x), 0, 4) == [1])
controlla("C1", simplify(sin(x) ** 2 - (-cos(x) ** 2)) == 1)
controlla("C2", simplify(diff(sin(x) ** 2, x) - diff(-cos(x) ** 2, x)) == 0)

# ---------- mappa, retro: tabelle delle derivate (dal 2026-12-12) ----------
# Fondamentali: y'(x) contro diff; composte: y'(f) * f' con f concreta in (0, 1), dove ln, arcsin, ecc. sono definiti.
from sympy import Function, acos, acot, asin, atan, cot, tan, root

xp = symbols("xp", positive=True)
al, aa, kk = symbols("alpha a k", positive=True)
n = 4
FONDAMENTALI = [
    ("k", lambda t: kk + 0 * t, lambda t: 0 * t),
    ("x", lambda t: t, lambda t: 1 + 0 * t),
    ("x^a", lambda t: t**al, lambda t: al * t**(al - 1)),
    ("sqrt", sqrt, lambda t: 1 / (2 * sqrt(t))),
    ("radice n", lambda t: root(t, n), lambda t: 1 / (n * root(t**(n - 1), n))),
    ("1/x", lambda t: 1 / t, lambda t: -1 / t**2),
    ("e^x", exp, exp),
    ("a^x", lambda t: aa**t, lambda t: aa**t * log(aa)),
    ("ln", log, lambda t: 1 / t),
    ("log_a e", lambda t: log(t) / log(aa), lambda t: 1 / t * (log(E) / log(aa))),
    ("log_a ln a", lambda t: log(t) / log(aa), lambda t: 1 / (t * log(aa))),
    ("sin", sin, cos),
    ("cos", cos, lambda t: -sin(t)),
    ("tan", tan, lambda t: 1 / cos(t)**2),
    ("tan 1+tan^2", tan, lambda t: 1 + tan(t)**2),
    ("cot", cot, lambda t: -1 / sin(t)**2),
    ("cot -(1+cot^2)", cot, lambda t: -(1 + cot(t)**2)),
    ("arcsin", asin, lambda t: 1 / sqrt(1 - t**2)),
    ("arccos", acos, lambda t: -1 / sqrt(1 - t**2)),
    ("arctan", atan, lambda t: 1 / (1 + t**2)),
    ("arccot", acot, lambda t: -1 / (1 + t**2)),
]
fc = xp**2 + Rational(1, 3)  # f concreta, tra 0 e 1 per xp in (0, 1/2)
VALORI = {al: Rational(3, 2), aa: 3, kk: 2}


def nullo(espr):
    return all(abs(complex(espr.subs(VALORI).subs(xp, v).evalf())) < 1e-10 for v in (Rational(1, 5), Rational(1, 3), Rational(2, 5)))


for nome, y, yp in FONDAMENTALI:
    controlla(f"mappa D {nome}", nullo(diff(y(xp), xp) - yp(xp)))
    controlla(f"mappa D {nome}(f)", nullo(diff(y(fc), xp) - yp(fc) * diff(fc, xp)))
f, g, z = Function("f")(xp), Function("g")(xp), Function("z")(xp)
fp, gp, zp = diff(f, xp), diff(g, xp), diff(z, xp)
OPERAZIONI = [
    ("k f", kk * f, kk * fp), ("f+g", f + g, fp + gp), ("f g", f * g, fp * g + f * gp),
    ("f g z", f * g * z, fp * g * z + f * gp * z + f * g * zp), ("f/g", f / g, (fp * g - f * gp) / g**2),
    ("f^g", f**g, f**g * (gp * log(f) + g * fp / f)),
]
for nome, y, yp in OPERAZIONI:
    controlla(f"mappa regola {nome}", simplify(diff(y, xp) - yp) == 0)
controlla("mappa f(g(z(x)))", nullo(diff(sin(cos(fc)), xp) - cos(cos(fc)) * (-sin(fc)) * diff(fc, xp)))
controlla("mappa inversa", nullo(diff(log(xp), xp) - 1 / exp(log(xp))))  # D ln x = 1 / (e^y)' con y = ln x
controlla("mappa ln 1/f", nullo(log(1 / fc) + log(fc)))
controlla("mappa radice", nullo(root(xp**3, 5) - xp**Rational(3, 5)))

print(f"{ok}/{tot}")
