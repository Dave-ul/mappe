// Mappa del laboratorio di Sistemi con Arduino (A4 verticale fronte-retro, nero + blu, forme miste) per la verifica
// scritta del 15/12/2026: parole e formule della spiegazione (spiegazione.js), senza sketch completi né esempi svolti.
// Dalla radice del repo: node genera_albero.js lab-sistemi-arduino ~/Documenti/Scuola/Mappe/Sistemi\ Automatici/Mappa_laboratorio_arduino.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Laboratorio Arduino · basi, LED, pulsante, display<br><small>setup e loop · ADC · pull-up · 7 segmenti</small>",
    rami: [
      { n: 1, h: "Sketch", forma: "confronto", colonne: [
        { h: "setup()", foglie: [{ t: "una volta all'accensione" }, { t: "pinMode, Serial.begin" }] },
        { h: "loop()", foglie: [{ t: "ripetuta all'infinito" }, { t: "legge sensori, comanda uscite" }] },
      ] },
      { n: 2, h: "Istruzioni", foglie: [
        { t: tab(["istruzione", "fa"], [
          ["<b>pinMode</b>(pin, OUTPUT / INPUT / INPUT_PULLUP)", "direzione"],
          ["<b>digitalWrite</b>(pin, HIGH/LOW)", "5 V / 0 V"],
          ["<b>digitalRead</b>(pin)", "HIGH o LOW"],
          ["<b>analogRead</b>(A0)", "0…1023"],
          ["<b>delay</b>(ms) · <b>delayMicroseconds</b>(µs)", "attese"],
          ["<b>pulseIn</b>(pin, HIGH, timeout)", "durata impulso in µs"],
          ["<b>tone</b>(pin, f, durata) · <b>noTone</b>", "onda quadra"],
          ["<b>map</b>(x, a, b, c, d)", "da a-b a c-d"],
          ["<b>bitRead</b>(n, i)", "bit i di n"],
          ["<b>Serial.println</b>(x)", "monitor seriale"],
        ]) },
        { t: "<b>#define</b> NOME valore: nomi a pin e soglie" },
        { t: "<b>Serial.begin</b>(9600) nel setup · tone usa il timer 2: niente PWM su 3 e 11" },
      ] },
      { n: 3, h: "ADC a 10 bit", forma: "riquadro", foglie: [
        { t: "$\\text{valore}=\\frac{V_{in}}{5\\text{ V}}\\cdot1023$" },
        { t: "passo $=\\frac{5\\text{ V}}{1024}\\approx4{,}9$ mV" },
        { t: "0 V → 0 &nbsp;·&nbsp; 5 V → 1023" },
      ] },
      { n: 4, h: "LED", foglie: [
        { t: "$R=\\frac{V_{pin}-V_F}{I_{LED}}$ &nbsp; rosso $V_F\\approx2$ V" },
        { t: "220÷390 Ω in serie, sempre" },
        { t: "anodo (gamba lunga) → pin · catodo (piatto) → GND" },
        { t: "pin: max circa 20 mA (40 mA assoluti); carichi grandi → driver" },
      ] },
      { n: 5, h: "Pulsante", img: "pulsante.svg", alto: 30, forma: "confronto", colonne: [
        { h: "pull-down 10 kΩ", foglie: [{ t: "INPUT" }, { t: "premuto = <b>HIGH</b>" }] },
        { h: "INPUT_PULLUP", foglie: [{ t: "R interna 20÷50 kΩ verso 5 V, pulsante a GND" }, { t: "premuto = <b>LOW</b>" }] },
      ] },
      { n: 6, h: "Ingresso flottante", foglie: [
        { t: "scollegato → legge valori a caso → serve pull-up o pull-down" },
        { t: "la resistenza fissa il livello quando il pulsante è rilasciato" },
      ] },
      { n: 7, h: "Rimbalzi e fronte", forma: "catena", foglie: [
        { t: "ora LOW, prima HIGH (<b>fronte</b>)" }, { t: "aspetta 50 ms (<b>debounce</b>)" }, { t: "rileggi" }, { t: "conta 1" }, { t: "salva lo stato" },
      ] },
      { n: 8, h: "Display a 7 segmenti", img: "display.svg", alto: 30, foglie: [
        { t: "segmenti <b>a…g</b> (a in alto, senso orario, g al centro) + dp" },
        { t: "una 220 Ω <b>per segmento</b>, non sul comune" },
        { t: "codice a 7 bit: bit 0 = a … bit 6 = g, 1 = acceso" },
      ] },
      { n: 9, h: "Catodo / anodo comune", forma: "confronto", colonne: [
        { h: "catodo comune", foglie: [{ t: "comune a GND" }, { t: "acceso = <b>HIGH</b>" }] },
        { h: "anodo comune", foglie: [{ t: "comune a 5 V" }, { t: "acceso = <b>LOW</b> (!bitRead)" }] },
      ] },
      { n: 10, h: "Cifre", foglie: [
        { t: tab(["0", "1", "2", "3", "4"], [["abcdef", "bc", "abdeg", "abcdg", "bcfg"]]) },
        { t: tab(["5", "6", "7", "8", "9"], [["acdfg", "acdefg", "abc", "tutti", "abcdfg"]]) },
        { t: "dopo 9 torna a 0: <b>(n + 1) % 10</b> · alla rovescia <b>(n + 9) % 10</b>" },
      ] },
    ],
  },
  {
    centro: "Laboratorio Arduino · sensori<br><small>HC-SR04 · buzzer · fotoresistore · estensimetro</small>",
    rami: [
      { n: 11, h: "HC-SR04", forma: "passi", foglie: [
        { t: "<b>Trigger</b> a 1 per ≥ 10 µs" },
        { t: "8 impulsi a <b>40 kHz</b>" },
        { t: "<b>Echo</b> a 1 per il tempo di volo (andata e ritorno)" },
        { t: "<b>pulseIn</b>(echo, HIGH) → µs" },
        { t: "nessun ostacolo: eco chiusa dopo <b>38 ms</b>" },
        { t: "tra due misure 50÷60 ms" },
      ] },
      { n: 12, h: "Distanza", forma: "riquadro", foglie: [
        { t: "$d=\\frac{v\\cdot t}{2}$" },
        { t: "$d\\,[\\text{cm}]=0{,}017\\cdot t\\,[\\mu\\text{s}]$ &nbsp; (340 m/s)" },
        { t: "$v=331{,}4+0{,}62\\,T$ &nbsp; [m/s, °C]" },
      ] },
      { n: 13, h: "HC-SR04: dati", foglie: [
        { t: tab(null, [["alimentazione", "5 V"], ["portata", "2 cm ÷ 4 m"], ["risoluzione", "1 cm"], ["angolo", "< 30°"]]) },
        { t: "Vcc 5V · GND · Trig D8 · Echo D9" },
        { t: "timeout 30000 µs ≈ 5 m → 0 = nessuna eco" },
        { t: "DHT11 (pin 7) → temperatura → $v$ più precisa; serve <b>dht.begin()</b>" },
      ] },
      { n: 14, h: "LCD 16×2", foglie: [
        { t: "<b>LiquidCrystal</b> lcd(RS 12, E 11, D4÷D7 5, 4, 3, 2)" },
        { t: "trimmer 10 kΩ: contrasto · 220 Ω: retroilluminazione" },
        { t: "<b>lcd.begin</b>(16, 2) · <b>setCursor</b>(col, riga) · <b>print</b>" },
        { t: "spazi per cancellare le cifre vecchie" },
      ] },
      { n: 15, h: "Buzzer", forma: "confronto", colonne: [
        { h: "attivo", foglie: [{ t: "oscillatore interno" }, { t: "digitalWrite HIGH" }, { t: "una sola nota" }] },
        { h: "passivo", foglie: [{ t: "piccolo altoparlante" }, { t: "tone / noTone" }, { t: "nota a scelta" }] },
      ] },
      { n: 16, h: "Sensore di parcheggio", forma: "catena", foglie: [
        { t: "distanza" }, { t: "<b>map</b>: 10 cm → 50 ms, 100 cm → 500 ms" }, { t: "bip più fitti" }, { t: "< 10 cm: continuo" },
      ] },
      { n: 17, h: "Fotoresistore (LDR)", img: "ldr.svg", alto: 30, foglie: [
        { t: "luce → $R$ bassa (≈ 1 kΩ) · buio → $R$ alta (centinaia di kΩ)" },
        { t: "partitore: $V_{A0}=5\\text{ V}\\cdot\\frac{R}{R+R_{LDR}}$" },
        { t: "LDR e $R$ scambiati → logica invertita" },
      ] },
      { n: 18, h: "Allarme crepuscolare", forma: "catena", foglie: [
        { t: "analogRead" }, { t: "< 300: buio → suona" }, { t: "> 330: luce → silenzio" },
      ] },
      { n: 19, h: "Isteresi", foglie: [
        { t: "2 soglie: niente acceso-spento continuo vicino alla soglia" },
        { t: "⇐ si collega a trigger di Schmitt" },
      ] },
      { n: 20, h: "Estensimetro", largo: true, foglie: [
        { t: "griglia di filo incollata: si allunga → $R$ aumenta" },
        { t: "$\\varepsilon=\\frac{\\Delta L}{L}$ (µε) &nbsp;&nbsp; $\\frac{\\Delta R}{R}=GF\\cdot\\varepsilon$ &nbsp;&nbsp; $GF\\approx2$ &nbsp;&nbsp; $R$ = 120 o 350 Ω" },
        { t: "ponte di Wheatstone, bilanciato a riposo: 1/4 $V_{out}\\approx V_s\\frac{GF\\,\\varepsilon}{4}$ &nbsp; intero $V_{out}=V_s\\,GF\\,\\varepsilon$ → mV" },
        { t: "<b>HX711</b>: amplificatore + ADC 24 bit, guadagno 128 (±20 mV), pin <b>DT</b> e <b>SCK</b>; cella: rosso E+, nero E−, verde A+, bianco A−" },
      ] },
      { n: 21, h: "Cella di carico", largo: true, forma: "catena", foglie: [
        { t: "forza" }, { t: "deformazione" }, { t: "$\\Delta R$" }, { t: "ponte (mV)" }, { t: "HX711" }, { t: "Arduino" }, { t: "grammi" },
      ] },
      { n: 22, h: "Lettura HX711", largo: true, foglie: [
        { t: "DT a LOW = pronto → 24 impulsi SCK, un bit per impulso → 25° impulso: canale A, guadagno 128 → complemento a 2" },
        { t: "<b>tara</b> = media a vuoto · $grammi=\\frac{lettura-tara}{FATTORE}$ · FATTORE con un peso noto · media di più letture" },
      ] },
    ],
  },
];
