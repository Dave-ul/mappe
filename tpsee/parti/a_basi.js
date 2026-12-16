// Basi: tensione, corrente, prefissi, formule inverse, partitore, LED (lavagna 3/11, appunti 10/11).
const { facile, fonti } = require("./comune");

module.exports = [
  { t: "sez", id: "unita", testo: "Prima di cominciare: tensione, corrente, resistenza" },
  { t: "p", testo: "L'elettricità si capisce bene con l'<b>acqua</b>: i fili sono tubi, la corrente è l'acqua che scorre, la tensione è la spinta." },
  { t: "tab", intest: ["parola", "cosa vuol dire", "con l'acqua"], larghezze: ["22%", "42%", "36%"], righe: [
    ["<b>tensione</b> $V$ (volt, V)", "la \"spinta\" che fa muovere le cariche. Si misura sempre <b>tra due punti</b>", "la differenza di altezza tra due vasche"],
    ["<b>corrente</b> $I$ (ampere, A)", "quante cariche passano in un secondo", "quanta acqua passa nel tubo ogni secondo"],
    ["<b>resistenza</b> $R$ (ohm, Ω)", "quanto un componente ostacola la corrente", "un tubo stretto"],
    ["<b>massa</b> (0 V)", "il punto da cui si misurano le tensioni", "il pavimento: le altezze si misurano da lì"],
  ] },
  { t: "p", testo: "<b>L'analogia idraulica della lavagna (3/11)</b>: il generatore è una <b>pompa</b>, i fili sono <b>tubi</b>; la pompa crea una <b>differenza di pressione</b> $\\Delta P$ tra i due capi del tubo, e l'acqua scorre da dove la pressione è alta a dove è bassa. La differenza di pressione fa la parte della <b>tensione</b> ($\\Delta V$), l'acqua che passa fa la parte della <b>corrente</b>, il tubo stretto quella della <b>resistenza</b>." },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Corrente", righe: [
      "$$I=\\frac{\\Delta Q}{\\Delta t}$$",
      "carica dell'elettrone: $|q_e|=1{,}602\\cdot10^{-19}$ C",
    ] },
    { t: "p", testo: "La <b>corrente</b> è la carica che passa in una sezione del filo in un certo tempo: 1 A = 1 coulomb al secondo. Le cariche che si muovono sono gli <b>elettroni</b>, che girano attorno al nucleo (positivo, dove sta quasi tutta la massa dell'atomo). 1 A vuol dire circa $6{,}24\\cdot10^{18}$ elettroni al secondo." },
    facile(["La corrente è come contare le persone che passano da una porta in un minuto: non conta quanto corrono, conta <b>quante</b> ne passano nel tempo."]),
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Legge di Ohm", righe: [
      "$$V=R\\,I\\qquad I=\\frac VR\\qquad R=\\frac VI$$",
      "$V$ in volt, $R$ in ohm (Ω), $I$ in ampere",
    ] },
    facile(["Più spinta → più acqua. Tubo più stretto → meno acqua. Tutto qui."]),
    { t: "p", testo: "Convenzione: la freccia di $I$ <b>entra dal lato +</b> della tensione $\\Delta V_R$ ai capi del resistore." },
    { t: "box", titolo: "Esempi della lavagna (3/11)", righe: [
      "5 V su 1 kΩ: $I=\\frac{5}{10^{3}}=5\\cdot10^{-3}$ A $=5$ mA",
      "12 V su 2 MΩ: $I=\\frac{12}{2\\cdot10^{6}}=6\\cdot10^{-6}$ A $=6$ µA",
    ] },
  ] },

  fonti("lavagna del 3/11, pp. 1-9"),
  { t: "sez", id: "prefissi", testo: "Prefissi e potenze di 10" },
  { t: "due", sx: [
    { t: "tab", intest: ["prefisso", "simbolo", "vale", "esempio"], larghezze: ["22%", "15%", "20%", "43%"], righe: [
      ["tera", "T", "$10^{12}$", "1 TΩ = $10^{3}$ GΩ"],
      ["giga", "G", "$10^{9}$", ""],
      ["mega", "M", "$10^{6}$", "2 MΩ = $2\\cdot10^{6}$ Ω"],
      ["kilo", "k", "$10^{3}$", "1 kΩ = 1000 Ω"],
      ["milli", "m", "$10^{-3}$", "5 mA = $5\\cdot10^{-3}$ A"],
      ["micro", "µ", "$10^{-6}$", "6 µA = $6\\cdot10^{-6}$ A"],
      ["nano", "n", "$10^{-9}$", ""],
      ["pico", "p", "$10^{-12}$", ""],
    ] },
  ], dx: [
    facile(["I prefissi sono come i soldi: invece di dire \"mille euro\" dico \"1 k€\". Ogni gradino della scala vale <b>mille volte</b> quello sotto: 1 V = 1000 mV, 1 mA = 1000 µA."]),
    { t: "box", tipo: "memo", titolo: "Due regole per i conti", righe: [
      "$\\frac{1}{10^{3}}=10^{-3}$: dividere per una potenza cambia il segno dell'esponente",
      "$10^{a}\\cdot10^{b}=10^{a+b}$, per esempio $10^{12}=10^{6}\\cdot10^{6}$",
    ] },
    { t: "p", testo: "Trucco: prima di fare un conto trasformo tutto in unità base (V, A, Ω), faccio il conto, e solo alla fine rimetto il prefisso." },
  ] },

  fonti("lavagna del 3/11"),
  { t: "sez", id: "inverse", testo: "Ricavare una grandezza da una formula (formule inverse)" },
  facile(["Una formula è una <b>bilancia in equilibrio</b>: quello che faccio a sinistra lo devo fare anche a destra. Se una grandezza è <b>moltiplicata</b>, per toglierla la divido da tutte e due le parti; se è <b>sommata</b>, la sottraggo."]),
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "La regola della nota del 12/11", righe: [
      "$$X\\cdot Y=Z\\quad\\Rightarrow\\quad Y=\\frac ZX$$",
      "$$A-B=0\\quad\\Rightarrow\\quad A=B$$",
    ] },
    { t: "box", titolo: "Con la legge di Ohm", righe: [
      "$V=R\\cdot I$: voglio $I$ → divido per $R$: $I=\\frac VR$",
      "voglio $R$ → divido per $I$: $R=\\frac VI$",
    ] },
  ], dx: [
    { t: "box", titolo: "Con le formule del motore (§{motore-equazioni})", righe: [
      "$C_{me}=k_{me}\\cdot I$ → $I=\\frac{C_{me}}{k_{me}}$",
      "$V_g-RI-k_e\\,\\omega=0$ → porto $k_e\\omega$ a destra:",
      "$V_g-RI=k_e\\,\\omega$ → divido per $k_e$:",
      "$\\omega=\\frac{V_g-RI}{k_e}$",
      "oppure porto $RI$ a destra e divido per $R$: $I=\\frac{V_g-k_e\\,\\omega}{R}$",
    ] },
  ] },

  fonti("nota «Motore cc» del 12/11, p. 6"),
  { t: "sez", id: "partitore", testo: "Resistori in serie e partitore di tensione" },
  { t: "due", sx: [
    { t: "p", testo: "In serie la corrente è <b>una sola</b> e passa in tutti e due i resistori. La resistenza totale è la somma." },
    { t: "box", tipo: "memo", righe: [
      "$$R_{eq}=R_1+R_2\\qquad I=\\frac{V}{R_1+R_2}$$",
      "$$V_{R_1}=V\\,\\frac{R_1}{R_1+R_2}\\qquad V_{R_2}=V\\,\\frac{R_2}{R_1+R_2}$$",
    ] },
    facile(["Due resistori in serie si dividono la tensione come due fratelli si dividono una torta in base all'età: chi ha la resistenza più grande prende la fetta più grande. Le due fette insieme fanno sempre la torta intera, $V$."]),
  ], dx: [
    { t: "box", titolo: "Esempio (10/11): $R_1=3$ kΩ, $R_2=7$ kΩ, $V=10$ V", righe: [
      "1. $R_{eq}=3+7=10$ kΩ",
      "2. $I=\\frac{10}{10\\cdot10^3}=10^{-3}$ A $=1$ mA (una sola corrente!)",
      "3. $V_{R_1}=3\\cdot10^3\\cdot10^{-3}=3$ V, $V_{R_2}=7\\cdot10^3\\cdot10^{-3}=7$ V",
      "4. controllo: $3+7=10$ V ✓",
    ] },
    { t: "tab", intest: ["$V$", "$I$", "$\\Delta V_{R_2}$", "$\\Delta V_{R_1}$"], righe: [
      ["5 V", "0,5 mA", "3,5 V", "1,5 V"],
      ["10 V", "1 mA", "7 V", "3 V"],
      ["24 V", "2,4 mA", "16,8 V", "7,2 V"],
    ] },
  ] },

  fonti("appunti del 10/11, p. 1"),
  { t: "sez", id: "led", testo: "Diodo LED e resistenza di limitazione" },
  { t: "due", sx: [
    { t: "p", testo: "Il diodo conduce quando la corrente va dall'<b>anodo</b> (A) al <b>catodo</b> (K). Un LED acceso ha ai capi una tensione quasi fissa, $V_{AK}\\approx2$ V." },
    facile(["Il diodo è una <b>porta girevole</b> che gira in un verso solo. Il LED, in più, quando lo attraversi si accende; ma se entri troppo di corsa (troppa corrente) lo rompi. La resistenza in serie è il buttafuori che fa entrare la gente piano."]),
    { t: "box", tipo: "memo", righe: [
      "$$R=\\frac{V-V_{AK}}{I_{LED}}$$",
    ] },
  ], dx: [
    { t: "box", titolo: "Esempio della lavagna: 5 V, passo per passo", righe: [
      "1. sul LED 2 V, sulla resistenza $5-2=3$ V",
      "2. con 30 mA: $R=\\frac{3}{30\\cdot10^{-3}}=100$ Ω",
      "&nbsp;&nbsp;&nbsp;con 20 mA: $R=\\frac{3}{20\\cdot10^{-3}}=150$ Ω",
    ] },
    { t: "p", testo: "Sulla lavagna c'è 30 mA. Per un LED normale da 5 mm la corrente tipica è 10÷20 mA e 30 mA è vicino al massimo: se il prof non dice altro, conviene stare sui 20 mA." },
  ] },
  fonti("lavagna del 3/11"),
];
