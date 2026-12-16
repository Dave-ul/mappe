// UDA 1: tiristori, SCR e TRIAC (libro pp. 12-15, nota Saber e lavagna del 24/11).
const { img, img2, facile, fonti } = require("./comune");

module.exports = [
  { t: "salto" },
  { t: "sez", id: "tiristori", testo: "I tiristori: interruttori per l'alternata e per le grandi potenze" },
  { t: "due", sx: [
    { t: "p", testo: "Un <b>transistor</b> usato come interruttore ha due limiti: deve restare <b>polarizzato per tutto il tempo</b> in cui conduce (se tolgo il comando sulla base, si spegne) e funziona <b>solo in corrente continua</b>." },
    { t: "p", testo: "In <b>corrente alternata</b> e quando le <b>potenze sono molto alte</b> si usano altri interruttori, i <b>tiristori</b> (in inglese <i>thyristors</i>). I principali sono sei:" },
    { t: "tab", righe: [["SCR", "DIAC", "IGBT"], ["TRIAC", "GTO", "MCT"]] },
    { t: "p", testo: "Il libro e il prof trattano l'<b>SCR</b> e il <b>TRIAC</b>." },
  ], dx: [
    facile(["Il transistor è un <b>campanello</b>: suona solo finché tieni premuto il pulsante. Il tiristore è un <b>interruttore della luce</b>: lo premi una volta e resta acceso da solo. In più regge tensioni e correnti molto grandi, come quelle della rete di casa."]),
  ] },
  fonti("libro p. 12"),

  { t: "sez", id: "scr-struttura", testo: "SCR: simbolo, struttura e i due transistor nascosti" },
  facile(["L'SCR è un <b>cancello con la serratura a scatto</b>: finché nessuno preme il pulsante (il gate) resta chiuso anche se la gente spinge. Basta una spinta breve sul pulsante e si apre; da lì resta aperto da solo finché passa gente. Quando la folla finisce (la corrente scende quasi a zero) si richiude, e per riaprirlo serve un'altra spinta."]),
  { t: "p", testo: "L'<b>SCR</b> (<i>Silicon Controlled Rectifier</i>, raddrizzatore controllato al silicio) è un <b>diodo rettificatore</b> in cui l'<b>entrata in conduzione</b> è comandata da un terzo terminale, il <b>gate</b> G. Gli altri due sono l'<b>anodo</b> A e il <b>catodo</b> K. Come il diodo fa passare la corrente solo da A a K, ma non basta che la tensione sia positiva: aspetta il comando sul gate." },
  { t: "p", testo: img("scr_struttura", 52) },
  { t: "p", testo: "<b>a</b> simbolo · <b>b</b> struttura · <b>c</b> scomposizione in due BJT · <b>d</b> circuito equivalente. In <b>d</b> la corrente d'anodo entra nell'emettitore di $T_1$: è $I_A=I_{E1}$ (la figura del libro scrive $I_{E2}$, §{correzioni})." },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Struttura (b)", righe: [
      "<b>quattro strati</b> drogati P e N alternati: P N P N, quindi <b>tre giunzioni</b> PN, $J_1$, $J_2$, $J_3$",
      "$V_{AK}>0$: non conduce perché la giunzione <b>intermedia</b> $J_2$ è polarizzata <b>inversamente</b>",
      "$V_{AK}<0$: non conduce perché sono inverse le <b>altre due</b>, $J_1$ e $J_3$",
    ] },
    { t: "p", testo: "<b>Due BJT</b> (c, d): taglio a metà i due strati centrali. Sopra resta un PNP, $T_1$ (emettitore verso A); sotto un NPN, $T_2$ (emettitore verso K). Il <b>collettore</b> di ciascuno è la <b>base</b> dell'altro: $I_{C2}=I_{B1}$ e $I_{C1}$ entra, insieme a $I_G$, nella base di $T_2$ ($I_{B2}$)." },
  ], dx: [
    { t: "box", tipo: "passi", titolo: "Perché resta acceso da solo", righe: [
      "1. $I_G$ entra nella base di $T_2$: $T_2$ conduce",
      "2. il collettore di $T_2$ tira corrente dalla base di $T_1$: conduce anche $T_1$",
      "3. il collettore di $T_1$ manda corrente nella base di $T_2$, che quindi resta acceso anche se tolgo $I_G$",
      "4. i due transistor si tengono accesi a vicenda e vanno in <b>saturazione</b>: tra A e K c'è quasi un cortocircuito",
    ] },
    facile(["Sono due amici che si tengono per mano su uno scivolo: il gate dà la prima spinta, poi ognuno tira giù l'altro e non si fermano più finché non finisce lo scivolo (la corrente)."]),
  ] },
  fonti("libro p. 12, fig. 18"),

  { t: "sez", id: "scr-caratteristica", testo: "SCR: la caratteristica e la corrente di gate" },
  { t: "p", testo: "Tra A e K l'SCR è un <b>circuito aperto</b> (interruttore aperto) finché $V_{AK}$ non arriva alla <b>tensione di breakover</b> $V_{BO}$. A quel punto i due transistor saturano e tra A e K c'è un <b>cortocircuito</b> (interruttore chiuso), che resta tale grazie alla corrente che passa tra anodo e catodo." },
  { t: "p", testo: img("scr_caratteristica", 50) },
  { t: "p", testo: "<b>a</b> senza corrente di gate · <b>b</b> con corrente di gate. Le curve sono disegnate con il calcolo: servono a vedere la forma, i numeri dipendono dal componente." },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Leggere la caratteristica (a)", righe: [
      "$V_{AK}=0$ → $I_A=0$",
      "$0<V_{AK}<V_{BO}$: corrente <b>molto bassa</b> = <b>stato OFF</b>",
      "$V_{AK}=V_{BO}$: i BJT saturano, la tensione crolla quasi a zero = <b>stato ON</b>; la corrente la decide il circuito esterno",
      "<b>corrente di holding</b> $I_H$ (di mantenimento): se $I_A$ scende <b>sotto</b> $I_H$ l'SCR si <b>spegne</b>",
      "<b>corrente di latching</b> $I_L$ (di aggancio), un po' più alta di $I_H$: la corrente che deve raggiungere $I_A$ subito dopo l'innesco perché l'SCR resti agganciato",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Con la corrente di gate (b)", righe: [
      "più $I_G$ è grande, più <b>bassa</b> è la $V_{AK}$ che basta per innescare: $I_{G3}>I_{G2}>I_{G1}>0$",
      "con $I_G$ abbastanza alta innesca anche con $V_{AK}$ <b>molto bassa</b>",
      "quindi basta un <b>impulso</b> di corrente sul gate; poi lo stato ON resta finché $I_A>I_H$ oppure finché $V_{AK}$ non si annulla",
    ] },
    facile(["$V_{BO}$ è la porta sfondata a spallate: funziona, ma non è il modo giusto. L'impulso sul gate è la <b>chiave</b>: apre la porta anche spingendo pochissimo."]),
  ] },
  { t: "box", tipo: "memo", titolo: "Riassunto della lezione del 24/11", righe: [
    "<b>innesco</b>: con $V_{AK}>0$, un impulso di corrente $i_G$ sul gate lo accende e conduce da A a K",
    "<b>autoritenuta</b>: una volta acceso resta acceso anche se tolgo il comando dal gate",
    "<b>spegnimento</b>: quando la corrente d'anodo scende sotto $I_H$ (dal datasheet)",
    "con $V_{AK}<0$ non conduce mai, come un diodo",
    "la caratteristica $I_{AK}$-$V_{AK}$ della lavagna ha i due rami della figura: <b>spento</b> quasi orizzontale sull'asse $V_{AK}$, <b>acceso</b> quasi verticale; l'impulso sul gate fa saltare dal primo al secondo",
  ] },
  fonti("libro pp. 12-13, fig. 19; nota Saber e lavagna del 24/11, pp. 5-6"),

  { t: "sez", id: "scr-gate", testo: "SCR: come si innesca dal gate" },
  { t: "due", sx: [
    { t: "p", testo: "L'impulso $I_G$ accende l'SCR perché mette in conduzione il transistor $T_2$ del circuito equivalente (§{scr-struttura}): il gate G è la <b>base di $T_2$</b>. $I_G$ si ottiene dando una tensione $V_G$ al gate." },
    { t: "p", testo: "Per innescare serve una $I_{C2}$ abbastanza alta, quindi anche una $I_G$ abbastanza alta. Tra gate e catodo c'è una giunzione PN, quindi $I_G$ dipende da $V_G$ come in un diodo: questa curva si chiama <b>caratteristica di innesco</b> (o di gate) dell'SCR." },
    { t: "p", testo: "Problema: per l'<b>imprecisione della fabbricazione</b> due SCR con la stessa sigla non hanno la stessa caratteristica, e la caratteristica cambia con la <b>temperatura</b>. Per questo il costruttore dà <b>due caratteristiche estreme</b> e garantisce che quella vera stia in mezzo (le due curve blu)." },
  ], dx: [
    { t: "p", testo: img("scr_gate", 50) },
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Condizioni di innesco", righe: [
      "il data sheet dà due soglie minime: $I_{GT}$ per la corrente e $V_{GT}$ per la tensione",
      "il rettangolo sotto $V_{GT}$ e a sinistra di $I_{GT}$ è l'<b>area di innesco incerto</b> (tratteggiata)",
      "per essere sicuri che innesca, il punto di lavoro $(I_G;V_G)$ della giunzione gate-catodo deve stare <b>fuori</b> da quell'area",
      "l'iperbole tratteggiata è $V_G\\cdot I_G=P_d$, la potenza massima che il gate può dissipare: si sta <b>sotto</b>",
      "tra l'area incerta e l'iperbole c'è l'<b>area di innesco sicuro</b>",
    ] },
  ], dx: [
    facile(["Per accendere un fiammifero devi strofinare <b>abbastanza forte e abbastanza veloce</b> ($V_G$ e $I_G$ sopra le soglie): troppo piano e magari si accende, magari no (area incerta). Ma se strofini troppo forte lo spezzi (l'iperbole $P_d$)."]),
  ] },
  fonti("libro pp. 13-14, fig. 20"),

  { t: "sez", id: "scr-tempi", testo: "SCR: i tempi di accensione e spegnimento, la potenza persa" },
  { t: "due", sx: [
    { t: "p", testo: "Dal momento in cui do la corrente $I_G$, la corrente d'anodo $I_A$ passa da zero al valore massimo $I_{AMax}$, ma <b>non di colpo</b>:" },
    { t: "box", tipo: "memo", titolo: "Tempi di accensione", righe: [
      "<b>$t_d$</b> (<i>time delay</i>, ritardo): da quando do l'impulso a quando $I_A$ arriva al <b>10%</b> di $I_{AMax}$",
      "<b>$t_r$</b> (<i>rise time</i>, tempo di salita): $I_A$ passa dal <b>10%</b> al <b>90%</b> di $I_{AMax}$",
      "intanto $V_{AK}$ scende dal valore massimo a un valore minimo",
      "$$t_{ON}=t_d+t_r$$",
      "<b>$t_{ON}$</b> (<i>turn-ON time</i>) dipende dal tipo di SCR e da quanto è <b>squadrato</b> l'impulso di corrente sul gate",
    ] },
    { t: "box", titolo: "Esempio con numeri di prova", righe: [
      "$t_d=1$ µs, $t_r=2$ µs → $t_{ON}=1+2=3$ µs",
    ] },
  ], dx: [
    { t: "p", testo: img("scr_tempi", 48) },
    { t: "p", testo: "$I_A$ in blu, $V_{AK}$ continua, la potenza $P_d=V_{AK}\\cdot I_A$ tratteggiata: ha un picco a metà della commutazione." },
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Spegnimento", righe: [
      "in ON la conduzione la tiene la corrente anodica, se è maggiore di $I_H$",
      "appena $I_A<I_H$ mancano le condizioni di innesco, ma i due BJT <b>conducono ancora</b> per un tempo $t_{OFF}$ (<i>turn-OFF time</i>)",
      "$t_{OFF}$ <b>aumenta con la temperatura</b>",
    ] },
    { t: "box", tipo: "memo", titolo: "Potenza persa", righe: [
      "SCR <b>ideale</b>: potenza assorbita <b>nulla</b>, perché in ON la tensione è nulla e in OFF la corrente è nulla",
      "$$P=V_{AK}\\cdot I_{AK}\\approx0$$",
      "SCR <b>reale</b>: nel passaggio ON ↔ OFF c'è un <b>intervallo di commutazione</b> in cui tensione e corrente ci sono tutte e due e la potenza non è zero",
      "a ogni commutazione l'SCR assorbe un'<b>energia</b> $E$ pari all'<b>area</b> sotto la curva della potenza",
    ] },
  ], dx: [
    facile(["Un rubinetto o è tutto chiuso (niente acqua) o tutto aperto (nessuno sforzo): in nessuno dei due casi si spreca energia. Si spreca solo mentre lo giri. Più volte lo apri e chiudi in un secondo, più energia sprechi: per questo un SCR che <b>commuta spesso</b> scalda di più."]),
    { t: "p", testo: "<b>La lavagna del 24/11</b> (pp. 6-7) dice lo stesso: ON $V_{AK}=0$, OFF $I_{AK}=0$, quindi $P\\approx0$; nel grafico della commutazione OFF → ON la tensione scende, la corrente sale e il loro prodotto fa un <b>picco di potenza</b>." },
  ] },
  fonti("libro p. 14, fig. 21; lavagna del 24/11, pp. 6-7"),

  { t: "sez", id: "scr-dvdt", testo: "SCR: l'innesco indesiderato da dV/dt" },
  { t: "due", sx: [
    { t: "p", testo: "Se $V_{AK}$ cambia <b>troppo in fretta</b>, l'SCR può accendersi <b>da solo</b>, senza corrente di gate e anche con $V_{AK}$ bassa. Il motivo: la giunzione intermedia $J_2$, polarizzata inversamente, si comporta come un <b>condensatore</b>, la <b>capacità di giunzione</b> $C_J$ (nella figura è disegnata fuori dal componente)." },
    { t: "box", tipo: "memo", righe: [
      "$$I_{CJ}=C_J\\cdot\\frac{dV}{dt}$$",
      "$I_{CJ}$ fa lo stesso effetto di una <b>corrente di gate</b>: se $\\frac{dV}{dt}$ è abbastanza grande, innesca",
      "il costruttore dà il <b>$\\frac{dV}{dt}$ massimo</b>: in ogni momento $V_{AK}$ deve cambiare <b>più lentamente</b> di così",
    ] },
    { t: "box", titolo: "Esempio con numeri di prova", righe: [
      "$C_J=20$ pF, $\\frac{dV}{dt}=50$ V/µs $=50\\cdot10^{6}$ V/s",
      "$I_{CJ}=20\\cdot10^{-12}\\cdot50\\cdot10^{6}=10^{-3}$ A $=1$ mA: basta a innescare un SCR sensibile",
    ] },
  ], dx: [
    { t: "p", testo: img("scr_cj", 42) },
    facile(["Un condensatore lascia passare corrente solo quando la tensione <b>cambia</b>: più cambia in fretta, più corrente passa. Se la tensione sull'SCR fa uno scalino brusco, questa corrente arriva sul gate come se qualcuno avesse premuto il pulsante."]),
  ] },
  fonti("libro pp. 14-15, fig. 22, formula 7"),

  { t: "sez", id: "scr-rete", testo: "SCR in corrente alternata: la rete e il controllo di fase" },
  { t: "due", sx: [
    { t: "p", testo: img2("scr", 34) },
    { t: "p", testo: "Lo schema del 24/11: generatore alternato e SCR. Qui c'è anche il <b>carico</b> $R_L$ (per esempio una lampada): senza, quando l'SCR conduce, il generatore sarebbe in cortocircuito (§{correzioni})." },
    { t: "box", tipo: "memo", titolo: "La tensione di rete", righe: [
      "$$V_{eff}=\\frac{V_{Max}}{\\sqrt2}\\approx0{,}707\\,V_{Max}\\qquad V_{Max}=\\frac{V_{eff}}{0{,}707}$$",
      "i 220 V di casa sono il valore <b>efficace</b>: il picco è $V_{Max}=220\\cdot\\sqrt2\\approx311$ V",
      "50 Hz → periodo $T=\\frac{1}{50}=20$ ms: sull'asse della lavagna 20, 40, 60, 80 ms sono un periodo, due, tre, quattro",
    ] },
    facile(["Il valore efficace è la tensione continua che scalderebbe una stufa allo stesso modo. La sinusoide sale fino a 311 V ma passa anche da zero: in media scalda come 220 V fissi."]),
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Controllo di fase", righe: [
      img2("scr_ca", 34),
      "nella semionda <b>positiva</b> l'SCR conduce dall'impulso $v_g$ (angolo $\\alpha$) fino alla fine della semionda: sul carico arriva la parte grigia (sulla lavagna è tratteggiata)",
      "a fine semionda la corrente va a zero ($<I_H$) e l'SCR si spegne da solo; nella semionda <b>negativa</b> resta spento (sulla lavagna è barrata)",
      "impulso <b>più tardi</b> → meno area → meno tensione sul carico (meno luce, meno calore). L'area vale $1+\\cos\\alpha$: con $\\alpha=0$ tutta la semionda, con $\\alpha=180°$ niente",
      "un impulso dato nella semionda negativa non serve: con $V_{AK}<0$ l'SCR non si accende",
    ] },
  ] },
  fonti("lavagna del 24/11, pp. 3 e 8; nota Saber del 24/11"),

  { t: "sez", id: "triac", testo: "Il TRIAC: due SCR in uno, per tutte e due le semionde" },
  { t: "due", sx: [
    { t: "p", testo: "L'SCR conduce <b>in un verso solo</b>, quindi usa <b>una sola semionda</b>: regola la potenza sul carico da zero fino alla <b>metà</b> del massimo $P_M$." },
    { t: "box", tipo: "memo", titolo: "Potenza massima sul carico (resistivo)", righe: [
      "$$P_M=\\frac{V_{Max}\\cdot I_{Max}}{2}=V_{eff}\\cdot I_{eff}$$",
      "le due forme sono uguali perché $V_{Max}=\\sqrt2\\,V_{eff}$ e $I_{Max}=\\sqrt2\\,I_{eff}$: $\\frac{\\sqrt2\\cdot\\sqrt2}{2}=1$",
    ] },
    { t: "box", titolo: "Esempio con numeri di prova", righe: [
      "stufa sulla rete, $V_{eff}=220$ V, $I_{eff}=5$ A → $P_M=220\\cdot5=1100$ W",
      "con un SCR al massimo $\\frac{1100}{2}=550$ W; con un TRIAC fino a 1100 W",
    ] },
    { t: "p", testo: "Il limite si supera mettendo <b>due SCR in antiparallelo</b> (a): uno conduce nella semionda positiva, l'altro in quella negativa." },
  ], dx: [
    { t: "p", testo: img("triac", 44) },
    { t: "box", tipo: "memo", titolo: "TRIAC", righe: [
      "<b>TRIAC</b> (<i>Triode-AC</i>): tiristore <b>bidirezionale</b> che si comporta come <b>due SCR in antiparallelo</b> con il <b>gate in comune</b>; simbolo in (b)",
      "conduce nei due versi, quindi non ha più senso parlare di anodo e catodo: i terminali principali sono $T_1$ e $T_2$, e <b>$T_1$ è quello più vicino al gate</b>",
      "struttura (fig. 23c del libro): un unico blocco con strati N e P affiancati, le giunzioni $J_1$ e $J_2$ e il gate vicino a $T_1$",
    ] },
    facile(["L'SCR è una porta girevole che gira in un verso solo; il TRIAC è una porta girevole che gira nei due versi: la gente passa sia all'andata sia al ritorno, cioè in tutte e due le semionde."]),
  ] },
  { t: "p", testo: "Il libro continua il TRIAC a p. 16 (caratteristica e quadranti di innesco), che non è nelle foto: da chiedere se serve." },
  fonti("libro p. 15, fig. 23, formula 8"),
];
