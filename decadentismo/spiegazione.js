// Spiegazione completa: Decadentismo (Baudelaire e Simbolismo, Decadentismo europeo), Pascoli, D'Annunzio.
// Libro "Una grande esperienza di sé" vol. 5 (Sanoma), cap. 6-9, pp. 249-480; appunti Saber 27/10-13/11/2026.
// Ogni capitolo sta nel suo file; qui si mettono insieme. Generare con:
//   node genera_doc.js decadentismo/spiegazione.js ~/Documenti/Scuola/Fonti/Italiano/Spiegazioni/Spiegazione_decadentismo_pascoli_dannunzio.pdf
const parti = ["./cap6_simbolismo", "./cap7_decadentismo", "./cap8_pascoli", "./cap9_dannunzio"]
  .filter((p) => { try { require.resolve(p); return true; } catch { return false; } });

module.exports = {
  titolo: "Italiano · Decadentismo, Pascoli, D'Annunzio",
  blocchi: [
    { t: "titolo", testo: "Il Decadentismo: dalle radici francesi a Pascoli e D'Annunzio",
      sotto: "spiegazione completa dal libro (cap. 6-9) e dagli appunti · riquadri gialli = detto semplice · bordo spesso = da sapere" },
    ...parti.flatMap((p) => require(p)),
  ],
};
