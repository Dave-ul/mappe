// Soluzioni di esercizi.js; ogni risultato è controllato da verifica.py. Dalla radice del repo:
// node genera_doc.js derivate-rolle/soluzioni.js ~/Documenti/Scuola/Fonti/Matematica/Spiegazioni/Soluzioni_derivate_rolle_lagrange.pdf
module.exports = {
  titolo: "Soluzioni · Derivate, Rolle e Lagrange",
  blocchi: [
    { t: "titolo", testo: "Soluzioni: derivate, teorema di Lagrange e teorema di Rolle",
      sotto: "Correggi con una penna di un altro colore. Un risultato scritto in forma diversa può essere giusto: controlla semplificando." },

    { t: "sez", testo: "D · Derivate" },
    { t: "sol", n: "D1", righe: [
      "Quoziente, con $D[e^{x^2}]=e^{x^2}\\cdot2x$: $\\ y'=\\dfrac{2x\\,e^{x^2}\\cdot3x-e^{x^2}\\cdot3}{9x^2}=\\dfrac{3e^{x^2}(2x^2-1)}{9x^2}=\\dfrac{(2x^2-1)\\,e^{x^2}}{3x^2}$",
      "<b>Occhio</b>: nel quaderno (2/10) c'è $e^{2x}$ al posto di $e^{x^2}\\cdot2x$: è sbagliato.",
    ] },
    { t: "sol", n: "D2", righe: [
      "$D\\sqrt[3]{x^2-1}=\\dfrac{2x}{3\\sqrt[3]{(x^2-1)^2}}$; quoziente: $\\ y'=\\dfrac{\\frac{2x}{3\\sqrt[3]{(x^2-1)^2}}\\cdot x-\\sqrt[3]{x^2-1}}{x^2}$",
      "moltiplico sopra e sotto per $3\\sqrt[3]{(x^2-1)^2}$: $\\ y'=\\dfrac{2x^2-3(x^2-1)}{3x^2\\sqrt[3]{(x^2-1)^2}}=\\dfrac{3-x^2}{3x^2\\sqrt[3]{(x^2-1)^2}}$",
    ] },
    { t: "sol", n: "D3", righe: [
      "$D\\ln\\frac{3}{x^2}=\\dfrac{x^2}{3}\\cdot\\left(-\\dfrac{6}{x^3}\\right)=-\\dfrac2x$ &nbsp; (oppure $\\ln3-2\\ln|x|$)",
      "$y'=\\dfrac{\\cos x\\cdot\\ln\\frac{3}{x^2}+\\frac{2}{x}\\sin x}{\\ln^2\\frac{3}{x^2}}=\\dfrac{\\cos x}{\\ln\\frac3{x^2}}+\\dfrac{2\\sin x}{x\\ln^2\\frac3{x^2}}$",
    ] },
    { t: "due", sx: [
      { t: "sol", n: "D4", righe: ["$y'=2e^{\\frac1x}\\cdot\\left(-\\dfrac{1}{x^2}\\right)=-\\dfrac{2e^{\\frac1x}}{x^2}$"] },
      { t: "sol", n: "D6", righe: ["$y=(x^2+1)^{-\\frac43}$", "$y'=-\\frac43(x^2+1)^{-\\frac73}\\cdot2x=-\\dfrac{8x}{3\\sqrt[3]{(x^2+1)^7}}$"] },
      { t: "sol", n: "D7", righe: ["$y'=2\\ln(x+3)\\cdot\\dfrac{1}{x+3}=\\dfrac{2\\ln(x+3)}{x+3}$"] },
    ], dx: [
      { t: "sol", n: "D5", righe: ["$y'=\\dfrac{\\frac{2}{x}(x^2+1)-2x\\ln x^2}{(x^2+1)^2}$", "$=\\dfrac{2(x^2+1)-2x^2\\ln x^2}{x(x^2+1)^2}$"] },
      { t: "sol", n: "D9", righe: ["$y'=\\dfrac{\\frac{2}{x^2}}{1-\\frac2x}=\\dfrac{2}{x^2-2x}=\\dfrac{2}{x(x-2)}$"] },
      { t: "sol", n: "D10", righe: ["prodotto: $y'=e^x+(x-3)e^x=(x-2)\\,e^x$"] },
    ] },
    { t: "sol", n: "D8", righe: [
      "quoziente: $\\ y'=\\dfrac{(-8\\sin x\\cos x)\\cos x-(1-4\\sin^2x)(-\\sin x)}{\\cos^2x}=\\dfrac{\\sin x\\,(-8\\cos^2x+1-4\\sin^2x)}{\\cos^2x}$",
      "con $\\sin^2x=1-\\cos^2x$: $-8\\cos^2x+1-4+4\\cos^2x=-4\\cos^2x-3$, quindi $\\ y'=-\\dfrac{\\sin x\\,(4\\cos^2x+3)}{\\cos^2x}=-\\sin x\\left(4+\\dfrac{3}{\\cos^2x}\\right)$",
    ] },
    { t: "sol", n: "D11", righe: [
      "semplifico prima: $\\ln\\frac{1}{x+2}=-\\ln(x+2)$, quindi $y=\\ln^2(x+2)$ e $\\ y'=\\dfrac{2\\ln(x+2)}{x+2}$",
      "senza semplificare: $y'=2\\ln\\frac1{x+2}\\cdot(x+2)\\cdot\\left(-\\frac{1}{(x+2)^2}\\right)=-\\dfrac{2\\ln\\frac{1}{x+2}}{x+2}$, che è lo stesso",
    ] },

    { t: "sez", testo: "R · Rolle" },
    { t: "sol", n: "R1", righe: [
      "polinomio: continuo in $[0;4]$, derivabile in $]0;4[$ ✓; $f(0)=1$, $f(4)=16-16+1=1$ ✓",
      "$f'(x)=2x-4=0\\Rightarrow c=2\\in]0;4[$ (è il vertice della parabola)",
    ] },
    { t: "sol", n: "R2", righe: [
      "polinomio ✓; $f(-\\sqrt3)=-3\\sqrt3+3\\sqrt3=0$, $f(\\sqrt3)=3\\sqrt3-3\\sqrt3=0$ ✓",
      "$f'(x)=3x^2-3=0\\Rightarrow c=\\pm1$, tutti e due in $]-\\sqrt3;\\sqrt3[$: i punti sono <b>due</b> (il teorema dice «almeno uno»)",
    ] },
    { t: "sol", n: "R3", righe: [
      "$|x|$ è continua in $[-1;1]$ ma <b>non derivabile in 0</b> (punto angoloso), che è interno: la seconda ipotesi manca e il teorema <b>non si applica</b>",
      "infatti $f'(x)=-1$ per $x<0$ e $f'(x)=1$ per $x>0$: non esiste nessun $c$ con $f'(c)=0$",
    ] },

    { t: "sez", testo: "L · Lagrange" },
    { t: "sol", n: "L1", righe: [
      "polinomio ✓; $\\dfrac{f(3)-f(0)}{3-0}=\\dfrac{27}{3}=9$; $f'(c)=3c^2=9\\Rightarrow c=\\pm\\sqrt3$; in $]0;3[$ solo $c=\\sqrt3\\approx1{,}73$",
    ] },
    { t: "sol", n: "L2", righe: [
      "$\\ln x$ è continua e derivabile per $x>0$, quindi in $[1;e]$ ✓; $\\dfrac{\\ln e-\\ln1}{e-1}=\\dfrac{1}{e-1}$",
      "$f'(c)=\\dfrac1c=\\dfrac1{e-1}\\Rightarrow c=e-1\\approx1{,}72\\in]1;e[$ ✓",
    ] },
    { t: "sol", n: "L3", righe: [
      "$\\sqrt x$ è continua in $[0;4]$ e derivabile per $x>0$, quindi in $]0;4[$: le ipotesi ci sono, perché agli estremi la derivabilità <b>non serve</b>",
      "$\\dfrac{\\sqrt4-\\sqrt0}{4}=\\dfrac12$; $f'(c)=\\dfrac{1}{2\\sqrt c}=\\dfrac12\\Rightarrow\\sqrt c=1\\Rightarrow c=1\\in]0;4[$",
    ] },

    { t: "sez", testo: "C · Conseguenze" },
    { t: "sol", n: "C1", righe: [
      "$f'(x)=2\\sin x\\cos x$, $\\ g'(x)=-2\\cos x\\cdot(-\\sin x)=2\\sin x\\cos x$: stessa derivata, quindi per il secondo teorema $f-g$ è costante",
      "$f(x)-g(x)=\\sin^2x+\\cos^2x=1$: la costante è $k=1$",
    ] },
    { t: "sol", n: "C2", righe: [
      "Prendo un punto $x$ qualsiasi e applico Lagrange a $[a;x]$: $\\frac{f(x)-f(a)}{x-a}=f'(c)=0$, quindi $f(x)=f(a)$ per ogni $x$: la funzione vale sempre lo stesso.",
    ] },
  ],
};
