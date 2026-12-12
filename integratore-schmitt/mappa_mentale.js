// Mappa d'esame di integratore, derivatore, comparatori, trigger di Schmitt e limitatori (A4 verticale, nero + blu,
// forme miste), dalle formule e dai concetti della spiegazione (inventario.tsv), senza esempi numerici né dimostrazioni.
// Figure: copie nero e blu (img/m_*.svg) di quelle della spiegazione.
// Dalla radice del repo: node genera_albero.js integratore-schmitt ~/Documenti/Scuola/Mappe/Elettronica/Mappa_trigger_derivatore_integratore.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Op-amp lineari con condensatore<br><small>integratore · derivatore · limitati e non limitati</small>",
    rami: [
      { n: 1, h: "Integratore", img: "m_integratore.svg", alto: 21, forma: "riquadro", foglie: [
        { t: "$v_o(t)=-\\frac{1}{RC}\\int v_i\\,dt$" },
        { t: "$G(s)=-\\frac{1}{sRC}$ &nbsp; $G(j\\omega)=-\\frac{1}{j\\omega RC}$" },
        { t: "C inizialmente scarico" },
      ] },
      { n: 2, h: "Integratore: segnali", foglie: [
        { t: tab(["ingresso", "uscita"], [
          ["continua $V_i$", "rampa $-\\frac{V_i}{RC}t$"],
          ["quadra", "triangolare"],
          ["coseno", "seno: ritardo di ¼ di periodo (90°)"],
        ]) },
        { t: "uscita ∝ <b>area</b> sottesa dall'ingresso" },
        { t: "corrente costante $V_i/R$ tutta in C (massa virtuale)" },
        { t: "C già carico: $V_C$ anche in uscita" },
        { t: "usi: calcolo analogico, quadra → triangolare" },
        { t: "⇐ si collega a dividere per $s$ = integrare" },
      ] },
      { n: 3, h: "Non limitato: problema", forma: "catena", foglie: [
        { t: "$\\omega=0$: guadagno ∞" }, { t: "valor medio, offset, polarizzazione" }, { t: "caricano C" }, { t: "<b>saturazione</b>" },
      ] },
      { n: 4, h: "Integratore limitato", img: "m_integratore_limitato.svg", alto: 22, foglie: [
        { t: "$R_P$ in parallelo a C" },
        { t: "$G(j\\omega)=-\\frac{R_P}{R}\\cdot\\frac{1}{1+j\\omega R_PC}$" },
        { t: "$\\omega_t=\\frac{1}{R_PC}$ &nbsp; $f_t=\\frac{1}{2\\pi R_PC}$" },
        { t: "in continua: $-\\frac{R_P}{R}$ · passa basso del 1° ordine" },
        { t: "integra davvero per $\\omega>10\\,\\omega_t$" },
      ] },
      { n: 5, h: "Bode integratore", img: "m_bode_integratore.svg", alto: 28, forma: "confronto", colonne: [
        { h: "non limitato", foglie: [{ t: "polo nell'origine" }, { t: "−20 dB/dec" }, { t: "fase +90° costante" }] },
        { h: "limitato", foglie: [{ t: "polo in $1/(R_PC)$" }, { t: "quota $20\\log\\frac{R_P}{R}$" }, { t: "fase +180° → +90° in 2 decadi" }] },
      ] },
      { n: 6, h: "Derivatore", img: "m_derivatore.svg", alto: 21, forma: "riquadro", foglie: [
        { t: "$v_o=-RC\\,\\frac{dv_i}{dt}$" },
        { t: "$G(s)=-sRC$ &nbsp; $G(j\\omega)=-j\\omega RC$" },
        { t: "guadagno cresce con la frequenza" },
      ] },
      { n: 7, h: "Derivatore: segnali", foglie: [
        { t: tab(["ingresso", "uscita"], [
          ["rampa", "costante"],
          ["triangolare", "quadra"],
          ["quadra", "impulsi"],
          ["seno", "coseno"],
        ]) },
        { t: "uscita ∝ <b>pendenza</b> (velocità di variazione)" },
        { t: "⇐ si collega a moltiplicare per $s$ = derivare" },
      ] },
      { n: 8, h: "Non limitato: problema", forma: "catena", foglie: [
        { t: "alta frequenza: guadagno ∞" }, { t: "<b>rumore</b> e disturbi amplificati" },
      ] },
      { n: 9, h: "Derivatore limitato", img: "m_derivatore_limitato.svg", alto: 21, foglie: [
        { t: "$R_S$ in serie a C" },
        { t: "$G(j\\omega)=-\\frac{j\\omega RC}{1+j\\omega R_SC}$" },
        { t: "$\\omega_t=\\frac{1}{R_SC}$ · alta frequenza: $-\\frac{R}{R_S}$" },
        { t: "passa alto del 1° ordine · deriva per $\\omega<\\omega_t/10$" },
      ] },
    ],
  },
  {
    centro: "Bode del derivatore · op-amp non lineari<br><small>comparatori · finestra · LM339</small>",
    rami: [
      { n: 10, h: "Bode derivatore", img: "m_bode_derivatore.svg", alto: 28, forma: "confronto", colonne: [
        { h: "non limitato", foglie: [{ t: "zero nell'origine" }, { t: "+20 dB/dec" }, { t: "fase −90°" }] },
        { h: "limitato", foglie: [{ t: "+ polo in $1/(R_SC)$" }, { t: "quota $20\\log\\frac{R}{R_S}$" }, { t: "fase −90° → −180° in 2 decadi" }] },
      ] },
      { n: 11, h: "Usi del derivatore", forma: "gruppo", foglie: [
        { t: "calcolo analogico" }, { t: "triangolare → rettangolare" },
      ] },
      { n: 12, h: "Circuiti non lineari", forma: "riquadro", foglie: [
        { t: "anello aperto o retroazione <b>positiva</b>" },
        { t: "uscita solo $\\pm V_{sat}$" },
        { t: "niente cortocircuito virtuale" },
      ] },
      { n: 13, h: "Comparatore a una soglia", img: "m_comparatore.svg", alto: 26, foglie: [
        { t: "$v_d=v^+-v^->0\\to+V_{sat}$ · $v_d<0\\to-V_{sat}$" },
        { t: "$V_{REF}$ su un ingresso: dice se $v_i$ l'ha superata" },
        { t: "squadra segnali con fronti poco ripidi" },
      ] },
      { n: 14, h: "Caratteristica", img: "m_comparatore_car.svg", alto: 26, foglie: [
        { t: "gradino in $v_i=V_{REF}$" },
      ] },
      { n: 15, h: "Come fare $V_{REF}$", forma: "gruppo", foglie: [
        { t: "generatore" }, { t: "partitore" }, { t: "potenziometro" }, { t: "Zener" }, { t: "riferimenti integrati" }, { t: "altra tensione variabile" },
      ] },
      { n: 16, h: "Op-amp come comparatore: limiti", foglie: [
        { t: "corrente d'uscita bassa → <b>buffer</b>" },
        { t: "<b>slew rate</b> lento: fronti lenti" },
        { t: "livelli = tensioni di saturazione" },
        { t: "→ comparatori integrati: solo in saturazione, mai lineari" },
      ] },
      { n: 17, h: "LM339", foglie: [
        { t: "4 comparatori, uscita <b>open collector</b>" },
        { t: "$R_{pull-up}$ 200÷2000 Ω verso la logica (es. 5 V TTL)" },
        { t: "$I_{sink}$ 16 mA · $V_{CC}\\le18$ V duale, $\\le36$ V singola" },
        { t: "uscita bassa: $V_{CE,sat}\\approx0{,}2$ V" },
      ] },
      { n: 18, h: "Comparatore a finestra", img: "m_finestra.svg", alto: 34, largo: true, foglie: [
        { t: tab(["$v_i$", "uscita"], [
          ["$V_{TL}<v_i<V_{TH}$", "ALTA (pull-up, 5 V)"],
          ["fuori dalla finestra", "BASSA (0,2 V)"],
        ]) },
        { t: "2 comparatori LM339, uscite insieme sul pull-up: <b>WIRED-AND</b> · soglie con partitori da $V_{CC}$" },
      ] },
      { n: 19, h: "Difetti a una soglia", forma: "catena", largo: true, foglie: [
        { t: "disturbo vicino alla soglia" }, { t: "<b>commutazioni multiple</b>" }, { t: "e tempi di transizione legati alla velocità dell'ingresso" }, { t: "→ isteresi" },
      ] },
    ],
  },
  {
    centro: "Trigger di Schmitt e limitatori<br><small>comparatore con isteresi · 4 tipi · Zener</small>",
    rami: [
      { n: 20, h: "Trigger di Schmitt", forma: "riquadro", largo: true, foglie: [
        { t: "reazione <b>positiva</b> (partitore verso +) → 2 soglie $V_{T+}$, $V_{T-}$" },
        { t: "$V_H=V_{T+}-V_{T-}$ &nbsp;&nbsp; disturbo $<V_H$ → nessuna commutazione multipla" },
        { t: "salendo commuta a $V_{T+}$, torna solo a $V_{T-}$ · tempi di commutazione: solo dell'op-amp" },
      ] },
      { n: 21, h: "I 4 tipi", largo: true, foglie: [
        { t: tab(["tipo", "soglie", "isteresi", "centro"], [
          ["invertente simmetrico", "$V_{T\\pm}=\\pm V_{sat}\\frac{R_1}{R_1+R_2}$", "$V_H=2V_{sat}\\frac{R_1}{R_1+R_2}$", "0"],
          ["invertente con $V_R$", "$V_{T\\pm}=\\frac{V_RR_2\\pm V_{sat}R_1}{R_1+R_2}$", "come sopra", "$V_{TM}=V_R\\frac{R_2}{R_1+R_2}$"],
          ["non invertente simmetrico", "$V_{T\\pm}=\\pm V_{sat}\\frac{R_1}{R_2}$", "$V_H=2V_{sat}\\frac{R_1}{R_2}$", "0"],
          ["non invertente con $V_R$ sul −", "$V_{TM}\\pm\\frac{V_H}{2}$", "come sopra", "$V_{TM}=V_R\\left(1+\\frac{R_1}{R_2}\\right)$"],
        ]) },
      ] },
      { n: 22, h: "Invertente", img: "m_schmitt_inv.svg", alto: 26, foglie: [
        { t: "$v_i$ sul −, $R_2$ uscita → +, $R_1$ + → massa (o $V_R$)", img: "m_car_inv.svg", alto: 26 },
        { t: "sopra $V_{T+}$: uscita $-V_{sat}$" },
      ] },
      { n: 23, h: "Non invertente", img: "m_schmitt_noninv.svg", alto: 26, foglie: [
        { t: "$v_i$ → $R_1$ → +, $R_2$ + → uscita, − a massa (o $V_R$)", img: "m_car_noninv.svg", alto: 26 },
        { t: "sopra $V_{T+}$: uscita $+V_{sat}$" },
      ] },
      { n: 24, h: "$V_R$ con partitore", img: "m_schmitt_inv_vr.svg", alto: 26, foglie: [
        { t: "invertente: $V_R$ su $R_1$ · non invertente: $V_R$ sul −", img: "m_schmitt_noninv_vr.svg", alto: 24 },
        { t: "Thévenin: $V_R=V_{CC}\\frac{R_1''}{R_1'+R_1''}$ &nbsp; $R_1=R_1'\\parallel R_1''$" },
        { t: "$R_1\\ll R_2$: isteresi piccola, $V_{TM}\\approx V_R$" },
        { t: "non invertente: soglia da sovrapposizione su $v^+$" },
      ] },
      { n: 25, h: "Limitatori", foglie: [
        { t: "1 soglia: invertente con Zener + diodo in parallelo a $R_2$" },
        { t: "$|v_o|<V_Z+V_F$: $v_o=-v_i\\frac{R_2}{R_1}$" },
        { t: "altrimenti $V_o=V_Z+V_F$ &nbsp; $V_F\\approx0{,}7$ V" },
        { t: "2 soglie: due Zener in serie, opposti" },
        { t: "limiti: conduzione graduale, livelli fissati dagli Zener, no piccoli segnali" },
      ] },
    ],
  },
];
