// H1, funzioni di trasferimento e risposte: teoria (§14-17).
// Fonte: libro «Nuovo Corso di sistemi automatici» vol. 2 (Hoepli), pp. 446-460; nessun appunto Saber su questi argomenti
// (lezioni del 22/9 e 24/9 non sul tablet). Esempi ed esercizi controllati da verifica.py, grafici da grafici.py e circuiti.py.
const { img, facile, occhio, memo, passi } = require("./comune.js");

module.exports = [
  { t: "sez", testo: "14 · H1 · La funzione di trasferimento" },
  { t: "p", testo: "Con la trasformata di Laplace un sistema si descrive con una sola funzione di $s$, la <b>funzione di trasferimento</b> (f.d.t.), che lega l'uscita all'ingresso. Conoscendola si calcola la risposta del sistema a qualunque ingresso, e quindi si <b>prevede</b> come si comporterà lavorando sul suo modello invece che sul sistema reale." },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Definizione", righe: [
      "$$G(s)=\\frac{U(s)}{I(s)}\\qquad\\Longrightarrow\\qquad U(s)=G(s)\\cdot I(s)$$",
      "rapporto tra uscita e ingresso trasformati, con condizioni iniziali nulle",
      "nel tempo il legame è <b>differenziale</b>; in $s$ diventa <b>algebrico</b>: posso disegnare il sistema come un <b>blocco</b> $I(s)\\to\\boxed{G(s)}\\to U(s)$",
    ] },
    { t: "tab", intest: ["componente", "nel tempo", "in $s$ (impedenza)"], righe: [
      ["resistore", "$v=R\\,i$", "$R$"],
      ["condensatore", "$i=C\\,\\frac{dv}{dt}$", "$\\frac{1}{sC}$"],
      ["induttore", "$v=L\\,\\frac{di}{dt}$", "$sL$"],
    ] },
    { t: "p", testo: "<b>Da dove viene $\\frac{1}{sC}$.</b> Trasformo $i_C=C\\,\\frac{dv_C}{dt}$ con il teorema della derivata e $v_C(0)=0$: $I_C=C\\,[sV_C-0]=sC\\,V_C$, cioè $V_C=\\frac{1}{sC}\\,I_C$. Allo stesso modo $v_L=L\\frac{di_L}{dt}$ dà $V_L=sL\\,I_L$. Ogni componente diventa un <b>blocco</b> con la sua f.d.t.: $R$, $\\frac{1}{Cs}$, $Ls$, e in $s$ le impedenze si combinano come resistenze." },
  ], dx: [
    facile(["$G(s)$ è la \"carta d'identità\" del sistema: conoscendola, per <b>qualunque</b> ingresso trovo l'uscita con una moltiplicazione. E sistemi complicati diventano blocchi da collegare, come i mattoncini."]),
    { t: "box", tipo: "passi", titolo: "Come si calcola (circuito RC)", righe: [
      "1. calcolo l'uscita con le leggi delle reti (partitore, paralleli), usando le impedenze",
      "$V_C=E\\,\\frac{\\frac1{sC}}{R+\\frac1{sC}}=\\frac{E}{1+sRC}$",
      "2. divido per l'ingresso: $G(s)=\\frac{V_C}{E}=\\frac{1}{1+\\tau s}$, con $\\tau=RC$",
    ] },
    { t: "p", testo: img("c_rc", 30) },
    { t: "p", testo: "Il libro ci arriva passando dalla corrente: $I_C=\\frac{E}{R+\\frac1{sC}}=E\\,\\frac{sC}{1+\\tau s}$, poi $V_C=\\frac{1}{sC}\\,I_C=\\frac{E}{1+\\tau s}$. Stesso risultato." },
  ] },
  { t: "box", titolo: "Esempio 1 del libro: $R$ in serie, poi $sL\\parallel R$; ingresso $V_i$, uscita la corrente $I_R$", righe: [
    img("c_es1_libro", 30),
    "1. parallelo: $Z=\\frac{sL\\,R}{sL+R}$; partitore: $V_R=V_i\\,\\frac{Z}{Z+R}=V_i\\,\\frac{sL}{2sL+R}$",
    "2. corrente: $I_R=\\frac{V_R}{R}=V_i\\,\\frac{sL}{R\\,(2sL+R)}$",
    "3. $G(s)=\\frac{I_R}{V_i}=\\frac{sL}{R\\,(R+2sL)}=\\frac{1}{R}\\cdot\\frac{s\\frac LR}{2s\\frac LR+1}$ (il libro dimentica il $\\frac1R$: vedi §24)",
  ] },

  { t: "sez", testo: "15 · H1 · Poli, zeri e le due forme" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Poli e zeri", righe: [
      "<b>poli</b> $p$: radici del <b>denominatore</b> di $G(s)$",
      "<b>zeri</b> $z$: radici del <b>numeratore</b>",
      "esempio 2: $\\frac{(s+5)(s-2)}{(s+1)(s+2)(s+3)}$ → zeri $-5$ e $2$, poli $-1$, $-2$, $-3$",
      "occhio: nella parentesi il polo compare <b>col segno cambiato</b>: $(s+2)$ → $p=-2$",
      "<b>radice</b> = valore di $s$ che annulla l'espressione: $2s+4$ si annulla con $s=-2$",
    ] },
    { t: "box", tipo: "memo", titolo: "Le due forme", righe: [
      "poli e zeri: $G=\\mu\\,\\frac{(s-z_1)\\cdots(s-z_m)}{s^g\\,(s-p_1)\\cdots}$ → coefficiente di $s$ sempre 1",
      "costanti di tempo: $G=K\\,\\frac{(1+T_1s)\\cdots}{s^g\\,(1+\\tau_1s)\\cdots}$ → termine noto sempre 1",
      "$g$ = numero di poli nulli; $K$ = <b>guadagno statico</b>",
      "$p=-\\frac1\\tau$, $\\;z=-\\frac1T$: inverso della costante di tempo, segno cambiato",
    ] },
    { t: "box", tipo: "passi", titolo: "Passare da una forma all'altra", righe: [
      "costanti di tempo → poli e zeri: <b>raccolgo le costanti di tempo</b> $\\tau$, $T$ per lasciare $s$ da sola",
      "poli e zeri → costanti di tempo: <b>raccolgo poli e zeri</b> per lasciare 1 come termine noto",
      "esempio 3: $G=\\frac{1}{1+\\tau s}$ dell'RC è già in forma costanti di tempo: una costante $\\tau$, $K=1$",
    ] },
    { t: "p", testo: "<b>Scomporre il denominatore.</b> Per antitrasformare serve il denominatore come prodotto: $D(s)=(s-p_1)(s-p_2)\\cdots(s-p_n)$. Sostituendo $s=p_k$ un fattore diventa 0 e quindi tutto $D(p_k)=0$: per questo i poli compaiono col segno meno. Si risolve $D(s)=0$: se è di 2º grado con la formula, se è di grado più alto si trova un polo $p_k$ e si divide $D(s)$ per $(s-p_k)$ per abbassare il grado." },
  ], dx: [
    { t: "box", titolo: "Esempio 4: costanti di tempo → poli e zeri", righe: [
      "$\\frac{1}{1+\\tau s}=\\frac{1}{\\tau\\left(s+\\frac1\\tau\\right)}$: raccolgo $\\tau$ → $\\mu=\\frac1\\tau$, $p=-\\frac1\\tau$",
    ] },
    { t: "box", titolo: "Esempio 5: poli e zeri → costanti di tempo", righe: [
      "$\\frac{s+1}{(s+0{,}5)(s+0{,}25)}=\\frac{s+1}{0{,}5\\left(\\frac{s}{0{,}5}+1\\right)\\cdot0{,}25\\left(\\frac{s}{0{,}25}+1\\right)}$",
      "$=8\\,\\frac{1+s}{(1+2s)(1+4s)}$ → $K=8$, $T=1$, $\\tau_1=2$, $\\tau_2=4$",
      "$K=8$ mentre $\\mu=1$: sono numeri diversi",
    ] },
    { t: "box", titolo: "Esempi 6-7: trovare i poli", righe: [
      "2º grado: $s^2+5s+6=0$ → $p=-2$, $-3$ → $\\frac{2}{(s+2)(s+3)}$",
      "esempio 7, 3º grado: $\\frac{s+5}{s^3+3s^2+3s+1}$, zero $z=-5$; provo i divisori del termine noto ($\\pm1$): $s=-1$ lo annulla",
      "Ruffini: diviso $(s+1)$ dà $s^2+2s+1=(s+1)^2$ → tre poli in $-1$: $G=\\frac{s+5}{(s+1)^3}$",
    ] },
  ] },

  { t: "sez", testo: "16 · H1 · Calcolare la risposta di un sistema" },
  { t: "due", sx: [
    { t: "box", tipo: "passi", titolo: "I quattro passi", righe: [
      "1. trovo la f.d.t. $G(s)$",
      "2. trasformo l'ingresso: $I(s)=\\mathcal{L}\\{i(t)\\}$",
      "3. moltiplico: $U(s)=G(s)\\cdot I(s)$",
      "4. antitrasformo: $u(t)=\\mathcal{L}^{-1}\\{U(s)\\}$",
      "ingressi tipici: impulso $I=1$ (allora $U=G$), gradino $\\frac As$, rampa $\\frac1{s^2}$",
    ] },
    facile(["Dare un <b>impulso</b> è come dare un colpo a una campana e ascoltare come suona: il suono che senti è la \"firma\" della campana. Con $I(s)=1$ l'uscita è proprio $G(s)$."]),
  ], dx: [
    { t: "box", titolo: "Circuito RC con la rampa $i(t)=t$ (esempio del libro)", righe: [
      "1. $G=\\frac{1}{1+\\tau s}$, $\\;I=\\frac1{s^2}$ → $U=\\frac{1}{s^2(1+\\tau s)}$",
      "2. $\\frac{A}{s^2}+\\frac{A_1}{s}+\\frac{B}{1+\\tau s}$: residui $A=1$, $B=\\tau^2$; con $s=1$ trovo $A_1=-\\tau$",
      "3. $u(t)=t-\\tau+\\tau\\,e^{-t/\\tau}$",
    ] },
    { t: "p", testo: img("rampa_rc", 34) },
    { t: "p", testo: "L'esponenziale si spegne e l'uscita <b>insegue l'ingresso con un ritardo $\\tau$</b>: va parallela alla retta $t-\\tau$." },
  ] },

  { t: "sez", testo: "17 · H1 · Sistemi idraulici e termici" },
  { t: "p", testo: "Il libro li studia perché sono i più facili da \"vedere\", ma le conclusioni valgono anche per i sistemi termici, elettrici e meccanici: hanno le stesse equazioni, cambiano solo i nomi." },
  { t: "due", sx: [
    { t: "tab", intest: ["elettrico", "idraulico", "termico"], righe: [
      ["tensione $v$", "altezza del liquido $h$", "temperatura $\\theta$"],
      ["corrente $i$", "portata $q$", "flusso di calore"],
      ["capacità $C$", "capacità idraulica $C_I$ (superficie di base)", "capacità termica $C_T$"],
      ["resistenza $R$", "resistenza idraulica $R_I$ (la valvola)", "resistenza termica $R_T$"],
    ] },
    { t: "box", tipo: "memo", titolo: "Formule del serbatoio", righe: [
      "$q=C_I\\,\\frac{dh}{dt}$ (come $i=C\\frac{dv}{dt}$) $\\qquad R_I=\\frac{h_i-h_u}{q}$ (come $R=\\frac vi$)",
      "$\\tau=R_I\\,C_I$",
    ] },
    { t: "p", testo: "Il libro li aveva scritti con le <b>differenze finite</b>: $q=C_I\\,\\frac{\\Delta h}{\\Delta t}$ e $R=\\frac{h_i-h_u}{q}$; con la derivata al posto di $\\frac{\\Delta h}{\\Delta t}$ diventano le formule qui sopra. Strada nel tempo: $\\tau\\frac{dh_u}{dt}+h_u=h_i$, poi la si trasforma." },
  ], dx: [
    facile(["Il serbatoio è un <b>condensatore d'acqua</b>: l'altezza è la tensione, la portata è la corrente. Riempire un serbatoio attraverso un tubo stretto è come caricare $C$ attraverso $R$."]),
    { t: "box", tipo: "passi", titolo: "Serbatoio semplice: la f.d.t.", righe: [
      "1. trasformo: $Q_i=C_I\\,s\\,H_u$ e $R_I=\\frac{H_i-H_u}{Q_i}$",
      "2. elimino $Q_i$: $\\tau\\,s\\,H_u=H_i-H_u$",
      "3. $H_u(1+\\tau s)=H_i$ → $G(s)=\\frac{H_u}{H_i}=\\frac{1}{1+\\tau s}$: è il circuito RC",
    ] },
    { t: "p", testo: img("c_serbatoi", 32) },
  ] },
  { t: "tab", intest: ["caso", "$G(s)$", "uscita", "come in elettronica"], larghezze: ["30%", "14%", "26%", "30%"], righe: [
    ["serbatoio semplice (o corpo che si scalda), gradino $h_i$", "$\\frac{1}{1+\\tau s}$", "$h_u=h_i\\left(1-e^{-t/\\tau}\\right)$", "carica di $C$ attraverso $R$"],
    ["afflusso costante $q_i$ da una pompa (o flusso di calore costante)", "$\\frac{1}{sC_I}$", "$h_u=\\frac{q_i}{C_I}\\,t$: una retta", "carica di $C$ a corrente costante"],
    ["svuotamento da $h_0$ (o raffreddamento)", "", "$h_u=h_0\\,e^{-t/\\tau}$", "scarica di $C$"],
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "passi", titolo: "Riempimento con gradino $h_i$", righe: [
      "$H_u=\\frac{1}{1+\\tau s}\\cdot\\frac{h_i}{s}=\\frac{A}{s}+\\frac{B}{1+\\tau s}$",
      "residui: $A=h_i$, $B=-\\tau h_i$ → $h_u=h_i\\left(1-e^{-t/\\tau}\\right)$",
      "<b>perché la tangente cade in $\\tau$</b>: la pendenza in $t=0$ è $\\frac{h_i}{\\tau}$, la tangente è $h=\\frac{h_i}{\\tau}\\,t$ e vale $h_i$ (l'asintoto) per $t=\\tau$",
    ] },
  ], dx: [
    { t: "box", tipo: "passi", titolo: "Afflusso costante da una pompa", righe: [
      img("c_pompa", 26),
      "$q_i$ costante = volume che entra al secondo (m³/s); $C_I$ = area della base",
      "$Q_i=C_I\\,s\\,H_u$ e $Q_i=\\frac{q_i}{s}$ → $H_u=\\frac{q_i}{C_I}\\cdot\\frac{1}{s^2}$ → $h_u=\\frac{q_i}{C_I}\\,t$",
    ] },
  ] },
  { t: "box", tipo: "passi", titolo: "Svuotamento da $h_0$ (nessun ingresso)", righe: [
    img("c_svuotamento", 26),
    "$\\tau\\frac{dh}{dt}+h=0$ con $h(0)=h_0$ → $\\mathcal{L}$: $\\tau\\,[sH_u-h_0]+H_u=0$",
    "$H_u=\\frac{\\tau h_0}{\\tau s+1}=\\frac{h_0}{s+\\frac1\\tau}$ → $h_u=h_0\\,e^{-t/\\tau}$; $\\tau$ è l'<b>indice della velocità</b> di svuotamento",
  ] },
  { t: "due", sx: [
    { t: "p", testo: img("svuotamento", 34) },
    { t: "p", testo: "<b>Significato di $\\tau$</b> (in tutti e due i casi esponenziali): la tangente alla curva in $t=0$ incontra l'asintoto proprio in $t=\\tau$. La pendenza iniziale è $\\frac{h_i}{\\tau}$: più $\\tau$ è piccolo, più il sistema è veloce." },
  ], dx: [
    { t: "box", titolo: "Esempio 8 del libro: la piscina", righe: [
      "superficie $S=20$ m² $=C_I$, piena a $h=2$ m, portata $q_i=5$ l/s $=0{,}005$ m³/s",
      "afflusso costante: $h=\\frac{q_i}{C_I}\\,t$ → $t=\\frac{C_I\\,h}{q_i}=\\frac{20\\cdot2}{0{,}005}=8000$ s",
      "$8000$ s $\\approx133$ min $=2$ h e $13$ min",
    ] },
    { t: "p", testo: "Nel termico: un corpo scaldato da un flusso di calore costante $F_Q$ ha la temperatura che cresce <b>in modo lineare</b> con pendenza $\\frac{F_Q}{C_T}$." },
  ] },

];
