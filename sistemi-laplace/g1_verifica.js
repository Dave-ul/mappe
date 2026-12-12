// G1: test, esercizi di verifica e scheda Xcos (§6-8).
// Fonte: libro «Nuovo Corso di sistemi automatici» vol. 2 (Hoepli), pp. 425-429. Risultati controllati da verifica.py.
const { img, facile, occhio, memo, passi } = require("./comune.js");

module.exports = [
  { t: "sez", testo: "6 · G1 · Test di verifica (p. 425)" },
  { t: "p", testo: "Per ogni domanda le frasi <b>giuste</b>, scritte per intero, e il motivo per cui le altre sono sbagliate." },
  { t: "tab", intest: ["n.", "giuste", "cosa dicono", "perché le altre no"], larghezze: ["5%", "9%", "48%", "38%"], righe: [
    ["1", "a, c", "$f(t)$ è una funzione del tempo; $\\mathcal{L}\\{f(t)\\}=F(s)$", "$F(s)$ è funzione di $s$, non del tempo; l'antitrasformata si applica a $F(s)$"],
    ["2", "a, b", "$F(s-k)$ è la trasformata di $f(t)$ con $s-k$ al posto di $s$, cioè $F(s)$ con $s-k$ al posto di $s$", "non è una sottrazione: niente $F(s)-k$"],
    ["3", "c, d", "la traslazione in $s$ tiene conto di $e^{kt}$ <b>a trasformata avvenuta</b> e serve ad antitrasformare $\\frac{1}{(s-k)^n}$", "le funzioni traslate nel tempo sono il teorema del ritardo; $e^{kt}$ non si ignora"],
    ["4", "a, b", "$F=\\frac1s$ → $F(s+5)=\\frac{1}{s+5}$; $F=\\frac{s^2}{s^2+1}$ → $F(s+2)=\\frac{(s+2)^2}{(s+2)^2+1}$", "$s+k$ va messo al posto di <b>ogni</b> $s$, non aggiunto fuori ($\\frac1s+3$ è sbagliato)"],
    ["5", "b, d", "$F(s+2)$ è la trasformata di $f(t)$ con $s+2$ al posto di $s$; $\\mathcal{L}\\{e^t\\}=\\mathcal{L}\\{1\\cdot e^t\\}=\\frac{1}{s-1}$", "$t\\,e^{2t}$ non si trasforma come $t$ da solo; il segno dell'esponente cambia quello in $s$"],
    ["6", "a, c, d", "$f(t-3)$ è spostata di 3 s a destra; il valore di $f$ in $t=6$ s, $f(t-10)$ lo prende in $t=16$ s; in $f(t-k)$ con $t=k$ si ha $f(0)$", "è $f(t-5)$ a essere in ritardo su $f(t)$, non il contrario"],
    ["7", "a, b, c", "spostare $f$ nel tempo cambia la trasformata; quella del segnale ritardato si ricava da quella del segnale senza ritardo; $e^{-ks}$ in $s$ è un ritardo nel tempo", "$\\mathcal{L}\\{f(t-k)\\}=e^{-ks}F(s)$, non $F(s-k)$"],
  ] },

  { t: "sez", testo: "7 · G1 · Esercizi di verifica (pp. 426-428)" },
  { t: "due", sx: [
    { t: "box", titolo: "Es. 1: tabella minima", righe: [
      "a. $\\mathcal{L}\\{\\frac12t^2\\}=\\frac12\\cdot\\frac{2}{s^3}=\\frac{1}{s^3}$",
      "b. $\\mathcal{L}^{-1}\\{\\frac1{s^3}\\}=\\mathcal{L}^{-1}\\{\\frac12\\cdot\\frac{2}{s^3}\\}=\\frac12\\mathcal{L}^{-1}\\{\\frac{2}{s^3}\\}=\\frac12t^2$ (moltiplico e divido per 2 per ritrovare la riga della tabella)",
    ] },
    { t: "box", titolo: "Es. 2: linearità", righe: [
      "a. $\\mathcal{L}\\{3+\\frac12t^2\\}=\\frac3s+\\frac{1}{s^3}$",
      "b. $\\mathcal{L}\\{3t^2+2\\frac{dt^2}{dt}+3te^{-7t}-4t^2e^{-t/\\tau}\\}=$",
      "$=3\\cdot\\frac{2}{s^3}+2\\,s\\cdot\\frac2{s^3}+\\frac{3}{(s+7)^2}-\\frac{4\\cdot2}{(s+\\frac1\\tau)^3}$",
      "$=\\frac{6}{s^3}+\\frac4{s^2}+\\frac{3}{(s+7)^2}-\\frac{8}{(s+\\frac1\\tau)^3}$ (nel libro l'ultimo segno è stampato +: vedi §24)",
    ] },
    { t: "box", titolo: "Es. 3: traslazione in $s$", righe: [
      "a. $\\mathcal{L}\\{t\\,e^{-2t}\\}=\\frac{1}{(s+2)^2}$ ($k=-2$)",
      "b. $\\mathcal{L}^{-1}\\{\\frac{5}{(s+2)^2}\\}=5\\,t\\,e^{-2t}$",
      "c. $\\mathcal{L}^{-1}\\{\\frac{5}{1+4s}\\}=\\frac54\\mathcal{L}^{-1}\\{\\frac{1}{\\frac14+s}\\}=\\frac54e^{-t/4}$ (raccolgo il 4 per avere $s$ da sola)",
    ] },
    { t: "box", titolo: "Es. 5: integrale", righe: [
      "a. $\\mathcal{L}\\{\\int_0^t1\\,dt\\}=\\frac{\\mathcal{L}\\{1\\}}{s}=\\frac1{s^2}$; prima integro: $\\int_0^t1\\,dt=t$ → $\\frac1{s^2}$",
      "b. $\\mathcal{L}\\{\\int_0^tt\\,dt\\}=\\frac{\\mathcal{L}\\{t\\}}{s}=\\frac1{s^2}\\cdot\\frac1s=\\frac1{s^3}$; prima integro: $\\frac{t^2}{2}$ → $\\frac12\\cdot\\frac2{s^3}=\\frac1{s^3}$",
    ] },
  ], dx: [
    { t: "box", titolo: "Es. 4: derivata (e controllo derivando prima)", righe: [
      "a. $\\mathcal{L}\\{\\frac{dt}{dt}\\}=s\\cdot\\frac1{s^2}-0=\\frac1s$",
      "b. $\\mathcal{L}\\{\\frac{dt^2}{dt}\\}=s\\cdot\\frac{2}{s^3}-0=\\frac{2}{s^2}$",
      "c. $\\mathcal{L}\\{\\frac{de^{-3t}}{dt}\\}=s\\cdot\\frac{1}{s+3}-1=\\frac{-3}{s+3}$ (qui $f(0)=e^0=1$); prima derivo: $-3e^{-3t}$ → $\\frac{-3}{s+3}$",
      "d. $\\mathcal{L}\\{\\frac{d(4e^{5t})}{dt}\\}=4\\left(\\frac{s}{s-5}-1\\right)=4\\cdot\\frac{5}{s-5}=\\frac{20}{s-5}$; prima derivo: $20e^{5t}$ → $\\frac{20}{s-5}$",
    ] },
    { t: "box", titolo: "Es. 6: valore iniziale e finale di $E(1-e^{-t/\\tau})$", righe: [
      "$F(s)=\\frac Es-\\frac{E}{s+\\frac1\\tau}=E\\,\\frac{\\frac1\\tau}{s(s+\\frac1\\tau)}=\\frac{E}{s(1+s\\tau)}$",
      "$f(0)=\\lim_{s\\to\\infty}s\\,F(s)=\\lim_{s\\to\\infty}\\frac{E}{1+s\\tau}=0$",
      "$f(\\infty)=\\lim_{s\\to0}s\\,F(s)=\\lim_{s\\to0}\\frac{E}{1+s\\tau}=E$",
      "controllo con i limiti nel tempo: $E(1-1)=0$ e $E(1-0)=E$",
    ] },
    { t: "box", titolo: "Es. 7-9: nuove trasformate da dimostrare", righe: [
      "7. $\\mathcal{L}\\left\\{\\frac{1}{a-b}\\left(a\\,e^{-at}-b\\,e^{-bt}\\right)\\right\\}=\\frac{s}{(s+a)(s+b)}$",
      "8. $\\mathcal{L}\\left\\{\\frac1k\\left(1-e^{-kt}\\right)\\right\\}=\\frac{1}{s(s+k)}$",
      "9. $\\mathcal{L}\\left\\{\\frac1k\\left[t-\\frac1k\\left(1-e^{-kt}\\right)\\right]\\right\\}=\\frac{1}{s^2(s+k)}$",
      "come: trasformo termine per termine, poi faccio il m.c.m.",
    ] },
    { t: "box", titolo: "Es. 10: equazione differenziale", righe: [
      "$\\frac{d^2x}{dt^2}-\\frac{dx}{dt}-2x=0$, $x(0)=0$, $x'(0)=3$",
      "1. $\\mathcal{L}$: $s^2X-s\\cdot0-3-(sX-0)-2X=0$",
      "2. $X(s^2-s-2)=3$ → $X=\\frac{3}{s^2-s-2}=\\frac{3}{(s-2)(s+1)}$",
      "3. con la trasformata $\\frac1{(s+a)(s+b)}$ ($a=-2$, $b=1$): $x(t)=e^{2t}-e^{-t}$",
    ] },
  ] },

  { t: "sez", testo: "8 · G1 · Scheda 1: equazioni differenziali con Xcos (p. 429)" },
  { t: "p", testo: "Xcos (il simulatore a blocchi di Scilab) risolve un'equazione differenziale senza trasformate: la si disegna come schema e la si simula. Esempio del libro: il circuito RC con $\\tau=1$ s ed $E=1$ V, cioè $\\frac{dv}{dt}=-v+1$." },
  { t: "due", sx: [
    { t: "box", tipo: "passi", titolo: "Come si costruisce lo schema", righe: [
      "1. scrivo l'equazione con la derivata da sola a sinistra: $\\frac{dv}{dt}=-v+1$",
      "2. la costante 1 è l'<b>ingresso</b>; l'incognita $v$ è l'<b>uscita</b>",
      "3. l'uscita torna indietro (<b>retroazione</b>), moltiplicata per $-1$, e si somma all'ingresso: la somma è $\\frac{dv}{dt}$",
      "4. un blocco <b>integratore</b> da $\\frac{dv}{dt}$ ricava $v$",
    ] },
    { t: "p", testo: img("c_xcos_rc", 30) },
  ], dx: [
    { t: "tab", intest: ["parametro", "valore"], righe: [
      ["periodo del clock", "0,01 s"],
      ["oscilloscopio: Ymin, Ymax", "0 e 1"],
      ["refresh period", "5 s"],
      ["tempo finale di simulazione", "5 s (cioè $5\\tau$)"],
      ["passo massimo", "5 s"],
    ] },
    { t: "p", testo: "Il grafico è la carica esponenziale fino a 1 V. Poi il libro chiede di cambiare $\\tau$ ed $E$ e guardare come cambia la curva: $E$ cambia il valore finale, $\\tau$ la velocità." },
  ] },
];
