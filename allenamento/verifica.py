"""Controlla i numeri dell'esempio sulla frequenza cardiaca della spiegazione (ragazzo di 18 anni)."""
ETA = 18
FC_MAX = 220 - ETA
ZONE = {1: (0.50, 0.59, 101, 119), 2: (0.60, 0.69, 121, 139), 3: (0.70, 0.79, 141, 160),
        4: (0.80, 0.89, 162, 180), 5: (0.90, 1.00, 182, 202)}
ok = tot = 0
tot += 1; ok += FC_MAX == 202
for z, (lo, hi, a, b) in ZONE.items():
    tot += 1
    giusto = round(lo * FC_MAX) == a and round(hi * FC_MAX) == b
    ok += giusto
    if not giusto:
        print(f"zona {z}: {round(lo*FC_MAX)}-{round(hi*FC_MAX)} invece di {a}-{b}")
print(f"{ok}/{tot}")
