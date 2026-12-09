// Mappa sugli integrali indefiniti nello stile unico (mappa mentale, nero + blu, A4 orizzontale fronte-retro).
// Stesso contenuto di contenuto_mappa.js (versione a riquadri, sostituita): formule e parole tali e quali,
// solo disposte come mappa mentale. Dalla radice del repo:
// node genera_mentale.js integrali ~/Documenti/Scuola/Mappe/Mappa_integrali.pdf

const facciate = [
  {
    centro: "Integrali indefiniti<br><small>regole e quale metodo</small>",
    rami: [
      { n: 1, h: "Definizione", lato: "dx", foglie: [
        { t: "$F'(x)=f(x)$ $\\iff$ $\\int f(x)\\,dx=F(x)+c$" },
        { t: "<b>controllo</b>: derivo il risultato" },
      ] },
      { n: 4, h: "Vedo → uso", lato: "sx", foglie: [
        { t: `<table>
          <tr><th>vedo</th><th>uso</th></tr>
          <tr><td>è in tabella</td><td><b>immediato</b></td></tr>
          <tr><td>$f$ e accanto $f'$</td><td><b>composta</b></td></tr>
          <tr><td>$x^n\\cdot$ ($\\sin$, $\\cos$, $e^x$, $\\ln$)</td><td><b>per parti</b></td></tr>
          <tr><td>$\\sqrt x$</td><td><b>sostituzione</b></td></tr>
          <tr><td>$\\frac{\\text{polinomio}}{\\text{polinomio}}$</td><td><b>fratte</b></td></tr>
        </table>` },
      ] },
      { n: 2, h: "Linearità", lato: "dx", foglie: [
        { t: "$\\int(f+g)\\,dx=\\int f\\,dx+\\int g\\,dx$" },
        { t: "$\\int k\\,f\\,dx=k\\int f\\,dx$" },
      ] },
      { n: 3, h: "Composte", lato: "dx", da: "immediati", foglie: [
        { t: "come gli immediati, con $f$ al posto di $x$ e $f'$ accanto" },
        { t: "$\\int f^{\\alpha}f'\\,dx=\\frac{f^{\\alpha+1}}{\\alpha+1}+c$" },
        { t: "$\\int\\frac{f'}{f}\\,dx=\\ln|f|+c$" },
        { t: "$\\int\\frac{f'}{k^2+f^2}\\,dx=\\frac1k\\arctan\\frac fk+c$" },
        { t: "manca un numero $\\to$ moltiplico e divido" },
      ] },
      { n: 5, h: "Immediati", lato: "sx", da: "derivate lette al contrario", foglie: [
        { t: `<table>
          <tr><th>$f(x)$</th><th>$\\int f(x)\\,dx$</th></tr>
          <tr><td>$x^{\\alpha}$ <i>($\\alpha\\neq-1$)</i></td><td>$\\frac{x^{\\alpha+1}}{\\alpha+1}+c$</td></tr>
          <tr><td>$\\frac1x$</td><td>$\\ln|x|+c$</td></tr>
          <tr><td>$e^x$</td><td>$e^x+c$</td></tr>
          <tr><td>$a^x$</td><td>$\\frac{a^x}{\\ln a}+c$</td></tr>
          <tr><td>$\\sin x$</td><td>$-\\cos x+c$</td></tr>
          <tr><td>$\\cos x$</td><td>$\\sin x+c$</td></tr>
          <tr><td>$\\frac{1}{\\cos^2x}$</td><td>$\\tan x+c$</td></tr>
          <tr><td>$\\frac{1}{\\sin^2x}$</td><td>$-\\cot x+c$</td></tr>
          <tr><td>$\\frac{1}{\\sqrt{1-x^2}}$</td><td>$\\arcsin x+c$</td></tr>
          <tr><td>$\\frac{1}{1+x^2}$</td><td>$\\arctan x+c$</td></tr>
        </table>` },
        { t: "prima riscrivo: $\\sqrt[n]{x^m}=x^{\\frac mn}$, $\\frac{1}{x^n}=x^{-n}$" },
      ] },
    ],
  },
  {
    centro: "Integrali indefiniti<br><small>metodi · retro</small>",
    rami: [
      { n: 1, h: "Per parti", lato: "dx", da: "derivata del prodotto", foglie: [
        { t: "$\\int f\\,g'\\,dx=f\\,g-\\int f'\\,g\\,dx$" },
        { t: "derivo $x^n$, $\\ln$, $\\arctan$" },
      ] },
      { n: 4, h: "Sostituzione", lato: "sx", foglie: [
        { t: "$\\sqrt x=t$ → $dx=2t\\,dt$" },
        { t: "→ torno a $x$" },
      ] },
      { n: 2, h: "$A$, $B$", lato: "dx", foglie: [
        { t: "metto le radici di $D$ al posto di $x$" },
      ] },
      { n: 3, h: "Cosa esce", lato: "dx", foglie: [
        { t: "<b>fattore</b> → <b>dà</b>" },
        { t: "$\\frac{A}{x-a}$ → $A\\ln|x-a|$" },
        { t: "$\\frac{B}{(x-a)^2}$ → $-\\frac{B}{x-a}$" },
        { t: "$\\frac{1}{(x-h)^2+k^2}$ → $\\frac1k\\arctan\\frac{x-h}{k}$" },
      ] },
      { n: 5, h: "Fratte", lato: "sx", foglie: [
        { t: "$\\int\\frac{N(x)}{D(x)}\\,dx$" },
        { t: "grado $N\\geq$ grado $D$ $\\to$ divisione" },
        { t: "$N=D'$ $\\to$ $\\ln|D|+c$" },
        { t: "$D$ di 2° grado $\\to$ $\\Delta$" },
        { t: "$\\Delta>0$ $\\to$ $\\frac{A}{x-x_1}+\\frac{B}{x-x_2}$" },
        { t: "$\\Delta=0$ $\\to$ $\\frac{A}{x-x_1}+\\frac{B}{(x-x_1)^2}$" },
        { t: "$\\Delta<0$ $\\to$ completo il quadrato" },
        { t: "$D$ di grado $>2$ $\\to$ scompongo: $\\frac{A}{x-a}+\\frac{Bx+C}{\\text{trinomio}\\ \\Delta<0}$" },
      ] },
    ],
  },
];
facciate.legenda = "⇐ si collega a";
module.exports = facciate;
