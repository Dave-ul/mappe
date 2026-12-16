"""Verifica con sympy le formule del primo foglio di TPSEE (motore in c.c. a regime e dinamico, esercizi p. 289)
e le basi (Ohm, partitore, LED) usate solo nella spiegazione."""
import sympy as sp

VA, RA, IA, KE, Kme, w, C, Cr = sp.symbols("V_A R_A I_A K_E K_me omega C C_r", positive=True)

controlli = []

def ok(nome, cond):
    controlli.append((nome, bool(cond)))

# Sistema degli appunti: maglia a regime + coppia
maglia = sp.Eq(VA - RA * IA - KE * w, 0)
coppia = sp.Eq(C, Kme * IA)
sol = sp.solve([maglia, coppia], [IA, C], dict=True)[0]

# Caratteristica meccanica: C = Kme*VA/RA - Kme*KE/RA * w
ok("caratteristica C(omega)", sp.simplify(sol[C] - (Kme * VA / RA - Kme * KE / RA * w)) == 0)
ok("corrente I_A = (V_A - K_E w)/R_A", sp.simplify(sol[IA] - (VA - KE * w) / RA) == 0)
# Retta: pendenza indipendente da V_A (rette parallele), intercetta che cresce con V_A
ok("pendenza -Kme*KE/RA", sp.simplify(sp.diff(sol[C], w) + Kme * KE / RA) == 0)
ok("pendenza non dipende da V_A", sp.diff(sp.diff(sol[C], w), VA) == 0)
# Intercette
ok("spunto omega=0", sp.simplify(sol[C].subs(w, 0) - Kme * VA / RA) == 0)
ok("a vuoto C=0", sp.simplify(sp.solve(sp.Eq(sol[C], 0), w)[0] - VA / KE) == 0)
ok("rotore bloccato I_A=V_A/R_A", sp.simplify(sol[IA].subs(w, 0) - VA / RA) == 0)
# Punto di lavoro con coppia resistente C_r: omega = (V_A - R_A C_r/Kme)/K_E
wl = sp.solve(sp.Eq(sol[C], Cr), w)[0]
ok("punto di lavoro", sp.simplify(wl - (VA - RA * Cr / Kme) / KE) == 0)
ok("V_A cresce -> omega cresce", sp.diff(wl, VA).is_positive)
ok("C_r cresce -> omega cala", sp.diff(wl, Cr).is_negative)
# Errore del quaderno (26-11-10 Motore cc p4): Kme*V_g/R_A al posto di Kme*V_A/R_A
Vg = KE * w
ok("versione del quaderno diversa", sp.simplify((Kme * Vg / RA - Kme * KE / RA * w) - sol[C]) != 0)

# Bilancio di potenza (spiegazione): V_g*I_A = C*omega  =>  K_E = K_me
ok("bilancio di potenza K_E = K_me", sp.simplify((KE * w * IA - Kme * IA * w).subs(Kme, KE)) == 0)

# Esempi numerici della spiegazione: R_A = 2 ohm, K_E = K_me = 0,1
num = {RA: 2, KE: sp.Rational(1, 10), Kme: sp.Rational(1, 10)}
Cn = sol[C].subs(num)
ok("24 V: omega0 = 240 rad/s", sp.solve(sp.Eq(Cn.subs(VA, 24), 0), w)[0] == 240)
ok("24 V: spunto 1,2 N m", Cn.subs({VA: 24, w: 0}) == sp.Rational(12, 10))
ok("24 V: I spunto 12 A", sol[IA].subs(num).subs({VA: 24, w: 0}) == 12)
ok("C_r = 0,3: I_A = 3 A", sp.solve(sp.Eq(coppia.rhs.subs(num), sp.Rational(3, 10)), IA)[0] == 3)
for v, atteso in [(24, 180), (10, 40)]:
    ok(f"C_r = 0,3, {v} V: omega = {atteso}", wl.subs(num).subs({VA: v, Cr: sp.Rational(3, 10)}) == atteso)
ok("2 V: spunto 0,1 < 0,3, non parte", Cn.subs({VA: 2, w: 0}) == sp.Rational(1, 10))

# --- Basi (lavagna 3/11, Motore cc 10/11 p1) ---
V, R1, R2, I = sp.symbols("V R_1 R_2 I", positive=True)
Is = sp.solve(sp.Eq(V - R1 * I - R2 * I, 0), I)[0]
ok("serie: I = V/(R1+R2)", sp.simplify(Is - V / (R1 + R2)) == 0)
ok("partitore: V_R1 = V R1/(R1+R2)", sp.simplify(R1 * Is - V * R1 / (R1 + R2)) == 0)
ok("partitore: V_R1 + V_R2 = V", sp.simplify(R1 * Is + R2 * Is - V) == 0)
k = 10**3
for v, vr2, vr1 in [(5, sp.Rational(35, 10), sp.Rational(15, 10)), (10, 7, 3), (24, sp.Rational(168, 10), sp.Rational(72, 10))]:
    sub = {V: v, R1: 3 * k, R2: 7 * k}
    ok(f"partitore 3k/7k a {v} V: {vr2} e {vr1}", (R2 * Is).subs(sub) == vr2 and (R1 * Is).subs(sub) == vr1)
ok("errore quaderno: 5 V / 10 kΩ = 0,5 mA, non 0,2", sp.Rational(5, 10 * k) == sp.Rational(5, 10**4) != sp.Rational(2, 10**4))
ok("10 V / 10 kΩ = 1 mA", sp.Rational(10, 10 * k) == sp.Rational(1, k))
ok("24 V / 10 kΩ = 2,4 mA", sp.Rational(24, 10 * k) == sp.Rational(24, 10**4))
ok("Ohm: 5 V / 1 kΩ = 5 mA", sp.Rational(5, k) == 5 * sp.Rational(1, k))
ok("Ohm: 12 V / 2 MΩ = 6 µA", sp.Rational(12, 2 * 10**6) == 6 * sp.Rational(1, 10**6))
ok("prefissi: 10^12 = 10^6 * 10^6 = 10^3 G", 10**12 == 10**6 * 10**6 == 10**3 * 10**9)
ok("prefissi: 1/1000 = 10^-3", sp.Rational(1, 1000) == sp.Integer(10)**-3)
# LED: R = (V - V_AK)/I_LED, esempio 5 V, 2 V, 30 mA -> 100 ohm; 20 mA -> 150 ohm
VAK, IL = sp.symbols("V_AK I_LED", positive=True)
Rled = sp.solve(sp.Eq(V - R1 * IL - VAK, 0), R1)[0]
ok("LED: R = (V - V_AK)/I", sp.simplify(Rled - (V - VAK) / IL) == 0)
ok("LED 5 V, 2 V, 30 mA: 100 Ω", Rled.subs({V: 5, VAK: 2, IL: sp.Rational(30, k)}) == 100)
ok("LED 5 V, 2 V, 20 mA: 150 Ω", Rled.subs({V: 5, VAK: 2, IL: sp.Rational(20, k)}) == 150)
# Corrente come flusso di carica: 1 A = 1 C/s ≈ 6,24e18 elettroni al secondo
ok("1 C / 1,602e-19 C ≈ 6,24e18 elettroni", abs(1 / 1.602e-19 - 6.24e18) / 6.24e18 < 1e-3)

# Formule inverse (spiegazione 2026-11-20, nota Motore cc del 12/11 p. 6): X*Y = Z -> Y = Z/X
ok("inversa: I_A = C/K_me", sp.solve(coppia.subs(C, Cr), IA)[0] == Cr / Kme)
ok("inversa: omega = (V_A - R_A I_A)/K_E", sp.simplify(sp.solve(maglia, w)[0] - (VA - RA * IA) / KE) == 0)
ok("inversa: R = V/I", sp.solve(sp.Eq(V, R1 * I), R1)[0] == V / I)
# Partitore passo per passo a 10 V: 1 mA, 3 V e 7 V, somma 10 V
sub10 = {V: 10, R1: 3 * k, R2: 7 * k}
ok("10 V: V_R1 = 3 V, V_R2 = 7 V, somma 10", (R1 * Is).subs(sub10) == 3 and (R2 * Is).subs(sub10) == 7)

def vicino(a, b, tol=5e-3):
    return abs(float(a) - float(b)) <= tol * max(1, abs(float(b)))


# --- Motore in c.c. dinamico ---
s = sp.symbols("s")
R, L, ke, kme, katt, J = sp.symbols("R L k_e k_me k_att J", positive=True)
Vg, I, W, Cres = sp.symbols("V_g I omega C_res")
el = sp.Eq(Vg - R * I - s * L * I - ke * W, 0)
mec = sp.Eq(kme * I - Cres - katt * W - s * J * W, 0)
sol = sp.solve([el, mec], [I, W], dict=True)[0]
ok("I(s) = (V_g - k_e w)/(R + sL)", sp.simplify(sp.solve(el, I)[0] - (Vg - ke * W) / (R + s * L)) == 0)
ok("w(s) = (k_me I - C_res)/(k_att + sJ)", sp.simplify(sp.solve(mec, W)[0] - (kme * I - Cres) / (katt + s * J)) == 0)
G = sp.simplify(sol[W].subs(Cres, 0) / Vg)
ok("w/V_g = k_me/((R+sL)(k_att+sJ)+k_e k_me)", sp.simplify(G - kme / ((R + s * L) * (katt + s * J) + ke * kme)) == 0)
ok("denominatore di grado 2 in s", sp.degree(sp.denom(sp.together(G)), s) == 2)
# a regime (s = 0) e senza attrito: w = V_g/k_e, come a vuoto nel foglio 1
ok("s=0, k_att=0: w = V_g/k_e", sp.simplify(G.subs({s: 0, katt: 0}) * Vg - Vg / ke) == 0)
# regime del modello completo: I = (V_g - k_e w)/R, coppia motrice = C_res + k_att w
ok("s=0: I = (V_g - k_e w)/R", sp.simplify(sp.solve(el.subs(s, 0), I)[0] - (Vg - ke * W) / R) == 0)

# es. 1 p. 289: R = 4, 24 V; bloccato 2 Nm e 4 A; libero 1200 giri/min e 0,2 A
k_me1 = sp.Rational(2) / 4
ok("es. 1: k_me = 0,5 Nm/A", k_me1 == sp.Rational(1, 2))
Catt1 = k_me1 * sp.Rational(2, 10)
ok("es. 1: C_att = 0,1 Nm", Catt1 == sp.Rational(1, 10))
ok("es. 1: k_att = 8,33e-5 Nm/(giri/min)", vicino(Catt1 / 1200, 8.333e-5, 1e-3))
e1 = 24 - 4 * sp.Rational(2, 10)
ok("es. 1: e = 23,2 V", e1 == sp.Rational(232, 10))
ok("es. 1: k_e = 0,0193 V/(giri/min)", vicino(e1 / 1200, 0.01933, 1e-3))
# es. 2 p. 289 (soluzione nella spiegazione): 24 V, R = 5; bloccato 10 Nm; 500 giri/min -> 0,5 Nm; C_res = 4 Nm
I_bl = sp.Rational(24, 5)
k_me2 = 10 / I_bl
ok("es. 2: I bloccato 4,8 A, k_me = 2,083", I_bl == sp.Rational(24, 5) and vicino(k_me2, 2.0833, 1e-3))
pend = (10 - sp.Rational(1, 2)) / 500
ok("es. 2: pendenza 0,019 Nm/(giri/min)", pend == sp.Rational(19, 1000))
n2 = (10 - 4) / pend
ok("es. 2: n = 315,8 giri/min", vicino(n2, 315.8, 1e-3))
I2 = 4 / k_me2
ok("es. 2: I = 1,92 A", vicino(I2, 1.92, 1e-3))
k_e2 = pend * 5 / k_me2
ok("es. 2: k_e = 0,0456 V/(giri/min)", vicino(k_e2, 0.0456, 1e-3))
ok("es. 2: controllo con la maglia I = (24 - k_e n)/R", vicino((24 - k_e2 * n2) / 5, I2, 1e-6))

# --- Dispense Classroom (2026-11-25): L298 con PWM, passo-passo, A/D, TMP36, codice Gray ---
# §17 PWM: potenziometro a metà -> map(512, 0, 1023, 0, 255) = 127 (divisione intera di Arduino)
x_pwm = 512 * 255 // 1023
ok("PWM: map(512) = 127", x_pwm == 127)
ok("PWM: D ~ 0,5 e V_media ~ 6 V a 12 V", vicino(sp.Rational(x_pwm, 255), 0.498, 1e-2) and vicino(sp.Rational(x_pwm, 255) * 12, 5.98, 1e-2))
# §18 passo-passo: 48 passi/giro, delay 10 ms tra le fasi
ok("passo: 360/48 = 7,5 gradi", sp.Rational(360, 48) == sp.Rational(15, 2))
ok("passo: 200 passi -> 1,8 gradi", sp.Rational(360, 200) == sp.Rational(9, 5))
f_passi = 1 / sp.Rational(10, 1000)
ok("passo: 100 passi/s -> 125 giri/min", f_passi == 100 and 60 * f_passi / 48 == 125)
# §20 A/D a 10 bit, 5 V: q = 4,88 mV; 1,75 V -> 358 = 0101100110 = 166H
q = sp.Rational(5, 1024)
ok("A/D: q = 4,88 mV", vicino(q * 1000, 4.88, 1e-3))
N = int(sp.floor(sp.Rational(175, 100) / q))
ok("A/D: N(1,75 V) = 358", N == 358 and vicino(sp.Rational(175, 100) / q, 358.4, 1e-3))
ok("A/D: 358 = 0101100110 = 166H", format(N, "010b") == "0101100110" and format(N, "X") == "166")
ok("A/D: 256+64+32+4+2 = 358", 256 + 64 + 32 + 4 + 2 == 358)
ok("A/D: 358 q = 1,747 V", vicino(N * q, 1.748, 1e-3))
# §21 TMP36: V = 0,5 + 0,01 T  <->  T = 100 V - 50
Tt, Vt = sp.symbols("T V")
ok("TMP36: retta inversa T = 100 V - 50", sp.simplify(sp.solve(sp.Eq(Vt, sp.Rational(1, 2) + Tt / 100), Tt)[0] - (100 * Vt - 50)) == 0)
T36 = lambda v: 100 * v - 50
ok("TMP36: 1 V -> 50 C, 0,55 V -> 5 C, 0,75 V -> 25 C", T36(1) == 50 and T36(sp.Rational(55, 100)) == 5 and T36(sp.Rational(3, 4)) == 25)
ok("TMP36: -40 C -> 0,1 V, 125 C -> 1,75 V", sp.Rational(1, 2) + sp.Rational(-40, 100) == sp.Rational(1, 10) and sp.Rational(1, 2) + sp.Rational(125, 100) == sp.Rational(7, 4))
ok("TMP36: N = 154 -> 0,752 V -> 25,2 C", vicino(154 * q, 0.752, 1e-3) and vicino(T36(154 * q), 25.2, 1e-3))
ok("TMP36: risoluzione 0,49 C, con guadagno 2 0,24 C", vicino(q / sp.Rational(1, 100), 0.488, 1e-2) and vicino(q / sp.Rational(2, 100), 0.244, 1e-2))
ok("TMP36: con guadagno 2 l'uscita resta sotto 5 V (3,5 V)", 2 * sp.Rational(7, 4) == sp.Rational(7, 2) and 2 * sp.Rational(7, 4) < 5)
ok("1023 e 1024 differiscono dello 0,1%", vicino(sp.Rational(1024, 1023) - 1, 0.000978, 1e-2))
# §25 codice Gray
gray = lambda b: b ^ (b >> 1)
def da_gray(g):
    b = 0
    while g:
        b ^= g
        g >>= 1
    return b
ok("Gray 3 bit: 000 001 011 010 110 111 101 100", [format(gray(i), "03b") for i in range(8)] == ["000", "001", "011", "010", "110", "111", "101", "100"])
ok("Gray: cambia un bit solo, anche da 7 a 0", all(bin(gray(i) ^ gray((i + 1) % 8)).count("1") == 1 for i in range(8)))
ok("binario 0110 -> Gray 0101", format(gray(0b0110), "04b") == "0101")
ok("Gray 101011 -> binario 110010", format(da_gray(0b101011), "06b") == "110010")
ok("da 3 a 4: tre bit in binario, uno in Gray (010 -> 110)", bin(3 ^ 4).count("1") == 3 and format(gray(3), "03b") == "010" and format(gray(4), "03b") == "110")
# §24 verso: con A in anticipo di T/4 su B, quando A cambia, B ha ancora il valore vecchio -> A e B diversi
def onda(t, ritardo):
    return 1 if ((t - ritardo) % 4) < 2 else 0
fronti_A = [t for t in range(1, 8) if onda(t, 0) != onda(t - 1, 0)]
ok("A in anticipo: a ogni cambio di A, A e B sono diversi", all(onda(t, 0) != onda(t, 1) for t in fronti_A))
ok("B in anticipo: a ogni cambio di A, A e B sono uguali", all(onda(t, 0) == onda(t, -1) for t in fronti_A))

# aggiunte alla mappa del 2026-12-09
import math
ok("PWM: x = 255 -> D = 1, x = 128 -> V_media ~ 6 V con 12 V", abs(128 / 255 * 12 - 6.02) < 0.01)
ok("passo-passo: 200 passi -> 1,8 gradi", 360 / 200 == 1.8)
ok("passo-passo: 400 passi/s su 200 -> 120 giri/min", 60 * 400 / 200 == 120)
ok("A/D: 5 V / 1024 = 4,88 mV", round(5 / 1024 * 1000, 2) == 4.88)
ok("A/D: 2,5 V -> N = 512", int(2.5 / (5 / 1024)) == 512)
ok("TMP36: T = 100 V - 50 inversa di V = 0,5 + 0,01 T", all(abs(100 * (0.5 + 0.01 * t) - 50 - t) < 1e-9 for t in (-40, 0, 25, 125)))
ok("TMP36: -40 -> 0,1 V, 125 -> 1,75 V", abs(0.5 + 0.01 * -40 - 0.1) < 1e-9 and abs(0.5 + 0.01 * 125 - 1.75) < 1e-9)
area = lambda a: sum(math.sin(a + (math.pi - a) * (i + 0.5) / 10000) for i in range(10000)) * (math.pi - a) / 10000
ok("SCR: area della semionda da alfa a pi = 1 + cos alfa", all(abs(area(a) - (1 + math.cos(a))) < 1e-6 for a in (0, 1, 2, 3)))
ok("rete: 220 * sqrt 2 ~ 311 V, T = 20 ms", round(220 * math.sqrt(2)) == 311 and 1 / 50 == 0.02)
# Aggiunta della mappa del 2026-12-09: serie (la retta q - m omega è già controllata in alto).
V, R1, R2 = sp.symbols("V R1 R2", positive=True)
ok("serie: I = V/(R1+R2), V_R1 = R1 I", sp.simplify(R1 * V / (R1 + R2) - V * R1 / (R1 + R2)) == 0)
ok("n = 60 omega / 2 pi inversa di omega = 2 pi n / 60", abs(60 * (2 * math.pi * 1500 / 60) / (2 * math.pi) - 1500) < 1e-9)

# Spiegazione completa del 2026-12-15: esempi nuovi (tiristori, dinamo, Hall, encoder, timer, capacitivi, spira).
ok("SCR: t_ON = t_d + t_r = 1 + 2 = 3 µs", 1 + 2 == 3)
ok("SCR: I_CJ = 20 pF * 50 V/µs = 1 mA", vicino(20e-12 * 50e6, 1e-3, 1e-9))
ok("TRIAC: P_M = 220 * 5 = 1100 W, con un SCR 550 W", 220 * 5 == 1100 and 1100 / 2 == 550)
ok("SCR: P_M = V_Max I_Max / 2 = V_eff I_eff", vicino(math.sqrt(2) * 220 * math.sqrt(2) * 5 / 2, 1100, 1e-9))
ok("dinamo: k_e = 60/1000 = 0,06", 60 / 1000 == 0.06)
ok("dinamo: 2500 giri/min -> 150 V, 9 V -> 150 giri/min", vicino(0.06 * 2500, 150, 1e-9) and vicino(9 / 0.06, 150, 1e-9))
ok("dinamo: 950 g cm^2 = 9,5e-5 kg m^2", vicino(950e-3 * 1e-4, 9.5e-5, 1e-12))
ok("Lorentz: 1,6e-19 * 10 * 0,5 = 8e-19 N", vicino(1.6e-19 * 10 * 0.5, 8e-19, 1e-24))
ok("Lorentz a 30 gradi: 4e-19 N", vicino(1.6e-19 * 10 * 0.5 * math.sin(math.radians(30)), 4e-19, 1e-24))
m36, n36 = sp.symbols("m n")
s36 = sp.solve([sp.Eq(m36 * sp.Rational(1, 10) + n36, -40), sp.Eq(m36 * sp.Rational(7, 4) + n36, 125)], [m36, n36])
ok("TMP36: retta per (0,1 V; -40) e (1,75 V; 125): m = 100, n = -50", s36[m36] == 100 and s36[n36] == -50)
ok("encoder es. 6: 360/30 = 12 gradi, 10 impulsi = 120", 360 / 30 == 12 and 10 * 12 == 120)
ok("encoder es. 7: 200/60 giri/s = 200 giri/min", vicino(200 / 60 * 60, 200, 1e-9))
ok("encoder es. 8: x = 2,6 mm, v = 3,71 m/s, n = 1418 giri/min", vicino(math.pi * 5 / 60, 0.26, 1e-2) and vicino(2.6e-3 / 700e-6, 3.71, 2e-3) and abs(60 * 2.6e-3 / 700e-6 / (math.pi * 0.05) - 1418) < 1)
ok("encoder es. 8 senza arrotondare: 3,74 m/s e 1429 giri/min", vicino(math.pi * 0.05 / 60 / 700e-6, 3.74, 1e-3) and round(1 / 700e-6) == 1429)
ok("encoder es. 9: pi 0,45 = 1,413 m; v = 0,035 f m/s = 0,127 f km/h", vicino(math.pi * 0.45, 1.4137, 1e-3) and vicino(math.pi * 0.45 / 40, 0.0353, 1e-2) and vicino(math.pi * 0.45 / 40 * 3.6, 0.127, 1e-2))
ok("encoder es. 10: s_i = 1,374 cm, 135 impulsi = 185,5 cm", vicino(math.pi * 35 / 80, 1.374, 1e-3) and abs(135 * 1.374 - 185.5) < 0.05)
ok("encoder es. 11: n = 700 giri/min, v = 23,8 m/s ~ 86 km/h", vicino(700 / 60 * 60, 700, 1e-9) and vicino(math.pi * 0.65 * 700 / 60, 23.8, 1e-2) and round(math.pi * 0.65 * 700 / 60 * 3.6) == 86)
import re, pathlib as _pl
_righe = re.findall(r'\["(\d+)", "([01]{4})", "([01]{4})", "(\d+)", "([01]{4})", "([01]{4})"\]', (_pl.Path(__file__).parent / "parti/d_encoder.js").read_text())
_tab = [(int(r[0]), r[1], r[2]) for r in _righe] + [(int(r[3]), r[4], r[5]) for r in _righe]
ok("tabella dec/Gray/binario 0-15 della spiegazione", len(_tab) == 16 and all(format(gray(d), "04b") == g and format(d, "04b") == b for d, g, b in _tab))
ok("Gray 4 bit: un solo bit cambia, anche da 15 a 0", all(bin(gray(i) ^ gray((i + 1) % 16)).count("1") == 1 for i in range(16)))
ok("Gray 101011 -> 110010 = 50", da_gray(0b101011) == 50)
ok("PWM: 31250/64 = 488 Hz, 62500/64 = 976 Hz", int(31250 / 64) == 488 and int(62500 / 64) == 976)
ok("PWM: pin 9 divisore 1 -> 31250 Hz, divisore 8 -> 3906 Hz", 31250 / 1 == 31250 and round(31250 / 8) == 3906)
ok("TimerOne: periodo massimo ~ 8,39 s", vicino(65536 * 2 * 1024 / 16e6, 8.388, 1e-3))
ok("passo-passo: 360/48 = 7,5 e 360/7,5 = 48", 360 / 48 == 7.5 and 360 / 7.5 == 48)
ok("Stepper: 60 giri/min * 200 / 60 = 200 passi/s, 5 ms a passo", 60 * 200 / 60 == 200 and vicino(1 / 200, 5e-3, 1e-12))
ok("capacitivo: 8,85e-12 * 1e-4 / 1e-3 = 0,885 pF", vicino(8.85e-12 * 1e-4 / 1e-3, 0.885e-12, 1e-9))
ok("capacitivo: d dimezzata -> 1,77 pF", vicino(8.85e-12 * 1e-4 / 0.5e-3, 1.77e-12, 1e-9))
al, B, l, r = sp.symbols("alpha B l r", positive=True)
PhiMax = B * l * 2 * r
ok("spira: Phi_C = Phi_CMax sen alfa (0 a 0, max a 90 gradi)", PhiMax * sp.sin(0) == 0 and PhiMax * sp.sin(sp.pi / 2) == PhiMax)
ok("spira: 0,5 * 0,1 * 2 * 0,02 = 2e-3 Wb, a 30 gradi 1e-3 Wb", vicino(0.5 * 0.1 * 2 * 0.02, 2e-3, 1e-9) and vicino(2e-3 * math.sin(math.radians(30)), 1e-3, 1e-9))
t, w0 = sp.symbols("t omega", positive=True)
ok("spira: f.e.m. = -dPhi/dt ha la stessa pulsazione omega", sp.simplify(-sp.diff(PhiMax * sp.sin(w0 * t), t) + PhiMax * w0 * sp.cos(w0 * t)) == 0)

for nome, esito in controlli:
    print(("OK  " if esito else "NO  ") + nome)
print(f"{sum(e for _, e in controlli)}/{len(controlli)}")
