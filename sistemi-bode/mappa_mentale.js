// Mappa d'esame dei diagrammi di Bode (Sistemi Automatici, libro moduli I e L pp. 520-586, dispensa Borghi,
// quaderno 29/9, 1/10, 29/10): formule e regole della spiegazione (inventario.tsv), senza esempi svolti.
// Figure: copie nero e blu (img/m_*.svg) di quelle della spiegazione.
// Dalla radice del repo: node genera_albero.js sistemi-bode ~/Documenti/Scuola/Mappe/Sistemi\ Automatici/Mappa_diagrammi_bode.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

module.exports = [
  {
    centro: "Regime sinusoidale e risposta in frequenza<br><small>sinusoidi · numeri complessi · f.d.t. $G(j\\omega)$ · decibel</small>",
    rami: [
      { n: 1, h: "Sinusoide", img: "m_sinusoide.svg", alto: 22, foglie: [
        { t: "$v(t)=A\\sin(\\omega t+\\varphi)$" },
        { t: "$A$ picco · $T$ periodo [s] · $f=\\frac1T$ [Hz]" },
        { t: "$\\omega=2\\pi f$ [rad/s] · $f=\\frac{\\omega}{2\\pi}$" },
        { t: "$\\varphi$ = anticipo rispetto a $t=0$" },
      ] },
      { n: 2, h: "Numero complesso", img: "m_gauss.svg", alto: 26, foglie: [
        { t: "$V=Re+j\\,Im=|V|(\\cos\\varphi+j\\sin\\varphi)=|V|e^{j\\varphi}$" },
        { t: "$|V|=\\sqrt{Re^2+Im^2}$ &nbsp; $\\varphi=\\arctan\\frac{Im}{Re}$" },
        { t: "$Re=|V|\\cos\\varphi$ &nbsp; $Im=|V|\\sin\\varphi$" },
      ] },
      { n: 3, h: "Operazioni", foglie: [
        { t: tab(["operazione", "modulo", "fase"], [
          ["somma", "con $Re$ e $Im$", "—"],
          ["prodotto", "si moltiplicano", "si sommano"],
          ["rapporto", "si dividono", "si sottraggono"],
        ]) },
        { t: "sinusoidi con la stessa $f$: si sommano come vettori" },
      ] },
      { n: 4, h: "Vettore rotante", foglie: [
        { t: "$Ce^{j\\omega t}$ ↔ sinusoide di ampiezza $C$, $f=\\frac{\\omega}{2\\pi}$" },
        { t: "$\\omega=\\frac{d\\varphi}{dt}$ · $\\omega T=2\\pi$ · proiezione $C\\sin\\omega t$" },
        { t: "rotazione oraria $-\\omega$: opposizione di fase" },
      ] },
      { n: 5, h: "Frequenza complessa", foglie: [
        { t: "$s=a+j\\omega$ &nbsp; $e^{st}=e^{at}e^{j\\omega t}$" },
        { t: tab(["$s$", "segnale"], [
          ["$j\\omega$", "sinusoide pura"],
          ["$a<0$, $\\omega\\neq0$", "smorzata"],
          ["$a>0$, $\\omega\\neq0$", "divergente"],
          ["$a$ reale, $\\omega=0$", "esponenziale (non armonico)"],
          ["$s=0$", "costante"],
        ]) },
      ] },
      { n: 6, h: "Regime sinusoidale", forma: "riquadro", foglie: [
        { t: "$G(j\\omega)=\\frac{V_U}{V_I}$ &nbsp; $f_U=f_I$" },
        { t: "$|V_U|=|V_I|\\cdot|G|$ &nbsp; $\\angle V_U=\\angle V_I+\\angle G$" },
      ] },
      { n: 7, h: "Impedenze", foglie: [
        { t: "$R$ &nbsp; $\\frac{1}{j\\omega C}$ &nbsp; $j\\omega L$ · in Laplace $j\\omega\\to s$" },
        { t: "rete RC (partitore): $G=\\frac{1}{1+j\\omega RC}$", img: "m_rc.svg", alto: 16 },
        { t: "$|G|=\\frac{1}{\\sqrt{1+\\omega^2R^2C^2}}$ &nbsp; $\\angle G=-\\arctan\\omega RC$" },
      ] },
      { n: 8, h: "Risposta in frequenza", forma: "gruppo", foglie: [
        { t: "$0<\\omega<\\infty$" }, { t: "Bode: modulo e fase" }, { t: "Nyquist" }, { t: "amplificatore: cala a basse e alte f" },
      ] },
      { n: 9, h: "Decibel e scala", forma: "riquadro", foglie: [
        { t: "$|G|_{dB}=20\\log_{10}|G|$" },
        { t: "×10 → +20 dB &nbsp; ×100 → +40 dB &nbsp; $\\frac{1}{\\sqrt2}$ → −3 dB" },
      ] },
      { n: 10, h: "Scala semilogaritmica", foglie: [
        { t: "ascissa log: <b>decadi</b> $10^0, 10^1…$ ($\\log$ = 0, 1, 2…)" },
        { t: "ordinata lineare: dB o gradi" },
        { t: "$\\omega=0$ sta a $-\\infty$: niente $\\omega$ negative" },
        { t: "$\\log(ab)=\\log a+\\log b$ · $\\log\\frac1m=-\\log m$ → i fattori si <b>sommano</b>" },
      ] },
      { n: 11, h: "Forma di Bode", largo: true, foglie: [
        { t: "$G(j\\omega)=\\frac{K\\,(1+j\\omega T_1)\\cdots}{(j\\omega)^g\\,(1+j\\omega\\tau_1)\\cdots}$ &nbsp; zero $z=\\left|-\\frac1T\\right|$ (cerchietto) &nbsp; polo $p=\\left|-\\frac1\\tau\\right|$ (crocetta)" },
        { t: "da $(a+s)$ a $a\\left(1+\\frac sa\\right)$: le costanti escono e vanno in $K$" },
      ] },
    ],
  },
  {
    centro: "Diagrammi di Bode<br><small>modulo · fase · regole · secondo ordine</small>",
    rami: [
      { n: 12, h: "Funzioni elementari", largo: true, foglie: [
        { t: tab(["fattore", "modulo", "fase"], [
          ["$K$", "orizzontale a $20\\log|K|$", "0° ($K<0$: ±180°)"],
          ["zero nullo $j\\omega$", "+20 dB/dec, 0 dB a $\\omega=1$", "+90°"],
          ["polo nullo $\\frac{1}{j\\omega}$", "−20 dB/dec, 0 dB a $\\omega=1$", "−90°"],
          ["zero $1+j\\omega T$", "0 dB fino a $\\frac1T$, poi +20 dB/dec", "0 → +90°, +45°/dec da $\\frac{0{,}1}{T}$ a $\\frac{10}{T}$"],
          ["polo $\\frac{1}{1+j\\omega\\tau}$", "0 dB fino a $\\frac1\\tau$, poi −20 dB/dec", "0 → −90°, −45°/dec"],
          ["doppio", "±40 dB/dec", "±180°, ±90°/dec"],
        ]) },
      ] },
      { n: 13, h: "Polo: modulo", img: "m_el_polo_db.svg", alto: 26, foglie: [
        { t: "errore massimo alla pulsazione d'angolo: 3 dB" },
        { t: "a $\\frac{10}{\\tau}$: −20 dB · a $\\frac{100}{\\tau}$: −40 dB" },
      ] },
      { n: 14, h: "Polo: fase", img: "m_el_polo_fase.svg", alto: 26, foglie: [
        { t: "a $\\frac1\\tau$: −45° · coincide con la reale solo lì" },
        { t: "0° fino a $\\frac{0{,}1}{\\tau}$, −90° da $\\frac{10}{\\tau}$" },
      ] },
      { n: 15, h: "Modulo: tracciamento", forma: "passi", foglie: [
        { t: "forma di Bode: $K$, zeri, poli" },
        { t: "$20\\log|K|$; con poli/zeri nulli: retta ±20 dB/dec che passa per $20\\log|K|$ a $\\omega=1$" },
        { t: "da sinistra: a ogni zero +20 dB/dec, a ogni polo −20 dB/dec" },
        { t: "multipli: ±20 dB/dec per ciascuno" },
      ] },
      { n: 16, h: "Fase: tracciamento", forma: "passi", foglie: [
        { t: "parte da 0° (±90° per ogni zero/polo nullo, 180° se $K<0$)" },
        { t: "zero: +45°/dec da $\\frac z{10}$ a $10z$" },
        { t: "polo: −45°/dec da $\\frac p{10}$ a $10p$" },
        { t: "somma i cambi di pendenza nei punti dove iniziano e finiscono" },
      ] },
      { n: 17, h: "Secondo ordine", img: "m_secondo_db.svg", alto: 26, foglie: [
        { t: "$G(s)=\\frac{\\omega_n^2}{s^2+2\\xi\\omega_n s+\\omega_n^2}$" },
        { t: "$\\omega_n=\\sqrt{\\text{termine noto}}$ &nbsp; $\\xi=\\frac{\\text{coeff. di }s}{2\\omega_n}$" },
        { t: "$\\xi<1$: picco di risonanza in $\\omega_n$ ($|G|=\\frac{1}{2\\xi}$)" },
        { t: "−40 dB/dec dopo $\\omega_n$" },
      ] },
      { n: 18, h: "Secondo ordine: fase", img: "m_secondo_fase.svg", alto: 26, foglie: [
        { t: "approssimata ($\\xi=1$): 0 → −180° tra $0{,}1\\,\\omega_n$ e $10\\,\\omega_n$ (−90°/dec)" },
        { t: "$\\xi$ cala: picchi più alti, fase più squadrata; $\\xi\\to0$: picco ∞, salto in $\\omega_n$" },
      ] },
      { n: 19, h: "Approssimazioni", forma: "confronto", largo: true, colonne: [
        { h: "approssimati", foglie: [{ t: "spezzate: ±20 dB/dec, ±45°/dec" }] },
        { h: "super-approssimati", foglie: [{ t: "fase a gradini: salto di ±90° in ogni radice" }, { t: "analisi qualitative" }] },
      ] },
    ],
  },
];
