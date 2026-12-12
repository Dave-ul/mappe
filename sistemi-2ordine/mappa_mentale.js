// Mappa di Sistemi Automatici sui sistemi del secondo ordine (A4 verticale fronte-retro, nero + blu, forme miste).
// Tutte le formule, parole e immagini di contenuto_mappa.js (versione a riquadri, sostituita) e, dal 2026-12-09,
// le formule e parole chiave della spiegazione completa (libro H2 pp. 481-489, quaderno 5/11 e 12/11), senza
// dimostrazioni né esempi. I grafici a colori della spiegazione hanno una copia nero e blu (img_mappa.py).
// Dalla radice del repo: node genera_albero.js sistemi-2ordine ~/Documenti/Scuola/Mappe/Sistemi\ Automatici/Mappa_sistemi_secondo_ordine.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Sistemi · secondo ordine: f.d.t. e poli<br><small>funzione di trasferimento · poli e smorzamento</small>",
    rami: [
      { n: 1, h: "Idea", forma: "mentale", centro: "2° ordine", foglie: [
        { t: "2 accumulatori di energia (L e C, molla e massa)" },
        { t: "si rimpallano l'energia → oscillazioni" },
        { t: "risonanza → danni → controllo" },
        { t: "<b>ordine</b> = n° di accumulatori indipendenti" },
        { t: "quasi tutti i sistemi reali" },
        { t: "2 C in parallelo = 1 solo C" },
      ] },
      { n: 2, h: "Accumulatori", foglie: [
        { t: tab(["sistema", "accumulatore 1", "accumulatore 2"], [
          ["massa e molla", "molla: energia elastica", "massa: energia cinetica e potenziale"],
          ["RLC", "$C$: campo elettrico", "$L$: campo magnetico"],
        ]) },
      ] },
      { n: 3, h: "$\\xi$ e $\\omega_n$", foglie: [
        { t: "$\\xi$ smorzamento: quanto sono frenate le oscillazioni" },
        { t: "$\\omega_n$ pulsazione naturale (evoluzione libera, senza forze esterne)" },
        { t: "$\\xi=0$ → oscilla per sempre a $\\omega_n$" },
      ] },
      { n: 4, h: "Forma generale", forma: "riquadro", foglie: [
        { t: "$$G(s)=K\\,\\frac{\\omega_n^2}{s^2+2\\xi\\omega_n s+\\omega_n^2}$$" },
      ] },
      { n: 5, h: "Da $G(s)$ a $\\omega_n$, $\\xi$, $K$", forma: "passi", foglie: [
        { t: "coefficiente di $s^2$ = 1 (se no divido tutto)" },
        { t: "termine noto $=\\omega_n^2$ → $\\omega_n$" },
        { t: "coefficiente di $s$ $=2\\xi\\omega_n$ → $\\xi$ $=\\frac{\\text{coeff.}}{2\\omega_n}$" },
        { t: "numeratore $=K\\omega_n^2$ → $K$ $=\\frac{\\text{num.}}{\\omega_n^2}$" },
      ] },
      { n: 6, h: "RLC serie, uscita su C", foglie: [
        { img: "rlc.svg", alto: 20, t: "$G=\\frac{V_C}{V_i}=\\frac{1}{s^2LC+sRC+1}$" },
        { t: "partitore con le impedenze $R$, $sL$, $\\frac{1}{sC}$" },
      ] },
      { n: 7, h: "RLC: parametri", da: "forma generale", foglie: [
        { t: "$\\omega_n^2=\\frac{1}{LC}$, &nbsp;$2\\xi\\omega_n=\\frac RL$" },
        { t: "$\\omega_n=\\frac{1}{\\sqrt{LC}}$" },
        { t: "$\\xi=\\frac R2\\sqrt{\\frac CL}$" },
        { t: "$K=1$" },
        { t: "critico ($\\xi=1$): $R=2\\sqrt{\\frac LC}$" },
      ] },
      { n: 8, h: "Poli", largo: true, foglie: [
        { t: "$p_{1,2}=-\\xi\\omega_n\\pm\\sqrt{\\xi^2\\omega_n^2-\\omega_n^2}=\\omega_n\\left(-\\xi\\pm\\sqrt{\\xi^2-1}\\right)$" },
        { t: "tutto dipende dal segno di $\\xi^2-1$" },
      ] },
      { n: 9, h: "Vedo $\\xi$ → poli → sistema", largo: true, foglie: [
        { t: tab(["$\\xi$", "poli", "sistema", "risposta"], [
          ["$\\xi>1$", "reali distinti, negativi", "sovrasmorzato: lento, niente oscillazioni", "2 esponenziali che scendono"],
          ["$\\xi=1$", "reali coincidenti $-\\xi\\omega_n$", "critico: limite delle oscillazioni", "la più veloce senza oscillare"],
          ["$0<\\xi<1$", "complessi coniugati $\\omega_n(-\\xi\\pm j\\sqrt{1-\\xi^2})$", "sottosmorzato: oscilla, più pronto", "sinusoide smorzata"],
          ["$\\xi=0$", "immaginari", "non smorzato: oscillazioni persistenti", "oscillazioni senza fine"],
          ["$\\xi<0$", "parte reale positiva", "divergente: instabile", "oscillazioni sempre più grandi"],
        ]) },
        { t: "stabile ⇔ parte reale dei poli $<0$ ⇔ $\\xi>0$; &nbsp;$0<\\xi<1$ è <b>stabile</b>" },
      ] },
    ],
  },
  {
    centro: "Sistemi · secondo ordine: risposte<br><small>risposta all'impulso, con K = 1, e al gradino unitario</small>",
    rami: [
      { n: 1, h: "Risposta", forma: "catena", largo: true, foglie: [
        { t: "ingresso $I(s)$: impulso $1$, gradino $\\frac1s$" }, { t: "$U(s)=G(s)\\cdot I(s)$" },
        { t: "fratti semplici $\\frac{A}{s-p_1}+\\frac{B}{s-p_2}$" }, { t: "antitrasformata" }, { t: "$u(t)$" },
      ] },
      { n: 2, h: "Impulso: tre casi, tutti → 0", da: "antitrasformata, fratti semplici", foglie: [
        { t: "$U(s)=1\\cdot G(s)$" },
        { t: "$\\xi>1$: $u(t)=A\\,e^{p_1t}+B\\,e^{p_2t}$" },
        { t: "$\\xi=1$: $u(t)=\\omega_n^2\\,t\\,e^{-\\omega_n t}$" },
        { t: "$0<\\xi<1$: $u(t)=\\frac{\\omega_n}{\\sqrt{1-\\xi^2}}\\,e^{-\\xi\\omega_n t}\\,\\sin\\left(\\omega_n\\sqrt{1-\\xi^2}\\,t\\right)$" },
        { t: "$\\omega_d=\\omega_n\\sqrt{1-\\xi^2}$ · seno = oscillazione · $e^{-\\xi\\omega_n t}$ = inviluppo" },
        { img: "mappa_impulso.svg", alto: 38 },
      ] },
      { n: 3, h: "Gradino: al variare di $\\xi$", foglie: [
        { img: "mappa_risposte.svg", alto: 44 },
        { t: "$\\xi$ cala → più pronta, più oscillazioni" },
        { t: "compromesso $\\xi\\approx0{,}707$ (curva blu)" },
        { t: "$\\xi\\geq1$: niente sovraelongazione" },
        { t: "non torna a 0 come l'impulso: si ferma a $U_F$" },
      ] },
      { n: 4, h: "Specifiche", foglie: [
        { img: "specifiche.svg", alto: 50 },
      ] },
      { n: 5, h: "Formula ($0<\\xi<1$)", largo: true, forma: "riquadro", foglie: [
        { t: "$u(t)=1-\\frac{1}{\\sqrt{1-\\xi^2}}\\,e^{-\\xi\\omega_n t}\\,\\sin\\left(\\omega_n\\sqrt{1-\\xi^2}\\,t+\\arctan\\frac{\\sqrt{1-\\xi^2}}{\\xi}\\right)$" },
        { t: "regime $U_F$ = ampiezza del gradino (per $K$)" },
      ] },
      { n: 6, h: "Tempi e sovraelongazione", largo: true, foglie: [
        { t: tab(["", "definizione", "formula"], [
          ["$T_D$ ritardo (delay)", "fino al 50% di $U_F$", ""],
          ["$T_R$ salita (rise)", "dal 10% al 90% di $U_F$", ""],
          ["$T_P$ picco", "istante di $U_{max}$", "$T_P=\\frac{\\pi}{\\omega_n\\sqrt{1-\\xi^2}}$"],
          ["$T_S$ assestamento (settling)", "entra nella fascia ±5% (o 2%) e ci resta", "$T_S=\\frac{3}{\\xi\\omega_n}$ (5%), $\\approx\\frac{4}{\\xi\\omega_n}$ (2%)"],
          ["$M_{max}\\%$", "$\\frac{U_{max}-U_F}{U_F}\\cdot100$", "$100\\,e^{-\\pi\\xi/\\sqrt{1-\\xi^2}}$"],
          ["$U_{max}$, $U_F$", "valore del picco, valore di regime", ""],
        ]) },
        { t: "$M_{max}$ dipende solo da $\\xi$ · $T_S$ da $\\xi\\omega_n$ · $\\xi=0{,}707$ → $M_{max}\\approx4{,}3\\%$" },
      ] },
    ],
  },
];

facciate.legenda = "Sistemi · secondo ordine";
module.exports = facciate;
