"""Verifica con sympy le formule e gli esempi della spiegazione su integratore, derivatore, comparatori e trigger di
Schmitt (Mirandola vol. 2, pp. 255-273). Le funzioni di trasferimento si ricavano da Kirchhoff con guadagno A finito
e limite A -> oo; le soglie dei trigger dal partitore su v+ con vo = +-Vsat.
Uso: venv/bin/python -I integratore-schmitt/verifica.py (dalla radice del repo)"""
import sympy as sp

A, R, C, Rp, Rs, R1, R2, Vsat, VR, s, w, t = sp.symbols("A R C R_p R_s R_1 R_2 V_sat V_R s omega t", positive=True)
vi, vo, vm, z = sp.symbols("v_i v_o v_m z")
controlli = []


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def invertente(z1, z2):
    """G(s) = Vo/Vi dell'invertente con impedenze Z1 (ingresso) e Z2 (retroazione), op-amp a guadagno A -> oo."""
    sol = sp.solve([sp.Eq((vi - vm) / z1, (vm - vo) / z2), sp.Eq(vo, -A * vm)], [vo, vm], dict=True)[0]
    return sp.simplify(sp.limit(sol[vo] / vi, A, sp.oo))


def vicino(a, b, tolleranza):
    return abs(float(a) - float(b)) <= tolleranza


# 1-2 Integratore
zc = 1 / (s * C)
g_int = invertente(R, zc)
ok("6.26 integratore G(s) = -1/(sRC)", sp.simplify(g_int + 1 / (s * R * C)) == 0)
Vi = sp.symbols("V_i", positive=True)
vo_rampa = sp.inverse_laplace_transform(g_int * Vi / s, s, t)
ok("6.27 ingresso continuo -> rampa -Vi t/(RC)", sp.simplify(vo_rampa - (-Vi * t / (R * C)) * sp.Heaviside(t)) == 0)
ok("6.28 integratore |G(jw)| = 1/(wRC), fase +90", sp.simplify(g_int.subs(s, sp.I * w) - 1 / (-sp.I * w * R * C)) == 0
   and sp.arg(sp.simplify(g_int.subs({s: sp.I, R: 1, C: 1}))) == sp.pi / 2)
ok("integratore: G(j0) infinito", sp.limit(sp.Abs(1 / (w * R * C)), w, 0) == sp.oo)
x = sp.symbols("x", real=True)
ok("integrale del coseno = seno (in ritardo di 90 gradi rispetto al coseno)",
   sp.simplify(sp.integrate(sp.cos(x), x) - sp.sin(x)) == 0 and sp.simplify(sp.sin(x) - sp.cos(x - sp.pi / 2)) == 0)
z_par = 1 / (1 / Rp + s * C)
g_lim = invertente(R, z_par)
ok("6.29 integratore limitato G = -(Rp/R)/(1+jwRpC)", sp.simplify(g_lim + (Rp / R) / (1 + s * Rp * C)) == 0)
ok("integratore limitato: in continua -Rp/R", sp.simplify(g_lim.subs(s, 0) + Rp / R) == 0)
ok("6.30 polo in 1/(RpC)", sp.solve(sp.denom(sp.together(g_lim)).subs(s, z), z) == [-1 / (Rp * C)])
ok("limitato -> non limitato per w -> oo", sp.limit(g_lim / g_int, s, sp.oo) == 1)
fase_lim = lambda k: sp.N(sp.arg(g_lim.subs({s: sp.I * k / (Rp * C)}).subs({R: 1, Rp: 1, C: 1})) * 180 / sp.pi)
ok("fase integratore limitato: 180 -> 135 -> 90 gradi", vicino(fase_lim(1e-3), 180, 0.1) and vicino(fase_lim(1), 135, 1e-6)
   and vicino(fase_lim(1e3), 90, 0.1))

# 3 Esempio 11
ft11, R11, Rp11 = 500, 10e3, 56e3
C11 = 1 / (2 * sp.pi * Rp11 * ft11)
ok("es. 11: Rp/R = 5,6", vicino(Rp11 / R11, 5.6, 1e-9))
ok("es. 11: C = 5,7 nF", vicino(C11 * 1e9, 5.7, 0.05))
ok("es. 11: f_t = 500 Hz sta 20 volte sotto 10 kHz (almeno 10)", 10e3 / ft11 >= 10)
Vop = 1 * 25e-6 / (R11 * 5.7e-9)
ok("es. 11: Vop = 0,44 V (non mV)", vicino(Vop, 0.44, 0.005))

# 4-5 Derivatore
g_der = invertente(zc, R)
ok("6.32 derivatore G(s) = -sRC", sp.simplify(g_der + s * R * C) == 0)
ok("6.31 rampa -> costante -RC*pendenza", sp.simplify(sp.diff(-R * C * (Vi * t), t) + R * C * Vi) == 0)
g_derl = invertente(Rs + zc, R)
ok("6.35 derivatore limitato G = -jwRC/(1+jwRsC)", sp.simplify(g_derl + s * R * C / (1 + s * Rs * C)) == 0)
ok("derivatore limitato: alta frequenza -R/Rs", sp.simplify(sp.limit(g_derl, s, sp.oo) + R / Rs) == 0)
ok("6.36 polo in 1/(RsC)", sp.solve(sp.denom(sp.together(g_derl)).subs(s, z), z) == [-1 / (Rs * C)])
ok("limitato -> non limitato per w -> 0", sp.limit(g_derl / g_der, s, 0) == 1)
fase_der = lambda k: sp.N(sp.arg(g_derl.subs({s: sp.I * k / (Rs * C)}).subs({R: 1, Rs: 1, C: 1})) * 180 / sp.pi)
ok("fase derivatore limitato: -90 -> -135 -> -180 (cioè +180)", vicino(fase_der(1e-3), -90, 0.1)
   and vicino(fase_der(1), -135, 1e-6) and vicino(abs(fase_der(1e3)), 180, 0.1))
ok("derivata del seno = coseno", sp.diff(sp.sin(x), x) == sp.cos(x))

# 7 Esempio 12
Rs12, C12, R12 = 22e3, 1.5e-9, 47e3
ft12 = 1 / (2 * sp.pi * Rs12 * C12)
ok("es. 12: f_t = 4,8 kHz", vicino(ft12, 4.8e3, 30))
ok("es. 12: limite f_t/10 = 480 Hz", vicino(ft12 / 10, 480, 5))
ok("es. 12: pendenza 4 V / 0,01 s = 400 V/s", vicino(4 / 0.01, 400, 1e-9))
ok("es. 12: uscita -RC*400 = -28 mV", vicino(-R12 * C12 * 400, -0.028, 0.0005))
ok("es. 12: |Vo| = 2pi*300*RC*0,7 = 93 mVeff", vicino(2 * sp.pi * 300 * R12 * C12 * 0.7, 0.093, 0.001))
ok("es. 12: guadagno ad alta frequenza -R/Rs = -2,1", vicino(-R12 / Rs12, -2.1, 0.05))

# 9 Esempio 13 (comparatore)
ok("es. 13: VREF = 12*10/(10+30) = 3 V", vicino(12 * 10e3 / (10e3 + 30e3), 3, 1e-9))
Rpot = sp.symbols("R_pot", positive=True)
rp13 = sp.solve(sp.Eq((10e3 + Rpot) / (40e3 + Rpot) * 12, 5), Rpot)[0]
ok("es. 13: Rpot = 11,4 kOhm (libro 11,5)", vicino(rp13, 11.43e3, 10))
ok("es. 13: con 10 kOhm VREF max < 5 V", (10e3 + 10e3) / (50e3) * 12 < 5)

# 11 Esempio 14 (finestra)
ok("es. 14: VTL = 12*10/(50+10) = 2 V", vicino(12 * 10 / 60, 2, 1e-9))
ok("es. 14: VTH = 12*10/(20+10) = 4 V", vicino(12 * 10 / 30, 4, 1e-9))

# 13 Schmitt invertente a soglie simmetriche: v+ = vo R1/(R1+R2), commuta quando vi = v+
vp = lambda vout, vr=0: vout * R1 / (R1 + R2) + vr * R2 / (R1 + R2)
ok("6.37 VT+ = Vsat R1/(R1+R2)", sp.simplify(vp(Vsat) - Vsat * R1 / (R1 + R2)) == 0)
ok("6.38 VT- = -Vsat R1/(R1+R2)", sp.simplify(vp(-Vsat) + Vsat * R1 / (R1 + R2)) == 0)
ok("6.39 VH = 2 Vsat R1/(R1+R2)", sp.simplify(vp(Vsat) - vp(-Vsat) - 2 * Vsat * R1 / (R1 + R2)) == 0)

# 14 Invertente non simmetrico
ok("6.40 soglie con VR", sp.simplify(vp(Vsat, VR) - (Vsat * R1 + VR * R2) / (R1 + R2)) == 0)
ok("6.41 VTM = VR R2/(R1+R2)", sp.simplify((vp(Vsat, VR) + vp(-Vsat, VR)) / 2 - VR * R2 / (R1 + R2)) == 0)
ok("isteresi invariata con VR", sp.simplify(vp(Vsat, VR) - vp(-Vsat, VR) - 2 * Vsat * R1 / (R1 + R2)) == 0)
Vcc, Ra, Rb = sp.symbols("V_cc R_a R_b", positive=True)
# Thevenin del partitore Vcc - R1' - nodo - R1'' - massa
vn = sp.symbols("v_n")
ok("6.42 VR = Vcc R1''/(R1'+R1'') (nodo a vuoto)", sp.simplify(sp.solve(sp.Eq((Vcc - vn) / Ra, vn / Rb), vn)[0] - Vcc * Rb / (Ra + Rb)) == 0)
ok("6.43 R1 = R1'//R1'' (resistenza vista dal nodo)", sp.simplify(1 / (1 / Ra + 1 / Rb) - Ra * Rb / (Ra + Rb)) == 0)

# 15 Esempio 15
VR15 = 12 * 2.7 / (10 + 2.7)
R1_15 = 10 * 2.7 / (10 + 2.7)
VTM15 = VR15 * 27 / (R1_15 + 27)
VH15 = 2 * 12 * R1_15 / (R1_15 + 27)
ok("es. 15: VR = 2,5 V (2,55)", vicino(VR15, 2.55, 0.01))
ok("es. 15: R1 = 2,1 kOhm", vicino(R1_15, 2.13, 0.01))
ok("es. 15: VTM = 2,3 V (2,36)", vicino(VTM15, 2.36, 0.01))
ok("es. 15: VH = 1,7 V (1,75)", vicino(VH15, 1.75, 0.01))
ok("es. 15: soglie del libro 2,3 -+ 0,85 = 1,45 e 3,15", vicino(2.3 - 1.7 / 2, 1.45, 1e-9) and vicino(2.3 + 1.7 / 2, 3.15, 1e-9))
ok("es. 15: soglie senza arrotondare 1,49 e 3,24", vicino(VTM15 - VH15 / 2, 1.49, 0.01) and vicino(VTM15 + VH15 / 2, 3.24, 0.01))

# 16 Schmitt non invertente: v+ = vi R2/(R1+R2) + vo R1/(R1+R2) = 0 alla commutazione (v- = 0)
soglia = lambda vout, vr=0: sp.solve(sp.Eq(vi * R2 / (R1 + R2) + vout * R1 / (R1 + R2), vr), vi)[0]
ok("6.44 VT- = -Vsat R1/R2 (uscita alta)", sp.simplify(soglia(Vsat) + Vsat * R1 / R2) == 0)
ok("6.44 VT+ = +Vsat R1/R2 (uscita bassa)", sp.simplify(soglia(-Vsat) - Vsat * R1 / R2) == 0)
ok("6.45 VH = 2 Vsat R1/R2 (= formula del quaderno 23/11)",
   sp.simplify(soglia(-Vsat) - soglia(Vsat) - 2 * Vsat * R1 / R2) == 0)

# 17 Non invertente non simmetrico: v- = VR
ok("6.46 VTM = VR (1 + R1/R2)", sp.simplify((soglia(Vsat, VR) + soglia(-Vsat, VR)) / 2 - VR * (1 + R1 / R2)) == 0)
ok("isteresi invariata con VR (non invertente)", sp.simplify(soglia(-Vsat, VR) - soglia(Vsat, VR) - 2 * Vsat * R1 / R2) == 0)
Vs1, Vs2 = sp.symbols("V_s1 V_s2", positive=True)  # +Vs1 e -Vs2: saturazioni diverse
VTM17 = VR * (1 + R1 / R2)
ok("VT+ = VTM + Vs2 R1/R2 e VT- = VTM - Vs1 R1/R2 (formule separate)",
   sp.simplify(soglia(-Vs2, VR) - VTM17 - Vs2 * R1 / R2) == 0 and sp.simplify(soglia(Vs1, VR) - VTM17 + Vs1 * R1 / R2) == 0)
ok("VTM +- VH/2 vale solo con saturazione simmetrica",
   sp.simplify((soglia(-Vs2, VR) + soglia(Vs1, VR)) / 2 - VTM17 - (Vs2 - Vs1) * R1 / (2 * R2)) == 0
   and sp.simplify(((soglia(-Vs2, VR) + soglia(Vs1, VR)) / 2 - VTM17).subs(Vs2, Vs1)) == 0)
ok("es. 16: R1/R2 = 0,3/(2*15) = 0,01", vicino(0.3 / 30, 0.01, 1e-12))
ok("es. 16: VR = 3*100/101 = 2,97 V", vicino(3 * 100 / 101, 2.97, 0.005))
ok("es. 16: 15*10/(10+40) = 3 V", vicino(15 * 10 / 50, 3, 1e-9))

# 18 Limitatore
ok("6.47 limitatore lineare -R2/R1 (invertente)", sp.simplify(invertente(R1, R2) + R2 / R1) == 0)

for nome, esito in controlli:
    print(("ok  " if esito else "NO  ") + nome)
print(f"{sum(e for _, e in controlli)}/{len(controlli)}")
