"""Controlla i risultati di esercizi.js e soluzioni.js del laboratorio di elettronica.
Dalla radice del repo: venv/bin/python -I laboratorio/verifica_esercizi.py"""
from math import isclose, sqrt, asin, degrees

ok = tot = 0


def c(nome, cond):
    global ok, tot
    tot += 1
    ok += bool(cond)
    if not cond:
        print("SBAGLIATO:", nome)


VSAT = 13.8          # V, 741 con ±15 V
# E1 oscilloscopio
vpp = 3.4 * 2; T = 5 * 0.5e-3
c("E1 Vpp", isclose(vpp, 6.8)); c("E1 Vp", isclose(vpp / 2, 3.4))
c("E1 Veff", isclose(vpp / 2 / sqrt(2), 2.40, abs_tol=5e-3)); c("E1 T", isclose(T, 2.5e-3)); c("E1 f", isclose(1 / T, 400))
# E2 offset
c("E2", (1 + 4, 1 - 4) == (5, -3))
# E3 LED
R = (12 - 2) / 15e-3
c("E3 R", isclose(R, 666.7, abs_tol=0.1)); c("E3 I con 680", isclose((12 - 2) / 680 * 1e3, 14.7, abs_tol=0.05))
# E5 comparatore: alto quando 2 sin(wt) > 1
a = degrees(asin(1 / 2))
c("E5 angoli", isclose(a, 30) and isclose(180 - a, 150)); c("E5 frazione", isclose((180 - 2 * a) / 360, 1 / 3))
c("E5 Vsat", 12 - 1 == 11)
# E6 invertente
Av = -22 / 2.2
c("E6 Av", isclose(Av, -10)); c("E6 Vo", isclose(abs(Av) * 0.5, 5)); c("E6 Vin max", isclose(VSAT / 10, 1.38))
# E7 non invertente
c("E7 Rf", isclose((6 - 1) * 1, 5)); c("E7 Av E12", isclose(1 + 4.7 / 1, 5.7))
# E8 sommatore: Vo = -(Rf/R1 V1 + Rf/R2 V2)
c("E8", isclose(-(20 / 10 * 0.5 + 20 / 20 * (-0.2)), -0.8))
# E9 differenziale
c("E9 Vo", isclose(10 / 1 * (1.2 - 1.0), 2.0)); c("E9 scarto", isclose(abs(1.9 - 2.0) / 2.0 * 100, 5))
# E11 LM35
c("E11 Av", isclose(10 / (0.01 * 100), 10)); c("E11 Av E12", isclose(1 + 8.2 / 1, 9.2))
c("E11 Vo 100", isclose(9.2 * 1.0, 9.2)); c("E11 Tmax", isclose(VSAT / 9.2 / 0.01, 150))
# E12 offset: Vo = R3/R2 (Vs - Vr)
k = (5 - 0) / (2.5 - 0.5); Vr = 0.5 - 0 / k
c("E12 k", isclose(k, 2.5)); c("E12 Vr", isclose(Vr, 0.5))
c("E12 estremi", isclose(k * (0.5 - Vr), 0) and isclose(k * (2.5 - Vr), 5))
c("E12 con 27k", isclose(27 / 10 * (2.5 - 0.5), 5.4))
# E10 inseguitore
c("E10 partitore", isclose(1 / (10 + 1), 0.0909, abs_tol=1e-4)); c("E10 corrente", isclose(5 / 100 * 1e3, 50))
print(f"{ok}/{tot}")
