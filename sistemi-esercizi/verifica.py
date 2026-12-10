"""Controlla con sympy i risultati di esercizi.js/soluzioni.js di Sistemi Automatici (Laplace, antitrasformate,
f.d.t., primo e secondo ordine, Bode). Uso: venv/bin/python -I sistemi-esercizi/verifica.py (dalla radice del repo)"""
from sympy import (Abs, Heaviside, apart, arg, cos, exp, I, inverse_laplace_transform, laplace_transform, limit, log, oo,
                   pi, simplify, sin, sqrt, symbols, N, atan, solve)

s = symbols('s')
t = symbols('t', positive=True)
w = symbols('w', positive=True)
controlli = []


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def L(f):
    return simplify(laplace_transform(f, t, s, noconds=True))


def iL(F):
    return simplify(inverse_laplace_transform(F, s, t).subs(Heaviside(t), 1))


def ug(a, b):
    return simplify(a - b) == 0


# 1 trasformate
ok("1a 3 → 3/s", ug(L(3 + 0 * t), 3 / s))
ok("1b 2t → 2/s²", ug(L(2 * t), 2 / s**2))
ok("1c e^-4t → 1/(s+4)", ug(L(exp(-4 * t)), 1 / (s + 4)))
ok("1d 5 sin2t → 10/(s²+4)", ug(L(5 * sin(2 * t)), 10 / (s**2 + 4)))
ok("1e t e^-t → 1/(s+1)²", ug(L(t * exp(-t)), 1 / (s + 1)**2))
ok("1f e^-2t cos3t", ug(L(exp(-2 * t) * cos(3 * t)), (s + 2) / ((s + 2)**2 + 9)))
ok("1g 4 − 3e^-2t", ug(L(4 - 3 * exp(-2 * t)), 4 / s - 3 / (s + 2)))
# 2 antitrasformate
ok("2a 6/(s(s+3)) → 2 − 2e^-3t", ug(iL(6 / (s * (s + 3))), 2 - 2 * exp(-3 * t)))
ok("2a fratti: 2/s − 2/(s+3)", ug(apart(6 / (s * (s + 3)), s), 2 / s - 2 / (s + 3)))
ok("2b (s+5)/((s+1)(s+2)) → 4e^-t − 3e^-2t", ug(iL((s + 5) / ((s + 1) * (s + 2))), 4 * exp(-t) - 3 * exp(-2 * t)))
ok("2c 4/(s²+4) → 2 sin2t", ug(iL(4 / (s**2 + 4)), 2 * sin(2 * t)))
ok("2d 1/(s+2)² → t e^-2t", ug(iL(1 / (s + 2)**2), t * exp(-2 * t)))
ok("2e 10/(s(s+1)(s+5)) → 2 − 2,5e^-t + 0,5e^-5t", ug(iL(10 / (s * (s + 1) * (s + 5))), 2 - exp(-t) * 5 / 2 + exp(-5 * t) / 2))
# 3 valore iniziale e finale
F = 10 * (s + 2) / (s * (s + 5))
ok("3 finale 4", limit(s * F, s, 0) == 4)
ok("3 iniziale 10", limit(s * F, s, oo) == 10)
ok("3 conferma con l'antitrasformata", ug(iL(F), 4 + 6 * exp(-5 * t)))
# 4 RC
tau = 10e3 * 10e-6
ok("4 τ = 0,1 s", abs(tau - 0.1) < 1e-12)
vu = iL(5 / s * 1 / (1 + s / 10))
ok("4 gradino 5 V → 5(1 − e^-10t)", ug(vu, 5 - 5 * exp(-10 * t)))
ok("4 a t = τ 3,16 V", abs(N(vu.subs(t, 0.1)) - 3.16) < 0.005)
ok("4 a 5τ 4,97 V", abs(N(vu.subs(t, 0.5)) - 4.966) < 0.001)
vr = iL(2 / s**2 * 1 / (1 + s / 10))
ok("4 rampa 2t → 2(t − 0,1 + 0,1 e^-10t)", ug(vr, 2 * (t - 0.1 + 0.1 * exp(-10 * t))) or ug(vr, 2 * t - 0.2 + 0.2 * exp(-10 * t)))
ok("4 errore a regime sulla rampa 0,2 V", ug(limit(2 * t - vr, t, oo), 0.2) or abs(N(limit(2 * t - vr, t, oo)) - 0.2) < 1e-9)
# 5 poli e zeri, forma di Bode
G5 = 10 * (s + 2) / (s * (s + 5) * (s + 10))
ok("5 forma a costanti di tempo", ug(G5, 0.4 * (1 + s / 2) / (s * (1 + s / 5) * (1 + s / 10))))
ok("5 K = 0,4", abs(10 * 2 / (5 * 10) - 0.4) < 1e-12)
# 6 secondo ordine
G6 = 25 / (s**2 + 6 * s + 25)
wn, xi = 5, 0.6
ok("6 ωn = 5, ξ = 0,6", wn**2 == 25 and abs(2 * xi * wn - 6) < 1e-12)
ok("6 poli −3 ± j4", set(solve(s**2 + 6 * s + 25, s)) == {-3 + 4 * I, -3 - 4 * I})
ok("6 Mmax% = 9,48 %", abs(100 * N(exp(-pi * xi / sqrt(1 - xi**2))) - 9.48) < 0.01)
ok("6 TP = 0,785 s", abs(N(pi / (wn * sqrt(1 - xi**2))) - 0.785) < 0.001)
ok("6 TS = 1 s", abs(3 / (xi * wn) - 1) < 1e-12)
ok("6 valore finale al gradino di 2: 2", limit(s * G6 * 2 / s, s, 0) == 2)
ok("6 |G| a ωn = 1/(2ξ) = 0,833", abs(N(Abs(G6.subs(s, I * 5))) - 1 / 1.2) < 1e-9)
G6b = 16 / (s**2 + 10 * s + 16)
ok("6 seconda f.d.t.: ωn = 4, ξ = 1,25, poli −2 e −8", set(solve(s**2 + 10 * s + 16, s)) == {-2, -8} and abs(10 / (2 * 4) - 1.25) < 1e-12)
# 7 Bode
G7 = 1000 * (s + 2) / ((s + 10) * (s + 100))
ok("7 forma di Bode K = 2", ug(G7, 2 * (1 + s / 2) / ((1 + s / 10) * (1 + s / 100))))
db = lambda G, x: N(20 * log(Abs(G.subs(s, I * x)), 10))
ok("7 20 log 2 = 6 dB", abs(N(20 * log(2, 10)) - 6.02) < 0.01)
ok("7 asintotico 20 dB tra 10 e 100", abs(N(20 * log(2 * 10 / 2, 10)) - 20) < 0.01)
ok("7 reale a ω = 30 ≈ 19,2 dB, a ω = 2 ≈ 8,9 dB (3 dB sopra 6)", abs(db(G7, 30) - 19.19) < 0.01 and abs(db(G7, 2) - 8.86) < 0.01)
ok("7 reale a ω = 0,1 ≈ 6 dB", abs(db(G7, 0.1) - 6.02) < 0.05)
fase = lambda G, x: N(arg(G.subs(s, I * x)) * 180 / pi)
ok("7 fase reale a ω = 2 ≈ +33°", abs(fase(G7, 2) - 33) < 1.5)
ok("7 fase reale a ω = 1000 ≈ −84°", abs(fase(G7, 1000) - (-84)) < 1.5)
G8 = 10 / (s * (1 + s / 10))
ok("8 a ω = 1: 20 dB", abs(db(G8, 1) - 20) < 0.05)
ok("8 asintoto 0 dB a ω = 10 (reale −3 dB)", abs(db(G8, 10) - (-3.01)) < 0.02)
ok("8 a ω = 100 ≈ −40 dB", abs(db(G8, 100) - (-40)) < 0.1)
ok("8 fase −135° a ω = 10", abs(fase(G8, 10) - (-135)) < 1e-6)
# 9 regime sinusoidale
G9 = 1 / (1 + s / 10)
ok("9 a ω = 10: 0,707 e −45°", abs(N(Abs(G9.subs(s, 10 * I))) - 0.7071) < 1e-4 and abs(fase(G9, 10) + 45) < 1e-6)
ok("9 uscita 7,07 sin(10t − 45°)", abs(10 * 0.70711 - 7.07) < 0.01)

falliti = [n for n, c in controlli if not c]
for n in falliti:
    print("FALLITO:", n)
print(f"{len(controlli) - len(falliti)}/{len(controlli)}")
raise SystemExit(1 if falliti else 0)
