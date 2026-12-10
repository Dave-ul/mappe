// Spiegazione completa di Giacomo Leopardi: vita, pensiero, Canti, Operette e testi fatti in classe.
// Dalla radice del repo: node genera_doc.js leopardi/spiegazione.js ~/Documenti/Scuola/Fonti/Italiano/Spiegazioni/Spiegazione_leopardi.pdf
const parti = ["./a_vita", "./b_pensiero", "./c_canti", "./d_infinito", "./e_silvia", "./f_sabato", "./g_canto_notturno",
  "./h_se_stesso", "./i_operette", "./l_islandese_venditore", "./m_appunti"];

module.exports = {
  titolo: "Italiano · Giacomo Leopardi",
  blocchi: [
    { t: "titolo", testo: "Giacomo Leopardi: vita, pensiero, Canti e Operette morali",
      sotto: "Spiegazione completa dal libro (pp. 3-163) e dagli appunti di classe · parafrasi parola per parola nel docx «Leopardi e Verga - parafrasi commento figure»" },
    ...parti.flatMap((p) => require(p)),
  ],
};
