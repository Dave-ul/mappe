"""Controlla i risultati di esercizi.js/soluzioni.js (op-amp lineari, integratore, derivatore, comparatori, Schmitt,
limitatori). Uso: python3 -I elettronica-esercizi/verifica.py (dalla radice del repo)"""
from math import pi

controlli = []


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def v(a, b, tol=0.01):
    return abs(a - b) <= tol


par = lambda a, b: a * b / (a + b)
# B lineari
ok("1 G = 5,7, vo = 2,85 V", v(1 + 47 / 10, 5.7, 1e-9) and v(0.5 * 5.7, 2.85, 1e-9))
ok("1 vi = 3 V → 17,1 V > 13: satura a +13 V", 3 * 5.7 > 13)
ok("1 vi massima lineare 2,28 V", v(13 / 5.7, 2.28, 0.005))
ok("2 G = −10, 8 Vp, Rin 4,7 kΩ", v(-47 / 4.7, -10, 1e-9) and v(0.8 * 10, 8, 1e-9))
ok("3 sommatore: −3 V", v(-(20 / 10 * 1 + 20 / 10 * -0.5 + 20 / 20 * 2), -3, 1e-9))
ok("4 differenziale: 1,0 V", v(100 / 10 * (2.10 - 2.00), 1.0, 1e-9))
ok("4 Ad = 10 → 20 dB; CMRR 80 dB → Ac = 0,001", v(10 ** (80 / 20), 1e4, 1e-6) and v(10 / 1e4, 0.001, 1e-12))
ok("5 fmax = SR/(2π Vp) = 7,96 kHz", v(0.5e6 / (2 * pi * 10), 7958, 1))
ok("5 a 20 kHz Vp max = 3,98 V", v(0.5e6 / (2 * pi * 20e3), 3.98, 0.005))
ok("6 GBP 1 MHz, G 20 → 50 kHz", v(1e6 / 20, 50e3, 1e-9))
ok("6 G 100 → 10 kHz", v(1e6 / 100, 10e3, 1e-9))
# C integratore e derivatore
RC = 10e3 * 100e-9
ok("7 pendenza −1000 V/s", v(-1 / RC, -1000, 1e-6))
ok("7 dopo 5 ms −5 V", v(-1 / RC * 5e-3, -5, 1e-9))
ok("7 satura a −12 V dopo 12 ms", v(12 * RC, 12e-3, 1e-12))
ok("8 continua −10 (20 dB)", v(-100 / 10, -10, 1e-9))
ok("8 ft = 159 Hz", v(1 / (2 * pi * 100e3 * 10e-9), 159.2, 0.1))
ok("8 integra sopra 1,59 kHz", v(10 / (2 * pi * 100e3 * 10e-9), 1592, 1))
pend = 4 / (1e-3 / 2)
ok("9 pendenza 8000 V/s", v(pend, 8000, 1e-6))
ok("9 uscita ∓0,8 V", v(10e3 * 10e-9 * pend, 0.8, 1e-9))
ok("9 ft limitato 15,9 kHz", v(1 / (2 * pi * 1e3 * 10e-9), 15915, 1))
ok("9 alta frequenza −R/Rs = −10", v(-10e3 / 1e3, -10, 1e-9))
ok("9 deriva sotto 1,59 kHz: 1 kHz va bene", 1e3 < 15915 / 10)
# D comparatori
ok("10 VREF = 3 V", v(12 * 10 / (30 + 10), 3, 1e-9))
ok("11 VT± = ±2,11 V, VH = 4,21 V", v(12 * 10 / 57, 2.105, 0.001) and v(2 * 12 * 10 / 57, 4.21, 0.005))
ok("12 VT± = ±1,3 V, VH = 2,6 V", v(13 * 10 / 100, 1.3, 1e-9) and v(2 * 13 * 10 / 100, 2.6, 1e-9))
ok("12 progetto VH 1 V: R1/R2 = 1/24, R2 100k → R1 4,17k", v(1 / (2 * 12), 1 / 24, 1e-12) and v(100e3 / 24, 4167, 1))
ok("12 con 3,9 kΩ: VH 0,94 V", v(2 * 12 * 3.9 / 100, 0.936, 1e-9))
R1, R2, VR, Vs = 2.2, 22, 2, 12
ok("13 VTM = 1,82 V", v(VR * R2 / (R1 + R2), 1.818, 0.001))
ok("13 VH = 2,18 V", v(2 * Vs * R1 / (R1 + R2), 2.182, 0.001))
ok("13 VT+ = 2,91 V, VT− = 0,73 V", v((VR * R2 + Vs * R1) / (R1 + R2), 2.909, 0.001) and v((VR * R2 - Vs * R1) / (R1 + R2), 0.727, 0.001))
ok("14 VTM = 3,03 V, VH = 0,3 V", v(3 * (1 + 1 / 100), 3.03, 1e-9) and v(2 * 15 * 1 / 100, 0.3, 1e-9))
ok("14 VT+ = 3,18 V, VT− = 2,88 V", v(3.03 + 0.15, 3.18, 1e-9) and v(3.03 - 0.15, 2.88, 1e-9))
ok("15 limite 5,4 V, vi = −0,54 V", v(4.7 + 0.7, 5.4, 1e-9) and v(-5.4 / 10, -0.54, 1e-9))
ok("15 vi = 0,3 V → −3 V; vi = −0,3 → +3 V; vi = −1 → +5,4 V", v(-10 * 0.3, -3, 1e-9) and min(10 * 1, 5.4) == 5.4)
ok("16 finestra 2-4 V", [5 if 2 < x < 4 else 0.2 for x in (1, 3, 5)] == [0.2, 5, 0.2])
ok("16 partitore VTH = 4 V da 12 V con R1 = 20k, R2 = 10k", v(12 * 10 / (20 + 10), 4, 1e-9))

falliti = [n for n, c in controlli if not c]
for n in falliti:
    print("FALLITO:", n)
print(f"{len(controlli) - len(falliti)}/{len(controlli)}")
raise SystemExit(1 if falliti else 0)
