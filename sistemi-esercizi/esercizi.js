// Esercizi di Sistemi Automatici: trasformate e antitrasformate di Laplace, teoremi, f.d.t., primo e secondo ordine,
// regime sinusoidale e diagrammi di Bode. Risultati controllati con sympy da verifica.py; soluzioni in soluzioni.js.
// Dalla radice del repo: node genera_doc.js sistemi-esercizi/esercizi.js ~/Documenti/Scuola/Fonti/Sistemi\ Automatici/Spiegazioni/Esercizi_laplace_bode.pdf
module.exports = {
  titolo: "Esercizi · Laplace, f.d.t., Bode",
  blocchi: [
    { t: "titolo", testo: "Esercizi di Sistemi Automatici: Laplace, funzioni di trasferimento, secondo ordine, Bode",
      sotto: "Per le interrogazioni del prof. Cabras · Usa le mappe (Laplace, secondo ordine, Bode) · Soluzioni in Soluzioni_laplace_bode.pdf · I diagrammi falli su carta semilogaritmica" },

    { t: "sez", testo: "A · Domande" },
    { t: "es", col: 1, righe: [
      ["A1", "Perché si usa la trasformata di Laplace per studiare un sistema? Descrivi il percorso indiretto."],
      ["A2", "Che cos'è la funzione di trasferimento? Che cosa sono poli e zeri? Quali sono le due forme?"],
      ["A3", "Enuncia i teoremi del valore iniziale e del valore finale. Quando si può usare il valore finale?"],
      ["A4", "Secondo ordine: che cosa indicano $\\omega_n$ e $\\xi$? Quali sono i tre casi e come sono i poli?"],
      ["A5", "Perché nei diagrammi di Bode si usano i decibel e la scala logaritmica?"],
      ["A6", "Come sono modulo e fase asintotici di un polo semplice? Dove è massimo l'errore e quanto vale?"],
    ] },

    { t: "sez", testo: "B · Trasformate e antitrasformate" },
    { t: "es", col: 1, righe: [
      ["1", "Trasforma: a) $3$ &nbsp; b) $2t$ &nbsp; c) $e^{-4t}$ &nbsp; d) $5\\sin2t$ &nbsp; e) $t\\,e^{-t}$ &nbsp; f) $e^{-2t}\\cos3t$ &nbsp; g) $4-3e^{-2t}$"],
      ["2", "Antitrasforma: a) $\\frac{6}{s(s+3)}$ &nbsp; b) $\\frac{s+5}{(s+1)(s+2)}$ &nbsp; c) $\\frac{4}{s^2+4}$ &nbsp; d) $\\frac{1}{(s+2)^2}$ &nbsp; e) $\\frac{10}{s(s+1)(s+5)}$ (con i residui)"],
      ["3", "$F(s)=\\frac{10(s+2)}{s(s+5)}$: trova valore iniziale e finale di $f(t)$ con i teoremi, poi controlla antitrasformando."],
    ] },

    { t: "sez", testo: "C · Funzioni di trasferimento" },
    { t: "es", col: 1, righe: [
      ["4", "Rete RC con $R=10$ kΩ e $C=10$ µF, uscita sul condensatore. a) f.d.t. e costante di tempo. b) Risposta a un gradino di 5 V; valore a $t=\\tau$ e a $5\\tau$. c) Risposta alla rampa $2t$ ed errore a regime."],
      ["5", "$G(s)=\\frac{10(s+2)}{s(s+5)(s+10)}$: zeri, poli (disegnali nel piano $s$) e forma a costanti di tempo con il guadagno $K$."],
      ["6", "a) $G(s)=\\frac{25}{s^2+6s+25}$: $\\omega_n$, $\\xi$, poli, tipo di risposta, sovraelongazione, tempo di picco, tempo di assestamento, valore finale con un gradino di 2, modulo a $\\omega_n$. b) $G(s)=\\frac{16}{s^2+10s+16}$: $\\omega_n$, $\\xi$, poli e tipo di risposta."],
    ] },

    { t: "sez", testo: "D · Regime sinusoidale e Bode" },
    { t: "es", col: 1, righe: [
      ["7", "$G(s)=\\frac{1000(s+2)}{(s+10)(s+100)}$. a) Forma di Bode e $K$ in dB. b) Diagramma asintotico del modulo. c) Diagramma asintotico della fase (valori a 0,2, 1, 10, 20, 100, 1000 rad/s). d) Confronta con i valori veri a $\\omega=2$ e $\\omega=30$."],
      ["8", "$G(s)=\\frac{10}{s(1+s/10)}$: modulo (valore a $\\omega=1$, pendenze, attraversamento degli 0 dB) e fase; quanto valgono davvero modulo e fase a $\\omega=10$?"],
      ["9", "Ingresso $v_i=10\\sin10t$ in un sistema $G(s)=\\frac{1}{1+s/10}$: scrivi l'uscita a regime."],
    ] },
  ],
};
