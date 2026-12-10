// Leopardi, parte D: L'infinito (libro pp. 53-57; OCR pagine 51-55). Testo della poesia di pubblico dominio.
const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });
const p = (testo) => ({ t: "p", testo });

module.exports = [
  { t: "sez", testo: "5 · L'infinito (pp. 53-57)" },
  { t: "due",
    sx: [
      p("<b>Testo</b> (endecasillabi sciolti)"),
      p("Sempre caro mi fu quest'ermo colle,<br>E questa siepe, che da tanta parte<br>Dell'ultimo orizzonte il guardo esclude.<br>Ma sedendo e mirando, interminati<br>Spazi di là da quella, e sovrumani<br>Silenzi, e profondissima quiete<br>Io nel pensier mi fingo; ove per poco<br>Il cor non si spaura. E come il vento<br>Odo stormir tra queste piante, io quello<br>Infinito silenzio a questa voce<br>Vo comparando: e mi sovvien l'eterno,<br>E le morte stagioni, e la presente<br>E viva, e il suon di lei. Così tra questa<br>Immensità s'annega il pensier mio:<br>E il naufragar m'è dolce in questo mare."),
    ],
    dx: [
      memo("Scheda",
        "primo dei cinque <b>idilli</b>, scritto a <b>Recanati</b> nel <b>1819</b> (21 anni); pubblicato nel 1825, poi corretto nel 1831 e nel 1835",
        "metro: <b>endecasillabi sciolti</b>, 15 versi",
        "parole: <i>ermo</i> solitario; <i>guardo</i> sguardo; <i>mirando</i> guardando; <i>mi fingo</i> mi immagino; <i>si spaura</i> si spaventa; <i>stormir</i> frusciare; <i>vo comparando</i> vado confrontando; <i>mi sovvien</i> mi viene in mente; <i>le morte stagioni</i> le età passate; <i>s'annega</i> si smarrisce",
      ),
      facile("Seduto su un colle, il poeta non vede l'orizzonte perché c'è una siepe. Proprio per questo <b>immagina</b> spazi e silenzi infiniti, e quasi si spaventa. Poi sente il vento tra le piante e pensa all'<b>eternità</b>, al passato e al presente. Il suo pensiero si perde in questa immensità, ed è <b>dolce</b> perdersi."),
    ] },
  memo("Analisi",
    "<b>canto dell'immaginazione</b>: nel 1819 l'immaginazione è l'unica via d'uscita provvisoria dall'infelicità; ne hanno di più fanciulli, ignoranti, antichi; ma anche chi è dominato dalla ragione ha <b>momenti privilegiati</b>, e questo è uno di quelli",
    "paesaggio semplice (colle, siepe, piante), caro perché <b>solitario</b> e con la vista <b>chiusa</b>: lo <b>stimolo dei sensi</b> accende la fantasia",
    "movimento alternato <b>qui → oltre → qui → oltre</b>: vista della siepe → spazi infiniti → fruscio delle piante → infinito del tempo",
    "due infiniti: <b>spazio</b> (vv. 1-8) e <b>tempo</b> (vv. 8-15), due parti uguali di <b>sette versi e mezzo</b>; il <b>silenzio</b> è l'elemento di congiunzione; alla fine si fondono nell'«immensità»",
    "unico <b>momento di equilibrio</b> che Leopardi si concede: la coscienza dell'infelicità è allontanata",
    "infinito <b>immanente, non metafisico</b>: è lo spazio celeste e il tempo, creato dal pensiero; il naufragio non è smarrimento mistico ma <b>abbandono cosciente</b> al piacere dell'immaginazione, il soggetto resta vigile",
    "<b>centralità dell'io</b>: pronomi e verbi in prima persona («mi», «io», «mio», «mi fingo», «Odo», «Vo comparando»); aggettivi <b>affettivi</b> in apertura e chiusura: «<b>caro</b>» e «<b>dolce</b>»",
    "<b>deittici</b>: «questo» <b>prossimale</b> (vicino), «quello» <b>distale</b> (lontano): colle e siepe «questo/questa»; quando il pensiero va oltre la siepe diventa «quella» (v. 5); le piante e la loro voce tornano «queste/questa» (vv. 9-10), il silenzio diventa «quello»; alla fine «questa» immensità e «questo» mare: il poeta ne fa parte",
    "<b>parole dell'infinito</b> in posizione di rilievo: «interminati», «sovrumani», «Infinito», «eterno», «Immensità», «mare»; aggettivi prima del nome in coppie di misura di <b>settenario</b> («interminati / Spazi», «sovrumani / Silenzi», «profondissima quiete», «Infinito silenzio») che scavalcano il verso",
    "sintassi fluida: molti <b>enjambements</b>; solo la prima e l'ultima frase coincidono col verso e fanno da <b>cornice</b>; <b>polisindeto</b> (ripetizione di «e»); metafora finale del <b>naufragio</b> nel <b>mare</b> (vv. 13-15)",
  ),
  memo("Collegamenti",
    "<b>Zibaldone</b>, teoria del piacere (170-171, luglio 1820): il «bello aereo» e le idee infinite abbondano negli antichi, in Omero, nei fanciulli, negli ignoranti; la ragione «ne fa strage»; l'anima a volte desidera una veduta ristretta perché lavori l'immaginazione: «L'anima s'immagina quello che non vede, che quell'albero, quella siepe, quella torre gli nasconde». La poesia (1819) <b>precede</b> la riflessione in prosa (1820)",
    "lessico: <i>infinito</i> dal latino <i>infinitus</i> (<i>in-</i> negativo + <i>finitus</i>, da <i>finio</i>, delimitare): senza principio né fine; aggettivo nel v. 10, sostantivo nel titolo",
    "immagine: <b>Gio Ferri</b>, <i>Le maree dell'infinito</i> (1998): i versi formano una <b>clessidra</b> (tempo) attraversata da onde blu e verdi (mare, spazio)",
  ),
  memo("Le tre «penne» dell'Infinito (p. 57)",
    "manoscritto alla <b>Biblioteca Nazionale di Napoli</b>, nel «<b>quaderno degli Idilli</b>» (fascicolo 18 × 11,7 cm, 20 pagine, sei poesie 1819-1821); sono copie in bella",
    "prima penna (1819): inchiostro marrone scuro, tratto sottile",
    "seconda penna: «Del celeste confine» → «De l'ultimo orizzonte»; «un infinito / Spazio» → «interminato / Spazio» (poi «interminati / Spazi» nel 1835); «Immensitade» → «Infinità» (poi «Immensità» nel 1831); «il mio pensier s'annega» → «s'annega il pensier mio»",
    "terza penna (inchiostro rossiccio): v. 9 «fra» → «tra»",
  ),
];
