// Encoder e sensori capacitivi (libro pp. 79-84, dispense «Encoder rotativi» ed «Encoder di quadratura e Arduino»).
const { img, img2, facile, pre, fonti } = require("./comune");

module.exports = [
  { t: "sez", id: "encoder", testo: "L'encoder: come funziona" },
  facile(["Pensa a una <b>ruota della bici con i raggi</b> davanti a una torcia: mentre gira, la luce passa e si blocca, passa e si blocca. Se conto i lampi so di quanto ha girato la ruota; se conto quanti lampi arrivano in un secondo so quanto va veloce."]),
  { t: "due", sx: [
    { t: "p", testo: "L'<b>encoder</b> è un trasduttore di <b>posizione angolare</b> con uscita <b>digitale</b> (alto/basso), che misura anche la <b>velocità angolare</b>. Il principio è il <b>fotoaccoppiatore</b>: un LED e un fototransistor uno di fronte all'altro, e in mezzo un <b>disco forato</b> che gira con l'albero (fig. 35, encoder tachimetrico: LED con la sua $R_L$, fototransistor con $R_T$, uscita $V_{CE}$)." },
    { t: "tab", intest: ["davanti al LED", "fototransistor", "$V_{CE}$"], righe: [
      ["foro (luce)", "<b>saturo</b>, interruttore chiuso", "quasi 0"],
      ["parte piena (buio)", "<b>interdetto</b>, interruttore aperto", "alta, $=V_{CC}$"],
    ] },
    { t: "p", testo: "Fori e parti piene si alternano: l'uscita passa da alto a basso e viceversa, e se il disco gira a velocità costante è un'<b>onda quadra</b>." },
  ], dx: [
    { t: "p", testo: img2("encoder", 44) },
    { t: "tab", intest: ["i tre tipi del libro", "come è fatto", "cosa misura"], righe: [
      ["tachimetrico", "una corona di fori uguali e alla stessa distanza (o disco trasparente con bollini opachi)", "angolo e velocità, ma <b>non il verso</b>"],
      ["incrementale", "due corone di fori sfalsati, due fotoaccoppiatori: fase A e fase B", "anche il <b>verso</b>"],
      ["assoluto", "almeno quattro corone, ogni posizione ha il suo codice (§{encoder-assoluto})", "la posizione <b>vera</b>, anche dopo un'accensione"],
    ] },
  ] },
  { t: "p", testo: "<b>Quello che aggiunge la dispensa</b> (Encoder rotativi, 24/11)." },
  { t: "due", sx: [
    { t: "p", testo: "L'encoder rotativo (<i>rotary encoder</i>) trasforma un movimento meccanico, angolare o lineare, in una serie di <b>impulsi elettrici digitali</b>. Esempio: il vecchio <b>mouse con la pallina</b>. Per ogni asse (X e Y) la pallina fa girare una ruota con tante fessure; da un lato ci sono <b>due diodi infrarossi</b>, dall'altro <b>due ricevitori</b>. Fessura davanti al diodo → il ricevitore conduce e «chiude» un contatto; parte piena → contatto aperto. Esce un'onda quadra che segue il movimento." },
    { t: "box", tipo: "memo", titolo: "Di che cosa è fatto", righe: [
      "<b>interfaccia meccanica</b>",
      "<b>disco</b> o <b>riga ottica</b>, oppure un attuatore con <b>magnete</b>",
      "<b>rilevatori optoelettronici</b> o <b>sensori magnetici</b>",
      "<b>interfaccia elettronica</b>",
    ] },
    { t: "tab", intest: ["come legge", "com'è fatto", "pregi"], larghezze: ["25%", "43%", "32%"], righe: [
      ["ottico <b>tras&shy;missivo</b>", "disco con un reticolo radiale di linee opache e spazi trasparenti, illuminato da una sorgente a <b>infrarossi</b>; dall'altra parte i ricevitori, coperti da un secondo reticolo con lo stesso passo, il <b>collimatore</b>", "il più usato (quello del libro)"],
      ["ottico <b>rifles&shy;sivo</b>", "sorgente e ricevitore dallo <b>stesso lato</b>; disco con linee opache e linee <b>riflettenti</b>", "più piccolo, alta risoluzione: encoder <b>minia&shy;turizzati</b>"],
      ["<b>magne&shy;tico</b>", "un magnete (una o più <b>coppie polari</b>) gira davanti a un sensore, di solito a effetto Hall (§{hall}); il sensore campiona la variazione del campo e la trasforma in impulsi", "<b>nessun contatto</b>: niente usura, niente manu&shy;tenzione, durata quasi infinita; adatto ad <b>ambienti gravosi</b> (robustezza, velocità, calore)"],
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Encoder ottico: dal fotosensore al numero", righe: [
      "sorgente (diodo emettitore) e fotosensore (fotodiodo o fototransistor); in mezzo la <b>maschera mobile</b> con settori opachi e trasparenti",
      "il fotosensore dà un segnale analogico <b>$S_A(x)$</b>, periodico, di forma tra una <b>sinusoide pura</b> e un <b>dente di sega</b>",
      "massimo quando sorgente e ricevitore sono allineati al settore trasparente; il <b>minimo non è zero</b>, perché parte della luce arriva per <b>riflessioni interne</b> e c'è il <b>bias</b> del fotosensore (disturbi sistematici che spostano il riferimento)",
      "un <b>comparatore</b>, con la tensione di riferimento $V_r$ sull'ingresso <b>invertente</b>, dà $S_D(x)$: alto se $S_A>V_r$, basso se no (<b>sogliatura</b>)",
      "un <b>contatore</b> conta le transizioni e dà un numero digitale",
    ] },
    { t: "tab", intest: ["classificazione", "tipi"], larghezze: ["35%", "65%"], righe: [
      ["tecnica di rilevamento", "scansione <b>fotoelettrica</b> (ottica) o variazione del campo <b>magnetico</b>"],
      ["tipologia di lettura", "<b>assiale</b> (o lineare) e <b>radiale</b>"],
      ["forma", "<b>rotativi</b>: velocità degli alberi nell'industria, mouse, robotica (velocità delle ruote dei robot per correggere la traiettoria); <b>lineari</b>: posizione e velocità in linea retta, lunghezze e spessori"],
      ["uscita", "<b>incrementali</b>: segnali proporzionali allo spostamento fatto; <b>assoluti</b>: un valore preciso per ogni posizione dell'albero"],
    ] },
    { t: "p", testo: "Un encoder rotativo è in fondo una serie di «contatti» (meccanici, a infrarossi o a effetto Hall) che si chiudono ciclicamente mentre l'albero gira." },
  ] },
  fonti("libro pp. 79-80, fig. 35; dispensa «Encoder rotativi» pp. 1-6"),

  { t: "sez", id: "encoder-formule", testo: "Le formule dell'encoder" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Angolo", righe: [
      "$$\\alpha_1=\\frac{360°}{n_D}\\qquad \\alpha=N\\cdot\\alpha_1$$",
      "$n_D$ = numero di fori, $N$ = impulsi contati",
      "è una misura <b>relativa</b>: parte da una posizione di riferimento scelta in modo <b>arbitrario</b>, quella in cui ho cominciato a contare",
    ] },
    { t: "box", titolo: "Esercizio 6: 30 fori, 10 impulsi", righe: [
      "$\\alpha_1=\\frac{360°}{30}=12°$ → $\\alpha=10\\cdot12°=120°$",
    ] },
    { t: "box", tipo: "memo", titolo: "Velocità", righe: [
      "$$n=\\frac{f}{n_D}\\cdot60\\ \\text{[giri/min]}\\qquad f=\\frac1T$$",
      "$$v=\\frac{\\pi D\\,n}{60}\\qquad s_i=\\frac{\\pi D}{n_D}$$",
      "$v$ = velocità di un punto sul bordo della ruota di diametro $D$; $s_i$ = strada fatta a ogni impulso",
    ] },
  ], dx: [
    facile(["$n_D$ impulsi = 1 giro. Se in un secondo arrivano $f$ impulsi, in un secondo faccio $\\frac{f}{n_D}$ giri; per averli al minuto moltiplico per 60."]),
    { t: "box", titolo: "Esercizio 7: 60 fori, 200 Hz", righe: [
      "$\\frac{200}{60}=3{,}33$ giri/s → $n=3{,}33\\cdot60=200$ giri/min",
    ] },
    { t: "box", titolo: "Esercizio 9: carro ponte, 40 impulsi/giro, $D=45$ cm", righe: [
      "$C=\\pi\\cdot0{,}45=1{,}413$ m a giro",
      "$v=\\frac{1{,}413}{40\\,T}=0{,}035\\,f$ m/s $=0{,}127\\,f$ km/h",
      "(il libro scrive 0,126: arrotonda prima a 0,035 e poi moltiplica per 3,6)",
    ] },
    { t: "box", titolo: "Esercizio 10: 80 impulsi/giro, $D=35$ cm, 135 impulsi", righe: [
      "$s_i=\\frac{\\pi\\cdot35}{80}=1{,}374$ cm → $135\\cdot1{,}374=185{,}5$ cm",
    ] },
    { t: "box", titolo: "Esercizio 11 (da svolgere): 60 fori, $D=65$ cm, 700 Hz", righe: [
      "$n=\\frac{700}{60}\\cdot60=700$ giri/min",
      "$v=\\frac{\\pi\\cdot0{,}65\\cdot700}{60}=23{,}8$ m/s $\\approx86$ km/h",
    ] },
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Massima velocità leggibile", righe: [
      "il fototransistor ha bisogno di $T_{ON}$ per saturarsi e di $T_{OFF}$ per interdirsi",
      "con fori e pieni uguali ogni tratto è lungo $x=\\frac{\\pi D}{2\\,n_D}$ e deve durare più del tempo maggiore",
      "$$v_{Max}=\\frac{x}{T_{OFF}}\\qquad n_{Max}=\\frac{60\\,v_{Max}}{\\pi D}$$",
    ] },
  ], dx: [
    { t: "box", titolo: "Esercizio 8: 30 fori, $D=5$ cm, $T_{ON}=200$ µs, $T_{OFF}=700$ µs", righe: [
      "1. $C=\\pi\\cdot5=15{,}7$ cm divisa in 60 tratti: $x=0{,}26$ cm $=2{,}6$ mm",
      "2. $v_{Max}=\\frac{2{,}6\\cdot10^{-3}}{700\\cdot10^{-6}}=3{,}71$ m/s",
      "3. $n_{Max}=\\frac{60\\cdot3{,}71}{\\pi\\cdot0{,}05}=1418$ giri/min",
      "(senza arrotondare $x$: 3,74 m/s e 1429 giri/min)",
    ] },
  ] },
  fonti("libro pp. 80-83, esempi 6-11, formula 36"),

  { t: "sez", id: "encoder-incrementale", testo: "Il verso di rotazione: encoder incrementale e flip-flop D" },
  { t: "due", sx: [
    { t: "p", testo: "Le due corone sono sfalsate, quindi anche le onde quadre delle fasi A e B sono spostate di un quarto di periodo ($\\frac T4$). Chi arriva prima dice il verso:" },
    { t: "tab", intest: ["vedo", "verso"], righe: [
      ["fase A in <b>anticipo</b> su B", "orario"],
      ["fase A in <b>ritardo</b> su B", "antiorario"],
    ] },
    { t: "p", testo: img2("fasi", 34) },
  ], dx: [
    { t: "p", testo: img2("ffd", 28) },
    { t: "p", testo: "Fase A nell'ingresso <b>D</b>, fase B nel <b>clock</b>. Sul fronte di salita di B il flip-flop copia in $Q$ quello che c'è su D in quell'istante:" },
    { t: "p", testo: "• orario: quando sale B, A è già alta → $Q=1$ sempre<br>• antiorario: quando sale B, A è ancora bassa → $Q=0$ sempre" },
    facile(["Due amici che salgono le scale uno dietro l'altro: guardando chi mette il piede per primo sul gradino capisci se stanno salendo o scendendo."]),
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Quello che aggiunge la dispensa", righe: [
      "A e B sono sfasati di <b>un quarto di ciclo</b>: $\\frac\\lambda4$, cioè <b>90°</b> ($\\lambda$ = una zona chiara più una scura)",
      "<b>canale Z</b> (fase Z): un solo impulso a ogni giro, segna lo <b>zero</b>; serve a ritrovare la posizione di partenza",
      "<b>risoluzione</b> $\\frac{360°}{N}$ con $N$ fori; contando <b>tutti</b> i fronti, di salita e di discesa, di A e di B, ho 4 conteggi per ciclo invece di 1: risoluzione <b>× 4</b> (la dispensa lo fa con due XOR e una rete RC)",
    ] },
  ], dx: [
    { t: "box", tipo: "occhio", titolo: "Quale verso è \"orario\"? Libro e dispensa non coincidono", righe: [
      "<b>Libro</b>: A in anticipo su B → orario.",
      "<b>Dispensa</b>, p. 15: B in ritardo (cioè A in anticipo) → moto <b>positivo</b>; p. 16, con Arduino: quando cambia A, se A e B sono <b>uguali</b> → <b>orario</b>. Ma se A è in anticipo, quando A cambia B non ha ancora cambiato, quindi sono <b>diversi</b>: nella figura di p. 16 l'orario è quello con <b>B in anticipo</b>.",
      "Il motivo: il nome del verso dipende da come è montato l'encoder e da che parte lo guardi. Il principio è uno solo: <b>chi arriva prima dice il verso</b>, e scambiando A e B il verso si inverte. In verifica scrivi la regola che usi.",
    ] },
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Encoder incrementale: le parti (dispensa)", righe: [
      "<b>disco rotativo di codifica</b> (rotore), di solito di plastica, <b>calettato</b> (unito a incastro) all'albero, con zone chiare (trasparenti) e scure (opache)",
      "<b>fotoemettitori</b>: danno la luce che passa nelle zone trasparenti",
      "<b>collimatore</b> o <b>maschera stazionaria</b> (statore): uguale al rotore, sullo stesso asse ma fermo; rende il fascio più preciso e toglie gli effetti di bordo; c'è negli encoder ad <b>alta risoluzione</b>",
      "<b>fotorilevatore</b>: uscita 1 se passa la luce, 0 se no",
      "<b>elettronica</b> di conversione da analogico a digitale",
      "parti di un encoder vero (figura della dispensa): 1 o-ring, 2 disco, 3 elettronica, 4 custodia, 5 testina di lettura, 6 cuscinetti, 7 albero",
    ] },
    { t: "box", tipo: "memo", titolo: "Parametri", righe: [
      "<b>risoluzione</b> $=\\frac{360°}{N}$ con $N$ fori: la precisione degli spostamenti; vale un <b>ciclo $\\lambda$</b> (una fenditura chiara più una scura, i 360° dell'armonica fondamentale)",
      "<b>sensibilità</b>: dipende dalla risoluzione, è la variazione più piccola che si rileva",
      "<b>range</b> di funzionamento: da 0 a 360°",
    ] },
  ], dx: [
    { t: "box", tipo: "passi", titolo: "Come conta (dispensa)", righe: [
      "1. posizione di riferimento: la luce passa nel <b>foro 0</b>, l'uscita è <b>alta</b>",
      "2. il disco gira e copre la luce: uscita <b>bassa</b>",
      "3. arriva il <b>foro 1</b> dove prima c'era il foro 0: uscita di nuovo alta. Il disco ha girato di $\\frac{360°}{\\text{fori}}$, il <b>passo</b> dell'encoder",
      "4. e così via: un <b>contatore</b> attivo sul <b>fronte di salita</b> conta gli impulsi, proporzionali all'angolo",
      "contando gli impulsi nel tempo si trovano rotazioni, <b>velocità</b> e <b>accelerazioni</b>",
    ] },
    { t: "p", testo: "L'incrementale segna solo gli <b>incrementi</b> rispetto a una posizione presa come zero, e con <b>un sensore solo non vede il verso</b>. Il <b>trasduttore lineare incrementale</b> funziona allo stesso modo con una <b>riga graduata</b> al posto del disco: si usa sulle <b>macchine operatrici automatiche</b> per posizionamenti a programma e avanzamenti a passi." },
    { t: "p", testo: "<b>Con un contatto solo</b> conto quante volte si chiude e, misurando il tempo di un giro, trovo la velocità: se serve solo la velocità basta. Per il verso servono due coppie sorgente-ricevitore sfasate di $\\frac{\\lambda}{4}$ (o una seconda pista uguale spostata di $\\frac\\lambda4$) e un sistema logico che guarda i <b>fronti di salita</b> di A e B. Uso tipico: la <b>manopola del volume</b>, che deve capire se lo alzo o lo abbasso." },
  ] },
  fonti("libro pp. 81-82, fig. 36-37; dispensa «Encoder rotativi» pp. 6-9 e 15-16"),

  { t: "sez", id: "encoder-migliorare", testo: "Encoder ottici migliori: meno disturbi, più risoluzione (dispensa)" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Compensare i disturbi: due sensori a λ/2", righe: [
      "temperatura, polvere, sporco, invecchiamento, disallineamenti cambiano la luce emessa e raccolta e la sensibilità dei ricevitori: cambia il <b>livello medio</b> del segnale e quindi il <b>duty-cycle</b> (durata del segnale alto diviso il periodo)",
      "rimedio: due coppie di sensori a distanza $\\frac\\lambda2$ (più un numero intero di cicli, per far posto ai pezzi)",
      "$$S_{A1}=A_1\\,\\text{sen}\\,x+M_{A1}\\qquad S_{A2}=A_2\\,\\text{sen}\\,x-M_{A2}$$",
      "sorgenti e sensori dello stesso lotto invecchiano allo stesso modo: $A_1\\approx A_2=A$, $M_{A1}\\approx M_{A2}$",
      "$$S_{A1}+S_{A2}\\approx2A\\,\\text{sen}\\,x$$",
      "1) valore medio quasi <b>zero</b>: con una soglia a 0 V il duty-cycle resta circa il <b>50%</b> anche se le condizioni cambiano · 2) ampiezza <b>doppia</b>: miglior rapporto <b>segnale/rumore</b>",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Più risoluzione con la maschera fissa", righe: [
      "la luce deve essere ben <b>collimata</b>: se il fascio prende più fenditure non vedo variazioni",
      "fenditure più strette della superficie del fotosensore → variazione di luce più piccola",
      "sensori più piccoli (con sorgenti <b>laser</b>) vanno bene fino a circa <b>0,1 mm</b>; sotto, il segnale e il rapporto segnale/rumore calano troppo",
      "soluzione: una <b>maschera fissa</b> tra maschera mobile e fotosensore. Allineate → passa la luce; sfasate di $\\frac\\lambda2$ → non passa (con raggi paralleli o maschere attaccate)",
      "la precisione la danno le fenditure e non il sensore, che può essere grande e raccogliere più luce; maschere su <b>vetro</b> fatte per <b>fotoincisione</b>: stabili e precise",
      "in pratica: <b>quattro fotosensori</b> nello stesso integrato, fase regolata dalla griglia della maschera fissa",
    ] },
    { t: "box", tipo: "memo", titolo: "Più risoluzione con la logica", righe: [
      "<b>XOR</b> tra A e B (alto se uno solo dei due è alto), poi l'uscita ritardata da una rete <b>RC</b> va con l'uscita originale in un secondo XOR",
      "risultato: <b>4 volte</b> le transizioni basso-alto in un ciclo $\\lambda$, cioè risoluzione <b>× 4</b>",
      "oltre: circuiti <b>interpolatori</b>, che usano direttamente i segnali analogici dei ricevitori",
    ] },
  ] },
  fonti("dispensa «Encoder rotativi» pp. 18-21"),

  { t: "sez", id: "encoder-assoluto", testo: "Encoder assoluto e codice Gray" },
  facile(["L'incrementale è un <b>contapassi</b>: sa quanti passi hai fatto da quando l'hai acceso, ma se si spegne non sa più dove sei. L'assoluto è un <b>indirizzo</b> scritto su ogni casa: in qualunque momento leggi dove sei, anche appena acceso."]),
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Libro (p. 84)", righe: [
      "l'encoder <b>assoluto</b> misura l'angolo rispetto a una <b>posizione unica</b> (riferimento assoluto)",
      "principio come gli altri, ma il disco è più complicato: le parti trasparenti stanno su <b>almeno quattro tracce</b> circolari concentriche, e le uscite formano un <b>numero binario</b> che cambia con la posizione",
      "il numero può essere in <b>binario naturale</b>, in <b>BCD</b> o in <b>codice Gray</b>",
      "fig. 38: un <b>illuminatore</b> e un <b>fotosensore</b> per traccia; <b>MSB</b> sulla traccia <b>esterna</b>, <b>LSB</b> su quella <b>interna</b>; 16 settori",
    ] },
    { t: "box", tipo: "memo", titolo: "Dispensa", righe: [
      "$n$ <b>corone</b> e $2^n$ <b>spicchi</b>: ogni spicchio ha $n$ pezzi di corona, <b>opaco = 1</b>, <b>trasparente = 0</b>; una corona per bit, con un fotoemettitore e un fotorilevatore",
      "nel testo: LSB sulla corona <b>più interna</b>, come nel libro; nelle figure dei dischi invece l'LSB è fuori (§{correzioni}): si fanno in tutti e due i modi",
      "si usa il <b>Gray</b> al posto del binario puro per non sbagliare la lettura",
    ] },
  ], dx: [
    { t: "p", testo: img("encoder_assoluto", 62) },
    { t: "p", testo: "Dischi a 4 bit calcolati: blu = 1. A sinistra il binario, a destra il Gray: nel Gray tra due settori vicini cambia sempre <b>una corona sola</b>." },
  ] },
  { t: "due", sx: [
    { t: "tab", intest: ["", "incrementale", "assoluto"], righe: [
      ["dopo uno spegnimento", "perde la posizione", "la <b>tiene</b>"],
      ["velocità", "sì (conto impulsi nel tempo)", "secondo la dispensa no"],
      ["costo", "basso", "più alto"],
      ["montaggio", "", "va allineato con cura lo <b>zero logico</b> con lo <b>zero macchina</b>"],
    ] },
    { t: "p", testo: "<b>Monogiro</b>: codifica precisa della posizione dentro un giro, anche senza alimentazione; la precisione dipende dal numero di bit. <b>Multigiro</b>: oltre alla posizione nel giro tiene il <b>conteggio dei giri</b>, quindi il campo di misura è molto più ampio." },
    { t: "p", testo: "Disegno della dispensa: sorgenti luminose, linea di lettura, fotoricettori, disco codificato, albero." },
  ], dx: [
    { t: "tab", intest: ["dec.", "Gray", "binario", "dec.", "Gray", "binario"], righe: [
      ["0", "0000", "0000", "8", "1100", "1000"],
      ["1", "0001", "0001", "9", "1101", "1001"],
      ["2", "0011", "0010", "10", "1111", "1010"],
      ["3", "0010", "0011", "11", "1110", "1011"],
      ["4", "0110", "0100", "12", "1010", "1100"],
      ["5", "0111", "0101", "13", "1011", "1101"],
      ["6", "0101", "0110", "14", "1001", "1110"],
      ["7", "0100", "0111", "15", "1000", "1111"],
    ] },
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Codice Gray", righe: [
      "codice binario a <b>lunghezza fissa</b>: con $s$ bit ha tutte le $2^s$ parole e rappresenta gli interi da 0 a $2^s-1$",
      "tra un numero e il successivo cambia <b>un solo bit</b> (si dice <b>a cambio 1</b>), anche tra l'<b>ultimo</b> e il <b>primo</b>",
      "<b>non</b> va bene per fare <b>somme</b> o <b>prodotti</b>",
      "<b>binario → Gray</b>: l'MSB resta uguale; poi XOR tra il numero e lo stesso numero spostato di un posto a destra (ogni bit Gray = XOR tra quel bit binario e quello alla sua sinistra)",
      "<b>Gray → binario</b>: l'MSB resta uguale; ogni altro bit binario è lo XOR tra il bit binario appena trovato e il bit Gray successivo (da sinistra a destra)",
    ] },
    { t: "box", titolo: "Perché non il binario normale", righe: [
      "da 3 a 4 in binario: $011\\to100$, cambiano <b>tre</b> bit",
      "per le <b>tolleranze meccaniche</b> i contatti non scattano mai nello stesso istante: per un attimo posso leggere 111 (7) o 000 (0), un numero sbagliato",
      "in Gray: $010\\to110$, cambia un bit solo: commuta un circuito solo, quindi leggo o il vecchio o il nuovo, mai un numero a caso",
    ] },
  ], dx: [
    { t: "box", tipo: "passi", titolo: "Costruire il Gray a specchio (dispensa)", righe: [
      "1. un bit: 0 sopra, 1 sotto",
      "2. tiro una riga sotto e ricopio la colonna <b>al contrario</b>, come in uno specchio: 0, 1 | 1, 0",
      "3. metto <b>0 davanti</b> agli originali e <b>1 davanti</b> agli specchiati: 00, 01, 11, 10 (2 bit)",
      "4. ripeto: specchio 00 01 11 10 → 10 11 01 00, poi 0 davanti ai primi e 1 ai secondi: 000, 001, 011, 010, 110, 111, 101, 100 (3 bit)",
    ] },
    { t: "box", titolo: "Esempi", righe: [
      "binario $0110$ (6) → Gray: 0, $0\\oplus1=1$, $1\\oplus1=0$, $1\\oplus0=1$ → <b>0101</b>",
      "Gray $101011$ → binario (dispensa): 1, $1\\oplus0=1$, $1\\oplus1=0$, $0\\oplus0=0$, $0\\oplus1=1$, $1\\oplus1=0$ → <b>110010</b> (= 50)",
      "$\\oplus$ = XOR: 1 se i due bit sono diversi, 0 se sono uguali",
    ] },
  ] },
  fonti("libro p. 84, fig. 38; appunti dell'1/12 (titolo «encoder binario o a codice Gray»); dispensa «Encoder rotativi» pp. 10-15"),

  { t: "sez", id: "encoder-arduino", testo: "L'encoder con Arduino" },
  { t: "due", sx: [
    { t: "p", testo: "Con un encoder si <b>aumenta o diminuisce</b> una variabile girando, e la si <b>azzera</b> premendo il pomello: fa il lavoro di due pulsanti su/giù, ma in modo più professionale. Usi: <b>volume</b>, <b>livello</b>, <b>temperatura</b>, <b>tempo</b>, posizione di un <b>servocomando</b>." },
    { t: "p", testo: "In laboratorio si usa un encoder <b>meccanico</b> economico, che sembra un potenziometro con in più un contatto che si chiude spingendo l'alberino. Piedini: <b>CLK</b> e <b>DT</b> (due contatti con segnali sfasati di <b>90°</b>: canale A e canale B), <b>SW</b> (il pulsante del pomello), <b>VCC</b> (+) e <b>GND</b>." },
    { t: "box", tipo: "memo", titolo: "Cosa voglio sapere → cosa faccio", righe: [
      "solo <b>quanto</b> ha girato: conto gli impulsi (non serve il tempo: il programma è più semplice)",
      "<b>velocità</b>: conto gli impulsi in un certo tempo (§{encoder-formule})",
      "<b>verso</b>: confronto le fasi di A e B",
      "regola dei programmi: a ogni cambio di CLK, se CLK = DT → <b>+1</b> (orario), se sono diversi → <b>−1</b> (antiorario); premendo SW il contatore torna a <b>0</b>",
    ] },
  ], dx: [
    { t: "box", tipo: "occhio", titolo: "Il rimbalzo dei contatti", righe: [
      "la lamina di un contatto meccanico, quando si chiude, non dà subito un livello stabile: invece di un impulso pulito dà un <b>treno di impulsi</b> stretti e ripidi, per i <b>rimbalzi</b> della lamina e per <b>sporcizia</b> e <b>ossidazione</b> dei contatti; il contatore li conterebbe tutti",
      "<b>antirimbalzo analogico</b>: i disturbi sono brevi, quindi ad alta frequenza: un filtro <b>passa basso RC</b> li toglie e un <b>trigger di Schmitt</b> squadra il segnale",
      "<b>digitale</b>: porte <b>NAND</b> o <b>NOR</b> a formare un <b>flip-flop SR</b>, che tiene lo stato qualunque sia il numero di impulsi; molto più immune ai disturbi, ma più complesso e costoso",
      "<b>software</b>: lo fa il microcontrollore",
      "gli encoder <b>ottici</b> e <b>magnetici</b> non rimbalzano",
    ] },
    facile(["Polling è come controllare il telefono ogni cinque minuti per vedere se è arrivato un messaggio: se ne arrivano tanti uno dopo l'altro te ne perdi qualcuno. L'interrupt è la <b>suoneria</b>: smetti quello che fai, rispondi, e poi torni a quello che facevi."]),
  ] },
  { t: "tab", intest: ["metodo", "come funziona", "occhio"], larghezze: ["16%", "50%", "34%"], righe: [
    ["<b>polling</b>", "a ogni giro di <code>loop()</code> il programma legge lo stato dei piedini e decodifica come cambia. Bisogna decidere prima <b>ogni quanto</b> leggere, in base al tipo e alla velocità del segnale", "una scelta sbagliata fa <b>perdere scatti</b>, perché il processore può essere occupato altrove; va bene su <b>tutti i piedini</b>"],
    ["<b>interrupt</b>", "a ogni variazione sul piedino parte una funzione speciale con <b>priorità massima</b>: il processore lascia la riga che sta eseguendo, esegue la funzione e poi riprende da dove era", "su Arduino Uno solo i piedini <b>2 e 3</b> (INT0 e INT1); per gli altri c'è la libreria <code>PinChangeInt</code>"],
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>Progetto 1, polling</b>: CLK sul pin 2, DT sul 4, SW sul 3 con <code>INPUT_PULLUP</code>; il contatore va sul monitor seriale." },
    { t: "p", testo: pre("#define encoderCLK 2   // canale A\n#define encoderDT  4   // canale B\n#define encoderSW  3   // pulsante\nint encoderCount = 0, actCLKState, prevCLKState;\n\nvoid setup() {\n  pinMode(encoderCLK, INPUT);\n  pinMode(encoderDT, INPUT);\n  pinMode(encoderSW, INPUT_PULLUP);\n  Serial.begin(9600);\n  prevCLKState = digitalRead(encoderCLK);\n}\n\nvoid loop() {\n  actCLKState = digitalRead(encoderCLK);\n  if (!digitalRead(encoderSW) && encoderCount != 0) {\n    encoderCount = 0;               // pulsante premuto\n    Serial.println(encoderCount);\n  }\n  if (actCLKState != prevCLKState) {  // CLK è cambiato\n    encoderCount += (actCLKState == digitalRead(encoderDT) ? 1 : -1);\n    Serial.println(encoderCount);\n    prevCLKState = actCLKState;\n  }\n}") },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Le istruzioni degli interrupt", righe: [
      "un <b>interrupt</b> è un segnale <b>asincrono</b> di una periferica che chiede attenzione: il flusso del <code>loop()</code> si interrompe, parte la funzione scritta da me, poi riprende da dove era. Utile per gestire <b>subito</b> un evento esterno",
      "<code>attachInterrupt(interrupt, funzione, modo)</code>: collega la funzione all'interrupt (sostituisce quella collegata prima)",
      "la funzione <b>non ha parametri</b> e <b>non restituisce</b> niente; dentro: <code>delay()</code> <b>non funziona</b>, <code>millis()</code> <b>non cresce</b>, i dati seriali ricevuti in quel momento possono essere <b>sbagliati</b>, le variabili globali che modifica vanno dichiarate <code>volatile</code>",
      "<b>modo</b>: <code>LOW</code> (livello basso), <code>CHANGE</code> (ogni cambio), <code>RISING</code> (da LOW a HIGH), <code>FALLING</code> (da HIGH a LOW)",
      "<code>detachInterrupt(interrupt)</code>: smette di gestirlo (su Uno 0 o 1)",
      "<code>noInterrupts()</code> e <code>interrupts()</code>: spengo e riaccendo gli interrupt attorno a una <b>sezione critica</b> che non deve cambiare durata",
    ] },
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>Progetto 2, interrupt</b>: CLK (pin 2) sull'interrupt 0 con <code>CHANGE</code> → funzione <code>CLKChanged</code>; SW (pin 3) sull'interrupt 1 con <code>FALLING</code> → funzione <code>SWPressed</code>; DT su un pin qualsiasi (4). Il <code>loop()</code> è <b>vuoto</b>: fa tutto il processore quando arriva l'interrupt." },
    { t: "p", testo: pre("void setup() {\n  pinMode(2, INPUT); pinMode(4, INPUT);\n  pinMode(3, INPUT_PULLUP);\n  attachInterrupt(0, CLKChanged, CHANGE);\n  attachInterrupt(1, SWPressed, FALLING);\n  Serial.begin(9600);\n  prevCLKState = digitalRead(2);\n}\nvoid loop() {}\n\nvoid CLKChanged() {\n  int act = digitalRead(2);\n  if (prevCLKState != act) {   // scarta i rimbalzi\n    encoderCount += (act == digitalRead(4) ? 1 : -1);\n    Serial.println(encoderCount);\n    prevCLKState = act;\n  }\n}\nvoid SWPressed() {\n  if (encoderCount != 0) {     // scarta i rimbalzi\n    encoderCount = 0;\n    Serial.println(encoderCount);\n  }\n}") },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Perché FALLING sul pulsante", righe: [
      "con il pull-up il pulsante premuto porta il pin da HIGH a LOW: <code>FALLING</code> = <b>nel momento in cui premo</b>",
      "se ruoto tenendo premuto, il contatore non si riazzera finché non rilascio e ripremo",
      "con <code>CHANGE</code> la funzione partirebbe sia premendo sia <b>rilasciando</b>: ruotando col pomello premuto il contatore si riazzererebbe al rilascio",
      "gli <code>if</code> nelle due funzioni servono contro il <b>bouncing</b>: un solo scatto o una sola pressione fanno partire l'interrupt più volte, e senza controllo si vedrebbero numeri ripetuti",
    ] },
    { t: "box", tipo: "memo", titolo: "Progetto 3, con le librerie", righe: [
      "librerie <code>ClickEncoder</code> e <code>TimerOne</code> (si installano dal gestore librerie)",
      "<code>Timer1.initialize(1000)</code> e <code>Timer1.attachInterrupt(timerIsr)</code>: ogni <b>1 ms</b> la funzione <code>timerIsr</code> chiama <code>encoder-&gt;service()</code>, che legge l'encoder",
      "nel <code>loop()</code>: <code>encoder-&gt;getValue()</code> dà di quanto è cambiato (si somma al contatore); <code>encoder-&gt;getButton()</code> dà lo stato del pulsante: <code>Pressed</code>, <code>Held</code>, <code>Released</code>, <code>Clicked</code>, <code>DoubleClicked</code>",
      "ogni evento del pulsante azzera il contatore; il <b>doppio clic</b> accende o spegne l'<b>accelerazione</b> (girando veloce il numero cambia a passi più grandi)",
    ] },
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>Esempio con la libreria <code>Encoder.h</code></b> (dispensa Encoder rotativi): DT sul pin 2, CLK sul 3, pulsante sul 4 con <code>INPUT_PULLUP</code>." },
    { t: "p", testo: pre("#include <Encoder.h>\nEncoder encoder(2, 3);          // DT, CLK\nint lastValue = 0, lastButton = LOW;\n\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(4, INPUT_PULLUP);\n}\nvoid loop() {\n  int value = encoder.read() / 4;   // 4 conteggi a scatto\n  int button = !digitalRead(4);     // premuto = HIGH\n  if (value != lastValue) Serial.println(\"Encoder: \" + String(value));\n  lastValue = value;\n  if (button != lastButton && button == HIGH) {\n    encoder.write(0);               // azzera\n    delay(200);\n  }\n  lastButton = button;\n}") },
  ], dx: [
    { t: "p", testo: "<code>encoder.read()</code> conta <b>tutti i fronti</b> di A e B, cioè 4 conteggi per ogni ciclo (la risoluzione × 4 del §{encoder-incrementale}): per questo si divide per 4 e si ottiene uno scatto alla volta. Il pulsante col pull-up dà LOW quando è premuto, quindi si nega con <code>!</code>. <code>delay(200)</code> evita di leggere più volte la stessa pressione." },
    { t: "p", testo: "Materiale: scheda Arduino, encoder, breadboard, cavetti (jumper), cavo USB." },
  ] },
  fonti("dispensa «Encoder di quadratura e Arduino» pp. 1-16; dispensa «Encoder rotativi» pp. 22-24"),

  { t: "sez", id: "arduino-timer", testo: "I timer di Arduino e la frequenza del PWM (dispensa)" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Libreria TimerOne", righe: [
      "configura il timer hardware a <b>16 bit</b> <b>Timer1</b> dell'ATmega168/328",
      "<code>initialize(period)</code>: va chiamata per prima; periodo in <b>microsecondi</b>, di default 1 s (1.000.000), al massimo 8.388.480 µs (circa 8,3 s)",
      "<code>attachInterrupt(function, period)</code>: chiama <code>function</code> a ogni periodo. Occhio: una funzione troppo lunga con un periodo troppo breve non lascia mai tornare nel <code>loop()</code> e il programma si blocca",
    ] },
    { t: "p", testo: pre("#include \"TimerOne.h\"\nint conta = 0;\nvoid setup() {\n  Timer1.initialize(1000000);          // ogni secondo\n  Timer1.attachInterrupt(fInterrupt);\n  Serial.begin(9600);\n}\nvoid fInterrupt() { conta++; Serial.println(conta); }\nvoid loop() {}") },
    { t: "p", testo: "Esempio: stampa 1, 2, 3... una volta al secondo, con il <code>loop()</code> vuoto." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Timer0, Timer1, Timer2", righe: [
      "ogni timer ha <b>due comparatori</b> (<i>Output Compare</i>) OC$x$A e OC$x$B, ognuno con un piedino <b>PWM</b>; i due piedini dello stesso timer vanno sempre alla stessa frequenza",
      "<b>Timer0</b> (pin <b>5 e 6</b>): lo usano <code>delay()</code>, <code>millis()</code> e la libreria <code>Servo</code>, quindi meglio non toccarlo; ha frequenza <b>doppia</b> degli altri",
      "frequenze PWM di default: pin 3, 9, 10, 11 → <b>488 Hz</b>; pin 5 e 6 → <b>976 Hz</b>",
      "vanno bene per la luminosità di un LED, ma sono <b>troppo basse</b> per pilotare un motore o fare un segnale analogico",
    ] },
    { t: "box", tipo: "memo", titolo: "Cambiare la frequenza: il prescaler", righe: [
      "registri <code>TCCRxA</code> (modo del timer: normale, Fast PWM, Phase-Correct...) e <code>TCCRxB</code>, i cui bit 0, 1, 2 (CS$x$0, CS$x$1, CS$x$2) scelgono il <b>prescaler</b>",
      "la funzione <code>setPwmFrequency(pin, divisor)</code> cambia <b>solo il divisore</b> del prescaler (nonostante il nome non imposta la frequenza)",
      "$$f_{PWM}=\\frac{f_{base}}{\\text{divisore}}$$",
      "pin 3, 9, 10, 11: $f_{base}=31250$ Hz → $\\frac{31250}{64}=488$ Hz",
      "pin 5 e 6: $f_{base}=62500$ Hz → $\\frac{62500}{64}=976$ Hz",
      "divisori: 1, 8, 64, 256, 1024; per i pin 3 e 11 (Timer2) anche <b>32</b> e <b>128</b>. Timer0 e Timer1 non li hanno perché due combinazioni dei bit CS servono per un clock <b>esterno</b>, che il Timer2 non ha",
    ] },
    { t: "box", titolo: "Esempio", righe: [
      "motore sul pin 9 con divisore 1: $f=\\frac{31250}{1}=31250$ Hz, sopra l'udibile: il motore non fischia",
      "pin 9 con divisore 8: $\\frac{31250}{8}\\approx3906$ Hz",
    ] },
  ] },
  fonti("dispensa «Encoder di quadratura e Arduino» pp. 17-22"),

  { t: "sez", id: "capacitivi", testo: "I sensori capacitivi" },
  { t: "due", sx: [
    { t: "p", testo: "Nei <b>sensori capacitivi</b> la grandezza da misurare fa cambiare la <b>capacità</b> di un condensatore. La capacità dipende da tre cose: la <b>costante dielettrica</b> $\\varepsilon$, la <b>superficie</b> $S$ delle armature, lo <b>spessore</b> $d$ del dielettrico (la distanza tra le armature)." },
    { t: "box", tipo: "memo", titolo: "Condensatore piano", righe: [
      "$$C=\\varepsilon\\cdot\\frac{S}{d}$$",
      "per condensatori di altre forme la formula è più complicata, ma l'idea è la stessa",
      "il sensore è fatto in modo che la grandezza cambi <b>uno</b> dei tre parametri ($\\varepsilon$, $S$ o $d$), oppure due o tutti e tre insieme",
    ] },
    { t: "box", titolo: "Esempio con numeri di prova", righe: [
      "$\\varepsilon=8{,}85\\cdot10^{-12}$ F/m (aria), $S=1$ cm² $=10^{-4}$ m², $d=1$ mm $=10^{-3}$ m",
      "$C=8{,}85\\cdot10^{-12}\\cdot\\frac{10^{-4}}{10^{-3}}=0{,}885$ pF",
      "se le armature si avvicinano a 0,5 mm la capacità <b>raddoppia</b>: 1,77 pF",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "A costante dielettrica variabile", righe: [
      "la forma (superficie e distanza delle armature) resta uguale, cambia il <b>dielettrico</b>",
      "<b>umidità</b>: il dielettrico è un isolante <b>poroso</b> che assorbe le molecole d'acqua e cambia la sua $\\varepsilon$",
      "<b>gas</b> (fig. 39: due armature con il gas che entra in mezzo): un materiale la cui $\\varepsilon$ cambia in presenza di un certo gas",
      "<b>livello</b> (continua a p. 85, non nelle foto)",
    ] },
    facile(["Un condensatore è un <b>panino</b>: due fette di pane (le armature) e il ripieno (il dielettrico). Cambia la capacità se cambio la grandezza delle fette, quanto è spesso il panino o che cosa c'è dentro. Il sensore di umidità è un panino con la mollica che si inzuppa d'acqua."]),
  ] },
  fonti("libro p. 84, fig. 39, formula 37"),
];
