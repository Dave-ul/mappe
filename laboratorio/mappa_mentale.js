// Mappa di laboratorio di elettronica (A4 verticale fronte-retro, nero + blu, forme miste). Tutte le parole e formule
// di contenuto_mappa.js (strumenti e segnali, comparatore con µA741, amplificatori e condizionamento del sensore) e,
// dal 2026-12-09, quelle della spiegazione completa (spiegazione.js) con gli schemi degli amplificatori, senza esempi
// numerici. Dalla radice del repo: node genera_albero.js laboratorio ~/Documenti/Scuola/Mappe/Elettronica/Mappa_laboratorio_elettronica.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Laboratorio · strumenti e segnali<br><small>grandezze di un segnale · comparatore ad anello aperto</small>",
    rami: [
      { n: 1, h: "Alimentatore duale", foglie: [
        { t: "2 sezioni in serie: il centro è GND" },
        { t: "estremi: $+15$ V e $-15$ V" },
        { t: "puntale rosso sul +, nero su GND" },
        { t: "$-15$ V: nero su GND, rosso sul −: segna negativo" },
        { t: "serve all'op-amp: uscite positive e negative" },
      ] },
      { n: 2, h: "µA741: piedini", img: "ua741.svg", alto: 22, foglie: [
        { t: tab(["2", "3", "6", "7", "4"], [["−", "+", "uscita", "$+V_{CC}$", "$-V_{CC}$"]]) },
        { t: "7 al $+15$, 4 al $-15$: scambiarli rompe l'integrato" },
      ] },
      { n: 3, h: "Generatore di funzioni", foglie: [
        { t: "forma: sinusoide, triangolare, quadra" },
        { t: "$V_{pp}$, $f$, offset, duty cycle (parte del periodo alta)" },
        { t: "offset = componente continua: sposta l'onda senza cambiarne la forma" },
        { t: "$V_{max}=V_{off}+V_p$ &nbsp; $V_{min}=V_{off}-V_p$" },
      ] },
      { n: 4, h: "Oscilloscopio", foglie: [
        { t: "orizzontale: tempo · verticale: tensione" },
        { t: "cursori: $V_{pp}=A_Y-B_Y$ &nbsp; $T=B_X-A_X$" },
        { t: "2 canali: $V_{in}$ e $V_{out}$ insieme" },
      ] },
      { n: 5, h: "Accoppiamento", forma: "confronto", colonne: [
        { h: "DC", foglie: [{ t: "segnale intero, offset compreso" }] },
        { h: "AC", foglie: [{ t: "toglie l'offset: onda centrata sullo zero" }] },
      ] },
      { n: 6, h: "Formule", foglie: [
        { t: tab(["grandezza", "formula"], [
          ["periodo", "$T=\\frac{1}{f}$"],
          ["picco-picco", "$V_{pp}=V_M-V_m$"],
          ["picco (simmetrico)", "$V_p=\\frac{V_{pp}}{2}$"],
          ["efficace (sinusoide)", "$V_{eff}=\\frac{V_M}{\\sqrt2}$"],
          ["sfasamento", "$\\varphi=\\frac{360°\\cdot\\Delta t}{T}$"],
          ["guadagno", "$G=\\frac{V_{o,pp}}{V_{i,pp}}$"],
        ]) },
        { t: "sfasamento: $T:360°=\\Delta t:\\varphi$" },
        { t: "$V_{eff}$: la continua che scalda una resistenza allo stesso modo" },
      ] },
      { n: 7, h: "LED", foglie: [
        { t: "$R=\\frac{V_{CC}-V_{LED}}{I_{LED}}$ &nbsp;&nbsp; $V_{LED}\\approx2$ V &nbsp;&nbsp; $I_{LED}$ 10÷20 mA" },
        { t: "$R$ in serie: fa cadere la tensione che avanza; senza, il LED brucia" },
      ] },
      { n: 8, h: "Anello aperto", forma: "catena", foglie: [
        { t: "nessuna $R$ tra uscita e ingresso" }, { t: "guadagno enorme" }, { t: "differenza minima" }, { t: "<b>satura</b>" },
      ] },
      { n: 9, h: "Comparatore: uscita", foglie: [
        { t: "$v^+>v^-\\to V_{out}=+V_{sat}$ (H)" },
        { t: "$v^+<v^-\\to V_{out}=-V_{sat}$ (L)" },
        { t: "$|V_{sat}|\\approx V_{CC}-(1\\div2)$ V; misurati circa $\\pm12$ V" },
        { t: "le due $V_{sat}$ possono essere diverse" },
        { t: "triangolare in ingresso → quadra in uscita" },
      ] },
      { n: 10, h: "Comparatore: schema", img: "comparatore.svg", alto: 30, foglie: [
        { t: "trimmer: sposta $V_{ref}$ → cambia il duty cycle; $V_{ref}=0$ → 50%" },
        { t: "2 LED al contrario: si accende quello del segno di $V_{out}$" },
      ] },
      { n: 11, h: "Op-amp con retroazione", forma: "riquadro", foglie: [
        { t: "$R_f$ tra uscita e − → zona lineare" },
        { t: "$v^+=v^-$ (cortocircuito virtuale)" },
        { t: "negli ingressi non entra corrente" },
      ] },
    ],
  },
  {
    centro: "Laboratorio · amplificatori con op-amp<br><small>configurazioni · condizionamento di un sensore</small>",
    rami: [
      { n: 1, h: "Guadagno teorico", largo: true, foglie: [
        { t: tab(["configurazione", "$V_{out}$", "uscita"], [
          ["invertente", "$-\\frac{R_f}{R_i}V_{in}$", "opposta (180°), − a massa virtuale"],
          ["non invertente", "$\\left(1+\\frac{R_f}{R_i}\\right)V_{in}$", "in fase, $A_v\\geq1$"],
          ["inseguitore ($R_f=0$, $R_i=\\infty$)", "$V_{in}$", "in fase, $A_v=1$"],
          ["sommatore invertente", "$-R_f\\left(\\frac{V_1}{R_1}+\\frac{V_2}{R_2}+\\frac{V_3}{R_3}\\right)$", "$\\frac{R_f}{R_k}$ = peso di $V_k$ (combinatore lineare)"],
          ["differenziale ($R_i$, $R_f$ a coppie)", "$\\frac{R_f}{R_i}(V_2-V_1)$", "$V_1=V_2$: 0 V; il comune sparisce"],
        ]) },
      ] },
      { n: 2, h: "Schemi", largo: true, forma: "confronto", colonne: [
        { h: "invertente", foglie: [{ img: "invertente.svg", alto: 20 }] },
        { h: "non invertente", foglie: [{ img: "non_invertente.svg", alto: 20 }] },
        { h: "inseguitore", foglie: [{ img: "inseguitore.svg", alto: 20 }] },
        { h: "sommatore", foglie: [{ img: "sommatore.svg", alto: 24 }] },
        { h: "differenziale", foglie: [{ img: "differenziale.svg", alto: 24 }] },
      ] },

      { n: 4, h: "Misure", foglie: [
        { t: "$A_{v,reale}=\\frac{V_{out,pp}}{V_{in,pp}}$ ≠ teorico: tolleranza, op-amp non ideale" },
        { t: "scarto % $=\\frac{A_{v,reale}-A_v}{A_v}\\cdot100$" },
        { t: "$V_{in,max}=\\frac{V_{sat}}{|A_v|}$" },
        { t: "oltre $V_{in,max}$: uscita tagliata (picchi piatti)" },
      ] },
      { n: 5, h: "Inseguitore e carico", foglie: [
        { t: "non carica il generatore o il sensore" },
        { t: "$I_L=\\frac{V_{out}}{R_L}$" },
        { t: "µA741: $I_{out,max}\\approx\\pm25$ mA" },
        { t: "$R_L$ piccola → corrente limitata; $R_{L,min}=\\frac{V_p}{I_{out,max}}$" },
      ] },
      { n: 6, h: "Dimensionare", forma: "passi", foglie: [
        { t: "$A_v$ richiesto" }, { t: "scelgo $R_i$" },
        { t: "$R_f=(A_v-1)R_i$ (non invertente) o $|A_v|R_i$ (invertente)" },
        { t: "valore <b>E12</b> più vicino: 10 · 12 · 15 · 18 · 22 · 27 · 33 · 39 · 47 · 56 · 68 · 82 (× 1, 10, 100…)" }, { t: "ricalcolo $A_v$ e $V_{in,max}$" },
      ] },
      { n: 7, h: "LM35 (temperatura)", da: "non invertente", foglie: [
        { t: "$V=10\\,\\frac{\\text{mV}}{°\\text{C}}\\cdot T$, 0 °C → 0 V; piedini: $V_{CC}$ (4-30 V), $V_{out}$, GND" },
        { t: "non invertente: non capovolge, non carica il sensore" },
        { t: "$A_v=\\frac{V_{o,max}}{V_{LM35,max}}$ → $V_{out}=A_v\\cdot10\\,\\frac{\\text{mV}}{°\\text{C}}\\cdot T$" },
        { t: "A/D 10 bit: LSB $=\\frac{5\\text{ V}}{1024}\\approx4{,}88$ mV: condiziono per usare tutti i gradini" },
        { t: "$T_{max}=\\frac{V_{in,max}}{10\\text{ mV/°C}}$" },
      ] },
      { n: 3, h: "Catena con offset", largo: true, forma: "catena", foglie: [
        { t: "sensore (trasduttore)" }, { t: "inseguitore: separa, non carica il sensore" },
        { t: "differenziale con $V_r$ fissa sull'altro ingresso" }, { t: "uscita nel campo voluto" },
      ] },
      { n: 8, h: "Con offset", da: "inseguitore + differenziale", foglie: [
        { t: "sensore → inseguitore → differenziale" },

        { t: "amplificare e <b>spostare</b>: $V_r$ fissa sull'altro ingresso" },
        { t: "$V_o=\\frac{R_3}{R_2}(V_s-V_r)$" },
        { t: "$\\frac{R_3}{R_2}=\\frac{V_{o,max}-V_{o,min}}{V_{s,max}-V_{s,min}}$" },
        { t: "$V_r=V_{s,min}-V_{o,min}\\frac{R_2}{R_3}$" },
        { t: "si scrivono i due estremi: min → $V_{o,min}$, max → $V_{o,max}$" },
      ] },
    ],
  },
];

facciate.legenda = "⇐ si collega a";
module.exports = facciate;
