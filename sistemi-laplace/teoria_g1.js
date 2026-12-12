// G1, trasformata di Laplace: teoria (§1-5).
// Fonte: libro «Nuovo Corso di sistemi automatici» vol. 2 (Hoepli), pp. 414-424; nessun appunto Saber su questi argomenti
// (lezioni del 22/9 e 24/9 non sul tablet). Esempi ed esercizi controllati da verifica.py, grafici da grafici.py e circuiti.py.
const { img, facile, occhio, memo, passi } = require("./comune.js");

module.exports = [
  { t: "sez", testo: "1 · G1 · Perché serve la trasformata di Laplace" },
  { t: "p", testo: "Il comportamento di un sistema non si può studiare <b>a tentativi</b> (in modo empirico): servono strumenti matematici adatti. La trasformata di Laplace all'inizio sembra ostica, ma poi diventa indispensabile. È un <b>operatore matematico</b>: una regola che prende una funzione e ne restituisce un'altra." },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Definizione", righe: [
      "$$F(s)=\\mathcal{L}\\{f(t)\\}=\\int_0^{\\infty}f(t)\\,e^{-st}\\,dt\\qquad s=\\alpha+j\\omega$$",
      "trasforma una funzione del <b>tempo</b> $f(t)$ in una funzione $F(s)$ della variabile complessa $s$",
      "inversa: $f(t)=\\mathcal{L}^{-1}\\{F(s)\\}$, l'<b>antitrasformata</b>",
      "è <b>biunivoca</b>: a ogni $f(t)$ corrisponde una sola $F(s)$, e viceversa",
    ] },
    { t: "p", testo: "L'integrale \"assorbe\" la $t$: alla fine resta una funzione della sola $s$. I valori di $f(t)$ per $t<0$ non contano, perché si integra da 0." },
  ], dx: [
    { t: "box", tipo: "passi", titolo: "Il percorso indiretto", righe: [
      "1. problema nel tempo $f(t)$ → $\\mathcal{L}$ → problema in $s$, $F(s)$",
      "2. in $s$ lo risolvo con l'algebra",
      "3. soluzione in $s$ → $\\mathcal{L}^{-1}$ → soluzione nel tempo",
    ] },
    facile(["È lo stesso trucco dei <b>logaritmi</b> (è l'esempio del libro): moltiplicare due numeri enormi è difficile, ma con i logaritmi la moltiplicazione diventa una somma. Faccio la somma, poi torno indietro con l'antilogaritmo. Laplace fa lo stesso con le funzioni: <b>derivate e integrali diventano moltiplicazioni e divisioni per $s$</b>, e un'equazione differenziale diventa un'equazione algebrica."]),
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "passi", titolo: "I due domini", righe: [
      "<b>dominio del tempo</b>: le funzioni $f(t)$, dove nascono i problemi dei sistemi",
      "<b>dominio delle trasformate</b>: le funzioni $F(s)$; ci si va con $\\mathcal{L}$ e si torna con $\\mathcal{L}^{-1}$",
      "un'operazione <b>integro-differenziale</b> nel tempo diventa un'operazione <b>algebrica</b> (polinomiale) in $s$",
    ] },
    { t: "p", testo: "Il prezzo da pagare è calcolare trasformate e antitrasformate. In pratica è facile, perché si usa una <b>tabella delle corrispondenze</b> calcolata una volta per tutte e pochi <b>teoremi</b> che semplificano i conti." },
  ], dx: [
    occhio(["La trasformazione <b>non</b> è un'equazione, non è una proporzione e non è un calcolo numerico: è una <b>manipolazione</b> del dato di partenza secondo regole fisse.",
      "Il logaritmo lavora su <b>numeri</b>, Laplace su <b>funzioni</b>, ma il meccanismo è lo stesso: nel dominio dei logaritmi prodotti e rapporti diventano somme e sottrazioni; poi l'antilogaritmo riporta al numero."], "Esempio 1 del libro: che cos'è una trasformata"),
  ] },

  { t: "sez", testo: "2 · G1 · La tabella minima" },
  { t: "due", sx: [
    { t: "tab", intest: ["$f(t)$", "$F(s)$", "segnale"], larghezze: ["26%", "26%", "48%"], righe: [
      ["$1$", "$\\frac1s$", "<b>gradino</b> (scalino) di ampiezza 1"],
      ["$t$", "$\\frac1{s^2}$", "<b>rampa</b> di pendenza 1 (45°)"],
      ["$t^2$", "$\\frac2{s^3}$", "parabola: occhio al 2 sopra"],
      ["$t^n$", "$\\frac{n!}{s^{n+1}}$", "$n!=n(n-1)\\cdots2\\cdot1$"],
      ["$\\delta(t)$", "$1$", "<b>impulso</b>: area 1, base → 0, altezza → ∞"],
      ["$\\sin\\omega t$", "$\\frac{\\omega}{s^2+\\omega^2}$", "seno di pulsazione $\\omega$"],
      ["$\\cos\\omega t$", "$\\frac{s}{s^2+\\omega^2}$", "coseno"],
    ] },
  ], dx: [
    { t: "box", tipo: "passi", titolo: "L'unica dimostrazione del libro: $\\mathcal{L}\\{1\\}$", righe: [
      "$\\mathcal{L}\\{1\\}=\\int_0^{\\infty}1\\cdot e^{-st}\\,dt=\\left[-\\frac{e^{-st}}{s}\\right]_0^{\\infty}$",
      "$=0-\\left(-\\frac1s\\right)=\\frac1s$",
    ] },
    { t: "box", titolo: "Esempio 2 del libro: $\\mathcal{L}\\{t^3\\}$", righe: [
      "$n=3$: $\\;\\frac{3!}{s^{4}}=\\frac{3\\cdot2\\cdot1}{s^4}=\\frac{6}{s^4}$",
    ] },
    facile(["Le altre trasformate non servono a memoria: si ricavano da queste con i teoremi (§4). La tabella è come le tabelline: poche, ma da sapere al volo."]),
  ] },

  { t: "sez", testo: "3 · G1 · I teoremi" },
  { t: "tab", intest: ["teorema", "formula", "detto semplice"], larghezze: ["22%", "38%", "40%"], righe: [
    ["linearità", "$\\mathcal{L}\\{k_1f_1+k_2f_2\\}=k_1F_1+k_2F_2$", "le costanti escono, le somme si spezzano"],
    ["traslazione in $s$", "$\\mathcal{L}\\{f(t)\\,e^{kt}\\}=F(s-k)$", "tolgo $e^{kt}$, trasformo, poi metto $s-k$ al posto di $s$"],
    ["traslazione nel tempo (ritardo)", "$\\mathcal{L}\\{f(t-k)\\}=e^{-ks}\\,F(s)$", "un ritardo di $k$ secondi diventa \"$\\times e^{-ks}$\""],
    ["derivata", "$\\mathcal{L}\\left\\{\\frac{df}{dt}\\right\\}=sF(s)-f(0)$", "derivare = moltiplicare per $s$ (meno il valore iniziale)"],
    ["derivata seconda", "$s^2F(s)-s\\,f(0)-f'(0)$", "applico due volte la regola"],
    ["integrale", "$\\mathcal{L}\\left\\{\\int_0^t f\\,dt\\right\\}=\\frac{F(s)}{s}$", "integrare = dividere per $s$"],
    ["moltiplicazione per $t$", "$\\mathcal{L}\\{t\\,f(t)\\}=-\\frac{dF}{ds}$", "derivo rispetto a $s$ e cambio segno"],
    ["valore finale", "$\\lim_{t\\to\\infty}f(t)=\\lim_{s\\to0}s\\,F(s)$", "il valore <b>a regime</b> senza antitrasformare"],
    ["valore iniziale", "$\\lim_{t\\to0}f(t)=\\lim_{s\\to\\infty}s\\,F(s)$", "il valore all'istante 0"],
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>Linearità.</b> I primi due teoremi dicono la stessa cosa: la trasformata è un <b>operatore lineare</b>. Messi insieme danno la regola della <b>combinazione lineare</b>: $\\mathcal{L}\\{k_1f_1(t)\\pm k_2f_2(t)\\}=k_1\\mathcal{L}\\{f_1(t)\\}\\pm k_2\\mathcal{L}\\{f_2(t)\\}$." },
    { t: "box", titolo: "Esempio 3 del libro: linearità", righe: [
      "$\\mathcal{L}\\{2t+3t^2\\}=2\\mathcal{L}\\{t\\}+3\\mathcal{L}\\{t^2\\}=\\frac{2}{s^2}+\\frac{6}{s^3}$",
    ] },
    { t: "p", testo: "<b>Che cosa vuol dire $F(s-k)$.</b> Dentro $F(s)$, dovunque compare $s$, scrivo $s-k$. Il teorema dice che un fattore $e^{kt}$ si può <b>scorporare</b>: trasformo solo $f(t)$ e alla fine cambio $s$ in $s-k$. Si chiama traslazione «nel dominio di $s$» perché cambiare $F(s)$ in $F(s-k)$ sposta il grafico di $F$ verso destra di $k$." },
  ], dx: [
    { t: "p", testo: img("ritardo", 36) },
    { t: "p", testo: "<b>Ritardo.</b> $f(t-k)$ è $f(t)$ spostata a destra di $k$: in $t=k$ vale $f(0)$, cioè il valore che $f$ aveva già preso $k$ istanti prima. La sua trasformata è quella di $f$ moltiplicata per $e^{-ks}$." },
    { t: "p", testo: "<b>Derivata.</b> Non serve derivare: trasformo $f$, moltiplico per $s$ e tolgo $f(0)$. Applicata due volte (la derivata seconda è la derivata della derivata prima): $\\mathcal{L}\\left\\{\\frac{d^2f}{dt^2}\\right\\}=s\\left[sF(s)-f(0)\\right]-f'(0)$ $=s^2F(s)-s\\,f(0)-f'(0)$, dove $f'(0)$ è la derivata prima in $t=0$." },
    { t: "box", titolo: "Esempio 5 del libro: teorema della derivata", righe: [
      "$\\mathcal{L}\\left\\{\\frac{dt^2}{dt}\\right\\}=s\\,\\mathcal{L}\\{t^2\\}-0=s\\cdot\\frac{2}{s^3}=\\frac{2}{s^2}$",
      "controllo senza teorema: $\\frac{d}{dt}t^2=2t$ e $\\mathcal{L}\\{2t\\}=\\frac{2}{s^2}$: stesso risultato",
    ] },
  ] },
  { t: "p", testo: "<b>Integrale</b>: trasformo $f$ e divido per $s$, senza integrare. <b>Valore iniziale e finale</b>: danno il comportamento del sistema agli estremi del tempo ($t\\to0$ e $t\\to\\infty$) lavorando direttamente su $F(s)$; il valore finale è il <b>valore a regime</b>, che così si trova senza antitrasformare." },
  { t: "due", sx: [
    { t: "box", titolo: "Esempio 4 del libro: traslazione in $s$", righe: [
      "1. $\\mathcal{L}\\{t^2e^{-3t}\\}$: trasformo solo $t^2$ → $\\frac2{s^3}$; qui $k=-3$, quindi $s-k=s+3$ → $\\frac{2}{(s+3)^3}$",
      "2. $\\mathcal{L}\\{4t\\,e^{3t}\\}=4\\cdot\\frac{1}{(s-3)^2}=\\frac{4}{(s-3)^2}$",
      "2b. $\\mathcal{L}\\{4t^2e^{3t}\\}$: $\\mathcal{L}\\{t^2\\}=\\frac2{s^3}$, poi $s\\to s-3$ → $\\frac{4\\cdot2}{(s-3)^3}=\\frac{8}{(s-3)^3}$",
      "3. al contrario: $\\mathcal{L}^{-1}\\left\\{\\frac{3}{s+1}\\right\\}=3e^{-t}$ e $\\mathcal{L}^{-1}\\left\\{\\frac{3}{(s+2)^2}\\right\\}=3t\\,e^{-2t}$",
      "4. $\\mathcal{L}^{-1}\\left\\{\\frac{\\tau}{1+s\\tau}\\right\\}=\\mathcal{L}^{-1}\\left\\{\\frac{1}{s+\\frac1\\tau}\\right\\}=e^{-t/\\tau}$",
    ] },
  ], dx: [
    { t: "box", titolo: "Esempio 6 del libro: valore finale", righe: [
      "$\\lim_{t\\to\\infty}t\\,e^{-kt}$ è una forma $\\infty\\cdot0$",
      "con il teorema: $\\lim_{s\\to0}s\\cdot\\frac{1}{(s+k)^2}=\\frac{0}{k^2}=0$",
    ] },
    facile(["Il <b>ritardo</b>: $f(t-k)$ è lo stesso disegno di $f(t)$ spostato a destra di $k$. Quello che $f$ faceva a $t=0$, $f(t-k)$ lo fa a $t=k$. Come un video fatto partire $k$ secondi dopo."]),
  ] },

  { t: "sez", testo: "4 · G1 · Nuove trasformate dai teoremi" },
  { t: "due", sx: [
    { t: "box", tipo: "passi", titolo: "$\\mathcal{L}\\{t\\}$ dal gradino, con la derivata", righe: [
      "1. $\\frac{d}{dt}t=1$, quindi $\\mathcal{L}\\left\\{\\frac{dt}{dt}\\right\\}=\\mathcal{L}\\{1\\}=\\frac1s$",
      "2. con il teorema: $\\mathcal{L}\\left\\{\\frac{dt}{dt}\\right\\}=s\\,F(s)-0$",
      "3. $s\\,F(s)=\\frac1s$ → $F(s)=\\frac1{s^2}$",
      "allo stesso modo $\\frac{d}{dt}t^2=2t$ → $\\mathcal{L}\\{t^2\\}=\\frac{2}{s^3}$",
    ] },
    { t: "box", tipo: "passi", titolo: "Esponenziale e seno/coseno", righe: [
      "$\\mathcal{L}\\{e^{kt}\\}=\\mathcal{L}\\{1\\cdot e^{kt}\\}=\\frac{1}{s-k}$ (traslazione in $s$)",
      "Eulero: $e^{\\pm j\\alpha}=\\cos\\alpha\\pm j\\sin\\alpha$",
      "$\\sin\\alpha=\\frac{e^{j\\alpha}-e^{-j\\alpha}}{2j}\\qquad\\cos\\alpha=\\frac{e^{j\\alpha}+e^{-j\\alpha}}{2}$",
      "$\\mathcal{L}\\{\\cos\\omega t\\}=\\frac12\\left(\\frac{1}{s-j\\omega}+\\frac{1}{s+j\\omega}\\right)=\\frac{s}{s^2+\\omega^2}$",
    ] },
  ], dx: [
    { t: "box", titolo: "Con il teorema della moltiplicazione per $t$", righe: [
      "$\\mathcal{L}\\{t^2\\}=\\mathcal{L}\\{t\\cdot t\\}=-\\frac{d}{ds}\\frac1{s^2}=\\frac{2}{s^3}$: stesso risultato",
    ] },
    { t: "box", tipo: "passi", titolo: "Dimostrazione di $\\sin\\alpha$ con Eulero (libro)", righe: [
      "$\\frac{e^{j\\alpha}-e^{-j\\alpha}}{2j}=\\frac{\\cos\\alpha+j\\sin\\alpha-(\\cos\\alpha-j\\sin\\alpha)}{2j}$",
      "$=\\frac{2j\\sin\\alpha}{2j}=\\sin\\alpha$",
      "Eulero serve quando i conti passano per i <b>numeri complessi</b>: scrive seno e coseno come esponenziali",
    ] },
    { t: "box", titolo: "Una trasformata \"da tabella grande\"", righe: [
      "$\\mathcal{L}\\left\\{\\frac{e^{-at}-e^{-bt}}{b-a}\\right\\}=\\frac{1}{b-a}\\left(\\frac{1}{s+a}-\\frac{1}{s+b}\\right)$",
      "$=\\frac{1}{(s+a)(s+b)}$",
    ] },
    facile(["Il messaggio del libro: invece di imparare tabelle enormi, imparo bene la tabella minima e i teoremi, e mi costruisco il resto. Come in cucina: con pochi ingredienti base faccio tante ricette."]),
  ] },

  { t: "sez", testo: "5 · G1 · Risolvere un'equazione differenziale: il circuito RC" },
  { t: "p", testo: "Derivate e integrali diventano <b>prodotti e rapporti</b> per $s$, quindi un'equazione <b>integro-differenziale</b> diventa un'equazione <b>algebrica</b> polinomiale. È più facile non solo perché il calcolo differenziale è difficile: in $s$ l'equazione ha sempre la <b>stessa forma</b>, qualunque sia il termine forzante (l'ingresso), mentre nel tempo cambia del tutto forma e metodo di soluzione a seconda dell'ingresso. Schema: equazione differenziale nell'incognita $x(t)$ → $\\mathcal{L}$ → equazione algebrica in $X(s)$ → soluzione $X(s)$ → $\\mathcal{L}^{-1}$ → soluzione $x(t)$. L'equazione del circuito RC è quella alle differenze finite già vista, scritta con la derivata; la <b>condizione al contorno</b> è $v_C(0)=0$." },
  { t: "due", sx: [
    { t: "box", tipo: "passi", titolo: "Carica di C con un gradino $E$, $v_C(0)=0$", righe: [
      "1. equazione: $\\tau\\,\\frac{dv_C}{dt}+v_C=E$",
      "2. trasformo (linearità + derivata): $\\tau\\left[s\\,V_C(s)-v_C(0)\\right]+V_C(s)=\\frac{E}{s}$",
      "3. algebra: $V_C(s)\\,(\\tau s+1)=\\frac Es$ → $V_C(s)=\\frac{E}{s\\,(\\tau s+1)}$",
      "4. fratti semplici (§9): $\\frac{E}{s(\\tau s+1)}=\\frac As+\\frac{B}{\\tau s+1}=\\frac{s(A\\tau+B)+A}{s(\\tau s+1)}$; coefficienti di $s^0$ e $s^1$: $A=E$, $A\\tau+B=0$ → $B=-E\\tau$",
      "5. antitrasformo: $v_C(t)=E-E\\,e^{-t/\\tau}=E\\left(1-e^{-t/\\tau}\\right)$",
    ] },
  ], dx: [
    { t: "p", testo: img("gradino_rc", 40) },
    facile(["Dopo $\\tau$ il condensatore è al 63% di $E$; dopo circa $5\\tau$ è praticamente carico. La retta rossa è la tangente all'inizio: arriva a $E$ proprio dopo $\\tau$."]),
  ] },

];
