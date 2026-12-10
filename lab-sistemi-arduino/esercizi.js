// Esercizi per la verifica scritta di laboratorio di Sistemi (Arduino) del 15/12/2026. Numeri controllati da
// verifica_esercizi.py; soluzioni in soluzioni.js.
// Dalla radice del repo: node genera_doc.js lab-sistemi-arduino/esercizi.js ~/Documenti/Scuola/Fonti/Sistemi\ Automatici/Spiegazioni/Esercizi_laboratorio_arduino.pdf
const pre = (s) => `<pre style="font-size:8.5pt;line-height:1.25;background:#f6f6f6;border:1px solid #ddd;border-radius:2mm;padding:2mm;white-space:pre-wrap;margin:1mm 0">${s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>`;

module.exports = {
  titolo: "Esercizi · Laboratorio Arduino",
  blocchi: [
    { t: "titolo", testo: "Esercizi: laboratorio di Sistemi con Arduino",
      sotto: "Per la verifica scritta del 15/12 · Usa la mappa, non la spiegazione · Soluzioni nel file Soluzioni_laboratorio_arduino.pdf" },
    { t: "p", testo: "Scrivi tutti i passaggi e le unità di misura. Negli sketch scrivi anche i commenti: spiegano al prof che cosa hai capito." },

    { t: "sez", testo: "A · Teoria" },
    { t: "es", col: 1, righe: [
      ["1", "Rispondi in 2-3 righe:"],
      ["", "a) Che differenza c'è tra setup() e loop()?"],
      ["", "b) Perché un pulsante va collegato con una resistenza di pull-up o pull-down? Che cosa cambia con INPUT_PULLUP?"],
      ["", "c) Che cosa sono i rimbalzi e come si eliminano nello sketch?"],
      ["", "d) Che differenza c'è tra un buzzer attivo e uno passivo? Con quali istruzioni si comandano?"],
      ["", "e) Perché nella formula della distanza dell'HC-SR04 si divide per 2?"],
      ["", "f) Che cos'è l'isteresi in un allarme crepuscolare e perché serve?"],
      ["", "g) Perché un estensimetro si mette in un ponte di Wheatstone e serve un modulo come l'HX711?"],
    ] },

    { t: "sez", testo: "B · Calcoli" },
    { t: "es", col: 1, righe: [
      ["2", "Un LED verde ($V_F=2{,}2$ V) va acceso da un pin di Arduino (5 V) con $I=12$ mA. Calcola $R$, scegli un valore commerciale e calcola la corrente vera. Va bene anche 220 Ω?"],
      ["3", "ADC di Arduino Uno: a) che tensione c'è su A0 se analogRead restituisce 512? b) che valore legge con 3,3 V? c) quanto vale un passo?"],
      ["4", "HC-SR04: a) l'eco dura 1450 µs: quanto è lontano l'ostacolo (con 0,017)? b) quanto dura l'eco con un ostacolo a 1,5 m? c) quanto vale la velocità del suono a 35 °C e a 0 °C? d) a 0 °C, con la formula della temperatura, che distanza dà l'eco di 1450 µs?"],
      ["5", "Fotoresistore verso 5 V e 10 kΩ verso massa su A0. a) Che valore legge Arduino al buio ($R_{LDR}=50$ kΩ) e con luce ($R_{LDR}=2$ kΩ)? b) Con la soglia 300, a quale $R_{LDR}$ scatta l'allarme?"],
      ["6", "Sensore di parcheggio: pausa = map(d, 10, 100, 50, 500). Quanto vale la pausa a 40 cm e a 70 cm? Che cosa succede ai bip quando l'auto si avvicina?"],
      ["7", "Estensimetro: $R=350$ Ω, $GF=2{,}1$, incollato su una barra di 100 mm che si allunga di 0,05 mm. a) Quanto vale $\\varepsilon$ in µε? b) Quanto vale $\\Delta R$? c) Che tensione esce da un ponte a 1/4 e da un ponte intero alimentati a 5 V?"],
      ["8", "Bilancia con HX711: a vuoto la lettura media è 8400; con un peso di 200 g è 92400. a) Calcola il FATTORE. b) Quanti grammi segna con la lettura 50400? c) Quanti con 8400?"],
      ["9", "Display a 7 segmenti a catodo comune, segmenti a…g sui pin 2…8. a) Quali segmenti si accendono per il 7? b) Scrivi il codice a 7 bit del 4 (bit 0 = a). c) Con un display ad anodo comune, che livello va sui segmenti accesi? d) Quanta corrente assorbe l'8 con 220 Ω per segmento ($V_F=2$ V)?"],
    ] },

    { t: "sez", testo: "C · Sketch da scrivere" },
    { t: "es", col: 1, righe: [
      ["10", "<b>Sensore di parcheggio con LED.</b> HC-SR04 con Trig sul pin 8 ed Echo sul 9, LED sul 10, buzzer passivo sul 6. Se l'ostacolo è a meno di 20 cm il LED si accende e il buzzer suona a 1000 Hz, altrimenti tutti e due spenti. Stampa la distanza sul monitor seriale ogni 200 ms. Senza eco (nessun ostacolo) non deve suonare."],
      ["11", "<b>Conto alla rovescia.</b> Display ad <b>anodo comune</b> (a…g sui pin 2…8) e pulsante con <b>pull-down esterno</b> sul pin 9. Parte da 9; a ogni pressione il numero scende di 1, dopo lo 0 torna a 9. Usa l'antirimbalzo e conta solo il fronte."],
      ["12", "<b>Lampione automatico.</b> LDR verso 5 V e 10 kΩ verso massa su A0, LED sul pin 10. Il LED si accende sotto 300 e si spegne solo sopra 330."],
    ] },

    { t: "sez", testo: "D · Trova gli errori" },
    { t: "es", col: 1, righe: [
      ["13", "Questo sketch dovrebbe stampare la distanza misurata dall'HC-SR04 (Trig 8, Echo 9). Trova i <b>5 errori</b> e correggili."],
    ] },
    { t: "p", testo: pre(`#define TRIG 8
#define ECHO 9

void setup() {
  pinMode(TRIG, INPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delay(10);
  digitalWrite(TRIG, LOW);
  long t = pulseIn(ECHO, LOW);
  float d = t * 0.034;
  Serial.println(d);
}`) },
  ],
};
