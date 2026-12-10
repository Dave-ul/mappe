"""Verifica con sympy formule e numeri della spiegazione dell'esercizio LM35 + non invertente (simulazione del 10/12/2026).
Uso: venv/bin/python -I lab-lm35/verifica.py"""
import sympy as sp

A, Ri, Rf, Vi = sp.symbols("A R_i R_f V_i", positive=True)
vo, vm = sp.symbols("v_o v_m")
controlli = []


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def vicino(a, b, tol=sp.Rational(1, 200)):
    """Uguale entro lo 0,5 % (arrotondamenti scritti nella spiegazione)."""
    return abs(sp.N(a) - sp.N(b)) <= tol * max(abs(sp.N(b)), sp.Rational(1, 1000))


K = sp.Rational(10, 1000)          # 10 mV/°C in V/°C
V_MAX_LM35 = sp.Rational(700, 1000)
V_OUT_MAX = 5

# 1. temperatura massima
T_max = V_MAX_LM35 / K
ok("T max = 700 mV / 10 mV/°C = 70 °C", T_max == 70)

# 2. non invertente con guadagno finito, limite A -> oo
sol = sp.solve([sp.Eq(vm, vo * Ri / (Ri + Rf)), sp.Eq(vo, A * (Vi - vm))], [vo, vm], dict=True)[0]
G_formula = sp.limit(sol[vo] / Vi, A, sp.oo)
ok("non invertente G = 1 + Rf/Ri", sp.simplify(G_formula - (1 + Rf / Ri)) == 0)

# 3. dimensionamento
G = sp.Rational(V_OUT_MAX) / V_MAX_LM35
ok("G = 5/0,7 = 50/7 ≈ 7,14", G == sp.Rational(50, 7) and vicino(G, 7.14))
ok("Rf/Ri = G - 1 ≈ 6,14", vicino(G - 1, 6.14))
Rf_id = (G - 1) * 10_000
ok("Ri = 10 kΩ -> Rf ≈ 61,4 kΩ", vicino(Rf_id, 61_400))
ok("trimmer: 61,4 - 56 = 5,4 kΩ (< 10 kΩ)", vicino(Rf_id - 56_000, 5_430) and Rf_id - 56_000 < 10_000)
ok("verifica 0,7 · 7,14 = 5 V", G * V_MAX_LM35 == 5)
ok("0 °C -> 0 V", G * K * 0 == 0)

# 4. scelte commerciali
G_e12 = 1 + sp.Rational(330, 56)   # Rf = 33 kΩ, Ri = 5,6 kΩ
ok("E12 5,6k/33k: G ≈ 6,89", vicino(G_e12, 6.89))
ok("E12: a 70 °C 4,82 V", vicino(G_e12 * V_MAX_LM35, 4.82))
ok("E12: errore ≈ -3,5 %", vicino((G_e12 - G) / G * 100, -3.5, sp.Rational(2, 100)))
ok("E12: 5 V a ≈ 72,5 °C", vicino(5 / (G_e12 * K), 72.5))
G_e24 = 1 + sp.Rational(62, 10)
ok("E24 10k/62k: G = 7,2 e 5,04 V", G_e24 == sp.Rational(36, 5) and vicino(G_e24 * V_MAX_LM35, 5.04))
ok("E24: errore ≈ +0,8 %", vicino((G_e24 - G) / G * 100, 0.8, sp.Rational(2, 100)))

# 5. legge d'uscita e tabella
S = G * K
ok("sensibilità 71,4 mV/°C", vicino(S * 1000, 71.4))
for T in range(0, 71, 10):
    ok(f"tabella {T} °C -> {sp.N(S * T, 3)} V", vicino(S * T, round(float(S * T), 2), sp.Rational(1, 100)))
ok("tabella: 10 °C -> 0,71 V", vicino(S * 10, 0.714))
ok("tabella: 50 °C -> 3,57 V", vicino(S * 50, 3.57))
ok("inversa: 2,5 V -> 35 °C", sp.Rational(5, 2) / S == 35)
ok("inversa: 1 V -> 14 °C", 1 / S == 14)

# 6. alimentazione, saturazione, correnti
V_SAT = sp.Rational(138, 10)
ok("Vin max = 13,8/7,14 ≈ 1,93 V", vicino(V_SAT / G, 1.93))
ok("T di saturazione ≈ 193 °C (> 150 °C)", vicino(V_SAT / G / K, 193) and V_SAT / G / K > 150)
ok("corrente in Rf+Ri a 5 V ≈ 70 µA", vicino(5 / (Rf_id + 10_000) * 1e6, 70))

# 7. risoluzione ADC a 10 bit, 5 V
lsb = sp.Rational(5, 1024)
ok("LSB ≈ 4,88 mV", vicino(lsb * 1000, 4.88))
ok("senza condizionamento ≈ 0,49 °C per passo", vicino(lsb / K, 0.49, sp.Rational(1, 100)))
ok("con condizionamento ≈ 0,068 °C per passo", vicino(lsb / S, 0.068, sp.Rational(1, 100)))
ok("senza condizionamento 0,7 V usa ≈ 143 passi", int(V_MAX_LM35 / lsb) == 143)

# 8. errore tipico ed esempi della spiegazione
G_sbagliato = 1 + G   # Rf/Ri = G invece di G - 1
ok("errore tipico: G = 8,14 e 5,7 V", vicino(G_sbagliato, 8.14) and vicino(G_sbagliato * V_MAX_LM35, 5.7))
ok("misura 7,14 volte più fine", vicino((lsb / K) / (lsb / S), 7.14))
ok("Ri + Rf = 71,4 kΩ", vicino(Rf_id + 10_000, 71_400))

buoni = sum(c for _, c in controlli)
for nome, c in controlli:
    if not c:
        print("SBAGLIATO:", nome)
print(f"{buoni}/{len(controlli)}")
