// Secondo foglio della mappa di TPSEE (2026-12-15): tiristori (SCR, TRIAC), misure, sensori e trasduttori
// (TMP36, dinamo tachimetrica, effetto Hall, sensori capacitivi). Il primo foglio (motore, encoder, azionamenti,
// acquisizione) sta in ../tpsee/mappa_mentale.js. Fonte unica: la spiegazione completa in ../tpsee/parti/.
// Dalla radice del repo:
// node genera_albero.js tpsee-sensori ~/Documenti/Scuola/Mappe/TPSEE/Mappa_TPSEE_sensori.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const IMG = "../tpsee/img/";

const facciate = [
  {
    centro: "TPSEE · tiristori: SCR<br><small>interruttori per l'alternata e le grandi potenze</small>",
    rami: [
      { n: 1, h: "Tiristori", forma: "gruppo", foglie: [
        { t: "SCR" }, { t: "TRIAC" }, { t: "DIAC" }, { t: "GTO" }, { t: "IGBT" }, { t: "MCT" },
        { t: "transistor: acceso solo se polarizzato, solo in continua" },
      ] },
      { n: 2, h: "SCR: struttura", img: IMG + "scr_struttura.svg", alto: 40, foglie: [
        { t: "<b>PNPN</b>: 3 giunzioni $J_1$, $J_2$, $J_3$" },
        { t: "$V_{AK}>0$: $J_2$ inversa · $V_{AK}<0$: $J_1$, $J_3$ inverse" },
        { t: "$T_1$ PNP + $T_2$ NPN: collettore dell'uno = base dell'altro → si tengono accesi, saturi" },
        { t: "G = base di $T_2$ · $I_A=I_{E1}$" },
        { t: "<b>SCR</b> (Silicon Controlled Rectifier): diodo rettificatore che entra in conduzione col <b>gate</b>" },
      ] },
      { n: 3, h: "SCR: schema", img: "../tpsee2/img/scr.svg", alto: 28, foglie: [] },
      { n: 4, h: "SCR: vedo → succede", foglie: [
        { t: tab(null, [
          ["<b>innesco</b>", "$V_{AK}>0$ + impulso su G → conduce A → K"],
          ["<b>autoritenuta</b>", "acceso: resta acceso anche senza G"],
          ["<b>spegnimento</b>", "$I_A<I_H$ (mantenimento) → si spegne"],
          ["inversa", "$V_{AK}<0$ → non conduce"],
        ]) },
      ] },
      { n: 5, h: "Caratteristica", img: IMG + "scr_caratteristica.svg", alto: 36, foglie: [
        { t: "OFF: $0<V_{AK}<V_{BO}$, $I_A$ molto bassa" },
        { t: "$V_{BO}$ (<b>breakover</b>): innesca anche senza gate" },
        { t: "ON: $V_{AK}\\approx0$, $I_A$ la decide il circuito" },
        { t: "$I_{G3}>I_{G2}>I_{G1}$ → innesca a $V_{AK}$ più bassa" },
        { t: "$I_L$ (<b>latching</b>, aggancio) $>I_H$ (<b>holding</b>)" },
      ] },
      { n: 6, h: "Gate", img: IMG + "scr_gate.svg", alto: 34, foglie: [
        { t: "soglie $V_{GT}$, $I_{GT}$: sotto = <b>innesco incerto</b>" },
        { t: "$V_G\\cdot I_G=P_d$ (iperbole): restare sotto" },
        { t: "in mezzo: <b>innesco sicuro</b>" },
        { t: "2 caratteristiche estreme: fabbricazione, temperatura" },
      ] },
      { n: 7, h: "Tempi", img: IMG + "scr_tempi.svg", alto: 32, foglie: [
        { t: "$t_{ON}=t_d+t_r$" },
        { t: "$t_d$: fino al 10% di $I_{AMax}$ · $t_r$: dal 10% al 90%" },
        { t: "$t_{ON}$ ⇐ tipo di SCR, impulso di gate squadrato" },
        { t: "$t_{OFF}$: conduce ancora dopo $I_A<I_H$; cresce con la temperatura" },
      ] },
      { n: 9, h: "SCR: perché resta acceso", forma: "catena", foglie: [
        { t: "$I_G$ nella base di $T_2$" }, { t: "$T_2$ conduce → conduce $T_1$" }, { t: "$I_{C1}$ nella base di $T_2$" }, { t: "saturi anche senza $I_G$" },
      ] },
      { n: 9, h: "Interruttore", foglie: [
        { t: "ON $V_{AK}\\approx0$, OFF $I_{AK}\\approx0$ → $P=V_{AK}I_{AK}\\approx0$" },
        { t: "commutazione: $V$ e $I$ insieme → picco di $P$" },
        { t: "energia persa a ogni commutazione = area sotto $P$" },
      ] },
    ],
  },
  {
    centro: "TPSEE · SCR in alternata e TRIAC · misure<br><small>controllo di fase · misura, errori, metodi</small>",
    rami: [
      { n: 10, h: "$dV/dt$", img: IMG + "scr_cj.svg", alto: 24, foglie: [
        { t: "$I_{CJ}=C_J\\cdot\\frac{dV}{dt}$ ($C_J$ di $J_2$) → innesco indesiderato" },
        { t: "$V_{AK}$ più lenta del $\\frac{dV}{dt}$ massimo" },
      ] },
      { n: 11, h: "Rete", foglie: [
        { t: "$V_{eff}=\\frac{V_{Max}}{\\sqrt2}\\approx0{,}707\\,V_{Max}$" },
        { t: "220 V → $V_{Max}\\approx311$ V; 50 Hz → $T=20$ ms" },
      ] },
      { n: 12, h: "In alternata: conduce dall'impulso a fine semionda +", largo: true, foglie: [
        { img: "../tpsee2/img/scr_ca.svg", alto: 26 },
        { t: "impulso in ritardo ($\\alpha$ grande) → meno tensione sul carico $R_L$" },
        { t: "area $\\propto1+\\cos\\alpha$: $\\alpha=0$ tutta, $\\alpha=180°$ niente" },
        { t: "a fine semionda $I\\to0$: si spegne da solo; semionda − spento" },
      ] },
      { n: 13, h: "TRIAC", img: IMG + "triac.svg", alto: 30, foglie: [
        { t: "<b>TRIAC</b> (Triode-AC): 2 SCR in <b>antiparallelo</b>, gate comune: bidirezionale" },
        { t: "terminali $T_1$ (vicino al gate), $T_2$, G" },
        { t: "$P_M=\\frac{V_{Max}I_{Max}}{2}=V_{eff}I_{eff}$" },
        { t: "SCR: da 0 a $\\frac{P_M}{2}$ (1 semionda) · TRIAC: da 0 a $P_M$" },
      ] },
      { n: 14, h: "Misura", foglie: [
        { t: "Galileo: <b>osservabilità</b>, <b>misurabilità</b>, <b>ripetibilità</b>" },
        { t: "misurare = confrontare con l'<b>unità</b> della stessa specie; SI" },
        { t: "UNI 4546 (Italia) · ISO VIM (mondo, JCGM)" },
        { t: "1960: un numero = grandezza / unità" },
        { t: "1984: numero + <b>incertezza</b> + unità; parametro in uno <b>stato del sistema</b>" },
      ] },
      { n: 15, h: "Errori", foglie: [
        { t: "<b>assoluto</b> = risultato − valore vero" },
        { t: "<b>casuale</b> = risultato − media di infinite misure" },
        { t: "<b>sistematico</b> = media − valore vero" },
        { t: "casuale + sistematico = assoluto" },
      ] },
      { n: 16, h: "Metodo", forma: "confronto", colonne: [
        { h: "diretto", foglie: [{ t: "confronto con l'unità della stessa specie" }, { t: "metro, bilancia a due piatti" }] },
        { h: "indiretto", foglie: [{ t: "grandezze di altra specie legate in modo noto" }, { t: "barometro a mercurio, termoresistenza, glucometro" }, { t: "elettronica → serve il trasduttore" }] },
      ] },
    ],
  },
  {
    centro: "TPSEE · sensori e trasduttori<br><small>vocabolario · trasduttore · TMP36</small>",
    rami: [
      { n: 17, h: "Vocabolario (VIM)", largo: true, foglie: [
        { t: tab(null, [
          ["<b>valore vero</b>", "d'accordo con la definizione della grandezza"],
          ["<b>convenzionalmente vero</b>", "accettato, con incertezza adatta allo scopo"],
          ["<b>misurazione</b> · metodo · procedimento", "operazioni per trovare un valore · sequenza logica in generale · operazioni nei dettagli"],
          ["<b>misurando</b>", "la grandezza che si misura"],
          ["<b>grandezza d'influenza</b>", "non è il misurando ma cambia il risultato (temperatura)"],
          ["<b>accuratezza</b>", "accordo tra risultato e valore vero"],
          ["<b>ripetibilità</b>", "accordo tra misure nelle <b>stesse</b> condizioni: procedimento, osservatore, strumento, luogo, breve tempo"],
          ["<b>riproducibilità</b>", "accordo cambiando le condizioni (dire quali): principio, metodo, osservatore, strumento, campione, luogo, data"],
          ["<b>incertezza</b>", "dispersione dei valori attribuibili al misurando"],
        ]) },
      ] },
      { n: 18, h: "Sensore e trasduttore", img: IMG + "trasduttore.svg", alto: 22, foglie: [
        { t: "<b>trasduttore</b>: segnale d'ingresso → segnale <b>elettrico</b> d'uscita" },
        { t: "<b>sensore</b>: trasduttore in <b>diretta interazione</b> con il sistema; elemento sensibile" },
        { t: "interfacce ingresso-sensore e sensore-uscita → DAQ" },
        { t: "grandezza non accettata (Arduino 0÷5 V) → condizionamento" },
        { t: "non elettrico: termometro a mercurio (temperatura → lunghezza)" },
      ] },
      { n: 19, h: "Trasduttori", largo: true, foglie: [
        { t: tab(["grandezza", "trasduttori"], [
          ["temperatura", "termocoppie, termistori PTC e NTC, resistivi, integrati (TMP36)"],
          ["luce", "fotocellule, fotodiodi, fototransistor, CCD"],
          ["suono · forza e pressione", "microfoni · estensimetri, piezoelettrici, piezoresistivi"],
          ["posizione, rotazione", "potenziometri, induttivi, encoder, giroscopi ottici"],
          ["prossimità", "induttivi, capacitivi, effetto Hall, ultrasuoni (sonar)"],
          ["fluidi · pH", "portata, velocità del fluido · sonde pH"],
        ]) },
      ] },
      { n: 20, h: "TMP36", foglie: [
        { t: "$V_{out}=0{,}5+0{,}01\\,T$ &nbsp; $T=100\\,V_{out}-50$" },
        { t: "$T=\\frac{V_{out}[\\text{mV}]-500}{10}$" },
        { t: "retta $y=m\\,x+n$: $m$ coefficiente angolare $=100$ °C/V, $n=-50$" },
        { t: "10 mV/°C, 0,5 V a 0 °C; da −40 °C (0,1 V) a 125 °C (1,75 V), fino a 150 °C" },
        { t: "TO-92, 3 piedini, 2,7÷5,5 V; ±1 °C a 25 °C, ±2 °C su tutto il campo; linearità ±0,5 °C; < 50 µA" },
        { t: "a semiconduttore: giunzione P-N; analogico (digitali: codice binario)" },
        { t: "integrati: −50÷150 °C, uscita lineare, condizionamento nel chip" },
      ] },
      { n: 21, h: "TMP36 con Arduino", forma: "catena", foglie: [
        { t: "TMP36 su A0" }, { t: "analogRead → $N$ (0÷1023)" }, { t: "$V=N\\cdot q$, $q=\\frac{5}{1024}$" }, { t: "$T=100\\,V-50$" },
      ] },
      { n: 22, h: "TMP36: risoluzione", foglie: [
        { t: "1 quanto (4,88 mV) ≈ 0,49 °C" },
        { t: "usa 0,1÷1,75 V dei 5 V → guadagno 2: 0,2÷3,5 V, ≈ 0,24 °C" },
        { t: "divisioni con i decimali (se no divisione intera)" },
      ] },
    ],
  },
  {
    centro: "TPSEE · trasduttori di movimento e di prossimità<br><small>dinamo tachimetrica · effetto Hall · sensori capacitivi</small>",
    rami: [
      { n: 23, h: "Dinamo tachimetrica", foglie: [
        { t: "$V_O=k_e\\cdot n$ &nbsp; ($k_e$ in V/(giri/min))" },
        { t: "rotore sull'asse dell'albero; come una dinamo in c.c. ⇐ $e=k_e\\,\\omega$" },
        { t: "pochi attriti, $J$ piccolo, poca ondulazione, lineare" },
        { t: "tipico: 60 V a 1000 giri/min, $k_e=0{,}06$, fino a 10000 giri/min, errore 0,5%" },
        { t: "$I_{Max}$ 0,18÷0,24 A; $J=950$ g·cm² $=9{,}5\\cdot10^{-5}$ kg·m²" },
        { t: "<b>difetti</b>: ondulazione, spazzole (disturbi, vibrano), $V$ cala con la corrente, inerzia → encoder" },
      ] },
      { n: 24, h: "Effetto Hall", img: IMG + "hall.svg", alto: 44, foglie: [
        { t: "$\\vec F_L=q\\,\\vec v\\wedge\\vec B$ &nbsp; $F_L=q\\,v\\,B\\,\\text{sen}\\,\\widehat{vB}$" },
        { t: "d.d.p. tra facce opposte con $B\\perp$ corrente" },
        { t: "$q=1{,}6\\cdot10^{-19}$ C, $B$ in T" },
        { t: "mano <b>sinistra</b>: pollice $F_L$, indice $B$, medio $v$" },
        { t: "P: lacune spinte su → <b>stratificazione</b> → $V_H$" },
        { t: "$V_H=R_H\\cdot\\frac{B\\cdot I}{s}$ &nbsp; $R_H$ ⇐ drogaggio, $s$ spessore" },
      ] },
      { n: 25, h: "Sensori di Hall", foglie: [
        { t: tab(["campo da", "succede"], [
          ["magnete sull'oggetto", "si avvicina → $V_H$ sale"],
          ["circuito sul sensore", "ferro vicino → cambia la <b>riluttanza</b> → $V_H$"],
        ]) },
        { t: "integrati: <b>lineari</b> (posizione continua) · <b>on-off</b> con isteresi (finecorsa)" },
        { t: "⇐ encoder magnetico" },
      ] },
      { n: 26, h: "Sensori capacitivi", foglie: [
        { t: "$C=\\varepsilon\\cdot\\frac{S}{d}$ &nbsp; aria: $\\varepsilon\\approx8{,}85\\cdot10^{-12}$ F/m" },
        { t: "la grandezza cambia $\\varepsilon$, $S$ o $d$ (uno, due o tutti e tre)" },
        { t: "$d$ dimezzata → $C$ doppia" },
        { t: "$\\varepsilon$ variabile: <b>umidità</b> (isolante poroso), <b>gas</b>, <b>livello</b>" },
      ] },
      { n: 27, h: "Vedo → uso", largo: true, foglie: [
        { t: tab(["devo misurare", "uso"], [
          ["velocità, uscita analogica", "dinamo tachimetrica: $V_O=k_e\\cdot n$"],
          ["velocità e angolo, uscita digitale", "encoder tachimetrico o incrementale"],
          ["posizione anche dopo lo spegnimento", "encoder assoluto (Gray)"],
          ["presenza di un magnete o di un pezzo di ferro", "sensore di Hall (lineare o on-off)"],
          ["umidità, gas, livello", "sensore capacitivo ($\\varepsilon$ variabile)"],
          ["temperatura da −50 a 150 °C", "sensore integrato (TMP36)"],
          ["corrente alternata o grandi potenze", "SCR (1 semionda), TRIAC (2 semionde)"],
          ["segnale fuori da 0÷5 V o troppo piccolo", "condizionamento: amplifica, filtra, offset"],
        ]) },
      ] },
    ],
  },
];

facciate.legenda = "⇐ si collega a";
module.exports = facciate;
