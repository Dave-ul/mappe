// Esercizi originali sul laboratorio di elettronica (stessi argomenti della spiegazione, numeri nuovi).
// Risultati in soluzioni.js, controllati da verifica_esercizi.py. Dalla radice del repo:
// node genera_doc.js laboratorio/esercizi.js ~/Documenti/Scuola/Fonti/Elettronica/Spiegazioni/Esercizi_laboratorio_elettronica.pdf
module.exports = {
  titolo: "Esercizi · Laboratorio di elettronica",
  blocchi: [
    { t: "titolo", testo: "Esercizi: laboratorio di elettronica",
      sotto: "Soluzioni nel file Soluzioni_laboratorio_elettronica.pdf · teoria nella Spiegazione_laboratorio_elettronica.pdf · alimentazione ±15 V, $|V_{sat}|\\approx13{,}8$ V se non è detto altro" },
    { t: "p", testo: "Per ogni esercizio disegna lo schema, scrivi la formula che usi e metti le unità di misura." },

    { t: "sez", testo: "A · Strumenti e segnali" },
    { t: "es", col: 1, righe: [
      ["E1", "All'oscilloscopio una sinusoide occupa <b>3,4 divisioni</b> da picco a picco con <b>2 V/div</b>, e un periodo occupa <b>5 divisioni</b> con <b>0,5 ms/div</b>. Trova $V_{pp}$, $V_p$, $V_{eff}$, $T$ e $f$."],
      ["E2", "Il generatore dà una sinusoide di <b>4 V di picco</b> con <b>offset +1 V</b>. Quali sono il massimo e il minimo? Che cosa vedi passando l'oscilloscopio da accoppiamento DC ad AC?"],
      ["E3", "Un LED ($V_{LED}\\approx2$ V) va acceso a <b>15 mA</b> con $V_{CC}=12$ V. Calcola la resistenza in serie, scegli il valore E12 e ricalcola la corrente."],
      ["E4", "Come si collega l'alimentatore duale per avere ±15 V? Dove va la massa del circuito?"],
    ] },

    { t: "sez", testo: "B · Comparatore e amplificatori" },
    { t: "es", col: 1, righe: [
      ["E5", "Un µA741 alimentato a <b>±12 V</b> è ad anello aperto: sul morsetto <b>non invertente</b> una sinusoide di <b>2 V di picco</b>, sull'<b>invertente</b> una tensione fissa di <b>1 V</b>. Disegna l'uscita: quanto vale e per quale frazione del periodo è alta?"],
      ["E6", "Invertente con $R_i=2{,}2$ kΩ e $R_f=22$ kΩ, ingresso sinusoidale di 0,5 V di picco. Trova $A_v$, l'uscita e la fase. Qual è il picco massimo d'ingresso prima che l'uscita saturi?"],
      ["E7", "Progetta un non invertente con $A_v=6$ partendo da $R_i=1$ kΩ. Che $R_f$ scegli in serie E12 e che guadagno ottieni davvero?"],
      ["E8", "Sommatore invertente con $R_1=10$ kΩ, $R_2=20$ kΩ, $R_f=20$ kΩ, $V_1=0{,}5$ V e $V_2=-0{,}2$ V (continue). Quanto vale $V_{out}$?"],
      ["E9", "Differenziale con $R_i=1$ kΩ e $R_f=10$ kΩ, $V_2=1{,}2$ V e $V_1=1{,}0$ V. Calcola $V_{out}$ teorica. Se misuri 1,9 V, quanto vale lo scarto percentuale? Da cosa dipende?"],
      ["E10", "a) Un sensore con resistenza interna di 10 kΩ alimenta direttamente un carico di 1 kΩ: che frazione della sua tensione arriva al carico? E con un inseguitore in mezzo? b) Un inseguitore deve dare 5 V su un carico di 100 Ω: ci riesce un µA741?"],
    ] },

    { t: "sez", testo: "C · Condizionamento dei sensori" },
    { t: "es", col: 1, righe: [
      ["E11", "Un LM35 (10 mV/°C) misura da 0 a 100 °C e l'uscita deve andare da 0 a 10 V. Scegli lo schema, calcola $A_v$, $R_f$ con $R_i=1$ kΩ, il valore E12 e l'uscita reale a 100 °C. Fino a che temperatura funziona prima della saturazione?"],
      ["E12", "Un sensore di pressione dà da <b>0,5 V</b> (minimo) a <b>2,5 V</b> (massimo). L'uscita deve andare da <b>0 a 5 V</b>. Con inseguitore e differenziale ($V_o=\\frac{R_3}{R_2}(V_s-V_r)$) trova $\\frac{R_3}{R_2}$ e $V_r$; scegli $R_2=10$ kΩ. Che cosa succede con $R_3=27$ kΩ?"],
    ] },
  ],
};
