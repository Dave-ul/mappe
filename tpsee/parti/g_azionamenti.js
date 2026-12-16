// Ponte H L298 e passo-passo con L297/L298 (appunti 28/9 e 5/11, dispense Classroom).
const { img, facile, pre, fonti } = require("./comune");

module.exports = [
  { t: "sez", id: "l298", testo: "Il ponte H L298: verso e velocità del motore in c.c." },
  facile(["Arduino è il <b>cervello</b>: sa cosa fare ma ha pochissima forza, da un suo piedino escono al massimo poche decine di milliampere. Il <b>L298</b> sono i <b>muscoli</b>: prende la corrente da un alimentatore a parte e la manda al motore come gli dice Arduino."]),
  { t: "due", sx: [
    { t: "p", testo: img("ponte_h", 42) },
    facile(["Il <b>ponte H</b> sono quattro interruttori intorno al motore, disegnati a forma di H. Chiudendo S1 e S4 la corrente passa nel motore da sinistra a destra; chiudendo S3 e S2 passa da destra a sinistra, e il motore gira al contrario. Gli ingressi IN1 e IN2 decidono quali interruttori chiudere."]),
  ], dx: [
    { t: "p", testo: "<b>Un ponte del L298</b> (ponte A) si comanda con tre ingressi: ENA abilita il ponte, IN1 e IN2 decidono il verso della corrente nel carico, collegato tra OUT1 (pin 2) e OUT2 (pin 3)." },
    { t: "tab", intest: ["ENA", "IN1", "IN2", "motore"], righe: [
      ["0", "X", "X", "spento, gira libero"],
      ["1", "0", "0", "fermo, frenato"],
      ["1", "0", "1", "gira in un verso"],
      ["1", "1", "0", "gira nell'altro verso"],
      ["1", "1", "1", "fermo, frenato"],
    ] },
    { t: "p", testo: "X = non importa. Con IN1 = IN2 i due capi del motore sono allo stesso potenziale e il motore si ferma subito (righe completate dal datasheet: negli appunti del 28/9 sono vuote)." },
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>La prova del 28/9</b>: tra OUT1 e OUT2 ci sono due LED <b>in antiparallelo</b> (uno al contrario dell'altro). La corrente in un verso accende un LED, nell'altro verso accende l'altro: così si vede il verso senza il motore." },
  ], dx: [
    { t: "box", tipo: "occhio", titolo: "Da ricordare", righe: [
      "ENA = 0 spegne il ponte qualunque siano IN1 e IN2.",
      "Per invertire il verso basta scambiare IN1 e IN2.",
    ] },
  ] },
  { t: "p", testo: "<b>La schedina L298N</b> (dispensa del 18/9) ha <b>due ponti H</b>: comanda due motori in c.c. (ponte A con ENA, IN1, IN2; ponte B con ENB, IN3, IN4) oppure un passo-passo bipolare. Vuole <b>due alimentazioni</b>: 5 V per la logica e da 5 a 35 V per il motore, fino a <b>2 A per canale</b>. Le masse di Arduino e dell'alimentatore del motore vanno collegate insieme. Dentro i quattro interruttori del ponte sono <b>BJT</b> che lavorano solo ON/OFF." },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "La velocità: PWM su ENA", righe: [
      "ENA non riceve un livello fisso ma un'<b>onda quadra</b> (PWM): il ponte si accende e si spegne migliaia di volte al secondo",
      "$$D=\\frac{T_{ON}}{T}\\qquad V_{media}=D\\cdot V_{al}$$",
      "con Arduino: <code>analogWrite(pin, x)</code>, $x$ da 0 a 255, quindi $D=\\frac{x}{255}$",
      "il motore sente la tensione <b>media</b>: è il $V_g$ del motore, quindi a vuoto $\\omega\\approx\\frac{D\\,V_{al}}{k_e}$",
    ] },
  ], dx: [
    facile(["Il PWM è come accendere e spegnere la luce velocissimo: se resta accesa metà del tempo, l'occhio vede metà luce. Il motore, che è \"pesante\" (ha inerzia e induttanza), non fa in tempo a seguire gli scatti e sente solo la media."]),
    { t: "box", titolo: "Esempio della dispensa: potenziometro → velocità", righe: [
      "1. <code>analogRead</code> legge il potenziometro: un numero da 0 a 1023 (A/D a 10 bit, §{ad})",
      "2. <code>map(v, 0, 1023, 0, 255)</code> lo riporta da 0 a 255",
      "3. potenziometro a metà: $v=512$ → $x=127$ → $D=\\frac{127}{255}\\approx0{,}5$",
      "4. con 12 V: $V_{media}\\approx0{,}5\\cdot12=6$ V; un interruttore su un ingresso digitale decide IN1/IN2, cioè il verso",
    ] },
  ] },
  { t: "p", testo: "Come nel §{motore-esempio}: <b>per regolare la velocità si regola $V_g$</b>, e il PWM è il modo di farlo senza sprecare energia (i transistor sono o tutti accesi o tutti spenti, come l'SCR del §{scr-rete}). Dal datasheet: il L298 \"si mangia\" circa 2 V (circa 1,8 V a 1 A) tra i due transistor accesi, quindi al motore arriva un po' meno dell'alimentazione." },

  { t: "p", testo: "<b>La schedina L298N, pin per pin</b> (dispensa «Motore in cc con Arduino e ponte H»). L'integrato rifà il <b>ponte H</b> del libro, ma al posto dei diodi controllati ci sono <b>BJT</b> che lavorano solo <b>ON-OFF</b>, comandati dalle uscite digitali di Arduino; la <b>schedina breakout</b> ha già tutti i componenti di polarizzazione consigliati dal costruttore." },
  { t: "tab", intest: ["n°", "pin", "a cosa serve"], larghezze: ["6%", "18%", "76%"], righe: [
    ["1", "ENA", "abilita il motore A; ha un <b>ponticello</b> da lasciare se uso un passo-passo; per regolare la velocità di un motore in c.c. si collega a un'uscita <b>PWM</b>"],
    ["2, 3", "IN1, IN2", "comandi del motore 1, «+» e «−» (o fase A+ e A− del passo-passo)"],
    ["4, 5", "IN3, IN4", "comandi del motore 2, «+» e «−» (o fase B+ e B−)"],
    ["6", "ENB", "come ENA, per il motore B"],
    ["7", "+V motore", "alimentazione del motore, <b>massimo 35 V</b>; sopra 12 V togliere il ponticello del pin 10"],
    ["8", "GND", "massa"],
    ["9", "uscita 5 V", "c'è se il ponticello dei 12 V è al suo posto: comoda per alimentare Arduino"],
    ["10", "jumper 12 V", "da togliere se l'alimentazione supera i 12 V (alimenta il regolatore 5 V della scheda)"],
    ["11, 12", "OUT motore 1", "«+» e «−» del motore 1 (o A+ e A−)"],
    ["13, 14", "OUT motore 2", "«+» e «−» del motore 2 (o B+ e B−)"],
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>Sketch 1</b> (dispensa «L298N scheda H-bridge»): potenziometro su <b>A0</b>, IN1 e IN2 dai pin <b>12</b> (mA) e <b>13</b> (mB), PWM su ENA dal pin <b>11</b>." },
    { t: "tab", intest: ["mA (IN1)", "mB (IN2)", "motore"], righe: [
      ["LOW", "LOW", "fermo"], ["LOW", "HIGH", "rotazione <b>oraria</b>"], ["HIGH", "LOW", "rotazione <b>antioraria</b>"], ["HIGH", "HIGH", "fermo"],
    ] },
    { t: "p", testo: pre("static int pinPotenziometro = A0;\nstatic int mA = 12, mB = 13;     // IN1, IN2\nstatic int pinMotore = 11;        // PWM su ENA\nint potenziometro, velocita;\n\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(mA, OUTPUT); pinMode(mB, OUTPUT);\n  pinMode(pinMotore, OUTPUT);\n  digitalWrite(mA, LOW);           // verso orario\n  digitalWrite(mB, HIGH);\n}\nvoid loop() {\n  potenziometro = analogRead(pinPotenziometro);   // 0-1023\n  velocita = map(potenziometro, 0, 1023, 0, 255); // 0-255\n  Serial.print(velocita);\n  analogWrite(pinMotore, velocita);\n}") },
  ], dx: [
    { t: "p", testo: "<b>Sketch 2</b> (dispensa «Motore in cc con Arduino e ponte H»). Materiale: Arduino Uno, scheda L298, motore in c.c. da 6÷12 V, alimentatore da laboratorio o pacco batterie per il motore, potenziometro lineare da 10 kΩ, resistenza da 10 kΩ, interruttore, breadboard, cavi. Potenziometro su <b>A5</b>, PWM dal pin <b>D5</b> a ENA, interruttore con resistenza di <b>pull-up</b> da 10 kΩ su <b>D2</b> (sceglie il verso), IN1 e IN2 da <b>D4</b> e <b>D7</b>." },
    { t: "p", testo: pre("#define SPEED A5\n#define EN 5\n#define IN1 4\n#define IN2 7\n#define VERSO 2\n\nvoid Motore(int pin1, int pin2, int Speed, bool verso) {\n  int v = analogRead(Speed);\n  int velocita = map(v, 0, 1023, 0, 255);\n  Serial.println(velocita);\n  digitalWrite(IN1, verso);    // un verso o l'altro\n  digitalWrite(IN2, !verso);\n  analogWrite(EN, velocita);   // PWM su ENA\n}\nvoid setup() {\n  pinMode(EN, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);\n}\nvoid loop() {\n  bool Verso = digitalRead(VERSO);\n  Motore(IN1, IN2, SPEED, Verso);\n  delay(10);                   // controllo ogni 10 ms\n}") },
    { t: "p", testo: "Il <b>sottoprogramma</b> <code>Motore(pin1, pin2, Speed, verso)</code>: 1) legge la velocità dal potenziometro; 2) con <code>map</code> la porta da 0÷1023 a 0÷255; 3) mette IN1 e IN2 secondo <code>verso</code>; 4) manda il PWM a ENA. Il <code>loop()</code> legge l'interruttore con <code>digitalRead</code> e chiama <code>Motore</code> ogni <b>10 ms</b> (il <code>delay</code> finale, da cambiare secondo la prontezza che voglio). Due piccoli errori della dispensa sono nel §{correzioni}." },
  ] },
  fonti("appunti del 28/9; dispense «L298N scheda H-bridge» e «Motore in cc con Arduino e ponte H» del 18/9; datasheet L298"),

  { t: "sez", id: "passo", testo: "Motore passo-passo con L297 e L298" },
  facile([
    "Il motore passo-passo gira <b>a scatti</b>, come la lancetta dei secondi di un orologio: a ogni impulso fa un passo di un angolo fisso. Contando gli impulsi so esattamente di quanto ha girato.",
    "Il <b>L297</b> è il direttore d'orchestra: decide chi suona e quando (l'ordine delle fasi). Il <b>L298</b> sono i muscoli: dà al motore la corrente che il direttore da solo non avrebbe.",
  ]),
  { t: "due", sx: [
    { t: "p", testo: "<b>Come gira</b> (dispensa del 18/9): il motore bipolare ha due avvolgimenti, A (capi A1, A2) e B (capi B1, B2), quindi <b>4 fili</b> e servono <b>due ponti H</b>, cioè proprio un L298. Il rotore è un magnete e si gira verso la bobina alimentata: alimentando le bobine una dopo l'altra lo \"tiro\" in giro." },
    { t: "tab", intest: ["fase", "bobina alimentata", "rotore verso"], righe: [
      ["1", "A1", "nord"], ["2", "B1", "est"], ["3", "A2", "sud"], ["4", "B2", "ovest"],
    ] },
    { t: "p", testo: "Sequenza A1 → B1 → A2 → B2: <b>orario</b>. Al contrario (B2 → A2 → B1 → A1): <b>antiorario</b>. Le bobine vanno alimentate in ordine, se no il rotore non sa da che parte andare." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Passo e velocità", righe: [
      "$$\\alpha_{passo}=\\frac{360°}{N_{passi}}\\qquad n=\\frac{60\\,f}{N_{passi}}$$",
      "$N_{passi}$ = passi per giro (tipico 200, cioè 1,8°); $f$ = passi al secondo [giri/min]",
      "per cambiare velocità cambio la frequenza dei passi (il CLOCK del L297, o il <code>delay</code> tra le fasi)",
    ] },
    { t: "box", titolo: "Esempio della dispensa: motore da stampante, 48 passi/giro", righe: [
      "1. $\\alpha=\\frac{360°}{48}=7{,}5°$ a passo",
      "2. <code>delay(10)</code> tra una fase e l'altra: $f=\\frac{1}{10\\text{ ms}}=100$ passi/s",
      "3. $n=\\frac{60\\cdot100}{48}=125$ giri/min",
    ] },
  ] },
  { t: "tab", intest: ["pregi", "difetti"], righe: [
    ["sa <b>dove si trova</b> senza encoder: conto i passi (niente retroazione)", "serve un circuito di pilotaggio"],
    ["coppia alta anche a pochi giri, partenze e frenate rapide", "rendimento basso, velocità limitata, costa di più"],
    ["da fermo <b>tiene il carico</b> in posizione", "se il carico è troppo grande <b>perde passi</b> e il conteggio sbaglia"],
  ] },
  { t: "tab", intest: ["integrato", "che cosa fa"], larghezze: ["18%", "82%"], righe: [
    ["L297", "<b>controllore</b>: genera la sequenza delle fasi. Ingressi principali: CLOCK (a ogni impulso fa un passo, quindi la frequenza decide la velocità), CW/CCW (verso orario o antiorario), HALF/FULL (mezzo passo o passo intero). Controlla anche la <b>corrente</b> nelle bobine (chopper)"],
    ["L298", "<b>driver di potenza</b>: due ponti H, uno per bobina, che danno al motore la corrente che il L297 da solo non può dare"],
  ] },
  { t: "p", testo: "La catena è: <b>L297 → L298 → motore</b>. Il L297 decide <i>cosa</i> fare, il L298 fornisce la potenza. Senza L297 la sequenza la fa Arduino (dispensa: quattro uscite messe a 1 una alla volta, con un <code>delay</code> in mezzo, o la libreria <code>Stepper</code>)." },
  { t: "box", tipo: "occhio", titolo: "Tre cose pratiche dalla dispensa", righe: [
    "<b>Trovare le fasi</b>: col multimetro su ohm, i due fili con resistenza bassa tra loro sono la stessa bobina; gli altri due sono l'altra.",
    "<b>Diodi</b> sulle uscite: quando una bobina si spegne la sua induttanza dà un picco di tensione (la \"ruota pesante\" del §{motore-circuito} che non vuole fermarsi); i diodi lo scaricano e proteggono il L298.",
    "<b>Driver di tensione o di corrente</b>: le bobine dei passo-passo hanno resistenza bassa e andrebbero comandate in corrente. Il L298 da solo è un driver di tensione: va bene sopra circa 30÷60 Ω, ma il motore va più piano. Il L297 aggiunge il controllo di corrente.",
  ] },
  { t: "due", sx: [
    { t: "p", testo: "<b>Dalla dispensa «Motori passo-passo bipolari con L298N»</b>. Il passo-passo sta negli oggetti con movimenti molto <b>precisi</b>: <b>stampanti</b>, <b>plotter</b>, <b>scanner</b>. È un <b>trasduttore elettromeccanico</b> che trasforma <b>impulsi elettrici</b> in un movimento: a ogni impulso il rotore fa uno spostamento, lo <b>step</b> (passo). A differenza del motore in c.c. tiene la velocità <b>costante</b> anche col carico <b>senza controreazione</b> (niente dinamo tachimetrica né encoder)." },
    { t: "tab", intest: ["fase", "A1", "A2", "B1", "B2"], righe: [
      ["1", "+", "−", "−", "−"], ["2", "−", "−", "+", "−"], ["3", "−", "+", "−", "−"], ["4", "−", "−", "−", "+"],
    ] },
    { t: "p", testo: "Tabella delle fasi di alimentazione della dispensa (+ = bobina alimentata). Numero di passi per giro: una caratteristica costruttiva, di solito <b>200</b> step/giro, ma anche 20, 24, 48 e 400; si può dire anche in gradi: un motore da <b>7,5°</b> ha $\\frac{360°}{7{,}5°}=48$ step/giro." },
    { t: "p", testo: "La <b>sequenza</b> di solito la genera un integrato a <b>logica programmabile</b>, l'<b>energia</b> la dà un <b>ponte H</b>; con 4 fili servono <b>due</b> ponti H (A1-A2 e B1-B2). Nella prova: <b>Arduino Leonardo</b>, doppio ponte H <b>L298N</b> di ST Microelectronics, motore da <b>48 passi/giro a 12 V</b> preso da una vecchia stampante." },
    { t: "p", testo: "<b>Con la libreria <code>Stepper</code></b> (esempio <code>stepper_oneRevolution</code> dell'IDE): una fase del motore su OUT1-OUT2 della scheda, l'altra su OUT3-OUT4." },
    { t: "p", testo: pre("#include <Stepper.h>\n// passi per giro del motore:\nconst int stepsPerRevolution = 200;\nStepper myStepper(stepsPerRevolution,\n                  9, 10, 11, 12);\nvoid setup() {\n  myStepper.setSpeed(60); // 60 giri/min\n  Serial.begin(9600);\n}\nvoid loop() {\n  Serial.println(\"clockwise\");\n  myStepper.step(stepsPerRevolution);  // giro\n  delay(500);\n  Serial.println(\"counterclockwise\");\n  myStepper.step(-stepsPerRevolution); // indietro\n  delay(500);\n}") },
  ], dx: [
    { t: "tab", intest: ["motore", "L298N (pin)", "Leonardo"], righe: [
      ["", "1, 8, 15", "GND"], ["", "6, 9, 11", "+5 V"],
      ["", "5 (IN1)", "pin 5"], ["", "7 (IN2)", "pin 4"], ["", "10 (IN3)", "pin 3"], ["", "12 (IN4)", "pin 2"],
      ["A1", "14", ""], ["A2", "13", ""], ["B1", "3", ""], ["B2", "2", ""],
      ["alimentazione", "4", "12 V"],
    ] },
    { t: "p", testo: "I <b>diodi in controfase</b> sulle uscite proteggono il L298N dalle <b>sovratensioni</b> delle bobine." },
    { t: "p", testo: pre("void setup() {\n  for (int p = 2; p <= 5; p++) {   // pin 2-5 uscite, tutte basse\n    pinMode(p, OUTPUT); digitalWrite(p, LOW);\n  }\n}\nvoid fase(int a, int b, int c, int d) {\n  digitalWrite(2, a); digitalWrite(3, b);\n  digitalWrite(4, c); digitalWrite(5, d);\n  delay(10);\n}\nvoid loop() {          // orario: fase 1, 2, 3, 4\n  fase(HIGH, LOW, LOW, LOW);    // fase 1: pin 2\n  fase(LOW, LOW, HIGH, LOW);    // fase 2: pin 4\n  fase(LOW, HIGH, LOW, LOW);    // fase 3: pin 3\n  fase(LOW, LOW, LOW, HIGH);    // fase 4: pin 5\n}") },
    { t: "p", testo: "Lo sketch della dispensa scrive le quattro fasi per esteso; qui è accorciato con una funzione, ma fa la stessa cosa. Antiorario: le fasi dalla 4 alla 1. Cambiando il <code>delay</code> cambia la velocità. Con <b>due</b> L298N si comandano due motori insieme." },
  ] },
  { t: "due", sx: [
    { t: "box", titolo: "Esempio: che velocità dà la libreria", righe: [
      "200 passi/giro a 60 giri/min: $f=\\frac{n\\cdot N}{60}=\\frac{60\\cdot200}{60}=200$ passi/s",
      "un passo ogni $\\frac{1}{200}$ s $=5$ ms; un giro in 1 s",
    ] },
  ], dx: [
    { t: "p", testo: "<b>Appunti del 5/11</b>: c'è solo il titolo del circuito di controllo del passo-passo con L298 e L297; il resto di questa sezione viene dalle dispense e dal datasheet." },
  ] },
  fonti("appunti del 5/11; dispense «L298N scheda H-bridge» e «Motori passo-passo bipolari con L298N» del 18/9; datasheet L297 e L298"),
];
