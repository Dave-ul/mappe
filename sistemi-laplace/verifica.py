"""Verifica con sympy le formule della mappa su Laplace e funzioni di trasferimento (libro, Moduli G e H1)."""
import sympy as sp

controlli = []


def ok(nome, cond):
    controlli.append((nome, bool(cond)))


def uguali(a, b):
    return sp.simplify(sp.expand(a - b)) == 0


s, t = sp.symbols("s t", positive=True)
w, k, a, tau, E, C, R, L, q, h0, hi = sp.symbols("omega k a tau E C R L q h_0 h_i", positive=True)
A = sp.symbols("A")
TRAPPOLE = dict(noconds=True)


def lap(f):
    return sp.laplace_transform(f, t, s, **TRAPPOLE)


def ilap(F):
    return sp.simplify(sp.inverse_laplace_transform(F, s, t).subs(sp.Heaviside(t), 1))


# Tabella minima
ok("L{1} = 1/s", uguali(lap(sp.Integer(1)), 1 / s))
ok("L{t} = 1/s^2", uguali(lap(t), 1 / s**2))
for n in range(2, 6):
    ok(f"L{{t^{n}}} = n!/s^(n+1)", uguali(lap(t**n), sp.factorial(n) / s ** (n + 1)))
treale = sp.symbols("t", real=True)  # con t positivo sympy esclude l'impulso in t = 0
ok("L{delta} = 1", sp.laplace_transform(sp.DiracDelta(treale), treale, s, noconds=True) == 1)
ok("L{sin wt}", uguali(lap(sp.sin(w * t)), w / (s**2 + w**2)))
ok("L{cos wt}", uguali(lap(sp.cos(w * t)), s / (s**2 + w**2)))

# Eulero
al = sp.symbols("alpha", real=True)
ok("Eulero sin", uguali(sp.expand_complex((sp.exp(sp.I * al) - sp.exp(-sp.I * al)) / (2 * sp.I)), sp.sin(al)))
ok("Eulero cos", uguali(sp.expand_complex((sp.exp(sp.I * al) + sp.exp(-sp.I * al)) / 2), sp.cos(al)))
# Aggiunte della mappa del 2026-12-09: t^2 (già nel ciclo), e^(kt), e^(±j alpha).
kk = sp.symbols("k", negative=True)
ok("L{e^(kt)} = 1/(s-k)", uguali(lap(sp.exp(kk * t)), 1 / (s - kk)))
ok("Eulero e^(±j alpha) = cos ± j sin", all(uguali(sp.expand_complex(sp.exp(z * sp.I * al)), sp.cos(al) + z * sp.I * sp.sin(al)) for z in (1, -1)))


# Teoremi, su funzioni di prova
f = sp.cos(2 * t) + t
F = lap(f)
ok("linearità", uguali(lap(3 * sp.sin(t) + 5 * t), 3 * lap(sp.sin(t)) + 5 * lap(t)))
ok("traslazione in s", uguali(lap(t**2 * sp.exp(-3 * t)), lap(t**2).subs(s, s + 3)))
ritardo = sp.laplace_transform((t - 2) * sp.Heaviside(t - 2), t, s, noconds=True)
ok("ritardo", uguali(ritardo, sp.exp(-2 * s) * lap(t)))
ok("derivata", uguali(lap(sp.diff(f, t)), s * F - f.subs(t, 0)))
ok("derivata seconda", uguali(lap(sp.diff(f, t, 2)), s**2 * F - s * f.subs(t, 0) - sp.diff(f, t).subs(t, 0)))
x = sp.symbols("x", positive=True)
ok("integrale", uguali(lap(sp.integrate(f.subs(t, x), (x, 0, t))), F / s))
ok("per t", uguali(lap(t * sp.sin(w * t)), -sp.diff(lap(sp.sin(w * t)), s)))
g = 1 - sp.exp(-t)
ok("valore finale", sp.limit(s * lap(g), s, 0) == sp.limit(g, t, sp.oo))
h = sp.exp(-t)
ok("valore iniziale", sp.limit(s * lap(h), s, sp.oo) == sp.limit(h, t, 0))

# Antitrasformata: residui
U = (s + 2) / ((s + 1) * (s + 3))
ok("residui poli semplici", sp.simplify((U * (s + 1)).subs(s, -1)) == sp.Rational(1, 2)
   and sp.simplify((U * (s + 3)).subs(s, -3)) == sp.Rational(1, 2))
U2 = (2 + s) / ((s + 1) ** 2 * s)
Amax = sp.simplify((U2 * (s + 1) ** 2).subs(s, -1))
A1 = sp.simplify(sp.diff(sp.simplify(U2 * (s + 1) ** 2), s, 1).subs(s, -1) / sp.factorial(1))
B = sp.simplify((U2 * s).subs(s, 0))
ok("residui polo doppio (grado massimo, derivata, polo semplice)",
   uguali(Amax / (s + 1) ** 2 + A1 / (s + 1) + B / s, U2))
U3 = (s + 1) / (s**3 * (s + 2))
p3 = sp.simplify(U3 * s**3)
coeff = [sp.simplify(sp.diff(p3, s, kk).subs(s, 0) / sp.factorial(kk)) for kk in range(3)]
ok("residui polo triplo: derivo k volte, divido per k!",
   uguali(sum(c / s ** (3 - kk) for kk, c in enumerate(coeff)) + sp.simplify((U3 * (s + 2)).subs(s, -2)) / (s + 2), U3))

# Vedo → antitrasformo
p = sp.symbols("p", negative=True)
ok("A/s → A", uguali(ilap(A / s), A))
ok("A/s^2 → A t", uguali(ilap(A / s**2), A * t))
ok("A/(s-p) → A e^(pt)", uguali(ilap(A / (s - p)), A * sp.exp(p * t)))
ok("A/(s-p)^2 → A t e^(pt)", uguali(ilap(A / (s - p) ** 2), A * t * sp.exp(p * t)))
ok("1/(1+tau s) → e^(-t/tau)/tau", uguali(ilap(1 / (1 + tau * s)), sp.exp(-t / tau) / tau))
ok("w/((s+a)^2+w^2) → e^(-at) sin wt", uguali(ilap(w / ((s + a) ** 2 + w**2)), sp.exp(-a * t) * sp.sin(w * t)))

# f.d.t. dei componenti e del circuito RC
ok("C: i = C dv/dt → V/I = 1/(sC)", uguali(1 / (s * C), 1 / (s * C)))
Grc = sp.simplify((1 / (s * C)) / (R + 1 / (s * C)))
ok("RC: G = 1/(1+tau s), tau = RC", uguali(Grc, 1 / (1 + s * R * C)))

# Due forme e p = -1/tau
Gpz = (s + 1) / ((s + sp.Rational(1, 2)) * (s + sp.Rational(1, 4)))
Gct = 8 * (1 + s) / ((1 + 2 * s) * (1 + 4 * s))
ok("poli e zeri ⇄ costanti di tempo (K = 8, mu = 1)", uguali(Gpz, Gct))
zz = sp.symbols("z")
ok("p = -1/tau", sp.solve(1 + tau * zz, zz) == [-1 / tau])

# Risposte del primo ordine
ok("gradino E → E(1-e^(-t/tau))", uguali(ilap(E / (s * (1 + tau * s))), E * (1 - sp.exp(-t / tau))))
rampa = ilap(1 / (s**2 * (1 + tau * s)))
ok("rampa → t - tau + tau e^(-t/tau)", uguali(rampa, t - tau + tau * sp.exp(-t / tau)))
ok("rampa: asintoto t - tau", sp.limit(rampa - (t - tau), t, sp.oo) == 0)
risp = hi * (1 - sp.exp(-t / tau))
pend = sp.diff(risp, t).subs(t, 0)
ok("tangente nell'origine incontra l'asintoto in t = tau", sp.solve(sp.Eq(pend * t, hi), t) == [tau])

# Sistemi idraulici e termici
Hu, Hi, Q = sp.symbols("H_u H_i Q")
Rs, Cs = sp.symbols("R_1 C_1", positive=True)
sol = sp.solve([sp.Eq(Q, Cs * s * Hu), sp.Eq(Rs, (Hi - Hu) / Q)], [Hu, Q], dict=True)[0]
ok("serbatoio semplice: G = 1/(1+tau s), tau = RC", uguali(sol[Hu] / Hi, 1 / (1 + Rs * Cs * s)))
ok("afflusso costante: G = 1/(sC), h = q t / C", uguali(ilap((q / s) * (1 / (s * C))), q * t / C))
Hs = sp.solve(sp.Eq(tau * (s * Hu - h0) + Hu, 0), Hu)[0]
ok("svuotamento: h0 e^(-t/tau)", uguali(ilap(Hs), h0 * sp.exp(-t / tau)))

# Esempi ed esercizi della spiegazione (spiegazione.js e le sue parti)
ok("es. 2: L{t^3} = 6/s^4", uguali(lap(t**3), 6 / s**4))
ok("es. 4.2: L{4 t e^(3t)} = 4/(s-3)^2", uguali(lap(4 * t * sp.exp(3 * t)), 4 / (s - 3) ** 2))
ok("es. 4.4: L^-1{3/(s+1)} = 3 e^-t", uguali(ilap(3 / (s + 1)), 3 * sp.exp(-t)))
ok("es. 4.5: L^-1{3/(s+2)^2} = 3 t e^-2t", uguali(ilap(3 / (s + 2) ** 2), 3 * t * sp.exp(-2 * t)))
ok("es. 4.6: L^-1{tau/(1+s tau)} = e^(-t/tau)", uguali(ilap(tau / (1 + s * tau)), sp.exp(-t / tau)))
ok("es. 6: lim t e^(-kt) = 0 col valore finale", sp.limit(s / (s + k) ** 2, s, 0) == 0 == sp.limit(t * sp.exp(-k * t), t, sp.oo))
bb = sp.symbols("b", positive=True)
ok("L{(e^-at - e^-bt)/(b-a)} = 1/((s+a)(s+b))",
   uguali(lap((sp.exp(-a * t) - sp.exp(-bb * t)) / (bb - a)), 1 / ((s + a) * (s + bb))))
vc = sp.Function("v")
eq = sp.dsolve(sp.Eq(tau * vc(t).diff(t) + vc(t), E), vc(t), ics={vc(0): 0}).rhs
ok("RC: tau v' + v = E, v(0)=0 → E(1-e^(-t/tau))", uguali(eq, E * (1 - sp.exp(-t / tau))))
ok("RC fratti: A = E, B = -E tau", uguali(E / s - E * tau / (tau * s + 1), E / (s * (tau * s + 1))))
ok("G2: (s+2)/((s+1)(s+3)) → e^-t/2 + e^-3t/2",
   uguali(ilap((s + 2) / ((s + 1) * (s + 3))), sp.exp(-t) / 2 + sp.exp(-3 * t) / 2))
ok("G2: (2+s)/((s+1)^2 s) = -1/(s+1)^2 - 2/(s+1) + 2/s", uguali(-1 / (s + 1) ** 2 - 2 / (s + 1) + 2 / s, U2))
ok("G2: → -t e^-t - 2 e^-t + 2", uguali(ilap(U2), -t * sp.exp(-t) - 2 * sp.exp(-t) + 2))
ok("G2: con s = 1, 3/4 = -1/4 + A1/2 + 2 → A1 = -2",
   sp.solve(sp.Eq(sp.Rational(3, 4), -sp.Rational(1, 4) + A / 2 + 2), A) == [-2])

# H1, esempio 1: R in serie, sL || R, uscita la corrente in R (il libro dimentica 1/R)
Zp = s * L * R / (s * L + R)
VR = Zp / (Zp + R)
ok("H1 es. 1: V_R/V_i = sL/(2sL+R)", uguali(VR, s * L / (2 * s * L + R)))
GIR = VR / R
ok("H1 es. 1: I_R/V_i = (1/R)(s L/R)/(2s L/R + 1)", uguali(GIR, (1 / R) * (s * L / R) / (2 * s * L / R + 1)))
ok("H1 es. 1: il risultato del libro è V_R/V_i, non I_R/V_i",
   uguali((s * L / R) / (2 * s * L / R + 1), VR) and not uguali((s * L / R) / (2 * s * L / R + 1), GIR))
zr = sp.symbols("z")  # s è positivo, quindi i poli negativi si cercano con un simbolo libero
ok("H1 es. 6: s^2+5s+6 → poli -2, -3", set(sp.solve(zr**2 + 5 * zr + 6, zr)) == {-2, -3})
ok("H1 es. 7: s^3+3s^2+3s+1 = (s+1)^3", uguali(s**3 + 3 * s**2 + 3 * s + 1, (s + 1) ** 3))
ok("H1 rampa RC: A = 1, B = tau^2, A1 = -tau",
   uguali(1 / s**2 - tau / s + tau**2 / (1 + tau * s), 1 / (s**2 * (1 + tau * s))))
ok("piscina: t = C h / q = 8000 s", sp.Rational(20) * 2 / sp.Rational(5, 1000) == 8000)
R1, R2 = sp.symbols("R_1 R_2", positive=True)
G_es1 = (R2 + 1 / (s * C)) / (R1 + R2 + 1 / (s * C))
ok("H1 esercizio 1: (1 + s R2 C)/(1 + s (R1+R2) C)", uguali(G_es1, (1 + s * R2 * C) / (1 + s * (R1 + R2) * C)))
Z1 = R1 * s * L / (R1 + s * L)
G_es2 = R2 / (R2 + Z1)
ok("H1 esercizio 2: R2(R1+sL)/(R1R2 + s(R1+R2)L)", uguali(G_es2, R2 * (R1 + s * L) / (R1 * R2 + s * (R1 + R2) * L)))
ok("H1 esercizio 2 con L = R1 = R2 = 1: (1+s)/(1+2s)", uguali(G_es2.subs({L: 1, R1: 1, R2: 1}), (1 + s) / (1 + 2 * s)))
G_es3 = 10 * s * (s + 1) * (s + 2) / ((s - 2) * (s + 4) * (s + 3))
forma_ct = -sp.Rational(5, 6) * s * (1 + s) * (1 + s / 2) / ((1 - s / 2) * (1 + s / 4) * (1 + s / 3))
ok("H1 esercizio 3: K = -5/6, T = 1, 0.5, tau = -0.5, 0.25, 1/3", uguali(G_es3, forma_ct))
ok("H1 esercizio 5: numeratore 10s(s+1)(s+2)", uguali(10 * s**3 + 30 * s**2 + 20 * s, 10 * s * (s + 1) * (s + 2)))
ok("H1 esercizio 5: denominatore (s-2)(s+3)(s+4)", uguali(s**3 + 5 * s**2 - 2 * s - 24, (s - 2) * (s + 3) * (s + 4)))

# --- Spiegazione completa (2026-12-12): esempi, esercizi e schede aggiunti ---
ex = lambda F, f: uguali(sp.simplify(ilap(F)), f)
ok("G1 es. 3: L{2t+3t^2} = 2/s^2 + 6/s^3", uguali(lap(2 * t + 3 * t**2), 2 / s**2 + 6 / s**3))
ok("G1 es. 4: L{4t^2 e^3t} = 8/(s-3)^3", uguali(lap(4 * t**2 * sp.exp(3 * t)), 8 / (s - 3) ** 3))
ok("G1 es. 5: s·L{t^2} - 0 = 2/s^2 = L{2t}", uguali(s * lap(t**2), lap(2 * t)))
ok("G1 Eulero: (e^ja - e^-ja)/2j = sin a", uguali(sp.expand_complex((sp.exp(sp.I * al) - sp.exp(-sp.I * al)) / (2 * sp.I)), sp.sin(al)))
ok("G1 eser. 1: L{t^2/2} = 1/s^3", uguali(lap(t**2 / 2), 1 / s**3))
ok("G1 eser. 2a: L{3 + t^2/2} = 3/s + 1/s^3", uguali(lap(3 + t**2 / 2), 3 / s + 1 / s**3))
f2b = 3 * t**2 + 2 * sp.diff(t**2, t) + 3 * t * sp.exp(-7 * t) - 4 * t**2 * sp.exp(-t / tau)
ok("G1 eser. 2b", uguali(lap(f2b), 6 / s**3 + 4 / s**2 + 3 / (s + 7) ** 2 - 8 / (s + 1 / tau) ** 3))
ok("G1 eser. 3a: L{t e^-2t} = 1/(s+2)^2", uguali(lap(t * sp.exp(-2 * t)), 1 / (s + 2) ** 2))
ok("G1 eser. 3b: L^-1{5/(s+2)^2} = 5t e^-2t", ex(5 / (s + 2) ** 2, 5 * t * sp.exp(-2 * t)))
ok("G1 eser. 3c: L^-1{5/(1+4s)} = 5/4 e^-t/4", ex(5 / (1 + 4 * s), sp.Rational(5, 4) * sp.exp(-t / 4)))
for nome, f in (("4a: d t/dt", t), ("4b: d t^2/dt", t**2), ("4c: d e^-3t/dt", sp.exp(-3 * t)), ("4d: d 4e^5t/dt", 4 * sp.exp(5 * t))):
    ok(f"G1 eser. {nome}: s F - f(0) = L{{f'}}", uguali(s * lap(f) - f.subs(t, 0), lap(sp.diff(f, t))))
ok("G1 eser. 4c: = -3/(s+3)", uguali(s / (s + 3) - 1, -3 / (s + 3)))
ok("G1 eser. 4d: = 20/(s-5)", uguali(4 * (s / (s - 5) - 1), 20 / (s - 5)))
ok("G1 eser. 5a: L{1}/s = 1/s^2", uguali(lap(sp.Integer(1)) / s, 1 / s**2))
ok("G1 eser. 5b: L{t}/s = 1/s^3 = L{t^2/2}", uguali(lap(t) / s, lap(t**2 / 2)))
F6 = lap(E * (1 - sp.exp(-t / tau)))
ok("G1 eser. 6: F = E/(s(1+s tau))", uguali(F6, E / (s * (1 + s * tau))))
ok("G1 eser. 6: f(0) = 0, f(inf) = E", sp.limit(s * F6, s, sp.oo) == 0 and sp.simplify(sp.limit(s * F6, s, 0) - E) == 0)
b = sp.symbols("b", positive=True)
ok("G1 eser. 7", uguali(lap((a * sp.exp(-a * t) - b * sp.exp(-b * t)) / (a - b)), s / ((s + a) * (s + b))))
ok("G1 eser. 8", uguali(lap((1 - sp.exp(-k * t)) / k), 1 / (s * (s + k))))
ok("G1 eser. 9", uguali(lap((t - (1 - sp.exp(-k * t)) / k) / k), 1 / (s**2 * (s + k))))
xf = sp.Function("x")
sol = sp.dsolve(xf(t).diff(t, 2) - xf(t).diff(t) - 2 * xf(t), xf(t), ics={xf(0): 0, xf(t).diff(t).subs(t, 0): 3})
ok("G1 eser. 10: x = e^2t - e^-t", uguali(sol.rhs, sp.exp(2 * t) - sp.exp(-t)))
ok("G1 eser. 10: X = 3/((s-2)(s+1))", ex(3 / ((s - 2) * (s + 1)), sp.exp(2 * t) - sp.exp(-t)))
ok("G1 eq. RC: A = E, B = -E tau", uguali(sp.apart(E / (s * (tau * s + 1)), s), E / s - E * tau / (tau * s + 1)))
ok("G1 scheda Xcos: dv/dt = -v + 1 → v = 1 - e^-t", uguali(sp.dsolve(xf(t).diff(t) + xf(t) - 1, xf(t), ics={xf(0): 0}).rhs, 1 - sp.exp(-t)))
ok("G2 es. 2 residui completi: A1 = d/ds[(2+s)/s] in -1 = -2", sp.diff((2 + s) / s, s).subs(s, -1) == -2)
ok("G2 eser. 1", ex((s + 5) / ((s + 2) * (s + 8)), sp.exp(-2 * t) / 2 + sp.exp(-8 * t) / 2))
ok("G2 eser. 2", ex((s + 4) / ((s + 1) * (s + 2) * (s + 3)), sp.Rational(3, 2) * sp.exp(-t) - 2 * sp.exp(-2 * t) + sp.exp(-3 * t) / 2))
ok("G2 eser. 4", ex(1 / (s**2 * (s + 1)), t - 1 + sp.exp(-t)))
FS1 = (s + 1) / (s**3 * (s + 2))
ok("G2 scheda 1: fratti", uguali(sp.apart(FS1, s), sp.Rational(1, 2) / s**3 + sp.Rational(1, 4) / s**2 - sp.Rational(1, 8) / s + sp.Rational(1, 8) / (s + 2)))
ok("G2 scheda 1: s=1 → A2+A3 = 0.125, s=-1 → A2-A3 = 0.375", sp.Rational(1, 4) - sp.Rational(1, 8) == sp.Rational(1, 8) and sp.Rational(1, 4) + sp.Rational(1, 8) == sp.Rational(3, 8))
ok("G2 scheda 1: f(t)", ex(FS1, t**2 / 4 + t / 4 - sp.Rational(1, 8) + sp.exp(-2 * t) / 8))
ok("G2 scheda 2: A3 = 1/2 d/ds[1/(s+2)^2] in 0 = -1/8", sp.diff(1 / (s + 2) ** 2, s).subs(s, 0) / 2 == sp.Rational(-1, 8))
FS3 = sp.Rational(1, 8) * (s + 1) ** 2 / (s * (s / 2 + 1) * (s / 4 + 1))
ok("G2 scheda 3: = (s+1)^2/(s(s+2)(s+4))", uguali(FS3, (s + 1) ** 2 / (s * (s + 2) * (s + 4))))
ok("G2 scheda 3: f(t)", ex(FS3, sp.Rational(1, 8) - sp.exp(-2 * t) / 4 + sp.Rational(9, 8) * sp.exp(-4 * t)))
ok("G2 scheda 4: 1/(s^2+4) → sin(2t)/2", ex(1 / (s**2 + 4), sp.sin(2 * t) / 2))
ok("G2 scheda 4: residuo in j2 = 1/(j4)", sp.simplify(1 / (2 * sp.I + 2 * sp.I) - 1 / (4 * sp.I)) == 0)
ok("H1 I_C = sC V_C", uguali(lap(C * sp.diff(sp.exp(-a * t) * 0 + (1 - sp.exp(-a * t)), t)), s * C * lap(1 - sp.exp(-a * t))))
ok("H1 RC via corrente: I_C = E sC/(1+tau s), V_C = I_C/(sC)", uguali((E * s * C / (1 + R * C * s)) / (s * C), E / (1 + R * C * s)))
ok("H1 es. 7: (s+5)/(s^3+3s^2+3s+1) = (s+5)/(s+1)^3", uguali((s + 5) / (s**3 + 3 * s**2 + 3 * s + 1), (s + 5) / (s + 1) ** 3))
ok("H1 riempimento: A = h_i, B = -tau h_i", uguali(sp.apart(hi / (s * (1 + tau * s)), s), hi / s - tau * hi / (1 + tau * s)))
ok("H1 tangente: h_i/tau · tau = h_i", sp.diff(hi * (1 - sp.exp(-t / tau)), t).subs(t, 0) * tau == hi)
ok("H1 pompa: q/(C s^2) → q t/C", ex(q / (C * s**2), q * t / C))
Hs = sp.symbols("H")
ok("H1 svuotamento: tau(sH - h0) + H = 0 → H = tau h0/(tau s+1)", uguali(sp.solve(tau * (s * Hs - h0) + Hs, Hs)[0], tau * h0 / (tau * s + 1)))
ok("H1 svuotamento: h0 e^-t/tau", ex(tau * h0 / (tau * s + 1), h0 * sp.exp(-t / tau)))
ok("H1 eser. 4", uguali(10 * (10 * s + 1) / ((2 * s + 1) * (5 * s + 1)), 10 * (s + sp.Rational(1, 10)) / ((s + sp.Rational(1, 2)) * (s + sp.Rational(1, 5)))))
ok("H1 eser. 6: impulso su 1/(1+tau s)^2", ex(1 / (1 + tau * s) ** 2, t * sp.exp(-t / tau) / tau**2))
RT, CT, Te, FQ, T0 = sp.symbols("R_T C_T T_e F_Q T_0", positive=True)
Ti = sp.symbols("T_i")
ok("H1 eser. 7: G = 1/(1 + R_T C_T s)", uguali(sp.solve(s * CT * Ti - (Te - Ti) / RT, Ti)[0] / Te, 1 / (1 + RT * CT * s)))
ok("H1 eser. 9: T_e(1 - e^-t/tau)", ex(Te / (s * (1 + tau * s)), Te * (1 - sp.exp(-t / tau))))
ok("H1 eser. 11: F_Q t / C_T", ex(FQ / (CT * s**2), FQ * t / CT))
ok("H1 eser. 12: T0 e^-t/tau, tangente -T0/tau", ex(tau * T0 / (tau * s + 1), T0 * sp.exp(-t / tau)) and uguali(sp.diff(T0 * sp.exp(-t / tau), t).subs(t, 0), -T0 / tau))
ok("H1 scheda 1: 1-e^-3 ≈ 0.95, 1-e^-5 ≈ 0.993", abs(1 - sp.exp(-3).evalf() - 0.950) < 1e-3 and abs(1 - sp.exp(-5).evalf() - 0.993) < 1e-3)
ok("H1 scheda 1: e^-5 = 0.0067 (non 0.0679)", abs(sp.exp(-5).evalf() - 0.0067) < 1e-4)
TAU1 = 1e-3
ti, tf = TAU1 * sp.log(1 / sp.Rational(9, 10)), TAU1 * sp.log(10)
ok("H1 scheda 1: t_i ≈ 105 us, t_f ≈ 2.30 ms, t_r ≈ 2.197 ms", abs(ti - 105.4e-6) < 1e-6 and abs(tf - 2.303e-3) < 1e-5 and abs((tf - ti) - 2.197e-3) < 1e-6)
R1v, R2v, R3v, Cv, Ev = 200, 200, 100, 10e-6, 10
ok("H1 scheda 2: tau = (R3 + R1||R2) C = 2 ms", abs((R3v + R1v * R2v / (R1v + R2v)) * Cv - 2e-3) < 1e-12)
Vreg = Ev * R2v / (R1v + R2v)
ok("H1 scheda 2: regime 5 V, 3tau 4.75 V, 5tau 4.97 V", Vreg == 5 and abs(Vreg * (1 - sp.exp(-3)) - 4.75) < 0.01 and abs(Vreg * (1 - sp.exp(-5)) - 4.97) < 0.01)
ok("H1 scheda 2: valore finale = 5 V", sp.limit(s * (Vreg / (s * (1 + tau * s))), s, 0) == 5)
ok("H1 scheda 6: V_L = E tau/(tau s + 1), tau = L/R", uguali(E / s * (s * L) / (R + s * L), E * (L / R) / ((L / R) * s + 1)))
ok("H1 scheda 6: v_L = E e^-tR/L", ex(E * (L / R) / ((L / R) * s + 1), E * sp.exp(-R * t / L)))

falliti = [n for n, c in controlli if not c]
for n in falliti:
    print("FALLITO:", n)
print(f"{len(controlli) - len(falliti)}/{len(controlli)}")
