// Mappa sugli integrali indefiniti nello stile unico ad albero (A4 verticale fronte-retro, nero + blu).
// Contiene tutte le parole e formule di contenuto_mappa.js (versione a riquadri, sostituita) e, dal 2026-12-09,
// le formule della spiegazione completa (libro cap. 22, appunti 12/10-23/11) per riempire il foglio.
// Dalla radice del repo: node genera_albero.js integrali ~/Documenti/Scuola/Mappe/Matematica/Mappa_integrali.pdf

const facciate = [
  {
    centro: "Integrali indefiniti<br><small>regole e quale metodo</small>",
    rami: [
      { n: 1, h: "Definizione", forma: "riquadro", foglie: [
        { t: "$F'(x)=f(x)$ $\\iff$ $\\int f(x)\\,dx=F(x)+c$" },
        { t: "$F$ = <b>primitiva</b> di $f$; $dx$: la variabile è $x$" },
        { t: "<b>controllo</b>: derivo il risultato" },
      ] },
      { n: 2, h: "Linearità", foglie: [
        { t: "$\\int(f+g)\\,dx=\\int f\\,dx+\\int g\\,dx$" },
        { t: "$\\int k\\,f\\,dx=k\\int f\\,dx$" },
      ] },
      { n: 3, h: "Composte", da: "immediati", foglie: [
        { t: "come gli immediati, con $f$ al posto di $x$ e $f'$ accanto" },
        { t: "$\\int f^{\\alpha}f'\\,dx=\\frac{f^{\\alpha+1}}{\\alpha+1}+c$" },
        { t: "$\\int\\frac{f'}{f}\\,dx=\\ln|f|+c$" },
        { t: "$\\int f'e^{f}\\,dx=e^{f}+c$" },
        { t: "$\\int f'\\cos f\\,dx=\\sin f+c$" },
        { t: "$\\int f'\\sin f\\,dx=-\\cos f+c$" },
        { t: "$\\int\\frac{f'}{1+f^2}\\,dx=\\arctan f+c$" },
        { t: "$\\int\\frac{f'}{k^2+f^2}\\,dx=\\frac1k\\arctan\\frac fk+c$" },
        { t: "manca un numero $\\to$ moltiplico e divido" },
        { t: "manca una $x$ $\\to$ non si può: altro metodo" },
      ] },
      { n: 4, h: "Vedo → uso", foglie: [
        { t: `<table>
          <tr><th>vedo</th><th>uso</th></tr>
          <tr><td>è in tabella</td><td><b>immediato</b></td></tr>
          <tr><td>$f$ e accanto $f'$</td><td><b>composta</b></td></tr>
          <tr><td>$x^n\\cdot$ ($\\sin$, $\\cos$, $e^x$, $\\ln$, $\\arctan$)</td><td><b>per parti</b></td></tr>
          <tr><td>$\\sqrt x$</td><td><b>sostituzione</b></td></tr>
          <tr><td>$\\frac{\\text{polinomio}}{\\text{polinomio}}$</td><td><b>fratte</b></td></tr>
        </table>` },
      ] },
      { n: 5, h: "Derivate che servono", foglie: [
        { t: "<b>prodotto</b>: $D[f\\cdot g]=f'g+f\\,g'$" },
        { t: "<b>composta</b>: $D[f(g)]=f'(g)\\cdot g'$" },
        { t: "$D[x^n]=n\\,x^{n-1}$, $D[a^x]=a^x\\ln a$" },
      ] },
      { n: 6, h: "Immediati", da: "derivate lette al contrario", foglie: [
        { t: `<table>
          <tr><th>$f(x)$</th><th>$\\int f(x)\\,dx$</th></tr>
          <tr><td>$k$</td><td>$kx+c$</td></tr>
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
          <tr><td>$\\tan x$</td><td>$-\\ln|\\cos x|+c$</td></tr>
          <tr><td>$\\cot x$</td><td>$\\ln|\\sin x|+c$</td></tr>
        </table>` },
      ] },
      { n: 7, h: "Prima riscrivo", foglie: [
        { t: "$\\sqrt[n]{x^m}=x^{\\frac mn}$, $\\frac{1}{x^n}=x^{-n}$" },
        { t: "$x^a\\cdot x^b=x^{a+b}$, $\\frac{x^a}{x^b}=x^{a-b}$" },
        { t: "$a^{x+1}=a\\cdot a^x$, $\\frac{a^x}{b^x}=\\left(\\frac ab\\right)^x$" },
        { t: "spezzo: $\\frac{A+B}{x}=\\frac Ax+\\frac Bx$" },
        { t: "semplifico: $\\frac{x^2-4}{x-2}=x+2$" },
        { t: "sviluppo i quadrati: $(a+b)^2=a^2+2ab+b^2$" },
      ] },
      { n: 8, h: "Errori da evitare", foglie: [
        { t: "sempre $+c$; modulo nel $\\ln|\\ldots|$" },
        { t: "$\\alpha=-1$ $\\to$ $\\ln|x|$, non $\\frac{x^0}{0}$" },
        { t: "$\\int\\frac{1}{x^2}\\,dx=-\\frac1x+c$: potenza, non $\\ln$" },
        { t: "$\\int\\sin x\\,dx=-\\cos x+c$: occhio al segno" },
        { t: "$\\int f\\cdot g\\neq\\int f\\cdot\\int g$" },
        { t: "composte: divido per il numero aggiunto" },
      ] },
    ],
  },
  {
    centro: "Integrali indefiniti<br><small>metodi · retro</small>",
    rami: [
      { n: 1, h: "Per parti", da: "derivata del prodotto", foglie: [
        { t: "$\\int f\\,g'\\,dx=f\\,g-\\int f'\\,g\\,dx$" },
        { t: "$f$ la <b>derivo</b>, $g'$ la <b>integro</b>" },
        { t: "derivo $x^n$, $\\ln$, $\\arctan$" },
        { t: `<table>
          <tr><th>se c'è</th><th>derivo</th></tr>
          <tr><td>$x^n\\cdot$ $\\sin$, $\\cos$, $e^x$</td><td>$x^n$</td></tr>
          <tr><td>$x^n\\cdot$ $\\ln$, $\\arctan$, $\\arcsin$</td><td>$\\ln$, $\\arctan$, $\\arcsin$</td></tr>
          <tr><td>$x\\cdot\\frac{1}{\\cos^2x}$</td><td>$x$</td></tr>
        </table>` },
        { t: "da soli: $1\\cdot\\ln x$, $1\\cdot\\arctan x$ → integro l'1" },
        { t: "$\\int\\ln x\\,dx=x\\ln x-x+c$" },
        { t: "$x^2$: per parti <b>due volte</b>" },
        { t: "$e^x\\sin x$: dopo due volte torna $I$ → porto a sinistra e divido" },
      ] },
      { n: 2, h: "$A$, $B$", foglie: [
        { t: "metto le radici di $D$ al posto di $x$" },
        { t: "oppure: uguaglio i coefficienti delle stesse potenze di $x$" },
      ] },
      { n: 3, h: "Cosa esce", foglie: [
        { t: `<table>
          <tr><th>fattore</th><th>dà</th></tr>
          <tr><td>$\\frac{A}{x-a}$</td><td>$A\\ln|x-a|$</td></tr>
          <tr><td>$\\frac{1}{ax+b}$</td><td>$\\frac1a\\ln|ax+b|$</td></tr>
          <tr><td>$\\frac{B}{(x-a)^2}$</td><td>$-\\frac{B}{x-a}$</td></tr>
          <tr><td>$\\frac{D'}{D}$</td><td>$\\ln|D|$</td></tr>
          <tr><td>$\\frac{1}{x^2+k^2}$</td><td>$\\frac1k\\arctan\\frac xk$</td></tr>
          <tr><td>$\\frac{1}{(x-h)^2+k^2}$</td><td>$\\frac1k\\arctan\\frac{x-h}{k}$</td></tr>
        </table>` },
      ] },
      { n: 4, h: "Sostituzione", forma: "passi", foglie: [
        { t: "$\\sqrt x=t$ → $dx=2t\\,dt$" },
        { t: "radice $=t$ → ricavo $x$: $\\sqrt{x+k}=t$ → $x=t^2-k$" },
        { t: "differenzio: $dx=2t\\,dt$" },
        { t: "sostituisco <b>tutto</b>, anche $dx$ → integro in $t$" },
        { t: "torno a $x$" },
      ] },
      { n: 5, h: "Fratte", foglie: [
        { t: "$\\int\\frac{N(x)}{D(x)}\\,dx$" },
        { t: "grado $N\\geq$ grado $D$ $\\to$ divisione: $\\frac ND=Q+\\frac RD$" },
        { t: "$N=D'$ $\\to$ $\\ln|D|+c$" },
        { t: "$D$ di 1° grado $\\to$ $\\int\\frac{dx}{ax+b}=\\frac1a\\ln|ax+b|+c$" },
        { t: "$D$ di 2° grado $\\to$ $\\Delta$" },
        { t: "$\\Delta>0$ $\\to$ $\\frac{A}{x-x_1}+\\frac{B}{x-x_2}$" },
        { t: "$\\Delta=0$ $\\to$ $\\frac{A}{x-x_1}+\\frac{B}{(x-x_1)^2}$" },
        { t: "$\\Delta<0$ $\\to$ completo il quadrato" },
        { t: "$x^2+px+q=\\left(x+\\frac p2\\right)^2+q-\\frac{p^2}{4}$" },
        { t: "$\\Delta<0$ e $x$ sopra $\\to$ prima faccio comparire $D'$: $\\ln$ + $\\arctan$" },
        { t: "$D$ di grado $>2$ $\\to$ scompongo: $\\frac{A}{x-a}+\\frac{Bx+C}{\\text{trinomio}\\ \\Delta<0}$" },
        { t: "una frazione per ogni fattore" },
      ] },
      { n: 6, h: "Trovare $c$", forma: "passi", foglie: [
        { t: "integro con $+c$" },
        { t: "passa per $P(x_0;y_0)$ → $F(x_0)+c=y_0$" },
        { t: "ricavo $c$ e lo sostituisco" },
        { t: "dato $f''$ → integro <b>due volte</b>: $c_1$, $c_2$, servono 2 condizioni" },
      ] },
      { n: 7, h: "Integrale definito", foglie: [
        { t: "$\\int_a^b f(x)\\,dx$, $a<b$" },
        { t: "$a$ = estremo <b>inferiore</b>, $b$ = estremo <b>superiore</b>" },
        { t: "$f\\geq0$ → <b>area</b> tra grafico, asse $x$, $x=a$, $x=b$" },
      ] },
      { n: 8, h: "Altre composte", da: "immediati", foglie: [
        { t: "$\\int f'a^{f}\\,dx=\\frac{a^{f}}{\\ln a}+c$" },
        { t: "$\\int\\frac{f'}{\\cos^2f}\\,dx=\\tan f+c$" },
        { t: "$\\int\\frac{f'}{\\sin^2f}\\,dx=-\\cot f+c$" },
        { t: "$\\int\\frac{f'}{\\sqrt{1-f^2}}\\,dx=\\arcsin f+c$" },
        { t: "$\\int\\frac{f'}{\\sqrt f}\\,dx=2\\sqrt f+c$" },
        { t: "$\\int\\frac{f'}{f^2}\\,dx=-\\frac1f+c$" },
        { t: "segni meno: solo $\\sin$ e $\\frac{1}{\\sin^2}$" },
      ] },
    ],
  },
];
facciate.legenda = "⇐ si collega a";
module.exports = facciate;
