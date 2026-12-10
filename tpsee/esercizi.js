// Esercizi di TPSEE (motore in c.c., PWM e L298, passo-passo, A/D, TMP36, encoder, Gray, SCR), dalla spiegazione.
// Risultati controllati da verifica_esercizi.py; soluzioni in soluzioni.js.
// Dalla radice del repo: node genera_doc.js tpsee/esercizi.js ~/Documenti/Scuola/Fonti/TPSEE/Spiegazioni/Esercizi_TPSEE.pdf
module.exports = {
  titolo: "Esercizi · TPSEE",
  blocchi: [
    { t: "titolo", testo: "Esercizi di TPSEE: motore in c.c., L298, passo-passo, acquisizione, encoder, SCR",
      sotto: "Per le interrogazioni del prof. Petrella · Usa la mappa · Soluzioni in Soluzioni_TPSEE.pdf" },
    { t: "p", testo: "Scrivi la formula, poi i numeri con le unità. Velocità: $\\omega$ in rad/s, $n$ in giri/min." },

    { t: "sez", testo: "A · Domande" },
    { t: "es", col: 1, righe: [
      ["A1", "Perché un motore in c.c. gira? Che cos'è la forza contro-elettromotrice e da che cosa dipende?"],
      ["A2", "Disegna il circuito equivalente dell'armatura e scrivi l'equazione elettrica e quella meccanica."],
      ["A3", "Che cos'è la caratteristica meccanica? Quali sono i suoi due punti notevoli?"],
      ["A4", "Completa la tabella del ponte A del L298 (ENA, IN1, IN2 → motore) e spiega come si regola la velocità."],
      ["A5", "Che differenza c'è tra encoder incrementale e assoluto? Come si riconosce il verso con un flip-flop D?"],
      ["A6", "Perché l'encoder assoluto usa il codice Gray?"],
      ["A7", "Come si accende e come si spegne un SCR? Che cos'è l'autoritenuta?"],
      ["A8", "Disegna lo schema a blocchi di un sistema di acquisizione dati e spiega ogni blocco."],
    ] },

    { t: "sez", testo: "B · Motore in corrente continua" },
    { t: "es", col: 1, righe: [
      ["1", "Motore con $V_g=24$ V, $R=2$ Ω, $k_e=k_{me}=0{,}1$ V·s/rad, attriti trascurabili. a) Velocità a vuoto ($I\\approx0$) in rad/s e giri/min. b) Corrente e coppia di spunto. c) Con un carico di 0,5 N·m: corrente e velocità. d) Nel caso c) calcola potenza elettrica, meccanica e persa in $R$ e controlla il bilancio. e) Scrivi la caratteristica meccanica $C_{me}(\\omega)$ e verifica il punto c)."],
      ["2", "Un motore alimentato a 12 V gira a vuoto a 3000 giri/min; bloccato, assorbe 4 A. Ricava $k_e$, $R$ e la coppia di spunto (con $k_{me}=k_e$)."],
    ] },

    { t: "sez", testo: "C · PWM e passo-passo" },
    { t: "es", col: 1, righe: [
      ["3", "PWM su ENA con alimentazione di 12 V, periodo 1 ms e $T_{ON}=0{,}25$ ms. a) Duty cycle e tensione media. b) Che numero va in analogWrite? c) Il potenziometro legge 512: quanto dà map(v, 0, 1023, 0, 255)?"],
      ["4", "Motore passo-passo da 200 passi/giro. a) Angolo di passo. b) Velocità con impulsi a 400 Hz. c) Angolo a mezzo passo. d) Quanti passi per 90°? e) Che frequenza per 300 giri/min?"],
    ] },

    { t: "sez", testo: "D · Acquisizione e sensori" },
    { t: "es", col: 1, righe: [
      ["5", "A/D di Arduino a 10 bit, $V_{FS}=5$ V. a) Quanto vale il quanto $q$? b) Che numero dà con 1,25 V? c) Che tensione corrisponde a $N=700$? d) Quanto varrebbe $q$ con 12 bit?"],
      ["6", "TMP36: $V_{out}=0{,}5+0{,}01\\,T$. a) Tensione a 25 °C. b) Temperatura con 0,95 V. c) Arduino legge $N=154$: temperatura? d) Che numero legge a −10 °C?"],
    ] },

    { t: "sez", testo: "E · Encoder e codice Gray" },
    { t: "es", col: 1, righe: [
      ["7", "Encoder incrementale da 500 impulsi/giro su una ruota di diametro 6 cm. a) Risoluzione. b) Angolo dopo 125 impulsi. c) Velocità con un segnale a 10 kHz. d) Velocità della ruota in m/s. e) Spazio per impulso."],
      ["8", "a) Converti in Gray 5 (0101) e 6 (0110). b) Converti in binario i codici Gray 1101 e 0100. c) Risoluzione di un encoder assoluto a 8 bit. d) Passando da 7 a 8 quanti bit cambiano in binario e quanti in Gray? Perché conta?"],
    ] },

    { t: "sez", testo: "F · SCR" },
    { t: "es", col: 1, righe: [
      ["9", "Un SCR comanda una lampada sulla rete a 230 V efficaci. a) Tensione di picco. b) In quale semionda può condurre? c) Quando si spegne da solo? d) Quanto vale circa la potenza dissipata quando è acceso o spento, e perché?"],
    ] },
  ],
};
