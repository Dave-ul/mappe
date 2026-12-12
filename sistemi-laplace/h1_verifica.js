// H1: test ed esercizi di verifica (§18-19).
// Fonte: libro «Nuovo Corso di sistemi automatici» vol. 2 (Hoepli), pp. 461-467. Risultati controllati da verifica.py.
const { img, facile, occhio, memo, passi } = require("./comune.js");

module.exports = [
  { t: "sez", testo: "18 · H1 · Test di verifica (p. 461)" },
  { t: "tab", intest: ["n.", "giuste", "cosa dicono", "perché le altre no"], larghezze: ["5%", "10%", "47%", "38%"], righe: [
    ["1", "b, c, d", "la f.d.t. lega l'ingresso $I(s)$ all'uscita $U(s)$; è il rapporto tra uscita e ingresso trasformati; permette di rappresentare il sistema con un blocco", "non lega $i(t)$ e $u(t)$: nel tempo non è un rapporto"],
    ["2", "a, b, d", "in $s$ l'induttore è $sL$; tra ingresso e uscita c'è un legame algebrico, impossibile nel tempo; le leggi delle reti (partitori, paralleli) valgono ancora", "il condensatore è $\\frac{1}{sC}$, non $sC$"],
    ["3", "a, c, d", "$G=\\frac{1}{s^2+5s+6}$ ha poli $-2$ e $-3$, nessuno zero, e si scrive $\\frac{1}{(s-p_1)(s-p_2)}=\\frac{1}{(s+2)(s+3)}$", "$\\frac1{(s-2)(s-3)}$ ha il segno sbagliato"],
    ["4", "a, b, c", "$G=\\frac{(s+1)(s+2)}{(2s+1)(s+3)}$ ha due zeri e due poli, è in forma «mista»; per le costanti di tempo si raccolgono 2 sopra e 3 sotto", "gli zeri ($-1$, $-2$) sono negativi"],
    ["5", "a, c", "risposta all'impulso di $G=\\frac1{s^2}$: $u=t$; risposta al gradino di $\\frac{1}{s^2}$: $u=\\frac12t^2$", "con $G=1$ l'uscita è uguale all'ingresso: il gradino resta un gradino, la rampa resta una rampa"],
    ["6", "c, d", "per la risposta: trasformo l'ingresso, moltiplico per $G(s)$, antitrasformo $U(s)$", "$i(t)\\cdot G(s)$ mescola i domini; antitrasformare solo $G$ dà la risposta all'impulso, non a un ingresso qualunque"],
    ["7", "a, c", "con flusso di calore costante la temperatura sale in modo lineare, con pendenza $\\frac{F_Q}{C_T}$: inversamente proporzionale a $C_T$", "non resta costante e non ha asintoto"],
  ] },

  { t: "sez", testo: "19 · H1 · Esercizi di verifica (pp. 462-467)" },
  { t: "due", sx: [
    { t: "box", titolo: "Es. 1: $R_1$ in serie, uscita su $R_2$ + $C$ verso massa", righe: [
      "1. partitore: $V_u=V_i\\,\\frac{R_2+\\frac1{sC}}{R_1+R_2+\\frac1{sC}}$",
      "2. moltiplico sopra e sotto per $sC$: $G=\\frac{1+sR_2C}{1+s(R_1+R_2)C}=\\frac{1+Ts}{1+\\tau s}$",
      "3. $T=R_2C$ al numeratore, $\\tau=(R_1+R_2)C$ al denominatore",
    ] },
    { t: "box", titolo: "Es. 2: $L\\parallel R_1$ in serie, uscita su $R_2$ ($L=R_1=R_2=1$)", righe: [
      "1. $Z_1=\\frac{R_1\\,sL}{R_1+sL}$; partitore: $V_u=V_i\\,\\frac{R_2}{R_2+Z_1}=V_i\\,\\frac{R_2(R_1+sL)}{R_1R_2+s(R_1+R_2)L}$",
      "2. con i valori: $G(s)=\\frac{1+s}{1+2s}$",
    ] },
  ], dx: [
    { t: "box", titolo: "Es. 3: forma costanti di tempo di $\\frac{10s(s+1)(s+2)}{(s-2)(s+4)(s+3)}$", righe: [
      "1. raccolgo i numeri nelle parentesi: $\\frac{10s\\cdot1\\cdot2\\,(1+s)(1+0{,}5s)}{(-2)\\cdot4\\cdot3\\,(1-0{,}5s)(1+0{,}25s)(1+0{,}33s)}$",
      "2. $K=\\frac{20}{-24}=-\\frac56$",
      "3. $T_1=1$, $T_2=0{,}5$; $\\tau_1=-0{,}5$ (polo positivo), $\\tau_2=0{,}25$, $\\tau_3=\\frac13$",
    ] },
    { t: "box", titolo: "Es. 5: scomporre $\\frac{10s^3+30s^2+20s}{s^3+5s^2-2s-24}$", righe: [
      "1. numeratore: $10s\\,(s^2+3s+2)=10s\\,(s+1)(s+2)$",
      "2. denominatore: provo $\\pm1$, $\\pm2$…; $s=2$ lo annulla",
      "3. Ruffini per $(s-2)$: $s^2+7s+12=(s+3)(s+4)$",
      "4. $G=\\frac{10s(s+1)(s+2)}{(s-2)(s+4)(s+3)}$ (è la f.d.t. dell'es. 3)",
    ] },
  ] },
  { t: "salto" },
  { t: "due", sx: [
    { t: "box", titolo: "Es. 4: da costanti di tempo a poli e zeri, e ritorno", righe: [
      "$G=\\frac{10(10s+1)}{(2s+1)(5s+1)}=\\frac{10\\cdot10\\,(s+0{,}1)}{2(s+0{,}5)\\cdot5(s+0{,}2)}$",
      "$=\\frac{10\\,(s+0{,}1)}{(s+0{,}5)(s+0{,}2)}$",
      "ritorno: raccolgo $0{,}1$ sopra e $0{,}5\\cdot0{,}2=0{,}1$ sotto → di nuovo $K=10$",
    ] },
    { t: "box", titolo: "Es. 6: risposta all'impulso di $G=\\frac{1}{(1+\\tau s)^2}$", righe: [
      "$I=1$ → $U=G=\\frac{1}{\\tau^2}\\cdot\\frac{1}{(s+\\frac1\\tau)^2}$",
      "traslazione in $s$ su $\\frac1{s^2}$ → $u(t)=\\frac{1}{\\tau^2}\\,t\\,e^{-t/\\tau}$",
    ] },
    { t: "box", titolo: "Es. 7-8: corpo riscaldato, la f.d.t.", righe: [
      "7. $F_Q=C_T\\frac{dT_i}{dt}$, $F_Q=\\frac{T_e-T_i}{R_T}$ → $\\mathcal{L}$: $sC_TT_i=\\frac{T_e-T_i}{R_T}$ → $G=\\frac{T_i}{T_e}=\\frac{1}{1+\\tau s}$, $\\tau=R_TC_T$",
      "8. dalle differenze finite: $\\tau\\frac{\\Delta T_i}{\\Delta t}+T_i=T_e$ → con la derivata e $\\mathcal{L}$: stessa $G=\\frac1{1+\\tau s}$",
    ] },
  ], dx: [
    { t: "box", titolo: "Es. 9: temperatura con ambiente a $T_e$ (gradino)", righe: [
      "$T_i(s)=\\frac{1}{1+\\tau s}\\cdot\\frac{T_e}{s}$: residui $A=T_e$, $B=-\\tau T_e$",
      "$T_i(t)=T_e\\left(1-e^{-t/\\tau}\\right)$",
    ] },
    { t: "box", titolo: "Es. 10-11: flusso di calore costante $F_Q$", righe: [
      "10. $F_Q=C_T\\,s\\,T_i$ → $G=\\frac{T_i}{F_Q}=\\frac{1}{sC_T}$",
      "11. $T_i(s)=\\frac{1}{sC_T}\\cdot\\frac{F_Q}{s}$ → $T_i(t)=\\frac{F_Q}{C_T}\\,t$ (retta)",
    ] },
    { t: "box", titolo: "Es. 12: raffreddamento da $T_i(0)$", righe: [
      "$\\tau\\frac{dT_i}{dt}+T_i=0$ → $\\tau[sT_i-T_i(0)]+T_i=0$ → $T_i(s)=\\frac{\\tau\\,T_i(0)}{\\tau s+1}$",
      "$T_i(t)=T_i(0)\\,e^{-t/\\tau}$",
      "tangente in $t=0$: pendenza $-\\frac{T_i(0)}{\\tau}$, tocca lo zero in $t=\\tau$",
    ] },
  ] },
];
