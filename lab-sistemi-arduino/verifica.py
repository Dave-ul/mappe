"""Verifica la spiegazione del laboratorio di Sistemi (Arduino): conti dell'HC-SR04, del partitore del
fotoresistore, del LED e dell'ADC; codici del display a 7 segmenti; compilazione di tutti gli sketch per
Arduino Uno con l'arduino-cli dell'IDE (per lo sketch col DHT11 si usa un DHT.h finto: la libreria non è installata).
Uso: python3 -I lab-sistemi-arduino/verifica.py (dalla radice del repo)"""
import glob
import os
import pathlib
import re
import subprocess
import tempfile

QUI = pathlib.Path(__file__).parent
controlli = []


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def vicino(a, b, tol=0.01):
    return abs(a - b) <= tol


# ---------- HC-SR04 ----------
v = 340                              # m/s, come nella dispensa
cm_us = v * 100 / 1e6                # cm al microsecondo
ok("0,017 = velocità del suono 340 m/s in cm/us, divisa per 2", vicino(cm_us / 2, 0.017, 1e-9))
ok("343 m/s = 0,0343 cm/us", vicino(343 * 100 / 1e6, 0.0343, 1e-9))
ok("v = 331,4 + 0,62 t a 20 °C ≈ 343 m/s", vicino(331.4 + 0.62 * 20, 343.8, 0.01))
ok("GetSoundSpeed()/20000: da m/s a cm/us e diviso 2", vicino(343.8 / 20000, 343.8 * 100 / 1e6 / 2, 1e-12))
ok("2 cm ↔ eco di circa 118 us", vicino(2 / 0.017, 117.6, 0.1))
ok("400 cm ↔ eco di circa 23,5 ms (dentro 150 us-25 ms)", vicino(400 / 0.017 / 1000, 23.5, 0.05))
ok("eco di 38 ms senza ostacolo -> 646 cm, non 0", vicino(0.017 * 38000, 646, 0.5))
ok("timeout di 30000 us ↔ circa 5 m", vicino(0.017 * 30000, 510, 0.5))
ok("40 kHz: periodo 25 us, 8 impulsi = 200 us", 1e6 / 40000 == 25 and 8 * 25 == 200)
ok("lunghezza d'onda a 40 kHz ≈ 8,6 mm", vicino(343 / 40000 * 1000, 8.6, 0.05))
ok("map(10..100 cm -> 50..500 ms): 55 cm -> 275 ms", 50 + (55 - 10) * (500 - 50) // (100 - 10) == 275)

# ---------- ADC, fotoresistore, LED ----------
ok("ADC a 10 bit: 1024 livelli, 5 V/1024 ≈ 4,9 mV", 2 ** 10 == 1024 and vicino(5 / 1024 * 1000, 4.88, 0.01))
ok("soglia 300 ≈ 1,47 V", vicino(300 * 5 / 1023, 1.47, 0.01))


def v_a0(r_ldr, r=10e3):
    return 5 * r / (r + r_ldr)


ok("LDR 1 kΩ (luce): A0 = 4,55 V -> 930", vicino(v_a0(1e3), 4.55, 0.01) and round(v_a0(1e3) / 5 * 1023) == 930)
ok("LDR 100 kΩ (buio): A0 = 0,45 V -> 93", vicino(v_a0(100e3), 0.45, 0.01) and round(v_a0(100e3) / 5 * 1023) == 93)
ok("soglia 300 ↔ LDR di circa 24 kΩ", vicino(10e3 * (1023 / 300 - 1), 24.1e3, 100))
ok("isteresi: spegne sopra 330 ↔ LDR di circa 21 kΩ", vicino(10e3 * (1023 / 330 - 1), 21.0e3, 100))
ok("LED rosso: (5 − 2) V / 15 mA = 200 Ω -> 220 Ω", vicino((5 - 2) / 0.015, 200, 1e-9))
ok("con 220 Ω: 13,6 mA, sotto i 20 mA del pin", vicino((5 - 2) / 220 * 1000, 13.6, 0.05))
ok("7 segmenti accesi (8) con 220 Ω: 95 mA in tutto, sotto i 200 mA del chip", 7 * (5 - 2) / 220 < 0.2)

# ---------- display a 7 segmenti ----------
ino = (QUI / "sketch/display7_pulsante_led/display7_pulsante_led.ino").read_text()
codici = [int(b, 2) for b in re.findall(r"0b([01]{7})", ino)]
attesi = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"]
ok("10 codici nello sketch", len(codici) == 10)
ok("codici delle cifre 0-9 (bit 0 = a ... bit 6 = g)",
   all({"abcdefg"[i] for i in range(7) if (c >> i) & 1} == set(a) for c, a in zip(codici, attesi)))
ok("0 = 0x3F, 8 = 0x7F, 9 = 0x6F", codici[0] == 0x3F and codici[8] == 0x7F and codici[9] == 0x6F)
ok("conteggio (numero + 1) % 10 torna a 0 dopo 9", (9 + 1) % 10 == 0)

# ---------- estensimetro ----------
GF, eps, R0, VS = 2.0, 1e-3, 120.0, 5.0
ok("ΔR = GF·ε·R: 2 · 1000 µε · 120 Ω = 0,24 Ω", vicino(GF * eps * R0, 0.24, 1e-9))
r = R0 * (1 + GF * eps)
v_esatto = VS * (r / (r + R0) - 0.5)          # ponte a un quarto: un solo estensimetro attivo
ok("ponte a 1/4: Vout ≈ Vs·GF·ε/4 = 2,5 mV", vicino(v_esatto * 1000, 2.5, 0.01) and vicino(VS * GF * eps / 4 * 1000, 2.5, 1e-9))
ok("ponte intero (4 attivi): Vout = Vs·GF·ε = 10 mV", vicino(VS * GF * eps * 1000, 10, 1e-9))
ok("HX711 guadagno 128 con 5 V: fondo scala ±19,5 mV", vicino(0.5 * 5 / 128 * 1000, 19.5, 0.05))
ok("24 bit in complemento a 2: 0x800000 → −8388608", (0x800000 | 0xFF000000) - 2 ** 32 == -8388608)

# ---------- compilazione ----------
cli = (glob.glob(os.path.expanduser("~/.local/share/flatpak/app/cc.arduino.IDE2/*/*/*/files/arduino-ide/resources/app/"
                                    "lib/backend/resources/arduino-cli")) or [None])[0]
if cli is None:
    ok("arduino-cli trovato", False)
else:
    with tempfile.TemporaryDirectory() as tmp:
        stub = pathlib.Path(tmp) / "DHT"
        stub.mkdir()
        (stub / "DHT.h").write_text("#pragma once\n#define DHT11 11\nclass DHT { public: DHT(int, int) {} "
                                    "void begin() {} float readTemperature() { return 20.0; } };\n")
        for sketch in sorted((QUI / "sketch").iterdir()):
            r = subprocess.run([cli, "compile", "--fqbn", "arduino:avr:uno", "--libraries",
                                os.path.expanduser("~/.arduino15/libraries"), "--libraries", tmp, str(sketch)],
                               capture_output=True, text=True)
            ok(f"compila per Arduino Uno: {sketch.name}", r.returncode == 0)

falliti = [n for n, c in controlli if not c]
for n in falliti:
    print("FALLITO:", n)
print(f"{len(controlli) - len(falliti)}/{len(controlli)}")
raise SystemExit(1 if falliti else 0)
