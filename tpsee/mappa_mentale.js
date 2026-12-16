// Mappa di TPSEE nello stile ad albero (A4 verticale, nero + blu): unisce il primo foglio (motore in c.c.) e il
// secondo foglio (encoder, passo-passo, acquisizione, SCR). Stesse parole, formule e immagini dei due
// contenuto_mappa.js. Dalla radice del repo:
// node genera_albero.js tpsee ~/Documenti/Scuola/Mappe/TPSEE/Mappa_TPSEE.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "TPSEE · motore in corrente continua a regime<br><small>caratteristica meccanica</small>",
    rami: [
      { n: 1, h: "Coppia e principio", foglie: [
        { t: "$C=F\\cdot d$ &nbsp; [N·m]: $F$ forza [N], $d$ braccio [m]" },
        { t: "magnete + rotore" },
        { t: "campi magnetici $\\to$ coppia" },
        { t: "$\\omega$ [rad/s] $=\\frac{2\\pi n}{60}$, $n$ [giri/min]" },
      ] },
      { n: 2, h: "Schema", img: "circuito.svg", alto: 24, foglie: [] },
      { n: 3, h: "Equazioni", foglie: [
        { t: "$V_g-R\\,I-L\\frac{dI}{dt}-k_e\\,\\omega=0$" },
        { t: "$C_{me}=k_{me}\\,I$ &nbsp;&nbsp; $e=k_e\\,\\omega$ (f.c.e.m.)" },
        { t: "potenza $e\\,I=C_{me}\\,\\omega$ (elettrica → meccanica) → nel SI $k_e=k_{me}$" },
        { t: "$k_e$, $k_{me}$: <b>costanti del motore</b>, date dal costruttore" },
      ] },
      { n: 4, h: "Regime stazionario", da: "equazioni", forma: "catena", foglie: [
        { t: "$I$, $\\omega$ costanti" }, { t: "$L\\frac{dI}{dt}=0$" }, { t: "$I=\\frac{V_g-k_e\\,\\omega}{R}$" },
      ] },
      { n: 5, h: "Retta $C_{me}(\\omega)$", da: "regime, $C_{me}=k_{me}I$", forma: "riquadro", foglie: [
        { t: "$C_{me}=\\frac{k_{me}V_g}{R}-\\frac{k_{me}k_e}{R}\\,\\omega$" },
        { t: "rette parallele, scendono" },
        { t: "$q=\\frac{k_{me}V_g}{R}$ cresce con $V_g$; pendenza $m=\\frac{k_{me}k_e}{R}$ <b>non dipende</b> da $V_g$" },
      ] },
      { n: 6, h: "Grafico", img: "caratteristica.svg", alto: 30, foglie: [
        { t: "<b>punto di lavoro</b>: $C_{me}=C_{res}$ (tratteggiata = carico)" },
      ] },
      { n: 8, h: "Vedo → succede", largo: true, foglie: [
        { t: tab(["vedo", "succede"], [
          ["$\\omega=0$ (spunto)", "$C_{meMax}=\\frac{k_{me}V_g}{R}$, $I=\\frac{V_g}{R}$ max"],
          ["$C_{me}=0$ (a vuoto)", "$\\omega_{Max}=\\frac{V_g}{k_e}$"],
          ["$C_{me}=C_{res}$ (carico)", "$I=\\frac{C_{res}}{k_{me}}$, $\\omega^*=\\frac{V_g-RI}{k_e}$"],
          ["$V_g$ aumenta", "retta più in alto, $\\omega$ aumenta"],
          ["$C_{res}$ aumenta", "$\\omega$ cala, $I$ aumenta"],
          ["$C_{res}>C_{meMax}$", "il motore non parte"],
        ]) },
      ] },
      { n: 9, h: "Circuito di armatura", foglie: [
        { t: "$R$: resistenza delle spire, scalda" },
        { t: "$L$: induttanza, si oppone ai <b>cambiamenti</b> di $I$" },
        { t: "$e=k_e\\,\\omega$: <b>f.c.e.m.</b>, il rotore fa da generatore e si oppone a $V_g$" },
        { t: "altri simboli: $V_g$ (alimentazione) = $V_A$; $e$ = $V_g=K_E\\,\\omega$" },
        { t: "$R_A$, $L_A$, $I_A$, $C_r$ = $R$, $L$, $I$, $C_{res}$" },

      ] },
      { n: 7, h: "Spunto", foglie: [
        { t: "$\\omega=0$ → $e=0$: $I$ limitata solo da $R$ → corrente di spunto alta, molto più che a regime" },
        { t: "$C_{res}>C_{meMax}$ → il motore <b>non parte</b>" },
        { t: "$n=\\frac{60\\,\\omega}{2\\pi}$; $k_e$, $k_{att}$ a volte dati per giri/min" },
        { t: "stesso carico → stessa $I$, cambia solo $\\omega$: la velocità si regola con $V_g$" },
      ] },
      { n: 10, h: "Richiami", foglie: [
        { t: "$V=R\\,I$, &nbsp;$I=\\frac{\\Delta Q}{\\Delta t}$ (1 A = 1 C/s), &nbsp;$|q_e|=1{,}602\\cdot10^{-19}$ C" },
        { t: "serie: $R_{eq}=R_1+R_2$, $I=\\frac{V}{R_1+R_2}$" },
        { t: "partitore: $V_{R_1}=V\\,\\frac{R_1}{R_1+R_2}$" },
        { t: "LED: $R=\\frac{V-V_{AK}}{I_{LED}}$" },
        { t: "T $10^{12}$ G $10^{9}$ M $10^{6}$ k $10^{3}$ m $10^{-3}$ µ $10^{-6}$ n $10^{-9}$ p $10^{-12}$" },
      ] },
    ],
  },
  {
    centro: "TPSEE · motore in c.c. dinamico e collaudo<br><small>modello completo · collaudo e funzionamento</small>",
    rami: [
      { n: 1, h: "Elettrico e meccanico", da: "circuito di armatura", foglie: [
        { t: "$V_g-R\\,I-L\\frac{dI}{dt}-k_e\\,\\omega=0$" },
        { t: "$k_{me}I-C_{res}-k_{att}\\,\\omega-J\\frac{d\\omega}{dt}=0$" },
        { t: "$J\\frac{d\\omega}{dt}$ inerzia: contro $C_{me}$ in accelerazione, 0 a $\\omega$ costante" },
        { t: "lineare → rotazione: forza $F$ → coppia $C$, $u$ → $\\omega$, massa $m$ → $J$" },
      ] },
      { n: 2, h: "Con Laplace", foglie: [
        { t: "derivata $\\frac{d}{dt}$ → $s$: equazioni algebriche" },
        { t: "$V_g(s)-R\\,I(s)-sL\\,I(s)-k_e\\,\\omega(s)=0$" },
        { t: "$k_{me}I(s)-C_{res}(s)-k_{att}\\,\\omega(s)-sJ\\,\\omega(s)=0$" },
        { t: "$I(s)=\\frac{V_g-k_e\\,\\omega(s)}{R+sL}$ &nbsp;&nbsp; $\\omega(s)=\\frac{k_{me}I-C_{res}}{k_{att}+sJ}$" },
      ] },
      { n: 3, h: "Schema a blocchi: ingresso $V_g$, uscita $\\omega$", foglie: [
        { img: "blocchi.svg", alto: 22 },
        { t: "con $C_{res}=0$: $\\frac{\\omega}{V_g}=\\frac{k_{me}}{(R+sL)(k_{att}+sJ)+k_ek_{me}}$ &nbsp; ⇐ 2° ordine" },
        { t: "cerchio = <b>nodo sommatore</b>; $C_{res}$ entra come <b>disturbo</b> che toglie coppia" },
      ] },
      { n: 4, h: "Vedo → ricavo", largo: true, foglie: [
        { t: tab(["vedo", "ricavo"], [
          ["rotore bloccato ($\\omega=0$)", "$e=0$, $C_{att}=0$ → $k_{me}=\\frac{C_{meMax}}{I}$"],
          ["rotore libero ($C_{res}=0$)", "$C_{me}=C_{att}=k_{att}\\,\\omega$ → $k_{att}=\\frac{k_{me}I}{\\omega}$"],
          ["$V_g$, $R$, $I$, $\\omega$", "$e=V_g-RI$ → $k_e=\\frac{e}{\\omega}$"],
          ["velocità $n$ in giri/min", "$k_e=\\frac{e}{n}$, $k_{att}=\\frac{C_{att}}{n}$"],
        ]) },
      ] },
      { n: 5, h: "Motore e generatore", forma: "confronto", colonne: [
        { h: "motore", foglie: [{ t: "$C_{me}$ e $\\omega$ <b>concordi</b>" }, { t: "energia elettrica → meccanica" }] },
        { h: "generatore", foglie: [{ t: "<b>discordi</b>; dinamo, freno" }, { t: "energia meccanica → elettrica" }] },
      ] },
      { n: 6, h: "Termini dell'equazione meccanica", foglie: [
        { t: tab(null, [
          ["$k_{me}I$", "coppia <b>motrice</b>"],
          ["$C_{res}$", "coppia <b>resistente</b> del carico"],
          ["$k_{att}\\,\\omega$", "<b>attrito</b>, cresce con $\\omega$"],
          ["$J\\frac{d\\omega}{dt}$", "<b>inerzia</b>, $J$ momento d'inerzia; frena in accelerazione, spinge in decelerazione"],
        ]) },
        { t: "f.d.t. con $s=0$ e $k_{att}=0$ → $\\omega=\\frac{V_g}{k_e}$ (a vuoto)" },
      ] },
      { n: 8, h: "Velocità con il PWM (L298)", foglie: [
        { t: "$D=\\frac{T_{ON}}{T}$ &nbsp;&nbsp; $V_{media}=D\\cdot V_{al}$" },
        { t: "<code>analogWrite(pin, x)</code>, $x$ 0÷255 → $D=\\frac{x}{255}$" },
        { t: "il motore sente la media: a vuoto $\\omega\\approx\\frac{D\\,V_{al}}{k_e}$" },
        { t: "PWM su <b>ENA</b>; ENA = 0 spegne tutto; verso: scambio IN1 e IN2" },
        { t: "Arduino = comando (pochi mA), L298 = potenza da alimentatore a parte" },
      ] },
      { n: 7, h: "Ponte H", foglie: [
        { t: "4 interruttori intorno al motore, a forma di H" },
        { t: "S1 + S4 chiusi → $I$ da sinistra a destra; S3 + S2 → al contrario, verso opposto" },
        { t: "L298 = 2 ponti H; IN1, IN2 scelgono gli interruttori" },
      ] },
      { n: 9, h: "Scheda L298N", foglie: [
        { t: "ponte A: ENA, IN1, IN2; ponte B: ENB, IN3, IN4 → 2 motori in c.c. o 1 passo-passo" },
        { t: "2 alimentazioni: <b>5 V</b> logica, <b>5÷35 V</b> motore, fino a <b>2 A</b> per canale; masse in comune" },
        { t: "IN1 = IN2: capi allo stesso potenziale → fermo subito" },
        { t: "caduta sui transistor ≈ 2 V (1,8 V a 1 A)" },
        { t: "potenziometro: <code>analogRead</code> 0÷1023 → <code>map(v, 0, 1023, 0, 255)</code> → <code>analogWrite</code>" },
      ] },
    ],
  },
  {
    centro: "TPSEE · encoder<br><small>trasduttore di posizione angolare, uscita digitale · formule · verso di rotazione</small>",
    rami: [
      { n: 1, h: "Principio", foglie: [
        { t: "LED + fototransistor, in mezzo disco forato" },
        { t: "foro: luce → saturo → $V_{CE}\\approx0$" },
        { t: "pieno: buio → interdetto → $V_{CE}=V_{CC}$" },
        { t: "$\\omega$ costante → onda quadra" },
      ] },
      { n: 2, h: "Schema", img: "../tpsee2/img/encoder.svg", alto: 30, foglie: [] },
      { n: 3, h: "Tipi", foglie: [
        { t: tab(["tipo", "disco", "misura"], [
          ["tachimetrico", "1 corona di $n_D$ fori", "angolo e velocità, non il verso"],
          ["incrementale", "2 corone sfalsate: fase A e B", "anche il verso"],
        ]) },
      ] },
      { n: 4, h: "Angolo", foglie: [
        { t: "$\\alpha_1=\\frac{360°}{n_D}$ per impulso" },
        { t: "$\\alpha=N\\cdot\\alpha_1$ ($N$ impulsi)" },
        { t: "misura relativa: da dove inizio a contare" },
      ] },
      { n: 5, h: "Velocità", foglie: [
        { t: "$n=\\frac{f}{n_D}\\cdot60$ [giri/min], $f=\\frac1T$" },
        { t: "$v=\\frac{\\pi D\\,n}{60}$ [m/s]" },
        { t: "spazio per impulso $s_i=\\frac{\\pi D}{n_D}$" },
      ] },
      { n: 6, h: "Massima velocità leggibile", foglie: [
        { t: "fori = pieni (duty 50%): $x=\\frac{\\pi D}{2\\,n_D}$" },
        { t: "ogni foro dura più del tempo di commutazione maggiore ($T_{ON}$ o $T_{OFF}$)" },
        { t: "$v_{Max}=\\frac{x}{T_{OFF}}$ &nbsp;&nbsp; $n_{Max}=\\frac{60\\,v_{Max}}{\\pi D}$" },
      ] },
      { n: 7, h: "Verso: fasi, senso orario", foglie: [
        { img: "../tpsee2/img/fasi.svg", alto: 26 },
        { t: "A in anticipo di $\\frac T4$ → orario" },
        { t: "A in ritardo → antiorario" },
      ] },
      { n: 8, h: "Flip-flop D", foglie: [
        { img: "../tpsee2/img/ffd.svg", alto: 22 },
        { t: "fase A → D, fase B → CK" },
        { t: "$Q$ alto orario, basso antiorario" },
      ] },
      { n: 9, h: "Fasi A, B e Z", foglie: [
        { t: "A e B sfasate di $\\frac\\lambda4$ = <b>90°</b> ($\\lambda$ = chiaro + scuro)" },
        { t: "<b>canale Z</b>: 1 impulso per giro, segna lo <b>zero</b>" },
        { t: "risoluzione $\\frac{360°}{N}$; contando tutti i fronti di A e B → <b>× 4</b>" },
        { t: "chi arriva prima dice il verso; scambio A e B → verso inverso" },
      ] },
      { n: 10, h: "Come legge", foglie: [
        { t: "ottico <b>trasmissivo</b>: LED e ricevitore da parti opposte" },
        { t: "ottico <b>riflessivo</b>: stesso lato, più piccolo" },
        { t: "<b>magnetico</b>: magnete + sensore a effetto Hall, niente usura" },
      ] },
      { n: 11, h: "Incrementale o assoluto", forma: "confronto", colonne: [
        { h: "incrementale", foglie: [{ t: "spento: perde la posizione" }, { t: "disco: 2 corone" }, { t: "costo basso" }] },
        { h: "assoluto", foglie: [{ t: "spento: la <b>tiene</b>" }, { t: "disco: più corone, un codice per posizione" }, { t: "costo più alto" }] },
      ] },
      { n: 12, h: "Codice Gray", foglie: [
        { t: "tra due numeri vicini cambia <b>un solo bit</b>" },
        { t: "000, 001, 011, 010, 110, 111, 101, 100" },
        { t: "binario → Gray: MSB uguale, ogni bit = XOR con il bit binario a sinistra" },
        { t: "Gray → binario: MSB uguale, ogni bit = XOR tra binario trovato e Gray successivo" },
      ] },
      { n: 13, h: "Encoder con Arduino", foglie: [
        { t: "a ogni cambio di CLK: CLK = DT → conto +1, diversi → −1 (quale sia l'orario dipende dal montaggio)" },
        { t: "<b>polling</b>: leggo nel <code>loop()</code>, può perdere scatti" },
        { t: "<b>interrupt</b>: solo pin <b>2 e 3</b> (INT0, INT1) su Uno" },
        { t: "<b>rimbalzo</b> dei contatti → antirimbalzo: RC + Schmitt, SR con NAND/NOR, software" },
      ] },
    ],
  },
  {
    centro: "TPSEE · passo-passo, acquisizione, PWM, spira, encoder assoluto<br><small>tiristori, sensori e trasduttori: secondo foglio</small>",
    rami: [
      { n: 1, h: "Passo-passo: catena", forma: "catena", foglie: [
        { t: "<b>L297</b>: sequenza delle fasi; CLOCK = 1 passo · CW/CCW = verso · HALF/FULL" },
        { t: "<b>L298</b>: doppio ponte H (potenza)" }, { t: "motore passo-passo" },
      ] },
      { n: 2, h: "L298, ponte A", foglie: [
        { t: tab(["ENA", "IN1", "IN2", "motore"], [
          ["0", "X", "X", "off, libero"],
          ["1", "0", "0", "fermo, frenato"],
          ["1", "0", "1", "gira ↻"],
          ["1", "1", "0", "gira ↺"],
          ["1", "1", "1", "fermo, frenato"],
        ]) },
      ] },
      { n: 3, h: "Uscite", foglie: [
        { t: "OUT1 pin 2" },
        { t: "OUT2 pin 3" },
        { t: "2 LED opposti: si accende quello del verso" },
      ] },
      { n: 4, h: "Acquisizione: catena", forma: "catena", foglie: [
        { t: "sensore (trasduttore)" }, { t: "condizionamento: amplifica, filtra, offset" }, { t: "convertitore A/D" },
        { t: "Arduino" }, { t: "azionamento di potenza" }, { t: "attuatore" },
      ] },
      { n: 5, h: "Passo-passo: passo e velocità", foglie: [
        { t: "$\\alpha_{passo}=\\frac{360°}{N_{passi}}$ &nbsp; $n=\\frac{60\\,f}{N_{passi}}$" },
        { t: "tipico 200 passi = 1,8°; velocità ⇐ frequenza del CLOCK" },
        { t: "bipolare: 2 bobine, <b>4 fili</b>; fasi A1 → B1 → A2 → B2 orario, al contrario antiorario" },
        { t: "<b>pregi</b>: posizione senza encoder, coppia a pochi giri, tiene il carico da fermo" },
        { t: "<b>difetti</b>: serve il pilotaggio, rendimento basso; carico grande → <b>perde passi</b>" },
        { t: "stessa bobina: i due fili con resistenza bassa (multimetro)" },
        { t: "<b>diodi</b> sulle uscite: scaricano il picco della $L$" },
        { t: "L298 = driver di tensione; L297 aggiunge il controllo di <b>corrente</b>" },
      ] },
      { n: 6, h: "Convertitore A/D", foglie: [
        { t: "$q=\\frac{V_{FS}}{2^{n}}$ &nbsp; $N=\\frac{V_i}{q}$ (parte intera) &nbsp; $V_i\\approx N\\,q$" },
        { t: "Arduino: 10 bit, $V_{FS}=5$ V → $q=4{,}88$ mV = 1 LSB, $N$ 0÷1023" },
        { t: "ingressi A0÷A5; di più → <b>multiplexer</b>" },
        { t: "condizionamento: segnale nel campo <b>0÷5 V</b>" },
        { t: "attuatore troppo potente → azionamento di potenza (L298)" },
      ] },
      { n: 7, h: "Timer e frequenza del PWM", foglie: [
        { t: "$f_{PWM}=\\frac{f_{base}}{\\text{divisore}}$ (prescaler, bit CS di TCCR$x$B)" },
        { t: tab(["pin", "timer", "$f_{base}$", "di default (÷64)"], [
          ["5, 6", "Timer0", "62500 Hz", "976 Hz"],
          ["9, 10", "Timer1", "31250 Hz", "488 Hz"],
          ["3, 11", "Timer2", "31250 Hz", "488 Hz"],
        ]) },
        { t: "divisori 1, 8, 64, 256, 1024; Timer2 anche 32, 128" },
        { t: "Timer0 ⇐ delay(), millis(): non toccarlo; motore: sopra l'udibile" },
        { t: "TimerOne: initialize(µs), attachInterrupt(funzione, periodo)" },
      ] },
      { n: 8, h: "Spira nel campo $B$", forma: "riquadro", foglie: [
        { t: "$\\Phi_{CMax}=B\\cdot l\\cdot2\\cdot r$" },
        { t: "$\\Phi_C=\\Phi_{CMax}\\cdot\\text{sen}\\,\\alpha$ &nbsp; $\\alpha=\\omega t$" },
        { t: "flusso variabile → f.e.m. indotta ⇐ dinamo, motore" },
      ] },
      { n: 9, h: "Encoder assoluto", img: "img/encoder_assoluto.svg", alto: 34, foglie: [
        { t: "≥ 4 corone, un fotosensore per corona; $n$ corone → $2^n$ settori" },
        { t: "<b>MSB</b> corona <b>esterna</b>, <b>LSB</b> interna" },
        { t: "binario naturale, BCD o <b>Gray</b> (1 bit cambia: niente letture sbagliate)" },
        { t: "monogiro: posizione nel giro · multigiro: conta anche i giri" },
      ] },
      { n: 10, h: "Encoder: più risoluzione", foglie: [
        { t: "2 sensori a $\\frac\\lambda2$: $S_{A1}+S_{A2}\\approx2A\\,\\text{sen}\\,x$ → media 0, duty-cycle 50%" },
        { t: "maschera fissa: fenditure strette, sensore grande" },
        { t: "XOR di A e B + RC + XOR → risoluzione × 4; interpolatori" },
      ] },
    ],
  },
];

facciate.legenda = "⇐ si collega a";
module.exports = facciate;
