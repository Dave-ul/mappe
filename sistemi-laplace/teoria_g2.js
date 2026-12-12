// G2, antitrasformata: teoria (§9-10).
// Fonte: libro «Nuovo Corso di sistemi automatici» vol. 2 (Hoepli), pp. 430-434; nessun appunto Saber su questi argomenti
// (lezioni del 22/9 e 24/9 non sul tablet). Esempi ed esercizi controllati da verifica.py, grafici da grafici.py e circuiti.py.
const { img, facile, occhio, memo, passi } = require("./comune.js");

module.exports = [
  { t: "sez", testo: "9 · G2 · Antitrasformata con il metodo del sistema" },
  { t: "p", testo: "L'<b>antitrasformata</b> $\\mathcal{L}^{-1}$ è l'operatore inverso: riporta una funzione $F(s)$ alla $f(t)$ da cui viene. La trasformata sposta il problema in una specie di realtà parallela dove i conti sono facili; l'antitrasformata riporta la soluzione nel mondo reale del tempo. Un'espressione di <b>primo grado</b> in $s$ si antitrasforma subito con la tabella; per le altre servono i fratti semplici." },
  { t: "p", testo: "Se $U(s)$ è un solo termine semplice, la tabella basta. Se è una frazione più complicata, la spezzo in <b>fratti semplici</b>, uno per ogni fattore del denominatore, con una costante sopra." },
  { t: "due", sx: [
    { t: "box", titolo: "Esempio del libro: $U(s)=\\frac{s+2}{(s+1)(s+3)}$", righe: [
      "1. scrivo $\\frac{s+2}{(s+1)(s+3)}=\\frac{A}{s+1}+\\frac{B}{s+3}$",
      "2. m.c.m.: $\\frac{A(s+3)+B(s+1)}{(s+1)(s+3)}=\\frac{(A+B)s+3A+B}{(s+1)(s+3)}$",
      "3. stessi coefficienti per ogni grado di $s$: $\\begin{cases}3A+B=2 & s^0\\\\ A+B=1 & s^1\\end{cases}$",
      "4. $A=\\frac12$, $B=\\frac12$",
      "5. $u(t)=\\frac12e^{-t}+\\frac12e^{-3t}$",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Regole dei fratti", righe: [
      "polo semplice $p$ → $\\frac{A}{s-p}$",
      "polo di grado $n$ → $n$ fratti, dal grado $n$ a scendere fino a 1: $\\frac{A}{(s-p)^2}+\\frac{A_1}{s-p}$",
      "i numeratori sono uguali per <b>ogni</b> $s$ → coefficienti uguali grado per grado",
      "poli complessi: il metodo vale lo stesso; poi Eulero riporta a seni e coseni",
      "le costanti di uno stesso polo multiplo si scrivono con la <b>stessa lettera</b> e indici diversi ($A$, $A_1$, $A_2$…)",
    ] },
    { t: "box", titolo: "Esempio 1 del libro: $U(s)=\\frac{2+s}{(s+1)^2\\,s}$", righe: [
      "1. $\\frac{A}{(s+1)^2}+\\frac{A_1}{s+1}+\\frac{B}{s}$ ($s+1$ è ripetuto due volte)",
      "2. sistema: $A_1+B=0$, $A+A_1+2B=1$, $B=2$ → $A_1=-2$, $A=-1$",
      "3. $u(t)=-t\\,e^{-t}-2e^{-t}+2$",
    ] },
  ] },

  { t: "sez", testo: "10 · G2 · Il metodo dei residui" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Formula", righe: [
      "$$A=\\left[U(s)\\cdot(s-p)^n\\right]_{s=p}$$",
      "moltiplico $U(s)$ per il denominatore del fratto e sostituisco il polo",
      "fratto di grado $n-k$ dello stesso polo: derivo $k$ volte la parentesi, divido per $k!$, poi sostituisco",
      "regola completa del libro: il coefficiente $A_n$ (indice $n$) si trova derivando $n-1$ volte e moltiplicando per $\\frac{1}{(n-1)!}$",
      "oppure, trovati gli altri, uso un valore di $s$ comodo: di solito $s=0$, se è un polo $s=1$",
    ] },
    facile(["Il residuo è un \"copri e sostituisci\": copro con il dito il fattore $(s-p)$ nel denominatore e metto $s=p$ in quello che resta. Ogni costante si trova da sola, senza sistema."]),
  ], dx: [
    { t: "box", titolo: "Stessi esempi, con i residui", righe: [
      "$A=\\left[\\frac{s+2}{s+3}\\right]_{s=-1}=\\frac{1}{2}$",
      "$B=\\left[\\frac{s+2}{s+1}\\right]_{s=-3}=\\frac{-1}{-2}=\\frac12$",
      "polo doppio: $A=\\left[\\frac{2+s}{s}\\right]_{s=-1}=-1$, $\\;B=\\left[\\frac{2+s}{(s+1)^2}\\right]_{s=0}=2$",
      "$A_1=\\left[\\frac{d}{ds}\\frac{2+s}{s}\\right]_{s=-1}=\\left[\\frac{-2}{s^2}\\right]_{s=-1}=-2$",
      "oppure con $s=1$: $\\frac34=-\\frac14+\\frac{A_1}{2}+2$ → $A_1=-2$",
    ] },
    { t: "box", tipo: "occhio", titolo: "Quando conviene", righe: [
      "residui: comodi con poli semplici; con poli multipli le derivate si allungano, e conviene il metodo misto (residui per i coefficienti di grado massimo, poi un $s$ comodo)",
      "il metodo dei residui completo è molto adatto ai calcolatori e ai metodi numerici, perché è una regola sempre uguale",
    ] },
  ] },

];
