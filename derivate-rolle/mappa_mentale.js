// Mappa d'esame di Matematica: fronte teoremi di Lagrange e di Rolle, retro tutte le derivate (dal 2026-12-12, prima
// in Mappa_derivate_integrali e nello studio di funzione). A4 verticale, nero + blu, forme miste.
// Solo formule, condizioni e passi a parole chiave; niente esempi svolti. Formule controllate da verifica.py.
// Dalla radice del repo: node genera_albero.js derivate-rolle ~/Documenti/Scuola/Mappe/Matematica/Mappa_derivate_rolle_lagrange.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Teoremi del calcolo differenziale<br><small>derivata · Lagrange · Rolle · conseguenze</small>",
    rami: [
      { n: 1, h: "Derivata", forma: "riquadro", foglie: [
        { t: "$f'(x_0)=\\displaystyle\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0)}{h}$" },
        { t: "tangente: $y-f(x_0)=f'(x_0)(x-x_0)$" },
      ] },
      { n: 2, h: "Derivabile e continua", foglie: [
        { t: "derivabile ⇒ <b>continua</b>" },
        { t: "continua ⇏ derivabile: <b>punto angoloso</b> ($|x|$ in 0), tangente verticale" },
        { t: "$f'$ = pendenza della tangente; $s'(t)$ = velocità, $s''(t)$ = accelerazione" },
        { t: "$f'>0$ sale · $f'<0$ scende · $f'=0$ tangente orizzontale" },
      ] },
      { n: 3, h: "Teorema di Lagrange (valore medio)", forma: "riquadro", foglie: [
        { t: "$f$ continua in $[a;b]$, derivabile in $]a;b[$" },
        { t: "$\\exists\\,c\\in]a;b[:\\ f'(c)=\\dfrac{f(b)-f(a)}{b-a}$" },
      ] },
      { n: 4, h: "Lagrange: significato", foglie: [
        { t: "tangente in $c$ <b>parallela</b> alla secante $AB$" },
        { t: "$m_{AB}=\\tan\\alpha=\\frac{f(b)-f(a)}{b-a}$" },
        { t: "velocità istantanea = velocità <b>media</b> in almeno un istante" },
        { t: "<b>almeno</b> un punto $c$: possono essere più di uno" },
        { t: "intervallo <b>chiuso e limitato</b>; $c$ <b>interno</b>" },
      ] },
      { n: 5, h: "Teorema di Rolle", forma: "riquadro", foglie: [
        { t: "$f$ continua in $[a;b]$, derivabile in $]a;b[$, $f(a)=f(b)$" },
        { t: "$\\exists\\,c\\in]a;b[:\\ f'(c)=0$" },
      ] },
      { n: 6, h: "Lagrange e Rolle", forma: "confronto", colonne: [
        { h: "Lagrange", foglie: [{ t: "estremi qualsiasi" }, { t: "$f'(c)=\\frac{f(b)-f(a)}{b-a}$" }, { t: "tangente ∥ secante $AB$" }] },
        { h: "Rolle", foglie: [{ t: "$f(a)=f(b)$" }, { t: "$f'(c)=0$" }, { t: "tangente ∥ asse $x$" }] },
      ] },
      { n: 7, h: "Conseguenze di Lagrange", forma: "catena", foglie: [
        { t: "$f'(x)=0\\ \\forall x\\in]a;b[$ ⇒ $f$ <b>costante</b> in $[a;b]$" },
        { t: "$f'(x)=g'(x)$ ⇒ $f(x)-g(x)=k$" },
        { t: "⇐ si collega a: primitive, $+c$" },
      ] },
      { n: 8, h: "Ipotesi che mancano", foglie: [
        { t: tab(["vedo", "è"], [
          ["salto, asintoto o buco in $[a;b]$", "non continua"],
          ["$|\\ldots|$ che si annulla dentro", "punto angoloso"],
          ["$\\sqrt[n]{\\ldots}$ che si annulla dentro", "tangente verticale"],
          ["$f(a)\\neq f(b)$", "Rolle no, Lagrange sì"],
        ]) },
        { t: "ipotesi <b>sufficienti</b>, non necessarie: senza, $c$ può esistere o no" },
      ] },
      { n: 9, h: "Come si applica", forma: "passi", foglie: [
        { t: "<b>continuità</b> in $[a;b]$: denominatori, $\\ln$ ($>0$), radici pari ($\\ge0$)" },
        { t: "<b>derivabilità</b> in $]a;b[$ (agli estremi non serve)" },
        { t: "Rolle: $f(a)=f(b)$" },
        { t: "calcola $f'(x)$, risolvi $f'(c)=\\frac{f(b)-f(a)}{b-a}$ (Rolle: $=0$)" },
        { t: "tieni solo $a<c<b$" },
      ] },
    ],
  },
  {
    centro: "Derivate<br><small>fondamentali · composte · regole</small>",
    rami: [
      { n: 1, h: "Fondamentali", foglie: [
        { t: tab(["$y$", "$y'$"], [
          ["$k$", "$0$"],
          ["$x$", "$1$"],
          ["$x^{\\alpha}$", "$\\alpha\\,x^{\\alpha-1}$"],
          ["$\\sqrt x$", "$\\frac{1}{2\\sqrt x}$"],
          ["$\\sqrt[n]{x}$", "$\\frac{1}{n\\sqrt[n]{x^{n-1}}}$"],
          ["$\\frac1x$", "$-\\frac{1}{x^2}$"],
          ["$e^x$", "$e^x$"],
          ["$a^x$", "$a^x\\ln a$"],
          ["$\\ln x$", "$\\frac1x$"],
          ["$\\log_a x$", "$\\frac1x\\log_a e=\\frac{1}{x\\ln a}$"],
          ["$\\sin x$", "$\\cos x$"],
          ["$\\cos x$", "$-\\sin x$"],
          ["$\\tan x$", "$\\frac{1}{\\cos^2x}=1+\\tan^2x$"],
          ["$\\cot x$", "$-\\frac{1}{\\sin^2x}=-(1+\\cot^2x)$"],
          ["$\\arcsin x$", "$\\frac{1}{\\sqrt{1-x^2}}$"],
          ["$\\arccos x$", "$-\\frac{1}{\\sqrt{1-x^2}}$"],
          ["$\\arctan x$", "$\\frac{1}{1+x^2}$"],
          ["$\\text{arccot}\\,x$", "$-\\frac{1}{1+x^2}$"],
        ]) },
      ] },
      { n: 2, h: "Composte ($f=f(x)$)", da: "fondamentali con $f$ al posto di $x$, per $f'$", foglie: [
        { t: tab(["$y$", "$y'$"], [
          ["$f^{\\alpha}$", "$\\alpha\\,f^{\\alpha-1}\\,f'$"],
          ["$\\sqrt f$", "$\\frac{f'}{2\\sqrt f}$"],
          ["$\\sqrt[n]{f}$", "$\\frac{f'}{n\\sqrt[n]{f^{n-1}}}$"],
          ["$\\frac1f$", "$-\\frac{f'}{f^2}$"],
          ["$e^f$", "$e^f\\,f'$"],
          ["$a^f$", "$a^f\\ln a\\;f'$"],
          ["$\\ln|f|$", "$\\frac{f'}{f}$"],
          ["$\\log_a|f|$", "$\\frac{f'}{f}\\log_a e=\\frac{f'}{f\\ln a}$"],
          ["$\\sin f$", "$\\cos f\\;f'$"],
          ["$\\cos f$", "$-\\sin f\\;f'$"],
          ["$\\tan f$", "$\\frac{f'}{\\cos^2f}$"],
          ["$\\cot f$", "$-\\frac{f'}{\\sin^2f}$"],
          ["$\\arcsin f$", "$\\frac{f'}{\\sqrt{1-f^2}}$"],
          ["$\\arccos f$", "$-\\frac{f'}{\\sqrt{1-f^2}}$"],
          ["$\\arctan f$", "$\\frac{f'}{1+f^2}$"],
          ["$\\text{arccot}\\,f$", "$-\\frac{f'}{1+f^2}$"],
        ]) },
      ] },
      { n: 3, h: "Operazioni", largo: true, foglie: [
        { t: tab(["$y$", "$y'$", "$y$", "$y'$"], [
          ["$k\\,f$", "$k\\,f'$", "$f+g$", "$f'+g'$"],
          ["$f\\,g$", "$f'g+f\\,g'$", "$f\\,g\\,z$", "$f'gz+fg'z+fgz'$"],
          ["$\\frac fg$", "$\\frac{f'g-f\\,g'}{g^2}$", "$f(g(x))$", "$f'(g(x))\\cdot g'(x)$"],
          ["$f(g(z(x)))$", "$f'(g(z))\\,g'(z)\\,z'$", "$f^{\\,g}$", "$f^{\\,g}\\left(g'\\ln f+g\\,\\frac{f'}{f}\\right)$"],
          ["$f^{-1}(y)$", "$\\frac{1}{f'(x)}$", "$y''$", "$(y')'$"],
        ]) },
        { t: "prima riscrivo: $\\ln\\frac1f=-\\ln f$, $\\sqrt[n]{x^m}=x^{\\frac mn}$" },
      ] },
    ],
  },
];
