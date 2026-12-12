// Spiegazione completa di Storia: cap. 1, 4 e 5 di "Noi di ieri, noi di domani" vol. 3 (Zanichelli),
// pp. 2-29, 104-141, 142-165; appunti Saber 28/9 e 30/9/2026; quaderno fotografato il 12/12 (Fonti/Storia/Appunti/Quaderno (foto 2026-12-12)), già tutto coperto, errori segnalati in riquadri «occhio».
// Ogni capitolo sta in più file; qui si mettono insieme. Generare dalla radice del repo con:
//   node genera_doc.js storia-1-4-5/spiegazione.js ~/Documenti/Scuola/Fonti/Storia/Spiegazioni/Spiegazione_belle_epoque_guerra_rivoluzione_russa.pdf
const parti = ["./cap1a", "./cap1b", "./cap4a", "./cap4b", "./cap4c", "./cap4d", "./cap4e", "./cap5a", "./cap5b"];

// Nei file dei capitoli le due colonne possono essere testo semplice: qui diventano blocchi "p".
const colonna = (c) => (Array.isArray(c) ? c : [{ t: "p", testo: c }]);
const colonne = (b) => (b.t === "due" ? { ...b, sx: colonna(b.sx), dx: colonna(b.dx) } : b);

module.exports = {
  titolo: "Storia · Belle époque, Prima guerra mondiale, Rivoluzione russa",
  blocchi: [
    { t: "titolo", testo: "La belle époque, la Prima guerra mondiale, la Rivoluzione russa",
      sotto: "spiegazione completa dal libro (cap. 1, 4, 5) e dagli appunti · riquadri gialli = detto semplice e appunti di classe · bordo spesso = da sapere · tratteggio = occhio" },
    ...parti.flatMap((p) => require(p)).map(colonne),
  ],
};
