// G2: test, esercizi di verifica e schede Scilab (§11-13).
// Fonte: libro «Nuovo Corso di sistemi automatici» vol. 2 (Hoepli), pp. 435-443. Risultati controllati da verifica.py.
const { img, facile, occhio, memo, passi } = require("./comune.js");

module.exports = [
  { t: "sez", testo: "11 · G2 · Test di verifica (p. 435)" },
  { t: "tab", intest: ["n.", "giuste", "cosa dicono", "perché le altre no"], larghezze: ["5%", "9%", "48%", "38%"], righe: [
    ["1", "a, b", "$\\frac{1}{s^3(s+1)}=\\frac{A}{s^3}+\\frac{A_1}{s^2}+\\frac{A_2}{s}+\\frac{B}{s+1}$; con $\\frac{10}{s^3(s+1)}$ va bene anche $\\frac As+\\dots$ scritto con lettere tutte diverse ($A$, $B$, $C$, $D$)", "$\\frac1{s^3}$ è già in tabella: scomporla non serve; il polo è $-1$, non $-2$"],
    ["2", "b, d", "$\\frac{1}{s(s+1)}=\\frac As+\\frac{B}{s+1}$ → $A+B=0$ (coefficiente di $s$) e $A=1$ (termine noto)", "il numeratore è $1=(A+B)s+A$, non 0"],
    ["3", "a, c", "in $s+1=As^2+Bs+2B+C$: il coefficiente di $s^2$ a sinistra è 0; si impone $2B+C=1$ (grado 0)", "per $s^1$ si impone $B=1$, e a sinistra il coefficiente di $s^1$ è 1, non 0"],
    ["4", "a, d", "in $3s+1=As^2+Bs+As+C$: a sinistra il coefficiente di $s^2$ è 0; si impone $C=1$", "per $s^1$: $A+B=3$, non 1"],
    ["5", "b, c", "$\\frac{1}{s^2(s+1)}=\\frac{A}{s^2}+\\frac Bs+\\frac{C}{s+1}=\\frac{A}{s^2}+\\frac{A_1}{s}+\\frac{B}{s+1}$", "un polo doppio vuole <b>due</b> fratti: manca quello con $s$ di grado 1"],
  ] },

  { t: "sez", testo: "12 · G2 · Esercizi di verifica (pp. 436-437)" },
  { t: "due", sx: [
    { t: "box", titolo: "Es. 1 (sistema): $U=\\frac{s+5}{(s+2)(s+8)}$", righe: [
      "1. $\\frac{A}{s+2}+\\frac{B}{s+8}$ → $(A+B)s+8A+2B=s+5$",
      "2. $A+B=1$, $8A+2B=5$ → $A=\\frac12$, $B=\\frac12$",
      "3. $u(t)=\\frac12e^{-2t}+\\frac12e^{-8t}$",
    ] },
    { t: "box", titolo: "Es. 2 (sistema): $U=\\frac{s+4}{(s+1)(s+2)(s+3)}$", righe: [
      "1. $\\frac{A}{s+1}+\\frac{B}{s+2}+\\frac{C}{s+3}$: coefficienti di $s^2$, $s$, $s^0$: $A+B+C=0$, $5A+4B+3C=1$, $6A+3B+2C=4$",
      "2. $A=\\frac32$, $B=-2$, $C=\\frac12$",
      "3. $u(t)=\\frac32e^{-t}-2e^{-2t}+\\frac12e^{-3t}$ (il libro stampa «$2^{e-2t}$»: vedi §24)",
    ] },
  ], dx: [
    { t: "box", titolo: "Es. 3 (residui): stessa $U$ dell'es. 1", righe: [
      "$A=\\left[\\frac{s+5}{s+8}\\right]_{s=-2}=\\frac36=\\frac12$, $B=\\left[\\frac{s+5}{s+2}\\right]_{s=-8}=\\frac{-3}{-6}=\\frac12$: stesso risultato",
    ] },
    { t: "box", titolo: "Es. 4 (misto): $U=\\frac{1}{s^2(s+1)}$", righe: [
      "1. $\\frac{A}{s^2}+\\frac{A_1}{s}+\\frac{B}{s+1}$",
      "2. residui: $A=\\left[\\frac1{s+1}\\right]_{s=0}=1$, $B=\\left[\\frac1{s^2}\\right]_{s=-1}=1$",
      "3. $s=1$: $\\frac12=1+A_1+\\frac12$ → $A_1=-1$",
      "4. $u(t)=t-1+e^{-t}$",
    ] },
  ] },

  { t: "sez", testo: "13 · G2 · Schede 1-4: antitrasformare con Scilab (pp. 438-443)" },
  { t: "p", testo: "Scilab scompone in fratti semplici da solo con <b>pfss</b> (partial fraction): serve a controllare i conti fatti a mano. Le schede rifanno a mano e al computer quattro antitrasformate." },
  { t: "due", sx: [
    { t: "box", titolo: "Scheda 1 (metodo misto): $F=\\frac{s+1}{s^3(s+2)}$", righe: [
      "1. $\\frac{A_1}{s^3}+\\frac{A_2}{s^2}+\\frac{A_3}{s}+\\frac{B_1}{s+2}$",
      "2. residui: $A_1=\\left[\\frac{s+1}{s+2}\\right]_{s=0}=0{,}5$, $B_1=\\left[\\frac{s+1}{s^3}\\right]_{s=-2}=\\frac{-1}{-8}=0{,}125$",
      "3. $s=1$: $\\frac23=0{,}5+A_2+A_3+\\frac{0{,}125}{3}$ → $A_2+A_3=0{,}125$",
      "4. $s=-1$: $0=-0{,}5+A_2-A_3+0{,}125$ → $A_2-A_3=0{,}375$",
      "5. $A_2=0{,}25$, $A_3=-0{,}125$",
      "6. $f(t)=0{,}25t^2+0{,}25t-0{,}125+0{,}125e^{-2t}$",
    ] },
    { t: "box", tipo: "passi", titolo: "In Scilab", righe: [
      "<code>NumCoeff = [1 1]</code>, <code>DenCoeff = [0 0 0 2 1]</code>: coefficienti dal grado 0 in su",
      "<code>NUM = poly(NumCoeff, 'x', 'coeff')</code>, idem <code>DEN</code>; <code>U = NUM/DEN</code>",
      "<code>pfss(U)</code> restituisce i fratti semplici",
    ] },
    { t: "box", titolo: "Scheda 2: la stessa con i residui completi", righe: [
      "$A_2=\\left[\\frac{d}{ds}\\frac{s+1}{s+2}\\right]_{s=0}=\\left[\\frac{1}{(s+2)^2}\\right]_{s=0}=0{,}25$",
      "$A_3=\\frac{1}{2!}\\left[\\frac{d}{ds}\\frac{1}{(s+2)^2}\\right]_{s=0}$",
      "$=\\frac12\\left[\\frac{-2(s+2)}{(s+2)^4}\\right]_{s=0}=\\frac12\\cdot\\frac{-4}{16}=-0{,}125$",
    ] },
  ], dx: [
    { t: "box", titolo: "Scheda 3: $F=\\frac18\\cdot\\frac{(s+1)^2}{s(0{,}5s+1)(0{,}25s+1)}$", righe: [
      "1. porto in forma poli e zeri: $F=\\frac{(s+1)^2}{s(s+2)(s+4)}$",
      "2. residui: $A=\\left[\\frac{(s+1)^2}{(s+2)(s+4)}\\right]_{s=0}=0{,}125$, $B=\\left[\\frac{(s+1)^2}{s(s+4)}\\right]_{s=-2}=-0{,}25$, $C=\\left[\\frac{(s+1)^2}{s(s+2)}\\right]_{s=-4}=1{,}125$",
      "3. $f(t)=0{,}125-0{,}25e^{-2t}+1{,}125e^{-4t}$",
      "Scilab: <code>s = %s</code>, scrivo $F$ con $s$ e chiamo <code>pfss</code>; un numero come 1.36e-15 è un errore di calcolo, vale 0",
    ] },
    { t: "box", titolo: "Scheda 4 (poli complessi): $F=\\frac{1}{s^2+4}$", righe: [
      "1. poli: $s^2=-4$ → $s=\\pm j2$ → $F=\\frac{A}{s-j2}+\\frac{B}{s+j2}$",
      "2. residui: $A=\\left[\\frac1{s+j2}\\right]_{s=j2}=\\frac1{j4}$, $B=-\\frac1{j4}$",
      "3. $f(t)=\\frac1{j4}\\left(e^{j2t}-e^{-j2t}\\right)=\\frac12\\cdot\\frac{e^{j2t}-e^{-j2t}}{2j}=\\frac12\\sin2t$ (Eulero)",
    ] },
    occhio(["Nella scheda 1 il libro scrive «$s=0$» per $B_1$ (va sostituito $s=-2$) e «$A_2+A_3=0{,}375$» nella seconda equazione (è $A_2-A_3$): vedi §24."]),
  ] },
];
