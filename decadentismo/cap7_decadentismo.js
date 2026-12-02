// Capitolo 7 del libro "Una grande esperienza di sé" vol. 5 (Sanoma), pp. 291-315: il Decadentismo.
// Parole proprie, informazioni del libro. Appunti Saber: 26-10-27 (2), 26-11-13 (Decadentismo, Estetismo, Superomismo).

const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });

module.exports = [
  { t: "sez", testo: "Parte 2 · Il Decadentismo (cap. 7)" },

  { t: "box", tipo: "facile", titolo: "In classe (13/11): lo schema del prof", righe: [
    "il Decadentismo sta fra il <b>Romanticismo</b> e il <b>Naturalismo</b>, e si confronta con tutti e due",
    "il nome viene da <b>P. Verlaine</b>, <b>«Languore»</b>; il nucleo: <b>critica alla società borghese</b>",
    "tre rami: <b>Simbolismo</b> → il <b>fanciullino</b> (Pascoli) · <b>Estetismo</b> → il <b>superomismo</b> (D'Annunzio) · <b>Maledettismo</b>",
    "<b>Estetismo</b>: il <b>dandy</b> (Oscar Wilde) → l'<b>esteta</b> → la <b>bellezza</b> → <b>sensuale</b> e <b>contro la morale (borghese)</b>",
    "<b>Nietzsche</b> + <b>Estetismo</b> → <b>Superomismo</b> → <b>poeta-vate</b>",
  ] },

  { t: "sez", testo: "2.1 · Un nuovo clima culturale" },
  facile("Fino a quel momento il Positivismo diceva: la scienza spiegherà tutto e il progresso migliorerà sempre la vita. Il Decadentismo risponde: no, la ragione non basta a spiegare chi siamo e perché viviamo, e la società borghese del denaro e dell'utile ci sta stretta."),
  { t: "due", sx: [
    { t: "p", testo: "Negli <b>ultimi vent'anni dell'Ottocento</b>, accanto e contro il pensiero <b>positivista</b>, si diffonde in Europa un nuovo atteggiamento: il <b>Decadentismo</b>." },
    { t: "box", tipo: "memo", titolo: "I tre segni del nuovo clima", righe: [
      "1. <b>sfiducia nella ragione scientifica</b>: la logica di causa ed effetto non risponde alle domande sul senso della vita e del mondo",
      "2. <b>critica al progresso</b> inteso come miglioramento continuo e illimitato",
      "3. <b>disagio verso la società borghese</b> e rifiuto dei suoi valori: concretezza, produttività, fiducia in un ordine razionale e stabile",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "I filosofi di riferimento", righe: [
      "<b>Søren Kierkegaard</b> (1813-1855): l'<b>angoscia esistenziale</b>, nata dal fatto che né la metafisica né la scienza spiegano i misteri della vita",
      "<b>Arthur Schopenhauer</b> (1788-1860): <b>pessimismo</b> e valore dell'<b>arte</b>",
      "soprattutto <b>Friedrich Nietzsche</b> (1844-1900): scrittura aforistica e provocatoria che rovescia le certezze tradizionali; visione <b>individualista, vitalistica e nichilista</b>",
    ] },
  ] },
  { t: "p", testo: "<b>Rapporto con il Romanticismo.</b> I decadenti dicono di essere lontani dal Romanticismo (e soprattutto da chi lo imita in ritardo), ma ci sono continuità. Il critico <b>Umberto Bosco</b> (1900-1987, <i>Realismo romantico</i>, 1959) parla di una <b>«prosecuzione del Romanticismo»</b>: restano l'insofferenza, la ribellione, il vittimismo. Il Decadentismo porta all'eccesso tratti del Romanticismo tedesco: <b>irrazionalismo</b>, <b>valore conoscitivo dell'arte</b>, <b>sensibilità superiore</b> del poeta." },

  { t: "sez", testo: "2.2 · Che cosa si intende per Decadentismo: il problema della periodizzazione" },
  { t: "due", sx: [
    { t: "tab", larghezze: ["25%", "75%"], intest: ["paese", "\"Decadentismo\" vuol dire"], righe: [
      ["Francia", "coincide con il <b>Simbolismo</b>"],
      ["Inghilterra", "il periodo dell'<b>Estetismo</b>, dai pittori <b>preraffaelliti</b> a <b>Oscar Wilde</b>"],
      ["Germania", "il termine quasi non si usa"],
    ] },
    { t: "box", titolo: "Preraffaelliti", righe: ["movimento pittorico fondato in Inghilterra nel <b>1848</b> da William Holman Hunt, John Everett Millais e Dante Gabriel Rossetti; contro lo stile delle Accademie, guarda ai pittori italiani medievali <b>prima di Raffaello</b>"] },
  ], dx: [
    { t: "p", testo: "<b>In Italia due posizioni:</b>" },
    { t: "p", testo: "• <b>interpretazione unitaria</b>: il Decadentismo è una <b>macro-categoria</b> dagli anni Ottanta dell'Ottocento al pieno Novecento (fino alla Seconda guerra mondiale o addirittura agli anni 1960-70), con dentro Simbolismo, Estetismo, Crepuscolarismo, avanguardie, e anche Svevo, Pirandello, Ungaretti, Montale, Saba. È la visione tradizionale, riproposta da <b>Giuliano Ladolfi</b> (2001): un'unica epoca in cui pensiero e arte non sanno rispondere alle domande sul senso." },
    { t: "p", testo: "• <b>interpretazione restrittiva</b>: Decadentismo solo per gli <b>ultimi decenni dell'Ottocento</b>. <b>Mario Praz</b> (1896-1982) lo fa coincidere con l'<b>Estetismo dannunziano</b> e chiama il primo Novecento <b>\"età dell'ansia\"</b> (da una poesia di W. H. Auden); altri dicono \"età della crisi\" o \"delle avanguardie\". Oggi Luperini, Donnarumma, Tortora propongono <b>\"Modernismo\"</b> per il primo Novecento." },
  ] },
  { t: "box", tipo: "memo", titolo: "La scelta del libro: due fasi", righe: [
    "fase <b>decadente</b> = fine Ottocento (anni Ottanta-1900): <b>Pascoli e D'Annunzio</b>",
    "fase <b>modernista</b> = Novecento: Svevo, Pirandello, Ungaretti, Montale, Saba; più aperta ai grandi innovatori europei",
    "spartiacque: <b>1904</b>, <i>Il fu Mattia Pascal</i> di <b>Pirandello</b>, che rompe con il romanzo ottocentesco",
    "le categorie aiutano a studiare ma non sono muri: come in un fiume (immagine di Ladolfi), la corrente non scorre uniforme",
  ] },

  { t: "sez", testo: "2.3 · La nascita della parola \"Decadentismo\"" },
  { t: "due", sx: [
    { t: "p", testo: "Nel <b>1883</b>, sulla rivista parigina <b>\"Le Chat noir\"</b>, <b>Verlaine</b> pubblica il sonetto <b>Languore</b>: «<b>Sono l'Impero alla fine della decadenza</b>». Esprime la sensazione di vivere in un'<b>epoca al tramonto</b>, lontana sia dagli ideali romantici sia dalla ragione scientifica." },
    { t: "p", testo: "Il poeta guarda passare «i grandi Barbari bianchi» componendo «acrostici indolenti» (poesie in cui le iniziali dei versi formano una parola): un gioco raffinato ma <b>inutile</b>, che non cambia la realtà." },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Due usi della parola \"decadente\"", righe: [
      "prima <b>dispregiativo</b>, usato dai <b>positivisti</b>: una resistenza tardoromantica e sterile al progresso, un peggioramento morale e artistico",
      "poi <b>rivendicato con orgoglio</b> dagli scrittori riuniti attorno alla rivista <b>\"Le Décadent\"</b>, fondata a Parigi da <b>Anatole Baju</b> nel <b>1886</b>",
    ] },
  ] },

  { t: "sez", testo: "2.4 · Francia: il Simbolismo e Controcorrente di Huysmans" },
  { t: "p", testo: "In Francia il Decadentismo è la poesia dei <b>simbolisti</b> (Verlaine, Rimbaud, Mallarmé), che spingono all'estremo la poetica di Baudelaire. Per la prosa il testo simbolo è <b><i>À rebours</i> (Controcorrente, 1884)</b> di <b>Joris-Karl Huysmans</b> (1848-1907)." },
  { t: "box", titolo: "t1 · Huysmans, La sensibilità esasperata di un esteta (da Controcorrente)", righe: [
    "il protagonista è l'aristocratico <b>Des Esseintes</b>, che lascia Parigi e si chiude in una villa per inseguire un ideale assoluto di <b>bellezza e arte</b>, lontano dalla volgarità della massa",
    "si costruisce un <b>mondo artificiale</b>: biblioteca selezionatissima, galleria d'arte, serra di fiori strani, sala da pranzo come la cabina di una nave; profumi, animali, quadri scelti con cura",
    "principio: <b>l'artificio è superiore alla natura</b>, «segno distintivo del genio»; la natura «ha fatto il suo tempo», è monotona come una bottega che vende un solo articolo, e l'uomo può imitarne ogni trovata",
    "il libro è un <b>\"catalogo\" del gusto decadente</b>: Des Esseintes ammira sconfinatamente <b>Baudelaire</b>, che ha saputo esprimere l'inesprimibile e gli stati d'animo morbosi delle anime stanche",
    "finale: nemmeno questa vita raffinata lo guarisce; i medici lo mandano a Parigi; si sente un <b>«forzato della vita»</b> che parte solo, nella notte, senza i «fari dell'antica speranza»: la mediocrità umana sale come un maremoto",
  ] },

  { t: "sez", testo: "2.5 · Inghilterra: Oscar Wilde e Il ritratto di Dorian Gray" },
  facile("Wilde separa la bellezza dalla morale e ci costruisce sopra una favola nera: il quadro invecchia e si imbruttisce al posto del ragazzo, che può fare qualunque male restando bello. Ma alla fine il conto arriva."),
  { t: "due", sx: [
    { t: "p", testo: "<b><i>The Picture of Dorian Gray</i> (1891)</b> realizza, con un meccanismo fantastico, la <b>separazione tra sfera estetica e sfera morale</b>, fino a conseguenze di morte." },
    { t: "box", tipo: "memo", titolo: "La trama", righe: [
      "<b>Dorian Gray</b>, giovane bellissimo e ingenuo; il pittore <b>Basil Hallward</b> lo ritrae all'apice della bellezza",
      "l'aristocratico <b>Lord Henry Wotton</b>, esteta amante del lusso e del piacere, gli parla della bellezza che sfiorisce",
      "Dorian desidera che sia il <b>quadro a invecchiare</b> al posto suo, in cambio della sua <b>anima</b>: il desiderio si avvera",
      "guidato da Lord Henry vive ogni vizio e delitto: il suo volto resta puro, il <b>ritratto</b> (specchio dell'anima) si corrompe; lo nasconde in soffitta",
      "uccide <b>Basil</b> per non sentirne i rimproveri; poi colpisce il quadro con un coltello e <b>uccide se stesso</b>: i servi trovano il ritratto di nuovo splendido e a terra un vecchio ripugnante, riconoscibile solo dagli anelli",
    ] },
  ], dx: [
    { t: "box", titolo: "t2 · L'ossessione per la bellezza e per la giovinezza", righe: [
      "Lord Henry propone un <b>«nuovo Edonismo»</b> (vita fondata sulla ricerca del piacere): la Bellezza vale più del Pensiero; «il vero mistero del mondo è il visibile, non l'invisibile»",
      "la giovinezza dura pochi anni: godila, cerca sensazioni nuove, non sprecarla per i mediocri; «Il mondo le appartiene per una stagione»",
      "Dorian, sconvolto, è <b>geloso del ritratto</b> che conserverà ciò che lui perderà; Basil gli ricorda che una persona vale più di un oggetto",
    ] },
    { t: "p", testo: "<b>Non è un romanzo naturalista</b>: non vuole rappresentare la realtà in modo oggettivo, ma recupera elementi <b>gotico-romantici</b> (il \"patto diabolico\" sul modello del <i>Faust</i> di Goethe, colpi di scena, delitti, misteri). Influenza di <b>Stevenson</b>, <i>Lo strano caso del dottor Jekyll e del signor Hyde</i> (1886). La sensibilità però è decadente: esteti, aforismi, ambienti raffinati, gusto morboso della fine. Messaggio finale: <b>l'arte è l'unica perfezione eterna e non può diventare vita</b>." },
  ] },
  { t: "box", titolo: "t3 · Una lezione di edonismo (cap. II)", righe: [
    "Dorian posa nello studio di Basil e incontra Lord Henry: «Non esistono buone influenze»; influenzare qualcuno vuol dire dargli la propria anima, farlo diventare «l'eco della musica di un altro»",
    "<b>«Lo scopo della vita è lo sviluppo del proprio io»</b>: ci governano il «terrore della società» (base della morale) e il «terrore di Dio» (segreto della religione)",
    "se uno vivesse fino in fondo ogni sentimento e sogno, il mondo tornerebbe all'<b>ideale ellenico</b> (greco); reprimere gli impulsi avvelena: <b>«L'unico modo per liberarsi di una tentazione è di cederle»</b>",
    "Dorian, turbato: «lasci che provi a non pensare»; le parole lo colpiscono come la musica, «Solo parole! Ma c'era qualcosa di più reale delle parole?»",
    "<b>analisi</b>: Lord Henry è un <b>\"cattivo maestro\"</b>: seducente nei modi e nella voce, predica scelleratezze senza commetterle (Basil: «Il tuo cinismo è solo una posa»); finge di non voler influenzare e poi impone frasi dogmatiche; argomenti capziosi: ignora gli altri, mette tutti i desideri sullo stesso piano, non dimostra niente (l'appagamento può diventare <b>dipendenza</b>)",
    "Dorian è puro ma ha istinti nascosti; rinuncia a ragionare e si affida a emozioni e sensi: primo passo verso la distruzione del senso morale",
    "<b>stile</b>: frasi brevi, aforistiche, provocatorie per Lord Henry; lessico delle sensazioni ed esclamazioni per Dorian",
  ] },
  { t: "tab", larghezze: ["18%", "82%"], intest: ["Wilde", "vita"], righe: [
    ["1854", "nasce a <b>Dublino</b>, famiglia benestante; studi classici al Trinity College e a <b>Oxford</b>, maestri <b>John Ruskin</b> (1819-1900) e <b>Walter Pater</b> (1839-1894; <i>Il Rinascimento</i>, 1873: l'arte letta in chiave simbolica, la Gioconda come immagine dell'anima)"],
    ["1878-1884", "laurea, Londra, <i>Poesie</i> (1881); conferenze negli <b>Stati Uniti</b> su preraffaelliti ed Estetismo; Parigi, dove detta legge nell'alta società con gusto eccentrico e paradossi. È il <b>dandy</b> per eccellenza"],
    ["1884-1895", "sposa Constance Mary Lloyd (due figli, matrimonio breve); fiabe (<i>Il principe felice</i> 1888, <i>La casa dei melograni</i> 1891), <i>Dorian Gray</i>, saggi (<i>La decadenza della menzogna</i> 1889, <i>Il critico come artista</i> 1891), commedie di successo (<i>Il ventaglio di Lady Windermere</i> 1892, <i>Una donna senza importanza</i> 1893, <i>Un marito ideale</i> e <i>L'importanza di chiamarsi Ernesto</i> 1895); <i>Salomè</i> (1891, in francese per Sarah Bernhardt) scandalosa e censurata a Londra"],
    ["1895", "apice e inizio della rovina: per la relazione con <b>Lord Alfred Douglas</b> è processato per immoralità (l'omosessualità sarà reato in Inghilterra fino al 1967): <b>due anni di lavori forzati</b> nel carcere di <b>Reading</b> (<i>De profundis</i>, postumo 1905; <i>Ballata del carcere di Reading</i>, 1898)"],
    ["1900", "ultimi anni in Francia sotto falso nome; muore in un albergo di <b>Parigi</b> di meningite, a 46 anni. La società vittoriana prima lo acclama, poi lo emargina"],
  ] },

  { t: "sez", testo: "2.6 · Italia: Grazia Deledda (e il Decadentismo italiano)" },
  { t: "p", testo: "In Italia il Decadentismo si manifesta pienamente con <b>D'Annunzio</b> (dal <i>Piacere</i>, 1889, ad <i>Alcyone</i>, 1904) e con <b>Pascoli</b> (dalla prima edizione di <i>Myricae</i>, 1891). Il libro presenta anche <b>Grazia Deledda</b>; nella sintesi compare <b>Antonio Fogazzaro</b> (nei contenuti digitali: <i>Malombra</i>)." },
  { t: "due", sx: [
    { t: "p", testo: "<b>Dove collocarla.</b> I romanzi principali sono del primo Novecento, ma Deledda non partecipa al rinnovamento modernista: struttura <b>tradizionale, ottocentesca</b>, lingua lineare. Alcuni la vedono come tarda <b>verista</b> (Sardegna aspra e fuori dal tempo, senso di sconfitta), ma non usa l'impersonalità né una lingua di proverbi dialettali (i termini sardi sono in corsivo, spiegati in nota). Oggi prevale l'idea che sia vicina al <b>Decadentismo</b>: solitudine interiore, incapacità di scegliere, gusto per riti antichi e brutali, eros e sacro, colpa ed espiazione; stile fra tardo-romantico e dannunziano. Elementi <b>simbolici</b>: fuoco, uccelli, luna, presagi di morte." },
    { t: "p", testo: "<b>Elias Portolu</b> (1903): Elias, durante una festa in maschera di carnevale, vuole ballare con <b>Maddalena</b>, moglie del fratello, contro il divieto della madre (zia Annedda): sente «l'audacia del male»." },
  ], dx: [
    { t: "tab", larghezze: ["18%", "82%"], intest: ["Deledda", "vita"], righe: [
      ["1871", "nasce a <b>Nuoro</b>, famiglia benestante e numerosa; solo le elementari; impara l'italiano (a casa si parla sardo) e il francese con un sacerdote. Legge Verga, Fogazzaro, D'Annunzio, Dumas, Balzac, Byron, Hugo, Tolstoj, Dostoevskij"],
      ["1888-1896", "contro le maldicenze dei compaesani pubblica <i>Sangue sardo</i> (1888) su una rivista di moda; <i>Fior di Sardegna</i> (1891, vuole mostrare la Sardegna non solo come «focolare di odio e di sangue»), <i>Anime oneste</i> (1895), <i>La via del male</i> (1896, lodata da <b>Capuana</b>)"],
      ["1899-1900", "a Cagliari conosce <b>Palmiro Madesani</b>, lo sposa e si trasferisce a <b>Roma</b>: salotti (contessa Ersilia Caetani Lovatelli), teatro. Ostili Ugo Ojetti e <b>Pirandello</b> (in <i>Suo marito</i>, 1911, insinua che scriva il marito). Due figli, Sardus e Franz"],
      ["opere", "<b>56 romanzi</b>: <i>Elias Portolu</i>, <i>Cenere</i> (1904, film con Eleonora Duse), <i>Canne al vento</i> (1913), <i>Marianna Sirca</i> (1915), <i>La madre</i> (1920); prima a puntate su riviste, poi da Treves"],
      ["1926", "<b>premio Nobel</b> per la Letteratura: seconda italiana dopo Carducci, unica donna italiana. Muore nel <b>1936</b>; nel 1937 esce l'autobiografia <i>Cosima</i>, in terza persona"],
    ] },
  ] },
  { t: "box", tipo: "memo", titolo: "I romanzi di Deledda: temi", righe: [
    "sempre la <b>Sardegna</b>: paesaggi aspri, gente fiera, nobili in declino e commercianti in ascesa, feste religiose, <b>credenze popolari</b> (le <i>panas</i>, morte di parto; gli spiriti dei bambini non battezzati; il folletto; le <i>janas</i>, piccole fate)",
    "<b>crisi della famiglia</b>: lacerazioni fra genitori, figli, fratelli; l'<b>eros</b> spinge a violare regole e genera <b>sensi di colpa</b>",
    "il narratore partecipa ma non impone una visione ideologica o religiosa; i romanzi sono «vicoli ciechi» (Calcaterra) verso un desiderio di libertà frustrato",
    "i personaggi vogliono libertà e felicità ma provano uno <b>«spavento della vita»</b> (da <i>Cosima</i>) che li fa rinunciare; a volte trovano riscatto nel sacrificio",
    "toni alterni: registrazione asciutta (verista), abbandono sentimentale e colpi di scena (romanzo d'appendice, D'Annunzio), soprattutto <b>simboli</b> di disfacimento",
  ] },
  { t: "box", titolo: "t4 · La partenza di Efix (Canne al vento, cap. XII)", righe: [
    "<b>trama</b>: il servo <b>Efix</b> lavora per le tre sorelle <b>Pintor</b>, nobili impoverite vicino a Nuoro. Anni prima ha aiutato la quarta sorella, <b>Lia</b>, a fuggire e, lottando con il padre violento, ne ha causato la morte: colpa segreta. Arriva il nipote <b>Giacinto</b> (figlio di Lia), bello e debole, che si indebita con l'usuraia; una sua firma falsa fa morire di vergogna la sorella maggiore (<b>Ruth</b>) e lui se ne va senza sposare <b>Grixenda</b>. Efix se ne va mendicando per espiare, convince Giacinto a sposare Grixenda e <b>Noemi</b> a sposare il cugino <b>don Predu</b>; muore il giorno delle nozze, in pace",
    "<b>il brano</b>: Efix annuncia a Noemi (35 anni) la proposta di don Predu; lei rifiuta («Sono vecchia»), ride della passione di Predu; quando Efix mente dicendo che Giacinto vuole tornare, lei si turba ma rifiuta ancora. Efix si convince di essere «il verme dentro il frutto», il castigo di Dio sulla casa, e parte",
    "<b>due segreti</b>: la colpa di Efix e l'attrazione nascosta di Noemi per il nipote Giacinto; Efix fraintende ogni gesto (pensa a gioia, superbia, rabbia); focalizzazione su di lui con <b>discorso indiretto libero</b> e soliloquio",
    "<b>simboli</b>: la <b>viola del pensiero</b> (promessa di felicità rifiutata e trafitta con l'ago), le rondini come «piccole croci nere», l'ombra sulla Maddalena penitente, la voce dalla strada, il <b>piolo</b> che cade (Efix non può più restare)",
    "<b>lingua</b>: né verista (niente dialetto) né dannunziana (niente parole preziose): lessico medio, semplice",
  ] },

  { t: "sez", testo: "2.7 · Le parole chiave del Decadentismo" },
  facile("Sono le \"etichette\" da saper spiegare: ognuna è un modo diverso di dire no alla ragione, al progresso e al mondo borghese."),
  { t: "tab", larghezze: ["20%", "80%"], intest: ["parola", "che cosa significa"], righe: [
    ["<b>Estetismo</b>", "l'arte, emarginata dal mondo produttivo borghese, diventa <b>valore supremo</b>; bellezza rara e anticonvenzionale, per intenditori; arte <b>gratuita</b> (senza utilità né scopi morali) e quindi libera; si giudica con bello/brutto, non bene/male. Esteti: <b>Des Esseintes</b>, <b>Andrea Sperelli</b> (<i>Il piacere</i>), <b>Lord Henry</b> e <b>Dorian Gray</b>. Prefazione di Wilde: «Non esistono libri morali o immorali. I libri sono scritti bene o scritti male», «Il vizio e la virtù sono per l'artista materiale di un'arte», «Tutta l'arte è perfettamente inutile»"],
    ["<b>Simbolismo</b>", "l'arte è <b>conoscenza superiore</b>, elitaria, affidata all'<b>intuizione</b>: si avvicina al mistero nascosto sotto le apparenze. Strumenti: <b>fonosimbolismo</b> (musica), <b>simboli</b>, <b>analogie</b>, lo spazio bianco della pagina, <b>sinestesie</b>, le «illuminazioni» (Rimbaud); libertà sintattica e <b>polisemia</b> (parole con più significati, fino all'oscurità). La parola evoca, non comunica. Vale per i francesi e, con differenze, per <b>Pascoli</b>"],
    ["<b>Poeta-vate</b>", "la poesia è sacra: il poeta è sacerdote, veggente, indovino (latino <i>vates</i>); ridà purezza alle parole. Baudelaire aveva detto che il poeta ha «perso l'aureola»; i simbolisti in un certo senso <b>se la riprendono</b>, si danno un'investitura sacra ed esaltano il loro io"],
    ["<b>Maledettismo</b>", "la diversità dalla massa esasperata anche nella vita: poeti sradicati, fuori dalle convenzioni, fino a miseria, malattia, follia, morte precoce. Esiste anche un maledettismo <b>aristocratico</b>: scandalo, lusso, il «vivere inimitabile» (D'Annunzio)"],
    ["<b>Fanciullino</b>", "la maschera opposta all'esteta: il poeta fanciullo, ingenuo, libero da ragione e scienza (<b>Pascoli</b>); dietro la vita di campagna rassicurante, allusioni a morte, solitudine, domande senza risposta"],
    ["<b>Superomismo e vitalismo</b>", "l'artista \"tribuno\", guida delle masse grazie alla sua energia; cerca il <b>«bel gesto»</b> e il rischio per vederlo immortalato nell'arte; spesso iniziative <b>velleitarie</b>. Si sente un tutt'uno con la natura, quasi divina: il <b>panismo</b> (dal dio Pan) di D'Annunzio"],
    ["<b>Gusto per l'esotico</b>", "fuga in luoghi raffinati (laboratorio d'artista, villa con giardino, palazzo, biblioteca, il <i>buen retiro</i> per gli amori) o in viaggi verso posti remoti, tropicali, desertici; il viaggio è reale e simbolico (<i>Il battello ebbro</i>)"],
    ["<b>Languore e decadenza</b>", "senso di un'epoca in <b>declino</b>, incapacità di dare senso alla vita e di agire; tutto è già stato tentato: «Tutto è bevuto, tutto è mangiato! Niente più da dire!» (Verlaine), «La carne è triste, ahimè! e ho letto tutti i libri» (Mallarmé), «Noi siamo i figli dei padri ammalati» (Emilio Praga)"],
    ["<b>Malattia, oppio e morte</b>", "la malattia non è studiata scientificamente (ereditarietà, come nel Naturalismo) ma esibita con <b>compiacimento</b>: affina la sensibilità. Assenzio, oppio, hashish per liberare i sensi. La <b>morte</b>: in Pascoli legame ossessivo con i morti; in D'Annunzio paura da esorcizzare con la vitalità o attrazione autodistruttiva (<i>Trionfo della morte</i>, 1894); nei romanzi arriva con un gesto supremo ed eroico"],
    ["<b>Sensualità esasperata</b>", "sensazioni «non mai provate» (Andrea Sperelli); fantasie perverse, piaceri del corpo e dello spirito; la <b>femme fatale</b> che unisce lussuria e morte: <b>Salomè</b>, che danza per Erode e chiede la testa di Giovanni Battista (quadro di Gustave Moreau <i>L'apparizione</i>, 1875, descritto in <i>Controcorrente</i>; dramma di Wilde 1891; presente nel <i>Piacere</i>)"],
  ] },
  { t: "box", tipo: "occhio", titolo: "Occhio: due date nel libro", righe: [
    "il libro dice che il nome \"poeti maledetti\" viene da una raccolta curata da Verlaine per la rivista \"Lutèce\" nel <b>1883</b>; nel capitolo 6 parla del volume <i>I poeti maledetti</i> del <b>1884</b>: la serie uscì su rivista nel 1883 e in volume nel 1884",
  ] },

  { t: "box", tipo: "memo", titolo: "Sintesi del capitolo 7", righe: [
    "<b>caratteri</b>: sfiducia nella ragione, critica al progresso, rifiuto dei valori borghesi",
    "<b>concetti chiave</b>: estetismo, simbolismo, maledettismo, superomismo, vitalismo, poeta-vate, consapevolezza della fine, malattia e morte, sensualità esasperata",
    "<b>Francia</b>: Verlaine, Rimbaud, Mallarmé (Simbolismo, arte come conoscenza superiore); Huysmans, <i>Controcorrente</i> (catalogo del gusto decadente)",
    "<b>Inghilterra</b>: Oscar Wilde: estetismo (arte e bellezza valori supremi) ed edonismo (piacere sopra la morale)",
    "<b>Italia</b>: Grazia Deledda (Nobel 1926; solitudine, libertà negata, crisi della famiglia, eros, colpa, credenze popolari, Sardegna, forma tradizionale con simboli), Antonio Fogazzaro, <b>Pascoli</b>, <b>D'Annunzio</b>",
  ] },
  { t: "p", testo: "<i>Fonti: libro pp. 291-315; appunti 27/10 e 13/11.</i>" },
];
