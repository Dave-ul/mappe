// Capitolo 9 del libro "Una grande esperienza di sé" vol. 5 (Sanoma), pp. 406-475: Gabriele d'Annunzio.
// Parole proprie per le spiegazioni; il testo della Pioggia nel pineto (pubblico dominio) dal libro, con le note.
// Appunti Saber: 26-11-13 (Estetismo, Superomismo, Nietzsche, poeta-vate); mappa Coggle "Gabriele D'annunzio".

const facile = (...righe) => ({ t: "box", tipo: "facile", titolo: "Detto semplice", righe });
const n = (k) => `<small style="color:#777">${k}</small>&nbsp;`;
const poesia = (strofe) => ({
  t: "tab", larghezze: ["36%", "30%", "34%"], intest: ["testo", "costruzione diretta", "parafrasi"],
  righe: strofe.map(([da, versi, costr, para]) => [versi.map((v, i) => n(da + i) + v).join("<br>"), costr, para]),
});

module.exports = [
  { t: "sez", testo: "Parte 4 · Gabriele d'Annunzio (cap. 9)" },
  { t: "box", tipo: "facile", titolo: "In classe (13/11): lo schema del prof", righe: [
    "<b>Estetismo</b>: il <b>dandy</b> (Oscar Wilde) → l'<b>esteta</b> → la <b>bellezza</b> → <b>sensuale</b>, <b>contro la morale borghese</b>",
    "<b>Nietzsche</b> + <b>Estetismo</b> → <b>Superomismo</b> → <b>poeta-vate</b>",
  ] },
  facile("D'Annunzio è il primo \"influencer\" della letteratura italiana: costruisce la sua immagine con foto, scandali e slogan, e trasforma la propria vita in un'opera d'arte. Dietro il personaggio però c'è uno scrittore che ha rinnovato la lingua poetica più di quasi tutti."),

  { t: "sez", testo: "4.1 · Il ritratto e la vita" },
  { t: "p", testo: "<b>Il ritratto.</b> Capisce subito il potere della <b>fotografia</b>: si fa ritrarre dai fotografi più noti fra amanti, cani, cavalli, arredi preziosi, come \"maestro d'eleganza\", poeta-vate, eroe di guerra, seduttore, <b>dandy</b>; costruisce così il suo <b>mito personale</b>. Nel <b>1906</b> <b>Mario Nunes Vais</b> lo fotografa alla Capponcina mentre legge, con gemelli preziosi e fiore all'occhiello; lui lo ringrazia chiamandolo «artefice della luce e dell'ombra»." },
  { t: "p", testo: "<b>Vita e letteratura intrecciate.</b> È uno degli autori più discussi perché opera e vita (la «<b>vita inimitabile</b>») non si separano. Sa assorbire le tendenze europee e portarle in un'Italia provinciale: è un <b>mediatore</b> che dà alla borghesia il suo \"<b>vate</b>\" (profeta, poeta sacro). Piace alla «moltitudine» ma è osteggiato dai letterati: <b>Carducci</b> è freddo, <b>Pascoli</b> gli riconosce al massimo un ruolo mondano e sportivo; lo apprezzano <b>Marinetti</b> («il prodigio della parola che solleva le masse») e soprattutto gli stranieri: <b>Joyce</b>, <b>Musil</b>, <b>Gide</b> («L'Italia oggi è ascoltata»)." },
  { t: "tab", larghezze: ["16%", "84%"], intest: ["quando", "cosa succede"], righe: [
    ["1863", "nasce a <b>Pescara</b>, terzo di cinque figli. Il padre <b>Francesco Paolo Rapagnetta</b>, adottato dallo zio Antonio d'Annunzio (da cui il cognome), è sanguigno, donnaiolo, sperpera il patrimonio; la madre <b>Luisa de Benedictis</b> (ricca famiglia di Ortona) è dolce, lui le è molto legato"],
    ["1874-1881", "<b>collegio Cicognini di Prato</b>: primo in tutto (anche ginnastica e scherma), \"licenza d'onore\", comandante di compagnia; elegante. Nei racconti si costruisce l'immagine di <i>enfant prodige</i>, già futuro superuomo. «Non sono un letterato dello stampo antico in papalina e pantofole» (1915)"],
    ["1879", "a 16 anni, dopo aver letto le <b>Odi barbare</b> di Carducci, pubblica a spese del padre <b>Primo vere</b> (versi carducciani, sequestrati in collegio perché troppo sensuali). Vuole <b>prendere il posto del maestro</b> come vate nazionale; Carducci non apprezza l'ode <i>Saluto al Maestro</i> (in <i>Maia</i>); D'Annunzio non va al suo funerale: «La mia vera virtù non gli apparve mai»"],
    ["pubblicità", "per la seconda edizione di <i>Primo vere</i> fa circolare la <b>falsa notizia della propria morte</b>, con necrologi scritti da lui: notorietà immediata. Marinetti lo accusa di adorare <i>Notre-Dame la Réclame</i> (\"Nostra Signora la Pubblicità\")"],
    ["1881-1882", "a <b>Roma</b>: iscritto a Lettere alla Sapienza ma non si laurea; giornali (\"Fanfulla della domenica\", \"<b>Cronaca Bizantina</b>\"); la borghesia romana lo adotta. 1882: <b>Canto novo</b> (poesie) e <b>Terra vergine</b> (racconti): diventa un divo dei salotti"],
    ["1883-1884", "sposa la duchessa <b>Maria Hardouin di Gallese</b> dopo una \"fuga\" romanzesca, poi la lascerà; <i>Intermezzo di rime</i> (1883, accusato di pornografia); figlio <b>Mario</b>; debiti: un anno in Abruzzo, <i>Il libro delle vergini</i> (1884, novelle veriste nell'ambiente ma sensuali e di stile alto)"],
    ["1884-1888", "redattore della <b>\"Tribuna\"</b> (una «miserabile fatica quotidiana» che però lo forma: recensioni e cronache mondane); amore con <b>Barbara Leoni</b> (oltre 5 anni); nel 1888 lascia il giornale e si chiude nel convento dell'amico pittore <b>Francesco Paolo Michetti</b> per scrivere un romanzo"],
    ["1889", "<b>Il piacere</b>: il romanzo, «la forma d'arte destinata a sopravvincere ogni altra», libero dal Naturalismo. Servizio militare a Roma (1889-1890); poi lascia moglie e figli e vive in un appartamento kitsch come Sperelli"],
    ["1891-1893", "fase della <b>\"bontà\"</b>: <i>Giovanni Episcopo</i> (1891, un umile impiegato omicida, alla Dostoevskij), <i>L'innocente</i> (Treves lo rifiuta, esce a Napoli nel 1892, best seller in Francia), <i>Elegie romane</i> (1892, su Barbara Leoni, modello Goethe); a Napoli amore con la principessa sposata <b>Maria Gravina Cruyllas</b>: scandalo, si salvano dal carcere con un'amnistia; <b>Poema paradisiaco</b> (1893): innocenza dell'infanzia, cose semplici, adesione al <b>Simbolismo</b>"],
    ["1892-1895", "scopre <b>Nietzsche</b> (versione francese di <i>Così parlò Zarathustra</i>): articolo <i>La bestia elettiva</i> (\"Il Mattino\", 1892). <b>Trionfo della morte</b> (1894, Giorgio Aurispa, che finisce suicida) chiude il <b>ciclo della rosa</b> con <i>Il piacere</i> e <i>L'innocente</i>. <b>Le vergini delle rocce</b> (1895): manifesto del <b>superomismo</b>, primo del ciclo \"del giglio\" mai continuato. Viaggio in <b>Grecia</b> (1895)"],
    ["1897-1900", "a Venezia incontra l'attrice <b>Eleonora Duse</b> (1858-1924): amore e sodalizio artistico; teatro per lei: <i>La città morta</i> (1896), <i>Sogno d'un mattino di primavera</i> (1897), <i>Francesca da Rimini</i> (1901), <i>La figlia di Iorio</i> (1904), <i>Fedra</i> (1908). 1897 eletto deputato della <b>Destra</b> («La fortuna d'Italia è inseparabile dalle sorti della Bellezza»); nel 1900 passa alla <b>Sinistra</b> e non è rieletto"],
    ["1898-1910", "con la Duse alla villa <b>la Capponcina</b> (Settignano): lusso, cavalli e levrieri dai nomi inventati (Dannaggio, Dannissa; le cuoche Intingola e Ghiottizia). <i>Il fuoco</i> (1900, Stelio Effrena, Venezia, un teatro per la stirpe latina sul modello di <b>Wagner</b>); <i>Le novelle della Pescara</i> (1902); <b>Laudi</b>: <i>Maia</i> (1903), <i>Elettra</i> e <i>Alcyone</i> (1904). Fine con la Duse (<i>La figlia di Iorio</i> recitata da un'altra); nuova amante <b>Alessandra di Rudinì</b>: tracollo economico; <i>Forse che sì forse che no</i> (1910)"],
    ["1910-1915", "beni sequestrati: <b>fugge in Francia</b> (Arcachon) dai creditori. Scrive sul <b>\"Corriere della Sera\"</b> (<i>Le faville del maglio</i>; <i>Canzoni delle gesta d'oltremare</i> per la Libia = <b>Merope</b>, 1912). Rifiuta la cattedra di Pascoli a Bologna («l'amore alla mia libertà è ancora più grande»); <i>Contemplazione della morte</i> (1912); didascalie del film <b>Cabiria</b> (1914)"],
    ["1915-1918", "propaganda per l'intervento; discorso di <b>Quarto</b> (maggio 1915); a 52 anni <b>si arruola</b>: poeta-soldato (<i>Canti della guerra latina</i>, poi in <i>Asterope</i>, 1949). <b>Beffa di Buccari</b> (febbraio 1918), <b>volo su Vienna</b> (agosto 1918, volantini). <b>1916</b>: incidente aereo, <b>perde un occhio</b>; convalescenza al buio nella Casa Rossa di Venezia: nasce il <b>Notturno</b>. 1917 muore la madre"],
    ["1919-1920", "<b>impresa di Fiume</b>: per la \"<b>vittoria mutilata</b>\" (Fiume e la Dalmazia promesse dal patto di Londra del 1915 e non date all'Italia) entra a Fiume il <b>12 settembre 1919</b> con 2500 uomini; la tiene fino al dicembre 1920; il trattato di <b>Rapallo</b> la rende indipendente"],
    ["1921-1938", "si ritira a <b>Gardone</b> sul lago di Garda con Luisa Baccara; <b>Notturno</b> (1921). Rapporti tesi col <b>fascismo</b>: vicino alle idee, ma \"usurpato\"; non partecipa alla marcia su Roma, disapprova l'alleanza con Hitler; Mussolini lo onora per tenerlo sotto controllo (ruolo \"decorativo\"). La villa diventa il <b>Vittoriale degli Italiani</b> (donato allo Stato nel 1930); principe di Monte Nevoso (1924), presidente dell'Accademia d'Italia (1937). Muore di emorragia cerebrale nel marzo <b>1938</b>, quasi 75 anni"],
  ] },
  { t: "box", titolo: "Il Vittoriale e i taccuini", righe: [
    "<b>Vittoriale</b>: una vecchia casa colonica trasformata in quindici anni, con l'architetto <b>Giancarlo Maroni</b>, in una cittadella rinascimentale con giardini, piazze, un teatro all'aperto, stanze piene di oggetti e libri e motti sui muri; «Tutto è qui dunque una forma della mia mente»; luogo pieno di simboli di morte: la sua vita finale è \"notturna\"",
    "<b>taccuini</b>: porta sempre con sé quaderni tascabili su cui annota impressioni, idee, nomi; non diari intimi ma materiali di lavoro in cui la prosa già si fa poesia (un appunto del 1898 sulla luna diventa il <i>Novilunio</i> di <i>Alcyone</i>): ancora una volta <b>arte e vita</b> si intrecciano",
  ] },

  { t: "sez", testo: "4.2 · La poetica" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Il «nuovo Rinascimento»", righe: [
      "l'Italia moderna deve misurarsi con il suo «<b>passato augusto</b>» (Roma, il Rinascimento) e unirlo alla <b>civiltà industriale</b>: «far della vetustà nota una modernità ignota»",
      "a differenza di altri, <b>accoglie la modernità</b> e le sue bellezze, purché armonizzate con le antiche vestigia (Annamaria Andreoli)",
      "il <b>popolo</b> sembra capace di slanci verso la bellezza; la <b>borghesia</b> dirigente no",
      "in <b>Maia</b> trasforma il viaggio in Grecia del 1895 nel percorso iniziatico di un eroe «<b>ulisside</b>» che torna alle origini greco-latine",
    ] },
    { t: "box", titolo: "Un estetismo dagli ampi orizzonti", righe: [
      "contro i <b>futuristi</b> (che vogliono distruggere il passato): «la letteratura e le arti trovano il segreto delle forme nuove nella meditazione delle opere antiche»",
      "attratto dall'<i>art pour l'art</i> ma aperto a tutto: «Tutte le manifestazioni della vita e tutte le manifestazioni dell'intelligenza mi attraggono»; mito di <b>Leonardo</b>: arte e scienza non sono opposte",
      "interesse per <b>fotografia e cinema</b>; immagina un apparecchio che conservi le voci degli attori (quasi la televisione)",
      "difende i <b>beni culturali</b> e il paesaggio (l'Abruzzo; l'ode <i>Per la morte di un capolavoro</i> sul Cenacolo di Leonardo); usa guide specializzate per le descrizioni",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Le fasi: dall'esteta al superuomo al \"notturno\"", righe: [
      "1. <b>Estetismo</b>: culto quasi religioso dell'arte e della bellezza, sopra la morale; <b>Andrea Sperelli</b> (<i>Il piacere</i>): un risarcimento per l'artista che nell'Italia industriale ha perso prestigio; ma l'esteta è <b>sterile</b> e sconfitto",
      "2. <b>\"Bontà\"</b> (breve): rigenerazione e purezza (Tolstoj) e passioni oscure (Dostoevskij): <i>Giovanni Episcopo</i>, <i>L'innocente</i>, <i>Poema paradisiaco</i>",
      "3. <b>Superuomo</b> (da <b>Nietzsche</b>): l'esteta non si isola più ma <b>agisce</b> e domina; un'élite raffinata e violenta contro la borghesia mediocre: <b>Claudio Cantelmo</b> (<i>Le vergini delle rocce</i>)",
      "4. <b>Laudi</b>: non si oppone più alla modernità ma ne canta la bellezza (anche se restano i miti del superuomo)",
      "5. <b>Alcyone</b>: contemplazione, <b>metamorfosi panica</b>",
      "6. <b>fase \"notturna\"</b>: <i>Notturno</i> (1921), prosa intima, frammentaria, quasi allucinata",
    ] },
    { t: "box", titolo: "Come legge Nietzsche (e come lo tradisce)", righe: [
      "prende: il <b>vitalismo \"dionisiaco\"</b> (Dioniso, dio del vino e della vita), il <b>superuomo</b>, la libertà dell'individuo superiore <b>al di là del bene e del male</b>, il culto della bellezza, il rifiuto del conformismo borghese e dell'<b>etica della pietà</b>",
      "<b>banalizza</b>: per Nietzsche l'oltreuomo supera l'umano, non domina gli altri uomini; in D'Annunzio diventa azione politica: violenza, rifiuto della democrazia, bellicismo, disprezzo delle masse, colonialismo",
    ] },
  ] },
  { t: "box", titolo: "I capisaldi della filosofia di Nietzsche (1844-1900)", righe: [
    "<b>apollineo / dionisiaco</b> (<i>La nascita della tragedia</i>, 1872): nei Greci convivevano misura e ordine (Apollo) ed energia caotica della vita (Dioniso), armonizzati nella tragedia di <b>Eschilo</b> e <b>Sofocle</b>; con <b>Socrate</b> vince la razionalità e comincia la decadenza; per rinascere serve il dionisiaco, attraverso l'arte e la musica di <b>Wagner</b>",
    "<b>nichilismo</b>: «<b>Dio è morto</b>»: le idee metafisiche e morali sono invenzioni consolatorie; non esiste verità assoluta",
    "<b>oltreuomo</b> (<i>Così parlò Zarathustra</i>): accetta il tragico e crea da sé i valori; <b>eterno ritorno</b> (tempo ciclico: ogni istante ha valore in sé); <b>volontà di potenza</b> = impulso a crescere e a creare senso; l'<b>artista</b> è la figura che la incarna meglio",
  ] },
  { t: "due", sx: [
    { t: "box", titolo: "Il contatto con la «moltitudine»", righe: [
      "<i>Preambolo</i> (1893): vuole una «rapida comunicazione con la folla sconosciuta», in una grande città, mettendo «la propria anima in contatto con l'anima collettiva»: anticipa il Futurismo; è un <b>precursore della comunicazione di massa</b> (Coggle: <b>sa vendersi</b>, pubblicità e mass media)",
      "<b>slogan e parole</b>: \"<b>milite ignoto</b>\", \"<b>vittoria mutilata</b>\", \"<b>tramezzino</b>\" (per <i>sandwich</i>), \"<b>l'automobile</b>\" al femminile, \"<b>velivolo</b>\" (dal latino), il nome del grande magazzino \"<b>La Rinascente</b>\"",
    ] },
    { t: "box", titolo: "Il romanzo come «opera d'arte totale»", righe: [
      "l'arte continua ed eleva la vita; l'artista è un «<b>artefice</b>» che dà alle opere una «vita superiore»",
      "lettera a Michetti nel <i>Trionfo della morte</i>: una prosa «vario di suoni e di ritmi come un poema», con le «precisioni della scienza» e le «seduzioni del sogno», che non imita ma <b>continua</b> la Natura",
      "modello di <b>Wagner</b> (<b>opera d'arte totale</b>: tutte le arti insieme guidate dalla musica); identificazione <b>arte = vita</b>: «Bisogna fare la propria vita, come si fa un'opera d'arte»; i personaggi sono proiezioni dell'autore",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "L'«artefice» della lingua", righe: [
      "le parole sono <b>sacre</b>, «simboli senza possibile sinonimia»; non inventa neologismi (dice nel 1913) ma <b>riscopre</b> i tesori della lingua accumulati nei secoli (Coggle: <b>parole rare e preziose</b>)",
      "la parola ha un potere <b>creatore</b> e magico: nella <i>Sera fiesolana</i> promette di svelare il segreto delle colline mute",
      "un'<b>\"officina\"</b>: eruditi gli forniscono repertori di parole rare; usa lessici speciali (marino, militare, agricolo, botanico), vocabolari, manuali: lessico <b>\"falso-antico\"</b>, dal «beato Trecento» ma fuori dal tempo (<b>Mengaldo</b>: sperimentalismo chiuso in forme \"classiche\", «inattuali»)",
      "prende molto dai francesi (Flaubert, Baudelaire, Maupassant, Verlaine): accusato di <b>plagio</b>; lamenta che l'italiano non abbia un registro medio («la volgarità o l'affettazione»)",
      "<b>influenza sul Novecento</b> (anche intrecciata con Pascoli): futuristi, crepuscolari, \"Voce\", \"Ronda\", Montale, Ungaretti: nomi in <i>-io</i> («sciacquio», «balenio»), verbi in <i>-eggiare</i>, nomi in <i>-mento</i>, aggettivi di colore composti («verdegiallo»), stile nominale, analogie, assonanze, rime imperfette, sinestesie. <b>Montale</b>: «non aver appreso nulla da lui sarebbe un pessimo segno»",
    ] },
  ] },

  { t: "sez", testo: "4.3 · Le vergini delle rocce (1895) e Il piacere (1889)" },
  { t: "box", titolo: "t1 · La malinconia di Cantelmo (Le vergini delle rocce)", righe: [
    "il nobile romano <b>Claudio Cantelmo</b> vuole realizzare «l'ideal tipo latino» generando un figlio superuomo, futuro <b>Re di Roma</b>; lascia Roma corrotta e cerca una sposa fra le <b>tre figlie</b> del principe <b>Montaga</b>, nobiltà borbonica in rovina nel Regno delle Due Sicilie",
    "le inquietudini dei personaggi precedenti ora diventano stimolo all'azione eroica; ma i propositi vitalistici servono a esorcizzare l'attrazione morbosa per decadenza e morte: il dualismo resta; il romanzo finisce <b>senza che scelga</b> la sposa; più della trama conta la contemplazione delle tre donne",
    "stile: «ideal prosa moderna» con «elevazioni liriche» (lettera a Michetti); prima parte retorica e reazionaria («Il mondo [...] è un dono magnifico largito dai pochi ai molti, dai liberi agli schiavi»), seconda più musicale e malinconica: il giardino abbandonato, l'«odore dolciamaro», Violante «regina delle fontane», la statua di Pan",
  ] },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Il piacere: trama e personaggi", righe: [
      "<b>Andrea Sperelli</b>, giovane aristocratico coltissimo, di famiglia di artisti: si isola dalla volgarità borghese nel culto di una bellezza raffinata e artificiosa; l'aristocrazia è per lui una condizione interiore",
      "diviso fra <b>Elena Muti</b> (la donna fatale, la passione erotica; il nome di Elena di Troia) e <b>Maria Ferres</b> (la donna pura, l'amore spirituale e l'arte; il nome della Vergine)",
      "cerca di sovrapporre Maria a Elena; nell'ultimo incontro con Maria pronuncia per sbaglio il nome di Elena: lei fugge",
      "finale: Andrea compra all'asta un armadio di Maria; l'appartamento vuoto è polvere e volgarità (un facchino canta una canzone oscena); sulle scale non può superare i facchini che portano l'armadio e sale lentamente dietro di loro: per <b>Bàrberi Squarotti</b> è come una <b>bara</b> con il «cadavere della Donna Ideale»",
      "Sperelli è in parte l'<b>alter ego</b> dell'autore («In Andrea Sperelli è molta parte di me, viva»): ammirazione e critica insieme; l'esteta, privo di energia morale, è uno <b>sconfitto</b>: «Tutto penetrato e imbevuto di arte, non aveva ancora prodotto nessuna opera notevole»",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "Il piacere: modelli e stile", righe: [
      "ancora un legame col <b>Verismo</b>: ricostruisce l'ambiente mondano di Roma (ricevimenti, aste, balli, duelli)",
      "ma domina l'<b>introspezione psicologica</b> (spunti dalle lettere con Barbara Leoni); articolo <i>L'ultimo romanzo</i> (1888): «agonia del romanzo naturalista», con idee di <b>Paul Bourget</b> sulle «malattie della sensibilità nervosa»",
      "fitta rete di <b>corrispondenze simboliche</b>, tutte <b>contrastive</b> (Bàrberi Squarotti): «la doppia faccia di ogni cosa»; gli spiriti sensibili leggono in ogni cosa un simbolo",
      "lingua aulica, preziosa, sensuale (Baudelaire, sinestesie simboliste); sta nella linea dell'<b>Estetismo</b> europeo con <i>Controcorrente</i> e <i>Dorian Gray</i>: eroe raffinato, amante delle arti (non dell'Impressionismo) e delle epoche di decadenza, che disprezza la società borghese democratica",
    ] },
  ] },
  { t: "box", titolo: "t2 · Un destino eccezionale intaccato dallo squilibrio (libro I, cap. II)", righe: [
    "incipit: «Sotto il grigio diluvio democratico odierno, che molte belle cose e rare sommerge miseramente», scompare l'antica nobiltà italica («arcadica», splendida nel Settecento) che custodiva cultura, eleganza, arte; gli Sperelli ne fanno parte",
    "Andrea è «l'ideal tipo del giovine signore italiano del XIX secolo», «tutto impregnato di arte»; educato dal <b>padre</b> (che lo strappa alla madre) più con l'esperienza che con i libri; la sua grande forza sensitiva distrugge la <b>forza morale</b>",
    "massime del padre: <b>«Bisogna fare la propria vita, come si fa un'opera d'arte»</b>; conservare la libertà «fin nell'ebrezza»; «<b>Habere, non haberi</b>» (possedere, non essere posseduti: Aristippo); evitare il rimpianto con nuove sensazioni. Ma cadono in un uomo dalla volontà «debolissima»",
    "analisi: il narratore ammira (superlativi: «prodigiosa», «straordinaria»), ma il padre introduce lo <b>squilibrio</b>; stile: paratassi, elenchi, anafore («Il padre gli aveva dato», «Anche, il padre ammoniva»), metafore («il grigio diluvio democratico»); campi semantici della raffinatezza e poi dello squilibrio",
  ] },
  { t: "box", titolo: "t3 · Un ambiguo culto della purezza (libro III, cap. III)", righe: [
    "Andrea aspetta <b>Elena</b> davanti a <b>palazzo Barberini</b> alle undici di sera: notte di febbraio con luna piena e <b>neve</b>; il giardino diventa magico («un esanime paradiso di Selene», un'architettura «ariostea»)",
    "non sa quale donna preferirebbe in quello scenario: Elena «vestita di porpora» o Maria «vestita d'ermellino»; dalla purezza della neve nasce l'immagine di <b>Maria</b>: «Dalla sovrana purità delle cose nasceva l'imagine dell'amante pura, simbolicamente»",
    "un sogno «quasi mistico»: Maria viene a «immolare» la sua purezza al suo desiderio, e le cose bianche dicono «ave» e «amen» (<b>sacro e profano</b> mescolati: «incedit per lilia et super nivem»); le campane interrompono il sogno",
    "analisi: amore <b>artificioso</b>, nato dallo scenario e non dalla persona; narratore <b>complice</b>; simboli contrastivi: <b>bianco</b> (purezza) / <b>nero</b> dei capelli di Maria; ermellino / porpora; lessico aulico, latino, metafore e similitudini",
  ] },

  { t: "sez", testo: "4.4 · Il teatro" },
  { t: "due", sx: [
    { t: "p", testo: "Comincia nel <b>1896</b> con <i>La città morta</i> (recitata da <b>Sarah Bernhardt</b>); segue la Duse nelle tournée. «Bisogna che il mondo si persuada che io sono capace di tutto». Il teatro è uno strumento per conquistare le <b>moltitudini</b>: la carriera di drammaturgo comincia insieme a quella politica di superuomo-tribuno." },
    { t: "p", testo: "<b>Teatro \"di poesia\"</b>: rifiuta il realismo borghese; personaggi eccezionali, passioni fuori dal comune, come nella <b>tragedia antica</b>; ma restano sospesi fra modello greco e gusto del pubblico (Bàrberi Squarotti)." },
  ], dx: [
    { t: "p", testo: "<b>Temi</b>: miti classici (<i>Fedra</i>, 1908), storia (<i>Francesca da Rimini</i>, 1901), presente (<i>La città morta</i>); tempo e luogo vaghi e mitici; <b>superomismo</b>: l'eroe in lotta per l'Ideale fino al delitto, ostacolato dalla donna \"Nemica\" o dalla borghesia; amore-redenzione, amore e morte; sfondo paesano e arcaico con riti pagano-cristiani (<i>La figlia di Iorio</i>, 1904, Abruzzo mitico); lingua aulica, a volte in versi." },
    { t: "p", testo: "<b>Teatro e musica</b> (Francia 1910-1914): <i>Le Martyre de Saint-Sébastien</i> (1911, musica di <b>Debussy</b>), <i>Parisina</i> (1913, <b>Mascagni</b>); sogna il dramma-musica-danza di Wagner ma non lo realizza. Vuole un <b>teatro all'aperto</b>, \"di festa\", nazionale." },
  ] },

  { t: "sez", testo: "4.5 · Le Laudi" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Laudi del cielo del mare della terra e degli eroi", righe: [
      "<b>sette libri</b> con i nomi delle stelle delle <b>Pleiadi</b>: <b>Maia</b>, <b>Elettra</b>, <b>Alcyone</b>, <b>Merope</b>, <b>Asterope</b>, Taigete, Celeno (gli ultimi due mai scritti)",
      "<b>Maia</b> 1903; <b>Elettra</b> e <b>Alcyone</b> datati 1904 (usciti nel 1903); <b>Merope</b> 1912 (Libia); <b>Asterope</b> postumo 1949 (guerra)",
      "<b>panismo</b> (greco <i>pàn</i> = tutto): celebrare tutte le forme della vita e la comunione con la natura, religiosità pagana dei sensi e del piacere; nell'<i>Annunzio</i> iniziale: il «gran Pan» <b>non è morto</b>",
      "\"del cielo del mare della terra\" = la bellezza del mondo; \"e degli eroi\" = il superuomo (soprattutto nei primi due libri)",
      "tema unificante: il <b>viaggio in Grecia del 1895</b> trasfigurato; l'io è un <b>nuovo Ulisse</b>",
      "metro: abbandona la metrica barbara per il <b>verso libero</b>, con rime senza schema fisso",
    ] },
  ], dx: [
    { t: "box", titolo: "Maia ed Elettra", righe: [
      "<b>Maia</b> (<i>Laus vitae</i>, \"lode alla vita\"): quasi <b>9000 versi</b> in 21 parti; l'eroe «ulisside» va dalla Grecia mitica alle <b>«città terribili»</b> industriali, caotiche ma piene di energia; i «Rinascimenti anteriori» (Atene, Firenze) e Roma come nuovo Rinascimento contro i «barbari» borghesi; canta capitalismo, fabbriche, macchine, masse operaie: così esorcizza la paura del mondo industriale",
      "<b>Elettra</b>: propaganda politica, eroi (Garibaldi), grandi pensatori, città d'arte: storia patria mitizzata, <b>nazionalismo</b>, vate del destino imperiale",
    ] },
    { t: "box", tipo: "memo", titolo: "Alcyone", righe: [
      "scritto soprattutto nell'<b>estate 1902</b> a <b>Romena</b> (Casentino) con la Duse («tutto il mio sangue sia divenuto un fiume lirico inesauribile»); prime liriche dal 1899",
      "racconta un'<b>estate</b>, da giugno a settembre (poi fino a novembre), dalle colline di Fiesole alla Versilia, come una \"pausa\" dopo la battaglia, con «escursioni nel mito»",
      "atmosfera <b>contemplativa</b>, malinconica; tema: la <b>metamorfosi panica</b>, l'io che si fonde con la natura (animali, piante, minerali) e diventa quasi divino (Coggle: <b>estate, panismo</b>)",
      "ma il divino si perde con la sconfitta di <b>Ulisse</b> e di <b>Icaro</b>: la fine dell'estate = fine della dimensione mitica",
      "il superuomo c'è ancora (serve una sensibilità più che umana) ma attenuato",
      "per molti critici è <b>poesia \"pura\"</b>, il culmine di D'Annunzio: fonti greche, latine, Tre-Quattrocento, parnassiani e simbolisti; ripresa da Rebora, Campana, crepuscolari, Montale",
      "<b>Mengaldo</b>: tutto diventa aulico e fuori dal tempo, anche perché attinge dai vocabolari: «non c'è oro dove tutto ciò che è toccato oro diventa»; il tentativo di rendere attuale la lingua aulica ne segnò la fine",
    ] },
  ] },
  { t: "box", titolo: "t4 · La sera fiesolana (Alcyone, prima lirica composta: 17 giugno 1899, Capponcina)", righe: [
    "<b>metro</b>: tre strofe di 14 versi (endecasillabi e versi più brevi, quinario finale che rima col verso seguente) + tre <b>antifone</b> di tre versi «Laudata sii...»; spunto: il viaggio ad <b>Assisi</b> con la Duse (1897): lo stile della <b>lauda francescana</b> (il <i>Cantico di Frate Sole</i>: «Laudato si'», i «fratelli olivi»)",
    "il poeta parla all'amata: vorrebbe parole «fresche» come il fruscio delle foglie di gelso colte dal contadino sulla scala, mentre la Luna sta per sorgere; «dolci» come la pioggia «tepida e fuggitiva» (il verbo <i>bruire</i> da Verlaine), «commiato lacrimoso de la primavera»; promette di dire il segreto del fiume e delle colline che si incurvano «come labbra che un divieto chiuda»",
    "<b>tre tempi</b>: presente (attesa della luna), passato recente (la pioggia del giorno), futuro (la promessa); tre aspetti della Sera: viso di perla, vesti profumate, «pura morte» quando palpitano le prime stelle",
    "<b>tutti i sensi</b> accesi; l'uomo quasi scompare (il contadino è una mano), la <b>natura si umanizza</b> (personificazione francescana della Sera come donna); la parola del poeta svela i segreti della natura",
    "forma: lunghe frasi musicali quasi senza punteggiatura, analogie, sinestesia «Fresche [...] come il fruscio», metafore, anafore («Fresche/Dolci le mie parole», «ti dirò»), allitterazioni («il fruscio che fan le foglie»)",
  ] },
  { t: "box", titolo: "t5 · Le stirpi canore (Alcyone, forse estate 1902)", righe: [
    "una strofa di 37 versi liberi (dal ternario al novenario); poesia <b>metapoetica</b>: «I miei carmi son prole / delle foreste, / altri dell'onde, / altri delle arene, / altri del Sole, / altri del vento Argeste» (i quattro elementi: origine <b>cosmica</b>, panica)",
    "poi una catena di <b>similitudini</b> \"aggettivo + come\": le parole sono «profonde come le radici», «serene come i firmamenti», «fervide come le vene degli adolescenti», «ispide come i dumi», «tumide come le narici dei cavalli a galoppo», «funebri come gli asfodeli dell'Ade», «tenui come i teli che fra due steli tesse il ragno»",
    "non sono corrispondenze simboliche alla Baudelaire: valgono per il <b>suono</b>; la parola <b>crea</b> la realtà: il poeta come <b>demiurgo</b> (potere quasi divino, coerente con il superuomo)",
    "due periodi, paratassi, anafore («altri»), attacchi sdruccioli, rime irregolari (dumi/fumi, pioppo/galoppo), enjambement",
  ] },

  // ------------------------------------------------------------------ LA PIOGGIA NEL PINETO
  { t: "sez", testo: "4.6 · La pioggia nel pineto (Alcyone, t6)" },
  { t: "p", testo: "<b>Notizie.</b> Data incerta, probabilmente fra metà luglio e metà agosto <b>1902</b>, durante l'\"estate alcionia\" con Eleonora Duse. Il poeta e la donna (chiamata <b>Ermione</b>) passeggiano in una pineta della Versilia e li sorprende un temporale estivo. <b>Metro</b>: <b>quattro strofe lunghe di 32 versi</b>; versi <b>liberi</b> dal ternario al novenario, con preferenza per il <b>senario</b>; rime e assonanze libere; a volte due versi letti insieme danno un endecasillabo (Mengaldo)." },
  poesia([
    [1, ["Taci. Su le soglie", "del bosco non odo", "parole che dici", "umane; ma odo", "parole più nuove", "che parlano gocciole e foglie", "lontane."],
      "Taci. Su le soglie del bosco non odo parole umane che dici; ma odo parole più nuove che gocciole e foglie lontane parlano.",
      "Taci. Al limite del bosco non sento le parole umane che dici tu; sento invece parole nuove e straordinarie, dette dalle gocce e dalle foglie lontane."],
    [8, ["Ascolta. Piove", "dalle nuvole sparse.", "Piove su le tamerici", "salmastre ed arse,", "piove su i pini", "scagliosi ed irti,", "piove su i mirti", "divini,", "su le ginestre fulgenti", "di fiori accolti,", "su i ginepri folti", "di coccole aulenti,"],
      "Ascolta. Piove dalle nuvole sparse. Piove su le tamerici salmastre ed arse, piove su i pini scagliosi ed irti, piove su i mirti divini, su le ginestre fulgenti di fiori accolti, su i ginepri folti di coccole aulenti,",
      "Ascolta. Piove dalle nuvole sparse. Piove sulle tamerici salate e bruciate dal sole, sui pini dalla corteccia a scaglie e dagli aghi pungenti, sui mirti sacri a Venere, sulle ginestre splendenti di fiori raccolti in mazzi, sui ginepri carichi di bacche profumate,"],
    [20, ["piove su i nostri volti", "silvani,", "piove su le nostre mani", "ignude,", "su i nostri vestimenti", "leggieri,", "su i freschi pensieri", "che l'anima schiude", "novella,", "su la favola bella", "che ieri", "t'illuse, che oggi m'illude,", "o Ermione."],
      "piove su i nostri volti silvani, piove su le nostre mani ignude, su i nostri vestimenti leggieri, su i freschi pensieri che l'anima novella schiude, su la favola bella che ieri t'illuse, che oggi m'illude, o Ermione.",
      "piove sui nostri volti, diventati parte del bosco, sulle nostre mani nude, sui nostri vestiti leggeri, sui pensieri freschi che l'anima rinnovata fa sbocciare, sulla bella favola dell'amore che ieri illuse te e oggi illude me, o Ermione."],
    [33, ["Odi? La pioggia cade", "su la solitaria", "verdura", "con un crepitìo che dura", "e varia nell'aria", "secondo le fronde", "più rade, men rade.", "Ascolta. Risponde", "al pianto il canto", "delle cicale", "che il pianto australe", "non impaura,", "né il ciel cinerino."],
      "Odi? La pioggia cade su la verdura solitaria con un crepitìo che dura e varia nell'aria secondo le fronde più rade, men rade. Ascolta. Il canto delle cicale, che il pianto australe né il ciel cinerino non impaura, risponde al pianto.",
      "Senti? La pioggia cade sul fogliame della pineta solitaria con un crepitio che continua e cambia nell'aria a seconda che le fronde siano più o meno folte. Ascolta. Al pianto della pioggia risponde il canto delle cicale, che non hanno paura né della pioggia portata dal vento del sud né del cielo grigio."],
    [46, ["E il pino", "ha un suono, e il mirto", "altro suono, e il ginepro", "altro ancóra, stromenti", "diversi", "sotto innumerevoli dita."],
      "E il pino ha un suono, e il mirto altro suono, e il ginepro altro ancora, strumenti diversi sotto innumerevoli dita.",
      "E il pino ha un suono, il mirto un altro, il ginepro un altro ancora: sono strumenti diversi suonati dalle innumerevoli dita della pioggia."],
    [52, ["E immersi", "noi siam nello spirto", "silvestre,", "d'arborea vita viventi;", "e il tuo volto ebro", "è molle di pioggia", "come una foglia,", "e le tue chiome", "auliscono come", "le chiare ginestre,", "o creatura terrestre", "che hai nome", "Ermione."],
      "E noi siamo immersi nello spirto silvestre, viventi d'arborea vita; e il tuo volto ebro è molle di pioggia come una foglia, e le tue chiome auliscono come le chiare ginestre, o creatura terrestre che hai nome Ermione.",
      "E noi siamo immersi nell'anima del bosco, viviamo la stessa vita degli alberi; il tuo volto, inebriato, è bagnato di pioggia come una foglia, e i tuoi capelli profumano come le ginestre luminose, o creatura nata dalla terra che ti chiami Ermione."],
    [65, ["Ascolta, ascolta. L'accordo", "delle aeree cicale", "a poco a poco", "più sordo", "si fa sotto il pianto", "che cresce;", "ma un canto vi si mesce", "più roco", "che di laggiù sale,", "dall'umida ombra remota."],
      "Ascolta, ascolta. L'accordo delle cicale aeree si fa a poco a poco più sordo sotto il pianto che cresce; ma vi si mesce un canto più roco che sale di laggiù, dall'umida ombra remota.",
      "Ascolta, ascolta. Il canto concorde delle cicale sugli alberi diventa a poco a poco più smorzato sotto la pioggia che aumenta; ma vi si mescola un canto più rauco che sale da laggiù, da un luogo lontano, umido e buio."],
    [75, ["Più sordo e più fioco", "s'allenta, si spegne.", "Sola una nota", "ancor trema, si spegne,", "risorge, trema, si spegne.", "Non s'ode voce del mare.", "Or s'ode su tutta la fronda", "crosciare", "l'argentea pioggia", "che monda,", "il croscio che varia", "secondo la fronda", "più folta, men folta.", "Ascolta."],
      "Più sordo e più fioco s'allenta, si spegne. Una nota sola ancor trema, si spegne, risorge, trema, si spegne. Non s'ode voce del mare. Or s'ode crosciare su tutta la fronda l'argentea pioggia che monda, il croscio che varia secondo la fronda più folta, men folta. Ascolta.",
      "Il canto delle cicale, più smorzato e debole, si affievolisce e si spegne. Una sola nota trema ancora, si spegne, riprende, trema, si spegne. Non si sente il rumore del mare. Ora su tutto il fogliame si sente scrosciare la pioggia argentea che purifica, uno scroscio che cambia secondo il fogliame più o meno folto. Ascolta."],
    [89, ["La figlia dell'aria", "è muta; ma la figlia", "del limo lontana,", "la rana,", "canta nell'ombra più fonda,", "chi sa dove, chi sa dove!", "E piove su le tue ciglia,", "Ermione."],
      "La figlia dell'aria è muta; ma la figlia del limo lontana, la rana, canta nell'ombra più fonda, chi sa dove, chi sa dove! E piove su le tue ciglia, Ermione.",
      "La cicala, figlia dell'aria, tace; ma la rana, figlia del fango, lontana, canta nell'ombra più profonda, chissà dove! E piove sulle tue ciglia, Ermione."],
    [97, ["Piove su le tue ciglia nere", "sì che par tu pianga", "ma di piacere; non bianca", "ma quasi fatta virente,", "par da scorza tu esca.", "E tutta la vita è in noi fresca", "aulente,", "il cuor nel petto è come pèsca", "intatta,", "tra le pàlpebre gli occhi", "son come polle tra l'erbe,", "i denti negli alvèoli", "son come mandorle acerbe."],
      "Piove su le tue ciglia nere sì che par tu pianga, ma di piacere; non bianca ma quasi fatta virente, par tu esca da scorza. E tutta la vita è in noi fresca, aulente, il cuor nel petto è come pèsca intatta, gli occhi tra le pàlpebre son come polle tra l'erbe, i denti negli alvèoli son come mandorle acerbe.",
      "Piove sulle tue ciglia nere, così che sembri piangere, ma di piacere; non più bianca ma quasi diventata verde, sembri uscire dalla corteccia di un albero. E tutta la vita in noi è fresca e profumata: il cuore nel petto è come una pesca non ancora colta, gli occhi tra le palpebre sono come sorgenti tra l'erba, i denti nelle gengive sono come mandorle acerbe."],
    [110, ["E andiam di fratta in fratta,", "or congiunti or disciolti", "(e il verde vigor rude", "ci allaccia i mallèoli", "c'intrica i ginocchi)", "chi sa dove, chi sa dove!"],
      "E andiamo di fratta in fratta, or congiunti or disciolti (e il rude vigor verde ci allaccia i mallèoli, c'intrica i ginocchi), chi sa dove, chi sa dove!",
      "E andiamo da un cespuglio all'altro, ora mano nella mano ora separati (e la forza aspra del sottobosco ci lega le caviglie e ci impiglia le ginocchia), chissà dove!"],
    [116, ["E piove su i nostri volti", "silvani,", "piove su le nostre mani", "ignude,", "su i nostri vestimenti", "leggieri,", "su i freschi pensieri", "che l'anima schiude", "novella,", "su la favola bella", "che ieri", "m'illuse, che oggi t'illude,", "o Ermione."],
      "E piove su i nostri volti silvani, piove su le nostre mani ignude, su i nostri vestimenti leggieri, su i freschi pensieri che l'anima novella schiude, su la favola bella che ieri m'illuse, che oggi t'illude, o Ermione.",
      "E piove sui nostri volti diventati bosco, sulle nostre mani nude, sui vestiti leggeri, sui pensieri freschi dell'anima rinnovata, sulla bella favola dell'amore che ieri illuse me e oggi illude te, o Ermione."],
  ]),
  { t: "box", titolo: "Note del libro", righe: [
    "<b>Taci</b>: si rivolge alla donna che passeggia con lui · <b>parole ... umane</b>: parole di esseri umani, come le tue · <b>nuove</b>: insolite, straordinarie · <b>parlano</b>: transitivo, dicono · <b>lontane</b>: nel folto del bosco · <b>dalle nuvole sparse</b>: non ancora addensate: pioggia leggera",
    "<b>tamerici ... arse</b>: impregnate di salsedine e bruciate dal sole (arbusti resistenti delle coste) · <b>scagliosi</b>: con la scorza ruvida come scaglie · <b>irti</b>: per le foglie ad ago · <b>divini</b>: il mirto era sacro a <b>Venere</b> · <b>fulgenti di fiori accolti</b>: splendenti di fiori gialli raccolti in mazzi · <b>coccole aulenti</b>: bacche odorose",
    "<b>silvani</b>: diventati della stessa sostanza del bosco · <b>ignude</b>: scoperte · <b>vestimenti</b>: vestiti · <b>su i freschi ... novella</b>: i pensieri che sbocciano dall'anima rinnovata e purificata dalla pioggia · <b>la favola ... m'illude</b>: la storia d'amore, fatta di illusioni alterne · <b>Ermione</b>: nella mitologia la bellissima figlia di Menelao ed Elena",
    "<b>solitaria verdura</b>: il fogliame della pineta solitaria · <b>che dura ... rade</b>: continuo, cambia intensità e timbro secondo le fronde · <b>pianto</b>: la pioggia, come pianto del cielo · <b>pianto australe</b>: la pioggia portata dal vento del sud (<i>Auster</i>, Ostro) · <b>non impaura</b>: non spaventa · <b>cinerino</b>: grigio · <b>E il pino ... dita</b>: ogni pianta dà un suono diverso, come gli strumenti di un'orchestra suonati dalle dita della pioggia",
    "<b>spirto silvestre</b>: la sostanza più intima della selva · <b>d'arborea vita viventi</b>: che vivono la vita delle piante · <b>ebro</b>: inebriato · <b>molle</b>: bagnato · <b>auliscono</b>: profumano · <b>chiare</b>: luminose · <b>creatura terrestre</b>: nata dalla terra come una pianta; nel <i>Novilunio</i> (1900) D'Annunzio opponeva la «creatura terrestre che ha nome Ermione» alla «creatura celeste che ha nome Luna»",
    "<b>L'accordo</b>: il canto concorde · <b>aeree</b>: che cantano in alto, sui rami · <b>sordo</b>: smorzato · <b>sotto ... cresce</b>: sotto la pioggia che si fa più fitta · <b>di laggiù</b>: da un punto lontano della pineta · <b>umida ombra remota</b>: forse un pantano o uno stagno · <b>s'allenta</b>: si indebolisce · <b>Non ... mare</b>: coperto dal rumore della pioggia · <b>crosciare ... monda</b>: scrosciare la pioggia lucente come argento, che purifica",
    "<b>La figlia dell'aria</b>: la cicala · <b>la figlia del limo</b>: la rana, che vive nel fango · <b>virente</b>: verdeggiante · <b>da scorza</b>: dalla corteccia · <b>come pèsca intatta</b>: come una pesca non ancora colta · <b>polle</b>: sorgenti · <b>alvèoli</b>: cavità dei denti · <b>mandorle acerbe</b>: bianchissime · <b>di fratta in fratta</b>: fra le macchie di arbusti · <b>or ... disciolti</b>: ora per mano, ora separati · <b>il verde vigor rude</b>: la forza aspra del sottobosco · <b>mallèoli</b>: caviglie · <b>c'intrica</b>: ci impiglia · vv. 116-128 ripetono i vv. 20-32 con i pronomi invertiti (<b>m'illuse</b> / <b>t'illude</b>)",
  ] },
  { t: "box", tipo: "memo", titolo: "Commento", righe: [
    "<b>strofa per strofa</b>: 1) «Taci»: il poeta sente le «parole» della natura; la pioggia cade sulle piante, poi sui loro volti, mani, vestiti, pensieri, sulla «favola bella» dell'amore; 2) la pioggia suona ogni pianta come uno strumento, le cicale resistono; i due sono immersi nella vita del bosco, il volto di Ermione è «come una foglia»; 3) le cicale si spengono, la pioggia cresce e copre il mare, canta la rana lontana; 4) Ermione sembra uscire dalla corteccia; cuore, occhi, denti diventano frutti e sorgenti; vagano nel bosco; ritorna il ritornello con i pronomi invertiti",
    "<b>due motivi</b>: 1) <b>naturalistico-musicale</b>: una <b>sinfonia</b> di suoni (la pioggia come direttore d'orchestra: crepitio, pianto, croscio; le cicale che cedono; la rana); il poeta è la <b>guida all'ascolto</b> («Taci», «Ascolta», «Odi?»: ordini all'iniziata Ermione); 2) la <b>metamorfosi panica</b>: i due perdono la condizione umana e diventano vegetali grazie alla <b>pioggia</b> (che bagna e purifica) e al <b>profumo</b> (dalle coccole ai capelli di Ermione, a tutta la loro vita). Coggle: <b>Ermione - si trasformano in piante</b>; <b>musicalità - suoni della pioggia</b>",
    "<b>la metamorfosi passo per passo</b>: «volti silvani» (str. 1) → «immersi [...] nello spirto silvestre, d'arborea vita viventi», volto «come una foglia», chiome come ginestre (str. 2) → Ermione «virente», «da scorza tu esca», cuore come pesca, occhi come polle, denti come mandorle, il sottobosco che li lega (str. 4)",
    "<b>indeterminatezza e illusione</b>: luoghi vaghi («lontane», «di laggiù», «dall'umida ombra remota», «chi sa dove»), percorso incerto come in un ritornello di fiaba («di fratta in fratta»); l'amore è una «<b>favola bella</b>» che illude prima l'uno poi l'altra: un gioco di inganni reciproci (il <b>chiasmo</b> dei pronomi)",
    "<b>poetica</b>: <b>panismo</b> di <i>Alcyone</i>; il poeta superiore che sente ciò che gli altri non sentono («odo parole più nuove»); la parola musicale; il <b>superuomo</b> attenuato (guida dell'iniziata). <b>Gianni Oliva</b>: l'educazione all'<b>ascolto</b> (già in Sperelli), il fascino dell'indeterminatezza, i suoni prima naturali poi \"deformati\" dall'orecchio del poeta; il <b>silenzio</b> è pausa viva, parte della musica",
    "<b>figure retoriche</b>: <b>anafora</b> di «piove», «su», «e»; <b>iterazione</b> (<i>geminatio</i>) «Ascolta, ascolta», «a poco a poco», «chi sa dove, chi sa dove» (<b>epanalessi</b>); <b>epifora</b> «si spegne» (vv. 76, 78, 79: il canto delle cicale che svanisce); <b>apostrofe</b> «o Ermione» in chiusura di ogni strofa; <b>chiasmo</b> «t'illuse [...] m'illude»; <b>similitudini</b> (come una foglia, come pesca, come polle, come mandorle); <b>metafore</b> (pianto = pioggia, strumenti e dita, figlia dell'aria / figlia del limo); <b>personificazioni</b>; <b>onomatopee</b> («gocciole», «crepitìo», «crosciare»; il «su» ripetuto imita il ticchettio); <b>rime</b> baciate («irti : mirti»), identiche («odo : odo»), interne («e varia nell'aria»); assonanze e consonanze; <b>sinestesia</b> («parole» delle gocce e delle foglie); ritmo spezzato e virgole fitte che imitano il canto che si spegne",
    "<b>parole</b>: lessico prezioso e botanico preciso (tamerici, mirti, ginestre, ginepri, coccole, mallèoli, alvèoli, virente, auliscono, cinerino, limo)",
    "<b>sensi</b>: nella prima strofa <b>tatto</b> («scagliosi ed irti»), <b>vista</b> («fulgenti»), <b>olfatto</b> («aulenti»); poi domina l'<b>udito</b>",
    "<b>confronti</b>: <i>La sera fiesolana</i> (la pioggia, le parole come suoni della natura); Pascoli, <i>Il gelsomino notturno</i> (natura ed eros, ma Pascoli resta fuori a guardare, D'Annunzio si fonde); Baudelaire, <i>Corrispondenze</i>; il <i>Notturno</i> («Ora io ho un orecchio più sensibile di quello che musicò \"la pioggia nel pineto\"»)",
  ] },
  { t: "box", tipo: "memo", titolo: "Illuminare le figure: epifora e iterazione (dal libro)", righe: [
    "<b>epifora</b>: ripetere una parola o un gruppo di parole <b>alla fine</b> di frasi o versi vicini (meno frequente dell'anafora): «s'allenta, <b>si spegne</b>. / Sola una nota / ancor trema, <b>si spegne</b>, / risorge, trema, <b>si spegne</b>» (anche «trema» ripetuto): il canto delle cicale svanisce",
    "<b>iterazione</b> (<i>geminatio</i>): ripetere parole o gruppi a stretto contatto per intensificare (come \"facile facile\"): «<b>Ascolta, ascolta</b>», «<b>a poco a poco</b>»",
  ] },
  { t: "box", titolo: "t7 · I pastori (Alcyone, ultima sezione Sogni di terre lontane, settembre-ottobre 1903 circa)", righe: [
    "<b>metro</b>: quattro strofe di cinque endecasillabi (due rimano, due sono liberi, l'ultimo rima col primo della strofa dopo) e un verso finale isolato",
    "«Settembre, andiamo. È tempo di migrare»: i pastori d'Abruzzo lasciano gli <b>stazzi</b> (recinti) e scendono verso l'Adriatico «selvaggio» «che verde è come i pascoli dei monti»; hanno bevuto alle fonti dei monti perché il sapore dell'acqua natia li conforti; nuovo bastone di nocciolo (<i>avellano</i>); percorrono il <b>tratturo</b> antico «quasi per un erbal fiume silente»; «O voce di colui che primamente / conosce il tremolar della marina!» (da <b>Dante</b>, <i>Purgatorio</i> I); il gregge sulla riva, la lana bionda come la sabbia; «Isciacquio, calpestio, dolci romori»; finale: «<b>Ah perché non son io co' miei pastori?</b>»",
    "analisi: fine dell'estate alcionia, tono <b>nostalgico</b>; il presente del poeta si sovrappone al presente eterno del rito della <b>transumanza</b> (anafora «Ora»); evasione in un mondo di valori immutabili; ma il ricongiungimento è <b>impossibile</b>: fratellanza nell'<b>esilio</b> («i miei pastori»)",
    "forma: paratassi, ritmo lento come la migrazione; termini tecnici (stazzi, tratturo) e preziosi (natia, avellano, silente); colori (verde, biondo) e suoni; similitudine, metafora «erbal fiume», metonimia «acqua natia», anastrofe «Rinnovato hanno». Coggle: <b>settembre, transumanza, nostalgia dell'Abruzzo</b>",
  ] },

  { t: "sez", testo: "4.7 · Il Notturno (1921)" },
  { t: "due", sx: [
    { t: "box", tipo: "memo", titolo: "Come nasce", righe: [
      "il <b>23 febbraio 1916</b> un incidente con l'idrovolante gli ferisce l'occhio destro: mesi immobile a letto, al buio, bendato, per un periodo <b>cieco</b>, nella <b>Casa Rossa</b> di Venezia",
      "«<b>Scrivo sopra una stretta lista di carta che contiene una riga</b>»: con il pollice e il medio fa scorrere la striscia mentre scrive a matita",
      "la figlia <b>Renata</b> (\"la Sirenetta\") ritaglia le strisce e le decifra (maggio-giugno 1916); lui era riluttante a mostrare una parte di sé «tanto oscura»; edizione completa <b>novembre 1921</b>, successo",
      "tre parti dette \"<b>offerte</b>\" più un'<i>Annotazione</i> finale",
    ] },
    { t: "box", titolo: "Un «comentario delle tenebre»", righe: [
      "nel buio ascolta il tumulto interiore: «una fucina di sogni» nell'occhio ferito; senza la vista l'esperienza passa per gli <b>altri sensi</b>",
      "si mescolano la vita del malato (infermiere, garze), riflessioni, ricordi, i compagni caduti, la madre malata; domina l'ossessione della <b>morte</b> («Perché due volte m'hai deluso?»)",
      "scrivere è «un tentativo di salvazione»; restano pose narcisistiche, ma emerge un D'Annunzio <b>vulnerabile</b>, «più vicino all'uomo che al superuomo» (Coggle: <b>più umano</b>)",
    ] },
  ], dx: [
    { t: "box", tipo: "memo", titolo: "La prosa \"notturna\"", righe: [
      "<b>frammentata</b>, paratattica, frasi brevissime («Bora. Pioggia. Il cane ulula»), molti punti e a capo",
      "immagini per <b>libere associazioni</b> come nei sogni, tutto in un eterno presente",
      "supera il romanzo ottocentesco verso una <b>prosa di memoria, lirica e frammentaria</b> (tendenza del primo Novecento); squarci di realismo espressionista alla <b>Gottfried Benn</b> (<i>Morgue</i>, 1912)",
      "«ispirazioni subitanee», «interruzioni brusche», «riprese agitate»; affidata a <b>udito, tatto, olfatto</b>: «Ora io ho [...] un orecchio più sensibile di quello che musicò \"la pioggia nel pineto\"» (Coggle: <b>frammenti - sensi, ricordi, morte; prosa lirica</b>)",
    ] },
    { t: "box", titolo: "t8 · In balìa di un udito ossessivo (Seconda offerta)", righe: [
      "«Non so se io abbia più sete di acqua o più sete di musica o più sete di libertà»; «Sento» (tre volte: il sole, l'afa di marzo sul canale, la bassa marea); la primavera entra in lui «come un nuovo tossico»",
      "«Ascolto.» e un <b>elenco</b> di suoni, uno per riga: lo sciacquio, i colpi dell'onda, i gabbiani, un motore, il merlo, una mosca, il pendolo, la <b>goccia</b> nella vasca, il remo, voci, un rastrello, un bimbo che piange, voci di donna",
      "a volte i suoni diventano un'armonia triste, a volte li separa e lo fanno soffrire; la goccia diventa intollerabile («Mi corrode, mi buca, mi trapassa»); l'infermiera mette del cotone nel rubinetto, ma la goccia ricomincia, come la lacrimazione dell'occhio fasciato",
      "analisi: il malato è una <b>cassa di risonanza</b> dei rumori; ascolto <b>forzato e doloroso</b>, non una musica scelta; tono cupo (grida «rauche», ronzio «lugubre», «gemito» del remo); frasi brevi e <b>nominali</b>, anafore dell'articolo, a capo frequenti: ritmo incalzante; lessico semplice e tecnico (grommosa, scalmo, mastio), poche figure (allitterazioni, onomatopee, ipallage «pause galleggianti»), ritmo ternario («Mi corrode, mi buca, mi trapassa»)",
      "confronto: Patrick Süskind, <i>Il profumo</i> (un mondo percepito con l'olfatto)",
    ] },
    { t: "box", titolo: "t9 · L'allucinazione del giacinto (Seconda offerta)", righe: [
      "l'infermiera racconta che i <b>giacinti</b> sono caduti sotto l'acquazzone, che i gambi rotti hanno un umore vischioso, che nascono altri bulbi, uno violetto quasi nero, e chiede perché i giacinti scuri odorino di più",
      "nel malato «Un nulla mi turba e mi sconvolge»: diventa materia senza legge; poi l'<b>angoscia</b> scende verso l'occhio, la stanza si riempie di un «profumo delirante» e dal bulbo dell'occhio «rompe il giacinto violetto», quasi nero, che si spezza e rinasce: «Chi me l'ha scerpato?»",
      "analisi: quattro parti alternate (realtà esterna / sconvolgimento interiore); fisico e psichico si fondono; allucinazioni olfattive e visive; la metafora del <b>fiore nero</b> = la vista perduta e la cecità; scrittura <b>sconnessa, surreale</b>, sbalzi di tempo («entra... soggiunse... soggiunge»), lessico semplice con qualche parola preziosa (invescate, scerpato)",
    ] },
  ] },

  { t: "box", tipo: "memo", titolo: "Visione d'insieme: D'Annunzio (1863-1938)", righe: [
    "<b>la figura</b>: talento per l'autopromozione, pubblicità e comunicazione di massa; «nuovo Rinascimento» (passato eroico e artistico + modernità industriale); poetica che va dagli esordi carducciani al vitalismo dionisiaco delle Laudi, dall'estetismo del <i>Piacere</i> al superuomo, alla prosa intima del <i>Notturno</i>; nazionalista (Libia, Prima guerra mondiale); vicino al fascismo ma messo da parte",
    "<b>la poetica</b>: coniugare presente e passato; orizzonti ampi (scienza, tecnica, beni culturali); da Nietzsche il superuomo: vitalismo, libertà al di là del bene e del male, culto della bellezza, rifiuto del conformismo borghese, dominio, militarismo e colonialismo; l'«artefice» che dà alle opere una vita superiore e ricrea la lingua con parole rare e preziose",
    "<b>Il piacere</b> (1889): culmine e crisi dell'estetismo; Sperelli fra Elena Muti e Maria Ferres; sconfitta; legame col Verismo (ambiente) ma analisi psicologica · <b>Laudi</b>: Maia (viaggio dell'Ulisse moderno fino alle metropoli), Elettra (nazionalismo), Alcyone (metamorfosi panica, fine dell'estate e del mito, risultati più alti), Merope 1912, Asterope 1949 · <b>Notturno</b> (1921): ferito, bendato; sensi, ricordi, morte; prosa spezzata e frammentaria",
    "<b>i luoghi</b>: Pescara (nascita, rifugi in Abruzzo), Prato (Cicognini), Roma (salotti, giornali, Parlamento), la Capponcina a Settignano (1898-1910), Arcachon (in fuga dai creditori), Venezia (Casa Rossa, convalescenza), Fiume, Gardone (Vittoriale)",
  ] },
  { t: "p", testo: "<i>Fonti: libro pp. 406-475; appunti 13/11; mappa Coggle \"Gabriele D'annunzio\". Escluse le pagine di esercizi e la Palestra di prima prova (pp. 476-480: Montani, La Carta del Carnaro; Artisti e pubblico).</i>" },
];
