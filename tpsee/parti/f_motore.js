// Motore in c.c. (libro pp. 286-289, appunti 4/11, 10/11, 11/11).
const { img, facile, fonti } = require("./comune");

module.exports = [
  { t: "salto" },
  { t: "sez", id: "motore-spira", testo: "La macchina elettrica rotante: la spira nel campo magnetico" },
  { t: "due", sx: [
    { t: "p", testo: "Il modello di macchina del paragrafo prima del libro (un'asta che si muove in linea retta) non si può costruire davvero: un moto rettilineo non può durare per sempre. Nella realtà la parte mobile è una <b>spira</b> (o un insieme di spire) che <b>ruota</b> intorno a un asse." },
    { t: "p", testo: "Fig. 9 del libro: una spira <b>rettangolare</b> con due lati lunghi $l$ e alta $2r$, in un campo magnetico di induzione $B$. Ruota intorno al suo asse, <b>parallelo</b> ai lati $l$ e <b>perpendicolare</b> a $B$." },
    { t: "box", tipo: "memo", titolo: "Flusso concatenato", righe: [
      "spira <b>verticale</b> (perpendicolare a $B$, fig. 9b), flusso massimo: $$\\Phi_{CMax}=B\\cdot l\\cdot2\\cdot r$$",
      "spira inclinata di $\\alpha$ rispetto all'orizzontale (fig. 9c): $$\\Phi_C=B\\cdot l\\cdot2\\cdot r\\cdot\\text{sen}\\,\\alpha=\\Phi_{CMax}\\cdot\\text{sen}\\,\\alpha$$",
      "se parte orizzontale ($\\alpha=0$) e gira con velocità angolare $\\omega$: $$\\alpha=\\omega\\cdot t\\qquad\\Phi_C=\\Phi_{CMax}\\cdot\\text{sen}\\,\\omega t$$",
      "$\\alpha$ in rad, $\\omega$ in rad/s, $\\Phi$ in weber (Wb), $B$ in tesla, $l$ e $r$ in metri",
    ] },
  ], dx: [
    { t: "p", testo: img("spira_flusso", 38) },
    { t: "p", testo: "A sinistra la spira vista di taglio, inclinata di $\\alpha$ nel campo $B$; a destra il flusso concatenato nel tempo, calcolato: una <b>sinusoide</b>." },
    { t: "p", testo: "Il flusso ha valori <b>positivi</b> e <b>negativi</b>: per mezzo giro le linee di $B$ entrano da una faccia della superficie della spira, per l'altro mezzo giro dalla faccia opposta. Siccome il flusso concatenato <b>cambia</b>, nella spira nasce una <b>f.e.m.i.</b>, una <b>forza elettromotrice indotta</b>: è la f.c.e.m. $e$ del motore (§{motore-circuito})." },
    { t: "box", titolo: "Esempio con numeri di prova", righe: [
      "$B=0{,}5$ T, $l=0{,}1$ m, $r=0{,}02$ m: $\\Phi_{CMax}=0{,}5\\cdot0{,}1\\cdot2\\cdot0{,}02=2\\cdot10^{-3}$ Wb",
      "a $\\alpha=30°$: $\\Phi_C=2\\cdot10^{-3}\\cdot0{,}5=10^{-3}$ Wb",
    ] },
  ] },
  facile(["Il flusso è <b>quanta pioggia entra in un ombrello aperto</b>. Ombrello dritto contro la pioggia: entra tutta (massimo). Ombrello di taglio: niente. Se lo giri continuamente, la pioggia raccolta sale, scende, e poi entra dall'altra parte: va su e giù come una sinusoide."]),
  { t: "p", testo: "Il libro poi usa per la macchina rotante gli stessi modelli meccanico ed elettrico della macchina lineare, cambiando tre cose: la forza $F$ diventa la coppia $C$, la velocità $u$ diventa la velocità angolare $\\omega$, la massa $m$ diventa il momento d'inerzia $J$ (§{motore-dinamico}). Nei <b>sistemi di controllo</b> interessano la <b>dinamo</b> (generatore in c.c., §{dinamo}) e il <b>motore in c.c.</b>." },
  fonti("libro pp. 286-287, fig. 9, formule 27-30"),

  { t: "sez", id: "motore-cosa", testo: "Il motore in corrente continua: cos'è e perché gira" },
  facile([
    "Il motore in c.c. è come un <b>ventilatore</b>: gli dai corrente e lui gira. Dentro ci sono due \"calamite\" che si spingono: una ferma e una che gira. Se lo fai girare tu a mano, funziona al contrario e <b>produce</b> tensione, come la dinamo della bicicletta.",
  ]),
  { t: "due", sx: [
    { t: "p", testo: "Il motore in corrente continua trasforma <b>energia elettrica</b> in <b>energia meccanica</b>: gli dai una tensione e lui fa girare un albero." },
    { t: "p", testo: "Dentro ci sono un <b>magnete</b> fermo, che crea un campo magnetico, e il <b>rotore</b>, la parte che gira, avvolto da spire in cui passa corrente. La corrente nelle spire crea un secondo campo magnetico. I due campi si attirano e si respingono: questa <b>interazione tra campi magnetici</b> fa girare il rotore." },
    { t: "p", testo: "La velocità di rotazione si indica con $\\omega$ (omega), la <b>velocità angolare</b>, in rad/s." },
    { t: "p", testo: "<b>Libro (p. 287)</b>: il motore è alimentato da un <b>generatore di tensione continua</b> $V_g$, che fa passare una corrente $I$ nell'<b>avvolgimento rotorico</b>; nasce una <b>coppia motrice</b> $C_{me}$, che deve vincere l'<b>attrito</b>, la <b>coppia resistente</b> $C_{res}$ dell'organo meccanico collegato all'albero e la <b>coppia d'inerzia</b>." },
    { t: "p", testo: "<b>Appunti del 4/11</b>: la forza si misura in newton [N], la coppia in [N·m] ($C=F\\cdot d$); nel motore ci sono un magnete, il rotore e l'<b>induttanza</b> delle spire; il circuito equivalente ha $R$, $L$ e la f.c.e.m. (§{motore-circuito})." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Coppia", righe: [
      "$$C=F\\cdot d$$",
      "$F$ = forza [N], $d$ = braccio, distanza dall'asse [m]; $C$ in N·m",
    ] },
    facile(["La <b>coppia</b> è quanto il motore \"spinge\" in rotazione. È come svitare un bullone: con una chiave inglese lunga fai meno fatica, perché la stessa forza applicata più lontano dall'asse fa più coppia."]),
  ] },

  fonti("libro pp. 286-287; appunti del 4/11; nota «Motore cc» del 10/11"),
  { t: "sez", id: "motore-circuito", testo: "Il circuito equivalente dell'armatura" },
  { t: "p", testo: "Il libro (fig. 10) disegna il motore in due parti: una <b>parte elettrica</b> ($V_g$, $R$, $L$, la corrente $I$ e la f.c.e.m. $e=k_e\\,\\omega$) e una <b>parte meccanica</b> (la coppia motrice $C_{me}$, la coppia resistente $C_{res}$, la coppia d'attrito $C_{att}$, il momento d'inerzia $J$ con la sua coppia d'inerzia $C_{in}$, l'albero che gira a $\\omega$). Qui la parte elettrica; la meccanica è nel §{motore-dinamico}." },
  { t: "p", testo: "Il rotore (detto anche <b>armatura</b>) si disegna come un circuito in serie con tre elementi:" },
  { t: "p", testo: img("circuito", 30) },
  { t: "tab", intest: ["elemento", "cosa rappresenta", "con l'acqua"], larghezze: ["12%", "50%", "38%"], righe: [
      ["$R$", "la resistenza del filo delle spire: scalda e fa perdere tensione", "un tubo un po' stretto"],
      ["$L$", "l'induttanza delle spire: si oppone ai <i>cambiamenti</i> di corrente", "una ruota pesante nel tubo: difficile da avviare e da fermare"],
      ["$e$", "la forza controelettromotrice (f.c.e.m.)", "una pompa che spinge al contrario"],
  ] },
  { t: "box", tipo: "occhio", titolo: "Attenzione: libro e quaderno usano simboli diversi", righe: [
    "Qui uso i simboli del <b>libro</b> (pp. 286-288). Sul quaderno del 10/11 lo stesso motore è scritto così:",
    "alimentazione: libro $V_g$ = quaderno $V_A$ &nbsp;·&nbsp; resistenza $R$ = $R_A$ &nbsp;·&nbsp; induttanza $L$ = $L_A$ &nbsp;·&nbsp; corrente $I$ = $I_A$",
    "f.c.e.m.: libro $e=k_e\\,\\omega$ = quaderno $V_g=K_E\\,\\omega$ &nbsp;·&nbsp; coppia resistente $C_{res}$ = $C_r$",
    "La trappola è $V_g$: nel libro è la tensione che <b>dai</b> al motore, sul quaderno è la tensione che il motore <b>restituisce</b>. In verifica scrivi accanto che cosa intendi.",
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Forza controelettromotrice", righe: [
      "$$e=k_e\\,\\omega$$",
      "il rotore che gira nel campo fa anche da <b>generatore</b>: produce una tensione che si oppone a $V_g$. Più gira veloce, più è grande",
    ] },
  ], dx: [
    facile(["Pedalare in bici con il <b>vento contro</b>: più vai veloce, più il vento ti frena. La f.c.e.m. è quel vento: cresce con la velocità e \"mangia\" una parte della tensione $V_g$."]),
  ] },

  fonti("libro p. 287, fig. 10; appunti del 4/11 e del 10/11"),
  { t: "sez", id: "motore-equazioni", testo: "Le equazioni del motore" },
  { t: "due", sx: [
    { t: "p", testo: "<b>Legge di Kirchhoff alla maglia</b>: la tensione $V_g$ che do al motore si divide tra i tre elementi in serie." },
    { t: "box", tipo: "memo", righe: [
      "$$V_g-RI-L\\frac{dI}{dt}-k_e\\,\\omega=0$$",
    ] },
    { t: "p", testo: "$V_g$ è la tensione del generatore; $RI$ è la caduta di tensione di tipo resistivo ($R$ è la resistenza dell'avvolgimento, §{correzioni}); $L\\frac{dI}{dt}$ è la caduta sull'induttanza; $k_e\\omega=e$ è la f.e.m. indotta dalla rotazione (f.c.e.m.)." },
    facile(["Come la torta del partitore: la tensione $V_g$ si divide in tre fette, e la somma delle fette è tutta la torta."]),
  ], dx: [
    { t: "p", testo: "<b>Coppia e corrente</b>: la coppia è proporzionale alla corrente d'armatura. Più corrente = campo più forte = spinta più forte." },
    { t: "box", tipo: "memo", righe: [
      "$$C_{me}=k_{me}\\,I\\qquad e=k_e\\,\\omega$$",
    ] },
    { t: "p", testo: "$k_e$ e $k_{me}$ sono <b>costanti del motore</b>, date dal costruttore. Dal bilancio di potenza $e\\,I=C_{me}\\,\\omega$ (la potenza elettrica che diventa meccanica) si vede che, nel Sistema Internazionale, hanno lo stesso valore." },
    facile(["Le due costanti sono il \"cambio\" del motore: $k_{me}$ dice quanta coppia ottengo da ogni ampere, $k_e$ quanta tensione contraria nasce per ogni rad/s."]),
  ] },

  fonti("libro p. 287, formula 31; appunti del 10/11"),
  { t: "sez", id: "motore-regime", testo: "Regime stazionario" },
  { t: "due", sx: [
    { t: "p", testo: "Il regime stazionario è la situazione <b>dopo l'avvio</b>: $V_g$ e $I$ sono costanti, quindi anche $\\omega$ è costante." },
    { t: "p", testo: "Se la corrente non cambia, la sua derivata è zero: $\\frac{dI}{dt}=0$, e il termine dell'induttanza sparisce. L'induttanza conta solo nei transitori (avvio, frenata, cambi di carico)." },
    facile(["Come un'auto in autostrada a velocità costante: la fatica di accelerare c'è solo alla partenza. A velocità costante la \"ruota pesante\" $L$ gira da sola e non chiede più niente."]),
  ], dx: [
    { t: "box", tipo: "memo", titolo: "A regime", righe: [
      "$$V_g-RI-k_e\\,\\omega=0$$",
      "$$I=\\frac{V_g-k_e\\,\\omega}{R}$$",
    ] },
    { t: "p", testo: "Il sistema a regime:<br>$V_g-RI-e=0$<br>$C_{me}=k_{me}I$<br>$e=k_e\\,\\omega$" },
  ] },

  fonti("libro p. 288, formula 33; appunti del 10/11 e dell'11/11"),
  { t: "sez", id: "motore-caratteristica", testo: "La caratteristica meccanica $C_{me}(\\omega)$" },
  { t: "due", sx: [
    { t: "p", testo: "Metto insieme le due equazioni: sostituisco $I$ del regime stazionario in $C_{me}=k_{me}I$." },
    { t: "box", tipo: "passi", titolo: "Passaggi", righe: [
      "$C_{me}=k_{me}\\,I=k_{me}\\,\\frac{V_g-k_e\\,\\omega}{R}$",
      "$=\\frac{k_{me}V_g}{R}-\\frac{k_{me}k_e}{R}\\,\\omega$",
    ] },
    { t: "box", tipo: "memo", righe: [
      "$$C_{me}=\\frac{k_{me}V_g}{R}-\\frac{k_{me}k_e}{R}\\,\\omega$$",
    ] },
    { t: "p", testo: "È una <b>retta</b> $y=q-mx$ con $y=C_{me}$ e $x=\\omega$: l'intercetta $q=\\frac{k_{me}V_g}{R}$ cresce con $V_g$, la pendenza $m=\\frac{k_{me}k_e}{R}$ <b>non dipende da $V_g$</b>. Quindi cambiando $V_g$ ottengo <b>rette parallele</b>." },
    facile(["Più il motore gira veloce, meno spinge: come un ciclista che in salita va piano ma spinge forte, e in pianura va veloce spingendo poco. Alzare $V_g$ è come dare al ciclista gambe più forti: la retta sale tutta, ma resta parallela."]),
  ], dx: [
    { t: "p", testo: img("caratteristica", 50) },
    { t: "p", testo: "La linea tratteggiata è la <b>coppia resistente</b> $C_{res}$ del carico (quello che il motore deve muovere). Il motore si assesta alla velocità in cui la sua coppia è uguale a quella del carico: è il <b>punto di lavoro</b> (i pallini)." },
  ] },

  fonti("libro p. 288, formula 34, fig. 11a; nota «Motore cc» del 10/11"),
  { t: "sez", id: "motore-punti", testo: "I punti da saper trovare" },
  { t: "tab", intest: ["situazione", "condizione", "risultato", "significato"], larghezze: ["18%", "17%", "30%", "35%"], righe: [
    ["avvio (spunto)", "$\\omega=0$", "$C=\\frac{k_{me}V_g}{R}$, $I=\\frac{V_g}{R}$", "coppia e corrente massime, a <b>rotore fermo</b>: la f.c.e.m. è zero, frena solo $R$"],
    ["a vuoto", "$C_{me}=0$", "$\\omega_{Max}=\\frac{V_g}{k_e}$", "velocità massima, senza carico"],
    ["sotto carico", "$C_{me}=C_{res}$", "$I=\\frac{C_{res}}{k_{me}}$, $\\omega=\\frac{V_g-RI}{k_e}$", "punto di lavoro"],
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "occhio", titolo: "Attenzione all'avvio", righe: [
      "All'avvio il motore è fermo, quindi non c'è f.c.e.m.: la corrente è limitata solo da $R$, che è piccola. Per questo la corrente di spunto è molto più alta di quella a regime.",
      "Se la coppia resistente è più grande della coppia di spunto, il motore <b>non parte</b>.",
    ] },
  ], dx: [
    facile(["Partire in bici è la parte più faticosa: sei fermo e non hai ancora il \"vento contro\" che ti limita, quindi spingi al massimo. Se la salita è troppo ripida (carico troppo grande), non riesci nemmeno a partire."]),
  ] },

  fonti("libro p. 288, fig. 11a"),
  { t: "sez", id: "motore-esempio", testo: "Un esempio con i numeri, passo per passo" },
  { t: "p", testo: "Motore con $R=2\\,\\Omega$ e $k_e=k_{me}=0{,}1$. Carico con $C_{res}=0{,}3$ N·m." },
  { t: "due", sx: [
    { t: "box", titolo: "Con $V_g=24$ V", righe: [
      "1. a vuoto: $\\omega_{Max}=\\frac{V_g}{k_e}=\\frac{24}{0{,}1}=240$ rad/s",
      "2. spunto: $C=\\frac{0{,}1\\cdot24}{2}=1{,}2$ N·m, $I=\\frac{24}{2}=12$ A",
      "3. carico: $I=\\frac{C_{res}}{k_{me}}=\\frac{0{,}3}{0{,}1}=3$ A",
      "4. $\\omega=\\frac{V_g-RI}{k_e}=\\frac{24-2\\cdot3}{0{,}1}=180$ rad/s",
    ] },
  ], dx: [
    { t: "box", titolo: "Con $V_g=10$ V e $V_g=2$ V", righe: [
      "10 V: $I=3$ A (la coppia del carico è la stessa)",
      "$\\omega=\\frac{10-2\\cdot3}{0{,}1}=40$ rad/s",
      "2 V: spunto $C=\\frac{0{,}1\\cdot2}{2}=0{,}1$ N·m",
      "$0{,}1<0{,}3$ → il motore non parte",
    ] },
    { t: "p", testo: "Con lo stesso carico la corrente non cambia: cambia solo la velocità. <b>Per regolare la velocità si regola $V_g$</b>." },
  ] },

  fonti("esempio fatto qui con i numeri delle caratteristiche del 10/11 (2, 10, 24 V)"),
  { t: "salto" },
  { t: "sez", id: "motore-dinamico", testo: "Il motore che accelera: l'equazione meccanica (libro)" },
  { t: "p", testo: "Fin qui ho guardato solo il <b>circuito</b>. Il libro aggiunge l'equilibrio delle <b>coppie</b> sull'albero, che serve quando la velocità cambia (avvio, frenata, carico che cambia)." },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Equilibrio delle coppie", righe: [
      "$$k_{me}I-C_{res}-k_{att}\\,\\omega-J\\frac{d\\omega}{dt}=0$$",
    ] },
    { t: "tab", intest: ["termine", "che cos'è"], larghezze: ["28%", "72%"], righe: [
      ["$k_{me}I$", "coppia motrice (<b>coppia magnetoelettrica</b>), fatta dalla corrente nel rotore"],
      ["$C_{res}$", "coppia resistente del carico da far girare"],
      ["$k_{att}\\,\\omega$", "coppia d'attrito: cresce con la velocità"],
      ["$J\\frac{d\\omega}{dt}$", "coppia d'inerzia: $J$ è il momento d'inerzia. Frena in accelerazione, spinge in decelerazione, vale 0 a velocità costante"],
    ] },
  ], dx: [
    facile(["È la stessa equazione della bici. La tua spinta ($k_{me}I$) deve vincere la salita ($C_{res}$), l'attrito delle ruote ($k_{att}\\omega$) e, solo mentre acceleri, la fatica di mettere in moto la bici ($J\\frac{d\\omega}{dt}$). Quando vai a velocità costante la fatica di accelerare sparisce."]),
    { t: "p", testo: "Il libro passa dal moto in linea retta alla rotazione cambiando tre parole: la forza $F$ diventa la coppia $C$, la velocità $u$ diventa la velocità angolare $\\omega$, la massa $m$ diventa il momento d'inerzia $J$." },
    { t: "box", tipo: "memo", titolo: "Giri al minuto e rad/s", righe: [
      "$$\\omega=\\frac{2\\pi\\,n}{60}\\qquad n=\\frac{60\\,\\omega}{2\\pi}$$",
      "$n$ in giri/min, $\\omega$ in rad/s. Negli esercizi del libro $k_e$ e $k_{att}$ sono dati <b>per giri/min</b>",
    ] },
  ] },

  fonti("libro pp. 286-287, formula 32"),
  { t: "sez", id: "motore-laplace", testo: "Laplace e schema a blocchi (libro)" },
  { t: "p", testo: "Le due equazioni hanno delle <b>derivate</b>: risolverle nel tempo è faticoso. Con la trasformata di Laplace ogni derivata $\\frac{d}{dt}$ diventa una moltiplicazione per $s$ e le equazioni diventano normali equazioni algebriche." },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Le due equazioni in $s$", righe: [
      "$$V_g(s)-R\\,I(s)-sL\\,I(s)-k_e\\,\\omega(s)=0$$",
      "$$k_{me}I(s)-C_{res}(s)-k_{att}\\,\\omega(s)-sJ\\,\\omega(s)=0$$",
    ] },
    { t: "box", tipo: "passi", titolo: "Ricavo $I(s)$ e $\\omega(s)$", righe: [
      "prima: raccolgo $I(s)$: $V_g-k_e\\omega=(R+sL)\\,I$ → $I(s)=\\frac{V_g-k_e\\,\\omega(s)}{R+sL}$",
      "seconda: raccolgo $\\omega(s)$: $k_{me}I-C_{res}=(k_{att}+sJ)\\,\\omega$ → $\\omega(s)=\\frac{k_{me}I-C_{res}}{k_{att}+sJ}$",
    ] },
  ], dx: [
    facile(["Lo schema a blocchi è una <b>catena di montaggio</b>: la tensione entra, il primo blocco la trasforma in corrente, il secondo in coppia, il terzo in velocità. La velocità poi torna indietro (la f.c.e.m. $k_e\\omega$) e toglie un po' di tensione all'ingresso: è una <b>retroazione</b> che il motore fa da solo."]),
  ] },
  { t: "p", testo: img("blocchi", 30) },
  { t: "p", testo: "Ingresso $V_g(s)$, uscita $\\omega(s)$. Il cerchio è un <b>nodo sommatore</b>: i segni dicono cosa si somma e cosa si toglie. $C_{res}$ entra come disturbo che toglie coppia." },
  { t: "box", tipo: "memo", titolo: "Funzione di trasferimento (senza carico, $C_{res}=0$)", righe: [
    "$$\\frac{\\omega(s)}{V_g(s)}=\\frac{k_{me}}{(R+sL)(k_{att}+sJ)+k_e\\,k_{me}}$$",
    "il denominatore ha $s^2$: il motore in c.c. è un <b>sistema del secondo ordine</b> (vedi la spiegazione di Sistemi). Con $s=0$ e senza attrito torna $\\omega=\\frac{V_g}{k_e}$, la velocità a vuoto",
  ] },

  fonti("libro pp. 288-289, formule 35-38, fig. 12"),
  { t: "sez", id: "motore-generatore", testo: "Motore e generatore (libro)" },
  { t: "due", sx: [
    { t: "p", testo: "La stessa macchina può funzionare nei due versi. Sul piano $C_{me}$-$\\omega$ (fig. 11b del libro):" },
    { t: "tab", intest: ["$C_{me}$ e $\\omega$", "funziona da"], righe: [
      ["stesso segno", "<b>motore</b>: energia elettrica → meccanica"],
      ["segno opposto", "<b>generatore</b> (freno, dinamo): energia meccanica → elettrica"],
    ] },
  ], dx: [
    { t: "p", testo: img("motore_generatore", 52) },
    { t: "p", testo: "Le rette della caratteristica sono parallele: quella in alto con $V_g>0$, quella in basso con $V_g<0$ (il motore gira al contrario), quella tratto-punto con $V_g=0$ passa per l'origine. Dove una retta esce dal quadrante «motore» la macchina lavora da <b>generatore</b>: per esempio un carico che trascina l'albero più veloce di $\\omega_{Max}$ (coppia negativa, freno)." },
    facile(["La dinamo della bici: se pedali tu, fa luce (generatore). Se le dai corrente, gira da sola (motore). E quando fa da generatore frena un po' la ruota: per questo il libro scrive \"freno\"."]),
  ] },

  fonti("libro p. 288, fig. 11b"),
  { t: "sez", id: "motore-costanti", testo: "Ricavare le costanti del motore: gli esercizi del libro" },
  { t: "tab", intest: ["prova", "cosa succede", "cosa ricavo"], larghezze: ["24%", "38%", "38%"], righe: [
    ["rotore bloccato ($\\omega=0$)", "niente f.c.e.m. ($e=0$) e niente attrito", "$k_{me}=\\frac{C_{meMax}}{I}$"],
    ["rotore libero ($C_{res}=0$)", "la coppia motrice vince solo l'attrito: $C_{me}=C_{att}$", "$k_{att}=\\frac{C_{att}}{\\omega}$"],
    ["misuro $V_g$, $I$, $\\omega$", "maglia a regime: $e=V_g-RI$", "$k_e=\\frac{e}{\\omega}$"],
  ] },
  { t: "due", sx: [
    { t: "box", titolo: "Esercizio 1 (p. 289): motore a <b>magnete permanente</b>, $R=4\\,\\Omega$, 24 V", righe: [
      "bloccato: $C_{meMax}=2$ Nm, $I=4$ A; libero: 1200 giri/min, $I=0{,}2$ A",
      "1. $k_{me}=\\frac{2}{4}=0{,}5$ Nm/A",
      "2. libero: $C_{att}=k_{me}I=0{,}5\\cdot0{,}2=0{,}1$ Nm",
      "&nbsp;&nbsp;&nbsp;$k_{att}=\\frac{0{,}1}{1200}=8{,}3\\cdot10^{-5}$ Nm/(giri/min)",
      "3. $e=24-4\\cdot0{,}2=23{,}2$ V → $k_e=\\frac{23{,}2}{1200}=0{,}0193$ V/(giri/min)",
    ] },
  ], dx: [
    { t: "box", titolo: "Esercizio 2 (p. 289), svolto qui", righe: [
      "24 V, $R=5\\,\\Omega$; bloccato $C_{meMax}=10$ Nm; a 500 giri/min $C_{me}=0{,}5$ Nm; attrito trascurabile; $C_{res}=4$ Nm",
      "1. bloccato: $I=\\frac{24}{5}=4{,}8$ A → $k_{me}=\\frac{10}{4{,}8}=2{,}08$ Nm/A",
      "2. la caratteristica è una retta: scende di $\\frac{10-0{,}5}{500}=0{,}019$ Nm ogni giro/min",
      "3. punto di lavoro: $10-0{,}019\\,n=4$ → $n=\\frac{6}{0{,}019}\\approx316$ giri/min",
      "4. $I=\\frac{C_{res}}{k_{me}}=\\frac{4}{2{,}08}\\approx1{,}92$ A",
      "controllo: $k_e=\\frac{0{,}019\\cdot5}{2{,}08}=0{,}0456$; $\\frac{24-0{,}0456\\cdot316}{5}\\approx1{,}92$ A ✓",
    ] },
  ] },
  fonti("libro p. 289, esercizi 1 e 2 (il 2 svolto qui)"),
];
