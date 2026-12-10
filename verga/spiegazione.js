// Spiegazione completa di Italiano su Naturalismo, Verismo e Giovanni Verga (libro «Una grande esperienza di sé» vol. 3,
// cap. 3-4, pp. 80-217) + appunti Saber 1, 2, 7, 13 ottobre. Dalla radice del repo:
// node genera_doc.js verga/spiegazione.js ~/Documenti/Scuola/Fonti/Italiano/Spiegazioni/Spiegazione_verga.pdf
const parti = ["./a_naturalismo", "./b_vita", "./c_poetica", "./d_testi_poetica", "./e_zola_verga", "./f_malpelo", "./g_lupa", "./h_malavoglia", "./i_malavoglia_testi", "./l_roba", "./m_gesualdo", "./n_appunti"];

module.exports = {
  titolo: "Italiano · Naturalismo, Verismo e Giovanni Verga",
  blocchi: [
    { t: "titolo", testo: "Naturalismo, Verismo e Giovanni Verga", sotto: "Spiegazione completa dal libro (pp. 80-217) e dagli appunti di classe · parafrasi parola per parola nel docx «Leopardi e Verga - parafrasi commento figure»" },
    ...parti.flatMap((p) => require(p)),
  ],
};
