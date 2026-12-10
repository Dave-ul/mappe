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
print(f"{ok}/{tot}")
