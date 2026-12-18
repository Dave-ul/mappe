// Mappa d'esame di integratore, derivatore, comparatori, trigger di Schmitt e limitatori (A4 verticale, nero + blu,
// forme miste), dalle formule e dai concetti della spiegazione (inventario.tsv), senza esempi numerici né dimostrazioni.
// Corretta il 2026-12-14 secondo le correzioni a mano della prof (Scaricati/correzione mappe elettronica.pdf).
// Figure: copie nero e blu (img/m_*.svg) di quelle della spiegazione.
// Dalla radice del repo: node genera_albero.js integratore-schmitt ~/Documenti/Scuola/Mappe/Elettronica/Mappa_trigger_derivatore_integratore.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Op-amp lineari con condensatore<br><small>integratore · derivatore · limitati e non limitati</small>",
    rami: [
      { n: 1, h: "Integratore non limitato", img: "m_integratore.svg", alto: 21, forma: "riquadro", foglie: [
        { t: "$v_o(t)=-\\frac{1}{RC}\\int v_i\\,dt$" },
        { t: "$G(s)=-\\frac{1}{sRC}$" },
        { t: "C inizialmente scarico" },
      ] },
      { n: 2, h: "Integratore: segnali", foglie: [
        { t: tab(["ingresso", "uscita"], [
          ["continua $V_i$", "rampa $v_o=-\\frac{V_i}{RC}t$"],
          ["rettangolare", "triangolare"],
          ["coseno", "seno: ritardo di ¼ di periodo (90°)"],
        ]) },
        { t: "uscita ∝ <b>area</b> sottesa dall'ingresso" },
      ] },
      { n: 3, h: "Non limitato: problema", forma: "catena", foglie: [
        { t: "$\\omega=0$: guadagno ∞" }, { t: "<b>saturazione</b>" }, { t: "ridurre il guadagno alle basse frequenze" },
      ] },
      { n: 4, h: "Integratore limitato", img: "m_integratore_limitato.svg", alto: 22, foglie: [
        { t: "$R_P\\parallel C$" },
        { t: "$G(j\\omega)=-\\frac{R_P}{R}\\cdot\\frac{1}{1+j\\omega R_PC}$" },
        { t: "$\\omega_t=\\frac{1}{R_PC}$" },
        { t: "<b>filtro</b> passa basso del 1° ordine" },
      ] },
      { n: 5, h: "Integratore: diagramma di Bode", img: "m_bode_integratore.svg", alto: 28, foglie: [] },
      { n: 6, h: "Usi dell'integratore", forma: "gruppo", foglie: [
        { t: "calcolo analogico" }, { t: "rettangolare → triangolare" }, { t: "filtro passa basso" },
      ] },
      { n: 7, h: "Derivatore non limitato", img: "m_derivatore.svg", alto: 21, forma: "riquadro", foglie: [
        { t: "$v_o=-RC\\,\\frac{dv_i}{dt}$" },
        { t: "$G(s)=-sRC$" },
        { t: "guadagno cresce con la frequenza" },
      ] },
      { n: 8, h: "Derivatore: segnali", foglie: [
        { t: tab(["ingresso", "uscita"], [
          ["rampa", "continua"],
          ["rettangolare", "impulsi"],
        ]) },
      ] },
      { n: 9, h: "Non limitato: problema", forma: "catena", foglie: [
        { t: "alta frequenza: guadagno ∞" }, { t: "<b>rumore</b> e disturbi amplificati" },
      ] },
      { n: 10, h: "Derivatore limitato", img: "m_derivatore_limitato.svg", alto: 21, foglie: [
        { t: "$R_S$ in serie a C" },
        { t: "$G(j\\omega)=-\\frac{j\\omega RC}{1+j\\omega R_SC}$" },
        { t: "$\\omega_t=\\frac{1}{R_SC}$" },
        { t: "<b>filtro</b> passa alto del 1° ordine" },
      ] },
    ],
  },
  {
    centro: "Bode del derivatore · op-amp non lineari<br><small>comparatori · trigger di Schmitt · 4 tipi</small>",
    rami: [
      { n: 11, h: "Derivatore: diagramma di Bode", img: "m_bode_derivatore.svg", alto: 28, foglie: [] },
      { n: 12, h: "Usi del derivatore", forma: "gruppo", foglie: [
        { t: "calcolo analogico" }, { t: "rettangolari → triangolari" },
      ] },
      { n: 13, h: "Circuiti non lineari", forma: "riquadro", foglie: [
        { t: "anello aperto" },
      ] },
      { n: 14, h: "Comparatore a una soglia", img: "m_comparatore.svg", alto: 26, foglie: [
        { t: "$v_d=v^+-v^->0\\to+V_{sat}$ · $v_d<0\\to-V_{sat}$" },
        { t: "squadra segnali con fronti poco ripidi" },
      ] },
      { n: 15, h: "Caratteristica", img: "m_comparatore_car.svg", alto: 26, foglie: [
        { t: "gradino in $v_i=V_{REF}$" },
      ] },
      { n: 16, h: "Come fare $V_{REF}$", forma: "gruppo", foglie: [
        { t: "generatore" }, { t: "partitore" }, { t: "potenziometro" }, { t: "Zener" },
      ] },
      { n: 17, h: "Op-amp come comparatore: limiti", foglie: [
        { t: "corrente d'uscita bassa → <b>buffer</b>" },
        { t: "<b>slew rate</b> lento: fronti lenti" },
        { t: "livelli = tensioni di saturazione" },
        { t: "→ comparatori integrati: solo in saturazione, mai lineari" },
      ] },
      { n: 18, h: "Difetti a una soglia", forma: "catena", largo: true, foglie: [
        { t: "disturbo vicino alla soglia" }, { t: "<b>commutazioni multiple</b>" }, { t: "e tempi di transizione legati alla velocità dell'ingresso" }, { t: "→ isteresi" },
      ] },
      { n: 19, h: "Trigger di Schmitt", forma: "riquadro", largo: true, foglie: [
        { t: "reazione <b>positiva</b> (partitore verso +) → 2 soglie $V_{T+}$, $V_{T-}$" },
        { t: "$V_H=V_{T+}-V_{T-}$ &nbsp;&nbsp; disturbo $<V_H$ → nessuna commutazione multipla" },
        { t: "salendo commuta a $V_{T+}$, torna solo a $V_{T-}$ · tempi di commutazione: solo dell'op-amp" },
      ] },
      { n: 20, h: "I 4 tipi", largo: true, foglie: [
        { t: tab(["tipo", "soglie", "isteresi", "valor medio"], [
          ["invertente a soglie simmetriche", "$V_{T\\pm}=\\pm V_{sat}\\frac{R_1}{R_1+R_2}$", "$V_H=2V_{sat}\\frac{R_1}{R_1+R_2}$", "0"],
          ["invertente a soglie non simmetriche", "$V_{T\\pm}=\\frac{V_RR_2\\pm V_{sat}R_1}{R_1+R_2}$", "↓", "$V_{TM}=V_R\\frac{R_2}{R_1+R_2}$"],
          ["non invertente a soglie simmetriche", "$V_{T\\pm}=\\pm V_{sat}\\frac{R_1}{R_2}$", "$V_H=2V_{sat}\\frac{R_1}{R_2}$", "0"],
          ["non invertente a soglie non simmetriche ($V_R$ sul −)", "$V_{TM}\\pm\\frac{V_H}{2}$<br>solo se $\\pm V_{sat}$ simmetriche", "↓", "$V_{TM}=V_R\\left(1+\\frac{R_1}{R_2}\\right)$"],
        ]) },
      ] },
    ],
  },
  {
    centro: "Trigger di Schmitt: circuiti · limitatori<br><small>soglie simmetriche e non simmetriche · Zener</small>",
    rami: [
      { n: 21, h: "Invertente a soglie simmetriche", img: "m_schmitt_inv.svg", alto: 26, foglie: [
        { t: "", img: "m_car_inv.svg", alto: 26 },
      ] },
      { n: 22, h: "Non invertente a soglie simmetriche", img: "m_schmitt_noninv.svg", alto: 26, foglie: [
        { t: "", img: "m_car_noninv.svg", alto: 26 },
      ] },
      { n: 23, h: "Invertente a soglie non simmetriche", img: "m_schmitt_inv_vr.svg", alto: 26, foglie: [] },
      { n: 24, h: "Non invertente a soglie non simmetriche", img: "m_schmitt_noninv_vr.svg", alto: 24, foglie: [] },
      { n: 25, h: "Limitatori", largo: true, forma: "confronto", colonne: [
        { h: "a una soglia", foglie: [
          { t: "Zener + diodo opposti in parallelo a $R_2$", img: "m_limitatore_1.svg", alto: 26 },
          { t: "uscita tagliata a $V_Z+V_F$ &nbsp; $V_F\\approx0{,}7$ V", img: "m_onde_limitatore_1.svg", alto: 22 },
        ] },
        { h: "a due soglie", foglie: [
          { t: "due Zener opposti in parallelo a $R_2$", img: "m_limitatore_2.svg", alto: 26 },
          { t: "tagliata a $V_{Z1}+V_F$ e $-(V_{Z2}+V_F)$", img: "m_onde_limitatore_2.svg", alto: 22 },
        ] },
      ] },
    ],
  },
];
