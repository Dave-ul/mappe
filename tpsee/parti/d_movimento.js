// UDA 2: trasduttori di movimento, dinamo tachimetrica ed effetto Hall (libro pp. 77-79, dispensa Encoder p. 4).
const { img, facile, fonti } = require("./comune");

module.exports = [
  { t: "salto" },
  { t: "sez", id: "dinamo", testo: "La dinamo tachimetrica" },
  { t: "due", sx: [
    { t: "p", testo: "La <b>dinamo tachimetrica</b> è un trasduttore che dà una <b>tensione proporzionale alla velocità angolare</b> del suo rotore. Ha uno <b>statore</b> e un <b>rotore</b>; il rotore si collega <b>assialmente</b> (sullo stesso asse) all'albero di cui voglio la velocità o i giri al minuto." },
    { t: "p", testo: "Funziona come una <b>dinamo generatrice</b> in corrente continua (il motore del §{motore-cosa} fatto girare a mano), ma è costruita in modo da:" },
    { t: "p", testo: "• avere pochi <b>attriti</b>;<br>• avere un rotore con <b>momento d'inerzia</b> piccolo, per seguire i cambi rapidi di velocità;<br>• avere poca <b>ondulazione residua</b> (la tensione deve essere il più possibile continua);<br>• avere una <b>caratteristica di trasferimento</b> il più possibile <b>lineare</b>." },
    { t: "box", tipo: "memo", titolo: "Caratteristica di trasferimento", righe: [
      "$$V_O=k_e\\cdot n$$",
      "$k_e$ = <b>costante tachimetrica</b> in $\\frac{\\text{V}}{\\text{giri/min}}$; $n$ = velocità in giri/min",
      "è la stessa idea della f.c.e.m. del motore, $e=k_e\\,\\omega$ (§{motore-circuito}), con la velocità in giri/min",
    ] },
  ], dx: [
    { t: "tab", intest: ["dinamo commerciale (libro)", "valore tipico"], larghezze: ["50%", "50%"], righe: [
      ["tensione fornita", "$V_O=60$ V a 1000 giri/min"],
      ["velocità massima", "$n_{Max}=10000$ giri/min"],
      ["costante tachimetrica", "$k_e=0{,}06\\,\\frac{\\text{V}}{\\text{giri/min}}$"],
      ["corrente massima", "$I_{Max}$ da 0,18 A a 0,24 A"],
      ["momento d'inerzia", "$J=950$ g·cm² (il libro scrive anche $932\\cdot10^{-6}$ N·m², §{correzioni})"],
      ["errore di linearità", "0,5%"],
      ["peso", "0,5 kg$_p$ (chilogrammi peso)"],
    ] },
    { t: "box", titolo: "Controllo e esempio", righe: [
      "$k_e=\\frac{60\\text{ V}}{1000\\text{ giri/min}}=0{,}06$ ✓",
      "a 2500 giri/min: $V_O=0{,}06\\cdot2500=150$ V",
      "al contrario: leggo 9 V → $n=\\frac{9}{0{,}06}=150$ giri/min",
      "$J$ nel SI: 950 g·cm² $=950\\cdot10^{-3}$ kg $\\cdot10^{-4}$ m² $=9{,}5\\cdot10^{-5}$ kg·m²",
    ] },
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "occhio", titolo: "Perché si usa sempre meno", righe: [
      "<b>ondulazione residua</b> della tensione",
      "<b>contatti striscianti</b> (spazzole) che commutando fanno disturbi elettrici",
      "la tensione cambia con la <b>corrente</b> che eroga",
      "<b>inerzia</b> e <b>attriti</b>",
      "velocità <b>modesta</b>, perché a giri alti le spazzole vibrano",
      "per questo la si sostituisce con gli <b>encoder</b> tachimetrici o incrementali (§{encoder})",
    ] },
  ], dx: [
    facile(["La dinamo tachimetrica è la <b>dinamo della bici</b> usata come tachimetro: più pedali veloce, più la lucina è forte. Se invece della lucina metto un voltmetro, dalla tensione leggo la velocità."]),
  ] },
  fonti("libro p. 77, formula 31"),

  { t: "sez", id: "hall", testo: "I trasduttori a effetto Hall" },
  { t: "p", testo: "I <b>trasduttori a effetto Hall</b> servono a capire se un oggetto è in una certa <b>posizione</b>: sono <b>sensori di prossimità</b>. L'elemento base è un pezzo di <b>semiconduttore drogato</b> percorso da <b>corrente</b>; l'effetto Hall si vede quando questo pezzo è investito da un <b>campo magnetico</b>." },
  { t: "due", sx: [
    { t: "p", testo: img("hall", 50) },
    { t: "p", testo: "Fig. 34a del libro rifatta: barretta di tipo <b>P</b>, il generatore spinge la corrente $I$; le <b>lacune</b> (cariche +) vanno da sinistra a destra con velocità $v$; il campo $B$ entra nella barretta; $s$ è lo spessore; il voltmetro legge $V_H$." },
  ], dx: [
    { t: "box", tipo: "passi", titolo: "Come nasce la tensione di Hall", righe: [
      "1. il semiconduttore è di tipo P: ci sono molte più <b>lacune</b> che elettroni liberi, quindi la corrente la fanno quasi solo le lacune",
      "2. una carica che si muove in un campo magnetico sente la <b>forza di Lorentz</b> $F_L$",
      "3. qui $F_L$ spinge le lacune <b>verso l'alto</b>: si accumulano (si <b>stratificano</b>) nella parte superiore",
      "4. sopra ci sono più cariche <b>positive</b>, sotto restano cariche <b>negative</b>: gli <b>ioni</b> del drogante che prima erano neutralizzati dalle lacune",
      "5. tra la faccia sopra e quella sotto nasce una differenza di potenziale: la <b>tensione di Hall</b> $V_H$",
    ] },
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Forza di Lorentz", righe: [
      "$$\\vec F_L=q\\cdot\\vec v\\wedge\\vec B\\qquad F_L=q\\,v\\,B\\,\\text{sen}(\\widehat{vB})$$",
      "$F_L$ in N; $q$ carica della lacuna $=1{,}6\\cdot10^{-19}$ C; $v$ velocità in m/s; $B$ induzione magnetica in tesla (T); $\\wedge$ = <b>prodotto vettoriale</b>, che dà un vettore; $\\widehat{vB}$ = angolo tra $\\vec v$ e $\\vec B$",
      "se l'angolo è <b>90°</b> (come nella figura) $\\text{sen}=1$: $$F_L=q\\,v\\,B$$",
    ] },
    { t: "box", titolo: "Esempio con numeri di prova", righe: [
      "$v=10$ m/s, $B=0{,}5$ T, 90°: $F_L=1{,}6\\cdot10^{-19}\\cdot10\\cdot0{,}5=8\\cdot10^{-19}$ N",
      "con 30°: $\\text{sen}30°=0{,}5$ → $4\\cdot10^{-19}$ N",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Regola della mano sinistra (fig. 34b)", righe: [
      "<b>pollice</b> = forza $F_L$ · <b>indice</b> = induzione $B$ · <b>medio</b> = velocità $v$",
      "con le tre dita ad angolo retto: indice nel verso di $B$, medio nel verso del moto delle lacune → il pollice dice dove vanno (qui in alto)",
    ] },
    { t: "box", tipo: "memo", titolo: "Tensione di Hall", righe: [
      "$$V_H=R_H\\cdot\\frac{B\\cdot I}{s}$$",
      "$R_H$ = <b>coefficiente di Hall</b>, dipende dal <b>drogaggio</b>; $B$ induzione; $I$ corrente nel semiconduttore; $s$ <b>spessore</b> della barretta",
    ] },
  ] },
  { t: "due", sx: [
    { t: "p", testo: "I sensori di Hall rilevano la <b>presenza</b> o la <b>variazione</b> di un campo magnetico sulla barretta. In pratica due casi:" },
    { t: "tab", intest: ["il campo lo fa", "cosa succede"], larghezze: ["40%", "60%"], righe: [
      ["un <b>magnete attaccato all'oggetto</b> da rilevare", "quando l'oggetto si avvicina, $V_H$ <b>aumenta</b> molto"],
      ["un <b>circuito attaccato al sensore</b>", "un oggetto di <b>ferro</b> che si avvicina cambia la <b>riluttanza</b> magnetica, quindi l'induzione sulla barretta e quindi $V_H$"],
    ] },
    { t: "p", testo: "<b>Dalla dispensa degli encoder</b>: l'effetto Hall è la differenza di potenziale che nasce sulle facce opposte di un conduttore quando c'è un campo magnetico <b>perpendicolare</b> alla corrente. L'encoder magnetico è l'uso più immediato dei sensori di Hall (<b>SEH</b>): ogni volta che la ruota magnetizzata mostra la tacca al sensore il campo cambia, e conto giri e velocità." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Sensori di Hall integrati", righe: [
      "in commercio hanno già dentro l'<b>alimentazione</b> e il <b>condizionamento</b> del segnale",
      "<b>lineari</b>: $V_H$ cresce in proporzione al campo → per seguire <b>con continuità</b> la posizione dell'oggetto",
      "<b>on-off</b> (con isteresi più o meno grande) → per un'azione di tipo <b>switching</b>, come i <b>finecorsa</b>",
    ] },
    facile(["Immagina un corridoio pieno di gente che cammina dritta (la corrente) e un vento laterale fortissimo (il campo magnetico): tutti finiscono schiacciati contro una parete. Da una parte c'è folla, dall'altra no: quella differenza è la tensione di Hall."]),
  ] },
  fonti("libro pp. 77-79, fig. 34, formule 32-35; dispensa «Encoder rotativi» p. 4"),
];
