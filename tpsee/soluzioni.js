// Soluzioni di esercizi.js (TPSEE), numeri controllati da verifica_esercizi.py.
// Dalla radice del repo: node genera_doc.js tpsee/soluzioni.js ~/Documenti/Scuola/Fonti/TPSEE/Spiegazioni/Soluzioni_TPSEE.pdf
module.exports = {
  titolo: "Soluzioni · TPSEE",
  blocchi: [
    { t: "titolo", testo: "Soluzioni: esercizi di TPSEE", sotto: "Correggi con una penna di un altro colore · numeri ricontrollati al computer" },

    { t: "sez", testo: "A · Domande" },
    { t: "sol", n: "A1", righe: ["Un conduttore percorso da corrente in un campo magnetico subisce una forza: sulle spire del rotore nasce una <b>coppia</b> $C=F\\cdot d$. Ruotando, le spire generano una f.c.e.m. $e=k_e\\,\\omega$ che si oppone all'alimentazione: cresce con la velocità."] },
    { t: "sol", n: "A2", righe: ["Serie di $V_g$, $R$, $L$ e generatore $e$. Elettrica: $V_g-RI-L\\frac{dI}{dt}-k_e\\omega=0$; meccanica: $k_{me}I-C_{res}-k_{att}\\omega-J\\frac{d\\omega}{dt}=0$; a regime $V_g-RI-k_e\\omega=0$."] },
    { t: "sol", n: "A3", righe: ["$C_{me}(\\omega)=\\frac{k_{me}V_g}{R}-\\frac{k_{me}k_e}{R}\\omega$: retta decrescente. Punti: <b>spunto</b> ($\\omega=0$, coppia massima $\\frac{k_{me}V_g}{R}$) e <b>vuoto</b> ($C=0$, $\\omega_0=\\frac{V_g}{k_e}$). Con più $V_g$ la retta si sposta parallela verso l'alto."] },
    { t: "sol", n: "A4", righe: ["ENA = 0: spento, gira libero · 1-0-0 e 1-1-1: fermo, frenato · 1-0-1: un verso · 1-1-0: l'altro verso. Velocità: PWM su ENA, $V_{media}=D\\cdot V_{al}$."] },
    { t: "sol", n: "A5", righe: ["Incrementale: conta impulsi (canali A, B sfasati di 90°, Z una volta al giro): dà spostamenti, non la posizione all'accensione. Assoluto: una corona per bit, legge subito la posizione. Flip-flop D: A su D, B sul clock; sul fronte di salita di B si copia A: Q = 1 in un verso, Q = 0 nell'altro."] },
    { t: "sol", n: "A6", righe: ["Tra due posizioni vicine cambia <b>un bit solo</b>: se la lettura capita durante il passaggio si legge il valore vecchio o il nuovo, mai un numero lontano (in binario possono cambiare più bit insieme, letti in tempi diversi)."] },
    { t: "sol", n: "A7", righe: ["Con $V_{AK}>0$ un impulso di corrente sul gate lo <b>innesca</b>; poi resta acceso anche senza comando (<b>autoritenuta</b>); si spegne quando la corrente scende sotto la corrente di mantenimento $I_H$ (a fine semionda, in alternata)."] },
    { t: "sol", n: "A8", righe: ["<b>Sensore</b> (trasduttore): grandezza fisica → grandezza elettrica, spesso piccola · <b>condizionamento</b>: amplifica, filtra, aggiunge offset per stare in 0÷5 V · <b>convertitore A/D</b>: analogico → numero (Arduino: 10 bit, A0÷A5; più ingressi con un multiplexer) · <b>microcontrollore</b> che elabora · <b>azionamento di potenza</b> (es. L298) e <b>attuatore</b> (LED, display, motori, buzzer) che agiscono sul mondo."] },

    { t: "sez", testo: "B · Motore in c.c." },
    { t: "sol", n: "1", righe: [
      "a) $\\omega_0=\\frac{V_g}{k_e}=\\frac{24}{0{,}1}=240$ rad/s → $n=\\frac{60\\cdot240}{2\\pi}=2292$ giri/min",
      "b) $I_{sp}=\\frac{V_g}{R}=12$ A; $C_{sp}=k_{me}I_{sp}=1{,}2$ N·m",
      "c) $I=\\frac{C}{k_{me}}=\\frac{0{,}5}{0{,}1}=5$ A; $\\omega=\\frac{V_g-RI}{k_e}=\\frac{24-10}{0{,}1}=140$ rad/s = 1337 giri/min",
      "d) $P_{el}=V_gI=120$ W; $P_{mecc}=C\\omega=70$ W; $P_R=RI^2=50$ W: 120 = 70 + 50 ✓",
      "e) $C_{me}=1{,}2-0{,}005\\,\\omega$; con $\\omega=140$: $1{,}2-0{,}7=0{,}5$ N·m ✓",
    ] },
    { t: "sol", n: "2", righe: ["$\\omega=\\frac{2\\pi\\cdot3000}{60}=314{,}2$ rad/s; a vuoto $V_g=k_e\\omega$ → $k_e=\\frac{12}{314{,}2}=0{,}0382$ V·s/rad. Bloccato $\\omega=0$: $R=\\frac{12}{4}=3$ Ω. $C_{sp}=k_{me}\\cdot4=0{,}153$ N·m."] },

    { t: "sez", testo: "C · PWM e passo-passo" },
    { t: "sol", n: "3", righe: ["a) $D=\\frac{0{,}25}{1}=25$ %; $V_{media}=0{,}25\\cdot12=3$ V &nbsp; b) $0{,}25\\cdot255\\approx64$ &nbsp; c) $\\frac{512\\cdot255}{1023}=127$ (map tronca)"] },
    { t: "sol", n: "4", righe: ["a) $\\frac{360°}{200}=1{,}8°$ &nbsp; b) $n=\\frac{60\\cdot400}{200}=120$ giri/min &nbsp; c) 0,9° (400 mezzi passi) &nbsp; d) $\\frac{90}{1{,}8}=50$ passi &nbsp; e) $f=\\frac{300\\cdot200}{60}=1000$ Hz"] },

    { t: "sez", testo: "D · Acquisizione e sensori" },
    { t: "sol", n: "5", righe: ["a) $q=\\frac{5}{1024}=4{,}88$ mV &nbsp; b) $\\frac{1{,}25}{0{,}00488}=256$ &nbsp; c) $700\\cdot4{,}88$ mV $=3{,}42$ V &nbsp; d) $\\frac{5}{4096}=1{,}22$ mV"] },
    { t: "sol", n: "6", righe: ["a) $0{,}5+0{,}25=0{,}75$ V &nbsp; b) $T=100\\cdot0{,}95-50=45$ °C &nbsp; c) $V=154\\cdot\\frac{5}{1024}=0{,}752$ V → $T=25{,}2$ °C &nbsp; d) $0{,}4$ V → $N=81$"] },

    { t: "sez", testo: "E · Encoder e Gray" },
    { t: "sol", n: "7", righe: ["a) $\\alpha_1=\\frac{360°}{500}=0{,}72°$ &nbsp; b) $125\\cdot0{,}72=90°$ &nbsp; c) $n=\\frac{10000}{500}\\cdot60=1200$ giri/min &nbsp; d) $v=\\frac{\\pi\\cdot0{,}06\\cdot1200}{60}=3{,}77$ m/s &nbsp; e) $s_i=\\frac{\\pi\\cdot60\\text{ mm}}{500}=0{,}377$ mm"] },
    { t: "sol", n: "8", righe: [
      "a) 0101 → 0, 0⊕1 = 1, 1⊕0 = 1, 0⊕1 = 1 → <b>0111</b>; 0110 → <b>0101</b>",
      "b) Gray 1101 → 1, 1⊕1 = 0, 0⊕0 = 0, 0⊕1 = 1 → <b>1001</b> (9); Gray 0100 → <b>0111</b> (7)",
      "c) $\\frac{360°}{2^8}=1{,}41°$ &nbsp; d) 0111 → 1000: cambiano <b>4</b> bit in binario, <b>1</b> in Gray (0100 → 1100): niente letture sbagliate a metà passaggio",
    ] },

    { t: "sez", testo: "F · SCR" },
    { t: "sol", n: "9", righe: ["a) $V_{Max}=230\\cdot\\sqrt2=325$ V &nbsp; b) solo nella semionda <b>positiva</b> ($V_{AK}>0$), dopo l'impulso sul gate &nbsp; c) a fine semionda, quando la corrente scende sotto $I_H$ &nbsp; d) circa zero: acceso $V_{AK}\\approx0$, spento $I_{AK}\\approx0$, quindi $P=V_{AK}I_{AK}\\approx0$"] },
  ],
};
