// Soluzioni degli esercizi sulle figure retoriche (dati in domande.js, controllati da controlla.js).
// Generare con:
//   node genera_doc.js figure-retoriche/soluzioni.js ~/Documenti/Scuola/Fonti/Italiano/Spiegazioni/Soluzioni_figure_retoriche.pdf
const { B, BRANI } = require("./domande.js");

module.exports = {
  titolo: "Soluzioni · Figure retoriche",
  blocchi: [
    { t: "titolo", testo: "Soluzioni: le figure retoriche nei testi studiati",
      sotto: "Confronta con le tue risposte: conta il nome giusto, ma anche la citazione e l'effetto spiegato con parole tue" },

    { t: "sez", testo: "A · Definizioni e differenze" },
    { t: "sol", n: "A1", righe: ["La <b>similitudine</b> paragona due cose in modo esplicito con «come», «simile a», «sembra»; la <b>metafora</b> toglie il «come» e dice che una cosa <b>è</b> l'altra. Es.: «corre come un fulmine» / «è un fulmine»."] },
    { t: "sol", n: "A2", righe: ["Nell'<b>antitesi</b> gli opposti stanno in parti diverse della frase, messi a confronto («vita o morte»); nell'<b>ossimoro</b> sono fusi in una sola espressione che sembra contraddirsi («ghiaccio bollente»)."] },
    { t: "sol", n: "A3", righe: ["Tutte e due sostituiscono una parola con un'altra. <b>Metonimia</b>: legame logico (contenente per contenuto «bevo un bicchiere», autore per opera «leggo Leopardi»). <b>Sineddoche</b>: legame di quantità (parte per il tutto «vela» = nave, singolare per plurale «il cittadino» = i cittadini)."] },
    { t: "sol", n: "A4", righe: ["<b>Anafora</b>: all'inizio di più versi o frasi · <b>epifora</b>: alla fine · <b>anadiplosi</b>: la parola che chiude un verso apre il successivo · <b>iterazione</b> (geminatio): la parola è ripetuta subito, di fila."] },
    { t: "sol", n: "A5", righe: ["Dalla vocale accentata in poi: nella <b>rima</b> sono uguali tutti i suoni (amóre / cuóre), nell'<b>assonanza</b> solo le vocali (pànca / càmpa), nella <b>consonanza</b> solo le consonanti (piàno / pièno)."] },
    { t: "sol", n: "A6", righe: [
      "a) <b>F</b>: quella è l'iterazione; l'anadiplosi è fine di verso → inizio del successivo (la dispensa del prof la definisce come ripetizione ravvicinata: vedi spiegazione, sezione 8) · b) <b>V</b> (ticchettare, scrosciare) · c) <b>F</b>: solo virgole = asindeto; il polisindeto ripete la congiunzione · d) <b>V</b>",
      "e) <b>F</b>: il chiasmo è ABBA; ABAB è il parallelismo · f) <b>V</b> («non è male») · g) <b>F</b>: nella preterizione si finge di tacere ma si dice; ci si interrompe davvero nella reticenza · h) <b>V</b>",
    ] },
    { t: "sol", n: "A7", righe: ["Esempi possibili: iperbole «ho una fame da lupi, mangerei un bue»; perifrasi «il Poeta di Recanati» (Leopardi); climax «era stanco, sfinito, distrutto». Va bene ogni frase tua che rispetti la definizione."] },

    { t: "sez", testo: "B · Riconosci la figura" },
    { t: "tab", larghezze: ["7%", "35%", "20%", "38%"], intest: ["", "citazione", "figura", "effetto"],
      righe: B.map(([num, cit, dove, attese, effetto]) => [num, `${cit}<br><small style="color:#555">${dove}</small>`, `<b>${attese.join(" + ")}</b>`, effetto]) },

    { t: "sez", testo: "C · Analisi di un brano", nota: "Bastano 5 figure per brano; qui ci sono tutte quelle che si possono trovare." },
    ...BRANI.flatMap(([, , , titolo, sol]) => [{ t: "box", tipo: "memo", titolo, righe: sol }]),

    { t: "sez", testo: "D · Domande come quelle del libro" },
    { t: "sol", n: "D1", righe: ["Una <b>metafora</b> (il libro chiede una figura di significato): l'infinito è un <b>mare</b> in cui il pensiero si perde. Parole: «s’annega il pensier mio», «il naufragar», «in questo mare». In più, l'<b>ossimoro</b> «il naufragar m’è dolce»."] },
    { t: "sol", n: "D2", righe: ["«<b>chi sa dove, chi sa dove!</b>» (vv. 94 e 115): l'iterazione dà il senso di smarrimento nel bosco, senza una meta."] },
    { t: "sol", n: "D3", righe: ["Si rivolge al «Garzoncello scherzoso», un fanciullo: è un'<b>apostrofe</b>. Fino a lì il discorso era descrittivo o rivolto a un «tu» generico; ora cambia di colpo destinatario e crea un contrasto tra il ragazzo, che vive ancora di illusioni, e la consapevolezza amara del poeta (scheda del libro, p. 80). Al v. 50 «Altro dirti non vo’» è una <b>reticenza</b>."] },
    { t: "sol", n: "D4", righe: ["<b>Anafora</b> di «ora», <b>asindeto</b> (verbi senza congiunzioni) e <b>climax</b> ascendente: insidiare → minacciare → assalire → pungere → percuotere → lacerare, le azioni della Natura diventano sempre più violente."] },
    { t: "sol", n: "D5", righe: ["È una <b>sinestesia</b>: «molle» appartiene al tatto, «spettacolo» alla vista. Leopardi usa «metafora» in senso generico, ma unire due sensi diversi è proprio la sinestesia."] },
    { t: "sol", n: "D6", righe: ["Il <b>parallelismo</b>: «Ritornava una rondine al tetto: / l’uccisero» e «Anche un uomo tornava al suo nido: / l’uccisero» hanno la stessa costruzione (e «nido» per la casa è una metafora). Pascoli mostra che l'uomo, come la rondine, muore innocente mentre porta il cibo o i doni alla famiglia: il male colpisce tutti allo stesso modo."] },
  ],
};
