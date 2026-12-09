// Mappa sullo studio di funzione nello stile ad albero (A4 verticale, nero + blu): unisce il foglio 1 (la procedura,
// già in studio-funzione/) e il foglio 2 (gli strumenti, già in studio-funzione2/). Stesse parole e formule dei due
// contenuto_mappa.js, senza dimostrazioni né esempi. Dalla radice del repo:
// node genera_albero.js studio-funzione ~/Documenti/Scuola/Mappe/Mappa_studio_funzione.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Studio di funzione · la procedura<br><small>i passi · limiti e asintoti</small>",
    rami: [
      { n: 1, h: "Schema", forma: "passi", foglie: [
        { t: "<b>dominio</b>" }, { t: "<b>simmetrie</b>" },
        { t: "<b>assi</b>: asse $y$: $x=0$ (se $0\\in D$); asse $x$: $f(x)=0$" },
        { t: "<b>segno</b>: $f(x)>0$ → sopra l'asse $x$" },
        { t: "<b>limiti e asintoti</b>" }, { t: "$f'$" }, { t: "$f''$" }, { t: "<b>grafico</b>" },
      ] },
      { n: 2, h: "Dominio: vedo → impongo", foglie: [
        { t: tab(["vedo", "impongo"], [
          ["$\\frac{N}{D}$", "$D\\neq0$"],
          ["$\\sqrt[\\text{pari}]{g}$", "$g\\geq0$"],
          ["$\\frac{1}{\\sqrt{g}}$", "$g>0$"],
          ["$\\ln g$", "$g>0$"],
          ["$\\frac{1}{\\ln g}$", "$g>0,\\ g\\neq1$"],
          ["$f^{\\,g}$", "$f>0$"],
          ["$\\tan g$", "$g\\neq\\frac{\\pi}{2}+k\\pi$"],
          ["$\\arcsin g$, $\\arccos g$", "$-1\\leq g\\leq1$"],
          ["$\\frac{1}{\\cos g}$", "$\\cos g\\neq0$"],
        ]) },
        { t: "$\\sqrt[\\text{dispari}]{g}$, $e^g$, $\\sin g$, $\\arctan g$: solo il dominio di $g$" },
      ] },
      { n: 3, h: "Simmetrie", foglie: [
        { t: "solo se $D$ è simmetrico" },
        { t: "$f(-x)=f(x)$ pari: asse $y$" },
        { t: "$f(-x)=-f(x)$ dispari: origine" },
        { t: "$f(x+T)=f(x)$ periodica" },
      ] },
      { n: 4, h: "Asintoti", foglie: [
        { t: tab(["asintoto", "condizione"], [
          ["verticale $x=c$", "$\\lim_{x\\to c^{\\pm}}f=\\pm\\infty$"],
          ["orizzontale $y=l$", "$\\lim_{x\\to\\pm\\infty}f=l$"],
          ["obliquo $y=mx+q$", "$m=\\lim\\frac{f}{x}\\neq0$, &nbsp;$q=\\lim\\,[f-mx]$"],
        ]) },
        { t: "$c$: zeri di $D$ non semplificati, $\\ln g$ con $g\\to0^+$, estremi aperti" },
        { t: "obliquo solo se $\\lim_{x\\to\\pm\\infty}f=\\infty$; a $+\\infty$ e $-\\infty$ separati" },
        { t: "c'è l'orizzontale → niente obliquo (da quel lato)" },
        { t: "$D$ fatto di intervalli chiusi → niente verticali" },
        { t: "periodica → niente orizzontali né obliqui" },
      ] },
      { n: 5, h: "Fratte: gradi $n$ di $N$, $m$ di $D$", foglie: [
        { t: tab(["gradi", "asintoto"], [
          ["$n<m$", "$y=0$"],
          ["$n=m$", "$y=\\frac{a_n}{b_m}$"],
          ["$n=m+1$", "obliquo"],
          ["$n>m+1$", "nessuno"],
        ]) },
      ] },
      { n: 6, h: "Segno di $f'$", foglie: [
        { t: tab(["$f'$", "$f$"], [
          ["$f'>0$", "crescente ↗"],
          ["$f'<0$", "decrescente ↘"],
          ["$+\\ 0\\ -$", "massimo"],
          ["$-\\ 0\\ +$", "minimo"],
          ["$+\\ 0\\ +$ o $-\\ 0\\ -$", "flesso orizzontale"],
          ["ordinata", "$f(x_0)$"],
        ]) },
      ] },
      { n: 7, h: "Non derivabile in $x_0$", foglie: [
        { t: "$f'_-(x_0)\\neq f'_+(x_0)$" },
        { t: tab(["$f'_-$ e $f'_+$", "punto"], [
          ["diversi, almeno uno finito", "angoloso"],
          ["$+\\infty$ e $-\\infty$", "cuspide"],
          ["tutti e due $+\\infty$ o $-\\infty$", "flesso verticale"],
        ]) },
      ] },
      { n: 8, h: "Massimo e minimo assoluti in $[a;b]$", foglie: [
        { t: "confronto $f$ nei punti con $f'=0$, nei punti non derivabili e in $a$, $b$" },
        { t: "il più grande → <b>massimo assoluto</b>, il più piccolo → <b>minimo assoluto</b>" },
      ] },
      { n: 9, h: "Parole", foglie: [
        { t: "<b>punto stazionario</b>: $f'(x_0)=0$, tangente orizzontale" },
        { t: "<b>flesso</b>: dove cambia la concavità" },
        { t: "<b>asintoto</b>: retta a cui il grafico si avvicina all'infinito" },
      ] },
    ],
  },
  {
    centro: "Studio di funzione · derivate seconde, limiti e continuità<br><small>retro · derivata prima e seconda · strumenti</small>",
    rami: [
      { n: 1, h: "Segno di $f''$", foglie: [
        { t: tab(["$f''$", "$f$"], [
          ["$f''>0$", "concavità verso l'alto ∪"],
          ["$f''<0$", "concavità verso il basso ∩"],
          ["$f''$ cambia segno in $x_0\\in D$", "flesso (obliquo se $f'(x_0)\\neq0$)"],
        ]) },
        { t: "tangente inflessionale: $y-f(x_0)=f'(x_0)(x-x_0)$ nel flesso" },
      ] },
      { n: 2, h: "Discontinuità in x₀", da: "continuità", foglie: [
        { t: "continua: $\\lim_{x\\to x_0}f=f(x_0)$" },
        { t: tab(["limiti", "specie"], [
          ["$\\lim_{x_0^-}$ e $\\lim_{x_0^+}$ finiti e diversi", "prima (salto)"],
          ["almeno uno infinito o non esiste", "seconda"],
          ["$\\lim f=l$ finito, ma $\\neq f(x_0)$ o $f(x_0)$ non c'è", "terza (eliminabile)"],
        ]) },
      ] },
      { n: 3, h: "Composte ($g=g(x)$; con $g=x$ le fondamentali)", foglie: [
        { t: "$k'=0$, &nbsp;$x'=1$" },
        { t: tab(["$y$", "$y'$"], [
          ["$g^{\\,n}$", "$n\\,g^{\\,n-1}\\,g'$"],
          ["$\\sqrt g$", "$\\frac{g'}{2\\sqrt g}$"],
          ["$\\sqrt[n]{g}$", "$\\frac{g'}{n\\sqrt[n]{g^{\\,n-1}}}$"],
          ["$\\frac1g$", "$-\\frac{g'}{g^2}$"],
          ["$e^g$", "$e^g\\,g'$"],
          ["$a^g$", "$a^g\\ln a\\,g'$"],
          ["$\\ln|g|$", "$\\frac{g'}{g}$"],
          ["$\\sin g$", "$\\cos g\\,g'$"],
          ["$\\cos g$", "$-\\sin g\\,g'$"],
          ["$\\tan g$", "$\\frac{g'}{\\cos^2g}$"],
          ["$\\arcsin g$", "$\\frac{g'}{\\sqrt{1-g^2}}$"],
          ["$\\arctan g$", "$\\frac{g'}{1+g^2}$"],
        ]) },
      ] },
      { n: 4, h: "Regole", foglie: [
        { t: "$(f\\,g)'=f'g+f\\,g'$ &nbsp;&nbsp; $\\left(\\frac fg\\right)'=\\frac{f'g-f\\,g'}{g^2}$ &nbsp;&nbsp; $(k\\,f)'=k\\,f'$" },
      ] },
      { n: 5, h: "Limiti notevoli ($x\\to0$)", foglie: [
        { t: tab(["limite", "vale"], [
          ["$\\frac{\\sin x}{x}$", "$1$"],
          ["$\\frac{1-\\cos x}{x^2}$", "$\\frac12$"],
          ["$\\frac{e^x-1}{x}$", "$1$"],
          ["$\\frac{a^x-1}{x}$", "$\\ln a$"],
          ["$\\frac{\\ln(1+x)}{x}$", "$1$"],
          ["$\\frac{(1+x)^k-1}{x}$", "$k$"],
        ]) },
        { t: "$\\left(1+\\frac{k}{x}\\right)^x\\to e^k$ per $x\\to\\pm\\infty$" },
      ] },
      { n: 6, h: "Gerarchia ($x\\to+\\infty$)", foglie: [
        { t: "$\\ln x\\ll x^a\\ll e^x$ &nbsp;($a>0$): vince il più forte" },
      ] },
      { n: 7, h: "Disequazioni irrazionali", da: "dominio e segno", foglie: [
        { t: "$\\sqrt A\\geq B$ → $\\begin{cases}B<0\\\\A\\geq0\\end{cases}\\cup\\begin{cases}B\\geq0\\\\A\\geq B^2\\end{cases}$" },
        { t: "$\\sqrt A\\leq B$ → $\\begin{cases}A\\geq0\\\\B\\geq0\\\\A\\leq B^2\\end{cases}$" },
      ] },
      { n: 8, h: "Forme indeterminate: vedo → faccio", foglie: [
        { t: tab(["forma", "faccio"], [
          ["$+\\infty-\\infty$", "raccolgo il termine più forte; radici: razionalizzo"],
          ["$\\frac\\infty\\infty$", "raccolgo il grado massimo, gerarchia"],
          ["$\\frac00$", "scompongo e semplifico, limiti notevoli"],
          ["$0\\cdot\\infty$", "$f\\cdot g=\\frac{f}{1/g}$"],
          ["$1^\\infty$, $0^0$, $\\infty^0$", "$f^{\\,g}=e^{\\,g\\ln f}$"],
        ]) },
        { t: "$\\frac00$, $\\frac\\infty\\infty$ → De L'Hôpital: $\\lim\\frac fg=\\lim\\frac{f'}{g'}$" },
      ] },
      { n: 9, h: "Altre derivate", foglie: [
        { t: tab(["$y$", "$y'$"], [
          ["$\\cot g$", "$-\\frac{g'}{\\sin^2g}$"],
          ["$\\arccos g$", "$-\\frac{g'}{\\sqrt{1-g^2}}$"],
          ["$\\log_a g$", "$\\frac{g'}{g\\ln a}$"],
        ]) },
      ] },
    ],
  },
  {
    centro: "Studio di funzione · grafici elementari",
    rami: [
      { n: 1, h: "Potenze e radici", foglie: [
        { l: "$x^2$", img: "../studio-funzione2/img/x2.svg", alto: 35 },
        { l: "$x^3$", img: "../studio-funzione2/img/x3.svg", alto: 35 },
        { l: "$\\sqrt x$", img: "../studio-funzione2/img/radice.svg", alto: 35 },
      ] },
      { n: 2, h: "Iperbole, esponenziale, logaritmo", foglie: [
        { l: "$\\frac1x$", img: "../studio-funzione2/img/1x.svg", alto: 35 },
        { l: "$e^x$", img: "../studio-funzione2/img/exp.svg", alto: 35 },
        { l: "$\\ln x$", img: "../studio-funzione2/img/ln.svg", alto: 35 },
      ] },
      { n: 3, h: "Goniometriche", foglie: [
        { l: "$\\tan x$", img: "../studio-funzione2/img/tan.svg", alto: 35 },
        { l: "$\\arctan x$", img: "../studio-funzione2/img/arctan.svg", alto: 35 },
        { l: "$\\sin x$, $\\cos x$", img: "../studio-funzione2/img/sincos.svg", alto: 35 },
      ] },
    ],
  },
  {
    centro: "Studio di funzione · altri grafici e limiti<br><small>retro · grafici elementari · limiti agli estremi</small>",
    rami: [
      { n: 1, h: "Modulo, radice cubica, $\\frac{1}{x^2}$", foglie: [
        { l: "$|x|$", img: "../studio-funzione2/img/modulo.svg", alto: 35 },
        { l: "$\\sqrt[3]{x}$", img: "../studio-funzione2/img/radice3.svg", alto: 35 },
        { l: "$\\frac{1}{x^2}$", img: "../studio-funzione2/img/1x2.svg", alto: 35 },
      ] },
      { n: 2, h: "Base $0<a<1$", foglie: [
        { l: "$a^x$ (es. $e^{-x}$)", img: "../studio-funzione2/img/expmeno.svg", alto: 35 },
        { l: "$\\log_a x$", img: "../studio-funzione2/img/logmeno.svg", alto: 35 },
      ] },
      { n: 3, h: "Inverse e cotangente", foglie: [
        { l: "$\\arcsin x$", img: "../studio-funzione2/img/arcsin.svg", alto: 35 },
        { l: "$\\arccos x$", img: "../studio-funzione2/img/arccos.svg", alto: 35 },
        { l: "$\\cot x$", img: "../studio-funzione2/img/cot.svg", alto: 35 },
      ] },
      { n: 4, h: "Limiti agli estremi", foglie: [
        { t: tab(["limite", "vale"], [
          ["$e^x$, $x\\to+\\infty$", "$+\\infty$"],
          ["$e^x$, $x\\to-\\infty$", "$0^+$"],
          ["$a^x$ ($0<a<1$), $x\\to+\\infty$", "$0^+$"],
          ["$\\ln x$, $x\\to0^+$", "$-\\infty$"],
          ["$\\ln x$, $x\\to+\\infty$", "$+\\infty$"],
          ["$\\arctan x$, $x\\to\\pm\\infty$", "$\\pm\\frac\\pi2$"],
          ["$\\tan x$, $x\\to\\frac\\pi2^{\\mp}$", "$\\pm\\infty$"],
          ["$\\frac1x$, $x\\to0^{\\pm}$", "$\\pm\\infty$"],
        ]) },
      ] },
      { n: 5, h: "Con l'infinito ($k$ numero)", foglie: [
        { t: "$\\frac{k}{0^{\\pm}}=\\pm\\infty$ ($k>0$), $\\frac{k}{\\infty}=0$" },
        { t: "$\\frac{0}{k}=0$, $\\frac{\\infty}{k}=\\infty$, $\\frac{0}{\\infty}=0$, $\\frac{\\infty}{0}=\\infty$" },
        { t: "$k\\pm\\infty=\\pm\\infty$, $+\\infty+\\infty=+\\infty$" },
        { t: "$\\infty\\cdot\\infty=\\infty$, $k\\cdot\\infty=\\infty$ ($k\\neq0$)" },
        { t: "<b>indeterminate</b>: $+\\infty-\\infty$, $0\\cdot\\infty$, $\\frac00$, $\\frac\\infty\\infty$, $1^\\infty$, $0^0$, $\\infty^0$" },
      ] },
    ],
  },
];

facciate.legenda = "⇐ si collega a";
module.exports = facciate;
