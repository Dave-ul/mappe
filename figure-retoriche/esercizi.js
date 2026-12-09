// Esercizi sulle figure retoriche nei testi studiati (verifica di Italiano del 15/12/2026).
// Versi da testi.json (Wikisource, numerati e controllati); soluzioni in soluzioni.js, controllate da controlla.js.
// Generare con:
//   node genera_doc.js figure-retoriche/esercizi.js ~/Documenti/Scuola/Fonti/Italiano/Spiegazioni/Esercizi_figure_retoriche.pdf
const testi = require("./testi.json");
const { B, BRANI } = require("./domande.js");

const n = (k) => `<small style="color:#777">${k}</small>&nbsp;`;
const brano = ([chiave, da, a, titolo]) => ({
  t: "box", titolo,
  righe: testi[chiave].slice(da - 1, a).map((v, i) => n(da + i) + v),
});

module.exports = {
  titolo: "Esercizi · Figure retoriche",
  blocchi: [
    { t: "titolo", testo: "Esercizi: le figure retoriche nei testi studiati",
      sotto: "Rispondi a parole tue, poi controlla con Soluzioni_figure_retoriche.pdf · nome della figura + citazione + effetto · ★ = più difficile" },

    { t: "sez", testo: "A · Definizioni e differenze" },
    { t: "es", col: 1, righe: [
      ["A1", "Che differenza c'è tra <b>similitudine</b> e <b>metafora</b>? Inventa un esempio di ciascuna."],
      ["A2", "Che differenza c'è tra <b>antitesi</b> e <b>ossimoro</b>? Inventa un esempio di ciascuna."],
      ["A3", "Che differenza c'è tra <b>metonimia</b> e <b>sineddoche</b>? Fai un esempio di ciascuna."],
      ["A4", "Definisci <b>anafora</b>, <b>epifora</b>, <b>anadiplosi</b> e <b>iterazione</b>: dove sta la parola ripetuta?"],
      ["A5", "Che differenza c'è tra <b>rima</b>, <b>assonanza</b> e <b>consonanza</b>?"],
      ["A6", "Vero o falso? Correggi le frasi false."],
      ["", "a) L'anadiplosi è una parola ripetuta due volte di fila. &nbsp; b) Nell'onomatopea normalizzata la parola ha un significato proprio. &nbsp; c) Il polisindeto unisce gli elementi solo con le virgole. &nbsp; d) La sinestesia accosta parole di sfere sensoriali diverse."],
      ["", "e) Il chiasmo ha lo schema ABAB. &nbsp; f) La litote afferma qualcosa negando il contrario. &nbsp; g) Nella preterizione il discorso si interrompe davvero. &nbsp; h) L'enjambement è una figura di posizione."],
      ["A7", "Scrivi una frase tua con un'<b>iperbole</b>, una con una <b>perifrasi</b>, una con un <b>climax</b> ascendente."],
    ] },

    { t: "sez", testo: "B · Riconosci la figura", nota: "Scrivi il nome della figura (a volte sono due, indicate da «2 figure») e spiega in una riga l'effetto." },
    { t: "es", col: 1, righe: B.map(([num, cit, dove, , , due]) => [num, `${cit} <small style="color:#555">(${dove})</small>${due ? " · <b>2 figure</b>" : ""}`]) },

    { t: "sez", testo: "C · Analisi di un brano", nota: "Per ogni brano trova <b>almeno 5 figure</b>: nome + citazione con il verso + effetto." },
    ...BRANI.map(brano),

    { t: "sez", testo: "D · Domande come quelle del libro" },
    { t: "es", col: 1, righe: [
      ["D1", "<i>L'infinito</i>, vv. 13-15: l'idea di infinito è rappresentata con una figura di significato. Quale? Individua le parole che ne fanno parte."],
      ["D2", "Nella <i>Pioggia nel pineto</i> «Ascolta, ascolta» (v. 65) è un'iterazione. Ce n'è un'altra, ripetuta in due punti del testo: quale?"],
      ["D3", "<i>Il sabato del villaggio</i>, vv. 43-51: a chi si rivolge il poeta? Come si chiama la figura e che effetto crea rispetto al resto della poesia?"],
      ["D4", "<i>Dialogo della Natura e di un Islandese</i>: «ora c'insidii ora ci minacci ora ci assalti ora ci pungi ora ci percuoti ora ci laceri». Quali figure riconosci?"],
      ["D5 ★", "Leopardi chiama «metafora ardita» l'espressione «Spettacol molle» (<i>Ultimo canto di Saffo</i>, v. 7): «perché dunque si può trasportare una voce dal palato agli occhi, e dal tatto agli occhi non si potrà?». Quale figura è, più precisamente?"],
      ["D6 ★", "Confronta i vv. 5-6 e 13-14 di <i>X agosto</i>: quale figura lega la rondine e il padre? Che cosa vuole dire Pascoli?"],
    ] },
  ],
};
