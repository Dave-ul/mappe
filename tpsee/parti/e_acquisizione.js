// Sistema di acquisizione e A/D (appunti 3/10, dispensa schema a blocchi).
const { img, facile, fonti } = require("./comune");

module.exports = [
  { t: "sez", id: "acquisizione", testo: "Il sistema di acquisizione dati" },
  facile(["Il microcontrollore capisce solo i <b>numeri</b>. Il sensore è l'<b>orecchio</b> che sente il mondo; il condizionamento è il <b>volume</b> e il filtro che rendono il suono chiaro e della giusta intensità; il convertitore A/D è chi <b>trascrive</b> il suono in numeri. Dall'altra parte, gli attuatori sono le <b>mani</b> che agiscono sul mondo."]),
  { t: "p", testo: img("acquisizione", 34) },
  { t: "tab", intest: ["blocco", "che cosa fa"], larghezze: ["25%", "75%"], righe: [
    ["sensore (trasduttore)", "trasforma la grandezza fisica (temperatura, luce, posizione...) in una grandezza elettrica, di solito piccola. Molti sensori cambiano la loro <b>resistenza</b> (fotoresistenza, termistore, sensore di forza): il condizionamento la trasforma in tensione"],
    ["condizionamento", "prepara il segnale per il convertitore: lo <b>amplifica</b> (A), lo <b>filtra</b> dai disturbi (F) e aggiunge un <b>offset</b> per portarlo nel campo accettato. Per Arduino il campo è <b>0÷5 V</b>"],
    ["convertitore A/D", "trasforma il segnale analogico in un numero digitale (§{ad}). Arduino Uno ne ha uno a 10 bit con 6 ingressi, A0÷A5: fino a 6 grandezze senza altro; oltre serve un <b>multiplexer</b> esterno (un selettore che manda un segnale alla volta)"],
    ["attuatore", "agisce sul mondo comandato dalle uscite di Arduino: mostra informazioni (LED, display), muove (motori, servo), scalda (riscaldatore resistivo), suona (buzzer), fa luce"],
    ["azionamento di potenza", "un attuatore chiede più corrente di quella che Arduino può dare: in mezzo ci va un amplificatore di potenza, per esempio il <b>L298</b> del §{l298}"],
  ] },
  { t: "p", testo: "Lo schema a blocchi della dispensa: <b>6 sensori</b>, ognuno con il suo <b>circuito di condizionamento</b> che porta il segnale tra 0 e 5 V, entrano nei canali <b>Ch0÷Ch5</b> dell'A/D a <b>10 bit</b> di Arduino; i numeri a 10 bit finiscono in <b>RAM</b>, in una variabile <b>array</b>. Così si acquisiscono, convertono e memorizzano 6 grandezze analogiche <b>senza multiplexer</b> (selettore) esterno; con più di 6 segnali il multiplexer va messo fuori da Arduino. Negli appunti del 3/10 la catena è: sensore $S_A$ → condizionamento (A, F, offset) → A/D. Che cosa sono sensore e trasduttore è nel §{sensori-trasduttori}." },
  fonti("appunti del 3/10; dispense «Schema a blocchi», «Trasduttori» e «Attuatori» del 20/10"),

  { t: "sez", id: "ad", testo: "Il convertitore A/D di Arduino" },
  facile(["Il convertitore A/D è un <b>righello con le tacche</b>: non può dire \"1,7532 V\", dice solo su quale tacca cade la tensione. Con 10 bit le tacche sono $2^{10}=1024$ e ognuna è larga 4,88 mV: è il <b>quanto</b> $q$, la differenza più piccola che si vede."]),
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Quanto e numero", righe: [
      "$$q=\\frac{V_{FS}}{2^{n}}\\qquad N=\\frac{V_i}{q}\\ \\ \\text{(parte intera)}\\qquad V_i\\approx N\\cdot q$$",
      "$V_{FS}$ = fondo scala (5 V), $n$ = bit (10): $q=\\frac{5}{1024}=4{,}88$ mV = 1 LSB",
      "$N$ va da 0 (0 V) a 1023 (quasi 5 V)",
    ] },
  ], dx: [
    { t: "box", titolo: "Esempio della dispensa: $V_i=1{,}75$ V", righe: [
      "1. $N=\\frac{1{,}75}{4{,}88\\cdot10^{-3}}=358{,}4$ → <b>358</b>",
      "2. in binario (10 bit): $0101100110$ &nbsp;(256 + 64 + 32 + 4 + 2 = 358)",
      "3. in esadecimale raggruppo 4 bit <b>da destra</b>: $01\\,|\\,0110\\,|\\,0110$ → <b>166H</b> ($1\\cdot256+6\\cdot16+6=358$)",
      "4. al contrario: $358\\cdot4{,}88$ mV $=1{,}747$ V: si perde meno di un quanto",
    ] },
  ] },
  fonti("dispensa «Schema a blocchi» del 20/10"),
];
