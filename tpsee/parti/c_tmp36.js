// Sensori di temperatura integrati e TMP36 (dispensa Classroom del 27/10; il libro tratta la temperatura da p. 56,
// pagine non assegnate).
const { facile, pre, fonti } = require("./comune");

module.exports = [
  { t: "sez", id: "tmp36", testo: "Un sensore di temperatura integrato: il TMP36" },
  { t: "due", sx: [
    { t: "p", testo: "Se la temperatura da misurare sta più o meno tra <b>−50 °C e +150 °C</b> conviene un <b>sensore integrato</b>, perché si collega facilmente:" },
    { t: "p", testo: "• l'uscita è una <b>tensione</b> (sensore con uscita in tensione) o una <b>corrente</b> (uscita in corrente) che cambia in modo <b>lineare</b> con la temperatura;<br>• i circuiti di <b>condizionamento</b> sono già nel chip: di solito non serve amplificare, e un sensore con uscita in tensione va <b>direttamente</b> su un ingresso analogico di Arduino." },
    { t: "p", testo: "Sono sensori a <b>semiconduttore</b>: la tensione ai capi di una <b>giunzione P-N</b> e la corrente che la attraversa dipendono molto dalla temperatura. Basta conoscere la funzione (lineare) che lega la tensione d'uscita alla temperatura." },
    { t: "p", testo: "<b>Digitali o analogici</b>: i sensori di temperatura <b>digitali</b> danno un codice binario proporzionale alla temperatura; quelli <b>analogici</b> danno una corrente o una tensione, che va convertita con l'A/D (§{ad}). Il TMP36 è analogico. Esempio d'uso: il processore del PC ha un sensore di temperatura e, se si arriva al massimo consentito, una protezione toglie l'alimentazione per non scaldare ancora la CPU." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "TMP36 (Analog Devices)", righe: [
      "contenitore <b>TO-92</b>, <b>3 piedini</b>: due per l'alimentazione, da <b>2,7 a 5,5 V</b>, uno per l'uscita",
      "misura da <b>−40 °C a +125 °C</b>, funziona fino a <b>+150 °C</b>; uscita da circa <b>0,1 V a 1,75 V</b>",
      "<b>10 mV ogni °C</b>; a <b>0 °C</b> dà <b>500 mV</b>; sotto 0,5 V la temperatura è sotto zero",
      "<b>accuratezza</b> ±1 °C a 25 °C, ±2 °C su tutto il campo, senza tarature",
      "<b>linearità</b> ±0,5 °C: tanto può scostarsi dalla retta",
      "stabile anche con <b>carichi capacitivi</b> grandi (10000 pF nel datasheet)",
      "assorbe meno di <b>50 µA</b> → si <b>scalda pochissimo</b> da solo e non falsa la misura",
    ] },
    facile(["Il TMP36 è un termometro che invece di una colonnina di mercurio ha una tensione: ogni grado in più la tensione sale di 10 mV, come ogni grado la colonnina sale di una tacca. Lo «zero» della scala è spostato a 0,5 V per poter leggere anche le temperature sotto zero (è un <b>offset</b>)."]),
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "La curva caratteristica (una retta)", righe: [
      "$$T=\\frac{V_{out}[\\text{mV}]-500}{10}$$",
      "$$T=100\\,V_{out}-50\\qquad V_{out}=0{,}5+0{,}01\\,T$$",
      "$T$ in °C, $V_{out}$ in mV nella prima, in volt nelle altre",
      "<b>curva caratteristica</b>: la funzione che dà la grandezza fisica ($T$) dalla grandezza elettrica misurata ($V$). Se non è una retta si trova con un <b>foglio di calcolo</b> e una <b>curva di tendenza</b>",
    ] },
    { t: "box", tipo: "passi", titolo: "Ricavare la retta dal datasheet", righe: [
      "punti del datasheet: 25 °C → 0,75 V; 125 °C → 1,75 V; −50 °C → 0 V",
      "retta $y=m\\,x+n$ con $y=T$ e $x=V_{out}$",
      "$m$ = <b>coefficiente angolare</b> (pendenza), $n$ = intercetta",
      "$m=\\frac{125-25}{1{,}75-0{,}75}=\\frac{100}{1}=100$ °C/V",
      "$n$: con $x=0$ ho $T=-50$ → $n=-50$",
      "controllo: $100\\cdot0{,}75-50=25$ ✓",
    ] },
  ], dx: [
    { t: "box", titolo: "Esempi della dispensa", righe: [
      "$V_{out}=1$ V: $\\frac{1000-500}{10}=50$ °C",
      "$V_{out}=550$ mV: $550-500=50$ mV → 5 °C",
      "$V_{out}=0{,}75$ V → $T=25$ °C (il punto del datasheet)",
    ] },
    { t: "box", titolo: "Tutta la catena con Arduino, passo per passo", righe: [
      "1. <code>analogRead</code> dà $N=154$",
      "2. $V=N\\cdot q=154\\cdot\\frac{5}{1024}=0{,}752$ V",
      "3. $T=100\\cdot0{,}752-50=25{,}2$ °C",
      "risoluzione: un quanto (4,88 mV) vale $\\frac{4{,}88}{10}\\approx0{,}49$ °C",
    ] },
    { t: "p", testo: "<b>Perché il condizionamento aiuterebbe</b>: il TMP36 usa solo da 0,1 a 1,75 V dei 5 V che l'A/D sa leggere, cioè un terzo delle tacche. Con un amplificatore di guadagno 2 l'uscita andrebbe da 0,2 a 3,5 V e la risoluzione diventerebbe circa 0,24 °C." },
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>Le due righe della dispensa</b> (usare i <b>decimali</b> nelle divisioni, se no Arduino fa la divisione intera):" },
    { t: "p", testo: pre("float volt = analogRead(PIN) * 5.0/1024.0;\nfloat temperatura = 100 * volt - 50;") },
    { t: "p", testo: "Materiale della prova: Arduino Uno, TMP36, breadboard, cavi. Il programma stampa la temperatura sul monitor seriale ogni mezzo secondo; <code>char(176)</code> è il simbolo °." },
  ], dx: [
    { t: "p", testo: pre("#define TMP36pin 0\n\nfloat getTemp(int sensorPin) {\n  int sensorValue = analogRead(sensorPin);\n  // valore letto -> millivolt\n  float mV = (sensorValue * (5.0 / 1023.0)) * 1000;\n  float temp = (mV - 500) / 10;   // formula del sensore\n  return temp;\n}\n\nvoid setup() { Serial.begin(9600); }\n\nvoid loop() {\n  Serial.print(getTemp(TMP36pin));\n  Serial.print(char(176));   // simbolo °\n  Serial.println(\"C\");\n  delay(500);\n}") },
    { t: "p", testo: "La funzione <code>getTemp</code> riceve il piedino analogico e restituisce la temperatura come <code>float</code>: si può riusare in altri programmi." },
  ] },
  fonti("dispensa «Sensori di temperatura integrati (TMP36)» del 27/10"),
];
