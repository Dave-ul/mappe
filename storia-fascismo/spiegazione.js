// Spiegazione completa di Storia per l'interrogazione del 14/12/2026: cap. 7, 8 e 9 di
// "Noi di ieri, noi di domani" vol. 3 (Zanichelli), pp. 192-217, 231-255, 256-287; appunti Saber 29/10 e 12/11/2026; quaderno fotografato il 12/12 (Fonti/Storia/Appunti/Quaderno (foto 2026-12-12)), già tutto coperto, errori segnalati in riquadri «occhio».
// Ogni capitolo sta nel suo file; qui si mettono insieme. Generare dalla radice del repo con:
//   node genera_doc.js storia-fascismo/spiegazione.js ~/Documenti/Scuola/Fonti/Storia/Spiegazioni/Spiegazione_dopoguerra_crisi29_regime_fascista.pdf
const parti = ["./cap7_dopoguerra_fascismo", "./cap8_crisi_1929", "./cap9_regime_fascista"]
  .filter((p) => { try { require.resolve(p); return true; } catch { return false; } });

module.exports = {
  titolo: "Storia · Dopoguerra, crisi del '29, regime fascista",
  blocchi: [
    { t: "titolo", testo: "L'Italia dal dopoguerra al fascismo, la crisi del 1929, il regime fascista",
      sotto: "spiegazione completa dal libro (cap. 7-9) e dagli appunti · riquadri gialli = detto semplice e appunti di classe · bordo spesso = da sapere · tratteggio = occhio" },
    ...parti.flatMap((p) => require(p)),
  ],
};
