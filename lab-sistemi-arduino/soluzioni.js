// Soluzioni di esercizi.js. Numeri controllati e sketch compilati da verifica_esercizi.py.
// Dalla radice del repo: node genera_doc.js lab-sistemi-arduino/soluzioni.js ~/Documenti/Scuola/Fonti/Sistemi\ Automatici/Spiegazioni/Soluzioni_laboratorio_arduino.pdf
const fs = require("fs");
const path = require("path");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const codice = (nome) => `<pre style="font-size:8pt;line-height:1.22;background:#f6f6f6;border:1px solid #ddd;border-radius:2mm;padding:2mm;white-space:pre-wrap;margin:1mm 0">${esc(fs.readFileSync(path.join(__dirname, "sketch-soluzioni", nome, nome + ".ino"), "utf8"))}</pre>`;

module.exports = {
  titolo: "Soluzioni · Laboratorio Arduino",
  blocchi: [
    { t: "titolo", testo: "Soluzioni: laboratorio di Sistemi con Arduino",
      sotto: "Correggi con una penna di un altro colore · tutti gli sketch sono stati compilati per Arduino Uno" },

    { t: "sez", testo: "A · Teoria" },
    { t: "sol", n: "1", righe: [
      "a) <b>setup()</b> va una volta all'accensione: si dichiarano i pin (pinMode) e si avvia la seriale. <b>loop()</b> si ripete all'infinito: si leggono i sensori e si comandano le uscite.",
      "b) Un ingresso scollegato è <b>flottante</b> e legge valori a caso: la resistenza fissa il livello quando il pulsante è rilasciato. Pull-down (10 kΩ a massa): premuto = HIGH. Con <b>INPUT_PULLUP</b> si usa la resistenza interna verso 5 V, il pulsante va a massa e la logica si inverte: premuto = LOW.",
      "c) I contatti <b>rimbalzano</b> per qualche ms e una pressione sembra tante. Si guarda il <b>fronte</b> (stato cambiato rispetto al giro prima), si aspettano circa 50 ms e si rilegge.",
      "d) <b>Attivo</b>: oscillatore interno, basta digitalWrite(HIGH), una sola nota. <b>Passivo</b>: va pilotato con un'onda quadra, tone(pin, f) e noTone(pin), la nota si sceglie.",
      "e) L'eco dura il tempo di <b>andata e ritorno</b>: la distanza è metà della strada fatta dal suono.",
      "f) Due soglie (accende sotto 300, spegne sopra 330): vicino a una soglia sola il rumore farebbe accendere e spegnere il buzzer di continuo. È la stessa idea del trigger di Schmitt.",
      "g) La variazione di resistenza è piccolissima (frazioni di ohm) e il segnale è di pochi mV: il ponte dà 0 V a riposo e una tensione proporzionale alla deformazione; l'HX711 la amplifica (guadagno 128) e la converte con un ADC a 24 bit, perché l'ADC a 10 bit di Arduino (passo 4,9 mV) non la vedrebbe.",
    ] },

    { t: "sez", testo: "B · Calcoli" },
    { t: "sol", n: "2", righe: [
      "$R=\\frac{5-2{,}2}{0{,}012}=233$ Ω → valore commerciale superiore <b>270 Ω</b>: $I=\\frac{2{,}8}{270}=10{,}4$ mA.",
      "Con 220 Ω: $I=12{,}7$ mA, sotto i 20 mA del pin: va bene anche quello.",
    ] },
    { t: "sol", n: "3", righe: [
      "a) $V=\\frac{512}{1023}\\cdot5=2{,}50$ V &nbsp; b) $\\frac{3{,}3}{5}\\cdot1023=675$ &nbsp; c) $\\frac{5}{1024}\\approx4{,}9$ mV",
    ] },
    { t: "sol", n: "4", righe: [
      "a) $d=0{,}017\\cdot1450=24{,}65$ cm &nbsp; b) $t=\\frac{150}{0{,}017}=8824$ µs ≈ 8,8 ms",
      "c) $v=331{,}4+0{,}62\\cdot35=353{,}1$ m/s; a 0 °C $v=331{,}4$ m/s",
      "d) $d=\\frac{331{,}4}{20000}\\cdot1450=24{,}03$ cm (0,6 cm meno che con 340 m/s)",
    ] },
    { t: "sol", n: "5", righe: [
      "a) buio: $V=5\\cdot\\frac{10}{10+50}=0{,}83$ V → $\\frac{0{,}83}{5}\\cdot1023=171$; luce: $V=5\\cdot\\frac{10}{12}=4{,}17$ V → 852-853",
      "b) $300=1023\\cdot\\frac{10}{10+R_{LDR}}$ → $R_{LDR}=10\\cdot\\left(\\frac{1023}{300}-1\\right)=24{,}1$ kΩ: più buio di così suona",
    ] },
    { t: "sol", n: "6", righe: [
      "$50+\\frac{(40-10)\\cdot(500-50)}{100-10}=200$ ms; a 70 cm 350 ms. Avvicinandosi la pausa diminuisce: bip più fitti, sotto 10 cm suono continuo.",
    ] },
    { t: "sol", n: "7", righe: [
      "a) $\\varepsilon=\\frac{0{,}05}{100}=5\\cdot10^{-4}=500$ µε &nbsp; b) $\\Delta R=GF\\cdot\\varepsilon\\cdot R=2{,}1\\cdot5\\cdot10^{-4}\\cdot350=0{,}37$ Ω",
      "c) 1/4: $V_{out}\\approx5\\cdot\\frac{2{,}1\\cdot5\\cdot10^{-4}}{4}=1{,}31$ mV; intero: $5\\cdot2{,}1\\cdot5\\cdot10^{-4}=5{,}25$ mV",
    ] },
    { t: "sol", n: "8", righe: [
      "a) $FATTORE=\\frac{92400-8400}{200}=420$ conteggi/g &nbsp; b) $\\frac{50400-8400}{420}=100$ g &nbsp; c) 0 g: è la tara",
    ] },
    { t: "sol", n: "9", righe: [
      "a) <b>a, b, c</b> &nbsp; b) b c f g → bit 1, 2, 5, 6 → <b>0b1100110</b> &nbsp; c) <b>LOW</b> (il comune è a 5 V): nello sketch !bitRead",
      "d) ogni segmento $\\frac{5-2}{220}=13{,}6$ mA; l'8 accende 7 segmenti: circa 95 mA in tutto, ognuno su un pin diverso",
    ] },

    { t: "sez", testo: "C · Sketch" },
    { t: "due", sx: [
      { t: "sol", n: "10", righe: ["Timeout di 30 ms in pulseIn: senza eco restituisce 0, e il test d > 0 evita che suoni.", codice("s_parcheggio_led")] },
    ], dx: [
      { t: "sol", n: "12", righe: ["La variabile <b>acceso</b> ricorda lo stato: si cambia solo oltre la soglia giusta (isteresi).", codice("s_lampione")] },
    ] },
    { t: "sol", n: "11", righe: ["Rispetto allo sketch della lezione cambiano tre cose: <b>!bitRead</b> (anodo comune), <b>INPUT</b> e premuto = HIGH (pull-down esterno), <b>(numero + 9) % 10</b> (scende).", codice("s_display_anodo")] },

    { t: "sez", testo: "D · Errori" },
    { t: "sol", n: "13", righe: [
      "1) <b>pinMode(TRIG, OUTPUT)</b>: il Trigger è un'uscita. &nbsp; 2) <b>delayMicroseconds(10)</b>: delay(10) aspetta 10 ms. &nbsp; 3) <b>pulseIn(ECHO, HIGH)</b>: l'eco è un impulso alto. &nbsp; 4) <b>t * 0.017</b>: 0,034 cm/µs va diviso per 2 (andata e ritorno). &nbsp; 5) manca una pausa di almeno 50-60 ms tra due misure.",
      codice("s_errori"),
    ] },
  ],
};
