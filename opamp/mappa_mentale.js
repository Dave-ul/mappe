// Mappa mentale sull'amplificatore operazionale nello stile ad albero (A4 verticale, nero + blu): unisce il
// contenuto di contenuto_mappa.js e la vecchia mappa mentale orizzontale (campi lato/colore non più usati).
// Niente dimostrazioni né esempi: formule, parole chiave e catene di passi. Dalla radice del repo:
// node genera_albero.js opamp ~/Documenti/Scuola/Mappe/Elettronica/Mappa_amplificatore_operazionale.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Amplificatore operazionale<br><small>base e configurazioni</small>",
    rami: [
      { n: 2, h: "Modello e CCV", forma: "riquadro", foglie: [
        { t: "$v_o=A_{OL}(v_+-v_-)$" },
        { l: "ideale:", t: "$A_{OL}=\\infty$, $R_i=\\infty$, $R_o=0$" },
        { l: "CCV:", t: "$v_+=v_-$, $i_+=i_-=0$" },
        { t: "vale con retroazione negativa e $|v_o|<V_{sat}$" },
      ] },
      { n: 3, h: "Metodo", forma: "catena", foglie: [
        { t: "CCV" }, { t: "Ohm" }, { t: "$\\sum i=0$ su $v_-$" }, { t: "$v_o$" },
        { t: "più ingressi: sovrapposizione" },
      ] },
      { n: 5, h: "Non invertente (N)", img: "non_invertente", alto: 18, foglie: [
        { t: "$G=1+\\frac{R_2}{R_1}$, in fase" },
        { t: "$G\\geq1$; $R_2$ va dall'<b>uscita</b> al $-$" },
        { l: "Buffer", t: "$v_o=v_i$, adatta l'impedenza", img: "buffer", alto: 16 },
        { l: "Sommatore non invertente", t: "$v_o=\\frac{v_a+v_b}{2}\\left(1+\\frac{R_2}{R_1}\\right)$", img: "sommatore_non_inv", alto: 19 },
      ] },
      { n: 6, h: "Invertente (I)", img: "invertente", alto: 18, foglie: [
        { t: "$G=-\\frac{R_2}{R_1}$, $R_i=R_1$" },
        { t: "$v_-=0$: <b>massa virtuale</b>; $|v_i|_{max}=\\frac{V_{sat}}{|G|}$" },
        { l: "Sommatore invertente", t: "$v_o=-R_2\\left(\\frac{v_a}{R_{1a}}+\\frac{v_b}{R_{1b}}\\right)$", img: "sommatore_inv", alto: 19 },
        { l: "Corrente → tensione", t: "$v_o=-R\\,i_i$", img: "corrente_tensione", alto: 17 },
      ] },
      { n: 7, h: "Differenziale", da: "I + N", img: "differenziale", alto: 21, foglie: [
        { t: "$v_o=\\frac{R_2}{R_1}(v_{i+}-v_{i-})$" },
        { t: "amplifica la <b>differenza</b>; resistenze uguali a coppie" },
      ] },
      { n: 1, h: "Terminali e 741", foglie: [
        { t: "$-$ invertente ($v_-$), $+$ non invertente ($v_+$), uscita $v_o$, $\\pm V_{CC}$" },
        { t: "$v_d=v_+-v_-$" },
        { t: tab(["", "741", "ideale"], [
          ["$A_{OL}$", "$2\\cdot10^5$", "$\\infty$"],
          ["$R_i$", "2 MΩ", "$\\infty$"],
          ["$R_o$", "75 Ω (appunti ~10 Ω)", "0"],
        ]) },
        { t: "$A_{OL}=\\infty$ → serve la <b>retroazione negativa</b>; $R_i=\\infty$ → ingressi senza corrente; $R_o=0$ → $v_o$ non dipende dal carico" },
      ] },
      { n: 4, h: "Comparatore (anello aperto)", foglie: [
        { t: "anello aperto: comparatore, $\\pm V_{sat}$" },
        { t: "$V_{sat}\\approx V_{CC}-(1\\div2)$ V" },
        { t: "$v_+>v_-$ → $+V_{sat}$; &nbsp;$v_+<v_-$ → $-V_{sat}$" },
        { t: "soglia sul $-$ da un trimmer (partitore)" },
      ] },
      { n: 8, h: "Più ingressi", foglie: [
        { t: "invertente, $n$ ingressi: $v_o=-R_2\\sum\\frac{v_k}{R_{1k}}$; tutte $R$ → $v_o=-(v_a+v_b)$" },
        { t: "non invertente, $n$ ingressi: $v_o=\\frac{v_1+\\dots+v_n}{n}\\left(1+\\frac{R_2}{R_1}\\right)$" },
      ] },
      { n: 9, h: "Richiami", foglie: [
        { t: "$v=R\\,i$; &nbsp;$\\sum i_{entranti}=\\sum i_{uscenti}$; &nbsp;$G=\\frac{v_o}{v_i}$" },
        { t: "partitore $v_{R_1}=v\\frac{R_1}{R_1+R_2}$ se dal centro non esce corrente" },
        { t: "sovrapposizione: un ingresso alla volta, gli altri a 0 V, poi sommo" },
      ] },
    ],
  },
  {
    centro: "Operazionale reale e convertitori V → I<br><small>retro</small>",
    rami: [
      { n: 1, h: "V → I, carico fuori massa", da: "N", img: "vi_fuori_massa", alto: 25, foglie: [
        { t: "$i_L=\\frac{v_i}{R_1}$, non dipende da $R_L$" },
        { t: "$|v_i|<V_{sat}\\frac{R_1}{R_1+R_L}$" },
      ] },
      { n: 2, h: "V → I, carico a massa", img: "vi_a_massa", alto: 27, foglie: [
        { t: "$i_L=\\frac{v_i-v}{R_1}$" },
        { t: "$R_1$ e $R_2$ uguali a coppie" },
        { l: "$C$ a massa:", t: "$i_L=\\frac{v_i}{R_1}$" },
      ] },
      { n: 3, h: "Offset", da: "N", foglie: [
        { t: "$V_{oo}=V_{os}\\left(1+\\frac{R_2}{R_1}\\right)$" },
        { t: "si riduce limitando $\\frac{R_2}{R_1}$" },
        { t: "$V_{os}$: da μV a qualche mV" },
      ] },
      { n: 4, h: "Slew rate", foglie: [
        { t: "$SR=\\frac{\\Delta V_o}{\\Delta t}$ [V/μs]" },
        { t: "$f_{max}=\\frac{SR}{2\\pi V_{OM}}$, oltre: distorce" },
      ] },
      { n: 5, h: "Guadagno-banda", img: "gbp", alto: 24, foglie: [
        { t: "$A_{OL}f_H=G_1f_{H1}=f_T$" },
        { t: "meno guadagno, più banda" },
      ] },
      { n: 8, h: "$R_{out}$ e CMRR", foglie: [
        { t: "$R_{out}=\\frac{R_o}{A_{OL}}\\left(1+\\frac{R_2}{R_1}\\right)$ (anello chiuso)" },
        { t: "$v_{CM}=\\frac{v_++v_-}{2}$, &nbsp;$G_{CM}=\\frac{v_o}{v_{CM}}$" },
        { t: "$CMRR=\\frac{A_{OL}}{G_{CM}}$, &nbsp;$CMRR_{dB}=20\\log_{10}\\frac{A_{OL}}{G_{CM}}$" },
      ] },
      { n: 9, h: "Ancora su offset, SR, GBP", foglie: [
        { t: "$V_{os}$ sta dentro il $+$: $1+\\frac{R_2}{R_1}$ anche nell'invertente" },
        { t: "$SR=\\frac{dv_o}{dt}=2\\pi f\\,V_{OM}$ (pendenza massima del seno)" },
        { t: "$GBP=A_{OL}\\cdot B=f_T$" },
      ] },
      { n: 6, h: "Da ricordare per ogni circuito", forma: "confronto", colonne: [
        { h: "non invertente", foglie: [{ t: "in fase, $R_i=\\infty$" }, { t: "sommatore = <b>media</b> × $G$" }] },
        { h: "invertente", foglie: [{ t: "sfasato di <b>180°</b>, $R_i=R_1$" }, { t: "sommatore = somma pesata" }] },
      ] },
      { n: 7, h: "Parametri reali: valori tipici", largo: true, foglie: [
        { t: tab(["parametro", "che cos'è", "tipico"], [
          ["$R_i$", "tra i due ingressi, anello aperto", "MΩ (BJT), quasi ∞ (FET)"],
          ["$V_{os}$", "da applicare agli ingressi per avere $v_o=0$", "decine di μV ÷ mV"],
          ["$V_{OM}$", "massima $v_o$ senza saturare né distorcere", "1÷2 V sotto $V_{CC}$"],
          ["$R_o$", "vista dall'uscita, anello aperto", "decine di Ω (~10 Ω)"],
          ["$I_{cc}$", "massima corrente d'uscita al carico", "decine di mA (~10 mA)"],
          ["$A_{OL}$", "guadagno in catena aperta", "$10^5$ e oltre"],
          ["$SR$", "massima velocità di $v_o$, ingresso a onda quadra", "741: 0,5 V/μs"],
          ["$f_T$", "frequenza a cui $A_{OL}=1$", "MHz"],
          ["$CMRR$", "guadagno differenziale / di modo comune", "~100 dB"],
          ["$GBP$", "guadagno × banda, costante", "741: 1 MHz"],
        ]) },
      ] },
    ],
  },
];

facciate.legenda = "⇐ si collega a";
module.exports = facciate;
