// Spiegazione completa dell'esercizio di simulazione del laboratorio di elettronica del 10/12/2026:
// LM35 (0-70 °C, 0-700 mV) condizionato a 0-5 V con un amplificatore non invertente (µA741, nomi Ri/Rf del laboratorio).
// Fonte: nota Saber Elettronica/26-12-10 simulazione laboratorio elettronica (p. 1); convenzioni da laboratorio/spiegazione.js §14.
// Numeri controllati da verifica.py; figure da disegna.py.
const svg = (nome, alto) => `<img src="img/${nome}.svg" style="height:${alto}mm;max-width:100%;object-fit:contain;display:block;margin:1.5mm auto">`;
const facile = (righe, titolo = "Detto semplice") => ({ t: "box", tipo: "facile", titolo, righe });
const occhio = (righe, titolo = "Occhio") => ({ t: "box", tipo: "occhio", titolo, righe });
const memo = (righe, titolo) => ({ t: "box", tipo: "memo", titolo, righe });
const passi = (titolo, righe) => ({ t: "box", tipo: "passi", titolo, righe });

module.exports = {
  titolo: "Simulazione LM35 e non invertente",
  blocchi: [
    { t: "titolo", testo: "LM35 e condizionamento con l'amplificatore non invertente",
      sotto: "esercizio di simulazione del laboratorio di elettronica, 10/12/2026 · spiegato semplice e svolto passo per passo · bordo spesso = da sapere a memoria" },

    { t: "sez", testo: "1 · La consegna" },
    { t: "p", testo: "Lo schema dell'esercizio è una <b>catena di misura</b>: un sensore di temperatura LM35 seguito da un blocco di <b>condizionamento</b>. Sotto ogni freccia sono scritti i due estremi del segnale:" },
    { t: "p", testo: svg("catena", 22) },
    { t: "tab", intest: ["", "temperatura", "uscita dell'LM35", "uscita del condizionamento"], larghezze: ["16%", "24%", "28%", "32%"], righe: [
      ["minimo", "0 °C", "0 V", "0 V"],
      ["massimo", "$T$ = ? (da calcolare)", "700 mV", "5 V"],
    ] },
    { t: "p", testo: "La consegna chiede due cose: <b>1)</b> calcolare la temperatura massima $T$; <b>2)</b> dimensionare il condizionamento, cioè scegliere il circuito e il valore dei suoi componenti. Il circuito richiesto è un <b>amplificatore non invertente</b> con l'operazionale µA741." },
    facile(["Il sensore «parla» a voce troppo bassa (al massimo 0,7 V). Il condizionamento è il <b>microfono</b> che alza il volume fino a 5 V, la «voce» che l'ingresso analogico di Arduino (ADC) sa ascoltare meglio."]),

    { t: "sez", testo: "2 · Il sensore LM35" },
    { t: "due", sx: [
      { t: "p", testo: "L'LM35 è un sensore di temperatura <b>integrato</b> con tre piedini: $+V_S$ (alimentazione, da 4 a 30 V), $V_{out}$ (uscita) e GND. Dà in uscita una tensione <b>proporzionale</b> alla temperatura in gradi Celsius:" },
      memo(["$$V_{LM35}=10\\,\\frac{\\text{mV}}{°\\text{C}}\\cdot T\\qquad 0\\text{ °C}\\to0\\text{ V}$$"]),
      { t: "p", testo: "Il numero 10 mV/°C si chiama <b>sensibilità</b> (o fattore di scala): ogni grado in più fa salire l'uscita di 10 mV. Il legame è una retta che passa per l'origine, quindi il sensore è <b>lineare</b> e non serve nessuna tabella di conversione." },
    ], dx: [
      facile(["È un righello: 1 grado = 1 centimetro… solo che qui 1 grado = 10 millivolt. A 25 °C esce 0,25 V, a 70 °C esce 0,70 V."]),
      occhio(["Con l'alimentazione singola (configurazione base) l'LM35 misura da circa <b>+2 °C</b> in su. Per leggere davvero fino a 0 °C, o sotto zero, serve una tensione negativa sul piedino GND tramite una resistenza. Nell'esercizio si considera ideale: 0 °C → 0 V."]),
      { t: "p", testo: "Valori tipici: campo completo da −55 a +150 °C, precisione di circa ±0,5 °C a 25 °C." },
    ] },

    { t: "sez", testo: "3 · Parte 1: calcolare la temperatura" },
    { t: "due", sx: [
      { t: "p", testo: "Si conosce l'uscita massima del sensore (700 mV) e la sua sensibilità. Basta girare la formula del sensore:" },
      memo(["$$T=\\frac{V_{LM35}}{10\\text{ mV/°C}}$$"]),
      passi("Svolgimento", [
        "$T_{max}=\\dfrac{700\\text{ mV}}{10\\text{ mV/°C}}=70$ °C",
        "il campo di misura è quindi <b>0 ÷ 70 °C</b>",
      ]),
    ], dx: [
      occhio(["La temperatura si trova <b>dividendo</b> la tensione per 10 mV/°C, non moltiplicando. Controllo veloce con le unità: $\\frac{\\text{mV}}{\\text{mV/°C}}=$ °C."]),
      occhio(["Non mescolare volt e millivolt: o $\\frac{700\\text{ mV}}{10\\text{ mV/°C}}$ oppure $\\frac{0{,}7\\text{ V}}{0{,}01\\text{ V/°C}}$. Il risultato è lo stesso, 70 °C."]),
    ] },

    { t: "sez", testo: "4 · Perché serve il condizionamento" },
    { t: "due", sx: [
      { t: "p", testo: "Il segnale va letto da un convertitore A/D (per esempio quello di Arduino: 10 bit, da 0 a 5 V). Il convertitore divide i 5 V in $2^{10}=1024$ gradini:" },
      memo(["$$\\text{LSB}=\\frac{5\\text{ V}}{1024}\\approx4{,}88\\text{ mV}$$"]),
      { t: "p", testo: "<b>Senza condizionamento</b> lo 0,7 V del sensore usa solo 143 gradini su 1024 (il 14 %) e ogni gradino vale $\\frac{4{,}88}{10}\\approx0{,}49$ °C." },
      { t: "p", testo: "<b>Con il condizionamento</b> il segnale arriva fino a 5 V e usa tutti i 1024 gradini: ogni gradino vale circa <b>0,068 °C</b>, una misura circa 7 volte più fine." },
    ], dx: [
      facile(["Se misuri un oggetto di 7 cm con un righello di 50 cm graduato ogni 5 mm, usi pochissime tacche. Ingrandisci l'oggetto fino a 50 cm e usi tutto il righello."]),
      { t: "box", titolo: "Perché proprio il non invertente", righe: [
        "• <b>guadagno positivo</b>: l'uscita sale quando sale la temperatura (l'invertente darebbe da 0 a −5 V)",
        "• <b>resistenza d'ingresso altissima</b>: il segnale entra nel morsetto +, dove non scorre corrente, quindi il sensore non viene caricato",
        "• <b>niente offset</b>: lo zero coincide già (0 V → 0 V), quindi basta amplificare. Se il sensore partisse da una tensione diversa da zero servirebbe il differenziale con $V_r$, come nell'esercizio sull'umidità",
      ] },
    ] },

    { t: "sez", testo: "5 · L'amplificatore non invertente" },
    { t: "due", sx: [
      { t: "p", testo: svg("circuito", 48) },
      { t: "p", testo: "Il segnale dell'LM35 ($V_{in}$) entra nel morsetto <b>non invertente (+)</b>. $R_f$ (resistenza di retroazione) va dall'uscita al morsetto −; $R_i$ va dal morsetto − a massa. Il µA741 è alimentato con l'alimentatore duale a ±15 V (piedini 7 e 4)." },
    ], dx: [
      passi("Da dove viene la formula", [
        "1. retroazione negativa → <b>cortocircuito virtuale</b>: $V^-=V^+=V_{in}$",
        "2. nel morsetto − non entra corrente, quindi $R_f$ e $R_i$ sono attraversate dalla <b>stessa</b> corrente: formano un <b>partitore</b> di $V_{out}$",
        "3. $V^-=V_{out}\\cdot\\dfrac{R_i}{R_i+R_f}=V_{in}$",
        "4. $\\dfrac{V_{out}}{V_{in}}=\\dfrac{R_i+R_f}{R_i}$",
      ]),
      memo(["$$G=\\frac{V_{out}}{V_{in}}=1+\\frac{R_f}{R_i}$$"]),
      { t: "p", testo: "Condizioni: operazionale ideale (guadagno ad anello aperto molto grande) e uscita <b>non in saturazione</b>. Il guadagno è sempre $\\geq1$; con $R_f=0$ diventa l'inseguitore ($G=1$)." },
    ] },

    { t: "sez", testo: "6 · Parte 2: dimensionare il non invertente" },
    { t: "due", sx: [
      passi("Passo 1: guadagno richiesto", [
        "$G=\\dfrac{V_{out,max}}{V_{in,max}}=\\dfrac{5\\text{ V}}{0{,}7\\text{ V}}\\approx7{,}14$",
      ]),
      passi("Passo 2: rapporto tra le resistenze", [
        "$1+\\dfrac{R_f}{R_i}=7{,}14\\;\\Rightarrow\\;\\dfrac{R_f}{R_i}=G-1\\approx6{,}14$",
      ]),
      passi("Passo 3: si fissa una resistenza", [
        "$R_i=10$ kΩ (valori tra 1 e 100 kΩ: né correnti alte né troppo rumore)",
        "$R_f=(G-1)\\cdot R_i=6{,}14\\cdot10\\text{ k}\\Omega\\approx61{,}4$ kΩ",
      ]),
      passi("Passo 4: verifica", [
        "$V_{out}=0{,}7\\cdot\\left(1+\\dfrac{61{,}4}{10}\\right)=0{,}7\\cdot7{,}14=5$ V ✔",
        "a 0 °C: $V_{out}=0\\cdot7{,}14=0$ V ✔",
      ]),
      memo(["$$G=\\frac{V_{out,max}}{V_{in,max}}\\qquad R_f=(G-1)\\,R_i$$"], "Formula di progetto"),
    ], dx: [
      { t: "p", testo: "<b>61,4 kΩ non esiste</b> tra le resistenze in commercio. Nel simulatore si può scrivere il valore esatto; sul banco ci sono tre strade:" },
      { t: "tab", intest: ["scelta", "$G$", "$V_{out}$ a 70 °C", "errore"], larghezze: ["40%", "16%", "24%", "20%"], righe: [
        ["$R_i=10$ k, $R_f=61{,}4$ k (simulazione)", "7,14", "5,00 V", "0"],
        ["$R_i=10$ k, $R_f=56$ k + trimmer 10 k", "7,14", "5,00 V", "si tara a 0"],
        ["E12: $R_i=5{,}6$ k, $R_f=33$ k", "6,89", "4,82 V", "−3,5 %"],
        ["E24: $R_i=10$ k, $R_f=62$ k", "7,20", "5,04 V", "+0,8 %"],
      ] },
      { t: "p", testo: "<b>Trimmer</b>: 56 kΩ fissi più un trimmer da 10 kΩ regolato a circa 5,4 kΩ. Si scalda l'LM35 a una temperatura nota (o si mette 0,7 V con l'alimentatore al posto del sensore) e si gira il trimmer finché l'uscita segna 5 V. È la soluzione più precisa." },
      { t: "p", testo: "<b>E12</b>: la coppia migliore è 5,6 kΩ e 33 kΩ. Il guadagno resta un po' sotto, quindi i 5 V si raggiungono solo a circa 72,5 °C: va bene, perché l'uscita non supera mai i 5 V nel campo di misura. Come in laboratorio, dopo aver scelto i valori commerciali si <b>ricalcola</b> il guadagno." },
      occhio(["Errore tipico: porre $\\frac{R_f}{R_i}=G$ e dimenticare l'«1+». Con $R_f=71{,}4$ kΩ il guadagno sarebbe 8,14 e a 70 °C uscirebbero 5,7 V."]),
    ] },

    { t: "sez", testo: "7 · La legge finale e i valori attesi" },
    { t: "due", sx: [
      { t: "p", testo: "Mettendo insieme sensore e amplificatore si ottiene la legge di tutta la catena:" },
      memo(["$$V_{out}=G\\cdot10\\,\\tfrac{\\text{mV}}{°\\text{C}}\\cdot T\\approx71{,}4\\,\\tfrac{\\text{mV}}{°\\text{C}}\\cdot T$$", "$$T=\\frac{V_{out}}{71{,}4\\text{ mV/°C}}$$"]),
      { t: "p", testo: "Esempi: se il voltmetro segna 2,5 V, la temperatura è $\\frac{2500}{71{,}4}=35$ °C; con 1 V sono 14 °C." },
      { t: "tab", intest: ["$T$ (°C)", "$V_{in}$ (V)", "$V_{out}$ (V)"], righe: [
        ["0", "0", "0"], ["10", "0,10", "0,71"], ["20", "0,20", "1,43"], ["30", "0,30", "2,14"],
        ["40", "0,40", "2,86"], ["50", "0,50", "3,57"], ["60", "0,60", "4,29"], ["70", "0,70", "5,00"],
      ] },
    ], dx: [
      { t: "p", testo: svg("grafico", 62) },
      { t: "p", testo: "Il grafico è una retta che passa per l'origine con pendenza 71,4 mV/°C. La retta tratteggiata (resistenze E12) è un po' più bassa: a 70 °C arriva a 4,82 V." },
      facile(["Ogni grado in più, l'uscita sale di circa 71 mV invece dei 10 mV del sensore da solo: il condizionamento ha «allungato» la scala di 7,14 volte."]),
    ] },

    { t: "sez", testo: "8 · Alimentazione, saturazione e correnti" },
    { t: "due", sx: [
      { t: "p", testo: "<b>Saturazione</b>: con ±15 V il µA741 arriva al massimo a $V_{sat}\\approx13{,}8$ V. L'ingresso che lo manda in saturazione è $V_{in}=\\frac{13{,}8}{7{,}14}\\approx1{,}93$ V, cioè circa 193 °C: più dei 150 °C che l'LM35 può misurare. Quindi l'amplificatore <b>non satura mai</b>." },
      { t: "p", testo: "<b>Correnti</b>: a 5 V in uscita, in $R_f+R_i=71{,}4$ kΩ scorrono circa 70 µA, molto meno dei ~25 mA che il µA741 può dare." },
    ], dx: [
      occhio(["Con una sola alimentazione da 5 V il µA741 <b>non</b> arriva a 5 V in uscita (resta 1÷2 V sotto). Va alimentato a ±15 V (o almeno +12 V), oppure si usa un operazionale <b>rail-to-rail</b>."]),
      occhio(["Sopra i 70 °C l'uscita supera i 5 V: se all'uscita c'è l'ingresso di Arduino, va protetto (per esempio con uno zener da 5,1 V e una resistenza in serie), perché più di 5 V lo possono danneggiare."]),
    ] },

    { t: "sez", testo: "9 · Come si fa la simulazione" },
    { t: "due", sx: [
      passi("Montaggio nel simulatore", [
        "1. operazionale µA741 (o LM741) con +15 V sul piedino 7 e −15 V sul piedino 4, massa in comune",
        "2. al posto dell'LM35 un <b>generatore di tensione continua</b> $V_{in}$ sul morsetto + (oppure il modello LM35, se c'è)",
        "3. $R_i$ dal morsetto − a massa, $R_f$ dall'uscita al morsetto −",
        "4. un voltmetro (o una sonda) su $V_{out}$ verso massa",
      ]),
      passi("Misure", [
        "5. porta $V_{in}$ a 0; 0,1; 0,2 … 0,7 V (cioè 0, 10 … 70 °C)",
        "6. scrivi $V_{out}$ in una tabella accanto ai valori teorici della §7",
        "7. calcola il guadagno reale $G_{reale}=\\frac{V_{out}}{V_{in}}$ e lo scarto %",
      ]),
    ], dx: [
      memo(["$$\\text{scarto \\%}=\\frac{G_{reale}-G_{teorico}}{G_{teorico}}\\cdot100$$"]),
      { t: "p", testo: "Con le resistenze ideali (10 kΩ e 61,4 kΩ) il simulatore deve dare praticamente 5,00 V a 0,7 V. Con la coppia E12 deve dare circa 4,82 V: lo scarto del −3,5 % viene dalle resistenze, non dall'errore di misura." },
      occhio(["Se l'uscita resta ferma a circa +14 V o −14 V, l'operazionale è in saturazione: di solito $R_f$ e $R_i$ sono scambiate tra loro, o il segnale è entrato nel morsetto sbagliato."]),
    ] },

    { t: "sez", testo: "10 · Riassunto della procedura" },
    { t: "due", sx: [
      passi("Dal sensore al circuito", [
        "1. $T_{max}=\\dfrac{V_{in,max}}{10\\text{ mV/°C}}$",
        "2. $G=\\dfrac{V_{out,max}}{V_{in,max}}$",
        "3. si fissa $R_i$ (1÷100 kΩ)",
        "4. $R_f=(G-1)\\,R_i$",
        "5. valori commerciali (E12) o trimmer, poi si ricalcola $G$",
        "6. si controlla la saturazione: $V_{in}\\cdot G<V_{sat}$",
      ]),
    ], dx: [
      { t: "tab", intest: ["grandezza", "risultato"], larghezze: ["50%", "50%"], righe: [
        ["campo di misura", "0 ÷ 70 °C"],
        ["guadagno $G$", "7,14"],
        ["$R_i$", "10 kΩ"],
        ["$R_f$", "61,4 kΩ (56 k + trimmer 10 k)"],
        ["coppia E12", "5,6 kΩ e 33 kΩ, $G=6{,}89$"],
        ["legge d'uscita", "$V_{out}=71{,}4$ mV/°C $\\cdot T$"],
        ["alimentazione", "±15 V"],
      ] },
      { t: "p", testo: "<b>Fonti</b>: nota Saber «26-12-10 simulazione laboratorio elettronica» (p. 1: schema e consegna); per Ri/Rf, ±15 V, E12 e $V_{sat}$ la spiegazione del laboratorio (§1 e §14). Nella nota la seconda pagina è vuota e non ci sono errori." },
    ] },
  ],
};
