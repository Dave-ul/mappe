// Soluzioni di esercizi.js; ogni numero è controllato da verifica_esercizi.py. Dalla radice del repo:
// node genera_doc.js laboratorio/soluzioni.js ~/Documenti/Scuola/Fonti/Elettronica/Spiegazioni/Soluzioni_laboratorio_elettronica.pdf
module.exports = {
  titolo: "Soluzioni · Laboratorio di elettronica",
  blocchi: [
    { t: "titolo", testo: "Soluzioni: laboratorio di elettronica",
      sotto: "Correggi con una penna di un altro colore; i valori misurati in laboratorio possono scostarsi di qualche per cento." },

    { t: "sez", testo: "A · Strumenti e segnali" },
    { t: "sol", n: "E1", righe: [
      "$V_{pp}=3{,}4\\cdot2=6{,}8$ V; $\\ V_p=\\frac{V_{pp}}{2}=3{,}4$ V; $\\ V_{eff}=\\frac{V_p}{\\sqrt2}\\approx2{,}40$ V",
      "$T=5\\cdot0{,}5=2{,}5$ ms; $\\ f=\\frac1T=400$ Hz",
    ] },
    { t: "sol", n: "E2", righe: [
      "massimo $1+4=5$ V, minimo $1-4=-3$ V. In <b>DC</b> vedi la sinusoide spostata in su di 1 V; in <b>AC</b> il condensatore d'ingresso toglie la continua e la vedi centrata sullo zero (da $-4$ a $+4$ V).",
    ] },
    { t: "sol", n: "E3", righe: [
      "$R=\\frac{V_{CC}-V_{LED}}{I_{LED}}=\\frac{12-2}{0{,}015}\\approx667$ Ω → E12: <b>680 Ω</b> (il valore sopra, così la corrente non supera i 15 mA)",
      "$I=\\frac{10}{680}\\approx14{,}7$ mA ✓",
    ] },
    { t: "sol", n: "E4", righe: [
      "le due sezioni regolate a 15 V vanno <b>in serie</b>: il negativo della prima col positivo della seconda. Quel punto centrale è la <b>massa</b> (0 V); i morsetti liberi danno +15 V e −15 V, che vanno ai piedini 7 e 4 del µA741.",
    ] },

    { t: "sez", testo: "B · Comparatore e amplificatori" },
    { t: "sol", n: "E5", righe: [
      "ad anello aperto il 741 satura: $|V_{sat}|\\approx V_{CC}-1=11$ V. Uscita $+11$ V quando $v_+>v_-$, cioè quando la sinusoide supera 1 V; altrimenti $-11$ V: un'<b>onda quadra</b> non simmetrica",
      "$2\\sin\\theta>1\\Rightarrow\\sin\\theta>\\frac12\\Rightarrow30°<\\theta<150°$: alta per $\\frac{120°}{360°}=\\frac13$ del periodo (duty cycle ≈ 33 %)",
    ] },
    { t: "sol", n: "E6", righe: [
      "$A_v=-\\frac{R_f}{R_i}=-\\frac{22}{2{,}2}=-10$; uscita sinusoidale di <b>5 V di picco</b>, in <b>opposizione di fase</b> (sfasata di 180°)",
      "satura quando $10\\,V_{in}>13{,}8$ V: $V_{in,max}=1{,}38$ V di picco",
    ] },
    { t: "sol", n: "E7", righe: [
      "$A_v=1+\\frac{R_f}{R_i}=6\\Rightarrow R_f=5R_i=5$ kΩ → E12: <b>4,7 kΩ</b> (oppure 5,6 kΩ)",
      "ricalcolo: $A_v=1+\\frac{4{,}7}{1}=5{,}7$ (con 5,6 kΩ: 6,6). Il guadagno reale si scrive sempre dopo aver scelto i valori commerciali.",
    ] },
    { t: "sol", n: "E8", righe: [
      "$V_{out}=-R_f\\left(\\frac{V_1}{R_1}+\\frac{V_2}{R_2}\\right)=-\\left(\\frac{20}{10}\\cdot0{,}5+\\frac{20}{20}\\cdot(-0{,}2)\\right)=-(1-0{,}2)=-0{,}8$ V",
    ] },
    { t: "sol", n: "E9", righe: [
      "$V_{out}=\\frac{R_f}{R_i}(V_2-V_1)=10\\cdot0{,}2=2$ V",
      "scarto $=\\frac{|2{,}0-1{,}9|}{2{,}0}\\cdot100=5\\,\\%$: tolleranze delle resistenze (5 %), op-amp non ideale (guadagno e offset finiti), errori di lettura",
    ] },
    { t: "sol", n: "E10", righe: [
      "a) partitore: $\\frac{1}{10+1}\\approx0{,}09$, cioè arriva solo il <b>9 %</b> della tensione. Con l'inseguitore ($R_{in}$ altissima, $R_{out}$ bassissima) arriva tutta: $V_{out}=V_{in}$",
      "b) $I=\\frac{5}{100}=50$ mA: <b>no</b>, il µA741 dà al massimo circa ±25 mA e l'uscita si limita",
    ] },

    { t: "sez", testo: "C · Condizionamento dei sensori" },
    { t: "sol", n: "E11", righe: [
      "a 100 °C l'LM35 dà $10\\text{ mV}\\cdot100=1$ V; serve un <b>non invertente</b> (non capovolge e non carica il sensore) con $A_v=\\frac{10}{1}=10$",
      "$1+\\frac{R_f}{R_i}=10\\Rightarrow R_f=9$ kΩ → E12: <b>8,2 kΩ</b> (o 10 kΩ) → $A_v=9{,}2$: a 100 °C escono 9,2 V",
      "$V_{in,max}=\\frac{13{,}8}{9{,}2}=1{,}5$ V → $T_{max}=\\frac{1{,}5\\text{ V}}{0{,}01\\text{ V/°C}}=150$ °C (si <b>divide</b> per 10 mV/°C)",
    ] },
    { t: "sol", n: "E12", righe: [
      "$\\frac{R_3}{R_2}=\\frac{V_{o,max}-V_{o,min}}{V_{s,max}-V_{s,min}}=\\frac{5-0}{2{,}5-0{,}5}=2{,}5$; $\\ V_r=V_{s,min}-V_{o,min}\\frac{R_2}{R_3}=0{,}5$ V",
      "controllo: $2{,}5(0{,}5-0{,}5)=0$ V e $2{,}5(2{,}5-0{,}5)=5$ V ✓; con $R_2=10$ kΩ serve $R_3=25$ kΩ",
      "con $R_3=27$ kΩ (E12) il guadagno è 2,7 e al massimo escono $2{,}7\\cdot2=5{,}4$ V invece di 5",
    ] },
  ],
};
