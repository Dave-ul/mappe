// Spiegazione del laboratorio di Sistemi Automatici con Arduino, per la verifica scritta del 15/12/2026:
// display a 7 segmenti con pulsante e LED, sensore HC-SR04 con buzzer, fotoresistore con buzzer, estensimetro (argomenti dal registro).
// Fonti: dispensa Classroom "EsercitazioniArduino 3 HC-SR04.pdf" (corso 5Be Sistemi Automatici, 7 pagine) per l'HC-SR04;
// per buzzer, fotoresistore e display a 7 segmenti nessuna fonte della classe sul PC: metodo standard di Arduino.
// Sketch in sketch/ (compilati da verifica.py), figure da disegna.py.
const fs = require("fs");
const path = require("path");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const codice = (nome) => `<pre style="font-size:7.9pt;line-height:1.22;background:#f6f6f6;border:1px solid #ddd;border-radius:2mm;padding:2mm;white-space:pre-wrap;margin:1mm 0">${esc(fs.readFileSync(path.join(__dirname, "sketch", nome, nome + ".ino"), "utf8").trimEnd().split("\n").map((r, i) => String(i + 1).padStart(2, " ") + "  " + r).join("\n"))}</pre>`;
const svg = (nome, alto) => `<img src="img/${nome}.svg" style="height:${alto}mm;max-width:100%;object-fit:contain;display:block;margin:1.5mm auto">`;
const facile = (righe, titolo = "Detto semplice") => ({ t: "box", tipo: "facile", titolo, righe });
const memo = (titolo, righe) => ({ t: "box", tipo: "memo", titolo, righe });
const occhio = (titolo, righe) => ({ t: "box", tipo: "occhio", titolo, righe });
const passi = (titolo, righe) => ({ t: "box", tipo: "passi", titolo, righe });
const p = (testo) => ({ t: "p", testo });
const fonti = (testo) => ({ t: "p", testo: `<i>Fonti: ${testo}</i>` });

module.exports = {
  titolo: "Laboratorio di Sistemi: Arduino",
  blocchi: [
    { t: "titolo", testo: "Laboratorio di Sistemi con Arduino: display a 7 segmenti, HC-SR04, fotoresistore, buzzer ed estensimetro",
      sotto: "Sistemi Automatici · verifica scritta di laboratorio del 15/12 · dispensa Classroom «EsercitazioniArduino 3 HC-SR04» + metodo standard di Arduino · bordo spesso = da sapere a memoria" },

    occhio("Da dove viene questa spiegazione", [
      "Dal registro, le esperienze in verifica sono: <b>display a 7 segmenti con pulsante e LED</b>, <b>sensore HC-SR04 con buzzer</b>, <b>fotoresistore con buzzer</b>.",
      "Per l'<b>HC-SR04</b> la fonte è la dispensa del prof su Classroom (corso «5Be 2026-27 Sistemi Automatici», 7 pagine): sezione 5, completa.",
      "Per <b>display, pulsante, buzzer e fotoresistore</b> il quaderno e gli sketch fatti in classe non sono sul PC: le sezioni 2-4 e 6-7 usano il metodo standard di Arduino. <b>Confronta pin e sketch con quelli del prof</b> (foto del quaderno o file .ino) prima della verifica.",
      "Tutti gli sketch qui sotto sono stati <b>compilati</b> per Arduino Uno senza errori.",
    ]),

    { t: "sez", testo: "1 · Le basi di uno sketch Arduino" },
    { t: "due", sx: [
      p("Uno sketch ha sempre due funzioni: <b>setup()</b>, eseguita una volta all'accensione (si dichiarano i pin e si avvia la seriale), e <b>loop()</b>, ripetuta all'infinito (si leggono i sensori e si comandano le uscite)."),
      memo("Istruzioni che servono", [
        "<b>pinMode(pin, OUTPUT / INPUT / INPUT_PULLUP)</b>: direzione del pin",
        "<b>digitalWrite(pin, HIGH / LOW)</b>: uscita a 5 V o 0 V",
        "<b>digitalRead(pin)</b>: legge HIGH o LOW",
        "<b>analogRead(A0)</b>: ADC a 10 bit, da 0 (0 V) a 1023 (5 V)",
        "<b>delay(ms)</b>, <b>delayMicroseconds(us)</b>: attese",
        "<b>pulseIn(pin, HIGH)</b>: durata in µs di un impulso alto",
        "<b>tone(pin, f)</b>, <b>tone(pin, f, durata)</b>, <b>noTone(pin)</b>: onda quadra per il buzzer",
        "<b>map(x, a, b, c, d)</b>: riporta x dall'intervallo a-b a c-d",
        "<b>Serial.begin(9600)</b>, <b>Serial.println(x)</b>: monitor seriale",
      ]),
    ], dx: [
      memo("ADC", [
        "$$\\text{valore}=\\frac{V_{in}}{5\\text{ V}}\\cdot1023$$",
        "$$\\text{passo}=\\frac{5\\text{ V}}{1024}\\approx4{,}9\\text{ mV}$$",
      ]),
      p("<b>#define NOME valore</b> dà un nome a un numero (pin, soglie, tempi): se cambi un collegamento, cambi una riga sola. Nelle dispense del prof i pin si chiamano così (TRIGGER, ECHO…)."),
      p("<b>Uscite</b>: un pin dà al massimo circa 20 mA (40 mA assoluti). Basta per un LED con la sua resistenza o un buzzer piccolo; per motori o carichi grandi serve un driver."),
      facile(["setup() è «prepara il banco di lavoro», loop() è «fai il lavoro, e poi ricomincia». Tutto quello che deve succedere di continuo va nel loop."]),
    ] },

    { t: "sez", testo: "2 · LED e resistenza di limitazione" },
    { t: "due", sx: [
      p("Un LED va sempre in serie a una <b>resistenza</b> che limita la corrente; senza, il LED o il pin si rovinano. Anodo (gamba lunga) verso il pin, catodo (gamba corta, lato piatto) verso massa."),
      memo("Dimensionamento", [
        "$$R=\\frac{V_{pin}-V_F}{I_{LED}}$$",
        "esempio: LED rosso $V_F\\approx2$ V, $I=15$ mA: $R=\\dfrac{5-2}{0{,}015}=200$ Ω → valore commerciale <b>220 Ω</b> (corrente 13,6 mA)",
        "si usa da 220 a 390 Ω (come nella dispensa)",
      ]),
    ], dx: [
      p("Comando: <b>pinMode(LED, OUTPUT)</b> in setup, poi <b>digitalWrite(LED, HIGH)</b> per accendere e <b>LOW</b> per spegnere."),
      facile(["La resistenza è un rubinetto: lascia passare solo l'acqua (corrente) che il LED sopporta."]),
    ] },

    { t: "sez", testo: "3 · Il pulsante: pull-down, INPUT_PULLUP e rimbalzi" },
    { t: "due", sx: [
      p("Un ingresso digitale lasciato <b>scollegato</b> («flottante») legge valori a caso. Per questo il pulsante si collega sempre con una resistenza che fissa il livello quando non è premuto:"),
      p(svg("pulsante", 48)),
      p("• <b>pull-down esterno</b> (10 kΩ verso massa): rilasciato = LOW, premuto = HIGH;<br>• <b>INPUT_PULLUP</b>: Arduino attiva una resistenza interna (20-50 kΩ) verso 5 V e il pulsante va a massa. Logica <b>invertita</b>: premuto = LOW. Non serve la resistenza esterna."),
    ], dx: [
      memo("Rimbalzi (bounce) e fronte", [
        "i contatti di un pulsante <b>rimbalzano</b> per qualche ms: una pressione sembra tante",
        "<b>antirimbalzo</b> (debounce): dopo il primo cambio si aspetta circa 50 ms e si rilegge",
        "per contare le pressioni si guarda il <b>fronte</b>: lo stato è cambiato rispetto al giro precedente (prima HIGH, ora LOW)",
      ]),
      facile(["Se guardassi solo «è premuto?», tenendo il dito giù il numero salirebbe a raffica. Guardando il fronte conti solo il momento in cui premi."]),
    ] },

    { t: "sez", testo: "4 · Display a 7 segmenti con pulsante e LED" },
    { t: "due", sx: [
      p("Il display è fatto di <b>7 LED a barretta</b> chiamati <b>a, b, c, d, e, f, g</b> (da a in alto, in senso orario, g al centro) più il punto <b>dp</b>. Accendendo i segmenti giusti si scrivono le cifre da 0 a 9."),
      p(svg("display", 44)),
      memo("Due tipi", [
        "<b>catodo comune</b>: catodi insieme a GND, segmento acceso con <b>HIGH</b>",
        "<b>anodo comune</b>: anodi insieme a 5 V, segmento acceso con <b>LOW</b> (si inverte: !bitRead)",
        "ogni segmento ha la <b>sua</b> resistenza da 220 Ω (non una sola sul comune: la luminosità cambierebbe con il numero di segmenti accesi)",
      ]),
    ], dx: [
      p("Le cifre si scrivono con un <b>codice a 7 bit</b> (bit 0 = a … bit 6 = g, 1 = acceso), salvato in un array: per mostrare una cifra si scrive ogni bit sul pin del suo segmento."),
      p(svg("cifre", 20)),
      { t: "tab", intest: ["cifra", "segmenti accesi", "codice"], larghezze: ["18%", "42%", "40%"], righe: [
        ["0", "a b c d e f", "0b0111111"],
        ["1", "b c", "0b0000110"],
        ["2", "a b d e g", "0b1011011"],
        ["3", "a b c d g", "0b1001111"],
        ["4", "b c f g", "0b1100110"],
        ["5", "a c d f g", "0b1101101"],
        ["6", "a c d e f g", "0b1111101"],
        ["7", "a b c", "0b0000111"],
        ["8", "tutti", "0b1111111"],
        ["9", "a b c d f g", "0b1101111"],
      ] },
      passi("Collegamenti dello sketch", [
        "segmenti a…g → pin 2…8, ognuno con 220 Ω; comune → GND",
        "pulsante tra pin 9 e GND (INPUT_PULLUP)",
        "LED con 220 Ω sul pin 10",
      ]),
    ] },
    { t: "due", sx: [
      p("<b>Che cosa fa</b>: a ogni pressione del pulsante il numero sul display sale di 1 (dopo il 9 torna a 0, con il resto della divisione per 10) e il LED fa un lampo di conferma."),
      p(codice("display7_pulsante_led")),
    ], dx: [
      passi("Come funziona, riga per riga", [
        "<b>PIN_SEGMENTI</b>: a quale pin è collegato ogni segmento",
        "<b>CIFRE</b>: il codice di ogni cifra",
        "<b>mostra(cifra)</b>: per ogni segmento s legge il bit s del codice (<b>bitRead</b>) e lo scrive sul pin",
        "<b>setup</b>: 7 uscite per i segmenti, pulsante con pull-up interno, LED in uscita; mostra lo 0",
        "<b>loop</b>: se adesso il pulsante è LOW e al giro prima era HIGH, è appena stato premuto",
        "aspetta 50 ms (antirimbalzo) e controlla che sia ancora premuto",
        "aumenta il numero, lo mostra, accende il LED per 100 ms",
        "salva lo stato per il giro dopo",
      ]),
      occhio("Varianti possibili in verifica", [
        "anodo comune: <b>!bitRead(...)</b> in mostra()",
        "pulsante con pull-down esterno: <b>INPUT</b> e premuto = HIGH (si scambiano HIGH e LOW nel test)",
        "conto alla rovescia: <b>numero = (numero + 9) % 10</b>",
        "LED acceso quando si arriva a 9, o se il numero è pari: un <b>if</b> dopo mostra()",
      ]),
    ] },

    { t: "sez", testo: "5 · Il sensore a ultrasuoni HC-SR04 (dispensa di Classroom)" },
    p(svg("tempi", 46)),
    { t: "due", sx: [
      p("<b>Materiale</b> (dispensa): sensore HC-SR04, Arduino Uno, breadboard, cavi. Per il display LCD: un potenziometro o trimmer da 10 kΩ lineare (contrasto), una resistenza da 220 Ω (da 220 a 390 Ω, retroilluminazione), il display. Per la temperatura: resistenza da 4,7-10 kΩ e sensore DHT11 o DHT22."),
      p("<b>Premessa.</b> L'HC-SR04 misura distanze <b>da 2 cm a 4 m</b>. Come tutti i sensori a ultrasuoni non dà direttamente la distanza: misura il <b>tempo di volo</b>, cioè il tempo che un segnale sonoro impiega per arrivare all'oggetto più vicino e tornare. Gli ultrasuoni sono a circa <b>40 kHz</b>, il tempo si misura in <b>microsecondi</b>; si alimenta a <b>5 V</b>, quindi direttamente da Arduino."),
      p("Sulla schedina ci sono un <b>emettitore</b> e un <b>ricevitore</b> pilotati da un microcontrollore dedicato, con tutti i componenti e i connettori."),
      memo("Funzionamento", [
        "si porta a 1 il pin <b>Trigger</b> per almeno <b>10 µs</b>: il sensore invia <b>8 impulsi</b> a 40 kHz",
        "quando li riceve indietro, il pin <b>Echo</b> resta a 1 per un tempo pari al tempo di volo (andata e ritorno)",
        "se non torna niente, dopo <b>38 ms</b> l'eco si chiude: nessun ostacolo",
        "tra due misure si aspettano <b>50-60 ms</b>, per non avere interferenze",
      ]),
    ], dx: [
      memo("Distanza", [
        "$$d=\\frac{v\\cdot t}{2}$$",
        "$v=343$ m/s a 20 °C $=0{,}0343$ cm/µs",
        "si divide per 2 perché il suono fa andata e ritorno",
        "con 340 m/s: $d\\,[\\text{cm}]=0{,}017\\cdot t\\,[\\mu\\text{s}]$",
      ]),
      { t: "tab", intest: ["caratteristica", "valore"], righe: [
        ["tensione di alimentazione", "5 V"], ["frequenza ultrasuoni", "40 kHz"],
        ["distanza massima", "400 cm"], ["distanza minima", "2 cm"], ["risoluzione", "1 cm"],
        ["angolo di misura", "< 30°"], ["dimensioni", "43×20×15 mm"],
      ] },
      { t: "tab", intest: ["pin HC-SR04", "pin Arduino Uno"], righe: [["Vcc", "5V"], ["GND", "GND"], ["Trig", "D8"], ["Echo", "D9"]] },
    ] },
    { t: "due", sx: [
      p("<b>Proviamo il sensore.</b> Esiste una libreria apposta, ma la dispensa usa una funzione semplice, <b>Misura()</b>, che restituisce la distanza; il loop la stampa sul monitor seriale ogni mezzo secondo:"),
      p(codice("hcsr04_seriale")),
    ], dx: [
      passi("Spiegazione della dispensa", [
        "<b>righe 5-8</b>: impulso di 10 µs sul pin 8 (Trigger). <b>delayMicroseconds</b> è come delay, ma l'attesa è in µs",
        "<b>riga 9</b>: <b>pulseIn(echo, HIGH)</b> restituisce in µs la durata dell'impulso di ritorno sul pin 9: HIGH vuol dire un impulso che passa da 0 a 1 e poi torna a 0 (per un impulso negato si scrive LOW)",
        "<b>riga 10</b>: 0,017 è la velocità del suono arrotondata a 340 m/s, convertita in cm/µs (0,034) e divisa per 2 per l'andata e ritorno",
        "<b>loop</b>: chiama Misura() e stampa il risultato",
      ]),
      occhio("Senza ostacolo", ["La dispensa dice che senza ostacolo la funzione restituisce 0. Ma il sensore chiude comunque l'eco dopo 38 ms, quindi pulseIn misura circa 38000 µs, cioè circa 646 cm. pulseIn restituisce 0 solo se l'impulso non arriva entro il suo timeout (1 s di default, oppure il terzo parametro, come nello sketch del buzzer). Il comportamento esatto può cambiare da modulo a modulo."]),
      facile(["È il pipistrello: grida (Trigger), ascolta l'eco (Echo) e dal tempo che passa capisce quanto è lontano il muro."]),
    ] },
    { t: "due", sx: [
      p("<b>Costruiamo un metro digitale.</b> Al posto del monitor seriale si usa un <b>display LCD 16×2</b>, collegato come nella fig. 5 della dispensa: RS → 12, E → 11, D4-D7 → 5, 4, 3, 2 (oggetto <b>LiquidCrystal lcd(12, 11, 5, 4, 3, 2)</b>), trimmer da 10 kΩ per il contrasto. Le istruzioni nuove sono solo quelle del display:"),
      p("• <b>lcd.begin(16, 2)</b>: display da 16 colonne e 2 righe;<br>• <b>lcd.print(\"Distanza (cm)\")</b>: scrive sulla prima riga;<br>• <b>lcd.setCursor(0, 1)</b>: va a colonna 0, riga 1 (la seconda);<br>• <b>lcd.print(\"      \")</b>: spazi che cancellano le cifre rimaste dalla misura prima."),
      p(codice("hcsr04_lcd")),
    ], dx: [
      p("<b>Miglioriamo la precisione.</b> La velocità del suono non è costante: dipende dalla temperatura."),
      memo("Velocità del suono", [
        "$$v=331{,}4+0{,}62\\,t$$",
        "$v$ in m/s, $t$ in °C",
        "a 20 °C: 343,8 m/s; in cm/µs e diviso 2: $v/20000$",
      ]),
      p("Si aggiunge il <b>DHT11</b> (dati sul pin 7, fig. 6) e la funzione <b>GetSoundSpeed()</b>, chiamata da Misura(): legge la temperatura e calcola la velocità (riga 24). Misura() la divide per 20000 (riga 16): conversione in cm/µs e divisione per 2. Il <b>delay(2000)</b> passa nella riga 22, come prima istruzione di GetSoundSpeed: evita che il display cambi troppo spesso e dà al DHT11 il tempo tra una lettura e l'altra."),
      p(codice("hcsr04_lcd_dht")),
      occhio("Manca dht.begin()", ["Lo sketch della dispensa non chiama <b>dht.begin()</b> nel setup. Con la libreria DHT di Adafruit serve, altrimenti la lettura può dare NaN: aggiungi <b>dht.begin();</b> nel setup."]),
    ] },
    fonti("dispensa «EsercitazioniArduino 3 HC-SR04.pdf», Classroom 5Be Sistemi Automatici, pp. 1-7 (fig. 1-6)."),

    { t: "sez", testo: "6 · HC-SR04 con buzzer: il sensore di parcheggio" },
    { t: "due", sx: [
      memo("Buzzer", [
        "<b>attivo</b>: ha l'oscillatore dentro, suona con un semplice <b>digitalWrite(HIGH)</b>, sempre alla stessa nota",
        "<b>passivo</b>: è un piccolo altoparlante, va pilotato con un'onda quadra: <b>tone(pin, frequenza)</b>; si ferma con <b>noTone(pin)</b>",
        "<b>tone(pin, f, durata)</b> suona per durata ms e poi si ferma da solo, senza bloccare lo sketch",
        "+ del buzzer sul pin, − a GND",
      ]),
      p("<b>Idea</b>: come nei sensori di parcheggio delle auto, sotto 1 m il buzzer fa bip sempre più fitti man mano che l'ostacolo si avvicina; sotto 10 cm suona continuo. La pausa tra i bip si calcola con <b>map()</b>: 10 cm → 50 ms, 100 cm → 500 ms (per esempio 55 cm → 275 ms)."),
      p("Collegamenti: Trig D8, Echo D9 (come la dispensa), buzzer passivo su D6."),
    ], dx: [
      p(codice("hcsr04_buzzer")),
      occhio("Dettagli", [
        "<b>pulseIn(echo, HIGH, 30000)</b>: timeout di 30 ms (circa 5 m), così senza ostacolo restituisce 0 e lo sketch non resta fermo",
        "<b>d > 0</b> nei test: 0 vuol dire «nessuna eco», non «ostacolo attaccato»",
        "tone() usa il timer 2: non funziona il PWM sui pin 3 e 11",
      ]),
    ] },

    { t: "sez", testo: "7 · Fotoresistore con buzzer: l'allarme crepuscolare" },
    { t: "due", sx: [
      p("Il <b>fotoresistore</b> (LDR, Light Dependent Resistor) cambia resistenza con la luce: <b>tanta luce → resistenza bassa</b> (circa 1 kΩ o meno), <b>buio → resistenza alta</b> (centinaia di kΩ). Arduino non misura resistenze ma tensioni, quindi l'LDR si mette in un <b>partitore</b> con una resistenza fissa da 10 kΩ e si legge il punto centrale con <b>analogRead</b>."),
      p(svg("ldr", 50)),
      memo("Partitore (LDR verso 5 V, R verso massa)", [
        "$$V_{A0}=5\\text{ V}\\cdot\\frac{R}{R+R_{LDR}}$$",
        "luce, $R_{LDR}=1$ kΩ: 4,55 V → 930",
        "buio, $R_{LDR}=100$ kΩ: 0,45 V → 93",
        "scambiando LDR e R la logica si inverte (più luce = valore più basso)",
      ]),
    ], dx: [
      p("<b>Idea</b>: quando il valore letto scende sotto una <b>soglia</b> (300, cioè circa 1,47 V, con LDR circa 24 kΩ) è buio e il buzzer suona; torna silenzioso quando c'è di nuovo luce. La soglia si sceglie guardando i valori sul monitor seriale con la stanza illuminata e con la mano sopra l'LDR."),
      p(codice("ldr_buzzer")),
      memo("Isteresi", [
        "l'allarme si accende sotto 300 ma si spegne solo sopra 330",
        "senza isteresi, vicino alla soglia il buzzer si accenderebbe e spegnerebbe di continuo",
        "è la stessa idea del <b>trigger di Schmitt</b> di Elettronica: due soglie invece di una",
      ]),
    ] },

    { t: "sez", testo: "8 · L'estensimetro (strain gauge) e la cella di carico" },
    occhio("Fonte", ["Dal registro (19/11): «fotoresistore con buzzer, <b>sensore estensimetro</b>». Sul PC e su Classroom non c'è materiale della classe sull'estensimetro: questa sezione usa il metodo standard (cella di carico + modulo <b>HX711</b>). <b>Confronta con il quaderno</b> quale sensore e quale modulo ha usato il prof."]),
    { t: "due", sx: [
      p("L'<b>estensimetro</b> è un sensore <b>resistivo</b>: una griglia di filo (o di lamina) sottilissima incollata su un supporto. Quando il pezzo su cui è incollato si <b>allunga</b>, il filo diventa più lungo e più sottile e la sua <b>resistenza aumenta</b>; quando si <b>accorcia</b>, diminuisce. Misura quindi la <b>deformazione</b>, e da questa la forza o il peso."),
      memo("Formule", [
        "deformazione: $$\\varepsilon=\\frac{\\Delta L}{L}$$ si misura in <b>µε</b> (microdeformazioni, $10^{-6}$)",
        "$$\\frac{\\Delta R}{R}=GF\\cdot\\varepsilon$$",
        "<b>GF</b> = gauge factor (fattore di taratura), circa <b>2</b> per i metalli",
        "valori tipici: $R=120$ Ω o 350 Ω",
      ]),
      p("<b>Esempio</b>: $R=120$ Ω, $GF=2$, $\\varepsilon=1000$ µε $=10^{-3}$: $\\Delta R=2\\cdot10^{-3}\\cdot120=0{,}24$ Ω. Una variazione così piccola Arduino non la vede con un semplice partitore: serve un <b>ponte di Wheatstone</b> e un <b>amplificatore</b>."),
      memo("Ponte di Wheatstone", [
        "4 resistenze a rombo, alimentate da $V_s$; l'uscita è la differenza tra i due punti centrali",
        "a riposo il ponte è <b>bilanciato</b>: $V_{out}=0$",
        "ponte a 1/4 (un estensimetro attivo): $$V_{out}\\approx V_s\\cdot\\frac{GF\\cdot\\varepsilon}{4}$$",
        "ponte intero (4 attivi, come nella cella di carico): $V_{out}=V_s\\cdot GF\\cdot\\varepsilon$",
        "con $V_s=5$ V, $GF=2$, $\\varepsilon=10^{-3}$: 2,5 mV (1/4) e 10 mV (intero): <b>millivolt</b>",
      ]),
    ], dx: [
      memo("Cella di carico + HX711", [
        "<b>cella di carico</b>: barretta di alluminio con 4 estensimetri a ponte; fili rosso E+, nero E−, verde A+, bianco A−",
        "<b>HX711</b>: amplificatore + ADC a <b>24 bit</b> fatto per i ponti; guadagno <b>128</b> sul canale A (fondo scala circa ±20 mV con 5 V)",
        "verso Arduino 2 fili: <b>DT</b> (dati) e <b>SCK</b> (clock), più VCC e GND",
        "catena: forza → deformazione → ΔR → ponte (mV) → HX711 (numero) → Arduino → grammi",
      ]),
      passi("Lettura dell'HX711 (sketch sotto)", [
        "aspetta che <b>DT</b> vada a LOW: il dato è pronto",
        "24 impulsi su <b>SCK</b>: a ogni impulso legge un bit su DT, dal più significativo",
        "un <b>25° impulso</b> sceglie canale A e guadagno 128 per la lettura dopo",
        "il numero è in <b>complemento a 2</b>: se il bit 23 è 1 è negativo e si estende il segno",
        "<b>tara</b>: media delle letture a vuoto, salvata nel setup",
        "<b>taratura</b>: peso noto → $FATTORE=\\dfrac{lettura-tara}{grammi}$; poi $grammi=\\dfrac{lettura-tara}{FATTORE}$",
      ]),
      facile(["L'estensimetro è un elastico di filo: se lo tiri si allunga e fa più fatica a far passare corrente. Il ponte e l'HX711 servono a «sentire» una differenza piccolissima."]),
    ] },
    { t: "due", sx: [
      p(codice("estensimetro_hx711")),
    ], dx: [
      occhio("Dettagli", [
        "si fa la <b>media</b> di più letture: il segnale è piccolo e un po' rumoroso",
        "il <b>FATTORE</b> (qui 420 conteggi al grammo) cambia da cella a cella: va trovato con un peso noto",
        "con la libreria HX711 (bogde) le stesse cose sono <b>scale.begin(DT, SCK)</b>, <b>scale.tare()</b>, <b>scale.set_scale(f)</b>, <b>scale.get_units(n)</b>",
        "variante: al posto dell'HX711 un amplificatore da strumentazione (INA125) e <b>analogRead</b>, molto meno preciso (10 bit)",
      ]),
    ] },
    fonti("metodo standard (registro del 19/11: «sensore estensimetro»); sketch compilato per Arduino Uno."),
    { t: "sez", testo: "9 · Domande tipiche della verifica" },
    { t: "p", testo: "1. A cosa servono setup() e loop()? Che differenza c'è tra digitalRead e analogRead?<br>2. Calcola la resistenza per un LED rosso alimentato da un pin di Arduino.<br>3. Perché un pulsante ha bisogno di una resistenza di pull-down o di pull-up? Che cosa cambia con INPUT_PULLUP?<br>4. Che cosa sono i rimbalzi di un pulsante e come si eliminano?<br>5. Che differenza c'è tra un display a catodo comune e uno ad anodo comune? Come cambia lo sketch?<br>6. Scrivi il codice dei segmenti della cifra 7 (o di un'altra cifra).<br>7. Spiega come l'HC-SR04 misura la distanza: Trigger, Echo, tempo di volo, formula.<br>8. Da dove viene il numero 0,017? E perché si divide per 2?<br>9. Che cosa restituisce pulseIn? A che cosa serve il terzo parametro?<br>10. Perché la temperatura influisce sulla misura? Come si corregge?<br>11. Che differenza c'è tra un buzzer attivo e uno passivo? Che cosa fanno tone() e noTone()?<br>12. Come funziona il sensore di parcheggio? A che cosa serve map()?<br>13. Come si legge un fotoresistore con Arduino? Calcola la tensione su A0 per un valore di $R_{LDR}$.<br>14. Perché si mette l'isteresi nell'allarme crepuscolare?<br>15. Come funziona un estensimetro? Che cos'è il gauge factor?<br>16. Perché un estensimetro si mette in un ponte di Wheatstone e serve un amplificatore come l'HX711?<br>17. Che cosa sono tara e taratura di una bilancia con cella di carico?" },

    { t: "sez", testo: "10 · Correzioni alla dispensa" },
    { t: "tab", intest: ["dove", "cosa c'è scritto", "giusto"], larghezze: ["22%", "39%", "39%"], righe: [
      ["p. 1, premessa", "il tempo misurato (millisecondi) viene moltiplicato per la velocità del suono", "microsecondi: pulseIn misura in µs e la velocità è in cm/µs"],
      ["p. 4, spiegazione dello sketch", "«Alla linea 4 la funzione pulseIn»", "pulseIn è alla riga 9 (la riga 4 è la parentesi graffa)"],
      ["p. 4", "senza ostacolo la funzione restituisce 0", "il sensore chiude l'eco dopo 38 ms: circa 646 cm; 0 solo con un timeout in pulseIn (sez. 5)"],
      ["p. 7, sketch completo", "nel setup manca dht.begin()", "aggiungere dht.begin(); con la libreria Adafruit è necessario"],
    ] },
    { t: "p", testo: "<i>Conti, codici del display e compilazione di tutti e 7 gli sketch per Arduino Uno controllati da verifica.py: 36 controlli su 36 (lo sketch col DHT11 è compilato con un DHT.h finto, perché la libreria non è installata sul PC).</i>" },
  ],
};
