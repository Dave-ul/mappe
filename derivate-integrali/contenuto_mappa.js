// Mappa di derivate e integrali indefiniti: 1 foglio A4 fronte-retro, da ricopiare a mano e portare in verifica e all'esame.
// Fronte: tutti i casi di derivate (fondamentali e composte affiancate, regole di calcolo). Retro: tutti i casi di integrali
// (immediati e composti affiancati, metodi, fratte). Fonti: Matematica.verde 4A+4B cap. 18 e cap. 22; quaderno Saber.
// Criteri della skill mappe-studio: niente dimostrazioni, esempi svolti, rimandi al libro o al quaderno; stesso bordo.
// Riquadro: h = titolo, w = colonne su 6; b = righe, tab = righe di tabella (intest = intestazioni, gruppi = tabelle
// affiancate), dopo = righe finali. $...$ = formula KaTeX.

const facciate = [
  {
    titolo: "Derivate",
    sezioni: [
      {
        titolo: "1. Tutti i casi",
        box: [
          {
            mem: true, h: "Fondamentali e composte ($f=f(x)$)", w: 6,
            b: ["$D\\,k=0$ &nbsp;&nbsp; $D\\,x=1$"],
            intest: ["$y$", "$y'$", "$y$", "$y'$"],
            tab: [
              ["$x^{\\alpha}$", "$\\alpha\\,x^{\\alpha-1}$", "$f^{\\alpha}$", "$\\alpha\\,f^{\\alpha-1}\\,f'$"],
              ["$\\sqrt x$", "$\\frac{1}{2\\sqrt x}$", "$\\sqrt f$", "$\\frac{f'}{2\\sqrt f}$"],
              ["$\\frac1x$", "$-\\frac{1}{x^2}$", "$\\frac1f$", "$-\\frac{f'}{f^2}$"],
              ["$e^x$", "$e^x$", "$e^f$", "$e^f\\,f'$"],
              ["$a^x$", "$a^x\\ln a$", "$a^f$", "$a^f\\ln a\\;f'$"],
              ["$\\ln x$", "$\\frac1x$", "$\\ln|f|$", "$\\frac{f'}{f}$"],
              ["$\\log_a x$", "$\\frac1x\\log_a e$", "$\\log_a|f|$", "$\\frac{f'}{f}\\log_a e$"],
              ["$\\sin x$", "$\\cos x$", "$\\sin f$", "$\\cos f\\;f'$"],
              ["$\\cos x$", "$-\\sin x$", "$\\cos f$", "$-\\sin f\\;f'$"],
              ["$\\tan x$", "$\\frac{1}{\\cos^2x}=1+\\tan^2x$", "$\\tan f$", "$\\frac{f'}{\\cos^2f}$"],
              ["$\\cot x$", "$-\\frac{1}{\\sin^2x}=-(1+\\cot^2x)$", "$\\cot f$", "$-\\frac{f'}{\\sin^2f}$"],
              ["$\\arcsin x$", "$\\frac{1}{\\sqrt{1-x^2}}$", "$\\arcsin f$", "$\\frac{f'}{\\sqrt{1-f^2}}$"],
              ["$\\arccos x$", "$-\\frac{1}{\\sqrt{1-x^2}}$", "$\\arccos f$", "$-\\frac{f'}{\\sqrt{1-f^2}}$"],
              ["$\\arctan x$", "$\\frac{1}{1+x^2}$", "$\\arctan f$", "$\\frac{f'}{1+f^2}$"],
              ["$\\text{arccot}\\,x$", "$-\\frac{1}{1+x^2}$", "$\\text{arccot}\\,f$", "$-\\frac{f'}{1+f^2}$"],
            ],
          },
        ],
      },
      {
        titolo: "2. Regole",
        box: [
          {
            mem: true, h: "Operazioni", w: 6,
            intest: ["$y$", "$y'$"], gruppi: 2,
            tab: [
              ["$k\\,f$", "$k\\,f'$"],
              ["$f+g$", "$f'+g'$"],
              ["$f\\,g$", "$f'g+f\\,g'$"],
              ["$f\\,g\\,z$", "$f'gz+fg'z+fgz'$"],
              ["$\\frac fg$", "$\\frac{f'g-f\\,g'}{g^2}$"],
              ["$f(g(x))$", "$f'(g(x))\\cdot g'(x)$"],
              ["$f(g(z(x)))$", "$f'(g(z))\\,g'(z)\\,z'$"],
              ["$f^{\\,g}$", "$f^{\\,g}\\left(g'\\ln f+g\\,\\frac{f'}{f}\\right)$"],
              ["$f^{-1}(y)$", "$\\frac{1}{f'(x)}$"],
              ["$y''$", "$(y')'$"],
            ],
          },
        ],
      },
    ],
  },
  {
    titolo: "Integrali indefiniti",
    sezioni: [
      {
        titolo: "3. Tutti i casi",
        box: [
          {
            mem: true, h: "Immediati e composti (sempre $+c$; $\\alpha\\neq-1$)", w: 6, gruppi: 2, da: "derivate lette al contrario",
            b: [
              "$\\int f\\,dx=F+c\\iff F'=f$ &nbsp;&nbsp; $\\int(f+g)=\\int f+\\int g$ &nbsp;&nbsp; $\\int k\\,f=k\\int f$",
            ],
            intest: ["$f$", "$\\int$", "comp.", "$\\int$"],
            tab: [
              ["$x^{\\alpha}$", "$\\frac{x^{\\alpha+1}}{\\alpha+1}$", "$f^{\\alpha}\\,f'$", "$\\frac{f^{\\alpha+1}}{\\alpha+1}$"],
              ["$\\frac1x$", "$\\ln|x|$", "$\\frac{f'}{f}$", "$\\ln|f|$"],
              ["$e^x$", "$e^x$", "$e^f\\,f'$", "$e^f$"],
              ["$a^x$", "$\\frac{a^x}{\\ln a}$", "$a^f\\,f'$", "$\\frac{a^f}{\\ln a}$"],
              ["$\\sin x$", "$-\\cos x$", "$\\sin f\\;f'$", "$-\\cos f$"],
              ["$\\cos x$", "$\\sin x$", "$\\cos f\\;f'$", "$\\sin f$"],
              ["$\\frac{1}{\\cos^2x}$", "$\\tan x$", "$\\frac{f'}{\\cos^2f}$", "$\\tan f$"],
              ["$\\frac{1}{\\sin^2x}$", "$-\\cot x$", "$\\frac{f'}{\\sin^2f}$", "$-\\cot f$"],
              ["$\\frac{1}{\\sqrt{1-x^2}}$", "$\\arcsin x$", "$\\frac{f'}{\\sqrt{1-f^2}}$", "$\\arcsin f$"],
              ["$\\frac{1}{1+x^2}$", "$\\arctan x$", "$\\frac{f'}{1+f^2}$", "$\\arctan f$"],
              ["$\\frac{1}{k^2+x^2}$", "$\\frac1k\\arctan\\frac xk$", "$\\frac{f'}{k^2+f^2}$", "$\\frac1k\\arctan\\frac fk$"],
            ],
            dopo: [
              "$\\int\\tan x\\,dx=-\\ln|\\cos x|$ &nbsp;&nbsp; $\\int\\cot x\\,dx=\\ln|\\sin x|$",
              "prima riscrivo: $\\sqrt[n]{x^m}=x^{\\frac mn}$, $\\frac{1}{x^n}=x^{-n}$; manca un numero $\\to$ moltiplico e divido",
            ],
          },
        ],
      },
      {
        titolo: "4. Metodi",
        box: [
          {
            mem: true, h: "Per parti", w: 3, da: "derivata del prodotto",
            b: ["$\\int f\\,g'\\,dx=f\\,g-\\int f'g\\,dx$", "con $x^n\\cdot$ ($\\sin$, $\\cos$, $e^x$, $\\ln$): derivo $x^n$, $\\ln$, $\\arctan$"],
          },
          {
            mem: true, h: "Sostituzione", w: 3,
            flow: ["$\\sqrt x=t$", "$dx=2t\\,dt$", "torno a $x$"],
          },
          {
            mem: true, h: "Fratte $\\int\\frac{N(x)}{D(x)}\\,dx$", w: 6, gruppi: 2,
            intest: ["caso", "faccio"],
            tab: [
              ["gr. $N\\geq$ gr. $D$", "divisione"],
              ["$N=D'$", "$\\ln|D|$"],
              ["$D$ 2° gr., $\\Delta>0$", "$\\frac{A}{x-x_1}+\\frac{B}{x-x_2}$"],
              ["$\\Delta=0$", "$\\frac{A}{x-x_1}+\\frac{B}{(x-x_1)^2}$"],
              ["$\\Delta<0$", "completo il quadrato $(x-h)^2+k^2$"],
              ["grado $D>2$", "$\\frac{A}{x-a}+\\frac{Bx+C}{\\text{trin. }\\Delta<0}$"],
            ],
            dopo: ["$A$, $B$: metto le radici di $D$ al posto di $x$; &nbsp; $\\frac{B}{(x-a)^2}\\to-\\frac{B}{x-a}$"],
          },
        ],
      },
    ],
  },
];
facciate.legenda = "⇐ si collega a";
facciate.scala = 1.45;
module.exports = facciate;
