"""Controlla i risultati di esercizi.js/soluzioni.js di TPSEE. Uso: python3 -I tpsee/verifica_esercizi.py"""
from math import pi, sqrt

controlli = []


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def v(a, b, tol=0.01):
    return abs(a - b) <= tol


rpm = lambda w: 60 * w / (2 * pi)
# 1 motore
Vg, R, k = 24, 2, 0.1
ok("1a ω0 = 240 rad/s, 2292 giri/min", v(Vg / k, 240, 1e-9) and v(rpm(240), 2291.8, 0.1))
ok("1b spunto 12 A, 1,2 Nm", v(Vg / R, 12, 1e-9) and v(k * Vg / R, 1.2, 1e-9))
I = 0.5 / k
w = (Vg - R * I) / k
ok("1c I = 5 A, ω = 140 rad/s, 1337 giri/min", v(I, 5, 1e-9) and v(w, 140, 1e-9) and v(rpm(w), 1336.9, 0.1))
ok("1d 120 W = 70 W + 50 W", v(Vg * I, 120, 1e-9) and v(0.5 * w, 70, 1e-9) and v(R * I ** 2, 50, 1e-9))
ok("1e Cme = 1,2 − 0,005 ω", v(k * Vg / R, 1.2, 1e-9) and v(k * k / R, 0.005, 1e-12))
ok("1e Cme(140) = 0,5", v(1.2 - 0.005 * 140, 0.5, 1e-9))
# 2 costanti
w0 = 2 * pi * 3000 / 60
ok("2 ω = 314,2 rad/s, ke = 0,0382", v(w0, 314.16, 0.01) and v(12 / w0, 0.0382, 0.0001))
ok("2 R = 12/4 = 3 Ω", 12 / 4 == 3)
ok("2 coppia di spunto 0,153 Nm", v(12 / w0 * 4, 0.153, 0.001))
# 3 PWM
ok("3 D = 25 %, 3 V", v(0.25 / 1, 0.25, 1e-12) and v(0.25 * 12, 3, 1e-9))
ok("3 analogWrite 64", round(0.25 * 255) == 64)
ok("3 map(512, 0, 1023, 0, 255) = 127", 512 * 255 // 1023 == 127)
# 4 passo-passo
ok("4 1,8°, 120 giri/min, mezzo passo 0,9°", v(360 / 200, 1.8, 1e-9) and v(60 * 400 / 200, 120, 1e-9) and v(360 / 400, 0.9, 1e-9))
ok("4 per 90° servono 50 passi", v(90 / 1.8, 50, 1e-9))
ok("4 per 300 giri/min f = 1000 Hz", v(300 * 200 / 60, 1000, 1e-9))
# 5 ADC
q = 5 / 1024
ok("5 q = 4,88 mV", v(q * 1000, 4.88, 0.005))
ok("5 1,25 V → 256", int(1.25 / q) == 256)
ok("5 N = 700 → 3,42 V", v(700 * q, 3.418, 0.001))
ok("5 12 bit: 1,22 mV", v(5 / 4096 * 1000, 1.22, 0.005))
# 6 TMP36
ok("6 25 °C → 0,75 V", v(0.5 + 0.01 * 25, 0.75, 1e-9))
ok("6 0,95 V → 45 °C", v(100 * 0.95 - 50, 45, 1e-9))
ok("6 N = 154 → 0,752 V → 25,2 °C", v(154 * q, 0.752, 0.001) and v(100 * 154 * q - 50, 25.2, 0.05))
ok("6 −10 °C → 0,4 V → N = 81", v(0.5 - 0.1, 0.4, 1e-9) and int(0.4 / q) == 81)
# 7 encoder
nD = 500
ok("7 α1 = 0,72°, 125 impulsi = 90°", v(360 / nD, 0.72, 1e-9) and v(125 * 0.72, 90, 1e-9))
ok("7 10 kHz → 1200 giri/min", v(10e3 / nD * 60, 1200, 1e-9))
ok("7 v = 3,77 m/s", v(pi * 0.06 * 1200 / 60, 3.77, 0.005))
ok("7 si = 0,377 mm", v(pi * 60 / nD, 0.377, 0.001))
# 8 Gray
gray = lambda b: b ^ (b >> 1)


def da_gray(g):
    b = 0
    while g:
        b ^= g
        g >>= 1
    return b


ok("8 5 → Gray 0111", gray(5) == 0b0111)
ok("8 6 → Gray 0101", gray(6) == 0b0101)
ok("8 Gray 1101 → 1001 (9)", da_gray(0b1101) == 9)
ok("8 Gray 0100 → 0111 (7)", da_gray(0b0100) == 7)
ok("8 8 bit: 360/256 = 1,41°", v(360 / 256, 1.406, 0.001))
ok("8 7 → 8 in binario cambiano 4 bit, in Gray 1", bin(7 ^ 8).count("1") == 4 and bin(gray(7) ^ gray(8)).count("1") == 1)
# 9 SCR
ok("9 230 Veff → 325 V", v(230 * sqrt(2), 325.3, 0.1))

falliti = [n for n, c in controlli if not c]
for n in falliti:
    print("FALLITO:", n)
print(f"{len(controlli) - len(falliti)}/{len(controlli)}")
raise SystemExit(1 if falliti else 0)
