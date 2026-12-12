// H1: schede di laboratorio e simulazione (§20-22).
// Fonte: libro «Nuovo Corso di sistemi automatici» vol. 2 (Hoepli), pp. 468-480. Valori controllati da verifica.py.
const { img, facile, occhio, memo, passi } = require("./comune.js");

module.exports = [
  { t: "sez", testo: "20 · H1 · Schede 1-2: circuiti RC simulati con Multisim" },
  { t: "due", sx: [
    { t: "box", titolo: "Scheda 1: carica di $C$, calcolo", righe: [
      "gradino $E$: $V_C=\\frac{E}{s(1+\\tau s)}$ → residui → $v_C=E\\left(1-e^{-t/\\tau}\\right)$",
      "dopo $3\\tau$: $1-e^{-3}=1-0{,}049=0{,}95$ → <b>95%</b> di $E$",
      "dopo $5\\tau$: $1-e^{-5}=1-0{,}0067=0{,}993$ → <b>99%</b> di $E$ (il libro scrive 0,0679: vedi §24)",
    ] },
    { t: "box", tipo: "passi", titolo: "Simulazione in Multisim", righe: [
      "generatore <b>CLOCK_VOLTAGE</b>: onda quadra di periodo 20 ms (10 ms alta), ampiezza 1 V",
      "$R=1$ kΩ, $C=1$ µF → $\\tau=RC=1$ ms",
      "nella prima metà del periodo $C$ si carica, nella seconda si <b>scarica</b>",
      "con i cursori: a 3 ms → 950 mV, a 5 ms → 993 mV, come nel calcolo",
    ] },
    { t: "p", testo: img("onda_quadra_rc", 34) },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Tempo di salita (dal 10% al 90%)", righe: [
      "$v_C=E(1-e^{-t/\\tau})=0{,}1E$ → $t_i=\\tau\\ln\\frac{1}{0{,}9}=\\tau\\ln1{,}11\\approx105$ µs",
      "$v_C=0{,}9E$ → $t_f=\\tau\\ln10\\approx2{,}3$ ms",
      "$t_r=t_f-t_i=\\tau\\ln9\\approx2{,}197$ ms (circa $2{,}2\\,\\tau$)",
      "misurati in Multisim: 100 µs, 2,29 ms e 2,198 ms",
    ] },
    { t: "box", titolo: "Scheda 2: tre resistori e un condensatore", righe: [
      img("c_tre_resistori", 28),
      "dati: $E=10$ V, $R_1=R_2=200$ Ω, $R_3=100$ Ω, $C=10$ µF (il libro scrive «10 mF»: vedi §24)",
      "con $R_1=R_2=2R_3=2R$: $V_C=\\frac{E/2}{1+2RCs}$, quindi $\\tau=2RC=2$ ms",
      "controllo: $\\tau=(R_3+R_1\\parallel R_2)\\,C=(100+100)\\cdot10\\,\\mu\\text{F}=2$ ms",
      "a regime 5 V (partitore $R_1$, $R_2$); a $3\\tau$ 4,75 V, a $5\\tau$ 4,97 V (il libro tronca a 4,96)",
      "teorema del valore finale: $\\lim_{s\\to0}s\\cdot\\frac{E/2}{s(1+\\tau s)}=5$ V (il libro chiama «valore iniziale» tutti e due i teoremi)",
    ] },
    { t: "p", testo: img("tre_resistori", 32) },
  ] },

  { t: "sez", testo: "21 · H1 · Schede 3-5: simulare una f.d.t. con LabVIEW, Scilab e Xcos" },
  { t: "due", sx: [
    { t: "box", tipo: "passi", titolo: "Scheda 3: LabVIEW (Control Design & Simulation)", righe: [
      "sistema: $G=\\frac{0{,}5}{1+0{,}002s}$, ingresso un impulso rettangolare",
      "<b>Control & Simulation Loop</b>: metodo Runge-Kutta 1 (Eulero), tempo finale 0,04 s, passo 0,0001 s",
      "<b>Pulse Signal</b>: ampiezza 10, periodo 0,02 s",
      "<b>Transfer Function</b>: numeratore $b_0=0{,}5$, denominatore $a_0=1$, $a_1=0{,}002$ (oppure il blocco Zero-Pole-Gain)",
      "<b>SimTime Waveform</b> per il grafico; <b>Halt Simulation</b> con Build Array e Stop per fermare",
      "display: Floating point, 2 cifre",
    ] },
    { t: "box", tipo: "passi", titolo: "Scheda 4: Scilab", righe: [
      "<code>s = %s</code> (la variabile di Laplace)",
      "<code>G = 1/(1+tau*s)</code>; <code>SIS_G = syslin('c', G)</code> ('c' = sistema continuo)",
      "<code>t = 0:0.1:5</code>; <code>y = csim('step', t, SIS_G)</code>; <code>plot(t, y)</code>",
    ] },
  ], dx: [
    { t: "tab", intest: ["blocco Xcos", "che cosa fa"], righe: [
      ["CLR", "una f.d.t. qualunque (numeratore e denominatore in $s$)"],
      ["INTEGRAL_f", "$\\frac1s$"],
      ["INTEGRAL_m", "integrale nel tempo"],
      ["DERIV", "derivata"],
      ["PID", "regolatore PID"],
    ] },
    { t: "box", titolo: "Scheda 5: rampa sul circuito RC con Xcos", righe: [
      "$\\tau=1$ s: blocco CLR con $\\frac{1}{s+1}$; ingresso <b>RAMP</b> con pendenza 1",
      "<b>MUX</b> per vedere ingresso e uscita insieme; <b>CLOCK_c</b> periodo 0,1 s",
      "<b>CSCOPE</b>: refresh 5 s, Ymax 5; tempo finale 5 s",
      "risultato: l'uscita segue la rampa in ritardo di $\\tau$ (§16)",
    ] },
  ] },

  { t: "sez", testo: "22 · H1 · Scheda 6: condensatore e induttore, elementi duali" },
  { t: "p", testo: "$C$ e $L$ sono elementi <b>duali</b> e <b>inerziali</b>: tutti e due si oppongono a un cambiamento, ma di grandezze diverse." },
  { t: "due", sx: [
    { t: "tab", intest: ["", "condensatore", "induttore"], righe: [
      ["si oppone alle variazioni di", "tensione", "corrente"],
      ["all'istante del gradino", "$v_C=0$: è un corto circuito", "$i=0$, $v_L(0)=E$: è un circuito aperto"],
      ["a regime", "$v_C=E$, $i=0$: circuito aperto", "$i=\\frac ER$, $v_L=0$: corto circuito"],
    ] },
    facile(["Il condensatore è come una molla che non si lascia allungare di colpo; l'induttore è come un volano che non si lascia far girare di colpo: all'inizio frenano, poi lasciano fare."]),
  ], dx: [
    { t: "box", titolo: "Circuito RL con gradino $E$", righe: [
      img("c_rl", 26),
      "partitore: $V_L=\\frac{E}{s}\\cdot\\frac{sL}{R+sL}=E\\,\\frac{\\tau}{\\tau s+1}$ con $\\tau=\\frac LR$",
      "$v_L(t)=E\\,e^{-t/\\tau}$: parte da $E$ e va a 0",
    ] },
    { t: "p", testo: img("rl_induttore", 32) },
  ] },
];
