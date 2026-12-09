// Mappa di derivate e integrali indefiniti nello stile unico (mappa mentale, nero + blu, A4 orizzontale
// fronte-retro). Stesso contenuto di contenuto_mappa.js (versione a riquadri, sostituita): formule e parole tali
// e quali, solo disposte come mappa mentale. Dalla radice del repo:
// node genera_mentale.js derivate-integrali ~/Documenti/Scuola/Mappe/Mappa_derivate_integrali.pdf

const facciate = [
  {
    centro: "Derivate<br><small>tutti i casi e regole</small>",
    rami: [
      { n: 1, h: "Fondamentali", lato: "dx", foglie: [
        { t: "$f=f(x)$" },
        { t: `<table>
          <tr><th>$y$</th><th>$y'$</th></tr>
          <tr><td>$x^{\\alpha}$</td><td>$\\alpha\\,x^{\\alpha-1}$</td></tr>
          <tr><td>$\\sqrt x$</td><td>$\\frac{1}{2\\sqrt x}$</td></tr>
          <tr><td>$\\frac1x$</td><td>$-\\frac{1}{x^2}$</td></tr>
          <tr><td>$e^x$</td><td>$e^x$</td></tr>
          <tr><td>$a^x$</td><td>$a^x\\ln a$</td></tr>
          <tr><td>$\\ln x$</td><td>$\\frac1x$</td></tr>
          <tr><td>$\\log_a x$</td><td>$\\frac1x\\log_a e$</td></tr>
          <tr><td>$\\sin x$</td><td>$\\cos x$</td></tr>
          <tr><td>$\\cos x$</td><td>$-\\sin x$</td></tr>
          <tr><td>$\\tan x$</td><td>$\\frac{1}{\\cos^2x}=1+\\tan^2x$</td></tr>
          <tr><td>$\\cot x$</td><td>$-\\frac{1}{\\sin^2x}=-(1+\\cot^2x)$</td></tr>
          <tr><td>$\\arcsin x$</td><td>$\\frac{1}{\\sqrt{1-x^2}}$</td></tr>
          <tr><td>$\\arccos x$</td><td>$-\\frac{1}{\\sqrt{1-x^2}}$</td></tr>
          <tr><td>$\\arctan x$</td><td>$\\frac{1}{1+x^2}$</td></tr>
          <tr><td>$\\text{arccot}\\,x$</td><td>$-\\frac{1}{1+x^2}$</td></tr>
        </table>` },
      ] },
      { n: 2, h: "Operazioni", lato: "dx", foglie: [
        { t: `<table>
          <tr><th>$y$</th><th>$y'$</th></tr>
          <tr><td>$k\\,f$</td><td>$k\\,f'$</td></tr>
          <tr><td>$f+g$</td><td>$f'+g'$</td></tr>
          <tr><td>$f\\,g$</td><td>$f'g+f\\,g'$</td></tr>
          <tr><td>$f\\,g\\,z$</td><td>$f'gz+fg'z+fgz'$</td></tr>
          <tr><td>$\\frac fg$</td><td>$\\frac{f'g-f\\,g'}{g^2}$</td></tr>
          <tr><td>$f(g(x))$</td><td>$f'(g(x))\\cdot g'(x)$</td></tr>
          <tr><td>$f(g(z(x)))$</td><td>$f'(g(z))\\,g'(z)\\,z'$</td></tr>
          <tr><td>$f^{\\,g}$</td><td>$f^{\\,g}\\left(g'\\ln f+g\\,\\frac{f'}{f}\\right)$</td></tr>
          <tr><td>$f^{-1}(y)$</td><td>$\\frac{1}{f'(x)}$</td></tr>
          <tr><td>$y''$</td><td>$(y')'$</td></tr>
        </table>` },
      ] },
      { n: 3, h: "Regole", lato: "sx", foglie: [
        { t: "$D\\,k=0$, &nbsp;$D\\,x=1$" },
      ] },
      { n: 5, h: "Composte", lato: "sx", foglie: [
        { t: `<table>
          <tr><th>$y$</th><th>$y'$</th></tr>
          <tr><td>$f^{\\alpha}$</td><td>$\\alpha\\,f^{\\alpha-1}\\,f'$</td></tr>
          <tr><td>$\\sqrt f$</td><td>$\\frac{f'}{2\\sqrt f}$</td></tr>
          <tr><td>$\\frac1f$</td><td>$-\\frac{f'}{f^2}$</td></tr>
          <tr><td>$e^f$</td><td>$e^f\\,f'$</td></tr>
          <tr><td>$a^f$</td><td>$a^f\\ln a\\;f'$</td></tr>
          <tr><td>$\\ln|f|$</td><td>$\\frac{f'}{f}$</td></tr>
          <tr><td>$\\log_a|f|$</td><td>$\\frac{f'}{f}\\log_a e$</td></tr>
          <tr><td>$\\sin f$</td><td>$\\cos f\\;f'$</td></tr>
          <tr><td>$\\cos f$</td><td>$-\\sin f\\;f'$</td></tr>
          <tr><td>$\\tan f$</td><td>$\\frac{f'}{\\cos^2f}$</td></tr>
          <tr><td>$\\cot f$</td><td>$-\\frac{f'}{\\sin^2f}$</td></tr>
          <tr><td>$\\arcsin f$</td><td>$\\frac{f'}{\\sqrt{1-f^2}}$</td></tr>
          <tr><td>$\\arccos f$</td><td>$-\\frac{f'}{\\sqrt{1-f^2}}$</td></tr>
          <tr><td>$\\arctan f$</td><td>$\\frac{f'}{1+f^2}$</td></tr>
          <tr><td>$\\text{arccot}\\,f$</td><td>$-\\frac{f'}{1+f^2}$</td></tr>
        </table>` },
      ] },
      { n: 6, h: "Definizione", forma: "riquadro", foglie: [
        { t: "$f'(x_0)=\\lim_{h\\to0}\\frac{f(x_0+h)-f(x_0)}{h}$" },
        { t: "<b>tangente</b>: $y-f(x_0)=f'(x_0)(x-x_0)$" },
        { t: "derivabile $\\Rightarrow$ continua (non il contrario)" },
        { t: "$f'>0$ ↗, $f'<0$ ↘, $f'=0$ tangente orizzontale" },
      ] },
      { n: 7, h: "Non derivabile in $x_0$", foglie: [
        { t: `<table>
          <tr><th>$f'_-(x_0)$, $f'_+(x_0)$</th><th>punto</th></tr>
          <tr><td>diversi, almeno uno finito</td><td><b>angoloso</b></td></tr>
          <tr><td>$+\\infty$ e $-\\infty$</td><td><b>cuspide</b></td></tr>
          <tr><td>tutti e due $+\\infty$ o $-\\infty$</td><td><b>flesso verticale</b></td></tr>
        </table>` },
      ] },
      { n: 4, h: "Hôpital", foglie: [
        { t: "$\\frac00$ o $\\frac\\infty\\infty$ → $\\lim\\frac fg=\\lim\\frac{f'}{g'}$" },
      ] },
      { n: 8, h: "Segno di $f'$ e $f''$", foglie: [
        { t: `<table>
          <tr><th>$f'$</th><th>$+\\ 0\\ -$</th><th>$-\\ 0\\ +$</th><th>$+\\ 0\\ +$</th></tr>
          <tr><td>punto</td><td><b>massimo</b></td><td><b>minimo</b></td><td>flesso orizzontale</td></tr>
        </table>` },
        { t: "$f''>0$ ∪, $f''<0$ ∩, cambia segno → <b>flesso</b>" },
      ] },
    ],
  },
  {
    centro: "Integrali indefiniti<br><small>tutti i casi e metodi</small>",
    rami: [
      { n: 1, h: "Immediati", lato: "dx", foglie: [
        { t: "⇐ derivate lette al contrario" },
        { t: "sempre $+c$; $\\alpha\\neq-1$" },
        { t: "$\\int f\\,dx=F+c\\iff F'=f$" },
        { t: "$\\int(f+g)=\\int f+\\int g$" },
        { t: "$\\int k\\,f=k\\int f$" },
        { t: `<table>
          <tr><th>$f$</th><th>$\\int$</th></tr>
          <tr><td>$x^{\\alpha}$</td><td>$\\frac{x^{\\alpha+1}}{\\alpha+1}$</td></tr>
          <tr><td>$\\frac1x$</td><td>$\\ln|x|$</td></tr>
          <tr><td>$e^x$</td><td>$e^x$</td></tr>
          <tr><td>$a^x$</td><td>$\\frac{a^x}{\\ln a}$</td></tr>
          <tr><td>$\\sin x$</td><td>$-\\cos x$</td></tr>
          <tr><td>$\\cos x$</td><td>$\\sin x$</td></tr>
          <tr><td>$\\frac{1}{\\cos^2x}$</td><td>$\\tan x$</td></tr>
          <tr><td>$\\frac{1}{\\sin^2x}$</td><td>$-\\cot x$</td></tr>
          <tr><td>$\\frac{1}{\\sqrt{1-x^2}}$</td><td>$\\arcsin x$</td></tr>
          <tr><td>$\\frac{1}{1+x^2}$</td><td>$\\arctan x$</td></tr>
          <tr><td>$\\frac{1}{k^2+x^2}$</td><td>$\\frac1k\\arctan\\frac xk$</td></tr>
        </table>` },
        { t: "$\\int\\tan x\\,dx=-\\ln|\\cos x|$" },
        { t: "$\\int\\cot x\\,dx=\\ln|\\sin x|$" },
        { t: "prima riscrivo: $\\sqrt[n]{x^m}=x^{\\frac mn}$, $\\frac{1}{x^n}=x^{-n}$; manca un numero $\\to$ moltiplico e divido" },
      ] },
      { n: 2, h: "Sostituzione", forma: "catena", foglie: [
        { t: "radice $=t$" }, { t: "ricavo $x$" }, { t: "$dx$ ($\\sqrt x=t$ → $dx=2t\\,dt$)" },
        { t: "sostituisco <b>tutto</b>" }, { t: "torno a $x$" },
      ] },
      { n: 3, h: "Per parti", lato: "sx", da: "derivata del prodotto", foglie: [
        { t: "$\\int f\\,g'\\,dx=f\\,g-\\int f'g\\,dx$<br>con $x^n\\cdot$ ($\\sin$, $\\cos$, $e^x$, $\\ln$): derivo $x^n$, $\\ln$, $\\arctan$" },
        { t: "$f$ la <b>derivo</b>, $g'$ la <b>integro</b>" },
        { t: "da soli: $1\\cdot\\ln x$ → $\\int\\ln x\\,dx=x\\ln x-x+c$" },
        { t: "$x^2$: due volte; $e^x\\sin x$: torna $I$, porto a sinistra" },
      ] },
      { n: 4, h: "Trovare $c$", foglie: [
        { t: "$P(x_0;y_0)$ → $F(x_0)+c=y_0$; dato $f''$ → $c_1$, $c_2$" },
      ] },
      { n: 5, h: "Fratte", lato: "sx", foglie: [
        { t: "$\\int\\frac{N(x)}{D(x)}\\,dx$" },
        { t: `<table>
          <tr><th>caso</th><th>faccio</th></tr>
          <tr><td>gr. $N\\geq$ gr. $D$</td><td>divisione</td></tr>
          <tr><td>$N=D'$</td><td>$\\ln|D|$</td></tr>
          <tr><td>$D$ 2° gr., $\\Delta>0$</td><td>$\\frac{A}{x-x_1}+\\frac{B}{x-x_2}$</td></tr>
          <tr><td>$\\Delta=0$</td><td>$\\frac{A}{x-x_1}+\\frac{B}{(x-x_1)^2}$</td></tr>
          <tr><td>$\\Delta<0$</td><td>completo il quadrato $(x-h)^2+k^2$</td></tr>
          <tr><td>grado $D>2$</td><td>$\\frac{A}{x-a}+\\frac{Bx+C}{\\text{trin. }\\Delta<0}$</td></tr>
        </table>` },
        { t: "$A$, $B$: metto le radici di $D$ al posto di $x$<br>$\\frac{B}{(x-a)^2}\\to-\\frac{B}{x-a}$" },
        { t: "$\\frac{A}{ax+b}\\to\\frac Aa\\ln|ax+b|$" },
        { t: "$\\frac{1}{(x-h)^2+k^2}\\to\\frac1k\\arctan\\frac{x-h}{k}$" },
        { t: "$x^2+px+q=\\left(x+\\frac p2\\right)^2+q-\\frac{p^2}{4}$" },
      ] },
      { n: 6, h: "Composti", lato: "sx", foglie: [
        { t: `<table>
          <tr><th>comp.</th><th>$\\int$</th></tr>
          <tr><td>$f^{\\alpha}\\,f'$</td><td>$\\frac{f^{\\alpha+1}}{\\alpha+1}$</td></tr>
          <tr><td>$\\frac{f'}{f}$</td><td>$\\ln|f|$</td></tr>
          <tr><td>$e^f\\,f'$</td><td>$e^f$</td></tr>
          <tr><td>$a^f\\,f'$</td><td>$\\frac{a^f}{\\ln a}$</td></tr>
          <tr><td>$\\sin f\\;f'$</td><td>$-\\cos f$</td></tr>
          <tr><td>$\\cos f\\;f'$</td><td>$\\sin f$</td></tr>
          <tr><td>$\\frac{f'}{\\cos^2f}$</td><td>$\\tan f$</td></tr>
          <tr><td>$\\frac{f'}{\\sin^2f}$</td><td>$-\\cot f$</td></tr>
          <tr><td>$\\frac{f'}{\\sqrt{1-f^2}}$</td><td>$\\arcsin f$</td></tr>
          <tr><td>$\\frac{f'}{1+f^2}$</td><td>$\\arctan f$</td></tr>
          <tr><td>$\\frac{f'}{k^2+f^2}$</td><td>$\\frac1k\\arctan\\frac fk$</td></tr>
        </table>` },
        { t: "manca una $x$ → altro metodo" },
      ] },
    ],
  },
];
facciate.legenda = "⇐ si collega a";
module.exports = facciate;
