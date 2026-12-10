"""Controlla i risultati numerici di esercizi.js/soluzioni.js e compila gli sketch delle soluzioni per Arduino Uno.
Uso: python3 -I lab-sistemi-arduino/verifica_esercizi.py (dalla radice del repo)"""
import glob
import os
import pathlib
import subprocess

QUI = pathlib.Path(__file__).parent
controlli = []


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def vicino(a, b, tol):
    return abs(a - b) <= tol


# 2 LED verde
r = (5 - 2.2) / 0.012
ok("E2 R = 233 Ω", vicino(r, 233.3, 0.1))
ok("E2 con 270 Ω: 10,4 mA", vicino((5 - 2.2) / 270 * 1000, 10.4, 0.05))
ok("E2 con 220 Ω: 12,7 mA < 20 mA", vicino((5 - 2.2) / 220 * 1000, 12.7, 0.05))
# 3 ADC
ok("E3 512 → 2,50 V", vicino(512 * 5 / 1023, 2.50, 0.005))
ok("E3 3,3 V → 675", round(3.3 / 5 * 1023) == 675)
ok("E3 passo 4,9 mV", vicino(5 / 1024 * 1000, 4.88, 0.005))
# 4 HC-SR04
ok("E4 1450 µs → 24,65 cm", vicino(0.017 * 1450, 24.65, 1e-9))
ok("E4 1,5 m → 8824 µs", round(150 / 0.017) == 8824)
ok("E4 35 °C → 353,1 m/s", vicino(331.4 + 0.62 * 35, 353.1, 0.01))
ok("E4 0 °C → 331,4 m/s; 1450 µs → 24,03 cm", vicino(331.4 / 20000 * 1450, 24.03, 0.005))
# 5 LDR
v_buio = 5 * 10e3 / (10e3 + 50e3)
ok("E5 LDR 50 kΩ: 0,83 V → 171", vicino(v_buio, 0.833, 0.001) and round(v_buio / 5 * 1023) == 171)
v_luce = 5 * 10e3 / (10e3 + 2e3)
ok("E5 LDR 2 kΩ: 4,17 V → 852,5 ≈ 852-853", vicino(v_luce, 4.17, 0.005) and vicino(v_luce / 5 * 1023, 852.5, 1e-9))
ok("E5 soglia 300 → R_LDR 24,1 kΩ", vicino(10e3 * (1023 / 300 - 1), 24.1e3, 50))
# 6 map
ok("E6 map(40, 10, 100, 50, 500) = 200", 50 + (40 - 10) * (500 - 50) // (100 - 10) == 200)
ok("E6 map(70, …) = 350", 50 + (70 - 10) * (500 - 50) // (100 - 10) == 350)
# 7 estensimetro
ok("E7 ΔR = 0,3675 Ω", vicino(350 * 2.1 * 500e-6, 0.3675, 1e-9))
ok("E7 ponte a 1/4: 1,31 mV", vicino(5 * 2.1 * 500e-6 / 4 * 1000, 1.3125, 1e-9))
ok("E7 ponte intero: 5,25 mV", vicino(5 * 2.1 * 500e-6 * 1000, 5.25, 1e-9))
ok("E7 ε = ΔL/L: 0,05 mm su 100 mm = 500 µε", vicino(0.05 / 100, 500e-6, 1e-12))
# 8 HX711
f = (92400 - 8400) / 200
ok("E8 FATTORE = 420", f == 420)
ok("E8 50400 → 100 g", (50400 - 8400) / f == 100)
ok("E8 8400 → 0 g", (8400 - 8400) / f == 0)
# 9 display
CIFRE = [0b0111111, 0b0000110, 0b1011011, 0b1001111, 0b1100110, 0b1101101, 0b1111101, 0b0000111, 0b1111111, 0b1101111]
seg = lambda c: "".join("abcdefg"[i] for i in range(7) if (CIFRE[c] >> i) & 1)
ok("E9 il 7 accende a b c", seg(7) == "abc")
ok("E9 il 4 = 0b1100110 = b c f g", CIFRE[4] == 0b1100110 and seg(4) == "bcfg")
ok("E9 il 3: d spento? no, acceso; e ed f spenti", seg(3) == "abcdg")
ok("E9 (0 + 9) % 10 = 9", (0 + 9) % 10 == 9)
ok("E9 corrente 8 con 220 Ω: 7 × 13,6 = 95 mA", vicino(7 * (5 - 2) / 220 * 1000, 95.5, 0.1))

# compilazione
cli = (glob.glob(os.path.expanduser("~/.local/share/flatpak/app/cc.arduino.IDE2/*/*/*/files/arduino-ide/resources/app/"
                                    "lib/backend/resources/arduino-cli")) or [None])[0]
if cli is None:
    ok("arduino-cli trovato", False)
else:
    for sketch in sorted((QUI / "sketch-soluzioni").iterdir()):
        r = subprocess.run([cli, "compile", "--fqbn", "arduino:avr:uno", str(sketch)], capture_output=True, text=True)
        ok(f"compila: {sketch.name}", r.returncode == 0)

falliti = [n for n, c in controlli if not c]
for n in falliti:
    print("FALLITO:", n)
print(f"{len(controlli) - len(falliti)}/{len(controlli)}")
raise SystemExit(1 if falliti else 0)
