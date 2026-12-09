# Controlla con sympy le formule della mappa di derivate e integrali (mappa_mentale.js), confrontandole anche con
# il vecchio contenuto_mappa.js tenuto come storia.
# Derivate: confronta diff(y) con la y' della mappa, sia per x sia per f = f(x) generica.
# Integrali: deriva la primitiva della mappa e confronta con l'integranda (su un intervallo dove i moduli sono positivi).
import re
import sys
from pathlib import Path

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
    # aggiunte del 2026-12-09
    ("ln x per parti", log(x), x * log(x) - x),
    ("e^x sin x", exp(x) * sin(x), exp(x) * (sin(x) - cos(x)) / 2),
    ("A/(ax+b)", 5 / (3 * x + 2), Rational(5, 3) * log(3 * x + 2)),
]


def formule_mappa(nome_file):
    """Formule KaTeX ($...$ e $$...$$) del file, normalizzate per confrontare le due versioni della mappa."""
    testo = Path(__file__).with_name(nome_file).read_text(encoding="utf-8")
    formule = set()
    for m in re.finditer(r"\$\$([\s\S]+?)\$\$|\$([^$]+?)\$", testo):
        formula = re.sub(r"\s+", "", m.group(1) or m.group(2))
        for pezzo in (r"\,", r"\;", r"\!", r"\ ", r"\left", r"\right"):
            formula = formula.replace(pezzo, "")
        # Scarta i pezzi dei template literal (es. ${nome}) e le stringhe senza contenuto matematico.
        if re.search(r"[A-Za-z\\]", formula) and not formula.startswith("{") and "style=" not in formula and "${" not in formula:
            formule.add(formula)
    return formule


def controlla_formule():
    """La mappa vera è mappa_mentale.js: deve avere tutte le formule del vecchio contenuto_mappa.js. Dal 2026-12-09
    ne ha anche di nuove (definizione, tangente, Hôpital, fratte, per parti): quelle con un risultato da controllare
    sono in INTEGRALI e in controlla_aggiunte()."""
    vecchie = formule_mappa("contenuto_mappa.js")
    nuove = formule_mappa("mappa_mentale.js")
    esiti = []
    for formula in sorted(vecchie - nuove):
        esiti.append((f"formula mancante in mappa_mentale.js: ${formula}$", False))
    esiti.append((f"formule di mappa_mentale.js ({len(nuove)}, nuove {len(nuove - vecchie)})", bool(nuove) and vecchie <= nuove))
    return esiti


def controlla_aggiunte():
    """Formule aggiunte il 2026-12-09 che non sono primitive: limite del rapporto incrementale, tangente,
    completamento del quadrato, Hôpital."""
    h, p, q, x0 = symbols("h p q x0")
    esiti = []
    rapporto = ((x0 + h)**3 - x0**3) / h
    esiti.append(("definizione: D x^3", simplify(rapporto.limit(h, 0) - 3 * x0**2) == 0))
    tangente = sin(x0) + cos(x0) * (x - x0)  # y - f(x0) = f'(x0)(x - x0) con f = sin
    esiti.append(("tangente tocca f in x0", simplify(tangente.subs(x, x0) - sin(x0)) == 0))
    esiti.append(("completo il quadrato", simplify((x + p / 2)**2 + q - p**2 / 4 - (x**2 + p * x + q)) == 0))
    esiti.append(("Hôpital sin x / x", (sin(x) / x).limit(x, 0) == (cos(x) / 1).limit(x, 0)))
    return esiti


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
    esiti.extend(controlla_formule())
    esiti.extend(controlla_aggiunte())
    return esiti


if __name__ == "__main__":
    esiti = conta()
    for nome, ok in esiti:
        if not ok:
            print("SBAGLIATA:", nome)
    giuste = sum(ok for _, ok in esiti)
    print(f"{giuste}/{len(esiti)}")
    sys.exit(0 if giuste == len(esiti) else 1)
