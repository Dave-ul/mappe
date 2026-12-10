// Soluzioni di esercizi.js, numeri controllati da verifica.py (36/36).
// Dalla radice del repo: node genera_doc.js elettronica-esercizi/soluzioni.js ~/Documenti/Scuola/Fonti/Elettronica/Spiegazioni/Soluzioni_opamp_trigger.pdf
module.exports = {
  titolo: "Soluzioni · Op-amp, integratore, derivatore, trigger",
  blocchi: [
    { t: "titolo", testo: "Soluzioni: amplificatore operazionale, integratore, derivatore, comparatori e trigger di Schmitt",
      sotto: "Correggi con una penna di un altro colore · ogni numero è stato ricontrollato al computer" },

    { t: "sez", testo: "A · Domande" },
    { t: "sol", n: "A1", righe: ["Con retroazione <b>negativa</b> e op-amp in zona lineare il guadagno enorme costringe $v^+=v^-$ e negli ingressi non entra corrente. Non vale ad anello aperto né con retroazione positiva (comparatori, Schmitt): lì l'uscita è solo $\\pm V_{sat}$."] },
    { t: "sol", n: "A2", righe: ["In continua ($\\omega=0$) il guadagno è infinito: offset e correnti di polarizzazione (e il valor medio del segnale) caricano C finché l'uscita satura. Si mette $R_P$ in parallelo a C: in continua il guadagno diventa $-R_P/R$ (integratore limitato)."] },
    { t: "sol", n: "A3", righe: ["$|G|=\\omega RC$ cresce con la frequenza: i disturbi ad alta frequenza vengono amplificati moltissimo. Si mette $R_S$ in serie a C: ad alta frequenza il guadagno si ferma a $-R/R_S$ (derivatore limitato, passa alto)."] },
    { t: "sol", n: "A4", righe: ["Il comparatore a una soglia commuta più volte se un disturbo attraversa la soglia, e i suoi tempi di transizione dipendono dalla velocità dell'ingresso. Lo Schmitt (reazione positiva) ha due soglie: salendo commuta a $V_{T+}$, scendendo a $V_{T-}$; con disturbi minori di $V_H$ non ci sono commutazioni multiple e i tempi dipendono solo dall'op-amp."] },
    { t: "sol", n: "A5", righe: ["<b>Slew rate</b>: massima velocità di variazione dell'uscita (V/µs). <b>CMRR</b>: rapporto tra guadagno differenziale e di modo comune, $20\\log\\frac{A_d}{A_c}$. <b>GBP</b>: guadagno × banda costante: più guadagno, meno banda."] },
    { t: "sol", n: "A6", righe: ["L'uscita è <b>open collector</b>: il transistor sa solo tirare a massa (0,2 V), il livello alto lo dà la pull-up, che sceglie anche la tensione della logica (es. 5 V). Più uscite sulla stessa pull-up: l'uscita è alta solo se tutte lo sono, cioè un AND (WIRED-AND)."] },

    { t: "sez", testo: "B · Op-amp lineari" },
    { t: "sol", n: "1", righe: ["a) $G=1+\\frac{R_f}{R_1}=1+\\frac{47}{10}=5{,}7$ &nbsp; b) $v_o=5{,}7\\cdot0{,}5=2{,}85$ V &nbsp; c) $5{,}7\\cdot3=17{,}1$ V > 13: <b>satura a +13 V</b> &nbsp; d) $v_i<\\frac{13}{5{,}7}=2{,}28$ V"] },
    { t: "sol", n: "2", righe: ["$G=-\\frac{47}{4{,}7}=-10$; $v_o=-8\\sin\\omega t$: 8 V di picco, sfasata di 180°; $R_{in}=R_i=4{,}7$ kΩ (− a massa virtuale)."] },
    { t: "sol", n: "3", righe: ["$v_o=-\\left(\\frac{20}{10}\\cdot1+\\frac{20}{10}\\cdot(-0{,}5)+\\frac{20}{20}\\cdot2\\right)=-(2-1+2)=-3$ V"] },
    { t: "sol", n: "4", righe: ["a) $v_o=\\frac{R_2}{R_1}(v_2-v_1)=10\\cdot0{,}10=1{,}0$ V &nbsp; b) $A_d=10$; $CMRR=10^{80/20}=10^4$ → $A_c=\\frac{10}{10^4}=0{,}001$"] },
    { t: "sol", n: "5", righe: ["a) $f_{max}=\\frac{SR}{2\\pi V_p}=\\frac{0{,}5\\cdot10^6}{2\\pi\\cdot10}=7{,}96$ kHz &nbsp; b) $V_p=\\frac{SR}{2\\pi f}=\\frac{0{,}5\\cdot10^6}{2\\pi\\cdot20000}=3{,}98$ V"] },
    { t: "sol", n: "6", righe: ["$B=\\frac{GBP}{G}$: con 20 → <b>50 kHz</b>, con 100 → <b>10 kHz</b>."] },

    { t: "sez", testo: "C · Integratore e derivatore" },
    { t: "sol", n: "7", righe: ["a) $RC=1$ ms; pendenza $-\\frac{V_i}{RC}=-1000$ V/s (rampa che scende) &nbsp; b) $v_o=-1000\\cdot0{,}005=-5$ V &nbsp; c) $-12=-1000\\,t$ → $t=12$ ms"] },
    { t: "sol", n: "8", righe: ["a) $-\\frac{R_P}{R}=-10$ → 20 dB &nbsp; b) $f_t=\\frac{1}{2\\pi R_PC}=\\frac{1}{2\\pi\\cdot10^5\\cdot10^{-8}}=159$ Hz &nbsp; c) per $f>10f_t\\approx1{,}6$ kHz", "d) tratto orizzontale a 20 dB fino a 159 Hz, poi −20 dB/dec (passa basso); la retta incontra 0 dB a 1,59 kHz."] },
    { t: "sol", n: "9", righe: ["a) in mezzo periodo (0,5 ms) sale di 4 V: $\\frac{4}{0{,}5\\cdot10^{-3}}=8000$ V/s", "b) $v_o=-RC\\frac{dv_i}{dt}=-10^{-4}\\cdot(\\pm8000)=\\mp0{,}8$ V: <b>onda quadra</b> di ±0,8 V a 1 kHz (negativa mentre l'ingresso sale)", "c) $f_t=\\frac{1}{2\\pi R_SC}=15{,}9$ kHz; alta frequenza $-\\frac{R}{R_S}=-10$; deriva per $f<f_t/10=1{,}59$ kHz: a 1 kHz sì."] },

    { t: "sez", testo: "D · Comparatori, Schmitt, limitatori" },
    { t: "sol", n: "10", righe: ["a) $V_{REF}=12\\cdot\\frac{10}{30+10}=3$ V &nbsp; b) 2 V < 3 V → $-12$ V; 5 V > 3 V → $+12$ V &nbsp; c) gradino in $v_i=3$ V, da −12 a +12 V."] },
    { t: "sol", n: "11", righe: ["$V_{T\\pm}=\\pm12\\cdot\\frac{10}{10+47}=\\pm2{,}11$ V; $V_H=4{,}21$ V. Caratteristica invertita: uscita $+V_{sat}$ a sinistra, scende a $-V_{sat}$ quando $v_i$ supera +2,11 V e risale solo sotto −2,11 V."] },
    { t: "sol", n: "12", righe: ["a) $V_{T\\pm}=\\pm13\\cdot\\frac{10}{100}=\\pm1{,}3$ V; $V_H=2{,}6$ V", "b) $V_H=2V_{sat}\\frac{R_1}{R_2}$ → $\\frac{R_1}{R_2}=\\frac{1}{24}$ → $R_1=4{,}17$ kΩ; commerciale <b>3,9 kΩ</b> ($V_H=0{,}94$ V) o 4,7 kΩ (1,13 V)."] },
    { t: "sol", n: "13", righe: ["$V_{TM}=V_R\\frac{R_2}{R_1+R_2}=2\\cdot\\frac{22}{24{,}2}=1{,}82$ V; $V_H=2\\cdot12\\cdot\\frac{2{,}2}{24{,}2}=2{,}18$ V", "$V_{T+}=\\frac{2\\cdot22+12\\cdot2{,}2}{24{,}2}=2{,}91$ V; $V_{T-}=\\frac{44-26{,}4}{24{,}2}=0{,}73$ V (= $V_{TM}\\pm V_H/2$)"] },
    { t: "sol", n: "14", righe: ["$V_{TM}=3\\left(1+\\frac{1}{100}\\right)=3{,}03$ V; $V_H=2\\cdot15\\cdot\\frac{1}{100}=0{,}3$ V; $V_{T+}=3{,}18$ V, $V_{T-}=2{,}88$ V. Sì: 0,2 Vpp < 0,3 V di isteresi, niente commutazioni multiple."] },
    { t: "sol", n: "15", righe: ["a) $V_Z+V_F=5{,}4$ V &nbsp; b) $v_i=0{,}3$ → $-3$ V (lineare, $G=-10$); $v_i=-0{,}3$ → $+3$ V; $v_i=-1$ → sarebbe +10 V: <b>limitata a 5,4 V</b> &nbsp; c) uscita positiva oltre 5,4 V: $v_i<-0{,}54$ V"] },
    { t: "sol", n: "16", righe: ["a) 1 V → BASSA 0,2 V; 3 V → ALTA 5 V; 5 V → BASSA 0,2 V &nbsp; b) $4=12\\cdot\\frac{10}{R+10}$ → $R=20$ kΩ"] },
  ],
};
