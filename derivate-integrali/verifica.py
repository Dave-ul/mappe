# Controlla con sympy ogni formula della mappa di derivate e integrali (contenuto_mappa.js).
# Derivate: confronta diff(y) con la y' della mappa, sia per x sia per f = f(x) generica.
# Integrali: deriva la primitiva della mappa e confronta con l'integranda (su un intervallo dove i moduli sono positivi).
import sys
from sympy import (Function, Rational, acos, acot, asin, atan, cos, cot, diff, exp, log, simplify, sin, sqrt, symbols,
                   tan)

x = symbols("x", positive=True)
a, k, al = symbols("a k alpha", positive=True)
f, g, z = Function("f")(x), Function("g")(x), Function("z")(x)
fp, gp, zp = diff(f, x), diff(g, x), diff(z, x)
PUNTI = [Rational(1, 5), Rational(1, 3), Rational(1, 2)]  # x in (0, 1): ln, arcsin, ecc. definiti

# (nome, y(t), y'(t)) con t = variabile: la mappa scrive la composta come y'(f) * f'
DERIVATE = [
    ("x^a", lambda t: t**al, lambda t: al * t**(al - 1)),
    ("sqrt", sqrt, lambda t: 1 / (2 * sqrt(t))),
    ("1/x", lambda t: 1 / t, lambda t: -1 / t**2),
    ("e^x", exp, exp),
    ("a^x", lambda t: a**t, lambda t: a**t * log(a)),
    ("ln", log, lambda t: 1 / t),
    ("log_a", lambda t: log(t) / log(a), lambda t: 1 / t * (1 / log(a))),  # log_a e = 1/ln a
    ("sin", sin, cos),
    ("cos", cos, lambda t: -sin(t)),
    ("tan", tan, lambda t: 1 / cos(t)**2),
    ("tan (1+tan^2)", tan, lambda t: 1 + tan(t)**2),
    ("cot", cot, lambda t: -1 / sin(t)**2),
    ("cot -(1+cot^2)", cot, lambda t: -(1 + cot(t)**2)),
    ("arcsin", asin, lambda t: 1 / sqrt(1 - t**2)),
    ("arccos", acos, lambda t: -1 / sqrt(1 - t**2)),
    ("arctan", atan, lambda t: 1 / (1 + t**2)),
    ("arccot", acot, lambda t: -1 / (1 + t**2)),
]

REGOLE = [
    ("k f", k * f, k * fp),
    ("f+g", f + g, fp + gp),
    ("f g", f * g, fp * g + f * gp),
    ("f g z", f * g * z, fp * g * z + f * gp * z + f * g * zp),
    ("f/g", f / g, (fp * g - f * gp) / g**2),
    ("f^g", f**g, f**g * (gp * log(f) + g * fp / f)),
]

# (nome, integranda, primitiva); la composta si controlla con f concreta = x^2 + 1/3 (positiva, < 1 su (0, 1/2))
INTEGRALI = [
    ("x^a", x**al, x**(al + 1) / (al + 1)),
    ("1/x", 1 / x, log(x)),
    ("e^x", exp(x), exp(x)),
    ("a^x", a**x, a**x / log(a)),
    ("sin", sin(x), -cos(x)),
    ("cos", cos(x), sin(x)),
    ("1/cos^2", 1 / cos(x)**2, tan(x)),
    ("1/sin^2", 1 / sin(x)**2, -cot(x)),
    ("1/sqrt(1-x^2)", 1 / sqrt(1 - x**2), asin(x)),
    ("1/(1+x^2)", 1 / (1 + x**2), atan(x)),
    ("1/(k^2+x^2)", 1 / (k**2 + x**2), atan(x / k) / k),
    ("tan", tan(x), -log(cos(x))),
    ("cot", cot(x), log(sin(x))),
    ("per parti x e^x", x * exp(x), x * exp(x) - exp(x)),
    ("B/(x-a)^2", 3 / (x + 2)**2, -3 / (x + 2)),
    ("1/((x-h)^2+k^2)", 1 / ((x - 1)**2 + 4), atan((x - 1) / 2) / 2),
    ("A/(x-a)", 5 / (x + 2), 5 * log(x + 2)),
    ("N = D'", (2 * x + 3) / (x**2 + 3 * x + 1), log(x**2 + 3 * x + 1)),
]


def nullo(espr):
    """Vero se espr è 0: prima simbolicamente, poi in tre punti di (0, 1) con alpha, a, k fissati."""
    if simplify(espr) == 0:
        return True
    valori = {al: Rational(3, 2), a: 3, k: 2}
    return all(abs(complex(espr.subs(valori).subs(x, p).evalf())) < 1e-12 for p in PUNTI)


def conta():
    esiti = []
    fc = x**2 + Rational(1, 3)  # f concreta per le composte
    for nome, y, yp in DERIVATE:
        esiti.append((f"D {nome}", nullo(diff(y(x), x) - yp(x))))
        esiti.append((f"D {nome}(f)", nullo(diff(y(fc), x) - yp(fc) * diff(fc, x))))
    for nome, y, yp in REGOLE:
        esiti.append((f"regola {nome}", simplify(diff(y, x) - yp) == 0))
    esiti.append(("regola f(g(z))", nullo(diff(sin(fc**2), x) - cos(fc**2) * 2 * fc * diff(fc, x))))
    esiti.append(("inversa", nullo(diff(log(x), x) - 1 / exp(log(x)))))  # D ln x = 1 / (e^y)' con y = ln x
    for nome, integranda, primitiva in INTEGRALI:
        esiti.append((f"int {nome}", nullo(diff(primitiva, x) - integranda)))
    for nome, integranda, primitiva in INTEGRALI[:11]:  # colonna "comp.": f al posto di x, f' accanto
        esiti.append((f"int {nome}(f) f'", nullo(diff(primitiva.subs(x, fc), x) - integranda.subs(x, fc) * diff(fc, x))))
    return esiti


if __name__ == "__main__":
    esiti = conta()
    for nome, ok in esiti:
        if not ok:
            print("SBAGLIATA:", nome)
    giuste = sum(ok for _, ok in esiti)
    print(f"{giuste}/{len(esiti)}")
    sys.exit(0 if giuste == len(esiti) else 1)
