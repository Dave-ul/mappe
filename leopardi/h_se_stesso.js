// Leopardi, parte H: A se stesso (libro pp. 97-101; OCR pagine 95-99). Testo di pubblico dominio.
const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const memo = (titolo, ...righe) => ({ t: "box", tipo: "memo", titolo, righe });
const p = (testo) => ({ t: "p", testo });

module.exports = [
  { t: "sez", testo: "9 · A se stesso (pp. 97-101)" },
  { t: "due",
    sx: [
      p("<b>Testo</b> (16 versi, strofa unica di canzone libera)"),
      p("Or poserai per sempre,<br>Stanco mio cor. Perì l'inganno estremo,<br>Ch'eterno io mi credei. Perì. Ben sento,<br>In noi di cari inganni,<br>Non che la speme, il desiderio è spento.<br>Posa per sempre. Assai<br>Palpitasti. Non val cosa nessuna<br>I moti tuoi, né di sospiri è degna<br>La terra. Amaro e noia<br>La vita, altro mai nulla; e fango è il mondo.<br>T'acqueta omai. Dispera<br>L'ultima volta. Al gener nostro il fato<br>Non donò che il morire. Omai disprezza<br>Te, la natura, il brutto<br>Poter che, ascoso, a comun danno impera,<br>E l'infinita vanità del tutto."),
    ],
    dx: [
      memo("Scheda",
        "<b>ciclo di Aspasia</b> (cinque poesie per <b>Fanny Targioni Tozzetti</b>); rottura probabilmente nel <b>gennaio 1833</b>; scritta tra l'estate <b>1833</b> e quella del <b>1835</b>; pubblicata nell'edizione napoletana del <b>1835</b>",
        "è la <b>ritrattazione</b> dell'illusione amorosa cantata nel <i>Pensiero dominante</i>",
        "metro: <b>16 versi</b>, endecasillabi e settenari, strofa unica di canzone libera, rime irregolari",
        "parole: <i>l'inganno estremo</i> l'ultima illusione, l'amore; <i>Non che la speme</i> non solo la speranza; <i>Assai</i> abbastanza; <i>moti</i> palpiti; <i>fango</i> materia spregevole; <i>T'acqueta</i> calmati; <i>Al gener nostro</i> al genere umano; <i>donò</i> la morte è un dono perché libera; <i>il brutto poter che, ascoso, a comun danno impera</i> il potere malvagio e nascosto che domina a danno di tutti; <i>vanità</i> inconsistenza",
      ),
    ] },
  facile("L'amore per Fanny è finito: era l'ultima illusione. Il poeta parla al suo <b>cuore</b> e gli ordina di fermarsi per sempre: niente al mondo vale i suoi palpiti, la vita è «amaro e noia», il mondo è «fango», al genere umano il destino ha dato solo la morte. Ora il cuore deve <b>disprezzare</b> se stesso, la natura e «l'infinita vanità del tutto»."),
  memo("Analisi",
    "per la prima volta una <b>donna reale</b> che lo cerca, pur senza una relazione; nel <i>Pensiero dominante</i> l'amore era gioia, anche se «Sogno e palese error»",
    "<b>poesia del disinganno</b>: tono lugubre; tre inviti alla pace («Or poserai per sempre», v. 1; «Posa per sempre», v. 6; «T'acqueta omai», v. 11), segno della difficoltà; atteggiamento <b>risoluto e dignitoso</b>, niente suppliche né pianti",
    "dal <b>particolare all'universale</b>: la fine dell'amore («inganno estremo», «cari inganni») rivela un sistema funesto; <b>climax</b>: la terra non merita «sospiri», la vita è «amaro e noia», il mondo «fango»; l'unica uscita è la morte, ma il poeta non cede e invita il cuore a <b>disprezzare</b> la natura",
    "<b>colloquio interiore</b>: prima volta che Leopardi parla a se stesso (prima: interlocutori reali o immaginari, o sostituti come Saffo e il pastore); modelli antichi: poemi omerici, i <b>Pensieri</b> di <b>Marco Aurelio</b> (disegno letterario del 1826: «A se stesso; ad imitazione di M. Aurelio»), il <b>carme VIII di Catullo</b> (<i>Miser Catulle, desinas ineptire</i>); la parte razionale dell'io ricorda i limiti del mondo alla parte sensibile che palpita",
    "<b>stile</b>: brevità (16 versi), sintassi <b>singhiozzante</b>, frasi brevissime come comandamenti; punteggiatura che spezza i versi (v. 3 interrotto due volte dal punto); forti <b>enjambements</b> (vv. 6-10)",
    "modi verbali: <b>indicativo</b> dell'asserzione e <b>imperativo</b> del comando; <b>lessico assoluto</b>: «per sempre», «estremo», «eterno», «nessuna», «nulla», «omai», «L'ultima volta», «infinita», «tutto»",
    "<b>ripetizioni</b>: «poserai... Posa», «per sempre... per sempre», «Perì... Perì», «inganno... inganni», «nessuna... nulla», «omai... Omai»; <b>paronomasia</b> «estremo-eterno» (vv. 2-3); <b>rime semantiche</b> «sento/spento» e «brutto/tutto»",
    "<b>chiasmo</b>: «inganno estremo» / «cari inganni»; <b>metafora</b> del v. 10: il mondo è «fango»; molte <b>negazioni</b>; <b>antitesi</b> «Posa» / «Palpitasti» (riposo futuro contro affanno passato)",
    "<b>simmetria metrica nascosta</b>: tre blocchi di cinque versi <b>7-11-11-7-11</b>, ognuno aperto da un comando; chiude un endecasillabo isolato, «E l'infinita vanità del tutto», come una sentenza dell'<b>Ecclesiaste</b> (1, 2: «Vanità delle vanità, e tutto è vanità»)",
    "<b>vanità</b> (lat. <i>vanitas</i>, da <i>vanus</i>, vuoto): qui inconsistenza, inutilità",
    "<b>Walter Binni</b>, <i>La protesta di Leopardi</i> (1973): non un Leopardi solo idillico e lamentoso, ma <b>eroico e ribelle</b> dall'esperienza fiorentina; <i>A se stesso</i> non è stanca delusione ma riaffermazione del valore di sé e delle proprie idee; ritmo «martellante e incalzante», come gli ultimi quartetti di <b>Beethoven</b>, fino al «cupo suono di organo» del finale",
  ),
];
