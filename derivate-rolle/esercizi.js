// Esercizi su derivate, Rolle e Lagrange: derivate da fare a casa del quaderno (2/10 e 7/10) e esercizi originali
// sui teoremi. Risultati in soluzioni.js, controllati da verifica.py. Dalla radice del repo:
// node genera_doc.js derivate-rolle/esercizi.js ~/Documenti/Scuola/Fonti/Matematica/Spiegazioni/Esercizi_derivate_rolle_lagrange.pdf
module.exports = {
  titolo: "Esercizi · Derivate, Rolle e Lagrange",
  blocchi: [
    { t: "titolo", testo: "Esercizi: derivate, teorema di Lagrange e teorema di Rolle",
      sotto: "Soluzioni nel file Soluzioni_derivate_rolle_lagrange.pdf · teoria nella Spiegazione_derivate_rolle_lagrange.pdf" },
    { t: "p", testo: "Scrivi tutti i passaggi. Nelle derivate indica ogni volta la regola che usi (prodotto, quoziente, composta)." },

    { t: "sez", testo: "D · Calcola le derivate (esercizi del quaderno)" },
    { t: "es", righe: [
      ["D1", "$y=\\dfrac{e^{x^2}}{3x}$"],
      ["D2", "$y=\\dfrac{\\sqrt[3]{x^2-1}}{x}$"],
      ["D3", "$y=\\dfrac{\\sin x}{\\ln\\frac{3}{x^2}}$"],
      ["D4", "$y=2e^{\\frac1x}$"],
      ["D5", "$y=\\dfrac{\\ln x^2}{x^2+1}$"],
      ["D6", "$y=\\dfrac{1}{\\sqrt[3]{(x^2+1)^4}}$"],
      ["D7", "$y=\\ln^2(x+3)$"],
      ["D8", "$y=\\dfrac{1-4\\sin^2x}{\\cos x}$"],
      ["D9", "$y=\\ln\\left(1-\\dfrac2x\\right)$"],
      ["D10", "$y=(x-3)\\,e^x$"],
      ["D11", "$y=\\ln^2\\dfrac{1}{x+2}$"],
    ] },

    { t: "sez", testo: "R · Teorema di Rolle" },
    { t: "es", col: 1, righe: [
      ["R1", "Verifica che $f(x)=x^2-4x+1$ soddisfa le ipotesi del teorema di Rolle in $[0;4]$ e trova il punto $c$."],
      ["R2", "Verifica le ipotesi del teorema di Rolle per $f(x)=x^3-3x$ in $\\left[-\\sqrt3;\\sqrt3\\right]$ e trova tutti i punti $c$."],
      ["R3", "$f(x)=|x|$ in $[-1;1]$ ha $f(-1)=f(1)$. Si può applicare il teorema di Rolle? Esiste un punto con $f'(c)=0$?"],
    ] },

    { t: "sez", testo: "L · Teorema di Lagrange" },
    { t: "es", col: 1, righe: [
      ["L1", "Verifica le ipotesi del teorema di Lagrange per $f(x)=x^3$ in $[0;3]$ e trova il punto $c$."],
      ["L2", "Stessa domanda per $f(x)=\\ln x$ in $[1;e]$."],
      ["L3", "Stessa domanda per $f(x)=\\sqrt x$ in $[0;4]$. ($\\sqrt x$ non è derivabile in 0: è un problema?)"],
    ] },

    { t: "sez", testo: "C · Conseguenze" },
    { t: "es", col: 1, righe: [
      ["C1", "Calcola le derivate di $f(x)=\\sin^2x$ e $g(x)=-\\cos^2x$. Che cosa puoi dire di $f(x)-g(x)$? Trova la costante."],
      ["C2", "Spiega a parole perché, se $f'(x)=0$ in tutto un intervallo, $f$ è costante (quale teorema usi?)."],
    ] },
  ],
};
