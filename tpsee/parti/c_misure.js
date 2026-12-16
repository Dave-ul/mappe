// UDA 2: misure, vocabolario metrologico, metodi di misura, sensori e trasduttori (libro pp. 48-51,
// dispense Classroom «Trasduttori» e «Schema a blocchi» del 20/10).
const { img, facile, fonti } = require("./comune");

module.exports = [
  { t: "salto" },
  { t: "sez", id: "metrologia", testo: "Misurare: il vocabolario della metrologia" },
  { t: "box", tipo: "facile", titolo: "Per l'inclusione: le cinque domande d'apertura del libro", righe: [
    "<b>Come si legge il valore di una misura?</b> Su un <b>display</b> oppure con un <b>indice</b> che si muove su una <b>scala graduata</b>.",
    "<b>Che cos'è la $e$ di $A=e^{B}$?</b> La base dei <b>logaritmi neperiani</b> (naturali): $e\\approx2{,}718$.",
    "<b>Che cos'è un rumore?</b> Una <b>vibrazione dell'aria</b>.",
    "<b>Che cosa fa il calore a un conduttore?</b> Ne aumenta la <b>resistività</b> e la <b>lunghezza</b>.",
    "<b>Capacità del condensatore piano?</b> $C=\\varepsilon\\frac{S}{d}$ (la ritrovi nei sensori capacitivi, §{capacitivi}).",
  ] },
  { t: "due", sx: [
    { t: "p", testo: "Il <b>metodo scientifico</b> di <b>Galileo Galilei</b> (XVII secolo) dice che lo studio di un fenomeno naturale poggia su tre pilastri: <b>osservabilità</b>, <b>misurabilità</b>, <b>ripetibilità</b>. Studiare un fenomeno vuol dire quindi <b>misurare</b> le grandezze che lo descrivono." },
    { t: "p", testo: "<b>Misurare</b>, nel modo più semplice, è <b>confrontare</b> la grandezza con una grandezza della stessa specie scelta come <b>unità di misura</b>, e contare quante volte ci sta. «La parete è lunga 4 m» vuol dire che l'asta chiamata metro ci sta 4 volte." },
    { t: "p", testo: "Per scambiarsi merci e informazioni scientifiche tra nazioni diverse è nato il <b>Sistema Internazionale (SI)</b>: un certo numero di unità <b>fondamentali</b> e di unità <b>derivate</b> che tutti devono usare." },
  ], dx: [
    { t: "p", testo: "Poi è servito mettersi d'accordo anche sulle <b>parole</b> della misura. Il vocabolario è in due norme:" },
    { t: "tab", intest: ["norma", "che cos'è", "vale"], larghezze: ["30%", "45%", "25%"], righe: [
      ["<b>UNI_UNIPREA 4546</b>", "misure e misurazioni, termini e definizioni fondamentali", "in Italia"],
      ["<b>ISO VIM</b>", "<i>International Vocabulary of basic and general terms in Metrology</i>", "nel mondo"],
    ] },
    { t: "p", testo: "La ISO VIM la aggiorna il <b>JCGM</b> (<i>Joint Committee for Guides in Metrology</i>). Le definizioni cambiano ogni tanto, per stare al passo con scienza e tecnologia." },
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Che cos'è una «misura» nelle due edizioni della UNI 4546", righe: [
      "<b>1960</b>, misura di una grandezza: un <b>numero</b>, il rapporto tra la grandezza e quella della stessa specie presa come <b>unità di misura</b>",
      "<b>1984</b>, misura: un'informazione fatta di un <b>numero</b>, un'<b>incertezza</b> e un'<b>unità di misura</b>, che rappresenta un <b>parametro</b> in un determinato <b>stato del sistema</b>",
      "le due parole nuove del 1984: <b>incertezza</b> e <b>stato del sistema</b>",
    ] },
  ], dx: [
    { t: "p", testo: "<b>Incertezza</b>: un <b>campo di valori</b> in cui sta il valore da dare alla misura. Ammette che misurando si fanno <b>errori</b>, quindi non ha senso dare un numero solo come nel 1960." },
    { t: "p", testo: "<b>Parametro di un determinato sistema</b>: si misura non solo una grandezza fisica, ma qualsiasi parametro di un sistema, quindi la misura si allarga ad ambiti nuovi." },
    facile(["Nel 1960 «misura» era «12 cm». Dal 1984 è «12 cm più o meno 1 mm, misurati sul tavolo a 20 °C»: il numero, quanto mi fido, e in che situazione l'ho preso."]),
  ] },
  { t: "p", testo: "<b>Le definizioni del VIM</b> che riporta il libro, con il numero del paragrafo del VIM, dette con parole semplici:" },
  { t: "tab", intest: ["termine (VIM)", "che cos'è"], larghezze: ["30%", "70%"], righe: [
    ["<b>valore vero</b> (1.19)", "il valore che va d'accordo con la definizione di quella grandezza, precisata in senso determinato"],
    ["<b>valore convenzionalmente vero</b> (1.20)", "il valore che si attribuisce alla grandezza e si accetta, a volte per convenzione, perché ha un'incertezza adatta allo scopo"],
    ["<b>misurazione</b> (2.1)", "l'insieme delle operazioni fatte per trovare un valore di una grandezza"],
    ["<b>metodo di misurazione</b> (2.4)", "la sequenza logica di operazioni, descritta <b>in generale</b>, per fare una misurazione"],
    ["<b>procedimento di misurazione</b> (2.5)", "le operazioni descritte <b>nei dettagli</b> per fare certe misurazioni con un dato metodo"],
    ["<b>misurando</b> (2.6)", "la grandezza, precisata in senso determinato, che si misura"],
    ["<b>grandezza d'influenza</b> (2.7)", "una grandezza che non è il misurando ma cambia il risultato (per esempio la temperatura mentre misuro una lunghezza)"],
    ["<b>accuratezza</b> (3.5.7)", "quanto il risultato di una misurazione va d'accordo con un valore vero del misurando"],
    ["<b>ripetibilità</b> (3.6)", "quanto vanno d'accordo i risultati di misure successive dello <b>stesso</b> misurando fatte nelle <b>stesse condizioni</b>"],
    ["<b>riproducibilità</b> (3.7)", "quanto vanno d'accordo i risultati di misure dello stesso misurando fatte <b>cambiando le condizioni</b>"],
    ["<b>incertezza di misura</b> (3.9)", "un parametro legato al risultato che descrive quanto sono <b>sparsi</b> i valori che si possono ragionevolmente dare al misurando"],
    ["<b>errore assoluto</b> (3.10)", "risultato meno valore vero del misurando; in pratica si usa il valore <b>convenzionalmente vero</b>"],
    ["<b>errore casuale</b> (3.13)", "risultato meno la <b>media</b> di infinite misure dello stesso misurando in condizioni di ripetibilità. Le misure non sono mai infinite, quindi si può solo <b>stimare</b>"],
    ["<b>errore sistematico</b> (3.14)", "la <b>media</b> di infinite misure in condizioni di ripetibilità meno il valore vero"],
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Ripetibilità: le note del VIM", righe: [
      "le condizioni si chiamano <b>condizioni di ripetibilità</b>",
      "sono: stesso <b>procedimento</b>, stesso <b>osservatore</b>, stesso <b>strumento</b> usato nelle stesse condizioni, stesso <b>luogo</b>, ripetizione in un <b>breve periodo</b> di tempo",
      "si esprime in numeri con la <b>dispersione</b> dei risultati",
    ] },
    { t: "box", tipo: "memo", titolo: "Errore totale", righe: [
      "sommando le due definizioni: errore casuale + errore sistematico = risultato − valore vero = errore assoluto",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Riproducibilità: le note del VIM", righe: [
      "va detto <b>quali condizioni</b> sono state cambiate",
      "si possono cambiare: il <b>principio</b> di misurazione, il <b>metodo</b>, l'<b>osservatore</b>, lo <b>strumento</b>, il <b>campione</b> di riferimento, il <b>luogo</b>, le <b>condizioni di utilizzazione</b>, la <b>data</b>",
      "si esprime in numeri con le caratteristiche di <b>dispersione</b> dei risultati",
      "i risultati considerati sono di solito quelli <b>corretti</b>",
    ] },
    facile(["<b>Ripetibilità</b>: io peso la stessa mela tre volte di fila con la stessa bilancia. <b>Riproducibilità</b>: la pesa un mio compagno, un altro giorno, con un'altra bilancia. Se i numeri tornano anche così, la misura è buona."]),
  ] },
  fonti("libro pp. 48-51"),

  { t: "sez", id: "metodi", testo: "Metodo diretto e metodo indiretto" },
  { t: "tab", intest: ["metodo", "come misura", "esempi"], larghezze: ["16%", "46%", "38%"], righe: [
    ["<b>diretto</b>", "confronta la grandezza con una della <b>stessa specie</b> scelta come unità di misura. La definizione di misura della UNI 4546 del 1960 si basa soprattutto su questo metodo", "lunghezza con il <b>metro</b>; peso con la <b>bilancia a due piatti</b>"],
    ["<b>indiretto</b>", "legge una o più grandezze <b>di altra specie</b>, legate in modo noto (funzionalmente) alla grandezza da misurare: le relazioni vanno conosciute prima", "pressione dall'altezza di una colonna di liquido (<b>barometro a mercurio</b>); temperatura da una resistenza (<b>termometro a termoresistenza</b>); glucosio nel sangue dal colore di cartine reagenti (<b>glucometro</b>)"],
  ] },
  { t: "due", sx: [
    { t: "p", testo: "Per molte grandezze il metodo diretto è <b>impossibile</b> o molto complicato. La tecnologia e il bisogno di misure più semplici e veloci stanno portando a usare il metodo <b>indiretto</b> anche dove prima si misurava in modo diretto, grazie ai <b>circuiti elettronici</b> e al loro <b>basso costo</b>." },
  ], dx: [
    { t: "p", testo: "I circuiti elettronici però lavorano con <b>segnali elettrici</b>: tra la grandezza fisica e il circuito serve un dispositivo che la trasformi in un segnale elettrico. È il <b>trasduttore</b>." },
  ] },
  fonti("libro p. 51"),

  { t: "sez", id: "sensori-trasduttori", testo: "Sensori e trasduttori" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Definizioni della UNI 4546 (libro)", righe: [
      "<b>trasduttore</b>: un mezzo tecnico che <b>elabora</b> un segnale d'ingresso e lo <b>trasforma</b> in un segnale <b>elettrico</b> d'uscita",
      "<b>sensore</b>: un particolare trasduttore che è in <b>diretta interazione</b> con il sistema misurato",
    ] },
    { t: "p", testo: img("trasduttore", 26) },
    { t: "p", testo: "Struttura di un trasduttore (fig. 1 del libro): il sistema dà un segnale in ingresso al <b>sensore</b>, un'<b>interfaccia</b> lo trasforma nel segnale elettrico in uscita." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Come lo dicono le dispense", righe: [
      "il <b>trasduttore</b> trasforma una grandezza fisica in una <b>elettrica</b>, che poi un sistema elettronico acquisisce; se la grandezza non è quella accettata (Arduino vuole <b>0÷5 V</b>) serve il <b>condizionamento</b>",
      "il <b>sensore</b> è l'<b>elemento sensibile</b> del trasduttore, il pezzo che rileva la grandezza; spesso le due parole si usano come <b>sinonimi</b>",
      "in un'altra dispensa: il sensore porta una grandezza in grandezza <b>elettrica</b>, il trasduttore trasforma una <b>forma di energia</b> in un'altra",
      "il trasduttore è fatto di uno o più sensori e di <b>due blocchi di interfacciamento</b>: <b>ingresso-sensore</b> (porta il misurando in una grandezza adatta al sensore) e <b>sensore-uscita</b> (collega il sensore al resto del sistema <b>DAQ</b>, <i>data acquisition</i>)",
    ] },
    { t: "p", testo: "<b>Trasduttori non elettrici</b>: il termometro a mercurio trasforma la temperatura in una <b>lunghezza</b> (l'altezza della colonnina). A noi servono quelli che danno una grandezza <b>elettrica</b>." },
  ] },
  { t: "due", sx: [
    { t: "p", testo: "Arduino legge <b>tensioni</b> sugli ingressi analogici <b>A0÷A5</b>. Molti sensori analogici però cambiano la loro <b>resistenza</b> (fotoresistenze, sensori di forza e di flessione, termistori), e a volte la tensione che danno è troppo <b>bassa</b>. Trasformare la grandezza del sensore in tensione ed eventualmente <b>amplificarla</b> si chiama <b>condizionamento</b>." },
    facile(["Il sensore è la <b>punta del dito</b> che sente il caldo; il trasduttore è <b>tutto il braccio</b> fino al nervo che porta il segnale al cervello (Arduino)."]),
  ], dx: [
    { t: "tab", intest: ["da misurare", "trasduttori usati (dispensa)"], larghezze: ["38%", "62%"], righe: [
      ["temperatura", "termocoppie, termistori (PTC, NTC), rivelatori resistivi, integrati (come il TMP36, §{tmp36})"],
      ["luce", "fotocellule, fotodiodi, fototransistor, CCD"],
      ["suono", "microfoni"],
      ["forza e pressione", "estensimetri, trasduttori piezoelettrici e piezoresistivi"],
      ["posizione, spostamento, rotazione", "potenziometri, trasduttori induttivi di spostamento, encoder ottici (§{encoder}), giroscopi ottici"],
      ["presenza o prossimità", "trasduttori induttivi e capacitivi, magnetici (effetto Hall, §{hall}), a ultrasuoni (sonar)"],
      ["flusso di fluidi", "misuratori diretti di portata, misuratori di velocità del fluido"],
      ["livello pH", "sonde pH"],
    ] },
  ] },
  fonti("libro p. 51, fig. 1; dispense «Trasduttori» e «Schema a blocchi» del 20/10"),
];
