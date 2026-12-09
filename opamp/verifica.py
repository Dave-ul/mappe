"""Controlla con sympy le formule di mappa_mentale.js: ogni circuito si risolve con guadagno finito A
(v_o = A (v+ - v-)) e si fa il limite A -> oo; le formule della mappa sono confrontate con il vecchio
contenuto_mappa.js tenuto come storia. Uso: python -I verifica.py"""
import re
from pathlib import Path

from sympy import Eq, limit, oo, pi, simplify, solve, symbols, sin, diff, Abs

A = symbols("A", positive=True)
R, R1, R2, R1a, R1b, RL = symbols("R R1 R2 R1a R1b RL", positive=True)
vi, va, vb, vip, vim, v, ii, Vos, VOM, f, t = symbols("vi va vb vip vim v ii Vos VOM f t", real=True)
vo, vm, vp, iL, m1, m2 = symbols("vo vm vp iL m1 m2")

risultati = []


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


# Formule nuove di mappa_mentale.js (2026-12-09) che non stanno nel vecchio contenuto_mappa.js: definizioni e
# richiami (non c'è niente da ricavare) oppure risultati controllati più sotto (R_out, SR, slew rate).
DEFINIZIONI = {
    r"CMRR=\\frac{A_{OL}}{G_{CM}}", r"CMRR_{dB}=20\\log_{10}\\frac{A_{OL}}{G_{CM}}", r"G_{CM}=\\frac{v_o}{v_{CM}}",
    r"GBP=A_{OL}\\cdotB=f_T", r"G=\\frac{v_o}{v_i}", r"\\sumi_{entranti}=\\sumi_{uscenti}", r"A_{OL}=1",
    r"v=R\i", r"v_-=0", r"v_d=v_+-v_-", r"v_o=0", r"v_{CM}=\\frac{v_++v_-}{2}",
    r"|v_i|_{max}=\\frac{V_{sat}}{|G|}",
}
CONTROLLATE = {
    r"R_{out}=\\frac{R_o}{A_{OL}}\(1+\\frac{R_2}{R_1}\)": "R_out ad anello chiuso",
    r"SR=\\frac{dv_o}{dt}=2\\pif\V_{OM}": "slew rate, f_max",
    r"v_o=-(v_a+v_b)": "sommatore invertente, tutte R",
    r"v_o=-R_2\\sum\\frac{v_k}{R_{1k}}": "sommatore invertente, 3 ingressi",
    r"v_o=\\frac{v_1+\\dots+v_n}{n}\(1+\\frac{R_2}{R_1}\)": "sommatore non invertente, 3 ingressi",
    r"v_{R_1}=v\\frac{R_1}{R_1+R_2}": "partitore",
}


def controlla_formule_mappa():
    """La mappa vera è mappa_mentale.js: deve avere tutte le formule del vecchio contenuto_mappa.js; le nuove sono
    simboli e valori (senza =), definizioni o formule controllate in questo file."""
    vecchie = formule_mappa("contenuto_mappa.js")
    nuove = formule_mappa("mappa_mentale.js")
    for formula in sorted(vecchie - nuove):
        risultati.append(False)
        print("NO  formula mancante in mappa_mentale.js:", formula)
    for formula in sorted(nuove - vecchie):
        if "=" in formula and formula not in DEFINIZIONI and formula not in CONTROLLATE:
            risultati.append(False)
            print("NO  formula nuova senza controllo:", formula)
    ok = bool(nuove) and vecchie <= nuove
    risultati.append(ok)
    print(("OK  " if ok else "NO  ") + f"formule di mappa_mentale.js ({len(nuove)}, nuove {len(nuove - vecchie)})")


def controlla(nome, equazioni, incognite, grandezza, atteso):
    sol = solve(equazioni, incognite, dict=True)[0]
    ottenuto = simplify(limit(sol[grandezza] if grandezza in sol else grandezza.subs(sol), A, oo))
    ok = simplify(ottenuto - atteso) == 0
    risultati.append(ok)
    print(("OK  " if ok else "NO  ") + nome, "" if ok else f"ottenuto {ottenuto}, atteso {atteso}")


opamp = lambda uscita, piu, meno: Eq(uscita, A * (piu - meno))

controlla("non invertente", [Eq(vm, vo * R1 / (R1 + R2)), opamp(vo, vi, vm)], [vo, vm], vo, vi * (1 + R2 / R1))
controlla("invertente", [Eq((vi - vm) / R1 + (vo - vm) / R2, 0), opamp(vo, 0, vm)], [vo, vm], vo, -R2 / R1 * vi)
controlla("buffer", [opamp(vo, vi, vo)], [vo], vo, vi)
controlla("sommatore invertente", [Eq((va - vm) / R1a + (vb - vm) / R1b + (vo - vm) / R2, 0), opamp(vo, 0, vm)],
          [vo, vm], vo, -R2 * (va / R1a + vb / R1b))
controlla("sommatore non invertente", [Eq((va - vp) / R + (vb - vp) / R, 0), Eq(vm, vo * R1 / (R1 + R2)), opamp(vo, vp, vm)],
          [vo, vp, vm], vo, (va + vb) / 2 * (1 + R2 / R1))
controlla("corrente -> tensione", [Eq(ii + (vo - vm) / R, 0), opamp(vo, 0, vm)], [vo, vm], vo, -R * ii)
controlla("differenziale", [Eq(vp, vip * R2 / (R1 + R2)), Eq((vim - vm) / R1 + (vo - vm) / R2, 0), opamp(vo, vp, vm)],
          [vo, vp, vm], vo, R2 / R1 * (vip - vim))
# V -> I fuori massa: vo -> RL -> nodo -> R1 -> massa; R2 dal nodo a v- (nessuna corrente).
controlla("V->I fuori massa", [Eq(vm, iL * R1), Eq(vo, iL * (R1 + RL)), opamp(vo, vi, vm)], [vo, vm, iL], iL, vi / R1)
controlla("V->I fuori massa, vo", [Eq(vm, iL * R1), Eq(vo, iL * (R1 + RL)), opamp(vo, vi, vm)], [vo, vm, iL], vo,
          vi / R1 * (R1 + RL))
# V -> I a massa (Howland): A = v-, B = v+ = iL RL.
howland = [Eq((v - vm) / R1 + (vo - vm) / R2, 0), Eq((vi - vp) / R1 + (vo - vp) / R2, iL), Eq(vp, iL * RL), opamp(vo, vp, vm)]
controlla("V->I a massa", howland, [vo, vm, vp, iL], iL, (vi - v) / R1)
controlla("V->I a massa, C a massa", [e.subs(v, 0) for e in howland], [vo, vm, vp, iL], iL, vi / R1)
controlla("V->I a massa, vo", [e.subs(v, 0) for e in howland], [vo, vm, vp, iL], vo, vi / R1 * RL * (1 + R2 / R1))
controlla("offset", [Eq(vm, vo * R1 / (R1 + R2)), opamp(vo, Vos, vm)], [vo, vm], vo, Vos * (1 + R2 / R1))
pendenza = diff(VOM * sin(2 * pi * f * t), t).subs(t, 0)
ok = simplify(solve(Eq(pendenza, symbols("SR")), f)[0] - symbols("SR") / (2 * pi * VOM)) == 0
risultati.append(ok)
print(("OK  " if ok else "NO  ") + "slew rate, f_max")

controlla_formule_mappa()

# --- Spiegazione (spiegazione.js): passaggi e esempi numerici ---
Ro, i = symbols("Ro i", real=True)
# Resistenza d'uscita ad anello chiuso del non invertente: Ro / (1 + A beta), con A grande -> Ro (1 + R2/R1) / A.
rout = Ro / (1 + A * R1 / (R1 + R2))
ok = simplify(limit(rout * A, A, oo) - Ro * (1 + R2 / R1)) == 0
risultati.append(ok); print(("OK  " if ok else "NO  ") + "R_out ad anello chiuso")
# Sommatore non invertente a n ingressi (n = 3): media x G.
v1, v2, v3 = symbols("v1 v2 v3", real=True)
controlla("sommatore non invertente, 3 ingressi",
          [Eq((v1 - vp) / R + (v2 - vp) / R + (v3 - vp) / R, 0), Eq(vm, vo * R1 / (R1 + R2)), opamp(vo, vp, vm)],
          [vo, vp, vm], vo, (v1 + v2 + v3) / 3 * (1 + R2 / R1))
# Aggiunte della mappa del 2026-12-09: sommatore invertente a 3 ingressi e con tutte R, partitore.
R13 = symbols("R13", positive=True)
controlla("sommatore invertente, 3 ingressi",
          [Eq((v1 - vm) / R1a + (v2 - vm) / R1b + (v3 - vm) / R13 + (vo - vm) / R2, 0), opamp(vo, 0, vm)],
          [vo, vm], vo, -R2 * (v1 / R1a + v2 / R1b + v3 / R13))
controlla("sommatore invertente, tutte R", [Eq((va - vm) / R + (vb - vm) / R + (vo - vm) / R, 0), opamp(vo, 0, vm)],
          [vo, vm], vo, -(va + vb))
corrente = v / (R1 + R2)
ok = simplify(corrente * R1 - v * R1 / (R1 + R2)) == 0
risultati.append(ok); print(("OK  " if ok else "NO  ") + "partitore")


def numero(nome, ottenuto, atteso, tolleranza=0.01):
    ok = abs(float(ottenuto) - atteso) <= tolleranza * abs(atteso)
    risultati.append(ok)
    print(("OK  " if ok else "NO  ") + nome, "" if ok else f"ottenuto {float(ottenuto)}, atteso {atteso}")


k = 1e3
numero("zona lineare 741: 65 uV", 13 / 2e5, 65e-6)
numero("non invertente 8/10: 1,47", 1 + 2.2 * k / (4.7 * k), 1.47)
numero("invertente 30/9: G = -10", -100 * k / (10 * k), -10)
numero("invertente 30/9: Vi max 1,3 V", 13 / 10, 1.3)
numero("partitore a vuoto 6 V", 12 * 10 * k / (20 * k), 6)
numero("partitore con carico 4 V", 12 * 5 * k / (10 * k + 5 * k), 4)
numero("sommatore 3/10: uscita 9 V pp", 100 * k / (33 * k) * 3, 9.09)
numero("I->V: R = 10 kOhm", 10 / 1e-3, 10e3)
numero("V->I fuori massa: vo = 4 V", 2 / k * (k + k), 4)
numero("V->I fuori massa: vi max 6,5 V", 13 * k / (k + k), 6.5)
numero("V->I a massa: vo = 4 V", 4 / k * 500 * (1 + k / k), 4)
numero("offset: 22 mV", 2e-3 * (1 + 100 * k / (10 * k)), 22e-3)
numero("R_out 741: 4 mOhm", 75 / 2e5 * 11, 4.1e-3)
numero("CMRR 90 dB: G_CM = 6,3", 2e5 / 10 ** (90 / 20), 6.32)
numero("slew rate: f_max 8 kHz", 0.5e6 / (2 * pi * 10), 7.96e3)
numero("slew rate: salto 40 us", 20 / 0.5e6, 40e-6)
numero("GBP: f_H 5 Hz", 1e6 / 2e5, 5)
numero("GBP: G = 100 -> 10 kHz", 1e6 / 100, 10e3)
# Esempi aggiunti nella versione semplice (2026-11-16).
numero("Ohm: 10 V su 5 kOhm = 2 mA", 10 / (5 * k), 2e-3)
numero("partitore 12 V: 4 V su 10 kOhm", 12 * 10 / 30, 4)
numero("partitore 12 V: 8 V su 20 kOhm", 12 * 20 / 30, 8)
numero("1 mV x 2e5 = 200 V", 2e5 * 1e-3, 200)
numero("altalena invertente: -2 V", -2 * k / k * 1, -2)
numero("altalena non invertente: 3 V", (1 + 2 * k / k) * 1, 3)
numero("equilibrio R1 = R2: vo = 2 V", (1 + 1) * 1, 2)
numero("CCV 741: vd = 50 uV", 10 / 2e5, 50e-6)
numero("non invertente: i = 50 uA", 0.5 / (10 * k), 50e-6)
numero("non invertente: vo = 5 V", 0.5 + 50e-6 * 90 * k, 5)
numero("non invertente: G = 10", 1 + 90 / 10, 10)
numero("invertente: vo = -5 V", 0 - 0.5 / (10 * k) * 100 * k, -5)
numero("invertente 30/9: taglio a 15 V", 10 * 1.5, 15)
numero("sommatore: vo = -1,5 V", -(1 / (10 * k) + 0.5 / (10 * k)) * 10 * k, -1.5)
numero("sommatore non invertente: vo = 4 V", (1 + 3) / 2 * (1 + 10 / 10), 4)
numero("differenziale: vo = 1 V", 50 / 10 * (1.2 - 1), 1)
numero("I->V: 0,5 mA -> -5 V", -10 * k * 0.5e-3, -5)
numero("V->I fuori massa, RL = 3 kOhm: vo = 8 V", 2 / k * (3 * k + k), 8)

print(f"{sum(risultati)}/{len(risultati)}")
